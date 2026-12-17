import { defineComponent as F, ref as S, onMounted as Ye, watch as N, onBeforeUnmount as ye, openBlock as g, createElementBlock as b, createElementVNode as m, nextTick as Z, createVNode as T, unref as a, Fragment as z, normalizeClass as be, toDisplayString as P, createCommentVNode as I, createBlock as xe, resolveDynamicComponent as Qe, normalizeStyle as Xe, renderSlot as Ze, useId as et, computed as y, withDirectives as G, createTextVNode as Q, withCtx as tt, vModelText as _e, renderList as ve, vModelCheckbox as nt } from "vue";
import { Icon as B } from "@iconify/vue";
import { loadByTagName as st, api as oe } from "@wippy-fe/proxy";
function ie(t, n) {
  if (t && typeof t == "object") {
    const e = t, r = e.response?.data?.error;
    if (typeof r == "string") return r;
    if (r && typeof r == "object" && typeof r.message == "string")
      return r.message;
    if (typeof e.message == "string" && e.message) return e.message;
  }
  return n;
}
const ot = { class: "kx-wcmount" }, it = {
  key: 0,
  class: "kx-wcmount-fail",
  role: "alert"
}, le = /* @__PURE__ */ F({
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
  setup(t, { emit: n }) {
    const e = t, r = n, l = S(null), i = S(!1);
    let o = null, p = 0;
    const u = /* @__PURE__ */ new Set();
    function _(c) {
      c.composedPath()[0] === o && (c.stopPropagation(), r("change", c.detail));
    }
    function O(c) {
      return c.composedPath()[0] !== o ? !1 : (c.stopPropagation(), !0);
    }
    function C(c) {
      O(c) && r("select", c.detail);
    }
    function L(c) {
      O(c) && r("created", c.detail);
    }
    function H(c) {
      O(c) && r("close", c.detail);
    }
    function A(c) {
      O(c) && r("error", c.detail);
    }
    function x(c) {
      if (typeof c == "string") return c;
      try {
        return JSON.stringify(c ?? {});
      } catch {
        return null;
      }
    }
    function d() {
      if (!o) return;
      const c = x(e.config);
      if (c !== null && o.setAttribute("config", c), e.schema !== void 0 && e.schema !== null) {
        const w = x(e.schema);
        w !== null && o.setAttribute("schema", w);
      }
      if (e.meta !== void 0 && e.meta !== null) {
        const w = x(e.meta);
        w !== null && o.setAttribute("meta", w);
      }
      e.provider && o.setAttribute("provider", e.provider), e.label && o.setAttribute("label", e.label);
      const $ = e.attrs || {};
      for (const w of [...u])
        (!(w in $) || $[w] == null) && (o.removeAttribute(w), u.delete(w));
      for (const [w, M] of Object.entries($)) {
        if (M == null) continue;
        const D = typeof M == "object" ? x(M) : String(M);
        D !== null && (o.setAttribute(w, D), u.add(w));
      }
    }
    function k(c = o) {
      c && (c.removeEventListener("config-changed", _), c.removeEventListener("change", _), c.removeEventListener("select", C), c.removeEventListener("created", L), c.removeEventListener("close", H), c.removeEventListener("error", A), c === o && (o = null), u.clear());
    }
    async function E(c) {
      if (!customElements.get(c))
        try {
          await st(c, { timeoutMs: 8e3 });
        } catch {
        }
    }
    async function v() {
      const c = ++p, $ = l.value, w = e.tag;
      if (i.value = !1, !!$ && (k(), $.innerHTML = "", !!w))
        try {
          if (await E(w), c !== p || l.value !== $ || e.tag !== w) return;
          const M = document.createElement(w);
          M.classList.add("kx-wcmount-surface"), o = M, d(), M.addEventListener("config-changed", _), M.addEventListener("change", _), M.addEventListener("select", C), M.addEventListener("created", L), M.addEventListener("close", H), M.addEventListener("error", A), M.style.display = "block", $.appendChild(M), i.value = !customElements.get(w);
        } catch {
          c === p && (i.value = !0);
        }
    }
    async function h() {
      i.value = !1, await Z(), await v();
    }
    return Ye(v), N(() => e.tag, v), N(() => [e.config, e.schema, e.meta, e.provider, e.label, e.attrs], d, { deep: !0 }), ye(() => {
      p += 1, k();
    }), (c, $) => (g(), b("div", ot, [
      i.value ? (g(), b("div", it, [
        $[0] || ($[0] = m("span", null, "This setup panel couldn’t load.", -1)),
        m("button", {
          type: "button",
          onClick: h
        }, "Try again")
      ])) : (g(), b("div", {
        key: 1,
        ref_key: "host",
        ref: l
      }, null, 512))
    ]));
  }
}), at = { class: "kx-stage" }, rt = { class: "kx-stage-head" }, lt = { class: "kx-stage-ico" }, ct = {
  class: "kx-stage-cfg",
  "data-test": "pl-trigger"
}, ut = "kickside-trigger-config", dt = /* @__PURE__ */ F({
  __name: "SyncCreateSource",
  props: {
    icon: {},
    seed: {},
    editing: { type: Boolean }
  },
  emits: ["change"],
  setup(t, { emit: n }) {
    const e = t, r = n;
    function l(i) {
      r("change", i);
    }
    return (i, o) => (g(), b("div", at, [
      m("div", rt, [
        m("span", lt, [
          T(a(B), {
            icon: e.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ]),
        o[0] || (o[0] = m("span", { class: "kx-stage-lbl" }, "Source", -1))
      ]),
      m("div", ct, [
        T(le, {
          tag: ut,
          attrs: { allowed: "source", reconfigure: e.editing ? "true" : null, value: e.seed },
          onChange: l
        }, null, 8, ["attrs"])
      ])
    ]));
  }
}), pt = { class: "kx-stage kx-stage-mid" }, ft = { class: "kx-stage-head" }, mt = { class: "kx-stage-ico" }, vt = {
  key: 0,
  class: "kx-stage-desc",
  "data-test": "pl-transform-hint"
}, ht = {
  key: 1,
  class: "kx-stage-desc",
  role: "alert"
}, gt = "kickside-transform-assist", kt = /* @__PURE__ */ F({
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
  setup(t, { emit: n }) {
    const e = t, r = n;
    function l(i) {
      r("transform-confirmed", i);
    }
    return (i, o) => (g(), b("div", pt, [
      m("div", ft, [
        m("span", mt, [
          T(a(B), {
            icon: "tabler:transform",
            "aria-hidden": "true"
          })
        ]),
        o[0] || (o[0] = m("span", { class: "kx-stage-lbl" }, "Transform", -1))
      ]),
      e.canAssist ? (g(), b(z, { key: 1 }, [
        e.detected && (!e.transform || e.transform.kind === "none") ? (g(), b("div", {
          key: 0,
          class: be(["kx-detect", e.detected.needed && "kx-detect-warn"])
        }, [
          T(a(B), {
            icon: e.detected.needed ? "tabler:alert-triangle" : "tabler:circle-check",
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          m("span", null, P(e.detected.reason), 1)
        ], 2)) : I("", !0),
        e.sampleError ? (g(), b("p", ht, P(e.sampleError), 1)) : I("", !0),
        (g(), xe(Qe(gt), {
          "data-test": "pl-transform",
          samples: e.samples,
          "source-schema": e.sourceSchema,
          "sink-schema": e.sinkSchema,
          "input-shape": e.inputShape,
          hint: e.hint,
          value: e.value,
          "generation-policy": e.generationPolicy,
          onTransformConfirmed: l
        }, null, 40, ["samples", "source-schema", "sink-schema", "input-shape", "hint", "value", "generation-policy"]))
      ], 64)) : (g(), b("p", vt, "Pick a source and destination to define the transform."))
    ]));
  }
}), J = "data-kx-cut-title";
function yt(t) {
  return t.scrollWidth > t.clientWidth + 1 ? !0 : t.scrollHeight > t.clientHeight + 1;
}
function ae(t, n) {
  const e = (n ?? t.textContent ?? "").replace(/\s+/g, " ").trim();
  if (e && yt(t))
    t.hasAttribute(J) || t.setAttribute(J, t.getAttribute("title") ?? ""), t.setAttribute("title", e);
  else if (t.hasAttribute(J)) {
    const r = t.getAttribute(J) ?? "";
    r ? t.setAttribute("title", r) : t.removeAttribute("title"), t.removeAttribute(J);
  }
}
const re = {
  mounted(t, n) {
    const e = { observer: null, text: n.value };
    t.__kxCut = e, typeof ResizeObserver < "u" && (e.observer = new ResizeObserver(() => ae(t, e.text)), e.observer.observe(t)), ae(t, e.text);
  },
  updated(t, n) {
    const e = t.__kxCut;
    e && (e.text = n.value), ae(t, n.value);
  },
  unmounted(t) {
    t.__kxCut?.observer?.disconnect(), delete t.__kxCut;
  }
}, bt = 2e3;
function he(t) {
  const n = t.margin ?? 8, e = t.gap ?? 4, r = Math.max(0, t.viewportWidth), l = Math.max(0, t.viewportHeight), i = Math.max(0, r - n * 2), o = Math.min(Math.max(0, t.requestedWidth), i), p = t.align === "right" ? t.anchor.right - o : t.anchor.left, u = Math.max(n, Math.min(p, r - n - o)), _ = Math.max(0, l - t.anchor.bottom - e - n), O = Math.max(0, t.anchor.top - e - n), C = _ < t.requestedMaxHeight && O > _ ? "above" : "below", L = C === "above" ? O : _, H = Math.round(Math.min(Math.max(0, t.requestedMaxHeight), L)), A = Math.min(Math.max(0, t.panelHeight ?? H), H), x = C === "above" ? t.anchor.top - e - A : t.anchor.bottom + e, d = t.containingBlockOrigin ?? { left: 0, top: 0 };
  return {
    left: Math.round(u - d.left),
    width: Math.round(o),
    maxHeight: H,
    side: C,
    top: Math.round(x - d.top)
  };
}
const xt = /* @__PURE__ */ F({
  __name: "AnchoredPanel",
  props: {
    open: { type: Boolean },
    anchor: {},
    align: { default: "left" },
    width: { default: "anchor" },
    minWidth: { default: 0 },
    maxHeight: { default: 340 },
    gap: { default: 4 },
    zIndex: { default: bt }
  },
  emits: ["update:open"],
  setup(t, { emit: n }) {
    const e = t, r = n, l = S(null), i = S({ position: "fixed", visibility: "hidden" });
    function o() {
      const x = e.anchor, d = l.value;
      if (!x || !d) return;
      const k = x instanceof HTMLElement ? x.getBoundingClientRect() : new DOMRect(x.x, x.y, 0, 0), E = e.width === "anchor" ? Math.max(e.minWidth, k.width) : Math.max(e.minWidth, e.width), v = {
        anchor: k,
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
        requestedWidth: E,
        requestedMaxHeight: e.maxHeight,
        align: e.align,
        gap: e.gap
      }, h = he(v);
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
      const c = d.getBoundingClientRect(), $ = he({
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
    function _() {
      u || !e.open || (u = !0, requestAnimationFrame(() => {
        u = !1, e.open && o();
      }));
    }
    function O() {
      typeof ResizeObserver > "u" || (p = new ResizeObserver(_), l.value && p.observe(l.value), e.anchor instanceof HTMLElement && p.observe(e.anchor));
    }
    function C() {
      p?.disconnect(), p = null, u = !1;
    }
    N(() => e.open, async (x) => {
      C(), x && (i.value = { position: "fixed", visibility: "hidden" }, await Z(), o(), O());
    }, { immediate: !0 });
    function L(x) {
      if (!e.open) return;
      const d = x.composedPath();
      l.value && d.includes(l.value) || e.anchor instanceof HTMLElement && d.includes(e.anchor) || r("update:open", !1);
    }
    function H(x) {
      !e.open || x.key !== "Escape" || (x.preventDefault(), x.stopImmediatePropagation(), r("update:open", !1));
    }
    function A() {
      e.open && o();
    }
    return document.addEventListener("click", L), document.addEventListener("keydown", H, !0), window.addEventListener("resize", A), window.addEventListener("scroll", A, !0), ye(() => {
      C(), document.removeEventListener("click", L), document.removeEventListener("keydown", H, !0), window.removeEventListener("resize", A), window.removeEventListener("scroll", A, !0);
    }), (x, d) => t.open ? (g(), b("div", {
      key: 0,
      ref_key: "panel",
      ref: l,
      class: "anchored-panel",
      style: Xe(i.value)
    }, [
      Ze(x.$slots, "default")
    ], 4)) : I("", !0);
  }
}), _t = ["aria-expanded", "aria-controls", "aria-label", "disabled"], St = { class: "p-select-label" }, wt = {
  key: 0,
  class: "kx-ps-val"
}, Ct = { class: "kx-ps-val-label kx-cut" }, Et = {
  key: 1,
  class: "kx-ps-ph"
}, $t = { class: "p-select-dropdown" }, At = { class: "p-select-overlay kx-ps-panel" }, Ot = { class: "p-select-header" }, Mt = ["aria-label", "aria-controls", "aria-activedescendant"], Lt = ["id", "aria-label"], Tt = {
  class: "p-select-option-group",
  role: "presentation"
}, Ht = ["id", "aria-selected", "onClick", "onMousemove"], It = { class: "kx-ps-opt-body" }, Pt = { class: "kx-ps-opt-title kx-cut" }, jt = {
  key: 0,
  class: "kx-ps-opt-sub kx-cut"
}, Rt = {
  key: 0,
  class: "p-select-empty-message",
  role: "status"
}, Bt = {
  key: 1,
  class: "p-select-empty-message",
  role: "presentation"
}, Nt = {
  key: 0,
  class: "p-select-empty-message",
  role: "alert"
}, qt = ["disabled"], Dt = /* @__PURE__ */ F({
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
  setup(t, { emit: n }) {
    const e = t, r = n, l = S(null), i = S(null), o = S(!1), p = S(""), u = S(0), _ = et(), O = y(() => {
      const d = p.value.trim().toLowerCase(), k = /* @__PURE__ */ new Map();
      for (const v of e.items) {
        if (!e.remote && d && ![v.title, v.subtitle, v.id, v.group].some(($) => $?.toLowerCase().includes(d))) continue;
        const h = v.group || "Other", c = k.get(h);
        c ? c.push(v) : k.set(h, [v]);
      }
      let E = 0;
      return [...k.entries()].sort((v, h) => v[0].localeCompare(h[0])).map(([v, h]) => ({ group: v, items: h.map((c) => ({ item: c, index: E++ })) }));
    }), C = y(() => O.value.flatMap((d) => d.items)), L = y(() => e.items.find((d) => d.id === e.modelValue)), H = y(() => C.value[u.value] ? `${_}-${u.value}` : void 0);
    N(p, () => {
      u.value = 0;
    }), N([o, p], ([d, k]) => {
      d && e.remote && r("search", k);
    }), N(() => e.disabled, (d) => {
      d && (o.value = !1);
    }), N(o, async (d) => {
      if (!d) {
        l.value?.focus();
        return;
      }
      p.value = "", u.value = Math.max(0, C.value.findIndex(({ item: k }) => k.id === e.modelValue)), await Z(), i.value?.focus();
    });
    function A(d) {
      e.disabled || e.loading || (r("update:modelValue", d.id), o.value = !1);
    }
    async function x(d) {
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
        v && A(v.item);
        return;
      }
      const k = C.value.length - 1;
      u.value = d.key === "Home" ? 0 : d.key === "End" ? k : Math.max(0, Math.min(k, u.value + (d.key === "ArrowDown" ? 1 : -1))), await Z(), l.value?.getRootNode()?.querySelector(`[id="${H.value}"]`)?.scrollIntoView({ block: "nearest" });
    }
    return (d, k) => (g(), b(z, null, [
      m("button", {
        ref_key: "anchor",
        ref: l,
        type: "button",
        class: "kx-ps p-select",
        role: "combobox",
        "aria-haspopup": "listbox",
        "aria-expanded": o.value,
        "aria-controls": a(_),
        "aria-label": t.ariaLabel,
        disabled: t.disabled,
        onClick: k[0] || (k[0] = (E) => o.value = !o.value),
        onKeydown: x
      }, [
        m("span", St, [
          L.value ? (g(), b("span", wt, [
            T(a(B), {
              icon: L.value.icon || "tabler:point",
              class: "kx-ps-val-ico",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            G((g(), b("span", Ct, [
              Q(P(L.value.title), 1)
            ])), [
              [a(re)]
            ])
          ])) : (g(), b("span", Et, P(t.placeholder || "Select…"), 1))
        ]),
        m("span", $t, [
          T(a(B), {
            icon: "tabler:chevron-down",
            "aria-hidden": "true"
          })
        ])
      ], 40, _t),
      T(xt, {
        open: o.value,
        "onUpdate:open": k[3] || (k[3] = (E) => o.value = E),
        anchor: l.value
      }, {
        default: tt(() => [
          m("div", At, [
            m("div", Ot, [
              G(m("input", {
                ref_key: "search",
                ref: i,
                "onUpdate:modelValue": k[1] || (k[1] = (E) => p.value = E),
                type: "search",
                class: "p-inputtext p-select-filter",
                "aria-label": `Search ${t.ariaLabel || t.placeholder || "options"}`,
                "aria-controls": a(_),
                "aria-activedescendant": H.value,
                onKeydown: x
              }, null, 40, Mt), [
                [_e, p.value]
              ])
            ]),
            m("ul", {
              id: a(_),
              class: "p-select-list kx-ps-options",
              role: "listbox",
              "aria-label": t.ariaLabel || t.placeholder || "Options"
            }, [
              (g(!0), b(z, null, ve(O.value, (E) => (g(), b(z, {
                key: E.group
              }, [
                m("li", Tt, P(E.group), 1),
                (g(!0), b(z, null, ve(E.items, ({ item: v, index: h }) => (g(), b("li", {
                  id: `${a(_)}-${h}`,
                  key: v.id,
                  class: be(["p-select-option kx-ps-option", { "p-select-option-selected": v.id === t.modelValue, "p-focus": h === u.value }]),
                  role: "option",
                  "aria-selected": v.id === t.modelValue,
                  onClick: (c) => A(v),
                  onMousemove: (c) => u.value = h
                }, [
                  T(a(B), {
                    icon: v.icon || "tabler:point",
                    class: "kx-ps-opt-ico",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"]),
                  m("span", It, [
                    G((g(), b("span", Pt, [
                      Q(P(v.title), 1)
                    ])), [
                      [a(re)]
                    ]),
                    v.subtitle ? G((g(), b("span", jt, [
                      Q(P(v.subtitle), 1)
                    ])), [
                      [a(re)]
                    ]) : I("", !0)
                  ])
                ], 42, Ht))), 128))
              ], 64))), 128)),
              t.loading ? (g(), b("li", Rt, "Loading…")) : !C.value.length && !t.error ? (g(), b("li", Bt, "No matches")) : I("", !0)
            ], 8, Lt),
            t.error ? (g(), b("div", Nt, P(t.error), 1)) : I("", !0),
            t.more ? (g(), b("button", {
              key: 1,
              type: "button",
              class: "p-button p-button-secondary",
              "data-testid": "picker-more",
              disabled: t.loading || t.disabled,
              onClick: k[2] || (k[2] = (E) => r("more"))
            }, "Load more", 8, qt)) : I("", !0)
          ])
        ]),
        _: 1
      }, 8, ["open", "anchor"])
    ], 64));
  }
}), Vt = { class: "kx-stage" }, zt = { class: "kx-stage-head" }, Ft = { class: "kx-stage-ico" }, Wt = {
  key: 0,
  class: "kx-stage-desc"
}, Kt = {
  key: 0,
  class: "kx-stage-desc"
}, Ut = {
  key: 1,
  class: "kx-stage-cfg"
}, Gt = {
  key: 1,
  class: "kx-stage-opts"
}, Jt = /* @__PURE__ */ F({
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
  setup(t, { emit: n }) {
    const e = t, r = n, l = y(() => e.editing ? e.editorsSchema : e.hasOptions ? e.optionsSchema : null);
    function i(o) {
      o && typeof o == "object" && r("update:config", o);
    }
    return (o, p) => (g(), b("div", Vt, [
      m("div", zt, [
        m("span", Ft, [
          T(a(B), {
            icon: e.selectedSink?.icon || "tabler:database",
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ]),
        p[2] || (p[2] = m("span", { class: "kx-stage-lbl" }, "Destination", -1))
      ]),
      T(Dt, {
        items: e.items,
        "model-value": e.sinkId,
        disabled: e.editing,
        placeholder: "Pick a destination…",
        "onUpdate:modelValue": p[0] || (p[0] = (u) => r("update:sinkId", u))
      }, null, 8, ["items", "model-value", "disabled"]),
      e.editing ? (g(), b("p", Wt, P(e.lockedHint), 1)) : I("", !0),
      e.selectedSink ? (g(), b(z, { key: 1 }, [
        !e.editing && e.selectedSink.description ? (g(), b("p", Kt, P(e.selectedSink.description), 1)) : I("", !0),
        !e.editing || l.value ? (g(), b("div", Ut, [
          e.editing ? I("", !0) : (g(), xe(le, {
            key: 0,
            tag: e.configTag,
            schema: e.configSchema,
            config: e.config,
            meta: e.pickerMeta,
            provider: e.selectedSink.provider,
            attrs: { "source-context": e.sourceContext, "source-schema": e.sourceSchema, "return-route": "/automations" },
            onChange: i,
            onSelect: p[1] || (p[1] = (u) => r("binding", u))
          }, null, 8, ["tag", "schema", "config", "meta", "provider", "attrs"])),
          l.value ? (g(), b("div", Gt, [
            p[3] || (p[3] = m("span", { class: "kx-opts-lbl" }, "Options", -1)),
            T(le, {
              tag: "wc-schema-form",
              schema: l.value,
              config: e.config,
              provider: e.selectedSink.provider,
              onChange: i
            }, null, 8, ["schema", "config", "provider"])
          ])) : I("", !0)
        ])) : I("", !0)
      ], 64)) : I("", !0)
    ]));
  }
});
function Yt(t) {
  return !!(t && t.role !== "editor" && typeof t.picker == "string" && t.picker && t.picker !== "wc-schema-form");
}
function Se(t) {
  return t?.config_schema;
}
function we(t, n = "ports") {
  const e = Se(t);
  if (!e) return null;
  const r = [];
  for (const [C, L] of Object.entries(e))
    Yt(L) && r.push([C, L]);
  if (r.length === 0) return null;
  r.length > 1 && console.error(`${n}: port schema declares multiple picker fields`, r.map(([C]) => C));
  const [l, i] = r[0], o = typeof i.class == "string" ? i.class : "", p = typeof i.title == "string" ? i.title : "", u = typeof i.label == "string" ? i.label : void 0, _ = typeof i.detail == "string" ? i.detail : "", O = typeof i.delete_endpoint == "string" ? i.delete_endpoint : "";
  return {
    key: l,
    tag: i.picker ?? "",
    threadClass: o,
    required: i.required !== !1,
    title: p,
    label: u,
    schema: { properties: { [l]: i } },
    detail: _,
    deleteEndpoint: O
  };
}
function ge(t, n = "ports", e = !1) {
  const r = Se(t);
  if (!r) return null;
  const l = e ? void 0 : we(t, n)?.key, i = {};
  for (const [o, p] of Object.entries(r))
    o !== l && (!e || p?.role === "editor") && (i[o] = p);
  return Object.keys(i).length ? { type: "object", properties: i } : null;
}
function X(t) {
  if (!t) return null;
  if (typeof t == "string")
    try {
      return JSON.parse(t);
    } catch {
      return null;
    }
  return t;
}
function Qt(t) {
  const n = X(t);
  return !!(n && n.properties && Object.keys(n.properties).length);
}
function Y(t, n) {
  if (Object.is(t, n)) return !0;
  if (!t || !n || typeof t != "object" || typeof n != "object") return !1;
  if (Array.isArray(t) || Array.isArray(n))
    return Array.isArray(t) && Array.isArray(n) && t.length === n.length && t.every((i, o) => Y(i, n[o]));
  const e = t, r = n, l = Object.keys(e);
  return l.length === Object.keys(r).length && l.every((i) => Object.hasOwn(r, i) && Y(e[i], r[i]));
}
function Xt(t) {
  return typeof t == "number" && Number.isSafeInteger(t);
}
const Zt = "_portable_input";
function q(t) {
  return t && typeof t == "object" && !Array.isArray(t) ? t : null;
}
function gn(t, n, e) {
  const r = q(n.trigger.config), l = q(e.trigger.config);
  function i(p, u) {
    return p && Object.hasOwn(p, u) ? p[u] : t?.config_schema?.[u]?.default;
  }
  const o = n.trigger.source !== e.trigger.source;
  return Object.entries(t?.scope_narrowing?.fields ?? {}).some(([p, u]) => {
    const _ = i(r, p), O = i(l, p);
    return u?.narrows_on_change === !0 ? o || !Y(_, O) : u?.narrows_when !== void 0 && !Y(_, u.narrows_when) && (o || Y(O, u.narrows_when));
  });
}
function kn(t) {
  const n = q(t)?._context_revision;
  return Xt(n) && n >= 0 ? n : void 0;
}
function en(t) {
  const n = q(t);
  return n && typeof n.kind == "string" ? n : null;
}
function tn(t) {
  return t === !0 ? !0 : void 0;
}
function Ce(t) {
  if (!t.transform) throw new Error("transform selection is required");
  const n = {
    title: t.title.trim(),
    trigger: t.trigger,
    sink_port: t.sinkPort,
    sink_config: t.sinkConfig,
    transform: t.transform,
    enabled: t.enabled
  };
  return t.reconcile && (n.reconcile = t.reconcile), t.outputSchema !== void 0 && (n.output_schema = t.outputSchema), n;
}
function yn(t) {
  const n = q(t), e = q(n?.[Zt]), r = q(e?.trigger), l = typeof e?.sink_port == "string" ? e.sink_port : "", i = en(e?.transform), o = n?.enabled;
  return !e || !r || !l || !i || typeof o != "boolean" ? null : Ce({
    title: typeof e.title == "string" ? e.title : "",
    trigger: r,
    sinkPort: l,
    sinkConfig: q(e.sink_config) ?? {},
    transform: i,
    outputSchema: e.output_schema,
    reconcile: tn(e.reconcile),
    enabled: o
  });
}
const nn = "wc-component-picker", sn = "wc-schema-form", ke = "Locked after install — reinstall the data sync to change it.";
function bn(t) {
  const n = t.managed, e = S(""), r = S(""), l = S({}), i = S(), o = S(!1), p = S(!0), u = S({ v: 2 }), _ = S(!1), O = y(() => _.value && u.value.source ? {
    source: u.value.source,
    config: u.value.config || {},
    ...u.value.filter ? { filter: u.value.filter } : {}
  } : void 0), C = S(""), L = S(void 0), H = S(""), A = S(null), x = S([]), d = S([]), k = y(() => {
    const s = u.value.source;
    return typeof s == "string" ? s : "";
  }), E = y(() => x.value.filter((s) => s.id === k.value)), v = y(() => E.value[0] || null), h = y(() => d.value.find((s) => s.id === r.value) || null);
  function c() {
    n || (o.value = !1);
  }
  function $() {
    l.value = {}, i.value = void 0, o.value = !1;
  }
  function w(s) {
    const f = s ?? {};
    if (!f.spec || typeof f.spec != "object" || Array.isArray(f.spec)) return;
    const W = k.value;
    u.value = { ...f.spec }, _.value = f.valid === !0, C.value = typeof f.error == "string" ? f.error : "", f.output_schema !== void 0 && (L.value = f.output_schema), k.value !== W && c();
  }
  const M = S([]), D = S(void 0), ee = S(""), Ee = y(() => _.value && k.value ? JSON.stringify({ source: k.value, config: u.value.config ?? {}, limit: 1 }) : "");
  N(Ee, async (s, f, W) => {
    let K = !0;
    if (W(() => {
      K = !1;
    }), M.value = [], D.value = void 0, ee.value = "", !!s)
      try {
        const { data: j } = await oe.post(
          "/api/v1/automations/source-samples",
          JSON.parse(s)
        );
        if (!K) return;
        if (j.success !== !0 || !Array.isArray(j.samples)) throw new Error(ie(j.error, "Could not read source samples."));
        M.value = j.samples, D.value = j.output_schema;
      } catch (j) {
        K && (ee.value = ie(j, "Could not read source samples."));
      }
  });
  const $e = y(() => JSON.stringify(M.value.map((s) => ({ payload: s })))), Ae = y(() => {
    for (const s of E.value) {
      const f = s.reconcile;
      if (f && typeof f.pull_keys == "string" && f.pull_keys) return f;
    }
    return null;
  }), ce = y(() => !Ae.value || !h.value || !E.value.some((f) => f.surface === "collection") ? !1 : !!(h.value.operations || {}).delete), Oe = y(() => d.value.map((s) => ({
    id: s.id,
    title: s.title || s.name || s.id,
    icon: s.icon || "tabler:database",
    group: s.group || "Destinations",
    subtitle: s.description
  }))), V = y(() => we(h.value, "SyncForm")), Me = y(() => {
    if (V.value?.tag !== nn) return;
    const s = String(h.value?.class || "");
    if (s)
      return { type: "thread", thread_class: s, title: V.value?.title ?? "", component: h.value?.component, delete_endpoint: V.value?.deleteEndpoint || "" };
  }), Le = y(() => V.value?.tag || sn), te = y(() => ge(h.value, "SyncForm")), Te = y(() => V.value?.schema ?? te.value), He = y(() => !!V.value && Qt(te.value)), Ie = y(() => ge(h.value, "SyncForm", !0)), Pe = y(() => {
    if (!h.value) return !1;
    const s = V.value;
    if (s && h.value.config_schema?.[s.key]?.required) {
      const f = l.value[s.key];
      return f != null && f !== "" && (!Array.isArray(f) || f.length > 0);
    }
    return !0;
  }), ue = y(() => {
    if (D.value != null) return X(D.value);
    for (const s of E.value)
      if (s.output_schema != null) return X(s.output_schema);
    return null;
  }), de = y(() => X(i.value ?? h.value?.input_schema) ?? (h.value ? { properties: { content: { type: "string" } }, required: ["content"] } : null)), je = y(() => {
    if (!k.value || !h.value) return null;
    const s = de.value;
    if (!s || !s.properties) return { needed: !1, reason: "Destination accepts the item as-is — no transform needed." };
    const f = new Set(Object.keys(ue.value?.properties || {})), W = /* @__PURE__ */ new Set(), K = /* @__PURE__ */ new Map(), j = h.value?.config_schema || {};
    for (const [R, Je] of Object.entries(j)) {
      const U = Je || {};
      if (typeof U.supplies != "string") continue;
      K.set(U.supplies, typeof U.title == "string" && U.title ? U.title : R);
      const se = l.value[R];
      se != null && se !== "" && W.add(U.supplies);
    }
    const ne = (s.required || []).filter((R) => !f.has(R) && !W.has(R));
    if (ne.length === 0) return { needed: !1, reason: "Fields line up — pass through works." };
    const me = n ? [] : ne.map((R) => K.get(R)).filter((R) => !!R), Ge = me.length ? `, or fill ${me.join(", ")} below` : "";
    return { needed: !0, reason: `Destination needs ${ne.join(", ")}, not in the source — map it with an Expression or LLM${Ge}.` };
  }), pe = y(() => !!k.value && !!h.value), Re = y(() => JSON.stringify(ue.value ?? {})), Be = y(() => JSON.stringify(de.value ?? {})), Ne = y(() => h.value?.input_shape ?? ""), qe = y(() => {
    if (!pe.value) return "";
    const s = v.value?.title || v.value?.name || "source", f = h.value?.title || h.value?.name || "destination";
    return `Map ${s} items into ${f} input.`;
  }), De = y(() => A.value ? JSON.stringify(A.value) : "");
  function Ve(s) {
    fe(s.detail?.transform);
  }
  function fe(s) {
    const f = s;
    f && typeof f.kind == "string" && (A.value = f);
  }
  function ze(s) {
    if (!s || typeof s != "object") return;
    const f = s;
    i.value = f.input_schema, fe(f.transform);
  }
  const Fe = y(() => {
    if (!e.value.trim()) return "Name is required.";
    if (!_.value) return C.value || "Source is required.";
    if (!r.value) return "Destination is required.";
    if (!Pe.value) return "Destination configuration is required.";
    const s = A.value;
    return s ? s.kind === "expr" && !s.expr.trim() ? "Expression is required." : s.kind === "llm" && !s.prompt.trim() ? "Prompt is required." : s.kind === "code" && !s.code.trim() ? "Code is required." : "" : "Transform selection is required.";
  });
  async function We() {
    try {
      const [s, f] = await Promise.all([
        oe.get("/api/v1/automations/sources"),
        oe.get("/api/v1/automations/sinks")
      ]);
      return x.value = s.data?.sources || [], d.value = f.data?.sinks || [], !n && d.value.length === 1 && (r.value = d.value[0].id), "";
    } catch (s) {
      return ie(s, "failed to load catalog");
    }
  }
  function Ke(s) {
    e.value = s.title, H.value = s.trigger, u.value = s.trigger, L.value = s.output_schema, A.value = s.transform, r.value = s.sink_port, l.value = s.sink_config, o.value = s.reconcile != null, p.value = s.enabled;
  }
  function Ue() {
    return Ce({
      // The trigger spec rides verbatim as input.trigger: the trigger service
      // validates and normalizes it server-side.
      title: e.value,
      trigger: u.value,
      sinkPort: r.value,
      sinkConfig: l.value,
      transform: A.value,
      outputSchema: L.value,
      reconcile: (n || ce.value) && o.value ? !0 : void 0,
      enabled: p.value
    });
  }
  return {
    managed: n,
    sourceContext: O,
    title: e,
    sinkId: r,
    sinkConfig: l,
    reconcileEnabled: o,
    triggerSeed: H,
    transform: A,
    sources: x,
    sinks: d,
    selectedSource: v,
    selectedSink: h,
    supportsReconcile: ce,
    sinkItems: Oe,
    sinkPickerMeta: Me,
    sinkConfigTag: Le,
    sinkConfigSchema: Te,
    sinkOptionsSchema: te,
    sinkHasOptions: He,
    sinkEditorsSchema: Ie,
    transformDetected: je,
    canAssist: pe,
    assistSourceSchema: Re,
    assistSinkSchema: Be,
    assistInputShape: Ne,
    assistHint: qe,
    assistValue: De,
    validationError: Fe,
    assistSamples: $e,
    sampleError: ee,
    onTriggerChange: w,
    onAssistConfirmed: Ve,
    onSinkChange: $,
    onSinkBinding: ze,
    loadCatalog: We,
    seed: Ke,
    currentInput: Ue
  };
}
const on = { class: "kx-field" }, an = { class: "kx-pipe" }, rn = { class: "kx-pipe-conn" }, ln = { class: "kx-pipe-conn" }, cn = {
  key: 0,
  class: "kx-runopts"
}, un = { class: "kx-field" }, dn = { class: "kx-reconcile-check" }, pn = ["disabled"], fn = { class: "kx-field-hint" }, xn = /* @__PURE__ */ F({
  __name: "SyncPipeline",
  props: {
    form: {},
    destinationLocked: { type: Boolean },
    generationPolicy: {}
  },
  setup(t) {
    const n = t, e = n.form;
    return (r, l) => (g(), b(z, null, [
      m("label", on, [
        l[4] || (l[4] = m("span", { class: "kx-field-lbl" }, [
          Q("Name "),
          m("span", {
            class: "kx-req",
            "aria-hidden": "true"
          }, "*")
        ], -1)),
        G(m("input", {
          "onUpdate:modelValue": l[0] || (l[0] = (i) => a(e).title.value = i),
          "data-test": "pl-title",
          class: "kx-input",
          type: "text",
          placeholder: "Source to destination"
        }, null, 512), [
          [_e, a(e).title.value]
        ])
      ]),
      m("div", an, [
        T(dt, {
          icon: a(e).selectedSource.value?.icon || "tabler:plug",
          seed: a(e).triggerSeed.value,
          editing: a(e).managed,
          onChange: a(e).onTriggerChange
        }, null, 8, ["icon", "seed", "editing", "onChange"]),
        m("div", rn, [
          T(a(B), {
            icon: "tabler:arrow-down",
            "aria-hidden": "true"
          })
        ]),
        T(kt, {
          "can-assist": a(e).canAssist.value,
          detected: a(e).transformDetected.value,
          transform: a(e).transform.value,
          samples: a(e).assistSamples.value,
          "sample-error": a(e).sampleError.value,
          "source-schema": a(e).assistSourceSchema.value,
          "sink-schema": a(e).assistSinkSchema.value,
          "input-shape": a(e).assistInputShape.value,
          hint: a(e).assistHint.value,
          value: a(e).assistValue.value,
          "generation-policy": n.generationPolicy,
          onTransformConfirmed: a(e).onAssistConfirmed
        }, null, 8, ["can-assist", "detected", "transform", "samples", "sample-error", "source-schema", "sink-schema", "input-shape", "hint", "value", "generation-policy", "onTransformConfirmed"]),
        m("div", ln, [
          T(a(B), {
            icon: "tabler:arrow-down",
            "aria-hidden": "true"
          })
        ]),
        T(Jt, {
          items: a(e).sinkItems.value,
          "sink-id": a(e).sinkId.value,
          editing: a(e).managed || !!n.destinationLocked,
          "selected-sink": a(e).selectedSink.value,
          "config-tag": a(e).sinkConfigTag.value,
          "config-schema": a(e).sinkConfigSchema.value,
          "picker-meta": a(e).sinkPickerMeta.value,
          config: a(e).sinkConfig.value,
          "source-context": a(e).sourceContext.value,
          "source-schema": a(e).assistSourceSchema.value,
          "has-options": a(e).sinkHasOptions.value,
          "options-schema": a(e).sinkOptionsSchema.value,
          "editors-schema": a(e).managed && !n.destinationLocked ? a(e).sinkEditorsSchema.value : null,
          "locked-hint": n.destinationLocked ? "Selected by the owning component." : a(ke),
          "onUpdate:sinkId": l[1] || (l[1] = (i) => {
            a(e).sinkId.value = i, a(e).onSinkChange();
          }),
          "onUpdate:config": l[2] || (l[2] = (i) => {
            a(e).sinkConfig.value = { ...a(e).sinkConfig.value, ...i };
          }),
          onBinding: a(e).onSinkBinding
        }, null, 8, ["items", "sink-id", "editing", "selected-sink", "config-tag", "config-schema", "picker-meta", "config", "source-context", "source-schema", "has-options", "options-schema", "editors-schema", "locked-hint", "onBinding"])
      ]),
      a(e).supportsReconcile.value || a(e).managed && a(e).reconcileEnabled.value ? (g(), b("div", cn, [
        m("div", un, [
          m("label", dn, [
            G(m("input", {
              "onUpdate:modelValue": l[3] || (l[3] = (i) => a(e).reconcileEnabled.value = i),
              class: "kx-check",
              type: "checkbox",
              disabled: a(e).managed
            }, null, 8, pn), [
              [nt, a(e).reconcileEnabled.value]
            ]),
            l[5] || (l[5] = m("span", null, "Reconcile deleted source items", -1))
          ]),
          m("span", fn, P(a(e).managed ? a(ke) : "Periodically compares source keys with this sync’s owned destinations and removes items that disappeared from the source."), 1)
        ])
      ])) : I("", !0)
    ], 64));
  }
});
export {
  xn as _,
  kn as a,
  ie as e,
  gn as n,
  yn as s,
  bn as u
};
//# sourceMappingURL=SyncPipeline.vue_vue_type_script_setup_true_lang-CbxEctBs.js.map
