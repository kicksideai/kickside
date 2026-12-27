import { defineComponent as Z, ref as k, computed as O, watch as D, onMounted as tt, openBlock as i, createElementBlock as s, createElementVNode as r, toDisplayString as u, withDirectives as et, vModelText as at, createVNode as x, withCtx as it, Fragment as m, renderList as b, normalizeClass as g, unref as d, createCommentVNode as v, createTextVNode as st, nextTick as R } from "vue";
import { Icon as $ } from "@iconify/vue";
import { api as ot } from "@wippy-fe/proxy";
import { u as rt, j as nt } from "./wc-runtime-BREvwtdZ.js";
import { e as lt, _ as ct } from "./WcMount.vue_vue_type_script_setup_true_lang-DeFg3QZK.js";
import { r as ut, u as dt, _ as pt, t as U, b as j } from "./trait-presentation-B3J8cp5c.js";
const vt = {
  class: "kx-agent-trait-picker",
  "data-testid": "agent-trait-picker"
}, kt = { class: "kx-group-head" }, _t = { class: "kx-group-meta" }, ft = ["aria-expanded", "aria-activedescendant"], xt = ["id", "onMouseenter", "onClick"], ht = { class: "kx-trait-option-text" }, yt = { class: "kx-trait-name" }, mt = {
  key: 0,
  class: "kx-trait-description"
}, bt = { class: "kx-trait-badges" }, gt = {
  key: 0,
  class: "kx-trait-empty"
}, wt = {
  key: 1,
  class: "kx-err",
  role: "alert"
}, Tt = {
  key: 0,
  class: "kx-err",
  role: "alert",
  "data-testid": "agent-trait-picker-error"
}, Ct = {
  key: 1,
  class: "kx-trait-list"
}, At = ["data-trait-id"], Ot = { class: "kx-trait-row" }, $t = { class: "kx-trait-text" }, Et = { class: "kx-trait-name" }, It = {
  key: 0,
  class: "kx-trait-id"
}, Mt = { class: "kx-trait-badges" }, St = { class: "kx-trait-actions" }, Dt = ["aria-expanded", "aria-label", "onClick"], Lt = ["aria-label", "onClick"], Nt = {
  key: 0,
  class: "kx-trait-config kx-trait-details"
}, Vt = {
  key: 0,
  class: "kx-trait-description"
}, zt = {
  key: 1,
  class: "kx-trait-description"
}, Ht = {
  key: 2,
  class: "kx-trait-tools",
  "aria-label": "Declared tools"
}, Rt = ["data-declared-tool-id"], Ut = { class: "kx-trait-description" }, jt = {
  key: 1,
  class: "kx-trait-config"
}, qt = {
  key: 2,
  class: "kx-trait-empty-state"
}, q = "agent-trait-picker-listbox", Wt = /* @__PURE__ */ Z({
  __name: "AgentTraitPicker",
  setup(Kt) {
    const h = rt(), K = nt(), y = k([]), _ = k(""), P = O(() => new Map(y.value.map((t) => [t.id, ut(t, [])]))), n = k(V(h.value.value)), { isTraitOpen: w, toggleTraitOpen: Q } = dt(() => n.value.traits), E = O(() => y.value.filter((t) => n.value.traits.includes(t.id))), T = (t) => n.value.traits.includes(t), C = k(""), l = k(!1), L = k(null), N = k(null), I = k([]), p = k(-1);
    let M = 0;
    const f = O(() => {
      const t = C.value.trim().toLowerCase();
      return y.value.filter((a) => !T(a.id)).filter((a) => !t || (a.title || a.id).toLowerCase().includes(t) || (a.description || "").toLowerCase().includes(t));
    }), B = O(() => p.value >= 0 ? `agent-trait-picker-option-${p.value}` : void 0);
    D([l, f], ([t, a]) => {
      I.value = [], p.value = t && a.length ? 0 : -1;
    }), D(() => h.value.value, (t) => {
      n.value = V(t);
    }), D(() => h.value.refreshKey, (t, a) => {
      t !== a && H();
    });
    function V(t) {
      if (typeof t != "string" || t === "") return { traits: [], trait_contexts: {} };
      try {
        const a = JSON.parse(t);
        if (!a || typeof a != "object" || Array.isArray(a)) return { traits: [], trait_contexts: {} };
        const e = Array.isArray(a.traits) ? a.traits.filter((c) => typeof c == "string") : [], o = a.trait_contexts && typeof a.trait_contexts == "object" && !Array.isArray(a.trait_contexts) ? a.trait_contexts : {};
        return { traits: e, trait_contexts: { ...o } };
      } catch {
        return { traits: [], trait_contexts: {} };
      }
    }
    function A(t) {
      n.value = t, K("change", {
        traits: [...t.traits],
        trait_contexts: { ...t.trait_contexts }
      });
    }
    function F(t, a) {
      t instanceof HTMLElement && (I.value[a] = t);
    }
    function S(t, a = !1) {
      p.value = t, !(!a || t < 0) && R(() => I.value[t]?.scrollIntoView?.({ block: "nearest" }));
    }
    function z(t) {
      T(t) || A({ ...n.value, traits: [...n.value.traits, t] }), C.value = "", h.value.keepMenuOpenOnAdd || (p.value = -1), R(() => {
        N.value?.focus({ preventScroll: !0 }), h.value.keepMenuOpenOnAdd || (l.value = !1);
      });
    }
    function J(t) {
      const a = n.value.traits.filter((o) => o !== t);
      T(t) || a.push(t);
      const e = { ...n.value.trait_contexts };
      if (!T(t)) {
        A({ ...n.value, traits: a, trait_contexts: e });
        return;
      }
      delete e[t], A({ traits: a, trait_contexts: e });
    }
    function G(t, a) {
      A({
        ...n.value,
        trait_contexts: { ...n.value.trait_contexts, [t]: a }
      });
    }
    function W() {
      l.value = !0, S(f.value.length ? 0 : -1, !0);
    }
    function X(t) {
      const a = f.value.length;
      if (t.key === "Escape" || t.key === "Tab") {
        t.key === "Escape" && l.value && t.stopPropagation(), l.value = !1;
        return;
      }
      if (t.key === "ArrowDown" || t.key === "ArrowUp") {
        if (t.preventDefault(), l.value = !0, !a) return;
        const e = t.key === "ArrowDown" ? 1 : -1, o = p.value < 0 ? e > 0 ? -1 : 0 : p.value;
        S((o + e + a) % a, !0);
        return;
      }
      if (t.key === "Home" || t.key === "End") {
        if (!l.value || !a) return;
        t.preventDefault(), S(t.key === "Home" ? 0 : a - 1, !0);
        return;
      }
      if (t.key === "Enter" && l.value && p.value >= 0) {
        t.preventDefault();
        const e = f.value[p.value];
        e && z(e.id);
      }
    }
    function Y(t) {
      return typeof t.title == "string" && t.title.trim() ? t.title : "Unknown capability";
    }
    async function H() {
      const t = ++M;
      _.value = "";
      try {
        const { data: a } = await ot.get("/api/v1/agents/traits");
        if (t !== M) return;
        if (a?.success === !1) throw new Error(a.error || "Could not load capabilities.");
        y.value = a?.success === !0 && Array.isArray(a.traits) ? a.traits : [];
      } catch (a) {
        if (t !== M) return;
        y.value = [], a?.response?.status !== 404 && (_.value = lt(a, "Could not load capabilities."));
      }
    }
    return tt(() => {
      H();
    }), (t, a) => (i(), s("div", vt, [
      r("div", kt, [
        a[3] || (a[3] = r("span", { class: "kx-group-title" }, "Capabilities", -1)),
        r("span", _t, u(E.value.length) + " active", 1)
      ]),
      r("div", {
        ref_key: "traitAddRoot",
        ref: L,
        class: "kx-tadd"
      }, [
        et(r("input", {
          ref_key: "traitSearchInput",
          ref: N,
          "onUpdate:modelValue": a[0] || (a[0] = (e) => C.value = e),
          class: "kx-trait-search kx-focus-halo",
          type: "text",
          role: "combobox",
          "aria-label": "Search capabilities to add",
          "aria-autocomplete": "list",
          "aria-expanded": l.value,
          "aria-controls": q,
          "aria-activedescendant": l.value ? B.value : void 0,
          placeholder: "Search capabilities to add…",
          onFocus: a[1] || (a[1] = (e) => l.value = !0),
          onInput: W,
          onKeydown: X
        }, null, 40, ft), [
          [at, C.value]
        ]),
        x(pt, {
          open: l.value,
          "onUpdate:open": a[2] || (a[2] = (e) => l.value = e),
          anchor: L.value
        }, {
          default: it(() => [
            r("div", {
              id: q,
              class: "kx-trait-menu",
              role: "listbox",
              "aria-label": "Available capabilities"
            }, [
              (i(!0), s(m, null, b(f.value, (e, o) => (i(), s("button", {
                key: e.id,
                id: `agent-trait-picker-option-${o}`,
                ref_for: !0,
                ref: (c) => F(c, o),
                type: "button",
                class: g(["kx-trait-option", o === p.value && "kx-trait-option-active"]),
                tabindex: "-1",
                role: "option",
                "aria-selected": !1,
                onMouseenter: (c) => p.value = o,
                onClick: (c) => z(e.id)
              }, [
                r("span", {
                  class: g(["kx-trait-icon", `kx-tint-${d(U)(e)}`])
                }, [
                  x(d($), {
                    icon: e.icon || "tabler:puzzle",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])
                ], 2),
                r("span", ht, [
                  r("span", yt, u(e.title || e.id), 1),
                  e.description ? (i(), s("span", mt, u(e.description), 1)) : v("", !0)
                ]),
                r("span", bt, [
                  (i(!0), s(m, null, b(d(j)(e), (c) => (i(), s("span", {
                    key: c.key,
                    class: g(["kx-trait-badge", `kx-badge-${c.key}`])
                  }, u(c.label), 3))), 128))
                ])
              ], 42, xt))), 128)),
              !f.value.length && !_.value ? (i(), s("div", gt, "No matching capabilities.")) : _.value ? (i(), s("div", wt, u(_.value), 1)) : v("", !0)
            ])
          ]),
          _: 1
        }, 8, ["open", "anchor"])
      ], 512),
      _.value ? (i(), s("p", Tt, u(_.value), 1)) : v("", !0),
      E.value.length ? (i(), s("ul", Ct, [
        (i(!0), s(m, null, b(E.value, (e) => (i(), s("li", {
          key: e.id,
          "data-trait-id": e.id,
          class: "kx-trait-row-wrap"
        }, [
          r("div", Ot, [
            r("span", {
              class: g(["kx-trait-icon", `kx-tint-${d(U)(e)}`])
            }, [
              x(d($), {
                icon: e.icon || "tabler:puzzle",
                "aria-hidden": "true"
              }, null, 8, ["icon"])
            ], 2),
            r("span", $t, [
              r("span", Et, [
                st(u(Y(e)), 1),
                e.title?.trim() ? v("", !0) : (i(), s("span", It, u(e.id), 1))
              ])
            ]),
            r("span", Mt, [
              (i(!0), s(m, null, b(d(j)(e), (o) => (i(), s("span", {
                key: o.key,
                class: g(["kx-trait-badge", `kx-badge-${o.key}`])
              }, u(o.label), 3))), 128))
            ]),
            r("span", St, [
              e.description || e.prompt || e.tools?.length ? (i(), s("button", {
                key: 0,
                type: "button",
                class: "kx-trait-fold kx-focus-outline",
                "aria-expanded": d(w)(e.id),
                "aria-label": d(w)(e.id) ? "Hide details" : "Show details",
                onClick: (o) => d(Q)(e.id)
              }, [
                x(d($), {
                  icon: d(w)(e.id) ? "tabler:chevron-down" : "tabler:chevron-right",
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ], 8, Dt)) : v("", !0),
              r("button", {
                type: "button",
                class: "kx-trait-remove kx-focus-outline",
                "aria-label": `Remove ${e.title || e.id} capability`,
                onClick: (o) => J(e.id)
              }, [
                x(d($), {
                  icon: "tabler:x",
                  "aria-hidden": "true"
                })
              ], 8, Lt)
            ])
          ]),
          d(w)(e.id) ? (i(), s("div", Nt, [
            e.description ? (i(), s("p", Vt, u(e.description), 1)) : v("", !0),
            e.prompt ? (i(), s("p", zt, u(e.prompt), 1)) : v("", !0),
            e.tools?.length ? (i(), s("ul", Ht, [
              (i(!0), s(m, null, b(P.value.get(e.id), ({ id: o, tool: c }) => (i(), s("li", {
                key: o,
                "data-declared-tool-id": o
              }, [
                r("strong", null, u(c?.title || o), 1),
                r("p", Ut, u(c?.llm_description || (c ? "No description declared." : "This tool is not in the available catalog.")), 1)
              ], 8, Rt))), 128))
            ])) : v("", !0)
          ])) : v("", !0),
          e.web_component ? (i(), s("div", jt, [
            x(ct, {
              tag: e.web_component,
              config: n.value.trait_contexts[e.id] || {},
              schema: e.context_schema,
              provider: e.provider,
              onChange: (o) => G(e.id, o)
            }, null, 8, ["tag", "config", "schema", "provider", "onChange"])
          ])) : v("", !0)
        ], 8, At))), 128))
      ])) : (i(), s("p", qt, "No capabilities yet."))
    ]));
  }
});
export {
  Wt as default
};
//# sourceMappingURL=AgentTraitPicker-C6f_f6td.js.map
