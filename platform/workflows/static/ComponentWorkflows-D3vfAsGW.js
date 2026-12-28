import { defineComponent as S, ref as u, computed as W, watch as B, onMounted as N, onBeforeUnmount as x, openBlock as l, createElementBlock as d, createElementVNode as t, createVNode as y, unref as m, createBlock as I, withCtx as L, createTextVNode as T, toDisplayString as V, createCommentVNode as q, nextTick as M } from "vue";
import { Icon as H } from "@iconify/vue";
import { loadByTagName as P } from "@wippy-fe/proxy";
import { u as j, a as A } from "./wc-runtime-BGqR6wyP.js";
import D from "primevue/message";
import O from "primevue/progressspinner";
const U = { class: "cw-root" }, z = { class: "cw-head" }, F = { class: "cw-head-icon" }, G = {
  key: 1,
  class: "cw-state"
}, J = {
  key: 2,
  class: "cw-section",
  "aria-label": "Event Workflows"
}, ee = /* @__PURE__ */ S({
  __name: "ComponentWorkflows",
  setup(K) {
    const f = j(), h = A(), p = u(null), i = u(!0), n = u("");
    let a = null, s = 0;
    const v = W(
      () => String(f.value?.componentInstanceId || f.value?.["component-instance-id"] || "").trim()
    );
    function w(o) {
      const e = o.detail;
      e?.route && h("navigate", { route: e.route });
    }
    function c() {
      a && (a.removeEventListener("navigate", w), a.remove(), a = null);
    }
    async function _(o, e, g, b) {
      if (!o || (await P(e, { timeoutMs: 8e3 }), b !== s)) return null;
      const r = document.createElement(e);
      for (const [E, C] of Object.entries(g)) r.setAttribute(E, C);
      return r.addEventListener("navigate", w), r.style.display = "block", o.replaceChildren(r), r;
    }
    async function k() {
      const o = ++s, e = v.value;
      if (n.value = "", !e) {
        c(), i.value = !1, n.value = "Component is required.";
        return;
      }
      if (i.value = !1, await M(), o === s) {
        c();
        try {
          a = await _(p.value, "kickside-automation-manager", {
            "component-id": e,
            mode: "component"
          }, o);
        } catch {
          o === s && (n.value = "Workflow controls could not load. Try refreshing this page.");
        }
      }
    }
    return B(v, () => {
      k();
    }), N(() => {
      k();
    }), x(() => {
      s++, c();
    }), (o, e) => (l(), d("div", U, [
      t("header", z, [
        t("span", F, [
          y(m(H), {
            icon: "tabler:route",
            "aria-hidden": "true"
          })
        ]),
        e[0] || (e[0] = t("span", { class: "cw-head-copy" }, [
          t("h1", null, "Workflows"),
          t("p", null, "Connect component events to typed Blocks or published Workflows.")
        ], -1))
      ]),
      n.value ? (l(), I(m(D), {
        key: 0,
        class: "cw-feedback",
        severity: "error",
        closable: !1
      }, {
        default: L(() => [
          T(V(n.value), 1)
        ]),
        _: 1
      })) : q("", !0),
      i.value ? (l(), d("div", G, [
        y(m(O), {
          class: "cw-spinner",
          "stroke-width": "4",
          "aria-label": "Loading Workflows"
        }),
        e[1] || (e[1] = t("span", null, "Loading Workflows…", -1))
      ])) : (l(), d("section", J, [
        t("div", {
          ref_key: "automationsHost",
          ref: p,
          class: "cw-host"
        }, null, 512)
      ]))
    ]));
  }
});
export {
  ee as default
};
