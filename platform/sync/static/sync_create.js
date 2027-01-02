import { u as w, a as I, W as A, P } from "./wc-runtime-B0OetHdg.js";
import { computed as k, watch as h, defineComponent as M, ref as c, onMounted as N, openBlock as f, createElementBlock as m, withModifiers as T, toDisplayString as x, createCommentVNode as O, createVNode as V, unref as R } from "vue";
import { loadByTagName as y, api as j, define as B } from "@wippy-fe/proxy";
import { u as F, e as _, _ as L } from "./SyncPipeline.vue_vue_type_script_setup_true_lang-CFvXHu2Z.js";
import { s as U } from "./styles-oSCtlFpE.js";
function d(n) {
  if (n == null || n === "") return {};
  const t = typeof n == "string" ? JSON.parse(n) : n;
  if (!t || typeof t != "object" || Array.isArray(t)) throw new Error("Install input must be an object.");
  return t;
}
function z(n) {
  return k(() => {
    const t = n.value;
    return t ? (typeof t.parentId == "string" ? t.parentId : "").trim() : "";
  });
}
function G(n, t, o) {
  h(
    () => n.value?.submitNonce,
    (r, l) => {
      r == null || r === "" || r === l || o?.value || t();
    }
  );
}
const H = {
  key: 0,
  class: "kx-2p-r-note"
}, K = {
  key: 0,
  class: "kx-alert",
  role: "alert"
}, W = "kickside.sync:sync", D = "wc-schema-form", J = "kickside-transform-assist", Y = /* @__PURE__ */ M({
  __name: "SyncCreate",
  setup(n) {
    const t = w(), o = I(), r = F({ managed: !1 }), l = c(!0), u = c(!1);
    h(u, (s) => o("submit-state", { saving: s }));
    const a = c(""), p = c(""), v = c(!1);
    G(t, g, u);
    const E = k(() => t.value.typeId || W), S = z(t);
    async function g() {
      if (l.value || u.value) return;
      if (p.value) {
        o("automation-installed", { success: !1, error: p.value });
        return;
      }
      const s = r.validationError.value;
      if (s) {
        a.value = s, o("automation-installed", { success: !1, error: s });
        return;
      }
      u.value = !0, a.value = "";
      try {
        const { data: e } = await j.post(
          "/api/v1/automations",
          { type: E.value, parent_id: S.value || void 0, input: r.currentInput() }
        );
        if (!e?.success) {
          const i = typeof e?.error == "string" ? e.error : e?.error?.message;
          throw new Error(i || "install failed");
        }
        o("automation-installed", { success: !0, id: e.id }), o("created", { id: e.id });
      } catch (e) {
        const i = _(e, "install failed");
        a.value = i, o("automation-installed", { success: !1, error: i });
      } finally {
        u.value = !1;
      }
    }
    return N(async () => {
      try {
        await Promise.all([
          y(D, { timeoutMs: 8e3 }),
          y(J, { timeoutMs: 8e3 })
        ]);
        const s = await r.loadCatalog();
        if (s) throw new Error(s);
        const e = d(t.value.input);
        if (typeof e.title == "string" && (r.title.value = e.title), e.trigger !== void 0) {
          const i = d(e.trigger);
          if (!r.sources.value.some((b) => b.id === i.source))
            throw new Error("The selected source is unavailable.");
          r.triggerSeed.value = i;
        }
        if (typeof e.sink_port == "string") {
          if (!r.sinks.value.some((i) => i.id === e.sink_port))
            throw new Error("The selected destination is unavailable.");
          r.sinkId.value = e.sink_port, r.sinkConfig.value = d(e.sink_config), v.value = !0;
        }
      } catch (s) {
        p.value = _(s, "Unable to initialize the sync form."), a.value = p.value;
      } finally {
        l.value = !1;
      }
    }), (s, e) => l.value ? (f(), m("div", H, "Loading catalog…")) : (f(), m("form", {
      key: 1,
      class: "kx-flow",
      onSubmit: T(g, ["prevent"])
    }, [
      a.value ? (f(), m("p", K, x(a.value), 1)) : O("", !0),
      V(L, {
        form: R(r),
        "destination-locked": v.value
      }, null, 8, ["form", "destination-locked"])
    ], 32));
  }
}), $ = {
  type: "object",
  properties: {
    input: { type: "string" },
    "type-id": { type: "string" },
    "parent-id": { type: "string" },
    // The automation manager's inbound submit command: it bumps this observed
    // attribute and the form watches it, instead of reaching into the shadow root.
    "submit-nonce": { type: "string" }
  }
};
class C extends A {
  static get wippyConfig() {
    return {
      propsSchema: $,
      hostCssKeys: ["themeConfigUrl", "primeVueCssUrl"],
      inlineCss: U
    };
  }
  static get vueConfig() {
    return { rootComponent: Y, plugins: [P] };
  }
}
async function te() {
  return C;
}
B(import.meta.url, C);
export {
  te as webComponent
};
//# sourceMappingURL=sync_create.js.map
