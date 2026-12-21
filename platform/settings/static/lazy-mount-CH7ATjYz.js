import { a as ge, u as ke, P as be } from "./wc-runtime-C0kPKjnf.js";
import { defineComponent as K, useId as ee, openBlock as n, createElementBlock as i, unref as j, normalizeClass as B, createElementVNode as y, createTextVNode as z, toDisplayString as _, createCommentVNode as b, renderSlot as F, computed as U, ref as C, watch as se, createBlock as M, resolveDynamicComponent as V, normalizeProps as _e, guardReactiveProps as $e, createSlots as xe, withCtx as L, Fragment as O, renderList as H, onMounted as we, withDirectives as Se, vModelText as Ae, mergeProps as G, createVNode as P } from "vue";
import { Icon as Y } from "@iconify/vue";
import { _ as Z, s as Me, a as Ce, b as re, c as ie } from "./setting-change-B8JAKMXM.js";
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
    return (v, h) => (n(), i("aside", {
      class: B(["kx-rail", { "kx-settings-list-rail": s.settings }]),
      "aria-labelledby": j(m)
    }, [
      y("div", je, [
        y("span", {
          id: j(m),
          class: "kx-railhead-title"
        }, [
          z(_(s.title), 1),
          s.count !== void 0 ? (n(), i("b", Le, _(s.count), 1)) : b("", !0)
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
    const m = s, v = U(() => m.leadingItem ? [{ items: [m.leadingItem] }, ...m.groups] : m.groups), h = C(), A = U(() => v.value.some((g) => g.items.some((u) => u.value === m.value)));
    se([h, A, () => m.value], () => {
      h.value?.querySelector('[aria-current="true"]')?.scrollIntoView({ block: "nearest", inline: "nearest" });
    }, { flush: "post" });
    function S(g) {
      const u = [...g.currentTarget.querySelectorAll(".kx-settings-rail-item")], c = u.indexOf(g.target);
      if (c < 0) return;
      let l;
      switch (g.key) {
        case "ArrowDown":
        case "ArrowRight":
          l = (c + 1) % u.length;
          break;
        case "ArrowUp":
        case "ArrowLeft":
          l = (c + u.length - 1) % u.length;
          break;
        case "Home":
          l = 0;
          break;
        case "End":
          l = u.length - 1;
          break;
        default:
          return;
      }
      g.preventDefault(), u[l]?.focus();
    }
    return (g, u) => (n(), M(V(s.title ? Re : "div"), _e($e(s.title ? { title: s.title, count: s.count, settings: !0 } : { class: "kx-settings-rail-standalone" })), xe({
      default: L(() => [
        y("nav", {
          ref_key: "rail",
          ref: h,
          class: B(["kx-settings-rail", { "kx-settings-rail-framed": s.title }]),
          "aria-label": s.label,
          onKeydown: S
        }, [
          (n(!0), i(O, null, H(v.value, (c, l) => (n(), i("div", {
            key: c.items[0]?.value ?? l,
            class: B(["kx-settings-rail-section", { "kx-settings-rail-leading": s.leadingItem && l === 0 }])
          }, [
            c.heading ? (n(), i("div", De, _(c.heading), 1)) : b("", !0),
            (n(!0), i(O, null, H(c.items, (N) => (n(), i("button", {
              key: N.value,
              type: "button",
              class: "kx-settings-rail-item",
              "aria-current": N.value === s.value ? "true" : void 0,
              onClick: (p) => g.$emit("update:value", N.value)
            }, [
              N.icon ? (n(), M(j(Y), {
                key: 0,
                class: "kx-settings-rail-icon",
                icon: N.icon,
                "aria-hidden": "true"
              }, null, 8, ["icon"])) : b("", !0),
              y("span", Be, _(N.label), 1)
            ], 8, Ve))), 128))
          ], 2))), 128))
        ], 42, Ue)
      ]),
      _: 2
    }, [
      s.title && g.$slots.actions ? {
        name: "actions",
        fn: L(() => [
          F(g.$slots, "actions")
        ]),
        key: "0"
      } : void 0
    ]), 1040));
  }
}), qe = () => ge();
function Te(s) {
  if (!s) return null;
  let m;
  if (typeof s == "number")
    m = s;
  else {
    const v = s.trim();
    if (/^\d+$/.test(v))
      m = Number(v);
    else {
      const h = Date.parse(v);
      return Number.isNaN(h) ? null : h;
    }
  }
  return Number.isFinite(m) ? m < 1e12 ? m * 1e3 : m : null;
}
function Fe(s, m) {
  const v = Te(s);
  if (v === null) return "";
  const h = m?.now ?? Date.now(), A = m?.suffix ?? !0, S = m?.maxUnit ?? "day", g = m?.future ?? !1, u = 6e4, c = 60 * u, l = 24 * c, N = 30 * l, p = 365 * l, E = h - v;
  if (g && E < 0) {
    const f = -E;
    return f < u ? "in <1m" : f < c ? `in ${Math.floor(f / u)}m` : f < l ? `in ${Math.floor(f / c)}h` : `in ${Math.floor(f / l)}d`;
  }
  const k = Math.max(0, E);
  if (k < u) return "just now";
  const d = A ? " ago" : "";
  return k < c ? `${Math.floor(k / u)}m${d}` : k < l ? `${Math.floor(k / c)}h${d}` : S === "year" ? k < N ? `${Math.floor(k / l)}d${d}` : k < p ? `${Math.floor(k / N)}mo${d}` : `${Math.floor(k / p)}y${d}` : `${Math.floor(k / l)}d${d}`;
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
    return (v, h) => (n(), i("section", {
      class: "kx-settings-group",
      "aria-labelledby": s.title ? j(m) : void 0
    }, [
      s.title ? (n(), i("div", Ke, [
        y("h2", {
          id: j(m),
          class: "kx-settings-group-title"
        }, _(s.title), 9, Ge),
        s.count !== void 0 ? (n(), i("span", Je, _(s.count), 1)) : b("", !0)
      ])) : b("", !0),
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
}, at = { class: "ks-row-head" }, nt = ["id"], lt = { class: "ks-key" }, rt = {
  key: 0,
  class: "ks-tag kx-tag-caps ks-tag-on"
}, it = {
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
    const m = s, v = C([]), h = C(!0), A = C(""), S = C(""), g = C(""), u = C({}), c = C({}), l = (e) => `${e.namespace} ${e.key}`, N = ee(), p = (e, a) => `${N}-${encodeURIComponent(e.namespace)}-${encodeURIComponent(e.key)}-${a}`, E = (e) => [
      e.description && p(e, "description"),
      q(e.schema) && p(e, "hint"),
      e.error && p(e, "error"),
      c.value[l(e)] && p(e, "validation")
    ].filter(Boolean).join(" ") || void 0, k = (e) => ({
      "aria-labelledby": p(e, "title"),
      "aria-describedby": E(e),
      "aria-invalid": !!(e.error || c.value[l(e)]) || void 0
    });
    function d(e) {
      const a = e.split(/[._\-\s]+/).filter(Boolean);
      return a.length ? a.map((r, t) => t === 0 ? r.charAt(0).toUpperCase() + r.slice(1) : r).join(" ") : e;
    }
    const f = (e) => e.title && e.title.length ? e.title : d(e.key), $ = C(""), I = U(() => {
      const e = /* @__PURE__ */ new Map();
      for (const a of m.blocks) {
        a.namespace && !e.has(a.namespace) && e.set(a.namespace, a.title);
        for (const r of a.namespaces ?? [])
          e.has(r) || e.set(r, a.title);
      }
      return e;
    }), R = (e) => e.owner || I.value.get(e.namespace) || e.namespace, Q = U(() => {
      if (m.all) {
        const t = $.value.trim().toLowerCase(), o = v.value.filter((x) => !t || [
          f(x),
          x.key,
          x.namespace,
          R(x),
          x.description || ""
        ].some((w) => w.toLowerCase().includes(t)));
        return o.sort((x, w) => R(x).localeCompare(R(w)) || (x.order ?? 100) - (w.order ?? 100) || f(x).localeCompare(f(w))), [{ name: X, items: o }];
      }
      const e = /* @__PURE__ */ new Map();
      for (const t of v.value) {
        const o = t.category && t.category.length ? t.category : X;
        e.has(o) || e.set(o, []), e.get(o).push(t);
      }
      const a = (t) => typeof t.order == "number" ? t.order : 100, r = [];
      for (const [t, o] of e)
        o.sort((x, w) => a(x) - a(w) || f(x).localeCompare(f(w))), r.push({ name: t, items: o });
      return r.sort((t, o) => {
        const x = Math.min(...t.items.map(a)), w = Math.min(...o.items.map(a));
        return x - w || t.name.localeCompare(o.name);
      }), r;
    }), ue = U(() => Q.value.length === 1 && Q.value[0].name === X), te = (e) => Array.isArray(e.schema?.enum) ? e.schema.enum : null;
    function ce(e) {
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
    function W(e, a, r = "") {
      if (!e) return "";
      const t = (o) => r ? `${r}: ${o}` : o;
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
          const x = W(e.items, a[o], `${r}[${o}]`);
          if (x) return x;
        }
      if (a !== null && typeof a == "object" && !Array.isArray(a)) {
        const o = a, x = (w) => r ? `${r}.${w}` : w;
        for (const w of e.required ?? [])
          if (!Object.hasOwn(o, w)) return `${x(w)}: Required`;
        for (const [w, he] of Object.entries(e.properties ?? {})) {
          if (!Object.hasOwn(o, w)) continue;
          const le = W(he, o[w], x(w));
          if (le) return le;
        }
      }
      return "";
    }
    function q(e) {
      if (!e) return "";
      const a = [];
      if (e.type && a.push(e.type), typeof e.minimum == "number" || typeof e.maximum == "number") {
        const r = typeof e.minimum == "number" ? e.minimum : "−∞", t = typeof e.maximum == "number" ? e.maximum : "∞";
        a.push(`range ${r}–${t}`);
      }
      (typeof e.minLength == "number" || typeof e.maxLength == "number") && a.push(`length ${e.minLength ?? 0}–${e.maxLength ?? "∞"}`), e.pattern && a.push(`pattern ${e.pattern}`), Array.isArray(e.enum) && a.push(`one of ${e.enum.join(", ")}`), e.required?.length && a.push(`required: ${e.required.join(", ")}`), e.items && a.push(`items: ${q(e.items)}`);
      for (const [r, t] of Object.entries(e.properties ?? {}))
        a.push(`${r}: ${q(t)}`);
      return a.join(" · ");
    }
    function D(e) {
      const a = l(e);
      if (e.value_type === "secret" && !String(u.value[a] ?? "").length)
        return delete c.value[a], "";
      let r = u.value[a], t;
      try {
        e.value_type === "json" ? r = JSON.parse(String(r)) : ((e.value_type === "int" || e.schema?.type === "integer" || e.schema?.type === "number") && (r = Number(r)), e.schema?.type === "string" && (r = String(r))), t = W(e.schema, r);
      } catch (o) {
        t = o instanceof Error ? o.message : String(o);
      }
      return t ? c.value[a] = t : delete c.value[a], t;
    }
    function ae(e, a) {
      u.value[l(e)] = e.value_type === "json" ? JSON.stringify(a, null, 2) : a;
    }
    function de(e) {
      ae(e, e.value_type === "secret" ? "" : e.value);
    }
    function me(e, a) {
      ae(e, a), D(e);
    }
    async function T() {
      h.value = !0, A.value = "";
      try {
        const e = m.all ? "/api/v1/settings" : `/api/v1/settings?namespace=${encodeURIComponent(m.namespace)}`, { data: a } = await J.get(e);
        if (!a?.success) throw new Error(a?.error || "failed to load settings");
        v.value = Array.isArray(a.settings) ? a.settings : [];
        for (const r of v.value) de(r);
      } catch (e) {
        A.value = e instanceof Error ? e.message : String(e);
      } finally {
        h.value = !1;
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
    const fe = (e) => {
      const a = u.value[l(e)];
      return e.value_type === "secret" ? String(a ?? "").length > 0 : e.value_type === "json" ? a !== JSON.stringify(e.value, null, 2) : a !== e.value;
    };
    async function pe(e) {
      const a = l(e);
      if (!D(e) && !S.value) {
        S.value = a, A.value = "";
        try {
          const r = ne(e, u.value[a]);
          if (!await ie(e, r, f(e), "Save")) return;
          const { data: t } = await J.put("/api/v1/settings", { namespace: e.namespace, key: e.key, value: r });
          if (!t?.success) {
            c.value[a] = t?.error || "save failed";
            return;
          }
          delete c.value[a], g.value = a, setTimeout(() => {
            g.value === a && (g.value = "");
          }, 2e3), await T();
        } catch (r) {
          c.value[a] = r instanceof Error ? r.message : String(r);
        } finally {
          S.value = "";
        }
      }
    }
    async function ve(e) {
      if (S.value) return;
      const a = l(e);
      S.value = a, A.value = "";
      try {
        if (!await ie(e, e.default, f(e), "Reset to default")) return;
        const { data: r } = await J.put("/api/v1/settings", { namespace: e.namespace, key: e.key, value: null });
        if (!r?.success) throw new Error(r?.error || "reset failed");
        await T();
      } catch (r) {
        A.value = r instanceof Error ? r.message : String(r);
      } finally {
        S.value = "";
      }
    }
    async function ye() {
      await T();
    }
    return se(() => [m.namespace, m.all], T), we(T), (e, a) => (n(), i("div", Qe, [
      A.value ? (n(), i("div", We, _(A.value), 1)) : b("", !0),
      h.value ? (n(), i("div", Xe, "Loading…")) : v.value.length ? (n(), i(O, { key: 3 }, [
        s.all ? Se((n(), i("input", {
          key: 0,
          "onUpdate:modelValue": a[0] || (a[0] = (r) => $.value = r),
          type: "search",
          class: "ks-input ks-all-search",
          "aria-label": "Search settings",
          placeholder: "Search settings"
        }, null, 512)), [
          [Ae, $.value]
        ]) : b("", !0),
        (n(!0), i(O, null, H(Q.value, (r) => (n(), M(Ye, {
          key: r.name,
          title: ue.value ? void 0 : r.name,
          count: r.items.length
        }, {
          default: L(() => [
            (n(), M(V(s.all ? "table" : "div"), {
              class: B({ "ks-all-table": s.all })
            }, {
              default: L(() => [
                s.all ? (n(), i("thead", et, [...a[1] || (a[1] = [
                  y("tr", null, [
                    y("th", { scope: "col" }, "Owner"),
                    y("th", { scope: "col" }, "Setting"),
                    y("th", { scope: "col" }, "Value")
                  ], -1)
                ])])) : b("", !0),
                (n(), M(V(s.all ? "tbody" : "div"), null, {
                  default: L(() => [
                    (n(!0), i(O, null, H(r.items, (t) => (n(), M(V(s.all ? "tr" : "div"), {
                      key: l(t),
                      class: B(["ks-row", { "ks-row-invalid": t.error || c.value[l(t)], "ks-row-wc": t.ui }])
                    }, {
                      default: L(() => [
                        s.all ? (n(), i("td", tt, _(R(t)), 1)) : b("", !0),
                        (n(), M(V(s.all ? "td" : "div"), { class: "ks-row-main" }, {
                          default: L(() => [
                            y("div", at, [
                              y("span", {
                                id: p(t, "title"),
                                class: "ks-title"
                              }, _(f(t)), 9, nt),
                              y("code", lt, _(t.key), 1),
                              t.is_secret && t.has_value ? (n(), i("span", rt, "set")) : !t.is_default && !t.is_secret ? (n(), i("span", it, "overridden")) : b("", !0)
                            ]),
                            t.error ? (n(), i("p", {
                              key: 0,
                              id: p(t, "error"),
                              class: "ks-field-err",
                              role: "alert"
                            }, _(t.error), 9, ot)) : b("", !0),
                            t.description ? (n(), i("p", {
                              key: 1,
                              id: p(t, "description"),
                              class: "ks-desc"
                            }, _(t.description), 9, st)) : b("", !0),
                            q(t.schema) ? (n(), i("p", {
                              key: 2,
                              id: p(t, "hint"),
                              class: "ks-hint"
                            }, _(q(t.schema)), 9, ut)) : b("", !0),
                            !t.is_default && t.updated_by ? (n(), i("p", ct, [
                              z("by " + _(t.updated_by), 1),
                              t.updated_at ? (n(), i("span", dt, " · " + _(j(Fe)(t.updated_at)), 1)) : b("", !0)
                            ])) : b("", !0)
                          ]),
                          _: 2
                        }, 1024)),
                        t.ui ? (n(), M(V(s.all ? "td" : "div"), {
                          key: 1,
                          class: "ks-wc-slot"
                        }, {
                          default: L(() => [
                            (n(), M(Z, {
                              key: l(t),
                              tag: t.ui,
                              config: ce(t),
                              label: f(t),
                              attrs: { role: "group", ...k(t) },
                              onChange: ye
                            }, null, 8, ["tag", "config", "label", "attrs"]))
                          ]),
                          _: 2
                        }, 1024)) : (n(), M(V(s.all ? "td" : "div"), {
                          key: 2,
                          class: "ks-control"
                        }, {
                          default: L(() => [
                            y("div", mt, [
                              t.editable === !1 ? (n(), i("span", ft, _(t.value), 1)) : (n(), i(O, { key: 1 }, [
                                t.control ? (n(), M(Z, {
                                  key: 0,
                                  tag: t.control.tag,
                                  label: f(t),
                                  attrs: { ...t.control.props, role: "group", description: t.description, ...k(t), value: ne(t, u.value[l(t)]) },
                                  onSelect: (o) => me(t, o)
                                }, null, 8, ["tag", "label", "attrs", "onSelect"])) : t.value_type === "bool" ? (n(), M(j(Me), {
                                  key: 1,
                                  pt: { input: k(t) },
                                  "model-value": !!u.value[l(t)],
                                  "onUpdate:modelValue": (o) => u.value[l(t)] = o
                                }, null, 8, ["pt", "model-value", "onUpdate:modelValue"])) : te(t) ? (n(), M(j(Ce), {
                                  key: 2,
                                  class: B(["ks-select", { "ks-select-invalid": c.value[l(t)] }]),
                                  pt: { label: k(t) },
                                  "model-value": u.value[l(t)],
                                  options: te(t),
                                  "onUpdate:modelValue": (o) => {
                                    u.value[l(t)] = o, D(t);
                                  }
                                }, null, 8, ["pt", "class", "model-value", "options", "onUpdate:modelValue"])) : t.value_type === "int" ? (n(), i("input", G({
                                  key: 3,
                                  ref_for: !0
                                }, k(t), {
                                  type: "number",
                                  class: ["ks-input", { "ks-input-invalid": c.value[l(t)] }],
                                  min: t.schema?.minimum,
                                  max: t.schema?.maximum,
                                  value: u.value[l(t)],
                                  onInput: (o) => {
                                    u.value[l(t)] = Number(o.target.value), D(t);
                                  }
                                }), null, 16, pt)) : t.value_type === "json" ? (n(), i("textarea", G({
                                  key: 4,
                                  ref_for: !0
                                }, k(t), {
                                  rows: "4",
                                  class: ["ks-input", { "ks-input-invalid": c.value[l(t)] }],
                                  value: u.value[l(t)],
                                  onInput: (o) => {
                                    u.value[l(t)] = o.target.value, D(t);
                                  }
                                }), null, 16, vt)) : t.value_type === "secret" ? (n(), i("input", G({
                                  key: 5,
                                  ref_for: !0
                                }, k(t), {
                                  type: "password",
                                  autocomplete: "off",
                                  class: ["ks-input", { "ks-input-invalid": c.value[l(t)] }],
                                  placeholder: t.has_value ? "•••••••• set — type to replace" : "Not set",
                                  value: u.value[l(t)],
                                  onInput: (o) => {
                                    u.value[l(t)] = o.target.value, D(t);
                                  }
                                }), null, 16, yt)) : (n(), i("input", G({
                                  key: 6,
                                  ref_for: !0
                                }, k(t), {
                                  type: "text",
                                  class: ["ks-input", { "ks-input-invalid": c.value[l(t)] }],
                                  minlength: t.schema?.minLength,
                                  maxlength: t.schema?.maxLength,
                                  value: u.value[l(t)],
                                  onInput: (o) => {
                                    u.value[l(t)] = o.target.value, D(t);
                                  }
                                }), null, 16, ht)),
                                g.value === l(t) ? (n(), i("span", gt, [...a[2] || (a[2] = [
                                  y("span", { class: "ks-saved-tick" }, "✓", -1),
                                  z(" Saved", -1)
                                ])])) : b("", !0),
                                P(j(re), {
                                  type: "button",
                                  label: S.value === l(t) ? "Saving…" : "Save",
                                  "aria-label": `Save ${f(t)}`,
                                  "aria-describedby": E(t),
                                  loading: S.value === l(t),
                                  disabled: S.value === l(t) || !!c.value[l(t)] || t.value_type !== "bool" && !fe(t),
                                  onClick: (o) => pe(t)
                                }, null, 8, ["label", "aria-label", "aria-describedby", "loading", "disabled", "onClick"]),
                                t.is_default ? b("", !0) : (n(), M(j(re), {
                                  key: 8,
                                  type: "button",
                                  severity: "secondary",
                                  text: "",
                                  rounded: "",
                                  disabled: S.value === l(t),
                                  title: "Reset to default",
                                  "aria-label": `Reset ${f(t)} to default`,
                                  "aria-describedby": E(t),
                                  onClick: (o) => ve(t)
                                }, {
                                  icon: L(() => [
                                    P(j(Y), {
                                      icon: "tabler:rotate",
                                      "aria-hidden": "true"
                                    })
                                  ]),
                                  _: 1
                                }, 8, ["disabled", "aria-label", "aria-describedby", "onClick"]))
                              ], 64))
                            ]),
                            c.value[l(t)] ? (n(), i("p", {
                              key: 0,
                              id: p(t, "validation"),
                              role: "alert",
                              class: "ks-field-err"
                            }, _(c.value[l(t)]), 9, kt)) : b("", !0)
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
      ], 64)) : (n(), i("div", Ze, "No settings declared."))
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
    const m = qe(), v = U(() => {
      const d = m.value?.route;
      return typeof d == "string" && d.length ? d : "";
    }), h = C([]), A = C([]), S = C(!0), g = C(""), u = C(""), c = C(!1), l = { value: "", label: "All settings", icon: "tabler:table" }, N = U(() => {
      const d = [];
      for (const f of h.value) {
        const $ = f.group || "", I = { value: f.key, label: f.title, icon: f.icon || "tabler:adjustments" }, R = d[d.length - 1];
        R && R.heading === $ ? R.items.push(I) : d.push({ heading: $, items: [I] });
      }
      return d;
    }), p = U(() => h.value.find((d) => d.key === u.value) || null);
    function E(d) {
      c.value = d === l.value, c.value || (u.value = d);
    }
    async function k() {
      S.value = !0, g.value = "", A.value = [];
      try {
        const { data: d } = await J.get("/api/v1/settings/blocks");
        if (!d?.success) throw new Error(typeof d?.error == "string" ? d.error : "Settings sections could not be loaded.");
        h.value = Array.isArray(d.blocks) ? d.blocks : [], Array.isArray(d.diagnostics) && (A.value = d.diagnostics.flatMap(($) => {
          if (typeof $?.message != "string" || !$.message.trim()) return [];
          const I = $.details?.block_title;
          return [{ message: $.message, title: typeof I == "string" && I.trim() ? I : "Settings block" }];
        }));
        const f = v.value && h.value.some(($) => $.key === v.value) ? v.value : h.value.some(($) => $.key === u.value) ? u.value : h.value[0]?.key || "";
        u.value = f, v.value === "all-settings" && !h.value.some(($) => $.key === v.value) && (c.value = !0);
      } catch (d) {
        g.value = d instanceof Error ? d.message : String(d);
      } finally {
        S.value = !1;
      }
    }
    return ke(k), (d, f) => (n(), i("div", bt, [
      g.value ? (n(), i("div", _t, _(g.value), 1)) : b("", !0),
      A.value.length ? (n(), i("div", $t, [
        P(j(Y), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        y("div", null, [
          (n(!0), i(O, null, H(A.value, ($, I) => (n(), i("p", { key: I }, [
            y("strong", null, _($.title), 1),
            z(" " + _($.message), 1)
          ]))), 128))
        ])
      ])) : b("", !0),
      S.value ? (n(), i("div", xt, "Loading…")) : h.value.length ? (n(), i("div", St, [
        P(Pe, {
          label: "Settings sections",
          value: c.value ? l.value : u.value,
          groups: N.value,
          "leading-item": l,
          "onUpdate:value": E
        }, null, 8, ["value", "groups"]),
        y("section", {
          class: B(["ks-pane kx-settings-pane", { "ks-pane-flush": !c.value && p.value && p.value.component_tag }])
        }, [
          c.value ? (n(), i(O, { key: 0 }, [
            f[0] || (f[0] = y("header", { class: "ks-pane-head" }, [
              y("h1", null, "All settings")
            ], -1)),
            P(oe, {
              key: "all-settings-table",
              namespace: "",
              all: "",
              blocks: h.value
            }, null, 8, ["blocks"])
          ], 64)) : p.value ? (n(), i(O, { key: 1 }, [
            p.value.component_tag ? (n(), M(Z, {
              key: p.value.key,
              tag: p.value.component_tag,
              config: p.value.config
            }, null, 8, ["tag", "config"])) : p.value.namespace ? (n(), i(O, { key: 1 }, [
              y("header", At, [
                y("span", Mt, [
                  P(j(Y), {
                    icon: p.value.icon || "tabler:adjustments",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])
                ]),
                y("div", Ct, [
                  y("h1", null, _(p.value.title), 1),
                  typeof p.value.config?.description == "string" ? (n(), i("p", Nt, _(p.value.config.description), 1)) : b("", !0)
                ])
              ]),
              (n(), M(oe, {
                key: p.value.key,
                namespace: p.value.namespace
              }, null, 8, ["namespace"]))
            ], 64)) : (n(), i("div", jt, "This block has no editor."))
          ], 64)) : b("", !0)
        ], 2)
      ])) : (n(), i("div", wt, "No settings declared."))
    ]));
  }
}), Dt = {
  rootComponent: It,
  plugins: [be]
};
export {
  Dt as mountConfig
};
//# sourceMappingURL=lazy-mount-CH7ATjYz.js.map
