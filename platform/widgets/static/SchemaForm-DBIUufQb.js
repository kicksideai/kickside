import { defineComponent as Z, ref as U, watch as B, openBlock as u, createElementBlock as c, Fragment as M, renderList as T, withDirectives as Y, createTextVNode as re, toDisplayString as I, unref as H, createElementVNode as N, mergeProps as E, vModelText as he, computed as L, useId as ve, onMounted as ge, withModifiers as be, createBlock as q, resolveDynamicComponent as ee, normalizeClass as z, withCtx as te, createCommentVNode as k } from "vue";
import { u as ye, a as _e } from "./wc-runtime-Vcu3yWjv.js";
import { _ as xe } from "./WcMount.vue_vue_type_script_setup_true_lang-CNWT59Oh.js";
import { v as we } from "./cutTitle-D7TT1NGn.js";
function S(i, s) {
  if (Object.is(i, s)) return !0;
  if (!i || !s || typeof i != "object" || typeof s != "object") return !1;
  if (Array.isArray(i) || Array.isArray(s))
    return Array.isArray(i) && Array.isArray(s) && i.length === s.length && i.every((p, y) => S(p, s[y]));
  const m = i, l = s, h = Object.keys(m);
  return h.length === Object.keys(l).length && h.every((p) => Object.hasOwn(l, p) && S(m[p], l[p]));
}
const Oe = ["rows", "value"], Ae = /* @__PURE__ */ Z({
  __name: "StructuredValueField",
  props: {
    value: {},
    fallback: {},
    kind: {},
    rows: { default: 7 }
  },
  emits: ["change", "error"],
  setup(i, { emit: s }) {
    const m = i, l = s;
    function h() {
      return m.kind === "array" ? [] : {};
    }
    function p(f) {
      return m.kind === "array" ? Array.isArray(f) : !!f && typeof f == "object" && !Array.isArray(f);
    }
    function y() {
      return p(m.value) ? m.value : p(m.fallback) ? m.fallback : h();
    }
    function j(f) {
      try {
        return JSON.stringify(f, null, 2);
      } catch {
        return JSON.stringify(h(), null, 2);
      }
    }
    const v = U(j(y()));
    let g = y();
    B(() => [m.value, m.fallback, m.kind], () => {
      const f = y();
      S(f, g) || (g = f, v.value = j(f), l("error", ""));
    });
    function _(f) {
      v.value = f;
      let d;
      try {
        d = JSON.parse(f);
      } catch {
        l("error", "That isn’t valid JSON. Check commas, quotes, and brackets.");
        return;
      }
      if (!p(d)) {
        l("error", `Enter a JSON ${m.kind}.`);
        return;
      }
      l("error", ""), !S(d, g) && (g = d, l("change", d));
    }
    return (f, d) => (u(), c("textarea", {
      class: "sf-input sf-textarea sf-structured",
      rows: i.rows,
      value: v.value,
      spellcheck: "false",
      onInput: d[0] || (d[0] = (x) => _(x.target.value))
    }, null, 40, Oe));
  }
}), Ce = { class: "sf-list" }, Ee = { class: "sf-list-chip-label kx-cut" }, Se = ["aria-label", "onClick"], je = ["placeholder", "aria-roledescription"], Ie = /* @__PURE__ */ Z({
  inheritAttrs: !1,
  __name: "StringListField",
  props: {
    value: {},
    label: {},
    placeholder: {}
  },
  emits: ["change"],
  setup(i, { emit: s }) {
    const m = i, l = s, h = U("");
    function p() {
      const v = h.value.trim();
      h.value = "", v && l("change", [...m.value, v]);
    }
    function y(v) {
      l("change", m.value.filter((g, _) => _ !== v));
    }
    function j(v) {
      v.key === "Enter" || v.key === "," ? (v.preventDefault(), p()) : v.key === "Backspace" && !h.value && m.value.length && y(m.value.length - 1);
    }
    return (v, g) => (u(), c("div", Ce, [
      (u(!0), c(M, null, T(i.value, (_, f) => (u(), c("span", {
        key: f + ":" + _,
        class: "sf-list-chip"
      }, [
        Y((u(), c("span", Ee, [
          re(I(_), 1)
        ])), [
          [H(we)]
        ]),
        N("button", {
          type: "button",
          class: "sf-list-chip-x",
          "aria-label": "Remove " + _,
          onClick: (d) => y(f)
        }, [...g[1] || (g[1] = [
          N("svg", {
            viewBox: "0 0 24 24",
            "aria-hidden": "true"
          }, [
            N("path", {
              d: "M18 6 6 18M6 6l12 12",
              fill: "none",
              stroke: "currentColor",
              "stroke-width": "2",
              "stroke-linecap": "round"
            })
          ], -1)
        ])], 8, Se)
      ]))), 128)),
      Y(N("input", E(v.$attrs, {
        "onUpdate:modelValue": g[0] || (g[0] = (_) => h.value = _),
        class: "sf-list-input",
        type: "text",
        placeholder: i.value.length ? "" : i.placeholder ?? "Type a value and press Enter",
        "aria-roledescription": "list of " + i.label.toLocaleLowerCase(),
        onKeydown: j,
        onBlur: p
      }), null, 16, je), [
        [he, h.value]
      ])
    ]));
  }
});
function K(i, s, m) {
  if (s == null || s === "" && m) return m ? "A value is required." : "";
  if (i.not?.enum?.some((l) => l === s)) return "Choose a different value.";
  if (i.enum) return i.enum.some((l) => l === s) ? "" : "Choose one of the available values.";
  switch (i.type) {
    case "integer":
    case "number":
      return typeof s != "number" || !Number.isFinite(s) || i.type === "integer" && !Number.isInteger(s) ? i.type === "integer" ? "Enter a whole number." : "Enter a number." : i.minimum !== void 0 && s < i.minimum ? `Enter at least ${i.minimum}.` : i.maximum !== void 0 && s > i.maximum ? `Enter at most ${i.maximum}.` : "";
    case "boolean":
      return typeof s == "boolean" ? "" : "Choose on or off.";
    case "array":
      if (!Array.isArray(s)) return "Enter a JSON array.";
      if (i.minItems !== void 0 && s.length < i.minItems) return `Use at least ${i.minItems} entries.`;
      if (i.maxItems !== void 0 && s.length > i.maxItems) return `Use at most ${i.maxItems} entries.`;
      if (i.uniqueItems && s.some((l, h) => s.slice(0, h).some((p) => S(l, p))))
        return "Remove duplicate entries.";
      if (i.items)
        for (const [l, h] of s.entries()) {
          const p = K(i.items, h, !0);
          if (p) return `Entry ${l + 1}: ${p}`;
        }
      return "";
    case "object":
      return typeof s == "object" && !Array.isArray(s) ? "" : "Enter a JSON object.";
  }
  if (typeof s != "string") return "Enter text.";
  if (i.minLength !== void 0 && s.length < i.minLength) return `Enter at least ${i.minLength} characters.`;
  if (i.maxLength !== void 0 && s.length > i.maxLength) return `Enter at most ${i.maxLength} characters.`;
  if (i.pattern)
    try {
      if (!new RegExp(i.pattern).test(s)) return "Use the required format.";
    } catch {
      return "The declared format is unavailable.";
    }
  if (i.format === "date" && s) {
    const l = /* @__PURE__ */ new Date(s + "T00:00:00Z");
    if (!Number.isFinite(l.getTime()) || l.toISOString().split("T")[0] !== s) return "Enter a valid date.";
  }
  return "";
}
const Ne = ["disabled"], $e = {
  key: 0,
  class: "sf-advanced-summary"
}, Le = {
  key: 1,
  class: "sf-group-title"
}, ke = ["inert"], qe = {
  key: 0,
  class: "sf-req",
  "aria-hidden": "true"
}, Me = ["value", "onChange"], Te = {
  key: 0,
  value: ""
}, Ue = ["value"], Ve = ["minlength", "maxlength", "rows", "value", "onInput"], Je = ["checked", "onChange"], Be = {
  key: 0,
  class: "sf-hint"
}, Fe = ["checked", "onChange"], Re = ["min", "max", "step", "value", "onInput"], De = ["type", "minlength", "maxlength", "value", "onInput"], Pe = ["id"], ze = ["id"], He = ["id"], We = /* @__PURE__ */ Z({
  __name: "SchemaForm",
  setup(i) {
    const s = ye(), m = _e(), l = L(() => {
      const e = s.value.schema;
      if (typeof e == "string")
        try {
          return JSON.parse(e);
        } catch {
          return {};
        }
      return e || {};
    }), h = L(() => {
      const e = s.value.choices;
      if (typeof e == "string")
        try {
          return JSON.parse(e);
        } catch {
          return {};
        }
      return e || {};
    });
    function p(e) {
      const n = e.items && p(e.items), a = n === e.items ? e : { ...e, items: n }, r = e["x-choices"];
      if (typeof r != "string") return a;
      const t = (h.value[r] ?? []).filter((o) => !K(e, o.value, !0));
      return { ...a, enum: t.map((o) => o.value) };
    }
    function y(e, n) {
      const a = e["x-choices"];
      return (typeof a == "string" ? h.value[a]?.find((t) => t.value === n) : void 0)?.label ?? String(n);
    }
    const j = L(() => Object.entries(l.value.properties || {}).map(([e, n]) => [e, p(n)])), v = L(() => {
      const e = /* @__PURE__ */ new Map();
      for (const a of j.value) {
        if (a[1].group === "advanced") continue;
        const r = typeof a[1].group == "string" ? a[1].group.trim() : "";
        e.has(r) || e.set(r, []), e.get(r).push(a);
      }
      const n = e.get("") ?? [];
      return e.delete(""), [
        { advanced: !1, title: "", fields: n },
        ...[...e].map(([a, r]) => ({ advanced: !1, title: a, fields: r })),
        { advanced: !0, title: "", fields: j.value.filter(([, a]) => a.group === "advanced") }
      ].filter((a) => a.fields.length);
    }), g = ve(), _ = L(() => new Map(j.value.map(([e], n) => [e, n]))), f = U(), d = U({}), x = U(/* @__PURE__ */ new Map()), ne = L(() => new Set(l.value.required || []));
    B(() => s.value.config, (e) => {
      const n = { ...e };
      for (const a of x.value.keys())
        S(n[a], d.value[a]) || x.value.delete(a);
      d.value = n;
    }, { immediate: !0, flush: "sync" }), B(() => s.value.schema, (e, n) => {
      S(e, n) || x.value.clear();
    });
    function w(e, n) {
      return (Object.hasOwn(d.value, e) ? d.value[e] : void 0) ?? n.default;
    }
    const $ = L(() => {
      const e = /* @__PURE__ */ new Map(), n = s.value.fieldErrors ?? {};
      for (const { fields: a } of v.value)
        for (const [r, t] of a) {
          const o = s.value.allowUnset && (!Object.hasOwn(d.value, r) || d.value[r] == null), b = x.value.get(r) || Object.hasOwn(n, r) && n[r] || (o ? "" : K(t, w(r, t), R(r, t)));
          b && e.set(r, b);
        }
      return e;
    });
    ge(() => {
      B(() => Object.fromEntries($.value), (e, n) => {
        S(e, n) || m("validity-changed", { valid: !$.value.size, errors: e });
      }, { immediate: !0, flush: "post" });
    });
    function O(e, n) {
      if (J(l.value.properties?.[e]) || (s.value.allowUnset && n === "" && (n = void 0), S(d.value[e], n))) return;
      const a = { ...d.value, [e]: n };
      n === void 0 && s.value.allowUnset && delete a[e], d.value = a, m("config-changed", a);
    }
    function F(e, n, a = !1) {
      if (n.validity.badInput) {
        x.value.set(e, a ? "Enter a number." : "Enter a valid date.");
        return;
      }
      x.value.delete(e), O(e, a ? n.value === "" ? void 0 : Number(n.value) : n.value);
    }
    function A(e) {
      return g + "-field-" + _.value.get(e);
    }
    function C(e, n) {
      const a = A(e), r = [n.description ? a + "-help" : "", P(e, n) ? a + "-default" : "", $.value.has(e) ? a + "-error" : ""].filter(Boolean);
      return {
        id: a,
        "aria-describedby": r.join(" ") || void 0,
        "aria-invalid": $.value.has(e) ? !0 : void 0,
        "aria-required": !s.value.allowUnset && R(e, n) ? !0 : void 0
      };
    }
    function G(e) {
      const n = $.value.keys().next().value;
      if (n === void 0) return;
      e?.preventDefault();
      const a = f.value?.getRootNode(), r = a?.getElementById(A(n)), t = r?.closest("details");
      if (t && (t.open = !0), !r) return;
      const o = r.shadowRoot, b = o?.querySelector('[role="combobox"], input:not([type="hidden"]):not(:disabled), select:not(:disabled), textarea:not(:disabled)') ?? o?.querySelector('button:not(:disabled), [tabindex="0"]');
      (b ?? r).focus(), !b && a?.activeElement !== r && !r.hasAttribute("tabindex") && (r.tabIndex = -1, r.focus(), r.removeAttribute("tabindex"));
    }
    function ae(e) {
      return e.format === "password" ? "password" : e.format === "date" ? "date" : "text";
    }
    function R(e, n) {
      return ne.value.has(e) || n.required === !0;
    }
    function se(e) {
      return e.type === "array" && e.items?.type === "string" && !e.items.enum;
    }
    function D(e) {
      return e.type === "array" && Array.isArray(e.items?.enum);
    }
    function Q(e, n) {
      const a = w(e, n);
      return Array.isArray(a) ? a.map(String) : [];
    }
    function ie(e, n, a, r) {
      const t = Array.isArray(w(e, n)) ? w(e, n) : [], o = (n.items?.enum ?? []).filter((b) => b === a ? r : t.includes(b));
      O(e, o);
    }
    function oe(e) {
      return typeof e == "boolean" ? e ? "On" : "Off" : Array.isArray(e) ? e.length ? e.join(", ") : "None" : e && typeof e == "object" ? JSON.stringify(e) : String(e);
    }
    function P(e, n) {
      return Object.hasOwn(d.value, e) && d.value[e] != null ? "" : n.default !== void 0 ? "Default: " + oe(n.default) : s.value.allowUnset ? "Uses the application setting." : "";
    }
    function W(e) {
      const n = Number(e.rows);
      return Number.isFinite(n) && n >= 1 ? Math.floor(n) : 4;
    }
    function V(e) {
      const n = typeof e.picker == "string" ? e.picker.trim() : "";
      return n === "wc-schema-form" ? "" : n;
    }
    function ue(e, n) {
      return { properties: { [e]: n } };
    }
    function le(e) {
      return {
        ...e.class ? { thread_class: e.class } : {},
        ...e.title ? { title: e.title } : {}
      };
    }
    function J(e) {
      return !!(s.value.disabled || s.value.lockStandardFields && e?.role !== "editor");
    }
    function ce(e) {
      return (typeof e.provider == "string" ? e.provider.trim() : "") || e.role === "editor" && s.value.provider || "";
    }
    function de(e) {
      return typeof e.title == "string" ? e.title.trim() : "";
    }
    function me(e, n) {
      return n.role === "editor" ? d.value : n.value_field ? { [e]: d.value[e] } : { thread_id: d.value[e] ?? "" };
    }
    function pe(e, n, a) {
      if (n.role === "editor") {
        a !== null && typeof a == "object" ? Object.hasOwn(a, e) && O(e, a[e]) : a !== void 0 && O(e, a);
        return;
      }
      O(e, fe(e, a));
    }
    function fe(e, n) {
      if (n && typeof n == "object") {
        const a = n;
        return a[e] ?? a.thread_id ?? a.id ?? a.value ?? "";
      }
      return n ?? "";
    }
    return (e, n) => (u(), c("form", {
      ref_key: "form",
      ref: f,
      class: "sf",
      novalidate: "",
      onSubmit: n[0] || (n[0] = be((a) => G(), ["prevent"])),
      onSchemaFormReport: G
    }, [
      N("fieldset", {
        class: "sf-body",
        disabled: H(s).disabled
      }, [
        (u(!0), c(M, null, T(v.value, (a) => (u(), q(ee(a.advanced ? "details" : a.title ? "fieldset" : "div"), {
          key: a.advanced + a.title,
          class: z(a.advanced ? "sf-advanced" : a.title ? "sf-group" : "sf-primary")
        }, {
          default: te(() => [
            a.advanced ? (u(), c("summary", $e, "Advanced")) : a.title ? (u(), c("legend", Le, I(a.title), 1)) : k("", !0),
            N("div", {
              class: z(a.advanced ? "sf-advanced-body" : a.title ? "sf-group-body" : "sf-primary")
            }, [
              (u(!0), c(M, null, T(a.fields, ([r, t]) => (u(), c("div", {
                key: r,
                class: z(["sf-field", J(t) && "sf-field-locked"]),
                inert: J(t) || void 0
              }, [
                (u(), q(ee(V(t) || D(t) ? "span" : "label"), {
                  id: A(r) + "-label",
                  for: V(t) || D(t) ? void 0 : A(r),
                  class: "sf-lbl"
                }, {
                  default: te(() => [
                    re(I(t.title || r), 1),
                    !H(s).allowUnset && R(r, t) ? (u(), c("span", qe, " *")) : k("", !0)
                  ]),
                  _: 2
                }, 1032, ["id", "for"])),
                V(t) ? (u(), q(xe, {
                  key: 0,
                  tag: V(t),
                  schema: ue(r, t),
                  config: me(r, t),
                  meta: le(t),
                  provider: ce(t),
                  label: de(t),
                  attrs: { ...C(r, t), "aria-labelledby": A(r) + "-label", role: "group", inert: J(t) || void 0 },
                  onChange: (o) => pe(r, t, o)
                }, null, 8, ["tag", "schema", "config", "meta", "provider", "label", "attrs", "onChange"])) : t.enum ? (u(), c("select", E({
                  key: 1,
                  ref_for: !0
                }, C(r, t), {
                  class: "sf-input",
                  value: w(r, t) ?? "",
                  onChange: (o) => O(r, t.enum[o.target.selectedIndex - (t.enum.includes("") ? 0 : 1)])
                }), [
                  t.enum.includes("") ? k("", !0) : (u(), c("option", Te, "Choose a value")),
                  (u(!0), c(M, null, T(t.enum, (o, b) => (u(), c("option", {
                    key: b,
                    value: o
                  }, I(y(t, o)), 9, Ue))), 128))
                ], 16, Me)) : t.format === "textarea" ? (u(), c("textarea", E({
                  key: 2,
                  ref_for: !0
                }, C(r, t), {
                  class: "sf-input sf-textarea",
                  minlength: t.minLength,
                  maxlength: t.maxLength,
                  rows: W(t),
                  value: String(w(r, t) ?? ""),
                  onInput: (o) => F(r, o.target)
                }), null, 16, Ve)) : se(t) ? (u(), q(Ie, E({
                  key: 3,
                  ref_for: !0
                }, C(r, t), {
                  label: t.title || r,
                  value: Q(r, t),
                  onChange: (o) => O(r, o)
                }), null, 16, ["label", "value", "onChange"])) : D(t) ? (u(), c("div", E({
                  key: 4,
                  ref_for: !0
                }, { ...C(r, t), "aria-labelledby": A(r) + "-label" }, {
                  role: "group",
                  class: "sf-options"
                }), [
                  (u(!0), c(M, null, T(t.items.enum, (o, b) => (u(), c("label", {
                    key: b,
                    class: "sf-option"
                  }, [
                    N("input", {
                      type: "checkbox",
                      class: "sf-check",
                      checked: Q(r, t).includes(String(o)),
                      onChange: (X) => ie(r, t, o, X.target.checked)
                    }, null, 40, Je),
                    N("span", null, I(y(t.items, o)), 1)
                  ]))), 128)),
                  t.items.enum.length ? k("", !0) : (u(), c("span", Be, "No choices are available."))
                ], 16)) : t.type === "object" || t.type === "array" ? (u(), q(Ae, E({
                  key: 5,
                  ref_for: !0
                }, C(r, t), {
                  value: d.value[r],
                  fallback: t.default,
                  kind: t.type,
                  rows: W(t),
                  onChange: (o) => O(r, o),
                  onError: (o) => x.value.set(r, o)
                }), null, 16, ["value", "fallback", "kind", "rows", "onChange", "onError"])) : t.type === "boolean" ? (u(), c("input", E({
                  key: 6,
                  ref_for: !0
                }, C(r, t), {
                  class: "sf-switch",
                  type: "checkbox",
                  role: "switch",
                  checked: !!w(r, t),
                  onChange: (o) => O(r, o.target.checked)
                }), null, 16, Fe)) : t.type === "number" || t.type === "integer" ? (u(), c("input", E({
                  key: 7,
                  ref_for: !0
                }, C(r, t), {
                  class: "sf-input",
                  type: "number",
                  min: t.minimum,
                  max: t.maximum,
                  step: t.type === "integer" ? 1 : "any",
                  value: w(r, t) ?? "",
                  onInput: (o) => F(r, o.target, !0)
                }), null, 16, Re)) : (u(), c("input", E({
                  key: 8,
                  ref_for: !0
                }, C(r, t), {
                  class: "sf-input",
                  type: ae(t),
                  minlength: t.minLength,
                  maxlength: t.maxLength,
                  value: w(r, t) ?? "",
                  onInput: (o) => F(r, o.target)
                }), null, 16, De)),
                t.description ? (u(), c("span", {
                  key: 9,
                  id: A(r) + "-help",
                  class: "sf-hint"
                }, I(t.description), 9, Pe)) : k("", !0),
                P(r, t) ? (u(), c("span", {
                  key: 10,
                  id: A(r) + "-default",
                  class: "sf-hint"
                }, I(P(r, t)), 9, ze)) : k("", !0),
                $.value.get(r) ? (u(), c("span", {
                  key: 11,
                  id: A(r) + "-error",
                  class: "sf-error",
                  role: "alert"
                }, I($.value.get(r)), 9, He)) : k("", !0)
              ], 10, ke))), 128))
            ], 2)
          ]),
          _: 2
        }, 1032, ["class"]))), 128))
      ], 8, Ne)
    ], 544));
  }
});
export {
  We as default
};
//# sourceMappingURL=SchemaForm-DBIUufQb.js.map
