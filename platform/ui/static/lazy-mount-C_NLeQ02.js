import { s as Ue, a as we, B as ge, b as At, O as Dt, Y as Bt, C as Pt, c as vt, P as mn, I as Et, D as Rt, x as ke, d as Ie, f as me, z as Kt, e as _e, R as Oe, T as Le, g as bn, F as yn, M as mt, k as wn, h as kn, i as ce, v as In, S as Sn, L as Cn, j as On, $ as Ln, J as xn, p as ye, m as $n, n as Vn } from "./wc-runtime-BwVTjJRc.js";
import { defineComponent as ot, ref as R, onMounted as _t, watch as qe, onBeforeUnmount as jt, openBlock as c, createElementBlock as h, resolveComponent as re, mergeProps as y, createCommentVNode as H, createVNode as C, withCtx as he, Transition as Ut, createElementVNode as l, computed as J, renderSlot as K, Fragment as Q, renderList as fe, resolveDirective as zn, createTextVNode as A, toDisplayString as P, normalizeClass as ee, createBlock as se, resolveDynamicComponent as bt, normalizeProps as Mn, createSlots as Tn, withDirectives as Ve, withModifiers as pe, useModel as Hn, unref as s, mergeModels as Fn, vModelText as yt } from "vue";
import { Icon as z } from "@iconify/vue";
import { loadByTagName as An, host as Re, on as Dn, api as wt } from "@wippy-fe/proxy";
import { l as Bn, a as Pn, u as En } from "./useAppearanceBranding-C4DDkyGT.js";
import Rn from "markdown-it";
const xe = "data-kx-cut-title";
function Kn(t) {
  return t.scrollWidth > t.clientWidth + 1 ? !0 : t.scrollHeight > t.clientHeight + 1;
}
function Xe(t, e) {
  const n = (e ?? t.textContent ?? "").replace(/\s+/g, " ").trim();
  if (n && Kn(t))
    t.hasAttribute(xe) || t.setAttribute(xe, t.getAttribute("title") ?? ""), t.setAttribute("title", n);
  else if (t.hasAttribute(xe)) {
    const i = t.getAttribute(xe) ?? "";
    i ? t.setAttribute("title", i) : t.removeAttribute("title"), t.removeAttribute(xe);
  }
}
const kt = {
  mounted(t, e) {
    const n = { observer: null, text: e.value };
    t.__kxCut = n, typeof ResizeObserver < "u" && (n.observer = new ResizeObserver(() => Xe(t, n.text)), n.observer.observe(t)), Xe(t, n.text);
  },
  updated(t, e) {
    const n = t.__kxCut;
    n && (n.text = e.value), Xe(t, e.value);
  },
  unmounted(t) {
    t.__kxCut?.observer?.disconnect(), delete t.__kxCut;
  }
}, It = /* @__PURE__ */ ot({
  __name: "IconField",
  props: {
    modelValue: {},
    fallback: {}
  },
  emits: ["update:modelValue"],
  setup(t, { emit: e }) {
    const n = t, i = e, r = R(null);
    let o = null;
    function d(v) {
      i("update:modelValue", v.detail || "");
    }
    async function u() {
      if (r.value) {
        o && o.removeEventListener("select", d), r.value.innerHTML = "";
        try {
          customElements.get("wc-icon-picker") || await An("wc-icon-picker", { timeoutMs: 8e3 });
        } catch {
        }
        r.value && (o = document.createElement("wc-icon-picker"), o.setAttribute("value", n.modelValue || ""), n.fallback && o.setAttribute("fallback", n.fallback), o.addEventListener("select", d), r.value.appendChild(o));
      }
    }
    return _t(u), qe(() => n.modelValue, (v) => {
      o && o.getAttribute("value") !== v && o.setAttribute("value", v || "");
    }), jt(() => {
      o && o.removeEventListener("select", d);
    }), (v, k) => (c(), h("div", {
      ref_key: "host",
      ref: r,
      class: "wc-iconfield"
    }, null, 512));
  }
});
var rt = {
  name: "BaseEditableHolder",
  extends: Ue,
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
      handler: function(e) {
        this.d_value = e;
      }
    },
    defaultValue: function(e) {
      this.d_value = e;
    },
    $formName: {
      immediate: !0,
      handler: function(e) {
        var n, i;
        this.formField = ((n = this.$pcForm) === null || n === void 0 || (i = n.register) === null || i === void 0 ? void 0 : i.call(n, e, this.$formControl)) || {};
      }
    },
    $formControl: {
      immediate: !0,
      handler: function(e) {
        var n, i;
        this.formField = ((n = this.$pcForm) === null || n === void 0 || (i = n.register) === null || i === void 0 ? void 0 : i.call(n, this.$formName, e)) || {};
      }
    },
    $formDefaultValue: {
      immediate: !0,
      handler: function(e) {
        this.d_value !== e && (this.d_value = e);
      }
    },
    $formValue: {
      immediate: !1,
      handler: function(e) {
        var n;
        (n = this.$pcForm) !== null && n !== void 0 && n.getFieldState(this.$formName) && e !== this.d_value && (this.d_value = e);
      }
    }
  },
  formField: {},
  methods: {
    writeValue: function(e, n) {
      var i, r;
      this.controlled && (this.d_value = e, this.$emit("update:modelValue", e)), this.$emit("value-change", e), (i = (r = this.formField).onChange) === null || i === void 0 || i.call(r, {
        originalEvent: n,
        value: e
      });
    },
    // @todo move to @primeuix/utils
    findNonEmpty: function() {
      for (var e = arguments.length, n = new Array(e), i = 0; i < e; i++)
        n[i] = arguments[i];
      return n.find(we);
    }
  },
  computed: {
    $filled: function() {
      return we(this.d_value);
    },
    $invalid: function() {
      var e, n;
      return !this.$formNovalidate && this.findNonEmpty(this.invalid, (e = this.$pcFormField) === null || e === void 0 || (e = e.$field) === null || e === void 0 ? void 0 : e.invalid, (n = this.$pcForm) === null || n === void 0 || (n = n.getFieldState(this.$formName)) === null || n === void 0 ? void 0 : n.invalid);
    },
    $formName: function() {
      var e;
      return this.$formNovalidate ? void 0 : this.name || ((e = this.$formControl) === null || e === void 0 ? void 0 : e.name);
    },
    $formControl: function() {
      var e;
      return this.formControl || ((e = this.$pcFormField) === null || e === void 0 ? void 0 : e.formControl);
    },
    $formNovalidate: function() {
      var e;
      return (e = this.$formControl) === null || e === void 0 ? void 0 : e.novalidate;
    },
    $formDefaultValue: function() {
      var e, n;
      return this.findNonEmpty(this.d_value, (e = this.$pcFormField) === null || e === void 0 ? void 0 : e.initialValue, (n = this.$pcForm) === null || n === void 0 || (n = n.initialValues) === null || n === void 0 ? void 0 : n[this.$formName]);
    },
    $formValue: function() {
      var e, n;
      return this.findNonEmpty((e = this.$pcFormField) === null || e === void 0 || (e = e.$field) === null || e === void 0 ? void 0 : e.value, (n = this.$pcForm) === null || n === void 0 || (n = n.getFieldState(this.$formName)) === null || n === void 0 ? void 0 : n.value);
    },
    controlled: function() {
      return this.$inProps.hasOwnProperty("modelValue") || !this.$inProps.hasOwnProperty("modelValue") && !this.$inProps.hasOwnProperty("defaultValue");
    },
    // @deprecated use $filled instead
    filled: function() {
      return this.$filled;
    }
  }
}, _n = `
    .p-colorpicker {
        display: inline-block;
        position: relative;
    }

    .p-colorpicker-dragging {
        cursor: pointer;
    }

    .p-colorpicker-preview {
        width: dt('colorpicker.preview.width');
        height: dt('colorpicker.preview.height');
        padding: 0;
        border: 0 none;
        border-radius: dt('colorpicker.preview.border.radius');
        transition:
            background dt('colorpicker.transition.duration'),
            color dt('colorpicker.transition.duration'),
            border-color dt('colorpicker.transition.duration'),
            outline-color dt('colorpicker.transition.duration'),
            box-shadow dt('colorpicker.transition.duration');
        outline-color: transparent;
        cursor: pointer;
    }

    .p-colorpicker-preview:enabled:focus-visible {
        border-color: dt('colorpicker.preview.focus.border.color');
        box-shadow: dt('colorpicker.preview.focus.ring.shadow');
        outline: dt('colorpicker.preview.focus.ring.width') dt('colorpicker.preview.focus.ring.style') dt('colorpicker.preview.focus.ring.color');
        outline-offset: dt('colorpicker.preview.focus.ring.offset');
    }

    .p-colorpicker-panel {
        background: dt('colorpicker.panel.background');
        border: 1px solid dt('colorpicker.panel.border.color');
        border-radius: dt('colorpicker.panel.border.radius');
        box-shadow: dt('colorpicker.panel.shadow');
        width: 193px;
        height: 166px;
        position: absolute;
        top: 0;
        left: 0;
    }

    .p-colorpicker-panel-inline {
        box-shadow: none;
        position: static;
    }

    .p-colorpicker-content {
        position: relative;
    }

    .p-colorpicker-color-selector {
        width: 150px;
        height: 150px;
        inset-block-start: 8px;
        inset-inline-start: 8px;
        position: absolute;
    }

    .p-colorpicker-color-background {
        width: 100%;
        height: 100%;
        background: linear-gradient(to top, #000 0%, rgba(0, 0, 0, 0) 100%), linear-gradient(to right, #fff 0%, rgba(255, 255, 255, 0) 100%);
    }

    .p-colorpicker-color-handle {
        position: absolute;
        inset-block-start: 0px;
        inset-inline-start: 150px;
        border-radius: 100%;
        width: 10px;
        height: 10px;
        border-width: 1px;
        border-style: solid;
        margin: -5px 0 0 -5px;
        cursor: pointer;
        opacity: 0.85;
        border-color: dt('colorpicker.handle.color');
    }

    .p-colorpicker-hue {
        width: 17px;
        height: 150px;
        inset-block-start: 8px;
        inset-inline-start: 167px;
        position: absolute;
        opacity: 0.85;
        background: linear-gradient(0deg, red 0, #ff0 17%, #0f0 33%, #0ff 50%, #00f 67%, #f0f 83%, red);
    }

    .p-colorpicker-hue-handle {
        position: absolute;
        inset-block-start: 150px;
        inset-inline-start: 0px;
        width: 21px;
        margin-inline-start: -2px;
        margin-block-start: -5px;
        height: 10px;
        border-width: 2px;
        border-style: solid;
        opacity: 0.85;
        cursor: pointer;
        border-color: dt('colorpicker.handle.color');
    }
`, jn = {
  root: "p-colorpicker p-component",
  preview: function(e) {
    var n = e.props;
    return ["p-colorpicker-preview", {
      "p-disabled": n.disabled
    }];
  },
  panel: function(e) {
    var n = e.instance, i = e.props;
    return ["p-colorpicker-panel", {
      "p-colorpicker-panel-inline": i.inline,
      "p-disabled": i.disabled,
      "p-invalid": n.$invalid
    }];
  },
  colorSelector: "p-colorpicker-color-selector",
  colorBackground: "p-colorpicker-color-background",
  colorHandle: "p-colorpicker-color-handle",
  hue: "p-colorpicker-hue",
  hueHandle: "p-colorpicker-hue-handle"
}, Un = ge.extend({
  name: "colorpicker",
  style: _n,
  classes: jn
}), Nn = {
  name: "BaseColorPicker",
  extends: rt,
  props: {
    defaultColor: {
      type: null,
      default: "ff0000"
    },
    inline: {
      type: Boolean,
      default: !1
    },
    format: {
      type: String,
      default: "hex"
    },
    tabindex: {
      type: String,
      default: null
    },
    autoZIndex: {
      type: Boolean,
      default: !0
    },
    baseZIndex: {
      type: Number,
      default: 0
    },
    appendTo: {
      type: [String, Object],
      default: "body"
    },
    inputId: {
      type: String,
      default: null
    },
    panelClass: null,
    overlayClass: null
  },
  style: Un,
  provide: function() {
    return {
      $pcColorPicker: this,
      $parentInstance: this
    };
  }
}, Nt = {
  name: "ColorPicker",
  extends: Nn,
  inheritAttrs: !1,
  emits: ["change", "show", "hide"],
  data: function() {
    return {
      overlayVisible: !1
    };
  },
  hsbValue: null,
  localHue: null,
  outsideClickListener: null,
  documentMouseMoveListener: null,
  documentMouseUpListener: null,
  scrollHandler: null,
  resizeListener: null,
  hueDragging: null,
  colorDragging: null,
  selfUpdate: null,
  picker: null,
  colorSelector: null,
  colorHandle: null,
  hueView: null,
  hueHandle: null,
  watch: {
    modelValue: {
      immediate: !0,
      handler: function(e) {
        this.hsbValue = this.toHSB(e), this.selfUpdate ? this.selfUpdate = !1 : this.updateUI();
      }
    }
  },
  beforeUnmount: function() {
    this.unbindOutsideClickListener(), this.unbindDragListeners(), this.unbindResizeListener(), this.scrollHandler && (this.scrollHandler.destroy(), this.scrollHandler = null), this.picker && this.autoZIndex && ke.clear(this.picker), this.clearRefs();
  },
  mounted: function() {
    this.updateUI();
  },
  methods: {
    pickColor: function(e) {
      var n = this.colorSelector.getBoundingClientRect(), i = n.top + (window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0), r = n.left + document.body.scrollLeft, o = Math.floor(100 * Math.max(0, Math.min(150, (e.pageX || e.changedTouches[0].pageX) - r)) / 150), d = Math.floor(100 * (150 - Math.max(0, Math.min(150, (e.pageY || e.changedTouches[0].pageY) - i))) / 150);
      this.hsbValue = this.validateHSB({
        h: this.localHue,
        s: o,
        b: d
      }), this.selfUpdate = !0, this.updateColorHandle(), this.updateInput(), this.updateModel(e);
    },
    pickHue: function(e) {
      var n = this.hueView.getBoundingClientRect().top + (window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0);
      this.localHue = Math.floor(360 * (150 - Math.max(0, Math.min(150, (e.pageY || e.changedTouches[0].pageY) - n))) / 150), this.hsbValue = this.validateHSB({
        h: this.localHue,
        s: this.hsbValue.s,
        b: this.hsbValue.b
      }), this.selfUpdate = !0, this.updateColorSelector(), this.updateHue(), this.updateModel(e), this.updateInput();
    },
    updateModel: function(e) {
      var n = this.d_value;
      switch (this.format) {
        case "hex":
          n = this.HSBtoHEX(this.hsbValue);
          break;
        case "rgb":
          n = this.HSBtoRGB(this.hsbValue);
          break;
        case "hsb":
          n = this.hsbValue;
          break;
      }
      this.writeValue(n, e), this.$emit("change", {
        event: e,
        value: n
      });
    },
    updateColorSelector: function() {
      if (this.colorSelector) {
        var e = this.validateHSB({
          h: this.hsbValue.h,
          s: 100,
          b: 100
        });
        this.colorSelector.style.backgroundColor = "#" + this.HSBtoHEX(e);
      }
    },
    updateColorHandle: function() {
      this.colorHandle && (this.colorHandle.style.left = Math.floor(150 * this.hsbValue.s / 100) + "px", this.colorHandle.style.top = Math.floor(150 * (100 - this.hsbValue.b) / 100) + "px");
    },
    updateHue: function() {
      this.hueHandle && (this.hueHandle.style.top = Math.floor(150 - 150 * this.hsbValue.h / 360) + "px");
    },
    updateInput: function() {
      this.$refs.input && (this.$refs.input.style.backgroundColor = "#" + this.HSBtoHEX(this.hsbValue));
    },
    updateUI: function() {
      this.updateHue(), this.updateColorHandle(), this.updateInput(), this.updateColorSelector();
    },
    validateHSB: function(e) {
      return {
        h: Math.min(360, Math.max(0, e.h)),
        s: Math.min(100, Math.max(0, e.s)),
        b: Math.min(100, Math.max(0, e.b))
      };
    },
    validateRGB: function(e) {
      return {
        r: Math.min(255, Math.max(0, e.r)),
        g: Math.min(255, Math.max(0, e.g)),
        b: Math.min(255, Math.max(0, e.b))
      };
    },
    validateHEX: function(e) {
      var n = 6 - e.length;
      if (n > 0) {
        for (var i = [], r = 0; r < n; r++)
          i.push("0");
        i.push(e), e = i.join("");
      }
      return e;
    },
    HEXtoRGB: function(e) {
      var n = parseInt(e.indexOf("#") > -1 ? e.substring(1) : e, 16);
      return {
        r: n >> 16,
        g: (n & 65280) >> 8,
        b: n & 255
      };
    },
    HEXtoHSB: function(e) {
      return this.RGBtoHSB(this.HEXtoRGB(e));
    },
    RGBtoHSB: function(e) {
      var n = {
        h: 0,
        s: 0,
        b: 0
      }, i = Math.min(e.r, e.g, e.b), r = Math.max(e.r, e.g, e.b), o = r - i;
      return n.b = r, n.s = r !== 0 ? 255 * o / r : 0, n.s !== 0 ? e.r === r ? n.h = (e.g - e.b) / o : e.g === r ? n.h = 2 + (e.b - e.r) / o : n.h = 4 + (e.r - e.g) / o : n.h = -1, n.h *= 60, n.h < 0 && (n.h += 360), n.s *= 100 / 255, n.b *= 100 / 255, n;
    },
    HSBtoRGB: function(e) {
      var n = {
        r: null,
        g: null,
        b: null
      }, i = Math.round(e.h), r = Math.round(e.s * 255 / 100), o = Math.round(e.b * 255 / 100);
      if (r === 0)
        n = {
          r: o,
          g: o,
          b: o
        };
      else {
        var d = o, u = (255 - r) * o / 255, v = (d - u) * (i % 60) / 60;
        i === 360 && (i = 0), i < 60 ? (n.r = d, n.b = u, n.g = u + v) : i < 120 ? (n.g = d, n.b = u, n.r = d - v) : i < 180 ? (n.g = d, n.r = u, n.b = u + v) : i < 240 ? (n.b = d, n.r = u, n.g = d - v) : i < 300 ? (n.b = d, n.g = u, n.r = u + v) : i < 360 ? (n.r = d, n.g = u, n.b = d - v) : (n.r = 0, n.g = 0, n.b = 0);
      }
      return {
        r: Math.round(n.r),
        g: Math.round(n.g),
        b: Math.round(n.b)
      };
    },
    RGBtoHEX: function(e) {
      var n = [e.r.toString(16), e.g.toString(16), e.b.toString(16)];
      for (var i in n)
        n[i].length === 1 && (n[i] = "0" + n[i]);
      return n.join("");
    },
    HSBtoHEX: function(e) {
      return this.RGBtoHEX(this.HSBtoRGB(e));
    },
    toHSB: function(e) {
      var n;
      if (e)
        switch (this.format) {
          case "hex":
            n = this.HEXtoHSB(e);
            break;
          case "rgb":
            n = this.RGBtoHSB(e);
            break;
          case "hsb":
            n = e;
            break;
        }
      else
        n = this.HEXtoHSB(this.defaultColor);
      return n.s === 0 || n.b === 0 ? n.h = this.localHue : this.localHue = n.h, n;
    },
    onOverlayEnter: function(e) {
      this.updateUI(), this.alignOverlay(), this.bindOutsideClickListener(), this.bindScrollListener(), this.bindResizeListener(), this.autoZIndex && ke.set("overlay", e, this.baseZIndex || this.$primevue.config.zIndex.overlay), this.$attrSelector && e.setAttribute(this.$attrSelector, ""), this.$emit("show");
    },
    onOverlayLeave: function() {
      this.unbindOutsideClickListener(), this.unbindScrollListener(), this.unbindResizeListener(), this.clearRefs(), this.$emit("hide");
    },
    onOverlayAfterLeave: function(e) {
      this.autoZIndex && ke.clear(e);
    },
    alignOverlay: function() {
      this.appendTo === "self" ? Et(this.picker, this.$refs.input) : Rt(this.picker, this.$refs.input);
    },
    onInputClick: function() {
      this.disabled || (this.overlayVisible = !this.overlayVisible);
    },
    onInputKeydown: function(e) {
      switch (e.code) {
        case "Space":
          this.overlayVisible = !this.overlayVisible, e.preventDefault();
          break;
        case "Escape":
        case "Tab":
          this.overlayVisible = !1;
          break;
      }
    },
    onInputBlur: function(e) {
      var n, i;
      (n = (i = this.formField).onBlur) === null || n === void 0 || n.call(i);
    },
    onColorMousedown: function(e) {
      this.disabled || (this.bindDragListeners(), this.onColorDragStart(e));
    },
    onColorDragStart: function(e) {
      this.disabled || (this.colorDragging = !0, this.pickColor(e), this.$el.setAttribute("p-colorpicker-dragging", "true"), !this.isUnstyled && vt(this.$el, "p-colorpicker-dragging"), e.preventDefault());
    },
    onDrag: function(e) {
      this.colorDragging && (this.pickColor(e), e.preventDefault()), this.hueDragging && (this.pickHue(e), e.preventDefault());
    },
    onDragEnd: function() {
      this.colorDragging = !1, this.hueDragging = !1, this.$el.setAttribute("p-colorpicker-dragging", "false"), !this.isUnstyled && mn(this.$el, "p-colorpicker-dragging"), this.unbindDragListeners();
    },
    onHueMousedown: function(e) {
      this.disabled || (this.bindDragListeners(), this.onHueDragStart(e));
    },
    onHueDragStart: function(e) {
      this.disabled || (this.hueDragging = !0, this.pickHue(e), !this.isUnstyled && vt(this.$el, "p-colorpicker-dragging"), e.preventDefault());
    },
    isInputClicked: function(e) {
      return this.$refs.input && this.$refs.input.isSameNode(e.target);
    },
    bindDragListeners: function() {
      this.bindDocumentMouseMoveListener(), this.bindDocumentMouseUpListener();
    },
    unbindDragListeners: function() {
      this.unbindDocumentMouseMoveListener(), this.unbindDocumentMouseUpListener();
    },
    bindOutsideClickListener: function() {
      var e = this;
      this.outsideClickListener || (this.outsideClickListener = function(n) {
        e.overlayVisible && e.picker && !e.picker.contains(n.target) && !e.isInputClicked(n) && (e.overlayVisible = !1);
      }, document.addEventListener("click", this.outsideClickListener, !0));
    },
    unbindOutsideClickListener: function() {
      this.outsideClickListener && (document.removeEventListener("click", this.outsideClickListener, !0), this.outsideClickListener = null);
    },
    bindScrollListener: function() {
      var e = this;
      this.scrollHandler || (this.scrollHandler = new Pt(this.$refs.container, function() {
        e.overlayVisible && (e.overlayVisible = !1);
      })), this.scrollHandler.bindScrollListener();
    },
    unbindScrollListener: function() {
      this.scrollHandler && this.scrollHandler.unbindScrollListener();
    },
    bindResizeListener: function() {
      var e = this;
      this.resizeListener || (this.resizeListener = function() {
        e.overlayVisible && !Bt() && (e.overlayVisible = !1);
      }, window.addEventListener("resize", this.resizeListener));
    },
    unbindResizeListener: function() {
      this.resizeListener && (window.removeEventListener("resize", this.resizeListener), this.resizeListener = null);
    },
    bindDocumentMouseMoveListener: function() {
      this.documentMouseMoveListener || (this.documentMouseMoveListener = this.onDrag.bind(this), document.addEventListener("mousemove", this.documentMouseMoveListener));
    },
    unbindDocumentMouseMoveListener: function() {
      this.documentMouseMoveListener && (document.removeEventListener("mousemove", this.documentMouseMoveListener), this.documentMouseMoveListener = null);
    },
    bindDocumentMouseUpListener: function() {
      this.documentMouseUpListener || (this.documentMouseUpListener = this.onDragEnd.bind(this), document.addEventListener("mouseup", this.documentMouseUpListener));
    },
    unbindDocumentMouseUpListener: function() {
      this.documentMouseUpListener && (document.removeEventListener("mouseup", this.documentMouseUpListener), this.documentMouseUpListener = null);
    },
    pickerRef: function(e) {
      this.picker = e;
    },
    colorSelectorRef: function(e) {
      this.colorSelector = e;
    },
    colorHandleRef: function(e) {
      this.colorHandle = e;
    },
    hueViewRef: function(e) {
      this.hueView = e;
    },
    hueHandleRef: function(e) {
      this.hueHandle = e;
    },
    clearRefs: function() {
      this.picker = null, this.colorSelector = null, this.colorHandle = null, this.hueView = null, this.hueHandle = null;
    },
    onOverlayClick: function(e) {
      Dt.emit("overlay-click", {
        originalEvent: e,
        target: this.$el
      });
    }
  },
  components: {
    Portal: At
  }
};
function Me(t) {
  "@babel/helpers - typeof";
  return Me = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Me(t);
}
function St(t, e) {
  var n = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var i = Object.getOwnPropertySymbols(t);
    e && (i = i.filter(function(r) {
      return Object.getOwnPropertyDescriptor(t, r).enumerable;
    })), n.push.apply(n, i);
  }
  return n;
}
function Ct(t) {
  for (var e = 1; e < arguments.length; e++) {
    var n = arguments[e] != null ? arguments[e] : {};
    e % 2 ? St(Object(n), !0).forEach(function(i) {
      Gn(t, i, n[i]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : St(Object(n)).forEach(function(i) {
      Object.defineProperty(t, i, Object.getOwnPropertyDescriptor(n, i));
    });
  }
  return t;
}
function Gn(t, e, n) {
  return (e = Wn(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function Wn(t) {
  var e = Xn(t, "string");
  return Me(e) == "symbol" ? e : e + "";
}
function Xn(t, e) {
  if (Me(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var i = n.call(t, e);
    if (Me(i) != "object") return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var qn = ["id", "tabindex", "disabled"];
function Zn(t, e, n, i, r, o) {
  var d = re("Portal");
  return c(), h("div", y({
    ref: "container",
    class: t.cx("root")
  }, t.ptmi("root")), [t.inline ? H("", !0) : (c(), h("input", y({
    key: 0,
    ref: "input",
    id: t.inputId,
    type: "text",
    class: t.cx("preview"),
    readonly: "",
    tabindex: t.tabindex,
    disabled: t.disabled,
    onClick: e[0] || (e[0] = function() {
      return o.onInputClick && o.onInputClick.apply(o, arguments);
    }),
    onKeydown: e[1] || (e[1] = function() {
      return o.onInputKeydown && o.onInputKeydown.apply(o, arguments);
    }),
    onBlur: e[2] || (e[2] = function() {
      return o.onInputBlur && o.onInputBlur.apply(o, arguments);
    })
  }, t.ptm("preview")), null, 16, qn)), C(d, {
    appendTo: t.appendTo,
    disabled: t.inline
  }, {
    default: he(function() {
      return [C(Ut, y({
        name: "p-anchored-overlay",
        onEnter: o.onOverlayEnter,
        onLeave: o.onOverlayLeave,
        onAfterLeave: o.onOverlayAfterLeave
      }, t.ptm("transition")), {
        default: he(function() {
          return [t.inline || r.overlayVisible ? (c(), h("div", y({
            key: 0,
            ref: o.pickerRef,
            class: [t.cx("panel"), t.panelClass, t.overlayClass],
            onClick: e[11] || (e[11] = function() {
              return o.onOverlayClick && o.onOverlayClick.apply(o, arguments);
            })
          }, Ct(Ct({}, t.ptm("panel")), t.ptm("overlay"))), [l("div", y({
            class: t.cx("content")
          }, t.ptm("content")), [l("div", y({
            ref: o.colorSelectorRef,
            class: t.cx("colorSelector"),
            onMousedown: e[3] || (e[3] = function(u) {
              return o.onColorMousedown(u);
            }),
            onTouchstart: e[4] || (e[4] = function(u) {
              return o.onColorDragStart(u);
            }),
            onTouchmove: e[5] || (e[5] = function(u) {
              return o.onDrag(u);
            }),
            onTouchend: e[6] || (e[6] = function(u) {
              return o.onDragEnd();
            })
          }, t.ptm("colorSelector")), [l("div", y({
            class: t.cx("colorBackground")
          }, t.ptm("colorBackground")), [l("div", y({
            ref: o.colorHandleRef,
            class: t.cx("colorHandle")
          }, t.ptm("colorHandle")), null, 16)], 16)], 16), l("div", y({
            ref: o.hueViewRef,
            class: t.cx("hue"),
            onMousedown: e[7] || (e[7] = function(u) {
              return o.onHueMousedown(u);
            }),
            onTouchstart: e[8] || (e[8] = function(u) {
              return o.onHueDragStart(u);
            }),
            onTouchmove: e[9] || (e[9] = function(u) {
              return o.onDrag(u);
            }),
            onTouchend: e[10] || (e[10] = function(u) {
              return o.onDragEnd();
            })
          }, t.ptm("hue")), [l("div", y({
            ref: o.hueHandleRef,
            class: t.cx("hueHandle")
          }, t.ptm("hueHandle")), null, 16)], 16)], 16)], 16)) : H("", !0)];
        }),
        _: 1
      }, 16, ["onEnter", "onLeave", "onAfterLeave"])];
    }),
    _: 1
  }, 8, ["appendTo", "disabled"])], 16);
}
Nt.render = Zn;
const Ot = "#d63a22", lt = "--p-primary";
function Yn(t) {
  const e = /^rgba?\(([^)]+)\)/i.exec((t || "").trim());
  if (!e) return null;
  const n = e[1].split(",").map((r) => parseFloat(r.trim()));
  if (n.length < 3 || n.slice(0, 3).some((r) => Number.isNaN(r))) return null;
  const i = (r) => Math.max(0, Math.min(255, Math.round(r))).toString(16).padStart(2, "0");
  return `#${i(n[0])}${i(n[1])}${i(n[2])}`;
}
function at(t) {
  let e = (t || "").trim().replace(/^#/, "");
  return e.length === 3 && (e = e[0] + e[0] + e[1] + e[1] + e[2] + e[2]), /^[0-9a-fA-F]{6}$/.test(e) ? `#${e.toLowerCase()}` : null;
}
function Lt(t) {
  const e = at(t);
  if (!e) return null;
  const n = e.slice(1);
  return {
    r: parseInt(n.slice(0, 2), 16),
    g: parseInt(n.slice(2, 4), 16),
    b: parseInt(n.slice(4, 6), 16)
  };
}
function Ze(t, e) {
  const n = at(t);
  if (!n) return "";
  const i = `${lt}: ${n};`;
  return e === ":host" ? `:host { ${i} }` : [
    `:root { ${i} }`,
    `@media (prefers-color-scheme: dark) { :root:not(.w-theme-light) { ${i} } }`,
    `:root.w-theme-dark, .w-theme-dark { ${i} }`,
    `@media (prefers-color-scheme: light) { :root:not(.w-theme-dark) { ${i} } }`,
    `:root.w-theme-light, .w-theme-light { ${i} }`
  ].join(`
`);
}
function Jn(t, e) {
  if (!t || typeof t != "object") return "";
  const n = t[lt];
  return typeof n == "string" ? Ze(n, e) : "";
}
const Qn = { r: 255, g: 255, b: 255 }, ei = { r: 12, g: 14, b: 18 }, ti = 2, ni = 2;
function xt(t) {
  const e = (n) => {
    const i = n / 255;
    return i <= 0.03928 ? i / 12.92 : Math.pow((i + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * e(t.r) + 0.7152 * e(t.g) + 0.0722 * e(t.b);
}
function $t(t, e) {
  const n = xt(t), i = xt(e);
  return (Math.max(n, i) + 0.05) / (Math.min(n, i) + 0.05);
}
function ii(t, e = typeof document < "u" ? document : void 0) {
  const n = at(t);
  if (!n) return null;
  if (!e || !e.body || !e.defaultView) return Lt(n);
  const i = e.createElement("span");
  i.style.setProperty(lt, n), i.style.color = "var(--p-primary-color)", i.style.display = "none", e.body.appendChild(i);
  const r = e.defaultView.getComputedStyle(i).color;
  return i.remove(), Lt(Yn(r) || n);
}
function oi(t) {
  const e = ii(t);
  if (!e) return null;
  const n = $t(e, Qn), i = $t(e, ei), r = n >= ti, o = i >= ni;
  let d = "";
  return !r && !o ? d = "This tone is too low-contrast - buttons and accents would be unreadable in both light and dark mode." : r ? o || (d = "This tone is too dark - accents would be invisible against the dark background.") : d = "This tone is too light - white button text and accents would be unreadable in light mode.", { ok: r && o, onLight: n, onDark: i, reason: d };
}
function ri({ items: t, categories: e, overrides: n, home: i }) {
  const r = (f) => f.route_name || f.id;
  function o(f, p) {
    const S = r(f), N = { ...n.value[S] || {} };
    for (const [ne, ie] of Object.entries(p))
      ie === void 0 || ie === "" ? delete N[ne] : N[ne] = ie;
    n.value = { ...n.value, [S]: N };
  }
  function d(f, p) {
    o(f, { hidden: p || void 0 }), f.hidden = p;
  }
  function u(f, p) {
    o(f, { category: p }), f.category = p;
  }
  function v(f, p) {
    o(f, { order: p }), f.order = p;
  }
  function k(f, p) {
    const S = p.replace(/^\s+/, "");
    f.label = S, o(f, { label: S || void 0 });
  }
  function w(f, p) {
    const S = (p || "").trim();
    f.icon = S, o(f, { icon: S || void 0 });
  }
  function $(f) {
    const p = n.value[r(f)];
    return !!p && (p.label !== void 0 || p.icon !== void 0);
  }
  const I = J(() => [...e.value].sort((f, p) => f.order - p.order));
  function m(f) {
    return t.value.filter((p) => !p.hidden && (p.category || "") === f).sort((p, S) => p.order - S.order || p.label.localeCompare(S.label));
  }
  const g = J(() => {
    const f = [];
    f.push({ key: "", label: "Ungrouped", real: !1 });
    for (const S of I.value) f.push({ key: S.key, label: S.label || S.key, real: !0 });
    const p = /* @__PURE__ */ new Set(["", ...e.value.map((S) => S.key)]);
    for (const S of t.value)
      S.category && !p.has(S.category) && (p.add(S.category), f.push({ key: S.category, label: S.category, real: !1 }));
    return f;
  }), E = J(() => t.value.filter((f) => f.hidden)), M = (f) => e.value.find((p) => p.key === f), L = R(null), _ = R(null), j = R(null), O = (f) => t.value.find((p) => p.id === f);
  function X(f, p) {
    L.value = f.id, p.dataTransfer && (p.dataTransfer.effectAllowed = "move", p.dataTransfer.setData("text/plain", f.id));
  }
  function D() {
    L.value = null, _.value = null, j.value = null;
  }
  function T(f) {
    const p = L.value ? O(L.value) : null;
    if (!p || p.id === f.id) return D();
    const S = f.category || "", N = m(S).filter((ie) => ie.id !== p.id), ne = N.indexOf(f);
    N.splice(ne < 0 ? N.length : ne, 0, p), u(p, S), N.forEach((ie, de) => v(ie, de * 10)), D();
  }
  function F(f) {
    const p = L.value ? O(L.value) : null;
    if (!p) return D();
    const S = m(f).filter((N) => N.id !== p.id);
    S.push(p), u(p, f), S.forEach((N, ne) => v(N, ne * 10)), D();
  }
  function U(f, p) {
    _.value = f, p.dataTransfer && (p.dataTransfer.effectAllowed = "move", p.dataTransfer.setData("text/plain", "cat:" + f));
  }
  function G(f) {
    const p = _.value;
    if (!p || p === f) return D();
    const S = [...I.value], N = S.findIndex((de) => de.key === p), ne = S.findIndex((de) => de.key === f);
    if (N < 0 || ne < 0) return D();
    const [ie] = S.splice(N, 1);
    S.splice(ne, 0, ie), S.forEach((de, Ne) => {
      const De = e.value.find((Se) => Se.key === de.key);
      De && (De.order = Ne * 10);
    }), D();
  }
  let B = 0;
  function W() {
    B += 1;
    const f = I.value[I.value.length - 1];
    e.value.push({ key: "cat_" + Date.now().toString(36) + "_" + B, label: "New category", icon: "tabler:folder", order: (f?.order ?? 0) + 10 });
  }
  function te(f) {
    for (const p of t.value) p.category === f && u(p, "");
    e.value = e.value.filter((p) => p.key !== f);
  }
  function q(f, p) {
    const S = M(f);
    S && (S.label = p);
  }
  function Z(f, p) {
    const S = M(f);
    S && (S.icon = (p || "").trim() || void 0);
  }
  function Y(f) {
    return !!i.value && i.value === f.path;
  }
  function oe(f) {
    i.value = Y(f) ? "" : f.path;
  }
  return {
    itemKey: r,
    patchOverride: o,
    setHidden: d,
    setCategory: u,
    setOrder: v,
    setLabel: k,
    setIcon: w,
    hasOverride: $,
    orderedCats: I,
    itemsOf: m,
    editorGroups: g,
    hiddenItems: E,
    catByKey: M,
    dragItemId: L,
    dragCatKey: _,
    overGroup: j,
    onItemDragStart: X,
    endDrag: D,
    onItemDrop: T,
    onGroupDrop: F,
    onCatDragStart: U,
    onCatDrop: G,
    addCategory: W,
    removeCategory: te,
    renameCategory: q,
    setCatIcon: Z,
    isHome: Y,
    setHome: oe
  };
}
var Gt = {
  name: "BlankIcon",
  extends: Ie
};
function li(t) {
  return ui(t) || di(t) || si(t) || ai();
}
function ai() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function si(t, e) {
  if (t) {
    if (typeof t == "string") return Ye(t, e);
    var n = {}.toString.call(t).slice(8, -1);
    return n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set" ? Array.from(t) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Ye(t, e) : void 0;
  }
}
function di(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function ui(t) {
  if (Array.isArray(t)) return Ye(t);
}
function Ye(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var n = 0, i = Array(e); n < e; n++) i[n] = t[n];
  return i;
}
function ci(t, e, n, i, r, o) {
  return c(), h("svg", y({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), li(e[0] || (e[0] = [l("rect", {
    width: "1",
    height: "1",
    fill: "currentColor",
    "fill-opacity": "0"
  }, null, -1)])), 16);
}
Gt.render = ci;
var Wt = {
  name: "CheckIcon",
  extends: Ie
};
function pi(t) {
  return vi(t) || gi(t) || fi(t) || hi();
}
function hi() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function fi(t, e) {
  if (t) {
    if (typeof t == "string") return Je(t, e);
    var n = {}.toString.call(t).slice(8, -1);
    return n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set" ? Array.from(t) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Je(t, e) : void 0;
  }
}
function gi(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function vi(t) {
  if (Array.isArray(t)) return Je(t);
}
function Je(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var n = 0, i = Array(e); n < e; n++) i[n] = t[n];
  return i;
}
function mi(t, e, n, i, r, o) {
  return c(), h("svg", y({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), pi(e[0] || (e[0] = [l("path", {
    d: "M4.86199 11.5948C4.78717 11.5923 4.71366 11.5745 4.64596 11.5426C4.57826 11.5107 4.51779 11.4652 4.46827 11.4091L0.753985 7.69483C0.683167 7.64891 0.623706 7.58751 0.580092 7.51525C0.536478 7.44299 0.509851 7.36177 0.502221 7.27771C0.49459 7.19366 0.506156 7.10897 0.536046 7.03004C0.565935 6.95111 0.613367 6.88 0.674759 6.82208C0.736151 6.76416 0.8099 6.72095 0.890436 6.69571C0.970973 6.67046 1.05619 6.66385 1.13966 6.67635C1.22313 6.68886 1.30266 6.72017 1.37226 6.76792C1.44186 6.81567 1.4997 6.8786 1.54141 6.95197L4.86199 10.2503L12.6397 2.49483C12.7444 2.42694 12.8689 2.39617 12.9932 2.40745C13.1174 2.41873 13.2343 2.47141 13.3251 2.55705C13.4159 2.64268 13.4753 2.75632 13.4938 2.87973C13.5123 3.00315 13.4888 3.1292 13.4271 3.23768L5.2557 11.4091C5.20618 11.4652 5.14571 11.5107 5.07801 11.5426C5.01031 11.5745 4.9368 11.5923 4.86199 11.5948Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Wt.render = mi;
var Xt = {
  name: "ChevronDownIcon",
  extends: Ie
};
function bi(t) {
  return Ii(t) || ki(t) || wi(t) || yi();
}
function yi() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function wi(t, e) {
  if (t) {
    if (typeof t == "string") return Qe(t, e);
    var n = {}.toString.call(t).slice(8, -1);
    return n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set" ? Array.from(t) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Qe(t, e) : void 0;
  }
}
function ki(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function Ii(t) {
  if (Array.isArray(t)) return Qe(t);
}
function Qe(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var n = 0, i = Array(e); n < e; n++) i[n] = t[n];
  return i;
}
function Si(t, e, n, i, r, o) {
  return c(), h("svg", y({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), bi(e[0] || (e[0] = [l("path", {
    d: "M7.01744 10.398C6.91269 10.3985 6.8089 10.378 6.71215 10.3379C6.61541 10.2977 6.52766 10.2386 6.45405 10.1641L1.13907 4.84913C1.03306 4.69404 0.985221 4.5065 1.00399 4.31958C1.02276 4.13266 1.10693 3.95838 1.24166 3.82747C1.37639 3.69655 1.55301 3.61742 1.74039 3.60402C1.92777 3.59062 2.11386 3.64382 2.26584 3.75424L7.01744 8.47394L11.769 3.75424C11.9189 3.65709 12.097 3.61306 12.2748 3.62921C12.4527 3.64535 12.6199 3.72073 12.7498 3.84328C12.8797 3.96582 12.9647 4.12842 12.9912 4.30502C13.0177 4.48162 12.9841 4.662 12.8958 4.81724L7.58083 10.1322C7.50996 10.2125 7.42344 10.2775 7.32656 10.3232C7.22968 10.3689 7.12449 10.3944 7.01744 10.398Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Xt.render = Si;
var qt = {
  name: "SearchIcon",
  extends: Ie
};
function Ci(t) {
  return $i(t) || xi(t) || Li(t) || Oi();
}
function Oi() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Li(t, e) {
  if (t) {
    if (typeof t == "string") return et(t, e);
    var n = {}.toString.call(t).slice(8, -1);
    return n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set" ? Array.from(t) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? et(t, e) : void 0;
  }
}
function xi(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function $i(t) {
  if (Array.isArray(t)) return et(t);
}
function et(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var n = 0, i = Array(e); n < e; n++) i[n] = t[n];
  return i;
}
function Vi(t, e, n, i, r, o) {
  return c(), h("svg", y({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), Ci(e[0] || (e[0] = [l("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M2.67602 11.0265C3.6661 11.688 4.83011 12.0411 6.02086 12.0411C6.81149 12.0411 7.59438 11.8854 8.32483 11.5828C8.87005 11.357 9.37808 11.0526 9.83317 10.6803L12.9769 13.8241C13.0323 13.8801 13.0983 13.9245 13.171 13.9548C13.2438 13.985 13.3219 14.0003 13.4007 14C13.4795 14.0003 13.5575 13.985 13.6303 13.9548C13.7031 13.9245 13.7691 13.8801 13.8244 13.8241C13.9367 13.7116 13.9998 13.5592 13.9998 13.4003C13.9998 13.2414 13.9367 13.089 13.8244 12.9765L10.6807 9.8328C11.053 9.37773 11.3573 8.86972 11.5831 8.32452C11.8857 7.59408 12.0414 6.81119 12.0414 6.02056C12.0414 4.8298 11.6883 3.66579 11.0268 2.67572C10.3652 1.68564 9.42494 0.913972 8.32483 0.45829C7.22472 0.00260857 6.01418 -0.116618 4.84631 0.115686C3.67844 0.34799 2.60568 0.921393 1.76369 1.76338C0.921698 2.60537 0.348296 3.67813 0.115991 4.84601C-0.116313 6.01388 0.00291375 7.22441 0.458595 8.32452C0.914277 9.42464 1.68595 10.3649 2.67602 11.0265ZM3.35565 2.0158C4.14456 1.48867 5.07206 1.20731 6.02086 1.20731C7.29317 1.20731 8.51338 1.71274 9.41304 2.6124C10.3127 3.51206 10.8181 4.73226 10.8181 6.00457C10.8181 6.95337 10.5368 7.88088 10.0096 8.66978C9.48251 9.45868 8.73328 10.0736 7.85669 10.4367C6.98011 10.7997 6.01554 10.8947 5.08496 10.7096C4.15439 10.5245 3.2996 10.0676 2.62869 9.39674C1.95778 8.72583 1.50089 7.87104 1.31579 6.94046C1.13068 6.00989 1.22568 5.04532 1.58878 4.16874C1.95187 3.29215 2.56675 2.54292 3.35565 2.0158Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
qt.render = Vi;
var st = {
  name: "SpinnerIcon",
  extends: Ie
};
function zi(t) {
  return Fi(t) || Hi(t) || Ti(t) || Mi();
}
function Mi() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Ti(t, e) {
  if (t) {
    if (typeof t == "string") return tt(t, e);
    var n = {}.toString.call(t).slice(8, -1);
    return n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set" ? Array.from(t) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? tt(t, e) : void 0;
  }
}
function Hi(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function Fi(t) {
  if (Array.isArray(t)) return tt(t);
}
function tt(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var n = 0, i = Array(e); n < e; n++) i[n] = t[n];
  return i;
}
function Ai(t, e, n, i, r, o) {
  return c(), h("svg", y({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), zi(e[0] || (e[0] = [l("path", {
    d: "M6.99701 14C5.85441 13.999 4.72939 13.7186 3.72012 13.1832C2.71084 12.6478 1.84795 11.8737 1.20673 10.9284C0.565504 9.98305 0.165424 8.89526 0.041387 7.75989C-0.0826496 6.62453 0.073125 5.47607 0.495122 4.4147C0.917119 3.35333 1.59252 2.4113 2.46241 1.67077C3.33229 0.930247 4.37024 0.413729 5.4857 0.166275C6.60117 -0.0811796 7.76026 -0.0520535 8.86188 0.251112C9.9635 0.554278 10.9742 1.12227 11.8057 1.90555C11.915 2.01493 11.9764 2.16319 11.9764 2.31778C11.9764 2.47236 11.915 2.62062 11.8057 2.73C11.7521 2.78503 11.688 2.82877 11.6171 2.85864C11.5463 2.8885 11.4702 2.90389 11.3933 2.90389C11.3165 2.90389 11.2404 2.8885 11.1695 2.85864C11.0987 2.82877 11.0346 2.78503 10.9809 2.73C9.9998 1.81273 8.73246 1.26138 7.39226 1.16876C6.05206 1.07615 4.72086 1.44794 3.62279 2.22152C2.52471 2.99511 1.72683 4.12325 1.36345 5.41602C1.00008 6.70879 1.09342 8.08723 1.62775 9.31926C2.16209 10.5513 3.10478 11.5617 4.29713 12.1803C5.48947 12.7989 6.85865 12.988 8.17414 12.7157C9.48963 12.4435 10.6711 11.7264 11.5196 10.6854C12.3681 9.64432 12.8319 8.34282 12.8328 7C12.8328 6.84529 12.8943 6.69692 13.0038 6.58752C13.1132 6.47812 13.2616 6.41667 13.4164 6.41667C13.5712 6.41667 13.7196 6.47812 13.8291 6.58752C13.9385 6.69692 14 6.84529 14 7C14 8.85651 13.2622 10.637 11.9489 11.9497C10.6356 13.2625 8.85432 14 6.99701 14Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
st.render = Ai;
var Zt = {
  name: "TimesIcon",
  extends: Ie
};
function Di(t) {
  return Ri(t) || Ei(t) || Pi(t) || Bi();
}
function Bi() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Pi(t, e) {
  if (t) {
    if (typeof t == "string") return nt(t, e);
    var n = {}.toString.call(t).slice(8, -1);
    return n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set" ? Array.from(t) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? nt(t, e) : void 0;
  }
}
function Ei(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function Ri(t) {
  if (Array.isArray(t)) return nt(t);
}
function nt(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var n = 0, i = Array(e); n < e; n++) i[n] = t[n];
  return i;
}
function Ki(t, e, n, i, r, o) {
  return c(), h("svg", y({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), Di(e[0] || (e[0] = [l("path", {
    d: "M8.01186 7.00933L12.27 2.75116C12.341 2.68501 12.398 2.60524 12.4375 2.51661C12.4769 2.42798 12.4982 2.3323 12.4999 2.23529C12.5016 2.13827 12.4838 2.0419 12.4474 1.95194C12.4111 1.86197 12.357 1.78024 12.2884 1.71163C12.2198 1.64302 12.138 1.58893 12.0481 1.55259C11.9581 1.51625 11.8617 1.4984 11.7647 1.50011C11.6677 1.50182 11.572 1.52306 11.4834 1.56255C11.3948 1.60204 11.315 1.65898 11.2488 1.72997L6.99067 5.98814L2.7325 1.72997C2.59553 1.60234 2.41437 1.53286 2.22718 1.53616C2.03999 1.53946 1.8614 1.61529 1.72901 1.74767C1.59663 1.88006 1.5208 2.05865 1.5175 2.24584C1.5142 2.43303 1.58368 2.61419 1.71131 2.75116L5.96948 7.00933L1.71131 11.2675C1.576 11.403 1.5 11.5866 1.5 11.7781C1.5 11.9696 1.576 12.1532 1.71131 12.2887C1.84679 12.424 2.03043 12.5 2.2219 12.5C2.41338 12.5 2.59702 12.424 2.7325 12.2887L6.99067 8.03052L11.2488 12.2887C11.3843 12.424 11.568 12.5 11.7594 12.5C11.9509 12.5 12.1346 12.424 12.27 12.2887C12.4053 12.1532 12.4813 11.9696 12.4813 11.7781C12.4813 11.5866 12.4053 11.403 12.27 11.2675L8.01186 7.00933Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Zt.render = Ki;
var _i = `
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
`, ji = {
  root: "p-iconfield"
}, Ui = ge.extend({
  name: "iconfield",
  style: _i,
  classes: ji
}), Ni = {
  name: "BaseIconField",
  extends: Ue,
  style: Ui,
  provide: function() {
    return {
      $pcIconField: this,
      $parentInstance: this
    };
  }
}, Yt = {
  name: "IconField",
  extends: Ni,
  inheritAttrs: !1
};
function Gi(t, e, n, i, r, o) {
  return c(), h("div", y({
    class: t.cx("root")
  }, t.ptmi("root")), [K(t.$slots, "default")], 16);
}
Yt.render = Gi;
var Wi = {
  root: "p-inputicon"
}, Xi = ge.extend({
  name: "inputicon",
  classes: Wi
}), qi = {
  name: "BaseInputIcon",
  extends: Ue,
  style: Xi,
  props: {
    class: null
  },
  provide: function() {
    return {
      $pcInputIcon: this,
      $parentInstance: this
    };
  }
}, Jt = {
  name: "InputIcon",
  extends: qi,
  inheritAttrs: !1,
  computed: {
    containerClass: function() {
      return [this.cx("root"), this.class];
    }
  }
};
function Zi(t, e, n, i, r, o) {
  return c(), h("span", y({
    class: o.containerClass
  }, t.ptmi("root"), {
    "aria-hidden": "true"
  }), [K(t.$slots, "default")], 16);
}
Jt.render = Zi;
var dt = {
  name: "BaseInput",
  extends: rt,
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
      var e;
      return (e = this.variant) !== null && e !== void 0 ? e : this.$primevue.config.inputStyle || this.$primevue.config.inputVariant;
    },
    $fluid: function() {
      var e;
      return (e = this.fluid) !== null && e !== void 0 ? e : !!this.$pcFluid;
    },
    // @deprecated use $fluid instead
    hasFluid: function() {
      return this.$fluid;
    }
  }
}, Yi = `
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
`, Ji = {
  root: function(e) {
    var n = e.instance, i = e.props;
    return ["p-inputtext p-component", {
      "p-filled": n.$filled,
      "p-inputtext-sm p-inputfield-sm": i.size === "small",
      "p-inputtext-lg p-inputfield-lg": i.size === "large",
      "p-invalid": n.$invalid,
      "p-variant-filled": n.$variant === "filled",
      "p-inputtext-fluid": n.$fluid
    }];
  }
}, Qi = ge.extend({
  name: "inputtext",
  style: Yi,
  classes: Ji
}), eo = {
  name: "BaseInputText",
  extends: dt,
  style: Qi,
  provide: function() {
    return {
      $pcInputText: this,
      $parentInstance: this
    };
  }
};
function Te(t) {
  "@babel/helpers - typeof";
  return Te = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Te(t);
}
function to(t, e, n) {
  return (e = no(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function no(t) {
  var e = io(t, "string");
  return Te(e) == "symbol" ? e : e + "";
}
function io(t, e) {
  if (Te(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var i = n.call(t, e);
    if (Te(i) != "object") return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var Qt = {
  name: "InputText",
  extends: eo,
  inheritAttrs: !1,
  methods: {
    onInput: function(e) {
      this.writeValue(e.target.value, e);
    }
  },
  computed: {
    attrs: function() {
      return y(this.ptmi("root", {
        context: {
          filled: this.$filled,
          disabled: this.disabled
        }
      }), this.formField);
    },
    dataP: function() {
      return me(to({
        invalid: this.$invalid,
        fluid: this.$fluid,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    }
  }
}, oo = ["value", "name", "disabled", "aria-invalid", "data-p"];
function ro(t, e, n, i, r, o) {
  return c(), h("input", y({
    type: "text",
    class: t.cx("root"),
    value: t.d_value,
    name: t.name,
    disabled: t.disabled,
    "aria-invalid": t.$invalid || void 0,
    "data-p": o.dataP,
    onInput: e[0] || (e[0] = function() {
      return o.onInput && o.onInput.apply(o, arguments);
    })
  }, o.attrs), null, 16, oo);
}
Qt.render = ro;
var lo = `
    .p-virtualscroller-loader {
        background: dt('virtualscroller.loader.mask.background');
        color: dt('virtualscroller.loader.mask.color');
    }

    .p-virtualscroller-loading-icon {
        font-size: dt('virtualscroller.loader.icon.size');
        width: dt('virtualscroller.loader.icon.size');
        height: dt('virtualscroller.loader.icon.size');
    }
`, ao = `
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
`, Vt = ge.extend({
  name: "virtualscroller",
  css: ao,
  style: lo
}), so = {
  name: "BaseVirtualScroller",
  extends: Ue,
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
  style: Vt,
  provide: function() {
    return {
      $pcVirtualScroller: this,
      $parentInstance: this
    };
  },
  beforeMount: function() {
    var e;
    Vt.loadCSS({
      nonce: (e = this.$primevueConfig) === null || e === void 0 || (e = e.csp) === null || e === void 0 ? void 0 : e.nonce
    });
  }
};
function He(t) {
  "@babel/helpers - typeof";
  return He = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, He(t);
}
function zt(t, e) {
  var n = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var i = Object.getOwnPropertySymbols(t);
    e && (i = i.filter(function(r) {
      return Object.getOwnPropertyDescriptor(t, r).enumerable;
    })), n.push.apply(n, i);
  }
  return n;
}
function $e(t) {
  for (var e = 1; e < arguments.length; e++) {
    var n = arguments[e] != null ? arguments[e] : {};
    e % 2 ? zt(Object(n), !0).forEach(function(i) {
      en(t, i, n[i]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : zt(Object(n)).forEach(function(i) {
      Object.defineProperty(t, i, Object.getOwnPropertyDescriptor(n, i));
    });
  }
  return t;
}
function en(t, e, n) {
  return (e = uo(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function uo(t) {
  var e = co(t, "string");
  return He(e) == "symbol" ? e : e + "";
}
function co(t, e) {
  if (He(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var i = n.call(t, e);
    if (He(i) != "object") return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var tn = {
  name: "VirtualScroller",
  extends: so,
  inheritAttrs: !1,
  emits: ["update:numToleratedItems", "scroll", "scroll-index-change", "lazy-load"],
  data: function() {
    var e = this.isBoth();
    return {
      first: e ? {
        rows: 0,
        cols: 0
      } : 0,
      last: e ? {
        rows: 0,
        cols: 0
      } : 0,
      page: e ? {
        rows: 0,
        cols: 0
      } : 0,
      numItemsInViewport: e ? {
        rows: 0,
        cols: 0
      } : 0,
      lastScrollPos: e ? {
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
    numToleratedItems: function(e) {
      this.d_numToleratedItems = e;
    },
    loading: function(e, n) {
      this.lazy && e !== n && e !== this.d_loading && (this.d_loading = e);
    },
    items: {
      handler: function(e, n) {
        (!n || n.length !== (e || []).length) && (this.init(), this.calculateAutoSize());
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
      _e(this.element) && (this.setContentEl(this.content), this.init(), this.calculateAutoSize(), this.defaultWidth = Oe(this.element), this.defaultHeight = Le(this.element), this.defaultContentWidth = Oe(this.content), this.defaultContentHeight = Le(this.content), this.initialized = !0), this.element && this.bindResizeListener();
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
    scrollTo: function(e) {
      this.element && this.element.scrollTo(e);
    },
    scrollToIndex: function(e) {
      var n = this, i = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "auto", r = this.isBoth(), o = this.isHorizontal(), d = r ? e.every(function(T) {
        return T > -1;
      }) : e > -1;
      if (d) {
        var u = this.first, v = this.element, k = v.scrollTop, w = k === void 0 ? 0 : k, $ = v.scrollLeft, I = $ === void 0 ? 0 : $, m = this.calculateNumItems(), g = m.numToleratedItems, E = this.getContentPosition(), M = this.itemSize, L = function() {
          var F = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, U = arguments.length > 1 ? arguments[1] : void 0;
          return F <= U ? 0 : F;
        }, _ = function(F, U, G) {
          return F * U + G;
        }, j = function() {
          var F = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, U = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
          return n.scrollTo({
            left: F,
            top: U,
            behavior: i
          });
        }, O = r ? {
          rows: 0,
          cols: 0
        } : 0, X = !1, D = !1;
        r ? (O = {
          rows: L(e[0], g[0]),
          cols: L(e[1], g[1])
        }, j(_(O.cols, M[1], E.left), _(O.rows, M[0], E.top)), D = this.lastScrollPos.top !== w || this.lastScrollPos.left !== I, X = O.rows !== u.rows || O.cols !== u.cols) : (O = L(e, g), o ? j(_(O, M, E.left), w) : j(I, _(O, M, E.top)), D = this.lastScrollPos !== (o ? I : w), X = O !== u), this.isRangeChanged = X, D && (this.first = O);
      }
    },
    scrollInView: function(e, n) {
      var i = this, r = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : "auto";
      if (n) {
        var o = this.isBoth(), d = this.isHorizontal(), u = o ? e.every(function(M) {
          return M > -1;
        }) : e > -1;
        if (u) {
          var v = this.getRenderedRange(), k = v.first, w = v.viewport, $ = function() {
            var L = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, _ = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
            return i.scrollTo({
              left: L,
              top: _,
              behavior: r
            });
          }, I = n === "to-start", m = n === "to-end";
          if (I) {
            if (o)
              w.first.rows - k.rows > e[0] ? $(w.first.cols * this.itemSize[1], (w.first.rows - 1) * this.itemSize[0]) : w.first.cols - k.cols > e[1] && $((w.first.cols - 1) * this.itemSize[1], w.first.rows * this.itemSize[0]);
            else if (w.first - k > e) {
              var g = (w.first - 1) * this.itemSize;
              d ? $(g, 0) : $(0, g);
            }
          } else if (m) {
            if (o)
              w.last.rows - k.rows <= e[0] + 1 ? $(w.first.cols * this.itemSize[1], (w.first.rows + 1) * this.itemSize[0]) : w.last.cols - k.cols <= e[1] + 1 && $((w.first.cols + 1) * this.itemSize[1], w.first.rows * this.itemSize[0]);
            else if (w.last - k <= e + 1) {
              var E = (w.first + 1) * this.itemSize;
              d ? $(E, 0) : $(0, E);
            }
          }
        }
      } else
        this.scrollToIndex(e, r);
    },
    getRenderedRange: function() {
      var e = function($, I) {
        return Math.floor($ / (I || $));
      }, n = this.first, i = 0;
      if (this.element) {
        var r = this.isBoth(), o = this.isHorizontal(), d = this.element, u = d.scrollTop, v = d.scrollLeft;
        if (r)
          n = {
            rows: e(u, this.itemSize[0]),
            cols: e(v, this.itemSize[1])
          }, i = {
            rows: n.rows + this.numItemsInViewport.rows,
            cols: n.cols + this.numItemsInViewport.cols
          };
        else {
          var k = o ? v : u;
          n = e(k, this.itemSize), i = n + this.numItemsInViewport;
        }
      }
      return {
        first: this.first,
        last: this.last,
        viewport: {
          first: n,
          last: i
        }
      };
    },
    calculateNumItems: function() {
      var e = this.isBoth(), n = this.isHorizontal(), i = this.itemSize, r = this.getContentPosition(), o = this.element ? this.element.offsetWidth - r.left : 0, d = this.element ? this.element.offsetHeight - r.top : 0, u = function(I, m) {
        return Math.ceil(I / (m || I));
      }, v = function(I) {
        return Math.ceil(I / 2);
      }, k = e ? {
        rows: u(d, i[0]),
        cols: u(o, i[1])
      } : u(n ? o : d, i), w = this.d_numToleratedItems || (e ? [v(k.rows), v(k.cols)] : v(k));
      return {
        numItemsInViewport: k,
        numToleratedItems: w
      };
    },
    calculateOptions: function() {
      var e = this, n = this.isBoth(), i = this.first, r = this.calculateNumItems(), o = r.numItemsInViewport, d = r.numToleratedItems, u = function(w, $, I) {
        var m = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : !1;
        return e.getLast(w + $ + (w < I ? 2 : 3) * I, m);
      }, v = n ? {
        rows: u(i.rows, o.rows, d[0]),
        cols: u(i.cols, o.cols, d[1], !0)
      } : u(i, o, d);
      this.last = v, this.numItemsInViewport = o, this.d_numToleratedItems = d, this.$emit("update:numToleratedItems", this.d_numToleratedItems), this.showLoader && (this.loaderArr = n ? Array.from({
        length: o.rows
      }).map(function() {
        return Array.from({
          length: o.cols
        });
      }) : Array.from({
        length: o
      })), this.lazy && Promise.resolve().then(function() {
        var k;
        e.lazyLoadState = {
          first: e.step ? n ? {
            rows: 0,
            cols: i.cols
          } : 0 : i,
          last: Math.min(e.step ? e.step : v, ((k = e.items) === null || k === void 0 ? void 0 : k.length) || 0)
        }, e.$emit("lazy-load", e.lazyLoadState);
      });
    },
    calculateAutoSize: function() {
      var e = this;
      this.autoSize && !this.d_loading && Promise.resolve().then(function() {
        if (e.content) {
          var n = e.isBoth(), i = e.isHorizontal(), r = e.isVertical();
          e.content.style.minHeight = e.content.style.minWidth = "auto", e.content.style.position = "relative", e.element.style.contain = "none";
          var o = [Oe(e.element), Le(e.element)], d = o[0], u = o[1];
          (n || i) && (e.element.style.width = d < e.defaultWidth ? d + "px" : e.scrollWidth || e.defaultWidth + "px"), (n || r) && (e.element.style.height = u < e.defaultHeight ? u + "px" : e.scrollHeight || e.defaultHeight + "px"), e.content.style.minHeight = e.content.style.minWidth = "", e.content.style.position = "", e.element.style.contain = "";
        }
      });
    },
    getLast: function() {
      var e, n, i = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, r = arguments.length > 1 ? arguments[1] : void 0;
      return this.items ? Math.min(r ? ((e = this.columns || this.items[0]) === null || e === void 0 ? void 0 : e.length) || 0 : ((n = this.items) === null || n === void 0 ? void 0 : n.length) || 0, i) : 0;
    },
    getContentPosition: function() {
      if (this.content) {
        var e = getComputedStyle(this.content), n = parseFloat(e.paddingLeft) + Math.max(parseFloat(e.left) || 0, 0), i = parseFloat(e.paddingRight) + Math.max(parseFloat(e.right) || 0, 0), r = parseFloat(e.paddingTop) + Math.max(parseFloat(e.top) || 0, 0), o = parseFloat(e.paddingBottom) + Math.max(parseFloat(e.bottom) || 0, 0);
        return {
          left: n,
          right: i,
          top: r,
          bottom: o,
          x: n + i,
          y: r + o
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
      var e = this;
      if (this.element) {
        var n = this.isBoth(), i = this.isHorizontal(), r = this.element.parentElement, o = this.scrollWidth || "".concat(this.element.offsetWidth || r.offsetWidth, "px"), d = this.scrollHeight || "".concat(this.element.offsetHeight || r.offsetHeight, "px"), u = function(k, w) {
          return e.element.style[k] = w;
        };
        n || i ? (u("height", d), u("width", o)) : u("height", d);
      }
    },
    setSpacerSize: function() {
      var e = this, n = this.items;
      if (n) {
        var i = this.isBoth(), r = this.isHorizontal(), o = this.getContentPosition(), d = function(v, k, w) {
          var $ = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : 0;
          return e.spacerStyle = $e($e({}, e.spacerStyle), en({}, "".concat(v), (k || []).length * w + $ + "px"));
        };
        i ? (d("height", n, this.itemSize[0], o.y), d("width", this.columns || n[1], this.itemSize[1], o.x)) : r ? d("width", this.columns || n, this.itemSize, o.x) : d("height", n, this.itemSize, o.y);
      }
    },
    setContentPosition: function(e) {
      var n = this;
      if (this.content && !this.appendOnly) {
        var i = this.isBoth(), r = this.isHorizontal(), o = e ? e.first : this.first, d = function(w, $) {
          return w * $;
        }, u = function() {
          var w = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, $ = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
          return n.contentStyle = $e($e({}, n.contentStyle), {
            transform: "translate3d(".concat(w, "px, ").concat($, "px, 0)")
          });
        };
        if (i)
          u(d(o.cols, this.itemSize[1]), d(o.rows, this.itemSize[0]));
        else {
          var v = d(o, this.itemSize);
          r ? u(v, 0) : u(0, v);
        }
      }
    },
    onScrollPositionChange: function(e) {
      var n = this, i = e.target, r = this.isBoth(), o = this.isHorizontal(), d = this.getContentPosition(), u = function(B, W) {
        return B ? B > W ? B - W : B : 0;
      }, v = function(B, W) {
        return Math.floor(B / (W || B));
      }, k = function(B, W, te, q, Z, Y) {
        return B <= Z ? Z : Y ? te - q - Z : W + Z - 1;
      }, w = function(B, W, te, q, Z, Y, oe, f) {
        if (B <= Y) return 0;
        var p = Math.max(0, oe ? B < W ? te : B - Y : B > W ? te : B - 2 * Y), S = n.getLast(p, f);
        return p > S ? S - Z : p;
      }, $ = function(B, W, te, q, Z, Y) {
        var oe = W + q + 2 * Z;
        return B >= Z && (oe += Z + 1), n.getLast(oe, Y);
      }, I = u(i.scrollTop, d.top), m = u(i.scrollLeft, d.left), g = r ? {
        rows: 0,
        cols: 0
      } : 0, E = this.last, M = !1, L = this.lastScrollPos;
      if (r) {
        var _ = this.lastScrollPos.top <= I, j = this.lastScrollPos.left <= m;
        if (!this.appendOnly || this.appendOnly && (_ || j)) {
          var O = {
            rows: v(I, this.itemSize[0]),
            cols: v(m, this.itemSize[1])
          }, X = {
            rows: k(O.rows, this.first.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0], _),
            cols: k(O.cols, this.first.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], j)
          };
          g = {
            rows: w(O.rows, X.rows, this.first.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0], _),
            cols: w(O.cols, X.cols, this.first.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], j, !0)
          }, E = {
            rows: $(O.rows, g.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0]),
            cols: $(O.cols, g.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], !0)
          }, M = g.rows !== this.first.rows || E.rows !== this.last.rows || g.cols !== this.first.cols || E.cols !== this.last.cols || this.isRangeChanged, L = {
            top: I,
            left: m
          };
        }
      } else {
        var D = o ? m : I, T = this.lastScrollPos <= D;
        if (!this.appendOnly || this.appendOnly && T) {
          var F = v(D, this.itemSize), U = k(F, this.first, this.last, this.numItemsInViewport, this.d_numToleratedItems, T);
          g = w(F, U, this.first, this.last, this.numItemsInViewport, this.d_numToleratedItems, T), E = $(F, g, this.last, this.numItemsInViewport, this.d_numToleratedItems), M = g !== this.first || E !== this.last || this.isRangeChanged, L = D;
        }
      }
      return {
        first: g,
        last: E,
        isRangeChanged: M,
        scrollPos: L
      };
    },
    onScrollChange: function(e) {
      var n = this.onScrollPositionChange(e), i = n.first, r = n.last, o = n.isRangeChanged, d = n.scrollPos;
      if (o) {
        var u = {
          first: i,
          last: r
        };
        if (this.setContentPosition(u), this.first = i, this.last = r, this.lastScrollPos = d, this.$emit("scroll-index-change", u), this.lazy && this.isPageChanged(i)) {
          var v, k, w = {
            first: this.step ? Math.min(this.getPageByFirst(i) * this.step, (((v = this.items) === null || v === void 0 ? void 0 : v.length) || 0) - this.step) : i,
            last: Math.min(this.step ? (this.getPageByFirst(i) + 1) * this.step : r, ((k = this.items) === null || k === void 0 ? void 0 : k.length) || 0)
          }, $ = this.lazyLoadState.first !== w.first || this.lazyLoadState.last !== w.last;
          $ && this.$emit("lazy-load", w), this.lazyLoadState = w;
        }
      }
    },
    onScroll: function(e) {
      var n = this;
      if (this.$emit("scroll", e), this.delay) {
        if (this.scrollTimeout && clearTimeout(this.scrollTimeout), this.isPageChanged()) {
          if (!this.d_loading && this.showLoader) {
            var i = this.onScrollPositionChange(e), r = i.isRangeChanged, o = r || (this.step ? this.isPageChanged() : !1);
            o && (this.d_loading = !0);
          }
          this.scrollTimeout = setTimeout(function() {
            n.onScrollChange(e), n.d_loading && n.showLoader && (!n.lazy || n.loading === void 0) && (n.d_loading = !1, n.page = n.getPageByFirst());
          }, this.delay);
        }
      } else
        this.onScrollChange(e);
    },
    onResize: function() {
      var e = this;
      this.resizeTimeout && clearTimeout(this.resizeTimeout), this.resizeTimeout = setTimeout(function() {
        if (_e(e.element)) {
          var n = e.isBoth(), i = e.isVertical(), r = e.isHorizontal(), o = [Oe(e.element), Le(e.element)], d = o[0], u = o[1], v = d !== e.defaultWidth, k = u !== e.defaultHeight, w = n ? v || k : r ? v : i ? k : !1;
          w && (e.d_numToleratedItems = e.numToleratedItems, e.defaultWidth = d, e.defaultHeight = u, e.defaultContentWidth = Oe(e.content), e.defaultContentHeight = Le(e.content), e.init());
        }
      }, this.resizeDelay);
    },
    bindResizeListener: function() {
      var e = this;
      this.resizeListener || (this.resizeListener = this.onResize.bind(this), window.addEventListener("resize", this.resizeListener), window.addEventListener("orientationchange", this.resizeListener), this.resizeObserver = new ResizeObserver(function() {
        e.onResize();
      }), this.resizeObserver.observe(this.element));
    },
    unbindResizeListener: function() {
      this.resizeListener && (window.removeEventListener("resize", this.resizeListener), window.removeEventListener("orientationchange", this.resizeListener), this.resizeListener = null), this.resizeObserver && (this.resizeObserver.disconnect(), this.resizeObserver = null);
    },
    getOptions: function(e) {
      var n = (this.items || []).length, i = this.isBoth() ? this.first.rows + e : this.first + e;
      return {
        index: i,
        count: n,
        first: i === 0,
        last: i === n - 1,
        even: i % 2 === 0,
        odd: i % 2 !== 0
      };
    },
    getLoaderOptions: function(e, n) {
      var i = this.loaderArr.length;
      return $e({
        index: e,
        count: i,
        first: e === 0,
        last: e === i - 1,
        even: e % 2 === 0,
        odd: e % 2 !== 0
      }, n);
    },
    getPageByFirst: function(e) {
      return Math.floor(((e ?? this.first) + this.d_numToleratedItems * 4) / (this.step || 1));
    },
    isPageChanged: function(e) {
      return this.step && !this.lazy ? this.page !== this.getPageByFirst(e ?? this.first) : !0;
    },
    setContentEl: function(e) {
      this.content = e || this.content || Kt(this.element, '[data-pc-section="content"]');
    },
    elementRef: function(e) {
      this.element = e;
    },
    contentRef: function(e) {
      this.content = e;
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
      var e = this;
      return this.items && !this.d_loading ? this.isBoth() ? this.items.slice(this.appendOnly ? 0 : this.first.rows, this.last.rows).map(function(n) {
        return e.columns ? n : n.slice(e.appendOnly ? 0 : e.first.cols, e.last.cols);
      }) : this.isHorizontal() && this.columns ? this.items : this.items.slice(this.appendOnly ? 0 : this.first, this.last) : [];
    },
    loadedRows: function() {
      return this.d_loading ? this.loaderDisabled ? this.loaderArr : [] : this.loadedItems;
    },
    loadedColumns: function() {
      if (this.columns) {
        var e = this.isBoth(), n = this.isHorizontal();
        if (e || n)
          return this.d_loading && this.loaderDisabled ? e ? this.loaderArr[0] : this.loaderArr : this.columns.slice(e ? this.first.cols : this.first, e ? this.last.cols : this.last);
      }
      return this.columns;
    }
  },
  components: {
    SpinnerIcon: st
  }
}, po = ["tabindex"];
function ho(t, e, n, i, r, o) {
  var d = re("SpinnerIcon");
  return t.disabled ? (c(), h(Q, {
    key: 1
  }, [K(t.$slots, "default"), K(t.$slots, "content", {
    items: t.items,
    rows: t.items,
    columns: o.loadedColumns
  })], 64)) : (c(), h("div", y({
    key: 0,
    ref: o.elementRef,
    class: o.containerClass,
    tabindex: t.tabindex,
    style: t.style,
    onScroll: e[0] || (e[0] = function() {
      return o.onScroll && o.onScroll.apply(o, arguments);
    })
  }, t.ptmi("root")), [K(t.$slots, "content", {
    styleClass: o.contentClass,
    items: o.loadedItems,
    getItemOptions: o.getOptions,
    loading: r.d_loading,
    getLoaderOptions: o.getLoaderOptions,
    itemSize: t.itemSize,
    rows: o.loadedRows,
    columns: o.loadedColumns,
    contentRef: o.contentRef,
    spacerStyle: r.spacerStyle,
    contentStyle: r.contentStyle,
    vertical: o.isVertical(),
    horizontal: o.isHorizontal(),
    both: o.isBoth()
  }, function() {
    return [l("div", y({
      ref: o.contentRef,
      class: o.contentClass,
      style: r.contentStyle
    }, t.ptm("content")), [(c(!0), h(Q, null, fe(o.loadedItems, function(u, v) {
      return K(t.$slots, "item", {
        key: v,
        item: u,
        options: o.getOptions(v)
      });
    }), 128))], 16)];
  }), t.showSpacer ? (c(), h("div", y({
    key: 0,
    class: "p-virtualscroller-spacer",
    style: r.spacerStyle
  }, t.ptm("spacer")), null, 16)) : H("", !0), !t.loaderDisabled && t.showLoader && r.d_loading ? (c(), h("div", y({
    key: 1,
    class: o.loaderClass
  }, t.ptm("loader")), [t.$slots && t.$slots.loader ? (c(!0), h(Q, {
    key: 0
  }, fe(r.loaderArr, function(u, v) {
    return K(t.$slots, "loader", {
      key: v,
      options: o.getLoaderOptions(v, o.isBoth() && {
        numCols: t.d_numItemsInViewport.cols
      })
    });
  }), 128)) : H("", !0), K(t.$slots, "loadingicon", {}, function() {
    return [C(d, y({
      spin: "",
      class: "p-virtualscroller-loading-icon"
    }, t.ptm("loadingIcon")), null, 16)];
  })], 16)) : H("", !0)], 16, po));
}
tn.render = ho;
var fo = `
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
`, go = {
  root: function(e) {
    var n = e.instance, i = e.props, r = e.state;
    return ["p-select p-component p-inputwrapper", {
      "p-disabled": i.disabled,
      "p-invalid": n.$invalid,
      "p-variant-filled": n.$variant === "filled",
      "p-focus": r.focused,
      "p-inputwrapper-filled": n.$filled,
      "p-inputwrapper-focus": r.focused || r.overlayVisible,
      "p-select-open": r.overlayVisible,
      "p-select-fluid": n.$fluid,
      "p-select-sm p-inputfield-sm": i.size === "small",
      "p-select-lg p-inputfield-lg": i.size === "large"
    }];
  },
  label: function(e) {
    var n, i = e.instance, r = e.props;
    return ["p-select-label", {
      "p-placeholder": !r.editable && i.label === r.placeholder,
      "p-select-label-empty": !r.editable && !i.$slots.value && (i.label === "p-emptylabel" || ((n = i.label) === null || n === void 0 ? void 0 : n.length) === 0)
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
  option: function(e) {
    var n = e.instance, i = e.props, r = e.state, o = e.option, d = e.focusedOption;
    return ["p-select-option", {
      "p-select-option-selected": n.isSelected(o) && i.highlightOnSelect,
      "p-focus": r.focusedOptionIndex === d,
      "p-disabled": n.isOptionDisabled(o)
    }];
  },
  optionLabel: "p-select-option-label",
  optionCheckIcon: "p-select-option-check-icon",
  optionBlankIcon: "p-select-option-blank-icon",
  emptyMessage: "p-select-empty-message"
}, vo = ge.extend({
  name: "select",
  style: fo,
  classes: go
}), mo = {
  name: "BaseSelect",
  extends: dt,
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
  style: vo,
  provide: function() {
    return {
      $pcSelect: this,
      $parentInstance: this
    };
  }
};
function Fe(t) {
  "@babel/helpers - typeof";
  return Fe = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Fe(t);
}
function bo(t) {
  return Io(t) || ko(t) || wo(t) || yo();
}
function yo() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function wo(t, e) {
  if (t) {
    if (typeof t == "string") return it(t, e);
    var n = {}.toString.call(t).slice(8, -1);
    return n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set" ? Array.from(t) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? it(t, e) : void 0;
  }
}
function ko(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function Io(t) {
  if (Array.isArray(t)) return it(t);
}
function it(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var n = 0, i = Array(e); n < e; n++) i[n] = t[n];
  return i;
}
function Mt(t, e) {
  var n = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var i = Object.getOwnPropertySymbols(t);
    e && (i = i.filter(function(r) {
      return Object.getOwnPropertyDescriptor(t, r).enumerable;
    })), n.push.apply(n, i);
  }
  return n;
}
function Tt(t) {
  for (var e = 1; e < arguments.length; e++) {
    var n = arguments[e] != null ? arguments[e] : {};
    e % 2 ? Mt(Object(n), !0).forEach(function(i) {
      ve(t, i, n[i]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : Mt(Object(n)).forEach(function(i) {
      Object.defineProperty(t, i, Object.getOwnPropertyDescriptor(n, i));
    });
  }
  return t;
}
function ve(t, e, n) {
  return (e = So(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function So(t) {
  var e = Co(t, "string");
  return Fe(e) == "symbol" ? e : e + "";
}
function Co(t, e) {
  if (Fe(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var i = n.call(t, e);
    if (Fe(i) != "object") return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var ze = {
  name: "Select",
  extends: mo,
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
    this.unbindOutsideClickListener(), this.unbindResizeListener(), this.unbindLabelClickListener(), this.unbindMatchMediaOrientationListener(), this.scrollHandler && (this.scrollHandler.destroy(), this.scrollHandler = null), this.overlay && (ke.clear(this.overlay), this.overlay = null);
  },
  methods: {
    getOptionIndex: function(e, n) {
      return this.virtualScrollerDisabled ? e : n && n(e).index;
    },
    getOptionLabel: function(e) {
      return this.optionLabel ? ye(e, this.optionLabel) : e;
    },
    getOptionValue: function(e) {
      return this.optionValue ? ye(e, this.optionValue) : e;
    },
    getOptionRenderKey: function(e, n) {
      return (this.dataKey ? ye(e, this.dataKey) : this.getOptionLabel(e)) + "_" + n;
    },
    getPTItemOptions: function(e, n, i, r) {
      return this.ptm(r, {
        context: {
          option: e,
          index: i,
          selected: this.isSelected(e),
          focused: this.focusedOptionIndex === this.getOptionIndex(i, n),
          disabled: this.isOptionDisabled(e)
        }
      });
    },
    isOptionDisabled: function(e) {
      return this.optionDisabled ? ye(e, this.optionDisabled) : !1;
    },
    isOptionGroup: function(e) {
      return this.optionGroupLabel && e.optionGroup && e.group;
    },
    getOptionGroupLabel: function(e) {
      return ye(e, this.optionGroupLabel);
    },
    getOptionGroupChildren: function(e) {
      return ye(e, this.optionGroupChildren);
    },
    getAriaPosInset: function(e) {
      var n = this;
      return (this.optionGroupLabel ? e - this.visibleOptions.slice(0, e).filter(function(i) {
        return n.isOptionGroup(i);
      }).length : e) + 1;
    },
    show: function(e) {
      this.$emit("before-show"), this.overlayVisible = !0, this.focusedOptionIndex = this.focusedOptionIndex !== -1 ? this.focusedOptionIndex : this.autoOptionFocus ? this.findFirstFocusedOptionIndex() : this.editable ? -1 : this.findSelectedOptionIndex(), e && ce(this.$refs.focusInput);
    },
    hide: function(e) {
      var n = this, i = function() {
        n.$emit("before-hide"), n.overlayVisible = !1, n.clicked = !1, n.focusedOptionIndex = -1, n.searchValue = "", n.resetFilterOnHide && (n.filterValue = null), e && ce(n.$refs.focusInput);
      };
      setTimeout(function() {
        i();
      }, 0);
    },
    onFocus: function(e) {
      this.disabled || (this.focused = !0, this.overlayVisible && (this.focusedOptionIndex = this.focusedOptionIndex !== -1 ? this.focusedOptionIndex : this.autoOptionFocus ? this.findFirstFocusedOptionIndex() : this.editable ? -1 : this.findSelectedOptionIndex(), this.scrollInView(this.focusedOptionIndex)), this.$emit("focus", e));
    },
    onBlur: function(e) {
      var n = this;
      setTimeout(function() {
        var i, r;
        n.focused = !1, n.focusedOptionIndex = -1, n.searchValue = "", n.$emit("blur", e), (i = (r = n.formField).onBlur) === null || i === void 0 || i.call(r, e);
      }, 100);
    },
    onKeyDown: function(e) {
      var n = this;
      if (this.disabled) {
        e.preventDefault();
        return;
      }
      if (Ln())
        switch (e.code) {
          case "Backspace":
            this.onBackspaceKey(e, this.editable);
            break;
          case "Enter":
          case "NumpadDecimal":
            this.onEnterKey(e);
            break;
          default:
            e.preventDefault();
            return;
        }
      var i = e.metaKey || e.ctrlKey;
      switch (e.code) {
        case "ArrowDown":
          this.onArrowDownKey(e);
          break;
        case "ArrowUp":
          this.onArrowUpKey(e, this.editable);
          break;
        case "ArrowLeft":
        case "ArrowRight":
          this.onArrowLeftKey(e, this.editable);
          break;
        case "Home":
          this.onHomeKey(e, this.editable);
          break;
        case "End":
          this.onEndKey(e, this.editable);
          break;
        case "PageDown":
          this.onPageDownKey(e);
          break;
        case "PageUp":
          this.onPageUpKey(e);
          break;
        case "Space":
          this.onSpaceKey(e, this.editable);
          break;
        case "Enter":
        case "NumpadEnter":
          this.onEnterKey(e);
          break;
        case "Escape":
          this.onEscapeKey(e);
          break;
        case "Tab":
          this.onTabKey(e);
          break;
        case "Backspace":
          this.onBackspaceKey(e, this.editable);
          break;
        case "ShiftLeft":
        case "ShiftRight":
          break;
        default:
          !i && xn(e.key) && (!this.overlayVisible && this.show(), !this.editable && this.searchOptions(e, e.key), this.filter && this.$nextTick(function() {
            n.$refs.filterInput && ce(n.$refs.filterInput.$el);
          }));
          break;
      }
      this.clicked = !1;
    },
    onEditableInput: function(e) {
      var n = e.target.value;
      this.searchValue = "";
      var i = this.searchOptions(e, n);
      !i && (this.focusedOptionIndex = -1), this.updateModel(e, n), !this.overlayVisible && we(n) && this.show();
    },
    onContainerClick: function(e) {
      this.disabled || this.loading || e.target.tagName === "INPUT" || e.target.getAttribute("data-pc-section") === "clearicon" || e.target.closest('[data-pc-section="clearicon"]') || ((!this.overlay || !this.overlay.contains(e.target)) && (this.overlayVisible ? this.hide(!0) : this.show(!0)), this.clicked = !0);
    },
    onClearClick: function(e) {
      this.updateModel(e, null), this.resetFilterOnClear && (this.filterValue = null);
    },
    onFirstHiddenFocus: function(e) {
      var n = e.relatedTarget === this.$refs.focusInput ? On(this.overlay, ':not([data-p-hidden-focusable="true"])') : this.$refs.focusInput;
      ce(n);
    },
    onLastHiddenFocus: function(e) {
      var n = e.relatedTarget === this.$refs.focusInput ? Cn(this.overlay, ':not([data-p-hidden-focusable="true"])') : this.$refs.focusInput;
      ce(n);
    },
    onOptionSelect: function(e, n) {
      var i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !0;
      if (this.overlayVisible) {
        var r = this.getOptionValue(n);
        this.updateModel(e, r), i && this.hide(!0);
      }
    },
    onOptionMouseMove: function(e, n) {
      this.focusOnHover && this.changeFocusedOptionIndex(e, n);
    },
    onFilterChange: function(e) {
      var n = e.target.value;
      this.filterValue = n, this.focusedOptionIndex = -1, this.$emit("filter", {
        originalEvent: e,
        value: n
      }), !this.virtualScrollerDisabled && this.virtualScroller.scrollToIndex(0);
    },
    onFilterKeyDown: function(e) {
      if (!e.isComposing)
        switch (e.code) {
          case "ArrowDown":
            this.onArrowDownKey(e);
            break;
          case "ArrowUp":
            this.onArrowUpKey(e, !0);
            break;
          case "ArrowLeft":
          case "ArrowRight":
            this.onArrowLeftKey(e, !0);
            break;
          case "Home":
            this.onHomeKey(e, !0);
            break;
          case "End":
            this.onEndKey(e, !0);
            break;
          case "Enter":
          case "NumpadEnter":
            this.onEnterKey(e);
            break;
          case "Escape":
            this.onEscapeKey(e);
            break;
          case "Tab":
            this.onTabKey(e);
            break;
        }
    },
    onFilterBlur: function() {
      this.focusedOptionIndex = -1;
    },
    onFilterUpdated: function() {
      this.overlayVisible && this.alignOverlay();
    },
    onOverlayClick: function(e) {
      Dt.emit("overlay-click", {
        originalEvent: e,
        target: this.$el
      });
    },
    onOverlayKeyDown: function(e) {
      switch (e.code) {
        case "Escape":
          this.onEscapeKey(e);
          break;
      }
    },
    onArrowDownKey: function(e) {
      if (!this.overlayVisible)
        this.show(), this.editable && this.changeFocusedOptionIndex(e, this.findSelectedOptionIndex());
      else {
        var n = this.focusedOptionIndex !== -1 ? this.findNextOptionIndex(this.focusedOptionIndex) : this.clicked ? this.findFirstOptionIndex() : this.findFirstFocusedOptionIndex();
        this.changeFocusedOptionIndex(e, n);
      }
      e.preventDefault();
    },
    onArrowUpKey: function(e) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      if (e.altKey && !n)
        this.focusedOptionIndex !== -1 && this.onOptionSelect(e, this.visibleOptions[this.focusedOptionIndex]), this.overlayVisible && this.hide(), e.preventDefault();
      else {
        var i = this.focusedOptionIndex !== -1 ? this.findPrevOptionIndex(this.focusedOptionIndex) : this.clicked ? this.findLastOptionIndex() : this.findLastFocusedOptionIndex();
        this.changeFocusedOptionIndex(e, i), !this.overlayVisible && this.show(), e.preventDefault();
      }
    },
    onArrowLeftKey: function(e) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      n && (this.focusedOptionIndex = -1);
    },
    onHomeKey: function(e) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      if (n) {
        var i = e.currentTarget;
        e.shiftKey ? i.setSelectionRange(0, e.target.selectionStart) : (i.setSelectionRange(0, 0), this.focusedOptionIndex = -1);
      } else
        this.changeFocusedOptionIndex(e, this.findFirstOptionIndex()), !this.overlayVisible && this.show();
      e.preventDefault();
    },
    onEndKey: function(e) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      if (n) {
        var i = e.currentTarget;
        if (e.shiftKey)
          i.setSelectionRange(e.target.selectionStart, i.value.length);
        else {
          var r = i.value.length;
          i.setSelectionRange(r, r), this.focusedOptionIndex = -1;
        }
      } else
        this.changeFocusedOptionIndex(e, this.findLastOptionIndex()), !this.overlayVisible && this.show();
      e.preventDefault();
    },
    onPageUpKey: function(e) {
      this.scrollInView(0), e.preventDefault();
    },
    onPageDownKey: function(e) {
      this.scrollInView(this.visibleOptions.length - 1), e.preventDefault();
    },
    onEnterKey: function(e) {
      this.overlayVisible ? (this.focusedOptionIndex !== -1 && this.onOptionSelect(e, this.visibleOptions[this.focusedOptionIndex]), this.hide(!0)) : (this.focusedOptionIndex = -1, this.onArrowDownKey(e)), e.preventDefault();
    },
    onSpaceKey: function(e) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      !n && this.onEnterKey(e);
    },
    onEscapeKey: function(e) {
      this.overlayVisible && this.hide(!0), e.preventDefault(), e.stopPropagation();
    },
    onTabKey: function(e) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      n || (this.overlayVisible && this.hasFocusableElements() ? (ce(this.$refs.firstHiddenFocusableElementOnOverlay), e.preventDefault()) : (this.focusedOptionIndex !== -1 && this.onOptionSelect(e, this.visibleOptions[this.focusedOptionIndex]), this.overlayVisible && this.hide(this.filter)));
    },
    onBackspaceKey: function(e) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      n && !this.overlayVisible && this.show();
    },
    onOverlayEnter: function(e) {
      var n = this;
      ke.set("overlay", e, this.$primevue.config.zIndex.overlay), Sn(e, {
        position: "absolute",
        top: "0"
      }), this.alignOverlay(), this.scrollInView(), this.$attrSelector && e.setAttribute(this.$attrSelector, ""), setTimeout(function() {
        n.autoFilterFocus && n.filter && ce(n.$refs.filterInput.$el), n.autoUpdateModel();
      }, 1);
    },
    onOverlayAfterEnter: function() {
      this.bindOutsideClickListener(), this.bindScrollListener(), this.bindResizeListener(), this.$emit("show");
    },
    onOverlayLeave: function(e) {
      var n = this;
      e.style.pointerEvents = "none", this.unbindOutsideClickListener(), this.unbindScrollListener(), this.unbindResizeListener(), this.autoFilterFocus && this.filter && !this.editable && this.$nextTick(function() {
        n.$refs.filterInput && ce(n.$refs.filterInput.$el);
      }), this.$emit("hide"), this.overlay = null;
    },
    onOverlayAfterLeave: function(e) {
      ke.clear(e);
    },
    alignOverlay: function() {
      this.appendTo === "self" ? Et(this.overlay, this.$el) : this.overlay && (this.overlay.style.minWidth = In(this.$el) + "px", Rt(this.overlay, this.$el));
    },
    bindOutsideClickListener: function() {
      var e = this;
      this.outsideClickListener || (this.outsideClickListener = function(n) {
        var i = n.composedPath();
        e.overlayVisible && e.overlay && !i.includes(e.$el) && !i.includes(e.overlay) && e.hide();
      }, document.addEventListener("click", this.outsideClickListener, !0));
    },
    unbindOutsideClickListener: function() {
      this.outsideClickListener && (document.removeEventListener("click", this.outsideClickListener, !0), this.outsideClickListener = null);
    },
    bindScrollListener: function() {
      var e = this;
      this.scrollHandler || (this.scrollHandler = new Pt(this.$refs.container, function() {
        e.overlayVisible && e.hide();
      })), this.scrollHandler.bindScrollListener();
    },
    unbindScrollListener: function() {
      this.scrollHandler && this.scrollHandler.unbindScrollListener();
    },
    bindResizeListener: function() {
      var e = this;
      this.resizeListener || (this.resizeListener = function() {
        e.overlayVisible && !Bt() && e.hide();
      }, window.addEventListener("resize", this.resizeListener));
    },
    unbindResizeListener: function() {
      this.resizeListener && (window.removeEventListener("resize", this.resizeListener), this.resizeListener = null);
    },
    bindLabelClickListener: function() {
      var e = this;
      if (!this.editable && !this.labelClickListener) {
        var n = document.querySelector('label[for="'.concat(this.labelId, '"]'));
        n && _e(n) && (this.labelClickListener = function() {
          ce(e.$refs.focusInput);
        }, n.addEventListener("click", this.labelClickListener));
      }
    },
    unbindLabelClickListener: function() {
      if (this.labelClickListener) {
        var e = document.querySelector('label[for="'.concat(this.labelId, '"]'));
        e && _e(e) && e.removeEventListener("click", this.labelClickListener);
      }
    },
    bindMatchMediaOrientationListener: function() {
      var e = this;
      if (!this.matchMediaOrientationListener) {
        var n = matchMedia("(orientation: portrait)");
        this.queryOrientation = n, this.matchMediaOrientationListener = function() {
          e.alignOverlay();
        }, this.queryOrientation.addEventListener("change", this.matchMediaOrientationListener);
      }
    },
    unbindMatchMediaOrientationListener: function() {
      this.matchMediaOrientationListener && (this.queryOrientation.removeEventListener("change", this.matchMediaOrientationListener), this.queryOrientation = null, this.matchMediaOrientationListener = null);
    },
    hasFocusableElements: function() {
      return kn(this.overlay, ':not([data-p-hidden-focusable="true"])').length > 0;
    },
    isOptionExactMatched: function(e) {
      var n;
      return this.isValidOption(e) && typeof this.getOptionLabel(e) == "string" && ((n = this.getOptionLabel(e)) === null || n === void 0 ? void 0 : n.toLocaleLowerCase(this.filterLocale)) == this.searchValue.toLocaleLowerCase(this.filterLocale);
    },
    isOptionStartsWith: function(e) {
      var n;
      return this.isValidOption(e) && typeof this.getOptionLabel(e) == "string" && ((n = this.getOptionLabel(e)) === null || n === void 0 ? void 0 : n.toLocaleLowerCase(this.filterLocale).startsWith(this.searchValue.toLocaleLowerCase(this.filterLocale)));
    },
    isValidOption: function(e) {
      return we(e) && !(this.isOptionDisabled(e) || this.isOptionGroup(e));
    },
    isValidSelectedOption: function(e) {
      return this.isValidOption(e) && this.isSelected(e);
    },
    isSelected: function(e) {
      return wn(this.d_value, this.getOptionValue(e), this.equalityKey);
    },
    findFirstOptionIndex: function() {
      var e = this;
      return this.visibleOptions.findIndex(function(n) {
        return e.isValidOption(n);
      });
    },
    findLastOptionIndex: function() {
      var e = this;
      return mt(this.visibleOptions, function(n) {
        return e.isValidOption(n);
      });
    },
    findNextOptionIndex: function(e) {
      var n = this, i = e < this.visibleOptions.length - 1 ? this.visibleOptions.slice(e + 1).findIndex(function(r) {
        return n.isValidOption(r);
      }) : -1;
      return i > -1 ? i + e + 1 : e;
    },
    findPrevOptionIndex: function(e) {
      var n = this, i = e > 0 ? mt(this.visibleOptions.slice(0, e), function(r) {
        return n.isValidOption(r);
      }) : -1;
      return i > -1 ? i : e;
    },
    findSelectedOptionIndex: function() {
      var e = this;
      return this.visibleOptions.findIndex(function(n) {
        return e.isValidSelectedOption(n);
      });
    },
    findFirstFocusedOptionIndex: function() {
      var e = this.findSelectedOptionIndex();
      return e < 0 ? this.findFirstOptionIndex() : e;
    },
    findLastFocusedOptionIndex: function() {
      var e = this.findSelectedOptionIndex();
      return e < 0 ? this.findLastOptionIndex() : e;
    },
    searchOptions: function(e, n) {
      var i = this;
      this.searchValue = (this.searchValue || "") + n;
      var r = -1, o = !1;
      return we(this.searchValue) && (r = this.visibleOptions.findIndex(function(d) {
        return i.isOptionExactMatched(d);
      }), r === -1 && (r = this.visibleOptions.findIndex(function(d) {
        return i.isOptionStartsWith(d);
      })), r !== -1 && (o = !0), r === -1 && this.focusedOptionIndex === -1 && (r = this.findFirstFocusedOptionIndex()), r !== -1 && this.changeFocusedOptionIndex(e, r)), this.searchTimeout && clearTimeout(this.searchTimeout), this.searchTimeout = setTimeout(function() {
        i.searchValue = "", i.searchTimeout = null;
      }, 500), o;
    },
    changeFocusedOptionIndex: function(e, n) {
      this.focusedOptionIndex !== n && (this.focusedOptionIndex = n, this.scrollInView(), this.selectOnFocus && this.onOptionSelect(e, this.visibleOptions[n], !1));
    },
    scrollInView: function() {
      var e = this, n = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : -1;
      this.$nextTick(function() {
        var i = n !== -1 ? "".concat(e.$id, "_").concat(n) : e.focusedOptionId, r = Kt(e.list, 'li[id="'.concat(i, '"]'));
        r ? r.scrollIntoView && r.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }) : e.virtualScrollerDisabled || e.virtualScroller && e.virtualScroller.scrollToIndex(n !== -1 ? n : e.focusedOptionIndex);
      });
    },
    autoUpdateModel: function() {
      this.autoOptionFocus && (this.focusedOptionIndex = this.findFirstFocusedOptionIndex()), this.selectOnFocus && this.autoOptionFocus && !this.$filled && this.onOptionSelect(null, this.visibleOptions[this.focusedOptionIndex], !1);
    },
    updateModel: function(e, n) {
      this.writeValue(n, e), this.$emit("change", {
        originalEvent: e,
        value: n
      });
    },
    flatOptions: function(e) {
      var n = this;
      return (e || []).reduce(function(i, r, o) {
        i.push({
          optionGroup: r,
          group: !0,
          index: o
        });
        var d = n.getOptionGroupChildren(r);
        return d && d.forEach(function(u) {
          return i.push(u);
        }), i;
      }, []);
    },
    overlayRef: function(e) {
      this.overlay = e;
    },
    listRef: function(e, n) {
      this.list = e, n && n(e);
    },
    virtualScrollerRef: function(e) {
      this.virtualScroller = e;
    }
  },
  computed: {
    visibleOptions: function() {
      var e = this, n = this.optionGroupLabel ? this.flatOptions(this.options) : this.options || [];
      if (this.filterValue) {
        var i = yn.filter(n, this.searchFields, this.filterValue, this.filterMatchMode, this.filterLocale);
        if (this.optionGroupLabel) {
          var r = this.options || [], o = [];
          return r.forEach(function(d) {
            var u = e.getOptionGroupChildren(d), v = u.filter(function(k) {
              return i.includes(k);
            });
            v.length > 0 && o.push(Tt(Tt({}, d), {}, ve({}, typeof e.optionGroupChildren == "string" ? e.optionGroupChildren : "items", bo(v))));
          }), this.flatOptions(o);
        }
        return i;
      }
      return n;
    },
    // @deprecated use $filled instead
    hasSelectedOption: function() {
      return this.$filled;
    },
    label: function() {
      var e = this.findSelectedOptionIndex();
      return e !== -1 ? this.getOptionLabel(this.visibleOptions[e]) : this.placeholder || "p-emptylabel";
    },
    editableInputValue: function() {
      var e = this.findSelectedOptionIndex();
      return e !== -1 ? this.getOptionLabel(this.visibleOptions[e]) : this.d_value || "";
    },
    equalityKey: function() {
      return this.optionValue ? null : this.dataKey;
    },
    searchFields: function() {
      return this.filterFields || [this.optionLabel];
    },
    filterResultMessageText: function() {
      return we(this.visibleOptions) ? this.filterMessageText.replaceAll("{0}", this.visibleOptions.length) : this.emptyFilterMessageText;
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
      var e = this;
      return this.visibleOptions.filter(function(n) {
        return !e.isOptionGroup(n);
      }).length;
    },
    isClearIconVisible: function() {
      return this.showClear && this.d_value != null && !this.disabled && !this.loading;
    },
    virtualScrollerDisabled: function() {
      return !this.virtualScrollerOptions;
    },
    containerDataP: function() {
      return me(ve({
        invalid: this.$invalid,
        disabled: this.disabled,
        focus: this.focused,
        fluid: this.$fluid,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    },
    labelDataP: function() {
      return me(ve(ve({
        placeholder: !this.editable && this.label === this.placeholder,
        clearable: this.showClear,
        disabled: this.disabled,
        editable: this.editable
      }, this.size, this.size), "empty", !this.editable && !this.$slots.value && (this.label === "p-emptylabel" || this.label.length === 0)));
    },
    dropdownIconDataP: function() {
      return me(ve({}, this.size, this.size));
    },
    overlayDataP: function() {
      return me(ve({}, "portal-" + this.appendTo, "portal-" + this.appendTo));
    }
  },
  directives: {
    ripple: bn
  },
  components: {
    InputText: Qt,
    VirtualScroller: tn,
    Portal: At,
    InputIcon: Jt,
    IconField: Yt,
    TimesIcon: Zt,
    ChevronDownIcon: Xt,
    SpinnerIcon: st,
    SearchIcon: qt,
    CheckIcon: Wt,
    BlankIcon: Gt
  }
}, Oo = ["id", "data-p"], Lo = ["name", "id", "value", "placeholder", "tabindex", "disabled", "aria-label", "aria-labelledby", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-invalid", "data-p"], xo = ["name", "id", "tabindex", "aria-label", "aria-labelledby", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-invalid", "aria-disabled", "data-p"], $o = ["data-p"], Vo = ["id"], zo = ["id"], Mo = ["id", "aria-label", "aria-selected", "aria-disabled", "aria-setsize", "aria-posinset", "onMousedown", "onMousemove", "data-p-selected", "data-p-focused", "data-p-disabled"];
function To(t, e, n, i, r, o) {
  var d = re("SpinnerIcon"), u = re("InputText"), v = re("SearchIcon"), k = re("InputIcon"), w = re("IconField"), $ = re("CheckIcon"), I = re("BlankIcon"), m = re("VirtualScroller"), g = re("Portal"), E = zn("ripple");
  return c(), h("div", y({
    ref: "container",
    id: t.$id,
    class: t.cx("root"),
    onClick: e[12] || (e[12] = function() {
      return o.onContainerClick && o.onContainerClick.apply(o, arguments);
    }),
    "data-p": o.containerDataP
  }, t.ptmi("root")), [t.editable ? (c(), h("input", y({
    key: 0,
    ref: "focusInput",
    name: t.name,
    id: t.labelId || t.inputId,
    type: "text",
    class: [t.cx("label"), t.inputClass, t.labelClass],
    style: [t.inputStyle, t.labelStyle],
    value: o.editableInputValue,
    placeholder: t.placeholder,
    tabindex: t.disabled ? -1 : t.tabindex,
    disabled: t.disabled,
    autocomplete: "off",
    role: "combobox",
    "aria-label": t.ariaLabel,
    "aria-labelledby": t.ariaLabelledby,
    "aria-haspopup": "listbox",
    "aria-expanded": r.overlayVisible,
    "aria-controls": r.overlayVisible ? t.$id + "_list" : void 0,
    "aria-activedescendant": r.focused ? o.focusedOptionId : void 0,
    "aria-invalid": t.invalid || void 0,
    onFocus: e[0] || (e[0] = function() {
      return o.onFocus && o.onFocus.apply(o, arguments);
    }),
    onBlur: e[1] || (e[1] = function() {
      return o.onBlur && o.onBlur.apply(o, arguments);
    }),
    onKeydown: e[2] || (e[2] = function() {
      return o.onKeyDown && o.onKeyDown.apply(o, arguments);
    }),
    onInput: e[3] || (e[3] = function() {
      return o.onEditableInput && o.onEditableInput.apply(o, arguments);
    }),
    "data-p": o.labelDataP
  }, t.ptm("label")), null, 16, Lo)) : (c(), h("span", y({
    key: 1,
    ref: "focusInput",
    name: t.name,
    id: t.labelId || t.inputId,
    class: [t.cx("label"), t.inputClass, t.labelClass],
    style: [t.inputStyle, t.labelStyle],
    tabindex: t.disabled ? -1 : t.tabindex,
    role: "combobox",
    "aria-label": t.ariaLabel || (o.label === "p-emptylabel" ? void 0 : o.label),
    "aria-labelledby": t.ariaLabelledby,
    "aria-haspopup": "listbox",
    "aria-expanded": r.overlayVisible,
    "aria-controls": t.$id + "_list",
    "aria-activedescendant": r.focused ? o.focusedOptionId : void 0,
    "aria-invalid": t.invalid || void 0,
    "aria-disabled": t.disabled,
    onFocus: e[4] || (e[4] = function() {
      return o.onFocus && o.onFocus.apply(o, arguments);
    }),
    onBlur: e[5] || (e[5] = function() {
      return o.onBlur && o.onBlur.apply(o, arguments);
    }),
    onKeydown: e[6] || (e[6] = function() {
      return o.onKeyDown && o.onKeyDown.apply(o, arguments);
    }),
    "data-p": o.labelDataP
  }, t.ptm("label")), [K(t.$slots, "value", {
    value: t.d_value,
    placeholder: t.placeholder
  }, function() {
    var M;
    return [A(P(o.label === "p-emptylabel" ? " " : (M = o.label) !== null && M !== void 0 ? M : "empty"), 1)];
  })], 16, xo)), o.isClearIconVisible ? K(t.$slots, "clearicon", {
    key: 2,
    class: ee(t.cx("clearIcon")),
    clearCallback: o.onClearClick
  }, function() {
    return [(c(), se(bt(t.clearIcon ? "i" : "TimesIcon"), y({
      ref: "clearIcon",
      class: [t.cx("clearIcon"), t.clearIcon],
      onClick: o.onClearClick
    }, t.ptm("clearIcon"), {
      "data-pc-section": "clearicon"
    }), null, 16, ["class", "onClick"]))];
  }) : H("", !0), l("div", y({
    class: t.cx("dropdown")
  }, t.ptm("dropdown")), [t.loading ? K(t.$slots, "loadingicon", {
    key: 0,
    class: ee(t.cx("loadingIcon"))
  }, function() {
    return [t.loadingIcon ? (c(), h("span", y({
      key: 0,
      class: [t.cx("loadingIcon"), "pi-spin", t.loadingIcon],
      "aria-hidden": "true"
    }, t.ptm("loadingIcon")), null, 16)) : (c(), se(d, y({
      key: 1,
      class: t.cx("loadingIcon"),
      spin: "",
      "aria-hidden": "true"
    }, t.ptm("loadingIcon")), null, 16, ["class"]))];
  }) : K(t.$slots, "dropdownicon", {
    key: 1,
    class: ee(t.cx("dropdownIcon"))
  }, function() {
    return [(c(), se(bt(t.dropdownIcon ? "span" : "ChevronDownIcon"), y({
      class: [t.cx("dropdownIcon"), t.dropdownIcon],
      "aria-hidden": "true",
      "data-p": o.dropdownIconDataP
    }, t.ptm("dropdownIcon")), null, 16, ["class", "data-p"]))];
  })], 16), C(g, {
    appendTo: t.appendTo
  }, {
    default: he(function() {
      return [C(Ut, y({
        name: "p-anchored-overlay",
        onEnter: o.onOverlayEnter,
        onAfterEnter: o.onOverlayAfterEnter,
        onLeave: o.onOverlayLeave,
        onAfterLeave: o.onOverlayAfterLeave
      }, t.ptm("transition")), {
        default: he(function() {
          return [r.overlayVisible ? (c(), h("div", y({
            key: 0,
            ref: o.overlayRef,
            class: [t.cx("overlay"), t.panelClass, t.overlayClass],
            style: [t.panelStyle, t.overlayStyle],
            onClick: e[10] || (e[10] = function() {
              return o.onOverlayClick && o.onOverlayClick.apply(o, arguments);
            }),
            onKeydown: e[11] || (e[11] = function() {
              return o.onOverlayKeyDown && o.onOverlayKeyDown.apply(o, arguments);
            }),
            "data-p": o.overlayDataP
          }, t.ptm("overlay")), [l("span", y({
            ref: "firstHiddenFocusableElementOnOverlay",
            role: "presentation",
            "aria-hidden": "true",
            class: "p-hidden-accessible p-hidden-focusable",
            tabindex: 0,
            onFocus: e[7] || (e[7] = function() {
              return o.onFirstHiddenFocus && o.onFirstHiddenFocus.apply(o, arguments);
            })
          }, t.ptm("hiddenFirstFocusableEl"), {
            "data-p-hidden-accessible": !0,
            "data-p-hidden-focusable": !0
          }), null, 16), K(t.$slots, "header", {
            value: t.d_value,
            options: o.visibleOptions
          }), t.filter ? (c(), h("div", y({
            key: 0,
            class: t.cx("header")
          }, t.ptm("header")), [C(w, {
            unstyled: t.unstyled,
            pt: t.ptm("pcFilterContainer")
          }, {
            default: he(function() {
              return [C(u, {
                ref: "filterInput",
                type: "text",
                value: r.filterValue,
                onVnodeMounted: o.onFilterUpdated,
                onVnodeUpdated: o.onFilterUpdated,
                class: ee(t.cx("pcFilter")),
                placeholder: t.filterPlaceholder,
                variant: t.variant,
                unstyled: t.unstyled,
                role: "searchbox",
                autocomplete: "off",
                "aria-owns": t.$id + "_list",
                "aria-activedescendant": o.focusedOptionId,
                onKeydown: o.onFilterKeyDown,
                onBlur: o.onFilterBlur,
                onInput: o.onFilterChange,
                pt: t.ptm("pcFilter"),
                formControl: {
                  novalidate: !0
                }
              }, null, 8, ["value", "onVnodeMounted", "onVnodeUpdated", "class", "placeholder", "variant", "unstyled", "aria-owns", "aria-activedescendant", "onKeydown", "onBlur", "onInput", "pt"]), C(k, {
                unstyled: t.unstyled,
                pt: t.ptm("pcFilterIconContainer")
              }, {
                default: he(function() {
                  return [K(t.$slots, "filtericon", {}, function() {
                    return [t.filterIcon ? (c(), h("span", y({
                      key: 0,
                      class: t.filterIcon
                    }, t.ptm("filterIcon")), null, 16)) : (c(), se(v, Mn(y({
                      key: 1
                    }, t.ptm("filterIcon"))), null, 16))];
                  })];
                }),
                _: 3
              }, 8, ["unstyled", "pt"])];
            }),
            _: 3
          }, 8, ["unstyled", "pt"]), l("span", y({
            role: "status",
            "aria-live": "polite",
            class: "p-hidden-accessible"
          }, t.ptm("hiddenFilterResult"), {
            "data-p-hidden-accessible": !0
          }), P(o.filterResultMessageText), 17)], 16)) : H("", !0), l("div", y({
            class: t.cx("listContainer"),
            style: {
              "max-height": o.virtualScrollerDisabled ? t.scrollHeight : ""
            }
          }, t.ptm("listContainer")), [C(m, y({
            ref: o.virtualScrollerRef
          }, t.virtualScrollerOptions, {
            items: o.visibleOptions,
            style: {
              height: t.scrollHeight
            },
            tabindex: -1,
            disabled: o.virtualScrollerDisabled,
            pt: t.ptm("virtualScroller")
          }), Tn({
            content: he(function(M) {
              var L = M.styleClass, _ = M.contentRef, j = M.items, O = M.getItemOptions, X = M.contentStyle, D = M.itemSize;
              return [l("ul", y({
                ref: function(F) {
                  return o.listRef(F, _);
                },
                id: t.$id + "_list",
                class: [t.cx("list"), L],
                style: X,
                role: "listbox"
              }, t.ptm("list")), [(c(!0), h(Q, null, fe(j, function(T, F) {
                return c(), h(Q, {
                  key: o.getOptionRenderKey(T, o.getOptionIndex(F, O))
                }, [o.isOptionGroup(T) ? (c(), h("li", y({
                  key: 0,
                  id: t.$id + "_" + o.getOptionIndex(F, O),
                  style: {
                    height: D ? D + "px" : void 0
                  },
                  class: t.cx("optionGroup"),
                  role: "option"
                }, {
                  ref_for: !0
                }, t.ptm("optionGroup")), [K(t.$slots, "optiongroup", {
                  option: T.optionGroup,
                  index: o.getOptionIndex(F, O)
                }, function() {
                  return [l("span", y({
                    class: t.cx("optionGroupLabel")
                  }, {
                    ref_for: !0
                  }, t.ptm("optionGroupLabel")), P(o.getOptionGroupLabel(T.optionGroup)), 17)];
                })], 16, zo)) : Ve((c(), h("li", y({
                  key: 1,
                  id: t.$id + "_" + o.getOptionIndex(F, O),
                  class: t.cx("option", {
                    option: T,
                    focusedOption: o.getOptionIndex(F, O)
                  }),
                  style: {
                    height: D ? D + "px" : void 0
                  },
                  role: "option",
                  "aria-label": o.getOptionLabel(T),
                  "aria-selected": o.isSelected(T),
                  "aria-disabled": o.isOptionDisabled(T),
                  "aria-setsize": o.ariaSetSize,
                  "aria-posinset": o.getAriaPosInset(o.getOptionIndex(F, O)),
                  onMousedown: function(G) {
                    return o.onOptionSelect(G, T);
                  },
                  onMousemove: function(G) {
                    return o.onOptionMouseMove(G, o.getOptionIndex(F, O));
                  },
                  onClick: e[8] || (e[8] = pe(function() {
                  }, ["stop"])),
                  "data-p-selected": !t.checkmark && o.isSelected(T),
                  "data-p-focused": r.focusedOptionIndex === o.getOptionIndex(F, O),
                  "data-p-disabled": o.isOptionDisabled(T)
                }, {
                  ref_for: !0
                }, o.getPTItemOptions(T, O, F, "option")), [t.checkmark ? (c(), h(Q, {
                  key: 0
                }, [o.isSelected(T) ? (c(), se($, y({
                  key: 0,
                  class: t.cx("optionCheckIcon")
                }, {
                  ref_for: !0
                }, t.ptm("optionCheckIcon")), null, 16, ["class"])) : (c(), se(I, y({
                  key: 1,
                  class: t.cx("optionBlankIcon")
                }, {
                  ref_for: !0
                }, t.ptm("optionBlankIcon")), null, 16, ["class"]))], 64)) : H("", !0), K(t.$slots, "option", {
                  option: T,
                  selected: o.isSelected(T),
                  index: o.getOptionIndex(F, O)
                }, function() {
                  return [l("span", y({
                    class: t.cx("optionLabel")
                  }, {
                    ref_for: !0
                  }, t.ptm("optionLabel")), P(o.getOptionLabel(T)), 17)];
                })], 16, Mo)), [[E]])], 64);
              }), 128)), r.filterValue && (!j || j && j.length === 0) ? (c(), h("li", y({
                key: 0,
                class: t.cx("emptyMessage"),
                role: "option"
              }, t.ptm("emptyMessage"), {
                "data-p-hidden-accessible": !0
              }), [K(t.$slots, "emptyfilter", {}, function() {
                return [A(P(o.emptyFilterMessageText), 1)];
              })], 16)) : !t.options || t.options && t.options.length === 0 ? (c(), h("li", y({
                key: 1,
                class: t.cx("emptyMessage"),
                role: "option"
              }, t.ptm("emptyMessage"), {
                "data-p-hidden-accessible": !0
              }), [K(t.$slots, "empty", {}, function() {
                return [A(P(o.emptyMessageText), 1)];
              })], 16)) : H("", !0)], 16, Vo)];
            }),
            _: 2
          }, [t.$slots.loader ? {
            name: "loader",
            fn: he(function(M) {
              var L = M.options;
              return [K(t.$slots, "loader", {
                options: L
              })];
            }),
            key: "0"
          } : void 0]), 1040, ["items", "style", "disabled", "pt"])], 16), K(t.$slots, "footer", {
            value: t.d_value,
            options: o.visibleOptions
          }), !t.options || t.options && t.options.length === 0 ? (c(), h("span", y({
            key: 1,
            role: "status",
            "aria-live": "polite",
            class: "p-hidden-accessible"
          }, t.ptm("hiddenEmptyMessage"), {
            "data-p-hidden-accessible": !0
          }), P(o.emptyMessageText), 17)) : H("", !0), l("span", y({
            role: "status",
            "aria-live": "polite",
            class: "p-hidden-accessible"
          }, t.ptm("hiddenSelectedMessage"), {
            "data-p-hidden-accessible": !0
          }), P(o.selectedMessageText), 17), l("span", y({
            ref: "lastHiddenFocusableElementOnOverlay",
            role: "presentation",
            "aria-hidden": "true",
            class: "p-hidden-accessible p-hidden-focusable",
            tabindex: 0,
            onFocus: e[9] || (e[9] = function() {
              return o.onLastHiddenFocus && o.onLastHiddenFocus.apply(o, arguments);
            })
          }, t.ptm("hiddenLastFocusableEl"), {
            "data-p-hidden-accessible": !0,
            "data-p-hidden-focusable": !0
          }), null, 16)], 16, $o)) : H("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onLeave", "onAfterLeave"])];
    }),
    _: 3
  }, 8, ["appendTo"])], 16, Oo);
}
ze.render = To;
var Ho = `
    .p-textarea {
        font-family: inherit;
        font-feature-settings: inherit;
        font-size: 1rem;
        color: dt('textarea.color');
        background: dt('textarea.background');
        padding-block: dt('textarea.padding.y');
        padding-inline: dt('textarea.padding.x');
        border: 1px solid dt('textarea.border.color');
        transition:
            background dt('textarea.transition.duration'),
            color dt('textarea.transition.duration'),
            border-color dt('textarea.transition.duration'),
            outline-color dt('textarea.transition.duration'),
            box-shadow dt('textarea.transition.duration');
        appearance: none;
        border-radius: dt('textarea.border.radius');
        outline-color: transparent;
        box-shadow: dt('textarea.shadow');
    }

    .p-textarea:enabled:hover {
        border-color: dt('textarea.hover.border.color');
    }

    .p-textarea:enabled:focus {
        border-color: dt('textarea.focus.border.color');
        box-shadow: dt('textarea.focus.ring.shadow');
        outline: dt('textarea.focus.ring.width') dt('textarea.focus.ring.style') dt('textarea.focus.ring.color');
        outline-offset: dt('textarea.focus.ring.offset');
    }

    .p-textarea.p-invalid {
        border-color: dt('textarea.invalid.border.color');
    }

    .p-textarea.p-variant-filled {
        background: dt('textarea.filled.background');
    }

    .p-textarea.p-variant-filled:enabled:hover {
        background: dt('textarea.filled.hover.background');
    }

    .p-textarea.p-variant-filled:enabled:focus {
        background: dt('textarea.filled.focus.background');
    }

    .p-textarea:disabled {
        opacity: 1;
        background: dt('textarea.disabled.background');
        color: dt('textarea.disabled.color');
    }

    .p-textarea::placeholder {
        color: dt('textarea.placeholder.color');
    }

    .p-textarea.p-invalid::placeholder {
        color: dt('textarea.invalid.placeholder.color');
    }

    .p-textarea-fluid {
        width: 100%;
    }

    .p-textarea-resizable {
        overflow: hidden;
        resize: none;
    }

    .p-textarea-sm {
        font-size: dt('textarea.sm.font.size');
        padding-block: dt('textarea.sm.padding.y');
        padding-inline: dt('textarea.sm.padding.x');
    }

    .p-textarea-lg {
        font-size: dt('textarea.lg.font.size');
        padding-block: dt('textarea.lg.padding.y');
        padding-inline: dt('textarea.lg.padding.x');
    }
`, Fo = {
  root: function(e) {
    var n = e.instance, i = e.props;
    return ["p-textarea p-component", {
      "p-filled": n.$filled,
      "p-textarea-resizable ": i.autoResize,
      "p-textarea-sm p-inputfield-sm": i.size === "small",
      "p-textarea-lg p-inputfield-lg": i.size === "large",
      "p-invalid": n.$invalid,
      "p-variant-filled": n.$variant === "filled",
      "p-textarea-fluid": n.$fluid
    }];
  }
}, Ao = ge.extend({
  name: "textarea",
  style: Ho,
  classes: Fo
}), Do = {
  name: "BaseTextarea",
  extends: dt,
  props: {
    autoResize: Boolean
  },
  style: Ao,
  provide: function() {
    return {
      $pcTextarea: this,
      $parentInstance: this
    };
  }
};
function Ae(t) {
  "@babel/helpers - typeof";
  return Ae = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Ae(t);
}
function Bo(t, e, n) {
  return (e = Po(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function Po(t) {
  var e = Eo(t, "string");
  return Ae(e) == "symbol" ? e : e + "";
}
function Eo(t, e) {
  if (Ae(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var i = n.call(t, e);
    if (Ae(i) != "object") return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var nn = {
  name: "Textarea",
  extends: Do,
  inheritAttrs: !1,
  observer: null,
  mounted: function() {
    var e = this;
    this.autoResize && (this.observer = new ResizeObserver(function() {
      requestAnimationFrame(function() {
        e.resize();
      });
    }), this.observer.observe(this.$el));
  },
  updated: function() {
    this.autoResize && this.resize();
  },
  beforeUnmount: function() {
    this.observer && this.observer.disconnect();
  },
  methods: {
    resize: function() {
      if (this.$el.offsetParent) {
        var e = this.$el.style.height, n = parseInt(e) || 0, i = this.$el.scrollHeight, r = !n || i > n, o = n && i < n;
        o ? (this.$el.style.height = "auto", this.$el.style.height = "".concat(this.$el.scrollHeight, "px")) : r && (this.$el.style.height = "".concat(i, "px"));
      }
    },
    onInput: function(e) {
      this.autoResize && this.resize(), this.writeValue(e.target.value, e);
    }
  },
  computed: {
    attrs: function() {
      return y(this.ptmi("root", {
        context: {
          filled: this.$filled,
          disabled: this.disabled
        }
      }), this.formField);
    },
    dataP: function() {
      return me(Bo({
        invalid: this.$invalid,
        fluid: this.$fluid,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    }
  }
}, Ro = ["value", "name", "disabled", "aria-invalid", "data-p"];
function Ko(t, e, n, i, r, o) {
  return c(), h("textarea", y({
    class: t.cx("root"),
    value: t.d_value,
    name: t.name,
    disabled: t.disabled,
    "aria-invalid": t.invalid || void 0,
    "data-p": o.dataP,
    onInput: e[0] || (e[0] = function() {
      return o.onInput && o.onInput.apply(o, arguments);
    })
  }, o.attrs), null, 16, Ro);
}
nn.render = Ko;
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
`, jo = {
  root: {
    position: "relative"
  }
}, Uo = {
  root: function(e) {
    var n = e.instance, i = e.props;
    return ["p-toggleswitch p-component", {
      "p-toggleswitch-checked": n.checked,
      "p-disabled": i.disabled,
      "p-invalid": n.$invalid
    }];
  },
  input: "p-toggleswitch-input",
  slider: "p-toggleswitch-slider",
  handle: "p-toggleswitch-handle"
}, No = ge.extend({
  name: "toggleswitch",
  style: _o,
  classes: Uo,
  inlineStyles: jo
}), Go = {
  name: "BaseToggleSwitch",
  extends: rt,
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
  style: No,
  provide: function() {
    return {
      $pcToggleSwitch: this,
      $parentInstance: this
    };
  }
}, Ke = {
  name: "ToggleSwitch",
  extends: Go,
  inheritAttrs: !1,
  emits: ["change", "focus", "blur"],
  methods: {
    getPTOptions: function(e) {
      var n = e === "root" ? this.ptmi : this.ptm;
      return n(e, {
        context: {
          checked: this.checked,
          disabled: this.disabled
        }
      });
    },
    onChange: function(e) {
      if (!this.disabled && !this.readonly) {
        var n = this.checked ? this.falseValue : this.trueValue;
        this.writeValue(n, e), this.$emit("change", e);
      }
    },
    onFocus: function(e) {
      this.$emit("focus", e);
    },
    onBlur: function(e) {
      var n, i;
      this.$emit("blur", e), (n = (i = this.formField).onBlur) === null || n === void 0 || n.call(i, e);
    }
  },
  computed: {
    checked: function() {
      return this.d_value === this.trueValue;
    },
    dataP: function() {
      return me({
        checked: this.checked,
        disabled: this.disabled,
        invalid: this.$invalid
      });
    }
  }
}, Wo = ["data-p-checked", "data-p-disabled", "data-p"], Xo = ["id", "checked", "tabindex", "disabled", "readonly", "aria-checked", "aria-labelledby", "aria-label", "aria-invalid"], qo = ["data-p"], Zo = ["data-p"];
function Yo(t, e, n, i, r, o) {
  return c(), h("div", y({
    class: t.cx("root"),
    style: t.sx("root")
  }, o.getPTOptions("root"), {
    "data-p-checked": o.checked,
    "data-p-disabled": t.disabled,
    "data-p": o.dataP
  }), [l("input", y({
    id: t.inputId,
    type: "checkbox",
    role: "switch",
    class: [t.cx("input"), t.inputClass],
    style: t.inputStyle,
    checked: o.checked,
    tabindex: t.tabindex,
    disabled: t.disabled,
    readonly: t.readonly,
    "aria-checked": o.checked,
    "aria-labelledby": t.ariaLabelledby,
    "aria-label": t.ariaLabel,
    "aria-invalid": t.invalid || void 0,
    onFocus: e[0] || (e[0] = function() {
      return o.onFocus && o.onFocus.apply(o, arguments);
    }),
    onBlur: e[1] || (e[1] = function() {
      return o.onBlur && o.onBlur.apply(o, arguments);
    }),
    onChange: e[2] || (e[2] = function() {
      return o.onChange && o.onChange.apply(o, arguments);
    })
  }, o.getPTOptions("input")), null, 16, Xo), l("div", y({
    class: t.cx("slider")
  }, o.getPTOptions("slider"), {
    "data-p": o.dataP
  }), [l("div", y({
    class: t.cx("handle")
  }, o.getPTOptions("handle"), {
    "data-p": o.dataP
  }), [K(t.$slots, "handle", {
    checked: o.checked
  })], 16, Zo)], 16, qo)], 16, Wo);
}
Ke.render = Yo;
const je = new Rn({ html: !1, linkify: !0 }), Jo = je.validateLink.bind(je);
je.validateLink = (t) => {
  if (t.startsWith("//") || t.includes("\\") || !Jo(t)) return !1;
  const e = /^[a-z][a-z0-9+.-]*:/i.exec(t)?.[0].toLowerCase();
  return e === void 0 || e === "http:" || e === "https:" || e === "mailto:";
};
function Qo(t) {
  return je.render(t);
}
function er(t, e) {
  if (t.button !== 0 || t.defaultPrevented || t.metaKey || t.ctrlKey || t.altKey || t.shiftKey) return;
  const i = (t.target instanceof Element ? t.target.closest("a[href]") : null)?.getAttribute("href");
  i?.startsWith("/") && !i.startsWith("//") && (t.preventDefault(), e(i));
}
const tr = {
  class: "ap-card chat-appearance",
  "aria-labelledby": "chat-appearance-heading"
}, nr = { class: "chat-settings chat-nav-settings" }, ir = {
  class: "chat-settings-title",
  "aria-hidden": "true"
}, or = { class: "chat-settings-icon" }, rr = { class: "chat-nav-controls" }, lr = { class: "chat-nav-visibility" }, ar = {
  key: 0,
  class: "chat-field chat-placement"
}, sr = { class: "chat-nav-note" }, dr = { class: "chat-profile-grid" }, ur = { class: "chat-settings-legend" }, cr = {
  class: "chat-settings-title",
  "aria-hidden": "true"
}, pr = { class: "chat-settings-icon" }, hr = { class: "chat-setting-toggles" }, fr = { class: "chat-setting-toggle" }, gr = ["for"], vr = { class: "chat-setting-toggle" }, mr = ["for"], br = { class: "chat-intro-options" }, yr = { class: "chat-field" }, wr = ["id"], kr = {
  key: 0,
  class: "chat-field"
}, Ir = ["id"], Sr = { class: "chat-field" }, Cr = { class: "chat-preview" }, Or = ["data-alignment", "innerHTML"], Lr = { class: "chat-field" }, xr = ["id"], $r = {
  key: 1,
  class: "chat-field"
}, Vr = ["^selected", "onChange"], zr = {
  key: 2,
  class: "chat-field"
}, Mr = ["^selected", "onChange"], Tr = /* @__PURE__ */ ot({
  __name: "ChatAppearance",
  props: /* @__PURE__ */ Fn({
    chatEntryHidden: { type: Boolean }
  }, {
    modelValue: { required: !0 },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(t) {
    const e = Hn(t, "modelValue"), n = [
      { key: "sessions", label: "Chats page", icon: "tabler:messages" },
      { key: "sidebar", label: "Sidebar chat", icon: "tabler:layout-sidebar-right" }
    ], i = [{ label: "First", value: "first" }, { label: "Last", value: "last" }], r = [
      { label: "Default", value: "default" },
      { label: "Custom Markdown", value: "markdown" },
      { label: "Hidden", value: "hidden" }
    ], o = [
      { label: "Left", value: "left" },
      { label: "Center", value: "center" },
      { label: "Right", value: "right" }
    ], d = [{ label: "All available agents", value: "all" }, { label: "Selected agents", value: "selected" }], u = J(() => Object.fromEntries(n.map(({ key: I }) => {
      const m = e.value[I];
      return [I, m.intro === "markdown" ? Qo(m.markdown) : ""];
    })));
    function v(I) {
      const m = I.detail?.selected;
      return Array.isArray(m) ? m.filter((g) => typeof g == "string") : void 0;
    }
    function k(I, m) {
      m ? I.allowed_agents = I.default_agent ? [I.default_agent] : [] : delete I.allowed_agents;
    }
    function w(I, m) {
      const g = v(m);
      g && (I.allowed_agents = g);
    }
    function $(I, m) {
      const g = v(m);
      g?.[0] ? I.default_agent = g[0] : g && delete I.default_agent;
    }
    return (I, m) => (c(), h("section", tr, [
      m[11] || (m[11] = l("h2", {
        id: "chat-appearance-heading",
        class: "ap-h"
      }, "Chat", -1)),
      l("fieldset", nr, [
        m[6] || (m[6] = l("legend", { class: "chat-settings-legend" }, "Main navigation", -1)),
        l("div", ir, [
          l("span", or, [
            C(s(z), { icon: "tabler:menu-2" })
          ]),
          m[3] || (m[3] = A(" Main navigation ", -1))
        ]),
        l("div", rr, [
          l("div", lr, [
            C(s(Ke), {
              modelValue: e.value.navigation.visible,
              "onUpdate:modelValue": m[0] || (m[0] = (g) => e.value.navigation.visible = g),
              "input-id": "chat-nav-visible"
            }, null, 8, ["modelValue"]),
            m[4] || (m[4] = l("label", { for: "chat-nav-visible" }, "Show New chat", -1))
          ]),
          t.chatEntryHidden ? (c(), h("div", ar, [
            m[5] || (m[5] = l("span", { id: "chat-placement-label" }, "Placement", -1)),
            C(s(ze), {
              modelValue: e.value.navigation.placement,
              "onUpdate:modelValue": m[1] || (m[1] = (g) => e.value.navigation.placement = g),
              options: i,
              "option-label": "label",
              "option-value": "value",
              disabled: !e.value.navigation.visible,
              "aria-labelledby": "chat-placement-label",
              fluid: ""
            }, null, 8, ["modelValue", "disabled"])
          ])) : H("", !0)
        ]),
        l("p", sr, P(t.chatEntryHidden ? "The Chat entry is hidden, so New chat has a row of its own." : "New chat is the + on the Chat entry."), 1)
      ]),
      l("div", dr, [
        (c(), h(Q, null, fe(n, ({ key: g, label: E, icon: M }) => l("fieldset", {
          key: g,
          class: "chat-settings"
        }, [
          l("legend", ur, P(E), 1),
          l("div", cr, [
            l("span", pr, [
              C(s(z), { icon: M }, null, 8, ["icon"])
            ]),
            A(" " + P(E), 1)
          ]),
          l("div", hr, [
            l("div", fr, [
              l("label", {
                for: `chat-${g}-message`
              }, "Show message field", 8, gr),
              C(s(Ke), {
                modelValue: e.value[g].show_message,
                "onUpdate:modelValue": (L) => e.value[g].show_message = L,
                "input-id": `chat-${g}-message`
              }, null, 8, ["modelValue", "onUpdate:modelValue", "input-id"])
            ]),
            l("div", vr, [
              l("label", {
                for: `chat-${g}-picker`
              }, "Show agent picker", 8, mr),
              C(s(Ke), {
                modelValue: e.value[g].show_agent_picker,
                "onUpdate:modelValue": (L) => e.value[g].show_agent_picker = L,
                "input-id": `chat-${g}-picker`
              }, null, 8, ["modelValue", "onUpdate:modelValue", "input-id"])
            ])
          ]),
          l("div", br, [
            l("div", yr, [
              l("span", {
                id: `chat-${g}-intro-label`
              }, "Intro", 8, wr),
              C(s(ze), {
                modelValue: e.value[g].intro,
                "onUpdate:modelValue": (L) => e.value[g].intro = L,
                options: r,
                "option-label": "label",
                "option-value": "value",
                "aria-labelledby": `chat-${g}-intro-label`,
                fluid: ""
              }, null, 8, ["modelValue", "onUpdate:modelValue", "aria-labelledby"])
            ]),
            e.value[g].intro === "markdown" ? (c(), h("div", kr, [
              l("span", {
                id: `chat-${g}-alignment-label`
              }, "Text alignment", 8, Ir),
              C(s(ze), {
                modelValue: e.value[g].markdown_alignment,
                "onUpdate:modelValue": (L) => e.value[g].markdown_alignment = L,
                options: o,
                "option-label": "label",
                "option-value": "value",
                "aria-labelledby": `chat-${g}-alignment-label`,
                fluid: ""
              }, null, 8, ["modelValue", "onUpdate:modelValue", "aria-labelledby"])
            ])) : H("", !0)
          ]),
          e.value[g].intro === "markdown" ? (c(), h(Q, { key: 0 }, [
            l("label", Sr, [
              m[7] || (m[7] = l("span", null, "Intro Markdown", -1)),
              C(s(nn), {
                modelValue: e.value[g].markdown,
                "onUpdate:modelValue": (L) => e.value[g].markdown = L,
                rows: "4",
                fluid: ""
              }, null, 8, ["modelValue", "onUpdate:modelValue"])
            ]),
            l("details", Cr, [
              m[8] || (m[8] = l("summary", null, "Preview intro", -1)),
              l("div", {
                class: "kx-chat-intro-markdown",
                "data-alignment": e.value[g].markdown_alignment,
                innerHTML: u.value[g],
                onClick: m[2] || (m[2] = (L) => s(er)(L, s(Re).navigate))
              }, null, 8, Or)
            ])
          ], 64)) : H("", !0),
          l("div", Lr, [
            l("span", {
              id: `chat-${g}-available-label`
            }, "Available agents", 8, xr),
            C(s(ze), {
              "model-value": e.value[g].allowed_agents === void 0 ? "all" : "selected",
              options: d,
              "option-label": "label",
              "option-value": "value",
              "aria-labelledby": `chat-${g}-available-label`,
              fluid: "",
              "onUpdate:modelValue": (L) => k(e.value[g], L === "selected")
            }, null, 8, ["model-value", "aria-labelledby", "onUpdate:modelValue"])
          ]),
          e.value[g].allowed_agents ? (c(), h("div", $r, [
            m[9] || (m[9] = l("span", null, "Allowed agents", -1)),
            l("wc-agent-picker", {
              "^selected": JSON.stringify(e.value[g].allowed_agents),
              placeholder: "Search for agents to allow",
              onChange: pe((L) => w(e.value[g], L), ["stop"])
            }, null, 40, Vr)
          ])) : H("", !0),
          e.value[g].show_agent_picker ? H("", !0) : (c(), h("div", zr, [
            m[10] || (m[10] = l("span", null, "Default agent", -1)),
            l("wc-agent-picker", {
              multi: "false",
              "^selected": JSON.stringify(e.value[g].default_agent ? [e.value[g].default_agent] : []),
              placeholder: "Select the default agent",
              onChange: pe((L) => $(e.value[g], L), ["stop"])
            }, null, 40, Mr)
          ]))
        ])), 64))
      ])
    ]));
  }
});
function Ht(t) {
  return { intro: "default", markdown: "", markdown_alignment: "left", show_message: t === "sessions", show_agent_picker: !0 };
}
function Ft(t) {
  return {
    navigation: { visible: !0, placement: "first", ...t?.navigation },
    sessions: { ...Ht("sessions"), ...t?.sessions },
    sidebar: { ...Ht("sidebar"), ...t?.sidebar }
  };
}
function Hr(t) {
  for (const [e, n] of [["Sessions page", t.sessions], ["Sidebar chat", t.sidebar]]) {
    if (n.intro === "markdown" && !n.markdown.trim()) return e + " needs a Markdown intro.";
    if (new TextEncoder().encode(n.markdown).byteLength > 32768) return e + " intro exceeds 32 KiB.";
    if (n.allowed_agents && (n.allowed_agents.length === 0 || n.allowed_agents.length > 100))
      return e + " needs between 1 and 100 selected agents.";
    if (!n.show_agent_picker) {
      if (!n.default_agent) return e + " needs a default agent.";
      if (n.allowed_agents && !n.allowed_agents.includes(n.default_agent))
        return e + " must include the default agent in its selected agents.";
    }
  }
  return "";
}
const Fr = { class: "ap" }, Ar = { class: "ap-body" }, Dr = { class: "ap-bar" }, Br = {
  key: 0,
  class: "ap-dirty ap-dirty-warn"
}, Pr = {
  key: 1,
  class: "ap-dirty ap-dirty-warn",
  role: "status"
}, Er = {
  key: 2,
  class: "ap-dirty"
}, Rr = ["disabled"], Kr = ["disabled"], _r = {
  key: 0,
  class: "ap-msg ap-err"
}, jr = {
  key: 1,
  class: "kx-loading"
}, Ur = {
  key: 2,
  class: "ap-grid"
}, Nr = { class: "ap-side" }, Gr = { class: "ap-card" }, Wr = { class: "ap-h" }, Xr = { class: "ap-logo" }, qr = { class: "ap-logo-prev" }, Zr = ["src"], Yr = { class: "ap-logo-actions" }, Jr = ["accept", "disabled"], Qr = { class: "ap-hint" }, el = { class: "ap-tone" }, tl = ["placeholder"], nl = {
  key: 0,
  class: "ap-tone-warn",
  role: "alert"
}, il = {
  class: "ap-theme-modes",
  role: "group",
  "aria-label": "Color scheme"
}, ol = ["aria-pressed", "onClick"], rl = { class: "ap-card" }, ll = { class: "ap-h" }, al = { class: "ap-layouts" }, sl = { class: "ap-lo-name" }, dl = { class: "ap-lo-name" }, ul = { class: "ap-card ap-legend" }, cl = { class: "ap-h" }, pl = { class: "ap-tips" }, hl = { class: "ap-content" }, fl = { class: "ap-card ap-structure" }, gl = { class: "ap-h" }, vl = ["onDragover", "onDragleave", "onDrop"], ml = ["onDrop"], bl = ["onDragstart"], yl = {
  key: 1,
  class: "ap-grip ap-grip-ghost",
  "aria-hidden": "true"
}, wl = ["value", "onInput"], kl = { class: "ap-tile ap-tile-muted" }, Il = { class: "ap-field ap-field-strong ap-field-static kx-cut" }, Sl = { class: "ap-count" }, Cl = ["onClick"], Ol = {
  key: 0,
  class: "ap-drop-hint"
}, Ll = ["onDrop"], xl = ["onDragstart"], $l = ["value", "onInput"], Vl = { class: "ap-path" }, zl = {
  key: 0,
  class: "ap-pill kx-tag-sm"
}, Ml = {
  key: 1,
  class: "ap-pill kx-tag-sm ap-pill-home"
}, Tl = ["aria-label", "title", "onClick"], Hl = ["onClick"], Fl = {
  key: 0,
  class: "ap-hidden"
}, Al = {
  key: 0,
  class: "ap-hidden-list"
}, Dl = { class: "ap-tile" }, Bl = { class: "ap-field ap-field-strong ap-field-static kx-cut" }, Pl = ["onClick"], El = /* @__PURE__ */ ot({
  __name: "appearance",
  setup(t) {
    const e = R(!0), n = R(!1), i = R("");
    function r(x, a) {
      return x?.response?.data?.error || x?.message || a;
    }
    const o = R("vertical"), d = R(Re.getThemeMode?.() ?? "auto"), u = R([]), v = R([]), k = R({}), w = R(!1), $ = R(""), I = R(""), m = R(), g = J(() => Bn(m.value)), E = J(() => Pn(m.value)), M = En({ logoUrl: I, limits: m, error: i, apiError: r }), { uploadingLogo: L, uploadLogo: _, removeLogo: j } = M, O = R(""), X = R(Ot), D = J({
      // PrimeVue's <ColorPicker format="hex"> exchanges a BARE rrggbb string, while the stored
      // setting and the hex text field both keep the #-prefixed form — so strip on the way in
      // and re-add on the way out. Falling back to defaultTone keeps the swatch showing the live
      // theme tone while the setting is unset.
      get: () => (O.value || X.value).trim().replace(/^#/, ""),
      set: (x) => {
        const a = String(x ?? "").replace(/^#/, "");
        O.value = a ? `#${a}` : "";
      }
    });
    function T() {
      O.value = "";
    }
    function F(x) {
      d.value = x, Re.setThemeMode(x);
    }
    const U = J(() => O.value.trim() ? oi(O.value) : null), G = J(() => !!O.value.trim() && U.value === null), B = J(() => G.value || !!U.value && !U.value.ok), W = J(() => G.value ? "Enter a valid hex color, e.g. #2563eb." : U.value && !U.value.ok ? U.value.reason : ""), te = R(""), q = R(Ft()), Z = J(() => !u.value.some((x) => x.route_name === "sessions" && !x.hidden));
    let Y = "";
    const oe = J(() => Hr(q.value)), f = R(""), p = () => JSON.stringify({
      layout: o.value,
      cats: v.value,
      overrides: k.value,
      title: $.value,
      logo: I.value,
      home: te.value,
      tone: O.value,
      chat: q.value,
      pos: u.value.map((x) => [x.id, x.category, x.order, !!x.hidden])
    }), S = J(() => p() !== f.value);
    async function N() {
      e.value = !0, i.value = "";
      try {
        const { data: x } = await wt.get("/api/v1/nav/list?manage=1");
        if (!x.success) throw new Error(x.error || "failed to load nav");
        m.value = x.logo_upload, u.value = (x.items ?? []).map((V) => ({ ...V })), o.value = x.layout === "horizontal" ? "horizontal" : "vertical";
        const a = x.config ?? {};
        q.value = Ft(a.chat_appearance), Y = JSON.stringify(q.value), v.value = Array.isArray(a.categories) ? a.categories.map((V) => ({ ...V })) : [], k.value = a.overrides && typeof a.overrides == "object" ? structuredClone(a.overrides) : {}, $.value = typeof a.title == "string" ? a.title : "", I.value = typeof a.logo_url == "string" ? a.logo_url : "";
        const b = typeof a.primary_color == "string" ? a.primary_color : "";
        le = b, O.value = b, te.value = typeof x.home == "string" ? x.home : typeof a.home == "string" ? a.home : "", f.value = p();
      } catch (x) {
        i.value = r(x, "failed to load");
      } finally {
        e.value = !1;
      }
    }
    const ne = ri({ items: u, categories: v, overrides: k, home: te }), {
      setHidden: ie,
      setLabel: de,
      setIcon: Ne,
      hasOverride: De,
      itemsOf: Se,
      editorGroups: on,
      hiddenItems: Ge,
      catByKey: ut,
      dragItemId: rn,
      overGroup: Be,
      onItemDragStart: ln,
      endDrag: Pe,
      onItemDrop: an,
      onGroupDrop: ct,
      onCatDragStart: sn,
      onCatDrop: dn,
      addCategory: pt,
      removeCategory: un,
      renameCategory: cn,
      setCatIcon: pn,
      isHome: Ce,
      setHome: hn
    } = ne;
    let ue = null, We = !1, le = null, ht = null;
    async function fn() {
      try {
        const x = await fetch("/app/css-variables.facade.json", { cache: "no-store" });
        if (!x.ok) return;
        const a = await x.json();
        if (a && typeof a == "object") {
          ht = a;
          const b = a["--p-primary"];
          typeof b == "string" && (X.value = b), le !== null && !We && !O.value.trim() && Ee.value !== !1 && be("");
        }
      } catch {
      }
    }
    function ft(x, a) {
      return Ze(x, a) || Jn(ht, a) || Ze(Ot, a);
    }
    function be(x) {
      window.dispatchEvent(new CustomEvent("kickside:tone-apply", {
        detail: { hostCss: ft(x, ":root"), shadowCss: ft(x, ":host") }
      }));
    }
    jt(() => {
      We = !0, ue && clearTimeout(ue), le !== null && be(le), gt?.();
    });
    async function gn() {
      if (B.value || oe.value) return;
      const x = p(), a = O.value, b = JSON.stringify(q.value);
      n.value = !0, i.value = "";
      try {
        const { data: V } = await wt.put("/api/v1/nav/config", {
          layout: o.value,
          overrides: k.value,
          categories: v.value,
          title: $.value,
          logo_url: I.value,
          home: te.value,
          primary_color: O.value,
          ...b !== Y ? { chat_appearance: JSON.parse(b) } : {}
        });
        if (!V.success) throw new Error(V.error || "save failed");
        f.value = x, Y = b, le = a, be(We || Ee.value === !1 ? le : O.value);
      } catch (V) {
        i.value = r(V, "save failed");
      } finally {
        n.value = !1;
      }
    }
    let gt = null;
    _t(() => {
      d.value = Re.getThemeMode?.() ?? "auto", gt = Dn("@theme", (x) => {
        d.value = x;
      }), fn();
    });
    async function vn() {
      le !== null && S.value || await N();
    }
    const Ee = $n(vn);
    return qe(O, (x) => {
      ue && clearTimeout(ue), ue = null, !(le === null || Ee.value === !1) && (ue = setTimeout(() => be(x), 90));
    }), qe(Ee, (x, a) => {
      le !== null && (a === !0 && x === !1 ? (ue && clearTimeout(ue), ue = null, be(le)) : a === !1 && x === !0 && S.value && be(O.value));
    }), (x, a) => (c(), h("div", Fr, [
      l("div", Ar, [
        l("header", Dr, [
          B.value ? (c(), h("span", Br, P(G.value ? "Invalid color" : "Tone unreadable"), 1)) : oe.value ? (c(), h("span", Pr, P(oe.value), 1)) : S.value ? (c(), h("span", Er, "Unsaved changes")) : H("", !0),
          l("button", {
            class: "ap-btn ap-btn-ghost",
            disabled: !S.value || n.value,
            onClick: N
          }, "Discard", 8, Rr),
          l("button", {
            class: "ap-btn ap-btn-primary",
            disabled: !S.value || n.value || B.value || !!oe.value,
            onClick: gn
          }, [
            C(s(z), {
              icon: n.value ? "tabler:loader-2" : "tabler:device-floppy",
              class: ee(n.value && "spin"),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"]),
            A(" " + P(n.value ? "Saving…" : "Save"), 1)
          ], 8, Kr)
        ]),
        i.value ? (c(), h("div", _r, P(i.value), 1)) : H("", !0),
        e.value ? (c(), h("div", jr, [
          C(s(z), {
            icon: "tabler:loader-2",
            class: "spin"
          }),
          a[14] || (a[14] = A(" Loading…", -1))
        ])) : (c(), h("div", Ur, [
          l("aside", Nr, [
            l("section", Gr, [
              l("header", Wr, [
                C(s(z), {
                  icon: "tabler:photo",
                  "aria-hidden": "true"
                }),
                a[15] || (a[15] = A(" Branding", -1))
              ]),
              a[18] || (a[18] = l("p", { class: "ap-sub" }, "Title and logo apply to everyone on this installation — header, login page, and browser tab.", -1)),
              a[19] || (a[19] = l("label", { class: "ap-blabel" }, "Title", -1)),
              Ve(l("input", {
                "onUpdate:modelValue": a[0] || (a[0] = (b) => $.value = b),
                class: "ap-binput",
                type: "text",
                maxlength: "60",
                placeholder: "KickSide"
              }, null, 512), [
                [yt, $.value]
              ]),
              a[20] || (a[20] = l("label", { class: "ap-blabel" }, "Logo", -1)),
              l("div", Xr, [
                l("span", qr, [
                  I.value ? (c(), h("img", {
                    key: 0,
                    src: I.value,
                    alt: "Logo preview"
                  }, null, 8, Zr)) : (c(), se(s(z), {
                    key: 1,
                    icon: "tabler:photo",
                    "aria-hidden": "true"
                  }))
                ]),
                l("div", Yr, [
                  l("label", {
                    class: ee(["ap-btn ap-btn-ghost", s(L) && "ap-btn-busy"])
                  }, [
                    C(s(z), {
                      icon: s(L) ? "tabler:loader-2" : "tabler:upload",
                      class: ee(s(L) && "spin"),
                      "aria-hidden": "true"
                    }, null, 8, ["icon", "class"]),
                    A(" " + P(s(L) ? "Uploading…" : "Upload") + " ", 1),
                    l("input", {
                      type: "file",
                      accept: g.value,
                      class: "ap-file",
                      disabled: s(L) || !m.value,
                      onChange: a[1] || (a[1] = //@ts-ignore
                      (...b) => s(_) && s(_)(...b))
                    }, null, 40, Jr)
                  ], 2),
                  I.value ? (c(), h("button", {
                    key: 0,
                    class: "ap-btn ap-btn-ghost ap-danger",
                    onClick: a[2] || (a[2] = //@ts-ignore
                    (...b) => s(j) && s(j)(...b))
                  }, [
                    C(s(z), {
                      icon: "tabler:trash",
                      "aria-hidden": "true"
                    }),
                    a[16] || (a[16] = A(" Remove ", -1))
                  ])) : H("", !0)
                ])
              ]),
              l("p", Qr, P(E.value), 1),
              a[21] || (a[21] = l("label", { class: "ap-blabel" }, "Base tone", -1)),
              l("div", el, [
                C(s(Nt), {
                  modelValue: D.value,
                  "onUpdate:modelValue": a[3] || (a[3] = (b) => D.value = b),
                  format: "hex",
                  class: "ap-tone-swatch",
                  pt: { preview: { class: "ap-tone-preview", "aria-label": "Base tone color", "data-testid": "appearance-base-tone-picker" } }
                }, null, 8, ["modelValue"]),
                Ve(l("input", {
                  "onUpdate:modelValue": a[4] || (a[4] = (b) => O.value = b),
                  class: "ap-binput ap-tone-hex",
                  type: "text",
                  maxlength: "7",
                  placeholder: X.value,
                  "aria-label": "Base tone hex"
                }, null, 8, tl), [
                  [yt, O.value]
                ]),
                O.value ? (c(), h("button", {
                  key: 0,
                  class: "ap-btn ap-btn-ghost",
                  onClick: T
                }, [
                  C(s(z), {
                    icon: "tabler:rotate",
                    "aria-hidden": "true"
                  }),
                  a[17] || (a[17] = A(" Reset", -1))
                ])) : H("", !0)
              ]),
              W.value ? (c(), h("p", nl, [
                C(s(z), {
                  icon: "tabler:alert-triangle",
                  "aria-hidden": "true"
                }),
                A(" " + P(W.value), 1)
              ])) : H("", !0),
              a[22] || (a[22] = l("p", { class: "ap-hint" }, "Primary color for buttons, links and accents. Applies across the app instantly.", -1)),
              a[23] || (a[23] = l("label", { class: "ap-blabel" }, "Color scheme", -1)),
              l("div", il, [
                (c(), h(Q, null, fe([
                  { mode: "auto", label: "Auto", icon: "tabler:device-desktop" },
                  { mode: "light", label: "Light", icon: "tabler:sun" },
                  { mode: "dark", label: "Dark", icon: "tabler:moon" }
                ], (b) => l("button", {
                  key: b.mode,
                  type: "button",
                  class: ee(["ap-theme-mode", d.value === b.mode && "ap-theme-mode-on"]),
                  "aria-pressed": d.value === b.mode,
                  onClick: (V) => F(b.mode)
                }, [
                  C(s(z), {
                    icon: b.icon,
                    "aria-hidden": "true"
                  }, null, 8, ["icon"]),
                  A(" " + P(b.label), 1)
                ], 10, ol)), 64))
              ]),
              a[24] || (a[24] = l("p", { class: "ap-hint" }, "Auto follows your browser or operating system setting. Changes apply immediately.", -1))
            ]),
            l("section", rl, [
              l("header", ll, [
                C(s(z), {
                  icon: "tabler:layout-2",
                  "aria-hidden": "true"
                }),
                a[25] || (a[25] = A(" Layout", -1))
              ]),
              a[32] || (a[32] = l("p", { class: "ap-sub" }, "Where navigation sits.", -1)),
              l("div", al, [
                l("button", {
                  class: ee(["ap-lo", o.value === "vertical" && "ap-lo-on"]),
                  onClick: a[5] || (a[5] = (b) => o.value = "vertical")
                }, [
                  a[27] || (a[27] = l("span", { class: "mock mock-v" }, [
                    l("span", { class: "mock-rail" }, [
                      l("i"),
                      l("i"),
                      l("i")
                    ]),
                    l("span", { class: "mock-fill" })
                  ], -1)),
                  l("span", sl, [
                    a[26] || (a[26] = A("Vertical ", -1)),
                    o.value === "vertical" ? (c(), se(s(z), {
                      key: 0,
                      icon: "tabler:circle-check-filled",
                      "aria-hidden": "true"
                    })) : H("", !0)
                  ]),
                  a[28] || (a[28] = l("span", { class: "ap-lo-desc" }, "Sidebar rail", -1))
                ], 2),
                l("button", {
                  class: ee(["ap-lo", o.value === "horizontal" && "ap-lo-on"]),
                  onClick: a[6] || (a[6] = (b) => o.value = "horizontal")
                }, [
                  a[30] || (a[30] = l("span", { class: "mock mock-h" }, [
                    l("span", { class: "mock-top" }, [
                      l("i"),
                      l("i"),
                      l("i")
                    ]),
                    l("span", { class: "mock-fill" })
                  ], -1)),
                  l("span", dl, [
                    a[29] || (a[29] = A("Horizontal ", -1)),
                    o.value === "horizontal" ? (c(), se(s(z), {
                      key: 0,
                      icon: "tabler:circle-check-filled",
                      "aria-hidden": "true"
                    })) : H("", !0)
                  ]),
                  a[31] || (a[31] = l("span", { class: "ap-lo-desc" }, "Top bar", -1))
                ], 2)
              ])
            ]),
            l("section", ul, [
              l("header", cl, [
                C(s(z), {
                  icon: "tabler:info-circle",
                  "aria-hidden": "true"
                }),
                a[33] || (a[33] = A(" How it works", -1))
              ]),
              l("ul", pl, [
                l("li", null, [
                  C(s(z), {
                    icon: "tabler:grip-vertical",
                    "aria-hidden": "true"
                  }),
                  a[34] || (a[34] = A(" Drag to reorder or move between categories.", -1))
                ]),
                l("li", null, [
                  C(s(z), {
                    icon: "tabler:cursor-text",
                    "aria-hidden": "true"
                  }),
                  a[35] || (a[35] = A(" Click a label to rename it.", -1))
                ]),
                l("li", null, [
                  C(s(z), {
                    icon: "tabler:mood-smile",
                    "aria-hidden": "true"
                  }),
                  a[36] || (a[36] = A(" Click an icon to pick a new Tabler glyph.", -1))
                ]),
                l("li", null, [
                  C(s(z), {
                    icon: "tabler:eye-off",
                    "aria-hidden": "true"
                  }),
                  a[37] || (a[37] = A(" Hide a surface without removing its module.", -1))
                ])
              ])
            ])
          ]),
          l("div", hl, [
            C(Tr, {
              modelValue: q.value,
              "onUpdate:modelValue": a[7] || (a[7] = (b) => q.value = b),
              "chat-entry-hidden": Z.value
            }, null, 8, ["modelValue", "chat-entry-hidden"]),
            l("section", fl, [
              l("header", gl, [
                C(s(z), {
                  icon: "tabler:sitemap",
                  "aria-hidden": "true"
                }),
                a[39] || (a[39] = A(" Structure ", -1)),
                l("button", {
                  class: "ap-btn ap-btn-ghost ap-add",
                  onClick: a[8] || (a[8] = //@ts-ignore
                  (...b) => s(pt) && s(pt)(...b))
                }, [
                  C(s(z), {
                    icon: "tabler:folder-plus",
                    "aria-hidden": "true"
                  }),
                  a[38] || (a[38] = A(" Add category", -1))
                ])
              ]),
              (c(!0), h(Q, null, fe(s(on), (b) => (c(), h("div", {
                key: b.key || "_root",
                class: ee(["ap-group", s(Be) === b.key && "ap-group-over"]),
                onDragover: pe((V) => Be.value = b.key, ["prevent"]),
                onDragleave: (V) => s(Be) === b.key && (Be.value = null),
                onDrop: pe((V) => s(ct)(b.key), ["prevent"])
              }, [
                l("div", {
                  class: "ap-group-head",
                  onDragover: a[10] || (a[10] = pe(() => {
                  }, ["prevent"])),
                  onDrop: pe((V) => b.real ? s(dn)(b.key) : s(ct)(b.key), ["prevent", "stop"])
                }, [
                  b.real ? (c(), h("span", {
                    key: 0,
                    class: "ap-grip ap-grip-cat",
                    draggable: "true",
                    title: "Drag to reorder category",
                    onDragstart: (V) => s(sn)(b.key, V),
                    onDragend: a[9] || (a[9] = //@ts-ignore
                    (...V) => s(Pe) && s(Pe)(...V))
                  }, [
                    C(s(z), {
                      icon: "tabler:grip-vertical",
                      "aria-hidden": "true"
                    })
                  ], 40, bl)) : (c(), h("span", yl)),
                  b.real ? (c(), h(Q, { key: 2 }, [
                    C(It, {
                      "model-value": s(ut)(b.key)?.icon || "",
                      fallback: "tabler:folder",
                      "onUpdate:modelValue": (V) => s(pn)(b.key, V)
                    }, null, 8, ["model-value", "onUpdate:modelValue"]),
                    l("input", {
                      value: s(ut)(b.key)?.label,
                      class: "ap-field ap-field-strong",
                      "aria-label": "Category name",
                      placeholder: "Category name",
                      onInput: (V) => s(cn)(b.key, V.target.value)
                    }, null, 40, wl)
                  ], 64)) : (c(), h(Q, { key: 3 }, [
                    l("span", kl, [
                      C(s(z), {
                        icon: "tabler:layout-list",
                        "aria-hidden": "true"
                      })
                    ]),
                    Ve((c(), h("span", Il, [
                      A(P(b.label), 1)
                    ])), [
                      [s(kt)]
                    ])
                  ], 64)),
                  l("span", Sl, P(s(Se)(b.key).length), 1),
                  b.real ? (c(), h("button", {
                    key: 4,
                    class: "ap-icon-btn ap-danger",
                    "aria-label": "Remove category",
                    title: "Remove category",
                    onClick: (V) => s(un)(b.key)
                  }, [
                    C(s(z), {
                      icon: "tabler:trash",
                      "aria-hidden": "true"
                    })
                  ], 8, Cl)) : H("", !0)
                ], 40, ml),
                s(Se)(b.key).length === 0 ? (c(), h("div", Ol, "Drag a surface here")) : H("", !0),
                (c(!0), h(Q, null, fe(s(Se)(b.key), (V) => (c(), h("div", {
                  key: V.id,
                  class: ee(["ap-row", s(rn) === V.id && "ap-row-dragging"]),
                  onDragover: a[12] || (a[12] = pe(() => {
                  }, ["prevent", "stop"])),
                  onDrop: pe((ae) => s(an)(V), ["prevent", "stop"])
                }, [
                  l("span", {
                    class: "ap-grip",
                    draggable: "true",
                    title: "Drag to reorder or move",
                    onDragstart: (ae) => s(ln)(V, ae),
                    onDragend: a[11] || (a[11] = //@ts-ignore
                    (...ae) => s(Pe) && s(Pe)(...ae))
                  }, [
                    C(s(z), {
                      icon: "tabler:grip-vertical",
                      "aria-hidden": "true"
                    })
                  ], 40, xl),
                  C(It, {
                    "model-value": V.icon || "",
                    fallback: "tabler:square",
                    "onUpdate:modelValue": (ae) => s(Ne)(V, ae)
                  }, null, 8, ["model-value", "onUpdate:modelValue"]),
                  l("input", {
                    value: V.label,
                    class: "ap-field ap-field-strong",
                    "aria-label": "Surface label",
                    placeholder: "Label",
                    onInput: (ae) => s(de)(V, ae.target.value)
                  }, null, 40, $l),
                  l("span", Vl, P(V.path), 1),
                  V.source === "custom" ? (c(), h("span", zl, "custom")) : H("", !0),
                  s(Ce)(V) ? (c(), h("span", Ml, [
                    C(s(z), {
                      icon: "tabler:home",
                      "aria-hidden": "true"
                    }),
                    a[40] || (a[40] = A(" home", -1))
                  ])) : H("", !0),
                  s(De)(V) ? (c(), se(s(z), {
                    key: 2,
                    icon: "tabler:pencil",
                    class: "ap-edited",
                    title: "Customized — reset the field to revert",
                    "aria-hidden": "true"
                  })) : H("", !0),
                  l("button", {
                    class: ee(["ap-icon-btn", s(Ce)(V) && "ap-home-on"]),
                    "aria-label": s(Ce)(V) ? "Home page (click to unset)" : "Set as home page",
                    title: s(Ce)(V) ? "Home page — click to unset" : "Set as home page",
                    onClick: (ae) => s(hn)(V)
                  }, [
                    C(s(z), {
                      icon: s(Ce)(V) ? "tabler:home-filled" : "tabler:home",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ], 10, Tl),
                  l("button", {
                    class: "ap-icon-btn",
                    "aria-label": "Hide",
                    title: "Hide",
                    onClick: (ae) => s(ie)(V, !0)
                  }, [
                    C(s(z), {
                      icon: "tabler:eye",
                      "aria-hidden": "true"
                    })
                  ], 8, Hl)
                ], 42, Ll))), 128))
              ], 42, vl))), 128)),
              s(Ge).length ? (c(), h("div", Fl, [
                l("button", {
                  class: "ap-hidden-h",
                  onClick: a[13] || (a[13] = (b) => w.value = !w.value)
                }, [
                  C(s(z), {
                    icon: w.value ? "tabler:chevron-down" : "tabler:chevron-right",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"]),
                  C(s(z), {
                    icon: "tabler:eye-off",
                    "aria-hidden": "true"
                  }),
                  A(" Hidden (" + P(s(Ge).length) + ") ", 1)
                ]),
                w.value ? (c(), h("div", Al, [
                  (c(!0), h(Q, null, fe(s(Ge), (b) => (c(), h("div", {
                    key: b.id,
                    class: "ap-row ap-row-off"
                  }, [
                    a[41] || (a[41] = l("span", {
                      class: "ap-grip ap-grip-ghost",
                      "aria-hidden": "true"
                    }, null, -1)),
                    l("span", Dl, [
                      C(s(z), {
                        icon: b.icon || "tabler:square",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"])
                    ]),
                    Ve((c(), h("span", Bl, [
                      A(P(b.label), 1)
                    ])), [
                      [s(kt)]
                    ]),
                    l("button", {
                      class: "ap-icon-btn",
                      "aria-label": "Show",
                      title: "Show",
                      onClick: (V) => s(ie)(b, !1)
                    }, [
                      C(s(z), {
                        icon: "tabler:eye-plus",
                        "aria-hidden": "true"
                      })
                    ], 8, Pl)
                  ]))), 128))
                ])) : H("", !0)
              ])) : H("", !0)
            ])
          ])
        ]))
      ])
    ]));
  }
}), Gl = {
  rootComponent: El,
  plugins: [Vn]
};
export {
  Gl as mountConfig
};
//# sourceMappingURL=lazy-mount-C_NLeQ02.js.map
