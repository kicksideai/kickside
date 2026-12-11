import { mergeProps as U, resolveDirective as ft, withDirectives as ue, openBlock as u, createBlock as ye, resolveDynamicComponent as Qe, withCtx as Me, renderSlot as Be, normalizeClass as ae, createElementBlock as p, createElementVNode as c, createCommentVNode as I, defineComponent as ke, unref as f, createVNode as B, Fragment as Y, renderList as J, createTextVNode as ne, toDisplayString as k, ref as O, computed as C, useModel as st, withKeys as Ft, withModifiers as Dt, vModelText as it, normalizeStyle as ht, mergeModels as rt, watch as qt, onMounted as jt, onBeforeUnmount as Ut, vShow as Ue } from "vue";
import { Icon as N } from "@iconify/vue";
import { api as Xe } from "@wippy-fe/proxy";
import { B as Re, R as mt, c as tt, f as nt, p as Wt, d as Ht, Q as Oe, z as Ne, s as gt, o as We, T as Gt, C as Qt, K as Pe, j as Xt, V as lt, A as Yt } from "./wc-runtime-D9o8nEJ7.js";
import { E as Zt, g as Jt, i as en, G as tn, a as ee, j as be, m as we, b as se, z as vt, H as nn, s as on, x as an, w as sn, y as rn } from "./requiredSetup-CTUUfMyX.js";
var ln = {
  root: function(t) {
    var n = t.instance, o = t.props;
    return ["p-tab", {
      "p-tab-active": n.active,
      "p-disabled": o.disabled
    }];
  }
}, cn = Re.extend({
  name: "tab",
  classes: ln
}), dn = {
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
  style: cn,
  provide: function() {
    return {
      $pcTab: this,
      $parentInstance: this
    };
  }
}, yt = {
  name: "Tab",
  extends: dn,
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
      return o ? Oe(o, "data-p-disabled") || Oe(o, "data-pc-section") === "activebar" ? this.findNextTab(o) : Ne(o, '[data-pc-name="tab"]') : null;
    },
    findPrevTab: function(t) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1, o = n ? t : t.previousElementSibling;
      return o ? Oe(o, "data-p-disabled") || Oe(o, "data-pc-section") === "activebar" ? this.findPrevTab(o) : Ne(o, '[data-pc-name="tab"]') : null;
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
      Ht(n), this.scrollInView(n);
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
      return Wt((t = this.$pcTabs) === null || t === void 0 ? void 0 : t.d_value, this.value);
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
      return nt({
        active: this.active
      });
    }
  },
  directives: {
    ripple: mt
  }
};
function un(e, t, n, o, a, s) {
  var i = ft("ripple");
  return e.asChild ? Be(e.$slots, "default", {
    key: 1,
    dataP: s.dataP,
    class: ae(e.cx("root")),
    active: s.active,
    a11yAttrs: s.a11yAttrs,
    onClick: s.onClick
  }) : ue((u(), ye(Qe(e.as), U({
    key: 0,
    class: e.cx("root"),
    "data-p": s.dataP,
    onClick: s.onClick
  }, s.attrs), {
    default: Me(function() {
      return [Be(e.$slots, "default")];
    }),
    _: 3
  }, 16, ["class", "data-p", "onClick"])), [[i]]);
}
yt.render = un;
var wt = {
  name: "ChevronLeftIcon",
  extends: gt
};
function bn(e) {
  return mn(e) || hn(e) || fn(e) || pn();
}
function pn() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function fn(e, t) {
  if (e) {
    if (typeof e == "string") return Ye(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Ye(e, t) : void 0;
  }
}
function hn(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function mn(e) {
  if (Array.isArray(e)) return Ye(e);
}
function Ye(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
  return o;
}
function gn(e, t, n, o, a, s) {
  return u(), p("svg", U({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), bn(t[0] || (t[0] = [c("path", {
    d: "M9.61296 13C9.50997 13.0005 9.40792 12.9804 9.3128 12.9409C9.21767 12.9014 9.13139 12.8433 9.05902 12.7701L3.83313 7.54416C3.68634 7.39718 3.60388 7.19795 3.60388 6.99022C3.60388 6.78249 3.68634 6.58325 3.83313 6.43628L9.05902 1.21039C9.20762 1.07192 9.40416 0.996539 9.60724 1.00012C9.81032 1.00371 10.0041 1.08597 10.1477 1.22959C10.2913 1.37322 10.3736 1.56698 10.3772 1.77005C10.3808 1.97313 10.3054 2.16968 10.1669 2.31827L5.49496 6.99022L10.1669 11.6622C10.3137 11.8091 10.3962 12.0084 10.3962 12.2161C10.3962 12.4238 10.3137 12.6231 10.1669 12.7701C10.0945 12.8433 10.0083 12.9014 9.91313 12.9409C9.81801 12.9804 9.71596 13.0005 9.61296 13Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
wt.render = gn;
var kt = {
  name: "ChevronRightIcon",
  extends: gt
};
function vn(e) {
  return $n(e) || kn(e) || wn(e) || yn();
}
function yn() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function wn(e, t) {
  if (e) {
    if (typeof e == "string") return Ze(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Ze(e, t) : void 0;
  }
}
function kn(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function $n(e) {
  if (Array.isArray(e)) return Ze(e);
}
function Ze(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
  return o;
}
function Cn(e, t, n, o, a, s) {
  return u(), p("svg", U({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), vn(t[0] || (t[0] = [c("path", {
    d: "M4.38708 13C4.28408 13.0005 4.18203 12.9804 4.08691 12.9409C3.99178 12.9014 3.9055 12.8433 3.83313 12.7701C3.68634 12.6231 3.60388 12.4238 3.60388 12.2161C3.60388 12.0084 3.68634 11.8091 3.83313 11.6622L8.50507 6.99022L3.83313 2.31827C3.69467 2.16968 3.61928 1.97313 3.62287 1.77005C3.62645 1.56698 3.70872 1.37322 3.85234 1.22959C3.99596 1.08597 4.18972 1.00371 4.3928 1.00012C4.59588 0.996539 4.79242 1.07192 4.94102 1.21039L10.1669 6.43628C10.3137 6.58325 10.3962 6.78249 10.3962 6.99022C10.3962 7.19795 10.3137 7.39718 10.1669 7.54416L4.94102 12.7701C4.86865 12.8433 4.78237 12.9014 4.68724 12.9409C4.59212 12.9804 4.49007 13.0005 4.38708 13Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
kt.render = Cn;
var An = {
  root: "p-tablist",
  content: "p-tablist-content p-tablist-viewport",
  tabList: "p-tablist-tab-list",
  activeBar: "p-tablist-active-bar",
  prevButton: "p-tablist-prev-button p-tablist-nav-button",
  nextButton: "p-tablist-next-button p-tablist-nav-button"
}, Tn = Re.extend({
  name: "tablist",
  classes: An
}), Sn = {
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
}, $t = {
  name: "TabList",
  extends: Sn,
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
      var t = this.$refs.content, n = this.getVisibleButtonWidths(), o = We(t) - n, a = Math.abs(t.scrollLeft), s = o * 0.8, i = a - s, r = Math.max(i, 0);
      t.scrollLeft = lt(t) ? -1 * r : r;
    },
    onNextButtonClick: function() {
      var t = this.$refs.content, n = this.getVisibleButtonWidths(), o = We(t) - n, a = Math.abs(t.scrollLeft), s = o * 0.8, i = a + s, r = t.scrollWidth - o, l = Math.min(i, r);
      t.scrollLeft = lt(t) ? -1 * l : l;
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
      var n = this.$refs.content, o = Ne(n, '[data-pc-name="tab"][data-p-active="true"]');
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
        var s = Ne(n, '[data-pc-name="tab"][data-p-active="true"]');
        this.$pcTabs.isVertical() ? (o.style.height = Qt(s) + "px", o.style.top = Pe(s).top - Pe(a).top + "px") : (o.style.width = Xt(s) + "px", o.style.left = Pe(s).left - Pe(a).left + "px");
      }
    },
    updateButtonState: function() {
      var t = this.$refs, n = t.list, o = t.content, a = o.scrollTop, s = o.scrollWidth, i = o.scrollHeight, r = o.offsetWidth, l = o.offsetHeight, d = Math.abs(o.scrollLeft), b = [We(o), Gt(o)], h = b[0], m = b[1];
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
      return nt({
        scrollable: this.$pcTabs.scrollable
      });
    }
  },
  components: {
    ChevronLeftIcon: wt,
    ChevronRightIcon: kt
  },
  directives: {
    ripple: mt
  }
}, xn = ["data-p"], Ln = ["aria-label", "tabindex"], Bn = ["data-p"], In = ["aria-orientation"], _n = ["aria-label", "tabindex"];
function On(e, t, n, o, a, s) {
  var i = ft("ripple");
  return u(), p("div", U({
    ref: "list",
    class: e.cx("root"),
    "data-p": s.dataP
  }, e.ptmi("root")), [s.showNavigators && a.isPrevButtonEnabled ? ue((u(), p("button", U({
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
  }), [(u(), ye(Qe(s.templates.previcon || "ChevronLeftIcon"), U({
    "aria-hidden": "true"
  }, e.ptm("prevIcon")), null, 16))], 16, Ln)), [[i]]) : I("", !0), c("div", U({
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
  }, e.ptm("tabList")), [Be(e.$slots, "default"), c("span", U({
    ref: "inkbar",
    class: e.cx("activeBar"),
    role: "presentation",
    "aria-hidden": "true"
  }, e.ptm("activeBar")), null, 16)], 16, In)], 16, Bn), s.showNavigators && a.isNextButtonEnabled ? ue((u(), p("button", U({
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
  }), [(u(), ye(Qe(s.templates.nexticon || "ChevronRightIcon"), U({
    "aria-hidden": "true"
  }, e.ptm("nextIcon")), null, 16))], 16, _n)), [[i]]) : I("", !0)], 16, xn);
}
$t.render = On;
var Pn = `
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
}, Nn = Re.extend({
  name: "tabs",
  style: Pn,
  classes: Mn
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
  style: Nn,
  provide: function() {
    return {
      $pcTabs: this,
      $parentInstance: this
    };
  }
}, Ct = {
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
  return u(), p("div", U({
    class: e.cx("root")
  }, e.ptmi("root")), [Be(e.$slots, "default")], 16);
}
Ct.render = Rn;
const zn = {
  key: 0,
  class: "kx-system-tab-count"
}, Kn = /* @__PURE__ */ ke({
  __name: "SystemTabs",
  props: {
    value: {},
    label: {},
    items: {}
  },
  emits: ["update:value"],
  setup(e) {
    return (t, n) => (u(), ye(f(Ct), {
      class: "kx-system-tabs",
      "data-kx-separator": "surface",
      value: e.value,
      "onUpdate:value": n[0] || (n[0] = (o) => t.$emit("update:value", String(o)))
    }, {
      default: Me(() => [
        B(f($t), {
          pt: { tabList: { "aria-label": e.label } }
        }, {
          default: Me(() => [
            (u(!0), p(Y, null, J(e.items, (o) => (u(), ye(f(yt), U({
              key: o.value,
              value: o.value
            }, { ref_for: !0 }, o.controls ? { "aria-controls": o.controls } : {}), {
              default: Me(() => [
                ne(k(o.label), 1),
                o.count !== void 0 ? (u(), p("b", zn, k(o.count), 1)) : I("", !0)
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
}), Vn = () => Yt(), H = (e) => e.trim().toLowerCase();
function ot(e, t) {
  return e.includes(t) ? e.filter((n) => n !== t) : [...e, t];
}
function At() {
  return { offers: [], addons: {}, choices: {}, connections: [], extras: [] };
}
function Fn(e) {
  return {
    ...At(),
    offers: e.filter((t) => t.placement === "offer" && t.selected).map((t) => t.id)
  };
}
function Dn(e, t) {
  return { ...e, offers: ot(e.offers, t) };
}
function qn(e, t, n) {
  return {
    ...e,
    addons: { ...e.addons, [t]: ot(e.addons[t] || [], H(n)) }
  };
}
function jn(e, t, n, o) {
  const a = { ...e.choices[t] || {} };
  return o ? a[n] = H(o) : delete a[n], { ...e, choices: { ...e.choices, [t]: a } };
}
function Un(e, t) {
  return { ...e, connections: ot(e.connections, H(t)) };
}
function Wn(e, t) {
  const n = t.trim(), o = e.extras.some((a) => H(a) === H(n));
  return {
    ...e,
    extras: o ? e.extras.filter((a) => H(a) !== H(n)) : [...e.extras, n]
  };
}
function Hn(e, t) {
  const n = [...e.extras], o = new Set(n.map(H));
  for (const a of t) {
    const s = a.trim();
    !s || o.has(H(s)) || (o.add(H(s)), n.push(s));
  }
  return { ...e, extras: n };
}
function Tt(e, t) {
  return !e.needsModel || t[e.needsModel] === !0 ? { available: !0 } : { available: !1, capability: e.needsModel, checking: !(e.needsModel in t) };
}
function St(e, t, n) {
  return (e.addons[t] || []).includes(H(n));
}
function Je(e, t, n) {
  return e.choices[t]?.[n] || null;
}
function ze(e, t) {
  return e.known && e.keys.has(H(t));
}
function Gn(e, t, n) {
  return e.packages.length && e.packages.every((o) => ze(n, o.component)) ? "installed" : t.offers.includes(e.id) ? "selected" : "add";
}
function Qn(e, t, n, o) {
  const a = [], s = /* @__PURE__ */ new Set(), i = (l) => {
    const d = H(l.component);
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
        St(t, l.id, d.component) && Tt(d, o).available && i(r(d, "addon", l.id));
      for (const d of l.chooseOne) {
        const b = Je(t, l.id, d.id), h = d.options.find((m) => H(m.component) === b);
        h && i(r(h, "choice", l.id));
      }
    }
  for (const l of e)
    if (l.placement === "connection")
      for (const d of l.packages)
        t.connections.includes(H(d.component)) && i(r(d, "connection", l.id));
  for (const l of t.extras) i({ component: l, source: "extra" });
  return a;
}
function Xn(e, t) {
  return e.filter((n) => n.placement === "offer" && t.offers.includes(n.id) || n.placement === "connection" && n.packages.some((o) => t.connections.includes(H(o.component)))).map((n) => n.id);
}
function Yn(e) {
  return new Set(e.filter((t) => t.placement === "administrator").flatMap((t) => t.packages.map((n) => H(n.component))));
}
function Zn({ hub: e, installed: t, installedCount: n, error: o, selectableCandidates: a, candidateKey: s, candidateById: i, queuedLabel: r, profileParameters: l, loadInstalled: d, apiMessage: b }) {
  const h = O([]), m = O(!1), g = O(0), y = O(0), S = O([]), Z = /* @__PURE__ */ new Map();
  function oe(A) {
    return h.value.some((x) => x.toLowerCase() === s(A));
  }
  function re(A) {
    const x = ee(A).trim(), M = x.toLowerCase();
    !x || !i(x) || m.value || (h.value = oe(A) ? h.value.filter((K) => K.toLowerCase() !== M) : [...h.value, x], P());
  }
  function le(A) {
    const x = [...h.value], M = new Set(x.map((K) => K.toLowerCase()));
    for (const K of A) {
      const _ = i(K);
      if (!_) continue;
      const q = ee(_).trim(), G = q.toLowerCase();
      !q || M.has(G) || (M.add(G), x.push(q));
    }
    h.value = x, P();
  }
  function P() {
    g.value = 0, y.value = 0, S.value = [];
  }
  function E(A, x, M) {
    const K = A.toLowerCase();
    S.value = S.value.map((_) => _.component.toLowerCase() === K ? { ..._, status: x, message: M } : _);
  }
  function F() {
    S.value.length && (S.value = S.value.map((A) => t.value.has(A.component.toLowerCase()) && !Z.has(A.component.toLowerCase()) ? { ...A, status: "installed" } : A), g.value = S.value.filter((A) => A.status === "installed").length);
  }
  async function D() {
    if (m.value || !h.value.length) return;
    m.value = !0, o.value = "";
    try {
      if (await d(), F(), A(), !h.value.length) return;
      (!y.value || !S.value.length) && (g.value = 0, y.value = h.value.length, S.value = h.value.map((_) => ({
        component: _,
        label: r(_),
        status: "pending"
      })));
      const x = [...h.value], M = [];
      let K = !1;
      h.value = [];
      for (const _ of x) {
        E(_, "installing");
        try {
          const q = _.toLowerCase();
          let G = Z.get(q);
          if (!t.value.has(q) || !G) {
            const me = l(_), ce = {
              component: _,
              migration_policy: "up",
              ...me?.length ? { parameters: me } : {}
            }, W = Date.now() + 15e3;
            for (; !(await e.securityProjectionStatus()).current; ) {
              const pe = W - Date.now();
              if (pe <= 0) throw new Error("Security permissions do not become current after installation.");
              await new Promise(($e) => setTimeout($e, Math.min(250, pe)));
            }
            const ie = await e.planInstall(ce);
            G = Zt(ie.requirements || []);
            const de = Jt(ie);
            if (de) throw new Error(de);
            G.length && Z.set(q, G), await en(e, ie);
          }
          await tn(e, G), Z.delete(q);
        } catch (q) {
          const G = b(q, "Install failed.");
          E(_, "failed", G), M.push(_);
          continue;
        }
        E(_, "installed"), n.value++, g.value++, window.dispatchEvent(new CustomEvent("kickside:modules-changed")), window.dispatchEvent(new CustomEvent("kickside:nav-changed"));
        try {
          await d(), F();
        } catch {
          K = !0;
        }
      }
      h.value = M, M.length ? o.value = `${M.length} package${M.length === 1 ? "" : "s"} could not be installed. Review the failed item${M.length === 1 ? "" : "s"} below and retry.` : K && (o.value = "Packages were installed, but the installed-module list could not be refreshed. Refresh the page before continuing.");
    } catch (x) {
      o.value = b(x, "Could not refresh installed modules before starting the queue.");
    } finally {
      m.value = !1;
    }
    function A() {
      const x = new Set(a().map(s));
      h.value = h.value.filter((M, K, _) => {
        const q = M.toLowerCase();
        return (x.has(q) || Z.has(q)) && _.findIndex((G) => G.toLowerCase() === q) === K;
      });
    }
  }
  return { queue: h, advancing: m, queueCompleted: g, queueTotal: y, queueLedger: S, toggleQueued: re, addQueued: le, isQueued: oe, resetRunProgress: P, setLedgerStatus: E, reconcileLedgerWithInstalled: F, startQueue: D };
}
const Jn = [
  { id: "connections", label: "Connect services", terms: ["connection", "integration", "oauth", "provider"] },
  { id: "automation", label: "Build automations", terms: ["automation", "workflow", "sync", "webhook"] },
  { id: "knowledge", label: "Give agents knowledge", terms: ["knowledge", "documents", "search", "memory"] },
  { id: "analysis", label: "Analyze data", terms: ["analysis", "data", "statistics", "reporting"] },
  { id: "crm", label: "Manage customer data", terms: ["crm", "contacts", "customers", "sales"] },
  { id: "agents", label: "Add agent capabilities", terms: ["agents", "tools", "skills", "mcp"] }
], ct = "kickside", eo = 60, xt = 100, to = 240, no = 8, oo = 48, ao = 80, so = /* @__PURE__ */ new Set([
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
function io(e) {
  return e.slice(0, eo).map((t) => ({
    component: ee(t).trim(),
    title: xe(se(t), xt),
    description: xe(t.description, to),
    keywords: (t.keywords || []).slice(0, no).map((n) => xe(String(n), oo)).filter(Boolean)
  })).filter((t) => t.component);
}
function ro(e, t, n) {
  const o = /* @__PURE__ */ new Map();
  for (const r of n) {
    const l = xe(se(r), xt);
    if (l)
      for (const d of be(r)) o.has(d) || o.set(d, l);
  }
  const a = /* @__PURE__ */ new Map(), s = (r, l, d) => {
    const b = V(r), h = b.toLowerCase();
    if (!b) return;
    const m = o.get(h), g = xe(l, 48), y = a.get(h);
    a.set(h, {
      component: b,
      ...m && m.toLowerCase() !== h || y?.title ? { title: m || y?.title } : {},
      ...g || y?.version ? { version: g || y?.version } : {},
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
  return Array.from(a.values()).sort((r, l) => +(r.relationship === "transitive") - +(l.relationship === "transitive") || X(r.component, l.component)).slice(0, ao);
}
function X(e, t) {
  const n = e.trim().toLowerCase(), o = t.trim().toLowerCase();
  return n < o ? -1 : n > o ? 1 : 0;
}
function Le(e) {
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
function dt(e, t) {
  const n = /* @__PURE__ */ new Set();
  for (const a of e.toLowerCase().match(/[a-z0-9][a-z0-9_-]{2,}/g) || [])
    so.has(a) || n.add(a);
  const o = new Set(Array.from(t, (a) => String(a)));
  for (const a of Jn)
    if (o.has(a.id))
      for (const s of a.terms) n.add(s);
  return Array.from(n);
}
function lo(e) {
  return {
    component: ee(e).toLowerCase(),
    title: se(e).toLowerCase(),
    description: V(e.description).toLowerCase(),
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
    const i = be(a)[0] || "", r = be(s)[0] || "";
    return X(i, r) || Number(we(s)) - Number(we(a)) || X(Le(a), Le(s)) || X(se(a), se(s)) || X(V(a.description), V(s.description)) || X((a.keywords || []).map(String).sort(X).join("\0"), (s.keywords || []).map(String).sort(X).join("\0")) || Ee(s.total_downloads) - Ee(a.total_downloads) || X(V(a.type), V(s.type)) || X(V(a.latest_version), V(s.latest_version)) || X(V(a.id), V(s.id));
  });
  for (const a of o) {
    if (!vt(a) || nn(a)) continue;
    const s = be(a), i = s[0];
    !i || s.some((r) => t.has(r)) || n.has(i) || n.set(i, a);
  }
  return Array.from(n.values());
}
function ut(e, t, n = 5) {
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
function He(e, t) {
  return e.map((n) => ({ module: n, score: co(n, t) })).filter((n) => t.length === 0 || n.score > 0).sort((n, o) => o.score - n.score || Ee(o.module.total_downloads) - Ee(n.module.total_downloads) || X(se(n.module), se(o.module)) || X(ee(n.module), ee(o.module))).map((n) => n.module);
}
function Ee(e) {
  const t = Number(e);
  return Number.isFinite(t) ? t : 0;
}
function Ge(e, t, n) {
  const o = e.filter((d) => !we(d)), a = He(
    o.filter((d) => Le(d).toLowerCase() === ct),
    t
  ), s = [];
  a.length && s.push({ id: "official", title: "Recommended by KickSide", modules: a, private: !1 });
  const i = /* @__PURE__ */ new Map(), r = n.slice().sort((d, b) => X(V(d.name), V(b.name)) || X(V(d.display_name), V(b.display_name)));
  for (const d of r) {
    const b = V(d.name).toLowerCase();
    b && !i.has(b) && i.set(b, d);
  }
  for (const [d, b] of Array.from(i.entries()).sort(([h], [m]) => X(h, m))) {
    const h = He(
      e.filter((m) => we(m) && Le(m).toLowerCase() === d),
      t
    );
    h.length && s.push({
      id: `private:${d}`,
      title: `Private modules from ${V(b.display_name) || V(b.name)}`,
      modules: h,
      private: !0
    });
  }
  const l = He(
    o.filter((d) => Le(d).toLowerCase() !== ct),
    t
  );
  return l.length && s.push({ id: "community", title: "Other available modules", modules: l, private: !1 }), s;
}
const Lt = "kickside.hub:onboarding_profile", fo = 32, ho = 24, mo = 24, go = 4, vo = /^[a-z0-9][a-z0-9._-]*\/[a-z0-9][a-z0-9._-]*$/i, Bt = /^[a-z0-9][a-z0-9._-]*$/i, yo = /* @__PURE__ */ new Set(["offer", "included", "connection", "administrator"]);
function he(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function j(e, t) {
  return typeof e == "string" ? e.trim().slice(0, t) : "";
}
function fe(e, t) {
  const n = e.trim().toLowerCase(), o = t.trim().toLowerCase();
  return n < o ? -1 : n > o ? 1 : 0;
}
function wo(e) {
  const t = he(e);
  return { ...he(t.data), ...t };
}
function ko(e) {
  if (typeof e == "boolean") return e;
  if (typeof e == "number") return Number.isFinite(e) ? e : null;
  if (Array.isArray(e)) return e;
  if (e && typeof e == "object") return he(e);
  const t = j(e, 500);
  return t || null;
}
function $o(e) {
  if (!Array.isArray(e)) return [];
  const t = [], n = /* @__PURE__ */ new Set();
  for (const o of e.slice(0, mo)) {
    const a = he(o), s = j(a.name, 200), i = ko(a.value);
    !s || i === null || n.has(s) || (n.add(s), t.push({ name: s, value: i }));
  }
  return t;
}
function Co(e) {
  const t = typeof e == "string" ? { component: e } : he(e), n = j(t.component, 200);
  if (!vo.test(n)) return null;
  const o = j(t.title, 100), a = j(t.description, 200), s = j(t.needs_model, 40), i = $o(t.parameters);
  return {
    component: n,
    ...o ? { title: o } : {},
    ...a ? { description: a } : {},
    ...i.length ? { parameters: i } : {},
    ...Bt.test(s) ? { needsModel: s } : {}
  };
}
function et(e, t) {
  if (!Array.isArray(e)) return [];
  const n = [];
  for (const o of e.slice(0, ho)) {
    const a = Co(o), s = a?.component.toLowerCase();
    !a || !s || t.has(s) || (t.add(s), n.push(a));
  }
  return n;
}
function It(e) {
  return e.map(({ needsModel: t, ...n }) => n);
}
function Ao(e, t) {
  if (!Array.isArray(e)) return [];
  const n = [], o = /* @__PURE__ */ new Set();
  for (const a of e.slice(0, go)) {
    const s = he(a), i = j(s.id, 80), r = j(s.title, 100);
    if (!Bt.test(i) || !r || o.has(i)) continue;
    const l = It(et(s.options, t));
    l.length < 2 || (o.add(i), n.push({ id: i, title: r, description: j(s.description, 200), options: l }));
  }
  return n;
}
function To(e) {
  if (j(e.within, 80)) return "within";
  const t = j(e.placement, 40);
  return yo.has(t) ? t : "offer";
}
function bt(e) {
  return [...e.packages, ...e.addons, ...e.chooseOne.flatMap((n) => n.options)].map((n) => `${n.component}\0${n.title || ""}\0${JSON.stringify(n.parameters || [])}`).join("");
}
function So(e) {
  if (!Array.isArray(e)) return [];
  const t = [];
  for (const o of e) {
    const a = wo(o), s = he(a.meta);
    if (s.type !== Lt || s.private === !0 || a.enabled === !1) continue;
    const i = j(a.profile, 80) || j(a.key, 80) || j(a.id, 160), r = j(a.title, 100);
    if (!i || !r) continue;
    const l = To(a), d = /* @__PURE__ */ new Set(), b = It(et(a.packages, d)), h = l === "offer", m = j(a.within, 80);
    t.push({
      id: i,
      title: r,
      description: j(a.description, 280),
      icon: j(a.icon, 100) || "tabler:packages",
      order: Number.isFinite(Number(a.order)) ? Number(a.order) : 500,
      placement: l,
      ...m ? { within: m } : {},
      group: j(a.group, 80) || r,
      needsAccount: a.needs_account === !0,
      selected: h && a.selected === !0,
      publicOnly: a.public_only === !0,
      packages: b,
      addons: h ? et(a.addons, d) : [],
      chooseOne: h ? Ao(a.choose_one, d) : []
    });
  }
  t.sort((o, a) => fe(o.id, a.id) || o.order - a.order || fe(o.title, a.title) || fe(o.description, a.description) || fe(o.placement, a.placement) || Number(a.selected) - Number(o.selected) || fe(bt(o), bt(a)));
  const n = /* @__PURE__ */ new Map();
  for (const o of t) {
    const a = o.id.toLowerCase();
    n.has(a) || n.set(a, o);
  }
  return Array.from(n.values()).sort((o, a) => o.order - a.order || fe(o.title, a.title) || fe(o.id, a.id)).slice(0, fo);
}
function pt(e) {
  return [...e.packages, ...e.addons, ...e.chooseOne.flatMap((t) => t.options)];
}
function xo({ hub: e, prompt: t, browseQuery: n }) {
  const o = O(!0), a = O(""), s = O(""), i = O(!1), r = O(""), l = O(!1), d = O([]), b = O([]), h = O(/* @__PURE__ */ new Set()), m = O([]), g = O([]), y = O([]), S = O(0);
  let Z = Promise.resolve();
  const oe = C(() => dt(t.value, /* @__PURE__ */ new Set())), re = C(() => dt(n.value, /* @__PURE__ */ new Set())), le = C(() => Yn(d.value)), P = C(() => {
    const v = /* @__PURE__ */ new Map();
    for (const $ of d.value)
      if ($.placement !== "administrator")
        for (const T of pt($)) {
          const L = T.component.toLowerCase();
          v.set(L, v.get(L) || !1 || $.publicOnly);
        }
    return v;
  }), E = C(() => bo(b.value, h.value).filter((v) => !le.value.has(W(v)))), F = C(() => new Set(E.value.map(W))), D = C(() => new Set(b.value.filter((v) => v.visibility === "public" && !we(v) && vt(v) && (!v.status || v.status === "published") && !!v.latest_version).map(W))), A = C(() => b.value.filter((v) => {
    const $ = W(v);
    return le.value.has($) ? !1 : P.value.has($) ? !P.value.get($) || D.value.has($) : F.value.has($);
  })), x = C(() => new Set(A.value.map(W))), M = C(() => Ge(E.value, [], y.value)), K = C(() => Ge(E.value, oe.value, y.value)), _ = C(() => Ge(E.value, re.value, y.value)), q = C(() => _.value.reduce((v, $) => v + $.modules.length, 0)), G = C(() => ro(
    m.value,
    g.value,
    b.value
  )), me = C(() => ({ known: l.value, keys: h.value }));
  function ce(v, $) {
    const T = v?.response?.data;
    return typeof T?.error == "string" && T.error ? T.error : v instanceof Error && v.message ? v.message : $;
  }
  function W(v) {
    return ee(v).toLowerCase();
  }
  function ie(v) {
    const $ = v.toLowerCase();
    return A.value.find((T) => W(T) === $) || null;
  }
  function de(v) {
    const $ = v.toLowerCase();
    for (const T of d.value) {
      const L = pt(T).find((Q) => Q.component.toLowerCase() === $);
      if (L?.title) return L.title;
    }
    return "";
  }
  function pe(v) {
    const $ = de(v);
    if ($) return $;
    const T = ie(v);
    return T ? se(T) : v.split("/").pop() || v;
  }
  function $e(v) {
    const $ = v.toLowerCase();
    return l.value && h.value.has($) ? "available" : i.value ? x.value.has($) ? "available" : "unavailable" : "checking";
  }
  function ge(v) {
    const $ = new Map(b.value.map((T) => [W(T), T]));
    for (const T of v) {
      const L = W(T);
      L && !$.has(L) && $.set(L, T);
    }
    b.value = Array.from($.values());
  }
  async function Ce() {
    const v = await e.listDependencies({ includeEntries: !1, includeMigrations: !1 });
    m.value = v.dependencies || [], g.value = v.modules || [], h.value = uo(
      v.dependencies || [],
      v.modules || []
    ), l.value = !0;
  }
  async function Ae() {
    try {
      const { data: v } = await Xe.get("/api/v1/keeper/registry/entries", {
        params: { kind: "registry.entry", "meta.type": Lt, limit: 100 }
      }), $ = Array.isArray(v?.entries) ? v.entries : [], T = await Promise.all($.map(async (L) => {
        const Q = L && typeof L == "object" && typeof L.id == "string" ? L.id : "";
        if (!Q) return null;
        try {
          const { data: Se } = await Xe.get("/api/v1/keeper/registry/entry", { params: { id: Q } });
          return Se?.entry || null;
        } catch {
          return null;
        }
      }));
      d.value = So(T.filter(Boolean)), a.value = d.value.length ? "" : "No setup offers are declared. You can still browse the catalog.";
    } catch (v) {
      d.value = [], a.value = ce(v, "Setup offers could not be loaded. You can still browse the catalog.");
    }
  }
  async function Ke(v) {
    y.value = v.authenticated && v.expired !== !0 ? v.orgs || [] : [];
    const $ = await Promise.all(y.value.map((T) => String(T.name || "").trim()).filter(Boolean).map((T) => e.fetchAllByKeyword(T).catch(() => [])));
    for (const T of $) ge(T);
  }
  async function Ve() {
    const v = new Set(b.value.map(W)), $ = [];
    for (const [L, Q] of P.value)
      (Q ? !D.value.has(L) : !v.has(L)) && $.push([L, Q]);
    const T = await Promise.all($.map(([L, Q]) => {
      const Se = L.split("/").pop() || L;
      return e.browseModules({ query: Se, pageSize: 100, ...Q ? { visibility: "public" } : {} }).then((De) => (De.items || []).filter((qe) => W(qe) === L)).catch(() => []);
    }));
    for (const L of T) ge(L);
  }
  async function Te(v, $) {
    ge(await v), await Ke(await $), await Ve();
  }
  async function te() {
    o.value = !0, i.value = !1, r.value = "", b.value = [];
    const v = e.fetchAllByKeyword(["kickside", "kickside-plugin"]), $ = e.authStatus().catch(() => ({ success: !0, authenticated: !1 })), T = Ce().catch((Q) => {
      r.value = ce(Q, "Installed modules could not be read.");
    }), L = Ae().finally(() => {
      o.value = !1;
    });
    Z = Promise.all([L, T]).then(() => Te(v, $)).catch((Q) => {
      r.value = ce(Q, "The Hub catalog could not be read.");
    }).finally(() => {
      i.value = !0;
    }), await L;
  }
  function Fe() {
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
    installedState: me,
    installedDependencies: m,
    installedModules: g,
    organizations: y,
    installedCount: S,
    tokens: oe,
    browseTokens: re,
    available: E,
    selectableCandidates: A,
    catalogGroups: M,
    matchingGroups: K,
    browseGroups: _,
    browseResultCount: q,
    workspaceComponents: G,
    apiMessage: ce,
    candidateKey: W,
    candidateById: ie,
    queuedLabel: pe,
    availability: $e,
    mergeCandidates: ge,
    loadInstalled: Ce,
    load: te,
    whenCatalogReady: Fe
  };
}
function Lo({ hub: e, emit: t, prompt: n, tokens: o, catalogGroups: a, matchingGroups: s, workspaceComponents: i, mergeCandidates: r, addQueued: l, apiMessage: d, error: b }) {
  const h = O(!1), m = O(null);
  let g = null;
  async function y() {
    if (h.value) return;
    const P = o.value.slice(0, 6);
    if (P.length) {
      h.value = !0, b.value = "";
      try {
        const E = await Promise.all(P.map((A) => e.browseModules({ query: A, pageSize: 100 }).then((x) => x.items || []).catch(() => [])));
        for (const A of E) r(A);
        const F = a.value.flatMap((A) => A.modules), D = await oe(F);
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
  function S() {
    return n.value.trim();
  }
  function Z(P, E) {
    if (Array.isArray(P)) return { status: "success", ids: ut(P, E) };
    if (!P || typeof P != "object") return { status: "error", ids: [], message: "The recommendation service returned an invalid response." };
    const F = P;
    if (F.success === !0) return { status: "success", ids: ut(F.component_ids, E) };
    const D = typeof F.error == "string" && F.error.trim() ? F.error.trim() : "AI recommendations are unavailable.";
    return { status: F.code === "MODEL_UNAVAILABLE" ? "unavailable" : "error", ids: [], message: D };
  }
  async function oe(P) {
    const E = io(P), F = E.map((A) => A.component);
    if (!F.length) return { status: "error", ids: [], message: "No installable catalog packages are available." };
    g && g.abort();
    const D = new AbortController();
    return g = D, new Promise((A) => {
      let x = !1, M = !1;
      const K = (q) => {
        x || (x = !0, clearTimeout(_), g === D && (g = null), A(Z(q, F)));
      }, _ = setTimeout(() => {
        D.abort(), K({ success: !1, code: "TIMEOUT", error: "AI recommendations timed out." });
      }, 8e3);
      t("instrumentRecommendations", {
        need: S(),
        candidate_ids: [...F],
        candidates: E,
        workspace_context: { configured_components: i.value },
        signal: D.signal,
        accept: () => {
          x || (M = !0);
        },
        respond: K
      }), M || K({ success: !1, code: "MODEL_UNAVAILABLE", error: "No configured AI model is available for this onboarding session." });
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
    g?.abort(), g = null;
  }
  return { searching: h, recommendationNotice: m, recommend: y, matchCatalog: re, abort: le };
}
const Bo = 8e3;
function Io(e) {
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
    const h = (g) => {
      d || n !== l || (d = !0, clearTimeout(m), o(r, g));
    }, m = setTimeout(() => {
      l.abort(), h({});
    }, Bo);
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
var _o = `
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
`, Oo = {
  root: {
    position: "relative"
  }
}, Po = {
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
}, Mo = Re.extend({
  name: "toggleswitch",
  style: _o,
  classes: Po,
  inlineStyles: Oo
}), No = {
  name: "BaseToggleSwitch",
  extends: on,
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
  style: Mo,
  provide: function() {
    return {
      $pcToggleSwitch: this,
      $parentInstance: this
    };
  }
}, _t = {
  name: "ToggleSwitch",
  extends: No,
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
}, Eo = ["data-p-checked", "data-p-disabled", "data-p"], Ro = ["id", "checked", "tabindex", "disabled", "readonly", "aria-checked", "aria-labelledby", "aria-label", "aria-invalid"], zo = ["data-p"], Ko = ["data-p"];
function Vo(e, t, n, o, a, s) {
  return u(), p("div", U({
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
  }, s.getPTOptions("input")), null, 16, Ro), c("div", U({
    class: e.cx("slider")
  }, s.getPTOptions("slider"), {
    "data-p": s.dataP
  }), [c("div", U({
    class: e.cx("handle")
  }, s.getPTOptions("handle"), {
    "data-p": s.dataP
  }), [Be(e.$slots, "handle", {
    checked: s.checked
  })], 16, Ko)], 16, zo)], 16, Eo);
}
_t.render = Vo;
const Fo = ["aria-pressed", "aria-controls", "disabled"], Do = { class: "obm-offer-icon" }, qo = { class: "obm-offer-copy" }, jo = { class: "obm-offer-title" }, Uo = { class: "obm-offer-promise" }, Wo = {
  key: 0,
  class: "obm-offer-hint"
}, Ho = { class: "obm-offer-state" }, Go = ["id"], Qo = ["aria-label"], Xo = { class: "obm-addon-copy" }, Yo = { class: "obm-addon-title" }, Zo = {
  key: 0,
  class: "obm-addon-desc"
}, Jo = ["for"], ea = { class: "obm-addon-title" }, ta = {
  key: 0,
  class: "obm-addon-desc"
}, na = ["id"], oa = { class: "obm-choice-title" }, aa = {
  key: 0,
  class: "obm-choice-desc"
}, sa = { class: "obm-choice-options" }, ia = ["name", "value", "checked", "disabled", "onChange"], ra = { key: 0 }, la = { class: "obm-choice-option is-later" }, ca = ["name", "checked", "disabled", "onChange"], da = /* @__PURE__ */ ke({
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
    const n = e, o = t, a = C(() => Gn(n.profile, n.selection, n.installed)), s = C(() => n.selection.offers.includes(n.profile.id)), i = C(() => n.profile.addons.length > 0 || n.profile.chooseOne.length > 0), r = C(() => ({ selected: "Selected", installed: "Installed", add: "Add" })[a.value]), l = C(() => ({
      selected: "tabler:circle-check-filled",
      installed: "tabler:circle-check",
      add: "tabler:circle-plus"
    })[a.value]), d = C(() => [
      ...n.profile.addons.map((m) => m.title || m.component),
      ...n.profile.chooseOne.map((m) => m.title)
    ].join(" · ")), b = C(() => `obm-offer-${n.profile.id}`);
    function h(m) {
      const g = Tt(m, n.capabilities);
      return g.available ? "" : g.checking ? `Checking for a ${g.capability} model` : `Needs a ${g.capability} model`;
    }
    return (m, g) => (u(), p("li", {
      class: ae(["obm-offer", [`is-${a.value}`, { "is-open": s.value }]])
    }, [
      c("button", {
        type: "button",
        class: "obm-offer-head",
        "aria-pressed": s.value,
        "aria-controls": i.value && s.value ? b.value : void 0,
        disabled: e.disabled,
        onClick: g[0] || (g[0] = (y) => o("toggle"))
      }, [
        c("span", Do, [
          B(f(N), {
            icon: e.profile.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ]),
        c("span", qo, [
          c("span", jo, k(e.profile.title), 1),
          c("span", Uo, k(e.profile.description), 1),
          i.value && !s.value ? (u(), p("span", Wo, "Optional: " + k(d.value), 1)) : I("", !0)
        ]),
        c("span", Ho, [
          B(f(N), {
            icon: l.value,
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          ne(" " + k(r.value), 1)
        ])
      ], 8, Fo),
      i.value && s.value ? (u(), p("div", {
        key: 0,
        id: b.value,
        class: "obm-offer-body"
      }, [
        e.profile.addons.length ? (u(), p("ul", {
          key: 0,
          class: "obm-addons",
          "aria-label": `${e.profile.title} add-ons`
        }, [
          (u(!0), p(Y, null, J(e.profile.addons, (y) => (u(), p("li", {
            key: y.component,
            class: "obm-addon"
          }, [
            f(ze)(e.installed, y.component) ? (u(), p(Y, { key: 0 }, [
              c("span", Xo, [
                c("span", Yo, k(y.title || y.component), 1),
                y.description ? (u(), p("span", Zo, k(y.description), 1)) : I("", !0)
              ]),
              g[1] || (g[1] = c("span", { class: "obm-tag is-installed kx-tag-sm" }, "Installed", -1))
            ], 64)) : (u(), p(Y, { key: 1 }, [
              c("label", {
                class: "obm-addon-copy",
                for: `${b.value}-${y.component}`
              }, [
                c("span", ea, k(y.title || y.component), 1),
                y.description ? (u(), p("span", ta, k(y.description), 1)) : I("", !0),
                h(y) ? (u(), p("span", {
                  key: 1,
                  id: `${b.value}-${y.component}-gate`,
                  class: "obm-tag is-gated kx-tag-sm"
                }, [
                  B(f(N), {
                    icon: "tabler:eye-off",
                    "aria-hidden": "true"
                  }),
                  ne(" " + k(h(y)), 1)
                ], 8, na)) : I("", !0)
              ], 8, Jo),
              B(f(_t), {
                "input-id": `${b.value}-${y.component}`,
                "model-value": f(St)(e.selection, e.profile.id, y.component) && !h(y),
                disabled: e.disabled || !!h(y),
                "aria-describedby": h(y) ? `${b.value}-${y.component}-gate` : void 0,
                "onUpdate:modelValue": (S) => o("addon", y.component)
              }, null, 8, ["input-id", "model-value", "disabled", "aria-describedby", "onUpdate:modelValue"])
            ], 64))
          ]))), 128))
        ], 8, Qo)) : I("", !0),
        (u(!0), p(Y, null, J(e.profile.chooseOne, (y) => (u(), p("fieldset", {
          key: y.id,
          class: "obm-choice"
        }, [
          c("legend", null, [
            c("span", oa, k(y.title), 1),
            y.description ? (u(), p("span", aa, k(y.description), 1)) : I("", !0)
          ]),
          c("div", sa, [
            (u(!0), p(Y, null, J(y.options, (S) => (u(), p("label", {
              key: S.component,
              class: "obm-choice-option"
            }, [
              c("input", {
                type: "radio",
                name: `${b.value}-${y.id}`,
                value: S.component.toLowerCase(),
                checked: f(Je)(e.selection, e.profile.id, y.id) === S.component.toLowerCase(),
                disabled: e.disabled,
                onChange: (Z) => o("choose", y.id, S.component)
              }, null, 40, ia),
              c("span", null, [
                ne(k(S.title || S.component) + " ", 1),
                S.description ? (u(), p("small", ra, k(S.description), 1)) : I("", !0)
              ])
            ]))), 128)),
            c("label", la, [
              c("input", {
                type: "radio",
                name: `${b.value}-${y.id}`,
                value: "",
                checked: !f(Je)(e.selection, e.profile.id, y.id),
                disabled: e.disabled,
                onChange: (S) => o("choose", y.id, null)
              }, null, 40, ca),
              g[2] || (g[2] = c("span", null, "Choose later", -1))
            ])
          ])
        ]))), 128))
      ], 8, Go)) : I("", !0)
    ], 2));
  }
}), ua = { class: "obm-connections" }, ba = { class: "obm-panel-intro" }, pa = ["aria-labelledby"], fa = ["id"], ha = { class: "obm-apps" }, ma = { class: "obm-app-copy" }, ga = { class: "obm-app-title" }, va = {
  key: 0,
  class: "obm-app-desc"
}, ya = {
  key: 0,
  class: "obm-tag is-installed kx-tag-sm"
}, wa = {
  key: 0,
  class: "obm-tag is-account kx-tag-sm"
}, ka = ["aria-pressed", "aria-label", "disabled", "onClick"], $a = /* @__PURE__ */ ke({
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
    return (i, r) => (u(), p("div", ua, [
      c("p", ba, [
        B(f(N), {
          icon: "tabler:plug",
          "aria-hidden": "true"
        }),
        r[0] || (r[0] = c("span", null, "Each app needs its own account. You connect it after you are in, from System → Modules. Pick any you want installed now.", -1))
      ]),
      (u(!0), p(Y, null, J(a.value, (l, d) => (u(), p("section", {
        key: l.title,
        class: "obm-connection-group",
        "aria-labelledby": `obm-group-${d}`
      }, [
        c("h3", {
          id: `obm-group-${d}`
        }, [
          B(f(N), {
            icon: l.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          ne(" " + k(l.title), 1)
        ], 8, fa),
        c("ul", ha, [
          (u(!0), p(Y, null, J(l.apps, (b) => (u(), p("li", {
            key: b.component,
            class: "obm-app"
          }, [
            c("span", ma, [
              c("span", ga, k(b.title || b.component), 1),
              b.description ? (u(), p("span", va, k(b.description), 1)) : I("", !0)
            ]),
            f(ze)(e.installed, b.component) ? (u(), p("span", ya, "Installed")) : (u(), p(Y, { key: 1 }, [
              l.needsAccount ? (u(), p("span", wa, "Needs an account")) : I("", !0),
              c("button", {
                type: "button",
                class: ae(["obm-app-add kx-btn sm", s(b.component) ? "kx-btn-soft" : "kx-btn-ghost"]),
                "aria-pressed": s(b.component),
                "aria-label": `${s(b.component) ? "Remove" : "Add"} ${b.title || b.component}`,
                disabled: e.disabled,
                onClick: (h) => o("toggle", b.component)
              }, [
                B(f(N), {
                  icon: s(b.component) ? "tabler:check" : "tabler:plus",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                ne(" " + k(s(b.component) ? "Added" : "Add"), 1)
              ], 10, ka)
            ], 64))
          ]))), 128))
        ])
      ], 8, pa))), 128))
    ]));
  }
}), Ca = { class: "obm-browse" }, Aa = ["aria-busy"], Ta = { class: "obm-search" }, Sa = ["disabled"], xa = ["disabled"], La = { class: "obm-browse-search" }, Ba = { class: "obm-browse-count" }, Ia = {
  key: 0,
  class: "obm-empty"
}, _a = {
  key: 1,
  class: "obm-groups"
}, Oa = { class: "obm-group-head" }, Pa = { class: "obm-package-list" }, Ma = { class: "obm-package-icon" }, Na = { class: "obm-package-body" }, Ea = { class: "obm-package-title" }, Ra = {
  key: 0,
  class: "obm-private"
}, za = ["aria-pressed", "aria-label", "disabled", "onClick"], Ka = {
  key: 2,
  class: "obm-empty"
}, Va = { key: 0 }, Fa = /* @__PURE__ */ ke({
  __name: "OnboardBrowse",
  props: /* @__PURE__ */ rt({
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
  emits: /* @__PURE__ */ rt(["recommend", "matchCatalog", "toggle"], ["update:prompt", "update:query"]),
  setup(e, { emit: t }) {
    const n = st(e, "prompt"), o = st(e, "query"), a = t;
    return (s, i) => (u(), p("div", Ca, [
      c("div", {
        class: "obm-prompt",
        "aria-busy": e.searching
      }, [
        i[6] || (i[6] = c("label", { for: "obm-need" }, "Recommend packages", -1)),
        c("div", Ta, [
          B(f(N), {
            icon: "tabler:sparkles",
            "aria-hidden": "true"
          }),
          ue(c("input", {
            id: "obm-need",
            "onUpdate:modelValue": i[0] || (i[0] = (r) => n.value = r),
            placeholder: "Describe what this workspace should do",
            onKeydown: i[1] || (i[1] = Ft(Dt((r) => a("recommend"), ["prevent"]), ["enter"]))
          }, null, 544), [
            [it, n.value]
          ]),
          c("button", {
            type: "button",
            class: "kx-btn kx-btn-primary sm",
            disabled: e.searching || !e.canRecommend || e.disabled,
            onClick: i[2] || (i[2] = (r) => a("recommend"))
          }, [
            B(f(N), {
              icon: e.searching ? "tabler:loader-2" : "tabler:sparkles",
              class: ae({ spin: e.searching }),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"]),
            ne(" " + k(e.searching ? "Finding packages…" : "Recommend"), 1)
          ], 8, Sa)
        ]),
        i[7] || (i[7] = c("span", null, "AI picks only from installable packages and adds them to your setup.", -1)),
        e.notice ? (u(), p("div", {
          key: 0,
          class: ae(["obm-recommendation-result", `is-${e.notice.tone}`]),
          role: "status"
        }, [
          c("span", null, k(e.notice.message), 1),
          e.notice.tone === "warning" ? (u(), p("button", {
            key: 0,
            type: "button",
            disabled: e.disabled,
            onClick: i[3] || (i[3] = (r) => a("matchCatalog"))
          }, "Match catalog instead", 8, xa)) : I("", !0)
        ], 2)) : I("", !0)
      ], 8, Aa),
      c("div", La, [
        B(f(N), {
          icon: "tabler:search",
          "aria-hidden": "true"
        }),
        ue(c("input", {
          "onUpdate:modelValue": i[4] || (i[4] = (r) => o.value = r),
          type: "search",
          placeholder: "Search packages",
          "aria-label": "Search available packages"
        }, null, 512), [
          [it, o.value]
        ]),
        c("span", Ba, k(e.ready ? `${e.resultCount} available` : "Loading"), 1),
        o.value ? (u(), p("button", {
          key: 0,
          type: "button",
          "aria-label": "Clear package search",
          onClick: i[5] || (i[5] = (r) => o.value = "")
        }, [
          B(f(N), {
            icon: "tabler:x",
            "aria-hidden": "true"
          })
        ])) : I("", !0)
      ]),
      e.ready ? e.groups.length ? (u(), p("div", _a, [
        (u(!0), p(Y, null, J(e.groups, (r) => (u(), p("section", {
          key: r.id,
          class: "obm-group"
        }, [
          c("div", Oa, [
            B(f(N), {
              icon: r.private ? "tabler:lock" : r.id === "official" ? "tabler:rosette-discount-check" : "tabler:packages",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            c("h3", null, k(r.title), 1),
            c("span", null, k(r.modules.length), 1)
          ]),
          c("ul", Pa, [
            (u(!0), p(Y, null, J(r.modules, (l) => (u(), p("li", {
              key: f(ee)(l),
              class: "obm-package-row",
              style: ht({ "--module-accent": f(an)(l) })
            }, [
              c("div", Ma, [
                B(f(N), {
                  icon: f(sn)(l),
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              c("div", Na, [
                c("div", Ea, [
                  c("strong", null, k(f(se)(l)), 1),
                  f(we)(l) ? (u(), p("span", Ra, "private")) : I("", !0)
                ]),
                c("code", null, k(f(ee)(l)), 1),
                c("p", null, k(l.description || "No description provided."), 1)
              ]),
              c("button", {
                type: "button",
                class: ae(["kx-btn sm", e.isPicked(l) ? "kx-btn-soft" : "kx-btn-ghost"]),
                "aria-pressed": e.isPicked(l),
                "aria-label": `${e.isPicked(l) ? "Remove" : "Add"} ${f(se)(l)}`,
                disabled: e.disabled,
                onClick: (d) => a("toggle", l)
              }, [
                B(f(N), {
                  icon: e.isPicked(l) ? "tabler:check" : "tabler:plus",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                ne(" " + k(e.isPicked(l) ? "Added" : "Add"), 1)
              ], 10, za)
            ], 4))), 128))
          ])
        ]))), 128))
      ])) : (u(), p("div", Ka, [
        B(f(N), {
          icon: "tabler:package-off",
          "aria-hidden": "true"
        }),
        c("strong", null, k(o.value ? "No packages match this search" : "Everything available is already installed"), 1),
        o.value ? (u(), p("span", Va, "Try another name or clear the search.")) : I("", !0)
      ])) : (u(), p("div", Ia, [
        B(f(N), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        i[8] || (i[8] = c("span", null, "Loading the Hub catalog", -1))
      ]))
    ]));
  }
}), Da = { class: "obm-review-head" }, qa = {
  class: "obm-review-summary",
  "aria-live": "polite"
}, ja = ["aria-expanded", "aria-label"], Ua = ["aria-valuenow"], Wa = {
  id: "obm-review-details",
  class: "obm-review-details"
}, Ha = {
  key: 0,
  class: "obm-review-block",
  "aria-label": "Already included"
}, Ga = { class: "obm-review-included" }, Qa = {
  key: 1,
  class: "obm-review-block",
  "aria-label": "Install progress"
}, Xa = { class: "obm-review-list" }, Ya = { class: "obm-review-name" }, Za = {
  key: 0,
  class: "obm-review-error"
}, Ja = {
  key: 2,
  class: "obm-review-block",
  "aria-label": "Packages that will install"
}, es = {
  key: 0,
  class: "obm-review-list"
}, ts = { class: "obm-review-name" }, ns = {
  key: 1,
  class: "obm-review-empty"
}, os = {
  key: 3,
  class: "obm-review-block is-missing",
  "aria-label": "Not available"
}, as = { class: "obm-review-list" }, ss = { class: "obm-review-name" }, is = {
  key: 4,
  class: "obm-review-note"
}, rs = {
  key: 5,
  class: "obm-review-note is-warn",
  role: "status"
}, ls = ["disabled"], cs = {
  key: 1,
  class: "obm-review-foot"
}, ds = /* @__PURE__ */ ke({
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
    return (h, m) => (u(), p("aside", {
      class: ae(["obm-review", { "is-expanded": a.value }]),
      "aria-labelledby": "obm-review-title"
    }, [
      c("div", Da, [
        m[2] || (m[2] = c("h2", { id: "obm-review-title" }, "Your setup", -1)),
        c("span", qa, k(l.value), 1),
        c("button", {
          type: "button",
          class: "obm-review-toggle kx-iconbtn sm",
          "aria-expanded": a.value,
          "aria-controls": "obm-review-details",
          "aria-label": a.value ? "Hide setup details" : "Show setup details",
          onClick: m[0] || (m[0] = (g) => a.value = !a.value)
        }, [
          B(f(N), {
            icon: a.value ? "tabler:chevron-down" : "tabler:chevron-up",
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ], 8, ja)
      ]),
      e.running || e.total ? (u(), p("div", {
        key: 0,
        class: "obm-review-progress",
        role: "progressbar",
        "aria-label": "Package installation progress",
        "aria-valuemin": "0",
        "aria-valuemax": "100",
        "aria-valuenow": r.value
      }, [
        c("span", {
          style: ht({ width: `${r.value}%` })
        }, null, 4)
      ], 8, Ua)) : I("", !0),
      c("div", Wa, [
        e.included.length ? (u(), p("section", Ha, [
          m[3] || (m[3] = c("h3", null, "Already included", -1)),
          c("p", Ga, k(e.included.join(", ")), 1)
        ])) : I("", !0),
        e.ledger.length ? (u(), p("section", Qa, [
          c("h3", null, k(e.running ? "Installing" : "Install results"), 1),
          c("ul", Xa, [
            (u(!0), p(Y, null, J(e.ledger, (g) => (u(), p("li", {
              key: g.component,
              class: ae(`is-${g.status}`)
            }, [
              B(f(N), {
                icon: d[g.status],
                class: ae({ spin: g.status === "installing" }),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              c("span", Ya, [
                ne(k(g.label) + " ", 1),
                g.message ? (u(), p("small", Za, k(g.message), 1)) : I("", !0)
              ]),
              c("em", null, k(b[g.status]), 1)
            ], 2))), 128))
          ])
        ])) : (u(), p("section", Ja, [
          m[4] || (m[4] = c("h3", null, "Will install", -1)),
          s.value.length ? (u(), p("ul", es, [
            (u(!0), p(Y, null, J(s.value, (g) => (u(), p("li", {
              key: g.component
            }, [
              B(f(N), {
                icon: "tabler:package",
                "aria-hidden": "true"
              }),
              c("span", ts, k(g.label), 1)
            ]))), 128))
          ])) : (u(), p("p", ns, "Pick an offer, an app or a package."))
        ])),
        i.value.length ? (u(), p("section", os, [
          m[5] || (m[5] = c("h3", null, "Not found in the Hub catalog", -1)),
          c("ul", as, [
            (u(!0), p(Y, null, J(i.value, (g) => (u(), p("li", {
              key: g.component
            }, [
              B(f(N), {
                icon: "tabler:alert-triangle",
                "aria-hidden": "true"
              }),
              c("span", ss, [
                ne(k(g.label), 1),
                c("small", null, k(g.component) + " will not install", 1)
              ])
            ]))), 128))
          ])
        ])) : I("", !0),
        e.checking ? (u(), p("p", is, [
          B(f(N), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          m[6] || (m[6] = ne(" Checking the Hub catalog ", -1))
        ])) : I("", !0),
        e.notice ? (u(), p("p", rs, k(e.notice), 1)) : I("", !0)
      ]),
      c("button", {
        type: "button",
        class: "obm-review-action kx-btn kx-btn-primary",
        disabled: e.action.disabled,
        onClick: m[1] || (m[1] = (g) => o("action"))
      }, [
        B(f(N), {
          icon: e.action.icon,
          class: ae({ spin: e.running }),
          "aria-hidden": "true"
        }, null, 8, ["icon", "class"]),
        ne(" " + k(e.action.label), 1)
      ], 8, ls),
      s.value.length && !e.total ? (u(), p("p", cs, "Nothing installs until you confirm.")) : I("", !0)
    ], 2));
  }
}), us = { class: "obm" }, bs = {
  key: 0,
  class: "obm-error",
  role: "alert"
}, ps = {
  key: 1,
  class: "obm-note"
}, fs = { class: "obm-layout" }, hs = { class: "obm-main" }, ms = {
  id: "obm-panel-offers",
  role: "tabpanel",
  "aria-label": "What you want to do",
  class: "obm-panel"
}, gs = {
  key: 0,
  class: "obm-offers",
  "aria-hidden": "true"
}, vs = {
  key: 1,
  class: "obm-offers",
  "aria-label": "Offers"
}, ys = {
  id: "obm-panel-connections",
  role: "tabpanel",
  "aria-label": "Connect apps",
  class: "obm-panel"
}, ws = {
  id: "obm-panel-browse",
  role: "tabpanel",
  "aria-label": "Browse everything",
  class: "obm-panel"
}, ks = { class: "obm-foot" }, $s = ["disabled"], Ls = /* @__PURE__ */ ke({
  __name: "OnboardRecommendations",
  setup(e) {
    const t = Vn(), n = rn(Xe), o = O(""), a = O(""), s = O("offers"), i = O(At()), r = xo({ hub: n, prompt: o, browseQuery: a }), {
      profilesLoading: l,
      profileError: d,
      error: b,
      catalogReady: h,
      catalogError: m,
      profiles: g,
      installed: y,
      installedState: S,
      installedCount: Z,
      tokens: oe,
      selectableCandidates: re,
      catalogGroups: le,
      matchingGroups: P,
      browseGroups: E,
      browseResultCount: F,
      workspaceComponents: D,
      apiMessage: A,
      candidateKey: x,
      candidateById: M,
      queuedLabel: K,
      availability: _,
      mergeCandidates: q,
      loadInstalled: G,
      load: me,
      whenCatalogReady: ce
    } = r, W = Io(t), ie = W.capabilities, de = C(() => g.value.filter((w) => w.placement === "offer")), pe = C(() => g.value.filter((w) => w.placement === "connection")), $e = C(() => g.value.filter((w) => w.placement === "included")), ge = C(() => pe.value.reduce((w, R) => w + R.packages.length, 0)), Ce = C(() => Qn(g.value, i.value, S.value, ie.value)), Ae = C(() => Ce.value.map((w) => ({
      component: w.component,
      label: w.title || K(w.component),
      availability: _(w.component)
    }))), Ke = C(() => new Map(Ce.value.map((w) => [w.component.toLowerCase(), w.parameters]))), Ve = Zn({
      hub: n,
      installed: y,
      installedCount: Z,
      error: b,
      selectableCandidates: () => re.value,
      candidateKey: x,
      candidateById: M,
      queuedLabel: K,
      profileParameters: (w) => Ke.value.get(w.toLowerCase()),
      loadInstalled: G,
      apiMessage: A
    }), { queue: Te, advancing: te, queueCompleted: Fe, queueTotal: v, queueLedger: $, resetRunProgress: T, startQueue: L } = Ve, Q = Lo({
      hub: n,
      emit: t,
      prompt: o,
      tokens: oe,
      catalogGroups: le,
      matchingGroups: P,
      workspaceComponents: D,
      mergeCandidates: q,
      addQueued: (w) => ve(Hn(i.value, w.map(Mt))),
      apiMessage: A,
      error: b
    }), { searching: Se, recommendationNotice: De, recommend: qe, matchCatalog: Ot } = Q, at = C(() => $.value.some((w) => w.status === "failed")), je = C(() => Te.value.length > 0), Pt = C(() => {
      if (te.value) return { label: "Installing…", icon: "tabler:loader-2", disabled: !0 };
      if (je.value && at.value) return { label: "Retry failed", icon: "tabler:refresh", disabled: !1 };
      if (je.value) {
        const w = Te.value.length;
        return { label: `Install ${w} package${w === 1 ? "" : "s"}`, icon: "tabler:download", disabled: !1 };
      }
      return { label: "Continue", icon: "tabler:arrow-right", disabled: l.value };
    });
    function Mt(w) {
      const R = M(w);
      return R ? ee(R).trim() : w;
    }
    function Ie() {
      te.value || (Te.value = Ae.value.filter((w) => w.availability !== "unavailable").map((w) => w.component));
    }
    function ve(w) {
      te.value || (i.value = w, T(), Ie());
    }
    qt(Ae, () => {
      !te.value && !v.value && Ie();
    });
    async function Nt() {
      te.value || (await ce(), at.value || Ie(), await L());
    }
    function Et() {
      const w = Xn(g.value, i.value);
      t("done", {
        status: Z.value === 0 && w.length === 0 ? "skipped" : "completed",
        installed_count: Z.value,
        ...w.length === 1 ? { profile: w[0] } : {},
        ...w.length ? { profiles: w } : {}
      });
    }
    function Rt() {
      je.value ? Nt() : Et();
    }
    function zt(w) {
      const R = x(w);
      return i.value.extras.some((z) => z.toLowerCase() === R);
    }
    async function Kt() {
      await me(), i.value = Fn(g.value), Ie(), W.request(de.value.flatMap((w) => w.addons.flatMap((R) => R.needsModel ? [R.needsModel] : [])));
    }
    return jt(Kt), Ut(() => {
      Q.abort(), W.abort();
    }), (w, R) => (u(), p("div", us, [
      f(b) ? (u(), p("div", bs, [
        B(f(N), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        c("span", null, k(f(b)), 1)
      ])) : I("", !0),
      f(d) ? (u(), p("div", ps, [
        B(f(N), {
          icon: "tabler:info-circle",
          "aria-hidden": "true"
        }),
        c("span", null, k(f(d)), 1)
      ])) : I("", !0),
      c("div", fs, [
        c("div", hs, [
          B(Kn, {
            value: s.value,
            label: "Ways to choose modules",
            items: [
              { value: "offers", label: "What you want to do", count: de.value.length, controls: "obm-panel-offers" },
              { value: "connections", label: "Connect apps", count: ge.value, controls: "obm-panel-connections" },
              { value: "browse", label: "Browse everything", controls: "obm-panel-browse" }
            ],
            "onUpdate:value": R[0] || (R[0] = (z) => s.value = z)
          }, null, 8, ["value", "items"]),
          ue(c("div", ms, [
            f(l) ? (u(), p("ul", gs, [
              (u(), p(Y, null, J(4, (z) => c("li", {
                key: z,
                class: "obm-offer is-skeleton km-skel"
              })), 64))
            ])) : (u(), p("ul", vs, [
              (u(!0), p(Y, null, J(de.value, (z) => (u(), ye(da, {
                key: z.id,
                profile: z,
                selection: i.value,
                installed: f(S),
                capabilities: f(ie),
                disabled: f(te),
                onToggle: (_e) => ve(f(Dn)(i.value, z.id)),
                onAddon: (_e) => ve(f(qn)(i.value, z.id, _e)),
                onChoose: (_e, Vt) => ve(f(jn)(i.value, z.id, _e, Vt))
              }, null, 8, ["profile", "selection", "installed", "capabilities", "disabled", "onToggle", "onAddon", "onChoose"]))), 128))
            ]))
          ], 512), [
            [Ue, s.value === "offers"]
          ]),
          ue(c("div", ys, [
            B($a, {
              profiles: pe.value,
              selection: i.value,
              installed: f(S),
              disabled: f(te),
              onToggle: R[1] || (R[1] = (z) => ve(f(Un)(i.value, z)))
            }, null, 8, ["profiles", "selection", "installed", "disabled"])
          ], 512), [
            [Ue, s.value === "connections"]
          ]),
          ue(c("div", ws, [
            B(Fa, {
              prompt: o.value,
              "onUpdate:prompt": R[2] || (R[2] = (z) => o.value = z),
              query: a.value,
              "onUpdate:query": R[3] || (R[3] = (z) => a.value = z),
              groups: f(E),
              "result-count": f(F),
              ready: f(h),
              searching: f(Se),
              "can-recommend": f(oe).length > 0,
              notice: f(De),
              disabled: f(te),
              "is-picked": zt,
              onRecommend: f(qe),
              onMatchCatalog: f(Ot),
              onToggle: R[4] || (R[4] = (z) => ve(f(Wn)(i.value, f(ee)(z))))
            }, null, 8, ["prompt", "query", "groups", "result-count", "ready", "searching", "can-recommend", "notice", "disabled", "onRecommend", "onMatchCatalog"])
          ], 512), [
            [Ue, s.value === "browse"]
          ]),
          c("div", ks, [
            c("button", {
              type: "button",
              class: "obm-back",
              disabled: f(te),
              onClick: R[5] || (R[5] = (z) => f(t)("back", void 0))
            }, "‹ Back", 8, $s)
          ])
        ]),
        B(ds, {
          included: $e.value.map((z) => z.title),
          rows: Ae.value,
          checking: !f(h),
          notice: f(m),
          running: f(te),
          ledger: f($),
          completed: f(Fe),
          total: f(v),
          action: Pt.value,
          onAction: Rt
        }, null, 8, ["included", "rows", "checking", "notice", "running", "ledger", "completed", "total", "action"])
      ])
    ]));
  }
});
export {
  Ls as default
};
//# sourceMappingURL=OnboardRecommendations-Bfn4MXR1.js.map
