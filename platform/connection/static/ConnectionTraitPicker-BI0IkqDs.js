import { defineComponent as x, ref as m, computed as c, watch as g, onMounted as P, resolveComponent as V, openBlock as a, createElementBlock as i, createElementVNode as y, toDisplayString as v, createBlock as A, createCommentVNode as l, normalizeClass as I, Fragment as L, createTextVNode as C } from "vue";
import { api as M, loadByTagName as O } from "@wippy-fe/proxy";
import { a as $, r as j, C as z } from "./status-D3GQbQc5.js";
import { u as D, a as F } from "./wc-runtime-P07ojyjC.js";
const J = { class: "connpick" }, R = { class: "connpick-field" }, U = {
  key: 1,
  class: "connpick-hint"
}, q = {
  key: 2,
  class: "connpick-error"
}, G = {
  key: 3,
  class: "connpick-error"
}, Y = /* @__PURE__ */ x({
  __name: "ConnectionTraitPicker",
  setup(H) {
    const f = D(), N = F(), p = m([]), r = m(""), _ = m(!1), d = m(""), s = c(() => (f.value.provider || "").split(",").map((e) => e.trim()).filter(Boolean)), n = c(() => s.value.join(",")), k = c(() => s.value.length === 1 ? `${n.value} connection` : "connection"), E = c(() => f.value.label || (s.value.length === 1 ? k.value : "Connection")), u = c(() => p.value.find((e) => e.component_id === r.value)), b = c(() => JSON.stringify({ connection_id: r.value }));
    g(
      () => f.value.config,
      (e) => {
        r.value = e?.connection_id || "";
      },
      { immediate: !0 }
    ), g(n, () => w(), { immediate: !0 });
    function h(e) {
      return e ? j(e.connection_state, e.expires_at) : "";
    }
    function B(e) {
      const o = h(e);
      return o ? z[o] : "";
    }
    function S() {
      N("config-changed", { connection_id: r.value || void 0 });
    }
    function T(e) {
      const o = e.detail;
      r.value = o?.connection_id || "", S();
    }
    async function w() {
      if (!n.value) {
        p.value = [];
        return;
      }
      _.value = !0, d.value = "";
      try {
        const o = (await Promise.all(s.value.map((t) => M.get(`/api/v1/connections?provider=${encodeURIComponent(t)}&limit=100`)))).flatMap((t) => t.data?.connections ?? []);
        p.value = o.filter((t) => !t.deleting_at);
      } catch (e) {
        d.value = $(e);
      } finally {
        _.value = !1;
      }
    }
    return P(() => {
      O("wc-connection-picker", { timeoutMs: 8e3 }).catch(() => {
      });
    }), (e, o) => {
      const t = V("wc-connection-picker");
      return a(), i("div", J, [
        y("label", R, [
          y("span", null, v(E.value), 1),
          n.value ? (a(), A(t, {
            key: 0,
            source: "/api/v1/connections",
            providers: n.value,
            "reply-only": "false",
            placeholder: "Auto-select default",
            value: b.value,
            onChange: T
          }, null, 8, ["providers", "value"])) : l("", !0)
        ]),
        u.value ? (a(), i("div", {
          key: 0,
          class: I(["connpick-meta", `state-${h(u.value)}`])
        }, [
          s.value.length > 1 && u.value.provider ? (a(), i(L, { key: 0 }, [
            C(v(u.value.provider) + " · ", 1)
          ], 64)) : l("", !0),
          C(v(B(u.value)), 1)
        ], 2)) : l("", !0),
        n.value && !p.value.length && !_.value ? (a(), i("p", U, "No " + v(k.value) + " yet.", 1)) : l("", !0),
        n.value ? l("", !0) : (a(), i("p", q, "Connection provider is not configured for this capability.")),
        d.value ? (a(), i("p", G, v(d.value), 1)) : l("", !0)
      ]);
    };
  }
});
export {
  Y as default
};
//# sourceMappingURL=ConnectionTraitPicker-BI0IkqDs.js.map
