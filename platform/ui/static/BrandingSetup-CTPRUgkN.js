import { defineComponent as D, ref as r, computed as E, onMounted as F, openBlock as i, createElementBlock as p, createVNode as k, unref as o, createTextVNode as g, Fragment as N, toDisplayString as m, createCommentVNode as _, createElementVNode as a, createBlock as U, normalizeClass as w, renderList as H } from "vue";
import { Icon as v } from "@iconify/vue";
import { api as B } from "@wippy-fe/proxy";
import { u as M } from "./wc-runtime-BwVTjJRc.js";
import { u as Y, l as G, a as J } from "./useAppearanceBranding-BYwFWy1C.js";
const K = () => M(), P = { class: "apb" }, Q = {
  key: 0,
  class: "ap-loading",
  role: "status"
}, W = {
  key: 0,
  class: "apb-error",
  role: "alert"
}, X = { class: "apb-field" }, Z = { class: "ap-logo" }, ee = { class: "ap-logo-prev" }, ae = ["src"], te = { class: "ap-logo-actions" }, le = ["disabled"], oe = ["disabled"], ne = ["accept"], se = { class: "ap-hint" }, ie = { class: "apb-field apb-fieldset" }, re = { class: "ap-layouts" }, ue = ["value", "checked", "onChange"], de = { class: "ap-lo-name" }, ce = { class: "ap-lo-desc" }, pe = { class: "apb-foot" }, ve = ["disabled"], ge = ["disabled"], be = ["disabled"], Ce = /* @__PURE__ */ D({
  __name: "BrandingSetup",
  setup(fe) {
    const b = K(), y = r(!0), u = r(!1), d = r(""), n = r(""), s = r("vertical"), h = r({ logoUrl: "", layout: "vertical" }), f = r(null), L = r(null);
    function C(t, e) {
      const l = t?.response?.data;
      return typeof l?.error == "string" && l.error.trim() ? l.error.trim() : t instanceof Error && t.message && !/status code \d+|Network Error/.test(t.message) ? t.message : e;
    }
    function x(t, e) {
      return C(t, `The logo ${e}. Try again or choose another image.`);
    }
    const { uploadingLogo: c, uploadLogo: S, removeLogo: $ } = Y({ logoUrl: n, limits: f, error: d, apiError: x }), z = E(() => G(f.value)), A = E(() => `${J(f.value)} A square image works best.`.trim()), V = [
      { id: "vertical", title: "Sidebar", text: "Navigation on the left. Suits many sections." },
      { id: "horizontal", title: "Top bar", text: "Navigation across the top. Leaves pages full width." }
    ];
    function T() {
      b("change", { logo_url: n.value, layout: s.value });
    }
    async function I(t) {
      await S(t), T();
    }
    function O() {
      $(), T();
    }
    function R(t) {
      s.value = t, T();
    }
    async function j() {
      y.value = !0, d.value = "";
      try {
        const { data: t } = await B.get("/api/v1/nav/list", { params: { manage: 1 } });
        n.value = t.config?.logo_url || "", s.value = t.config?.layout === "horizontal" ? "horizontal" : "vertical", h.value = { logoUrl: n.value, layout: s.value }, f.value = t.logo_upload || null;
      } catch (t) {
        d.value = C(t, "The workspace settings could not be read. Try again.");
      } finally {
        y.value = !1;
      }
    }
    async function q() {
      if (u.value || c.value) return;
      d.value = "";
      const t = {};
      if (n.value !== h.value.logoUrl && (t.logo_url = n.value), s.value !== h.value.layout && (t.layout = s.value), !Object.keys(t).length) {
        b("done", { changed: !1 });
        return;
      }
      u.value = !0;
      try {
        const { data: e } = await B.put("/api/v1/nav/config", t);
        if (!e?.success) throw new Error(e?.error || "The logo and layout could not be saved.");
        h.value = { logoUrl: n.value, layout: s.value }, b("done", { changed: !0 });
      } catch (e) {
        d.value = C(e, "The logo and layout could not be saved. Try again.");
      } finally {
        u.value = !1;
      }
    }
    return F(j), (t, e) => (i(), p("div", P, [
      y.value ? (i(), p("div", Q, [
        k(o(v), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        e[3] || (e[3] = g(" Loading the workspace settings", -1))
      ])) : (i(), p(N, { key: 1 }, [
        d.value ? (i(), p("p", W, [
          k(o(v), {
            icon: "tabler:alert-triangle",
            "aria-hidden": "true"
          }),
          g(" " + m(d.value), 1)
        ])) : _("", !0),
        a("div", X, [
          e[5] || (e[5] = a("span", { class: "ap-blabel" }, "Logo", -1)),
          a("div", Z, [
            a("span", ee, [
              n.value ? (i(), p("img", {
                key: 0,
                src: n.value,
                alt: "Logo preview"
              }, null, 8, ae)) : (i(), U(o(v), {
                key: 1,
                icon: "tabler:photo",
                "aria-hidden": "true"
              }))
            ]),
            a("div", te, [
              a("button", {
                type: "button",
                class: "ap-btn ap-btn-ghost",
                disabled: o(c) || !f.value,
                onClick: e[0] || (e[0] = (l) => L.value?.click())
              }, [
                k(o(v), {
                  icon: o(c) ? "tabler:loader-2" : "tabler:upload",
                  class: w(o(c) && "spin"),
                  "aria-hidden": "true"
                }, null, 8, ["icon", "class"]),
                g(" " + m(o(c) ? "Uploading" : n.value ? "Replace image" : "Upload image"), 1)
              ], 8, le),
              n.value ? (i(), p("button", {
                key: 0,
                type: "button",
                class: "ap-btn ap-btn-ghost ap-danger",
                disabled: o(c),
                onClick: O
              }, [
                k(o(v), {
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
          a("p", se, m(A.value), 1)
        ]),
        a("fieldset", ie, [
          e[8] || (e[8] = a("legend", { class: "ap-blabel" }, "Navigation layout", -1)),
          a("div", re, [
            (i(), p(N, null, H(V, (l) => a("label", {
              key: l.id,
              class: w(["ap-lo", s.value === l.id && "ap-lo-on"])
            }, [
              a("input", {
                class: "apb-sr",
                type: "radio",
                name: "apb-layout",
                value: l.id,
                checked: s.value === l.id,
                onChange: (me) => R(l.id)
              }, null, 40, ue),
              a("span", {
                class: w(["mock", l.id === "vertical" ? "mock-v" : "mock-h"])
              }, [
                a("span", {
                  class: w(l.id === "vertical" ? "mock-rail" : "mock-top")
                }, [...e[6] || (e[6] = [
                  a("i", null, null, -1),
                  a("i", null, null, -1),
                  a("i", null, null, -1)
                ])], 2),
                e[7] || (e[7] = a("span", { class: "mock-fill" }, null, -1))
              ], 2),
              a("span", de, [
                g(m(l.title) + " ", 1),
                s.value === l.id ? (i(), U(o(v), {
                  key: 0,
                  icon: "tabler:circle-check-filled",
                  "aria-hidden": "true"
                })) : _("", !0)
              ]),
              a("span", ce, m(l.text), 1)
            ], 2)), 64))
          ])
        ])
      ], 64)),
      a("div", pe, [
        a("button", {
          type: "button",
          class: "ap-btn ap-btn-ghost",
          disabled: u.value,
          onClick: e[1] || (e[1] = (l) => o(b)("back", void 0))
        }, "Back", 8, ve),
        e[10] || (e[10] = a("span", null, null, -1)),
        a("button", {
          type: "button",
          class: "ap-btn ap-btn-ghost",
          disabled: u.value,
          onClick: e[2] || (e[2] = (l) => o(b)("skip", void 0))
        }, "Skip for now", 8, ge),
        a("button", {
          type: "button",
          class: "ap-btn ap-btn-primary",
          "data-primary": "",
          disabled: y.value || u.value || o(c),
          onClick: q
        }, [
          u.value ? (i(), U(o(v), {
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
  Ce as default
};
//# sourceMappingURL=BrandingSetup-CTPRUgkN.js.map
