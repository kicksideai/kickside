import { B as Z, R as Jt, s as nt, f as lt, k as mn, b as Wn, Q as Bt, z as It, a as Ft, c as Rt, T as Hn, C as Gn, K as _t, v as qn, V as dn, d as yn, e as Kt, u as Zn, P as Jn } from "./wc-runtime-DZjbiMMb.js";
import { mergeProps as w, resolveDirective as Qt, withDirectives as vt, openBlock as r, createBlock as x, resolveDynamicComponent as ut, withCtx as _, renderSlot as E, normalizeClass as tt, createElementBlock as s, createElementVNode as l, createCommentVNode as y, defineComponent as W, unref as i, createVNode as m, Fragment as rt, renderList as it, createTextVNode as I, toDisplayString as $, resolveComponent as un, getCurrentInstance as Qn, computed as L, createSlots as Yn, ref as z, onMounted as Xn, watch as Ut, onBeforeUnmount as te, nextTick as kn, useId as ne, withModifiers as mt, shallowRef as cn, onUnmounted as ee, vShow as pn } from "vue";
import { Icon as K } from "@iconify/vue";
import { loadByTagName as oe, api as at, host as $n } from "@wippy-fe/proxy";
var ae = {
  root: function(n) {
    var e = n.instance, o = n.props;
    return ["p-tab", {
      "p-tab-active": e.active,
      "p-disabled": o.disabled
    }];
  }
}, re = Z.extend({
  name: "tab",
  classes: ae
}), ie = {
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
  style: re,
  provide: function() {
    return {
      $pcTab: this,
      $parentInstance: this
    };
  }
}, wn = {
  name: "Tab",
  extends: ie,
  inheritAttrs: !1,
  inject: ["$pcTabs", "$pcTabList"],
  methods: {
    onFocus: function() {
      this.$pcTabs.selectOnFocus && this.changeActiveValue();
    },
    onClick: function() {
      this.changeActiveValue();
    },
    onKeydown: function(n) {
      switch (n.code) {
        case "ArrowRight":
          this.onArrowRightKey(n);
          break;
        case "ArrowLeft":
          this.onArrowLeftKey(n);
          break;
        case "Home":
          this.onHomeKey(n);
          break;
        case "End":
          this.onEndKey(n);
          break;
        case "PageDown":
          this.onPageDownKey(n);
          break;
        case "PageUp":
          this.onPageUpKey(n);
          break;
        case "Enter":
        case "NumpadEnter":
        case "Space":
          this.onEnterKey(n);
          break;
      }
    },
    onArrowRightKey: function(n) {
      var e = this.findNextTab(n.currentTarget);
      e ? this.changeFocusedTab(n, e) : this.onHomeKey(n), n.preventDefault();
    },
    onArrowLeftKey: function(n) {
      var e = this.findPrevTab(n.currentTarget);
      e ? this.changeFocusedTab(n, e) : this.onEndKey(n), n.preventDefault();
    },
    onHomeKey: function(n) {
      var e = this.findFirstTab();
      this.changeFocusedTab(n, e), n.preventDefault();
    },
    onEndKey: function(n) {
      var e = this.findLastTab();
      this.changeFocusedTab(n, e), n.preventDefault();
    },
    onPageDownKey: function(n) {
      this.scrollInView(this.findLastTab()), n.preventDefault();
    },
    onPageUpKey: function(n) {
      this.scrollInView(this.findFirstTab()), n.preventDefault();
    },
    onEnterKey: function(n) {
      this.changeActiveValue();
    },
    findNextTab: function(n) {
      var e = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1, o = e ? n : n.nextElementSibling;
      return o ? Bt(o, "data-p-disabled") || Bt(o, "data-pc-section") === "activebar" ? this.findNextTab(o) : It(o, '[data-pc-name="tab"]') : null;
    },
    findPrevTab: function(n) {
      var e = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1, o = e ? n : n.previousElementSibling;
      return o ? Bt(o, "data-p-disabled") || Bt(o, "data-pc-section") === "activebar" ? this.findPrevTab(o) : It(o, '[data-pc-name="tab"]') : null;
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
    changeFocusedTab: function(n, e) {
      Wn(e), this.scrollInView(e);
    },
    scrollInView: function(n) {
      var e;
      n == null || (e = n.scrollIntoView) === null || e === void 0 || e.call(n, {
        block: "nearest"
      });
    }
  },
  computed: {
    active: function() {
      var n;
      return mn((n = this.$pcTabs) === null || n === void 0 ? void 0 : n.d_value, this.value);
    },
    id: function() {
      var n;
      return "".concat((n = this.$pcTabs) === null || n === void 0 ? void 0 : n.$id, "_tab_").concat(this.value);
    },
    ariaControls: function() {
      var n;
      return "".concat((n = this.$pcTabs) === null || n === void 0 ? void 0 : n.$id, "_tabpanel_").concat(this.value);
    },
    attrs: function() {
      return w(this.asAttrs, this.a11yAttrs, this.ptmi("root", this.ptParams));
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
      return lt({
        active: this.active
      });
    }
  },
  directives: {
    ripple: Jt
  }
};
function le(t, n, e, o, u, a) {
  var v = Qt("ripple");
  return t.asChild ? E(t.$slots, "default", {
    key: 1,
    dataP: a.dataP,
    class: tt(t.cx("root")),
    active: a.active,
    a11yAttrs: a.a11yAttrs,
    onClick: a.onClick
  }) : vt((r(), x(ut(t.as), w({
    key: 0,
    class: t.cx("root"),
    "data-p": a.dataP,
    onClick: a.onClick
  }, a.attrs), {
    default: _(function() {
      return [E(t.$slots, "default")];
    }),
    _: 3
  }, 16, ["class", "data-p", "onClick"])), [[v]]);
}
wn.render = le;
var xn = {
  name: "ChevronLeftIcon",
  extends: Ft
};
function se(t) {
  return pe(t) || ce(t) || ue(t) || de();
}
function de() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function ue(t, n) {
  if (t) {
    if (typeof t == "string") return Mt(t, n);
    var e = {}.toString.call(t).slice(8, -1);
    return e === "Object" && t.constructor && (e = t.constructor.name), e === "Map" || e === "Set" ? Array.from(t) : e === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(e) ? Mt(t, n) : void 0;
  }
}
function ce(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function pe(t) {
  if (Array.isArray(t)) return Mt(t);
}
function Mt(t, n) {
  (n == null || n > t.length) && (n = t.length);
  for (var e = 0, o = Array(n); e < n; e++) o[e] = t[e];
  return o;
}
function be(t, n, e, o, u, a) {
  return r(), s("svg", w({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), se(n[0] || (n[0] = [l("path", {
    d: "M9.61296 13C9.50997 13.0005 9.40792 12.9804 9.3128 12.9409C9.21767 12.9014 9.13139 12.8433 9.05902 12.7701L3.83313 7.54416C3.68634 7.39718 3.60388 7.19795 3.60388 6.99022C3.60388 6.78249 3.68634 6.58325 3.83313 6.43628L9.05902 1.21039C9.20762 1.07192 9.40416 0.996539 9.60724 1.00012C9.81032 1.00371 10.0041 1.08597 10.1477 1.22959C10.2913 1.37322 10.3736 1.56698 10.3772 1.77005C10.3808 1.97313 10.3054 2.16968 10.1669 2.31827L5.49496 6.99022L10.1669 11.6622C10.3137 11.8091 10.3962 12.0084 10.3962 12.2161C10.3962 12.4238 10.3137 12.6231 10.1669 12.7701C10.0945 12.8433 10.0083 12.9014 9.91313 12.9409C9.81801 12.9804 9.71596 13.0005 9.61296 13Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
xn.render = be;
var Cn = {
  name: "ChevronRightIcon",
  extends: Ft
};
function ve(t) {
  return me(t) || ge(t) || he(t) || fe();
}
function fe() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function he(t, n) {
  if (t) {
    if (typeof t == "string") return Wt(t, n);
    var e = {}.toString.call(t).slice(8, -1);
    return e === "Object" && t.constructor && (e = t.constructor.name), e === "Map" || e === "Set" ? Array.from(t) : e === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(e) ? Wt(t, n) : void 0;
  }
}
function ge(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function me(t) {
  if (Array.isArray(t)) return Wt(t);
}
function Wt(t, n) {
  (n == null || n > t.length) && (n = t.length);
  for (var e = 0, o = Array(n); e < n; e++) o[e] = t[e];
  return o;
}
function ye(t, n, e, o, u, a) {
  return r(), s("svg", w({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), ve(n[0] || (n[0] = [l("path", {
    d: "M4.38708 13C4.28408 13.0005 4.18203 12.9804 4.08691 12.9409C3.99178 12.9014 3.9055 12.8433 3.83313 12.7701C3.68634 12.6231 3.60388 12.4238 3.60388 12.2161C3.60388 12.0084 3.68634 11.8091 3.83313 11.6622L8.50507 6.99022L3.83313 2.31827C3.69467 2.16968 3.61928 1.97313 3.62287 1.77005C3.62645 1.56698 3.70872 1.37322 3.85234 1.22959C3.99596 1.08597 4.18972 1.00371 4.3928 1.00012C4.59588 0.996539 4.79242 1.07192 4.94102 1.21039L10.1669 6.43628C10.3137 6.58325 10.3962 6.78249 10.3962 6.99022C10.3962 7.19795 10.3137 7.39718 10.1669 7.54416L4.94102 12.7701C4.86865 12.8433 4.78237 12.9014 4.68724 12.9409C4.59212 12.9804 4.49007 13.0005 4.38708 13Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Cn.render = ye;
var ke = {
  root: "p-tablist",
  content: "p-tablist-content p-tablist-viewport",
  tabList: "p-tablist-tab-list",
  activeBar: "p-tablist-active-bar",
  prevButton: "p-tablist-prev-button p-tablist-nav-button",
  nextButton: "p-tablist-next-button p-tablist-nav-button"
}, $e = Z.extend({
  name: "tablist",
  classes: ke
}), we = {
  name: "BaseTabList",
  extends: nt,
  props: {},
  style: $e,
  provide: function() {
    return {
      $pcTabList: this,
      $parentInstance: this
    };
  }
}, Sn = {
  name: "TabList",
  extends: we,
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
    showNavigators: function(n) {
      n ? this.bindResizeObserver() : this.unbindResizeObserver();
    },
    activeValue: {
      flush: "post",
      handler: function() {
        this.updateInkBar(), this.bindInkBarObserver();
      }
    }
  },
  mounted: function() {
    var n = this;
    setTimeout(function() {
      n.updateInkBar(), n.bindInkBarObserver();
    }, 150), this.showNavigators && (this.updateButtonState(), this.bindResizeObserver());
  },
  updated: function() {
    this.showNavigators && this.updateButtonState();
  },
  beforeUnmount: function() {
    this.unbindResizeObserver(), this.unbindInkBarObserver();
  },
  methods: {
    onScroll: function(n) {
      this.showNavigators && this.updateButtonState(), n.preventDefault();
    },
    onPrevButtonClick: function() {
      var n = this.$refs.content, e = this.getVisibleButtonWidths(), o = Rt(n) - e, u = Math.abs(n.scrollLeft), a = o * 0.8, v = u - a, g = Math.max(v, 0);
      n.scrollLeft = dn(n) ? -1 * g : g;
    },
    onNextButtonClick: function() {
      var n = this.$refs.content, e = this.getVisibleButtonWidths(), o = Rt(n) - e, u = Math.abs(n.scrollLeft), a = o * 0.8, v = u + a, g = n.scrollWidth - o, S = Math.min(v, g);
      n.scrollLeft = dn(n) ? -1 * S : S;
    },
    bindResizeObserver: function() {
      var n = this;
      this.resizeObserver = new ResizeObserver(function() {
        return n.updateButtonState();
      }), this.resizeObserver.observe(this.$refs.list);
    },
    unbindResizeObserver: function() {
      var n;
      (n = this.resizeObserver) === null || n === void 0 || n.unobserve(this.$refs.list), this.resizeObserver = void 0;
    },
    bindInkBarObserver: function() {
      var n = this;
      this.unbindInkBarObserver();
      var e = this.$refs.content, o = It(e, '[data-pc-name="tab"][data-p-active="true"]');
      o && (this.inkBarObserver = new ResizeObserver(function() {
        return n.updateInkBar();
      }), this.inkBarObserver.observe(o));
    },
    unbindInkBarObserver: function() {
      var n;
      (n = this.inkBarObserver) === null || n === void 0 || n.disconnect(), this.inkBarObserver = void 0;
    },
    updateInkBar: function() {
      var n = this.$refs, e = n.content, o = n.inkbar, u = n.tabs;
      if (o) {
        var a = It(e, '[data-pc-name="tab"][data-p-active="true"]');
        this.$pcTabs.isVertical() ? (o.style.height = Gn(a) + "px", o.style.top = _t(a).top - _t(u).top + "px") : (o.style.width = qn(a) + "px", o.style.left = _t(a).left - _t(u).left + "px");
      }
    },
    updateButtonState: function() {
      var n = this.$refs, e = n.list, o = n.content, u = o.scrollTop, a = o.scrollWidth, v = o.scrollHeight, g = o.offsetWidth, S = o.offsetHeight, A = Math.abs(o.scrollLeft), B = [Rt(o), Hn(o)], C = B[0], b = B[1];
      this.$pcTabs.isVertical() ? (this.isPrevButtonEnabled = u !== 0, this.isNextButtonEnabled = e.offsetHeight >= S && parseInt(u) !== v - b) : (this.isPrevButtonEnabled = A !== 0, this.isNextButtonEnabled = e.offsetWidth >= g && parseInt(A) !== a - C);
    },
    getVisibleButtonWidths: function() {
      var n = this.$refs, e = n.prevButton, o = n.nextButton, u = 0;
      return this.showNavigators && (u = (e?.offsetWidth || 0) + (o?.offsetWidth || 0)), u;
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
      return lt({
        scrollable: this.$pcTabs.scrollable
      });
    }
  },
  components: {
    ChevronLeftIcon: xn,
    ChevronRightIcon: Cn
  },
  directives: {
    ripple: Jt
  }
}, xe = ["data-p"], Ce = ["aria-label", "tabindex"], Se = ["data-p"], Be = ["aria-orientation"], _e = ["aria-label", "tabindex"];
function Pe(t, n, e, o, u, a) {
  var v = Qt("ripple");
  return r(), s("div", w({
    ref: "list",
    class: t.cx("root"),
    "data-p": a.dataP
  }, t.ptmi("root")), [a.showNavigators && u.isPrevButtonEnabled ? vt((r(), s("button", w({
    key: 0,
    ref: "prevButton",
    type: "button",
    class: t.cx("prevButton"),
    "aria-label": a.prevButtonAriaLabel,
    tabindex: a.$pcTabs.tabindex,
    onClick: n[0] || (n[0] = function() {
      return a.onPrevButtonClick && a.onPrevButtonClick.apply(a, arguments);
    })
  }, t.ptm("prevButton"), {
    "data-pc-group-section": "navigator"
  }), [(r(), x(ut(a.templates.previcon || "ChevronLeftIcon"), w({
    "aria-hidden": "true"
  }, t.ptm("prevIcon")), null, 16))], 16, Ce)), [[v]]) : y("", !0), l("div", w({
    ref: "content",
    class: t.cx("content"),
    onScroll: n[1] || (n[1] = function() {
      return a.onScroll && a.onScroll.apply(a, arguments);
    }),
    "data-p": a.dataP
  }, t.ptm("content")), [l("div", w({
    ref: "tabs",
    class: t.cx("tabList"),
    role: "tablist",
    "aria-orientation": a.$pcTabs.orientation || "horizontal"
  }, t.ptm("tabList")), [E(t.$slots, "default"), l("span", w({
    ref: "inkbar",
    class: t.cx("activeBar"),
    role: "presentation",
    "aria-hidden": "true"
  }, t.ptm("activeBar")), null, 16)], 16, Be)], 16, Se), a.showNavigators && u.isNextButtonEnabled ? vt((r(), s("button", w({
    key: 1,
    ref: "nextButton",
    type: "button",
    class: t.cx("nextButton"),
    "aria-label": a.nextButtonAriaLabel,
    tabindex: a.$pcTabs.tabindex,
    onClick: n[2] || (n[2] = function() {
      return a.onNextButtonClick && a.onNextButtonClick.apply(a, arguments);
    })
  }, t.ptm("nextButton"), {
    "data-pc-group-section": "navigator"
  }), [(r(), x(ut(a.templates.nexticon || "ChevronRightIcon"), w({
    "aria-hidden": "true"
  }, t.ptm("nextIcon")), null, 16))], 16, _e)), [[v]]) : y("", !0)], 16, xe);
}
Sn.render = Pe;
var Te = `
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
`, Ie = {
  root: function(n) {
    var e = n.props;
    return ["p-tabs p-component", {
      "p-tabs-scrollable": e.scrollable
    }];
  }
}, Ae = Z.extend({
  name: "tabs",
  style: Te,
  classes: Ie
}), ze = {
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
  style: Ae,
  provide: function() {
    return {
      $pcTabs: this,
      $parentInstance: this
    };
  }
}, Bn = {
  name: "Tabs",
  extends: ze,
  inheritAttrs: !1,
  emits: ["update:value"],
  data: function() {
    return {
      d_value: this.value
    };
  },
  watch: {
    value: function(n) {
      this.d_value = n;
    }
  },
  methods: {
    updateValue: function(n) {
      this.d_value !== n && (this.d_value = n, this.$emit("update:value", n));
    },
    isVertical: function() {
      return this.orientation === "vertical";
    }
  }
};
function Le(t, n, e, o, u, a) {
  return r(), s("div", w({
    class: t.cx("root")
  }, t.ptmi("root")), [E(t.$slots, "default")], 16);
}
Bn.render = Le;
const Ne = {
  key: 0,
  class: "kx-system-tab-count"
}, Fe = /* @__PURE__ */ W({
  __name: "SystemTabs",
  props: {
    value: {},
    label: {},
    items: {}
  },
  emits: ["update:value"],
  setup(t) {
    return (n, e) => (r(), x(i(Bn), {
      class: "kx-system-tabs",
      "data-kx-separator": "surface",
      value: t.value,
      "onUpdate:value": e[0] || (e[0] = (o) => n.$emit("update:value", String(o)))
    }, {
      default: _(() => [
        m(i(Sn), {
          pt: { tabList: { "aria-label": t.label } }
        }, {
          default: _(() => [
            (r(!0), s(rt, null, it(t.items, (o) => (r(), x(i(wn), w({
              key: o.value,
              value: o.value
            }, { ref_for: !0 }, o.controls ? { "aria-controls": o.controls } : {}), {
              default: _(() => [
                I($(o.label), 1),
                o.count !== void 0 ? (r(), s("b", Ne, $(o.count), 1)) : y("", !0)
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
}), Oe = { class: "kx-shell" }, Ve = { class: "kx-rail" }, Re = { class: "kx-main kx-system-pane" }, Ee = /* @__PURE__ */ W({
  __name: "Shell",
  setup(t) {
    return (n, e) => (r(), s("div", Oe, [
      l("aside", Ve, [
        E(n.$slots, "rail")
      ]),
      l("main", Re, [
        E(n.$slots, "default")
      ])
    ]));
  }
}), je = { class: "kx-railhead" }, De = { class: "kx-railhead-title" }, Ke = { key: 0 }, Ue = { class: "kx-railhead-acts" }, Me = /* @__PURE__ */ W({
  __name: "RailHeader",
  props: {
    title: {},
    count: {}
  },
  setup(t) {
    return (n, e) => (r(), s("div", je, [
      l("span", De, [
        I($(t.title), 1),
        t.count !== void 0 ? (r(), s("b", Ke, $(t.count), 1)) : y("", !0)
      ]),
      l("div", Ue, [
        E(n.$slots, "actions")
      ])
    ]));
  }
});
var Yt = {
  name: "SpinnerIcon",
  extends: Ft
};
function We(t) {
  return Ze(t) || qe(t) || Ge(t) || He();
}
function He() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Ge(t, n) {
  if (t) {
    if (typeof t == "string") return Ht(t, n);
    var e = {}.toString.call(t).slice(8, -1);
    return e === "Object" && t.constructor && (e = t.constructor.name), e === "Map" || e === "Set" ? Array.from(t) : e === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(e) ? Ht(t, n) : void 0;
  }
}
function qe(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function Ze(t) {
  if (Array.isArray(t)) return Ht(t);
}
function Ht(t, n) {
  (n == null || n > t.length) && (n = t.length);
  for (var e = 0, o = Array(n); e < n; e++) o[e] = t[e];
  return o;
}
function Je(t, n, e, o, u, a) {
  return r(), s("svg", w({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), We(n[0] || (n[0] = [l("path", {
    d: "M6.99701 14C5.85441 13.999 4.72939 13.7186 3.72012 13.1832C2.71084 12.6478 1.84795 11.8737 1.20673 10.9284C0.565504 9.98305 0.165424 8.89526 0.041387 7.75989C-0.0826496 6.62453 0.073125 5.47607 0.495122 4.4147C0.917119 3.35333 1.59252 2.4113 2.46241 1.67077C3.33229 0.930247 4.37024 0.413729 5.4857 0.166275C6.60117 -0.0811796 7.76026 -0.0520535 8.86188 0.251112C9.9635 0.554278 10.9742 1.12227 11.8057 1.90555C11.915 2.01493 11.9764 2.16319 11.9764 2.31778C11.9764 2.47236 11.915 2.62062 11.8057 2.73C11.7521 2.78503 11.688 2.82877 11.6171 2.85864C11.5463 2.8885 11.4702 2.90389 11.3933 2.90389C11.3165 2.90389 11.2404 2.8885 11.1695 2.85864C11.0987 2.82877 11.0346 2.78503 10.9809 2.73C9.9998 1.81273 8.73246 1.26138 7.39226 1.16876C6.05206 1.07615 4.72086 1.44794 3.62279 2.22152C2.52471 2.99511 1.72683 4.12325 1.36345 5.41602C1.00008 6.70879 1.09342 8.08723 1.62775 9.31926C2.16209 10.5513 3.10478 11.5617 4.29713 12.1803C5.48947 12.7989 6.85865 12.988 8.17414 12.7157C9.48963 12.4435 10.6711 11.7264 11.5196 10.6854C12.3681 9.64432 12.8319 8.34282 12.8328 7C12.8328 6.84529 12.8943 6.69692 13.0038 6.58752C13.1132 6.47812 13.2616 6.41667 13.4164 6.41667C13.5712 6.41667 13.7196 6.47812 13.8291 6.58752C13.9385 6.69692 14 6.84529 14 7C14 8.85651 13.2622 10.637 11.9489 11.9497C10.6356 13.2625 8.85432 14 6.99701 14Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Yt.render = Je;
var Qe = `
    .p-badge {
        display: inline-flex;
        border-radius: dt('badge.border.radius');
        align-items: center;
        justify-content: center;
        padding: dt('badge.padding');
        background: dt('badge.primary.background');
        color: dt('badge.primary.color');
        font-size: dt('badge.font.size');
        font-weight: dt('badge.font.weight');
        min-width: dt('badge.min.width');
        height: dt('badge.height');
    }

    .p-badge-dot {
        width: dt('badge.dot.size');
        min-width: dt('badge.dot.size');
        height: dt('badge.dot.size');
        border-radius: 50%;
        padding: 0;
    }

    .p-badge-circle {
        padding: 0;
        border-radius: 50%;
    }

    .p-badge-secondary {
        background: dt('badge.secondary.background');
        color: dt('badge.secondary.color');
    }

    .p-badge-success {
        background: dt('badge.success.background');
        color: dt('badge.success.color');
    }

    .p-badge-info {
        background: dt('badge.info.background');
        color: dt('badge.info.color');
    }

    .p-badge-warn {
        background: dt('badge.warn.background');
        color: dt('badge.warn.color');
    }

    .p-badge-danger {
        background: dt('badge.danger.background');
        color: dt('badge.danger.color');
    }

    .p-badge-contrast {
        background: dt('badge.contrast.background');
        color: dt('badge.contrast.color');
    }

    .p-badge-sm {
        font-size: dt('badge.sm.font.size');
        min-width: dt('badge.sm.min.width');
        height: dt('badge.sm.height');
    }

    .p-badge-lg {
        font-size: dt('badge.lg.font.size');
        min-width: dt('badge.lg.min.width');
        height: dt('badge.lg.height');
    }

    .p-badge-xl {
        font-size: dt('badge.xl.font.size');
        min-width: dt('badge.xl.min.width');
        height: dt('badge.xl.height');
    }
`, Ye = {
  root: function(n) {
    var e = n.props, o = n.instance;
    return ["p-badge p-component", {
      "p-badge-circle": Kt(e.value) && String(e.value).length === 1,
      "p-badge-dot": yn(e.value) && !o.$slots.default,
      "p-badge-sm": e.size === "small",
      "p-badge-lg": e.size === "large",
      "p-badge-xl": e.size === "xlarge",
      "p-badge-info": e.severity === "info",
      "p-badge-success": e.severity === "success",
      "p-badge-warn": e.severity === "warn",
      "p-badge-danger": e.severity === "danger",
      "p-badge-secondary": e.severity === "secondary",
      "p-badge-contrast": e.severity === "contrast"
    }];
  }
}, Xe = Z.extend({
  name: "badge",
  style: Qe,
  classes: Ye
}), to = {
  name: "BaseBadge",
  extends: nt,
  props: {
    value: {
      type: [String, Number],
      default: null
    },
    severity: {
      type: String,
      default: null
    },
    size: {
      type: String,
      default: null
    }
  },
  style: Xe,
  provide: function() {
    return {
      $pcBadge: this,
      $parentInstance: this
    };
  }
};
function yt(t) {
  "@babel/helpers - typeof";
  return yt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(n) {
    return typeof n;
  } : function(n) {
    return n && typeof Symbol == "function" && n.constructor === Symbol && n !== Symbol.prototype ? "symbol" : typeof n;
  }, yt(t);
}
function bn(t, n, e) {
  return (n = no(n)) in t ? Object.defineProperty(t, n, { value: e, enumerable: !0, configurable: !0, writable: !0 }) : t[n] = e, t;
}
function no(t) {
  var n = eo(t, "string");
  return yt(n) == "symbol" ? n : n + "";
}
function eo(t, n) {
  if (yt(t) != "object" || !t) return t;
  var e = t[Symbol.toPrimitive];
  if (e !== void 0) {
    var o = e.call(t, n);
    if (yt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (n === "string" ? String : Number)(t);
}
var _n = {
  name: "Badge",
  extends: to,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return lt(bn(bn({
        circle: this.value != null && String(this.value).length === 1,
        empty: this.value == null && !this.$slots.default
      }, this.severity, this.severity), this.size, this.size));
    }
  }
}, oo = ["data-p"];
function ao(t, n, e, o, u, a) {
  return r(), s("span", w({
    class: t.cx("root"),
    "data-p": a.dataP
  }, t.ptmi("root")), [E(t.$slots, "default", {}, function() {
    return [I($(t.value), 1)];
  })], 16, oo);
}
_n.render = ao;
var ro = `
    .p-button {
        display: inline-flex;
        cursor: pointer;
        user-select: none;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        position: relative;
        color: dt('button.primary.color');
        background: dt('button.primary.background');
        border: 1px solid dt('button.primary.border.color');
        padding: dt('button.padding.y') dt('button.padding.x');
        font-size: 1rem;
        font-family: inherit;
        font-feature-settings: inherit;
        transition:
            background dt('button.transition.duration'),
            color dt('button.transition.duration'),
            border-color dt('button.transition.duration'),
            outline-color dt('button.transition.duration'),
            box-shadow dt('button.transition.duration');
        border-radius: dt('button.border.radius');
        outline-color: transparent;
        gap: dt('button.gap');
    }

    .p-button:disabled {
        cursor: default;
    }

    .p-button-icon-right {
        order: 1;
    }

    .p-button-icon-right:dir(rtl) {
        order: -1;
    }

    .p-button:not(.p-button-vertical) .p-button-icon:not(.p-button-icon-right):dir(rtl) {
        order: 1;
    }

    .p-button-icon-bottom {
        order: 2;
    }

    .p-button-icon-only {
        width: dt('button.icon.only.width');
        padding-inline-start: 0;
        padding-inline-end: 0;
        gap: 0;
    }

    .p-button-icon-only.p-button-rounded {
        border-radius: 50%;
        height: dt('button.icon.only.width');
    }

    .p-button-icon-only .p-button-label {
        visibility: hidden;
        width: 0;
    }

    .p-button-icon-only::after {
        content: " ";
        visibility: hidden;
        width: 0;
    }

    .p-button-sm {
        font-size: dt('button.sm.font.size');
        padding: dt('button.sm.padding.y') dt('button.sm.padding.x');
    }

    .p-button-sm .p-button-icon {
        font-size: dt('button.sm.font.size');
    }

    .p-button-sm.p-button-icon-only {
        width: dt('button.sm.icon.only.width');
    }

    .p-button-sm.p-button-icon-only.p-button-rounded {
        height: dt('button.sm.icon.only.width');
    }

    .p-button-lg {
        font-size: dt('button.lg.font.size');
        padding: dt('button.lg.padding.y') dt('button.lg.padding.x');
    }

    .p-button-lg .p-button-icon {
        font-size: dt('button.lg.font.size');
    }

    .p-button-lg.p-button-icon-only {
        width: dt('button.lg.icon.only.width');
    }

    .p-button-lg.p-button-icon-only.p-button-rounded {
        height: dt('button.lg.icon.only.width');
    }

    .p-button-vertical {
        flex-direction: column;
    }

    .p-button-label {
        font-weight: dt('button.label.font.weight');
    }

    .p-button-fluid {
        width: 100%;
    }

    .p-button-fluid.p-button-icon-only {
        width: dt('button.icon.only.width');
    }

    .p-button:not(:disabled):hover {
        background: dt('button.primary.hover.background');
        border: 1px solid dt('button.primary.hover.border.color');
        color: dt('button.primary.hover.color');
    }

    .p-button:not(:disabled):active {
        background: dt('button.primary.active.background');
        border: 1px solid dt('button.primary.active.border.color');
        color: dt('button.primary.active.color');
    }

    .p-button:focus-visible {
        box-shadow: dt('button.primary.focus.ring.shadow');
        outline: dt('button.focus.ring.width') dt('button.focus.ring.style') dt('button.primary.focus.ring.color');
        outline-offset: dt('button.focus.ring.offset');
    }

    .p-button .p-badge {
        min-width: dt('button.badge.size');
        height: dt('button.badge.size');
        line-height: dt('button.badge.size');
    }

    .p-button-raised {
        box-shadow: dt('button.raised.shadow');
    }

    .p-button-rounded {
        border-radius: dt('button.rounded.border.radius');
    }

    .p-button-secondary {
        background: dt('button.secondary.background');
        border: 1px solid dt('button.secondary.border.color');
        color: dt('button.secondary.color');
    }

    .p-button-secondary:not(:disabled):hover {
        background: dt('button.secondary.hover.background');
        border: 1px solid dt('button.secondary.hover.border.color');
        color: dt('button.secondary.hover.color');
    }

    .p-button-secondary:not(:disabled):active {
        background: dt('button.secondary.active.background');
        border: 1px solid dt('button.secondary.active.border.color');
        color: dt('button.secondary.active.color');
    }

    .p-button-secondary:focus-visible {
        outline-color: dt('button.secondary.focus.ring.color');
        box-shadow: dt('button.secondary.focus.ring.shadow');
    }

    .p-button-success {
        background: dt('button.success.background');
        border: 1px solid dt('button.success.border.color');
        color: dt('button.success.color');
    }

    .p-button-success:not(:disabled):hover {
        background: dt('button.success.hover.background');
        border: 1px solid dt('button.success.hover.border.color');
        color: dt('button.success.hover.color');
    }

    .p-button-success:not(:disabled):active {
        background: dt('button.success.active.background');
        border: 1px solid dt('button.success.active.border.color');
        color: dt('button.success.active.color');
    }

    .p-button-success:focus-visible {
        outline-color: dt('button.success.focus.ring.color');
        box-shadow: dt('button.success.focus.ring.shadow');
    }

    .p-button-info {
        background: dt('button.info.background');
        border: 1px solid dt('button.info.border.color');
        color: dt('button.info.color');
    }

    .p-button-info:not(:disabled):hover {
        background: dt('button.info.hover.background');
        border: 1px solid dt('button.info.hover.border.color');
        color: dt('button.info.hover.color');
    }

    .p-button-info:not(:disabled):active {
        background: dt('button.info.active.background');
        border: 1px solid dt('button.info.active.border.color');
        color: dt('button.info.active.color');
    }

    .p-button-info:focus-visible {
        outline-color: dt('button.info.focus.ring.color');
        box-shadow: dt('button.info.focus.ring.shadow');
    }

    .p-button-warn {
        background: dt('button.warn.background');
        border: 1px solid dt('button.warn.border.color');
        color: dt('button.warn.color');
    }

    .p-button-warn:not(:disabled):hover {
        background: dt('button.warn.hover.background');
        border: 1px solid dt('button.warn.hover.border.color');
        color: dt('button.warn.hover.color');
    }

    .p-button-warn:not(:disabled):active {
        background: dt('button.warn.active.background');
        border: 1px solid dt('button.warn.active.border.color');
        color: dt('button.warn.active.color');
    }

    .p-button-warn:focus-visible {
        outline-color: dt('button.warn.focus.ring.color');
        box-shadow: dt('button.warn.focus.ring.shadow');
    }

    .p-button-help {
        background: dt('button.help.background');
        border: 1px solid dt('button.help.border.color');
        color: dt('button.help.color');
    }

    .p-button-help:not(:disabled):hover {
        background: dt('button.help.hover.background');
        border: 1px solid dt('button.help.hover.border.color');
        color: dt('button.help.hover.color');
    }

    .p-button-help:not(:disabled):active {
        background: dt('button.help.active.background');
        border: 1px solid dt('button.help.active.border.color');
        color: dt('button.help.active.color');
    }

    .p-button-help:focus-visible {
        outline-color: dt('button.help.focus.ring.color');
        box-shadow: dt('button.help.focus.ring.shadow');
    }

    .p-button-danger {
        background: dt('button.danger.background');
        border: 1px solid dt('button.danger.border.color');
        color: dt('button.danger.color');
    }

    .p-button-danger:not(:disabled):hover {
        background: dt('button.danger.hover.background');
        border: 1px solid dt('button.danger.hover.border.color');
        color: dt('button.danger.hover.color');
    }

    .p-button-danger:not(:disabled):active {
        background: dt('button.danger.active.background');
        border: 1px solid dt('button.danger.active.border.color');
        color: dt('button.danger.active.color');
    }

    .p-button-danger:focus-visible {
        outline-color: dt('button.danger.focus.ring.color');
        box-shadow: dt('button.danger.focus.ring.shadow');
    }

    .p-button-contrast {
        background: dt('button.contrast.background');
        border: 1px solid dt('button.contrast.border.color');
        color: dt('button.contrast.color');
    }

    .p-button-contrast:not(:disabled):hover {
        background: dt('button.contrast.hover.background');
        border: 1px solid dt('button.contrast.hover.border.color');
        color: dt('button.contrast.hover.color');
    }

    .p-button-contrast:not(:disabled):active {
        background: dt('button.contrast.active.background');
        border: 1px solid dt('button.contrast.active.border.color');
        color: dt('button.contrast.active.color');
    }

    .p-button-contrast:focus-visible {
        outline-color: dt('button.contrast.focus.ring.color');
        box-shadow: dt('button.contrast.focus.ring.shadow');
    }

    .p-button-outlined {
        background: transparent;
        border-color: dt('button.outlined.primary.border.color');
        color: dt('button.outlined.primary.color');
    }

    .p-button-outlined:not(:disabled):hover {
        background: dt('button.outlined.primary.hover.background');
        border-color: dt('button.outlined.primary.border.color');
        color: dt('button.outlined.primary.color');
    }

    .p-button-outlined:not(:disabled):active {
        background: dt('button.outlined.primary.active.background');
        border-color: dt('button.outlined.primary.border.color');
        color: dt('button.outlined.primary.color');
    }

    .p-button-outlined.p-button-secondary {
        border-color: dt('button.outlined.secondary.border.color');
        color: dt('button.outlined.secondary.color');
    }

    .p-button-outlined.p-button-secondary:not(:disabled):hover {
        background: dt('button.outlined.secondary.hover.background');
        border-color: dt('button.outlined.secondary.border.color');
        color: dt('button.outlined.secondary.color');
    }

    .p-button-outlined.p-button-secondary:not(:disabled):active {
        background: dt('button.outlined.secondary.active.background');
        border-color: dt('button.outlined.secondary.border.color');
        color: dt('button.outlined.secondary.color');
    }

    .p-button-outlined.p-button-success {
        border-color: dt('button.outlined.success.border.color');
        color: dt('button.outlined.success.color');
    }

    .p-button-outlined.p-button-success:not(:disabled):hover {
        background: dt('button.outlined.success.hover.background');
        border-color: dt('button.outlined.success.border.color');
        color: dt('button.outlined.success.color');
    }

    .p-button-outlined.p-button-success:not(:disabled):active {
        background: dt('button.outlined.success.active.background');
        border-color: dt('button.outlined.success.border.color');
        color: dt('button.outlined.success.color');
    }

    .p-button-outlined.p-button-info {
        border-color: dt('button.outlined.info.border.color');
        color: dt('button.outlined.info.color');
    }

    .p-button-outlined.p-button-info:not(:disabled):hover {
        background: dt('button.outlined.info.hover.background');
        border-color: dt('button.outlined.info.border.color');
        color: dt('button.outlined.info.color');
    }

    .p-button-outlined.p-button-info:not(:disabled):active {
        background: dt('button.outlined.info.active.background');
        border-color: dt('button.outlined.info.border.color');
        color: dt('button.outlined.info.color');
    }

    .p-button-outlined.p-button-warn {
        border-color: dt('button.outlined.warn.border.color');
        color: dt('button.outlined.warn.color');
    }

    .p-button-outlined.p-button-warn:not(:disabled):hover {
        background: dt('button.outlined.warn.hover.background');
        border-color: dt('button.outlined.warn.border.color');
        color: dt('button.outlined.warn.color');
    }

    .p-button-outlined.p-button-warn:not(:disabled):active {
        background: dt('button.outlined.warn.active.background');
        border-color: dt('button.outlined.warn.border.color');
        color: dt('button.outlined.warn.color');
    }

    .p-button-outlined.p-button-help {
        border-color: dt('button.outlined.help.border.color');
        color: dt('button.outlined.help.color');
    }

    .p-button-outlined.p-button-help:not(:disabled):hover {
        background: dt('button.outlined.help.hover.background');
        border-color: dt('button.outlined.help.border.color');
        color: dt('button.outlined.help.color');
    }

    .p-button-outlined.p-button-help:not(:disabled):active {
        background: dt('button.outlined.help.active.background');
        border-color: dt('button.outlined.help.border.color');
        color: dt('button.outlined.help.color');
    }

    .p-button-outlined.p-button-danger {
        border-color: dt('button.outlined.danger.border.color');
        color: dt('button.outlined.danger.color');
    }

    .p-button-outlined.p-button-danger:not(:disabled):hover {
        background: dt('button.outlined.danger.hover.background');
        border-color: dt('button.outlined.danger.border.color');
        color: dt('button.outlined.danger.color');
    }

    .p-button-outlined.p-button-danger:not(:disabled):active {
        background: dt('button.outlined.danger.active.background');
        border-color: dt('button.outlined.danger.border.color');
        color: dt('button.outlined.danger.color');
    }

    .p-button-outlined.p-button-contrast {
        border-color: dt('button.outlined.contrast.border.color');
        color: dt('button.outlined.contrast.color');
    }

    .p-button-outlined.p-button-contrast:not(:disabled):hover {
        background: dt('button.outlined.contrast.hover.background');
        border-color: dt('button.outlined.contrast.border.color');
        color: dt('button.outlined.contrast.color');
    }

    .p-button-outlined.p-button-contrast:not(:disabled):active {
        background: dt('button.outlined.contrast.active.background');
        border-color: dt('button.outlined.contrast.border.color');
        color: dt('button.outlined.contrast.color');
    }

    .p-button-outlined.p-button-plain {
        border-color: dt('button.outlined.plain.border.color');
        color: dt('button.outlined.plain.color');
    }

    .p-button-outlined.p-button-plain:not(:disabled):hover {
        background: dt('button.outlined.plain.hover.background');
        border-color: dt('button.outlined.plain.border.color');
        color: dt('button.outlined.plain.color');
    }

    .p-button-outlined.p-button-plain:not(:disabled):active {
        background: dt('button.outlined.plain.active.background');
        border-color: dt('button.outlined.plain.border.color');
        color: dt('button.outlined.plain.color');
    }

    .p-button-text {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.primary.color');
    }

    .p-button-text:not(:disabled):hover {
        background: dt('button.text.primary.hover.background');
        border-color: transparent;
        color: dt('button.text.primary.color');
    }

    .p-button-text:not(:disabled):active {
        background: dt('button.text.primary.active.background');
        border-color: transparent;
        color: dt('button.text.primary.color');
    }

    .p-button-text.p-button-secondary {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.secondary.color');
    }

    .p-button-text.p-button-secondary:not(:disabled):hover {
        background: dt('button.text.secondary.hover.background');
        border-color: transparent;
        color: dt('button.text.secondary.color');
    }

    .p-button-text.p-button-secondary:not(:disabled):active {
        background: dt('button.text.secondary.active.background');
        border-color: transparent;
        color: dt('button.text.secondary.color');
    }

    .p-button-text.p-button-success {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.success.color');
    }

    .p-button-text.p-button-success:not(:disabled):hover {
        background: dt('button.text.success.hover.background');
        border-color: transparent;
        color: dt('button.text.success.color');
    }

    .p-button-text.p-button-success:not(:disabled):active {
        background: dt('button.text.success.active.background');
        border-color: transparent;
        color: dt('button.text.success.color');
    }

    .p-button-text.p-button-info {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.info.color');
    }

    .p-button-text.p-button-info:not(:disabled):hover {
        background: dt('button.text.info.hover.background');
        border-color: transparent;
        color: dt('button.text.info.color');
    }

    .p-button-text.p-button-info:not(:disabled):active {
        background: dt('button.text.info.active.background');
        border-color: transparent;
        color: dt('button.text.info.color');
    }

    .p-button-text.p-button-warn {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.warn.color');
    }

    .p-button-text.p-button-warn:not(:disabled):hover {
        background: dt('button.text.warn.hover.background');
        border-color: transparent;
        color: dt('button.text.warn.color');
    }

    .p-button-text.p-button-warn:not(:disabled):active {
        background: dt('button.text.warn.active.background');
        border-color: transparent;
        color: dt('button.text.warn.color');
    }

    .p-button-text.p-button-help {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.help.color');
    }

    .p-button-text.p-button-help:not(:disabled):hover {
        background: dt('button.text.help.hover.background');
        border-color: transparent;
        color: dt('button.text.help.color');
    }

    .p-button-text.p-button-help:not(:disabled):active {
        background: dt('button.text.help.active.background');
        border-color: transparent;
        color: dt('button.text.help.color');
    }

    .p-button-text.p-button-danger {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.danger.color');
    }

    .p-button-text.p-button-danger:not(:disabled):hover {
        background: dt('button.text.danger.hover.background');
        border-color: transparent;
        color: dt('button.text.danger.color');
    }

    .p-button-text.p-button-danger:not(:disabled):active {
        background: dt('button.text.danger.active.background');
        border-color: transparent;
        color: dt('button.text.danger.color');
    }

    .p-button-text.p-button-contrast {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.contrast.color');
    }

    .p-button-text.p-button-contrast:not(:disabled):hover {
        background: dt('button.text.contrast.hover.background');
        border-color: transparent;
        color: dt('button.text.contrast.color');
    }

    .p-button-text.p-button-contrast:not(:disabled):active {
        background: dt('button.text.contrast.active.background');
        border-color: transparent;
        color: dt('button.text.contrast.color');
    }

    .p-button-text.p-button-plain {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.plain.color');
    }

    .p-button-text.p-button-plain:not(:disabled):hover {
        background: dt('button.text.plain.hover.background');
        border-color: transparent;
        color: dt('button.text.plain.color');
    }

    .p-button-text.p-button-plain:not(:disabled):active {
        background: dt('button.text.plain.active.background');
        border-color: transparent;
        color: dt('button.text.plain.color');
    }

    .p-button-link {
        background: transparent;
        border-color: transparent;
        color: dt('button.link.color');
    }

    .p-button-link:not(:disabled):hover {
        background: transparent;
        border-color: transparent;
        color: dt('button.link.hover.color');
    }

    .p-button-link:not(:disabled):hover .p-button-label {
        text-decoration: underline;
    }

    .p-button-link:not(:disabled):active {
        background: transparent;
        border-color: transparent;
        color: dt('button.link.active.color');
    }
`;
function kt(t) {
  "@babel/helpers - typeof";
  return kt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(n) {
    return typeof n;
  } : function(n) {
    return n && typeof Symbol == "function" && n.constructor === Symbol && n !== Symbol.prototype ? "symbol" : typeof n;
  }, kt(t);
}
function ot(t, n, e) {
  return (n = io(n)) in t ? Object.defineProperty(t, n, { value: e, enumerable: !0, configurable: !0, writable: !0 }) : t[n] = e, t;
}
function io(t) {
  var n = lo(t, "string");
  return kt(n) == "symbol" ? n : n + "";
}
function lo(t, n) {
  if (kt(t) != "object" || !t) return t;
  var e = t[Symbol.toPrimitive];
  if (e !== void 0) {
    var o = e.call(t, n);
    if (kt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (n === "string" ? String : Number)(t);
}
var so = {
  root: function(n) {
    var e = n.instance, o = n.props;
    return ["p-button p-component", ot(ot(ot(ot(ot(ot(ot(ot(ot({
      "p-button-icon-only": e.hasIcon && !o.label && !o.badge,
      "p-button-vertical": (o.iconPos === "top" || o.iconPos === "bottom") && o.label,
      "p-button-loading": o.loading,
      "p-button-link": o.link || o.variant === "link"
    }, "p-button-".concat(o.severity), o.severity), "p-button-raised", o.raised), "p-button-rounded", o.rounded), "p-button-text", o.text || o.variant === "text"), "p-button-outlined", o.outlined || o.variant === "outlined"), "p-button-sm", o.size === "small"), "p-button-lg", o.size === "large"), "p-button-plain", o.plain), "p-button-fluid", e.hasFluid)];
  },
  loadingIcon: "p-button-loading-icon",
  icon: function(n) {
    var e = n.props;
    return ["p-button-icon", ot({}, "p-button-icon-".concat(e.iconPos), e.label)];
  },
  label: "p-button-label"
}, uo = Z.extend({
  name: "button",
  style: ro,
  classes: so
}), co = {
  name: "BaseButton",
  extends: nt,
  props: {
    label: {
      type: String,
      default: null
    },
    icon: {
      type: String,
      default: null
    },
    iconPos: {
      type: String,
      default: "left"
    },
    iconClass: {
      type: [String, Object],
      default: null
    },
    badge: {
      type: String,
      default: null
    },
    badgeClass: {
      type: [String, Object],
      default: null
    },
    badgeSeverity: {
      type: String,
      default: "secondary"
    },
    loading: {
      type: Boolean,
      default: !1
    },
    loadingIcon: {
      type: String,
      default: void 0
    },
    as: {
      type: [String, Object],
      default: "BUTTON"
    },
    asChild: {
      type: Boolean,
      default: !1
    },
    link: {
      type: Boolean,
      default: !1
    },
    severity: {
      type: String,
      default: null
    },
    raised: {
      type: Boolean,
      default: !1
    },
    rounded: {
      type: Boolean,
      default: !1
    },
    text: {
      type: Boolean,
      default: !1
    },
    outlined: {
      type: Boolean,
      default: !1
    },
    size: {
      type: String,
      default: null
    },
    variant: {
      type: String,
      default: null
    },
    plain: {
      type: Boolean,
      default: !1
    },
    fluid: {
      type: Boolean,
      default: null
    }
  },
  style: uo,
  provide: function() {
    return {
      $pcButton: this,
      $parentInstance: this
    };
  }
};
function $t(t) {
  "@babel/helpers - typeof";
  return $t = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(n) {
    return typeof n;
  } : function(n) {
    return n && typeof Symbol == "function" && n.constructor === Symbol && n !== Symbol.prototype ? "symbol" : typeof n;
  }, $t(t);
}
function G(t, n, e) {
  return (n = po(n)) in t ? Object.defineProperty(t, n, { value: e, enumerable: !0, configurable: !0, writable: !0 }) : t[n] = e, t;
}
function po(t) {
  var n = bo(t, "string");
  return $t(n) == "symbol" ? n : n + "";
}
function bo(t, n) {
  if ($t(t) != "object" || !t) return t;
  var e = t[Symbol.toPrimitive];
  if (e !== void 0) {
    var o = e.call(t, n);
    if ($t(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (n === "string" ? String : Number)(t);
}
var St = {
  name: "Button",
  extends: co,
  inheritAttrs: !1,
  inject: {
    $pcFluid: {
      default: null
    }
  },
  methods: {
    getPTOptions: function(n) {
      var e = n === "root" ? this.ptmi : this.ptm;
      return e(n, {
        context: {
          disabled: this.disabled
        }
      });
    }
  },
  computed: {
    disabled: function() {
      return this.$attrs.disabled || this.$attrs.disabled === "" || this.loading;
    },
    defaultAriaLabel: function() {
      return this.label ? this.label + (this.badge ? " " + this.badge : "") : this.$attrs.ariaLabel;
    },
    hasIcon: function() {
      return this.icon || this.$slots.icon;
    },
    attrs: function() {
      return w(this.asAttrs, this.a11yAttrs, this.getPTOptions("root"));
    },
    asAttrs: function() {
      return this.as === "BUTTON" ? {
        type: "button",
        disabled: this.disabled
      } : void 0;
    },
    a11yAttrs: function() {
      return {
        "aria-label": this.defaultAriaLabel,
        "data-pc-name": "button",
        "data-p-disabled": this.disabled,
        "data-p-severity": this.severity
      };
    },
    hasFluid: function() {
      return yn(this.fluid) ? !!this.$pcFluid : this.fluid;
    },
    dataP: function() {
      return lt(G(G(G(G(G(G(G(G(G(G({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge), "loading", this.loading), "fluid", this.hasFluid), "rounded", this.rounded), "raised", this.raised), "outlined", this.outlined || this.variant === "outlined"), "text", this.text || this.variant === "text"), "link", this.link || this.variant === "link"), "vertical", (this.iconPos === "top" || this.iconPos === "bottom") && this.label));
    },
    dataIconP: function() {
      return lt(G(G({}, this.iconPos, this.iconPos), this.size, this.size));
    },
    dataLabelP: function() {
      return lt(G(G({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge));
    }
  },
  components: {
    SpinnerIcon: Yt,
    Badge: _n
  },
  directives: {
    ripple: Jt
  }
}, vo = ["data-p"], fo = ["data-p"];
function ho(t, n, e, o, u, a) {
  var v = un("SpinnerIcon"), g = un("Badge"), S = Qt("ripple");
  return t.asChild ? E(t.$slots, "default", {
    key: 1,
    class: tt(t.cx("root")),
    a11yAttrs: a.a11yAttrs
  }) : vt((r(), x(ut(t.as), w({
    key: 0,
    class: t.cx("root"),
    "data-p": a.dataP
  }, a.attrs), {
    default: _(function() {
      return [E(t.$slots, "default", {}, function() {
        return [t.loading ? E(t.$slots, "loadingicon", w({
          key: 0,
          class: [t.cx("loadingIcon"), t.cx("icon")]
        }, t.ptm("loadingIcon")), function() {
          return [t.loadingIcon ? (r(), s("span", w({
            key: 0,
            class: [t.cx("loadingIcon"), t.cx("icon"), t.loadingIcon]
          }, t.ptm("loadingIcon")), null, 16)) : (r(), x(v, w({
            key: 1,
            class: [t.cx("loadingIcon"), t.cx("icon")],
            spin: ""
          }, t.ptm("loadingIcon")), null, 16, ["class"]))];
        }) : E(t.$slots, "icon", w({
          key: 1,
          class: [t.cx("icon")]
        }, t.ptm("icon")), function() {
          return [t.icon ? (r(), s("span", w({
            key: 0,
            class: [t.cx("icon"), t.icon, t.iconClass],
            "data-p": a.dataIconP
          }, t.ptm("icon")), null, 16, vo)) : y("", !0)];
        }), t.label ? (r(), s("span", w({
          key: 2,
          class: t.cx("label")
        }, t.ptm("label"), {
          "data-p": a.dataLabelP
        }), $(t.label), 17, fo)) : y("", !0), t.badge ? (r(), x(g, {
          key: 3,
          value: t.badge,
          class: tt(t.badgeClass),
          severity: t.badgeSeverity,
          unstyled: t.unstyled,
          pt: t.ptm("pcBadge")
        }, null, 8, ["value", "class", "severity", "unstyled", "pt"])) : y("", !0)];
      })];
    }),
    _: 3
  }, 16, ["class", "data-p"])), [[S]]);
}
St.render = ho;
const At = /* @__PURE__ */ W({
  __name: "IconButton",
  props: {
    icon: {},
    label: {},
    active: { type: Boolean },
    disabled: { type: Boolean },
    variant: { default: "plain" },
    size: { default: "md" },
    spin: { type: Boolean }
  },
  emits: ["click"],
  setup(t, { emit: n }) {
    const e = t, o = n, u = Qn(), a = L(
      () => Object.prototype.hasOwnProperty.call(u?.vnode.props ?? {}, "active")
    ), v = L(
      () => e.variant === "danger" ? "danger" : e.variant === "bordered" ? "secondary" : void 0
    ), g = L(
      () => e.size === "sm" ? "small" : e.size === "lg" ? "large" : void 0
    );
    return (S, A) => (r(), x(i(St), {
      type: "button",
      severity: v.value,
      text: t.variant !== "bordered" && !t.active,
      outlined: t.variant === "bordered",
      size: g.value,
      loading: t.spin,
      disabled: t.disabled || t.spin,
      pt: {
        root: {
          "aria-label": t.label,
          "aria-pressed": a.value ? String(t.active) : void 0,
          title: t.label
        }
      },
      onClick: A[0] || (A[0] = (B) => o("click"))
    }, {
      icon: _(() => [
        m(i(K), {
          icon: t.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ]),
      _: 1
    }, 8, ["severity", "text", "outlined", "size", "loading", "disabled", "pt"]));
  }
}), X = /* @__PURE__ */ W({
  __name: "Button",
  props: {
    icon: {},
    variant: { default: "primary" },
    type: { default: "button" },
    loading: { type: Boolean },
    disabled: { type: Boolean },
    small: { type: Boolean }
  },
  emits: ["click"],
  setup(t, { emit: n }) {
    const e = t, o = n, u = L(
      () => e.variant === "danger" ? "danger" : e.variant === "primary" ? void 0 : "secondary"
    );
    return (a, v) => (r(), x(i(St), {
      type: t.type,
      severity: u.value,
      outlined: t.variant === "ghost",
      loading: t.loading,
      disabled: t.disabled || t.loading,
      size: t.small ? "small" : void 0,
      onClick: v[0] || (v[0] = (g) => o("click"))
    }, {
      default: _(() => [
        t.loading ? (r(), x(i(Yt), {
          key: 0,
          class: "p-button-loading-icon p-button-icon",
          spin: ""
        })) : y("", !0),
        t.icon && !t.loading ? (r(), x(i(K), {
          key: 1,
          icon: t.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])) : y("", !0),
        E(a.$slots, "default")
      ]),
      _: 3
    }, 8, ["type", "severity", "outlined", "loading", "disabled", "size"]));
  }
});
var go = {
  name: "BaseEditableHolder",
  extends: nt,
  emits: ["update:modelValue", "value-change"],
  props: {
    modelValue: {
      type: null,
      default: void 0
    },
    defaultValue: {
      type: null,
      default: void 0
    },
    name: {
      type: String,
      default: void 0
    },
    invalid: {
      type: Boolean,
      default: void 0
    },
    disabled: {
      type: Boolean,
      default: !1
    },
    formControl: {
      type: Object,
      default: void 0
    }
  },
  inject: {
    $parentInstance: {
      default: void 0
    },
    $pcForm: {
      default: void 0
    },
    $pcFormField: {
      default: void 0
    }
  },
  data: function() {
    return {
      d_value: this.defaultValue !== void 0 ? this.defaultValue : this.modelValue
    };
  },
  watch: {
    modelValue: {
      deep: !0,
      handler: function(n) {
        this.d_value = n;
      }
    },
    defaultValue: function(n) {
      this.d_value = n;
    },
    $formName: {
      immediate: !0,
      handler: function(n) {
        var e, o;
        this.formField = ((e = this.$pcForm) === null || e === void 0 || (o = e.register) === null || o === void 0 ? void 0 : o.call(e, n, this.$formControl)) || {};
      }
    },
    $formControl: {
      immediate: !0,
      handler: function(n) {
        var e, o;
        this.formField = ((e = this.$pcForm) === null || e === void 0 || (o = e.register) === null || o === void 0 ? void 0 : o.call(e, this.$formName, n)) || {};
      }
    },
    $formDefaultValue: {
      immediate: !0,
      handler: function(n) {
        this.d_value !== n && (this.d_value = n);
      }
    },
    $formValue: {
      immediate: !1,
      handler: function(n) {
        var e;
        (e = this.$pcForm) !== null && e !== void 0 && e.getFieldState(this.$formName) && n !== this.d_value && (this.d_value = n);
      }
    }
  },
  formField: {},
  methods: {
    writeValue: function(n, e) {
      var o, u;
      this.controlled && (this.d_value = n, this.$emit("update:modelValue", n)), this.$emit("value-change", n), (o = (u = this.formField).onChange) === null || o === void 0 || o.call(u, {
        originalEvent: e,
        value: n
      });
    },
    // @todo move to @primeuix/utils
    findNonEmpty: function() {
      for (var n = arguments.length, e = new Array(n), o = 0; o < n; o++)
        e[o] = arguments[o];
      return e.find(Kt);
    }
  },
  computed: {
    $filled: function() {
      return Kt(this.d_value);
    },
    $invalid: function() {
      var n, e;
      return !this.$formNovalidate && this.findNonEmpty(this.invalid, (n = this.$pcFormField) === null || n === void 0 || (n = n.$field) === null || n === void 0 ? void 0 : n.invalid, (e = this.$pcForm) === null || e === void 0 || (e = e.getFieldState(this.$formName)) === null || e === void 0 ? void 0 : e.invalid);
    },
    $formName: function() {
      var n;
      return this.$formNovalidate ? void 0 : this.name || ((n = this.$formControl) === null || n === void 0 ? void 0 : n.name);
    },
    $formControl: function() {
      var n;
      return this.formControl || ((n = this.$pcFormField) === null || n === void 0 ? void 0 : n.formControl);
    },
    $formNovalidate: function() {
      var n;
      return (n = this.$formControl) === null || n === void 0 ? void 0 : n.novalidate;
    },
    $formDefaultValue: function() {
      var n, e;
      return this.findNonEmpty(this.d_value, (n = this.$pcFormField) === null || n === void 0 ? void 0 : n.initialValue, (e = this.$pcForm) === null || e === void 0 || (e = e.initialValues) === null || e === void 0 ? void 0 : e[this.$formName]);
    },
    $formValue: function() {
      var n, e;
      return this.findNonEmpty((n = this.$pcFormField) === null || n === void 0 || (n = n.$field) === null || n === void 0 ? void 0 : n.value, (e = this.$pcForm) === null || e === void 0 || (e = e.getFieldState(this.$formName)) === null || e === void 0 ? void 0 : e.value);
    },
    controlled: function() {
      return this.$inProps.hasOwnProperty("modelValue") || !this.$inProps.hasOwnProperty("modelValue") && !this.$inProps.hasOwnProperty("defaultValue");
    },
    // @deprecated use $filled instead
    filled: function() {
      return this.$filled;
    }
  }
}, Pn = {
  name: "BaseInput",
  extends: go,
  props: {
    size: {
      type: String,
      default: null
    },
    fluid: {
      type: Boolean,
      default: null
    },
    variant: {
      type: String,
      default: null
    }
  },
  inject: {
    $parentInstance: {
      default: void 0
    },
    $pcFluid: {
      default: void 0
    }
  },
  computed: {
    $variant: function() {
      var n;
      return (n = this.variant) !== null && n !== void 0 ? n : this.$primevue.config.inputStyle || this.$primevue.config.inputVariant;
    },
    $fluid: function() {
      var n;
      return (n = this.fluid) !== null && n !== void 0 ? n : !!this.$pcFluid;
    },
    // @deprecated use $fluid instead
    hasFluid: function() {
      return this.$fluid;
    }
  }
}, mo = `
    .p-inputtext {
        font-family: inherit;
        font-feature-settings: inherit;
        font-size: 1rem;
        color: dt('inputtext.color');
        background: dt('inputtext.background');
        padding-block: dt('inputtext.padding.y');
        padding-inline: dt('inputtext.padding.x');
        border: 1px solid dt('inputtext.border.color');
        transition:
            background dt('inputtext.transition.duration'),
            color dt('inputtext.transition.duration'),
            border-color dt('inputtext.transition.duration'),
            outline-color dt('inputtext.transition.duration'),
            box-shadow dt('inputtext.transition.duration');
        appearance: none;
        border-radius: dt('inputtext.border.radius');
        outline-color: transparent;
        box-shadow: dt('inputtext.shadow');
    }

    .p-inputtext:enabled:hover {
        border-color: dt('inputtext.hover.border.color');
    }

    .p-inputtext:enabled:focus {
        border-color: dt('inputtext.focus.border.color');
        box-shadow: dt('inputtext.focus.ring.shadow');
        outline: dt('inputtext.focus.ring.width') dt('inputtext.focus.ring.style') dt('inputtext.focus.ring.color');
        outline-offset: dt('inputtext.focus.ring.offset');
    }

    .p-inputtext.p-invalid {
        border-color: dt('inputtext.invalid.border.color');
    }

    .p-inputtext.p-variant-filled {
        background: dt('inputtext.filled.background');
    }

    .p-inputtext.p-variant-filled:enabled:hover {
        background: dt('inputtext.filled.hover.background');
    }

    .p-inputtext.p-variant-filled:enabled:focus {
        background: dt('inputtext.filled.focus.background');
    }

    .p-inputtext:disabled {
        opacity: 1;
        background: dt('inputtext.disabled.background');
        color: dt('inputtext.disabled.color');
    }

    .p-inputtext::placeholder {
        color: dt('inputtext.placeholder.color');
    }

    .p-inputtext.p-invalid::placeholder {
        color: dt('inputtext.invalid.placeholder.color');
    }

    .p-inputtext-sm {
        font-size: dt('inputtext.sm.font.size');
        padding-block: dt('inputtext.sm.padding.y');
        padding-inline: dt('inputtext.sm.padding.x');
    }

    .p-inputtext-lg {
        font-size: dt('inputtext.lg.font.size');
        padding-block: dt('inputtext.lg.padding.y');
        padding-inline: dt('inputtext.lg.padding.x');
    }

    .p-inputtext-fluid {
        width: 100%;
    }
`, yo = {
  root: function(n) {
    var e = n.instance, o = n.props;
    return ["p-inputtext p-component", {
      "p-filled": e.$filled,
      "p-inputtext-sm p-inputfield-sm": o.size === "small",
      "p-inputtext-lg p-inputfield-lg": o.size === "large",
      "p-invalid": e.$invalid,
      "p-variant-filled": e.$variant === "filled",
      "p-inputtext-fluid": e.$fluid
    }];
  }
}, ko = Z.extend({
  name: "inputtext",
  style: mo,
  classes: yo
}), $o = {
  name: "BaseInputText",
  extends: Pn,
  style: ko,
  provide: function() {
    return {
      $pcInputText: this,
      $parentInstance: this
    };
  }
};
function wt(t) {
  "@babel/helpers - typeof";
  return wt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(n) {
    return typeof n;
  } : function(n) {
    return n && typeof Symbol == "function" && n.constructor === Symbol && n !== Symbol.prototype ? "symbol" : typeof n;
  }, wt(t);
}
function wo(t, n, e) {
  return (n = xo(n)) in t ? Object.defineProperty(t, n, { value: e, enumerable: !0, configurable: !0, writable: !0 }) : t[n] = e, t;
}
function xo(t) {
  var n = Co(t, "string");
  return wt(n) == "symbol" ? n : n + "";
}
function Co(t, n) {
  if (wt(t) != "object" || !t) return t;
  var e = t[Symbol.toPrimitive];
  if (e !== void 0) {
    var o = e.call(t, n);
    if (wt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (n === "string" ? String : Number)(t);
}
var Xt = {
  name: "InputText",
  extends: $o,
  inheritAttrs: !1,
  methods: {
    onInput: function(n) {
      this.writeValue(n.target.value, n);
    }
  },
  computed: {
    attrs: function() {
      return w(this.ptmi("root", {
        context: {
          filled: this.$filled,
          disabled: this.disabled
        }
      }), this.formField);
    },
    dataP: function() {
      return lt(wo({
        invalid: this.$invalid,
        fluid: this.$fluid,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    }
  }
}, So = ["value", "name", "disabled", "aria-invalid", "data-p"];
function Bo(t, n, e, o, u, a) {
  return r(), s("input", w({
    type: "text",
    class: t.cx("root"),
    value: t.d_value,
    name: t.name,
    disabled: t.disabled,
    "aria-invalid": t.$invalid || void 0,
    "data-p": a.dataP,
    onInput: n[0] || (n[0] = function() {
      return a.onInput && a.onInput.apply(a, arguments);
    })
  }, a.attrs), null, 16, So);
}
Xt.render = Bo;
var _o = `
    .p-iconfield {
        position: relative;
        display: block;
    }

    .p-inputicon {
        position: absolute;
        top: 50%;
        margin-top: calc(-1 * (dt('icon.size') / 2));
        color: dt('iconfield.icon.color');
        line-height: 1;
        z-index: 1;
    }

    .p-iconfield .p-inputicon:first-child {
        inset-inline-start: dt('form.field.padding.x');
    }

    .p-iconfield .p-inputicon:last-child {
        inset-inline-end: dt('form.field.padding.x');
    }

    .p-iconfield .p-inputtext:not(:first-child),
    .p-iconfield .p-inputwrapper:not(:first-child) .p-inputtext {
        padding-inline-start: calc((dt('form.field.padding.x') * 2) + dt('icon.size'));
    }

    .p-iconfield .p-inputtext:not(:last-child) {
        padding-inline-end: calc((dt('form.field.padding.x') * 2) + dt('icon.size'));
    }

    .p-iconfield:has(.p-inputfield-sm) .p-inputicon {
        font-size: dt('form.field.sm.font.size');
        width: dt('form.field.sm.font.size');
        height: dt('form.field.sm.font.size');
        margin-top: calc(-1 * (dt('form.field.sm.font.size') / 2));
    }

    .p-iconfield:has(.p-inputfield-lg) .p-inputicon {
        font-size: dt('form.field.lg.font.size');
        width: dt('form.field.lg.font.size');
        height: dt('form.field.lg.font.size');
        margin-top: calc(-1 * (dt('form.field.lg.font.size') / 2));
    }
`, Po = {
  root: "p-iconfield"
}, To = Z.extend({
  name: "iconfield",
  style: _o,
  classes: Po
}), Io = {
  name: "BaseIconField",
  extends: nt,
  style: To,
  provide: function() {
    return {
      $pcIconField: this,
      $parentInstance: this
    };
  }
}, Tn = {
  name: "IconField",
  extends: Io,
  inheritAttrs: !1
};
function Ao(t, n, e, o, u, a) {
  return r(), s("div", w({
    class: t.cx("root")
  }, t.ptmi("root")), [E(t.$slots, "default")], 16);
}
Tn.render = Ao;
var zo = {
  root: "p-inputicon"
}, Lo = Z.extend({
  name: "inputicon",
  classes: zo
}), No = {
  name: "BaseInputIcon",
  extends: nt,
  style: Lo,
  props: {
    class: null
  },
  provide: function() {
    return {
      $pcInputIcon: this,
      $parentInstance: this
    };
  }
}, In = {
  name: "InputIcon",
  extends: No,
  inheritAttrs: !1,
  computed: {
    containerClass: function() {
      return [this.cx("root"), this.class];
    }
  }
};
function Fo(t, n, e, o, u, a) {
  return r(), s("span", w({
    class: a.containerClass
  }, t.ptmi("root"), {
    "aria-hidden": "true"
  }), [E(t.$slots, "default")], 16);
}
In.render = Fo;
const vn = /* @__PURE__ */ W({
  __name: "SearchField",
  props: {
    modelValue: {},
    placeholder: {}
  },
  emits: ["update:modelValue"],
  setup(t, { emit: n }) {
    const e = n;
    return (o, u) => (r(), x(i(Tn), { class: "km-search" }, {
      default: _(() => [
        m(i(In), null, {
          default: _(() => [
            m(i(K), {
              icon: "tabler:search",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }),
        m(i(Xt), {
          class: "km-search-input",
          "aria-label": t.placeholder || "Search",
          "model-value": t.modelValue,
          placeholder: t.placeholder || "Search",
          "onUpdate:modelValue": u[0] || (u[0] = (a) => e("update:modelValue", a ?? ""))
        }, null, 8, ["aria-label", "model-value", "placeholder"]),
        t.modelValue ? (r(), x(i(St), {
          key: 0,
          text: "",
          severity: "secondary",
          class: "km-search-clear",
          "aria-label": "Clear search",
          onClick: u[1] || (u[1] = (a) => e("update:modelValue", ""))
        }, {
          icon: _(() => [
            m(i(K), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        })) : y("", !0)
      ]),
      _: 1
    }));
  }
}), Oo = { class: "km-field" }, Vo = { class: "km-field-label" }, Ro = {
  key: 0,
  class: "km-field-help"
}, zt = /* @__PURE__ */ W({
  __name: "FormField",
  props: {
    label: {},
    help: {}
  },
  setup(t) {
    return (n, e) => (r(), s("label", Oo, [
      l("span", Vo, $(t.label), 1),
      E(n.$slots, "default"),
      t.help ? (r(), s("small", Ro, $(t.help), 1)) : y("", !0)
    ]));
  }
}), fn = /* @__PURE__ */ W({
  __name: "TextInput",
  props: {
    modelValue: {},
    type: { default: "text" },
    placeholder: {},
    readonly: { type: Boolean },
    disabled: { type: Boolean },
    autocomplete: {},
    min: {},
    max: {},
    step: {},
    mono: { type: Boolean }
  },
  emits: ["update:modelValue"],
  setup(t, { emit: n }) {
    const e = n;
    return (o, u) => (r(), x(i(Xt), {
      class: tt(["km-input", t.mono && "mono"]),
      type: t.type,
      "model-value": String(t.modelValue),
      placeholder: t.placeholder,
      readonly: t.readonly,
      disabled: t.disabled,
      autocomplete: t.autocomplete,
      min: t.min,
      max: t.max,
      step: t.step,
      "onUpdate:modelValue": u[0] || (u[0] = (a) => e("update:modelValue", a ?? ""))
    }, null, 8, ["class", "type", "model-value", "placeholder", "readonly", "disabled", "autocomplete", "min", "max", "step"]));
  }
});
var Eo = `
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
`, jo = {
  root: function(n) {
    var e = n.props;
    return ["p-tag p-component", {
      "p-tag-info": e.severity === "info",
      "p-tag-success": e.severity === "success",
      "p-tag-warn": e.severity === "warn",
      "p-tag-danger": e.severity === "danger",
      "p-tag-secondary": e.severity === "secondary",
      "p-tag-contrast": e.severity === "contrast",
      "p-tag-rounded": e.rounded
    }];
  },
  icon: "p-tag-icon",
  label: "p-tag-label"
}, Do = Z.extend({
  name: "tag",
  style: Eo,
  classes: jo
}), Ko = {
  name: "BaseTag",
  extends: nt,
  props: {
    value: null,
    severity: null,
    rounded: Boolean,
    icon: String
  },
  style: Do,
  provide: function() {
    return {
      $pcTag: this,
      $parentInstance: this
    };
  }
};
function xt(t) {
  "@babel/helpers - typeof";
  return xt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(n) {
    return typeof n;
  } : function(n) {
    return n && typeof Symbol == "function" && n.constructor === Symbol && n !== Symbol.prototype ? "symbol" : typeof n;
  }, xt(t);
}
function Uo(t, n, e) {
  return (n = Mo(n)) in t ? Object.defineProperty(t, n, { value: e, enumerable: !0, configurable: !0, writable: !0 }) : t[n] = e, t;
}
function Mo(t) {
  var n = Wo(t, "string");
  return xt(n) == "symbol" ? n : n + "";
}
function Wo(t, n) {
  if (xt(t) != "object" || !t) return t;
  var e = t[Symbol.toPrimitive];
  if (e !== void 0) {
    var o = e.call(t, n);
    if (xt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (n === "string" ? String : Number)(t);
}
var An = {
  name: "Tag",
  extends: Ko,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return lt(Uo({
        rounded: this.rounded
      }, this.severity, this.severity));
    }
  }
}, Ho = ["data-p"];
function Go(t, n, e, o, u, a) {
  return r(), s("span", w({
    class: t.cx("root"),
    "data-p": a.dataP
  }, t.ptmi("root")), [t.$slots.icon ? (r(), x(ut(t.$slots.icon), w({
    key: 0,
    class: t.cx("icon")
  }, t.ptm("icon")), null, 16, ["class"])) : t.icon ? (r(), s("span", w({
    key: 1,
    class: [t.cx("icon"), t.icon]
  }, t.ptm("icon")), null, 16)) : y("", !0), t.value != null || t.$slots.default ? E(t.$slots, "default", {
    key: 2
  }, function() {
    return [l("span", w({
      class: t.cx("label")
    }, t.ptm("label")), $(t.value), 17)];
  }) : y("", !0)], 16, Ho);
}
An.render = Go;
const qo = {
  key: 0,
  class: "km-pill-dot",
  "aria-hidden": "true"
}, Lt = /* @__PURE__ */ W({
  __name: "Pill",
  props: {
    severity: { default: "secondary" },
    dot: { type: Boolean },
    icon: {}
  },
  setup(t) {
    return (n, e) => (r(), x(i(An), {
      severity: t.severity || void 0,
      class: "km-pill kx-tag-sm"
    }, {
      default: _(() => [
        t.dot ? (r(), s("span", qo)) : t.icon ? (r(), x(i(K), {
          key: 1,
          icon: t.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])) : y("", !0),
        E(n.$slots, "default")
      ]),
      _: 3
    }, 8, ["severity"]));
  }
}), Zo = { class: "km-notice-text" }, Nt = /* @__PURE__ */ W({
  __name: "Notice",
  props: {
    severity: { default: "info" }
  },
  emits: ["dismiss"],
  setup(t, { emit: n }) {
    const e = n, o = (u) => u === "danger" ? "tabler:alert-triangle" : u === "success" ? "tabler:circle-check" : "tabler:info-circle";
    return (u, a) => (r(), s("div", {
      class: tt(["km-notice", `is-${t.severity}`]),
      role: "status"
    }, [
      m(i(K), {
        icon: o(t.severity),
        "aria-hidden": "true"
      }, null, 8, ["icon"]),
      l("span", Zo, [
        E(u.$slots, "default")
      ]),
      l("button", {
        class: "km-notice-x",
        "aria-label": "Dismiss",
        onClick: a[0] || (a[0] = (v) => e("dismiss"))
      }, [
        m(i(K), {
          icon: "tabler:x",
          "aria-hidden": "true"
        })
      ])
    ], 2));
  }
});
var Jo = `
    .p-progressspinner {
        position: relative;
        margin: 0 auto;
        width: 100px;
        height: 100px;
        display: inline-block;
    }

    .p-progressspinner::before {
        content: '';
        display: block;
        padding-top: 100%;
    }

    .p-progressspinner-spin {
        height: 100%;
        transform-origin: center center;
        width: 100%;
        position: absolute;
        top: 0;
        bottom: 0;
        left: 0;
        right: 0;
        margin: auto;
        animation: p-progressspinner-rotate 2s linear infinite;
    }

    .p-progressspinner-circle {
        stroke-dasharray: 89, 200;
        stroke-dashoffset: 0;
        stroke: dt('progressspinner.colorOne');
        animation:
            p-progressspinner-dash 1.5s ease-in-out infinite,
            p-progressspinner-color 6s ease-in-out infinite;
        stroke-linecap: round;
    }

    @keyframes p-progressspinner-rotate {
        100% {
            transform: rotate(360deg);
        }
    }
    @keyframes p-progressspinner-dash {
        0% {
            stroke-dasharray: 1, 200;
            stroke-dashoffset: 0;
        }
        50% {
            stroke-dasharray: 89, 200;
            stroke-dashoffset: -35px;
        }
        100% {
            stroke-dasharray: 89, 200;
            stroke-dashoffset: -124px;
        }
    }
    @keyframes p-progressspinner-color {
        100%,
        0% {
            stroke: dt('progressspinner.color.one');
        }
        40% {
            stroke: dt('progressspinner.color.two');
        }
        66% {
            stroke: dt('progressspinner.color.three');
        }
        80%,
        90% {
            stroke: dt('progressspinner.color.four');
        }
    }
`, Qo = {
  root: "p-progressspinner",
  spin: "p-progressspinner-spin",
  circle: "p-progressspinner-circle"
}, Yo = Z.extend({
  name: "progressspinner",
  style: Jo,
  classes: Qo
}), Xo = {
  name: "BaseProgressSpinner",
  extends: nt,
  props: {
    strokeWidth: {
      type: String,
      default: "2"
    },
    fill: {
      type: String,
      default: "none"
    },
    animationDuration: {
      type: String,
      default: "2s"
    }
  },
  style: Yo,
  provide: function() {
    return {
      $pcProgressSpinner: this,
      $parentInstance: this
    };
  }
}, zn = {
  name: "ProgressSpinner",
  extends: Xo,
  inheritAttrs: !1,
  computed: {
    svgStyle: function() {
      return {
        "animation-duration": this.animationDuration
      };
    }
  }
}, ta = ["fill", "stroke-width"];
function na(t, n, e, o, u, a) {
  return r(), s("div", w({
    class: t.cx("root"),
    role: "progressbar"
  }, t.ptmi("root")), [(r(), s("svg", w({
    class: t.cx("spin"),
    viewBox: "25 25 50 50",
    style: a.svgStyle
  }, t.ptm("spin")), [l("circle", w({
    class: t.cx("circle"),
    cx: "50",
    cy: "50",
    r: "20",
    fill: t.fill,
    "stroke-width": t.strokeWidth,
    strokeMiterlimit: "10"
  }, t.ptm("circle")), null, 16, ta)], 16))], 16);
}
zn.render = na;
const ea = { class: "km-loading" }, oa = { key: 0 }, Gt = /* @__PURE__ */ W({
  __name: "Spinner",
  props: {
    label: {}
  },
  setup(t) {
    return (n, e) => (r(), s("div", ea, [
      m(i(zn), {
        style: { width: "22px", height: "22px", margin: "0" },
        "aria-label": t.label || "Loading"
      }, null, 8, ["aria-label"]),
      t.label ? (r(), s("span", oa, $(t.label), 1)) : y("", !0)
    ]));
  }
}), aa = { class: "kx-empty" }, ra = { class: "kx-empty-ico" }, ia = { class: "kx-empty-title" }, la = {
  key: 0,
  class: "kx-empty-sub"
}, Ln = /* @__PURE__ */ W({
  __name: "EmptyState",
  props: {
    icon: {},
    title: {},
    hint: {},
    cta: {},
    ctaIcon: {}
  },
  emits: ["cta"],
  setup(t) {
    return (n, e) => (r(), s("div", aa, [
      l("div", ra, [
        m(i(K), {
          icon: t.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ]),
      l("div", ia, $(t.title), 1),
      t.hint || n.$slots.hint ? (r(), s("p", la, [
        E(n.$slots, "hint", {}, () => [
          I($(t.hint), 1)
        ])
      ])) : y("", !0),
      t.cta ? (r(), x(i(St), {
        key: 1,
        label: t.cta,
        onClick: e[0] || (e[0] = (o) => n.$emit("cta"))
      }, Yn({ _: 2 }, [
        t.ctaIcon ? {
          name: "icon",
          fn: _(({ class: o }) => [
            m(i(K), {
              icon: t.ctaIcon,
              class: tt(o),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : y("", !0)
    ]));
  }
});
var Nn = {
  name: "TimesCircleIcon",
  extends: Ft
};
function sa(t) {
  return pa(t) || ca(t) || ua(t) || da();
}
function da() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function ua(t, n) {
  if (t) {
    if (typeof t == "string") return qt(t, n);
    var e = {}.toString.call(t).slice(8, -1);
    return e === "Object" && t.constructor && (e = t.constructor.name), e === "Map" || e === "Set" ? Array.from(t) : e === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(e) ? qt(t, n) : void 0;
  }
}
function ca(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function pa(t) {
  if (Array.isArray(t)) return qt(t);
}
function qt(t, n) {
  (n == null || n > t.length) && (n = t.length);
  for (var e = 0, o = Array(n); e < n; e++) o[e] = t[e];
  return o;
}
function ba(t, n, e, o, u, a) {
  return r(), s("svg", w({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), sa(n[0] || (n[0] = [l("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M7 14C5.61553 14 4.26215 13.5895 3.11101 12.8203C1.95987 12.0511 1.06266 10.9579 0.532846 9.67879C0.00303296 8.3997 -0.13559 6.99224 0.134506 5.63437C0.404603 4.2765 1.07129 3.02922 2.05026 2.05026C3.02922 1.07129 4.2765 0.404603 5.63437 0.134506C6.99224 -0.13559 8.3997 0.00303296 9.67879 0.532846C10.9579 1.06266 12.0511 1.95987 12.8203 3.11101C13.5895 4.26215 14 5.61553 14 7C14 8.85652 13.2625 10.637 11.9497 11.9497C10.637 13.2625 8.85652 14 7 14ZM7 1.16667C5.84628 1.16667 4.71846 1.50879 3.75918 2.14976C2.79989 2.79074 2.05222 3.70178 1.61071 4.76768C1.16919 5.83358 1.05367 7.00647 1.27876 8.13803C1.50384 9.26958 2.05941 10.309 2.87521 11.1248C3.69102 11.9406 4.73042 12.4962 5.86198 12.7212C6.99353 12.9463 8.16642 12.8308 9.23232 12.3893C10.2982 11.9478 11.2093 11.2001 11.8502 10.2408C12.4912 9.28154 12.8333 8.15373 12.8333 7C12.8333 5.45291 12.2188 3.96918 11.1248 2.87521C10.0308 1.78125 8.5471 1.16667 7 1.16667ZM4.66662 9.91668C4.58998 9.91704 4.51404 9.90209 4.44325 9.87271C4.37246 9.84333 4.30826 9.8001 4.2544 9.74557C4.14516 9.6362 4.0838 9.48793 4.0838 9.33335C4.0838 9.17876 4.14516 9.0305 4.2544 8.92113L6.17553 7L4.25443 5.07891C4.15139 4.96832 4.09529 4.82207 4.09796 4.67094C4.10063 4.51982 4.16185 4.37563 4.26872 4.26876C4.3756 4.16188 4.51979 4.10066 4.67091 4.09799C4.82204 4.09532 4.96829 4.15142 5.07887 4.25446L6.99997 6.17556L8.92106 4.25446C9.03164 4.15142 9.1779 4.09532 9.32903 4.09799C9.48015 4.10066 9.62434 4.16188 9.73121 4.26876C9.83809 4.37563 9.89931 4.51982 9.90198 4.67094C9.90464 4.82207 9.84855 4.96832 9.74551 5.07891L7.82441 7L9.74554 8.92113C9.85478 9.0305 9.91614 9.17876 9.91614 9.33335C9.91614 9.48793 9.85478 9.6362 9.74554 9.74557C9.69168 9.8001 9.62748 9.84333 9.55669 9.87271C9.4859 9.90209 9.40996 9.91704 9.33332 9.91668C9.25668 9.91704 9.18073 9.90209 9.10995 9.87271C9.03916 9.84333 8.97495 9.8001 8.9211 9.74557L6.99997 7.82444L5.07884 9.74557C5.02499 9.8001 4.96078 9.84333 4.88999 9.87271C4.81921 9.90209 4.74326 9.91704 4.66662 9.91668Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Nn.render = ba;
var va = `
    .p-chip {
        display: inline-flex;
        align-items: center;
        background: dt('chip.background');
        color: dt('chip.color');
        border-radius: dt('chip.border.radius');
        padding-block: dt('chip.padding.y');
        padding-inline: dt('chip.padding.x');
        gap: dt('chip.gap');
    }

    .p-chip-icon {
        color: dt('chip.icon.color');
        font-size: dt('chip.icon.size');
        width: dt('chip.icon.size');
        height: dt('chip.icon.size');
    }

    .p-chip-image {
        border-radius: 50%;
        width: dt('chip.image.width');
        height: dt('chip.image.height');
        margin-inline-start: calc(-1 * dt('chip.padding.y'));
    }

    .p-chip:has(.p-chip-remove-icon) {
        padding-inline-end: dt('chip.padding.y');
    }

    .p-chip:has(.p-chip-image) {
        padding-block-start: calc(dt('chip.padding.y') / 2);
        padding-block-end: calc(dt('chip.padding.y') / 2);
    }

    .p-chip-remove-icon {
        cursor: pointer;
        font-size: dt('chip.remove.icon.size');
        width: dt('chip.remove.icon.size');
        height: dt('chip.remove.icon.size');
        color: dt('chip.remove.icon.color');
        border-radius: 50%;
        transition:
            outline-color dt('chip.transition.duration'),
            box-shadow dt('chip.transition.duration');
        outline-color: transparent;
    }

    .p-chip-remove-icon:focus-visible {
        box-shadow: dt('chip.remove.icon.focus.ring.shadow');
        outline: dt('chip.remove.icon.focus.ring.width') dt('chip.remove.icon.focus.ring.style') dt('chip.remove.icon.focus.ring.color');
        outline-offset: dt('chip.remove.icon.focus.ring.offset');
    }
`, fa = {
  root: "p-chip p-component",
  image: "p-chip-image",
  icon: "p-chip-icon",
  label: "p-chip-label",
  removeIcon: "p-chip-remove-icon"
}, ha = Z.extend({
  name: "chip",
  style: va,
  classes: fa
}), ga = {
  name: "BaseChip",
  extends: nt,
  props: {
    label: {
      type: [String, Number],
      default: null
    },
    icon: {
      type: String,
      default: null
    },
    image: {
      type: String,
      default: null
    },
    removable: {
      type: Boolean,
      default: !1
    },
    removeIcon: {
      type: String,
      default: void 0
    }
  },
  style: ha,
  provide: function() {
    return {
      $pcChip: this,
      $parentInstance: this
    };
  }
}, Fn = {
  name: "Chip",
  extends: ga,
  inheritAttrs: !1,
  emits: ["remove"],
  data: function() {
    return {
      visible: !0
    };
  },
  methods: {
    onKeydown: function(n) {
      (n.key === "Enter" || n.key === "Backspace") && this.close(n);
    },
    close: function(n) {
      this.visible = !1, this.$emit("remove", n);
    }
  },
  computed: {
    dataP: function() {
      return lt({
        removable: this.removable
      });
    }
  },
  components: {
    TimesCircleIcon: Nn
  }
}, ma = ["aria-label", "data-p"], ya = ["src"];
function ka(t, n, e, o, u, a) {
  return u.visible ? (r(), s("div", w({
    key: 0,
    class: t.cx("root"),
    "aria-label": t.label
  }, t.ptmi("root"), {
    "data-p": a.dataP
  }), [E(t.$slots, "default", {}, function() {
    return [t.image ? (r(), s("img", w({
      key: 0,
      src: t.image
    }, t.ptm("image"), {
      class: t.cx("image")
    }), null, 16, ya)) : t.$slots.icon ? (r(), x(ut(t.$slots.icon), w({
      key: 1,
      class: t.cx("icon")
    }, t.ptm("icon")), null, 16, ["class"])) : t.icon ? (r(), s("span", w({
      key: 2,
      class: [t.cx("icon"), t.icon]
    }, t.ptm("icon")), null, 16)) : y("", !0), t.label !== null ? (r(), s("div", w({
      key: 3,
      class: t.cx("label")
    }, t.ptm("label")), $(t.label), 17)) : y("", !0)];
  }), t.removable ? E(t.$slots, "removeicon", {
    key: 0,
    removeCallback: a.close,
    keydownCallback: a.onKeydown
  }, function() {
    return [(r(), x(ut(t.removeIcon ? "span" : "TimesCircleIcon"), w({
      class: [t.cx("removeIcon"), t.removeIcon],
      onClick: a.close,
      onKeydown: a.onKeydown
    }, t.ptm("removeIcon")), null, 16, ["class", "onClick", "onKeydown"]))];
  }) : y("", !0)], 16, ma)) : y("", !0);
}
Fn.render = ka;
var $a = `
    .p-radiobutton {
        position: relative;
        display: inline-flex;
        user-select: none;
        vertical-align: bottom;
        width: dt('radiobutton.width');
        height: dt('radiobutton.height');
    }

    .p-radiobutton-input {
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
        border: 1px solid transparent;
        border-radius: 50%;
    }

    .p-radiobutton-box {
        display: flex;
        justify-content: center;
        align-items: center;
        border-radius: 50%;
        border: 1px solid dt('radiobutton.border.color');
        background: dt('radiobutton.background');
        width: dt('radiobutton.width');
        height: dt('radiobutton.height');
        transition:
            background dt('radiobutton.transition.duration'),
            color dt('radiobutton.transition.duration'),
            border-color dt('radiobutton.transition.duration'),
            box-shadow dt('radiobutton.transition.duration'),
            outline-color dt('radiobutton.transition.duration');
        outline-color: transparent;
        box-shadow: dt('radiobutton.shadow');
    }

    .p-radiobutton-icon {
        transition-duration: dt('radiobutton.transition.duration');
        background: transparent;
        font-size: dt('radiobutton.icon.size');
        width: dt('radiobutton.icon.size');
        height: dt('radiobutton.icon.size');
        border-radius: 50%;
        backface-visibility: hidden;
        transform: translateZ(0) scale(0.1);
    }

    .p-radiobutton:not(.p-disabled):has(.p-radiobutton-input:hover) .p-radiobutton-box {
        border-color: dt('radiobutton.hover.border.color');
    }

    .p-radiobutton-checked .p-radiobutton-box {
        border-color: dt('radiobutton.checked.border.color');
        background: dt('radiobutton.checked.background');
    }

    .p-radiobutton-checked .p-radiobutton-box .p-radiobutton-icon {
        background: dt('radiobutton.icon.checked.color');
        transform: translateZ(0) scale(1, 1);
        visibility: visible;
    }

    .p-radiobutton-checked:not(.p-disabled):has(.p-radiobutton-input:hover) .p-radiobutton-box {
        border-color: dt('radiobutton.checked.hover.border.color');
        background: dt('radiobutton.checked.hover.background');
    }

    .p-radiobutton:not(.p-disabled):has(.p-radiobutton-input:hover).p-radiobutton-checked .p-radiobutton-box .p-radiobutton-icon {
        background: dt('radiobutton.icon.checked.hover.color');
    }

    .p-radiobutton:not(.p-disabled):has(.p-radiobutton-input:focus-visible) .p-radiobutton-box {
        border-color: dt('radiobutton.focus.border.color');
        box-shadow: dt('radiobutton.focus.ring.shadow');
        outline: dt('radiobutton.focus.ring.width') dt('radiobutton.focus.ring.style') dt('radiobutton.focus.ring.color');
        outline-offset: dt('radiobutton.focus.ring.offset');
    }

    .p-radiobutton-checked:not(.p-disabled):has(.p-radiobutton-input:focus-visible) .p-radiobutton-box {
        border-color: dt('radiobutton.checked.focus.border.color');
    }

    .p-radiobutton.p-invalid > .p-radiobutton-box {
        border-color: dt('radiobutton.invalid.border.color');
    }

    .p-radiobutton.p-variant-filled .p-radiobutton-box {
        background: dt('radiobutton.filled.background');
    }

    .p-radiobutton.p-variant-filled.p-radiobutton-checked .p-radiobutton-box {
        background: dt('radiobutton.checked.background');
    }

    .p-radiobutton.p-variant-filled:not(.p-disabled):has(.p-radiobutton-input:hover).p-radiobutton-checked .p-radiobutton-box {
        background: dt('radiobutton.checked.hover.background');
    }

    .p-radiobutton.p-disabled {
        opacity: 1;
    }

    .p-radiobutton.p-disabled .p-radiobutton-box {
        background: dt('radiobutton.disabled.background');
        border-color: dt('radiobutton.checked.disabled.border.color');
    }

    .p-radiobutton-checked.p-disabled .p-radiobutton-box .p-radiobutton-icon {
        background: dt('radiobutton.icon.disabled.color');
    }

    .p-radiobutton-sm,
    .p-radiobutton-sm .p-radiobutton-box {
        width: dt('radiobutton.sm.width');
        height: dt('radiobutton.sm.height');
    }

    .p-radiobutton-sm .p-radiobutton-icon {
        font-size: dt('radiobutton.icon.sm.size');
        width: dt('radiobutton.icon.sm.size');
        height: dt('radiobutton.icon.sm.size');
    }

    .p-radiobutton-lg,
    .p-radiobutton-lg .p-radiobutton-box {
        width: dt('radiobutton.lg.width');
        height: dt('radiobutton.lg.height');
    }

    .p-radiobutton-lg .p-radiobutton-icon {
        font-size: dt('radiobutton.icon.lg.size');
        width: dt('radiobutton.icon.lg.size');
        height: dt('radiobutton.icon.lg.size');
    }
`, wa = {
  root: function(n) {
    var e = n.instance, o = n.props;
    return ["p-radiobutton p-component", {
      "p-radiobutton-checked": e.checked,
      "p-disabled": o.disabled,
      "p-invalid": e.$pcRadioButtonGroup ? e.$pcRadioButtonGroup.$invalid : e.$invalid,
      "p-variant-filled": e.$variant === "filled",
      "p-radiobutton-sm p-inputfield-sm": o.size === "small",
      "p-radiobutton-lg p-inputfield-lg": o.size === "large"
    }];
  },
  box: "p-radiobutton-box",
  input: "p-radiobutton-input",
  icon: "p-radiobutton-icon"
}, xa = Z.extend({
  name: "radiobutton",
  style: $a,
  classes: wa
}), Ca = {
  name: "BaseRadioButton",
  extends: Pn,
  props: {
    value: null,
    binary: Boolean,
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
  style: xa,
  provide: function() {
    return {
      $pcRadioButton: this,
      $parentInstance: this
    };
  }
};
function Ct(t) {
  "@babel/helpers - typeof";
  return Ct = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(n) {
    return typeof n;
  } : function(n) {
    return n && typeof Symbol == "function" && n.constructor === Symbol && n !== Symbol.prototype ? "symbol" : typeof n;
  }, Ct(t);
}
function Sa(t, n, e) {
  return (n = Ba(n)) in t ? Object.defineProperty(t, n, { value: e, enumerable: !0, configurable: !0, writable: !0 }) : t[n] = e, t;
}
function Ba(t) {
  var n = _a(t, "string");
  return Ct(n) == "symbol" ? n : n + "";
}
function _a(t, n) {
  if (Ct(t) != "object" || !t) return t;
  var e = t[Symbol.toPrimitive];
  if (e !== void 0) {
    var o = e.call(t, n);
    if (Ct(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (n === "string" ? String : Number)(t);
}
var Zt = {
  name: "RadioButton",
  extends: Ca,
  inheritAttrs: !1,
  emits: ["change", "focus", "blur"],
  inject: {
    $pcRadioButtonGroup: {
      default: void 0
    }
  },
  methods: {
    getPTOptions: function(n) {
      var e = n === "root" ? this.ptmi : this.ptm;
      return e(n, {
        context: {
          checked: this.checked,
          disabled: this.disabled
        }
      });
    },
    onChange: function(n) {
      if (!this.disabled && !this.readonly) {
        var e = this.binary ? !this.checked : this.value;
        this.$pcRadioButtonGroup ? this.$pcRadioButtonGroup.writeValue(e, n) : this.writeValue(e, n), this.$emit("change", n);
      }
    },
    onFocus: function(n) {
      this.$emit("focus", n);
    },
    onBlur: function(n) {
      var e, o;
      this.$emit("blur", n), (e = (o = this.formField).onBlur) === null || e === void 0 || e.call(o, n);
    }
  },
  computed: {
    groupName: function() {
      return this.$pcRadioButtonGroup ? this.$pcRadioButtonGroup.groupName : this.$formName;
    },
    checked: function() {
      var n = this.$pcRadioButtonGroup ? this.$pcRadioButtonGroup.d_value : this.d_value;
      return n != null && (this.binary ? !!n : mn(n, this.value));
    },
    dataP: function() {
      return lt(Sa({
        invalid: this.$invalid,
        checked: this.checked,
        disabled: this.disabled,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    }
  }
}, Pa = ["data-p-checked", "data-p-disabled", "data-p"], Ta = ["id", "value", "name", "checked", "tabindex", "disabled", "readonly", "aria-labelledby", "aria-label", "aria-invalid"], Ia = ["data-p"], Aa = ["data-p"];
function za(t, n, e, o, u, a) {
  return r(), s("div", w({
    class: t.cx("root")
  }, a.getPTOptions("root"), {
    "data-p-checked": a.checked,
    "data-p-disabled": t.disabled,
    "data-p": a.dataP
  }), [l("input", w({
    id: t.inputId,
    type: "radio",
    class: [t.cx("input"), t.inputClass],
    style: t.inputStyle,
    value: t.value,
    name: a.groupName,
    checked: a.checked,
    tabindex: t.tabindex,
    disabled: t.disabled,
    readonly: t.readonly,
    "aria-labelledby": t.ariaLabelledby,
    "aria-label": t.ariaLabel,
    "aria-invalid": t.invalid || void 0,
    onFocus: n[0] || (n[0] = function() {
      return a.onFocus && a.onFocus.apply(a, arguments);
    }),
    onBlur: n[1] || (n[1] = function() {
      return a.onBlur && a.onBlur.apply(a, arguments);
    }),
    onChange: n[2] || (n[2] = function() {
      return a.onChange && a.onChange.apply(a, arguments);
    })
  }, a.getPTOptions("input")), null, 16, Ta), l("div", w({
    class: t.cx("box")
  }, a.getPTOptions("box"), {
    "data-p": a.dataP
  }), [l("div", w({
    class: t.cx("icon")
  }, a.getPTOptions("icon"), {
    "data-p": a.dataP
  }), null, 16, Aa)], 16, Ia)], 16, Pa);
}
Zt.render = za;
const La = { class: "kx-wcmount" }, Na = {
  key: 0,
  class: "kx-wcmount-fail",
  role: "alert"
}, Et = /* @__PURE__ */ W({
  __name: "WcMount",
  props: {
    tag: {},
    config: {},
    schema: {},
    meta: {},
    provider: {},
    label: {},
    attrs: {}
  },
  emits: ["change", "select", "created", "close", "error"],
  setup(t, { emit: n }) {
    const e = t, o = n, u = z(null), a = z(!1);
    let v = null, g = 0;
    const S = /* @__PURE__ */ new Set();
    function A(k) {
      k.composedPath()[0] === v && (k.stopPropagation(), o("change", k.detail));
    }
    function B(k) {
      return k.composedPath()[0] !== v ? !1 : (k.stopPropagation(), !0);
    }
    function C(k) {
      B(k) && o("select", k.detail);
    }
    function b(k) {
      B(k) && o("created", k.detail);
    }
    function F(k) {
      B(k) && o("close", k.detail);
    }
    function P(k) {
      B(k) && o("error", k.detail);
    }
    function N(k) {
      if (typeof k == "string") return k;
      try {
        return JSON.stringify(k ?? {});
      } catch {
        return null;
      }
    }
    function j() {
      if (!v) return;
      const k = N(e.config);
      if (k !== null && v.setAttribute("config", k), e.schema !== void 0 && e.schema !== null) {
        const V = N(e.schema);
        V !== null && v.setAttribute("schema", V);
      }
      if (e.meta !== void 0 && e.meta !== null) {
        const V = N(e.meta);
        V !== null && v.setAttribute("meta", V);
      }
      e.provider && v.setAttribute("provider", e.provider), e.label && v.setAttribute("label", e.label);
      const H = e.attrs || {};
      for (const V of [...S])
        (!(V in H) || H[V] == null) && (v.removeAttribute(V), S.delete(V));
      for (const [V, O] of Object.entries(H)) {
        if (O == null) continue;
        const D = typeof O == "object" ? N(O) : String(O);
        D !== null && (v.setAttribute(V, D), S.add(V));
      }
    }
    function R(k = v) {
      k && (k.removeEventListener("config-changed", A), k.removeEventListener("change", A), k.removeEventListener("select", C), k.removeEventListener("created", b), k.removeEventListener("close", F), k.removeEventListener("error", P), k === v && (v = null), S.clear());
    }
    async function J(k) {
      if (!customElements.get(k))
        try {
          await oe(k, { timeoutMs: 8e3 });
        } catch {
        }
    }
    async function et() {
      const k = ++g, H = u.value, V = e.tag;
      if (a.value = !1, !!H && (R(), H.innerHTML = "", !!V))
        try {
          if (await J(V), k !== g || u.value !== H || e.tag !== V) return;
          const O = document.createElement(V);
          O.classList.add("kx-wcmount-surface"), v = O, j(), O.addEventListener("config-changed", A), O.addEventListener("change", A), O.addEventListener("select", C), O.addEventListener("created", b), O.addEventListener("close", F), O.addEventListener("error", P), O.style.display = "block", H.appendChild(O), a.value = !customElements.get(V);
        } catch {
          k === g && (a.value = !0);
        }
    }
    async function Q() {
      a.value = !1, await kn(), await et();
    }
    return Xn(et), Ut(() => e.tag, et), Ut(() => [e.config, e.schema, e.meta, e.provider, e.label, e.attrs], j, { deep: !0 }), te(() => {
      g += 1, R();
    }), (k, H) => (r(), s("div", La, [
      a.value ? (r(), s("div", Na, [
        H[0] || (H[0] = l("span", null, "This setup panel couldn’t load.", -1)),
        l("button", {
          type: "button",
          onClick: Q
        }, "Try again")
      ])) : (r(), s("div", {
        key: 1,
        ref_key: "host",
        ref: u
      }, null, 512))
    ]));
  }
}), jt = 100;
function st(t, n) {
  const e = t?.response?.data ?? t?.data;
  return typeof e?.error == "string" && e.error ? e.error : typeof e?.message == "string" && e.message ? e.message : t instanceof Error ? t.message : n;
}
function Fa() {
  const t = z([]), n = z([]), e = z([]), o = z(""), u = z(!0), a = z(!1), v = z("");
  let g = 0;
  async function S() {
    const F = [];
    for (let P = 0; ; P += jt) {
      const { data: N } = await at.get(`/api/v1/users?limit=${jt}&offset=${P}`), j = N?.users ?? [];
      if (F.push(...j), j.length < jt) return F;
    }
  }
  async function A() {
    const F = ++g;
    u.value = !0, v.value = "";
    const P = S().then(
      (N) => {
        F === g && (e.value = N, o.value = "");
      },
      (N) => {
        F === g && (e.value = [], o.value = st(N, "failed to load role holders"));
      }
    );
    try {
      const [N, j] = await Promise.all([
        at.get("/api/v1/security/scopes?view=permissions&include_unavailable=true"),
        at.get("/api/v1/security/policies?assignable=true")
      ]);
      if (F !== g) return;
      t.value = N.data?.scopes ?? [], n.value = j.data?.policies ?? [], await P;
    } catch (N) {
      F === g && (v.value = st(N, "failed to load security"));
    } finally {
      F === g && (u.value = !1);
    }
  }
  async function B(F) {
    const N = (await at.get(`/api/v1/security/scopes?id=${encodeURIComponent(F)}`)).data?.scopes?.[0];
    if (!N) throw new Error("Role no longer available");
    return N;
  }
  async function C(F) {
    a.value = !0, v.value = "";
    try {
      return await at.post("/api/v1/security/scopes", F), await A(), !0;
    } catch (P) {
      return v.value = st(P, "failed to save scope"), !1;
    } finally {
      a.value = !1;
    }
  }
  async function b(F) {
    a.value = !0, v.value = "";
    try {
      return await at.delete(`/api/v1/security/scopes?slug=${encodeURIComponent(F)}`), await A(), !0;
    } catch (P) {
      return v.value = st(P, "failed to delete scope"), !1;
    } finally {
      a.value = !1;
    }
  }
  return { scopes: t, assignablePolicies: n, accounts: e, accountsError: o, loading: u, saving: a, error: v, load: A, loadComposition: B, saveScope: C, deleteScope: b };
}
function Oa() {
  const t = z([]), n = z(!1), e = z(!1), o = z(""), u = z(""), a = z(null);
  let v = 0;
  async function g() {
    const B = ++v;
    n.value = !0, o.value = "";
    try {
      const { data: C } = await at.get("/api/v1/security/delegations");
      if (C?.success !== !0 || !Array.isArray(C.delegations))
        throw new Error(C?.error || "Delegation inventory is unconfirmed");
      B === v && (t.value = C.delegations);
    } catch (C) {
      B === v && (o.value = st(C, "Could not load run-as permissions"));
    } finally {
      B === v && (n.value = !1);
    }
  }
  async function S() {
    if (!a.value || e.value) return;
    const B = a.value;
    e.value = !0, o.value = "", u.value = "";
    try {
      const { data: C } = B.method === "save" ? await at.post("/api/v1/security/delegations", B.request) : await at.delete("/api/v1/security/delegations", { data: B.request });
      if (C?.success !== !0) throw new Error(C?.error || "Run-as request is unconfirmed");
      a.value = null, u.value = B.method === "save" ? "Run-as permission saved" : "Run-as permission revoked", await g();
    } catch (C) {
      o.value = st(C, "Could not confirm run-as request");
      const b = C?.response?.status;
      b && b >= 400 && b < 500 && (a.value = null);
    } finally {
      e.value = !1;
    }
  }
  async function A(B, C) {
    a.value || e.value || (a.value = { method: B, request: {
      ...C,
      principal: { ...C.principal },
      ...C.groups ? { groups: [...C.groups].sort() } : {}
    } }, await S());
  }
  return { delegations: t, loading: n, saving: e, error: o, confirmation: u, pending: a, load: g, mutate: A, submit: S };
}
const Va = {
  class: "ks-runas kx-system-pane",
  "aria-label": "Run-as permissions"
}, Ra = { class: "kx-system-tools" }, Ea = { class: "ks-runas-head kx-system-toolbar" }, ja = { class: "ks-runas-count" }, Da = { class: "ks-runas-acts" }, Ka = { class: "kx-system-body ks-runas-body" }, Ua = {
  key: 0,
  role: "alert"
}, Ma = { class: "ks-runas-form-head" }, Wa = ["disabled", "inert"], Ha = { class: "ks-runas-steps" }, Ga = {
  key: 0,
  class: "ks-runas-chips",
  "aria-label": "Selected groups"
}, qa = { class: "ks-runas-component-options" }, Za = ["for"], Ja = ["for"], Qa = { class: "ks-runas-form-foot" }, Ya = {
  key: 3,
  class: "ks-runas-pending"
}, Xa = {
  key: 6,
  class: "ks-runas-list"
}, tr = { class: "ks-runas-grant-body" }, nr = { class: "ks-runas-grant-line" }, er = {
  key: 0,
  class: "ks-runas-who"
}, or = { class: "ks-runas-verb" }, ar = { class: "ks-runas-who" }, rr = { class: "ks-runas-grant-meta" }, ir = { key: 0 }, lr = { key: 1 }, sr = { key: 2 }, dr = /* @__PURE__ */ W({
  __name: "Delegations",
  props: {
    scopes: {}
  },
  setup(t, { expose: n }) {
    const e = t, o = Oa(), { delegations: u, loading: a, saving: v, error: g, confirmation: S, pending: A } = o, B = z(!1), C = z(!1), b = z(""), F = z(""), P = z(!0), N = ne(), j = z([]), R = L(() => v.value || !!A.value), J = L(() => !!b.value && j.value.length > 0 && (P.value || !!F.value)), et = L(() => {
      const T = {};
      for (const f of e.scopes) T[f.id] = f.label || "Group unavailable";
      return T;
    }), Q = z({});
    Ut(u, async (T) => {
      const f = [...new Set(T.map((h) => h.principal.id))].filter((h) => !Q.value[h]);
      if (f.length)
        try {
          const { data: h } = await at.post("/api/v1/principals/resolve", { refs: f.map((Y) => ({ type: "user", id: Y })) }), q = { ...Q.value };
          for (const Y of Array.isArray(h?.principals) ? h.principals : [])
            Y && typeof Y.id == "string" && typeof Y.label == "string" && (q[Y.id] = Y.label);
          Q.value = q;
        } catch (h) {
          g.value = h && typeof h == "object" && "message" in h ? String(h.message) : "Could not resolve account names";
        }
    });
    const k = L(() => u.value.filter((T) => T.active)), H = L(() => u.value.filter((T) => !T.active)), V = L(() => C.value ? [...k.value, ...H.value] : k.value);
    function O(T, f) {
      if (!T || typeof T != "object") return;
      const h = T;
      R.value || h.type !== f || typeof h.id != "string" || (f === "user" ? b.value = h.id : h.id && !j.value.some((q) => q.id === h.id) && j.value.push({ id: h.id, label: typeof h.label == "string" ? h.label : h.id }));
    }
    function D(T) {
      const f = T && typeof T == "object" ? T.thread_id : void 0;
      !R.value && typeof f == "string" && (F.value = f);
    }
    function M(T) {
      g.value = T && typeof T == "object" && "message" in T ? String(T.message) : "Could not load the picker";
    }
    function ct() {
      b.value = "", F.value = "", P.value = !0, j.value = [], B.value = !0;
    }
    async function pt() {
      J.value && (await o.mutate("save", {
        principal: { kind: "user", id: b.value },
        root: P.value ? "*" : F.value,
        groups: j.value.map((T) => T.id)
      }), !g.value && !A.value && (B.value = !1));
    }
    async function ft(T) {
      await $n.confirm({
        header: "Revoke run-as permission?",
        message: `Members of ${T.groups.map((h) => et.value[h] || "Group unavailable").join(", ")} can no longer choose ${Q.value[T.principal.id] || "Account unavailable"} in the Run as setting.`,
        icon: "tabler:user-off",
        acceptLabel: "Revoke",
        rejectLabel: "Cancel",
        acceptProps: { severity: "danger" },
        rejectProps: { severity: "secondary", outlined: !0 }
      }) && await o.mutate("revoke", { principal: T.principal, root: T.root });
    }
    return n({ load: o.load }), (T, f) => (r(), s("section", Va, [
      l("div", Ra, [
        l("header", Ea, [
          l("span", ja, $(k.value.length) + " active " + $(k.value.length === 1 ? "permission" : "permissions"), 1),
          l("div", Da, [
            m(i(At), {
              icon: "tabler:refresh",
              label: "Refresh",
              disabled: i(a) || R.value,
              spin: i(a),
              onClick: i(o).load
            }, null, 8, ["disabled", "spin", "onClick"]),
            B.value ? y("", !0) : (r(), x(i(X), {
              key: 0,
              variant: "primary",
              icon: "tabler:plus",
              disabled: R.value,
              onClick: ct
            }, {
              default: _(() => [...f[9] || (f[9] = [
                I("New permission", -1)
              ])]),
              _: 1
            }, 8, ["disabled"]))
          ])
        ]),
        f[10] || (f[10] = l("p", { class: "ks-runas-lede" }, [
          I(" Agents, automations and workflows run with the access of the account set in their "),
          l("b", null, "Run as"),
          I(" setting. A permission lets members of a group choose a specific account there, typically a bot account, so the component works with that account's access instead of their own. ")
        ], -1))
      ]),
      l("div", Ka, [
        i(g) ? (r(), s("div", Ua, [
          m(i(Nt), {
            severity: "danger",
            onDismiss: f[0] || (f[0] = (h) => g.value = "")
          }, {
            default: _(() => [
              I($(i(g)), 1)
            ]),
            _: 1
          })
        ])) : y("", !0),
        i(S) ? (r(), x(i(Nt), {
          key: 1,
          "data-test": "delegation-confirmation",
          severity: "success",
          onDismiss: f[1] || (f[1] = (h) => S.value = "")
        }, {
          default: _(() => [
            I($(i(S)), 1)
          ]),
          _: 1
        })) : y("", !0),
        B.value ? (r(), s("form", {
          key: 2,
          class: "ks-runas-form",
          onSubmit: mt(pt, ["prevent"])
        }, [
          l("div", Ma, [
            f[11] || (f[11] = l("span", null, "New run-as permission", -1)),
            m(i(At), {
              icon: "tabler:x",
              label: "Cancel",
              disabled: R.value,
              onClick: f[2] || (f[2] = (h) => B.value = !1)
            }, null, 8, ["disabled"])
          ]),
          l("fieldset", {
            disabled: R.value,
            inert: R.value
          }, [
            l("ol", Ha, [
              l("li", null, [
                m(i(zt), {
                  label: "Account to run as",
                  help: "The account whose access the component uses. Its group memberships decide what the component can do."
                }, {
                  default: _(() => [
                    m(Et, {
                      tag: "wc-principal-picker",
                      attrs: { kinds: "user", placeholder: "Choose an account…" },
                      config: { principal_id: b.value },
                      onChange: f[3] || (f[3] = (h) => O(h, "user")),
                      onError: M
                    }, null, 8, ["config"])
                  ]),
                  _: 1
                })
              ]),
              l("li", null, [
                m(i(zt), {
                  label: "Who may choose it",
                  help: "Members of these groups see this account in the Run as setting. Nobody's group membership changes."
                }, {
                  default: _(() => [
                    m(Et, {
                      tag: "wc-principal-picker",
                      attrs: { kinds: "group", placeholder: "Add a group…" },
                      config: {},
                      onChange: f[4] || (f[4] = (h) => O(h, "group")),
                      onError: M
                    })
                  ]),
                  _: 1
                }),
                j.value.length ? (r(), s("div", Ga, [
                  (r(!0), s(rt, null, it(j.value, (h) => (r(), x(i(Fn), {
                    key: h.id,
                    label: h.label,
                    removable: !R.value,
                    pt: { removeIcon: { "aria-label": `Remove group ${h.label}` } },
                    onRemove: (q) => j.value = j.value.filter((Y) => Y.id !== h.id)
                  }, null, 8, ["label", "removable", "pt", "onRemove"]))), 128))
                ])) : y("", !0)
              ]),
              l("li", null, [
                l("fieldset", null, [
                  f[14] || (f[14] = l("legend", { class: "km-field-label" }, "On which components", -1)),
                  l("div", qa, [
                    l("label", {
                      class: "ks-runas-component-option",
                      for: `${i(N)}-any`
                    }, [
                      m(i(Zt), {
                        modelValue: P.value,
                        "onUpdate:modelValue": f[5] || (f[5] = (h) => P.value = h),
                        "input-id": `${i(N)}-any`,
                        name: i(N),
                        value: !0,
                        disabled: R.value
                      }, null, 8, ["modelValue", "input-id", "name", "disabled"]),
                      f[12] || (f[12] = I(" Any component ", -1))
                    ], 8, Za),
                    l("label", {
                      class: "ks-runas-component-option",
                      for: `${i(N)}-one`
                    }, [
                      m(i(Zt), {
                        modelValue: P.value,
                        "onUpdate:modelValue": f[6] || (f[6] = (h) => P.value = h),
                        "input-id": `${i(N)}-one`,
                        name: i(N),
                        value: !1,
                        disabled: R.value
                      }, null, 8, ["modelValue", "input-id", "name", "disabled"]),
                      f[13] || (f[13] = I(" One component ", -1))
                    ], 8, Ja)
                  ]),
                  f[15] || (f[15] = l("small", { class: "km-field-help" }, "The person choosing the account must also be able to manage the component.", -1))
                ]),
                P.value ? y("", !0) : (r(), x(Et, {
                  key: 0,
                  class: "ks-runas-component",
                  tag: "wc-component-picker",
                  attrs: { source: "/api/v1/security/delegations/roots", title: "Component", placeholder: "Choose a component you manage…" },
                  config: F.value ? { thread_id: F.value } : {},
                  onChange: D,
                  onError: M
                }, null, 8, ["config"]))
              ])
            ])
          ], 8, Wa),
          l("div", Qa, [
            m(i(X), {
              variant: "ghost",
              small: "",
              disabled: R.value,
              onClick: f[7] || (f[7] = (h) => B.value = !1)
            }, {
              default: _(() => [...f[16] || (f[16] = [
                I("Cancel", -1)
              ])]),
              _: 1
            }, 8, ["disabled"]),
            m(i(X), {
              variant: "primary",
              small: "",
              icon: "tabler:device-floppy",
              disabled: !J.value || R.value,
              loading: i(v),
              onClick: pt
            }, {
              default: _(() => [...f[17] || (f[17] = [
                I("Save permission", -1)
              ])]),
              _: 1
            }, 8, ["disabled", "loading"])
          ])
        ], 32)) : y("", !0),
        i(A) && !i(v) ? (r(), s("div", Ya, [
          f[19] || (f[19] = l("span", null, "We could not confirm whether the permission changed. Select Retry to check before making another change.", -1)),
          m(i(X), {
            small: "",
            onClick: i(o).submit
          }, {
            default: _(() => [...f[18] || (f[18] = [
              I("Retry", -1)
            ])]),
            _: 1
          }, 8, ["onClick"])
        ])) : y("", !0),
        H.value.length ? (r(), x(i(X), {
          key: 4,
          class: "ks-runas-history",
          variant: "ghost",
          small: "",
          "aria-expanded": C.value,
          onClick: f[8] || (f[8] = (h) => C.value = !C.value)
        }, {
          default: _(() => [
            I($(C.value ? "Hide revoked permissions" : "Show revoked permissions"), 1)
          ]),
          _: 1
        }, 8, ["aria-expanded"])) : y("", !0),
        i(a) && !i(u).length ? (r(), x(i(Gt), {
          key: 5,
          label: "Loading run-as permissions…"
        })) : V.value.length ? (r(), s("div", Xa, [
          (r(!0), s(rt, null, it(V.value, (h) => (r(), s("article", {
            key: h.policy_id,
            class: tt(["kx-card ks-runas-grant", { revoked: !h.active }])
          }, [
            m(i(K), {
              class: "ks-runas-grant-icon",
              icon: "tabler:user-shield",
              "aria-hidden": "true"
            }),
            l("div", tr, [
              l("div", nr, [
                h.active ? (r(), s("span", er, $(h.groups.map((q) => et.value[q] || "Group unavailable").join(", ")), 1)) : y("", !0),
                l("span", or, $(h.active ? "can run as" : "Permission to run as"), 1),
                l("span", ar, $(Q.value[h.principal.id] || "Account unavailable"), 1)
              ]),
              l("div", rr, [
                h.root === "*" ? (r(), s("span", ir, "on any component they manage")) : h.root_label ? (r(), s("span", lr, [
                  f[20] || (f[20] = I("on ", -1)),
                  l("b", null, $(h.root_label), 1)
                ])) : (r(), s("span", sr, "on an unavailable component"))
              ])
            ]),
            h.active ? (r(), x(i(X), {
              key: 1,
              variant: "ghost",
              small: "",
              icon: "tabler:user-off",
              disabled: R.value,
              "aria-label": `Revoke run-as permission for ${Q.value[h.principal.id] || "Account unavailable"}`,
              onClick: (q) => ft(h)
            }, {
              default: _(() => [...f[22] || (f[22] = [
                I("Revoke", -1)
              ])]),
              _: 1
            }, 8, ["disabled", "aria-label", "onClick"])) : (r(), x(i(Lt), {
              key: 0,
              severity: "secondary"
            }, {
              default: _(() => [...f[21] || (f[21] = [
                I("revoked", -1)
              ])]),
              _: 1
            }))
          ], 2))), 128))
        ])) : !i(g) && !B.value ? (r(), x(i(Ln), {
          key: 7,
          icon: "tabler:user-shield",
          title: "No active run-as permissions"
        }, {
          hint: _(() => [...f[23] || (f[23] = [
            I("Without an active permission, the Run as setting offers only ", -1),
            l("b", null, "Me", -1),
            I(".", -1)
          ])]),
          _: 1
        })) : y("", !0)
      ])
    ]));
  }
}), ur = {
  root_admin: "Full access",
  module_access: "Member access",
  module_management: "Administration",
  tool_access: "Agent tools"
}, hn = ["root_admin", "module_access", "module_management", "tool_access"];
function cr(t) {
  return t.effect === "deny" ? "Blocks" : t.intent && ur[t.intent] || "Allows";
}
function Dt(t) {
  const n = hn.indexOf(t.intent ?? "");
  return n === -1 ? hn.length : n;
}
function Tt(t) {
  return t.title || t.id;
}
function pr(t) {
  const n = /* @__PURE__ */ new Map();
  for (const e of t)
    e.surface && e.intent === "module_access" && !n.has(e.surface) && n.set(e.surface, Tt(e));
  return n;
}
function br(t, n) {
  const e = /* @__PURE__ */ new Map();
  for (const a of t) {
    const v = a.surface ?? "", g = e.get(v);
    g ? g.push(a) : e.set(v, [a]);
  }
  const o = [];
  for (const [a, v] of e)
    v.sort((g, S) => Dt(g) - Dt(S) || Tt(g).localeCompare(Tt(S)) || g.id.localeCompare(S.id)), o.push({ surface: a, title: n.get(a) ?? Tt(v[0]), policies: v });
  const u = (a) => Dt(a.policies[0]) === 0 ? 0 : 1;
  return o.sort((a, v) => u(a) - u(v) || a.title.localeCompare(v.title) || a.surface.localeCompare(v.surface));
}
function vr(t, n) {
  return n.filter((e) => e.security_groups?.includes(t)).map(({ user_id: e, email: o, full_name: u, bot_account: a }) => ({ user_id: e, email: o, full_name: u, bot_account: a })).sort((e, o) => (e.full_name || e.email).localeCompare(o.full_name || o.email) || e.user_id.localeCompare(o.user_id));
}
const fr = ["draggable"], hr = { class: "ks-pcard-row" }, gr = { class: "ks-pcard-body" }, mr = { class: "ks-pcard-head" }, yr = ["title"], kr = {
  key: 0,
  class: "ks-pcard-comment"
}, $r = {
  key: 1,
  class: "ks-pcard-comment"
}, wr = ["aria-label"], xr = ["aria-label"], On = /* @__PURE__ */ W({
  __name: "PolicyCard",
  props: {
    policy: {},
    mode: {}
  },
  emits: ["add", "remove"],
  setup(t, { emit: n }) {
    const e = t, o = n, u = L(() => e.policy.title || e.policy.id), a = L(() => cr(e.policy)), v = L(() => e.policy.effect === "deny" ? "danger" : e.policy.intent === "root_admin" || e.policy.intent === "module_management" ? "warn" : e.policy.intent === "tool_access" ? "info" : "success");
    function g(S) {
      e.mode === "locked" || !S.dataTransfer || (S.dataTransfer.setData("text/plain", e.policy.id), S.dataTransfer.effectAllowed = e.mode === "palette" ? "copy" : "move");
    }
    return (S, A) => (r(), s("div", {
      class: tt(["kx-card ks-pcard", t.mode]),
      draggable: t.mode !== "locked",
      onDragstart: g,
      onDblclick: A[2] || (A[2] = (B) => t.mode === "palette" && o("add"))
    }, [
      l("div", hr, [
        t.mode === "locked" ? (r(), x(i(K), {
          key: 0,
          icon: "tabler:lock",
          class: "ks-pcard-grip locked",
          "aria-hidden": "true"
        })) : (r(), x(i(K), {
          key: 1,
          icon: "tabler:grip-vertical",
          class: "ks-pcard-grip",
          "aria-hidden": "true"
        })),
        l("div", gr, [
          l("div", mr, [
            t.policy.available !== !1 ? (r(), x(Lt, {
              key: 0,
              severity: v.value
            }, {
              default: _(() => [
                I($(a.value), 1)
              ]),
              _: 1
            }, 8, ["severity"])) : y("", !0),
            l("span", {
              class: "ks-pcard-title",
              title: u.value
            }, $(u.value), 9, yr)
          ]),
          t.policy.available === !1 ? (r(), s("div", kr, "No longer available")) : t.policy.comment ? (r(), s("div", $r, $(t.policy.comment), 1)) : y("", !0)
        ]),
        t.mode === "palette" ? (r(), s("button", {
          key: 2,
          class: "ks-pcard-act add",
          "aria-label": `Add permission ${u.value}`,
          onClick: A[0] || (A[0] = mt((B) => o("add"), ["stop"]))
        }, [
          m(i(K), {
            icon: "tabler:plus",
            "aria-hidden": "true"
          })
        ], 8, wr)) : t.mode === "selected" ? (r(), s("button", {
          key: 3,
          class: "ks-pcard-act remove",
          "aria-label": `Remove permission ${u.value}`,
          onClick: A[1] || (A[1] = mt((B) => o("remove"), ["stop"]))
        }, [
          m(i(K), {
            icon: "tabler:x",
            "aria-hidden": "true"
          })
        ], 8, xr)) : y("", !0)
      ])
    ], 42, fr));
  }
}), Cr = ["aria-label"], Sr = { class: "ks-pgroup-head" }, Br = { class: "ks-pgroup-title" }, _r = {
  key: 0,
  class: "ks-pane-sub"
}, Pt = /* @__PURE__ */ W({
  __name: "PolicyGroups",
  props: {
    policies: {},
    titles: {},
    mode: {}
  },
  emits: ["add"],
  setup(t, { emit: n }) {
    const e = t, o = n, u = L(() => br(e.policies, e.titles));
    return (a, v) => (r(!0), s(rt, null, it(u.value, (g) => (r(), s("section", {
      key: g.surface,
      class: "ks-pgroup",
      "aria-label": g.title
    }, [
      l("header", Sr, [
        l("span", Br, $(g.title), 1),
        g.policies.length > 1 ? (r(), s("span", _r, $(g.policies.length), 1)) : y("", !0)
      ]),
      (r(!0), s(rt, null, it(g.policies, (S) => (r(), x(On, {
        key: S.id,
        policy: S,
        mode: t.mode,
        onAdd: (A) => o("add", S.id)
      }, null, 8, ["policy", "mode", "onAdd"]))), 128))
    ], 8, Cr))), 128));
  }
}), Pr = {
  class: "ks-holders",
  "aria-label": "Assigned to"
}, Tr = {
  key: 0,
  class: "ks-holders-empty",
  role: "alert"
}, Ir = {
  key: 1,
  class: "ks-holders-list"
}, Ar = ["title"], zr = {
  key: 2,
  class: "ks-holders-empty"
}, gn = /* @__PURE__ */ W({
  __name: "RoleHolders",
  props: {
    roleId: {},
    accounts: {},
    error: {}
  },
  setup(t) {
    const n = t, e = L(() => vr(n.roleId, n.accounts));
    return (o, u) => (r(), s("section", Pr, [
      m(i(K), {
        icon: "tabler:users",
        class: "ks-holders-icon",
        "aria-hidden": "true"
      }),
      u[0] || (u[0] = l("span", { class: "ks-holders-label" }, "Assigned to", -1)),
      t.error ? (r(), s("span", Tr, "Assignments are unavailable: " + $(t.error), 1)) : e.value.length ? (r(), s("ul", Ir, [
        (r(!0), s(rt, null, it(e.value, (a) => (r(), s("li", {
          key: a.user_id,
          class: "ks-holder",
          title: a.email || a.full_name
        }, [
          a.bot_account ? (r(), x(i(K), {
            key: 0,
            icon: "tabler:robot",
            "aria-label": "Bot"
          })) : y("", !0),
          I(" " + $(a.full_name || a.email), 1)
        ], 8, Ar))), 128))
      ])) : (r(), s("span", zr, "No one yet. Assign roles in System → Users."))
    ]));
  }
}), Lr = { class: "ks" }, Nr = { class: "ks-rail-search" }, Fr = { class: "ks-rail-list" }, Or = {
  key: 0,
  class: "ks-rail-group"
}, Vr = ["onClick"], Rr = { class: "ks-scope-name" }, Er = ["onClick"], jr = { class: "ks-scope-name" }, Dr = {
  key: 0,
  class: "ks-builder"
}, Kr = { class: "ks-builder-head" }, Ur = { class: "ks-builder-title" }, Mr = { class: "ks-builder-acts" }, Wr = {
  key: 0,
  class: "ks-overlay-warn"
}, Hr = {
  key: 1,
  class: "ks-view-note"
}, Gr = { class: "ks-fields" }, qr = {
  key: 0,
  class: "ks-pane locked-pane"
}, Zr = { class: "ks-pane-head" }, Jr = { class: "ks-pane-sub" }, Qr = { class: "ks-pane-body" }, Yr = {
  key: 0,
  class: "ks-pane-empty"
}, Xr = { class: "ks-pane" }, ti = { class: "ks-pane-search" }, ni = { class: "ks-pane-body" }, ei = {
  key: 0,
  class: "ks-pane-empty"
}, oi = { class: "ks-pane-head" }, ai = { class: "ks-pane-sub" }, ri = { class: "ks-pane-body" }, ii = ["onDrop"], li = {
  key: 0,
  class: "ks-drop-hint"
}, si = {
  key: 1,
  class: "ks-view"
}, di = { class: "ks-builder-head" }, ui = { class: "ks-builder-title" }, ci = { class: "ks-builder-acts" }, pi = {
  key: 0,
  class: "ks-view-note"
}, bi = { class: "ks-view-list" }, vi = { class: "ks-pane-body" }, fi = {
  key: 0,
  class: "ks-pane-empty"
}, hi = {
  key: 1,
  class: "ks-view-note",
  role: "alert"
}, gi = {
  key: 2,
  class: "ks-technical-list"
}, mi = {
  key: 3,
  class: "ks-view-note"
}, yi = {
  key: 1,
  class: "ks-ext-block"
}, ki = { class: "ks-ext-head" }, $i = { class: "ks-pane-body ks-view-list" }, wi = {
  key: 2,
  class: "kx-system-body"
}, xi = /* @__PURE__ */ W({
  __name: "Security",
  setup(t) {
    const n = Fa(), { scopes: e, assignablePolicies: o, accounts: u, accountsError: a, loading: v, saving: g, error: S } = n, A = z(""), B = z(""), C = z(null), b = z(null), F = z(null), P = cn(null), N = z(!1), j = cn(/* @__PURE__ */ new Set());
    let R = 0;
    const J = z("scopes"), et = z(null), Q = z(!1);
    async function k(c) {
      J.value = String(c), c === "delegations" && (Q.value = !0, await kn(), await et.value?.load());
    }
    async function H() {
      q(), await n.load();
    }
    Zn(async () => {
      await H(), J.value === "delegations" && await et.value?.load();
    });
    const V = L(() => {
      const c = A.value.trim().toLowerCase(), d = (p) => !c || p.label.toLowerCase().includes(c) || p.id.toLowerCase().includes(c);
      return {
        custom: e.value.filter((p) => p.source === "custom" && d(p)),
        builtin: e.value.filter((p) => p.source !== "custom" && d(p))
      };
    }), O = L(() => e.value.find((c) => c.id === C.value) || null), D = L(() => O.value && O.value.source !== "custom" ? O.value : null), M = L(() => !!b.value?.target), ct = L(() => D.value?.policies ?? []), pt = L(() => M.value ? ct.value : []), ft = L(() => new Map(o.value.map((c) => [c.id, c]))), T = L(() => pr(o.value)), f = L(() => {
      const c = O.value, d = M.value ? c?.overlay_policies : c?.policies;
      return new Map((d ?? []).map((p) => [p.id, p]));
    }), h = L(() => (b.value?.policyIds ?? []).map((c) => f.value.get(c) ?? ft.value.get(c) ?? { id: c, available: !1 }));
    function q() {
      R++, N.value = !1, P.value = null, F.value && (F.value.open = !1);
    }
    async function Y(c) {
      const d = c.currentTarget, p = D.value;
      if (!d.open || !p || P.value && !P.value.error) return;
      const U = { scope: null, loading: !0, error: "" };
      P.value = U;
      try {
        const dt = await n.loadComposition(p.id);
        if (P.value !== U) return;
        P.value = { scope: dt, loading: !1, error: "" };
      } catch (dt) {
        if (P.value !== U) return;
        P.value = { scope: null, loading: !1, error: st(dt, "Failed to load technical policies") };
      }
    }
    const tn = L(() => {
      const c = P.value?.scope;
      if (!c) return [];
      const d = new Set(ct.value.map((p) => p.id));
      return (c.base_policies ?? c.policies).filter((p) => !d.has(p.id));
    });
    function nn(c) {
      return [...new Set([...c.policies, ...c.overlay_policies ?? []].filter((d) => d.available !== !1 && ft.value.has(d.id)).map((d) => d.id))];
    }
    const en = L(() => O.value && nn(O.value).length > 0), on = L(() => {
      if (!b.value) return [];
      const c = /* @__PURE__ */ new Set([...b.value.policyIds, ...M.value ? j.value : []]), d = B.value.trim().toLowerCase();
      return o.value.filter((p) => !c.has(p.id) && (!d || (p.title || "").toLowerCase().includes(d) || p.id.toLowerCase().includes(d) || (p.comment || "").toLowerCase().includes(d)));
    });
    function an(c) {
      q(), B.value = "", C.value = c.id, b.value = c.source === "custom" ? { slug: c.slug || "", label: c.label, description: c.description, policyIds: c.policies.map((d) => d.id), enabled: c.enabled, isNew: !1, target: "" } : null;
    }
    function Ot() {
      q(), B.value = "", C.value = null, b.value = { slug: Array.from(crypto.getRandomValues(new Uint8Array(16)), (c) => c.toString(16).padStart(2, "0")).join(""), label: "", description: "", policyIds: [], enabled: !0, isNew: !0, target: "" };
    }
    function rn(c) {
      const d = nn(c);
      d.length && (Ot(), Object.assign(b.value, {
        label: c.label ? `Copy of ${c.label}` : "",
        description: c.description,
        policyIds: d
      }));
    }
    function ln(c) {
      return c.replace(/[^a-z0-9]+/gi, "_").replace(/^_+|_+$/g, "");
    }
    async function Vn(c) {
      const d = R;
      N.value = !0;
      try {
        const p = P.value?.scope ?? await n.loadComposition(c.id);
        if (d !== R) return;
        q(), B.value = "", j.value = new Set((p.base_policies ?? p.policies).map((U) => U.id)), b.value = {
          slug: c.overlay_slug || ln(c.id),
          label: c.label || bt(c.id),
          description: c.description,
          policyIds: (c.overlay_policies ?? []).map((U) => U.id),
          enabled: !0,
          isNew: !c.overlay_slug,
          target: c.id
        };
      } catch (p) {
        d === R && (S.value = st(p, "Failed to open the role extension"));
      } finally {
        d === R && (N.value = !1);
      }
    }
    function Vt(c, d) {
      !b.value || b.value.policyIds.includes(c) || M.value && j.value.has(c) || ft.value.has(c) && b.value.policyIds.splice(d ?? b.value.policyIds.length, 0, c);
    }
    function Rn(c) {
      b.value && (b.value.policyIds = b.value.policyIds.filter((d) => d !== c));
    }
    function En(c) {
      const d = c.dataTransfer?.getData("text/plain");
      d && Vt(d);
    }
    function jn(c, d) {
      c.stopPropagation();
      const p = c.dataTransfer?.getData("text/plain");
      if (!p || !b.value || p === d) return;
      const U = b.value.policyIds, dt = U.indexOf(p);
      if (dt === -1) {
        Vt(p, U.indexOf(d));
        return;
      }
      U.splice(dt, 1), U.splice(U.indexOf(d), 0, p);
    }
    const Dn = L(() => b.value ? !b.value.isNew || b.value.target ? b.value.slug : `${ln(b.value.label.normalize("NFKD").replace(/\p{M}/gu, "")).toLowerCase() || "role"}_${b.value.slug}` : ""), sn = L(() => !!b.value && b.value.label.trim() !== "" && (!b.value.isNew || b.value.policyIds.length > 0)), ht = z("");
    let gt = null;
    ee(() => {
      gt && clearTimeout(gt);
    });
    function Kn(c) {
      ht.value = c, gt && clearTimeout(gt), gt = setTimeout(() => {
        ht.value = "";
      }, 3e3);
    }
    async function Un() {
      if (!b.value || !sn.value) return;
      const c = b.value, d = Dn.value, p = b.value.target, U = b.value.label.trim() || d;
      await n.saveScope({
        slug: d,
        target: p,
        label: b.value.label.trim(),
        description: b.value.description.trim(),
        policies: [...b.value.policyIds],
        enabled: b.value.enabled
      }) && (c.slug = d, c.isNew = !1, b.value === c && (C.value = p || `kickside.security.scopes:${d}`), Kn(`Saved “${U}”. The role will be available when assigning users.`));
    }
    async function Mn() {
      if (!b.value || b.value.isNew) return;
      const c = M.value;
      if (!await $n.confirm({
        header: c ? "Remove extension?" : "Delete role?",
        message: c ? "This removes the added permissions. Users keep the role’s original permissions." : "This removes the custom role and its permissions.",
        icon: "tabler:trash",
        acceptLabel: c ? "Remove extension" : "Delete",
        rejectLabel: "Cancel",
        acceptProps: { severity: "danger" },
        rejectProps: { severity: "secondary", outlined: !0 }
      })) return;
      await n.deleteScope(b.value.slug) && (b.value = null, C.value = null);
    }
    function bt(c) {
      return c.includes(":") ? c.split(":").slice(-1)[0] : c;
    }
    return (c, d) => (r(), s("div", Lr, [
      m(Fe, {
        value: J.value,
        label: "Security administration",
        items: [
          { value: "scopes", label: "Roles" },
          { value: "delegations", label: "Run as" }
        ],
        "onUpdate:value": k
      }, null, 8, ["value"]),
      Q.value ? vt((r(), x(dr, {
        key: 0,
        ref_key: "delegationPanel",
        ref: et,
        scopes: i(e)
      }, null, 8, ["scopes"])), [
        [pn, J.value === "delegations"]
      ]) : y("", !0),
      i(S) ? (r(), x(i(Nt), {
        key: 1,
        severity: "danger",
        class: "ks-top-notice",
        onDismiss: d[0] || (d[0] = (p) => S.value = "")
      }, {
        default: _(() => [
          I($(i(S)), 1)
        ]),
        _: 1
      })) : ht.value ? (r(), x(i(Nt), {
        key: 2,
        severity: "success",
        class: "ks-top-notice",
        onDismiss: d[1] || (d[1] = (p) => ht.value = "")
      }, {
        default: _(() => [
          I($(ht.value), 1)
        ]),
        _: 1
      })) : y("", !0),
      J.value === "scopes" && i(v) && !i(e).length ? (r(), x(i(Gt), {
        key: 3,
        label: "Loading security…"
      })) : vt((r(), x(i(Ee), { key: 4 }, {
        rail: _(() => [
          m(i(Me), {
            title: "Roles",
            count: i(e).length
          }, {
            actions: _(() => [
              m(i(At), {
                icon: "tabler:plus",
                label: "New role",
                disabled: i(g),
                onClick: Ot
              }, null, 8, ["disabled"]),
              m(i(At), {
                icon: "tabler:refresh",
                label: "Refresh",
                disabled: i(v),
                spin: i(v),
                onClick: H
              }, null, 8, ["disabled", "spin"])
            ]),
            _: 1
          }, 8, ["count"]),
          l("div", Nr, [
            m(i(vn), {
              modelValue: A.value,
              "onUpdate:modelValue": d[2] || (d[2] = (p) => A.value = p),
              placeholder: "Find a role…"
            }, null, 8, ["modelValue"])
          ]),
          l("div", Fr, [
            V.value.custom.length ? (r(), s("div", Or, "Custom")) : y("", !0),
            (r(!0), s(rt, null, it(V.value.custom, (p) => (r(), s("button", {
              key: p.id,
              class: tt(["ks-scope-row", { active: p.id === C.value }]),
              onClick: (U) => an(p)
            }, [
              l("span", Rr, $(p.label || bt(p.id)), 1)
            ], 10, Vr))), 128)),
            d[11] || (d[11] = l("div", { class: "ks-rail-group" }, "Default", -1)),
            (r(!0), s(rt, null, it(V.value.builtin, (p) => (r(), s("button", {
              key: p.id,
              class: tt(["ks-scope-row", { active: p.id === C.value }]),
              onClick: (U) => an(p)
            }, [
              l("span", jr, $(p.label || bt(p.id)), 1)
            ], 10, Er))), 128))
          ])
        ]),
        default: _(() => [
          b.value ? (r(), s("div", Dr, [
            l("div", Kr, [
              l("div", Ur, [
                m(i(K), {
                  icon: M.value ? "tabler:stack-2" : "tabler:shield-lock",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                l("span", null, $(M.value ? `Extend ${b.value.label || bt(b.value.target)}` : b.value.isNew ? "New role" : b.value.label || b.value.slug), 1),
                M.value ? (r(), x(i(Lt), {
                  key: 0,
                  severity: "warn"
                }, {
                  default: _(() => [...d[12] || (d[12] = [
                    I("Additional permissions", -1)
                  ])]),
                  _: 1
                })) : y("", !0)
              ]),
              l("div", Mr, [
                !b.value.isNew && !M.value && O.value ? (r(), x(i(X), {
                  key: 0,
                  variant: "soft",
                  small: "",
                  icon: "tabler:copy",
                  disabled: i(g) || !en.value,
                  onClick: d[3] || (d[3] = (p) => rn(O.value))
                }, {
                  default: _(() => [...d[13] || (d[13] = [
                    I("Copy permissions", -1)
                  ])]),
                  _: 1
                }, 8, ["disabled"])) : y("", !0),
                b.value.isNew ? y("", !0) : (r(), x(i(X), {
                  key: 1,
                  variant: "danger",
                  small: "",
                  icon: "tabler:trash",
                  disabled: i(g),
                  onClick: Mn
                }, {
                  default: _(() => [
                    I($(M.value ? "Remove extension" : "Delete"), 1)
                  ]),
                  _: 1
                }, 8, ["disabled"])),
                m(i(X), {
                  variant: "primary",
                  small: "",
                  icon: "tabler:device-floppy",
                  loading: i(g),
                  disabled: !sn.value,
                  onClick: Un
                }, {
                  default: _(() => [
                    I($(M.value ? "Save extension" : "Save role"), 1)
                  ]),
                  _: 1
                }, 8, ["loading", "disabled"])
              ])
            ]),
            M.value ? (r(), s("div", Wr, [
              m(i(K), {
                icon: "tabler:alert-triangle",
                "aria-hidden": "true"
              }),
              l("span", null, [
                d[14] || (d[14] = I("Adding permissions grants them to ", -1)),
                l("b", null, "everyone assigned " + $(O.value?.label || bt(b.value.target)), 1),
                d[15] || (d[15] = I(". You can remove permissions added by this extension. To restrict access, create a new role with only the permissions needed.", -1))
              ])
            ])) : (r(), s("p", Hr, "Choose the permissions this role grants, then assign it in System → Users. To restrict a Member, assign this role instead of Member; other assigned roles may still grant access.")),
            l("div", Gr, [
              m(i(zt), { label: "Name" }, {
                default: _(() => [
                  m(i(fn), {
                    modelValue: b.value.label,
                    "onUpdate:modelValue": d[4] || (d[4] = (p) => b.value.label = p),
                    placeholder: "Reviewer"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              }),
              m(i(zt), { label: "Description" }, {
                default: _(() => [
                  m(i(fn), {
                    modelValue: b.value.description,
                    "onUpdate:modelValue": d[5] || (d[5] = (p) => b.value.description = p),
                    placeholder: "Read-only reviewer role"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })
            ]),
            C.value ? (r(), x(gn, {
              key: 2,
              "role-id": C.value,
              accounts: i(u),
              error: i(a)
            }, null, 8, ["role-id", "accounts", "error"])) : y("", !0),
            l("div", {
              class: tt(["ks-panes", { three: M.value }])
            }, [
              M.value ? (r(), s("section", qr, [
                l("header", Zr, [
                  d[16] || (d[16] = l("span", null, "Original permissions", -1)),
                  l("span", Jr, $(pt.value.length) + " · locked", 1)
                ]),
                l("div", Qr, [
                  m(Pt, {
                    policies: pt.value,
                    titles: T.value,
                    mode: "locked"
                  }, null, 8, ["policies", "titles"]),
                  pt.value.length ? y("", !0) : (r(), s("div", Yr, "No original permissions available to assign."))
                ])
              ])) : y("", !0),
              l("section", Xr, [
                d[17] || (d[17] = l("header", { class: "ks-pane-head" }, [
                  l("span", null, "Available permissions"),
                  l("span", { class: "ks-pane-sub" }, "Click + to add")
                ], -1)),
                l("div", ti, [
                  m(i(vn), {
                    modelValue: B.value,
                    "onUpdate:modelValue": d[6] || (d[6] = (p) => B.value = p),
                    placeholder: "Search permissions…"
                  }, null, 8, ["modelValue"])
                ]),
                l("div", ni, [
                  m(Pt, {
                    policies: on.value,
                    titles: T.value,
                    mode: "palette",
                    onAdd: Vt
                  }, null, 8, ["policies", "titles"]),
                  on.value.length ? y("", !0) : (r(), s("div", ei, "No matching permissions."))
                ])
              ]),
              l("section", {
                class: "ks-pane drop",
                onDragover: d[8] || (d[8] = mt(() => {
                }, ["prevent"])),
                onDrop: En
              }, [
                l("header", oi, [
                  l("span", null, $(M.value ? "Added by you" : "In this role"), 1),
                  l("span", ai, $(h.value.length) + " " + $(h.value.length === 1 ? "permission" : "permissions"), 1)
                ]),
                l("div", ri, [
                  (r(!0), s(rt, null, it(h.value, (p) => (r(), s("div", {
                    key: p.id,
                    onDragover: d[7] || (d[7] = mt(() => {
                    }, ["prevent"])),
                    onDrop: (U) => jn(U, p.id)
                  }, [
                    m(On, {
                      policy: p,
                      mode: "selected",
                      onRemove: (U) => Rn(p.id)
                    }, null, 8, ["policy", "onRemove"])
                  ], 40, ii))), 128)),
                  h.value.length ? y("", !0) : (r(), s("div", li, [
                    m(i(K), {
                      icon: "tabler:drag-drop",
                      "aria-hidden": "true"
                    }),
                    d[18] || (d[18] = l("span", null, "Use + on an available permission, or drag it here.", -1))
                  ]))
                ])
              ], 32)
            ], 2)
          ])) : D.value ? (r(), s("div", si, [
            l("div", di, [
              l("div", ui, [
                m(i(K), {
                  icon: "tabler:shield",
                  "aria-hidden": "true"
                }),
                l("span", null, $(D.value.label || bt(D.value.id)), 1)
              ]),
              l("div", ci, [
                m(i(X), {
                  variant: "primary",
                  small: "",
                  icon: "tabler:stack-2",
                  loading: N.value,
                  disabled: P.value?.loading,
                  onClick: d[9] || (d[9] = (p) => Vn(D.value))
                }, {
                  default: _(() => [
                    I($(D.value.overlay_slug ? "Edit extension" : "Add permissions"), 1)
                  ]),
                  _: 1
                }, 8, ["loading", "disabled"]),
                m(i(X), {
                  variant: "soft",
                  small: "",
                  icon: "tabler:copy",
                  disabled: !en.value,
                  onClick: d[10] || (d[10] = (p) => rn(D.value))
                }, {
                  default: _(() => [...d[19] || (d[19] = [
                    I("Copy permissions", -1)
                  ])]),
                  _: 1
                }, 8, ["disabled"])
              ])
            ]),
            D.value.description ? (r(), s("p", pi, $(D.value.description), 1)) : y("", !0),
            d[23] || (d[23] = l("p", { class: "ks-view-note" }, " Adding permissions affects everyone with this role. Copy permissions starts a custom role with the permissions available to assign. ", -1)),
            m(gn, {
              "role-id": D.value.id,
              accounts: i(u),
              error: i(a)
            }, null, 8, ["role-id", "accounts", "error"]),
            l("section", bi, [
              d[20] || (d[20] = l("header", { class: "ks-pane-head" }, "Permissions", -1)),
              l("div", vi, [
                m(Pt, {
                  policies: ct.value,
                  titles: T.value,
                  mode: "locked"
                }, null, 8, ["policies", "titles"]),
                ct.value.length ? y("", !0) : (r(), s("div", fi, "No permissions in the original role."))
              ])
            ]),
            (r(), s("details", {
              key: D.value.id,
              ref_key: "technicalDetails",
              ref: F,
              class: "ks-technical",
              onToggle: Y
            }, [
              d[21] || (d[21] = l("summary", null, "Technical policies", -1)),
              P.value?.loading ? (r(), x(i(Gt), {
                key: 0,
                label: "Loading technical policies…"
              })) : P.value?.error ? (r(), s("p", hi, $(P.value.error) + ". Reopen to try again.", 1)) : tn.value.length ? (r(), s("ul", gi, [
                (r(!0), s(rt, null, it(tn.value, (p) => (r(), s("li", {
                  key: p.id
                }, [
                  l("code", null, $(p.id), 1)
                ]))), 128))
              ])) : P.value ? (r(), s("p", mi, "No additional technical policies.")) : y("", !0)
            ], 32)),
            D.value.overlay_policies && D.value.overlay_policies.length ? (r(), s("div", yi, [
              l("div", ki, [
                m(i(K), {
                  icon: "tabler:stack-2",
                  "aria-hidden": "true"
                }),
                d[22] || (d[22] = l("span", null, "Additional permissions", -1)),
                m(i(Lt), { severity: "warn" }, {
                  default: _(() => [
                    I($(D.value.overlay_policies.length), 1)
                  ]),
                  _: 1
                })
              ]),
              l("div", $i, [
                m(Pt, {
                  policies: D.value.overlay_policies,
                  titles: T.value,
                  mode: "locked"
                }, null, 8, ["policies", "titles"])
              ])
            ])) : y("", !0)
          ])) : (r(), s("div", wi, [
            m(i(Ln), {
              icon: "tabler:shield-lock",
              title: "Roles",
              hint: "Choose a role to view its permissions, or create one with the permissions your team needs. Assign roles in System → Users.",
              cta: "New role",
              "cta-icon": "tabler:plus",
              onCta: Ot
            })
          ]))
        ]),
        _: 1
      }, 512)), [
        [pn, J.value === "scopes"]
      ])
    ]));
  }
}), Pi = {
  rootComponent: xi,
  plugins: [Jn]
};
export {
  Pi as mountConfig
};
//# sourceMappingURL=lazy-mount-DByR61qN.js.map
