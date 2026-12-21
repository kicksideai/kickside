import { defineComponent as F, computed as c, ref as u, watch as M, openBlock as l, createBlock as G, unref as f, createSlots as J, withCtx as w, createElementBlock as s, createVNode as C, createTextVNode as O, toDisplayString as r, createElementVNode as N, createCommentVNode as R, withModifiers as K } from "vue";
import { Icon as x } from "@iconify/vue";
import { s as Q } from "./index-C0XqM6a5.js";
import { s as W } from "./index-Dyz2Y1HA.js";
import { api as X } from "@wippy-fe/proxy";
import { e as Y } from "./errMsg-CxKGcp1F.js";
import { u as Z, a as ee } from "./wc-runtime-Bm6CmkcG.js";
import { p as A } from "./pickerValue-SPnnNBeX.js";
const oe = () => Z(), ne = () => ee(), le = {
  key: 0,
  class: "cn-val"
}, te = {
  key: 0,
  class: "cn-val-label"
}, ae = {
  key: 1,
  class: "cn-val-label cn-val-muted"
}, se = {
  key: 2,
  class: "cn-val-label cn-val-muted"
}, ce = { class: "cn-val-id" }, ie = {
  key: 1,
  class: "cn-ph"
}, re = { class: "cn-opt-label" }, ue = {
  key: 0,
  class: "cn-opt-meta"
}, ve = {
  key: 0,
  class: "cn-empty"
}, de = {
  key: 1,
  class: "cn-empty cn-empty-error",
  role: "alert"
}, pe = {
  key: 2,
  class: "cn-empty"
}, me = { class: "cn-footer" }, fe = {
  key: 0,
  class: "cn-empty cn-empty-error",
  role: "alert"
}, $e = /* @__PURE__ */ F({
  __name: "ConnectionPicker",
  setup(ye) {
    const n = oe(), y = ne(), B = c(() => n.value?.source || "/api/v1/connections"), E = c(() => {
      const e = (n.value?.providers || "").split(",").map((a) => a.trim()).filter(Boolean), o = (n.value?.provider || "").trim();
      return o && !e.includes(o) && e.push(o), e;
    }), z = c(() => (n.value?.replyOnly ?? "true") !== "false"), S = c(() => (n.value?.label || "").trim() || "connection"), I = c(() => n.value?.placeholder || `Select a ${S.value}…`), v = u([]), _ = u(!1), d = u(!1), t = u(""), $ = u(!1), i = u("");
    function h(e) {
      return typeof e == "string" ? e : e == null ? "" : String(e);
    }
    async function g() {
      if (!d.value) {
        d.value = !0, t.value = "";
        try {
          const e = E.value.length ? E.value : [""], o = /* @__PURE__ */ new Set(), a = [];
          for (const U of e) {
            const j = U ? `${B.value}?provider=${encodeURIComponent(U)}&limit=100` : `${B.value}?limit=100`, { data: L } = await X.get(j), q = Array.isArray(L?.items) ? L.items : [];
            for (const m of q) {
              if (z.value && m.reply_provider !== !0) continue;
              const b = h(m.id);
              !b || o.has(b) || (o.add(b), a.push({ id: b, label: h(m.label) || `Untitled ${S.value}`, icon: h(m.icon) || "tabler:plug-connected", provider: h(m.provider) }));
            }
          }
          v.value = a, _.value = !0, y("load", void 0);
        } catch (e) {
          t.value = Y(e, "Could not load connections."), y("error", { message: "failed to list connections", error: e });
        } finally {
          d.value = !1;
        }
      }
    }
    const k = c(() => d.value || !_.value && !t.value), V = c(() => k.value ? "Loading connections…" : t.value || "No connections."), p = c(() => v.value.find((e) => e.id === i.value) || null), D = c(() => !!i.value && !p.value && k.value);
    function H(e) {
      const o = e ?? "";
      i.value = o, y("change", { connection_id: o }), y("config-changed", { connection_id: o });
    }
    function T() {
      $.value = !0, _.value || g();
    }
    function P() {
      !i.value || p.value || d.value || g();
    }
    return M(() => [n.value?.value, n.value?.config], () => {
      i.value = A(n.value?.config, "connection_id") || A(n.value?.value, "connection_id"), P();
    }, { immediate: !0 }), M(() => [n.value?.source, n.value?.providers, n.value?.provider, n.value?.replyOnly], () => {
      _.value = !1, t.value = "", v.value = [], $.value ? g() : P();
    }), (e, o) => (l(), G(f(W), {
      class: "cn-select",
      "model-value": i.value,
      options: v.value,
      "option-label": "label",
      "option-value": "id",
      "filter-fields": ["label", "provider"],
      filter: "",
      checkmark: "",
      placeholder: I.value,
      "empty-message": V.value,
      "empty-filter-message": k.value || t.value ? V.value : void 0,
      onBeforeShow: T,
      onHide: o[0] || (o[0] = (a) => $.value = !1),
      "onUpdate:modelValue": H
    }, J({
      value: w(() => [
        i.value ? (l(), s("span", le, [
          C(f(x), {
            icon: p.value?.icon || "tabler:plug-connected",
            class: "cn-val-ico",
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          p.value ? (l(), s("span", te, r(p.value.label), 1)) : D.value ? (l(), s("span", ae, "Resolving…")) : (l(), s("span", se, [
            O("Unknown " + r(S.value), 1),
            N("span", ce, r(i.value), 1)
          ]))
        ])) : (l(), s("span", ie, r(I.value), 1))
      ]),
      option: w(({ option: a }) => [
        C(f(x), {
          icon: a.icon,
          class: "cn-opt-ico",
          "aria-hidden": "true"
        }, null, 8, ["icon"]),
        N("span", re, r(a.label), 1),
        a.provider ? (l(), s("span", ue, r(a.provider), 1)) : R("", !0)
      ]),
      empty: w(() => [
        k.value ? (l(), s("span", ve, [
          C(f(x), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          o[1] || (o[1] = O(" Loading connections… ", -1))
        ])) : t.value ? (l(), s("span", de, r(t.value), 1)) : (l(), s("span", pe, "No connections."))
      ]),
      _: 2
    }, [
      t.value ? {
        name: "footer",
        fn: w(() => [
          N("div", me, [
            v.value.length ? (l(), s("span", fe, r(t.value), 1)) : R("", !0),
            C(f(Q), {
              type: "button",
              size: "small",
              text: "",
              label: "Retry",
              onClick: K(g, ["stop"])
            })
          ])
        ]),
        key: "0"
      } : void 0
    ]), 1032, ["model-value", "options", "placeholder", "empty-message", "empty-filter-message"]));
  }
});
export {
  $e as default
};
//# sourceMappingURL=ConnectionPicker-CONE96jA.js.map
