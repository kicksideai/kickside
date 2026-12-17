import { defineComponent as O, ref as h, useId as K, computed as _, watch as I, nextTick as T, openBlock as u, createElementBlock as v, Fragment as B, createElementVNode as g, unref as m, createVNode as L, withDirectives as N, createTextVNode as S, toDisplayString as $, withCtx as W, vModelText as F, renderList as U, normalizeClass as j, createCommentVNode as P, onBeforeUnmount as G, createBlock as H, mergeProps as J } from "vue";
import { u as X, a as Y } from "./wc-runtime-Bo5yC9Bh.js";
import { api as Z } from "@wippy-fe/proxy";
import { Icon as D } from "@iconify/vue";
import { _ as Q } from "./AnchoredPanel.vue_vue_type_script_setup_true_lang-CU5LLZRq.js";
const E = "data-kx-cut-title";
function ee(e) {
  return e.scrollWidth > e.clientWidth + 1 ? !0 : e.scrollHeight > e.clientHeight + 1;
}
function R(e, c) {
  const o = (c ?? e.textContent ?? "").replace(/\s+/g, " ").trim();
  if (o && ee(e))
    e.hasAttribute(E) || e.setAttribute(E, e.getAttribute("title") ?? ""), e.setAttribute("title", o);
  else if (e.hasAttribute(E)) {
    const f = e.getAttribute(E) ?? "";
    f ? e.setAttribute("title", f) : e.removeAttribute("title"), e.removeAttribute(E);
  }
}
const q = {
  mounted(e, c) {
    const o = { observer: null, text: c.value };
    e.__kxCut = o, typeof ResizeObserver < "u" && (o.observer = new ResizeObserver(() => R(e, o.text)), o.observer.observe(e)), R(e, o.text);
  },
  updated(e, c) {
    const o = e.__kxCut;
    o && (o.text = c.value), R(e, c.value);
  },
  unmounted(e) {
    e.__kxCut?.observer?.disconnect(), delete e.__kxCut;
  }
}, te = ["aria-expanded", "aria-controls", "aria-label", "disabled"], oe = { class: "p-select-label" }, ae = {
  key: 0,
  class: "kx-ps-val"
}, le = { class: "kx-ps-val-label kx-cut" }, se = {
  key: 1,
  class: "kx-ps-ph"
}, ne = { class: "p-select-dropdown" }, re = { class: "p-select-overlay kx-ps-panel" }, ie = { class: "p-select-header" }, ue = ["aria-label", "aria-controls", "aria-activedescendant"], ce = ["id", "aria-label"], de = {
  class: "p-select-option-group",
  role: "presentation"
}, pe = ["id", "aria-selected", "onClick", "onMousemove"], ve = { class: "kx-ps-opt-body" }, me = { class: "kx-ps-opt-title kx-cut" }, fe = {
  key: 0,
  class: "kx-ps-opt-sub kx-cut"
}, be = {
  key: 0,
  class: "p-select-empty-message",
  role: "status"
}, he = {
  key: 1,
  class: "p-select-empty-message",
  role: "presentation"
}, ke = {
  key: 0,
  class: "p-select-empty-message",
  role: "alert"
}, ye = ["disabled"], xe = /* @__PURE__ */ O({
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
  setup(e, { emit: c }) {
    const o = e, f = c, d = h(null), i = h(null), s = h(!1), y = h(""), p = h(0), k = K(), w = _(() => {
      const t = y.value.trim().toLowerCase(), l = /* @__PURE__ */ new Map();
      for (const a of o.items) {
        if (!o.remote && t && ![a.title, a.subtitle, a.id, a.group].some((z) => z?.toLowerCase().includes(t))) continue;
        const n = a.group || "Other", x = l.get(n);
        x ? x.push(a) : l.set(n, [a]);
      }
      let r = 0;
      return [...l.entries()].sort((a, n) => a[0].localeCompare(n[0])).map(([a, n]) => ({ group: a, items: n.map((x) => ({ item: x, index: r++ })) }));
    }), C = _(() => w.value.flatMap((t) => t.items)), V = _(() => o.items.find((t) => t.id === o.modelValue)), A = _(() => C.value[p.value] ? `${k}-${p.value}` : void 0);
    I(y, () => {
      p.value = 0;
    }), I([s, y], ([t, l]) => {
      t && o.remote && f("search", l);
    }), I(() => o.disabled, (t) => {
      t && (s.value = !1);
    }), I(s, async (t) => {
      if (!t) {
        d.value?.focus();
        return;
      }
      y.value = "", p.value = Math.max(0, C.value.findIndex(({ item: l }) => l.id === o.modelValue)), await T(), i.value?.focus();
    });
    function M(t) {
      o.disabled || o.loading || (f("update:modelValue", t.id), s.value = !1);
    }
    async function b(t) {
      if (t.key === "Escape" && s.value) {
        t.preventDefault(), t.stopPropagation(), s.value = !1;
        return;
      }
      if (!["ArrowDown", "ArrowUp", "Home", "End", "Enter"].includes(t.key)) return;
      if (t.preventDefault(), !s.value) {
        s.value = !0;
        return;
      }
      if (t.key === "Enter") {
        const a = C.value[p.value];
        a && M(a.item);
        return;
      }
      const l = C.value.length - 1;
      p.value = t.key === "Home" ? 0 : t.key === "End" ? l : Math.max(0, Math.min(l, p.value + (t.key === "ArrowDown" ? 1 : -1))), await T(), d.value?.getRootNode()?.querySelector(`[id="${A.value}"]`)?.scrollIntoView({ block: "nearest" });
    }
    return (t, l) => (u(), v(B, null, [
      g("button", {
        ref_key: "anchor",
        ref: d,
        type: "button",
        class: "kx-ps p-select",
        role: "combobox",
        "aria-haspopup": "listbox",
        "aria-expanded": s.value,
        "aria-controls": m(k),
        "aria-label": e.ariaLabel,
        disabled: e.disabled,
        onClick: l[0] || (l[0] = (r) => s.value = !s.value),
        onKeydown: b
      }, [
        g("span", oe, [
          V.value ? (u(), v("span", ae, [
            L(m(D), {
              icon: V.value.icon || "tabler:point",
              class: "kx-ps-val-ico",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            N((u(), v("span", le, [
              S($(V.value.title), 1)
            ])), [
              [m(q)]
            ])
          ])) : (u(), v("span", se, $(e.placeholder || "Select…"), 1))
        ]),
        g("span", ne, [
          L(m(D), {
            icon: "tabler:chevron-down",
            "aria-hidden": "true"
          })
        ])
      ], 40, te),
      L(Q, {
        open: s.value,
        "onUpdate:open": l[3] || (l[3] = (r) => s.value = r),
        anchor: d.value
      }, {
        default: W(() => [
          g("div", re, [
            g("div", ie, [
              N(g("input", {
                ref_key: "search",
                ref: i,
                "onUpdate:modelValue": l[1] || (l[1] = (r) => y.value = r),
                type: "search",
                class: "p-inputtext p-select-filter",
                "aria-label": `Search ${e.ariaLabel || e.placeholder || "options"}`,
                "aria-controls": m(k),
                "aria-activedescendant": A.value,
                onKeydown: b
              }, null, 40, ue), [
                [F, y.value]
              ])
            ]),
            g("ul", {
              id: m(k),
              class: "p-select-list kx-ps-options",
              role: "listbox",
              "aria-label": e.ariaLabel || e.placeholder || "Options"
            }, [
              (u(!0), v(B, null, U(w.value, (r) => (u(), v(B, {
                key: r.group
              }, [
                g("li", de, $(r.group), 1),
                (u(!0), v(B, null, U(r.items, ({ item: a, index: n }) => (u(), v("li", {
                  id: `${m(k)}-${n}`,
                  key: a.id,
                  class: j(["p-select-option kx-ps-option", { "p-select-option-selected": a.id === e.modelValue, "p-focus": n === p.value }]),
                  role: "option",
                  "aria-selected": a.id === e.modelValue,
                  onClick: (x) => M(a),
                  onMousemove: (x) => p.value = n
                }, [
                  L(m(D), {
                    icon: a.icon || "tabler:point",
                    class: "kx-ps-opt-ico",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"]),
                  g("span", ve, [
                    N((u(), v("span", me, [
                      S($(a.title), 1)
                    ])), [
                      [m(q)]
                    ]),
                    a.subtitle ? N((u(), v("span", fe, [
                      S($(a.subtitle), 1)
                    ])), [
                      [m(q)]
                    ]) : P("", !0)
                  ])
                ], 42, pe))), 128))
              ], 64))), 128)),
              e.loading ? (u(), v("li", be, "Loading…")) : !C.value.length && !e.error ? (u(), v("li", he, "No matches")) : P("", !0)
            ], 8, ce),
            e.error ? (u(), v("div", ke, $(e.error), 1)) : P("", !0),
            e.more ? (u(), v("button", {
              key: 1,
              type: "button",
              class: "p-button p-button-secondary",
              "data-testid": "picker-more",
              disabled: e.loading || e.disabled,
              onClick: l[2] || (l[2] = (r) => f("more"))
            }, "Load more", 8, ye)) : P("", !0)
          ])
        ]),
        _: 1
      }, 8, ["open", "anchor"])
    ], 64));
  }
}), ge = /* @__PURE__ */ O({
  __name: "RunAsPicker",
  props: {
    value: { default: "" },
    componentId: { default: "" },
    disabled: { type: Boolean, default: !1 }
  },
  emits: ["change", "load", "error"],
  setup(e, { emit: c }) {
    const o = e, f = c, d = h(null), i = h([]), s = h(""), y = h(""), p = h(!1), k = h("");
    let w = 0;
    const C = _(() => [
      ...d.value ? [{ id: d.value.id, title: "Me", icon: "tabler:user", group: "Accounts" }] : [],
      ...i.value.map((b) => ({ id: b.id, title: b.label, subtitle: "Bot account", icon: "tabler:robot", group: "Accounts" }))
    ]), V = _(() => o.value || d.value?.id || "");
    async function A(b, t = !1) {
      const l = ++w, r = t ? s.value : "";
      y.value = b, p.value = !0, k.value = "", t || (i.value = [], d.value = null, s.value = "");
      try {
        const a = {
          ...o.componentId ? { component_id: o.componentId } : {},
          q: b,
          limit: 100,
          ...r ? { cursor: r } : {}
        }, { data: n } = await Z.get("/api/v1/users/run-as-candidates", { params: a });
        if (l !== w) return;
        if (!n.success || !n.me || !Array.isArray(n.candidates)) throw new Error(n.error || "Could not load run-as accounts");
        if (r && n.next_cursor === r) throw new Error("Candidate page repeats its cursor");
        d.value = n.me, i.value = [...new Map([...t ? i.value : [], ...n.candidates].map((x) => [x.id, x])).values()], s.value = n.next_cursor || "", f("load");
      } catch (a) {
        if (l !== w) return;
        d.value = null, i.value = [], s.value = "", k.value = a instanceof Error ? a.message : "Could not load run-as accounts", f("error", { message: k.value, error: a });
      } finally {
        l === w && (p.value = !1);
      }
    }
    function M(b) {
      const t = b === d.value?.id ? d.value : i.value.find((l) => l.id === b);
      !t || o.disabled || p.value || f("change", { principal: { kind: "user", id: t.id }, label: t.label });
    }
    return I(() => o.componentId, () => {
      A("");
    }, { immediate: !0 }), G(() => {
      w += 1;
    }), (b, t) => (u(), H(xe, {
      items: C.value,
      "model-value": V.value,
      placeholder: e.value ? "Selection unavailable" : "Me",
      "aria-label": "Run as",
      disabled: e.disabled,
      remote: "",
      loading: p.value,
      error: k.value,
      more: !!s.value,
      "onUpdate:modelValue": M,
      onSearch: A,
      onMore: t[0] || (t[0] = (l) => A(y.value, !0))
    }, null, 8, ["items", "model-value", "placeholder", "disabled", "loading", "error", "more"]));
  }
}), Ve = /* @__PURE__ */ O({
  __name: "RunAsPickerElement",
  setup(e) {
    const c = X(), o = Y(), f = _(() => ({ value: c.value?.value, componentId: c.value?.root, disabled: c.value?.disabled }));
    return (d, i) => (u(), H(ge, J(f.value, {
      onChange: i[0] || (i[0] = (s) => m(o)("config-changed", s)),
      onLoad: i[1] || (i[1] = (s) => m(o)("load", void 0)),
      onError: i[2] || (i[2] = (s) => m(o)("error", s))
    }), null, 16));
  }
});
export {
  Ve as default
};
//# sourceMappingURL=RunAsPickerElement-Bbg_C_QX.js.map
