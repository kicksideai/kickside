import { defineComponent as N, ref as m, useId as K, computed as C, watch as A, nextTick as q, openBlock as r, createElementBlock as d, Fragment as L, createElementVNode as g, unref as k, createBlock as S, createCommentVNode as w, toDisplayString as B, createVNode as R, withCtx as T, withDirectives as O, vModelText as z, renderList as U, normalizeClass as F, onBeforeUnmount as j, mergeProps as G } from "vue";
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
  setup(t, { emit: x }) {
    const l = t, f = x, p = m(null), i = m(null), s = m(!1), y = m(""), u = m(0), h = K(), M = C(() => l.remote || l.items.length > be), P = C(() => l.items.some((e) => e.group)), I = C(() => {
      const e = y.value.trim().toLowerCase(), o = /* @__PURE__ */ new Map();
      for (const a of l.items) {
        if (!l.remote && e && ![a.title, a.subtitle, a.id, a.group].some((H) => H?.toLowerCase().includes(e))) continue;
        const b = a.group || "Other", _ = o.get(b);
        _ ? _.push(a) : o.set(b, [a]);
      }
      let n = 0;
      return [...o.entries()].sort((a, b) => a[0].localeCompare(b[0])).map(([a, b]) => ({ group: a, items: b.map((_) => ({ item: _, index: n++ })) }));
    }), E = C(() => I.value.flatMap((e) => e.items)), c = C(() => l.items.find((e) => e.id === l.modelValue)), v = C(() => E.value[u.value] ? `${h}-${u.value}` : void 0);
    A(y, () => {
      u.value = 0;
    }), A([s, y], ([e, o]) => {
      e && l.remote && f("search", o);
    }), A(() => l.disabled, (e) => {
      e && (s.value = !1);
    }), A(s, async (e) => {
      if (!e) {
        p.value?.focus();
        return;
      }
      y.value = "", u.value = Math.max(0, E.value.findIndex(({ item: o }) => o.id === l.modelValue)), await q(), i.value?.focus();
    });
    function $(e) {
      l.disabled || l.loading || (f("update:modelValue", e.id), s.value = !1);
    }
    async function V(e) {
      if (e.key === "Escape" && s.value) {
        e.preventDefault(), e.stopPropagation(), s.value = !1;
        return;
      }
      if (!["ArrowDown", "ArrowUp", "Home", "End", "Enter"].includes(e.key)) return;
      if (e.preventDefault(), !s.value) {
        s.value = !0;
        return;
      }
      if (e.key === "Enter") {
        const a = E.value[u.value];
        a && $(a.item);
        return;
      }
      const o = E.value.length - 1;
      u.value = e.key === "Home" ? 0 : e.key === "End" ? o : Math.max(0, Math.min(o, u.value + (e.key === "ArrowDown" ? 1 : -1))), await q(), p.value?.getRootNode()?.querySelector(`[id="${v.value}"]`)?.scrollIntoView({ block: "nearest" });
    }
    return (e, o) => (r(), d(L, null, [
      g("button", {
        ref_key: "anchor",
        ref: p,
        type: "button",
        class: "kx-ps p-select",
        role: "combobox",
        "aria-haspopup": "listbox",
        "aria-expanded": s.value,
        "aria-controls": k(h),
        "aria-label": t.ariaLabel,
        disabled: t.disabled,
        onClick: o[0] || (o[0] = (n) => s.value = !s.value),
        onKeydown: V
      }, [
        g("span", Q, [
          c.value ? (r(), d("span", ee, [
            c.value.icon ? (r(), S(k(D), {
              key: 0,
              icon: c.value.icon,
              class: "kx-ps-val-ico",
              "aria-hidden": "true"
            }, null, 8, ["icon"])) : w("", !0),
            g("span", ae, B(c.value.title), 1)
          ])) : (r(), d("span", oe, B(t.placeholder || "Select…"), 1))
        ]),
        g("span", te, [
          R(k(D), {
            icon: "tabler:chevron-down",
            "aria-hidden": "true"
          })
        ])
      ], 40, Z),
      R(Y, {
        open: s.value,
        "onUpdate:open": o[3] || (o[3] = (n) => s.value = n),
        anchor: p.value
      }, {
        default: T(() => [
          g("div", le, [
            M.value ? (r(), d("div", se, [
              O(g("input", {
                ref_key: "search",
                ref: i,
                "onUpdate:modelValue": o[1] || (o[1] = (n) => y.value = n),
                type: "search",
                class: "p-inputtext p-select-filter",
                "aria-label": `Search ${t.ariaLabel || t.placeholder || "options"}`,
                "aria-controls": k(h),
                placeholder: t.searchPlaceholder,
                "aria-activedescendant": v.value,
                onKeydown: V
              }, null, 40, ne), [
                [z, y.value]
              ])
            ])) : w("", !0),
            g("ul", {
              id: k(h),
              class: "p-select-list kx-ps-options",
              role: "listbox",
              "aria-label": t.ariaLabel || t.placeholder || "Options"
            }, [
              (r(!0), d(L, null, U(I.value, (n) => (r(), d(L, {
                key: n.group
              }, [
                P.value ? (r(), d("li", ie, B(n.group), 1)) : w("", !0),
                (r(!0), d(L, null, U(n.items, ({ item: a, index: b }) => (r(), d("li", {
                  id: `${k(h)}-${b}`,
                  key: a.id,
                  class: F(["p-select-option kx-ps-option", { "p-select-option-selected": a.id === t.modelValue, "p-focus": b === u.value }]),
                  role: "option",
                  "aria-selected": a.id === t.modelValue,
                  onClick: (_) => $(a),
                  onMousemove: (_) => u.value = b
                }, [
                  a.icon ? (r(), S(k(D), {
                    key: 0,
                    icon: a.icon,
                    class: "kx-ps-opt-ico",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])) : w("", !0),
                  g("span", ce, [
                    g("span", de, B(a.title), 1),
                    a.subtitle ? (r(), d("span", pe, B(a.subtitle), 1)) : w("", !0)
                  ])
                ], 42, ue))), 128))
              ], 64))), 128)),
              t.loading ? (r(), d("li", ve, "Loading…")) : !E.value.length && !t.error ? (r(), d("li", me, "No matches")) : w("", !0)
            ], 8, re),
            t.error ? (r(), d("div", fe, B(t.error), 1)) : w("", !0),
            t.more ? (r(), d("button", {
              key: 2,
              type: "button",
              class: "p-button p-button-secondary",
              "data-testid": "picker-more",
              disabled: t.loading || t.disabled,
              onClick: o[2] || (o[2] = (n) => f("more"))
            }, "Load more", 8, he)) : w("", !0)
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
    disabled: { type: Boolean, default: !1 },
    defaultMe: { type: Boolean, default: !1 }
  },
  emits: ["change", "load", "error"],
  setup(t, { emit: x }) {
    const l = t, f = x, p = m(null), i = m([]), s = m(""), y = m(""), u = m(!1), h = m("");
    let M = 0;
    const P = C(() => [
      ...p.value ? [{ id: p.value.id, title: "Me", icon: "tabler:user", group: "Accounts" }] : [],
      ...i.value.map((c) => ({ id: c.id, title: c.label, subtitle: "Bot account", icon: "tabler:robot", group: "Accounts" }))
    ]);
    async function I(c, v = !1, $ = !1) {
      const V = ++M, e = v ? s.value : "";
      y.value = c, u.value = !0, h.value = "", v || (i.value = [], p.value = null, s.value = "");
      try {
        const o = {
          ...l.componentId ? { component_id: l.componentId } : {},
          q: c,
          limit: 100,
          ...e ? { cursor: e } : {}
        }, { data: n } = await X.get("/api/v1/users/run-as-candidates", { params: o });
        if (V !== M) return;
        if (!n.success || !n.me || !Array.isArray(n.candidates)) throw new Error(n.error || "Could not load run-as accounts");
        if (e && n.next_cursor === e) throw new Error("Candidate page repeats its cursor");
        p.value = n.me, i.value = [...new Map([...v ? i.value : [], ...n.candidates].map((a) => [a.id, a])).values()], s.value = n.next_cursor || "", $ && l.defaultMe && !l.value && !l.disabled && f("change", { principal: { kind: "user", id: n.me.id }, label: n.me.label }), f("load");
      } catch (o) {
        if (V !== M) return;
        p.value = null, i.value = [], s.value = "", h.value = o instanceof Error ? o.message : "Could not load run-as accounts", f("error", { message: h.value, error: o });
      } finally {
        V === M && (u.value = !1);
      }
    }
    function E(c) {
      const v = c === p.value?.id ? p.value : i.value.find(($) => $.id === c);
      !v || l.disabled || u.value || f("change", { principal: { kind: "user", id: v.id }, label: v.label });
    }
    return A(() => l.componentId, () => {
      I("", !1, !0);
    }, { immediate: !0 }), j(() => {
      M += 1;
    }), (c, v) => (r(), S(ke, {
      items: P.value,
      "model-value": t.value,
      placeholder: t.value ? "Selection unavailable" : "Select account",
      "aria-label": "Run as",
      disabled: t.disabled,
      remote: "",
      loading: u.value,
      error: h.value,
      more: !!s.value,
      "onUpdate:modelValue": E,
      onSearch: I,
      onMore: v[0] || (v[0] = ($) => I(y.value, !0))
    }, null, 8, ["items", "model-value", "placeholder", "disabled", "loading", "error", "more"]));
  }
}), Ee = /* @__PURE__ */ N({
  __name: "RunAsPickerElement",
  setup(t) {
    const x = J(), l = W(), f = C(() => ({
      value: x.value?.value,
      componentId: x.value?.root,
      disabled: x.value?.disabled,
      defaultMe: x.value?.defaultMe
    }));
    return (p, i) => (r(), S(ye, G(f.value, {
      onChange: i[0] || (i[0] = (s) => k(l)("config-changed", s)),
      onLoad: i[1] || (i[1] = (s) => k(l)("load", void 0)),
      onError: i[2] || (i[2] = (s) => k(l)("error", s))
    }), null, 16));
  }
});
export {
  Ee as default
};
//# sourceMappingURL=RunAsPickerElement-BfFLNWK_.js.map
