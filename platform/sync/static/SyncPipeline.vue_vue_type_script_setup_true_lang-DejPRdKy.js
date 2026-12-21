import { defineComponent as z, ref as S, onMounted as Ke, watch as q, onBeforeUnmount as ve, openBlock as y, createElementBlock as b, createElementVNode as f, nextTick as Y, createVNode as I, unref as r, Fragment as F, normalizeClass as he, toDisplayString as H, createCommentVNode as T, createBlock as ge, resolveDynamicComponent as Ue, normalizeStyle as Ge, renderSlot as Je, useId as Ye, computed as k, withCtx as Qe, withDirectives as oe, vModelText as ke, renderList as de, createTextVNode as Xe, vModelCheckbox as Ze } from "vue";
import { Icon as R } from "@iconify/vue";
import { loadByTagName as et, api as te } from "@wippy-fe/proxy";
function ne(t, s) {
  if (t && typeof t == "object") {
    const e = t, l = e.response?.data?.error;
    if (typeof l == "string") return l;
    if (l && typeof l == "object" && typeof l.message == "string")
      return l.message;
    if (typeof e.message == "string" && e.message) return e.message;
  }
  return s;
}
const tt = { class: "kx-wcmount" }, nt = {
  key: 0,
  class: "kx-wcmount-fail",
  role: "alert"
}, se = /* @__PURE__ */ z({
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
  setup(t, { emit: s }) {
    const e = t, l = s, a = S(null), i = S(!1);
    let o = null, p = 0;
    const u = /* @__PURE__ */ new Set();
    function x(c) {
      c.composedPath()[0] === o && (c.stopPropagation(), l("change", c.detail));
    }
    function M(c) {
      return c.composedPath()[0] !== o ? !1 : (c.stopPropagation(), !0);
    }
    function C(c) {
      M(c) && l("select", c.detail);
    }
    function L(c) {
      M(c) && l("created", c.detail);
    }
    function P(c) {
      M(c) && l("close", c.detail);
    }
    function O(c) {
      M(c) && l("error", c.detail);
    }
    function _(c) {
      if (typeof c == "string") return c;
      try {
        return JSON.stringify(c ?? {});
      } catch {
        return null;
      }
    }
    function d() {
      if (!o) return;
      const c = _(e.config);
      if (c !== null && o.setAttribute("config", c), e.schema !== void 0 && e.schema !== null) {
        const w = _(e.schema);
        w !== null && o.setAttribute("schema", w);
      }
      if (e.meta !== void 0 && e.meta !== null) {
        const w = _(e.meta);
        w !== null && o.setAttribute("meta", w);
      }
      e.provider && o.setAttribute("provider", e.provider), e.label && o.setAttribute("label", e.label);
      const $ = e.attrs || {};
      for (const w of [...u])
        (!(w in $) || $[w] == null) && (o.removeAttribute(w), u.delete(w));
      for (const [w, A] of Object.entries($)) {
        if (A == null) continue;
        const V = typeof A == "object" ? _(A) : String(A);
        V !== null && (o.setAttribute(w, V), u.add(w));
      }
    }
    function g(c = o) {
      c && (c.removeEventListener("config-changed", x), c.removeEventListener("change", x), c.removeEventListener("select", C), c.removeEventListener("created", L), c.removeEventListener("close", P), c.removeEventListener("error", O), c === o && (o = null), u.clear());
    }
    async function E(c) {
      if (!customElements.get(c))
        try {
          await et(c, { timeoutMs: 8e3 });
        } catch {
        }
    }
    async function v() {
      const c = ++p, $ = a.value, w = e.tag;
      if (i.value = !1, !!$ && (g(), $.innerHTML = "", !!w))
        try {
          if (await E(w), c !== p || a.value !== $ || e.tag !== w) return;
          const A = document.createElement(w);
          A.classList.add("kx-wcmount-surface"), o = A, d(), A.addEventListener("config-changed", x), A.addEventListener("change", x), A.addEventListener("select", C), A.addEventListener("created", L), A.addEventListener("close", P), A.addEventListener("error", O), A.style.display = "block", $.appendChild(A), i.value = !customElements.get(w);
        } catch {
          c === p && (i.value = !0);
        }
    }
    async function h() {
      i.value = !1, await Y(), await v();
    }
    return Ke(v), q(() => e.tag, v), q(() => [e.config, e.schema, e.meta, e.provider, e.label, e.attrs], d, { deep: !0 }), ve(() => {
      p += 1, g();
    }), (c, $) => (y(), b("div", tt, [
      i.value ? (y(), b("div", nt, [
        $[0] || ($[0] = f("span", null, "This setup panel couldn’t load.", -1)),
        f("button", {
          type: "button",
          onClick: h
        }, "Try again")
      ])) : (y(), b("div", {
        key: 1,
        ref_key: "host",
        ref: a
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
  setup(t, { emit: s }) {
    const e = t, l = s;
    function a(i) {
      l("change", i);
    }
    return (i, o) => (y(), b("div", ot, [
      f("div", st, [
        f("span", it, [
          I(r(R), {
            icon: e.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ]),
        o[0] || (o[0] = f("span", { class: "kx-stage-lbl" }, "Source", -1))
      ]),
      f("div", at, [
        I(se, {
          tag: rt,
          attrs: { allowed: "source", reconfigure: e.editing ? "true" : null, value: e.seed },
          onChange: a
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
  setup(t, { emit: s }) {
    const e = t, l = s;
    function a(i) {
      l("transform-confirmed", i);
    }
    return (i, o) => (y(), b("div", ct, [
      f("div", ut, [
        f("span", dt, [
          I(r(R), {
            icon: "tabler:transform",
            "aria-hidden": "true"
          })
        ]),
        o[0] || (o[0] = f("span", { class: "kx-stage-lbl" }, "Transform", -1))
      ]),
      e.canAssist ? (y(), b(F, { key: 1 }, [
        e.detected && (!e.transform || e.transform.kind === "none") ? (y(), b("div", {
          key: 0,
          class: he(["kx-detect", e.detected.needed && "kx-detect-warn"])
        }, [
          I(r(R), {
            icon: e.detected.needed ? "tabler:alert-triangle" : "tabler:circle-check",
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          f("span", null, H(e.detected.reason), 1)
        ], 2)) : T("", !0),
        e.sampleError ? (y(), b("p", ft, H(e.sampleError), 1)) : T("", !0),
        (y(), ge(Ue(mt), {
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
      ], 64)) : (y(), b("p", pt, "Pick a source and destination to define the transform."))
    ]));
  }
}), ht = 2e3;
function pe(t) {
  const s = t.margin ?? 8, e = t.gap ?? 4, l = Math.max(0, t.viewportWidth), a = Math.max(0, t.viewportHeight), i = Math.max(0, l - s * 2), o = Math.min(Math.max(0, t.requestedWidth), i), p = t.align === "right" ? t.anchor.right - o : t.anchor.left, u = Math.max(s, Math.min(p, l - s - o)), x = Math.max(0, a - t.anchor.bottom - e - s), M = Math.max(0, t.anchor.top - e - s), C = x < t.requestedMaxHeight && M > x ? "above" : "below", L = C === "above" ? M : x, P = Math.round(Math.min(Math.max(0, t.requestedMaxHeight), L)), O = Math.min(Math.max(0, t.panelHeight ?? P), P), _ = C === "above" ? t.anchor.top - e - O : t.anchor.bottom + e, d = t.containingBlockOrigin ?? { left: 0, top: 0 };
  return {
    left: Math.round(u - d.left),
    width: Math.round(o),
    maxHeight: P,
    side: C,
    top: Math.round(_ - d.top)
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
  setup(t, { emit: s }) {
    const e = t, l = s, a = S(null), i = S({ position: "fixed", visibility: "hidden" });
    function o() {
      const _ = e.anchor, d = a.value;
      if (!_ || !d) return;
      const g = _.getBoundingClientRect(), E = e.width === "anchor" ? Math.max(e.minWidth, g.width) : Math.max(e.minWidth, e.width), v = {
        anchor: g,
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
        requestedWidth: E,
        requestedMaxHeight: e.maxHeight,
        align: e.align,
        gap: e.gap
      }, h = pe(v);
      Object.assign(d.style, {
        position: "fixed",
        left: "0px",
        top: "0px",
        right: "auto",
        bottom: "auto",
        width: `${h.width}px`,
        maxHeight: `${h.maxHeight}px`,
        visibility: "hidden"
      });
      const c = d.getBoundingClientRect(), $ = pe({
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
    let p = null, u = !1;
    function x() {
      u || !e.open || (u = !0, requestAnimationFrame(() => {
        u = !1, e.open && o();
      }));
    }
    function M() {
      typeof ResizeObserver > "u" || (p = new ResizeObserver(x), a.value && p.observe(a.value), e.anchor && p.observe(e.anchor));
    }
    function C() {
      p?.disconnect(), p = null, u = !1;
    }
    q(() => e.open, async (_) => {
      C(), _ && (i.value = { position: "fixed", visibility: "hidden" }, await Y(), o(), M());
    }, { immediate: !0 });
    function L(_) {
      if (!e.open) return;
      const d = _.composedPath();
      a.value && d.includes(a.value) || e.anchor && d.includes(e.anchor) || l("update:open", !1);
    }
    function P(_) {
      !e.open || _.key !== "Escape" || (_.preventDefault(), _.stopImmediatePropagation(), l("update:open", !1));
    }
    function O() {
      e.open && o();
    }
    return document.addEventListener("click", L), document.addEventListener("keydown", P, !0), window.addEventListener("resize", O), window.addEventListener("scroll", O, !0), ve(() => {
      C(), document.removeEventListener("click", L), document.removeEventListener("keydown", P, !0), window.removeEventListener("resize", O), window.removeEventListener("scroll", O, !0);
    }), (_, d) => t.open ? (y(), b("div", {
      key: 0,
      ref_key: "panel",
      ref: a,
      class: "anchored-panel",
      style: Ge(i.value)
    }, [
      Je(_.$slots, "default")
    ], 4)) : T("", !0);
  }
}), kt = ["aria-expanded", "aria-controls", "aria-label", "disabled"], yt = { class: "p-select-label" }, bt = {
  key: 0,
  class: "kx-ps-val"
}, xt = { class: "kx-ps-val-label" }, _t = {
  key: 1,
  class: "kx-ps-ph"
}, St = { class: "p-select-dropdown" }, wt = { class: "p-select-overlay kx-ps-panel" }, Ct = { class: "p-select-header" }, Et = ["aria-label", "aria-controls", "aria-activedescendant"], $t = ["id", "aria-label"], Ot = {
  class: "p-select-option-group",
  role: "presentation"
}, Mt = ["id", "aria-selected", "onClick", "onMousemove"], At = { class: "kx-ps-opt-body" }, Lt = { class: "kx-ps-opt-title" }, It = {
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
  key: 0,
  class: "p-select-empty-message",
  role: "alert"
}, jt = ["disabled"], Bt = /* @__PURE__ */ z({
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
  setup(t, { emit: s }) {
    const e = t, l = s, a = S(null), i = S(null), o = S(!1), p = S(""), u = S(0), x = Ye(), M = k(() => {
      const d = p.value.trim().toLowerCase(), g = /* @__PURE__ */ new Map();
      for (const v of e.items) {
        if (!e.remote && d && ![v.title, v.subtitle, v.id, v.group].some(($) => $?.toLowerCase().includes(d))) continue;
        const h = v.group || "Other", c = g.get(h);
        c ? c.push(v) : g.set(h, [v]);
      }
      let E = 0;
      return [...g.entries()].sort((v, h) => v[0].localeCompare(h[0])).map(([v, h]) => ({ group: v, items: h.map((c) => ({ item: c, index: E++ })) }));
    }), C = k(() => M.value.flatMap((d) => d.items)), L = k(() => e.items.find((d) => d.id === e.modelValue)), P = k(() => C.value[u.value] ? `${x}-${u.value}` : void 0);
    q(p, () => {
      u.value = 0;
    }), q([o, p], ([d, g]) => {
      d && e.remote && l("search", g);
    }), q(() => e.disabled, (d) => {
      d && (o.value = !1);
    }), q(o, async (d) => {
      if (!d) {
        a.value?.focus();
        return;
      }
      p.value = "", u.value = Math.max(0, C.value.findIndex(({ item: g }) => g.id === e.modelValue)), await Y(), i.value?.focus();
    });
    function O(d) {
      e.disabled || e.loading || (l("update:modelValue", d.id), o.value = !1);
    }
    async function _(d) {
      if (d.key === "Escape" && o.value) {
        d.preventDefault(), d.stopPropagation(), o.value = !1;
        return;
      }
      if (!["ArrowDown", "ArrowUp", "Home", "End", "Enter"].includes(d.key)) return;
      if (d.preventDefault(), !o.value) {
        o.value = !0;
        return;
      }
      if (d.key === "Enter") {
        const v = C.value[u.value];
        v && O(v.item);
        return;
      }
      const g = C.value.length - 1;
      u.value = d.key === "Home" ? 0 : d.key === "End" ? g : Math.max(0, Math.min(g, u.value + (d.key === "ArrowDown" ? 1 : -1))), await Y(), a.value?.getRootNode()?.querySelector(`[id="${P.value}"]`)?.scrollIntoView({ block: "nearest" });
    }
    return (d, g) => (y(), b(F, null, [
      f("button", {
        ref_key: "anchor",
        ref: a,
        type: "button",
        class: "kx-ps p-select",
        role: "combobox",
        "aria-haspopup": "listbox",
        "aria-expanded": o.value,
        "aria-controls": r(x),
        "aria-label": t.ariaLabel,
        disabled: t.disabled,
        onClick: g[0] || (g[0] = (E) => o.value = !o.value),
        onKeydown: _
      }, [
        f("span", yt, [
          L.value ? (y(), b("span", bt, [
            I(r(R), {
              icon: L.value.icon || "tabler:point",
              class: "kx-ps-val-ico",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            f("span", xt, H(L.value.title), 1)
          ])) : (y(), b("span", _t, H(t.placeholder || "Select…"), 1))
        ]),
        f("span", St, [
          I(r(R), {
            icon: "tabler:chevron-down",
            "aria-hidden": "true"
          })
        ])
      ], 40, kt),
      I(gt, {
        open: o.value,
        "onUpdate:open": g[3] || (g[3] = (E) => o.value = E),
        anchor: a.value
      }, {
        default: Qe(() => [
          f("div", wt, [
            f("div", Ct, [
              oe(f("input", {
                ref_key: "search",
                ref: i,
                "onUpdate:modelValue": g[1] || (g[1] = (E) => p.value = E),
                type: "search",
                class: "p-inputtext p-select-filter",
                "aria-label": `Search ${t.ariaLabel || t.placeholder || "options"}`,
                "aria-controls": r(x),
                "aria-activedescendant": P.value,
                onKeydown: _
              }, null, 40, Et), [
                [ke, p.value]
              ])
            ]),
            f("ul", {
              id: r(x),
              class: "p-select-list kx-ps-options",
              role: "listbox",
              "aria-label": t.ariaLabel || t.placeholder || "Options"
            }, [
              (y(!0), b(F, null, de(M.value, (E) => (y(), b(F, {
                key: E.group
              }, [
                f("li", Ot, H(E.group), 1),
                (y(!0), b(F, null, de(E.items, ({ item: v, index: h }) => (y(), b("li", {
                  id: `${r(x)}-${h}`,
                  key: v.id,
                  class: he(["p-select-option kx-ps-option", { "p-select-option-selected": v.id === t.modelValue, "p-focus": h === u.value }]),
                  role: "option",
                  "aria-selected": v.id === t.modelValue,
                  onClick: (c) => O(v),
                  onMousemove: (c) => u.value = h
                }, [
                  I(r(R), {
                    icon: v.icon || "tabler:point",
                    class: "kx-ps-opt-ico",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"]),
                  f("span", At, [
                    f("span", Lt, H(v.title), 1),
                    v.subtitle ? (y(), b("span", It, H(v.subtitle), 1)) : T("", !0)
                  ])
                ], 42, Mt))), 128))
              ], 64))), 128)),
              t.loading ? (y(), b("li", Pt, "Loading…")) : !C.value.length && !t.error ? (y(), b("li", Tt, "No matches")) : T("", !0)
            ], 8, $t),
            t.error ? (y(), b("div", Ht, H(t.error), 1)) : T("", !0),
            t.more ? (y(), b("button", {
              key: 1,
              type: "button",
              class: "p-button p-button-secondary",
              "data-testid": "picker-more",
              disabled: t.loading || t.disabled,
              onClick: g[2] || (g[2] = (E) => l("more"))
            }, "Load more", 8, jt)) : T("", !0)
          ])
        ]),
        _: 1
      }, 8, ["open", "anchor"])
    ], 64));
  }
}), Rt = { class: "kx-stage" }, qt = { class: "kx-stage-head" }, Nt = { class: "kx-stage-ico" }, Vt = {
  key: 0,
  class: "kx-stage-desc"
}, Dt = {
  key: 0,
  class: "kx-stage-desc"
}, Ft = {
  key: 1,
  class: "kx-stage-cfg"
}, zt = {
  key: 1,
  class: "kx-stage-opts"
}, Wt = /* @__PURE__ */ z({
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
  setup(t, { emit: s }) {
    const e = t, l = s, a = k(() => e.editing ? e.editorsSchema : e.hasOptions ? e.optionsSchema : null);
    function i(o) {
      o && typeof o == "object" && l("update:config", o);
    }
    return (o, p) => (y(), b("div", Rt, [
      f("div", qt, [
        f("span", Nt, [
          I(r(R), {
            icon: e.selectedSink?.icon || "tabler:database",
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ]),
        p[2] || (p[2] = f("span", { class: "kx-stage-lbl" }, "Destination", -1))
      ]),
      I(Bt, {
        items: e.items,
        "model-value": e.sinkId,
        disabled: e.editing,
        placeholder: "Pick a destination…",
        "onUpdate:modelValue": p[0] || (p[0] = (u) => l("update:sinkId", u))
      }, null, 8, ["items", "model-value", "disabled"]),
      e.editing ? (y(), b("p", Vt, H(e.lockedHint), 1)) : T("", !0),
      e.selectedSink ? (y(), b(F, { key: 1 }, [
        !e.editing && e.selectedSink.description ? (y(), b("p", Dt, H(e.selectedSink.description), 1)) : T("", !0),
        !e.editing || a.value ? (y(), b("div", Ft, [
          e.editing ? T("", !0) : (y(), ge(se, {
            key: 0,
            tag: e.configTag,
            schema: e.configSchema,
            config: e.config,
            meta: e.pickerMeta,
            provider: e.selectedSink.provider,
            attrs: { "source-context": e.sourceContext, "source-schema": e.sourceSchema, "return-route": "/automations" },
            onChange: i,
            onSelect: p[1] || (p[1] = (u) => l("binding", u))
          }, null, 8, ["tag", "schema", "config", "meta", "provider", "attrs"])),
          a.value ? (y(), b("div", zt, [
            p[3] || (p[3] = f("span", { class: "kx-opts-lbl" }, "Options", -1)),
            I(se, {
              tag: "wc-schema-form",
              schema: a.value,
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
function ye(t) {
  return t?.config_schema;
}
function be(t, s = "ports") {
  const e = ye(t);
  if (!e) return null;
  const l = [];
  for (const [C, L] of Object.entries(e))
    Kt(L) && l.push([C, L]);
  if (l.length === 0) return null;
  l.length > 1 && console.error(`${s}: port schema declares multiple picker fields`, l.map(([C]) => C));
  const [a, i] = l[0], o = typeof i.class == "string" ? i.class : "", p = typeof i.title == "string" ? i.title : "", u = typeof i.label == "string" ? i.label : void 0, x = typeof i.detail == "string" ? i.detail : "", M = typeof i.delete_endpoint == "string" ? i.delete_endpoint : "";
  return {
    key: a,
    tag: i.picker ?? "",
    threadClass: o,
    required: i.required !== !1,
    title: p,
    label: u,
    schema: { properties: { [a]: i } },
    detail: x,
    deleteEndpoint: M
  };
}
function fe(t, s = "ports", e = !1) {
  const l = ye(t);
  if (!l) return null;
  const a = e ? void 0 : be(t, s)?.key, i = {};
  for (const [o, p] of Object.entries(l))
    o !== a && (!e || p?.role === "editor") && (i[o] = p);
  return Object.keys(i).length ? { type: "object", properties: i } : null;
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
function Ut(t) {
  const s = J(t);
  return !!(s && s.properties && Object.keys(s.properties).length);
}
function G(t, s) {
  if (Object.is(t, s)) return !0;
  if (!t || !s || typeof t != "object" || typeof s != "object") return !1;
  if (Array.isArray(t) || Array.isArray(s))
    return Array.isArray(t) && Array.isArray(s) && t.length === s.length && t.every((i, o) => G(i, s[o]));
  const e = t, l = s, a = Object.keys(e);
  return a.length === Object.keys(l).length && a.every((i) => Object.hasOwn(l, i) && G(e[i], l[i]));
}
function Gt(t) {
  return typeof t == "number" && Number.isSafeInteger(t);
}
const Jt = "_portable_input";
function N(t) {
  return t && typeof t == "object" && !Array.isArray(t) ? t : null;
}
function fn(t, s, e) {
  const l = N(s.trigger.config), a = N(e.trigger.config);
  function i(p, u) {
    return p && Object.hasOwn(p, u) ? p[u] : t?.config_schema?.[u]?.default;
  }
  const o = s.trigger.source !== e.trigger.source;
  return Object.entries(t?.scope_narrowing?.fields ?? {}).some(([p, u]) => {
    const x = i(l, p), M = i(a, p);
    return u?.narrows_on_change === !0 ? o || !G(x, M) : u?.narrows_when !== void 0 && !G(x, u.narrows_when) && (o || G(M, u.narrows_when));
  });
}
function mn(t) {
  const s = N(t)?._context_revision;
  return Gt(s) && s >= 0 ? s : void 0;
}
function Yt(t) {
  const s = N(t);
  return s && typeof s.kind == "string" ? s : null;
}
function Qt(t) {
  return t === !0 ? !0 : void 0;
}
function xe(t) {
  if (!t.transform) throw new Error("transform selection is required");
  const s = {
    title: t.title.trim(),
    trigger: t.trigger,
    sink_port: t.sinkPort,
    sink_config: t.sinkConfig,
    transform: t.transform,
    enabled: t.enabled
  };
  return t.reconcile && (s.reconcile = t.reconcile), t.outputSchema !== void 0 && (s.output_schema = t.outputSchema), s;
}
function vn(t) {
  const s = N(t), e = N(s?.[Jt]), l = N(e?.trigger), a = typeof e?.sink_port == "string" ? e.sink_port : "", i = Yt(e?.transform), o = s?.enabled;
  return !e || !l || !a || !i || typeof o != "boolean" ? null : xe({
    title: typeof e.title == "string" ? e.title : "",
    trigger: l,
    sinkPort: a,
    sinkConfig: N(e.sink_config) ?? {},
    transform: i,
    outputSchema: e.output_schema,
    reconcile: Qt(e.reconcile),
    enabled: o
  });
}
const Xt = "wc-component-picker", Zt = "wc-schema-form", me = "Locked after install — reinstall the data sync to change it.";
function hn(t) {
  const s = t.managed, e = S(""), l = S(""), a = S({}), i = S(), o = S(!1), p = S(!0), u = S({ v: 2 }), x = S(!1), M = k(() => x.value && u.value.source ? {
    source: u.value.source,
    config: u.value.config || {},
    ...u.value.filter ? { filter: u.value.filter } : {}
  } : void 0), C = S(""), L = S(void 0), P = S(""), O = S(null), _ = S([]), d = S([]), g = k(() => {
    const n = u.value.source;
    return typeof n == "string" ? n : "";
  }), E = k(() => _.value.filter((n) => n.id === g.value)), v = k(() => E.value[0] || null), h = k(() => d.value.find((n) => n.id === l.value) || null);
  function c() {
    s || (o.value = !1);
  }
  function $() {
    a.value = {}, i.value = void 0, o.value = !1;
  }
  function w(n) {
    const m = n ?? {};
    if (!m.spec || typeof m.spec != "object" || Array.isArray(m.spec)) return;
    const W = g.value;
    u.value = { ...m.spec }, x.value = m.valid === !0, C.value = typeof m.error == "string" ? m.error : "", m.output_schema !== void 0 && (L.value = m.output_schema), g.value !== W && c();
  }
  const A = S([]), V = S(void 0), Q = S(""), _e = k(() => x.value && g.value ? JSON.stringify({ source: g.value, config: u.value.config ?? {}, limit: 1 }) : "");
  q(_e, async (n, m, W) => {
    let K = !0;
    if (W(() => {
      K = !1;
    }), A.value = [], V.value = void 0, Q.value = "", !!n)
      try {
        const { data: j } = await te.post(
          "/api/v1/automations/source-samples",
          JSON.parse(n)
        );
        if (!K) return;
        if (j.success !== !0 || !Array.isArray(j.samples)) throw new Error(ne(j.error, "Could not read source samples."));
        A.value = j.samples, V.value = j.output_schema;
      } catch (j) {
        K && (Q.value = ne(j, "Could not read source samples."));
      }
  });
  const Se = k(() => JSON.stringify(A.value.map((n) => ({ payload: n })))), we = k(() => {
    for (const n of E.value) {
      const m = n.reconcile;
      if (m && typeof m.pull_keys == "string" && m.pull_keys) return m;
    }
    return null;
  }), ie = k(() => !we.value || !h.value || !E.value.some((m) => m.surface === "collection") ? !1 : !!(h.value.operations || {}).delete), Ce = k(() => d.value.map((n) => ({
    id: n.id,
    title: n.title || n.name || n.id,
    icon: n.icon || "tabler:database",
    group: n.group || "Destinations",
    subtitle: n.description
  }))), D = k(() => be(h.value, "SyncForm")), Ee = k(() => {
    if (D.value?.tag !== Xt) return;
    const n = String(h.value?.class || "");
    if (n)
      return { type: "thread", thread_class: n, title: D.value?.title ?? "", component: h.value?.component, delete_endpoint: D.value?.deleteEndpoint || "" };
  }), $e = k(() => D.value?.tag || Zt), X = k(() => fe(h.value, "SyncForm")), Oe = k(() => D.value?.schema ?? X.value), Me = k(() => !!D.value && Ut(X.value)), Ae = k(() => fe(h.value, "SyncForm", !0)), Le = k(() => {
    if (!h.value) return !1;
    const n = D.value;
    if (n && h.value.config_schema?.[n.key]?.required) {
      const m = a.value[n.key];
      return m != null && m !== "" && (!Array.isArray(m) || m.length > 0);
    }
    return !0;
  }), ae = k(() => {
    if (V.value != null) return J(V.value);
    for (const n of E.value)
      if (n.output_schema != null) return J(n.output_schema);
    return null;
  }), re = k(() => J(i.value ?? h.value?.input_schema) ?? (h.value ? { properties: { content: { type: "string" } }, required: ["content"] } : null)), Ie = k(() => {
    if (!g.value || !h.value) return null;
    const n = re.value;
    if (!n || !n.properties) return { needed: !1, reason: "Destination accepts the item as-is — no transform needed." };
    const m = new Set(Object.keys(ae.value?.properties || {})), W = /* @__PURE__ */ new Set(), K = /* @__PURE__ */ new Map(), j = h.value?.config_schema || {};
    for (const [B, We] of Object.entries(j)) {
      const U = We || {};
      if (typeof U.supplies != "string") continue;
      K.set(U.supplies, typeof U.title == "string" && U.title ? U.title : B);
      const ee = a.value[B];
      ee != null && ee !== "" && W.add(U.supplies);
    }
    const Z = (n.required || []).filter((B) => !m.has(B) && !W.has(B));
    if (Z.length === 0) return { needed: !1, reason: "Fields line up — pass through works." };
    const ue = s ? [] : Z.map((B) => K.get(B)).filter((B) => !!B), ze = ue.length ? `, or fill ${ue.join(", ")} below` : "";
    return { needed: !0, reason: `Destination needs ${Z.join(", ")}, not in the source — map it with an Expression or LLM${ze}.` };
  }), le = k(() => !!g.value && !!h.value), Pe = k(() => JSON.stringify(ae.value ?? {})), Te = k(() => JSON.stringify(re.value ?? {})), He = k(() => h.value?.input_shape ?? ""), je = k(() => {
    if (!le.value) return "";
    const n = v.value?.title || v.value?.name || "source", m = h.value?.title || h.value?.name || "destination";
    return `Map ${n} items into ${m} input.`;
  }), Be = k(() => O.value ? JSON.stringify(O.value) : "");
  function Re(n) {
    ce(n.detail?.transform);
  }
  function ce(n) {
    const m = n;
    m && typeof m.kind == "string" && (O.value = m);
  }
  function qe(n) {
    if (!n || typeof n != "object") return;
    const m = n;
    i.value = m.input_schema, ce(m.transform);
  }
  const Ne = k(() => {
    if (!e.value.trim()) return "Name is required.";
    if (!x.value) return C.value || "Source is required.";
    if (!l.value) return "Destination is required.";
    if (!Le.value) return "Destination configuration is required.";
    const n = O.value;
    return n ? n.kind === "expr" && !n.expr.trim() ? "Expression is required." : n.kind === "llm" && !n.prompt.trim() ? "Prompt is required." : n.kind === "code" && !n.code.trim() ? "Code is required." : "" : "Transform selection is required.";
  });
  async function Ve() {
    try {
      const [n, m] = await Promise.all([
        te.get("/api/v1/automations/sources"),
        te.get("/api/v1/automations/sinks")
      ]);
      return _.value = n.data?.sources || [], d.value = m.data?.sinks || [], !s && d.value.length === 1 && (l.value = d.value[0].id), "";
    } catch (n) {
      return ne(n, "failed to load catalog");
    }
  }
  function De(n) {
    e.value = n.title, P.value = n.trigger, u.value = n.trigger, L.value = n.output_schema, O.value = n.transform, l.value = n.sink_port, a.value = n.sink_config, o.value = n.reconcile != null, p.value = n.enabled;
  }
  function Fe() {
    return xe({
      // The trigger spec rides verbatim as input.trigger: the trigger service
      // validates and normalizes it server-side.
      title: e.value,
      trigger: u.value,
      sinkPort: l.value,
      sinkConfig: a.value,
      transform: O.value,
      outputSchema: L.value,
      reconcile: (s || ie.value) && o.value ? !0 : void 0,
      enabled: p.value
    });
  }
  return {
    managed: s,
    sourceContext: M,
    title: e,
    sinkId: l,
    sinkConfig: a,
    reconcileEnabled: o,
    triggerSeed: P,
    transform: O,
    sources: _,
    sinks: d,
    selectedSource: v,
    selectedSink: h,
    supportsReconcile: ie,
    sinkItems: Ce,
    sinkPickerMeta: Ee,
    sinkConfigTag: $e,
    sinkConfigSchema: Oe,
    sinkOptionsSchema: X,
    sinkHasOptions: Me,
    sinkEditorsSchema: Ae,
    transformDetected: Ie,
    canAssist: le,
    assistSourceSchema: Pe,
    assistSinkSchema: Te,
    assistInputShape: He,
    assistHint: je,
    assistValue: Be,
    validationError: Ne,
    assistSamples: Se,
    sampleError: Q,
    onTriggerChange: w,
    onAssistConfirmed: Re,
    onSinkChange: $,
    onSinkBinding: qe,
    loadCatalog: Ve,
    seed: De,
    currentInput: Fe
  };
}
const en = { class: "kx-field" }, tn = { class: "kx-pipe" }, nn = { class: "kx-pipe-conn" }, on = { class: "kx-pipe-conn" }, sn = {
  key: 0,
  class: "kx-runopts"
}, an = { class: "kx-field" }, rn = { class: "kx-reconcile-check" }, ln = ["disabled"], cn = { class: "kx-field-hint" }, gn = /* @__PURE__ */ z({
  __name: "SyncPipeline",
  props: {
    form: {},
    destinationLocked: { type: Boolean },
    generationPolicy: {}
  },
  setup(t) {
    const s = t, e = s.form;
    return (l, a) => (y(), b(F, null, [
      f("label", en, [
        a[4] || (a[4] = f("span", { class: "kx-field-lbl" }, [
          Xe("Name "),
          f("span", {
            class: "kx-req",
            "aria-hidden": "true"
          }, "*")
        ], -1)),
        oe(f("input", {
          "onUpdate:modelValue": a[0] || (a[0] = (i) => r(e).title.value = i),
          "data-test": "pl-title",
          class: "kx-input",
          type: "text",
          placeholder: "Source to destination"
        }, null, 512), [
          [ke, r(e).title.value]
        ])
      ]),
      f("div", tn, [
        I(lt, {
          icon: r(e).selectedSource.value?.icon || "tabler:plug",
          seed: r(e).triggerSeed.value,
          editing: r(e).managed,
          onChange: r(e).onTriggerChange
        }, null, 8, ["icon", "seed", "editing", "onChange"]),
        f("div", nn, [
          I(r(R), {
            icon: "tabler:arrow-down",
            "aria-hidden": "true"
          })
        ]),
        I(vt, {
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
          "generation-policy": s.generationPolicy,
          onTransformConfirmed: r(e).onAssistConfirmed
        }, null, 8, ["can-assist", "detected", "transform", "samples", "sample-error", "source-schema", "sink-schema", "input-shape", "hint", "value", "generation-policy", "onTransformConfirmed"]),
        f("div", on, [
          I(r(R), {
            icon: "tabler:arrow-down",
            "aria-hidden": "true"
          })
        ]),
        I(Wt, {
          items: r(e).sinkItems.value,
          "sink-id": r(e).sinkId.value,
          editing: r(e).managed || !!s.destinationLocked,
          "selected-sink": r(e).selectedSink.value,
          "config-tag": r(e).sinkConfigTag.value,
          "config-schema": r(e).sinkConfigSchema.value,
          "picker-meta": r(e).sinkPickerMeta.value,
          config: r(e).sinkConfig.value,
          "source-context": r(e).sourceContext.value,
          "source-schema": r(e).assistSourceSchema.value,
          "has-options": r(e).sinkHasOptions.value,
          "options-schema": r(e).sinkOptionsSchema.value,
          "editors-schema": r(e).managed && !s.destinationLocked ? r(e).sinkEditorsSchema.value : null,
          "locked-hint": s.destinationLocked ? "Selected by the owning component." : r(me),
          "onUpdate:sinkId": a[1] || (a[1] = (i) => {
            r(e).sinkId.value = i, r(e).onSinkChange();
          }),
          "onUpdate:config": a[2] || (a[2] = (i) => {
            r(e).sinkConfig.value = { ...r(e).sinkConfig.value, ...i };
          }),
          onBinding: r(e).onSinkBinding
        }, null, 8, ["items", "sink-id", "editing", "selected-sink", "config-tag", "config-schema", "picker-meta", "config", "source-context", "source-schema", "has-options", "options-schema", "editors-schema", "locked-hint", "onBinding"])
      ]),
      r(e).supportsReconcile.value || r(e).managed && r(e).reconcileEnabled.value ? (y(), b("div", sn, [
        f("div", an, [
          f("label", rn, [
            oe(f("input", {
              "onUpdate:modelValue": a[3] || (a[3] = (i) => r(e).reconcileEnabled.value = i),
              class: "kx-check",
              type: "checkbox",
              disabled: r(e).managed
            }, null, 8, ln), [
              [Ze, r(e).reconcileEnabled.value]
            ]),
            a[5] || (a[5] = f("span", null, "Reconcile deleted source items", -1))
          ]),
          f("span", cn, H(r(e).managed ? r(me) : "Periodically compares source keys with this sync’s owned destinations and removes items that disappeared from the source."), 1)
        ])
      ])) : T("", !0)
    ], 64));
  }
});
export {
  gn as _,
  mn as a,
  ne as e,
  fn as n,
  vn as s,
  hn as u
};
//# sourceMappingURL=SyncPipeline.vue_vue_type_script_setup_true_lang-DejPRdKy.js.map
