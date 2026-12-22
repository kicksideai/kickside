import { defineComponent as ee, computed as m, ref as k, useId as te, onMounted as ae, openBlock as n, createElementBlock as o, createElementVNode as f, createCommentVNode as u, createVNode as h, unref as c, withCtx as J, createBlock as E, toDisplayString as d, createTextVNode as P, Fragment as N, renderList as T, mergeProps as U } from "vue";
import { Icon as A } from "@iconify/vue";
import { b as j, _ as ne, s as oe, a as le, c as z } from "./setting-change-B8JAKMXM.js";
import { a as re, b as se } from "./wc-runtime-C0kPKjnf.js";
import { api as B } from "@wippy-fe/proxy";
const ie = { class: "ap" }, ue = { class: "ap-body" }, ce = { class: "ap-bar" }, de = {
  key: 0,
  class: "ap-dirty"
}, pe = {
  key: 0,
  class: "ap-msg ap-err"
}, ve = {
  key: 1,
  class: "ap-loading"
}, ye = {
  key: 2,
  class: "ap-cards"
}, me = { class: "ap-card" }, fe = { class: "ap-h" }, _e = {
  key: 0,
  class: "ap-sub"
}, ge = {
  key: 1,
  class: "ks-empty"
}, he = {
  key: 0,
  class: "pv-group-title"
}, ke = { class: "pv-field-head" }, be = ["id"], xe = {
  key: 0,
  class: "ks-tag kx-tag-caps ks-tag-on"
}, Se = {
  key: 1,
  class: "ks-tag kx-tag-caps ks-tag-on"
}, we = { key: 0 }, Ce = ["id"], Ie = {
  key: 1,
  class: "ap-toggle-row pv-toggle"
}, $e = { class: "ap-toggle-text" }, Ee = ["id"], Ne = ["min", "max", "value", "onInput"], Ue = ["placeholder", "value", "onInput"], Ae = ["value", "onInput"], Ve = ["minlength", "maxlength", "value", "onInput"], Oe = ["id"], Y = "General", Fe = /* @__PURE__ */ ee({
  __name: "provider",
  setup(Re) {
    const q = re(), D = se(), b = m(() => q.value?.config || null), x = m(() => b.value?.namespace || ""), V = m(() => b.value?.title || "Provider"), H = m(() => b.value?.icon || "tabler:plug-connected"), S = m(() => b.value?.help || ""), w = k(!0), i = k(!1), p = k(""), _ = k([]), r = k({}), K = te(), g = (t, a) => `${K}-${encodeURIComponent(t.key)}-${a}`, v = (t) => ({
      "aria-labelledby": g(t, "title"),
      "aria-describedby": t.description ? g(t, "description") : void 0
    });
    function Q(t) {
      const a = t.split(/[._\-\s]+/).filter(Boolean);
      return a.length ? a.map((s, e) => e === 0 ? s.charAt(0).toUpperCase() + s.slice(1) : s).join(" ") : t;
    }
    const y = (t) => t.title && t.title.length ? t.title : Q(t.key), L = (t) => Array.isArray(t.schema?.enum) ? t.schema.enum : null, O = m(() => {
      const t = /* @__PURE__ */ new Map();
      for (const e of _.value) {
        const l = e.category && e.category.length ? e.category : Y;
        t.has(l) || t.set(l, []), t.get(l).push(e);
      }
      const a = (e) => typeof e.order == "number" ? e.order : 100, s = [];
      for (const [e, l] of t)
        l.sort((I, $) => a(I) - a($) || y(I).localeCompare(y($))), s.push({ name: e, items: l });
      return s.sort((e, l) => {
        const I = Math.min(...e.items.map(a)), $ = Math.min(...l.items.map(a));
        return I - $ || e.name.localeCompare(l.name);
      }), s;
    }), W = m(() => O.value.length === 1 && O.value[0].name === Y);
    function M(t, a) {
      r.value[t.key] = t.value_type === "json" ? JSON.stringify(a, null, 2) : a;
    }
    function F(t) {
      const a = r.value[t.key];
      return t.value_type === "secret" ? String(a ?? "").length > 0 : t.value_type === "json" ? a !== JSON.stringify(t.value, null, 2) : a !== t.value;
    }
    const R = m(() => _.value.some(F));
    function G(t, a) {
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
    async function C() {
      if (!x.value) {
        w.value = !1;
        return;
      }
      w.value = !0, p.value = "";
      try {
        const { data: t } = await B.get(`/api/v1/settings?namespace=${encodeURIComponent(x.value)}`);
        if (!t?.success) throw new Error(t?.error || "failed to load settings");
        _.value = Array.isArray(t.settings) ? t.settings : [], r.value = {};
        for (const a of _.value) M(a, a.value_type === "secret" ? "" : a.value);
      } catch (t) {
        p.value = t instanceof Error ? t.message : String(t);
      } finally {
        w.value = !1;
      }
    }
    async function X() {
      if (!i.value) {
        i.value = !0, p.value = "";
        try {
          const t = _.value.filter(F).map((a) => ({ s: a, value: G(a, r.value[a.key]) }));
          for (const { s: a, value: s } of t)
            if (!await z(a, s, y(a), "Save")) return;
          for (const { s: a, value: s } of t) {
            const { data: e } = await B.put("/api/v1/settings", { namespace: a.namespace, key: a.key, value: s });
            if (!e?.success) throw new Error(e?.error || `could not save ${y(a)}`);
          }
          t.length && D("saved", { provider: x.value }), await C();
        } catch (t) {
          p.value = t instanceof Error ? t.message : String(t);
        } finally {
          i.value = !1;
        }
      }
    }
    async function Z(t) {
      if (!i.value) {
        i.value = !0, p.value = "";
        try {
          if (!await z(t, t.default, y(t), "Reset to default")) return;
          const { data: a } = await B.put("/api/v1/settings", { namespace: t.namespace, key: t.key, value: null });
          if (!a?.success) throw new Error(a?.error || "reset failed");
          D("saved", { provider: x.value }), await C();
        } catch (a) {
          p.value = a instanceof Error ? a.message : String(a);
        } finally {
          i.value = !1;
        }
      }
    }
    return ae(C), (t, a) => (n(), o("div", ie, [
      f("div", ue, [
        f("header", ce, [
          R.value ? (n(), o("span", de, "Unsaved changes")) : u("", !0),
          h(c(j), {
            type: "button",
            label: "Discard",
            "aria-label": `Discard ${V.value} changes`,
            "aria-description": S.value || void 0,
            severity: "secondary",
            outlined: "",
            disabled: !R.value || i.value,
            onClick: C
          }, null, 8, ["aria-label", "aria-description", "disabled"]),
          h(c(j), {
            type: "button",
            label: i.value ? "Saving…" : "Save",
            "aria-label": `Save ${V.value} settings`,
            "aria-description": S.value || void 0,
            loading: i.value,
            disabled: !R.value || i.value,
            onClick: X
          }, {
            icon: J(() => [
              i.value ? u("", !0) : (n(), E(c(A), {
                key: 0,
                icon: "tabler:device-floppy",
                "aria-hidden": "true"
              }))
            ]),
            _: 1
          }, 8, ["label", "aria-label", "aria-description", "loading", "disabled"])
        ]),
        p.value ? (n(), o("div", pe, d(p.value), 1)) : u("", !0),
        w.value ? (n(), o("div", ve, [
          h(c(A), {
            icon: "tabler:loader-2",
            class: "spin"
          }),
          a[0] || (a[0] = P(" Loading…", -1))
        ])) : (n(), o("div", ye, [
          f("section", me, [
            f("header", fe, [
              h(c(A), {
                icon: H.value,
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              P(" " + d(V.value), 1)
            ]),
            S.value ? (n(), o("p", _e, d(S.value), 1)) : u("", !0),
            _.value.length ? (n(!0), o(N, { key: 2 }, T(O.value, (s) => (n(), o("div", {
              key: s.name,
              class: "pv-group"
            }, [
              W.value ? u("", !0) : (n(), o("h3", he, d(s.name), 1)),
              (n(!0), o(N, null, T(s.items, (e) => (n(), o("div", {
                key: e.key,
                class: "pv-field"
              }, [
                f("div", ke, [
                  f("span", {
                    id: g(e, "title"),
                    class: "ap-blabel"
                  }, d(y(e)), 9, be),
                  e.is_secret && e.has_value ? (n(), o("span", xe, "set")) : !e.is_default && !e.is_secret ? (n(), o("span", Se, "overridden")) : u("", !0),
                  e.is_default ? u("", !0) : (n(), E(c(j), {
                    key: 2,
                    class: "pv-reset",
                    type: "button",
                    severity: "secondary",
                    text: "",
                    rounded: "",
                    title: "Reset to default",
                    "aria-label": `Reset ${y(e)} to default`,
                    "aria-describedby": v(e)["aria-describedby"],
                    disabled: i.value,
                    onClick: (l) => Z(e)
                  }, {
                    icon: J(() => [
                      h(c(A), {
                        icon: "tabler:rotate",
                        "aria-hidden": "true"
                      })
                    ]),
                    _: 1
                  }, 8, ["aria-label", "aria-describedby", "disabled", "onClick"]))
                ]),
                e.control ? (n(), o(N, { key: 0 }, [
                  e.editable === !1 ? (n(), o("span", we, d(e.value), 1)) : (n(), E(ne, {
                    key: 1,
                    tag: e.control.tag,
                    label: y(e),
                    attrs: { ...e.control.props, role: "group", description: e.description, ...v(e), value: G(e, r.value[e.key]) },
                    onSelect: (l) => M(e, l)
                  }, null, 8, ["tag", "label", "attrs", "onSelect"])),
                  e.description ? (n(), o("p", {
                    key: 2,
                    id: g(e, "description"),
                    class: "ap-hint"
                  }, d(e.description), 9, Ce)) : u("", !0)
                ], 64)) : e.value_type === "bool" ? (n(), o("div", Ie, [
                  f("div", $e, [
                    e.description ? (n(), o("span", {
                      key: 0,
                      id: g(e, "description"),
                      class: "ap-toggle-desc"
                    }, d(e.description), 9, Ee)) : u("", !0)
                  ]),
                  h(c(oe), {
                    pt: { input: v(e) },
                    "model-value": !!r.value[e.key],
                    "onUpdate:modelValue": (l) => r.value[e.key] = l
                  }, null, 8, ["pt", "model-value", "onUpdate:modelValue"])
                ])) : (n(), o(N, { key: 2 }, [
                  L(e) ? (n(), E(c(le), {
                    key: 0,
                    class: "ap-select",
                    pt: { label: v(e) },
                    "model-value": r.value[e.key],
                    options: L(e),
                    "onUpdate:modelValue": (l) => r.value[e.key] = l
                  }, null, 8, ["pt", "model-value", "options", "onUpdate:modelValue"])) : e.value_type === "int" ? (n(), o("input", U({
                    key: 1,
                    ref_for: !0
                  }, v(e), {
                    class: "ap-binput",
                    type: "number",
                    min: e.schema?.minimum,
                    max: e.schema?.maximum,
                    value: r.value[e.key],
                    onInput: (l) => r.value[e.key] = Number(l.target.value)
                  }), null, 16, Ne)) : e.value_type === "secret" ? (n(), o("input", U({
                    key: 2,
                    ref_for: !0
                  }, v(e), {
                    class: "ap-binput",
                    type: "password",
                    autocomplete: "off",
                    placeholder: e.has_value ? "•••••••• set — type to replace" : "Not set",
                    value: r.value[e.key],
                    onInput: (l) => r.value[e.key] = l.target.value
                  }), null, 16, Ue)) : e.value_type === "json" ? (n(), o("textarea", U({
                    key: 3,
                    ref_for: !0
                  }, v(e), {
                    class: "ap-binput pv-textarea",
                    rows: "4",
                    value: r.value[e.key],
                    onInput: (l) => r.value[e.key] = l.target.value
                  }), null, 16, Ae)) : (n(), o("input", U({
                    key: 4,
                    ref_for: !0
                  }, v(e), {
                    class: "ap-binput",
                    type: "text",
                    minlength: e.schema?.minLength,
                    maxlength: e.schema?.maxLength,
                    value: r.value[e.key],
                    onInput: (l) => r.value[e.key] = l.target.value
                  }), null, 16, Ve)),
                  e.description ? (n(), o("p", {
                    key: 5,
                    id: g(e, "description"),
                    class: "ap-hint"
                  }, d(e.description), 9, Oe)) : u("", !0)
                ], 64))
              ]))), 128))
            ]))), 128)) : (n(), o("div", ge, "No settings declared."))
          ])
        ]))
      ])
    ]));
  }
});
export {
  Fe as default
};
//# sourceMappingURL=provider-C5JUc73V.js.map
