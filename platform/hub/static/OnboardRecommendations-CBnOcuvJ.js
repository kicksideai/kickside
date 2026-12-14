import { mergeProps as H, resolveDirective as gt, withDirectives as ue, openBlock as d, createBlock as ye, resolveDynamicComponent as Ye, withCtx as _e, renderSlot as Le, normalizeClass as oe, createElementBlock as f, createElementVNode as c, createCommentVNode as x, defineComponent as ke, unref as b, createVNode as L, Fragment as G, renderList as ee, createTextVNode as Z, toDisplayString as w, ref as O, computed as C, useModel as it, withKeys as Ut, withModifiers as Ht, vModelText as rt, normalizeStyle as vt, mergeModels as lt, watch as Gt, onMounted as Qt, onBeforeUnmount as Yt, vShow as Ue } from "vue";
import { Icon as _ } from "@iconify/vue";
import { api as Xe } from "@wippy-fe/proxy";
import { B as Re, R as mt, a as tt, f as nt, p as Xt, b as Jt, Q as Pe, z as Me, s as Zt, o as He, T as en, C as tn, K as Ne, j as nn, V as ct, A as on } from "./wc-runtime-AD174tJY.js";
import { s as an, F as sn, h as rn, i as ln, H as yt, b as te, k as be, m as we, c as se, A as wt, I as cn, a as dn, y as un, x as bn, z as fn } from "./requiredSetup-vP4SOf7D.js";
var pn = {
  root: function(t) {
    var n = t.instance, o = t.props;
    return ["p-tab", {
      "p-tab-active": n.active,
      "p-disabled": o.disabled
    }];
  }
}, hn = Re.extend({
  name: "tab",
  classes: pn
}), gn = {
  name: "BaseTab",
  extends: tt,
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
  style: hn,
  provide: function() {
    return {
      $pcTab: this,
      $parentInstance: this
    };
  }
}, kt = {
  name: "Tab",
  extends: gn,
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
      Jt(n), this.scrollInView(n);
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
      return Xt((t = this.$pcTabs) === null || t === void 0 ? void 0 : t.d_value, this.value);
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
      return H(this.asAttrs, this.a11yAttrs, this.ptmi("root", this.ptParams));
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
      return nt({
        active: this.active
      });
    }
  },
  directives: {
    ripple: mt
  }
};
function vn(e, t, n, o, a, s) {
  var i = gt("ripple");
  return e.asChild ? Le(e.$slots, "default", {
    key: 1,
    dataP: s.dataP,
    class: oe(e.cx("root")),
    active: s.active,
    a11yAttrs: s.a11yAttrs,
    onClick: s.onClick
  }) : ue((d(), ye(Ye(e.as), H({
    key: 0,
    class: e.cx("root"),
    "data-p": s.dataP,
    onClick: s.onClick
  }, s.attrs), {
    default: _e(function() {
      return [Le(e.$slots, "default")];
    }),
    _: 3
  }, 16, ["class", "data-p", "onClick"])), [[i]]);
}
kt.render = vn;
var $t = {
  name: "ChevronLeftIcon",
  extends: Zt
};
function mn(e) {
  return $n(e) || kn(e) || wn(e) || yn();
}
function yn() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function wn(e, t) {
  if (e) {
    if (typeof e == "string") return Je(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Je(e, t) : void 0;
  }
}
function kn(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function $n(e) {
  if (Array.isArray(e)) return Je(e);
}
function Je(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
  return o;
}
function Cn(e, t, n, o, a, s) {
  return d(), f("svg", H({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), mn(t[0] || (t[0] = [c("path", {
    d: "M9.61296 13C9.50997 13.0005 9.40792 12.9804 9.3128 12.9409C9.21767 12.9014 9.13139 12.8433 9.05902 12.7701L3.83313 7.54416C3.68634 7.39718 3.60388 7.19795 3.60388 6.99022C3.60388 6.78249 3.68634 6.58325 3.83313 6.43628L9.05902 1.21039C9.20762 1.07192 9.40416 0.996539 9.60724 1.00012C9.81032 1.00371 10.0041 1.08597 10.1477 1.22959C10.2913 1.37322 10.3736 1.56698 10.3772 1.77005C10.3808 1.97313 10.3054 2.16968 10.1669 2.31827L5.49496 6.99022L10.1669 11.6622C10.3137 11.8091 10.3962 12.0084 10.3962 12.2161C10.3962 12.4238 10.3137 12.6231 10.1669 12.7701C10.0945 12.8433 10.0083 12.9014 9.91313 12.9409C9.81801 12.9804 9.71596 13.0005 9.61296 13Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
$t.render = Cn;
var Sn = {
  root: "p-tablist",
  content: "p-tablist-content p-tablist-viewport",
  tabList: "p-tablist-tab-list",
  activeBar: "p-tablist-active-bar",
  prevButton: "p-tablist-prev-button p-tablist-nav-button",
  nextButton: "p-tablist-next-button p-tablist-nav-button"
}, Tn = Re.extend({
  name: "tablist",
  classes: Sn
}), An = {
  name: "BaseTabList",
  extends: tt,
  props: {},
  style: Tn,
  provide: function() {
    return {
      $pcTabList: this,
      $parentInstance: this
    };
  }
}, Ct = {
  name: "TabList",
  extends: An,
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
      t.scrollLeft = ct(t) ? -1 * l : l;
    },
    onNextButtonClick: function() {
      var t = this.$refs.content, n = this.getVisibleButtonWidths(), o = He(t) - n, a = Math.abs(t.scrollLeft), s = o * 0.8, i = a + s, l = t.scrollWidth - o, r = Math.min(i, l);
      t.scrollLeft = ct(t) ? -1 * r : r;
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
        this.$pcTabs.isVertical() ? (o.style.height = tn(s) + "px", o.style.top = Ne(s).top - Ne(a).top + "px") : (o.style.width = nn(s) + "px", o.style.left = Ne(s).left - Ne(a).left + "px");
      }
    },
    updateButtonState: function() {
      var t = this.$refs, n = t.list, o = t.content, a = o.scrollTop, s = o.scrollWidth, i = o.scrollHeight, l = o.offsetWidth, r = o.offsetHeight, u = Math.abs(o.scrollLeft), p = [He(o), en(o)], g = p[0], v = p[1];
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
      return nt({
        scrollable: this.$pcTabs.scrollable
      });
    }
  },
  components: {
    ChevronLeftIcon: $t,
    ChevronRightIcon: an
  },
  directives: {
    ripple: mt
  }
}, xn = ["data-p"], Ln = ["aria-label", "tabindex"], Bn = ["data-p"], In = ["aria-orientation"], On = ["aria-label", "tabindex"];
function Pn(e, t, n, o, a, s) {
  var i = gt("ripple");
  return d(), f("div", H({
    ref: "list",
    class: e.cx("root"),
    "data-p": s.dataP
  }, e.ptmi("root")), [s.showNavigators && a.isPrevButtonEnabled ? ue((d(), f("button", H({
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
  }), [(d(), ye(Ye(s.templates.previcon || "ChevronLeftIcon"), H({
    "aria-hidden": "true"
  }, e.ptm("prevIcon")), null, 16))], 16, Ln)), [[i]]) : x("", !0), c("div", H({
    ref: "content",
    class: e.cx("content"),
    onScroll: t[1] || (t[1] = function() {
      return s.onScroll && s.onScroll.apply(s, arguments);
    }),
    "data-p": s.dataP
  }, e.ptm("content")), [c("div", H({
    ref: "tabs",
    class: e.cx("tabList"),
    role: "tablist",
    "aria-orientation": s.$pcTabs.orientation || "horizontal"
  }, e.ptm("tabList")), [Le(e.$slots, "default"), c("span", H({
    ref: "inkbar",
    class: e.cx("activeBar"),
    role: "presentation",
    "aria-hidden": "true"
  }, e.ptm("activeBar")), null, 16)], 16, In)], 16, Bn), s.showNavigators && a.isNextButtonEnabled ? ue((d(), f("button", H({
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
  }), [(d(), ye(Ye(s.templates.nexticon || "ChevronRightIcon"), H({
    "aria-hidden": "true"
  }, e.ptm("nextIcon")), null, 16))], 16, On)), [[i]]) : x("", !0)], 16, xn);
}
Ct.render = Pn;
var Nn = `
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
`, _n = {
  root: function(t) {
    var n = t.props;
    return ["p-tabs p-component", {
      "p-tabs-scrollable": n.scrollable
    }];
  }
}, Mn = Re.extend({
  name: "tabs",
  style: Nn,
  classes: _n
}), En = {
  name: "BaseTabs",
  extends: tt,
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
  style: Mn,
  provide: function() {
    return {
      $pcTabs: this,
      $parentInstance: this
    };
  }
}, St = {
  name: "Tabs",
  extends: En,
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
function Rn(e, t, n, o, a, s) {
  return d(), f("div", H({
    class: e.cx("root")
  }, e.ptmi("root")), [Le(e.$slots, "default")], 16);
}
St.render = Rn;
const zn = {
  key: 0,
  class: "kx-system-tab-count"
}, Fn = /* @__PURE__ */ ke({
  __name: "SystemTabs",
  props: {
    value: {},
    label: {},
    items: {}
  },
  emits: ["update:value"],
  setup(e) {
    return (t, n) => (d(), ye(b(St), {
      class: "kx-system-tabs",
      "data-kx-separator": "surface",
      value: e.value,
      "onUpdate:value": n[0] || (n[0] = (o) => t.$emit("update:value", String(o)))
    }, {
      default: _e(() => [
        L(b(Ct), {
          pt: { tabList: { "aria-label": e.label } }
        }, {
          default: _e(() => [
            (d(!0), f(G, null, ee(e.items, (o) => (d(), ye(b(kt), H({
              key: o.value,
              value: o.value
            }, { ref_for: !0 }, o.controls ? { "aria-controls": o.controls } : {}), {
              default: _e(() => [
                Z(w(o.label), 1),
                o.count !== void 0 ? (d(), f("b", zn, w(o.count), 1)) : x("", !0)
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
}), Kn = () => on(), Q = (e) => e.trim().toLowerCase();
function ot(e, t) {
  return e.includes(t) ? e.filter((n) => n !== t) : [...e, t];
}
function Tt() {
  return { offers: [], addons: {}, choices: {}, connections: [], extras: [] };
}
function Vn(e) {
  return {
    ...Tt(),
    offers: e.filter((t) => t.placement === "offer" && t.selected).map((t) => t.id)
  };
}
function qn(e, t) {
  return { ...e, offers: ot(e.offers, t) };
}
function Dn(e, t, n) {
  return {
    ...e,
    addons: { ...e.addons, [t]: ot(e.addons[t] || [], Q(n)) }
  };
}
function jn(e, t, n, o) {
  const a = { ...e.choices[t] || {} };
  return o ? a[n] = Q(o) : delete a[n], { ...e, choices: { ...e.choices, [t]: a } };
}
function Wn(e, t) {
  return { ...e, connections: ot(e.connections, Q(t)) };
}
function Un(e, t) {
  const n = t.trim(), o = e.extras.some((a) => Q(a) === Q(n));
  return {
    ...e,
    extras: o ? e.extras.filter((a) => Q(a) !== Q(n)) : [...e.extras, n]
  };
}
function Hn(e, t) {
  const n = [...e.extras], o = new Set(n.map(Q));
  for (const a of t) {
    const s = a.trim();
    !s || o.has(Q(s)) || (o.add(Q(s)), n.push(s));
  }
  return { ...e, extras: n };
}
function At(e, t) {
  if (!e.needsModel || t[e.needsModel] === !0) return { available: !0 };
  const n = t[e.needsModel], o = n === void 0 ? "checking" : n === null ? "unchecked" : "missing";
  return { available: !1, capability: e.needsModel, reason: o };
}
function xt(e, t, n) {
  return (e.addons[t] || []).includes(Q(n));
}
function Ze(e, t, n) {
  return e.choices[t]?.[n] || null;
}
function ze(e, t) {
  return e.known && e.keys.has(Q(t));
}
function Gn(e, t, n) {
  return e.packages.length && e.packages.every((o) => ze(n, o.component)) ? "installed" : t.offers.includes(e.id) ? "selected" : "add";
}
function Qn(e, t, n, o) {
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
        xt(t, r.id, u.component) && At(u, o).available && i(l(u, "addon", r.id));
      for (const u of r.chooseOne) {
        const p = Ze(t, r.id, u.id), g = u.options.find((v) => Q(v.component) === p);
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
function Yn(e, t) {
  return e.filter((n) => n.placement === "offer" && t.offers.includes(n.id) || n.placement === "connection" && n.packages.some((o) => t.connections.includes(Q(o.component)))).map((n) => n.id);
}
function Xn(e) {
  return new Set(e.filter((t) => t.placement === "administrator").flatMap((t) => t.packages.map((n) => Q(n.component))));
}
function Jn({ hub: e, installed: t, installedCount: n, error: o, selectableCandidates: a, candidateKey: s, candidateById: i, queuedLabel: l, profileParameters: r, loadInstalled: u, apiMessage: p }) {
  const g = O([]), v = O(!1), h = O(0), y = O(0), B = O([]), J = /* @__PURE__ */ new Map();
  function ae(T) {
    return g.value.some((I) => I.toLowerCase() === s(T));
  }
  function re(T) {
    const I = te(T).trim(), M = I.toLowerCase();
    !I || !i(I) || v.value || (g.value = ae(T) ? g.value.filter((F) => F.toLowerCase() !== M) : [...g.value, I], N());
  }
  function le(T) {
    const I = [...g.value], M = new Set(I.map((F) => F.toLowerCase()));
    for (const F of T) {
      const P = i(F);
      if (!P) continue;
      const D = te(P).trim(), Y = D.toLowerCase();
      !D || M.has(Y) || (M.add(Y), I.push(D));
    }
    g.value = I, N();
  }
  function N() {
    h.value = 0, y.value = 0, B.value = [];
  }
  function E(T, I, M) {
    const F = T.toLowerCase();
    B.value = B.value.map((P) => P.component.toLowerCase() === F ? { ...P, status: I, message: M } : P);
  }
  function V() {
    B.value.length && (B.value = B.value.map((T) => t.value.has(T.component.toLowerCase()) && !J.has(T.component.toLowerCase()) ? { ...T, status: "installed" } : T), h.value = B.value.filter((T) => T.status === "installed").length);
  }
  async function q() {
    if (v.value || !g.value.length) return;
    v.value = !0, o.value = "";
    try {
      if (await u(), V(), T(), !g.value.length) return;
      (!y.value || !B.value.length) && (h.value = 0, y.value = g.value.length, B.value = g.value.map((P) => ({
        component: P,
        label: l(P),
        status: "pending"
      })));
      const I = [...g.value], M = [];
      let F = !1;
      g.value = [];
      for (const P of I) {
        E(P, "installing");
        try {
          const D = P.toLowerCase();
          let Y = J.get(D);
          if (!t.value.has(D) || !Y) {
            const ge = r(P), ce = {
              component: P,
              migration_policy: "up",
              ...ge?.length ? { parameters: ge } : {}
            }, U = Date.now() + 15e3;
            for (; !(await e.securityProjectionStatus()).current; ) {
              const fe = U - Date.now();
              if (fe <= 0) throw new Error("Security permissions do not become current after installation.");
              await new Promise(($e) => setTimeout($e, Math.min(250, fe)));
            }
            const ie = await e.planInstall(ce);
            Y = sn(ie.requirements || []);
            const de = rn(ie);
            if (de) throw new Error(de);
            Y.length && J.set(D, Y), await ln(e, ie);
          }
          await yt(e, Y), J.delete(D);
        } catch (D) {
          const Y = p(D, "Install failed.");
          E(P, "failed", Y), M.push(P);
          continue;
        }
        E(P, "installed"), n.value++, h.value++, window.dispatchEvent(new CustomEvent("kickside:modules-changed")), window.dispatchEvent(new CustomEvent("kickside:nav-changed"));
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
    function T() {
      const I = new Set(a().map(s));
      g.value = g.value.filter((M, F, P) => {
        const D = M.toLowerCase();
        return (I.has(D) || J.has(D)) && P.findIndex((Y) => Y.toLowerCase() === D) === F;
      });
    }
  }
  return { queue: g, advancing: v, queueCompleted: h, queueTotal: y, queueLedger: B, toggleQueued: re, addQueued: le, isQueued: ae, resetRunProgress: N, setLedgerStatus: E, reconcileLedgerWithInstalled: V, startQueue: q };
}
const Zn = [
  { id: "connections", label: "Connect services", terms: ["connection", "integration", "oauth", "provider"] },
  { id: "automation", label: "Build automations", terms: ["automation", "workflow", "sync", "webhook"] },
  { id: "knowledge", label: "Give agents knowledge", terms: ["knowledge", "documents", "search", "memory"] },
  { id: "analysis", label: "Analyze data", terms: ["analysis", "data", "statistics", "reporting"] },
  { id: "crm", label: "Manage customer data", terms: ["crm", "contacts", "customers", "sales"] },
  { id: "agents", label: "Add agent capabilities", terms: ["agents", "tools", "skills", "mcp"] }
], dt = "kickside", eo = 60, Lt = 100, to = 240, no = 8, oo = 48, ao = 80, so = /* @__PURE__ */ new Set([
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
function Ae(e, t) {
  return K(e).slice(0, t);
}
function io(e) {
  return e.slice(0, eo).map((t) => ({
    component: te(t).trim(),
    title: Ae(se(t), Lt),
    description: Ae(t.description, to),
    keywords: (t.keywords || []).slice(0, no).map((n) => Ae(String(n), oo)).filter(Boolean)
  })).filter((t) => t.component);
}
function ro(e, t, n) {
  const o = /* @__PURE__ */ new Map();
  for (const l of n) {
    const r = Ae(se(l), Lt);
    if (r)
      for (const u of be(l)) o.has(u) || o.set(u, r);
  }
  const a = /* @__PURE__ */ new Map(), s = (l, r, u) => {
    const p = K(l), g = p.toLowerCase();
    if (!p) return;
    const v = o.get(g), h = Ae(r, 48), y = a.get(g);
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
  return Array.from(a.values()).sort((l, r) => +(l.relationship === "transitive") - +(r.relationship === "transitive") || X(l.component, r.component)).slice(0, ao);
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
function ut(e, t) {
  const n = /* @__PURE__ */ new Set();
  for (const a of e.toLowerCase().match(/[a-z0-9][a-z0-9_-]{2,}/g) || [])
    so.has(a) || n.add(a);
  const o = new Set(Array.from(t, (a) => String(a)));
  for (const a of Zn)
    if (o.has(a.id))
      for (const s of a.terms) n.add(s);
  return Array.from(n);
}
function lo(e) {
  return {
    component: te(e).toLowerCase(),
    title: se(e).toLowerCase(),
    description: K(e.description).toLowerCase(),
    keywords: new Set((e.keywords || []).map((t) => String(t).trim().toLowerCase()).filter(Boolean))
  };
}
function co(e, t) {
  if (t.length === 0) return 1;
  const n = lo(e);
  let o = 0;
  for (const a of t)
    n.keywords.has(a) && (o += 40), n.component.split(/[^a-z0-9]+/).includes(a) ? o += 28 : n.component.includes(a) && (o += 12), n.title.split(/[^a-z0-9]+/).includes(a) ? o += 24 : n.title.includes(a) && (o += 10), n.description.includes(a) && (o += 5);
  return o;
}
function uo(e, t = []) {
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
function bo(e, t) {
  const n = /* @__PURE__ */ new Map(), o = e.slice().sort((a, s) => {
    const i = be(a)[0] || "", l = be(s)[0] || "";
    return X(i, l) || Number(we(s)) - Number(we(a)) || X(xe(a), xe(s)) || X(se(a), se(s)) || X(K(a.description), K(s.description)) || X((a.keywords || []).map(String).sort(X).join("\0"), (s.keywords || []).map(String).sort(X).join("\0")) || Ee(s.total_downloads) - Ee(a.total_downloads) || X(K(a.type), K(s.type)) || X(K(a.latest_version), K(s.latest_version)) || X(K(a.id), K(s.id));
  });
  for (const a of o) {
    if (!wt(a) || cn(a)) continue;
    const s = be(a), i = s[0];
    !i || s.some((l) => t.has(l)) || n.has(i) || n.set(i, a);
  }
  return Array.from(n.values());
}
function bt(e, t, n = 5) {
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
function fo(e, t = 3) {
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
  return e.map((n) => ({ module: n, score: co(n, t) })).filter((n) => t.length === 0 || n.score > 0).sort((n, o) => o.score - n.score || Ee(o.module.total_downloads) - Ee(n.module.total_downloads) || X(se(n.module), se(o.module)) || X(te(n.module), te(o.module))).map((n) => n.module);
}
function Ee(e) {
  const t = Number(e);
  return Number.isFinite(t) ? t : 0;
}
function Qe(e, t, n) {
  const o = e.filter((u) => !we(u)), a = Ge(
    o.filter((u) => xe(u).toLowerCase() === dt),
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
      e.filter((v) => we(v) && xe(v).toLowerCase() === u),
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
    o.filter((u) => xe(u).toLowerCase() !== dt),
    t
  );
  return r.length && s.push({ id: "community", title: "Other available modules", modules: r, private: !1 }), s;
}
const Bt = "kickside.hub:onboarding_profile", po = /^[a-z0-9][a-z0-9._-]*\/[a-z0-9][a-z0-9._-]*$/i, It = /^[a-z0-9][a-z0-9._-]*$/i, ho = /* @__PURE__ */ new Set(["offer", "included", "connection", "administrator"]);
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
function go(e) {
  const t = he(e);
  return { ...he(t.data), ...t };
}
function vo(e) {
  if (typeof e == "boolean") return e;
  if (typeof e == "number") return Number.isFinite(e) ? e : null;
  if (Array.isArray(e)) return e;
  if (e && typeof e == "object") return he(e);
  const t = W(e, 500);
  return t || null;
}
function mo(e) {
  if (!Array.isArray(e)) return [];
  const t = [], n = /* @__PURE__ */ new Set();
  for (const o of e) {
    const a = he(o), s = W(a.name, 200), i = vo(a.value);
    !s || i === null || n.has(s) || (n.add(s), t.push({ name: s, value: i }));
  }
  return t;
}
function yo(e) {
  const t = typeof e == "string" ? { component: e } : he(e), n = W(t.component, 200);
  if (!po.test(n)) return null;
  const o = W(t.title, 100), a = W(t.description, 200), s = W(t.needs_model, 40), i = mo(t.parameters);
  return {
    component: n,
    ...o ? { title: o } : {},
    ...a ? { description: a } : {},
    ...i.length ? { parameters: i } : {},
    ...It.test(s) ? { needsModel: s } : {}
  };
}
function et(e, t) {
  if (!Array.isArray(e)) return [];
  const n = [];
  for (const o of e) {
    const a = yo(o), s = a?.component.toLowerCase();
    !a || !s || t.has(s) || (t.add(s), n.push(a));
  }
  return n;
}
function Ot(e) {
  return e.map(({ needsModel: t, ...n }) => n);
}
function wo(e, t) {
  if (!Array.isArray(e)) return [];
  const n = [], o = /* @__PURE__ */ new Set();
  for (const a of e) {
    const s = he(a), i = W(s.id, 80), l = W(s.title, 100);
    if (!It.test(i) || !l || o.has(i)) continue;
    const r = Ot(et(s.options, t));
    r.length < 2 || (o.add(i), n.push({ id: i, title: l, description: W(s.description, 200), options: r }));
  }
  return n;
}
function ko(e) {
  if (W(e.within, 80)) return "within";
  const t = W(e.placement, 40);
  return ho.has(t) ? t : "offer";
}
function ft(e) {
  return [...e.packages, ...e.addons, ...e.chooseOne.flatMap((n) => n.options)].map((n) => `${n.component}\0${n.title || ""}\0${JSON.stringify(n.parameters || [])}`).join("");
}
function $o(e) {
  if (!Array.isArray(e)) return [];
  const t = [];
  for (const o of e) {
    const a = go(o), s = he(a.meta);
    if (s.type !== Bt || s.private === !0 || a.enabled === !1) continue;
    const i = W(a.profile, 80) || W(a.key, 80) || W(a.id, 160), l = W(a.title, 100);
    if (!i || !l) continue;
    const r = ko(a), u = /* @__PURE__ */ new Set(), p = Ot(et(a.packages, u)), g = r === "offer", v = W(a.within, 80);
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
      addons: g ? et(a.addons, u) : [],
      chooseOne: g ? wo(a.choose_one, u) : []
    });
  }
  t.sort((o, a) => pe(o.id, a.id) || o.order - a.order || pe(o.title, a.title) || pe(o.description, a.description) || pe(o.placement, a.placement) || Number(a.selected) - Number(o.selected) || pe(ft(o), ft(a)));
  const n = /* @__PURE__ */ new Map();
  for (const o of t) {
    const a = o.id.toLowerCase();
    n.has(a) || n.set(a, o);
  }
  return Array.from(n.values()).sort((o, a) => o.order - a.order || pe(o.title, a.title) || pe(o.id, a.id));
}
function pt(e) {
  return [...e.packages, ...e.addons, ...e.chooseOne.flatMap((t) => t.options)];
}
const ht = 100;
function Co({ hub: e, prompt: t, browseQuery: n }) {
  const o = O(!0), a = O(""), s = O(""), i = O(!1), l = O(""), r = O(!1), u = O([]), p = O([]), g = O(/* @__PURE__ */ new Set()), v = O([]), h = O([]), y = O([]), B = O(0);
  let J = Promise.resolve();
  const ae = C(() => ut(t.value, /* @__PURE__ */ new Set())), re = C(() => ut(n.value, /* @__PURE__ */ new Set())), le = C(() => Xn(u.value)), N = C(() => {
    const m = /* @__PURE__ */ new Map();
    for (const k of u.value)
      if (k.placement !== "administrator")
        for (const S of pt(k)) {
          const A = S.component.toLowerCase();
          m.set(A, m.get(A) || !1 || k.publicOnly);
        }
    return m;
  }), E = C(() => bo(p.value, g.value).filter((m) => !le.value.has(U(m)))), V = C(() => new Set(E.value.map(U))), q = C(() => new Set(p.value.filter((m) => m.visibility === "public" && !we(m) && wt(m) && (!m.status || m.status === "published") && !!m.latest_version).map(U))), T = C(() => p.value.filter((m) => {
    const k = U(m);
    return le.value.has(k) ? !1 : N.value.has(k) ? !N.value.get(k) || q.value.has(k) : V.value.has(k);
  })), I = C(() => new Set(T.value.map(U))), M = C(() => Qe(E.value, [], y.value)), F = C(() => Qe(E.value, ae.value, y.value)), P = C(() => Qe(E.value, re.value, y.value)), D = C(() => P.value.reduce((m, k) => m + k.modules.length, 0)), Y = C(() => ro(
    v.value,
    h.value,
    p.value
  )), ge = C(() => ({ known: r.value, keys: g.value }));
  function ce(m, k) {
    const S = m?.response?.data;
    return typeof S?.error == "string" && S.error ? S.error : m instanceof Error && m.message ? m.message : k;
  }
  function U(m) {
    return te(m).toLowerCase();
  }
  function ie(m) {
    const k = m.toLowerCase();
    return T.value.find((S) => U(S) === k) || null;
  }
  function de(m) {
    const k = m.toLowerCase();
    for (const S of u.value) {
      const A = pt(S).find((j) => j.component.toLowerCase() === k);
      if (A?.title) return A.title;
    }
    return "";
  }
  function fe(m) {
    const k = de(m);
    if (k) return k;
    const S = ie(m);
    return S ? se(S) : m.split("/").pop() || m;
  }
  function $e(m) {
    const k = m.toLowerCase();
    return r.value && g.value.has(k) ? "available" : i.value ? I.value.has(k) ? "available" : "unavailable" : "checking";
  }
  function ve(m) {
    const k = new Map(p.value.map((S) => [U(S), S]));
    for (const S of m) {
      const A = U(S);
      A && !k.has(A) && k.set(A, S);
    }
    p.value = Array.from(k.values());
  }
  async function Ce() {
    const m = await e.listDependencies({ includeEntries: !1, includeMigrations: !1 });
    v.value = m.dependencies || [], h.value = m.modules || [], g.value = uo(
      m.dependencies || [],
      m.modules || []
    ), r.value = !0;
  }
  async function Se() {
    const m = [];
    for (let k = 0; ; k += ht) {
      const { data: S } = await Xe.get("/api/v1/keeper/registry/entries", {
        params: { kind: "registry.entry", "meta.type": Bt, limit: ht, offset: k }
      });
      for (const A of Array.isArray(S?.entries) ? S.entries : []) {
        const j = A && typeof A == "object" ? A.id : void 0;
        typeof j == "string" && j && m.push(j);
      }
      if (S?.has_more !== !0) return m;
    }
  }
  async function Fe() {
    try {
      const m = await Se(), k = [], S = await Promise.all(m.map(async (A) => {
        try {
          const { data: j } = await Xe.get("/api/v1/keeper/registry/entry", { params: { id: A } });
          if (j?.entry) return j.entry;
        } catch {
        }
        return k.push(A), null;
      }));
      u.value = $o(S.filter(Boolean)), k.length ? a.value = `Some setup offers could not be read: ${k.sort().join(", ")}.` : a.value = u.value.length ? "" : "No setup offers are declared. You can still browse the catalog.";
    } catch (m) {
      u.value = [], a.value = ce(m, "Setup offers could not be loaded. You can still browse the catalog.");
    }
  }
  async function Ke(m) {
    y.value = m.authenticated && m.expired !== !0 ? m.orgs || [] : [];
    const k = await Promise.all(y.value.map((S) => String(S.name || "").trim()).filter(Boolean).map((S) => e.fetchAllByKeyword(S).catch(() => [])));
    for (const S of k) ve(S);
  }
  async function Te() {
    const m = new Set(p.value.map(U)), k = [];
    for (const [A, j] of N.value)
      (j ? !q.value.has(A) : !m.has(A)) && k.push([A, j]);
    const S = await Promise.all(k.map(([A, j]) => {
      const qe = A.split("/").pop() || A;
      return e.browseModules({ query: qe, pageSize: 100, ...j ? { visibility: "public" } : {} }).then((De) => (De.items || []).filter((je) => U(je) === A)).catch(() => []);
    }));
    for (const A of S) ve(A);
  }
  async function ne(m, k) {
    ve(await m), await Ke(await k), await Te();
  }
  async function Ve() {
    o.value = !0, i.value = !1, l.value = "", p.value = [];
    const m = e.fetchAllByKeyword(["kickside", "kickside-plugin"]), k = e.authStatus().catch(() => ({ success: !0, authenticated: !1 })), S = Ce().catch((j) => {
      l.value = ce(j, "Installed modules could not be read.");
    }), A = Fe().finally(() => {
      o.value = !1;
    });
    J = Promise.all([A, S]).then(() => ne(m, k)).catch((j) => {
      l.value = ce(j, "The Hub catalog could not be read.");
    }).finally(() => {
      i.value = !0;
    }), await A;
  }
  function Be() {
    return J;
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
    available: E,
    selectableCandidates: T,
    catalogGroups: M,
    matchingGroups: F,
    browseGroups: P,
    browseResultCount: D,
    workspaceComponents: Y,
    apiMessage: ce,
    candidateKey: U,
    candidateById: ie,
    queuedLabel: fe,
    availability: $e,
    mergeCandidates: ve,
    loadInstalled: Ce,
    load: Ve,
    whenCatalogReady: Be
  };
}
function So({ hub: e, emit: t, prompt: n, tokens: o, catalogGroups: a, matchingGroups: s, workspaceComponents: i, mergeCandidates: l, addQueued: r, apiMessage: u, error: p }) {
  const g = O(!1), v = O(null);
  let h = null;
  async function y() {
    if (g.value) return;
    const N = o.value.slice(0, 6);
    if (N.length) {
      g.value = !0, p.value = "";
      try {
        const E = await Promise.all(N.map((T) => e.browseModules({ query: T, pageSize: 100 }).then((I) => I.items || []).catch(() => [])));
        for (const T of E) l(T);
        const V = a.value.flatMap((T) => T.modules), q = await ae(V);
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
      } catch (E) {
        v.value = { tone: "warning", message: u(E, "AI recommendations are unavailable.") };
      } finally {
        g.value = !1;
      }
    }
  }
  function B() {
    return n.value.trim();
  }
  function J(N, E) {
    if (Array.isArray(N)) return { status: "success", ids: bt(N, E) };
    if (!N || typeof N != "object") return { status: "error", ids: [], message: "The recommendation service returned an invalid response." };
    const V = N;
    if (V.success === !0) return { status: "success", ids: bt(V.component_ids, E) };
    const q = typeof V.error == "string" && V.error.trim() ? V.error.trim() : "AI recommendations are unavailable.";
    return { status: V.code === "MODEL_UNAVAILABLE" ? "unavailable" : "error", ids: [], message: q };
  }
  async function ae(N) {
    const E = io(N), V = E.map((T) => T.component);
    if (!V.length) return { status: "error", ids: [], message: "No installable catalog packages are available." };
    h && h.abort();
    const q = new AbortController();
    return h = q, new Promise((T) => {
      let I = !1, M = !1;
      const F = (D) => {
        I || (I = !0, clearTimeout(P), h === q && (h = null), T(J(D, V)));
      }, P = setTimeout(() => {
        q.abort(), F({ success: !1, code: "TIMEOUT", error: "AI recommendations timed out." });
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
        respond: F
      }), M || F({ success: !1, code: "MODEL_UNAVAILABLE", error: "No configured AI model is available for this onboarding session." });
    });
  }
  function re() {
    const N = fo(s.value);
    if (!N.length) {
      v.value = { tone: "info", message: "No catalog packages matched. Try another description or browse packages." };
      return;
    }
    r(N), v.value = {
      tone: "info",
      message: `${N.length} package${N.length === 1 ? "" : "s"} matched from catalog metadata and added to your selection.`
    };
  }
  function le() {
    h?.abort(), h = null;
  }
  return { searching: g, recommendationNotice: v, recommend: y, matchCatalog: re, abort: le };
}
const To = 8e3;
function Ao(e) {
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
    }, To);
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
function xo(e, t) {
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
        await yt(e, s.value);
      } catch (r) {
        a.value = `${t(r, "Required setup did not finish.")} Run the setup again, or continue and finish it later in Settings, Modules.`;
      }
      await i(), o.value = !1;
    }
  }
  return { pending: n, finishing: o, setupError: a, runnable: s, refreshSetups: i, finishSetups: l };
}
var Lo = `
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
`, Bo = {
  root: {
    position: "relative"
  }
}, Io = {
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
}, Oo = Re.extend({
  name: "toggleswitch",
  style: Lo,
  classes: Io,
  inlineStyles: Bo
}), Po = {
  name: "BaseToggleSwitch",
  extends: dn,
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
  style: Oo,
  provide: function() {
    return {
      $pcToggleSwitch: this,
      $parentInstance: this
    };
  }
}, Pt = {
  name: "ToggleSwitch",
  extends: Po,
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
      return nt({
        checked: this.checked,
        disabled: this.disabled,
        invalid: this.$invalid
      });
    }
  }
}, No = ["data-p-checked", "data-p-disabled", "data-p"], _o = ["id", "checked", "tabindex", "disabled", "readonly", "aria-checked", "aria-labelledby", "aria-label", "aria-invalid"], Mo = ["data-p"], Eo = ["data-p"];
function Ro(e, t, n, o, a, s) {
  return d(), f("div", H({
    class: e.cx("root"),
    style: e.sx("root")
  }, s.getPTOptions("root"), {
    "data-p-checked": s.checked,
    "data-p-disabled": e.disabled,
    "data-p": s.dataP
  }), [c("input", H({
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
  }, s.getPTOptions("input")), null, 16, _o), c("div", H({
    class: e.cx("slider")
  }, s.getPTOptions("slider"), {
    "data-p": s.dataP
  }), [c("div", H({
    class: e.cx("handle")
  }, s.getPTOptions("handle"), {
    "data-p": s.dataP
  }), [Le(e.$slots, "handle", {
    checked: s.checked
  })], 16, Eo)], 16, Mo)], 16, No);
}
Pt.render = Ro;
const zo = ["aria-pressed", "aria-controls", "disabled"], Fo = { class: "obm-offer-icon" }, Ko = { class: "obm-offer-copy" }, Vo = { class: "obm-offer-title" }, qo = { class: "obm-offer-promise" }, Do = {
  key: 0,
  class: "obm-offer-hint"
}, jo = { class: "obm-offer-state" }, Wo = ["id"], Uo = ["aria-label"], Ho = { class: "obm-addon-copy" }, Go = { class: "obm-addon-title" }, Qo = {
  key: 0,
  class: "obm-addon-desc"
}, Yo = ["for"], Xo = { class: "obm-addon-title" }, Jo = {
  key: 0,
  class: "obm-addon-desc"
}, Zo = ["id"], ea = { class: "obm-choice-title" }, ta = {
  key: 0,
  class: "obm-choice-desc"
}, na = { class: "obm-choice-options" }, oa = ["name", "value", "checked", "disabled", "onChange"], aa = { key: 0 }, sa = { class: "obm-choice-option is-later" }, ia = ["name", "checked", "disabled", "onChange"], ra = /* @__PURE__ */ ke({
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
    const n = e, o = t, a = C(() => Gn(n.profile, n.selection, n.installed)), s = C(() => n.selection.offers.includes(n.profile.id)), i = C(() => n.profile.addons.length > 0 || n.profile.chooseOne.length > 0), l = C(() => ({ selected: "Selected", installed: "Installed", add: "Add" })[a.value]), r = C(() => ({
      selected: "tabler:circle-check-filled",
      installed: "tabler:circle-check",
      add: "tabler:circle-plus"
    })[a.value]), u = C(() => [
      ...n.profile.addons.map((v) => v.title || v.component),
      ...n.profile.chooseOne.map((v) => v.title)
    ].join(" · ")), p = C(() => `obm-offer-${n.profile.id}`);
    function g(v) {
      const h = At(v, n.capabilities);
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
        c("span", Fo, [
          L(b(_), {
            icon: e.profile.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ]),
        c("span", Ko, [
          c("span", Vo, w(e.profile.title), 1),
          c("span", qo, w(e.profile.description), 1),
          i.value && !s.value ? (d(), f("span", Do, "Optional: " + w(u.value), 1)) : x("", !0)
        ]),
        c("span", jo, [
          L(b(_), {
            icon: r.value,
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          Z(" " + w(l.value), 1)
        ])
      ], 8, zo),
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
              c("span", Ho, [
                c("span", Go, w(y.title || y.component), 1),
                y.description ? (d(), f("span", Qo, w(y.description), 1)) : x("", !0)
              ]),
              h[1] || (h[1] = c("span", { class: "obm-tag is-installed kx-tag-sm" }, "Installed", -1))
            ], 64)) : (d(), f(G, { key: 1 }, [
              c("label", {
                class: "obm-addon-copy",
                for: `${p.value}-${y.component}`
              }, [
                c("span", Xo, w(y.title || y.component), 1),
                y.description ? (d(), f("span", Jo, w(y.description), 1)) : x("", !0),
                g(y) ? (d(), f("span", {
                  key: 1,
                  id: `${p.value}-${y.component}-gate`,
                  class: "obm-tag is-gated kx-tag-sm"
                }, [
                  L(b(_), {
                    icon: "tabler:eye-off",
                    "aria-hidden": "true"
                  }),
                  Z(" " + w(g(y)), 1)
                ], 8, Zo)) : x("", !0)
              ], 8, Yo),
              L(b(Pt), {
                "input-id": `${p.value}-${y.component}`,
                "model-value": b(xt)(e.selection, e.profile.id, y.component) && !g(y),
                disabled: e.disabled || !!g(y),
                "aria-describedby": g(y) ? `${p.value}-${y.component}-gate` : void 0,
                "onUpdate:modelValue": (B) => o("addon", y.component)
              }, null, 8, ["input-id", "model-value", "disabled", "aria-describedby", "onUpdate:modelValue"])
            ], 64))
          ]))), 128))
        ], 8, Uo)) : x("", !0),
        (d(!0), f(G, null, ee(e.profile.chooseOne, (y) => (d(), f("fieldset", {
          key: y.id,
          class: "obm-choice"
        }, [
          c("legend", null, [
            c("span", ea, w(y.title), 1),
            y.description ? (d(), f("span", ta, w(y.description), 1)) : x("", !0)
          ]),
          c("div", na, [
            (d(!0), f(G, null, ee(y.options, (B) => (d(), f("label", {
              key: B.component,
              class: "obm-choice-option"
            }, [
              c("input", {
                type: "radio",
                name: `${p.value}-${y.id}`,
                value: B.component.toLowerCase(),
                checked: b(Ze)(e.selection, e.profile.id, y.id) === B.component.toLowerCase(),
                disabled: e.disabled,
                onChange: (J) => o("choose", y.id, B.component)
              }, null, 40, oa),
              c("span", null, [
                Z(w(B.title || B.component) + " ", 1),
                B.description ? (d(), f("small", aa, w(B.description), 1)) : x("", !0)
              ])
            ]))), 128)),
            c("label", sa, [
              c("input", {
                type: "radio",
                name: `${p.value}-${y.id}`,
                value: "",
                checked: !b(Ze)(e.selection, e.profile.id, y.id),
                disabled: e.disabled,
                onChange: (B) => o("choose", y.id, null)
              }, null, 40, ia),
              h[2] || (h[2] = c("span", null, "Choose later", -1))
            ])
          ])
        ]))), 128))
      ], 8, Wo)) : x("", !0)
    ], 2));
  }
}), la = { class: "obm-connections" }, ca = { class: "obm-panel-intro" }, da = ["aria-labelledby"], ua = ["id"], ba = { class: "obm-apps" }, fa = { class: "obm-app-copy" }, pa = { class: "obm-app-title" }, ha = {
  key: 0,
  class: "obm-app-desc"
}, ga = {
  key: 0,
  class: "obm-tag is-installed kx-tag-sm"
}, va = {
  key: 0,
  class: "obm-tag is-account kx-tag-sm"
}, ma = ["aria-pressed", "aria-label", "disabled", "onClick"], ya = /* @__PURE__ */ ke({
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
    return (i, l) => (d(), f("div", la, [
      c("p", ca, [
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
          Z(" " + w(r.title), 1)
        ], 8, ua),
        c("ul", ba, [
          (d(!0), f(G, null, ee(r.apps, (p) => (d(), f("li", {
            key: p.component,
            class: "obm-app"
          }, [
            c("span", fa, [
              c("span", pa, w(p.title || p.component), 1),
              p.description ? (d(), f("span", ha, w(p.description), 1)) : x("", !0)
            ]),
            b(ze)(e.installed, p.component) ? (d(), f("span", ga, "Installed")) : (d(), f(G, { key: 1 }, [
              r.needsAccount ? (d(), f("span", va, "Needs an account")) : x("", !0),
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
                Z(" " + w(s(p.component) ? "Added" : "Add"), 1)
              ], 10, ma)
            ], 64))
          ]))), 128))
        ])
      ], 8, da))), 128))
    ]));
  }
}), wa = { class: "obm-browse" }, ka = ["aria-busy"], $a = { class: "obm-search" }, Ca = ["disabled"], Sa = ["disabled"], Ta = { class: "obm-browse-search" }, Aa = { class: "obm-browse-count" }, xa = {
  key: 0,
  class: "obm-empty"
}, La = {
  key: 1,
  class: "obm-groups"
}, Ba = { class: "obm-group-head" }, Ia = { class: "obm-package-list" }, Oa = { class: "obm-package-icon" }, Pa = { class: "obm-package-body" }, Na = { class: "obm-package-title" }, _a = {
  key: 0,
  class: "obm-private"
}, Ma = ["aria-pressed", "aria-label", "disabled", "onClick"], Ea = {
  key: 2,
  class: "obm-empty"
}, Ra = { key: 0 }, za = /* @__PURE__ */ ke({
  __name: "OnboardBrowse",
  props: /* @__PURE__ */ lt({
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
  emits: /* @__PURE__ */ lt(["recommend", "matchCatalog", "toggle"], ["update:prompt", "update:query"]),
  setup(e, { emit: t }) {
    const n = it(e, "prompt"), o = it(e, "query"), a = t;
    return (s, i) => (d(), f("div", wa, [
      c("div", {
        class: "obm-prompt",
        "aria-busy": e.searching
      }, [
        i[6] || (i[6] = c("label", { for: "obm-need" }, "Recommend packages", -1)),
        c("div", $a, [
          L(b(_), {
            icon: "tabler:sparkles",
            "aria-hidden": "true"
          }),
          ue(c("input", {
            id: "obm-need",
            "onUpdate:modelValue": i[0] || (i[0] = (l) => n.value = l),
            placeholder: "Describe what this workspace should do",
            onKeydown: i[1] || (i[1] = Ut(Ht((l) => a("recommend"), ["prevent"]), ["enter"]))
          }, null, 544), [
            [rt, n.value]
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
            Z(" " + w(e.searching ? "Finding packages…" : "Recommend"), 1)
          ], 8, Ca)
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
          }, "Match catalog instead", 8, Sa)) : x("", !0)
        ], 2)) : x("", !0)
      ], 8, ka),
      c("div", Ta, [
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
          [rt, o.value]
        ]),
        c("span", Aa, w(e.ready ? `${e.resultCount} available` : "Loading"), 1),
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
      e.ready ? e.groups.length ? (d(), f("div", La, [
        (d(!0), f(G, null, ee(e.groups, (l) => (d(), f("section", {
          key: l.id,
          class: "obm-group"
        }, [
          c("div", Ba, [
            L(b(_), {
              icon: l.private ? "tabler:lock" : l.id === "official" ? "tabler:rosette-discount-check" : "tabler:packages",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            c("h3", null, w(l.title), 1),
            c("span", null, w(l.modules.length), 1)
          ]),
          c("ul", Ia, [
            (d(!0), f(G, null, ee(l.modules, (r) => (d(), f("li", {
              key: b(te)(r),
              class: "obm-package-row",
              style: vt({ "--module-accent": b(un)(r) })
            }, [
              c("div", Oa, [
                L(b(_), {
                  icon: b(bn)(r),
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              c("div", Pa, [
                c("div", Na, [
                  c("strong", null, w(b(se)(r)), 1),
                  b(we)(r) ? (d(), f("span", _a, "private")) : x("", !0)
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
                L(b(_), {
                  icon: e.isPicked(r) ? "tabler:check" : "tabler:plus",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                Z(" " + w(e.isPicked(r) ? "Added" : "Add"), 1)
              ], 10, Ma)
            ], 4))), 128))
          ])
        ]))), 128))
      ])) : (d(), f("div", Ea, [
        L(b(_), {
          icon: "tabler:package-off",
          "aria-hidden": "true"
        }),
        c("strong", null, w(o.value ? "No packages match this search" : "Everything available is already installed"), 1),
        o.value ? (d(), f("span", Ra, "Try another name or clear the search.")) : x("", !0)
      ])) : (d(), f("div", xa, [
        L(b(_), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        i[8] || (i[8] = c("span", null, "Loading the Hub catalog", -1))
      ]))
    ]));
  }
}), Fa = { class: "obm-review-head" }, Ka = {
  class: "obm-review-summary",
  "aria-live": "polite"
}, Va = ["aria-expanded", "aria-label"], qa = ["aria-valuenow"], Da = {
  id: "obm-review-details",
  class: "obm-review-details"
}, ja = {
  key: 0,
  class: "obm-review-block",
  "aria-label": "Already included"
}, Wa = { class: "obm-review-included" }, Ua = {
  key: 1,
  class: "obm-review-block",
  "aria-label": "Install progress"
}, Ha = { class: "obm-review-list" }, Ga = { class: "obm-review-name" }, Qa = {
  key: 0,
  class: "obm-review-error"
}, Ya = {
  key: 2,
  class: "obm-review-block",
  "aria-label": "Packages that will install"
}, Xa = {
  key: 0,
  class: "obm-review-list"
}, Ja = { class: "obm-review-name" }, Za = {
  key: 1,
  class: "obm-review-empty"
}, es = {
  key: 3,
  class: "obm-review-block is-missing",
  "aria-label": "Not available"
}, ts = { class: "obm-review-list" }, ns = { class: "obm-review-name" }, os = {
  key: 4,
  class: "obm-review-block",
  "aria-label": "Required setup"
}, as = {
  key: 0,
  class: "obm-review-error",
  role: "alert"
}, ss = {
  key: 1,
  class: "obm-review-list"
}, is = { class: "obm-review-name" }, rs = ["disabled"], ls = {
  key: 5,
  class: "obm-review-note"
}, cs = {
  key: 6,
  class: "obm-review-note is-warn",
  role: "status"
}, ds = ["disabled"], us = {
  key: 1,
  class: "obm-review-foot"
}, bs = /* @__PURE__ */ ke({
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
      c("div", Fa, [
        v[3] || (v[3] = c("h2", { id: "obm-review-title" }, "Your setup", -1)),
        c("span", Ka, w(r.value), 1),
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
        ], 8, Va)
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
      ], 8, qa)) : x("", !0),
      c("div", Da, [
        e.included.length ? (d(), f("section", ja, [
          v[4] || (v[4] = c("h3", null, "Already included", -1)),
          c("p", Wa, w(e.included.join(", ")), 1)
        ])) : x("", !0),
        e.ledger.length ? (d(), f("section", Ua, [
          c("h3", null, w(e.running ? "Installing" : "Install results"), 1),
          c("ul", Ha, [
            (d(!0), f(G, null, ee(e.ledger, (h) => (d(), f("li", {
              key: h.component,
              class: oe(`is-${h.status}`)
            }, [
              L(b(_), {
                icon: u[h.status],
                class: oe({ spin: h.status === "installing" }),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              c("span", Ga, [
                Z(w(h.label) + " ", 1),
                h.message ? (d(), f("small", Qa, w(h.message), 1)) : x("", !0)
              ]),
              c("em", null, w(p[h.status]), 1)
            ], 2))), 128))
          ])
        ])) : (d(), f("section", Ya, [
          v[5] || (v[5] = c("h3", null, "Will install", -1)),
          s.value.length ? (d(), f("ul", Xa, [
            (d(!0), f(G, null, ee(s.value, (h) => (d(), f("li", {
              key: h.component
            }, [
              L(b(_), {
                icon: "tabler:package",
                "aria-hidden": "true"
              }),
              c("span", Ja, w(h.label), 1)
            ]))), 128))
          ])) : (d(), f("p", Za, "Pick an offer, an app or a package."))
        ])),
        i.value.length ? (d(), f("section", es, [
          v[6] || (v[6] = c("h3", null, "Not found in the Hub catalog", -1)),
          c("ul", ts, [
            (d(!0), f(G, null, ee(i.value, (h) => (d(), f("li", {
              key: h.component
            }, [
              L(b(_), {
                icon: "tabler:alert-triangle",
                "aria-hidden": "true"
              }),
              c("span", ns, [
                Z(w(h.label), 1),
                c("small", null, w(h.component) + " will not install", 1)
              ])
            ]))), 128))
          ])
        ])) : x("", !0),
        e.setups.length || e.setupError ? (d(), f("section", os, [
          v[7] || (v[7] = c("h3", null, "Required setup", -1)),
          e.setupError ? (d(), f("p", as, w(e.setupError), 1)) : x("", !0),
          e.setups.length ? (d(), f("ul", ss, [
            (d(!0), f(G, null, ee(e.setups, (h) => (d(), f("li", {
              key: h.requirement
            }, [
              L(b(_), {
                icon: e.finishingSetups ? "tabler:loader-2" : "tabler:settings",
                class: oe({ spin: e.finishingSetups }),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              c("span", is, [
                Z(w(h.title), 1),
                c("small", null, w(h.error || h.descriptor || h.requirement), 1)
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
            Z(" " + w(e.finishingSetups ? "Running setup" : "Finish setup"), 1)
          ], 8, rs)) : x("", !0)
        ])) : x("", !0),
        e.checking ? (d(), f("p", ls, [
          L(b(_), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          v[8] || (v[8] = Z(" Checking the Hub catalog ", -1))
        ])) : x("", !0),
        e.notice ? (d(), f("p", cs, w(e.notice), 1)) : x("", !0)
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
        Z(" " + w(e.action.label), 1)
      ], 8, ds),
      s.value.length && !e.total ? (d(), f("p", us, "Nothing installs until you confirm.")) : x("", !0)
    ], 2));
  }
}), fs = { class: "obm" }, ps = {
  key: 0,
  class: "obm-error",
  role: "alert"
}, hs = {
  key: 1,
  class: "obm-note"
}, gs = { class: "obm-layout" }, vs = { class: "obm-main" }, ms = {
  id: "obm-panel-offers",
  role: "tabpanel",
  "aria-label": "What you want to do",
  class: "obm-panel"
}, ys = {
  key: 0,
  class: "obm-offers",
  "aria-hidden": "true"
}, ws = {
  key: 1,
  class: "obm-offers",
  "aria-label": "Offers"
}, ks = {
  id: "obm-panel-connections",
  role: "tabpanel",
  "aria-label": "Connect apps",
  class: "obm-panel"
}, $s = {
  id: "obm-panel-browse",
  role: "tabpanel",
  "aria-label": "Browse everything",
  class: "obm-panel"
}, Cs = { class: "obm-foot" }, Ss = ["disabled"], Is = /* @__PURE__ */ ke({
  __name: "OnboardRecommendations",
  setup(e) {
    const t = Kn(), n = fn(Xe), o = O(""), a = O(""), s = O("offers"), i = O(Tt()), l = Co({ hub: n, prompt: o, browseQuery: a }), {
      profilesLoading: r,
      profileError: u,
      error: p,
      catalogReady: g,
      catalogError: v,
      profiles: h,
      installed: y,
      installedState: B,
      installedCount: J,
      tokens: ae,
      selectableCandidates: re,
      catalogGroups: le,
      matchingGroups: N,
      browseGroups: E,
      browseResultCount: V,
      workspaceComponents: q,
      apiMessage: T,
      candidateKey: I,
      candidateById: M,
      queuedLabel: F,
      availability: P,
      mergeCandidates: D,
      loadInstalled: Y,
      load: ge,
      whenCatalogReady: ce
    } = l, U = Ao(t), ie = U.capabilities, de = C(() => h.value.filter(($) => $.placement === "offer")), fe = C(() => h.value.filter(($) => $.placement === "connection")), $e = C(() => h.value.filter(($) => $.placement === "included")), ve = C(() => fe.value.reduce(($, R) => $ + R.packages.length, 0)), Ce = C(() => Qn(h.value, i.value, B.value, ie.value)), Se = C(() => Ce.value.map(($) => ({
      component: $.component,
      label: $.title || F($.component),
      availability: P($.component)
    }))), Fe = C(() => new Map(Ce.value.map(($) => [$.component.toLowerCase(), $.parameters]))), Ke = Jn({
      hub: n,
      installed: y,
      installedCount: J,
      error: p,
      selectableCandidates: () => re.value,
      candidateKey: I,
      candidateById: M,
      queuedLabel: F,
      profileParameters: ($) => Fe.value.get($.toLowerCase()),
      loadInstalled: Y,
      apiMessage: T
    }), { queue: Te, advancing: ne, queueCompleted: Ve, queueTotal: Be, queueLedger: m, resetRunProgress: k, startQueue: S } = Ke, A = xo(n, T), { pending: j, finishing: qe, setupError: De, runnable: je, finishSetups: Nt } = A, at = So({
      hub: n,
      emit: t,
      prompt: o,
      tokens: ae,
      catalogGroups: le,
      matchingGroups: N,
      workspaceComponents: q,
      mergeCandidates: D,
      addQueued: ($) => me(Hn(i.value, $.map(Ft))),
      apiMessage: T,
      error: p
    }), { searching: _t, recommendationNotice: Mt, recommend: Et, matchCatalog: Rt } = at, st = C(() => m.value.some(($) => $.status === "failed")), We = C(() => Te.value.length > 0), zt = C(() => {
      if (ne.value) return { label: "Installing…", icon: "tabler:loader-2", disabled: !0 };
      if (We.value && st.value) return { label: "Retry failed", icon: "tabler:refresh", disabled: !1 };
      if (We.value) {
        const $ = Te.value.length;
        return { label: `Install ${$} package${$ === 1 ? "" : "s"}`, icon: "tabler:download", disabled: !1 };
      }
      return { label: "Continue", icon: "tabler:arrow-right", disabled: r.value };
    });
    function Ft($) {
      const R = M($);
      return R ? te(R).trim() : $;
    }
    function Ie() {
      ne.value || (Te.value = Se.value.filter(($) => $.availability !== "unavailable").map(($) => $.component));
    }
    function me($) {
      ne.value || (i.value = $, k(), Ie());
    }
    Gt(Se, () => {
      !ne.value && !Be.value && Ie();
    });
    async function Kt() {
      ne.value || (await ce(), st.value || Ie(), await S(), await A.refreshSetups());
    }
    function Vt() {
      const $ = Yn(h.value, i.value);
      t("done", {
        status: J.value === 0 && $.length === 0 ? "skipped" : "completed",
        installed_count: J.value,
        ...$.length === 1 ? { profile: $[0] } : {},
        ...$.length ? { profiles: $ } : {}
      });
    }
    function qt() {
      We.value ? Kt() : Vt();
    }
    function Dt($) {
      const R = I($);
      return i.value.extras.some((z) => z.toLowerCase() === R);
    }
    async function jt() {
      await ge(), i.value = Vn(h.value), Ie(), U.request(de.value.flatMap(($) => $.addons.flatMap((R) => R.needsModel ? [R.needsModel] : [])));
    }
    return Qt(() => {
      jt(), A.refreshSetups();
    }), Yt(() => {
      at.abort(), U.abort();
    }), ($, R) => (d(), f("div", fs, [
      b(p) ? (d(), f("div", ps, [
        L(b(_), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        c("span", null, w(b(p)), 1)
      ])) : x("", !0),
      b(u) ? (d(), f("div", hs, [
        L(b(_), {
          icon: "tabler:info-circle",
          "aria-hidden": "true"
        }),
        c("span", null, w(b(u)), 1)
      ])) : x("", !0),
      c("div", gs, [
        c("div", vs, [
          L(Fn, {
            value: s.value,
            label: "Ways to choose modules",
            items: [
              { value: "offers", label: "What you want to do", count: de.value.length, controls: "obm-panel-offers" },
              { value: "connections", label: "Connect apps", count: ve.value, controls: "obm-panel-connections" },
              { value: "browse", label: "Browse everything", controls: "obm-panel-browse" }
            ],
            "onUpdate:value": R[0] || (R[0] = (z) => s.value = z)
          }, null, 8, ["value", "items"]),
          ue(c("div", ms, [
            b(r) ? (d(), f("ul", ys, [
              (d(), f(G, null, ee(4, (z) => c("li", {
                key: z,
                class: "obm-offer is-skeleton km-skel"
              })), 64))
            ])) : (d(), f("ul", ws, [
              (d(!0), f(G, null, ee(de.value, (z) => (d(), ye(ra, {
                key: z.id,
                profile: z,
                selection: i.value,
                installed: b(B),
                capabilities: b(ie),
                disabled: b(ne),
                onToggle: (Oe) => me(b(qn)(i.value, z.id)),
                onAddon: (Oe) => me(b(Dn)(i.value, z.id, Oe)),
                onChoose: (Oe, Wt) => me(b(jn)(i.value, z.id, Oe, Wt))
              }, null, 8, ["profile", "selection", "installed", "capabilities", "disabled", "onToggle", "onAddon", "onChoose"]))), 128))
            ]))
          ], 512), [
            [Ue, s.value === "offers"]
          ]),
          ue(c("div", ks, [
            L(ya, {
              profiles: fe.value,
              selection: i.value,
              installed: b(B),
              disabled: b(ne),
              onToggle: R[1] || (R[1] = (z) => me(b(Wn)(i.value, z)))
            }, null, 8, ["profiles", "selection", "installed", "disabled"])
          ], 512), [
            [Ue, s.value === "connections"]
          ]),
          ue(c("div", $s, [
            L(za, {
              prompt: o.value,
              "onUpdate:prompt": R[2] || (R[2] = (z) => o.value = z),
              query: a.value,
              "onUpdate:query": R[3] || (R[3] = (z) => a.value = z),
              groups: b(E),
              "result-count": b(V),
              ready: b(g),
              searching: b(_t),
              "can-recommend": b(ae).length > 0,
              notice: b(Mt),
              disabled: b(ne),
              "is-picked": Dt,
              onRecommend: b(Et),
              onMatchCatalog: b(Rt),
              onToggle: R[4] || (R[4] = (z) => me(b(Un)(i.value, b(te)(z))))
            }, null, 8, ["prompt", "query", "groups", "result-count", "ready", "searching", "can-recommend", "notice", "disabled", "onRecommend", "onMatchCatalog"])
          ], 512), [
            [Ue, s.value === "browse"]
          ]),
          c("div", Cs, [
            c("button", {
              type: "button",
              class: "obm-back",
              disabled: b(ne),
              onClick: R[5] || (R[5] = (z) => b(t)("back", void 0))
            }, "‹ Back", 8, Ss)
          ])
        ]),
        L(bs, {
          included: $e.value.map((z) => z.title),
          rows: Se.value,
          checking: !b(g),
          notice: b(v),
          running: b(ne),
          ledger: b(m),
          completed: b(Ve),
          total: b(Be),
          action: zt.value,
          setups: b(j),
          "setup-error": b(De),
          "finishing-setups": b(qe),
          "can-finish-setups": b(je).length > 0,
          onAction: qt,
          onFinishSetups: b(Nt)
        }, null, 8, ["included", "rows", "checking", "notice", "running", "ledger", "completed", "total", "action", "setups", "setup-error", "finishing-setups", "can-finish-setups", "onFinishSetups"])
      ])
    ]));
  }
});
export {
  Is as default
};
//# sourceMappingURL=OnboardRecommendations-CBnOcuvJ.js.map
