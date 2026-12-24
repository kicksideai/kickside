import { defineComponent as z, ref as w, onMounted as Ke, watch as N, onBeforeUnmount as he, openBlock as m, createElementBlock as k, createElementVNode as g, nextTick as Y, createVNode as T, unref as l, Fragment as F, normalizeClass as ge, toDisplayString as H, createCommentVNode as L, createBlock as Q, resolveDynamicComponent as Ue, normalizeStyle as Ge, renderSlot as Je, useId as Ye, computed as h, withCtx as Qe, withDirectives as se, vModelText as ke, renderList as pe, createTextVNode as Xe, vModelCheckbox as Ze } from "vue";
import { Icon as B } from "@iconify/vue";
import { loadByTagName as et, api as ne } from "@wippy-fe/proxy";
function oe(t, i) {
  if (t && typeof t == "object") {
    const e = t, c = e.response?.data?.error;
    if (typeof c == "string") return c;
    if (c && typeof c == "object" && typeof c.message == "string")
      return c.message;
    if (typeof e.message == "string" && e.message) return e.message;
  }
  return i;
}
const tt = { class: "kx-wcmount" }, nt = {
  key: 0,
  class: "kx-wcmount-fail",
  role: "alert"
}, ie = /* @__PURE__ */ z({
  __name: "WcMount",
  props: {
    tag: {},
    config: {},
    schema: {},
    meta: {},
    provider: {},
    label: {},
    attrs: {}
  },
  emits: ["change", "select", "created", "close", "error"],
  setup(t, { emit: i }) {
    const e = t, c = i, r = w(null), a = w(!1);
    let s = null, d = 0;
    const u = /* @__PURE__ */ new Set();
    function _(n) {
      n.composedPath()[0] === s && (n.stopPropagation(), c("change", n.detail));
    }
    function M(n) {
      return n.composedPath()[0] !== s ? !1 : (n.stopPropagation(), !0);
    }
    function O(n) {
      M(n) && c("select", n.detail);
    }
    function I(n) {
      M(n) && c("created", n.detail);
    }
    function A(n) {
      M(n) && c("close", n.detail);
    }
    function E(n) {
      M(n) && c("error", n.detail);
    }
    function S(n) {
      if (typeof n == "string") return n;
      try {
        return JSON.stringify(n ?? {});
      } catch {
        return null;
      }
    }
    function C() {
      if (!s) return;
      const n = S(e.config);
      if (n !== null && s.setAttribute("config", n), e.schema !== void 0 && e.schema !== null) {
        const x = S(e.schema);
        x !== null && s.setAttribute("schema", x);
      }
      if (e.meta !== void 0 && e.meta !== null) {
        const x = S(e.meta);
        x !== null && s.setAttribute("meta", x);
      }
      e.provider && s.setAttribute("provider", e.provider), e.label && s.setAttribute("label", e.label);
      const b = e.attrs || {};
      for (const x of [...u])
        (!(x in b) || b[x] == null) && (s.removeAttribute(x), u.delete(x));
      for (const [x, $] of Object.entries(b)) {
        if ($ == null) continue;
        const V = typeof $ == "object" ? S($) : String($);
        V !== null && (s.setAttribute(x, V), u.add(x));
      }
    }
    function P(n = s) {
      n && (n.removeEventListener("config-changed", _), n.removeEventListener("change", _), n.removeEventListener("select", O), n.removeEventListener("created", I), n.removeEventListener("close", A), n.removeEventListener("error", E), n === s && (s = null), u.clear());
    }
    async function p(n) {
      if (!customElements.get(n))
        try {
          await et(n, { timeoutMs: 8e3 });
        } catch {
        }
    }
    async function y() {
      const n = ++d, b = r.value, x = e.tag;
      if (a.value = !1, !!b && (P(), b.innerHTML = "", !!x))
        try {
          if (await p(x), n !== d || r.value !== b || e.tag !== x) return;
          const $ = document.createElement(x);
          $.classList.add("kx-wcmount-surface"), s = $, C(), $.addEventListener("config-changed", _), $.addEventListener("change", _), $.addEventListener("select", O), $.addEventListener("created", I), $.addEventListener("close", A), $.addEventListener("error", E), $.style.display = "block", b.appendChild($), a.value = !customElements.get(x);
        } catch {
          n === d && (a.value = !0);
        }
    }
    async function f() {
      a.value = !1, await Y(), await y();
    }
    return Ke(y), N(() => e.tag, y), N(() => [e.config, e.schema, e.meta, e.provider, e.label, e.attrs], C, { deep: !0 }), he(() => {
      d += 1, P();
    }), (n, b) => (m(), k("div", tt, [
      a.value ? (m(), k("div", nt, [
        b[0] || (b[0] = g("span", null, "This setup panel couldn’t load.", -1)),
        g("button", {
          type: "button",
          onClick: f
        }, "Try again")
      ])) : (m(), k("div", {
        key: 1,
        ref_key: "host",
        ref: r
      }, null, 512))
    ]));
  }
}), ot = { class: "kx-stage" }, st = { class: "kx-stage-head" }, it = { class: "kx-stage-ico" }, at = {
  class: "kx-stage-cfg",
  "data-test": "pl-trigger"
}, rt = "kickside-trigger-config", lt = /* @__PURE__ */ z({
  __name: "SyncCreateSource",
  props: {
    icon: {},
    seed: {},
    editing: { type: Boolean }
  },
  emits: ["change"],
  setup(t, { emit: i }) {
    const e = t, c = i;
    function r(a) {
      c("change", a);
    }
    return (a, s) => (m(), k("div", ot, [
      g("div", st, [
        g("span", it, [
          T(l(B), {
            icon: e.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ]),
        s[0] || (s[0] = g("span", { class: "kx-stage-lbl" }, "Source", -1))
      ]),
      g("div", at, [
        T(ie, {
          tag: rt,
          attrs: { allowed: "source", reconfigure: e.editing ? "true" : null, value: e.seed },
          onChange: r
        }, null, 8, ["attrs"])
      ])
    ]));
  }
}), ct = { class: "kx-stage kx-stage-mid" }, ut = { class: "kx-stage-head" }, dt = { class: "kx-stage-ico" }, pt = {
  key: 0,
  class: "kx-stage-desc",
  "data-test": "pl-transform-hint"
}, ft = {
  key: 1,
  class: "kx-stage-desc",
  role: "alert"
}, mt = "kickside-transform-assist", vt = /* @__PURE__ */ z({
  __name: "SyncCreateTransform",
  props: {
    canAssist: { type: Boolean },
    detected: {},
    transform: {},
    samples: {},
    sampleError: {},
    sourceSchema: {},
    sinkSchema: {},
    inputShape: {},
    hint: {},
    value: {},
    generationPolicy: {}
  },
  emits: ["transform-confirmed"],
  setup(t, { emit: i }) {
    const e = t, c = i;
    function r(a) {
      c("transform-confirmed", a);
    }
    return (a, s) => (m(), k("div", ct, [
      g("div", ut, [
        g("span", dt, [
          T(l(B), {
            icon: "tabler:transform",
            "aria-hidden": "true"
          })
        ]),
        s[0] || (s[0] = g("span", { class: "kx-stage-lbl" }, "Transform", -1))
      ]),
      e.canAssist ? (m(), k(F, { key: 1 }, [
        e.detected && (!e.transform || e.transform.kind === "none") ? (m(), k("div", {
          key: 0,
          class: ge(["kx-detect", e.detected.needed && "kx-detect-warn"])
        }, [
          T(l(B), {
            icon: e.detected.needed ? "tabler:alert-triangle" : "tabler:circle-check",
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          g("span", null, H(e.detected.reason), 1)
        ], 2)) : L("", !0),
        e.sampleError ? (m(), k("p", ft, H(e.sampleError), 1)) : L("", !0),
        (m(), Q(Ue(mt), {
          "data-test": "pl-transform",
          samples: e.samples,
          "source-schema": e.sourceSchema,
          "sink-schema": e.sinkSchema,
          "input-shape": e.inputShape,
          hint: e.hint,
          value: e.value,
          "generation-policy": e.generationPolicy,
          onTransformConfirmed: r
        }, null, 40, ["samples", "source-schema", "sink-schema", "input-shape", "hint", "value", "generation-policy"]))
      ], 64)) : (m(), k("p", pt, "Pick a source and destination to define the transform."))
    ]));
  }
}), ht = 2e3;
function fe(t) {
  const i = t.margin ?? 8, e = t.gap ?? 4, c = Math.max(0, t.viewportWidth), r = Math.max(0, t.viewportHeight), a = Math.max(0, c - i * 2), s = Math.min(Math.max(0, t.requestedWidth), a), d = t.align === "right" ? t.anchor.right - s : t.anchor.left, u = Math.max(i, Math.min(d, c - i - s)), _ = Math.max(0, r - t.anchor.bottom - e - i), M = Math.max(0, t.anchor.top - e - i), O = _ < t.requestedMaxHeight && M > _ ? "above" : "below", I = O === "above" ? M : _, A = Math.round(Math.min(Math.max(0, t.requestedMaxHeight), I)), E = Math.min(Math.max(0, t.panelHeight ?? A), A), S = O === "above" ? t.anchor.top - e - E : t.anchor.bottom + e, C = t.containingBlockOrigin ?? { left: 0, top: 0 };
  return {
    left: Math.round(u - C.left),
    width: Math.round(s),
    maxHeight: A,
    side: O,
    top: Math.round(S - C.top)
  };
}
const gt = /* @__PURE__ */ z({
  __name: "AnchoredPanel",
  props: {
    open: { type: Boolean },
    anchor: {},
    align: { default: "left" },
    width: { default: "anchor" },
    minWidth: { default: 0 },
    maxHeight: { default: 340 },
    gap: { default: 4 },
    zIndex: { default: ht }
  },
  emits: ["update:open"],
  setup(t, { emit: i }) {
    const e = t, c = i, r = w(null), a = w({ position: "fixed", visibility: "hidden" });
    function s() {
      const S = e.anchor, C = r.value;
      if (!S || !C) return;
      const P = S.getBoundingClientRect(), p = e.width === "anchor" ? Math.max(e.minWidth, P.width) : Math.max(e.minWidth, e.width), y = {
        anchor: P,
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
        requestedWidth: p,
        requestedMaxHeight: e.maxHeight,
        align: e.align,
        gap: e.gap
      }, f = fe(y);
      Object.assign(C.style, {
        position: "fixed",
        left: "0px",
        top: "0px",
        right: "auto",
        bottom: "auto",
        width: `${f.width}px`,
        maxHeight: `${f.maxHeight}px`,
        visibility: "hidden"
      });
      const n = C.getBoundingClientRect(), b = fe({
        ...y,
        containingBlockOrigin: { left: n.left, top: n.top },
        panelHeight: n.height
      }), x = {
        position: "fixed",
        left: `${b.left}px`,
        top: `${b.top}px`,
        width: `${b.width}px`,
        maxHeight: `${b.maxHeight}px`,
        "--anchored-panel-available-height": `${b.maxHeight}px`,
        margin: "0",
        zIndex: String(e.zIndex),
        visibility: "visible"
      };
      a.value = x;
    }
    let d = null, u = !1;
    function _() {
      u || !e.open || (u = !0, requestAnimationFrame(() => {
        u = !1, e.open && s();
      }));
    }
    function M() {
      typeof ResizeObserver > "u" || (d = new ResizeObserver(_), r.value && d.observe(r.value), e.anchor && d.observe(e.anchor));
    }
    function O() {
      d?.disconnect(), d = null, u = !1;
    }
    N(() => e.open, async (S) => {
      O(), S && (a.value = { position: "fixed", visibility: "hidden" }, await Y(), s(), M());
    }, { immediate: !0 });
    function I(S) {
      if (!e.open) return;
      const C = S.composedPath();
      r.value && C.includes(r.value) || e.anchor && C.includes(e.anchor) || c("update:open", !1);
    }
    function A(S) {
      !e.open || S.key !== "Escape" || (S.preventDefault(), S.stopImmediatePropagation(), c("update:open", !1));
    }
    function E() {
      e.open && s();
    }
    return document.addEventListener("click", I), document.addEventListener("keydown", A, !0), window.addEventListener("resize", E), window.addEventListener("scroll", E, !0), he(() => {
      O(), document.removeEventListener("click", I), document.removeEventListener("keydown", A, !0), window.removeEventListener("resize", E), window.removeEventListener("scroll", E, !0);
    }), (S, C) => t.open ? (m(), k("div", {
      key: 0,
      ref_key: "panel",
      ref: r,
      class: "anchored-panel",
      style: Ge(a.value)
    }, [
      Je(S.$slots, "default")
    ], 4)) : L("", !0);
  }
}), kt = ["aria-expanded", "aria-controls", "aria-label", "disabled"], yt = { class: "p-select-label" }, bt = {
  key: 0,
  class: "kx-ps-val"
}, xt = { class: "kx-ps-val-label" }, _t = {
  key: 1,
  class: "kx-ps-ph"
}, St = { class: "p-select-dropdown" }, wt = { class: "p-select-overlay kx-ps-panel" }, Ct = {
  key: 0,
  class: "p-select-header"
}, Et = ["aria-label", "aria-controls", "placeholder", "aria-activedescendant"], $t = ["id", "aria-label"], Mt = {
  key: 0,
  class: "p-select-option-group",
  role: "presentation"
}, Ot = ["id", "aria-selected", "onClick", "onMousemove"], At = { class: "kx-ps-opt-body" }, Lt = { class: "kx-ps-opt-title" }, It = {
  key: 0,
  class: "kx-ps-opt-sub"
}, Pt = {
  key: 0,
  class: "p-select-empty-message",
  role: "status"
}, Tt = {
  key: 1,
  class: "p-select-empty-message",
  role: "presentation"
}, Ht = {
  key: 1,
  class: "p-select-empty-message",
  role: "alert"
}, jt = ["disabled"], Rt = 8, Bt = /* @__PURE__ */ z({
  __name: "PickerSelect",
  props: {
    items: {},
    modelValue: {},
    placeholder: {},
    searchPlaceholder: {},
    ariaLabel: {},
    disabled: { type: Boolean },
    remote: { type: Boolean },
    loading: { type: Boolean },
    more: { type: Boolean },
    error: {}
  },
  emits: ["update:modelValue", "search", "more"],
  setup(t, { emit: i }) {
    const e = t, c = i, r = w(null), a = w(null), s = w(!1), d = w(""), u = w(0), _ = Ye(), M = h(() => e.remote || e.items.length > Rt), O = h(() => e.items.some((p) => p.group)), I = h(() => {
      const p = d.value.trim().toLowerCase(), y = /* @__PURE__ */ new Map();
      for (const n of e.items) {
        if (!e.remote && p && ![n.title, n.subtitle, n.id, n.group].some(($) => $?.toLowerCase().includes(p))) continue;
        const b = n.group || "Other", x = y.get(b);
        x ? x.push(n) : y.set(b, [n]);
      }
      let f = 0;
      return [...y.entries()].sort((n, b) => n[0].localeCompare(b[0])).map(([n, b]) => ({ group: n, items: b.map((x) => ({ item: x, index: f++ })) }));
    }), A = h(() => I.value.flatMap((p) => p.items)), E = h(() => e.items.find((p) => p.id === e.modelValue)), S = h(() => A.value[u.value] ? `${_}-${u.value}` : void 0);
    N(d, () => {
      u.value = 0;
    }), N([s, d], ([p, y]) => {
      p && e.remote && c("search", y);
    }), N(() => e.disabled, (p) => {
      p && (s.value = !1);
    }), N(s, async (p) => {
      if (!p) {
        r.value?.focus();
        return;
      }
      d.value = "", u.value = Math.max(0, A.value.findIndex(({ item: y }) => y.id === e.modelValue)), await Y(), a.value?.focus();
    });
    function C(p) {
      e.disabled || e.loading || (c("update:modelValue", p.id), s.value = !1);
    }
    async function P(p) {
      if (p.key === "Escape" && s.value) {
        p.preventDefault(), p.stopPropagation(), s.value = !1;
        return;
      }
      if (!["ArrowDown", "ArrowUp", "Home", "End", "Enter"].includes(p.key)) return;
      if (p.preventDefault(), !s.value) {
        s.value = !0;
        return;
      }
      if (p.key === "Enter") {
        const n = A.value[u.value];
        n && C(n.item);
        return;
      }
      const y = A.value.length - 1;
      u.value = p.key === "Home" ? 0 : p.key === "End" ? y : Math.max(0, Math.min(y, u.value + (p.key === "ArrowDown" ? 1 : -1))), await Y(), r.value?.getRootNode()?.querySelector(`[id="${S.value}"]`)?.scrollIntoView({ block: "nearest" });
    }
    return (p, y) => (m(), k(F, null, [
      g("button", {
        ref_key: "anchor",
        ref: r,
        type: "button",
        class: "kx-ps p-select",
        role: "combobox",
        "aria-haspopup": "listbox",
        "aria-expanded": s.value,
        "aria-controls": l(_),
        "aria-label": t.ariaLabel,
        disabled: t.disabled,
        onClick: y[0] || (y[0] = (f) => s.value = !s.value),
        onKeydown: P
      }, [
        g("span", yt, [
          E.value ? (m(), k("span", bt, [
            E.value.icon ? (m(), Q(l(B), {
              key: 0,
              icon: E.value.icon,
              class: "kx-ps-val-ico",
              "aria-hidden": "true"
            }, null, 8, ["icon"])) : L("", !0),
            g("span", xt, H(E.value.title), 1)
          ])) : (m(), k("span", _t, H(t.placeholder || "Select…"), 1))
        ]),
        g("span", St, [
          T(l(B), {
            icon: "tabler:chevron-down",
            "aria-hidden": "true"
          })
        ])
      ], 40, kt),
      T(gt, {
        open: s.value,
        "onUpdate:open": y[3] || (y[3] = (f) => s.value = f),
        anchor: r.value
      }, {
        default: Qe(() => [
          g("div", wt, [
            M.value ? (m(), k("div", Ct, [
              se(g("input", {
                ref_key: "search",
                ref: a,
                "onUpdate:modelValue": y[1] || (y[1] = (f) => d.value = f),
                type: "search",
                class: "p-inputtext p-select-filter",
                "aria-label": `Search ${t.ariaLabel || t.placeholder || "options"}`,
                "aria-controls": l(_),
                placeholder: t.searchPlaceholder,
                "aria-activedescendant": S.value,
                onKeydown: P
              }, null, 40, Et), [
                [ke, d.value]
              ])
            ])) : L("", !0),
            g("ul", {
              id: l(_),
              class: "p-select-list kx-ps-options",
              role: "listbox",
              "aria-label": t.ariaLabel || t.placeholder || "Options"
            }, [
              (m(!0), k(F, null, pe(I.value, (f) => (m(), k(F, {
                key: f.group
              }, [
                O.value ? (m(), k("li", Mt, H(f.group), 1)) : L("", !0),
                (m(!0), k(F, null, pe(f.items, ({ item: n, index: b }) => (m(), k("li", {
                  id: `${l(_)}-${b}`,
                  key: n.id,
                  class: ge(["p-select-option kx-ps-option", { "p-select-option-selected": n.id === t.modelValue, "p-focus": b === u.value }]),
                  role: "option",
                  "aria-selected": n.id === t.modelValue,
                  onClick: (x) => C(n),
                  onMousemove: (x) => u.value = b
                }, [
                  n.icon ? (m(), Q(l(B), {
                    key: 0,
                    icon: n.icon,
                    class: "kx-ps-opt-ico",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])) : L("", !0),
                  g("span", At, [
                    g("span", Lt, H(n.title), 1),
                    n.subtitle ? (m(), k("span", It, H(n.subtitle), 1)) : L("", !0)
                  ])
                ], 42, Ot))), 128))
              ], 64))), 128)),
              t.loading ? (m(), k("li", Pt, "Loading…")) : !A.value.length && !t.error ? (m(), k("li", Tt, "No matches")) : L("", !0)
            ], 8, $t),
            t.error ? (m(), k("div", Ht, H(t.error), 1)) : L("", !0),
            t.more ? (m(), k("button", {
              key: 2,
              type: "button",
              class: "p-button p-button-secondary",
              "data-testid": "picker-more",
              disabled: t.loading || t.disabled,
              onClick: y[2] || (y[2] = (f) => c("more"))
            }, "Load more", 8, jt)) : L("", !0)
          ])
        ]),
        _: 1
      }, 8, ["open", "anchor"])
    ], 64));
  }
}), Nt = { class: "kx-stage" }, qt = { class: "kx-stage-head" }, Vt = { class: "kx-stage-ico" }, Dt = {
  key: 0,
  class: "kx-stage-desc"
}, Ft = {
  key: 0,
  class: "kx-stage-desc"
}, zt = {
  key: 1,
  class: "kx-stage-cfg"
}, Wt = {
  key: 1,
  class: "kx-stage-opts"
}, Kt = /* @__PURE__ */ z({
  __name: "SyncCreateDestination",
  props: {
    items: {},
    sinkId: {},
    editing: { type: Boolean },
    selectedSink: {},
    configTag: {},
    configSchema: {},
    pickerMeta: {},
    config: {},
    hasOptions: { type: Boolean },
    optionsSchema: {},
    editorsSchema: {},
    lockedHint: {},
    sourceContext: {},
    sourceSchema: {}
  },
  emits: ["update:sinkId", "update:config", "binding"],
  setup(t, { emit: i }) {
    const e = t, c = i, r = h(() => e.editing ? e.editorsSchema : e.hasOptions ? e.optionsSchema : null);
    function a(s) {
      s && typeof s == "object" && c("update:config", s);
    }
    return (s, d) => (m(), k("div", Nt, [
      g("div", qt, [
        g("span", Vt, [
          T(l(B), {
            icon: e.selectedSink?.icon || "tabler:database",
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ]),
        d[2] || (d[2] = g("span", { class: "kx-stage-lbl" }, "Destination", -1))
      ]),
      T(Bt, {
        items: e.items,
        "model-value": e.sinkId,
        disabled: e.editing,
        placeholder: "Pick a destination…",
        "onUpdate:modelValue": d[0] || (d[0] = (u) => c("update:sinkId", u))
      }, null, 8, ["items", "model-value", "disabled"]),
      e.editing ? (m(), k("p", Dt, H(e.lockedHint), 1)) : L("", !0),
      e.selectedSink ? (m(), k(F, { key: 1 }, [
        !e.editing && e.selectedSink.description ? (m(), k("p", Ft, H(e.selectedSink.description), 1)) : L("", !0),
        !e.editing || r.value ? (m(), k("div", zt, [
          e.editing ? L("", !0) : (m(), Q(ie, {
            key: 0,
            tag: e.configTag,
            schema: e.configSchema,
            config: e.config,
            meta: e.pickerMeta,
            provider: e.selectedSink.provider,
            attrs: { "source-context": e.sourceContext, "source-schema": e.sourceSchema, "return-route": "/automations" },
            onChange: a,
            onSelect: d[1] || (d[1] = (u) => c("binding", u))
          }, null, 8, ["tag", "schema", "config", "meta", "provider", "attrs"])),
          r.value ? (m(), k("div", Wt, [
            d[3] || (d[3] = g("span", { class: "kx-opts-lbl" }, "Options", -1)),
            T(ie, {
              tag: "wc-schema-form",
              schema: r.value,
              config: e.config,
              provider: e.selectedSink.provider,
              onChange: a
            }, null, 8, ["schema", "config", "provider"])
          ])) : L("", !0)
        ])) : L("", !0)
      ], 64)) : L("", !0)
    ]));
  }
});
function Ut(t) {
  return !!(t && t.role !== "editor" && typeof t.picker == "string" && t.picker && t.picker !== "wc-schema-form");
}
function ye(t) {
  return t?.config_schema;
}
function be(t, i = "ports") {
  const e = ye(t);
  if (!e) return null;
  const c = [];
  for (const [O, I] of Object.entries(e))
    Ut(I) && c.push([O, I]);
  if (c.length === 0) return null;
  c.length > 1 && console.error(`${i}: port schema declares multiple picker fields`, c.map(([O]) => O));
  const [r, a] = c[0], s = typeof a.class == "string" ? a.class : "", d = typeof a.title == "string" ? a.title : "", u = typeof a.label == "string" ? a.label : void 0, _ = typeof a.detail == "string" ? a.detail : "", M = typeof a.delete_endpoint == "string" ? a.delete_endpoint : "";
  return {
    key: r,
    tag: a.picker ?? "",
    threadClass: s,
    required: a.required !== !1,
    title: d,
    label: u,
    schema: { properties: { [r]: a } },
    detail: _,
    deleteEndpoint: M
  };
}
function me(t, i = "ports", e = !1) {
  const c = ye(t);
  if (!c) return null;
  const r = e ? void 0 : be(t, i)?.key, a = {};
  for (const [s, d] of Object.entries(c))
    s !== r && (!e || d?.role === "editor") && (a[s] = d);
  return Object.keys(a).length ? { type: "object", properties: a } : null;
}
function J(t) {
  if (!t) return null;
  if (typeof t == "string")
    try {
      return JSON.parse(t);
    } catch {
      return null;
    }
  return t;
}
function Gt(t) {
  const i = J(t);
  return !!(i && i.properties && Object.keys(i.properties).length);
}
function G(t, i) {
  if (Object.is(t, i)) return !0;
  if (!t || !i || typeof t != "object" || typeof i != "object") return !1;
  if (Array.isArray(t) || Array.isArray(i))
    return Array.isArray(t) && Array.isArray(i) && t.length === i.length && t.every((a, s) => G(a, i[s]));
  const e = t, c = i, r = Object.keys(e);
  return r.length === Object.keys(c).length && r.every((a) => Object.hasOwn(c, a) && G(e[a], c[a]));
}
function Jt(t) {
  return typeof t == "number" && Number.isSafeInteger(t);
}
const Yt = "_portable_input";
function q(t) {
  return t && typeof t == "object" && !Array.isArray(t) ? t : null;
}
function mn(t, i, e) {
  const c = q(i.trigger.config), r = q(e.trigger.config);
  function a(d, u) {
    return d && Object.hasOwn(d, u) ? d[u] : t?.config_schema?.[u]?.default;
  }
  const s = i.trigger.source !== e.trigger.source;
  return Object.entries(t?.scope_narrowing?.fields ?? {}).some(([d, u]) => {
    const _ = a(c, d), M = a(r, d);
    return u?.narrows_on_change === !0 ? s || !G(_, M) : u?.narrows_when !== void 0 && !G(_, u.narrows_when) && (s || G(M, u.narrows_when));
  });
}
function vn(t) {
  const i = q(t)?._context_revision;
  return Jt(i) && i >= 0 ? i : void 0;
}
function Qt(t) {
  const i = q(t);
  return i && typeof i.kind == "string" ? i : null;
}
function Xt(t) {
  return t === !0 ? !0 : void 0;
}
function xe(t) {
  if (!t.transform) throw new Error("transform selection is required");
  const i = {
    title: t.title.trim(),
    trigger: t.trigger,
    sink_port: t.sinkPort,
    sink_config: t.sinkConfig,
    transform: t.transform,
    enabled: t.enabled
  };
  return t.reconcile && (i.reconcile = t.reconcile), t.outputSchema !== void 0 && (i.output_schema = t.outputSchema), i;
}
function hn(t) {
  const i = q(t), e = q(i?.[Yt]), c = q(e?.trigger), r = typeof e?.sink_port == "string" ? e.sink_port : "", a = Qt(e?.transform), s = i?.enabled;
  return !e || !c || !r || !a || typeof s != "boolean" ? null : xe({
    title: typeof e.title == "string" ? e.title : "",
    trigger: c,
    sinkPort: r,
    sinkConfig: q(e.sink_config) ?? {},
    transform: a,
    outputSchema: e.output_schema,
    reconcile: Xt(e.reconcile),
    enabled: s
  });
}
const Zt = "wc-component-picker", en = "wc-schema-form", ve = "Locked after install — reinstall the data sync to change it.";
function gn(t) {
  const i = t.managed, e = w(""), c = w(""), r = w({}), a = w(), s = w(!1), d = w(!0), u = w({ v: 2 }), _ = w(!1), M = h(() => _.value && u.value.source ? {
    source: u.value.source,
    config: u.value.config || {},
    ...u.value.filter ? { filter: u.value.filter } : {}
  } : void 0), O = w(""), I = w(void 0), A = w(""), E = w(null), S = w([]), C = w([]), P = h(() => {
    const o = u.value.source;
    return typeof o == "string" ? o : "";
  }), p = h(() => S.value.filter((o) => o.id === P.value)), y = h(() => p.value[0] || null), f = h(() => C.value.find((o) => o.id === c.value) || null);
  function n() {
    i || (s.value = !1);
  }
  function b() {
    r.value = {}, a.value = void 0, s.value = !1;
  }
  function x(o) {
    const v = o ?? {};
    if (!v.spec || typeof v.spec != "object" || Array.isArray(v.spec)) return;
    const W = P.value;
    u.value = { ...v.spec }, _.value = v.valid === !0, O.value = typeof v.error == "string" ? v.error : "", v.output_schema !== void 0 && (I.value = v.output_schema), P.value !== W && n();
  }
  const $ = w([]), V = w(void 0), X = w(""), _e = h(() => _.value && P.value ? JSON.stringify({ source: P.value, config: u.value.config ?? {}, limit: 1 }) : "");
  N(_e, async (o, v, W) => {
    let K = !0;
    if (W(() => {
      K = !1;
    }), $.value = [], V.value = void 0, X.value = "", !!o)
      try {
        const { data: j } = await ne.post(
          "/api/v1/automations/source-samples",
          JSON.parse(o)
        );
        if (!K) return;
        if (j.success !== !0 || !Array.isArray(j.samples)) throw new Error(oe(j.error, "Could not read source samples."));
        $.value = j.samples, V.value = j.output_schema;
      } catch (j) {
        K && (X.value = oe(j, "Could not read source samples."));
      }
  });
  const Se = h(() => JSON.stringify($.value.map((o) => ({ payload: o })))), we = h(() => {
    for (const o of p.value) {
      const v = o.reconcile;
      if (v && typeof v.pull_keys == "string" && v.pull_keys) return v;
    }
    return null;
  }), ae = h(() => !we.value || !f.value || !p.value.some((v) => v.surface === "collection") ? !1 : !!(f.value.operations || {}).delete), Ce = h(() => C.value.map((o) => ({
    id: o.id,
    title: o.title || o.name || o.id,
    icon: o.icon || "tabler:database",
    group: o.group || "Destinations",
    subtitle: o.description
  }))), D = h(() => be(f.value, "SyncForm")), Ee = h(() => {
    if (D.value?.tag !== Zt) return;
    const o = String(f.value?.class || "");
    if (o)
      return { type: "thread", thread_class: o, title: D.value?.title ?? "", component: f.value?.component, delete_endpoint: D.value?.deleteEndpoint || "" };
  }), $e = h(() => D.value?.tag || en), Z = h(() => me(f.value, "SyncForm")), Me = h(() => D.value?.schema ?? Z.value), Oe = h(() => !!D.value && Gt(Z.value)), Ae = h(() => me(f.value, "SyncForm", !0)), Le = h(() => {
    if (!f.value) return !1;
    const o = D.value;
    if (o && f.value.config_schema?.[o.key]?.required) {
      const v = r.value[o.key];
      return v != null && v !== "" && (!Array.isArray(v) || v.length > 0);
    }
    return !0;
  }), re = h(() => {
    if (V.value != null) return J(V.value);
    for (const o of p.value)
      if (o.output_schema != null) return J(o.output_schema);
    return null;
  }), le = h(() => J(a.value ?? f.value?.input_schema) ?? (f.value ? { properties: { content: { type: "string" } }, required: ["content"] } : null)), Ie = h(() => {
    if (!P.value || !f.value) return null;
    const o = le.value;
    if (!o || !o.properties) return { needed: !1, reason: "Destination accepts the item as-is — no transform needed." };
    const v = new Set(Object.keys(re.value?.properties || {})), W = /* @__PURE__ */ new Set(), K = /* @__PURE__ */ new Map(), j = f.value?.config_schema || {};
    for (const [R, We] of Object.entries(j)) {
      const U = We || {};
      if (typeof U.supplies != "string") continue;
      K.set(U.supplies, typeof U.title == "string" && U.title ? U.title : R);
      const te = r.value[R];
      te != null && te !== "" && W.add(U.supplies);
    }
    const ee = (o.required || []).filter((R) => !v.has(R) && !W.has(R));
    if (ee.length === 0) return { needed: !1, reason: "Fields line up — pass through works." };
    const de = i ? [] : ee.map((R) => K.get(R)).filter((R) => !!R), ze = de.length ? `, or fill ${de.join(", ")} below` : "";
    return { needed: !0, reason: `Destination needs ${ee.join(", ")}, not in the source — map it with an Expression or LLM${ze}.` };
  }), ce = h(() => !!P.value && !!f.value), Pe = h(() => JSON.stringify(re.value ?? {})), Te = h(() => JSON.stringify(le.value ?? {})), He = h(() => f.value?.input_shape ?? ""), je = h(() => {
    if (!ce.value) return "";
    const o = y.value?.title || y.value?.name || "source", v = f.value?.title || f.value?.name || "destination";
    return `Map ${o} items into ${v} input.`;
  }), Re = h(() => E.value ? JSON.stringify(E.value) : "");
  function Be(o) {
    ue(o.detail?.transform);
  }
  function ue(o) {
    const v = o;
    v && typeof v.kind == "string" && (E.value = v);
  }
  function Ne(o) {
    if (!o || typeof o != "object") return;
    const v = o;
    a.value = v.input_schema, ue(v.transform);
  }
  const qe = h(() => {
    if (!e.value.trim()) return "Name is required.";
    if (!_.value) return O.value || "Source is required.";
    if (!c.value) return "Destination is required.";
    if (!Le.value) return "Destination configuration is required.";
    const o = E.value;
    return o ? o.kind === "expr" && !o.expr.trim() ? "Expression is required." : o.kind === "llm" && !o.prompt.trim() ? "Prompt is required." : o.kind === "code" && !o.code.trim() ? "Code is required." : "" : "Transform selection is required.";
  });
  async function Ve() {
    try {
      const [o, v] = await Promise.all([
        ne.get("/api/v1/automations/sources"),
        ne.get("/api/v1/automations/sinks")
      ]);
      return S.value = o.data?.sources || [], C.value = v.data?.sinks || [], !i && C.value.length === 1 && (c.value = C.value[0].id), "";
    } catch (o) {
      return oe(o, "failed to load catalog");
    }
  }
  function De(o) {
    e.value = o.title, A.value = o.trigger, u.value = o.trigger, I.value = o.output_schema, E.value = o.transform, c.value = o.sink_port, r.value = o.sink_config, s.value = o.reconcile != null, d.value = o.enabled;
  }
  function Fe() {
    return xe({
      // The trigger spec rides verbatim as input.trigger: the trigger service
      // validates and normalizes it server-side.
      title: e.value,
      trigger: u.value,
      sinkPort: c.value,
      sinkConfig: r.value,
      transform: E.value,
      outputSchema: I.value,
      reconcile: (i || ae.value) && s.value ? !0 : void 0,
      enabled: d.value
    });
  }
  return {
    managed: i,
    sourceContext: M,
    title: e,
    sinkId: c,
    sinkConfig: r,
    reconcileEnabled: s,
    triggerSeed: A,
    transform: E,
    sources: S,
    sinks: C,
    selectedSource: y,
    selectedSink: f,
    supportsReconcile: ae,
    sinkItems: Ce,
    sinkPickerMeta: Ee,
    sinkConfigTag: $e,
    sinkConfigSchema: Me,
    sinkOptionsSchema: Z,
    sinkHasOptions: Oe,
    sinkEditorsSchema: Ae,
    transformDetected: Ie,
    canAssist: ce,
    assistSourceSchema: Pe,
    assistSinkSchema: Te,
    assistInputShape: He,
    assistHint: je,
    assistValue: Re,
    validationError: qe,
    assistSamples: Se,
    sampleError: X,
    onTriggerChange: x,
    onAssistConfirmed: Be,
    onSinkChange: b,
    onSinkBinding: Ne,
    loadCatalog: Ve,
    seed: De,
    currentInput: Fe
  };
}
const tn = { class: "kx-field" }, nn = { class: "kx-pipe" }, on = { class: "kx-pipe-conn" }, sn = { class: "kx-pipe-conn" }, an = {
  key: 0,
  class: "kx-runopts"
}, rn = { class: "kx-field" }, ln = { class: "kx-reconcile-check" }, cn = ["disabled"], un = { class: "kx-field-hint" }, kn = /* @__PURE__ */ z({
  __name: "SyncPipeline",
  props: {
    form: {},
    destinationLocked: { type: Boolean },
    generationPolicy: {}
  },
  setup(t) {
    const i = t, e = i.form;
    return (c, r) => (m(), k(F, null, [
      g("label", tn, [
        r[4] || (r[4] = g("span", { class: "kx-field-lbl" }, [
          Xe("Name "),
          g("span", {
            class: "kx-req",
            "aria-hidden": "true"
          }, "*")
        ], -1)),
        se(g("input", {
          "onUpdate:modelValue": r[0] || (r[0] = (a) => l(e).title.value = a),
          "data-test": "pl-title",
          class: "kx-input",
          type: "text",
          placeholder: "Source to destination"
        }, null, 512), [
          [ke, l(e).title.value]
        ])
      ]),
      g("div", nn, [
        T(lt, {
          icon: l(e).selectedSource.value?.icon || "tabler:plug",
          seed: l(e).triggerSeed.value,
          editing: l(e).managed,
          onChange: l(e).onTriggerChange
        }, null, 8, ["icon", "seed", "editing", "onChange"]),
        g("div", on, [
          T(l(B), {
            icon: "tabler:arrow-down",
            "aria-hidden": "true"
          })
        ]),
        T(vt, {
          "can-assist": l(e).canAssist.value,
          detected: l(e).transformDetected.value,
          transform: l(e).transform.value,
          samples: l(e).assistSamples.value,
          "sample-error": l(e).sampleError.value,
          "source-schema": l(e).assistSourceSchema.value,
          "sink-schema": l(e).assistSinkSchema.value,
          "input-shape": l(e).assistInputShape.value,
          hint: l(e).assistHint.value,
          value: l(e).assistValue.value,
          "generation-policy": i.generationPolicy,
          onTransformConfirmed: l(e).onAssistConfirmed
        }, null, 8, ["can-assist", "detected", "transform", "samples", "sample-error", "source-schema", "sink-schema", "input-shape", "hint", "value", "generation-policy", "onTransformConfirmed"]),
        g("div", sn, [
          T(l(B), {
            icon: "tabler:arrow-down",
            "aria-hidden": "true"
          })
        ]),
        T(Kt, {
          items: l(e).sinkItems.value,
          "sink-id": l(e).sinkId.value,
          editing: l(e).managed || !!i.destinationLocked,
          "selected-sink": l(e).selectedSink.value,
          "config-tag": l(e).sinkConfigTag.value,
          "config-schema": l(e).sinkConfigSchema.value,
          "picker-meta": l(e).sinkPickerMeta.value,
          config: l(e).sinkConfig.value,
          "source-context": l(e).sourceContext.value,
          "source-schema": l(e).assistSourceSchema.value,
          "has-options": l(e).sinkHasOptions.value,
          "options-schema": l(e).sinkOptionsSchema.value,
          "editors-schema": l(e).managed && !i.destinationLocked ? l(e).sinkEditorsSchema.value : null,
          "locked-hint": i.destinationLocked ? "Selected by the owning component." : l(ve),
          "onUpdate:sinkId": r[1] || (r[1] = (a) => {
            l(e).sinkId.value = a, l(e).onSinkChange();
          }),
          "onUpdate:config": r[2] || (r[2] = (a) => {
            l(e).sinkConfig.value = { ...l(e).sinkConfig.value, ...a };
          }),
          onBinding: l(e).onSinkBinding
        }, null, 8, ["items", "sink-id", "editing", "selected-sink", "config-tag", "config-schema", "picker-meta", "config", "source-context", "source-schema", "has-options", "options-schema", "editors-schema", "locked-hint", "onBinding"])
      ]),
      l(e).supportsReconcile.value || l(e).managed && l(e).reconcileEnabled.value ? (m(), k("div", an, [
        g("div", rn, [
          g("label", ln, [
            se(g("input", {
              "onUpdate:modelValue": r[3] || (r[3] = (a) => l(e).reconcileEnabled.value = a),
              class: "kx-check",
              type: "checkbox",
              disabled: l(e).managed
            }, null, 8, cn), [
              [Ze, l(e).reconcileEnabled.value]
            ]),
            r[5] || (r[5] = g("span", null, "Reconcile deleted source items", -1))
          ]),
          g("span", un, H(l(e).managed ? l(ve) : "Periodically compares source keys with this sync’s owned destinations and removes items that disappeared from the source."), 1)
        ])
      ])) : L("", !0)
    ], 64));
  }
});
export {
  kn as _,
  vn as a,
  oe as e,
  mn as n,
  hn as s,
  gn as u
};
//# sourceMappingURL=SyncPipeline.vue_vue_type_script_setup_true_lang-DsXuXC8-.js.map
