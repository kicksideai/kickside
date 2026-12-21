import { defineComponent as q, computed as i, ref as d, watch as L, openBlock as t, createBlock as F, unref as y, createSlots as G, withCtx as b, createElementBlock as s, createVNode as w, createTextVNode as M, toDisplayString as u, createElementVNode as $, createCommentVNode as O, withModifiers as J } from "vue";
import { Icon as N } from "@iconify/vue";
import { s as K } from "./index-C0XqM6a5.js";
import { s as Q } from "./index-Dyz2Y1HA.js";
import { api as W } from "@wippy-fe/proxy";
import { e as X } from "./errMsg-CxKGcp1F.js";
import { u as Y, a as Z } from "./wc-runtime-Bm6CmkcG.js";
import { p as R } from "./pickerValue-SPnnNBeX.js";
const ee = () => Y(), oe = () => Z(), ne = {
  key: 0,
  class: "cn-val"
}, le = {
  key: 0,
  class: "cn-val-label"
}, te = {
  key: 1,
  class: "cn-val-label cn-val-muted"
}, ae = {
  key: 2,
  class: "cn-val-label cn-val-muted"
}, se = { class: "cn-val-id" }, ce = {
  key: 1,
  class: "cn-ph"
}, re = { class: "cn-opt-label" }, ie = {
  key: 0,
  class: "cn-opt-meta"
}, ue = {
  key: 0,
  class: "cn-empty"
}, ve = {
  key: 1,
  class: "cn-empty cn-empty-error",
  role: "alert"
}, de = {
  key: 2,
  class: "cn-empty"
}, pe = { class: "cn-footer" }, me = {
  key: 0,
  class: "cn-empty cn-empty-error",
  role: "alert"
}, Se = /* @__PURE__ */ q({
  __name: "ConnectionPicker",
  setup(fe) {
    const n = ee(), _ = oe(), x = i(() => n.value?.source || "/api/v1/connections"), B = i(() => {
      const e = (n.value?.providers || "").split(",").map((a) => a.trim()).filter(Boolean), o = (n.value?.provider || "").trim();
      return o && !e.includes(o) && e.push(o), e;
    }), A = i(() => (n.value?.replyOnly ?? "true") !== "false"), C = i(() => (n.value?.label || "").trim() || "connection"), E = i(() => n.value?.placeholder || `Select a ${C.value}…`), p = d([]), v = d(!1), c = d(!1), l = d(""), S = d(!1), r = d("");
    function h(e) {
      return typeof e == "string" ? e : e == null ? "" : String(e);
    }
    async function g() {
      if (!c.value) {
        c.value = !0, l.value = "";
        try {
          const e = B.value.length ? B.value : [""], o = /* @__PURE__ */ new Set(), a = [];
          for (const P of e) {
            const T = P ? `${x.value}?provider=${encodeURIComponent(P)}&limit=100` : `${x.value}?limit=100`, { data: U } = await W.get(T), j = Array.isArray(U?.items) ? U.items : [];
            for (const f of j) {
              if (A.value && f.reply_provider !== !0) continue;
              const k = h(f.id);
              !k || o.has(k) || (o.add(k), a.push({ id: k, label: h(f.label) || `Untitled ${C.value}`, icon: h(f.icon) || "tabler:plug-connected", provider: h(f.provider) }));
            }
          }
          p.value = a, v.value = !0, _("load", void 0);
        } catch (e) {
          l.value = X(e, "Could not load connections."), _("error", { message: "failed to list connections", error: e });
        } finally {
          c.value = !1;
        }
      }
    }
    const I = i(() => c.value || !v.value && !l.value ? "Loading connections…" : l.value || "No connections."), m = i(() => p.value.find((e) => e.id === r.value) || null), z = i(() => !!r.value && !m.value && (c.value || !v.value));
    function D(e) {
      const o = e ?? "";
      r.value = o, _("change", { connection_id: o }), _("config-changed", { connection_id: o });
    }
    function H() {
      S.value = !0, v.value || g();
    }
    function V() {
      !r.value || m.value || c.value || g();
    }
    return L(() => [n.value?.value, n.value?.config], () => {
      r.value = R(n.value?.config, "connection_id") || R(n.value?.value, "connection_id"), V();
    }, { immediate: !0 }), L(() => [n.value?.source, n.value?.providers, n.value?.provider, n.value?.replyOnly], () => {
      v.value = !1, l.value = "", p.value = [], S.value ? g() : V();
    }), (e, o) => (t(), F(y(Q), {
      class: "cn-select",
      "model-value": r.value,
      options: p.value,
      "option-label": "label",
      "option-value": "id",
      "filter-fields": ["label", "provider"],
      filter: "",
      checkmark: "",
      placeholder: E.value,
      "empty-message": I.value,
      "empty-filter-message": c.value || l.value ? I.value : void 0,
      onBeforeShow: H,
      onHide: o[0] || (o[0] = (a) => S.value = !1),
      "onUpdate:modelValue": D
    }, G({
      value: b(() => [
        r.value ? (t(), s("span", ne, [
          w(y(N), {
            icon: m.value?.icon || "tabler:plug-connected",
            class: "cn-val-ico",
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          m.value ? (t(), s("span", le, u(m.value.label), 1)) : z.value ? (t(), s("span", te, "Resolving…")) : (t(), s("span", ae, [
            M("Unknown " + u(C.value), 1),
            $("span", se, u(r.value), 1)
          ]))
        ])) : (t(), s("span", ce, u(E.value), 1))
      ]),
      option: b(({ option: a }) => [
        w(y(N), {
          icon: a.icon,
          class: "cn-opt-ico",
          "aria-hidden": "true"
        }, null, 8, ["icon"]),
        $("span", re, u(a.label), 1),
        a.provider ? (t(), s("span", ie, u(a.provider), 1)) : O("", !0)
      ]),
      empty: b(() => [
        c.value || !v.value && !l.value ? (t(), s("span", ue, [
          w(y(N), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          o[1] || (o[1] = M(" Loading connections… ", -1))
        ])) : l.value ? (t(), s("span", ve, u(l.value), 1)) : (t(), s("span", de, "No connections."))
      ]),
      _: 2
    }, [
      l.value ? {
        name: "footer",
        fn: b(() => [
          $("div", pe, [
            p.value.length ? (t(), s("span", me, u(l.value), 1)) : O("", !0),
            w(y(K), {
              type: "button",
              size: "small",
              text: "",
              label: "Retry",
              onClick: J(g, ["stop"])
            })
          ])
        ]),
        key: "0"
      } : void 0
    ]), 1032, ["model-value", "options", "placeholder", "empty-message", "empty-filter-message"]));
  }
});
export {
  Se as default
};
//# sourceMappingURL=ConnectionPicker-Cbe19_Bs.js.map
