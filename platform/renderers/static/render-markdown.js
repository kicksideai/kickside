import { u as q, W as D } from "./wc-runtime-soyJW63L.js";
import { defineComponent as N, ref as x, onBeforeUnmount as R, watch as k, computed as F, shallowRef as $, openBlock as i, createElementBlock as d, unref as e, createVNode as T, createElementVNode as y, createCommentVNode as g, toDisplayString as A, Fragment as L, renderList as I, createBlock as S, Teleport as W, nextTick as j } from "vue";
import { Icon as M } from "@iconify/vue";
import { api as G, define as K } from "@wippy-fe/proxy";
import { u as O, n as J, _ as Q } from "./TablePager.vue_vue_type_script_setup_true_lang-L_0P31hE.js";
import { s as X } from "./styles-HTuIrRec.js";
const Y = {
  key: 0,
  class: "rv-state"
}, Z = {
  key: 1,
  class: "rv-state err"
}, ee = ["aria-busy", "innerHTML"], te = ["innerHTML"], re = /* @__PURE__ */ N({
  __name: "RenderMarkdown",
  setup(U) {
    const p = q(), u = O(), { result: o, loading: h, error: v } = u, f = x(!1);
    let m = 0, c = 0;
    const b = x(null);
    R(() => {
      m++, c++;
    });
    async function V() {
      const n = ++m;
      u.clear(), f.value = !1;
      const s = p.value?.source;
      if (typeof s == "string" && s.trim()) {
        u.markdown(s);
        return;
      }
      const a = p.value?.sourceUrl;
      if (a) {
        f.value = !0;
        try {
          const { data: t } = await G.get(a, { responseType: "text" });
          if (n !== m) return;
          u.markdown(typeof t == "string" ? t : String(t ?? ""));
        } catch (t) {
          if (n !== m) return;
          v.value = t instanceof Error ? t.message : "Could not load content";
        } finally {
          n === m && (f.value = !1);
        }
      }
    }
    k(() => [p.value?.source, p.value?.sourceUrl], V, { immediate: !0 });
    const w = F(() => o.value?.kind === "markdown" ? o.value.html : "");
    async function H() {
      const n = ++c;
      if (await j(), n !== c) return;
      const s = [...b.value?.querySelectorAll(".md-mermaid") ?? []];
      for (const a of s) {
        const t = a.textContent ?? "";
        try {
          const { default: l } = await import("./mermaid.core-DdcjU-G4.js").then((P) => P.cb);
          if (n !== c) return;
          const r = getComputedStyle(a), C = r.getPropertyValue("--p-content-background").trim(), z = r.getPropertyValue("--p-content-border-color").trim();
          l.initialize({
            startOnLoad: !1,
            securityLevel: "strict",
            htmlLabels: !1,
            theme: "base",
            themeVariables: {
              primaryColor: C,
              secondaryColor: C,
              tertiaryColor: C,
              primaryBorderColor: z,
              primaryTextColor: r.color,
              secondaryTextColor: r.color,
              tertiaryTextColor: r.color,
              textColor: r.color,
              lineColor: r.color,
              fontFamily: r.fontFamily,
              fontSize: r.fontSize
            }
          });
          const { svg: B } = await l.render(`md-mermaid-${crypto.randomUUID()}`, t);
          if (n !== c) return;
          a.innerHTML = B;
        } catch (l) {
          if (n !== c) return;
          const r = document.createElement("div");
          r.className = "md-mermaid-error", r.textContent = `Diagram could not render: ${l instanceof Error ? l.message : String(l)}`, a.appendChild(r);
        }
      }
    }
    k(w, H, { immediate: !0 });
    const _ = $([]);
    return k(w, () => {
      _.value = [...b.value?.querySelectorAll(".md-table") ?? []];
    }, { flush: "post", immediate: !0 }), (n, s) => (i(), d("div", null, [
      f.value || e(h) && !e(o) ? (i(), d("div", Y, [
        T(e(M), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        s[0] || (s[0] = y("span", null, "Loading…", -1))
      ])) : g("", !0),
      e(v) ? (i(), d("div", Z, [
        T(e(M), {
          icon: "tabler:alert-circle",
          "aria-hidden": "true"
        }),
        y("span", null, A(e(v)), 1)
      ])) : g("", !0),
      e(o)?.kind === "markdown" ? (i(), d(L, { key: 2 }, [
        y("div", {
          ref_key: "body",
          ref: b,
          class: "md markdown-body",
          "aria-busy": e(h),
          innerHTML: e(o).html
        }, null, 8, ee),
        (i(!0), d(L, null, I(_.value, (a, t) => (i(), S(W, {
          key: t,
          to: a
        }, [
          e(J)(e(o).tables[t]) ? (i(), S(Q, {
            key: 0,
            size: e(o).tables[t],
            page: e(o).pages[t],
            busy: e(h),
            onChange: (l) => e(u).page(t, l)
          }, null, 8, ["size", "page", "busy", "onChange"])) : g("", !0),
          y("div", {
            class: "md-table-page",
            innerHTML: e(o).tableHtml[t]
          }, null, 8, te)
        ], 8, ["to"]))), 128))
      ], 64)) : g("", !0)
    ]));
  }
}), oe = {
  type: "object",
  properties: {
    source: { type: "string", default: "", description: "Markdown/plain text to render inline." },
    "source-url": { type: "string", default: "", description: "URL to fetch the source text from (auth via proxy) when source is empty." }
  }
};
class E extends D {
  static get wippyConfig() {
    return {
      propsSchema: oe,
      hostCssKeys: ["themeConfigUrl"],
      inlineCss: X
    };
  }
  static get vueConfig() {
    return { rootComponent: re };
  }
}
async function ue() {
  return E;
}
K(import.meta.url, E);
export {
  ue as webComponent
};
//# sourceMappingURL=render-markdown.js.map
