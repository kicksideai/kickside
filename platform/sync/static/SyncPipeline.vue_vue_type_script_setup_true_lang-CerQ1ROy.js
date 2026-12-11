import { defineComponent as F, ref as S, onMounted as ze, watch as N, onBeforeUnmount as me, openBlock as y, createElementBlock as b, createElementVNode as p, nextTick as Y, createVNode as L, unref as r, Fragment as z, normalizeClass as ve, toDisplayString as H, createCommentVNode as T, createBlock as Fe, resolveDynamicComponent as We, normalizeStyle as Ke, renderSlot as Ue, useId as Ge, computed as k, withCtx as Je, withDirectives as oe, vModelText as he, renderList as de, createTextVNode as Ye, vModelCheckbox as Qe } from "vue";
import { Icon as R } from "@iconify/vue";
import { loadByTagName as Xe, api as te } from "@wippy-fe/proxy";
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
const Ze = { class: "kx-wcmount" }, et = {
  key: 0,
  class: "kx-wcmount-fail",
  role: "alert"
}, se = /* @__PURE__ */ F({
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
    let n = null, f = 0;
    const d = /* @__PURE__ */ new Set();
    function x(c) {
      c.composedPath()[0] === n && (c.stopPropagation(), l("change", c.detail));
    }
    function C(c) {
      return c.composedPath()[0] !== n ? !1 : (c.stopPropagation(), !0);
    }
    function E(c) {
      C(c) && l("select", c.detail);
    }
    function I(c) {
      C(c) && l("created", c.detail);
    }
    function P(c) {
      C(c) && l("close", c.detail);
    }
    function M(c) {
      C(c) && l("error", c.detail);
    }
    function _(c) {
      if (typeof c == "string") return c;
      try {
        return JSON.stringify(c ?? {});
      } catch {
        return null;
      }
    }
    function u() {
      if (!n) return;
      const c = _(e.config);
      if (c !== null && n.setAttribute("config", c), e.schema !== void 0 && e.schema !== null) {
        const w = _(e.schema);
        w !== null && n.setAttribute("schema", w);
      }
      if (e.meta !== void 0 && e.meta !== null) {
        const w = _(e.meta);
        w !== null && n.setAttribute("meta", w);
      }
      e.provider && n.setAttribute("provider", e.provider), e.label && n.setAttribute("label", e.label);
      const O = e.attrs || {};
      for (const w of [...d])
        (!(w in O) || O[w] == null) && (n.removeAttribute(w), d.delete(w));
      for (const [w, A] of Object.entries(O)) {
        if (A == null) continue;
        const V = typeof A == "object" ? _(A) : String(A);
        V !== null && (n.setAttribute(w, V), d.add(w));
      }
    }
    function h(c = n) {
      c && (c.removeEventListener("config-changed", x), c.removeEventListener("change", x), c.removeEventListener("select", E), c.removeEventListener("created", I), c.removeEventListener("close", P), c.removeEventListener("error", M), c === n && (n = null), d.clear());
    }
    async function $(c) {
      if (!customElements.get(c))
        try {
          await Xe(c, { timeoutMs: 8e3 });
        } catch {
        }
    }
    async function v() {
      const c = ++f, O = a.value, w = e.tag;
      if (i.value = !1, !!O && (h(), O.innerHTML = "", !!w))
        try {
          if (await $(w), c !== f || a.value !== O || e.tag !== w) return;
          const A = document.createElement(w);
          A.classList.add("kx-wcmount-surface"), n = A, u(), A.addEventListener("config-changed", x), A.addEventListener("change", x), A.addEventListener("select", E), A.addEventListener("created", I), A.addEventListener("close", P), A.addEventListener("error", M), A.style.display = "block", O.appendChild(A), i.value = !customElements.get(w);
        } catch {
          c === f && (i.value = !0);
        }
    }
    async function g() {
      i.value = !1, await Y(), await v();
    }
    return ze(v), N(() => e.tag, v), N(() => [e.config, e.schema, e.meta, e.provider, e.label, e.attrs], u, { deep: !0 }), me(() => {
      f += 1, h();
    }), (c, O) => (y(), b("div", Ze, [
      i.value ? (y(), b("div", et, [
        O[0] || (O[0] = p("span", null, "This setup panel couldn’t load.", -1)),
        p("button", {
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
}), tt = { class: "kx-stage" }, nt = { class: "kx-stage-head" }, ot = { class: "kx-stage-ico" }, st = {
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
  setup(t, { emit: s }) {
    const e = t, l = s;
    function a(i) {
      l("change", i);
    }
    return (i, n) => (y(), b("div", tt, [
      p("div", nt, [
        p("span", ot, [
          L(r(R), {
            icon: e.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ]),
        n[0] || (n[0] = p("span", { class: "kx-stage-lbl" }, "Source", -1))
      ]),
      p("div", st, [
        L(se, {
          tag: it,
          attrs: { allowed: "source", reconfigure: e.editing ? "true" : null, value: e.seed },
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
  setup(t, { emit: s }) {
    const e = t, l = s;
    function a(i) {
      l("transform-confirmed", i);
    }
    return (i, n) => (y(), b("div", rt, [
      p("div", lt, [
        p("span", ct, [
          L(r(R), {
            icon: "tabler:transform",
            "aria-hidden": "true"
          })
        ]),
        n[0] || (n[0] = p("span", { class: "kx-stage-lbl" }, "Transform", -1))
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
          p("span", null, H(e.detected.reason), 1)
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
  const s = t.margin ?? 8, e = t.gap ?? 4, l = Math.max(0, t.viewportWidth), a = Math.max(0, t.viewportHeight), i = Math.max(0, l - s * 2), n = Math.min(Math.max(0, t.requestedWidth), i), f = t.align === "right" ? t.anchor.right - n : t.anchor.left, d = Math.max(s, Math.min(f, l - s - n)), x = Math.max(0, a - t.anchor.bottom - e - s), C = Math.max(0, t.anchor.top - e - s), E = x < t.requestedMaxHeight && C > x ? "above" : "below", I = E === "above" ? C : x, P = Math.round(Math.min(Math.max(0, t.requestedMaxHeight), I)), M = Math.min(Math.max(0, t.panelHeight ?? P), P), _ = E === "above" ? t.anchor.top - e - M : t.anchor.bottom + e, u = t.containingBlockOrigin ?? { left: 0, top: 0 };
  return {
    left: Math.round(d - u.left),
    width: Math.round(n),
    maxHeight: P,
    side: E,
    top: Math.round(_ - u.top)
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
  setup(t, { emit: s }) {
    const e = t, l = s, a = S(null), i = S({ position: "fixed", visibility: "hidden" });
    function n() {
      const _ = e.anchor, u = a.value;
      if (!_ || !u) return;
      const h = _.getBoundingClientRect(), $ = e.width === "anchor" ? Math.max(e.minWidth, h.width) : Math.max(e.minWidth, e.width), v = {
        anchor: h,
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
        requestedWidth: $,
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
      const c = u.getBoundingClientRect(), O = pe({
        ...v,
        containingBlockOrigin: { left: c.left, top: c.top },
        panelHeight: c.height
      }), w = {
        position: "fixed",
        left: `${O.left}px`,
        top: `${O.top}px`,
        width: `${O.width}px`,
        maxHeight: `${O.maxHeight}px`,
        "--anchored-panel-available-height": `${O.maxHeight}px`,
        margin: "0",
        zIndex: String(e.zIndex),
        visibility: "visible"
      };
      i.value = w;
    }
    let f = null, d = !1;
    function x() {
      d || !e.open || (d = !0, requestAnimationFrame(() => {
        d = !1, e.open && n();
      }));
    }
    function C() {
      typeof ResizeObserver > "u" || (f = new ResizeObserver(x), a.value && f.observe(a.value), e.anchor && f.observe(e.anchor));
    }
    function E() {
      f?.disconnect(), f = null, d = !1;
    }
    N(() => e.open, async (_) => {
      E(), _ && (i.value = { position: "fixed", visibility: "hidden" }, await Y(), n(), C());
    }, { immediate: !0 });
    function I(_) {
      if (!e.open) return;
      const u = _.composedPath();
      a.value && u.includes(a.value) || e.anchor && u.includes(e.anchor) || l("update:open", !1);
    }
    function P(_) {
      !e.open || _.key !== "Escape" || (_.preventDefault(), _.stopImmediatePropagation(), l("update:open", !1));
    }
    function M() {
      e.open && n();
    }
    return document.addEventListener("click", I), document.addEventListener("keydown", P, !0), window.addEventListener("resize", M), window.addEventListener("scroll", M, !0), me(() => {
      E(), document.removeEventListener("click", I), document.removeEventListener("keydown", P, !0), window.removeEventListener("resize", M), window.removeEventListener("scroll", M, !0);
    }), (_, u) => t.open ? (y(), b("div", {
      key: 0,
      ref_key: "panel",
      ref: a,
      class: "anchored-panel",
      style: Ke(i.value)
    }, [
      Ue(_.$slots, "default")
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
  setup(t, { emit: s }) {
    const e = t, l = s, a = S(null), i = S(null), n = S(!1), f = S(""), d = S(0), x = Ge(), C = k(() => {
      const u = f.value.trim().toLowerCase(), h = /* @__PURE__ */ new Map();
      for (const v of e.items) {
        if (!e.remote && u && ![v.title, v.subtitle, v.id, v.group].some((O) => O?.toLowerCase().includes(u))) continue;
        const g = v.group || "Other", c = h.get(g);
        c ? c.push(v) : h.set(g, [v]);
      }
      let $ = 0;
      return [...h.entries()].sort((v, g) => v[0].localeCompare(g[0])).map(([v, g]) => ({ group: v, items: g.map((c) => ({ item: c, index: $++ })) }));
    }), E = k(() => C.value.flatMap((u) => u.items)), I = k(() => e.items.find((u) => u.id === e.modelValue)), P = k(() => E.value[d.value] ? `${x}-${d.value}` : void 0);
    N(f, () => {
      d.value = 0;
    }), N([n, f], ([u, h]) => {
      u && e.remote && l("search", h);
    }), N(() => e.disabled, (u) => {
      u && (n.value = !1);
    }), N(n, async (u) => {
      if (!u) {
        a.value?.focus();
        return;
      }
      f.value = "", d.value = Math.max(0, E.value.findIndex(({ item: h }) => h.id === e.modelValue)), await Y(), i.value?.focus();
    });
    function M(u) {
      e.disabled || e.loading || (l("update:modelValue", u.id), n.value = !1);
    }
    async function _(u) {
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
        const v = E.value[d.value];
        v && M(v.item);
        return;
      }
      const h = E.value.length - 1;
      d.value = u.key === "Home" ? 0 : u.key === "End" ? h : Math.max(0, Math.min(h, d.value + (u.key === "ArrowDown" ? 1 : -1))), await Y(), a.value?.getRootNode()?.querySelector(`[id="${P.value}"]`)?.scrollIntoView({ block: "nearest" });
    }
    return (u, h) => (y(), b(z, null, [
      p("button", {
        ref_key: "anchor",
        ref: a,
        type: "button",
        class: "kx-ps p-select",
        role: "combobox",
        "aria-haspopup": "listbox",
        "aria-expanded": n.value,
        "aria-controls": r(x),
        "aria-label": t.ariaLabel,
        disabled: t.disabled,
        onClick: h[0] || (h[0] = ($) => n.value = !n.value),
        onKeydown: _
      }, [
        p("span", gt, [
          I.value ? (y(), b("span", kt, [
            L(r(R), {
              icon: I.value.icon || "tabler:point",
              class: "kx-ps-val-ico",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            p("span", yt, H(I.value.title), 1)
          ])) : (y(), b("span", bt, H(t.placeholder || "Select…"), 1))
        ]),
        p("span", xt, [
          L(r(R), {
            icon: "tabler:chevron-down",
            "aria-hidden": "true"
          })
        ])
      ], 40, ht),
      L(vt, {
        open: n.value,
        "onUpdate:open": h[3] || (h[3] = ($) => n.value = $),
        anchor: a.value
      }, {
        default: Je(() => [
          p("div", _t, [
            p("div", St, [
              oe(p("input", {
                ref_key: "search",
                ref: i,
                "onUpdate:modelValue": h[1] || (h[1] = ($) => f.value = $),
                type: "search",
                class: "p-inputtext p-select-filter",
                "aria-label": `Search ${t.ariaLabel || t.placeholder || "options"}`,
                "aria-controls": r(x),
                "aria-activedescendant": P.value,
                onKeydown: _
              }, null, 40, wt), [
                [he, f.value]
              ])
            ]),
            p("ul", {
              id: r(x),
              class: "p-select-list kx-ps-options",
              role: "listbox",
              "aria-label": t.ariaLabel || t.placeholder || "Options"
            }, [
              (y(!0), b(z, null, de(C.value, ($) => (y(), b(z, {
                key: $.group
              }, [
                p("li", Et, H($.group), 1),
                (y(!0), b(z, null, de($.items, ({ item: v, index: g }) => (y(), b("li", {
                  id: `${r(x)}-${g}`,
                  key: v.id,
                  class: ve(["p-select-option kx-ps-option", { "p-select-option-selected": v.id === t.modelValue, "p-focus": g === d.value }]),
                  role: "option",
                  "aria-selected": v.id === t.modelValue,
                  onClick: (c) => M(v),
                  onMousemove: (c) => d.value = g
                }, [
                  L(r(R), {
                    icon: v.icon || "tabler:point",
                    class: "kx-ps-opt-ico",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"]),
                  p("span", Ot, [
                    p("span", Mt, H(v.title), 1),
                    v.subtitle ? (y(), b("span", At, H(v.subtitle), 1)) : T("", !0)
                  ])
                ], 42, $t))), 128))
              ], 64))), 128)),
              t.loading ? (y(), b("li", Lt, "Loading…")) : !E.value.length && !t.error ? (y(), b("li", It, "No matches")) : T("", !0)
            ], 8, Ct),
            t.error ? (y(), b("div", Pt, H(t.error), 1)) : T("", !0),
            t.more ? (y(), b("button", {
              key: 1,
              type: "button",
              class: "p-button p-button-secondary",
              "data-testid": "picker-more",
              disabled: t.loading || t.disabled,
              onClick: h[2] || (h[2] = ($) => l("more"))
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
  setup(t, { emit: s }) {
    const e = t, l = s;
    function a(i) {
      i && typeof i == "object" && l("update:config", i);
    }
    return (i, n) => (y(), b("div", jt, [
      p("div", Bt, [
        p("span", Rt, [
          L(r(R), {
            icon: e.selectedSink?.icon || "tabler:database",
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ]),
        n[2] || (n[2] = p("span", { class: "kx-stage-lbl" }, "Destination", -1))
      ]),
      L(Ht, {
        items: e.items,
        "model-value": e.sinkId,
        disabled: e.editing,
        placeholder: "Pick a destination…",
        "onUpdate:modelValue": n[0] || (n[0] = (f) => l("update:sinkId", f))
      }, null, 8, ["items", "model-value", "disabled"]),
      e.editing ? (y(), b("p", Nt, H(e.lockedHint), 1)) : T("", !0),
      e.selectedSink && !e.editing ? (y(), b(z, { key: 1 }, [
        e.selectedSink.description ? (y(), b("p", qt, H(e.selectedSink.description), 1)) : T("", !0),
        p("div", Vt, [
          L(se, {
            tag: e.configTag,
            schema: e.configSchema,
            config: e.config,
            meta: e.pickerMeta,
            provider: e.selectedSink.provider,
            attrs: { "source-context": e.sourceContext, "source-schema": e.sourceSchema, "return-route": "/automations" },
            onChange: a,
            onSelect: n[1] || (n[1] = (f) => l("binding", f))
          }, null, 8, ["tag", "schema", "config", "meta", "provider", "attrs"]),
          e.hasOptions ? (y(), b("div", Dt, [
            n[3] || (n[3] = p("span", { class: "kx-opts-lbl" }, "Options", -1)),
            L(se, {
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
function ke(t, s = "ports") {
  const e = ge(t);
  if (!e) return null;
  const l = [];
  for (const [C, E] of Object.entries(e))
    Ft(E) && l.push([C, E]);
  if (l.length === 0) return null;
  l.length > 1 && console.error(`${s}: port schema declares multiple picker fields`, l.map(([C]) => C));
  const [a, i] = l[0], n = typeof i.class == "string" ? i.class : "", f = typeof i.title == "string" ? i.title : "", d = typeof i.detail == "string" ? i.detail : "", x = typeof i.delete_endpoint == "string" ? i.delete_endpoint : "";
  return { key: a, tag: i.picker ?? "", threadClass: n, title: f, schema: { properties: { [a]: i } }, detail: d, deleteEndpoint: x };
}
function Wt(t, s = "ports") {
  const e = ge(t);
  if (!e) return null;
  const l = ke(t, s)?.key, a = {};
  for (const [i, n] of Object.entries(e))
    i !== l && (a[i] = n);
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
function Kt(t) {
  const s = J(t);
  return !!(s && s.properties && Object.keys(s.properties).length);
}
function G(t, s) {
  if (Object.is(t, s)) return !0;
  if (!t || !s || typeof t != "object" || typeof s != "object") return !1;
  if (Array.isArray(t) || Array.isArray(s))
    return Array.isArray(t) && Array.isArray(s) && t.length === s.length && t.every((i, n) => G(i, s[n]));
  const e = t, l = s, a = Object.keys(e);
  return a.length === Object.keys(l).length && a.every((i) => Object.hasOwn(l, i) && G(e[i], l[i]));
}
function Ut(t) {
  return typeof t == "number" && Number.isSafeInteger(t);
}
const Gt = "_portable_input";
function q(t) {
  return t && typeof t == "object" && !Array.isArray(t) ? t : null;
}
function pn(t, s, e) {
  const l = q(s.trigger.config), a = q(e.trigger.config);
  function i(f, d) {
    return f && Object.hasOwn(f, d) ? f[d] : t?.config_schema?.[d]?.default;
  }
  const n = s.trigger.source !== e.trigger.source;
  return Object.entries(t?.scope_narrowing?.fields ?? {}).some(([f, d]) => {
    const x = i(l, f), C = i(a, f);
    return d?.narrows_on_change === !0 ? n || !G(x, C) : d?.narrows_when !== void 0 && !G(x, d.narrows_when) && (n || G(C, d.narrows_when));
  });
}
function fn(t) {
  const s = q(t)?._context_revision;
  return Ut(s) && s >= 0 ? s : void 0;
}
function Jt(t) {
  const s = q(t);
  return s && typeof s.kind == "string" ? s : null;
}
function Yt(t) {
  return t === !0 ? !0 : void 0;
}
function ye(t) {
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
function mn(t) {
  const s = q(t), e = q(s?.[Gt]), l = q(e?.trigger), a = typeof e?.sink_port == "string" ? e.sink_port : "", i = Jt(e?.transform), n = s?.enabled;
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
  const s = t.managed, e = S(""), l = S(""), a = S({}), i = S(), n = S(!1), f = S(!0), d = S({ v: 2 }), x = S(!1), C = k(() => x.value && d.value.source ? {
    source: d.value.source,
    config: d.value.config || {},
    ...d.value.filter ? { filter: d.value.filter } : {}
  } : void 0), E = S(""), I = S(void 0), P = S(""), M = S(null), _ = S([]), u = S([]), h = k(() => {
    const o = d.value.source;
    return typeof o == "string" ? o : "";
  }), $ = k(() => _.value.filter((o) => o.id === h.value)), v = k(() => $.value[0] || null), g = k(() => u.value.find((o) => o.id === l.value) || null);
  function c() {
    s || (n.value = !1);
  }
  function O() {
    a.value = {}, i.value = void 0, n.value = !1;
  }
  function w(o) {
    const m = o ?? {};
    if (!m.spec || typeof m.spec != "object" || Array.isArray(m.spec)) return;
    const W = h.value;
    d.value = { ...m.spec }, x.value = m.valid === !0, E.value = typeof m.error == "string" ? m.error : "", m.output_schema !== void 0 && (I.value = m.output_schema), h.value !== W && c();
  }
  const A = S([]), V = S(void 0), Q = S(""), be = k(() => x.value && h.value ? JSON.stringify({ source: h.value, config: d.value.config ?? {}, limit: 1 }) : "");
  N(be, async (o, m, W) => {
    let K = !0;
    if (W(() => {
      K = !1;
    }), A.value = [], V.value = void 0, Q.value = "", !!o)
      try {
        const { data: j } = await te.post(
          "/api/v1/automations/source-samples",
          JSON.parse(o)
        );
        if (!K) return;
        if (j.success !== !0 || !Array.isArray(j.samples)) throw new Error(ne(j.error, "Could not read source samples."));
        A.value = j.samples, V.value = j.output_schema;
      } catch (j) {
        K && (Q.value = ne(j, "Could not read source samples."));
      }
  });
  const xe = k(() => JSON.stringify(A.value.map((o) => ({ payload: o })))), _e = k(() => {
    for (const o of $.value) {
      const m = o.reconcile;
      if (m && typeof m.pull_keys == "string" && m.pull_keys) return m;
    }
    return null;
  }), ie = k(() => !_e.value || !g.value || !$.value.some((m) => m.surface === "collection") ? !1 : !!(g.value.operations || {}).delete), Se = k(() => u.value.map((o) => ({
    id: o.id,
    title: o.title || o.name || o.id,
    icon: o.icon || "tabler:database",
    group: o.group || "Destinations",
    subtitle: o.description
  }))), D = k(() => ke(g.value, "SyncForm")), we = k(() => {
    if (D.value?.tag !== Qt) return;
    const o = String(g.value?.class || "");
    if (o)
      return { type: "thread", thread_class: o, title: D.value?.title ?? "", component: g.value?.component, delete_endpoint: D.value?.deleteEndpoint || "" };
  }), Ce = k(() => D.value?.tag || Xt), X = k(() => Wt(g.value, "SyncForm")), Ee = k(() => D.value?.schema ?? X.value), $e = k(() => !!D.value && Kt(X.value)), Oe = k(() => {
    if (!g.value) return !1;
    const o = D.value;
    if (o && g.value.config_schema?.[o.key]?.required) {
      const m = a.value[o.key];
      return m != null && m !== "" && (!Array.isArray(m) || m.length > 0);
    }
    return !0;
  }), ae = k(() => {
    if (V.value != null) return J(V.value);
    for (const o of $.value)
      if (o.output_schema != null) return J(o.output_schema);
    return null;
  }), re = k(() => J(i.value ?? g.value?.input_schema) ?? (g.value ? { properties: { content: { type: "string" } }, required: ["content"] } : null)), Me = k(() => {
    if (!h.value || !g.value) return null;
    const o = re.value;
    if (!o || !o.properties) return { needed: !1, reason: "Destination accepts the item as-is — no transform needed." };
    const m = new Set(Object.keys(ae.value?.properties || {})), W = /* @__PURE__ */ new Set(), K = /* @__PURE__ */ new Map(), j = g.value?.config_schema || {};
    for (const [B, De] of Object.entries(j)) {
      const U = De || {};
      if (typeof U.supplies != "string") continue;
      K.set(U.supplies, typeof U.title == "string" && U.title ? U.title : B);
      const ee = a.value[B];
      ee != null && ee !== "" && W.add(U.supplies);
    }
    const Z = (o.required || []).filter((B) => !m.has(B) && !W.has(B));
    if (Z.length === 0) return { needed: !1, reason: "Fields line up — pass through works." };
    const ue = s ? [] : Z.map((B) => K.get(B)).filter((B) => !!B), Ve = ue.length ? `, or fill ${ue.join(", ")} below` : "";
    return { needed: !0, reason: `Destination needs ${Z.join(", ")}, not in the source — map it with an Expression or LLM${Ve}.` };
  }), le = k(() => !!h.value && !!g.value), Ae = k(() => JSON.stringify(ae.value ?? {})), Le = k(() => JSON.stringify(re.value ?? {})), Ie = k(() => g.value?.input_shape ?? ""), Pe = k(() => {
    if (!le.value) return "";
    const o = v.value?.title || v.value?.name || "source", m = g.value?.title || g.value?.name || "destination";
    return `Map ${o} items into ${m} input.`;
  }), Te = k(() => M.value ? JSON.stringify(M.value) : "");
  function He(o) {
    ce(o.detail?.transform);
  }
  function ce(o) {
    const m = o;
    m && typeof m.kind == "string" && (M.value = m);
  }
  function je(o) {
    if (!o || typeof o != "object") return;
    const m = o;
    i.value = m.input_schema, ce(m.transform);
  }
  const Be = k(() => {
    if (!e.value.trim()) return "Name is required.";
    if (!x.value) return E.value || "Source is required.";
    if (!l.value) return "Destination is required.";
    if (!Oe.value) return "Destination configuration is required.";
    const o = M.value;
    return o ? o.kind === "expr" && !o.expr.trim() ? "Expression is required." : o.kind === "llm" && !o.prompt.trim() ? "Prompt is required." : o.kind === "code" && !o.code.trim() ? "Code is required." : "" : "Transform selection is required.";
  });
  async function Re() {
    try {
      const [o, m] = await Promise.all([
        te.get("/api/v1/automations/sources"),
        te.get("/api/v1/automations/sinks")
      ]);
      return _.value = o.data?.sources || [], u.value = m.data?.sinks || [], !s && u.value.length === 1 && (l.value = u.value[0].id), "";
    } catch (o) {
      return ne(o, "failed to load catalog");
    }
  }
  function Ne(o) {
    e.value = o.title, P.value = o.trigger, d.value = o.trigger, I.value = o.output_schema, M.value = o.transform, l.value = o.sink_port, a.value = o.sink_config, n.value = o.reconcile != null, f.value = o.enabled;
  }
  function qe() {
    return ye({
      // The trigger spec rides verbatim as input.trigger: the trigger service
      // validates and normalizes it server-side.
      title: e.value,
      trigger: d.value,
      sinkPort: l.value,
      sinkConfig: a.value,
      transform: M.value,
      outputSchema: I.value,
      reconcile: (s || ie.value) && n.value ? !0 : void 0,
      enabled: f.value
    });
  }
  return {
    managed: s,
    sourceContext: C,
    title: e,
    sinkId: l,
    sinkConfig: a,
    reconcileEnabled: n,
    triggerSeed: P,
    transform: M,
    sources: _,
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
    onSinkChange: O,
    onSinkBinding: je,
    loadCatalog: Re,
    seed: Ne,
    currentInput: qe
  };
}
const Zt = { class: "kx-field" }, en = { class: "kx-pipe" }, tn = { class: "kx-pipe-conn" }, nn = { class: "kx-pipe-conn" }, on = {
  key: 0,
  class: "kx-runopts"
}, sn = { class: "kx-field" }, an = { class: "kx-reconcile-check" }, rn = ["disabled"], ln = { class: "kx-field-hint" }, hn = /* @__PURE__ */ F({
  __name: "SyncPipeline",
  props: {
    form: {},
    destinationLocked: { type: Boolean },
    generationPolicy: {}
  },
  setup(t) {
    const s = t, e = s.form;
    return (l, a) => (y(), b(z, null, [
      p("label", Zt, [
        a[4] || (a[4] = p("span", { class: "kx-field-lbl" }, [
          Ye("Name "),
          p("span", {
            class: "kx-req",
            "aria-hidden": "true"
          }, "*")
        ], -1)),
        oe(p("input", {
          "onUpdate:modelValue": a[0] || (a[0] = (i) => r(e).title.value = i),
          "data-test": "pl-title",
          class: "kx-input",
          type: "text",
          placeholder: "Source to destination"
        }, null, 512), [
          [he, r(e).title.value]
        ])
      ]),
      p("div", en, [
        L(at, {
          icon: r(e).selectedSource.value?.icon || "tabler:plug",
          seed: r(e).triggerSeed.value,
          editing: r(e).managed,
          onChange: r(e).onTriggerChange
        }, null, 8, ["icon", "seed", "editing", "onChange"]),
        p("div", tn, [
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
          "generation-policy": s.generationPolicy,
          onTransformConfirmed: r(e).onAssistConfirmed
        }, null, 8, ["can-assist", "detected", "transform", "samples", "sample-error", "source-schema", "sink-schema", "input-shape", "hint", "value", "generation-policy", "onTransformConfirmed"]),
        p("div", nn, [
          L(r(R), {
            icon: "tabler:arrow-down",
            "aria-hidden": "true"
          })
        ]),
        L(zt, {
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
          "locked-hint": s.destinationLocked ? "Selected by the owning component." : r(fe),
          "onUpdate:sinkId": a[1] || (a[1] = (i) => {
            r(e).sinkId.value = i, r(e).onSinkChange();
          }),
          "onUpdate:config": a[2] || (a[2] = (i) => {
            r(e).sinkConfig.value = { ...r(e).sinkConfig.value, ...i };
          }),
          onBinding: r(e).onSinkBinding
        }, null, 8, ["items", "sink-id", "editing", "selected-sink", "config-tag", "config-schema", "picker-meta", "config", "source-context", "source-schema", "has-options", "options-schema", "locked-hint", "onBinding"])
      ]),
      r(e).supportsReconcile.value || r(e).managed && r(e).reconcileEnabled.value ? (y(), b("div", on, [
        p("div", sn, [
          p("label", an, [
            oe(p("input", {
              "onUpdate:modelValue": a[3] || (a[3] = (i) => r(e).reconcileEnabled.value = i),
              class: "kx-check",
              type: "checkbox",
              disabled: r(e).managed
            }, null, 8, rn), [
              [Qe, r(e).reconcileEnabled.value]
            ]),
            a[5] || (a[5] = p("span", null, "Reconcile deleted source items", -1))
          ]),
          p("span", ln, H(r(e).managed ? r(fe) : "Periodically compares source keys with this sync’s owned destinations and removes items that disappeared from the source."), 1)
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
//# sourceMappingURL=SyncPipeline.vue_vue_type_script_setup_true_lang-CerQ1ROy.js.map
