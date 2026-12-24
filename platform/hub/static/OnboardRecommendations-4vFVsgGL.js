import { mergeProps as V, resolveDirective as Ot, withDirectives as ne, openBlock as l, createBlock as be, resolveDynamicComponent as at, withCtx as Ve, renderSlot as Oe, normalizeClass as H, createElementBlock as u, createElementVNode as c, createCommentVNode as A, defineComponent as $e, unref as f, createVNode as B, Fragment as _, renderList as D, createTextVNode as Y, toDisplayString as w, ref as O, computed as T, useModel as mt, withKeys as pn, withModifiers as fn, vModelText as vt, normalizeStyle as Mt, mergeModels as yt, watch as wt, onMounted as hn, onBeforeUnmount as gn, vShow as Je } from "vue";
import { Icon as M } from "@iconify/vue";
import { api as st } from "@wippy-fe/proxy";
import { B as qe, R as Nt, c as ut, f as bt, p as mn, d as vn, Q as Fe, z as De, s as Pt, o as et, T as yn, C as wn, K as Ke, j as kn, V as kt, A as $n } from "./wc-runtime-D9o8nEJ7.js";
import { g as oe, m as pe, b as J, w as Et, H as Cn, a as X, G as Tn, s as Sn, z as An, y as xn, _ as Bn, u as Ln, v as In } from "./InstallFailure.vue_vue_type_script_setup_true_lang-Bndac96o.js";
var On = {
  root: function(t) {
    var n = t.instance, o = t.props;
    return ["p-tab", {
      "p-tab-active": n.active,
      "p-disabled": o.disabled
    }];
  }
}, Mn = qe.extend({
  name: "tab",
  classes: On
}), Nn = {
  name: "BaseTab",
  extends: ut,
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
  style: Mn,
  provide: function() {
    return {
      $pcTab: this,
      $parentInstance: this
    };
  }
}, Rt = {
  name: "Tab",
  extends: Nn,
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
      return o ? Fe(o, "data-p-disabled") || Fe(o, "data-pc-section") === "activebar" ? this.findNextTab(o) : De(o, '[data-pc-name="tab"]') : null;
    },
    findPrevTab: function(t) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1, o = n ? t : t.previousElementSibling;
      return o ? Fe(o, "data-p-disabled") || Fe(o, "data-pc-section") === "activebar" ? this.findPrevTab(o) : De(o, '[data-pc-name="tab"]') : null;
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
      vn(n), this.scrollInView(n);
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
      return mn((t = this.$pcTabs) === null || t === void 0 ? void 0 : t.d_value, this.value);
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
      return V(this.asAttrs, this.a11yAttrs, this.ptmi("root", this.ptParams));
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
      return bt({
        active: this.active
      });
    }
  },
  directives: {
    ripple: Nt
  }
};
function Pn(e, t, n, o, s, a) {
  var d = Ot("ripple");
  return e.asChild ? Oe(e.$slots, "default", {
    key: 1,
    dataP: a.dataP,
    class: H(e.cx("root")),
    active: a.active,
    a11yAttrs: a.a11yAttrs,
    onClick: a.onClick
  }) : ne((l(), be(at(e.as), V({
    key: 0,
    class: e.cx("root"),
    "data-p": a.dataP,
    onClick: a.onClick
  }, a.attrs), {
    default: Ve(function() {
      return [Oe(e.$slots, "default")];
    }),
    _: 3
  }, 16, ["class", "data-p", "onClick"])), [[d]]);
}
Rt.render = Pn;
var _t = {
  name: "ChevronLeftIcon",
  extends: Pt
};
function En(e) {
  return Fn(e) || zn(e) || _n(e) || Rn();
}
function Rn() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function _n(e, t) {
  if (e) {
    if (typeof e == "string") return it(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? it(e, t) : void 0;
  }
}
function zn(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Fn(e) {
  if (Array.isArray(e)) return it(e);
}
function it(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
  return o;
}
function Kn(e, t, n, o, s, a) {
  return l(), u("svg", V({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), En(t[0] || (t[0] = [c("path", {
    d: "M9.61296 13C9.50997 13.0005 9.40792 12.9804 9.3128 12.9409C9.21767 12.9014 9.13139 12.8433 9.05902 12.7701L3.83313 7.54416C3.68634 7.39718 3.60388 7.19795 3.60388 6.99022C3.60388 6.78249 3.68634 6.58325 3.83313 6.43628L9.05902 1.21039C9.20762 1.07192 9.40416 0.996539 9.60724 1.00012C9.81032 1.00371 10.0041 1.08597 10.1477 1.22959C10.2913 1.37322 10.3736 1.56698 10.3772 1.77005C10.3808 1.97313 10.3054 2.16968 10.1669 2.31827L5.49496 6.99022L10.1669 11.6622C10.3137 11.8091 10.3962 12.0084 10.3962 12.2161C10.3962 12.4238 10.3137 12.6231 10.1669 12.7701C10.0945 12.8433 10.0083 12.9014 9.91313 12.9409C9.81801 12.9804 9.71596 13.0005 9.61296 13Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
_t.render = Kn;
var zt = {
  name: "ChevronRightIcon",
  extends: Pt
};
function Vn(e) {
  return Un(e) || qn(e) || jn(e) || Dn();
}
function Dn() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function jn(e, t) {
  if (e) {
    if (typeof e == "string") return rt(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? rt(e, t) : void 0;
  }
}
function qn(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Un(e) {
  if (Array.isArray(e)) return rt(e);
}
function rt(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
  return o;
}
function Wn(e, t, n, o, s, a) {
  return l(), u("svg", V({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Vn(t[0] || (t[0] = [c("path", {
    d: "M4.38708 13C4.28408 13.0005 4.18203 12.9804 4.08691 12.9409C3.99178 12.9014 3.9055 12.8433 3.83313 12.7701C3.68634 12.6231 3.60388 12.4238 3.60388 12.2161C3.60388 12.0084 3.68634 11.8091 3.83313 11.6622L8.50507 6.99022L3.83313 2.31827C3.69467 2.16968 3.61928 1.97313 3.62287 1.77005C3.62645 1.56698 3.70872 1.37322 3.85234 1.22959C3.99596 1.08597 4.18972 1.00371 4.3928 1.00012C4.59588 0.996539 4.79242 1.07192 4.94102 1.21039L10.1669 6.43628C10.3137 6.58325 10.3962 6.78249 10.3962 6.99022C10.3962 7.19795 10.3137 7.39718 10.1669 7.54416L4.94102 12.7701C4.86865 12.8433 4.78237 12.9014 4.68724 12.9409C4.59212 12.9804 4.49007 13.0005 4.38708 13Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
zt.render = Wn;
var Hn = {
  root: "p-tablist",
  content: "p-tablist-content p-tablist-viewport",
  tabList: "p-tablist-tab-list",
  activeBar: "p-tablist-active-bar",
  prevButton: "p-tablist-prev-button p-tablist-nav-button",
  nextButton: "p-tablist-next-button p-tablist-nav-button"
}, Gn = qe.extend({
  name: "tablist",
  classes: Hn
}), Yn = {
  name: "BaseTabList",
  extends: ut,
  props: {},
  style: Gn,
  provide: function() {
    return {
      $pcTabList: this,
      $parentInstance: this
    };
  }
}, Ft = {
  name: "TabList",
  extends: Yn,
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
      var t = this.$refs.content, n = this.getVisibleButtonWidths(), o = et(t) - n, s = Math.abs(t.scrollLeft), a = o * 0.8, d = s - a, i = Math.max(d, 0);
      t.scrollLeft = kt(t) ? -1 * i : i;
    },
    onNextButtonClick: function() {
      var t = this.$refs.content, n = this.getVisibleButtonWidths(), o = et(t) - n, s = Math.abs(t.scrollLeft), a = o * 0.8, d = s + a, i = t.scrollWidth - o, r = Math.min(d, i);
      t.scrollLeft = kt(t) ? -1 * r : r;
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
      var n = this.$refs.content, o = De(n, '[data-pc-name="tab"][data-p-active="true"]');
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
        var a = De(n, '[data-pc-name="tab"][data-p-active="true"]');
        this.$pcTabs.isVertical() ? (o.style.height = wn(a) + "px", o.style.top = Ke(a).top - Ke(s).top + "px") : (o.style.width = kn(a) + "px", o.style.left = Ke(a).left - Ke(s).left + "px");
      }
    },
    updateButtonState: function() {
      var t = this.$refs, n = t.list, o = t.content, s = o.scrollTop, a = o.scrollWidth, d = o.scrollHeight, i = o.offsetWidth, r = o.offsetHeight, p = Math.abs(o.scrollLeft), g = [et(o), yn(o)], k = g[0], m = g[1];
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
      return bt({
        scrollable: this.$pcTabs.scrollable
      });
    }
  },
  components: {
    ChevronLeftIcon: _t,
    ChevronRightIcon: zt
  },
  directives: {
    ripple: Nt
  }
}, Xn = ["data-p"], Qn = ["aria-label", "tabindex"], Zn = ["data-p"], Jn = ["aria-orientation"], eo = ["aria-label", "tabindex"];
function to(e, t, n, o, s, a) {
  var d = Ot("ripple");
  return l(), u("div", V({
    ref: "list",
    class: e.cx("root"),
    "data-p": a.dataP
  }, e.ptmi("root")), [a.showNavigators && s.isPrevButtonEnabled ? ne((l(), u("button", V({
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
  }), [(l(), be(at(a.templates.previcon || "ChevronLeftIcon"), V({
    "aria-hidden": "true"
  }, e.ptm("prevIcon")), null, 16))], 16, Qn)), [[d]]) : A("", !0), c("div", V({
    ref: "content",
    class: e.cx("content"),
    onScroll: t[1] || (t[1] = function() {
      return a.onScroll && a.onScroll.apply(a, arguments);
    }),
    "data-p": a.dataP
  }, e.ptm("content")), [c("div", V({
    ref: "tabs",
    class: e.cx("tabList"),
    role: "tablist",
    "aria-orientation": a.$pcTabs.orientation || "horizontal"
  }, e.ptm("tabList")), [Oe(e.$slots, "default"), c("span", V({
    ref: "inkbar",
    class: e.cx("activeBar"),
    role: "presentation",
    "aria-hidden": "true"
  }, e.ptm("activeBar")), null, 16)], 16, Jn)], 16, Zn), a.showNavigators && s.isNextButtonEnabled ? ne((l(), u("button", V({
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
  }), [(l(), be(at(a.templates.nexticon || "ChevronRightIcon"), V({
    "aria-hidden": "true"
  }, e.ptm("nextIcon")), null, 16))], 16, eo)), [[d]]) : A("", !0)], 16, Xn);
}
Ft.render = to;
var no = `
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
`, oo = {
  root: function(t) {
    var n = t.props;
    return ["p-tabs p-component", {
      "p-tabs-scrollable": n.scrollable
    }];
  }
}, ao = qe.extend({
  name: "tabs",
  style: no,
  classes: oo
}), so = {
  name: "BaseTabs",
  extends: ut,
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
  style: ao,
  provide: function() {
    return {
      $pcTabs: this,
      $parentInstance: this
    };
  }
}, Kt = {
  name: "Tabs",
  extends: so,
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
function io(e, t, n, o, s, a) {
  return l(), u("div", V({
    class: e.cx("root")
  }, e.ptmi("root")), [Oe(e.$slots, "default")], 16);
}
Kt.render = io;
const ro = {
  key: 0,
  class: "kx-system-tab-count"
}, lo = /* @__PURE__ */ $e({
  __name: "SystemTabs",
  props: {
    value: {},
    label: {},
    items: {}
  },
  emits: ["update:value"],
  setup(e) {
    return (t, n) => (l(), be(f(Kt), {
      class: "kx-system-tabs",
      "data-kx-separator": "surface",
      value: e.value,
      "onUpdate:value": n[0] || (n[0] = (o) => t.$emit("update:value", String(o)))
    }, {
      default: Ve(() => [
        B(f(Ft), {
          pt: { tabList: { "aria-label": e.label } }
        }, {
          default: Ve(() => [
            (l(!0), u(_, null, D(e.items, (o) => (l(), be(f(Rt), V({
              key: o.value,
              value: o.value
            }, { ref_for: !0 }, o.controls ? { "aria-controls": o.controls } : {}), {
              default: Ve(() => [
                Y(w(o.label), 1),
                o.count !== void 0 ? (l(), u("b", ro, w(o.count), 1)) : A("", !0)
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
}), co = () => $n(), j = (e) => e.trim().toLowerCase();
function pt(e, t) {
  return e.includes(t) ? e.filter((n) => n !== t) : [...e, t];
}
function Vt() {
  return { offers: [], addons: {}, choices: {}, connections: [], extras: [] };
}
function uo(e) {
  return {
    ...Vt(),
    offers: e.filter((t) => t.placement === "offer" && t.selected).map((t) => t.id)
  };
}
function bo(e, t) {
  return { ...e, offers: pt(e.offers, t) };
}
function po(e, t, n) {
  return {
    ...e,
    addons: { ...e.addons, [t]: pt(e.addons[t] || [], j(n)) }
  };
}
function fo(e, t, n, o) {
  const s = { ...e.choices[t] || {} };
  return o ? s[n] = j(o) : delete s[n], { ...e, choices: { ...e.choices, [t]: s } };
}
function ho(e, t) {
  return { ...e, connections: pt(e.connections, j(t)) };
}
function go(e, t) {
  const n = t.trim(), o = e.extras.some((s) => j(s) === j(n));
  return {
    ...e,
    extras: o ? e.extras.filter((s) => j(s) !== j(n)) : [...e.extras, n]
  };
}
function mo(e, t) {
  const n = [...e.extras], o = new Set(n.map(j));
  for (const s of t) {
    const a = s.trim();
    !a || o.has(j(a)) || (o.add(j(a)), n.push(a));
  }
  return { ...e, extras: n };
}
function Dt(e, t) {
  if (!e.needsModel || t[e.needsModel] === !0) return { available: !0 };
  const n = t[e.needsModel], o = n === void 0 ? "checking" : n === null ? "unchecked" : "missing";
  return { available: !1, capability: e.needsModel, reason: o };
}
function jt(e, t, n) {
  return (e.addons[t] || []).includes(j(n));
}
function lt(e, t, n) {
  return e.choices[t]?.[n] || null;
}
function Ue(e, t) {
  return e.known && e.keys.has(j(t));
}
function vo(e, t, n) {
  return e.packages.length && e.packages.every((o) => Ue(n, o.component)) ? "installed" : t.offers.includes(e.id) ? "selected" : "add";
}
function yo(e, t, n, o) {
  const s = [], a = /* @__PURE__ */ new Set(), d = (r) => {
    const p = j(r.component);
    !p || a.has(p) || Ue(n, r.component) || (a.add(p), s.push(r));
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
        jt(t, r.id, p.component) && Dt(p, o).available && d(i(p, "addon", r.id));
      for (const p of r.chooseOne) {
        const g = lt(t, r.id, p.id), k = p.options.find((m) => j(m.component) === g);
        k && d(i(k, "choice", r.id));
      }
    }
  for (const r of e)
    if (r.placement === "connection")
      for (const p of r.packages)
        t.connections.includes(j(p.component)) && d(i(p, "connection", r.id));
  for (const r of t.extras) d({ component: r, source: "extra" });
  return s;
}
function wo(e, t) {
  return e.filter((n) => n.placement === "offer" && t.offers.includes(n.id) || n.placement === "connection" && n.packages.some((o) => t.connections.includes(j(o.component)))).map((n) => n.id);
}
function ko(e) {
  return new Set(e.filter((t) => t.placement === "administrator").flatMap((t) => t.packages.map((n) => j(n.component))));
}
const $o = [
  { id: "connections", label: "Connect services", terms: ["connection", "integration", "oauth", "provider"] },
  { id: "automation", label: "Build automations", terms: ["automation", "workflow", "sync", "webhook"] },
  { id: "knowledge", label: "Give agents knowledge", terms: ["knowledge", "documents", "search", "memory"] },
  { id: "analysis", label: "Analyze data", terms: ["analysis", "data", "statistics", "reporting"] },
  { id: "crm", label: "Manage customer data", terms: ["crm", "contacts", "customers", "sales"] },
  { id: "agents", label: "Add agent capabilities", terms: ["agents", "tools", "skills", "mcp"] }
], ct = "kickside", Co = 60, qt = 100, To = 240, So = 8, Ao = 48, xo = 80, Bo = /* @__PURE__ */ new Set([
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
function E(e) {
  return typeof e == "string" ? e.trim() : "";
}
function Ie(e, t) {
  return E(e).slice(0, t);
}
function Lo(e) {
  return e.slice(0, Co).map((t) => ({
    component: X(t).trim(),
    title: Ie(J(t), qt),
    description: Ie(t.description, To),
    keywords: (t.keywords || []).slice(0, So).map((n) => Ie(String(n), Ao)).filter(Boolean)
  })).filter((t) => t.component);
}
function Io(e, t, n) {
  const o = /* @__PURE__ */ new Map();
  for (const i of n) {
    const r = Ie(J(i), qt);
    if (r)
      for (const p of oe(i)) o.has(p) || o.set(p, r);
  }
  const s = /* @__PURE__ */ new Map(), a = (i, r, p) => {
    const g = E(i), k = g.toLowerCase();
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
      for (const r of oe(i)) d.add(r);
      continue;
    }
    a(i.component, i.version, i.is_root === !1 ? "transitive" : "root");
  }
  for (const i of t) {
    const r = oe({ module: i.name, name: i.name });
    if (i.installed === !1 || r.some((g) => d.has(g))) continue;
    const p = i.used_by_count ?? i.used_by?.length ?? 0;
    i.is_root !== !0 && i.transitive === !0 && p === 0 || a(
      i.name,
      i.version,
      i.is_root === !0 || i.transitive === !1 ? "root" : "transitive"
    );
  }
  return Array.from(s.values()).sort((i, r) => +(i.relationship === "transitive") - +(r.relationship === "transitive") || U(i.component, r.component)).slice(0, xo);
}
function U(e, t) {
  const n = e.trim().toLowerCase(), o = t.trim().toLowerCase();
  return n < o ? -1 : n > o ? 1 : 0;
}
function ke(e) {
  const t = E(e.org);
  if (t) return t;
  if (typeof e.organization == "string") return e.organization.trim();
  if (e.organization && typeof e.organization == "object") {
    const o = e.organization;
    return E(o.slug) || E(o.name);
  }
  const n = X(e);
  return n.includes("/") ? n.split("/")[0] : "";
}
function Oo(e) {
  return pe(e) || ke(e).toLowerCase() === ct;
}
function $t(e, t) {
  const n = /* @__PURE__ */ new Set();
  for (const s of e.toLowerCase().match(/[a-z0-9][a-z0-9_-]{2,}/g) || [])
    Bo.has(s) || n.add(s);
  const o = new Set(Array.from(t, (s) => String(s)));
  for (const s of $o)
    if (o.has(s.id))
      for (const a of s.terms) n.add(a);
  return Array.from(n);
}
function Ut(e) {
  return {
    component: X(e).toLowerCase(),
    title: J(e).toLowerCase(),
    description: E(e.description).toLowerCase(),
    keywords: new Set((e.keywords || []).map((t) => String(t).trim().toLowerCase()).filter(Boolean))
  };
}
function Mo(e, t) {
  if (t.length === 0) return 1;
  const n = Ut(e);
  let o = 0;
  for (const s of t)
    n.keywords.has(s) && (o += 40), n.component.split(/[^a-z0-9]+/).includes(s) ? o += 28 : n.component.includes(s) && (o += 12), n.title.split(/[^a-z0-9]+/).includes(s) ? o += 24 : n.title.includes(s) && (o += 10), n.description.includes(s) && (o += 5);
  return o;
}
function No(e, t = []) {
  const n = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set();
  for (const s of e) {
    const a = oe(s);
    if (s.installed === !1) {
      for (const d of a) o.add(d);
      continue;
    }
    for (const d of a) n.add(d);
  }
  for (const s of t) {
    if (s.installed === !1) continue;
    const a = oe({ module: s.name, name: s.name });
    if (!a.some((d) => o.has(d)))
      for (const d of a) n.add(d);
  }
  return n;
}
function Po(e, t) {
  const n = /* @__PURE__ */ new Map(), o = e.slice().sort((s, a) => {
    const d = oe(s)[0] || "", i = oe(a)[0] || "";
    return U(d, i) || Number(pe(a)) - Number(pe(s)) || U(ke(s), ke(a)) || U(J(s), J(a)) || U(E(s.description), E(a.description)) || U((s.keywords || []).map(String).sort(U).join("\0"), (a.keywords || []).map(String).sort(U).join("\0")) || je(a.total_downloads) - je(s.total_downloads) || U(E(s.type), E(a.type)) || U(E(s.latest_version), E(a.latest_version)) || U(E(s.id), E(a.id));
  });
  for (const s of o) {
    if (!Et(s) || Cn(s)) continue;
    const a = oe(s), d = a[0];
    !d || a.some((i) => t.has(i)) || n.has(d) || n.set(d, s);
  }
  return Array.from(n.values());
}
function Ct(e, t, n = 5) {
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
function Tt(e, t) {
  const n = Ut(e);
  return t.some((o) => n.keywords.has(o) || n.component.includes(o) || n.title.includes(o));
}
function Eo(e, t, n = 3) {
  const o = [], s = /* @__PURE__ */ new Set(), d = e.flatMap((i) => i.modules).some((i) => Tt(i, t));
  for (const i of e)
    for (const r of i.modules) {
      if (d && !Tt(r, t)) continue;
      const p = X(r).trim(), g = p.toLowerCase();
      if (!(!p || s.has(g)) && (s.add(g), o.push(p), o.length >= n))
        return o;
    }
  return o;
}
function tt(e, t) {
  return e.map((n) => ({ module: n, score: Mo(n, t) })).filter((n) => t.length === 0 || n.score > 0).sort((n, o) => o.score - n.score || je(o.module.total_downloads) - je(n.module.total_downloads) || U(J(n.module), J(o.module)) || U(X(n.module), X(o.module))).map((n) => n.module);
}
function je(e) {
  const t = Number(e);
  return Number.isFinite(t) ? t : 0;
}
function nt(e, t, n) {
  const o = e.filter((p) => !pe(p)), s = tt(
    o.filter((p) => ke(p).toLowerCase() === ct),
    t
  ), a = [];
  s.length && a.push({ id: "official", title: "Recommended by KickSide", modules: s, private: !1 });
  const d = /* @__PURE__ */ new Map(), i = n.slice().sort((p, g) => U(E(p.name), E(g.name)) || U(E(p.display_name), E(g.display_name)));
  for (const p of i) {
    const g = E(p.name).toLowerCase();
    g && !d.has(g) && d.set(g, p);
  }
  for (const [p, g] of Array.from(d.entries()).sort(([k], [m]) => U(k, m))) {
    const k = tt(
      e.filter((m) => pe(m) && ke(m).toLowerCase() === p),
      t
    );
    k.length && a.push({
      id: `private:${p}`,
      title: `Private modules from ${E(g.display_name) || E(g.name)}`,
      modules: k,
      private: !0
    });
  }
  const r = tt(
    o.filter((p) => ke(p).toLowerCase() !== ct),
    t
  );
  return r.length && a.push({ id: "community", title: "Other available modules", modules: r, private: !1 }), a;
}
const Wt = "kickside.hub:onboarding_profile", Ro = /^[a-z0-9][a-z0-9._-]*\/[a-z0-9][a-z0-9._-]*$/i, Ht = /^[a-z0-9][a-z0-9._-]*$/i, _o = /* @__PURE__ */ new Set(["offer", "included", "connection", "administrator"]);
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
function zo(e) {
  const t = fe(e);
  return { ...fe(t.data), ...t };
}
function Fo(e) {
  if (typeof e == "boolean") return e;
  if (typeof e == "number") return Number.isFinite(e) ? e : null;
  if (Array.isArray(e)) return e;
  if (e && typeof e == "object") return fe(e);
  const t = F(e, 500);
  return t || null;
}
function Ko(e) {
  if (!Array.isArray(e)) return [];
  const t = [], n = /* @__PURE__ */ new Set();
  for (const o of e) {
    const s = fe(o), a = F(s.name, 200), d = Fo(s.value);
    !a || d === null || n.has(a) || (n.add(a), t.push({ name: a, value: d }));
  }
  return t;
}
function Vo(e) {
  const t = typeof e == "string" ? { component: e } : fe(e), n = F(t.component, 200);
  if (!Ro.test(n)) return null;
  const o = F(t.title, 100), s = F(t.description, 200), a = F(t.needs_model, 40), d = Ko(t.parameters);
  return {
    component: n,
    ...o ? { title: o } : {},
    ...s ? { description: s } : {},
    ...d.length ? { parameters: d } : {},
    ...Ht.test(a) ? { needsModel: a } : {}
  };
}
function dt(e, t) {
  if (!Array.isArray(e)) return [];
  const n = [];
  for (const o of e) {
    const s = Vo(o), a = s?.component.toLowerCase();
    !s || !a || t.has(a) || (t.add(a), n.push(s));
  }
  return n;
}
function Gt(e) {
  return e.map(({ needsModel: t, ...n }) => n);
}
function Do(e, t) {
  if (!Array.isArray(e)) return [];
  const n = [], o = /* @__PURE__ */ new Set();
  for (const s of e) {
    const a = fe(s), d = F(a.id, 80), i = F(a.title, 100);
    if (!Ht.test(d) || !i || o.has(d)) continue;
    const r = Gt(dt(a.options, t));
    r.length < 2 || (o.add(d), n.push({ id: d, title: i, description: F(a.description, 200), options: r }));
  }
  return n;
}
function jo(e) {
  if (F(e.within, 80)) return "within";
  const t = F(e.placement, 40);
  return _o.has(t) ? t : "offer";
}
function St(e) {
  return [...e.packages, ...e.addons, ...e.chooseOne.flatMap((n) => n.options)].map((n) => `${n.component}\0${n.title || ""}\0${JSON.stringify(n.parameters || [])}`).join("");
}
function qo(e) {
  if (!Array.isArray(e)) return [];
  const t = [];
  for (const o of e) {
    const s = zo(o), a = fe(s.meta);
    if (a.type !== Wt || a.private === !0 || s.enabled === !1) continue;
    const d = F(s.profile, 80) || F(s.key, 80) || F(s.id, 160), i = F(s.title, 100);
    if (!d || !i) continue;
    const r = jo(s), p = /* @__PURE__ */ new Set(), g = Gt(dt(s.packages, p)), k = r === "offer", m = F(s.within, 80);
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
      addons: k ? dt(s.addons, p) : [],
      chooseOne: k ? Do(s.choose_one, p) : []
    });
  }
  t.sort((o, s) => ue(o.id, s.id) || o.order - s.order || ue(o.title, s.title) || ue(o.description, s.description) || ue(o.placement, s.placement) || Number(s.selected) - Number(o.selected) || ue(St(o), St(s)));
  const n = /* @__PURE__ */ new Map();
  for (const o of t) {
    const s = o.id.toLowerCase();
    n.has(s) || n.set(s, o);
  }
  return Array.from(n.values()).sort((o, s) => o.order - s.order || ue(o.title, s.title) || ue(o.id, s.id));
}
function At(e) {
  return [...e.packages, ...e.addons, ...e.chooseOne.flatMap((t) => t.options)];
}
const Uo = /* @__PURE__ */ new Set(["kickside", "kickside-plugin", "chestor", "wippy"]), Wo = /* @__PURE__ */ new Set([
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
]), xt = {
  oauth: "OAuth"
};
function Me(e) {
  return typeof e == "string" ? e.trim().toLowerCase() : "";
}
function Yt(e) {
  const t = Me(e);
  return t ? t.split(/[-_\s]+/).filter(Boolean).map((n) => xt[n] ? xt[n] : Wo.has(n) ? n.toUpperCase() : n.charAt(0).toUpperCase() + n.slice(1)).join(" ") : "";
}
function ft(e) {
  const t = Array.isArray(e.keywords) ? e.keywords : [], n = /* @__PURE__ */ new Set(), o = [];
  for (const s of t) {
    const a = Me(s);
    !a || Uo.has(a) || n.has(a) || (n.add(a), o.push(a));
  }
  return o;
}
function Ho(e, t = {}) {
  const n = /* @__PURE__ */ new Map();
  for (const s of e)
    for (const a of ft(s))
      n.set(a, (n.get(a) || 0) + 1);
  const o = Array.from(n.entries()).map(([s, a]) => ({ tag: s, label: Yt(s), count: a })).sort((s, a) => a.count - s.count || s.label.localeCompare(a.label));
  return t.limit && t.limit > 0 ? o.slice(0, t.limit) : o;
}
function Go(e, t) {
  const n = Array.from(new Set(t.map(Me).filter(Boolean)));
  return n.length ? e.filter((o) => {
    const s = new Set(ft(o));
    return n.every((a) => s.has(a));
  }) : e.slice();
}
function Bt(e, t = 4) {
  return ft(e).slice(0, Math.max(0, t)).map((n) => ({ tag: n, label: Yt(n) }));
}
const Lt = 100;
function Yo({ hub: e, prompt: t, browseQuery: n, selectedTags: o }) {
  const s = o ?? O([]), a = O(!0), d = O(""), i = O(""), r = O(!1), p = O(""), g = O(!1), k = O([]), m = O([]), b = O(/* @__PURE__ */ new Set()), h = O([]), $ = O([]), N = O([]);
  let te = Promise.resolve();
  const ae = T(() => $t(t.value, /* @__PURE__ */ new Set())), he = T(() => $t(n.value, /* @__PURE__ */ new Set())), ge = T(() => ko(k.value)), se = T(() => {
    const v = /* @__PURE__ */ new Map();
    for (const C of k.value)
      if (C.placement !== "administrator")
        for (const x of At(C)) {
          const L = x.component.toLowerCase();
          v.set(L, v.get(L) || !1 || C.publicOnly);
        }
    return v;
  }), Q = T(() => Po(m.value, b.value).filter((v) => Oo(v) && !ge.value.has(W(v)))), P = T(() => new Set(Q.value.map(W))), R = T(() => new Set(m.value.filter((v) => v.visibility === "public" && !pe(v) && Et(v) && (!v.status || v.status === "published") && !!v.latest_version).map(W))), K = T(() => m.value.filter((v) => {
    const C = W(v);
    return ge.value.has(C) ? !1 : se.value.has(C) ? !se.value.get(C) || R.value.has(C) : P.value.has(C);
  })), q = T(() => new Set(K.value.map(W))), G = T(() => Ho(Q.value)), ee = T(() => nt(Q.value, [], N.value)), me = T(() => nt(Q.value, ae.value, N.value)), ie = T(() => Go(Q.value, s.value)), ve = T(() => nt(ie.value, he.value, N.value)), Ce = T(() => ve.value.reduce((v, C) => v + C.modules.length, 0)), Ne = T(() => Io(
    h.value,
    $.value,
    m.value
  )), Te = T(() => ({ known: g.value, keys: b.value }));
  function re(v, C) {
    const x = v?.response?.data;
    return typeof x?.error == "string" && x.error ? x.error : v instanceof Error && v.message ? v.message : C;
  }
  function W(v) {
    return X(v).toLowerCase();
  }
  function Se(v) {
    const C = v.toLowerCase();
    return K.value.find((x) => W(x) === C) || null;
  }
  function We(v) {
    const C = v.toLowerCase();
    for (const x of k.value) {
      const L = At(x).find((z) => z.component.toLowerCase() === C);
      if (L?.title) return L.title;
    }
    return "";
  }
  function He(v) {
    const C = We(v);
    if (C) return C;
    const x = Se(v);
    return x ? J(x) : v.split("/").pop() || v;
  }
  function Ae(v) {
    const C = v.toLowerCase();
    return g.value && b.value.has(C) ? "available" : r.value ? q.value.has(C) ? "available" : "unavailable" : "checking";
  }
  function le(v) {
    const C = new Map(m.value.map((x) => [W(x), x]));
    for (const x of v) {
      const L = W(x);
      L && !C.has(L) && C.set(L, x);
    }
    m.value = Array.from(C.values());
  }
  async function Pe() {
    const v = await e.listDependencies({ includeEntries: !1, includeMigrations: !1 });
    h.value = v.dependencies || [], $.value = v.modules || [], b.value = No(
      v.dependencies || [],
      v.modules || []
    ), g.value = !0;
  }
  async function Z() {
    const v = [];
    for (let C = 0; ; C += Lt) {
      const { data: x } = await st.get("/api/v1/keeper/registry/entries", {
        params: { kind: "registry.entry", "meta.type": Wt, limit: Lt, offset: C }
      });
      for (const L of Array.isArray(x?.entries) ? x.entries : []) {
        const z = L && typeof L == "object" ? L.id : void 0;
        typeof z == "string" && z && v.push(z);
      }
      if (x?.has_more !== !0) return v;
    }
  }
  async function ce() {
    try {
      const v = await Z(), C = [], x = await Promise.all(v.map(async (L) => {
        try {
          const { data: z } = await st.get("/api/v1/keeper/registry/entry", { params: { id: L } });
          if (z?.entry) return z.entry;
        } catch {
        }
        return C.push(L), null;
      }));
      k.value = qo(x.filter(Boolean)), C.length ? d.value = `Some setup offers could not be read: ${C.sort().join(", ")}.` : d.value = k.value.length ? "" : "No setup offers are declared. You can still browse the catalog.";
    } catch (v) {
      k.value = [], d.value = re(v, "Setup offers could not be loaded. You can still browse the catalog.");
    }
  }
  async function Ge(v) {
    N.value = v.authenticated && v.expired !== !0 ? v.orgs || [] : [];
    const C = await Promise.all(N.value.map((x) => String(x.name || "").trim()).filter(Boolean).map((x) => e.fetchAllByKeyword(x).catch(() => [])));
    for (const x of C) le(x);
  }
  async function Ee() {
    const v = new Set(m.value.map(W)), C = [];
    for (const [L, z] of se.value)
      (z ? !R.value.has(L) : !v.has(L)) && C.push([L, z]);
    const x = await Promise.all(C.map(([L, z]) => {
      const Ye = L.split("/").pop() || L;
      return e.browseModules({ query: Ye, pageSize: 100, ...z ? { visibility: "public" } : {} }).then((Xe) => (Xe.items || []).filter((_e) => W(_e) === L)).catch(() => []);
    }));
    for (const L of x) le(L);
  }
  async function xe(v, C) {
    le(await v), await Ge(await C), await Ee();
  }
  async function Re() {
    a.value = !0, r.value = !1, p.value = "", m.value = [];
    const v = e.fetchAllByKeyword(["kickside", "kickside-plugin"]), C = e.authStatus().catch(() => ({ success: !0, authenticated: !1 })), x = Pe().catch((z) => {
      p.value = re(z, "Installed modules could not be read.");
    }), L = ce().finally(() => {
      a.value = !1;
    });
    te = Promise.all([L, x]).then(() => xe(v, C)).catch((z) => {
      p.value = re(z, "The Hub catalog could not be read.");
    }).finally(() => {
      r.value = !0;
    }), await L;
  }
  function Be() {
    return te;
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
    installedModules: $,
    organizations: N,
    tokens: ae,
    browseTokens: he,
    available: Q,
    selectableCandidates: K,
    catalogTags: G,
    catalogGroups: ee,
    matchingGroups: me,
    browseGroups: ve,
    browseResultCount: Ce,
    workspaceComponents: Ne,
    apiMessage: re,
    candidateKey: W,
    candidateById: Se,
    queuedLabel: He,
    availability: Ae,
    mergeCandidates: le,
    loadInstalled: Pe,
    load: Re,
    whenCatalogReady: Be
  };
}
function It(e) {
  return `${e} package${e === 1 ? "" : "s"}`;
}
function Xo({ hub: e, emit: t, prompt: n, tokens: o, catalogGroups: s, matchingGroups: a, workspaceComponents: d, mergeCandidates: i, addQueued: r, isSelected: p, apiMessage: g, error: k }) {
  const m = O(!1), b = O(null), h = T(() => {
    const P = b.value;
    if (!P) return null;
    if (P.kind === "notice") return P.notice;
    const R = P.ids.filter(p).length;
    return R ? P.source === "assistant" ? { tone: "success", message: `${It(R)} added to your selection. Review the list, then install when ready.` } : { tone: "info", message: `${It(R)} matched from catalog metadata and added to your selection.` } : null;
  }), $ = (P) => {
    b.value = { kind: "notice", notice: P };
  };
  let N = null;
  async function te() {
    if (m.value) return;
    const P = o.value.slice(0, 6);
    if (P.length) {
      m.value = !0, k.value = "";
      try {
        const R = await Promise.all(P.map((G) => e.browseModules({ query: G, pageSize: 100 }).then((ee) => ee.items || []).catch(() => [])));
        for (const G of R) i(G);
        const K = s.value.flatMap((G) => G.modules), q = await ge(K);
        if (q.status !== "success") {
          $({
            tone: "warning",
            message: q.message || "AI recommendations are unavailable. You can match the live catalog or browse packages."
          });
          return;
        }
        if (!q.ids.length) {
          $({ tone: "info", message: "AI did not find a suitable package in the live catalog." });
          return;
        }
        r(q.ids), b.value = { kind: "added", source: "assistant", ids: q.ids };
      } catch (R) {
        $({ tone: "warning", message: g(R, "AI recommendations are unavailable.") });
      } finally {
        m.value = !1;
      }
    }
  }
  function ae() {
    return n.value.trim();
  }
  function he(P, R) {
    if (Array.isArray(P)) return { status: "success", ids: Ct(P, R) };
    if (!P || typeof P != "object") return { status: "error", ids: [], message: "The recommendation service returned an invalid response." };
    const K = P;
    if (K.success === !0) return { status: "success", ids: Ct(K.component_ids, R) };
    const q = typeof K.error == "string" && K.error.trim() ? K.error.trim() : "AI recommendations are unavailable.";
    return { status: K.code === "MODEL_UNAVAILABLE" ? "unavailable" : "error", ids: [], message: q };
  }
  async function ge(P) {
    const R = Lo(P), K = R.map((G) => G.component);
    if (!K.length) return { status: "error", ids: [], message: "No installable catalog packages are available." };
    N && N.abort();
    const q = new AbortController();
    return N = q, new Promise((G) => {
      let ee = !1, me = !1;
      const ie = (Ce) => {
        ee || (ee = !0, clearTimeout(ve), N === q && (N = null), G(he(Ce, K)));
      }, ve = setTimeout(() => {
        q.abort(), ie({ success: !1, code: "TIMEOUT", error: "AI recommendations timed out." });
      }, 8e3);
      t("instrumentRecommendations", {
        need: ae(),
        candidate_ids: [...K],
        candidates: R,
        workspace_context: { configured_components: d.value },
        signal: q.signal,
        accept: () => {
          ee || (me = !0);
        },
        respond: ie
      }), me || ie({ success: !1, code: "MODEL_UNAVAILABLE", error: "No configured AI model is available for this onboarding session." });
    });
  }
  function se() {
    const P = Eo(a.value, o.value);
    if (!P.length) {
      $({ tone: "info", message: "No catalog packages matched. Try another description or browse packages." });
      return;
    }
    r(P), b.value = { kind: "added", source: "catalog", ids: P };
  }
  function Q() {
    N?.abort(), N = null;
  }
  return { searching: m, recommendationNotice: h, recommend: te, matchCatalog: se, abort: Q };
}
const Qo = 8e3;
function Zo(e) {
  const t = O({});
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
    }, Qo);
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
function Jo(e, t) {
  const n = O([]), o = O(!1), s = O(""), a = T(() => n.value.flatMap((r) => r.descriptor ? [r.descriptor] : []));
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
        await Tn(e, a.value);
      } catch (r) {
        s.value = `${t(r, "Required setup did not finish.")} Run the setup again, or continue and finish it later in Settings, Modules.`;
      }
      await d(), o.value = !1;
    }
  }
  return { pending: n, finishing: o, setupError: s, runnable: a, refreshSetups: d, finishSetups: i };
}
var ea = `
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
`, ta = {
  root: {
    position: "relative"
  }
}, na = {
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
}, oa = qe.extend({
  name: "toggleswitch",
  style: ea,
  classes: na,
  inlineStyles: ta
}), aa = {
  name: "BaseToggleSwitch",
  extends: Sn,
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
  style: oa,
  provide: function() {
    return {
      $pcToggleSwitch: this,
      $parentInstance: this
    };
  }
}, Xt = {
  name: "ToggleSwitch",
  extends: aa,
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
      return bt({
        checked: this.checked,
        disabled: this.disabled,
        invalid: this.$invalid
      });
    }
  }
}, sa = ["data-p-checked", "data-p-disabled", "data-p"], ia = ["id", "checked", "tabindex", "disabled", "readonly", "aria-checked", "aria-labelledby", "aria-label", "aria-invalid"], ra = ["data-p"], la = ["data-p"];
function ca(e, t, n, o, s, a) {
  return l(), u("div", V({
    class: e.cx("root"),
    style: e.sx("root")
  }, a.getPTOptions("root"), {
    "data-p-checked": a.checked,
    "data-p-disabled": e.disabled,
    "data-p": a.dataP
  }), [c("input", V({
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
  }, a.getPTOptions("input")), null, 16, ia), c("div", V({
    class: e.cx("slider")
  }, a.getPTOptions("slider"), {
    "data-p": a.dataP
  }), [c("div", V({
    class: e.cx("handle")
  }, a.getPTOptions("handle"), {
    "data-p": a.dataP
  }), [Oe(e.$slots, "handle", {
    checked: a.checked
  })], 16, la)], 16, ra)], 16, sa);
}
Xt.render = ca;
const da = ["aria-pressed", "aria-controls", "disabled"], ua = { class: "obm-offer-icon" }, ba = { class: "obm-offer-copy" }, pa = { class: "obm-offer-title" }, fa = { class: "obm-offer-promise" }, ha = {
  key: 0,
  class: "obm-offer-hint"
}, ga = { class: "obm-offer-state" }, ma = ["id"], va = ["aria-label"], ya = { class: "obm-addon-copy" }, wa = { class: "obm-addon-title" }, ka = {
  key: 0,
  class: "obm-addon-desc"
}, $a = ["for"], Ca = { class: "obm-addon-title" }, Ta = {
  key: 0,
  class: "obm-addon-desc"
}, Sa = ["id"], Aa = { class: "obm-choice-title" }, xa = {
  key: 0,
  class: "obm-choice-desc"
}, Ba = { class: "obm-choice-options" }, La = ["name", "value", "checked", "disabled", "onChange"], Ia = { key: 0 }, Oa = { class: "obm-choice-option is-later" }, Ma = ["name", "checked", "disabled", "onChange"], Na = /* @__PURE__ */ $e({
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
    const n = e, o = t, s = T(() => vo(n.profile, n.selection, n.installed)), a = T(() => n.selection.offers.includes(n.profile.id)), d = T(() => n.profile.addons.length > 0 || n.profile.chooseOne.length > 0), i = T(() => ({ selected: "Selected", installed: "Installed", add: "Add" })[s.value]), r = T(() => ({
      selected: "tabler:circle-check-filled",
      installed: "tabler:circle-check",
      add: "tabler:circle-plus"
    })[s.value]), p = T(() => [
      ...n.profile.addons.map((m) => m.title || m.component),
      ...n.profile.chooseOne.map((m) => m.title)
    ].join(" · ")), g = T(() => `obm-offer-${n.profile.id}`);
    function k(m) {
      const b = Dt(m, n.capabilities);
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
        c("span", ua, [
          B(f(M), {
            icon: e.profile.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ]),
        c("span", ba, [
          c("span", pa, w(e.profile.title), 1),
          c("span", fa, w(e.profile.description), 1),
          d.value && !a.value ? (l(), u("span", ha, "Optional: " + w(p.value), 1)) : A("", !0)
        ]),
        c("span", ga, [
          B(f(M), {
            icon: r.value,
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          Y(" " + w(i.value), 1)
        ])
      ], 8, da),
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
          (l(!0), u(_, null, D(e.profile.addons, (h) => (l(), u("li", {
            key: h.component,
            class: "obm-addon"
          }, [
            f(Ue)(e.installed, h.component) ? (l(), u(_, { key: 0 }, [
              c("span", ya, [
                c("span", wa, w(h.title || h.component), 1),
                h.description ? (l(), u("span", ka, w(h.description), 1)) : A("", !0)
              ]),
              b[1] || (b[1] = c("span", { class: "obm-tag is-installed kx-tag-sm" }, "Installed", -1))
            ], 64)) : (l(), u(_, { key: 1 }, [
              c("label", {
                class: "obm-addon-copy",
                for: `${g.value}-${h.component}`
              }, [
                c("span", Ca, w(h.title || h.component), 1),
                h.description ? (l(), u("span", Ta, w(h.description), 1)) : A("", !0),
                k(h) ? (l(), u("span", {
                  key: 1,
                  id: `${g.value}-${h.component}-gate`,
                  class: "obm-tag is-gated kx-tag-sm"
                }, [
                  B(f(M), {
                    icon: "tabler:eye-off",
                    "aria-hidden": "true"
                  }),
                  Y(" " + w(k(h)), 1)
                ], 8, Sa)) : A("", !0)
              ], 8, $a),
              B(f(Xt), {
                "input-id": `${g.value}-${h.component}`,
                "model-value": f(jt)(e.selection, e.profile.id, h.component) && !k(h),
                disabled: e.disabled || !!k(h),
                "aria-describedby": k(h) ? `${g.value}-${h.component}-gate` : void 0,
                "onUpdate:modelValue": ($) => o("addon", h.component)
              }, null, 8, ["input-id", "model-value", "disabled", "aria-describedby", "onUpdate:modelValue"])
            ], 64))
          ]))), 128))
        ], 8, va)) : A("", !0),
        (l(!0), u(_, null, D(e.profile.chooseOne, (h) => (l(), u("fieldset", {
          key: h.id,
          class: "obm-choice"
        }, [
          c("legend", null, [
            c("span", Aa, w(h.title), 1),
            h.description ? (l(), u("span", xa, w(h.description), 1)) : A("", !0)
          ]),
          c("div", Ba, [
            (l(!0), u(_, null, D(h.options, ($) => (l(), u("label", {
              key: $.component,
              class: "obm-choice-option"
            }, [
              c("input", {
                type: "radio",
                name: `${g.value}-${h.id}`,
                value: $.component.toLowerCase(),
                checked: f(lt)(e.selection, e.profile.id, h.id) === $.component.toLowerCase(),
                disabled: e.disabled,
                onChange: (N) => o("choose", h.id, $.component)
              }, null, 40, La),
              c("span", null, [
                Y(w($.title || $.component) + " ", 1),
                $.description ? (l(), u("small", Ia, w($.description), 1)) : A("", !0)
              ])
            ]))), 128)),
            c("label", Oa, [
              c("input", {
                type: "radio",
                name: `${g.value}-${h.id}`,
                value: "",
                checked: !f(lt)(e.selection, e.profile.id, h.id),
                disabled: e.disabled,
                onChange: ($) => o("choose", h.id, null)
              }, null, 40, Ma),
              b[2] || (b[2] = c("span", null, "Choose later", -1))
            ])
          ])
        ]))), 128))
      ], 8, ma)) : A("", !0)
    ], 2));
  }
}), Pa = { class: "obm-connections" }, Ea = { class: "obm-panel-intro" }, Ra = ["aria-labelledby"], _a = ["id"], za = { class: "obm-apps" }, Fa = { class: "obm-app-copy" }, Ka = { class: "obm-app-title" }, Va = {
  key: 0,
  class: "obm-app-desc"
}, Da = {
  key: 0,
  class: "obm-tag is-installed kx-tag-sm"
}, ja = {
  key: 0,
  class: "obm-tag is-account kx-tag-sm"
}, qa = ["aria-pressed", "aria-label", "disabled", "onClick"], Ua = /* @__PURE__ */ $e({
  __name: "OnboardConnections",
  props: {
    profiles: {},
    selection: {},
    installed: {},
    disabled: { type: Boolean }
  },
  emits: ["toggle"],
  setup(e, { emit: t }) {
    const n = e, o = t, s = T(() => {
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
    return (d, i) => (l(), u("div", Pa, [
      c("p", Ea, [
        B(f(M), {
          icon: "tabler:plug",
          "aria-hidden": "true"
        }),
        i[0] || (i[0] = c("span", null, "Each app needs its own account. You connect it after you are in, from System → Modules. Pick any you want installed now.", -1))
      ]),
      (l(!0), u(_, null, D(s.value, (r, p) => (l(), u("section", {
        key: r.title,
        class: "obm-connection-group",
        "aria-labelledby": `obm-group-${p}`
      }, [
        c("h3", {
          id: `obm-group-${p}`
        }, [
          B(f(M), {
            icon: r.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          Y(" " + w(r.title), 1)
        ], 8, _a),
        c("ul", za, [
          (l(!0), u(_, null, D(r.apps, (g) => (l(), u("li", {
            key: g.component,
            class: "obm-app"
          }, [
            c("span", Fa, [
              c("span", Ka, w(g.title || g.component), 1),
              g.description ? (l(), u("span", Va, w(g.description), 1)) : A("", !0)
            ]),
            f(Ue)(e.installed, g.component) ? (l(), u("span", Da, "Installed")) : (l(), u(_, { key: 1 }, [
              r.needsAccount ? (l(), u("span", ja, "Needs an account")) : A("", !0),
              c("button", {
                type: "button",
                class: H(["obm-app-add kx-btn sm", a(g.component) ? "kx-btn-soft" : "kx-btn-ghost"]),
                "aria-pressed": a(g.component),
                "aria-label": `${a(g.component) ? "Remove" : "Add"} ${g.title || g.component}`,
                disabled: e.disabled,
                onClick: (k) => o("toggle", g.component)
              }, [
                B(f(M), {
                  icon: a(g.component) ? "tabler:check" : "tabler:plus",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                Y(" " + w(a(g.component) ? "Added" : "Add"), 1)
              ], 10, qa)
            ], 64))
          ]))), 128))
        ])
      ], 8, Ra))), 128))
    ]));
  }
}), Wa = { class: "obm-browse" }, Ha = ["aria-busy"], Ga = { class: "obm-search" }, Ya = ["disabled"], Xa = ["disabled"], Qa = { class: "obm-browse-search" }, Za = { class: "obm-browse-count" }, Ja = {
  key: 0,
  class: "obm-tag-bar",
  role: "group",
  "aria-label": "Filter packages by tag"
}, es = ["aria-pressed"], ts = ["aria-pressed", "onClick"], ns = { class: "obm-tag-count" }, os = {
  key: 1,
  class: "obm-empty"
}, as = {
  key: 2,
  class: "obm-groups"
}, ss = { class: "obm-group-head" }, is = { class: "obm-package-list" }, rs = { class: "obm-package-icon" }, ls = { class: "obm-package-body" }, cs = { class: "obm-package-title" }, ds = {
  key: 0,
  class: "obm-private"
}, us = {
  key: 0,
  class: "obm-row-tags",
  "aria-label": "Package tags"
}, bs = ["aria-pressed", "onClick"], ps = ["aria-pressed", "aria-label", "disabled", "title", "onClick"], fs = {
  key: 3,
  class: "obm-empty obm-empty-offline"
}, hs = {
  key: 4,
  class: "obm-empty"
}, gs = { key: 0 }, ot = 10, ms = /* @__PURE__ */ $e({
  __name: "OnboardBrowse",
  props: /* @__PURE__ */ yt({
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
  emits: /* @__PURE__ */ yt(["recommend", "matchCatalog", "toggle", "toggleTag", "clearTags"], ["update:prompt", "update:query"]),
  setup(e, { emit: t }) {
    const n = e, o = mt(e, "prompt"), s = mt(e, "query"), a = t, d = O(!1), i = T(() => new Set(n.selectedTags.map(Me).filter(Boolean))), r = T(() => {
      if (d.value || n.tags.length <= ot) return n.tags;
      const m = n.tags.slice(0, ot), b = new Set(m.map(($) => $.tag)), h = n.tags.filter(($) => i.value.has($.tag) && !b.has($.tag));
      return [...m, ...h];
    }), p = T(() => Math.max(0, n.tags.length - r.value.length));
    function g(m) {
      return i.value.has(Me(m));
    }
    function k() {
      s.value = "", a("clearTags");
    }
    return (m, b) => (l(), u("div", Wa, [
      c("div", {
        class: "obm-prompt",
        "aria-busy": e.searching
      }, [
        b[9] || (b[9] = c("label", { for: "obm-need" }, "Recommend packages", -1)),
        c("div", Ga, [
          B(f(M), {
            icon: "tabler:sparkles",
            "aria-hidden": "true"
          }),
          ne(c("input", {
            id: "obm-need",
            "onUpdate:modelValue": b[0] || (b[0] = (h) => o.value = h),
            placeholder: "Describe what this workspace should do",
            onKeydown: b[1] || (b[1] = pn(fn((h) => a("recommend"), ["prevent"]), ["enter"]))
          }, null, 544), [
            [vt, o.value]
          ]),
          c("button", {
            type: "button",
            class: "kx-btn kx-btn-primary sm",
            disabled: e.searching || !e.canRecommend || e.disabled,
            onClick: b[2] || (b[2] = (h) => a("recommend"))
          }, [
            B(f(M), {
              icon: e.searching ? "tabler:loader-2" : "tabler:sparkles",
              class: H({ spin: e.searching }),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"]),
            Y(" " + w(e.searching ? "Finding packages…" : "Recommend"), 1)
          ], 8, Ya)
        ]),
        b[10] || (b[10] = c("span", null, "AI picks only from installable packages and adds them to your setup.", -1)),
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
          }, "Match catalog instead", 8, Xa)) : A("", !0)
        ], 2)) : A("", !0)
      ], 8, Ha),
      c("div", Qa, [
        B(f(M), {
          icon: "tabler:search",
          "aria-hidden": "true"
        }),
        ne(c("input", {
          "onUpdate:modelValue": b[4] || (b[4] = (h) => s.value = h),
          type: "search",
          placeholder: "Search packages",
          "aria-label": "Search available packages"
        }, null, 512), [
          [vt, s.value]
        ]),
        c("span", Za, w(e.ready ? `${e.resultCount} available` : "Loading"), 1),
        s.value ? (l(), u("button", {
          key: 0,
          type: "button",
          "aria-label": "Clear package search",
          onClick: b[5] || (b[5] = (h) => s.value = "")
        }, [
          B(f(M), {
            icon: "tabler:x",
            "aria-hidden": "true"
          })
        ])) : A("", !0)
      ]),
      e.ready && e.tags.length ? (l(), u("div", Ja, [
        c("button", {
          type: "button",
          class: H(["obm-tag-pill", { "is-active": e.selectedTags.length === 0 }]),
          "aria-pressed": e.selectedTags.length === 0,
          onClick: b[6] || (b[6] = (h) => a("clearTags"))
        }, " All ", 10, es),
        (l(!0), u(_, null, D(r.value, (h) => (l(), u("button", {
          key: h.tag,
          type: "button",
          class: H(["obm-tag-pill", { "is-active": g(h.tag) }]),
          "aria-pressed": g(h.tag),
          onClick: ($) => a("toggleTag", h.tag)
        }, [
          c("span", null, w(h.label), 1),
          c("span", ns, w(h.count), 1)
        ], 10, ts))), 128)),
        p.value > 0 ? (l(), u("button", {
          key: 0,
          type: "button",
          class: "obm-tag-pill obm-tag-more",
          "aria-expanded": !1,
          onClick: b[7] || (b[7] = (h) => d.value = !0)
        }, " +" + w(p.value) + " more ", 1)) : d.value && e.tags.length > ot ? (l(), u("button", {
          key: 1,
          type: "button",
          class: "obm-tag-pill obm-tag-more",
          "aria-expanded": !0,
          onClick: b[8] || (b[8] = (h) => d.value = !1)
        }, " Fewer tags ")) : A("", !0)
      ])) : A("", !0),
      e.ready ? e.groups.length ? (l(), u("div", as, [
        (l(!0), u(_, null, D(e.groups, (h) => (l(), u("section", {
          key: h.id,
          class: "obm-group"
        }, [
          c("div", ss, [
            B(f(M), {
              icon: h.private ? "tabler:lock" : h.id === "official" ? "tabler:rosette-discount-check" : "tabler:packages",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            c("h3", null, w(h.title), 1),
            c("span", null, w(h.modules.length), 1)
          ]),
          c("ul", is, [
            (l(!0), u(_, null, D(h.modules, ($) => (l(), u("li", {
              key: f(X)($),
              class: "obm-package-row",
              style: Mt({ "--module-accent": f(An)($) })
            }, [
              c("div", rs, [
                B(f(M), {
                  icon: f(xn)($),
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              c("div", ls, [
                c("div", cs, [
                  c("strong", null, w(f(J)($)), 1),
                  f(pe)($) ? (l(), u("span", ds, "private")) : A("", !0)
                ]),
                c("code", null, w(f(X)($)), 1),
                c("p", null, w($.description || "No description provided."), 1),
                f(Bt)($).length ? (l(), u("div", us, [
                  (l(!0), u(_, null, D(f(Bt)($), (N) => (l(), u("button", {
                    key: N.tag,
                    type: "button",
                    class: H(["obm-row-tag", { "is-active": g(N.tag) }]),
                    "aria-pressed": g(N.tag),
                    onClick: (te) => a("toggleTag", N.tag)
                  }, w(N.label), 11, bs))), 128))
                ])) : A("", !0)
              ]),
              c("button", {
                type: "button",
                class: H(["kx-btn sm", e.isPicked($) ? "kx-btn-soft" : "kx-btn-ghost"]),
                "aria-pressed": e.isPicked($),
                "aria-label": `${e.isPicked($) ? "Remove" : "Add"} ${f(J)($)}`,
                disabled: e.disabled || e.pickedElsewhere($),
                title: e.pickedElsewhere($) ? "Chosen on another tab. Change it there." : void 0,
                onClick: (N) => a("toggle", $)
              }, [
                B(f(M), {
                  icon: e.isPicked($) ? "tabler:check" : "tabler:plus",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                Y(" " + w(e.pickedElsewhere($) ? "Selected" : e.isPicked($) ? "Added" : "Add"), 1)
              ], 10, ps)
            ], 4))), 128))
          ])
        ]))), 128))
      ])) : e.catalogError && !s.value && !e.selectedTags.length ? (l(), u("div", fs, [
        B(f(M), {
          icon: "tabler:cloud-off",
          "aria-hidden": "true"
        }),
        b[12] || (b[12] = c("strong", null, "Hub catalog is unavailable right now", -1)),
        b[13] || (b[13] = c("span", null, "You can finish setup now and add plugins anytime from System → Modules.", -1))
      ])) : (l(), u("div", hs, [
        B(f(M), {
          icon: "tabler:package-off",
          "aria-hidden": "true"
        }),
        c("strong", null, w(s.value || e.selectedTags.length ? "No packages match these filters" : "Everything available is already installed"), 1),
        s.value || e.selectedTags.length ? (l(), u("span", gs, "Try another keyword, remove a tag filter, or clear all filters.")) : A("", !0),
        s.value || e.selectedTags.length ? (l(), u("button", {
          key: 1,
          type: "button",
          class: "kx-btn kx-btn-ghost sm",
          onClick: k
        }, " Clear filters ")) : A("", !0)
      ])) : (l(), u("div", os, [
        B(f(M), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        b[11] || (b[11] = c("span", null, "Loading the Hub catalog", -1))
      ]))
    ]));
  }
}), vs = { class: "obm-review-head" }, ys = {
  class: "obm-review-summary",
  "aria-live": "polite"
}, ws = ["aria-expanded", "aria-label"], ks = ["aria-valuenow"], $s = {
  id: "obm-review-details",
  class: "obm-review-details"
}, Cs = {
  key: 0,
  class: "obm-review-block",
  "aria-label": "Already included"
}, Ts = { class: "obm-review-included" }, Ss = {
  key: 1,
  class: "obm-review-block",
  "aria-label": "Install progress"
}, As = {
  key: 0,
  class: "obm-review-note is-warn",
  role: "status"
}, xs = { class: "obm-review-list" }, Bs = ["title"], Ls = { class: "obm-review-label" }, Is = { key: 1 }, Os = {
  key: 2,
  class: "obm-review-block",
  "aria-label": "Packages that will install"
}, Ms = {
  key: 0,
  class: "obm-review-list"
}, Ns = { class: "obm-review-name" }, Ps = {
  key: 1,
  class: "obm-review-empty"
}, Es = {
  key: 3,
  class: "obm-review-block is-missing",
  "aria-label": "Not available"
}, Rs = { class: "obm-review-list" }, _s = { class: "obm-review-name" }, zs = {
  key: 4,
  class: "obm-review-block",
  "aria-label": "Required setup"
}, Fs = {
  key: 0,
  class: "obm-review-error",
  role: "alert"
}, Ks = {
  key: 1,
  class: "obm-review-list"
}, Vs = { class: "obm-review-name" }, Ds = ["disabled"], js = {
  key: 5,
  class: "obm-review-note"
}, qs = {
  key: 6,
  class: "obm-review-note is-warn",
  role: "status"
}, Us = ["disabled"], Ws = {
  key: 1,
  class: "obm-review-foot"
}, Hs = /* @__PURE__ */ $e({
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
    const n = e, o = t, s = O(!1), a = T(() => n.rows.filter((k) => k.availability !== "unavailable")), d = T(() => n.rows.filter((k) => k.availability === "unavailable")), i = T(() => n.total ? Math.round(n.completed / n.total * 100) : 0), r = T(() => n.running || n.total ? `${n.completed} of ${n.total} installed` : a.value.length ? `${a.value.length} package${a.value.length === 1 ? "" : "s"} will install` : "Nothing new to install"), p = {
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
      c("div", vs, [
        m[4] || (m[4] = c("h2", { id: "obm-review-title" }, "Your setup", -1)),
        c("span", ys, w(r.value), 1),
        c("button", {
          type: "button",
          class: "obm-review-toggle kx-iconbtn sm",
          "aria-expanded": s.value,
          "aria-controls": "obm-review-details",
          "aria-label": s.value ? "Hide setup details" : "Show setup details",
          onClick: m[0] || (m[0] = (b) => s.value = !s.value)
        }, [
          B(f(M), {
            icon: s.value ? "tabler:chevron-down" : "tabler:chevron-up",
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ], 8, ws)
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
          style: Mt({ width: `${i.value}%` })
        }, null, 4)
      ], 8, ks)) : A("", !0),
      c("div", $s, [
        e.included.length ? (l(), u("section", Cs, [
          m[5] || (m[5] = c("h3", null, "Already included", -1)),
          c("p", Ts, w(e.included.join(", ")), 1)
        ])) : A("", !0),
        e.ledger.length ? (l(), u("section", Ss, [
          c("h3", null, w(e.running ? "Installing" : e.interrupted ? "Install stopped" : "Install results"), 1),
          e.interrupted ? (l(), u("p", As, "The install stopped before it finished. Resume it to install the rest.")) : A("", !0),
          c("ul", xs, [
            (l(!0), u(_, null, D(e.ledger, (b) => (l(), u("li", {
              key: b.component,
              class: H(`is-${b.status}`)
            }, [
              B(f(M), {
                icon: p[b.status],
                class: H({ spin: b.status === "installing" && !e.interrupted }),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              c("span", {
                class: "obm-review-name",
                title: b.label
              }, [
                c("span", Ls, w(b.label), 1)
              ], 8, Bs),
              b.needsSettings ? (l(), u("button", {
                key: 0,
                type: "button",
                class: "kx-btn kx-btn-secondary sm obm-review-settings",
                onClick: m[1] || (m[1] = (h) => o("openModules"))
              }, " Open Modules ")) : (l(), u("em", Is, w(g[b.status]), 1)),
              b.status === "failed" ? (l(), be(Bn, {
                key: 2,
                code: b.code,
                detail: b.detail,
                missing: b.missing
              }, null, 8, ["code", "detail", "missing"])) : A("", !0)
            ], 2))), 128))
          ])
        ])) : (l(), u("section", Os, [
          m[6] || (m[6] = c("h3", null, "Will install", -1)),
          a.value.length ? (l(), u("ul", Ms, [
            (l(!0), u(_, null, D(a.value, (b) => (l(), u("li", {
              key: b.component
            }, [
              B(f(M), {
                icon: "tabler:package",
                "aria-hidden": "true"
              }),
              c("span", Ns, w(b.label), 1)
            ]))), 128))
          ])) : (l(), u("p", Ps, "Pick an offer, an app or a package."))
        ])),
        d.value.length ? (l(), u("section", Es, [
          m[7] || (m[7] = c("h3", null, "Not found in the Hub catalog", -1)),
          c("ul", Rs, [
            (l(!0), u(_, null, D(d.value, (b) => (l(), u("li", {
              key: b.component
            }, [
              B(f(M), {
                icon: "tabler:alert-triangle",
                "aria-hidden": "true"
              }),
              c("span", _s, [
                Y(w(b.label), 1),
                c("small", null, w(b.component) + " will not install", 1)
              ])
            ]))), 128))
          ])
        ])) : A("", !0),
        e.setups.length || e.setupError ? (l(), u("section", zs, [
          m[8] || (m[8] = c("h3", null, "Required setup", -1)),
          e.setupError ? (l(), u("p", Fs, w(e.setupError), 1)) : A("", !0),
          e.setups.length ? (l(), u("ul", Ks, [
            (l(!0), u(_, null, D(e.setups, (b) => (l(), u("li", {
              key: b.requirement
            }, [
              B(f(M), {
                icon: e.finishingSetups ? "tabler:loader-2" : "tabler:settings",
                class: H({ spin: e.finishingSetups }),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              c("span", Vs, [
                Y(w(b.title), 1),
                c("small", null, w(b.error || b.descriptor || b.requirement), 1)
              ])
            ]))), 128))
          ])) : A("", !0),
          e.canFinishSetups ? (l(), u("button", {
            key: 2,
            type: "button",
            class: "kx-btn kx-btn-secondary obm-review-setup",
            disabled: e.finishingSetups || e.running,
            onClick: m[2] || (m[2] = (b) => o("finishSetups"))
          }, [
            B(f(M), {
              icon: e.finishingSetups ? "tabler:loader-2" : "tabler:player-play",
              class: H({ spin: e.finishingSetups }),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"]),
            Y(" " + w(e.finishingSetups ? "Running setup" : "Finish setup"), 1)
          ], 8, Ds)) : A("", !0)
        ])) : A("", !0),
        e.checking ? (l(), u("p", js, [
          B(f(M), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          m[9] || (m[9] = Y(" Checking the Hub catalog ", -1))
        ])) : A("", !0),
        e.notice ? (l(), u("p", qs, w(e.notice), 1)) : A("", !0)
      ]),
      c("button", {
        type: "button",
        class: "obm-review-action kx-btn kx-btn-primary",
        disabled: e.action.disabled,
        onClick: m[3] || (m[3] = (b) => o("action"))
      }, [
        B(f(M), {
          icon: e.action.icon,
          class: H({ spin: e.running }),
          "aria-hidden": "true"
        }, null, 8, ["icon", "class"]),
        Y(" " + w(e.action.label), 1)
      ], 8, Us),
      a.value.length && !e.total ? (l(), u("p", Ws, "Nothing installs until you confirm.")) : A("", !0)
    ], 2));
  }
}), Gs = { class: "obm" }, Ys = {
  key: 0,
  class: "obm-error",
  role: "alert"
}, Xs = {
  key: 1,
  class: "obm-note"
}, Qs = { class: "obm-layout" }, Zs = { class: "obm-main" }, Js = {
  id: "obm-panel-offers",
  role: "tabpanel",
  "aria-label": "What you want to do",
  class: "obm-panel"
}, ei = {
  key: 0,
  class: "obm-offers",
  "aria-hidden": "true"
}, ti = {
  key: 1,
  class: "obm-offers",
  "aria-label": "Offers"
}, ni = {
  key: 2,
  class: "obm-explore-tags",
  "aria-label": "Explore plugins by tag"
}, oi = { class: "obm-explore-tags-head" }, ai = { class: "obm-explore-tags-list" }, si = ["onClick"], ii = { class: "obm-tag-count" }, ri = {
  id: "obm-panel-connections",
  role: "tabpanel",
  "aria-label": "Connect apps",
  class: "obm-panel"
}, li = {
  id: "obm-panel-browse",
  role: "tabpanel",
  "aria-label": "Browse everything",
  class: "obm-panel"
}, ci = { class: "obm-foot" }, hi = /* @__PURE__ */ $e({
  __name: "OnboardRecommendations",
  setup(e) {
    const t = co(), n = In(st), o = O(""), s = O(""), a = O([]), d = O("offers"), i = O(Vt()), r = Yo({ hub: n, prompt: o, browseQuery: s, selectedTags: a }), {
      profilesLoading: p,
      profileError: g,
      error: k,
      catalogReady: m,
      catalogError: b,
      profiles: h,
      installed: $,
      installedState: N,
      tokens: te,
      catalogTags: ae,
      catalogGroups: he,
      matchingGroups: ge,
      browseGroups: se,
      browseResultCount: Q,
      workspaceComponents: P,
      apiMessage: R,
      candidateKey: K,
      candidateById: q,
      queuedLabel: G,
      availability: ee,
      mergeCandidates: me,
      loadInstalled: ie,
      load: ve,
      whenCatalogReady: Ce
    } = r, Ne = T(() => ae.value.slice(0, 7)), Te = Zo(t), re = Te.capabilities, W = T(() => h.value.filter((y) => y.placement === "offer")), Se = T(() => h.value.filter((y) => y.placement === "connection")), We = T(() => h.value.filter((y) => y.placement === "included")), He = T(() => Se.value.reduce((y, S) => y + S.packages.length, 0)), Ae = T(() => yo(h.value, i.value, N.value, re.value)), le = T(() => Ae.value.map((y) => ({
      component: y.component,
      label: y.title || G(y.component),
      availability: ee(y.component)
    }))), Pe = T(() => new Map(Ae.value.map((y) => [y.component.toLowerCase(), y.parameters]))), Z = Ln(n, $, R), { run: ce, rows: Ge, failed: Ee, completed: xe, running: Re, interrupted: Be, starting: v } = Z, C = Jo(n, R), { pending: x, finishing: L, setupError: z, runnable: Ye, finishSetups: Xe } = C, _e = Xo({
      hub: n,
      emit: t,
      prompt: o,
      tokens: te,
      catalogGroups: he,
      matchingGroups: ge,
      workspaceComponents: P,
      mergeCandidates: me,
      addQueued: (y) => we(mo(i.value, y.map(ht))),
      isSelected: (y) => i.value.extras.some((S) => S.toLowerCase() === ht(y).toLowerCase()),
      apiMessage: R,
      error: k
    }), { searching: Qt, recommendationNotice: Zt, recommend: Jt, matchCatalog: en } = _e, de = T(() => Re.value || v.value), Qe = O(null), ye = T(() => !!ce.value?.id && (ce.value.status === "running" || Qe.value !== ce.value.id)), Ze = T(() => ye.value ? Ge.value.map((y) => ({ ...y, label: G(y.component) })) : []), ze = T(() => le.value.filter((y) => y.availability !== "unavailable")), tn = T(() => {
      if (de.value) return { label: "Installing…", icon: "tabler:loader-2", disabled: !0 };
      if (ye.value && Be.value) return { label: "Resume install", icon: "tabler:player-play", disabled: !1 };
      if (ye.value && Ee.value.length) return { label: "Retry failed", icon: "tabler:refresh", disabled: !1 };
      if (ze.value.length) {
        const y = ze.value.length;
        return { label: `Install ${y} package${y === 1 ? "" : "s"}`, icon: "tabler:download", disabled: !1 };
      }
      return { label: "Continue", icon: "tabler:arrow-right", disabled: p.value };
    });
    function ht(y) {
      const S = q(y);
      return S ? X(S).trim() : y;
    }
    function we(y) {
      de.value || (i.value = y, ce.value?.id && (Qe.value = ce.value.id));
    }
    async function nn() {
      de.value || (Qe.value = null, await Ce(), await Z.start(ze.value.map((y) => {
        const S = Pe.value.get(y.component.toLowerCase());
        return S?.length ? { component: y.component, parameters: S } : { component: y.component };
      })));
    }
    wt(xe, () => {
      ie();
    }), wt(Re, (y, S) => {
      S && !y && C.refreshSetups();
    });
    function on() {
      const y = wo(h.value, i.value);
      t("done", {
        status: xe.value === 0 && y.length === 0 ? "skipped" : "completed",
        installed_count: xe.value,
        ...y.length === 1 ? { profile: y[0] } : {},
        ...y.length ? { profiles: y } : {}
      });
    }
    function an() {
      ye.value && Be.value ? Z.resume() : ye.value && Ee.value.length ? Z.retry() : ze.value.length ? nn() : on();
    }
    function gt(y) {
      const S = K(y);
      return Ae.value.find((I) => I.component.toLowerCase() === S)?.source ?? null;
    }
    function sn(y) {
      return gt(y) !== null;
    }
    function rn(y) {
      const S = gt(y);
      return S !== null && S !== "extra";
    }
    function ln(y) {
      const S = y.trim().toLowerCase();
      S && (a.value = a.value.includes(S) ? a.value.filter((I) => I !== S) : [...a.value, S]);
    }
    function cn() {
      a.value = [];
    }
    function dn(y) {
      const S = y.trim().toLowerCase();
      S && (a.value = [S], s.value = "", d.value = "browse");
    }
    async function un() {
      await ve(), i.value = uo(h.value), Te.request(W.value.flatMap((y) => y.addons.flatMap((S) => S.needsModel ? [S.needsModel] : [])));
    }
    return hn(() => {
      un(), Z.refresh(), C.refreshSetups();
    }), gn(() => {
      _e.abort(), Te.abort();
    }), (y, S) => (l(), u("div", Gs, [
      f(k) || f(Z).error.value ? (l(), u("div", Ys, [
        B(f(M), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        c("span", null, w(f(k) || f(Z).error.value), 1)
      ])) : A("", !0),
      f(g) ? (l(), u("div", Xs, [
        B(f(M), {
          icon: "tabler:info-circle",
          "aria-hidden": "true"
        }),
        c("span", null, w(f(g)), 1)
      ])) : A("", !0),
      c("div", Qs, [
        c("div", Zs, [
          B(lo, {
            value: d.value,
            label: "Ways to choose modules",
            items: [
              { value: "offers", label: "What you want to do", count: W.value.length, controls: "obm-panel-offers" },
              { value: "connections", label: "Connect apps", count: He.value, controls: "obm-panel-connections" },
              { value: "browse", label: "Browse everything", controls: "obm-panel-browse" }
            ],
            "onUpdate:value": S[0] || (S[0] = (I) => d.value = I)
          }, null, 8, ["value", "items"]),
          ne(c("div", Js, [
            f(p) ? (l(), u("ul", ei, [
              (l(), u(_, null, D(4, (I) => c("li", {
                key: I,
                class: "obm-offer is-skeleton km-skel"
              })), 64))
            ])) : (l(), u("ul", ti, [
              (l(!0), u(_, null, D(W.value, (I) => (l(), be(Na, {
                key: I.id,
                profile: I,
                selection: i.value,
                installed: f(N),
                capabilities: f(re),
                disabled: de.value,
                onToggle: (Le) => we(f(bo)(i.value, I.id)),
                onAddon: (Le) => we(f(po)(i.value, I.id, Le)),
                onChoose: (Le, bn) => we(f(fo)(i.value, I.id, Le, bn))
              }, null, 8, ["profile", "selection", "installed", "capabilities", "disabled", "onToggle", "onAddon", "onChoose"]))), 128))
            ])),
            f(m) && Ne.value.length ? (l(), u("section", ni, [
              c("div", oi, [
                B(f(M), {
                  icon: "tabler:tags",
                  "aria-hidden": "true"
                }),
                S[6] || (S[6] = c("h3", null, "Explore by tag", -1)),
                S[7] || (S[7] = c("span", null, "Live from the catalog", -1))
              ]),
              c("div", ai, [
                (l(!0), u(_, null, D(Ne.value, (I) => (l(), u("button", {
                  key: I.tag,
                  type: "button",
                  class: "obm-tag-pill",
                  onClick: (Le) => dn(I.tag)
                }, [
                  c("span", null, w(I.label), 1),
                  c("span", ii, w(I.count), 1)
                ], 8, si))), 128))
              ])
            ])) : A("", !0)
          ], 512), [
            [Je, d.value === "offers"]
          ]),
          ne(c("div", ri, [
            B(Ua, {
              profiles: Se.value,
              selection: i.value,
              installed: f(N),
              disabled: de.value,
              onToggle: S[1] || (S[1] = (I) => we(f(ho)(i.value, I)))
            }, null, 8, ["profiles", "selection", "installed", "disabled"])
          ], 512), [
            [Je, d.value === "connections"]
          ]),
          ne(c("div", li, [
            B(ms, {
              prompt: o.value,
              "onUpdate:prompt": S[2] || (S[2] = (I) => o.value = I),
              query: s.value,
              "onUpdate:query": S[3] || (S[3] = (I) => s.value = I),
              groups: f(se),
              tags: f(ae),
              "selected-tags": a.value,
              "catalog-error": f(b),
              "result-count": f(Q),
              ready: f(m),
              searching: f(Qt),
              "can-recommend": f(te).length > 0,
              notice: f(Zt),
              disabled: de.value,
              "is-picked": sn,
              "picked-elsewhere": rn,
              onRecommend: f(Jt),
              onMatchCatalog: f(en),
              onToggle: S[4] || (S[4] = (I) => we(f(go)(i.value, f(X)(I)))),
              onToggleTag: ln,
              onClearTags: cn
            }, null, 8, ["prompt", "query", "groups", "tags", "selected-tags", "catalog-error", "result-count", "ready", "searching", "can-recommend", "notice", "disabled", "onRecommend", "onMatchCatalog"])
          ], 512), [
            [Je, d.value === "browse"]
          ]),
          c("div", ci, [
            c("button", {
              type: "button",
              class: "obm-back",
              onClick: S[5] || (S[5] = (I) => f(t)("back", void 0))
            }, "‹ Back")
          ])
        ]),
        B(Hs, {
          included: We.value.map((I) => I.title),
          rows: le.value,
          checking: !f(m),
          notice: f(b),
          running: de.value,
          interrupted: ye.value && f(Be),
          ledger: Ze.value,
          completed: Ze.value.filter((I) => I.status === "installed").length,
          total: Ze.value.length,
          action: tn.value,
          setups: f(x),
          "setup-error": f(z),
          "finishing-setups": f(L),
          "can-finish-setups": f(Ye).length > 0,
          onAction: an,
          onOpenModules: f(Z).openModules,
          onFinishSetups: f(Xe)
        }, null, 8, ["included", "rows", "checking", "notice", "running", "interrupted", "ledger", "completed", "total", "action", "setups", "setup-error", "finishing-setups", "can-finish-setups", "onOpenModules", "onFinishSetups"])
      ])
    ]));
  }
});
export {
  hi as default
};
//# sourceMappingURL=OnboardRecommendations-4vFVsgGL.js.map
