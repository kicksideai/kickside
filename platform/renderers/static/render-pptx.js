import { u as R, W as U } from "./wc-runtime-soyJW63L.js";
import { defineComponent as N, ref as r, onMounted as V, watch as g, onBeforeUnmount as W, openBlock as c, createElementBlock as u, createVNode as p, unref as d, createElementVNode as a, toDisplayString as _, Fragment as z, normalizeStyle as w, createCommentVNode as B, nextTick as D } from "vue";
import { Icon as v } from "@iconify/vue";
import { api as I, define as M } from "@wippy-fe/proxy";
import { s as F } from "./styles-XirkWmqC.js";
const j = { class: "pptxv" }, K = {
  key: 0,
  class: "rv-state"
}, O = {
  key: 1,
  class: "rv-state err"
}, $ = ["innerHTML"], q = { class: "pptxv-nav" }, A = ["disabled"], G = { class: "pptxv-count" }, J = ["disabled"], x = 960, y = 540, Q = /* @__PURE__ */ N({
  __name: "RenderPptx",
  setup(k) {
    const b = R(), m = r(!1), i = r(""), n = r([]), t = r(0), l = r(null), f = r(1);
    let o = null;
    function h() {
      const e = l.value?.clientWidth;
      e && e > 0 && (f.value = e / x);
    }
    async function T() {
      i.value = "", n.value = [], t.value = 0;
      const e = b.value?.sourceUrl;
      if (e) {
        m.value = !0;
        try {
          const { data: s } = await I.get(e, { responseType: "arraybuffer" }), [{ pptxToHtml: H }, { sanitizeSlideHtml: L }] = await Promise.all([
            import("./index-BGM9Ur-w.js"),
            import("./slide-html-CFx2Vi-D.js")
          ]), P = await H(s, { width: x, height: y, scaleToFit: !0 });
          n.value = P.map(L), await D(), h();
        } catch (s) {
          i.value = s?.response?.data?.error || s?.message || "could not render presentation";
        } finally {
          m.value = !1;
        }
      }
    }
    function E() {
      t.value > 0 && t.value--;
    }
    function S() {
      t.value < n.value.length - 1 && t.value++;
    }
    return V(() => {
      o = new ResizeObserver(h), l.value && o.observe(l.value);
    }), g(() => b.value?.sourceUrl, T, { immediate: !0 }), g(l, (e) => {
      e && o && (o.observe(e), h());
    }), W(() => {
      o?.disconnect(), o = null, n.value = [];
    }), (e, s) => (c(), u("div", j, [
      m.value ? (c(), u("div", K, [
        p(d(v), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        s[0] || (s[0] = a("span", null, "Rendering slides…", -1))
      ])) : i.value ? (c(), u("div", O, [
        p(d(v), {
          icon: "tabler:alert-circle",
          "aria-hidden": "true"
        }),
        a("span", null, _(i.value), 1)
      ])) : n.value.length ? (c(), u(z, { key: 2 }, [
        a("div", {
          ref_key: "frame",
          ref: l,
          class: "pptxv-frame",
          style: w({ height: y * f.value + "px" })
        }, [
          a("div", {
            class: "pptxv-stage",
            style: w({ width: x + "px", height: y + "px", transform: `scale(${f.value})` }),
            innerHTML: n.value[t.value]
          }, null, 12, $)
        ], 4),
        a("div", q, [
          a("button", {
            class: "pptxv-btn",
            disabled: t.value === 0,
            "aria-label": "Previous slide",
            onClick: E
          }, [
            p(d(v), {
              icon: "tabler:chevron-left",
              "aria-hidden": "true"
            })
          ], 8, A),
          a("span", G, _(t.value + 1) + " / " + _(n.value.length), 1),
          a("button", {
            class: "pptxv-btn",
            disabled: t.value >= n.value.length - 1,
            "aria-label": "Next slide",
            onClick: S
          }, [
            p(d(v), {
              icon: "tabler:chevron-right",
              "aria-hidden": "true"
            })
          ], 8, J)
        ])
      ], 64)) : B("", !0)
    ]));
  }
}), X = {
  type: "object",
  properties: {
    "source-url": { type: "string", default: "", description: "URL to fetch the .pptx bytes from (auth via proxy)." }
  }
};
class C extends U {
  static get wippyConfig() {
    return {
      propsSchema: X,
      hostCssKeys: ["themeConfigUrl"],
      inlineCss: F
    };
  }
  static get vueConfig() {
    return { rootComponent: Q };
  }
}
async function ae() {
  return C;
}
M(import.meta.url, C);
export {
  ae as webComponent
};
//# sourceMappingURL=render-pptx.js.map
