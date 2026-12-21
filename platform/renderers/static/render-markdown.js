import { u as F, W } from "./wc-runtime-soyJW63L.js";
import { defineComponent as $, ref as M, onBeforeUnmount as E, watch as w, computed as A, onMounted as I, shallowRef as O, openBlock as i, createElementBlock as d, unref as t, createVNode as U, createElementVNode as g, createCommentVNode as h, toDisplayString as j, Fragment as V, renderList as G, createBlock as H, Teleport as K, nextTick as J } from "vue";
import { Icon as z } from "@iconify/vue";
import { on as Q, api as X, define as Y } from "@wippy-fe/proxy";
import { u as Z, n as ee, _ as te } from "./TablePager.vue_vue_type_script_setup_true_lang-L_0P31hE.js";
import { s as re } from "./styles-Cz-ifHZi.js";
const oe = {
  key: 0,
  class: "rv-state"
}, ne = {
  key: 1,
  class: "rv-state err"
}, ae = ["aria-busy", "innerHTML"], se = ["innerHTML"], le = /* @__PURE__ */ $({
  __name: "RenderMarkdown",
  setup(P) {
    const p = F(), u = Z(), { result: n, loading: v, error: k } = u, f = M(!1);
    let m = 0, c = 0;
    const C = M(null);
    E(() => {
      m++, c++;
    });
    async function q() {
      const a = ++m;
      u.clear(), f.value = !1;
      const s = p.value?.source;
      if (typeof s == "string" && s.trim()) {
        u.markdown(s);
        return;
      }
      const o = p.value?.sourceUrl;
      if (o) {
        f.value = !0;
        try {
          const { data: e } = await X.get(o, { responseType: "text" });
          if (a !== m) return;
          u.markdown(typeof e == "string" ? e : String(e ?? ""));
        } catch (e) {
          if (a !== m) return;
          k.value = e instanceof Error ? e.message : "Could not load content";
        } finally {
          a === m && (f.value = !1);
        }
      }
    }
    w(() => [p.value?.source, p.value?.sourceUrl], q, { immediate: !0 });
    const _ = A(() => n.value?.kind === "markdown" ? n.value.html : ""), x = /* @__PURE__ */ new WeakMap();
    async function y() {
      const a = ++c;
      if (await J(), a !== c) return;
      const s = [...C.value?.querySelectorAll(".md-mermaid") ?? []];
      for (const o of s) {
        const e = x.get(o) ?? o.textContent ?? "";
        x.set(o, e);
        try {
          const { default: l } = await import("./mermaid.core-DdcjU-G4.js").then((R) => R.cb);
          if (a !== c) return;
          const r = getComputedStyle(o), b = r.getPropertyValue("--p-content-background").trim(), D = r.getPropertyValue("--p-content-border-color").trim();
          l.initialize({
            startOnLoad: !1,
            securityLevel: "strict",
            htmlLabels: !1,
            theme: "base",
            themeVariables: {
              primaryColor: b,
              secondaryColor: b,
              tertiaryColor: b,
              primaryBorderColor: D,
              primaryTextColor: r.color,
              secondaryTextColor: r.color,
              tertiaryTextColor: r.color,
              textColor: r.color,
              lineColor: r.color,
              pieStrokeColor: r.color,
              pieOuterStrokeColor: r.color,
              fontFamily: r.fontFamily,
              fontSize: r.fontSize
            }
          });
          const { svg: N } = await l.render(`md-mermaid-${crypto.randomUUID()}`, e);
          if (a !== c) return;
          o.innerHTML = N;
        } catch (l) {
          if (a !== c) return;
          const r = document.createElement("div");
          r.className = "md-mermaid-error", r.textContent = `Diagram could not render: ${l instanceof Error ? l.message : String(l)}`, o.replaceChildren(e, r);
        }
      }
    }
    w(_, y, { immediate: !0 });
    const S = window.matchMedia("(prefers-color-scheme: dark)");
    let L;
    I(() => {
      S.addEventListener("change", y), L = Q("@theme", y);
    }), E(() => {
      S.removeEventListener("change", y), L?.();
    });
    const T = O([]);
    return w(_, () => {
      T.value = [...C.value?.querySelectorAll(".md-table") ?? []];
    }, { flush: "post", immediate: !0 }), (a, s) => (i(), d("div", null, [
      f.value || t(v) && !t(n) ? (i(), d("div", oe, [
        U(t(z), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        s[0] || (s[0] = g("span", null, "Loading…", -1))
      ])) : h("", !0),
      t(k) ? (i(), d("div", ne, [
        U(t(z), {
          icon: "tabler:alert-circle",
          "aria-hidden": "true"
        }),
        g("span", null, j(t(k)), 1)
      ])) : h("", !0),
      t(n)?.kind === "markdown" ? (i(), d(V, { key: 2 }, [
        g("div", {
          ref_key: "body",
          ref: C,
          class: "md markdown-body",
          "aria-busy": t(v),
          innerHTML: t(n).html
        }, null, 8, ae),
        (i(!0), d(V, null, G(T.value, (o, e) => (i(), H(K, {
          key: e,
          to: o
        }, [
          t(ee)(t(n).tables[e]) ? (i(), H(te, {
            key: 0,
            size: t(n).tables[e],
            page: t(n).pages[e],
            busy: t(v),
            onChange: (l) => t(u).page(e, l)
          }, null, 8, ["size", "page", "busy", "onChange"])) : h("", !0),
          g("div", {
            class: "md-table-page",
            innerHTML: t(n).tableHtml[e]
          }, null, 8, se)
        ], 8, ["to"]))), 128))
      ], 64)) : h("", !0)
    ]));
  }
}), ie = {
  type: "object",
  properties: {
    source: { type: "string", default: "", description: "Markdown/plain text to render inline." },
    "source-url": { type: "string", default: "", description: "URL to fetch the source text from (auth via proxy) when source is empty." }
  }
};
class B extends W {
  static get wippyConfig() {
    return {
      propsSchema: ie,
      hostCssKeys: ["themeConfigUrl"],
      inlineCss: re
    };
  }
  static get vueConfig() {
    return { rootComponent: le };
  }
}
async function ye() {
  return B;
}
Y(import.meta.url, B);
export {
  ye as webComponent
};
//# sourceMappingURL=render-markdown.js.map
