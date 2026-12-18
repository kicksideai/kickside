import { defineComponent as q, ref as l, computed as B, onMounted as z, openBlock as s, createElementBlock as r, createVNode as d, unref as a, createElementVNode as n, Fragment as h, toDisplayString as k, createTextVNode as x, renderList as N, withDirectives as w, normalizeClass as O, createCommentVNode as V, vModelText as F, createBlock as U } from "vue";
import { v as A, _ as G } from "./ConnectionPicker.vue_vue_type_script_setup_true_lang-BXlBMrLz.js";
import { Icon as u } from "@iconify/vue";
import { api as P } from "@wippy-fe/proxy";
import { u as H, r as J, a as Q } from "./status-D3GQbQc5.js";
const R = { class: "conn-page oc" }, W = {
  key: 0,
  class: "kx-loading"
}, X = {
  key: 0,
  class: "oc-error"
}, Y = { class: "oc-error-body" }, Z = { class: "oc-error-sub" }, ee = {
  key: 0,
  class: "oc-block"
}, oe = { class: "oc-conns" }, te = { class: "oc-conn-ico" }, ne = { class: "oc-conn-name kx-cut" }, se = { class: "oc-block" }, re = { class: "oc-head-row" }, ae = { class: "oc-head" }, ie = { class: "oc-search" }, ce = {
  key: 0,
  class: "oc-grid"
}, le = ["onClick"], de = { class: "oc-tile-ico" }, ue = { class: "oc-tile-body" }, ve = { class: "oc-tile-name kx-cut" }, pe = { class: "oc-tile-auth" }, ke = {
  key: 1,
  class: "oc-empty"
}, be = { class: "oc-foot" }, Ce = /* @__PURE__ */ q({
  __name: "Onboard",
  setup(me) {
    const f = H(), i = l([]), p = l([]), y = l(!0), b = l(""), g = l(""), m = l(!1), L = l(void 0), v = (o) => o.provider ?? "", _ = (o) => o.title ?? o.name ?? o.oauth_provider ?? "Provider", E = (o) => o.icon || "tabler:plug", I = (o) => !!(o.credential_schema && !o.oauth_provider);
    function T(o) {
      const e = {};
      for (const t of o) {
        const c = v(t);
        c && (e[c] = e[c] ? { ...t, ...e[c] } : t);
      }
      return Object.values(e);
    }
    const S = B(() => new Set(i.value.map((o) => o.provider).filter(Boolean))), $ = B(() => {
      const o = g.value.trim().toLowerCase();
      return p.value.filter((e) => !o || _(e).toLowerCase().includes(o) || (e.group || "").toLowerCase().includes(o)).sort((e, t) => _(e).localeCompare(_(t)));
    });
    function K(o) {
      return o.icon || p.value.find((e) => v(e) === o.provider)?.icon || "tabler:plug-connected";
    }
    function D(o) {
      return J(o.connection_state, o.expires_at) === "connected";
    }
    async function C() {
      y.value = !0, b.value = "";
      try {
        const [o, e, t] = await Promise.all([
          P.get("/api/v1/connections?limit=100&offset=0").then((c) => c.data),
          P.get("/api/v1/oauth/providers/discover"),
          P.get("/api/v1/connections/providers/discover")
        ]);
        i.value = o.connections ?? [], p.value = T([
          ...e.data?.providers ?? [],
          ...t.data?.providers ?? []
        ]);
      } catch (o) {
        b.value = Q(o), i.value = [], p.value = [];
      } finally {
        y.value = !1;
      }
    }
    function M(o) {
      L.value = o, m.value = !0;
    }
    async function j() {
      m.value = !1, await C();
    }
    return z(C), (o, e) => (s(), r("div", R, [
      y.value ? (s(), r("div", W, [
        d(a(u), {
          icon: "tabler:loader-2",
          class: "spin"
        }),
        e[5] || (e[5] = n("span", null, "Loading services…", -1))
      ])) : (s(), r(h, { key: 1 }, [
        b.value ? (s(), r("div", X, [
          d(a(u), {
            icon: "tabler:alert-triangle",
            "aria-hidden": "true"
          }),
          n("div", Y, [
            e[6] || (e[6] = n("div", { class: "oc-error-title" }, "Couldn't load services", -1)),
            n("div", Z, k(b.value), 1)
          ]),
          n("button", {
            type: "button",
            class: "kx-btn kx-btn-primary",
            onClick: C
          }, [
            d(a(u), {
              icon: "tabler:refresh",
              "aria-hidden": "true"
            }),
            e[7] || (e[7] = x(" Try again ", -1))
          ])
        ])) : (s(), r(h, { key: 1 }, [
          i.value.length ? (s(), r("div", ee, [
            e[8] || (e[8] = n("div", { class: "oc-head" }, "Connected", -1)),
            n("div", oe, [
              (s(!0), r(h, null, N(i.value, (t) => (s(), r("div", {
                key: t.component_id,
                class: "oc-conn"
              }, [
                n("span", te, [
                  d(a(u), {
                    icon: K(t),
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])
                ]),
                w((s(), r("span", ne, [
                  x(k(t.name || t.provider), 1)
                ])), [
                  [a(A)]
                ]),
                n("span", {
                  class: O(["oc-dot", { ok: D(t) }])
                }, null, 2)
              ]))), 128))
            ])
          ])) : V("", !0),
          n("div", se, [
            n("div", re, [
              n("span", ae, k(i.value.length ? "Add more" : "Available services"), 1),
              n("div", ie, [
                d(a(u), {
                  icon: "tabler:search",
                  class: "oc-search-ico",
                  "aria-hidden": "true"
                }),
                w(n("input", {
                  "onUpdate:modelValue": e[0] || (e[0] = (t) => g.value = t),
                  placeholder: "Search services",
                  "aria-label": "Search services"
                }, null, 512), [
                  [F, g.value]
                ])
              ])
            ]),
            $.value.length ? (s(), r("div", ce, [
              (s(!0), r(h, null, N($.value, (t) => (s(), r("button", {
                key: v(t),
                type: "button",
                class: O(["oc-tile", { done: S.value.has(v(t)) }]),
                onClick: (c) => M(v(t))
              }, [
                n("span", de, [
                  d(a(u), {
                    icon: E(t),
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])
                ]),
                n("span", ue, [
                  w((s(), r("span", ve, [
                    x(k(_(t)), 1)
                  ])), [
                    [a(A)]
                  ]),
                  n("span", pe, k(I(t) ? "API key" : "OAuth"), 1)
                ]),
                d(a(u), {
                  icon: S.value.has(v(t)) ? "tabler:circle-check" : "tabler:plus",
                  class: "oc-tile-add",
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ], 10, le))), 128))
            ])) : (s(), r("div", ke, "No connectable services are configured yet."))
          ])
        ], 64)),
        n("div", be, [
          n("button", {
            type: "button",
            class: "kx-btn kx-btn-ghost",
            onClick: e[1] || (e[1] = (t) => a(f)("back", void 0))
          }, "‹ Back"),
          e[9] || (e[9] = n("span", { class: "oc-foot-sp" }, null, -1)),
          i.value.length ? (s(), r("button", {
            key: 0,
            type: "button",
            class: "kx-btn kx-btn-primary",
            onClick: e[2] || (e[2] = (t) => a(f)("done", void 0))
          }, "Continue ›")) : (s(), r("button", {
            key: 1,
            type: "button",
            class: "kx-btn kx-btn-ghost",
            onClick: e[3] || (e[3] = (t) => a(f)("done", void 0))
          }, "Skip for now"))
        ])
      ], 64)),
      m.value ? (s(), U(G, {
        key: 2,
        providers: p.value,
        provider: L.value,
        onConnected: j,
        onClose: e[4] || (e[4] = (t) => m.value = !1)
      }, null, 8, ["providers", "provider"])) : V("", !0)
    ]));
  }
});
export {
  Ce as default
};
//# sourceMappingURL=Onboard-L_RT0m0P.js.map
