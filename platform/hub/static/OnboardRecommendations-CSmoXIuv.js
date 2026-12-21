import { mergeProps as R, resolveDirective as Ct, withDirectives as ae, openBlock as d, createBlock as ue, resolveDynamicComponent as Ze, withCtx as Ne, renderSlot as Te, normalizeClass as Y, createElementBlock as b, createElementVNode as c, createCommentVNode as T, defineComponent as ke, unref as f, createVNode as B, Fragment as F, renderList as H, createTextVNode as G, toDisplayString as $, ref as M, computed as C, useModel as ut, withKeys as en, withModifiers as tn, vModelText as bt, normalizeStyle as St, mergeModels as pt, watch as ft, onMounted as nn, onBeforeUnmount as on, vShow as Ge } from "vue";
import { Icon as I } from "@iconify/vue";
import { api as Je } from "@wippy-fe/proxy";
import { B as Re, R as At, c as st, f as it, p as an, d as sn, Q as Me, z as Ee, s as Tt, o as Ye, T as rn, C as ln, K as Pe, j as cn, V as ht, A as dn } from "./wc-runtime-D9o8nEJ7.js";
import { g as se, m as be, b as J, w as xt, H as un, a as X, G as bn, s as pn, z as fn, y as hn, _ as mn, u as gn, v as vn } from "./InstallFailure.vue_vue_type_script_setup_true_lang-Bndac96o.js";
var yn = {
  root: function(t) {
    var n = t.instance, o = t.props;
    return ["p-tab", {
      "p-tab-active": n.active,
      "p-disabled": o.disabled
    }];
  }
}, wn = Re.extend({
  name: "tab",
  classes: yn
}), kn = {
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
  style: wn,
  provide: function() {
    return {
      $pcTab: this,
      $parentInstance: this
    };
  }
}, Bt = {
  name: "Tab",
  extends: kn,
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
      return o ? Me(o, "data-p-disabled") || Me(o, "data-pc-section") === "activebar" ? this.findNextTab(o) : Ee(o, '[data-pc-name="tab"]') : null;
    },
    findPrevTab: function(t) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1, o = n ? t : t.previousElementSibling;
      return o ? Me(o, "data-p-disabled") || Me(o, "data-pc-section") === "activebar" ? this.findPrevTab(o) : Ee(o, '[data-pc-name="tab"]') : null;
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
      sn(n), this.scrollInView(n);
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
      return an((t = this.$pcTabs) === null || t === void 0 ? void 0 : t.d_value, this.value);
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
      return R(this.asAttrs, this.a11yAttrs, this.ptmi("root", this.ptParams));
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
    ripple: At
  }
};
function $n(e, t, n, o, a, s) {
  var r = Ct("ripple");
  return e.asChild ? Te(e.$slots, "default", {
    key: 1,
    dataP: s.dataP,
    class: Y(e.cx("root")),
    active: s.active,
    a11yAttrs: s.a11yAttrs,
    onClick: s.onClick
  }) : ae((d(), ue(Ze(e.as), R({
    key: 0,
    class: e.cx("root"),
    "data-p": s.dataP,
    onClick: s.onClick
  }, s.attrs), {
    default: Ne(function() {
      return [Te(e.$slots, "default")];
    }),
    _: 3
  }, 16, ["class", "data-p", "onClick"])), [[r]]);
}
Bt.render = $n;
var Lt = {
  name: "ChevronLeftIcon",
  extends: Tt
};
function Cn(e) {
  return xn(e) || Tn(e) || An(e) || Sn();
}
function Sn() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function An(e, t) {
  if (e) {
    if (typeof e == "string") return et(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? et(e, t) : void 0;
  }
}
function Tn(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function xn(e) {
  if (Array.isArray(e)) return et(e);
}
function et(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
  return o;
}
function Bn(e, t, n, o, a, s) {
  return d(), b("svg", R({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Cn(t[0] || (t[0] = [c("path", {
    d: "M9.61296 13C9.50997 13.0005 9.40792 12.9804 9.3128 12.9409C9.21767 12.9014 9.13139 12.8433 9.05902 12.7701L3.83313 7.54416C3.68634 7.39718 3.60388 7.19795 3.60388 6.99022C3.60388 6.78249 3.68634 6.58325 3.83313 6.43628L9.05902 1.21039C9.20762 1.07192 9.40416 0.996539 9.60724 1.00012C9.81032 1.00371 10.0041 1.08597 10.1477 1.22959C10.2913 1.37322 10.3736 1.56698 10.3772 1.77005C10.3808 1.97313 10.3054 2.16968 10.1669 2.31827L5.49496 6.99022L10.1669 11.6622C10.3137 11.8091 10.3962 12.0084 10.3962 12.2161C10.3962 12.4238 10.3137 12.6231 10.1669 12.7701C10.0945 12.8433 10.0083 12.9014 9.91313 12.9409C9.81801 12.9804 9.71596 13.0005 9.61296 13Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Lt.render = Bn;
var It = {
  name: "ChevronRightIcon",
  extends: Tt
};
function Ln(e) {
  return Pn(e) || Mn(e) || On(e) || In();
}
function In() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function On(e, t) {
  if (e) {
    if (typeof e == "string") return tt(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? tt(e, t) : void 0;
  }
}
function Mn(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Pn(e) {
  if (Array.isArray(e)) return tt(e);
}
function tt(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
  return o;
}
function Nn(e, t, n, o, a, s) {
  return d(), b("svg", R({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Ln(t[0] || (t[0] = [c("path", {
    d: "M4.38708 13C4.28408 13.0005 4.18203 12.9804 4.08691 12.9409C3.99178 12.9014 3.9055 12.8433 3.83313 12.7701C3.68634 12.6231 3.60388 12.4238 3.60388 12.2161C3.60388 12.0084 3.68634 11.8091 3.83313 11.6622L8.50507 6.99022L3.83313 2.31827C3.69467 2.16968 3.61928 1.97313 3.62287 1.77005C3.62645 1.56698 3.70872 1.37322 3.85234 1.22959C3.99596 1.08597 4.18972 1.00371 4.3928 1.00012C4.59588 0.996539 4.79242 1.07192 4.94102 1.21039L10.1669 6.43628C10.3137 6.58325 10.3962 6.78249 10.3962 6.99022C10.3962 7.19795 10.3137 7.39718 10.1669 7.54416L4.94102 12.7701C4.86865 12.8433 4.78237 12.9014 4.68724 12.9409C4.59212 12.9804 4.49007 13.0005 4.38708 13Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
It.render = Nn;
var En = {
  root: "p-tablist",
  content: "p-tablist-content p-tablist-viewport",
  tabList: "p-tablist-tab-list",
  activeBar: "p-tablist-active-bar",
  prevButton: "p-tablist-prev-button p-tablist-nav-button",
  nextButton: "p-tablist-next-button p-tablist-nav-button"
}, _n = Re.extend({
  name: "tablist",
  classes: En
}), Rn = {
  name: "BaseTabList",
  extends: st,
  props: {},
  style: _n,
  provide: function() {
    return {
      $pcTabList: this,
      $parentInstance: this
    };
  }
}, Ot = {
  name: "TabList",
  extends: Rn,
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
      t.scrollLeft = ht(t) ? -1 * l : l;
    },
    onNextButtonClick: function() {
      var t = this.$refs.content, n = this.getVisibleButtonWidths(), o = Ye(t) - n, a = Math.abs(t.scrollLeft), s = o * 0.8, r = a + s, l = t.scrollWidth - o, i = Math.min(r, l);
      t.scrollLeft = ht(t) ? -1 * i : i;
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
      var n = this.$refs.content, o = Ee(n, '[data-pc-name="tab"][data-p-active="true"]');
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
        var s = Ee(n, '[data-pc-name="tab"][data-p-active="true"]');
        this.$pcTabs.isVertical() ? (o.style.height = ln(s) + "px", o.style.top = Pe(s).top - Pe(a).top + "px") : (o.style.width = cn(s) + "px", o.style.left = Pe(s).left - Pe(a).left + "px");
      }
    },
    updateButtonState: function() {
      var t = this.$refs, n = t.list, o = t.content, a = o.scrollTop, s = o.scrollWidth, r = o.scrollHeight, l = o.offsetWidth, i = o.offsetHeight, u = Math.abs(o.scrollLeft), p = [Ye(o), rn(o)], w = p[0], g = p[1];
      this.$pcTabs.isVertical() ? (this.isPrevButtonEnabled = a !== 0, this.isNextButtonEnabled = n.offsetHeight >= i && parseInt(a) !== r - g) : (this.isPrevButtonEnabled = u !== 0, this.isNextButtonEnabled = n.offsetWidth >= l && parseInt(u) !== s - w);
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
    ChevronLeftIcon: Lt,
    ChevronRightIcon: It
  },
  directives: {
    ripple: At
  }
}, zn = ["data-p"], Kn = ["aria-label", "tabindex"], Fn = ["data-p"], Vn = ["aria-orientation"], Dn = ["aria-label", "tabindex"];
function qn(e, t, n, o, a, s) {
  var r = Ct("ripple");
  return d(), b("div", R({
    ref: "list",
    class: e.cx("root"),
    "data-p": s.dataP
  }, e.ptmi("root")), [s.showNavigators && a.isPrevButtonEnabled ? ae((d(), b("button", R({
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
  }), [(d(), ue(Ze(s.templates.previcon || "ChevronLeftIcon"), R({
    "aria-hidden": "true"
  }, e.ptm("prevIcon")), null, 16))], 16, Kn)), [[r]]) : T("", !0), c("div", R({
    ref: "content",
    class: e.cx("content"),
    onScroll: t[1] || (t[1] = function() {
      return s.onScroll && s.onScroll.apply(s, arguments);
    }),
    "data-p": s.dataP
  }, e.ptm("content")), [c("div", R({
    ref: "tabs",
    class: e.cx("tabList"),
    role: "tablist",
    "aria-orientation": s.$pcTabs.orientation || "horizontal"
  }, e.ptm("tabList")), [Te(e.$slots, "default"), c("span", R({
    ref: "inkbar",
    class: e.cx("activeBar"),
    role: "presentation",
    "aria-hidden": "true"
  }, e.ptm("activeBar")), null, 16)], 16, Vn)], 16, Fn), s.showNavigators && a.isNextButtonEnabled ? ae((d(), b("button", R({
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
  }), [(d(), ue(Ze(s.templates.nexticon || "ChevronRightIcon"), R({
    "aria-hidden": "true"
  }, e.ptm("nextIcon")), null, 16))], 16, Dn)), [[r]]) : T("", !0)], 16, zn);
}
Ot.render = qn;
var jn = `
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
}, Wn = Re.extend({
  name: "tabs",
  style: jn,
  classes: Un
}), Hn = {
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
  style: Wn,
  provide: function() {
    return {
      $pcTabs: this,
      $parentInstance: this
    };
  }
}, Mt = {
  name: "Tabs",
  extends: Hn,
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
function Gn(e, t, n, o, a, s) {
  return d(), b("div", R({
    class: e.cx("root")
  }, e.ptmi("root")), [Te(e.$slots, "default")], 16);
}
Mt.render = Gn;
const Yn = {
  key: 0,
  class: "kx-system-tab-count"
}, Xn = /* @__PURE__ */ ke({
  __name: "SystemTabs",
  props: {
    value: {},
    label: {},
    items: {}
  },
  emits: ["update:value"],
  setup(e) {
    return (t, n) => (d(), ue(f(Mt), {
      class: "kx-system-tabs",
      "data-kx-separator": "surface",
      value: e.value,
      "onUpdate:value": n[0] || (n[0] = (o) => t.$emit("update:value", String(o)))
    }, {
      default: Ne(() => [
        B(f(Ot), {
          pt: { tabList: { "aria-label": e.label } }
        }, {
          default: Ne(() => [
            (d(!0), b(F, null, H(e.items, (o) => (d(), ue(f(Bt), R({
              key: o.value,
              value: o.value
            }, { ref_for: !0 }, o.controls ? { "aria-controls": o.controls } : {}), {
              default: Ne(() => [
                G($(o.label), 1),
                o.count !== void 0 ? (d(), b("b", Yn, $(o.count), 1)) : T("", !0)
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
}), Qn = () => dn(), V = (e) => e.trim().toLowerCase();
function rt(e, t) {
  return e.includes(t) ? e.filter((n) => n !== t) : [...e, t];
}
function Pt() {
  return { offers: [], addons: {}, choices: {}, connections: [], extras: [] };
}
function Zn(e) {
  return {
    ...Pt(),
    offers: e.filter((t) => t.placement === "offer" && t.selected).map((t) => t.id)
  };
}
function Jn(e, t) {
  return { ...e, offers: rt(e.offers, t) };
}
function eo(e, t, n) {
  return {
    ...e,
    addons: { ...e.addons, [t]: rt(e.addons[t] || [], V(n)) }
  };
}
function to(e, t, n, o) {
  const a = { ...e.choices[t] || {} };
  return o ? a[n] = V(o) : delete a[n], { ...e, choices: { ...e.choices, [t]: a } };
}
function no(e, t) {
  return { ...e, connections: rt(e.connections, V(t)) };
}
function oo(e, t) {
  const n = t.trim(), o = e.extras.some((a) => V(a) === V(n));
  return {
    ...e,
    extras: o ? e.extras.filter((a) => V(a) !== V(n)) : [...e.extras, n]
  };
}
function ao(e, t) {
  const n = [...e.extras], o = new Set(n.map(V));
  for (const a of t) {
    const s = a.trim();
    !s || o.has(V(s)) || (o.add(V(s)), n.push(s));
  }
  return { ...e, extras: n };
}
function Nt(e, t) {
  if (!e.needsModel || t[e.needsModel] === !0) return { available: !0 };
  const n = t[e.needsModel], o = n === void 0 ? "checking" : n === null ? "unchecked" : "missing";
  return { available: !1, capability: e.needsModel, reason: o };
}
function Et(e, t, n) {
  return (e.addons[t] || []).includes(V(n));
}
function nt(e, t, n) {
  return e.choices[t]?.[n] || null;
}
function ze(e, t) {
  return e.known && e.keys.has(V(t));
}
function so(e, t, n) {
  return e.packages.length && e.packages.every((o) => ze(n, o.component)) ? "installed" : t.offers.includes(e.id) ? "selected" : "add";
}
function io(e, t, n, o) {
  const a = [], s = /* @__PURE__ */ new Set(), r = (i) => {
    const u = V(i.component);
    !u || s.has(u) || ze(n, i.component) || (s.add(u), a.push(i));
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
        Et(t, i.id, u.component) && Nt(u, o).available && r(l(u, "addon", i.id));
      for (const u of i.chooseOne) {
        const p = nt(t, i.id, u.id), w = u.options.find((g) => V(g.component) === p);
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
function ro(e, t) {
  return e.filter((n) => n.placement === "offer" && t.offers.includes(n.id) || n.placement === "connection" && n.packages.some((o) => t.connections.includes(V(o.component)))).map((n) => n.id);
}
function lo(e) {
  return new Set(e.filter((t) => t.placement === "administrator").flatMap((t) => t.packages.map((n) => V(n.component))));
}
const co = [
  { id: "connections", label: "Connect services", terms: ["connection", "integration", "oauth", "provider"] },
  { id: "automation", label: "Build automations", terms: ["automation", "workflow", "sync", "webhook"] },
  { id: "knowledge", label: "Give agents knowledge", terms: ["knowledge", "documents", "search", "memory"] },
  { id: "analysis", label: "Analyze data", terms: ["analysis", "data", "statistics", "reporting"] },
  { id: "crm", label: "Manage customer data", terms: ["crm", "contacts", "customers", "sales"] },
  { id: "agents", label: "Add agent capabilities", terms: ["agents", "tools", "skills", "mcp"] }
], ot = "kickside", uo = 60, _t = 100, bo = 240, po = 8, fo = 48, ho = 80, mo = /* @__PURE__ */ new Set([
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
function N(e) {
  return typeof e == "string" ? e.trim() : "";
}
function Ae(e, t) {
  return N(e).slice(0, t);
}
function go(e) {
  return e.slice(0, uo).map((t) => ({
    component: X(t).trim(),
    title: Ae(J(t), _t),
    description: Ae(t.description, bo),
    keywords: (t.keywords || []).slice(0, po).map((n) => Ae(String(n), fo)).filter(Boolean)
  })).filter((t) => t.component);
}
function vo(e, t, n) {
  const o = /* @__PURE__ */ new Map();
  for (const l of n) {
    const i = Ae(J(l), _t);
    if (i)
      for (const u of se(l)) o.has(u) || o.set(u, i);
  }
  const a = /* @__PURE__ */ new Map(), s = (l, i, u) => {
    const p = N(l), w = p.toLowerCase();
    if (!p) return;
    const g = o.get(w), h = Ae(i, 48), y = a.get(w);
    a.set(w, {
      component: p,
      ...g && g.toLowerCase() !== w || y?.title ? { title: g || y?.title } : {},
      ...h || y?.version ? { version: h || y?.version } : {},
      relationship: u === "root" || y?.relationship === "root" ? "root" : "transitive"
    });
  }, r = /* @__PURE__ */ new Set();
  for (const l of e) {
    if (l.installed === !1) {
      for (const i of se(l)) r.add(i);
      continue;
    }
    s(l.component, l.version, l.is_root === !1 ? "transitive" : "root");
  }
  for (const l of t) {
    const i = se({ module: l.name, name: l.name });
    if (l.installed === !1 || i.some((p) => r.has(p))) continue;
    const u = l.used_by_count ?? l.used_by?.length ?? 0;
    l.is_root !== !0 && l.transitive === !0 && u === 0 || s(
      l.name,
      l.version,
      l.is_root === !0 || l.transitive === !1 ? "root" : "transitive"
    );
  }
  return Array.from(a.values()).sort((l, i) => +(l.relationship === "transitive") - +(i.relationship === "transitive") || j(l.component, i.component)).slice(0, ho);
}
function j(e, t) {
  const n = e.trim().toLowerCase(), o = t.trim().toLowerCase();
  return n < o ? -1 : n > o ? 1 : 0;
}
function we(e) {
  const t = N(e.org);
  if (t) return t;
  if (typeof e.organization == "string") return e.organization.trim();
  if (e.organization && typeof e.organization == "object") {
    const o = e.organization;
    return N(o.slug) || N(o.name);
  }
  const n = X(e);
  return n.includes("/") ? n.split("/")[0] : "";
}
function yo(e) {
  return be(e) || we(e).toLowerCase() === ot;
}
function mt(e, t) {
  const n = /* @__PURE__ */ new Set();
  for (const a of e.toLowerCase().match(/[a-z0-9][a-z0-9_-]{2,}/g) || [])
    mo.has(a) || n.add(a);
  const o = new Set(Array.from(t, (a) => String(a)));
  for (const a of co)
    if (o.has(a.id))
      for (const s of a.terms) n.add(s);
  return Array.from(n);
}
function Rt(e) {
  return {
    component: X(e).toLowerCase(),
    title: J(e).toLowerCase(),
    description: N(e.description).toLowerCase(),
    keywords: new Set((e.keywords || []).map((t) => String(t).trim().toLowerCase()).filter(Boolean))
  };
}
function wo(e, t) {
  if (t.length === 0) return 1;
  const n = Rt(e);
  let o = 0;
  for (const a of t)
    n.keywords.has(a) && (o += 40), n.component.split(/[^a-z0-9]+/).includes(a) ? o += 28 : n.component.includes(a) && (o += 12), n.title.split(/[^a-z0-9]+/).includes(a) ? o += 24 : n.title.includes(a) && (o += 10), n.description.includes(a) && (o += 5);
  return o;
}
function ko(e, t = []) {
  const n = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set();
  for (const a of e) {
    const s = se(a);
    if (a.installed === !1) {
      for (const r of s) o.add(r);
      continue;
    }
    for (const r of s) n.add(r);
  }
  for (const a of t) {
    if (a.installed === !1) continue;
    const s = se({ module: a.name, name: a.name });
    if (!s.some((r) => o.has(r)))
      for (const r of s) n.add(r);
  }
  return n;
}
function $o(e, t) {
  const n = /* @__PURE__ */ new Map(), o = e.slice().sort((a, s) => {
    const r = se(a)[0] || "", l = se(s)[0] || "";
    return j(r, l) || Number(be(s)) - Number(be(a)) || j(we(a), we(s)) || j(J(a), J(s)) || j(N(a.description), N(s.description)) || j((a.keywords || []).map(String).sort(j).join("\0"), (s.keywords || []).map(String).sort(j).join("\0")) || _e(s.total_downloads) - _e(a.total_downloads) || j(N(a.type), N(s.type)) || j(N(a.latest_version), N(s.latest_version)) || j(N(a.id), N(s.id));
  });
  for (const a of o) {
    if (!xt(a) || un(a)) continue;
    const s = se(a), r = s[0];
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
function vt(e, t) {
  const n = Rt(e);
  return t.some((o) => n.keywords.has(o) || n.component.includes(o) || n.title.includes(o));
}
function Co(e, t, n = 3) {
  const o = [], a = /* @__PURE__ */ new Set(), r = e.flatMap((l) => l.modules).some((l) => vt(l, t));
  for (const l of e)
    for (const i of l.modules) {
      if (r && !vt(i, t)) continue;
      const u = X(i).trim(), p = u.toLowerCase();
      if (!(!u || a.has(p)) && (a.add(p), o.push(u), o.length >= n))
        return o;
    }
  return o;
}
function Xe(e, t) {
  return e.map((n) => ({ module: n, score: wo(n, t) })).filter((n) => t.length === 0 || n.score > 0).sort((n, o) => o.score - n.score || _e(o.module.total_downloads) - _e(n.module.total_downloads) || j(J(n.module), J(o.module)) || j(X(n.module), X(o.module))).map((n) => n.module);
}
function _e(e) {
  const t = Number(e);
  return Number.isFinite(t) ? t : 0;
}
function Qe(e, t, n) {
  const o = e.filter((u) => !be(u)), a = Xe(
    o.filter((u) => we(u).toLowerCase() === ot),
    t
  ), s = [];
  a.length && s.push({ id: "official", title: "Recommended by KickSide", modules: a, private: !1 });
  const r = /* @__PURE__ */ new Map(), l = n.slice().sort((u, p) => j(N(u.name), N(p.name)) || j(N(u.display_name), N(p.display_name)));
  for (const u of l) {
    const p = N(u.name).toLowerCase();
    p && !r.has(p) && r.set(p, u);
  }
  for (const [u, p] of Array.from(r.entries()).sort(([w], [g]) => j(w, g))) {
    const w = Xe(
      e.filter((g) => be(g) && we(g).toLowerCase() === u),
      t
    );
    w.length && s.push({
      id: `private:${u}`,
      title: `Private modules from ${N(p.display_name) || N(p.name)}`,
      modules: w,
      private: !0
    });
  }
  const i = Xe(
    o.filter((u) => we(u).toLowerCase() !== ot),
    t
  );
  return i.length && s.push({ id: "community", title: "Other available modules", modules: i, private: !1 }), s;
}
const zt = "kickside.hub:onboarding_profile", So = /^[a-z0-9][a-z0-9._-]*\/[a-z0-9][a-z0-9._-]*$/i, Kt = /^[a-z0-9][a-z0-9._-]*$/i, Ao = /* @__PURE__ */ new Set(["offer", "included", "connection", "administrator"]);
function pe(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function _(e, t) {
  return typeof e == "string" ? e.trim().slice(0, t) : "";
}
function de(e, t) {
  const n = e.trim().toLowerCase(), o = t.trim().toLowerCase();
  return n < o ? -1 : n > o ? 1 : 0;
}
function To(e) {
  const t = pe(e);
  return { ...pe(t.data), ...t };
}
function xo(e) {
  if (typeof e == "boolean") return e;
  if (typeof e == "number") return Number.isFinite(e) ? e : null;
  if (Array.isArray(e)) return e;
  if (e && typeof e == "object") return pe(e);
  const t = _(e, 500);
  return t || null;
}
function Bo(e) {
  if (!Array.isArray(e)) return [];
  const t = [], n = /* @__PURE__ */ new Set();
  for (const o of e) {
    const a = pe(o), s = _(a.name, 200), r = xo(a.value);
    !s || r === null || n.has(s) || (n.add(s), t.push({ name: s, value: r }));
  }
  return t;
}
function Lo(e) {
  const t = typeof e == "string" ? { component: e } : pe(e), n = _(t.component, 200);
  if (!So.test(n)) return null;
  const o = _(t.title, 100), a = _(t.description, 200), s = _(t.needs_model, 40), r = Bo(t.parameters);
  return {
    component: n,
    ...o ? { title: o } : {},
    ...a ? { description: a } : {},
    ...r.length ? { parameters: r } : {},
    ...Kt.test(s) ? { needsModel: s } : {}
  };
}
function at(e, t) {
  if (!Array.isArray(e)) return [];
  const n = [];
  for (const o of e) {
    const a = Lo(o), s = a?.component.toLowerCase();
    !a || !s || t.has(s) || (t.add(s), n.push(a));
  }
  return n;
}
function Ft(e) {
  return e.map(({ needsModel: t, ...n }) => n);
}
function Io(e, t) {
  if (!Array.isArray(e)) return [];
  const n = [], o = /* @__PURE__ */ new Set();
  for (const a of e) {
    const s = pe(a), r = _(s.id, 80), l = _(s.title, 100);
    if (!Kt.test(r) || !l || o.has(r)) continue;
    const i = Ft(at(s.options, t));
    i.length < 2 || (o.add(r), n.push({ id: r, title: l, description: _(s.description, 200), options: i }));
  }
  return n;
}
function Oo(e) {
  if (_(e.within, 80)) return "within";
  const t = _(e.placement, 40);
  return Ao.has(t) ? t : "offer";
}
function yt(e) {
  return [...e.packages, ...e.addons, ...e.chooseOne.flatMap((n) => n.options)].map((n) => `${n.component}\0${n.title || ""}\0${JSON.stringify(n.parameters || [])}`).join("");
}
function Mo(e) {
  if (!Array.isArray(e)) return [];
  const t = [];
  for (const o of e) {
    const a = To(o), s = pe(a.meta);
    if (s.type !== zt || s.private === !0 || a.enabled === !1) continue;
    const r = _(a.profile, 80) || _(a.key, 80) || _(a.id, 160), l = _(a.title, 100);
    if (!r || !l) continue;
    const i = Oo(a), u = /* @__PURE__ */ new Set(), p = Ft(at(a.packages, u)), w = i === "offer", g = _(a.within, 80);
    t.push({
      id: r,
      title: l,
      description: _(a.description, 280),
      icon: _(a.icon, 100) || "tabler:packages",
      order: Number.isFinite(Number(a.order)) ? Number(a.order) : 500,
      placement: i,
      ...g ? { within: g } : {},
      group: _(a.group, 80) || l,
      needsAccount: a.needs_account === !0,
      selected: w && a.selected === !0,
      publicOnly: a.public_only === !0,
      packages: p,
      addons: w ? at(a.addons, u) : [],
      chooseOne: w ? Io(a.choose_one, u) : []
    });
  }
  t.sort((o, a) => de(o.id, a.id) || o.order - a.order || de(o.title, a.title) || de(o.description, a.description) || de(o.placement, a.placement) || Number(a.selected) - Number(o.selected) || de(yt(o), yt(a)));
  const n = /* @__PURE__ */ new Map();
  for (const o of t) {
    const a = o.id.toLowerCase();
    n.has(a) || n.set(a, o);
  }
  return Array.from(n.values()).sort((o, a) => o.order - a.order || de(o.title, a.title) || de(o.id, a.id));
}
function wt(e) {
  return [...e.packages, ...e.addons, ...e.chooseOne.flatMap((t) => t.options)];
}
const kt = 100;
function Po({ hub: e, prompt: t, browseQuery: n }) {
  const o = M(!0), a = M(""), s = M(""), r = M(!1), l = M(""), i = M(!1), u = M([]), p = M([]), w = M(/* @__PURE__ */ new Set()), g = M([]), h = M([]), y = M([]);
  let P = Promise.resolve();
  const U = C(() => mt(t.value, /* @__PURE__ */ new Set())), fe = C(() => mt(n.value, /* @__PURE__ */ new Set())), he = C(() => lo(u.value)), ie = C(() => {
    const m = /* @__PURE__ */ new Map();
    for (const k of u.value)
      if (k.placement !== "administrator")
        for (const S of wt(k)) {
          const x = S.component.toLowerCase();
          m.set(x, m.get(x) || !1 || k.publicOnly);
        }
    return m;
  }), ee = C(() => $o(p.value, w.value).filter((m) => yo(m) && !he.value.has(q(m)))), $e = C(() => new Set(ee.value.map(q))), ne = C(() => new Set(p.value.filter((m) => m.visibility === "public" && !be(m) && xt(m) && (!m.status || m.status === "published") && !!m.latest_version).map(q))), L = C(() => p.value.filter((m) => {
    const k = q(m);
    return he.value.has(k) ? !1 : ie.value.has(k) ? !ie.value.get(k) || ne.value.has(k) : $e.value.has(k);
  })), z = C(() => new Set(L.value.map(q))), K = C(() => Qe(ee.value, [], y.value)), D = C(() => Qe(ee.value, U.value, y.value)), W = C(() => Qe(ee.value, fe.value, y.value)), te = C(() => W.value.reduce((m, k) => m + k.modules.length, 0)), me = C(() => vo(
    g.value,
    h.value,
    p.value
  )), re = C(() => ({ known: i.value, keys: w.value }));
  function Q(m, k) {
    const S = m?.response?.data;
    return typeof S?.error == "string" && S.error ? S.error : m instanceof Error && m.message ? m.message : k;
  }
  function q(m) {
    return X(m).toLowerCase();
  }
  function ge(m) {
    const k = m.toLowerCase();
    return L.value.find((S) => q(S) === k) || null;
  }
  function xe(m) {
    const k = m.toLowerCase();
    for (const S of u.value) {
      const x = wt(S).find((E) => E.component.toLowerCase() === k);
      if (x?.title) return x.title;
    }
    return "";
  }
  function Ke(m) {
    const k = xe(m);
    if (k) return k;
    const S = ge(m);
    return S ? J(S) : m.split("/").pop() || m;
  }
  function Fe(m) {
    const k = m.toLowerCase();
    return i.value && w.value.has(k) ? "available" : r.value ? z.value.has(k) ? "available" : "unavailable" : "checking";
  }
  function oe(m) {
    const k = new Map(p.value.map((S) => [q(S), S]));
    for (const S of m) {
      const x = q(S);
      x && !k.has(x) && k.set(x, S);
    }
    p.value = Array.from(k.values());
  }
  async function Ce() {
    const m = await e.listDependencies({ includeEntries: !1, includeMigrations: !1 });
    g.value = m.dependencies || [], h.value = m.modules || [], w.value = ko(
      m.dependencies || [],
      m.modules || []
    ), i.value = !0;
  }
  async function Ve() {
    const m = [];
    for (let k = 0; ; k += kt) {
      const { data: S } = await Je.get("/api/v1/keeper/registry/entries", {
        params: { kind: "registry.entry", "meta.type": zt, limit: kt, offset: k }
      });
      for (const x of Array.isArray(S?.entries) ? S.entries : []) {
        const E = x && typeof x == "object" ? x.id : void 0;
        typeof E == "string" && E && m.push(E);
      }
      if (S?.has_more !== !0) return m;
    }
  }
  async function Z() {
    try {
      const m = await Ve(), k = [], S = await Promise.all(m.map(async (x) => {
        try {
          const { data: E } = await Je.get("/api/v1/keeper/registry/entry", { params: { id: x } });
          if (E?.entry) return E.entry;
        } catch {
        }
        return k.push(x), null;
      }));
      u.value = Mo(S.filter(Boolean)), k.length ? a.value = `Some setup offers could not be read: ${k.sort().join(", ")}.` : a.value = u.value.length ? "" : "No setup offers are declared. You can still browse the catalog.";
    } catch (m) {
      u.value = [], a.value = Q(m, "Setup offers could not be loaded. You can still browse the catalog.");
    }
  }
  async function le(m) {
    y.value = m.authenticated && m.expired !== !0 ? m.orgs || [] : [];
    const k = await Promise.all(y.value.map((S) => String(S.name || "").trim()).filter(Boolean).map((S) => e.fetchAllByKeyword(S).catch(() => [])));
    for (const S of k) oe(S);
  }
  async function De() {
    const m = new Set(p.value.map(q)), k = [];
    for (const [x, E] of ie.value)
      (E ? !ne.value.has(x) : !m.has(x)) && k.push([x, E]);
    const S = await Promise.all(k.map(([x, E]) => {
      const qe = x.split("/").pop() || x;
      return e.browseModules({ query: qe, pageSize: 100, ...E ? { visibility: "public" } : {} }).then((je) => (je.items || []).filter((Ue) => q(Ue) === x)).catch(() => []);
    }));
    for (const x of S) oe(x);
  }
  async function Be(m, k) {
    oe(await m), await le(await k), await De();
  }
  async function Se() {
    o.value = !0, r.value = !1, l.value = "", p.value = [];
    const m = e.fetchAllByKeyword(["kickside", "kickside-plugin"]), k = e.authStatus().catch(() => ({ success: !0, authenticated: !1 })), S = Ce().catch((E) => {
      l.value = Q(E, "Installed modules could not be read.");
    }), x = Z().finally(() => {
      o.value = !1;
    });
    P = Promise.all([x, S]).then(() => Be(m, k)).catch((E) => {
      l.value = Q(E, "The Hub catalog could not be read.");
    }).finally(() => {
      r.value = !0;
    }), await x;
  }
  function Le() {
    return P;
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
    installedState: re,
    installedDependencies: g,
    installedModules: h,
    organizations: y,
    tokens: U,
    browseTokens: fe,
    available: ee,
    selectableCandidates: L,
    catalogGroups: K,
    matchingGroups: D,
    browseGroups: W,
    browseResultCount: te,
    workspaceComponents: me,
    apiMessage: Q,
    candidateKey: q,
    candidateById: ge,
    queuedLabel: Ke,
    availability: Fe,
    mergeCandidates: oe,
    loadInstalled: Ce,
    load: Se,
    whenCatalogReady: Le
  };
}
function $t(e) {
  return `${e} package${e === 1 ? "" : "s"}`;
}
function No({ hub: e, emit: t, prompt: n, tokens: o, catalogGroups: a, matchingGroups: s, workspaceComponents: r, mergeCandidates: l, addQueued: i, isSelected: u, apiMessage: p, error: w }) {
  const g = M(!1), h = M(null), y = C(() => {
    const L = h.value;
    if (!L) return null;
    if (L.kind === "notice") return L.notice;
    const z = L.ids.filter(u).length;
    return z ? L.source === "assistant" ? { tone: "success", message: `${$t(z)} added to your selection. Review the list, then install when ready.` } : { tone: "info", message: `${$t(z)} matched from catalog metadata and added to your selection.` } : null;
  }), P = (L) => {
    h.value = { kind: "notice", notice: L };
  };
  let U = null;
  async function fe() {
    if (g.value) return;
    const L = o.value.slice(0, 6);
    if (L.length) {
      g.value = !0, w.value = "";
      try {
        const z = await Promise.all(L.map((W) => e.browseModules({ query: W, pageSize: 100 }).then((te) => te.items || []).catch(() => [])));
        for (const W of z) l(W);
        const K = a.value.flatMap((W) => W.modules), D = await ee(K);
        if (D.status !== "success") {
          P({
            tone: "warning",
            message: D.message || "AI recommendations are unavailable. You can match the live catalog or browse packages."
          });
          return;
        }
        if (!D.ids.length) {
          P({ tone: "info", message: "AI did not find a suitable package in the live catalog." });
          return;
        }
        i(D.ids), h.value = { kind: "added", source: "assistant", ids: D.ids };
      } catch (z) {
        P({ tone: "warning", message: p(z, "AI recommendations are unavailable.") });
      } finally {
        g.value = !1;
      }
    }
  }
  function he() {
    return n.value.trim();
  }
  function ie(L, z) {
    if (Array.isArray(L)) return { status: "success", ids: gt(L, z) };
    if (!L || typeof L != "object") return { status: "error", ids: [], message: "The recommendation service returned an invalid response." };
    const K = L;
    if (K.success === !0) return { status: "success", ids: gt(K.component_ids, z) };
    const D = typeof K.error == "string" && K.error.trim() ? K.error.trim() : "AI recommendations are unavailable.";
    return { status: K.code === "MODEL_UNAVAILABLE" ? "unavailable" : "error", ids: [], message: D };
  }
  async function ee(L) {
    const z = go(L), K = z.map((W) => W.component);
    if (!K.length) return { status: "error", ids: [], message: "No installable catalog packages are available." };
    U && U.abort();
    const D = new AbortController();
    return U = D, new Promise((W) => {
      let te = !1, me = !1;
      const re = (q) => {
        te || (te = !0, clearTimeout(Q), U === D && (U = null), W(ie(q, K)));
      }, Q = setTimeout(() => {
        D.abort(), re({ success: !1, code: "TIMEOUT", error: "AI recommendations timed out." });
      }, 8e3);
      t("instrumentRecommendations", {
        need: he(),
        candidate_ids: [...K],
        candidates: z,
        workspace_context: { configured_components: r.value },
        signal: D.signal,
        accept: () => {
          te || (me = !0);
        },
        respond: re
      }), me || re({ success: !1, code: "MODEL_UNAVAILABLE", error: "No configured AI model is available for this onboarding session." });
    });
  }
  function $e() {
    const L = Co(s.value, o.value);
    if (!L.length) {
      P({ tone: "info", message: "No catalog packages matched. Try another description or browse packages." });
      return;
    }
    i(L), h.value = { kind: "added", source: "catalog", ids: L };
  }
  function ne() {
    U?.abort(), U = null;
  }
  return { searching: g, recommendationNotice: y, recommend: fe, matchCatalog: $e, abort: ne };
}
const Eo = 8e3;
function _o(e) {
  const t = M({});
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
      u || i.signal.aborted || n !== i || (u = !0, clearTimeout(g), o(l, h));
    }, g = setTimeout(() => {
      w({}), i.abort();
    }, Eo);
    i.signal.addEventListener("abort", () => clearTimeout(g), { once: !0 }), e("instrumentModelCapabilities", {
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
function Ro(e, t) {
  const n = M([]), o = M(!1), a = M(""), s = C(() => n.value.flatMap((i) => i.descriptor ? [i.descriptor] : []));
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
        await bn(e, s.value);
      } catch (i) {
        a.value = `${t(i, "Required setup did not finish.")} Run the setup again, or continue and finish it later in Settings, Modules.`;
      }
      await r(), o.value = !1;
    }
  }
  return { pending: n, finishing: o, setupError: a, runnable: s, refreshSetups: r, finishSetups: l };
}
var zo = `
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
`, Ko = {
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
}, Vo = Re.extend({
  name: "toggleswitch",
  style: zo,
  classes: Fo,
  inlineStyles: Ko
}), Do = {
  name: "BaseToggleSwitch",
  extends: pn,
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
  style: Vo,
  provide: function() {
    return {
      $pcToggleSwitch: this,
      $parentInstance: this
    };
  }
}, Vt = {
  name: "ToggleSwitch",
  extends: Do,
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
}, qo = ["data-p-checked", "data-p-disabled", "data-p"], jo = ["id", "checked", "tabindex", "disabled", "readonly", "aria-checked", "aria-labelledby", "aria-label", "aria-invalid"], Uo = ["data-p"], Wo = ["data-p"];
function Ho(e, t, n, o, a, s) {
  return d(), b("div", R({
    class: e.cx("root"),
    style: e.sx("root")
  }, s.getPTOptions("root"), {
    "data-p-checked": s.checked,
    "data-p-disabled": e.disabled,
    "data-p": s.dataP
  }), [c("input", R({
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
  }, s.getPTOptions("input")), null, 16, jo), c("div", R({
    class: e.cx("slider")
  }, s.getPTOptions("slider"), {
    "data-p": s.dataP
  }), [c("div", R({
    class: e.cx("handle")
  }, s.getPTOptions("handle"), {
    "data-p": s.dataP
  }), [Te(e.$slots, "handle", {
    checked: s.checked
  })], 16, Wo)], 16, Uo)], 16, qo);
}
Vt.render = Ho;
const Go = ["aria-pressed", "aria-controls", "disabled"], Yo = { class: "obm-offer-icon" }, Xo = { class: "obm-offer-copy" }, Qo = { class: "obm-offer-title" }, Zo = { class: "obm-offer-promise" }, Jo = {
  key: 0,
  class: "obm-offer-hint"
}, ea = { class: "obm-offer-state" }, ta = ["id"], na = ["aria-label"], oa = { class: "obm-addon-copy" }, aa = { class: "obm-addon-title" }, sa = {
  key: 0,
  class: "obm-addon-desc"
}, ia = ["for"], ra = { class: "obm-addon-title" }, la = {
  key: 0,
  class: "obm-addon-desc"
}, ca = ["id"], da = { class: "obm-choice-title" }, ua = {
  key: 0,
  class: "obm-choice-desc"
}, ba = { class: "obm-choice-options" }, pa = ["name", "value", "checked", "disabled", "onChange"], fa = { key: 0 }, ha = { class: "obm-choice-option is-later" }, ma = ["name", "checked", "disabled", "onChange"], ga = /* @__PURE__ */ ke({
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
    const n = e, o = t, a = C(() => so(n.profile, n.selection, n.installed)), s = C(() => n.selection.offers.includes(n.profile.id)), r = C(() => n.profile.addons.length > 0 || n.profile.chooseOne.length > 0), l = C(() => ({ selected: "Selected", installed: "Installed", add: "Add" })[a.value]), i = C(() => ({
      selected: "tabler:circle-check-filled",
      installed: "tabler:circle-check",
      add: "tabler:circle-plus"
    })[a.value]), u = C(() => [
      ...n.profile.addons.map((g) => g.title || g.component),
      ...n.profile.chooseOne.map((g) => g.title)
    ].join(" · ")), p = C(() => `obm-offer-${n.profile.id}`);
    function w(g) {
      const h = Nt(g, n.capabilities);
      return h.available ? "" : h.reason === "checking" ? `Checking for a ${h.capability} model` : h.reason === "unchecked" ? `Could not check for a ${h.capability} model` : `Needs a ${h.capability} model`;
    }
    return (g, h) => (d(), b("li", {
      class: Y(["obm-offer", [`is-${a.value}`, { "is-open": s.value }]])
    }, [
      c("button", {
        type: "button",
        class: "obm-offer-head",
        "aria-pressed": s.value,
        "aria-controls": r.value && s.value ? p.value : void 0,
        disabled: e.disabled,
        onClick: h[0] || (h[0] = (y) => o("toggle"))
      }, [
        c("span", Yo, [
          B(f(I), {
            icon: e.profile.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ]),
        c("span", Xo, [
          c("span", Qo, $(e.profile.title), 1),
          c("span", Zo, $(e.profile.description), 1),
          r.value && !s.value ? (d(), b("span", Jo, "Optional: " + $(u.value), 1)) : T("", !0)
        ]),
        c("span", ea, [
          B(f(I), {
            icon: i.value,
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          G(" " + $(l.value), 1)
        ])
      ], 8, Go),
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
          (d(!0), b(F, null, H(e.profile.addons, (y) => (d(), b("li", {
            key: y.component,
            class: "obm-addon"
          }, [
            f(ze)(e.installed, y.component) ? (d(), b(F, { key: 0 }, [
              c("span", oa, [
                c("span", aa, $(y.title || y.component), 1),
                y.description ? (d(), b("span", sa, $(y.description), 1)) : T("", !0)
              ]),
              h[1] || (h[1] = c("span", { class: "obm-tag is-installed kx-tag-sm" }, "Installed", -1))
            ], 64)) : (d(), b(F, { key: 1 }, [
              c("label", {
                class: "obm-addon-copy",
                for: `${p.value}-${y.component}`
              }, [
                c("span", ra, $(y.title || y.component), 1),
                y.description ? (d(), b("span", la, $(y.description), 1)) : T("", !0),
                w(y) ? (d(), b("span", {
                  key: 1,
                  id: `${p.value}-${y.component}-gate`,
                  class: "obm-tag is-gated kx-tag-sm"
                }, [
                  B(f(I), {
                    icon: "tabler:eye-off",
                    "aria-hidden": "true"
                  }),
                  G(" " + $(w(y)), 1)
                ], 8, ca)) : T("", !0)
              ], 8, ia),
              B(f(Vt), {
                "input-id": `${p.value}-${y.component}`,
                "model-value": f(Et)(e.selection, e.profile.id, y.component) && !w(y),
                disabled: e.disabled || !!w(y),
                "aria-describedby": w(y) ? `${p.value}-${y.component}-gate` : void 0,
                "onUpdate:modelValue": (P) => o("addon", y.component)
              }, null, 8, ["input-id", "model-value", "disabled", "aria-describedby", "onUpdate:modelValue"])
            ], 64))
          ]))), 128))
        ], 8, na)) : T("", !0),
        (d(!0), b(F, null, H(e.profile.chooseOne, (y) => (d(), b("fieldset", {
          key: y.id,
          class: "obm-choice"
        }, [
          c("legend", null, [
            c("span", da, $(y.title), 1),
            y.description ? (d(), b("span", ua, $(y.description), 1)) : T("", !0)
          ]),
          c("div", ba, [
            (d(!0), b(F, null, H(y.options, (P) => (d(), b("label", {
              key: P.component,
              class: "obm-choice-option"
            }, [
              c("input", {
                type: "radio",
                name: `${p.value}-${y.id}`,
                value: P.component.toLowerCase(),
                checked: f(nt)(e.selection, e.profile.id, y.id) === P.component.toLowerCase(),
                disabled: e.disabled,
                onChange: (U) => o("choose", y.id, P.component)
              }, null, 40, pa),
              c("span", null, [
                G($(P.title || P.component) + " ", 1),
                P.description ? (d(), b("small", fa, $(P.description), 1)) : T("", !0)
              ])
            ]))), 128)),
            c("label", ha, [
              c("input", {
                type: "radio",
                name: `${p.value}-${y.id}`,
                value: "",
                checked: !f(nt)(e.selection, e.profile.id, y.id),
                disabled: e.disabled,
                onChange: (P) => o("choose", y.id, null)
              }, null, 40, ma),
              h[2] || (h[2] = c("span", null, "Choose later", -1))
            ])
          ])
        ]))), 128))
      ], 8, ta)) : T("", !0)
    ], 2));
  }
}), va = { class: "obm-connections" }, ya = { class: "obm-panel-intro" }, wa = ["aria-labelledby"], ka = ["id"], $a = { class: "obm-apps" }, Ca = { class: "obm-app-copy" }, Sa = { class: "obm-app-title" }, Aa = {
  key: 0,
  class: "obm-app-desc"
}, Ta = {
  key: 0,
  class: "obm-tag is-installed kx-tag-sm"
}, xa = {
  key: 0,
  class: "obm-tag is-account kx-tag-sm"
}, Ba = ["aria-pressed", "aria-label", "disabled", "onClick"], La = /* @__PURE__ */ ke({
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
    return (r, l) => (d(), b("div", va, [
      c("p", ya, [
        B(f(I), {
          icon: "tabler:plug",
          "aria-hidden": "true"
        }),
        l[0] || (l[0] = c("span", null, "Each app needs its own account. You connect it after you are in, from System → Modules. Pick any you want installed now.", -1))
      ]),
      (d(!0), b(F, null, H(a.value, (i, u) => (d(), b("section", {
        key: i.title,
        class: "obm-connection-group",
        "aria-labelledby": `obm-group-${u}`
      }, [
        c("h3", {
          id: `obm-group-${u}`
        }, [
          B(f(I), {
            icon: i.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          G(" " + $(i.title), 1)
        ], 8, ka),
        c("ul", $a, [
          (d(!0), b(F, null, H(i.apps, (p) => (d(), b("li", {
            key: p.component,
            class: "obm-app"
          }, [
            c("span", Ca, [
              c("span", Sa, $(p.title || p.component), 1),
              p.description ? (d(), b("span", Aa, $(p.description), 1)) : T("", !0)
            ]),
            f(ze)(e.installed, p.component) ? (d(), b("span", Ta, "Installed")) : (d(), b(F, { key: 1 }, [
              i.needsAccount ? (d(), b("span", xa, "Needs an account")) : T("", !0),
              c("button", {
                type: "button",
                class: Y(["obm-app-add kx-btn sm", s(p.component) ? "kx-btn-soft" : "kx-btn-ghost"]),
                "aria-pressed": s(p.component),
                "aria-label": `${s(p.component) ? "Remove" : "Add"} ${p.title || p.component}`,
                disabled: e.disabled,
                onClick: (w) => o("toggle", p.component)
              }, [
                B(f(I), {
                  icon: s(p.component) ? "tabler:check" : "tabler:plus",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                G(" " + $(s(p.component) ? "Added" : "Add"), 1)
              ], 10, Ba)
            ], 64))
          ]))), 128))
        ])
      ], 8, wa))), 128))
    ]));
  }
}), Ia = { class: "obm-browse" }, Oa = ["aria-busy"], Ma = { class: "obm-search" }, Pa = ["disabled"], Na = ["disabled"], Ea = { class: "obm-browse-search" }, _a = { class: "obm-browse-count" }, Ra = {
  key: 0,
  class: "obm-empty"
}, za = {
  key: 1,
  class: "obm-groups"
}, Ka = { class: "obm-group-head" }, Fa = { class: "obm-package-list" }, Va = { class: "obm-package-icon" }, Da = { class: "obm-package-body" }, qa = { class: "obm-package-title" }, ja = {
  key: 0,
  class: "obm-private"
}, Ua = ["aria-pressed", "aria-label", "disabled", "title", "onClick"], Wa = {
  key: 2,
  class: "obm-empty"
}, Ha = { key: 0 }, Ga = /* @__PURE__ */ ke({
  __name: "OnboardBrowse",
  props: /* @__PURE__ */ pt({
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
  emits: /* @__PURE__ */ pt(["recommend", "matchCatalog", "toggle"], ["update:prompt", "update:query"]),
  setup(e, { emit: t }) {
    const n = ut(e, "prompt"), o = ut(e, "query"), a = t;
    return (s, r) => (d(), b("div", Ia, [
      c("div", {
        class: "obm-prompt",
        "aria-busy": e.searching
      }, [
        r[6] || (r[6] = c("label", { for: "obm-need" }, "Recommend packages", -1)),
        c("div", Ma, [
          B(f(I), {
            icon: "tabler:sparkles",
            "aria-hidden": "true"
          }),
          ae(c("input", {
            id: "obm-need",
            "onUpdate:modelValue": r[0] || (r[0] = (l) => n.value = l),
            placeholder: "Describe what this workspace should do",
            onKeydown: r[1] || (r[1] = en(tn((l) => a("recommend"), ["prevent"]), ["enter"]))
          }, null, 544), [
            [bt, n.value]
          ]),
          c("button", {
            type: "button",
            class: "kx-btn kx-btn-primary sm",
            disabled: e.searching || !e.canRecommend || e.disabled,
            onClick: r[2] || (r[2] = (l) => a("recommend"))
          }, [
            B(f(I), {
              icon: e.searching ? "tabler:loader-2" : "tabler:sparkles",
              class: Y({ spin: e.searching }),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"]),
            G(" " + $(e.searching ? "Finding packages…" : "Recommend"), 1)
          ], 8, Pa)
        ]),
        r[7] || (r[7] = c("span", null, "AI picks only from installable packages and adds them to your setup.", -1)),
        e.notice ? (d(), b("div", {
          key: 0,
          class: Y(["obm-recommendation-result", `is-${e.notice.tone}`]),
          role: "status"
        }, [
          c("span", null, $(e.notice.message), 1),
          e.notice.tone === "warning" ? (d(), b("button", {
            key: 0,
            type: "button",
            disabled: e.disabled,
            onClick: r[3] || (r[3] = (l) => a("matchCatalog"))
          }, "Match catalog instead", 8, Na)) : T("", !0)
        ], 2)) : T("", !0)
      ], 8, Oa),
      c("div", Ea, [
        B(f(I), {
          icon: "tabler:search",
          "aria-hidden": "true"
        }),
        ae(c("input", {
          "onUpdate:modelValue": r[4] || (r[4] = (l) => o.value = l),
          type: "search",
          placeholder: "Search packages",
          "aria-label": "Search available packages"
        }, null, 512), [
          [bt, o.value]
        ]),
        c("span", _a, $(e.ready ? `${e.resultCount} available` : "Loading"), 1),
        o.value ? (d(), b("button", {
          key: 0,
          type: "button",
          "aria-label": "Clear package search",
          onClick: r[5] || (r[5] = (l) => o.value = "")
        }, [
          B(f(I), {
            icon: "tabler:x",
            "aria-hidden": "true"
          })
        ])) : T("", !0)
      ]),
      e.ready ? e.groups.length ? (d(), b("div", za, [
        (d(!0), b(F, null, H(e.groups, (l) => (d(), b("section", {
          key: l.id,
          class: "obm-group"
        }, [
          c("div", Ka, [
            B(f(I), {
              icon: l.private ? "tabler:lock" : l.id === "official" ? "tabler:rosette-discount-check" : "tabler:packages",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            c("h3", null, $(l.title), 1),
            c("span", null, $(l.modules.length), 1)
          ]),
          c("ul", Fa, [
            (d(!0), b(F, null, H(l.modules, (i) => (d(), b("li", {
              key: f(X)(i),
              class: "obm-package-row",
              style: St({ "--module-accent": f(fn)(i) })
            }, [
              c("div", Va, [
                B(f(I), {
                  icon: f(hn)(i),
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              c("div", Da, [
                c("div", qa, [
                  c("strong", null, $(f(J)(i)), 1),
                  f(be)(i) ? (d(), b("span", ja, "private")) : T("", !0)
                ]),
                c("code", null, $(f(X)(i)), 1),
                c("p", null, $(i.description || "No description provided."), 1)
              ]),
              c("button", {
                type: "button",
                class: Y(["kx-btn sm", e.isPicked(i) ? "kx-btn-soft" : "kx-btn-ghost"]),
                "aria-pressed": e.isPicked(i),
                "aria-label": `${e.isPicked(i) ? "Remove" : "Add"} ${f(J)(i)}`,
                disabled: e.disabled || e.pickedElsewhere(i),
                title: e.pickedElsewhere(i) ? "Chosen on another tab. Change it there." : void 0,
                onClick: (u) => a("toggle", i)
              }, [
                B(f(I), {
                  icon: e.isPicked(i) ? "tabler:check" : "tabler:plus",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                G(" " + $(e.pickedElsewhere(i) ? "Selected" : e.isPicked(i) ? "Added" : "Add"), 1)
              ], 10, Ua)
            ], 4))), 128))
          ])
        ]))), 128))
      ])) : (d(), b("div", Wa, [
        B(f(I), {
          icon: "tabler:package-off",
          "aria-hidden": "true"
        }),
        c("strong", null, $(o.value ? "No packages match this search" : "Everything available is already installed"), 1),
        o.value ? (d(), b("span", Ha, "Try another name or clear the search.")) : T("", !0)
      ])) : (d(), b("div", Ra, [
        B(f(I), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        r[8] || (r[8] = c("span", null, "Loading the Hub catalog", -1))
      ]))
    ]));
  }
}), Ya = { class: "obm-review-head" }, Xa = {
  class: "obm-review-summary",
  "aria-live": "polite"
}, Qa = ["aria-expanded", "aria-label"], Za = ["aria-valuenow"], Ja = {
  id: "obm-review-details",
  class: "obm-review-details"
}, es = {
  key: 0,
  class: "obm-review-block",
  "aria-label": "Already included"
}, ts = { class: "obm-review-included" }, ns = {
  key: 1,
  class: "obm-review-block",
  "aria-label": "Install progress"
}, os = {
  key: 0,
  class: "obm-review-note is-warn",
  role: "status"
}, as = { class: "obm-review-list" }, ss = ["title"], is = { class: "obm-review-label" }, rs = { key: 1 }, ls = {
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
}, ps = { class: "obm-review-list" }, fs = { class: "obm-review-name" }, hs = {
  key: 4,
  class: "obm-review-block",
  "aria-label": "Required setup"
}, ms = {
  key: 0,
  class: "obm-review-error",
  role: "alert"
}, gs = {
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
}, Ss = /* @__PURE__ */ ke({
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
    const n = e, o = t, a = M(!1), s = C(() => n.rows.filter((w) => w.availability !== "unavailable")), r = C(() => n.rows.filter((w) => w.availability === "unavailable")), l = C(() => n.total ? Math.round(n.completed / n.total * 100) : 0), i = C(() => n.running || n.total ? `${n.completed} of ${n.total} installed` : s.value.length ? `${s.value.length} package${s.value.length === 1 ? "" : "s"} will install` : "Nothing new to install"), u = {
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
    return (w, g) => (d(), b("aside", {
      class: Y(["obm-review", { "is-expanded": a.value }]),
      "aria-labelledby": "obm-review-title"
    }, [
      c("div", Ya, [
        g[4] || (g[4] = c("h2", { id: "obm-review-title" }, "Your setup", -1)),
        c("span", Xa, $(i.value), 1),
        c("button", {
          type: "button",
          class: "obm-review-toggle kx-iconbtn sm",
          "aria-expanded": a.value,
          "aria-controls": "obm-review-details",
          "aria-label": a.value ? "Hide setup details" : "Show setup details",
          onClick: g[0] || (g[0] = (h) => a.value = !a.value)
        }, [
          B(f(I), {
            icon: a.value ? "tabler:chevron-down" : "tabler:chevron-up",
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ], 8, Qa)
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
          style: St({ width: `${l.value}%` })
        }, null, 4)
      ], 8, Za)) : T("", !0),
      c("div", Ja, [
        e.included.length ? (d(), b("section", es, [
          g[5] || (g[5] = c("h3", null, "Already included", -1)),
          c("p", ts, $(e.included.join(", ")), 1)
        ])) : T("", !0),
        e.ledger.length ? (d(), b("section", ns, [
          c("h3", null, $(e.running ? "Installing" : e.interrupted ? "Install stopped" : "Install results"), 1),
          e.interrupted ? (d(), b("p", os, "The install stopped before it finished. Resume it to install the rest.")) : T("", !0),
          c("ul", as, [
            (d(!0), b(F, null, H(e.ledger, (h) => (d(), b("li", {
              key: h.component,
              class: Y(`is-${h.status}`)
            }, [
              B(f(I), {
                icon: u[h.status],
                class: Y({ spin: h.status === "installing" && !e.interrupted }),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              c("span", {
                class: "obm-review-name",
                title: h.label
              }, [
                c("span", is, $(h.label), 1)
              ], 8, ss),
              h.needsSettings ? (d(), b("button", {
                key: 0,
                type: "button",
                class: "kx-btn kx-btn-secondary sm obm-review-settings",
                onClick: g[1] || (g[1] = (y) => o("openModules"))
              }, " Open Modules ")) : (d(), b("em", rs, $(p[h.status]), 1)),
              h.status === "failed" ? (d(), ue(mn, {
                key: 2,
                code: h.code,
                detail: h.detail,
                missing: h.missing
              }, null, 8, ["code", "detail", "missing"])) : T("", !0)
            ], 2))), 128))
          ])
        ])) : (d(), b("section", ls, [
          g[6] || (g[6] = c("h3", null, "Will install", -1)),
          s.value.length ? (d(), b("ul", cs, [
            (d(!0), b(F, null, H(s.value, (h) => (d(), b("li", {
              key: h.component
            }, [
              B(f(I), {
                icon: "tabler:package",
                "aria-hidden": "true"
              }),
              c("span", ds, $(h.label), 1)
            ]))), 128))
          ])) : (d(), b("p", us, "Pick an offer, an app or a package."))
        ])),
        r.value.length ? (d(), b("section", bs, [
          g[7] || (g[7] = c("h3", null, "Not found in the Hub catalog", -1)),
          c("ul", ps, [
            (d(!0), b(F, null, H(r.value, (h) => (d(), b("li", {
              key: h.component
            }, [
              B(f(I), {
                icon: "tabler:alert-triangle",
                "aria-hidden": "true"
              }),
              c("span", fs, [
                G($(h.label), 1),
                c("small", null, $(h.component) + " will not install", 1)
              ])
            ]))), 128))
          ])
        ])) : T("", !0),
        e.setups.length || e.setupError ? (d(), b("section", hs, [
          g[8] || (g[8] = c("h3", null, "Required setup", -1)),
          e.setupError ? (d(), b("p", ms, $(e.setupError), 1)) : T("", !0),
          e.setups.length ? (d(), b("ul", gs, [
            (d(!0), b(F, null, H(e.setups, (h) => (d(), b("li", {
              key: h.requirement
            }, [
              B(f(I), {
                icon: e.finishingSetups ? "tabler:loader-2" : "tabler:settings",
                class: Y({ spin: e.finishingSetups }),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              c("span", vs, [
                G($(h.title), 1),
                c("small", null, $(h.error || h.descriptor || h.requirement), 1)
              ])
            ]))), 128))
          ])) : T("", !0),
          e.canFinishSetups ? (d(), b("button", {
            key: 2,
            type: "button",
            class: "kx-btn kx-btn-secondary obm-review-setup",
            disabled: e.finishingSetups || e.running,
            onClick: g[2] || (g[2] = (h) => o("finishSetups"))
          }, [
            B(f(I), {
              icon: e.finishingSetups ? "tabler:loader-2" : "tabler:player-play",
              class: Y({ spin: e.finishingSetups }),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"]),
            G(" " + $(e.finishingSetups ? "Running setup" : "Finish setup"), 1)
          ], 8, ys)) : T("", !0)
        ])) : T("", !0),
        e.checking ? (d(), b("p", ws, [
          B(f(I), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          g[9] || (g[9] = G(" Checking the Hub catalog ", -1))
        ])) : T("", !0),
        e.notice ? (d(), b("p", ks, $(e.notice), 1)) : T("", !0)
      ]),
      c("button", {
        type: "button",
        class: "obm-review-action kx-btn kx-btn-primary",
        disabled: e.action.disabled,
        onClick: g[3] || (g[3] = (h) => o("action"))
      }, [
        B(f(I), {
          icon: e.action.icon,
          class: Y({ spin: e.running }),
          "aria-hidden": "true"
        }, null, 8, ["icon", "class"]),
        G(" " + $(e.action.label), 1)
      ], 8, $s),
      s.value.length && !e.total ? (d(), b("p", Cs, "Nothing installs until you confirm.")) : T("", !0)
    ], 2));
  }
}), As = { class: "obm" }, Ts = {
  key: 0,
  class: "obm-error",
  role: "alert"
}, xs = {
  key: 1,
  class: "obm-note"
}, Bs = { class: "obm-layout" }, Ls = { class: "obm-main" }, Is = {
  id: "obm-panel-offers",
  role: "tabpanel",
  "aria-label": "What you want to do",
  class: "obm-panel"
}, Os = {
  key: 0,
  class: "obm-offers",
  "aria-hidden": "true"
}, Ms = {
  key: 1,
  class: "obm-offers",
  "aria-label": "Offers"
}, Ps = {
  id: "obm-panel-connections",
  role: "tabpanel",
  "aria-label": "Connect apps",
  class: "obm-panel"
}, Ns = {
  id: "obm-panel-browse",
  role: "tabpanel",
  "aria-label": "Browse everything",
  class: "obm-panel"
}, Es = { class: "obm-foot" }, Vs = /* @__PURE__ */ ke({
  __name: "OnboardRecommendations",
  setup(e) {
    const t = Qn(), n = vn(Je), o = M(""), a = M(""), s = M("offers"), r = M(Pt()), l = Po({ hub: n, prompt: o, browseQuery: a }), {
      profilesLoading: i,
      profileError: u,
      error: p,
      catalogReady: w,
      catalogError: g,
      profiles: h,
      installed: y,
      installedState: P,
      tokens: U,
      catalogGroups: fe,
      matchingGroups: he,
      browseGroups: ie,
      browseResultCount: ee,
      workspaceComponents: $e,
      apiMessage: ne,
      candidateKey: L,
      candidateById: z,
      queuedLabel: K,
      availability: D,
      mergeCandidates: W,
      loadInstalled: te,
      load: me,
      whenCatalogReady: re
    } = l, Q = _o(t), q = Q.capabilities, ge = C(() => h.value.filter((v) => v.placement === "offer")), xe = C(() => h.value.filter((v) => v.placement === "connection")), Ke = C(() => h.value.filter((v) => v.placement === "included")), Fe = C(() => xe.value.reduce((v, A) => v + A.packages.length, 0)), oe = C(() => io(h.value, r.value, P.value, q.value)), Ce = C(() => oe.value.map((v) => ({
      component: v.component,
      label: v.title || K(v.component),
      availability: D(v.component)
    }))), Ve = C(() => new Map(oe.value.map((v) => [v.component.toLowerCase(), v.parameters]))), Z = gn(n, y, ne), { run: le, rows: De, failed: Be, completed: Se, running: Le, interrupted: m, starting: k } = Z, S = Ro(n, ne), { pending: x, finishing: E, setupError: qe, runnable: je, finishSetups: Ue } = S, lt = No({
      hub: n,
      emit: t,
      prompt: o,
      tokens: U,
      catalogGroups: fe,
      matchingGroups: he,
      workspaceComponents: $e,
      mergeCandidates: W,
      addQueued: (v) => ye(ao(r.value, v.map(ct))),
      isSelected: (v) => r.value.extras.some((A) => A.toLowerCase() === ct(v).toLowerCase()),
      apiMessage: ne,
      error: p
    }), { searching: Dt, recommendationNotice: qt, recommend: jt, matchCatalog: Ut } = lt, ce = C(() => Le.value || k.value), We = M(null), ve = C(() => !!le.value?.id && (le.value.status === "running" || We.value !== le.value.id)), He = C(() => ve.value ? De.value.map((v) => ({ ...v, label: K(v.component) })) : []), Ie = C(() => Ce.value.filter((v) => v.availability !== "unavailable")), Wt = C(() => {
      if (ce.value) return { label: "Installing…", icon: "tabler:loader-2", disabled: !0 };
      if (ve.value && m.value) return { label: "Resume install", icon: "tabler:player-play", disabled: !1 };
      if (ve.value && Be.value.length) return { label: "Retry failed", icon: "tabler:refresh", disabled: !1 };
      if (Ie.value.length) {
        const v = Ie.value.length;
        return { label: `Install ${v} package${v === 1 ? "" : "s"}`, icon: "tabler:download", disabled: !1 };
      }
      return { label: "Continue", icon: "tabler:arrow-right", disabled: i.value };
    });
    function ct(v) {
      const A = z(v);
      return A ? X(A).trim() : v;
    }
    function ye(v) {
      ce.value || (r.value = v, le.value?.id && (We.value = le.value.id));
    }
    async function Ht() {
      ce.value || (We.value = null, await re(), await Z.start(Ie.value.map((v) => {
        const A = Ve.value.get(v.component.toLowerCase());
        return A?.length ? { component: v.component, parameters: A } : { component: v.component };
      })));
    }
    ft(Se, () => {
      te();
    }), ft(Le, (v, A) => {
      A && !v && S.refreshSetups();
    });
    function Gt() {
      const v = ro(h.value, r.value);
      t("done", {
        status: Se.value === 0 && v.length === 0 ? "skipped" : "completed",
        installed_count: Se.value,
        ...v.length === 1 ? { profile: v[0] } : {},
        ...v.length ? { profiles: v } : {}
      });
    }
    function Yt() {
      ve.value && m.value ? Z.resume() : ve.value && Be.value.length ? Z.retry() : Ie.value.length ? Ht() : Gt();
    }
    function dt(v) {
      const A = L(v);
      return oe.value.find((O) => O.component.toLowerCase() === A)?.source ?? null;
    }
    function Xt(v) {
      return dt(v) !== null;
    }
    function Qt(v) {
      const A = dt(v);
      return A !== null && A !== "extra";
    }
    async function Zt() {
      await me(), r.value = Zn(h.value), Q.request(ge.value.flatMap((v) => v.addons.flatMap((A) => A.needsModel ? [A.needsModel] : [])));
    }
    return nn(() => {
      Zt(), Z.refresh(), S.refreshSetups();
    }), on(() => {
      lt.abort(), Q.abort();
    }), (v, A) => (d(), b("div", As, [
      f(p) || f(Z).error.value ? (d(), b("div", Ts, [
        B(f(I), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        c("span", null, $(f(p) || f(Z).error.value), 1)
      ])) : T("", !0),
      f(u) ? (d(), b("div", xs, [
        B(f(I), {
          icon: "tabler:info-circle",
          "aria-hidden": "true"
        }),
        c("span", null, $(f(u)), 1)
      ])) : T("", !0),
      c("div", Bs, [
        c("div", Ls, [
          B(Xn, {
            value: s.value,
            label: "Ways to choose modules",
            items: [
              { value: "offers", label: "What you want to do", count: ge.value.length, controls: "obm-panel-offers" },
              { value: "connections", label: "Connect apps", count: Fe.value, controls: "obm-panel-connections" },
              { value: "browse", label: "Browse everything", controls: "obm-panel-browse" }
            ],
            "onUpdate:value": A[0] || (A[0] = (O) => s.value = O)
          }, null, 8, ["value", "items"]),
          ae(c("div", Is, [
            f(i) ? (d(), b("ul", Os, [
              (d(), b(F, null, H(4, (O) => c("li", {
                key: O,
                class: "obm-offer is-skeleton km-skel"
              })), 64))
            ])) : (d(), b("ul", Ms, [
              (d(!0), b(F, null, H(ge.value, (O) => (d(), ue(ga, {
                key: O.id,
                profile: O,
                selection: r.value,
                installed: f(P),
                capabilities: f(q),
                disabled: ce.value,
                onToggle: (Oe) => ye(f(Jn)(r.value, O.id)),
                onAddon: (Oe) => ye(f(eo)(r.value, O.id, Oe)),
                onChoose: (Oe, Jt) => ye(f(to)(r.value, O.id, Oe, Jt))
              }, null, 8, ["profile", "selection", "installed", "capabilities", "disabled", "onToggle", "onAddon", "onChoose"]))), 128))
            ]))
          ], 512), [
            [Ge, s.value === "offers"]
          ]),
          ae(c("div", Ps, [
            B(La, {
              profiles: xe.value,
              selection: r.value,
              installed: f(P),
              disabled: ce.value,
              onToggle: A[1] || (A[1] = (O) => ye(f(no)(r.value, O)))
            }, null, 8, ["profiles", "selection", "installed", "disabled"])
          ], 512), [
            [Ge, s.value === "connections"]
          ]),
          ae(c("div", Ns, [
            B(Ga, {
              prompt: o.value,
              "onUpdate:prompt": A[2] || (A[2] = (O) => o.value = O),
              query: a.value,
              "onUpdate:query": A[3] || (A[3] = (O) => a.value = O),
              groups: f(ie),
              "result-count": f(ee),
              ready: f(w),
              searching: f(Dt),
              "can-recommend": f(U).length > 0,
              notice: f(qt),
              disabled: ce.value,
              "is-picked": Xt,
              "picked-elsewhere": Qt,
              onRecommend: f(jt),
              onMatchCatalog: f(Ut),
              onToggle: A[4] || (A[4] = (O) => ye(f(oo)(r.value, f(X)(O))))
            }, null, 8, ["prompt", "query", "groups", "result-count", "ready", "searching", "can-recommend", "notice", "disabled", "onRecommend", "onMatchCatalog"])
          ], 512), [
            [Ge, s.value === "browse"]
          ]),
          c("div", Es, [
            c("button", {
              type: "button",
              class: "obm-back",
              onClick: A[5] || (A[5] = (O) => f(t)("back", void 0))
            }, "‹ Back")
          ])
        ]),
        B(Ss, {
          included: Ke.value.map((O) => O.title),
          rows: Ce.value,
          checking: !f(w),
          notice: f(g),
          running: ce.value,
          interrupted: ve.value && f(m),
          ledger: He.value,
          completed: He.value.filter((O) => O.status === "installed").length,
          total: He.value.length,
          action: Wt.value,
          setups: f(x),
          "setup-error": f(qe),
          "finishing-setups": f(E),
          "can-finish-setups": f(je).length > 0,
          onAction: Yt,
          onOpenModules: f(Z).openModules,
          onFinishSetups: f(Ue)
        }, null, 8, ["included", "rows", "checking", "notice", "running", "interrupted", "ledger", "completed", "total", "action", "setups", "setup-error", "finishing-setups", "can-finish-setups", "onOpenModules", "onFinishSetups"])
      ])
    ]));
  }
});
export {
  Vs as default
};
//# sourceMappingURL=OnboardRecommendations-CSmoXIuv.js.map
