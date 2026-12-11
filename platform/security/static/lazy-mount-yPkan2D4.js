import { B as X, R as Jt, s as nt, f as rt, k as mn, b as Gn, Q as _t, z as At, a as Vt, c as jt, T as Hn, C as qn, K as Tt, v as Zn, V as dn, d as yn, e as Ut, u as Jn, P as Qn } from "./wc-runtime-DZjbiMMb.js";
import { mergeProps as C, resolveDirective as Qt, withDirectives as ft, openBlock as a, createBlock as x, resolveDynamicComponent as ct, withCtx as S, renderSlot as j, normalizeClass as tt, createElementBlock as l, createElementVNode as i, createCommentVNode as f, defineComponent as G, unref as s, createVNode as $, Fragment as M, renderList as H, createTextVNode as _, toDisplayString as m, resolveComponent as un, getCurrentInstance as Yn, computed as z, createSlots as Xn, ref as I, onMounted as te, watch as zt, onBeforeUnmount as ne, nextTick as kn, useId as ee, withModifiers as vt, shallowRef as cn, onUnmounted as oe, vShow as pn } from "vue";
import { Icon as D } from "@iconify/vue";
import { loadByTagName as ae, api as at, host as $n } from "@wippy-fe/proxy";
var re = {
  root: function(n) {
    var e = n.instance, o = n.props;
    return ["p-tab", {
      "p-tab-active": e.active,
      "p-disabled": o.disabled
    }];
  }
}, ie = X.extend({
  name: "tab",
  classes: re
}), le = {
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
  style: ie,
  provide: function() {
    return {
      $pcTab: this,
      $parentInstance: this
    };
  }
}, wn = {
  name: "Tab",
  extends: le,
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
      return o ? _t(o, "data-p-disabled") || _t(o, "data-pc-section") === "activebar" ? this.findNextTab(o) : At(o, '[data-pc-name="tab"]') : null;
    },
    findPrevTab: function(n) {
      var e = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1, o = e ? n : n.previousElementSibling;
      return o ? _t(o, "data-p-disabled") || _t(o, "data-pc-section") === "activebar" ? this.findPrevTab(o) : At(o, '[data-pc-name="tab"]') : null;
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
      Gn(e), this.scrollInView(e);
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
      return C(this.asAttrs, this.a11yAttrs, this.ptmi("root", this.ptParams));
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
      return rt({
        active: this.active
      });
    }
  },
  directives: {
    ripple: Jt
  }
};
function se(t, n, e, o, c, r) {
  var b = Qt("ripple");
  return t.asChild ? j(t.$slots, "default", {
    key: 1,
    dataP: r.dataP,
    class: tt(t.cx("root")),
    active: r.active,
    a11yAttrs: r.a11yAttrs,
    onClick: r.onClick
  }) : ft((a(), x(ct(t.as), C({
    key: 0,
    class: t.cx("root"),
    "data-p": r.dataP,
    onClick: r.onClick
  }, r.attrs), {
    default: S(function() {
      return [j(t.$slots, "default")];
    }),
    _: 3
  }, 16, ["class", "data-p", "onClick"])), [[b]]);
}
wn.render = se;
var xn = {
  name: "ChevronLeftIcon",
  extends: Vt
};
function de(t) {
  return be(t) || pe(t) || ce(t) || ue();
}
function ue() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function ce(t, n) {
  if (t) {
    if (typeof t == "string") return Mt(t, n);
    var e = {}.toString.call(t).slice(8, -1);
    return e === "Object" && t.constructor && (e = t.constructor.name), e === "Map" || e === "Set" ? Array.from(t) : e === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(e) ? Mt(t, n) : void 0;
  }
}
function pe(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function be(t) {
  if (Array.isArray(t)) return Mt(t);
}
function Mt(t, n) {
  (n == null || n > t.length) && (n = t.length);
  for (var e = 0, o = Array(n); e < n; e++) o[e] = t[e];
  return o;
}
function ve(t, n, e, o, c, r) {
  return a(), l("svg", C({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), de(n[0] || (n[0] = [i("path", {
    d: "M9.61296 13C9.50997 13.0005 9.40792 12.9804 9.3128 12.9409C9.21767 12.9014 9.13139 12.8433 9.05902 12.7701L3.83313 7.54416C3.68634 7.39718 3.60388 7.19795 3.60388 6.99022C3.60388 6.78249 3.68634 6.58325 3.83313 6.43628L9.05902 1.21039C9.20762 1.07192 9.40416 0.996539 9.60724 1.00012C9.81032 1.00371 10.0041 1.08597 10.1477 1.22959C10.2913 1.37322 10.3736 1.56698 10.3772 1.77005C10.3808 1.97313 10.3054 2.16968 10.1669 2.31827L5.49496 6.99022L10.1669 11.6622C10.3137 11.8091 10.3962 12.0084 10.3962 12.2161C10.3962 12.4238 10.3137 12.6231 10.1669 12.7701C10.0945 12.8433 10.0083 12.9014 9.91313 12.9409C9.81801 12.9804 9.71596 13.0005 9.61296 13Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
xn.render = ve;
var Cn = {
  name: "ChevronRightIcon",
  extends: Vt
};
function fe(t) {
  return ye(t) || me(t) || ge(t) || he();
}
function he() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function ge(t, n) {
  if (t) {
    if (typeof t == "string") return Wt(t, n);
    var e = {}.toString.call(t).slice(8, -1);
    return e === "Object" && t.constructor && (e = t.constructor.name), e === "Map" || e === "Set" ? Array.from(t) : e === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(e) ? Wt(t, n) : void 0;
  }
}
function me(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function ye(t) {
  if (Array.isArray(t)) return Wt(t);
}
function Wt(t, n) {
  (n == null || n > t.length) && (n = t.length);
  for (var e = 0, o = Array(n); e < n; e++) o[e] = t[e];
  return o;
}
function ke(t, n, e, o, c, r) {
  return a(), l("svg", C({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), fe(n[0] || (n[0] = [i("path", {
    d: "M4.38708 13C4.28408 13.0005 4.18203 12.9804 4.08691 12.9409C3.99178 12.9014 3.9055 12.8433 3.83313 12.7701C3.68634 12.6231 3.60388 12.4238 3.60388 12.2161C3.60388 12.0084 3.68634 11.8091 3.83313 11.6622L8.50507 6.99022L3.83313 2.31827C3.69467 2.16968 3.61928 1.97313 3.62287 1.77005C3.62645 1.56698 3.70872 1.37322 3.85234 1.22959C3.99596 1.08597 4.18972 1.00371 4.3928 1.00012C4.59588 0.996539 4.79242 1.07192 4.94102 1.21039L10.1669 6.43628C10.3137 6.58325 10.3962 6.78249 10.3962 6.99022C10.3962 7.19795 10.3137 7.39718 10.1669 7.54416L4.94102 12.7701C4.86865 12.8433 4.78237 12.9014 4.68724 12.9409C4.59212 12.9804 4.49007 13.0005 4.38708 13Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Cn.render = ke;
var $e = {
  root: "p-tablist",
  content: "p-tablist-content p-tablist-viewport",
  tabList: "p-tablist-tab-list",
  activeBar: "p-tablist-active-bar",
  prevButton: "p-tablist-prev-button p-tablist-nav-button",
  nextButton: "p-tablist-next-button p-tablist-nav-button"
}, we = X.extend({
  name: "tablist",
  classes: $e
}), xe = {
  name: "BaseTabList",
  extends: nt,
  props: {},
  style: we,
  provide: function() {
    return {
      $pcTabList: this,
      $parentInstance: this
    };
  }
}, Sn = {
  name: "TabList",
  extends: xe,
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
      var n = this.$refs.content, e = this.getVisibleButtonWidths(), o = jt(n) - e, c = Math.abs(n.scrollLeft), r = o * 0.8, b = c - r, k = Math.max(b, 0);
      n.scrollLeft = dn(n) ? -1 * k : k;
    },
    onNextButtonClick: function() {
      var n = this.$refs.content, e = this.getVisibleButtonWidths(), o = jt(n) - e, c = Math.abs(n.scrollLeft), r = o * 0.8, b = c + r, k = n.scrollWidth - o, B = Math.min(b, k);
      n.scrollLeft = dn(n) ? -1 * B : B;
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
      var e = this.$refs.content, o = At(e, '[data-pc-name="tab"][data-p-active="true"]');
      o && (this.inkBarObserver = new ResizeObserver(function() {
        return n.updateInkBar();
      }), this.inkBarObserver.observe(o));
    },
    unbindInkBarObserver: function() {
      var n;
      (n = this.inkBarObserver) === null || n === void 0 || n.disconnect(), this.inkBarObserver = void 0;
    },
    updateInkBar: function() {
      var n = this.$refs, e = n.content, o = n.inkbar, c = n.tabs;
      if (o) {
        var r = At(e, '[data-pc-name="tab"][data-p-active="true"]');
        this.$pcTabs.isVertical() ? (o.style.height = qn(r) + "px", o.style.top = Tt(r).top - Tt(c).top + "px") : (o.style.width = Zn(r) + "px", o.style.left = Tt(r).left - Tt(c).left + "px");
      }
    },
    updateButtonState: function() {
      var n = this.$refs, e = n.list, o = n.content, c = o.scrollTop, r = o.scrollWidth, b = o.scrollHeight, k = o.offsetWidth, B = o.offsetHeight, L = Math.abs(o.scrollLeft), g = [jt(o), Hn(o)], d = g[0], R = g[1];
      this.$pcTabs.isVertical() ? (this.isPrevButtonEnabled = c !== 0, this.isNextButtonEnabled = e.offsetHeight >= B && parseInt(c) !== b - R) : (this.isPrevButtonEnabled = L !== 0, this.isNextButtonEnabled = e.offsetWidth >= k && parseInt(L) !== r - d);
    },
    getVisibleButtonWidths: function() {
      var n = this.$refs, e = n.prevButton, o = n.nextButton, c = 0;
      return this.showNavigators && (c = (e?.offsetWidth || 0) + (o?.offsetWidth || 0)), c;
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
      return rt({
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
}, Ce = ["data-p"], Se = ["aria-label", "tabindex"], Be = ["data-p"], Pe = ["aria-orientation"], _e = ["aria-label", "tabindex"];
function Te(t, n, e, o, c, r) {
  var b = Qt("ripple");
  return a(), l("div", C({
    ref: "list",
    class: t.cx("root"),
    "data-p": r.dataP
  }, t.ptmi("root")), [r.showNavigators && c.isPrevButtonEnabled ? ft((a(), l("button", C({
    key: 0,
    ref: "prevButton",
    type: "button",
    class: t.cx("prevButton"),
    "aria-label": r.prevButtonAriaLabel,
    tabindex: r.$pcTabs.tabindex,
    onClick: n[0] || (n[0] = function() {
      return r.onPrevButtonClick && r.onPrevButtonClick.apply(r, arguments);
    })
  }, t.ptm("prevButton"), {
    "data-pc-group-section": "navigator"
  }), [(a(), x(ct(r.templates.previcon || "ChevronLeftIcon"), C({
    "aria-hidden": "true"
  }, t.ptm("prevIcon")), null, 16))], 16, Se)), [[b]]) : f("", !0), i("div", C({
    ref: "content",
    class: t.cx("content"),
    onScroll: n[1] || (n[1] = function() {
      return r.onScroll && r.onScroll.apply(r, arguments);
    }),
    "data-p": r.dataP
  }, t.ptm("content")), [i("div", C({
    ref: "tabs",
    class: t.cx("tabList"),
    role: "tablist",
    "aria-orientation": r.$pcTabs.orientation || "horizontal"
  }, t.ptm("tabList")), [j(t.$slots, "default"), i("span", C({
    ref: "inkbar",
    class: t.cx("activeBar"),
    role: "presentation",
    "aria-hidden": "true"
  }, t.ptm("activeBar")), null, 16)], 16, Pe)], 16, Be), r.showNavigators && c.isNextButtonEnabled ? ft((a(), l("button", C({
    key: 1,
    ref: "nextButton",
    type: "button",
    class: t.cx("nextButton"),
    "aria-label": r.nextButtonAriaLabel,
    tabindex: r.$pcTabs.tabindex,
    onClick: n[2] || (n[2] = function() {
      return r.onNextButtonClick && r.onNextButtonClick.apply(r, arguments);
    })
  }, t.ptm("nextButton"), {
    "data-pc-group-section": "navigator"
  }), [(a(), x(ct(r.templates.nexticon || "ChevronRightIcon"), C({
    "aria-hidden": "true"
  }, t.ptm("nextIcon")), null, 16))], 16, _e)), [[b]]) : f("", !0)], 16, Ce);
}
Sn.render = Te;
var Ie = `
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
`, Ae = {
  root: function(n) {
    var e = n.props;
    return ["p-tabs p-component", {
      "p-tabs-scrollable": e.scrollable
    }];
  }
}, ze = X.extend({
  name: "tabs",
  style: Ie,
  classes: Ae
}), Le = {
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
  style: ze,
  provide: function() {
    return {
      $pcTabs: this,
      $parentInstance: this
    };
  }
}, Bn = {
  name: "Tabs",
  extends: Le,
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
function Ne(t, n, e, o, c, r) {
  return a(), l("div", C({
    class: t.cx("root")
  }, t.ptmi("root")), [j(t.$slots, "default")], 16);
}
Bn.render = Ne;
const Fe = {
  key: 0,
  class: "kx-system-tab-count"
}, Oe = /* @__PURE__ */ G({
  __name: "SystemTabs",
  props: {
    value: {},
    label: {},
    items: {}
  },
  emits: ["update:value"],
  setup(t) {
    return (n, e) => (a(), x(s(Bn), {
      class: "kx-system-tabs",
      "data-kx-separator": "surface",
      value: t.value,
      "onUpdate:value": e[0] || (e[0] = (o) => n.$emit("update:value", String(o)))
    }, {
      default: S(() => [
        $(s(Sn), {
          pt: { tabList: { "aria-label": t.label } }
        }, {
          default: S(() => [
            (a(!0), l(M, null, H(t.items, (o) => (a(), x(s(wn), C({
              key: o.value,
              value: o.value
            }, { ref_for: !0 }, o.controls ? { "aria-controls": o.controls } : {}), {
              default: S(() => [
                _(m(o.label), 1),
                o.count !== void 0 ? (a(), l("b", Fe, m(o.count), 1)) : f("", !0)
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
}), Ve = { class: "kx-shell" }, Re = { class: "kx-rail" }, Ee = { class: "kx-main kx-system-pane" }, je = /* @__PURE__ */ G({
  __name: "Shell",
  setup(t) {
    return (n, e) => (a(), l("div", Ve, [
      i("aside", Re, [
        j(n.$slots, "rail")
      ]),
      i("main", Ee, [
        j(n.$slots, "default")
      ])
    ]));
  }
}), De = { class: "kx-railhead" }, Ke = { class: "kx-railhead-title" }, Ue = { key: 0 }, Me = { class: "kx-railhead-acts" }, We = /* @__PURE__ */ G({
  __name: "RailHeader",
  props: {
    title: {},
    count: {}
  },
  setup(t) {
    return (n, e) => (a(), l("div", De, [
      i("span", Ke, [
        _(m(t.title), 1),
        t.count !== void 0 ? (a(), l("b", Ue, m(t.count), 1)) : f("", !0)
      ]),
      i("div", Me, [
        j(n.$slots, "actions")
      ])
    ]));
  }
});
var Yt = {
  name: "SpinnerIcon",
  extends: Vt
};
function Ge(t) {
  return Je(t) || Ze(t) || qe(t) || He();
}
function He() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function qe(t, n) {
  if (t) {
    if (typeof t == "string") return Gt(t, n);
    var e = {}.toString.call(t).slice(8, -1);
    return e === "Object" && t.constructor && (e = t.constructor.name), e === "Map" || e === "Set" ? Array.from(t) : e === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(e) ? Gt(t, n) : void 0;
  }
}
function Ze(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function Je(t) {
  if (Array.isArray(t)) return Gt(t);
}
function Gt(t, n) {
  (n == null || n > t.length) && (n = t.length);
  for (var e = 0, o = Array(n); e < n; e++) o[e] = t[e];
  return o;
}
function Qe(t, n, e, o, c, r) {
  return a(), l("svg", C({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), Ge(n[0] || (n[0] = [i("path", {
    d: "M6.99701 14C5.85441 13.999 4.72939 13.7186 3.72012 13.1832C2.71084 12.6478 1.84795 11.8737 1.20673 10.9284C0.565504 9.98305 0.165424 8.89526 0.041387 7.75989C-0.0826496 6.62453 0.073125 5.47607 0.495122 4.4147C0.917119 3.35333 1.59252 2.4113 2.46241 1.67077C3.33229 0.930247 4.37024 0.413729 5.4857 0.166275C6.60117 -0.0811796 7.76026 -0.0520535 8.86188 0.251112C9.9635 0.554278 10.9742 1.12227 11.8057 1.90555C11.915 2.01493 11.9764 2.16319 11.9764 2.31778C11.9764 2.47236 11.915 2.62062 11.8057 2.73C11.7521 2.78503 11.688 2.82877 11.6171 2.85864C11.5463 2.8885 11.4702 2.90389 11.3933 2.90389C11.3165 2.90389 11.2404 2.8885 11.1695 2.85864C11.0987 2.82877 11.0346 2.78503 10.9809 2.73C9.9998 1.81273 8.73246 1.26138 7.39226 1.16876C6.05206 1.07615 4.72086 1.44794 3.62279 2.22152C2.52471 2.99511 1.72683 4.12325 1.36345 5.41602C1.00008 6.70879 1.09342 8.08723 1.62775 9.31926C2.16209 10.5513 3.10478 11.5617 4.29713 12.1803C5.48947 12.7989 6.85865 12.988 8.17414 12.7157C9.48963 12.4435 10.6711 11.7264 11.5196 10.6854C12.3681 9.64432 12.8319 8.34282 12.8328 7C12.8328 6.84529 12.8943 6.69692 13.0038 6.58752C13.1132 6.47812 13.2616 6.41667 13.4164 6.41667C13.5712 6.41667 13.7196 6.47812 13.8291 6.58752C13.9385 6.69692 14 6.84529 14 7C14 8.85651 13.2622 10.637 11.9489 11.9497C10.6356 13.2625 8.85432 14 6.99701 14Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Yt.render = Qe;
var Ye = `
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
`, Xe = {
  root: function(n) {
    var e = n.props, o = n.instance;
    return ["p-badge p-component", {
      "p-badge-circle": Ut(e.value) && String(e.value).length === 1,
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
}, to = X.extend({
  name: "badge",
  style: Ye,
  classes: Xe
}), no = {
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
  style: to,
  provide: function() {
    return {
      $pcBadge: this,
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
function bn(t, n, e) {
  return (n = eo(n)) in t ? Object.defineProperty(t, n, { value: e, enumerable: !0, configurable: !0, writable: !0 }) : t[n] = e, t;
}
function eo(t) {
  var n = oo(t, "string");
  return $t(n) == "symbol" ? n : n + "";
}
function oo(t, n) {
  if ($t(t) != "object" || !t) return t;
  var e = t[Symbol.toPrimitive];
  if (e !== void 0) {
    var o = e.call(t, n);
    if ($t(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (n === "string" ? String : Number)(t);
}
var Pn = {
  name: "Badge",
  extends: no,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return rt(bn(bn({
        circle: this.value != null && String(this.value).length === 1,
        empty: this.value == null && !this.$slots.default
      }, this.severity, this.severity), this.size, this.size));
    }
  }
}, ao = ["data-p"];
function ro(t, n, e, o, c, r) {
  return a(), l("span", C({
    class: t.cx("root"),
    "data-p": r.dataP
  }, t.ptmi("root")), [j(t.$slots, "default", {}, function() {
    return [_(m(t.value), 1)];
  })], 16, ao);
}
Pn.render = ro;
var io = `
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
function wt(t) {
  "@babel/helpers - typeof";
  return wt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(n) {
    return typeof n;
  } : function(n) {
    return n && typeof Symbol == "function" && n.constructor === Symbol && n !== Symbol.prototype ? "symbol" : typeof n;
  }, wt(t);
}
function ot(t, n, e) {
  return (n = lo(n)) in t ? Object.defineProperty(t, n, { value: e, enumerable: !0, configurable: !0, writable: !0 }) : t[n] = e, t;
}
function lo(t) {
  var n = so(t, "string");
  return wt(n) == "symbol" ? n : n + "";
}
function so(t, n) {
  if (wt(t) != "object" || !t) return t;
  var e = t[Symbol.toPrimitive];
  if (e !== void 0) {
    var o = e.call(t, n);
    if (wt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (n === "string" ? String : Number)(t);
}
var uo = {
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
}, co = X.extend({
  name: "button",
  style: io,
  classes: uo
}), po = {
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
  style: co,
  provide: function() {
    return {
      $pcButton: this,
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
function Z(t, n, e) {
  return (n = bo(n)) in t ? Object.defineProperty(t, n, { value: e, enumerable: !0, configurable: !0, writable: !0 }) : t[n] = e, t;
}
function bo(t) {
  var n = vo(t, "string");
  return xt(n) == "symbol" ? n : n + "";
}
function vo(t, n) {
  if (xt(t) != "object" || !t) return t;
  var e = t[Symbol.toPrimitive];
  if (e !== void 0) {
    var o = e.call(t, n);
    if (xt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (n === "string" ? String : Number)(t);
}
var Pt = {
  name: "Button",
  extends: po,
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
      return C(this.asAttrs, this.a11yAttrs, this.getPTOptions("root"));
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
      return rt(Z(Z(Z(Z(Z(Z(Z(Z(Z(Z({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge), "loading", this.loading), "fluid", this.hasFluid), "rounded", this.rounded), "raised", this.raised), "outlined", this.outlined || this.variant === "outlined"), "text", this.text || this.variant === "text"), "link", this.link || this.variant === "link"), "vertical", (this.iconPos === "top" || this.iconPos === "bottom") && this.label));
    },
    dataIconP: function() {
      return rt(Z(Z({}, this.iconPos, this.iconPos), this.size, this.size));
    },
    dataLabelP: function() {
      return rt(Z(Z({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge));
    }
  },
  components: {
    SpinnerIcon: Yt,
    Badge: Pn
  },
  directives: {
    ripple: Jt
  }
}, fo = ["data-p"], ho = ["data-p"];
function go(t, n, e, o, c, r) {
  var b = un("SpinnerIcon"), k = un("Badge"), B = Qt("ripple");
  return t.asChild ? j(t.$slots, "default", {
    key: 1,
    class: tt(t.cx("root")),
    a11yAttrs: r.a11yAttrs
  }) : ft((a(), x(ct(t.as), C({
    key: 0,
    class: t.cx("root"),
    "data-p": r.dataP
  }, r.attrs), {
    default: S(function() {
      return [j(t.$slots, "default", {}, function() {
        return [t.loading ? j(t.$slots, "loadingicon", C({
          key: 0,
          class: [t.cx("loadingIcon"), t.cx("icon")]
        }, t.ptm("loadingIcon")), function() {
          return [t.loadingIcon ? (a(), l("span", C({
            key: 0,
            class: [t.cx("loadingIcon"), t.cx("icon"), t.loadingIcon]
          }, t.ptm("loadingIcon")), null, 16)) : (a(), x(b, C({
            key: 1,
            class: [t.cx("loadingIcon"), t.cx("icon")],
            spin: ""
          }, t.ptm("loadingIcon")), null, 16, ["class"]))];
        }) : j(t.$slots, "icon", C({
          key: 1,
          class: [t.cx("icon")]
        }, t.ptm("icon")), function() {
          return [t.icon ? (a(), l("span", C({
            key: 0,
            class: [t.cx("icon"), t.icon, t.iconClass],
            "data-p": r.dataIconP
          }, t.ptm("icon")), null, 16, fo)) : f("", !0)];
        }), t.label ? (a(), l("span", C({
          key: 2,
          class: t.cx("label")
        }, t.ptm("label"), {
          "data-p": r.dataLabelP
        }), m(t.label), 17, ho)) : f("", !0), t.badge ? (a(), x(k, {
          key: 3,
          value: t.badge,
          class: tt(t.badgeClass),
          severity: t.badgeSeverity,
          unstyled: t.unstyled,
          pt: t.ptm("pcBadge")
        }, null, 8, ["value", "class", "severity", "unstyled", "pt"])) : f("", !0)];
      })];
    }),
    _: 3
  }, 16, ["class", "data-p"])), [[B]]);
}
Pt.render = go;
const Lt = /* @__PURE__ */ G({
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
    const e = t, o = n, c = Yn(), r = z(
      () => Object.prototype.hasOwnProperty.call(c?.vnode.props ?? {}, "active")
    ), b = z(
      () => e.variant === "danger" ? "danger" : e.variant === "bordered" ? "secondary" : void 0
    ), k = z(
      () => e.size === "sm" ? "small" : e.size === "lg" ? "large" : void 0
    );
    return (B, L) => (a(), x(s(Pt), {
      type: "button",
      severity: b.value,
      text: t.variant !== "bordered" && !t.active,
      outlined: t.variant === "bordered",
      size: k.value,
      loading: t.spin,
      disabled: t.disabled || t.spin,
      pt: {
        root: {
          "aria-label": t.label,
          "aria-pressed": r.value ? String(t.active) : void 0,
          title: t.label
        }
      },
      onClick: L[0] || (L[0] = (g) => o("click"))
    }, {
      icon: S(() => [
        $(s(D), {
          icon: t.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ]),
      _: 1
    }, 8, ["severity", "text", "outlined", "size", "loading", "disabled", "pt"]));
  }
}), Q = /* @__PURE__ */ G({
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
    const e = t, o = n, c = z(
      () => e.variant === "danger" ? "danger" : e.variant === "primary" ? void 0 : "secondary"
    );
    return (r, b) => (a(), x(s(Pt), {
      type: t.type,
      severity: c.value,
      outlined: t.variant === "ghost",
      loading: t.loading,
      disabled: t.disabled || t.loading,
      size: t.small ? "small" : void 0,
      onClick: b[0] || (b[0] = (k) => o("click"))
    }, {
      default: S(() => [
        t.loading ? (a(), x(s(Yt), {
          key: 0,
          class: "p-button-loading-icon p-button-icon",
          spin: ""
        })) : f("", !0),
        t.icon && !t.loading ? (a(), x(s(D), {
          key: 1,
          icon: t.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])) : f("", !0),
        j(r.$slots, "default")
      ]),
      _: 3
    }, 8, ["type", "severity", "outlined", "loading", "disabled", "size"]));
  }
});
var mo = {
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
      var o, c;
      this.controlled && (this.d_value = n, this.$emit("update:modelValue", n)), this.$emit("value-change", n), (o = (c = this.formField).onChange) === null || o === void 0 || o.call(c, {
        originalEvent: e,
        value: n
      });
    },
    // @todo move to @primeuix/utils
    findNonEmpty: function() {
      for (var n = arguments.length, e = new Array(n), o = 0; o < n; o++)
        e[o] = arguments[o];
      return e.find(Ut);
    }
  },
  computed: {
    $filled: function() {
      return Ut(this.d_value);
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
}, _n = {
  name: "BaseInput",
  extends: mo,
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
}, yo = `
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
`, ko = {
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
}, $o = X.extend({
  name: "inputtext",
  style: yo,
  classes: ko
}), wo = {
  name: "BaseInputText",
  extends: _n,
  style: $o,
  provide: function() {
    return {
      $pcInputText: this,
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
function xo(t, n, e) {
  return (n = Co(n)) in t ? Object.defineProperty(t, n, { value: e, enumerable: !0, configurable: !0, writable: !0 }) : t[n] = e, t;
}
function Co(t) {
  var n = So(t, "string");
  return Ct(n) == "symbol" ? n : n + "";
}
function So(t, n) {
  if (Ct(t) != "object" || !t) return t;
  var e = t[Symbol.toPrimitive];
  if (e !== void 0) {
    var o = e.call(t, n);
    if (Ct(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (n === "string" ? String : Number)(t);
}
var Xt = {
  name: "InputText",
  extends: wo,
  inheritAttrs: !1,
  methods: {
    onInput: function(n) {
      this.writeValue(n.target.value, n);
    }
  },
  computed: {
    attrs: function() {
      return C(this.ptmi("root", {
        context: {
          filled: this.$filled,
          disabled: this.disabled
        }
      }), this.formField);
    },
    dataP: function() {
      return rt(xo({
        invalid: this.$invalid,
        fluid: this.$fluid,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    }
  }
}, Bo = ["value", "name", "disabled", "aria-invalid", "data-p"];
function Po(t, n, e, o, c, r) {
  return a(), l("input", C({
    type: "text",
    class: t.cx("root"),
    value: t.d_value,
    name: t.name,
    disabled: t.disabled,
    "aria-invalid": t.$invalid || void 0,
    "data-p": r.dataP,
    onInput: n[0] || (n[0] = function() {
      return r.onInput && r.onInput.apply(r, arguments);
    })
  }, r.attrs), null, 16, Bo);
}
Xt.render = Po;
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
`, To = {
  root: "p-iconfield"
}, Io = X.extend({
  name: "iconfield",
  style: _o,
  classes: To
}), Ao = {
  name: "BaseIconField",
  extends: nt,
  style: Io,
  provide: function() {
    return {
      $pcIconField: this,
      $parentInstance: this
    };
  }
}, Tn = {
  name: "IconField",
  extends: Ao,
  inheritAttrs: !1
};
function zo(t, n, e, o, c, r) {
  return a(), l("div", C({
    class: t.cx("root")
  }, t.ptmi("root")), [j(t.$slots, "default")], 16);
}
Tn.render = zo;
var Lo = {
  root: "p-inputicon"
}, No = X.extend({
  name: "inputicon",
  classes: Lo
}), Fo = {
  name: "BaseInputIcon",
  extends: nt,
  style: No,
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
  extends: Fo,
  inheritAttrs: !1,
  computed: {
    containerClass: function() {
      return [this.cx("root"), this.class];
    }
  }
};
function Oo(t, n, e, o, c, r) {
  return a(), l("span", C({
    class: r.containerClass
  }, t.ptmi("root"), {
    "aria-hidden": "true"
  }), [j(t.$slots, "default")], 16);
}
In.render = Oo;
const vn = /* @__PURE__ */ G({
  __name: "SearchField",
  props: {
    modelValue: {},
    placeholder: {}
  },
  emits: ["update:modelValue"],
  setup(t, { emit: n }) {
    const e = n;
    return (o, c) => (a(), x(s(Tn), { class: "km-search" }, {
      default: S(() => [
        $(s(In), null, {
          default: S(() => [
            $(s(D), {
              icon: "tabler:search",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }),
        $(s(Xt), {
          class: "km-search-input",
          "aria-label": t.placeholder || "Search",
          "model-value": t.modelValue,
          placeholder: t.placeholder || "Search",
          "onUpdate:modelValue": c[0] || (c[0] = (r) => e("update:modelValue", r ?? ""))
        }, null, 8, ["aria-label", "model-value", "placeholder"]),
        t.modelValue ? (a(), x(s(Pt), {
          key: 0,
          text: "",
          severity: "secondary",
          class: "km-search-clear",
          "aria-label": "Clear search",
          onClick: c[1] || (c[1] = (r) => e("update:modelValue", ""))
        }, {
          icon: S(() => [
            $(s(D), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        })) : f("", !0)
      ]),
      _: 1
    }));
  }
}), Vo = { class: "km-field" }, Ro = { class: "km-field-label" }, Eo = {
  key: 0,
  class: "km-field-help"
}, Nt = /* @__PURE__ */ G({
  __name: "FormField",
  props: {
    label: {},
    help: {}
  },
  setup(t) {
    return (n, e) => (a(), l("label", Vo, [
      i("span", Ro, m(t.label), 1),
      j(n.$slots, "default"),
      t.help ? (a(), l("small", Eo, m(t.help), 1)) : f("", !0)
    ]));
  }
}), fn = /* @__PURE__ */ G({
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
    return (o, c) => (a(), x(s(Xt), {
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
      "onUpdate:modelValue": c[0] || (c[0] = (r) => e("update:modelValue", r ?? ""))
    }, null, 8, ["class", "type", "model-value", "placeholder", "readonly", "disabled", "autocomplete", "min", "max", "step"]));
  }
});
var jo = `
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
`, Do = {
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
}, Ko = X.extend({
  name: "tag",
  style: jo,
  classes: Do
}), Uo = {
  name: "BaseTag",
  extends: nt,
  props: {
    value: null,
    severity: null,
    rounded: Boolean,
    icon: String
  },
  style: Ko,
  provide: function() {
    return {
      $pcTag: this,
      $parentInstance: this
    };
  }
};
function St(t) {
  "@babel/helpers - typeof";
  return St = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(n) {
    return typeof n;
  } : function(n) {
    return n && typeof Symbol == "function" && n.constructor === Symbol && n !== Symbol.prototype ? "symbol" : typeof n;
  }, St(t);
}
function Mo(t, n, e) {
  return (n = Wo(n)) in t ? Object.defineProperty(t, n, { value: e, enumerable: !0, configurable: !0, writable: !0 }) : t[n] = e, t;
}
function Wo(t) {
  var n = Go(t, "string");
  return St(n) == "symbol" ? n : n + "";
}
function Go(t, n) {
  if (St(t) != "object" || !t) return t;
  var e = t[Symbol.toPrimitive];
  if (e !== void 0) {
    var o = e.call(t, n);
    if (St(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (n === "string" ? String : Number)(t);
}
var An = {
  name: "Tag",
  extends: Uo,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return rt(Mo({
        rounded: this.rounded
      }, this.severity, this.severity));
    }
  }
}, Ho = ["data-p"];
function qo(t, n, e, o, c, r) {
  return a(), l("span", C({
    class: t.cx("root"),
    "data-p": r.dataP
  }, t.ptmi("root")), [t.$slots.icon ? (a(), x(ct(t.$slots.icon), C({
    key: 0,
    class: t.cx("icon")
  }, t.ptm("icon")), null, 16, ["class"])) : t.icon ? (a(), l("span", C({
    key: 1,
    class: [t.cx("icon"), t.icon]
  }, t.ptm("icon")), null, 16)) : f("", !0), t.value != null || t.$slots.default ? j(t.$slots, "default", {
    key: 2
  }, function() {
    return [i("span", C({
      class: t.cx("label")
    }, t.ptm("label")), m(t.value), 17)];
  }) : f("", !0)], 16, Ho);
}
An.render = qo;
const Zo = {
  key: 0,
  class: "km-pill-dot",
  "aria-hidden": "true"
}, Ft = /* @__PURE__ */ G({
  __name: "Pill",
  props: {
    severity: { default: "secondary" },
    dot: { type: Boolean },
    icon: {}
  },
  setup(t) {
    return (n, e) => (a(), x(s(An), {
      severity: t.severity || void 0,
      class: "km-pill kx-tag-sm"
    }, {
      default: S(() => [
        t.dot ? (a(), l("span", Zo)) : t.icon ? (a(), x(s(D), {
          key: 1,
          icon: t.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])) : f("", !0),
        j(n.$slots, "default")
      ]),
      _: 3
    }, 8, ["severity"]));
  }
}), Jo = { class: "km-notice-text" }, Ot = /* @__PURE__ */ G({
  __name: "Notice",
  props: {
    severity: { default: "info" }
  },
  emits: ["dismiss"],
  setup(t, { emit: n }) {
    const e = n, o = (c) => c === "danger" ? "tabler:alert-triangle" : c === "success" ? "tabler:circle-check" : "tabler:info-circle";
    return (c, r) => (a(), l("div", {
      class: tt(["km-notice", `is-${t.severity}`]),
      role: "status"
    }, [
      $(s(D), {
        icon: o(t.severity),
        "aria-hidden": "true"
      }, null, 8, ["icon"]),
      i("span", Jo, [
        j(c.$slots, "default")
      ]),
      i("button", {
        class: "km-notice-x",
        "aria-label": "Dismiss",
        onClick: r[0] || (r[0] = (b) => e("dismiss"))
      }, [
        $(s(D), {
          icon: "tabler:x",
          "aria-hidden": "true"
        })
      ])
    ], 2));
  }
});
var Qo = `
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
`, Yo = {
  root: "p-progressspinner",
  spin: "p-progressspinner-spin",
  circle: "p-progressspinner-circle"
}, Xo = X.extend({
  name: "progressspinner",
  style: Qo,
  classes: Yo
}), ta = {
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
  style: Xo,
  provide: function() {
    return {
      $pcProgressSpinner: this,
      $parentInstance: this
    };
  }
}, zn = {
  name: "ProgressSpinner",
  extends: ta,
  inheritAttrs: !1,
  computed: {
    svgStyle: function() {
      return {
        "animation-duration": this.animationDuration
      };
    }
  }
}, na = ["fill", "stroke-width"];
function ea(t, n, e, o, c, r) {
  return a(), l("div", C({
    class: t.cx("root"),
    role: "progressbar"
  }, t.ptmi("root")), [(a(), l("svg", C({
    class: t.cx("spin"),
    viewBox: "25 25 50 50",
    style: r.svgStyle
  }, t.ptm("spin")), [i("circle", C({
    class: t.cx("circle"),
    cx: "50",
    cy: "50",
    r: "20",
    fill: t.fill,
    "stroke-width": t.strokeWidth,
    strokeMiterlimit: "10"
  }, t.ptm("circle")), null, 16, na)], 16))], 16);
}
zn.render = ea;
const oa = { class: "km-loading" }, aa = { key: 0 }, Ht = /* @__PURE__ */ G({
  __name: "Spinner",
  props: {
    label: {}
  },
  setup(t) {
    return (n, e) => (a(), l("div", oa, [
      $(s(zn), {
        style: { width: "22px", height: "22px", margin: "0" },
        "aria-label": t.label || "Loading"
      }, null, 8, ["aria-label"]),
      t.label ? (a(), l("span", aa, m(t.label), 1)) : f("", !0)
    ]));
  }
}), ra = { class: "kx-empty" }, ia = { class: "kx-empty-ico" }, la = { class: "kx-empty-title" }, sa = {
  key: 0,
  class: "kx-empty-sub"
}, Ln = /* @__PURE__ */ G({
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
    return (n, e) => (a(), l("div", ra, [
      i("div", ia, [
        $(s(D), {
          icon: t.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ]),
      i("div", la, m(t.title), 1),
      t.hint || n.$slots.hint ? (a(), l("p", sa, [
        j(n.$slots, "hint", {}, () => [
          _(m(t.hint), 1)
        ])
      ])) : f("", !0),
      t.cta ? (a(), x(s(Pt), {
        key: 1,
        label: t.cta,
        onClick: e[0] || (e[0] = (o) => n.$emit("cta"))
      }, Xn({ _: 2 }, [
        t.ctaIcon ? {
          name: "icon",
          fn: S(({ class: o }) => [
            $(s(D), {
              icon: t.ctaIcon,
              class: tt(o),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : f("", !0)
    ]));
  }
});
var Nn = {
  name: "TimesCircleIcon",
  extends: Vt
};
function da(t) {
  return ba(t) || pa(t) || ca(t) || ua();
}
function ua() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function ca(t, n) {
  if (t) {
    if (typeof t == "string") return qt(t, n);
    var e = {}.toString.call(t).slice(8, -1);
    return e === "Object" && t.constructor && (e = t.constructor.name), e === "Map" || e === "Set" ? Array.from(t) : e === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(e) ? qt(t, n) : void 0;
  }
}
function pa(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function ba(t) {
  if (Array.isArray(t)) return qt(t);
}
function qt(t, n) {
  (n == null || n > t.length) && (n = t.length);
  for (var e = 0, o = Array(n); e < n; e++) o[e] = t[e];
  return o;
}
function va(t, n, e, o, c, r) {
  return a(), l("svg", C({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), da(n[0] || (n[0] = [i("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M7 14C5.61553 14 4.26215 13.5895 3.11101 12.8203C1.95987 12.0511 1.06266 10.9579 0.532846 9.67879C0.00303296 8.3997 -0.13559 6.99224 0.134506 5.63437C0.404603 4.2765 1.07129 3.02922 2.05026 2.05026C3.02922 1.07129 4.2765 0.404603 5.63437 0.134506C6.99224 -0.13559 8.3997 0.00303296 9.67879 0.532846C10.9579 1.06266 12.0511 1.95987 12.8203 3.11101C13.5895 4.26215 14 5.61553 14 7C14 8.85652 13.2625 10.637 11.9497 11.9497C10.637 13.2625 8.85652 14 7 14ZM7 1.16667C5.84628 1.16667 4.71846 1.50879 3.75918 2.14976C2.79989 2.79074 2.05222 3.70178 1.61071 4.76768C1.16919 5.83358 1.05367 7.00647 1.27876 8.13803C1.50384 9.26958 2.05941 10.309 2.87521 11.1248C3.69102 11.9406 4.73042 12.4962 5.86198 12.7212C6.99353 12.9463 8.16642 12.8308 9.23232 12.3893C10.2982 11.9478 11.2093 11.2001 11.8502 10.2408C12.4912 9.28154 12.8333 8.15373 12.8333 7C12.8333 5.45291 12.2188 3.96918 11.1248 2.87521C10.0308 1.78125 8.5471 1.16667 7 1.16667ZM4.66662 9.91668C4.58998 9.91704 4.51404 9.90209 4.44325 9.87271C4.37246 9.84333 4.30826 9.8001 4.2544 9.74557C4.14516 9.6362 4.0838 9.48793 4.0838 9.33335C4.0838 9.17876 4.14516 9.0305 4.2544 8.92113L6.17553 7L4.25443 5.07891C4.15139 4.96832 4.09529 4.82207 4.09796 4.67094C4.10063 4.51982 4.16185 4.37563 4.26872 4.26876C4.3756 4.16188 4.51979 4.10066 4.67091 4.09799C4.82204 4.09532 4.96829 4.15142 5.07887 4.25446L6.99997 6.17556L8.92106 4.25446C9.03164 4.15142 9.1779 4.09532 9.32903 4.09799C9.48015 4.10066 9.62434 4.16188 9.73121 4.26876C9.83809 4.37563 9.89931 4.51982 9.90198 4.67094C9.90464 4.82207 9.84855 4.96832 9.74551 5.07891L7.82441 7L9.74554 8.92113C9.85478 9.0305 9.91614 9.17876 9.91614 9.33335C9.91614 9.48793 9.85478 9.6362 9.74554 9.74557C9.69168 9.8001 9.62748 9.84333 9.55669 9.87271C9.4859 9.90209 9.40996 9.91704 9.33332 9.91668C9.25668 9.91704 9.18073 9.90209 9.10995 9.87271C9.03916 9.84333 8.97495 9.8001 8.9211 9.74557L6.99997 7.82444L5.07884 9.74557C5.02499 9.8001 4.96078 9.84333 4.88999 9.87271C4.81921 9.90209 4.74326 9.91704 4.66662 9.91668Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Nn.render = va;
var fa = `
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
`, ha = {
  root: "p-chip p-component",
  image: "p-chip-image",
  icon: "p-chip-icon",
  label: "p-chip-label",
  removeIcon: "p-chip-remove-icon"
}, ga = X.extend({
  name: "chip",
  style: fa,
  classes: ha
}), ma = {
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
  style: ga,
  provide: function() {
    return {
      $pcChip: this,
      $parentInstance: this
    };
  }
}, Fn = {
  name: "Chip",
  extends: ma,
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
      return rt({
        removable: this.removable
      });
    }
  },
  components: {
    TimesCircleIcon: Nn
  }
}, ya = ["aria-label", "data-p"], ka = ["src"];
function $a(t, n, e, o, c, r) {
  return c.visible ? (a(), l("div", C({
    key: 0,
    class: t.cx("root"),
    "aria-label": t.label
  }, t.ptmi("root"), {
    "data-p": r.dataP
  }), [j(t.$slots, "default", {}, function() {
    return [t.image ? (a(), l("img", C({
      key: 0,
      src: t.image
    }, t.ptm("image"), {
      class: t.cx("image")
    }), null, 16, ka)) : t.$slots.icon ? (a(), x(ct(t.$slots.icon), C({
      key: 1,
      class: t.cx("icon")
    }, t.ptm("icon")), null, 16, ["class"])) : t.icon ? (a(), l("span", C({
      key: 2,
      class: [t.cx("icon"), t.icon]
    }, t.ptm("icon")), null, 16)) : f("", !0), t.label !== null ? (a(), l("div", C({
      key: 3,
      class: t.cx("label")
    }, t.ptm("label")), m(t.label), 17)) : f("", !0)];
  }), t.removable ? j(t.$slots, "removeicon", {
    key: 0,
    removeCallback: r.close,
    keydownCallback: r.onKeydown
  }, function() {
    return [(a(), x(ct(t.removeIcon ? "span" : "TimesCircleIcon"), C({
      class: [t.cx("removeIcon"), t.removeIcon],
      onClick: r.close,
      onKeydown: r.onKeydown
    }, t.ptm("removeIcon")), null, 16, ["class", "onClick", "onKeydown"]))];
  }) : f("", !0)], 16, ya)) : f("", !0);
}
Fn.render = $a;
var wa = `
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
`, xa = {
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
}, Ca = X.extend({
  name: "radiobutton",
  style: wa,
  classes: xa
}), Sa = {
  name: "BaseRadioButton",
  extends: _n,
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
  style: Ca,
  provide: function() {
    return {
      $pcRadioButton: this,
      $parentInstance: this
    };
  }
};
function Bt(t) {
  "@babel/helpers - typeof";
  return Bt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(n) {
    return typeof n;
  } : function(n) {
    return n && typeof Symbol == "function" && n.constructor === Symbol && n !== Symbol.prototype ? "symbol" : typeof n;
  }, Bt(t);
}
function Ba(t, n, e) {
  return (n = Pa(n)) in t ? Object.defineProperty(t, n, { value: e, enumerable: !0, configurable: !0, writable: !0 }) : t[n] = e, t;
}
function Pa(t) {
  var n = _a(t, "string");
  return Bt(n) == "symbol" ? n : n + "";
}
function _a(t, n) {
  if (Bt(t) != "object" || !t) return t;
  var e = t[Symbol.toPrimitive];
  if (e !== void 0) {
    var o = e.call(t, n);
    if (Bt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (n === "string" ? String : Number)(t);
}
var Zt = {
  name: "RadioButton",
  extends: Sa,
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
      return rt(Ba({
        invalid: this.$invalid,
        checked: this.checked,
        disabled: this.disabled,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    }
  }
}, Ta = ["data-p-checked", "data-p-disabled", "data-p"], Ia = ["id", "value", "name", "checked", "tabindex", "disabled", "readonly", "aria-labelledby", "aria-label", "aria-invalid"], Aa = ["data-p"], za = ["data-p"];
function La(t, n, e, o, c, r) {
  return a(), l("div", C({
    class: t.cx("root")
  }, r.getPTOptions("root"), {
    "data-p-checked": r.checked,
    "data-p-disabled": t.disabled,
    "data-p": r.dataP
  }), [i("input", C({
    id: t.inputId,
    type: "radio",
    class: [t.cx("input"), t.inputClass],
    style: t.inputStyle,
    value: t.value,
    name: r.groupName,
    checked: r.checked,
    tabindex: t.tabindex,
    disabled: t.disabled,
    readonly: t.readonly,
    "aria-labelledby": t.ariaLabelledby,
    "aria-label": t.ariaLabel,
    "aria-invalid": t.invalid || void 0,
    onFocus: n[0] || (n[0] = function() {
      return r.onFocus && r.onFocus.apply(r, arguments);
    }),
    onBlur: n[1] || (n[1] = function() {
      return r.onBlur && r.onBlur.apply(r, arguments);
    }),
    onChange: n[2] || (n[2] = function() {
      return r.onChange && r.onChange.apply(r, arguments);
    })
  }, r.getPTOptions("input")), null, 16, Ia), i("div", C({
    class: t.cx("box")
  }, r.getPTOptions("box"), {
    "data-p": r.dataP
  }), [i("div", C({
    class: t.cx("icon")
  }, r.getPTOptions("icon"), {
    "data-p": r.dataP
  }), null, 16, za)], 16, Aa)], 16, Ta);
}
Zt.render = La;
const Na = { class: "kx-wcmount" }, Fa = {
  key: 0,
  class: "kx-wcmount-fail",
  role: "alert"
}, Dt = /* @__PURE__ */ G({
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
    const e = t, o = n, c = I(null), r = I(!1);
    let b = null, k = 0;
    const B = /* @__PURE__ */ new Set();
    function L(w) {
      w.composedPath()[0] === b && (w.stopPropagation(), o("change", w.detail));
    }
    function g(w) {
      return w.composedPath()[0] !== b ? !1 : (w.stopPropagation(), !0);
    }
    function d(w) {
      g(w) && o("select", w.detail);
    }
    function R(w) {
      g(w) && o("created", w.detail);
    }
    function P(w) {
      g(w) && o("close", w.detail);
    }
    function T(w) {
      g(w) && o("error", w.detail);
    }
    function N(w) {
      if (typeof w == "string") return w;
      try {
        return JSON.stringify(w ?? {});
      } catch {
        return null;
      }
    }
    function E() {
      if (!b) return;
      const w = N(e.config);
      if (w !== null && b.setAttribute("config", w), e.schema !== void 0 && e.schema !== null) {
        const F = N(e.schema);
        F !== null && b.setAttribute("schema", F);
      }
      if (e.meta !== void 0 && e.meta !== null) {
        const F = N(e.meta);
        F !== null && b.setAttribute("meta", F);
      }
      e.provider && b.setAttribute("provider", e.provider), e.label && b.setAttribute("label", e.label);
      const W = e.attrs || {};
      for (const F of [...B])
        (!(F in W) || W[F] == null) && (b.removeAttribute(F), B.delete(F));
      for (const [F, A] of Object.entries(W)) {
        if (A == null) continue;
        const K = typeof A == "object" ? N(A) : String(A);
        K !== null && (b.setAttribute(F, K), B.add(F));
      }
    }
    function O(w = b) {
      w && (w.removeEventListener("config-changed", L), w.removeEventListener("change", L), w.removeEventListener("select", d), w.removeEventListener("created", R), w.removeEventListener("close", P), w.removeEventListener("error", T), w === b && (b = null), B.clear());
    }
    async function Y(w) {
      if (!customElements.get(w))
        try {
          await ae(w, { timeoutMs: 8e3 });
        } catch {
        }
    }
    async function it() {
      const w = ++k, W = c.value, F = e.tag;
      if (r.value = !1, !!W && (O(), W.innerHTML = "", !!F))
        try {
          if (await Y(F), w !== k || c.value !== W || e.tag !== F) return;
          const A = document.createElement(F);
          A.classList.add("kx-wcmount-surface"), b = A, E(), A.addEventListener("config-changed", L), A.addEventListener("change", L), A.addEventListener("select", d), A.addEventListener("created", R), A.addEventListener("close", P), A.addEventListener("error", T), A.style.display = "block", W.appendChild(A), r.value = !customElements.get(F);
        } catch {
          w === k && (r.value = !0);
        }
    }
    async function et() {
      r.value = !1, await kn(), await it();
    }
    return te(it), zt(() => e.tag, it), zt(() => [e.config, e.schema, e.meta, e.provider, e.label, e.attrs], E, { deep: !0 }), ne(() => {
      k += 1, O();
    }), (w, W) => (a(), l("div", Na, [
      r.value ? (a(), l("div", Fa, [
        W[0] || (W[0] = i("span", null, "This setup panel couldn’t load.", -1)),
        i("button", {
          type: "button",
          onClick: et
        }, "Try again")
      ])) : (a(), l("div", {
        key: 1,
        ref_key: "host",
        ref: c
      }, null, 512))
    ]));
  }
});
function st(t, n) {
  const e = t?.response?.data ?? t?.data;
  return typeof e?.error == "string" && e.error ? e.error : typeof e?.message == "string" && e.message ? e.message : t instanceof Error ? t.message : n;
}
function Oa() {
  const t = I([]), n = I([]), e = I(!0), o = I(!1), c = I("");
  let r = 0;
  async function b() {
    const g = ++r;
    e.value = !0, c.value = "";
    try {
      const [d, R] = await Promise.all([
        at.get("/api/v1/security/scopes?view=permissions&include_unavailable=true"),
        at.get("/api/v1/security/policies?assignable=true")
      ]);
      if (g !== r) return;
      t.value = d.data?.scopes ?? [], n.value = R.data?.policies ?? [];
    } catch (d) {
      g === r && (c.value = st(d, "failed to load security"));
    } finally {
      g === r && (e.value = !1);
    }
  }
  async function k(g) {
    const R = (await at.get(`/api/v1/security/scopes?id=${encodeURIComponent(g)}`)).data?.scopes?.[0];
    if (!R) throw new Error("Role no longer available");
    return R;
  }
  async function B(g) {
    o.value = !0, c.value = "";
    try {
      return await at.post("/api/v1/security/scopes", g), await b(), !0;
    } catch (d) {
      return c.value = st(d, "failed to save scope"), !1;
    } finally {
      o.value = !1;
    }
  }
  async function L(g) {
    o.value = !0, c.value = "";
    try {
      return await at.delete(`/api/v1/security/scopes?slug=${encodeURIComponent(g)}`), await b(), !0;
    } catch (d) {
      return c.value = st(d, "failed to delete scope"), !1;
    } finally {
      o.value = !1;
    }
  }
  return { scopes: t, assignablePolicies: n, loading: e, saving: o, error: c, load: b, loadComposition: k, saveScope: B, deleteScope: L };
}
function Va() {
  const t = I([]), n = I(!1), e = I(!1), o = I(""), c = I(""), r = I(null);
  let b = 0;
  async function k() {
    const g = ++b;
    n.value = !0, o.value = "";
    try {
      const { data: d } = await at.get("/api/v1/security/delegations");
      if (d?.success !== !0 || !Array.isArray(d.delegations))
        throw new Error(d?.error || "Delegation inventory is unconfirmed");
      g === b && (t.value = d.delegations);
    } catch (d) {
      g === b && (o.value = st(d, "Could not load run-as permissions"));
    } finally {
      g === b && (n.value = !1);
    }
  }
  async function B() {
    if (!r.value || e.value) return;
    const g = r.value;
    e.value = !0, o.value = "", c.value = "";
    try {
      const { data: d } = g.method === "save" ? await at.post("/api/v1/security/delegations", g.request) : await at.delete("/api/v1/security/delegations", { data: g.request });
      if (d?.success !== !0) throw new Error(d?.error || "Run-as request is unconfirmed");
      r.value = null, c.value = g.method === "save" ? "Run-as permission saved" : "Run-as permission revoked", await k();
    } catch (d) {
      o.value = st(d, "Could not confirm run-as request");
      const R = d?.response?.status;
      R && R >= 400 && R < 500 && (r.value = null);
    } finally {
      e.value = !1;
    }
  }
  async function L(g, d) {
    r.value || e.value || (r.value = { method: g, request: {
      ...d,
      principal: { ...d.principal },
      ...d.groups ? { groups: [...d.groups].sort() } : {}
    } }, await B());
  }
  return { delegations: t, loading: n, saving: e, error: o, confirmation: c, pending: r, load: k, mutate: L, submit: B };
}
const Ra = {
  class: "ks-runas kx-system-pane",
  "aria-label": "Run-as permissions"
}, Ea = { class: "kx-system-tools" }, ja = { class: "ks-runas-head kx-system-toolbar" }, Da = { class: "ks-runas-count" }, Ka = { class: "ks-runas-acts" }, Ua = { class: "kx-system-body ks-runas-body" }, Ma = {
  key: 0,
  role: "alert"
}, Wa = { class: "ks-runas-form-head" }, Ga = ["disabled", "inert"], Ha = { class: "ks-runas-steps" }, qa = {
  key: 0,
  class: "ks-runas-chips",
  "aria-label": "Selected groups"
}, Za = { class: "ks-runas-component-options" }, Ja = ["for"], Qa = ["for"], Ya = { class: "ks-runas-form-foot" }, Xa = {
  key: 3,
  class: "ks-runas-pending"
}, tr = {
  key: 6,
  class: "ks-runas-list"
}, nr = { class: "ks-runas-grant-body" }, er = { class: "ks-runas-grant-line" }, or = {
  key: 0,
  class: "ks-runas-who"
}, ar = { class: "ks-runas-verb" }, rr = { class: "ks-runas-who" }, ir = { class: "ks-runas-grant-meta" }, lr = { key: 0 }, sr = { key: 1 }, dr = { key: 2 }, ur = /* @__PURE__ */ G({
  __name: "Delegations",
  props: {
    scopes: {}
  },
  setup(t, { expose: n }) {
    const e = t, o = Va(), { delegations: c, loading: r, saving: b, error: k, confirmation: B, pending: L } = o, g = I(!1), d = I(!1), R = I(""), P = I(""), T = I(!0), N = ee(), E = I([]), O = z(() => b.value || !!L.value), Y = z(() => !!R.value && E.value.length > 0 && (T.value || !!P.value)), it = z(() => {
      const V = {};
      for (const h of e.scopes) V[h.id] = h.label || "Group unavailable";
      return V;
    }), et = I({});
    zt(c, async (V) => {
      const h = [...new Set(V.map((y) => y.principal.id))].filter((y) => !et.value[y]);
      if (h.length)
        try {
          const { data: y } = await at.post("/api/v1/principals/resolve", { refs: h.map((q) => ({ type: "user", id: q })) }), J = { ...et.value };
          for (const q of Array.isArray(y?.principals) ? y.principals : [])
            q && typeof q.id == "string" && typeof q.label == "string" && (J[q.id] = q.label);
          et.value = J;
        } catch (y) {
          k.value = y && typeof y == "object" && "message" in y ? String(y.message) : "Could not resolve account names";
        }
    });
    const w = z(() => c.value.filter((V) => V.active)), W = z(() => c.value.filter((V) => !V.active)), F = z(() => d.value ? [...w.value, ...W.value] : w.value);
    function A(V, h) {
      if (!V || typeof V != "object") return;
      const y = V;
      O.value || y.type !== h || typeof y.id != "string" || (h === "user" ? R.value = y.id : y.id && !E.value.some((J) => J.id === y.id) && E.value.push({ id: y.id, label: typeof y.label == "string" ? y.label : y.id }));
    }
    function K(V) {
      const h = V && typeof V == "object" ? V.thread_id : void 0;
      !O.value && typeof h == "string" && (P.value = h);
    }
    function lt(V) {
      k.value = V && typeof V == "object" && "message" in V ? String(V.message) : "Could not load the picker";
    }
    function ht() {
      R.value = "", P.value = "", T.value = !0, E.value = [], g.value = !0;
    }
    async function dt() {
      Y.value && (await o.mutate("save", {
        principal: { kind: "user", id: R.value },
        root: T.value ? "*" : P.value,
        groups: E.value.map((V) => V.id)
      }), !k.value && !L.value && (g.value = !1));
    }
    async function pt(V) {
      await $n.confirm({
        header: "Revoke run-as permission?",
        message: `Members of ${V.groups.map((y) => it.value[y] || "Group unavailable").join(", ")} can no longer choose ${et.value[V.principal.id] || "Account unavailable"} in the Run as setting.`,
        icon: "tabler:user-off",
        acceptLabel: "Revoke",
        rejectLabel: "Cancel",
        acceptProps: { severity: "danger" },
        rejectProps: { severity: "secondary", outlined: !0 }
      }) && await o.mutate("revoke", { principal: V.principal, root: V.root });
    }
    return n({ load: o.load }), (V, h) => (a(), l("section", Ra, [
      i("div", Ea, [
        i("header", ja, [
          i("span", Da, m(w.value.length) + " active " + m(w.value.length === 1 ? "permission" : "permissions"), 1),
          i("div", Ka, [
            $(s(Lt), {
              icon: "tabler:refresh",
              label: "Refresh",
              disabled: s(r) || O.value,
              spin: s(r),
              onClick: s(o).load
            }, null, 8, ["disabled", "spin", "onClick"]),
            g.value ? f("", !0) : (a(), x(s(Q), {
              key: 0,
              variant: "primary",
              icon: "tabler:plus",
              disabled: O.value,
              onClick: ht
            }, {
              default: S(() => [...h[9] || (h[9] = [
                _("New permission", -1)
              ])]),
              _: 1
            }, 8, ["disabled"]))
          ])
        ]),
        h[10] || (h[10] = i("p", { class: "ks-runas-lede" }, [
          _(" Agents, automations and workflows run with the access of the account set in their "),
          i("b", null, "Run as"),
          _(" setting. A permission lets members of a group choose a specific account there, typically a bot account, so the component works with that account's access instead of their own. ")
        ], -1))
      ]),
      i("div", Ua, [
        s(k) ? (a(), l("div", Ma, [
          $(s(Ot), {
            severity: "danger",
            onDismiss: h[0] || (h[0] = (y) => k.value = "")
          }, {
            default: S(() => [
              _(m(s(k)), 1)
            ]),
            _: 1
          })
        ])) : f("", !0),
        s(B) ? (a(), x(s(Ot), {
          key: 1,
          "data-test": "delegation-confirmation",
          severity: "success",
          onDismiss: h[1] || (h[1] = (y) => B.value = "")
        }, {
          default: S(() => [
            _(m(s(B)), 1)
          ]),
          _: 1
        })) : f("", !0),
        g.value ? (a(), l("form", {
          key: 2,
          class: "ks-runas-form",
          onSubmit: vt(dt, ["prevent"])
        }, [
          i("div", Wa, [
            h[11] || (h[11] = i("span", null, "New run-as permission", -1)),
            $(s(Lt), {
              icon: "tabler:x",
              label: "Cancel",
              disabled: O.value,
              onClick: h[2] || (h[2] = (y) => g.value = !1)
            }, null, 8, ["disabled"])
          ]),
          i("fieldset", {
            disabled: O.value,
            inert: O.value
          }, [
            i("ol", Ha, [
              i("li", null, [
                $(s(Nt), {
                  label: "Account to run as",
                  help: "The account whose access the component uses. Its group memberships decide what the component can do."
                }, {
                  default: S(() => [
                    $(Dt, {
                      tag: "wc-principal-picker",
                      attrs: { kinds: "user", placeholder: "Choose an account…" },
                      config: { principal_id: R.value },
                      onChange: h[3] || (h[3] = (y) => A(y, "user")),
                      onError: lt
                    }, null, 8, ["config"])
                  ]),
                  _: 1
                })
              ]),
              i("li", null, [
                $(s(Nt), {
                  label: "Who may choose it",
                  help: "Members of these groups see this account in the Run as setting. Nobody's group membership changes."
                }, {
                  default: S(() => [
                    $(Dt, {
                      tag: "wc-principal-picker",
                      attrs: { kinds: "group", placeholder: "Add a group…" },
                      config: {},
                      onChange: h[4] || (h[4] = (y) => A(y, "group")),
                      onError: lt
                    })
                  ]),
                  _: 1
                }),
                E.value.length ? (a(), l("div", qa, [
                  (a(!0), l(M, null, H(E.value, (y) => (a(), x(s(Fn), {
                    key: y.id,
                    label: y.label,
                    removable: !O.value,
                    pt: { removeIcon: { "aria-label": `Remove group ${y.label}` } },
                    onRemove: (J) => E.value = E.value.filter((q) => q.id !== y.id)
                  }, null, 8, ["label", "removable", "pt", "onRemove"]))), 128))
                ])) : f("", !0)
              ]),
              i("li", null, [
                i("fieldset", null, [
                  h[14] || (h[14] = i("legend", { class: "km-field-label" }, "On which components", -1)),
                  i("div", Za, [
                    i("label", {
                      class: "ks-runas-component-option",
                      for: `${s(N)}-any`
                    }, [
                      $(s(Zt), {
                        modelValue: T.value,
                        "onUpdate:modelValue": h[5] || (h[5] = (y) => T.value = y),
                        "input-id": `${s(N)}-any`,
                        name: s(N),
                        value: !0,
                        disabled: O.value
                      }, null, 8, ["modelValue", "input-id", "name", "disabled"]),
                      h[12] || (h[12] = _(" Any component ", -1))
                    ], 8, Ja),
                    i("label", {
                      class: "ks-runas-component-option",
                      for: `${s(N)}-one`
                    }, [
                      $(s(Zt), {
                        modelValue: T.value,
                        "onUpdate:modelValue": h[6] || (h[6] = (y) => T.value = y),
                        "input-id": `${s(N)}-one`,
                        name: s(N),
                        value: !1,
                        disabled: O.value
                      }, null, 8, ["modelValue", "input-id", "name", "disabled"]),
                      h[13] || (h[13] = _(" One component ", -1))
                    ], 8, Qa)
                  ]),
                  h[15] || (h[15] = i("small", { class: "km-field-help" }, "The person choosing the account must also be able to manage the component.", -1))
                ]),
                T.value ? f("", !0) : (a(), x(Dt, {
                  key: 0,
                  class: "ks-runas-component",
                  tag: "wc-component-picker",
                  attrs: { source: "/api/v1/security/delegations/roots", title: "Component", placeholder: "Choose a component you manage…" },
                  config: P.value ? { thread_id: P.value } : {},
                  onChange: K,
                  onError: lt
                }, null, 8, ["config"]))
              ])
            ])
          ], 8, Ga),
          i("div", Ya, [
            $(s(Q), {
              variant: "ghost",
              small: "",
              disabled: O.value,
              onClick: h[7] || (h[7] = (y) => g.value = !1)
            }, {
              default: S(() => [...h[16] || (h[16] = [
                _("Cancel", -1)
              ])]),
              _: 1
            }, 8, ["disabled"]),
            $(s(Q), {
              variant: "primary",
              small: "",
              icon: "tabler:device-floppy",
              disabled: !Y.value || O.value,
              loading: s(b),
              onClick: dt
            }, {
              default: S(() => [...h[17] || (h[17] = [
                _("Save permission", -1)
              ])]),
              _: 1
            }, 8, ["disabled", "loading"])
          ])
        ], 32)) : f("", !0),
        s(L) && !s(b) ? (a(), l("div", Xa, [
          h[19] || (h[19] = i("span", null, "We could not confirm whether the permission changed. Select Retry to check before making another change.", -1)),
          $(s(Q), {
            small: "",
            onClick: s(o).submit
          }, {
            default: S(() => [...h[18] || (h[18] = [
              _("Retry", -1)
            ])]),
            _: 1
          }, 8, ["onClick"])
        ])) : f("", !0),
        W.value.length ? (a(), x(s(Q), {
          key: 4,
          class: "ks-runas-history",
          variant: "ghost",
          small: "",
          "aria-expanded": d.value,
          onClick: h[8] || (h[8] = (y) => d.value = !d.value)
        }, {
          default: S(() => [
            _(m(d.value ? "Hide revoked permissions" : "Show revoked permissions"), 1)
          ]),
          _: 1
        }, 8, ["aria-expanded"])) : f("", !0),
        s(r) && !s(c).length ? (a(), x(s(Ht), {
          key: 5,
          label: "Loading run-as permissions…"
        })) : F.value.length ? (a(), l("div", tr, [
          (a(!0), l(M, null, H(F.value, (y) => (a(), l("article", {
            key: y.policy_id,
            class: tt(["kx-card ks-runas-grant", { revoked: !y.active }])
          }, [
            $(s(D), {
              class: "ks-runas-grant-icon",
              icon: "tabler:user-shield",
              "aria-hidden": "true"
            }),
            i("div", nr, [
              i("div", er, [
                y.active ? (a(), l("span", or, m(y.groups.map((J) => it.value[J] || "Group unavailable").join(", ")), 1)) : f("", !0),
                i("span", ar, m(y.active ? "can run as" : "Permission to run as"), 1),
                i("span", rr, m(et.value[y.principal.id] || "Account unavailable"), 1)
              ]),
              i("div", ir, [
                y.root === "*" ? (a(), l("span", lr, "on any component they manage")) : y.root_label ? (a(), l("span", sr, [
                  h[20] || (h[20] = _("on ", -1)),
                  i("b", null, m(y.root_label), 1)
                ])) : (a(), l("span", dr, "on an unavailable component"))
              ])
            ]),
            y.active ? (a(), x(s(Q), {
              key: 1,
              variant: "ghost",
              small: "",
              icon: "tabler:user-off",
              disabled: O.value,
              "aria-label": `Revoke run-as permission for ${et.value[y.principal.id] || "Account unavailable"}`,
              onClick: (J) => pt(y)
            }, {
              default: S(() => [...h[22] || (h[22] = [
                _("Revoke", -1)
              ])]),
              _: 1
            }, 8, ["disabled", "aria-label", "onClick"])) : (a(), x(s(Ft), {
              key: 0,
              severity: "secondary"
            }, {
              default: S(() => [...h[21] || (h[21] = [
                _("revoked", -1)
              ])]),
              _: 1
            }))
          ], 2))), 128))
        ])) : !s(k) && !g.value ? (a(), x(s(Ln), {
          key: 7,
          icon: "tabler:user-shield",
          title: "No active run-as permissions"
        }, {
          hint: S(() => [...h[23] || (h[23] = [
            _("Without an active permission, the Run as setting offers only ", -1),
            i("b", null, "Me", -1),
            _(".", -1)
          ])]),
          _: 1
        })) : f("", !0)
      ])
    ]));
  }
}), cr = {
  root_admin: "Full access",
  module_access: "Member access",
  module_management: "Administration",
  tool_access: "Agent tools"
}, hn = ["root_admin", "module_access", "module_management", "tool_access"];
function pr(t) {
  return t.effect === "deny" ? "Blocks" : t.grants?.administrative && t.intent !== "root_admin" ? "Administration" : t.intent && cr[t.intent] || "Allows";
}
function Kt(t) {
  const n = hn.indexOf(t.intent ?? "");
  return n === -1 ? hn.length : n;
}
function kt(t) {
  return t.title?.trim() && t.title !== t.id ? t.title : t.available === !1 ? "Unavailable permission" : t.module || "Permission";
}
function br(t) {
  const n = t.grants?.counts;
  if (!n) return t.intent === "root_admin" ? "Full administrative access" : "";
  const e = [];
  if (n.endpoints) {
    const c = [n.view && `${n.view} view`, n.change && `${n.change} change`].filter(Boolean).join(", ");
    e.push(`${n.endpoints} ${n.endpoints === 1 ? "endpoint" : "endpoints"} (${c})`);
  }
  n.other && e.push(`${n.other} ${n.other === 1 ? "other action" : "other actions"}`);
  const o = n.restricted + n.other_restricted;
  return o && e.push(`${o} ${o === 1 ? "restriction" : "restrictions"}`), e.join(" · ") || (t.grants?.incomplete ? "Grant information incomplete" : "No grants declared");
}
function vr(t) {
  const n = /* @__PURE__ */ new Map();
  for (const e of t)
    e.surface && e.intent === "module_access" && !n.has(e.surface) && n.set(e.surface, e.module || kt(e));
  return n;
}
function fr(t, n) {
  const e = /* @__PURE__ */ new Map();
  for (const r of t) {
    const b = r.surface ?? "", k = e.get(b);
    k ? k.push(r) : e.set(b, [r]);
  }
  const o = [];
  for (const [r, b] of e)
    b.sort((k, B) => Kt(k) - Kt(B) || kt(k).localeCompare(kt(B)) || k.id.localeCompare(B.id)), o.push({ surface: r, title: b[0]?.module || n.get(r) || kt(b[0]), policies: b });
  const c = (r) => Kt(r.policies[0]) === 0 ? 0 : 1;
  return o.sort((r, b) => c(r) - c(b) || r.title.localeCompare(b.title) || r.surface.localeCompare(b.surface));
}
const hr = ["draggable"], gr = { class: "ks-pcard-row" }, mr = { class: "ks-pcard-body" }, yr = { class: "ks-pcard-head" }, kr = ["title"], $r = {
  key: 0,
  class: "ks-pcard-comment"
}, wr = {
  key: 1,
  class: "ks-pcard-comment"
}, xr = {
  key: 0,
  class: "ks-grants-body"
}, Cr = { key: 0 }, Sr = { class: "ks-technical-list" }, Br = { key: 0 }, Pr = { key: 1 }, _r = { key: 1 }, Tr = { class: "ks-grants-actions" }, Ir = { class: "ks-technical-list" }, Ar = { key: 0 }, zr = { key: 2 }, Lr = { class: "ks-technical-list" }, Nr = ["aria-label"], Fr = ["aria-label"], On = /* @__PURE__ */ G({
  __name: "PolicyCard",
  props: {
    policy: {},
    mode: {},
    moduleShown: { type: Boolean }
  },
  emits: ["add", "remove"],
  setup(t, { emit: n }) {
    const e = t, o = n, c = z(() => kt(e.policy)), r = z(() => br(e.policy)), b = z(() => e.policy.grants), k = z(() => [
      { label: "View", endpoints: b.value?.view },
      { label: "Change", endpoints: b.value?.change },
      { label: "Restricted endpoints", endpoints: b.value?.restricted }
    ].filter((P) => P.endpoints?.length)), B = z(() => {
      const P = /* @__PURE__ */ new Map();
      for (const T of b.value?.other ?? []) {
        const N = P.get(T.kind);
        N ? N.push(T) : P.set(T.kind, [T]);
      }
      return P;
    }), L = I(!1), g = z(() => pr(e.policy)), d = z(() => e.policy.effect === "deny" ? "danger" : e.policy.intent === "root_admin" || e.policy.intent === "module_management" || b.value?.administrative ? "warn" : e.policy.intent === "tool_access" ? "info" : "success");
    function R(P) {
      e.mode === "locked" || !P.dataTransfer || (P.dataTransfer.setData("text/plain", e.policy.id), P.dataTransfer.effectAllowed = e.mode === "palette" ? "copy" : "move");
    }
    return (P, T) => (a(), l("div", {
      class: tt(["kx-card ks-pcard", t.mode]),
      draggable: t.mode !== "locked",
      onDragstart: R,
      onDblclick: T[4] || (T[4] = (N) => t.mode === "palette" && o("add"))
    }, [
      i("div", gr, [
        t.mode === "locked" ? (a(), x(s(D), {
          key: 0,
          icon: "tabler:lock",
          class: "ks-pcard-grip locked",
          "aria-hidden": "true"
        })) : (a(), x(s(D), {
          key: 1,
          icon: "tabler:grip-vertical",
          class: "ks-pcard-grip",
          "aria-hidden": "true"
        })),
        i("div", mr, [
          i("div", yr, [
            t.policy.available !== !1 ? (a(), x(Ft, {
              key: 0,
              severity: d.value
            }, {
              default: S(() => [
                _(m(g.value), 1)
              ]),
              _: 1
            }, 8, ["severity"])) : f("", !0),
            i("span", {
              class: "ks-pcard-title",
              title: c.value
            }, m(c.value), 9, kr)
          ]),
          t.policy.available === !1 ? (a(), l("div", $r, "No longer available")) : t.policy.comment?.trim() ? (a(), l("div", wr, m(t.policy.comment), 1)) : f("", !0),
          i("details", {
            class: "ks-technical ks-grants",
            onToggle: T[0] || (T[0] = (N) => L.value = N.currentTarget.open),
            onDblclick: T[1] || (T[1] = vt(() => {
            }, ["stop"]))
          }, [
            i("summary", null, [
              i("strong", null, m(t.policy.available === !1 ? "Details" : "Grants"), 1),
              !t.moduleShown && t.policy.module && t.policy.module !== c.value ? (a(), l(M, { key: 0 }, [
                _(" · " + m(t.policy.module), 1)
              ], 64)) : f("", !0),
              t.policy.available !== !1 && r.value ? (a(), l(M, { key: 1 }, [
                _(" · " + m(r.value), 1)
              ], 64)) : f("", !0)
            ]),
            L.value ? (a(), l("div", xr, [
              b.value?.incomplete ? (a(), l("p", Cr, "Some included policy details are unavailable.")) : f("", !0),
              (a(!0), l(M, null, H(k.value, (N) => (a(), l("section", {
                key: N.label
              }, [
                i("strong", null, m(N.label), 1),
                i("ul", Sr, [
                  (a(!0), l(M, null, H(N.endpoints, (E) => (a(), l("li", {
                    key: E.id
                  }, [
                    E.title ? (a(), l("span", Br, m(E.title) + " · ", 1)) : f("", !0),
                    i("code", null, m(E.method) + " " + m(E.path), 1),
                    E.conditional ? (a(), l("span", Pr, " · Conditional")) : f("", !0),
                    i("small", null, m(E.id), 1)
                  ]))), 128))
                ])
              ]))), 128)),
              B.value.size ? (a(), l("section", _r, [
                T[5] || (T[5] = i("strong", null, "Other actions", -1)),
                i("dl", Tr, [
                  (a(!0), l(M, null, H(B.value, ([N, E]) => (a(), l(M, { key: N }, [
                    i("dt", null, m(N), 1),
                    (a(!0), l(M, null, H(E, (O) => (a(), l("dd", {
                      key: `${O.effect}:${O.action}`
                    }, [
                      _(m(O.effect === "deny" ? "Blocks" : "Allows") + " ", 1),
                      i("code", null, m(O.action), 1),
                      i("ul", Ir, [
                        (a(!0), l(M, null, H(O.resources, (Y) => (a(), l("li", {
                          key: Y.id
                        }, [
                          i("code", null, m(Y.id), 1),
                          Y.conditional ? (a(), l("span", Ar, " · Conditional")) : f("", !0)
                        ]))), 128))
                      ])
                    ]))), 128))
                  ], 64))), 128))
                ])
              ])) : f("", !0),
              b.value?.included?.length ? (a(), l("section", zr, [
                T[6] || (T[6] = i("strong", null, "Included policies", -1)),
                i("ul", Lr, [
                  (a(!0), l(M, null, H(b.value.included, (N) => (a(), l("li", { key: N }, [
                    i("code", null, m(N), 1)
                  ]))), 128))
                ])
              ])) : f("", !0),
              i("div", null, [
                T[7] || (T[7] = _("Policy ID ", -1)),
                i("code", null, m(t.policy.id), 1)
              ])
            ])) : f("", !0)
          ], 32)
        ]),
        t.mode === "palette" ? (a(), l("button", {
          key: 2,
          class: "ks-pcard-act add",
          "aria-label": `Add permission ${c.value}`,
          onClick: T[2] || (T[2] = vt((N) => o("add"), ["stop"]))
        }, [
          $(s(D), {
            icon: "tabler:plus",
            "aria-hidden": "true"
          })
        ], 8, Nr)) : t.mode === "selected" ? (a(), l("button", {
          key: 3,
          class: "ks-pcard-act remove",
          "aria-label": `Remove permission ${c.value}`,
          onClick: T[3] || (T[3] = vt((N) => o("remove"), ["stop"]))
        }, [
          $(s(D), {
            icon: "tabler:x",
            "aria-hidden": "true"
          })
        ], 8, Fr)) : f("", !0)
      ])
    ], 42, hr));
  }
}), Or = ["aria-label"], Vr = { class: "ks-pgroup-head" }, Rr = { class: "ks-pgroup-title" }, Er = {
  key: 0,
  class: "ks-pane-sub"
}, It = /* @__PURE__ */ G({
  __name: "PolicyGroups",
  props: {
    policies: {},
    titles: {},
    mode: {}
  },
  emits: ["add"],
  setup(t, { emit: n }) {
    const e = t, o = n, c = z(() => fr(e.policies, e.titles));
    return (r, b) => (a(!0), l(M, null, H(c.value, (k) => (a(), l("section", {
      key: k.surface,
      class: "ks-pgroup",
      "aria-label": k.title
    }, [
      i("header", Vr, [
        i("span", Rr, m(k.title), 1),
        k.policies.length > 1 ? (a(), l("span", Er, m(k.policies.length), 1)) : f("", !0)
      ]),
      (a(!0), l(M, null, H(k.policies, (B) => (a(), x(On, {
        key: B.id,
        policy: B,
        mode: t.mode,
        "module-shown": "",
        onAdd: (L) => o("add", B.id)
      }, null, 8, ["policy", "mode", "onAdd"]))), 128))
    ], 8, Or))), 128));
  }
}), jr = ["aria-busy"], Dr = {
  key: 0,
  class: "ks-holders-empty",
  role: "alert"
}, Kr = {
  key: 1,
  class: "ks-holders-list"
}, Ur = ["title"], Mr = {
  key: 2,
  class: "ks-holders-empty"
}, Wr = {
  key: 3,
  class: "ks-holders-empty"
}, yt = 50, gn = /* @__PURE__ */ G({
  __name: "RoleHolders",
  props: {
    roleId: {},
    revision: {}
  },
  setup(t) {
    const n = t, e = I([]), o = I(0), c = I(!1), r = I(!1), b = I("");
    let k = 0;
    async function B(L) {
      const g = ++k, d = new URLSearchParams({
        group_id: n.roleId,
        limit: String(yt + 1),
        offset: String(L)
      });
      b.value = "", r.value = !0;
      try {
        const { data: R } = await at.get(`/api/v1/users?${d}`);
        if (g !== k) return;
        const P = Array.isArray(R?.users) ? R.users : [];
        e.value = P.slice(0, yt), o.value = L, c.value = P.length > yt;
      } catch (R) {
        g === k && (b.value = st(R, "Failed to load role holders"));
      } finally {
        g === k && (r.value = !1);
      }
    }
    return zt(() => [n.roleId, n.revision], () => {
      e.value = [], o.value = 0, c.value = !1, B(0);
    }, { immediate: !0 }), (L, g) => (a(), l("section", {
      class: "ks-holders",
      "aria-label": "Assigned to",
      "aria-busy": r.value
    }, [
      $(s(D), {
        icon: "tabler:users",
        class: "ks-holders-icon",
        "aria-hidden": "true"
      }),
      g[4] || (g[4] = i("span", { class: "ks-holders-label" }, "Assigned to", -1)),
      b.value ? (a(), l("span", Dr, "Assignments are unavailable: " + m(b.value), 1)) : f("", !0),
      e.value.length ? (a(), l("ul", Kr, [
        (a(!0), l(M, null, H(e.value, (d) => (a(), l("li", {
          key: d.user_id,
          class: "ks-holder",
          title: d.email || d.full_name || void 0
        }, [
          d.bot_account ? (a(), x(s(D), {
            key: 0,
            icon: "tabler:robot",
            "aria-label": "Bot"
          })) : f("", !0),
          _(" " + m(d.full_name || d.email), 1)
        ], 8, Ur))), 128))
      ])) : r.value ? (a(), l("span", Mr, "Loading assignments…")) : b.value ? f("", !0) : (a(), l("span", Wr, m(o.value ? "No assignments on this page." : "No one yet. Assign roles in System → Users."), 1)),
      o.value ? (a(), x(s(Q), {
        key: 4,
        small: "",
        variant: "soft",
        disabled: r.value,
        onClick: g[0] || (g[0] = (d) => B(o.value - yt))
      }, {
        default: S(() => [...g[2] || (g[2] = [
          _("Previous", -1)
        ])]),
        _: 1
      }, 8, ["disabled"])) : f("", !0),
      c.value ? (a(), x(s(Q), {
        key: 5,
        small: "",
        variant: "soft",
        disabled: r.value,
        onClick: g[1] || (g[1] = (d) => B(o.value + yt))
      }, {
        default: S(() => [...g[3] || (g[3] = [
          _("Next", -1)
        ])]),
        _: 1
      }, 8, ["disabled"])) : f("", !0)
    ], 8, jr));
  }
}), Gr = { class: "ks" }, Hr = { class: "ks-rail-search" }, qr = { class: "ks-rail-list" }, Zr = {
  key: 0,
  class: "ks-rail-group"
}, Jr = ["onClick"], Qr = { class: "ks-scope-name" }, Yr = ["onClick"], Xr = { class: "ks-scope-name" }, ti = {
  key: 0,
  class: "ks-builder"
}, ni = { class: "ks-builder-head" }, ei = { class: "ks-builder-title" }, oi = { class: "ks-builder-acts" }, ai = {
  key: 0,
  class: "ks-overlay-warn"
}, ri = {
  key: 1,
  class: "ks-view-note"
}, ii = { class: "ks-fields" }, li = {
  key: 0,
  class: "ks-pane locked-pane"
}, si = { class: "ks-pane-head" }, di = { class: "ks-pane-sub" }, ui = { class: "ks-pane-body" }, ci = {
  key: 0,
  class: "ks-pane-empty"
}, pi = { class: "ks-pane" }, bi = { class: "ks-pane-search" }, vi = { class: "ks-pane-body" }, fi = {
  key: 0,
  class: "ks-pane-empty"
}, hi = { class: "ks-pane-head" }, gi = { class: "ks-pane-sub" }, mi = { class: "ks-pane-body" }, yi = ["onDrop"], ki = {
  key: 0,
  class: "ks-drop-hint"
}, $i = {
  key: 1,
  class: "ks-view"
}, wi = { class: "ks-builder-head" }, xi = { class: "ks-builder-title" }, Ci = { class: "ks-builder-acts" }, Si = {
  key: 0,
  class: "ks-view-note"
}, Bi = { class: "ks-view-list" }, Pi = { class: "ks-pane-body" }, _i = {
  key: 0,
  class: "ks-pane-empty"
}, Ti = {
  key: 1,
  class: "ks-view-note",
  role: "alert"
}, Ii = {
  key: 2,
  class: "ks-technical-list"
}, Ai = { key: 0 }, zi = {
  key: 3,
  class: "ks-view-note"
}, Li = {
  key: 2,
  class: "ks-ext-block"
}, Ni = { class: "ks-ext-head" }, Fi = { class: "ks-pane-body ks-view-list" }, Oi = {
  key: 2,
  class: "kx-system-body"
}, Vi = /* @__PURE__ */ G({
  __name: "Security",
  setup(t) {
    const n = Oa(), { scopes: e, assignablePolicies: o, loading: c, saving: r, error: b } = n, k = I(0), B = I(""), L = I(""), g = I(null), d = I(null), R = I(null), P = cn(null), T = I(!1), N = cn(/* @__PURE__ */ new Set());
    let E = 0;
    const O = I("scopes"), Y = I(null), it = I(!1);
    async function et(p) {
      O.value = String(p), p === "delegations" && (it.value = !0, await kn(), await Y.value?.load());
    }
    async function w() {
      q(), await n.load(), k.value++;
    }
    Jn(async () => {
      await w(), O.value === "delegations" && await Y.value?.load();
    });
    const W = z(() => {
      const p = B.value.trim().toLowerCase(), u = (v) => !p || v.label.toLowerCase().includes(p) || v.id.toLowerCase().includes(p);
      return {
        custom: e.value.filter((v) => v.source === "custom" && u(v)),
        builtin: e.value.filter((v) => v.source !== "custom" && u(v))
      };
    }), F = z(() => e.value.find((p) => p.id === g.value) || null), A = z(() => F.value && F.value.source !== "custom" ? F.value : null), K = z(() => !!d.value?.target), lt = z(() => (A.value?.policies ?? []).map(h)), ht = z(() => K.value ? lt.value : []), dt = z(() => new Map(o.value.map((p) => [p.id, p]))), pt = z(() => vr(o.value)), V = z(() => (A.value?.overlay_policies ?? []).map(h));
    function h(p) {
      return p.available === !1 ? p : dt.value.get(p.id) ?? p;
    }
    const y = z(() => {
      const p = F.value, u = K.value ? p?.overlay_policies : p?.policies;
      return new Map((u ?? []).map((v) => [v.id, v]));
    }), J = z(() => (d.value?.policyIds ?? []).map((p) => {
      const u = y.value.get(p);
      return u ? h(u) : dt.value.get(p) ?? { id: p, available: !1 };
    }));
    function q() {
      E++, T.value = !1, P.value = null, R.value && (R.value.open = !1);
    }
    async function Vn(p) {
      const u = p.currentTarget, v = A.value;
      if (!u.open || !v || P.value && !P.value.error) return;
      const U = { scope: null, loading: !0, error: "" };
      P.value = U;
      try {
        const ut = await n.loadComposition(v.id);
        if (P.value !== U) return;
        P.value = { scope: ut, loading: !1, error: "" };
      } catch (ut) {
        if (P.value !== U) return;
        P.value = { scope: null, loading: !1, error: st(ut, "Failed to load technical policies") };
      }
    }
    const tn = z(() => {
      const p = P.value?.scope;
      if (!p) return [];
      const u = new Set(lt.value.map((v) => v.id));
      return (p.base_policies ?? p.policies).filter((v) => !u.has(v.id));
    });
    function nn(p) {
      return [...new Set([...p.policies, ...p.overlay_policies ?? []].filter((u) => u.available !== !1 && dt.value.has(u.id)).map((u) => u.id))];
    }
    const en = z(() => F.value && nn(F.value).length > 0), on = z(() => {
      if (!d.value) return [];
      const p = /* @__PURE__ */ new Set([...d.value.policyIds, ...K.value ? N.value : []]), u = L.value.trim().toLowerCase();
      return o.value.filter((v) => !p.has(v.id) && (!u || (v.title || "").toLowerCase().includes(u) || v.id.toLowerCase().includes(u) || (v.comment || "").toLowerCase().includes(u) || (v.module || "").toLowerCase().includes(u)));
    });
    function an(p) {
      q(), L.value = "", g.value = p.id, d.value = p.source === "custom" ? { slug: p.slug || "", label: p.label, description: p.description, policyIds: p.policies.map((u) => u.id), enabled: p.enabled, isNew: !1, target: "" } : null;
    }
    function Rt() {
      q(), L.value = "", g.value = null, d.value = { slug: Array.from(crypto.getRandomValues(new Uint8Array(16)), (p) => p.toString(16).padStart(2, "0")).join(""), label: "", description: "", policyIds: [], enabled: !0, isNew: !0, target: "" };
    }
    function rn(p) {
      const u = nn(p);
      u.length && (Rt(), Object.assign(d.value, {
        label: p.label ? `Copy of ${p.label}` : "",
        description: p.description,
        policyIds: u
      }));
    }
    function ln(p) {
      return p.replace(/[^a-z0-9]+/gi, "_").replace(/^_+|_+$/g, "");
    }
    async function Rn(p) {
      const u = E;
      T.value = !0;
      try {
        const v = P.value?.scope ?? await n.loadComposition(p.id);
        if (u !== E) return;
        q(), L.value = "", N.value = new Set((v.base_policies ?? v.policies).map((U) => U.id)), d.value = {
          slug: p.overlay_slug || ln(p.id),
          label: p.label || bt(p.id),
          description: p.description,
          policyIds: (p.overlay_policies ?? []).map((U) => U.id),
          enabled: !0,
          isNew: !p.overlay_slug,
          target: p.id
        };
      } catch (v) {
        u === E && (b.value = st(v, "Failed to open the role extension"));
      } finally {
        u === E && (T.value = !1);
      }
    }
    function Et(p, u) {
      !d.value || d.value.policyIds.includes(p) || K.value && N.value.has(p) || dt.value.has(p) && d.value.policyIds.splice(u ?? d.value.policyIds.length, 0, p);
    }
    function En(p) {
      d.value && (d.value.policyIds = d.value.policyIds.filter((u) => u !== p));
    }
    function jn(p) {
      const u = p.dataTransfer?.getData("text/plain");
      u && Et(u);
    }
    function Dn(p, u) {
      p.stopPropagation();
      const v = p.dataTransfer?.getData("text/plain");
      if (!v || !d.value || v === u) return;
      const U = d.value.policyIds, ut = U.indexOf(v);
      if (ut === -1) {
        Et(v, U.indexOf(u));
        return;
      }
      U.splice(ut, 1), U.splice(U.indexOf(u), 0, v);
    }
    const Kn = z(() => d.value ? !d.value.isNew || d.value.target ? d.value.slug : `${ln(d.value.label.normalize("NFKD").replace(/\p{M}/gu, "")).toLowerCase() || "role"}_${d.value.slug}` : ""), sn = z(() => !!d.value && d.value.label.trim() !== "" && (!d.value.isNew || d.value.policyIds.length > 0)), gt = I("");
    let mt = null;
    oe(() => {
      mt && clearTimeout(mt);
    });
    function Un(p) {
      gt.value = p, mt && clearTimeout(mt), mt = setTimeout(() => {
        gt.value = "";
      }, 3e3);
    }
    async function Mn() {
      if (!d.value || !sn.value) return;
      const p = d.value, u = Kn.value, v = d.value.target, U = d.value.label.trim() || u;
      await n.saveScope({
        slug: u,
        target: v,
        label: d.value.label.trim(),
        description: d.value.description.trim(),
        policies: [...d.value.policyIds],
        enabled: d.value.enabled
      }) && (p.slug = u, p.isNew = !1, d.value === p && (g.value = v || `kickside.security.scopes:${u}`), Un(`Saved “${U}”. The role will be available when assigning users.`));
    }
    async function Wn() {
      if (!d.value || d.value.isNew) return;
      const p = K.value;
      if (!await $n.confirm({
        header: p ? "Remove extension?" : "Delete role?",
        message: p ? "This removes the added permissions. Users keep the role’s original permissions." : "This removes the custom role and its permissions.",
        icon: "tabler:trash",
        acceptLabel: p ? "Remove extension" : "Delete",
        rejectLabel: "Cancel",
        acceptProps: { severity: "danger" },
        rejectProps: { severity: "secondary", outlined: !0 }
      })) return;
      await n.deleteScope(d.value.slug) && (d.value = null, g.value = null);
    }
    function bt(p) {
      return p.includes(":") ? p.split(":").slice(-1)[0] : p;
    }
    return (p, u) => (a(), l("div", Gr, [
      $(Oe, {
        value: O.value,
        label: "Security administration",
        items: [
          { value: "scopes", label: "Roles" },
          { value: "delegations", label: "Run as" }
        ],
        "onUpdate:value": et
      }, null, 8, ["value"]),
      it.value ? ft((a(), x(ur, {
        key: 0,
        ref_key: "delegationPanel",
        ref: Y,
        scopes: s(e)
      }, null, 8, ["scopes"])), [
        [pn, O.value === "delegations"]
      ]) : f("", !0),
      s(b) ? (a(), x(s(Ot), {
        key: 1,
        severity: "danger",
        class: "ks-top-notice",
        onDismiss: u[0] || (u[0] = (v) => b.value = "")
      }, {
        default: S(() => [
          _(m(s(b)), 1)
        ]),
        _: 1
      })) : gt.value ? (a(), x(s(Ot), {
        key: 2,
        severity: "success",
        class: "ks-top-notice",
        onDismiss: u[1] || (u[1] = (v) => gt.value = "")
      }, {
        default: S(() => [
          _(m(gt.value), 1)
        ]),
        _: 1
      })) : f("", !0),
      O.value === "scopes" && s(c) && !s(e).length ? (a(), x(s(Ht), {
        key: 3,
        label: "Loading security…"
      })) : ft((a(), x(s(je), { key: 4 }, {
        rail: S(() => [
          $(s(We), {
            title: "Roles",
            count: s(e).length
          }, {
            actions: S(() => [
              $(s(Lt), {
                icon: "tabler:plus",
                label: "New role",
                disabled: s(r),
                onClick: Rt
              }, null, 8, ["disabled"]),
              $(s(Lt), {
                icon: "tabler:refresh",
                label: "Refresh",
                disabled: s(c),
                spin: s(c),
                onClick: w
              }, null, 8, ["disabled", "spin"])
            ]),
            _: 1
          }, 8, ["count"]),
          i("div", Hr, [
            $(s(vn), {
              modelValue: B.value,
              "onUpdate:modelValue": u[2] || (u[2] = (v) => B.value = v),
              placeholder: "Find a role…"
            }, null, 8, ["modelValue"])
          ]),
          i("div", qr, [
            W.value.custom.length ? (a(), l("div", Zr, "Custom")) : f("", !0),
            (a(!0), l(M, null, H(W.value.custom, (v) => (a(), l("button", {
              key: v.id,
              class: tt(["ks-scope-row", { active: v.id === g.value }]),
              onClick: (U) => an(v)
            }, [
              i("span", Qr, m(v.label || bt(v.id)), 1)
            ], 10, Jr))), 128)),
            u[11] || (u[11] = i("div", { class: "ks-rail-group" }, "Default", -1)),
            (a(!0), l(M, null, H(W.value.builtin, (v) => (a(), l("button", {
              key: v.id,
              class: tt(["ks-scope-row", { active: v.id === g.value }]),
              onClick: (U) => an(v)
            }, [
              i("span", Xr, m(v.label || bt(v.id)), 1)
            ], 10, Yr))), 128))
          ])
        ]),
        default: S(() => [
          d.value ? (a(), l("div", ti, [
            i("div", ni, [
              i("div", ei, [
                $(s(D), {
                  icon: K.value ? "tabler:stack-2" : "tabler:shield-lock",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                i("span", null, m(K.value ? `Extend ${d.value.label || bt(d.value.target)}` : d.value.isNew ? "New role" : d.value.label || d.value.slug), 1),
                K.value ? (a(), x(s(Ft), {
                  key: 0,
                  severity: "warn"
                }, {
                  default: S(() => [...u[12] || (u[12] = [
                    _("Additional permissions", -1)
                  ])]),
                  _: 1
                })) : f("", !0)
              ]),
              i("div", oi, [
                !d.value.isNew && !K.value && F.value ? (a(), x(s(Q), {
                  key: 0,
                  variant: "soft",
                  small: "",
                  icon: "tabler:copy",
                  disabled: s(r) || !en.value,
                  onClick: u[3] || (u[3] = (v) => rn(F.value))
                }, {
                  default: S(() => [...u[13] || (u[13] = [
                    _("Copy permissions", -1)
                  ])]),
                  _: 1
                }, 8, ["disabled"])) : f("", !0),
                d.value.isNew ? f("", !0) : (a(), x(s(Q), {
                  key: 1,
                  variant: "danger",
                  small: "",
                  icon: "tabler:trash",
                  disabled: s(r),
                  onClick: Wn
                }, {
                  default: S(() => [
                    _(m(K.value ? "Remove extension" : "Delete"), 1)
                  ]),
                  _: 1
                }, 8, ["disabled"])),
                $(s(Q), {
                  variant: "primary",
                  small: "",
                  icon: "tabler:device-floppy",
                  loading: s(r),
                  disabled: !sn.value,
                  onClick: Mn
                }, {
                  default: S(() => [
                    _(m(K.value ? "Save extension" : "Save role"), 1)
                  ]),
                  _: 1
                }, 8, ["loading", "disabled"])
              ])
            ]),
            K.value ? (a(), l("div", ai, [
              $(s(D), {
                icon: "tabler:alert-triangle",
                "aria-hidden": "true"
              }),
              i("span", null, [
                u[14] || (u[14] = _("Adding permissions grants them to ", -1)),
                i("b", null, "everyone assigned " + m(F.value?.label || bt(d.value.target)), 1),
                u[15] || (u[15] = _(". You can remove permissions added by this extension. To restrict access, create a new role with only the permissions needed.", -1))
              ])
            ])) : (a(), l("p", ri, "Choose the permissions this role grants, then assign it in System → Users. To restrict a Member, assign this role instead of Member; other assigned roles may still grant access.")),
            i("div", ii, [
              $(s(Nt), { label: "Name" }, {
                default: S(() => [
                  $(s(fn), {
                    modelValue: d.value.label,
                    "onUpdate:modelValue": u[4] || (u[4] = (v) => d.value.label = v),
                    placeholder: "Reviewer"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              }),
              $(s(Nt), { label: "Description" }, {
                default: S(() => [
                  $(s(fn), {
                    modelValue: d.value.description,
                    "onUpdate:modelValue": u[5] || (u[5] = (v) => d.value.description = v),
                    placeholder: "Read-only reviewer role"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })
            ]),
            g.value && O.value === "scopes" ? (a(), x(gn, {
              key: 2,
              "role-id": g.value,
              revision: k.value
            }, null, 8, ["role-id", "revision"])) : f("", !0),
            i("div", {
              class: tt(["ks-panes", { three: K.value }])
            }, [
              K.value ? (a(), l("section", li, [
                i("header", si, [
                  u[16] || (u[16] = i("span", null, "Original permissions", -1)),
                  i("span", di, m(ht.value.length) + " · locked", 1)
                ]),
                i("div", ui, [
                  $(It, {
                    policies: ht.value,
                    titles: pt.value,
                    mode: "locked"
                  }, null, 8, ["policies", "titles"]),
                  ht.value.length ? f("", !0) : (a(), l("div", ci, "No original permissions available to assign."))
                ])
              ])) : f("", !0),
              i("section", pi, [
                u[17] || (u[17] = i("header", { class: "ks-pane-head" }, [
                  i("span", null, "Available permissions"),
                  i("span", { class: "ks-pane-sub" }, "Click + to add")
                ], -1)),
                i("div", bi, [
                  $(s(vn), {
                    modelValue: L.value,
                    "onUpdate:modelValue": u[6] || (u[6] = (v) => L.value = v),
                    placeholder: "Search permissions…"
                  }, null, 8, ["modelValue"])
                ]),
                i("div", vi, [
                  $(It, {
                    policies: on.value,
                    titles: pt.value,
                    mode: "palette",
                    onAdd: Et
                  }, null, 8, ["policies", "titles"]),
                  on.value.length ? f("", !0) : (a(), l("div", fi, "No matching permissions."))
                ])
              ]),
              i("section", {
                class: "ks-pane drop",
                onDragover: u[8] || (u[8] = vt(() => {
                }, ["prevent"])),
                onDrop: jn
              }, [
                i("header", hi, [
                  i("span", null, m(K.value ? "Added by you" : "In this role"), 1),
                  i("span", gi, m(J.value.length) + " " + m(J.value.length === 1 ? "permission" : "permissions"), 1)
                ]),
                i("div", mi, [
                  (a(!0), l(M, null, H(J.value, (v) => (a(), l("div", {
                    key: v.id,
                    onDragover: u[7] || (u[7] = vt(() => {
                    }, ["prevent"])),
                    onDrop: (U) => Dn(U, v.id)
                  }, [
                    $(On, {
                      policy: v,
                      mode: "selected",
                      onRemove: (U) => En(v.id)
                    }, null, 8, ["policy", "onRemove"])
                  ], 40, yi))), 128)),
                  J.value.length ? f("", !0) : (a(), l("div", ki, [
                    $(s(D), {
                      icon: "tabler:drag-drop",
                      "aria-hidden": "true"
                    }),
                    u[18] || (u[18] = i("span", null, "Use + on an available permission, or drag it here.", -1))
                  ]))
                ])
              ], 32)
            ], 2)
          ])) : A.value ? (a(), l("div", $i, [
            i("div", wi, [
              i("div", xi, [
                $(s(D), {
                  icon: "tabler:shield",
                  "aria-hidden": "true"
                }),
                i("span", null, m(A.value.label || bt(A.value.id)), 1)
              ]),
              i("div", Ci, [
                $(s(Q), {
                  variant: "primary",
                  small: "",
                  icon: "tabler:stack-2",
                  loading: T.value,
                  disabled: P.value?.loading,
                  onClick: u[9] || (u[9] = (v) => Rn(A.value))
                }, {
                  default: S(() => [
                    _(m(A.value.overlay_slug ? "Edit extension" : "Add permissions"), 1)
                  ]),
                  _: 1
                }, 8, ["loading", "disabled"]),
                $(s(Q), {
                  variant: "soft",
                  small: "",
                  icon: "tabler:copy",
                  disabled: !en.value,
                  onClick: u[10] || (u[10] = (v) => rn(A.value))
                }, {
                  default: S(() => [...u[19] || (u[19] = [
                    _("Copy permissions", -1)
                  ])]),
                  _: 1
                }, 8, ["disabled"])
              ])
            ]),
            A.value.description ? (a(), l("p", Si, m(A.value.description), 1)) : f("", !0),
            u[23] || (u[23] = i("p", { class: "ks-view-note" }, " Adding permissions affects everyone with this role. Copy permissions starts a custom role with the permissions available to assign. ", -1)),
            O.value === "scopes" ? (a(), x(gn, {
              key: 1,
              "role-id": A.value.id,
              revision: k.value
            }, null, 8, ["role-id", "revision"])) : f("", !0),
            i("section", Bi, [
              u[20] || (u[20] = i("header", { class: "ks-pane-head" }, "Permissions", -1)),
              i("div", Pi, [
                $(It, {
                  policies: lt.value,
                  titles: pt.value,
                  mode: "locked"
                }, null, 8, ["policies", "titles"]),
                lt.value.length ? f("", !0) : (a(), l("div", _i, "No permissions in the original role."))
              ])
            ]),
            (a(), l("details", {
              key: A.value.id,
              ref_key: "technicalDetails",
              ref: R,
              class: "ks-technical",
              onToggle: Vn
            }, [
              u[21] || (u[21] = i("summary", null, "Technical policies", -1)),
              P.value?.loading ? (a(), x(s(Ht), {
                key: 0,
                label: "Loading technical policies…"
              })) : P.value?.error ? (a(), l("p", Ti, m(P.value.error) + ". Reopen to try again.", 1)) : tn.value.length ? (a(), l("ul", Ii, [
                (a(!0), l(M, null, H(tn.value, (v) => (a(), l("li", {
                  key: v.id
                }, [
                  i("strong", null, m(v.title && v.title !== v.id ? v.title : v.effect === "deny" ? "Access restriction" : "Supporting policy"), 1),
                  v.comment ? (a(), l("span", Ai, " · " + m(v.comment), 1)) : f("", !0),
                  i("small", null, [
                    i("code", null, m(v.id), 1)
                  ])
                ]))), 128))
              ])) : P.value ? (a(), l("p", zi, "No additional technical policies.")) : f("", !0)
            ], 32)),
            A.value.overlay_policies && A.value.overlay_policies.length ? (a(), l("div", Li, [
              i("div", Ni, [
                $(s(D), {
                  icon: "tabler:stack-2",
                  "aria-hidden": "true"
                }),
                u[22] || (u[22] = i("span", null, "Additional permissions", -1)),
                $(s(Ft), { severity: "warn" }, {
                  default: S(() => [
                    _(m(A.value.overlay_policies.length), 1)
                  ]),
                  _: 1
                })
              ]),
              i("div", Fi, [
                $(It, {
                  policies: V.value,
                  titles: pt.value,
                  mode: "locked"
                }, null, 8, ["policies", "titles"])
              ])
            ])) : f("", !0)
          ])) : (a(), l("div", Oi, [
            $(s(Ln), {
              icon: "tabler:shield-lock",
              title: "Roles",
              hint: "Choose a role to view its permissions, or create one with the permissions your team needs. Assign roles in System → Users.",
              cta: "New role",
              "cta-icon": "tabler:plus",
              onCta: Rt
            })
          ]))
        ]),
        _: 1
      }, 512)), [
        [pn, O.value === "scopes"]
      ])
    ]));
  }
}), Ki = {
  rootComponent: Vi,
  plugins: [Qn]
};
export {
  Ki as mountConfig
};
//# sourceMappingURL=lazy-mount-yPkan2D4.js.map
