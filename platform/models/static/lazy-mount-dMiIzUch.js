import { B as Q, R as We, s as se, f as be, k as $t, b as G, Q as le, z as pe, a as Ze, c as ke, T as Ct, C as St, K as de, v as xt, V as ze, L as Tt, d as ee, e as Bt, U as Lt, I as Ve, g as _t, h as Pt, r as qe, i as Et, j as At, x as ge, m as Ot, u as It, P as Dt } from "./wc-runtime-DYOSFvWw.js";
import { mergeProps as B, resolveDirective as Be, withDirectives as M, openBlock as r, createBlock as S, resolveDynamicComponent as ne, withCtx as T, renderSlot as A, normalizeClass as V, createElementBlock as c, createElementVNode as l, createCommentVNode as k, defineComponent as O, unref as i, createVNode as y, Fragment as j, renderList as U, createTextVNode as L, toDisplayString as h, getCurrentInstance as Ft, computed as $, createSlots as Je, resolveComponent as Re, Transition as zt, normalizeStyle as Vt, ref as I, onMounted as Rt, onBeforeUnmount as Nt, watch as Le, nextTick as jt, reactive as Kt, toRef as Mt } from "vue";
import { host as Ne } from "@wippy-fe/proxy";
import { Icon as F } from "@iconify/vue";
import { s as _e, _ as Pe, a as Ee, e as Ut, b as Ht, i as Wt, c as Zt } from "./ProviderProfileEditor.vue_vue_type_script_setup_true_lang-fPIC5aAP.js";
import { s as qt, p as Jt, h as Gt, a as Qt, b as Xt, m as Ae, o as Yt, c as en, d as tn, f as ce, _ as ue, i as je, e as Ke, u as nn, g as Me, j as an, k as on, l as rn, n as sn } from "./useModelsApi-BcU-aJ7Q.js";
var ln = {
  root: function(t) {
    var n = t.instance, a = t.props;
    return ["p-tab", {
      "p-tab-active": n.active,
      "p-disabled": a.disabled
    }];
  }
}, dn = Q.extend({
  name: "tab",
  classes: ln
}), cn = {
  name: "BaseTab",
  extends: se,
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
}, Ge = {
  name: "Tab",
  extends: cn,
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
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1, a = n ? t : t.nextElementSibling;
      return a ? le(a, "data-p-disabled") || le(a, "data-pc-section") === "activebar" ? this.findNextTab(a) : pe(a, '[data-pc-name="tab"]') : null;
    },
    findPrevTab: function(t) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1, a = n ? t : t.previousElementSibling;
      return a ? le(a, "data-p-disabled") || le(a, "data-pc-section") === "activebar" ? this.findPrevTab(a) : pe(a, '[data-pc-name="tab"]') : null;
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
      G(n), this.scrollInView(n);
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
      return $t((t = this.$pcTabs) === null || t === void 0 ? void 0 : t.d_value, this.value);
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
      return B(this.asAttrs, this.a11yAttrs, this.ptmi("root", this.ptParams));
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
      return be({
        active: this.active
      });
    }
  },
  directives: {
    ripple: We
  }
};
function un(e, t, n, a, s, o) {
  var p = Be("ripple");
  return e.asChild ? A(e.$slots, "default", {
    key: 1,
    dataP: o.dataP,
    class: V(e.cx("root")),
    active: o.active,
    a11yAttrs: o.a11yAttrs,
    onClick: o.onClick
  }) : M((r(), S(ne(e.as), B({
    key: 0,
    class: e.cx("root"),
    "data-p": o.dataP,
    onClick: o.onClick
  }, o.attrs), {
    default: T(function() {
      return [A(e.$slots, "default")];
    }),
    _: 3
  }, 16, ["class", "data-p", "onClick"])), [[p]]);
}
Ge.render = un;
var Qe = {
  name: "ChevronLeftIcon",
  extends: Ze
};
function pn(e) {
  return mn(e) || vn(e) || fn(e) || bn();
}
function bn() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function fn(e, t) {
  if (e) {
    if (typeof e == "string") return Se(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Se(e, t) : void 0;
  }
}
function vn(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function mn(e) {
  if (Array.isArray(e)) return Se(e);
}
function Se(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
  return a;
}
function hn(e, t, n, a, s, o) {
  return r(), c("svg", B({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), pn(t[0] || (t[0] = [l("path", {
    d: "M9.61296 13C9.50997 13.0005 9.40792 12.9804 9.3128 12.9409C9.21767 12.9014 9.13139 12.8433 9.05902 12.7701L3.83313 7.54416C3.68634 7.39718 3.60388 7.19795 3.60388 6.99022C3.60388 6.78249 3.68634 6.58325 3.83313 6.43628L9.05902 1.21039C9.20762 1.07192 9.40416 0.996539 9.60724 1.00012C9.81032 1.00371 10.0041 1.08597 10.1477 1.22959C10.2913 1.37322 10.3736 1.56698 10.3772 1.77005C10.3808 1.97313 10.3054 2.16968 10.1669 2.31827L5.49496 6.99022L10.1669 11.6622C10.3137 11.8091 10.3962 12.0084 10.3962 12.2161C10.3962 12.4238 10.3137 12.6231 10.1669 12.7701C10.0945 12.8433 10.0083 12.9014 9.91313 12.9409C9.81801 12.9804 9.71596 13.0005 9.61296 13Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Qe.render = hn;
var Xe = {
  name: "ChevronRightIcon",
  extends: Ze
};
function yn(e) {
  return $n(e) || wn(e) || gn(e) || kn();
}
function kn() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function gn(e, t) {
  if (e) {
    if (typeof e == "string") return xe(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? xe(e, t) : void 0;
  }
}
function wn(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function $n(e) {
  if (Array.isArray(e)) return xe(e);
}
function xe(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
  return a;
}
function Cn(e, t, n, a, s, o) {
  return r(), c("svg", B({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), yn(t[0] || (t[0] = [l("path", {
    d: "M4.38708 13C4.28408 13.0005 4.18203 12.9804 4.08691 12.9409C3.99178 12.9014 3.9055 12.8433 3.83313 12.7701C3.68634 12.6231 3.60388 12.4238 3.60388 12.2161C3.60388 12.0084 3.68634 11.8091 3.83313 11.6622L8.50507 6.99022L3.83313 2.31827C3.69467 2.16968 3.61928 1.97313 3.62287 1.77005C3.62645 1.56698 3.70872 1.37322 3.85234 1.22959C3.99596 1.08597 4.18972 1.00371 4.3928 1.00012C4.59588 0.996539 4.79242 1.07192 4.94102 1.21039L10.1669 6.43628C10.3137 6.58325 10.3962 6.78249 10.3962 6.99022C10.3962 7.19795 10.3137 7.39718 10.1669 7.54416L4.94102 12.7701C4.86865 12.8433 4.78237 12.9014 4.68724 12.9409C4.59212 12.9804 4.49007 13.0005 4.38708 13Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Xe.render = Cn;
var Sn = {
  root: "p-tablist",
  content: "p-tablist-content p-tablist-viewport",
  tabList: "p-tablist-tab-list",
  activeBar: "p-tablist-active-bar",
  prevButton: "p-tablist-prev-button p-tablist-nav-button",
  nextButton: "p-tablist-next-button p-tablist-nav-button"
}, xn = Q.extend({
  name: "tablist",
  classes: Sn
}), Tn = {
  name: "BaseTabList",
  extends: se,
  props: {},
  style: xn,
  provide: function() {
    return {
      $pcTabList: this,
      $parentInstance: this
    };
  }
}, Ye = {
  name: "TabList",
  extends: Tn,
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
      var t = this.$refs.content, n = this.getVisibleButtonWidths(), a = ke(t) - n, s = Math.abs(t.scrollLeft), o = a * 0.8, p = s - o, f = Math.max(p, 0);
      t.scrollLeft = ze(t) ? -1 * f : f;
    },
    onNextButtonClick: function() {
      var t = this.$refs.content, n = this.getVisibleButtonWidths(), a = ke(t) - n, s = Math.abs(t.scrollLeft), o = a * 0.8, p = s + o, f = t.scrollWidth - a, b = Math.min(p, f);
      t.scrollLeft = ze(t) ? -1 * b : b;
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
      var n = this.$refs.content, a = pe(n, '[data-pc-name="tab"][data-p-active="true"]');
      a && (this.inkBarObserver = new ResizeObserver(function() {
        return t.updateInkBar();
      }), this.inkBarObserver.observe(a));
    },
    unbindInkBarObserver: function() {
      var t;
      (t = this.inkBarObserver) === null || t === void 0 || t.disconnect(), this.inkBarObserver = void 0;
    },
    updateInkBar: function() {
      var t = this.$refs, n = t.content, a = t.inkbar, s = t.tabs;
      if (a) {
        var o = pe(n, '[data-pc-name="tab"][data-p-active="true"]');
        this.$pcTabs.isVertical() ? (a.style.height = St(o) + "px", a.style.top = de(o).top - de(s).top + "px") : (a.style.width = xt(o) + "px", a.style.left = de(o).left - de(s).left + "px");
      }
    },
    updateButtonState: function() {
      var t = this.$refs, n = t.list, a = t.content, s = a.scrollTop, o = a.scrollWidth, p = a.scrollHeight, f = a.offsetWidth, b = a.offsetHeight, g = Math.abs(a.scrollLeft), C = [ke(a), Ct(a)], v = C[0], u = C[1];
      this.$pcTabs.isVertical() ? (this.isPrevButtonEnabled = s !== 0, this.isNextButtonEnabled = n.offsetHeight >= b && parseInt(s) !== p - u) : (this.isPrevButtonEnabled = g !== 0, this.isNextButtonEnabled = n.offsetWidth >= f && parseInt(g) !== o - v);
    },
    getVisibleButtonWidths: function() {
      var t = this.$refs, n = t.prevButton, a = t.nextButton, s = 0;
      return this.showNavigators && (s = (n?.offsetWidth || 0) + (a?.offsetWidth || 0)), s;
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
      return be({
        scrollable: this.$pcTabs.scrollable
      });
    }
  },
  components: {
    ChevronLeftIcon: Qe,
    ChevronRightIcon: Xe
  },
  directives: {
    ripple: We
  }
}, Bn = ["data-p"], Ln = ["aria-label", "tabindex"], _n = ["data-p"], Pn = ["aria-orientation"], En = ["aria-label", "tabindex"];
function An(e, t, n, a, s, o) {
  var p = Be("ripple");
  return r(), c("div", B({
    ref: "list",
    class: e.cx("root"),
    "data-p": o.dataP
  }, e.ptmi("root")), [o.showNavigators && s.isPrevButtonEnabled ? M((r(), c("button", B({
    key: 0,
    ref: "prevButton",
    type: "button",
    class: e.cx("prevButton"),
    "aria-label": o.prevButtonAriaLabel,
    tabindex: o.$pcTabs.tabindex,
    onClick: t[0] || (t[0] = function() {
      return o.onPrevButtonClick && o.onPrevButtonClick.apply(o, arguments);
    })
  }, e.ptm("prevButton"), {
    "data-pc-group-section": "navigator"
  }), [(r(), S(ne(o.templates.previcon || "ChevronLeftIcon"), B({
    "aria-hidden": "true"
  }, e.ptm("prevIcon")), null, 16))], 16, Ln)), [[p]]) : k("", !0), l("div", B({
    ref: "content",
    class: e.cx("content"),
    onScroll: t[1] || (t[1] = function() {
      return o.onScroll && o.onScroll.apply(o, arguments);
    }),
    "data-p": o.dataP
  }, e.ptm("content")), [l("div", B({
    ref: "tabs",
    class: e.cx("tabList"),
    role: "tablist",
    "aria-orientation": o.$pcTabs.orientation || "horizontal"
  }, e.ptm("tabList")), [A(e.$slots, "default"), l("span", B({
    ref: "inkbar",
    class: e.cx("activeBar"),
    role: "presentation",
    "aria-hidden": "true"
  }, e.ptm("activeBar")), null, 16)], 16, Pn)], 16, _n), o.showNavigators && s.isNextButtonEnabled ? M((r(), c("button", B({
    key: 1,
    ref: "nextButton",
    type: "button",
    class: e.cx("nextButton"),
    "aria-label": o.nextButtonAriaLabel,
    tabindex: o.$pcTabs.tabindex,
    onClick: t[2] || (t[2] = function() {
      return o.onNextButtonClick && o.onNextButtonClick.apply(o, arguments);
    })
  }, e.ptm("nextButton"), {
    "data-pc-group-section": "navigator"
  }), [(r(), S(ne(o.templates.nexticon || "ChevronRightIcon"), B({
    "aria-hidden": "true"
  }, e.ptm("nextIcon")), null, 16))], 16, En)), [[p]]) : k("", !0)], 16, Bn);
}
Ye.render = An;
var On = `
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
`, In = {
  root: function(t) {
    var n = t.props;
    return ["p-tabs p-component", {
      "p-tabs-scrollable": n.scrollable
    }];
  }
}, Dn = Q.extend({
  name: "tabs",
  style: On,
  classes: In
}), Fn = {
  name: "BaseTabs",
  extends: se,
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
  style: Dn,
  provide: function() {
    return {
      $pcTabs: this,
      $parentInstance: this
    };
  }
}, et = {
  name: "Tabs",
  extends: Fn,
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
function zn(e, t, n, a, s, o) {
  return r(), c("div", B({
    class: e.cx("root")
  }, e.ptmi("root")), [A(e.$slots, "default")], 16);
}
et.render = zn;
const Vn = {
  key: 0,
  class: "kx-system-tab-count"
}, Rn = /* @__PURE__ */ O({
  __name: "SystemTabs",
  props: {
    value: {},
    label: {},
    items: {}
  },
  emits: ["update:value"],
  setup(e) {
    return (t, n) => (r(), S(i(et), {
      class: "kx-system-tabs",
      "data-kx-separator": "surface",
      value: e.value,
      "onUpdate:value": n[0] || (n[0] = (a) => t.$emit("update:value", String(a)))
    }, {
      default: T(() => [
        y(i(Ye), {
          pt: { tabList: { "aria-label": e.label } }
        }, {
          default: T(() => [
            (r(!0), c(j, null, U(e.items, (a) => (r(), S(i(Ge), B({
              key: a.value,
              value: a.value
            }, { ref_for: !0 }, a.controls ? { "aria-controls": a.controls } : {}), {
              default: T(() => [
                L(h(a.label), 1),
                a.count !== void 0 ? (r(), c("b", Vn, h(a.count), 1)) : k("", !0)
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
}), Nn = { class: "kx-shell" }, jn = { class: "kx-rail" }, Kn = { class: "kx-main" }, Mn = /* @__PURE__ */ O({
  __name: "Shell",
  setup(e) {
    return (t, n) => (r(), c("div", Nn, [
      l("aside", jn, [
        A(t.$slots, "rail")
      ]),
      l("main", Kn, [
        A(t.$slots, "default")
      ])
    ]));
  }
}), Un = { class: "kx-railhead" }, Hn = { class: "kx-railhead-title" }, Wn = { key: 0 }, Zn = { class: "kx-railhead-acts" }, qn = /* @__PURE__ */ O({
  __name: "RailHeader",
  props: {
    title: {},
    count: {}
  },
  setup(e) {
    return (t, n) => (r(), c("div", Un, [
      l("span", Hn, [
        L(h(e.title), 1),
        e.count !== void 0 ? (r(), c("b", Wn, h(e.count), 1)) : k("", !0)
      ]),
      l("div", Zn, [
        A(t.$slots, "actions")
      ])
    ]));
  }
}), z = /* @__PURE__ */ O({
  __name: "IconButton",
  props: {
    icon: {},
    label: {},
    active: { type: Boolean },
    disabled: { type: Boolean },
    variant: { default: "plain" },
    severity: {},
    size: { default: "md" },
    spin: { type: Boolean }
  },
  emits: ["click"],
  setup(e, { emit: t }) {
    const n = e, a = t, s = Ft(), o = $(
      () => Object.prototype.hasOwnProperty.call(s?.vnode.props ?? {}, "active")
    ), p = $(() => {
      if (n.severity) return n.severity;
      if (n.variant === "danger") return "danger";
      if (n.variant === "bordered") return "secondary";
    }), f = $(
      () => n.size === "sm" ? "small" : n.size === "lg" ? "large" : void 0
    );
    return (b, g) => (r(), S(i(_e), {
      severity: p.value,
      text: e.variant !== "bordered" && !e.active,
      outlined: e.variant === "bordered",
      size: f.value,
      loading: e.spin,
      disabled: e.disabled || e.spin,
      pt: {
        root: {
          "aria-label": e.label,
          "aria-pressed": o.value ? String(e.active) : void 0,
          title: e.label
        }
      },
      onClick: g[0] || (g[0] = (C) => a("click"))
    }, {
      icon: T(() => [
        y(i(F), {
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ]),
      _: 1
    }, 8, ["severity", "text", "outlined", "size", "loading", "disabled", "pt"]));
  }
}), Jn = { class: "km-search" }, Gn = ["value", "placeholder"], Qn = /* @__PURE__ */ O({
  __name: "SearchField",
  props: {
    modelValue: {},
    placeholder: {}
  },
  emits: ["update:modelValue"],
  setup(e, { emit: t }) {
    const n = t;
    return (a, s) => (r(), c("div", Jn, [
      y(i(F), {
        icon: "tabler:search",
        class: "km-search-ico",
        "aria-hidden": "true"
      }),
      l("input", {
        class: "km-search-input",
        value: e.modelValue,
        placeholder: e.placeholder || "Search",
        onInput: s[0] || (s[0] = (o) => n("update:modelValue", o.target.value))
      }, null, 40, Gn),
      e.modelValue ? (r(), c("button", {
        key: 0,
        class: "km-search-clear",
        "aria-label": "Clear search",
        onClick: s[1] || (s[1] = (o) => n("update:modelValue", ""))
      }, [
        y(i(F), {
          icon: "tabler:x",
          "aria-hidden": "true"
        })
      ])) : k("", !0)
    ]));
  }
});
var Xn = `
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
`, Yn = {
  root: function(t) {
    var n = t.props;
    return ["p-tag p-component", {
      "p-tag-info": n.severity === "info",
      "p-tag-success": n.severity === "success",
      "p-tag-warn": n.severity === "warn",
      "p-tag-danger": n.severity === "danger",
      "p-tag-secondary": n.severity === "secondary",
      "p-tag-contrast": n.severity === "contrast",
      "p-tag-rounded": n.rounded
    }];
  },
  icon: "p-tag-icon",
  label: "p-tag-label"
}, ea = Q.extend({
  name: "tag",
  style: Xn,
  classes: Yn
}), ta = {
  name: "BaseTag",
  extends: se,
  props: {
    value: null,
    severity: null,
    rounded: Boolean,
    icon: String
  },
  style: ea,
  provide: function() {
    return {
      $pcTag: this,
      $parentInstance: this
    };
  }
};
function ae(e) {
  "@babel/helpers - typeof";
  return ae = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, ae(e);
}
function na(e, t, n) {
  return (t = aa(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function aa(e) {
  var t = oa(e, "string");
  return ae(t) == "symbol" ? t : t + "";
}
function oa(e, t) {
  if (ae(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var a = n.call(e, t);
    if (ae(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var tt = {
  name: "Tag",
  extends: ta,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return be(na({
        rounded: this.rounded
      }, this.severity, this.severity));
    }
  }
}, ia = ["data-p"];
function ra(e, t, n, a, s, o) {
  return r(), c("span", B({
    class: e.cx("root"),
    "data-p": o.dataP
  }, e.ptmi("root")), [e.$slots.icon ? (r(), S(ne(e.$slots.icon), B({
    key: 0,
    class: e.cx("icon")
  }, e.ptm("icon")), null, 16, ["class"])) : e.icon ? (r(), c("span", B({
    key: 1,
    class: [e.cx("icon"), e.icon]
  }, e.ptm("icon")), null, 16)) : k("", !0), e.value != null || e.$slots.default ? A(e.$slots, "default", {
    key: 2
  }, function() {
    return [l("span", B({
      class: e.cx("label")
    }, e.ptm("label")), h(e.value), 17)];
  }) : k("", !0)], 16, ia);
}
tt.render = ra;
const sa = {
  key: 0,
  class: "km-pill-dot",
  "aria-hidden": "true"
}, q = /* @__PURE__ */ O({
  __name: "Pill",
  props: {
    severity: { default: "secondary" },
    dot: { type: Boolean },
    icon: {}
  },
  setup(e) {
    return (t, n) => (r(), S(i(tt), {
      severity: e.severity || void 0,
      class: "km-pill kx-tag-sm"
    }, {
      default: T(() => [
        e.dot ? (r(), c("span", sa)) : e.icon ? (r(), S(i(F), {
          key: 1,
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])) : k("", !0),
        A(t.$slots, "default")
      ]),
      _: 3
    }, 8, ["severity"]));
  }
}), la = ["role"], da = { class: "kx-empty-title" }, ca = {
  key: 0,
  class: "kx-empty-sub"
}, Te = /* @__PURE__ */ O({
  __name: "EmptyState",
  props: {
    icon: {},
    title: {},
    hint: {},
    cta: {},
    ctaIcon: {},
    tone: {}
  },
  emits: ["cta"],
  setup(e) {
    return (t, n) => (r(), c("div", {
      class: "kx-empty",
      role: e.tone === "error" ? "alert" : void 0
    }, [
      l("div", {
        class: V(["kx-empty-ico", e.tone])
      }, [
        y(i(F), {
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ], 2),
      l("div", da, h(e.title), 1),
      e.hint || t.$slots.hint ? (r(), c("p", ca, [
        A(t.$slots, "hint", {}, () => [
          L(h(e.hint), 1)
        ])
      ])) : k("", !0),
      e.cta ? (r(), S(i(_e), {
        key: 1,
        label: e.cta,
        onClick: n[0] || (n[0] = (a) => t.$emit("cta"))
      }, Je({ _: 2 }, [
        e.ctaIcon ? {
          name: "icon",
          fn: T(({ class: a }) => [
            y(i(F), {
              icon: e.ctaIcon,
              class: V(a),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : k("", !0)
    ], 8, la));
  }
});
var ua = Q.extend({
  name: "focustrap-directive"
}), pa = Bt.extend({
  style: ua
});
function oe(e) {
  "@babel/helpers - typeof";
  return oe = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, oe(e);
}
function Ue(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    t && (a = a.filter(function(s) {
      return Object.getOwnPropertyDescriptor(e, s).enumerable;
    })), n.push.apply(n, a);
  }
  return n;
}
function He(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Ue(Object(n), !0).forEach(function(a) {
      ba(e, a, n[a]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Ue(Object(n)).forEach(function(a) {
      Object.defineProperty(e, a, Object.getOwnPropertyDescriptor(n, a));
    });
  }
  return e;
}
function ba(e, t, n) {
  return (t = fa(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function fa(e) {
  var t = va(e, "string");
  return oe(t) == "symbol" ? t : t + "";
}
function va(e, t) {
  if (oe(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var a = n.call(e, t);
    if (oe(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var ma = pa.extend("focustrap", {
  mounted: function(t, n) {
    var a = n.value || {}, s = a.disabled;
    s || (this.createHiddenFocusableElements(t, n), this.bind(t, n), this.autoElementFocus(t, n)), t.setAttribute("data-pd-focustrap", !0), this.$el = t;
  },
  updated: function(t, n) {
    var a = n.value || {}, s = a.disabled;
    s && this.unbind(t);
  },
  unmounted: function(t) {
    this.unbind(t);
  },
  methods: {
    getComputedSelector: function(t) {
      return ':not(.p-hidden-focusable):not([data-p-hidden-focusable="true"])'.concat(t ?? "");
    },
    bind: function(t, n) {
      var a = this, s = n.value || {}, o = s.onFocusIn, p = s.onFocusOut;
      t.$_pfocustrap_mutationobserver = new MutationObserver(function(f) {
        f.forEach(function(b) {
          if (b.type === "childList" && !t.contains(document.activeElement)) {
            var g = function(v) {
              var u = Ve(v) ? Ve(v, a.getComputedSelector(t.$_pfocustrap_focusableselector)) ? v : ee(t, a.getComputedSelector(t.$_pfocustrap_focusableselector)) : ee(v);
              return _t(u) ? u : v.nextSibling && g(v.nextSibling);
            };
            G(g(b.nextSibling));
          }
        });
      }), t.$_pfocustrap_mutationobserver.disconnect(), t.$_pfocustrap_mutationobserver.observe(t, {
        childList: !0
      }), t.$_pfocustrap_focusinlistener = function(f) {
        return o && o(f);
      }, t.$_pfocustrap_focusoutlistener = function(f) {
        return p && p(f);
      }, t.addEventListener("focusin", t.$_pfocustrap_focusinlistener), t.addEventListener("focusout", t.$_pfocustrap_focusoutlistener);
    },
    unbind: function(t) {
      t.$_pfocustrap_mutationobserver && t.$_pfocustrap_mutationobserver.disconnect(), t.$_pfocustrap_focusinlistener && t.removeEventListener("focusin", t.$_pfocustrap_focusinlistener) && (t.$_pfocustrap_focusinlistener = null), t.$_pfocustrap_focusoutlistener && t.removeEventListener("focusout", t.$_pfocustrap_focusoutlistener) && (t.$_pfocustrap_focusoutlistener = null);
    },
    autoFocus: function(t) {
      this.autoElementFocus(this.$el, {
        value: He(He({}, t), {}, {
          autoFocus: !0
        })
      });
    },
    autoElementFocus: function(t, n) {
      var a = n.value || {}, s = a.autoFocusSelector, o = s === void 0 ? "" : s, p = a.firstFocusableSelector, f = p === void 0 ? "" : p, b = a.autoFocus, g = b === void 0 ? !1 : b, C = ee(t, "[autofocus]".concat(this.getComputedSelector(o)));
      g && !C && (C = ee(t, this.getComputedSelector(f))), G(C);
    },
    onFirstHiddenElementFocus: function(t) {
      var n, a = t.currentTarget, s = t.relatedTarget, o = s === a.$_pfocustrap_lasthiddenfocusableelement || !((n = this.$el) !== null && n !== void 0 && n.contains(s)) ? ee(a.parentElement, this.getComputedSelector(a.$_pfocustrap_focusableselector)) : a.$_pfocustrap_lasthiddenfocusableelement;
      G(o);
    },
    onLastHiddenElementFocus: function(t) {
      var n, a = t.currentTarget, s = t.relatedTarget, o = s === a.$_pfocustrap_firsthiddenfocusableelement || !((n = this.$el) !== null && n !== void 0 && n.contains(s)) ? Tt(a.parentElement, this.getComputedSelector(a.$_pfocustrap_focusableselector)) : a.$_pfocustrap_firsthiddenfocusableelement;
      G(o);
    },
    createHiddenFocusableElements: function(t, n) {
      var a = this, s = n.value || {}, o = s.tabIndex, p = o === void 0 ? 0 : o, f = s.firstFocusableSelector, b = f === void 0 ? "" : f, g = s.lastFocusableSelector, C = g === void 0 ? "" : g, v = function(P) {
        return Lt("span", {
          class: "p-hidden-accessible p-hidden-focusable",
          tabIndex: p,
          role: "presentation",
          "aria-hidden": !0,
          "data-p-hidden-accessible": !0,
          "data-p-hidden-focusable": !0,
          onFocus: P?.bind(a)
        });
      }, u = v(this.onFirstHiddenElementFocus), _ = v(this.onLastHiddenElementFocus);
      u.$_pfocustrap_lasthiddenfocusableelement = _, u.$_pfocustrap_focusableselector = b, u.setAttribute("data-pc-section", "firstfocusableelement"), _.$_pfocustrap_firsthiddenfocusableelement = u, _.$_pfocustrap_focusableselector = C, _.setAttribute("data-pc-section", "lastfocusableelement"), t.prepend(u), t.append(_);
    }
  }
});
function ha() {
  Et({
    variableName: qe("scrollbar.width").name
  });
}
function ya() {
  Pt({
    variableName: qe("scrollbar.width").name
  });
}
var ka = `
    .p-drawer {
        display: flex;
        flex-direction: column;
        transform: translate3d(0px, 0px, 0px);
        position: relative;
        transition: transform 0.3s;
        background: dt('drawer.background');
        color: dt('drawer.color');
        border-style: solid;
        border-color: dt('drawer.border.color');
        box-shadow: dt('drawer.shadow');
    }

    .p-drawer-content {
        overflow-y: auto;
        flex-grow: 1;
        padding: dt('drawer.content.padding');
    }

    .p-drawer-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-shrink: 0;
        padding: dt('drawer.header.padding');
    }

    .p-drawer-footer {
        padding: dt('drawer.footer.padding');
    }

    .p-drawer-title {
        font-weight: dt('drawer.title.font.weight');
        font-size: dt('drawer.title.font.size');
    }

    .p-drawer-full .p-drawer {
        transition: none;
        transform: none;
        width: 100vw !important;
        height: 100vh !important;
        max-height: 100%;
        top: 0px !important;
        left: 0px !important;
        border-width: 1px;
    }

    .p-drawer-left .p-drawer-enter-active {
        animation: p-animate-drawer-enter-left 0.5s cubic-bezier(0.32, 0.72, 0, 1);
    }
    .p-drawer-left .p-drawer-leave-active {
        animation: p-animate-drawer-leave-left 0.5s cubic-bezier(0.32, 0.72, 0, 1);
    }

    .p-drawer-right .p-drawer-enter-active {
        animation: p-animate-drawer-enter-right 0.5s cubic-bezier(0.32, 0.72, 0, 1);
    }
    .p-drawer-right .p-drawer-leave-active {
        animation: p-animate-drawer-leave-right 0.5s cubic-bezier(0.32, 0.72, 0, 1);
    }

    .p-drawer-top .p-drawer-enter-active {
        animation: p-animate-drawer-enter-top 0.5s cubic-bezier(0.32, 0.72, 0, 1);
    }
    .p-drawer-top .p-drawer-leave-active {
        animation: p-animate-drawer-leave-top 0.5s cubic-bezier(0.32, 0.72, 0, 1);
    }

    .p-drawer-bottom .p-drawer-enter-active {
        animation: p-animate-drawer-enter-bottom 0.5s cubic-bezier(0.32, 0.72, 0, 1);
    }
    .p-drawer-bottom .p-drawer-leave-active {
        animation: p-animate-drawer-leave-bottom 0.5s cubic-bezier(0.32, 0.72, 0, 1);
    }

    .p-drawer-full .p-drawer-enter-active {
        animation: p-animate-drawer-enter-full 0.5s cubic-bezier(0.32, 0.72, 0, 1);
    }
    .p-drawer-full .p-drawer-leave-active {
        animation: p-animate-drawer-leave-full 0.5s cubic-bezier(0.32, 0.72, 0, 1);
    }
    
    .p-drawer-left .p-drawer {
        width: 20rem;
        height: 100%;
        border-inline-end-width: 1px;
    }

    .p-drawer-right .p-drawer {
        width: 20rem;
        height: 100%;
        border-inline-start-width: 1px;
    }

    .p-drawer-top .p-drawer {
        height: 10rem;
        width: 100%;
        border-block-end-width: 1px;
    }

    .p-drawer-bottom .p-drawer {
        height: 10rem;
        width: 100%;
        border-block-start-width: 1px;
    }

    .p-drawer-left .p-drawer-content,
    .p-drawer-right .p-drawer-content,
    .p-drawer-top .p-drawer-content,
    .p-drawer-bottom .p-drawer-content {
        width: 100%;
        height: 100%;
    }

    .p-drawer-open {
        display: flex;
    }

    .p-drawer-mask:dir(rtl) {
        flex-direction: row-reverse;
    }

    @keyframes p-animate-drawer-enter-left {
        from {
            transform: translate3d(-100%, 0px, 0px);
        }
    }

    @keyframes p-animate-drawer-leave-left {
        to {
            transform: translate3d(-100%, 0px, 0px);
        }
    }

    @keyframes p-animate-drawer-enter-right {
        from {
            transform: translate3d(100%, 0px, 0px);
        }
    }

    @keyframes p-animate-drawer-leave-right {
        to {
            transform: translate3d(100%, 0px, 0px);
        }
    }

    @keyframes p-animate-drawer-enter-top {
        from {
            transform: translate3d(0px, -100%, 0px);
        }
    }

    @keyframes p-animate-drawer-leave-top {
        to {
            transform: translate3d(0px, -100%, 0px);
        }
    }

    @keyframes p-animate-drawer-enter-bottom {
        from {
            transform: translate3d(0px, 100%, 0px);
        }
    }

    @keyframes p-animate-drawer-leave-bottom {
        to {
            transform: translate3d(0px, 100%, 0px);
        }
    }

    @keyframes p-animate-drawer-enter-full {
        from {
            opacity: 0;
            transform: scale(0.93);
        }
    }

    @keyframes p-animate-drawer-leave-full {
        to {
            opacity: 0;
            transform: scale(0.93);
        }
    }
`, ga = {
  mask: function(t) {
    var n = t.position, a = t.modal;
    return {
      position: "fixed",
      height: "100%",
      width: "100%",
      left: 0,
      top: 0,
      display: "flex",
      justifyContent: n === "left" ? "flex-start" : n === "right" ? "flex-end" : "center",
      alignItems: n === "top" ? "flex-start" : n === "bottom" ? "flex-end" : "center",
      pointerEvents: a ? "auto" : "none"
    };
  },
  root: {
    pointerEvents: "auto"
  }
}, wa = {
  mask: function(t) {
    var n = t.instance, a = t.props, s = ["left", "right", "top", "bottom"], o = s.find(function(p) {
      return p === a.position;
    });
    return ["p-drawer-mask", {
      "p-overlay-mask p-overlay-mask-enter-active": a.modal,
      "p-drawer-open": n.containerVisible,
      "p-drawer-full": n.fullScreen
    }, o ? "p-drawer-".concat(o) : ""];
  },
  root: function(t) {
    var n = t.instance;
    return ["p-drawer p-component", {
      "p-drawer-full": n.fullScreen
    }];
  },
  header: "p-drawer-header",
  title: "p-drawer-title",
  pcCloseButton: "p-drawer-close-button",
  content: "p-drawer-content",
  footer: "p-drawer-footer"
}, $a = Q.extend({
  name: "drawer",
  style: ka,
  classes: wa,
  inlineStyles: ga
}), Ca = {
  name: "BaseDrawer",
  extends: se,
  props: {
    visible: {
      type: Boolean,
      default: !1
    },
    position: {
      type: String,
      default: "left"
    },
    header: {
      type: null,
      default: null
    },
    baseZIndex: {
      type: Number,
      default: 0
    },
    autoZIndex: {
      type: Boolean,
      default: !0
    },
    dismissable: {
      type: Boolean,
      default: !0
    },
    showCloseIcon: {
      type: Boolean,
      default: !0
    },
    closeButtonProps: {
      type: Object,
      default: function() {
        return {
          severity: "secondary",
          text: !0,
          rounded: !0
        };
      }
    },
    closeIcon: {
      type: String,
      default: void 0
    },
    modal: {
      type: Boolean,
      default: !0
    },
    blockScroll: {
      type: Boolean,
      default: !1
    },
    closeOnEscape: {
      type: Boolean,
      default: !0
    }
  },
  style: $a,
  provide: function() {
    return {
      $pcDrawer: this,
      $parentInstance: this
    };
  }
};
function ie(e) {
  "@babel/helpers - typeof";
  return ie = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, ie(e);
}
function we(e, t, n) {
  return (t = Sa(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function Sa(e) {
  var t = xa(e, "string");
  return ie(t) == "symbol" ? t : t + "";
}
function xa(e, t) {
  if (ie(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var a = n.call(e, t);
    if (ie(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var nt = {
  name: "Drawer",
  extends: Ca,
  inheritAttrs: !1,
  emits: ["update:visible", "show", "after-show", "hide", "after-hide", "before-hide"],
  data: function() {
    return {
      containerVisible: this.visible
    };
  },
  container: null,
  mask: null,
  content: null,
  headerContainer: null,
  footerContainer: null,
  closeButton: null,
  outsideClickListener: null,
  documentKeydownListener: null,
  watch: {
    dismissable: function(t) {
      t && !this.modal ? this.bindOutsideClickListener() : this.unbindOutsideClickListener();
    }
  },
  updated: function() {
    this.visible && (this.containerVisible = this.visible);
  },
  beforeUnmount: function() {
    this.disableDocumentSettings(), this.mask && this.autoZIndex && ge.clear(this.mask), this.container = null, this.mask = null;
  },
  methods: {
    hide: function() {
      this.$emit("update:visible", !1);
    },
    onEnter: function() {
      this.$emit("show"), this.focus(), this.bindDocumentKeyDownListener(), this.autoZIndex && ge.set("modal", this.mask, this.baseZIndex || this.$primevue.config.zIndex.modal);
    },
    onAfterEnter: function() {
      this.enableDocumentSettings(), this.$emit("after-show");
    },
    onBeforeLeave: function() {
      this.modal && !this.isUnstyled && Ot(this.mask, "p-overlay-mask-leave-active"), this.$emit("before-hide");
    },
    onLeave: function() {
      this.$emit("hide");
    },
    onAfterLeave: function() {
      this.autoZIndex && ge.clear(this.mask), this.unbindDocumentKeyDownListener(), this.containerVisible = !1, this.disableDocumentSettings(), this.$emit("after-hide");
    },
    onMaskClick: function(t) {
      this.dismissable && this.modal && this.mask === t.target && this.hide();
    },
    focus: function() {
      var t = function(s) {
        return s && s.querySelector("[autofocus]");
      }, n = this.$slots.header && t(this.headerContainer);
      n || (n = this.$slots.default && t(this.container), n || (n = this.$slots.footer && t(this.footerContainer), n || (n = this.closeButton))), n && G(n);
    },
    enableDocumentSettings: function() {
      this.dismissable && !this.modal && this.bindOutsideClickListener(), this.blockScroll && ha();
    },
    disableDocumentSettings: function() {
      this.unbindOutsideClickListener(), this.blockScroll && ya();
    },
    onKeydown: function(t) {
      t.code === "Escape" && this.closeOnEscape && this.hide();
    },
    containerRef: function(t) {
      this.container = t;
    },
    maskRef: function(t) {
      this.mask = t;
    },
    contentRef: function(t) {
      this.content = t;
    },
    headerContainerRef: function(t) {
      this.headerContainer = t;
    },
    footerContainerRef: function(t) {
      this.footerContainer = t;
    },
    closeButtonRef: function(t) {
      this.closeButton = t ? t.$el : void 0;
    },
    bindDocumentKeyDownListener: function() {
      this.documentKeydownListener || (this.documentKeydownListener = this.onKeydown, document.addEventListener("keydown", this.documentKeydownListener));
    },
    unbindDocumentKeyDownListener: function() {
      this.documentKeydownListener && (document.removeEventListener("keydown", this.documentKeydownListener), this.documentKeydownListener = null);
    },
    bindOutsideClickListener: function() {
      var t = this;
      this.outsideClickListener || (this.outsideClickListener = function(n) {
        t.isOutsideClicked(n) && t.hide();
      }, document.addEventListener("click", this.outsideClickListener, !0));
    },
    unbindOutsideClickListener: function() {
      this.outsideClickListener && (document.removeEventListener("click", this.outsideClickListener, !0), this.outsideClickListener = null);
    },
    isOutsideClicked: function(t) {
      return this.container && !this.container.contains(t.target);
    }
  },
  computed: {
    fullScreen: function() {
      return this.position === "full";
    },
    closeAriaLabel: function() {
      return this.$primevue.config.locale.aria ? this.$primevue.config.locale.aria.close : void 0;
    },
    dataP: function() {
      return be(we(we(we({
        "full-screen": this.position === "full"
      }, this.position, this.position), "open", this.containerVisible), "modal", this.modal));
    }
  },
  directives: {
    focustrap: ma
  },
  components: {
    Button: _e,
    Portal: At,
    TimesIcon: qt
  }
}, Ta = ["data-p"], Ba = ["role", "aria-modal", "data-p"];
function La(e, t, n, a, s, o) {
  var p = Re("Button"), f = Re("Portal"), b = Be("focustrap");
  return r(), S(f, null, {
    default: T(function() {
      return [s.containerVisible ? (r(), c("div", B({
        key: 0,
        ref: o.maskRef,
        onMousedown: t[0] || (t[0] = function() {
          return o.onMaskClick && o.onMaskClick.apply(o, arguments);
        }),
        class: e.cx("mask"),
        style: e.sx("mask", !0, {
          position: e.position,
          modal: e.modal
        }),
        "data-p": o.dataP
      }, e.ptm("mask")), [y(zt, B({
        name: "p-drawer",
        onEnter: o.onEnter,
        onAfterEnter: o.onAfterEnter,
        onBeforeLeave: o.onBeforeLeave,
        onLeave: o.onLeave,
        onAfterLeave: o.onAfterLeave,
        appear: ""
      }, e.ptm("transition")), {
        default: T(function() {
          return [e.visible ? M((r(), c("div", B({
            key: 0,
            ref: o.containerRef,
            class: e.cx("root"),
            style: e.sx("root"),
            role: e.modal ? "dialog" : "complementary",
            "aria-modal": e.modal ? !0 : void 0,
            "data-p": o.dataP
          }, e.ptmi("root")), [e.$slots.container ? A(e.$slots, "container", {
            key: 0,
            closeCallback: o.hide
          }) : (r(), c(j, {
            key: 1
          }, [l("div", B({
            ref: o.headerContainerRef,
            class: e.cx("header")
          }, e.ptm("header")), [A(e.$slots, "header", {
            class: V(e.cx("title"))
          }, function() {
            return [e.header ? (r(), c("div", B({
              key: 0,
              class: e.cx("title")
            }, e.ptm("title")), h(e.header), 17)) : k("", !0)];
          }), e.showCloseIcon ? A(e.$slots, "closebutton", {
            key: 0,
            closeCallback: o.hide
          }, function() {
            return [y(p, B({
              ref: o.closeButtonRef,
              type: "button",
              class: e.cx("pcCloseButton"),
              "aria-label": o.closeAriaLabel,
              unstyled: e.unstyled,
              onClick: o.hide
            }, e.closeButtonProps, {
              pt: e.ptm("pcCloseButton"),
              "data-pc-group-section": "iconcontainer"
            }), {
              icon: T(function(g) {
                return [A(e.$slots, "closeicon", {}, function() {
                  return [(r(), S(ne(e.closeIcon ? "span" : "TimesIcon"), B({
                    class: [e.closeIcon, g.class]
                  }, e.ptm("pcCloseButton").icon), null, 16, ["class"]))];
                })];
              }),
              _: 3
            }, 16, ["class", "aria-label", "unstyled", "onClick", "pt"])];
          }) : k("", !0)], 16), l("div", B({
            ref: o.contentRef,
            class: e.cx("content")
          }, e.ptm("content")), [A(e.$slots, "default")], 16), e.$slots.footer ? (r(), c("div", B({
            key: 0,
            ref: o.footerContainerRef,
            class: e.cx("footer")
          }, e.ptm("footer")), [A(e.$slots, "footer")], 16)) : k("", !0)], 64))], 16, Ba)), [[b]]) : k("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onBeforeLeave", "onLeave", "onAfterLeave"])], 16, Ta)) : k("", !0)];
    }),
    _: 3
  });
}
nt.render = La;
const _a = { class: "km-drawer-title" }, Pa = /* @__PURE__ */ O({
  __name: "Drawer",
  props: {
    open: { type: Boolean },
    title: {},
    icon: {},
    wide: { type: Boolean },
    back: { type: Boolean }
  },
  emits: ["close", "back"],
  setup(e, { emit: t }) {
    const n = e, a = t, s = $(() => n.wide ? "min(720px, calc(100vw - 36px))" : "min(560px, calc(100vw - 36px))");
    function o(p) {
      p || a("close");
    }
    return (p, f) => (r(), S(i(nt), {
      visible: e.open,
      position: "right",
      modal: !0,
      pt: { content: { class: "km-drawer-content" } },
      dismissable: !0,
      "close-on-escape": !0,
      style: Vt({ width: s.value }),
      "aria-label": e.title,
      "onUpdate:visible": o
    }, Je({
      header: T(() => [
        e.back ? (r(), S(z, {
          key: 0,
          icon: "tabler:chevron-left",
          label: "Back",
          onClick: f[0] || (f[0] = (b) => a("back"))
        })) : k("", !0),
        l("span", _a, [
          e.icon ? (r(), S(i(F), {
            key: 0,
            icon: e.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"])) : k("", !0),
          L(h(e.title), 1)
        ])
      ]),
      default: T(() => [
        A(p.$slots, "default")
      ]),
      _: 2
    }, [
      p.$slots.footer ? {
        name: "footer",
        fn: T(() => [
          A(p.$slots, "footer")
        ]),
        key: "0"
      } : void 0
    ]), 1032, ["visible", "style", "aria-label"]));
  }
}), te = "data-kx-cut-title";
function Ea(e) {
  return e.scrollWidth > e.clientWidth + 1 ? !0 : e.scrollHeight > e.clientHeight + 1;
}
function $e(e, t) {
  const n = (t ?? e.textContent ?? "").replace(/\s+/g, " ").trim();
  if (n && Ea(e))
    e.hasAttribute(te) || e.setAttribute(te, e.getAttribute("title") ?? ""), e.setAttribute("title", n);
  else if (e.hasAttribute(te)) {
    const a = e.getAttribute(te) ?? "";
    a ? e.setAttribute("title", a) : e.removeAttribute("title"), e.removeAttribute(te);
  }
}
const re = {
  mounted(e, t) {
    const n = { observer: null, text: t.value };
    e.__kxCut = n, typeof ResizeObserver < "u" && (n.observer = new ResizeObserver(() => $e(e, n.text)), n.observer.observe(e)), $e(e, n.text);
  },
  updated(e, t) {
    const n = e.__kxCut;
    n && (n.text = t.value), $e(e, t.value);
  },
  unmounted(e) {
    e.__kxCut?.observer?.disconnect(), delete e.__kxCut;
  }
};
function Aa(e) {
  if (!e) return null;
  let t;
  if (typeof e == "number")
    t = e;
  else {
    const n = e.trim();
    if (/^\d+$/.test(n))
      t = Number(n);
    else {
      const a = Date.parse(n);
      return Number.isNaN(a) ? null : a;
    }
  }
  return Number.isFinite(t) ? t < 1e12 ? t * 1e3 : t : null;
}
function Oa(e) {
  const t = Aa(e);
  return t === null ? "" : new Date(t).toLocaleString(void 0, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
}
const Ia = ["title"], Da = { class: "km-prow-text" }, Fa = { class: "km-prow-name" }, za = ["title"], Va = { class: "km-prow-sub" }, Ra = { class: "km-prow-acts" }, Na = {
  key: 0,
  class: "km-prow-msg"
}, ja = /* @__PURE__ */ O({
  __name: "ProviderRow",
  props: {
    profile: {},
    providerIcon: {},
    adapterTitle: {},
    selected: { type: Boolean },
    discoverable: { type: Boolean },
    discovering: { type: Boolean },
    busy: { type: Boolean }
  },
  emits: ["select", "edit", "discover", "delete"],
  setup(e, { emit: t }) {
    const n = e, a = t, s = $(() => {
      if (!n.discoverable) return "Automatic model discovery is not available for this provider";
      const o = Oa(n.profile.last_discovered_at);
      return o ? `Discover models (last ${o})` : "Discover models";
    });
    return (o, p) => (r(), c("div", {
      class: V(["km-prow", { on: e.selected }])
    }, [
      l("button", {
        class: "km-prow-main",
        title: i(Jt)(e.profile),
        onClick: p[0] || (p[0] = (f) => a("select"))
      }, [
        y(i(Pe), {
          icon: e.providerIcon,
          size: "sm"
        }, null, 8, ["icon"]),
        l("span", Da, [
          l("span", Fa, [
            l("span", null, h(e.profile.name), 1),
            i(Gt)(e.profile) ? (r(), S(i(F), {
              key: 0,
              icon: "tabler:key",
              class: "km-prow-cred",
              title: "Credentials stored",
              "aria-hidden": "true"
            })) : k("", !0),
            l("span", {
              class: V(["km-prow-dot", i(Xt)(e.profile.status)]),
              title: i(Qt)(e.profile.status),
              "aria-hidden": "true"
            }, null, 10, za)
          ]),
          l("span", Va, h(e.adapterTitle), 1)
        ]),
        e.profile.enabled ? k("", !0) : (r(), S(i(q), {
          key: 0,
          severity: "warn"
        }, {
          default: T(() => [...p[4] || (p[4] = [
            L("off", -1)
          ])]),
          _: 1
        }))
      ], 8, Ia),
      l("div", Ra, [
        y(i(z), {
          icon: "tabler:radar-2",
          label: s.value,
          size: "sm",
          disabled: !e.discoverable || e.discovering || e.busy,
          spin: e.discovering,
          onClick: p[1] || (p[1] = (f) => a("discover"))
        }, null, 8, ["label", "disabled", "spin"]),
        y(i(z), {
          icon: "tabler:edit",
          label: "Edit provider",
          size: "sm",
          disabled: e.busy,
          onClick: p[2] || (p[2] = (f) => a("edit"))
        }, null, 8, ["disabled"]),
        y(i(z), {
          icon: "tabler:trash",
          label: "Delete provider",
          size: "sm",
          variant: "danger",
          disabled: e.busy,
          onClick: p[3] || (p[3] = (f) => a("delete"))
        }, null, 8, ["disabled"])
      ]),
      e.profile.message ? M((r(), c("div", Na, [
        L(h(e.profile.message), 1)
      ])), [
        [i(re)]
      ]) : k("", !0)
    ], 2));
  }
}), Ka = { class: "km-plist" }, Ma = {
  key: 0,
  class: "km-plist-empty"
}, Ua = /* @__PURE__ */ O({
  __name: "ProviderList",
  props: {
    profiles: {},
    adapters: {},
    selectedId: {},
    discovering: {},
    busy: { type: Boolean }
  },
  emits: ["select", "edit", "discover", "delete", "add"],
  setup(e, { emit: t }) {
    const n = e, a = t, s = Ae(() => n.adapters, () => n.profiles);
    return (o, p) => (r(), c("div", Ka, [
      l("button", {
        class: V(["km-plist-all", { on: e.selectedId === "all" }]),
        onClick: p[0] || (p[0] = (f) => a("select", "all"))
      }, " All providers ", 2),
      e.profiles.length ? k("", !0) : (r(), c("div", Ma, [
        p[3] || (p[3] = l("p", null, "No providers connected.", -1)),
        y(i(Ee), {
          small: "",
          icon: "tabler:plus",
          onClick: p[1] || (p[1] = (f) => a("add"))
        }, {
          default: T(() => [...p[2] || (p[2] = [
            L("Add provider", -1)
          ])]),
          _: 1
        })
      ])),
      (r(!0), c(j, null, U(e.profiles, (f) => (r(), S(ja, {
        key: f.id,
        profile: f,
        "provider-icon": i(s).providerIcon(f.provider_id, f.id),
        "adapter-title": i(s).adapterTitle(f.provider_id),
        selected: e.selectedId === f.id,
        discoverable: i(s).isDiscoverable(f),
        discovering: e.discovering === f.id,
        busy: e.busy,
        onSelect: (b) => a("select", f.id),
        onEdit: (b) => a("edit", f),
        onDiscover: (b) => a("discover", f),
        onDelete: (b) => a("delete", f)
      }, null, 8, ["profile", "provider-icon", "adapter-title", "selected", "discoverable", "discovering", "busy", "onSelect", "onEdit", "onDiscover", "onDelete"]))), 128))
    ]));
  }
}), Ha = ["title"], Wa = 44, Za = /* @__PURE__ */ O({
  __name: "ChipLine",
  props: {
    items: {},
    chipClass: {}
  },
  setup(e) {
    const t = e, n = I(null), a = I(t.items.length);
    let s = null, o = !1;
    async function p() {
      const f = n.value;
      if (!f || o) return;
      o = !0, a.value = t.items.length, await jt();
      const b = Array.from(f.querySelectorAll("[data-chip]")), g = f.clientWidth, C = (u) => u.offsetLeft + u.offsetWidth - b[0].offsetLeft;
      let v = b.length;
      if (b.length && C(b[b.length - 1]) > g) {
        v = 0;
        for (const u of b) {
          if (C(u) > g - Wa) break;
          v++;
        }
      }
      a.value = v, o = !1;
    }
    return Rt(() => {
      typeof ResizeObserver < "u" && n.value && (s = new ResizeObserver(() => {
        p();
      }), s.observe(n.value)), p();
    }), Nt(() => s?.disconnect()), Le(() => t.items, () => {
      p();
    }), (f, b) => (r(), c("div", {
      ref_key: "line",
      ref: n,
      class: "kx-chipline"
    }, [
      (r(!0), c(j, null, U(e.items.slice(0, a.value), (g, C) => (r(), c("span", {
        key: C,
        "data-chip": "",
        class: V(e.chipClass)
      }, h(g), 3))), 128)),
      a.value < e.items.length ? (r(), c("span", {
        key: 0,
        class: V(["kx-chipline-more", e.chipClass]),
        title: e.items.slice(a.value).join(", ")
      }, "+" + h(e.items.length - a.value), 11, Ha)) : k("", !0)
    ], 512));
  }
}), qa = { class: "km-mrow-id" }, Ja = { class: "km-mrow-title" }, Ga = { class: "km-mrow-title-text" }, Qa = { class: "km-mrow-sub" }, Xa = { class: "km-mrow-prov" }, Ya = { class: "km-mrow-mono" }, eo = { class: "km-mrow-limits" }, to = {
  class: "km-mrow-limit-chips",
  "aria-label": "Token limits"
}, no = { class: "km-mrow-acts" }, ao = { class: "km-mrow-probe-head" }, oo = { class: "km-mrow-probe-msg" }, io = {
  key: 0,
  class: "km-probe-time"
}, ro = {
  key: 0,
  class: "km-mrow-probe-body"
}, so = {
  key: 0,
  class: "km-probe-tokens"
}, lo = {
  key: 1,
  class: "km-probe-out"
}, co = {
  key: 2,
  class: "km-probe-out"
}, uo = /* @__PURE__ */ O({
  __name: "ModelRow",
  props: {
    model: {},
    providerIcon: {},
    providerTitle: {},
    profileTitle: {},
    probing: { type: Boolean },
    probeState: {},
    probeDetailsOpen: { type: Boolean },
    busy: { type: Boolean }
  },
  emits: ["edit", "delete", "probe", "toggle-probe-details", "toggle-enabled"],
  setup(e, { emit: t }) {
    const n = e, a = t, s = $(() => n.model.capabilities ?? []), o = $(() => s.value.includes("reasoning") || s.value.includes("extended_thinking") || Yt(n.model, "reasoning_model_request") === "true"), p = $(() => [.../* @__PURE__ */ new Set([
      ...n.model.class ?? [],
      ...o.value ? ["reasoning"] : [],
      ...s.value
    ])]), f = $(() => n.model.enabled !== !1 && (s.value.includes("generate") || s.value.includes("tool_use"))), b = $(() => n.probeState?.model === n.model.name ? n.probeState : null), g = $(() => b.value?.status || "idle"), C = $(() => g.value === "ok" || g.value === "fail"), v = $(() => g.value === "ok" ? "tabler:circle-check" : g.value === "fail" ? "tabler:circle-x" : "tabler:activity-heartbeat"), u = $(() => {
      if (g.value === "ok") return "success";
      if (g.value === "fail") return "danger";
    }), _ = $(() => n.probing ? `Checking ${n.model.title || n.model.name}` : g.value === "ok" ? "Model check succeeded. View details" : g.value === "fail" ? "Model check failed. View details" : "Run model check"), Z = $(() => {
      const R = b.value?.data?.tokens;
      if (!R) return [];
      const w = ["prompt_tokens", "completion_tokens", "total_tokens", "thinking_tokens"], E = /* @__PURE__ */ new Set(), H = [], K = (N) => {
        const W = R[N];
        typeof W == "number" && W > 0 && !E.has(N) && (E.add(N), H.push({ label: N.replace(/_tokens$/, "").replace(/_input$/, "").replace(/_/g, " "), value: W }));
      };
      return w.forEach(K), Object.keys(R).forEach(K), H;
    });
    function P() {
      C.value ? a("toggle-probe-details") : a("probe");
    }
    return (R, w) => (r(), c("div", {
      class: V(["km-mrow", { "km-mrow-off": e.model.enabled === !1 }])
    }, [
      y(i(Pe), { icon: e.providerIcon }, null, 8, ["icon"]),
      l("div", qa, [
        l("div", Ja, [
          M((r(), c("span", Ga, [
            L(h(e.model.title || e.model.name), 1)
          ])), [
            [i(re)]
          ]),
          y(i(q), {
            severity: i(en)(e.model.source)
          }, {
            default: T(() => [
              L(h(i(tn)(e.model.source)), 1)
            ]),
            _: 1
          }, 8, ["severity"]),
          e.model.enabled === !1 ? (r(), S(i(q), {
            key: 0,
            severity: "secondary",
            icon: "tabler:ban"
          }, {
            default: T(() => [...w[4] || (w[4] = [
              L("disabled", -1)
            ])]),
            _: 1
          })) : k("", !0)
        ]),
        M((r(), c("div", Qa, [
          l("span", Xa, h(e.providerTitle || "—"), 1),
          e.model.provider_profile_id ? (r(), c(j, { key: 0 }, [
            L(" · " + h(e.profileTitle), 1)
          ], 64)) : k("", !0),
          l("span", Ya, " · " + h(e.model.name), 1)
        ])), [
          [i(re)]
        ])
      ]),
      y(Za, {
        class: "km-mrow-tags",
        items: p.value,
        "chip-class": "kx-tag-sm km-mrow-tag"
      }, null, 8, ["items"]),
      l("div", eo, [
        l("span", null, [
          l("b", null, h(i(ce)(e.model.max_tokens)), 1),
          w[5] || (w[5] = L(" ctx", -1))
        ]),
        l("span", null, [
          l("b", null, h(i(ce)(e.model.output_tokens)), 1),
          w[6] || (w[6] = L(" out", -1))
        ])
      ]),
      l("div", to, [
        l("span", null, [
          l("b", null, h(i(ce)(e.model.max_tokens)), 1),
          w[7] || (w[7] = L(" ctx", -1))
        ]),
        l("span", null, [
          l("b", null, h(i(ce)(e.model.output_tokens)), 1),
          w[8] || (w[8] = L(" out", -1))
        ])
      ]),
      l("div", no, [
        f.value ? (r(), S(i(z), {
          key: 0,
          icon: v.value,
          label: _.value,
          size: "sm",
          variant: "bordered",
          severity: u.value,
          active: C.value && e.probeDetailsOpen,
          spin: e.probing,
          disabled: e.probing || !C.value && e.busy,
          onClick: P
        }, null, 8, ["icon", "label", "severity", "active", "spin", "disabled"])) : k("", !0),
        y(i(z), {
          icon: e.model.enabled === !1 ? "tabler:circle-check" : "tabler:circle-minus",
          label: e.model.enabled === !1 ? "Enable model" : "Disable model",
          size: "sm",
          variant: "bordered",
          disabled: e.busy,
          onClick: w[0] || (w[0] = (E) => a("toggle-enabled"))
        }, null, 8, ["icon", "label", "disabled"]),
        y(i(z), {
          icon: "tabler:adjustments",
          label: "Edit model",
          size: "sm",
          variant: "bordered",
          onClick: w[1] || (w[1] = (E) => a("edit"))
        }),
        e.model.source !== "registry" ? (r(), S(i(z), {
          key: 1,
          icon: "tabler:trash",
          label: "Delete model",
          size: "sm",
          variant: "bordered",
          severity: "danger",
          onClick: w[2] || (w[2] = (E) => a("delete"))
        })) : k("", !0)
      ]),
      e.probeDetailsOpen && C.value ? (r(), c("div", {
        key: 0,
        class: V(["km-mrow-probe", g.value])
      }, [
        l("div", ao, [
          y(i(F), {
            icon: g.value === "ok" ? "tabler:circle-check" : "tabler:circle-x",
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          l("span", oo, h(g.value === "ok" ? "Model works" : "Model check failed"), 1),
          b.value?.data && b.value.data.elapsed_ms != null ? (r(), c("span", io, h(b.value.data.elapsed_ms) + " ms", 1)) : k("", !0),
          y(i(Ee), {
            icon: "tabler:activity-heartbeat",
            variant: "ghost",
            small: "",
            disabled: e.probing || e.busy,
            onClick: w[3] || (w[3] = (E) => a("probe"))
          }, {
            default: T(() => [...w[9] || (w[9] = [
              L(" Run again ", -1)
            ])]),
            _: 1
          }, 8, ["disabled"])
        ]),
        b.value?.data ? (r(), c("div", ro, [
          Z.value.length ? (r(), c("div", so, [
            w[10] || (w[10] = l("span", { class: "km-probe-tokens-l" }, "Tokens", -1)),
            (r(!0), c(j, null, U(Z.value, (E) => (r(), c("span", {
              key: E.label,
              class: "km-probe-tok"
            }, [
              l("b", null, h(E.value), 1),
              L(" " + h(E.label), 1)
            ]))), 128))
          ])) : k("", !0),
          b.value.data.output ? (r(), c("div", lo, [
            w[11] || (w[11] = l("span", null, "Output", -1)),
            l("pre", null, h(b.value.data.output), 1)
          ])) : k("", !0),
          b.value.data.error ? (r(), c("div", co, [
            w[12] || (w[12] = l("span", null, "Error", -1)),
            l("pre", null, h(b.value.data.error), 1)
          ])) : k("", !0)
        ])) : k("", !0)
      ], 2)) : k("", !0)
    ], 2));
  }
}), Ce = 120;
function po(e) {
  const t = Kt({
    search: "",
    source: "all",
    capability: "all",
    klass: "all",
    profile: "all",
    provider: "all",
    limit: Ce
  }), n = $(() => {
    const v = /* @__PURE__ */ new Set();
    for (const u of e.value) for (const _ of u.capabilities ?? []) v.add(_);
    return Array.from(v).sort();
  }), a = $(() => {
    const v = /* @__PURE__ */ new Set();
    for (const u of e.value) for (const _ of u.class ?? []) v.add(_);
    return Array.from(v).sort();
  }), s = $(() => {
    const v = /* @__PURE__ */ new Set();
    for (const u of e.value) u.provider_id && v.add(u.provider_id);
    return Array.from(v).sort();
  }), o = $(() => {
    const v = t.search.trim().toLowerCase();
    return e.value.filter((u) => t.source !== "all" && u.source !== t.source || t.capability !== "all" && !(u.capabilities ?? []).includes(t.capability) || t.klass !== "all" && !(u.class ?? []).includes(t.klass) || t.profile !== "all" && (u.provider_profile_id || "") !== t.profile || t.provider !== "all" && (u.provider_id || "") !== t.provider ? !1 : v ? [
      u.name,
      u.title,
      u.provider_model,
      u.provider_id,
      u.provider_profile_id,
      ...u.capabilities ?? [],
      ...u.class ?? []
    ].filter(Boolean).some((_) => String(_).toLowerCase().includes(v)) : !0);
  }), p = $(() => o.value.slice(0, t.limit)), f = $(() => p.value.length < o.value.length), b = $(
    () => (t.source !== "all" ? 1 : 0) + (t.capability !== "all" ? 1 : 0) + (t.klass !== "all" ? 1 : 0) + (t.profile !== "all" ? 1 : 0) + (t.provider !== "all" ? 1 : 0) + (t.search.trim() ? 1 : 0)
  );
  function g() {
    t.limit += Ce;
  }
  function C() {
    t.search = "", t.source = "all", t.capability = "all", t.klass = "all", t.profile = "all", t.provider = "all", t.limit = Ce;
  }
  return {
    state: t,
    capabilityOptions: n,
    classOptions: a,
    providerOptions: s,
    filtered: o,
    visible: p,
    hasMore: f,
    activeCount: b,
    more: g,
    reset: C
  };
}
const bo = { class: "km-pool kx-system-pane" }, fo = { class: "km-pool-head kx-system-tools" }, vo = { class: "km-pool-filters" }, mo = {
  key: 0,
  class: "km-pool-body kx-system-body"
}, ho = {
  key: 1,
  class: "km-pool-body kx-system-body"
}, yo = {
  key: 2,
  class: "km-pool-table kx-system-body"
}, ko = {
  key: 0,
  class: "km-pool-more"
}, go = /* @__PURE__ */ O({
  __name: "ModelPool",
  props: {
    models: {},
    profiles: {},
    adapters: {},
    selectedProfileId: {},
    probingModel: {},
    probeState: {},
    probeDetailsModel: {},
    busy: { type: Boolean }
  },
  emits: ["edit", "delete", "probe", "toggle-probe-details", "toggle-enabled", "add"],
  setup(e, { emit: t }) {
    const n = e, a = t, s = Ae(() => n.adapters, () => n.profiles), o = po(Mt(n, "models")), p = [
      { label: "All sources", value: "all" },
      { label: "Built-in", value: "registry" },
      { label: "Discovered", value: "discovered" },
      { label: "Overlay", value: "overlay" }
    ], f = $(() => [
      { label: "All providers", value: "all" },
      ...o.providerOptions.value.map((C) => ({ label: s.adapterTitle(C), value: C }))
    ]), b = $(() => [
      { label: "All capabilities", value: "all" },
      ...o.capabilityOptions.value.map((C) => ({ label: C, value: C }))
    ]), g = $(() => [
      { label: "All classes", value: "all" },
      ...o.classOptions.value.map((C) => ({ label: C, value: C }))
    ]);
    return Le(() => n.selectedProfileId, (C) => {
      o.state.profile = C || "all";
    }, { immediate: !0 }), (C, v) => (r(), c("div", bo, [
      l("header", fo, [
        l("div", vo, [
          y(i(Qn), {
            modelValue: i(o).state.search,
            "onUpdate:modelValue": v[0] || (v[0] = (u) => i(o).state.search = u),
            placeholder: "Search models",
            class: "km-pool-search"
          }, null, 8, ["modelValue"]),
          y(i(ue), {
            modelValue: i(o).state.source,
            "onUpdate:modelValue": v[1] || (v[1] = (u) => i(o).state.source = u),
            options: p,
            "aria-label": "Source"
          }, null, 8, ["modelValue"]),
          y(i(ue), {
            modelValue: i(o).state.provider,
            "onUpdate:modelValue": v[2] || (v[2] = (u) => i(o).state.provider = u),
            options: f.value,
            "aria-label": "Provider"
          }, null, 8, ["modelValue", "options"]),
          y(i(ue), {
            modelValue: i(o).state.capability,
            "onUpdate:modelValue": v[3] || (v[3] = (u) => i(o).state.capability = u),
            options: b.value,
            "aria-label": "Capability"
          }, null, 8, ["modelValue", "options"]),
          y(i(ue), {
            modelValue: i(o).state.klass,
            "onUpdate:modelValue": v[4] || (v[4] = (u) => i(o).state.klass = u),
            options: g.value,
            "aria-label": "Class"
          }, null, 8, ["modelValue", "options"]),
          i(o).activeCount.value ? (r(), S(i(z), {
            key: 0,
            icon: "tabler:filter-off",
            label: "Clear filters",
            variant: "bordered",
            onClick: v[5] || (v[5] = (u) => i(o).reset())
          })) : k("", !0)
        ])
      ]),
      e.models.length ? i(o).filtered.value.length ? (r(), c("div", yo, [
        v[7] || (v[7] = l("div", { class: "km-pool-cols" }, [
          l("span"),
          l("span", null, "Model"),
          l("span", null, "Capabilities & classes"),
          l("span", { class: "km-pool-cols-r" }, "Limits"),
          l("span")
        ], -1)),
        (r(!0), c(j, null, U(i(o).visible.value, (u) => (r(), S(uo, {
          key: u.name,
          model: u,
          "provider-icon": i(s).providerIcon(u.provider_id, u.provider_profile_id),
          "provider-title": i(s).adapterTitle(u.provider_id),
          "profile-title": i(s).profileTitle(u.provider_profile_id),
          probing: e.probingModel === u.name,
          "probe-state": e.probeState,
          "probe-details-open": e.probeDetailsModel === u.name,
          busy: e.busy,
          onEdit: (_) => a("edit", u),
          onDelete: (_) => a("delete", u),
          onProbe: (_) => a("probe", u),
          onToggleProbeDetails: (_) => a("toggle-probe-details", u),
          onToggleEnabled: (_) => a("toggle-enabled", u)
        }, null, 8, ["model", "provider-icon", "provider-title", "profile-title", "probing", "probe-state", "probe-details-open", "busy", "onEdit", "onDelete", "onProbe", "onToggleProbeDetails", "onToggleEnabled"]))), 128)),
        i(o).hasMore.value ? (r(), c("div", ko, [
          y(i(Ee), {
            variant: "ghost",
            icon: "tabler:chevron-down",
            onClick: v[6] || (v[6] = (u) => i(o).more())
          }, {
            default: T(() => [
              L(" Show more (" + h(i(o).filtered.value.length - i(o).visible.value.length) + ") ", 1)
            ]),
            _: 1
          })
        ])) : k("", !0)
      ])) : (r(), c("div", ho, [
        y(i(Te), {
          icon: "tabler:search-off",
          title: "No models match",
          hint: "Adjust the search or filters."
        })
      ])) : (r(), c("div", mo, [
        y(i(Te), {
          icon: "tabler:cpu",
          title: "No models yet",
          hint: "Connect a provider and discover its models, or add one manually."
        })
      ]))
    ]));
  }
}), wo = { class: "km-classes kx-system-pane" }, $o = {
  key: 0,
  class: "km-pool-body kx-system-body"
}, Co = {
  key: 1,
  class: "km-pool-table km-classes-list kx-system-body"
}, So = { class: "km-class-head" }, xo = { class: "km-class-head-text" }, To = { class: "km-class-title" }, Bo = {
  key: 0,
  class: "km-class-desc"
}, Lo = { class: "km-class-meta" }, _o = { class: "km-class-count" }, Po = {
  key: 0,
  class: "km-class-members"
}, Eo = {
  key: 1,
  class: "km-class-rank"
}, Ao = { class: "km-class-member-name" }, Oo = { class: "km-class-member-pri" }, Io = {
  key: 1,
  class: "km-class-empty"
}, Do = /* @__PURE__ */ O({
  __name: "ModelClasses",
  props: {
    classes: {}
  },
  setup(e) {
    return (t, n) => (r(), c("div", wo, [
      e.classes.length ? (r(), c("div", Co, [
        (r(!0), c(j, null, U(e.classes, (a) => (r(), c("article", {
          key: a.name,
          class: "km-class"
        }, [
          l("div", So, [
            y(i(Pe), {
              icon: a.icon || "tabler:category",
              size: "sm"
            }, null, 8, ["icon"]),
            l("div", xo, [
              l("div", To, h(a.title || a.name), 1),
              a.description ? (r(), c("div", Bo, h(a.description), 1)) : k("", !0)
            ]),
            l("div", Lo, [
              l("span", _o, h(a.models.length) + " model" + h(a.models.length === 1 ? "" : "s"), 1)
            ])
          ]),
          a.models.length ? (r(), c("div", Po, [
            (r(!0), c(j, null, U(a.models, (s, o) => (r(), c("div", {
              key: s.name,
              class: V(["km-class-member", { top: o === 0 }])
            }, [
              o === 0 ? (r(), S(i(q), {
                key: 0,
                severity: "success",
                icon: "tabler:check"
              }, {
                default: T(() => [...n[0] || (n[0] = [
                  L("active", -1)
                ])]),
                _: 1
              })) : (r(), c("span", Eo, h(o + 1), 1)),
              l("span", Ao, h(s.title || s.name), 1),
              l("span", Oo, "priority " + h(s.priority ?? 0), 1)
            ], 2))), 128))
          ])) : (r(), c("div", Io, "No models assigned to this class yet."))
        ]))), 128))
      ])) : (r(), c("div", $o, [
        y(i(Te), {
          icon: "tabler:category-2",
          title: "No model classes",
          hint: "Classes group models by purpose. The highest-priority model in each class is selected automatically."
        })
      ]))
    ]));
  }
}), Fo = { class: "km-picker" }, zo = {
  key: 0,
  class: "km-picker-sec"
}, Vo = { class: "km-picker-list" }, Ro = ["onClick"], No = { class: "km-picker-ico" }, jo = { class: "km-picker-body" }, Ko = { class: "km-picker-name" }, Mo = { class: "km-picker-desc" }, Uo = {
  key: 1,
  class: "km-picker-sec"
}, Ho = { class: "km-picker-list" }, Wo = ["onClick"], Zo = { class: "km-picker-ico" }, qo = { class: "km-picker-body" }, Jo = { class: "km-picker-name" }, Go = { class: "km-picker-desc" }, Qo = /* @__PURE__ */ O({
  __name: "ProviderPicker",
  props: {
    presets: {}
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const n = e, a = t, s = $(() => n.presets.filter((p) => !je(p))), o = $(() => n.presets.filter(je));
    return (p, f) => (r(), c("div", Fo, [
      s.value.length ? (r(), c("section", zo, [
        f[0] || (f[0] = l("div", { class: "km-picker-sec-title" }, "Native providers", -1)),
        l("div", Vo, [
          (r(!0), c(j, null, U(s.value, (b) => (r(), c("button", {
            key: b.id,
            class: "km-picker-item",
            onClick: (g) => a("pick", b)
          }, [
            l("span", No, [
              y(i(F), {
                icon: i(Ke)(b),
                "aria-hidden": "true"
              }, null, 8, ["icon"])
            ]),
            l("span", jo, [
              l("span", Ko, h(b.title), 1),
              M((r(), c("span", Mo, [
                L(h(b.description), 1)
              ])), [
                [i(re)]
              ])
            ]),
            y(i(F), {
              icon: "tabler:chevron-right",
              class: "km-picker-go",
              "aria-hidden": "true"
            })
          ], 8, Ro))), 128))
        ])
      ])) : k("", !0),
      o.value.length ? (r(), c("section", Uo, [
        f[1] || (f[1] = l("div", { class: "km-picker-sec-title" }, "OpenAI-compatible", -1)),
        l("div", Ho, [
          (r(!0), c(j, null, U(o.value, (b) => (r(), c("button", {
            key: b.id,
            class: "km-picker-item",
            onClick: (g) => a("pick", b)
          }, [
            l("span", Zo, [
              y(i(F), {
                icon: i(Ke)(b),
                "aria-hidden": "true"
              }, null, 8, ["icon"])
            ]),
            l("span", qo, [
              l("span", Jo, h(b.title), 1),
              M((r(), c("span", Go, [
                L(h(b.config?.base_url || b.description), 1)
              ])), [
                [i(re)]
              ])
            ]),
            y(i(F), {
              icon: "tabler:chevron-right",
              class: "km-picker-go",
              "aria-hidden": "true"
            })
          ], 8, Wo))), 128))
        ])
      ])) : k("", !0)
    ]));
  }
}), Xo = { class: "km" }, Yo = { class: "km-subbar" }, ei = {
  key: 0,
  class: "km-subbar-meta"
}, ti = { class: "km-pool-counts" }, ni = { class: "kx-rail-body" }, ai = /* @__PURE__ */ O({
  __name: "models",
  setup(e) {
    const t = nn(), { adapters: n, presets: a, profiles: s, models: o, classes: p, loading: f, saving: b, discovering: g, probing: C, error: v } = t, u = I("models"), _ = Ae(() => n.value, () => s.value), Z = I("all"), P = I("none"), R = I("create"), w = I(null), E = I(null), H = I(null), K = I({ status: "idle" }), N = I({ status: "idle" }), W = I(""), Oe = I(null), X = I("");
    function at(d) {
      const m = /* @__PURE__ */ new Set();
      for (const x of o.value) for (const D of d(x) ?? []) m.add(D);
      return Array.from(m).sort();
    }
    const ot = $(() => at((d) => d.capabilities)), it = $(() => {
      const d = /* @__PURE__ */ new Set();
      for (const m of p.value) m.name && d.add(m.name);
      for (const m of o.value) for (const x of m.class ?? []) d.add(x);
      return Array.from(d).sort();
    }), fe = $(() => _.adapterFor(E.value?.provider_id || w.value?.provider_id)), ve = $(() => Ut(w.value, fe.value)), rt = $(() => Ht(ve.value)), st = $(() => Wt(ve.value)), lt = $(() => P.value !== "none"), me = $(() => P.value === "pick" ? { title: "Add provider", icon: "tabler:plug-connected", back: !1 } : P.value === "provider" ? R.value === "edit" ? { title: E.value?.name || "Edit provider", icon: "tabler:plug-connected", back: !1 } : { title: w.value?.title || "Add provider", icon: "tabler:plug-connected", back: !0 } : P.value === "model" ? { title: H.value?.title || H.value?.name || "Edit model", icon: "tabler:adjustments", back: !1 } : { title: "", icon: "", back: !1 });
    function J() {
      b.value || (P.value = "none", w.value = null, E.value = null, H.value = null, K.value = { status: "idle" });
    }
    function he() {
      R.value = "create", w.value = null, E.value = null, P.value = "pick";
    }
    function dt(d) {
      w.value = d, P.value = "provider";
    }
    function ct() {
      w.value = null, P.value = "pick";
    }
    function ut(d) {
      R.value = "edit", w.value = null, E.value = d, K.value = { status: "idle" }, P.value = "provider";
    }
    async function Ie(d) {
      const m = E.value;
      if (!m) return;
      const x = d instanceof Event ? d.detail : d;
      K.value = { status: "testing" };
      const D = await t.testProfile(m.id, !1, x && typeof x == "object" ? x : void 0), Y = D.ok ? D.message : sn(D.message, D.errorType, m.provider_id).message;
      K.value = { status: D.ok ? "ok" : "fail", message: Y };
    }
    function pt(d) {
      H.value = d, P.value = "model";
    }
    async function De(d) {
      const m = d?.detail ?? d;
      await t.saveProfile(R.value, E.value?.id || "", m) && J();
    }
    async function bt(d) {
      await t.saveCard(d) && J();
    }
    function ft(d) {
      return {
        name: d.name,
        title: d.title || d.name,
        description: d.description || "",
        provider_id: d.provider_id,
        provider_profile_id: d.provider_profile_id || void 0,
        provider_model: d.provider_model || d.name,
        capabilities: [...d.capabilities ?? []],
        classes: [...d.class ?? []],
        priority: Number(d.priority ?? 10),
        pricing: d.pricing ?? {},
        options: d.options ?? {},
        metadata: d.metadata ?? {},
        source: d.source === "registry" ? "overlay" : d.source || "overlay",
        enabled: d.enabled === !1
      };
    }
    async function vt(d) {
      await t.saveCard(ft(d));
    }
    async function mt(d) {
      W.value = "", N.value = { status: "testing", model: d.name, message: `Probing ${d.title || d.name}` };
      const m = await t.testModel(d.name);
      N.value = {
        status: m.ok ? "ok" : "fail",
        model: d.name,
        message: m.message,
        data: m.data
      };
    }
    function ht(d) {
      N.value.model === d.name && (N.value.status !== "ok" && N.value.status !== "fail" || (W.value = W.value === d.name ? "" : d.name));
    }
    async function yt() {
      const d = await t.exportSetup();
      if (!d) return;
      const m = URL.createObjectURL(new Blob([JSON.stringify(d, null, 2)], { type: "application/json" })), x = document.createElement("a");
      x.href = m, x.download = "models-export.json", x.click(), URL.revokeObjectURL(m);
    }
    function Fe(d, m) {
      return `${d}: ${m.created.length} created, ${m.updated.length} updated, ${m.unchanged.length} unchanged`;
    }
    async function kt(d) {
      const m = d.target, x = m.files?.[0];
      if (m.value = "", !x) return;
      X.value = "";
      let D;
      try {
        D = JSON.parse(await x.text());
      } catch {
        v.value = `${x.name} is not valid JSON`;
        return;
      }
      const Y = await t.importSetup(D);
      Y && (X.value = `${Fe("Providers", Y.profiles)}. ${Fe("Models", Y.cards)}.`);
    }
    async function gt(d) {
      await Ne.confirm({
        header: "Delete provider",
        message: `Remove “${d.name}”? This cannot be undone.`,
        icon: "tabler:trash",
        acceptLabel: "Delete",
        rejectLabel: "Cancel",
        acceptClass: "p-button-danger"
      }) && await t.deleteProfile(d.id);
    }
    async function wt(d) {
      if (d.source === "registry") return;
      const m = d.title || d.name;
      await Ne.confirm({
        header: "Delete model",
        message: `Remove “${m}”? This cannot be undone.`,
        icon: "tabler:trash",
        acceptLabel: "Delete",
        rejectLabel: "Cancel",
        acceptClass: "p-button-danger"
      }) && await t.deleteCard(d.name);
    }
    const ye = $(() => {
      let d = 0, m = 0, x = 0;
      for (const D of o.value)
        D.source === "registry" ? d++ : D.source === "discovered" ? m++ : x++;
      return { registry: d, discovered: m, overlay: x };
    });
    return Le(u, (d) => {
      d === "classes" && t.loadClasses();
    }), It(async () => {
      await Promise.all([t.load(), t.loadClasses()]);
    }), (d, m) => (r(), c("div", Xo, [
      l("div", Yo, [
        y(Rn, {
          value: u.value,
          label: "Model sections",
          items: [
            { value: "models", label: "Models", count: i(o).length },
            { value: "classes", label: "Classes", count: i(p).length }
          ],
          "onUpdate:value": m[0] || (m[0] = (x) => u.value = x)
        }, null, 8, ["value", "items"]),
        u.value === "models" ? (r(), c("div", ei, [
          m[6] || (m[6] = l("span", { class: "km-pool-label" }, "Model pool", -1)),
          l("span", ti, [
            y(i(q), { severity: "info" }, {
              default: T(() => [
                L(h(ye.value.registry) + " built-in", 1)
              ]),
              _: 1
            }),
            y(i(q), { severity: "success" }, {
              default: T(() => [
                L(h(ye.value.discovered) + " discovered", 1)
              ]),
              _: 1
            }),
            y(i(q), { severity: "warn" }, {
              default: T(() => [
                L(h(ye.value.overlay) + " overlay", 1)
              ]),
              _: 1
            })
          ])
        ])) : k("", !0)
      ]),
      i(v) ? (r(), S(i(Me), {
        key: 0,
        severity: "danger",
        class: "km-top-notice",
        onDismiss: m[1] || (m[1] = (x) => v.value = "")
      }, {
        default: T(() => [
          L(h(i(v)), 1)
        ]),
        _: 1
      })) : k("", !0),
      X.value ? (r(), S(i(Me), {
        key: 1,
        class: "km-top-notice",
        onDismiss: m[2] || (m[2] = (x) => X.value = "")
      }, {
        default: T(() => [
          L(h(X.value), 1)
        ]),
        _: 1
      })) : k("", !0),
      i(f) && !i(o).length && !i(s).length ? (r(), S(i(an), {
        key: 2,
        label: "Loading models…"
      })) : (r(), S(i(Mn), { key: 3 }, {
        rail: T(() => [
          y(i(qn), {
            title: "Providers",
            count: i(s).length
          }, {
            actions: T(() => [
              y(i(z), {
                icon: "tabler:plus",
                label: "Add provider",
                disabled: i(b),
                onClick: he
              }, null, 8, ["disabled"]),
              y(i(z), {
                icon: "tabler:refresh",
                label: "Refresh",
                disabled: i(f),
                spin: i(f),
                onClick: i(t).load
              }, null, 8, ["disabled", "spin", "onClick"]),
              y(i(z), {
                icon: "tabler:download",
                label: "Export models",
                disabled: i(b),
                onClick: yt
              }, null, 8, ["disabled"]),
              y(i(z), {
                icon: "tabler:upload",
                label: "Import models",
                disabled: i(b),
                onClick: m[3] || (m[3] = (x) => Oe.value?.click())
              }, null, 8, ["disabled"]),
              l("input", {
                ref_key: "importInput",
                ref: Oe,
                type: "file",
                accept: "application/json,.json",
                hidden: "",
                onChange: kt
              }, null, 544)
            ]),
            _: 1
          }, 8, ["count"]),
          l("div", ni, [
            y(Ua, {
              profiles: i(s),
              adapters: i(n),
              "selected-id": Z.value,
              discovering: i(g),
              busy: i(b),
              onSelect: m[4] || (m[4] = (x) => Z.value = x),
              onAdd: he,
              onEdit: ut,
              onDiscover: m[5] || (m[5] = (x) => i(t).discover(x.id)),
              onDelete: gt
            }, null, 8, ["profiles", "adapters", "selected-id", "discovering", "busy"])
          ])
        ]),
        default: T(() => [
          u.value === "models" ? (r(), S(go, {
            key: 0,
            "selected-profile-id": Z.value,
            models: i(o),
            profiles: i(s),
            adapters: i(n),
            "probing-model": i(C),
            "probe-state": N.value,
            "probe-details-model": W.value,
            busy: i(b),
            onEdit: pt,
            onDelete: wt,
            onProbe: mt,
            onToggleProbeDetails: ht,
            onToggleEnabled: vt,
            onAdd: he
          }, null, 8, ["selected-profile-id", "models", "profiles", "adapters", "probing-model", "probe-state", "probe-details-model", "busy"])) : (r(), S(Do, {
            key: 1,
            classes: i(p)
          }, null, 8, ["classes"]))
        ]),
        _: 1
      })),
      y(i(Pa), {
        open: lt.value,
        title: me.value.title,
        icon: me.value.icon,
        back: me.value.back,
        onClose: J,
        onBack: ct
      }, {
        default: T(() => [
          P.value === "pick" ? (r(), S(Qo, {
            key: 0,
            presets: i(a),
            onPick: dt
          }, null, 8, ["presets"])) : P.value === "provider" && st.value ? (r(), S(Zt, {
            key: 1,
            "spec-key": rt.value,
            mode: R.value,
            adapter: fe.value || void 0,
            preset: w.value || void 0,
            profile: E.value,
            saving: i(b),
            "test-state": K.value,
            onSave: De,
            onCancel: J,
            onTest: Ie
          }, null, 8, ["spec-key", "mode", "adapter", "preset", "profile", "saving", "test-state"])) : P.value === "provider" ? (r(), S(on, {
            key: 2,
            tag: ve.value,
            mode: R.value,
            adapter: fe.value || void 0,
            preset: w.value || void 0,
            profile: E.value,
            saving: i(b),
            "test-state": K.value,
            onSave: De,
            onCancel: J,
            onTest: Ie
          }, null, 8, ["tag", "mode", "adapter", "preset", "profile", "saving", "test-state"])) : P.value === "model" ? (r(), S(rn, {
            key: 3,
            model: H.value,
            profiles: i(s),
            saving: i(b),
            "capability-options": ot.value,
            "class-options": it.value,
            onSave: bt,
            onCancel: J
          }, null, 8, ["model", "profiles", "saving", "capability-options", "class-options"])) : k("", !0)
        ]),
        _: 1
      }, 8, ["open", "title", "icon", "back"])
    ]));
  }
}), ci = {
  rootComponent: ai,
  plugins: [Dt]
};
export {
  ci as mountConfig
};
//# sourceMappingURL=lazy-mount-dMiIzUch.js.map
