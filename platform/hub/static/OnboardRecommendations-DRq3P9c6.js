import { mergeProps as U, resolveDirective as mt, withDirectives as ue, openBlock as d, createBlock as ye, resolveDynamicComponent as Ye, withCtx as Ne, renderSlot as Le, normalizeClass as oe, createElementBlock as f, createElementVNode as c, createCommentVNode as x, defineComponent as ke, unref as b, createVNode as L, Fragment as G, renderList as ee, createTextVNode as J, toDisplayString as w, ref as O, computed as C, useModel as rt, withKeys as Qt, withModifiers as Yt, vModelText as lt, normalizeStyle as vt, mergeModels as ct, watch as Xt, onMounted as Zt, onBeforeUnmount as Jt, vShow as Ue } from "vue";
import { Icon as N } from "@iconify/vue";
import { api as Xe } from "@wippy-fe/proxy";
import { B as Re, R as yt, c as nt, f as ot, p as en, d as tn, Q as Pe, z as Me, s as wt, o as He, T as nn, C as on, K as _e, j as an, V as dt, A as sn } from "./wc-runtime-D9o8nEJ7.js";
import { E as rn, g as ln, i as cn, G as kt, a as te, j as be, m as we, b as se, z as $t, H as dn, s as un, x as bn, w as fn, y as pn } from "./requiredSetup-DbKf9gJ3.js";
var hn = {
  root: function(t) {
    var n = t.instance, o = t.props;
    return ["p-tab", {
      "p-tab-active": n.active,
      "p-disabled": o.disabled
    }];
  }
}, gn = Re.extend({
  name: "tab",
  classes: hn
}), mn = {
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
  style: gn,
  provide: function() {
    return {
      $pcTab: this,
      $parentInstance: this
    };
  }
}, Ct = {
  name: "Tab",
  extends: mn,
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
      tn(n), this.scrollInView(n);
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
      return en((t = this.$pcTabs) === null || t === void 0 ? void 0 : t.d_value, this.value);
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
    ripple: yt
  }
};
function vn(e, t, n, o, a, s) {
  var i = mt("ripple");
  return e.asChild ? Le(e.$slots, "default", {
    key: 1,
    dataP: s.dataP,
    class: oe(e.cx("root")),
    active: s.active,
    a11yAttrs: s.a11yAttrs,
    onClick: s.onClick
  }) : ue((d(), ye(Ye(e.as), U({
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
Ct.render = vn;
var St = {
  name: "ChevronLeftIcon",
  extends: wt
};
function yn(e) {
  return Cn(e) || $n(e) || kn(e) || wn();
}
function wn() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function kn(e, t) {
  if (e) {
    if (typeof e == "string") return Ze(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Ze(e, t) : void 0;
  }
}
function $n(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Cn(e) {
  if (Array.isArray(e)) return Ze(e);
}
function Ze(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
  return o;
}
function Sn(e, t, n, o, a, s) {
  return d(), f("svg", U({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), yn(t[0] || (t[0] = [c("path", {
    d: "M9.61296 13C9.50997 13.0005 9.40792 12.9804 9.3128 12.9409C9.21767 12.9014 9.13139 12.8433 9.05902 12.7701L3.83313 7.54416C3.68634 7.39718 3.60388 7.19795 3.60388 6.99022C3.60388 6.78249 3.68634 6.58325 3.83313 6.43628L9.05902 1.21039C9.20762 1.07192 9.40416 0.996539 9.60724 1.00012C9.81032 1.00371 10.0041 1.08597 10.1477 1.22959C10.2913 1.37322 10.3736 1.56698 10.3772 1.77005C10.3808 1.97313 10.3054 2.16968 10.1669 2.31827L5.49496 6.99022L10.1669 11.6622C10.3137 11.8091 10.3962 12.0084 10.3962 12.2161C10.3962 12.4238 10.3137 12.6231 10.1669 12.7701C10.0945 12.8433 10.0083 12.9014 9.91313 12.9409C9.81801 12.9804 9.71596 13.0005 9.61296 13Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
St.render = Sn;
var At = {
  name: "ChevronRightIcon",
  extends: wt
};
function An(e) {
  return Bn(e) || Ln(e) || xn(e) || Tn();
}
function Tn() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function xn(e, t) {
  if (e) {
    if (typeof e == "string") return Je(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Je(e, t) : void 0;
  }
}
function Ln(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Bn(e) {
  if (Array.isArray(e)) return Je(e);
}
function Je(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
  return o;
}
function In(e, t, n, o, a, s) {
  return d(), f("svg", U({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), An(t[0] || (t[0] = [c("path", {
    d: "M4.38708 13C4.28408 13.0005 4.18203 12.9804 4.08691 12.9409C3.99178 12.9014 3.9055 12.8433 3.83313 12.7701C3.68634 12.6231 3.60388 12.4238 3.60388 12.2161C3.60388 12.0084 3.68634 11.8091 3.83313 11.6622L8.50507 6.99022L3.83313 2.31827C3.69467 2.16968 3.61928 1.97313 3.62287 1.77005C3.62645 1.56698 3.70872 1.37322 3.85234 1.22959C3.99596 1.08597 4.18972 1.00371 4.3928 1.00012C4.59588 0.996539 4.79242 1.07192 4.94102 1.21039L10.1669 6.43628C10.3137 6.58325 10.3962 6.78249 10.3962 6.99022C10.3962 7.19795 10.3137 7.39718 10.1669 7.54416L4.94102 12.7701C4.86865 12.8433 4.78237 12.9014 4.68724 12.9409C4.59212 12.9804 4.49007 13.0005 4.38708 13Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
At.render = In;
var On = {
  root: "p-tablist",
  content: "p-tablist-content p-tablist-viewport",
  tabList: "p-tablist-tab-list",
  activeBar: "p-tablist-active-bar",
  prevButton: "p-tablist-prev-button p-tablist-nav-button",
  nextButton: "p-tablist-next-button p-tablist-nav-button"
}, Pn = Re.extend({
  name: "tablist",
  classes: On
}), _n = {
  name: "BaseTabList",
  extends: nt,
  props: {},
  style: Pn,
  provide: function() {
    return {
      $pcTabList: this,
      $parentInstance: this
    };
  }
}, Tt = {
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
      t.scrollLeft = dt(t) ? -1 * l : l;
    },
    onNextButtonClick: function() {
      var t = this.$refs.content, n = this.getVisibleButtonWidths(), o = He(t) - n, a = Math.abs(t.scrollLeft), s = o * 0.8, i = a + s, l = t.scrollWidth - o, r = Math.min(i, l);
      t.scrollLeft = dt(t) ? -1 * r : r;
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
        this.$pcTabs.isVertical() ? (o.style.height = on(s) + "px", o.style.top = _e(s).top - _e(a).top + "px") : (o.style.width = an(s) + "px", o.style.left = _e(s).left - _e(a).left + "px");
      }
    },
    updateButtonState: function() {
      var t = this.$refs, n = t.list, o = t.content, a = o.scrollTop, s = o.scrollWidth, i = o.scrollHeight, l = o.offsetWidth, r = o.offsetHeight, u = Math.abs(o.scrollLeft), p = [He(o), nn(o)], g = p[0], m = p[1];
      this.$pcTabs.isVertical() ? (this.isPrevButtonEnabled = a !== 0, this.isNextButtonEnabled = n.offsetHeight >= r && parseInt(a) !== i - m) : (this.isPrevButtonEnabled = u !== 0, this.isNextButtonEnabled = n.offsetWidth >= l && parseInt(u) !== s - g);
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
    ChevronLeftIcon: St,
    ChevronRightIcon: At
  },
  directives: {
    ripple: yt
  }
}, Nn = ["data-p"], Mn = ["aria-label", "tabindex"], En = ["data-p"], Rn = ["aria-orientation"], zn = ["aria-label", "tabindex"];
function Kn(e, t, n, o, a, s) {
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
  }), [(d(), ye(Ye(s.templates.previcon || "ChevronLeftIcon"), U({
    "aria-hidden": "true"
  }, e.ptm("prevIcon")), null, 16))], 16, Mn)), [[i]]) : x("", !0), c("div", U({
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
  }, e.ptm("activeBar")), null, 16)], 16, Rn)], 16, En), s.showNavigators && a.isNextButtonEnabled ? ue((d(), f("button", U({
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
  }), [(d(), ye(Ye(s.templates.nexticon || "ChevronRightIcon"), U({
    "aria-hidden": "true"
  }, e.ptm("nextIcon")), null, 16))], 16, zn)), [[i]]) : x("", !0)], 16, Nn);
}
Tt.render = Kn;
var Fn = `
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
`, Vn = {
  root: function(t) {
    var n = t.props;
    return ["p-tabs p-component", {
      "p-tabs-scrollable": n.scrollable
    }];
  }
}, qn = Re.extend({
  name: "tabs",
  style: Fn,
  classes: Vn
}), Dn = {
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
  style: qn,
  provide: function() {
    return {
      $pcTabs: this,
      $parentInstance: this
    };
  }
}, xt = {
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
function jn(e, t, n, o, a, s) {
  return d(), f("div", U({
    class: e.cx("root")
  }, e.ptmi("root")), [Le(e.$slots, "default")], 16);
}
xt.render = jn;
const Wn = {
  key: 0,
  class: "kx-system-tab-count"
}, Un = /* @__PURE__ */ ke({
  __name: "SystemTabs",
  props: {
    value: {},
    label: {},
    items: {}
  },
  emits: ["update:value"],
  setup(e) {
    return (t, n) => (d(), ye(b(xt), {
      class: "kx-system-tabs",
      "data-kx-separator": "surface",
      value: e.value,
      "onUpdate:value": n[0] || (n[0] = (o) => t.$emit("update:value", String(o)))
    }, {
      default: Ne(() => [
        L(b(Tt), {
          pt: { tabList: { "aria-label": e.label } }
        }, {
          default: Ne(() => [
            (d(!0), f(G, null, ee(e.items, (o) => (d(), ye(b(Ct), U({
              key: o.value,
              value: o.value
            }, { ref_for: !0 }, o.controls ? { "aria-controls": o.controls } : {}), {
              default: Ne(() => [
                J(w(o.label), 1),
                o.count !== void 0 ? (d(), f("b", Wn, w(o.count), 1)) : x("", !0)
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
}), Hn = () => sn(), Q = (e) => e.trim().toLowerCase();
function at(e, t) {
  return e.includes(t) ? e.filter((n) => n !== t) : [...e, t];
}
function Lt() {
  return { offers: [], addons: {}, choices: {}, connections: [], extras: [] };
}
function Gn(e) {
  return {
    ...Lt(),
    offers: e.filter((t) => t.placement === "offer" && t.selected).map((t) => t.id)
  };
}
function Qn(e, t) {
  return { ...e, offers: at(e.offers, t) };
}
function Yn(e, t, n) {
  return {
    ...e,
    addons: { ...e.addons, [t]: at(e.addons[t] || [], Q(n)) }
  };
}
function Xn(e, t, n, o) {
  const a = { ...e.choices[t] || {} };
  return o ? a[n] = Q(o) : delete a[n], { ...e, choices: { ...e.choices, [t]: a } };
}
function Zn(e, t) {
  return { ...e, connections: at(e.connections, Q(t)) };
}
function Jn(e, t) {
  const n = t.trim(), o = e.extras.some((a) => Q(a) === Q(n));
  return {
    ...e,
    extras: o ? e.extras.filter((a) => Q(a) !== Q(n)) : [...e.extras, n]
  };
}
function eo(e, t) {
  const n = [...e.extras], o = new Set(n.map(Q));
  for (const a of t) {
    const s = a.trim();
    !s || o.has(Q(s)) || (o.add(Q(s)), n.push(s));
  }
  return { ...e, extras: n };
}
function Bt(e, t) {
  if (!e.needsModel || t[e.needsModel] === !0) return { available: !0 };
  const n = t[e.needsModel], o = n === void 0 ? "checking" : n === null ? "unchecked" : "missing";
  return { available: !1, capability: e.needsModel, reason: o };
}
function It(e, t, n) {
  return (e.addons[t] || []).includes(Q(n));
}
function et(e, t, n) {
  return e.choices[t]?.[n] || null;
}
function ze(e, t) {
  return e.known && e.keys.has(Q(t));
}
function to(e, t, n) {
  return e.packages.length && e.packages.every((o) => ze(n, o.component)) ? "installed" : t.offers.includes(e.id) ? "selected" : "add";
}
function no(e, t, n, o) {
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
        It(t, r.id, u.component) && Bt(u, o).available && i(l(u, "addon", r.id));
      for (const u of r.chooseOne) {
        const p = et(t, r.id, u.id), g = u.options.find((m) => Q(m.component) === p);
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
function oo(e, t) {
  return e.filter((n) => n.placement === "offer" && t.offers.includes(n.id) || n.placement === "connection" && n.packages.some((o) => t.connections.includes(Q(o.component)))).map((n) => n.id);
}
function ao(e) {
  return new Set(e.filter((t) => t.placement === "administrator").flatMap((t) => t.packages.map((n) => Q(n.component))));
}
function so({ hub: e, installed: t, installedCount: n, error: o, selectableCandidates: a, candidateKey: s, candidateById: i, queuedLabel: l, profileParameters: r, loadInstalled: u, apiMessage: p }) {
  const g = O([]), m = O(!1), h = O(0), y = O(0), B = O([]), Z = /* @__PURE__ */ new Map();
  function ae(A) {
    return g.value.some((I) => I.toLowerCase() === s(A));
  }
  function re(A) {
    const I = te(A).trim(), M = I.toLowerCase();
    !I || !i(I) || m.value || (g.value = ae(A) ? g.value.filter((K) => K.toLowerCase() !== M) : [...g.value, I], _());
  }
  function le(A) {
    const I = [...g.value], M = new Set(I.map((K) => K.toLowerCase()));
    for (const K of A) {
      const P = i(K);
      if (!P) continue;
      const D = te(P).trim(), Y = D.toLowerCase();
      !D || M.has(Y) || (M.add(Y), I.push(D));
    }
    g.value = I, _();
  }
  function _() {
    h.value = 0, y.value = 0, B.value = [];
  }
  function E(A, I, M) {
    const K = A.toLowerCase();
    B.value = B.value.map((P) => P.component.toLowerCase() === K ? { ...P, status: I, message: M } : P);
  }
  function V() {
    B.value.length && (B.value = B.value.map((A) => t.value.has(A.component.toLowerCase()) && !Z.has(A.component.toLowerCase()) ? { ...A, status: "installed" } : A), h.value = B.value.filter((A) => A.status === "installed").length);
  }
  async function q() {
    if (m.value || !g.value.length) return;
    m.value = !0, o.value = "";
    try {
      if (await u(), V(), A(), !g.value.length) return;
      (!y.value || !B.value.length) && (h.value = 0, y.value = g.value.length, B.value = g.value.map((P) => ({
        component: P,
        label: l(P),
        status: "pending"
      })));
      const I = [...g.value], M = [];
      let K = !1;
      g.value = [];
      for (const P of I) {
        E(P, "installing");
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
              await new Promise(($e) => setTimeout($e, Math.min(250, fe)));
            }
            const ie = await e.planInstall(ce);
            Y = rn(ie.requirements || []);
            const de = ln(ie);
            if (de) throw new Error(de);
            Y.length && Z.set(D, Y), await cn(e, ie);
          }
          await kt(e, Y), Z.delete(D);
        } catch (D) {
          const Y = p(D, "Install failed.");
          E(P, "failed", Y), M.push(P);
          continue;
        }
        E(P, "installed"), n.value++, h.value++, window.dispatchEvent(new CustomEvent("kickside:modules-changed")), window.dispatchEvent(new CustomEvent("kickside:nav-changed"));
        try {
          await u(), V();
        } catch {
          K = !0;
        }
      }
      g.value = M, M.length ? o.value = `${M.length} package${M.length === 1 ? "" : "s"} could not be installed. Review the failed item${M.length === 1 ? "" : "s"} below and retry.` : K && (o.value = "Packages were installed, but the installed-module list could not be refreshed. Refresh the page before continuing.");
    } catch (I) {
      o.value = p(I, "Could not refresh installed modules before starting the queue.");
    } finally {
      m.value = !1;
    }
    function A() {
      const I = new Set(a().map(s));
      g.value = g.value.filter((M, K, P) => {
        const D = M.toLowerCase();
        return (I.has(D) || Z.has(D)) && P.findIndex((Y) => Y.toLowerCase() === D) === K;
      });
    }
  }
  return { queue: g, advancing: m, queueCompleted: h, queueTotal: y, queueLedger: B, toggleQueued: re, addQueued: le, isQueued: ae, resetRunProgress: _, setLedgerStatus: E, reconcileLedgerWithInstalled: V, startQueue: q };
}
const io = [
  { id: "connections", label: "Connect services", terms: ["connection", "integration", "oauth", "provider"] },
  { id: "automation", label: "Build automations", terms: ["automation", "workflow", "sync", "webhook"] },
  { id: "knowledge", label: "Give agents knowledge", terms: ["knowledge", "documents", "search", "memory"] },
  { id: "analysis", label: "Analyze data", terms: ["analysis", "data", "statistics", "reporting"] },
  { id: "crm", label: "Manage customer data", terms: ["crm", "contacts", "customers", "sales"] },
  { id: "agents", label: "Add agent capabilities", terms: ["agents", "tools", "skills", "mcp"] }
], ut = "kickside", ro = 60, Ot = 100, lo = 240, co = 8, uo = 48, bo = 80, fo = /* @__PURE__ */ new Set([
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
function F(e) {
  return typeof e == "string" ? e.trim() : "";
}
function Te(e, t) {
  return F(e).slice(0, t);
}
function po(e) {
  return e.slice(0, ro).map((t) => ({
    component: te(t).trim(),
    title: Te(se(t), Ot),
    description: Te(t.description, lo),
    keywords: (t.keywords || []).slice(0, co).map((n) => Te(String(n), uo)).filter(Boolean)
  })).filter((t) => t.component);
}
function ho(e, t, n) {
  const o = /* @__PURE__ */ new Map();
  for (const l of n) {
    const r = Te(se(l), Ot);
    if (r)
      for (const u of be(l)) o.has(u) || o.set(u, r);
  }
  const a = /* @__PURE__ */ new Map(), s = (l, r, u) => {
    const p = F(l), g = p.toLowerCase();
    if (!p) return;
    const m = o.get(g), h = Te(r, 48), y = a.get(g);
    a.set(g, {
      component: p,
      ...m && m.toLowerCase() !== g || y?.title ? { title: m || y?.title } : {},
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
  return Array.from(a.values()).sort((l, r) => +(l.relationship === "transitive") - +(r.relationship === "transitive") || X(l.component, r.component)).slice(0, bo);
}
function X(e, t) {
  const n = e.trim().toLowerCase(), o = t.trim().toLowerCase();
  return n < o ? -1 : n > o ? 1 : 0;
}
function xe(e) {
  const t = F(e.org);
  if (t) return t;
  if (typeof e.organization == "string") return e.organization.trim();
  if (e.organization && typeof e.organization == "object") {
    const o = e.organization;
    return F(o.slug) || F(o.name);
  }
  const n = te(e);
  return n.includes("/") ? n.split("/")[0] : "";
}
function bt(e, t) {
  const n = /* @__PURE__ */ new Set();
  for (const a of e.toLowerCase().match(/[a-z0-9][a-z0-9_-]{2,}/g) || [])
    fo.has(a) || n.add(a);
  const o = new Set(Array.from(t, (a) => String(a)));
  for (const a of io)
    if (o.has(a.id))
      for (const s of a.terms) n.add(s);
  return Array.from(n);
}
function go(e) {
  return {
    component: te(e).toLowerCase(),
    title: se(e).toLowerCase(),
    description: F(e.description).toLowerCase(),
    keywords: new Set((e.keywords || []).map((t) => String(t).trim().toLowerCase()).filter(Boolean))
  };
}
function mo(e, t) {
  if (t.length === 0) return 1;
  const n = go(e);
  let o = 0;
  for (const a of t)
    n.keywords.has(a) && (o += 40), n.component.split(/[^a-z0-9]+/).includes(a) ? o += 28 : n.component.includes(a) && (o += 12), n.title.split(/[^a-z0-9]+/).includes(a) ? o += 24 : n.title.includes(a) && (o += 10), n.description.includes(a) && (o += 5);
  return o;
}
function vo(e, t = []) {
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
function yo(e, t) {
  const n = /* @__PURE__ */ new Map(), o = e.slice().sort((a, s) => {
    const i = be(a)[0] || "", l = be(s)[0] || "";
    return X(i, l) || Number(we(s)) - Number(we(a)) || X(xe(a), xe(s)) || X(se(a), se(s)) || X(F(a.description), F(s.description)) || X((a.keywords || []).map(String).sort(X).join("\0"), (s.keywords || []).map(String).sort(X).join("\0")) || Ee(s.total_downloads) - Ee(a.total_downloads) || X(F(a.type), F(s.type)) || X(F(a.latest_version), F(s.latest_version)) || X(F(a.id), F(s.id));
  });
  for (const a of o) {
    if (!$t(a) || dn(a)) continue;
    const s = be(a), i = s[0];
    !i || s.some((l) => t.has(l)) || n.has(i) || n.set(i, a);
  }
  return Array.from(n.values());
}
function ft(e, t, n = 5) {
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
function wo(e, t = 3) {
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
  return e.map((n) => ({ module: n, score: mo(n, t) })).filter((n) => t.length === 0 || n.score > 0).sort((n, o) => o.score - n.score || Ee(o.module.total_downloads) - Ee(n.module.total_downloads) || X(se(n.module), se(o.module)) || X(te(n.module), te(o.module))).map((n) => n.module);
}
function Ee(e) {
  const t = Number(e);
  return Number.isFinite(t) ? t : 0;
}
function Qe(e, t, n) {
  const o = e.filter((u) => !we(u)), a = Ge(
    o.filter((u) => xe(u).toLowerCase() === ut),
    t
  ), s = [];
  a.length && s.push({ id: "official", title: "Recommended by KickSide", modules: a, private: !1 });
  const i = /* @__PURE__ */ new Map(), l = n.slice().sort((u, p) => X(F(u.name), F(p.name)) || X(F(u.display_name), F(p.display_name)));
  for (const u of l) {
    const p = F(u.name).toLowerCase();
    p && !i.has(p) && i.set(p, u);
  }
  for (const [u, p] of Array.from(i.entries()).sort(([g], [m]) => X(g, m))) {
    const g = Ge(
      e.filter((m) => we(m) && xe(m).toLowerCase() === u),
      t
    );
    g.length && s.push({
      id: `private:${u}`,
      title: `Private modules from ${F(p.display_name) || F(p.name)}`,
      modules: g,
      private: !0
    });
  }
  const r = Ge(
    o.filter((u) => xe(u).toLowerCase() !== ut),
    t
  );
  return r.length && s.push({ id: "community", title: "Other available modules", modules: r, private: !1 }), s;
}
const Pt = "kickside.hub:onboarding_profile", ko = /^[a-z0-9][a-z0-9._-]*\/[a-z0-9][a-z0-9._-]*$/i, _t = /^[a-z0-9][a-z0-9._-]*$/i, $o = /* @__PURE__ */ new Set(["offer", "included", "connection", "administrator"]);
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
function Co(e) {
  const t = he(e);
  return { ...he(t.data), ...t };
}
function So(e) {
  if (typeof e == "boolean") return e;
  if (typeof e == "number") return Number.isFinite(e) ? e : null;
  if (Array.isArray(e)) return e;
  if (e && typeof e == "object") return he(e);
  const t = W(e, 500);
  return t || null;
}
function Ao(e) {
  if (!Array.isArray(e)) return [];
  const t = [], n = /* @__PURE__ */ new Set();
  for (const o of e) {
    const a = he(o), s = W(a.name, 200), i = So(a.value);
    !s || i === null || n.has(s) || (n.add(s), t.push({ name: s, value: i }));
  }
  return t;
}
function To(e) {
  const t = typeof e == "string" ? { component: e } : he(e), n = W(t.component, 200);
  if (!ko.test(n)) return null;
  const o = W(t.title, 100), a = W(t.description, 200), s = W(t.needs_model, 40), i = Ao(t.parameters);
  return {
    component: n,
    ...o ? { title: o } : {},
    ...a ? { description: a } : {},
    ...i.length ? { parameters: i } : {},
    ..._t.test(s) ? { needsModel: s } : {}
  };
}
function tt(e, t) {
  if (!Array.isArray(e)) return [];
  const n = [];
  for (const o of e) {
    const a = To(o), s = a?.component.toLowerCase();
    !a || !s || t.has(s) || (t.add(s), n.push(a));
  }
  return n;
}
function Nt(e) {
  return e.map(({ needsModel: t, ...n }) => n);
}
function xo(e, t) {
  if (!Array.isArray(e)) return [];
  const n = [], o = /* @__PURE__ */ new Set();
  for (const a of e) {
    const s = he(a), i = W(s.id, 80), l = W(s.title, 100);
    if (!_t.test(i) || !l || o.has(i)) continue;
    const r = Nt(tt(s.options, t));
    r.length < 2 || (o.add(i), n.push({ id: i, title: l, description: W(s.description, 200), options: r }));
  }
  return n;
}
function Lo(e) {
  if (W(e.within, 80)) return "within";
  const t = W(e.placement, 40);
  return $o.has(t) ? t : "offer";
}
function pt(e) {
  return [...e.packages, ...e.addons, ...e.chooseOne.flatMap((n) => n.options)].map((n) => `${n.component}\0${n.title || ""}\0${JSON.stringify(n.parameters || [])}`).join("");
}
function Bo(e) {
  if (!Array.isArray(e)) return [];
  const t = [];
  for (const o of e) {
    const a = Co(o), s = he(a.meta);
    if (s.type !== Pt || s.private === !0 || a.enabled === !1) continue;
    const i = W(a.profile, 80) || W(a.key, 80) || W(a.id, 160), l = W(a.title, 100);
    if (!i || !l) continue;
    const r = Lo(a), u = /* @__PURE__ */ new Set(), p = Nt(tt(a.packages, u)), g = r === "offer", m = W(a.within, 80);
    t.push({
      id: i,
      title: l,
      description: W(a.description, 280),
      icon: W(a.icon, 100) || "tabler:packages",
      order: Number.isFinite(Number(a.order)) ? Number(a.order) : 500,
      placement: r,
      ...m ? { within: m } : {},
      group: W(a.group, 80) || l,
      needsAccount: a.needs_account === !0,
      selected: g && a.selected === !0,
      publicOnly: a.public_only === !0,
      packages: p,
      addons: g ? tt(a.addons, u) : [],
      chooseOne: g ? xo(a.choose_one, u) : []
    });
  }
  t.sort((o, a) => pe(o.id, a.id) || o.order - a.order || pe(o.title, a.title) || pe(o.description, a.description) || pe(o.placement, a.placement) || Number(a.selected) - Number(o.selected) || pe(pt(o), pt(a)));
  const n = /* @__PURE__ */ new Map();
  for (const o of t) {
    const a = o.id.toLowerCase();
    n.has(a) || n.set(a, o);
  }
  return Array.from(n.values()).sort((o, a) => o.order - a.order || pe(o.title, a.title) || pe(o.id, a.id));
}
function ht(e) {
  return [...e.packages, ...e.addons, ...e.chooseOne.flatMap((t) => t.options)];
}
const gt = 100;
function Io({ hub: e, prompt: t, browseQuery: n }) {
  const o = O(!0), a = O(""), s = O(""), i = O(!1), l = O(""), r = O(!1), u = O([]), p = O([]), g = O(/* @__PURE__ */ new Set()), m = O([]), h = O([]), y = O([]), B = O(0);
  let Z = Promise.resolve();
  const ae = C(() => bt(t.value, /* @__PURE__ */ new Set())), re = C(() => bt(n.value, /* @__PURE__ */ new Set())), le = C(() => ao(u.value)), _ = C(() => {
    const v = /* @__PURE__ */ new Map();
    for (const k of u.value)
      if (k.placement !== "administrator")
        for (const S of ht(k)) {
          const T = S.component.toLowerCase();
          v.set(T, v.get(T) || !1 || k.publicOnly);
        }
    return v;
  }), E = C(() => yo(p.value, g.value).filter((v) => !le.value.has(H(v)))), V = C(() => new Set(E.value.map(H))), q = C(() => new Set(p.value.filter((v) => v.visibility === "public" && !we(v) && $t(v) && (!v.status || v.status === "published") && !!v.latest_version).map(H))), A = C(() => p.value.filter((v) => {
    const k = H(v);
    return le.value.has(k) ? !1 : _.value.has(k) ? !_.value.get(k) || q.value.has(k) : V.value.has(k);
  })), I = C(() => new Set(A.value.map(H))), M = C(() => Qe(E.value, [], y.value)), K = C(() => Qe(E.value, ae.value, y.value)), P = C(() => Qe(E.value, re.value, y.value)), D = C(() => P.value.reduce((v, k) => v + k.modules.length, 0)), Y = C(() => ho(
    m.value,
    h.value,
    p.value
  )), ge = C(() => ({ known: r.value, keys: g.value }));
  function ce(v, k) {
    const S = v?.response?.data;
    return typeof S?.error == "string" && S.error ? S.error : v instanceof Error && v.message ? v.message : k;
  }
  function H(v) {
    return te(v).toLowerCase();
  }
  function ie(v) {
    const k = v.toLowerCase();
    return A.value.find((S) => H(S) === k) || null;
  }
  function de(v) {
    const k = v.toLowerCase();
    for (const S of u.value) {
      const T = ht(S).find((j) => j.component.toLowerCase() === k);
      if (T?.title) return T.title;
    }
    return "";
  }
  function fe(v) {
    const k = de(v);
    if (k) return k;
    const S = ie(v);
    return S ? se(S) : v.split("/").pop() || v;
  }
  function $e(v) {
    const k = v.toLowerCase();
    return r.value && g.value.has(k) ? "available" : i.value ? I.value.has(k) ? "available" : "unavailable" : "checking";
  }
  function me(v) {
    const k = new Map(p.value.map((S) => [H(S), S]));
    for (const S of v) {
      const T = H(S);
      T && !k.has(T) && k.set(T, S);
    }
    p.value = Array.from(k.values());
  }
  async function Ce() {
    const v = await e.listDependencies({ includeEntries: !1, includeMigrations: !1 });
    m.value = v.dependencies || [], h.value = v.modules || [], g.value = vo(
      v.dependencies || [],
      v.modules || []
    ), r.value = !0;
  }
  async function Se() {
    const v = [];
    for (let k = 0; ; k += gt) {
      const { data: S } = await Xe.get("/api/v1/keeper/registry/entries", {
        params: { kind: "registry.entry", "meta.type": Pt, limit: gt, offset: k }
      });
      for (const T of Array.isArray(S?.entries) ? S.entries : []) {
        const j = T && typeof T == "object" ? T.id : void 0;
        typeof j == "string" && j && v.push(j);
      }
      if (S?.has_more !== !0) return v;
    }
  }
  async function Ke() {
    try {
      const v = await Se(), k = [], S = await Promise.all(v.map(async (T) => {
        try {
          const { data: j } = await Xe.get("/api/v1/keeper/registry/entry", { params: { id: T } });
          if (j?.entry) return j.entry;
        } catch {
        }
        return k.push(T), null;
      }));
      u.value = Bo(S.filter(Boolean)), k.length ? a.value = `Some setup offers could not be read: ${k.sort().join(", ")}.` : a.value = u.value.length ? "" : "No setup offers are declared. You can still browse the catalog.";
    } catch (v) {
      u.value = [], a.value = ce(v, "Setup offers could not be loaded. You can still browse the catalog.");
    }
  }
  async function Fe(v) {
    y.value = v.authenticated && v.expired !== !0 ? v.orgs || [] : [];
    const k = await Promise.all(y.value.map((S) => String(S.name || "").trim()).filter(Boolean).map((S) => e.fetchAllByKeyword(S).catch(() => [])));
    for (const S of k) me(S);
  }
  async function Ae() {
    const v = new Set(p.value.map(H)), k = [];
    for (const [T, j] of _.value)
      (j ? !q.value.has(T) : !v.has(T)) && k.push([T, j]);
    const S = await Promise.all(k.map(([T, j]) => {
      const qe = T.split("/").pop() || T;
      return e.browseModules({ query: qe, pageSize: 100, ...j ? { visibility: "public" } : {} }).then((De) => (De.items || []).filter((je) => H(je) === T)).catch(() => []);
    }));
    for (const T of S) me(T);
  }
  async function ne(v, k) {
    me(await v), await Fe(await k), await Ae();
  }
  async function Ve() {
    o.value = !0, i.value = !1, l.value = "", p.value = [];
    const v = e.fetchAllByKeyword(["kickside", "kickside-plugin"]), k = e.authStatus().catch(() => ({ success: !0, authenticated: !1 })), S = Ce().catch((j) => {
      l.value = ce(j, "Installed modules could not be read.");
    }), T = Ke().finally(() => {
      o.value = !1;
    });
    Z = Promise.all([T, S]).then(() => ne(v, k)).catch((j) => {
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
    installedDependencies: m,
    installedModules: h,
    organizations: y,
    installedCount: B,
    tokens: ae,
    browseTokens: re,
    available: E,
    selectableCandidates: A,
    catalogGroups: M,
    matchingGroups: K,
    browseGroups: P,
    browseResultCount: D,
    workspaceComponents: Y,
    apiMessage: ce,
    candidateKey: H,
    candidateById: ie,
    queuedLabel: fe,
    availability: $e,
    mergeCandidates: me,
    loadInstalled: Ce,
    load: Ve,
    whenCatalogReady: Be
  };
}
function Oo({ hub: e, emit: t, prompt: n, tokens: o, catalogGroups: a, matchingGroups: s, workspaceComponents: i, mergeCandidates: l, addQueued: r, apiMessage: u, error: p }) {
  const g = O(!1), m = O(null);
  let h = null;
  async function y() {
    if (g.value) return;
    const _ = o.value.slice(0, 6);
    if (_.length) {
      g.value = !0, p.value = "";
      try {
        const E = await Promise.all(_.map((A) => e.browseModules({ query: A, pageSize: 100 }).then((I) => I.items || []).catch(() => [])));
        for (const A of E) l(A);
        const V = a.value.flatMap((A) => A.modules), q = await ae(V);
        if (q.status !== "success") {
          m.value = {
            tone: "warning",
            message: q.message || "AI recommendations are unavailable. You can match the live catalog or browse packages."
          };
          return;
        }
        if (!q.ids.length) {
          m.value = { tone: "info", message: "AI did not find a suitable package in the live catalog." };
          return;
        }
        r(q.ids), m.value = {
          tone: "success",
          message: `${q.ids.length} package${q.ids.length === 1 ? "" : "s"} added to your selection. Review the list, then install when ready.`
        };
      } catch (E) {
        m.value = { tone: "warning", message: u(E, "AI recommendations are unavailable.") };
      } finally {
        g.value = !1;
      }
    }
  }
  function B() {
    return n.value.trim();
  }
  function Z(_, E) {
    if (Array.isArray(_)) return { status: "success", ids: ft(_, E) };
    if (!_ || typeof _ != "object") return { status: "error", ids: [], message: "The recommendation service returned an invalid response." };
    const V = _;
    if (V.success === !0) return { status: "success", ids: ft(V.component_ids, E) };
    const q = typeof V.error == "string" && V.error.trim() ? V.error.trim() : "AI recommendations are unavailable.";
    return { status: V.code === "MODEL_UNAVAILABLE" ? "unavailable" : "error", ids: [], message: q };
  }
  async function ae(_) {
    const E = po(_), V = E.map((A) => A.component);
    if (!V.length) return { status: "error", ids: [], message: "No installable catalog packages are available." };
    h && h.abort();
    const q = new AbortController();
    return h = q, new Promise((A) => {
      let I = !1, M = !1;
      const K = (D) => {
        I || (I = !0, clearTimeout(P), h === q && (h = null), A(Z(D, V)));
      }, P = setTimeout(() => {
        q.abort(), K({ success: !1, code: "TIMEOUT", error: "AI recommendations timed out." });
      }, 8e3);
      t("instrumentRecommendations", {
        need: B(),
        candidate_ids: [...V],
        candidates: E,
        workspace_context: { configured_components: i.value },
        signal: q.signal,
        accept: () => {
          I || (M = !0);
        },
        respond: K
      }), M || K({ success: !1, code: "MODEL_UNAVAILABLE", error: "No configured AI model is available for this onboarding session." });
    });
  }
  function re() {
    const _ = wo(s.value);
    if (!_.length) {
      m.value = { tone: "info", message: "No catalog packages matched. Try another description or browse packages." };
      return;
    }
    r(_), m.value = {
      tone: "info",
      message: `${_.length} package${_.length === 1 ? "" : "s"} matched from catalog metadata and added to your selection.`
    };
  }
  function le() {
    h?.abort(), h = null;
  }
  return { searching: g, recommendationNotice: m, recommend: y, matchCatalog: re, abort: le };
}
const Po = 8e3;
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
      u || r.signal.aborted || n !== r || (u = !0, clearTimeout(m), o(l, h));
    }, m = setTimeout(() => {
      g({}), r.abort();
    }, Po);
    r.signal.addEventListener("abort", () => clearTimeout(m), { once: !0 }), e("instrumentModelCapabilities", {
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
function No(e, t) {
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
        await kt(e, s.value);
      } catch (r) {
        a.value = `${t(r, "Required setup did not finish.")} Run the setup again, or continue and finish it later in Settings, Modules.`;
      }
      await i(), o.value = !1;
    }
  }
  return { pending: n, finishing: o, setupError: a, runnable: s, refreshSetups: i, finishSetups: l };
}
var Mo = `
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
`, Eo = {
  root: {
    position: "relative"
  }
}, Ro = {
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
}, zo = Re.extend({
  name: "toggleswitch",
  style: Mo,
  classes: Ro,
  inlineStyles: Eo
}), Ko = {
  name: "BaseToggleSwitch",
  extends: un,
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
  style: zo,
  provide: function() {
    return {
      $pcToggleSwitch: this,
      $parentInstance: this
    };
  }
}, Mt = {
  name: "ToggleSwitch",
  extends: Ko,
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
}, Fo = ["data-p-checked", "data-p-disabled", "data-p"], Vo = ["id", "checked", "tabindex", "disabled", "readonly", "aria-checked", "aria-labelledby", "aria-label", "aria-invalid"], qo = ["data-p"], Do = ["data-p"];
function jo(e, t, n, o, a, s) {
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
  }, s.getPTOptions("input")), null, 16, Vo), c("div", U({
    class: e.cx("slider")
  }, s.getPTOptions("slider"), {
    "data-p": s.dataP
  }), [c("div", U({
    class: e.cx("handle")
  }, s.getPTOptions("handle"), {
    "data-p": s.dataP
  }), [Le(e.$slots, "handle", {
    checked: s.checked
  })], 16, Do)], 16, qo)], 16, Fo);
}
Mt.render = jo;
const Wo = ["aria-pressed", "aria-controls", "disabled"], Uo = { class: "obm-offer-icon" }, Ho = { class: "obm-offer-copy" }, Go = { class: "obm-offer-title" }, Qo = { class: "obm-offer-promise" }, Yo = {
  key: 0,
  class: "obm-offer-hint"
}, Xo = { class: "obm-offer-state" }, Zo = ["id"], Jo = ["aria-label"], ea = { class: "obm-addon-copy" }, ta = { class: "obm-addon-title" }, na = {
  key: 0,
  class: "obm-addon-desc"
}, oa = ["for"], aa = { class: "obm-addon-title" }, sa = {
  key: 0,
  class: "obm-addon-desc"
}, ia = ["id"], ra = { class: "obm-choice-title" }, la = {
  key: 0,
  class: "obm-choice-desc"
}, ca = { class: "obm-choice-options" }, da = ["name", "value", "checked", "disabled", "onChange"], ua = { key: 0 }, ba = { class: "obm-choice-option is-later" }, fa = ["name", "checked", "disabled", "onChange"], pa = /* @__PURE__ */ ke({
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
    const n = e, o = t, a = C(() => to(n.profile, n.selection, n.installed)), s = C(() => n.selection.offers.includes(n.profile.id)), i = C(() => n.profile.addons.length > 0 || n.profile.chooseOne.length > 0), l = C(() => ({ selected: "Selected", installed: "Installed", add: "Add" })[a.value]), r = C(() => ({
      selected: "tabler:circle-check-filled",
      installed: "tabler:circle-check",
      add: "tabler:circle-plus"
    })[a.value]), u = C(() => [
      ...n.profile.addons.map((m) => m.title || m.component),
      ...n.profile.chooseOne.map((m) => m.title)
    ].join(" · ")), p = C(() => `obm-offer-${n.profile.id}`);
    function g(m) {
      const h = Bt(m, n.capabilities);
      return h.available ? "" : h.reason === "checking" ? `Checking for a ${h.capability} model` : h.reason === "unchecked" ? `Could not check for a ${h.capability} model` : `Needs a ${h.capability} model`;
    }
    return (m, h) => (d(), f("li", {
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
        c("span", Uo, [
          L(b(N), {
            icon: e.profile.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ]),
        c("span", Ho, [
          c("span", Go, w(e.profile.title), 1),
          c("span", Qo, w(e.profile.description), 1),
          i.value && !s.value ? (d(), f("span", Yo, "Optional: " + w(u.value), 1)) : x("", !0)
        ]),
        c("span", Xo, [
          L(b(N), {
            icon: r.value,
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          J(" " + w(l.value), 1)
        ])
      ], 8, Wo),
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
              c("span", ea, [
                c("span", ta, w(y.title || y.component), 1),
                y.description ? (d(), f("span", na, w(y.description), 1)) : x("", !0)
              ]),
              h[1] || (h[1] = c("span", { class: "obm-tag is-installed kx-tag-sm" }, "Installed", -1))
            ], 64)) : (d(), f(G, { key: 1 }, [
              c("label", {
                class: "obm-addon-copy",
                for: `${p.value}-${y.component}`
              }, [
                c("span", aa, w(y.title || y.component), 1),
                y.description ? (d(), f("span", sa, w(y.description), 1)) : x("", !0),
                g(y) ? (d(), f("span", {
                  key: 1,
                  id: `${p.value}-${y.component}-gate`,
                  class: "obm-tag is-gated kx-tag-sm"
                }, [
                  L(b(N), {
                    icon: "tabler:eye-off",
                    "aria-hidden": "true"
                  }),
                  J(" " + w(g(y)), 1)
                ], 8, ia)) : x("", !0)
              ], 8, oa),
              L(b(Mt), {
                "input-id": `${p.value}-${y.component}`,
                "model-value": b(It)(e.selection, e.profile.id, y.component) && !g(y),
                disabled: e.disabled || !!g(y),
                "aria-describedby": g(y) ? `${p.value}-${y.component}-gate` : void 0,
                "onUpdate:modelValue": (B) => o("addon", y.component)
              }, null, 8, ["input-id", "model-value", "disabled", "aria-describedby", "onUpdate:modelValue"])
            ], 64))
          ]))), 128))
        ], 8, Jo)) : x("", !0),
        (d(!0), f(G, null, ee(e.profile.chooseOne, (y) => (d(), f("fieldset", {
          key: y.id,
          class: "obm-choice"
        }, [
          c("legend", null, [
            c("span", ra, w(y.title), 1),
            y.description ? (d(), f("span", la, w(y.description), 1)) : x("", !0)
          ]),
          c("div", ca, [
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
              }, null, 40, da),
              c("span", null, [
                J(w(B.title || B.component) + " ", 1),
                B.description ? (d(), f("small", ua, w(B.description), 1)) : x("", !0)
              ])
            ]))), 128)),
            c("label", ba, [
              c("input", {
                type: "radio",
                name: `${p.value}-${y.id}`,
                value: "",
                checked: !b(et)(e.selection, e.profile.id, y.id),
                disabled: e.disabled,
                onChange: (B) => o("choose", y.id, null)
              }, null, 40, fa),
              h[2] || (h[2] = c("span", null, "Choose later", -1))
            ])
          ])
        ]))), 128))
      ], 8, Zo)) : x("", !0)
    ], 2));
  }
}), ha = { class: "obm-connections" }, ga = { class: "obm-panel-intro" }, ma = ["aria-labelledby"], va = ["id"], ya = { class: "obm-apps" }, wa = { class: "obm-app-copy" }, ka = { class: "obm-app-title" }, $a = {
  key: 0,
  class: "obm-app-desc"
}, Ca = {
  key: 0,
  class: "obm-tag is-installed kx-tag-sm"
}, Sa = {
  key: 0,
  class: "obm-tag is-account kx-tag-sm"
}, Aa = ["aria-pressed", "aria-label", "disabled", "onClick"], Ta = /* @__PURE__ */ ke({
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
    return (i, l) => (d(), f("div", ha, [
      c("p", ga, [
        L(b(N), {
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
          L(b(N), {
            icon: r.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          J(" " + w(r.title), 1)
        ], 8, va),
        c("ul", ya, [
          (d(!0), f(G, null, ee(r.apps, (p) => (d(), f("li", {
            key: p.component,
            class: "obm-app"
          }, [
            c("span", wa, [
              c("span", ka, w(p.title || p.component), 1),
              p.description ? (d(), f("span", $a, w(p.description), 1)) : x("", !0)
            ]),
            b(ze)(e.installed, p.component) ? (d(), f("span", Ca, "Installed")) : (d(), f(G, { key: 1 }, [
              r.needsAccount ? (d(), f("span", Sa, "Needs an account")) : x("", !0),
              c("button", {
                type: "button",
                class: oe(["obm-app-add kx-btn sm", s(p.component) ? "kx-btn-soft" : "kx-btn-ghost"]),
                "aria-pressed": s(p.component),
                "aria-label": `${s(p.component) ? "Remove" : "Add"} ${p.title || p.component}`,
                disabled: e.disabled,
                onClick: (g) => o("toggle", p.component)
              }, [
                L(b(N), {
                  icon: s(p.component) ? "tabler:check" : "tabler:plus",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                J(" " + w(s(p.component) ? "Added" : "Add"), 1)
              ], 10, Aa)
            ], 64))
          ]))), 128))
        ])
      ], 8, ma))), 128))
    ]));
  }
}), xa = { class: "obm-browse" }, La = ["aria-busy"], Ba = { class: "obm-search" }, Ia = ["disabled"], Oa = ["disabled"], Pa = { class: "obm-browse-search" }, _a = { class: "obm-browse-count" }, Na = {
  key: 0,
  class: "obm-empty"
}, Ma = {
  key: 1,
  class: "obm-groups"
}, Ea = { class: "obm-group-head" }, Ra = { class: "obm-package-list" }, za = { class: "obm-package-icon" }, Ka = { class: "obm-package-body" }, Fa = { class: "obm-package-title" }, Va = {
  key: 0,
  class: "obm-private"
}, qa = ["aria-pressed", "aria-label", "disabled", "onClick"], Da = {
  key: 2,
  class: "obm-empty"
}, ja = { key: 0 }, Wa = /* @__PURE__ */ ke({
  __name: "OnboardBrowse",
  props: /* @__PURE__ */ ct({
    groups: {},
    resultCount: {},
    ready: { type: Boolean },
    searching: { type: Boolean },
    canRecommend: { type: Boolean },
    notice: {},
    disabled: { type: Boolean },
    isPicked: { type: Function }
  }, {
    prompt: { required: !0 },
    promptModifiers: {},
    query: { required: !0 },
    queryModifiers: {}
  }),
  emits: /* @__PURE__ */ ct(["recommend", "matchCatalog", "toggle"], ["update:prompt", "update:query"]),
  setup(e, { emit: t }) {
    const n = rt(e, "prompt"), o = rt(e, "query"), a = t;
    return (s, i) => (d(), f("div", xa, [
      c("div", {
        class: "obm-prompt",
        "aria-busy": e.searching
      }, [
        i[6] || (i[6] = c("label", { for: "obm-need" }, "Recommend packages", -1)),
        c("div", Ba, [
          L(b(N), {
            icon: "tabler:sparkles",
            "aria-hidden": "true"
          }),
          ue(c("input", {
            id: "obm-need",
            "onUpdate:modelValue": i[0] || (i[0] = (l) => n.value = l),
            placeholder: "Describe what this workspace should do",
            onKeydown: i[1] || (i[1] = Qt(Yt((l) => a("recommend"), ["prevent"]), ["enter"]))
          }, null, 544), [
            [lt, n.value]
          ]),
          c("button", {
            type: "button",
            class: "kx-btn kx-btn-primary sm",
            disabled: e.searching || !e.canRecommend || e.disabled,
            onClick: i[2] || (i[2] = (l) => a("recommend"))
          }, [
            L(b(N), {
              icon: e.searching ? "tabler:loader-2" : "tabler:sparkles",
              class: oe({ spin: e.searching }),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"]),
            J(" " + w(e.searching ? "Finding packages…" : "Recommend"), 1)
          ], 8, Ia)
        ]),
        i[7] || (i[7] = c("span", null, "AI picks only from installable packages and adds them to your setup.", -1)),
        e.notice ? (d(), f("div", {
          key: 0,
          class: oe(["obm-recommendation-result", `is-${e.notice.tone}`]),
          role: "status"
        }, [
          c("span", null, w(e.notice.message), 1),
          e.notice.tone === "warning" ? (d(), f("button", {
            key: 0,
            type: "button",
            disabled: e.disabled,
            onClick: i[3] || (i[3] = (l) => a("matchCatalog"))
          }, "Match catalog instead", 8, Oa)) : x("", !0)
        ], 2)) : x("", !0)
      ], 8, La),
      c("div", Pa, [
        L(b(N), {
          icon: "tabler:search",
          "aria-hidden": "true"
        }),
        ue(c("input", {
          "onUpdate:modelValue": i[4] || (i[4] = (l) => o.value = l),
          type: "search",
          placeholder: "Search packages",
          "aria-label": "Search available packages"
        }, null, 512), [
          [lt, o.value]
        ]),
        c("span", _a, w(e.ready ? `${e.resultCount} available` : "Loading"), 1),
        o.value ? (d(), f("button", {
          key: 0,
          type: "button",
          "aria-label": "Clear package search",
          onClick: i[5] || (i[5] = (l) => o.value = "")
        }, [
          L(b(N), {
            icon: "tabler:x",
            "aria-hidden": "true"
          })
        ])) : x("", !0)
      ]),
      e.ready ? e.groups.length ? (d(), f("div", Ma, [
        (d(!0), f(G, null, ee(e.groups, (l) => (d(), f("section", {
          key: l.id,
          class: "obm-group"
        }, [
          c("div", Ea, [
            L(b(N), {
              icon: l.private ? "tabler:lock" : l.id === "official" ? "tabler:rosette-discount-check" : "tabler:packages",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            c("h3", null, w(l.title), 1),
            c("span", null, w(l.modules.length), 1)
          ]),
          c("ul", Ra, [
            (d(!0), f(G, null, ee(l.modules, (r) => (d(), f("li", {
              key: b(te)(r),
              class: "obm-package-row",
              style: vt({ "--module-accent": b(bn)(r) })
            }, [
              c("div", za, [
                L(b(N), {
                  icon: b(fn)(r),
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              c("div", Ka, [
                c("div", Fa, [
                  c("strong", null, w(b(se)(r)), 1),
                  b(we)(r) ? (d(), f("span", Va, "private")) : x("", !0)
                ]),
                c("code", null, w(b(te)(r)), 1),
                c("p", null, w(r.description || "No description provided."), 1)
              ]),
              c("button", {
                type: "button",
                class: oe(["kx-btn sm", e.isPicked(r) ? "kx-btn-soft" : "kx-btn-ghost"]),
                "aria-pressed": e.isPicked(r),
                "aria-label": `${e.isPicked(r) ? "Remove" : "Add"} ${b(se)(r)}`,
                disabled: e.disabled,
                onClick: (u) => a("toggle", r)
              }, [
                L(b(N), {
                  icon: e.isPicked(r) ? "tabler:check" : "tabler:plus",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                J(" " + w(e.isPicked(r) ? "Added" : "Add"), 1)
              ], 10, qa)
            ], 4))), 128))
          ])
        ]))), 128))
      ])) : (d(), f("div", Da, [
        L(b(N), {
          icon: "tabler:package-off",
          "aria-hidden": "true"
        }),
        c("strong", null, w(o.value ? "No packages match this search" : "Everything available is already installed"), 1),
        o.value ? (d(), f("span", ja, "Try another name or clear the search.")) : x("", !0)
      ])) : (d(), f("div", Na, [
        L(b(N), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        i[8] || (i[8] = c("span", null, "Loading the Hub catalog", -1))
      ]))
    ]));
  }
}), Ua = { class: "obm-review-head" }, Ha = {
  class: "obm-review-summary",
  "aria-live": "polite"
}, Ga = ["aria-expanded", "aria-label"], Qa = ["aria-valuenow"], Ya = {
  id: "obm-review-details",
  class: "obm-review-details"
}, Xa = {
  key: 0,
  class: "obm-review-block",
  "aria-label": "Already included"
}, Za = { class: "obm-review-included" }, Ja = {
  key: 1,
  class: "obm-review-block",
  "aria-label": "Install progress"
}, es = { class: "obm-review-list" }, ts = { class: "obm-review-name" }, ns = {
  key: 0,
  class: "obm-review-error"
}, os = {
  key: 2,
  class: "obm-review-block",
  "aria-label": "Packages that will install"
}, as = {
  key: 0,
  class: "obm-review-list"
}, ss = { class: "obm-review-name" }, is = {
  key: 1,
  class: "obm-review-empty"
}, rs = {
  key: 3,
  class: "obm-review-block is-missing",
  "aria-label": "Not available"
}, ls = { class: "obm-review-list" }, cs = { class: "obm-review-name" }, ds = {
  key: 4,
  class: "obm-review-block",
  "aria-label": "Required setup"
}, us = {
  key: 0,
  class: "obm-review-error",
  role: "alert"
}, bs = {
  key: 1,
  class: "obm-review-list"
}, fs = { class: "obm-review-name" }, ps = ["disabled"], hs = {
  key: 5,
  class: "obm-review-note"
}, gs = {
  key: 6,
  class: "obm-review-note is-warn",
  role: "status"
}, ms = ["disabled"], vs = {
  key: 1,
  class: "obm-review-foot"
}, ys = /* @__PURE__ */ ke({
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
    return (g, m) => (d(), f("aside", {
      class: oe(["obm-review", { "is-expanded": a.value }]),
      "aria-labelledby": "obm-review-title"
    }, [
      c("div", Ua, [
        m[3] || (m[3] = c("h2", { id: "obm-review-title" }, "Your setup", -1)),
        c("span", Ha, w(r.value), 1),
        c("button", {
          type: "button",
          class: "obm-review-toggle kx-iconbtn sm",
          "aria-expanded": a.value,
          "aria-controls": "obm-review-details",
          "aria-label": a.value ? "Hide setup details" : "Show setup details",
          onClick: m[0] || (m[0] = (h) => a.value = !a.value)
        }, [
          L(b(N), {
            icon: a.value ? "tabler:chevron-down" : "tabler:chevron-up",
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ], 8, Ga)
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
          style: vt({ width: `${l.value}%` })
        }, null, 4)
      ], 8, Qa)) : x("", !0),
      c("div", Ya, [
        e.included.length ? (d(), f("section", Xa, [
          m[4] || (m[4] = c("h3", null, "Already included", -1)),
          c("p", Za, w(e.included.join(", ")), 1)
        ])) : x("", !0),
        e.ledger.length ? (d(), f("section", Ja, [
          c("h3", null, w(e.running ? "Installing" : "Install results"), 1),
          c("ul", es, [
            (d(!0), f(G, null, ee(e.ledger, (h) => (d(), f("li", {
              key: h.component,
              class: oe(`is-${h.status}`)
            }, [
              L(b(N), {
                icon: u[h.status],
                class: oe({ spin: h.status === "installing" }),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              c("span", ts, [
                J(w(h.label) + " ", 1),
                h.message ? (d(), f("small", ns, w(h.message), 1)) : x("", !0)
              ]),
              c("em", null, w(p[h.status]), 1)
            ], 2))), 128))
          ])
        ])) : (d(), f("section", os, [
          m[5] || (m[5] = c("h3", null, "Will install", -1)),
          s.value.length ? (d(), f("ul", as, [
            (d(!0), f(G, null, ee(s.value, (h) => (d(), f("li", {
              key: h.component
            }, [
              L(b(N), {
                icon: "tabler:package",
                "aria-hidden": "true"
              }),
              c("span", ss, w(h.label), 1)
            ]))), 128))
          ])) : (d(), f("p", is, "Pick an offer, an app or a package."))
        ])),
        i.value.length ? (d(), f("section", rs, [
          m[6] || (m[6] = c("h3", null, "Not found in the Hub catalog", -1)),
          c("ul", ls, [
            (d(!0), f(G, null, ee(i.value, (h) => (d(), f("li", {
              key: h.component
            }, [
              L(b(N), {
                icon: "tabler:alert-triangle",
                "aria-hidden": "true"
              }),
              c("span", cs, [
                J(w(h.label), 1),
                c("small", null, w(h.component) + " will not install", 1)
              ])
            ]))), 128))
          ])
        ])) : x("", !0),
        e.setups.length || e.setupError ? (d(), f("section", ds, [
          m[7] || (m[7] = c("h3", null, "Required setup", -1)),
          e.setupError ? (d(), f("p", us, w(e.setupError), 1)) : x("", !0),
          e.setups.length ? (d(), f("ul", bs, [
            (d(!0), f(G, null, ee(e.setups, (h) => (d(), f("li", {
              key: h.requirement
            }, [
              L(b(N), {
                icon: e.finishingSetups ? "tabler:loader-2" : "tabler:settings",
                class: oe({ spin: e.finishingSetups }),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              c("span", fs, [
                J(w(h.title), 1),
                c("small", null, w(h.error || h.descriptor || h.requirement), 1)
              ])
            ]))), 128))
          ])) : x("", !0),
          e.canFinishSetups ? (d(), f("button", {
            key: 2,
            type: "button",
            class: "kx-btn kx-btn-secondary obm-review-setup",
            disabled: e.finishingSetups || e.running,
            onClick: m[1] || (m[1] = (h) => o("finishSetups"))
          }, [
            L(b(N), {
              icon: e.finishingSetups ? "tabler:loader-2" : "tabler:player-play",
              class: oe({ spin: e.finishingSetups }),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"]),
            J(" " + w(e.finishingSetups ? "Running setup" : "Finish setup"), 1)
          ], 8, ps)) : x("", !0)
        ])) : x("", !0),
        e.checking ? (d(), f("p", hs, [
          L(b(N), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          m[8] || (m[8] = J(" Checking the Hub catalog ", -1))
        ])) : x("", !0),
        e.notice ? (d(), f("p", gs, w(e.notice), 1)) : x("", !0)
      ]),
      c("button", {
        type: "button",
        class: "obm-review-action kx-btn kx-btn-primary",
        disabled: e.action.disabled,
        onClick: m[2] || (m[2] = (h) => o("action"))
      }, [
        L(b(N), {
          icon: e.action.icon,
          class: oe({ spin: e.running }),
          "aria-hidden": "true"
        }, null, 8, ["icon", "class"]),
        J(" " + w(e.action.label), 1)
      ], 8, ms),
      s.value.length && !e.total ? (d(), f("p", vs, "Nothing installs until you confirm.")) : x("", !0)
    ], 2));
  }
}), ws = { class: "obm" }, ks = {
  key: 0,
  class: "obm-error",
  role: "alert"
}, $s = {
  key: 1,
  class: "obm-note"
}, Cs = { class: "obm-layout" }, Ss = { class: "obm-main" }, As = {
  id: "obm-panel-offers",
  role: "tabpanel",
  "aria-label": "What you want to do",
  class: "obm-panel"
}, Ts = {
  key: 0,
  class: "obm-offers",
  "aria-hidden": "true"
}, xs = {
  key: 1,
  class: "obm-offers",
  "aria-label": "Offers"
}, Ls = {
  id: "obm-panel-connections",
  role: "tabpanel",
  "aria-label": "Connect apps",
  class: "obm-panel"
}, Bs = {
  id: "obm-panel-browse",
  role: "tabpanel",
  "aria-label": "Browse everything",
  class: "obm-panel"
}, Is = { class: "obm-foot" }, Os = ["disabled"], Rs = /* @__PURE__ */ ke({
  __name: "OnboardRecommendations",
  setup(e) {
    const t = Hn(), n = pn(Xe), o = O(""), a = O(""), s = O("offers"), i = O(Lt()), l = Io({ hub: n, prompt: o, browseQuery: a }), {
      profilesLoading: r,
      profileError: u,
      error: p,
      catalogReady: g,
      catalogError: m,
      profiles: h,
      installed: y,
      installedState: B,
      installedCount: Z,
      tokens: ae,
      selectableCandidates: re,
      catalogGroups: le,
      matchingGroups: _,
      browseGroups: E,
      browseResultCount: V,
      workspaceComponents: q,
      apiMessage: A,
      candidateKey: I,
      candidateById: M,
      queuedLabel: K,
      availability: P,
      mergeCandidates: D,
      loadInstalled: Y,
      load: ge,
      whenCatalogReady: ce
    } = l, H = _o(t), ie = H.capabilities, de = C(() => h.value.filter(($) => $.placement === "offer")), fe = C(() => h.value.filter(($) => $.placement === "connection")), $e = C(() => h.value.filter(($) => $.placement === "included")), me = C(() => fe.value.reduce(($, R) => $ + R.packages.length, 0)), Ce = C(() => no(h.value, i.value, B.value, ie.value)), Se = C(() => Ce.value.map(($) => ({
      component: $.component,
      label: $.title || K($.component),
      availability: P($.component)
    }))), Ke = C(() => new Map(Ce.value.map(($) => [$.component.toLowerCase(), $.parameters]))), Fe = so({
      hub: n,
      installed: y,
      installedCount: Z,
      error: p,
      selectableCandidates: () => re.value,
      candidateKey: I,
      candidateById: M,
      queuedLabel: K,
      profileParameters: ($) => Ke.value.get($.toLowerCase()),
      loadInstalled: Y,
      apiMessage: A
    }), { queue: Ae, advancing: ne, queueCompleted: Ve, queueTotal: Be, queueLedger: v, resetRunProgress: k, startQueue: S } = Fe, T = No(n, A), { pending: j, finishing: qe, setupError: De, runnable: je, finishSetups: Et } = T, st = Oo({
      hub: n,
      emit: t,
      prompt: o,
      tokens: ae,
      catalogGroups: le,
      matchingGroups: _,
      workspaceComponents: q,
      mergeCandidates: D,
      addQueued: ($) => ve(eo(i.value, $.map(qt))),
      apiMessage: A,
      error: p
    }), { searching: Rt, recommendationNotice: zt, recommend: Kt, matchCatalog: Ft } = st, it = C(() => v.value.some(($) => $.status === "failed")), We = C(() => Ae.value.length > 0), Vt = C(() => {
      if (ne.value) return { label: "Installing…", icon: "tabler:loader-2", disabled: !0 };
      if (We.value && it.value) return { label: "Retry failed", icon: "tabler:refresh", disabled: !1 };
      if (We.value) {
        const $ = Ae.value.length;
        return { label: `Install ${$} package${$ === 1 ? "" : "s"}`, icon: "tabler:download", disabled: !1 };
      }
      return { label: "Continue", icon: "tabler:arrow-right", disabled: r.value };
    });
    function qt($) {
      const R = M($);
      return R ? te(R).trim() : $;
    }
    function Ie() {
      ne.value || (Ae.value = Se.value.filter(($) => $.availability !== "unavailable").map(($) => $.component));
    }
    function ve($) {
      ne.value || (i.value = $, k(), Ie());
    }
    Xt(Se, () => {
      !ne.value && !Be.value && Ie();
    });
    async function Dt() {
      ne.value || (await ce(), it.value || Ie(), await S(), await T.refreshSetups());
    }
    function jt() {
      const $ = oo(h.value, i.value);
      t("done", {
        status: Z.value === 0 && $.length === 0 ? "skipped" : "completed",
        installed_count: Z.value,
        ...$.length === 1 ? { profile: $[0] } : {},
        ...$.length ? { profiles: $ } : {}
      });
    }
    function Wt() {
      We.value ? Dt() : jt();
    }
    function Ut($) {
      const R = I($);
      return i.value.extras.some((z) => z.toLowerCase() === R);
    }
    async function Ht() {
      await ge(), i.value = Gn(h.value), Ie(), H.request(de.value.flatMap(($) => $.addons.flatMap((R) => R.needsModel ? [R.needsModel] : [])));
    }
    return Zt(() => {
      Ht(), T.refreshSetups();
    }), Jt(() => {
      st.abort(), H.abort();
    }), ($, R) => (d(), f("div", ws, [
      b(p) ? (d(), f("div", ks, [
        L(b(N), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        c("span", null, w(b(p)), 1)
      ])) : x("", !0),
      b(u) ? (d(), f("div", $s, [
        L(b(N), {
          icon: "tabler:info-circle",
          "aria-hidden": "true"
        }),
        c("span", null, w(b(u)), 1)
      ])) : x("", !0),
      c("div", Cs, [
        c("div", Ss, [
          L(Un, {
            value: s.value,
            label: "Ways to choose modules",
            items: [
              { value: "offers", label: "What you want to do", count: de.value.length, controls: "obm-panel-offers" },
              { value: "connections", label: "Connect apps", count: me.value, controls: "obm-panel-connections" },
              { value: "browse", label: "Browse everything", controls: "obm-panel-browse" }
            ],
            "onUpdate:value": R[0] || (R[0] = (z) => s.value = z)
          }, null, 8, ["value", "items"]),
          ue(c("div", As, [
            b(r) ? (d(), f("ul", Ts, [
              (d(), f(G, null, ee(4, (z) => c("li", {
                key: z,
                class: "obm-offer is-skeleton km-skel"
              })), 64))
            ])) : (d(), f("ul", xs, [
              (d(!0), f(G, null, ee(de.value, (z) => (d(), ye(pa, {
                key: z.id,
                profile: z,
                selection: i.value,
                installed: b(B),
                capabilities: b(ie),
                disabled: b(ne),
                onToggle: (Oe) => ve(b(Qn)(i.value, z.id)),
                onAddon: (Oe) => ve(b(Yn)(i.value, z.id, Oe)),
                onChoose: (Oe, Gt) => ve(b(Xn)(i.value, z.id, Oe, Gt))
              }, null, 8, ["profile", "selection", "installed", "capabilities", "disabled", "onToggle", "onAddon", "onChoose"]))), 128))
            ]))
          ], 512), [
            [Ue, s.value === "offers"]
          ]),
          ue(c("div", Ls, [
            L(Ta, {
              profiles: fe.value,
              selection: i.value,
              installed: b(B),
              disabled: b(ne),
              onToggle: R[1] || (R[1] = (z) => ve(b(Zn)(i.value, z)))
            }, null, 8, ["profiles", "selection", "installed", "disabled"])
          ], 512), [
            [Ue, s.value === "connections"]
          ]),
          ue(c("div", Bs, [
            L(Wa, {
              prompt: o.value,
              "onUpdate:prompt": R[2] || (R[2] = (z) => o.value = z),
              query: a.value,
              "onUpdate:query": R[3] || (R[3] = (z) => a.value = z),
              groups: b(E),
              "result-count": b(V),
              ready: b(g),
              searching: b(Rt),
              "can-recommend": b(ae).length > 0,
              notice: b(zt),
              disabled: b(ne),
              "is-picked": Ut,
              onRecommend: b(Kt),
              onMatchCatalog: b(Ft),
              onToggle: R[4] || (R[4] = (z) => ve(b(Jn)(i.value, b(te)(z))))
            }, null, 8, ["prompt", "query", "groups", "result-count", "ready", "searching", "can-recommend", "notice", "disabled", "onRecommend", "onMatchCatalog"])
          ], 512), [
            [Ue, s.value === "browse"]
          ]),
          c("div", Is, [
            c("button", {
              type: "button",
              class: "obm-back",
              disabled: b(ne),
              onClick: R[5] || (R[5] = (z) => b(t)("back", void 0))
            }, "‹ Back", 8, Os)
          ])
        ]),
        L(ys, {
          included: $e.value.map((z) => z.title),
          rows: Se.value,
          checking: !b(g),
          notice: b(m),
          running: b(ne),
          ledger: b(v),
          completed: b(Ve),
          total: b(Be),
          action: Vt.value,
          setups: b(j),
          "setup-error": b(De),
          "finishing-setups": b(qe),
          "can-finish-setups": b(je).length > 0,
          onAction: Wt,
          onFinishSetups: b(Et)
        }, null, 8, ["included", "rows", "checking", "notice", "running", "ledger", "completed", "total", "action", "setups", "setup-error", "finishing-setups", "can-finish-setups", "onFinishSetups"])
      ])
    ]));
  }
});
export {
  Rs as default
};
//# sourceMappingURL=OnboardRecommendations-DRq3P9c6.js.map
