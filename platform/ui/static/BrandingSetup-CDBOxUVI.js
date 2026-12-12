import { defineComponent as q, ref as r, computed as B, onMounted as D, openBlock as i, createElementBlock as p, createVNode as k, unref as t, createTextVNode as g, Fragment as N, toDisplayString as y, createCommentVNode as _, createElementVNode as a, createBlock as w, normalizeClass as C, renderList as F } from "vue";
import { Icon as v } from "@iconify/vue";
import { api as x } from "@wippy-fe/proxy";
import { u as H, l as Y, a as G, b as T } from "./useAppearanceBranding-146YQv0n.js";
import { u as J } from "./wc-runtime-BwVTjJRc.js";
const K = () => J(), P = { class: "apb" }, Q = {
  key: 0,
  class: "ap-loading",
  role: "status"
}, W = {
  key: 0,
  class: "apb-error",
  role: "alert"
}, X = { class: "apb-field" }, Z = { class: "ap-logo" }, ee = { class: "ap-logo-prev" }, ae = ["src"], le = { class: "ap-logo-actions" }, te = ["disabled"], oe = ["disabled"], ne = ["accept"], se = { class: "ap-hint" }, ie = { class: "apb-field apb-fieldset" }, ue = { class: "ap-layouts" }, re = ["value", "checked", "onChange"], de = { class: "ap-lo-name" }, ce = { class: "ap-lo-desc" }, pe = { class: "apb-foot" }, ve = ["disabled"], ge = ["disabled"], be = ["disabled"], Te = /* @__PURE__ */ q({
  __name: "BrandingSetup",
  setup(fe) {
    const b = K(), m = r(!0), d = r(!1), u = r(""), n = r(""), s = r("vertical"), h = r({ logoUrl: "", layout: "vertical" }), f = r(null), L = r(null);
    function S(l, e) {
      return T(l, `The logo ${e}. Try again or choose another image.`);
    }
    const { uploadingLogo: c, uploadLogo: $, removeLogo: E } = H({ logoUrl: n, limits: f, error: u, apiError: S }), z = B(() => Y(f.value)), A = B(() => `${G(f.value)} A square image works best.`.trim()), V = [
      { id: "vertical", title: "Sidebar", text: "Navigation on the left. Suits many sections." },
      { id: "horizontal", title: "Top bar", text: "Navigation across the top. Leaves pages full width." }
    ];
    function U() {
      b("change", { logo_url: n.value, layout: s.value });
    }
    async function I(l) {
      await $(l), U();
    }
    function M() {
      E(), U();
    }
    function O(l) {
      s.value = l, U();
    }
    async function R() {
      m.value = !0, u.value = "";
      try {
        const { data: l } = await x.get("/api/v1/nav/list", { params: { manage: 1 } });
        n.value = l.config?.logo_url || "", s.value = l.config?.layout === "horizontal" ? "horizontal" : "vertical", h.value = { logoUrl: n.value, layout: s.value }, f.value = l.logo_upload || null;
      } catch (l) {
        u.value = T(l, "The workspace settings could not be read. Try again.");
      } finally {
        m.value = !1;
      }
    }
    async function j() {
      if (d.value || c.value) return;
      u.value = "";
      const l = {};
      if (n.value !== h.value.logoUrl && (l.logo_url = n.value), s.value !== h.value.layout && (l.layout = s.value), !Object.keys(l).length) {
        b("done", { changed: !1 });
        return;
      }
      d.value = !0;
      try {
        const e = await x.put("/api/v1/nav/config", l);
        if (!e.data?.success) {
          u.value = T({ response: e }, "The logo and layout could not be saved. Try again.");
          return;
        }
        h.value = { logoUrl: n.value, layout: s.value }, b("done", { changed: !0 });
      } catch (e) {
        u.value = T(e, "The logo and layout could not be saved. Try again.");
      } finally {
        d.value = !1;
      }
    }
    return D(R), (l, e) => (i(), p("div", P, [
      m.value ? (i(), p("div", Q, [
        k(t(v), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        e[3] || (e[3] = g(" Loading the workspace settings", -1))
      ])) : (i(), p(N, { key: 1 }, [
        u.value ? (i(), p("p", W, [
          k(t(v), {
            icon: "tabler:alert-triangle",
            "aria-hidden": "true"
          }),
          g(" " + y(u.value), 1)
        ])) : _("", !0),
        a("div", X, [
          e[5] || (e[5] = a("span", { class: "ap-blabel" }, "Logo", -1)),
          a("div", Z, [
            a("span", ee, [
              n.value ? (i(), p("img", {
                key: 0,
                src: n.value,
                alt: "Logo preview"
              }, null, 8, ae)) : (i(), w(t(v), {
                key: 1,
                icon: "tabler:photo",
                "aria-hidden": "true"
              }))
            ]),
            a("div", le, [
              a("button", {
                type: "button",
                class: "ap-btn ap-btn-ghost",
                disabled: t(c) || !f.value,
                onClick: e[0] || (e[0] = (o) => L.value?.click())
              }, [
                k(t(v), {
                  icon: t(c) ? "tabler:loader-2" : "tabler:upload",
                  class: C(t(c) && "spin"),
                  "aria-hidden": "true"
                }, null, 8, ["icon", "class"]),
                g(" " + y(t(c) ? "Uploading" : n.value ? "Replace image" : "Upload image"), 1)
              ], 8, te),
              n.value ? (i(), p("button", {
                key: 0,
                type: "button",
                class: "ap-btn ap-btn-ghost ap-danger",
                disabled: t(c),
                onClick: M
              }, [
                k(t(v), {
                  icon: "tabler:trash",
                  "aria-hidden": "true"
                }),
                e[4] || (e[4] = g(" Remove ", -1))
              ], 8, oe)) : _("", !0)
            ]),
            a("input", {
              ref_key: "fileInput",
              ref: L,
              type: "file",
              accept: z.value,
              hidden: "",
              onChange: I
            }, null, 40, ne)
          ]),
          a("p", se, y(A.value), 1)
        ]),
        a("fieldset", ie, [
          e[8] || (e[8] = a("legend", { class: "ap-blabel" }, "Navigation layout", -1)),
          a("div", ue, [
            (i(), p(N, null, F(V, (o) => a("label", {
              key: o.id,
              class: C(["ap-lo", s.value === o.id && "ap-lo-on"])
            }, [
              a("input", {
                class: "apb-sr",
                type: "radio",
                name: "apb-layout",
                value: o.id,
                checked: s.value === o.id,
                onChange: (ye) => O(o.id)
              }, null, 40, re),
              a("span", {
                class: C(["mock", o.id === "vertical" ? "mock-v" : "mock-h"])
              }, [
                a("span", {
                  class: C(o.id === "vertical" ? "mock-rail" : "mock-top")
                }, [...e[6] || (e[6] = [
                  a("i", null, null, -1),
                  a("i", null, null, -1),
                  a("i", null, null, -1)
                ])], 2),
                e[7] || (e[7] = a("span", { class: "mock-fill" }, null, -1))
              ], 2),
              a("span", de, [
                g(y(o.title) + " ", 1),
                s.value === o.id ? (i(), w(t(v), {
                  key: 0,
                  icon: "tabler:circle-check-filled",
                  "aria-hidden": "true"
                })) : _("", !0)
              ]),
              a("span", ce, y(o.text), 1)
            ], 2)), 64))
          ])
        ])
      ], 64)),
      a("div", pe, [
        a("button", {
          type: "button",
          class: "ap-btn ap-btn-ghost",
          disabled: d.value,
          onClick: e[1] || (e[1] = (o) => t(b)("back", void 0))
        }, "Back", 8, ve),
        e[10] || (e[10] = a("span", null, null, -1)),
        a("button", {
          type: "button",
          class: "ap-btn ap-btn-ghost",
          disabled: d.value,
          onClick: e[2] || (e[2] = (o) => t(b)("skip", void 0))
        }, "Skip for now", 8, ge),
        a("button", {
          type: "button",
          class: "ap-btn ap-btn-primary",
          "data-primary": "",
          disabled: m.value || d.value || t(c),
          onClick: j
        }, [
          d.value ? (i(), w(t(v), {
            key: 0,
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          })) : _("", !0),
          e[9] || (e[9] = g(" Continue ", -1))
        ], 8, be)
      ])
    ]));
  }
});
export {
  Te as default
};
//# sourceMappingURL=BrandingSetup-CDBOxUVI.js.map
