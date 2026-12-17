import { defineComponent as K, ref as r, watch as U, onMounted as W, computed as T, openBlock as s, createElementBlock as n, createElementVNode as l, createCommentVNode as p, Fragment as f, renderList as j, createTextVNode as B, toDisplayString as A, createVNode as m, unref as _, withCtx as G, normalizeClass as J, withDirectives as Q, createBlock as X } from "vue";
import { l as Y, v as Z, _ as ee } from "./toolCatalog-D9nN_iK0.js";
import { Icon as g } from "@iconify/vue";
import { api as I } from "@wippy-fe/proxy";
import { u as te, j as ae } from "./wc-runtime-BREvwtdZ.js";
import { _ as se } from "./trait-presentation-B3J8cp5c.js";
const ne = { class: "kx-ns" }, ie = {
  key: 0,
  class: "kx-ns-toggle"
}, le = ["checked"], oe = {
  key: 1,
  class: "kx-ns-section"
}, re = { class: "kx-ns-chips" }, ce = ["aria-label", "onClick"], ue = {
  key: 0,
  class: "kx-ns-empty"
}, pe = { class: "kx-ns-add" }, de = ["aria-expanded"], ve = {
  class: "kx-ns-menu",
  role: "listbox"
}, me = { class: "kx-ns-group" }, _e = ["aria-selected", "onClick"], ke = { class: "kx-ns-opt-label kx-cut" }, he = {
  key: 0,
  class: "kx-ns-menu-empty"
}, fe = {
  key: 3,
  class: "kx-ns-hint"
}, Ae = /* @__PURE__ */ K({
  __name: "MasterNamespacePicker",
  setup(ge) {
    const k = te(), P = ae();
    function c(e) {
      return !k.value.schema || Object.prototype.hasOwnProperty.call(k.value.schema.properties || {}, e);
    }
    function b(e) {
      return Array.isArray(e) ? e.filter((t) => typeof t == "string" && t !== "") : [];
    }
    function N(e) {
      return Array.isArray(e) ? { namespaces: b(e), trait_ids: [], inject_trait_catalog: !1 } : {
        namespaces: b(e?.namespaces),
        trait_ids: b(e?.trait_ids),
        inject_trait_catalog: e?.inject_trait_catalog === !0
      };
    }
    const x = N(k.value.config), i = r(x.namespaces || []), u = r(x.trait_ids || []), d = r(!!x.inject_trait_catalog), y = r([]), C = r([]), O = r([]), v = r(!1), $ = r(null);
    U(() => k.value.config, (e) => {
      const t = N(e);
      i.value = t.namespaces || [], u.value = t.trait_ids || [], d.value = !!t.inject_trait_catalog;
    }), W(async () => {
      const [e, t, a] = await Promise.all([
        I.get("/api/v1/agents/namespaces"),
        I.get("/api/v1/agents/traits"),
        Y()
      ]);
      y.value = e.data.namespaces, C.value = t.data.traits, O.value = a;
    });
    const V = { agent: "Agents", trait: "Capabilities" }, E = T(
      () => ["agent", "trait"].map((e) => ({ kind: e, label: V[e] || e, items: y.value.filter((t) => t.kind === e) })).filter((e) => e.items.length)
    );
    function D(e) {
      const t = e.lastIndexOf(":");
      return t > 0 ? e.slice(0, t) : "";
    }
    function R(e) {
      if (!i.value.length || i.value.includes("*")) return !0;
      const t = D(e);
      return t ? i.value.some((a) => t === a || t.startsWith(`${a}.`)) : !1;
    }
    const q = T(() => [
      ...C.value.filter((e) => R(e.id) || u.value.includes(e.id)),
      ...u.value.filter((e) => !C.value.some((t) => t.id === e)).map((e) => ({ id: e }))
    ]), L = (e) => y.value.find((t) => t.id === e)?.label || e, w = (e) => i.value.includes(e);
    function h() {
      P("config-changed", {
        ...c("namespaces") ? { namespaces: [...i.value] } : {},
        ...c("trait_ids") ? { trait_ids: [...u.value] } : {},
        ...c("inject_trait_catalog") ? { inject_trait_catalog: d.value } : {}
      });
    }
    function M(e) {
      const t = i.value.indexOf(e);
      t >= 0 ? i.value.splice(t, 1) : i.value.push(e), h();
    }
    function S(e) {
      u.value = e, h();
    }
    function z(e) {
      i.value.splice(e, 1), h();
    }
    function F() {
      d.value = !d.value, h();
    }
    return (e, t) => (s(), n("div", ne, [
      c("inject_trait_catalog") ? (s(), n("label", ie, [
        l("input", {
          class: "kx-ns-switch-input",
          type: "checkbox",
          checked: d.value,
          onChange: F
        }, null, 40, le),
        t[2] || (t[2] = l("span", {
          class: "kx-ns-switch",
          "aria-hidden": "true"
        }, null, -1)),
        t[3] || (t[3] = l("span", null, "Show available capabilities in the prompt", -1))
      ])) : p("", !0),
      c("namespaces") ? (s(), n("div", oe, [
        t[5] || (t[5] = l("div", { class: "kx-ns-label" }, "Limit which packages it can use", -1)),
        l("div", re, [
          (s(!0), n(f, null, j(i.value, (a, o) => (s(), n("span", {
            key: a,
            class: "kx-ns-chip"
          }, [
            B(A(L(a)) + " ", 1),
            l("button", {
              type: "button",
              class: "kx-ns-x",
              "aria-label": `Remove ${L(a)} package limit`,
              onClick: (H) => z(o)
            }, [
              m(_(g), {
                icon: "tabler:x",
                "aria-hidden": "true"
              })
            ], 8, ce)
          ]))), 128)),
          i.value.length === 0 ? (s(), n("span", ue, "All packages")) : p("", !0)
        ]),
        l("div", pe, [
          l("button", {
            ref_key: "nsAnchorEl",
            ref: $,
            type: "button",
            class: "kx-ns-btn",
            "aria-haspopup": "listbox",
            "aria-expanded": v.value,
            onClick: t[0] || (t[0] = (a) => v.value = !v.value)
          }, [
            m(_(g), {
              icon: "tabler:plus",
              "aria-hidden": "true"
            }),
            t[4] || (t[4] = l("span", null, "Choose packages", -1)),
            m(_(g), {
              icon: "tabler:chevron-down",
              class: "kx-ns-caret",
              "aria-hidden": "true"
            })
          ], 8, de),
          m(se, {
            open: v.value,
            "onUpdate:open": t[1] || (t[1] = (a) => v.value = a),
            anchor: $.value,
            "min-width": 240
          }, {
            default: G(() => [
              l("div", ve, [
                (s(!0), n(f, null, j(E.value, (a) => (s(), n(f, {
                  key: a.kind
                }, [
                  l("div", me, A(a.label), 1),
                  (s(!0), n(f, null, j(a.items, (o) => (s(), n("button", {
                    key: o.id,
                    type: "button",
                    class: J(["kx-ns-opt", w(o.id) && "kx-ns-opt-on"]),
                    role: "option",
                    "aria-selected": w(o.id),
                    onClick: (H) => M(o.id)
                  }, [
                    m(_(g), {
                      icon: w(o.id) ? "tabler:square-check-filled" : "tabler:square",
                      class: "kx-ns-check",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"]),
                    Q((s(), n("span", ke, [
                      B(A(o.label), 1)
                    ])), [
                      [_(Z)]
                    ])
                  ], 10, _e))), 128))
                ], 64))), 128)),
                E.value.length ? p("", !0) : (s(), n("div", he, "No packages available."))
              ])
            ]),
            _: 1
          }, 8, ["open", "anchor"])
        ])
      ])) : p("", !0),
      c("trait_ids") ? (s(), X(ee, {
        key: 2,
        traits: q.value,
        tools: O.value,
        selected: u.value,
        label: "Limit which capabilities it can turn on",
        "empty-message": "All available capabilities are allowed.",
        onChange: S
      }, null, 8, ["traits", "tools", "selected"])) : p("", !0),
      c("trait_ids") ? (s(), n("p", fe, "Leave the limits empty to allow all available capabilities.")) : p("", !0)
    ]));
  }
});
export {
  Ae as default
};
//# sourceMappingURL=MasterNamespacePicker-2-OmdQ6J.js.map
