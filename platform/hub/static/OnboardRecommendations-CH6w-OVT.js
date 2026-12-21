import { mergeProps as F, resolveDirective as kt, withDirectives as oe, openBlock as d, createBlock as ce, resolveDynamicComponent as Ze, withCtx as Pe, renderSlot as Ae, normalizeClass as G, createElementBlock as b, createElementVNode as c, createCommentVNode as A, defineComponent as ye, unref as f, createVNode as x, Fragment as K, renderList as j, createTextVNode as H, toDisplayString as $, ref as O, computed as C, useModel as dt, withKeys as Jt, withModifiers as en, vModelText as ut, normalizeStyle as $t, mergeModels as bt, watch as pt, onMounted as tn, onBeforeUnmount as nn, vShow as Ge } from "vue";
import { Icon as L } from "@iconify/vue";
import { api as Je } from "@wippy-fe/proxy";
import { B as _e, R as Ct, c as st, f as it, p as on, d as an, Q as Oe, z as Ne, s as St, o as Ye, T as sn, C as rn, K as Me, j as ln, V as ft, A as cn } from "./wc-runtime-D9o8nEJ7.js";
import { g as ae, m as de, b as Z, w as At, G as dn, a as Y, F as un, s as bn, y as pn, x as fn, _ as hn, u as gn, v as mn } from "./InstallFailure.vue_vue_type_script_setup_true_lang-CQa_00dQ.js";
var vn = {
  root: function(t) {
    var n = t.instance, o = t.props;
    return ["p-tab", {
      "p-tab-active": n.active,
      "p-disabled": o.disabled
    }];
  }
}, yn = _e.extend({
  name: "tab",
  classes: vn
}), wn = {
  name: "BaseTab",
  extends: st,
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
  style: yn,
  provide: function() {
    return {
      $pcTab: this,
      $parentInstance: this
    };
  }
}, Tt = {
  name: "Tab",
  extends: wn,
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
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1, o = n ? t : t.nextElementSibling;
      return o ? Oe(o, "data-p-disabled") || Oe(o, "data-pc-section") === "activebar" ? this.findNextTab(o) : Ne(o, '[data-pc-name="tab"]') : null;
    },
    findPrevTab: function(t) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1, o = n ? t : t.previousElementSibling;
      return o ? Oe(o, "data-p-disabled") || Oe(o, "data-pc-section") === "activebar" ? this.findPrevTab(o) : Ne(o, '[data-pc-name="tab"]') : null;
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
      an(n), this.scrollInView(n);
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
      return on((t = this.$pcTabs) === null || t === void 0 ? void 0 : t.d_value, this.value);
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
      return F(this.asAttrs, this.a11yAttrs, this.ptmi("root", this.ptParams));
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
      return it({
        active: this.active
      });
    }
  },
  directives: {
    ripple: Ct
  }
};
function kn(e, t, n, o, a, s) {
  var r = kt("ripple");
  return e.asChild ? Ae(e.$slots, "default", {
    key: 1,
    dataP: s.dataP,
    class: G(e.cx("root")),
    active: s.active,
    a11yAttrs: s.a11yAttrs,
    onClick: s.onClick
  }) : oe((d(), ce(Ze(e.as), F({
    key: 0,
    class: e.cx("root"),
    "data-p": s.dataP,
    onClick: s.onClick
  }, s.attrs), {
    default: Pe(function() {
      return [Ae(e.$slots, "default")];
    }),
    _: 3
  }, 16, ["class", "data-p", "onClick"])), [[r]]);
}
Tt.render = kn;
var xt = {
  name: "ChevronLeftIcon",
  extends: St
};
function $n(e) {
  return Tn(e) || An(e) || Sn(e) || Cn();
}
function Cn() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Sn(e, t) {
  if (e) {
    if (typeof e == "string") return et(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? et(e, t) : void 0;
  }
}
function An(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Tn(e) {
  if (Array.isArray(e)) return et(e);
}
function et(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
  return o;
}
function xn(e, t, n, o, a, s) {
  return d(), b("svg", F({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), $n(t[0] || (t[0] = [c("path", {
    d: "M9.61296 13C9.50997 13.0005 9.40792 12.9804 9.3128 12.9409C9.21767 12.9014 9.13139 12.8433 9.05902 12.7701L3.83313 7.54416C3.68634 7.39718 3.60388 7.19795 3.60388 6.99022C3.60388 6.78249 3.68634 6.58325 3.83313 6.43628L9.05902 1.21039C9.20762 1.07192 9.40416 0.996539 9.60724 1.00012C9.81032 1.00371 10.0041 1.08597 10.1477 1.22959C10.2913 1.37322 10.3736 1.56698 10.3772 1.77005C10.3808 1.97313 10.3054 2.16968 10.1669 2.31827L5.49496 6.99022L10.1669 11.6622C10.3137 11.8091 10.3962 12.0084 10.3962 12.2161C10.3962 12.4238 10.3137 12.6231 10.1669 12.7701C10.0945 12.8433 10.0083 12.9014 9.91313 12.9409C9.81801 12.9804 9.71596 13.0005 9.61296 13Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
xt.render = xn;
var Bt = {
  name: "ChevronRightIcon",
  extends: St
};
function Bn(e) {
  return Mn(e) || On(e) || In(e) || Ln();
}
function Ln() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function In(e, t) {
  if (e) {
    if (typeof e == "string") return tt(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? tt(e, t) : void 0;
  }
}
function On(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Mn(e) {
  if (Array.isArray(e)) return tt(e);
}
function tt(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
  return o;
}
function Pn(e, t, n, o, a, s) {
  return d(), b("svg", F({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Bn(t[0] || (t[0] = [c("path", {
    d: "M4.38708 13C4.28408 13.0005 4.18203 12.9804 4.08691 12.9409C3.99178 12.9014 3.9055 12.8433 3.83313 12.7701C3.68634 12.6231 3.60388 12.4238 3.60388 12.2161C3.60388 12.0084 3.68634 11.8091 3.83313 11.6622L8.50507 6.99022L3.83313 2.31827C3.69467 2.16968 3.61928 1.97313 3.62287 1.77005C3.62645 1.56698 3.70872 1.37322 3.85234 1.22959C3.99596 1.08597 4.18972 1.00371 4.3928 1.00012C4.59588 0.996539 4.79242 1.07192 4.94102 1.21039L10.1669 6.43628C10.3137 6.58325 10.3962 6.78249 10.3962 6.99022C10.3962 7.19795 10.3137 7.39718 10.1669 7.54416L4.94102 12.7701C4.86865 12.8433 4.78237 12.9014 4.68724 12.9409C4.59212 12.9804 4.49007 13.0005 4.38708 13Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Bt.render = Pn;
var Nn = {
  root: "p-tablist",
  content: "p-tablist-content p-tablist-viewport",
  tabList: "p-tablist-tab-list",
  activeBar: "p-tablist-active-bar",
  prevButton: "p-tablist-prev-button p-tablist-nav-button",
  nextButton: "p-tablist-next-button p-tablist-nav-button"
}, En = _e.extend({
  name: "tablist",
  classes: Nn
}), _n = {
  name: "BaseTabList",
  extends: st,
  props: {},
  style: En,
  provide: function() {
    return {
      $pcTabList: this,
      $parentInstance: this
    };
  }
}, Lt = {
  name: "TabList",
  extends: _n,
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
      var t = this.$refs.content, n = this.getVisibleButtonWidths(), o = Ye(t) - n, a = Math.abs(t.scrollLeft), s = o * 0.8, r = a - s, l = Math.max(r, 0);
      t.scrollLeft = ft(t) ? -1 * l : l;
    },
    onNextButtonClick: function() {
      var t = this.$refs.content, n = this.getVisibleButtonWidths(), o = Ye(t) - n, a = Math.abs(t.scrollLeft), s = o * 0.8, r = a + s, l = t.scrollWidth - o, i = Math.min(r, l);
      t.scrollLeft = ft(t) ? -1 * i : i;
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
      var n = this.$refs.content, o = Ne(n, '[data-pc-name="tab"][data-p-active="true"]');
      o && (this.inkBarObserver = new ResizeObserver(function() {
        return t.updateInkBar();
      }), this.inkBarObserver.observe(o));
    },
    unbindInkBarObserver: function() {
      var t;
      (t = this.inkBarObserver) === null || t === void 0 || t.disconnect(), this.inkBarObserver = void 0;
    },
    updateInkBar: function() {
      var t = this.$refs, n = t.content, o = t.inkbar, a = t.tabs;
      if (o) {
        var s = Ne(n, '[data-pc-name="tab"][data-p-active="true"]');
        this.$pcTabs.isVertical() ? (o.style.height = rn(s) + "px", o.style.top = Me(s).top - Me(a).top + "px") : (o.style.width = ln(s) + "px", o.style.left = Me(s).left - Me(a).left + "px");
      }
    },
    updateButtonState: function() {
      var t = this.$refs, n = t.list, o = t.content, a = o.scrollTop, s = o.scrollWidth, r = o.scrollHeight, l = o.offsetWidth, i = o.offsetHeight, u = Math.abs(o.scrollLeft), p = [Ye(o), sn(o)], w = p[0], m = p[1];
      this.$pcTabs.isVertical() ? (this.isPrevButtonEnabled = a !== 0, this.isNextButtonEnabled = n.offsetHeight >= i && parseInt(a) !== r - m) : (this.isPrevButtonEnabled = u !== 0, this.isNextButtonEnabled = n.offsetWidth >= l && parseInt(u) !== s - w);
    },
    getVisibleButtonWidths: function() {
      var t = this.$refs, n = t.prevButton, o = t.nextButton, a = 0;
      return this.showNavigators && (a = (n?.offsetWidth || 0) + (o?.offsetWidth || 0)), a;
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
      return it({
        scrollable: this.$pcTabs.scrollable
      });
    }
  },
  components: {
    ChevronLeftIcon: xt,
    ChevronRightIcon: Bt
  },
  directives: {
    ripple: Ct
  }
}, Rn = ["data-p"], zn = ["aria-label", "tabindex"], Fn = ["data-p"], Kn = ["aria-orientation"], Vn = ["aria-label", "tabindex"];
function Dn(e, t, n, o, a, s) {
  var r = kt("ripple");
  return d(), b("div", F({
    ref: "list",
    class: e.cx("root"),
    "data-p": s.dataP
  }, e.ptmi("root")), [s.showNavigators && a.isPrevButtonEnabled ? oe((d(), b("button", F({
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
  }), [(d(), ce(Ze(s.templates.previcon || "ChevronLeftIcon"), F({
    "aria-hidden": "true"
  }, e.ptm("prevIcon")), null, 16))], 16, zn)), [[r]]) : A("", !0), c("div", F({
    ref: "content",
    class: e.cx("content"),
    onScroll: t[1] || (t[1] = function() {
      return s.onScroll && s.onScroll.apply(s, arguments);
    }),
    "data-p": s.dataP
  }, e.ptm("content")), [c("div", F({
    ref: "tabs",
    class: e.cx("tabList"),
    role: "tablist",
    "aria-orientation": s.$pcTabs.orientation || "horizontal"
  }, e.ptm("tabList")), [Ae(e.$slots, "default"), c("span", F({
    ref: "inkbar",
    class: e.cx("activeBar"),
    role: "presentation",
    "aria-hidden": "true"
  }, e.ptm("activeBar")), null, 16)], 16, Kn)], 16, Fn), s.showNavigators && a.isNextButtonEnabled ? oe((d(), b("button", F({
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
  }), [(d(), ce(Ze(s.templates.nexticon || "ChevronRightIcon"), F({
    "aria-hidden": "true"
  }, e.ptm("nextIcon")), null, 16))], 16, Vn)), [[r]]) : A("", !0)], 16, Rn);
}
Lt.render = Dn;
var qn = `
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
`, jn = {
  root: function(t) {
    var n = t.props;
    return ["p-tabs p-component", {
      "p-tabs-scrollable": n.scrollable
    }];
  }
}, Un = _e.extend({
  name: "tabs",
  style: qn,
  classes: jn
}), Wn = {
  name: "BaseTabs",
  extends: st,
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
  style: Un,
  provide: function() {
    return {
      $pcTabs: this,
      $parentInstance: this
    };
  }
}, It = {
  name: "Tabs",
  extends: Wn,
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
function Hn(e, t, n, o, a, s) {
  return d(), b("div", F({
    class: e.cx("root")
  }, e.ptmi("root")), [Ae(e.$slots, "default")], 16);
}
It.render = Hn;
const Gn = {
  key: 0,
  class: "kx-system-tab-count"
}, Yn = /* @__PURE__ */ ye({
  __name: "SystemTabs",
  props: {
    value: {},
    label: {},
    items: {}
  },
  emits: ["update:value"],
  setup(e) {
    return (t, n) => (d(), ce(f(It), {
      class: "kx-system-tabs",
      "data-kx-separator": "surface",
      value: e.value,
      "onUpdate:value": n[0] || (n[0] = (o) => t.$emit("update:value", String(o)))
    }, {
      default: Pe(() => [
        x(f(Lt), {
          pt: { tabList: { "aria-label": e.label } }
        }, {
          default: Pe(() => [
            (d(!0), b(K, null, j(e.items, (o) => (d(), ce(f(Tt), F({
              key: o.value,
              value: o.value
            }, { ref_for: !0 }, o.controls ? { "aria-controls": o.controls } : {}), {
              default: Pe(() => [
                H($(o.label), 1),
                o.count !== void 0 ? (d(), b("b", Gn, $(o.count), 1)) : A("", !0)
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
}), Xn = () => cn(), V = (e) => e.trim().toLowerCase();
function rt(e, t) {
  return e.includes(t) ? e.filter((n) => n !== t) : [...e, t];
}
function Ot() {
  return { offers: [], addons: {}, choices: {}, connections: [], extras: [] };
}
function Qn(e) {
  return {
    ...Ot(),
    offers: e.filter((t) => t.placement === "offer" && t.selected).map((t) => t.id)
  };
}
function Zn(e, t) {
  return { ...e, offers: rt(e.offers, t) };
}
function Jn(e, t, n) {
  return {
    ...e,
    addons: { ...e.addons, [t]: rt(e.addons[t] || [], V(n)) }
  };
}
function eo(e, t, n, o) {
  const a = { ...e.choices[t] || {} };
  return o ? a[n] = V(o) : delete a[n], { ...e, choices: { ...e.choices, [t]: a } };
}
function to(e, t) {
  return { ...e, connections: rt(e.connections, V(t)) };
}
function no(e, t) {
  const n = t.trim(), o = e.extras.some((a) => V(a) === V(n));
  return {
    ...e,
    extras: o ? e.extras.filter((a) => V(a) !== V(n)) : [...e.extras, n]
  };
}
function oo(e, t) {
  const n = [...e.extras], o = new Set(n.map(V));
  for (const a of t) {
    const s = a.trim();
    !s || o.has(V(s)) || (o.add(V(s)), n.push(s));
  }
  return { ...e, extras: n };
}
function Mt(e, t) {
  if (!e.needsModel || t[e.needsModel] === !0) return { available: !0 };
  const n = t[e.needsModel], o = n === void 0 ? "checking" : n === null ? "unchecked" : "missing";
  return { available: !1, capability: e.needsModel, reason: o };
}
function Pt(e, t, n) {
  return (e.addons[t] || []).includes(V(n));
}
function nt(e, t, n) {
  return e.choices[t]?.[n] || null;
}
function Re(e, t) {
  return e.known && e.keys.has(V(t));
}
function ao(e, t, n) {
  return e.packages.length && e.packages.every((o) => Re(n, o.component)) ? "installed" : t.offers.includes(e.id) ? "selected" : "add";
}
function so(e, t, n, o) {
  const a = [], s = /* @__PURE__ */ new Set(), r = (i) => {
    const u = V(i.component);
    !u || s.has(u) || Re(n, i.component) || (s.add(u), a.push(i));
  }, l = (i, u, p) => ({ component: i.component, ...i.title ? { title: i.title } : {}, ...i.parameters?.length ? { parameters: i.parameters } : {}, source: u, profile: p });
  if (n.known) {
    for (const i of e)
      if (i.placement === "included")
        for (const u of i.packages) r(l(u, "included", i.id));
  }
  for (const i of e)
    if (!(i.placement !== "offer" || !t.offers.includes(i.id))) {
      for (const u of i.packages) r(l(u, "offer", i.id));
      for (const u of i.addons)
        Pt(t, i.id, u.component) && Mt(u, o).available && r(l(u, "addon", i.id));
      for (const u of i.chooseOne) {
        const p = nt(t, i.id, u.id), w = u.options.find((m) => V(m.component) === p);
        w && r(l(w, "choice", i.id));
      }
    }
  for (const i of e)
    if (i.placement === "connection")
      for (const u of i.packages)
        t.connections.includes(V(u.component)) && r(l(u, "connection", i.id));
  for (const i of t.extras) r({ component: i, source: "extra" });
  return a;
}
function io(e, t) {
  return e.filter((n) => n.placement === "offer" && t.offers.includes(n.id) || n.placement === "connection" && n.packages.some((o) => t.connections.includes(V(o.component)))).map((n) => n.id);
}
function ro(e) {
  return new Set(e.filter((t) => t.placement === "administrator").flatMap((t) => t.packages.map((n) => V(n.component))));
}
const lo = [
  { id: "connections", label: "Connect services", terms: ["connection", "integration", "oauth", "provider"] },
  { id: "automation", label: "Build automations", terms: ["automation", "workflow", "sync", "webhook"] },
  { id: "knowledge", label: "Give agents knowledge", terms: ["knowledge", "documents", "search", "memory"] },
  { id: "analysis", label: "Analyze data", terms: ["analysis", "data", "statistics", "reporting"] },
  { id: "crm", label: "Manage customer data", terms: ["crm", "contacts", "customers", "sales"] },
  { id: "agents", label: "Add agent capabilities", terms: ["agents", "tools", "skills", "mcp"] }
], ot = "kickside", co = 60, Nt = 100, uo = 240, bo = 8, po = 48, fo = 80, ho = /* @__PURE__ */ new Set([
  "about",
  "and",
  "for",
  "from",
  "into",
  "that",
  "the",
  "this",
  "with",
  "workspace",
  "want",
  "need",
  "make",
  "have",
  "help",
  "use",
  "using",
  "our",
  "your"
]);
function P(e) {
  return typeof e == "string" ? e.trim() : "";
}
function Se(e, t) {
  return P(e).slice(0, t);
}
function go(e) {
  return e.slice(0, co).map((t) => ({
    component: Y(t).trim(),
    title: Se(Z(t), Nt),
    description: Se(t.description, uo),
    keywords: (t.keywords || []).slice(0, bo).map((n) => Se(String(n), po)).filter(Boolean)
  })).filter((t) => t.component);
}
function mo(e, t, n) {
  const o = /* @__PURE__ */ new Map();
  for (const l of n) {
    const i = Se(Z(l), Nt);
    if (i)
      for (const u of ae(l)) o.has(u) || o.set(u, i);
  }
  const a = /* @__PURE__ */ new Map(), s = (l, i, u) => {
    const p = P(l), w = p.toLowerCase();
    if (!p) return;
    const m = o.get(w), h = Se(i, 48), v = a.get(w);
    a.set(w, {
      component: p,
      ...m && m.toLowerCase() !== w || v?.title ? { title: m || v?.title } : {},
      ...h || v?.version ? { version: h || v?.version } : {},
      relationship: u === "root" || v?.relationship === "root" ? "root" : "transitive"
    });
  }, r = /* @__PURE__ */ new Set();
  for (const l of e) {
    if (l.installed === !1) {
      for (const i of ae(l)) r.add(i);
      continue;
    }
    s(l.component, l.version, l.is_root === !1 ? "transitive" : "root");
  }
  for (const l of t) {
    const i = ae({ module: l.name, name: l.name });
    if (l.installed === !1 || i.some((p) => r.has(p))) continue;
    const u = l.used_by_count ?? l.used_by?.length ?? 0;
    l.is_root !== !0 && l.transitive === !0 && u === 0 || s(
      l.name,
      l.version,
      l.is_root === !0 || l.transitive === !1 ? "root" : "transitive"
    );
  }
  return Array.from(a.values()).sort((l, i) => +(l.relationship === "transitive") - +(i.relationship === "transitive") || D(l.component, i.component)).slice(0, fo);
}
function D(e, t) {
  const n = e.trim().toLowerCase(), o = t.trim().toLowerCase();
  return n < o ? -1 : n > o ? 1 : 0;
}
function ve(e) {
  const t = P(e.org);
  if (t) return t;
  if (typeof e.organization == "string") return e.organization.trim();
  if (e.organization && typeof e.organization == "object") {
    const o = e.organization;
    return P(o.slug) || P(o.name);
  }
  const n = Y(e);
  return n.includes("/") ? n.split("/")[0] : "";
}
function vo(e) {
  return de(e) || ve(e).toLowerCase() === ot;
}
function ht(e, t) {
  const n = /* @__PURE__ */ new Set();
  for (const a of e.toLowerCase().match(/[a-z0-9][a-z0-9_-]{2,}/g) || [])
    ho.has(a) || n.add(a);
  const o = new Set(Array.from(t, (a) => String(a)));
  for (const a of lo)
    if (o.has(a.id))
      for (const s of a.terms) n.add(s);
  return Array.from(n);
}
function Et(e) {
  return {
    component: Y(e).toLowerCase(),
    title: Z(e).toLowerCase(),
    description: P(e.description).toLowerCase(),
    keywords: new Set((e.keywords || []).map((t) => String(t).trim().toLowerCase()).filter(Boolean))
  };
}
function yo(e, t) {
  if (t.length === 0) return 1;
  const n = Et(e);
  let o = 0;
  for (const a of t)
    n.keywords.has(a) && (o += 40), n.component.split(/[^a-z0-9]+/).includes(a) ? o += 28 : n.component.includes(a) && (o += 12), n.title.split(/[^a-z0-9]+/).includes(a) ? o += 24 : n.title.includes(a) && (o += 10), n.description.includes(a) && (o += 5);
  return o;
}
function wo(e, t = []) {
  const n = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set();
  for (const a of e) {
    const s = ae(a);
    if (a.installed === !1) {
      for (const r of s) o.add(r);
      continue;
    }
    for (const r of s) n.add(r);
  }
  for (const a of t) {
    if (a.installed === !1) continue;
    const s = ae({ module: a.name, name: a.name });
    if (!s.some((r) => o.has(r)))
      for (const r of s) n.add(r);
  }
  return n;
}
function ko(e, t) {
  const n = /* @__PURE__ */ new Map(), o = e.slice().sort((a, s) => {
    const r = ae(a)[0] || "", l = ae(s)[0] || "";
    return D(r, l) || Number(de(s)) - Number(de(a)) || D(ve(a), ve(s)) || D(Z(a), Z(s)) || D(P(a.description), P(s.description)) || D((a.keywords || []).map(String).sort(D).join("\0"), (s.keywords || []).map(String).sort(D).join("\0")) || Ee(s.total_downloads) - Ee(a.total_downloads) || D(P(a.type), P(s.type)) || D(P(a.latest_version), P(s.latest_version)) || D(P(a.id), P(s.id));
  });
  for (const a of o) {
    if (!At(a) || dn(a)) continue;
    const s = ae(a), r = s[0];
    !r || s.some((l) => t.has(l)) || n.has(r) || n.set(r, a);
  }
  return Array.from(n.values());
}
function gt(e, t, n = 5) {
  if (!Array.isArray(e)) return [];
  const o = /* @__PURE__ */ new Map();
  for (const r of t) {
    const l = String(r || "").trim();
    l && !o.has(l.toLowerCase()) && o.set(l.toLowerCase(), l);
  }
  const a = [], s = /* @__PURE__ */ new Set();
  for (const r of e) {
    if (typeof r != "string") continue;
    const l = r.trim().toLowerCase(), i = o.get(l);
    if (!(!i || s.has(l)) && (s.add(l), a.push(i), a.length >= n))
      break;
  }
  return a;
}
function mt(e, t) {
  const n = Et(e);
  return t.some((o) => n.keywords.has(o) || n.component.includes(o) || n.title.includes(o));
}
function $o(e, t, n = 3) {
  const o = [], a = /* @__PURE__ */ new Set(), r = e.flatMap((l) => l.modules).some((l) => mt(l, t));
  for (const l of e)
    for (const i of l.modules) {
      if (r && !mt(i, t)) continue;
      const u = Y(i).trim(), p = u.toLowerCase();
      if (!(!u || a.has(p)) && (a.add(p), o.push(u), o.length >= n))
        return o;
    }
  return o;
}
function Xe(e, t) {
  return e.map((n) => ({ module: n, score: yo(n, t) })).filter((n) => t.length === 0 || n.score > 0).sort((n, o) => o.score - n.score || Ee(o.module.total_downloads) - Ee(n.module.total_downloads) || D(Z(n.module), Z(o.module)) || D(Y(n.module), Y(o.module))).map((n) => n.module);
}
function Ee(e) {
  const t = Number(e);
  return Number.isFinite(t) ? t : 0;
}
function Qe(e, t, n) {
  const o = e.filter((u) => !de(u)), a = Xe(
    o.filter((u) => ve(u).toLowerCase() === ot),
    t
  ), s = [];
  a.length && s.push({ id: "official", title: "Recommended by KickSide", modules: a, private: !1 });
  const r = /* @__PURE__ */ new Map(), l = n.slice().sort((u, p) => D(P(u.name), P(p.name)) || D(P(u.display_name), P(p.display_name)));
  for (const u of l) {
    const p = P(u.name).toLowerCase();
    p && !r.has(p) && r.set(p, u);
  }
  for (const [u, p] of Array.from(r.entries()).sort(([w], [m]) => D(w, m))) {
    const w = Xe(
      e.filter((m) => de(m) && ve(m).toLowerCase() === u),
      t
    );
    w.length && s.push({
      id: `private:${u}`,
      title: `Private modules from ${P(p.display_name) || P(p.name)}`,
      modules: w,
      private: !0
    });
  }
  const i = Xe(
    o.filter((u) => ve(u).toLowerCase() !== ot),
    t
  );
  return i.length && s.push({ id: "community", title: "Other available modules", modules: i, private: !1 }), s;
}
const _t = "kickside.hub:onboarding_profile", Co = /^[a-z0-9][a-z0-9._-]*\/[a-z0-9][a-z0-9._-]*$/i, Rt = /^[a-z0-9][a-z0-9._-]*$/i, So = /* @__PURE__ */ new Set(["offer", "included", "connection", "administrator"]);
function ue(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function z(e, t) {
  return typeof e == "string" ? e.trim().slice(0, t) : "";
}
function le(e, t) {
  const n = e.trim().toLowerCase(), o = t.trim().toLowerCase();
  return n < o ? -1 : n > o ? 1 : 0;
}
function Ao(e) {
  const t = ue(e);
  return { ...ue(t.data), ...t };
}
function To(e) {
  if (typeof e == "boolean") return e;
  if (typeof e == "number") return Number.isFinite(e) ? e : null;
  if (Array.isArray(e)) return e;
  if (e && typeof e == "object") return ue(e);
  const t = z(e, 500);
  return t || null;
}
function xo(e) {
  if (!Array.isArray(e)) return [];
  const t = [], n = /* @__PURE__ */ new Set();
  for (const o of e) {
    const a = ue(o), s = z(a.name, 200), r = To(a.value);
    !s || r === null || n.has(s) || (n.add(s), t.push({ name: s, value: r }));
  }
  return t;
}
function Bo(e) {
  const t = typeof e == "string" ? { component: e } : ue(e), n = z(t.component, 200);
  if (!Co.test(n)) return null;
  const o = z(t.title, 100), a = z(t.description, 200), s = z(t.needs_model, 40), r = xo(t.parameters);
  return {
    component: n,
    ...o ? { title: o } : {},
    ...a ? { description: a } : {},
    ...r.length ? { parameters: r } : {},
    ...Rt.test(s) ? { needsModel: s } : {}
  };
}
function at(e, t) {
  if (!Array.isArray(e)) return [];
  const n = [];
  for (const o of e) {
    const a = Bo(o), s = a?.component.toLowerCase();
    !a || !s || t.has(s) || (t.add(s), n.push(a));
  }
  return n;
}
function zt(e) {
  return e.map(({ needsModel: t, ...n }) => n);
}
function Lo(e, t) {
  if (!Array.isArray(e)) return [];
  const n = [], o = /* @__PURE__ */ new Set();
  for (const a of e) {
    const s = ue(a), r = z(s.id, 80), l = z(s.title, 100);
    if (!Rt.test(r) || !l || o.has(r)) continue;
    const i = zt(at(s.options, t));
    i.length < 2 || (o.add(r), n.push({ id: r, title: l, description: z(s.description, 200), options: i }));
  }
  return n;
}
function Io(e) {
  if (z(e.within, 80)) return "within";
  const t = z(e.placement, 40);
  return So.has(t) ? t : "offer";
}
function vt(e) {
  return [...e.packages, ...e.addons, ...e.chooseOne.flatMap((n) => n.options)].map((n) => `${n.component}\0${n.title || ""}\0${JSON.stringify(n.parameters || [])}`).join("");
}
function Oo(e) {
  if (!Array.isArray(e)) return [];
  const t = [];
  for (const o of e) {
    const a = Ao(o), s = ue(a.meta);
    if (s.type !== _t || s.private === !0 || a.enabled === !1) continue;
    const r = z(a.profile, 80) || z(a.key, 80) || z(a.id, 160), l = z(a.title, 100);
    if (!r || !l) continue;
    const i = Io(a), u = /* @__PURE__ */ new Set(), p = zt(at(a.packages, u)), w = i === "offer", m = z(a.within, 80);
    t.push({
      id: r,
      title: l,
      description: z(a.description, 280),
      icon: z(a.icon, 100) || "tabler:packages",
      order: Number.isFinite(Number(a.order)) ? Number(a.order) : 500,
      placement: i,
      ...m ? { within: m } : {},
      group: z(a.group, 80) || l,
      needsAccount: a.needs_account === !0,
      selected: w && a.selected === !0,
      publicOnly: a.public_only === !0,
      packages: p,
      addons: w ? at(a.addons, u) : [],
      chooseOne: w ? Lo(a.choose_one, u) : []
    });
  }
  t.sort((o, a) => le(o.id, a.id) || o.order - a.order || le(o.title, a.title) || le(o.description, a.description) || le(o.placement, a.placement) || Number(a.selected) - Number(o.selected) || le(vt(o), vt(a)));
  const n = /* @__PURE__ */ new Map();
  for (const o of t) {
    const a = o.id.toLowerCase();
    n.has(a) || n.set(a, o);
  }
  return Array.from(n.values()).sort((o, a) => o.order - a.order || le(o.title, a.title) || le(o.id, a.id));
}
function yt(e) {
  return [...e.packages, ...e.addons, ...e.chooseOne.flatMap((t) => t.options)];
}
const wt = 100;
function Mo({ hub: e, prompt: t, browseQuery: n }) {
  const o = O(!0), a = O(""), s = O(""), r = O(!1), l = O(""), i = O(!1), u = O([]), p = O([]), w = O(/* @__PURE__ */ new Set()), m = O([]), h = O([]), v = O([]);
  let N = Promise.resolve();
  const J = C(() => ht(t.value, /* @__PURE__ */ new Set())), be = C(() => ht(n.value, /* @__PURE__ */ new Set())), pe = C(() => ro(u.value)), se = C(() => {
    const g = /* @__PURE__ */ new Map();
    for (const k of u.value)
      if (k.placement !== "administrator")
        for (const S of yt(k)) {
          const T = S.component.toLowerCase();
          g.set(T, g.get(T) || !1 || k.publicOnly);
        }
    return g;
  }), M = C(() => ko(p.value, w.value).filter((g) => vo(g) && !pe.value.has(q(g)))), U = C(() => new Set(M.value.map(q))), E = C(() => new Set(p.value.filter((g) => g.visibility === "public" && !de(g) && At(g) && (!g.status || g.status === "published") && !!g.latest_version).map(q))), _ = C(() => p.value.filter((g) => {
    const k = q(g);
    return pe.value.has(k) ? !1 : se.value.has(k) ? !se.value.get(k) || E.value.has(k) : U.value.has(k);
  })), W = C(() => new Set(_.value.map(q))), X = C(() => Qe(M.value, [], v.value)), fe = C(() => Qe(M.value, J.value, v.value)), ee = C(() => Qe(M.value, be.value, v.value)), we = C(() => ee.value.reduce((g, k) => g + k.modules.length, 0)), ke = C(() => mo(
    m.value,
    h.value,
    p.value
  )), ze = C(() => ({ known: i.value, keys: w.value }));
  function te(g, k) {
    const S = g?.response?.data;
    return typeof S?.error == "string" && S.error ? S.error : g instanceof Error && g.message ? g.message : k;
  }
  function q(g) {
    return Y(g).toLowerCase();
  }
  function he(g) {
    const k = g.toLowerCase();
    return _.value.find((S) => q(S) === k) || null;
  }
  function Te(g) {
    const k = g.toLowerCase();
    for (const S of u.value) {
      const T = yt(S).find((R) => R.component.toLowerCase() === k);
      if (T?.title) return T.title;
    }
    return "";
  }
  function Fe(g) {
    const k = Te(g);
    if (k) return k;
    const S = he(g);
    return S ? Z(S) : g.split("/").pop() || g;
  }
  function Ke(g) {
    const k = g.toLowerCase();
    return i.value && w.value.has(k) ? "available" : r.value ? W.value.has(k) ? "available" : "unavailable" : "checking";
  }
  function ne(g) {
    const k = new Map(p.value.map((S) => [q(S), S]));
    for (const S of g) {
      const T = q(S);
      T && !k.has(T) && k.set(T, S);
    }
    p.value = Array.from(k.values());
  }
  async function $e() {
    const g = await e.listDependencies({ includeEntries: !1, includeMigrations: !1 });
    m.value = g.dependencies || [], h.value = g.modules || [], w.value = wo(
      g.dependencies || [],
      g.modules || []
    ), i.value = !0;
  }
  async function Ve() {
    const g = [];
    for (let k = 0; ; k += wt) {
      const { data: S } = await Je.get("/api/v1/keeper/registry/entries", {
        params: { kind: "registry.entry", "meta.type": _t, limit: wt, offset: k }
      });
      for (const T of Array.isArray(S?.entries) ? S.entries : []) {
        const R = T && typeof T == "object" ? T.id : void 0;
        typeof R == "string" && R && g.push(R);
      }
      if (S?.has_more !== !0) return g;
    }
  }
  async function Q() {
    try {
      const g = await Ve(), k = [], S = await Promise.all(g.map(async (T) => {
        try {
          const { data: R } = await Je.get("/api/v1/keeper/registry/entry", { params: { id: T } });
          if (R?.entry) return R.entry;
        } catch {
        }
        return k.push(T), null;
      }));
      u.value = Oo(S.filter(Boolean)), k.length ? a.value = `Some setup offers could not be read: ${k.sort().join(", ")}.` : a.value = u.value.length ? "" : "No setup offers are declared. You can still browse the catalog.";
    } catch (g) {
      u.value = [], a.value = te(g, "Setup offers could not be loaded. You can still browse the catalog.");
    }
  }
  async function ie(g) {
    v.value = g.authenticated && g.expired !== !0 ? g.orgs || [] : [];
    const k = await Promise.all(v.value.map((S) => String(S.name || "").trim()).filter(Boolean).map((S) => e.fetchAllByKeyword(S).catch(() => [])));
    for (const S of k) ne(S);
  }
  async function De() {
    const g = new Set(p.value.map(q)), k = [];
    for (const [T, R] of se.value)
      (R ? !E.value.has(T) : !g.has(T)) && k.push([T, R]);
    const S = await Promise.all(k.map(([T, R]) => {
      const qe = T.split("/").pop() || T;
      return e.browseModules({ query: qe, pageSize: 100, ...R ? { visibility: "public" } : {} }).then((je) => (je.items || []).filter((Ue) => q(Ue) === T)).catch(() => []);
    }));
    for (const T of S) ne(T);
  }
  async function xe(g, k) {
    ne(await g), await ie(await k), await De();
  }
  async function Ce() {
    o.value = !0, r.value = !1, l.value = "", p.value = [];
    const g = e.fetchAllByKeyword(["kickside", "kickside-plugin"]), k = e.authStatus().catch(() => ({ success: !0, authenticated: !1 })), S = $e().catch((R) => {
      l.value = te(R, "Installed modules could not be read.");
    }), T = Q().finally(() => {
      o.value = !1;
    });
    N = Promise.all([T, S]).then(() => xe(g, k)).catch((R) => {
      l.value = te(R, "The Hub catalog could not be read.");
    }).finally(() => {
      r.value = !0;
    }), await T;
  }
  function Be() {
    return N;
  }
  return {
    profilesLoading: o,
    profileError: a,
    error: s,
    catalogReady: r,
    catalogError: l,
    installedKnown: i,
    profiles: u,
    candidates: p,
    installed: w,
    installedState: ze,
    installedDependencies: m,
    installedModules: h,
    organizations: v,
    tokens: J,
    browseTokens: be,
    available: M,
    selectableCandidates: _,
    catalogGroups: X,
    matchingGroups: fe,
    browseGroups: ee,
    browseResultCount: we,
    workspaceComponents: ke,
    apiMessage: te,
    candidateKey: q,
    candidateById: he,
    queuedLabel: Fe,
    availability: Ke,
    mergeCandidates: ne,
    loadInstalled: $e,
    load: Ce,
    whenCatalogReady: Be
  };
}
function Po({ hub: e, emit: t, prompt: n, tokens: o, catalogGroups: a, matchingGroups: s, workspaceComponents: r, mergeCandidates: l, addQueued: i, apiMessage: u, error: p }) {
  const w = O(!1), m = O(null);
  let h = null;
  async function v() {
    if (w.value) return;
    const M = o.value.slice(0, 6);
    if (M.length) {
      w.value = !0, p.value = "";
      try {
        const U = await Promise.all(M.map((W) => e.browseModules({ query: W, pageSize: 100 }).then((X) => X.items || []).catch(() => [])));
        for (const W of U) l(W);
        const E = a.value.flatMap((W) => W.modules), _ = await be(E);
        if (_.status !== "success") {
          m.value = {
            tone: "warning",
            message: _.message || "AI recommendations are unavailable. You can match the live catalog or browse packages."
          };
          return;
        }
        if (!_.ids.length) {
          m.value = { tone: "info", message: "AI did not find a suitable package in the live catalog." };
          return;
        }
        i(_.ids), m.value = {
          tone: "success",
          message: `${_.ids.length} package${_.ids.length === 1 ? "" : "s"} added to your selection. Review the list, then install when ready.`
        };
      } catch (U) {
        m.value = { tone: "warning", message: u(U, "AI recommendations are unavailable.") };
      } finally {
        w.value = !1;
      }
    }
  }
  function N() {
    return n.value.trim();
  }
  function J(M, U) {
    if (Array.isArray(M)) return { status: "success", ids: gt(M, U) };
    if (!M || typeof M != "object") return { status: "error", ids: [], message: "The recommendation service returned an invalid response." };
    const E = M;
    if (E.success === !0) return { status: "success", ids: gt(E.component_ids, U) };
    const _ = typeof E.error == "string" && E.error.trim() ? E.error.trim() : "AI recommendations are unavailable.";
    return { status: E.code === "MODEL_UNAVAILABLE" ? "unavailable" : "error", ids: [], message: _ };
  }
  async function be(M) {
    const U = go(M), E = U.map((W) => W.component);
    if (!E.length) return { status: "error", ids: [], message: "No installable catalog packages are available." };
    h && h.abort();
    const _ = new AbortController();
    return h = _, new Promise((W) => {
      let X = !1, fe = !1;
      const ee = (ke) => {
        X || (X = !0, clearTimeout(we), h === _ && (h = null), W(J(ke, E)));
      }, we = setTimeout(() => {
        _.abort(), ee({ success: !1, code: "TIMEOUT", error: "AI recommendations timed out." });
      }, 8e3);
      t("instrumentRecommendations", {
        need: N(),
        candidate_ids: [...E],
        candidates: U,
        workspace_context: { configured_components: r.value },
        signal: _.signal,
        accept: () => {
          X || (fe = !0);
        },
        respond: ee
      }), fe || ee({ success: !1, code: "MODEL_UNAVAILABLE", error: "No configured AI model is available for this onboarding session." });
    });
  }
  function pe() {
    const M = $o(s.value, o.value);
    if (!M.length) {
      m.value = { tone: "info", message: "No catalog packages matched. Try another description or browse packages." };
      return;
    }
    i(M), m.value = {
      tone: "info",
      message: `${M.length} package${M.length === 1 ? "" : "s"} matched from catalog metadata and added to your selection.`
    };
  }
  function se() {
    h?.abort(), h = null;
  }
  return { searching: w, recommendationNotice: m, recommend: v, matchCatalog: pe, abort: se };
}
const No = 8e3;
function Eo(e) {
  const t = O({});
  let n = null;
  function o(r, l) {
    const i = l && typeof l == "object" && !Array.isArray(l) ? l : {};
    t.value = Object.fromEntries(r.map((u) => {
      const p = Object.hasOwn(i, u) ? i[u] : null;
      return [u, typeof p == "boolean" ? p : null];
    }));
  }
  function a(r) {
    const l = Array.from(new Set(r.filter(Boolean)));
    if (!l.length) return;
    n?.abort();
    const i = new AbortController();
    n = i;
    let u = !1, p = !1;
    const w = (h) => {
      u || i.signal.aborted || n !== i || (u = !0, clearTimeout(m), o(l, h));
    }, m = setTimeout(() => {
      w({}), i.abort();
    }, No);
    i.signal.addEventListener("abort", () => clearTimeout(m), { once: !0 }), e("instrumentModelCapabilities", {
      capabilities: [...l],
      signal: i.signal,
      accept: () => {
        u || (p = !0);
      },
      respond: w
    }), p || w({});
  }
  function s() {
    n?.abort(), n = null;
  }
  return { capabilities: t, request: a, abort: s };
}
function _o(e, t) {
  const n = O([]), o = O(!1), a = O(""), s = C(() => n.value.flatMap((i) => i.descriptor ? [i.descriptor] : []));
  async function r() {
    try {
      n.value = (await e.installedRequiredSetups()).filter((i) => !i.ready);
    } catch (i) {
      a.value = t(i, "The required setup status could not be read. Try again.");
    }
  }
  async function l() {
    if (!(o.value || !s.value.length)) {
      o.value = !0, a.value = "";
      try {
        await un(e, s.value);
      } catch (i) {
        a.value = `${t(i, "Required setup did not finish.")} Run the setup again, or continue and finish it later in Settings, Modules.`;
      }
      await r(), o.value = !1;
    }
  }
  return { pending: n, finishing: o, setupError: a, runnable: s, refreshSetups: r, finishSetups: l };
}
var Ro = `
    .p-toggleswitch {
        display: inline-block;
        width: dt('toggleswitch.width');
        height: dt('toggleswitch.height');
    }

    .p-toggleswitch-input {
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
        border-radius: dt('toggleswitch.border.radius');
    }

    .p-toggleswitch-slider {
        cursor: pointer;
        width: 100%;
        height: 100%;
        border-width: dt('toggleswitch.border.width');
        border-style: solid;
        border-color: dt('toggleswitch.border.color');
        background: dt('toggleswitch.background');
        transition:
            background dt('toggleswitch.transition.duration'),
            color dt('toggleswitch.transition.duration'),
            border-color dt('toggleswitch.transition.duration'),
            outline-color dt('toggleswitch.transition.duration'),
            box-shadow dt('toggleswitch.transition.duration');
        border-radius: dt('toggleswitch.border.radius');
        outline-color: transparent;
        box-shadow: dt('toggleswitch.shadow');
    }

    .p-toggleswitch-handle {
        position: absolute;
        top: 50%;
        display: flex;
        justify-content: center;
        align-items: center;
        background: dt('toggleswitch.handle.background');
        color: dt('toggleswitch.handle.color');
        width: dt('toggleswitch.handle.size');
        height: dt('toggleswitch.handle.size');
        inset-inline-start: dt('toggleswitch.gap');
        margin-block-start: calc(-1 * calc(dt('toggleswitch.handle.size') / 2));
        border-radius: dt('toggleswitch.handle.border.radius');
        transition:
            background dt('toggleswitch.transition.duration'),
            color dt('toggleswitch.transition.duration'),
            inset-inline-start dt('toggleswitch.slide.duration'),
            box-shadow dt('toggleswitch.slide.duration');
    }

    .p-toggleswitch.p-toggleswitch-checked .p-toggleswitch-slider {
        background: dt('toggleswitch.checked.background');
        border-color: dt('toggleswitch.checked.border.color');
    }

    .p-toggleswitch.p-toggleswitch-checked .p-toggleswitch-handle {
        background: dt('toggleswitch.handle.checked.background');
        color: dt('toggleswitch.handle.checked.color');
        inset-inline-start: calc(dt('toggleswitch.width') - calc(dt('toggleswitch.handle.size') + dt('toggleswitch.gap')));
    }

    .p-toggleswitch:not(.p-disabled):has(.p-toggleswitch-input:hover) .p-toggleswitch-slider {
        background: dt('toggleswitch.hover.background');
        border-color: dt('toggleswitch.hover.border.color');
    }

    .p-toggleswitch:not(.p-disabled):has(.p-toggleswitch-input:hover) .p-toggleswitch-handle {
        background: dt('toggleswitch.handle.hover.background');
        color: dt('toggleswitch.handle.hover.color');
    }

    .p-toggleswitch:not(.p-disabled):has(.p-toggleswitch-input:hover).p-toggleswitch-checked .p-toggleswitch-slider {
        background: dt('toggleswitch.checked.hover.background');
        border-color: dt('toggleswitch.checked.hover.border.color');
    }

    .p-toggleswitch:not(.p-disabled):has(.p-toggleswitch-input:hover).p-toggleswitch-checked .p-toggleswitch-handle {
        background: dt('toggleswitch.handle.checked.hover.background');
        color: dt('toggleswitch.handle.checked.hover.color');
    }

    .p-toggleswitch:not(.p-disabled):has(.p-toggleswitch-input:focus-visible) .p-toggleswitch-slider {
        box-shadow: dt('toggleswitch.focus.ring.shadow');
        outline: dt('toggleswitch.focus.ring.width') dt('toggleswitch.focus.ring.style') dt('toggleswitch.focus.ring.color');
        outline-offset: dt('toggleswitch.focus.ring.offset');
    }

    .p-toggleswitch.p-invalid > .p-toggleswitch-slider {
        border-color: dt('toggleswitch.invalid.border.color');
    }

    .p-toggleswitch.p-disabled {
        opacity: 1;
    }

    .p-toggleswitch.p-disabled .p-toggleswitch-slider {
        background: dt('toggleswitch.disabled.background');
    }

    .p-toggleswitch.p-disabled .p-toggleswitch-handle {
        background: dt('toggleswitch.handle.disabled.background');
    }
`, zo = {
  root: {
    position: "relative"
  }
}, Fo = {
  root: function(t) {
    var n = t.instance, o = t.props;
    return ["p-toggleswitch p-component", {
      "p-toggleswitch-checked": n.checked,
      "p-disabled": o.disabled,
      "p-invalid": n.$invalid
    }];
  },
  input: "p-toggleswitch-input",
  slider: "p-toggleswitch-slider",
  handle: "p-toggleswitch-handle"
}, Ko = _e.extend({
  name: "toggleswitch",
  style: Ro,
  classes: Fo,
  inlineStyles: zo
}), Vo = {
  name: "BaseToggleSwitch",
  extends: bn,
  props: {
    trueValue: {
      type: null,
      default: !0
    },
    falseValue: {
      type: null,
      default: !1
    },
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
  style: Ko,
  provide: function() {
    return {
      $pcToggleSwitch: this,
      $parentInstance: this
    };
  }
}, Ft = {
  name: "ToggleSwitch",
  extends: Vo,
  inheritAttrs: !1,
  emits: ["change", "focus", "blur"],
  methods: {
    getPTOptions: function(t) {
      var n = t === "root" ? this.ptmi : this.ptm;
      return n(t, {
        context: {
          checked: this.checked,
          disabled: this.disabled
        }
      });
    },
    onChange: function(t) {
      if (!this.disabled && !this.readonly) {
        var n = this.checked ? this.falseValue : this.trueValue;
        this.writeValue(n, t), this.$emit("change", t);
      }
    },
    onFocus: function(t) {
      this.$emit("focus", t);
    },
    onBlur: function(t) {
      var n, o;
      this.$emit("blur", t), (n = (o = this.formField).onBlur) === null || n === void 0 || n.call(o, t);
    }
  },
  computed: {
    checked: function() {
      return this.d_value === this.trueValue;
    },
    dataP: function() {
      return it({
        checked: this.checked,
        disabled: this.disabled,
        invalid: this.$invalid
      });
    }
  }
}, Do = ["data-p-checked", "data-p-disabled", "data-p"], qo = ["id", "checked", "tabindex", "disabled", "readonly", "aria-checked", "aria-labelledby", "aria-label", "aria-invalid"], jo = ["data-p"], Uo = ["data-p"];
function Wo(e, t, n, o, a, s) {
  return d(), b("div", F({
    class: e.cx("root"),
    style: e.sx("root")
  }, s.getPTOptions("root"), {
    "data-p-checked": s.checked,
    "data-p-disabled": e.disabled,
    "data-p": s.dataP
  }), [c("input", F({
    id: e.inputId,
    type: "checkbox",
    role: "switch",
    class: [e.cx("input"), e.inputClass],
    style: e.inputStyle,
    checked: s.checked,
    tabindex: e.tabindex,
    disabled: e.disabled,
    readonly: e.readonly,
    "aria-checked": s.checked,
    "aria-labelledby": e.ariaLabelledby,
    "aria-label": e.ariaLabel,
    "aria-invalid": e.invalid || void 0,
    onFocus: t[0] || (t[0] = function() {
      return s.onFocus && s.onFocus.apply(s, arguments);
    }),
    onBlur: t[1] || (t[1] = function() {
      return s.onBlur && s.onBlur.apply(s, arguments);
    }),
    onChange: t[2] || (t[2] = function() {
      return s.onChange && s.onChange.apply(s, arguments);
    })
  }, s.getPTOptions("input")), null, 16, qo), c("div", F({
    class: e.cx("slider")
  }, s.getPTOptions("slider"), {
    "data-p": s.dataP
  }), [c("div", F({
    class: e.cx("handle")
  }, s.getPTOptions("handle"), {
    "data-p": s.dataP
  }), [Ae(e.$slots, "handle", {
    checked: s.checked
  })], 16, Uo)], 16, jo)], 16, Do);
}
Ft.render = Wo;
const Ho = ["aria-pressed", "aria-controls", "disabled"], Go = { class: "obm-offer-icon" }, Yo = { class: "obm-offer-copy" }, Xo = { class: "obm-offer-title" }, Qo = { class: "obm-offer-promise" }, Zo = {
  key: 0,
  class: "obm-offer-hint"
}, Jo = { class: "obm-offer-state" }, ea = ["id"], ta = ["aria-label"], na = { class: "obm-addon-copy" }, oa = { class: "obm-addon-title" }, aa = {
  key: 0,
  class: "obm-addon-desc"
}, sa = ["for"], ia = { class: "obm-addon-title" }, ra = {
  key: 0,
  class: "obm-addon-desc"
}, la = ["id"], ca = { class: "obm-choice-title" }, da = {
  key: 0,
  class: "obm-choice-desc"
}, ua = { class: "obm-choice-options" }, ba = ["name", "value", "checked", "disabled", "onChange"], pa = { key: 0 }, fa = { class: "obm-choice-option is-later" }, ha = ["name", "checked", "disabled", "onChange"], ga = /* @__PURE__ */ ye({
  __name: "OnboardOffer",
  props: {
    profile: {},
    selection: {},
    installed: {},
    capabilities: {},
    disabled: { type: Boolean }
  },
  emits: ["toggle", "addon", "choose"],
  setup(e, { emit: t }) {
    const n = e, o = t, a = C(() => ao(n.profile, n.selection, n.installed)), s = C(() => n.selection.offers.includes(n.profile.id)), r = C(() => n.profile.addons.length > 0 || n.profile.chooseOne.length > 0), l = C(() => ({ selected: "Selected", installed: "Installed", add: "Add" })[a.value]), i = C(() => ({
      selected: "tabler:circle-check-filled",
      installed: "tabler:circle-check",
      add: "tabler:circle-plus"
    })[a.value]), u = C(() => [
      ...n.profile.addons.map((m) => m.title || m.component),
      ...n.profile.chooseOne.map((m) => m.title)
    ].join(" · ")), p = C(() => `obm-offer-${n.profile.id}`);
    function w(m) {
      const h = Mt(m, n.capabilities);
      return h.available ? "" : h.reason === "checking" ? `Checking for a ${h.capability} model` : h.reason === "unchecked" ? `Could not check for a ${h.capability} model` : `Needs a ${h.capability} model`;
    }
    return (m, h) => (d(), b("li", {
      class: G(["obm-offer", [`is-${a.value}`, { "is-open": s.value }]])
    }, [
      c("button", {
        type: "button",
        class: "obm-offer-head",
        "aria-pressed": s.value,
        "aria-controls": r.value && s.value ? p.value : void 0,
        disabled: e.disabled,
        onClick: h[0] || (h[0] = (v) => o("toggle"))
      }, [
        c("span", Go, [
          x(f(L), {
            icon: e.profile.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ]),
        c("span", Yo, [
          c("span", Xo, $(e.profile.title), 1),
          c("span", Qo, $(e.profile.description), 1),
          r.value && !s.value ? (d(), b("span", Zo, "Optional: " + $(u.value), 1)) : A("", !0)
        ]),
        c("span", Jo, [
          x(f(L), {
            icon: i.value,
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          H(" " + $(l.value), 1)
        ])
      ], 8, Ho),
      r.value && s.value ? (d(), b("div", {
        key: 0,
        id: p.value,
        class: "obm-offer-body"
      }, [
        e.profile.addons.length ? (d(), b("ul", {
          key: 0,
          class: "obm-addons",
          "aria-label": `${e.profile.title} add-ons`
        }, [
          (d(!0), b(K, null, j(e.profile.addons, (v) => (d(), b("li", {
            key: v.component,
            class: "obm-addon"
          }, [
            f(Re)(e.installed, v.component) ? (d(), b(K, { key: 0 }, [
              c("span", na, [
                c("span", oa, $(v.title || v.component), 1),
                v.description ? (d(), b("span", aa, $(v.description), 1)) : A("", !0)
              ]),
              h[1] || (h[1] = c("span", { class: "obm-tag is-installed kx-tag-sm" }, "Installed", -1))
            ], 64)) : (d(), b(K, { key: 1 }, [
              c("label", {
                class: "obm-addon-copy",
                for: `${p.value}-${v.component}`
              }, [
                c("span", ia, $(v.title || v.component), 1),
                v.description ? (d(), b("span", ra, $(v.description), 1)) : A("", !0),
                w(v) ? (d(), b("span", {
                  key: 1,
                  id: `${p.value}-${v.component}-gate`,
                  class: "obm-tag is-gated kx-tag-sm"
                }, [
                  x(f(L), {
                    icon: "tabler:eye-off",
                    "aria-hidden": "true"
                  }),
                  H(" " + $(w(v)), 1)
                ], 8, la)) : A("", !0)
              ], 8, sa),
              x(f(Ft), {
                "input-id": `${p.value}-${v.component}`,
                "model-value": f(Pt)(e.selection, e.profile.id, v.component) && !w(v),
                disabled: e.disabled || !!w(v),
                "aria-describedby": w(v) ? `${p.value}-${v.component}-gate` : void 0,
                "onUpdate:modelValue": (N) => o("addon", v.component)
              }, null, 8, ["input-id", "model-value", "disabled", "aria-describedby", "onUpdate:modelValue"])
            ], 64))
          ]))), 128))
        ], 8, ta)) : A("", !0),
        (d(!0), b(K, null, j(e.profile.chooseOne, (v) => (d(), b("fieldset", {
          key: v.id,
          class: "obm-choice"
        }, [
          c("legend", null, [
            c("span", ca, $(v.title), 1),
            v.description ? (d(), b("span", da, $(v.description), 1)) : A("", !0)
          ]),
          c("div", ua, [
            (d(!0), b(K, null, j(v.options, (N) => (d(), b("label", {
              key: N.component,
              class: "obm-choice-option"
            }, [
              c("input", {
                type: "radio",
                name: `${p.value}-${v.id}`,
                value: N.component.toLowerCase(),
                checked: f(nt)(e.selection, e.profile.id, v.id) === N.component.toLowerCase(),
                disabled: e.disabled,
                onChange: (J) => o("choose", v.id, N.component)
              }, null, 40, ba),
              c("span", null, [
                H($(N.title || N.component) + " ", 1),
                N.description ? (d(), b("small", pa, $(N.description), 1)) : A("", !0)
              ])
            ]))), 128)),
            c("label", fa, [
              c("input", {
                type: "radio",
                name: `${p.value}-${v.id}`,
                value: "",
                checked: !f(nt)(e.selection, e.profile.id, v.id),
                disabled: e.disabled,
                onChange: (N) => o("choose", v.id, null)
              }, null, 40, ha),
              h[2] || (h[2] = c("span", null, "Choose later", -1))
            ])
          ])
        ]))), 128))
      ], 8, ea)) : A("", !0)
    ], 2));
  }
}), ma = { class: "obm-connections" }, va = { class: "obm-panel-intro" }, ya = ["aria-labelledby"], wa = ["id"], ka = { class: "obm-apps" }, $a = { class: "obm-app-copy" }, Ca = { class: "obm-app-title" }, Sa = {
  key: 0,
  class: "obm-app-desc"
}, Aa = {
  key: 0,
  class: "obm-tag is-installed kx-tag-sm"
}, Ta = {
  key: 0,
  class: "obm-tag is-account kx-tag-sm"
}, xa = ["aria-pressed", "aria-label", "disabled", "onClick"], Ba = /* @__PURE__ */ ye({
  __name: "OnboardConnections",
  props: {
    profiles: {},
    selection: {},
    installed: {},
    disabled: { type: Boolean }
  },
  emits: ["toggle"],
  setup(e, { emit: t }) {
    const n = e, o = t, a = C(() => {
      const r = [];
      for (const l of n.profiles) {
        const i = r.find((u) => u.title === l.group);
        i ? (i.apps.push(...l.packages), i.needsAccount ||= l.needsAccount) : r.push({ title: l.group, icon: l.icon, needsAccount: l.needsAccount, apps: [...l.packages] });
      }
      return r;
    });
    function s(r) {
      return n.selection.connections.includes(r.toLowerCase());
    }
    return (r, l) => (d(), b("div", ma, [
      c("p", va, [
        x(f(L), {
          icon: "tabler:plug",
          "aria-hidden": "true"
        }),
        l[0] || (l[0] = c("span", null, "Each app needs its own account. You connect it after you are in, from System → Modules. Pick any you want installed now.", -1))
      ]),
      (d(!0), b(K, null, j(a.value, (i, u) => (d(), b("section", {
        key: i.title,
        class: "obm-connection-group",
        "aria-labelledby": `obm-group-${u}`
      }, [
        c("h3", {
          id: `obm-group-${u}`
        }, [
          x(f(L), {
            icon: i.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          H(" " + $(i.title), 1)
        ], 8, wa),
        c("ul", ka, [
          (d(!0), b(K, null, j(i.apps, (p) => (d(), b("li", {
            key: p.component,
            class: "obm-app"
          }, [
            c("span", $a, [
              c("span", Ca, $(p.title || p.component), 1),
              p.description ? (d(), b("span", Sa, $(p.description), 1)) : A("", !0)
            ]),
            f(Re)(e.installed, p.component) ? (d(), b("span", Aa, "Installed")) : (d(), b(K, { key: 1 }, [
              i.needsAccount ? (d(), b("span", Ta, "Needs an account")) : A("", !0),
              c("button", {
                type: "button",
                class: G(["obm-app-add kx-btn sm", s(p.component) ? "kx-btn-soft" : "kx-btn-ghost"]),
                "aria-pressed": s(p.component),
                "aria-label": `${s(p.component) ? "Remove" : "Add"} ${p.title || p.component}`,
                disabled: e.disabled,
                onClick: (w) => o("toggle", p.component)
              }, [
                x(f(L), {
                  icon: s(p.component) ? "tabler:check" : "tabler:plus",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                H(" " + $(s(p.component) ? "Added" : "Add"), 1)
              ], 10, xa)
            ], 64))
          ]))), 128))
        ])
      ], 8, ya))), 128))
    ]));
  }
}), La = { class: "obm-browse" }, Ia = ["aria-busy"], Oa = { class: "obm-search" }, Ma = ["disabled"], Pa = ["disabled"], Na = { class: "obm-browse-search" }, Ea = { class: "obm-browse-count" }, _a = {
  key: 0,
  class: "obm-empty"
}, Ra = {
  key: 1,
  class: "obm-groups"
}, za = { class: "obm-group-head" }, Fa = { class: "obm-package-list" }, Ka = { class: "obm-package-icon" }, Va = { class: "obm-package-body" }, Da = { class: "obm-package-title" }, qa = {
  key: 0,
  class: "obm-private"
}, ja = ["aria-pressed", "aria-label", "disabled", "title", "onClick"], Ua = {
  key: 2,
  class: "obm-empty"
}, Wa = { key: 0 }, Ha = /* @__PURE__ */ ye({
  __name: "OnboardBrowse",
  props: /* @__PURE__ */ bt({
    groups: {},
    resultCount: {},
    ready: { type: Boolean },
    searching: { type: Boolean },
    canRecommend: { type: Boolean },
    notice: {},
    disabled: { type: Boolean },
    isPicked: { type: Function },
    pickedElsewhere: { type: Function }
  }, {
    prompt: { required: !0 },
    promptModifiers: {},
    query: { required: !0 },
    queryModifiers: {}
  }),
  emits: /* @__PURE__ */ bt(["recommend", "matchCatalog", "toggle"], ["update:prompt", "update:query"]),
  setup(e, { emit: t }) {
    const n = dt(e, "prompt"), o = dt(e, "query"), a = t;
    return (s, r) => (d(), b("div", La, [
      c("div", {
        class: "obm-prompt",
        "aria-busy": e.searching
      }, [
        r[6] || (r[6] = c("label", { for: "obm-need" }, "Recommend packages", -1)),
        c("div", Oa, [
          x(f(L), {
            icon: "tabler:sparkles",
            "aria-hidden": "true"
          }),
          oe(c("input", {
            id: "obm-need",
            "onUpdate:modelValue": r[0] || (r[0] = (l) => n.value = l),
            placeholder: "Describe what this workspace should do",
            onKeydown: r[1] || (r[1] = Jt(en((l) => a("recommend"), ["prevent"]), ["enter"]))
          }, null, 544), [
            [ut, n.value]
          ]),
          c("button", {
            type: "button",
            class: "kx-btn kx-btn-primary sm",
            disabled: e.searching || !e.canRecommend || e.disabled,
            onClick: r[2] || (r[2] = (l) => a("recommend"))
          }, [
            x(f(L), {
              icon: e.searching ? "tabler:loader-2" : "tabler:sparkles",
              class: G({ spin: e.searching }),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"]),
            H(" " + $(e.searching ? "Finding packages…" : "Recommend"), 1)
          ], 8, Ma)
        ]),
        r[7] || (r[7] = c("span", null, "AI picks only from installable packages and adds them to your setup.", -1)),
        e.notice ? (d(), b("div", {
          key: 0,
          class: G(["obm-recommendation-result", `is-${e.notice.tone}`]),
          role: "status"
        }, [
          c("span", null, $(e.notice.message), 1),
          e.notice.tone === "warning" ? (d(), b("button", {
            key: 0,
            type: "button",
            disabled: e.disabled,
            onClick: r[3] || (r[3] = (l) => a("matchCatalog"))
          }, "Match catalog instead", 8, Pa)) : A("", !0)
        ], 2)) : A("", !0)
      ], 8, Ia),
      c("div", Na, [
        x(f(L), {
          icon: "tabler:search",
          "aria-hidden": "true"
        }),
        oe(c("input", {
          "onUpdate:modelValue": r[4] || (r[4] = (l) => o.value = l),
          type: "search",
          placeholder: "Search packages",
          "aria-label": "Search available packages"
        }, null, 512), [
          [ut, o.value]
        ]),
        c("span", Ea, $(e.ready ? `${e.resultCount} available` : "Loading"), 1),
        o.value ? (d(), b("button", {
          key: 0,
          type: "button",
          "aria-label": "Clear package search",
          onClick: r[5] || (r[5] = (l) => o.value = "")
        }, [
          x(f(L), {
            icon: "tabler:x",
            "aria-hidden": "true"
          })
        ])) : A("", !0)
      ]),
      e.ready ? e.groups.length ? (d(), b("div", Ra, [
        (d(!0), b(K, null, j(e.groups, (l) => (d(), b("section", {
          key: l.id,
          class: "obm-group"
        }, [
          c("div", za, [
            x(f(L), {
              icon: l.private ? "tabler:lock" : l.id === "official" ? "tabler:rosette-discount-check" : "tabler:packages",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            c("h3", null, $(l.title), 1),
            c("span", null, $(l.modules.length), 1)
          ]),
          c("ul", Fa, [
            (d(!0), b(K, null, j(l.modules, (i) => (d(), b("li", {
              key: f(Y)(i),
              class: "obm-package-row",
              style: $t({ "--module-accent": f(pn)(i) })
            }, [
              c("div", Ka, [
                x(f(L), {
                  icon: f(fn)(i),
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              c("div", Va, [
                c("div", Da, [
                  c("strong", null, $(f(Z)(i)), 1),
                  f(de)(i) ? (d(), b("span", qa, "private")) : A("", !0)
                ]),
                c("code", null, $(f(Y)(i)), 1),
                c("p", null, $(i.description || "No description provided."), 1)
              ]),
              c("button", {
                type: "button",
                class: G(["kx-btn sm", e.isPicked(i) ? "kx-btn-soft" : "kx-btn-ghost"]),
                "aria-pressed": e.isPicked(i),
                "aria-label": `${e.isPicked(i) ? "Remove" : "Add"} ${f(Z)(i)}`,
                disabled: e.disabled || e.pickedElsewhere(i),
                title: e.pickedElsewhere(i) ? "Chosen on another tab. Change it there." : void 0,
                onClick: (u) => a("toggle", i)
              }, [
                x(f(L), {
                  icon: e.isPicked(i) ? "tabler:check" : "tabler:plus",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                H(" " + $(e.pickedElsewhere(i) ? "Selected" : e.isPicked(i) ? "Added" : "Add"), 1)
              ], 10, ja)
            ], 4))), 128))
          ])
        ]))), 128))
      ])) : (d(), b("div", Ua, [
        x(f(L), {
          icon: "tabler:package-off",
          "aria-hidden": "true"
        }),
        c("strong", null, $(o.value ? "No packages match this search" : "Everything available is already installed"), 1),
        o.value ? (d(), b("span", Wa, "Try another name or clear the search.")) : A("", !0)
      ])) : (d(), b("div", _a, [
        x(f(L), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        r[8] || (r[8] = c("span", null, "Loading the Hub catalog", -1))
      ]))
    ]));
  }
}), Ga = { class: "obm-review-head" }, Ya = {
  class: "obm-review-summary",
  "aria-live": "polite"
}, Xa = ["aria-expanded", "aria-label"], Qa = ["aria-valuenow"], Za = {
  id: "obm-review-details",
  class: "obm-review-details"
}, Ja = {
  key: 0,
  class: "obm-review-block",
  "aria-label": "Already included"
}, es = { class: "obm-review-included" }, ts = {
  key: 1,
  class: "obm-review-block",
  "aria-label": "Install progress"
}, ns = {
  key: 0,
  class: "obm-review-note is-warn",
  role: "status"
}, os = { class: "obm-review-list" }, as = ["title"], ss = { class: "obm-review-label" }, is = { key: 1 }, rs = {
  key: 2,
  class: "obm-review-block",
  "aria-label": "Packages that will install"
}, ls = {
  key: 0,
  class: "obm-review-list"
}, cs = { class: "obm-review-name" }, ds = {
  key: 1,
  class: "obm-review-empty"
}, us = {
  key: 3,
  class: "obm-review-block is-missing",
  "aria-label": "Not available"
}, bs = { class: "obm-review-list" }, ps = { class: "obm-review-name" }, fs = {
  key: 4,
  class: "obm-review-block",
  "aria-label": "Required setup"
}, hs = {
  key: 0,
  class: "obm-review-error",
  role: "alert"
}, gs = {
  key: 1,
  class: "obm-review-list"
}, ms = { class: "obm-review-name" }, vs = ["disabled"], ys = {
  key: 5,
  class: "obm-review-note"
}, ws = {
  key: 6,
  class: "obm-review-note is-warn",
  role: "status"
}, ks = ["disabled"], $s = {
  key: 1,
  class: "obm-review-foot"
}, Cs = /* @__PURE__ */ ye({
  __name: "OnboardReview",
  props: {
    included: {},
    rows: {},
    checking: { type: Boolean },
    notice: {},
    running: { type: Boolean },
    interrupted: { type: Boolean },
    ledger: {},
    completed: {},
    total: {},
    action: {},
    setups: {},
    setupError: {},
    finishingSetups: { type: Boolean },
    canFinishSetups: { type: Boolean }
  },
  emits: ["action", "finishSetups", "openModules"],
  setup(e, { emit: t }) {
    const n = e, o = t, a = O(!1), s = C(() => n.rows.filter((w) => w.availability !== "unavailable")), r = C(() => n.rows.filter((w) => w.availability === "unavailable")), l = C(() => n.total ? Math.round(n.completed / n.total * 100) : 0), i = C(() => n.running || n.total ? `${n.completed} of ${n.total} installed` : s.value.length ? `${s.value.length} package${s.value.length === 1 ? "" : "s"} will install` : "Nothing new to install"), u = {
      pending: "tabler:clock",
      installing: "tabler:loader-2",
      installed: "tabler:circle-check-filled",
      failed: "tabler:alert-circle"
    }, p = {
      pending: "Waiting",
      installing: "Installing",
      installed: "Installed",
      failed: "Failed"
    };
    return (w, m) => (d(), b("aside", {
      class: G(["obm-review", { "is-expanded": a.value }]),
      "aria-labelledby": "obm-review-title"
    }, [
      c("div", Ga, [
        m[4] || (m[4] = c("h2", { id: "obm-review-title" }, "Your setup", -1)),
        c("span", Ya, $(i.value), 1),
        c("button", {
          type: "button",
          class: "obm-review-toggle kx-iconbtn sm",
          "aria-expanded": a.value,
          "aria-controls": "obm-review-details",
          "aria-label": a.value ? "Hide setup details" : "Show setup details",
          onClick: m[0] || (m[0] = (h) => a.value = !a.value)
        }, [
          x(f(L), {
            icon: a.value ? "tabler:chevron-down" : "tabler:chevron-up",
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ], 8, Xa)
      ]),
      e.running || e.total ? (d(), b("div", {
        key: 0,
        class: "obm-review-progress",
        role: "progressbar",
        "aria-label": "Package installation progress",
        "aria-valuemin": "0",
        "aria-valuemax": "100",
        "aria-valuenow": l.value
      }, [
        c("span", {
          style: $t({ width: `${l.value}%` })
        }, null, 4)
      ], 8, Qa)) : A("", !0),
      c("div", Za, [
        e.included.length ? (d(), b("section", Ja, [
          m[5] || (m[5] = c("h3", null, "Already included", -1)),
          c("p", es, $(e.included.join(", ")), 1)
        ])) : A("", !0),
        e.ledger.length ? (d(), b("section", ts, [
          c("h3", null, $(e.running ? "Installing" : e.interrupted ? "Install stopped" : "Install results"), 1),
          e.interrupted ? (d(), b("p", ns, "The install stopped before it finished. Resume it to install the rest.")) : A("", !0),
          c("ul", os, [
            (d(!0), b(K, null, j(e.ledger, (h) => (d(), b("li", {
              key: h.component,
              class: G(`is-${h.status}`)
            }, [
              x(f(L), {
                icon: u[h.status],
                class: G({ spin: h.status === "installing" && !e.interrupted }),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              c("span", {
                class: "obm-review-name",
                title: h.label
              }, [
                c("span", ss, $(h.label), 1)
              ], 8, as),
              h.needsSettings ? (d(), b("button", {
                key: 0,
                type: "button",
                class: "kx-btn kx-btn-secondary sm obm-review-settings",
                onClick: m[1] || (m[1] = (v) => o("openModules"))
              }, " Open Modules ")) : (d(), b("em", is, $(p[h.status]), 1)),
              h.status === "failed" ? (d(), ce(hn, {
                key: 2,
                code: h.code,
                detail: h.detail,
                missing: h.missing
              }, null, 8, ["code", "detail", "missing"])) : A("", !0)
            ], 2))), 128))
          ])
        ])) : (d(), b("section", rs, [
          m[6] || (m[6] = c("h3", null, "Will install", -1)),
          s.value.length ? (d(), b("ul", ls, [
            (d(!0), b(K, null, j(s.value, (h) => (d(), b("li", {
              key: h.component
            }, [
              x(f(L), {
                icon: "tabler:package",
                "aria-hidden": "true"
              }),
              c("span", cs, $(h.label), 1)
            ]))), 128))
          ])) : (d(), b("p", ds, "Pick an offer, an app or a package."))
        ])),
        r.value.length ? (d(), b("section", us, [
          m[7] || (m[7] = c("h3", null, "Not found in the Hub catalog", -1)),
          c("ul", bs, [
            (d(!0), b(K, null, j(r.value, (h) => (d(), b("li", {
              key: h.component
            }, [
              x(f(L), {
                icon: "tabler:alert-triangle",
                "aria-hidden": "true"
              }),
              c("span", ps, [
                H($(h.label), 1),
                c("small", null, $(h.component) + " will not install", 1)
              ])
            ]))), 128))
          ])
        ])) : A("", !0),
        e.setups.length || e.setupError ? (d(), b("section", fs, [
          m[8] || (m[8] = c("h3", null, "Required setup", -1)),
          e.setupError ? (d(), b("p", hs, $(e.setupError), 1)) : A("", !0),
          e.setups.length ? (d(), b("ul", gs, [
            (d(!0), b(K, null, j(e.setups, (h) => (d(), b("li", {
              key: h.requirement
            }, [
              x(f(L), {
                icon: e.finishingSetups ? "tabler:loader-2" : "tabler:settings",
                class: G({ spin: e.finishingSetups }),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              c("span", ms, [
                H($(h.title), 1),
                c("small", null, $(h.error || h.descriptor || h.requirement), 1)
              ])
            ]))), 128))
          ])) : A("", !0),
          e.canFinishSetups ? (d(), b("button", {
            key: 2,
            type: "button",
            class: "kx-btn kx-btn-secondary obm-review-setup",
            disabled: e.finishingSetups || e.running,
            onClick: m[2] || (m[2] = (h) => o("finishSetups"))
          }, [
            x(f(L), {
              icon: e.finishingSetups ? "tabler:loader-2" : "tabler:player-play",
              class: G({ spin: e.finishingSetups }),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"]),
            H(" " + $(e.finishingSetups ? "Running setup" : "Finish setup"), 1)
          ], 8, vs)) : A("", !0)
        ])) : A("", !0),
        e.checking ? (d(), b("p", ys, [
          x(f(L), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          m[9] || (m[9] = H(" Checking the Hub catalog ", -1))
        ])) : A("", !0),
        e.notice ? (d(), b("p", ws, $(e.notice), 1)) : A("", !0)
      ]),
      c("button", {
        type: "button",
        class: "obm-review-action kx-btn kx-btn-primary",
        disabled: e.action.disabled,
        onClick: m[3] || (m[3] = (h) => o("action"))
      }, [
        x(f(L), {
          icon: e.action.icon,
          class: G({ spin: e.running }),
          "aria-hidden": "true"
        }, null, 8, ["icon", "class"]),
        H(" " + $(e.action.label), 1)
      ], 8, ks),
      s.value.length && !e.total ? (d(), b("p", $s, "Nothing installs until you confirm.")) : A("", !0)
    ], 2));
  }
}), Ss = { class: "obm" }, As = {
  key: 0,
  class: "obm-error",
  role: "alert"
}, Ts = {
  key: 1,
  class: "obm-note"
}, xs = { class: "obm-layout" }, Bs = { class: "obm-main" }, Ls = {
  id: "obm-panel-offers",
  role: "tabpanel",
  "aria-label": "What you want to do",
  class: "obm-panel"
}, Is = {
  key: 0,
  class: "obm-offers",
  "aria-hidden": "true"
}, Os = {
  key: 1,
  class: "obm-offers",
  "aria-label": "Offers"
}, Ms = {
  id: "obm-panel-connections",
  role: "tabpanel",
  "aria-label": "Connect apps",
  class: "obm-panel"
}, Ps = {
  id: "obm-panel-browse",
  role: "tabpanel",
  "aria-label": "Browse everything",
  class: "obm-panel"
}, Ns = { class: "obm-foot" }, Ks = /* @__PURE__ */ ye({
  __name: "OnboardRecommendations",
  setup(e) {
    const t = Xn(), n = mn(Je), o = O(""), a = O(""), s = O("offers"), r = O(Ot()), l = Mo({ hub: n, prompt: o, browseQuery: a }), {
      profilesLoading: i,
      profileError: u,
      error: p,
      catalogReady: w,
      catalogError: m,
      profiles: h,
      installed: v,
      installedState: N,
      tokens: J,
      catalogGroups: be,
      matchingGroups: pe,
      browseGroups: se,
      browseResultCount: M,
      workspaceComponents: U,
      apiMessage: E,
      candidateKey: _,
      candidateById: W,
      queuedLabel: X,
      availability: fe,
      mergeCandidates: ee,
      loadInstalled: we,
      load: ke,
      whenCatalogReady: ze
    } = l, te = Eo(t), q = te.capabilities, he = C(() => h.value.filter((y) => y.placement === "offer")), Te = C(() => h.value.filter((y) => y.placement === "connection")), Fe = C(() => h.value.filter((y) => y.placement === "included")), Ke = C(() => Te.value.reduce((y, B) => y + B.packages.length, 0)), ne = C(() => so(h.value, r.value, N.value, q.value)), $e = C(() => ne.value.map((y) => ({
      component: y.component,
      label: y.title || X(y.component),
      availability: fe(y.component)
    }))), Ve = C(() => new Map(ne.value.map((y) => [y.component.toLowerCase(), y.parameters]))), Q = gn(n, v, E), { run: ie, rows: De, failed: xe, completed: Ce, running: Be, interrupted: g, starting: k } = Q, S = _o(n, E), { pending: T, finishing: R, setupError: qe, runnable: je, finishSetups: Ue } = S, lt = Po({
      hub: n,
      emit: t,
      prompt: o,
      tokens: J,
      catalogGroups: be,
      matchingGroups: pe,
      workspaceComponents: U,
      mergeCandidates: ee,
      addQueued: (y) => me(oo(r.value, y.map(Ut))),
      apiMessage: E,
      error: p
    }), { searching: Kt, recommendationNotice: Vt, recommend: Dt, matchCatalog: qt } = lt, re = C(() => Be.value || k.value), We = O(null), ge = C(() => !!ie.value?.id && (ie.value.status === "running" || We.value !== ie.value.id)), He = C(() => ge.value ? De.value.map((y) => ({ ...y, label: X(y.component) })) : []), Le = C(() => $e.value.filter((y) => y.availability !== "unavailable")), jt = C(() => {
      if (re.value) return { label: "Installing…", icon: "tabler:loader-2", disabled: !0 };
      if (ge.value && g.value) return { label: "Resume install", icon: "tabler:player-play", disabled: !1 };
      if (ge.value && xe.value.length) return { label: "Retry failed", icon: "tabler:refresh", disabled: !1 };
      if (Le.value.length) {
        const y = Le.value.length;
        return { label: `Install ${y} package${y === 1 ? "" : "s"}`, icon: "tabler:download", disabled: !1 };
      }
      return { label: "Continue", icon: "tabler:arrow-right", disabled: i.value };
    });
    function Ut(y) {
      const B = W(y);
      return B ? Y(B).trim() : y;
    }
    function me(y) {
      re.value || (r.value = y, ie.value?.id && (We.value = ie.value.id));
    }
    async function Wt() {
      re.value || (We.value = null, await ze(), await Q.start(Le.value.map((y) => {
        const B = Ve.value.get(y.component.toLowerCase());
        return B?.length ? { component: y.component, parameters: B } : { component: y.component };
      })));
    }
    pt(Ce, () => {
      we();
    }), pt(Be, (y, B) => {
      B && !y && S.refreshSetups();
    });
    function Ht() {
      const y = io(h.value, r.value);
      t("done", {
        status: Ce.value === 0 && y.length === 0 ? "skipped" : "completed",
        installed_count: Ce.value,
        ...y.length === 1 ? { profile: y[0] } : {},
        ...y.length ? { profiles: y } : {}
      });
    }
    function Gt() {
      ge.value && g.value ? Q.resume() : ge.value && xe.value.length ? Q.retry() : Le.value.length ? Wt() : Ht();
    }
    function ct(y) {
      const B = _(y);
      return ne.value.find((I) => I.component.toLowerCase() === B)?.source ?? null;
    }
    function Yt(y) {
      return ct(y) !== null;
    }
    function Xt(y) {
      const B = ct(y);
      return B !== null && B !== "extra";
    }
    async function Qt() {
      await ke(), r.value = Qn(h.value), te.request(he.value.flatMap((y) => y.addons.flatMap((B) => B.needsModel ? [B.needsModel] : [])));
    }
    return tn(() => {
      Qt(), Q.refresh(), S.refreshSetups();
    }), nn(() => {
      lt.abort(), te.abort();
    }), (y, B) => (d(), b("div", Ss, [
      f(p) || f(Q).error.value ? (d(), b("div", As, [
        x(f(L), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        c("span", null, $(f(p) || f(Q).error.value), 1)
      ])) : A("", !0),
      f(u) ? (d(), b("div", Ts, [
        x(f(L), {
          icon: "tabler:info-circle",
          "aria-hidden": "true"
        }),
        c("span", null, $(f(u)), 1)
      ])) : A("", !0),
      c("div", xs, [
        c("div", Bs, [
          x(Yn, {
            value: s.value,
            label: "Ways to choose modules",
            items: [
              { value: "offers", label: "What you want to do", count: he.value.length, controls: "obm-panel-offers" },
              { value: "connections", label: "Connect apps", count: Ke.value, controls: "obm-panel-connections" },
              { value: "browse", label: "Browse everything", controls: "obm-panel-browse" }
            ],
            "onUpdate:value": B[0] || (B[0] = (I) => s.value = I)
          }, null, 8, ["value", "items"]),
          oe(c("div", Ls, [
            f(i) ? (d(), b("ul", Is, [
              (d(), b(K, null, j(4, (I) => c("li", {
                key: I,
                class: "obm-offer is-skeleton km-skel"
              })), 64))
            ])) : (d(), b("ul", Os, [
              (d(!0), b(K, null, j(he.value, (I) => (d(), ce(ga, {
                key: I.id,
                profile: I,
                selection: r.value,
                installed: f(N),
                capabilities: f(q),
                disabled: re.value,
                onToggle: (Ie) => me(f(Zn)(r.value, I.id)),
                onAddon: (Ie) => me(f(Jn)(r.value, I.id, Ie)),
                onChoose: (Ie, Zt) => me(f(eo)(r.value, I.id, Ie, Zt))
              }, null, 8, ["profile", "selection", "installed", "capabilities", "disabled", "onToggle", "onAddon", "onChoose"]))), 128))
            ]))
          ], 512), [
            [Ge, s.value === "offers"]
          ]),
          oe(c("div", Ms, [
            x(Ba, {
              profiles: Te.value,
              selection: r.value,
              installed: f(N),
              disabled: re.value,
              onToggle: B[1] || (B[1] = (I) => me(f(to)(r.value, I)))
            }, null, 8, ["profiles", "selection", "installed", "disabled"])
          ], 512), [
            [Ge, s.value === "connections"]
          ]),
          oe(c("div", Ps, [
            x(Ha, {
              prompt: o.value,
              "onUpdate:prompt": B[2] || (B[2] = (I) => o.value = I),
              query: a.value,
              "onUpdate:query": B[3] || (B[3] = (I) => a.value = I),
              groups: f(se),
              "result-count": f(M),
              ready: f(w),
              searching: f(Kt),
              "can-recommend": f(J).length > 0,
              notice: f(Vt),
              disabled: re.value,
              "is-picked": Yt,
              "picked-elsewhere": Xt,
              onRecommend: f(Dt),
              onMatchCatalog: f(qt),
              onToggle: B[4] || (B[4] = (I) => me(f(no)(r.value, f(Y)(I))))
            }, null, 8, ["prompt", "query", "groups", "result-count", "ready", "searching", "can-recommend", "notice", "disabled", "onRecommend", "onMatchCatalog"])
          ], 512), [
            [Ge, s.value === "browse"]
          ]),
          c("div", Ns, [
            c("button", {
              type: "button",
              class: "obm-back",
              onClick: B[5] || (B[5] = (I) => f(t)("back", void 0))
            }, "‹ Back")
          ])
        ]),
        x(Cs, {
          included: Fe.value.map((I) => I.title),
          rows: $e.value,
          checking: !f(w),
          notice: f(m),
          running: re.value,
          interrupted: ge.value && f(g),
          ledger: He.value,
          completed: He.value.filter((I) => I.status === "installed").length,
          total: He.value.length,
          action: jt.value,
          setups: f(T),
          "setup-error": f(qe),
          "finishing-setups": f(R),
          "can-finish-setups": f(je).length > 0,
          onAction: Gt,
          onOpenModules: f(Q).openModules,
          onFinishSetups: f(Ue)
        }, null, 8, ["included", "rows", "checking", "notice", "running", "interrupted", "ledger", "completed", "total", "action", "setups", "setup-error", "finishing-setups", "can-finish-setups", "onOpenModules", "onFinishSetups"])
      ])
    ]));
  }
});
export {
  Ks as default
};
//# sourceMappingURL=OnboardRecommendations-CH6w-OVT.js.map
