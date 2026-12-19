import { mergeProps as U, resolveDirective as mt, withDirectives as ue, openBlock as d, createBlock as we, resolveDynamicComponent as Ye, withCtx as Ne, renderSlot as Le, normalizeClass as oe, createElementBlock as f, createElementVNode as c, createCommentVNode as x, defineComponent as $e, unref as b, createVNode as L, Fragment as G, renderList as ee, createTextVNode as J, toDisplayString as k, ref as O, computed as C, useModel as lt, withKeys as Xt, withModifiers as Zt, vModelText as ct, normalizeStyle as yt, mergeModels as dt, watch as Jt, onMounted as en, onBeforeUnmount as tn, vShow as Ue } from "vue";
import { Icon as _ } from "@iconify/vue";
import { api as Xe } from "@wippy-fe/proxy";
import { B as Re, R as wt, c as nt, f as ot, p as nn, d as on, Q as Pe, z as _e, s as kt, o as He, T as an, C as sn, K as Ee, j as rn, V as ut, A as ln } from "./wc-runtime-D9o8nEJ7.js";
import { E as cn, g as dn, i as un, G as $t, a as te, j as be, m as ke, b as se, z as Ct, H as bn, s as fn, x as pn, w as hn, y as gn } from "./requiredSetup-C_TW_Maw.js";
var vn = {
  root: function(t) {
    var n = t.instance, o = t.props;
    return ["p-tab", {
      "p-tab-active": n.active,
      "p-disabled": o.disabled
    }];
  }
}, mn = Re.extend({
  name: "tab",
  classes: vn
}), yn = {
  name: "BaseTab",
  extends: nt,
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
  style: mn,
  provide: function() {
    return {
      $pcTab: this,
      $parentInstance: this
    };
  }
}, St = {
  name: "Tab",
  extends: yn,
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
      return o ? Pe(o, "data-p-disabled") || Pe(o, "data-pc-section") === "activebar" ? this.findNextTab(o) : _e(o, '[data-pc-name="tab"]') : null;
    },
    findPrevTab: function(t) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1, o = n ? t : t.previousElementSibling;
      return o ? Pe(o, "data-p-disabled") || Pe(o, "data-pc-section") === "activebar" ? this.findPrevTab(o) : _e(o, '[data-pc-name="tab"]') : null;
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
      on(n), this.scrollInView(n);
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
      return nn((t = this.$pcTabs) === null || t === void 0 ? void 0 : t.d_value, this.value);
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
      return U(this.asAttrs, this.a11yAttrs, this.ptmi("root", this.ptParams));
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
      return ot({
        active: this.active
      });
    }
  },
  directives: {
    ripple: wt
  }
};
function wn(e, t, n, o, a, s) {
  var i = mt("ripple");
  return e.asChild ? Le(e.$slots, "default", {
    key: 1,
    dataP: s.dataP,
    class: oe(e.cx("root")),
    active: s.active,
    a11yAttrs: s.a11yAttrs,
    onClick: s.onClick
  }) : ue((d(), we(Ye(e.as), U({
    key: 0,
    class: e.cx("root"),
    "data-p": s.dataP,
    onClick: s.onClick
  }, s.attrs), {
    default: Ne(function() {
      return [Le(e.$slots, "default")];
    }),
    _: 3
  }, 16, ["class", "data-p", "onClick"])), [[i]]);
}
St.render = wn;
var At = {
  name: "ChevronLeftIcon",
  extends: kt
};
function kn(e) {
  return An(e) || Sn(e) || Cn(e) || $n();
}
function $n() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Cn(e, t) {
  if (e) {
    if (typeof e == "string") return Ze(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Ze(e, t) : void 0;
  }
}
function Sn(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function An(e) {
  if (Array.isArray(e)) return Ze(e);
}
function Ze(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
  return o;
}
function Tn(e, t, n, o, a, s) {
  return d(), f("svg", U({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), kn(t[0] || (t[0] = [c("path", {
    d: "M9.61296 13C9.50997 13.0005 9.40792 12.9804 9.3128 12.9409C9.21767 12.9014 9.13139 12.8433 9.05902 12.7701L3.83313 7.54416C3.68634 7.39718 3.60388 7.19795 3.60388 6.99022C3.60388 6.78249 3.68634 6.58325 3.83313 6.43628L9.05902 1.21039C9.20762 1.07192 9.40416 0.996539 9.60724 1.00012C9.81032 1.00371 10.0041 1.08597 10.1477 1.22959C10.2913 1.37322 10.3736 1.56698 10.3772 1.77005C10.3808 1.97313 10.3054 2.16968 10.1669 2.31827L5.49496 6.99022L10.1669 11.6622C10.3137 11.8091 10.3962 12.0084 10.3962 12.2161C10.3962 12.4238 10.3137 12.6231 10.1669 12.7701C10.0945 12.8433 10.0083 12.9014 9.91313 12.9409C9.81801 12.9804 9.71596 13.0005 9.61296 13Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
At.render = Tn;
var Tt = {
  name: "ChevronRightIcon",
  extends: kt
};
function xn(e) {
  return On(e) || In(e) || Bn(e) || Ln();
}
function Ln() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Bn(e, t) {
  if (e) {
    if (typeof e == "string") return Je(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Je(e, t) : void 0;
  }
}
function In(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function On(e) {
  if (Array.isArray(e)) return Je(e);
}
function Je(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
  return o;
}
function Pn(e, t, n, o, a, s) {
  return d(), f("svg", U({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), xn(t[0] || (t[0] = [c("path", {
    d: "M4.38708 13C4.28408 13.0005 4.18203 12.9804 4.08691 12.9409C3.99178 12.9014 3.9055 12.8433 3.83313 12.7701C3.68634 12.6231 3.60388 12.4238 3.60388 12.2161C3.60388 12.0084 3.68634 11.8091 3.83313 11.6622L8.50507 6.99022L3.83313 2.31827C3.69467 2.16968 3.61928 1.97313 3.62287 1.77005C3.62645 1.56698 3.70872 1.37322 3.85234 1.22959C3.99596 1.08597 4.18972 1.00371 4.3928 1.00012C4.59588 0.996539 4.79242 1.07192 4.94102 1.21039L10.1669 6.43628C10.3137 6.58325 10.3962 6.78249 10.3962 6.99022C10.3962 7.19795 10.3137 7.39718 10.1669 7.54416L4.94102 12.7701C4.86865 12.8433 4.78237 12.9014 4.68724 12.9409C4.59212 12.9804 4.49007 13.0005 4.38708 13Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Tt.render = Pn;
var En = {
  root: "p-tablist",
  content: "p-tablist-content p-tablist-viewport",
  tabList: "p-tablist-tab-list",
  activeBar: "p-tablist-active-bar",
  prevButton: "p-tablist-prev-button p-tablist-nav-button",
  nextButton: "p-tablist-next-button p-tablist-nav-button"
}, Nn = Re.extend({
  name: "tablist",
  classes: En
}), _n = {
  name: "BaseTabList",
  extends: nt,
  props: {},
  style: Nn,
  provide: function() {
    return {
      $pcTabList: this,
      $parentInstance: this
    };
  }
}, xt = {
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
      var t = this.$refs.content, n = this.getVisibleButtonWidths(), o = He(t) - n, a = Math.abs(t.scrollLeft), s = o * 0.8, i = a - s, l = Math.max(i, 0);
      t.scrollLeft = ut(t) ? -1 * l : l;
    },
    onNextButtonClick: function() {
      var t = this.$refs.content, n = this.getVisibleButtonWidths(), o = He(t) - n, a = Math.abs(t.scrollLeft), s = o * 0.8, i = a + s, l = t.scrollWidth - o, r = Math.min(i, l);
      t.scrollLeft = ut(t) ? -1 * r : r;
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
      var n = this.$refs.content, o = _e(n, '[data-pc-name="tab"][data-p-active="true"]');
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
        var s = _e(n, '[data-pc-name="tab"][data-p-active="true"]');
        this.$pcTabs.isVertical() ? (o.style.height = sn(s) + "px", o.style.top = Ee(s).top - Ee(a).top + "px") : (o.style.width = rn(s) + "px", o.style.left = Ee(s).left - Ee(a).left + "px");
      }
    },
    updateButtonState: function() {
      var t = this.$refs, n = t.list, o = t.content, a = o.scrollTop, s = o.scrollWidth, i = o.scrollHeight, l = o.offsetWidth, r = o.offsetHeight, u = Math.abs(o.scrollLeft), p = [He(o), an(o)], g = p[0], v = p[1];
      this.$pcTabs.isVertical() ? (this.isPrevButtonEnabled = a !== 0, this.isNextButtonEnabled = n.offsetHeight >= r && parseInt(a) !== i - v) : (this.isPrevButtonEnabled = u !== 0, this.isNextButtonEnabled = n.offsetWidth >= l && parseInt(u) !== s - g);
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
      return ot({
        scrollable: this.$pcTabs.scrollable
      });
    }
  },
  components: {
    ChevronLeftIcon: At,
    ChevronRightIcon: Tt
  },
  directives: {
    ripple: wt
  }
}, Mn = ["data-p"], Rn = ["aria-label", "tabindex"], zn = ["data-p"], Fn = ["aria-orientation"], Kn = ["aria-label", "tabindex"];
function Vn(e, t, n, o, a, s) {
  var i = mt("ripple");
  return d(), f("div", U({
    ref: "list",
    class: e.cx("root"),
    "data-p": s.dataP
  }, e.ptmi("root")), [s.showNavigators && a.isPrevButtonEnabled ? ue((d(), f("button", U({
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
  }), [(d(), we(Ye(s.templates.previcon || "ChevronLeftIcon"), U({
    "aria-hidden": "true"
  }, e.ptm("prevIcon")), null, 16))], 16, Rn)), [[i]]) : x("", !0), c("div", U({
    ref: "content",
    class: e.cx("content"),
    onScroll: t[1] || (t[1] = function() {
      return s.onScroll && s.onScroll.apply(s, arguments);
    }),
    "data-p": s.dataP
  }, e.ptm("content")), [c("div", U({
    ref: "tabs",
    class: e.cx("tabList"),
    role: "tablist",
    "aria-orientation": s.$pcTabs.orientation || "horizontal"
  }, e.ptm("tabList")), [Le(e.$slots, "default"), c("span", U({
    ref: "inkbar",
    class: e.cx("activeBar"),
    role: "presentation",
    "aria-hidden": "true"
  }, e.ptm("activeBar")), null, 16)], 16, Fn)], 16, zn), s.showNavigators && a.isNextButtonEnabled ? ue((d(), f("button", U({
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
  }), [(d(), we(Ye(s.templates.nexticon || "ChevronRightIcon"), U({
    "aria-hidden": "true"
  }, e.ptm("nextIcon")), null, 16))], 16, Kn)), [[i]]) : x("", !0)], 16, Mn);
}
xt.render = Vn;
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
`, Dn = {
  root: function(t) {
    var n = t.props;
    return ["p-tabs p-component", {
      "p-tabs-scrollable": n.scrollable
    }];
  }
}, jn = Re.extend({
  name: "tabs",
  style: qn,
  classes: Dn
}), Wn = {
  name: "BaseTabs",
  extends: nt,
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
  style: jn,
  provide: function() {
    return {
      $pcTabs: this,
      $parentInstance: this
    };
  }
}, Lt = {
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
function Un(e, t, n, o, a, s) {
  return d(), f("div", U({
    class: e.cx("root")
  }, e.ptmi("root")), [Le(e.$slots, "default")], 16);
}
Lt.render = Un;
const Hn = {
  key: 0,
  class: "kx-system-tab-count"
}, Gn = /* @__PURE__ */ $e({
  __name: "SystemTabs",
  props: {
    value: {},
    label: {},
    items: {}
  },
  emits: ["update:value"],
  setup(e) {
    return (t, n) => (d(), we(b(Lt), {
      class: "kx-system-tabs",
      "data-kx-separator": "surface",
      value: e.value,
      "onUpdate:value": n[0] || (n[0] = (o) => t.$emit("update:value", String(o)))
    }, {
      default: Ne(() => [
        L(b(xt), {
          pt: { tabList: { "aria-label": e.label } }
        }, {
          default: Ne(() => [
            (d(!0), f(G, null, ee(e.items, (o) => (d(), we(b(St), U({
              key: o.value,
              value: o.value
            }, { ref_for: !0 }, o.controls ? { "aria-controls": o.controls } : {}), {
              default: Ne(() => [
                J(k(o.label), 1),
                o.count !== void 0 ? (d(), f("b", Hn, k(o.count), 1)) : x("", !0)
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
}), Qn = () => ln(), Q = (e) => e.trim().toLowerCase();
function at(e, t) {
  return e.includes(t) ? e.filter((n) => n !== t) : [...e, t];
}
function Bt() {
  return { offers: [], addons: {}, choices: {}, connections: [], extras: [] };
}
function Yn(e) {
  return {
    ...Bt(),
    offers: e.filter((t) => t.placement === "offer" && t.selected).map((t) => t.id)
  };
}
function Xn(e, t) {
  return { ...e, offers: at(e.offers, t) };
}
function Zn(e, t, n) {
  return {
    ...e,
    addons: { ...e.addons, [t]: at(e.addons[t] || [], Q(n)) }
  };
}
function Jn(e, t, n, o) {
  const a = { ...e.choices[t] || {} };
  return o ? a[n] = Q(o) : delete a[n], { ...e, choices: { ...e.choices, [t]: a } };
}
function eo(e, t) {
  return { ...e, connections: at(e.connections, Q(t)) };
}
function to(e, t) {
  const n = t.trim(), o = e.extras.some((a) => Q(a) === Q(n));
  return {
    ...e,
    extras: o ? e.extras.filter((a) => Q(a) !== Q(n)) : [...e.extras, n]
  };
}
function no(e, t) {
  const n = [...e.extras], o = new Set(n.map(Q));
  for (const a of t) {
    const s = a.trim();
    !s || o.has(Q(s)) || (o.add(Q(s)), n.push(s));
  }
  return { ...e, extras: n };
}
function It(e, t) {
  if (!e.needsModel || t[e.needsModel] === !0) return { available: !0 };
  const n = t[e.needsModel], o = n === void 0 ? "checking" : n === null ? "unchecked" : "missing";
  return { available: !1, capability: e.needsModel, reason: o };
}
function Ot(e, t, n) {
  return (e.addons[t] || []).includes(Q(n));
}
function et(e, t, n) {
  return e.choices[t]?.[n] || null;
}
function ze(e, t) {
  return e.known && e.keys.has(Q(t));
}
function oo(e, t, n) {
  return e.packages.length && e.packages.every((o) => ze(n, o.component)) ? "installed" : t.offers.includes(e.id) ? "selected" : "add";
}
function ao(e, t, n, o) {
  const a = [], s = /* @__PURE__ */ new Set(), i = (r) => {
    const u = Q(r.component);
    !u || s.has(u) || ze(n, r.component) || (s.add(u), a.push(r));
  }, l = (r, u, p) => ({ component: r.component, ...r.title ? { title: r.title } : {}, ...r.parameters?.length ? { parameters: r.parameters } : {}, source: u, profile: p });
  if (n.known) {
    for (const r of e)
      if (r.placement === "included")
        for (const u of r.packages) i(l(u, "included", r.id));
  }
  for (const r of e)
    if (!(r.placement !== "offer" || !t.offers.includes(r.id))) {
      for (const u of r.packages) i(l(u, "offer", r.id));
      for (const u of r.addons)
        Ot(t, r.id, u.component) && It(u, o).available && i(l(u, "addon", r.id));
      for (const u of r.chooseOne) {
        const p = et(t, r.id, u.id), g = u.options.find((v) => Q(v.component) === p);
        g && i(l(g, "choice", r.id));
      }
    }
  for (const r of e)
    if (r.placement === "connection")
      for (const u of r.packages)
        t.connections.includes(Q(u.component)) && i(l(u, "connection", r.id));
  for (const r of t.extras) i({ component: r, source: "extra" });
  return a;
}
function so(e, t) {
  return e.filter((n) => n.placement === "offer" && t.offers.includes(n.id) || n.placement === "connection" && n.packages.some((o) => t.connections.includes(Q(o.component)))).map((n) => n.id);
}
function io(e) {
  return new Set(e.filter((t) => t.placement === "administrator").flatMap((t) => t.packages.map((n) => Q(n.component))));
}
function ro({ hub: e, installed: t, installedCount: n, error: o, selectableCandidates: a, candidateKey: s, candidateById: i, queuedLabel: l, profileParameters: r, loadInstalled: u, apiMessage: p }) {
  const g = O([]), v = O(!1), h = O(0), y = O(0), B = O([]), Z = /* @__PURE__ */ new Map();
  function ae(A) {
    return g.value.some((I) => I.toLowerCase() === s(A));
  }
  function re(A) {
    const I = te(A).trim(), M = I.toLowerCase();
    !I || !i(I) || v.value || (g.value = ae(A) ? g.value.filter((F) => F.toLowerCase() !== M) : [...g.value, I], E());
  }
  function le(A) {
    const I = [...g.value], M = new Set(I.map((F) => F.toLowerCase()));
    for (const F of A) {
      const P = i(F);
      if (!P) continue;
      const D = te(P).trim(), Y = D.toLowerCase();
      !D || M.has(Y) || (M.add(Y), I.push(D));
    }
    g.value = I, E();
  }
  function E() {
    h.value = 0, y.value = 0, B.value = [];
  }
  function R(A, I, M) {
    const F = A.toLowerCase();
    B.value = B.value.map((P) => P.component.toLowerCase() === F ? { ...P, status: I, message: M } : P);
  }
  function V() {
    B.value.length && (B.value = B.value.map((A) => t.value.has(A.component.toLowerCase()) && !Z.has(A.component.toLowerCase()) ? { ...A, status: "installed" } : A), h.value = B.value.filter((A) => A.status === "installed").length);
  }
  async function q() {
    if (v.value || !g.value.length) return;
    v.value = !0, o.value = "";
    try {
      if (await u(), V(), A(), !g.value.length) return;
      (!y.value || !B.value.length) && (h.value = 0, y.value = g.value.length, B.value = g.value.map((P) => ({
        component: P,
        label: l(P),
        status: "pending"
      })));
      const I = [...g.value], M = [];
      let F = !1;
      g.value = [];
      for (const P of I) {
        R(P, "installing");
        try {
          const D = P.toLowerCase();
          let Y = Z.get(D);
          if (!t.value.has(D) || !Y) {
            const ge = r(P), ce = {
              component: P,
              migration_policy: "up",
              ...ge?.length ? { parameters: ge } : {}
            }, H = Date.now() + 15e3;
            for (; !(await e.securityProjectionStatus()).current; ) {
              const fe = H - Date.now();
              if (fe <= 0) throw new Error("Security permissions do not become current after installation.");
              await new Promise((Ce) => setTimeout(Ce, Math.min(250, fe)));
            }
            const ie = await e.planInstall(ce);
            Y = cn(ie.requirements || []);
            const de = dn(ie);
            if (de) throw new Error(de);
            Y.length && Z.set(D, Y), await un(e, ie);
          }
          await $t(e, Y), Z.delete(D);
        } catch (D) {
          const Y = p(D, "Install failed.");
          R(P, "failed", Y), M.push(P);
          continue;
        }
        R(P, "installed"), n.value++, h.value++, window.dispatchEvent(new CustomEvent("kickside:modules-changed")), window.dispatchEvent(new CustomEvent("kickside:nav-changed"));
        try {
          await u(), V();
        } catch {
          F = !0;
        }
      }
      g.value = M, M.length ? o.value = `${M.length} package${M.length === 1 ? "" : "s"} could not be installed. Review the failed item${M.length === 1 ? "" : "s"} below and retry.` : F && (o.value = "Packages were installed, but the installed-module list could not be refreshed. Refresh the page before continuing.");
    } catch (I) {
      o.value = p(I, "Could not refresh installed modules before starting the queue.");
    } finally {
      v.value = !1;
    }
    function A() {
      const I = new Set(a().map(s));
      g.value = g.value.filter((M, F, P) => {
        const D = M.toLowerCase();
        return (I.has(D) || Z.has(D)) && P.findIndex((Y) => Y.toLowerCase() === D) === F;
      });
    }
  }
  return { queue: g, advancing: v, queueCompleted: h, queueTotal: y, queueLedger: B, toggleQueued: re, addQueued: le, isQueued: ae, resetRunProgress: E, setLedgerStatus: R, reconcileLedgerWithInstalled: V, startQueue: q };
}
const lo = [
  { id: "connections", label: "Connect services", terms: ["connection", "integration", "oauth", "provider"] },
  { id: "automation", label: "Build automations", terms: ["automation", "workflow", "sync", "webhook"] },
  { id: "knowledge", label: "Give agents knowledge", terms: ["knowledge", "documents", "search", "memory"] },
  { id: "analysis", label: "Analyze data", terms: ["analysis", "data", "statistics", "reporting"] },
  { id: "crm", label: "Manage customer data", terms: ["crm", "contacts", "customers", "sales"] },
  { id: "agents", label: "Add agent capabilities", terms: ["agents", "tools", "skills", "mcp"] }
], bt = "kickside", co = 60, Pt = 100, uo = 240, bo = 8, fo = 48, po = 80, ho = /* @__PURE__ */ new Set([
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
function K(e) {
  return typeof e == "string" ? e.trim() : "";
}
function Te(e, t) {
  return K(e).slice(0, t);
}
function go(e) {
  return e.slice(0, co).map((t) => ({
    component: te(t).trim(),
    title: Te(se(t), Pt),
    description: Te(t.description, uo),
    keywords: (t.keywords || []).slice(0, bo).map((n) => Te(String(n), fo)).filter(Boolean)
  })).filter((t) => t.component);
}
function vo(e, t, n) {
  const o = /* @__PURE__ */ new Map();
  for (const l of n) {
    const r = Te(se(l), Pt);
    if (r)
      for (const u of be(l)) o.has(u) || o.set(u, r);
  }
  const a = /* @__PURE__ */ new Map(), s = (l, r, u) => {
    const p = K(l), g = p.toLowerCase();
    if (!p) return;
    const v = o.get(g), h = Te(r, 48), y = a.get(g);
    a.set(g, {
      component: p,
      ...v && v.toLowerCase() !== g || y?.title ? { title: v || y?.title } : {},
      ...h || y?.version ? { version: h || y?.version } : {},
      relationship: u === "root" || y?.relationship === "root" ? "root" : "transitive"
    });
  }, i = /* @__PURE__ */ new Set();
  for (const l of e) {
    if (l.installed === !1) {
      for (const r of be(l)) i.add(r);
      continue;
    }
    s(l.component, l.version, l.is_root === !1 ? "transitive" : "root");
  }
  for (const l of t) {
    const r = be({ module: l.name, name: l.name });
    if (l.installed === !1 || r.some((p) => i.has(p))) continue;
    const u = l.used_by_count ?? l.used_by?.length ?? 0;
    l.is_root !== !0 && l.transitive === !0 && u === 0 || s(
      l.name,
      l.version,
      l.is_root === !0 || l.transitive === !1 ? "root" : "transitive"
    );
  }
  return Array.from(a.values()).sort((l, r) => +(l.relationship === "transitive") - +(r.relationship === "transitive") || X(l.component, r.component)).slice(0, po);
}
function X(e, t) {
  const n = e.trim().toLowerCase(), o = t.trim().toLowerCase();
  return n < o ? -1 : n > o ? 1 : 0;
}
function xe(e) {
  const t = K(e.org);
  if (t) return t;
  if (typeof e.organization == "string") return e.organization.trim();
  if (e.organization && typeof e.organization == "object") {
    const o = e.organization;
    return K(o.slug) || K(o.name);
  }
  const n = te(e);
  return n.includes("/") ? n.split("/")[0] : "";
}
function ft(e, t) {
  const n = /* @__PURE__ */ new Set();
  for (const a of e.toLowerCase().match(/[a-z0-9][a-z0-9_-]{2,}/g) || [])
    ho.has(a) || n.add(a);
  const o = new Set(Array.from(t, (a) => String(a)));
  for (const a of lo)
    if (o.has(a.id))
      for (const s of a.terms) n.add(s);
  return Array.from(n);
}
function mo(e) {
  return {
    component: te(e).toLowerCase(),
    title: se(e).toLowerCase(),
    description: K(e.description).toLowerCase(),
    keywords: new Set((e.keywords || []).map((t) => String(t).trim().toLowerCase()).filter(Boolean))
  };
}
function yo(e, t) {
  if (t.length === 0) return 1;
  const n = mo(e);
  let o = 0;
  for (const a of t)
    n.keywords.has(a) && (o += 40), n.component.split(/[^a-z0-9]+/).includes(a) ? o += 28 : n.component.includes(a) && (o += 12), n.title.split(/[^a-z0-9]+/).includes(a) ? o += 24 : n.title.includes(a) && (o += 10), n.description.includes(a) && (o += 5);
  return o;
}
function wo(e, t = []) {
  const n = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set();
  for (const a of e) {
    const s = be(a);
    if (a.installed === !1) {
      for (const i of s) o.add(i);
      continue;
    }
    for (const i of s) n.add(i);
  }
  for (const a of t) {
    if (a.installed === !1) continue;
    const s = be({ module: a.name, name: a.name });
    if (!s.some((i) => o.has(i)))
      for (const i of s) n.add(i);
  }
  return n;
}
function ko(e, t) {
  const n = /* @__PURE__ */ new Map(), o = e.slice().sort((a, s) => {
    const i = be(a)[0] || "", l = be(s)[0] || "";
    return X(i, l) || Number(ke(s)) - Number(ke(a)) || X(xe(a), xe(s)) || X(se(a), se(s)) || X(K(a.description), K(s.description)) || X((a.keywords || []).map(String).sort(X).join("\0"), (s.keywords || []).map(String).sort(X).join("\0")) || Me(s.total_downloads) - Me(a.total_downloads) || X(K(a.type), K(s.type)) || X(K(a.latest_version), K(s.latest_version)) || X(K(a.id), K(s.id));
  });
  for (const a of o) {
    if (!Ct(a) || bn(a)) continue;
    const s = be(a), i = s[0];
    !i || s.some((l) => t.has(l)) || n.has(i) || n.set(i, a);
  }
  return Array.from(n.values());
}
function pt(e, t, n = 5) {
  if (!Array.isArray(e)) return [];
  const o = /* @__PURE__ */ new Map();
  for (const i of t) {
    const l = String(i || "").trim();
    l && !o.has(l.toLowerCase()) && o.set(l.toLowerCase(), l);
  }
  const a = [], s = /* @__PURE__ */ new Set();
  for (const i of e) {
    if (typeof i != "string") continue;
    const l = i.trim().toLowerCase(), r = o.get(l);
    if (!(!r || s.has(l)) && (s.add(l), a.push(r), a.length >= n))
      break;
  }
  return a;
}
function $o(e, t = 3) {
  const n = [], o = /* @__PURE__ */ new Set();
  for (const a of e)
    for (const s of a.modules) {
      const i = te(s).trim(), l = i.toLowerCase();
      if (!(!i || o.has(l)) && (o.add(l), n.push(i), n.length >= t))
        return n;
    }
  return n;
}
function Ge(e, t) {
  return e.map((n) => ({ module: n, score: yo(n, t) })).filter((n) => t.length === 0 || n.score > 0).sort((n, o) => o.score - n.score || Me(o.module.total_downloads) - Me(n.module.total_downloads) || X(se(n.module), se(o.module)) || X(te(n.module), te(o.module))).map((n) => n.module);
}
function Me(e) {
  const t = Number(e);
  return Number.isFinite(t) ? t : 0;
}
function Qe(e, t, n) {
  const o = e.filter((u) => !ke(u)), a = Ge(
    o.filter((u) => xe(u).toLowerCase() === bt),
    t
  ), s = [];
  a.length && s.push({ id: "official", title: "Recommended by KickSide", modules: a, private: !1 });
  const i = /* @__PURE__ */ new Map(), l = n.slice().sort((u, p) => X(K(u.name), K(p.name)) || X(K(u.display_name), K(p.display_name)));
  for (const u of l) {
    const p = K(u.name).toLowerCase();
    p && !i.has(p) && i.set(p, u);
  }
  for (const [u, p] of Array.from(i.entries()).sort(([g], [v]) => X(g, v))) {
    const g = Ge(
      e.filter((v) => ke(v) && xe(v).toLowerCase() === u),
      t
    );
    g.length && s.push({
      id: `private:${u}`,
      title: `Private modules from ${K(p.display_name) || K(p.name)}`,
      modules: g,
      private: !0
    });
  }
  const r = Ge(
    o.filter((u) => xe(u).toLowerCase() !== bt),
    t
  );
  return r.length && s.push({ id: "community", title: "Other available modules", modules: r, private: !1 }), s;
}
const Et = "kickside.hub:onboarding_profile", Co = /^[a-z0-9][a-z0-9._-]*\/[a-z0-9][a-z0-9._-]*$/i, Nt = /^[a-z0-9][a-z0-9._-]*$/i, So = /* @__PURE__ */ new Set(["offer", "included", "connection", "administrator"]);
function he(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function W(e, t) {
  return typeof e == "string" ? e.trim().slice(0, t) : "";
}
function pe(e, t) {
  const n = e.trim().toLowerCase(), o = t.trim().toLowerCase();
  return n < o ? -1 : n > o ? 1 : 0;
}
function Ao(e) {
  const t = he(e);
  return { ...he(t.data), ...t };
}
function To(e) {
  if (typeof e == "boolean") return e;
  if (typeof e == "number") return Number.isFinite(e) ? e : null;
  if (Array.isArray(e)) return e;
  if (e && typeof e == "object") return he(e);
  const t = W(e, 500);
  return t || null;
}
function xo(e) {
  if (!Array.isArray(e)) return [];
  const t = [], n = /* @__PURE__ */ new Set();
  for (const o of e) {
    const a = he(o), s = W(a.name, 200), i = To(a.value);
    !s || i === null || n.has(s) || (n.add(s), t.push({ name: s, value: i }));
  }
  return t;
}
function Lo(e) {
  const t = typeof e == "string" ? { component: e } : he(e), n = W(t.component, 200);
  if (!Co.test(n)) return null;
  const o = W(t.title, 100), a = W(t.description, 200), s = W(t.needs_model, 40), i = xo(t.parameters);
  return {
    component: n,
    ...o ? { title: o } : {},
    ...a ? { description: a } : {},
    ...i.length ? { parameters: i } : {},
    ...Nt.test(s) ? { needsModel: s } : {}
  };
}
function tt(e, t) {
  if (!Array.isArray(e)) return [];
  const n = [];
  for (const o of e) {
    const a = Lo(o), s = a?.component.toLowerCase();
    !a || !s || t.has(s) || (t.add(s), n.push(a));
  }
  return n;
}
function _t(e) {
  return e.map(({ needsModel: t, ...n }) => n);
}
function Bo(e, t) {
  if (!Array.isArray(e)) return [];
  const n = [], o = /* @__PURE__ */ new Set();
  for (const a of e) {
    const s = he(a), i = W(s.id, 80), l = W(s.title, 100);
    if (!Nt.test(i) || !l || o.has(i)) continue;
    const r = _t(tt(s.options, t));
    r.length < 2 || (o.add(i), n.push({ id: i, title: l, description: W(s.description, 200), options: r }));
  }
  return n;
}
function Io(e) {
  if (W(e.within, 80)) return "within";
  const t = W(e.placement, 40);
  return So.has(t) ? t : "offer";
}
function ht(e) {
  return [...e.packages, ...e.addons, ...e.chooseOne.flatMap((n) => n.options)].map((n) => `${n.component}\0${n.title || ""}\0${JSON.stringify(n.parameters || [])}`).join("");
}
function Oo(e) {
  if (!Array.isArray(e)) return [];
  const t = [];
  for (const o of e) {
    const a = Ao(o), s = he(a.meta);
    if (s.type !== Et || s.private === !0 || a.enabled === !1) continue;
    const i = W(a.profile, 80) || W(a.key, 80) || W(a.id, 160), l = W(a.title, 100);
    if (!i || !l) continue;
    const r = Io(a), u = /* @__PURE__ */ new Set(), p = _t(tt(a.packages, u)), g = r === "offer", v = W(a.within, 80);
    t.push({
      id: i,
      title: l,
      description: W(a.description, 280),
      icon: W(a.icon, 100) || "tabler:packages",
      order: Number.isFinite(Number(a.order)) ? Number(a.order) : 500,
      placement: r,
      ...v ? { within: v } : {},
      group: W(a.group, 80) || l,
      needsAccount: a.needs_account === !0,
      selected: g && a.selected === !0,
      publicOnly: a.public_only === !0,
      packages: p,
      addons: g ? tt(a.addons, u) : [],
      chooseOne: g ? Bo(a.choose_one, u) : []
    });
  }
  t.sort((o, a) => pe(o.id, a.id) || o.order - a.order || pe(o.title, a.title) || pe(o.description, a.description) || pe(o.placement, a.placement) || Number(a.selected) - Number(o.selected) || pe(ht(o), ht(a)));
  const n = /* @__PURE__ */ new Map();
  for (const o of t) {
    const a = o.id.toLowerCase();
    n.has(a) || n.set(a, o);
  }
  return Array.from(n.values()).sort((o, a) => o.order - a.order || pe(o.title, a.title) || pe(o.id, a.id));
}
function gt(e) {
  return [...e.packages, ...e.addons, ...e.chooseOne.flatMap((t) => t.options)];
}
const vt = 100;
function Po({ hub: e, prompt: t, browseQuery: n }) {
  const o = O(!0), a = O(""), s = O(""), i = O(!1), l = O(""), r = O(!1), u = O([]), p = O([]), g = O(/* @__PURE__ */ new Set()), v = O([]), h = O([]), y = O([]), B = O(0);
  let Z = Promise.resolve();
  const ae = C(() => ft(t.value, /* @__PURE__ */ new Set())), re = C(() => ft(n.value, /* @__PURE__ */ new Set())), le = C(() => io(u.value)), E = C(() => {
    const m = /* @__PURE__ */ new Map();
    for (const $ of u.value)
      if ($.placement !== "administrator")
        for (const S of gt($)) {
          const T = S.component.toLowerCase();
          m.set(T, m.get(T) || !1 || $.publicOnly);
        }
    return m;
  }), R = C(() => ko(p.value, g.value).filter((m) => !le.value.has(H(m)))), V = C(() => new Set(R.value.map(H))), q = C(() => new Set(p.value.filter((m) => m.visibility === "public" && !ke(m) && Ct(m) && (!m.status || m.status === "published") && !!m.latest_version).map(H))), A = C(() => p.value.filter((m) => {
    const $ = H(m);
    return le.value.has($) ? !1 : E.value.has($) ? !E.value.get($) || q.value.has($) : V.value.has($);
  })), I = C(() => new Set(A.value.map(H))), M = C(() => Qe(R.value, [], y.value)), F = C(() => Qe(R.value, ae.value, y.value)), P = C(() => Qe(R.value, re.value, y.value)), D = C(() => P.value.reduce((m, $) => m + $.modules.length, 0)), Y = C(() => vo(
    v.value,
    h.value,
    p.value
  )), ge = C(() => ({ known: r.value, keys: g.value }));
  function ce(m, $) {
    const S = m?.response?.data;
    return typeof S?.error == "string" && S.error ? S.error : m instanceof Error && m.message ? m.message : $;
  }
  function H(m) {
    return te(m).toLowerCase();
  }
  function ie(m) {
    const $ = m.toLowerCase();
    return A.value.find((S) => H(S) === $) || null;
  }
  function de(m) {
    const $ = m.toLowerCase();
    for (const S of u.value) {
      const T = gt(S).find((j) => j.component.toLowerCase() === $);
      if (T?.title) return T.title;
    }
    return "";
  }
  function fe(m) {
    const $ = de(m);
    if ($) return $;
    const S = ie(m);
    return S ? se(S) : m.split("/").pop() || m;
  }
  function Ce(m) {
    const $ = m.toLowerCase();
    return r.value && g.value.has($) ? "available" : i.value ? I.value.has($) ? "available" : "unavailable" : "checking";
  }
  function ve(m) {
    const $ = new Map(p.value.map((S) => [H(S), S]));
    for (const S of m) {
      const T = H(S);
      T && !$.has(T) && $.set(T, S);
    }
    p.value = Array.from($.values());
  }
  async function me() {
    const m = await e.listDependencies({ includeEntries: !1, includeMigrations: !1 });
    v.value = m.dependencies || [], h.value = m.modules || [], g.value = wo(
      m.dependencies || [],
      m.modules || []
    ), r.value = !0;
  }
  async function Se() {
    const m = [];
    for (let $ = 0; ; $ += vt) {
      const { data: S } = await Xe.get("/api/v1/keeper/registry/entries", {
        params: { kind: "registry.entry", "meta.type": Et, limit: vt, offset: $ }
      });
      for (const T of Array.isArray(S?.entries) ? S.entries : []) {
        const j = T && typeof T == "object" ? T.id : void 0;
        typeof j == "string" && j && m.push(j);
      }
      if (S?.has_more !== !0) return m;
    }
  }
  async function Fe() {
    try {
      const m = await Se(), $ = [], S = await Promise.all(m.map(async (T) => {
        try {
          const { data: j } = await Xe.get("/api/v1/keeper/registry/entry", { params: { id: T } });
          if (j?.entry) return j.entry;
        } catch {
        }
        return $.push(T), null;
      }));
      u.value = Oo(S.filter(Boolean)), $.length ? a.value = `Some setup offers could not be read: ${$.sort().join(", ")}.` : a.value = u.value.length ? "" : "No setup offers are declared. You can still browse the catalog.";
    } catch (m) {
      u.value = [], a.value = ce(m, "Setup offers could not be loaded. You can still browse the catalog.");
    }
  }
  async function Ke(m) {
    y.value = m.authenticated && m.expired !== !0 ? m.orgs || [] : [];
    const $ = await Promise.all(y.value.map((S) => String(S.name || "").trim()).filter(Boolean).map((S) => e.fetchAllByKeyword(S).catch(() => [])));
    for (const S of $) ve(S);
  }
  async function Ae() {
    const m = new Set(p.value.map(H)), $ = [];
    for (const [T, j] of E.value)
      (j ? !q.value.has(T) : !m.has(T)) && $.push([T, j]);
    const S = await Promise.all($.map(([T, j]) => {
      const qe = T.split("/").pop() || T;
      return e.browseModules({ query: qe, pageSize: 100, ...j ? { visibility: "public" } : {} }).then((De) => (De.items || []).filter((je) => H(je) === T)).catch(() => []);
    }));
    for (const T of S) ve(T);
  }
  async function ne(m, $) {
    ve(await m), await Ke(await $), await Ae();
  }
  async function Ve() {
    o.value = !0, i.value = !1, l.value = "", p.value = [];
    const m = e.fetchAllByKeyword(["kickside", "kickside-plugin"]), $ = e.authStatus().catch(() => ({ success: !0, authenticated: !1 })), S = me().catch((j) => {
      l.value = ce(j, "Installed modules could not be read.");
    }), T = Fe().finally(() => {
      o.value = !1;
    });
    Z = Promise.all([T, S]).then(() => ne(m, $)).catch((j) => {
      l.value = ce(j, "The Hub catalog could not be read.");
    }).finally(() => {
      i.value = !0;
    }), await T;
  }
  function Be() {
    return Z;
  }
  return {
    profilesLoading: o,
    profileError: a,
    error: s,
    catalogReady: i,
    catalogError: l,
    installedKnown: r,
    profiles: u,
    candidates: p,
    installed: g,
    installedState: ge,
    installedDependencies: v,
    installedModules: h,
    organizations: y,
    installedCount: B,
    tokens: ae,
    browseTokens: re,
    available: R,
    selectableCandidates: A,
    catalogGroups: M,
    matchingGroups: F,
    browseGroups: P,
    browseResultCount: D,
    workspaceComponents: Y,
    apiMessage: ce,
    candidateKey: H,
    candidateById: ie,
    queuedLabel: fe,
    availability: Ce,
    mergeCandidates: ve,
    loadInstalled: me,
    load: Ve,
    whenCatalogReady: Be
  };
}
function Eo({ hub: e, emit: t, prompt: n, tokens: o, catalogGroups: a, matchingGroups: s, workspaceComponents: i, mergeCandidates: l, addQueued: r, apiMessage: u, error: p }) {
  const g = O(!1), v = O(null);
  let h = null;
  async function y() {
    if (g.value) return;
    const E = o.value.slice(0, 6);
    if (E.length) {
      g.value = !0, p.value = "";
      try {
        const R = await Promise.all(E.map((A) => e.browseModules({ query: A, pageSize: 100 }).then((I) => I.items || []).catch(() => [])));
        for (const A of R) l(A);
        const V = a.value.flatMap((A) => A.modules), q = await ae(V);
        if (q.status !== "success") {
          v.value = {
            tone: "warning",
            message: q.message || "AI recommendations are unavailable. You can match the live catalog or browse packages."
          };
          return;
        }
        if (!q.ids.length) {
          v.value = { tone: "info", message: "AI did not find a suitable package in the live catalog." };
          return;
        }
        r(q.ids), v.value = {
          tone: "success",
          message: `${q.ids.length} package${q.ids.length === 1 ? "" : "s"} added to your selection. Review the list, then install when ready.`
        };
      } catch (R) {
        v.value = { tone: "warning", message: u(R, "AI recommendations are unavailable.") };
      } finally {
        g.value = !1;
      }
    }
  }
  function B() {
    return n.value.trim();
  }
  function Z(E, R) {
    if (Array.isArray(E)) return { status: "success", ids: pt(E, R) };
    if (!E || typeof E != "object") return { status: "error", ids: [], message: "The recommendation service returned an invalid response." };
    const V = E;
    if (V.success === !0) return { status: "success", ids: pt(V.component_ids, R) };
    const q = typeof V.error == "string" && V.error.trim() ? V.error.trim() : "AI recommendations are unavailable.";
    return { status: V.code === "MODEL_UNAVAILABLE" ? "unavailable" : "error", ids: [], message: q };
  }
  async function ae(E) {
    const R = go(E), V = R.map((A) => A.component);
    if (!V.length) return { status: "error", ids: [], message: "No installable catalog packages are available." };
    h && h.abort();
    const q = new AbortController();
    return h = q, new Promise((A) => {
      let I = !1, M = !1;
      const F = (D) => {
        I || (I = !0, clearTimeout(P), h === q && (h = null), A(Z(D, V)));
      }, P = setTimeout(() => {
        q.abort(), F({ success: !1, code: "TIMEOUT", error: "AI recommendations timed out." });
      }, 8e3);
      t("instrumentRecommendations", {
        need: B(),
        candidate_ids: [...V],
        candidates: R,
        workspace_context: { configured_components: i.value },
        signal: q.signal,
        accept: () => {
          I || (M = !0);
        },
        respond: F
      }), M || F({ success: !1, code: "MODEL_UNAVAILABLE", error: "No configured AI model is available for this onboarding session." });
    });
  }
  function re() {
    const E = $o(s.value);
    if (!E.length) {
      v.value = { tone: "info", message: "No catalog packages matched. Try another description or browse packages." };
      return;
    }
    r(E), v.value = {
      tone: "info",
      message: `${E.length} package${E.length === 1 ? "" : "s"} matched from catalog metadata and added to your selection.`
    };
  }
  function le() {
    h?.abort(), h = null;
  }
  return { searching: g, recommendationNotice: v, recommend: y, matchCatalog: re, abort: le };
}
const No = 8e3;
function _o(e) {
  const t = O({});
  let n = null;
  function o(i, l) {
    const r = l && typeof l == "object" && !Array.isArray(l) ? l : {};
    t.value = Object.fromEntries(i.map((u) => {
      const p = Object.hasOwn(r, u) ? r[u] : null;
      return [u, typeof p == "boolean" ? p : null];
    }));
  }
  function a(i) {
    const l = Array.from(new Set(i.filter(Boolean)));
    if (!l.length) return;
    n?.abort();
    const r = new AbortController();
    n = r;
    let u = !1, p = !1;
    const g = (h) => {
      u || r.signal.aborted || n !== r || (u = !0, clearTimeout(v), o(l, h));
    }, v = setTimeout(() => {
      g({}), r.abort();
    }, No);
    r.signal.addEventListener("abort", () => clearTimeout(v), { once: !0 }), e("instrumentModelCapabilities", {
      capabilities: [...l],
      signal: r.signal,
      accept: () => {
        u || (p = !0);
      },
      respond: g
    }), p || g({});
  }
  function s() {
    n?.abort(), n = null;
  }
  return { capabilities: t, request: a, abort: s };
}
function Mo(e, t) {
  const n = O([]), o = O(!1), a = O(""), s = C(() => n.value.flatMap((r) => r.descriptor ? [r.descriptor] : []));
  async function i() {
    try {
      n.value = (await e.installedRequiredSetups()).filter((r) => !r.ready);
    } catch (r) {
      a.value = t(r, "The required setup status could not be read. Try again.");
    }
  }
  async function l() {
    if (!(o.value || !s.value.length)) {
      o.value = !0, a.value = "";
      try {
        await $t(e, s.value);
      } catch (r) {
        a.value = `${t(r, "Required setup did not finish.")} Run the setup again, or continue and finish it later in Settings, Modules.`;
      }
      await i(), o.value = !1;
    }
  }
  return { pending: n, finishing: o, setupError: a, runnable: s, refreshSetups: i, finishSetups: l };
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
}, Ko = Re.extend({
  name: "toggleswitch",
  style: Ro,
  classes: Fo,
  inlineStyles: zo
}), Vo = {
  name: "BaseToggleSwitch",
  extends: fn,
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
}, Mt = {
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
      return ot({
        checked: this.checked,
        disabled: this.disabled,
        invalid: this.$invalid
      });
    }
  }
}, qo = ["data-p-checked", "data-p-disabled", "data-p"], Do = ["id", "checked", "tabindex", "disabled", "readonly", "aria-checked", "aria-labelledby", "aria-label", "aria-invalid"], jo = ["data-p"], Wo = ["data-p"];
function Uo(e, t, n, o, a, s) {
  return d(), f("div", U({
    class: e.cx("root"),
    style: e.sx("root")
  }, s.getPTOptions("root"), {
    "data-p-checked": s.checked,
    "data-p-disabled": e.disabled,
    "data-p": s.dataP
  }), [c("input", U({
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
  }, s.getPTOptions("input")), null, 16, Do), c("div", U({
    class: e.cx("slider")
  }, s.getPTOptions("slider"), {
    "data-p": s.dataP
  }), [c("div", U({
    class: e.cx("handle")
  }, s.getPTOptions("handle"), {
    "data-p": s.dataP
  }), [Le(e.$slots, "handle", {
    checked: s.checked
  })], 16, Wo)], 16, jo)], 16, qo);
}
Mt.render = Uo;
const Ho = ["aria-pressed", "aria-controls", "disabled"], Go = { class: "obm-offer-icon" }, Qo = { class: "obm-offer-copy" }, Yo = { class: "obm-offer-title" }, Xo = { class: "obm-offer-promise" }, Zo = {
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
}, ua = { class: "obm-choice-options" }, ba = ["name", "value", "checked", "disabled", "onChange"], fa = { key: 0 }, pa = { class: "obm-choice-option is-later" }, ha = ["name", "checked", "disabled", "onChange"], ga = /* @__PURE__ */ $e({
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
    const n = e, o = t, a = C(() => oo(n.profile, n.selection, n.installed)), s = C(() => n.selection.offers.includes(n.profile.id)), i = C(() => n.profile.addons.length > 0 || n.profile.chooseOne.length > 0), l = C(() => ({ selected: "Selected", installed: "Installed", add: "Add" })[a.value]), r = C(() => ({
      selected: "tabler:circle-check-filled",
      installed: "tabler:circle-check",
      add: "tabler:circle-plus"
    })[a.value]), u = C(() => [
      ...n.profile.addons.map((v) => v.title || v.component),
      ...n.profile.chooseOne.map((v) => v.title)
    ].join(" · ")), p = C(() => `obm-offer-${n.profile.id}`);
    function g(v) {
      const h = It(v, n.capabilities);
      return h.available ? "" : h.reason === "checking" ? `Checking for a ${h.capability} model` : h.reason === "unchecked" ? `Could not check for a ${h.capability} model` : `Needs a ${h.capability} model`;
    }
    return (v, h) => (d(), f("li", {
      class: oe(["obm-offer", [`is-${a.value}`, { "is-open": s.value }]])
    }, [
      c("button", {
        type: "button",
        class: "obm-offer-head",
        "aria-pressed": s.value,
        "aria-controls": i.value && s.value ? p.value : void 0,
        disabled: e.disabled,
        onClick: h[0] || (h[0] = (y) => o("toggle"))
      }, [
        c("span", Go, [
          L(b(_), {
            icon: e.profile.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ]),
        c("span", Qo, [
          c("span", Yo, k(e.profile.title), 1),
          c("span", Xo, k(e.profile.description), 1),
          i.value && !s.value ? (d(), f("span", Zo, "Optional: " + k(u.value), 1)) : x("", !0)
        ]),
        c("span", Jo, [
          L(b(_), {
            icon: r.value,
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          J(" " + k(l.value), 1)
        ])
      ], 8, Ho),
      i.value && s.value ? (d(), f("div", {
        key: 0,
        id: p.value,
        class: "obm-offer-body"
      }, [
        e.profile.addons.length ? (d(), f("ul", {
          key: 0,
          class: "obm-addons",
          "aria-label": `${e.profile.title} add-ons`
        }, [
          (d(!0), f(G, null, ee(e.profile.addons, (y) => (d(), f("li", {
            key: y.component,
            class: "obm-addon"
          }, [
            b(ze)(e.installed, y.component) ? (d(), f(G, { key: 0 }, [
              c("span", na, [
                c("span", oa, k(y.title || y.component), 1),
                y.description ? (d(), f("span", aa, k(y.description), 1)) : x("", !0)
              ]),
              h[1] || (h[1] = c("span", { class: "obm-tag is-installed kx-tag-sm" }, "Installed", -1))
            ], 64)) : (d(), f(G, { key: 1 }, [
              c("label", {
                class: "obm-addon-copy",
                for: `${p.value}-${y.component}`
              }, [
                c("span", ia, k(y.title || y.component), 1),
                y.description ? (d(), f("span", ra, k(y.description), 1)) : x("", !0),
                g(y) ? (d(), f("span", {
                  key: 1,
                  id: `${p.value}-${y.component}-gate`,
                  class: "obm-tag is-gated kx-tag-sm"
                }, [
                  L(b(_), {
                    icon: "tabler:eye-off",
                    "aria-hidden": "true"
                  }),
                  J(" " + k(g(y)), 1)
                ], 8, la)) : x("", !0)
              ], 8, sa),
              L(b(Mt), {
                "input-id": `${p.value}-${y.component}`,
                "model-value": b(Ot)(e.selection, e.profile.id, y.component) && !g(y),
                disabled: e.disabled || !!g(y),
                "aria-describedby": g(y) ? `${p.value}-${y.component}-gate` : void 0,
                "onUpdate:modelValue": (B) => o("addon", y.component)
              }, null, 8, ["input-id", "model-value", "disabled", "aria-describedby", "onUpdate:modelValue"])
            ], 64))
          ]))), 128))
        ], 8, ta)) : x("", !0),
        (d(!0), f(G, null, ee(e.profile.chooseOne, (y) => (d(), f("fieldset", {
          key: y.id,
          class: "obm-choice"
        }, [
          c("legend", null, [
            c("span", ca, k(y.title), 1),
            y.description ? (d(), f("span", da, k(y.description), 1)) : x("", !0)
          ]),
          c("div", ua, [
            (d(!0), f(G, null, ee(y.options, (B) => (d(), f("label", {
              key: B.component,
              class: "obm-choice-option"
            }, [
              c("input", {
                type: "radio",
                name: `${p.value}-${y.id}`,
                value: B.component.toLowerCase(),
                checked: b(et)(e.selection, e.profile.id, y.id) === B.component.toLowerCase(),
                disabled: e.disabled,
                onChange: (Z) => o("choose", y.id, B.component)
              }, null, 40, ba),
              c("span", null, [
                J(k(B.title || B.component) + " ", 1),
                B.description ? (d(), f("small", fa, k(B.description), 1)) : x("", !0)
              ])
            ]))), 128)),
            c("label", pa, [
              c("input", {
                type: "radio",
                name: `${p.value}-${y.id}`,
                value: "",
                checked: !b(et)(e.selection, e.profile.id, y.id),
                disabled: e.disabled,
                onChange: (B) => o("choose", y.id, null)
              }, null, 40, ha),
              h[2] || (h[2] = c("span", null, "Choose later", -1))
            ])
          ])
        ]))), 128))
      ], 8, ea)) : x("", !0)
    ], 2));
  }
}), va = { class: "obm-connections" }, ma = { class: "obm-panel-intro" }, ya = ["aria-labelledby"], wa = ["id"], ka = { class: "obm-apps" }, $a = { class: "obm-app-copy" }, Ca = { class: "obm-app-title" }, Sa = {
  key: 0,
  class: "obm-app-desc"
}, Aa = {
  key: 0,
  class: "obm-tag is-installed kx-tag-sm"
}, Ta = {
  key: 0,
  class: "obm-tag is-account kx-tag-sm"
}, xa = ["aria-pressed", "aria-label", "disabled", "onClick"], La = /* @__PURE__ */ $e({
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
      const i = [];
      for (const l of n.profiles) {
        const r = i.find((u) => u.title === l.group);
        r ? (r.apps.push(...l.packages), r.needsAccount ||= l.needsAccount) : i.push({ title: l.group, icon: l.icon, needsAccount: l.needsAccount, apps: [...l.packages] });
      }
      return i;
    });
    function s(i) {
      return n.selection.connections.includes(i.toLowerCase());
    }
    return (i, l) => (d(), f("div", va, [
      c("p", ma, [
        L(b(_), {
          icon: "tabler:plug",
          "aria-hidden": "true"
        }),
        l[0] || (l[0] = c("span", null, "Each app needs its own account. You connect it after you are in, from System → Modules. Pick any you want installed now.", -1))
      ]),
      (d(!0), f(G, null, ee(a.value, (r, u) => (d(), f("section", {
        key: r.title,
        class: "obm-connection-group",
        "aria-labelledby": `obm-group-${u}`
      }, [
        c("h3", {
          id: `obm-group-${u}`
        }, [
          L(b(_), {
            icon: r.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          J(" " + k(r.title), 1)
        ], 8, wa),
        c("ul", ka, [
          (d(!0), f(G, null, ee(r.apps, (p) => (d(), f("li", {
            key: p.component,
            class: "obm-app"
          }, [
            c("span", $a, [
              c("span", Ca, k(p.title || p.component), 1),
              p.description ? (d(), f("span", Sa, k(p.description), 1)) : x("", !0)
            ]),
            b(ze)(e.installed, p.component) ? (d(), f("span", Aa, "Installed")) : (d(), f(G, { key: 1 }, [
              r.needsAccount ? (d(), f("span", Ta, "Needs an account")) : x("", !0),
              c("button", {
                type: "button",
                class: oe(["obm-app-add kx-btn sm", s(p.component) ? "kx-btn-soft" : "kx-btn-ghost"]),
                "aria-pressed": s(p.component),
                "aria-label": `${s(p.component) ? "Remove" : "Add"} ${p.title || p.component}`,
                disabled: e.disabled,
                onClick: (g) => o("toggle", p.component)
              }, [
                L(b(_), {
                  icon: s(p.component) ? "tabler:check" : "tabler:plus",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                J(" " + k(s(p.component) ? "Added" : "Add"), 1)
              ], 10, xa)
            ], 64))
          ]))), 128))
        ])
      ], 8, ya))), 128))
    ]));
  }
}), Ba = { class: "obm-browse" }, Ia = ["aria-busy"], Oa = { class: "obm-search" }, Pa = ["disabled"], Ea = ["disabled"], Na = { class: "obm-browse-search" }, _a = { class: "obm-browse-count" }, Ma = {
  key: 0,
  class: "obm-empty"
}, Ra = {
  key: 1,
  class: "obm-groups"
}, za = { class: "obm-group-head" }, Fa = { class: "obm-package-list" }, Ka = { class: "obm-package-icon" }, Va = { class: "obm-package-body" }, qa = { class: "obm-package-title" }, Da = {
  key: 0,
  class: "obm-private"
}, ja = ["aria-pressed", "aria-label", "disabled", "title", "onClick"], Wa = {
  key: 2,
  class: "obm-empty"
}, Ua = { key: 0 }, Ha = /* @__PURE__ */ $e({
  __name: "OnboardBrowse",
  props: /* @__PURE__ */ dt({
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
  emits: /* @__PURE__ */ dt(["recommend", "matchCatalog", "toggle"], ["update:prompt", "update:query"]),
  setup(e, { emit: t }) {
    const n = lt(e, "prompt"), o = lt(e, "query"), a = t;
    return (s, i) => (d(), f("div", Ba, [
      c("div", {
        class: "obm-prompt",
        "aria-busy": e.searching
      }, [
        i[6] || (i[6] = c("label", { for: "obm-need" }, "Recommend packages", -1)),
        c("div", Oa, [
          L(b(_), {
            icon: "tabler:sparkles",
            "aria-hidden": "true"
          }),
          ue(c("input", {
            id: "obm-need",
            "onUpdate:modelValue": i[0] || (i[0] = (l) => n.value = l),
            placeholder: "Describe what this workspace should do",
            onKeydown: i[1] || (i[1] = Xt(Zt((l) => a("recommend"), ["prevent"]), ["enter"]))
          }, null, 544), [
            [ct, n.value]
          ]),
          c("button", {
            type: "button",
            class: "kx-btn kx-btn-primary sm",
            disabled: e.searching || !e.canRecommend || e.disabled,
            onClick: i[2] || (i[2] = (l) => a("recommend"))
          }, [
            L(b(_), {
              icon: e.searching ? "tabler:loader-2" : "tabler:sparkles",
              class: oe({ spin: e.searching }),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"]),
            J(" " + k(e.searching ? "Finding packages…" : "Recommend"), 1)
          ], 8, Pa)
        ]),
        i[7] || (i[7] = c("span", null, "AI picks only from installable packages and adds them to your setup.", -1)),
        e.notice ? (d(), f("div", {
          key: 0,
          class: oe(["obm-recommendation-result", `is-${e.notice.tone}`]),
          role: "status"
        }, [
          c("span", null, k(e.notice.message), 1),
          e.notice.tone === "warning" ? (d(), f("button", {
            key: 0,
            type: "button",
            disabled: e.disabled,
            onClick: i[3] || (i[3] = (l) => a("matchCatalog"))
          }, "Match catalog instead", 8, Ea)) : x("", !0)
        ], 2)) : x("", !0)
      ], 8, Ia),
      c("div", Na, [
        L(b(_), {
          icon: "tabler:search",
          "aria-hidden": "true"
        }),
        ue(c("input", {
          "onUpdate:modelValue": i[4] || (i[4] = (l) => o.value = l),
          type: "search",
          placeholder: "Search packages",
          "aria-label": "Search available packages"
        }, null, 512), [
          [ct, o.value]
        ]),
        c("span", _a, k(e.ready ? `${e.resultCount} available` : "Loading"), 1),
        o.value ? (d(), f("button", {
          key: 0,
          type: "button",
          "aria-label": "Clear package search",
          onClick: i[5] || (i[5] = (l) => o.value = "")
        }, [
          L(b(_), {
            icon: "tabler:x",
            "aria-hidden": "true"
          })
        ])) : x("", !0)
      ]),
      e.ready ? e.groups.length ? (d(), f("div", Ra, [
        (d(!0), f(G, null, ee(e.groups, (l) => (d(), f("section", {
          key: l.id,
          class: "obm-group"
        }, [
          c("div", za, [
            L(b(_), {
              icon: l.private ? "tabler:lock" : l.id === "official" ? "tabler:rosette-discount-check" : "tabler:packages",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            c("h3", null, k(l.title), 1),
            c("span", null, k(l.modules.length), 1)
          ]),
          c("ul", Fa, [
            (d(!0), f(G, null, ee(l.modules, (r) => (d(), f("li", {
              key: b(te)(r),
              class: "obm-package-row",
              style: yt({ "--module-accent": b(pn)(r) })
            }, [
              c("div", Ka, [
                L(b(_), {
                  icon: b(hn)(r),
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              c("div", Va, [
                c("div", qa, [
                  c("strong", null, k(b(se)(r)), 1),
                  b(ke)(r) ? (d(), f("span", Da, "private")) : x("", !0)
                ]),
                c("code", null, k(b(te)(r)), 1),
                c("p", null, k(r.description || "No description provided."), 1)
              ]),
              c("button", {
                type: "button",
                class: oe(["kx-btn sm", e.isPicked(r) ? "kx-btn-soft" : "kx-btn-ghost"]),
                "aria-pressed": e.isPicked(r),
                "aria-label": `${e.isPicked(r) ? "Remove" : "Add"} ${b(se)(r)}`,
                disabled: e.disabled || e.pickedElsewhere(r),
                title: e.pickedElsewhere(r) ? "Chosen on another tab. Change it there." : void 0,
                onClick: (u) => a("toggle", r)
              }, [
                L(b(_), {
                  icon: e.isPicked(r) ? "tabler:check" : "tabler:plus",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                J(" " + k(e.pickedElsewhere(r) ? "Selected" : e.isPicked(r) ? "Added" : "Add"), 1)
              ], 10, ja)
            ], 4))), 128))
          ])
        ]))), 128))
      ])) : (d(), f("div", Wa, [
        L(b(_), {
          icon: "tabler:package-off",
          "aria-hidden": "true"
        }),
        c("strong", null, k(o.value ? "No packages match this search" : "Everything available is already installed"), 1),
        o.value ? (d(), f("span", Ua, "Try another name or clear the search.")) : x("", !0)
      ])) : (d(), f("div", Ma, [
        L(b(_), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        i[8] || (i[8] = c("span", null, "Loading the Hub catalog", -1))
      ]))
    ]));
  }
}), Ga = { class: "obm-review-head" }, Qa = {
  class: "obm-review-summary",
  "aria-live": "polite"
}, Ya = ["aria-expanded", "aria-label"], Xa = ["aria-valuenow"], Za = {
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
}, ns = { class: "obm-review-list" }, os = { class: "obm-review-name" }, as = {
  key: 0,
  class: "obm-review-error"
}, ss = {
  key: 2,
  class: "obm-review-block",
  "aria-label": "Packages that will install"
}, is = {
  key: 0,
  class: "obm-review-list"
}, rs = { class: "obm-review-name" }, ls = {
  key: 1,
  class: "obm-review-empty"
}, cs = {
  key: 3,
  class: "obm-review-block is-missing",
  "aria-label": "Not available"
}, ds = { class: "obm-review-list" }, us = { class: "obm-review-name" }, bs = {
  key: 4,
  class: "obm-review-block",
  "aria-label": "Required setup"
}, fs = {
  key: 0,
  class: "obm-review-error",
  role: "alert"
}, ps = {
  key: 1,
  class: "obm-review-list"
}, hs = { class: "obm-review-name" }, gs = ["disabled"], vs = {
  key: 5,
  class: "obm-review-note"
}, ms = {
  key: 6,
  class: "obm-review-note is-warn",
  role: "status"
}, ys = ["disabled"], ws = {
  key: 1,
  class: "obm-review-foot"
}, ks = /* @__PURE__ */ $e({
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
    const n = e, o = t, a = O(!1), s = C(() => n.rows.filter((g) => g.availability !== "unavailable")), i = C(() => n.rows.filter((g) => g.availability === "unavailable")), l = C(() => n.total ? Math.round(n.completed / n.total * 100) : 0), r = C(() => n.running || n.total ? `${n.completed} of ${n.total} installed` : s.value.length ? `${s.value.length} package${s.value.length === 1 ? "" : "s"} will install` : "Nothing new to install"), u = {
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
    return (g, v) => (d(), f("aside", {
      class: oe(["obm-review", { "is-expanded": a.value }]),
      "aria-labelledby": "obm-review-title"
    }, [
      c("div", Ga, [
        v[3] || (v[3] = c("h2", { id: "obm-review-title" }, "Your setup", -1)),
        c("span", Qa, k(r.value), 1),
        c("button", {
          type: "button",
          class: "obm-review-toggle kx-iconbtn sm",
          "aria-expanded": a.value,
          "aria-controls": "obm-review-details",
          "aria-label": a.value ? "Hide setup details" : "Show setup details",
          onClick: v[0] || (v[0] = (h) => a.value = !a.value)
        }, [
          L(b(_), {
            icon: a.value ? "tabler:chevron-down" : "tabler:chevron-up",
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ], 8, Ya)
      ]),
      e.running || e.total ? (d(), f("div", {
        key: 0,
        class: "obm-review-progress",
        role: "progressbar",
        "aria-label": "Package installation progress",
        "aria-valuemin": "0",
        "aria-valuemax": "100",
        "aria-valuenow": l.value
      }, [
        c("span", {
          style: yt({ width: `${l.value}%` })
        }, null, 4)
      ], 8, Xa)) : x("", !0),
      c("div", Za, [
        e.included.length ? (d(), f("section", Ja, [
          v[4] || (v[4] = c("h3", null, "Already included", -1)),
          c("p", es, k(e.included.join(", ")), 1)
        ])) : x("", !0),
        e.ledger.length ? (d(), f("section", ts, [
          c("h3", null, k(e.running ? "Installing" : "Install results"), 1),
          c("ul", ns, [
            (d(!0), f(G, null, ee(e.ledger, (h) => (d(), f("li", {
              key: h.component,
              class: oe(`is-${h.status}`)
            }, [
              L(b(_), {
                icon: u[h.status],
                class: oe({ spin: h.status === "installing" }),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              c("span", os, [
                J(k(h.label) + " ", 1),
                h.message ? (d(), f("small", as, k(h.message), 1)) : x("", !0)
              ]),
              c("em", null, k(p[h.status]), 1)
            ], 2))), 128))
          ])
        ])) : (d(), f("section", ss, [
          v[5] || (v[5] = c("h3", null, "Will install", -1)),
          s.value.length ? (d(), f("ul", is, [
            (d(!0), f(G, null, ee(s.value, (h) => (d(), f("li", {
              key: h.component
            }, [
              L(b(_), {
                icon: "tabler:package",
                "aria-hidden": "true"
              }),
              c("span", rs, k(h.label), 1)
            ]))), 128))
          ])) : (d(), f("p", ls, "Pick an offer, an app or a package."))
        ])),
        i.value.length ? (d(), f("section", cs, [
          v[6] || (v[6] = c("h3", null, "Not found in the Hub catalog", -1)),
          c("ul", ds, [
            (d(!0), f(G, null, ee(i.value, (h) => (d(), f("li", {
              key: h.component
            }, [
              L(b(_), {
                icon: "tabler:alert-triangle",
                "aria-hidden": "true"
              }),
              c("span", us, [
                J(k(h.label), 1),
                c("small", null, k(h.component) + " will not install", 1)
              ])
            ]))), 128))
          ])
        ])) : x("", !0),
        e.setups.length || e.setupError ? (d(), f("section", bs, [
          v[7] || (v[7] = c("h3", null, "Required setup", -1)),
          e.setupError ? (d(), f("p", fs, k(e.setupError), 1)) : x("", !0),
          e.setups.length ? (d(), f("ul", ps, [
            (d(!0), f(G, null, ee(e.setups, (h) => (d(), f("li", {
              key: h.requirement
            }, [
              L(b(_), {
                icon: e.finishingSetups ? "tabler:loader-2" : "tabler:settings",
                class: oe({ spin: e.finishingSetups }),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              c("span", hs, [
                J(k(h.title), 1),
                c("small", null, k(h.error || h.descriptor || h.requirement), 1)
              ])
            ]))), 128))
          ])) : x("", !0),
          e.canFinishSetups ? (d(), f("button", {
            key: 2,
            type: "button",
            class: "kx-btn kx-btn-secondary obm-review-setup",
            disabled: e.finishingSetups || e.running,
            onClick: v[1] || (v[1] = (h) => o("finishSetups"))
          }, [
            L(b(_), {
              icon: e.finishingSetups ? "tabler:loader-2" : "tabler:player-play",
              class: oe({ spin: e.finishingSetups }),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"]),
            J(" " + k(e.finishingSetups ? "Running setup" : "Finish setup"), 1)
          ], 8, gs)) : x("", !0)
        ])) : x("", !0),
        e.checking ? (d(), f("p", vs, [
          L(b(_), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          v[8] || (v[8] = J(" Checking the Hub catalog ", -1))
        ])) : x("", !0),
        e.notice ? (d(), f("p", ms, k(e.notice), 1)) : x("", !0)
      ]),
      c("button", {
        type: "button",
        class: "obm-review-action kx-btn kx-btn-primary",
        disabled: e.action.disabled,
        onClick: v[2] || (v[2] = (h) => o("action"))
      }, [
        L(b(_), {
          icon: e.action.icon,
          class: oe({ spin: e.running }),
          "aria-hidden": "true"
        }, null, 8, ["icon", "class"]),
        J(" " + k(e.action.label), 1)
      ], 8, ys),
      s.value.length && !e.total ? (d(), f("p", ws, "Nothing installs until you confirm.")) : x("", !0)
    ], 2));
  }
}), $s = { class: "obm" }, Cs = {
  key: 0,
  class: "obm-error",
  role: "alert"
}, Ss = {
  key: 1,
  class: "obm-note"
}, As = { class: "obm-layout" }, Ts = { class: "obm-main" }, xs = {
  id: "obm-panel-offers",
  role: "tabpanel",
  "aria-label": "What you want to do",
  class: "obm-panel"
}, Ls = {
  key: 0,
  class: "obm-offers",
  "aria-hidden": "true"
}, Bs = {
  key: 1,
  class: "obm-offers",
  "aria-label": "Offers"
}, Is = {
  id: "obm-panel-connections",
  role: "tabpanel",
  "aria-label": "Connect apps",
  class: "obm-panel"
}, Os = {
  id: "obm-panel-browse",
  role: "tabpanel",
  "aria-label": "Browse everything",
  class: "obm-panel"
}, Ps = { class: "obm-foot" }, Es = ["disabled"], Fs = /* @__PURE__ */ $e({
  __name: "OnboardRecommendations",
  setup(e) {
    const t = Qn(), n = gn(Xe), o = O(""), a = O(""), s = O("offers"), i = O(Bt()), l = Po({ hub: n, prompt: o, browseQuery: a }), {
      profilesLoading: r,
      profileError: u,
      error: p,
      catalogReady: g,
      catalogError: v,
      profiles: h,
      installed: y,
      installedState: B,
      installedCount: Z,
      tokens: ae,
      selectableCandidates: re,
      catalogGroups: le,
      matchingGroups: E,
      browseGroups: R,
      browseResultCount: V,
      workspaceComponents: q,
      apiMessage: A,
      candidateKey: I,
      candidateById: M,
      queuedLabel: F,
      availability: P,
      mergeCandidates: D,
      loadInstalled: Y,
      load: ge,
      whenCatalogReady: ce
    } = l, H = _o(t), ie = H.capabilities, de = C(() => h.value.filter((w) => w.placement === "offer")), fe = C(() => h.value.filter((w) => w.placement === "connection")), Ce = C(() => h.value.filter((w) => w.placement === "included")), ve = C(() => fe.value.reduce((w, N) => w + N.packages.length, 0)), me = C(() => ao(h.value, i.value, B.value, ie.value)), Se = C(() => me.value.map((w) => ({
      component: w.component,
      label: w.title || F(w.component),
      availability: P(w.component)
    }))), Fe = C(() => new Map(me.value.map((w) => [w.component.toLowerCase(), w.parameters]))), Ke = ro({
      hub: n,
      installed: y,
      installedCount: Z,
      error: p,
      selectableCandidates: () => re.value,
      candidateKey: I,
      candidateById: M,
      queuedLabel: F,
      profileParameters: (w) => Fe.value.get(w.toLowerCase()),
      loadInstalled: Y,
      apiMessage: A
    }), { queue: Ae, advancing: ne, queueCompleted: Ve, queueTotal: Be, queueLedger: m, resetRunProgress: $, startQueue: S } = Ke, T = Mo(n, A), { pending: j, finishing: qe, setupError: De, runnable: je, finishSetups: Rt } = T, st = Eo({
      hub: n,
      emit: t,
      prompt: o,
      tokens: ae,
      catalogGroups: le,
      matchingGroups: E,
      workspaceComponents: q,
      mergeCandidates: D,
      addQueued: (w) => ye(no(i.value, w.map(Dt))),
      apiMessage: A,
      error: p
    }), { searching: zt, recommendationNotice: Ft, recommend: Kt, matchCatalog: Vt } = st, it = C(() => m.value.some((w) => w.status === "failed")), We = C(() => Ae.value.length > 0), qt = C(() => {
      if (ne.value) return { label: "Installing…", icon: "tabler:loader-2", disabled: !0 };
      if (We.value && it.value) return { label: "Retry failed", icon: "tabler:refresh", disabled: !1 };
      if (We.value) {
        const w = Ae.value.length;
        return { label: `Install ${w} package${w === 1 ? "" : "s"}`, icon: "tabler:download", disabled: !1 };
      }
      return { label: "Continue", icon: "tabler:arrow-right", disabled: r.value };
    });
    function Dt(w) {
      const N = M(w);
      return N ? te(N).trim() : w;
    }
    function Ie() {
      ne.value || (Ae.value = Se.value.filter((w) => w.availability !== "unavailable").map((w) => w.component));
    }
    function ye(w) {
      ne.value || (i.value = w, $(), Ie());
    }
    Jt(Se, () => {
      !ne.value && !Be.value && Ie();
    });
    async function jt() {
      ne.value || (await ce(), it.value || Ie(), await S(), await T.refreshSetups());
    }
    function Wt() {
      const w = so(h.value, i.value);
      t("done", {
        status: Z.value === 0 && w.length === 0 ? "skipped" : "completed",
        installed_count: Z.value,
        ...w.length === 1 ? { profile: w[0] } : {},
        ...w.length ? { profiles: w } : {}
      });
    }
    function Ut() {
      We.value ? jt() : Wt();
    }
    function rt(w) {
      const N = I(w);
      return me.value.find((z) => z.component.toLowerCase() === N)?.source ?? null;
    }
    function Ht(w) {
      return rt(w) !== null;
    }
    function Gt(w) {
      const N = rt(w);
      return N !== null && N !== "extra";
    }
    async function Qt() {
      await ge(), i.value = Yn(h.value), Ie(), H.request(de.value.flatMap((w) => w.addons.flatMap((N) => N.needsModel ? [N.needsModel] : [])));
    }
    return en(() => {
      Qt(), T.refreshSetups();
    }), tn(() => {
      st.abort(), H.abort();
    }), (w, N) => (d(), f("div", $s, [
      b(p) ? (d(), f("div", Cs, [
        L(b(_), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        c("span", null, k(b(p)), 1)
      ])) : x("", !0),
      b(u) ? (d(), f("div", Ss, [
        L(b(_), {
          icon: "tabler:info-circle",
          "aria-hidden": "true"
        }),
        c("span", null, k(b(u)), 1)
      ])) : x("", !0),
      c("div", As, [
        c("div", Ts, [
          L(Gn, {
            value: s.value,
            label: "Ways to choose modules",
            items: [
              { value: "offers", label: "What you want to do", count: de.value.length, controls: "obm-panel-offers" },
              { value: "connections", label: "Connect apps", count: ve.value, controls: "obm-panel-connections" },
              { value: "browse", label: "Browse everything", controls: "obm-panel-browse" }
            ],
            "onUpdate:value": N[0] || (N[0] = (z) => s.value = z)
          }, null, 8, ["value", "items"]),
          ue(c("div", xs, [
            b(r) ? (d(), f("ul", Ls, [
              (d(), f(G, null, ee(4, (z) => c("li", {
                key: z,
                class: "obm-offer is-skeleton km-skel"
              })), 64))
            ])) : (d(), f("ul", Bs, [
              (d(!0), f(G, null, ee(de.value, (z) => (d(), we(ga, {
                key: z.id,
                profile: z,
                selection: i.value,
                installed: b(B),
                capabilities: b(ie),
                disabled: b(ne),
                onToggle: (Oe) => ye(b(Xn)(i.value, z.id)),
                onAddon: (Oe) => ye(b(Zn)(i.value, z.id, Oe)),
                onChoose: (Oe, Yt) => ye(b(Jn)(i.value, z.id, Oe, Yt))
              }, null, 8, ["profile", "selection", "installed", "capabilities", "disabled", "onToggle", "onAddon", "onChoose"]))), 128))
            ]))
          ], 512), [
            [Ue, s.value === "offers"]
          ]),
          ue(c("div", Is, [
            L(La, {
              profiles: fe.value,
              selection: i.value,
              installed: b(B),
              disabled: b(ne),
              onToggle: N[1] || (N[1] = (z) => ye(b(eo)(i.value, z)))
            }, null, 8, ["profiles", "selection", "installed", "disabled"])
          ], 512), [
            [Ue, s.value === "connections"]
          ]),
          ue(c("div", Os, [
            L(Ha, {
              prompt: o.value,
              "onUpdate:prompt": N[2] || (N[2] = (z) => o.value = z),
              query: a.value,
              "onUpdate:query": N[3] || (N[3] = (z) => a.value = z),
              groups: b(R),
              "result-count": b(V),
              ready: b(g),
              searching: b(zt),
              "can-recommend": b(ae).length > 0,
              notice: b(Ft),
              disabled: b(ne),
              "is-picked": Ht,
              "picked-elsewhere": Gt,
              onRecommend: b(Kt),
              onMatchCatalog: b(Vt),
              onToggle: N[4] || (N[4] = (z) => ye(b(to)(i.value, b(te)(z))))
            }, null, 8, ["prompt", "query", "groups", "result-count", "ready", "searching", "can-recommend", "notice", "disabled", "onRecommend", "onMatchCatalog"])
          ], 512), [
            [Ue, s.value === "browse"]
          ]),
          c("div", Ps, [
            c("button", {
              type: "button",
              class: "obm-back",
              disabled: b(ne),
              onClick: N[5] || (N[5] = (z) => b(t)("back", void 0))
            }, "‹ Back", 8, Es)
          ])
        ]),
        L(ks, {
          included: Ce.value.map((z) => z.title),
          rows: Se.value,
          checking: !b(g),
          notice: b(v),
          running: b(ne),
          ledger: b(m),
          completed: b(Ve),
          total: b(Be),
          action: qt.value,
          setups: b(j),
          "setup-error": b(De),
          "finishing-setups": b(qe),
          "can-finish-setups": b(je).length > 0,
          onAction: Ut,
          onFinishSetups: b(Rt)
        }, null, 8, ["included", "rows", "checking", "notice", "running", "ledger", "completed", "total", "action", "setups", "setup-error", "finishing-setups", "can-finish-setups", "onFinishSetups"])
      ])
    ]));
  }
});
export {
  Fs as default
};
//# sourceMappingURL=OnboardRecommendations-Ba8jbfqy.js.map
