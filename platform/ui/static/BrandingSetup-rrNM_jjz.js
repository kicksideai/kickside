import { defineComponent as R, ref as c, computed as B, onMounted as q, openBlock as r, createElementBlock as g, createVNode as _, unref as l, createTextVNode as f, Fragment as N, toDisplayString as m, createCommentVNode as C, createElementVNode as a, createBlock as w, normalizeClass as T, renderList as D } from "vue";
import { Icon as b } from "@iconify/vue";
import { api as E } from "@wippy-fe/proxy";
import { u as H } from "./wc-runtime-BwVTjJRc.js";
import { u as Y, l as G, a as J } from "./useAppearanceBranding-C4DDkyGT.js";
function L(h, p) {
  if (h && typeof h == "object") {
    const u = h, o = u.response?.data?.error;
    if (typeof o == "string") return o;
    if (o && typeof o == "object" && typeof o.message == "string")
      return o.message;
    if (typeof u.message == "string" && u.message) return u.message;
  }
  return p;
}
const K = () => H(), P = { class: "apb" }, Q = {
  key: 0,
  class: "ap-loading",
  role: "status"
}, W = {
  key: 0,
  class: "apb-error",
  role: "alert"
}, X = { class: "apb-field" }, Z = { class: "ap-logo" }, ee = { class: "ap-logo-prev" }, ae = ["src"], te = { class: "ap-logo-actions" }, le = ["disabled"], oe = ["disabled"], se = ["accept"], ne = { class: "ap-hint" }, ie = { class: "apb-field apb-fieldset" }, re = { class: "ap-layouts" }, ue = ["value", "checked", "onChange"], de = { class: "ap-lo-name" }, ce = { class: "ap-lo-desc" }, pe = { class: "apb-foot" }, ve = ["disabled"], ge = ["disabled"], be = ["disabled"], Ce = /* @__PURE__ */ R({
  __name: "BrandingSetup",
  setup(h) {
    const p = K(), u = c(!0), o = c(!1), d = c(""), n = c(""), i = c("vertical"), k = c({ logoUrl: "", layout: "vertical" }), y = c(null), x = c(null), { uploadingLogo: v, uploadLogo: S, removeLogo: $ } = Y({
      logoUrl: n,
      limits: y,
      error: d,
      apiError: L,
      uploadFallback: "The logo upload failed. Try again or choose another image."
    }), z = B(() => G(y.value)), A = B(() => `${J(y.value)} A square image works best.`.trim()), V = [
      { id: "vertical", title: "Sidebar", text: "Navigation on the left. Suits many sections." },
      { id: "horizontal", title: "Top bar", text: "Navigation across the top. Leaves pages full width." }
    ];
    function U() {
      p("change", { logo_url: n.value, layout: i.value });
    }
    async function j(t) {
      await S(t), U();
    }
    function I() {
      $(), U();
    }
    function F(t) {
      i.value = t, U();
    }
    async function M() {
      u.value = !0, d.value = "";
      try {
        const { data: t } = await E.get("/api/v1/nav/list", { params: { manage: 1 } });
        n.value = t.config?.logo_url || "", i.value = t.config?.layout === "horizontal" ? "horizontal" : "vertical", k.value = { logoUrl: n.value, layout: i.value }, y.value = t.logo_upload || null;
      } catch (t) {
        d.value = L(t, "The workspace settings could not be read. Try again.");
      } finally {
        u.value = !1;
      }
    }
    async function O() {
      if (o.value || v.value) return;
      d.value = "";
      const t = {};
      if (n.value !== k.value.logoUrl && (t.logo_url = n.value), i.value !== k.value.layout && (t.layout = i.value), !Object.keys(t).length) {
        p("done", { changed: !1 });
        return;
      }
      o.value = !0;
      try {
        const { data: e } = await E.put("/api/v1/nav/config", t);
        if (!e?.success) {
          d.value = e?.error || "The logo and layout could not be saved. Try again.";
          return;
        }
        k.value = { logoUrl: n.value, layout: i.value }, p("done", { changed: !0 });
      } catch (e) {
        d.value = L(e, "The logo and layout could not be saved. Try again.");
      } finally {
        o.value = !1;
      }
    }
    return q(M), (t, e) => (r(), g("div", P, [
      u.value ? (r(), g("div", Q, [
        _(l(b), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        e[3] || (e[3] = f(" Loading the workspace settings", -1))
      ])) : (r(), g(N, { key: 1 }, [
        d.value ? (r(), g("p", W, [
          _(l(b), {
            icon: "tabler:alert-triangle",
            "aria-hidden": "true"
          }),
          f(" " + m(d.value), 1)
        ])) : C("", !0),
        a("div", X, [
          e[5] || (e[5] = a("span", { class: "ap-blabel" }, "Logo", -1)),
          a("div", Z, [
            a("span", ee, [
              n.value ? (r(), g("img", {
                key: 0,
                src: n.value,
                alt: "Logo preview"
              }, null, 8, ae)) : (r(), w(l(b), {
                key: 1,
                icon: "tabler:photo",
                "aria-hidden": "true"
              }))
            ]),
            a("div", te, [
              a("button", {
                type: "button",
                class: "ap-btn ap-btn-ghost",
                disabled: l(v) || !y.value,
                onClick: e[0] || (e[0] = (s) => x.value?.click())
              }, [
                _(l(b), {
                  icon: l(v) ? "tabler:loader-2" : "tabler:upload",
                  class: T(l(v) && "spin"),
                  "aria-hidden": "true"
                }, null, 8, ["icon", "class"]),
                f(" " + m(l(v) ? "Uploading" : n.value ? "Replace image" : "Upload image"), 1)
              ], 8, le),
              n.value ? (r(), g("button", {
                key: 0,
                type: "button",
                class: "ap-btn ap-btn-ghost ap-danger",
                disabled: l(v),
                onClick: I
              }, [
                _(l(b), {
                  icon: "tabler:trash",
                  "aria-hidden": "true"
                }),
                e[4] || (e[4] = f(" Remove ", -1))
              ], 8, oe)) : C("", !0)
            ]),
            a("input", {
              ref_key: "fileInput",
              ref: x,
              type: "file",
              accept: z.value,
              hidden: "",
              onChange: j
            }, null, 40, se)
          ]),
          a("p", ne, m(A.value), 1)
        ]),
        a("fieldset", ie, [
          e[8] || (e[8] = a("legend", { class: "ap-blabel" }, "Navigation layout", -1)),
          a("div", re, [
            (r(), g(N, null, D(V, (s) => a("label", {
              key: s.id,
              class: T(["ap-lo", i.value === s.id && "ap-lo-on"])
            }, [
              a("input", {
                class: "apb-sr",
                type: "radio",
                name: "apb-layout",
                value: s.id,
                checked: i.value === s.id,
                onChange: (fe) => F(s.id)
              }, null, 40, ue),
              a("span", {
                class: T(["mock", s.id === "vertical" ? "mock-v" : "mock-h"])
              }, [
                a("span", {
                  class: T(s.id === "vertical" ? "mock-rail" : "mock-top")
                }, [...e[6] || (e[6] = [
                  a("i", null, null, -1),
                  a("i", null, null, -1),
                  a("i", null, null, -1)
                ])], 2),
                e[7] || (e[7] = a("span", { class: "mock-fill" }, null, -1))
              ], 2),
              a("span", de, [
                f(m(s.title) + " ", 1),
                i.value === s.id ? (r(), w(l(b), {
                  key: 0,
                  icon: "tabler:circle-check-filled",
                  "aria-hidden": "true"
                })) : C("", !0)
              ]),
              a("span", ce, m(s.text), 1)
            ], 2)), 64))
          ])
        ])
      ], 64)),
      a("div", pe, [
        a("button", {
          type: "button",
          class: "ap-btn ap-btn-ghost",
          disabled: o.value,
          onClick: e[1] || (e[1] = (s) => l(p)("back", void 0))
        }, "Back", 8, ve),
        e[10] || (e[10] = a("span", null, null, -1)),
        a("button", {
          type: "button",
          class: "ap-btn ap-btn-ghost",
          disabled: o.value,
          onClick: e[2] || (e[2] = (s) => l(p)("skip", void 0))
        }, "Skip for now", 8, ge),
        a("button", {
          type: "button",
          class: "ap-btn ap-btn-primary",
          "data-primary": "",
          disabled: u.value || o.value || l(v),
          onClick: O
        }, [
          o.value ? (r(), w(l(b), {
            key: 0,
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          })) : C("", !0),
          e[9] || (e[9] = f(" Continue ", -1))
        ], 8, be)
      ])
    ]));
  }
});
export {
  Ce as default
};
//# sourceMappingURL=BrandingSetup-rrNM_jjz.js.map
