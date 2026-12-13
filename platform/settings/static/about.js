import { u as v, W as y } from "./wc-runtime-4lROyJyk.js";
import { defineComponent as g, ref as a, onMounted as h, openBlock as s, createElementBlock as r, createElementVNode as e, toDisplayString as l, Fragment as b, createTextVNode as c, createCommentVNode as p } from "vue";
import { loadByTagName as _, api as C, define as E } from "@wippy-fe/proxy";
import { s as w } from "./styles-D9jvpVas.js";
const S = { class: "ks-about" }, x = {
  key: 0,
  class: "ks-loading"
}, K = {
  key: 1,
  role: "alert",
  class: "ks-err"
}, L = { class: "ks-about-facts" }, N = { class: "ks-about-runtime" }, V = { "aria-labelledby": "third-party-notices" }, T = {
  key: 0,
  role: "alert",
  class: "ks-err"
}, B = ["source"], F = /* @__PURE__ */ g({
  __name: "about",
  setup(k) {
    const n = a(null), i = a(""), u = a(!0);
    async function f() {
      u.value = !0, i.value = "";
      try {
        const { data: t } = await C.get("/api/v1/settings/about");
        if (!t?.success) throw new Error(t?.error || "Failed to load application information");
        n.value = t;
      } catch (t) {
        n.value = null, i.value = t instanceof Error ? t.message : String(t);
      } finally {
        u.value = !1;
      }
    }
    v(f);
    const d = a("");
    return h(() => {
      _("wc-render-markdown", { timeoutMs: 8e3 }).catch((t) => {
        d.value = t instanceof Error ? t.message : String(t);
      });
    }), (t, o) => (s(), r("div", S, [
      o[4] || (o[4] = e("header", { class: "ks-pane-head" }, [
        e("div", { class: "ks-pane-head-text" }, [
          e("h1", null, "About KickSide")
        ])
      ], -1)),
      u.value ? (s(), r("p", x, "Loading…")) : i.value ? (s(), r("p", K, l(i.value), 1)) : n.value ? (s(), r(b, { key: 2 }, [
        e("dl", L, [
          e("div", null, [
            o[0] || (o[0] = e("dt", null, "KickSide version", -1)),
            e("dd", null, l(n.value.version || "Development build"), 1)
          ]),
          o[1] || (o[1] = e("div", null, [
            e("dt", null, "Licence"),
            e("dd", null, [
              e("a", {
                href: "https://kickside.ai/license/",
                target: "_blank",
                rel: "noopener noreferrer"
              }, "KickSide Community License"),
              c(" · "),
              e("a", {
                href: "https://github.com/kicksideai/kickside/blob/main/LICENSE.md",
                target: "_blank",
                rel: "noopener noreferrer"
              }, "Full text")
            ])
          ], -1))
        ]),
        e("p", N, [
          o[2] || (o[2] = c("Runs on the Wippy runtime (MPL-2.0) ", -1)),
          e("span", null, l(n.value.runtime_version), 1)
        ]),
        e("section", V, [
          o[3] || (o[3] = e("h2", { id: "third-party-notices" }, "Third-party notices", -1)),
          d.value ? (s(), r("p", T, l(d.value), 1)) : p("", !0),
          e("wc-render-markdown", {
            class: "ks-about-notices",
            source: n.value.notices
          }, null, 8, B)
        ])
      ], 64)) : p("", !0)
    ]));
  }
});
class m extends y {
  static get wippyConfig() {
    return {
      propsSchema: { type: "object", properties: {} },
      hostCssKeys: ["themeConfigUrl"],
      inlineCss: w
    };
  }
  static get vueConfig() {
    return { rootComponent: F };
  }
}
async function R() {
  return m;
}
E(import.meta.url, m);
export {
  R as webComponent
};
//# sourceMappingURL=about.js.map
