import { defineComponent as z, computed as r, ref as m, watch as O, openBlock as t, createBlock as G, unref as c, withCtx as S, createElementVNode as A, createElementBlock as a, Fragment as D, createVNode as $, createTextVNode as u, withDirectives as k, toDisplayString as v, createCommentVNode as J } from "vue";
import { v as b } from "./cutTitle-D7TT1NGn.js";
import { Icon as B } from "@iconify/vue";
import { s as K } from "./index-BejYQJPF.js";
import { api as M } from "@wippy-fe/proxy";
import { u as Q, a as W } from "./wc-runtime-Vcu3yWjv.js";
import { p as L } from "./pickerValue-SPnnNBeX.js";
const X = () => Q(), Y = () => W(), Z = {
  key: 0,
  class: "cn-val"
}, ee = {
  key: 0,
  class: "cn-val-label kx-cut"
}, ne = {
  key: 1,
  class: "cn-val-label cn-val-muted kx-cut"
}, oe = {
  key: 2,
  class: "cn-val-label cn-val-muted kx-cut"
}, le = { class: "cn-val-id" }, te = {
  key: 1,
  class: "cn-ph"
}, ae = { class: "cn-opt-label kx-cut" }, se = {
  key: 0,
  class: "cn-opt-meta"
}, ce = { class: "cn-empty" }, he = /* @__PURE__ */ z({
  __name: "ConnectionPicker",
  setup(ie) {
    const o = X(), f = Y(), I = r(() => o.value?.source || "/api/v1/connections"), N = r(() => {
      const e = (o.value?.providers || "").split(",").map((l) => l.trim()).filter(Boolean), n = (o.value?.provider || "").trim();
      return n && !e.includes(n) && e.push(n), e;
    }), R = r(() => (o.value?.replyOnly ?? "true") !== "false"), w = r(() => (o.value?.label || "").trim() || "connection"), V = r(() => o.value?.placeholder || `Select a ${w.value}…`), h = m([]), y = m(!1), i = m(!1), x = m(!1), s = m("");
    function _(e) {
      return typeof e == "string" ? e : e == null ? "" : String(e);
    }
    async function C() {
      if (!i.value) {
        i.value = !0;
        try {
          const e = N.value.length ? N.value : [""], n = /* @__PURE__ */ new Set(), l = [];
          for (const P of e) {
            const j = P ? `${I.value}?provider=${encodeURIComponent(P)}&limit=100` : `${I.value}?limit=100`, { data: U } = await M.get(j), q = Array.isArray(U?.items) ? U.items : [];
            for (const p of q) {
              if (R.value && p.reply_provider !== !0) continue;
              const g = _(p.id);
              !g || n.has(g) || (n.add(g), l.push({ id: g, label: _(p.label) || `Untitled ${w.value}`, icon: _(p.icon) || "tabler:plug-connected", provider: _(p.provider) }));
            }
          }
          h.value = l, y.value = !0, f("load", void 0);
        } catch (e) {
          f("error", { message: "failed to list connections", error: e });
        } finally {
          i.value = !1;
        }
      }
    }
    const d = r(() => h.value.find((e) => e.id === s.value) || null), T = r(() => !!s.value && !d.value && (i.value || !y.value));
    function F(e) {
      const n = e ?? "";
      s.value = n, f("change", { connection_id: n }), f("config-changed", { connection_id: n });
    }
    function H() {
      x.value = !0, y.value || C();
    }
    function E() {
      !s.value || d.value || i.value || C();
    }
    return O(() => [o.value?.value, o.value?.config], () => {
      s.value = L(o.value?.config, "connection_id") || L(o.value?.value, "connection_id"), E();
    }, { immediate: !0 }), O(() => [o.value?.source, o.value?.providers, o.value?.provider, o.value?.replyOnly], () => {
      y.value = !1, h.value = [], x.value ? C() : E();
    }), (e, n) => (t(), G(c(K), {
      class: "cn-select",
      "model-value": s.value,
      options: h.value,
      "option-label": "label",
      "option-value": "id",
      "filter-fields": ["label", "provider"],
      filter: "",
      checkmark: "",
      placeholder: V.value,
      loading: i.value,
      onBeforeShow: H,
      onHide: n[0] || (n[0] = (l) => x.value = !1),
      "onUpdate:modelValue": F
    }, {
      value: S(() => [
        s.value ? (t(), a("span", Z, [
          $(c(B), {
            icon: d.value?.icon || "tabler:plug-connected",
            class: "cn-val-ico",
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          d.value ? k((t(), a("span", ee, [
            u(v(d.value.label), 1)
          ])), [
            [c(b)]
          ]) : T.value ? k((t(), a("span", ne, [...n[1] || (n[1] = [
            u("Resolving…", -1)
          ])])), [
            [c(b)]
          ]) : k((t(), a("span", oe, [
            u("Unknown " + v(w.value), 1),
            A("span", le, v(s.value), 1)
          ])), [
            [c(b)]
          ])
        ])) : (t(), a("span", te, v(V.value), 1))
      ]),
      option: S(({ option: l }) => [
        $(c(B), {
          icon: l.icon,
          class: "cn-opt-ico",
          "aria-hidden": "true"
        }, null, 8, ["icon"]),
        k((t(), a("span", ae, [
          u(v(l.label), 1)
        ])), [
          [c(b)]
        ]),
        l.provider ? (t(), a("span", se, v(l.provider), 1)) : J("", !0)
      ]),
      empty: S(() => [
        A("span", ce, [
          i.value ? (t(), a(D, { key: 0 }, [
            $(c(B), {
              icon: "tabler:loader-2",
              class: "spin",
              "aria-hidden": "true"
            }),
            n[2] || (n[2] = u(" Loading connections…", -1))
          ], 64)) : (t(), a(D, { key: 1 }, [
            u("No connections.")
          ], 64))
        ])
      ]),
      _: 1
    }, 8, ["model-value", "options", "placeholder", "loading"]));
  }
});
export {
  he as default
};
//# sourceMappingURL=ConnectionPicker-BEYKlM5M.js.map
