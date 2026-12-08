import { openBlock as d, createElementBlock as c, mergeProps as S, createElementVNode as t, renderSlot as H, defineComponent as K, ref as _, computed as Q, onMounted as X, createCommentVNode as p, createVNode as m, unref as g, withCtx as N, createBlock as C, toDisplayString as Y, createTextVNode as O, Fragment as T } from "vue";
import { Icon as w } from "@iconify/vue";
import { e as Z, d as x, c as V } from "./index-DIIaMBV6.js";
import { B as ee, f as te } from "./wc-runtime-C8fLLL_9.js";
import { api as I } from "@wippy-fe/proxy";
var se = `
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
`, ae = {
  root: {
    position: "relative"
  }
}, ne = {
  root: function(u) {
    var b = u.instance, h = u.props;
    return ["p-toggleswitch p-component", {
      "p-toggleswitch-checked": b.checked,
      "p-disabled": h.disabled,
      "p-invalid": b.$invalid
    }];
  },
  input: "p-toggleswitch-input",
  slider: "p-toggleswitch-slider",
  handle: "p-toggleswitch-handle"
}, le = ee.extend({
  name: "toggleswitch",
  style: se,
  classes: ne,
  inlineStyles: ae
}), ie = {
  name: "BaseToggleSwitch",
  extends: Z,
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
  style: le,
  provide: function() {
    return {
      $pcToggleSwitch: this,
      $parentInstance: this
    };
  }
}, A = {
  name: "ToggleSwitch",
  extends: ie,
  inheritAttrs: !1,
  emits: ["change", "focus", "blur"],
  methods: {
    getPTOptions: function(u) {
      var b = u === "root" ? this.ptmi : this.ptm;
      return b(u, {
        context: {
          checked: this.checked,
          disabled: this.disabled
        }
      });
    },
    onChange: function(u) {
      if (!this.disabled && !this.readonly) {
        var b = this.checked ? this.falseValue : this.trueValue;
        this.writeValue(b, u), this.$emit("change", u);
      }
    },
    onFocus: function(u) {
      this.$emit("focus", u);
    },
    onBlur: function(u) {
      var b, h;
      this.$emit("blur", u), (b = (h = this.formField).onBlur) === null || b === void 0 || b.call(h, u);
    }
  },
  computed: {
    checked: function() {
      return this.d_value === this.trueValue;
    },
    dataP: function() {
      return te({
        checked: this.checked,
        disabled: this.disabled,
        invalid: this.$invalid
      });
    }
  }
}, oe = ["data-p-checked", "data-p-disabled", "data-p"], re = ["id", "checked", "tabindex", "disabled", "readonly", "aria-checked", "aria-labelledby", "aria-label", "aria-invalid"], de = ["data-p"], ue = ["data-p"];
function pe(r, u, b, h, f, l) {
  return d(), c("div", S({
    class: r.cx("root"),
    style: r.sx("root")
  }, l.getPTOptions("root"), {
    "data-p-checked": l.checked,
    "data-p-disabled": r.disabled,
    "data-p": l.dataP
  }), [t("input", S({
    id: r.inputId,
    type: "checkbox",
    role: "switch",
    class: [r.cx("input"), r.inputClass],
    style: r.inputStyle,
    checked: l.checked,
    tabindex: r.tabindex,
    disabled: r.disabled,
    readonly: r.readonly,
    "aria-checked": l.checked,
    "aria-labelledby": r.ariaLabelledby,
    "aria-label": r.ariaLabel,
    "aria-invalid": r.invalid || void 0,
    onFocus: u[0] || (u[0] = function() {
      return l.onFocus && l.onFocus.apply(l, arguments);
    }),
    onBlur: u[1] || (u[1] = function() {
      return l.onBlur && l.onBlur.apply(l, arguments);
    }),
    onChange: u[2] || (u[2] = function() {
      return l.onChange && l.onChange.apply(l, arguments);
    })
  }, l.getPTOptions("input")), null, 16, re), t("div", S({
    class: r.cx("slider")
  }, l.getPTOptions("slider"), {
    "data-p": l.dataP
  }), [t("div", S({
    class: r.cx("handle")
  }, l.getPTOptions("handle"), {
    "data-p": l.dataP
  }), [H(r.$slots, "handle", {
    checked: l.checked
  })], 16, ue)], 16, de)], 16, oe);
}
A.render = pe;
const ce = { class: "ap" }, ge = { class: "ap-body" }, be = { class: "ap-bar" }, he = {
  key: 0,
  class: "ap-dirty"
}, ve = {
  key: 0,
  class: "ap-msg ap-err"
}, me = {
  key: 1,
  class: "ap-loading"
}, ye = {
  key: 2,
  class: "ap-cards"
}, fe = { class: "ap-card" }, we = { class: "ap-h" }, ke = { class: "ap-unit" }, _e = ["value"], xe = { class: "ap-unit" }, ze = ["value"], Se = { class: "ap-unit" }, Ne = ["value"], Ce = {
  key: 0,
  class: "ap-card"
}, Oe = { class: "ap-h" }, Pe = { class: "ap-toggle-row" }, Re = { class: "ap-field-grid" }, Be = {
  key: 0,
  class: "ap-fg"
}, Te = {
  key: 1,
  class: "ap-fg"
}, Ie = {
  key: 2,
  class: "ap-fg"
}, Fe = { class: "ap-unit" }, Ee = ["value"], Me = {
  key: 3,
  class: "ap-fg"
}, Ve = { class: "ap-unit" }, Ae = ["value"], Le = {
  key: 1,
  class: "ap-card"
}, $e = { class: "ap-h" }, je = { class: "ap-field-grid" }, De = {
  key: 0,
  class: "ap-fg"
}, Ue = { class: "ap-unit" }, Je = ["value"], qe = {
  key: 1,
  class: "ap-fg"
}, Ge = { class: "ap-unit" }, We = ["value"], He = {
  key: 2,
  class: "ap-fg"
}, Ke = { class: "ap-unit" }, Qe = ["value"], Xe = {
  key: 3,
  class: "ap-fg"
}, Ye = { class: "ap-unit" }, Ze = ["value"], y = "kickside.uploads", k = "kickside.uploads.documents", o = "kickside.uploads.rasterize", lt = /* @__PURE__ */ K({
  __name: "storage-settings",
  setup(r) {
    const u = ["kickside.uploads", "kickside.uploads.documents", "kickside.uploads.rasterize"], b = _(!0), h = _(!1), f = _(""), l = _({}), i = _({});
    let F = "";
    const n = (a, e) => `${a}|${e}`, v = (a, e) => !!l.value[n(a, e)], P = (a, e) => l.value[n(a, e)]?.is_default !== !1, L = (a) => Math.round(Number(a) / (1024 * 1024) * 100) / 100, $ = (a) => Math.round(Number(a) * 1024 * 1024), j = (a) => Math.round(Number(a) / 1e3 * 10) / 10, D = (a) => Math.round(Number(a) * 1e3);
    function U() {
      const a = {};
      for (const e of Object.values(l.value)) {
        const s = n(e.ns, e.key);
        s === n(k, "max_upload_bytes") ? a[s] = L(e.value) : s === n(y, "process_max_execution_ms") ? a[s] = j(e.value) : (e.value, a[s] = e.value);
      }
      i.value = a, F = JSON.stringify(a);
    }
    const R = Q(() => JSON.stringify(i.value) !== F);
    function E(a) {
      const e = i.value[a];
      if (a === n(k, "max_upload_bytes")) return $(e);
      if (a === n(y, "process_max_execution_ms")) return D(e);
      const s = l.value[a];
      return s && typeof s.value == "number" ? Math.trunc(Number(e)) : s && typeof s.value == "boolean" ? !!e : e;
    }
    function J(a) {
      const e = l.value[a];
      return e ? JSON.stringify(E(a)) !== JSON.stringify(e.value) : !1;
    }
    async function z() {
      b.value = !0, f.value = "";
      try {
        const a = await Promise.all(
          u.map((s) => I.get(`/api/v1/settings?namespace=${encodeURIComponent(s)}`).then((M) => M.data?.success ? M.data.settings : []).catch(() => []))
        ), e = {};
        for (const s of a.flat())
          e[n(s.namespace, s.key)] = { ns: s.namespace, key: s.key, value: s.value, is_default: s.is_default !== !1 };
        l.value = e, U();
      } catch (a) {
        f.value = a instanceof Error ? a.message : String(a);
      } finally {
        b.value = !1;
      }
    }
    async function q() {
      h.value = !0, f.value = "";
      try {
        for (const a of Object.keys(i.value)) {
          if (!J(a)) continue;
          const e = l.value[a], { data: s } = await I.put("/api/v1/settings", { namespace: e.ns, key: e.key, value: E(a) });
          if (!s?.success) throw new Error(s?.error || `could not save ${e.key}`);
        }
        await z();
      } catch (a) {
        f.value = a instanceof Error ? a.message : String(a);
      } finally {
        h.value = !1;
      }
    }
    async function B(a, e) {
      h.value = !0;
      try {
        await I.put("/api/v1/settings", { namespace: a, key: e, value: null }), await z();
      } catch (s) {
        f.value = s instanceof Error ? s.message : String(s);
      } finally {
        h.value = !1;
      }
    }
    const G = ["jpeg", "png", "webp"], W = ["sparse", "all"];
    return X(z), (a, e) => (d(), c("div", ce, [
      t("div", ge, [
        t("header", be, [
          R.value ? (d(), c("span", he, "Unsaved changes")) : p("", !0),
          m(g(x), {
            type: "button",
            label: "Discard",
            severity: "secondary",
            outlined: "",
            disabled: !R.value || h.value,
            onClick: z
          }, null, 8, ["disabled"]),
          m(g(x), {
            type: "button",
            label: h.value ? "Saving…" : "Save",
            loading: h.value,
            disabled: !R.value || h.value,
            onClick: q
          }, {
            icon: N(() => [
              h.value ? p("", !0) : (d(), C(g(w), {
                key: 0,
                icon: "tabler:device-floppy",
                "aria-hidden": "true"
              }))
            ]),
            _: 1
          }, 8, ["label", "loading", "disabled"])
        ]),
        f.value ? (d(), c("div", ve, Y(f.value), 1)) : p("", !0),
        b.value ? (d(), c("div", me, [
          m(g(w), {
            icon: "tabler:loader-2",
            class: "spin"
          }),
          e[15] || (e[15] = O(" Loading…", -1))
        ])) : (d(), c("div", ye, [
          t("section", fe, [
            t("header", we, [
              m(g(w), {
                icon: "tabler:ruler-2",
                "aria-hidden": "true"
              }),
              e[16] || (e[16] = O(" Limits", -1))
            ]),
            e[25] || (e[25] = t("p", { class: "ap-sub" }, "Ceilings on what a single upload may cost.", -1)),
            v(k, "max_upload_bytes") ? (d(), c(T, { key: 0 }, [
              e[18] || (e[18] = t("label", { class: "ap-blabel" }, "Maximum document size", -1)),
              t("div", ke, [
                t("input", {
                  class: "ap-binput",
                  type: "number",
                  min: "1",
                  step: "1",
                  value: i.value[n(k, "max_upload_bytes")],
                  onInput: e[0] || (e[0] = (s) => i.value[n(k, "max_upload_bytes")] = Number(s.target.value))
                }, null, 40, _e),
                e[17] || (e[17] = t("span", { class: "ap-unit-suffix" }, "MB", -1)),
                P(k, "max_upload_bytes") ? p("", !0) : (d(), C(g(x), {
                  key: 0,
                  type: "button",
                  severity: "secondary",
                  text: "",
                  rounded: "",
                  title: "Reset to default",
                  "aria-label": "Reset to default",
                  onClick: e[1] || (e[1] = (s) => B(k, "max_upload_bytes"))
                }, {
                  icon: N(() => [
                    m(g(w), {
                      icon: "tabler:rotate",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }))
              ]),
              e[19] || (e[19] = t("p", { class: "ap-hint" }, "Larger documents are rejected at upload; clamped to the converter's hard ceiling.", -1))
            ], 64)) : p("", !0),
            v(y, "process_max_execution_ms") ? (d(), c(T, { key: 1 }, [
              e[21] || (e[21] = t("label", { class: "ap-blabel" }, "Processing time limit", -1)),
              t("div", xe, [
                t("input", {
                  class: "ap-binput",
                  type: "number",
                  min: "1",
                  step: "1",
                  value: i.value[n(y, "process_max_execution_ms")],
                  onInput: e[2] || (e[2] = (s) => i.value[n(y, "process_max_execution_ms")] = Number(s.target.value))
                }, null, 40, ze),
                e[20] || (e[20] = t("span", { class: "ap-unit-suffix" }, "sec", -1)),
                P(y, "process_max_execution_ms") ? p("", !0) : (d(), C(g(x), {
                  key: 0,
                  type: "button",
                  severity: "secondary",
                  text: "",
                  rounded: "",
                  title: "Reset to default",
                  "aria-label": "Reset to default",
                  onClick: e[3] || (e[3] = (s) => B(y, "process_max_execution_ms"))
                }, {
                  icon: N(() => [
                    m(g(w), {
                      icon: "tabler:rotate",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }))
              ]),
              e[22] || (e[22] = t("p", { class: "ap-hint" }, "A conversion/OCR run exceeding this is terminated by the job worker and retried.", -1))
            ], 64)) : p("", !0),
            v(y, "multipart_memory_bytes") ? (d(), c(T, { key: 2 }, [
              e[23] || (e[23] = t("label", {
                class: "ap-blabel",
                for: "multipart-memory-bytes"
              }, "Upload memory buffer (bytes)", -1)),
              t("div", Se, [
                t("input", {
                  id: "multipart-memory-bytes",
                  class: "ap-binput",
                  type: "number",
                  min: "1048576",
                  step: "1",
                  value: i.value[n(y, "multipart_memory_bytes")],
                  onInput: e[4] || (e[4] = (s) => i.value[n(y, "multipart_memory_bytes")] = Number(s.target.value))
                }, null, 40, Ne),
                P(y, "multipart_memory_bytes") ? p("", !0) : (d(), C(g(x), {
                  key: 0,
                  type: "button",
                  severity: "secondary",
                  text: "",
                  rounded: "",
                  title: "Reset to default",
                  "aria-label": "Reset upload memory buffer to default",
                  onClick: e[5] || (e[5] = (s) => B(y, "multipart_memory_bytes"))
                }, {
                  icon: N(() => [
                    m(g(w), {
                      icon: "tabler:rotate",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }))
              ]),
              e[24] || (e[24] = t("p", { class: "ap-hint" }, "File parts exceeding the buffer are written to the host temporary directory. Lower the buffer only where that directory is writable.", -1))
            ], 64)) : p("", !0)
          ]),
          v(o, "rasterize_empty_enabled") ? (d(), c("section", Ce, [
            t("header", Oe, [
              m(g(w), {
                icon: "tabler:photo",
                "aria-hidden": "true"
              }),
              e[26] || (e[26] = O(" Page rasterization", -1))
            ]),
            e[35] || (e[35] = t("p", { class: "ap-sub" }, "Choose which document pages to render for OCR across every upload on this installation.", -1)),
            t("div", Pe, [
              e[27] || (e[27] = t("div", { class: "ap-toggle-text" }, [
                t("span", { class: "ap-toggle-name" }, "Rasterize empty documents"),
                t("span", { class: "ap-toggle-desc" }, "Render document pages using the Pages to OCR selection.")
              ], -1)),
              m(g(A), {
                "model-value": !!i.value[n(o, "rasterize_empty_enabled")],
                "aria-label": "Rasterize empty documents",
                "onUpdate:modelValue": e[6] || (e[6] = (s) => i.value[n(o, "rasterize_empty_enabled")] = s)
              }, null, 8, ["model-value"])
            ]),
            t("div", Re, [
              v(o, "rasterize_page_selection") ? (d(), c("div", Be, [
                e[28] || (e[28] = t("label", { class: "ap-blabel" }, "Pages to OCR", -1)),
                m(g(V), {
                  class: "ap-select",
                  "model-value": i.value[n(o, "rasterize_page_selection")],
                  options: W,
                  "onUpdate:modelValue": e[7] || (e[7] = (s) => i.value[n(o, "rasterize_page_selection")] = s)
                }, null, 8, ["model-value"]),
                e[29] || (e[29] = t("p", { class: "ap-hint" }, "Applies to every upload on this installation. All pages runs OCR even on pages that already have text, with more model calls and slower processing. Failed or blank OCR keeps the page’s existing text.", -1))
              ])) : p("", !0),
              v(o, "rasterize_format") ? (d(), c("div", Te, [
                e[30] || (e[30] = t("label", { class: "ap-blabel" }, "Image format", -1)),
                m(g(V), {
                  class: "ap-select",
                  "model-value": i.value[n(o, "rasterize_format")],
                  options: G,
                  "onUpdate:modelValue": e[8] || (e[8] = (s) => i.value[n(o, "rasterize_format")] = s)
                }, null, 8, ["model-value"])
              ])) : p("", !0),
              v(o, "rasterize_dpi") ? (d(), c("div", Ie, [
                e[32] || (e[32] = t("label", { class: "ap-blabel" }, "Resolution", -1)),
                t("div", Fe, [
                  t("input", {
                    class: "ap-binput",
                    type: "number",
                    min: "36",
                    max: "600",
                    step: "1",
                    value: i.value[n(o, "rasterize_dpi")],
                    onInput: e[9] || (e[9] = (s) => i.value[n(o, "rasterize_dpi")] = Number(s.target.value))
                  }, null, 40, Ee),
                  e[31] || (e[31] = t("span", { class: "ap-unit-suffix" }, "DPI", -1))
                ])
              ])) : p("", !0),
              v(o, "rasterize_quality") ? (d(), c("div", Me, [
                e[34] || (e[34] = t("label", { class: "ap-blabel" }, "JPEG/WEBP quality", -1)),
                t("div", Ve, [
                  t("input", {
                    class: "ap-binput",
                    type: "number",
                    min: "1",
                    max: "100",
                    step: "1",
                    value: i.value[n(o, "rasterize_quality")],
                    onInput: e[10] || (e[10] = (s) => i.value[n(o, "rasterize_quality")] = Number(s.target.value))
                  }, null, 40, Ae),
                  e[33] || (e[33] = t("span", { class: "ap-unit-suffix" }, "%", -1))
                ])
              ])) : p("", !0)
            ])
          ])) : p("", !0),
          v(o, "rasterize_max_text_bytes") ? (d(), c("section", Le, [
            t("header", $e, [
              m(g(w), {
                icon: "tabler:adjustments-alt",
                "aria-hidden": "true"
              }),
              e[36] || (e[36] = O(" Rasterization thresholds", -1))
            ]),
            e[45] || (e[45] = t("p", { class: "ap-sub" }, "When a document is treated as sparse and how rendering is bounded.", -1)),
            t("div", je, [
              v(o, "rasterize_max_text_bytes") ? (d(), c("div", De, [
                e[38] || (e[38] = t("label", { class: "ap-blabel" }, "Sparse-text threshold", -1)),
                t("div", Ue, [
                  t("input", {
                    class: "ap-binput",
                    type: "number",
                    min: "0",
                    step: "1",
                    value: i.value[n(o, "rasterize_max_text_bytes")],
                    onInput: e[11] || (e[11] = (s) => i.value[n(o, "rasterize_max_text_bytes")] = Number(s.target.value))
                  }, null, 40, Je),
                  e[37] || (e[37] = t("span", { class: "ap-unit-suffix" }, "B/page", -1))
                ])
              ])) : p("", !0),
              v(o, "rasterize_min_source_bytes") ? (d(), c("div", qe, [
                e[40] || (e[40] = t("label", { class: "ap-blabel" }, "Minimum source size", -1)),
                t("div", Ge, [
                  t("input", {
                    class: "ap-binput",
                    type: "number",
                    min: "0",
                    step: "1",
                    value: i.value[n(o, "rasterize_min_source_bytes")],
                    onInput: e[12] || (e[12] = (s) => i.value[n(o, "rasterize_min_source_bytes")] = Number(s.target.value))
                  }, null, 40, We),
                  e[39] || (e[39] = t("span", { class: "ap-unit-suffix" }, "bytes", -1))
                ])
              ])) : p("", !0),
              v(o, "rasterize_min_page_bytes") ? (d(), c("div", He, [
                e[42] || (e[42] = t("label", { class: "ap-blabel" }, "Full-page image threshold", -1)),
                t("div", Ke, [
                  t("input", {
                    class: "ap-binput",
                    type: "number",
                    min: "0",
                    step: "1",
                    value: i.value[n(o, "rasterize_min_page_bytes")],
                    onInput: e[13] || (e[13] = (s) => i.value[n(o, "rasterize_min_page_bytes")] = Number(s.target.value))
                  }, null, 40, Qe),
                  e[41] || (e[41] = t("span", { class: "ap-unit-suffix" }, "bytes", -1))
                ])
              ])) : p("", !0),
              v(o, "rasterize_batch_pages") ? (d(), c("div", Xe, [
                e[44] || (e[44] = t("label", { class: "ap-blabel" }, "Pages per render batch", -1)),
                t("div", Ye, [
                  t("input", {
                    class: "ap-binput",
                    type: "number",
                    min: "1",
                    max: "256",
                    step: "1",
                    value: i.value[n(o, "rasterize_batch_pages")],
                    onInput: e[14] || (e[14] = (s) => i.value[n(o, "rasterize_batch_pages")] = Number(s.target.value))
                  }, null, 40, Ze),
                  e[43] || (e[43] = t("span", { class: "ap-unit-suffix" }, "pages", -1))
                ])
              ])) : p("", !0)
            ])
          ])) : p("", !0)
        ]))
      ])
    ]));
  }
});
export {
  lt as default
};
//# sourceMappingURL=storage-settings-DnKQeP_i.js.map
