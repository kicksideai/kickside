import { mergeProps as W, resolveDirective as kt, withDirectives as be, openBlock as u, createBlock as $e, resolveDynamicComponent as Ye, withCtx as Ne, renderSlot as Le, normalizeClass as te, createElementBlock as p, createElementVNode as c, createCommentVNode as I, defineComponent as Ce, unref as f, createVNode as O, Fragment as H, renderList as Z, createTextVNode as X, toDisplayString as k, ref as N, computed as S, useModel as dt, withKeys as en, withModifiers as tn, vModelText as ut, normalizeStyle as $t, mergeModels as bt, watch as nn, onMounted as on, onBeforeUnmount as an, vShow as Ue } from "vue";
import { Icon as R } from "@iconify/vue";
import { api as Xe } from "@wippy-fe/proxy";
import { B as Re, R as Ct, c as ot, f as at, p as sn, d as rn, Q as Pe, z as Me, s as St, o as He, T as ln, C as cn, K as Ee, j as dn, V as ft, A as un } from "./wc-runtime-D9o8nEJ7.js";
import { E as bn, g as fn, i as pn, G as At, a as J, j as fe, m as ge, b as se, z as Tt, H as hn, s as gn, x as mn, w as vn, y as yn } from "./requiredSetup-QpdBD0J6.js";
var wn = {
  root: function(t) {
    var n = t.instance, o = t.props;
    return ["p-tab", {
      "p-tab-active": n.active,
      "p-disabled": o.disabled
    }];
  }
}, kn = Re.extend({
  name: "tab",
  classes: wn
}), $n = {
  name: "BaseTab",
  extends: ot,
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
  style: kn,
  provide: function() {
    return {
      $pcTab: this,
      $parentInstance: this
    };
  }
}, xt = {
  name: "Tab",
  extends: $n,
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
      return o ? Pe(o, "data-p-disabled") || Pe(o, "data-pc-section") === "activebar" ? this.findNextTab(o) : Me(o, '[data-pc-name="tab"]') : null;
    },
    findPrevTab: function(t) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1, o = n ? t : t.previousElementSibling;
      return o ? Pe(o, "data-p-disabled") || Pe(o, "data-pc-section") === "activebar" ? this.findPrevTab(o) : Me(o, '[data-pc-name="tab"]') : null;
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
      rn(n), this.scrollInView(n);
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
      return sn((t = this.$pcTabs) === null || t === void 0 ? void 0 : t.d_value, this.value);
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
      return W(this.asAttrs, this.a11yAttrs, this.ptmi("root", this.ptParams));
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
      return at({
        active: this.active
      });
    }
  },
  directives: {
    ripple: Ct
  }
};
function Cn(e, t, n, o, a, s) {
  var r = kt("ripple");
  return e.asChild ? Le(e.$slots, "default", {
    key: 1,
    dataP: s.dataP,
    class: te(e.cx("root")),
    active: s.active,
    a11yAttrs: s.a11yAttrs,
    onClick: s.onClick
  }) : be((u(), $e(Ye(e.as), W({
    key: 0,
    class: e.cx("root"),
    "data-p": s.dataP,
    onClick: s.onClick
  }, s.attrs), {
    default: Ne(function() {
      return [Le(e.$slots, "default")];
    }),
    _: 3
  }, 16, ["class", "data-p", "onClick"])), [[r]]);
}
xt.render = Cn;
var Lt = {
  name: "ChevronLeftIcon",
  extends: St
};
function Sn(e) {
  return Ln(e) || xn(e) || Tn(e) || An();
}
function An() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Tn(e, t) {
  if (e) {
    if (typeof e == "string") return Ze(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Ze(e, t) : void 0;
  }
}
function xn(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Ln(e) {
  if (Array.isArray(e)) return Ze(e);
}
function Ze(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
  return o;
}
function Bn(e, t, n, o, a, s) {
  return u(), p("svg", W({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Sn(t[0] || (t[0] = [c("path", {
    d: "M9.61296 13C9.50997 13.0005 9.40792 12.9804 9.3128 12.9409C9.21767 12.9014 9.13139 12.8433 9.05902 12.7701L3.83313 7.54416C3.68634 7.39718 3.60388 7.19795 3.60388 6.99022C3.60388 6.78249 3.68634 6.58325 3.83313 6.43628L9.05902 1.21039C9.20762 1.07192 9.40416 0.996539 9.60724 1.00012C9.81032 1.00371 10.0041 1.08597 10.1477 1.22959C10.2913 1.37322 10.3736 1.56698 10.3772 1.77005C10.3808 1.97313 10.3054 2.16968 10.1669 2.31827L5.49496 6.99022L10.1669 11.6622C10.3137 11.8091 10.3962 12.0084 10.3962 12.2161C10.3962 12.4238 10.3137 12.6231 10.1669 12.7701C10.0945 12.8433 10.0083 12.9014 9.91313 12.9409C9.81801 12.9804 9.71596 13.0005 9.61296 13Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Lt.render = Bn;
var Bt = {
  name: "ChevronRightIcon",
  extends: St
};
function In(e) {
  return Nn(e) || En(e) || Pn(e) || On();
}
function On() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Pn(e, t) {
  if (e) {
    if (typeof e == "string") return Je(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Je(e, t) : void 0;
  }
}
function En(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Nn(e) {
  if (Array.isArray(e)) return Je(e);
}
function Je(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
  return o;
}
function Mn(e, t, n, o, a, s) {
  return u(), p("svg", W({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), In(t[0] || (t[0] = [c("path", {
    d: "M4.38708 13C4.28408 13.0005 4.18203 12.9804 4.08691 12.9409C3.99178 12.9014 3.9055 12.8433 3.83313 12.7701C3.68634 12.6231 3.60388 12.4238 3.60388 12.2161C3.60388 12.0084 3.68634 11.8091 3.83313 11.6622L8.50507 6.99022L3.83313 2.31827C3.69467 2.16968 3.61928 1.97313 3.62287 1.77005C3.62645 1.56698 3.70872 1.37322 3.85234 1.22959C3.99596 1.08597 4.18972 1.00371 4.3928 1.00012C4.59588 0.996539 4.79242 1.07192 4.94102 1.21039L10.1669 6.43628C10.3137 6.58325 10.3962 6.78249 10.3962 6.99022C10.3962 7.19795 10.3137 7.39718 10.1669 7.54416L4.94102 12.7701C4.86865 12.8433 4.78237 12.9014 4.68724 12.9409C4.59212 12.9804 4.49007 13.0005 4.38708 13Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Bt.render = Mn;
var _n = {
  root: "p-tablist",
  content: "p-tablist-content p-tablist-viewport",
  tabList: "p-tablist-tab-list",
  activeBar: "p-tablist-active-bar",
  prevButton: "p-tablist-prev-button p-tablist-nav-button",
  nextButton: "p-tablist-next-button p-tablist-nav-button"
}, Rn = Re.extend({
  name: "tablist",
  classes: _n
}), zn = {
  name: "BaseTabList",
  extends: ot,
  props: {},
  style: Rn,
  provide: function() {
    return {
      $pcTabList: this,
      $parentInstance: this
    };
  }
}, It = {
  name: "TabList",
  extends: zn,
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
      var t = this.$refs.content, n = this.getVisibleButtonWidths(), o = He(t) - n, a = Math.abs(t.scrollLeft), s = o * 0.8, r = a - s, l = Math.max(r, 0);
      t.scrollLeft = ft(t) ? -1 * l : l;
    },
    onNextButtonClick: function() {
      var t = this.$refs.content, n = this.getVisibleButtonWidths(), o = He(t) - n, a = Math.abs(t.scrollLeft), s = o * 0.8, r = a + s, l = t.scrollWidth - o, i = Math.min(r, l);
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
      var n = this.$refs.content, o = Me(n, '[data-pc-name="tab"][data-p-active="true"]');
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
        var s = Me(n, '[data-pc-name="tab"][data-p-active="true"]');
        this.$pcTabs.isVertical() ? (o.style.height = cn(s) + "px", o.style.top = Ee(s).top - Ee(a).top + "px") : (o.style.width = dn(s) + "px", o.style.left = Ee(s).left - Ee(a).left + "px");
      }
    },
    updateButtonState: function() {
      var t = this.$refs, n = t.list, o = t.content, a = o.scrollTop, s = o.scrollWidth, r = o.scrollHeight, l = o.offsetWidth, i = o.offsetHeight, d = Math.abs(o.scrollLeft), b = [He(o), ln(o)], g = b[0], m = b[1];
      this.$pcTabs.isVertical() ? (this.isPrevButtonEnabled = a !== 0, this.isNextButtonEnabled = n.offsetHeight >= i && parseInt(a) !== r - m) : (this.isPrevButtonEnabled = d !== 0, this.isNextButtonEnabled = n.offsetWidth >= l && parseInt(d) !== s - g);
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
      return at({
        scrollable: this.$pcTabs.scrollable
      });
    }
  },
  components: {
    ChevronLeftIcon: Lt,
    ChevronRightIcon: Bt
  },
  directives: {
    ripple: Ct
  }
}, Fn = ["data-p"], Kn = ["aria-label", "tabindex"], Vn = ["data-p"], qn = ["aria-orientation"], Dn = ["aria-label", "tabindex"];
function jn(e, t, n, o, a, s) {
  var r = kt("ripple");
  return u(), p("div", W({
    ref: "list",
    class: e.cx("root"),
    "data-p": s.dataP
  }, e.ptmi("root")), [s.showNavigators && a.isPrevButtonEnabled ? be((u(), p("button", W({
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
  }), [(u(), $e(Ye(s.templates.previcon || "ChevronLeftIcon"), W({
    "aria-hidden": "true"
  }, e.ptm("prevIcon")), null, 16))], 16, Kn)), [[r]]) : I("", !0), c("div", W({
    ref: "content",
    class: e.cx("content"),
    onScroll: t[1] || (t[1] = function() {
      return s.onScroll && s.onScroll.apply(s, arguments);
    }),
    "data-p": s.dataP
  }, e.ptm("content")), [c("div", W({
    ref: "tabs",
    class: e.cx("tabList"),
    role: "tablist",
    "aria-orientation": s.$pcTabs.orientation || "horizontal"
  }, e.ptm("tabList")), [Le(e.$slots, "default"), c("span", W({
    ref: "inkbar",
    class: e.cx("activeBar"),
    role: "presentation",
    "aria-hidden": "true"
  }, e.ptm("activeBar")), null, 16)], 16, qn)], 16, Vn), s.showNavigators && a.isNextButtonEnabled ? be((u(), p("button", W({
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
  }), [(u(), $e(Ye(s.templates.nexticon || "ChevronRightIcon"), W({
    "aria-hidden": "true"
  }, e.ptm("nextIcon")), null, 16))], 16, Dn)), [[r]]) : I("", !0)], 16, Fn);
}
It.render = jn;
var Wn = `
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
`, Un = {
  root: function(t) {
    var n = t.props;
    return ["p-tabs p-component", {
      "p-tabs-scrollable": n.scrollable
    }];
  }
}, Hn = Re.extend({
  name: "tabs",
  style: Wn,
  classes: Un
}), Gn = {
  name: "BaseTabs",
  extends: ot,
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
  style: Hn,
  provide: function() {
    return {
      $pcTabs: this,
      $parentInstance: this
    };
  }
}, Ot = {
  name: "Tabs",
  extends: Gn,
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
function Qn(e, t, n, o, a, s) {
  return u(), p("div", W({
    class: e.cx("root")
  }, e.ptmi("root")), [Le(e.$slots, "default")], 16);
}
Ot.render = Qn;
const Yn = {
  key: 0,
  class: "kx-system-tab-count"
}, Xn = /* @__PURE__ */ Ce({
  __name: "SystemTabs",
  props: {
    value: {},
    label: {},
    items: {}
  },
  emits: ["update:value"],
  setup(e) {
    return (t, n) => (u(), $e(f(Ot), {
      class: "kx-system-tabs",
      "data-kx-separator": "surface",
      value: e.value,
      "onUpdate:value": n[0] || (n[0] = (o) => t.$emit("update:value", String(o)))
    }, {
      default: Ne(() => [
        O(f(It), {
          pt: { tabList: { "aria-label": e.label } }
        }, {
          default: Ne(() => [
            (u(!0), p(H, null, Z(e.items, (o) => (u(), $e(f(xt), W({
              key: o.value,
              value: o.value
            }, { ref_for: !0 }, o.controls ? { "aria-controls": o.controls } : {}), {
              default: Ne(() => [
                X(k(o.label), 1),
                o.count !== void 0 ? (u(), p("b", Yn, k(o.count), 1)) : I("", !0)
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
}), Zn = () => un(), G = (e) => e.trim().toLowerCase();
function st(e, t) {
  return e.includes(t) ? e.filter((n) => n !== t) : [...e, t];
}
function Pt() {
  return { offers: [], addons: {}, choices: {}, connections: [], extras: [] };
}
function Jn(e) {
  return {
    ...Pt(),
    offers: e.filter((t) => t.placement === "offer" && t.selected).map((t) => t.id)
  };
}
function eo(e, t) {
  return { ...e, offers: st(e.offers, t) };
}
function to(e, t, n) {
  return {
    ...e,
    addons: { ...e.addons, [t]: st(e.addons[t] || [], G(n)) }
  };
}
function no(e, t, n, o) {
  const a = { ...e.choices[t] || {} };
  return o ? a[n] = G(o) : delete a[n], { ...e, choices: { ...e.choices, [t]: a } };
}
function oo(e, t) {
  return { ...e, connections: st(e.connections, G(t)) };
}
function ao(e, t) {
  const n = t.trim(), o = e.extras.some((a) => G(a) === G(n));
  return {
    ...e,
    extras: o ? e.extras.filter((a) => G(a) !== G(n)) : [...e.extras, n]
  };
}
function so(e, t) {
  const n = [...e.extras], o = new Set(n.map(G));
  for (const a of t) {
    const s = a.trim();
    !s || o.has(G(s)) || (o.add(G(s)), n.push(s));
  }
  return { ...e, extras: n };
}
function Et(e, t) {
  if (!e.needsModel || t[e.needsModel] === !0) return { available: !0 };
  const n = t[e.needsModel], o = n === void 0 ? "checking" : n === null ? "unchecked" : "missing";
  return { available: !1, capability: e.needsModel, reason: o };
}
function Nt(e, t, n) {
  return (e.addons[t] || []).includes(G(n));
}
function et(e, t, n) {
  return e.choices[t]?.[n] || null;
}
function ze(e, t) {
  return e.known && e.keys.has(G(t));
}
function io(e, t, n) {
  return e.packages.length && e.packages.every((o) => ze(n, o.component)) ? "installed" : t.offers.includes(e.id) ? "selected" : "add";
}
function ro(e, t, n, o) {
  const a = [], s = /* @__PURE__ */ new Set(), r = (i) => {
    const d = G(i.component);
    !d || s.has(d) || ze(n, i.component) || (s.add(d), a.push(i));
  }, l = (i, d, b) => ({ component: i.component, ...i.title ? { title: i.title } : {}, ...i.parameters?.length ? { parameters: i.parameters } : {}, source: d, profile: b });
  if (n.known) {
    for (const i of e)
      if (i.placement === "included")
        for (const d of i.packages) r(l(d, "included", i.id));
  }
  for (const i of e)
    if (!(i.placement !== "offer" || !t.offers.includes(i.id))) {
      for (const d of i.packages) r(l(d, "offer", i.id));
      for (const d of i.addons)
        Nt(t, i.id, d.component) && Et(d, o).available && r(l(d, "addon", i.id));
      for (const d of i.chooseOne) {
        const b = et(t, i.id, d.id), g = d.options.find((m) => G(m.component) === b);
        g && r(l(g, "choice", i.id));
      }
    }
  for (const i of e)
    if (i.placement === "connection")
      for (const d of i.packages)
        t.connections.includes(G(d.component)) && r(l(d, "connection", i.id));
  for (const i of t.extras) r({ component: i, source: "extra" });
  return a;
}
function lo(e, t) {
  return e.filter((n) => n.placement === "offer" && t.offers.includes(n.id) || n.placement === "connection" && n.packages.some((o) => t.connections.includes(G(o.component)))).map((n) => n.id);
}
function co(e) {
  return new Set(e.filter((t) => t.placement === "administrator").flatMap((t) => t.packages.map((n) => G(n.component))));
}
function uo({ hub: e, installed: t, installedCount: n, error: o, selectableCandidates: a, candidateKey: s, candidateById: r, queuedLabel: l, profileParameters: i, loadInstalled: d, apiMessage: b }) {
  const g = N([]), m = N(!1), h = N(0), y = N(0), B = N([]), F = /* @__PURE__ */ new Map();
  function oe(C) {
    return g.value.some((A) => A.toLowerCase() === s(C));
  }
  function le(C) {
    const A = J(C).trim(), x = A.toLowerCase();
    !A || !r(A) || m.value || (g.value = oe(C) ? g.value.filter((M) => M.toLowerCase() !== x) : [...g.value, A], ne());
  }
  function ce(C) {
    const A = [...g.value], x = new Set(A.map((M) => M.toLowerCase()));
    for (const M of C) {
      const P = r(M);
      if (!P) continue;
      const K = J(P).trim(), q = K.toLowerCase();
      !K || x.has(q) || (x.add(q), A.push(K));
    }
    g.value = A, ne();
  }
  function ne() {
    h.value = 0, y.value = 0, B.value = [];
  }
  function Y(C, A, x) {
    const M = C.toLowerCase();
    B.value = B.value.map((P) => P.component.toLowerCase() === M ? { ...P, status: A, message: x } : P);
  }
  function ie() {
    B.value.length && (B.value = B.value.map((C) => t.value.has(C.component.toLowerCase()) && !F.has(C.component.toLowerCase()) ? { ...C, status: "installed" } : C), h.value = B.value.filter((C) => C.status === "installed").length);
  }
  async function E() {
    if (m.value || !g.value.length) return;
    m.value = !0, o.value = "";
    try {
      if (await d(), ie(), C(), !g.value.length) return;
      (!y.value || !B.value.length) && (h.value = 0, y.value = g.value.length, B.value = g.value.map((P) => ({
        component: P,
        label: l(P),
        status: "pending"
      })));
      const A = [...g.value], x = [];
      let M = !1;
      g.value = [];
      for (const P of A) {
        Y(P, "installing");
        try {
          const K = P.toLowerCase();
          let q = F.get(K);
          if (!t.value.has(K) || !q) {
            const de = i(P), ae = {
              component: P,
              migration_policy: "up",
              ...de?.length ? { parameters: de } : {}
            }, U = Date.now() + 15e3;
            for (; !(await e.securityProjectionStatus()).current; ) {
              const pe = U - Date.now();
              if (pe <= 0) throw new Error("Security permissions do not become current after installation.");
              await new Promise((Se) => setTimeout(Se, Math.min(250, pe)));
            }
            const re = await e.planInstall(ae);
            q = bn(re.requirements || []);
            const ue = fn(re);
            if (ue) throw new Error(ue);
            q.length && F.set(K, q), await pn(e, re);
          }
          await At(e, q), F.delete(K);
        } catch (K) {
          const q = b(K, "Install failed.");
          Y(P, "failed", q), x.push(P);
          continue;
        }
        Y(P, "installed"), n.value++, h.value++, window.dispatchEvent(new CustomEvent("kickside:modules-changed")), window.dispatchEvent(new CustomEvent("kickside:nav-changed"));
        try {
          await d(), ie();
        } catch {
          M = !0;
        }
      }
      g.value = x, x.length ? o.value = `${x.length} package${x.length === 1 ? "" : "s"} could not be installed. Review the failed item${x.length === 1 ? "" : "s"} below and retry.` : M && (o.value = "Packages were installed, but the installed-module list could not be refreshed. Refresh the page before continuing.");
    } catch (A) {
      o.value = b(A, "Could not refresh installed modules before starting the queue.");
    } finally {
      m.value = !1;
    }
    function C() {
      const A = new Set(a().map(s));
      g.value = g.value.filter((x, M, P) => {
        const K = x.toLowerCase();
        return (A.has(K) || F.has(K)) && P.findIndex((q) => q.toLowerCase() === K) === M;
      });
    }
  }
  return { queue: g, advancing: m, queueCompleted: h, queueTotal: y, queueLedger: B, toggleQueued: le, addQueued: ce, isQueued: oe, resetRunProgress: ne, setLedgerStatus: Y, reconcileLedgerWithInstalled: ie, startQueue: E };
}
const bo = [
  { id: "connections", label: "Connect services", terms: ["connection", "integration", "oauth", "provider"] },
  { id: "automation", label: "Build automations", terms: ["automation", "workflow", "sync", "webhook"] },
  { id: "knowledge", label: "Give agents knowledge", terms: ["knowledge", "documents", "search", "memory"] },
  { id: "analysis", label: "Analyze data", terms: ["analysis", "data", "statistics", "reporting"] },
  { id: "crm", label: "Manage customer data", terms: ["crm", "contacts", "customers", "sales"] },
  { id: "agents", label: "Add agent capabilities", terms: ["agents", "tools", "skills", "mcp"] }
], tt = "kickside", fo = 60, Mt = 100, po = 240, ho = 8, go = 48, mo = 80, vo = /* @__PURE__ */ new Set([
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
function V(e) {
  return typeof e == "string" ? e.trim() : "";
}
function xe(e, t) {
  return V(e).slice(0, t);
}
function yo(e) {
  return e.slice(0, fo).map((t) => ({
    component: J(t).trim(),
    title: xe(se(t), Mt),
    description: xe(t.description, po),
    keywords: (t.keywords || []).slice(0, ho).map((n) => xe(String(n), go)).filter(Boolean)
  })).filter((t) => t.component);
}
function wo(e, t, n) {
  const o = /* @__PURE__ */ new Map();
  for (const l of n) {
    const i = xe(se(l), Mt);
    if (i)
      for (const d of fe(l)) o.has(d) || o.set(d, i);
  }
  const a = /* @__PURE__ */ new Map(), s = (l, i, d) => {
    const b = V(l), g = b.toLowerCase();
    if (!b) return;
    const m = o.get(g), h = xe(i, 48), y = a.get(g);
    a.set(g, {
      component: b,
      ...m && m.toLowerCase() !== g || y?.title ? { title: m || y?.title } : {},
      ...h || y?.version ? { version: h || y?.version } : {},
      relationship: d === "root" || y?.relationship === "root" ? "root" : "transitive"
    });
  }, r = /* @__PURE__ */ new Set();
  for (const l of e) {
    if (l.installed === !1) {
      for (const i of fe(l)) r.add(i);
      continue;
    }
    s(l.component, l.version, l.is_root === !1 ? "transitive" : "root");
  }
  for (const l of t) {
    const i = fe({ module: l.name, name: l.name });
    if (l.installed === !1 || i.some((b) => r.has(b))) continue;
    const d = l.used_by_count ?? l.used_by?.length ?? 0;
    l.is_root !== !0 && l.transitive === !0 && d === 0 || s(
      l.name,
      l.version,
      l.is_root === !0 || l.transitive === !1 ? "root" : "transitive"
    );
  }
  return Array.from(a.values()).sort((l, i) => +(l.relationship === "transitive") - +(i.relationship === "transitive") || Q(l.component, i.component)).slice(0, mo);
}
function Q(e, t) {
  const n = e.trim().toLowerCase(), o = t.trim().toLowerCase();
  return n < o ? -1 : n > o ? 1 : 0;
}
function ke(e) {
  const t = V(e.org);
  if (t) return t;
  if (typeof e.organization == "string") return e.organization.trim();
  if (e.organization && typeof e.organization == "object") {
    const o = e.organization;
    return V(o.slug) || V(o.name);
  }
  const n = J(e);
  return n.includes("/") ? n.split("/")[0] : "";
}
function ko(e) {
  return ge(e) || ke(e).toLowerCase() === tt;
}
function pt(e, t) {
  const n = /* @__PURE__ */ new Set();
  for (const a of e.toLowerCase().match(/[a-z0-9][a-z0-9_-]{2,}/g) || [])
    vo.has(a) || n.add(a);
  const o = new Set(Array.from(t, (a) => String(a)));
  for (const a of bo)
    if (o.has(a.id))
      for (const s of a.terms) n.add(s);
  return Array.from(n);
}
function _t(e) {
  return {
    component: J(e).toLowerCase(),
    title: se(e).toLowerCase(),
    description: V(e.description).toLowerCase(),
    keywords: new Set((e.keywords || []).map((t) => String(t).trim().toLowerCase()).filter(Boolean))
  };
}
function $o(e, t) {
  if (t.length === 0) return 1;
  const n = _t(e);
  let o = 0;
  for (const a of t)
    n.keywords.has(a) && (o += 40), n.component.split(/[^a-z0-9]+/).includes(a) ? o += 28 : n.component.includes(a) && (o += 12), n.title.split(/[^a-z0-9]+/).includes(a) ? o += 24 : n.title.includes(a) && (o += 10), n.description.includes(a) && (o += 5);
  return o;
}
function Co(e, t = []) {
  const n = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set();
  for (const a of e) {
    const s = fe(a);
    if (a.installed === !1) {
      for (const r of s) o.add(r);
      continue;
    }
    for (const r of s) n.add(r);
  }
  for (const a of t) {
    if (a.installed === !1) continue;
    const s = fe({ module: a.name, name: a.name });
    if (!s.some((r) => o.has(r)))
      for (const r of s) n.add(r);
  }
  return n;
}
function So(e, t) {
  const n = /* @__PURE__ */ new Map(), o = e.slice().sort((a, s) => {
    const r = fe(a)[0] || "", l = fe(s)[0] || "";
    return Q(r, l) || Number(ge(s)) - Number(ge(a)) || Q(ke(a), ke(s)) || Q(se(a), se(s)) || Q(V(a.description), V(s.description)) || Q((a.keywords || []).map(String).sort(Q).join("\0"), (s.keywords || []).map(String).sort(Q).join("\0")) || _e(s.total_downloads) - _e(a.total_downloads) || Q(V(a.type), V(s.type)) || Q(V(a.latest_version), V(s.latest_version)) || Q(V(a.id), V(s.id));
  });
  for (const a of o) {
    if (!Tt(a) || hn(a)) continue;
    const s = fe(a), r = s[0];
    !r || s.some((l) => t.has(l)) || n.has(r) || n.set(r, a);
  }
  return Array.from(n.values());
}
function ht(e, t, n = 5) {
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
function gt(e, t) {
  const n = _t(e);
  return t.some((o) => n.keywords.has(o) || n.component.includes(o) || n.title.includes(o));
}
function Ao(e, t, n = 3) {
  const o = [], a = /* @__PURE__ */ new Set(), r = e.flatMap((l) => l.modules).some((l) => gt(l, t));
  for (const l of e)
    for (const i of l.modules) {
      if (r && !gt(i, t)) continue;
      const d = J(i).trim(), b = d.toLowerCase();
      if (!(!d || a.has(b)) && (a.add(b), o.push(d), o.length >= n))
        return o;
    }
  return o;
}
function Ge(e, t) {
  return e.map((n) => ({ module: n, score: $o(n, t) })).filter((n) => t.length === 0 || n.score > 0).sort((n, o) => o.score - n.score || _e(o.module.total_downloads) - _e(n.module.total_downloads) || Q(se(n.module), se(o.module)) || Q(J(n.module), J(o.module))).map((n) => n.module);
}
function _e(e) {
  const t = Number(e);
  return Number.isFinite(t) ? t : 0;
}
function Qe(e, t, n) {
  const o = e.filter((d) => !ge(d)), a = Ge(
    o.filter((d) => ke(d).toLowerCase() === tt),
    t
  ), s = [];
  a.length && s.push({ id: "official", title: "Recommended by KickSide", modules: a, private: !1 });
  const r = /* @__PURE__ */ new Map(), l = n.slice().sort((d, b) => Q(V(d.name), V(b.name)) || Q(V(d.display_name), V(b.display_name)));
  for (const d of l) {
    const b = V(d.name).toLowerCase();
    b && !r.has(b) && r.set(b, d);
  }
  for (const [d, b] of Array.from(r.entries()).sort(([g], [m]) => Q(g, m))) {
    const g = Ge(
      e.filter((m) => ge(m) && ke(m).toLowerCase() === d),
      t
    );
    g.length && s.push({
      id: `private:${d}`,
      title: `Private modules from ${V(b.display_name) || V(b.name)}`,
      modules: g,
      private: !0
    });
  }
  const i = Ge(
    o.filter((d) => ke(d).toLowerCase() !== tt),
    t
  );
  return i.length && s.push({ id: "community", title: "Other available modules", modules: i, private: !1 }), s;
}
const Rt = "kickside.hub:onboarding_profile", To = /^[a-z0-9][a-z0-9._-]*\/[a-z0-9][a-z0-9._-]*$/i, zt = /^[a-z0-9][a-z0-9._-]*$/i, xo = /* @__PURE__ */ new Set(["offer", "included", "connection", "administrator"]);
function me(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function j(e, t) {
  return typeof e == "string" ? e.trim().slice(0, t) : "";
}
function he(e, t) {
  const n = e.trim().toLowerCase(), o = t.trim().toLowerCase();
  return n < o ? -1 : n > o ? 1 : 0;
}
function Lo(e) {
  const t = me(e);
  return { ...me(t.data), ...t };
}
function Bo(e) {
  if (typeof e == "boolean") return e;
  if (typeof e == "number") return Number.isFinite(e) ? e : null;
  if (Array.isArray(e)) return e;
  if (e && typeof e == "object") return me(e);
  const t = j(e, 500);
  return t || null;
}
function Io(e) {
  if (!Array.isArray(e)) return [];
  const t = [], n = /* @__PURE__ */ new Set();
  for (const o of e) {
    const a = me(o), s = j(a.name, 200), r = Bo(a.value);
    !s || r === null || n.has(s) || (n.add(s), t.push({ name: s, value: r }));
  }
  return t;
}
function Oo(e) {
  const t = typeof e == "string" ? { component: e } : me(e), n = j(t.component, 200);
  if (!To.test(n)) return null;
  const o = j(t.title, 100), a = j(t.description, 200), s = j(t.needs_model, 40), r = Io(t.parameters);
  return {
    component: n,
    ...o ? { title: o } : {},
    ...a ? { description: a } : {},
    ...r.length ? { parameters: r } : {},
    ...zt.test(s) ? { needsModel: s } : {}
  };
}
function nt(e, t) {
  if (!Array.isArray(e)) return [];
  const n = [];
  for (const o of e) {
    const a = Oo(o), s = a?.component.toLowerCase();
    !a || !s || t.has(s) || (t.add(s), n.push(a));
  }
  return n;
}
function Ft(e) {
  return e.map(({ needsModel: t, ...n }) => n);
}
function Po(e, t) {
  if (!Array.isArray(e)) return [];
  const n = [], o = /* @__PURE__ */ new Set();
  for (const a of e) {
    const s = me(a), r = j(s.id, 80), l = j(s.title, 100);
    if (!zt.test(r) || !l || o.has(r)) continue;
    const i = Ft(nt(s.options, t));
    i.length < 2 || (o.add(r), n.push({ id: r, title: l, description: j(s.description, 200), options: i }));
  }
  return n;
}
function Eo(e) {
  if (j(e.within, 80)) return "within";
  const t = j(e.placement, 40);
  return xo.has(t) ? t : "offer";
}
function mt(e) {
  return [...e.packages, ...e.addons, ...e.chooseOne.flatMap((n) => n.options)].map((n) => `${n.component}\0${n.title || ""}\0${JSON.stringify(n.parameters || [])}`).join("");
}
function No(e) {
  if (!Array.isArray(e)) return [];
  const t = [];
  for (const o of e) {
    const a = Lo(o), s = me(a.meta);
    if (s.type !== Rt || s.private === !0 || a.enabled === !1) continue;
    const r = j(a.profile, 80) || j(a.key, 80) || j(a.id, 160), l = j(a.title, 100);
    if (!r || !l) continue;
    const i = Eo(a), d = /* @__PURE__ */ new Set(), b = Ft(nt(a.packages, d)), g = i === "offer", m = j(a.within, 80);
    t.push({
      id: r,
      title: l,
      description: j(a.description, 280),
      icon: j(a.icon, 100) || "tabler:packages",
      order: Number.isFinite(Number(a.order)) ? Number(a.order) : 500,
      placement: i,
      ...m ? { within: m } : {},
      group: j(a.group, 80) || l,
      needsAccount: a.needs_account === !0,
      selected: g && a.selected === !0,
      publicOnly: a.public_only === !0,
      packages: b,
      addons: g ? nt(a.addons, d) : [],
      chooseOne: g ? Po(a.choose_one, d) : []
    });
  }
  t.sort((o, a) => he(o.id, a.id) || o.order - a.order || he(o.title, a.title) || he(o.description, a.description) || he(o.placement, a.placement) || Number(a.selected) - Number(o.selected) || he(mt(o), mt(a)));
  const n = /* @__PURE__ */ new Map();
  for (const o of t) {
    const a = o.id.toLowerCase();
    n.has(a) || n.set(a, o);
  }
  return Array.from(n.values()).sort((o, a) => o.order - a.order || he(o.title, a.title) || he(o.id, a.id));
}
function vt(e) {
  return [...e.packages, ...e.addons, ...e.chooseOne.flatMap((t) => t.options)];
}
const yt = 100;
function Mo({ hub: e, prompt: t, browseQuery: n }) {
  const o = N(!0), a = N(""), s = N(""), r = N(!1), l = N(""), i = N(!1), d = N([]), b = N([]), g = N(/* @__PURE__ */ new Set()), m = N([]), h = N([]), y = N([]), B = N(0);
  let F = Promise.resolve();
  const oe = S(() => pt(t.value, /* @__PURE__ */ new Set())), le = S(() => pt(n.value, /* @__PURE__ */ new Set())), ce = S(() => co(d.value)), ne = S(() => {
    const v = /* @__PURE__ */ new Map();
    for (const $ of d.value)
      if ($.placement !== "administrator")
        for (const T of vt($)) {
          const L = T.component.toLowerCase();
          v.set(L, v.get(L) || !1 || $.publicOnly);
        }
    return v;
  }), Y = S(() => So(b.value, g.value).filter((v) => ko(v) && !ce.value.has(U(v)))), ie = S(() => new Set(Y.value.map(U))), E = S(() => new Set(b.value.filter((v) => v.visibility === "public" && !ge(v) && Tt(v) && (!v.status || v.status === "published") && !!v.latest_version).map(U))), C = S(() => b.value.filter((v) => {
    const $ = U(v);
    return ce.value.has($) ? !1 : ne.value.has($) ? !ne.value.get($) || E.value.has($) : ie.value.has($);
  })), A = S(() => new Set(C.value.map(U))), x = S(() => Qe(Y.value, [], y.value)), M = S(() => Qe(Y.value, oe.value, y.value)), P = S(() => Qe(Y.value, le.value, y.value)), K = S(() => P.value.reduce((v, $) => v + $.modules.length, 0)), q = S(() => wo(
    m.value,
    h.value,
    b.value
  )), de = S(() => ({ known: i.value, keys: g.value }));
  function ae(v, $) {
    const T = v?.response?.data;
    return typeof T?.error == "string" && T.error ? T.error : v instanceof Error && v.message ? v.message : $;
  }
  function U(v) {
    return J(v).toLowerCase();
  }
  function re(v) {
    const $ = v.toLowerCase();
    return C.value.find((T) => U(T) === $) || null;
  }
  function ue(v) {
    const $ = v.toLowerCase();
    for (const T of d.value) {
      const L = vt(T).find((D) => D.component.toLowerCase() === $);
      if (L?.title) return L.title;
    }
    return "";
  }
  function pe(v) {
    const $ = ue(v);
    if ($) return $;
    const T = re(v);
    return T ? se(T) : v.split("/").pop() || v;
  }
  function Se(v) {
    const $ = v.toLowerCase();
    return i.value && g.value.has($) ? "available" : r.value ? A.value.has($) ? "available" : "unavailable" : "checking";
  }
  function ve(v) {
    const $ = new Map(b.value.map((T) => [U(T), T]));
    for (const T of v) {
      const L = U(T);
      L && !$.has(L) && $.set(L, T);
    }
    b.value = Array.from($.values());
  }
  async function ye() {
    const v = await e.listDependencies({ includeEntries: !1, includeMigrations: !1 });
    m.value = v.dependencies || [], h.value = v.modules || [], g.value = Co(
      v.dependencies || [],
      v.modules || []
    ), i.value = !0;
  }
  async function Ae() {
    const v = [];
    for (let $ = 0; ; $ += yt) {
      const { data: T } = await Xe.get("/api/v1/keeper/registry/entries", {
        params: { kind: "registry.entry", "meta.type": Rt, limit: yt, offset: $ }
      });
      for (const L of Array.isArray(T?.entries) ? T.entries : []) {
        const D = L && typeof L == "object" ? L.id : void 0;
        typeof D == "string" && D && v.push(D);
      }
      if (T?.has_more !== !0) return v;
    }
  }
  async function Fe() {
    try {
      const v = await Ae(), $ = [], T = await Promise.all(v.map(async (L) => {
        try {
          const { data: D } = await Xe.get("/api/v1/keeper/registry/entry", { params: { id: L } });
          if (D?.entry) return D.entry;
        } catch {
        }
        return $.push(L), null;
      }));
      d.value = No(T.filter(Boolean)), $.length ? a.value = `Some setup offers could not be read: ${$.sort().join(", ")}.` : a.value = d.value.length ? "" : "No setup offers are declared. You can still browse the catalog.";
    } catch (v) {
      d.value = [], a.value = ae(v, "Setup offers could not be loaded. You can still browse the catalog.");
    }
  }
  async function Ke(v) {
    y.value = v.authenticated && v.expired !== !0 ? v.orgs || [] : [];
    const $ = await Promise.all(y.value.map((T) => String(T.name || "").trim()).filter(Boolean).map((T) => e.fetchAllByKeyword(T).catch(() => [])));
    for (const T of $) ve(T);
  }
  async function Te() {
    const v = new Set(b.value.map(U)), $ = [];
    for (const [L, D] of ne.value)
      (D ? !E.value.has(L) : !v.has(L)) && $.push([L, D]);
    const T = await Promise.all($.map(([L, D]) => {
      const qe = L.split("/").pop() || L;
      return e.browseModules({ query: qe, pageSize: 100, ...D ? { visibility: "public" } : {} }).then((De) => (De.items || []).filter((je) => U(je) === L)).catch(() => []);
    }));
    for (const L of T) ve(L);
  }
  async function ee(v, $) {
    ve(await v), await Ke(await $), await Te();
  }
  async function Ve() {
    o.value = !0, r.value = !1, l.value = "", b.value = [];
    const v = e.fetchAllByKeyword(["kickside", "kickside-plugin"]), $ = e.authStatus().catch(() => ({ success: !0, authenticated: !1 })), T = ye().catch((D) => {
      l.value = ae(D, "Installed modules could not be read.");
    }), L = Fe().finally(() => {
      o.value = !1;
    });
    F = Promise.all([L, T]).then(() => ee(v, $)).catch((D) => {
      l.value = ae(D, "The Hub catalog could not be read.");
    }).finally(() => {
      r.value = !0;
    }), await L;
  }
  function Be() {
    return F;
  }
  return {
    profilesLoading: o,
    profileError: a,
    error: s,
    catalogReady: r,
    catalogError: l,
    installedKnown: i,
    profiles: d,
    candidates: b,
    installed: g,
    installedState: de,
    installedDependencies: m,
    installedModules: h,
    organizations: y,
    installedCount: B,
    tokens: oe,
    browseTokens: le,
    available: Y,
    selectableCandidates: C,
    catalogGroups: x,
    matchingGroups: M,
    browseGroups: P,
    browseResultCount: K,
    workspaceComponents: q,
    apiMessage: ae,
    candidateKey: U,
    candidateById: re,
    queuedLabel: pe,
    availability: Se,
    mergeCandidates: ve,
    loadInstalled: ye,
    load: Ve,
    whenCatalogReady: Be
  };
}
function wt(e) {
  return `${e} package${e === 1 ? "" : "s"}`;
}
function _o({ hub: e, emit: t, prompt: n, tokens: o, catalogGroups: a, matchingGroups: s, workspaceComponents: r, mergeCandidates: l, addQueued: i, isSelected: d, apiMessage: b, error: g }) {
  const m = N(!1), h = N(null), y = S(() => {
    const E = h.value;
    if (!E) return null;
    if (E.kind === "notice") return E.notice;
    const C = E.ids.filter(d).length;
    return C ? E.source === "assistant" ? { tone: "success", message: `${wt(C)} added to your selection. Review the list, then install when ready.` } : { tone: "info", message: `${wt(C)} matched from catalog metadata and added to your selection.` } : null;
  }), B = (E) => {
    h.value = { kind: "notice", notice: E };
  };
  let F = null;
  async function oe() {
    if (m.value) return;
    const E = o.value.slice(0, 6);
    if (E.length) {
      m.value = !0, g.value = "";
      try {
        const C = await Promise.all(E.map((M) => e.browseModules({ query: M, pageSize: 100 }).then((P) => P.items || []).catch(() => [])));
        for (const M of C) l(M);
        const A = a.value.flatMap((M) => M.modules), x = await ne(A);
        if (x.status !== "success") {
          B({
            tone: "warning",
            message: x.message || "AI recommendations are unavailable. You can match the live catalog or browse packages."
          });
          return;
        }
        if (!x.ids.length) {
          B({ tone: "info", message: "AI did not find a suitable package in the live catalog." });
          return;
        }
        i(x.ids), h.value = { kind: "added", source: "assistant", ids: x.ids };
      } catch (C) {
        B({ tone: "warning", message: b(C, "AI recommendations are unavailable.") });
      } finally {
        m.value = !1;
      }
    }
  }
  function le() {
    return n.value.trim();
  }
  function ce(E, C) {
    if (Array.isArray(E)) return { status: "success", ids: ht(E, C) };
    if (!E || typeof E != "object") return { status: "error", ids: [], message: "The recommendation service returned an invalid response." };
    const A = E;
    if (A.success === !0) return { status: "success", ids: ht(A.component_ids, C) };
    const x = typeof A.error == "string" && A.error.trim() ? A.error.trim() : "AI recommendations are unavailable.";
    return { status: A.code === "MODEL_UNAVAILABLE" ? "unavailable" : "error", ids: [], message: x };
  }
  async function ne(E) {
    const C = yo(E), A = C.map((M) => M.component);
    if (!A.length) return { status: "error", ids: [], message: "No installable catalog packages are available." };
    F && F.abort();
    const x = new AbortController();
    return F = x, new Promise((M) => {
      let P = !1, K = !1;
      const q = (ae) => {
        P || (P = !0, clearTimeout(de), F === x && (F = null), M(ce(ae, A)));
      }, de = setTimeout(() => {
        x.abort(), q({ success: !1, code: "TIMEOUT", error: "AI recommendations timed out." });
      }, 8e3);
      t("instrumentRecommendations", {
        need: le(),
        candidate_ids: [...A],
        candidates: C,
        workspace_context: { configured_components: r.value },
        signal: x.signal,
        accept: () => {
          P || (K = !0);
        },
        respond: q
      }), K || q({ success: !1, code: "MODEL_UNAVAILABLE", error: "No configured AI model is available for this onboarding session." });
    });
  }
  function Y() {
    const E = Ao(s.value, o.value);
    if (!E.length) {
      B({ tone: "info", message: "No catalog packages matched. Try another description or browse packages." });
      return;
    }
    i(E), h.value = { kind: "added", source: "catalog", ids: E };
  }
  function ie() {
    F?.abort(), F = null;
  }
  return { searching: m, recommendationNotice: y, recommend: oe, matchCatalog: Y, abort: ie };
}
const Ro = 8e3;
function zo(e) {
  const t = N({});
  let n = null;
  function o(r, l) {
    const i = l && typeof l == "object" && !Array.isArray(l) ? l : {};
    t.value = Object.fromEntries(r.map((d) => {
      const b = Object.hasOwn(i, d) ? i[d] : null;
      return [d, typeof b == "boolean" ? b : null];
    }));
  }
  function a(r) {
    const l = Array.from(new Set(r.filter(Boolean)));
    if (!l.length) return;
    n?.abort();
    const i = new AbortController();
    n = i;
    let d = !1, b = !1;
    const g = (h) => {
      d || i.signal.aborted || n !== i || (d = !0, clearTimeout(m), o(l, h));
    }, m = setTimeout(() => {
      g({}), i.abort();
    }, Ro);
    i.signal.addEventListener("abort", () => clearTimeout(m), { once: !0 }), e("instrumentModelCapabilities", {
      capabilities: [...l],
      signal: i.signal,
      accept: () => {
        d || (b = !0);
      },
      respond: g
    }), b || g({});
  }
  function s() {
    n?.abort(), n = null;
  }
  return { capabilities: t, request: a, abort: s };
}
function Fo(e, t) {
  const n = N([]), o = N(!1), a = N(""), s = S(() => n.value.flatMap((i) => i.descriptor ? [i.descriptor] : []));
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
        await At(e, s.value);
      } catch (i) {
        a.value = `${t(i, "Required setup did not finish.")} Run the setup again, or continue and finish it later in Settings, Modules.`;
      }
      await r(), o.value = !1;
    }
  }
  return { pending: n, finishing: o, setupError: a, runnable: s, refreshSetups: r, finishSetups: l };
}
var Ko = `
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
`, Vo = {
  root: {
    position: "relative"
  }
}, qo = {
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
}, Do = Re.extend({
  name: "toggleswitch",
  style: Ko,
  classes: qo,
  inlineStyles: Vo
}), jo = {
  name: "BaseToggleSwitch",
  extends: gn,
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
  style: Do,
  provide: function() {
    return {
      $pcToggleSwitch: this,
      $parentInstance: this
    };
  }
}, Kt = {
  name: "ToggleSwitch",
  extends: jo,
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
      return at({
        checked: this.checked,
        disabled: this.disabled,
        invalid: this.$invalid
      });
    }
  }
}, Wo = ["data-p-checked", "data-p-disabled", "data-p"], Uo = ["id", "checked", "tabindex", "disabled", "readonly", "aria-checked", "aria-labelledby", "aria-label", "aria-invalid"], Ho = ["data-p"], Go = ["data-p"];
function Qo(e, t, n, o, a, s) {
  return u(), p("div", W({
    class: e.cx("root"),
    style: e.sx("root")
  }, s.getPTOptions("root"), {
    "data-p-checked": s.checked,
    "data-p-disabled": e.disabled,
    "data-p": s.dataP
  }), [c("input", W({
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
  }, s.getPTOptions("input")), null, 16, Uo), c("div", W({
    class: e.cx("slider")
  }, s.getPTOptions("slider"), {
    "data-p": s.dataP
  }), [c("div", W({
    class: e.cx("handle")
  }, s.getPTOptions("handle"), {
    "data-p": s.dataP
  }), [Le(e.$slots, "handle", {
    checked: s.checked
  })], 16, Go)], 16, Ho)], 16, Wo);
}
Kt.render = Qo;
const Yo = ["aria-pressed", "aria-controls", "disabled"], Xo = { class: "obm-offer-icon" }, Zo = { class: "obm-offer-copy" }, Jo = { class: "obm-offer-title" }, ea = { class: "obm-offer-promise" }, ta = {
  key: 0,
  class: "obm-offer-hint"
}, na = { class: "obm-offer-state" }, oa = ["id"], aa = ["aria-label"], sa = { class: "obm-addon-copy" }, ia = { class: "obm-addon-title" }, ra = {
  key: 0,
  class: "obm-addon-desc"
}, la = ["for"], ca = { class: "obm-addon-title" }, da = {
  key: 0,
  class: "obm-addon-desc"
}, ua = ["id"], ba = { class: "obm-choice-title" }, fa = {
  key: 0,
  class: "obm-choice-desc"
}, pa = { class: "obm-choice-options" }, ha = ["name", "value", "checked", "disabled", "onChange"], ga = { key: 0 }, ma = { class: "obm-choice-option is-later" }, va = ["name", "checked", "disabled", "onChange"], ya = /* @__PURE__ */ Ce({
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
    const n = e, o = t, a = S(() => io(n.profile, n.selection, n.installed)), s = S(() => n.selection.offers.includes(n.profile.id)), r = S(() => n.profile.addons.length > 0 || n.profile.chooseOne.length > 0), l = S(() => ({ selected: "Selected", installed: "Installed", add: "Add" })[a.value]), i = S(() => ({
      selected: "tabler:circle-check-filled",
      installed: "tabler:circle-check",
      add: "tabler:circle-plus"
    })[a.value]), d = S(() => [
      ...n.profile.addons.map((m) => m.title || m.component),
      ...n.profile.chooseOne.map((m) => m.title)
    ].join(" · ")), b = S(() => `obm-offer-${n.profile.id}`);
    function g(m) {
      const h = Et(m, n.capabilities);
      return h.available ? "" : h.reason === "checking" ? `Checking for a ${h.capability} model` : h.reason === "unchecked" ? `Could not check for a ${h.capability} model` : `Needs a ${h.capability} model`;
    }
    return (m, h) => (u(), p("li", {
      class: te(["obm-offer", [`is-${a.value}`, { "is-open": s.value }]])
    }, [
      c("button", {
        type: "button",
        class: "obm-offer-head",
        "aria-pressed": s.value,
        "aria-controls": r.value && s.value ? b.value : void 0,
        disabled: e.disabled,
        onClick: h[0] || (h[0] = (y) => o("toggle"))
      }, [
        c("span", Xo, [
          O(f(R), {
            icon: e.profile.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ]),
        c("span", Zo, [
          c("span", Jo, k(e.profile.title), 1),
          c("span", ea, k(e.profile.description), 1),
          r.value && !s.value ? (u(), p("span", ta, "Optional: " + k(d.value), 1)) : I("", !0)
        ]),
        c("span", na, [
          O(f(R), {
            icon: i.value,
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          X(" " + k(l.value), 1)
        ])
      ], 8, Yo),
      r.value && s.value ? (u(), p("div", {
        key: 0,
        id: b.value,
        class: "obm-offer-body"
      }, [
        e.profile.addons.length ? (u(), p("ul", {
          key: 0,
          class: "obm-addons",
          "aria-label": `${e.profile.title} add-ons`
        }, [
          (u(!0), p(H, null, Z(e.profile.addons, (y) => (u(), p("li", {
            key: y.component,
            class: "obm-addon"
          }, [
            f(ze)(e.installed, y.component) ? (u(), p(H, { key: 0 }, [
              c("span", sa, [
                c("span", ia, k(y.title || y.component), 1),
                y.description ? (u(), p("span", ra, k(y.description), 1)) : I("", !0)
              ]),
              h[1] || (h[1] = c("span", { class: "obm-tag is-installed kx-tag-sm" }, "Installed", -1))
            ], 64)) : (u(), p(H, { key: 1 }, [
              c("label", {
                class: "obm-addon-copy",
                for: `${b.value}-${y.component}`
              }, [
                c("span", ca, k(y.title || y.component), 1),
                y.description ? (u(), p("span", da, k(y.description), 1)) : I("", !0),
                g(y) ? (u(), p("span", {
                  key: 1,
                  id: `${b.value}-${y.component}-gate`,
                  class: "obm-tag is-gated kx-tag-sm"
                }, [
                  O(f(R), {
                    icon: "tabler:eye-off",
                    "aria-hidden": "true"
                  }),
                  X(" " + k(g(y)), 1)
                ], 8, ua)) : I("", !0)
              ], 8, la),
              O(f(Kt), {
                "input-id": `${b.value}-${y.component}`,
                "model-value": f(Nt)(e.selection, e.profile.id, y.component) && !g(y),
                disabled: e.disabled || !!g(y),
                "aria-describedby": g(y) ? `${b.value}-${y.component}-gate` : void 0,
                "onUpdate:modelValue": (B) => o("addon", y.component)
              }, null, 8, ["input-id", "model-value", "disabled", "aria-describedby", "onUpdate:modelValue"])
            ], 64))
          ]))), 128))
        ], 8, aa)) : I("", !0),
        (u(!0), p(H, null, Z(e.profile.chooseOne, (y) => (u(), p("fieldset", {
          key: y.id,
          class: "obm-choice"
        }, [
          c("legend", null, [
            c("span", ba, k(y.title), 1),
            y.description ? (u(), p("span", fa, k(y.description), 1)) : I("", !0)
          ]),
          c("div", pa, [
            (u(!0), p(H, null, Z(y.options, (B) => (u(), p("label", {
              key: B.component,
              class: "obm-choice-option"
            }, [
              c("input", {
                type: "radio",
                name: `${b.value}-${y.id}`,
                value: B.component.toLowerCase(),
                checked: f(et)(e.selection, e.profile.id, y.id) === B.component.toLowerCase(),
                disabled: e.disabled,
                onChange: (F) => o("choose", y.id, B.component)
              }, null, 40, ha),
              c("span", null, [
                X(k(B.title || B.component) + " ", 1),
                B.description ? (u(), p("small", ga, k(B.description), 1)) : I("", !0)
              ])
            ]))), 128)),
            c("label", ma, [
              c("input", {
                type: "radio",
                name: `${b.value}-${y.id}`,
                value: "",
                checked: !f(et)(e.selection, e.profile.id, y.id),
                disabled: e.disabled,
                onChange: (B) => o("choose", y.id, null)
              }, null, 40, va),
              h[2] || (h[2] = c("span", null, "Choose later", -1))
            ])
          ])
        ]))), 128))
      ], 8, oa)) : I("", !0)
    ], 2));
  }
}), wa = { class: "obm-connections" }, ka = { class: "obm-panel-intro" }, $a = ["aria-labelledby"], Ca = ["id"], Sa = { class: "obm-apps" }, Aa = { class: "obm-app-copy" }, Ta = { class: "obm-app-title" }, xa = {
  key: 0,
  class: "obm-app-desc"
}, La = {
  key: 0,
  class: "obm-tag is-installed kx-tag-sm"
}, Ba = {
  key: 0,
  class: "obm-tag is-account kx-tag-sm"
}, Ia = ["aria-pressed", "aria-label", "disabled", "onClick"], Oa = /* @__PURE__ */ Ce({
  __name: "OnboardConnections",
  props: {
    profiles: {},
    selection: {},
    installed: {},
    disabled: { type: Boolean }
  },
  emits: ["toggle"],
  setup(e, { emit: t }) {
    const n = e, o = t, a = S(() => {
      const r = [];
      for (const l of n.profiles) {
        const i = r.find((d) => d.title === l.group);
        i ? (i.apps.push(...l.packages), i.needsAccount ||= l.needsAccount) : r.push({ title: l.group, icon: l.icon, needsAccount: l.needsAccount, apps: [...l.packages] });
      }
      return r;
    });
    function s(r) {
      return n.selection.connections.includes(r.toLowerCase());
    }
    return (r, l) => (u(), p("div", wa, [
      c("p", ka, [
        O(f(R), {
          icon: "tabler:plug",
          "aria-hidden": "true"
        }),
        l[0] || (l[0] = c("span", null, "Each app needs its own account. You connect it after you are in, from System → Modules. Pick any you want installed now.", -1))
      ]),
      (u(!0), p(H, null, Z(a.value, (i, d) => (u(), p("section", {
        key: i.title,
        class: "obm-connection-group",
        "aria-labelledby": `obm-group-${d}`
      }, [
        c("h3", {
          id: `obm-group-${d}`
        }, [
          O(f(R), {
            icon: i.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          X(" " + k(i.title), 1)
        ], 8, Ca),
        c("ul", Sa, [
          (u(!0), p(H, null, Z(i.apps, (b) => (u(), p("li", {
            key: b.component,
            class: "obm-app"
          }, [
            c("span", Aa, [
              c("span", Ta, k(b.title || b.component), 1),
              b.description ? (u(), p("span", xa, k(b.description), 1)) : I("", !0)
            ]),
            f(ze)(e.installed, b.component) ? (u(), p("span", La, "Installed")) : (u(), p(H, { key: 1 }, [
              i.needsAccount ? (u(), p("span", Ba, "Needs an account")) : I("", !0),
              c("button", {
                type: "button",
                class: te(["obm-app-add kx-btn sm", s(b.component) ? "kx-btn-soft" : "kx-btn-ghost"]),
                "aria-pressed": s(b.component),
                "aria-label": `${s(b.component) ? "Remove" : "Add"} ${b.title || b.component}`,
                disabled: e.disabled,
                onClick: (g) => o("toggle", b.component)
              }, [
                O(f(R), {
                  icon: s(b.component) ? "tabler:check" : "tabler:plus",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                X(" " + k(s(b.component) ? "Added" : "Add"), 1)
              ], 10, Ia)
            ], 64))
          ]))), 128))
        ])
      ], 8, $a))), 128))
    ]));
  }
}), Pa = { class: "obm-browse" }, Ea = ["aria-busy"], Na = { class: "obm-search" }, Ma = ["disabled"], _a = ["disabled"], Ra = { class: "obm-browse-search" }, za = { class: "obm-browse-count" }, Fa = {
  key: 0,
  class: "obm-empty"
}, Ka = {
  key: 1,
  class: "obm-groups"
}, Va = { class: "obm-group-head" }, qa = { class: "obm-package-list" }, Da = { class: "obm-package-icon" }, ja = { class: "obm-package-body" }, Wa = { class: "obm-package-title" }, Ua = {
  key: 0,
  class: "obm-private"
}, Ha = ["aria-pressed", "aria-label", "disabled", "title", "onClick"], Ga = {
  key: 2,
  class: "obm-empty"
}, Qa = { key: 0 }, Ya = /* @__PURE__ */ Ce({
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
    return (s, r) => (u(), p("div", Pa, [
      c("div", {
        class: "obm-prompt",
        "aria-busy": e.searching
      }, [
        r[6] || (r[6] = c("label", { for: "obm-need" }, "Recommend packages", -1)),
        c("div", Na, [
          O(f(R), {
            icon: "tabler:sparkles",
            "aria-hidden": "true"
          }),
          be(c("input", {
            id: "obm-need",
            "onUpdate:modelValue": r[0] || (r[0] = (l) => n.value = l),
            placeholder: "Describe what this workspace should do",
            onKeydown: r[1] || (r[1] = en(tn((l) => a("recommend"), ["prevent"]), ["enter"]))
          }, null, 544), [
            [ut, n.value]
          ]),
          c("button", {
            type: "button",
            class: "kx-btn kx-btn-primary sm",
            disabled: e.searching || !e.canRecommend || e.disabled,
            onClick: r[2] || (r[2] = (l) => a("recommend"))
          }, [
            O(f(R), {
              icon: e.searching ? "tabler:loader-2" : "tabler:sparkles",
              class: te({ spin: e.searching }),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"]),
            X(" " + k(e.searching ? "Finding packages…" : "Recommend"), 1)
          ], 8, Ma)
        ]),
        r[7] || (r[7] = c("span", null, "AI picks only from installable packages and adds them to your setup.", -1)),
        e.notice ? (u(), p("div", {
          key: 0,
          class: te(["obm-recommendation-result", `is-${e.notice.tone}`]),
          role: "status"
        }, [
          c("span", null, k(e.notice.message), 1),
          e.notice.tone === "warning" ? (u(), p("button", {
            key: 0,
            type: "button",
            disabled: e.disabled,
            onClick: r[3] || (r[3] = (l) => a("matchCatalog"))
          }, "Match catalog instead", 8, _a)) : I("", !0)
        ], 2)) : I("", !0)
      ], 8, Ea),
      c("div", Ra, [
        O(f(R), {
          icon: "tabler:search",
          "aria-hidden": "true"
        }),
        be(c("input", {
          "onUpdate:modelValue": r[4] || (r[4] = (l) => o.value = l),
          type: "search",
          placeholder: "Search packages",
          "aria-label": "Search available packages"
        }, null, 512), [
          [ut, o.value]
        ]),
        c("span", za, k(e.ready ? `${e.resultCount} available` : "Loading"), 1),
        o.value ? (u(), p("button", {
          key: 0,
          type: "button",
          "aria-label": "Clear package search",
          onClick: r[5] || (r[5] = (l) => o.value = "")
        }, [
          O(f(R), {
            icon: "tabler:x",
            "aria-hidden": "true"
          })
        ])) : I("", !0)
      ]),
      e.ready ? e.groups.length ? (u(), p("div", Ka, [
        (u(!0), p(H, null, Z(e.groups, (l) => (u(), p("section", {
          key: l.id,
          class: "obm-group"
        }, [
          c("div", Va, [
            O(f(R), {
              icon: l.private ? "tabler:lock" : l.id === "official" ? "tabler:rosette-discount-check" : "tabler:packages",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            c("h3", null, k(l.title), 1),
            c("span", null, k(l.modules.length), 1)
          ]),
          c("ul", qa, [
            (u(!0), p(H, null, Z(l.modules, (i) => (u(), p("li", {
              key: f(J)(i),
              class: "obm-package-row",
              style: $t({ "--module-accent": f(mn)(i) })
            }, [
              c("div", Da, [
                O(f(R), {
                  icon: f(vn)(i),
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              c("div", ja, [
                c("div", Wa, [
                  c("strong", null, k(f(se)(i)), 1),
                  f(ge)(i) ? (u(), p("span", Ua, "private")) : I("", !0)
                ]),
                c("code", null, k(f(J)(i)), 1),
                c("p", null, k(i.description || "No description provided."), 1)
              ]),
              c("button", {
                type: "button",
                class: te(["kx-btn sm", e.isPicked(i) ? "kx-btn-soft" : "kx-btn-ghost"]),
                "aria-pressed": e.isPicked(i),
                "aria-label": `${e.isPicked(i) ? "Remove" : "Add"} ${f(se)(i)}`,
                disabled: e.disabled || e.pickedElsewhere(i),
                title: e.pickedElsewhere(i) ? "Chosen on another tab. Change it there." : void 0,
                onClick: (d) => a("toggle", i)
              }, [
                O(f(R), {
                  icon: e.isPicked(i) ? "tabler:check" : "tabler:plus",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                X(" " + k(e.pickedElsewhere(i) ? "Selected" : e.isPicked(i) ? "Added" : "Add"), 1)
              ], 10, Ha)
            ], 4))), 128))
          ])
        ]))), 128))
      ])) : (u(), p("div", Ga, [
        O(f(R), {
          icon: "tabler:package-off",
          "aria-hidden": "true"
        }),
        c("strong", null, k(o.value ? "No packages match this search" : "Everything available is already installed"), 1),
        o.value ? (u(), p("span", Qa, "Try another name or clear the search.")) : I("", !0)
      ])) : (u(), p("div", Fa, [
        O(f(R), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        r[8] || (r[8] = c("span", null, "Loading the Hub catalog", -1))
      ]))
    ]));
  }
}), Xa = { class: "obm-review-head" }, Za = {
  class: "obm-review-summary",
  "aria-live": "polite"
}, Ja = ["aria-expanded", "aria-label"], es = ["aria-valuenow"], ts = {
  id: "obm-review-details",
  class: "obm-review-details"
}, ns = {
  key: 0,
  class: "obm-review-block",
  "aria-label": "Already included"
}, os = { class: "obm-review-included" }, as = {
  key: 1,
  class: "obm-review-block",
  "aria-label": "Install progress"
}, ss = { class: "obm-review-list" }, is = { class: "obm-review-name" }, rs = {
  key: 0,
  class: "obm-review-error"
}, ls = {
  key: 2,
  class: "obm-review-block",
  "aria-label": "Packages that will install"
}, cs = {
  key: 0,
  class: "obm-review-list"
}, ds = { class: "obm-review-name" }, us = {
  key: 1,
  class: "obm-review-empty"
}, bs = {
  key: 3,
  class: "obm-review-block is-missing",
  "aria-label": "Not available"
}, fs = { class: "obm-review-list" }, ps = { class: "obm-review-name" }, hs = {
  key: 4,
  class: "obm-review-block",
  "aria-label": "Required setup"
}, gs = {
  key: 0,
  class: "obm-review-error",
  role: "alert"
}, ms = {
  key: 1,
  class: "obm-review-list"
}, vs = { class: "obm-review-name" }, ys = ["disabled"], ws = {
  key: 5,
  class: "obm-review-note"
}, ks = {
  key: 6,
  class: "obm-review-note is-warn",
  role: "status"
}, $s = ["disabled"], Cs = {
  key: 1,
  class: "obm-review-foot"
}, Ss = /* @__PURE__ */ Ce({
  __name: "OnboardReview",
  props: {
    included: {},
    rows: {},
    checking: { type: Boolean },
    notice: {},
    running: { type: Boolean },
    ledger: {},
    completed: {},
    total: {},
    action: {},
    setups: {},
    setupError: {},
    finishingSetups: { type: Boolean },
    canFinishSetups: { type: Boolean }
  },
  emits: ["action", "finishSetups"],
  setup(e, { emit: t }) {
    const n = e, o = t, a = N(!1), s = S(() => n.rows.filter((g) => g.availability !== "unavailable")), r = S(() => n.rows.filter((g) => g.availability === "unavailable")), l = S(() => n.total ? Math.round(n.completed / n.total * 100) : 0), i = S(() => n.running || n.total ? `${n.completed} of ${n.total} installed` : s.value.length ? `${s.value.length} package${s.value.length === 1 ? "" : "s"} will install` : "Nothing new to install"), d = {
      pending: "tabler:clock",
      installing: "tabler:loader-2",
      installed: "tabler:circle-check-filled",
      failed: "tabler:alert-circle"
    }, b = {
      pending: "Waiting",
      installing: "Installing",
      installed: "Installed",
      failed: "Failed"
    };
    return (g, m) => (u(), p("aside", {
      class: te(["obm-review", { "is-expanded": a.value }]),
      "aria-labelledby": "obm-review-title"
    }, [
      c("div", Xa, [
        m[3] || (m[3] = c("h2", { id: "obm-review-title" }, "Your setup", -1)),
        c("span", Za, k(i.value), 1),
        c("button", {
          type: "button",
          class: "obm-review-toggle kx-iconbtn sm",
          "aria-expanded": a.value,
          "aria-controls": "obm-review-details",
          "aria-label": a.value ? "Hide setup details" : "Show setup details",
          onClick: m[0] || (m[0] = (h) => a.value = !a.value)
        }, [
          O(f(R), {
            icon: a.value ? "tabler:chevron-down" : "tabler:chevron-up",
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ], 8, Ja)
      ]),
      e.running || e.total ? (u(), p("div", {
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
      ], 8, es)) : I("", !0),
      c("div", ts, [
        e.included.length ? (u(), p("section", ns, [
          m[4] || (m[4] = c("h3", null, "Already included", -1)),
          c("p", os, k(e.included.join(", ")), 1)
        ])) : I("", !0),
        e.ledger.length ? (u(), p("section", as, [
          c("h3", null, k(e.running ? "Installing" : "Install results"), 1),
          c("ul", ss, [
            (u(!0), p(H, null, Z(e.ledger, (h) => (u(), p("li", {
              key: h.component,
              class: te(`is-${h.status}`)
            }, [
              O(f(R), {
                icon: d[h.status],
                class: te({ spin: h.status === "installing" }),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              c("span", is, [
                X(k(h.label) + " ", 1),
                h.message ? (u(), p("small", rs, k(h.message), 1)) : I("", !0)
              ]),
              c("em", null, k(b[h.status]), 1)
            ], 2))), 128))
          ])
        ])) : (u(), p("section", ls, [
          m[5] || (m[5] = c("h3", null, "Will install", -1)),
          s.value.length ? (u(), p("ul", cs, [
            (u(!0), p(H, null, Z(s.value, (h) => (u(), p("li", {
              key: h.component
            }, [
              O(f(R), {
                icon: "tabler:package",
                "aria-hidden": "true"
              }),
              c("span", ds, k(h.label), 1)
            ]))), 128))
          ])) : (u(), p("p", us, "Pick an offer, an app or a package."))
        ])),
        r.value.length ? (u(), p("section", bs, [
          m[6] || (m[6] = c("h3", null, "Not found in the Hub catalog", -1)),
          c("ul", fs, [
            (u(!0), p(H, null, Z(r.value, (h) => (u(), p("li", {
              key: h.component
            }, [
              O(f(R), {
                icon: "tabler:alert-triangle",
                "aria-hidden": "true"
              }),
              c("span", ps, [
                X(k(h.label), 1),
                c("small", null, k(h.component) + " will not install", 1)
              ])
            ]))), 128))
          ])
        ])) : I("", !0),
        e.setups.length || e.setupError ? (u(), p("section", hs, [
          m[7] || (m[7] = c("h3", null, "Required setup", -1)),
          e.setupError ? (u(), p("p", gs, k(e.setupError), 1)) : I("", !0),
          e.setups.length ? (u(), p("ul", ms, [
            (u(!0), p(H, null, Z(e.setups, (h) => (u(), p("li", {
              key: h.requirement
            }, [
              O(f(R), {
                icon: e.finishingSetups ? "tabler:loader-2" : "tabler:settings",
                class: te({ spin: e.finishingSetups }),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              c("span", vs, [
                X(k(h.title), 1),
                c("small", null, k(h.error || h.descriptor || h.requirement), 1)
              ])
            ]))), 128))
          ])) : I("", !0),
          e.canFinishSetups ? (u(), p("button", {
            key: 2,
            type: "button",
            class: "kx-btn kx-btn-secondary obm-review-setup",
            disabled: e.finishingSetups || e.running,
            onClick: m[1] || (m[1] = (h) => o("finishSetups"))
          }, [
            O(f(R), {
              icon: e.finishingSetups ? "tabler:loader-2" : "tabler:player-play",
              class: te({ spin: e.finishingSetups }),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"]),
            X(" " + k(e.finishingSetups ? "Running setup" : "Finish setup"), 1)
          ], 8, ys)) : I("", !0)
        ])) : I("", !0),
        e.checking ? (u(), p("p", ws, [
          O(f(R), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          m[8] || (m[8] = X(" Checking the Hub catalog ", -1))
        ])) : I("", !0),
        e.notice ? (u(), p("p", ks, k(e.notice), 1)) : I("", !0)
      ]),
      c("button", {
        type: "button",
        class: "obm-review-action kx-btn kx-btn-primary",
        disabled: e.action.disabled,
        onClick: m[2] || (m[2] = (h) => o("action"))
      }, [
        O(f(R), {
          icon: e.action.icon,
          class: te({ spin: e.running }),
          "aria-hidden": "true"
        }, null, 8, ["icon", "class"]),
        X(" " + k(e.action.label), 1)
      ], 8, $s),
      s.value.length && !e.total ? (u(), p("p", Cs, "Nothing installs until you confirm.")) : I("", !0)
    ], 2));
  }
}), As = { class: "obm" }, Ts = {
  key: 0,
  class: "obm-error",
  role: "alert"
}, xs = {
  key: 1,
  class: "obm-note"
}, Ls = { class: "obm-layout" }, Bs = { class: "obm-main" }, Is = {
  id: "obm-panel-offers",
  role: "tabpanel",
  "aria-label": "What you want to do",
  class: "obm-panel"
}, Os = {
  key: 0,
  class: "obm-offers",
  "aria-hidden": "true"
}, Ps = {
  key: 1,
  class: "obm-offers",
  "aria-label": "Offers"
}, Es = {
  id: "obm-panel-connections",
  role: "tabpanel",
  "aria-label": "Connect apps",
  class: "obm-panel"
}, Ns = {
  id: "obm-panel-browse",
  role: "tabpanel",
  "aria-label": "Browse everything",
  class: "obm-panel"
}, Ms = { class: "obm-foot" }, _s = ["disabled"], qs = /* @__PURE__ */ Ce({
  __name: "OnboardRecommendations",
  setup(e) {
    const t = Zn(), n = yn(Xe), o = N(""), a = N(""), s = N("offers"), r = N(Pt()), l = Mo({ hub: n, prompt: o, browseQuery: a }), {
      profilesLoading: i,
      profileError: d,
      error: b,
      catalogReady: g,
      catalogError: m,
      profiles: h,
      installed: y,
      installedState: B,
      installedCount: F,
      tokens: oe,
      selectableCandidates: le,
      catalogGroups: ce,
      matchingGroups: ne,
      browseGroups: Y,
      browseResultCount: ie,
      workspaceComponents: E,
      apiMessage: C,
      candidateKey: A,
      candidateById: x,
      queuedLabel: M,
      availability: P,
      mergeCandidates: K,
      loadInstalled: q,
      load: de,
      whenCatalogReady: ae
    } = l, U = zo(t), re = U.capabilities, ue = S(() => h.value.filter((w) => w.placement === "offer")), pe = S(() => h.value.filter((w) => w.placement === "connection")), Se = S(() => h.value.filter((w) => w.placement === "included")), ve = S(() => pe.value.reduce((w, _) => w + _.packages.length, 0)), ye = S(() => ro(h.value, r.value, B.value, re.value)), Ae = S(() => ye.value.map((w) => ({
      component: w.component,
      label: w.title || M(w.component),
      availability: P(w.component)
    }))), Fe = S(() => new Map(ye.value.map((w) => [w.component.toLowerCase(), w.parameters]))), Ke = uo({
      hub: n,
      installed: y,
      installedCount: F,
      error: b,
      selectableCandidates: () => le.value,
      candidateKey: A,
      candidateById: x,
      queuedLabel: M,
      profileParameters: (w) => Fe.value.get(w.toLowerCase()),
      loadInstalled: q,
      apiMessage: C
    }), { queue: Te, advancing: ee, queueCompleted: Ve, queueTotal: Be, queueLedger: v, resetRunProgress: $, startQueue: T } = Ke, L = Fo(n, C), { pending: D, finishing: qe, setupError: De, runnable: je, finishSetups: Vt } = L, it = _o({
      hub: n,
      emit: t,
      prompt: o,
      tokens: oe,
      catalogGroups: ce,
      matchingGroups: ne,
      workspaceComponents: E,
      mergeCandidates: K,
      addQueued: (w) => we(so(r.value, w.map(lt))),
      isSelected: (w) => r.value.extras.some((_) => _.toLowerCase() === lt(w).toLowerCase()),
      apiMessage: C,
      error: b
    }), { searching: qt, recommendationNotice: Dt, recommend: jt, matchCatalog: Wt } = it, rt = S(() => v.value.some((w) => w.status === "failed")), We = S(() => Te.value.length > 0), Ut = S(() => {
      if (ee.value) return { label: "Installing…", icon: "tabler:loader-2", disabled: !0 };
      if (We.value && rt.value) return { label: "Retry failed", icon: "tabler:refresh", disabled: !1 };
      if (We.value) {
        const w = Te.value.length;
        return { label: `Install ${w} package${w === 1 ? "" : "s"}`, icon: "tabler:download", disabled: !1 };
      }
      return { label: "Continue", icon: "tabler:arrow-right", disabled: i.value };
    });
    function lt(w) {
      const _ = x(w);
      return _ ? J(_).trim() : w;
    }
    function Ie() {
      ee.value || (Te.value = Ae.value.filter((w) => w.availability !== "unavailable").map((w) => w.component));
    }
    function we(w) {
      ee.value || (r.value = w, $(), Ie());
    }
    nn(Ae, () => {
      !ee.value && !Be.value && Ie();
    });
    async function Ht() {
      ee.value || (await ae(), rt.value || Ie(), await T(), await L.refreshSetups());
    }
    function Gt() {
      const w = lo(h.value, r.value);
      t("done", {
        status: F.value === 0 && w.length === 0 ? "skipped" : "completed",
        installed_count: F.value,
        ...w.length === 1 ? { profile: w[0] } : {},
        ...w.length ? { profiles: w } : {}
      });
    }
    function Qt() {
      We.value ? Ht() : Gt();
    }
    function ct(w) {
      const _ = A(w);
      return ye.value.find((z) => z.component.toLowerCase() === _)?.source ?? null;
    }
    function Yt(w) {
      return ct(w) !== null;
    }
    function Xt(w) {
      const _ = ct(w);
      return _ !== null && _ !== "extra";
    }
    async function Zt() {
      await de(), r.value = Jn(h.value), Ie(), U.request(ue.value.flatMap((w) => w.addons.flatMap((_) => _.needsModel ? [_.needsModel] : [])));
    }
    return on(() => {
      Zt(), L.refreshSetups();
    }), an(() => {
      it.abort(), U.abort();
    }), (w, _) => (u(), p("div", As, [
      f(b) ? (u(), p("div", Ts, [
        O(f(R), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        c("span", null, k(f(b)), 1)
      ])) : I("", !0),
      f(d) ? (u(), p("div", xs, [
        O(f(R), {
          icon: "tabler:info-circle",
          "aria-hidden": "true"
        }),
        c("span", null, k(f(d)), 1)
      ])) : I("", !0),
      c("div", Ls, [
        c("div", Bs, [
          O(Xn, {
            value: s.value,
            label: "Ways to choose modules",
            items: [
              { value: "offers", label: "What you want to do", count: ue.value.length, controls: "obm-panel-offers" },
              { value: "connections", label: "Connect apps", count: ve.value, controls: "obm-panel-connections" },
              { value: "browse", label: "Browse everything", controls: "obm-panel-browse" }
            ],
            "onUpdate:value": _[0] || (_[0] = (z) => s.value = z)
          }, null, 8, ["value", "items"]),
          be(c("div", Is, [
            f(i) ? (u(), p("ul", Os, [
              (u(), p(H, null, Z(4, (z) => c("li", {
                key: z,
                class: "obm-offer is-skeleton km-skel"
              })), 64))
            ])) : (u(), p("ul", Ps, [
              (u(!0), p(H, null, Z(ue.value, (z) => (u(), $e(ya, {
                key: z.id,
                profile: z,
                selection: r.value,
                installed: f(B),
                capabilities: f(re),
                disabled: f(ee),
                onToggle: (Oe) => we(f(eo)(r.value, z.id)),
                onAddon: (Oe) => we(f(to)(r.value, z.id, Oe)),
                onChoose: (Oe, Jt) => we(f(no)(r.value, z.id, Oe, Jt))
              }, null, 8, ["profile", "selection", "installed", "capabilities", "disabled", "onToggle", "onAddon", "onChoose"]))), 128))
            ]))
          ], 512), [
            [Ue, s.value === "offers"]
          ]),
          be(c("div", Es, [
            O(Oa, {
              profiles: pe.value,
              selection: r.value,
              installed: f(B),
              disabled: f(ee),
              onToggle: _[1] || (_[1] = (z) => we(f(oo)(r.value, z)))
            }, null, 8, ["profiles", "selection", "installed", "disabled"])
          ], 512), [
            [Ue, s.value === "connections"]
          ]),
          be(c("div", Ns, [
            O(Ya, {
              prompt: o.value,
              "onUpdate:prompt": _[2] || (_[2] = (z) => o.value = z),
              query: a.value,
              "onUpdate:query": _[3] || (_[3] = (z) => a.value = z),
              groups: f(Y),
              "result-count": f(ie),
              ready: f(g),
              searching: f(qt),
              "can-recommend": f(oe).length > 0,
              notice: f(Dt),
              disabled: f(ee),
              "is-picked": Yt,
              "picked-elsewhere": Xt,
              onRecommend: f(jt),
              onMatchCatalog: f(Wt),
              onToggle: _[4] || (_[4] = (z) => we(f(ao)(r.value, f(J)(z))))
            }, null, 8, ["prompt", "query", "groups", "result-count", "ready", "searching", "can-recommend", "notice", "disabled", "onRecommend", "onMatchCatalog"])
          ], 512), [
            [Ue, s.value === "browse"]
          ]),
          c("div", Ms, [
            c("button", {
              type: "button",
              class: "obm-back",
              disabled: f(ee),
              onClick: _[5] || (_[5] = (z) => f(t)("back", void 0))
            }, "‹ Back", 8, _s)
          ])
        ]),
        O(Ss, {
          included: Se.value.map((z) => z.title),
          rows: Ae.value,
          checking: !f(g),
          notice: f(m),
          running: f(ee),
          ledger: f(v),
          completed: f(Ve),
          total: f(Be),
          action: Ut.value,
          setups: f(D),
          "setup-error": f(De),
          "finishing-setups": f(qe),
          "can-finish-setups": f(je).length > 0,
          onAction: Qt,
          onFinishSetups: f(Vt)
        }, null, 8, ["included", "rows", "checking", "notice", "running", "ledger", "completed", "total", "action", "setups", "setup-error", "finishing-setups", "can-finish-setups", "onFinishSetups"])
      ])
    ]));
  }
});
export {
  qs as default
};
//# sourceMappingURL=OnboardRecommendations-DvdGCihb.js.map
