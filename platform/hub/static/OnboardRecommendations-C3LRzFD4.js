import { mergeProps as K, resolveDirective as It, withDirectives as oe, openBlock as l, createBlock as be, resolveDynamicComponent as nt, withCtx as Fe, renderSlot as Oe, normalizeClass as H, createElementBlock as u, createElementVNode as c, createCommentVNode as x, defineComponent as ke, unref as f, createVNode as I, Fragment as _, renderList as V, createTextVNode as Y, toDisplayString as w, ref as N, computed as $, useModel as gt, withKeys as bn, withModifiers as pn, vModelText as mt, normalizeStyle as Ot, mergeModels as vt, watch as yt, onMounted as fn, onBeforeUnmount as hn, vShow as Ze } from "vue";
import { Icon as P } from "@iconify/vue";
import { api as ot } from "@wippy-fe/proxy";
import { B as De, R as Mt, c as ct, f as dt, p as gn, d as mn, Q as Re, z as Ke, s as Nt, o as Je, T as vn, C as yn, K as _e, j as wn, V as wt, A as kn } from "./wc-runtime-D9o8nEJ7.js";
import { g as ae, m as pe, b as J, w as Pt, H as $n, a as X, G as Cn, s as Tn, z as Sn, y as An, _ as xn, u as Bn, v as Ln } from "./InstallFailure.vue_vue_type_script_setup_true_lang-Bndac96o.js";
var In = {
  root: function(t) {
    var n = t.instance, o = t.props;
    return ["p-tab", {
      "p-tab-active": n.active,
      "p-disabled": o.disabled
    }];
  }
}, On = De.extend({
  name: "tab",
  classes: In
}), Mn = {
  name: "BaseTab",
  extends: ct,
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
  style: On,
  provide: function() {
    return {
      $pcTab: this,
      $parentInstance: this
    };
  }
}, Et = {
  name: "Tab",
  extends: Mn,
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
      return o ? Re(o, "data-p-disabled") || Re(o, "data-pc-section") === "activebar" ? this.findNextTab(o) : Ke(o, '[data-pc-name="tab"]') : null;
    },
    findPrevTab: function(t) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1, o = n ? t : t.previousElementSibling;
      return o ? Re(o, "data-p-disabled") || Re(o, "data-pc-section") === "activebar" ? this.findPrevTab(o) : Ke(o, '[data-pc-name="tab"]') : null;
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
      mn(n), this.scrollInView(n);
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
      return gn((t = this.$pcTabs) === null || t === void 0 ? void 0 : t.d_value, this.value);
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
      return K(this.asAttrs, this.a11yAttrs, this.ptmi("root", this.ptParams));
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
      return dt({
        active: this.active
      });
    }
  },
  directives: {
    ripple: Mt
  }
};
function Nn(e, t, n, o, s, a) {
  var d = It("ripple");
  return e.asChild ? Oe(e.$slots, "default", {
    key: 1,
    dataP: a.dataP,
    class: H(e.cx("root")),
    active: a.active,
    a11yAttrs: a.a11yAttrs,
    onClick: a.onClick
  }) : oe((l(), be(nt(e.as), K({
    key: 0,
    class: e.cx("root"),
    "data-p": a.dataP,
    onClick: a.onClick
  }, a.attrs), {
    default: Fe(function() {
      return [Oe(e.$slots, "default")];
    }),
    _: 3
  }, 16, ["class", "data-p", "onClick"])), [[d]]);
}
Et.render = Nn;
var Rt = {
  name: "ChevronLeftIcon",
  extends: Nt
};
function Pn(e) {
  return zn(e) || _n(e) || Rn(e) || En();
}
function En() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Rn(e, t) {
  if (e) {
    if (typeof e == "string") return at(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? at(e, t) : void 0;
  }
}
function _n(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function zn(e) {
  if (Array.isArray(e)) return at(e);
}
function at(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
  return o;
}
function Fn(e, t, n, o, s, a) {
  return l(), u("svg", K({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Pn(t[0] || (t[0] = [c("path", {
    d: "M9.61296 13C9.50997 13.0005 9.40792 12.9804 9.3128 12.9409C9.21767 12.9014 9.13139 12.8433 9.05902 12.7701L3.83313 7.54416C3.68634 7.39718 3.60388 7.19795 3.60388 6.99022C3.60388 6.78249 3.68634 6.58325 3.83313 6.43628L9.05902 1.21039C9.20762 1.07192 9.40416 0.996539 9.60724 1.00012C9.81032 1.00371 10.0041 1.08597 10.1477 1.22959C10.2913 1.37322 10.3736 1.56698 10.3772 1.77005C10.3808 1.97313 10.3054 2.16968 10.1669 2.31827L5.49496 6.99022L10.1669 11.6622C10.3137 11.8091 10.3962 12.0084 10.3962 12.2161C10.3962 12.4238 10.3137 12.6231 10.1669 12.7701C10.0945 12.8433 10.0083 12.9014 9.91313 12.9409C9.81801 12.9804 9.71596 13.0005 9.61296 13Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Rt.render = Fn;
var _t = {
  name: "ChevronRightIcon",
  extends: Nt
};
function Kn(e) {
  return qn(e) || jn(e) || Dn(e) || Vn();
}
function Vn() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Dn(e, t) {
  if (e) {
    if (typeof e == "string") return st(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? st(e, t) : void 0;
  }
}
function jn(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function qn(e) {
  if (Array.isArray(e)) return st(e);
}
function st(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
  return o;
}
function Un(e, t, n, o, s, a) {
  return l(), u("svg", K({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Kn(t[0] || (t[0] = [c("path", {
    d: "M4.38708 13C4.28408 13.0005 4.18203 12.9804 4.08691 12.9409C3.99178 12.9014 3.9055 12.8433 3.83313 12.7701C3.68634 12.6231 3.60388 12.4238 3.60388 12.2161C3.60388 12.0084 3.68634 11.8091 3.83313 11.6622L8.50507 6.99022L3.83313 2.31827C3.69467 2.16968 3.61928 1.97313 3.62287 1.77005C3.62645 1.56698 3.70872 1.37322 3.85234 1.22959C3.99596 1.08597 4.18972 1.00371 4.3928 1.00012C4.59588 0.996539 4.79242 1.07192 4.94102 1.21039L10.1669 6.43628C10.3137 6.58325 10.3962 6.78249 10.3962 6.99022C10.3962 7.19795 10.3137 7.39718 10.1669 7.54416L4.94102 12.7701C4.86865 12.8433 4.78237 12.9014 4.68724 12.9409C4.59212 12.9804 4.49007 13.0005 4.38708 13Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
_t.render = Un;
var Wn = {
  root: "p-tablist",
  content: "p-tablist-content p-tablist-viewport",
  tabList: "p-tablist-tab-list",
  activeBar: "p-tablist-active-bar",
  prevButton: "p-tablist-prev-button p-tablist-nav-button",
  nextButton: "p-tablist-next-button p-tablist-nav-button"
}, Hn = De.extend({
  name: "tablist",
  classes: Wn
}), Gn = {
  name: "BaseTabList",
  extends: ct,
  props: {},
  style: Hn,
  provide: function() {
    return {
      $pcTabList: this,
      $parentInstance: this
    };
  }
}, zt = {
  name: "TabList",
  extends: Gn,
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
      var t = this.$refs.content, n = this.getVisibleButtonWidths(), o = Je(t) - n, s = Math.abs(t.scrollLeft), a = o * 0.8, d = s - a, i = Math.max(d, 0);
      t.scrollLeft = wt(t) ? -1 * i : i;
    },
    onNextButtonClick: function() {
      var t = this.$refs.content, n = this.getVisibleButtonWidths(), o = Je(t) - n, s = Math.abs(t.scrollLeft), a = o * 0.8, d = s + a, i = t.scrollWidth - o, r = Math.min(d, i);
      t.scrollLeft = wt(t) ? -1 * r : r;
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
      var n = this.$refs.content, o = Ke(n, '[data-pc-name="tab"][data-p-active="true"]');
      o && (this.inkBarObserver = new ResizeObserver(function() {
        return t.updateInkBar();
      }), this.inkBarObserver.observe(o));
    },
    unbindInkBarObserver: function() {
      var t;
      (t = this.inkBarObserver) === null || t === void 0 || t.disconnect(), this.inkBarObserver = void 0;
    },
    updateInkBar: function() {
      var t = this.$refs, n = t.content, o = t.inkbar, s = t.tabs;
      if (o) {
        var a = Ke(n, '[data-pc-name="tab"][data-p-active="true"]');
        this.$pcTabs.isVertical() ? (o.style.height = yn(a) + "px", o.style.top = _e(a).top - _e(s).top + "px") : (o.style.width = wn(a) + "px", o.style.left = _e(a).left - _e(s).left + "px");
      }
    },
    updateButtonState: function() {
      var t = this.$refs, n = t.list, o = t.content, s = o.scrollTop, a = o.scrollWidth, d = o.scrollHeight, i = o.offsetWidth, r = o.offsetHeight, p = Math.abs(o.scrollLeft), g = [Je(o), vn(o)], k = g[0], m = g[1];
      this.$pcTabs.isVertical() ? (this.isPrevButtonEnabled = s !== 0, this.isNextButtonEnabled = n.offsetHeight >= r && parseInt(s) !== d - m) : (this.isPrevButtonEnabled = p !== 0, this.isNextButtonEnabled = n.offsetWidth >= i && parseInt(p) !== a - k);
    },
    getVisibleButtonWidths: function() {
      var t = this.$refs, n = t.prevButton, o = t.nextButton, s = 0;
      return this.showNavigators && (s = (n?.offsetWidth || 0) + (o?.offsetWidth || 0)), s;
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
      return dt({
        scrollable: this.$pcTabs.scrollable
      });
    }
  },
  components: {
    ChevronLeftIcon: Rt,
    ChevronRightIcon: _t
  },
  directives: {
    ripple: Mt
  }
}, Yn = ["data-p"], Xn = ["aria-label", "tabindex"], Qn = ["data-p"], Zn = ["aria-orientation"], Jn = ["aria-label", "tabindex"];
function eo(e, t, n, o, s, a) {
  var d = It("ripple");
  return l(), u("div", K({
    ref: "list",
    class: e.cx("root"),
    "data-p": a.dataP
  }, e.ptmi("root")), [a.showNavigators && s.isPrevButtonEnabled ? oe((l(), u("button", K({
    key: 0,
    ref: "prevButton",
    type: "button",
    class: e.cx("prevButton"),
    "aria-label": a.prevButtonAriaLabel,
    tabindex: a.$pcTabs.tabindex,
    onClick: t[0] || (t[0] = function() {
      return a.onPrevButtonClick && a.onPrevButtonClick.apply(a, arguments);
    })
  }, e.ptm("prevButton"), {
    "data-pc-group-section": "navigator"
  }), [(l(), be(nt(a.templates.previcon || "ChevronLeftIcon"), K({
    "aria-hidden": "true"
  }, e.ptm("prevIcon")), null, 16))], 16, Xn)), [[d]]) : x("", !0), c("div", K({
    ref: "content",
    class: e.cx("content"),
    onScroll: t[1] || (t[1] = function() {
      return a.onScroll && a.onScroll.apply(a, arguments);
    }),
    "data-p": a.dataP
  }, e.ptm("content")), [c("div", K({
    ref: "tabs",
    class: e.cx("tabList"),
    role: "tablist",
    "aria-orientation": a.$pcTabs.orientation || "horizontal"
  }, e.ptm("tabList")), [Oe(e.$slots, "default"), c("span", K({
    ref: "inkbar",
    class: e.cx("activeBar"),
    role: "presentation",
    "aria-hidden": "true"
  }, e.ptm("activeBar")), null, 16)], 16, Zn)], 16, Qn), a.showNavigators && s.isNextButtonEnabled ? oe((l(), u("button", K({
    key: 1,
    ref: "nextButton",
    type: "button",
    class: e.cx("nextButton"),
    "aria-label": a.nextButtonAriaLabel,
    tabindex: a.$pcTabs.tabindex,
    onClick: t[2] || (t[2] = function() {
      return a.onNextButtonClick && a.onNextButtonClick.apply(a, arguments);
    })
  }, e.ptm("nextButton"), {
    "data-pc-group-section": "navigator"
  }), [(l(), be(nt(a.templates.nexticon || "ChevronRightIcon"), K({
    "aria-hidden": "true"
  }, e.ptm("nextIcon")), null, 16))], 16, Jn)), [[d]]) : x("", !0)], 16, Yn);
}
zt.render = eo;
var to = `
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
`, no = {
  root: function(t) {
    var n = t.props;
    return ["p-tabs p-component", {
      "p-tabs-scrollable": n.scrollable
    }];
  }
}, oo = De.extend({
  name: "tabs",
  style: to,
  classes: no
}), ao = {
  name: "BaseTabs",
  extends: ct,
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
  style: oo,
  provide: function() {
    return {
      $pcTabs: this,
      $parentInstance: this
    };
  }
}, Ft = {
  name: "Tabs",
  extends: ao,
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
function so(e, t, n, o, s, a) {
  return l(), u("div", K({
    class: e.cx("root")
  }, e.ptmi("root")), [Oe(e.$slots, "default")], 16);
}
Ft.render = so;
const io = {
  key: 0,
  class: "kx-system-tab-count"
}, ro = /* @__PURE__ */ ke({
  __name: "SystemTabs",
  props: {
    value: {},
    label: {},
    items: {}
  },
  emits: ["update:value"],
  setup(e) {
    return (t, n) => (l(), be(f(Ft), {
      class: "kx-system-tabs",
      "data-kx-separator": "surface",
      value: e.value,
      "onUpdate:value": n[0] || (n[0] = (o) => t.$emit("update:value", String(o)))
    }, {
      default: Fe(() => [
        I(f(zt), {
          pt: { tabList: { "aria-label": e.label } }
        }, {
          default: Fe(() => [
            (l(!0), u(_, null, V(e.items, (o) => (l(), be(f(Et), K({
              key: o.value,
              value: o.value
            }, { ref_for: !0 }, o.controls ? { "aria-controls": o.controls } : {}), {
              default: Fe(() => [
                Y(w(o.label), 1),
                o.count !== void 0 ? (l(), u("b", io, w(o.count), 1)) : x("", !0)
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
}), lo = () => kn(), D = (e) => e.trim().toLowerCase();
function ut(e, t) {
  return e.includes(t) ? e.filter((n) => n !== t) : [...e, t];
}
function Kt() {
  return { offers: [], addons: {}, choices: {}, connections: [], extras: [] };
}
function co(e) {
  return {
    ...Kt(),
    offers: e.filter((t) => t.placement === "offer" && t.selected).map((t) => t.id)
  };
}
function uo(e, t) {
  return { ...e, offers: ut(e.offers, t) };
}
function bo(e, t, n) {
  return {
    ...e,
    addons: { ...e.addons, [t]: ut(e.addons[t] || [], D(n)) }
  };
}
function po(e, t, n, o) {
  const s = { ...e.choices[t] || {} };
  return o ? s[n] = D(o) : delete s[n], { ...e, choices: { ...e.choices, [t]: s } };
}
function fo(e, t) {
  return { ...e, connections: ut(e.connections, D(t)) };
}
function ho(e, t) {
  const n = t.trim(), o = e.extras.some((s) => D(s) === D(n));
  return {
    ...e,
    extras: o ? e.extras.filter((s) => D(s) !== D(n)) : [...e.extras, n]
  };
}
function go(e, t) {
  const n = [...e.extras], o = new Set(n.map(D));
  for (const s of t) {
    const a = s.trim();
    !a || o.has(D(a)) || (o.add(D(a)), n.push(a));
  }
  return { ...e, extras: n };
}
function Vt(e, t) {
  if (!e.needsModel || t[e.needsModel] === !0) return { available: !0 };
  const n = t[e.needsModel], o = n === void 0 ? "checking" : n === null ? "unchecked" : "missing";
  return { available: !1, capability: e.needsModel, reason: o };
}
function Dt(e, t, n) {
  return (e.addons[t] || []).includes(D(n));
}
function it(e, t, n) {
  return e.choices[t]?.[n] || null;
}
function je(e, t) {
  return e.known && e.keys.has(D(t));
}
function mo(e, t, n) {
  return e.packages.length && e.packages.every((o) => je(n, o.component)) ? "installed" : t.offers.includes(e.id) ? "selected" : "add";
}
function vo(e, t, n, o) {
  const s = [], a = /* @__PURE__ */ new Set(), d = (r) => {
    const p = D(r.component);
    !p || a.has(p) || je(n, r.component) || (a.add(p), s.push(r));
  }, i = (r, p, g) => ({ component: r.component, ...r.title ? { title: r.title } : {}, ...r.parameters?.length ? { parameters: r.parameters } : {}, source: p, profile: g });
  if (n.known) {
    for (const r of e)
      if (r.placement === "included")
        for (const p of r.packages) d(i(p, "included", r.id));
  }
  for (const r of e)
    if (!(r.placement !== "offer" || !t.offers.includes(r.id))) {
      for (const p of r.packages) d(i(p, "offer", r.id));
      for (const p of r.addons)
        Dt(t, r.id, p.component) && Vt(p, o).available && d(i(p, "addon", r.id));
      for (const p of r.chooseOne) {
        const g = it(t, r.id, p.id), k = p.options.find((m) => D(m.component) === g);
        k && d(i(k, "choice", r.id));
      }
    }
  for (const r of e)
    if (r.placement === "connection")
      for (const p of r.packages)
        t.connections.includes(D(p.component)) && d(i(p, "connection", r.id));
  for (const r of t.extras) d({ component: r, source: "extra" });
  return s;
}
function yo(e, t) {
  return e.filter((n) => n.placement === "offer" && t.offers.includes(n.id) || n.placement === "connection" && n.packages.some((o) => t.connections.includes(D(o.component)))).map((n) => n.id);
}
function wo(e) {
  return new Set(e.filter((t) => t.placement === "administrator").flatMap((t) => t.packages.map((n) => D(n.component))));
}
const ko = [
  { id: "connections", label: "Connect services", terms: ["connection", "integration", "oauth", "provider"] },
  { id: "automation", label: "Build automations", terms: ["automation", "workflow", "sync", "webhook"] },
  { id: "knowledge", label: "Give agents knowledge", terms: ["knowledge", "documents", "search", "memory"] },
  { id: "analysis", label: "Analyze data", terms: ["analysis", "data", "statistics", "reporting"] },
  { id: "crm", label: "Manage customer data", terms: ["crm", "contacts", "customers", "sales"] },
  { id: "agents", label: "Add agent capabilities", terms: ["agents", "tools", "skills", "mcp"] }
], rt = "kickside", $o = 60, jt = 100, Co = 240, To = 8, So = 48, Ao = 80, xo = /* @__PURE__ */ new Set([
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
function R(e) {
  return typeof e == "string" ? e.trim() : "";
}
function Ie(e, t) {
  return R(e).slice(0, t);
}
function Bo(e) {
  return e.slice(0, $o).map((t) => ({
    component: X(t).trim(),
    title: Ie(J(t), jt),
    description: Ie(t.description, Co),
    keywords: (t.keywords || []).slice(0, To).map((n) => Ie(String(n), So)).filter(Boolean)
  })).filter((t) => t.component);
}
function Lo(e, t, n) {
  const o = /* @__PURE__ */ new Map();
  for (const i of n) {
    const r = Ie(J(i), jt);
    if (r)
      for (const p of ae(i)) o.has(p) || o.set(p, r);
  }
  const s = /* @__PURE__ */ new Map(), a = (i, r, p) => {
    const g = R(i), k = g.toLowerCase();
    if (!g) return;
    const m = o.get(k), b = Ie(r, 48), h = s.get(k);
    s.set(k, {
      component: g,
      ...m && m.toLowerCase() !== k || h?.title ? { title: m || h?.title } : {},
      ...b || h?.version ? { version: b || h?.version } : {},
      relationship: p === "root" || h?.relationship === "root" ? "root" : "transitive"
    });
  }, d = /* @__PURE__ */ new Set();
  for (const i of e) {
    if (i.installed === !1) {
      for (const r of ae(i)) d.add(r);
      continue;
    }
    a(i.component, i.version, i.is_root === !1 ? "transitive" : "root");
  }
  for (const i of t) {
    const r = ae({ module: i.name, name: i.name });
    if (i.installed === !1 || r.some((g) => d.has(g))) continue;
    const p = i.used_by_count ?? i.used_by?.length ?? 0;
    i.is_root !== !0 && i.transitive === !0 && p === 0 || a(
      i.name,
      i.version,
      i.is_root === !0 || i.transitive === !1 ? "root" : "transitive"
    );
  }
  return Array.from(s.values()).sort((i, r) => +(i.relationship === "transitive") - +(r.relationship === "transitive") || U(i.component, r.component)).slice(0, Ao);
}
function U(e, t) {
  const n = e.trim().toLowerCase(), o = t.trim().toLowerCase();
  return n < o ? -1 : n > o ? 1 : 0;
}
function we(e) {
  const t = R(e.org);
  if (t) return t;
  if (typeof e.organization == "string") return e.organization.trim();
  if (e.organization && typeof e.organization == "object") {
    const o = e.organization;
    return R(o.slug) || R(o.name);
  }
  const n = X(e);
  return n.includes("/") ? n.split("/")[0] : "";
}
function Io(e) {
  return pe(e) || we(e).toLowerCase() === rt;
}
function kt(e, t) {
  const n = /* @__PURE__ */ new Set();
  for (const s of e.toLowerCase().match(/[a-z0-9][a-z0-9_-]{2,}/g) || [])
    xo.has(s) || n.add(s);
  const o = new Set(Array.from(t, (s) => String(s)));
  for (const s of ko)
    if (o.has(s.id))
      for (const a of s.terms) n.add(a);
  return Array.from(n);
}
function qt(e) {
  return {
    component: X(e).toLowerCase(),
    title: J(e).toLowerCase(),
    description: R(e.description).toLowerCase(),
    keywords: new Set((e.keywords || []).map((t) => String(t).trim().toLowerCase()).filter(Boolean))
  };
}
function Oo(e, t) {
  if (t.length === 0) return 1;
  const n = qt(e);
  let o = 0;
  for (const s of t)
    n.keywords.has(s) && (o += 40), n.component.split(/[^a-z0-9]+/).includes(s) ? o += 28 : n.component.includes(s) && (o += 12), n.title.split(/[^a-z0-9]+/).includes(s) ? o += 24 : n.title.includes(s) && (o += 10), n.description.includes(s) && (o += 5);
  return o;
}
function Mo(e, t = []) {
  const n = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set();
  for (const s of e) {
    const a = ae(s);
    if (s.installed === !1) {
      for (const d of a) o.add(d);
      continue;
    }
    for (const d of a) n.add(d);
  }
  for (const s of t) {
    if (s.installed === !1) continue;
    const a = ae({ module: s.name, name: s.name });
    if (!a.some((d) => o.has(d)))
      for (const d of a) n.add(d);
  }
  return n;
}
function No(e, t) {
  const n = /* @__PURE__ */ new Map(), o = e.slice().sort((s, a) => {
    const d = ae(s)[0] || "", i = ae(a)[0] || "";
    return U(d, i) || Number(pe(a)) - Number(pe(s)) || U(we(s), we(a)) || U(J(s), J(a)) || U(R(s.description), R(a.description)) || U((s.keywords || []).map(String).sort(U).join("\0"), (a.keywords || []).map(String).sort(U).join("\0")) || Ve(a.total_downloads) - Ve(s.total_downloads) || U(R(s.type), R(a.type)) || U(R(s.latest_version), R(a.latest_version)) || U(R(s.id), R(a.id));
  });
  for (const s of o) {
    if (!Pt(s) || $n(s)) continue;
    const a = ae(s), d = a[0];
    !d || a.some((i) => t.has(i)) || n.has(d) || n.set(d, s);
  }
  return Array.from(n.values());
}
function $t(e, t, n = 5) {
  if (!Array.isArray(e)) return [];
  const o = /* @__PURE__ */ new Map();
  for (const d of t) {
    const i = String(d || "").trim();
    i && !o.has(i.toLowerCase()) && o.set(i.toLowerCase(), i);
  }
  const s = [], a = /* @__PURE__ */ new Set();
  for (const d of e) {
    if (typeof d != "string") continue;
    const i = d.trim().toLowerCase(), r = o.get(i);
    if (!(!r || a.has(i)) && (a.add(i), s.push(r), s.length >= n))
      break;
  }
  return s;
}
function Ct(e, t) {
  const n = qt(e);
  return t.some((o) => n.keywords.has(o) || n.component.includes(o) || n.title.includes(o));
}
function Po(e, t, n = 3) {
  const o = [], s = /* @__PURE__ */ new Set(), d = e.flatMap((i) => i.modules).some((i) => Ct(i, t));
  for (const i of e)
    for (const r of i.modules) {
      if (d && !Ct(r, t)) continue;
      const p = X(r).trim(), g = p.toLowerCase();
      if (!(!p || s.has(g)) && (s.add(g), o.push(p), o.length >= n))
        return o;
    }
  return o;
}
function et(e, t) {
  return e.map((n) => ({ module: n, score: Oo(n, t) })).filter((n) => t.length === 0 || n.score > 0).sort((n, o) => o.score - n.score || Ve(o.module.total_downloads) - Ve(n.module.total_downloads) || U(J(n.module), J(o.module)) || U(X(n.module), X(o.module))).map((n) => n.module);
}
function Ve(e) {
  const t = Number(e);
  return Number.isFinite(t) ? t : 0;
}
function tt(e, t, n) {
  const o = e.filter((p) => !pe(p)), s = et(
    o.filter((p) => we(p).toLowerCase() === rt),
    t
  ), a = [];
  s.length && a.push({ id: "official", title: "Recommended by KickSide", modules: s, private: !1 });
  const d = /* @__PURE__ */ new Map(), i = n.slice().sort((p, g) => U(R(p.name), R(g.name)) || U(R(p.display_name), R(g.display_name)));
  for (const p of i) {
    const g = R(p.name).toLowerCase();
    g && !d.has(g) && d.set(g, p);
  }
  for (const [p, g] of Array.from(d.entries()).sort(([k], [m]) => U(k, m))) {
    const k = et(
      e.filter((m) => pe(m) && we(m).toLowerCase() === p),
      t
    );
    k.length && a.push({
      id: `private:${p}`,
      title: `Private modules from ${R(g.display_name) || R(g.name)}`,
      modules: k,
      private: !0
    });
  }
  const r = et(
    o.filter((p) => we(p).toLowerCase() !== rt),
    t
  );
  return r.length && a.push({ id: "community", title: "Other available modules", modules: r, private: !1 }), a;
}
const Ut = "kickside.hub:onboarding_profile", Eo = /^[a-z0-9][a-z0-9._-]*\/[a-z0-9][a-z0-9._-]*$/i, Wt = /^[a-z0-9][a-z0-9._-]*$/i, Ro = /* @__PURE__ */ new Set(["offer", "included", "connection", "administrator"]);
function fe(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function F(e, t) {
  return typeof e == "string" ? e.trim().slice(0, t) : "";
}
function ue(e, t) {
  const n = e.trim().toLowerCase(), o = t.trim().toLowerCase();
  return n < o ? -1 : n > o ? 1 : 0;
}
function _o(e) {
  const t = fe(e);
  return { ...fe(t.data), ...t };
}
function zo(e) {
  if (typeof e == "boolean") return e;
  if (typeof e == "number") return Number.isFinite(e) ? e : null;
  if (Array.isArray(e)) return e;
  if (e && typeof e == "object") return fe(e);
  const t = F(e, 500);
  return t || null;
}
function Fo(e) {
  if (!Array.isArray(e)) return [];
  const t = [], n = /* @__PURE__ */ new Set();
  for (const o of e) {
    const s = fe(o), a = F(s.name, 200), d = zo(s.value);
    !a || d === null || n.has(a) || (n.add(a), t.push({ name: a, value: d }));
  }
  return t;
}
function Ko(e) {
  const t = typeof e == "string" ? { component: e } : fe(e), n = F(t.component, 200);
  if (!Eo.test(n)) return null;
  const o = F(t.title, 100), s = F(t.description, 200), a = F(t.needs_model, 40), d = Fo(t.parameters);
  return {
    component: n,
    ...o ? { title: o } : {},
    ...s ? { description: s } : {},
    ...d.length ? { parameters: d } : {},
    ...Wt.test(a) ? { needsModel: a } : {}
  };
}
function lt(e, t) {
  if (!Array.isArray(e)) return [];
  const n = [];
  for (const o of e) {
    const s = Ko(o), a = s?.component.toLowerCase();
    !s || !a || t.has(a) || (t.add(a), n.push(s));
  }
  return n;
}
function Ht(e) {
  return e.map(({ needsModel: t, ...n }) => n);
}
function Vo(e, t) {
  if (!Array.isArray(e)) return [];
  const n = [], o = /* @__PURE__ */ new Set();
  for (const s of e) {
    const a = fe(s), d = F(a.id, 80), i = F(a.title, 100);
    if (!Wt.test(d) || !i || o.has(d)) continue;
    const r = Ht(lt(a.options, t));
    r.length < 2 || (o.add(d), n.push({ id: d, title: i, description: F(a.description, 200), options: r }));
  }
  return n;
}
function Do(e) {
  if (F(e.within, 80)) return "within";
  const t = F(e.placement, 40);
  return Ro.has(t) ? t : "offer";
}
function Tt(e) {
  return [...e.packages, ...e.addons, ...e.chooseOne.flatMap((n) => n.options)].map((n) => `${n.component}\0${n.title || ""}\0${JSON.stringify(n.parameters || [])}`).join("");
}
function jo(e) {
  if (!Array.isArray(e)) return [];
  const t = [];
  for (const o of e) {
    const s = _o(o), a = fe(s.meta);
    if (a.type !== Ut || a.private === !0 || s.enabled === !1) continue;
    const d = F(s.profile, 80) || F(s.key, 80) || F(s.id, 160), i = F(s.title, 100);
    if (!d || !i) continue;
    const r = Do(s), p = /* @__PURE__ */ new Set(), g = Ht(lt(s.packages, p)), k = r === "offer", m = F(s.within, 80);
    t.push({
      id: d,
      title: i,
      description: F(s.description, 280),
      icon: F(s.icon, 100) || "tabler:packages",
      order: Number.isFinite(Number(s.order)) ? Number(s.order) : 500,
      placement: r,
      ...m ? { within: m } : {},
      group: F(s.group, 80) || i,
      needsAccount: s.needs_account === !0,
      selected: k && s.selected === !0,
      publicOnly: s.public_only === !0,
      packages: g,
      addons: k ? lt(s.addons, p) : [],
      chooseOne: k ? Vo(s.choose_one, p) : []
    });
  }
  t.sort((o, s) => ue(o.id, s.id) || o.order - s.order || ue(o.title, s.title) || ue(o.description, s.description) || ue(o.placement, s.placement) || Number(s.selected) - Number(o.selected) || ue(Tt(o), Tt(s)));
  const n = /* @__PURE__ */ new Map();
  for (const o of t) {
    const s = o.id.toLowerCase();
    n.has(s) || n.set(s, o);
  }
  return Array.from(n.values()).sort((o, s) => o.order - s.order || ue(o.title, s.title) || ue(o.id, s.id));
}
function St(e) {
  return [...e.packages, ...e.addons, ...e.chooseOne.flatMap((t) => t.options)];
}
const qo = /* @__PURE__ */ new Set([
  "kickside",
  "kickside-plugin",
  "chestor",
  "wippy",
  "kb10",
  "webscout",
  "event-sourced",
  "gtm",
  "reply-provider",
  "dm",
  "dataflow",
  "rag",
  "pkce",
  "lifecycle",
  "components",
  "web-component",
  "wasm",
  "litehtml",
  "shared",
  "extension",
  "engine",
  "catalog",
  "providers"
]), Uo = /* @__PURE__ */ new Set([
  "ai",
  "api",
  "cli",
  "crm",
  "csv",
  "db",
  "dm",
  "gtm",
  "html",
  "http",
  "json",
  "kpi",
  "llm",
  "mcp",
  "ocr",
  "pdf",
  "sdk",
  "sla",
  "sql",
  "sso",
  "ui",
  "url",
  "ux",
  "xml"
]), At = {
  oauth: "OAuth"
};
function Me(e) {
  return typeof e == "string" ? e.trim().toLowerCase() : "";
}
function Gt(e) {
  const t = Me(e);
  return t ? t.split(/[-_\s]+/).filter(Boolean).map((n) => At[n] ? At[n] : Uo.has(n) ? n.toUpperCase() : n.charAt(0).toUpperCase() + n.slice(1)).join(" ") : "";
}
function bt(e) {
  const t = Array.isArray(e.keywords) ? e.keywords : [], n = /* @__PURE__ */ new Set(), o = [];
  for (const s of t) {
    const a = Me(s);
    !a || qo.has(a) || n.has(a) || (n.add(a), o.push(a));
  }
  return o;
}
function Wo(e, t = {}) {
  const n = /* @__PURE__ */ new Map();
  for (const s of e)
    for (const a of bt(s))
      n.set(a, (n.get(a) || 0) + 1);
  const o = Array.from(n.entries()).map(([s, a]) => ({ tag: s, label: Gt(s), count: a })).sort((s, a) => a.count - s.count || s.label.localeCompare(a.label));
  return t.limit && t.limit > 0 ? o.slice(0, t.limit) : o;
}
function Ho(e, t) {
  const n = Array.from(new Set(t.map(Me).filter(Boolean)));
  return n.length ? e.filter((o) => {
    const s = new Set(bt(o));
    return n.every((a) => s.has(a));
  }) : e.slice();
}
function xt(e, t = 4) {
  return bt(e).slice(0, Math.max(0, t)).map((n) => ({ tag: n, label: Gt(n) }));
}
const Bt = 100;
function Go({ hub: e, prompt: t, browseQuery: n, selectedTags: o }) {
  const s = o ?? N([]), a = N(!0), d = N(""), i = N(""), r = N(!1), p = N(""), g = N(!1), k = N([]), m = N([]), b = N(/* @__PURE__ */ new Set()), h = N([]), S = N([]), B = N([]), te = $(() => kt(t.value, /* @__PURE__ */ new Set())), se = $(() => kt(n.value, /* @__PURE__ */ new Set())), he = $(() => wo(k.value)), ie = $(() => {
    const v = /* @__PURE__ */ new Map();
    for (const T of k.value)
      if (T.placement !== "administrator")
        for (const A of St(T)) {
          const O = A.component.toLowerCase();
          v.set(O, v.get(O) || !1 || T.publicOnly);
        }
    return v;
  }), Q = $(() => No(m.value, b.value).filter((v) => Io(v) && !he.value.has(W(v)))), $e = $(() => new Set(Q.value.map(W))), M = $(() => new Set(m.value.filter((v) => v.visibility === "public" && !pe(v) && Pt(v) && (!v.status || v.status === "published") && !!v.latest_version).map(W))), E = $(() => m.value.filter((v) => {
    const T = W(v);
    return he.value.has(T) ? !1 : ie.value.has(T) ? !ie.value.get(T) || M.value.has(T) : $e.value.has(T);
  })), j = $(() => new Set(E.value.map(W))), q = $(() => Wo(Q.value)), G = $(() => tt(Q.value, [], B.value)), ee = $(() => tt(Q.value, te.value, B.value)), ge = $(() => Ho(Q.value, s.value)), ne = $(() => tt(ge.value, se.value, B.value)), Ce = $(() => ne.value.reduce((v, T) => v + T.modules.length, 0)), me = $(() => Lo(
    h.value,
    S.value,
    m.value
  )), Te = $(() => ({ known: g.value, keys: b.value }));
  function re(v, T) {
    const A = v?.response?.data;
    return typeof A?.error == "string" && A.error ? A.error : v instanceof Error && v.message ? v.message : T;
  }
  function W(v) {
    return X(v).toLowerCase();
  }
  function Se(v) {
    const T = v.toLowerCase();
    return E.value.find((A) => W(A) === T) || null;
  }
  function qe(v) {
    const T = v.toLowerCase();
    for (const A of k.value) {
      const O = St(A).find((z) => z.component.toLowerCase() === T);
      if (O?.title) return O.title;
    }
    return "";
  }
  function Ue(v) {
    const T = qe(v);
    if (T) return T;
    const A = Se(v);
    return A ? J(A) : v.split("/").pop() || v;
  }
  function Ae(v) {
    const T = v.toLowerCase();
    return g.value && b.value.has(T) ? "available" : r.value ? j.value.has(T) ? "available" : "unavailable" : "checking";
  }
  function le(v) {
    const T = new Map(m.value.map((A) => [W(A), A]));
    for (const A of v) {
      const O = W(A);
      O && !T.has(O) && T.set(O, A);
    }
    m.value = Array.from(T.values());
  }
  async function Ne() {
    const v = await e.listDependencies({ includeEntries: !1, includeMigrations: !1 });
    h.value = v.dependencies || [], S.value = v.modules || [], b.value = Mo(
      v.dependencies || [],
      v.modules || []
    ), g.value = !0;
  }
  async function Z() {
    const v = [];
    for (let T = 0; ; T += Bt) {
      const { data: A } = await ot.get("/api/v1/keeper/registry/entries", {
        params: { kind: "registry.entry", "meta.type": Ut, limit: Bt, offset: T }
      });
      for (const O of Array.isArray(A?.entries) ? A.entries : []) {
        const z = O && typeof O == "object" ? O.id : void 0;
        typeof z == "string" && z && v.push(z);
      }
      if (A?.has_more !== !0) return v;
    }
  }
  async function ce() {
    try {
      const v = await Z(), T = [], A = await Promise.all(v.map(async (O) => {
        try {
          const { data: z } = await ot.get("/api/v1/keeper/registry/entry", { params: { id: O } });
          if (z?.entry) return z.entry;
        } catch {
        }
        return T.push(O), null;
      }));
      k.value = jo(A.filter(Boolean)), T.length ? d.value = `Some setup offers could not be read: ${T.sort().join(", ")}.` : d.value = k.value.length ? "" : "No setup offers are declared. You can still browse the catalog.";
    } catch (v) {
      k.value = [], d.value = re(v, "Setup offers could not be loaded. You can still browse the catalog.");
    }
  }
  async function We(v) {
    B.value = v.authenticated && v.expired !== !0 ? v.orgs || [] : [];
    const T = await Promise.all(B.value.map((A) => String(A.name || "").trim()).filter(Boolean).map((A) => e.fetchAllByKeyword(A).catch(() => [])));
    for (const A of T) le(A);
  }
  async function Pe() {
    const v = new Set(m.value.map(W)), T = [];
    for (const [O, z] of ie.value)
      (z ? !M.value.has(O) : !v.has(O)) && T.push([O, z]);
    const A = await Promise.all(T.map(([O, z]) => {
      const He = O.split("/").pop() || O;
      return e.browseModules({ query: He, pageSize: 100, ...z ? { visibility: "public" } : {} }).then((Ge) => (Ge.items || []).filter((Ye) => W(Ye) === O)).catch(() => []);
    }));
    for (const O of A) le(O);
  }
  async function xe(v, T) {
    le(await v), await We(await T), await Pe();
  }
  async function Ee() {
    a.value = !0, r.value = !1, p.value = "", m.value = [];
    const v = e.fetchAllByKeyword(["kickside", "kickside-plugin"]), T = e.authStatus().catch(() => ({ success: !0, authenticated: !1 })), A = Ne().catch((z) => {
      p.value = re(z, "Installed modules could not be read.");
    }), O = ce().finally(() => {
      a.value = !1;
    });
    Promise.all([O, A]).then(() => xe(v, T)).catch((z) => {
      p.value = re(z, "The Hub catalog could not be read.");
    }).finally(() => {
      r.value = !0;
    }), await O;
  }
  return {
    profilesLoading: a,
    profileError: d,
    error: i,
    catalogReady: r,
    catalogError: p,
    installedKnown: g,
    profiles: k,
    candidates: m,
    installed: b,
    installedState: Te,
    installedDependencies: h,
    installedModules: S,
    organizations: B,
    tokens: te,
    browseTokens: se,
    available: Q,
    selectableCandidates: E,
    catalogTags: q,
    catalogGroups: G,
    matchingGroups: ee,
    browseGroups: ne,
    browseResultCount: Ce,
    workspaceComponents: me,
    apiMessage: re,
    candidateKey: W,
    candidateById: Se,
    queuedLabel: Ue,
    availability: Ae,
    mergeCandidates: le,
    loadInstalled: Ne,
    load: Ee
  };
}
function Lt(e) {
  return `${e} package${e === 1 ? "" : "s"}`;
}
function Yo({ hub: e, emit: t, prompt: n, tokens: o, catalogGroups: s, matchingGroups: a, workspaceComponents: d, mergeCandidates: i, addQueued: r, isSelected: p, apiMessage: g, error: k }) {
  const m = N(!1), b = N(null), h = $(() => {
    const M = b.value;
    if (!M) return null;
    if (M.kind === "notice") return M.notice;
    const E = M.ids.filter(p).length;
    return E ? M.source === "assistant" ? { tone: "success", message: `${Lt(E)} added to your selection. Review the list, then install when ready.` } : { tone: "info", message: `${Lt(E)} matched from catalog metadata and added to your selection.` } : null;
  }), S = (M) => {
    b.value = { kind: "notice", notice: M };
  };
  let B = null;
  async function te() {
    if (m.value) return;
    const M = o.value.slice(0, 6);
    if (M.length) {
      m.value = !0, k.value = "";
      try {
        const E = await Promise.all(M.map((G) => e.browseModules({ query: G, pageSize: 100 }).then((ee) => ee.items || []).catch(() => [])));
        for (const G of E) i(G);
        const j = s.value.flatMap((G) => G.modules), q = await ie(j);
        if (q.status !== "success") {
          S({
            tone: "warning",
            message: q.message || "AI recommendations are unavailable. You can match the live catalog or browse packages."
          });
          return;
        }
        if (!q.ids.length) {
          S({ tone: "info", message: "AI did not find a suitable package in the live catalog." });
          return;
        }
        r(q.ids), b.value = { kind: "added", source: "assistant", ids: q.ids };
      } catch (E) {
        S({ tone: "warning", message: g(E, "AI recommendations are unavailable.") });
      } finally {
        m.value = !1;
      }
    }
  }
  function se() {
    return n.value.trim();
  }
  function he(M, E) {
    if (Array.isArray(M)) return { status: "success", ids: $t(M, E) };
    if (!M || typeof M != "object") return { status: "error", ids: [], message: "The recommendation service returned an invalid response." };
    const j = M;
    if (j.success === !0) return { status: "success", ids: $t(j.component_ids, E) };
    const q = typeof j.error == "string" && j.error.trim() ? j.error.trim() : "AI recommendations are unavailable.";
    return { status: j.code === "MODEL_UNAVAILABLE" ? "unavailable" : "error", ids: [], message: q };
  }
  async function ie(M) {
    const E = Bo(M), j = E.map((G) => G.component);
    if (!j.length) return { status: "error", ids: [], message: "No installable catalog packages are available." };
    B && B.abort();
    const q = new AbortController();
    return B = q, new Promise((G) => {
      let ee = !1, ge = !1;
      const ne = (me) => {
        ee || (ee = !0, clearTimeout(Ce), B === q && (B = null), G(he(me, j)));
      }, Ce = setTimeout(() => {
        q.abort(), ne({ success: !1, code: "TIMEOUT", error: "AI recommendations timed out." });
      }, 8e3);
      t("instrumentRecommendations", {
        need: se(),
        candidate_ids: [...j],
        candidates: E,
        workspace_context: { configured_components: d.value },
        signal: q.signal,
        accept: () => {
          ee || (ge = !0);
        },
        respond: ne
      }), ge || ne({ success: !1, code: "MODEL_UNAVAILABLE", error: "No configured AI model is available for this onboarding session." });
    });
  }
  function Q() {
    const M = Po(a.value, o.value);
    if (!M.length) {
      S({ tone: "info", message: "No catalog packages matched. Try another description or browse packages." });
      return;
    }
    r(M), b.value = { kind: "added", source: "catalog", ids: M };
  }
  function $e() {
    B?.abort(), B = null;
  }
  return { searching: m, recommendationNotice: h, recommend: te, matchCatalog: Q, abort: $e };
}
const Xo = 8e3;
function Qo(e) {
  const t = N({});
  let n = null;
  function o(d, i) {
    const r = i && typeof i == "object" && !Array.isArray(i) ? i : {};
    t.value = Object.fromEntries(d.map((p) => {
      const g = Object.hasOwn(r, p) ? r[p] : null;
      return [p, typeof g == "boolean" ? g : null];
    }));
  }
  function s(d) {
    const i = Array.from(new Set(d.filter(Boolean)));
    if (!i.length) return;
    n?.abort();
    const r = new AbortController();
    n = r;
    let p = !1, g = !1;
    const k = (b) => {
      p || r.signal.aborted || n !== r || (p = !0, clearTimeout(m), o(i, b));
    }, m = setTimeout(() => {
      k({}), r.abort();
    }, Xo);
    r.signal.addEventListener("abort", () => clearTimeout(m), { once: !0 }), e("instrumentModelCapabilities", {
      capabilities: [...i],
      signal: r.signal,
      accept: () => {
        p || (g = !0);
      },
      respond: k
    }), g || k({});
  }
  function a() {
    n?.abort(), n = null;
  }
  return { capabilities: t, request: s, abort: a };
}
function Zo(e, t) {
  const n = N([]), o = N(!1), s = N(""), a = $(() => n.value.flatMap((r) => r.descriptor ? [r.descriptor] : []));
  async function d() {
    try {
      n.value = (await e.installedRequiredSetups()).filter((r) => !r.ready);
    } catch (r) {
      s.value = t(r, "The required setup status could not be read. Try again.");
    }
  }
  async function i() {
    if (!(o.value || !a.value.length)) {
      o.value = !0, s.value = "";
      try {
        await Cn(e, a.value);
      } catch (r) {
        s.value = `${t(r, "Required setup did not finish.")} Run the setup again, or continue and finish it later in Settings, Modules.`;
      }
      await d(), o.value = !1;
    }
  }
  return { pending: n, finishing: o, setupError: s, runnable: a, refreshSetups: d, finishSetups: i };
}
var Jo = `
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
`, ea = {
  root: {
    position: "relative"
  }
}, ta = {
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
}, na = De.extend({
  name: "toggleswitch",
  style: Jo,
  classes: ta,
  inlineStyles: ea
}), oa = {
  name: "BaseToggleSwitch",
  extends: Tn,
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
  style: na,
  provide: function() {
    return {
      $pcToggleSwitch: this,
      $parentInstance: this
    };
  }
}, Yt = {
  name: "ToggleSwitch",
  extends: oa,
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
      return dt({
        checked: this.checked,
        disabled: this.disabled,
        invalid: this.$invalid
      });
    }
  }
}, aa = ["data-p-checked", "data-p-disabled", "data-p"], sa = ["id", "checked", "tabindex", "disabled", "readonly", "aria-checked", "aria-labelledby", "aria-label", "aria-invalid"], ia = ["data-p"], ra = ["data-p"];
function la(e, t, n, o, s, a) {
  return l(), u("div", K({
    class: e.cx("root"),
    style: e.sx("root")
  }, a.getPTOptions("root"), {
    "data-p-checked": a.checked,
    "data-p-disabled": e.disabled,
    "data-p": a.dataP
  }), [c("input", K({
    id: e.inputId,
    type: "checkbox",
    role: "switch",
    class: [e.cx("input"), e.inputClass],
    style: e.inputStyle,
    checked: a.checked,
    tabindex: e.tabindex,
    disabled: e.disabled,
    readonly: e.readonly,
    "aria-checked": a.checked,
    "aria-labelledby": e.ariaLabelledby,
    "aria-label": e.ariaLabel,
    "aria-invalid": e.invalid || void 0,
    onFocus: t[0] || (t[0] = function() {
      return a.onFocus && a.onFocus.apply(a, arguments);
    }),
    onBlur: t[1] || (t[1] = function() {
      return a.onBlur && a.onBlur.apply(a, arguments);
    }),
    onChange: t[2] || (t[2] = function() {
      return a.onChange && a.onChange.apply(a, arguments);
    })
  }, a.getPTOptions("input")), null, 16, sa), c("div", K({
    class: e.cx("slider")
  }, a.getPTOptions("slider"), {
    "data-p": a.dataP
  }), [c("div", K({
    class: e.cx("handle")
  }, a.getPTOptions("handle"), {
    "data-p": a.dataP
  }), [Oe(e.$slots, "handle", {
    checked: a.checked
  })], 16, ra)], 16, ia)], 16, aa);
}
Yt.render = la;
const ca = ["aria-pressed", "aria-controls", "disabled"], da = { class: "obm-offer-icon" }, ua = { class: "obm-offer-copy" }, ba = { class: "obm-offer-title" }, pa = { class: "obm-offer-promise" }, fa = {
  key: 0,
  class: "obm-offer-hint"
}, ha = { class: "obm-offer-state" }, ga = ["id"], ma = ["aria-label"], va = { class: "obm-addon-copy" }, ya = { class: "obm-addon-title" }, wa = {
  key: 0,
  class: "obm-addon-desc"
}, ka = ["for"], $a = { class: "obm-addon-title" }, Ca = {
  key: 0,
  class: "obm-addon-desc"
}, Ta = ["id"], Sa = { class: "obm-choice-title" }, Aa = {
  key: 0,
  class: "obm-choice-desc"
}, xa = { class: "obm-choice-options" }, Ba = ["name", "value", "checked", "disabled", "onChange"], La = { key: 0 }, Ia = { class: "obm-choice-option is-later" }, Oa = ["name", "checked", "disabled", "onChange"], Ma = /* @__PURE__ */ ke({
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
    const n = e, o = t, s = $(() => mo(n.profile, n.selection, n.installed)), a = $(() => n.selection.offers.includes(n.profile.id)), d = $(() => n.profile.addons.length > 0 || n.profile.chooseOne.length > 0), i = $(() => ({ selected: "Selected", installed: "Installed", add: "Add" })[s.value]), r = $(() => ({
      selected: "tabler:circle-check-filled",
      installed: "tabler:circle-check",
      add: "tabler:circle-plus"
    })[s.value]), p = $(() => [
      ...n.profile.addons.map((m) => m.title || m.component),
      ...n.profile.chooseOne.map((m) => m.title)
    ].join(" · ")), g = $(() => `obm-offer-${n.profile.id}`);
    function k(m) {
      const b = Vt(m, n.capabilities);
      return b.available ? "" : b.reason === "checking" ? `Checking for a ${b.capability} model` : b.reason === "unchecked" ? `Could not check for a ${b.capability} model` : `Needs a ${b.capability} model`;
    }
    return (m, b) => (l(), u("li", {
      class: H(["obm-offer", [`is-${s.value}`, { "is-open": a.value }]])
    }, [
      c("button", {
        type: "button",
        class: "obm-offer-head",
        "aria-pressed": a.value,
        "aria-controls": d.value && a.value ? g.value : void 0,
        disabled: e.disabled,
        onClick: b[0] || (b[0] = (h) => o("toggle"))
      }, [
        c("span", da, [
          I(f(P), {
            icon: e.profile.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ]),
        c("span", ua, [
          c("span", ba, w(e.profile.title), 1),
          c("span", pa, w(e.profile.description), 1),
          d.value && !a.value ? (l(), u("span", fa, "Optional: " + w(p.value), 1)) : x("", !0)
        ]),
        c("span", ha, [
          I(f(P), {
            icon: r.value,
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          Y(" " + w(i.value), 1)
        ])
      ], 8, ca),
      d.value && a.value ? (l(), u("div", {
        key: 0,
        id: g.value,
        class: "obm-offer-body"
      }, [
        e.profile.addons.length ? (l(), u("ul", {
          key: 0,
          class: "obm-addons",
          "aria-label": `${e.profile.title} add-ons`
        }, [
          (l(!0), u(_, null, V(e.profile.addons, (h) => (l(), u("li", {
            key: h.component,
            class: "obm-addon"
          }, [
            f(je)(e.installed, h.component) ? (l(), u(_, { key: 0 }, [
              c("span", va, [
                c("span", ya, w(h.title || h.component), 1),
                h.description ? (l(), u("span", wa, w(h.description), 1)) : x("", !0)
              ]),
              b[1] || (b[1] = c("span", { class: "obm-tag is-installed kx-tag-sm" }, "Installed", -1))
            ], 64)) : (l(), u(_, { key: 1 }, [
              c("label", {
                class: "obm-addon-copy",
                for: `${g.value}-${h.component}`
              }, [
                c("span", $a, w(h.title || h.component), 1),
                h.description ? (l(), u("span", Ca, w(h.description), 1)) : x("", !0),
                k(h) ? (l(), u("span", {
                  key: 1,
                  id: `${g.value}-${h.component}-gate`,
                  class: "obm-tag is-gated kx-tag-sm"
                }, [
                  I(f(P), {
                    icon: "tabler:eye-off",
                    "aria-hidden": "true"
                  }),
                  Y(" " + w(k(h)), 1)
                ], 8, Ta)) : x("", !0)
              ], 8, ka),
              I(f(Yt), {
                "input-id": `${g.value}-${h.component}`,
                "model-value": f(Dt)(e.selection, e.profile.id, h.component) && !k(h),
                disabled: e.disabled || !!k(h),
                "aria-describedby": k(h) ? `${g.value}-${h.component}-gate` : void 0,
                "onUpdate:modelValue": (S) => o("addon", h.component)
              }, null, 8, ["input-id", "model-value", "disabled", "aria-describedby", "onUpdate:modelValue"])
            ], 64))
          ]))), 128))
        ], 8, ma)) : x("", !0),
        (l(!0), u(_, null, V(e.profile.chooseOne, (h) => (l(), u("fieldset", {
          key: h.id,
          class: "obm-choice"
        }, [
          c("legend", null, [
            c("span", Sa, w(h.title), 1),
            h.description ? (l(), u("span", Aa, w(h.description), 1)) : x("", !0)
          ]),
          c("div", xa, [
            (l(!0), u(_, null, V(h.options, (S) => (l(), u("label", {
              key: S.component,
              class: "obm-choice-option"
            }, [
              c("input", {
                type: "radio",
                name: `${g.value}-${h.id}`,
                value: S.component.toLowerCase(),
                checked: f(it)(e.selection, e.profile.id, h.id) === S.component.toLowerCase(),
                disabled: e.disabled,
                onChange: (B) => o("choose", h.id, S.component)
              }, null, 40, Ba),
              c("span", null, [
                Y(w(S.title || S.component) + " ", 1),
                S.description ? (l(), u("small", La, w(S.description), 1)) : x("", !0)
              ])
            ]))), 128)),
            c("label", Ia, [
              c("input", {
                type: "radio",
                name: `${g.value}-${h.id}`,
                value: "",
                checked: !f(it)(e.selection, e.profile.id, h.id),
                disabled: e.disabled,
                onChange: (S) => o("choose", h.id, null)
              }, null, 40, Oa),
              b[2] || (b[2] = c("span", null, "Choose later", -1))
            ])
          ])
        ]))), 128))
      ], 8, ga)) : x("", !0)
    ], 2));
  }
}), Na = { class: "obm-connections" }, Pa = { class: "obm-panel-intro" }, Ea = ["aria-labelledby"], Ra = ["id"], _a = { class: "obm-apps" }, za = { class: "obm-app-copy" }, Fa = { class: "obm-app-title" }, Ka = {
  key: 0,
  class: "obm-app-desc"
}, Va = {
  key: 0,
  class: "obm-tag is-installed kx-tag-sm"
}, Da = {
  key: 0,
  class: "obm-tag is-account kx-tag-sm"
}, ja = ["aria-pressed", "aria-label", "disabled", "onClick"], qa = /* @__PURE__ */ ke({
  __name: "OnboardConnections",
  props: {
    profiles: {},
    selection: {},
    installed: {},
    disabled: { type: Boolean }
  },
  emits: ["toggle"],
  setup(e, { emit: t }) {
    const n = e, o = t, s = $(() => {
      const d = [];
      for (const i of n.profiles) {
        const r = d.find((p) => p.title === i.group);
        r ? (r.apps.push(...i.packages), r.needsAccount ||= i.needsAccount) : d.push({ title: i.group, icon: i.icon, needsAccount: i.needsAccount, apps: [...i.packages] });
      }
      return d;
    });
    function a(d) {
      return n.selection.connections.includes(d.toLowerCase());
    }
    return (d, i) => (l(), u("div", Na, [
      c("p", Pa, [
        I(f(P), {
          icon: "tabler:plug",
          "aria-hidden": "true"
        }),
        i[0] || (i[0] = c("span", null, "Each app needs its own account. You connect it after you are in, from System → Modules. Pick any you want installed now.", -1))
      ]),
      (l(!0), u(_, null, V(s.value, (r, p) => (l(), u("section", {
        key: r.title,
        class: "obm-connection-group",
        "aria-labelledby": `obm-group-${p}`
      }, [
        c("h3", {
          id: `obm-group-${p}`
        }, [
          I(f(P), {
            icon: r.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          Y(" " + w(r.title), 1)
        ], 8, Ra),
        c("ul", _a, [
          (l(!0), u(_, null, V(r.apps, (g) => (l(), u("li", {
            key: g.component,
            class: "obm-app"
          }, [
            c("span", za, [
              c("span", Fa, w(g.title || g.component), 1),
              g.description ? (l(), u("span", Ka, w(g.description), 1)) : x("", !0)
            ]),
            f(je)(e.installed, g.component) ? (l(), u("span", Va, "Installed")) : (l(), u(_, { key: 1 }, [
              r.needsAccount ? (l(), u("span", Da, "Needs an account")) : x("", !0),
              c("button", {
                type: "button",
                class: H(["obm-app-add kx-btn sm", a(g.component) ? "kx-btn-soft" : "kx-btn-ghost"]),
                "aria-pressed": a(g.component),
                "aria-label": `${a(g.component) ? "Remove" : "Add"} ${g.title || g.component}`,
                disabled: e.disabled,
                onClick: (k) => o("toggle", g.component)
              }, [
                I(f(P), {
                  icon: a(g.component) ? "tabler:check" : "tabler:plus",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                Y(" " + w(a(g.component) ? "Added" : "Add"), 1)
              ], 10, ja)
            ], 64))
          ]))), 128))
        ])
      ], 8, Ea))), 128))
    ]));
  }
}), Ua = { class: "obm-browse" }, Wa = ["aria-busy"], Ha = { class: "obm-search" }, Ga = ["disabled"], Ya = ["disabled"], Xa = { class: "obm-browse-search" }, Qa = { class: "obm-browse-count" }, Za = {
  key: 0,
  class: "obm-tag-bar",
  role: "group",
  "aria-label": "Filter modules by tag"
}, Ja = ["aria-pressed"], es = ["aria-pressed", "onClick"], ts = { class: "obm-tag-count" }, ns = {
  key: 1,
  class: "obm-empty"
}, os = {
  key: 2,
  class: "obm-groups"
}, as = { class: "obm-group-head" }, ss = { class: "obm-package-list" }, is = { class: "obm-package-icon" }, rs = { class: "obm-package-body" }, ls = { class: "obm-package-title" }, cs = {
  key: 0,
  class: "obm-private"
}, ds = {
  key: 0,
  class: "obm-row-tags",
  "aria-label": "Package tags"
}, us = ["aria-pressed", "onClick"], bs = ["aria-pressed", "aria-label", "disabled", "title", "onClick"], ps = {
  key: 3,
  class: "obm-empty obm-empty-offline"
}, fs = {
  key: 4,
  class: "obm-empty"
}, hs = { key: 0 }, ze = 10, gs = /* @__PURE__ */ ke({
  __name: "OnboardBrowse",
  props: /* @__PURE__ */ vt({
    groups: {},
    tags: {},
    selectedTags: {},
    catalogError: {},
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
  emits: /* @__PURE__ */ vt(["recommend", "matchCatalog", "toggle", "toggleTag", "clearTags"], ["update:prompt", "update:query"]),
  setup(e, { emit: t }) {
    const n = e, o = gt(e, "prompt"), s = gt(e, "query"), a = t, d = N(!1), i = $(() => new Set(n.selectedTags.map(Me).filter(Boolean))), r = $(() => {
      if (d.value || n.tags.length <= ze) return n.tags;
      const m = n.tags.filter((B) => B.count >= 2), b = m.length >= 2 ? m.slice(0, ze) : n.tags.slice(0, ze), h = new Set(b.map((B) => B.tag)), S = n.tags.filter((B) => i.value.has(B.tag) && !h.has(B.tag));
      return [...b, ...S];
    }), p = $(() => Math.max(0, n.tags.length - r.value.length));
    function g(m) {
      return i.value.has(Me(m));
    }
    function k() {
      s.value = "", a("clearTags");
    }
    return (m, b) => (l(), u("div", Ua, [
      c("div", {
        class: "obm-prompt",
        "aria-busy": e.searching
      }, [
        b[9] || (b[9] = c("label", { for: "obm-need" }, "Recommend modules", -1)),
        c("div", Ha, [
          I(f(P), {
            icon: "tabler:sparkles",
            "aria-hidden": "true"
          }),
          oe(c("input", {
            id: "obm-need",
            "onUpdate:modelValue": b[0] || (b[0] = (h) => o.value = h),
            placeholder: "Describe what this workspace should do",
            onKeydown: b[1] || (b[1] = bn(pn((h) => a("recommend"), ["prevent"]), ["enter"]))
          }, null, 544), [
            [mt, o.value]
          ]),
          c("button", {
            type: "button",
            class: "kx-btn kx-btn-primary sm",
            disabled: e.searching || !e.canRecommend || e.disabled,
            onClick: b[2] || (b[2] = (h) => a("recommend"))
          }, [
            I(f(P), {
              icon: e.searching ? "tabler:loader-2" : "tabler:sparkles",
              class: H({ spin: e.searching }),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"]),
            Y(" " + w(e.searching ? "Finding modules…" : "Recommend"), 1)
          ], 8, Ga)
        ]),
        b[10] || (b[10] = c("span", null, "AI picks from available modules and adds them to your setup.", -1)),
        e.notice ? (l(), u("div", {
          key: 0,
          class: H(["obm-recommendation-result", `is-${e.notice.tone}`]),
          role: "status"
        }, [
          c("span", null, w(e.notice.message), 1),
          e.notice.tone === "warning" ? (l(), u("button", {
            key: 0,
            type: "button",
            disabled: e.disabled,
            onClick: b[3] || (b[3] = (h) => a("matchCatalog"))
          }, "Match catalog instead", 8, Ya)) : x("", !0)
        ], 2)) : x("", !0)
      ], 8, Wa),
      c("div", Xa, [
        I(f(P), {
          icon: "tabler:search",
          "aria-hidden": "true"
        }),
        oe(c("input", {
          "onUpdate:modelValue": b[4] || (b[4] = (h) => s.value = h),
          type: "search",
          placeholder: "Search modules",
          "aria-label": "Search available modules"
        }, null, 512), [
          [mt, s.value]
        ]),
        c("span", Qa, w(e.ready ? `${e.resultCount} available` : "Loading"), 1),
        s.value ? (l(), u("button", {
          key: 0,
          type: "button",
          "aria-label": "Clear package search",
          onClick: b[5] || (b[5] = (h) => s.value = "")
        }, [
          I(f(P), {
            icon: "tabler:x",
            "aria-hidden": "true"
          })
        ])) : x("", !0)
      ]),
      e.ready && e.tags.length ? (l(), u("div", Za, [
        c("button", {
          type: "button",
          class: H(["obm-tag-pill", { "is-active": e.selectedTags.length === 0 }]),
          "aria-pressed": e.selectedTags.length === 0,
          onClick: b[6] || (b[6] = (h) => a("clearTags"))
        }, " All ", 10, Ja),
        (l(!0), u(_, null, V(r.value, (h) => (l(), u("button", {
          key: h.tag,
          type: "button",
          class: H(["obm-tag-pill", { "is-active": g(h.tag) }]),
          "aria-pressed": g(h.tag),
          onClick: (S) => a("toggleTag", h.tag)
        }, [
          c("span", null, w(h.label), 1),
          c("span", ts, w(h.count), 1)
        ], 10, es))), 128)),
        p.value > 0 ? (l(), u("button", {
          key: 0,
          type: "button",
          class: "obm-tag-pill obm-tag-more",
          "aria-expanded": !1,
          onClick: b[7] || (b[7] = (h) => d.value = !0)
        }, " +" + w(p.value) + " more ", 1)) : d.value && e.tags.length > ze ? (l(), u("button", {
          key: 1,
          type: "button",
          class: "obm-tag-pill obm-tag-more",
          "aria-expanded": !0,
          onClick: b[8] || (b[8] = (h) => d.value = !1)
        }, " Fewer tags ")) : x("", !0)
      ])) : x("", !0),
      e.ready ? e.groups.length ? (l(), u("div", os, [
        (l(!0), u(_, null, V(e.groups, (h) => (l(), u("section", {
          key: h.id,
          class: "obm-group"
        }, [
          c("div", as, [
            I(f(P), {
              icon: h.private ? "tabler:lock" : h.id === "official" ? "tabler:rosette-discount-check" : "tabler:packages",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            c("h3", null, w(h.title), 1),
            c("span", null, w(h.modules.length), 1)
          ]),
          c("ul", ss, [
            (l(!0), u(_, null, V(h.modules, (S) => (l(), u("li", {
              key: f(X)(S),
              class: "obm-package-row",
              style: Ot({ "--module-accent": f(Sn)(S) })
            }, [
              c("div", is, [
                I(f(P), {
                  icon: f(An)(S),
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              c("div", rs, [
                c("div", ls, [
                  c("strong", null, w(f(J)(S)), 1),
                  f(pe)(S) ? (l(), u("span", cs, "private")) : x("", !0)
                ]),
                c("code", null, w(f(X)(S)), 1),
                c("p", null, w(S.description || "No description provided."), 1),
                f(xt)(S).length ? (l(), u("div", ds, [
                  (l(!0), u(_, null, V(f(xt)(S), (B) => (l(), u("button", {
                    key: B.tag,
                    type: "button",
                    class: H(["obm-row-tag", { "is-active": g(B.tag) }]),
                    "aria-pressed": g(B.tag),
                    onClick: (te) => a("toggleTag", B.tag)
                  }, w(B.label), 11, us))), 128))
                ])) : x("", !0)
              ]),
              c("button", {
                type: "button",
                class: H(["kx-btn sm", e.isPicked(S) ? "kx-btn-soft" : "kx-btn-ghost"]),
                "aria-pressed": e.isPicked(S),
                "aria-label": `${e.isPicked(S) ? "Remove" : "Add"} ${f(J)(S)}`,
                disabled: e.disabled || e.pickedElsewhere(S),
                title: e.pickedElsewhere(S) ? "Chosen on another tab. Change it there." : void 0,
                onClick: (B) => a("toggle", S)
              }, [
                I(f(P), {
                  icon: e.isPicked(S) ? "tabler:check" : "tabler:plus",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                Y(" " + w(e.pickedElsewhere(S) ? "Selected" : e.isPicked(S) ? "Added" : "Add"), 1)
              ], 10, bs)
            ], 4))), 128))
          ])
        ]))), 128))
      ])) : e.catalogError && !s.value && !e.selectedTags.length ? (l(), u("div", ps, [
        I(f(P), {
          icon: "tabler:cloud-off",
          "aria-hidden": "true"
        }),
        b[12] || (b[12] = c("strong", null, "Hub catalog is unavailable right now", -1)),
        b[13] || (b[13] = c("span", null, "You can finish setup now and add plugins anytime from System → Modules.", -1))
      ])) : (l(), u("div", fs, [
        I(f(P), {
          icon: "tabler:package-off",
          "aria-hidden": "true"
        }),
        c("strong", null, w(s.value || e.selectedTags.length ? "No modules match these filters" : "Everything available is already installed"), 1),
        s.value || e.selectedTags.length ? (l(), u("span", hs, "Try another keyword, remove a tag filter, or clear all filters.")) : x("", !0),
        s.value || e.selectedTags.length ? (l(), u("button", {
          key: 1,
          type: "button",
          class: "kx-btn kx-btn-ghost sm",
          onClick: k
        }, " Clear filters ")) : x("", !0)
      ])) : (l(), u("div", ns, [
        I(f(P), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        b[11] || (b[11] = c("span", null, "Loading the Hub catalog", -1))
      ]))
    ]));
  }
}), ms = { class: "obm-review-head" }, vs = {
  class: "obm-review-summary",
  "aria-live": "polite"
}, ys = ["aria-expanded", "aria-label"], ws = ["aria-valuenow"], ks = {
  id: "obm-review-details",
  class: "obm-review-details"
}, $s = {
  key: 0,
  class: "obm-review-block",
  "aria-label": "Already included"
}, Cs = { class: "obm-review-included" }, Ts = {
  key: 1,
  class: "obm-review-block",
  "aria-label": "Install progress"
}, Ss = {
  key: 0,
  class: "obm-review-note is-warn",
  role: "status"
}, As = { class: "obm-review-list" }, xs = ["title"], Bs = { class: "obm-review-label" }, Ls = { key: 1 }, Is = {
  key: 2,
  class: "obm-review-block",
  "aria-label": "Packages that will install"
}, Os = {
  key: 0,
  class: "obm-review-list"
}, Ms = { class: "obm-review-name" }, Ns = {
  key: 1,
  class: "obm-review-empty"
}, Ps = {
  key: 3,
  class: "obm-review-block is-missing",
  "aria-label": "Not available"
}, Es = { class: "obm-review-list" }, Rs = { class: "obm-review-name" }, _s = {
  key: 4,
  class: "obm-review-block",
  "aria-label": "Required setup"
}, zs = {
  key: 0,
  class: "obm-review-error",
  role: "alert"
}, Fs = {
  key: 1,
  class: "obm-review-list"
}, Ks = { class: "obm-review-name" }, Vs = ["disabled"], Ds = {
  key: 5,
  class: "obm-review-note is-warn",
  role: "status"
}, js = {
  key: 1,
  class: "obm-review-note",
  role: "status"
}, qs = ["disabled"], Us = {
  key: 2,
  class: "obm-review-foot"
}, Ws = /* @__PURE__ */ ke({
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
    const n = e, o = t, s = N(!1), a = $(() => n.rows.filter((k) => k.availability !== "unavailable")), d = $(() => n.rows.filter((k) => k.availability === "unavailable")), i = $(() => n.total ? Math.round(n.completed / n.total * 100) : 0), r = $(() => n.running || n.total ? `${n.completed} of ${n.total} installed` : a.value.length ? `${a.value.length} module${a.value.length === 1 ? "" : "s"} will install` : "Nothing new to install"), p = {
      pending: "tabler:clock",
      installing: "tabler:loader-2",
      installed: "tabler:circle-check-filled",
      failed: "tabler:alert-circle"
    }, g = {
      pending: "Waiting",
      installing: "Installing",
      installed: "Installed",
      failed: "Failed"
    };
    return (k, m) => (l(), u("aside", {
      class: H(["obm-review", { "is-expanded": s.value }]),
      "aria-labelledby": "obm-review-title"
    }, [
      c("div", ms, [
        m[4] || (m[4] = c("h2", { id: "obm-review-title" }, "Your setup", -1)),
        c("span", vs, w(r.value), 1),
        c("button", {
          type: "button",
          class: "obm-review-toggle kx-iconbtn sm",
          "aria-expanded": s.value,
          "aria-controls": "obm-review-details",
          "aria-label": s.value ? "Hide setup details" : "Show setup details",
          onClick: m[0] || (m[0] = (b) => s.value = !s.value)
        }, [
          I(f(P), {
            icon: s.value ? "tabler:chevron-down" : "tabler:chevron-up",
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ], 8, ys)
      ]),
      e.running || e.total ? (l(), u("div", {
        key: 0,
        class: "obm-review-progress",
        role: "progressbar",
        "aria-label": "Package installation progress",
        "aria-valuemin": "0",
        "aria-valuemax": "100",
        "aria-valuenow": i.value
      }, [
        c("span", {
          style: Ot({ width: `${i.value}%` })
        }, null, 4)
      ], 8, ws)) : x("", !0),
      c("div", ks, [
        e.included.length ? (l(), u("section", $s, [
          m[5] || (m[5] = c("h3", null, "Already included", -1)),
          c("p", Cs, w(e.included.join(", ")), 1)
        ])) : x("", !0),
        e.ledger.length ? (l(), u("section", Ts, [
          c("h3", null, w(e.running ? "Installing" : e.interrupted ? "Install stopped" : "Install results"), 1),
          e.interrupted ? (l(), u("p", Ss, "The install stopped before it finished. Resume it to install the rest.")) : x("", !0),
          c("ul", As, [
            (l(!0), u(_, null, V(e.ledger, (b) => (l(), u("li", {
              key: b.component,
              class: H(`is-${b.status}`)
            }, [
              I(f(P), {
                icon: p[b.status],
                class: H({ spin: b.status === "installing" && !e.interrupted }),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              c("span", {
                class: "obm-review-name",
                title: b.label
              }, [
                c("span", Bs, w(b.label), 1)
              ], 8, xs),
              b.needsSettings ? (l(), u("button", {
                key: 0,
                type: "button",
                class: "kx-btn kx-btn-secondary sm obm-review-settings",
                onClick: m[1] || (m[1] = (h) => o("openModules"))
              }, " Open Modules ")) : (l(), u("em", Ls, w(g[b.status]), 1)),
              b.status === "failed" ? (l(), be(xn, {
                key: 2,
                code: b.code,
                detail: b.detail,
                missing: b.missing
              }, null, 8, ["code", "detail", "missing"])) : x("", !0)
            ], 2))), 128))
          ])
        ])) : (l(), u("section", Is, [
          m[6] || (m[6] = c("h3", null, "Will install", -1)),
          a.value.length ? (l(), u("ul", Os, [
            (l(!0), u(_, null, V(a.value, (b) => (l(), u("li", {
              key: b.component
            }, [
              I(f(P), {
                icon: "tabler:package",
                "aria-hidden": "true"
              }),
              c("span", Ms, w(b.label), 1)
            ]))), 128))
          ])) : (l(), u("p", Ns, "Pick a use case, an app, or a module."))
        ])),
        d.value.length ? (l(), u("section", Ps, [
          m[7] || (m[7] = c("h3", null, "Not found in the Hub catalog", -1)),
          c("ul", Es, [
            (l(!0), u(_, null, V(d.value, (b) => (l(), u("li", {
              key: b.component
            }, [
              I(f(P), {
                icon: "tabler:alert-triangle",
                "aria-hidden": "true"
              }),
              c("span", Rs, [
                Y(w(b.label), 1),
                c("small", null, w(b.component) + " will not install", 1)
              ])
            ]))), 128))
          ])
        ])) : x("", !0),
        e.setups.length || e.setupError ? (l(), u("section", _s, [
          m[8] || (m[8] = c("h3", null, "Required setup", -1)),
          e.setupError ? (l(), u("p", zs, w(e.setupError), 1)) : x("", !0),
          e.setups.length ? (l(), u("ul", Fs, [
            (l(!0), u(_, null, V(e.setups, (b) => (l(), u("li", {
              key: b.requirement
            }, [
              I(f(P), {
                icon: e.finishingSetups ? "tabler:loader-2" : "tabler:settings",
                class: H({ spin: e.finishingSetups }),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              c("span", Ks, [
                Y(w(b.title), 1),
                c("small", null, w(b.error || b.descriptor || b.requirement), 1)
              ])
            ]))), 128))
          ])) : x("", !0),
          e.canFinishSetups ? (l(), u("button", {
            key: 2,
            type: "button",
            class: "kx-btn kx-btn-secondary obm-review-setup",
            disabled: e.finishingSetups || e.running,
            onClick: m[2] || (m[2] = (b) => o("finishSetups"))
          }, [
            I(f(P), {
              icon: e.finishingSetups ? "tabler:loader-2" : "tabler:player-play",
              class: H({ spin: e.finishingSetups }),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"]),
            Y(" " + w(e.finishingSetups ? "Running setup" : "Finish setup"), 1)
          ], 8, Vs)) : x("", !0)
        ])) : x("", !0),
        e.notice ? (l(), u("p", Ds, w(e.notice), 1)) : x("", !0)
      ]),
      e.checking ? (l(), u("p", js, [
        I(f(P), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        m[9] || (m[9] = Y(" Checking the Hub catalog ", -1))
      ])) : x("", !0),
      c("button", {
        type: "button",
        class: "obm-review-action kx-btn kx-btn-primary",
        disabled: e.action.disabled,
        onClick: m[3] || (m[3] = (b) => o("action"))
      }, [
        I(f(P), {
          icon: e.action.icon,
          class: H({ spin: e.running }),
          "aria-hidden": "true"
        }, null, 8, ["icon", "class"]),
        Y(" " + w(e.action.label), 1)
      ], 8, qs),
      a.value.length && !e.total ? (l(), u("p", Us, "Nothing installs until you confirm.")) : x("", !0)
    ], 2));
  }
}), Hs = { class: "obm" }, Gs = {
  key: 0,
  class: "obm-error",
  role: "alert"
}, Ys = {
  key: 1,
  class: "obm-note"
}, Xs = { class: "obm-layout" }, Qs = { class: "obm-main" }, Zs = {
  id: "obm-panel-offers",
  role: "tabpanel",
  "aria-label": "Use cases",
  class: "obm-panel"
}, Js = {
  key: 0,
  class: "obm-offers",
  "aria-hidden": "true"
}, ei = {
  key: 1,
  class: "obm-offers",
  "aria-label": "Offers"
}, ti = {
  key: 2,
  class: "obm-explore-tags",
  "aria-label": "Explore plugins by tag"
}, ni = { class: "obm-explore-tags-head" }, oi = { class: "obm-explore-tags-list" }, ai = ["onClick"], si = { class: "obm-tag-count" }, ii = {
  id: "obm-panel-connections",
  role: "tabpanel",
  "aria-label": "Apps",
  class: "obm-panel"
}, ri = {
  id: "obm-panel-browse",
  role: "tabpanel",
  "aria-label": "Browse all",
  class: "obm-panel"
}, li = { class: "obm-foot" }, fi = /* @__PURE__ */ ke({
  __name: "OnboardRecommendations",
  setup(e) {
    const t = lo(), n = Ln(ot), o = N(""), s = N(""), a = N([]), d = N("offers"), i = N(Kt()), r = Go({ hub: n, prompt: o, browseQuery: s, selectedTags: a }), {
      profilesLoading: p,
      profileError: g,
      error: k,
      catalogReady: m,
      catalogError: b,
      profiles: h,
      installed: S,
      installedState: B,
      tokens: te,
      catalogTags: se,
      catalogGroups: he,
      matchingGroups: ie,
      browseGroups: Q,
      browseResultCount: $e,
      workspaceComponents: M,
      apiMessage: E,
      candidateKey: j,
      candidateById: q,
      queuedLabel: G,
      availability: ee,
      mergeCandidates: ge,
      loadInstalled: ne,
      load: Ce
    } = r, me = $(() => se.value.slice(0, 7)), Te = Qo(t), re = Te.capabilities, W = $(() => h.value.filter((y) => y.placement === "offer")), Se = $(() => h.value.filter((y) => y.placement === "connection")), qe = $(() => h.value.filter((y) => y.placement === "included")), Ue = $(() => Se.value.reduce((y, C) => y + C.packages.length, 0)), Ae = $(() => vo(h.value, i.value, B.value, re.value)), le = $(() => Ae.value.map((y) => ({
      component: y.component,
      label: y.title || G(y.component),
      availability: ee(y.component)
    }))), Ne = $(() => new Map(Ae.value.map((y) => [y.component.toLowerCase(), y.parameters]))), Z = Bn(n, S, E), { run: ce, rows: We, failed: Pe, completed: xe, running: Ee, interrupted: v, starting: T } = Z, A = Zo(n, E), { pending: O, finishing: z, setupError: He, runnable: Ge, finishSetups: Ye } = A, pt = Yo({
      hub: n,
      emit: t,
      prompt: o,
      tokens: te,
      catalogGroups: he,
      matchingGroups: ie,
      workspaceComponents: M,
      mergeCandidates: ge,
      addQueued: (y) => ye(go(i.value, y.map(ft))),
      isSelected: (y) => i.value.extras.some((C) => C.toLowerCase() === ft(y).toLowerCase()),
      apiMessage: E,
      error: k
    }), { searching: Xt, recommendationNotice: Qt, recommend: Zt, matchCatalog: Jt } = pt, de = $(() => Ee.value || T.value), Xe = N(null), ve = $(() => !!ce.value?.id && (ce.value.status === "running" || Xe.value !== ce.value.id)), Qe = $(() => ve.value ? We.value.map((y) => ({ ...y, label: G(y.component) })) : []), Be = $(() => le.value.filter((y) => y.availability !== "unavailable")), en = $(() => {
      if (de.value) return { label: "Installing…", icon: "tabler:loader-2", disabled: !0 };
      if (ve.value && v.value) return { label: "Resume install", icon: "tabler:player-play", disabled: !1 };
      if (ve.value && Pe.value.length) return { label: "Retry failed", icon: "tabler:refresh", disabled: !1 };
      if (Be.value.length) {
        const y = Be.value.length, C = Be.value.some((L) => L.availability === "checking");
        return { label: `Install ${y} module${y === 1 ? "" : "s"}`, icon: "tabler:download", disabled: C };
      }
      return { label: "Continue", icon: "tabler:arrow-right", disabled: p.value };
    });
    function ft(y) {
      const C = q(y);
      return C ? X(C).trim() : y;
    }
    function ye(y) {
      de.value || (i.value = y, ce.value?.id && (Xe.value = ce.value.id));
    }
    async function tn() {
      de.value || (Xe.value = null, await Z.start(Be.value.map((y) => {
        const C = Ne.value.get(y.component.toLowerCase());
        return C?.length ? { component: y.component, parameters: C } : { component: y.component };
      })));
    }
    yt(xe, () => {
      ne();
    }), yt(Ee, (y, C) => {
      C && !y && A.refreshSetups();
    });
    function nn() {
      const y = yo(h.value, i.value);
      t("done", {
        status: xe.value === 0 && y.length === 0 ? "skipped" : "completed",
        installed_count: xe.value,
        ...y.length === 1 ? { profile: y[0] } : {},
        ...y.length ? { profiles: y } : {}
      });
    }
    function on() {
      ve.value && v.value ? Z.resume() : ve.value && Pe.value.length ? Z.retry() : Be.value.length ? tn() : nn();
    }
    function ht(y) {
      const C = j(y);
      return Ae.value.find((L) => L.component.toLowerCase() === C)?.source ?? null;
    }
    function an(y) {
      return ht(y) !== null;
    }
    function sn(y) {
      const C = ht(y);
      return C !== null && C !== "extra";
    }
    function rn(y) {
      const C = y.trim().toLowerCase();
      C && (a.value = a.value.includes(C) ? a.value.filter((L) => L !== C) : [...a.value, C]);
    }
    function ln() {
      a.value = [];
    }
    function cn(y) {
      const C = y.trim().toLowerCase();
      C && (a.value = [C], s.value = "", d.value = "browse");
    }
    async function dn() {
      await Ce(), i.value = co(h.value), Te.request(W.value.flatMap((y) => y.addons.flatMap((C) => C.needsModel ? [C.needsModel] : [])));
    }
    return fn(() => {
      dn(), Z.refresh(), A.refreshSetups();
    }), hn(() => {
      pt.abort(), Te.abort();
    }), (y, C) => (l(), u("div", Hs, [
      f(k) || f(Z).error.value ? (l(), u("div", Gs, [
        I(f(P), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        c("span", null, w(f(k) || f(Z).error.value), 1)
      ])) : x("", !0),
      f(g) ? (l(), u("div", Ys, [
        I(f(P), {
          icon: "tabler:info-circle",
          "aria-hidden": "true"
        }),
        c("span", null, w(f(g)), 1)
      ])) : x("", !0),
      c("div", Xs, [
        c("div", Qs, [
          I(ro, {
            value: d.value,
            label: "Ways to choose modules",
            items: [
              { value: "offers", label: "Use cases", count: W.value.length, controls: "obm-panel-offers" },
              { value: "connections", label: "Apps", count: Ue.value, controls: "obm-panel-connections" },
              { value: "browse", label: "Browse all", controls: "obm-panel-browse" }
            ],
            "onUpdate:value": C[0] || (C[0] = (L) => d.value = L)
          }, null, 8, ["value", "items"]),
          oe(c("div", Zs, [
            f(p) ? (l(), u("ul", Js, [
              (l(), u(_, null, V(4, (L) => c("li", {
                key: L,
                class: "obm-offer is-skeleton km-skel"
              })), 64))
            ])) : (l(), u("ul", ei, [
              (l(!0), u(_, null, V(W.value, (L) => (l(), be(Ma, {
                key: L.id,
                profile: L,
                selection: i.value,
                installed: f(B),
                capabilities: f(re),
                disabled: de.value,
                onToggle: (Le) => ye(f(uo)(i.value, L.id)),
                onAddon: (Le) => ye(f(bo)(i.value, L.id, Le)),
                onChoose: (Le, un) => ye(f(po)(i.value, L.id, Le, un))
              }, null, 8, ["profile", "selection", "installed", "capabilities", "disabled", "onToggle", "onAddon", "onChoose"]))), 128))
            ])),
            f(m) && me.value.length ? (l(), u("section", ti, [
              c("div", ni, [
                I(f(P), {
                  icon: "tabler:tags",
                  "aria-hidden": "true"
                }),
                C[6] || (C[6] = c("h3", null, "Explore by tag", -1)),
                C[7] || (C[7] = c("span", null, "Live from the catalog", -1))
              ]),
              c("div", oi, [
                (l(!0), u(_, null, V(me.value, (L) => (l(), u("button", {
                  key: L.tag,
                  type: "button",
                  class: "obm-tag-pill",
                  onClick: (Le) => cn(L.tag)
                }, [
                  c("span", null, w(L.label), 1),
                  c("span", si, w(L.count), 1)
                ], 8, ai))), 128))
              ])
            ])) : x("", !0)
          ], 512), [
            [Ze, d.value === "offers"]
          ]),
          oe(c("div", ii, [
            I(qa, {
              profiles: Se.value,
              selection: i.value,
              installed: f(B),
              disabled: de.value,
              onToggle: C[1] || (C[1] = (L) => ye(f(fo)(i.value, L)))
            }, null, 8, ["profiles", "selection", "installed", "disabled"])
          ], 512), [
            [Ze, d.value === "connections"]
          ]),
          oe(c("div", ri, [
            I(gs, {
              prompt: o.value,
              "onUpdate:prompt": C[2] || (C[2] = (L) => o.value = L),
              query: s.value,
              "onUpdate:query": C[3] || (C[3] = (L) => s.value = L),
              groups: f(Q),
              tags: f(se),
              "selected-tags": a.value,
              "catalog-error": f(b),
              "result-count": f($e),
              ready: f(m),
              searching: f(Xt),
              "can-recommend": f(te).length > 0,
              notice: f(Qt),
              disabled: de.value,
              "is-picked": an,
              "picked-elsewhere": sn,
              onRecommend: f(Zt),
              onMatchCatalog: f(Jt),
              onToggle: C[4] || (C[4] = (L) => ye(f(ho)(i.value, f(X)(L)))),
              onToggleTag: rn,
              onClearTags: ln
            }, null, 8, ["prompt", "query", "groups", "tags", "selected-tags", "catalog-error", "result-count", "ready", "searching", "can-recommend", "notice", "disabled", "onRecommend", "onMatchCatalog"])
          ], 512), [
            [Ze, d.value === "browse"]
          ]),
          c("div", li, [
            c("button", {
              type: "button",
              class: "obm-back",
              onClick: C[5] || (C[5] = (L) => f(t)("back", void 0))
            }, "‹ Back")
          ])
        ]),
        I(Ws, {
          included: qe.value.map((L) => L.title),
          rows: le.value,
          checking: !f(m),
          notice: f(b),
          running: de.value,
          interrupted: ve.value && f(v),
          ledger: Qe.value,
          completed: Qe.value.filter((L) => L.status === "installed").length,
          total: Qe.value.length,
          action: en.value,
          setups: f(O),
          "setup-error": f(He),
          "finishing-setups": f(z),
          "can-finish-setups": f(Ge).length > 0,
          onAction: on,
          onOpenModules: f(Z).openModules,
          onFinishSetups: f(Ye)
        }, null, 8, ["included", "rows", "checking", "notice", "running", "interrupted", "ledger", "completed", "total", "action", "setups", "setup-error", "finishing-setups", "can-finish-setups", "onOpenModules", "onFinishSetups"])
      ])
    ]));
  }
});
export {
  fi as default
};
//# sourceMappingURL=OnboardRecommendations-C3LRzFD4.js.map
