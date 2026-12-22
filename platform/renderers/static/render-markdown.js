import { u as K, W as J } from "./wc-runtime-soyJW63L.js";
import { defineComponent as Q, ref as I, onBeforeUnmount as P, watch as _, computed as X, onMounted as Y, shallowRef as Z, openBlock as b, createElementBlock as L, unref as c, createVNode as z, createElementVNode as w, createCommentVNode as T, toDisplayString as ee, Fragment as O, renderList as te, createBlock as U, Teleport as oe, nextTick as re } from "vue";
import { Icon as q } from "@iconify/vue";
import { on as le, api as ne, define as ae } from "@wippy-fe/proxy";
import { u as ie, n as se, _ as ce } from "./TablePager.vue_vue_type_script_setup_true_lang-L_0P31hE.js";
import { s as de } from "./styles-CfqCa6g7.js";
const H = ["#2f7fe0", "#e0661f", "#079e80", "#c2850a", "#d6548d", "#2e9e3a", "#7e6ae6", "#e04c4d"], k = "#000000", [F, , , , , , , E] = H;
function ue(o) {
  const e = h(o);
  if (e) return { rgb: e, alpha: 1 };
  const [l, ...r] = o.trim().split(/[\s(),/]+/).filter(Boolean), t = l === "color" && r[0] === "srgb";
  if (!t && l !== "rgba") return null;
  const [n, a, i, d = 1] = (t ? r.slice(1) : r).map(Number);
  return [n, a, i, d].some(Number.isNaN) ? null : { rgb: t ? [n * 255, a * 255, i * 255] : [n, a, i], alpha: d };
}
function me(o, e) {
  const l = [];
  let r = h(e);
  for (let t = o; t; t = t.parentElement ?? t.getRootNode().host ?? null) {
    const n = ue(getComputedStyle(t).backgroundColor);
    if (!(!n || n.alpha === 0)) {
      if (n.alpha === 1) {
        r = n.rgb;
        break;
      }
      l.unshift(n);
    }
  }
  return r ? R(l.reduce((t, { rgb: n, alpha: a }) => n.map((i, d) => i * a + t[d] * (1 - a)), r)) : e;
}
const R = (o) => `#${o.map((e) => Math.round(e).toString(16).padStart(2, "0")).join("")}`;
function h(o) {
  const e = /^#([\da-f]{3}|[\da-f]{6})$/i.exec(o.trim())?.[1];
  if (e) return [0, 1, 2].map((r) => Number.parseInt(e.length === 3 ? e[r].repeat(2) : e.slice(r * 2, r * 2 + 2), 16));
  const l = /^rgb\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)\s*\)$/i.exec(o.trim());
  return l ? [Number(l[1]), Number(l[2]), Number(l[3])] : null;
}
function j([o, e, l]) {
  const [r, t, n] = [o, e, l].map((a) => a / 255).map((a) => a <= 0.03928 ? a / 12.92 : ((a + 0.055) / 1.055) ** 2.4);
  return 0.2126 * r + 0.7152 * t + 0.0722 * n;
}
function A(o, e) {
  const [l, r] = [h(o), h(e)];
  if (!l || !r) return Number.NaN;
  const [t, n] = [j(l), j(r)].sort((a, i) => a - i);
  return (n + 0.05) / (t + 0.05);
}
function x(o, e, l) {
  const [r, t] = [h(o), h(e)];
  return !r || !t ? e : R(r.map((n, a) => n * l + t[a] * (1 - l)));
}
const v = (o, e, l) => Object.fromEntries(Array.from({ length: e }, (r, t) => [`${o}${t}`, l(t)]));
function pe({ surface: o, ink: e, fontFamily: l, fontSize: r }) {
  const t = x(e, o, 0.08), n = x(e, o, 0.6), a = H.map((m) => [0, 0.1, 0.2, 0.3].map((p) => x(e, m, p)).find((p) => A(p, o) >= 3) ?? m), i = (m) => a[m % a.length], d = (m) => m < 11 ? i(m) : t, S = (m) => m < 11 ? k : e;
  return {
    fontFamily: l,
    fontSize: r,
    background: o,
    primaryColor: o,
    secondaryColor: o,
    tertiaryColor: o,
    primaryBorderColor: e,
    secondaryBorderColor: e,
    tertiaryBorderColor: e,
    primaryTextColor: e,
    secondaryTextColor: e,
    tertiaryTextColor: e,
    textColor: e,
    lineColor: e,
    arrowheadColor: e,
    edgeLabelBackground: o,
    // Notes, sequence, entities, architecture
    noteBkgColor: t,
    noteTextColor: e,
    noteBorderColor: n,
    activationBkgColor: t,
    activationBorderColor: e,
    rowOdd: o,
    rowEven: t,
    archEdgeColor: n,
    archEdgeArrowColor: n,
    archGroupBorderColor: n,
    // Gantt
    altSectionBkgColor: t,
    excludeBkgColor: t,
    gridColor: x(e, o, 0.3),
    activeTaskBkgColor: x(F, o, 0.2),
    activeTaskBorderColor: F,
    doneTaskBkgColor: t,
    doneTaskBorderColor: n,
    critBkgColor: x(E, o, 0.2),
    critBorderColor: E,
    todayLineColor: E,
    vertLineColor: e,
    taskTextClickableColor: e,
    // Mind map, timeline, kanban, git
    ...v("cScale", 12, d),
    ...v("cScaleLabel", 12, S),
    ...v("cScaleInv", 12, () => e),
    ...v("git", 8, i),
    ...v("gitBranchLabel", 8, () => k),
    ...v("gitInv", 8, () => e),
    commitLabelColor: e,
    commitLabelBackground: t,
    tagLabelColor: e,
    tagLabelBackground: t,
    tagLabelBorder: n,
    // Pie and chart
    ...Object.fromEntries(Array.from({ length: 12 }, (m, p) => [`pie${p + 1}`, i(p)])),
    pieOpacity: "1",
    pieSectionTextColor: k,
    pieStrokeColor: e,
    pieOuterStrokeColor: e,
    xyChart: {
      backgroundColor: o,
      titleColor: e,
      dataLabelColor: k,
      legendTextColor: e,
      xAxisTitleColor: e,
      xAxisLabelColor: e,
      xAxisTickColor: e,
      xAxisLineColor: e,
      yAxisTitleColor: e,
      yAxisLabelColor: e,
      yAxisTickColor: e,
      yAxisLineColor: e,
      plotColorPalette: a.join(",")
    },
    radar: { axisColor: e, axisStrokeWidth: 2, axisLabelFontSize: 12, curveOpacity: 0.5, curveStrokeWidth: 2, graticuleColor: n, graticuleStrokeWidth: 1, graticuleOpacity: 0.15, legendBoxSize: 12, legendFontSize: 12 },
    packet: { startByteColor: e, endByteColor: e, labelColor: e, titleColor: e, blockStrokeColor: n, blockFillColor: t }
  };
}
function fe(o) {
  return [
    // The line of an edge runs behind its label, not through it.
    ".edgeLabel rect { opacity: 1 !important; }",
    // The label of these mind map shapes is placed by its middle, as in a flowchart.
    ".mindmap-node > :is(rect, circle, polygon):first-child ~ .label text { text-anchor: middle; }",
    // The flows of a sankey multiply with the page, which leaves nothing on a dark one. They lie over the labels, so they
    // are drawn light.
    ".links .link { mix-blend-mode: normal !important; stroke-opacity: 0.25; }",
    // C4 writes the grey of its relations into the drawing.
    `text[fill="#444444"] { fill: ${o}; }`,
    `:is(line, path)[stroke="#444444"] { stroke: ${o}; }`
  ].join(`
`);
}
function ge(o) {
  for (const e of o.querySelectorAll(':is(.node, .cluster) > [style*="fill"]')) {
    if (!e.style.getPropertyValue("fill")) continue;
    const l = getComputedStyle(e).getPropertyValue("fill") || e.style.getPropertyValue("fill");
    if (!h(l)) continue;
    const r = A("#000000", l) >= A("#ffffff", l) ? "#000000" : "#ffffff";
    for (const t of e.parentElement?.querySelectorAll(":scope > :is(.label, .cluster-label) text") ?? [])
      t.style.getPropertyValue("fill") || t.style.setProperty("fill", r, "important");
  }
}
const Ce = {
  key: 0,
  class: "rv-state"
}, ye = {
  key: 1,
  class: "rv-state err"
}, be = ["aria-busy", "innerHTML"], he = ["innerHTML"], xe = /* @__PURE__ */ Q({
  __name: "RenderMarkdown",
  setup(o) {
    const e = K(), l = ie(), { result: r, loading: t, error: n } = l, a = I(!1);
    let i = 0, d = 0;
    const S = I(null);
    P(() => {
      i++, d++;
    });
    async function m() {
      const f = ++i;
      l.clear(), a.value = !1;
      const C = e.value?.source;
      if (typeof C == "string" && C.trim()) {
        l.markdown(C);
        return;
      }
      const u = e.value?.sourceUrl;
      if (u) {
        a.value = !0;
        try {
          const { data: s } = await ne.get(u, { responseType: "text" });
          if (f !== i) return;
          l.markdown(typeof s == "string" ? s : String(s ?? ""));
        } catch (s) {
          if (f !== i) return;
          n.value = s instanceof Error ? s.message : "Could not load content";
        } finally {
          f === i && (a.value = !1);
        }
      }
    }
    _(() => [e.value?.source, e.value?.sourceUrl], m, { immediate: !0 });
    const p = X(() => r.value?.kind === "markdown" ? r.value.html : ""), N = /* @__PURE__ */ new WeakMap();
    async function B() {
      const f = ++d;
      if (await re(), f !== d) return;
      const C = [...S.value?.querySelectorAll(".md-mermaid") ?? []];
      for (const u of C) {
        const s = N.get(u) ?? u.textContent ?? "";
        N.set(u, s);
        try {
          const { default: y } = await import("./mermaid.core-DJeXRsDf.js").then((G) => G.cb);
          if (f !== d) return;
          const g = getComputedStyle(u);
          y.initialize({
            startOnLoad: !1,
            securityLevel: "strict",
            htmlLabels: !1,
            theme: "base",
            themeCSS: fe(g.color),
            themeVariables: pe({
              surface: me(u, g.getPropertyValue("--p-content-background").trim()),
              ink: g.color,
              fontFamily: g.fontFamily,
              fontSize: g.fontSize
            })
          });
          const { svg: D } = await y.render(`md-mermaid-${crypto.randomUUID()}`, s);
          if (f !== d) return;
          u.innerHTML = D, ge(u);
        } catch (y) {
          if (f !== d) return;
          const g = document.createElement("div");
          g.className = "md-mermaid-error", g.textContent = `Diagram could not render: ${y instanceof Error ? y.message : String(y)}`, u.replaceChildren(s, g);
        }
      }
    }
    _(p, B, { immediate: !0 });
    const M = window.matchMedia("(prefers-color-scheme: dark)");
    let V;
    Y(() => {
      M.addEventListener("change", B), V = le("@theme", B);
    }), P(() => {
      M.removeEventListener("change", B), V?.();
    });
    const $ = Z([]);
    return _(p, () => {
      $.value = [...S.value?.querySelectorAll(".md-table") ?? []];
    }, { flush: "post", immediate: !0 }), (f, C) => (b(), L("div", null, [
      a.value || c(t) && !c(r) ? (b(), L("div", Ce, [
        z(c(q), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        C[0] || (C[0] = w("span", null, "Loading…", -1))
      ])) : T("", !0),
      c(n) ? (b(), L("div", ye, [
        z(c(q), {
          icon: "tabler:alert-circle",
          "aria-hidden": "true"
        }),
        w("span", null, ee(c(n)), 1)
      ])) : T("", !0),
      c(r)?.kind === "markdown" ? (b(), L(O, { key: 2 }, [
        w("div", {
          ref_key: "body",
          ref: S,
          class: "md markdown-body",
          "aria-busy": c(t),
          innerHTML: c(r).html
        }, null, 8, be),
        (b(!0), L(O, null, te($.value, (u, s) => (b(), U(oe, {
          key: s,
          to: u
        }, [
          c(se)(c(r).tables[s]) ? (b(), U(ce, {
            key: 0,
            size: c(r).tables[s],
            page: c(r).pages[s],
            busy: c(t),
            onChange: (y) => c(l).page(s, y)
          }, null, 8, ["size", "page", "busy", "onChange"])) : T("", !0),
          w("div", {
            class: "md-table-page",
            innerHTML: c(r).tableHtml[s]
          }, null, 8, he)
        ], 8, ["to"]))), 128))
      ], 64)) : T("", !0)
    ]));
  }
}), ve = {
  type: "object",
  properties: {
    source: { type: "string", default: "", description: "Markdown/plain text to render inline." },
    "source-url": { type: "string", default: "", description: "URL to fetch the source text from (auth via proxy) when source is empty." }
  }
};
class W extends J {
  static get wippyConfig() {
    return {
      propsSchema: ve,
      hostCssKeys: ["themeConfigUrl"],
      inlineCss: de
    };
  }
  static get vueConfig() {
    return { rootComponent: xe };
  }
}
async function _e() {
  return W;
}
ae(import.meta.url, W);
export {
  _e as webComponent
};
//# sourceMappingURL=render-markdown.js.map
