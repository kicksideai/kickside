import { defineComponent as q, ref as y, computed as i, watch as z, onMounted as A, onBeforeUnmount as G, openBlock as u, createBlock as R, unref as s, withCtx as C, createElementVNode as g, toDisplayString as c, createElementBlock as v, Fragment as B, createVNode as D, createTextVNode as f, withDirectives as L, createCommentVNode as W, normalizeClass as j } from "vue";
import { v as P } from "./cutTitle-D7TT1NGn.js";
import { Icon as S } from "@iconify/vue";
import { s as H } from "./index-BejYQJPF.js";
import { api as I } from "@wippy-fe/proxy";
import { u as J, a as K } from "./wc-runtime-Vcu3yWjv.js";
const Q = () => J(), X = () => K(), Y = { class: "mp-val" }, Z = { class: "mp-opt" }, ee = { class: "mp-opt-body" }, ae = { class: "mp-opt-title kx-cut" }, le = {
  key: 0,
  class: "mp-opt-sub kx-cut"
}, te = {
  class: "mp-empty",
  role: "status"
}, se = {
  class: "mp-empty",
  role: "status"
}, de = /* @__PURE__ */ q({
  __name: "ModelPicker",
  setup(oe) {
    const h = Q(), F = X(), r = y(!1), b = y(!1), p = y([]), _ = y([]);
    let d = 0, k = !1, N = !1;
    const m = i(() => h.value?.capability || "generate"), n = i(() => h.value?.mode === "classes"), o = i(() => {
      const e = h.value?.value;
      return typeof e == "string" ? e : "";
    });
    function x(e) {
      return typeof e == "string" && e.startsWith("class:");
    }
    function V(e) {
      return e && e.charAt(0).toUpperCase() + e.slice(1);
    }
    const E = i(() => p.value.find((e) => e.name === o.value)), M = i(() => x(o.value) ? _.value.find((e) => e.name === o.value.slice(6)) : void 0), O = i(() => x(o.value) ? M.value?.title || V(o.value.slice(6)) : E.value?.title || o.value || "Default model"), T = i(() => x(o.value) ? M.value?.icon || "tabler:category" : E.value?.provider_icon || "tabler:cpu"), U = i(() => {
      const e = [], t = new Set(p.value.map((a) => a.name)), l = m.value === "embed" ? [] : _.value.filter((a) => a.capability === m.value || a.models[0] && t.has(a.models[0].name));
      return l.length && e.push({
        group: "Classes",
        items: l.map((a) => ({
          value: `class:${a.name}`,
          title: a.title || V(a.name),
          subtitle: a.models[0]?.title || "",
          icon: a.icon || "tabler:category"
        }))
      }), p.value.length && !n.value && e.push({
        group: "Models",
        items: p.value.map((a) => ({
          value: a.name,
          title: a.title,
          subtitle: a.provider_title || "",
          icon: a.provider_icon || "tabler:cpu"
        }))
      }), e;
    });
    async function w() {
      if (r.value) return;
      const e = ++d, t = m.value;
      r.value = !0;
      try {
        const [l, a] = await Promise.all([
          I.get(`/api/v1/models/list?capability=${encodeURIComponent(t)}`),
          // Embedding selection remains model-only. Classes enrich the other
          // pickers; their availability must not hide a successful model list.
          t === "embed" ? Promise.resolve(null) : I.get("/api/v1/models/classes").catch(() => null)
        ]);
        if (e !== d || t !== m.value) return;
        b.value = !l?.data?.success || n.value && t !== "embed" && !a?.data?.success, l?.data?.success && (p.value = l.data.models || []), a?.data?.success && (_.value = a.data.classes || []);
      } catch {
        e === d && t === m.value && (b.value = !0);
      } finally {
        e === d && (r.value = !1);
      }
    }
    function $() {
      (N || b.value) && w(), N = !0;
    }
    return z(m, () => {
      d += 1, p.value = [], _.value = [], r.value = !1, b.value = !1, N = !1, k && w();
    }), A(() => {
      k = !0, w();
    }), G(() => {
      k = !1, d += 1;
    }), (e, t) => (u(), R(s(H), {
      class: "mp-select",
      "model-value": o.value,
      options: U.value,
      "option-group-label": "group",
      "option-group-children": "items",
      "option-label": "title",
      "option-value": "value",
      "filter-fields": ["title", "subtitle", "value"],
      filter: "",
      checkmark: "",
      "filter-placeholder": n.value ? "Search classes…" : "Search models…",
      placeholder: "Default model",
      "aria-label": s(h).label || "Choose model",
      pt: { label: { "aria-description": s(h).description || void 0 } },
      onBeforeShow: $,
      "onUpdate:modelValue": t[0] || (t[0] = (l) => s(F)("select", l ?? ""))
    }, {
      value: C(() => [
        g("span", Y, [
          D(s(S), {
            icon: T.value,
            class: "mp-val-ico",
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          L((u(), v("span", {
            class: j(["mp-val-label kx-cut", !o.value && "mp-muted"])
          }, [
            f(c(O.value), 1)
          ], 2)), [
            [s(P)]
          ])
        ])
      ]),
      option: C(({ option: l }) => [
        g("span", Z, [
          D(s(S), {
            icon: l.icon,
            class: "mp-opt-ico",
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          g("span", ee, [
            L((u(), v("span", ae, [
              f(c(l.title), 1)
            ])), [
              [s(P)]
            ]),
            l.subtitle ? L((u(), v("span", le, [
              f(c(l.subtitle), 1)
            ])), [
              [s(P)]
            ]) : W("", !0)
          ])
        ])
      ]),
      empty: C(() => [
        g("span", te, [
          r.value ? (u(), v(B, { key: 0 }, [
            D(s(S), {
              icon: "tabler:loader-2",
              class: "spin",
              "aria-hidden": "true"
            }),
            f(" " + c(n.value ? "Loading classes…" : "Loading models…"), 1)
          ], 64)) : b.value ? (u(), v(B, { key: 1 }, [
            f(c(n.value ? "Could not load classes" : "Could not load models"), 1)
          ], 64)) : (u(), v(B, { key: 2 }, [
            f(c(n.value ? "No classes available" : "No models available"), 1)
          ], 64))
        ])
      ]),
      emptyfilter: C(() => [
        g("span", se, c(r.value && !U.value.length ? n.value ? "Loading classes…" : "Loading models…" : n.value ? "No matching classes" : "No matching models"), 1)
      ]),
      _: 1
    }, 8, ["model-value", "options", "filter-placeholder", "aria-label", "pt"]));
  }
});
export {
  de as default
};
//# sourceMappingURL=ModelPicker-2zI6_hAB.js.map
