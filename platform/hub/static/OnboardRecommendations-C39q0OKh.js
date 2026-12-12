import { mergeProps as U, resolveDirective as gt, withDirectives as ue, openBlock as u, createBlock as ye, resolveDynamicComponent as Ye, withCtx as Ne, renderSlot as Le, normalizeClass as ae, createElementBlock as f, createElementVNode as c, createCommentVNode as I, defineComponent as ke, unref as p, createVNode as B, Fragment as X, renderList as J, createTextVNode as ne, toDisplayString as $, ref as O, computed as C, useModel as it, withKeys as Dt, withModifiers as qt, vModelText as rt, normalizeStyle as mt, mergeModels as lt, watch as jt, onMounted as Wt, onBeforeUnmount as Ut, vShow as Ue } from "vue";
import { Icon as M } from "@iconify/vue";
import { api as Xe } from "@wippy-fe/proxy";
import { B as Re, R as vt, c as nt, f as ot, p as Ht, d as Gt, Q as Oe, z as Me, s as yt, o as He, T as Qt, C as Yt, K as Pe, j as Xt, V as ct, A as Zt } from "./wc-runtime-D9o8nEJ7.js";
import { E as Jt, g as en, i as tn, G as nn, a as ee, j as be, m as we, b as se, z as wt, H as on, s as an, x as sn, w as rn, y as ln } from "./requiredSetup-CTUUfMyX.js";
var cn = {
  root: function(t) {
    var n = t.instance, o = t.props;
    return ["p-tab", {
      "p-tab-active": n.active,
      "p-disabled": o.disabled
    }];
  }
}, dn = Re.extend({
  name: "tab",
  classes: cn
}), un = {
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
  style: dn,
  provide: function() {
    return {
      $pcTab: this,
      $parentInstance: this
    };
  }
}, kt = {
  name: "Tab",
  extends: un,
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
      return o ? Oe(o, "data-p-disabled") || Oe(o, "data-pc-section") === "activebar" ? this.findNextTab(o) : Me(o, '[data-pc-name="tab"]') : null;
    },
    findPrevTab: function(t) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1, o = n ? t : t.previousElementSibling;
      return o ? Oe(o, "data-p-disabled") || Oe(o, "data-pc-section") === "activebar" ? this.findPrevTab(o) : Me(o, '[data-pc-name="tab"]') : null;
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
      Gt(n), this.scrollInView(n);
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
      return Ht((t = this.$pcTabs) === null || t === void 0 ? void 0 : t.d_value, this.value);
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
    ripple: vt
  }
};
function bn(e, t, n, o, a, s) {
  var i = gt("ripple");
  return e.asChild ? Le(e.$slots, "default", {
    key: 1,
    dataP: s.dataP,
    class: ae(e.cx("root")),
    active: s.active,
    a11yAttrs: s.a11yAttrs,
    onClick: s.onClick
  }) : ue((u(), ye(Ye(e.as), U({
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
kt.render = bn;
var $t = {
  name: "ChevronLeftIcon",
  extends: yt
};
function fn(e) {
  return mn(e) || gn(e) || hn(e) || pn();
}
function pn() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function hn(e, t) {
  if (e) {
    if (typeof e == "string") return Ze(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Ze(e, t) : void 0;
  }
}
function gn(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function mn(e) {
  if (Array.isArray(e)) return Ze(e);
}
function Ze(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
  return o;
}
function vn(e, t, n, o, a, s) {
  return u(), f("svg", U({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), fn(t[0] || (t[0] = [c("path", {
    d: "M9.61296 13C9.50997 13.0005 9.40792 12.9804 9.3128 12.9409C9.21767 12.9014 9.13139 12.8433 9.05902 12.7701L3.83313 7.54416C3.68634 7.39718 3.60388 7.19795 3.60388 6.99022C3.60388 6.78249 3.68634 6.58325 3.83313 6.43628L9.05902 1.21039C9.20762 1.07192 9.40416 0.996539 9.60724 1.00012C9.81032 1.00371 10.0041 1.08597 10.1477 1.22959C10.2913 1.37322 10.3736 1.56698 10.3772 1.77005C10.3808 1.97313 10.3054 2.16968 10.1669 2.31827L5.49496 6.99022L10.1669 11.6622C10.3137 11.8091 10.3962 12.0084 10.3962 12.2161C10.3962 12.4238 10.3137 12.6231 10.1669 12.7701C10.0945 12.8433 10.0083 12.9014 9.91313 12.9409C9.81801 12.9804 9.71596 13.0005 9.61296 13Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
$t.render = vn;
var Ct = {
  name: "ChevronRightIcon",
  extends: yt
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
    if (typeof e == "string") return Je(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Je(e, t) : void 0;
  }
}
function $n(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Cn(e) {
  if (Array.isArray(e)) return Je(e);
}
function Je(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
  return o;
}
function An(e, t, n, o, a, s) {
  return u(), f("svg", U({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), yn(t[0] || (t[0] = [c("path", {
    d: "M4.38708 13C4.28408 13.0005 4.18203 12.9804 4.08691 12.9409C3.99178 12.9014 3.9055 12.8433 3.83313 12.7701C3.68634 12.6231 3.60388 12.4238 3.60388 12.2161C3.60388 12.0084 3.68634 11.8091 3.83313 11.6622L8.50507 6.99022L3.83313 2.31827C3.69467 2.16968 3.61928 1.97313 3.62287 1.77005C3.62645 1.56698 3.70872 1.37322 3.85234 1.22959C3.99596 1.08597 4.18972 1.00371 4.3928 1.00012C4.59588 0.996539 4.79242 1.07192 4.94102 1.21039L10.1669 6.43628C10.3137 6.58325 10.3962 6.78249 10.3962 6.99022C10.3962 7.19795 10.3137 7.39718 10.1669 7.54416L4.94102 12.7701C4.86865 12.8433 4.78237 12.9014 4.68724 12.9409C4.59212 12.9804 4.49007 13.0005 4.38708 13Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Ct.render = An;
var Tn = {
  root: "p-tablist",
  content: "p-tablist-content p-tablist-viewport",
  tabList: "p-tablist-tab-list",
  activeBar: "p-tablist-active-bar",
  prevButton: "p-tablist-prev-button p-tablist-nav-button",
  nextButton: "p-tablist-next-button p-tablist-nav-button"
}, Sn = Re.extend({
  name: "tablist",
  classes: Tn
}), xn = {
  name: "BaseTabList",
  extends: nt,
  props: {},
  style: Sn,
  provide: function() {
    return {
      $pcTabList: this,
      $parentInstance: this
    };
  }
}, At = {
  name: "TabList",
  extends: xn,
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
      var t = this.$refs.content, n = this.getVisibleButtonWidths(), o = He(t) - n, a = Math.abs(t.scrollLeft), s = o * 0.8, i = a - s, r = Math.max(i, 0);
      t.scrollLeft = ct(t) ? -1 * r : r;
    },
    onNextButtonClick: function() {
      var t = this.$refs.content, n = this.getVisibleButtonWidths(), o = He(t) - n, a = Math.abs(t.scrollLeft), s = o * 0.8, i = a + s, r = t.scrollWidth - o, l = Math.min(i, r);
      t.scrollLeft = ct(t) ? -1 * l : l;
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
        this.$pcTabs.isVertical() ? (o.style.height = Yt(s) + "px", o.style.top = Pe(s).top - Pe(a).top + "px") : (o.style.width = Xt(s) + "px", o.style.left = Pe(s).left - Pe(a).left + "px");
      }
    },
    updateButtonState: function() {
      var t = this.$refs, n = t.list, o = t.content, a = o.scrollTop, s = o.scrollWidth, i = o.scrollHeight, r = o.offsetWidth, l = o.offsetHeight, d = Math.abs(o.scrollLeft), b = [He(o), Qt(o)], h = b[0], m = b[1];
      this.$pcTabs.isVertical() ? (this.isPrevButtonEnabled = a !== 0, this.isNextButtonEnabled = n.offsetHeight >= l && parseInt(a) !== i - m) : (this.isPrevButtonEnabled = d !== 0, this.isNextButtonEnabled = n.offsetWidth >= r && parseInt(d) !== s - h);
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
    ChevronLeftIcon: $t,
    ChevronRightIcon: Ct
  },
  directives: {
    ripple: vt
  }
}, Ln = ["data-p"], Bn = ["aria-label", "tabindex"], In = ["data-p"], _n = ["aria-orientation"], On = ["aria-label", "tabindex"];
function Pn(e, t, n, o, a, s) {
  var i = gt("ripple");
  return u(), f("div", U({
    ref: "list",
    class: e.cx("root"),
    "data-p": s.dataP
  }, e.ptmi("root")), [s.showNavigators && a.isPrevButtonEnabled ? ue((u(), f("button", U({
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
  }), [(u(), ye(Ye(s.templates.previcon || "ChevronLeftIcon"), U({
    "aria-hidden": "true"
  }, e.ptm("prevIcon")), null, 16))], 16, Bn)), [[i]]) : I("", !0), c("div", U({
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
  }, e.ptm("activeBar")), null, 16)], 16, _n)], 16, In), s.showNavigators && a.isNextButtonEnabled ? ue((u(), f("button", U({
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
  }), [(u(), ye(Ye(s.templates.nexticon || "ChevronRightIcon"), U({
    "aria-hidden": "true"
  }, e.ptm("nextIcon")), null, 16))], 16, On)), [[i]]) : I("", !0)], 16, Ln);
}
At.render = Pn;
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
`, Mn = {
  root: function(t) {
    var n = t.props;
    return ["p-tabs p-component", {
      "p-tabs-scrollable": n.scrollable
    }];
  }
}, En = Re.extend({
  name: "tabs",
  style: Nn,
  classes: Mn
}), Rn = {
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
  style: En,
  provide: function() {
    return {
      $pcTabs: this,
      $parentInstance: this
    };
  }
}, Tt = {
  name: "Tabs",
  extends: Rn,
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
function zn(e, t, n, o, a, s) {
  return u(), f("div", U({
    class: e.cx("root")
  }, e.ptmi("root")), [Le(e.$slots, "default")], 16);
}
Tt.render = zn;
const Kn = {
  key: 0,
  class: "kx-system-tab-count"
}, Vn = /* @__PURE__ */ ke({
  __name: "SystemTabs",
  props: {
    value: {},
    label: {},
    items: {}
  },
  emits: ["update:value"],
  setup(e) {
    return (t, n) => (u(), ye(p(Tt), {
      class: "kx-system-tabs",
      "data-kx-separator": "surface",
      value: e.value,
      "onUpdate:value": n[0] || (n[0] = (o) => t.$emit("update:value", String(o)))
    }, {
      default: Ne(() => [
        B(p(At), {
          pt: { tabList: { "aria-label": e.label } }
        }, {
          default: Ne(() => [
            (u(!0), f(X, null, J(e.items, (o) => (u(), ye(p(kt), U({
              key: o.value,
              value: o.value
            }, { ref_for: !0 }, o.controls ? { "aria-controls": o.controls } : {}), {
              default: Ne(() => [
                ne($(o.label), 1),
                o.count !== void 0 ? (u(), f("b", Kn, $(o.count), 1)) : I("", !0)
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
}), Fn = () => Zt(), G = (e) => e.trim().toLowerCase();
function at(e, t) {
  return e.includes(t) ? e.filter((n) => n !== t) : [...e, t];
}
function St() {
  return { offers: [], addons: {}, choices: {}, connections: [], extras: [] };
}
function Dn(e) {
  return {
    ...St(),
    offers: e.filter((t) => t.placement === "offer" && t.selected).map((t) => t.id)
  };
}
function qn(e, t) {
  return { ...e, offers: at(e.offers, t) };
}
function jn(e, t, n) {
  return {
    ...e,
    addons: { ...e.addons, [t]: at(e.addons[t] || [], G(n)) }
  };
}
function Wn(e, t, n, o) {
  const a = { ...e.choices[t] || {} };
  return o ? a[n] = G(o) : delete a[n], { ...e, choices: { ...e.choices, [t]: a } };
}
function Un(e, t) {
  return { ...e, connections: at(e.connections, G(t)) };
}
function Hn(e, t) {
  const n = t.trim(), o = e.extras.some((a) => G(a) === G(n));
  return {
    ...e,
    extras: o ? e.extras.filter((a) => G(a) !== G(n)) : [...e.extras, n]
  };
}
function Gn(e, t) {
  const n = [...e.extras], o = new Set(n.map(G));
  for (const a of t) {
    const s = a.trim();
    !s || o.has(G(s)) || (o.add(G(s)), n.push(s));
  }
  return { ...e, extras: n };
}
function xt(e, t) {
  return !e.needsModel || t[e.needsModel] === !0 ? { available: !0 } : { available: !1, capability: e.needsModel, checking: !(e.needsModel in t) };
}
function Lt(e, t, n) {
  return (e.addons[t] || []).includes(G(n));
}
function et(e, t, n) {
  return e.choices[t]?.[n] || null;
}
function ze(e, t) {
  return e.known && e.keys.has(G(t));
}
function Qn(e, t, n) {
  return e.packages.length && e.packages.every((o) => ze(n, o.component)) ? "installed" : t.offers.includes(e.id) ? "selected" : "add";
}
function Yn(e, t, n, o) {
  const a = [], s = /* @__PURE__ */ new Set(), i = (l) => {
    const d = G(l.component);
    !d || s.has(d) || ze(n, l.component) || (s.add(d), a.push(l));
  }, r = (l, d, b) => ({ component: l.component, ...l.title ? { title: l.title } : {}, ...l.parameters?.length ? { parameters: l.parameters } : {}, source: d, profile: b });
  if (n.known) {
    for (const l of e)
      if (l.placement === "included")
        for (const d of l.packages) i(r(d, "included", l.id));
  }
  for (const l of e)
    if (!(l.placement !== "offer" || !t.offers.includes(l.id))) {
      for (const d of l.packages) i(r(d, "offer", l.id));
      for (const d of l.addons)
        Lt(t, l.id, d.component) && xt(d, o).available && i(r(d, "addon", l.id));
      for (const d of l.chooseOne) {
        const b = et(t, l.id, d.id), h = d.options.find((m) => G(m.component) === b);
        h && i(r(h, "choice", l.id));
      }
    }
  for (const l of e)
    if (l.placement === "connection")
      for (const d of l.packages)
        t.connections.includes(G(d.component)) && i(r(d, "connection", l.id));
  for (const l of t.extras) i({ component: l, source: "extra" });
  return a;
}
function Xn(e, t) {
  return e.filter((n) => n.placement === "offer" && t.offers.includes(n.id) || n.placement === "connection" && n.packages.some((o) => t.connections.includes(G(o.component)))).map((n) => n.id);
}
function Zn(e) {
  return new Set(e.filter((t) => t.placement === "administrator").flatMap((t) => t.packages.map((n) => G(n.component))));
}
function Jn({ hub: e, installed: t, installedCount: n, error: o, selectableCandidates: a, candidateKey: s, candidateById: i, queuedLabel: r, profileParameters: l, loadInstalled: d, apiMessage: b }) {
  const h = O([]), m = O(!1), v = O(0), y = O(0), x = O([]), Z = /* @__PURE__ */ new Map();
  function oe(T) {
    return h.value.some((L) => L.toLowerCase() === s(T));
  }
  function re(T) {
    const L = ee(T).trim(), N = L.toLowerCase();
    !L || !i(L) || m.value || (h.value = oe(T) ? h.value.filter((K) => K.toLowerCase() !== N) : [...h.value, L], P());
  }
  function le(T) {
    const L = [...h.value], N = new Set(L.map((K) => K.toLowerCase()));
    for (const K of T) {
      const _ = i(K);
      if (!_) continue;
      const q = ee(_).trim(), Q = q.toLowerCase();
      !q || N.has(Q) || (N.add(Q), L.push(q));
    }
    h.value = L, P();
  }
  function P() {
    v.value = 0, y.value = 0, x.value = [];
  }
  function E(T, L, N) {
    const K = T.toLowerCase();
    x.value = x.value.map((_) => _.component.toLowerCase() === K ? { ..._, status: L, message: N } : _);
  }
  function F() {
    x.value.length && (x.value = x.value.map((T) => t.value.has(T.component.toLowerCase()) && !Z.has(T.component.toLowerCase()) ? { ...T, status: "installed" } : T), v.value = x.value.filter((T) => T.status === "installed").length);
  }
  async function D() {
    if (m.value || !h.value.length) return;
    m.value = !0, o.value = "";
    try {
      if (await d(), F(), T(), !h.value.length) return;
      (!y.value || !x.value.length) && (v.value = 0, y.value = h.value.length, x.value = h.value.map((_) => ({
        component: _,
        label: r(_),
        status: "pending"
      })));
      const L = [...h.value], N = [];
      let K = !1;
      h.value = [];
      for (const _ of L) {
        E(_, "installing");
        try {
          const q = _.toLowerCase();
          let Q = Z.get(q);
          if (!t.value.has(q) || !Q) {
            const ge = l(_), ce = {
              component: _,
              migration_policy: "up",
              ...ge?.length ? { parameters: ge } : {}
            }, H = Date.now() + 15e3;
            for (; !(await e.securityProjectionStatus()).current; ) {
              const fe = H - Date.now();
              if (fe <= 0) throw new Error("Security permissions do not become current after installation.");
              await new Promise(($e) => setTimeout($e, Math.min(250, fe)));
            }
            const ie = await e.planInstall(ce);
            Q = Jt(ie.requirements || []);
            const de = en(ie);
            if (de) throw new Error(de);
            Q.length && Z.set(q, Q), await tn(e, ie);
          }
          await nn(e, Q), Z.delete(q);
        } catch (q) {
          const Q = b(q, "Install failed.");
          E(_, "failed", Q), N.push(_);
          continue;
        }
        E(_, "installed"), n.value++, v.value++, window.dispatchEvent(new CustomEvent("kickside:modules-changed")), window.dispatchEvent(new CustomEvent("kickside:nav-changed"));
        try {
          await d(), F();
        } catch {
          K = !0;
        }
      }
      h.value = N, N.length ? o.value = `${N.length} package${N.length === 1 ? "" : "s"} could not be installed. Review the failed item${N.length === 1 ? "" : "s"} below and retry.` : K && (o.value = "Packages were installed, but the installed-module list could not be refreshed. Refresh the page before continuing.");
    } catch (L) {
      o.value = b(L, "Could not refresh installed modules before starting the queue.");
    } finally {
      m.value = !1;
    }
    function T() {
      const L = new Set(a().map(s));
      h.value = h.value.filter((N, K, _) => {
        const q = N.toLowerCase();
        return (L.has(q) || Z.has(q)) && _.findIndex((Q) => Q.toLowerCase() === q) === K;
      });
    }
  }
  return { queue: h, advancing: m, queueCompleted: v, queueTotal: y, queueLedger: x, toggleQueued: re, addQueued: le, isQueued: oe, resetRunProgress: P, setLedgerStatus: E, reconcileLedgerWithInstalled: F, startQueue: D };
}
const eo = [
  { id: "connections", label: "Connect services", terms: ["connection", "integration", "oauth", "provider"] },
  { id: "automation", label: "Build automations", terms: ["automation", "workflow", "sync", "webhook"] },
  { id: "knowledge", label: "Give agents knowledge", terms: ["knowledge", "documents", "search", "memory"] },
  { id: "analysis", label: "Analyze data", terms: ["analysis", "data", "statistics", "reporting"] },
  { id: "crm", label: "Manage customer data", terms: ["crm", "contacts", "customers", "sales"] },
  { id: "agents", label: "Add agent capabilities", terms: ["agents", "tools", "skills", "mcp"] }
], dt = "kickside", to = 60, Bt = 100, no = 240, oo = 8, ao = 48, so = 80, io = /* @__PURE__ */ new Set([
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
function Se(e, t) {
  return V(e).slice(0, t);
}
function ro(e) {
  return e.slice(0, to).map((t) => ({
    component: ee(t).trim(),
    title: Se(se(t), Bt),
    description: Se(t.description, no),
    keywords: (t.keywords || []).slice(0, oo).map((n) => Se(String(n), ao)).filter(Boolean)
  })).filter((t) => t.component);
}
function lo(e, t, n) {
  const o = /* @__PURE__ */ new Map();
  for (const r of n) {
    const l = Se(se(r), Bt);
    if (l)
      for (const d of be(r)) o.has(d) || o.set(d, l);
  }
  const a = /* @__PURE__ */ new Map(), s = (r, l, d) => {
    const b = V(r), h = b.toLowerCase();
    if (!b) return;
    const m = o.get(h), v = Se(l, 48), y = a.get(h);
    a.set(h, {
      component: b,
      ...m && m.toLowerCase() !== h || y?.title ? { title: m || y?.title } : {},
      ...v || y?.version ? { version: v || y?.version } : {},
      relationship: d === "root" || y?.relationship === "root" ? "root" : "transitive"
    });
  }, i = /* @__PURE__ */ new Set();
  for (const r of e) {
    if (r.installed === !1) {
      for (const l of be(r)) i.add(l);
      continue;
    }
    s(r.component, r.version, r.is_root === !1 ? "transitive" : "root");
  }
  for (const r of t) {
    const l = be({ module: r.name, name: r.name });
    if (r.installed === !1 || l.some((b) => i.has(b))) continue;
    const d = r.used_by_count ?? r.used_by?.length ?? 0;
    r.is_root !== !0 && r.transitive === !0 && d === 0 || s(
      r.name,
      r.version,
      r.is_root === !0 || r.transitive === !1 ? "root" : "transitive"
    );
  }
  return Array.from(a.values()).sort((r, l) => +(r.relationship === "transitive") - +(l.relationship === "transitive") || Y(r.component, l.component)).slice(0, so);
}
function Y(e, t) {
  const n = e.trim().toLowerCase(), o = t.trim().toLowerCase();
  return n < o ? -1 : n > o ? 1 : 0;
}
function xe(e) {
  const t = V(e.org);
  if (t) return t;
  if (typeof e.organization == "string") return e.organization.trim();
  if (e.organization && typeof e.organization == "object") {
    const o = e.organization;
    return V(o.slug) || V(o.name);
  }
  const n = ee(e);
  return n.includes("/") ? n.split("/")[0] : "";
}
function ut(e, t) {
  const n = /* @__PURE__ */ new Set();
  for (const a of e.toLowerCase().match(/[a-z0-9][a-z0-9_-]{2,}/g) || [])
    io.has(a) || n.add(a);
  const o = new Set(Array.from(t, (a) => String(a)));
  for (const a of eo)
    if (o.has(a.id))
      for (const s of a.terms) n.add(s);
  return Array.from(n);
}
function co(e) {
  return {
    component: ee(e).toLowerCase(),
    title: se(e).toLowerCase(),
    description: V(e.description).toLowerCase(),
    keywords: new Set((e.keywords || []).map((t) => String(t).trim().toLowerCase()).filter(Boolean))
  };
}
function uo(e, t) {
  if (t.length === 0) return 1;
  const n = co(e);
  let o = 0;
  for (const a of t)
    n.keywords.has(a) && (o += 40), n.component.split(/[^a-z0-9]+/).includes(a) ? o += 28 : n.component.includes(a) && (o += 12), n.title.split(/[^a-z0-9]+/).includes(a) ? o += 24 : n.title.includes(a) && (o += 10), n.description.includes(a) && (o += 5);
  return o;
}
function bo(e, t = []) {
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
function fo(e, t) {
  const n = /* @__PURE__ */ new Map(), o = e.slice().sort((a, s) => {
    const i = be(a)[0] || "", r = be(s)[0] || "";
    return Y(i, r) || Number(we(s)) - Number(we(a)) || Y(xe(a), xe(s)) || Y(se(a), se(s)) || Y(V(a.description), V(s.description)) || Y((a.keywords || []).map(String).sort(Y).join("\0"), (s.keywords || []).map(String).sort(Y).join("\0")) || Ee(s.total_downloads) - Ee(a.total_downloads) || Y(V(a.type), V(s.type)) || Y(V(a.latest_version), V(s.latest_version)) || Y(V(a.id), V(s.id));
  });
  for (const a of o) {
    if (!wt(a) || on(a)) continue;
    const s = be(a), i = s[0];
    !i || s.some((r) => t.has(r)) || n.has(i) || n.set(i, a);
  }
  return Array.from(n.values());
}
function bt(e, t, n = 5) {
  if (!Array.isArray(e)) return [];
  const o = /* @__PURE__ */ new Map();
  for (const i of t) {
    const r = String(i || "").trim();
    r && !o.has(r.toLowerCase()) && o.set(r.toLowerCase(), r);
  }
  const a = [], s = /* @__PURE__ */ new Set();
  for (const i of e) {
    if (typeof i != "string") continue;
    const r = i.trim().toLowerCase(), l = o.get(r);
    if (!(!l || s.has(r)) && (s.add(r), a.push(l), a.length >= n))
      break;
  }
  return a;
}
function po(e, t = 3) {
  const n = [], o = /* @__PURE__ */ new Set();
  for (const a of e)
    for (const s of a.modules) {
      const i = ee(s).trim(), r = i.toLowerCase();
      if (!(!i || o.has(r)) && (o.add(r), n.push(i), n.length >= t))
        return n;
    }
  return n;
}
function Ge(e, t) {
  return e.map((n) => ({ module: n, score: uo(n, t) })).filter((n) => t.length === 0 || n.score > 0).sort((n, o) => o.score - n.score || Ee(o.module.total_downloads) - Ee(n.module.total_downloads) || Y(se(n.module), se(o.module)) || Y(ee(n.module), ee(o.module))).map((n) => n.module);
}
function Ee(e) {
  const t = Number(e);
  return Number.isFinite(t) ? t : 0;
}
function Qe(e, t, n) {
  const o = e.filter((d) => !we(d)), a = Ge(
    o.filter((d) => xe(d).toLowerCase() === dt),
    t
  ), s = [];
  a.length && s.push({ id: "official", title: "Recommended by KickSide", modules: a, private: !1 });
  const i = /* @__PURE__ */ new Map(), r = n.slice().sort((d, b) => Y(V(d.name), V(b.name)) || Y(V(d.display_name), V(b.display_name)));
  for (const d of r) {
    const b = V(d.name).toLowerCase();
    b && !i.has(b) && i.set(b, d);
  }
  for (const [d, b] of Array.from(i.entries()).sort(([h], [m]) => Y(h, m))) {
    const h = Ge(
      e.filter((m) => we(m) && xe(m).toLowerCase() === d),
      t
    );
    h.length && s.push({
      id: `private:${d}`,
      title: `Private modules from ${V(b.display_name) || V(b.name)}`,
      modules: h,
      private: !0
    });
  }
  const l = Ge(
    o.filter((d) => xe(d).toLowerCase() !== dt),
    t
  );
  return l.length && s.push({ id: "community", title: "Other available modules", modules: l, private: !1 }), s;
}
const It = "kickside.hub:onboarding_profile", ho = /^[a-z0-9][a-z0-9._-]*\/[a-z0-9][a-z0-9._-]*$/i, _t = /^[a-z0-9][a-z0-9._-]*$/i, go = /* @__PURE__ */ new Set(["offer", "included", "connection", "administrator"]);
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
function mo(e) {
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
function yo(e) {
  if (!Array.isArray(e)) return [];
  const t = [], n = /* @__PURE__ */ new Set();
  for (const o of e) {
    const a = he(o), s = W(a.name, 200), i = vo(a.value);
    !s || i === null || n.has(s) || (n.add(s), t.push({ name: s, value: i }));
  }
  return t;
}
function wo(e) {
  const t = typeof e == "string" ? { component: e } : he(e), n = W(t.component, 200);
  if (!ho.test(n)) return null;
  const o = W(t.title, 100), a = W(t.description, 200), s = W(t.needs_model, 40), i = yo(t.parameters);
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
    const a = wo(o), s = a?.component.toLowerCase();
    !a || !s || t.has(s) || (t.add(s), n.push(a));
  }
  return n;
}
function Ot(e) {
  return e.map(({ needsModel: t, ...n }) => n);
}
function ko(e, t) {
  if (!Array.isArray(e)) return [];
  const n = [], o = /* @__PURE__ */ new Set();
  for (const a of e) {
    const s = he(a), i = W(s.id, 80), r = W(s.title, 100);
    if (!_t.test(i) || !r || o.has(i)) continue;
    const l = Ot(tt(s.options, t));
    l.length < 2 || (o.add(i), n.push({ id: i, title: r, description: W(s.description, 200), options: l }));
  }
  return n;
}
function $o(e) {
  if (W(e.within, 80)) return "within";
  const t = W(e.placement, 40);
  return go.has(t) ? t : "offer";
}
function ft(e) {
  return [...e.packages, ...e.addons, ...e.chooseOne.flatMap((n) => n.options)].map((n) => `${n.component}\0${n.title || ""}\0${JSON.stringify(n.parameters || [])}`).join("");
}
function Co(e) {
  if (!Array.isArray(e)) return [];
  const t = [];
  for (const o of e) {
    const a = mo(o), s = he(a.meta);
    if (s.type !== It || s.private === !0 || a.enabled === !1) continue;
    const i = W(a.profile, 80) || W(a.key, 80) || W(a.id, 160), r = W(a.title, 100);
    if (!i || !r) continue;
    const l = $o(a), d = /* @__PURE__ */ new Set(), b = Ot(tt(a.packages, d)), h = l === "offer", m = W(a.within, 80);
    t.push({
      id: i,
      title: r,
      description: W(a.description, 280),
      icon: W(a.icon, 100) || "tabler:packages",
      order: Number.isFinite(Number(a.order)) ? Number(a.order) : 500,
      placement: l,
      ...m ? { within: m } : {},
      group: W(a.group, 80) || r,
      needsAccount: a.needs_account === !0,
      selected: h && a.selected === !0,
      publicOnly: a.public_only === !0,
      packages: b,
      addons: h ? tt(a.addons, d) : [],
      chooseOne: h ? ko(a.choose_one, d) : []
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
function Ao({ hub: e, prompt: t, browseQuery: n }) {
  const o = O(!0), a = O(""), s = O(""), i = O(!1), r = O(""), l = O(!1), d = O([]), b = O([]), h = O(/* @__PURE__ */ new Set()), m = O([]), v = O([]), y = O([]), x = O(0);
  let Z = Promise.resolve();
  const oe = C(() => ut(t.value, /* @__PURE__ */ new Set())), re = C(() => ut(n.value, /* @__PURE__ */ new Set())), le = C(() => Zn(d.value)), P = C(() => {
    const g = /* @__PURE__ */ new Map();
    for (const w of d.value)
      if (w.placement !== "administrator")
        for (const A of pt(w)) {
          const S = A.component.toLowerCase();
          g.set(S, g.get(S) || !1 || w.publicOnly);
        }
    return g;
  }), E = C(() => fo(b.value, h.value).filter((g) => !le.value.has(H(g)))), F = C(() => new Set(E.value.map(H))), D = C(() => new Set(b.value.filter((g) => g.visibility === "public" && !we(g) && wt(g) && (!g.status || g.status === "published") && !!g.latest_version).map(H))), T = C(() => b.value.filter((g) => {
    const w = H(g);
    return le.value.has(w) ? !1 : P.value.has(w) ? !P.value.get(w) || D.value.has(w) : F.value.has(w);
  })), L = C(() => new Set(T.value.map(H))), N = C(() => Qe(E.value, [], y.value)), K = C(() => Qe(E.value, oe.value, y.value)), _ = C(() => Qe(E.value, re.value, y.value)), q = C(() => _.value.reduce((g, w) => g + w.modules.length, 0)), Q = C(() => lo(
    m.value,
    v.value,
    b.value
  )), ge = C(() => ({ known: l.value, keys: h.value }));
  function ce(g, w) {
    const A = g?.response?.data;
    return typeof A?.error == "string" && A.error ? A.error : g instanceof Error && g.message ? g.message : w;
  }
  function H(g) {
    return ee(g).toLowerCase();
  }
  function ie(g) {
    const w = g.toLowerCase();
    return T.value.find((A) => H(A) === w) || null;
  }
  function de(g) {
    const w = g.toLowerCase();
    for (const A of d.value) {
      const S = pt(A).find((j) => j.component.toLowerCase() === w);
      if (S?.title) return S.title;
    }
    return "";
  }
  function fe(g) {
    const w = de(g);
    if (w) return w;
    const A = ie(g);
    return A ? se(A) : g.split("/").pop() || g;
  }
  function $e(g) {
    const w = g.toLowerCase();
    return l.value && h.value.has(w) ? "available" : i.value ? L.value.has(w) ? "available" : "unavailable" : "checking";
  }
  function me(g) {
    const w = new Map(b.value.map((A) => [H(A), A]));
    for (const A of g) {
      const S = H(A);
      S && !w.has(S) && w.set(S, A);
    }
    b.value = Array.from(w.values());
  }
  async function Ce() {
    const g = await e.listDependencies({ includeEntries: !1, includeMigrations: !1 });
    m.value = g.dependencies || [], v.value = g.modules || [], h.value = bo(
      g.dependencies || [],
      g.modules || []
    ), l.value = !0;
  }
  async function Ae() {
    const g = [];
    for (let w = 0; ; w += ht) {
      const { data: A } = await Xe.get("/api/v1/keeper/registry/entries", {
        params: { kind: "registry.entry", "meta.type": It, limit: ht, offset: w }
      });
      for (const S of Array.isArray(A?.entries) ? A.entries : []) {
        const j = S && typeof S == "object" ? S.id : void 0;
        typeof j == "string" && j && g.push(j);
      }
      if (A?.has_more !== !0) return g;
    }
  }
  async function Ke() {
    try {
      const g = await Ae(), w = [], A = await Promise.all(g.map(async (S) => {
        try {
          const { data: j } = await Xe.get("/api/v1/keeper/registry/entry", { params: { id: S } });
          if (j?.entry) return j.entry;
        } catch {
        }
        return w.push(S), null;
      }));
      d.value = Co(A.filter(Boolean)), w.length ? a.value = `Some setup offers could not be read: ${w.sort().join(", ")}.` : a.value = d.value.length ? "" : "No setup offers are declared. You can still browse the catalog.";
    } catch (g) {
      d.value = [], a.value = ce(g, "Setup offers could not be loaded. You can still browse the catalog.");
    }
  }
  async function Ve(g) {
    y.value = g.authenticated && g.expired !== !0 ? g.orgs || [] : [];
    const w = await Promise.all(y.value.map((A) => String(A.name || "").trim()).filter(Boolean).map((A) => e.fetchAllByKeyword(A).catch(() => [])));
    for (const A of w) me(A);
  }
  async function Te() {
    const g = new Set(b.value.map(H)), w = [];
    for (const [S, j] of P.value)
      (j ? !D.value.has(S) : !g.has(S)) && w.push([S, j]);
    const A = await Promise.all(w.map(([S, j]) => {
      const De = S.split("/").pop() || S;
      return e.browseModules({ query: De, pageSize: 100, ...j ? { visibility: "public" } : {} }).then((qe) => (qe.items || []).filter((je) => H(je) === S)).catch(() => []);
    }));
    for (const S of A) me(S);
  }
  async function te(g, w) {
    me(await g), await Ve(await w), await Te();
  }
  async function Fe() {
    o.value = !0, i.value = !1, r.value = "", b.value = [];
    const g = e.fetchAllByKeyword(["kickside", "kickside-plugin"]), w = e.authStatus().catch(() => ({ success: !0, authenticated: !1 })), A = Ce().catch((j) => {
      r.value = ce(j, "Installed modules could not be read.");
    }), S = Ke().finally(() => {
      o.value = !1;
    });
    Z = Promise.all([S, A]).then(() => te(g, w)).catch((j) => {
      r.value = ce(j, "The Hub catalog could not be read.");
    }).finally(() => {
      i.value = !0;
    }), await S;
  }
  function Be() {
    return Z;
  }
  return {
    profilesLoading: o,
    profileError: a,
    error: s,
    catalogReady: i,
    catalogError: r,
    installedKnown: l,
    profiles: d,
    candidates: b,
    installed: h,
    installedState: ge,
    installedDependencies: m,
    installedModules: v,
    organizations: y,
    installedCount: x,
    tokens: oe,
    browseTokens: re,
    available: E,
    selectableCandidates: T,
    catalogGroups: N,
    matchingGroups: K,
    browseGroups: _,
    browseResultCount: q,
    workspaceComponents: Q,
    apiMessage: ce,
    candidateKey: H,
    candidateById: ie,
    queuedLabel: fe,
    availability: $e,
    mergeCandidates: me,
    loadInstalled: Ce,
    load: Fe,
    whenCatalogReady: Be
  };
}
function To({ hub: e, emit: t, prompt: n, tokens: o, catalogGroups: a, matchingGroups: s, workspaceComponents: i, mergeCandidates: r, addQueued: l, apiMessage: d, error: b }) {
  const h = O(!1), m = O(null);
  let v = null;
  async function y() {
    if (h.value) return;
    const P = o.value.slice(0, 6);
    if (P.length) {
      h.value = !0, b.value = "";
      try {
        const E = await Promise.all(P.map((T) => e.browseModules({ query: T, pageSize: 100 }).then((L) => L.items || []).catch(() => [])));
        for (const T of E) r(T);
        const F = a.value.flatMap((T) => T.modules), D = await oe(F);
        if (D.status !== "success") {
          m.value = {
            tone: "warning",
            message: D.message || "AI recommendations are unavailable. You can match the live catalog or browse packages."
          };
          return;
        }
        if (!D.ids.length) {
          m.value = { tone: "info", message: "AI did not find a suitable package in the live catalog." };
          return;
        }
        l(D.ids), m.value = {
          tone: "success",
          message: `${D.ids.length} package${D.ids.length === 1 ? "" : "s"} added to your selection. Review the list, then install when ready.`
        };
      } catch (E) {
        m.value = { tone: "warning", message: d(E, "AI recommendations are unavailable.") };
      } finally {
        h.value = !1;
      }
    }
  }
  function x() {
    return n.value.trim();
  }
  function Z(P, E) {
    if (Array.isArray(P)) return { status: "success", ids: bt(P, E) };
    if (!P || typeof P != "object") return { status: "error", ids: [], message: "The recommendation service returned an invalid response." };
    const F = P;
    if (F.success === !0) return { status: "success", ids: bt(F.component_ids, E) };
    const D = typeof F.error == "string" && F.error.trim() ? F.error.trim() : "AI recommendations are unavailable.";
    return { status: F.code === "MODEL_UNAVAILABLE" ? "unavailable" : "error", ids: [], message: D };
  }
  async function oe(P) {
    const E = ro(P), F = E.map((T) => T.component);
    if (!F.length) return { status: "error", ids: [], message: "No installable catalog packages are available." };
    v && v.abort();
    const D = new AbortController();
    return v = D, new Promise((T) => {
      let L = !1, N = !1;
      const K = (q) => {
        L || (L = !0, clearTimeout(_), v === D && (v = null), T(Z(q, F)));
      }, _ = setTimeout(() => {
        D.abort(), K({ success: !1, code: "TIMEOUT", error: "AI recommendations timed out." });
      }, 8e3);
      t("instrumentRecommendations", {
        need: x(),
        candidate_ids: [...F],
        candidates: E,
        workspace_context: { configured_components: i.value },
        signal: D.signal,
        accept: () => {
          L || (N = !0);
        },
        respond: K
      }), N || K({ success: !1, code: "MODEL_UNAVAILABLE", error: "No configured AI model is available for this onboarding session." });
    });
  }
  function re() {
    const P = po(s.value);
    if (!P.length) {
      m.value = { tone: "info", message: "No catalog packages matched. Try another description or browse packages." };
      return;
    }
    l(P), m.value = {
      tone: "info",
      message: `${P.length} package${P.length === 1 ? "" : "s"} matched from catalog metadata and added to your selection.`
    };
  }
  function le() {
    v?.abort(), v = null;
  }
  return { searching: h, recommendationNotice: m, recommend: y, matchCatalog: re, abort: le };
}
const So = 8e3;
function xo(e) {
  const t = O({});
  let n = null;
  function o(i, r) {
    const l = r && typeof r == "object" && !Array.isArray(r) ? r : {};
    t.value = Object.fromEntries(i.map((d) => [d, l[d] === !0]));
  }
  function a(i) {
    const r = Array.from(new Set(i.filter(Boolean)));
    if (!r.length) return;
    n?.abort();
    const l = new AbortController();
    n = l;
    let d = !1, b = !1;
    const h = (v) => {
      d || n !== l || (d = !0, clearTimeout(m), o(r, v));
    }, m = setTimeout(() => {
      l.abort(), h({});
    }, So);
    e("instrumentModelCapabilities", {
      capabilities: [...r],
      signal: l.signal,
      accept: () => {
        d || (b = !0);
      },
      respond: h
    }), b || h({});
  }
  function s() {
    n?.abort(), n = null;
  }
  return { capabilities: t, request: a, abort: s };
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
}, _o = Re.extend({
  name: "toggleswitch",
  style: Lo,
  classes: Io,
  inlineStyles: Bo
}), Oo = {
  name: "BaseToggleSwitch",
  extends: an,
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
  style: _o,
  provide: function() {
    return {
      $pcToggleSwitch: this,
      $parentInstance: this
    };
  }
}, Pt = {
  name: "ToggleSwitch",
  extends: Oo,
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
}, Po = ["data-p-checked", "data-p-disabled", "data-p"], No = ["id", "checked", "tabindex", "disabled", "readonly", "aria-checked", "aria-labelledby", "aria-label", "aria-invalid"], Mo = ["data-p"], Eo = ["data-p"];
function Ro(e, t, n, o, a, s) {
  return u(), f("div", U({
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
  }, s.getPTOptions("input")), null, 16, No), c("div", U({
    class: e.cx("slider")
  }, s.getPTOptions("slider"), {
    "data-p": s.dataP
  }), [c("div", U({
    class: e.cx("handle")
  }, s.getPTOptions("handle"), {
    "data-p": s.dataP
  }), [Le(e.$slots, "handle", {
    checked: s.checked
  })], 16, Eo)], 16, Mo)], 16, Po);
}
Pt.render = Ro;
const zo = ["aria-pressed", "aria-controls", "disabled"], Ko = { class: "obm-offer-icon" }, Vo = { class: "obm-offer-copy" }, Fo = { class: "obm-offer-title" }, Do = { class: "obm-offer-promise" }, qo = {
  key: 0,
  class: "obm-offer-hint"
}, jo = { class: "obm-offer-state" }, Wo = ["id"], Uo = ["aria-label"], Ho = { class: "obm-addon-copy" }, Go = { class: "obm-addon-title" }, Qo = {
  key: 0,
  class: "obm-addon-desc"
}, Yo = ["for"], Xo = { class: "obm-addon-title" }, Zo = {
  key: 0,
  class: "obm-addon-desc"
}, Jo = ["id"], ea = { class: "obm-choice-title" }, ta = {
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
    const n = e, o = t, a = C(() => Qn(n.profile, n.selection, n.installed)), s = C(() => n.selection.offers.includes(n.profile.id)), i = C(() => n.profile.addons.length > 0 || n.profile.chooseOne.length > 0), r = C(() => ({ selected: "Selected", installed: "Installed", add: "Add" })[a.value]), l = C(() => ({
      selected: "tabler:circle-check-filled",
      installed: "tabler:circle-check",
      add: "tabler:circle-plus"
    })[a.value]), d = C(() => [
      ...n.profile.addons.map((m) => m.title || m.component),
      ...n.profile.chooseOne.map((m) => m.title)
    ].join(" · ")), b = C(() => `obm-offer-${n.profile.id}`);
    function h(m) {
      const v = xt(m, n.capabilities);
      return v.available ? "" : v.checking ? `Checking for a ${v.capability} model` : `Needs a ${v.capability} model`;
    }
    return (m, v) => (u(), f("li", {
      class: ae(["obm-offer", [`is-${a.value}`, { "is-open": s.value }]])
    }, [
      c("button", {
        type: "button",
        class: "obm-offer-head",
        "aria-pressed": s.value,
        "aria-controls": i.value && s.value ? b.value : void 0,
        disabled: e.disabled,
        onClick: v[0] || (v[0] = (y) => o("toggle"))
      }, [
        c("span", Ko, [
          B(p(M), {
            icon: e.profile.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ]),
        c("span", Vo, [
          c("span", Fo, $(e.profile.title), 1),
          c("span", Do, $(e.profile.description), 1),
          i.value && !s.value ? (u(), f("span", qo, "Optional: " + $(d.value), 1)) : I("", !0)
        ]),
        c("span", jo, [
          B(p(M), {
            icon: l.value,
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          ne(" " + $(r.value), 1)
        ])
      ], 8, zo),
      i.value && s.value ? (u(), f("div", {
        key: 0,
        id: b.value,
        class: "obm-offer-body"
      }, [
        e.profile.addons.length ? (u(), f("ul", {
          key: 0,
          class: "obm-addons",
          "aria-label": `${e.profile.title} add-ons`
        }, [
          (u(!0), f(X, null, J(e.profile.addons, (y) => (u(), f("li", {
            key: y.component,
            class: "obm-addon"
          }, [
            p(ze)(e.installed, y.component) ? (u(), f(X, { key: 0 }, [
              c("span", Ho, [
                c("span", Go, $(y.title || y.component), 1),
                y.description ? (u(), f("span", Qo, $(y.description), 1)) : I("", !0)
              ]),
              v[1] || (v[1] = c("span", { class: "obm-tag is-installed kx-tag-sm" }, "Installed", -1))
            ], 64)) : (u(), f(X, { key: 1 }, [
              c("label", {
                class: "obm-addon-copy",
                for: `${b.value}-${y.component}`
              }, [
                c("span", Xo, $(y.title || y.component), 1),
                y.description ? (u(), f("span", Zo, $(y.description), 1)) : I("", !0),
                h(y) ? (u(), f("span", {
                  key: 1,
                  id: `${b.value}-${y.component}-gate`,
                  class: "obm-tag is-gated kx-tag-sm"
                }, [
                  B(p(M), {
                    icon: "tabler:eye-off",
                    "aria-hidden": "true"
                  }),
                  ne(" " + $(h(y)), 1)
                ], 8, Jo)) : I("", !0)
              ], 8, Yo),
              B(p(Pt), {
                "input-id": `${b.value}-${y.component}`,
                "model-value": p(Lt)(e.selection, e.profile.id, y.component) && !h(y),
                disabled: e.disabled || !!h(y),
                "aria-describedby": h(y) ? `${b.value}-${y.component}-gate` : void 0,
                "onUpdate:modelValue": (x) => o("addon", y.component)
              }, null, 8, ["input-id", "model-value", "disabled", "aria-describedby", "onUpdate:modelValue"])
            ], 64))
          ]))), 128))
        ], 8, Uo)) : I("", !0),
        (u(!0), f(X, null, J(e.profile.chooseOne, (y) => (u(), f("fieldset", {
          key: y.id,
          class: "obm-choice"
        }, [
          c("legend", null, [
            c("span", ea, $(y.title), 1),
            y.description ? (u(), f("span", ta, $(y.description), 1)) : I("", !0)
          ]),
          c("div", na, [
            (u(!0), f(X, null, J(y.options, (x) => (u(), f("label", {
              key: x.component,
              class: "obm-choice-option"
            }, [
              c("input", {
                type: "radio",
                name: `${b.value}-${y.id}`,
                value: x.component.toLowerCase(),
                checked: p(et)(e.selection, e.profile.id, y.id) === x.component.toLowerCase(),
                disabled: e.disabled,
                onChange: (Z) => o("choose", y.id, x.component)
              }, null, 40, oa),
              c("span", null, [
                ne($(x.title || x.component) + " ", 1),
                x.description ? (u(), f("small", aa, $(x.description), 1)) : I("", !0)
              ])
            ]))), 128)),
            c("label", sa, [
              c("input", {
                type: "radio",
                name: `${b.value}-${y.id}`,
                value: "",
                checked: !p(et)(e.selection, e.profile.id, y.id),
                disabled: e.disabled,
                onChange: (x) => o("choose", y.id, null)
              }, null, 40, ia),
              v[2] || (v[2] = c("span", null, "Choose later", -1))
            ])
          ])
        ]))), 128))
      ], 8, Wo)) : I("", !0)
    ], 2));
  }
}), la = { class: "obm-connections" }, ca = { class: "obm-panel-intro" }, da = ["aria-labelledby"], ua = ["id"], ba = { class: "obm-apps" }, fa = { class: "obm-app-copy" }, pa = { class: "obm-app-title" }, ha = {
  key: 0,
  class: "obm-app-desc"
}, ga = {
  key: 0,
  class: "obm-tag is-installed kx-tag-sm"
}, ma = {
  key: 0,
  class: "obm-tag is-account kx-tag-sm"
}, va = ["aria-pressed", "aria-label", "disabled", "onClick"], ya = /* @__PURE__ */ ke({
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
      for (const r of n.profiles) {
        const l = i.find((d) => d.title === r.group);
        l ? (l.apps.push(...r.packages), l.needsAccount ||= r.needsAccount) : i.push({ title: r.group, icon: r.icon, needsAccount: r.needsAccount, apps: [...r.packages] });
      }
      return i;
    });
    function s(i) {
      return n.selection.connections.includes(i.toLowerCase());
    }
    return (i, r) => (u(), f("div", la, [
      c("p", ca, [
        B(p(M), {
          icon: "tabler:plug",
          "aria-hidden": "true"
        }),
        r[0] || (r[0] = c("span", null, "Each app needs its own account. You connect it after you are in, from System → Modules. Pick any you want installed now.", -1))
      ]),
      (u(!0), f(X, null, J(a.value, (l, d) => (u(), f("section", {
        key: l.title,
        class: "obm-connection-group",
        "aria-labelledby": `obm-group-${d}`
      }, [
        c("h3", {
          id: `obm-group-${d}`
        }, [
          B(p(M), {
            icon: l.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          ne(" " + $(l.title), 1)
        ], 8, ua),
        c("ul", ba, [
          (u(!0), f(X, null, J(l.apps, (b) => (u(), f("li", {
            key: b.component,
            class: "obm-app"
          }, [
            c("span", fa, [
              c("span", pa, $(b.title || b.component), 1),
              b.description ? (u(), f("span", ha, $(b.description), 1)) : I("", !0)
            ]),
            p(ze)(e.installed, b.component) ? (u(), f("span", ga, "Installed")) : (u(), f(X, { key: 1 }, [
              l.needsAccount ? (u(), f("span", ma, "Needs an account")) : I("", !0),
              c("button", {
                type: "button",
                class: ae(["obm-app-add kx-btn sm", s(b.component) ? "kx-btn-soft" : "kx-btn-ghost"]),
                "aria-pressed": s(b.component),
                "aria-label": `${s(b.component) ? "Remove" : "Add"} ${b.title || b.component}`,
                disabled: e.disabled,
                onClick: (h) => o("toggle", b.component)
              }, [
                B(p(M), {
                  icon: s(b.component) ? "tabler:check" : "tabler:plus",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                ne(" " + $(s(b.component) ? "Added" : "Add"), 1)
              ], 10, va)
            ], 64))
          ]))), 128))
        ])
      ], 8, da))), 128))
    ]));
  }
}), wa = { class: "obm-browse" }, ka = ["aria-busy"], $a = { class: "obm-search" }, Ca = ["disabled"], Aa = ["disabled"], Ta = { class: "obm-browse-search" }, Sa = { class: "obm-browse-count" }, xa = {
  key: 0,
  class: "obm-empty"
}, La = {
  key: 1,
  class: "obm-groups"
}, Ba = { class: "obm-group-head" }, Ia = { class: "obm-package-list" }, _a = { class: "obm-package-icon" }, Oa = { class: "obm-package-body" }, Pa = { class: "obm-package-title" }, Na = {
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
    return (s, i) => (u(), f("div", wa, [
      c("div", {
        class: "obm-prompt",
        "aria-busy": e.searching
      }, [
        i[6] || (i[6] = c("label", { for: "obm-need" }, "Recommend packages", -1)),
        c("div", $a, [
          B(p(M), {
            icon: "tabler:sparkles",
            "aria-hidden": "true"
          }),
          ue(c("input", {
            id: "obm-need",
            "onUpdate:modelValue": i[0] || (i[0] = (r) => n.value = r),
            placeholder: "Describe what this workspace should do",
            onKeydown: i[1] || (i[1] = Dt(qt((r) => a("recommend"), ["prevent"]), ["enter"]))
          }, null, 544), [
            [rt, n.value]
          ]),
          c("button", {
            type: "button",
            class: "kx-btn kx-btn-primary sm",
            disabled: e.searching || !e.canRecommend || e.disabled,
            onClick: i[2] || (i[2] = (r) => a("recommend"))
          }, [
            B(p(M), {
              icon: e.searching ? "tabler:loader-2" : "tabler:sparkles",
              class: ae({ spin: e.searching }),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"]),
            ne(" " + $(e.searching ? "Finding packages…" : "Recommend"), 1)
          ], 8, Ca)
        ]),
        i[7] || (i[7] = c("span", null, "AI picks only from installable packages and adds them to your setup.", -1)),
        e.notice ? (u(), f("div", {
          key: 0,
          class: ae(["obm-recommendation-result", `is-${e.notice.tone}`]),
          role: "status"
        }, [
          c("span", null, $(e.notice.message), 1),
          e.notice.tone === "warning" ? (u(), f("button", {
            key: 0,
            type: "button",
            disabled: e.disabled,
            onClick: i[3] || (i[3] = (r) => a("matchCatalog"))
          }, "Match catalog instead", 8, Aa)) : I("", !0)
        ], 2)) : I("", !0)
      ], 8, ka),
      c("div", Ta, [
        B(p(M), {
          icon: "tabler:search",
          "aria-hidden": "true"
        }),
        ue(c("input", {
          "onUpdate:modelValue": i[4] || (i[4] = (r) => o.value = r),
          type: "search",
          placeholder: "Search packages",
          "aria-label": "Search available packages"
        }, null, 512), [
          [rt, o.value]
        ]),
        c("span", Sa, $(e.ready ? `${e.resultCount} available` : "Loading"), 1),
        o.value ? (u(), f("button", {
          key: 0,
          type: "button",
          "aria-label": "Clear package search",
          onClick: i[5] || (i[5] = (r) => o.value = "")
        }, [
          B(p(M), {
            icon: "tabler:x",
            "aria-hidden": "true"
          })
        ])) : I("", !0)
      ]),
      e.ready ? e.groups.length ? (u(), f("div", La, [
        (u(!0), f(X, null, J(e.groups, (r) => (u(), f("section", {
          key: r.id,
          class: "obm-group"
        }, [
          c("div", Ba, [
            B(p(M), {
              icon: r.private ? "tabler:lock" : r.id === "official" ? "tabler:rosette-discount-check" : "tabler:packages",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            c("h3", null, $(r.title), 1),
            c("span", null, $(r.modules.length), 1)
          ]),
          c("ul", Ia, [
            (u(!0), f(X, null, J(r.modules, (l) => (u(), f("li", {
              key: p(ee)(l),
              class: "obm-package-row",
              style: mt({ "--module-accent": p(sn)(l) })
            }, [
              c("div", _a, [
                B(p(M), {
                  icon: p(rn)(l),
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              c("div", Oa, [
                c("div", Pa, [
                  c("strong", null, $(p(se)(l)), 1),
                  p(we)(l) ? (u(), f("span", Na, "private")) : I("", !0)
                ]),
                c("code", null, $(p(ee)(l)), 1),
                c("p", null, $(l.description || "No description provided."), 1)
              ]),
              c("button", {
                type: "button",
                class: ae(["kx-btn sm", e.isPicked(l) ? "kx-btn-soft" : "kx-btn-ghost"]),
                "aria-pressed": e.isPicked(l),
                "aria-label": `${e.isPicked(l) ? "Remove" : "Add"} ${p(se)(l)}`,
                disabled: e.disabled,
                onClick: (d) => a("toggle", l)
              }, [
                B(p(M), {
                  icon: e.isPicked(l) ? "tabler:check" : "tabler:plus",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                ne(" " + $(e.isPicked(l) ? "Added" : "Add"), 1)
              ], 10, Ma)
            ], 4))), 128))
          ])
        ]))), 128))
      ])) : (u(), f("div", Ea, [
        B(p(M), {
          icon: "tabler:package-off",
          "aria-hidden": "true"
        }),
        c("strong", null, $(o.value ? "No packages match this search" : "Everything available is already installed"), 1),
        o.value ? (u(), f("span", Ra, "Try another name or clear the search.")) : I("", !0)
      ])) : (u(), f("div", xa, [
        B(p(M), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        i[8] || (i[8] = c("span", null, "Loading the Hub catalog", -1))
      ]))
    ]));
  }
}), Ka = { class: "obm-review-head" }, Va = {
  class: "obm-review-summary",
  "aria-live": "polite"
}, Fa = ["aria-expanded", "aria-label"], Da = ["aria-valuenow"], qa = {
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
}, Za = { class: "obm-review-name" }, Ja = {
  key: 1,
  class: "obm-review-empty"
}, es = {
  key: 3,
  class: "obm-review-block is-missing",
  "aria-label": "Not available"
}, ts = { class: "obm-review-list" }, ns = { class: "obm-review-name" }, os = {
  key: 4,
  class: "obm-review-note"
}, as = {
  key: 5,
  class: "obm-review-note is-warn",
  role: "status"
}, ss = ["disabled"], is = {
  key: 1,
  class: "obm-review-foot"
}, rs = /* @__PURE__ */ ke({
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
    action: {}
  },
  emits: ["action"],
  setup(e, { emit: t }) {
    const n = e, o = t, a = O(!1), s = C(() => n.rows.filter((h) => h.availability !== "unavailable")), i = C(() => n.rows.filter((h) => h.availability === "unavailable")), r = C(() => n.total ? Math.round(n.completed / n.total * 100) : 0), l = C(() => n.running || n.total ? `${n.completed} of ${n.total} installed` : s.value.length ? `${s.value.length} package${s.value.length === 1 ? "" : "s"} will install` : "Nothing new to install"), d = {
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
    return (h, m) => (u(), f("aside", {
      class: ae(["obm-review", { "is-expanded": a.value }]),
      "aria-labelledby": "obm-review-title"
    }, [
      c("div", Ka, [
        m[2] || (m[2] = c("h2", { id: "obm-review-title" }, "Your setup", -1)),
        c("span", Va, $(l.value), 1),
        c("button", {
          type: "button",
          class: "obm-review-toggle kx-iconbtn sm",
          "aria-expanded": a.value,
          "aria-controls": "obm-review-details",
          "aria-label": a.value ? "Hide setup details" : "Show setup details",
          onClick: m[0] || (m[0] = (v) => a.value = !a.value)
        }, [
          B(p(M), {
            icon: a.value ? "tabler:chevron-down" : "tabler:chevron-up",
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ], 8, Fa)
      ]),
      e.running || e.total ? (u(), f("div", {
        key: 0,
        class: "obm-review-progress",
        role: "progressbar",
        "aria-label": "Package installation progress",
        "aria-valuemin": "0",
        "aria-valuemax": "100",
        "aria-valuenow": r.value
      }, [
        c("span", {
          style: mt({ width: `${r.value}%` })
        }, null, 4)
      ], 8, Da)) : I("", !0),
      c("div", qa, [
        e.included.length ? (u(), f("section", ja, [
          m[3] || (m[3] = c("h3", null, "Already included", -1)),
          c("p", Wa, $(e.included.join(", ")), 1)
        ])) : I("", !0),
        e.ledger.length ? (u(), f("section", Ua, [
          c("h3", null, $(e.running ? "Installing" : "Install results"), 1),
          c("ul", Ha, [
            (u(!0), f(X, null, J(e.ledger, (v) => (u(), f("li", {
              key: v.component,
              class: ae(`is-${v.status}`)
            }, [
              B(p(M), {
                icon: d[v.status],
                class: ae({ spin: v.status === "installing" }),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              c("span", Ga, [
                ne($(v.label) + " ", 1),
                v.message ? (u(), f("small", Qa, $(v.message), 1)) : I("", !0)
              ]),
              c("em", null, $(b[v.status]), 1)
            ], 2))), 128))
          ])
        ])) : (u(), f("section", Ya, [
          m[4] || (m[4] = c("h3", null, "Will install", -1)),
          s.value.length ? (u(), f("ul", Xa, [
            (u(!0), f(X, null, J(s.value, (v) => (u(), f("li", {
              key: v.component
            }, [
              B(p(M), {
                icon: "tabler:package",
                "aria-hidden": "true"
              }),
              c("span", Za, $(v.label), 1)
            ]))), 128))
          ])) : (u(), f("p", Ja, "Pick an offer, an app or a package."))
        ])),
        i.value.length ? (u(), f("section", es, [
          m[5] || (m[5] = c("h3", null, "Not found in the Hub catalog", -1)),
          c("ul", ts, [
            (u(!0), f(X, null, J(i.value, (v) => (u(), f("li", {
              key: v.component
            }, [
              B(p(M), {
                icon: "tabler:alert-triangle",
                "aria-hidden": "true"
              }),
              c("span", ns, [
                ne($(v.label), 1),
                c("small", null, $(v.component) + " will not install", 1)
              ])
            ]))), 128))
          ])
        ])) : I("", !0),
        e.checking ? (u(), f("p", os, [
          B(p(M), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          m[6] || (m[6] = ne(" Checking the Hub catalog ", -1))
        ])) : I("", !0),
        e.notice ? (u(), f("p", as, $(e.notice), 1)) : I("", !0)
      ]),
      c("button", {
        type: "button",
        class: "obm-review-action kx-btn kx-btn-primary",
        disabled: e.action.disabled,
        onClick: m[1] || (m[1] = (v) => o("action"))
      }, [
        B(p(M), {
          icon: e.action.icon,
          class: ae({ spin: e.running }),
          "aria-hidden": "true"
        }, null, 8, ["icon", "class"]),
        ne(" " + $(e.action.label), 1)
      ], 8, ss),
      s.value.length && !e.total ? (u(), f("p", is, "Nothing installs until you confirm.")) : I("", !0)
    ], 2));
  }
}), ls = { class: "obm" }, cs = {
  key: 0,
  class: "obm-error",
  role: "alert"
}, ds = {
  key: 1,
  class: "obm-note"
}, us = { class: "obm-layout" }, bs = { class: "obm-main" }, fs = {
  id: "obm-panel-offers",
  role: "tabpanel",
  "aria-label": "What you want to do",
  class: "obm-panel"
}, ps = {
  key: 0,
  class: "obm-offers",
  "aria-hidden": "true"
}, hs = {
  key: 1,
  class: "obm-offers",
  "aria-label": "Offers"
}, gs = {
  id: "obm-panel-connections",
  role: "tabpanel",
  "aria-label": "Connect apps",
  class: "obm-panel"
}, ms = {
  id: "obm-panel-browse",
  role: "tabpanel",
  "aria-label": "Browse everything",
  class: "obm-panel"
}, vs = { class: "obm-foot" }, ys = ["disabled"], Ts = /* @__PURE__ */ ke({
  __name: "OnboardRecommendations",
  setup(e) {
    const t = Fn(), n = ln(Xe), o = O(""), a = O(""), s = O("offers"), i = O(St()), r = Ao({ hub: n, prompt: o, browseQuery: a }), {
      profilesLoading: l,
      profileError: d,
      error: b,
      catalogReady: h,
      catalogError: m,
      profiles: v,
      installed: y,
      installedState: x,
      installedCount: Z,
      tokens: oe,
      selectableCandidates: re,
      catalogGroups: le,
      matchingGroups: P,
      browseGroups: E,
      browseResultCount: F,
      workspaceComponents: D,
      apiMessage: T,
      candidateKey: L,
      candidateById: N,
      queuedLabel: K,
      availability: _,
      mergeCandidates: q,
      loadInstalled: Q,
      load: ge,
      whenCatalogReady: ce
    } = r, H = xo(t), ie = H.capabilities, de = C(() => v.value.filter((k) => k.placement === "offer")), fe = C(() => v.value.filter((k) => k.placement === "connection")), $e = C(() => v.value.filter((k) => k.placement === "included")), me = C(() => fe.value.reduce((k, R) => k + R.packages.length, 0)), Ce = C(() => Yn(v.value, i.value, x.value, ie.value)), Ae = C(() => Ce.value.map((k) => ({
      component: k.component,
      label: k.title || K(k.component),
      availability: _(k.component)
    }))), Ke = C(() => new Map(Ce.value.map((k) => [k.component.toLowerCase(), k.parameters]))), Ve = Jn({
      hub: n,
      installed: y,
      installedCount: Z,
      error: b,
      selectableCandidates: () => re.value,
      candidateKey: L,
      candidateById: N,
      queuedLabel: K,
      profileParameters: (k) => Ke.value.get(k.toLowerCase()),
      loadInstalled: Q,
      apiMessage: T
    }), { queue: Te, advancing: te, queueCompleted: Fe, queueTotal: Be, queueLedger: g, resetRunProgress: w, startQueue: A } = Ve, S = To({
      hub: n,
      emit: t,
      prompt: o,
      tokens: oe,
      catalogGroups: le,
      matchingGroups: P,
      workspaceComponents: D,
      mergeCandidates: q,
      addQueued: (k) => ve(Gn(i.value, k.map(Mt))),
      apiMessage: T,
      error: b
    }), { searching: j, recommendationNotice: De, recommend: qe, matchCatalog: je } = S, st = C(() => g.value.some((k) => k.status === "failed")), We = C(() => Te.value.length > 0), Nt = C(() => {
      if (te.value) return { label: "Installing…", icon: "tabler:loader-2", disabled: !0 };
      if (We.value && st.value) return { label: "Retry failed", icon: "tabler:refresh", disabled: !1 };
      if (We.value) {
        const k = Te.value.length;
        return { label: `Install ${k} package${k === 1 ? "" : "s"}`, icon: "tabler:download", disabled: !1 };
      }
      return { label: "Continue", icon: "tabler:arrow-right", disabled: l.value };
    });
    function Mt(k) {
      const R = N(k);
      return R ? ee(R).trim() : k;
    }
    function Ie() {
      te.value || (Te.value = Ae.value.filter((k) => k.availability !== "unavailable").map((k) => k.component));
    }
    function ve(k) {
      te.value || (i.value = k, w(), Ie());
    }
    jt(Ae, () => {
      !te.value && !Be.value && Ie();
    });
    async function Et() {
      te.value || (await ce(), st.value || Ie(), await A());
    }
    function Rt() {
      const k = Xn(v.value, i.value);
      t("done", {
        status: Z.value === 0 && k.length === 0 ? "skipped" : "completed",
        installed_count: Z.value,
        ...k.length === 1 ? { profile: k[0] } : {},
        ...k.length ? { profiles: k } : {}
      });
    }
    function zt() {
      We.value ? Et() : Rt();
    }
    function Kt(k) {
      const R = L(k);
      return i.value.extras.some((z) => z.toLowerCase() === R);
    }
    async function Vt() {
      await ge(), i.value = Dn(v.value), Ie(), H.request(de.value.flatMap((k) => k.addons.flatMap((R) => R.needsModel ? [R.needsModel] : [])));
    }
    return Wt(Vt), Ut(() => {
      S.abort(), H.abort();
    }), (k, R) => (u(), f("div", ls, [
      p(b) ? (u(), f("div", cs, [
        B(p(M), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        c("span", null, $(p(b)), 1)
      ])) : I("", !0),
      p(d) ? (u(), f("div", ds, [
        B(p(M), {
          icon: "tabler:info-circle",
          "aria-hidden": "true"
        }),
        c("span", null, $(p(d)), 1)
      ])) : I("", !0),
      c("div", us, [
        c("div", bs, [
          B(Vn, {
            value: s.value,
            label: "Ways to choose modules",
            items: [
              { value: "offers", label: "What you want to do", count: de.value.length, controls: "obm-panel-offers" },
              { value: "connections", label: "Connect apps", count: me.value, controls: "obm-panel-connections" },
              { value: "browse", label: "Browse everything", controls: "obm-panel-browse" }
            ],
            "onUpdate:value": R[0] || (R[0] = (z) => s.value = z)
          }, null, 8, ["value", "items"]),
          ue(c("div", fs, [
            p(l) ? (u(), f("ul", ps, [
              (u(), f(X, null, J(4, (z) => c("li", {
                key: z,
                class: "obm-offer is-skeleton km-skel"
              })), 64))
            ])) : (u(), f("ul", hs, [
              (u(!0), f(X, null, J(de.value, (z) => (u(), ye(ra, {
                key: z.id,
                profile: z,
                selection: i.value,
                installed: p(x),
                capabilities: p(ie),
                disabled: p(te),
                onToggle: (_e) => ve(p(qn)(i.value, z.id)),
                onAddon: (_e) => ve(p(jn)(i.value, z.id, _e)),
                onChoose: (_e, Ft) => ve(p(Wn)(i.value, z.id, _e, Ft))
              }, null, 8, ["profile", "selection", "installed", "capabilities", "disabled", "onToggle", "onAddon", "onChoose"]))), 128))
            ]))
          ], 512), [
            [Ue, s.value === "offers"]
          ]),
          ue(c("div", gs, [
            B(ya, {
              profiles: fe.value,
              selection: i.value,
              installed: p(x),
              disabled: p(te),
              onToggle: R[1] || (R[1] = (z) => ve(p(Un)(i.value, z)))
            }, null, 8, ["profiles", "selection", "installed", "disabled"])
          ], 512), [
            [Ue, s.value === "connections"]
          ]),
          ue(c("div", ms, [
            B(za, {
              prompt: o.value,
              "onUpdate:prompt": R[2] || (R[2] = (z) => o.value = z),
              query: a.value,
              "onUpdate:query": R[3] || (R[3] = (z) => a.value = z),
              groups: p(E),
              "result-count": p(F),
              ready: p(h),
              searching: p(j),
              "can-recommend": p(oe).length > 0,
              notice: p(De),
              disabled: p(te),
              "is-picked": Kt,
              onRecommend: p(qe),
              onMatchCatalog: p(je),
              onToggle: R[4] || (R[4] = (z) => ve(p(Hn)(i.value, p(ee)(z))))
            }, null, 8, ["prompt", "query", "groups", "result-count", "ready", "searching", "can-recommend", "notice", "disabled", "onRecommend", "onMatchCatalog"])
          ], 512), [
            [Ue, s.value === "browse"]
          ]),
          c("div", vs, [
            c("button", {
              type: "button",
              class: "obm-back",
              disabled: p(te),
              onClick: R[5] || (R[5] = (z) => p(t)("back", void 0))
            }, "‹ Back", 8, ys)
          ])
        ]),
        B(rs, {
          included: $e.value.map((z) => z.title),
          rows: Ae.value,
          checking: !p(h),
          notice: p(m),
          running: p(te),
          ledger: p(g),
          completed: p(Fe),
          total: p(Be),
          action: Nt.value,
          onAction: zt
        }, null, 8, ["included", "rows", "checking", "notice", "running", "ledger", "completed", "total", "action"])
      ])
    ]));
  }
});
export {
  Ts as default
};
//# sourceMappingURL=OnboardRecommendations-C39q0OKh.js.map
