import { B as Z, R as Jt, s as Q, f as at, k as gn, b as Mn, Q as Pt, z as At, a as Vt, c as jt, T as Wn, C as Hn, K as _t, v as Gn, V as sn, d as mn, e as Ut, u as qn, P as Zn } from "./wc-runtime-DZjbiMMb.js";
import { mergeProps as C, resolveDirective as Qt, withDirectives as vt, openBlock as r, createBlock as x, resolveDynamicComponent as ut, withCtx as B, renderSlot as V, normalizeClass as J, createElementBlock as d, createElementVNode as s, createCommentVNode as m, defineComponent as U, unref as i, createVNode as k, Fragment as et, renderList as ot, createTextVNode as I, toDisplayString as w, resolveComponent as dn, getCurrentInstance as Jn, computed as L, createSlots as Qn, ref as _, onMounted as Yn, watch as zt, onBeforeUnmount as Xn, nextTick as yn, useId as te, withModifiers as yt, shallowRef as un, onUnmounted as ne, vShow as cn } from "vue";
import { Icon as R } from "@iconify/vue";
import { loadByTagName as ee, api as nt, host as kn } from "@wippy-fe/proxy";
var oe = {
  root: function(n) {
    var e = n.instance, o = n.props;
    return ["p-tab", {
      "p-tab-active": e.active,
      "p-disabled": o.disabled
    }];
  }
}, ae = Z.extend({
  name: "tab",
  classes: oe
}), re = {
  name: "BaseTab",
  extends: Q,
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
  style: ae,
  provide: function() {
    return {
      $pcTab: this,
      $parentInstance: this
    };
  }
}, $n = {
  name: "Tab",
  extends: re,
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
      return o ? Pt(o, "data-p-disabled") || Pt(o, "data-pc-section") === "activebar" ? this.findNextTab(o) : At(o, '[data-pc-name="tab"]') : null;
    },
    findPrevTab: function(n) {
      var e = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1, o = e ? n : n.previousElementSibling;
      return o ? Pt(o, "data-p-disabled") || Pt(o, "data-pc-section") === "activebar" ? this.findPrevTab(o) : At(o, '[data-pc-name="tab"]') : null;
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
      Mn(e), this.scrollInView(e);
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
      return gn((n = this.$pcTabs) === null || n === void 0 ? void 0 : n.d_value, this.value);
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
      return at({
        active: this.active
      });
    }
  },
  directives: {
    ripple: Jt
  }
};
function ie(t, n, e, o, c, a) {
  var b = Qt("ripple");
  return t.asChild ? V(t.$slots, "default", {
    key: 1,
    dataP: a.dataP,
    class: J(t.cx("root")),
    active: a.active,
    a11yAttrs: a.a11yAttrs,
    onClick: a.onClick
  }) : vt((r(), x(ut(t.as), C({
    key: 0,
    class: t.cx("root"),
    "data-p": a.dataP,
    onClick: a.onClick
  }, a.attrs), {
    default: B(function() {
      return [V(t.$slots, "default")];
    }),
    _: 3
  }, 16, ["class", "data-p", "onClick"])), [[b]]);
}
$n.render = ie;
var wn = {
  name: "ChevronLeftIcon",
  extends: Vt
};
function le(t) {
  return ce(t) || ue(t) || de(t) || se();
}
function se() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function de(t, n) {
  if (t) {
    if (typeof t == "string") return Mt(t, n);
    var e = {}.toString.call(t).slice(8, -1);
    return e === "Object" && t.constructor && (e = t.constructor.name), e === "Map" || e === "Set" ? Array.from(t) : e === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(e) ? Mt(t, n) : void 0;
  }
}
function ue(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function ce(t) {
  if (Array.isArray(t)) return Mt(t);
}
function Mt(t, n) {
  (n == null || n > t.length) && (n = t.length);
  for (var e = 0, o = Array(n); e < n; e++) o[e] = t[e];
  return o;
}
function pe(t, n, e, o, c, a) {
  return r(), d("svg", C({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), le(n[0] || (n[0] = [s("path", {
    d: "M9.61296 13C9.50997 13.0005 9.40792 12.9804 9.3128 12.9409C9.21767 12.9014 9.13139 12.8433 9.05902 12.7701L3.83313 7.54416C3.68634 7.39718 3.60388 7.19795 3.60388 6.99022C3.60388 6.78249 3.68634 6.58325 3.83313 6.43628L9.05902 1.21039C9.20762 1.07192 9.40416 0.996539 9.60724 1.00012C9.81032 1.00371 10.0041 1.08597 10.1477 1.22959C10.2913 1.37322 10.3736 1.56698 10.3772 1.77005C10.3808 1.97313 10.3054 2.16968 10.1669 2.31827L5.49496 6.99022L10.1669 11.6622C10.3137 11.8091 10.3962 12.0084 10.3962 12.2161C10.3962 12.4238 10.3137 12.6231 10.1669 12.7701C10.0945 12.8433 10.0083 12.9014 9.91313 12.9409C9.81801 12.9804 9.71596 13.0005 9.61296 13Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
wn.render = pe;
var xn = {
  name: "ChevronRightIcon",
  extends: Vt
};
function be(t) {
  return ge(t) || he(t) || fe(t) || ve();
}
function ve() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function fe(t, n) {
  if (t) {
    if (typeof t == "string") return Wt(t, n);
    var e = {}.toString.call(t).slice(8, -1);
    return e === "Object" && t.constructor && (e = t.constructor.name), e === "Map" || e === "Set" ? Array.from(t) : e === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(e) ? Wt(t, n) : void 0;
  }
}
function he(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function ge(t) {
  if (Array.isArray(t)) return Wt(t);
}
function Wt(t, n) {
  (n == null || n > t.length) && (n = t.length);
  for (var e = 0, o = Array(n); e < n; e++) o[e] = t[e];
  return o;
}
function me(t, n, e, o, c, a) {
  return r(), d("svg", C({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), be(n[0] || (n[0] = [s("path", {
    d: "M4.38708 13C4.28408 13.0005 4.18203 12.9804 4.08691 12.9409C3.99178 12.9014 3.9055 12.8433 3.83313 12.7701C3.68634 12.6231 3.60388 12.4238 3.60388 12.2161C3.60388 12.0084 3.68634 11.8091 3.83313 11.6622L8.50507 6.99022L3.83313 2.31827C3.69467 2.16968 3.61928 1.97313 3.62287 1.77005C3.62645 1.56698 3.70872 1.37322 3.85234 1.22959C3.99596 1.08597 4.18972 1.00371 4.3928 1.00012C4.59588 0.996539 4.79242 1.07192 4.94102 1.21039L10.1669 6.43628C10.3137 6.58325 10.3962 6.78249 10.3962 6.99022C10.3962 7.19795 10.3137 7.39718 10.1669 7.54416L4.94102 12.7701C4.86865 12.8433 4.78237 12.9014 4.68724 12.9409C4.59212 12.9804 4.49007 13.0005 4.38708 13Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
xn.render = me;
var ye = {
  root: "p-tablist",
  content: "p-tablist-content p-tablist-viewport",
  tabList: "p-tablist-tab-list",
  activeBar: "p-tablist-active-bar",
  prevButton: "p-tablist-prev-button p-tablist-nav-button",
  nextButton: "p-tablist-next-button p-tablist-nav-button"
}, ke = Z.extend({
  name: "tablist",
  classes: ye
}), $e = {
  name: "BaseTabList",
  extends: Q,
  props: {},
  style: ke,
  provide: function() {
    return {
      $pcTabList: this,
      $parentInstance: this
    };
  }
}, Cn = {
  name: "TabList",
  extends: $e,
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
      var n = this.$refs.content, e = this.getVisibleButtonWidths(), o = jt(n) - e, c = Math.abs(n.scrollLeft), a = o * 0.8, b = c - a, y = Math.max(b, 0);
      n.scrollLeft = sn(n) ? -1 * y : y;
    },
    onNextButtonClick: function() {
      var n = this.$refs.content, e = this.getVisibleButtonWidths(), o = jt(n) - e, c = Math.abs(n.scrollLeft), a = o * 0.8, b = c + a, y = n.scrollWidth - o, S = Math.min(b, y);
      n.scrollLeft = sn(n) ? -1 * S : S;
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
        var a = At(e, '[data-pc-name="tab"][data-p-active="true"]');
        this.$pcTabs.isVertical() ? (o.style.height = Hn(a) + "px", o.style.top = _t(a).top - _t(c).top + "px") : (o.style.width = Gn(a) + "px", o.style.left = _t(a).left - _t(c).left + "px");
      }
    },
    updateButtonState: function() {
      var n = this.$refs, e = n.list, o = n.content, c = o.scrollTop, a = o.scrollWidth, b = o.scrollHeight, y = o.offsetWidth, S = o.offsetHeight, P = Math.abs(o.scrollLeft), h = [jt(o), Wn(o)], l = h[0], N = h[1];
      this.$pcTabs.isVertical() ? (this.isPrevButtonEnabled = c !== 0, this.isNextButtonEnabled = e.offsetHeight >= S && parseInt(c) !== b - N) : (this.isPrevButtonEnabled = P !== 0, this.isNextButtonEnabled = e.offsetWidth >= y && parseInt(P) !== a - l);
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
      return at({
        scrollable: this.$pcTabs.scrollable
      });
    }
  },
  components: {
    ChevronLeftIcon: wn,
    ChevronRightIcon: xn
  },
  directives: {
    ripple: Jt
  }
}, we = ["data-p"], xe = ["aria-label", "tabindex"], Ce = ["data-p"], Se = ["aria-orientation"], Be = ["aria-label", "tabindex"];
function Pe(t, n, e, o, c, a) {
  var b = Qt("ripple");
  return r(), d("div", C({
    ref: "list",
    class: t.cx("root"),
    "data-p": a.dataP
  }, t.ptmi("root")), [a.showNavigators && c.isPrevButtonEnabled ? vt((r(), d("button", C({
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
  }), [(r(), x(ut(a.templates.previcon || "ChevronLeftIcon"), C({
    "aria-hidden": "true"
  }, t.ptm("prevIcon")), null, 16))], 16, xe)), [[b]]) : m("", !0), s("div", C({
    ref: "content",
    class: t.cx("content"),
    onScroll: n[1] || (n[1] = function() {
      return a.onScroll && a.onScroll.apply(a, arguments);
    }),
    "data-p": a.dataP
  }, t.ptm("content")), [s("div", C({
    ref: "tabs",
    class: t.cx("tabList"),
    role: "tablist",
    "aria-orientation": a.$pcTabs.orientation || "horizontal"
  }, t.ptm("tabList")), [V(t.$slots, "default"), s("span", C({
    ref: "inkbar",
    class: t.cx("activeBar"),
    role: "presentation",
    "aria-hidden": "true"
  }, t.ptm("activeBar")), null, 16)], 16, Se)], 16, Ce), a.showNavigators && c.isNextButtonEnabled ? vt((r(), d("button", C({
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
  }), [(r(), x(ut(a.templates.nexticon || "ChevronRightIcon"), C({
    "aria-hidden": "true"
  }, t.ptm("nextIcon")), null, 16))], 16, Be)), [[b]]) : m("", !0)], 16, we);
}
Cn.render = Pe;
var _e = `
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
`, Te = {
  root: function(n) {
    var e = n.props;
    return ["p-tabs p-component", {
      "p-tabs-scrollable": e.scrollable
    }];
  }
}, Ie = Z.extend({
  name: "tabs",
  style: _e,
  classes: Te
}), Ae = {
  name: "BaseTabs",
  extends: Q,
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
  style: Ie,
  provide: function() {
    return {
      $pcTabs: this,
      $parentInstance: this
    };
  }
}, Sn = {
  name: "Tabs",
  extends: Ae,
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
function ze(t, n, e, o, c, a) {
  return r(), d("div", C({
    class: t.cx("root")
  }, t.ptmi("root")), [V(t.$slots, "default")], 16);
}
Sn.render = ze;
const Le = {
  key: 0,
  class: "kx-system-tab-count"
}, Ne = /* @__PURE__ */ U({
  __name: "SystemTabs",
  props: {
    value: {},
    label: {},
    items: {}
  },
  emits: ["update:value"],
  setup(t) {
    return (n, e) => (r(), x(i(Sn), {
      class: "kx-system-tabs",
      "data-kx-separator": "surface",
      value: t.value,
      "onUpdate:value": e[0] || (e[0] = (o) => n.$emit("update:value", String(o)))
    }, {
      default: B(() => [
        k(i(Cn), {
          pt: { tabList: { "aria-label": t.label } }
        }, {
          default: B(() => [
            (r(!0), d(et, null, ot(t.items, (o) => (r(), x(i($n), C({
              key: o.value,
              value: o.value
            }, { ref_for: !0 }, o.controls ? { "aria-controls": o.controls } : {}), {
              default: B(() => [
                I(w(o.label), 1),
                o.count !== void 0 ? (r(), d("b", Le, w(o.count), 1)) : m("", !0)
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
}), Fe = { class: "kx-shell" }, Oe = { class: "kx-rail" }, Ve = { class: "kx-main kx-system-pane" }, Re = /* @__PURE__ */ U({
  __name: "Shell",
  setup(t) {
    return (n, e) => (r(), d("div", Fe, [
      s("aside", Oe, [
        V(n.$slots, "rail")
      ]),
      s("main", Ve, [
        V(n.$slots, "default")
      ])
    ]));
  }
}), Ee = { class: "kx-railhead" }, je = { class: "kx-railhead-title" }, De = { key: 0 }, Ke = { class: "kx-railhead-acts" }, Ue = /* @__PURE__ */ U({
  __name: "RailHeader",
  props: {
    title: {},
    count: {}
  },
  setup(t) {
    return (n, e) => (r(), d("div", Ee, [
      s("span", je, [
        I(w(t.title), 1),
        t.count !== void 0 ? (r(), d("b", De, w(t.count), 1)) : m("", !0)
      ]),
      s("div", Ke, [
        V(n.$slots, "actions")
      ])
    ]));
  }
});
var Yt = {
  name: "SpinnerIcon",
  extends: Vt
};
function Me(t) {
  return qe(t) || Ge(t) || He(t) || We();
}
function We() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function He(t, n) {
  if (t) {
    if (typeof t == "string") return Ht(t, n);
    var e = {}.toString.call(t).slice(8, -1);
    return e === "Object" && t.constructor && (e = t.constructor.name), e === "Map" || e === "Set" ? Array.from(t) : e === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(e) ? Ht(t, n) : void 0;
  }
}
function Ge(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function qe(t) {
  if (Array.isArray(t)) return Ht(t);
}
function Ht(t, n) {
  (n == null || n > t.length) && (n = t.length);
  for (var e = 0, o = Array(n); e < n; e++) o[e] = t[e];
  return o;
}
function Ze(t, n, e, o, c, a) {
  return r(), d("svg", C({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), Me(n[0] || (n[0] = [s("path", {
    d: "M6.99701 14C5.85441 13.999 4.72939 13.7186 3.72012 13.1832C2.71084 12.6478 1.84795 11.8737 1.20673 10.9284C0.565504 9.98305 0.165424 8.89526 0.041387 7.75989C-0.0826496 6.62453 0.073125 5.47607 0.495122 4.4147C0.917119 3.35333 1.59252 2.4113 2.46241 1.67077C3.33229 0.930247 4.37024 0.413729 5.4857 0.166275C6.60117 -0.0811796 7.76026 -0.0520535 8.86188 0.251112C9.9635 0.554278 10.9742 1.12227 11.8057 1.90555C11.915 2.01493 11.9764 2.16319 11.9764 2.31778C11.9764 2.47236 11.915 2.62062 11.8057 2.73C11.7521 2.78503 11.688 2.82877 11.6171 2.85864C11.5463 2.8885 11.4702 2.90389 11.3933 2.90389C11.3165 2.90389 11.2404 2.8885 11.1695 2.85864C11.0987 2.82877 11.0346 2.78503 10.9809 2.73C9.9998 1.81273 8.73246 1.26138 7.39226 1.16876C6.05206 1.07615 4.72086 1.44794 3.62279 2.22152C2.52471 2.99511 1.72683 4.12325 1.36345 5.41602C1.00008 6.70879 1.09342 8.08723 1.62775 9.31926C2.16209 10.5513 3.10478 11.5617 4.29713 12.1803C5.48947 12.7989 6.85865 12.988 8.17414 12.7157C9.48963 12.4435 10.6711 11.7264 11.5196 10.6854C12.3681 9.64432 12.8319 8.34282 12.8328 7C12.8328 6.84529 12.8943 6.69692 13.0038 6.58752C13.1132 6.47812 13.2616 6.41667 13.4164 6.41667C13.5712 6.41667 13.7196 6.47812 13.8291 6.58752C13.9385 6.69692 14 6.84529 14 7C14 8.85651 13.2622 10.637 11.9489 11.9497C10.6356 13.2625 8.85432 14 6.99701 14Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Yt.render = Ze;
var Je = `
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
`, Qe = {
  root: function(n) {
    var e = n.props, o = n.instance;
    return ["p-badge p-component", {
      "p-badge-circle": Ut(e.value) && String(e.value).length === 1,
      "p-badge-dot": mn(e.value) && !o.$slots.default,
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
}, Ye = Z.extend({
  name: "badge",
  style: Je,
  classes: Qe
}), Xe = {
  name: "BaseBadge",
  extends: Q,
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
  style: Ye,
  provide: function() {
    return {
      $pcBadge: this,
      $parentInstance: this
    };
  }
};
function kt(t) {
  "@babel/helpers - typeof";
  return kt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(n) {
    return typeof n;
  } : function(n) {
    return n && typeof Symbol == "function" && n.constructor === Symbol && n !== Symbol.prototype ? "symbol" : typeof n;
  }, kt(t);
}
function pn(t, n, e) {
  return (n = to(n)) in t ? Object.defineProperty(t, n, { value: e, enumerable: !0, configurable: !0, writable: !0 }) : t[n] = e, t;
}
function to(t) {
  var n = no(t, "string");
  return kt(n) == "symbol" ? n : n + "";
}
function no(t, n) {
  if (kt(t) != "object" || !t) return t;
  var e = t[Symbol.toPrimitive];
  if (e !== void 0) {
    var o = e.call(t, n);
    if (kt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (n === "string" ? String : Number)(t);
}
var Bn = {
  name: "Badge",
  extends: Xe,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return at(pn(pn({
        circle: this.value != null && String(this.value).length === 1,
        empty: this.value == null && !this.$slots.default
      }, this.severity, this.severity), this.size, this.size));
    }
  }
}, eo = ["data-p"];
function oo(t, n, e, o, c, a) {
  return r(), d("span", C({
    class: t.cx("root"),
    "data-p": a.dataP
  }, t.ptmi("root")), [V(t.$slots, "default", {}, function() {
    return [I(w(t.value), 1)];
  })], 16, eo);
}
Bn.render = oo;
var ao = `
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
function $t(t) {
  "@babel/helpers - typeof";
  return $t = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(n) {
    return typeof n;
  } : function(n) {
    return n && typeof Symbol == "function" && n.constructor === Symbol && n !== Symbol.prototype ? "symbol" : typeof n;
  }, $t(t);
}
function tt(t, n, e) {
  return (n = ro(n)) in t ? Object.defineProperty(t, n, { value: e, enumerable: !0, configurable: !0, writable: !0 }) : t[n] = e, t;
}
function ro(t) {
  var n = io(t, "string");
  return $t(n) == "symbol" ? n : n + "";
}
function io(t, n) {
  if ($t(t) != "object" || !t) return t;
  var e = t[Symbol.toPrimitive];
  if (e !== void 0) {
    var o = e.call(t, n);
    if ($t(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (n === "string" ? String : Number)(t);
}
var lo = {
  root: function(n) {
    var e = n.instance, o = n.props;
    return ["p-button p-component", tt(tt(tt(tt(tt(tt(tt(tt(tt({
      "p-button-icon-only": e.hasIcon && !o.label && !o.badge,
      "p-button-vertical": (o.iconPos === "top" || o.iconPos === "bottom") && o.label,
      "p-button-loading": o.loading,
      "p-button-link": o.link || o.variant === "link"
    }, "p-button-".concat(o.severity), o.severity), "p-button-raised", o.raised), "p-button-rounded", o.rounded), "p-button-text", o.text || o.variant === "text"), "p-button-outlined", o.outlined || o.variant === "outlined"), "p-button-sm", o.size === "small"), "p-button-lg", o.size === "large"), "p-button-plain", o.plain), "p-button-fluid", e.hasFluid)];
  },
  loadingIcon: "p-button-loading-icon",
  icon: function(n) {
    var e = n.props;
    return ["p-button-icon", tt({}, "p-button-icon-".concat(e.iconPos), e.label)];
  },
  label: "p-button-label"
}, so = Z.extend({
  name: "button",
  style: ao,
  classes: lo
}), uo = {
  name: "BaseButton",
  extends: Q,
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
  style: so,
  provide: function() {
    return {
      $pcButton: this,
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
function H(t, n, e) {
  return (n = co(n)) in t ? Object.defineProperty(t, n, { value: e, enumerable: !0, configurable: !0, writable: !0 }) : t[n] = e, t;
}
function co(t) {
  var n = po(t, "string");
  return wt(n) == "symbol" ? n : n + "";
}
function po(t, n) {
  if (wt(t) != "object" || !t) return t;
  var e = t[Symbol.toPrimitive];
  if (e !== void 0) {
    var o = e.call(t, n);
    if (wt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (n === "string" ? String : Number)(t);
}
var Bt = {
  name: "Button",
  extends: uo,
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
      return mn(this.fluid) ? !!this.$pcFluid : this.fluid;
    },
    dataP: function() {
      return at(H(H(H(H(H(H(H(H(H(H({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge), "loading", this.loading), "fluid", this.hasFluid), "rounded", this.rounded), "raised", this.raised), "outlined", this.outlined || this.variant === "outlined"), "text", this.text || this.variant === "text"), "link", this.link || this.variant === "link"), "vertical", (this.iconPos === "top" || this.iconPos === "bottom") && this.label));
    },
    dataIconP: function() {
      return at(H(H({}, this.iconPos, this.iconPos), this.size, this.size));
    },
    dataLabelP: function() {
      return at(H(H({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge));
    }
  },
  components: {
    SpinnerIcon: Yt,
    Badge: Bn
  },
  directives: {
    ripple: Jt
  }
}, bo = ["data-p"], vo = ["data-p"];
function fo(t, n, e, o, c, a) {
  var b = dn("SpinnerIcon"), y = dn("Badge"), S = Qt("ripple");
  return t.asChild ? V(t.$slots, "default", {
    key: 1,
    class: J(t.cx("root")),
    a11yAttrs: a.a11yAttrs
  }) : vt((r(), x(ut(t.as), C({
    key: 0,
    class: t.cx("root"),
    "data-p": a.dataP
  }, a.attrs), {
    default: B(function() {
      return [V(t.$slots, "default", {}, function() {
        return [t.loading ? V(t.$slots, "loadingicon", C({
          key: 0,
          class: [t.cx("loadingIcon"), t.cx("icon")]
        }, t.ptm("loadingIcon")), function() {
          return [t.loadingIcon ? (r(), d("span", C({
            key: 0,
            class: [t.cx("loadingIcon"), t.cx("icon"), t.loadingIcon]
          }, t.ptm("loadingIcon")), null, 16)) : (r(), x(b, C({
            key: 1,
            class: [t.cx("loadingIcon"), t.cx("icon")],
            spin: ""
          }, t.ptm("loadingIcon")), null, 16, ["class"]))];
        }) : V(t.$slots, "icon", C({
          key: 1,
          class: [t.cx("icon")]
        }, t.ptm("icon")), function() {
          return [t.icon ? (r(), d("span", C({
            key: 0,
            class: [t.cx("icon"), t.icon, t.iconClass],
            "data-p": a.dataIconP
          }, t.ptm("icon")), null, 16, bo)) : m("", !0)];
        }), t.label ? (r(), d("span", C({
          key: 2,
          class: t.cx("label")
        }, t.ptm("label"), {
          "data-p": a.dataLabelP
        }), w(t.label), 17, vo)) : m("", !0), t.badge ? (r(), x(y, {
          key: 3,
          value: t.badge,
          class: J(t.badgeClass),
          severity: t.badgeSeverity,
          unstyled: t.unstyled,
          pt: t.ptm("pcBadge")
        }, null, 8, ["value", "class", "severity", "unstyled", "pt"])) : m("", !0)];
      })];
    }),
    _: 3
  }, 16, ["class", "data-p"])), [[S]]);
}
Bt.render = fo;
const Lt = /* @__PURE__ */ U({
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
    const e = t, o = n, c = Jn(), a = L(
      () => Object.prototype.hasOwnProperty.call(c?.vnode.props ?? {}, "active")
    ), b = L(
      () => e.variant === "danger" ? "danger" : e.variant === "bordered" ? "secondary" : void 0
    ), y = L(
      () => e.size === "sm" ? "small" : e.size === "lg" ? "large" : void 0
    );
    return (S, P) => (r(), x(i(Bt), {
      type: "button",
      severity: b.value,
      text: t.variant !== "bordered" && !t.active,
      outlined: t.variant === "bordered",
      size: y.value,
      loading: t.spin,
      disabled: t.disabled || t.spin,
      pt: {
        root: {
          "aria-label": t.label,
          "aria-pressed": a.value ? String(t.active) : void 0,
          title: t.label
        }
      },
      onClick: P[0] || (P[0] = (h) => o("click"))
    }, {
      icon: B(() => [
        k(i(R), {
          icon: t.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ]),
      _: 1
    }, 8, ["severity", "text", "outlined", "size", "loading", "disabled", "pt"]));
  }
}), G = /* @__PURE__ */ U({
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
    const e = t, o = n, c = L(
      () => e.variant === "danger" ? "danger" : e.variant === "primary" ? void 0 : "secondary"
    );
    return (a, b) => (r(), x(i(Bt), {
      type: t.type,
      severity: c.value,
      outlined: t.variant === "ghost",
      loading: t.loading,
      disabled: t.disabled || t.loading,
      size: t.small ? "small" : void 0,
      onClick: b[0] || (b[0] = (y) => o("click"))
    }, {
      default: B(() => [
        t.loading ? (r(), x(i(Yt), {
          key: 0,
          class: "p-button-loading-icon p-button-icon",
          spin: ""
        })) : m("", !0),
        t.icon && !t.loading ? (r(), x(i(R), {
          key: 1,
          icon: t.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])) : m("", !0),
        V(a.$slots, "default")
      ]),
      _: 3
    }, 8, ["type", "severity", "outlined", "loading", "disabled", "size"]));
  }
});
var ho = {
  name: "BaseEditableHolder",
  extends: Q,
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
}, Pn = {
  name: "BaseInput",
  extends: ho,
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
}, go = `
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
`, mo = {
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
}, yo = Z.extend({
  name: "inputtext",
  style: go,
  classes: mo
}), ko = {
  name: "BaseInputText",
  extends: Pn,
  style: yo,
  provide: function() {
    return {
      $pcInputText: this,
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
function $o(t, n, e) {
  return (n = wo(n)) in t ? Object.defineProperty(t, n, { value: e, enumerable: !0, configurable: !0, writable: !0 }) : t[n] = e, t;
}
function wo(t) {
  var n = xo(t, "string");
  return xt(n) == "symbol" ? n : n + "";
}
function xo(t, n) {
  if (xt(t) != "object" || !t) return t;
  var e = t[Symbol.toPrimitive];
  if (e !== void 0) {
    var o = e.call(t, n);
    if (xt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (n === "string" ? String : Number)(t);
}
var Xt = {
  name: "InputText",
  extends: ko,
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
      return at($o({
        invalid: this.$invalid,
        fluid: this.$fluid,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    }
  }
}, Co = ["value", "name", "disabled", "aria-invalid", "data-p"];
function So(t, n, e, o, c, a) {
  return r(), d("input", C({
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
  }, a.attrs), null, 16, Co);
}
Xt.render = So;
var Bo = `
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
}, _o = Z.extend({
  name: "iconfield",
  style: Bo,
  classes: Po
}), To = {
  name: "BaseIconField",
  extends: Q,
  style: _o,
  provide: function() {
    return {
      $pcIconField: this,
      $parentInstance: this
    };
  }
}, _n = {
  name: "IconField",
  extends: To,
  inheritAttrs: !1
};
function Io(t, n, e, o, c, a) {
  return r(), d("div", C({
    class: t.cx("root")
  }, t.ptmi("root")), [V(t.$slots, "default")], 16);
}
_n.render = Io;
var Ao = {
  root: "p-inputicon"
}, zo = Z.extend({
  name: "inputicon",
  classes: Ao
}), Lo = {
  name: "BaseInputIcon",
  extends: Q,
  style: zo,
  props: {
    class: null
  },
  provide: function() {
    return {
      $pcInputIcon: this,
      $parentInstance: this
    };
  }
}, Tn = {
  name: "InputIcon",
  extends: Lo,
  inheritAttrs: !1,
  computed: {
    containerClass: function() {
      return [this.cx("root"), this.class];
    }
  }
};
function No(t, n, e, o, c, a) {
  return r(), d("span", C({
    class: a.containerClass
  }, t.ptmi("root"), {
    "aria-hidden": "true"
  }), [V(t.$slots, "default")], 16);
}
Tn.render = No;
const bn = /* @__PURE__ */ U({
  __name: "SearchField",
  props: {
    modelValue: {},
    placeholder: {}
  },
  emits: ["update:modelValue"],
  setup(t, { emit: n }) {
    const e = n;
    return (o, c) => (r(), x(i(_n), { class: "km-search" }, {
      default: B(() => [
        k(i(Tn), null, {
          default: B(() => [
            k(i(R), {
              icon: "tabler:search",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }),
        k(i(Xt), {
          class: "km-search-input",
          "aria-label": t.placeholder || "Search",
          "model-value": t.modelValue,
          placeholder: t.placeholder || "Search",
          "onUpdate:modelValue": c[0] || (c[0] = (a) => e("update:modelValue", a ?? ""))
        }, null, 8, ["aria-label", "model-value", "placeholder"]),
        t.modelValue ? (r(), x(i(Bt), {
          key: 0,
          text: "",
          severity: "secondary",
          class: "km-search-clear",
          "aria-label": "Clear search",
          onClick: c[1] || (c[1] = (a) => e("update:modelValue", ""))
        }, {
          icon: B(() => [
            k(i(R), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        })) : m("", !0)
      ]),
      _: 1
    }));
  }
}), Fo = { class: "km-field" }, Oo = { class: "km-field-label" }, Vo = {
  key: 0,
  class: "km-field-help"
}, Nt = /* @__PURE__ */ U({
  __name: "FormField",
  props: {
    label: {},
    help: {}
  },
  setup(t) {
    return (n, e) => (r(), d("label", Fo, [
      s("span", Oo, w(t.label), 1),
      V(n.$slots, "default"),
      t.help ? (r(), d("small", Vo, w(t.help), 1)) : m("", !0)
    ]));
  }
}), vn = /* @__PURE__ */ U({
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
    return (o, c) => (r(), x(i(Xt), {
      class: J(["km-input", t.mono && "mono"]),
      type: t.type,
      "model-value": String(t.modelValue),
      placeholder: t.placeholder,
      readonly: t.readonly,
      disabled: t.disabled,
      autocomplete: t.autocomplete,
      min: t.min,
      max: t.max,
      step: t.step,
      "onUpdate:modelValue": c[0] || (c[0] = (a) => e("update:modelValue", a ?? ""))
    }, null, 8, ["class", "type", "model-value", "placeholder", "readonly", "disabled", "autocomplete", "min", "max", "step"]));
  }
});
var Ro = `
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
`, Eo = {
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
}, jo = Z.extend({
  name: "tag",
  style: Ro,
  classes: Eo
}), Do = {
  name: "BaseTag",
  extends: Q,
  props: {
    value: null,
    severity: null,
    rounded: Boolean,
    icon: String
  },
  style: jo,
  provide: function() {
    return {
      $pcTag: this,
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
function Ko(t, n, e) {
  return (n = Uo(n)) in t ? Object.defineProperty(t, n, { value: e, enumerable: !0, configurable: !0, writable: !0 }) : t[n] = e, t;
}
function Uo(t) {
  var n = Mo(t, "string");
  return Ct(n) == "symbol" ? n : n + "";
}
function Mo(t, n) {
  if (Ct(t) != "object" || !t) return t;
  var e = t[Symbol.toPrimitive];
  if (e !== void 0) {
    var o = e.call(t, n);
    if (Ct(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (n === "string" ? String : Number)(t);
}
var In = {
  name: "Tag",
  extends: Do,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return at(Ko({
        rounded: this.rounded
      }, this.severity, this.severity));
    }
  }
}, Wo = ["data-p"];
function Ho(t, n, e, o, c, a) {
  return r(), d("span", C({
    class: t.cx("root"),
    "data-p": a.dataP
  }, t.ptmi("root")), [t.$slots.icon ? (r(), x(ut(t.$slots.icon), C({
    key: 0,
    class: t.cx("icon")
  }, t.ptm("icon")), null, 16, ["class"])) : t.icon ? (r(), d("span", C({
    key: 1,
    class: [t.cx("icon"), t.icon]
  }, t.ptm("icon")), null, 16)) : m("", !0), t.value != null || t.$slots.default ? V(t.$slots, "default", {
    key: 2
  }, function() {
    return [s("span", C({
      class: t.cx("label")
    }, t.ptm("label")), w(t.value), 17)];
  }) : m("", !0)], 16, Wo);
}
In.render = Ho;
const Go = {
  key: 0,
  class: "km-pill-dot",
  "aria-hidden": "true"
}, Ft = /* @__PURE__ */ U({
  __name: "Pill",
  props: {
    severity: { default: "secondary" },
    dot: { type: Boolean },
    icon: {}
  },
  setup(t) {
    return (n, e) => (r(), x(i(In), {
      severity: t.severity || void 0,
      class: "km-pill kx-tag-sm"
    }, {
      default: B(() => [
        t.dot ? (r(), d("span", Go)) : t.icon ? (r(), x(i(R), {
          key: 1,
          icon: t.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])) : m("", !0),
        V(n.$slots, "default")
      ]),
      _: 3
    }, 8, ["severity"]));
  }
}), qo = { class: "km-notice-text" }, Ot = /* @__PURE__ */ U({
  __name: "Notice",
  props: {
    severity: { default: "info" }
  },
  emits: ["dismiss"],
  setup(t, { emit: n }) {
    const e = n, o = (c) => c === "danger" ? "tabler:alert-triangle" : c === "success" ? "tabler:circle-check" : "tabler:info-circle";
    return (c, a) => (r(), d("div", {
      class: J(["km-notice", `is-${t.severity}`]),
      role: "status"
    }, [
      k(i(R), {
        icon: o(t.severity),
        "aria-hidden": "true"
      }, null, 8, ["icon"]),
      s("span", qo, [
        V(c.$slots, "default")
      ]),
      s("button", {
        class: "km-notice-x",
        "aria-label": "Dismiss",
        onClick: a[0] || (a[0] = (b) => e("dismiss"))
      }, [
        k(i(R), {
          icon: "tabler:x",
          "aria-hidden": "true"
        })
      ])
    ], 2));
  }
});
var Zo = `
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
`, Jo = {
  root: "p-progressspinner",
  spin: "p-progressspinner-spin",
  circle: "p-progressspinner-circle"
}, Qo = Z.extend({
  name: "progressspinner",
  style: Zo,
  classes: Jo
}), Yo = {
  name: "BaseProgressSpinner",
  extends: Q,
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
  style: Qo,
  provide: function() {
    return {
      $pcProgressSpinner: this,
      $parentInstance: this
    };
  }
}, An = {
  name: "ProgressSpinner",
  extends: Yo,
  inheritAttrs: !1,
  computed: {
    svgStyle: function() {
      return {
        "animation-duration": this.animationDuration
      };
    }
  }
}, Xo = ["fill", "stroke-width"];
function ta(t, n, e, o, c, a) {
  return r(), d("div", C({
    class: t.cx("root"),
    role: "progressbar"
  }, t.ptmi("root")), [(r(), d("svg", C({
    class: t.cx("spin"),
    viewBox: "25 25 50 50",
    style: a.svgStyle
  }, t.ptm("spin")), [s("circle", C({
    class: t.cx("circle"),
    cx: "50",
    cy: "50",
    r: "20",
    fill: t.fill,
    "stroke-width": t.strokeWidth,
    strokeMiterlimit: "10"
  }, t.ptm("circle")), null, 16, Xo)], 16))], 16);
}
An.render = ta;
const na = { class: "km-loading" }, ea = { key: 0 }, Gt = /* @__PURE__ */ U({
  __name: "Spinner",
  props: {
    label: {}
  },
  setup(t) {
    return (n, e) => (r(), d("div", na, [
      k(i(An), {
        style: { width: "22px", height: "22px", margin: "0" },
        "aria-label": t.label || "Loading"
      }, null, 8, ["aria-label"]),
      t.label ? (r(), d("span", ea, w(t.label), 1)) : m("", !0)
    ]));
  }
}), oa = { class: "kx-empty" }, aa = { class: "kx-empty-ico" }, ra = { class: "kx-empty-title" }, ia = {
  key: 0,
  class: "kx-empty-sub"
}, zn = /* @__PURE__ */ U({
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
    return (n, e) => (r(), d("div", oa, [
      s("div", aa, [
        k(i(R), {
          icon: t.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ]),
      s("div", ra, w(t.title), 1),
      t.hint || n.$slots.hint ? (r(), d("p", ia, [
        V(n.$slots, "hint", {}, () => [
          I(w(t.hint), 1)
        ])
      ])) : m("", !0),
      t.cta ? (r(), x(i(Bt), {
        key: 1,
        label: t.cta,
        onClick: e[0] || (e[0] = (o) => n.$emit("cta"))
      }, Qn({ _: 2 }, [
        t.ctaIcon ? {
          name: "icon",
          fn: B(({ class: o }) => [
            k(i(R), {
              icon: t.ctaIcon,
              class: J(o),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : m("", !0)
    ]));
  }
});
var Ln = {
  name: "TimesCircleIcon",
  extends: Vt
};
function la(t) {
  return ca(t) || ua(t) || da(t) || sa();
}
function sa() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function da(t, n) {
  if (t) {
    if (typeof t == "string") return qt(t, n);
    var e = {}.toString.call(t).slice(8, -1);
    return e === "Object" && t.constructor && (e = t.constructor.name), e === "Map" || e === "Set" ? Array.from(t) : e === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(e) ? qt(t, n) : void 0;
  }
}
function ua(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function ca(t) {
  if (Array.isArray(t)) return qt(t);
}
function qt(t, n) {
  (n == null || n > t.length) && (n = t.length);
  for (var e = 0, o = Array(n); e < n; e++) o[e] = t[e];
  return o;
}
function pa(t, n, e, o, c, a) {
  return r(), d("svg", C({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), la(n[0] || (n[0] = [s("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M7 14C5.61553 14 4.26215 13.5895 3.11101 12.8203C1.95987 12.0511 1.06266 10.9579 0.532846 9.67879C0.00303296 8.3997 -0.13559 6.99224 0.134506 5.63437C0.404603 4.2765 1.07129 3.02922 2.05026 2.05026C3.02922 1.07129 4.2765 0.404603 5.63437 0.134506C6.99224 -0.13559 8.3997 0.00303296 9.67879 0.532846C10.9579 1.06266 12.0511 1.95987 12.8203 3.11101C13.5895 4.26215 14 5.61553 14 7C14 8.85652 13.2625 10.637 11.9497 11.9497C10.637 13.2625 8.85652 14 7 14ZM7 1.16667C5.84628 1.16667 4.71846 1.50879 3.75918 2.14976C2.79989 2.79074 2.05222 3.70178 1.61071 4.76768C1.16919 5.83358 1.05367 7.00647 1.27876 8.13803C1.50384 9.26958 2.05941 10.309 2.87521 11.1248C3.69102 11.9406 4.73042 12.4962 5.86198 12.7212C6.99353 12.9463 8.16642 12.8308 9.23232 12.3893C10.2982 11.9478 11.2093 11.2001 11.8502 10.2408C12.4912 9.28154 12.8333 8.15373 12.8333 7C12.8333 5.45291 12.2188 3.96918 11.1248 2.87521C10.0308 1.78125 8.5471 1.16667 7 1.16667ZM4.66662 9.91668C4.58998 9.91704 4.51404 9.90209 4.44325 9.87271C4.37246 9.84333 4.30826 9.8001 4.2544 9.74557C4.14516 9.6362 4.0838 9.48793 4.0838 9.33335C4.0838 9.17876 4.14516 9.0305 4.2544 8.92113L6.17553 7L4.25443 5.07891C4.15139 4.96832 4.09529 4.82207 4.09796 4.67094C4.10063 4.51982 4.16185 4.37563 4.26872 4.26876C4.3756 4.16188 4.51979 4.10066 4.67091 4.09799C4.82204 4.09532 4.96829 4.15142 5.07887 4.25446L6.99997 6.17556L8.92106 4.25446C9.03164 4.15142 9.1779 4.09532 9.32903 4.09799C9.48015 4.10066 9.62434 4.16188 9.73121 4.26876C9.83809 4.37563 9.89931 4.51982 9.90198 4.67094C9.90464 4.82207 9.84855 4.96832 9.74551 5.07891L7.82441 7L9.74554 8.92113C9.85478 9.0305 9.91614 9.17876 9.91614 9.33335C9.91614 9.48793 9.85478 9.6362 9.74554 9.74557C9.69168 9.8001 9.62748 9.84333 9.55669 9.87271C9.4859 9.90209 9.40996 9.91704 9.33332 9.91668C9.25668 9.91704 9.18073 9.90209 9.10995 9.87271C9.03916 9.84333 8.97495 9.8001 8.9211 9.74557L6.99997 7.82444L5.07884 9.74557C5.02499 9.8001 4.96078 9.84333 4.88999 9.87271C4.81921 9.90209 4.74326 9.91704 4.66662 9.91668Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Ln.render = pa;
var ba = `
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
`, va = {
  root: "p-chip p-component",
  image: "p-chip-image",
  icon: "p-chip-icon",
  label: "p-chip-label",
  removeIcon: "p-chip-remove-icon"
}, fa = Z.extend({
  name: "chip",
  style: ba,
  classes: va
}), ha = {
  name: "BaseChip",
  extends: Q,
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
  style: fa,
  provide: function() {
    return {
      $pcChip: this,
      $parentInstance: this
    };
  }
}, Nn = {
  name: "Chip",
  extends: ha,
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
      return at({
        removable: this.removable
      });
    }
  },
  components: {
    TimesCircleIcon: Ln
  }
}, ga = ["aria-label", "data-p"], ma = ["src"];
function ya(t, n, e, o, c, a) {
  return c.visible ? (r(), d("div", C({
    key: 0,
    class: t.cx("root"),
    "aria-label": t.label
  }, t.ptmi("root"), {
    "data-p": a.dataP
  }), [V(t.$slots, "default", {}, function() {
    return [t.image ? (r(), d("img", C({
      key: 0,
      src: t.image
    }, t.ptm("image"), {
      class: t.cx("image")
    }), null, 16, ma)) : t.$slots.icon ? (r(), x(ut(t.$slots.icon), C({
      key: 1,
      class: t.cx("icon")
    }, t.ptm("icon")), null, 16, ["class"])) : t.icon ? (r(), d("span", C({
      key: 2,
      class: [t.cx("icon"), t.icon]
    }, t.ptm("icon")), null, 16)) : m("", !0), t.label !== null ? (r(), d("div", C({
      key: 3,
      class: t.cx("label")
    }, t.ptm("label")), w(t.label), 17)) : m("", !0)];
  }), t.removable ? V(t.$slots, "removeicon", {
    key: 0,
    removeCallback: a.close,
    keydownCallback: a.onKeydown
  }, function() {
    return [(r(), x(ut(t.removeIcon ? "span" : "TimesCircleIcon"), C({
      class: [t.cx("removeIcon"), t.removeIcon],
      onClick: a.close,
      onKeydown: a.onKeydown
    }, t.ptm("removeIcon")), null, 16, ["class", "onClick", "onKeydown"]))];
  }) : m("", !0)], 16, ga)) : m("", !0);
}
Nn.render = ya;
var ka = `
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
`, $a = {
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
}, wa = Z.extend({
  name: "radiobutton",
  style: ka,
  classes: $a
}), xa = {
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
  style: wa,
  provide: function() {
    return {
      $pcRadioButton: this,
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
function Ca(t, n, e) {
  return (n = Sa(n)) in t ? Object.defineProperty(t, n, { value: e, enumerable: !0, configurable: !0, writable: !0 }) : t[n] = e, t;
}
function Sa(t) {
  var n = Ba(t, "string");
  return St(n) == "symbol" ? n : n + "";
}
function Ba(t, n) {
  if (St(t) != "object" || !t) return t;
  var e = t[Symbol.toPrimitive];
  if (e !== void 0) {
    var o = e.call(t, n);
    if (St(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (n === "string" ? String : Number)(t);
}
var Zt = {
  name: "RadioButton",
  extends: xa,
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
      return n != null && (this.binary ? !!n : gn(n, this.value));
    },
    dataP: function() {
      return at(Ca({
        invalid: this.$invalid,
        checked: this.checked,
        disabled: this.disabled,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    }
  }
}, Pa = ["data-p-checked", "data-p-disabled", "data-p"], _a = ["id", "value", "name", "checked", "tabindex", "disabled", "readonly", "aria-labelledby", "aria-label", "aria-invalid"], Ta = ["data-p"], Ia = ["data-p"];
function Aa(t, n, e, o, c, a) {
  return r(), d("div", C({
    class: t.cx("root")
  }, a.getPTOptions("root"), {
    "data-p-checked": a.checked,
    "data-p-disabled": t.disabled,
    "data-p": a.dataP
  }), [s("input", C({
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
  }, a.getPTOptions("input")), null, 16, _a), s("div", C({
    class: t.cx("box")
  }, a.getPTOptions("box"), {
    "data-p": a.dataP
  }), [s("div", C({
    class: t.cx("icon")
  }, a.getPTOptions("icon"), {
    "data-p": a.dataP
  }), null, 16, Ia)], 16, Ta)], 16, Pa);
}
Zt.render = Aa;
const za = { class: "kx-wcmount" }, La = {
  key: 0,
  class: "kx-wcmount-fail",
  role: "alert"
}, Dt = /* @__PURE__ */ U({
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
    const e = t, o = n, c = _(null), a = _(!1);
    let b = null, y = 0;
    const S = /* @__PURE__ */ new Set();
    function P($) {
      $.composedPath()[0] === b && ($.stopPropagation(), o("change", $.detail));
    }
    function h($) {
      return $.composedPath()[0] !== b ? !1 : ($.stopPropagation(), !0);
    }
    function l($) {
      h($) && o("select", $.detail);
    }
    function N($) {
      h($) && o("created", $.detail);
    }
    function F($) {
      h($) && o("close", $.detail);
    }
    function M($) {
      h($) && o("error", $.detail);
    }
    function W($) {
      if (typeof $ == "string") return $;
      try {
        return JSON.stringify($ ?? {});
      } catch {
        return null;
      }
    }
    function D() {
      if (!b) return;
      const $ = W(e.config);
      if ($ !== null && b.setAttribute("config", $), e.schema !== void 0 && e.schema !== null) {
        const A = W(e.schema);
        A !== null && b.setAttribute("schema", A);
      }
      if (e.meta !== void 0 && e.meta !== null) {
        const A = W(e.meta);
        A !== null && b.setAttribute("meta", A);
      }
      e.provider && b.setAttribute("provider", e.provider), e.label && b.setAttribute("label", e.label);
      const K = e.attrs || {};
      for (const A of [...S])
        (!(A in K) || K[A] == null) && (b.removeAttribute(A), S.delete(A));
      for (const [A, T] of Object.entries(K)) {
        if (T == null) continue;
        const E = typeof T == "object" ? W(T) : String(T);
        E !== null && (b.setAttribute(A, E), S.add(A));
      }
    }
    function O($ = b) {
      $ && ($.removeEventListener("config-changed", P), $.removeEventListener("change", P), $.removeEventListener("select", l), $.removeEventListener("created", N), $.removeEventListener("close", F), $.removeEventListener("error", M), $ === b && (b = null), S.clear());
    }
    async function it($) {
      if (!customElements.get($))
        try {
          await ee($, { timeoutMs: 8e3 });
        } catch {
        }
    }
    async function rt() {
      const $ = ++y, K = c.value, A = e.tag;
      if (a.value = !1, !!K && (O(), K.innerHTML = "", !!A))
        try {
          if (await it(A), $ !== y || c.value !== K || e.tag !== A) return;
          const T = document.createElement(A);
          T.classList.add("kx-wcmount-surface"), b = T, D(), T.addEventListener("config-changed", P), T.addEventListener("change", P), T.addEventListener("select", l), T.addEventListener("created", N), T.addEventListener("close", F), T.addEventListener("error", M), T.style.display = "block", K.appendChild(T), a.value = !customElements.get(A);
        } catch {
          $ === y && (a.value = !0);
        }
    }
    async function Y() {
      a.value = !1, await yn(), await rt();
    }
    return Yn(rt), zt(() => e.tag, rt), zt(() => [e.config, e.schema, e.meta, e.provider, e.label, e.attrs], D, { deep: !0 }), Xn(() => {
      y += 1, O();
    }), ($, K) => (r(), d("div", za, [
      a.value ? (r(), d("div", La, [
        K[0] || (K[0] = s("span", null, "This setup panel couldn’t load.", -1)),
        s("button", {
          type: "button",
          onClick: Y
        }, "Try again")
      ])) : (r(), d("div", {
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
function Na() {
  const t = _([]), n = _([]), e = _(!0), o = _(!1), c = _("");
  let a = 0;
  async function b() {
    const h = ++a;
    e.value = !0, c.value = "";
    try {
      const [l, N] = await Promise.all([
        nt.get("/api/v1/security/scopes?view=permissions&include_unavailable=true"),
        nt.get("/api/v1/security/policies?assignable=true")
      ]);
      if (h !== a) return;
      t.value = l.data?.scopes ?? [], n.value = N.data?.policies ?? [];
    } catch (l) {
      h === a && (c.value = st(l, "failed to load security"));
    } finally {
      h === a && (e.value = !1);
    }
  }
  async function y(h) {
    const N = (await nt.get(`/api/v1/security/scopes?id=${encodeURIComponent(h)}`)).data?.scopes?.[0];
    if (!N) throw new Error("Role no longer available");
    return N;
  }
  async function S(h) {
    o.value = !0, c.value = "";
    try {
      return await nt.post("/api/v1/security/scopes", h), await b(), !0;
    } catch (l) {
      return c.value = st(l, "failed to save scope"), !1;
    } finally {
      o.value = !1;
    }
  }
  async function P(h) {
    o.value = !0, c.value = "";
    try {
      return await nt.delete(`/api/v1/security/scopes?slug=${encodeURIComponent(h)}`), await b(), !0;
    } catch (l) {
      return c.value = st(l, "failed to delete scope"), !1;
    } finally {
      o.value = !1;
    }
  }
  return { scopes: t, assignablePolicies: n, loading: e, saving: o, error: c, load: b, loadComposition: y, saveScope: S, deleteScope: P };
}
function Fa() {
  const t = _([]), n = _(!1), e = _(!1), o = _(""), c = _(""), a = _(null);
  let b = 0;
  async function y() {
    const h = ++b;
    n.value = !0, o.value = "";
    try {
      const { data: l } = await nt.get("/api/v1/security/delegations");
      if (l?.success !== !0 || !Array.isArray(l.delegations))
        throw new Error(l?.error || "Delegation inventory is unconfirmed");
      h === b && (t.value = l.delegations);
    } catch (l) {
      h === b && (o.value = st(l, "Could not load run-as permissions"));
    } finally {
      h === b && (n.value = !1);
    }
  }
  async function S() {
    if (!a.value || e.value) return;
    const h = a.value;
    e.value = !0, o.value = "", c.value = "";
    try {
      const { data: l } = h.method === "save" ? await nt.post("/api/v1/security/delegations", h.request) : await nt.delete("/api/v1/security/delegations", { data: h.request });
      if (l?.success !== !0) throw new Error(l?.error || "Run-as request is unconfirmed");
      a.value = null, c.value = h.method === "save" ? "Run-as permission saved" : "Run-as permission revoked", await y();
    } catch (l) {
      o.value = st(l, "Could not confirm run-as request");
      const N = l?.response?.status;
      N && N >= 400 && N < 500 && (a.value = null);
    } finally {
      e.value = !1;
    }
  }
  async function P(h, l) {
    a.value || e.value || (a.value = { method: h, request: {
      ...l,
      principal: { ...l.principal },
      ...l.groups ? { groups: [...l.groups].sort() } : {}
    } }, await S());
  }
  return { delegations: t, loading: n, saving: e, error: o, confirmation: c, pending: a, load: y, mutate: P, submit: S };
}
const Oa = {
  class: "ks-runas kx-system-pane",
  "aria-label": "Run-as permissions"
}, Va = { class: "kx-system-tools" }, Ra = { class: "ks-runas-head kx-system-toolbar" }, Ea = { class: "ks-runas-count" }, ja = { class: "ks-runas-acts" }, Da = { class: "kx-system-body ks-runas-body" }, Ka = {
  key: 0,
  role: "alert"
}, Ua = { class: "ks-runas-form-head" }, Ma = ["disabled", "inert"], Wa = { class: "ks-runas-steps" }, Ha = {
  key: 0,
  class: "ks-runas-chips",
  "aria-label": "Selected groups"
}, Ga = { class: "ks-runas-component-options" }, qa = ["for"], Za = ["for"], Ja = { class: "ks-runas-form-foot" }, Qa = {
  key: 3,
  class: "ks-runas-pending"
}, Ya = {
  key: 6,
  class: "ks-runas-list"
}, Xa = { class: "ks-runas-grant-body" }, tr = { class: "ks-runas-grant-line" }, nr = {
  key: 0,
  class: "ks-runas-who"
}, er = { class: "ks-runas-verb" }, or = { class: "ks-runas-who" }, ar = { class: "ks-runas-grant-meta" }, rr = { key: 0 }, ir = { key: 1 }, lr = { key: 2 }, sr = /* @__PURE__ */ U({
  __name: "Delegations",
  props: {
    scopes: {}
  },
  setup(t, { expose: n }) {
    const e = t, o = Fa(), { delegations: c, loading: a, saving: b, error: y, confirmation: S, pending: P } = o, h = _(!1), l = _(!1), N = _(""), F = _(""), M = _(!0), W = te(), D = _([]), O = L(() => b.value || !!P.value), it = L(() => !!N.value && D.value.length > 0 && (M.value || !!F.value)), rt = L(() => {
      const z = {};
      for (const f of e.scopes) z[f.id] = f.label || "Group unavailable";
      return z;
    }), Y = _({});
    zt(c, async (z) => {
      const f = [...new Set(z.map((g) => g.principal.id))].filter((g) => !Y.value[g]);
      if (f.length)
        try {
          const { data: g } = await nt.post("/api/v1/principals/resolve", { refs: f.map((q) => ({ type: "user", id: q })) }), X = { ...Y.value };
          for (const q of Array.isArray(g?.principals) ? g.principals : [])
            q && typeof q.id == "string" && typeof q.label == "string" && (X[q.id] = q.label);
          Y.value = X;
        } catch (g) {
          y.value = g && typeof g == "object" && "message" in g ? String(g.message) : "Could not resolve account names";
        }
    });
    const $ = L(() => c.value.filter((z) => z.active)), K = L(() => c.value.filter((z) => !z.active)), A = L(() => l.value ? [...$.value, ...K.value] : $.value);
    function T(z, f) {
      if (!z || typeof z != "object") return;
      const g = z;
      O.value || g.type !== f || typeof g.id != "string" || (f === "user" ? N.value = g.id : g.id && !D.value.some((X) => X.id === g.id) && D.value.push({ id: g.id, label: typeof g.label == "string" ? g.label : g.id }));
    }
    function E(z) {
      const f = z && typeof z == "object" ? z.thread_id : void 0;
      !O.value && typeof f == "string" && (F.value = f);
    }
    function lt(z) {
      y.value = z && typeof z == "object" && "message" in z ? String(z.message) : "Could not load the picker";
    }
    function ft() {
      N.value = "", F.value = "", M.value = !0, D.value = [], h.value = !0;
    }
    async function ct() {
      it.value && (await o.mutate("save", {
        principal: { kind: "user", id: N.value },
        root: M.value ? "*" : F.value,
        groups: D.value.map((z) => z.id)
      }), !y.value && !P.value && (h.value = !1));
    }
    async function pt(z) {
      await kn.confirm({
        header: "Revoke run-as permission?",
        message: `Members of ${z.groups.map((g) => rt.value[g] || "Group unavailable").join(", ")} can no longer choose ${Y.value[z.principal.id] || "Account unavailable"} in the Run as setting.`,
        icon: "tabler:user-off",
        acceptLabel: "Revoke",
        rejectLabel: "Cancel",
        acceptProps: { severity: "danger" },
        rejectProps: { severity: "secondary", outlined: !0 }
      }) && await o.mutate("revoke", { principal: z.principal, root: z.root });
    }
    return n({ load: o.load }), (z, f) => (r(), d("section", Oa, [
      s("div", Va, [
        s("header", Ra, [
          s("span", Ea, w($.value.length) + " active " + w($.value.length === 1 ? "permission" : "permissions"), 1),
          s("div", ja, [
            k(i(Lt), {
              icon: "tabler:refresh",
              label: "Refresh",
              disabled: i(a) || O.value,
              spin: i(a),
              onClick: i(o).load
            }, null, 8, ["disabled", "spin", "onClick"]),
            h.value ? m("", !0) : (r(), x(i(G), {
              key: 0,
              variant: "primary",
              icon: "tabler:plus",
              disabled: O.value,
              onClick: ft
            }, {
              default: B(() => [...f[9] || (f[9] = [
                I("New permission", -1)
              ])]),
              _: 1
            }, 8, ["disabled"]))
          ])
        ]),
        f[10] || (f[10] = s("p", { class: "ks-runas-lede" }, [
          I(" Agents, automations and workflows run with the access of the account set in their "),
          s("b", null, "Run as"),
          I(" setting. A permission lets members of a group choose a specific account there, typically a bot account, so the component works with that account's access instead of their own. ")
        ], -1))
      ]),
      s("div", Da, [
        i(y) ? (r(), d("div", Ka, [
          k(i(Ot), {
            severity: "danger",
            onDismiss: f[0] || (f[0] = (g) => y.value = "")
          }, {
            default: B(() => [
              I(w(i(y)), 1)
            ]),
            _: 1
          })
        ])) : m("", !0),
        i(S) ? (r(), x(i(Ot), {
          key: 1,
          "data-test": "delegation-confirmation",
          severity: "success",
          onDismiss: f[1] || (f[1] = (g) => S.value = "")
        }, {
          default: B(() => [
            I(w(i(S)), 1)
          ]),
          _: 1
        })) : m("", !0),
        h.value ? (r(), d("form", {
          key: 2,
          class: "ks-runas-form",
          onSubmit: yt(ct, ["prevent"])
        }, [
          s("div", Ua, [
            f[11] || (f[11] = s("span", null, "New run-as permission", -1)),
            k(i(Lt), {
              icon: "tabler:x",
              label: "Cancel",
              disabled: O.value,
              onClick: f[2] || (f[2] = (g) => h.value = !1)
            }, null, 8, ["disabled"])
          ]),
          s("fieldset", {
            disabled: O.value,
            inert: O.value
          }, [
            s("ol", Wa, [
              s("li", null, [
                k(i(Nt), {
                  label: "Account to run as",
                  help: "The account whose access the component uses. Its group memberships decide what the component can do."
                }, {
                  default: B(() => [
                    k(Dt, {
                      tag: "wc-principal-picker",
                      attrs: { kinds: "user", placeholder: "Choose an account…" },
                      config: { principal_id: N.value },
                      onChange: f[3] || (f[3] = (g) => T(g, "user")),
                      onError: lt
                    }, null, 8, ["config"])
                  ]),
                  _: 1
                })
              ]),
              s("li", null, [
                k(i(Nt), {
                  label: "Who may choose it",
                  help: "Members of these groups see this account in the Run as setting. Nobody's group membership changes."
                }, {
                  default: B(() => [
                    k(Dt, {
                      tag: "wc-principal-picker",
                      attrs: { kinds: "group", placeholder: "Add a group…" },
                      config: {},
                      onChange: f[4] || (f[4] = (g) => T(g, "group")),
                      onError: lt
                    })
                  ]),
                  _: 1
                }),
                D.value.length ? (r(), d("div", Ha, [
                  (r(!0), d(et, null, ot(D.value, (g) => (r(), x(i(Nn), {
                    key: g.id,
                    label: g.label,
                    removable: !O.value,
                    pt: { removeIcon: { "aria-label": `Remove group ${g.label}` } },
                    onRemove: (X) => D.value = D.value.filter((q) => q.id !== g.id)
                  }, null, 8, ["label", "removable", "pt", "onRemove"]))), 128))
                ])) : m("", !0)
              ]),
              s("li", null, [
                s("fieldset", null, [
                  f[14] || (f[14] = s("legend", { class: "km-field-label" }, "On which components", -1)),
                  s("div", Ga, [
                    s("label", {
                      class: "ks-runas-component-option",
                      for: `${i(W)}-any`
                    }, [
                      k(i(Zt), {
                        modelValue: M.value,
                        "onUpdate:modelValue": f[5] || (f[5] = (g) => M.value = g),
                        "input-id": `${i(W)}-any`,
                        name: i(W),
                        value: !0,
                        disabled: O.value
                      }, null, 8, ["modelValue", "input-id", "name", "disabled"]),
                      f[12] || (f[12] = I(" Any component ", -1))
                    ], 8, qa),
                    s("label", {
                      class: "ks-runas-component-option",
                      for: `${i(W)}-one`
                    }, [
                      k(i(Zt), {
                        modelValue: M.value,
                        "onUpdate:modelValue": f[6] || (f[6] = (g) => M.value = g),
                        "input-id": `${i(W)}-one`,
                        name: i(W),
                        value: !1,
                        disabled: O.value
                      }, null, 8, ["modelValue", "input-id", "name", "disabled"]),
                      f[13] || (f[13] = I(" One component ", -1))
                    ], 8, Za)
                  ]),
                  f[15] || (f[15] = s("small", { class: "km-field-help" }, "The person choosing the account must also be able to manage the component.", -1))
                ]),
                M.value ? m("", !0) : (r(), x(Dt, {
                  key: 0,
                  class: "ks-runas-component",
                  tag: "wc-component-picker",
                  attrs: { source: "/api/v1/security/delegations/roots", title: "Component", placeholder: "Choose a component you manage…" },
                  config: F.value ? { thread_id: F.value } : {},
                  onChange: E,
                  onError: lt
                }, null, 8, ["config"]))
              ])
            ])
          ], 8, Ma),
          s("div", Ja, [
            k(i(G), {
              variant: "ghost",
              small: "",
              disabled: O.value,
              onClick: f[7] || (f[7] = (g) => h.value = !1)
            }, {
              default: B(() => [...f[16] || (f[16] = [
                I("Cancel", -1)
              ])]),
              _: 1
            }, 8, ["disabled"]),
            k(i(G), {
              variant: "primary",
              small: "",
              icon: "tabler:device-floppy",
              disabled: !it.value || O.value,
              loading: i(b),
              onClick: ct
            }, {
              default: B(() => [...f[17] || (f[17] = [
                I("Save permission", -1)
              ])]),
              _: 1
            }, 8, ["disabled", "loading"])
          ])
        ], 32)) : m("", !0),
        i(P) && !i(b) ? (r(), d("div", Qa, [
          f[19] || (f[19] = s("span", null, "We could not confirm whether the permission changed. Select Retry to check before making another change.", -1)),
          k(i(G), {
            small: "",
            onClick: i(o).submit
          }, {
            default: B(() => [...f[18] || (f[18] = [
              I("Retry", -1)
            ])]),
            _: 1
          }, 8, ["onClick"])
        ])) : m("", !0),
        K.value.length ? (r(), x(i(G), {
          key: 4,
          class: "ks-runas-history",
          variant: "ghost",
          small: "",
          "aria-expanded": l.value,
          onClick: f[8] || (f[8] = (g) => l.value = !l.value)
        }, {
          default: B(() => [
            I(w(l.value ? "Hide revoked permissions" : "Show revoked permissions"), 1)
          ]),
          _: 1
        }, 8, ["aria-expanded"])) : m("", !0),
        i(a) && !i(c).length ? (r(), x(i(Gt), {
          key: 5,
          label: "Loading run-as permissions…"
        })) : A.value.length ? (r(), d("div", Ya, [
          (r(!0), d(et, null, ot(A.value, (g) => (r(), d("article", {
            key: g.policy_id,
            class: J(["kx-card ks-runas-grant", { revoked: !g.active }])
          }, [
            k(i(R), {
              class: "ks-runas-grant-icon",
              icon: "tabler:user-shield",
              "aria-hidden": "true"
            }),
            s("div", Xa, [
              s("div", tr, [
                g.active ? (r(), d("span", nr, w(g.groups.map((X) => rt.value[X] || "Group unavailable").join(", ")), 1)) : m("", !0),
                s("span", er, w(g.active ? "can run as" : "Permission to run as"), 1),
                s("span", or, w(Y.value[g.principal.id] || "Account unavailable"), 1)
              ]),
              s("div", ar, [
                g.root === "*" ? (r(), d("span", rr, "on any component they manage")) : g.root_label ? (r(), d("span", ir, [
                  f[20] || (f[20] = I("on ", -1)),
                  s("b", null, w(g.root_label), 1)
                ])) : (r(), d("span", lr, "on an unavailable component"))
              ])
            ]),
            g.active ? (r(), x(i(G), {
              key: 1,
              variant: "ghost",
              small: "",
              icon: "tabler:user-off",
              disabled: O.value,
              "aria-label": `Revoke run-as permission for ${Y.value[g.principal.id] || "Account unavailable"}`,
              onClick: (X) => pt(g)
            }, {
              default: B(() => [...f[22] || (f[22] = [
                I("Revoke", -1)
              ])]),
              _: 1
            }, 8, ["disabled", "aria-label", "onClick"])) : (r(), x(i(Ft), {
              key: 0,
              severity: "secondary"
            }, {
              default: B(() => [...f[21] || (f[21] = [
                I("revoked", -1)
              ])]),
              _: 1
            }))
          ], 2))), 128))
        ])) : !i(y) && !h.value ? (r(), x(i(zn), {
          key: 7,
          icon: "tabler:user-shield",
          title: "No active run-as permissions"
        }, {
          hint: B(() => [...f[23] || (f[23] = [
            I("Without an active permission, the Run as setting offers only ", -1),
            s("b", null, "Me", -1),
            I(".", -1)
          ])]),
          _: 1
        })) : m("", !0)
      ])
    ]));
  }
}), dr = {
  root_admin: "Full access",
  module_access: "Member access",
  module_management: "Administration",
  tool_access: "Agent tools"
}, fn = ["root_admin", "module_access", "module_management", "tool_access"];
function ur(t) {
  return t.effect === "deny" ? "Blocks" : t.intent && dr[t.intent] || "Allows";
}
function Kt(t) {
  const n = fn.indexOf(t.intent ?? "");
  return n === -1 ? fn.length : n;
}
function It(t) {
  return t.title || t.id;
}
function cr(t) {
  const n = /* @__PURE__ */ new Map();
  for (const e of t)
    e.surface && e.intent === "module_access" && !n.has(e.surface) && n.set(e.surface, It(e));
  return n;
}
function pr(t, n) {
  const e = /* @__PURE__ */ new Map();
  for (const a of t) {
    const b = a.surface ?? "", y = e.get(b);
    y ? y.push(a) : e.set(b, [a]);
  }
  const o = [];
  for (const [a, b] of e)
    b.sort((y, S) => Kt(y) - Kt(S) || It(y).localeCompare(It(S)) || y.id.localeCompare(S.id)), o.push({ surface: a, title: n.get(a) ?? It(b[0]), policies: b });
  const c = (a) => Kt(a.policies[0]) === 0 ? 0 : 1;
  return o.sort((a, b) => c(a) - c(b) || a.title.localeCompare(b.title) || a.surface.localeCompare(b.surface));
}
const br = ["draggable"], vr = { class: "ks-pcard-row" }, fr = { class: "ks-pcard-body" }, hr = { class: "ks-pcard-head" }, gr = ["title"], mr = {
  key: 0,
  class: "ks-pcard-comment"
}, yr = {
  key: 1,
  class: "ks-pcard-comment"
}, kr = ["aria-label"], $r = ["aria-label"], Fn = /* @__PURE__ */ U({
  __name: "PolicyCard",
  props: {
    policy: {},
    mode: {}
  },
  emits: ["add", "remove"],
  setup(t, { emit: n }) {
    const e = t, o = n, c = L(() => e.policy.title || e.policy.id), a = L(() => ur(e.policy)), b = L(() => e.policy.effect === "deny" ? "danger" : e.policy.intent === "root_admin" || e.policy.intent === "module_management" ? "warn" : e.policy.intent === "tool_access" ? "info" : "success");
    function y(S) {
      e.mode === "locked" || !S.dataTransfer || (S.dataTransfer.setData("text/plain", e.policy.id), S.dataTransfer.effectAllowed = e.mode === "palette" ? "copy" : "move");
    }
    return (S, P) => (r(), d("div", {
      class: J(["kx-card ks-pcard", t.mode]),
      draggable: t.mode !== "locked",
      onDragstart: y,
      onDblclick: P[2] || (P[2] = (h) => t.mode === "palette" && o("add"))
    }, [
      s("div", vr, [
        t.mode === "locked" ? (r(), x(i(R), {
          key: 0,
          icon: "tabler:lock",
          class: "ks-pcard-grip locked",
          "aria-hidden": "true"
        })) : (r(), x(i(R), {
          key: 1,
          icon: "tabler:grip-vertical",
          class: "ks-pcard-grip",
          "aria-hidden": "true"
        })),
        s("div", fr, [
          s("div", hr, [
            t.policy.available !== !1 ? (r(), x(Ft, {
              key: 0,
              severity: b.value
            }, {
              default: B(() => [
                I(w(a.value), 1)
              ]),
              _: 1
            }, 8, ["severity"])) : m("", !0),
            s("span", {
              class: "ks-pcard-title",
              title: c.value
            }, w(c.value), 9, gr)
          ]),
          t.policy.available === !1 ? (r(), d("div", mr, "No longer available")) : t.policy.comment ? (r(), d("div", yr, w(t.policy.comment), 1)) : m("", !0)
        ]),
        t.mode === "palette" ? (r(), d("button", {
          key: 2,
          class: "ks-pcard-act add",
          "aria-label": `Add permission ${c.value}`,
          onClick: P[0] || (P[0] = yt((h) => o("add"), ["stop"]))
        }, [
          k(i(R), {
            icon: "tabler:plus",
            "aria-hidden": "true"
          })
        ], 8, kr)) : t.mode === "selected" ? (r(), d("button", {
          key: 3,
          class: "ks-pcard-act remove",
          "aria-label": `Remove permission ${c.value}`,
          onClick: P[1] || (P[1] = yt((h) => o("remove"), ["stop"]))
        }, [
          k(i(R), {
            icon: "tabler:x",
            "aria-hidden": "true"
          })
        ], 8, $r)) : m("", !0)
      ])
    ], 42, br));
  }
}), wr = ["aria-label"], xr = { class: "ks-pgroup-head" }, Cr = { class: "ks-pgroup-title" }, Sr = {
  key: 0,
  class: "ks-pane-sub"
}, Tt = /* @__PURE__ */ U({
  __name: "PolicyGroups",
  props: {
    policies: {},
    titles: {},
    mode: {}
  },
  emits: ["add"],
  setup(t, { emit: n }) {
    const e = t, o = n, c = L(() => pr(e.policies, e.titles));
    return (a, b) => (r(!0), d(et, null, ot(c.value, (y) => (r(), d("section", {
      key: y.surface,
      class: "ks-pgroup",
      "aria-label": y.title
    }, [
      s("header", xr, [
        s("span", Cr, w(y.title), 1),
        y.policies.length > 1 ? (r(), d("span", Sr, w(y.policies.length), 1)) : m("", !0)
      ]),
      (r(!0), d(et, null, ot(y.policies, (S) => (r(), x(Fn, {
        key: S.id,
        policy: S,
        mode: t.mode,
        onAdd: (P) => o("add", S.id)
      }, null, 8, ["policy", "mode", "onAdd"]))), 128))
    ], 8, wr))), 128));
  }
}), Br = ["aria-busy"], Pr = {
  key: 0,
  class: "ks-holders-empty",
  role: "alert"
}, _r = {
  key: 1,
  class: "ks-holders-list"
}, Tr = ["title"], Ir = {
  key: 2,
  class: "ks-holders-empty"
}, Ar = {
  key: 3,
  class: "ks-holders-empty"
}, mt = 50, hn = /* @__PURE__ */ U({
  __name: "RoleHolders",
  props: {
    roleId: {},
    revision: {}
  },
  setup(t) {
    const n = t, e = _([]), o = _(0), c = _(!1), a = _(!1), b = _("");
    let y = 0;
    async function S(P) {
      const h = ++y, l = new URLSearchParams({
        group_id: n.roleId,
        limit: String(mt + 1),
        offset: String(P)
      });
      b.value = "", a.value = !0;
      try {
        const { data: N } = await nt.get(`/api/v1/users?${l}`);
        if (h !== y) return;
        const F = Array.isArray(N?.users) ? N.users : [];
        e.value = F.slice(0, mt), o.value = P, c.value = F.length > mt;
      } catch (N) {
        h === y && (b.value = st(N, "Failed to load role holders"));
      } finally {
        h === y && (a.value = !1);
      }
    }
    return zt(() => [n.roleId, n.revision], () => {
      e.value = [], o.value = 0, c.value = !1, S(0);
    }, { immediate: !0 }), (P, h) => (r(), d("section", {
      class: "ks-holders",
      "aria-label": "Assigned to",
      "aria-busy": a.value
    }, [
      k(i(R), {
        icon: "tabler:users",
        class: "ks-holders-icon",
        "aria-hidden": "true"
      }),
      h[4] || (h[4] = s("span", { class: "ks-holders-label" }, "Assigned to", -1)),
      b.value ? (r(), d("span", Pr, "Assignments are unavailable: " + w(b.value), 1)) : m("", !0),
      e.value.length ? (r(), d("ul", _r, [
        (r(!0), d(et, null, ot(e.value, (l) => (r(), d("li", {
          key: l.user_id,
          class: "ks-holder",
          title: l.email || l.full_name || void 0
        }, [
          l.bot_account ? (r(), x(i(R), {
            key: 0,
            icon: "tabler:robot",
            "aria-label": "Bot"
          })) : m("", !0),
          I(" " + w(l.full_name || l.email), 1)
        ], 8, Tr))), 128))
      ])) : a.value ? (r(), d("span", Ir, "Loading assignments…")) : b.value ? m("", !0) : (r(), d("span", Ar, w(o.value ? "No assignments on this page." : "No one yet. Assign roles in System → Users."), 1)),
      o.value ? (r(), x(i(G), {
        key: 4,
        small: "",
        variant: "soft",
        disabled: a.value,
        onClick: h[0] || (h[0] = (l) => S(o.value - mt))
      }, {
        default: B(() => [...h[2] || (h[2] = [
          I("Previous", -1)
        ])]),
        _: 1
      }, 8, ["disabled"])) : m("", !0),
      c.value ? (r(), x(i(G), {
        key: 5,
        small: "",
        variant: "soft",
        disabled: a.value,
        onClick: h[1] || (h[1] = (l) => S(o.value + mt))
      }, {
        default: B(() => [...h[3] || (h[3] = [
          I("Next", -1)
        ])]),
        _: 1
      }, 8, ["disabled"])) : m("", !0)
    ], 8, Br));
  }
}), zr = { class: "ks" }, Lr = { class: "ks-rail-search" }, Nr = { class: "ks-rail-list" }, Fr = {
  key: 0,
  class: "ks-rail-group"
}, Or = ["onClick"], Vr = { class: "ks-scope-name" }, Rr = ["onClick"], Er = { class: "ks-scope-name" }, jr = {
  key: 0,
  class: "ks-builder"
}, Dr = { class: "ks-builder-head" }, Kr = { class: "ks-builder-title" }, Ur = { class: "ks-builder-acts" }, Mr = {
  key: 0,
  class: "ks-overlay-warn"
}, Wr = {
  key: 1,
  class: "ks-view-note"
}, Hr = { class: "ks-fields" }, Gr = {
  key: 0,
  class: "ks-pane locked-pane"
}, qr = { class: "ks-pane-head" }, Zr = { class: "ks-pane-sub" }, Jr = { class: "ks-pane-body" }, Qr = {
  key: 0,
  class: "ks-pane-empty"
}, Yr = { class: "ks-pane" }, Xr = { class: "ks-pane-search" }, ti = { class: "ks-pane-body" }, ni = {
  key: 0,
  class: "ks-pane-empty"
}, ei = { class: "ks-pane-head" }, oi = { class: "ks-pane-sub" }, ai = { class: "ks-pane-body" }, ri = ["onDrop"], ii = {
  key: 0,
  class: "ks-drop-hint"
}, li = {
  key: 1,
  class: "ks-view"
}, si = { class: "ks-builder-head" }, di = { class: "ks-builder-title" }, ui = { class: "ks-builder-acts" }, ci = {
  key: 0,
  class: "ks-view-note"
}, pi = { class: "ks-view-list" }, bi = { class: "ks-pane-body" }, vi = {
  key: 0,
  class: "ks-pane-empty"
}, fi = {
  key: 1,
  class: "ks-view-note",
  role: "alert"
}, hi = {
  key: 2,
  class: "ks-technical-list"
}, gi = {
  key: 3,
  class: "ks-view-note"
}, mi = {
  key: 2,
  class: "ks-ext-block"
}, yi = { class: "ks-ext-head" }, ki = { class: "ks-pane-body ks-view-list" }, $i = {
  key: 2,
  class: "kx-system-body"
}, wi = /* @__PURE__ */ U({
  __name: "Security",
  setup(t) {
    const n = Na(), { scopes: e, assignablePolicies: o, loading: c, saving: a, error: b } = n, y = _(0), S = _(""), P = _(""), h = _(null), l = _(null), N = _(null), F = un(null), M = _(!1), W = un(/* @__PURE__ */ new Set());
    let D = 0;
    const O = _("scopes"), it = _(null), rt = _(!1);
    async function Y(p) {
      O.value = String(p), p === "delegations" && (rt.value = !0, await yn(), await it.value?.load());
    }
    async function $() {
      g(), await n.load(), y.value++;
    }
    qn(async () => {
      await $(), O.value === "delegations" && await it.value?.load();
    });
    const K = L(() => {
      const p = S.value.trim().toLowerCase(), u = (v) => !p || v.label.toLowerCase().includes(p) || v.id.toLowerCase().includes(p);
      return {
        custom: e.value.filter((v) => v.source === "custom" && u(v)),
        builtin: e.value.filter((v) => v.source !== "custom" && u(v))
      };
    }), A = L(() => e.value.find((p) => p.id === h.value) || null), T = L(() => A.value && A.value.source !== "custom" ? A.value : null), E = L(() => !!l.value?.target), lt = L(() => T.value?.policies ?? []), ft = L(() => E.value ? lt.value : []), ct = L(() => new Map(o.value.map((p) => [p.id, p]))), pt = L(() => cr(o.value)), z = L(() => {
      const p = A.value, u = E.value ? p?.overlay_policies : p?.policies;
      return new Map((u ?? []).map((v) => [v.id, v]));
    }), f = L(() => (l.value?.policyIds ?? []).map((p) => z.value.get(p) ?? ct.value.get(p) ?? { id: p, available: !1 }));
    function g() {
      D++, M.value = !1, F.value = null, N.value && (N.value.open = !1);
    }
    async function X(p) {
      const u = p.currentTarget, v = T.value;
      if (!u.open || !v || F.value && !F.value.error) return;
      const j = { scope: null, loading: !0, error: "" };
      F.value = j;
      try {
        const dt = await n.loadComposition(v.id);
        if (F.value !== j) return;
        F.value = { scope: dt, loading: !1, error: "" };
      } catch (dt) {
        if (F.value !== j) return;
        F.value = { scope: null, loading: !1, error: st(dt, "Failed to load technical policies") };
      }
    }
    const q = L(() => {
      const p = F.value?.scope;
      if (!p) return [];
      const u = new Set(lt.value.map((v) => v.id));
      return (p.base_policies ?? p.policies).filter((v) => !u.has(v.id));
    });
    function tn(p) {
      return [...new Set([...p.policies, ...p.overlay_policies ?? []].filter((u) => u.available !== !1 && ct.value.has(u.id)).map((u) => u.id))];
    }
    const nn = L(() => A.value && tn(A.value).length > 0), en = L(() => {
      if (!l.value) return [];
      const p = /* @__PURE__ */ new Set([...l.value.policyIds, ...E.value ? W.value : []]), u = P.value.trim().toLowerCase();
      return o.value.filter((v) => !p.has(v.id) && (!u || (v.title || "").toLowerCase().includes(u) || v.id.toLowerCase().includes(u) || (v.comment || "").toLowerCase().includes(u)));
    });
    function on(p) {
      g(), P.value = "", h.value = p.id, l.value = p.source === "custom" ? { slug: p.slug || "", label: p.label, description: p.description, policyIds: p.policies.map((u) => u.id), enabled: p.enabled, isNew: !1, target: "" } : null;
    }
    function Rt() {
      g(), P.value = "", h.value = null, l.value = { slug: Array.from(crypto.getRandomValues(new Uint8Array(16)), (p) => p.toString(16).padStart(2, "0")).join(""), label: "", description: "", policyIds: [], enabled: !0, isNew: !0, target: "" };
    }
    function an(p) {
      const u = tn(p);
      u.length && (Rt(), Object.assign(l.value, {
        label: p.label ? `Copy of ${p.label}` : "",
        description: p.description,
        policyIds: u
      }));
    }
    function rn(p) {
      return p.replace(/[^a-z0-9]+/gi, "_").replace(/^_+|_+$/g, "");
    }
    async function On(p) {
      const u = D;
      M.value = !0;
      try {
        const v = F.value?.scope ?? await n.loadComposition(p.id);
        if (u !== D) return;
        g(), P.value = "", W.value = new Set((v.base_policies ?? v.policies).map((j) => j.id)), l.value = {
          slug: p.overlay_slug || rn(p.id),
          label: p.label || bt(p.id),
          description: p.description,
          policyIds: (p.overlay_policies ?? []).map((j) => j.id),
          enabled: !0,
          isNew: !p.overlay_slug,
          target: p.id
        };
      } catch (v) {
        u === D && (b.value = st(v, "Failed to open the role extension"));
      } finally {
        u === D && (M.value = !1);
      }
    }
    function Et(p, u) {
      !l.value || l.value.policyIds.includes(p) || E.value && W.value.has(p) || ct.value.has(p) && l.value.policyIds.splice(u ?? l.value.policyIds.length, 0, p);
    }
    function Vn(p) {
      l.value && (l.value.policyIds = l.value.policyIds.filter((u) => u !== p));
    }
    function Rn(p) {
      const u = p.dataTransfer?.getData("text/plain");
      u && Et(u);
    }
    function En(p, u) {
      p.stopPropagation();
      const v = p.dataTransfer?.getData("text/plain");
      if (!v || !l.value || v === u) return;
      const j = l.value.policyIds, dt = j.indexOf(v);
      if (dt === -1) {
        Et(v, j.indexOf(u));
        return;
      }
      j.splice(dt, 1), j.splice(j.indexOf(u), 0, v);
    }
    const jn = L(() => l.value ? !l.value.isNew || l.value.target ? l.value.slug : `${rn(l.value.label.normalize("NFKD").replace(/\p{M}/gu, "")).toLowerCase() || "role"}_${l.value.slug}` : ""), ln = L(() => !!l.value && l.value.label.trim() !== "" && (!l.value.isNew || l.value.policyIds.length > 0)), ht = _("");
    let gt = null;
    ne(() => {
      gt && clearTimeout(gt);
    });
    function Dn(p) {
      ht.value = p, gt && clearTimeout(gt), gt = setTimeout(() => {
        ht.value = "";
      }, 3e3);
    }
    async function Kn() {
      if (!l.value || !ln.value) return;
      const p = l.value, u = jn.value, v = l.value.target, j = l.value.label.trim() || u;
      await n.saveScope({
        slug: u,
        target: v,
        label: l.value.label.trim(),
        description: l.value.description.trim(),
        policies: [...l.value.policyIds],
        enabled: l.value.enabled
      }) && (p.slug = u, p.isNew = !1, l.value === p && (h.value = v || `kickside.security.scopes:${u}`), Dn(`Saved “${j}”. The role will be available when assigning users.`));
    }
    async function Un() {
      if (!l.value || l.value.isNew) return;
      const p = E.value;
      if (!await kn.confirm({
        header: p ? "Remove extension?" : "Delete role?",
        message: p ? "This removes the added permissions. Users keep the role’s original permissions." : "This removes the custom role and its permissions.",
        icon: "tabler:trash",
        acceptLabel: p ? "Remove extension" : "Delete",
        rejectLabel: "Cancel",
        acceptProps: { severity: "danger" },
        rejectProps: { severity: "secondary", outlined: !0 }
      })) return;
      await n.deleteScope(l.value.slug) && (l.value = null, h.value = null);
    }
    function bt(p) {
      return p.includes(":") ? p.split(":").slice(-1)[0] : p;
    }
    return (p, u) => (r(), d("div", zr, [
      k(Ne, {
        value: O.value,
        label: "Security administration",
        items: [
          { value: "scopes", label: "Roles" },
          { value: "delegations", label: "Run as" }
        ],
        "onUpdate:value": Y
      }, null, 8, ["value"]),
      rt.value ? vt((r(), x(sr, {
        key: 0,
        ref_key: "delegationPanel",
        ref: it,
        scopes: i(e)
      }, null, 8, ["scopes"])), [
        [cn, O.value === "delegations"]
      ]) : m("", !0),
      i(b) ? (r(), x(i(Ot), {
        key: 1,
        severity: "danger",
        class: "ks-top-notice",
        onDismiss: u[0] || (u[0] = (v) => b.value = "")
      }, {
        default: B(() => [
          I(w(i(b)), 1)
        ]),
        _: 1
      })) : ht.value ? (r(), x(i(Ot), {
        key: 2,
        severity: "success",
        class: "ks-top-notice",
        onDismiss: u[1] || (u[1] = (v) => ht.value = "")
      }, {
        default: B(() => [
          I(w(ht.value), 1)
        ]),
        _: 1
      })) : m("", !0),
      O.value === "scopes" && i(c) && !i(e).length ? (r(), x(i(Gt), {
        key: 3,
        label: "Loading security…"
      })) : vt((r(), x(i(Re), { key: 4 }, {
        rail: B(() => [
          k(i(Ue), {
            title: "Roles",
            count: i(e).length
          }, {
            actions: B(() => [
              k(i(Lt), {
                icon: "tabler:plus",
                label: "New role",
                disabled: i(a),
                onClick: Rt
              }, null, 8, ["disabled"]),
              k(i(Lt), {
                icon: "tabler:refresh",
                label: "Refresh",
                disabled: i(c),
                spin: i(c),
                onClick: $
              }, null, 8, ["disabled", "spin"])
            ]),
            _: 1
          }, 8, ["count"]),
          s("div", Lr, [
            k(i(bn), {
              modelValue: S.value,
              "onUpdate:modelValue": u[2] || (u[2] = (v) => S.value = v),
              placeholder: "Find a role…"
            }, null, 8, ["modelValue"])
          ]),
          s("div", Nr, [
            K.value.custom.length ? (r(), d("div", Fr, "Custom")) : m("", !0),
            (r(!0), d(et, null, ot(K.value.custom, (v) => (r(), d("button", {
              key: v.id,
              class: J(["ks-scope-row", { active: v.id === h.value }]),
              onClick: (j) => on(v)
            }, [
              s("span", Vr, w(v.label || bt(v.id)), 1)
            ], 10, Or))), 128)),
            u[11] || (u[11] = s("div", { class: "ks-rail-group" }, "Default", -1)),
            (r(!0), d(et, null, ot(K.value.builtin, (v) => (r(), d("button", {
              key: v.id,
              class: J(["ks-scope-row", { active: v.id === h.value }]),
              onClick: (j) => on(v)
            }, [
              s("span", Er, w(v.label || bt(v.id)), 1)
            ], 10, Rr))), 128))
          ])
        ]),
        default: B(() => [
          l.value ? (r(), d("div", jr, [
            s("div", Dr, [
              s("div", Kr, [
                k(i(R), {
                  icon: E.value ? "tabler:stack-2" : "tabler:shield-lock",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                s("span", null, w(E.value ? `Extend ${l.value.label || bt(l.value.target)}` : l.value.isNew ? "New role" : l.value.label || l.value.slug), 1),
                E.value ? (r(), x(i(Ft), {
                  key: 0,
                  severity: "warn"
                }, {
                  default: B(() => [...u[12] || (u[12] = [
                    I("Additional permissions", -1)
                  ])]),
                  _: 1
                })) : m("", !0)
              ]),
              s("div", Ur, [
                !l.value.isNew && !E.value && A.value ? (r(), x(i(G), {
                  key: 0,
                  variant: "soft",
                  small: "",
                  icon: "tabler:copy",
                  disabled: i(a) || !nn.value,
                  onClick: u[3] || (u[3] = (v) => an(A.value))
                }, {
                  default: B(() => [...u[13] || (u[13] = [
                    I("Copy permissions", -1)
                  ])]),
                  _: 1
                }, 8, ["disabled"])) : m("", !0),
                l.value.isNew ? m("", !0) : (r(), x(i(G), {
                  key: 1,
                  variant: "danger",
                  small: "",
                  icon: "tabler:trash",
                  disabled: i(a),
                  onClick: Un
                }, {
                  default: B(() => [
                    I(w(E.value ? "Remove extension" : "Delete"), 1)
                  ]),
                  _: 1
                }, 8, ["disabled"])),
                k(i(G), {
                  variant: "primary",
                  small: "",
                  icon: "tabler:device-floppy",
                  loading: i(a),
                  disabled: !ln.value,
                  onClick: Kn
                }, {
                  default: B(() => [
                    I(w(E.value ? "Save extension" : "Save role"), 1)
                  ]),
                  _: 1
                }, 8, ["loading", "disabled"])
              ])
            ]),
            E.value ? (r(), d("div", Mr, [
              k(i(R), {
                icon: "tabler:alert-triangle",
                "aria-hidden": "true"
              }),
              s("span", null, [
                u[14] || (u[14] = I("Adding permissions grants them to ", -1)),
                s("b", null, "everyone assigned " + w(A.value?.label || bt(l.value.target)), 1),
                u[15] || (u[15] = I(". You can remove permissions added by this extension. To restrict access, create a new role with only the permissions needed.", -1))
              ])
            ])) : (r(), d("p", Wr, "Choose the permissions this role grants, then assign it in System → Users. To restrict a Member, assign this role instead of Member; other assigned roles may still grant access.")),
            s("div", Hr, [
              k(i(Nt), { label: "Name" }, {
                default: B(() => [
                  k(i(vn), {
                    modelValue: l.value.label,
                    "onUpdate:modelValue": u[4] || (u[4] = (v) => l.value.label = v),
                    placeholder: "Reviewer"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              }),
              k(i(Nt), { label: "Description" }, {
                default: B(() => [
                  k(i(vn), {
                    modelValue: l.value.description,
                    "onUpdate:modelValue": u[5] || (u[5] = (v) => l.value.description = v),
                    placeholder: "Read-only reviewer role"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })
            ]),
            h.value && O.value === "scopes" ? (r(), x(hn, {
              key: 2,
              "role-id": h.value,
              revision: y.value
            }, null, 8, ["role-id", "revision"])) : m("", !0),
            s("div", {
              class: J(["ks-panes", { three: E.value }])
            }, [
              E.value ? (r(), d("section", Gr, [
                s("header", qr, [
                  u[16] || (u[16] = s("span", null, "Original permissions", -1)),
                  s("span", Zr, w(ft.value.length) + " · locked", 1)
                ]),
                s("div", Jr, [
                  k(Tt, {
                    policies: ft.value,
                    titles: pt.value,
                    mode: "locked"
                  }, null, 8, ["policies", "titles"]),
                  ft.value.length ? m("", !0) : (r(), d("div", Qr, "No original permissions available to assign."))
                ])
              ])) : m("", !0),
              s("section", Yr, [
                u[17] || (u[17] = s("header", { class: "ks-pane-head" }, [
                  s("span", null, "Available permissions"),
                  s("span", { class: "ks-pane-sub" }, "Click + to add")
                ], -1)),
                s("div", Xr, [
                  k(i(bn), {
                    modelValue: P.value,
                    "onUpdate:modelValue": u[6] || (u[6] = (v) => P.value = v),
                    placeholder: "Search permissions…"
                  }, null, 8, ["modelValue"])
                ]),
                s("div", ti, [
                  k(Tt, {
                    policies: en.value,
                    titles: pt.value,
                    mode: "palette",
                    onAdd: Et
                  }, null, 8, ["policies", "titles"]),
                  en.value.length ? m("", !0) : (r(), d("div", ni, "No matching permissions."))
                ])
              ]),
              s("section", {
                class: "ks-pane drop",
                onDragover: u[8] || (u[8] = yt(() => {
                }, ["prevent"])),
                onDrop: Rn
              }, [
                s("header", ei, [
                  s("span", null, w(E.value ? "Added by you" : "In this role"), 1),
                  s("span", oi, w(f.value.length) + " " + w(f.value.length === 1 ? "permission" : "permissions"), 1)
                ]),
                s("div", ai, [
                  (r(!0), d(et, null, ot(f.value, (v) => (r(), d("div", {
                    key: v.id,
                    onDragover: u[7] || (u[7] = yt(() => {
                    }, ["prevent"])),
                    onDrop: (j) => En(j, v.id)
                  }, [
                    k(Fn, {
                      policy: v,
                      mode: "selected",
                      onRemove: (j) => Vn(v.id)
                    }, null, 8, ["policy", "onRemove"])
                  ], 40, ri))), 128)),
                  f.value.length ? m("", !0) : (r(), d("div", ii, [
                    k(i(R), {
                      icon: "tabler:drag-drop",
                      "aria-hidden": "true"
                    }),
                    u[18] || (u[18] = s("span", null, "Use + on an available permission, or drag it here.", -1))
                  ]))
                ])
              ], 32)
            ], 2)
          ])) : T.value ? (r(), d("div", li, [
            s("div", si, [
              s("div", di, [
                k(i(R), {
                  icon: "tabler:shield",
                  "aria-hidden": "true"
                }),
                s("span", null, w(T.value.label || bt(T.value.id)), 1)
              ]),
              s("div", ui, [
                k(i(G), {
                  variant: "primary",
                  small: "",
                  icon: "tabler:stack-2",
                  loading: M.value,
                  disabled: F.value?.loading,
                  onClick: u[9] || (u[9] = (v) => On(T.value))
                }, {
                  default: B(() => [
                    I(w(T.value.overlay_slug ? "Edit extension" : "Add permissions"), 1)
                  ]),
                  _: 1
                }, 8, ["loading", "disabled"]),
                k(i(G), {
                  variant: "soft",
                  small: "",
                  icon: "tabler:copy",
                  disabled: !nn.value,
                  onClick: u[10] || (u[10] = (v) => an(T.value))
                }, {
                  default: B(() => [...u[19] || (u[19] = [
                    I("Copy permissions", -1)
                  ])]),
                  _: 1
                }, 8, ["disabled"])
              ])
            ]),
            T.value.description ? (r(), d("p", ci, w(T.value.description), 1)) : m("", !0),
            u[23] || (u[23] = s("p", { class: "ks-view-note" }, " Adding permissions affects everyone with this role. Copy permissions starts a custom role with the permissions available to assign. ", -1)),
            O.value === "scopes" ? (r(), x(hn, {
              key: 1,
              "role-id": T.value.id,
              revision: y.value
            }, null, 8, ["role-id", "revision"])) : m("", !0),
            s("section", pi, [
              u[20] || (u[20] = s("header", { class: "ks-pane-head" }, "Permissions", -1)),
              s("div", bi, [
                k(Tt, {
                  policies: lt.value,
                  titles: pt.value,
                  mode: "locked"
                }, null, 8, ["policies", "titles"]),
                lt.value.length ? m("", !0) : (r(), d("div", vi, "No permissions in the original role."))
              ])
            ]),
            (r(), d("details", {
              key: T.value.id,
              ref_key: "technicalDetails",
              ref: N,
              class: "ks-technical",
              onToggle: X
            }, [
              u[21] || (u[21] = s("summary", null, "Technical policies", -1)),
              F.value?.loading ? (r(), x(i(Gt), {
                key: 0,
                label: "Loading technical policies…"
              })) : F.value?.error ? (r(), d("p", fi, w(F.value.error) + ". Reopen to try again.", 1)) : q.value.length ? (r(), d("ul", hi, [
                (r(!0), d(et, null, ot(q.value, (v) => (r(), d("li", {
                  key: v.id
                }, [
                  s("code", null, w(v.id), 1)
                ]))), 128))
              ])) : F.value ? (r(), d("p", gi, "No additional technical policies.")) : m("", !0)
            ], 32)),
            T.value.overlay_policies && T.value.overlay_policies.length ? (r(), d("div", mi, [
              s("div", yi, [
                k(i(R), {
                  icon: "tabler:stack-2",
                  "aria-hidden": "true"
                }),
                u[22] || (u[22] = s("span", null, "Additional permissions", -1)),
                k(i(Ft), { severity: "warn" }, {
                  default: B(() => [
                    I(w(T.value.overlay_policies.length), 1)
                  ]),
                  _: 1
                })
              ]),
              s("div", ki, [
                k(Tt, {
                  policies: T.value.overlay_policies,
                  titles: pt.value,
                  mode: "locked"
                }, null, 8, ["policies", "titles"])
              ])
            ])) : m("", !0)
          ])) : (r(), d("div", $i, [
            k(i(zn), {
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
        [cn, O.value === "scopes"]
      ])
    ]));
  }
}), Pi = {
  rootComponent: wi,
  plugins: [Zn]
};
export {
  Pi as mountConfig
};
//# sourceMappingURL=lazy-mount-0_ZbYsgB.js.map
