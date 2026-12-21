import { a as he, u as ge, P as ke } from "./wc-runtime-4lROyJyk.js";
import { defineComponent as K, useId as ee, openBlock as n, createElementBlock as r, unref as N, normalizeClass as D, createElementVNode as y, createTextVNode as z, toDisplayString as $, createCommentVNode as _, renderSlot as F, computed as V, createBlock as M, resolveDynamicComponent as U, normalizeProps as be, guardReactiveProps as _e, createSlots as $e, withCtx as I, Fragment as L, renderList as H, ref as C, watch as xe, onMounted as we, withDirectives as Se, vModelText as Ae, mergeProps as G, createVNode as P } from "vue";
import { Icon as Y } from "@iconify/vue";
import { _ as Z, s as Me, a as Ce, b as ie, c as re } from "./setting-change-Dp6CFrHB.js";
import { api as J } from "@wippy-fe/proxy";
const Ne = ["aria-labelledby"], je = { class: "kx-railhead" }, Ie = ["id"], Le = { key: 0 }, Oe = { class: "kx-railhead-acts" }, Ee = { class: "kx-rail-body" }, Re = /* @__PURE__ */ K({
  __name: "ListRail",
  props: {
    title: {},
    count: {},
    settings: { type: Boolean }
  },
  setup(s) {
    const m = ee();
    return (v, k) => (n(), r("aside", {
      class: D(["kx-rail", { "kx-settings-list-rail": s.settings }]),
      "aria-labelledby": N(m)
    }, [
      y("div", je, [
        y("span", {
          id: N(m),
          class: "kx-railhead-title"
        }, [
          z($(s.title), 1),
          s.count !== void 0 ? (n(), r("b", Le, $(s.count), 1)) : _("", !0)
        ], 8, Ie),
        y("div", Oe, [
          F(v.$slots, "actions")
        ])
      ]),
      F(v.$slots, "toolbar"),
      y("div", Ee, [
        F(v.$slots, "default")
      ])
    ], 10, Ne));
  }
}), Ue = ["aria-label"], De = {
  key: 0,
  class: "kx-settings-rail-group"
}, Ve = ["aria-current", "onClick"], Be = { class: "kx-settings-rail-label" }, Pe = /* @__PURE__ */ K({
  __name: "SettingsRail",
  props: {
    label: {},
    title: {},
    count: {},
    value: {},
    groups: {},
    leadingItem: {}
  },
  emits: ["update:value"],
  setup(s) {
    const m = s, v = V(() => m.leadingItem ? [{ items: [m.leadingItem] }, ...m.groups] : m.groups);
    function k(g) {
      const h = [...g.currentTarget.querySelectorAll(".kx-settings-rail-item")], x = h.indexOf(g.target);
      if (x < 0) return;
      let u;
      switch (g.key) {
        case "ArrowDown":
        case "ArrowRight":
          u = (x + 1) % h.length;
          break;
        case "ArrowUp":
        case "ArrowLeft":
          u = (x + h.length - 1) % h.length;
          break;
        case "Home":
          u = 0;
          break;
        case "End":
          u = h.length - 1;
          break;
        default:
          return;
      }
      g.preventDefault(), h[u]?.focus();
    }
    return (g, h) => (n(), M(U(s.title ? Re : "div"), be(_e(s.title ? { title: s.title, count: s.count, settings: !0 } : { class: "kx-settings-rail-standalone" })), $e({
      default: I(() => [
        y("nav", {
          class: D(["kx-settings-rail", { "kx-settings-rail-framed": s.title }]),
          "aria-label": s.label,
          onKeydown: k
        }, [
          (n(!0), r(L, null, H(v.value, (x, u) => (n(), r("div", {
            key: x.items[0]?.value ?? u,
            class: D(["kx-settings-rail-section", { "kx-settings-rail-leading": s.leadingItem && u === 0 }])
          }, [
            x.heading ? (n(), r("div", De, $(x.heading), 1)) : _("", !0),
            (n(!0), r(L, null, H(x.items, (c) => (n(), r("button", {
              key: c.value,
              type: "button",
              class: "kx-settings-rail-item",
              "aria-current": c.value === s.value ? "true" : void 0,
              onClick: (i) => g.$emit("update:value", c.value)
            }, [
              c.icon ? (n(), M(N(Y), {
                key: 0,
                class: "kx-settings-rail-icon",
                icon: c.icon,
                "aria-hidden": "true"
              }, null, 8, ["icon"])) : _("", !0),
              y("span", Be, $(c.label), 1)
            ], 8, Ve))), 128))
          ], 2))), 128))
        ], 42, Ue)
      ]),
      _: 2
    }, [
      s.title && g.$slots.actions ? {
        name: "actions",
        fn: I(() => [
          F(g.$slots, "actions")
        ]),
        key: "0"
      } : void 0
    ]), 1040));
  }
}), Te = () => he();
function qe(s) {
  if (!s) return null;
  let m;
  if (typeof s == "number")
    m = s;
  else {
    const v = s.trim();
    if (/^\d+$/.test(v))
      m = Number(v);
    else {
      const k = Date.parse(v);
      return Number.isNaN(k) ? null : k;
    }
  }
  return Number.isFinite(m) ? m < 1e12 ? m * 1e3 : m : null;
}
function Fe(s, m) {
  const v = qe(s);
  if (v === null) return "";
  const k = m?.now ?? Date.now(), g = m?.suffix ?? !0, h = m?.maxUnit ?? "day", x = m?.future ?? !1, u = 6e4, c = 60 * u, i = 24 * c, B = 30 * i, p = 365 * i, O = k - v;
  if (x && O < 0) {
    const f = -O;
    return f < u ? "in <1m" : f < c ? `in ${Math.floor(f / u)}m` : f < i ? `in ${Math.floor(f / c)}h` : `in ${Math.floor(f / i)}d`;
  }
  const b = Math.max(0, O);
  if (b < u) return "just now";
  const d = g ? " ago" : "";
  return b < c ? `${Math.floor(b / u)}m${d}` : b < i ? `${Math.floor(b / c)}h${d}` : h === "year" ? b < B ? `${Math.floor(b / i)}d${d}` : b < p ? `${Math.floor(b / B)}mo${d}` : `${Math.floor(b / p)}y${d}` : `${Math.floor(b / i)}d${d}`;
}
const He = ["aria-labelledby"], Ke = {
  key: 0,
  class: "kx-settings-group-head"
}, Ge = ["id"], Je = {
  key: 0,
  class: "kx-settings-group-count"
}, ze = { class: "kx-settings-group-list" }, Ye = /* @__PURE__ */ K({
  __name: "SettingsGroup",
  props: {
    title: {},
    count: {}
  },
  setup(s) {
    const m = ee();
    return (v, k) => (n(), r("section", {
      class: "kx-settings-group",
      "aria-labelledby": s.title ? N(m) : void 0
    }, [
      s.title ? (n(), r("div", Ke, [
        y("h2", {
          id: N(m),
          class: "kx-settings-group-title"
        }, $(s.title), 9, Ge),
        s.count !== void 0 ? (n(), r("span", Je, $(s.count), 1)) : _("", !0)
      ])) : _("", !0),
      y("div", ze, [
        F(v.$slots, "default")
      ])
    ], 8, He));
  }
}), Qe = { class: "ks-form" }, We = {
  key: 0,
  class: "ks-err"
}, Xe = {
  key: 1,
  class: "ks-loading"
}, Ze = {
  key: 2,
  class: "ks-empty"
}, et = { key: 0 }, tt = {
  key: 0,
  class: "ks-owner"
}, at = { class: "ks-row-head" }, nt = ["id"], lt = { class: "ks-key" }, it = {
  key: 0,
  class: "ks-tag kx-tag-caps ks-tag-on"
}, rt = {
  key: 1,
  class: "ks-tag kx-tag-caps ks-tag-on"
}, ot = ["id"], st = ["id"], ut = ["id"], ct = {
  key: 3,
  class: "ks-prov"
}, dt = { key: 0 }, mt = { class: "ks-field" }, ft = {
  key: 0,
  class: "ks-static"
}, pt = ["min", "max", "value", "onInput"], vt = ["value", "onInput"], yt = ["placeholder", "value", "onInput"], ht = ["minlength", "maxlength", "value", "onInput"], gt = {
  key: 7,
  class: "ks-saved"
}, kt = ["id"], X = "General", oe = /* @__PURE__ */ K({
  __name: "SettingsForm",
  props: {
    namespace: {},
    all: { type: Boolean, default: !1 },
    blocks: { default: () => [] }
  },
  setup(s) {
    const m = s, v = C([]), k = C(!0), g = C(""), h = C(""), x = C(""), u = C({}), c = C({}), i = (e) => `${e.namespace} ${e.key}`, B = ee(), p = (e, a) => `${B}-${encodeURIComponent(e.namespace)}-${encodeURIComponent(e.key)}-${a}`, O = (e) => [
      e.description && p(e, "description"),
      T(e.schema) && p(e, "hint"),
      e.error && p(e, "error"),
      c.value[i(e)] && p(e, "validation")
    ].filter(Boolean).join(" ") || void 0, b = (e) => ({
      "aria-labelledby": p(e, "title"),
      "aria-describedby": O(e),
      "aria-invalid": !!(e.error || c.value[i(e)]) || void 0
    });
    function d(e) {
      const a = e.split(/[._\-\s]+/).filter(Boolean);
      return a.length ? a.map((l, t) => t === 0 ? l.charAt(0).toUpperCase() + l.slice(1) : l).join(" ") : e;
    }
    const f = (e) => e.title && e.title.length ? e.title : d(e.key), w = C(""), j = V(() => {
      const e = /* @__PURE__ */ new Map();
      for (const a of m.blocks) {
        a.namespace && !e.has(a.namespace) && e.set(a.namespace, a.title);
        for (const l of a.namespaces ?? [])
          e.has(l) || e.set(l, a.title);
      }
      return e;
    }), E = (e) => e.owner || j.value.get(e.namespace) || e.namespace, Q = V(() => {
      if (m.all) {
        const t = w.value.trim().toLowerCase(), o = v.value.filter((S) => !t || [
          f(S),
          S.key,
          S.namespace,
          E(S),
          S.description || ""
        ].some((A) => A.toLowerCase().includes(t)));
        return o.sort((S, A) => E(S).localeCompare(E(A)) || (S.order ?? 100) - (A.order ?? 100) || f(S).localeCompare(f(A))), [{ name: X, items: o }];
      }
      const e = /* @__PURE__ */ new Map();
      for (const t of v.value) {
        const o = t.category && t.category.length ? t.category : X;
        e.has(o) || e.set(o, []), e.get(o).push(t);
      }
      const a = (t) => typeof t.order == "number" ? t.order : 100, l = [];
      for (const [t, o] of e)
        o.sort((S, A) => a(S) - a(A) || f(S).localeCompare(f(A))), l.push({ name: t, items: o });
      return l.sort((t, o) => {
        const S = Math.min(...t.items.map(a)), A = Math.min(...o.items.map(a));
        return S - A || t.name.localeCompare(o.name);
      }), l;
    }), se = V(() => Q.value.length === 1 && Q.value[0].name === X), te = (e) => Array.isArray(e.schema?.enum) ? e.schema.enum : null;
    function ue(e) {
      return {
        namespace: e.namespace,
        key: e.key,
        value: e.value,
        value_type: e.value_type,
        default: e.default,
        has_value: e.has_value,
        is_secret: e.is_secret,
        description: e.description,
        title: f(e),
        schema: e.schema ?? null
      };
    }
    function W(e, a, l = "") {
      if (!e) return "";
      const t = (o) => l ? `${l}: ${o}` : o;
      if (e.type === "array" && !Array.isArray(a)) return t("Must be an array");
      if (e.type === "object" && (a === null || typeof a != "object" || Array.isArray(a))) return t("Must be an object");
      if (e.type === "boolean" && typeof a != "boolean") return t("Must be a boolean");
      if (e.type === "null" && a !== null) return t("Must be null");
      if (e.type === "integer" || e.type === "number") {
        if (typeof a != "number" || !Number.isFinite(a)) return t("Must be a number");
        if (e.type === "integer" && !Number.isInteger(a)) return t("Must be a whole number");
      }
      if (e.type === "string" && typeof a != "string") return t("Must be a string");
      if (typeof a == "number") {
        if (typeof e.minimum == "number" && a < e.minimum) return t(`Must be ≥ ${e.minimum}`);
        if (typeof e.maximum == "number" && a > e.maximum) return t(`Must be ≤ ${e.maximum}`);
      }
      if (typeof a == "string") {
        if (typeof e.minLength == "number" && a.length < e.minLength) return t(`Must be at least ${e.minLength} characters`);
        if (typeof e.maxLength == "number" && a.length > e.maxLength) return t(`Must be at most ${e.maxLength} characters`);
        if (e.pattern && !new RegExp(e.pattern).test(a)) return t("Does not match the required format");
      }
      if (Array.isArray(e.enum) && !e.enum.includes(a))
        return t(`Must be one of: ${e.enum.join(", ")}`);
      if (Array.isArray(a) && e.items)
        for (let o = 0; o < a.length; o++) {
          const S = W(e.items, a[o], `${l}[${o}]`);
          if (S) return S;
        }
      if (a !== null && typeof a == "object" && !Array.isArray(a)) {
        const o = a, S = (A) => l ? `${l}.${A}` : A;
        for (const A of e.required ?? [])
          if (!Object.hasOwn(o, A)) return `${S(A)}: Required`;
        for (const [A, ye] of Object.entries(e.properties ?? {})) {
          if (!Object.hasOwn(o, A)) continue;
          const le = W(ye, o[A], S(A));
          if (le) return le;
        }
      }
      return "";
    }
    function T(e) {
      if (!e) return "";
      const a = [];
      if (e.type && a.push(e.type), typeof e.minimum == "number" || typeof e.maximum == "number") {
        const l = typeof e.minimum == "number" ? e.minimum : "−∞", t = typeof e.maximum == "number" ? e.maximum : "∞";
        a.push(`range ${l}–${t}`);
      }
      (typeof e.minLength == "number" || typeof e.maxLength == "number") && a.push(`length ${e.minLength ?? 0}–${e.maxLength ?? "∞"}`), e.pattern && a.push(`pattern ${e.pattern}`), Array.isArray(e.enum) && a.push(`one of ${e.enum.join(", ")}`), e.required?.length && a.push(`required: ${e.required.join(", ")}`), e.items && a.push(`items: ${T(e.items)}`);
      for (const [l, t] of Object.entries(e.properties ?? {}))
        a.push(`${l}: ${T(t)}`);
      return a.join(" · ");
    }
    function R(e) {
      const a = i(e);
      if (e.value_type === "secret" && !String(u.value[a] ?? "").length)
        return delete c.value[a], "";
      let l = u.value[a], t;
      try {
        e.value_type === "json" ? l = JSON.parse(String(l)) : ((e.value_type === "int" || e.schema?.type === "integer" || e.schema?.type === "number") && (l = Number(l)), e.schema?.type === "string" && (l = String(l))), t = W(e.schema, l);
      } catch (o) {
        t = o instanceof Error ? o.message : String(o);
      }
      return t ? c.value[a] = t : delete c.value[a], t;
    }
    function ae(e, a) {
      u.value[i(e)] = e.value_type === "json" ? JSON.stringify(a, null, 2) : a;
    }
    function ce(e) {
      ae(e, e.value_type === "secret" ? "" : e.value);
    }
    function de(e, a) {
      ae(e, a), R(e);
    }
    async function q() {
      k.value = !0, g.value = "";
      try {
        const e = m.all ? "/api/v1/settings" : `/api/v1/settings?namespace=${encodeURIComponent(m.namespace)}`, { data: a } = await J.get(e);
        if (!a?.success) throw new Error(a?.error || "failed to load settings");
        v.value = Array.isArray(a.settings) ? a.settings : [];
        for (const l of v.value) ce(l);
      } catch (e) {
        g.value = e instanceof Error ? e.message : String(e);
      } finally {
        k.value = !1;
      }
    }
    function ne(e, a) {
      switch (e.value_type) {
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
    const me = (e) => {
      const a = u.value[i(e)];
      return e.value_type === "secret" ? String(a ?? "").length > 0 : e.value_type === "json" ? a !== JSON.stringify(e.value, null, 2) : a !== e.value;
    };
    async function fe(e) {
      const a = i(e);
      if (!R(e) && !h.value) {
        h.value = a, g.value = "";
        try {
          const l = ne(e, u.value[a]);
          if (!await re(e, l, f(e), "Save")) return;
          const { data: t } = await J.put("/api/v1/settings", { namespace: e.namespace, key: e.key, value: l });
          if (!t?.success) {
            c.value[a] = t?.error || "save failed";
            return;
          }
          delete c.value[a], x.value = a, setTimeout(() => {
            x.value === a && (x.value = "");
          }, 2e3), await q();
        } catch (l) {
          c.value[a] = l instanceof Error ? l.message : String(l);
        } finally {
          h.value = "";
        }
      }
    }
    async function pe(e) {
      if (h.value) return;
      const a = i(e);
      h.value = a, g.value = "";
      try {
        if (!await re(e, e.default, f(e), "Reset to default")) return;
        const { data: l } = await J.put("/api/v1/settings", { namespace: e.namespace, key: e.key, value: null });
        if (!l?.success) throw new Error(l?.error || "reset failed");
        await q();
      } catch (l) {
        g.value = l instanceof Error ? l.message : String(l);
      } finally {
        h.value = "";
      }
    }
    async function ve() {
      await q();
    }
    return xe(() => [m.namespace, m.all], q), we(q), (e, a) => (n(), r("div", Qe, [
      g.value ? (n(), r("div", We, $(g.value), 1)) : _("", !0),
      k.value ? (n(), r("div", Xe, "Loading…")) : v.value.length ? (n(), r(L, { key: 3 }, [
        s.all ? Se((n(), r("input", {
          key: 0,
          "onUpdate:modelValue": a[0] || (a[0] = (l) => w.value = l),
          type: "search",
          class: "ks-input ks-all-search",
          "aria-label": "Search settings",
          placeholder: "Search settings"
        }, null, 512)), [
          [Ae, w.value]
        ]) : _("", !0),
        (n(!0), r(L, null, H(Q.value, (l) => (n(), M(Ye, {
          key: l.name,
          title: se.value ? void 0 : l.name,
          count: l.items.length
        }, {
          default: I(() => [
            (n(), M(U(s.all ? "table" : "div"), {
              class: D({ "ks-all-table": s.all })
            }, {
              default: I(() => [
                s.all ? (n(), r("thead", et, [...a[1] || (a[1] = [
                  y("tr", null, [
                    y("th", { scope: "col" }, "Owner"),
                    y("th", { scope: "col" }, "Setting"),
                    y("th", { scope: "col" }, "Value")
                  ], -1)
                ])])) : _("", !0),
                (n(), M(U(s.all ? "tbody" : "div"), null, {
                  default: I(() => [
                    (n(!0), r(L, null, H(l.items, (t) => (n(), M(U(s.all ? "tr" : "div"), {
                      key: i(t),
                      class: D(["ks-row", { "ks-row-invalid": t.error || c.value[i(t)], "ks-row-wc": t.ui }])
                    }, {
                      default: I(() => [
                        s.all ? (n(), r("td", tt, $(E(t)), 1)) : _("", !0),
                        (n(), M(U(s.all ? "td" : "div"), { class: "ks-row-main" }, {
                          default: I(() => [
                            y("div", at, [
                              y("span", {
                                id: p(t, "title"),
                                class: "ks-title"
                              }, $(f(t)), 9, nt),
                              y("code", lt, $(t.key), 1),
                              t.is_secret && t.has_value ? (n(), r("span", it, "set")) : !t.is_default && !t.is_secret ? (n(), r("span", rt, "overridden")) : _("", !0)
                            ]),
                            t.error ? (n(), r("p", {
                              key: 0,
                              id: p(t, "error"),
                              class: "ks-field-err",
                              role: "alert"
                            }, $(t.error), 9, ot)) : _("", !0),
                            t.description ? (n(), r("p", {
                              key: 1,
                              id: p(t, "description"),
                              class: "ks-desc"
                            }, $(t.description), 9, st)) : _("", !0),
                            T(t.schema) ? (n(), r("p", {
                              key: 2,
                              id: p(t, "hint"),
                              class: "ks-hint"
                            }, $(T(t.schema)), 9, ut)) : _("", !0),
                            !t.is_default && t.updated_by ? (n(), r("p", ct, [
                              z("by " + $(t.updated_by), 1),
                              t.updated_at ? (n(), r("span", dt, " · " + $(N(Fe)(t.updated_at)), 1)) : _("", !0)
                            ])) : _("", !0)
                          ]),
                          _: 2
                        }, 1024)),
                        t.ui ? (n(), M(U(s.all ? "td" : "div"), {
                          key: 1,
                          class: "ks-wc-slot"
                        }, {
                          default: I(() => [
                            (n(), M(Z, {
                              key: i(t),
                              tag: t.ui,
                              config: ue(t),
                              label: f(t),
                              attrs: { role: "group", ...b(t) },
                              onChange: ve
                            }, null, 8, ["tag", "config", "label", "attrs"]))
                          ]),
                          _: 2
                        }, 1024)) : (n(), M(U(s.all ? "td" : "div"), {
                          key: 2,
                          class: "ks-control"
                        }, {
                          default: I(() => [
                            y("div", mt, [
                              t.editable === !1 ? (n(), r("span", ft, $(t.value), 1)) : (n(), r(L, { key: 1 }, [
                                t.control ? (n(), M(Z, {
                                  key: 0,
                                  tag: t.control.tag,
                                  label: f(t),
                                  attrs: { ...t.control.props, role: "group", description: t.description, ...b(t), value: ne(t, u.value[i(t)]) },
                                  onSelect: (o) => de(t, o)
                                }, null, 8, ["tag", "label", "attrs", "onSelect"])) : t.value_type === "bool" ? (n(), M(N(Me), {
                                  key: 1,
                                  pt: { input: b(t) },
                                  "model-value": !!u.value[i(t)],
                                  "onUpdate:modelValue": (o) => u.value[i(t)] = o
                                }, null, 8, ["pt", "model-value", "onUpdate:modelValue"])) : te(t) ? (n(), M(N(Ce), {
                                  key: 2,
                                  class: D(["ks-select", { "ks-select-invalid": c.value[i(t)] }]),
                                  pt: { label: b(t) },
                                  "model-value": u.value[i(t)],
                                  options: te(t),
                                  "onUpdate:modelValue": (o) => {
                                    u.value[i(t)] = o, R(t);
                                  }
                                }, null, 8, ["pt", "class", "model-value", "options", "onUpdate:modelValue"])) : t.value_type === "int" ? (n(), r("input", G({
                                  key: 3,
                                  ref_for: !0
                                }, b(t), {
                                  type: "number",
                                  class: ["ks-input", { "ks-input-invalid": c.value[i(t)] }],
                                  min: t.schema?.minimum,
                                  max: t.schema?.maximum,
                                  value: u.value[i(t)],
                                  onInput: (o) => {
                                    u.value[i(t)] = Number(o.target.value), R(t);
                                  }
                                }), null, 16, pt)) : t.value_type === "json" ? (n(), r("textarea", G({
                                  key: 4,
                                  ref_for: !0
                                }, b(t), {
                                  rows: "4",
                                  class: ["ks-input", { "ks-input-invalid": c.value[i(t)] }],
                                  value: u.value[i(t)],
                                  onInput: (o) => {
                                    u.value[i(t)] = o.target.value, R(t);
                                  }
                                }), null, 16, vt)) : t.value_type === "secret" ? (n(), r("input", G({
                                  key: 5,
                                  ref_for: !0
                                }, b(t), {
                                  type: "password",
                                  autocomplete: "off",
                                  class: ["ks-input", { "ks-input-invalid": c.value[i(t)] }],
                                  placeholder: t.has_value ? "•••••••• set — type to replace" : "Not set",
                                  value: u.value[i(t)],
                                  onInput: (o) => {
                                    u.value[i(t)] = o.target.value, R(t);
                                  }
                                }), null, 16, yt)) : (n(), r("input", G({
                                  key: 6,
                                  ref_for: !0
                                }, b(t), {
                                  type: "text",
                                  class: ["ks-input", { "ks-input-invalid": c.value[i(t)] }],
                                  minlength: t.schema?.minLength,
                                  maxlength: t.schema?.maxLength,
                                  value: u.value[i(t)],
                                  onInput: (o) => {
                                    u.value[i(t)] = o.target.value, R(t);
                                  }
                                }), null, 16, ht)),
                                x.value === i(t) ? (n(), r("span", gt, [...a[2] || (a[2] = [
                                  y("span", { class: "ks-saved-tick" }, "✓", -1),
                                  z(" Saved", -1)
                                ])])) : _("", !0),
                                P(N(ie), {
                                  type: "button",
                                  label: h.value === i(t) ? "Saving…" : "Save",
                                  "aria-label": `Save ${f(t)}`,
                                  "aria-describedby": O(t),
                                  loading: h.value === i(t),
                                  disabled: h.value === i(t) || !!c.value[i(t)] || t.value_type !== "bool" && !me(t),
                                  onClick: (o) => fe(t)
                                }, null, 8, ["label", "aria-label", "aria-describedby", "loading", "disabled", "onClick"]),
                                t.is_default ? _("", !0) : (n(), M(N(ie), {
                                  key: 8,
                                  type: "button",
                                  severity: "secondary",
                                  text: "",
                                  rounded: "",
                                  disabled: h.value === i(t),
                                  title: "Reset to default",
                                  "aria-label": `Reset ${f(t)} to default`,
                                  "aria-describedby": O(t),
                                  onClick: (o) => pe(t)
                                }, {
                                  icon: I(() => [
                                    P(N(Y), {
                                      icon: "tabler:rotate",
                                      "aria-hidden": "true"
                                    })
                                  ]),
                                  _: 1
                                }, 8, ["disabled", "aria-label", "aria-describedby", "onClick"]))
                              ], 64))
                            ]),
                            c.value[i(t)] ? (n(), r("p", {
                              key: 0,
                              id: p(t, "validation"),
                              role: "alert",
                              class: "ks-field-err"
                            }, $(c.value[i(t)]), 9, kt)) : _("", !0)
                          ]),
                          _: 2
                        }, 1024))
                      ]),
                      _: 2
                    }, 1032, ["class"]))), 128))
                  ]),
                  _: 2
                }, 1024))
              ]),
              _: 2
            }, 1032, ["class"]))
          ]),
          _: 2
        }, 1032, ["title", "count"]))), 128))
      ], 64)) : (n(), r("div", Ze, "No settings declared."))
    ]));
  }
}), bt = { class: "ks" }, _t = {
  key: 0,
  class: "ks-err"
}, $t = {
  key: 1,
  class: "ks-warn kx-notice warn",
  role: "status"
}, xt = {
  key: 2,
  class: "ks-loading"
}, wt = {
  key: 3,
  class: "ks-empty"
}, St = {
  key: 4,
  class: "ks-shell kx-settings-shell"
}, At = { class: "ks-pane-head" }, Mt = { class: "ks-pane-ico" }, Ct = { class: "ks-pane-head-text" }, Nt = { key: 0 }, jt = {
  key: 2,
  class: "ks-empty"
}, It = /* @__PURE__ */ K({
  __name: "settings",
  setup(s) {
    const m = Te(), v = V(() => {
      const d = m.value?.route;
      return typeof d == "string" && d.length ? d : "";
    }), k = C([]), g = C([]), h = C(!0), x = C(""), u = C(""), c = C(!1), i = { value: "", label: "All settings", icon: "tabler:table" }, B = V(() => {
      const d = [];
      for (const f of k.value) {
        const w = f.group || "", j = { value: f.key, label: f.title, icon: f.icon || "tabler:adjustments" }, E = d[d.length - 1];
        E && E.heading === w ? E.items.push(j) : d.push({ heading: w, items: [j] });
      }
      return d;
    }), p = V(() => k.value.find((d) => d.key === u.value) || null);
    function O(d) {
      c.value = d === i.value, c.value || (u.value = d);
    }
    async function b() {
      h.value = !0, x.value = "", g.value = [];
      try {
        const { data: d } = await J.get("/api/v1/settings/blocks");
        if (!d?.success) throw new Error(typeof d?.error == "string" ? d.error : "Settings sections could not be loaded.");
        k.value = Array.isArray(d.blocks) ? d.blocks : [], Array.isArray(d.diagnostics) && (g.value = d.diagnostics.flatMap((w) => {
          if (typeof w?.message != "string" || !w.message.trim()) return [];
          const j = w.details?.block_title;
          return [{ message: w.message, title: typeof j == "string" && j.trim() ? j : "Settings block" }];
        }));
        const f = v.value && k.value.some((w) => w.key === v.value) ? v.value : k.value.some((w) => w.key === u.value) ? u.value : k.value[0]?.key || "";
        u.value = f, v.value === "all-settings" && !k.value.some((w) => w.key === v.value) && (c.value = !0);
      } catch (d) {
        x.value = d instanceof Error ? d.message : String(d);
      } finally {
        h.value = !1;
      }
    }
    return ge(b), (d, f) => (n(), r("div", bt, [
      x.value ? (n(), r("div", _t, $(x.value), 1)) : _("", !0),
      g.value.length ? (n(), r("div", $t, [
        P(N(Y), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        y("div", null, [
          (n(!0), r(L, null, H(g.value, (w, j) => (n(), r("p", { key: j }, [
            y("strong", null, $(w.title), 1),
            z(" " + $(w.message), 1)
          ]))), 128))
        ])
      ])) : _("", !0),
      h.value ? (n(), r("div", xt, "Loading…")) : k.value.length ? (n(), r("div", St, [
        P(Pe, {
          label: "Settings sections",
          value: c.value ? i.value : u.value,
          groups: B.value,
          "leading-item": i,
          "onUpdate:value": O
        }, null, 8, ["value", "groups"]),
        y("section", {
          class: D(["ks-pane kx-settings-pane", { "ks-pane-flush": !c.value && p.value && p.value.component_tag }])
        }, [
          c.value ? (n(), r(L, { key: 0 }, [
            f[0] || (f[0] = y("header", { class: "ks-pane-head" }, [
              y("h1", null, "All settings")
            ], -1)),
            P(oe, {
              key: "all-settings-table",
              namespace: "",
              all: "",
              blocks: k.value
            }, null, 8, ["blocks"])
          ], 64)) : p.value ? (n(), r(L, { key: 1 }, [
            p.value.component_tag ? (n(), M(Z, {
              key: p.value.key,
              tag: p.value.component_tag,
              config: p.value.config
            }, null, 8, ["tag", "config"])) : p.value.namespace ? (n(), r(L, { key: 1 }, [
              y("header", At, [
                y("span", Mt, [
                  P(N(Y), {
                    icon: p.value.icon || "tabler:adjustments",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])
                ]),
                y("div", Ct, [
                  y("h1", null, $(p.value.title), 1),
                  typeof p.value.config?.description == "string" ? (n(), r("p", Nt, $(p.value.config.description), 1)) : _("", !0)
                ])
              ]),
              (n(), M(oe, {
                key: p.value.key,
                namespace: p.value.namespace
              }, null, 8, ["namespace"]))
            ], 64)) : (n(), r("div", jt, "This block has no editor."))
          ], 64)) : _("", !0)
        ], 2)
      ])) : (n(), r("div", wt, "No settings declared."))
    ]));
  }
}), Dt = {
  rootComponent: It,
  plugins: [ke]
};
export {
  Dt as mountConfig
};
//# sourceMappingURL=lazy-mount-FOJiYfPk.js.map
