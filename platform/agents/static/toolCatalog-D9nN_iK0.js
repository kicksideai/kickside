import { defineComponent as J, computed as D, ref as m, useId as X, watch as Y, openBlock as o, createElementBlock as s, createElementVNode as n, toDisplayString as u, withDirectives as Z, vModelText as tt, createVNode as w, withCtx as et, Fragment as C, renderList as T, normalizeClass as $, unref as p, withModifiers as V, createCommentVNode as f, renderSlot as at, nextTick as U } from "vue";
import { Icon as A } from "@iconify/vue";
import { u as it, r as ot, _ as st, t as K, b as Q } from "./trait-presentation-B3J8cp5c.js";
import { api as rt } from "@wippy-fe/proxy";
const S = "data-kx-cut-title";
function nt(a) {
  return a.scrollWidth > a.clientWidth + 1 ? !0 : a.scrollHeight > a.clientHeight + 1;
}
function L(a, h) {
  const r = (h ?? a.textContent ?? "").replace(/\s+/g, " ").trim();
  if (r && nt(a))
    a.hasAttribute(S) || a.setAttribute(S, a.getAttribute("title") ?? ""), a.setAttribute("title", r);
  else if (a.hasAttribute(S)) {
    const _ = a.getAttribute(S) ?? "";
    _ ? a.setAttribute("title", _) : a.removeAttribute("title"), a.removeAttribute(S);
  }
}
const Ft = {
  mounted(a, h) {
    const r = { observer: null, text: h.value };
    a.__kxCut = r, typeof ResizeObserver < "u" && (r.observer = new ResizeObserver(() => L(a, r.text)), r.observer.observe(a)), L(a, r.text);
  },
  updated(a, h) {
    const r = a.__kxCut;
    r && (r.text = h.value), L(a, h.value);
  },
  unmounted(a) {
    a.__kxCut?.observer?.disconnect(), delete a.__kxCut;
  }
}, lt = { class: "kx-group kx-capability-picker" }, ct = { class: "kx-group-head" }, dt = { class: "kx-group-title" }, ut = { class: "kx-group-meta" }, pt = ["aria-expanded", "aria-activedescendant"], kt = ["id", "onMouseenter", "onClick"], vt = { class: "kx-tadd-opt" }, ft = { class: "kx-tadd-opt-text" }, ht = { class: "kx-trait-name" }, _t = { class: "kx-trait-badges" }, xt = ["aria-expanded", "aria-label", "onClick"], bt = {
  key: 0,
  class: "kx-trait-cfg"
}, gt = {
  key: 0,
  class: "kx-trait-description"
}, yt = {
  key: 1,
  class: "kx-trait-description"
}, mt = {
  key: 2,
  class: "kx-trait-tools",
  "aria-label": "Declared tools"
}, wt = ["data-declared-tool-id"], Ct = { class: "kx-trait-description" }, Tt = {
  key: 0,
  class: "kx-tadd-empty"
}, $t = {
  key: 0,
  class: "kx-traits"
}, At = ["data-trait-id"], St = { class: "kx-trait-row" }, It = { class: "kx-trait-text" }, Ot = { class: "kx-trait-name" }, Dt = { class: "kx-trait-badges" }, Et = { class: "kx-trait-actions" }, Mt = ["aria-expanded", "title", "aria-label", "onClick"], Rt = ["aria-label", "onClick"], Ht = {
  key: 0,
  class: "kx-trait-cfg"
}, Lt = {
  key: 0,
  class: "kx-trait-description"
}, Nt = {
  key: 1,
  class: "kx-trait-description"
}, zt = {
  key: 2,
  class: "kx-trait-tools",
  "aria-label": "Declared tools"
}, Pt = ["data-declared-tool-id"], Vt = { class: "kx-trait-description" }, Ut = {
  key: 1,
  class: "kx-trait-cfg"
}, Kt = {
  key: 1,
  class: "kx-sec-foot"
}, jt = /* @__PURE__ */ J({
  __name: "CapabilityPicker",
  props: {
    traits: {},
    tools: {},
    selected: {},
    label: { default: "Capabilities" },
    emptyMessage: { default: "No capabilities yet. Add one above to give this agent what it can do." }
  },
  emits: ["change"],
  setup(a, { emit: h }) {
    const r = a, _ = h, { isTraitOpen: b, toggleTraitOpen: E } = it(() => r.selected), x = D(() => r.traits.filter((e) => r.selected.includes(e.id))), g = D(() => new Map(r.traits.map((e) => [e.id, ot(e, r.tools)]))), k = m(null);
    function W(e) {
      k.value = k.value === e ? null : e;
    }
    const I = m(""), d = m(!1), N = m(null), z = m(null), M = m([]), v = m(-1), O = `capabilities-${X()}`, y = D(() => {
      const e = I.value.trim().toLowerCase();
      return r.traits.filter((i) => !r.selected.includes(i.id)).filter((i) => !e || (i.title || i.id).toLowerCase().includes(e) || (i.description || "").toLowerCase().includes(e));
    }), q = D(() => v.value >= 0 ? `${O}-option-${v.value}` : void 0);
    Y([d, y], ([e, i]) => {
      M.value = [], v.value = e && i.length ? 0 : -1;
    });
    function B(e, i) {
      e instanceof HTMLElement && (M.value[i] = e);
    }
    function R(e, i = !1) {
      v.value = e, !(!i || e < 0) && U(() => M.value[e]?.scrollIntoView?.({ block: "nearest" }));
    }
    function F() {
      d.value = !0, R(y.value.length ? 0 : -1, !0);
    }
    function j(e) {
      const i = y.value.length;
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        const t = y.value[v.value];
        d.value && t && (e.preventDefault(), k.value = e.key === "ArrowRight" ? t.id : null);
        return;
      }
      if (e.key === "Escape") {
        d.value && (e.preventDefault(), e.stopPropagation()), d.value = !1;
        return;
      }
      if (e.key === "Tab") {
        d.value = !1;
        return;
      }
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        if (e.preventDefault(), d.value = !0, !i) return;
        const t = e.key === "ArrowDown" ? 1 : -1, l = v.value < 0 ? t > 0 ? -1 : 0 : v.value;
        R((l + t + i) % i, !0);
        return;
      }
      if (e.key === "Home" || e.key === "End") {
        if (!d.value || !i) return;
        e.preventDefault(), R(e.key === "Home" ? 0 : i - 1, !0);
        return;
      }
      if (e.key === "Enter" && d.value && v.value >= 0) {
        e.preventDefault();
        const t = y.value[v.value];
        t && P(t.id);
      }
    }
    function P(e) {
      r.selected.includes(e) || _("change", [...r.selected, e]), k.value = null, I.value = "", v.value = -1, U(() => {
        z.value?.focus({ preventScroll: !0 }), d.value = !1;
      });
    }
    function G(e) {
      _("change", r.selected.filter((i) => i !== e));
    }
    return (e, i) => (o(), s("div", lt, [
      n("div", ct, [
        n("span", dt, u(a.label), 1),
        n("span", ut, u(x.value.length) + " active", 1)
      ]),
      n("div", {
        ref_key: "traitAddRoot",
        ref: N,
        class: "kx-tadd"
      }, [
        Z(n("input", {
          ref_key: "traitSearchInput",
          ref: z,
          "onUpdate:modelValue": i[0] || (i[0] = (t) => I.value = t),
          class: "kx-input kx-tadd-input",
          type: "text",
          role: "combobox",
          "aria-label": "Search capabilities to add",
          "aria-autocomplete": "list",
          "aria-expanded": d.value,
          "aria-controls": O,
          "aria-activedescendant": d.value ? q.value : void 0,
          placeholder: "Search capabilities to add…",
          onFocus: i[1] || (i[1] = (t) => d.value = !0),
          onInput: F,
          onKeydown: j
        }, null, 40, pt), [
          [tt, I.value]
        ]),
        w(st, {
          open: d.value,
          "onUpdate:open": i[3] || (i[3] = (t) => d.value = t),
          anchor: N.value
        }, {
          default: et(() => [
            n("div", {
              id: O,
              class: "kx-tadd-menu",
              role: "listbox",
              "aria-label": "Available capabilities"
            }, [
              (o(!0), s(C, null, T(y.value, (t, l) => (o(), s("div", {
                key: t.id,
                id: `${O}-option-${l}`,
                ref_for: !0,
                ref: (c) => B(c, l),
                class: $(["kx-tadd-option", l === v.value && "kx-tadd-opt-active"]),
                tabindex: "-1",
                role: "option",
                "aria-selected": !1,
                onMouseenter: (c) => v.value = l,
                onClick: (c) => P(t.id)
              }, [
                n("div", vt, [
                  n("span", {
                    class: $(["kx-trait-ico", `kx-tint-${p(K)(t)}`])
                  }, [
                    w(p(A), {
                      icon: t.icon || "tabler:puzzle",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ], 2),
                  n("span", ft, [
                    n("span", ht, u(t.title || t.id), 1)
                  ]),
                  n("span", _t, [
                    (o(!0), s(C, null, T(p(Q)(t), (c) => (o(), s("span", {
                      key: c.key,
                      class: $(["kx-badge kx-tag-caps", `kx-badge-${c.key}`])
                    }, u(c.label), 3))), 128))
                  ]),
                  t.description || t.prompt || t.tools?.length ? (o(), s("button", {
                    key: 0,
                    type: "button",
                    class: "kx-trait-fold",
                    "aria-expanded": k.value === t.id,
                    "aria-label": `${k.value === t.id ? "Hide" : "Show"} ${t.title || t.id} details`,
                    onClick: V((c) => W(t.id), ["stop"]),
                    onKeydown: i[2] || (i[2] = V(() => {
                    }, ["stop"]))
                  }, [
                    w(p(A), {
                      icon: k.value === t.id ? "tabler:chevron-down" : "tabler:chevron-right",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ], 40, xt)) : f("", !0)
                ]),
                k.value === t.id ? (o(), s("div", bt, [
                  t.description ? (o(), s("p", gt, u(t.description), 1)) : f("", !0),
                  t.prompt ? (o(), s("p", yt, u(t.prompt), 1)) : f("", !0),
                  t.tools?.length ? (o(), s("ul", mt, [
                    (o(!0), s(C, null, T(g.value.get(t.id), ({ id: c, tool: H }) => (o(), s("li", {
                      key: c,
                      "data-declared-tool-id": c
                    }, [
                      n("strong", null, u(H?.title || c), 1),
                      n("p", Ct, u(H?.llm_description || (H ? "No description declared." : "This tool is not in the available catalog.")), 1)
                    ], 8, wt))), 128))
                  ])) : f("", !0)
                ])) : f("", !0)
              ], 42, kt))), 128)),
              y.value.length ? f("", !0) : (o(), s("div", Tt, "No matching capabilities."))
            ])
          ]),
          _: 1
        }, 8, ["open", "anchor"])
      ], 512),
      x.value.length ? (o(), s("ul", $t, [
        (o(!0), s(C, null, T(x.value, (t) => (o(), s("li", {
          key: t.id,
          "data-trait-id": t.id,
          class: "kx-trait"
        }, [
          n("div", St, [
            n("span", {
              class: $(["kx-trait-ico", `kx-tint-${p(K)(t)}`])
            }, [
              w(p(A), {
                icon: t.icon || "tabler:puzzle",
                "aria-hidden": "true"
              }, null, 8, ["icon"])
            ], 2),
            n("span", It, [
              n("span", Ot, u(t.title || t.id), 1)
            ]),
            n("span", Dt, [
              (o(!0), s(C, null, T(p(Q)(t), (l) => (o(), s("span", {
                key: l.key,
                class: $(["kx-badge kx-tag-caps", `kx-badge-${l.key}`])
              }, u(l.label), 3))), 128))
            ]),
            n("span", Et, [
              t.description || t.prompt || t.tools?.length ? (o(), s("button", {
                key: 0,
                type: "button",
                class: "kx-trait-fold",
                "aria-expanded": p(b)(t.id),
                title: p(b)(t.id) ? "Hide details" : "Show details",
                "aria-label": p(b)(t.id) ? "Hide details" : "Show details",
                onClick: (l) => p(E)(t.id)
              }, [
                w(p(A), {
                  icon: p(b)(t.id) ? "tabler:chevron-down" : "tabler:chevron-right",
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ], 8, Mt)) : f("", !0),
              n("button", {
                type: "button",
                class: "kx-trait-x",
                "aria-label": `Remove ${t.title || t.id} capability`,
                onClick: (l) => G(t.id)
              }, [
                w(p(A), {
                  icon: "tabler:x",
                  "aria-hidden": "true"
                })
              ], 8, Rt)
            ])
          ]),
          p(b)(t.id) ? (o(), s("div", Ht, [
            t.description ? (o(), s("p", Lt, u(t.description), 1)) : f("", !0),
            t.prompt ? (o(), s("p", Nt, u(t.prompt), 1)) : f("", !0),
            t.tools?.length ? (o(), s("ul", zt, [
              (o(!0), s(C, null, T(g.value.get(t.id), ({ id: l, tool: c }) => (o(), s("li", {
                key: l,
                "data-declared-tool-id": l
              }, [
                n("strong", null, u(c?.title || l), 1),
                n("p", Vt, u(c?.llm_description || (c ? "No description declared." : "This tool is not in the available catalog.")), 1)
              ], 8, Pt))), 128))
            ])) : f("", !0)
          ])) : f("", !0),
          e.$slots.config && t.web_component ? (o(), s("div", Ut, [
            at(e.$slots, "config", { trait: t })
          ])) : f("", !0)
        ], 8, At))), 128))
      ])) : (o(), s("p", Kt, u(a.emptyMessage), 1))
    ]));
  }
});
async function Gt() {
  const a = [], h = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set();
  let _;
  do {
    const b = new URLSearchParams({ limit: "100" });
    _ && b.set("cursor", _);
    const { data: E } = await rt.get(`/api/v1/agents/tools?${b.toString()}`), x = E;
    if (!x?.success) throw new Error("could not load tools");
    for (const k of x.tools || [])
      k.id && !h.has(k.id) && (h.add(k.id), a.push(k));
    const g = typeof x.next_cursor == "string" && x.next_cursor ? x.next_cursor : void 0;
    if (g && r.has(g)) throw new Error("tool catalog pagination did not advance");
    g && r.add(g), _ = g;
  } while (_);
  return a;
}
export {
  jt as _,
  Gt as l,
  Ft as v
};
//# sourceMappingURL=toolCatalog-D9nN_iK0.js.map
