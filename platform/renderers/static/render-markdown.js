import { u as R, W as $ } from "./wc-runtime-soyJW63L.js";
import { defineComponent as A, ref as M, onBeforeUnmount as B, watch as w, computed as F, onMounted as W, shallowRef as j, openBlock as i, createElementBlock as m, unref as r, createVNode as U, createElementVNode as g, createCommentVNode as h, toDisplayString as G, Fragment as H, renderList as K, createBlock as V, Teleport as J, nextTick as Q } from "vue";
import { Icon as z } from "@iconify/vue";
import { on as X, api as Y, define as Z } from "@wippy-fe/proxy";
import { u as ee, n as te, _ as re } from "./TablePager.vue_vue_type_script_setup_true_lang-L_0P31hE.js";
import { s as oe } from "./styles-Cz-ifHZi.js";
const ne = {
  key: 0,
  class: "rv-state"
}, ae = {
  key: 1,
  class: "rv-state err"
}, se = ["aria-busy", "innerHTML"], le = ["innerHTML"], ie = /* @__PURE__ */ A({
  __name: "RenderMarkdown",
  setup(q) {
    const p = R(), u = ee(), { result: s, loading: v, error: C } = u, f = M(!1);
    let d = 0, c = 0;
    const k = M(null);
    B(() => {
      d++, c++;
    });
    async function D() {
      const a = ++d;
      u.clear(), f.value = !1;
      const o = p.value?.source;
      if (typeof o == "string" && o.trim()) {
        u.markdown(o);
        return;
      }
      const n = p.value?.sourceUrl;
      if (n) {
        f.value = !0;
        try {
          const { data: t } = await Y.get(n, { responseType: "text" });
          if (a !== d) return;
          u.markdown(typeof t == "string" ? t : String(t ?? ""));
        } catch (t) {
          if (a !== d) return;
          C.value = t instanceof Error ? t.message : "Could not load content";
        } finally {
          a === d && (f.value = !1);
        }
      }
    }
    w(() => [p.value?.source, p.value?.sourceUrl], D, { immediate: !0 });
    const _ = F(() => s.value?.kind === "markdown" ? s.value.html : ""), S = ["#2f7fe0", "#e0661f", "#079e80", "#c2850a", "#d6548d", "#2e9e3a", "#7e6ae6", "#e04c4d"], I = {
      ...Object.fromEntries(Array.from({ length: 12 }, (a, o) => [`pie${o + 1}`, S[o % S.length]])),
      pieOpacity: "1",
      pieSectionTextColor: "#000000"
    }, x = /* @__PURE__ */ new WeakMap();
    async function y() {
      const a = ++c;
      if (await Q(), a !== c) return;
      const o = [...k.value?.querySelectorAll(".md-mermaid") ?? []];
      for (const n of o) {
        const t = x.get(n) ?? n.textContent ?? "";
        x.set(n, t);
        try {
          const { default: l } = await import("./mermaid.core-DdcjU-G4.js").then((O) => O.cb);
          if (a !== c) return;
          const e = getComputedStyle(n), b = e.getPropertyValue("--p-content-background").trim();
          l.initialize({
            startOnLoad: !1,
            securityLevel: "strict",
            htmlLabels: !1,
            theme: "base",
            themeVariables: {
              primaryColor: b,
              secondaryColor: b,
              tertiaryColor: b,
              primaryBorderColor: e.color,
              secondaryBorderColor: e.color,
              tertiaryBorderColor: e.color,
              noteBorderColor: e.color,
              primaryTextColor: e.color,
              secondaryTextColor: e.color,
              tertiaryTextColor: e.color,
              textColor: e.color,
              lineColor: e.color,
              pieStrokeColor: e.color,
              pieOuterStrokeColor: e.color,
              fontFamily: e.fontFamily,
              fontSize: e.fontSize,
              ...I
            }
          });
          const { svg: N } = await l.render(`md-mermaid-${crypto.randomUUID()}`, t);
          if (a !== c) return;
          n.innerHTML = N;
        } catch (l) {
          if (a !== c) return;
          const e = document.createElement("div");
          e.className = "md-mermaid-error", e.textContent = `Diagram could not render: ${l instanceof Error ? l.message : String(l)}`, n.replaceChildren(t, e);
        }
      }
    }
    w(_, y, { immediate: !0 });
    const L = window.matchMedia("(prefers-color-scheme: dark)");
    let T;
    W(() => {
      L.addEventListener("change", y), T = X("@theme", y);
    }), B(() => {
      L.removeEventListener("change", y), T?.();
    });
    const E = j([]);
    return w(_, () => {
      E.value = [...k.value?.querySelectorAll(".md-table") ?? []];
    }, { flush: "post", immediate: !0 }), (a, o) => (i(), m("div", null, [
      f.value || r(v) && !r(s) ? (i(), m("div", ne, [
        U(r(z), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        o[0] || (o[0] = g("span", null, "Loading…", -1))
      ])) : h("", !0),
      r(C) ? (i(), m("div", ae, [
        U(r(z), {
          icon: "tabler:alert-circle",
          "aria-hidden": "true"
        }),
        g("span", null, G(r(C)), 1)
      ])) : h("", !0),
      r(s)?.kind === "markdown" ? (i(), m(H, { key: 2 }, [
        g("div", {
          ref_key: "body",
          ref: k,
          class: "md markdown-body",
          "aria-busy": r(v),
          innerHTML: r(s).html
        }, null, 8, se),
        (i(!0), m(H, null, K(E.value, (n, t) => (i(), V(J, {
          key: t,
          to: n
        }, [
          r(te)(r(s).tables[t]) ? (i(), V(re, {
            key: 0,
            size: r(s).tables[t],
            page: r(s).pages[t],
            busy: r(v),
            onChange: (l) => r(u).page(t, l)
          }, null, 8, ["size", "page", "busy", "onChange"])) : h("", !0),
          g("div", {
            class: "md-table-page",
            innerHTML: r(s).tableHtml[t]
          }, null, 8, le)
        ], 8, ["to"]))), 128))
      ], 64)) : h("", !0)
    ]));
  }
}), ce = {
  type: "object",
  properties: {
    source: { type: "string", default: "", description: "Markdown/plain text to render inline." },
    "source-url": { type: "string", default: "", description: "URL to fetch the source text from (auth via proxy) when source is empty." }
  }
};
class P extends $ {
  static get wippyConfig() {
    return {
      propsSchema: ce,
      hostCssKeys: ["themeConfigUrl"],
      inlineCss: oe
    };
  }
  static get vueConfig() {
    return { rootComponent: ie };
  }
}
async function ge() {
  return P;
}
Z(import.meta.url, P);
export {
  ge as webComponent
};
//# sourceMappingURL=render-markdown.js.map
