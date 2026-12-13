import { defineComponent as F, ref as _, onMounted as Ke, watch as N, onBeforeUnmount as me, openBlock as y, createElementBlock as b, createElementVNode as p, nextTick as J, createVNode as I, unref as s, Fragment as V, normalizeClass as ve, toDisplayString as H, createCommentVNode as T, createBlock as he, resolveDynamicComponent as We, normalizeStyle as Ue, renderSlot as Ge, useId as Je, computed as k, withCtx as Ye, withDirectives as ne, vModelText as ge, renderList as ue, createTextVNode as Qe, vModelCheckbox as Xe } from "vue";
import { Icon as q } from "@iconify/vue";
import { loadByTagName as Ze, api as ee } from "@wippy-fe/proxy";
function te(t, l) {
  if (t && typeof t == "object") {
    const e = t, c = e.response?.data?.error;
    if (typeof c == "string") return c;
    if (c && typeof c == "object" && typeof c.message == "string")
      return c.message;
    if (typeof e.message == "string" && e.message) return e.message;
  }
  return l;
}
const et = { class: "kx-wcmount" }, tt = {
  key: 0,
  class: "kx-wcmount-fail",
  role: "alert"
}, oe = /* @__PURE__ */ F({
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
  setup(t, { emit: l }) {
    const e = t, c = l, r = _(null), i = _(!1);
    let o = null, f = 0;
    const d = /* @__PURE__ */ new Set();
    function S(a) {
      a.composedPath()[0] === o && (a.stopPropagation(), c("change", a.detail));
    }
    function A(a) {
      return a.composedPath()[0] !== o ? !1 : (a.stopPropagation(), !0);
    }
    function C(a) {
      A(a) && c("select", a.detail);
    }
    function O(a) {
      A(a) && c("created", a.detail);
    }
    function P(a) {
      A(a) && c("close", a.detail);
    }
    function M(a) {
      A(a) && c("error", a.detail);
    }
    function x(a) {
      if (typeof a == "string") return a;
      try {
        return JSON.stringify(a ?? {});
      } catch {
        return null;
      }
    }
    function u() {
      if (!o) return;
      const a = x(e.config);
      if (a !== null && o.setAttribute("config", a), e.schema !== void 0 && e.schema !== null) {
        const w = x(e.schema);
        w !== null && o.setAttribute("schema", w);
      }
      if (e.meta !== void 0 && e.meta !== null) {
        const w = x(e.meta);
        w !== null && o.setAttribute("meta", w);
      }
      e.provider && o.setAttribute("provider", e.provider), e.label && o.setAttribute("label", e.label);
      const $ = e.attrs || {};
      for (const w of [...d])
        (!(w in $) || $[w] == null) && (o.removeAttribute(w), d.delete(w));
      for (const [w, L] of Object.entries($)) {
        if (L == null) continue;
        const j = typeof L == "object" ? x(L) : String(L);
        j !== null && (o.setAttribute(w, j), d.add(w));
      }
    }
    function g(a = o) {
      a && (a.removeEventListener("config-changed", S), a.removeEventListener("change", S), a.removeEventListener("select", C), a.removeEventListener("created", O), a.removeEventListener("close", P), a.removeEventListener("error", M), a === o && (o = null), d.clear());
    }
    async function E(a) {
      if (!customElements.get(a))
        try {
          await Ze(a, { timeoutMs: 8e3 });
        } catch {
        }
    }
    async function v() {
      const a = ++f, $ = r.value, w = e.tag;
      if (i.value = !1, !!$ && (g(), $.innerHTML = "", !!w))
        try {
          if (await E(w), a !== f || r.value !== $ || e.tag !== w) return;
          const L = document.createElement(w);
          L.classList.add("kx-wcmount-surface"), o = L, u(), L.addEventListener("config-changed", S), L.addEventListener("change", S), L.addEventListener("select", C), L.addEventListener("created", O), L.addEventListener("close", P), L.addEventListener("error", M), L.style.display = "block", $.appendChild(L), i.value = !customElements.get(w);
        } catch {
          a === f && (i.value = !0);
        }
    }
    async function h() {
      i.value = !1, await J(), await v();
    }
    return Ke(v), N(() => e.tag, v), N(() => [e.config, e.schema, e.meta, e.provider, e.label, e.attrs], u, { deep: !0 }), me(() => {
      f += 1, g();
    }), (a, $) => (y(), b("div", et, [
      i.value ? (y(), b("div", tt, [
        $[0] || ($[0] = p("span", null, "This setup panel couldn’t load.", -1)),
        p("button", {
          type: "button",
          onClick: h
        }, "Try again")
      ])) : (y(), b("div", {
        key: 1,
        ref_key: "host",
        ref: r
      }, null, 512))
    ]));
  }
}), nt = { class: "kx-stage" }, ot = { class: "kx-stage-head" }, st = { class: "kx-stage-ico" }, it = {
  class: "kx-stage-cfg",
  "data-test": "pl-trigger"
}, at = "kickside-trigger-config", rt = /* @__PURE__ */ F({
  __name: "SyncCreateSource",
  props: {
    icon: {},
    seed: {},
    editing: { type: Boolean }
  },
  emits: ["change"],
  setup(t, { emit: l }) {
    const e = t, c = l;
    function r(i) {
      c("change", i);
    }
    return (i, o) => (y(), b("div", nt, [
      p("div", ot, [
        p("span", st, [
          I(s(q), {
            icon: e.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ]),
        o[0] || (o[0] = p("span", { class: "kx-stage-lbl" }, "Source", -1))
      ]),
      p("div", it, [
        I(oe, {
          tag: at,
          attrs: { allowed: "source", reconfigure: e.editing ? "true" : null, value: e.seed },
          onChange: r
        }, null, 8, ["attrs"])
      ])
    ]));
  }
}), lt = { class: "kx-stage kx-stage-mid" }, ct = { class: "kx-stage-head" }, ut = { class: "kx-stage-ico" }, dt = {
  key: 0,
  class: "kx-stage-desc",
  "data-test": "pl-transform-hint"
}, pt = {
  key: 1,
  class: "kx-stage-desc",
  role: "alert"
}, ft = "kickside-transform-assist", mt = /* @__PURE__ */ F({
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
  setup(t, { emit: l }) {
    const e = t, c = l;
    function r(i) {
      c("transform-confirmed", i);
    }
    return (i, o) => (y(), b("div", lt, [
      p("div", ct, [
        p("span", ut, [
          I(s(q), {
            icon: "tabler:transform",
            "aria-hidden": "true"
          })
        ]),
        o[0] || (o[0] = p("span", { class: "kx-stage-lbl" }, "Transform", -1))
      ]),
      e.canAssist ? (y(), b(V, { key: 1 }, [
        e.detected && (!e.transform || e.transform.kind === "none") ? (y(), b("div", {
          key: 0,
          class: ve(["kx-detect", e.detected.needed && "kx-detect-warn"])
        }, [
          I(s(q), {
            icon: e.detected.needed ? "tabler:alert-triangle" : "tabler:circle-check",
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          p("span", null, H(e.detected.reason), 1)
        ], 2)) : T("", !0),
        e.sampleError ? (y(), b("p", pt, H(e.sampleError), 1)) : T("", !0),
        (y(), he(We(ft), {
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
      ], 64)) : (y(), b("p", dt, "Pick a source and destination to define the transform."))
    ]));
  }
}), vt = 2e3;
function de(t) {
  const l = t.margin ?? 8, e = t.gap ?? 4, c = Math.max(0, t.viewportWidth), r = Math.max(0, t.viewportHeight), i = Math.max(0, c - l * 2), o = Math.min(Math.max(0, t.requestedWidth), i), f = t.align === "right" ? t.anchor.right - o : t.anchor.left, d = Math.max(l, Math.min(f, c - l - o)), S = Math.max(0, r - t.anchor.bottom - e - l), A = Math.max(0, t.anchor.top - e - l), C = S < t.requestedMaxHeight && A > S ? "above" : "below", O = C === "above" ? A : S, P = Math.round(Math.min(Math.max(0, t.requestedMaxHeight), O)), M = Math.min(Math.max(0, t.panelHeight ?? P), P), x = C === "above" ? t.anchor.top - e - M : t.anchor.bottom + e, u = t.containingBlockOrigin ?? { left: 0, top: 0 };
  return {
    left: Math.round(d - u.left),
    width: Math.round(o),
    maxHeight: P,
    side: C,
    top: Math.round(x - u.top)
  };
}
const ht = /* @__PURE__ */ F({
  __name: "AnchoredPanel",
  props: {
    open: { type: Boolean },
    anchor: {},
    align: { default: "left" },
    width: { default: "anchor" },
    minWidth: { default: 0 },
    maxHeight: { default: 340 },
    gap: { default: 4 },
    zIndex: { default: vt }
  },
  emits: ["update:open"],
  setup(t, { emit: l }) {
    const e = t, c = l, r = _(null), i = _({ position: "fixed", visibility: "hidden" });
    function o() {
      const x = e.anchor, u = r.value;
      if (!x || !u) return;
      const g = x.getBoundingClientRect(), E = e.width === "anchor" ? Math.max(e.minWidth, g.width) : Math.max(e.minWidth, e.width), v = {
        anchor: g,
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
        requestedWidth: E,
        requestedMaxHeight: e.maxHeight,
        align: e.align,
        gap: e.gap
      }, h = de(v);
      Object.assign(u.style, {
        position: "fixed",
        left: "0px",
        top: "0px",
        right: "auto",
        bottom: "auto",
        width: `${h.width}px`,
        maxHeight: `${h.maxHeight}px`,
        visibility: "hidden"
      });
      const a = u.getBoundingClientRect(), $ = de({
        ...v,
        containingBlockOrigin: { left: a.left, top: a.top },
        panelHeight: a.height
      }), w = {
        position: "fixed",
        left: `${$.left}px`,
        top: `${$.top}px`,
        width: `${$.width}px`,
        maxHeight: `${$.maxHeight}px`,
        "--anchored-panel-available-height": `${$.maxHeight}px`,
        margin: "0",
        zIndex: String(e.zIndex),
        visibility: "visible"
      };
      i.value = w;
    }
    let f = null, d = !1;
    function S() {
      d || !e.open || (d = !0, requestAnimationFrame(() => {
        d = !1, e.open && o();
      }));
    }
    function A() {
      typeof ResizeObserver > "u" || (f = new ResizeObserver(S), r.value && f.observe(r.value), e.anchor && f.observe(e.anchor));
    }
    function C() {
      f?.disconnect(), f = null, d = !1;
    }
    N(() => e.open, async (x) => {
      C(), x && (i.value = { position: "fixed", visibility: "hidden" }, await J(), o(), A());
    }, { immediate: !0 });
    function O(x) {
      if (!e.open) return;
      const u = x.composedPath();
      r.value && u.includes(r.value) || e.anchor && u.includes(e.anchor) || c("update:open", !1);
    }
    function P(x) {
      !e.open || x.key !== "Escape" || (x.preventDefault(), x.stopImmediatePropagation(), c("update:open", !1));
    }
    function M() {
      e.open && o();
    }
    return document.addEventListener("click", O), document.addEventListener("keydown", P, !0), window.addEventListener("resize", M), window.addEventListener("scroll", M, !0), me(() => {
      C(), document.removeEventListener("click", O), document.removeEventListener("keydown", P, !0), window.removeEventListener("resize", M), window.removeEventListener("scroll", M, !0);
    }), (x, u) => t.open ? (y(), b("div", {
      key: 0,
      ref_key: "panel",
      ref: r,
      class: "anchored-panel",
      style: Ue(i.value)
    }, [
      Ge(x.$slots, "default")
    ], 4)) : T("", !0);
  }
}), gt = ["aria-expanded", "aria-controls", "aria-label", "disabled"], kt = { class: "p-select-label" }, yt = {
  key: 0,
  class: "kx-ps-val"
}, bt = { class: "kx-ps-val-label" }, xt = {
  key: 1,
  class: "kx-ps-ph"
}, _t = { class: "p-select-dropdown" }, St = { class: "p-select-overlay kx-ps-panel" }, wt = { class: "p-select-header" }, Ct = ["aria-label", "aria-controls", "aria-activedescendant"], Et = ["id", "aria-label"], $t = {
  class: "p-select-option-group",
  role: "presentation"
}, Mt = ["id", "aria-selected", "onClick", "onMousemove"], Lt = { class: "kx-ps-opt-body" }, Ot = { class: "kx-ps-opt-title" }, At = {
  key: 0,
  class: "kx-ps-opt-sub"
}, It = {
  key: 0,
  class: "p-select-empty-message",
  role: "status"
}, Pt = {
  key: 1,
  class: "p-select-empty-message",
  role: "presentation"
}, Tt = {
  key: 0,
  class: "p-select-empty-message",
  role: "alert"
}, Ht = ["disabled"], Bt = /* @__PURE__ */ F({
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
  setup(t, { emit: l }) {
    const e = t, c = l, r = _(null), i = _(null), o = _(!1), f = _(""), d = _(0), S = Je(), A = k(() => {
      const u = f.value.trim().toLowerCase(), g = /* @__PURE__ */ new Map();
      for (const v of e.items) {
        if (!e.remote && u && ![v.title, v.subtitle, v.id, v.group].some(($) => $?.toLowerCase().includes(u))) continue;
        const h = v.group || "Other", a = g.get(h);
        a ? a.push(v) : g.set(h, [v]);
      }
      let E = 0;
      return [...g.entries()].sort((v, h) => v[0].localeCompare(h[0])).map(([v, h]) => ({ group: v, items: h.map((a) => ({ item: a, index: E++ })) }));
    }), C = k(() => A.value.flatMap((u) => u.items)), O = k(() => e.items.find((u) => u.id === e.modelValue)), P = k(() => C.value[d.value] ? `${S}-${d.value}` : void 0);
    N(f, () => {
      d.value = 0;
    }), N([o, f], ([u, g]) => {
      u && e.remote && c("search", g);
    }), N(() => e.disabled, (u) => {
      u && (o.value = !1);
    }), N(o, async (u) => {
      if (!u) {
        r.value?.focus();
        return;
      }
      f.value = "", d.value = Math.max(0, C.value.findIndex(({ item: g }) => g.id === e.modelValue)), await J(), i.value?.focus();
    });
    function M(u) {
      e.disabled || e.loading || (c("update:modelValue", u.id), o.value = !1);
    }
    async function x(u) {
      if (u.key === "Escape" && o.value) {
        u.preventDefault(), u.stopPropagation(), o.value = !1;
        return;
      }
      if (!["ArrowDown", "ArrowUp", "Home", "End", "Enter"].includes(u.key)) return;
      if (u.preventDefault(), !o.value) {
        o.value = !0;
        return;
      }
      if (u.key === "Enter") {
        const v = C.value[d.value];
        v && M(v.item);
        return;
      }
      const g = C.value.length - 1;
      d.value = u.key === "Home" ? 0 : u.key === "End" ? g : Math.max(0, Math.min(g, d.value + (u.key === "ArrowDown" ? 1 : -1))), await J(), r.value?.getRootNode()?.querySelector(`[id="${P.value}"]`)?.scrollIntoView({ block: "nearest" });
    }
    return (u, g) => (y(), b(V, null, [
      p("button", {
        ref_key: "anchor",
        ref: r,
        type: "button",
        class: "kx-ps p-select",
        role: "combobox",
        "aria-haspopup": "listbox",
        "aria-expanded": o.value,
        "aria-controls": s(S),
        "aria-label": t.ariaLabel,
        disabled: t.disabled,
        onClick: g[0] || (g[0] = (E) => o.value = !o.value),
        onKeydown: x
      }, [
        p("span", kt, [
          O.value ? (y(), b("span", yt, [
            I(s(q), {
              icon: O.value.icon || "tabler:point",
              class: "kx-ps-val-ico",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            p("span", bt, H(O.value.title), 1)
          ])) : (y(), b("span", xt, H(t.placeholder || "Select…"), 1))
        ]),
        p("span", _t, [
          I(s(q), {
            icon: "tabler:chevron-down",
            "aria-hidden": "true"
          })
        ])
      ], 40, gt),
      I(ht, {
        open: o.value,
        "onUpdate:open": g[3] || (g[3] = (E) => o.value = E),
        anchor: r.value
      }, {
        default: Ye(() => [
          p("div", St, [
            p("div", wt, [
              ne(p("input", {
                ref_key: "search",
                ref: i,
                "onUpdate:modelValue": g[1] || (g[1] = (E) => f.value = E),
                type: "search",
                class: "p-inputtext p-select-filter",
                "aria-label": `Search ${t.ariaLabel || t.placeholder || "options"}`,
                "aria-controls": s(S),
                "aria-activedescendant": P.value,
                onKeydown: x
              }, null, 40, Ct), [
                [ge, f.value]
              ])
            ]),
            p("ul", {
              id: s(S),
              class: "p-select-list kx-ps-options",
              role: "listbox",
              "aria-label": t.ariaLabel || t.placeholder || "Options"
            }, [
              (y(!0), b(V, null, ue(A.value, (E) => (y(), b(V, {
                key: E.group
              }, [
                p("li", $t, H(E.group), 1),
                (y(!0), b(V, null, ue(E.items, ({ item: v, index: h }) => (y(), b("li", {
                  id: `${s(S)}-${h}`,
                  key: v.id,
                  class: ve(["p-select-option kx-ps-option", { "p-select-option-selected": v.id === t.modelValue, "p-focus": h === d.value }]),
                  role: "option",
                  "aria-selected": v.id === t.modelValue,
                  onClick: (a) => M(v),
                  onMousemove: (a) => d.value = h
                }, [
                  I(s(q), {
                    icon: v.icon || "tabler:point",
                    class: "kx-ps-opt-ico",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"]),
                  p("span", Lt, [
                    p("span", Ot, H(v.title), 1),
                    v.subtitle ? (y(), b("span", At, H(v.subtitle), 1)) : T("", !0)
                  ])
                ], 42, Mt))), 128))
              ], 64))), 128)),
              t.loading ? (y(), b("li", It, "Loading…")) : !C.value.length && !t.error ? (y(), b("li", Pt, "No matches")) : T("", !0)
            ], 8, Et),
            t.error ? (y(), b("div", Tt, H(t.error), 1)) : T("", !0),
            t.more ? (y(), b("button", {
              key: 1,
              type: "button",
              class: "p-button p-button-secondary",
              "data-testid": "picker-more",
              disabled: t.loading || t.disabled,
              onClick: g[2] || (g[2] = (E) => c("more"))
            }, "Load more", 8, Ht)) : T("", !0)
          ])
        ]),
        _: 1
      }, 8, ["open", "anchor"])
    ], 64));
  }
}), Rt = { class: "kx-stage" }, qt = { class: "kx-stage-head" }, Nt = { class: "kx-stage-ico" }, jt = {
  key: 0,
  class: "kx-stage-desc"
}, Dt = {
  key: 0,
  class: "kx-stage-desc"
}, Vt = {
  key: 1,
  class: "kx-stage-cfg"
}, Ft = {
  key: 1,
  class: "kx-stage-opts"
}, zt = /* @__PURE__ */ F({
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
  setup(t, { emit: l }) {
    const e = t, c = l, r = k(() => e.editing ? e.editorsSchema : e.hasOptions ? e.optionsSchema : null);
    function i(o) {
      o && typeof o == "object" && c("update:config", o);
    }
    return (o, f) => (y(), b("div", Rt, [
      p("div", qt, [
        p("span", Nt, [
          I(s(q), {
            icon: e.selectedSink?.icon || "tabler:database",
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ]),
        f[2] || (f[2] = p("span", { class: "kx-stage-lbl" }, "Destination", -1))
      ]),
      I(Bt, {
        items: e.items,
        "model-value": e.sinkId,
        disabled: e.editing,
        placeholder: "Pick a destination…",
        "onUpdate:modelValue": f[0] || (f[0] = (d) => c("update:sinkId", d))
      }, null, 8, ["items", "model-value", "disabled"]),
      e.editing ? (y(), b("p", jt, H(e.lockedHint), 1)) : T("", !0),
      e.selectedSink ? (y(), b(V, { key: 1 }, [
        !e.editing && e.selectedSink.description ? (y(), b("p", Dt, H(e.selectedSink.description), 1)) : T("", !0),
        !e.editing || r.value ? (y(), b("div", Vt, [
          e.editing ? T("", !0) : (y(), he(oe, {
            key: 0,
            tag: e.configTag,
            schema: e.configSchema,
            config: e.config,
            meta: e.pickerMeta,
            provider: e.selectedSink.provider,
            attrs: { "source-context": e.sourceContext, "source-schema": e.sourceSchema, "return-route": "/automations" },
            onChange: i,
            onSelect: f[1] || (f[1] = (d) => c("binding", d))
          }, null, 8, ["tag", "schema", "config", "meta", "provider", "attrs"])),
          r.value ? (y(), b("div", Ft, [
            f[3] || (f[3] = p("span", { class: "kx-opts-lbl" }, "Options", -1)),
            I(oe, {
              tag: "wc-schema-form",
              schema: r.value,
              config: e.config,
              provider: e.selectedSink.provider,
              onChange: i
            }, null, 8, ["schema", "config", "provider"])
          ])) : T("", !0)
        ])) : T("", !0)
      ], 64)) : T("", !0)
    ]));
  }
});
function Kt(t) {
  return !!(t && t.role !== "editor" && typeof t.picker == "string" && t.picker && t.picker !== "wc-schema-form");
}
function ke(t) {
  return t?.config_schema;
}
function ye(t, l = "ports") {
  const e = ke(t);
  if (!e) return null;
  const c = [];
  for (const [C, O] of Object.entries(e))
    Kt(O) && c.push([C, O]);
  if (c.length === 0) return null;
  c.length > 1 && console.error(`${l}: port schema declares multiple picker fields`, c.map(([C]) => C));
  const [r, i] = c[0], o = typeof i.class == "string" ? i.class : "", f = typeof i.title == "string" ? i.title : "", d = typeof i.label == "string" ? i.label : void 0, S = typeof i.detail == "string" ? i.detail : "", A = typeof i.delete_endpoint == "string" ? i.delete_endpoint : "";
  return {
    key: r,
    tag: i.picker ?? "",
    threadClass: o,
    required: i.required !== !1,
    title: f,
    label: d,
    schema: { properties: { [r]: i } },
    detail: S,
    deleteEndpoint: A
  };
}
function pe(t, l = "ports", e = !1) {
  const c = ke(t);
  if (!c) return null;
  const r = e ? void 0 : ye(t, l)?.key, i = {};
  for (const [o, f] of Object.entries(c))
    o !== r && (!e || f?.role === "editor") && (i[o] = f);
  return Object.keys(i).length ? { type: "object", properties: i } : null;
}
function G(t) {
  if (!t) return null;
  if (typeof t == "string")
    try {
      return JSON.parse(t);
    } catch {
      return null;
    }
  return t;
}
function Wt(t) {
  const l = G(t);
  return !!(l && l.properties && Object.keys(l.properties).length);
}
const Ut = "_portable_input";
function U(t) {
  return t && typeof t == "object" && !Array.isArray(t) ? t : null;
}
function Gt(t) {
  const l = U(t);
  return l && typeof l.kind == "string" ? l : null;
}
function Jt(t) {
  return t === !0 ? !0 : void 0;
}
function be(t) {
  if (!t.transform) throw new Error("transform selection is required");
  const l = {
    title: t.title.trim(),
    trigger: t.trigger,
    sink_port: t.sinkPort,
    sink_config: t.sinkConfig,
    transform: t.transform,
    enabled: t.enabled
  };
  return t.reconcile && (l.reconcile = t.reconcile), t.outputSchema !== void 0 && (l.output_schema = t.outputSchema), l;
}
function dn(t) {
  const l = U(t), e = U(l?.[Ut]), c = U(e?.trigger), r = typeof e?.sink_port == "string" ? e.sink_port : "", i = Gt(e?.transform), o = l?.enabled;
  return !e || !c || !r || !i || typeof o != "boolean" ? null : be({
    title: typeof e.title == "string" ? e.title : "",
    trigger: c,
    sinkPort: r,
    sinkConfig: U(e.sink_config) ?? {},
    transform: i,
    outputSchema: e.output_schema,
    reconcile: Jt(e.reconcile),
    enabled: o
  });
}
const Yt = "wc-component-picker", Qt = "wc-schema-form", fe = "Locked after install — reinstall the data sync to change it.";
function pn(t) {
  const l = t.managed, e = _(""), c = _(""), r = _({}), i = _(), o = _(!1), f = _(!0), d = _({ v: 2 }), S = _(!1), A = k(() => S.value && d.value.source ? {
    source: d.value.source,
    config: d.value.config || {},
    ...d.value.filter ? { filter: d.value.filter } : {}
  } : void 0), C = _(""), O = _(void 0), P = _(""), M = _(null), x = _([]), u = _([]), g = k(() => {
    const n = d.value.source;
    return typeof n == "string" ? n : "";
  }), E = k(() => x.value.filter((n) => n.id === g.value)), v = k(() => E.value[0] || null), h = k(() => u.value.find((n) => n.id === c.value) || null);
  function a() {
    l || (o.value = !1);
  }
  function $() {
    r.value = {}, i.value = void 0, o.value = !1;
  }
  function w(n) {
    const m = n ?? {};
    if (!m.spec || typeof m.spec != "object" || Array.isArray(m.spec)) return;
    const z = g.value;
    d.value = { ...m.spec }, S.value = m.valid === !0, C.value = typeof m.error == "string" ? m.error : "", m.output_schema !== void 0 && (O.value = m.output_schema), g.value !== z && a();
  }
  const L = _([]), j = _(void 0), Y = _(""), xe = k(() => S.value && g.value ? JSON.stringify({ source: g.value, config: d.value.config ?? {}, limit: 1 }) : "");
  N(xe, async (n, m, z) => {
    let K = !0;
    if (z(() => {
      K = !1;
    }), L.value = [], j.value = void 0, Y.value = "", !!n)
      try {
        const { data: B } = await ee.post(
          "/api/v1/automations/source-samples",
          JSON.parse(n)
        );
        if (!K) return;
        if (B.success !== !0 || !Array.isArray(B.samples)) throw new Error(te(B.error, "Could not read source samples."));
        L.value = B.samples, j.value = B.output_schema;
      } catch (B) {
        K && (Y.value = te(B, "Could not read source samples."));
      }
  });
  const _e = k(() => JSON.stringify(L.value.map((n) => ({ payload: n })))), Se = k(() => {
    for (const n of E.value) {
      const m = n.reconcile;
      if (m && typeof m.pull_keys == "string" && m.pull_keys) return m;
    }
    return null;
  }), se = k(() => !Se.value || !h.value || !E.value.some((m) => m.surface === "collection") ? !1 : !!(h.value.operations || {}).delete), we = k(() => u.value.map((n) => ({
    id: n.id,
    title: n.title || n.name || n.id,
    icon: n.icon || "tabler:database",
    group: n.group || "Destinations",
    subtitle: n.description
  }))), D = k(() => ye(h.value, "SyncForm")), Ce = k(() => {
    if (D.value?.tag !== Yt) return;
    const n = String(h.value?.class || "");
    if (n)
      return { type: "thread", thread_class: n, title: D.value?.title ?? "", component: h.value?.component, delete_endpoint: D.value?.deleteEndpoint || "" };
  }), Ee = k(() => D.value?.tag || Qt), Q = k(() => pe(h.value, "SyncForm")), $e = k(() => D.value?.schema ?? Q.value), Me = k(() => !!D.value && Wt(Q.value)), Le = k(() => pe(h.value, "SyncForm", !0)), Oe = k(() => {
    if (!h.value) return !1;
    const n = D.value;
    if (n && h.value.config_schema?.[n.key]?.required) {
      const m = r.value[n.key];
      return m != null && m !== "" && (!Array.isArray(m) || m.length > 0);
    }
    return !0;
  }), ie = k(() => {
    if (j.value != null) return G(j.value);
    for (const n of E.value)
      if (n.output_schema != null) return G(n.output_schema);
    return null;
  }), ae = k(() => G(i.value ?? h.value?.input_schema) ?? (h.value ? { properties: { content: { type: "string" } }, required: ["content"] } : null)), Ae = k(() => {
    if (!g.value || !h.value) return null;
    const n = ae.value;
    if (!n || !n.properties) return { needed: !1, reason: "Destination accepts the item as-is — no transform needed." };
    const m = new Set(Object.keys(ie.value?.properties || {})), z = /* @__PURE__ */ new Set(), K = /* @__PURE__ */ new Map(), B = h.value?.config_schema || {};
    for (const [R, ze] of Object.entries(B)) {
      const W = ze || {};
      if (typeof W.supplies != "string") continue;
      K.set(W.supplies, typeof W.title == "string" && W.title ? W.title : R);
      const Z = r.value[R];
      Z != null && Z !== "" && z.add(W.supplies);
    }
    const X = (n.required || []).filter((R) => !m.has(R) && !z.has(R));
    if (X.length === 0) return { needed: !1, reason: "Fields line up — pass through works." };
    const ce = l ? [] : X.map((R) => K.get(R)).filter((R) => !!R), Fe = ce.length ? `, or fill ${ce.join(", ")} below` : "";
    return { needed: !0, reason: `Destination needs ${X.join(", ")}, not in the source — map it with an Expression or LLM${Fe}.` };
  }), re = k(() => !!g.value && !!h.value), Ie = k(() => JSON.stringify(ie.value ?? {})), Pe = k(() => JSON.stringify(ae.value ?? {})), Te = k(() => h.value?.input_shape ?? ""), He = k(() => {
    if (!re.value) return "";
    const n = v.value?.title || v.value?.name || "source", m = h.value?.title || h.value?.name || "destination";
    return `Map ${n} items into ${m} input.`;
  }), Be = k(() => M.value ? JSON.stringify(M.value) : "");
  function Re(n) {
    le(n.detail?.transform);
  }
  function le(n) {
    const m = n;
    m && typeof m.kind == "string" && (M.value = m);
  }
  function qe(n) {
    if (!n || typeof n != "object") return;
    const m = n;
    i.value = m.input_schema, le(m.transform);
  }
  const Ne = k(() => {
    if (!e.value.trim()) return "Name is required.";
    if (!S.value) return C.value || "Source is required.";
    if (!c.value) return "Destination is required.";
    if (!Oe.value) return "Destination configuration is required.";
    const n = M.value;
    return n ? n.kind === "expr" && !n.expr.trim() ? "Expression is required." : n.kind === "llm" && !n.prompt.trim() ? "Prompt is required." : n.kind === "code" && !n.code.trim() ? "Code is required." : "" : "Transform selection is required.";
  });
  async function je() {
    try {
      const [n, m] = await Promise.all([
        ee.get("/api/v1/automations/sources"),
        ee.get("/api/v1/automations/sinks")
      ]);
      return x.value = n.data?.sources || [], u.value = m.data?.sinks || [], !l && u.value.length === 1 && (c.value = u.value[0].id), "";
    } catch (n) {
      return te(n, "failed to load catalog");
    }
  }
  function De(n) {
    e.value = n.title, P.value = n.trigger, d.value = n.trigger, O.value = n.output_schema, M.value = n.transform, c.value = n.sink_port, r.value = n.sink_config, o.value = n.reconcile != null, f.value = n.enabled;
  }
  function Ve() {
    return be({
      // The trigger spec rides verbatim as input.trigger: the trigger service
      // validates and normalizes it server-side.
      title: e.value,
      trigger: d.value,
      sinkPort: c.value,
      sinkConfig: r.value,
      transform: M.value,
      outputSchema: O.value,
      reconcile: (l || se.value) && o.value ? !0 : void 0,
      enabled: f.value
    });
  }
  return {
    managed: l,
    sourceContext: A,
    title: e,
    sinkId: c,
    sinkConfig: r,
    reconcileEnabled: o,
    triggerSeed: P,
    transform: M,
    sources: x,
    sinks: u,
    selectedSource: v,
    selectedSink: h,
    supportsReconcile: se,
    sinkItems: we,
    sinkPickerMeta: Ce,
    sinkConfigTag: Ee,
    sinkConfigSchema: $e,
    sinkOptionsSchema: Q,
    sinkHasOptions: Me,
    sinkEditorsSchema: Le,
    transformDetected: Ae,
    canAssist: re,
    assistSourceSchema: Ie,
    assistSinkSchema: Pe,
    assistInputShape: Te,
    assistHint: He,
    assistValue: Be,
    validationError: Ne,
    assistSamples: _e,
    sampleError: Y,
    onTriggerChange: w,
    onAssistConfirmed: Re,
    onSinkChange: $,
    onSinkBinding: qe,
    loadCatalog: je,
    seed: De,
    currentInput: Ve
  };
}
const Xt = { class: "kx-field" }, Zt = { class: "kx-pipe" }, en = { class: "kx-pipe-conn" }, tn = { class: "kx-pipe-conn" }, nn = {
  key: 0,
  class: "kx-runopts"
}, on = { class: "kx-field" }, sn = { class: "kx-reconcile-check" }, an = ["disabled"], rn = { class: "kx-field-hint" }, fn = /* @__PURE__ */ F({
  __name: "SyncPipeline",
  props: {
    form: {},
    destinationLocked: { type: Boolean },
    generationPolicy: {}
  },
  setup(t) {
    const l = t, e = l.form;
    return (c, r) => (y(), b(V, null, [
      p("label", Xt, [
        r[4] || (r[4] = p("span", { class: "kx-field-lbl" }, [
          Qe("Name "),
          p("span", {
            class: "kx-req",
            "aria-hidden": "true"
          }, "*")
        ], -1)),
        ne(p("input", {
          "onUpdate:modelValue": r[0] || (r[0] = (i) => s(e).title.value = i),
          "data-test": "pl-title",
          class: "kx-input",
          type: "text",
          placeholder: "Fireflies to Knowledge Base"
        }, null, 512), [
          [ge, s(e).title.value]
        ])
      ]),
      p("div", Zt, [
        I(rt, {
          icon: s(e).selectedSource.value?.icon || "tabler:plug",
          seed: s(e).triggerSeed.value,
          editing: s(e).managed,
          onChange: s(e).onTriggerChange
        }, null, 8, ["icon", "seed", "editing", "onChange"]),
        p("div", en, [
          I(s(q), {
            icon: "tabler:arrow-down",
            "aria-hidden": "true"
          })
        ]),
        I(mt, {
          "can-assist": s(e).canAssist.value,
          detected: s(e).transformDetected.value,
          transform: s(e).transform.value,
          samples: s(e).assistSamples.value,
          "sample-error": s(e).sampleError.value,
          "source-schema": s(e).assistSourceSchema.value,
          "sink-schema": s(e).assistSinkSchema.value,
          "input-shape": s(e).assistInputShape.value,
          hint: s(e).assistHint.value,
          value: s(e).assistValue.value,
          "generation-policy": l.generationPolicy,
          onTransformConfirmed: s(e).onAssistConfirmed
        }, null, 8, ["can-assist", "detected", "transform", "samples", "sample-error", "source-schema", "sink-schema", "input-shape", "hint", "value", "generation-policy", "onTransformConfirmed"]),
        p("div", tn, [
          I(s(q), {
            icon: "tabler:arrow-down",
            "aria-hidden": "true"
          })
        ]),
        I(zt, {
          items: s(e).sinkItems.value,
          "sink-id": s(e).sinkId.value,
          editing: s(e).managed || !!l.destinationLocked,
          "selected-sink": s(e).selectedSink.value,
          "config-tag": s(e).sinkConfigTag.value,
          "config-schema": s(e).sinkConfigSchema.value,
          "picker-meta": s(e).sinkPickerMeta.value,
          config: s(e).sinkConfig.value,
          "source-context": s(e).sourceContext.value,
          "source-schema": s(e).assistSourceSchema.value,
          "has-options": s(e).sinkHasOptions.value,
          "options-schema": s(e).sinkOptionsSchema.value,
          "editors-schema": s(e).managed && !l.destinationLocked ? s(e).sinkEditorsSchema.value : null,
          "locked-hint": l.destinationLocked ? "Selected by the owning component." : s(fe),
          "onUpdate:sinkId": r[1] || (r[1] = (i) => {
            s(e).sinkId.value = i, s(e).onSinkChange();
          }),
          "onUpdate:config": r[2] || (r[2] = (i) => {
            s(e).sinkConfig.value = { ...s(e).sinkConfig.value, ...i };
          }),
          onBinding: s(e).onSinkBinding
        }, null, 8, ["items", "sink-id", "editing", "selected-sink", "config-tag", "config-schema", "picker-meta", "config", "source-context", "source-schema", "has-options", "options-schema", "editors-schema", "locked-hint", "onBinding"])
      ]),
      s(e).supportsReconcile.value || s(e).managed && s(e).reconcileEnabled.value ? (y(), b("div", nn, [
        p("div", on, [
          p("label", sn, [
            ne(p("input", {
              "onUpdate:modelValue": r[3] || (r[3] = (i) => s(e).reconcileEnabled.value = i),
              class: "kx-check",
              type: "checkbox",
              disabled: s(e).managed
            }, null, 8, an), [
              [Xe, s(e).reconcileEnabled.value]
            ]),
            r[5] || (r[5] = p("span", null, "Reconcile deleted source items", -1))
          ]),
          p("span", rn, H(s(e).managed ? s(fe) : "Periodically compares source keys with this sync’s owned destinations and removes items that disappeared from the source."), 1)
        ])
      ])) : T("", !0)
    ], 64));
  }
});
export {
  fn as _,
  te as e,
  dn as s,
  pn as u
};
//# sourceMappingURL=SyncPipeline.vue_vue_type_script_setup_true_lang-CHC0E7qY.js.map
