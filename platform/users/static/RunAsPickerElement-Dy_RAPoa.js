import { defineComponent as N, ref as m, useId as K, computed as C, watch as A, nextTick as q, openBlock as r, createElementBlock as d, Fragment as L, createElementVNode as w, unref as b, createBlock as P, createCommentVNode as E, toDisplayString as V, createVNode as R, withCtx as T, withDirectives as O, vModelText as z, renderList as U, normalizeClass as F, onBeforeUnmount as j, mergeProps as G } from "vue";
import { u as J, a as W } from "./wc-runtime-Bo5yC9Bh.js";
import { api as X } from "@wippy-fe/proxy";
import { Icon as D } from "@iconify/vue";
import { _ as Y } from "./AnchoredPanel.vue_vue_type_script_setup_true_lang-CU5LLZRq.js";
const Z = ["aria-expanded", "aria-controls", "aria-label", "disabled"], Q = { class: "p-select-label" }, ee = {
  key: 0,
  class: "kx-ps-val"
}, ae = { class: "kx-ps-val-label" }, oe = {
  key: 1,
  class: "kx-ps-ph"
}, te = { class: "p-select-dropdown" }, le = { class: "p-select-overlay kx-ps-panel" }, se = {
  key: 0,
  class: "p-select-header"
}, ne = ["aria-label", "aria-controls", "placeholder", "aria-activedescendant"], re = ["id", "aria-label"], ie = {
  key: 0,
  class: "p-select-option-group",
  role: "presentation"
}, ue = ["id", "aria-selected", "onClick", "onMousemove"], ce = { class: "kx-ps-opt-body" }, de = { class: "kx-ps-opt-title" }, pe = {
  key: 0,
  class: "kx-ps-opt-sub"
}, ve = {
  key: 0,
  class: "p-select-empty-message",
  role: "status"
}, me = {
  key: 1,
  class: "p-select-empty-message",
  role: "presentation"
}, fe = {
  key: 1,
  class: "p-select-empty-message",
  role: "alert"
}, he = ["disabled"], be = 8, ke = /* @__PURE__ */ N({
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
  setup(l, { emit: _ }) {
    const s = l, k = _, u = m(null), i = m(null), t = m(!1), y = m(""), c = m(0), f = K(), $ = C(() => s.remote || s.items.length > be), S = C(() => s.items.some((e) => e.group)), B = C(() => {
      const e = y.value.trim().toLowerCase(), o = /* @__PURE__ */ new Map();
      for (const a of s.items) {
        if (!s.remote && e && ![a.title, a.subtitle, a.id, a.group].some((H) => H?.toLowerCase().includes(e))) continue;
        const h = a.group || "Other", M = o.get(h);
        M ? M.push(a) : o.set(h, [a]);
      }
      let n = 0;
      return [...o.entries()].sort((a, h) => a[0].localeCompare(h[0])).map(([a, h]) => ({ group: a, items: h.map((M) => ({ item: M, index: n++ })) }));
    }), g = C(() => B.value.flatMap((e) => e.items)), I = C(() => s.items.find((e) => e.id === s.modelValue)), v = C(() => g.value[c.value] ? `${f}-${c.value}` : void 0);
    A(y, () => {
      c.value = 0;
    }), A([t, y], ([e, o]) => {
      e && s.remote && k("search", o);
    }), A(() => s.disabled, (e) => {
      e && (t.value = !1);
    }), A(t, async (e) => {
      if (!e) {
        u.value?.focus();
        return;
      }
      y.value = "", c.value = Math.max(0, g.value.findIndex(({ item: o }) => o.id === s.modelValue)), await q(), i.value?.focus();
    });
    function p(e) {
      s.disabled || s.loading || (k("update:modelValue", e.id), t.value = !1);
    }
    async function x(e) {
      if (e.key === "Escape" && t.value) {
        e.preventDefault(), e.stopPropagation(), t.value = !1;
        return;
      }
      if (!["ArrowDown", "ArrowUp", "Home", "End", "Enter"].includes(e.key)) return;
      if (e.preventDefault(), !t.value) {
        t.value = !0;
        return;
      }
      if (e.key === "Enter") {
        const a = g.value[c.value];
        a && p(a.item);
        return;
      }
      const o = g.value.length - 1;
      c.value = e.key === "Home" ? 0 : e.key === "End" ? o : Math.max(0, Math.min(o, c.value + (e.key === "ArrowDown" ? 1 : -1))), await q(), u.value?.getRootNode()?.querySelector(`[id="${v.value}"]`)?.scrollIntoView({ block: "nearest" });
    }
    return (e, o) => (r(), d(L, null, [
      w("button", {
        ref_key: "anchor",
        ref: u,
        type: "button",
        class: "kx-ps p-select",
        role: "combobox",
        "aria-haspopup": "listbox",
        "aria-expanded": t.value,
        "aria-controls": b(f),
        "aria-label": l.ariaLabel,
        disabled: l.disabled,
        onClick: o[0] || (o[0] = (n) => t.value = !t.value),
        onKeydown: x
      }, [
        w("span", Q, [
          I.value ? (r(), d("span", ee, [
            I.value.icon ? (r(), P(b(D), {
              key: 0,
              icon: I.value.icon,
              class: "kx-ps-val-ico",
              "aria-hidden": "true"
            }, null, 8, ["icon"])) : E("", !0),
            w("span", ae, V(I.value.title), 1)
          ])) : (r(), d("span", oe, V(l.placeholder || "Select…"), 1))
        ]),
        w("span", te, [
          R(b(D), {
            icon: "tabler:chevron-down",
            "aria-hidden": "true"
          })
        ])
      ], 40, Z),
      R(Y, {
        open: t.value,
        "onUpdate:open": o[3] || (o[3] = (n) => t.value = n),
        anchor: u.value
      }, {
        default: T(() => [
          w("div", le, [
            $.value ? (r(), d("div", se, [
              O(w("input", {
                ref_key: "search",
                ref: i,
                "onUpdate:modelValue": o[1] || (o[1] = (n) => y.value = n),
                type: "search",
                class: "p-inputtext p-select-filter",
                "aria-label": `Search ${l.ariaLabel || l.placeholder || "options"}`,
                "aria-controls": b(f),
                placeholder: l.searchPlaceholder,
                "aria-activedescendant": v.value,
                onKeydown: x
              }, null, 40, ne), [
                [z, y.value]
              ])
            ])) : E("", !0),
            w("ul", {
              id: b(f),
              class: "p-select-list kx-ps-options",
              role: "listbox",
              "aria-label": l.ariaLabel || l.placeholder || "Options"
            }, [
              (r(!0), d(L, null, U(B.value, (n) => (r(), d(L, {
                key: n.group
              }, [
                S.value ? (r(), d("li", ie, V(n.group), 1)) : E("", !0),
                (r(!0), d(L, null, U(n.items, ({ item: a, index: h }) => (r(), d("li", {
                  id: `${b(f)}-${h}`,
                  key: a.id,
                  class: F(["p-select-option kx-ps-option", { "p-select-option-selected": a.id === l.modelValue, "p-focus": h === c.value }]),
                  role: "option",
                  "aria-selected": a.id === l.modelValue,
                  onClick: (M) => p(a),
                  onMousemove: (M) => c.value = h
                }, [
                  a.icon ? (r(), P(b(D), {
                    key: 0,
                    icon: a.icon,
                    class: "kx-ps-opt-ico",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])) : E("", !0),
                  w("span", ce, [
                    w("span", de, V(a.title), 1),
                    a.subtitle ? (r(), d("span", pe, V(a.subtitle), 1)) : E("", !0)
                  ])
                ], 42, ue))), 128))
              ], 64))), 128)),
              l.loading ? (r(), d("li", ve, "Loading…")) : !g.value.length && !l.error ? (r(), d("li", me, "No matches")) : E("", !0)
            ], 8, re),
            l.error ? (r(), d("div", fe, V(l.error), 1)) : E("", !0),
            l.more ? (r(), d("button", {
              key: 2,
              type: "button",
              class: "p-button p-button-secondary",
              "data-testid": "picker-more",
              disabled: l.loading || l.disabled,
              onClick: o[2] || (o[2] = (n) => k("more"))
            }, "Load more", 8, he)) : E("", !0)
          ])
        ]),
        _: 1
      }, 8, ["open", "anchor"])
    ], 64));
  }
}), ye = /* @__PURE__ */ N({
  __name: "RunAsPicker",
  props: {
    value: { default: "" },
    componentId: { default: "" },
    disabled: { type: Boolean, default: !1 }
  },
  emits: ["change", "load", "error"],
  setup(l, { emit: _ }) {
    const s = l, k = _, u = m(null), i = m([]), t = m(""), y = m(""), c = m(!1), f = m("");
    let $ = 0;
    const S = C(() => [
      ...u.value ? [{ id: u.value.id, title: "Me", icon: "tabler:user", group: "Accounts" }] : [],
      ...i.value.map((v) => ({ id: v.id, title: v.label, subtitle: "Bot account", icon: "tabler:robot", group: "Accounts" }))
    ]), B = C(() => s.value || u.value?.id || "");
    async function g(v, p = !1) {
      const x = ++$, e = p ? t.value : "";
      y.value = v, c.value = !0, f.value = "", p || (i.value = [], u.value = null, t.value = "");
      try {
        const o = {
          ...s.componentId ? { component_id: s.componentId } : {},
          q: v,
          limit: 100,
          ...e ? { cursor: e } : {}
        }, { data: n } = await X.get("/api/v1/users/run-as-candidates", { params: o });
        if (x !== $) return;
        if (!n.success || !n.me || !Array.isArray(n.candidates)) throw new Error(n.error || "Could not load run-as accounts");
        if (e && n.next_cursor === e) throw new Error("Candidate page repeats its cursor");
        u.value = n.me, i.value = [...new Map([...p ? i.value : [], ...n.candidates].map((a) => [a.id, a])).values()], t.value = n.next_cursor || "", k("load");
      } catch (o) {
        if (x !== $) return;
        u.value = null, i.value = [], t.value = "", f.value = o instanceof Error ? o.message : "Could not load run-as accounts", k("error", { message: f.value, error: o });
      } finally {
        x === $ && (c.value = !1);
      }
    }
    function I(v) {
      const p = v === u.value?.id ? u.value : i.value.find((x) => x.id === v);
      !p || s.disabled || c.value || k("change", { principal: { kind: "user", id: p.id }, label: p.label });
    }
    return A(() => s.componentId, () => {
      g("");
    }, { immediate: !0 }), j(() => {
      $ += 1;
    }), (v, p) => (r(), P(ke, {
      items: S.value,
      "model-value": B.value,
      placeholder: l.value ? "Selection unavailable" : "Me",
      "aria-label": "Run as",
      disabled: l.disabled,
      remote: "",
      loading: c.value,
      error: f.value,
      more: !!t.value,
      "onUpdate:modelValue": I,
      onSearch: g,
      onMore: p[0] || (p[0] = (x) => g(y.value, !0))
    }, null, 8, ["items", "model-value", "placeholder", "disabled", "loading", "error", "more"]));
  }
}), _e = /* @__PURE__ */ N({
  __name: "RunAsPickerElement",
  setup(l) {
    const _ = J(), s = W(), k = C(() => ({ value: _.value?.value, componentId: _.value?.root, disabled: _.value?.disabled }));
    return (u, i) => (r(), P(ye, G(k.value, {
      onChange: i[0] || (i[0] = (t) => b(s)("config-changed", t)),
      onLoad: i[1] || (i[1] = (t) => b(s)("load", void 0)),
      onError: i[2] || (i[2] = (t) => b(s)("error", t))
    }), null, 16));
  }
});
export {
  _e as default
};
//# sourceMappingURL=RunAsPickerElement-Dy_RAPoa.js.map
