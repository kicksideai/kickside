import { computed as v, defineComponent as C, ref as o, onMounted as S, openBlock as g, createElementBlock as h, Fragment as b, toDisplayString as k, createCommentVNode as x, createVNode as P, unref as B } from "vue";
import { api as m } from "@wippy-fe/proxy";
import { u as M, j as N } from "./wc-runtime-BREvwtdZ.js";
import { e as c } from "./WcMount.vue_vue_type_script_setup_true_lang-DeFg3QZK.js";
import { _ as O } from "./AgentForm.vue_vue_type_script_setup_true_lang-BX-vP35T.js";
import { l as V } from "./toolCatalog-W6OjlU7E.js";
function j(f) {
  return v(() => {
    const a = f.value;
    return a ? (typeof a.parentId == "string" ? a.parentId : "").trim() : "";
  });
}
const A = {
  key: 0,
  class: "kx-err",
  role: "alert",
  "data-testid": "agent-options-error"
}, z = /* @__PURE__ */ C({
  __name: "AgentEdit",
  setup(f) {
    const a = M(), r = N(), _ = v(() => {
      const t = a.value;
      return t.componentId || t.entryId || (t.parentId ? "" : t.route || "");
    }), s = v(() => _.value || null), w = j(a), i = o([]), u = o([]), d = o([]), p = o([]), n = o("");
    function l(t) {
      return t?.response?.status === 404;
    }
    async function y() {
      n.value = "";
      const t = [];
      try {
        const { data: e } = await m.get("/api/v1/agents/traits");
        if (e?.success === !1 && e?.error) throw new Error(String(e.error));
        i.value = e?.success ? e.traits || [] : [];
      } catch (e) {
        i.value = [], l(e) || t.push(c(e, "could not load capabilities"));
      }
      try {
        u.value = await V();
      } catch (e) {
        u.value = [], l(e) || t.push(c(e, "could not load tools"));
      }
      try {
        const { data: e } = await m.get("/api/v1/models/list?capability=generate", { headers: { "Cache-Control": "no-cache", Pragma: "no-cache" } });
        if (e?.success === !1 && e?.error) throw new Error(String(e.error));
        d.value = e?.success ? e.models || [] : [];
      } catch (e) {
        d.value = [], l(e) || t.push(c(e, "could not load models"));
      }
      try {
        const { data: e } = await m.get("/api/v1/user-agents");
        if (e?.success === !1 && e?.error) throw new Error(String(e.error));
        p.value = e?.success ? e.agents || [] : [];
      } catch (e) {
        p.value = [], l(e) || t.push(c(e, "could not load agents"));
      }
      t.length && (n.value = t[0]);
    }
    S(y);
    function I(t) {
      s.value ? r("saved", { id: t || s.value }) : r("created", { id: t || "" });
    }
    function E() {
      r("close", { id: s.value || "" });
    }
    return (t, e) => (g(), h(b, null, [
      n.value ? (g(), h("div", A, k(n.value), 1)) : x("", !0),
      P(O, {
        open: !0,
        embedded: !0,
        "agent-id": s.value,
        "parent-id": B(w).value,
        traits: i.value,
        tools: u.value,
        models: d.value,
        agents: p.value,
        onSaved: I,
        onClose: E
      }, null, 8, ["agent-id", "parent-id", "traits", "tools", "models", "agents"])
    ], 64));
  }
});
export {
  z as default
};
//# sourceMappingURL=AgentEdit-DsP6rBRs.js.map
