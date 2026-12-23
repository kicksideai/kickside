import { defineComponent as se, computed as v, ref as f, useId as re, onMounted as ie, openBlock as l, createElementBlock as o, createElementVNode as _, createCommentVNode as i, createVNode as C, unref as d, withCtx as Y, createBlock as x, toDisplayString as u, createTextVNode as M, Fragment as w, renderList as P, mergeProps as U } from "vue";
import { Icon as L } from "@iconify/vue";
import { b as V, _ as ce, s as ue, a as de, c as q } from "./setting-change-B8JAKMXM.js";
import { a as pe, b as ve } from "./wc-runtime-C0kPKjnf.js";
import { api as B } from "@wippy-fe/proxy";
const ye = { class: "ap" }, me = { class: "ap-body" }, fe = { class: "ap-bar" }, _e = {
  key: 0,
  class: "ap-dirty"
}, he = {
  key: 0,
  class: "ap-msg ap-err"
}, ge = {
  key: 1,
  class: "ap-loading"
}, ke = {
  key: 2,
  class: "ap-cards"
}, be = { class: "ap-card" }, Ce = { class: "ap-h" }, xe = {
  key: 0,
  class: "ap-sub"
}, we = {
  key: 1,
  class: "pv-steps"
}, Se = {
  key: 0,
  class: "pv-callback"
}, Ie = { key: 0 }, Ae = { key: 1 }, $e = {
  key: 2,
  class: "ks-empty"
}, Ee = {
  key: 0,
  class: "pv-group-title"
}, Ne = { class: "pv-field-head" }, Ue = ["id"], Le = {
  key: 0,
  class: "ks-tag kx-tag-caps ks-tag-on"
}, Ve = {
  key: 1,
  class: "ks-tag kx-tag-caps ks-tag-on"
}, Be = { key: 0 }, Re = ["id"], Oe = {
  key: 1,
  class: "ap-toggle-row pv-toggle"
}, Te = { class: "ap-toggle-text" }, je = ["id"], De = ["min", "max", "value", "onInput"], Me = ["placeholder", "value", "onInput"], Pe = ["value", "onInput"], Fe = ["minlength", "maxlength", "value", "onInput"], Ge = ["id"], H = "{callback}", Q = "General", Qe = /* @__PURE__ */ se({
  __name: "provider",
  setup(Je) {
    const W = pe(), F = ve(), h = v(() => W.value?.config || null), S = v(() => h.value?.namespace || ""), R = v(() => h.value?.title || "Provider"), X = v(() => h.value?.icon || "tabler:plug-connected"), I = v(() => h.value?.help || ""), g = f(""), O = v(() => (Array.isArray(h.value?.steps) ? h.value.steps : []).map((t) => ({ text: t.replace(H, "").trim(), callback: t.includes(H) }))), T = f(!1);
    async function Z() {
      if (!O.value.some((a) => a.callback)) return;
      const { data: t } = await B.get("/api/v1/oauth/providers/discover");
      g.value = t?.callback_url || "";
    }
    async function ee() {
      try {
        await navigator.clipboard.writeText(g.value), T.value = !0, setTimeout(() => {
          T.value = !1;
        }, 1400);
      } catch {
        p.value = "Copying is blocked here. Select the address and copy it.";
      }
    }
    const A = f(!0), c = f(!1), p = f(""), k = f([]), r = f({}), te = re(), b = (t, a) => `${te}-${encodeURIComponent(t.key)}-${a}`, y = (t) => ({
      "aria-labelledby": b(t, "title"),
      "aria-describedby": t.description ? b(t, "description") : void 0
    });
    function ae(t) {
      const a = t.split(/[._\-\s]+/).filter(Boolean);
      return a.length ? a.map((s, e) => e === 0 ? s.charAt(0).toUpperCase() + s.slice(1) : s).join(" ") : t;
    }
    const m = (t) => t.title && t.title.length ? t.title : ae(t.key), G = (t) => Array.isArray(t.schema?.enum) ? t.schema.enum : null, j = v(() => {
      const t = /* @__PURE__ */ new Map();
      for (const e of k.value) {
        const n = e.category && e.category.length ? e.category : Q;
        t.has(n) || t.set(n, []), t.get(n).push(e);
      }
      const a = (e) => typeof e.order == "number" ? e.order : 100, s = [];
      for (const [e, n] of t)
        n.sort((E, N) => a(E) - a(N) || m(E).localeCompare(m(N))), s.push({ name: e, items: n });
      return s.sort((e, n) => {
        const E = Math.min(...e.items.map(a)), N = Math.min(...n.items.map(a));
        return E - N || e.name.localeCompare(n.name);
      }), s;
    }), le = v(() => j.value.length === 1 && j.value[0].name === Q);
    function J(t, a) {
      r.value[t.key] = t.value_type === "json" ? JSON.stringify(a, null, 2) : a;
    }
    function z(t) {
      const a = r.value[t.key];
      return t.value_type === "secret" ? String(a ?? "").length > 0 : t.value_type === "json" ? a !== JSON.stringify(t.value, null, 2) : a !== t.value;
    }
    const D = v(() => k.value.some(z));
    function K(t, a) {
      switch (t.value_type) {
        case "int":
          return Math.trunc(Number(a));
        case "bool":
          return !!a;
        case "json":
          return JSON.parse(String(a));
        default:
          return String(a);
      }
    }
    async function $() {
      if (!S.value) {
        A.value = !1;
        return;
      }
      A.value = !0, p.value = "";
      try {
        const { data: t } = await B.get(`/api/v1/settings?namespace=${encodeURIComponent(S.value)}`);
        if (!t?.success) throw new Error(t?.error || "failed to load settings");
        k.value = Array.isArray(t.settings) ? t.settings : [], r.value = {};
        for (const a of k.value) J(a, a.value_type === "secret" ? "" : a.value);
        await Z();
      } catch (t) {
        p.value = t instanceof Error ? t.message : String(t);
      } finally {
        A.value = !1;
      }
    }
    async function oe() {
      if (!c.value) {
        c.value = !0, p.value = "";
        try {
          const t = k.value.filter(z).map((a) => ({ s: a, value: K(a, r.value[a.key]) }));
          for (const { s: a, value: s } of t)
            if (!await q(a, s, m(a), "Save")) return;
          for (const { s: a, value: s } of t) {
            const { data: e } = await B.put("/api/v1/settings", { namespace: a.namespace, key: a.key, value: s });
            if (!e?.success) throw new Error(e?.error || `could not save ${m(a)}`);
          }
          t.length && F("saved", { provider: S.value }), await $();
        } catch (t) {
          p.value = t instanceof Error ? t.message : String(t);
        } finally {
          c.value = !1;
        }
      }
    }
    async function ne(t) {
      if (!c.value) {
        c.value = !0, p.value = "";
        try {
          if (!await q(t, t.default, m(t), "Reset to default")) return;
          const { data: a } = await B.put("/api/v1/settings", { namespace: t.namespace, key: t.key, value: null });
          if (!a?.success) throw new Error(a?.error || "reset failed");
          F("saved", { provider: S.value }), await $();
        } catch (a) {
          p.value = a instanceof Error ? a.message : String(a);
        } finally {
          c.value = !1;
        }
      }
    }
    return ie($), (t, a) => (l(), o("div", ye, [
      _("div", me, [
        _("header", fe, [
          D.value ? (l(), o("span", _e, "Unsaved changes")) : i("", !0),
          C(d(V), {
            type: "button",
            label: "Discard",
            "aria-label": `Discard ${R.value} changes`,
            "aria-description": I.value || void 0,
            severity: "secondary",
            outlined: "",
            disabled: !D.value || c.value,
            onClick: $
          }, null, 8, ["aria-label", "aria-description", "disabled"]),
          C(d(V), {
            type: "button",
            label: c.value ? "Saving…" : "Save",
            "aria-label": `Save ${R.value} settings`,
            "aria-description": I.value || void 0,
            loading: c.value,
            disabled: !D.value || c.value,
            onClick: oe
          }, {
            icon: Y(() => [
              c.value ? i("", !0) : (l(), x(d(L), {
                key: 0,
                icon: "tabler:device-floppy",
                "aria-hidden": "true"
              }))
            ]),
            _: 1
          }, 8, ["label", "aria-label", "aria-description", "loading", "disabled"])
        ]),
        p.value ? (l(), o("div", he, u(p.value), 1)) : i("", !0),
        A.value ? (l(), o("div", ge, [
          C(d(L), {
            icon: "tabler:loader-2",
            class: "spin"
          }),
          a[0] || (a[0] = M(" Loading…", -1))
        ])) : (l(), o("div", ke, [
          _("section", be, [
            _("header", Ce, [
              C(d(L), {
                icon: X.value,
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              M(" " + u(R.value), 1)
            ]),
            I.value ? (l(), o("p", xe, u(I.value), 1)) : i("", !0),
            O.value.length ? (l(), o("ol", we, [
              (l(!0), o(w, null, P(O.value, (s) => (l(), o("li", {
                key: s.text
              }, [
                M(u(s.text) + " ", 1),
                s.callback ? (l(), o("span", Se, [
                  g.value ? i("", !0) : (l(), o("span", Ie, "Set PUBLIC_API_URL for this app first. The address is built from it.")),
                  g.value ? (l(), o("code", Ae, u(g.value), 1)) : i("", !0),
                  g.value ? (l(), x(d(V), {
                    key: 2,
                    type: "button",
                    severity: "secondary",
                    outlined: "",
                    size: "small",
                    label: T.value ? "Copied" : "Copy",
                    "aria-label": "Copy the callback address",
                    onClick: ee
                  }, null, 8, ["label"])) : i("", !0)
                ])) : i("", !0)
              ]))), 128))
            ])) : i("", !0),
            k.value.length ? (l(!0), o(w, { key: 3 }, P(j.value, (s) => (l(), o("div", {
              key: s.name,
              class: "pv-group"
            }, [
              le.value ? i("", !0) : (l(), o("h3", Ee, u(s.name), 1)),
              (l(!0), o(w, null, P(s.items, (e) => (l(), o("div", {
                key: e.key,
                class: "pv-field"
              }, [
                _("div", Ne, [
                  _("span", {
                    id: b(e, "title"),
                    class: "ap-blabel"
                  }, u(m(e)), 9, Ue),
                  e.is_secret && e.has_value ? (l(), o("span", Le, "set")) : !e.is_default && !e.is_secret ? (l(), o("span", Ve, "overridden")) : i("", !0),
                  e.is_default ? i("", !0) : (l(), x(d(V), {
                    key: 2,
                    class: "pv-reset",
                    type: "button",
                    severity: "secondary",
                    text: "",
                    rounded: "",
                    title: "Reset to default",
                    "aria-label": `Reset ${m(e)} to default`,
                    "aria-describedby": y(e)["aria-describedby"],
                    disabled: c.value,
                    onClick: (n) => ne(e)
                  }, {
                    icon: Y(() => [
                      C(d(L), {
                        icon: "tabler:rotate",
                        "aria-hidden": "true"
                      })
                    ]),
                    _: 1
                  }, 8, ["aria-label", "aria-describedby", "disabled", "onClick"]))
                ]),
                e.control ? (l(), o(w, { key: 0 }, [
                  e.editable === !1 ? (l(), o("span", Be, u(e.value), 1)) : (l(), x(ce, {
                    key: 1,
                    tag: e.control.tag,
                    label: m(e),
                    attrs: { ...e.control.props, role: "group", description: e.description, ...y(e), value: K(e, r.value[e.key]) },
                    onSelect: (n) => J(e, n)
                  }, null, 8, ["tag", "label", "attrs", "onSelect"])),
                  e.description ? (l(), o("p", {
                    key: 2,
                    id: b(e, "description"),
                    class: "ap-hint"
                  }, u(e.description), 9, Re)) : i("", !0)
                ], 64)) : e.value_type === "bool" ? (l(), o("div", Oe, [
                  _("div", Te, [
                    e.description ? (l(), o("span", {
                      key: 0,
                      id: b(e, "description"),
                      class: "ap-toggle-desc"
                    }, u(e.description), 9, je)) : i("", !0)
                  ]),
                  C(d(ue), {
                    pt: { input: y(e) },
                    "model-value": !!r.value[e.key],
                    "onUpdate:modelValue": (n) => r.value[e.key] = n
                  }, null, 8, ["pt", "model-value", "onUpdate:modelValue"])
                ])) : (l(), o(w, { key: 2 }, [
                  G(e) ? (l(), x(d(de), {
                    key: 0,
                    class: "ap-select",
                    pt: { label: y(e) },
                    "model-value": r.value[e.key],
                    options: G(e),
                    "onUpdate:modelValue": (n) => r.value[e.key] = n
                  }, null, 8, ["pt", "model-value", "options", "onUpdate:modelValue"])) : e.value_type === "int" ? (l(), o("input", U({
                    key: 1,
                    ref_for: !0
                  }, y(e), {
                    class: "ap-binput",
                    type: "number",
                    min: e.schema?.minimum,
                    max: e.schema?.maximum,
                    value: r.value[e.key],
                    onInput: (n) => r.value[e.key] = Number(n.target.value)
                  }), null, 16, De)) : e.value_type === "secret" ? (l(), o("input", U({
                    key: 2,
                    ref_for: !0
                  }, y(e), {
                    class: "ap-binput",
                    type: "password",
                    autocomplete: "off",
                    placeholder: e.has_value ? "•••••••• set — type to replace" : "Not set",
                    value: r.value[e.key],
                    onInput: (n) => r.value[e.key] = n.target.value
                  }), null, 16, Me)) : e.value_type === "json" ? (l(), o("textarea", U({
                    key: 3,
                    ref_for: !0
                  }, y(e), {
                    class: "ap-binput pv-textarea",
                    rows: "4",
                    value: r.value[e.key],
                    onInput: (n) => r.value[e.key] = n.target.value
                  }), null, 16, Pe)) : (l(), o("input", U({
                    key: 4,
                    ref_for: !0
                  }, y(e), {
                    class: "ap-binput",
                    type: "text",
                    minlength: e.schema?.minLength,
                    maxlength: e.schema?.maxLength,
                    value: r.value[e.key],
                    onInput: (n) => r.value[e.key] = n.target.value
                  }), null, 16, Fe)),
                  e.description ? (l(), o("p", {
                    key: 5,
                    id: b(e, "description"),
                    class: "ap-hint"
                  }, u(e.description), 9, Ge)) : i("", !0)
                ], 64))
              ]))), 128))
            ]))), 128)) : (l(), o("div", $e, "No settings declared."))
          ])
        ]))
      ])
    ]));
  }
});
export {
  Qe as default
};
//# sourceMappingURL=provider-PTZR3_Gg.js.map
