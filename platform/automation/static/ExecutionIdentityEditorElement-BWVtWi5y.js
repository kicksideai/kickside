import { defineComponent as $, ref as l, computed as M, watch as j, onBeforeUnmount as G, openBlock as d, createElementBlock as f, createCommentVNode as m, Fragment as L, createElementVNode as c, toDisplayString as z, createVNode as H, normalizeClass as J, createBlock as K, unref as I } from "vue";
import { u as O, a as Q } from "./wc-runtime-CFU5M_Nd.js";
import { api as V } from "@wippy-fe/proxy";
import { _ as T, e as W } from "./WcMount.vue_vue_type_script_setup_true_lang-DeFg3QZK.js";
import { r as X } from "./principals-Bury5BH3.js";
const Y = {
  "aria-label": "Execution account",
  class: "kx-identity-editor"
}, Z = {
  key: 0,
  role: "status",
  class: "kx-identity-status"
}, ee = { class: "kx-identity-kv" }, te = { "aria-label": "Saved account" }, ne = { "aria-label": "Authorized by" }, oe = { class: "kx-identity-actions" }, ae = ["disabled"], ie = {
  key: 2,
  role: "alert",
  class: "kx-identity-error"
}, re = {
  key: 3,
  role: "status",
  class: "kx-identity-saved"
}, ue = {
  key: 4,
  role: "status",
  class: "kx-identity-pending"
}, se = /* @__PURE__ */ $({
  __name: "ExecutionIdentityEditor",
  props: {
    root: {}
  },
  emits: ["changed", "error"],
  setup(k, { emit: x }) {
    const p = k, E = x, n = l(null), o = l(null), r = l(!1), y = l(!1), v = l(""), _ = l(!1), g = l(!1), U = l(""), N = l("");
    let a = 0, b = null;
    const w = M(() => !!n.value && !!o.value && !r.value && !y.value && g.value);
    function C(t) {
      v.value = W(t, "Could not change the run-as account"), E("error", { message: v.value, error: t });
    }
    async function S(t) {
      const { data: e } = await V.get("/api/v1/automations/" + encodeURIComponent(t) + "/identity");
      if (!e.success || !e.identity?.principal?.id || !Number.isInteger(e.identity.identity_generation) || e.identity.identity_generation < 0) throw new Error("Could not read the run-as account");
      const u = e.identity, h = [u.principal, u.authorized_by].filter((i) => !!i).filter((i) => i.kind === "user" || i.kind === "group").map((i) => ({ type: i.kind, id: i.id })), F = await X(h);
      function R(i) {
        return F.find((A) => A.type === i?.kind && A.id === i?.id)?.label || "Account unavailable";
      }
      return { identity: u, executor: R(u.principal), authorizer: R(u.authorized_by) };
    }
    function q(t) {
      n.value = t.identity, o.value = t.identity.principal, U.value = t.executor, N.value = t.authorizer;
    }
    async function B() {
      const t = ++a;
      if (n.value = null, o.value = null, y.value = !1, v.value = "", _.value = !1, g.value = !1, b = null, !p.root) {
        r.value = !1;
        return;
      }
      r.value = !0;
      try {
        const e = await S(p.root);
        if (t !== a) return;
        q(e);
      } catch (e) {
        t === a && C(e);
      } finally {
        t === a && (r.value = !1);
      }
    }
    function D(t) {
      const e = t;
      !e?.principal || e.principal.kind !== "user" || !e.principal.id || r.value || y.value || (o.value = { kind: "user", id: e.principal.id }, b = null, v.value = "", _.value = !1, g.value = !0);
    }
    async function P() {
      if (!w.value || !n.value || !o.value) return;
      const t = a, e = p.root;
      b ||= { id: crypto.randomUUID(), principal: { ...o.value }, generation: n.value.identity_generation };
      const u = b;
      r.value = !0, v.value = "", _.value = !1;
      try {
        const { data: s } = await V.post(
          "/api/v1/automations/" + encodeURIComponent(e) + "/identity",
          {
            principal: u.principal,
            request_id: u.id,
            expected_identity_generation: u.generation
          }
        );
        if (t !== a) return;
        if (!s.success) throw new Error(s.error?.message || "Could not save the run-as account");
        if (s.state === "pending") {
          y.value = !0;
          return;
        }
        if (s.state !== "succeeded" || !Number.isInteger(s.identity_generation)) throw new Error("Identity change is not confirmed");
        const h = await S(e);
        if (t !== a) return;
        if (h.identity.identity_generation < s.identity_generation) throw new Error("Execution account confirmation is stale");
        q(h), _.value = !0, b = null, g.value = !1, E("changed");
      } catch (s) {
        t === a && C(s);
      } finally {
        t === a && (r.value = !1);
      }
    }
    return j(() => p.root, (t, e) => {
      t !== e && B();
    }, { immediate: !0 }), G(() => {
      a += 1;
    }), (t, e) => (d(), f("section", Y, [
      r.value && !n.value ? (d(), f("p", Z, "Loading run-as account…")) : m("", !0),
      n.value ? (d(), f(L, { key: 1 }, [
        c("dl", ee, [
          e[1] || (e[1] = c("dt", null, "Saved account", -1)),
          c("dd", te, z(U.value), 1),
          n.value.authorized_by ? (d(), f(L, { key: 0 }, [
            e[0] || (e[0] = c("dt", null, "Authorized by", -1)),
            c("dd", ne, z(N.value), 1)
          ], 64)) : m("", !0)
        ]),
        H(T, {
          tag: "wc-run-as-picker",
          attrs: { root: k.root, value: o.value?.id, disabled: r.value || y.value },
          onChange: D,
          onError: C
        }, null, 8, ["attrs"]),
        c("div", oe, [
          c("button", {
            type: "button",
            class: J(["p-button p-button-sm", w.value ? "p-button-primary" : "p-button-secondary p-button-outlined"]),
            disabled: !w.value,
            onClick: P
          }, "Save run-as account", 10, ae)
        ])
      ], 64)) : m("", !0),
      v.value ? (d(), f("p", ie, z(v.value), 1)) : m("", !0),
      _.value ? (d(), f("p", re, "Run-as account saved")) : m("", !0),
      y.value ? (d(), f("div", ue, [
        e[2] || (e[2] = c("span", null, "Updating account…", -1)),
        c("button", {
          type: "button",
          class: "p-button p-button-sm p-button-secondary p-button-outlined",
          onClick: B
        }, "Refresh account")
      ])) : m("", !0)
    ]));
  }
}), fe = /* @__PURE__ */ $({
  __name: "ExecutionIdentityEditorElement",
  setup(k) {
    const x = O(), p = Q();
    return (E, n) => (d(), K(se, {
      root: I(x).root || "",
      onChanged: n[0] || (n[0] = (o) => I(p)("change", void 0)),
      onError: n[1] || (n[1] = (o) => I(p)("error", o))
    }, null, 8, ["root"]));
  }
});
export {
  fe as default
};
//# sourceMappingURL=ExecutionIdentityEditorElement-BWVtWi5y.js.map
