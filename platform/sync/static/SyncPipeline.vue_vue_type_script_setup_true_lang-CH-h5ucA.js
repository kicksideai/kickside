import { defineComponent as F, ref as _, onMounted as ze, watch as N, onBeforeUnmount as me, openBlock as y, createElementBlock as b, createElementVNode as d, nextTick as J, createVNode as L, unref as r, Fragment as z, normalizeClass as ve, toDisplayString as H, createCommentVNode as T, createBlock as Fe, resolveDynamicComponent as We, normalizeStyle as Ke, renderSlot as Ue, useId as Ge, computed as k, withCtx as Je, withDirectives as se, vModelText as he, renderList as de, createTextVNode as Ye, vModelCheckbox as Qe } from "vue";
import { Icon as R } from "@iconify/vue";
import { loadByTagName as Xe, api as te } from "@wippy-fe/proxy";
function ne(t, o) {
  if (t && typeof t == "object") {
    const e = t, l = e.response?.data?.error;
    if (typeof l == "string") return l;
    if (l && typeof l == "object" && typeof l.message == "string")
      return l.message;
    if (typeof e.message == "string" && e.message) return e.message;
  }
  return o;
}
const Ze = { class: "kx-wcmount" }, et = {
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
  setup(t, { emit: o }) {
    const e = t, l = o, a = _(null), i = _(!1);
    let n = null, p = 0;
    const m = /* @__PURE__ */ new Set();
    function S(c) {
      c.composedPath()[0] === n && (c.stopPropagation(), l("change", c.detail));
    }
    function A(c) {
      return c.composedPath()[0] !== n ? !1 : (c.stopPropagation(), !0);
    }
    function C(c) {
      A(c) && l("select", c.detail);
    }
    function I(c) {
      A(c) && l("created", c.detail);
    }
    function P(c) {
      A(c) && l("close", c.detail);
    }
    function O(c) {
      A(c) && l("error", c.detail);
    }
    function x(c) {
      if (typeof c == "string") return c;
      try {
        return JSON.stringify(c ?? {});
      } catch {
        return null;
      }
    }
    function u() {
      if (!n) return;
      const c = x(e.config);
      if (c !== null && n.setAttribute("config", c), e.schema !== void 0 && e.schema !== null) {
        const w = x(e.schema);
        w !== null && n.setAttribute("schema", w);
      }
      if (e.meta !== void 0 && e.meta !== null) {
        const w = x(e.meta);
        w !== null && n.setAttribute("meta", w);
      }
      e.provider && n.setAttribute("provider", e.provider), e.label && n.setAttribute("label", e.label);
      const $ = e.attrs || {};
      for (const w of [...m])
        (!(w in $) || $[w] == null) && (n.removeAttribute(w), m.delete(w));
      for (const [w, M] of Object.entries($)) {
        if (M == null) continue;
        const V = typeof M == "object" ? x(M) : String(M);
        V !== null && (n.setAttribute(w, V), m.add(w));
      }
    }
    function h(c = n) {
      c && (c.removeEventListener("config-changed", S), c.removeEventListener("change", S), c.removeEventListener("select", C), c.removeEventListener("created", I), c.removeEventListener("close", P), c.removeEventListener("error", O), c === n && (n = null), m.clear());
    }
    async function E(c) {
      if (!customElements.get(c))
        try {
          await Xe(c, { timeoutMs: 8e3 });
        } catch {
        }
    }
    async function v() {
      const c = ++p, $ = a.value, w = e.tag;
      if (i.value = !1, !!$ && (h(), $.innerHTML = "", !!w))
        try {
          if (await E(w), c !== p || a.value !== $ || e.tag !== w) return;
          const M = document.createElement(w);
          M.classList.add("kx-wcmount-surface"), n = M, u(), M.addEventListener("config-changed", S), M.addEventListener("change", S), M.addEventListener("select", C), M.addEventListener("created", I), M.addEventListener("close", P), M.addEventListener("error", O), M.style.display = "block", $.appendChild(M), i.value = !customElements.get(w);
        } catch {
          c === p && (i.value = !0);
        }
    }
    async function g() {
      i.value = !1, await J(), await v();
    }
    return ze(v), N(() => e.tag, v), N(() => [e.config, e.schema, e.meta, e.provider, e.label, e.attrs], u, { deep: !0 }), me(() => {
      p += 1, h();
    }), (c, $) => (y(), b("div", Ze, [
      i.value ? (y(), b("div", et, [
        $[0] || ($[0] = d("span", null, "This setup panel couldn’t load.", -1)),
        d("button", {
          type: "button",
          onClick: g
        }, "Try again")
      ])) : (y(), b("div", {
        key: 1,
        ref_key: "host",
        ref: a
      }, null, 512))
    ]));
  }
}), tt = { class: "kx-stage" }, nt = { class: "kx-stage-head" }, st = { class: "kx-stage-ico" }, ot = {
  class: "kx-stage-cfg",
  "data-test": "pl-trigger"
}, it = "kickside-trigger-config", at = /* @__PURE__ */ F({
  __name: "SyncCreateSource",
  props: {
    icon: {},
    seed: {},
    editing: { type: Boolean }
  },
  emits: ["change"],
  setup(t, { emit: o }) {
    const e = t, l = o;
    function a(i) {
      l("change", i);
    }
    return (i, n) => (y(), b("div", tt, [
      d("div", nt, [
        d("span", st, [
          L(r(R), {
            icon: e.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ]),
        n[0] || (n[0] = d("span", { class: "kx-stage-lbl" }, "Source", -1))
      ]),
      d("div", ot, [
        L(oe, {
          tag: it,
          attrs: { allowed: "source", reconfigure: e.editing ? "true" : null, "edit-scope": e.editing ? "true" : null, value: e.seed },
          onChange: a
        }, null, 8, ["attrs"])
      ])
    ]));
  }
}), rt = { class: "kx-stage kx-stage-mid" }, lt = { class: "kx-stage-head" }, ct = { class: "kx-stage-ico" }, ut = {
  key: 0,
  class: "kx-stage-desc",
  "data-test": "pl-transform-hint"
}, dt = {
  key: 1,
  class: "kx-stage-desc",
  role: "alert"
}, pt = "kickside-transform-assist", ft = /* @__PURE__ */ F({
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
  setup(t, { emit: o }) {
    const e = t, l = o;
    function a(i) {
      l("transform-confirmed", i);
    }
    return (i, n) => (y(), b("div", rt, [
      d("div", lt, [
        d("span", ct, [
          L(r(R), {
            icon: "tabler:transform",
            "aria-hidden": "true"
          })
        ]),
        n[0] || (n[0] = d("span", { class: "kx-stage-lbl" }, "Transform", -1))
      ]),
      e.canAssist ? (y(), b(z, { key: 1 }, [
        e.detected && (!e.transform || e.transform.kind === "none") ? (y(), b("div", {
          key: 0,
          class: ve(["kx-detect", e.detected.needed && "kx-detect-warn"])
        }, [
          L(r(R), {
            icon: e.detected.needed ? "tabler:alert-triangle" : "tabler:circle-check",
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          d("span", null, H(e.detected.reason), 1)
        ], 2)) : T("", !0),
        e.sampleError ? (y(), b("p", dt, H(e.sampleError), 1)) : T("", !0),
        (y(), Fe(We(pt), {
          "data-test": "pl-transform",
          samples: e.samples,
          "source-schema": e.sourceSchema,
          "sink-schema": e.sinkSchema,
          "input-shape": e.inputShape,
          hint: e.hint,
          value: e.value,
          "generation-policy": e.generationPolicy,
          onTransformConfirmed: a
        }, null, 40, ["samples", "source-schema", "sink-schema", "input-shape", "hint", "value", "generation-policy"]))
      ], 64)) : (y(), b("p", ut, "Pick a source and destination to define the transform."))
    ]));
  }
}), mt = 2e3;
function pe(t) {
  const o = t.margin ?? 8, e = t.gap ?? 4, l = Math.max(0, t.viewportWidth), a = Math.max(0, t.viewportHeight), i = Math.max(0, l - o * 2), n = Math.min(Math.max(0, t.requestedWidth), i), p = t.align === "right" ? t.anchor.right - n : t.anchor.left, m = Math.max(o, Math.min(p, l - o - n)), S = Math.max(0, a - t.anchor.bottom - e - o), A = Math.max(0, t.anchor.top - e - o), C = S < t.requestedMaxHeight && A > S ? "above" : "below", I = C === "above" ? A : S, P = Math.round(Math.min(Math.max(0, t.requestedMaxHeight), I)), O = Math.min(Math.max(0, t.panelHeight ?? P), P), x = C === "above" ? t.anchor.top - e - O : t.anchor.bottom + e, u = t.containingBlockOrigin ?? { left: 0, top: 0 };
  return {
    left: Math.round(m - u.left),
    width: Math.round(n),
    maxHeight: P,
    side: C,
    top: Math.round(x - u.top)
  };
}
const vt = /* @__PURE__ */ F({
  __name: "AnchoredPanel",
  props: {
    open: { type: Boolean },
    anchor: {},
    align: { default: "left" },
    width: { default: "anchor" },
    minWidth: { default: 0 },
    maxHeight: { default: 340 },
    gap: { default: 4 },
    zIndex: { default: mt }
  },
  emits: ["update:open"],
  setup(t, { emit: o }) {
    const e = t, l = o, a = _(null), i = _({ position: "fixed", visibility: "hidden" });
    function n() {
      const x = e.anchor, u = a.value;
      if (!x || !u) return;
      const h = x.getBoundingClientRect(), E = e.width === "anchor" ? Math.max(e.minWidth, h.width) : Math.max(e.minWidth, e.width), v = {
        anchor: h,
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
        requestedWidth: E,
        requestedMaxHeight: e.maxHeight,
        align: e.align,
        gap: e.gap
      }, g = pe(v);
      Object.assign(u.style, {
        position: "fixed",
        left: "0px",
        top: "0px",
        right: "auto",
        bottom: "auto",
        width: `${g.width}px`,
        maxHeight: `${g.maxHeight}px`,
        visibility: "hidden"
      });
      const c = u.getBoundingClientRect(), $ = pe({
        ...v,
        containingBlockOrigin: { left: c.left, top: c.top },
        panelHeight: c.height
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
    let p = null, m = !1;
    function S() {
      m || !e.open || (m = !0, requestAnimationFrame(() => {
        m = !1, e.open && n();
      }));
    }
    function A() {
      typeof ResizeObserver > "u" || (p = new ResizeObserver(S), a.value && p.observe(a.value), e.anchor && p.observe(e.anchor));
    }
    function C() {
      p?.disconnect(), p = null, m = !1;
    }
    N(() => e.open, async (x) => {
      C(), x && (i.value = { position: "fixed", visibility: "hidden" }, await J(), n(), A());
    }, { immediate: !0 });
    function I(x) {
      if (!e.open) return;
      const u = x.composedPath();
      a.value && u.includes(a.value) || e.anchor && u.includes(e.anchor) || l("update:open", !1);
    }
    function P(x) {
      !e.open || x.key !== "Escape" || (x.preventDefault(), x.stopImmediatePropagation(), l("update:open", !1));
    }
    function O() {
      e.open && n();
    }
    return document.addEventListener("click", I), document.addEventListener("keydown", P, !0), window.addEventListener("resize", O), window.addEventListener("scroll", O, !0), me(() => {
      C(), document.removeEventListener("click", I), document.removeEventListener("keydown", P, !0), window.removeEventListener("resize", O), window.removeEventListener("scroll", O, !0);
    }), (x, u) => t.open ? (y(), b("div", {
      key: 0,
      ref_key: "panel",
      ref: a,
      class: "anchored-panel",
      style: Ke(i.value)
    }, [
      Ue(x.$slots, "default")
    ], 4)) : T("", !0);
  }
}), ht = ["aria-expanded", "aria-controls", "aria-label", "disabled"], gt = { class: "p-select-label" }, kt = {
  key: 0,
  class: "kx-ps-val"
}, yt = { class: "kx-ps-val-label" }, bt = {
  key: 1,
  class: "kx-ps-ph"
}, xt = { class: "p-select-dropdown" }, _t = { class: "p-select-overlay kx-ps-panel" }, St = { class: "p-select-header" }, wt = ["aria-label", "aria-controls", "aria-activedescendant"], Ct = ["id", "aria-label"], Et = {
  class: "p-select-option-group",
  role: "presentation"
}, $t = ["id", "aria-selected", "onClick", "onMousemove"], Ot = { class: "kx-ps-opt-body" }, Mt = { class: "kx-ps-opt-title" }, At = {
  key: 0,
  class: "kx-ps-opt-sub"
}, Lt = {
  key: 0,
  class: "p-select-empty-message",
  role: "status"
}, It = {
  key: 1,
  class: "p-select-empty-message",
  role: "presentation"
}, Pt = {
  key: 0,
  class: "p-select-empty-message",
  role: "alert"
}, Tt = ["disabled"], Ht = /* @__PURE__ */ F({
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
  setup(t, { emit: o }) {
    const e = t, l = o, a = _(null), i = _(null), n = _(!1), p = _(""), m = _(0), S = Ge(), A = k(() => {
      const u = p.value.trim().toLowerCase(), h = /* @__PURE__ */ new Map();
      for (const v of e.items) {
        if (!e.remote && u && ![v.title, v.subtitle, v.id, v.group].some(($) => $?.toLowerCase().includes(u))) continue;
        const g = v.group || "Other", c = h.get(g);
        c ? c.push(v) : h.set(g, [v]);
      }
      let E = 0;
      return [...h.entries()].sort((v, g) => v[0].localeCompare(g[0])).map(([v, g]) => ({ group: v, items: g.map((c) => ({ item: c, index: E++ })) }));
    }), C = k(() => A.value.flatMap((u) => u.items)), I = k(() => e.items.find((u) => u.id === e.modelValue)), P = k(() => C.value[m.value] ? `${S}-${m.value}` : void 0);
    N(p, () => {
      m.value = 0;
    }), N([n, p], ([u, h]) => {
      u && e.remote && l("search", h);
    }), N(() => e.disabled, (u) => {
      u && (n.value = !1);
    }), N(n, async (u) => {
      if (!u) {
        a.value?.focus();
        return;
      }
      p.value = "", m.value = Math.max(0, C.value.findIndex(({ item: h }) => h.id === e.modelValue)), await J(), i.value?.focus();
    });
    function O(u) {
      e.disabled || e.loading || (l("update:modelValue", u.id), n.value = !1);
    }
    async function x(u) {
      if (u.key === "Escape" && n.value) {
        u.preventDefault(), u.stopPropagation(), n.value = !1;
        return;
      }
      if (!["ArrowDown", "ArrowUp", "Home", "End", "Enter"].includes(u.key)) return;
      if (u.preventDefault(), !n.value) {
        n.value = !0;
        return;
      }
      if (u.key === "Enter") {
        const v = C.value[m.value];
        v && O(v.item);
        return;
      }
      const h = C.value.length - 1;
      m.value = u.key === "Home" ? 0 : u.key === "End" ? h : Math.max(0, Math.min(h, m.value + (u.key === "ArrowDown" ? 1 : -1))), await J(), a.value?.getRootNode()?.querySelector(`[id="${P.value}"]`)?.scrollIntoView({ block: "nearest" });
    }
    return (u, h) => (y(), b(z, null, [
      d("button", {
        ref_key: "anchor",
        ref: a,
        type: "button",
        class: "kx-ps p-select",
        role: "combobox",
        "aria-haspopup": "listbox",
        "aria-expanded": n.value,
        "aria-controls": r(S),
        "aria-label": t.ariaLabel,
        disabled: t.disabled,
        onClick: h[0] || (h[0] = (E) => n.value = !n.value),
        onKeydown: x
      }, [
        d("span", gt, [
          I.value ? (y(), b("span", kt, [
            L(r(R), {
              icon: I.value.icon || "tabler:point",
              class: "kx-ps-val-ico",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            d("span", yt, H(I.value.title), 1)
          ])) : (y(), b("span", bt, H(t.placeholder || "Select…"), 1))
        ]),
        d("span", xt, [
          L(r(R), {
            icon: "tabler:chevron-down",
            "aria-hidden": "true"
          })
        ])
      ], 40, ht),
      L(vt, {
        open: n.value,
        "onUpdate:open": h[3] || (h[3] = (E) => n.value = E),
        anchor: a.value
      }, {
        default: Je(() => [
          d("div", _t, [
            d("div", St, [
              se(d("input", {
                ref_key: "search",
                ref: i,
                "onUpdate:modelValue": h[1] || (h[1] = (E) => p.value = E),
                type: "search",
                class: "p-inputtext p-select-filter",
                "aria-label": `Search ${t.ariaLabel || t.placeholder || "options"}`,
                "aria-controls": r(S),
                "aria-activedescendant": P.value,
                onKeydown: x
              }, null, 40, wt), [
                [he, p.value]
              ])
            ]),
            d("ul", {
              id: r(S),
              class: "p-select-list kx-ps-options",
              role: "listbox",
              "aria-label": t.ariaLabel || t.placeholder || "Options"
            }, [
              (y(!0), b(z, null, de(A.value, (E) => (y(), b(z, {
                key: E.group
              }, [
                d("li", Et, H(E.group), 1),
                (y(!0), b(z, null, de(E.items, ({ item: v, index: g }) => (y(), b("li", {
                  id: `${r(S)}-${g}`,
                  key: v.id,
                  class: ve(["p-select-option kx-ps-option", { "p-select-option-selected": v.id === t.modelValue, "p-focus": g === m.value }]),
                  role: "option",
                  "aria-selected": v.id === t.modelValue,
                  onClick: (c) => O(v),
                  onMousemove: (c) => m.value = g
                }, [
                  L(r(R), {
                    icon: v.icon || "tabler:point",
                    class: "kx-ps-opt-ico",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"]),
                  d("span", Ot, [
                    d("span", Mt, H(v.title), 1),
                    v.subtitle ? (y(), b("span", At, H(v.subtitle), 1)) : T("", !0)
                  ])
                ], 42, $t))), 128))
              ], 64))), 128)),
              t.loading ? (y(), b("li", Lt, "Loading…")) : !C.value.length && !t.error ? (y(), b("li", It, "No matches")) : T("", !0)
            ], 8, Ct),
            t.error ? (y(), b("div", Pt, H(t.error), 1)) : T("", !0),
            t.more ? (y(), b("button", {
              key: 1,
              type: "button",
              class: "p-button p-button-secondary",
              "data-testid": "picker-more",
              disabled: t.loading || t.disabled,
              onClick: h[2] || (h[2] = (E) => l("more"))
            }, "Load more", 8, Tt)) : T("", !0)
          ])
        ]),
        _: 1
      }, 8, ["open", "anchor"])
    ], 64));
  }
}), jt = { class: "kx-stage" }, Bt = { class: "kx-stage-head" }, Rt = { class: "kx-stage-ico" }, Nt = {
  key: 0,
  class: "kx-stage-desc"
}, qt = {
  key: 0,
  class: "kx-stage-desc"
}, Vt = { class: "kx-stage-cfg" }, Dt = {
  key: 0,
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
    lockedHint: {},
    sourceContext: {},
    sourceSchema: {}
  },
  emits: ["update:sinkId", "update:config", "binding"],
  setup(t, { emit: o }) {
    const e = t, l = o;
    function a(i) {
      i && typeof i == "object" && l("update:config", i);
    }
    return (i, n) => (y(), b("div", jt, [
      d("div", Bt, [
        d("span", Rt, [
          L(r(R), {
            icon: e.selectedSink?.icon || "tabler:database",
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ]),
        n[2] || (n[2] = d("span", { class: "kx-stage-lbl" }, "Destination", -1))
      ]),
      L(Ht, {
        items: e.items,
        "model-value": e.sinkId,
        disabled: e.editing,
        placeholder: "Pick a destination…",
        "onUpdate:modelValue": n[0] || (n[0] = (p) => l("update:sinkId", p))
      }, null, 8, ["items", "model-value", "disabled"]),
      e.editing ? (y(), b("p", Nt, H(e.lockedHint), 1)) : T("", !0),
      e.selectedSink && !e.editing ? (y(), b(z, { key: 1 }, [
        e.selectedSink.description ? (y(), b("p", qt, H(e.selectedSink.description), 1)) : T("", !0),
        d("div", Vt, [
          L(oe, {
            tag: e.configTag,
            schema: e.configSchema,
            config: e.config,
            meta: e.pickerMeta,
            provider: e.selectedSink.provider,
            attrs: { "source-context": e.sourceContext, "source-schema": e.sourceSchema, "return-route": "/automations" },
            onChange: a,
            onSelect: n[1] || (n[1] = (p) => l("binding", p))
          }, null, 8, ["tag", "schema", "config", "meta", "provider", "attrs"]),
          e.hasOptions ? (y(), b("div", Dt, [
            n[3] || (n[3] = d("span", { class: "kx-opts-lbl" }, "Options", -1)),
            L(oe, {
              tag: "wc-schema-form",
              schema: e.optionsSchema,
              config: e.config,
              onChange: a
            }, null, 8, ["schema", "config"])
          ])) : T("", !0)
        ])
      ], 64)) : T("", !0)
    ]));
  }
});
function Ft(t) {
  return !!(t && typeof t.picker == "string" && t.picker && t.picker !== "wc-schema-form");
}
function ge(t) {
  return t?.config_schema;
}
function ke(t, o = "ports") {
  const e = ge(t);
  if (!e) return null;
  const l = [];
  for (const [A, C] of Object.entries(e))
    Ft(C) && l.push([A, C]);
  if (l.length === 0) return null;
  l.length > 1 && console.error(`${o}: port schema declares multiple picker fields`, l.map(([A]) => A));
  const [a, i] = l[0], n = typeof i.class == "string" ? i.class : "", p = typeof i.title == "string" ? i.title : "", m = typeof i.detail == "string" ? i.detail : "", S = typeof i.delete_endpoint == "string" ? i.delete_endpoint : "";
  return { key: a, tag: i.picker ?? "", threadClass: n, title: p, schema: { properties: { [a]: i } }, detail: m, deleteEndpoint: S };
}
function Wt(t, o = "ports") {
  const e = ge(t);
  if (!e) return null;
  const l = ke(t, o)?.key, a = {};
  for (const [i, n] of Object.entries(e))
    i !== l && (a[i] = n);
  return Object.keys(a).length ? { type: "object", properties: a } : null;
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
function Kt(t) {
  const o = G(t);
  return !!(o && o.properties && Object.keys(o.properties).length);
}
function Y(t, o) {
  if (Object.is(t, o)) return !0;
  if (!t || !o || typeof t != "object" || typeof o != "object") return !1;
  if (Array.isArray(t) || Array.isArray(o))
    return Array.isArray(t) && Array.isArray(o) && t.length === o.length && t.every((i, n) => Y(i, o[n]));
  const e = t, l = o, a = Object.keys(e);
  return a.length === Object.keys(l).length && a.every((i) => Object.hasOwn(l, i) && Y(e[i], l[i]));
}
function Ut(t) {
  return typeof t == "number" && Number.isSafeInteger(t);
}
const Gt = "_portable_input";
function q(t) {
  return t && typeof t == "object" && !Array.isArray(t) ? t : null;
}
function pn(t, o, e) {
  const l = q(o.trigger.config), a = q(e.trigger.config);
  function i(n, p) {
    return n && Object.hasOwn(n, p) ? n[p] : t?.config_schema?.[p]?.default;
  }
  return Object.entries(t?.scope_narrowing?.fields ?? {}).some(
    ([n, p]) => p?.narrows_when !== void 0 && !Y(i(l, n), p.narrows_when) && (o.trigger.source !== e.trigger.source || Y(i(a, n), p.narrows_when))
  );
}
function fn(t) {
  const o = q(t)?._context_revision;
  return Ut(o) && o >= 0 ? o : void 0;
}
function Jt(t) {
  const o = q(t);
  return o && typeof o.kind == "string" ? o : null;
}
function Yt(t) {
  return t === !0 ? !0 : void 0;
}
function ye(t) {
  if (!t.transform) throw new Error("transform selection is required");
  const o = {
    title: t.title.trim(),
    trigger: t.trigger,
    sink_port: t.sinkPort,
    sink_config: t.sinkConfig,
    transform: t.transform,
    enabled: t.enabled
  };
  return t.reconcile && (o.reconcile = t.reconcile), t.outputSchema !== void 0 && (o.output_schema = t.outputSchema), o;
}
function mn(t) {
  const o = q(t), e = q(o?.[Gt]), l = q(e?.trigger), a = typeof e?.sink_port == "string" ? e.sink_port : "", i = Jt(e?.transform), n = o?.enabled;
  return !e || !l || !a || !i || typeof n != "boolean" ? null : ye({
    title: typeof e.title == "string" ? e.title : "",
    trigger: l,
    sinkPort: a,
    sinkConfig: q(e.sink_config) ?? {},
    transform: i,
    outputSchema: e.output_schema,
    reconcile: Yt(e.reconcile),
    enabled: n
  });
}
const Qt = "wc-component-picker", Xt = "wc-schema-form", fe = "Locked after install — reinstall the data sync to change it.";
function vn(t) {
  const o = t.managed, e = _(""), l = _(""), a = _({}), i = _(), n = _(!1), p = _(!0), m = _({ v: 2 }), S = _(!1), A = k(() => S.value && m.value.source ? {
    source: m.value.source,
    config: m.value.config || {},
    ...m.value.filter ? { filter: m.value.filter } : {}
  } : void 0), C = _(""), I = _(void 0), P = _(""), O = _(null), x = _([]), u = _([]), h = k(() => {
    const s = m.value.source;
    return typeof s == "string" ? s : "";
  }), E = k(() => x.value.filter((s) => s.id === h.value)), v = k(() => E.value[0] || null), g = k(() => u.value.find((s) => s.id === l.value) || null);
  function c() {
    o || (n.value = !1);
  }
  function $() {
    a.value = {}, i.value = void 0, n.value = !1;
  }
  function w(s) {
    const f = s ?? {};
    if (!f.spec || typeof f.spec != "object" || Array.isArray(f.spec)) return;
    const W = h.value;
    m.value = { ...f.spec }, S.value = f.valid === !0, C.value = typeof f.error == "string" ? f.error : "", f.output_schema !== void 0 && (I.value = f.output_schema), h.value !== W && c();
  }
  const M = _([]), V = _(void 0), Q = _(""), be = k(() => S.value && h.value ? JSON.stringify({ source: h.value, config: m.value.config ?? {}, limit: 1 }) : "");
  N(be, async (s, f, W) => {
    let K = !0;
    if (W(() => {
      K = !1;
    }), M.value = [], V.value = void 0, Q.value = "", !!s)
      try {
        const { data: j } = await te.post(
          "/api/v1/automations/source-samples",
          JSON.parse(s)
        );
        if (!K) return;
        if (j.success !== !0 || !Array.isArray(j.samples)) throw new Error(ne(j.error, "Could not read source samples."));
        M.value = j.samples, V.value = j.output_schema;
      } catch (j) {
        K && (Q.value = ne(j, "Could not read source samples."));
      }
  });
  const xe = k(() => JSON.stringify(M.value.map((s) => ({ payload: s })))), _e = k(() => {
    for (const s of E.value) {
      const f = s.reconcile;
      if (f && typeof f.pull_keys == "string" && f.pull_keys) return f;
    }
    return null;
  }), ie = k(() => !_e.value || !g.value || !E.value.some((f) => f.surface === "collection") ? !1 : !!(g.value.operations || {}).delete), Se = k(() => u.value.map((s) => ({
    id: s.id,
    title: s.title || s.name || s.id,
    icon: s.icon || "tabler:database",
    group: s.group || "Destinations",
    subtitle: s.description
  }))), D = k(() => ke(g.value, "SyncForm")), we = k(() => {
    if (D.value?.tag !== Qt) return;
    const s = String(g.value?.class || "");
    if (s)
      return { type: "thread", thread_class: s, title: D.value?.title ?? "", component: g.value?.component, delete_endpoint: D.value?.deleteEndpoint || "" };
  }), Ce = k(() => D.value?.tag || Xt), X = k(() => Wt(g.value, "SyncForm")), Ee = k(() => D.value?.schema ?? X.value), $e = k(() => !!D.value && Kt(X.value)), Oe = k(() => {
    if (!g.value) return !1;
    const s = D.value;
    if (s && g.value.config_schema?.[s.key]?.required) {
      const f = a.value[s.key];
      return f != null && f !== "" && (!Array.isArray(f) || f.length > 0);
    }
    return !0;
  }), ae = k(() => {
    if (V.value != null) return G(V.value);
    for (const s of E.value)
      if (s.output_schema != null) return G(s.output_schema);
    return null;
  }), re = k(() => G(i.value ?? g.value?.input_schema) ?? (g.value ? { properties: { content: { type: "string" } }, required: ["content"] } : null)), Me = k(() => {
    if (!h.value || !g.value) return null;
    const s = re.value;
    if (!s || !s.properties) return { needed: !1, reason: "Destination accepts the item as-is — no transform needed." };
    const f = new Set(Object.keys(ae.value?.properties || {})), W = /* @__PURE__ */ new Set(), K = /* @__PURE__ */ new Map(), j = g.value?.config_schema || {};
    for (const [B, De] of Object.entries(j)) {
      const U = De || {};
      if (typeof U.supplies != "string") continue;
      K.set(U.supplies, typeof U.title == "string" && U.title ? U.title : B);
      const ee = a.value[B];
      ee != null && ee !== "" && W.add(U.supplies);
    }
    const Z = (s.required || []).filter((B) => !f.has(B) && !W.has(B));
    if (Z.length === 0) return { needed: !1, reason: "Fields line up — pass through works." };
    const ue = o ? [] : Z.map((B) => K.get(B)).filter((B) => !!B), Ve = ue.length ? `, or fill ${ue.join(", ")} below` : "";
    return { needed: !0, reason: `Destination needs ${Z.join(", ")}, not in the source — map it with an Expression or LLM${Ve}.` };
  }), le = k(() => !!h.value && !!g.value), Ae = k(() => JSON.stringify(ae.value ?? {})), Le = k(() => JSON.stringify(re.value ?? {})), Ie = k(() => g.value?.input_shape ?? ""), Pe = k(() => {
    if (!le.value) return "";
    const s = v.value?.title || v.value?.name || "source", f = g.value?.title || g.value?.name || "destination";
    return `Map ${s} items into ${f} input.`;
  }), Te = k(() => O.value ? JSON.stringify(O.value) : "");
  function He(s) {
    ce(s.detail?.transform);
  }
  function ce(s) {
    const f = s;
    f && typeof f.kind == "string" && (O.value = f);
  }
  function je(s) {
    if (!s || typeof s != "object") return;
    const f = s;
    i.value = f.input_schema, ce(f.transform);
  }
  const Be = k(() => {
    if (!e.value.trim()) return "Name is required.";
    if (!S.value) return C.value || "Source is required.";
    if (!l.value) return "Destination is required.";
    if (!Oe.value) return "Destination configuration is required.";
    const s = O.value;
    return s ? s.kind === "expr" && !s.expr.trim() ? "Expression is required." : s.kind === "llm" && !s.prompt.trim() ? "Prompt is required." : s.kind === "code" && !s.code.trim() ? "Code is required." : "" : "Transform selection is required.";
  });
  async function Re() {
    try {
      const [s, f] = await Promise.all([
        te.get("/api/v1/automations/sources"),
        te.get("/api/v1/automations/sinks")
      ]);
      return x.value = s.data?.sources || [], u.value = f.data?.sinks || [], !o && u.value.length === 1 && (l.value = u.value[0].id), "";
    } catch (s) {
      return ne(s, "failed to load catalog");
    }
  }
  function Ne(s) {
    e.value = s.title, P.value = s.trigger, m.value = s.trigger, I.value = s.output_schema, O.value = s.transform, l.value = s.sink_port, a.value = s.sink_config, n.value = s.reconcile != null, p.value = s.enabled;
  }
  function qe() {
    return ye({
      // The trigger spec rides verbatim as input.trigger: the trigger service
      // validates and normalizes it server-side.
      title: e.value,
      trigger: m.value,
      sinkPort: l.value,
      sinkConfig: a.value,
      transform: O.value,
      outputSchema: I.value,
      reconcile: (o || ie.value) && n.value ? !0 : void 0,
      enabled: p.value
    });
  }
  return {
    managed: o,
    sourceContext: A,
    title: e,
    sinkId: l,
    sinkConfig: a,
    reconcileEnabled: n,
    triggerSeed: P,
    transform: O,
    sources: x,
    sinks: u,
    selectedSource: v,
    selectedSink: g,
    supportsReconcile: ie,
    sinkItems: Se,
    sinkPickerMeta: we,
    sinkConfigTag: Ce,
    sinkConfigSchema: Ee,
    sinkOptionsSchema: X,
    sinkHasOptions: $e,
    transformDetected: Me,
    canAssist: le,
    assistSourceSchema: Ae,
    assistSinkSchema: Le,
    assistInputShape: Ie,
    assistHint: Pe,
    assistValue: Te,
    validationError: Be,
    assistSamples: xe,
    sampleError: Q,
    onTriggerChange: w,
    onAssistConfirmed: He,
    onSinkChange: $,
    onSinkBinding: je,
    loadCatalog: Re,
    seed: Ne,
    currentInput: qe
  };
}
const Zt = { class: "kx-field" }, en = { class: "kx-pipe" }, tn = { class: "kx-pipe-conn" }, nn = { class: "kx-pipe-conn" }, sn = {
  key: 0,
  class: "kx-runopts"
}, on = { class: "kx-field" }, an = { class: "kx-reconcile-check" }, rn = ["disabled"], ln = { class: "kx-field-hint" }, hn = /* @__PURE__ */ F({
  __name: "SyncPipeline",
  props: {
    form: {},
    destinationLocked: { type: Boolean },
    generationPolicy: {}
  },
  setup(t) {
    const o = t, e = o.form;
    return (l, a) => (y(), b(z, null, [
      d("label", Zt, [
        a[4] || (a[4] = d("span", { class: "kx-field-lbl" }, [
          Ye("Name "),
          d("span", {
            class: "kx-req",
            "aria-hidden": "true"
          }, "*")
        ], -1)),
        se(d("input", {
          "onUpdate:modelValue": a[0] || (a[0] = (i) => r(e).title.value = i),
          "data-test": "pl-title",
          class: "kx-input",
          type: "text",
          placeholder: "Source to destination"
        }, null, 512), [
          [he, r(e).title.value]
        ])
      ]),
      d("div", en, [
        L(at, {
          icon: r(e).selectedSource.value?.icon || "tabler:plug",
          seed: r(e).triggerSeed.value,
          editing: r(e).managed,
          onChange: r(e).onTriggerChange
        }, null, 8, ["icon", "seed", "editing", "onChange"]),
        d("div", tn, [
          L(r(R), {
            icon: "tabler:arrow-down",
            "aria-hidden": "true"
          })
        ]),
        L(ft, {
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
          "generation-policy": o.generationPolicy,
          onTransformConfirmed: r(e).onAssistConfirmed
        }, null, 8, ["can-assist", "detected", "transform", "samples", "sample-error", "source-schema", "sink-schema", "input-shape", "hint", "value", "generation-policy", "onTransformConfirmed"]),
        d("div", nn, [
          L(r(R), {
            icon: "tabler:arrow-down",
            "aria-hidden": "true"
          })
        ]),
        L(zt, {
          items: r(e).sinkItems.value,
          "sink-id": r(e).sinkId.value,
          editing: r(e).managed || !!o.destinationLocked,
          "selected-sink": r(e).selectedSink.value,
          "config-tag": r(e).sinkConfigTag.value,
          "config-schema": r(e).sinkConfigSchema.value,
          "picker-meta": r(e).sinkPickerMeta.value,
          config: r(e).sinkConfig.value,
          "source-context": r(e).sourceContext.value,
          "source-schema": r(e).assistSourceSchema.value,
          "has-options": r(e).sinkHasOptions.value,
          "options-schema": r(e).sinkOptionsSchema.value,
          "locked-hint": o.destinationLocked ? "Selected by the owning component." : r(fe),
          "onUpdate:sinkId": a[1] || (a[1] = (i) => {
            r(e).sinkId.value = i, r(e).onSinkChange();
          }),
          "onUpdate:config": a[2] || (a[2] = (i) => {
            r(e).sinkConfig.value = { ...r(e).sinkConfig.value, ...i };
          }),
          onBinding: r(e).onSinkBinding
        }, null, 8, ["items", "sink-id", "editing", "selected-sink", "config-tag", "config-schema", "picker-meta", "config", "source-context", "source-schema", "has-options", "options-schema", "locked-hint", "onBinding"])
      ]),
      r(e).supportsReconcile.value || r(e).managed && r(e).reconcileEnabled.value ? (y(), b("div", sn, [
        d("div", on, [
          d("label", an, [
            se(d("input", {
              "onUpdate:modelValue": a[3] || (a[3] = (i) => r(e).reconcileEnabled.value = i),
              class: "kx-check",
              type: "checkbox",
              disabled: r(e).managed
            }, null, 8, rn), [
              [Qe, r(e).reconcileEnabled.value]
            ]),
            a[5] || (a[5] = d("span", null, "Reconcile deleted source items", -1))
          ]),
          d("span", ln, H(r(e).managed ? r(fe) : "Periodically compares source keys with this sync’s owned destinations and removes items that disappeared from the source."), 1)
        ])
      ])) : T("", !0)
    ], 64));
  }
});
export {
  hn as _,
  fn as a,
  ne as e,
  pn as n,
  mn as s,
  vn as u
};
//# sourceMappingURL=SyncPipeline.vue_vue_type_script_setup_true_lang-CH-h5ucA.js.map
