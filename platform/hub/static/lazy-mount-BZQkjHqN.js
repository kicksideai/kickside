import { s as Mt, B as nt, a as It, R as Hn, f as ht, b as Ee, Q as So, z as po, c as Go, d as nn, L as Zo, v as en, e as Ci, U as Ii, I as $o, g as Si, r as Yo, h as $i, i as Xo, j as Jo, C as _i, k as xi, S as Qo, _ as Oi, x as on, m as Ai, n as En, o as pn, T as fn, F as Li, M as _o, p as Pi, q as Ti, Y as zi, t as Ei, u as Mi, D as Di, O as Bi, $ as Ri, J as Vi, w as Qt, y as Fi, P as Ui } from "./wc-runtime-AD174tJY.js";
import { openBlock as l, createElementBlock as d, mergeProps as H, createElementVNode as r, createBlock as se, Transition as fo, withCtx as Z, withDirectives as Fe, resolveDynamicComponent as Ue, renderSlot as ae, vShow as tn, createCommentVNode as m, normalizeClass as oe, resolveDirective as Kn, resolveComponent as $e, Fragment as J, renderList as ue, createVNode as f, toDisplayString as c, defineComponent as Ht, useModel as Hi, unref as o, createTextVNode as A, mergeModels as Ki, computed as q, normalizeProps as ji, createSlots as Ni, withModifiers as An, ref as B, watch as dt, nextTick as sn, onBeforeUnmount as mo, normalizeStyle as Gt, onUnmounted as ho, onMounted as jn, useId as qi, vModelText as Ln, vModelCheckbox as Wi, useTemplateRef as Gi, isRef as Ut, withKeys as Zi } from "vue";
import { Icon as w } from "@iconify/vue";
import { s as Yi, a as Xi, m as bn, r as rt, b as Mn, c as ln, d as Dn, K as Et, e as xo, f as We, g as Yn, p as Bn, h as an, i as Rn, j as Ji, k as Oo, l as Qi, n as Vn, o as ea, q as ta, t as na, u as oa, v as ia, w as ei, x as rn, y as gn, z as vo, A as aa, B as On, C as ve, D as sa, E as la, F as ra, G as da, H as ua, I as hn, J as yn, L as Fn, M as vn } from "./requiredSetup-vP4SOf7D.js";
import { api as Nn, loadByTagName as ti, host as ni, on as ca } from "@wippy-fe/proxy";
var bo = {
  name: "ChevronUpIcon",
  extends: Mt
};
function pa(e) {
  return va(e) || ha(e) || ma(e) || fa();
}
function fa() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function ma(e, t) {
  if (e) {
    if (typeof e == "string") return Xn(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Xn(e, t) : void 0;
  }
}
function ha(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function va(e) {
  if (Array.isArray(e)) return Xn(e);
}
function Xn(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
  return a;
}
function ba(e, t, n, a, i, s) {
  return l(), d("svg", H({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), pa(t[0] || (t[0] = [r("path", {
    d: "M12.2097 10.4113C12.1057 10.4118 12.0027 10.3915 11.9067 10.3516C11.8107 10.3118 11.7237 10.2532 11.6506 10.1792L6.93602 5.46461L2.22139 10.1476C2.07272 10.244 1.89599 10.2877 1.71953 10.2717C1.54307 10.2556 1.3771 10.1808 1.24822 10.0593C1.11933 9.93766 1.035 9.77633 1.00874 9.6011C0.982477 9.42587 1.0158 9.2469 1.10338 9.09287L6.37701 3.81923C6.52533 3.6711 6.72639 3.58789 6.93602 3.58789C7.14565 3.58789 7.3467 3.6711 7.49502 3.81923L12.7687 9.09287C12.9168 9.24119 13 9.44225 13 9.65187C13 9.8615 12.9168 10.0626 12.7687 10.2109C12.616 10.3487 12.4151 10.4207 12.2097 10.4113Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
bo.render = ba;
var ga = {
  root: "p-accordioncontent",
  contentWrapper: "p-accordioncontent-wrapper",
  content: "p-accordioncontent-content"
}, ya = nt.extend({
  name: "accordioncontent",
  classes: ga
}), ka = {
  name: "BaseAccordionContent",
  extends: It,
  props: {
    as: {
      type: [String, Object],
      default: "DIV"
    },
    asChild: {
      type: Boolean,
      default: !1
    }
  },
  style: ya,
  provide: function() {
    return {
      $pcAccordionContent: this,
      $parentInstance: this
    };
  }
}, go = {
  name: "AccordionContent",
  extends: ka,
  inheritAttrs: !1,
  inject: ["$pcAccordion", "$pcAccordionPanel"],
  computed: {
    id: function() {
      return "".concat(this.$pcAccordion.$id, "_accordioncontent_").concat(this.$pcAccordionPanel.value);
    },
    ariaLabelledby: function() {
      return "".concat(this.$pcAccordion.$id, "_accordionheader_").concat(this.$pcAccordionPanel.value);
    },
    attrs: function() {
      return H(this.a11yAttrs, this.ptmi("root", this.ptParams));
    },
    a11yAttrs: function() {
      return {
        id: this.id,
        role: "region",
        "aria-labelledby": this.ariaLabelledby,
        "data-pc-name": "accordioncontent",
        "data-p-active": this.$pcAccordionPanel.active
      };
    },
    ptParams: function() {
      return {
        context: {
          active: this.$pcAccordionPanel.active
        }
      };
    }
  }
};
function wa(e, t, n, a, i, s) {
  return e.asChild ? ae(e.$slots, "default", {
    key: 1,
    class: oe(e.cx("root")),
    active: s.$pcAccordionPanel.active,
    a11yAttrs: s.a11yAttrs
  }) : (l(), se(fo, H({
    key: 0,
    name: "p-collapsible"
  }, e.ptm("transition", s.ptParams)), {
    default: Z(function() {
      return [!s.$pcAccordion.lazy || s.$pcAccordionPanel.active ? Fe((l(), se(Ue(e.as), H({
        key: 0,
        class: e.cx("root")
      }, s.attrs), {
        default: Z(function() {
          return [r("div", H({
            class: e.cx("contentWrapper")
          }, e.ptm("contentWrapper", s.ptParams)), [r("div", H({
            class: e.cx("content")
          }, e.ptm("content", s.ptParams)), [ae(e.$slots, "default")], 16)], 16)];
        }),
        _: 3
      }, 16, ["class"])), [[tn, s.$pcAccordion.lazy ? !0 : s.$pcAccordionPanel.active]]) : m("", !0)];
    }),
    _: 3
  }, 16));
}
go.render = wa;
var yo = {
  name: "ChevronDownIcon",
  extends: Mt
};
function Ca(e) {
  return _a(e) || $a(e) || Sa(e) || Ia();
}
function Ia() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Sa(e, t) {
  if (e) {
    if (typeof e == "string") return Jn(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Jn(e, t) : void 0;
  }
}
function $a(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function _a(e) {
  if (Array.isArray(e)) return Jn(e);
}
function Jn(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
  return a;
}
function xa(e, t, n, a, i, s) {
  return l(), d("svg", H({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Ca(t[0] || (t[0] = [r("path", {
    d: "M7.01744 10.398C6.91269 10.3985 6.8089 10.378 6.71215 10.3379C6.61541 10.2977 6.52766 10.2386 6.45405 10.1641L1.13907 4.84913C1.03306 4.69404 0.985221 4.5065 1.00399 4.31958C1.02276 4.13266 1.10693 3.95838 1.24166 3.82747C1.37639 3.69655 1.55301 3.61742 1.74039 3.60402C1.92777 3.59062 2.11386 3.64382 2.26584 3.75424L7.01744 8.47394L11.769 3.75424C11.9189 3.65709 12.097 3.61306 12.2748 3.62921C12.4527 3.64535 12.6199 3.72073 12.7498 3.84328C12.8797 3.96582 12.9647 4.12842 12.9912 4.30502C13.0177 4.48162 12.9841 4.662 12.8958 4.81724L7.58083 10.1322C7.50996 10.2125 7.42344 10.2775 7.32656 10.3232C7.22968 10.3689 7.12449 10.3944 7.01744 10.398Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
yo.render = xa;
var Oa = {
  root: "p-accordionheader",
  toggleicon: "p-accordionheader-toggle-icon"
}, Aa = nt.extend({
  name: "accordionheader",
  classes: Oa
}), La = {
  name: "BaseAccordionHeader",
  extends: It,
  props: {
    as: {
      type: [String, Object],
      default: "BUTTON"
    },
    asChild: {
      type: Boolean,
      default: !1
    }
  },
  style: Aa,
  provide: function() {
    return {
      $pcAccordionHeader: this,
      $parentInstance: this
    };
  }
}, ko = {
  name: "AccordionHeader",
  extends: La,
  inheritAttrs: !1,
  inject: ["$pcAccordion", "$pcAccordionPanel"],
  methods: {
    onFocus: function() {
      this.$pcAccordion.selectOnFocus && this.changeActiveValue();
    },
    onClick: function() {
      !this.$pcAccordion.selectOnFocus && this.changeActiveValue();
    },
    onKeydown: function(t) {
      switch (t.code) {
        case "ArrowDown":
          this.onArrowDownKey(t);
          break;
        case "ArrowUp":
          this.onArrowUpKey(t);
          break;
        case "Home":
          this.onHomeKey(t);
          break;
        case "End":
          this.onEndKey(t);
          break;
        case "Enter":
        case "NumpadEnter":
        case "Space":
          this.onEnterKey(t);
          break;
      }
    },
    onArrowDownKey: function(t) {
      var n = this.findNextPanel(this.findPanel(t.currentTarget));
      n ? this.changeFocusedPanel(t, n) : this.onHomeKey(t), t.preventDefault();
    },
    onArrowUpKey: function(t) {
      var n = this.findPrevPanel(this.findPanel(t.currentTarget));
      n ? this.changeFocusedPanel(t, n) : this.onEndKey(t), t.preventDefault();
    },
    onHomeKey: function(t) {
      var n = this.findFirstPanel();
      this.changeFocusedPanel(t, n), t.preventDefault();
    },
    onEndKey: function(t) {
      var n = this.findLastPanel();
      this.changeFocusedPanel(t, n), t.preventDefault();
    },
    onEnterKey: function(t) {
      this.changeActiveValue(), t.preventDefault();
    },
    findPanel: function(t) {
      return t?.closest('[data-pc-name="accordionpanel"]');
    },
    findHeader: function(t) {
      return po(t, '[data-pc-name="accordionheader"]');
    },
    findNextPanel: function(t) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1, a = n ? t : t.nextElementSibling;
      return a ? So(a, "data-p-disabled") ? this.findNextPanel(a) : this.findHeader(a) : null;
    },
    findPrevPanel: function(t) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1, a = n ? t : t.previousElementSibling;
      return a ? So(a, "data-p-disabled") ? this.findPrevPanel(a) : this.findHeader(a) : null;
    },
    findFirstPanel: function() {
      return this.findNextPanel(this.$pcAccordion.$el.firstElementChild, !0);
    },
    findLastPanel: function() {
      return this.findPrevPanel(this.$pcAccordion.$el.lastElementChild, !0);
    },
    changeActiveValue: function() {
      this.$pcAccordion.updateValue(this.$pcAccordionPanel.value);
    },
    changeFocusedPanel: function(t, n) {
      Ee(this.findHeader(n));
    }
  },
  computed: {
    id: function() {
      return "".concat(this.$pcAccordion.$id, "_accordionheader_").concat(this.$pcAccordionPanel.value);
    },
    ariaControls: function() {
      return "".concat(this.$pcAccordion.$id, "_accordioncontent_").concat(this.$pcAccordionPanel.value);
    },
    attrs: function() {
      return H(this.asAttrs, this.a11yAttrs, this.ptmi("root", this.ptParams));
    },
    asAttrs: function() {
      return this.as === "BUTTON" ? {
        type: "button",
        disabled: this.$pcAccordionPanel.disabled
      } : void 0;
    },
    a11yAttrs: function() {
      return {
        id: this.id,
        tabindex: this.$pcAccordion.tabindex,
        "aria-expanded": this.$pcAccordionPanel.active,
        "aria-controls": this.ariaControls,
        "data-pc-name": "accordionheader",
        "data-p-disabled": this.$pcAccordionPanel.disabled,
        "data-p-active": this.$pcAccordionPanel.active,
        onFocus: this.onFocus,
        onKeydown: this.onKeydown
      };
    },
    ptParams: function() {
      return {
        context: {
          active: this.$pcAccordionPanel.active
        }
      };
    },
    dataP: function() {
      return ht({
        active: this.$pcAccordionPanel.active
      });
    }
  },
  components: {
    ChevronUpIcon: bo,
    ChevronDownIcon: yo
  },
  directives: {
    ripple: Hn
  }
};
function Pa(e, t, n, a, i, s) {
  var p = Kn("ripple");
  return e.asChild ? ae(e.$slots, "default", {
    key: 1,
    class: oe(e.cx("root")),
    active: s.$pcAccordionPanel.active,
    a11yAttrs: s.a11yAttrs,
    onClick: s.onClick
  }) : Fe((l(), se(Ue(e.as), H({
    key: 0,
    "data-p": s.dataP,
    class: e.cx("root"),
    onClick: s.onClick
  }, s.attrs), {
    default: Z(function() {
      return [ae(e.$slots, "default", {
        active: s.$pcAccordionPanel.active
      }), ae(e.$slots, "toggleicon", {
        active: s.$pcAccordionPanel.active,
        class: oe(e.cx("toggleicon"))
      }, function() {
        return [s.$pcAccordionPanel.active ? (l(), se(Ue(s.$pcAccordion.$slots.collapseicon ? s.$pcAccordion.$slots.collapseicon : s.$pcAccordion.collapseIcon ? "span" : "ChevronUpIcon"), H({
          key: 0,
          class: [s.$pcAccordion.collapseIcon, e.cx("toggleicon")],
          "aria-hidden": "true"
        }, e.ptm("toggleicon", s.ptParams)), null, 16, ["class"])) : (l(), se(Ue(s.$pcAccordion.$slots.expandicon ? s.$pcAccordion.$slots.expandicon : s.$pcAccordion.expandIcon ? "span" : "ChevronDownIcon"), H({
          key: 1,
          class: [s.$pcAccordion.expandIcon, e.cx("toggleicon")],
          "aria-hidden": "true"
        }, e.ptm("toggleicon", s.ptParams)), null, 16, ["class"]))];
      })];
    }),
    _: 3
  }, 16, ["data-p", "class", "onClick"])), [[p]]);
}
ko.render = Pa;
var Ta = {
  root: function(t) {
    var n = t.instance, a = t.props;
    return ["p-accordionpanel", {
      "p-accordionpanel-active": n.active,
      "p-disabled": a.disabled
    }];
  }
}, za = nt.extend({
  name: "accordionpanel",
  classes: Ta
}), Ea = {
  name: "BaseAccordionPanel",
  extends: It,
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
      default: "DIV"
    },
    asChild: {
      type: Boolean,
      default: !1
    }
  },
  style: za,
  provide: function() {
    return {
      $pcAccordionPanel: this,
      $parentInstance: this
    };
  }
}, wo = {
  name: "AccordionPanel",
  extends: Ea,
  inheritAttrs: !1,
  inject: ["$pcAccordion"],
  computed: {
    active: function() {
      return this.$pcAccordion.isItemActive(this.value);
    },
    attrs: function() {
      return H(this.a11yAttrs, this.ptmi("root", this.ptParams));
    },
    a11yAttrs: function() {
      return {
        "data-pc-name": "accordionpanel",
        "data-p-disabled": this.disabled,
        "data-p-active": this.active
      };
    },
    ptParams: function() {
      return {
        context: {
          active: this.active
        }
      };
    }
  }
};
function Ma(e, t, n, a, i, s) {
  return e.asChild ? ae(e.$slots, "default", {
    key: 1,
    class: oe(e.cx("root")),
    active: s.active,
    a11yAttrs: s.a11yAttrs
  }) : (l(), se(Ue(e.as), H({
    key: 0,
    class: e.cx("root")
  }, s.attrs), {
    default: Z(function() {
      return [ae(e.$slots, "default")];
    }),
    _: 3
  }, 16, ["class"]));
}
wo.render = Ma;
var Da = `
    .p-accordionpanel {
        display: flex;
        flex-direction: column;
        border-style: solid;
        border-width: dt('accordion.panel.border.width');
        border-color: dt('accordion.panel.border.color');
    }

    .p-accordionheader {
        all: unset;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: dt('accordion.header.padding');
        color: dt('accordion.header.color');
        background: dt('accordion.header.background');
        border-style: solid;
        border-width: dt('accordion.header.border.width');
        border-color: dt('accordion.header.border.color');
        font-weight: dt('accordion.header.font.weight');
        border-radius: dt('accordion.header.border.radius');
        transition:
            background dt('accordion.transition.duration'),
            color dt('accordion.transition.duration'),
            outline-color dt('accordion.transition.duration'),
            box-shadow dt('accordion.transition.duration');
        outline-color: transparent;
    }

    .p-accordionpanel:first-child > .p-accordionheader {
        border-width: dt('accordion.header.first.border.width');
        border-start-start-radius: dt('accordion.header.first.top.border.radius');
        border-start-end-radius: dt('accordion.header.first.top.border.radius');
    }

    .p-accordionpanel:last-child > .p-accordionheader {
        border-end-start-radius: dt('accordion.header.last.bottom.border.radius');
        border-end-end-radius: dt('accordion.header.last.bottom.border.radius');
    }

    .p-accordionpanel:last-child.p-accordionpanel-active > .p-accordionheader {
        border-end-start-radius: dt('accordion.header.last.active.bottom.border.radius');
        border-end-end-radius: dt('accordion.header.last.active.bottom.border.radius');
    }

    .p-accordionheader-toggle-icon {
        color: dt('accordion.header.toggle.icon.color');
    }

    .p-accordionpanel:not(.p-disabled) .p-accordionheader:focus-visible {
        box-shadow: dt('accordion.header.focus.ring.shadow');
        outline: dt('accordion.header.focus.ring.width') dt('accordion.header.focus.ring.style') dt('accordion.header.focus.ring.color');
        outline-offset: dt('accordion.header.focus.ring.offset');
    }

    .p-accordionpanel:not(.p-accordionpanel-active):not(.p-disabled) > .p-accordionheader:hover {
        background: dt('accordion.header.hover.background');
        color: dt('accordion.header.hover.color');
    }

    .p-accordionpanel:not(.p-accordionpanel-active):not(.p-disabled) .p-accordionheader:hover .p-accordionheader-toggle-icon {
        color: dt('accordion.header.toggle.icon.hover.color');
    }

    .p-accordionpanel:not(.p-disabled).p-accordionpanel-active > .p-accordionheader {
        background: dt('accordion.header.active.background');
        color: dt('accordion.header.active.color');
    }

    .p-accordionpanel:not(.p-disabled).p-accordionpanel-active > .p-accordionheader .p-accordionheader-toggle-icon {
        color: dt('accordion.header.toggle.icon.active.color');
    }

    .p-accordionpanel:not(.p-disabled).p-accordionpanel-active > .p-accordionheader:hover {
        background: dt('accordion.header.active.hover.background');
        color: dt('accordion.header.active.hover.color');
    }

    .p-accordionpanel:not(.p-disabled).p-accordionpanel-active > .p-accordionheader:hover .p-accordionheader-toggle-icon {
        color: dt('accordion.header.toggle.icon.active.hover.color');
    }

    .p-accordioncontent {
        display: grid;
        grid-template-rows: 1fr;
    }

    .p-accordioncontent-wrapper {
        min-height: 0;
    }

    .p-accordioncontent-content {
        border-style: solid;
        border-width: dt('accordion.content.border.width');
        border-color: dt('accordion.content.border.color');
        background-color: dt('accordion.content.background');
        color: dt('accordion.content.color');
        padding: dt('accordion.content.padding');
    }
`, Ba = {
  root: "p-accordion p-component"
}, Ra = nt.extend({
  name: "accordion",
  style: Da,
  classes: Ba
}), Va = {
  name: "BaseAccordion",
  extends: It,
  props: {
    value: {
      type: [String, Number, Array],
      default: void 0
    },
    multiple: {
      type: Boolean,
      default: !1
    },
    lazy: {
      type: Boolean,
      default: !1
    },
    tabindex: {
      type: Number,
      default: 0
    },
    selectOnFocus: {
      type: Boolean,
      default: !1
    },
    expandIcon: {
      type: String,
      default: void 0
    },
    collapseIcon: {
      type: String,
      default: void 0
    },
    // @deprecated since v4.
    activeIndex: {
      type: [Number, Array],
      default: null
    }
  },
  style: Ra,
  provide: function() {
    return {
      $pcAccordion: this,
      $parentInstance: this
    };
  }
}, oi = {
  name: "Accordion",
  extends: Va,
  inheritAttrs: !1,
  emits: ["update:value", "update:activeIndex", "tab-open", "tab-close", "tab-click"],
  data: function() {
    return {
      d_value: this.value
    };
  },
  watch: {
    value: function(t) {
      this.d_value = t;
    },
    activeIndex: {
      immediate: !0,
      handler: function(t) {
        this.hasAccordionTab && (this.d_value = this.multiple ? t?.map(String) : t?.toString());
      }
    }
  },
  methods: {
    isItemActive: function(t) {
      var n;
      return this.multiple ? (n = this.d_value) === null || n === void 0 ? void 0 : n.includes(t) : this.d_value === t;
    },
    updateValue: function(t) {
      var n, a = this.isItemActive(t);
      this.multiple ? a ? this.d_value = this.d_value.filter(function(i) {
        return i !== t;
      }) : this.d_value ? this.d_value.push(t) : this.d_value = [t] : this.d_value = a ? null : t, this.$emit("update:value", this.d_value), this.$emit("update:activeIndex", this.multiple ? (n = this.d_value) === null || n === void 0 ? void 0 : n.map(Number) : Number(this.d_value)), this.$emit(a ? "tab-close" : "tab-open", {
        originalEvent: void 0,
        index: Number(t)
      });
    },
    // @deprecated since v4. Use new structure instead.
    isAccordionTab: function(t) {
      return t.type.name === "AccordionTab";
    },
    getTabProp: function(t, n) {
      return t.props ? t.props[n] : void 0;
    },
    getKey: function(t, n) {
      return this.getTabProp(t, "header") || n;
    },
    getHeaderPT: function(t, n) {
      var a = this;
      return {
        root: H({
          onClick: function(s) {
            return a.onTabClick(s, n);
          }
        }, this.getTabProp(t, "headerProps"), this.getTabPT(t, "header", n)),
        toggleicon: H(this.getTabProp(t, "headeractionprops"), this.getTabPT(t, "headeraction", n))
      };
    },
    getContentPT: function(t, n) {
      return {
        root: H(this.getTabProp(t, "contentProps"), this.getTabPT(t, "toggleablecontent", n)),
        transition: this.getTabPT(t, "transition", n),
        content: this.getTabPT(t, "content", n)
      };
    },
    getTabPT: function(t, n, a) {
      var i = this.tabs.length, s = {
        props: t.props || {},
        parent: {
          instance: this,
          props: this.$props,
          state: this.$data
        },
        context: {
          index: a,
          count: i,
          first: a === 0,
          last: a === i - 1,
          active: this.isItemActive("".concat(a))
        }
      };
      return H(this.ptm("accordiontab.".concat(n), s), this.ptmo(this.getTabProp(t, "pt"), n, s));
    },
    onTabClick: function(t, n) {
      this.$emit("tab-click", {
        originalEvent: t,
        index: n
      });
    }
  },
  computed: {
    // @deprecated since v4.
    tabs: function() {
      var t = this;
      return this.$slots.default().reduce(function(n, a) {
        return t.isAccordionTab(a) ? n.push(a) : a.children && a.children instanceof Array && a.children.forEach(function(i) {
          t.isAccordionTab(i) && n.push(i);
        }), n;
      }, []);
    },
    hasAccordionTab: function() {
      return this.tabs.length;
    }
  },
  components: {
    AccordionPanel: wo,
    AccordionHeader: ko,
    AccordionContent: go,
    ChevronUpIcon: bo,
    ChevronRightIcon: Yi
  }
};
function Fa(e, t, n, a, i, s) {
  var p = $e("AccordionHeader"), h = $e("AccordionContent"), g = $e("AccordionPanel");
  return l(), d("div", H({
    class: e.cx("root")
  }, e.ptmi("root")), [s.hasAccordionTab ? (l(!0), d(J, {
    key: 0
  }, ue(s.tabs, function(v, k) {
    return l(), se(g, {
      key: s.getKey(v, k),
      value: "".concat(k),
      pt: {
        root: s.getTabPT(v, "root", k)
      },
      disabled: s.getTabProp(v, "disabled")
    }, {
      default: Z(function() {
        return [f(p, {
          class: oe(s.getTabProp(v, "headerClass")),
          pt: s.getHeaderPT(v, k)
        }, {
          toggleicon: Z(function(S) {
            return [S.active ? (l(), se(Ue(e.$slots.collapseicon ? e.$slots.collapseicon : e.collapseIcon ? "span" : "ChevronDownIcon"), H({
              key: 0,
              class: [e.collapseIcon, S.class],
              "aria-hidden": "true"
            }, {
              ref_for: !0
            }, s.getTabPT(v, "headericon", k)), null, 16, ["class"])) : (l(), se(Ue(e.$slots.expandicon ? e.$slots.expandicon : e.expandIcon ? "span" : "ChevronUpIcon"), H({
              key: 1,
              class: [e.expandIcon, S.class],
              "aria-hidden": "true"
            }, {
              ref_for: !0
            }, s.getTabPT(v, "headericon", k)), null, 16, ["class"]))];
          }),
          default: Z(function() {
            return [v.children && v.children.headericon ? (l(), se(Ue(v.children.headericon), {
              key: 0,
              isTabActive: s.isItemActive("".concat(k)),
              active: s.isItemActive("".concat(k)),
              index: k
            }, null, 8, ["isTabActive", "active", "index"])) : m("", !0), v.props && v.props.header ? (l(), d("span", H({
              key: 1,
              ref_for: !0
            }, s.getTabPT(v, "headertitle", k)), c(v.props.header), 17)) : m("", !0), v.children && v.children.header ? (l(), se(Ue(v.children.header), {
              key: 2
            })) : m("", !0)];
          }),
          _: 2
        }, 1032, ["class", "pt"]), f(h, {
          pt: s.getContentPT(v, k)
        }, {
          default: Z(function() {
            return [(l(), se(Ue(v)))];
          }),
          _: 2
        }, 1032, ["pt"])];
      }),
      _: 2
    }, 1032, ["value", "pt", "disabled"]);
  }), 128)) : ae(e.$slots, "default", {
    key: 1
  })], 16);
}
oi.render = Fa;
const Ua = /* @__PURE__ */ Ht({
  __name: "Disclosure",
  props: /* @__PURE__ */ Ki({
    label: {}
  }, {
    open: { type: Boolean, default: !1 },
    openModifiers: {}
  }),
  emits: ["update:open"],
  setup(e) {
    const t = Hi(e, "open");
    return (n, a) => (l(), se(o(oi), {
      class: "kx-disclosure",
      value: t.value ? "content" : void 0,
      "onUpdate:value": a[0] || (a[0] = (i) => t.value = i === "content")
    }, {
      default: Z(() => [
        f(o(wo), {
          class: "kx-disclosure-panel",
          value: "content"
        }, {
          default: Z(() => [
            f(o(ko), { class: "kx-disclosure-toggle" }, {
              default: Z(() => [
                A(c(e.label), 1)
              ]),
              _: 1
            }),
            f(o(go), { pt: {
              transition: { name: "kx-disclosure-motion" },
              contentWrapper: { class: "kx-disclosure-content" }
            } }, {
              default: Z(() => [
                ae(n.$slots, "default")
              ]),
              _: 3
            })
          ]),
          _: 3
        })
      ]),
      _: 3
    }, 8, ["value"]));
  }
});
var qn = {
  name: "SpinnerIcon",
  extends: Mt
};
function Ha(e) {
  return qa(e) || Na(e) || ja(e) || Ka();
}
function Ka() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function ja(e, t) {
  if (e) {
    if (typeof e == "string") return Qn(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Qn(e, t) : void 0;
  }
}
function Na(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function qa(e) {
  if (Array.isArray(e)) return Qn(e);
}
function Qn(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
  return a;
}
function Wa(e, t, n, a, i, s) {
  return l(), d("svg", H({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Ha(t[0] || (t[0] = [r("path", {
    d: "M6.99701 14C5.85441 13.999 4.72939 13.7186 3.72012 13.1832C2.71084 12.6478 1.84795 11.8737 1.20673 10.9284C0.565504 9.98305 0.165424 8.89526 0.041387 7.75989C-0.0826496 6.62453 0.073125 5.47607 0.495122 4.4147C0.917119 3.35333 1.59252 2.4113 2.46241 1.67077C3.33229 0.930247 4.37024 0.413729 5.4857 0.166275C6.60117 -0.0811796 7.76026 -0.0520535 8.86188 0.251112C9.9635 0.554278 10.9742 1.12227 11.8057 1.90555C11.915 2.01493 11.9764 2.16319 11.9764 2.31778C11.9764 2.47236 11.915 2.62062 11.8057 2.73C11.7521 2.78503 11.688 2.82877 11.6171 2.85864C11.5463 2.8885 11.4702 2.90389 11.3933 2.90389C11.3165 2.90389 11.2404 2.8885 11.1695 2.85864C11.0987 2.82877 11.0346 2.78503 10.9809 2.73C9.9998 1.81273 8.73246 1.26138 7.39226 1.16876C6.05206 1.07615 4.72086 1.44794 3.62279 2.22152C2.52471 2.99511 1.72683 4.12325 1.36345 5.41602C1.00008 6.70879 1.09342 8.08723 1.62775 9.31926C2.16209 10.5513 3.10478 11.5617 4.29713 12.1803C5.48947 12.7989 6.85865 12.988 8.17414 12.7157C9.48963 12.4435 10.6711 11.7264 11.5196 10.6854C12.3681 9.64432 12.8319 8.34282 12.8328 7C12.8328 6.84529 12.8943 6.69692 13.0038 6.58752C13.1132 6.47812 13.2616 6.41667 13.4164 6.41667C13.5712 6.41667 13.7196 6.47812 13.8291 6.58752C13.9385 6.69692 14 6.84529 14 7C14 8.85651 13.2622 10.637 11.9489 11.9497C10.6356 13.2625 8.85432 14 6.99701 14Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
qn.render = Wa;
var Ga = `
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
`, Za = {
  root: function(t) {
    var n = t.props, a = t.instance;
    return ["p-badge p-component", {
      "p-badge-circle": nn(n.value) && String(n.value).length === 1,
      "p-badge-dot": Go(n.value) && !a.$slots.default,
      "p-badge-sm": n.size === "small",
      "p-badge-lg": n.size === "large",
      "p-badge-xl": n.size === "xlarge",
      "p-badge-info": n.severity === "info",
      "p-badge-success": n.severity === "success",
      "p-badge-warn": n.severity === "warn",
      "p-badge-danger": n.severity === "danger",
      "p-badge-secondary": n.severity === "secondary",
      "p-badge-contrast": n.severity === "contrast"
    }];
  }
}, Ya = nt.extend({
  name: "badge",
  style: Ga,
  classes: Za
}), Xa = {
  name: "BaseBadge",
  extends: It,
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
  style: Ya,
  provide: function() {
    return {
      $pcBadge: this,
      $parentInstance: this
    };
  }
};
function kn(e) {
  "@babel/helpers - typeof";
  return kn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, kn(e);
}
function Ao(e, t, n) {
  return (t = Ja(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function Ja(e) {
  var t = Qa(e, "string");
  return kn(t) == "symbol" ? t : t + "";
}
function Qa(e, t) {
  if (kn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var a = n.call(e, t);
    if (kn(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var ii = {
  name: "Badge",
  extends: Xa,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return ht(Ao(Ao({
        circle: this.value != null && String(this.value).length === 1,
        empty: this.value == null && !this.$slots.default
      }, this.severity, this.severity), this.size, this.size));
    }
  }
}, es = ["data-p"];
function ts(e, t, n, a, i, s) {
  return l(), d("span", H({
    class: e.cx("root"),
    "data-p": s.dataP
  }, e.ptmi("root")), [ae(e.$slots, "default", {}, function() {
    return [A(c(e.value), 1)];
  })], 16, es);
}
ii.render = ts;
var ns = `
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
function wn(e) {
  "@babel/helpers - typeof";
  return wn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, wn(e);
}
function wt(e, t, n) {
  return (t = os(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function os(e) {
  var t = is(e, "string");
  return wn(t) == "symbol" ? t : t + "";
}
function is(e, t) {
  if (wn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var a = n.call(e, t);
    if (wn(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var as = {
  root: function(t) {
    var n = t.instance, a = t.props;
    return ["p-button p-component", wt(wt(wt(wt(wt(wt(wt(wt(wt({
      "p-button-icon-only": n.hasIcon && !a.label && !a.badge,
      "p-button-vertical": (a.iconPos === "top" || a.iconPos === "bottom") && a.label,
      "p-button-loading": a.loading,
      "p-button-link": a.link || a.variant === "link"
    }, "p-button-".concat(a.severity), a.severity), "p-button-raised", a.raised), "p-button-rounded", a.rounded), "p-button-text", a.text || a.variant === "text"), "p-button-outlined", a.outlined || a.variant === "outlined"), "p-button-sm", a.size === "small"), "p-button-lg", a.size === "large"), "p-button-plain", a.plain), "p-button-fluid", n.hasFluid)];
  },
  loadingIcon: "p-button-loading-icon",
  icon: function(t) {
    var n = t.props;
    return ["p-button-icon", wt({}, "p-button-icon-".concat(n.iconPos), n.label)];
  },
  label: "p-button-label"
}, ss = nt.extend({
  name: "button",
  style: ns,
  classes: as
}), ls = {
  name: "BaseButton",
  extends: It,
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
  style: ss,
  provide: function() {
    return {
      $pcButton: this,
      $parentInstance: this
    };
  }
};
function Cn(e) {
  "@babel/helpers - typeof";
  return Cn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, Cn(e);
}
function qe(e, t, n) {
  return (t = rs(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function rs(e) {
  var t = ds(e, "string");
  return Cn(t) == "symbol" ? t : t + "";
}
function ds(e, t) {
  if (Cn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var a = n.call(e, t);
    if (Cn(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var de = {
  name: "Button",
  extends: ls,
  inheritAttrs: !1,
  inject: {
    $pcFluid: {
      default: null
    }
  },
  methods: {
    getPTOptions: function(t) {
      var n = t === "root" ? this.ptmi : this.ptm;
      return n(t, {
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
      return H(this.asAttrs, this.a11yAttrs, this.getPTOptions("root"));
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
      return Go(this.fluid) ? !!this.$pcFluid : this.fluid;
    },
    dataP: function() {
      return ht(qe(qe(qe(qe(qe(qe(qe(qe(qe(qe({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge), "loading", this.loading), "fluid", this.hasFluid), "rounded", this.rounded), "raised", this.raised), "outlined", this.outlined || this.variant === "outlined"), "text", this.text || this.variant === "text"), "link", this.link || this.variant === "link"), "vertical", (this.iconPos === "top" || this.iconPos === "bottom") && this.label));
    },
    dataIconP: function() {
      return ht(qe(qe({}, this.iconPos, this.iconPos), this.size, this.size));
    },
    dataLabelP: function() {
      return ht(qe(qe({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge));
    }
  },
  components: {
    SpinnerIcon: qn,
    Badge: ii
  },
  directives: {
    ripple: Hn
  }
}, us = ["data-p"], cs = ["data-p"];
function ps(e, t, n, a, i, s) {
  var p = $e("SpinnerIcon"), h = $e("Badge"), g = Kn("ripple");
  return e.asChild ? ae(e.$slots, "default", {
    key: 1,
    class: oe(e.cx("root")),
    a11yAttrs: s.a11yAttrs
  }) : Fe((l(), se(Ue(e.as), H({
    key: 0,
    class: e.cx("root"),
    "data-p": s.dataP
  }, s.attrs), {
    default: Z(function() {
      return [ae(e.$slots, "default", {}, function() {
        return [e.loading ? ae(e.$slots, "loadingicon", H({
          key: 0,
          class: [e.cx("loadingIcon"), e.cx("icon")]
        }, e.ptm("loadingIcon")), function() {
          return [e.loadingIcon ? (l(), d("span", H({
            key: 0,
            class: [e.cx("loadingIcon"), e.cx("icon"), e.loadingIcon]
          }, e.ptm("loadingIcon")), null, 16)) : (l(), se(p, H({
            key: 1,
            class: [e.cx("loadingIcon"), e.cx("icon")],
            spin: ""
          }, e.ptm("loadingIcon")), null, 16, ["class"]))];
        }) : ae(e.$slots, "icon", H({
          key: 1,
          class: [e.cx("icon")]
        }, e.ptm("icon")), function() {
          return [e.icon ? (l(), d("span", H({
            key: 0,
            class: [e.cx("icon"), e.icon, e.iconClass],
            "data-p": s.dataIconP
          }, e.ptm("icon")), null, 16, us)) : m("", !0)];
        }), e.label ? (l(), d("span", H({
          key: 2,
          class: e.cx("label")
        }, e.ptm("label"), {
          "data-p": s.dataLabelP
        }), c(e.label), 17, cs)) : m("", !0), e.badge ? (l(), se(h, {
          key: 3,
          value: e.badge,
          class: oe(e.badgeClass),
          severity: e.badgeSeverity,
          unstyled: e.unstyled,
          pt: e.ptm("pcBadge")
        }, null, 8, ["value", "class", "severity", "unstyled", "pt"])) : m("", !0)];
      })];
    }),
    _: 3
  }, 16, ["class", "data-p"])), [[g]]);
}
de.render = ps;
var Co = {
  name: "TimesIcon",
  extends: Mt
};
function fs(e) {
  return bs(e) || vs(e) || hs(e) || ms();
}
function ms() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function hs(e, t) {
  if (e) {
    if (typeof e == "string") return eo(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? eo(e, t) : void 0;
  }
}
function vs(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function bs(e) {
  if (Array.isArray(e)) return eo(e);
}
function eo(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
  return a;
}
function gs(e, t, n, a, i, s) {
  return l(), d("svg", H({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), fs(t[0] || (t[0] = [r("path", {
    d: "M8.01186 7.00933L12.27 2.75116C12.341 2.68501 12.398 2.60524 12.4375 2.51661C12.4769 2.42798 12.4982 2.3323 12.4999 2.23529C12.5016 2.13827 12.4838 2.0419 12.4474 1.95194C12.4111 1.86197 12.357 1.78024 12.2884 1.71163C12.2198 1.64302 12.138 1.58893 12.0481 1.55259C11.9581 1.51625 11.8617 1.4984 11.7647 1.50011C11.6677 1.50182 11.572 1.52306 11.4834 1.56255C11.3948 1.60204 11.315 1.65898 11.2488 1.72997L6.99067 5.98814L2.7325 1.72997C2.59553 1.60234 2.41437 1.53286 2.22718 1.53616C2.03999 1.53946 1.8614 1.61529 1.72901 1.74767C1.59663 1.88006 1.5208 2.05865 1.5175 2.24584C1.5142 2.43303 1.58368 2.61419 1.71131 2.75116L5.96948 7.00933L1.71131 11.2675C1.576 11.403 1.5 11.5866 1.5 11.7781C1.5 11.9696 1.576 12.1532 1.71131 12.2887C1.84679 12.424 2.03043 12.5 2.2219 12.5C2.41338 12.5 2.59702 12.424 2.7325 12.2887L6.99067 8.03052L11.2488 12.2887C11.3843 12.424 11.568 12.5 11.7594 12.5C11.9509 12.5 12.1346 12.424 12.27 12.2887C12.4053 12.1532 12.4813 11.9696 12.4813 11.7781C12.4813 11.5866 12.4053 11.403 12.27 11.2675L8.01186 7.00933Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Co.render = gs;
var ai = {
  name: "WindowMaximizeIcon",
  extends: Mt
};
function ys(e) {
  return Is(e) || Cs(e) || ws(e) || ks();
}
function ks() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function ws(e, t) {
  if (e) {
    if (typeof e == "string") return to(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? to(e, t) : void 0;
  }
}
function Cs(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Is(e) {
  if (Array.isArray(e)) return to(e);
}
function to(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
  return a;
}
function Ss(e, t, n, a, i, s) {
  return l(), d("svg", H({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), ys(t[0] || (t[0] = [r("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M7 14H11.8C12.3835 14 12.9431 13.7682 13.3556 13.3556C13.7682 12.9431 14 12.3835 14 11.8V2.2C14 1.61652 13.7682 1.05694 13.3556 0.644365C12.9431 0.231785 12.3835 0 11.8 0H2.2C1.61652 0 1.05694 0.231785 0.644365 0.644365C0.231785 1.05694 0 1.61652 0 2.2V7C0 7.15913 0.063214 7.31174 0.175736 7.42426C0.288258 7.53679 0.44087 7.6 0.6 7.6C0.75913 7.6 0.911742 7.53679 1.02426 7.42426C1.13679 7.31174 1.2 7.15913 1.2 7V2.2C1.2 1.93478 1.30536 1.68043 1.49289 1.49289C1.68043 1.30536 1.93478 1.2 2.2 1.2H11.8C12.0652 1.2 12.3196 1.30536 12.5071 1.49289C12.6946 1.68043 12.8 1.93478 12.8 2.2V11.8C12.8 12.0652 12.6946 12.3196 12.5071 12.5071C12.3196 12.6946 12.0652 12.8 11.8 12.8H7C6.84087 12.8 6.68826 12.8632 6.57574 12.9757C6.46321 13.0883 6.4 13.2409 6.4 13.4C6.4 13.5591 6.46321 13.7117 6.57574 13.8243C6.68826 13.9368 6.84087 14 7 14ZM9.77805 7.42192C9.89013 7.534 10.0415 7.59788 10.2 7.59995C10.3585 7.59788 10.5099 7.534 10.622 7.42192C10.7341 7.30985 10.798 7.15844 10.8 6.99995V3.94242C10.8066 3.90505 10.8096 3.86689 10.8089 3.82843C10.8079 3.77159 10.7988 3.7157 10.7824 3.6623C10.756 3.55552 10.701 3.45698 10.622 3.37798C10.5099 3.2659 10.3585 3.20202 10.2 3.19995H7.00002C6.84089 3.19995 6.68828 3.26317 6.57576 3.37569C6.46324 3.48821 6.40002 3.64082 6.40002 3.79995C6.40002 3.95908 6.46324 4.11169 6.57576 4.22422C6.68828 4.33674 6.84089 4.39995 7.00002 4.39995H8.80006L6.19997 7.00005C6.10158 7.11005 6.04718 7.25246 6.04718 7.40005C6.04718 7.54763 6.10158 7.69004 6.19997 7.80005C6.30202 7.91645 6.44561 7.98824 6.59997 8.00005C6.75432 7.98824 6.89791 7.91645 6.99997 7.80005L9.60002 5.26841V6.99995C9.6021 7.15844 9.66598 7.30985 9.77805 7.42192ZM1.4 14H3.8C4.17066 13.9979 4.52553 13.8498 4.78763 13.5877C5.04973 13.3256 5.1979 12.9707 5.2 12.6V10.2C5.1979 9.82939 5.04973 9.47452 4.78763 9.21242C4.52553 8.95032 4.17066 8.80215 3.8 8.80005H1.4C1.02934 8.80215 0.674468 8.95032 0.412371 9.21242C0.150274 9.47452 0.00210008 9.82939 0 10.2V12.6C0.00210008 12.9707 0.150274 13.3256 0.412371 13.5877C0.674468 13.8498 1.02934 13.9979 1.4 14ZM1.25858 10.0586C1.29609 10.0211 1.34696 10 1.4 10H3.8C3.85304 10 3.90391 10.0211 3.94142 10.0586C3.97893 10.0961 4 10.147 4 10.2V12.6C4 12.6531 3.97893 12.704 3.94142 12.7415C3.90391 12.779 3.85304 12.8 3.8 12.8H1.4C1.34696 12.8 1.29609 12.779 1.25858 12.7415C1.22107 12.704 1.2 12.6531 1.2 12.6V10.2C1.2 10.147 1.22107 10.0961 1.25858 10.0586Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
ai.render = Ss;
var si = {
  name: "WindowMinimizeIcon",
  extends: Mt
};
function $s(e) {
  return As(e) || Os(e) || xs(e) || _s();
}
function _s() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function xs(e, t) {
  if (e) {
    if (typeof e == "string") return no(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? no(e, t) : void 0;
  }
}
function Os(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function As(e) {
  if (Array.isArray(e)) return no(e);
}
function no(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
  return a;
}
function Ls(e, t, n, a, i, s) {
  return l(), d("svg", H({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), $s(t[0] || (t[0] = [r("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M11.8 0H2.2C1.61652 0 1.05694 0.231785 0.644365 0.644365C0.231785 1.05694 0 1.61652 0 2.2V7C0 7.15913 0.063214 7.31174 0.175736 7.42426C0.288258 7.53679 0.44087 7.6 0.6 7.6C0.75913 7.6 0.911742 7.53679 1.02426 7.42426C1.13679 7.31174 1.2 7.15913 1.2 7V2.2C1.2 1.93478 1.30536 1.68043 1.49289 1.49289C1.68043 1.30536 1.93478 1.2 2.2 1.2H11.8C12.0652 1.2 12.3196 1.30536 12.5071 1.49289C12.6946 1.68043 12.8 1.93478 12.8 2.2V11.8C12.8 12.0652 12.6946 12.3196 12.5071 12.5071C12.3196 12.6946 12.0652 12.8 11.8 12.8H7C6.84087 12.8 6.68826 12.8632 6.57574 12.9757C6.46321 13.0883 6.4 13.2409 6.4 13.4C6.4 13.5591 6.46321 13.7117 6.57574 13.8243C6.68826 13.9368 6.84087 14 7 14H11.8C12.3835 14 12.9431 13.7682 13.3556 13.3556C13.7682 12.9431 14 12.3835 14 11.8V2.2C14 1.61652 13.7682 1.05694 13.3556 0.644365C12.9431 0.231785 12.3835 0 11.8 0ZM6.368 7.952C6.44137 7.98326 6.52025 7.99958 6.6 8H9.8C9.95913 8 10.1117 7.93678 10.2243 7.82426C10.3368 7.71174 10.4 7.55913 10.4 7.4C10.4 7.24087 10.3368 7.08826 10.2243 6.97574C10.1117 6.86321 9.95913 6.8 9.8 6.8H8.048L10.624 4.224C10.73 4.11026 10.7877 3.95982 10.7849 3.80438C10.7822 3.64894 10.7192 3.50063 10.6093 3.3907C10.4994 3.28077 10.3511 3.2178 10.1956 3.21506C10.0402 3.21232 9.88974 3.27002 9.776 3.376L7.2 5.952V4.2C7.2 4.04087 7.13679 3.88826 7.02426 3.77574C6.91174 3.66321 6.75913 3.6 6.6 3.6C6.44087 3.6 6.28826 3.66321 6.17574 3.77574C6.06321 3.88826 6 4.04087 6 4.2V7.4C6.00042 7.47975 6.01674 7.55862 6.048 7.632C6.07656 7.70442 6.11971 7.7702 6.17475 7.82524C6.2298 7.88029 6.29558 7.92344 6.368 7.952ZM1.4 8.80005H3.8C4.17066 8.80215 4.52553 8.95032 4.78763 9.21242C5.04973 9.47452 5.1979 9.82939 5.2 10.2V12.6C5.1979 12.9707 5.04973 13.3256 4.78763 13.5877C4.52553 13.8498 4.17066 13.9979 3.8 14H1.4C1.02934 13.9979 0.674468 13.8498 0.412371 13.5877C0.150274 13.3256 0.00210008 12.9707 0 12.6V10.2C0.00210008 9.82939 0.150274 9.47452 0.412371 9.21242C0.674468 8.95032 1.02934 8.80215 1.4 8.80005ZM3.94142 12.7415C3.97893 12.704 4 12.6531 4 12.6V10.2C4 10.147 3.97893 10.0961 3.94142 10.0586C3.90391 10.0211 3.85304 10 3.8 10H1.4C1.34696 10 1.29609 10.0211 1.25858 10.0586C1.22107 10.0961 1.2 10.147 1.2 10.2V12.6C1.2 12.6531 1.22107 12.704 1.25858 12.7415C1.29609 12.779 1.34696 12.8 1.4 12.8H3.8C3.85304 12.8 3.90391 12.779 3.94142 12.7415Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
si.render = Ls;
var Ps = nt.extend({
  name: "focustrap-directive"
}), Ts = Ci.extend({
  style: Ps
});
function In(e) {
  "@babel/helpers - typeof";
  return In = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, In(e);
}
function Lo(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    t && (a = a.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), n.push.apply(n, a);
  }
  return n;
}
function Po(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Lo(Object(n), !0).forEach(function(a) {
      zs(e, a, n[a]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Lo(Object(n)).forEach(function(a) {
      Object.defineProperty(e, a, Object.getOwnPropertyDescriptor(n, a));
    });
  }
  return e;
}
function zs(e, t, n) {
  return (t = Es(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function Es(e) {
  var t = Ms(e, "string");
  return In(t) == "symbol" ? t : t + "";
}
function Ms(e, t) {
  if (In(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var a = n.call(e, t);
    if (In(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Ds = Ts.extend("focustrap", {
  mounted: function(t, n) {
    var a = n.value || {}, i = a.disabled;
    i || (this.createHiddenFocusableElements(t, n), this.bind(t, n), this.autoElementFocus(t, n)), t.setAttribute("data-pd-focustrap", !0), this.$el = t;
  },
  updated: function(t, n) {
    var a = n.value || {}, i = a.disabled;
    i && this.unbind(t);
  },
  unmounted: function(t) {
    this.unbind(t);
  },
  methods: {
    getComputedSelector: function(t) {
      return ':not(.p-hidden-focusable):not([data-p-hidden-focusable="true"])'.concat(t ?? "");
    },
    bind: function(t, n) {
      var a = this, i = n.value || {}, s = i.onFocusIn, p = i.onFocusOut;
      t.$_pfocustrap_mutationobserver = new MutationObserver(function(h) {
        h.forEach(function(g) {
          if (g.type === "childList" && !t.contains(document.activeElement)) {
            var v = function(S) {
              var $ = $o(S) ? $o(S, a.getComputedSelector(t.$_pfocustrap_focusableselector)) ? S : en(t, a.getComputedSelector(t.$_pfocustrap_focusableselector)) : en(S);
              return nn($) ? $ : S.nextSibling && v(S.nextSibling);
            };
            Ee(v(g.nextSibling));
          }
        });
      }), t.$_pfocustrap_mutationobserver.disconnect(), t.$_pfocustrap_mutationobserver.observe(t, {
        childList: !0
      }), t.$_pfocustrap_focusinlistener = function(h) {
        return s && s(h);
      }, t.$_pfocustrap_focusoutlistener = function(h) {
        return p && p(h);
      }, t.addEventListener("focusin", t.$_pfocustrap_focusinlistener), t.addEventListener("focusout", t.$_pfocustrap_focusoutlistener);
    },
    unbind: function(t) {
      t.$_pfocustrap_mutationobserver && t.$_pfocustrap_mutationobserver.disconnect(), t.$_pfocustrap_focusinlistener && t.removeEventListener("focusin", t.$_pfocustrap_focusinlistener) && (t.$_pfocustrap_focusinlistener = null), t.$_pfocustrap_focusoutlistener && t.removeEventListener("focusout", t.$_pfocustrap_focusoutlistener) && (t.$_pfocustrap_focusoutlistener = null);
    },
    autoFocus: function(t) {
      this.autoElementFocus(this.$el, {
        value: Po(Po({}, t), {}, {
          autoFocus: !0
        })
      });
    },
    autoElementFocus: function(t, n) {
      var a = n.value || {}, i = a.autoFocusSelector, s = i === void 0 ? "" : i, p = a.firstFocusableSelector, h = p === void 0 ? "" : p, g = a.autoFocus, v = g === void 0 ? !1 : g, k = en(t, "[autofocus]".concat(this.getComputedSelector(s)));
      v && !k && (k = en(t, this.getComputedSelector(h))), Ee(k);
    },
    onFirstHiddenElementFocus: function(t) {
      var n, a = t.currentTarget, i = t.relatedTarget, s = i === a.$_pfocustrap_lasthiddenfocusableelement || !((n = this.$el) !== null && n !== void 0 && n.contains(i)) ? en(a.parentElement, this.getComputedSelector(a.$_pfocustrap_focusableselector)) : a.$_pfocustrap_lasthiddenfocusableelement;
      Ee(s);
    },
    onLastHiddenElementFocus: function(t) {
      var n, a = t.currentTarget, i = t.relatedTarget, s = i === a.$_pfocustrap_firsthiddenfocusableelement || !((n = this.$el) !== null && n !== void 0 && n.contains(i)) ? Zo(a.parentElement, this.getComputedSelector(a.$_pfocustrap_focusableselector)) : a.$_pfocustrap_firsthiddenfocusableelement;
      Ee(s);
    },
    createHiddenFocusableElements: function(t, n) {
      var a = this, i = n.value || {}, s = i.tabIndex, p = s === void 0 ? 0 : s, h = i.firstFocusableSelector, g = h === void 0 ? "" : h, v = i.lastFocusableSelector, k = v === void 0 ? "" : v, S = function(F) {
        return Ii("span", {
          class: "p-hidden-accessible p-hidden-focusable",
          tabIndex: p,
          role: "presentation",
          "aria-hidden": !0,
          "data-p-hidden-accessible": !0,
          "data-p-hidden-focusable": !0,
          onFocus: F?.bind(a)
        });
      }, $ = S(this.onFirstHiddenElementFocus), x = S(this.onLastHiddenElementFocus);
      $.$_pfocustrap_lasthiddenfocusableelement = x, $.$_pfocustrap_focusableselector = g, $.setAttribute("data-pc-section", "firstfocusableelement"), x.$_pfocustrap_firsthiddenfocusableelement = $, x.$_pfocustrap_focusableselector = k, x.setAttribute("data-pc-section", "lastfocusableelement"), t.prepend($), t.append(x);
    }
  }
});
function To() {
  $i({
    variableName: Yo("scrollbar.width").name
  });
}
function zo() {
  Si({
    variableName: Yo("scrollbar.width").name
  });
}
var Bs = `
    .p-dialog {
        max-height: 90%;
        transform: scale(1);
        border-radius: dt('dialog.border.radius');
        box-shadow: dt('dialog.shadow');
        background: dt('dialog.background');
        border: 1px solid dt('dialog.border.color');
        color: dt('dialog.color');
        will-change: transform;
    }

    .p-dialog-content {
        overflow-y: auto;
        padding: dt('dialog.content.padding');
        flex-grow: 1;
    }

    .p-dialog-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-shrink: 0;
        padding: dt('dialog.header.padding');
    }

    .p-dialog-title {
        font-weight: dt('dialog.title.font.weight');
        font-size: dt('dialog.title.font.size');
    }

    .p-dialog-footer {
        flex-shrink: 0;
        padding: dt('dialog.footer.padding');
        display: flex;
        justify-content: flex-end;
        gap: dt('dialog.footer.gap');
    }

    .p-dialog-header-actions {
        display: flex;
        align-items: center;
        gap: dt('dialog.header.gap');
    }

    .p-dialog-top .p-dialog,
    .p-dialog-bottom .p-dialog,
    .p-dialog-left .p-dialog,
    .p-dialog-right .p-dialog,
    .p-dialog-topleft .p-dialog,
    .p-dialog-topright .p-dialog,
    .p-dialog-bottomleft .p-dialog,
    .p-dialog-bottomright .p-dialog {
        margin: 1rem;
    }

    .p-dialog-maximized {
        width: 100vw !important;
        height: 100vh !important;
        top: 0px !important;
        left: 0px !important;
        max-height: 100%;
        height: 100%;
        border-radius: 0;
    }

    .p-dialog .p-resizable-handle {
        position: absolute;
        font-size: 0.1px;
        display: block;
        cursor: se-resize;
        width: 12px;
        height: 12px;
        right: 1px;
        bottom: 1px;
    }

    .p-dialog-enter-active {
        animation: p-animate-dialog-enter 300ms cubic-bezier(.19,1,.22,1);
    }

    .p-dialog-leave-active {
        animation: p-animate-dialog-leave 300ms cubic-bezier(.19,1,.22,1);
    }

    @keyframes p-animate-dialog-enter {
        from {
            opacity: 0;
            transform: scale(0.93);
        }
    }

    @keyframes p-animate-dialog-leave {
        to {
            opacity: 0;
            transform: scale(0.93);
        }
    }
`, Rs = {
  mask: function(t) {
    var n = t.position, a = t.modal;
    return {
      position: "fixed",
      height: "100%",
      width: "100%",
      left: 0,
      top: 0,
      display: "flex",
      justifyContent: n === "left" || n === "topleft" || n === "bottomleft" ? "flex-start" : n === "right" || n === "topright" || n === "bottomright" ? "flex-end" : "center",
      alignItems: n === "top" || n === "topleft" || n === "topright" ? "flex-start" : n === "bottom" || n === "bottomleft" || n === "bottomright" ? "flex-end" : "center",
      pointerEvents: a ? "auto" : "none"
    };
  },
  root: {
    display: "flex",
    flexDirection: "column",
    pointerEvents: "auto"
  }
}, Vs = {
  mask: function(t) {
    var n = t.props, a = ["left", "right", "top", "topleft", "topright", "bottom", "bottomleft", "bottomright"], i = a.find(function(s) {
      return s === n.position;
    });
    return ["p-dialog-mask", {
      "p-overlay-mask p-overlay-mask-enter-active": n.modal
    }, i ? "p-dialog-".concat(i) : ""];
  },
  root: function(t) {
    var n = t.props, a = t.instance;
    return ["p-dialog p-component", {
      "p-dialog-maximized": n.maximizable && a.maximized
    }];
  },
  header: "p-dialog-header",
  title: "p-dialog-title",
  headerActions: "p-dialog-header-actions",
  pcMaximizeButton: "p-dialog-maximize-button",
  pcCloseButton: "p-dialog-close-button",
  content: "p-dialog-content",
  footer: "p-dialog-footer"
}, Fs = nt.extend({
  name: "dialog",
  style: Bs,
  classes: Vs,
  inlineStyles: Rs
}), Us = {
  name: "BaseDialog",
  extends: It,
  props: {
    header: {
      type: null,
      default: null
    },
    footer: {
      type: null,
      default: null
    },
    visible: {
      type: Boolean,
      default: !1
    },
    modal: {
      type: Boolean,
      default: null
    },
    contentStyle: {
      type: null,
      default: null
    },
    contentClass: {
      type: String,
      default: null
    },
    contentProps: {
      type: null,
      default: null
    },
    maximizable: {
      type: Boolean,
      default: !1
    },
    dismissableMask: {
      type: Boolean,
      default: !1
    },
    closable: {
      type: Boolean,
      default: !0
    },
    closeOnEscape: {
      type: Boolean,
      default: !0
    },
    showHeader: {
      type: Boolean,
      default: !0
    },
    blockScroll: {
      type: Boolean,
      default: !1
    },
    baseZIndex: {
      type: Number,
      default: 0
    },
    autoZIndex: {
      type: Boolean,
      default: !0
    },
    position: {
      type: String,
      default: "center"
    },
    breakpoints: {
      type: Object,
      default: null
    },
    draggable: {
      type: Boolean,
      default: !0
    },
    keepInViewport: {
      type: Boolean,
      default: !0
    },
    minX: {
      type: Number,
      default: 0
    },
    minY: {
      type: Number,
      default: 0
    },
    appendTo: {
      type: [String, Object],
      default: "body"
    },
    closeIcon: {
      type: String,
      default: void 0
    },
    maximizeIcon: {
      type: String,
      default: void 0
    },
    minimizeIcon: {
      type: String,
      default: void 0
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
    maximizeButtonProps: {
      type: Object,
      default: function() {
        return {
          severity: "secondary",
          text: !0,
          rounded: !0
        };
      }
    },
    _instance: null
  },
  style: Fs,
  provide: function() {
    return {
      $pcDialog: this,
      $parentInstance: this
    };
  }
}, li = {
  name: "Dialog",
  extends: Us,
  inheritAttrs: !1,
  emits: ["update:visible", "show", "hide", "after-hide", "maximize", "unmaximize", "dragstart", "dragend"],
  provide: function() {
    var t = this;
    return {
      dialogRef: q(function() {
        return t._instance;
      })
    };
  },
  data: function() {
    return {
      containerVisible: this.visible,
      maximized: !1,
      focusableMax: null,
      focusableClose: null,
      target: null
    };
  },
  documentKeydownListener: null,
  container: null,
  mask: null,
  content: null,
  headerContainer: null,
  footerContainer: null,
  maximizableButton: null,
  closeButton: null,
  styleElement: null,
  dragging: null,
  documentDragListener: null,
  documentDragEndListener: null,
  lastPageX: null,
  lastPageY: null,
  maskMouseDownTarget: null,
  updated: function() {
    this.visible && (this.containerVisible = this.visible);
  },
  beforeUnmount: function() {
    this.unbindDocumentState(), this.unbindGlobalListeners(), this.destroyStyle(), this.mask && this.autoZIndex && on.clear(this.mask), this.container = null, this.mask = null;
  },
  mounted: function() {
    this.breakpoints && this.createStyle();
  },
  methods: {
    close: function() {
      this.$emit("update:visible", !1);
    },
    onEnter: function() {
      this.$emit("show"), this.target = document.activeElement, this.enableDocumentSettings(), this.bindGlobalListeners(), this.autoZIndex && on.set("modal", this.mask, this.baseZIndex || this.$primevue.config.zIndex.modal);
    },
    onAfterEnter: function() {
      this.focus();
    },
    onBeforeLeave: function() {
      this.modal && !this.isUnstyled && Ai(this.mask, "p-overlay-mask-leave-active"), this.dragging && this.documentDragEndListener && this.documentDragEndListener();
    },
    onLeave: function() {
      this.$emit("hide"), Ee(this.target), this.target = null, this.focusableClose = null, this.focusableMax = null;
    },
    onAfterLeave: function() {
      this.autoZIndex && on.clear(this.mask), this.containerVisible = !1, this.unbindDocumentState(), this.unbindGlobalListeners(), this.$emit("after-hide");
    },
    onMaskMouseDown: function(t) {
      this.maskMouseDownTarget = t.target;
    },
    onMaskMouseUp: function() {
      this.dismissableMask && this.modal && this.mask === this.maskMouseDownTarget && this.close();
    },
    focus: function() {
      var t = function(i) {
        return i && i.querySelector("[autofocus]");
      }, n = this.$slots.footer && t(this.footerContainer);
      n || (n = this.$slots.header && t(this.headerContainer), n || (n = this.$slots.default && t(this.content), n || (this.maximizable ? (this.focusableMax = !0, n = this.maximizableButton) : (this.focusableClose = !0, n = this.closeButton)))), n && Ee(n, {
        focusVisible: !0
      });
    },
    maximize: function(t) {
      this.maximized ? (this.maximized = !1, this.$emit("unmaximize", t)) : (this.maximized = !0, this.$emit("maximize", t)), this.modal || (this.maximized ? To() : zo());
    },
    enableDocumentSettings: function() {
      (this.modal || !this.modal && this.blockScroll || this.maximizable && this.maximized) && To();
    },
    unbindDocumentState: function() {
      (this.modal || !this.modal && this.blockScroll || this.maximizable && this.maximized) && zo();
    },
    onKeyDown: function(t) {
      t.code === "Escape" && this.closeOnEscape && !t.isComposing && this.close();
    },
    bindDocumentKeyDownListener: function() {
      this.documentKeydownListener || (this.documentKeydownListener = this.onKeyDown.bind(this), window.document.addEventListener("keydown", this.documentKeydownListener));
    },
    unbindDocumentKeyDownListener: function() {
      this.documentKeydownListener && (window.document.removeEventListener("keydown", this.documentKeydownListener), this.documentKeydownListener = null);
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
    maximizableRef: function(t) {
      this.maximizableButton = t ? t.$el : void 0;
    },
    closeButtonRef: function(t) {
      this.closeButton = t ? t.$el : void 0;
    },
    createStyle: function() {
      if (!this.styleElement && !this.isUnstyled) {
        var t;
        this.styleElement = document.createElement("style"), this.styleElement.type = "text/css", Oi(this.styleElement, "nonce", (t = this.$primevue) === null || t === void 0 || (t = t.config) === null || t === void 0 || (t = t.csp) === null || t === void 0 ? void 0 : t.nonce), document.head.appendChild(this.styleElement);
        var n = "";
        for (var a in this.breakpoints)
          n += `
                        @media screen and (max-width: `.concat(a, `) {
                            .p-dialog[`).concat(this.$attrSelector, `] {
                                width: `).concat(this.breakpoints[a], ` !important;
                            }
                        }
                    `);
        this.styleElement.innerHTML = n;
      }
    },
    destroyStyle: function() {
      this.styleElement && (document.head.removeChild(this.styleElement), this.styleElement = null);
    },
    initDrag: function(t) {
      t.target.closest("div").getAttribute("data-pc-section") !== "headeractions" && this.draggable && (this.dragging = !0, this.lastPageX = t.pageX, this.lastPageY = t.pageY, this.container.style.margin = "0", document.body.setAttribute("data-p-unselectable-text", "true"), !this.isUnstyled && Qo(document.body, {
        "user-select": "none"
      }), this.$emit("dragstart", t));
    },
    bindGlobalListeners: function() {
      this.draggable && (this.bindDocumentDragListener(), this.bindDocumentDragEndListener()), this.closeOnEscape && this.bindDocumentKeyDownListener();
    },
    unbindGlobalListeners: function() {
      this.unbindDocumentDragListener(), this.unbindDocumentDragEndListener(), this.unbindDocumentKeyDownListener();
    },
    bindDocumentDragListener: function() {
      var t = this;
      this.documentDragListener = function(n) {
        if (t.dragging) {
          var a = Jo(t.container), i = _i(t.container), s = n.pageX - t.lastPageX, p = n.pageY - t.lastPageY, h = t.container.getBoundingClientRect(), g = h.left + s, v = h.top + p, k = xi(), S = getComputedStyle(t.container), $ = parseFloat(S.marginLeft), x = parseFloat(S.marginTop);
          t.container.style.position = "fixed", t.keepInViewport ? (g >= t.minX && g + a < k.width && (t.lastPageX = n.pageX, t.container.style.left = g - $ + "px"), v >= t.minY && v + i < k.height && (t.lastPageY = n.pageY, t.container.style.top = v - x + "px")) : (t.lastPageX = n.pageX, t.container.style.left = g - $ + "px", t.lastPageY = n.pageY, t.container.style.top = v - x + "px");
        }
      }, window.document.addEventListener("mousemove", this.documentDragListener);
    },
    unbindDocumentDragListener: function() {
      this.documentDragListener && (window.document.removeEventListener("mousemove", this.documentDragListener), this.documentDragListener = null);
    },
    bindDocumentDragEndListener: function() {
      var t = this;
      this.documentDragEndListener = function(n) {
        t.dragging && (t.dragging = !1, document.body.removeAttribute("data-p-unselectable-text"), !t.isUnstyled && (document.body.style["user-select"] = ""), t.$emit("dragend", n));
      }, window.document.addEventListener("mouseup", this.documentDragEndListener);
    },
    unbindDocumentDragEndListener: function() {
      this.documentDragEndListener && (window.document.removeEventListener("mouseup", this.documentDragEndListener), this.documentDragEndListener = null);
    }
  },
  computed: {
    maximizeIconComponent: function() {
      return this.maximized ? this.minimizeIcon ? "span" : "WindowMinimizeIcon" : this.maximizeIcon ? "span" : "WindowMaximizeIcon";
    },
    ariaLabelledById: function() {
      return this.header != null || this.$attrs["aria-labelledby"] !== null ? this.$id + "_header" : null;
    },
    closeAriaLabel: function() {
      return this.$primevue.config.locale.aria ? this.$primevue.config.locale.aria.close : void 0;
    },
    dataP: function() {
      return ht({
        maximized: this.maximized,
        modal: this.modal
      });
    }
  },
  directives: {
    ripple: Hn,
    focustrap: Ds
  },
  components: {
    Button: de,
    Portal: Xo,
    WindowMinimizeIcon: si,
    WindowMaximizeIcon: ai,
    TimesIcon: Co
  }
};
function Sn(e) {
  "@babel/helpers - typeof";
  return Sn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, Sn(e);
}
function Eo(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    t && (a = a.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), n.push.apply(n, a);
  }
  return n;
}
function Mo(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Eo(Object(n), !0).forEach(function(a) {
      Hs(e, a, n[a]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Eo(Object(n)).forEach(function(a) {
      Object.defineProperty(e, a, Object.getOwnPropertyDescriptor(n, a));
    });
  }
  return e;
}
function Hs(e, t, n) {
  return (t = Ks(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function Ks(e) {
  var t = js(e, "string");
  return Sn(t) == "symbol" ? t : t + "";
}
function js(e, t) {
  if (Sn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var a = n.call(e, t);
    if (Sn(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Ns = ["data-p"], qs = ["aria-labelledby", "aria-modal", "data-p"], Ws = ["id"], Gs = ["data-p"];
function Zs(e, t, n, a, i, s) {
  var p = $e("Button"), h = $e("Portal"), g = Kn("focustrap");
  return l(), se(h, {
    appendTo: e.appendTo
  }, {
    default: Z(function() {
      return [i.containerVisible ? (l(), d("div", H({
        key: 0,
        ref: s.maskRef,
        class: e.cx("mask"),
        style: e.sx("mask", !0, {
          position: e.position,
          modal: e.modal
        }),
        onMousedown: t[1] || (t[1] = function() {
          return s.onMaskMouseDown && s.onMaskMouseDown.apply(s, arguments);
        }),
        onMouseup: t[2] || (t[2] = function() {
          return s.onMaskMouseUp && s.onMaskMouseUp.apply(s, arguments);
        }),
        "data-p": s.dataP
      }, e.ptm("mask")), [f(fo, H({
        name: "p-dialog",
        onEnter: s.onEnter,
        onAfterEnter: s.onAfterEnter,
        onBeforeLeave: s.onBeforeLeave,
        onLeave: s.onLeave,
        onAfterLeave: s.onAfterLeave,
        appear: ""
      }, e.ptm("transition")), {
        default: Z(function() {
          return [e.visible ? Fe((l(), d("div", H({
            key: 0,
            ref: s.containerRef,
            class: e.cx("root"),
            style: e.sx("root"),
            role: "dialog",
            "aria-labelledby": s.ariaLabelledById,
            "aria-modal": e.modal,
            "data-p": s.dataP
          }, e.ptmi("root")), [e.$slots.container ? ae(e.$slots, "container", {
            key: 0,
            closeCallback: s.close,
            maximizeCallback: function(k) {
              return s.maximize(k);
            },
            initDragCallback: s.initDrag
          }) : (l(), d(J, {
            key: 1
          }, [e.showHeader ? (l(), d("div", H({
            key: 0,
            ref: s.headerContainerRef,
            class: e.cx("header"),
            onMousedown: t[0] || (t[0] = function() {
              return s.initDrag && s.initDrag.apply(s, arguments);
            })
          }, e.ptm("header")), [ae(e.$slots, "header", {
            class: oe(e.cx("title"))
          }, function() {
            return [e.header ? (l(), d("span", H({
              key: 0,
              id: s.ariaLabelledById,
              class: e.cx("title")
            }, e.ptm("title")), c(e.header), 17, Ws)) : m("", !0)];
          }), r("div", H({
            class: e.cx("headerActions")
          }, e.ptm("headerActions")), [e.maximizable ? ae(e.$slots, "maximizebutton", {
            key: 0,
            maximized: i.maximized,
            maximizeCallback: function(k) {
              return s.maximize(k);
            }
          }, function() {
            return [f(p, H({
              ref: s.maximizableRef,
              autofocus: i.focusableMax,
              class: e.cx("pcMaximizeButton"),
              onClick: s.maximize,
              tabindex: e.maximizable ? "0" : "-1",
              unstyled: e.unstyled
            }, e.maximizeButtonProps, {
              pt: e.ptm("pcMaximizeButton"),
              "data-pc-group-section": "headericon"
            }), {
              icon: Z(function(v) {
                return [ae(e.$slots, "maximizeicon", {
                  maximized: i.maximized
                }, function() {
                  return [(l(), se(Ue(s.maximizeIconComponent), H({
                    class: [v.class, i.maximized ? e.minimizeIcon : e.maximizeIcon]
                  }, e.ptm("pcMaximizeButton").icon), null, 16, ["class"]))];
                })];
              }),
              _: 3
            }, 16, ["autofocus", "class", "onClick", "tabindex", "unstyled", "pt"])];
          }) : m("", !0), e.closable ? ae(e.$slots, "closebutton", {
            key: 1,
            closeCallback: s.close
          }, function() {
            return [f(p, H({
              ref: s.closeButtonRef,
              autofocus: i.focusableClose,
              class: e.cx("pcCloseButton"),
              onClick: s.close,
              "aria-label": s.closeAriaLabel,
              unstyled: e.unstyled
            }, e.closeButtonProps, {
              pt: e.ptm("pcCloseButton"),
              "data-pc-group-section": "headericon"
            }), {
              icon: Z(function(v) {
                return [ae(e.$slots, "closeicon", {}, function() {
                  return [(l(), se(Ue(e.closeIcon ? "span" : "TimesIcon"), H({
                    class: [e.closeIcon, v.class]
                  }, e.ptm("pcCloseButton").icon), null, 16, ["class"]))];
                })];
              }),
              _: 3
            }, 16, ["autofocus", "class", "onClick", "aria-label", "unstyled", "pt"])];
          }) : m("", !0)], 16)], 16)) : m("", !0), r("div", H({
            ref: s.contentRef,
            class: [e.cx("content"), e.contentClass],
            style: e.contentStyle,
            "data-p": s.dataP
          }, Mo(Mo({}, e.contentProps), e.ptm("content"))), [ae(e.$slots, "default")], 16, Gs), e.footer || e.$slots.footer ? (l(), d("div", H({
            key: 1,
            ref: s.footerContainerRef,
            class: e.cx("footer")
          }, e.ptm("footer")), [ae(e.$slots, "footer", {}, function() {
            return [A(c(e.footer), 1)];
          })], 16)) : m("", !0)], 64))], 16, qs)), [[g, {
            disabled: !e.modal
          }]]) : m("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onBeforeLeave", "onLeave", "onAfterLeave"])], 16, Ns)) : m("", !0)];
    }),
    _: 3
  }, 8, ["appendTo"]);
}
li.render = Zs;
var ri = {
  name: "BlankIcon",
  extends: Mt
};
function Ys(e) {
  return el(e) || Qs(e) || Js(e) || Xs();
}
function Xs() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Js(e, t) {
  if (e) {
    if (typeof e == "string") return oo(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? oo(e, t) : void 0;
  }
}
function Qs(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function el(e) {
  if (Array.isArray(e)) return oo(e);
}
function oo(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
  return a;
}
function tl(e, t, n, a, i, s) {
  return l(), d("svg", H({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Ys(t[0] || (t[0] = [r("rect", {
    width: "1",
    height: "1",
    fill: "currentColor",
    "fill-opacity": "0"
  }, null, -1)])), 16);
}
ri.render = tl;
var di = {
  name: "CheckIcon",
  extends: Mt
};
function nl(e) {
  return sl(e) || al(e) || il(e) || ol();
}
function ol() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function il(e, t) {
  if (e) {
    if (typeof e == "string") return io(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? io(e, t) : void 0;
  }
}
function al(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function sl(e) {
  if (Array.isArray(e)) return io(e);
}
function io(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
  return a;
}
function ll(e, t, n, a, i, s) {
  return l(), d("svg", H({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), nl(t[0] || (t[0] = [r("path", {
    d: "M4.86199 11.5948C4.78717 11.5923 4.71366 11.5745 4.64596 11.5426C4.57826 11.5107 4.51779 11.4652 4.46827 11.4091L0.753985 7.69483C0.683167 7.64891 0.623706 7.58751 0.580092 7.51525C0.536478 7.44299 0.509851 7.36177 0.502221 7.27771C0.49459 7.19366 0.506156 7.10897 0.536046 7.03004C0.565935 6.95111 0.613367 6.88 0.674759 6.82208C0.736151 6.76416 0.8099 6.72095 0.890436 6.69571C0.970973 6.67046 1.05619 6.66385 1.13966 6.67635C1.22313 6.68886 1.30266 6.72017 1.37226 6.76792C1.44186 6.81567 1.4997 6.8786 1.54141 6.95197L4.86199 10.2503L12.6397 2.49483C12.7444 2.42694 12.8689 2.39617 12.9932 2.40745C13.1174 2.41873 13.2343 2.47141 13.3251 2.55705C13.4159 2.64268 13.4753 2.75632 13.4938 2.87973C13.5123 3.00315 13.4888 3.1292 13.4271 3.23768L5.2557 11.4091C5.20618 11.4652 5.14571 11.5107 5.07801 11.5426C5.01031 11.5745 4.9368 11.5923 4.86199 11.5948Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
di.render = ll;
var ui = {
  name: "SearchIcon",
  extends: Mt
};
function rl(e) {
  return pl(e) || cl(e) || ul(e) || dl();
}
function dl() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function ul(e, t) {
  if (e) {
    if (typeof e == "string") return ao(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ao(e, t) : void 0;
  }
}
function cl(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function pl(e) {
  if (Array.isArray(e)) return ao(e);
}
function ao(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
  return a;
}
function fl(e, t, n, a, i, s) {
  return l(), d("svg", H({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), rl(t[0] || (t[0] = [r("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M2.67602 11.0265C3.6661 11.688 4.83011 12.0411 6.02086 12.0411C6.81149 12.0411 7.59438 11.8854 8.32483 11.5828C8.87005 11.357 9.37808 11.0526 9.83317 10.6803L12.9769 13.8241C13.0323 13.8801 13.0983 13.9245 13.171 13.9548C13.2438 13.985 13.3219 14.0003 13.4007 14C13.4795 14.0003 13.5575 13.985 13.6303 13.9548C13.7031 13.9245 13.7691 13.8801 13.8244 13.8241C13.9367 13.7116 13.9998 13.5592 13.9998 13.4003C13.9998 13.2414 13.9367 13.089 13.8244 12.9765L10.6807 9.8328C11.053 9.37773 11.3573 8.86972 11.5831 8.32452C11.8857 7.59408 12.0414 6.81119 12.0414 6.02056C12.0414 4.8298 11.6883 3.66579 11.0268 2.67572C10.3652 1.68564 9.42494 0.913972 8.32483 0.45829C7.22472 0.00260857 6.01418 -0.116618 4.84631 0.115686C3.67844 0.34799 2.60568 0.921393 1.76369 1.76338C0.921698 2.60537 0.348296 3.67813 0.115991 4.84601C-0.116313 6.01388 0.00291375 7.22441 0.458595 8.32452C0.914277 9.42464 1.68595 10.3649 2.67602 11.0265ZM3.35565 2.0158C4.14456 1.48867 5.07206 1.20731 6.02086 1.20731C7.29317 1.20731 8.51338 1.71274 9.41304 2.6124C10.3127 3.51206 10.8181 4.73226 10.8181 6.00457C10.8181 6.95337 10.5368 7.88088 10.0096 8.66978C9.48251 9.45868 8.73328 10.0736 7.85669 10.4367C6.98011 10.7997 6.01554 10.8947 5.08496 10.7096C4.15439 10.5245 3.2996 10.0676 2.62869 9.39674C1.95778 8.72583 1.50089 7.87104 1.31579 6.94046C1.13068 6.00989 1.22568 5.04532 1.58878 4.16874C1.95187 3.29215 2.56675 2.54292 3.35565 2.0158Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
ui.render = fl;
var ml = `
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
`, hl = {
  root: "p-iconfield"
}, vl = nt.extend({
  name: "iconfield",
  style: ml,
  classes: hl
}), bl = {
  name: "BaseIconField",
  extends: It,
  style: vl,
  provide: function() {
    return {
      $pcIconField: this,
      $parentInstance: this
    };
  }
}, ci = {
  name: "IconField",
  extends: bl,
  inheritAttrs: !1
};
function gl(e, t, n, a, i, s) {
  return l(), d("div", H({
    class: e.cx("root")
  }, e.ptmi("root")), [ae(e.$slots, "default")], 16);
}
ci.render = gl;
var yl = {
  root: "p-inputicon"
}, kl = nt.extend({
  name: "inputicon",
  classes: yl
}), wl = {
  name: "BaseInputIcon",
  extends: It,
  style: kl,
  props: {
    class: null
  },
  provide: function() {
    return {
      $pcInputIcon: this,
      $parentInstance: this
    };
  }
}, pi = {
  name: "InputIcon",
  extends: wl,
  inheritAttrs: !1,
  computed: {
    containerClass: function() {
      return [this.cx("root"), this.class];
    }
  }
};
function Cl(e, t, n, a, i, s) {
  return l(), d("span", H({
    class: s.containerClass
  }, e.ptmi("root"), {
    "aria-hidden": "true"
  }), [ae(e.$slots, "default")], 16);
}
pi.render = Cl;
var fi = {
  name: "BaseInput",
  extends: Xi,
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
      var t;
      return (t = this.variant) !== null && t !== void 0 ? t : this.$primevue.config.inputStyle || this.$primevue.config.inputVariant;
    },
    $fluid: function() {
      var t;
      return (t = this.fluid) !== null && t !== void 0 ? t : !!this.$pcFluid;
    },
    // @deprecated use $fluid instead
    hasFluid: function() {
      return this.$fluid;
    }
  }
}, Il = `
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
`, Sl = {
  root: function(t) {
    var n = t.instance, a = t.props;
    return ["p-inputtext p-component", {
      "p-filled": n.$filled,
      "p-inputtext-sm p-inputfield-sm": a.size === "small",
      "p-inputtext-lg p-inputfield-lg": a.size === "large",
      "p-invalid": n.$invalid,
      "p-variant-filled": n.$variant === "filled",
      "p-inputtext-fluid": n.$fluid
    }];
  }
}, $l = nt.extend({
  name: "inputtext",
  style: Il,
  classes: Sl
}), _l = {
  name: "BaseInputText",
  extends: fi,
  style: $l,
  provide: function() {
    return {
      $pcInputText: this,
      $parentInstance: this
    };
  }
};
function $n(e) {
  "@babel/helpers - typeof";
  return $n = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, $n(e);
}
function xl(e, t, n) {
  return (t = Ol(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function Ol(e) {
  var t = Al(e, "string");
  return $n(t) == "symbol" ? t : t + "";
}
function Al(e, t) {
  if ($n(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var a = n.call(e, t);
    if ($n(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var mi = {
  name: "InputText",
  extends: _l,
  inheritAttrs: !1,
  methods: {
    onInput: function(t) {
      this.writeValue(t.target.value, t);
    }
  },
  computed: {
    attrs: function() {
      return H(this.ptmi("root", {
        context: {
          filled: this.$filled,
          disabled: this.disabled
        }
      }), this.formField);
    },
    dataP: function() {
      return ht(xl({
        invalid: this.$invalid,
        fluid: this.$fluid,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    }
  }
}, Ll = ["value", "name", "disabled", "aria-invalid", "data-p"];
function Pl(e, t, n, a, i, s) {
  return l(), d("input", H({
    type: "text",
    class: e.cx("root"),
    value: e.d_value,
    name: e.name,
    disabled: e.disabled,
    "aria-invalid": e.$invalid || void 0,
    "data-p": s.dataP,
    onInput: t[0] || (t[0] = function() {
      return s.onInput && s.onInput.apply(s, arguments);
    })
  }, s.attrs), null, 16, Ll);
}
mi.render = Pl;
var Tl = `
    .p-virtualscroller-loader {
        background: dt('virtualscroller.loader.mask.background');
        color: dt('virtualscroller.loader.mask.color');
    }

    .p-virtualscroller-loading-icon {
        font-size: dt('virtualscroller.loader.icon.size');
        width: dt('virtualscroller.loader.icon.size');
        height: dt('virtualscroller.loader.icon.size');
    }
`, zl = `
.p-virtualscroller {
    position: relative;
    overflow: auto;
    contain: strict;
    transform: translateZ(0);
    will-change: scroll-position;
    outline: 0 none;
}

.p-virtualscroller-content {
    position: absolute;
    top: 0;
    left: 0;
    min-height: 100%;
    min-width: 100%;
    will-change: transform;
}

.p-virtualscroller-spacer {
    position: absolute;
    top: 0;
    left: 0;
    height: 1px;
    width: 1px;
    transform-origin: 0 0;
    pointer-events: none;
}

.p-virtualscroller-loader {
    position: sticky;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
}

.p-virtualscroller-loader-mask {
    display: flex;
    align-items: center;
    justify-content: center;
}

.p-virtualscroller-horizontal > .p-virtualscroller-content {
    display: flex;
}

.p-virtualscroller-inline .p-virtualscroller-content {
    position: static;
}

.p-virtualscroller .p-virtualscroller-loading {
    transform: none !important;
    min-height: 0;
    position: sticky;
    inset-block-start: 0;
    inset-inline-start: 0;
}
`, Do = nt.extend({
  name: "virtualscroller",
  css: zl,
  style: Tl
}), El = {
  name: "BaseVirtualScroller",
  extends: It,
  props: {
    id: {
      type: String,
      default: null
    },
    style: null,
    class: null,
    items: {
      type: Array,
      default: null
    },
    itemSize: {
      type: [Number, Array],
      default: 0
    },
    scrollHeight: null,
    scrollWidth: null,
    orientation: {
      type: String,
      default: "vertical"
    },
    numToleratedItems: {
      type: Number,
      default: null
    },
    delay: {
      type: Number,
      default: 0
    },
    resizeDelay: {
      type: Number,
      default: 10
    },
    lazy: {
      type: Boolean,
      default: !1
    },
    disabled: {
      type: Boolean,
      default: !1
    },
    loaderDisabled: {
      type: Boolean,
      default: !1
    },
    columns: {
      type: Array,
      default: null
    },
    loading: {
      type: Boolean,
      default: !1
    },
    showSpacer: {
      type: Boolean,
      default: !0
    },
    showLoader: {
      type: Boolean,
      default: !1
    },
    tabindex: {
      type: Number,
      default: 0
    },
    inline: {
      type: Boolean,
      default: !1
    },
    step: {
      type: Number,
      default: 0
    },
    appendOnly: {
      type: Boolean,
      default: !1
    },
    autoSize: {
      type: Boolean,
      default: !1
    }
  },
  style: Do,
  provide: function() {
    return {
      $pcVirtualScroller: this,
      $parentInstance: this
    };
  },
  beforeMount: function() {
    var t;
    Do.loadCSS({
      nonce: (t = this.$primevueConfig) === null || t === void 0 || (t = t.csp) === null || t === void 0 ? void 0 : t.nonce
    });
  }
};
function _n(e) {
  "@babel/helpers - typeof";
  return _n = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, _n(e);
}
function Bo(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    t && (a = a.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), n.push.apply(n, a);
  }
  return n;
}
function mn(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Bo(Object(n), !0).forEach(function(a) {
      hi(e, a, n[a]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Bo(Object(n)).forEach(function(a) {
      Object.defineProperty(e, a, Object.getOwnPropertyDescriptor(n, a));
    });
  }
  return e;
}
function hi(e, t, n) {
  return (t = Ml(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function Ml(e) {
  var t = Dl(e, "string");
  return _n(t) == "symbol" ? t : t + "";
}
function Dl(e, t) {
  if (_n(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var a = n.call(e, t);
    if (_n(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var vi = {
  name: "VirtualScroller",
  extends: El,
  inheritAttrs: !1,
  emits: ["update:numToleratedItems", "scroll", "scroll-index-change", "lazy-load"],
  data: function() {
    var t = this.isBoth();
    return {
      first: t ? {
        rows: 0,
        cols: 0
      } : 0,
      last: t ? {
        rows: 0,
        cols: 0
      } : 0,
      page: t ? {
        rows: 0,
        cols: 0
      } : 0,
      numItemsInViewport: t ? {
        rows: 0,
        cols: 0
      } : 0,
      lastScrollPos: t ? {
        top: 0,
        left: 0
      } : 0,
      d_numToleratedItems: this.numToleratedItems,
      d_loading: this.loading,
      loaderArr: [],
      spacerStyle: {},
      contentStyle: {}
    };
  },
  element: null,
  content: null,
  lastScrollPos: null,
  scrollTimeout: null,
  resizeTimeout: null,
  defaultWidth: 0,
  defaultHeight: 0,
  defaultContentWidth: 0,
  defaultContentHeight: 0,
  isRangeChanged: !1,
  lazyLoadState: {},
  resizeListener: null,
  resizeObserver: null,
  initialized: !1,
  watch: {
    numToleratedItems: function(t) {
      this.d_numToleratedItems = t;
    },
    loading: function(t, n) {
      this.lazy && t !== n && t !== this.d_loading && (this.d_loading = t);
    },
    items: {
      handler: function(t, n) {
        (!n || n.length !== (t || []).length) && (this.init(), this.calculateAutoSize());
      },
      deep: !0
    },
    itemSize: function() {
      this.init(), this.calculateAutoSize();
    },
    orientation: function() {
      this.lastScrollPos = this.isBoth() ? {
        top: 0,
        left: 0
      } : 0;
    },
    scrollHeight: function() {
      this.init(), this.calculateAutoSize();
    },
    scrollWidth: function() {
      this.init(), this.calculateAutoSize();
    }
  },
  mounted: function() {
    this.viewInit(), this.lastScrollPos = this.isBoth() ? {
      top: 0,
      left: 0
    } : 0, this.lazyLoadState = this.lazyLoadState || {};
  },
  updated: function() {
    !this.initialized && this.viewInit();
  },
  unmounted: function() {
    this.unbindResizeListener(), this.initialized = !1;
  },
  methods: {
    viewInit: function() {
      En(this.element) && (this.setContentEl(this.content), this.init(), this.calculateAutoSize(), this.defaultWidth = pn(this.element), this.defaultHeight = fn(this.element), this.defaultContentWidth = pn(this.content), this.defaultContentHeight = fn(this.content), this.initialized = !0), this.element && this.bindResizeListener();
    },
    init: function() {
      this.disabled || (this.setSize(), this.calculateOptions(), this.setSpacerSize());
    },
    isVertical: function() {
      return this.orientation === "vertical";
    },
    isHorizontal: function() {
      return this.orientation === "horizontal";
    },
    isBoth: function() {
      return this.orientation === "both";
    },
    scrollTo: function(t) {
      this.element && this.element.scrollTo(t);
    },
    scrollToIndex: function(t) {
      var n = this, a = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "auto", i = this.isBoth(), s = this.isHorizontal(), p = i ? t.every(function(b) {
        return b > -1;
      }) : t > -1;
      if (p) {
        var h = this.first, g = this.element, v = g.scrollTop, k = v === void 0 ? 0 : v, S = g.scrollLeft, $ = S === void 0 ? 0 : S, x = this.calculateNumItems(), E = x.numToleratedItems, F = this.getContentPosition(), L = this.itemSize, P = function() {
          var I = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, _ = arguments.length > 1 ? arguments[1] : void 0;
          return I <= _ ? 0 : I;
        }, K = function(I, _, fe) {
          return I * _ + fe;
        }, U = function() {
          var I = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, _ = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
          return n.scrollTo({
            left: I,
            top: _,
            behavior: a
          });
        }, M = i ? {
          rows: 0,
          cols: 0
        } : 0, u = !1, j = !1;
        i ? (M = {
          rows: P(t[0], E[0]),
          cols: P(t[1], E[1])
        }, U(K(M.cols, L[1], F.left), K(M.rows, L[0], F.top)), j = this.lastScrollPos.top !== k || this.lastScrollPos.left !== $, u = M.rows !== h.rows || M.cols !== h.cols) : (M = P(t, E), s ? U(K(M, L, F.left), k) : U($, K(M, L, F.top)), j = this.lastScrollPos !== (s ? $ : k), u = M !== h), this.isRangeChanged = u, j && (this.first = M);
      }
    },
    scrollInView: function(t, n) {
      var a = this, i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : "auto";
      if (n) {
        var s = this.isBoth(), p = this.isHorizontal(), h = s ? t.every(function(L) {
          return L > -1;
        }) : t > -1;
        if (h) {
          var g = this.getRenderedRange(), v = g.first, k = g.viewport, S = function() {
            var P = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, K = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
            return a.scrollTo({
              left: P,
              top: K,
              behavior: i
            });
          }, $ = n === "to-start", x = n === "to-end";
          if ($) {
            if (s)
              k.first.rows - v.rows > t[0] ? S(k.first.cols * this.itemSize[1], (k.first.rows - 1) * this.itemSize[0]) : k.first.cols - v.cols > t[1] && S((k.first.cols - 1) * this.itemSize[1], k.first.rows * this.itemSize[0]);
            else if (k.first - v > t) {
              var E = (k.first - 1) * this.itemSize;
              p ? S(E, 0) : S(0, E);
            }
          } else if (x) {
            if (s)
              k.last.rows - v.rows <= t[0] + 1 ? S(k.first.cols * this.itemSize[1], (k.first.rows + 1) * this.itemSize[0]) : k.last.cols - v.cols <= t[1] + 1 && S((k.first.cols + 1) * this.itemSize[1], k.first.rows * this.itemSize[0]);
            else if (k.last - v <= t + 1) {
              var F = (k.first + 1) * this.itemSize;
              p ? S(F, 0) : S(0, F);
            }
          }
        }
      } else
        this.scrollToIndex(t, i);
    },
    getRenderedRange: function() {
      var t = function(S, $) {
        return Math.floor(S / ($ || S));
      }, n = this.first, a = 0;
      if (this.element) {
        var i = this.isBoth(), s = this.isHorizontal(), p = this.element, h = p.scrollTop, g = p.scrollLeft;
        if (i)
          n = {
            rows: t(h, this.itemSize[0]),
            cols: t(g, this.itemSize[1])
          }, a = {
            rows: n.rows + this.numItemsInViewport.rows,
            cols: n.cols + this.numItemsInViewport.cols
          };
        else {
          var v = s ? g : h;
          n = t(v, this.itemSize), a = n + this.numItemsInViewport;
        }
      }
      return {
        first: this.first,
        last: this.last,
        viewport: {
          first: n,
          last: a
        }
      };
    },
    calculateNumItems: function() {
      var t = this.isBoth(), n = this.isHorizontal(), a = this.itemSize, i = this.getContentPosition(), s = this.element ? this.element.offsetWidth - i.left : 0, p = this.element ? this.element.offsetHeight - i.top : 0, h = function($, x) {
        return Math.ceil($ / (x || $));
      }, g = function($) {
        return Math.ceil($ / 2);
      }, v = t ? {
        rows: h(p, a[0]),
        cols: h(s, a[1])
      } : h(n ? s : p, a), k = this.d_numToleratedItems || (t ? [g(v.rows), g(v.cols)] : g(v));
      return {
        numItemsInViewport: v,
        numToleratedItems: k
      };
    },
    calculateOptions: function() {
      var t = this, n = this.isBoth(), a = this.first, i = this.calculateNumItems(), s = i.numItemsInViewport, p = i.numToleratedItems, h = function(k, S, $) {
        var x = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : !1;
        return t.getLast(k + S + (k < $ ? 2 : 3) * $, x);
      }, g = n ? {
        rows: h(a.rows, s.rows, p[0]),
        cols: h(a.cols, s.cols, p[1], !0)
      } : h(a, s, p);
      this.last = g, this.numItemsInViewport = s, this.d_numToleratedItems = p, this.$emit("update:numToleratedItems", this.d_numToleratedItems), this.showLoader && (this.loaderArr = n ? Array.from({
        length: s.rows
      }).map(function() {
        return Array.from({
          length: s.cols
        });
      }) : Array.from({
        length: s
      })), this.lazy && Promise.resolve().then(function() {
        var v;
        t.lazyLoadState = {
          first: t.step ? n ? {
            rows: 0,
            cols: a.cols
          } : 0 : a,
          last: Math.min(t.step ? t.step : g, ((v = t.items) === null || v === void 0 ? void 0 : v.length) || 0)
        }, t.$emit("lazy-load", t.lazyLoadState);
      });
    },
    calculateAutoSize: function() {
      var t = this;
      this.autoSize && !this.d_loading && Promise.resolve().then(function() {
        if (t.content) {
          var n = t.isBoth(), a = t.isHorizontal(), i = t.isVertical();
          t.content.style.minHeight = t.content.style.minWidth = "auto", t.content.style.position = "relative", t.element.style.contain = "none";
          var s = [pn(t.element), fn(t.element)], p = s[0], h = s[1];
          (n || a) && (t.element.style.width = p < t.defaultWidth ? p + "px" : t.scrollWidth || t.defaultWidth + "px"), (n || i) && (t.element.style.height = h < t.defaultHeight ? h + "px" : t.scrollHeight || t.defaultHeight + "px"), t.content.style.minHeight = t.content.style.minWidth = "", t.content.style.position = "", t.element.style.contain = "";
        }
      });
    },
    getLast: function() {
      var t, n, a = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, i = arguments.length > 1 ? arguments[1] : void 0;
      return this.items ? Math.min(i ? ((t = this.columns || this.items[0]) === null || t === void 0 ? void 0 : t.length) || 0 : ((n = this.items) === null || n === void 0 ? void 0 : n.length) || 0, a) : 0;
    },
    getContentPosition: function() {
      if (this.content) {
        var t = getComputedStyle(this.content), n = parseFloat(t.paddingLeft) + Math.max(parseFloat(t.left) || 0, 0), a = parseFloat(t.paddingRight) + Math.max(parseFloat(t.right) || 0, 0), i = parseFloat(t.paddingTop) + Math.max(parseFloat(t.top) || 0, 0), s = parseFloat(t.paddingBottom) + Math.max(parseFloat(t.bottom) || 0, 0);
        return {
          left: n,
          right: a,
          top: i,
          bottom: s,
          x: n + a,
          y: i + s
        };
      }
      return {
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
        x: 0,
        y: 0
      };
    },
    setSize: function() {
      var t = this;
      if (this.element) {
        var n = this.isBoth(), a = this.isHorizontal(), i = this.element.parentElement, s = this.scrollWidth || "".concat(this.element.offsetWidth || i.offsetWidth, "px"), p = this.scrollHeight || "".concat(this.element.offsetHeight || i.offsetHeight, "px"), h = function(v, k) {
          return t.element.style[v] = k;
        };
        n || a ? (h("height", p), h("width", s)) : h("height", p);
      }
    },
    setSpacerSize: function() {
      var t = this, n = this.items;
      if (n) {
        var a = this.isBoth(), i = this.isHorizontal(), s = this.getContentPosition(), p = function(g, v, k) {
          var S = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : 0;
          return t.spacerStyle = mn(mn({}, t.spacerStyle), hi({}, "".concat(g), (v || []).length * k + S + "px"));
        };
        a ? (p("height", n, this.itemSize[0], s.y), p("width", this.columns || n[1], this.itemSize[1], s.x)) : i ? p("width", this.columns || n, this.itemSize, s.x) : p("height", n, this.itemSize, s.y);
      }
    },
    setContentPosition: function(t) {
      var n = this;
      if (this.content && !this.appendOnly) {
        var a = this.isBoth(), i = this.isHorizontal(), s = t ? t.first : this.first, p = function(k, S) {
          return k * S;
        }, h = function() {
          var k = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, S = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
          return n.contentStyle = mn(mn({}, n.contentStyle), {
            transform: "translate3d(".concat(k, "px, ").concat(S, "px, 0)")
          });
        };
        if (a)
          h(p(s.cols, this.itemSize[1]), p(s.rows, this.itemSize[0]));
        else {
          var g = p(s, this.itemSize);
          i ? h(g, 0) : h(0, g);
        }
      }
    },
    onScrollPositionChange: function(t) {
      var n = this, a = t.target, i = this.isBoth(), s = this.isHorizontal(), p = this.getContentPosition(), h = function(N, te) {
        return N ? N > te ? N - te : N : 0;
      }, g = function(N, te) {
        return Math.floor(N / (te || N));
      }, v = function(N, te, W, Y, re, T) {
        return N <= re ? re : T ? W - Y - re : te + re - 1;
      }, k = function(N, te, W, Y, re, T, R, X) {
        if (N <= T) return 0;
        var Q = Math.max(0, R ? N < te ? W : N - T : N > te ? W : N - 2 * T), le = n.getLast(Q, X);
        return Q > le ? le - re : Q;
      }, S = function(N, te, W, Y, re, T) {
        var R = te + Y + 2 * re;
        return N >= re && (R += re + 1), n.getLast(R, T);
      }, $ = h(a.scrollTop, p.top), x = h(a.scrollLeft, p.left), E = i ? {
        rows: 0,
        cols: 0
      } : 0, F = this.last, L = !1, P = this.lastScrollPos;
      if (i) {
        var K = this.lastScrollPos.top <= $, U = this.lastScrollPos.left <= x;
        if (!this.appendOnly || this.appendOnly && (K || U)) {
          var M = {
            rows: g($, this.itemSize[0]),
            cols: g(x, this.itemSize[1])
          }, u = {
            rows: v(M.rows, this.first.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0], K),
            cols: v(M.cols, this.first.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], U)
          };
          E = {
            rows: k(M.rows, u.rows, this.first.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0], K),
            cols: k(M.cols, u.cols, this.first.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], U, !0)
          }, F = {
            rows: S(M.rows, E.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0]),
            cols: S(M.cols, E.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], !0)
          }, L = E.rows !== this.first.rows || F.rows !== this.last.rows || E.cols !== this.first.cols || F.cols !== this.last.cols || this.isRangeChanged, P = {
            top: $,
            left: x
          };
        }
      } else {
        var j = s ? x : $, b = this.lastScrollPos <= j;
        if (!this.appendOnly || this.appendOnly && b) {
          var I = g(j, this.itemSize), _ = v(I, this.first, this.last, this.numItemsInViewport, this.d_numToleratedItems, b);
          E = k(I, _, this.first, this.last, this.numItemsInViewport, this.d_numToleratedItems, b), F = S(I, E, this.last, this.numItemsInViewport, this.d_numToleratedItems), L = E !== this.first || F !== this.last || this.isRangeChanged, P = j;
        }
      }
      return {
        first: E,
        last: F,
        isRangeChanged: L,
        scrollPos: P
      };
    },
    onScrollChange: function(t) {
      var n = this.onScrollPositionChange(t), a = n.first, i = n.last, s = n.isRangeChanged, p = n.scrollPos;
      if (s) {
        var h = {
          first: a,
          last: i
        };
        if (this.setContentPosition(h), this.first = a, this.last = i, this.lastScrollPos = p, this.$emit("scroll-index-change", h), this.lazy && this.isPageChanged(a)) {
          var g, v, k = {
            first: this.step ? Math.min(this.getPageByFirst(a) * this.step, (((g = this.items) === null || g === void 0 ? void 0 : g.length) || 0) - this.step) : a,
            last: Math.min(this.step ? (this.getPageByFirst(a) + 1) * this.step : i, ((v = this.items) === null || v === void 0 ? void 0 : v.length) || 0)
          }, S = this.lazyLoadState.first !== k.first || this.lazyLoadState.last !== k.last;
          S && this.$emit("lazy-load", k), this.lazyLoadState = k;
        }
      }
    },
    onScroll: function(t) {
      var n = this;
      if (this.$emit("scroll", t), this.delay) {
        if (this.scrollTimeout && clearTimeout(this.scrollTimeout), this.isPageChanged()) {
          if (!this.d_loading && this.showLoader) {
            var a = this.onScrollPositionChange(t), i = a.isRangeChanged, s = i || (this.step ? this.isPageChanged() : !1);
            s && (this.d_loading = !0);
          }
          this.scrollTimeout = setTimeout(function() {
            n.onScrollChange(t), n.d_loading && n.showLoader && (!n.lazy || n.loading === void 0) && (n.d_loading = !1, n.page = n.getPageByFirst());
          }, this.delay);
        }
      } else
        this.onScrollChange(t);
    },
    onResize: function() {
      var t = this;
      this.resizeTimeout && clearTimeout(this.resizeTimeout), this.resizeTimeout = setTimeout(function() {
        if (En(t.element)) {
          var n = t.isBoth(), a = t.isVertical(), i = t.isHorizontal(), s = [pn(t.element), fn(t.element)], p = s[0], h = s[1], g = p !== t.defaultWidth, v = h !== t.defaultHeight, k = n ? g || v : i ? g : a ? v : !1;
          k && (t.d_numToleratedItems = t.numToleratedItems, t.defaultWidth = p, t.defaultHeight = h, t.defaultContentWidth = pn(t.content), t.defaultContentHeight = fn(t.content), t.init());
        }
      }, this.resizeDelay);
    },
    bindResizeListener: function() {
      var t = this;
      this.resizeListener || (this.resizeListener = this.onResize.bind(this), window.addEventListener("resize", this.resizeListener), window.addEventListener("orientationchange", this.resizeListener), this.resizeObserver = new ResizeObserver(function() {
        t.onResize();
      }), this.resizeObserver.observe(this.element));
    },
    unbindResizeListener: function() {
      this.resizeListener && (window.removeEventListener("resize", this.resizeListener), window.removeEventListener("orientationchange", this.resizeListener), this.resizeListener = null), this.resizeObserver && (this.resizeObserver.disconnect(), this.resizeObserver = null);
    },
    getOptions: function(t) {
      var n = (this.items || []).length, a = this.isBoth() ? this.first.rows + t : this.first + t;
      return {
        index: a,
        count: n,
        first: a === 0,
        last: a === n - 1,
        even: a % 2 === 0,
        odd: a % 2 !== 0
      };
    },
    getLoaderOptions: function(t, n) {
      var a = this.loaderArr.length;
      return mn({
        index: t,
        count: a,
        first: t === 0,
        last: t === a - 1,
        even: t % 2 === 0,
        odd: t % 2 !== 0
      }, n);
    },
    getPageByFirst: function(t) {
      return Math.floor(((t ?? this.first) + this.d_numToleratedItems * 4) / (this.step || 1));
    },
    isPageChanged: function(t) {
      return this.step && !this.lazy ? this.page !== this.getPageByFirst(t ?? this.first) : !0;
    },
    setContentEl: function(t) {
      this.content = t || this.content || po(this.element, '[data-pc-section="content"]');
    },
    elementRef: function(t) {
      this.element = t;
    },
    contentRef: function(t) {
      this.content = t;
    }
  },
  computed: {
    containerClass: function() {
      return ["p-virtualscroller", this.class, {
        "p-virtualscroller-inline": this.inline,
        "p-virtualscroller-both p-both-scroll": this.isBoth(),
        "p-virtualscroller-horizontal p-horizontal-scroll": this.isHorizontal()
      }];
    },
    contentClass: function() {
      return ["p-virtualscroller-content", {
        "p-virtualscroller-loading": this.d_loading
      }];
    },
    loaderClass: function() {
      return ["p-virtualscroller-loader", {
        "p-virtualscroller-loader-mask": !this.$slots.loader
      }];
    },
    loadedItems: function() {
      var t = this;
      return this.items && !this.d_loading ? this.isBoth() ? this.items.slice(this.appendOnly ? 0 : this.first.rows, this.last.rows).map(function(n) {
        return t.columns ? n : n.slice(t.appendOnly ? 0 : t.first.cols, t.last.cols);
      }) : this.isHorizontal() && this.columns ? this.items : this.items.slice(this.appendOnly ? 0 : this.first, this.last) : [];
    },
    loadedRows: function() {
      return this.d_loading ? this.loaderDisabled ? this.loaderArr : [] : this.loadedItems;
    },
    loadedColumns: function() {
      if (this.columns) {
        var t = this.isBoth(), n = this.isHorizontal();
        if (t || n)
          return this.d_loading && this.loaderDisabled ? t ? this.loaderArr[0] : this.loaderArr : this.columns.slice(t ? this.first.cols : this.first, t ? this.last.cols : this.last);
      }
      return this.columns;
    }
  },
  components: {
    SpinnerIcon: qn
  }
}, Bl = ["tabindex"];
function Rl(e, t, n, a, i, s) {
  var p = $e("SpinnerIcon");
  return e.disabled ? (l(), d(J, {
    key: 1
  }, [ae(e.$slots, "default"), ae(e.$slots, "content", {
    items: e.items,
    rows: e.items,
    columns: s.loadedColumns
  })], 64)) : (l(), d("div", H({
    key: 0,
    ref: s.elementRef,
    class: s.containerClass,
    tabindex: e.tabindex,
    style: e.style,
    onScroll: t[0] || (t[0] = function() {
      return s.onScroll && s.onScroll.apply(s, arguments);
    })
  }, e.ptmi("root")), [ae(e.$slots, "content", {
    styleClass: s.contentClass,
    items: s.loadedItems,
    getItemOptions: s.getOptions,
    loading: i.d_loading,
    getLoaderOptions: s.getLoaderOptions,
    itemSize: e.itemSize,
    rows: s.loadedRows,
    columns: s.loadedColumns,
    contentRef: s.contentRef,
    spacerStyle: i.spacerStyle,
    contentStyle: i.contentStyle,
    vertical: s.isVertical(),
    horizontal: s.isHorizontal(),
    both: s.isBoth()
  }, function() {
    return [r("div", H({
      ref: s.contentRef,
      class: s.contentClass,
      style: i.contentStyle
    }, e.ptm("content")), [(l(!0), d(J, null, ue(s.loadedItems, function(h, g) {
      return ae(e.$slots, "item", {
        key: g,
        item: h,
        options: s.getOptions(g)
      });
    }), 128))], 16)];
  }), e.showSpacer ? (l(), d("div", H({
    key: 0,
    class: "p-virtualscroller-spacer",
    style: i.spacerStyle
  }, e.ptm("spacer")), null, 16)) : m("", !0), !e.loaderDisabled && e.showLoader && i.d_loading ? (l(), d("div", H({
    key: 1,
    class: s.loaderClass
  }, e.ptm("loader")), [e.$slots && e.$slots.loader ? (l(!0), d(J, {
    key: 0
  }, ue(i.loaderArr, function(h, g) {
    return ae(e.$slots, "loader", {
      key: g,
      options: s.getLoaderOptions(g, s.isBoth() && {
        numCols: e.d_numItemsInViewport.cols
      })
    });
  }), 128)) : m("", !0), ae(e.$slots, "loadingicon", {}, function() {
    return [f(p, H({
      spin: "",
      class: "p-virtualscroller-loading-icon"
    }, e.ptm("loadingIcon")), null, 16)];
  })], 16)) : m("", !0)], 16, Bl));
}
vi.render = Rl;
var Vl = `
    .p-select {
        display: inline-flex;
        cursor: pointer;
        position: relative;
        user-select: none;
        background: dt('select.background');
        border: 1px solid dt('select.border.color');
        transition:
            background dt('select.transition.duration'),
            color dt('select.transition.duration'),
            border-color dt('select.transition.duration'),
            outline-color dt('select.transition.duration'),
            box-shadow dt('select.transition.duration');
        border-radius: dt('select.border.radius');
        outline-color: transparent;
        box-shadow: dt('select.shadow');
    }

    .p-select:not(.p-disabled):hover {
        border-color: dt('select.hover.border.color');
    }

    .p-select:not(.p-disabled).p-focus {
        border-color: dt('select.focus.border.color');
        box-shadow: dt('select.focus.ring.shadow');
        outline: dt('select.focus.ring.width') dt('select.focus.ring.style') dt('select.focus.ring.color');
        outline-offset: dt('select.focus.ring.offset');
    }

    .p-select.p-variant-filled {
        background: dt('select.filled.background');
    }

    .p-select.p-variant-filled:not(.p-disabled):hover {
        background: dt('select.filled.hover.background');
    }

    .p-select.p-variant-filled:not(.p-disabled).p-focus {
        background: dt('select.filled.focus.background');
    }

    .p-select.p-invalid {
        border-color: dt('select.invalid.border.color');
    }

    .p-select.p-disabled {
        opacity: 1;
        background: dt('select.disabled.background');
    }

    .p-select-clear-icon {
        align-self: center;
        color: dt('select.clear.icon.color');
        inset-inline-end: dt('select.dropdown.width');
    }

    .p-select-dropdown {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        background: transparent;
        color: dt('select.dropdown.color');
        width: dt('select.dropdown.width');
        border-start-end-radius: dt('select.border.radius');
        border-end-end-radius: dt('select.border.radius');
    }

    .p-select-label {
        display: block;
        white-space: nowrap;
        overflow: hidden;
        flex: 1 1 auto;
        width: 1%;
        padding: dt('select.padding.y') dt('select.padding.x');
        text-overflow: ellipsis;
        cursor: pointer;
        color: dt('select.color');
        background: transparent;
        border: 0 none;
        outline: 0 none;
        font-size: 1rem;
    }

    .p-select-label.p-placeholder {
        color: dt('select.placeholder.color');
    }

    .p-select.p-invalid .p-select-label.p-placeholder {
        color: dt('select.invalid.placeholder.color');
    }

    .p-select.p-disabled .p-select-label {
        color: dt('select.disabled.color');
    }

    .p-select-label-empty {
        overflow: hidden;
        opacity: 0;
    }

    input.p-select-label {
        cursor: default;
    }

    .p-select-overlay {
        position: absolute;
        top: 0;
        left: 0;
        background: dt('select.overlay.background');
        color: dt('select.overlay.color');
        border: 1px solid dt('select.overlay.border.color');
        border-radius: dt('select.overlay.border.radius');
        box-shadow: dt('select.overlay.shadow');
        min-width: 100%;
        transform-origin: inherit;
        will-change: transform;
    }

    .p-select-header {
        padding: dt('select.list.header.padding');
    }

    .p-select-filter {
        width: 100%;
    }

    .p-select-list-container {
        overflow: auto;
    }

    .p-select-option-group {
        cursor: auto;
        margin: 0;
        padding: dt('select.option.group.padding');
        background: dt('select.option.group.background');
        color: dt('select.option.group.color');
        font-weight: dt('select.option.group.font.weight');
    }

    .p-select-list {
        margin: 0;
        padding: 0;
        list-style-type: none;
        padding: dt('select.list.padding');
        gap: dt('select.list.gap');
        display: flex;
        flex-direction: column;
    }

    .p-select-option {
        cursor: pointer;
        font-weight: normal;
        white-space: nowrap;
        position: relative;
        overflow: hidden;
        display: flex;
        align-items: center;
        padding: dt('select.option.padding');
        border: 0 none;
        color: dt('select.option.color');
        background: transparent;
        transition:
            background dt('select.transition.duration'),
            color dt('select.transition.duration'),
            border-color dt('select.transition.duration'),
            box-shadow dt('select.transition.duration'),
            outline-color dt('select.transition.duration');
        border-radius: dt('select.option.border.radius');
    }

    .p-select-option:not(.p-select-option-selected):not(.p-disabled).p-focus {
        background: dt('select.option.focus.background');
        color: dt('select.option.focus.color');
    }

    .p-select-option:not(.p-select-option-selected):not(.p-disabled):hover {
        background: dt('select.option.focus.background');
        color: dt('select.option.focus.color');
    }

    .p-select-option.p-select-option-selected {
        background: dt('select.option.selected.background');
        color: dt('select.option.selected.color');
    }

    .p-select-option.p-select-option-selected.p-focus {
        background: dt('select.option.selected.focus.background');
        color: dt('select.option.selected.focus.color');
    }
   
    .p-select-option-blank-icon {
        flex-shrink: 0;
    }

    .p-select-option-check-icon {
        position: relative;
        flex-shrink: 0;
        margin-inline-start: dt('select.checkmark.gutter.start');
        margin-inline-end: dt('select.checkmark.gutter.end');
        color: dt('select.checkmark.color');
    }

    .p-select-empty-message {
        padding: dt('select.empty.message.padding');
    }

    .p-select-fluid {
        display: flex;
        width: 100%;
    }

    .p-select-sm .p-select-label {
        font-size: dt('select.sm.font.size');
        padding-block: dt('select.sm.padding.y');
        padding-inline: dt('select.sm.padding.x');
    }

    .p-select-sm .p-select-dropdown .p-icon {
        font-size: dt('select.sm.font.size');
        width: dt('select.sm.font.size');
        height: dt('select.sm.font.size');
    }

    .p-select-lg .p-select-label {
        font-size: dt('select.lg.font.size');
        padding-block: dt('select.lg.padding.y');
        padding-inline: dt('select.lg.padding.x');
    }

    .p-select-lg .p-select-dropdown .p-icon {
        font-size: dt('select.lg.font.size');
        width: dt('select.lg.font.size');
        height: dt('select.lg.font.size');
    }

    .p-floatlabel-in .p-select-filter {
        padding-block-start: dt('select.padding.y');
        padding-block-end: dt('select.padding.y');
    }
`, Fl = {
  root: function(t) {
    var n = t.instance, a = t.props, i = t.state;
    return ["p-select p-component p-inputwrapper", {
      "p-disabled": a.disabled,
      "p-invalid": n.$invalid,
      "p-variant-filled": n.$variant === "filled",
      "p-focus": i.focused,
      "p-inputwrapper-filled": n.$filled,
      "p-inputwrapper-focus": i.focused || i.overlayVisible,
      "p-select-open": i.overlayVisible,
      "p-select-fluid": n.$fluid,
      "p-select-sm p-inputfield-sm": a.size === "small",
      "p-select-lg p-inputfield-lg": a.size === "large"
    }];
  },
  label: function(t) {
    var n, a = t.instance, i = t.props;
    return ["p-select-label", {
      "p-placeholder": !i.editable && a.label === i.placeholder,
      "p-select-label-empty": !i.editable && !a.$slots.value && (a.label === "p-emptylabel" || ((n = a.label) === null || n === void 0 ? void 0 : n.length) === 0)
    }];
  },
  clearIcon: "p-select-clear-icon",
  dropdown: "p-select-dropdown",
  loadingicon: "p-select-loading-icon",
  dropdownIcon: "p-select-dropdown-icon",
  overlay: "p-select-overlay p-component",
  header: "p-select-header",
  pcFilter: "p-select-filter",
  listContainer: "p-select-list-container",
  list: "p-select-list",
  optionGroup: "p-select-option-group",
  optionGroupLabel: "p-select-option-group-label",
  option: function(t) {
    var n = t.instance, a = t.props, i = t.state, s = t.option, p = t.focusedOption;
    return ["p-select-option", {
      "p-select-option-selected": n.isSelected(s) && a.highlightOnSelect,
      "p-focus": i.focusedOptionIndex === p,
      "p-disabled": n.isOptionDisabled(s)
    }];
  },
  optionLabel: "p-select-option-label",
  optionCheckIcon: "p-select-option-check-icon",
  optionBlankIcon: "p-select-option-blank-icon",
  emptyMessage: "p-select-empty-message"
}, Ul = nt.extend({
  name: "select",
  style: Vl,
  classes: Fl
}), Hl = {
  name: "BaseSelect",
  extends: fi,
  props: {
    options: Array,
    optionLabel: [String, Function],
    optionValue: [String, Function],
    optionDisabled: [String, Function],
    optionGroupLabel: [String, Function],
    optionGroupChildren: [String, Function],
    scrollHeight: {
      type: String,
      default: "14rem"
    },
    filter: Boolean,
    filterPlaceholder: String,
    filterLocale: String,
    filterMatchMode: {
      type: String,
      default: "contains"
    },
    filterFields: {
      type: Array,
      default: null
    },
    editable: Boolean,
    placeholder: {
      type: String,
      default: null
    },
    dataKey: null,
    showClear: {
      type: Boolean,
      default: !1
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
    labelId: {
      type: String,
      default: null
    },
    labelClass: {
      type: [String, Object],
      default: null
    },
    labelStyle: {
      type: Object,
      default: null
    },
    panelClass: {
      type: [String, Object],
      default: null
    },
    overlayStyle: {
      type: Object,
      default: null
    },
    overlayClass: {
      type: [String, Object],
      default: null
    },
    panelStyle: {
      type: Object,
      default: null
    },
    appendTo: {
      type: [String, Object],
      default: "body"
    },
    loading: {
      type: Boolean,
      default: !1
    },
    clearIcon: {
      type: String,
      default: void 0
    },
    dropdownIcon: {
      type: String,
      default: void 0
    },
    filterIcon: {
      type: String,
      default: void 0
    },
    loadingIcon: {
      type: String,
      default: void 0
    },
    resetFilterOnHide: {
      type: Boolean,
      default: !1
    },
    resetFilterOnClear: {
      type: Boolean,
      default: !1
    },
    virtualScrollerOptions: {
      type: Object,
      default: null
    },
    autoOptionFocus: {
      type: Boolean,
      default: !1
    },
    autoFilterFocus: {
      type: Boolean,
      default: !1
    },
    selectOnFocus: {
      type: Boolean,
      default: !1
    },
    focusOnHover: {
      type: Boolean,
      default: !0
    },
    highlightOnSelect: {
      type: Boolean,
      default: !0
    },
    checkmark: {
      type: Boolean,
      default: !1
    },
    filterMessage: {
      type: String,
      default: null
    },
    selectionMessage: {
      type: String,
      default: null
    },
    emptySelectionMessage: {
      type: String,
      default: null
    },
    emptyFilterMessage: {
      type: String,
      default: null
    },
    emptyMessage: {
      type: String,
      default: null
    },
    tabindex: {
      type: Number,
      default: 0
    },
    ariaLabel: {
      type: String,
      default: null
    },
    ariaLabelledby: {
      type: String,
      default: null
    }
  },
  style: Ul,
  provide: function() {
    return {
      $pcSelect: this,
      $parentInstance: this
    };
  }
};
function xn(e) {
  "@babel/helpers - typeof";
  return xn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, xn(e);
}
function Kl(e) {
  return Wl(e) || ql(e) || Nl(e) || jl();
}
function jl() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Nl(e, t) {
  if (e) {
    if (typeof e == "string") return so(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? so(e, t) : void 0;
  }
}
function ql(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Wl(e) {
  if (Array.isArray(e)) return so(e);
}
function so(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
  return a;
}
function Ro(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    t && (a = a.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), n.push.apply(n, a);
  }
  return n;
}
function Vo(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Ro(Object(n), !0).forEach(function(a) {
      Wt(e, a, n[a]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Ro(Object(n)).forEach(function(a) {
      Object.defineProperty(e, a, Object.getOwnPropertyDescriptor(n, a));
    });
  }
  return e;
}
function Wt(e, t, n) {
  return (t = Gl(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function Gl(e) {
  var t = Zl(e, "string");
  return xn(t) == "symbol" ? t : t + "";
}
function Zl(e, t) {
  if (xn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var a = n.call(e, t);
    if (xn(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Pn = {
  name: "Select",
  extends: Hl,
  inheritAttrs: !1,
  emits: ["change", "focus", "blur", "before-show", "before-hide", "show", "hide", "filter"],
  outsideClickListener: null,
  scrollHandler: null,
  resizeListener: null,
  labelClickListener: null,
  matchMediaOrientationListener: null,
  overlay: null,
  list: null,
  virtualScroller: null,
  searchTimeout: null,
  searchValue: null,
  isModelValueChanged: !1,
  data: function() {
    return {
      clicked: !1,
      focused: !1,
      focusedOptionIndex: -1,
      filterValue: null,
      overlayVisible: !1,
      queryOrientation: null
    };
  },
  watch: {
    modelValue: function() {
      this.isModelValueChanged = !0;
    },
    options: function() {
      this.autoUpdateModel();
    }
  },
  mounted: function() {
    this.autoUpdateModel(), this.bindLabelClickListener(), this.bindMatchMediaOrientationListener();
  },
  updated: function() {
    this.overlayVisible && this.isModelValueChanged && this.scrollInView(this.findSelectedOptionIndex()), this.isModelValueChanged = !1;
  },
  beforeUnmount: function() {
    this.unbindOutsideClickListener(), this.unbindResizeListener(), this.unbindLabelClickListener(), this.unbindMatchMediaOrientationListener(), this.scrollHandler && (this.scrollHandler.destroy(), this.scrollHandler = null), this.overlay && (on.clear(this.overlay), this.overlay = null);
  },
  methods: {
    getOptionIndex: function(t, n) {
      return this.virtualScrollerDisabled ? t : n && n(t).index;
    },
    getOptionLabel: function(t) {
      return this.optionLabel ? Qt(t, this.optionLabel) : t;
    },
    getOptionValue: function(t) {
      return this.optionValue ? Qt(t, this.optionValue) : t;
    },
    getOptionRenderKey: function(t, n) {
      return (this.dataKey ? Qt(t, this.dataKey) : this.getOptionLabel(t)) + "_" + n;
    },
    getPTItemOptions: function(t, n, a, i) {
      return this.ptm(i, {
        context: {
          option: t,
          index: a,
          selected: this.isSelected(t),
          focused: this.focusedOptionIndex === this.getOptionIndex(a, n),
          disabled: this.isOptionDisabled(t)
        }
      });
    },
    isOptionDisabled: function(t) {
      return this.optionDisabled ? Qt(t, this.optionDisabled) : !1;
    },
    isOptionGroup: function(t) {
      return this.optionGroupLabel && t.optionGroup && t.group;
    },
    getOptionGroupLabel: function(t) {
      return Qt(t, this.optionGroupLabel);
    },
    getOptionGroupChildren: function(t) {
      return Qt(t, this.optionGroupChildren);
    },
    getAriaPosInset: function(t) {
      var n = this;
      return (this.optionGroupLabel ? t - this.visibleOptions.slice(0, t).filter(function(a) {
        return n.isOptionGroup(a);
      }).length : t) + 1;
    },
    show: function(t) {
      this.$emit("before-show"), this.overlayVisible = !0, this.focusedOptionIndex = this.focusedOptionIndex !== -1 ? this.focusedOptionIndex : this.autoOptionFocus ? this.findFirstFocusedOptionIndex() : this.editable ? -1 : this.findSelectedOptionIndex(), t && Ee(this.$refs.focusInput);
    },
    hide: function(t) {
      var n = this, a = function() {
        n.$emit("before-hide"), n.overlayVisible = !1, n.clicked = !1, n.focusedOptionIndex = -1, n.searchValue = "", n.resetFilterOnHide && (n.filterValue = null), t && Ee(n.$refs.focusInput);
      };
      setTimeout(function() {
        a();
      }, 0);
    },
    onFocus: function(t) {
      this.disabled || (this.focused = !0, this.overlayVisible && (this.focusedOptionIndex = this.focusedOptionIndex !== -1 ? this.focusedOptionIndex : this.autoOptionFocus ? this.findFirstFocusedOptionIndex() : this.editable ? -1 : this.findSelectedOptionIndex(), this.scrollInView(this.focusedOptionIndex)), this.$emit("focus", t));
    },
    onBlur: function(t) {
      var n = this;
      setTimeout(function() {
        var a, i;
        n.focused = !1, n.focusedOptionIndex = -1, n.searchValue = "", n.$emit("blur", t), (a = (i = n.formField).onBlur) === null || a === void 0 || a.call(i, t);
      }, 100);
    },
    onKeyDown: function(t) {
      var n = this;
      if (this.disabled) {
        t.preventDefault();
        return;
      }
      if (Ri())
        switch (t.code) {
          case "Backspace":
            this.onBackspaceKey(t, this.editable);
            break;
          case "Enter":
          case "NumpadDecimal":
            this.onEnterKey(t);
            break;
          default:
            t.preventDefault();
            return;
        }
      var a = t.metaKey || t.ctrlKey;
      switch (t.code) {
        case "ArrowDown":
          this.onArrowDownKey(t);
          break;
        case "ArrowUp":
          this.onArrowUpKey(t, this.editable);
          break;
        case "ArrowLeft":
        case "ArrowRight":
          this.onArrowLeftKey(t, this.editable);
          break;
        case "Home":
          this.onHomeKey(t, this.editable);
          break;
        case "End":
          this.onEndKey(t, this.editable);
          break;
        case "PageDown":
          this.onPageDownKey(t);
          break;
        case "PageUp":
          this.onPageUpKey(t);
          break;
        case "Space":
          this.onSpaceKey(t, this.editable);
          break;
        case "Enter":
        case "NumpadEnter":
          this.onEnterKey(t);
          break;
        case "Escape":
          this.onEscapeKey(t);
          break;
        case "Tab":
          this.onTabKey(t);
          break;
        case "Backspace":
          this.onBackspaceKey(t, this.editable);
          break;
        case "ShiftLeft":
        case "ShiftRight":
          break;
        default:
          !a && Vi(t.key) && (!this.overlayVisible && this.show(), !this.editable && this.searchOptions(t, t.key), this.filter && this.$nextTick(function() {
            n.$refs.filterInput && Ee(n.$refs.filterInput.$el);
          }));
          break;
      }
      this.clicked = !1;
    },
    onEditableInput: function(t) {
      var n = t.target.value;
      this.searchValue = "";
      var a = this.searchOptions(t, n);
      !a && (this.focusedOptionIndex = -1), this.updateModel(t, n), !this.overlayVisible && nn(n) && this.show();
    },
    onContainerClick: function(t) {
      this.disabled || this.loading || t.target.tagName === "INPUT" || t.target.getAttribute("data-pc-section") === "clearicon" || t.target.closest('[data-pc-section="clearicon"]') || ((!this.overlay || !this.overlay.contains(t.target)) && (this.overlayVisible ? this.hide(!0) : this.show(!0)), this.clicked = !0);
    },
    onClearClick: function(t) {
      this.updateModel(t, null), this.resetFilterOnClear && (this.filterValue = null);
    },
    onFirstHiddenFocus: function(t) {
      var n = t.relatedTarget === this.$refs.focusInput ? en(this.overlay, ':not([data-p-hidden-focusable="true"])') : this.$refs.focusInput;
      Ee(n);
    },
    onLastHiddenFocus: function(t) {
      var n = t.relatedTarget === this.$refs.focusInput ? Zo(this.overlay, ':not([data-p-hidden-focusable="true"])') : this.$refs.focusInput;
      Ee(n);
    },
    onOptionSelect: function(t, n) {
      var a = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !0;
      if (this.overlayVisible) {
        var i = this.getOptionValue(n);
        this.updateModel(t, i), a && this.hide(!0);
      }
    },
    onOptionMouseMove: function(t, n) {
      this.focusOnHover && this.changeFocusedOptionIndex(t, n);
    },
    onFilterChange: function(t) {
      var n = t.target.value;
      this.filterValue = n, this.focusedOptionIndex = -1, this.$emit("filter", {
        originalEvent: t,
        value: n
      }), !this.virtualScrollerDisabled && this.virtualScroller.scrollToIndex(0);
    },
    onFilterKeyDown: function(t) {
      if (!t.isComposing)
        switch (t.code) {
          case "ArrowDown":
            this.onArrowDownKey(t);
            break;
          case "ArrowUp":
            this.onArrowUpKey(t, !0);
            break;
          case "ArrowLeft":
          case "ArrowRight":
            this.onArrowLeftKey(t, !0);
            break;
          case "Home":
            this.onHomeKey(t, !0);
            break;
          case "End":
            this.onEndKey(t, !0);
            break;
          case "Enter":
          case "NumpadEnter":
            this.onEnterKey(t);
            break;
          case "Escape":
            this.onEscapeKey(t);
            break;
          case "Tab":
            this.onTabKey(t);
            break;
        }
    },
    onFilterBlur: function() {
      this.focusedOptionIndex = -1;
    },
    onFilterUpdated: function() {
      this.overlayVisible && this.alignOverlay();
    },
    onOverlayClick: function(t) {
      Bi.emit("overlay-click", {
        originalEvent: t,
        target: this.$el
      });
    },
    onOverlayKeyDown: function(t) {
      switch (t.code) {
        case "Escape":
          this.onEscapeKey(t);
          break;
      }
    },
    onArrowDownKey: function(t) {
      if (!this.overlayVisible)
        this.show(), this.editable && this.changeFocusedOptionIndex(t, this.findSelectedOptionIndex());
      else {
        var n = this.focusedOptionIndex !== -1 ? this.findNextOptionIndex(this.focusedOptionIndex) : this.clicked ? this.findFirstOptionIndex() : this.findFirstFocusedOptionIndex();
        this.changeFocusedOptionIndex(t, n);
      }
      t.preventDefault();
    },
    onArrowUpKey: function(t) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      if (t.altKey && !n)
        this.focusedOptionIndex !== -1 && this.onOptionSelect(t, this.visibleOptions[this.focusedOptionIndex]), this.overlayVisible && this.hide(), t.preventDefault();
      else {
        var a = this.focusedOptionIndex !== -1 ? this.findPrevOptionIndex(this.focusedOptionIndex) : this.clicked ? this.findLastOptionIndex() : this.findLastFocusedOptionIndex();
        this.changeFocusedOptionIndex(t, a), !this.overlayVisible && this.show(), t.preventDefault();
      }
    },
    onArrowLeftKey: function(t) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      n && (this.focusedOptionIndex = -1);
    },
    onHomeKey: function(t) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      if (n) {
        var a = t.currentTarget;
        t.shiftKey ? a.setSelectionRange(0, t.target.selectionStart) : (a.setSelectionRange(0, 0), this.focusedOptionIndex = -1);
      } else
        this.changeFocusedOptionIndex(t, this.findFirstOptionIndex()), !this.overlayVisible && this.show();
      t.preventDefault();
    },
    onEndKey: function(t) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      if (n) {
        var a = t.currentTarget;
        if (t.shiftKey)
          a.setSelectionRange(t.target.selectionStart, a.value.length);
        else {
          var i = a.value.length;
          a.setSelectionRange(i, i), this.focusedOptionIndex = -1;
        }
      } else
        this.changeFocusedOptionIndex(t, this.findLastOptionIndex()), !this.overlayVisible && this.show();
      t.preventDefault();
    },
    onPageUpKey: function(t) {
      this.scrollInView(0), t.preventDefault();
    },
    onPageDownKey: function(t) {
      this.scrollInView(this.visibleOptions.length - 1), t.preventDefault();
    },
    onEnterKey: function(t) {
      this.overlayVisible ? (this.focusedOptionIndex !== -1 && this.onOptionSelect(t, this.visibleOptions[this.focusedOptionIndex]), this.hide(!0)) : (this.focusedOptionIndex = -1, this.onArrowDownKey(t)), t.preventDefault();
    },
    onSpaceKey: function(t) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      !n && this.onEnterKey(t);
    },
    onEscapeKey: function(t) {
      this.overlayVisible && this.hide(!0), t.preventDefault(), t.stopPropagation();
    },
    onTabKey: function(t) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      n || (this.overlayVisible && this.hasFocusableElements() ? (Ee(this.$refs.firstHiddenFocusableElementOnOverlay), t.preventDefault()) : (this.focusedOptionIndex !== -1 && this.onOptionSelect(t, this.visibleOptions[this.focusedOptionIndex]), this.overlayVisible && this.hide(this.filter)));
    },
    onBackspaceKey: function(t) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      n && !this.overlayVisible && this.show();
    },
    onOverlayEnter: function(t) {
      var n = this;
      on.set("overlay", t, this.$primevue.config.zIndex.overlay), Qo(t, {
        position: "absolute",
        top: "0"
      }), this.alignOverlay(), this.scrollInView(), this.$attrSelector && t.setAttribute(this.$attrSelector, ""), setTimeout(function() {
        n.autoFilterFocus && n.filter && Ee(n.$refs.filterInput.$el), n.autoUpdateModel();
      }, 1);
    },
    onOverlayAfterEnter: function() {
      this.bindOutsideClickListener(), this.bindScrollListener(), this.bindResizeListener(), this.$emit("show");
    },
    onOverlayLeave: function(t) {
      var n = this;
      t.style.pointerEvents = "none", this.unbindOutsideClickListener(), this.unbindScrollListener(), this.unbindResizeListener(), this.autoFilterFocus && this.filter && !this.editable && this.$nextTick(function() {
        n.$refs.filterInput && Ee(n.$refs.filterInput.$el);
      }), this.$emit("hide"), this.overlay = null;
    },
    onOverlayAfterLeave: function(t) {
      on.clear(t);
    },
    alignOverlay: function() {
      this.appendTo === "self" ? Mi(this.overlay, this.$el) : this.overlay && (this.overlay.style.minWidth = Jo(this.$el) + "px", Di(this.overlay, this.$el));
    },
    bindOutsideClickListener: function() {
      var t = this;
      this.outsideClickListener || (this.outsideClickListener = function(n) {
        var a = n.composedPath();
        t.overlayVisible && t.overlay && !a.includes(t.$el) && !a.includes(t.overlay) && t.hide();
      }, document.addEventListener("click", this.outsideClickListener, !0));
    },
    unbindOutsideClickListener: function() {
      this.outsideClickListener && (document.removeEventListener("click", this.outsideClickListener, !0), this.outsideClickListener = null);
    },
    bindScrollListener: function() {
      var t = this;
      this.scrollHandler || (this.scrollHandler = new Ei(this.$refs.container, function() {
        t.overlayVisible && t.hide();
      })), this.scrollHandler.bindScrollListener();
    },
    unbindScrollListener: function() {
      this.scrollHandler && this.scrollHandler.unbindScrollListener();
    },
    bindResizeListener: function() {
      var t = this;
      this.resizeListener || (this.resizeListener = function() {
        t.overlayVisible && !zi() && t.hide();
      }, window.addEventListener("resize", this.resizeListener));
    },
    unbindResizeListener: function() {
      this.resizeListener && (window.removeEventListener("resize", this.resizeListener), this.resizeListener = null);
    },
    bindLabelClickListener: function() {
      var t = this;
      if (!this.editable && !this.labelClickListener) {
        var n = document.querySelector('label[for="'.concat(this.labelId, '"]'));
        n && En(n) && (this.labelClickListener = function() {
          Ee(t.$refs.focusInput);
        }, n.addEventListener("click", this.labelClickListener));
      }
    },
    unbindLabelClickListener: function() {
      if (this.labelClickListener) {
        var t = document.querySelector('label[for="'.concat(this.labelId, '"]'));
        t && En(t) && t.removeEventListener("click", this.labelClickListener);
      }
    },
    bindMatchMediaOrientationListener: function() {
      var t = this;
      if (!this.matchMediaOrientationListener) {
        var n = matchMedia("(orientation: portrait)");
        this.queryOrientation = n, this.matchMediaOrientationListener = function() {
          t.alignOverlay();
        }, this.queryOrientation.addEventListener("change", this.matchMediaOrientationListener);
      }
    },
    unbindMatchMediaOrientationListener: function() {
      this.matchMediaOrientationListener && (this.queryOrientation.removeEventListener("change", this.matchMediaOrientationListener), this.queryOrientation = null, this.matchMediaOrientationListener = null);
    },
    hasFocusableElements: function() {
      return Ti(this.overlay, ':not([data-p-hidden-focusable="true"])').length > 0;
    },
    isOptionExactMatched: function(t) {
      var n;
      return this.isValidOption(t) && typeof this.getOptionLabel(t) == "string" && ((n = this.getOptionLabel(t)) === null || n === void 0 ? void 0 : n.toLocaleLowerCase(this.filterLocale)) == this.searchValue.toLocaleLowerCase(this.filterLocale);
    },
    isOptionStartsWith: function(t) {
      var n;
      return this.isValidOption(t) && typeof this.getOptionLabel(t) == "string" && ((n = this.getOptionLabel(t)) === null || n === void 0 ? void 0 : n.toLocaleLowerCase(this.filterLocale).startsWith(this.searchValue.toLocaleLowerCase(this.filterLocale)));
    },
    isValidOption: function(t) {
      return nn(t) && !(this.isOptionDisabled(t) || this.isOptionGroup(t));
    },
    isValidSelectedOption: function(t) {
      return this.isValidOption(t) && this.isSelected(t);
    },
    isSelected: function(t) {
      return Pi(this.d_value, this.getOptionValue(t), this.equalityKey);
    },
    findFirstOptionIndex: function() {
      var t = this;
      return this.visibleOptions.findIndex(function(n) {
        return t.isValidOption(n);
      });
    },
    findLastOptionIndex: function() {
      var t = this;
      return _o(this.visibleOptions, function(n) {
        return t.isValidOption(n);
      });
    },
    findNextOptionIndex: function(t) {
      var n = this, a = t < this.visibleOptions.length - 1 ? this.visibleOptions.slice(t + 1).findIndex(function(i) {
        return n.isValidOption(i);
      }) : -1;
      return a > -1 ? a + t + 1 : t;
    },
    findPrevOptionIndex: function(t) {
      var n = this, a = t > 0 ? _o(this.visibleOptions.slice(0, t), function(i) {
        return n.isValidOption(i);
      }) : -1;
      return a > -1 ? a : t;
    },
    findSelectedOptionIndex: function() {
      var t = this;
      return this.visibleOptions.findIndex(function(n) {
        return t.isValidSelectedOption(n);
      });
    },
    findFirstFocusedOptionIndex: function() {
      var t = this.findSelectedOptionIndex();
      return t < 0 ? this.findFirstOptionIndex() : t;
    },
    findLastFocusedOptionIndex: function() {
      var t = this.findSelectedOptionIndex();
      return t < 0 ? this.findLastOptionIndex() : t;
    },
    searchOptions: function(t, n) {
      var a = this;
      this.searchValue = (this.searchValue || "") + n;
      var i = -1, s = !1;
      return nn(this.searchValue) && (i = this.visibleOptions.findIndex(function(p) {
        return a.isOptionExactMatched(p);
      }), i === -1 && (i = this.visibleOptions.findIndex(function(p) {
        return a.isOptionStartsWith(p);
      })), i !== -1 && (s = !0), i === -1 && this.focusedOptionIndex === -1 && (i = this.findFirstFocusedOptionIndex()), i !== -1 && this.changeFocusedOptionIndex(t, i)), this.searchTimeout && clearTimeout(this.searchTimeout), this.searchTimeout = setTimeout(function() {
        a.searchValue = "", a.searchTimeout = null;
      }, 500), s;
    },
    changeFocusedOptionIndex: function(t, n) {
      this.focusedOptionIndex !== n && (this.focusedOptionIndex = n, this.scrollInView(), this.selectOnFocus && this.onOptionSelect(t, this.visibleOptions[n], !1));
    },
    scrollInView: function() {
      var t = this, n = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : -1;
      this.$nextTick(function() {
        var a = n !== -1 ? "".concat(t.$id, "_").concat(n) : t.focusedOptionId, i = po(t.list, 'li[id="'.concat(a, '"]'));
        i ? i.scrollIntoView && i.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }) : t.virtualScrollerDisabled || t.virtualScroller && t.virtualScroller.scrollToIndex(n !== -1 ? n : t.focusedOptionIndex);
      });
    },
    autoUpdateModel: function() {
      this.autoOptionFocus && (this.focusedOptionIndex = this.findFirstFocusedOptionIndex()), this.selectOnFocus && this.autoOptionFocus && !this.$filled && this.onOptionSelect(null, this.visibleOptions[this.focusedOptionIndex], !1);
    },
    updateModel: function(t, n) {
      this.writeValue(n, t), this.$emit("change", {
        originalEvent: t,
        value: n
      });
    },
    flatOptions: function(t) {
      var n = this;
      return (t || []).reduce(function(a, i, s) {
        a.push({
          optionGroup: i,
          group: !0,
          index: s
        });
        var p = n.getOptionGroupChildren(i);
        return p && p.forEach(function(h) {
          return a.push(h);
        }), a;
      }, []);
    },
    overlayRef: function(t) {
      this.overlay = t;
    },
    listRef: function(t, n) {
      this.list = t, n && n(t);
    },
    virtualScrollerRef: function(t) {
      this.virtualScroller = t;
    }
  },
  computed: {
    visibleOptions: function() {
      var t = this, n = this.optionGroupLabel ? this.flatOptions(this.options) : this.options || [];
      if (this.filterValue) {
        var a = Li.filter(n, this.searchFields, this.filterValue, this.filterMatchMode, this.filterLocale);
        if (this.optionGroupLabel) {
          var i = this.options || [], s = [];
          return i.forEach(function(p) {
            var h = t.getOptionGroupChildren(p), g = h.filter(function(v) {
              return a.includes(v);
            });
            g.length > 0 && s.push(Vo(Vo({}, p), {}, Wt({}, typeof t.optionGroupChildren == "string" ? t.optionGroupChildren : "items", Kl(g))));
          }), this.flatOptions(s);
        }
        return a;
      }
      return n;
    },
    // @deprecated use $filled instead
    hasSelectedOption: function() {
      return this.$filled;
    },
    label: function() {
      var t = this.findSelectedOptionIndex();
      return t !== -1 ? this.getOptionLabel(this.visibleOptions[t]) : this.placeholder || "p-emptylabel";
    },
    editableInputValue: function() {
      var t = this.findSelectedOptionIndex();
      return t !== -1 ? this.getOptionLabel(this.visibleOptions[t]) : this.d_value || "";
    },
    equalityKey: function() {
      return this.optionValue ? null : this.dataKey;
    },
    searchFields: function() {
      return this.filterFields || [this.optionLabel];
    },
    filterResultMessageText: function() {
      return nn(this.visibleOptions) ? this.filterMessageText.replaceAll("{0}", this.visibleOptions.length) : this.emptyFilterMessageText;
    },
    filterMessageText: function() {
      return this.filterMessage || this.$primevue.config.locale.searchMessage || "";
    },
    emptyFilterMessageText: function() {
      return this.emptyFilterMessage || this.$primevue.config.locale.emptySearchMessage || this.$primevue.config.locale.emptyFilterMessage || "";
    },
    emptyMessageText: function() {
      return this.emptyMessage || this.$primevue.config.locale.emptyMessage || "";
    },
    selectionMessageText: function() {
      return this.selectionMessage || this.$primevue.config.locale.selectionMessage || "";
    },
    emptySelectionMessageText: function() {
      return this.emptySelectionMessage || this.$primevue.config.locale.emptySelectionMessage || "";
    },
    selectedMessageText: function() {
      return this.$filled ? this.selectionMessageText.replaceAll("{0}", "1") : this.emptySelectionMessageText;
    },
    focusedOptionId: function() {
      return this.focusedOptionIndex !== -1 ? "".concat(this.$id, "_").concat(this.focusedOptionIndex) : null;
    },
    ariaSetSize: function() {
      var t = this;
      return this.visibleOptions.filter(function(n) {
        return !t.isOptionGroup(n);
      }).length;
    },
    isClearIconVisible: function() {
      return this.showClear && this.d_value != null && !this.disabled && !this.loading;
    },
    virtualScrollerDisabled: function() {
      return !this.virtualScrollerOptions;
    },
    containerDataP: function() {
      return ht(Wt({
        invalid: this.$invalid,
        disabled: this.disabled,
        focus: this.focused,
        fluid: this.$fluid,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    },
    labelDataP: function() {
      return ht(Wt(Wt({
        placeholder: !this.editable && this.label === this.placeholder,
        clearable: this.showClear,
        disabled: this.disabled,
        editable: this.editable
      }, this.size, this.size), "empty", !this.editable && !this.$slots.value && (this.label === "p-emptylabel" || this.label.length === 0)));
    },
    dropdownIconDataP: function() {
      return ht(Wt({}, this.size, this.size));
    },
    overlayDataP: function() {
      return ht(Wt({}, "portal-" + this.appendTo, "portal-" + this.appendTo));
    }
  },
  directives: {
    ripple: Hn
  },
  components: {
    InputText: mi,
    VirtualScroller: vi,
    Portal: Xo,
    InputIcon: pi,
    IconField: ci,
    TimesIcon: Co,
    ChevronDownIcon: yo,
    SpinnerIcon: qn,
    SearchIcon: ui,
    CheckIcon: di,
    BlankIcon: ri
  }
}, Yl = ["id", "data-p"], Xl = ["name", "id", "value", "placeholder", "tabindex", "disabled", "aria-label", "aria-labelledby", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-invalid", "data-p"], Jl = ["name", "id", "tabindex", "aria-label", "aria-labelledby", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-invalid", "aria-disabled", "data-p"], Ql = ["data-p"], er = ["id"], tr = ["id"], nr = ["id", "aria-label", "aria-selected", "aria-disabled", "aria-setsize", "aria-posinset", "onMousedown", "onMousemove", "data-p-selected", "data-p-focused", "data-p-disabled"];
function or(e, t, n, a, i, s) {
  var p = $e("SpinnerIcon"), h = $e("InputText"), g = $e("SearchIcon"), v = $e("InputIcon"), k = $e("IconField"), S = $e("CheckIcon"), $ = $e("BlankIcon"), x = $e("VirtualScroller"), E = $e("Portal"), F = Kn("ripple");
  return l(), d("div", H({
    ref: "container",
    id: e.$id,
    class: e.cx("root"),
    onClick: t[12] || (t[12] = function() {
      return s.onContainerClick && s.onContainerClick.apply(s, arguments);
    }),
    "data-p": s.containerDataP
  }, e.ptmi("root")), [e.editable ? (l(), d("input", H({
    key: 0,
    ref: "focusInput",
    name: e.name,
    id: e.labelId || e.inputId,
    type: "text",
    class: [e.cx("label"), e.inputClass, e.labelClass],
    style: [e.inputStyle, e.labelStyle],
    value: s.editableInputValue,
    placeholder: e.placeholder,
    tabindex: e.disabled ? -1 : e.tabindex,
    disabled: e.disabled,
    autocomplete: "off",
    role: "combobox",
    "aria-label": e.ariaLabel,
    "aria-labelledby": e.ariaLabelledby,
    "aria-haspopup": "listbox",
    "aria-expanded": i.overlayVisible,
    "aria-controls": i.overlayVisible ? e.$id + "_list" : void 0,
    "aria-activedescendant": i.focused ? s.focusedOptionId : void 0,
    "aria-invalid": e.invalid || void 0,
    onFocus: t[0] || (t[0] = function() {
      return s.onFocus && s.onFocus.apply(s, arguments);
    }),
    onBlur: t[1] || (t[1] = function() {
      return s.onBlur && s.onBlur.apply(s, arguments);
    }),
    onKeydown: t[2] || (t[2] = function() {
      return s.onKeyDown && s.onKeyDown.apply(s, arguments);
    }),
    onInput: t[3] || (t[3] = function() {
      return s.onEditableInput && s.onEditableInput.apply(s, arguments);
    }),
    "data-p": s.labelDataP
  }, e.ptm("label")), null, 16, Xl)) : (l(), d("span", H({
    key: 1,
    ref: "focusInput",
    name: e.name,
    id: e.labelId || e.inputId,
    class: [e.cx("label"), e.inputClass, e.labelClass],
    style: [e.inputStyle, e.labelStyle],
    tabindex: e.disabled ? -1 : e.tabindex,
    role: "combobox",
    "aria-label": e.ariaLabel || (s.label === "p-emptylabel" ? void 0 : s.label),
    "aria-labelledby": e.ariaLabelledby,
    "aria-haspopup": "listbox",
    "aria-expanded": i.overlayVisible,
    "aria-controls": e.$id + "_list",
    "aria-activedescendant": i.focused ? s.focusedOptionId : void 0,
    "aria-invalid": e.invalid || void 0,
    "aria-disabled": e.disabled,
    onFocus: t[4] || (t[4] = function() {
      return s.onFocus && s.onFocus.apply(s, arguments);
    }),
    onBlur: t[5] || (t[5] = function() {
      return s.onBlur && s.onBlur.apply(s, arguments);
    }),
    onKeydown: t[6] || (t[6] = function() {
      return s.onKeyDown && s.onKeyDown.apply(s, arguments);
    }),
    "data-p": s.labelDataP
  }, e.ptm("label")), [ae(e.$slots, "value", {
    value: e.d_value,
    placeholder: e.placeholder
  }, function() {
    var L;
    return [A(c(s.label === "p-emptylabel" ? " " : (L = s.label) !== null && L !== void 0 ? L : "empty"), 1)];
  })], 16, Jl)), s.isClearIconVisible ? ae(e.$slots, "clearicon", {
    key: 2,
    class: oe(e.cx("clearIcon")),
    clearCallback: s.onClearClick
  }, function() {
    return [(l(), se(Ue(e.clearIcon ? "i" : "TimesIcon"), H({
      ref: "clearIcon",
      class: [e.cx("clearIcon"), e.clearIcon],
      onClick: s.onClearClick
    }, e.ptm("clearIcon"), {
      "data-pc-section": "clearicon"
    }), null, 16, ["class", "onClick"]))];
  }) : m("", !0), r("div", H({
    class: e.cx("dropdown")
  }, e.ptm("dropdown")), [e.loading ? ae(e.$slots, "loadingicon", {
    key: 0,
    class: oe(e.cx("loadingIcon"))
  }, function() {
    return [e.loadingIcon ? (l(), d("span", H({
      key: 0,
      class: [e.cx("loadingIcon"), "pi-spin", e.loadingIcon],
      "aria-hidden": "true"
    }, e.ptm("loadingIcon")), null, 16)) : (l(), se(p, H({
      key: 1,
      class: e.cx("loadingIcon"),
      spin: "",
      "aria-hidden": "true"
    }, e.ptm("loadingIcon")), null, 16, ["class"]))];
  }) : ae(e.$slots, "dropdownicon", {
    key: 1,
    class: oe(e.cx("dropdownIcon"))
  }, function() {
    return [(l(), se(Ue(e.dropdownIcon ? "span" : "ChevronDownIcon"), H({
      class: [e.cx("dropdownIcon"), e.dropdownIcon],
      "aria-hidden": "true",
      "data-p": s.dropdownIconDataP
    }, e.ptm("dropdownIcon")), null, 16, ["class", "data-p"]))];
  })], 16), f(E, {
    appendTo: e.appendTo
  }, {
    default: Z(function() {
      return [f(fo, H({
        name: "p-anchored-overlay",
        onEnter: s.onOverlayEnter,
        onAfterEnter: s.onOverlayAfterEnter,
        onLeave: s.onOverlayLeave,
        onAfterLeave: s.onOverlayAfterLeave
      }, e.ptm("transition")), {
        default: Z(function() {
          return [i.overlayVisible ? (l(), d("div", H({
            key: 0,
            ref: s.overlayRef,
            class: [e.cx("overlay"), e.panelClass, e.overlayClass],
            style: [e.panelStyle, e.overlayStyle],
            onClick: t[10] || (t[10] = function() {
              return s.onOverlayClick && s.onOverlayClick.apply(s, arguments);
            }),
            onKeydown: t[11] || (t[11] = function() {
              return s.onOverlayKeyDown && s.onOverlayKeyDown.apply(s, arguments);
            }),
            "data-p": s.overlayDataP
          }, e.ptm("overlay")), [r("span", H({
            ref: "firstHiddenFocusableElementOnOverlay",
            role: "presentation",
            "aria-hidden": "true",
            class: "p-hidden-accessible p-hidden-focusable",
            tabindex: 0,
            onFocus: t[7] || (t[7] = function() {
              return s.onFirstHiddenFocus && s.onFirstHiddenFocus.apply(s, arguments);
            })
          }, e.ptm("hiddenFirstFocusableEl"), {
            "data-p-hidden-accessible": !0,
            "data-p-hidden-focusable": !0
          }), null, 16), ae(e.$slots, "header", {
            value: e.d_value,
            options: s.visibleOptions
          }), e.filter ? (l(), d("div", H({
            key: 0,
            class: e.cx("header")
          }, e.ptm("header")), [f(k, {
            unstyled: e.unstyled,
            pt: e.ptm("pcFilterContainer")
          }, {
            default: Z(function() {
              return [f(h, {
                ref: "filterInput",
                type: "text",
                value: i.filterValue,
                onVnodeMounted: s.onFilterUpdated,
                onVnodeUpdated: s.onFilterUpdated,
                class: oe(e.cx("pcFilter")),
                placeholder: e.filterPlaceholder,
                variant: e.variant,
                unstyled: e.unstyled,
                role: "searchbox",
                autocomplete: "off",
                "aria-owns": e.$id + "_list",
                "aria-activedescendant": s.focusedOptionId,
                onKeydown: s.onFilterKeyDown,
                onBlur: s.onFilterBlur,
                onInput: s.onFilterChange,
                pt: e.ptm("pcFilter"),
                formControl: {
                  novalidate: !0
                }
              }, null, 8, ["value", "onVnodeMounted", "onVnodeUpdated", "class", "placeholder", "variant", "unstyled", "aria-owns", "aria-activedescendant", "onKeydown", "onBlur", "onInput", "pt"]), f(v, {
                unstyled: e.unstyled,
                pt: e.ptm("pcFilterIconContainer")
              }, {
                default: Z(function() {
                  return [ae(e.$slots, "filtericon", {}, function() {
                    return [e.filterIcon ? (l(), d("span", H({
                      key: 0,
                      class: e.filterIcon
                    }, e.ptm("filterIcon")), null, 16)) : (l(), se(g, ji(H({
                      key: 1
                    }, e.ptm("filterIcon"))), null, 16))];
                  })];
                }),
                _: 3
              }, 8, ["unstyled", "pt"])];
            }),
            _: 3
          }, 8, ["unstyled", "pt"]), r("span", H({
            role: "status",
            "aria-live": "polite",
            class: "p-hidden-accessible"
          }, e.ptm("hiddenFilterResult"), {
            "data-p-hidden-accessible": !0
          }), c(s.filterResultMessageText), 17)], 16)) : m("", !0), r("div", H({
            class: e.cx("listContainer"),
            style: {
              "max-height": s.virtualScrollerDisabled ? e.scrollHeight : ""
            }
          }, e.ptm("listContainer")), [f(x, H({
            ref: s.virtualScrollerRef
          }, e.virtualScrollerOptions, {
            items: s.visibleOptions,
            style: {
              height: e.scrollHeight
            },
            tabindex: -1,
            disabled: s.virtualScrollerDisabled,
            pt: e.ptm("virtualScroller")
          }), Ni({
            content: Z(function(L) {
              var P = L.styleClass, K = L.contentRef, U = L.items, M = L.getItemOptions, u = L.contentStyle, j = L.itemSize;
              return [r("ul", H({
                ref: function(I) {
                  return s.listRef(I, K);
                },
                id: e.$id + "_list",
                class: [e.cx("list"), P],
                style: u,
                role: "listbox"
              }, e.ptm("list")), [(l(!0), d(J, null, ue(U, function(b, I) {
                return l(), d(J, {
                  key: s.getOptionRenderKey(b, s.getOptionIndex(I, M))
                }, [s.isOptionGroup(b) ? (l(), d("li", H({
                  key: 0,
                  id: e.$id + "_" + s.getOptionIndex(I, M),
                  style: {
                    height: j ? j + "px" : void 0
                  },
                  class: e.cx("optionGroup"),
                  role: "option"
                }, {
                  ref_for: !0
                }, e.ptm("optionGroup")), [ae(e.$slots, "optiongroup", {
                  option: b.optionGroup,
                  index: s.getOptionIndex(I, M)
                }, function() {
                  return [r("span", H({
                    class: e.cx("optionGroupLabel")
                  }, {
                    ref_for: !0
                  }, e.ptm("optionGroupLabel")), c(s.getOptionGroupLabel(b.optionGroup)), 17)];
                })], 16, tr)) : Fe((l(), d("li", H({
                  key: 1,
                  id: e.$id + "_" + s.getOptionIndex(I, M),
                  class: e.cx("option", {
                    option: b,
                    focusedOption: s.getOptionIndex(I, M)
                  }),
                  style: {
                    height: j ? j + "px" : void 0
                  },
                  role: "option",
                  "aria-label": s.getOptionLabel(b),
                  "aria-selected": s.isSelected(b),
                  "aria-disabled": s.isOptionDisabled(b),
                  "aria-setsize": s.ariaSetSize,
                  "aria-posinset": s.getAriaPosInset(s.getOptionIndex(I, M)),
                  onMousedown: function(fe) {
                    return s.onOptionSelect(fe, b);
                  },
                  onMousemove: function(fe) {
                    return s.onOptionMouseMove(fe, s.getOptionIndex(I, M));
                  },
                  onClick: t[8] || (t[8] = An(function() {
                  }, ["stop"])),
                  "data-p-selected": !e.checkmark && s.isSelected(b),
                  "data-p-focused": i.focusedOptionIndex === s.getOptionIndex(I, M),
                  "data-p-disabled": s.isOptionDisabled(b)
                }, {
                  ref_for: !0
                }, s.getPTItemOptions(b, M, I, "option")), [e.checkmark ? (l(), d(J, {
                  key: 0
                }, [s.isSelected(b) ? (l(), se(S, H({
                  key: 0,
                  class: e.cx("optionCheckIcon")
                }, {
                  ref_for: !0
                }, e.ptm("optionCheckIcon")), null, 16, ["class"])) : (l(), se($, H({
                  key: 1,
                  class: e.cx("optionBlankIcon")
                }, {
                  ref_for: !0
                }, e.ptm("optionBlankIcon")), null, 16, ["class"]))], 64)) : m("", !0), ae(e.$slots, "option", {
                  option: b,
                  selected: s.isSelected(b),
                  index: s.getOptionIndex(I, M)
                }, function() {
                  return [r("span", H({
                    class: e.cx("optionLabel")
                  }, {
                    ref_for: !0
                  }, e.ptm("optionLabel")), c(s.getOptionLabel(b)), 17)];
                })], 16, nr)), [[F]])], 64);
              }), 128)), i.filterValue && (!U || U && U.length === 0) ? (l(), d("li", H({
                key: 0,
                class: e.cx("emptyMessage"),
                role: "option"
              }, e.ptm("emptyMessage"), {
                "data-p-hidden-accessible": !0
              }), [ae(e.$slots, "emptyfilter", {}, function() {
                return [A(c(s.emptyFilterMessageText), 1)];
              })], 16)) : !e.options || e.options && e.options.length === 0 ? (l(), d("li", H({
                key: 1,
                class: e.cx("emptyMessage"),
                role: "option"
              }, e.ptm("emptyMessage"), {
                "data-p-hidden-accessible": !0
              }), [ae(e.$slots, "empty", {}, function() {
                return [A(c(s.emptyMessageText), 1)];
              })], 16)) : m("", !0)], 16, er)];
            }),
            _: 2
          }, [e.$slots.loader ? {
            name: "loader",
            fn: Z(function(L) {
              var P = L.options;
              return [ae(e.$slots, "loader", {
                options: P
              })];
            }),
            key: "0"
          } : void 0]), 1040, ["items", "style", "disabled", "pt"])], 16), ae(e.$slots, "footer", {
            value: e.d_value,
            options: s.visibleOptions
          }), !e.options || e.options && e.options.length === 0 ? (l(), d("span", H({
            key: 1,
            role: "status",
            "aria-live": "polite",
            class: "p-hidden-accessible"
          }, e.ptm("hiddenEmptyMessage"), {
            "data-p-hidden-accessible": !0
          }), c(s.emptyMessageText), 17)) : m("", !0), r("span", H({
            role: "status",
            "aria-live": "polite",
            class: "p-hidden-accessible"
          }, e.ptm("hiddenSelectedMessage"), {
            "data-p-hidden-accessible": !0
          }), c(s.selectedMessageText), 17), r("span", H({
            ref: "lastHiddenFocusableElementOnOverlay",
            role: "presentation",
            "aria-hidden": "true",
            class: "p-hidden-accessible p-hidden-focusable",
            tabindex: 0,
            onFocus: t[9] || (t[9] = function() {
              return s.onLastHiddenFocus && s.onLastHiddenFocus.apply(s, arguments);
            })
          }, e.ptm("hiddenLastFocusableEl"), {
            "data-p-hidden-accessible": !0,
            "data-p-hidden-focusable": !0
          }), null, 16)], 16, Ql)) : m("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onLeave", "onAfterLeave"])];
    }),
    _: 3
  }, 8, ["appendTo"])], 16, Yl);
}
Pn.render = or;
const ir = 2e3;
function Fo(e) {
  const t = e.margin ?? 8, n = e.gap ?? 4, a = Math.max(0, e.viewportWidth), i = Math.max(0, e.viewportHeight), s = Math.max(0, a - t * 2), p = Math.min(Math.max(0, e.requestedWidth), s), h = e.align === "right" ? e.anchor.right - p : e.anchor.left, g = Math.max(t, Math.min(h, a - t - p)), v = Math.max(0, i - e.anchor.bottom - n - t), k = Math.max(0, e.anchor.top - n - t), S = v < e.requestedMaxHeight && k > v ? "above" : "below", $ = S === "above" ? k : v, x = Math.round(Math.min(Math.max(0, e.requestedMaxHeight), $)), E = Math.min(Math.max(0, e.panelHeight ?? x), x), F = S === "above" ? e.anchor.top - n - E : e.anchor.bottom + n, L = e.containingBlockOrigin ?? { left: 0, top: 0 };
  return {
    left: Math.round(g - L.left),
    width: Math.round(p),
    maxHeight: x,
    side: S,
    top: Math.round(F - L.top)
  };
}
const bi = /* @__PURE__ */ Ht({
  __name: "AnchoredPanel",
  props: {
    open: { type: Boolean },
    anchor: {},
    align: { default: "left" },
    width: { default: "anchor" },
    minWidth: { default: 0 },
    maxHeight: { default: 340 },
    gap: { default: 4 },
    zIndex: { default: ir }
  },
  emits: ["update:open"],
  setup(e, { emit: t }) {
    const n = e, a = t, i = B(null), s = B({ position: "fixed", visibility: "hidden" });
    function p() {
      const F = n.anchor, L = i.value;
      if (!F || !L) return;
      const P = F.getBoundingClientRect(), K = n.width === "anchor" ? Math.max(n.minWidth, P.width) : Math.max(n.minWidth, n.width), U = {
        anchor: P,
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
        requestedWidth: K,
        requestedMaxHeight: n.maxHeight,
        align: n.align,
        gap: n.gap
      }, M = Fo(U);
      Object.assign(L.style, {
        position: "fixed",
        left: "0px",
        top: "0px",
        right: "auto",
        bottom: "auto",
        width: `${M.width}px`,
        maxHeight: `${M.maxHeight}px`,
        visibility: "hidden"
      });
      const u = L.getBoundingClientRect(), j = Fo({
        ...U,
        containingBlockOrigin: { left: u.left, top: u.top },
        panelHeight: u.height
      }), b = {
        position: "fixed",
        left: `${j.left}px`,
        top: `${j.top}px`,
        width: `${j.width}px`,
        maxHeight: `${j.maxHeight}px`,
        "--anchored-panel-available-height": `${j.maxHeight}px`,
        margin: "0",
        zIndex: String(n.zIndex),
        visibility: "visible"
      };
      s.value = b;
    }
    let h = null, g = !1;
    function v() {
      g || !n.open || (g = !0, requestAnimationFrame(() => {
        g = !1, n.open && p();
      }));
    }
    function k() {
      typeof ResizeObserver > "u" || (h = new ResizeObserver(v), i.value && h.observe(i.value), n.anchor && h.observe(n.anchor));
    }
    function S() {
      h?.disconnect(), h = null, g = !1;
    }
    dt(() => n.open, async (F) => {
      S(), F && (s.value = { position: "fixed", visibility: "hidden" }, await sn(), p(), k());
    }, { immediate: !0 });
    function $(F) {
      if (!n.open) return;
      const L = F.composedPath();
      i.value && L.includes(i.value) || n.anchor && L.includes(n.anchor) || a("update:open", !1);
    }
    function x(F) {
      !n.open || F.key !== "Escape" || (F.preventDefault(), F.stopImmediatePropagation(), a("update:open", !1));
    }
    function E() {
      n.open && p();
    }
    return document.addEventListener("click", $), document.addEventListener("keydown", x, !0), window.addEventListener("resize", E), window.addEventListener("scroll", E, !0), mo(() => {
      S(), document.removeEventListener("click", $), document.removeEventListener("keydown", x, !0), window.removeEventListener("resize", E), window.removeEventListener("scroll", E, !0);
    }), (F, L) => e.open ? (l(), d("div", {
      key: 0,
      ref_key: "panel",
      ref: i,
      class: "anchored-panel",
      style: Gt(s.value)
    }, [
      ae(F.$slots, "default")
    ], 4)) : m("", !0);
  }
});
function ar(e) {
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
function Un(e, t) {
  const n = ar(e);
  if (n === null) return "";
  const a = t?.now ?? Date.now(), i = t?.suffix ?? !0, s = t?.maxUnit ?? "day", p = t?.future ?? !1, h = 6e4, g = 60 * h, v = 24 * g, k = 30 * v, S = 365 * v, $ = a - n;
  if (p && $ < 0) {
    const F = -$;
    return F < h ? "in <1m" : F < g ? `in ${Math.floor(F / h)}m` : F < v ? `in ${Math.floor(F / g)}h` : `in ${Math.floor(F / v)}d`;
  }
  const x = Math.max(0, $);
  if (x < h) return "just now";
  const E = i ? " ago" : "";
  return x < g ? `${Math.floor(x / h)}m${E}` : x < v ? `${Math.floor(x / g)}h${E}` : s === "year" ? x < k ? `${Math.floor(x / v)}d${E}` : x < S ? `${Math.floor(x / k)}mo${E}` : `${Math.floor(x / S)}y${E}` : `${Math.floor(x / v)}d${E}`;
}
const lo = {
  tool: { label: "Tools", icon: "tabler:tool" },
  "agent.trait": { label: "Agent capabilities", icon: "tabler:robot" },
  "contract.binding": { label: "Contract bindings", icon: "tabler:plug-connected" },
  "contract.definition": { label: "Contracts", icon: "tabler:file-description" },
  "view.page": { label: "Pages", icon: "tabler:browser" },
  "view.component": { label: "Components", icon: "tabler:components" }
};
function sr(e) {
  const t = e.meta?.type || "";
  return t && lo[t] ? t : e.kind;
}
function lr(e) {
  return String(e.id).split(":").pop() || e.id;
}
function rr(e) {
  const t = e.meta || {};
  return String(t.comment || t.title || "");
}
function dr(e, t) {
  return String(e.meta?.icon || t);
}
function Ct(e, t) {
  const n = t instanceof Error ? t.message : String(t);
  console.error(`[${e}]`, n, t);
}
function ro() {
  window.dispatchEvent(new CustomEvent("kickside:modules-changed")), window.dispatchEvent(new CustomEvent("kickside:nav-changed"));
}
function ur(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e.dependencies || []) {
    const a = String(n.component || n.name || n.id || "");
    a && t.set(a, {
      ...n,
      dependencyId: n.id,
      component: a,
      is_root: n.is_root ?? !0,
      used_by: n.used_by || [],
      used_by_count: n.used_by_count || 0,
      source: n.source || "hub"
    });
  }
  for (const n of e.modules || []) {
    const a = String(n.name || "");
    if (!a) continue;
    const i = t.get(a);
    if (i)
      t.set(a, {
        ...i,
        version: i.version || n.version || "",
        installedVersion: n.installed === !1 ? void 0 : n.version,
        is_root: i.is_root ?? n.is_root ?? !n.transitive,
        used_by: i.used_by || n.used_by || [],
        used_by_count: i.used_by_count ?? n.used_by_count ?? 0,
        source: i.source || n.source || "hub"
      });
    else {
      const s = n.used_by || [], p = n.used_by_count || s.length || 0;
      if (n.is_root !== !0 && n.transitive === !0 && p === 0) continue;
      const h = a.split("/");
      t.set(a, {
        id: a,
        namespace: h.length > 1 ? h[0] : "",
        name: h[h.length - 1] || a,
        component: a,
        version: n.version || "",
        is_root: n.is_root ?? !n.transitive,
        used_by: s,
        used_by_count: p,
        source: n.source || "local"
      });
    }
  }
  return Array.from(t.values()).filter((n) => n.installed !== !1);
}
function Uo(e) {
  const t = e.migrations || [];
  if (t.length === 0) return "";
  const n = t.filter((s) => s.status === "applied").length, a = t.filter((s) => s.status === "pending").length, i = [];
  return n > 0 && i.push(`${n} applied`), a > 0 && i.push(`${a} pending`), i.join(", ") || `${t.length} migrations`;
}
function cr({ hub: e, installed: t, catalog: n, installedDepFor: a, installedCanUpdate: i, installedUpdateDisabledReason: s, installedCanUninstall: p, installedIsPrivate: h }) {
  const g = B(null), v = B(null), k = B(""), S = B([]), $ = B(!1), x = B("readme"), E = B([]), F = q(() => S.value.filter((W) => W.kind === "env.variable")), L = q(() => S.value.filter((W) => W.kind === "ns.requirement")), P = q(() => {
    const W = {};
    for (const Y of S.value) {
      if (Y.kind === "env.variable" || Y.kind === "ns.requirement") continue;
      const re = sr(Y);
      (W[re] ||= []).push(Y);
    }
    return Object.entries(W).map(([Y, re]) => ({
      key: Y,
      label: lo[Y]?.label || Y,
      icon: lo[Y]?.icon || "tabler:point",
      items: re
    })).sort((Y, re) => re.items.length - Y.items.length);
  }), K = q(() => E.value.find((W) => W.version === g.value?.version) || E.value[0]), U = q(() => g.value ? a(g.value.component) : void 0), M = q(() => !!(U.value && i(U.value))), u = q(() => U.value && !i(U.value) ? s(U.value) : ""), j = q(() => !!(U.value && p(U.value))), b = q(() => bn(v.value) || !!(U.value && h(U.value)));
  async function I(W) {
    try {
      const Y = t.value.find((R) => R.component === W);
      return Y?.entries ? Y.entries : ((await e.listDependencies({ component: W, includeMigrations: !1 })).dependencies || []).find((R) => R.component === W)?.entries || [];
    } catch (Y) {
      return Ct("modules:entries", Y), [];
    }
  }
  async function _(W, Y) {
    if (Y && Y.full_name) return Y;
    const re = n.value.find((T) => Dn(T, W));
    if (re) return re;
    try {
      const T = W.split("/").pop() || W, X = ((await e.browseModules({ query: T, pageSize: 50 })).items || []).find((Q) => Dn(Q, W));
      if (X) return X;
    } catch {
    }
    return { full_name: W, component: W, latest_version: "", type: "library" };
  }
  async function fe(W) {
    const Y = "component" in W && typeof W.component == "string" && !("full_name" in W) ? W.component : Mn(W), re = a(Y), T = "full_name" in W ? W : void 0;
    g.value = {
      component: Y,
      label: T ? ln(T) : Y,
      description: T?.description || "",
      version: re ? rt(re) : String(T?.latest_version || ""),
      installed: !!re,
      installedId: re?.id
    }, v.value = T || null, k.value = "", S.value = [], E.value = [], x.value = "readme", $.value = !0;
    try {
      const [R, X, Q, le] = await Promise.all([
        _(Y, T),
        e.getReadme(Y).then((ne) => ne.content || "").catch(() => ""),
        re ? I(Y) : Promise.resolve([]),
        e.listVersions(Y).then((ne) => ne.items || []).catch(() => [])
      ]);
      v.value = R, k.value = X, S.value = Q, E.value = le, g.value && (g.value = {
        ...g.value,
        label: ln(R),
        description: R.description || g.value.description,
        version: re ? rt(re) : String(R.latest_version || g.value.version)
      }), X || (x.value = "overview");
    } finally {
      $.value = !1;
    }
  }
  function N() {
    g.value = null;
  }
  async function te() {
    if (!g.value) return;
    const W = g.value.component, Y = a(W);
    g.value = {
      ...g.value,
      installed: !!Y,
      installedId: Y?.id,
      version: Y ? rt(Y) : g.value.version
    }, S.value = Y ? await I(W) : [];
  }
  return {
    selected: g,
    selectedModule: v,
    detailReadme: k,
    detailEntries: S,
    detailLoading: $,
    detailTab: x,
    detailVersions: E,
    envVars: F,
    requirements: L,
    detailGroups: P,
    versionMeta: K,
    selectedInstalledDep: U,
    selectedCanUpdate: M,
    selectedUpdateDisabledReason: u,
    selectedCanUninstall: j,
    selectedIsPrivate: b,
    loadEntriesFor: I,
    findModule: _,
    openDetail: fe,
    closeDetail: N,
    refreshSelectedDetail: te
  };
}
const pr = [
  { until: 1e3, label: "Planning uninstall" },
  { until: 4e3, label: "Stopping services" },
  { until: 6e3, label: "Removing entries" },
  { until: 8e3, label: "Updating lock" },
  { until: 1 / 0, label: "Finalizing" }
];
function fr(e, t) {
  const n = B(0);
  let a = 0, i = null;
  function s() {
    i && (clearInterval(i), i = null);
  }
  dt(e, (g) => {
    s(), g ? (a = Date.now(), n.value = 0, i = setInterval(() => {
      n.value = Date.now() - a;
    }, 200)) : n.value = 0;
  }), ho(s);
  const p = q(() => t.find((g) => n.value < g.until)?.label || t[t.length - 1].label), h = q(() => Math.floor(n.value / 1e3));
  return { phase: p, elapsedSec: h };
}
function mr({ hub: e, selected: t, selectedInstalledDep: n, installedIsRoot: a, installedUninstallDisabledReason: i, installedCanUninstall: s, refreshAll: p, refreshSelectedDetail: h, showToast: g, notifyModulesChanged: v }) {
  const k = B(!1), S = B(null), $ = B("block"), x = B(!1), E = B(!1), F = B(null), L = B([]), P = B(null), K = B(null), U = B([]), { phase: M, elapsedSec: u } = fr(x, pr), j = q(() => {
    const te = n.value;
    return !t.value?.installed || !te || a(te) ? "" : i(te);
  }), b = q(() => S.value ? x.value ? "Uninstall is running." : E.value ? "Waiting for uninstall preview to finish." : U.value.length > 0 ? `Still required by: ${U.value.join(", ")}. Uninstall those root modules first.` : P.value === "MIGRATIONS_APPLIED" ? 'Applied migrations exist. Choose "Leave applied migrations" or "Revert (down)", then preview again.' : K.value && !F.value ? K.value : F.value ? "" : "Run Preview first so Keeper can show what will be removed." : ""), I = q(() => S.value ? x.value ? "Uninstall is running." : E.value ? "Waiting for uninstall preview to finish." : U.value.length > 0 ? `Still required by: ${U.value.join(", ")}. Uninstall those root modules first.` : P.value === "MIGRATIONS_APPLIED" ? 'Applied migrations exist. Choose "Leave applied migrations" or "Revert (down)", then preview again.' : "" : "No module selected.");
  async function _(te) {
    s(te) && (S.value = te, $.value = "block", P.value = null, K.value = null, U.value = [], F.value = null, L.value = [], k.value = !0, fe());
  }
  async function fe() {
    const te = S.value;
    if (te) {
      E.value = !0, P.value = null, K.value = null, U.value = [], F.value = null, L.value = [];
      try {
        const W = await e.uninstall({ id: te.id, component: te.component, dry_run: !0, migration_policy: $.value });
        F.value = W.preview || W.payload?.preview || null, F.value || (K.value = "Uninstall preview returned no preview data.");
      } catch (W) {
        if (Ct("modules:uninstall-preview", W), W instanceof Et && (P.value = W.code, U.value = xo(W.details), W.code === "NOT_FOUND")) {
          k.value = !1, S.value = null, g("ok", "Module already removed; refreshed installed modules"), await p(), await h();
          return;
        }
        K.value = We(W, "uninstall preview failed");
      } finally {
        E.value = !1;
      }
    }
  }
  async function N() {
    const te = S.value;
    if (!(!te || I.value)) {
      x.value = !0, P.value = null, K.value = null, L.value = [];
      try {
        const W = await e.uninstall({ id: te.id, component: te.component, migration_policy: $.value });
        L.value = Yn(W), g("ok", `Module uninstalled: ${te.id}`), v(), await p(), await h();
      } catch (W) {
        if (Ct("modules:uninstall", W), W instanceof Et && (P.value = W.code, U.value = xo(W.details), L.value = Yn(W.details), W.code === "NOT_FOUND")) {
          k.value = !1, S.value = null, g("ok", "Module already removed; refreshed installed modules"), await p(), await h();
          return;
        }
        K.value = We(W, "uninstall failed");
      } finally {
        x.value = !1;
      }
    }
  }
  return dt($, () => {
    k.value && S.value && !x.value && fe();
  }), {
    uninstallDialogOpen: k,
    uninstallDep: S,
    uninstallPolicy: $,
    uninstallRunning: x,
    uninstallPreviewLoading: E,
    uninstallPreview: F,
    uninstallExecution: L,
    uninstallCode: P,
    uninstallError: K,
    uninstallRequiredBy: U,
    uninstallPhase: M,
    uninstallElapsedSec: u,
    selectedUninstallBlockedReason: j,
    uninstallBlockedReason: b,
    uninstallActionBlockedReason: I,
    openUninstallDialog: _,
    previewUninstall: fe,
    runUninstall: N
  };
}
function hr(e, t) {
  if (e && typeof e == "object") {
    const n = e, a = n.response?.data?.error;
    if (typeof a == "string") return a;
    if (a && typeof a == "object" && typeof a.message == "string")
      return a.message;
    if (typeof n.message == "string" && n.message) return n.message;
  }
  return t;
}
const uo = "kickside/kickside", Me = "keeper/keeper", Io = "0.5.116", vr = `>=${Io}`, gi = { includeEntries: !1, includeMigrations: !1 };
function yi(e) {
  return e?.match(/^v?(\d+\.\d+\.\d+)(?:\+[\w.-]+)?$/)?.[1];
}
function Tn(e) {
  const t = yi(e);
  if (!t) return !1;
  const [n, a, i] = t.split(".").map(Number);
  return n > 0 || a > 5 || a === 5 && i >= 116;
}
function ki(e) {
  return e.modules?.find((t) => t.name === Me && t.installed !== !1);
}
async function co(e) {
  const t = await e.listDependencies(gi), n = ki(t);
  if (Tn(n?.version)) return null;
  const a = t.dependencies.find((i) => i.component === Me && i.installed !== !1 && i.is_root !== !1);
  if (!n?.version || !a?.id || n.source === "local" || a.source === "local")
    throw new Error(`Verify an active Hub-installed Keeper ${Io} or newer before updating KickSide.`);
  return { active: n.version, root: a, state: t };
}
function Ho(e) {
  return JSON.stringify(e, (t, n) => !n || typeof n != "object" || Array.isArray(n) ? n : Object.fromEntries(Object.entries(n).sort(([a], [i]) => a.localeCompare(i))));
}
function br(e, t) {
  const n = Bn(e), a = Bn(t);
  if (n.length !== a.length) return !1;
  const i = /* @__PURE__ */ new Set();
  for (const s of n) {
    const p = a.filter((h) => h.name === s.name || !s.name.includes(":") && h.name.split(":").at(-1) === s.name);
    if (p.length !== 1 || i.has(p[0].name) || Ho(p[0].value) !== Ho(s.value)) return !1;
    i.add(p[0].name);
  }
  return !0;
}
const wi = `Update Keeper to ${Io} or newer first, then retry the KickSide update.`;
async function gr(e, t, n, a) {
  const i = t.root, s = Tn(n) ? `>=${yi(n)}` : vr, p = await e.planBatchInstall({
    dependencies: [{ id: i.id, component: Me, version: s, parameters: Bn(i.parameters) }],
    run_migrations: !0,
    migration_policy: "up"
  }), h = p.plans?.[0], g = h && an(h);
  if (g) throw new Error(`Keeper: ${g}`);
  const v = p.install_payload?.dependencies, k = v?.[0], S = h?.graph?.find((x) => x.module === Me)?.version, $ = new Map(t.state.modules?.map((x) => [x.name, x.version]));
  if (!p.applicable || p.plans?.length !== 1 || v?.length !== 1 || k?.component !== Me || k.id !== i.id || k.version !== s || !br(i.parameters, k.parameters) || !Tn(S) || h?.graph?.some((x) => x.module !== Me && $.get(x.module) !== x.version))
    throw new Error(`The Keeper prerequisite needs a separate review. ${wi}`);
  a(), await Rn(e, p);
  for (let x = 0; x < 12; x++) {
    try {
      const E = await e.listDependencies(gi), F = ki(E), L = await e.securityProjectionStatus();
      if (F?.version && Tn(F.version) && L.current) return F.version;
    } catch {
    }
    x < 11 && await new Promise((E) => setTimeout(E, 750));
  }
  throw new Error("Keeper was installed but its active version could not be verified. Check the installed modules before retrying.");
}
function yr({ hub: e, installed: t, installedError: n, installedCanUpdate: a, installedIsRoot: i, showToast: s, notifyModulesChanged: p, refreshAll: h, refreshSelectedDetail: g }) {
  const v = B({}), k = B(!1), S = B(!1), $ = B(null);
  let x = !1;
  const E = q(() => t.value.filter((T) => {
    const R = M(T);
    return a(T) && i(T) && R && ["available", "failed", "blocked", "skipped"].includes(R.status) && K(R.latestVersion, rt(T));
  }));
  function F(T) {
    return (String(T || "").trim().replace(/^[^\d]*/, "").match(/\d+(?:\.\d+)*/)?.[0] || "").split(".").filter(Boolean).map(Number);
  }
  function L(T, R) {
    const X = F(T), Q = F(R), le = Math.max(X.length, Q.length);
    for (let ne = 0; ne < le; ne++) {
      const be = X[ne] || 0, he = Q[ne] || 0;
      if (be !== he) return be > he ? 1 : -1;
    }
    return String(T || "").localeCompare(String(R || ""));
  }
  function P(T = []) {
    const R = T.find((X) => X.is_latest) || T[0];
    return String(R?.version || "");
  }
  function K(T, R) {
    return !!(T && R && T !== R && L(T, R) > 0);
  }
  function U(T) {
    const R = String(T || "").trim().replace(/^[>=<~^]+v?/, "");
    return R ? `>=${R}` : ">=v0.0.0";
  }
  function M(T) {
    return T?.component && v.value[T.component] || null;
  }
  function u(T, R) {
    const X = v.value[T];
    v.value = {
      ...v.value,
      [T]: {
        component: T,
        currentVersion: R.currentVersion ?? X?.currentVersion ?? "",
        latestVersion: R.latestVersion ?? X?.latestVersion ?? "",
        status: R.status ?? X?.status ?? "current",
        message: R.message
      }
    };
  }
  function j(T) {
    const R = M(T);
    return R ? R.status === "available" ? `${R.currentVersion || "?"} → ${R.latestVersion || "?"}` : R.status === "queued" ? "queued" : R.status === "skipped" ? "skipped" : R.status === "planning" ? "planning" : R.status === "updating" ? "updating" : R.status === "updated" ? "updated" : R.status === "blocked" ? "blocked" : R.status === "failed" ? "failed" : "" : "";
  }
  function b(T) {
    const R = M(T)?.status;
    return R === "planning" || R === "updating" ? "tabler:loader-2" : R === "updated" ? "tabler:check" : R === "queued" ? "tabler:clock" : R === "skipped" ? "tabler:player-skip-forward" : R === "blocked" ? "tabler:lock" : R === "failed" ? "tabler:alert-triangle" : "tabler:arrow-up-circle";
  }
  function I(T) {
    const R = M(T)?.status;
    return R === "planning" || R === "updating";
  }
  async function _() {
    if (!e || k.value) return;
    k.value = !0, n.value = null;
    const T = {};
    let R = 0, X = 0;
    try {
      for (const Q of t.value) {
        if (!a(Q) || !i(Q)) continue;
        const le = rt(Q);
        try {
          const ne = await e.listVersions(Q.component), be = P(ne.items), he = K(be, le) ? "available" : "current";
          he === "available" && R++, T[Q.component] = { component: Q.component, currentVersion: le, latestVersion: be, status: he }, v.value = { ...T };
        } catch (ne) {
          X++, T[Q.component] = {
            component: Q.component,
            currentVersion: le,
            latestVersion: "",
            status: "failed",
            message: We(ne, "version scan failed")
          }, v.value = { ...T };
        }
      }
      s("ok", `Found ${R} update${R === 1 ? "" : "s"}${X ? `, ${X} failed` : ""}`);
    } finally {
      k.value = !1;
    }
  }
  async function fe(T, R) {
    const X = T.component;
    u(X, { status: "planning", message: void 0 });
    try {
      const Q = await e.planInstall({ id: T.dependencyId, component: X, version: R, migration_policy: "up" }), le = an(Q);
      return le ? (u(X, { status: "blocked", message: le }), null) : Q;
    } catch (Q) {
      const le = We(Q, "update plan failed");
      return u(X, { status: "failed", message: le }), null;
    }
  }
  async function N(T, R) {
    const X = v.value[Me]?.latestVersion;
    try {
      const Q = await gr(e, T, X, () => {
        u(Me, { currentVersion: T.active, status: "updating" }), R?.();
      });
      u(Me, { status: "updated", currentVersion: Q, latestVersion: Q });
    } catch (Q) {
      throw v.value[Me]?.status === "updating" && u(Me, { status: "failed", message: We(Q, "Keeper update failed") }), Q;
    }
  }
  async function te(T) {
    if (!e || !T.component || S.value || x) return !1;
    x = !0;
    let R = !1;
    try {
      let X = M(T);
      if (!X) {
        const we = rt(T), Ae = await e.listVersions(T.component), ot = P(Ae.items);
        X = {
          component: T.component,
          currentVersion: we,
          latestVersion: ot,
          status: K(ot, we) ? "available" : "current"
        }, u(T.component, X);
      }
      if (!X.latestVersion || !K(X.latestVersion, rt(T))) return !0;
      const Q = U(X.latestVersion), le = T.component === uo ? await co(e) : null;
      let ne = await fe(T, Q);
      if (!ne) return !1;
      if (le && (await N(le), R = !0, ne = await fe(T, Q), !ne)) {
        const we = M(T)?.message || "KickSide update paused";
        return u(T.component, { message: `Keeper was updated. ${we}` }), !1;
      }
      u(T.component, { status: "updating" });
      const he = (await Rn(e, ne)).dependency, ke = he && rt({
        ...he,
        // A tracking constraint only states the lower bound of the install.
        version: /^[>=<~^*]/.test(he.version || "") ? "" : he.version
      });
      if (ke) {
        const we = t.value.find((Ae) => Ae.component === T.component);
        we && (we.installedVersion = ke);
      } else R || await W();
      const De = t.value.find((we) => we.component === T.component), He = De ? rt(De) : "";
      return u(T.component, {
        status: "updated",
        currentVersion: He,
        latestVersion: ke || X.latestVersion
      }), R || p(), !0;
    } catch (X) {
      const Q = We(X, "update failed");
      return u(T.component, { status: "failed", message: R ? `Keeper was updated. ${Q}` : Q }), !1;
    } finally {
      try {
        R && (p(), await W());
      } finally {
        x = !1;
      }
    }
  }
  async function W() {
    try {
      await h(), await g();
    } catch (T) {
      s("error", `Module status could not be refreshed: ${We(T, "refresh failed")}`);
    }
  }
  async function Y(T, R) {
    const X = Object.fromEntries(T.map((ne) => [ne.component, v.value[ne.component]]));
    for (const ne of T) u(ne.component, { status: "planning" });
    let Q;
    try {
      Q = await e.planBatchInstall({
        dependencies: T.map((ne) => ({
          id: ne.dependencyId,
          component: ne.component,
          version: U(X[ne.component].latestVersion)
        })),
        run_migrations: !0,
        migration_policy: "up"
      });
    } finally {
      v.value = { ...v.value, ...X };
    }
    const le = /* @__PURE__ */ new Map();
    for (const ne of Q.plans) {
      const be = an(ne);
      be && le.set(ne.dependency?.component || "Unknown module", be);
    }
    if (!Q.applicable || le.size) {
      const ne = le.size ? [...le].map(([be, he]) => `${be}: ${he}`).join(". ") : R ? "Update plan cannot be applied." : "Update plan cannot be applied. No modules were changed.";
      return $.value = {
        message: R ? `Keeper was updated. ${ne}` : ne,
        code: "PLAN_NOT_APPLICABLE"
      }, null;
    }
    if (!Q.install_payload?.dependencies?.length)
      throw new Et("INSTALL_PAYLOAD_MISSING", "Update plan returned no install payload");
    return Q;
  }
  async function re() {
    if (S.value || x || E.value.length === 0) return;
    S.value = !0, $.value = null;
    let T = [...E.value], R = !1, X = !1, Q = "plan";
    try {
      const le = T.some((he) => he.component === uo) ? await co(e) : null;
      let ne = await Y(T, !1);
      if (!ne || le && (await N(le, () => {
        Q = "install";
      }), R = !0, T = T.filter((he) => he.component !== Me), Q = "plan", ne = await Y(T, !0), !ne))
        return;
      const be = T.length + (R ? 1 : 0);
      for (const he of T) u(he.component, { status: "updating" });
      Q = "install", await Rn(e, ne), X = !0;
      for (const he of T) u(he.component, { status: "updated" });
      s("ok", `Updated ${be} module${be === 1 ? "" : "s"}`);
    } catch (le) {
      const ne = le instanceof Et ? le : void 0, be = ne?.code === "UNAVAILABLE", he = ne?.details, ke = !be && Q === "plan" && he?.reason === "materialized_declaration_mismatch" && !R && T.some((we) => we.component === Me), De = ke ? "Keeper needs an update before the other modules can update. Update Keeper first, then run Update all." : hr(le, "update failed"), He = R ? `Keeper was updated. ${De}` : De;
      if ($.value = {
        message: be ? "Could not reach the Hub. Check the connection and try again." : ke ? He : `Could not ${Q} updates. ${He}`,
        code: ke ? void 0 : ne?.code,
        detail: be ? He : void 0,
        keeperFirst: ke
      }, Q === "install") {
        for (const we of T)
          M(we)?.status === "updating" && u(we.component, { status: "failed", message: be ? $.value.message : He });
        s("error", be ? $.value.message : He);
      }
    } finally {
      try {
        (R || X) && p(), await W();
      } finally {
        S.value = !1;
      }
    }
  }
  return {
    updateScan: v,
    updateScanLoading: k,
    updateAllRunning: S,
    updateAllError: $,
    availableUpdates: E,
    updateInfoForDep: M,
    updateStatusLabel: j,
    updateStatusIcon: b,
    updateStatusBusy: I,
    scanInstalledUpdates: _,
    updateInstalledDependency: te,
    updateAllAvailable: re
  };
}
function kr({ hub: e, loadCatalog: t }) {
  const n = B(!1), a = B(!1), i = B(!1), s = B(null), p = B(""), h = B(!1), g = B(!1), v = B(null), k = q(() => s.value?.orgs || []), S = q(() => s.value?.username || s.value?.user_id || ""), $ = q(() => !!s.value?.authenticated), x = q(() => !!(s.value?.authenticated && s.value?.expired)), E = q(() => x.value ? "tabler:alert-triangle" : $.value || !i.value ? "tabler:key" : "tabler:key-off"), F = q(() => x.value ? "Hub token expired" : $.value ? "Hub token set" : i.value ? "Set Hub token" : "Hub token"), L = q(() => {
    const j = s.value?.expires_at;
    if (!j) return "";
    const b = new Date(j);
    return isNaN(b.getTime()) ? "" : b.toLocaleDateString();
  });
  function P(j) {
    j?.auth_error || (i.value = !0, s.value = j?.authenticated ? j : null);
  }
  async function K() {
    try {
      const { data: j } = await Nn.get("/api/v1/user/me");
      n.value = !!(j?.success && j?.security?.is_admin);
    } catch (j) {
      Ct("modules:auth", j), n.value = !1;
    } finally {
      a.value = !0;
    }
  }
  async function U() {
    try {
      const j = await e.authStatus();
      P(j);
    } catch (j) {
      Ct("modules:hub-auth", j);
    }
  }
  async function M() {
    const j = p.value.trim();
    if (!j) {
      v.value = "Paste a Hub token first.";
      return;
    }
    v.value = null, g.value = !0;
    try {
      const b = await e.authenticate(j);
      P(b), Ji(b) ? (p.value = "", h.value = !1, await t()) : v.value = "That token is invalid or expired.";
    } catch (b) {
      v.value = We(b, "failed to save Hub token");
    } finally {
      g.value = !1;
    }
  }
  async function u() {
    v.value = null;
    try {
      await e.logout();
    } catch (j) {
      v.value = We(j, "failed to clear Hub token");
      return;
    }
    P(null), await t();
  }
  return {
    isAdmin: n,
    authLoaded: a,
    hubStatus: s,
    hubToken: p,
    showTokenPanel: h,
    hubConnecting: g,
    hubError: v,
    hubOrgs: k,
    hubIdentity: S,
    hubTokenStored: $,
    hubTokenExpired: x,
    hubTokenIcon: E,
    hubTokenButtonLabel: F,
    hubExpiry: L,
    applyHubAuthStatus: P,
    loadAuth: K,
    loadHubAuth: U,
    saveHubToken: M,
    clearHubToken: u
  };
}
const wr = ["kickside", "kickside-plugin"], Ko = "kickside", Cr = "https://portal.wippy.ai/account/tokens", Ir = [
  { label: "Block if any applied", value: "block" },
  { label: "Leave applied migrations", value: "leave" },
  { label: "Revert (down) - may lose data", value: "down" }
];
function Sr() {
  const e = vo(Nn), t = B(!0), n = B(null), a = kr({ hub: e, loadCatalog: tt }), {
    isAdmin: i,
    authLoaded: s,
    hubStatus: p,
    hubToken: h,
    showTokenPanel: g,
    hubConnecting: v,
    hubError: k,
    hubOrgs: S,
    hubIdentity: $,
    hubTokenStored: x,
    hubTokenExpired: E,
    hubTokenIcon: F,
    hubTokenButtonLabel: L,
    hubExpiry: P,
    loadAuth: K,
    loadHubAuth: U,
    saveHubToken: M,
    clearHubToken: u
  } = a, j = B([]), b = B(""), I = B("all"), _ = B(!1), fe = B(null), N = B(!0), te = B([]), W = B(!1), Y = B(null), re = B(""), T = B("downloads"), R = cr({
    hub: e,
    installed: j,
    catalog: te,
    installedDepFor: ft,
    installedCanUpdate: zt,
    installedUpdateDisabledReason: Jt,
    installedCanUninstall: Ft,
    installedIsPrivate: Rt
  }), {
    selected: X,
    selectedModule: Q,
    detailReadme: le,
    detailEntries: ne,
    detailLoading: be,
    detailTab: he,
    detailVersions: ke,
    envVars: De,
    requirements: He,
    detailGroups: we,
    versionMeta: Ae,
    selectedInstalledDep: ot,
    selectedCanUpdate: vt,
    selectedUpdateDisabledReason: Ge,
    selectedCanUninstall: bt,
    selectedIsPrivate: ut,
    openDetail: Ke,
    closeDetail: Le,
    refreshSelectedDetail: Be
  } = R, Pe = mr({
    hub: e,
    selected: X,
    selectedInstalledDep: ot,
    installedIsRoot: et,
    installedUninstallDisabledReason: Xt,
    installedCanUninstall: Ft,
    refreshAll: qt,
    refreshSelectedDetail: Be,
    showToast: ze,
    notifyModulesChanged: ro
  }), {
    uninstallDialogOpen: St,
    uninstallDep: it,
    uninstallPolicy: $t,
    uninstallRunning: gt,
    uninstallPreviewLoading: C,
    uninstallPreview: z,
    uninstallExecution: V,
    uninstallCode: ee,
    uninstallError: ie,
    uninstallRequiredBy: pe,
    uninstallPhase: me,
    uninstallElapsedSec: Ze,
    selectedUninstallBlockedReason: Te,
    uninstallBlockedReason: Ye,
    uninstallActionBlockedReason: _t,
    openUninstallDialog: yt,
    previewUninstall: Xe,
    runUninstall: ge
  } = Pe, xt = yr({
    hub: e,
    installed: j,
    installedError: fe,
    installedCanUpdate: zt,
    installedIsRoot: et,
    showToast: ze,
    notifyModulesChanged: ro,
    refreshAll: qt,
    refreshSelectedDetail: Be
  }), {
    updateScanLoading: kt,
    updateAllRunning: Ie,
    updateAllError: je,
    availableUpdates: Ot,
    updateInfoForDep: Kt,
    updateStatusLabel: Zt,
    updateStatusIcon: at,
    updateStatusBusy: dn,
    scanInstalledUpdates: jt,
    updateInstalledDependency: Dt,
    updateAllAvailable: Je
  } = xt, st = q(() => {
    const D = /* @__PURE__ */ new Set();
    for (const ce of j.value)
      if (ce.installed !== !1)
        for (const xe of Oo(ce)) D.add(xe);
    return D;
  }), At = q(() => Qi(te.value, re.value)), lt = q(() => At.value.filter((D) => !cn(D))), Re = q(() => re.value.trim() || lt.value.length < 7 ? [] : [...lt.value].sort((D, ce) => (ce.total_downloads || 0) - (D.total_downloads || 0)).slice(0, 6)), Lt = q(() => new Set(Re.value.map(Vn))), un = q(() => ea(lt.value.filter((D) => !Lt.value.has(Vn(D))), T.value)), Bt = q(() => j.value.filter((D) => D.installed !== !1).length), ct = q(() => {
    const D = b.value.trim().toLowerCase(), ce = I.value, xe = j.value.filter((Oe) => Oe.installed === !1 || ce === "root" && !et(Oe) || ce === "transitive" && et(Oe) || ce === "local" && Oe.source !== "local" ? !1 : D ? [
      Oe.component,
      Oe.id,
      Oe.name,
      Oe.namespace,
      Oe.version,
      Oe.source,
      Ne(Oe),
      Vt(Oe),
      Uo(Oe),
      rt(Oe)
    ].filter(Boolean).join(" ").toLowerCase().includes(D) : !0);
    return ta(xe, Qe);
  }), Pt = q(() => j.value.filter((D) => D.installed !== !1 && !!Qe(D.component)).length), pt = q(() => ct.value.filter((D) => !!Qe(D.component)).length), Se = q(() => s.value && !i.value), Ve = B(null), _e = q(() => Ve.value !== null);
  function Qe(D) {
    return te.value.find((ce) => Dn(ce, D));
  }
  function Tt(D) {
    return gn({ full_name: D.component });
  }
  function Yt(D) {
    const ce = Qe(D.component);
    return ce ? rn(ce) : "tabler:package";
  }
  function Rt(D) {
    return bn(Qe(D.component)) || bn(D);
  }
  function et(D) {
    return na(D || {});
  }
  function Ne(D) {
    return oa(D);
  }
  function Vt(D) {
    return ia(D);
  }
  function Xt(D) {
    if (et(D)) return "";
    const ce = Vt(D);
    return ce ? `Installed as a dependency; ${ce}` : "Installed as a dependency of another module";
  }
  function zt(D) {
    return !!(D?.component && D.source !== "local");
  }
  function Jt(D) {
    return D.source === "local" ? "Local replacement; update from source" : "No Hub dependency update action available";
  }
  function Ft(D) {
    return !!(D && et(D));
  }
  function cn(D) {
    return Oo(D).some((ce) => st.value.has(ce));
  }
  function ft(D) {
    return j.value.find((ce) => Dn(ce, D));
  }
  function ze(D, ce) {
    const xe = ni?.toast;
    typeof xe == "function" ? xe({ severity: D === "ok" ? "success" : "error", summary: ce }) : (n.value = { kind: D, message: ce }, setTimeout(() => {
      n.value?.message === ce && (n.value = null);
    }, 5e3));
  }
  function Nt() {
    X.value && Wn({
      full_name: X.value.component,
      latest_version: X.value.version,
      description: X.value.description
    });
  }
  function mt() {
    const D = X.value && ft(X.value.component);
    D && zt(D) && G(D);
  }
  function O() {
    const D = X.value && ft(X.value.component);
    D && Ft(D) && yt(D);
  }
  async function y() {
    _.value = !0, fe.value = null;
    try {
      j.value = ur(await e.listDependencies());
    } catch (D) {
      j.value = [], Ct("modules:listDependencies", D), fe.value = We(D, "dependency graph unavailable");
    }
    _.value = !1;
  }
  async function tt() {
    W.value = !0, Y.value = null;
    try {
      te.value = (await e.fetchAllByKeyword(wr, 100, !0)).filter(aa);
    } catch (D) {
      if (Ct("modules:catalog", D), D instanceof Et && (D.code === "UNAUTHORIZED" || D.code === "FORBIDDEN")) return;
      Y.value = {
        message: We(D, `failed to load ${Ko} catalog`),
        code: D instanceof Et ? D.code : void 0
      };
    } finally {
      W.value = !1;
    }
  }
  async function qt() {
    await Promise.all([y(), tt()]);
  }
  function Wn(D) {
    const ce = Mn(D);
    Ve.value = {
      mode: "install",
      component: ce,
      version: D.latest_version ? String(D.latest_version) : "",
      currentId: null,
      catalogItem: Qe(ce) || D,
      installedDep: null
    };
  }
  function G(D) {
    zt(D) && (Ve.value = {
      mode: "update",
      component: D.component,
      // Let the dialog load and select the newest published release. Seeding
      // this with the resolved version re-submits the current package while
      // presenting the operation as an update.
      version: "",
      currentId: D.dependencyId || null,
      catalogItem: Qe(D.component) || null,
      installedDep: D
    });
  }
  function ye() {
    Ve.value = null;
  }
  async function Ce() {
    await qt(), await Be(), ye();
  }
  return jn(() => {
    ti("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
    });
  }), Fi(async () => {
    try {
      if (await K(), !i.value) return;
      await U(), await qt();
    } finally {
      t.value = !1;
    }
  }), {
    LABEL: Ko,
    HUB_PORTAL: Cr,
    UNINSTALL_MIGRATION_OPTIONS: Ir,
    initialLoading: t,
    accessDenied: Se,
    statusBanner: n,
    hubStatus: p,
    hubToken: h,
    showTokenPanel: g,
    hubConnecting: v,
    hubError: k,
    hubOrgs: S,
    hubIdentity: $,
    hubTokenStored: x,
    hubTokenExpired: E,
    hubTokenIcon: F,
    hubTokenButtonLabel: L,
    hubExpiry: P,
    selected: X,
    selectedModule: Q,
    detailReadme: le,
    detailEntries: ne,
    detailLoading: be,
    detailTab: he,
    detailVersions: ke,
    envVars: De,
    requirements: He,
    detailGroups: we,
    versionMeta: Ae,
    selectedCanUpdate: vt,
    selectedUpdateDisabledReason: Ge,
    selectedCanUninstall: bt,
    selectedIsPrivate: ut,
    selectedUninstallBlockedReason: Te,
    entryName: lr,
    entryDesc: rr,
    entryIcon: dr,
    installed: j,
    installedFilter: b,
    installedKindFilter: I,
    installedTotal: Bt,
    updateScanLoading: kt,
    updateAllRunning: Ie,
    updateAllError: je,
    availableUpdates: Ot,
    installedLoading: _,
    installedError: fe,
    installedOpen: N,
    catalog: te,
    catalogLoading: W,
    catalogError: Y,
    catalogInstalledTotal: Pt,
    visibleCatalogInstalled: pt,
    browseFilter: re,
    sortBy: T,
    availableItems: lt,
    featured: Re,
    sortedItems: un,
    visibleInstalled: ct,
    catalogItemFor: Qe,
    installedAccent: Tt,
    installedIcon: Yt,
    installedIsPrivate: Rt,
    installedIsRoot: et,
    installedRole: Ne,
    installedUsedBy: Vt,
    installedCanUpdate: zt,
    installedUpdateDisabledReason: Jt,
    installedCanUninstall: Ft,
    installedMigrationSummary: Uo,
    updateInfoForDep: Kt,
    updateStatusLabel: Zt,
    updateStatusIcon: at,
    updateStatusBusy: dn,
    scanInstalledUpdates: jt,
    updateInstalledDependency: Dt,
    updateAllAvailable: Je,
    installDialogOpen: _e,
    installTarget: Ve,
    closeInstallDialog: ye,
    onInstallChanged: Ce,
    uninstallDialogOpen: St,
    uninstallDep: it,
    uninstallPolicy: $t,
    uninstallRunning: gt,
    uninstallPreviewLoading: C,
    uninstallPreview: z,
    uninstallExecution: V,
    uninstallCode: ee,
    uninstallError: ie,
    uninstallRequiredBy: pe,
    uninstallBlockedReason: Ye,
    uninstallActionBlockedReason: _t,
    uninstallPhase: me,
    uninstallElapsedSec: Ze,
    previewUninstall: Xe,
    executionStepLabel: ei,
    openDetail: Ke,
    closeDetail: Le,
    detailInstall: Nt,
    detailUpdate: mt,
    detailUninstall: O,
    refreshAll: qt,
    saveHubToken: M,
    clearHubToken: u,
    openUpdateDialog: G,
    openUninstallDialog: yt,
    installedUninstallDisabledReason: Xt,
    runUninstall: ge
  };
}
const $r = ["aria-label", "aria-busy"], _r = /* @__PURE__ */ Ht({
  __name: "NativeDialog",
  props: {
    visible: { type: Boolean },
    busy: { type: Boolean },
    label: {},
    headerClass: {},
    contentClass: {},
    footerClass: {}
  },
  emits: ["close"],
  setup(e, { emit: t }) {
    const n = e, a = t, i = B(null);
    async function s() {
      await sn();
      const h = i.value;
      h && (n.visible && !h.open ? h.showModal() : !n.visible && h.open && h.close());
    }
    function p(h) {
      h.preventDefault(), n.busy || a("close");
    }
    return dt(() => n.visible, s), jn(s), mo(() => {
      i.value?.open && i.value.close();
    }), (h, g) => (l(), d("dialog", {
      ref_key: "dialog",
      ref: i,
      class: "kx-native-dialog",
      "aria-label": e.label,
      "aria-modal": "true",
      "aria-busy": e.busy || void 0,
      onCancel: p,
      onClose: g[1] || (g[1] = () => {
        e.visible && !e.busy && a("close");
      })
    }, [
      r("header", {
        class: oe(e.headerClass)
      }, [
        ae(h.$slots, "header"),
        f(o(de), {
          type: "button",
          text: "",
          severity: "secondary",
          "aria-label": "Close dialog",
          disabled: e.busy,
          onClick: g[0] || (g[0] = (v) => a("close"))
        }, {
          default: Z(() => [...g[2] || (g[2] = [
            A("×", -1)
          ])]),
          _: 1
        }, 8, ["disabled"])
      ], 2),
      r("div", {
        class: oe(e.contentClass)
      }, [
        ae(h.$slots, "default")
      ], 2),
      h.$slots.footer ? (l(), d("footer", {
        key: 0,
        class: oe(e.footerClass)
      }, [
        ae(h.$slots, "footer")
      ], 2)) : m("", !0)
    ], 40, $r));
  }
}), xr = ["aria-expanded", "aria-controls", "aria-label", "disabled"], Or = { class: "p-select-label" }, Ar = {
  key: 0,
  class: "kx-ps-val"
}, Lr = { class: "kx-ps-val-label" }, Pr = {
  key: 1,
  class: "kx-ps-ph"
}, Tr = { class: "p-select-dropdown" }, zr = { class: "p-select-overlay kx-ps-panel" }, Er = { class: "p-select-header" }, Mr = ["aria-label", "aria-controls", "aria-activedescendant"], Dr = ["id", "aria-label"], Br = {
  class: "p-select-option-group",
  role: "presentation"
}, Rr = ["id", "aria-selected", "onClick", "onMousemove"], Vr = { class: "kx-ps-opt-body" }, Fr = { class: "kx-ps-opt-title" }, Ur = {
  key: 0,
  class: "kx-ps-opt-sub"
}, Hr = {
  key: 0,
  class: "p-select-empty-message",
  role: "status"
}, Kr = {
  key: 1,
  class: "p-select-empty-message",
  role: "presentation"
}, jr = {
  key: 0,
  class: "p-select-empty-message",
  role: "alert"
}, Nr = ["disabled"], jo = /* @__PURE__ */ Ht({
  __name: "PickerSelect",
  props: {
    items: {},
    modelValue: {},
    placeholder: {},
    ariaLabel: {},
    disabled: { type: Boolean },
    remote: { type: Boolean },
    loading: { type: Boolean },
    more: { type: Boolean },
    error: {}
  },
  emits: ["update:modelValue", "search", "more"],
  setup(e, { emit: t }) {
    const n = e, a = t, i = B(null), s = B(null), p = B(!1), h = B(""), g = B(0), v = qi(), k = q(() => {
      const L = h.value.trim().toLowerCase(), P = /* @__PURE__ */ new Map();
      for (const U of n.items) {
        if (!n.remote && L && ![U.title, U.subtitle, U.id, U.group].some((j) => j?.toLowerCase().includes(L))) continue;
        const M = U.group || "Other", u = P.get(M);
        u ? u.push(U) : P.set(M, [U]);
      }
      let K = 0;
      return [...P.entries()].sort((U, M) => U[0].localeCompare(M[0])).map(([U, M]) => ({ group: U, items: M.map((u) => ({ item: u, index: K++ })) }));
    }), S = q(() => k.value.flatMap((L) => L.items)), $ = q(() => n.items.find((L) => L.id === n.modelValue)), x = q(() => S.value[g.value] ? `${v}-${g.value}` : void 0);
    dt(h, () => {
      g.value = 0;
    }), dt([p, h], ([L, P]) => {
      L && n.remote && a("search", P);
    }), dt(() => n.disabled, (L) => {
      L && (p.value = !1);
    }), dt(p, async (L) => {
      if (!L) {
        i.value?.focus();
        return;
      }
      h.value = "", g.value = Math.max(0, S.value.findIndex(({ item: P }) => P.id === n.modelValue)), await sn(), s.value?.focus();
    });
    function E(L) {
      n.disabled || n.loading || (a("update:modelValue", L.id), p.value = !1);
    }
    async function F(L) {
      if (L.key === "Escape" && p.value) {
        L.preventDefault(), L.stopPropagation(), p.value = !1;
        return;
      }
      if (!["ArrowDown", "ArrowUp", "Home", "End", "Enter"].includes(L.key)) return;
      if (L.preventDefault(), !p.value) {
        p.value = !0;
        return;
      }
      if (L.key === "Enter") {
        const U = S.value[g.value];
        U && E(U.item);
        return;
      }
      const P = S.value.length - 1;
      g.value = L.key === "Home" ? 0 : L.key === "End" ? P : Math.max(0, Math.min(P, g.value + (L.key === "ArrowDown" ? 1 : -1))), await sn(), i.value?.getRootNode()?.querySelector(`[id="${x.value}"]`)?.scrollIntoView({ block: "nearest" });
    }
    return (L, P) => (l(), d(J, null, [
      r("button", {
        ref_key: "anchor",
        ref: i,
        type: "button",
        class: "kx-ps p-select",
        role: "combobox",
        "aria-haspopup": "listbox",
        "aria-expanded": p.value,
        "aria-controls": o(v),
        "aria-label": e.ariaLabel,
        disabled: e.disabled,
        onClick: P[0] || (P[0] = (K) => p.value = !p.value),
        onKeydown: F
      }, [
        r("span", Or, [
          $.value ? (l(), d("span", Ar, [
            f(o(w), {
              icon: $.value.icon || "tabler:point",
              class: "kx-ps-val-ico",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            r("span", Lr, c($.value.title), 1)
          ])) : (l(), d("span", Pr, c(e.placeholder || "Select…"), 1))
        ]),
        r("span", Tr, [
          f(o(w), {
            icon: "tabler:chevron-down",
            "aria-hidden": "true"
          })
        ])
      ], 40, xr),
      f(bi, {
        open: p.value,
        "onUpdate:open": P[3] || (P[3] = (K) => p.value = K),
        anchor: i.value
      }, {
        default: Z(() => [
          r("div", zr, [
            r("div", Er, [
              Fe(r("input", {
                ref_key: "search",
                ref: s,
                "onUpdate:modelValue": P[1] || (P[1] = (K) => h.value = K),
                type: "search",
                class: "p-inputtext p-select-filter",
                "aria-label": `Search ${e.ariaLabel || e.placeholder || "options"}`,
                "aria-controls": o(v),
                "aria-activedescendant": x.value,
                onKeydown: F
              }, null, 40, Mr), [
                [Ln, h.value]
              ])
            ]),
            r("ul", {
              id: o(v),
              class: "p-select-list kx-ps-options",
              role: "listbox",
              "aria-label": e.ariaLabel || e.placeholder || "Options"
            }, [
              (l(!0), d(J, null, ue(k.value, (K) => (l(), d(J, {
                key: K.group
              }, [
                r("li", Br, c(K.group), 1),
                (l(!0), d(J, null, ue(K.items, ({ item: U, index: M }) => (l(), d("li", {
                  id: `${o(v)}-${M}`,
                  key: U.id,
                  class: oe(["p-select-option kx-ps-option", { "p-select-option-selected": U.id === e.modelValue, "p-focus": M === g.value }]),
                  role: "option",
                  "aria-selected": U.id === e.modelValue,
                  onClick: (u) => E(U),
                  onMousemove: (u) => g.value = M
                }, [
                  f(o(w), {
                    icon: U.icon || "tabler:point",
                    class: "kx-ps-opt-ico",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"]),
                  r("span", Vr, [
                    r("span", Fr, c(U.title), 1),
                    U.subtitle ? (l(), d("span", Ur, c(U.subtitle), 1)) : m("", !0)
                  ])
                ], 42, Rr))), 128))
              ], 64))), 128)),
              e.loading ? (l(), d("li", Hr, "Loading…")) : !S.value.length && !e.error ? (l(), d("li", Kr, "No matches")) : m("", !0)
            ], 8, Dr),
            e.error ? (l(), d("div", jr, c(e.error), 1)) : m("", !0),
            e.more ? (l(), d("button", {
              key: 1,
              type: "button",
              class: "p-button p-button-secondary",
              "data-testid": "picker-more",
              disabled: e.loading || e.disabled,
              onClick: P[2] || (P[2] = (K) => a("more"))
            }, "Load more", 8, Nr)) : m("", !0)
          ])
        ]),
        _: 1
      }, 8, ["open", "anchor"])
    ], 64));
  }
});
function zn() {
  return { status: "idle", modules: [], findings: [], scanned: 0, total: 0 };
}
function qr(e) {
  return e.some((t) => t.severity === "critical") ? "critical" : e.length > 0 ? "warnings" : "clean";
}
const No = {
  info: { label: "Info", icon: "tabler:info-circle", tone: "info" },
  warning: { label: "Warning", icon: "tabler:alert-triangle", tone: "warn" },
  critical: { label: "Critical", icon: "tabler:shield-x", tone: "danger" }
};
function Wr(e) {
  return e.severity !== "critical";
}
const Gr = ["clean", "warnings", "critical", "error", "unavailable", "skipped"];
function qo(e) {
  return Gr.includes(e) ? e : "clean";
}
function Zr(e) {
  return e === "critical" ? "critical" : e === "warning" ? "warning" : "info";
}
function Yr(e) {
  const t = e && typeof e == "object" ? e : {}, n = [], a = [];
  let i;
  for (const g of t.modules || []) {
    const v = String(g.module || ""), k = g.version ? String(g.version) : void 0, S = g.outcome_code === "TIMEOUT";
    S && (i ??= g.findings?.[0]?.detail || "The reviewer reached the scan deadline.");
    const $ = (S ? [] : g.findings || []).map((x, E) => ({
      id: `${v}#${E}`,
      module: v,
      version: k,
      severity: Zr(x.severity),
      title: String(x.title || "Issue"),
      detail: x.detail ? String(x.detail) : void 0,
      location: x.location ? String(x.location) : void 0
    }));
    for (const x of $) a.push(x);
    n.push({
      module: v,
      version: k,
      status: qo(g.status),
      outcomeCode: g.outcome_code,
      summary: g.summary ? String(g.summary) : void 0,
      findings: $
    });
  }
  const s = typeof t.total == "number" ? t.total : n.length, p = typeof t.scanned == "number" ? t.scanned : n.length, h = t.overall_status ? qo(t.overall_status) : qr(a);
  return {
    status: i && h !== "critical" ? "timed_out" : h,
    summary: t.overall_summary ? String(t.overall_summary) : void 0,
    timeoutReason: i,
    modules: n,
    findings: a,
    scanned: p,
    total: s
  };
}
const Xr = "existing_short";
function Jr({ props: e, plan: t, plannedRequest: n, activeSection: a, invalidatePlan: i, refreshPlan: s, planCurrent: p }) {
  const h = B([]), g = B({}), v = B({}), k = q(() => {
    const C = /* @__PURE__ */ new Map();
    for (const z of h.value) {
      const V = String(z.module || "");
      C.has(V) || C.set(V, []), C.get(V).push(z);
    }
    return Array.from(C.entries()).map(([z, V]) => ({ module: z, items: V, direct: !V.every((ee) => On(ee, e.component)) })).sort((z, V) => z.direct === V.direct ? z.module.localeCompare(V.module) : z.direct ? -1 : 1);
  }), S = q(() => h.value.filter((C) => !On(C, e.component))), $ = q(() => h.value.filter((C) => !le(C))), x = q(() => h.value.length - S.value.length), E = q(() => h.value.filter((C) => C.missing === !0).map(ve).filter(Boolean)), F = q(() => h.value.filter((C) => !I(C.value)).length), L = q(() => we().length), P = B(!1), K = B(null);
  let U = null;
  const M = B(0), u = B({}), j = q(() => Object.keys(u.value).length);
  let b = 0;
  function I(C) {
    return C == null || typeof C == "string" && !C.trim();
  }
  function _(C) {
    return C == null ? "" : typeof C == "object" ? JSON.stringify(C) : String(C);
  }
  function fe(C) {
    if (C.expected_type) return C.expected_type;
    const z = [C.value, C.default, ...(C.suggestions || []).map((V) => V.value)];
    for (const V of z) {
      if (typeof V == "boolean" || typeof V == "number") return typeof V;
      if (Array.isArray(V)) return "array";
      if (V && typeof V == "object") return "object";
    }
    return "string";
  }
  function N(C, z) {
    if (typeof z != "string") return z;
    const V = z.trim(), ee = fe(C);
    if (ee === "boolean") return /^(true|false)$/.test(V) ? V === "true" : z;
    if (ee === "number" || ee === "integer") return V && Number.isFinite(Number(V)) ? Number(V) : z;
    if (ee === "array" || ee === "object")
      try {
        return JSON.parse(V);
      } catch {
        return z;
      }
    return z;
  }
  function te(C, z) {
    const V = fe(C);
    return V === "array" ? Array.isArray(z) : V === "object" ? z !== null && typeof z == "object" && !Array.isArray(z) : V === "integer" ? typeof z == "number" && Number.isInteger(z) : typeof z === V && (V !== "number" || Number.isFinite(z));
  }
  function W(C) {
    const z = v.value[ve(C)];
    return z !== void 0 && !I(z) && !te(C, N(C, z));
  }
  function Y(C, z) {
    const V = ve(C);
    if (!V || le(C)) return;
    const ee = _(z ?? ""), ie = N(C, z ?? ""), pe = I(ie) || !te(C, ie) ? void 0 : { value: typeof ie == "string" ? ie.trim() : ie, transitive: On(C, e.component) };
    if (v.value[V] === ee && JSON.stringify(g.value[V]) === JSON.stringify(pe)) return;
    v.value = { ...v.value, [V]: ee };
    const me = { ...g.value };
    pe ? me[V] = pe : delete me[V], g.value = me, i();
  }
  function re(C) {
    return W(C);
  }
  function T(C) {
    const z = fe(C);
    return z === "boolean" ? "expects true or false" : `expects ${z === "integer" || z === "object" || z === "array" ? "an" : "a"} ${z}`;
  }
  const R = q(() => h.value.filter(W).map(ve).filter(Boolean));
  function X(C) {
    const z = v.value[ve(C)];
    return z !== void 0 ? z : _(C.value);
  }
  function Q(C) {
    return C.missing === !0;
  }
  function le(C) {
    return On(C, e.component) && C.missing !== !0 && C.value_source !== "provided" && C.value_source !== "provided_bare" && !(ve(C) in g.value) && !(ve(C) in v.value);
  }
  function ne() {
    const C = [], z = [];
    for (const [V, ee] of Object.entries(g.value))
      (ee.transitive ? z : C).push({ name: V, value: ee.value });
    return { parameters: C, requirement_bindings: z };
  }
  function be(C) {
    const z = /* @__PURE__ */ new Set(), V = [];
    for (const ee of C.suggestions || []) {
      const ie = _(ee.value).trim();
      if (!ie || z.has(ie)) continue;
      z.add(ie);
      const pe = String(ee.label || ie).trim(), me = [ee.kind, ee.source, ee.description].filter(Boolean).map(String).join(" | ");
      V.push({ label: pe && pe !== ie ? `${pe} (${ie})` : ie, value: ie, title: me });
    }
    return V;
  }
  function he(C) {
    for (const z of t.value?.recommended_parameters || [])
      if (z.name === C && _(z.value).trim() !== "") return _(z.value);
    return "";
  }
  function ke(C) {
    const z = new Set((C.suggestions || []).filter((V) => V.source === Xr).map((V) => _(V.value).trim()).filter(Boolean));
    return z.size === 1 ? [...z][0] : "";
  }
  function De(C) {
    const z = ve(C);
    if (!z || le(C) || !I(X(C))) return "";
    const V = ke(C);
    if (V) return V;
    const ee = he(z).trim();
    if (ee) return ee;
    const ie = _(C.default).trim();
    if (ie) return ie;
    const pe = be(C).map((Ze) => Ze.value).filter(Boolean);
    if (pe.length === 1) return pe[0];
    const me = He(C);
    return me.length && me[0].score > 0 && (me.length === 1 || me[0].score > me[1].score) ? me[0].value : "";
  }
  function He(C) {
    return String(C.expected_kind || "").trim() !== "security.scope" ? [] : (C.suggestions || []).map((z) => {
      const V = _(z.value).trim(), ee = String(z.label || "").toLowerCase(), ie = String(z.description || "").toLowerCase();
      let pe = 0;
      return V || (pe -= 1e3), (ee.includes("system") || ie.includes("system") || ie.includes("internal")) && (pe -= 50), (ee.includes("admin") || ie.includes("full access") || ie.includes("assign sparingly")) && (pe -= 50), (ie.includes("signed-in") || ie.includes("authenticated")) && (pe += 30), (ee === "user" || ee === "member") && (pe += 20), { value: V, score: pe };
    }).filter((z) => z.value).sort((z, V) => V.score - z.score || z.value.localeCompare(V.value));
  }
  function we() {
    const C = [];
    for (const z of $.value) {
      if (!Q(z)) continue;
      const V = ve(z), ee = De(z);
      V && ee && C.push({ name: V, value: ee });
    }
    return C;
  }
  function Ae(C) {
    return De(C) !== "";
  }
  function ot(C) {
    const z = ve(C), V = De(C);
    if (!z || !V) {
      a.value = "requirements", M.value++;
      return;
    }
    Y(C, V);
  }
  function vt() {
    const C = we();
    if (!C.length) {
      a.value = "requirements", M.value++;
      return;
    }
    for (const z of C) {
      const V = h.value.find((ee) => ve(ee) === z.name);
      V && Y(V, String(z.value));
    }
  }
  function Ge() {
    return $.value.filter((C) => I(X(C)) && (C.missing || C.value_source === "conflict" || C.expected_type || be(C).length)).map((C) => ({ name: C.full_id || ve(C) }));
  }
  const bt = q(() => Ge().length);
  function ut(C, z) {
    return I(z) || !te(C, z) ? !1 : !C.expected_kind || !!C.suggestions?.some((V) => V.value === z);
  }
  function Ke(C) {
    const z = { ...u.value };
    for (const V of C) {
      const ee = z[V];
      ee?.value !== void 0 && (delete z[V], Y(ee, ee.value));
    }
    return z;
  }
  async function Le(C) {
    if (!p.value || P.value) return;
    const z = Ke(C), V = b;
    if (await s(), V !== b || !p.value) return;
    const ee = {};
    for (const ie of $.value) {
      const pe = ve(ie), me = z[pe];
      me && I(X(ie)) && ie.expected_type === me.expected_type && ie.expected_kind === me.expected_kind && ut(ie, me.value) && (ee[pe] = me);
    }
    u.value = ee;
  }
  function Be(C) {
    const z = { ...u.value };
    for (const V of C) delete z[V];
    u.value = z;
  }
  function Pe(C) {
    !p.value || P.value || Ke(C);
  }
  async function St(C) {
    const z = Ge();
    if (!p.value || !z.length || P.value) return;
    $t();
    const V = b, ee = new AbortController();
    U = ee, P.value = !0, K.value = null, u.value = {}, await new Promise((ie) => {
      let pe = !1, me = !1;
      const Ze = (yt) => {
        if (pe) return;
        if (pe = !0, clearTimeout(Te), ee.signal.aborted || V !== b || U !== ee) {
          ie();
          return;
        }
        U = null;
        const Xe = yt && typeof yt == "object" ? yt : {};
        if (Xe.success === !0) {
          const ge = new Set(z.map((Ie) => Ie.name)), xt = {}, kt = new Map((Xe.requirements || []).map((Ie) => [Ie.full_id, Ie]));
          h.value = h.value.map((Ie) => ({
            ...Ie,
            resolution_error: kt.get(Ie.full_id)?.resolution_error
          }));
          for (const Ie of Xe.parameters || []) {
            const je = h.value.find((Ot) => (Ot.full_id || ve(Ot)) === Ie.name || ve(Ot) === Ie.name);
            if (!je || !ge.has(je.full_id || ve(je)) || !ut(je, Ie.value) || typeof Ie.reason != "string" || !Ie.reason.trim()) {
              K.value = { tone: "warning", code: "INVALID_CHOICE", message: "AI returns an invalid planned value or omits its reason. Choose a value manually." };
              continue;
            }
            xt[ve(je)] = { ...je, value: Ie.value, choice_reason: Ie.reason };
          }
          u.value = xt, Object.keys(xt).length ? K.value = { tone: "success", message: "Review AI suggestions before applying." } : K.value || (K.value = { tone: "warning", message: "No valid AI suggestion is available. Choose a value manually." });
        } else
          K.value = {
            tone: "warning",
            code: Xe.code,
            kind: Xe.kind,
            details: Xe.details,
            message: Xe.error || "AI could not resolve these settings. Choose a value manually."
          };
        P.value = !1, ie();
      }, Te = setTimeout(() => {
        Ze({ success: !1, code: "TIMEOUT", error: "AI requirement resolution timed out." }), ee.abort();
      }, 2e4);
      ee.signal.addEventListener("abort", () => {
        pe || (pe = !0, clearTimeout(Te), ie());
      }, { once: !0 });
      const Ye = n.value, _t = {
        component: Ye?.component || e.component,
        ...Ye?.version ? { version: Ye.version } : {},
        ...Ye?.id ? { current_id: Ye.id } : {},
        parameters: Ye?.parameters || [],
        requirement_bindings: Ye?.requirement_bindings || [],
        requirements: z,
        signal: ee.signal,
        accept: () => {
          pe || (me = !0);
        },
        respond: Ze
      };
      C?.dispatchEvent(new CustomEvent("instrumentRequirementResolution", { detail: _t, bubbles: !0, composed: !0 })), me || Ze({ success: !1, code: "MODEL_UNAVAILABLE", error: "Configure an AI model to suggest settings, or choose values manually." });
    });
  }
  function it(C) {
    t.value = C, h.value = (C.requirements || []).filter((V) => V.name !== "required_setup" && V.short_name !== "required_setup");
    const z = new Set(h.value.map(ve));
    g.value = Object.fromEntries(Object.entries(g.value).filter(([V]) => z.has(V))), v.value = Object.fromEntries(Object.entries(v.value).filter(([V]) => {
      const ee = h.value.find((ie) => ve(ie) === V);
      return ee !== void 0 && W(ee);
    }));
  }
  function $t() {
    U?.abort(), U = null, P.value = !1, b++, u.value = {}, K.value = null;
  }
  function gt() {
    $t(), h.value = [], g.value = {}, v.value = {}, P.value = !1, K.value = null;
  }
  return {
    pendingSuggestions: u,
    pendingCount: j,
    acceptSuggestions: Le,
    rejectSuggestions: Be,
    editSuggestions: Pe,
    displayValue: _,
    requirements: h,
    requirementGroups: k,
    rootRequirements: S,
    editableRequirements: $,
    transitiveRequirementCount: x,
    missingRequirements: E,
    boundRequirementCount: F,
    autoFitCount: L,
    aiResolving: P,
    aiResolutionNotice: K,
    typeInvalidRequirements: R,
    highlightTick: M,
    aiResolvableCount: bt,
    setParameter: Y,
    requirementTypeInvalid: re,
    requirementTypeHint: T,
    requirementValue: X,
    requirementMissing: Q,
    requirementReadOnly: le,
    requirementOptions: be,
    intent: ne,
    applyPlan: it,
    recommendedValueFor: he,
    autoFitValue: De,
    canAutoFitRequirement: Ae,
    autoFitRequirement: ot,
    autoFitRequirements: vt,
    resolveRequirementsWithAI: St,
    abortAI: $t,
    resetRequirements: gt
  };
}
function Gn(e) {
  return e.map((t) => [t.module, t.version || ""].join("\0")).sort().join("");
}
function Qr({ props: e, hub: t, plan: n, planCurrent: a }) {
  const i = B(zn()), s = B(/* @__PURE__ */ new Set()), p = B(!1);
  let h = 0, g = null;
  const v = q(() => i.value.findings.filter(Wr)), k = q(() => v.value.filter((P) => !s.value.has(P.id)));
  function S(P) {
    const K = new Set(s.value);
    K.add(P.id), s.value = K;
  }
  function $() {
    const P = new Set(s.value);
    for (const K of v.value) P.add(K.id);
    s.value = P;
  }
  function x(P) {
    const K = P ? Gn(P) : null;
    K !== g && (h++, g = K, i.value = { ...zn(), total: P?.length || 0 }, s.value = /* @__PURE__ */ new Set(), p.value = !1);
  }
  async function E() {
    const P = n.value?.install_payload;
    if (!t || !e.component || !a.value || !P) return;
    const K = n.value?.graph || [], U = Gn(K), M = ++h;
    s.value = /* @__PURE__ */ new Set(), p.value = !1, i.value = { status: "scanning", modules: [], findings: [], scanned: 0, total: K.length };
    try {
      const u = await t.scan({ component: P.component, version: P.version });
      if (M !== h) return;
      const j = Yr(u);
      if (Gn(j.modules) !== U)
        throw new Error("Security scan resolved different module versions. Refresh the install plan and scan again.");
      i.value = j;
    } catch (u) {
      if (M === h) {
        let j = "error", b = We(u, "The reviewer did not return a result.");
        u instanceof Et && (u.code === "TIMEOUT" || u.status === 504 ? (j = "timed_out", u.code !== "TIMEOUT" && (b = "The reviewer did not respond before the deadline.")) : (u.code === "UNAVAILABLE" || u.code === "UNKNOWN" || u.code === "NETWORK" || u.status === 404 || u.status === 503) && (j = "unavailable")), i.value = { ...zn(), status: j, total: K.length, error: b };
      }
    }
  }
  function F() {
    const P = n.value?.graph || [];
    h++, i.value = {
      status: "skipped",
      modules: [],
      findings: [],
      scanned: 0,
      total: P.length,
      summary: "Security scan skipped by operator."
    }, s.value = /* @__PURE__ */ new Set(), p.value = !1;
  }
  function L() {
    h++;
  }
  return { scan: i, acknowledged: s, criticalConfirmed: p, softFindings: v, unacknowledgedSoft: k, acknowledge: S, acknowledgeAllSoft: $, resetScanForPlan: x, runScanNow: E, skipScan: F, cancelScan: L };
}
const ed = {
  "hub.install.started": "Publishing changeset",
  "hub.install.finished": "Finalizing",
  "hub.migrations.started": "Running migrations",
  "hub.migrations.finished": "Migrations applied",
  "hub.uninstall.started": "Removing entries"
}, Zn = [
  { label: "Run migrations (up)", value: "up" },
  { label: "Skip migrations (none)", value: "none" }
];
function td(e) {
  if (!e || typeof e != "object") return "";
  const t = [e, e.data, e.payload, e.detail];
  for (const n of t)
    if (n && typeof n == "object" && typeof n.event == "string")
      return String(n.event);
  return "";
}
function nd(e, t) {
  const n = vo(Nn), a = B("overview"), i = B(""), s = B("pin"), p = B([]), h = B(!1), g = q(() => [
    { label: "latest", value: "" },
    ...p.value.map((G) => String(G.version || "")).filter(Boolean).map((G) => ({ label: G, value: G }))
  ]), v = q(() => p.value.find((G) => G.version === i.value) || p.value[0]);
  function k() {
    const G = i.value.trim().replace(/^>=?/, "");
    if (G)
      return s.value === "track" ? `>=${G}` : G;
  }
  const S = q(() => e.installedDep ? rt(e.installedDep) : ""), $ = B(""), x = B(!1), E = B(null), F = B(null), L = B(!1), P = B(!1), K = B(null), U = B(null), M = B(null), u = q(() => (E.value?.graph || []).filter((G) => G.direct || G.module === e.component)), j = q(() => (E.value?.graph || []).filter((G) => !G.direct && G.module !== e.component)), b = q(() => sa(E.value?.graph || [])), I = q(() => {
    const G = [], ye = (Ce, D) => {
      for (const ce of Ce)
        G.push({ ...ce, level: D }), ye(ce.children, D + 1);
    };
    return ye(b.value, 0), G;
  }), _ = q(() => E.value?.module_count || E.value?.graph?.length || 0), fe = q(() => (E.value?.graph || []).reduce((G, ye) => G + (ye.size_bytes || 0), 0));
  function N(G) {
    return da(G, { currentVersion: S.value, targetModule: e.component });
  }
  const te = Jr({ props: e, plan: E, plannedRequest: F, activeSection: a, invalidatePlan: Nt, refreshPlan: ft, planCurrent: P }), {
    pendingSuggestions: W,
    pendingCount: Y,
    acceptSuggestions: re,
    rejectSuggestions: T,
    editSuggestions: R,
    displayValue: X,
    requirements: Q,
    requirementGroups: le,
    rootRequirements: ne,
    transitiveRequirementCount: be,
    editableRequirements: he,
    missingRequirements: ke,
    boundRequirementCount: De,
    autoFitCount: He,
    aiResolvableCount: we,
    aiResolving: Ae,
    aiResolutionNotice: ot,
    resolveRequirementsWithAI: vt,
    highlightTick: Ge,
    setParameter: bt,
    requirementValue: ut,
    requirementMissing: Ke,
    requirementReadOnly: Le,
    requirementOptions: Be,
    typeInvalidRequirements: Pe,
    requirementTypeInvalid: St,
    requirementTypeHint: it,
    canAutoFitRequirement: $t,
    autoFitRequirement: gt,
    autoFitRequirements: C,
    intent: z,
    applyPlan: V,
    resetRequirements: ee,
    abortAI: ie
  } = te, pe = B("up"), me = B([]), Ze = q(() => me.value.length > 0), Te = q({
    get: () => Ze.value ? "up" : pe.value,
    set: (G) => {
      pe.value = G;
    }
  }), Ye = q(() => Ze.value ? [Zn[0]] : Zn), _t = q(() => E.value?.migrations || []), yt = q(() => E.value?.dependency?.id || E.value?.install_payload?.id || ""), Xe = Qr({ props: e, hub: n, plan: E, planCurrent: P }), {
    scan: ge,
    acknowledged: xt,
    criticalConfirmed: kt,
    softFindings: Ie,
    unacknowledgedSoft: je,
    acknowledge: Ot,
    acknowledgeAllSoft: Kt,
    resetScanForPlan: Zt,
    runScanNow: at,
    skipScan: dn,
    cancelScan: jt
  } = Xe, Dt = q(() => {
    const G = L.value || Ae.value ? { tone: "loading" } : Y.value ? { tone: "warn", badge: String(Y.value) } : ke.value.length || Pe.value.length ? { tone: "danger", badge: String(ke.value.length + Pe.value.length) } : Q.value.length ? { tone: "ok" } : { tone: "none" }, ye = {
      scanning: "loading",
      clean: "ok",
      warnings: "warn",
      critical: "danger",
      error: "danger",
      timed_out: "warn",
      unavailable: "none",
      idle: "none",
      skipped: "none"
    }[ge.value.status] || "none";
    return {
      overview: { tone: "none" },
      modules: L.value ? { tone: "loading" } : E.value ? { tone: "none", badge: String(_.value) } : { tone: "none" },
      requirements: G,
      scan: { tone: ye, badge: ge.value.findings.length ? String(ge.value.findings.length) : void 0 },
      review: _t.value.length ? { tone: "none", badge: String(_t.value.length) } : { tone: "none" }
    };
  }), Je = B(!1), st = B(!1), At = B(null), lt = B(null), Re = B(null), Lt = B(null), un = q(() => Yn(At.value || Lt.value)), Bt = B(""), ct = B(0);
  let Pt = null, pt = null, Se = 0, Ve = 0, _e = 0;
  function Qe() {
    Bt.value = "", ct.value = 0;
    const G = Date.now();
    Pt = setInterval(() => {
      ct.value = Math.floor((Date.now() - G) / 1e3);
    }, 250);
    try {
      const ye = ca("keeper.hub", (Ce) => {
        const D = ed[td(Ce)];
        D && (Bt.value = D);
      });
      pt = typeof ye == "function" ? ye : null;
    } catch {
      pt = null;
    }
  }
  function Tt() {
    if (Pt && (clearInterval(Pt), Pt = null), pt) {
      try {
        pt();
      } catch {
      }
      pt = null;
    }
  }
  function Yt() {
    const { parameters: G, requirement_bindings: ye } = z(), D = [...(e.mode === "update" ? Bn(e.installedDep?.parameters) : []).filter((ce) => !G.some((xe) => xe.name === ce.name || !ce.name.includes(":") && xe.name.split(":").pop() === ce.name)), ...G];
    return {
      component: e.component,
      version: k(),
      id: e.mode === "update" && e.currentId ? e.currentId : void 0,
      migration_policy: Te.value,
      parameters: D.length ? D : void 0,
      requirement_bindings: ye.length ? ye : void 0
    };
  }
  function Rt(G, ye) {
    const Ce = ni?.toast;
    typeof Ce == "function" && Ce({ severity: G === "ok" ? "success" : "error", summary: ye });
  }
  async function et(G) {
    const ye = E.value;
    if (!n || !e.component || !ye || !P.value || an(ye) || Y.value || Ae.value) return;
    const Ce = ++_e, D = () => Ce === _e && e.open;
    G ? st.value = !0 : Je.value = !0, At.value = null, Re.value = null, lt.value = null, Lt.value = null, G || Qe();
    let ce = !1;
    try {
      if (!G && e.mode === "update" && e.component === uo) {
        if (await co(n)) throw new Error(wi);
        if (!D()) return;
      }
      const xe = await Rn(n, ye, G);
      if (!D() || (G || await ua(n, me.value, {
        isCurrent: D,
        onPhase: (Oe) => {
          Bt.value = Oe;
        }
      }), !D())) return;
      if (At.value = xe, !G) {
        const Oe = e.mode === "update" ? "updated" : "installed";
        Rt("ok", `Module ${Oe}: ${xe.dependency?.id || e.component}`), ro(), ce = !0;
      }
    } catch (xe) {
      if (!D()) return;
      Ct("install:run", xe), xe instanceof Et && (Re.value = xe.code, Lt.value = xe.details), lt.value = We(xe, G ? "preview failed" : "install failed"), Rt("error", lt.value);
    } finally {
      Ce === _e && (G ? st.value = !1 : (Je.value = !1, Tt()));
    }
    ce && t("changed");
  }
  const Ne = q(() => !E.value || K.value ? "modules" : Y.value || Ae.value || ke.value.length || Pe.value.length || !P.value || an(E.value) ? "requirements" : ge.value.status === "idle" || ge.value.status === "scanning" || ge.value.status === "critical" && !kt.value || je.value.length ? "scan" : null), Vt = q(() => Je.value || st.value || L.value || !E.value || !!K.value || !P.value || Y.value > 0 || Ae.value || ge.value.status === "scanning" || a.value === "scan" && ge.value.status === "idle"), Xt = q(() => {
    if (Y.value) return `Review ${Y.value} AI suggestion${Y.value === 1 ? "" : "s"}`;
    if (Ae.value) return "Resolving settings…";
    if (!P.value) return "Validating settings…";
    const G = ke.value.length;
    return G ? `${G} required setting${G === 1 ? "" : "s"} missing` : "Review requirement errors";
  }), zt = q(() => Je.value || st.value || L.value || !E.value || !!K.value || !P.value || Y.value > 0 || Ae.value), Jt = q(() => Je.value ? e.mode === "update" ? "Updating…" : "Installing…" : ge.value.status === "scanning" ? "Waiting for security scan…" : Ne.value === "scan" && ge.value.status === "idle" ? a.value === "scan" ? "Choose scan option" : "Review scan choice" : ge.value.status === "timed_out" && (!Ne.value || Ne.value === "scan") ? Ne.value === "scan" && a.value !== "scan" ? "Review scan findings" : "Install anyway" : Ne.value === "scan" && a.value === "scan" && (ge.value.status === "warnings" || ge.value.status === "critical") ? "Install anyway" : e.mode === "update" ? "Update" : "Install");
  function Ft() {
    if (Vt.value) return;
    const G = Ne.value;
    if (G === "requirements") {
      a.value = "requirements", Ge.value++;
      return;
    }
    if (G === "scan") {
      if (a.value !== "scan") {
        a.value = "scan";
        return;
      }
      if (ge.value.status === "idle" || ge.value.status === "scanning" || ge.value.status === "critical" && !kt.value || (Kt(), Ne.value)) return;
    }
    if (G === "modules") {
      a.value = "modules";
      return;
    }
    et(!1);
  }
  function cn() {
    if (!E.value || !P.value || an(E.value) || Y.value || Ae.value || Pe.value.length) {
      a.value = "requirements", Ge.value++;
      return;
    }
    a.value = "review", et(!0);
  }
  async function ft() {
    if (!n || !e.component) return;
    ze && (clearTimeout(ze), ze = null);
    const G = ++Se;
    P.value = !1, L.value = !0, K.value = null, U.value = null, M.value = null;
    const ye = Yt();
    try {
      const Ce = await n.planInstall(ye);
      if (G !== Se || !e.open) return;
      const D = ra(Ce.requirements || []);
      if (me.value = D, G !== Se) return;
      F.value = ye, V(Ce), P.value = Pe.value.length === 0, Zt(Ce.graph || []);
    } catch (Ce) {
      if (G !== Se || !e.open) return;
      Ct("install:plan", Ce), E.value = null, F.value = null, ge.value = zn(), K.value = We(Ce, "failed to plan install"), Ce instanceof Et && (U.value = Ce.code, M.value = Ce.details);
    } finally {
      G === Se && (L.value = !1);
    }
  }
  let ze = null;
  function Nt() {
    Se++, P.value = !1, ie(), mt();
  }
  function mt() {
    ze && clearTimeout(ze), ze = setTimeout(() => {
      ft();
    }, 350);
  }
  async function O() {
    if (p.value = [], !(!n || !e.component)) {
      h.value = !0;
      try {
        const G = await n.listVersions(e.component);
        p.value = G.items || [];
      } catch (G) {
        Ct("install:versions", G);
      } finally {
        h.value = !1;
      }
    }
  }
  async function y() {
    if ($.value = "", !(!n || !e.component)) {
      x.value = !0;
      try {
        const G = await n.getReadme(e.component);
        $.value = G.content || "";
      } catch {
      } finally {
        x.value = !1;
      }
    }
  }
  function tt() {
    Se++, a.value = "overview", E.value = null, F.value = null, P.value = !1, L.value = !1, me.value = [], Je.value = !1, st.value = !1, K.value = null, U.value = null, M.value = null, Te.value = "up", At.value = null, lt.value = null, Re.value = null, Lt.value = null, ee(), Zt(), $.value = "", p.value = [];
  }
  async function qt() {
    const G = ++Ve;
    tt(), i.value = e.mode === "update" ? "" : e.version || "", s.value = "track", await Promise.all([O(), y()]), !(!e.open || G !== Ve) && (e.mode === "update" && !i.value && p.value.length && (i.value = String(p.value[0].version || "")), await ft());
  }
  dt(() => e.open, (G) => {
    if (G) {
      qt();
      return;
    }
    ie(), Tt(), _e++, Je.value = !1, st.value = !1, Ve++, Se++, jt(), ze && (clearTimeout(ze), ze = null);
  }, { immediate: !0 }), dt([i, s], () => {
    e.open && n && Nt();
  }, { flush: "sync" }), dt(Te, () => {
    e.open && n && (E.value || L.value) && Nt();
  }, { flush: "sync" }), ho(() => {
    _e++, ie(), Tt(), Ve++, Se++, jt(), ze && clearTimeout(ze);
  });
  function Wn() {
    ie(), _e++, Je.value = !1, st.value = !1, Tt(), t("close");
  }
  return {
    // nav
    activeSection: a,
    sectionStatus: Dt,
    blockingSection: Ne,
    // version
    version: i,
    versionMode: s,
    versionOptions: g,
    versionsLoading: h,
    versionMeta: v,
    currentVersion: S,
    // overview
    readme: $,
    readmeLoading: x,
    // plan
    plan: E,
    planCurrent: P,
    planLoading: L,
    planError: K,
    planCode: U,
    planErrorDetails: M,
    directModules: u,
    transitiveModules: j,
    planTree: b,
    planRows: I,
    moduleCount: _,
    totalSize: fe,
    badgesForNode: N,
    // requirements
    requirements: Q,
    requirementGroups: le,
    rootRequirements: ne,
    editableRequirements: he,
    transitiveRequirementCount: be,
    missingRequirements: ke,
    boundRequirementCount: De,
    autoFitCount: He,
    aiResolvableCount: we,
    aiResolving: Ae,
    aiResolutionNotice: ot,
    resolveRequirementsWithAI: vt,
    pendingSuggestions: W,
    pendingCount: Y,
    acceptSuggestions: re,
    rejectSuggestions: T,
    editSuggestions: R,
    displayValue: X,
    highlightTick: Ge,
    setParameter: bt,
    requirementValue: ut,
    requirementMissing: Ke,
    requirementReadOnly: Le,
    requirementOptions: Be,
    requirementConfiguredBy: la,
    typeInvalidRequirements: Pe,
    requirementTypeInvalid: St,
    requirementTypeHint: it,
    canAutoFitRequirement: $t,
    autoFitRequirement: gt,
    autoFitRequirements: C,
    // review / options
    requiredSetup: Ze,
    migrationPolicy: Te,
    migrationOptions: Ye,
    migrations: _t,
    destinationId: yt,
    INSTALL_MIGRATION_OPTIONS: Zn,
    // scan
    scan: ge,
    acknowledged: xt,
    criticalConfirmed: kt,
    softFindings: Ie,
    unacknowledgedSoft: je,
    acknowledge: Ot,
    acknowledgeAllSoft: Kt,
    runScanNow: at,
    skipScan: dn,
    // execution
    running: Je,
    dryRunning: st,
    result: At,
    resultError: lt,
    resultCode: Re,
    resultErrorDetails: Lt,
    resultExecution: un,
    executionStepLabel: ei,
    progressPhase: Bt,
    elapsedSec: ct,
    requirementStatusMessage: Xt,
    primaryDisabled: Vt,
    previewDisabled: zt,
    primaryLabel: Jt,
    primaryAction: Ft,
    preview: cn,
    refreshPlan: ft,
    close: Wn
  };
}
const od = { class: "km-2p-head-icon" }, id = { class: "km-2p-head-text" }, ad = { class: "km-2p-head-title" }, sd = { class: "km-2p-head-sub" }, ld = { class: "km-dim km-mono" }, rd = { class: "km-2p" }, dd = {
  class: "km-2p-nav",
  "aria-label": "Install steps"
}, ud = ["onClick"], cd = { class: "km-2p-navlabel" }, pd = { class: "km-2p-navstatus" }, fd = {
  key: 2,
  class: "km-dot km-dot-danger",
  "aria-hidden": "true"
}, md = {
  key: 3,
  class: "km-dot km-dot-warn",
  "aria-hidden": "true"
}, hd = {
  key: 4,
  class: "km-navbadge"
}, vd = { class: "km-sec" }, bd = { class: "km-ov-hero" }, gd = { class: "km-ov-icon" }, yd = { class: "km-grow km-min0" }, kd = { class: "km-row-wrap" }, wd = { class: "km-ov-name" }, Cd = {
  key: 0,
  class: "badge-app kx-tag-caps"
}, Id = {
  key: 1,
  class: "badge-warn kx-tag-caps"
}, Sd = { class: "km-ov-org km-mono" }, $d = {
  key: 0,
  class: "km-ov-desc"
}, _d = {
  key: 1,
  class: "km-hint"
}, xd = { class: "km-field" }, Od = {
  class: "km-seg",
  role: "group",
  "aria-label": "Version mode"
}, Ad = ["aria-pressed"], Ld = ["aria-pressed"], Pd = { class: "km-hint" }, Td = { class: "km-ov-meta" }, zd = { class: "km-meta-row" }, Ed = {
  key: 0,
  class: "km-meta-row"
}, Md = {
  key: 1,
  class: "km-meta-row"
}, Dd = ["title"], Bd = {
  key: 2,
  class: "km-meta-row"
}, Rd = {
  key: 3,
  class: "km-meta-row"
}, Vd = {
  key: 4,
  class: "km-meta-row"
}, Fd = {
  key: 5,
  class: "km-meta-row"
}, Ud = {
  key: 2,
  class: "km-loading"
}, Hd = {
  key: 3,
  class: "km-ov-readme"
}, Kd = { class: "km-sec" }, jd = {
  key: 1,
  class: "km-msg km-msg-err"
}, Nd = {
  key: 0,
  class: "km-code"
}, qd = { class: "km-sec-title" }, Wd = {
  key: 0,
  class: "km-dim"
}, Gd = {
  key: 1,
  class: "km-tree-spacer",
  "aria-hidden": "true"
}, Zd = { class: "km-mrow-badge kx-tag-caps" }, Yd = { class: "km-mrow-name km-mono" }, Xd = {
  key: 2,
  class: "km-mrow-ver km-mono"
}, Jd = {
  key: 3,
  class: "km-dim km-mono"
}, Qd = {
  key: 4,
  class: "km-dim"
}, eu = { class: "km-sec" }, tu = {
  key: 1,
  class: "km-empty-inline"
}, nu = { class: "km-sec-title" }, ou = { class: "km-dim" }, iu = { class: "km-req-toolbar" }, au = {
  key: 0,
  class: "km-code"
}, su = {
  key: 1,
  class: "km-code"
}, lu = {
  key: 2,
  class: "km-mono"
}, ru = {
  key: 1,
  class: "km-req-toolbar",
  role: "status"
}, du = { class: "km-grow" }, uu = { class: "km-req-group-head" }, cu = { class: "km-mono" }, pu = {
  key: 0,
  class: "km-dim"
}, fu = { class: "km-req-meta" }, mu = { class: "km-mono km-req-name" }, hu = {
  key: 0,
  class: "km-req-flag"
}, vu = {
  key: 1,
  class: "km-chip km-mono"
}, bu = ["aria-label", "disabled", "value", "list", "placeholder", "onInput"], gu = ["id"], yu = ["value", "title"], ku = {
  key: 1,
  class: "km-readonly-field km-mono"
}, wu = { class: "km-req-foot" }, Cu = {
  key: 0,
  class: "km-req-src"
}, Iu = {
  key: 1,
  class: "km-req-invalid"
}, Su = {
  key: 2,
  class: "km-req-invalid"
}, $u = {
  key: 3,
  class: "km-req-info"
}, _u = {
  key: 4,
  class: "km-req-info"
}, xu = ["aria-label"], Ou = { class: "km-mono" }, Au = { class: "km-row-gap" }, Lu = {
  key: 3,
  class: "km-msg km-msg-err",
  role: "alert"
}, Pu = { class: "km-code" }, Tu = { key: 0 }, zu = {
  key: 4,
  class: "km-req-desc"
}, Eu = { class: "km-sec" }, Mu = { class: "km-sec-title" }, Du = {
  key: 0,
  class: "km-scan-run"
}, Bu = {
  key: 1,
  class: "km-msg km-msg-info"
}, Ru = {
  key: 2,
  class: "km-scan-run",
  role: "status"
}, Vu = { class: "km-grow" }, Fu = {
  key: 3,
  class: "km-empty-inline"
}, Uu = {
  key: 4,
  class: "km-msg km-msg-err",
  role: "status"
}, Hu = {
  key: 5,
  class: "km-msg km-msg-info",
  role: "status"
}, Ku = {
  key: 0,
  class: "km-msg km-msg-info",
  role: "status"
}, ju = {
  key: 1,
  class: "km-scan-overall"
}, Nu = {
  key: 2,
  class: "km-msg km-msg-err"
}, qu = { class: "km-scan-mod-head" }, Wu = { class: "km-mono km-scan-mod-name" }, Gu = { class: "km-chip" }, Zu = {
  key: 0,
  class: "km-scan-mod-sum"
}, Yu = { class: "km-grow km-min0" }, Xu = { class: "km-finding-head" }, Ju = { class: "km-finding-title" }, Qu = {
  key: 0,
  class: "km-finding-detail"
}, ec = {
  key: 1,
  class: "km-finding-loc km-mono"
}, tc = ["onClick"], nc = {
  key: 1,
  class: "km-dim km-scan-mod-clean"
}, oc = {
  key: 3,
  class: "km-check km-mt"
}, ic = { class: "km-sec" }, ac = { class: "km-sec-title" }, sc = { class: "km-review-grid" }, lc = { class: "km-review-tile" }, rc = { class: "km-review-tile" }, dc = { class: "km-review-tile" }, uc = { class: "km-review-tile" }, cc = { class: "km-field" }, pc = {
  key: 0,
  class: "km-hint"
}, fc = {
  key: 1,
  class: "km-mig-list"
}, mc = { class: "km-mono km-trunc" }, hc = { class: "km-chip" }, vc = { class: "km-hint" }, bc = { class: "km-adv" }, gc = { class: "km-adv-body" }, yc = { class: "km-meta-row" }, kc = { class: "km-mono" }, wc = { class: "km-meta-row" }, Cc = { class: "km-mono" }, Ic = {
  key: 0,
  class: "km-panel km-panel-ok"
}, Sc = { class: "km-panel-title" }, $c = {
  key: 0,
  class: "km-dim"
}, _c = {
  key: 1,
  class: "km-dim"
}, xc = {
  key: 0,
  class: "km-dim"
}, Oc = {
  key: 1,
  class: "km-ledger"
}, Ac = { class: "km-ledger-step" }, Lc = { class: "km-grow" }, Pc = { class: "km-chip" }, Tc = {
  key: 0,
  class: "km-ledger-msg"
}, zc = {
  key: 2,
  class: "km-msg km-msg-err"
}, Ec = {
  key: 0,
  class: "km-code"
}, Mc = {
  key: 0,
  class: "km-running km-2p-progress"
}, Dc = { class: "km-grow km-running-label" }, Bc = { class: "km-dim" }, Rc = {
  key: 0,
  class: "km-foot-note"
}, Vc = /* @__PURE__ */ Ht({
  __name: "InstallDialog",
  props: {
    open: { type: Boolean },
    mode: {},
    component: {},
    version: {},
    currentId: {},
    catalogItem: {},
    installedDep: {}
  },
  emits: ["close", "changed"],
  setup(e, { emit: t }) {
    const n = e, i = nd(n, t), s = [
      { key: "overview", label: "Overview", icon: "tabler:info-circle" },
      { key: "modules", label: "Modules", icon: "tabler:hierarchy-2" },
      { key: "requirements", label: "Requirements", icon: "tabler:adjustments" },
      { key: "scan", label: "Security scan", icon: "tabler:shield-check" },
      { key: "review", label: "Review & install", icon: "tabler:checklist" }
    ], p = q(() => n.catalogItem || { full_name: n.component, component: n.component }), h = q(() => gn(p.value)), g = q(() => n.mode === "update" ? "Update module" : "Install module");
    function v(M) {
      const u = i.requirementOptions(M), j = i.requirementValue(M);
      return j && !u.some((b) => b.value === j) ? [{ label: `${j} (current)`, value: j }, ...u] : u;
    }
    function k(M) {
      return `km-req-options-${ve(M).replace(/[^a-zA-Z0-9_-]/g, "-")}`;
    }
    function S(M) {
      return {
        provided: "you set this",
        provided_bare: "you set this",
        existing: "auto-detected",
        existing_bare: "auto-detected",
        default: "package default",
        registry: "from registry",
        conflict: "multiple candidates — pick one"
      }[String(M.value_source || "")] || "";
    }
    const $ = B(null), x = B(!1);
    let E;
    ho(() => clearTimeout(E)), dt(() => i.highlightTick.value, async (M, u, j) => {
      let b = !0;
      if (j(() => {
        b = !1;
      }), i.activeSection.value !== "requirements" || (await sn(), !b)) return;
      $.value?.querySelector(".km-req.is-missing, .km-req.is-invalid")?.scrollIntoView({ block: "center", behavior: "smooth" }), x.value = !0, clearTimeout(E), E = setTimeout(() => {
        x.value = !1;
      }, 1200);
    });
    function F(M) {
      return No[M.severity].tone;
    }
    function L(M) {
      return M === "critical" || M === "error" ? "km-dot-danger" : M === "warnings" ? "km-dot-warn" : "km-dot-ok";
    }
    function P(M) {
      return `km-plan-badge kx-tag-caps km-plan-badge-${M}`;
    }
    function K(M) {
      return M === "failed" || M === "rollback_failed" ? "km-ledger-bad" : M === "rolled_back" ? "km-ledger-warn" : "km-ledger-ok";
    }
    const U = q(() => i.progressPhase.value || (n.mode === "update" ? "Updating…" : "Installing…"));
    return jn(() => {
      ti("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
      });
    }), (M, u) => {
      const j = $e("wc-render-markdown");
      return l(), se(_r, {
        visible: e.open,
        busy: o(i).running.value || o(i).dryRunning.value,
        label: g.value,
        class: "km-dialog km-dialog-2p",
        "header-class": "km-modal-head km-2p-head",
        "content-class": "km-dialog-content km-dialog-content-2p",
        "footer-class": "km-modal-foot km-2p-foot",
        style: Gt({ "--accent": h.value }),
        onClose: u[21] || (u[21] = (b) => o(i).close())
      }, {
        header: Z(() => [
          r("span", od, [
            f(o(w), {
              icon: o(rn)(p.value),
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ]),
          r("span", id, [
            r("span", ad, c(g.value), 1),
            r("span", sd, [
              A(c(o(ln)(p.value)) + " ", 1),
              r("span", ld, c(n.component), 1)
            ])
          ])
        ]),
        footer: Z(() => [
          o(i).running.value ? (l(), d("div", Mc, [
            f(o(w), {
              icon: "tabler:loader-2",
              class: "km-i spin km-accent",
              "aria-hidden": "true"
            }),
            r("span", Dc, c(U.value), 1),
            r("span", Bc, c(o(i).elapsedSec.value) + "s", 1)
          ])) : (l(), d(J, { key: 1 }, [
            o(i).blockingSection.value === "requirements" ? (l(), d("span", Rc, [
              f(o(w), {
                icon: "tabler:alert-triangle",
                class: "km-i-sm",
                "aria-hidden": "true"
              }),
              A(" " + c(o(i).requirementStatusMessage.value), 1)
            ])) : m("", !0),
            o(i).blockingSection.value === "requirements" ? (l(), se(o(de), {
              key: 1,
              size: "small",
              severity: "secondary",
              outlined: "",
              disabled: o(i).autoFitCount.value === 0,
              onClick: u[16] || (u[16] = (b) => o(i).autoFitRequirements())
            }, {
              default: Z(() => [
                f(o(w), {
                  icon: "tabler:wand",
                  class: "km-i",
                  "aria-hidden": "true"
                }),
                u[79] || (u[79] = A(" Auto-fit ", -1))
              ]),
              _: 1
            }, 8, ["disabled"])) : m("", !0),
            u[83] || (u[83] = r("span", { class: "km-grow" }, null, -1)),
            f(o(de), {
              size: "small",
              severity: "secondary",
              text: "",
              onClick: u[17] || (u[17] = (b) => o(i).close())
            }, {
              default: Z(() => [...u[80] || (u[80] = [
                A("Cancel", -1)
              ])]),
              _: 1
            }),
            o(i).scan.value.status === "scanning" ? (l(), se(o(de), {
              key: 2,
              size: "small",
              severity: "secondary",
              outlined: "",
              onClick: u[18] || (u[18] = (b) => o(i).skipScan())
            }, {
              default: Z(() => [
                f(o(w), {
                  icon: "tabler:player-skip-forward",
                  class: "km-i",
                  "aria-hidden": "true"
                }),
                u[81] || (u[81] = A(" Skip scan ", -1))
              ]),
              _: 1
            })) : m("", !0),
            f(o(de), {
              size: "small",
              severity: "secondary",
              outlined: "",
              disabled: o(i).previewDisabled.value,
              onClick: u[19] || (u[19] = (b) => o(i).preview())
            }, {
              default: Z(() => [
                f(o(w), {
                  icon: o(i).dryRunning.value ? "tabler:loader-2" : "tabler:eye",
                  class: oe(["km-i", o(i).dryRunning.value && "spin"]),
                  "aria-hidden": "true"
                }, null, 8, ["icon", "class"]),
                u[82] || (u[82] = A(" Preview changes ", -1))
              ]),
              _: 1
            }, 8, ["disabled"]),
            f(o(de), {
              size: "small",
              disabled: o(i).primaryDisabled.value,
              onClick: u[20] || (u[20] = (b) => o(i).primaryAction())
            }, {
              default: Z(() => [
                f(o(w), {
                  icon: n.mode === "update" ? "tabler:refresh-dot" : "tabler:download",
                  class: "km-i",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                A(" " + c(o(i).primaryLabel.value), 1)
              ]),
              _: 1
            }, 8, ["disabled"])
          ], 64))
        ]),
        default: Z(() => [
          r("div", rd, [
            r("nav", dd, [
              (l(), d(J, null, ue(s, (b) => r("button", {
                key: b.key,
                class: oe(["km-2p-navitem", { active: o(i).activeSection.value === b.key }]),
                onClick: (I) => o(i).activeSection.value = b.key
              }, [
                f(o(w), {
                  icon: b.icon,
                  class: "km-i",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                r("span", cd, c(b.label), 1),
                r("span", pd, [
                  o(i).sectionStatus.value[b.key].tone === "loading" ? (l(), se(o(w), {
                    key: 0,
                    icon: "tabler:loader-2",
                    class: "km-i-sm spin km-dim",
                    "aria-hidden": "true"
                  })) : o(i).sectionStatus.value[b.key].tone === "ok" ? (l(), se(o(w), {
                    key: 1,
                    icon: "tabler:circle-check-filled",
                    class: "km-i-sm km-sev-ok-fg",
                    "aria-hidden": "true"
                  })) : o(i).sectionStatus.value[b.key].tone === "danger" ? (l(), d("span", fd)) : o(i).sectionStatus.value[b.key].tone === "warn" ? (l(), d("span", md)) : m("", !0),
                  o(i).sectionStatus.value[b.key].badge ? (l(), d("span", hd, c(o(i).sectionStatus.value[b.key].badge), 1)) : m("", !0)
                ])
              ], 10, ud)), 64))
            ]),
            r("div", {
              ref_key: "mainRef",
              ref: $,
              class: "km-2p-main"
            }, [
              Fe(r("section", vd, [
                r("div", bd, [
                  r("span", gd, [
                    f(o(w), {
                      icon: o(rn)(p.value),
                      class: "km-i-lg",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ]),
                  r("div", yd, [
                    r("div", kd, [
                      r("span", wd, c(o(ln)(p.value)), 1),
                      o(hn)(p.value) ? (l(), d("span", Cd, "app")) : m("", !0),
                      p.value.deprecated ? (l(), d("span", Id, "deprecated")) : m("", !0)
                    ]),
                    r("div", Sd, c(n.component), 1)
                  ])
                ]),
                p.value.description ? (l(), d("p", $d, c(p.value.description), 1)) : m("", !0),
                n.mode === "update" && !n.currentId ? (l(), d("p", _d, " Updating this module creates an application root dependency for the selected version. This version also applies to modules that depend on it; the plan shows any conflicts. ")) : m("", !0),
                r("div", xd, [
                  u[23] || (u[23] = r("label", { class: "km-label" }, "Version", -1)),
                  f(jo, {
                    modelValue: o(i).version.value,
                    "onUpdate:modelValue": u[0] || (u[0] = (b) => o(i).version.value = b),
                    items: o(i).versionOptions.value.map((b) => ({ id: b.value, title: b.label })),
                    placeholder: "latest",
                    "aria-label": "Version"
                  }, null, 8, ["modelValue", "items"]),
                  r("div", Od, [
                    r("button", {
                      class: oe(["km-seg-btn", { active: o(i).versionMode.value === "pin" }]),
                      "aria-pressed": o(i).versionMode.value === "pin",
                      onClick: u[1] || (u[1] = (b) => o(i).versionMode.value = "pin")
                    }, [
                      f(o(w), {
                        icon: "tabler:pin",
                        class: "km-i-sm",
                        "aria-hidden": "true"
                      }),
                      A(" Pin " + c(o(i).version.value || "latest"), 1)
                    ], 10, Ad),
                    r("button", {
                      class: oe(["km-seg-btn", { active: o(i).versionMode.value === "track" }]),
                      "aria-pressed": o(i).versionMode.value === "track",
                      onClick: u[2] || (u[2] = (b) => o(i).versionMode.value = "track")
                    }, [
                      f(o(w), {
                        icon: "tabler:arrow-up-circle",
                        class: "km-i-sm",
                        "aria-hidden": "true"
                      }),
                      u[22] || (u[22] = A(" Track updates ", -1))
                    ], 10, Ld)
                  ]),
                  r("p", Pd, c(o(i).versionMode.value === "pin" ? "Locks to this exact version; future updates are manual." : `Tracks ${o(i).version.value ? "≥ " + o(i).version.value : "all"} releases on the next resolve.`), 1)
                ]),
                r("div", Td, [
                  r("div", zd, [
                    f(o(w), {
                      icon: "tabler:download",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    u[24] || (u[24] = r("span", null, "Downloads", -1)),
                    r("b", null, c(o(yn)(p.value.total_downloads)), 1)
                  ]),
                  p.value.favorites_count ? (l(), d("div", Ed, [
                    f(o(w), {
                      icon: "tabler:star",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    u[25] || (u[25] = r("span", null, "Favorites", -1)),
                    r("b", null, c(p.value.favorites_count), 1)
                  ])) : m("", !0),
                  p.value.license ? (l(), d("div", Md, [
                    f(o(w), {
                      icon: "tabler:license",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    u[26] || (u[26] = r("span", null, "License", -1)),
                    r("b", {
                      title: p.value.license
                    }, c(o(Fn)(p.value.license)), 9, Dd)
                  ])) : m("", !0),
                  p.value.type ? (l(), d("div", Bd, [
                    f(o(w), {
                      icon: "tabler:category",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    u[27] || (u[27] = r("span", null, "Type", -1)),
                    r("b", null, c(p.value.type), 1)
                  ])) : m("", !0),
                  o(i).versionMeta.value?.entry_count ? (l(), d("div", Rd, [
                    f(o(w), {
                      icon: "tabler:list-numbers",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    u[28] || (u[28] = r("span", null, "Entries", -1)),
                    r("b", null, c(o(i).versionMeta.value.entry_count), 1)
                  ])) : m("", !0),
                  o(i).versionMeta.value?.size_bytes ? (l(), d("div", Vd, [
                    f(o(w), {
                      icon: "tabler:weight",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    u[29] || (u[29] = r("span", null, "Size", -1)),
                    r("b", null, c(o(vn)(o(i).versionMeta.value.size_bytes)), 1)
                  ])) : m("", !0),
                  p.value.update_time ? (l(), d("div", Fd, [
                    f(o(w), {
                      icon: "tabler:clock",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    u[30] || (u[30] = r("span", null, "Updated", -1)),
                    r("b", null, c(o(Un)(p.value.update_time, { maxUnit: "year" })), 1)
                  ])) : m("", !0)
                ]),
                o(i).readmeLoading.value ? (l(), d("div", Ud, [
                  f(o(w), {
                    icon: "tabler:loader-2",
                    class: "km-i spin",
                    "aria-hidden": "true"
                  }),
                  u[31] || (u[31] = A(" Loading README…", -1))
                ])) : o(i).readme.value ? (l(), d("article", Hd, [
                  f(j, {
                    source: o(i).readme.value
                  }, null, 8, ["source"])
                ])) : m("", !0)
              ], 512), [
                [tn, o(i).activeSection.value === "overview"]
              ]),
              Fe(r("section", Kd, [
                o(i).planLoading.value ? (l(), d(J, { key: 0 }, [
                  u[32] || (u[32] = r("div", {
                    class: "km-skel km-skel-line",
                    style: { width: "40%" }
                  }, null, -1)),
                  (l(), d(J, null, ue(4, (b) => r("div", {
                    class: "km-skel km-skel-card",
                    key: b
                  })), 64))
                ], 64)) : o(i).planError.value ? (l(), d("div", jd, [
                  o(i).planCode.value ? (l(), d("span", Nd, c(o(i).planCode.value), 1)) : m("", !0),
                  A(c(o(i).planError.value), 1)
                ])) : o(i).plan.value ? (l(), d(J, { key: 2 }, [
                  r("div", qd, [
                    f(o(w), {
                      icon: "tabler:hierarchy-2",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    A(" Installs " + c(o(i).moduleCount.value) + " module" + c(o(i).moduleCount.value === 1 ? "" : "s") + " ", 1),
                    o(i).totalSize.value ? (l(), d("span", Wd, "· " + c(o(vn)(o(i).totalSize.value)), 1)) : m("", !0)
                  ]),
                  u[34] || (u[34] = r("p", { class: "km-hint" }, "Includes these dependencies at the versions shown.", -1)),
                  (l(!0), d(J, null, ue(o(i).planRows.value, (b) => (l(), d("div", {
                    key: b.path || b.module,
                    class: oe(["km-mrow", { "km-mrow-direct": b.direct || b.module === n.component, "km-mrow-transitive": !(b.direct || b.module === n.component) }]),
                    style: Gt({ "--tree-level": b.level })
                  }, [
                    b.level > 0 ? (l(), se(o(w), {
                      key: 0,
                      icon: "tabler:corner-down-right",
                      class: "km-i-sm km-dim",
                      "aria-hidden": "true"
                    })) : (l(), d("span", Gd)),
                    r("span", Zd, c(b.direct || b.module === n.component ? "direct" : "transitive"), 1),
                    r("span", Yd, c(b.module), 1),
                    b.version ? (l(), d("span", Xd, c(b.version), 1)) : m("", !0),
                    b.constraint ? (l(), d("span", Jd, c(b.constraint), 1)) : m("", !0),
                    u[33] || (u[33] = r("span", { class: "km-grow" }, null, -1)),
                    (l(!0), d(J, null, ue(o(i).badgesForNode(b), (I) => (l(), d("span", {
                      key: I.label,
                      class: oe(P(I.tone))
                    }, c(I.label), 3))), 128)),
                    b.size_bytes ? (l(), d("span", Qd, c(o(vn)(b.size_bytes)), 1)) : m("", !0)
                  ], 6))), 128))
                ], 64)) : m("", !0)
              ], 512), [
                [tn, o(i).activeSection.value === "modules"]
              ]),
              Fe(r("section", eu, [
                o(i).planLoading.value ? (l(), d(J, { key: 0 }, [
                  u[35] || (u[35] = r("div", {
                    class: "km-skel km-skel-line",
                    style: { width: "30%" }
                  }, null, -1)),
                  (l(), d(J, null, ue(3, (b) => r("div", {
                    class: "km-skel km-skel-field",
                    key: b
                  })), 64))
                ], 64)) : o(i).requirements.value.length ? (l(), d(J, { key: 2 }, [
                  r("div", nu, [
                    f(o(w), {
                      icon: "tabler:adjustments",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    u[37] || (u[37] = A(" Configuration ", -1)),
                    r("span", ou, "(" + c(o(i).boundRequirementCount.value) + "/" + c(o(i).requirements.value.length) + " set)", 1)
                  ]),
                  r("div", iu, [
                    u[39] || (u[39] = r("p", { class: "km-hint km-grow" }, "Connect required resources. Resources already configured by a dependency are shown for review.", -1)),
                    o(i).aiResolvableCount.value ? (l(), se(o(de), {
                      key: 0,
                      size: "small",
                      severity: "secondary",
                      outlined: "",
                      disabled: o(i).aiResolving.value || !o(i).planCurrent.value,
                      onClick: u[3] || (u[3] = (b) => o(i).resolveRequirementsWithAI($.value))
                    }, {
                      default: Z(() => [
                        f(o(w), {
                          icon: o(i).aiResolving.value ? "tabler:loader-2" : "tabler:sparkles",
                          class: oe(["km-i", o(i).aiResolving.value && "spin"]),
                          "aria-hidden": "true"
                        }, null, 8, ["icon", "class"]),
                        A(" " + c(o(i).aiResolving.value ? "Resolving…" : "Resolve with AI"), 1)
                      ]),
                      _: 1
                    }, 8, ["disabled"])) : m("", !0),
                    o(i).missingRequirements.value.length ? (l(), se(o(de), {
                      key: 1,
                      size: "small",
                      severity: "secondary",
                      outlined: "",
                      disabled: o(i).autoFitCount.value === 0,
                      onClick: u[4] || (u[4] = (b) => o(i).autoFitRequirements())
                    }, {
                      default: Z(() => [
                        f(o(w), {
                          icon: "tabler:wand",
                          class: "km-i",
                          "aria-hidden": "true"
                        }),
                        u[38] || (u[38] = A(" Auto-fit ", -1))
                      ]),
                      _: 1
                    }, 8, ["disabled"])) : m("", !0)
                  ]),
                  o(i).aiResolutionNotice.value ? (l(), d("div", {
                    key: 0,
                    class: oe(["km-msg", o(i).aiResolutionNotice.value.tone === "success" ? "km-msg-ok" : "km-msg-warn"]),
                    role: "status"
                  }, [
                    o(i).aiResolutionNotice.value.code ? (l(), d("span", au, c(o(i).aiResolutionNotice.value.code), 1)) : m("", !0),
                    o(i).aiResolutionNotice.value.kind ? (l(), d("span", su, c(o(i).aiResolutionNotice.value.kind), 1)) : m("", !0),
                    A(" " + c(o(i).aiResolutionNotice.value.message) + " ", 1),
                    o(i).aiResolutionNotice.value.details ? (l(), d("pre", lu, c(JSON.stringify(o(i).aiResolutionNotice.value.details, null, 2)), 1)) : m("", !0)
                  ], 2)) : m("", !0),
                  o(i).pendingCount.value ? (l(), d("div", ru, [
                    r("span", du, "Review " + c(o(i).pendingCount.value) + " AI suggestion" + c(o(i).pendingCount.value === 1 ? "" : "s") + " before applying.", 1),
                    f(o(de), {
                      size: "small",
                      disabled: !o(i).planCurrent.value,
                      onClick: u[5] || (u[5] = (b) => o(i).acceptSuggestions(Object.keys(o(i).pendingSuggestions.value)))
                    }, {
                      default: Z(() => [...u[40] || (u[40] = [
                        A("Accept all", -1)
                      ])]),
                      _: 1
                    }, 8, ["disabled"]),
                    f(o(de), {
                      size: "small",
                      severity: "secondary",
                      onClick: u[6] || (u[6] = (b) => o(i).rejectSuggestions(Object.keys(o(i).pendingSuggestions.value)))
                    }, {
                      default: Z(() => [...u[41] || (u[41] = [
                        A("Reject all", -1)
                      ])]),
                      _: 1
                    }),
                    f(o(de), {
                      size: "small",
                      severity: "secondary",
                      disabled: !o(i).planCurrent.value,
                      onClick: u[7] || (u[7] = (b) => o(i).editSuggestions(Object.keys(o(i).pendingSuggestions.value)))
                    }, {
                      default: Z(() => [...u[42] || (u[42] = [
                        A("Edit all", -1)
                      ])]),
                      _: 1
                    }, 8, ["disabled"])
                  ])) : m("", !0),
                  (l(!0), d(J, null, ue(o(i).requirementGroups.value, (b) => (l(), d("div", {
                    key: b.module,
                    class: "km-req-group"
                  }, [
                    r("div", uu, [
                      f(o(w), {
                        icon: b.direct ? "tabler:package" : "tabler:corner-down-right",
                        class: "km-i-sm",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      r("span", cu, c(b.module), 1),
                      b.direct ? m("", !0) : (l(), d("span", pu, "dependency"))
                    ]),
                    (l(!0), d(J, null, ue(b.items, (I) => (l(), d("div", {
                      key: o(ve)(I),
                      class: oe(["km-req", { "is-missing": o(i).requirementMissing(I), "is-invalid": o(i).requirementTypeInvalid(I), "is-flash": x.value && (o(i).requirementMissing(I) || o(i).requirementTypeInvalid(I)) }])
                    }, [
                      r("div", fu, [
                        r("span", mu, c(I.name || o(ve)(I)), 1),
                        I.required || I.missing ? (l(), d("span", hu, "required")) : m("", !0),
                        I.expected_kind ? (l(), d("span", vu, c(I.expected_kind), 1)) : m("", !0),
                        u[44] || (u[44] = r("span", { class: "km-grow" }, null, -1)),
                        o(i).requirementMissing(I) && o(i).canAutoFitRequirement(I) ? (l(), se(o(de), {
                          key: 2,
                          size: "small",
                          severity: "secondary",
                          outlined: "",
                          class: "km-req-fit",
                          onClick: (_) => o(i).autoFitRequirement(I)
                        }, {
                          default: Z(() => [
                            f(o(w), {
                              icon: "tabler:wand",
                              class: "km-i-sm",
                              "aria-hidden": "true"
                            }),
                            u[43] || (u[43] = A(" Auto-fit ", -1))
                          ]),
                          _: 1
                        }, 8, ["onClick"])) : m("", !0)
                      ]),
                      o(i).requirementReadOnly(I) ? (l(), d("div", ku, c(o(i).requirementValue(I) || o(i).displayValue(I.default) || "not set"), 1)) : (l(), d(J, { key: 0 }, [
                        r("input", {
                          class: "km-input km-w-full",
                          "aria-label": I.name || o(ve)(I),
                          disabled: o(i).running.value || o(i).dryRunning.value,
                          value: o(i).requirementValue(I),
                          list: v(I).length ? k(I) : void 0,
                          placeholder: o(i).displayValue(I.default) || (I.expected_kind ? `Enter ${I.expected_kind} id` : "Enter registry id or value"),
                          onInput: (_) => o(i).setParameter(I, _.target.value)
                        }, null, 40, bu),
                        v(I).length ? (l(), d("datalist", {
                          key: 0,
                          id: k(I)
                        }, [
                          (l(!0), d(J, null, ue(v(I), (_) => (l(), d("option", {
                            key: _.value,
                            value: _.value,
                            title: _.title
                          }, c(_.label), 9, yu))), 128))
                        ], 8, gu)) : m("", !0)
                      ], 64)),
                      r("div", wu, [
                        S(I) ? (l(), d("span", Cu, [
                          f(o(w), {
                            icon: "tabler:wand",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          A(" " + c(S(I)), 1)
                        ])) : m("", !0),
                        o(i).requirementTypeInvalid(I) ? (l(), d("span", Iu, [
                          f(o(w), {
                            icon: "tabler:alert-triangle",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          A(" " + c(o(i).requirementTypeHint(I)), 1)
                        ])) : I.invalid ? (l(), d("span", Su, [
                          f(o(w), {
                            icon: "tabler:alert-triangle",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          A(" " + c(I.invalid_reason || "invalid value"), 1)
                        ])) : m("", !0),
                        o(i).requirementMissing(I) && !o(i).canAutoFitRequirement(I) ? (l(), d("span", $u, [
                          f(o(w), {
                            icon: "tabler:hand-click",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          u[45] || (u[45] = A(" choose a value to continue ", -1))
                        ])) : m("", !0),
                        o(i).requirementReadOnly(I) ? (l(), d("span", _u, [
                          f(o(w), {
                            icon: "tabler:lock",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          A(" configured by " + c(o(i).requirementConfiguredBy(I)) + "; install it directly to override ", 1)
                        ])) : m("", !0)
                      ]),
                      o(i).pendingSuggestions.value[o(ve)(I)] ? (l(), d("div", {
                        key: 2,
                        class: "km-ai-proposal",
                        role: "group",
                        "aria-label": `AI suggestion for ${I.name || o(ve)(I)}`
                      }, [
                        r("div", Ou, "Suggested value: " + c(o(i).displayValue(o(i).pendingSuggestions.value[o(ve)(I)].value)), 1),
                        r("p", null, c(o(i).pendingSuggestions.value[o(ve)(I)].choice_reason), 1),
                        r("div", Au, [
                          f(o(de), {
                            size: "small",
                            disabled: !o(i).planCurrent.value,
                            onClick: (_) => o(i).acceptSuggestions([o(ve)(I)])
                          }, {
                            default: Z(() => [...u[46] || (u[46] = [
                              A("Accept", -1)
                            ])]),
                            _: 1
                          }, 8, ["disabled", "onClick"]),
                          f(o(de), {
                            size: "small",
                            severity: "secondary",
                            onClick: (_) => o(i).rejectSuggestions([o(ve)(I)])
                          }, {
                            default: Z(() => [...u[47] || (u[47] = [
                              A("Reject", -1)
                            ])]),
                            _: 1
                          }, 8, ["onClick"]),
                          f(o(de), {
                            size: "small",
                            severity: "secondary",
                            onClick: (_) => o(i).editSuggestions([o(ve)(I)])
                          }, {
                            default: Z(() => [...u[48] || (u[48] = [
                              A("Edit", -1)
                            ])]),
                            _: 1
                          }, 8, ["onClick"])
                        ])
                      ], 8, xu)) : m("", !0),
                      I.resolution_error ? (l(), d("div", Lu, [
                        r("span", Pu, c(I.resolution_error.kind || I.resolution_error.code), 1),
                        A(" " + c(I.resolution_error.message) + " ", 1),
                        I.resolution_error.details ? (l(), d("pre", Tu, c(JSON.stringify(I.resolution_error.details, null, 2)), 1)) : m("", !0)
                      ])) : m("", !0),
                      I.description ? (l(), d("div", zu, c(I.description), 1)) : m("", !0)
                    ], 2))), 128))
                  ]))), 128))
                ], 64)) : (l(), d("div", tu, [
                  f(o(w), {
                    icon: "tabler:circle-check",
                    class: "km-i-lg km-sev-ok-fg",
                    "aria-hidden": "true"
                  }),
                  u[36] || (u[36] = r("p", null, "Nothing to configure — this module needs no additional resources.", -1))
                ]))
              ], 512), [
                [tn, o(i).activeSection.value === "requirements"]
              ]),
              Fe(r("section", Eu, [
                r("div", Mu, [
                  f(o(w), {
                    icon: "tabler:shield-check",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  u[49] || (u[49] = A(" Security scan", -1))
                ]),
                u[64] || (u[64] = r("p", { class: "km-hint" }, "The reviewer checks module code for risks. Review flagged items before proceeding.", -1)),
                o(i).scan.value.status === "idle" ? (l(), d("div", Du, [
                  f(o(w), {
                    icon: "tabler:shield-question",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  u[52] || (u[52] = r("span", { class: "km-grow" }, "Security scan not run. Running the reviewer may spend LLM tokens.", -1)),
                  f(o(de), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    onClick: u[8] || (u[8] = (b) => o(i).skipScan())
                  }, {
                    default: Z(() => [
                      f(o(w), {
                        icon: "tabler:player-skip-forward",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      u[50] || (u[50] = A(" Skip scan ", -1))
                    ]),
                    _: 1
                  }),
                  f(o(de), {
                    size: "small",
                    disabled: !o(i).planCurrent.value,
                    onClick: u[9] || (u[9] = (b) => o(i).runScanNow())
                  }, {
                    default: Z(() => [
                      f(o(w), {
                        icon: "tabler:shield-check",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      u[51] || (u[51] = A(" Run scan ", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : o(i).scan.value.status === "skipped" ? (l(), d("div", Bu, [
                  f(o(w), {
                    icon: "tabler:shield-off",
                    class: "km-i",
                    "aria-hidden": "true"
                  }),
                  u[54] || (u[54] = A(" Security scan skipped. Install can continue without a scan result. ", -1)),
                  f(o(de), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    class: "km-mt",
                    disabled: !o(i).planCurrent.value,
                    onClick: u[10] || (u[10] = (b) => o(i).runScanNow())
                  }, {
                    default: Z(() => [
                      f(o(w), {
                        icon: "tabler:shield-check",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      u[53] || (u[53] = A(" Run scan", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : o(i).scan.value.status === "scanning" ? (l(), d("div", Ru, [
                  f(o(w), {
                    icon: "tabler:loader-2",
                    class: "km-i spin km-accent",
                    "aria-hidden": "true"
                  }),
                  r("span", Vu, "Waiting for the reviewer to check " + c(o(i).scan.value.total) + " module" + c(o(i).scan.value.total === 1 ? "" : "s") + "…", 1)
                ])) : o(i).scan.value.status === "clean" ? (l(), d("div", Fu, [
                  f(o(w), {
                    icon: "tabler:shield-check-filled",
                    class: "km-i-lg km-sev-ok-fg",
                    "aria-hidden": "true"
                  }),
                  r("p", null, "No issues found across " + c(o(i).scan.value.scanned) + " module" + c(o(i).scan.value.scanned === 1 ? "" : "s") + ".", 1)
                ])) : o(i).scan.value.status === "error" ? (l(), d("div", Uu, [
                  u[56] || (u[56] = r("strong", null, "Security scan failed.", -1)),
                  A(" " + c(o(i).scan.value.error) + " ", 1),
                  f(o(de), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    class: "km-mt",
                    disabled: !o(i).planCurrent.value,
                    onClick: u[11] || (u[11] = (b) => o(i).runScanNow())
                  }, {
                    default: Z(() => [
                      f(o(w), {
                        icon: "tabler:refresh",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      u[55] || (u[55] = A(" Retry", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : o(i).scan.value.status === "unavailable" ? (l(), d("div", Hu, [
                  f(o(w), {
                    icon: "tabler:shield-off",
                    class: "km-i",
                    "aria-hidden": "true"
                  }),
                  u[58] || (u[58] = r("strong", null, "Security scan unavailable.", -1)),
                  A(" " + c(o(i).scan.value.error) + " ", 1),
                  f(o(de), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    class: "km-mt",
                    disabled: !o(i).planCurrent.value,
                    onClick: u[12] || (u[12] = (b) => o(i).runScanNow())
                  }, {
                    default: Z(() => [
                      f(o(w), {
                        icon: "tabler:refresh",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      u[57] || (u[57] = A(" Retry", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : (l(), d(J, { key: 6 }, [
                  o(i).scan.value.status === "timed_out" || o(i).scan.value.timeoutReason ? (l(), d("div", Ku, [
                    f(o(w), {
                      icon: "tabler:shield-off",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    u[60] || (u[60] = r("strong", null, "The security review timed out.", -1)),
                    A(" " + c(o(i).scan.value.timeoutReason || o(i).scan.value.error) + " ", 1),
                    f(o(de), {
                      size: "small",
                      severity: "secondary",
                      outlined: "",
                      class: "km-mt",
                      disabled: !o(i).planCurrent.value,
                      onClick: u[13] || (u[13] = (b) => o(i).runScanNow())
                    }, {
                      default: Z(() => [
                        f(o(w), {
                          icon: "tabler:refresh",
                          class: "km-i",
                          "aria-hidden": "true"
                        }),
                        u[59] || (u[59] = A(" Retry", -1))
                      ]),
                      _: 1
                    }, 8, ["disabled"])
                  ])) : o(i).scan.value.summary ? (l(), d("p", ju, c(o(i).scan.value.summary), 1)) : m("", !0),
                  o(i).scan.value.status === "critical" ? (l(), d("div", Nu, [
                    f(o(w), {
                      icon: "tabler:shield-x",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    u[61] || (u[61] = A(" Critical findings must be reviewed and confirmed before install.", -1))
                  ])) : m("", !0),
                  (l(!0), d(J, null, ue(o(i).scan.value.modules.filter((b) => b.outcomeCode !== "TIMEOUT"), (b) => (l(), d("div", {
                    key: b.module,
                    class: "km-scan-mod"
                  }, [
                    r("div", qu, [
                      r("span", {
                        class: oe(["km-dot", L(b.status)]),
                        "aria-hidden": "true"
                      }, null, 2),
                      r("span", Wu, [
                        A(c(b.module), 1),
                        b.version ? (l(), d(J, { key: 0 }, [
                          A("@" + c(b.version), 1)
                        ], 64)) : m("", !0)
                      ]),
                      u[62] || (u[62] = r("span", { class: "km-grow" }, null, -1)),
                      r("span", Gu, c(b.status), 1)
                    ]),
                    b.summary ? (l(), d("p", Zu, c(b.summary), 1)) : m("", !0),
                    (l(!0), d(J, null, ue(b.findings, (I) => (l(), d("div", {
                      key: I.id,
                      class: oe(["km-finding", `km-sev-${F(I)}`])
                    }, [
                      f(o(w), {
                        icon: o(No)[I.severity].icon,
                        class: "km-i km-finding-icon",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      r("div", Yu, [
                        r("div", Xu, [
                          r("span", Ju, c(I.title), 1)
                        ]),
                        I.detail ? (l(), d("div", Qu, c(I.detail), 1)) : m("", !0),
                        I.location ? (l(), d("div", ec, c(I.location), 1)) : m("", !0),
                        I.severity !== "critical" ? (l(), d("button", {
                          key: 2,
                          class: oe(["km-ack", { done: o(i).acknowledged.value.has(I.id) }]),
                          onClick: (_) => o(i).acknowledge(I)
                        }, [
                          f(o(w), {
                            icon: o(i).acknowledged.value.has(I.id) ? "tabler:check" : "tabler:eye",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }, null, 8, ["icon"]),
                          A(" " + c(o(i).acknowledged.value.has(I.id) ? "Acknowledged" : "Acknowledge"), 1)
                        ], 10, tc)) : m("", !0)
                      ])
                    ], 2))), 128)),
                    b.findings.length ? m("", !0) : (l(), d("p", nc, "No issues in this module."))
                  ]))), 128)),
                  o(i).scan.value.status === "critical" ? (l(), d("label", oc, [
                    Fe(r("input", {
                      type: "checkbox",
                      "onUpdate:modelValue": u[14] || (u[14] = (b) => o(i).criticalConfirmed.value = b)
                    }, null, 512), [
                      [Wi, o(i).criticalConfirmed.value]
                    ]),
                    u[63] || (u[63] = r("span", null, "I understand the critical findings and want to install anyway.", -1))
                  ])) : m("", !0)
                ], 64))
              ], 512), [
                [tn, o(i).activeSection.value === "scan"]
              ]),
              Fe(r("section", ic, [
                r("div", ac, [
                  f(o(w), {
                    icon: "tabler:checklist",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  u[65] || (u[65] = A(" Review & install", -1))
                ]),
                r("div", sc, [
                  r("div", lc, [
                    f(o(w), {
                      icon: "tabler:package",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    r("b", null, c(o(i).moduleCount.value), 1),
                    u[66] || (u[66] = r("span", null, "modules", -1))
                  ]),
                  r("div", rc, [
                    f(o(w), {
                      icon: "tabler:adjustments",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    r("b", null, c(o(i).boundRequirementCount.value) + "/" + c(o(i).requirements.value.length), 1),
                    u[67] || (u[67] = r("span", null, "configured", -1))
                  ]),
                  r("div", dc, [
                    f(o(w), {
                      icon: "tabler:database",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    r("b", null, c(o(i).migrations.value.length), 1),
                    u[68] || (u[68] = r("span", null, "migrations", -1))
                  ]),
                  r("div", uc, [
                    f(o(w), {
                      icon: o(i).scan.value.status === "clean" ? "tabler:shield-check" : o(i).scan.value.status === "critical" ? "tabler:shield-x" : o(i).scan.value.status === "skipped" ? "tabler:shield-off" : "tabler:shield",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"]),
                    r("b", null, c(o(i).scan.value.status === "scanning" ? "…" : o(i).scan.value.status === "skipped" || o(i).scan.value.status === "idle" ? "—" : o(i).scan.value.findings.length), 1),
                    u[69] || (u[69] = r("span", null, "scan findings", -1))
                  ])
                ]),
                r("div", cc, [
                  u[72] || (u[72] = r("label", { class: "km-label" }, "Migration policy", -1)),
                  f(jo, {
                    modelValue: o(i).migrationPolicy.value,
                    "onUpdate:modelValue": u[15] || (u[15] = (b) => o(i).migrationPolicy.value = b),
                    items: o(i).migrationOptions.value.map((b) => ({ id: b.value, title: b.label })),
                    "aria-label": "Migration policy"
                  }, null, 8, ["modelValue", "items"]),
                  o(i).requiredSetup.value ? (l(), d("p", pc, "This module requires setup. Installation completes after migrations and setup pass verification.")) : m("", !0),
                  o(i).migrations.value.length ? (l(), d("div", fc, [
                    (l(!0), d(J, null, ue(o(i).migrations.value, (b) => (l(), d("div", {
                      key: b.id,
                      class: "km-mig-row"
                    }, [
                      f(o(w), {
                        icon: "tabler:database-import",
                        class: "km-i-xs km-dim",
                        "aria-hidden": "true"
                      }),
                      r("span", mc, c(b.id), 1),
                      u[70] || (u[70] = r("span", { class: "km-grow" }, null, -1)),
                      r("span", hc, c(b.status), 1)
                    ]))), 128))
                  ])) : m("", !0),
                  r("p", vc, [
                    f(o(w), {
                      icon: "tabler:shield-lock",
                      class: "km-i-xs",
                      "aria-hidden": "true"
                    }),
                    u[71] || (u[71] = A(" Changes are transactional — if any step fails, the registry, lock and migrations are rolled back.", -1))
                  ])
                ]),
                r("details", bc, [
                  u[75] || (u[75] = r("summary", null, "Advanced", -1)),
                  r("div", gc, [
                    r("div", yc, [
                      u[73] || (u[73] = r("span", null, "Installs as", -1)),
                      r("b", kc, c(o(i).destinationId.value || "—"), 1)
                    ]),
                    r("div", wc, [
                      u[74] || (u[74] = r("span", null, "Version", -1)),
                      r("b", Cc, c(o(i).versionMode.value === "pin" ? o(i).version.value || "latest" : "≥ " + (o(i).version.value || "0.0.0")), 1)
                    ])
                  ])
                ]),
                o(i).result.value ? (l(), d("div", Ic, [
                  r("div", Sc, c(o(i).result.value.dry_run ? "Dry-run preview" : "Applied"), 1),
                  o(i).result.value.dry_run ? (l(), d(J, { key: 0 }, [
                    u[76] || (u[76] = r("div", { class: "km-dim" }, "No changes were applied.", -1)),
                    o(i).resultExecution.value.length ? (l(), d("div", $c, c(o(i).resultExecution.value.length) + " planned step" + c(o(i).resultExecution.value.length === 1 ? "" : "s") + " below.", 1)) : (l(), d("div", _c, "No install steps are available for this preview."))
                  ], 64)) : (l(), d(J, { key: 1 }, [
                    u[77] || (u[77] = r("div", { class: "km-dim" }, "Changes applied successfully.", -1)),
                    o(i).result.value.apply?.message ? (l(), d("div", xc, c(o(i).result.value.apply.message), 1)) : m("", !0)
                  ], 64))
                ])) : m("", !0),
                o(i).resultExecution.value.length ? (l(), d("div", Oc, [
                  u[78] || (u[78] = r("div", { class: "km-panel-title" }, "Install steps", -1)),
                  (l(!0), d(J, null, ue(o(i).resultExecution.value, (b, I) => (l(), d("div", {
                    key: `${b.step}-${I}`,
                    class: oe(["km-ledger-row", K(b.status)])
                  }, [
                    r("span", Ac, c(I + 1), 1),
                    r("span", Lc, c(o(i).executionStepLabel(b)), 1),
                    r("span", Pc, c(b.status), 1),
                    b.message ? (l(), d("span", Tc, c(b.message), 1)) : m("", !0)
                  ], 2))), 128))
                ])) : m("", !0),
                o(i).resultError.value ? (l(), d("div", zc, [
                  o(i).resultCode.value ? (l(), d("span", Ec, c(o(i).resultCode.value), 1)) : m("", !0),
                  A(c(o(i).resultError.value), 1)
                ])) : m("", !0)
              ], 512), [
                [tn, o(i).activeSection.value === "review"]
              ])
            ], 512)
          ])
        ]),
        _: 1
      }, 8, ["visible", "busy", "label", "style"]);
    };
  }
}), Fc = { class: "d-hero" }, Uc = { class: "d-hero-icon" }, Hc = { class: "km-grow km-min0" }, Kc = { class: "km-row-wrap" }, jc = { class: "d-hero-name" }, Nc = { class: "d-ver" }, qc = {
  key: 0,
  class: "badge-app kx-tag-caps"
}, Wc = {
  key: 1,
  class: "badge-installed kx-tag-caps"
}, Gc = {
  key: 2,
  class: "badge-private kx-tag-caps",
  title: "Private Hub module"
}, Zc = {
  key: 3,
  class: "badge-warn kx-tag-caps"
}, Yc = { class: "d-hero-org" }, Xc = {
  key: 0,
  class: "d-hero-desc"
}, Jc = { class: "d-hero-actions" }, Qc = ["href"], ep = ["href"], tp = { class: "d-grid" }, np = { class: "d-side" }, op = { class: "d-block" }, ip = { class: "d-row" }, ap = { class: "d-row-v" }, sp = {
  key: 0,
  class: "d-row"
}, lp = { class: "d-row-v" }, rp = {
  key: 1,
  class: "d-row"
}, dp = ["title"], up = {
  key: 2,
  class: "d-row"
}, cp = { class: "d-row-v" }, pp = {
  key: 3,
  class: "d-row"
}, fp = {
  key: 4,
  class: "d-row"
}, mp = { class: "d-row-v" }, hp = {
  key: 5,
  class: "d-row"
}, vp = { class: "d-row-v" }, bp = {
  key: 6,
  class: "d-row"
}, gp = { class: "d-row-v" }, yp = {
  key: 0,
  class: "d-block"
}, kp = { class: "km-pills" }, wp = {
  key: 1,
  class: "d-block"
}, Cp = { class: "km-dep-list" }, Ip = { class: "km-trunc" }, Sp = { class: "km-dim" }, $p = {
  key: 2,
  class: "d-block"
}, _p = { class: "km-pills" }, xp = { class: "d-main" }, Op = { class: "d-tabs" }, Ap = ["disabled"], Lp = {
  key: 0,
  class: "km-dim"
}, Pp = { class: "d-tab-body" }, Tp = {
  key: 0,
  class: "km-loading"
}, zp = {
  key: 0,
  class: "d-empty"
}, Ep = {
  key: 1,
  class: "rm"
}, Mp = {
  key: 2,
  class: "km-stack-lg"
}, Dp = { key: 0 }, Bp = { class: "d-block-title d-accent" }, Rp = { class: "km-dim" }, Vp = { class: "km-2col" }, Fp = { class: "d-field-i" }, Up = { class: "km-grow km-min0" }, Hp = { class: "d-cfg-name" }, Kp = {
  key: 0,
  class: "d-cfg-desc"
}, jp = { key: 1 }, Np = { class: "d-block-title" }, qp = { class: "km-2col" }, Wp = { class: "d-field-i d-field-i-req" }, Gp = { class: "km-grow km-min0" }, Zp = { class: "d-cfg-name" }, Yp = {
  key: 0,
  class: "d-cfg-desc"
}, Xp = { class: "d-field-i d-field-i-req" }, Jp = { class: "km-grow km-min0" }, Qp = { class: "d-cfg-name" }, ef = {
  key: 0,
  class: "d-cfg-desc"
}, tf = {
  key: 1,
  class: "d-cfg-desc km-mono"
}, nf = { class: "d-block-title" }, of = { key: 0 }, af = { class: "d-sub" }, sf = { class: "km-pills" }, lf = {
  key: 1,
  class: "km-muted"
}, rf = {
  key: 1,
  class: "km-muted"
}, df = {
  key: 2,
  class: "km-stack"
}, uf = { class: "km-group-head" }, cf = { class: "km-dim" }, pf = { class: "km-2col" }, ff = { class: "d-entry-name" }, mf = { class: "d-entry-id" }, hf = {
  key: 0,
  class: "km-muted"
}, vf = {
  key: 1,
  class: "d-vers"
}, bf = { class: "d-ver-tag" }, gf = {
  key: 0,
  class: "km-dim"
}, yf = {
  key: 1,
  class: "km-dim km-inline"
}, kf = {
  key: 2,
  class: "km-dim"
}, wf = /* @__PURE__ */ Ht({
  __name: "ModuleDetailView",
  props: {
    page: {}
  },
  setup(e) {
    const t = e, {
      selectedModule: n,
      selectedIsPrivate: a,
      selectedCanUpdate: i,
      selectedUpdateDisabledReason: s,
      selectedCanUninstall: p,
      selectedUninstallBlockedReason: h,
      detailUpdate: g,
      detailUninstall: v,
      detailInstall: k,
      closeDetail: S,
      versionMeta: $,
      detailTab: x,
      detailReadme: E,
      detailLoading: F,
      detailVersions: L,
      envVars: P,
      requirements: K,
      entryIcon: U,
      entryName: M,
      entryDesc: u,
      detailGroups: j
    } = t.page, b = q(() => t.page.selected.value);
    return (I, _) => {
      const fe = $e("wc-render-markdown");
      return l(), d("div", {
        class: "d-page",
        style: Gt({ "--accent": o(n) ? o(gn)(o(n)) : "var(--p-primary-color)" })
      }, [
        r("button", {
          class: "d-back",
          onClick: _[0] || (_[0] = //@ts-ignore
          (...N) => o(S) && o(S)(...N))
        }, [
          f(o(w), {
            icon: "tabler:arrow-left",
            class: "km-i-sm",
            "aria-hidden": "true"
          }),
          _[4] || (_[4] = A(" Back to modules ", -1))
        ]),
        r("header", Fc, [
          r("div", Uc, [
            f(o(w), {
              icon: o(n) ? o(rn)(o(n)) : "tabler:package",
              class: "km-i-lg",
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ]),
          r("div", Hc, [
            r("div", Kc, [
              r("h2", jc, c(b.value.label), 1),
              r("span", Nc, c(b.value.version || "—"), 1),
              o(hn)(o(n)) ? (l(), d("span", qc, "app")) : m("", !0),
              b.value.installed ? (l(), d("span", Wc, "installed")) : m("", !0),
              o(a) ? (l(), d("span", Gc, [
                f(o(w), {
                  icon: "tabler:lock",
                  class: "km-i-xs",
                  "aria-hidden": "true"
                }),
                _[5] || (_[5] = A(" private", -1))
              ])) : m("", !0),
              o(n)?.deprecated ? (l(), d("span", Zc, "deprecated")) : m("", !0)
            ]),
            r("div", Yc, c(b.value.component), 1),
            b.value.description ? (l(), d("p", Xc, c(b.value.description), 1)) : m("", !0),
            r("div", Jc, [
              b.value.installed ? (l(), d(J, { key: 0 }, [
                o(i) ? (l(), se(o(de), {
                  key: 0,
                  size: "small",
                  severity: "secondary",
                  outlined: "",
                  onClick: o(g)
                }, {
                  default: Z(() => [
                    f(o(w), {
                      icon: "tabler:refresh-dot",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    _[6] || (_[6] = A(" Update ", -1))
                  ]),
                  _: 1
                }, 8, ["onClick"])) : (l(), se(o(de), {
                  key: 1,
                  size: "small",
                  severity: "secondary",
                  outlined: "",
                  disabled: "",
                  title: o(s) || void 0
                }, {
                  default: Z(() => [
                    f(o(w), {
                      icon: "tabler:refresh-off",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    _[7] || (_[7] = A(" Update ", -1))
                  ]),
                  _: 1
                }, 8, ["title"])),
                o(p) ? (l(), se(o(de), {
                  key: 2,
                  size: "small",
                  severity: "danger",
                  text: "",
                  onClick: o(v)
                }, {
                  default: Z(() => [
                    f(o(w), {
                      icon: "tabler:trash",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    _[8] || (_[8] = A(" Uninstall ", -1))
                  ]),
                  _: 1
                }, 8, ["onClick"])) : o(h) ? (l(), se(o(de), {
                  key: 3,
                  size: "small",
                  severity: "danger",
                  text: "",
                  disabled: "",
                  title: o(h)
                }, {
                  default: Z(() => [
                    f(o(w), {
                      icon: "tabler:trash-off",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    _[9] || (_[9] = A(" Uninstall ", -1))
                  ]),
                  _: 1
                }, 8, ["title"])) : m("", !0)
              ], 64)) : (l(), se(o(de), {
                key: 1,
                size: "small",
                onClick: o(k)
              }, {
                default: Z(() => [
                  f(o(w), {
                    icon: "tabler:download",
                    class: "km-i",
                    "aria-hidden": "true"
                  }),
                  _[10] || (_[10] = A(" Install ", -1))
                ]),
                _: 1
              }, 8, ["onClick"])),
              o(n)?.repository ? (l(), d("a", {
                key: 2,
                href: String(o(n).repository),
                target: "_blank",
                rel: "noopener",
                class: "d-link"
              }, [
                f(o(w), {
                  icon: "tabler:brand-github",
                  class: "km-i-sm",
                  "aria-hidden": "true"
                }),
                _[11] || (_[11] = A(" Repository", -1))
              ], 8, Qc)) : m("", !0),
              o(n)?.homepage ? (l(), d("a", {
                key: 3,
                href: String(o(n).homepage),
                target: "_blank",
                rel: "noopener",
                class: "d-link"
              }, [
                f(o(w), {
                  icon: "tabler:home",
                  class: "km-i-sm",
                  "aria-hidden": "true"
                }),
                _[12] || (_[12] = A(" Homepage", -1))
              ], 8, ep)) : m("", !0)
            ])
          ])
        ]),
        r("div", tp, [
          r("aside", np, [
            r("section", op, [
              r("div", ip, [
                f(o(w), {
                  icon: "tabler:download",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                _[13] || (_[13] = r("span", { class: "d-row-k" }, "Downloads", -1)),
                r("span", ap, c(o(yn)(o(n)?.total_downloads)), 1)
              ]),
              o(n)?.favorites_count ? (l(), d("div", sp, [
                f(o(w), {
                  icon: "tabler:star",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                _[14] || (_[14] = r("span", { class: "d-row-k" }, "Favorites", -1)),
                r("span", lp, c(o(n).favorites_count), 1)
              ])) : m("", !0),
              o(n)?.license ? (l(), d("div", rp, [
                f(o(w), {
                  icon: "tabler:license",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                _[15] || (_[15] = r("span", { class: "d-row-k" }, "License", -1)),
                r("span", {
                  class: "d-row-v",
                  title: o(n).license
                }, c(o(Fn)(o(n).license)), 9, dp)
              ])) : m("", !0),
              o(n)?.type ? (l(), d("div", up, [
                f(o(w), {
                  icon: "tabler:category",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                _[16] || (_[16] = r("span", { class: "d-row-k" }, "Type", -1)),
                r("span", cp, c(o(n).type), 1)
              ])) : m("", !0),
              o(a) ? (l(), d("div", pp, [
                f(o(w), {
                  icon: "tabler:lock",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                _[17] || (_[17] = r("span", { class: "d-row-k" }, "Visibility", -1)),
                _[18] || (_[18] = r("span", { class: "d-row-v" }, "Private", -1))
              ])) : m("", !0),
              o(n)?.update_time ? (l(), d("div", fp, [
                f(o(w), {
                  icon: "tabler:clock",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                _[19] || (_[19] = r("span", { class: "d-row-k" }, "Updated", -1)),
                r("span", mp, c(o(Un)(o(n).update_time, { maxUnit: "year" })), 1)
              ])) : m("", !0),
              o($)?.entry_count ? (l(), d("div", hp, [
                f(o(w), {
                  icon: "tabler:list-numbers",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                _[20] || (_[20] = r("span", { class: "d-row-k" }, "Entries", -1)),
                r("span", vp, c(o($).entry_count), 1)
              ])) : m("", !0),
              o($)?.size_bytes ? (l(), d("div", bp, [
                f(o(w), {
                  icon: "tabler:weight",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                _[21] || (_[21] = r("span", { class: "d-row-k" }, "Size", -1)),
                r("span", gp, c(o(vn)(o($).size_bytes)), 1)
              ])) : m("", !0)
            ]),
            (o(n)?.keywords || []).length ? (l(), d("section", yp, [
              _[22] || (_[22] = r("div", { class: "d-block-title" }, "Keywords", -1)),
              r("div", kp, [
                (l(!0), d(J, null, ue(o(n).keywords, (N) => (l(), d("span", {
                  key: N,
                  class: "provides-pill"
                }, c(N), 1))), 128))
              ])
            ])) : m("", !0),
            (o($)?.dependencies || []).length ? (l(), d("section", wp, [
              _[23] || (_[23] = r("div", { class: "d-block-title" }, "Dependencies", -1)),
              r("div", Cp, [
                (l(!0), d(J, null, ue(o($).dependencies, (N, te) => (l(), d("div", {
                  key: te,
                  class: "km-dep"
                }, [
                  r("span", Ip, c(N.org) + "/" + c(N.name), 1),
                  r("span", Sp, c(N.version_constraint), 1)
                ]))), 128))
              ])
            ])) : m("", !0),
            (o($)?.lua_modules || []).length ? (l(), d("section", $p, [
              _[24] || (_[24] = r("div", { class: "d-block-title" }, "Lua modules", -1)),
              r("div", _p, [
                (l(!0), d(J, null, ue(o($).lua_modules, (N) => (l(), d("span", {
                  key: N,
                  class: "provides-pill"
                }, c(N), 1))), 128))
              ])
            ])) : m("", !0)
          ]),
          r("main", xp, [
            r("div", Op, [
              r("button", {
                class: oe(["d-tab", { active: o(x) === "readme" }]),
                disabled: !o(E) && !o(F),
                onClick: _[1] || (_[1] = (N) => x.value = "readme")
              }, "Readme", 10, Ap),
              r("button", {
                class: oe(["d-tab", { active: o(x) === "overview" }]),
                onClick: _[2] || (_[2] = (N) => x.value = "overview")
              }, "Overview", 2),
              r("button", {
                class: oe(["d-tab", { active: o(x) === "versions" }]),
                onClick: _[3] || (_[3] = (N) => x.value = "versions")
              }, [
                _[25] || (_[25] = A("Versions ", -1)),
                o(L).length ? (l(), d("span", Lp, c(o(L).length), 1)) : m("", !0)
              ], 2)
            ]),
            r("div", Pp, [
              o(F) ? (l(), d("div", Tp, [
                f(o(w), {
                  icon: "tabler:loader-2",
                  class: "km-i spin",
                  "aria-hidden": "true"
                }),
                _[26] || (_[26] = A(" Loading… ", -1))
              ])) : o(x) === "readme" ? (l(), d(J, { key: 1 }, [
                o(E) ? (l(), d("article", Ep, [
                  f(fe, { source: o(E) }, null, 8, ["source"])
                ])) : (l(), d("div", zp, [
                  f(o(w), {
                    icon: "tabler:file-off",
                    class: "km-i-xl km-dim",
                    "aria-hidden": "true"
                  }),
                  _[27] || (_[27] = r("p", { class: "km-mt" }, "No README provided.", -1))
                ]))
              ], 64)) : o(x) === "overview" ? (l(), d("div", Mp, [
                o(P).length ? (l(), d("section", Dp, [
                  r("div", Bp, [
                    f(o(w), {
                      icon: "tabler:settings-2",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    _[28] || (_[28] = A(" Environment ", -1)),
                    r("span", Rp, c(o(P).length), 1)
                  ]),
                  _[29] || (_[29] = r("p", { class: "d-sub" }, "Variables this module reads — set them in your environment.", -1)),
                  r("div", Vp, [
                    (l(!0), d(J, null, ue(o(P), (N) => (l(), d("div", {
                      key: N.id,
                      class: "d-field d-field-env"
                    }, [
                      r("span", Fp, [
                        f(o(w), {
                          icon: o(U)(N, "tabler:variable"),
                          class: "km-i",
                          "aria-hidden": "true"
                        }, null, 8, ["icon"])
                      ]),
                      r("span", Up, [
                        r("span", Hp, c(o(M)(N)), 1),
                        o(u)(N) ? (l(), d("span", Kp, c(o(u)(N)), 1)) : m("", !0)
                      ])
                    ]))), 128))
                  ])
                ])) : m("", !0),
                o(K).length || (o($)?.requirements || []).length ? (l(), d("section", jp, [
                  r("div", Np, [
                    f(o(w), {
                      icon: "tabler:plug-connected",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    _[30] || (_[30] = A(" Requires", -1))
                  ]),
                  _[31] || (_[31] = r("p", { class: "d-sub" }, "Host resources this module is wired to at install.", -1)),
                  r("div", qp, [
                    o(K).length ? (l(!0), d(J, { key: 0 }, ue(o(K), (N) => (l(), d("div", {
                      key: N.id,
                      class: "d-field d-field-req"
                    }, [
                      r("span", Wp, [
                        f(o(w), {
                          icon: "tabler:link",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ]),
                      r("span", Gp, [
                        r("span", Zp, c(o(M)(N)), 1),
                        o(u)(N) ? (l(), d("span", Yp, c(o(u)(N)), 1)) : m("", !0)
                      ])
                    ]))), 128)) : (l(!0), d(J, { key: 1 }, ue(o($).requirements, (N, te) => (l(), d("div", {
                      key: te,
                      class: "d-field d-field-req"
                    }, [
                      r("span", Xp, [
                        f(o(w), {
                          icon: "tabler:link",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ]),
                      r("span", Jp, [
                        r("span", Qp, c(N.name), 1),
                        N.description ? (l(), d("span", ef, c(N.description), 1)) : m("", !0),
                        N.default ? (l(), d("span", tf, "default: " + c(N.default), 1)) : m("", !0)
                      ])
                    ]))), 128))
                  ])
                ])) : m("", !0),
                r("section", null, [
                  r("div", nf, [
                    f(o(w), {
                      icon: "tabler:package",
                      class: "km-i-sm d-accent-i",
                      "aria-hidden": "true"
                    }),
                    _[32] || (_[32] = A(" Provides", -1))
                  ]),
                  b.value.installed ? o(j).length ? (l(), d("div", df, [
                    (l(!0), d(J, null, ue(o(j), (N) => (l(), d("div", {
                      key: N.key
                    }, [
                      r("div", uf, [
                        f(o(w), {
                          icon: N.icon,
                          class: "km-i-sm d-accent-i",
                          "aria-hidden": "true"
                        }, null, 8, ["icon"]),
                        A(" " + c(N.label) + " ", 1),
                        r("span", cf, c(N.items.length), 1)
                      ]),
                      r("div", pf, [
                        (l(!0), d(J, null, ue(N.items, (te) => (l(), d("div", {
                          key: te.id,
                          class: "d-entry"
                        }, [
                          r("div", ff, c(te.meta && te.meta.title || o(M)(te)), 1),
                          r("div", mf, c(te.id), 1)
                        ]))), 128))
                      ])
                    ]))), 128))
                  ])) : (l(), d("p", rf, "No registry entries.")) : (l(), d("div", of, [
                    (o($)?.entry_kinds || []).length ? (l(), d(J, { key: 0 }, [
                      r("p", af, "Publishes " + c(o($).entry_count || o($).entry_kinds.length) + " entries; per-entry detail resolves after install.", 1),
                      r("div", sf, [
                        (l(!0), d(J, null, ue(o($).entry_kinds, (N) => (l(), d("span", {
                          key: N,
                          class: "provides-pill"
                        }, c(N), 1))), 128))
                      ])
                    ], 64)) : (l(), d("p", lf, [..._[33] || (_[33] = [
                      A("See the ", -1),
                      r("strong", null, "Readme", -1),
                      A(" tab for details.", -1)
                    ])]))
                  ]))
                ])
              ])) : (l(), d(J, { key: 3 }, [
                o(L).length ? (l(), d("div", vf, [
                  (l(!0), d(J, null, ue(o(L), (N) => (l(), d("div", {
                    key: N.version,
                    class: "d-ver-row"
                  }, [
                    r("span", bf, c(N.version), 1),
                    N.create_time ? (l(), d("span", gf, c(o(Un)(N.create_time, { maxUnit: "year" })), 1)) : m("", !0),
                    _[34] || (_[34] = r("span", { class: "km-grow" }, null, -1)),
                    N.download_count ? (l(), d("span", yf, [
                      f(o(w), {
                        icon: "tabler:download",
                        class: "km-i-xs",
                        "aria-hidden": "true"
                      }),
                      A(" " + c(o(yn)(N.download_count)), 1)
                    ])) : m("", !0),
                    N.size_bytes ? (l(), d("span", kf, c(o(vn)(N.size_bytes)), 1)) : m("", !0)
                  ]))), 128))
                ])) : (l(), d("p", hf, "No published versions."))
              ], 64))
            ])
          ])
        ])
      ], 4);
    };
  }
}), Cf = {
  key: 0,
  class: "km-first-boot",
  "aria-live": "polite"
}, If = { class: "km-first-boot-title" }, Sf = {
  key: 0,
  class: "km-first-boot-msg"
}, $f = { class: "km-first-boot-list" }, _f = { class: "km-first-boot-name" }, xf = { class: "km-first-boot-state" }, Of = {
  key: 0,
  class: "km-first-boot-msg"
}, Af = {
  key: 1,
  class: "km-first-boot-msg"
}, Lf = {
  key: 2,
  class: "km-first-boot-msg"
}, Pf = {
  key: 3,
  class: "km-first-boot-msg"
}, Wo = 3e3, Tf = /* @__PURE__ */ Ht({
  __name: "FirstBootStatus",
  setup(e) {
    const t = vo(Nn), n = B(null);
    let a, i = !1, s = !1, p = Wo;
    const h = {
      pending: "tabler:clock",
      installing: "tabler:loader-2",
      installed: "tabler:circle-check",
      failed: "tabler:alert-circle"
    }, g = {
      pending: "Waiting",
      installing: "Installing",
      installed: "Installed",
      failed: "Failed"
    };
    async function v() {
      try {
        const k = await t.firstBootStatus();
        if (i) return;
        n.value = k;
        const S = k.retryable === !1 && k.modules.length === 0;
        k.configured && k.status !== "completed" && !S ? (s = !0, p = k.status === "failed" ? Math.min(3e4, p * 2) : Wo, a = setTimeout(v, p)) : s && (s = !1, window.dispatchEvent(new CustomEvent("kickside:modules-changed")));
      } catch {
        if (i) return;
        a = setTimeout(v, p), p = Math.min(3e4, p * 2);
      }
    }
    return jn(v), mo(() => {
      i = !0, a && clearTimeout(a);
    }), (k, S) => n.value?.configured && n.value.status !== "completed" ? (l(), d("section", Cf, [
      r("p", If, c(n.value.status === "failed" ? "Review the modules chosen at signup" : "Installing the modules chosen at signup"), 1),
      n.value.message ? (l(), d("p", Sf, c(n.value.message), 1)) : m("", !0),
      r("ul", $f, [
        (l(!0), d(J, null, ue(n.value.modules, ($) => (l(), d("li", {
          key: $.component,
          class: "km-first-boot-item"
        }, [
          f(o(w), {
            icon: h[$.status],
            class: oe(["km-i", $.status === "installing" && "spin", `km-first-boot-${$.status}`]),
            "aria-hidden": "true"
          }, null, 8, ["icon", "class"]),
          r("span", _f, c($.component), 1),
          r("span", xf, c(g[$.status]), 1),
          $.message ? (l(), d("span", Of, c($.message), 1)) : m("", !0)
        ]))), 128))
      ]),
      n.value.retryable === !1 && n.value.modules.length === 0 ? (l(), d("p", Af, "Correct the module list in the workspace configuration.")) : n.value.status === "failed" && n.value.retryable === !0 ? (l(), d("p", Lf, "Pending modules retry automatically. Review the failed modules separately.")) : n.value.status === "failed" ? (l(), d("p", Pf, "Restarting uses the same saved state. Review the previous install or setup outcomes for the failed modules.")) : m("", !0)
    ])) : m("", !0);
  }
}), zf = { class: "km" }, Ef = {
  key: 1,
  class: "km-loading km-center km-initial-loading",
  role: "status",
  "aria-live": "polite"
}, Mf = {
  key: 2,
  class: "km-denied"
}, Df = { class: "km-denied-box" }, Bf = {
  key: 3,
  class: "km-scroll"
}, Rf = {
  key: 1,
  class: "km-list"
}, Vf = { class: "km-sec-bar km-sec-bar-toolbar" }, Ff = { class: "km-controls" }, Uf = {
  key: 0,
  class: "km-btn-count"
}, Hf = { class: "km-hub-auth-panel" }, Kf = { class: "km-hub-auth-row" }, jf = {
  key: 0,
  class: "km-hub-auth-meta"
}, Nf = {
  key: 1,
  class: "km-hub-auth-meta"
}, qf = {
  key: 2,
  class: "km-hub-auth-orgs"
}, Wf = { class: "km-hub-auth-org-name" }, Gf = {
  key: 0,
  class: "km-hub-auth-org-role"
}, Zf = { class: "km-hub-auth-hint" }, Yf = ["href"], Xf = { class: "km-hub-auth-actions" }, Jf = {
  key: 0,
  class: "km-msg km-msg-err",
  role: "alert"
}, Qf = { key: 0 }, em = {
  key: 1,
  class: "km-msg km-msg-err"
}, tm = {
  key: 2,
  class: "km-msg"
}, nm = {
  key: 3,
  class: "km-msg km-msg-err",
  role: "alert"
}, om = {
  key: 4,
  class: "km-loading km-center"
}, im = { key: 0 }, am = { class: "hub-section-head" }, sm = { class: "feat-grid" }, lm = ["onClick"], rm = { class: "feat-icon" }, dm = { class: "feat-body" }, um = { class: "km-row-wrap" }, cm = { class: "feat-name" }, pm = {
  key: 0,
  class: "badge-app kx-tag-caps"
}, fm = {
  key: 1,
  class: "badge-private kx-tag-caps",
  title: "Private Hub module"
}, mm = {
  key: 2,
  class: "badge-warn kx-tag-caps"
}, hm = { class: "feat-org" }, vm = {
  key: 0,
  class: "feat-desc"
}, bm = { class: "feat-meta" }, gm = { class: "meta-pill" }, ym = { class: "meta-pill" }, km = ["title"], wm = { class: "hub-section-head" }, Cm = { class: "hub-section-title" }, Im = { class: "hub-section-sub" }, Sm = { class: "mod-grid" }, $m = ["onClick"], _m = { class: "mod-icon" }, xm = { class: "mod-body" }, Om = { class: "km-row-wrap" }, Am = { class: "mod-name" }, Lm = { class: "mod-version" }, Pm = {
  key: 0,
  class: "badge-app kx-tag-caps"
}, Tm = {
  key: 1,
  class: "badge-private kx-tag-caps",
  title: "Private Hub module"
}, zm = {
  key: 2,
  class: "badge-warn kx-tag-caps"
}, Em = { class: "mod-org" }, Mm = {
  key: 0,
  class: "mod-desc"
}, Dm = { class: "mod-foot" }, Bm = { class: "foot-stat" }, Rm = {
  key: 0,
  class: "foot-stat"
}, Vm = ["title"], Fm = {
  key: 2,
  class: "foot-stat km-dim km-ml-auto"
}, Um = {
  key: 6,
  class: "km-empty"
}, Hm = { class: "km-muted" }, Km = { class: "km-mono" }, jm = {
  key: 7,
  class: "km-empty"
}, Nm = {
  key: 8,
  class: "km-empty"
}, qm = { class: "km-muted" }, Wm = { class: "km-mono" }, Gm = {
  key: 0,
  class: "km-installed"
}, Zm = ["aria-expanded"], Ym = { class: "km-sub" }, Xm = {
  key: 0,
  class: "km-update-count"
}, Jm = {
  key: 1,
  class: "km-update-count"
}, Qm = {
  key: 0,
  class: "km-msg km-msg-err km-mb"
}, eh = {
  key: 1,
  class: "inst-toolbar"
}, th = {
  key: 2,
  class: "inst-list"
}, nh = ["aria-label", "onClick"], oh = { class: "inst-icon" }, ih = { class: "km-grow km-min0" }, ah = { class: "km-row-tight" }, sh = { class: "inst-name" }, lh = {
  key: 0,
  class: "badge-app kx-tag-caps"
}, rh = {
  key: 1,
  class: "badge-private kx-tag-caps",
  title: "Private Hub module"
}, dh = {
  key: 2,
  class: "km-chip"
}, uh = ["title"], ch = { class: "inst-id" }, ph = {
  key: 0,
  class: "km-dim"
}, fh = {
  key: 0,
  class: "inst-update-msg"
}, mh = { class: "inst-ver" }, hh = { class: "inst-migs" }, vh = { class: "inst-actions" }, bh = ["disabled", "aria-label", "onClick"], gh = ["disabled", "aria-label", "onClick"], yh = ["title", "aria-label"], kh = ["aria-label", "onClick"], wh = ["title", "aria-label"], Ch = {
  key: 3,
  class: "km-empty inst-empty"
}, Ih = { class: "km-modal-body" }, Sh = { class: "km-uninstall-target" }, $h = { class: "km-mono" }, _h = { class: "km-dim" }, xh = {
  key: 0,
  class: "km-msg km-msg-err"
}, Oh = {
  key: 0,
  class: "km-code"
}, Ah = {
  key: 1,
  class: "km-mt"
}, Lh = {
  key: 1,
  class: "km-msg km-msg-info"
}, Ph = {
  key: 2,
  class: "km-running"
}, Th = {
  key: 3,
  class: "km-uninstall-preview"
}, zh = {
  key: 0,
  class: "km-msg"
}, Eh = {
  key: 1,
  class: "km-preview-block"
}, Mh = { class: "km-mono" }, Dh = { class: "km-dim" }, Bh = {
  key: 2,
  class: "km-preview-block"
}, Rh = { class: "km-mono" }, Vh = { class: "km-dim" }, Fh = {
  key: 3,
  class: "km-preview-block"
}, Uh = { class: "km-mono" }, Hh = { class: "km-dim" }, Kh = {
  key: 4,
  class: "km-ledger"
}, jh = { class: "km-ledger-step" }, Nh = { class: "km-grow" }, qh = { class: "km-chip" }, Wh = {
  key: 0,
  class: "km-ledger-msg"
}, Gh = {
  key: 5,
  class: "km-running"
}, Zh = { class: "km-grow km-running-label" }, Yh = { class: "km-dim" }, Xh = /* @__PURE__ */ Ht({
  __name: "modules",
  setup(e) {
    const t = Sr(), {
      LABEL: n,
      HUB_PORTAL: a,
      UNINSTALL_MIGRATION_OPTIONS: i,
      initialLoading: s,
      accessDenied: p,
      statusBanner: h,
      hubStatus: g,
      hubToken: v,
      showTokenPanel: k,
      hubConnecting: S,
      hubError: $,
      hubOrgs: x,
      hubIdentity: E,
      hubTokenStored: F,
      hubTokenExpired: L,
      hubTokenIcon: P,
      hubTokenButtonLabel: K,
      hubExpiry: U,
      saveHubToken: M,
      clearHubToken: u,
      selected: j,
      selectedModule: b,
      detailReadme: I,
      detailLoading: _,
      detailTab: fe,
      detailVersions: N,
      envVars: te,
      requirements: W,
      detailGroups: Y,
      versionMeta: re,
      selectedCanUpdate: T,
      selectedUpdateDisabledReason: R,
      selectedCanUninstall: X,
      selectedIsPrivate: Q,
      selectedUninstallBlockedReason: le,
      entryName: ne,
      entryDesc: be,
      entryIcon: he,
      openDetail: ke,
      closeDetail: De,
      detailInstall: He,
      detailUpdate: we,
      detailUninstall: Ae,
      installed: ot,
      installedFilter: vt,
      installedKindFilter: Ge,
      installedTotal: bt,
      updateScanLoading: ut,
      updateAllRunning: Ke,
      updateAllError: Le,
      availableUpdates: Be,
      installedLoading: Pe,
      installedError: St,
      installedOpen: it,
      catalog: $t,
      catalogLoading: gt,
      catalogError: C,
      catalogInstalledTotal: z,
      visibleCatalogInstalled: V,
      browseFilter: ee,
      sortBy: ie,
      availableItems: pe,
      featured: me,
      sortedItems: Ze,
      visibleInstalled: Te,
      catalogItemFor: Ye,
      installedAccent: _t,
      installedIcon: yt,
      installedIsRoot: Xe,
      installedIsPrivate: ge,
      installedRole: xt,
      installedUsedBy: kt,
      installedCanUpdate: Ie,
      installedUpdateDisabledReason: je,
      installedCanUninstall: Ot,
      installedUninstallDisabledReason: Kt,
      installedMigrationSummary: Zt,
      updateInfoForDep: at,
      updateStatusLabel: dn,
      updateStatusIcon: jt,
      updateStatusBusy: Dt,
      scanInstalledUpdates: Je,
      updateInstalledDependency: st,
      updateAllAvailable: At,
      refreshAll: lt,
      installTarget: Re,
      closeInstallDialog: Lt,
      onInstallChanged: un,
      openUpdateDialog: Bt,
      uninstallDialogOpen: ct,
      uninstallDep: Pt,
      uninstallPolicy: pt,
      uninstallRunning: Se,
      uninstallPreviewLoading: Ve,
      uninstallPreview: _e,
      uninstallExecution: Qe,
      uninstallCode: Tt,
      uninstallError: Yt,
      uninstallRequiredBy: Rt,
      uninstallBlockedReason: et,
      uninstallActionBlockedReason: Ne,
      uninstallPhase: Vt,
      uninstallElapsedSec: Xt,
      openUninstallDialog: zt,
      previewUninstall: Jt,
      executionStepLabel: Ft,
      runUninstall: cn
    } = t, ft = B(null), ze = Gi("keeperUpdateButtons");
    async function Nt() {
      Te.value.some((O) => O.component === Me) || (vt.value = "", Ge.value = "all"), it.value = !0, await sn();
      const mt = ze.value?.[0];
      mt && (mt.scrollIntoView({ block: "center", inline: "nearest" }), mt.setAttribute("data-reveal-focus", ""), mt.focus({ preventScroll: !0 }), mt.addEventListener("blur", () => mt.removeAttribute("data-reveal-focus"), { once: !0 }));
    }
    return (mt, O) => (l(), d("div", zf, [
      o(h) ? (l(), d("div", {
        key: 0,
        class: oe(["km-banner", o(h).kind === "ok" ? "km-banner-ok" : "km-banner-err"])
      }, c(o(h).message), 3)) : m("", !0),
      o(s) ? (l(), d("div", Ef, [
        f(o(w), {
          icon: "tabler:loader-2",
          class: "km-i spin",
          "aria-hidden": "true"
        }),
        O[12] || (O[12] = A(" Loading modules… ", -1))
      ])) : o(p) ? (l(), d("div", Mf, [
        r("div", Df, [
          f(o(w), {
            icon: "tabler:lock",
            class: "km-denied-icon",
            "aria-hidden": "true"
          }),
          O[13] || (O[13] = r("p", { class: "km-denied-title" }, "Admins only", -1)),
          O[14] || (O[14] = r("p", { class: "km-denied-sub" }, "You need admin access to manage modules.", -1))
        ])
      ])) : (l(), d("div", Bf, [
        o(j) ? (l(), se(wf, {
          key: 0,
          page: o(t)
        }, null, 8, ["page"])) : (l(), d("div", Rf, [
          f(Tf),
          r("section", null, [
            r("div", Vf, [
              r("div", Ff, [
                f(o(de), {
                  size: "small",
                  severity: "secondary",
                  outlined: "",
                  disabled: o(Pe) || o(gt),
                  onClick: o(lt)
                }, {
                  default: Z(() => [
                    f(o(w), {
                      icon: o(Pe) || o(gt) ? "tabler:loader-2" : "tabler:refresh",
                      class: oe(["km-i", (o(Pe) || o(gt)) && "spin"]),
                      "aria-hidden": "true"
                    }, null, 8, ["icon", "class"]),
                    O[15] || (O[15] = A(" Refresh ", -1))
                  ]),
                  _: 1
                }, 8, ["disabled", "onClick"]),
                f(o(de), {
                  size: "small",
                  severity: "secondary",
                  outlined: "",
                  disabled: o(ut) || o(Ke) || o(Pe) || o(bt) === 0,
                  onClick: o(Je)
                }, {
                  default: Z(() => [
                    f(o(w), {
                      icon: o(ut) ? "tabler:loader-2" : "tabler:refresh-dot",
                      class: oe(["km-i", o(ut) && "spin"]),
                      "aria-hidden": "true"
                    }, null, 8, ["icon", "class"]),
                    O[16] || (O[16] = A(" Scan updates ", -1))
                  ]),
                  _: 1
                }, 8, ["disabled", "onClick"]),
                f(o(de), {
                  size: "small",
                  disabled: o(Ke) || o(ut) || o(Be).length === 0,
                  onClick: o(At)
                }, {
                  default: Z(() => [
                    f(o(w), {
                      icon: o(Ke) ? "tabler:loader-2" : "tabler:download",
                      class: oe(["km-i", o(Ke) && "spin"]),
                      "aria-hidden": "true"
                    }, null, 8, ["icon", "class"]),
                    O[17] || (O[17] = A(" Update all ", -1)),
                    o(Be).length ? (l(), d("span", Uf, c(o(Be).length), 1)) : m("", !0)
                  ]),
                  _: 1
                }, 8, ["disabled", "onClick"]),
                Fe(r("input", {
                  "onUpdate:modelValue": O[0] || (O[0] = (y) => Ut(ee) ? ee.value = y : null),
                  class: "km-input km-filter",
                  placeholder: "Filter…"
                }, null, 512), [
                  [Ln, o(ee)]
                ]),
                f(o(Pn), {
                  modelValue: o(ie),
                  "onUpdate:modelValue": O[1] || (O[1] = (y) => Ut(ie) ? ie.value = y : null),
                  class: "km-sort",
                  options: [
                    { label: "Top downloads", value: "downloads" },
                    { label: "Name A→Z", value: "name" },
                    { label: "Recently updated", value: "recent" }
                  ],
                  "option-label": "label",
                  "option-value": "value",
                  "aria-label": "Sort modules"
                }, null, 8, ["modelValue"]),
                r("div", {
                  ref_key: "anchorEl",
                  ref: ft,
                  class: "km-hub-auth"
                }, [
                  f(o(de), {
                    size: "small",
                    severity: o(L) ? "warn" : "secondary",
                    outlined: "",
                    disabled: o(S),
                    onClick: O[2] || (O[2] = (y) => k.value = !o(k))
                  }, {
                    default: Z(() => [
                      f(o(w), {
                        icon: o(P),
                        class: "km-i",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      A(" " + c(o(K)) + " ", 1),
                      f(o(w), {
                        icon: "tabler:chevron-down",
                        class: "km-i-sm",
                        "aria-hidden": "true"
                      })
                    ]),
                    _: 1
                  }, 8, ["severity", "disabled"]),
                  f(bi, {
                    open: o(k),
                    "onUpdate:open": O[5] || (O[5] = (y) => Ut(k) ? k.value = y : null),
                    anchor: ft.value,
                    align: "right",
                    width: 300
                  }, {
                    default: Z(() => [
                      r("div", Hf, [
                        O[21] || (O[21] = r("div", { class: "km-hub-auth-title" }, "Wippy Hub token", -1)),
                        o(F) ? (l(), d("div", {
                          key: 0,
                          class: oe(["km-hub-auth-active", o(L) && "is-expired"])
                        }, [
                          r("div", Kf, [
                            f(o(w), {
                              icon: o(L) ? "tabler:alert-triangle" : "tabler:circle-check-filled",
                              class: oe(["km-i-sm", o(L) ? "km-hub-warn" : "km-hub-ok"]),
                              "aria-hidden": "true"
                            }, null, 8, ["icon", "class"]),
                            r("span", null, [
                              A(c(o(L) ? "Token expired" : "Token active"), 1),
                              o(E) ? (l(), d(J, { key: 0 }, [
                                O[18] || (O[18] = A(" — ", -1)),
                                r("strong", null, c(o(E)), 1)
                              ], 64)) : m("", !0)
                            ])
                          ]),
                          o(g)?.registry ? (l(), d("div", jf, c(o(g).registry), 1)) : m("", !0),
                          o(U) ? (l(), d("div", Nf, "Expires " + c(o(U)), 1)) : m("", !0),
                          o(x).length ? (l(), d("div", qf, [
                            O[19] || (O[19] = r("div", { class: "km-hub-auth-orgs-label" }, "Organizations", -1)),
                            (l(!0), d(J, null, ue(o(x), (y) => (l(), d("div", {
                              key: y.id || y.name,
                              class: "km-hub-auth-org"
                            }, [
                              f(o(w), {
                                icon: "tabler:building",
                                class: "km-i-sm",
                                "aria-hidden": "true"
                              }),
                              r("span", Wf, c(y.display_name || y.name), 1),
                              y.role ? (l(), d("span", Gf, c(y.role), 1)) : m("", !0)
                            ]))), 128))
                          ])) : m("", !0)
                        ], 2)) : m("", !0),
                        r("p", Zf, [
                          A(c(o(F) ? "Replace the token, or" : "Paste a Hub registry token to browse and install private modules.") + " ", 1),
                          o(F) ? (l(), d(J, { key: 0 }, [
                            A("create a new one")
                          ], 64)) : m("", !0),
                          r("a", {
                            href: o(a),
                            target: "_blank",
                            rel: "noopener"
                          }, c(o(F) ? "↗" : "Create one →"), 9, Yf)
                        ]),
                        Fe(r("input", {
                          "onUpdate:modelValue": O[3] || (O[3] = (y) => Ut(v) ? v.value = y : null),
                          type: "password",
                          class: "km-input km-hub-auth-input",
                          placeholder: "wpy_…",
                          autocomplete: "off",
                          onKeyup: O[4] || (O[4] = Zi(
                            //@ts-ignore
                            (...y) => o(M) && o(M)(...y),
                            ["enter"]
                          ))
                        }, null, 544), [
                          [Ln, o(v)]
                        ]),
                        r("div", Xf, [
                          f(o(de), {
                            size: "small",
                            disabled: o(S),
                            onClick: o(M)
                          }, {
                            default: Z(() => [
                              f(o(w), {
                                icon: o(S) ? "tabler:loader-2" : "tabler:device-floppy",
                                class: oe(["km-i", o(S) && "spin"]),
                                "aria-hidden": "true"
                              }, null, 8, ["icon", "class"]),
                              A(" " + c(o(S) ? "Saving…" : o(F) ? "Replace token" : "Save token"), 1)
                            ]),
                            _: 1
                          }, 8, ["disabled", "onClick"]),
                          o(F) ? (l(), se(o(de), {
                            key: 0,
                            size: "small",
                            severity: "secondary",
                            outlined: "",
                            onClick: o(u)
                          }, {
                            default: Z(() => [
                              f(o(w), {
                                icon: "tabler:trash",
                                class: "km-i",
                                "aria-hidden": "true"
                              }),
                              O[20] || (O[20] = A(" Clear ", -1))
                            ]),
                            _: 1
                          }, 8, ["onClick"])) : m("", !0)
                        ])
                      ])
                    ]),
                    _: 1
                  }, 8, ["open", "anchor"])
                ], 512)
              ])
            ]),
            o(Le) ? (l(), d("div", Jf, [
              A(c(o(Le).message) + " ", 1),
              o(Le).code && !o(Le).detail ? (l(), d("code", Qf, "(" + c(o(Le).code) + ")", 1)) : m("", !0),
              o(Le).detail ? (l(), se(Ua, {
                key: 1,
                class: "km-error-details",
                label: "Technical details"
              }, {
                default: Z(() => [
                  A(c(o(Le).detail) + " ", 1),
                  r("code", null, "(" + c(o(Le).code) + ")", 1)
                ]),
                _: 1
              })) : m("", !0),
              o(Le).keeperFirst && o(Be).some((y) => y.component === o(Me) && o(at)(y)?.status === "available") ? (l(), se(o(de), {
                key: 2,
                class: "km-mt",
                size: "small",
                severity: "secondary",
                outlined: "",
                disabled: o(Ke),
                onClick: Nt
              }, {
                default: Z(() => [...O[22] || (O[22] = [
                  A("Update Keeper first", -1)
                ])]),
                _: 1
              }, 8, ["disabled"])) : m("", !0)
            ])) : m("", !0),
            o($) ? (l(), d("div", em, c(o($)), 1)) : m("", !0),
            o(L) ? (l(), d("div", tm, "Your Wippy Hub token is expired.")) : m("", !0),
            o(C) && !(o(C).code === "UNAVAILABLE" && o(Le)?.code === "UNAVAILABLE") && !o(Le)?.message.includes(o(C).message) ? (l(), d("div", nm, c(o(C).message), 1)) : m("", !0),
            o(gt) || o(Pe) ? (l(), d("div", om, [
              f(o(w), {
                icon: "tabler:loader-2",
                class: "km-i spin",
                "aria-hidden": "true"
              }),
              O[23] || (O[23] = A(" Loading modules… ", -1))
            ])) : o(pe).length > 0 ? (l(), d(J, { key: 5 }, [
              o(me).length ? (l(), d("div", im, [
                r("div", am, [
                  f(o(w), {
                    icon: "tabler:flame",
                    class: "km-i km-flame",
                    "aria-hidden": "true"
                  }),
                  O[24] || (O[24] = r("span", { class: "hub-section-title" }, "Most popular", -1)),
                  O[25] || (O[25] = r("span", { class: "hub-section-sub" }, "by downloads", -1))
                ]),
                r("div", sm, [
                  (l(!0), d(J, null, ue(o(me), (y) => (l(), d("button", {
                    key: "f" + o(Vn)(y),
                    class: "feat-card",
                    style: Gt({ "--accent": o(gn)(y) }),
                    onClick: (tt) => o(ke)(y)
                  }, [
                    O[27] || (O[27] = r("span", { class: "feat-strip" }, null, -1)),
                    r("span", rm, [
                      f(o(w), {
                        icon: o(rn)(y),
                        class: "km-i-lg",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"])
                    ]),
                    r("span", dm, [
                      r("span", um, [
                        r("span", cm, c(o(ln)(y)), 1),
                        o(hn)(y) ? (l(), d("span", pm, "app")) : m("", !0),
                        o(bn)(y) ? (l(), d("span", fm, [
                          f(o(w), {
                            icon: "tabler:lock",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          O[26] || (O[26] = A(" private", -1))
                        ])) : m("", !0),
                        y.deprecated ? (l(), d("span", mm, "deprecated")) : m("", !0)
                      ]),
                      r("span", hm, c(o(Mn)(y)), 1),
                      y.description ? (l(), d("span", vm, c(y.description), 1)) : m("", !0),
                      r("span", bm, [
                        r("span", gm, [
                          f(o(w), {
                            icon: "tabler:tag",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          A(" " + c(y.latest_version || "?"), 1)
                        ]),
                        r("span", ym, [
                          f(o(w), {
                            icon: "tabler:download",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          A(" " + c(o(yn)(y.total_downloads)), 1)
                        ]),
                        y.license ? (l(), d("span", {
                          key: 0,
                          class: "meta-pill",
                          title: y.license
                        }, [
                          f(o(w), {
                            icon: "tabler:license",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          A(" " + c(o(Fn)(y.license)), 1)
                        ], 8, km)) : m("", !0)
                      ])
                    ])
                  ], 12, lm))), 128))
                ])
              ])) : m("", !0),
              r("div", {
                class: oe(o(me).length ? "km-mt-sm" : "")
              }, [
                r("div", wm, [
                  f(o(w), {
                    icon: "tabler:apps",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  r("span", Cm, c(o(me).length ? "All modules" : "Available"), 1),
                  r("span", Im, c(o(pe).length) + " available", 1)
                ]),
                r("div", Sm, [
                  (l(!0), d(J, null, ue(o(Ze), (y) => (l(), d("button", {
                    key: o(Vn)(y),
                    class: "mod-card",
                    style: Gt({ "--accent": o(gn)(y) }),
                    onClick: (tt) => o(ke)(y)
                  }, [
                    r("span", _m, [
                      f(o(w), {
                        icon: o(rn)(y),
                        class: "km-i",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"])
                    ]),
                    r("span", xm, [
                      r("span", Om, [
                        r("span", Am, c(o(ln)(y)), 1),
                        r("span", Lm, c(y.latest_version || "—"), 1),
                        o(hn)(y) ? (l(), d("span", Pm, "app")) : m("", !0),
                        o(bn)(y) ? (l(), d("span", Tm, [
                          f(o(w), {
                            icon: "tabler:lock",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          O[28] || (O[28] = A(" private", -1))
                        ])) : m("", !0),
                        y.deprecated ? (l(), d("span", zm, "deprecated")) : m("", !0)
                      ]),
                      r("span", Em, c(o(Mn)(y)), 1),
                      y.description ? (l(), d("span", Mm, c(y.description), 1)) : m("", !0),
                      r("span", Dm, [
                        r("span", Bm, [
                          f(o(w), {
                            icon: "tabler:download",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          A(" " + c(o(yn)(y.total_downloads)), 1)
                        ]),
                        y.favorites_count ? (l(), d("span", Rm, [
                          f(o(w), {
                            icon: "tabler:star",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          A(" " + c(y.favorites_count), 1)
                        ])) : m("", !0),
                        y.license ? (l(), d("span", {
                          key: 1,
                          class: "foot-stat km-dim",
                          title: y.license
                        }, c(o(Fn)(y.license)), 9, Vm)) : m("", !0),
                        y.update_time ? (l(), d("span", Fm, c(o(Un)(y.update_time, { maxUnit: "year" })), 1)) : m("", !0)
                      ])
                    ])
                  ], 12, $m))), 128))
                ])
              ], 2)
            ], 64)) : !o(C) && o($t).length === 0 ? (l(), d("div", Um, [
              f(o(w), {
                icon: "tabler:package-off",
                class: "km-i-xl km-dim km-block",
                "aria-hidden": "true"
              }),
              r("p", Hm, [
                O[29] || (O[29] = A(" No modules tagged ", -1)),
                r("code", Km, c(o(n)), 1),
                O[30] || (O[30] = A(" are published yet. ", -1))
              ])
            ])) : !o(C) && o(ee) ? (l(), d("div", jm, [...O[31] || (O[31] = [
              r("p", { class: "km-muted" }, "No available modules match this filter.", -1)
            ])])) : o(C) ? m("", !0) : (l(), d("div", Nm, [
              f(o(w), {
                icon: "tabler:circle-check",
                class: "km-i-xl km-dim km-block",
                "aria-hidden": "true"
              }),
              r("p", qm, [
                O[32] || (O[32] = A(" All ", -1)),
                r("code", Wm, c(o(n)), 1),
                O[33] || (O[33] = A(" modules are installed — manage them under Installed below. ", -1))
              ])
            ]))
          ]),
          o(ot).length > 0 || o(St) ? (l(), d("section", Gm, [
            r("button", {
              class: "km-collapse-head",
              "aria-expanded": o(it),
              onClick: O[6] || (O[6] = (y) => it.value = !o(it))
            }, [
              f(o(w), {
                icon: o(it) ? "tabler:chevron-down" : "tabler:chevron-right",
                class: "km-i",
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              O[34] || (O[34] = r("span", { class: "km-h2" }, "Installed", -1)),
              r("span", Ym, [
                A(c(o(Te).length), 1),
                o(Te).length !== o(bt) ? (l(), d(J, { key: 0 }, [
                  A(" of " + c(o(bt)), 1)
                ], 64)) : m("", !0),
                A(" module" + c(o(Te).length === 1 ? "" : "s"), 1)
              ]),
              o(z) > 0 && o(z) !== o(bt) ? (l(), d("span", Xm, c(o(V)) + " of " + c(o(z)) + " hub module" + c(o(z) === 1 ? "" : "s"), 1)) : m("", !0),
              o(Be).length ? (l(), d("span", Jm, c(o(Be).length) + " update" + c(o(Be).length === 1 ? "" : "s"), 1)) : m("", !0)
            ], 8, Zm),
            o(it) ? (l(), d(J, { key: 0 }, [
              o(St) ? (l(), d("div", Qm, c(o(St)), 1)) : m("", !0),
              o(ot).length > 0 ? (l(), d("div", eh, [
                Fe(r("input", {
                  "onUpdate:modelValue": O[7] || (O[7] = (y) => Ut(vt) ? vt.value = y : null),
                  class: "km-input km-filter inst-filter",
                  placeholder: "Search installed…",
                  "aria-label": "Search installed modules"
                }, null, 512), [
                  [Ln, o(vt)]
                ]),
                f(o(Pn), {
                  modelValue: o(Ge),
                  "onUpdate:modelValue": O[8] || (O[8] = (y) => Ut(Ge) ? Ge.value = y : null),
                  class: "km-sort",
                  options: [
                    { label: "All installed", value: "all" },
                    { label: "Root only", value: "root" },
                    { label: "Transitive only", value: "transitive" },
                    { label: "Local replacements", value: "local" }
                  ],
                  "option-label": "label",
                  "option-value": "value",
                  "aria-label": "Filter installed modules"
                }, null, 8, ["modelValue"])
              ])) : m("", !0),
              o(Te).length > 0 ? (l(), d("div", th, [
                (l(!0), d(J, null, ue(o(Te), (y) => (l(), d("button", {
                  key: y.id,
                  class: "inst-row",
                  style: Gt({ "--accent": o(_t)(y) }),
                  "aria-label": `Open details for ${y.component}`,
                  onClick: (tt) => o(ke)(y)
                }, [
                  O[36] || (O[36] = r("span", {
                    class: "inst-strip",
                    "aria-hidden": "true"
                  }, null, -1)),
                  r("div", oh, [
                    f(o(w), {
                      icon: o(yt)(y),
                      class: "km-i",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ]),
                  r("div", ih, [
                    r("div", ah, [
                      r("span", sh, c(y.component), 1),
                      o(hn)(o(Ye)(y.component)) ? (l(), d("span", lh, "app")) : m("", !0),
                      r("span", {
                        class: oe(o(Xe)(y) ? "badge-installed kx-tag-caps" : "km-chip")
                      }, c(o(xt)(y)), 3),
                      o(ge)(y) ? (l(), d("span", rh, [
                        f(o(w), {
                          icon: "tabler:lock",
                          class: "km-i-xs",
                          "aria-hidden": "true"
                        }),
                        O[35] || (O[35] = A(" private", -1))
                      ])) : m("", !0),
                      y.source ? (l(), d("span", dh, c(y.source), 1)) : m("", !0),
                      o(at)(y) && o(at)(y)?.status !== "current" ? (l(), d("span", {
                        key: 3,
                        class: oe(["inst-update", o(at)(y)?.status]),
                        title: o(at)(y)?.message || ""
                      }, [
                        f(o(w), {
                          icon: o(jt)(y),
                          class: oe(["km-i-xs", o(Dt)(y) && "spin"]),
                          "aria-hidden": "true"
                        }, null, 8, ["icon", "class"]),
                        A(" " + c(o(dn)(y)), 1)
                      ], 10, uh)) : m("", !0)
                    ]),
                    r("div", ch, [
                      A(c(y.id) + " ", 1),
                      o(kt)(y) ? (l(), d("span", ph, " · " + c(o(kt)(y)), 1)) : m("", !0)
                    ]),
                    o(at)(y)?.message ? (l(), d("div", fh, c(o(at)(y)?.message), 1)) : m("", !0)
                  ]),
                  r("span", mh, c(o(rt)(y)), 1),
                  r("span", hh, c(o(Zt)(y)), 1),
                  r("div", vh, [
                    o(at)(y)?.status === "available" || o(Dt)(y) ? (l(), d("button", {
                      key: 0,
                      ref_for: !0,
                      ref: y.component === o(Me) ? "keeperUpdateButtons" : void 0,
                      class: "km-icon-btn kx-focus-halo",
                      disabled: o(Dt)(y) || o(Ke),
                      "aria-label": `Update ${y.component}`,
                      onClick: An((tt) => o(st)(y), ["stop"])
                    }, [
                      f(o(w), {
                        icon: o(jt)(y),
                        class: oe(["km-i", o(Dt)(y) && "spin"]),
                        "aria-hidden": "true"
                      }, null, 8, ["icon", "class"])
                    ], 8, bh)) : o(Ie)(y) ? (l(), d("button", {
                      key: 1,
                      class: "km-icon-btn",
                      disabled: o(Ke),
                      "aria-label": `Open update planner for ${y.component}`,
                      onClick: An((tt) => o(Bt)(y), ["stop"])
                    }, [
                      f(o(w), {
                        icon: "tabler:refresh-dot",
                        class: "km-i",
                        "aria-hidden": "true"
                      })
                    ], 8, gh)) : (l(), d("button", {
                      key: 2,
                      class: "km-icon-btn",
                      disabled: "",
                      title: o(je)(y),
                      "aria-label": `Cannot update ${y.component}: ${o(je)(y)}`
                    }, [
                      f(o(w), {
                        icon: "tabler:refresh-off",
                        class: "km-i",
                        "aria-hidden": "true"
                      })
                    ], 8, yh)),
                    o(Ot)(y) ? (l(), d("button", {
                      key: 3,
                      class: "km-icon-btn km-danger",
                      "aria-label": `Uninstall ${y.component}`,
                      onClick: An((tt) => o(zt)(y), ["stop"])
                    }, [
                      f(o(w), {
                        icon: "tabler:trash",
                        class: "km-i",
                        "aria-hidden": "true"
                      })
                    ], 8, kh)) : (l(), d("button", {
                      key: 4,
                      class: "km-icon-btn",
                      disabled: "",
                      title: o(Kt)(y),
                      "aria-label": `Cannot uninstall ${y.component}: ${o(Kt)(y)}`
                    }, [
                      f(o(w), {
                        icon: "tabler:trash-off",
                        class: "km-i",
                        "aria-hidden": "true"
                      })
                    ], 8, wh))
                  ]),
                  f(o(w), {
                    icon: "tabler:chevron-right",
                    class: "km-i km-chev",
                    "aria-hidden": "true"
                  })
                ], 12, nh))), 128))
              ])) : o(ot).length > 0 ? (l(), d("div", Ch, [
                f(o(w), {
                  icon: "tabler:filter-off",
                  class: "km-i-xl km-dim km-block",
                  "aria-hidden": "true"
                }),
                O[37] || (O[37] = r("p", { class: "km-muted" }, "No installed modules match this filter.", -1))
              ])) : m("", !0)
            ], 64)) : m("", !0)
          ])) : m("", !0)
        ]))
      ])),
      o(Re) ? (l(), se(Vc, {
        key: 4,
        open: !0,
        mode: o(Re).mode,
        component: o(Re).component,
        version: o(Re).version,
        "current-id": o(Re).currentId,
        "catalog-item": o(Re).catalogItem,
        "installed-dep": o(Re).installedDep,
        onClose: o(Lt),
        onChanged: o(un)
      }, null, 8, ["mode", "component", "version", "current-id", "catalog-item", "installed-dep", "onClose", "onChanged"])) : m("", !0),
      f(o(li), {
        visible: o(ct),
        "onUpdate:visible": O[11] || (O[11] = (y) => Ut(ct) ? ct.value = y : null),
        modal: "",
        closable: !o(Se),
        "dismissable-mask": !o(Se),
        "close-on-escape": !o(Se),
        class: "km-dialog",
        pt: { header: { class: "km-modal-head" }, content: { class: "km-dialog-content" }, footer: { class: "km-modal-foot" } },
        style: { width: "min(560px, calc(100vw - 40px))" }
      }, {
        header: Z(() => [...O[38] || (O[38] = [
          r("span", null, "Uninstall module", -1)
        ])]),
        footer: Z(() => [
          f(o(de), {
            size: "small",
            severity: "secondary",
            text: "",
            disabled: o(Se),
            onClick: O[10] || (O[10] = (y) => ct.value = !1)
          }, {
            default: Z(() => [...O[51] || (O[51] = [
              A("Cancel", -1)
            ])]),
            _: 1
          }, 8, ["disabled"]),
          f(o(de), {
            size: "small",
            severity: "secondary",
            outlined: "",
            disabled: o(Se) || o(Ve),
            onClick: o(Jt)
          }, {
            default: Z(() => [
              f(o(w), {
                icon: o(Ve) ? "tabler:loader-2" : "tabler:eye",
                class: oe(["km-i", o(Ve) && "spin"]),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              O[52] || (O[52] = A(" Preview ", -1))
            ]),
            _: 1
          }, 8, ["disabled", "onClick"]),
          f(o(de), {
            size: "small",
            severity: "danger",
            disabled: !!o(Ne),
            title: o(Ne) || void 0,
            onClick: o(cn)
          }, {
            default: Z(() => [
              f(o(w), {
                icon: o(Se) ? "tabler:loader-2" : "tabler:trash",
                class: oe(["km-i", o(Se) && "spin"]),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              O[53] || (O[53] = A(" Uninstall ", -1))
            ]),
            _: 1
          }, 8, ["disabled", "title", "onClick"])
        ]),
        default: Z(() => [
          r("div", Ih, [
            r("p", Sh, [
              O[39] || (O[39] = A(" Uninstall ", -1)),
              r("code", $h, c(o(Pt)?.component), 1),
              r("span", _h, "(" + c(o(Pt)?.id) + ")", 1)
            ]),
            r("div", null, [
              O[40] || (O[40] = r("label", { class: "km-label" }, "Migration policy", -1)),
              f(o(Pn), {
                modelValue: o(pt),
                "onUpdate:modelValue": O[9] || (O[9] = (y) => Ut(pt) ? pt.value = y : null),
                class: "km-sort km-w-full",
                options: o(i),
                "option-label": "label",
                "option-value": "value",
                "aria-label": "Uninstall migration policy"
              }, null, 8, ["modelValue", "options"]),
              O[41] || (O[41] = r("p", { class: "km-req-desc" }, [
                A("Default "),
                r("code", { class: "km-mono" }, "block"),
                A(". Choose "),
                r("code", { class: "km-mono" }, "down"),
                A(" only if the module's down migrations are safe; data loss is possible.")
              ], -1))
            ]),
            o(Yt) ? (l(), d("div", xh, [
              o(Tt) ? (l(), d("span", Oh, c(o(Tt)), 1)) : m("", !0),
              A(c(o(Yt)) + " ", 1),
              o(Rt).length ? (l(), d("div", Ah, "required by: " + c(o(Rt).join(", ")), 1)) : m("", !0)
            ])) : m("", !0),
            o(et) ? (l(), d("div", Lh, [
              O[42] || (O[42] = r("strong", null, "Uninstall blocked:", -1)),
              A(" " + c(o(et)), 1)
            ])) : m("", !0),
            o(Ve) ? (l(), d("div", Ph, [
              f(o(w), {
                icon: "tabler:loader-2",
                class: "km-i spin km-accent",
                "aria-hidden": "true"
              }),
              O[43] || (O[43] = r("span", { class: "km-grow km-running-label" }, "Previewing uninstall", -1))
            ])) : o(_e) ? (l(), d("div", Th, [
              o(_e).warnings?.length ? (l(), d("div", zh, [
                (l(!0), d(J, null, ue(o(_e).warnings, (y) => (l(), d("div", { key: y }, c(y), 1))), 128))
              ])) : m("", !0),
              o(_e).removed?.length ? (l(), d("div", Eh, [
                O[45] || (O[45] = r("div", { class: "km-preview-title" }, "Removed", -1)),
                (l(!0), d(J, null, ue(o(_e).removed, (y) => (l(), d("div", {
                  key: y.name || y.component,
                  class: "km-preview-row"
                }, [
                  f(o(w), {
                    icon: "tabler:minus",
                    class: "km-i-xs km-danger-fg",
                    "aria-hidden": "true"
                  }),
                  r("span", Mh, c(y.name || y.component), 1),
                  O[44] || (O[44] = r("span", { class: "km-grow" }, null, -1)),
                  r("span", Dh, c(y.version), 1)
                ]))), 128))
              ])) : m("", !0),
              o(_e).kept?.length ? (l(), d("div", Bh, [
                O[47] || (O[47] = r("div", { class: "km-preview-title" }, "Kept, still needed", -1)),
                (l(!0), d(J, null, ue(o(_e).kept, (y) => (l(), d("div", {
                  key: y.name || y.component,
                  class: "km-preview-row"
                }, [
                  f(o(w), {
                    icon: "tabler:lock",
                    class: "km-i-xs km-dim",
                    "aria-hidden": "true"
                  }),
                  r("span", Rh, c(y.name || y.component), 1),
                  O[46] || (O[46] = r("span", { class: "km-grow" }, null, -1)),
                  r("span", Vh, c(y.version), 1)
                ]))), 128))
              ])) : m("", !0),
              o(_e).kept_under_uncertainty?.length ? (l(), d("div", Fh, [
                O[49] || (O[49] = r("div", { class: "km-preview-title" }, "Kept because usage is unclear", -1)),
                (l(!0), d(J, null, ue(o(_e).kept_under_uncertainty, (y) => (l(), d("div", {
                  key: y.name || y.component,
                  class: "km-preview-row"
                }, [
                  f(o(w), {
                    icon: "tabler:help",
                    class: "km-i-xs km-dim",
                    "aria-hidden": "true"
                  }),
                  r("span", Uh, c(y.name || y.component), 1),
                  O[48] || (O[48] = r("span", { class: "km-grow" }, null, -1)),
                  r("span", Hh, c(y.reason || y.version), 1)
                ]))), 128))
              ])) : m("", !0)
            ])) : m("", !0),
            o(Qe).length ? (l(), d("div", Kh, [
              O[50] || (O[50] = r("div", { class: "km-panel-title" }, "Uninstall steps", -1)),
              (l(!0), d(J, null, ue(o(Qe), (y, tt) => (l(), d("div", {
                key: `${y.step}-${tt}`,
                class: oe(["km-ledger-row", y.status === "failed" || y.status === "rollback_failed" ? "km-ledger-bad" : y.status === "rolled_back" ? "km-ledger-warn" : "km-ledger-ok"])
              }, [
                r("span", jh, c(tt + 1), 1),
                r("span", Nh, c(o(Ft)(y)), 1),
                r("span", qh, c(y.status), 1),
                y.message ? (l(), d("span", Wh, c(y.message), 1)) : m("", !0)
              ], 2))), 128))
            ])) : m("", !0),
            o(Se) ? (l(), d("div", Gh, [
              f(o(w), {
                icon: "tabler:loader-2",
                class: "km-i spin km-accent",
                "aria-hidden": "true"
              }),
              r("span", Zh, c(o(Vt)), 1),
              r("span", Yh, c(o(Xt)) + "s", 1)
            ])) : m("", !0)
          ])
        ]),
        _: 1
      }, 8, ["visible", "closable", "dismissable-mask", "close-on-escape"])
    ]));
  }
}), iv = {
  rootComponent: Xh,
  plugins: [Ui]
};
export {
  iv as mountConfig
};
//# sourceMappingURL=lazy-mount-BZQkjHqN.js.map
