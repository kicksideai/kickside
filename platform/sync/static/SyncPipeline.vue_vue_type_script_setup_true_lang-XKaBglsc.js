import { defineComponent as W, ref as S, onMounted as Ge, watch as B, onBeforeUnmount as ke, openBlock as m, createElementBlock as y, createElementVNode as h, nextTick as Q, createVNode as H, unref as r, Fragment as V, normalizeClass as ye, toDisplayString as P, createCommentVNode as O, createBlock as X, resolveDynamicComponent as Je, normalizeStyle as Ye, renderSlot as Qe, useId as Xe, computed as f, withCtx as Ze, withDirectives as ie, vModelText as be, renderList as me, createTextVNode as et, vModelCheckbox as tt } from "vue";
import { Icon as R } from "@iconify/vue";
import { loadByTagName as nt, api as oe } from "@wippy-fe/proxy";
function se(t, a) {
  if (t && typeof t == "object") {
    const e = t, c = e.response?.data?.error;
    if (typeof c == "string") return c;
    if (c && typeof c == "object" && typeof c.message == "string")
      return c.message;
    if (typeof e.message == "string" && e.message) return e.message;
  }
  return a;
}
const ot = { class: "kx-wcmount" }, st = {
  key: 0,
  class: "kx-wcmount-fail",
  role: "alert"
}, ae = /* @__PURE__ */ W({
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
  setup(t, { emit: a }) {
    const e = t, c = a, l = S(null), i = S(!1);
    let s = null, u = 0;
    const p = /* @__PURE__ */ new Set();
    function g(n) {
      n.composedPath()[0] === s && (n.stopPropagation(), c("change", n.detail));
    }
    function w(n) {
      return n.composedPath()[0] !== s ? !1 : (n.stopPropagation(), !0);
    }
    function A(n) {
      w(n) && c("select", n.detail);
    }
    function I(n) {
      w(n) && c("created", n.detail);
    }
    function $(n) {
      w(n) && c("close", n.detail);
    }
    function L(n) {
      w(n) && c("error", n.detail);
    }
    function b(n) {
      if (typeof n == "string") return n;
      try {
        return JSON.stringify(n ?? {});
      } catch {
        return null;
      }
    }
    function E() {
      if (!s) return;
      const n = b(e.config);
      if (n !== null && s.setAttribute("config", n), e.schema !== void 0 && e.schema !== null) {
        const _ = b(e.schema);
        _ !== null && s.setAttribute("schema", _);
      }
      if (e.meta !== void 0 && e.meta !== null) {
        const _ = b(e.meta);
        _ !== null && s.setAttribute("meta", _);
      }
      e.provider && s.setAttribute("provider", e.provider), e.label && s.setAttribute("label", e.label);
      const x = e.attrs || {};
      for (const _ of [...p])
        (!(_ in x) || x[_] == null) && (s.removeAttribute(_), p.delete(_));
      for (const [_, M] of Object.entries(x)) {
        if (M == null) continue;
        const F = typeof M == "object" ? b(M) : String(M);
        F !== null && (s.setAttribute(_, F), p.add(_));
      }
    }
    function T(n = s) {
      n && (n.removeEventListener("config-changed", g), n.removeEventListener("change", g), n.removeEventListener("select", A), n.removeEventListener("created", I), n.removeEventListener("close", $), n.removeEventListener("error", L), n === s && (s = null), p.clear());
    }
    async function d(n) {
      if (!customElements.get(n))
        try {
          await nt(n, { timeoutMs: 8e3 });
        } catch {
        }
    }
    async function k() {
      const n = ++u, x = l.value, _ = e.tag;
      if (i.value = !1, !!x && (T(), x.innerHTML = "", !!_))
        try {
          if (await d(_), n !== u || l.value !== x || e.tag !== _) return;
          const M = document.createElement(_);
          M.classList.add("kx-wcmount-surface"), s = M, E(), M.addEventListener("config-changed", g), M.addEventListener("change", g), M.addEventListener("select", A), M.addEventListener("created", I), M.addEventListener("close", $), M.addEventListener("error", L), M.style.display = "block", x.appendChild(M), i.value = !customElements.get(_);
        } catch {
          n === u && (i.value = !0);
        }
    }
    async function C() {
      i.value = !1, await Q(), await k();
    }
    return Ge(k), B(() => e.tag, k), B(() => [e.config, e.schema, e.meta, e.provider, e.label, e.attrs], E, { deep: !0 }), ke(() => {
      u += 1, T();
    }), (n, x) => (m(), y("div", ot, [
      i.value ? (m(), y("div", st, [
        x[0] || (x[0] = h("span", null, "This setup panel couldn’t load.", -1)),
        h("button", {
          type: "button",
          onClick: C
        }, "Try again")
      ])) : (m(), y("div", {
        key: 1,
        ref_key: "host",
        ref: l
      }, null, 512))
    ]));
  }
}), it = { class: "kx-stage" }, at = { class: "kx-stage-head" }, rt = { class: "kx-stage-ico" }, lt = {
  class: "kx-stage-cfg",
  "data-test": "pl-trigger"
}, ct = "kickside-trigger-config", ut = /* @__PURE__ */ W({
  __name: "SyncCreateSource",
  props: {
    icon: {},
    seed: {},
    editing: { type: Boolean }
  },
  emits: ["change"],
  setup(t, { emit: a }) {
    const e = t, c = a;
    function l(i) {
      c("change", i);
    }
    return (i, s) => (m(), y("div", it, [
      h("div", at, [
        h("span", rt, [
          H(r(R), {
            icon: e.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ]),
        s[0] || (s[0] = h("span", { class: "kx-stage-lbl" }, "Source", -1))
      ]),
      h("div", lt, [
        H(ae, {
          tag: ct,
          attrs: { allowed: "source", reconfigure: e.editing ? "true" : null, value: e.seed },
          onChange: l
        }, null, 8, ["attrs"])
      ])
    ]));
  }
}), dt = { class: "kx-stage kx-stage-mid" }, pt = { class: "kx-stage-head" }, ft = { class: "kx-stage-ico" }, mt = {
  key: 0,
  class: "kx-stage-desc",
  "data-test": "pl-transform-hint"
}, vt = {
  key: 1,
  class: "kx-stage-desc",
  role: "alert"
}, ht = "kickside-transform-assist", gt = /* @__PURE__ */ W({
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
    value: {}
  },
  emits: ["transform-confirmed"],
  setup(t, { emit: a }) {
    const e = t, c = a;
    function l(i) {
      c("transform-confirmed", i);
    }
    return (i, s) => (m(), y("div", dt, [
      h("div", pt, [
        h("span", ft, [
          H(r(R), {
            icon: "tabler:transform",
            "aria-hidden": "true"
          })
        ]),
        s[0] || (s[0] = h("span", { class: "kx-stage-lbl" }, "Transform", -1))
      ]),
      e.canAssist ? (m(), y(V, { key: 1 }, [
        e.detected && (!e.transform || e.transform.kind === "none") ? (m(), y("div", {
          key: 0,
          class: ye(["kx-detect", e.detected.needed && "kx-detect-warn"])
        }, [
          H(r(R), {
            icon: e.detected.needed ? "tabler:alert-triangle" : "tabler:circle-check",
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          h("span", null, P(e.detected.reason), 1)
        ], 2)) : O("", !0),
        e.sampleError ? (m(), y("p", vt, P(e.sampleError), 1)) : O("", !0),
        (m(), X(Je(ht), {
          "data-test": "pl-transform",
          samples: e.samples,
          "source-schema": e.sourceSchema,
          "sink-schema": e.sinkSchema,
          "input-shape": e.inputShape,
          hint: e.hint,
          value: e.value,
          onTransformConfirmed: l
        }, null, 40, ["samples", "source-schema", "sink-schema", "input-shape", "hint", "value"]))
      ], 64)) : (m(), y("p", mt, "Pick a source and destination to define the transform."))
    ]));
  }
}), kt = 2e3;
function ve(t) {
  const a = t.margin ?? 8, e = t.gap ?? 4, c = Math.max(0, t.viewportWidth), l = Math.max(0, t.viewportHeight), i = Math.max(0, c - a * 2), s = Math.min(Math.max(0, t.requestedWidth), i), u = t.align === "right" ? t.anchor.right - s : t.anchor.left, p = Math.max(a, Math.min(u, c - a - s)), g = Math.max(0, l - t.anchor.bottom - e - a), w = Math.max(0, t.anchor.top - e - a), A = g < t.requestedMaxHeight && w > g ? "above" : "below", I = A === "above" ? w : g, $ = Math.round(Math.min(Math.max(0, t.requestedMaxHeight), I)), L = Math.min(Math.max(0, t.panelHeight ?? $), $), b = A === "above" ? t.anchor.top - e - L : t.anchor.bottom + e, E = t.containingBlockOrigin ?? { left: 0, top: 0 };
  return {
    left: Math.round(p - E.left),
    width: Math.round(s),
    maxHeight: $,
    side: A,
    top: Math.round(b - E.top)
  };
}
const yt = /* @__PURE__ */ W({
  __name: "AnchoredPanel",
  props: {
    open: { type: Boolean },
    anchor: {},
    align: { default: "left" },
    width: { default: "anchor" },
    minWidth: { default: 0 },
    maxHeight: { default: 340 },
    gap: { default: 4 },
    zIndex: { default: kt }
  },
  emits: ["update:open"],
  setup(t, { emit: a }) {
    const e = t, c = a, l = S(null), i = S({ position: "fixed", visibility: "hidden" });
    function s() {
      const b = e.anchor, E = l.value;
      if (!b || !E) return;
      const T = b.getBoundingClientRect(), d = e.width === "anchor" ? Math.max(e.minWidth, T.width) : Math.max(e.minWidth, e.width), k = {
        anchor: T,
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
        requestedWidth: d,
        requestedMaxHeight: e.maxHeight,
        align: e.align,
        gap: e.gap
      }, C = ve(k);
      Object.assign(E.style, {
        position: "fixed",
        left: "0px",
        top: "0px",
        right: "auto",
        bottom: "auto",
        width: `${C.width}px`,
        maxHeight: `${C.maxHeight}px`,
        visibility: "hidden"
      });
      const n = E.getBoundingClientRect(), x = ve({
        ...k,
        containingBlockOrigin: { left: n.left, top: n.top },
        panelHeight: n.height
      }), _ = {
        position: "fixed",
        left: `${x.left}px`,
        top: `${x.top}px`,
        width: `${x.width}px`,
        maxHeight: `${x.maxHeight}px`,
        "--anchored-panel-available-height": `${x.maxHeight}px`,
        margin: "0",
        zIndex: String(e.zIndex),
        visibility: "visible"
      };
      i.value = _;
    }
    let u = null, p = !1;
    function g() {
      p || !e.open || (p = !0, requestAnimationFrame(() => {
        p = !1, e.open && s();
      }));
    }
    function w() {
      typeof ResizeObserver > "u" || (u = new ResizeObserver(g), l.value && u.observe(l.value), e.anchor && u.observe(e.anchor));
    }
    function A() {
      u?.disconnect(), u = null, p = !1;
    }
    B(() => e.open, async (b) => {
      A(), b && (i.value = { position: "fixed", visibility: "hidden" }, await Q(), s(), w());
    }, { immediate: !0 });
    function I(b) {
      if (!e.open) return;
      const E = b.composedPath();
      l.value && E.includes(l.value) || e.anchor && E.includes(e.anchor) || c("update:open", !1);
    }
    function $(b) {
      !e.open || b.key !== "Escape" || (b.preventDefault(), b.stopImmediatePropagation(), c("update:open", !1));
    }
    function L() {
      e.open && s();
    }
    return document.addEventListener("click", I), document.addEventListener("keydown", $, !0), window.addEventListener("resize", L), window.addEventListener("scroll", L, !0), ke(() => {
      A(), document.removeEventListener("click", I), document.removeEventListener("keydown", $, !0), window.removeEventListener("resize", L), window.removeEventListener("scroll", L, !0);
    }), (b, E) => t.open ? (m(), y("div", {
      key: 0,
      ref_key: "panel",
      ref: l,
      class: "anchored-panel",
      style: Ye(i.value)
    }, [
      Qe(b.$slots, "default")
    ], 4)) : O("", !0);
  }
}), bt = ["aria-expanded", "aria-controls", "aria-label", "disabled"], xt = { class: "p-select-label" }, _t = {
  key: 0,
  class: "kx-ps-val"
}, St = { class: "kx-ps-val-label" }, wt = {
  key: 1,
  class: "kx-ps-ph"
}, Ct = { class: "p-select-dropdown" }, Et = { class: "p-select-overlay kx-ps-panel" }, $t = {
  key: 0,
  class: "p-select-header"
}, Mt = ["aria-label", "aria-controls", "placeholder", "aria-activedescendant"], Ot = ["id", "aria-label"], At = {
  key: 0,
  class: "p-select-option-group",
  role: "presentation"
}, Lt = ["id", "aria-selected", "onClick", "onMousemove"], It = { class: "kx-ps-opt-body" }, Tt = { class: "kx-ps-opt-title" }, Ht = {
  key: 0,
  class: "kx-ps-opt-sub"
}, Pt = {
  key: 0,
  class: "p-select-empty-message",
  role: "status"
}, jt = {
  key: 1,
  class: "p-select-empty-message",
  role: "presentation"
}, Nt = {
  key: 1,
  class: "p-select-empty-message",
  role: "alert"
}, Rt = ["disabled"], Bt = 8, qt = /* @__PURE__ */ W({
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
  setup(t, { emit: a }) {
    const e = t, c = a, l = S(null), i = S(null), s = S(!1), u = S(""), p = S(0), g = Xe(), w = f(() => e.remote || e.items.length > Bt), A = f(() => e.items.some((d) => d.group)), I = f(() => {
      const d = u.value.trim().toLowerCase(), k = /* @__PURE__ */ new Map();
      for (const n of e.items) {
        if (!e.remote && d && ![n.title, n.subtitle, n.id, n.group].some((M) => M?.toLowerCase().includes(d))) continue;
        const x = n.group || "Other", _ = k.get(x);
        _ ? _.push(n) : k.set(x, [n]);
      }
      let C = 0;
      return [...k.entries()].sort((n, x) => n[0].localeCompare(x[0])).map(([n, x]) => ({ group: n, items: x.map((_) => ({ item: _, index: C++ })) }));
    }), $ = f(() => I.value.flatMap((d) => d.items)), L = f(() => e.items.find((d) => d.id === e.modelValue)), b = f(() => $.value[p.value] ? `${g}-${p.value}` : void 0);
    B(u, () => {
      p.value = 0;
    }), B([s, u], ([d, k]) => {
      d && e.remote && c("search", k);
    }), B(() => e.disabled, (d) => {
      d && (s.value = !1);
    }), B(s, async (d) => {
      if (!d) {
        l.value?.focus();
        return;
      }
      u.value = "", p.value = Math.max(0, $.value.findIndex(({ item: k }) => k.id === e.modelValue)), await Q(), i.value?.focus();
    });
    function E(d) {
      e.disabled || e.loading || (c("update:modelValue", d.id), s.value = !1);
    }
    async function T(d) {
      if (d.key === "Escape" && s.value) {
        d.preventDefault(), d.stopPropagation(), s.value = !1;
        return;
      }
      if (!["ArrowDown", "ArrowUp", "Home", "End", "Enter"].includes(d.key)) return;
      if (d.preventDefault(), !s.value) {
        s.value = !0;
        return;
      }
      if (d.key === "Enter") {
        const n = $.value[p.value];
        n && E(n.item);
        return;
      }
      const k = $.value.length - 1;
      p.value = d.key === "Home" ? 0 : d.key === "End" ? k : Math.max(0, Math.min(k, p.value + (d.key === "ArrowDown" ? 1 : -1))), await Q(), l.value?.getRootNode()?.querySelector(`[id="${b.value}"]`)?.scrollIntoView({ block: "nearest" });
    }
    return (d, k) => (m(), y(V, null, [
      h("button", {
        ref_key: "anchor",
        ref: l,
        type: "button",
        class: "kx-ps p-select",
        role: "combobox",
        "aria-haspopup": "listbox",
        "aria-expanded": s.value,
        "aria-controls": r(g),
        "aria-label": t.ariaLabel,
        disabled: t.disabled,
        onClick: k[0] || (k[0] = (C) => s.value = !s.value),
        onKeydown: T
      }, [
        h("span", xt, [
          L.value ? (m(), y("span", _t, [
            L.value.icon ? (m(), X(r(R), {
              key: 0,
              icon: L.value.icon,
              class: "kx-ps-val-ico",
              "aria-hidden": "true"
            }, null, 8, ["icon"])) : O("", !0),
            h("span", St, P(L.value.title), 1)
          ])) : (m(), y("span", wt, P(t.placeholder || "Select…"), 1))
        ]),
        h("span", Ct, [
          H(r(R), {
            icon: "tabler:chevron-down",
            "aria-hidden": "true"
          })
        ])
      ], 40, bt),
      H(yt, {
        open: s.value,
        "onUpdate:open": k[3] || (k[3] = (C) => s.value = C),
        anchor: l.value
      }, {
        default: Ze(() => [
          h("div", Et, [
            w.value ? (m(), y("div", $t, [
              ie(h("input", {
                ref_key: "search",
                ref: i,
                "onUpdate:modelValue": k[1] || (k[1] = (C) => u.value = C),
                type: "search",
                class: "p-inputtext p-select-filter",
                "aria-label": `Search ${t.ariaLabel || t.placeholder || "options"}`,
                "aria-controls": r(g),
                placeholder: t.searchPlaceholder,
                "aria-activedescendant": b.value,
                onKeydown: T
              }, null, 40, Mt), [
                [be, u.value]
              ])
            ])) : O("", !0),
            h("ul", {
              id: r(g),
              class: "p-select-list kx-ps-options",
              role: "listbox",
              "aria-label": t.ariaLabel || t.placeholder || "Options"
            }, [
              (m(!0), y(V, null, me(I.value, (C) => (m(), y(V, {
                key: C.group
              }, [
                A.value ? (m(), y("li", At, P(C.group), 1)) : O("", !0),
                (m(!0), y(V, null, me(C.items, ({ item: n, index: x }) => (m(), y("li", {
                  id: `${r(g)}-${x}`,
                  key: n.id,
                  class: ye(["p-select-option kx-ps-option", { "p-select-option-selected": n.id === t.modelValue, "p-focus": x === p.value }]),
                  role: "option",
                  "aria-selected": n.id === t.modelValue,
                  onClick: (_) => E(n),
                  onMousemove: (_) => p.value = x
                }, [
                  n.icon ? (m(), X(r(R), {
                    key: 0,
                    icon: n.icon,
                    class: "kx-ps-opt-ico",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])) : O("", !0),
                  h("span", It, [
                    h("span", Tt, P(n.title), 1),
                    n.subtitle ? (m(), y("span", Ht, P(n.subtitle), 1)) : O("", !0)
                  ])
                ], 42, Lt))), 128))
              ], 64))), 128)),
              t.loading ? (m(), y("li", Pt, "Loading…")) : !$.value.length && !t.error ? (m(), y("li", jt, "No matches")) : O("", !0)
            ], 8, Ot),
            t.error ? (m(), y("div", Nt, P(t.error), 1)) : O("", !0),
            t.more ? (m(), y("button", {
              key: 2,
              type: "button",
              class: "p-button p-button-secondary",
              "data-testid": "picker-more",
              disabled: t.loading || t.disabled,
              onClick: k[2] || (k[2] = (C) => c("more"))
            }, "Load more", 8, Rt)) : O("", !0)
          ])
        ]),
        _: 1
      }, 8, ["open", "anchor"])
    ], 64));
  }
}), Dt = { class: "kx-stage" }, Vt = { class: "kx-stage-head" }, Wt = { class: "kx-stage-ico" }, Ft = {
  key: 0,
  class: "kx-stage-desc"
}, zt = {
  key: 0,
  class: "kx-stage-desc"
}, Kt = {
  key: 1,
  class: "kx-stage-cfg"
}, Ut = {
  key: 1,
  class: "kx-stage-opts"
}, Gt = /* @__PURE__ */ W({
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
  setup(t, { emit: a }) {
    const e = t, c = a, l = f(() => e.editing ? e.editorsSchema : e.hasOptions ? e.optionsSchema : null);
    function i(s) {
      s && typeof s == "object" && c("update:config", s);
    }
    return (s, u) => (m(), y("div", Dt, [
      h("div", Vt, [
        h("span", Wt, [
          H(r(R), {
            icon: e.selectedSink?.icon || "tabler:database",
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ]),
        u[2] || (u[2] = h("span", { class: "kx-stage-lbl" }, "Destination", -1))
      ]),
      H(qt, {
        items: e.items,
        "model-value": e.sinkId,
        disabled: e.editing,
        placeholder: "Pick a destination…",
        "onUpdate:modelValue": u[0] || (u[0] = (p) => c("update:sinkId", p))
      }, null, 8, ["items", "model-value", "disabled"]),
      e.editing ? (m(), y("p", Ft, P(e.lockedHint), 1)) : O("", !0),
      e.selectedSink ? (m(), y(V, { key: 1 }, [
        !e.editing && e.selectedSink.description ? (m(), y("p", zt, P(e.selectedSink.description), 1)) : O("", !0),
        !e.editing || l.value ? (m(), y("div", Kt, [
          e.editing ? O("", !0) : (m(), X(ae, {
            key: 0,
            tag: e.configTag,
            schema: e.configSchema,
            config: e.config,
            meta: e.pickerMeta,
            provider: e.selectedSink.provider,
            attrs: { "source-context": e.sourceContext, "source-schema": e.sourceSchema, "return-route": "/automations" },
            onChange: i,
            onSelect: u[1] || (u[1] = (p) => c("binding", p))
          }, null, 8, ["tag", "schema", "config", "meta", "provider", "attrs"])),
          l.value ? (m(), y("div", Ut, [
            u[3] || (u[3] = h("span", { class: "kx-opts-lbl" }, "Options", -1)),
            H(ae, {
              tag: "wc-schema-form",
              schema: l.value,
              config: e.config,
              provider: e.selectedSink.provider,
              onChange: i
            }, null, 8, ["schema", "config", "provider"])
          ])) : O("", !0)
        ])) : O("", !0)
      ], 64)) : O("", !0)
    ]));
  }
});
function Jt(t) {
  return !!(t && t.role !== "editor" && typeof t.picker == "string" && t.picker && t.picker !== "wc-schema-form");
}
function xe(t) {
  return t?.config_schema;
}
function _e(t, a = "ports") {
  const e = xe(t);
  if (!e) return null;
  const c = [];
  for (const [A, I] of Object.entries(e))
    Jt(I) && c.push([A, I]);
  if (c.length === 0) return null;
  c.length > 1 && console.error(`${a}: port schema declares multiple picker fields`, c.map(([A]) => A));
  const [l, i] = c[0], s = typeof i.class == "string" ? i.class : "", u = typeof i.title == "string" ? i.title : "", p = typeof i.label == "string" ? i.label : void 0, g = typeof i.detail == "string" ? i.detail : "", w = typeof i.delete_endpoint == "string" ? i.delete_endpoint : "";
  return {
    key: l,
    tag: i.picker ?? "",
    threadClass: s,
    required: i.required !== !1,
    title: u,
    label: p,
    schema: { properties: { [l]: i } },
    detail: g,
    deleteEndpoint: w
  };
}
function he(t, a = "ports", e = !1) {
  const c = xe(t);
  if (!c) return null;
  const l = e ? void 0 : _e(t, a)?.key, i = {};
  for (const [s, u] of Object.entries(c))
    s !== l && (!e || u?.role === "editor") && (i[s] = u);
  return Object.keys(i).length ? { type: "object", properties: i } : null;
}
function Y(t) {
  if (!t) return null;
  if (typeof t == "string")
    try {
      return JSON.parse(t);
    } catch {
      return null;
    }
  return t;
}
function Yt(t) {
  const a = Y(t);
  return !!(a && a.properties && Object.keys(a.properties).length);
}
function G(t, a) {
  if (Object.is(t, a)) return !0;
  if (!t || !a || typeof t != "object" || typeof a != "object") return !1;
  if (Array.isArray(t) || Array.isArray(a))
    return Array.isArray(t) && Array.isArray(a) && t.length === a.length && t.every((i, s) => G(i, a[s]));
  const e = t, c = a, l = Object.keys(e);
  return l.length === Object.keys(c).length && l.every((i) => Object.hasOwn(c, i) && G(e[i], c[i]));
}
function Qt(t) {
  return typeof t == "number" && Number.isSafeInteger(t);
}
const Xt = "_portable_input";
function q(t) {
  return t && typeof t == "object" && !Array.isArray(t) ? t : null;
}
function gn(t, a, e) {
  const c = q(a.trigger.config), l = q(e.trigger.config);
  function i(u, p) {
    return u && Object.hasOwn(u, p) ? u[p] : t?.config_schema?.[p]?.default;
  }
  const s = a.trigger.source !== e.trigger.source;
  return Object.entries(t?.scope_narrowing?.fields ?? {}).some(([u, p]) => {
    const g = i(c, u), w = i(l, u);
    return p?.narrows_on_change === !0 ? s || !G(g, w) : p?.narrows_when !== void 0 && !G(g, p.narrows_when) && (s || G(w, p.narrows_when));
  });
}
function kn(t) {
  const a = q(t)?._context_revision;
  return Qt(a) && a >= 0 ? a : void 0;
}
function Zt(t) {
  const a = q(t);
  return a && typeof a.kind == "string" ? a : null;
}
function en(t) {
  return t === !0 ? !0 : void 0;
}
function Se(t) {
  if (!t.transform) throw new Error("transform selection is required");
  const a = {
    title: t.title.trim(),
    trigger: t.trigger,
    sink_port: t.sinkPort,
    sink_config: t.sinkConfig,
    transform: t.transform,
    enabled: t.enabled
  };
  return t.reconcile && (a.reconcile = t.reconcile), t.outputSchema !== void 0 && (a.output_schema = t.outputSchema), a;
}
function yn(t) {
  const a = q(t), e = q(a?.[Xt]), c = q(e?.trigger), l = typeof e?.sink_port == "string" ? e.sink_port : "", i = Zt(e?.transform), s = a?.enabled;
  return !e || !c || !l || !i || typeof s != "boolean" ? null : Se({
    title: typeof e.title == "string" ? e.title : "",
    trigger: c,
    sinkPort: l,
    sinkConfig: q(e.sink_config) ?? {},
    transform: i,
    outputSchema: e.output_schema,
    reconcile: en(e.reconcile),
    enabled: s
  });
}
const tn = "wc-component-picker", nn = "wc-schema-form", on = "This connector does not support this cleanup. Turning it off keeps the imported records.", ge = "Locked after install — reinstall the data sync to change it.";
function bn(t) {
  const a = t.managed, e = S(""), c = S(""), l = S({}), i = S(), s = S(!1), u = S(""), p = S(!0), g = S({ v: 2 }), w = S(!1), A = f(() => w.value && g.value.source ? {
    source: g.value.source,
    config: g.value.config || {},
    ...g.value.filter ? { filter: g.value.filter } : {}
  } : void 0), I = S(""), $ = S(void 0), L = S(""), b = S(null), E = S([]), T = S([]), d = f(() => {
    const o = g.value.source;
    return typeof o == "string" ? o : "";
  }), k = f(() => E.value.filter((o) => o.id === d.value)), C = f(() => k.value[0] || null), n = f(() => T.value.find((o) => o.id === c.value) || null);
  function x() {
    s.value = u.value !== "";
  }
  function _() {
    l.value = {}, i.value = void 0, s.value = !1;
  }
  function M(o) {
    const v = o ?? {};
    if (!v.spec || typeof v.spec != "object" || Array.isArray(v.spec)) return;
    const z = d.value;
    g.value = { ...v.spec }, w.value = v.valid === !0, I.value = typeof v.error == "string" ? v.error : "", v.output_schema !== void 0 && ($.value = v.output_schema), d.value !== z && x();
  }
  const F = S([]), J = S(void 0), Z = S(""), we = f(() => w.value && d.value ? JSON.stringify({ source: d.value, config: g.value.config ?? {}, limit: 1 }) : "");
  B(we, async (o, v, z) => {
    let K = !0;
    if (z(() => {
      K = !1;
    }), F.value = [], J.value = void 0, Z.value = "", !!o)
      try {
        const { data: j } = await oe.post(
          "/api/v1/automations/source-samples",
          JSON.parse(o)
        );
        if (!K) return;
        if (j.success !== !0 || !Array.isArray(j.samples)) throw new Error(se(j.error, "Could not read source samples."));
        F.value = j.samples, J.value = j.output_schema;
      } catch (j) {
        K && (Z.value = se(j, "Could not read source samples."));
      }
  });
  const Ce = f(() => JSON.stringify(F.value.map((o) => ({ payload: o })))), re = f(() => {
    for (const o of k.value) {
      const v = o.reconcile;
      if (v && typeof v.pull_keys == "string" && v.pull_keys) return v;
    }
    return null;
  }), le = f(() => !re.value || !n.value || !k.value.some((v) => v.surface === "collection") ? !1 : !!(n.value.operations || {}).delete), Ee = f(() => u.value !== "" && d.value === u.value && k.value.some((o) => o.surface === "collection") && !re.value), $e = f(() => T.value.map((o) => ({
    id: o.id,
    title: o.title || o.name || o.id,
    icon: o.icon || "tabler:database",
    group: o.group || "Destinations",
    subtitle: o.description
  }))), D = f(() => _e(n.value, "SyncForm")), Me = f(() => {
    if (D.value?.tag !== tn) return;
    const o = String(n.value?.class || "");
    if (o)
      return { type: "thread", thread_class: o, title: D.value?.title ?? "", component: n.value?.component, delete_endpoint: D.value?.deleteEndpoint || "" };
  }), Oe = f(() => D.value?.tag || nn), ee = f(() => he(n.value, "SyncForm")), Ae = f(() => D.value?.schema ?? ee.value), Le = f(() => !!D.value && Yt(ee.value)), Ie = f(() => he(n.value, "SyncForm", !0)), Te = f(() => {
    if (!n.value) return !1;
    const o = D.value;
    if (o && n.value.config_schema?.[o.key]?.required) {
      const v = l.value[o.key];
      return v != null && v !== "" && (!Array.isArray(v) || v.length > 0);
    }
    return !0;
  }), ce = f(() => {
    if (J.value != null) return Y(J.value);
    for (const o of k.value)
      if (o.output_schema != null) return Y(o.output_schema);
    return null;
  }), ue = f(() => Y(i.value ?? n.value?.input_schema) ?? (n.value ? { properties: { content: { type: "string" } }, required: ["content"] } : null)), He = f(() => {
    if (!d.value || !n.value) return null;
    const o = ue.value;
    if (!o || !o.properties) return { needed: !1, reason: "Destination accepts the item as-is — no transform needed." };
    const v = new Set(Object.keys(ce.value?.properties || {})), z = /* @__PURE__ */ new Set(), K = /* @__PURE__ */ new Map(), j = n.value?.config_schema || {};
    for (const [N, Ue] of Object.entries(j)) {
      const U = Ue || {};
      if (typeof U.supplies != "string") continue;
      K.set(U.supplies, typeof U.title == "string" && U.title ? U.title : N);
      const ne = l.value[N];
      ne != null && ne !== "" && z.add(U.supplies);
    }
    const te = (o.required || []).filter((N) => !v.has(N) && !z.has(N));
    if (te.length === 0) return { needed: !1, reason: "Fields line up — pass through works." };
    const fe = a ? [] : te.map((N) => K.get(N)).filter((N) => !!N), Ke = fe.length ? `, or fill ${fe.join(", ")} below` : "";
    return { needed: !0, reason: `Destination needs ${te.join(", ")}, not in the source — map it with an Expression or LLM${Ke}.` };
  }), de = f(() => !!d.value && !!n.value), Pe = f(() => JSON.stringify(ce.value ?? {})), je = f(() => JSON.stringify(ue.value ?? {})), Ne = f(() => n.value?.input_shape ?? ""), Re = f(() => {
    if (!de.value) return "";
    const o = C.value?.title || C.value?.name || "source", v = n.value?.title || n.value?.name || "destination";
    return `Map ${o} items into ${v} input.`;
  }), Be = f(() => b.value ? JSON.stringify(b.value) : "");
  function qe(o) {
    pe(o.detail?.transform);
  }
  function pe(o) {
    const v = o;
    v && typeof v.kind == "string" && (b.value = v);
  }
  function De(o) {
    if (!o || typeof o != "object") return;
    const v = o;
    i.value = v.input_schema, pe(v.transform);
  }
  const Ve = f(() => {
    if (!e.value.trim()) return "Name is required.";
    if (!w.value) return I.value || "Source is required.";
    if (!c.value) return "Destination is required.";
    if (!Te.value) return "Destination configuration is required.";
    const o = b.value;
    return o ? o.kind === "expr" && !o.expr.trim() ? "Expression is required." : o.kind === "llm" && !o.prompt.trim() ? "Prompt is required." : o.kind === "code" && !o.code.trim() ? "Code is required." : "" : "Transform selection is required.";
  });
  async function We() {
    try {
      const [o, v] = await Promise.all([
        oe.get("/api/v1/automations/sources"),
        oe.get("/api/v1/automations/sinks")
      ]);
      return E.value = o.data?.sources || [], T.value = v.data?.sinks || [], !a && T.value.length === 1 && (c.value = T.value[0].id), "";
    } catch (o) {
      return se(o, "failed to load catalog");
    }
  }
  function Fe(o) {
    e.value = o.title, L.value = o.trigger, g.value = o.trigger, $.value = o.output_schema, b.value = o.transform, c.value = o.sink_port, l.value = o.sink_config, s.value = o.reconcile != null, u.value = o.reconcile != null && typeof o.trigger.source == "string" ? o.trigger.source : "", p.value = o.enabled;
  }
  function ze() {
    return Se({
      // The trigger spec rides verbatim as input.trigger: the trigger service
      // validates and normalizes it server-side.
      title: e.value,
      trigger: g.value,
      sinkPort: c.value,
      sinkConfig: l.value,
      transform: b.value,
      outputSchema: $.value,
      reconcile: (a || le.value) && s.value ? !0 : void 0,
      enabled: p.value
    });
  }
  return {
    managed: a,
    sourceContext: A,
    title: e,
    sinkId: c,
    sinkConfig: l,
    reconcileEnabled: s,
    triggerSeed: L,
    transform: b,
    sources: E,
    sinks: T,
    selectedSource: C,
    selectedSink: n,
    supportsReconcile: le,
    reconciledSource: u,
    reconcileWithdrawn: Ee,
    sinkItems: $e,
    sinkPickerMeta: Me,
    sinkConfigTag: Oe,
    sinkConfigSchema: Ae,
    sinkOptionsSchema: ee,
    sinkHasOptions: Le,
    sinkEditorsSchema: Ie,
    transformDetected: He,
    canAssist: de,
    assistSourceSchema: Pe,
    assistSinkSchema: je,
    assistInputShape: Ne,
    assistHint: Re,
    assistValue: Be,
    validationError: Ve,
    assistSamples: Ce,
    sampleError: Z,
    onTriggerChange: M,
    onAssistConfirmed: qe,
    onSinkChange: _,
    onSinkBinding: De,
    loadCatalog: We,
    seed: Fe,
    currentInput: ze
  };
}
const sn = { class: "kx-field" }, an = { class: "kx-pipe" }, rn = { class: "kx-pipe-conn" }, ln = { class: "kx-pipe-conn" }, cn = {
  key: 0,
  class: "kx-runopts"
}, un = { class: "kx-field" }, dn = { class: "kx-reconcile-check" }, pn = ["disabled"], fn = { class: "kx-field-hint" }, xn = /* @__PURE__ */ W({
  __name: "SyncPipeline",
  props: {
    form: {},
    destinationLocked: { type: Boolean }
  },
  setup(t) {
    const a = t, e = a.form;
    return (c, l) => (m(), y(V, null, [
      h("label", sn, [
        l[4] || (l[4] = h("span", { class: "kx-field-lbl" }, [
          et("Name "),
          h("span", {
            class: "kx-req",
            "aria-hidden": "true"
          }, "*")
        ], -1)),
        ie(h("input", {
          "onUpdate:modelValue": l[0] || (l[0] = (i) => r(e).title.value = i),
          "data-test": "pl-title",
          class: "kx-input",
          type: "text",
          placeholder: "Source to destination"
        }, null, 512), [
          [be, r(e).title.value]
        ])
      ]),
      h("div", an, [
        H(ut, {
          icon: r(e).selectedSource.value?.icon || "tabler:plug",
          seed: r(e).triggerSeed.value,
          editing: r(e).managed,
          onChange: r(e).onTriggerChange
        }, null, 8, ["icon", "seed", "editing", "onChange"]),
        h("div", rn, [
          H(r(R), {
            icon: "tabler:arrow-down",
            "aria-hidden": "true"
          })
        ]),
        H(gt, {
          "can-assist": r(e).canAssist.value,
          detected: r(e).transformDetected.value,
          transform: r(e).transform.value,
          samples: r(e).assistSamples.value,
          "sample-error": r(e).sampleError.value,
          "source-schema": r(e).assistSourceSchema.value,
          "sink-schema": r(e).assistSinkSchema.value,
          "input-shape": r(e).assistInputShape.value,
          hint: r(e).assistHint.value,
          value: r(e).assistValue.value,
          onTransformConfirmed: r(e).onAssistConfirmed
        }, null, 8, ["can-assist", "detected", "transform", "samples", "sample-error", "source-schema", "sink-schema", "input-shape", "hint", "value", "onTransformConfirmed"]),
        h("div", ln, [
          H(r(R), {
            icon: "tabler:arrow-down",
            "aria-hidden": "true"
          })
        ]),
        H(Gt, {
          items: r(e).sinkItems.value,
          "sink-id": r(e).sinkId.value,
          editing: r(e).managed || !!a.destinationLocked,
          "selected-sink": r(e).selectedSink.value,
          "config-tag": r(e).sinkConfigTag.value,
          "config-schema": r(e).sinkConfigSchema.value,
          "picker-meta": r(e).sinkPickerMeta.value,
          config: r(e).sinkConfig.value,
          "source-context": r(e).sourceContext.value,
          "source-schema": r(e).assistSourceSchema.value,
          "has-options": r(e).sinkHasOptions.value,
          "options-schema": r(e).sinkOptionsSchema.value,
          "editors-schema": r(e).managed && !a.destinationLocked ? r(e).sinkEditorsSchema.value : null,
          "locked-hint": a.destinationLocked ? "Selected by the owning component." : r(ge),
          "onUpdate:sinkId": l[1] || (l[1] = (i) => {
            r(e).sinkId.value = i, r(e).onSinkChange();
          }),
          "onUpdate:config": l[2] || (l[2] = (i) => {
            r(e).sinkConfig.value = { ...r(e).sinkConfig.value, ...i };
          }),
          onBinding: r(e).onSinkBinding
        }, null, 8, ["items", "sink-id", "editing", "selected-sink", "config-tag", "config-schema", "picker-meta", "config", "source-context", "source-schema", "has-options", "options-schema", "editors-schema", "locked-hint", "onBinding"])
      ]),
      r(e).supportsReconcile.value || r(e).reconciledSource.value ? (m(), y("div", cn, [
        h("div", un, [
          h("label", dn, [
            ie(h("input", {
              "onUpdate:modelValue": l[3] || (l[3] = (i) => r(e).reconcileEnabled.value = i),
              class: "kx-check",
              type: "checkbox",
              disabled: r(e).managed && !r(e).reconcileWithdrawn.value
            }, null, 8, pn), [
              [tt, r(e).reconcileEnabled.value]
            ]),
            l[5] || (l[5] = h("span", null, "Reconcile deleted source items", -1))
          ]),
          h("span", fn, P(r(e).reconcileWithdrawn.value ? r(on) : r(e).managed ? r(ge) : "Periodically compares source keys with this sync’s owned destinations and removes items that disappeared from the source."), 1)
        ])
      ])) : O("", !0)
    ], 64));
  }
});
export {
  xn as _,
  kn as a,
  se as e,
  gn as n,
  yn as s,
  bn as u
};
//# sourceMappingURL=SyncPipeline.vue_vue_type_script_setup_true_lang-XKaBglsc.js.map
