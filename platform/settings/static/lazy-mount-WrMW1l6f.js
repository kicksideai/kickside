import { a as ye, u as he, P as ge } from "./wc-runtime-4lROyJyk.js";
import { defineComponent as K, useId as X, openBlock as n, createElementBlock as o, unref as j, normalizeClass as D, createElementVNode as h, createTextVNode as Q, toDisplayString as $, createCommentVNode as _, renderSlot as q, computed as P, createBlock as A, resolveDynamicComponent as U, normalizeProps as ke, guardReactiveProps as be, createSlots as _e, withCtx as N, Fragment as I, renderList as H, ref as C, watch as $e, onMounted as xe, withDirectives as we, vModelText as Se, mergeProps as G, createVNode as F } from "vue";
import { Icon as Z } from "@iconify/vue";
import { _ as W, s as Ae, a as Me, b as le, c as ie } from "./setting-change-Dp6CFrHB.js";
import { api as J } from "@wippy-fe/proxy";
const Ce = ["aria-labelledby"], je = { class: "kx-railhead" }, Ne = ["id"], Ie = { key: 0 }, Le = { class: "kx-railhead-acts" }, Oe = { class: "kx-rail-body" }, Ee = /* @__PURE__ */ K({
  __name: "ListRail",
  props: {
    title: {},
    count: {},
    settings: { type: Boolean }
  },
  setup(s) {
    const m = X();
    return (v, k) => (n(), o("aside", {
      class: D(["kx-rail", { "kx-settings-list-rail": s.settings }]),
      "aria-labelledby": j(m)
    }, [
      h("div", je, [
        h("span", {
          id: j(m),
          class: "kx-railhead-title"
        }, [
          Q($(s.title), 1),
          s.count !== void 0 ? (n(), o("b", Ie, $(s.count), 1)) : _("", !0)
        ], 8, Ne),
        h("div", Le, [
          q(v.$slots, "actions")
        ])
      ]),
      q(v.$slots, "toolbar"),
      h("div", Oe, [
        q(v.$slots, "default")
      ])
    ], 10, Ce));
  }
}), Re = ["aria-label"], Ue = {
  key: 0,
  class: "kx-settings-rail-group"
}, De = ["aria-current", "onClick"], Ve = { class: "kx-settings-rail-label" }, Pe = /* @__PURE__ */ K({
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
    const m = s, v = P(() => m.leadingItem ? [{ items: [m.leadingItem] }, ...m.groups] : m.groups);
    function k(g) {
      const y = [...g.currentTarget.querySelectorAll(".kx-settings-rail-item")], x = y.indexOf(g.target);
      if (x < 0) return;
      let u;
      switch (g.key) {
        case "ArrowDown":
        case "ArrowRight":
          u = (x + 1) % y.length;
          break;
        case "ArrowUp":
        case "ArrowLeft":
          u = (x + y.length - 1) % y.length;
          break;
        case "Home":
          u = 0;
          break;
        case "End":
          u = y.length - 1;
          break;
        default:
          return;
      }
      g.preventDefault(), y[u]?.focus();
    }
    return (g, y) => (n(), A(U(s.title ? Ee : "div"), ke(be(s.title ? { title: s.title, count: s.count, settings: !0 } : { class: "kx-settings-rail-standalone" })), _e({
      default: N(() => [
        h("nav", {
          class: D(["kx-settings-rail", { "kx-settings-rail-framed": s.title }]),
          "aria-label": s.label,
          onKeydown: k
        }, [
          (n(!0), o(I, null, H(v.value, (x, u) => (n(), o("div", {
            key: x.items[0]?.value ?? u,
            class: D(["kx-settings-rail-section", { "kx-settings-rail-leading": s.leadingItem && u === 0 }])
          }, [
            x.heading ? (n(), o("div", Ue, $(x.heading), 1)) : _("", !0),
            (n(!0), o(I, null, H(x.items, (c) => (n(), o("button", {
              key: c.value,
              type: "button",
              class: "kx-settings-rail-item",
              "aria-current": c.value === s.value ? "true" : void 0,
              onClick: (i) => g.$emit("update:value", c.value)
            }, [
              c.icon ? (n(), A(j(Z), {
                key: 0,
                class: "kx-settings-rail-icon",
                icon: c.icon,
                "aria-hidden": "true"
              }, null, 8, ["icon"])) : _("", !0),
              h("span", Ve, $(c.label), 1)
            ], 8, De))), 128))
          ], 2))), 128))
        ], 42, Re)
      ]),
      _: 2
    }, [
      s.title && g.$slots.actions ? {
        name: "actions",
        fn: N(() => [
          q(g.$slots, "actions")
        ]),
        key: "0"
      } : void 0
    ]), 1040));
  }
}), Be = () => ye();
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
      const k = Date.parse(v);
      return Number.isNaN(k) ? null : k;
    }
  }
  return Number.isFinite(m) ? m < 1e12 ? m * 1e3 : m : null;
}
function qe(s, m) {
  const v = Te(s);
  if (v === null) return "";
  const k = m?.now ?? Date.now(), g = m?.suffix ?? !0, y = m?.maxUnit ?? "day", x = m?.future ?? !1, u = 6e4, c = 60 * u, i = 24 * c, V = 30 * i, p = 365 * i, L = k - v;
  if (x && L < 0) {
    const f = -L;
    return f < u ? "in <1m" : f < c ? `in ${Math.floor(f / u)}m` : f < i ? `in ${Math.floor(f / c)}h` : `in ${Math.floor(f / i)}d`;
  }
  const b = Math.max(0, L);
  if (b < u) return "just now";
  const d = g ? " ago" : "";
  return b < c ? `${Math.floor(b / u)}m${d}` : b < i ? `${Math.floor(b / c)}h${d}` : y === "year" ? b < V ? `${Math.floor(b / i)}d${d}` : b < p ? `${Math.floor(b / V)}mo${d}` : `${Math.floor(b / p)}y${d}` : `${Math.floor(b / i)}d${d}`;
}
const Fe = ["aria-labelledby"], He = {
  key: 0,
  class: "kx-settings-group-head"
}, Ke = ["id"], Ge = {
  key: 0,
  class: "kx-settings-group-count"
}, Je = { class: "kx-settings-group-list" }, ze = /* @__PURE__ */ K({
  __name: "SettingsGroup",
  props: {
    title: {},
    count: {}
  },
  setup(s) {
    const m = X();
    return (v, k) => (n(), o("section", {
      class: "kx-settings-group",
      "aria-labelledby": s.title ? j(m) : void 0
    }, [
      s.title ? (n(), o("div", He, [
        h("h2", {
          id: j(m),
          class: "kx-settings-group-title"
        }, $(s.title), 9, Ke),
        s.count !== void 0 ? (n(), o("span", Ge, $(s.count), 1)) : _("", !0)
      ])) : _("", !0),
      h("div", Je, [
        q(v.$slots, "default")
      ])
    ], 8, Fe));
  }
}), Ye = { class: "ks-form" }, Qe = {
  key: 0,
  class: "ks-err"
}, We = {
  key: 1,
  class: "ks-loading"
}, Xe = {
  key: 2,
  class: "ks-empty"
}, Ze = { key: 0 }, et = {
  key: 0,
  class: "ks-owner"
}, tt = { class: "ks-row-head" }, at = ["id"], nt = { class: "ks-key" }, lt = {
  key: 0,
  class: "ks-tag kx-tag-caps ks-tag-on"
}, it = {
  key: 1,
  class: "ks-tag kx-tag-caps ks-tag-on"
}, ot = ["id"], rt = ["id"], st = ["id"], ut = {
  key: 3,
  class: "ks-prov"
}, ct = { key: 0 }, dt = { class: "ks-field" }, mt = {
  key: 0,
  class: "ks-static"
}, ft = ["min", "max", "value", "onInput"], pt = ["value", "onInput"], vt = ["placeholder", "value", "onInput"], yt = ["minlength", "maxlength", "value", "onInput"], ht = {
  key: 7,
  class: "ks-saved"
}, gt = ["id"], Y = "General", oe = /* @__PURE__ */ K({
  __name: "SettingsForm",
  props: {
    namespace: {},
    all: { type: Boolean, default: !1 },
    blocks: { default: () => [] }
  },
  setup(s) {
    const m = s, v = C([]), k = C(!0), g = C(""), y = C(""), x = C(""), u = C({}), c = C({}), i = (e) => `${e.namespace} ${e.key}`, V = X(), p = (e, a) => `${V}-${encodeURIComponent(e.namespace)}-${encodeURIComponent(e.key)}-${a}`, L = (e) => [
      e.description && p(e, "description"),
      B(e.schema) && p(e, "hint"),
      e.error && p(e, "error"),
      c.value[i(e)] && p(e, "validation")
    ].filter(Boolean).join(" ") || void 0, b = (e) => ({
      "aria-labelledby": p(e, "title"),
      "aria-describedby": L(e),
      "aria-invalid": !!(e.error || c.value[i(e)]) || void 0
    });
    function d(e) {
      const a = e.split(/[._\-\s]+/).filter(Boolean);
      return a.length ? a.map((l, t) => t === 0 ? l.charAt(0).toUpperCase() + l.slice(1) : l).join(" ") : e;
    }
    const f = (e) => e.title && e.title.length ? e.title : d(e.key), M = C(""), O = (e) => e.owner ? e.owner : m.blocks.find((l) => l.namespace === e.namespace || l.namespaces?.includes(e.namespace))?.title || e.namespace, E = P(() => {
      if (m.all) {
        const t = M.value.trim().toLowerCase(), r = v.value.filter((w) => !t || [
          f(w),
          w.key,
          w.namespace,
          O(w),
          w.description || ""
        ].some((S) => S.toLowerCase().includes(t)));
        return r.sort((w, S) => O(w).localeCompare(O(S)) || (w.order ?? 100) - (S.order ?? 100) || f(w).localeCompare(f(S))), [{ name: Y, items: r }];
      }
      const e = /* @__PURE__ */ new Map();
      for (const t of v.value) {
        const r = t.category && t.category.length ? t.category : Y;
        e.has(r) || e.set(r, []), e.get(r).push(t);
      }
      const a = (t) => typeof t.order == "number" ? t.order : 100, l = [];
      for (const [t, r] of e)
        r.sort((w, S) => a(w) - a(S) || f(w).localeCompare(f(S))), l.push({ name: t, items: r });
      return l.sort((t, r) => {
        const w = Math.min(...t.items.map(a)), S = Math.min(...r.items.map(a));
        return w - S || t.name.localeCompare(r.name);
      }), l;
    }), re = P(() => E.value.length === 1 && E.value[0].name === Y), ee = (e) => Array.isArray(e.schema?.enum) ? e.schema.enum : null;
    function se(e) {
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
    function z(e, a, l = "") {
      if (!e) return "";
      const t = (r) => l ? `${l}: ${r}` : r;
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
        for (let r = 0; r < a.length; r++) {
          const w = z(e.items, a[r], `${l}[${r}]`);
          if (w) return w;
        }
      if (a !== null && typeof a == "object" && !Array.isArray(a)) {
        const r = a, w = (S) => l ? `${l}.${S}` : S;
        for (const S of e.required ?? [])
          if (!Object.hasOwn(r, S)) return `${w(S)}: Required`;
        for (const [S, ve] of Object.entries(e.properties ?? {})) {
          if (!Object.hasOwn(r, S)) continue;
          const ne = z(ve, r[S], w(S));
          if (ne) return ne;
        }
      }
      return "";
    }
    function B(e) {
      if (!e) return "";
      const a = [];
      if (e.type && a.push(e.type), typeof e.minimum == "number" || typeof e.maximum == "number") {
        const l = typeof e.minimum == "number" ? e.minimum : "−∞", t = typeof e.maximum == "number" ? e.maximum : "∞";
        a.push(`range ${l}–${t}`);
      }
      (typeof e.minLength == "number" || typeof e.maxLength == "number") && a.push(`length ${e.minLength ?? 0}–${e.maxLength ?? "∞"}`), e.pattern && a.push(`pattern ${e.pattern}`), Array.isArray(e.enum) && a.push(`one of ${e.enum.join(", ")}`), e.required?.length && a.push(`required: ${e.required.join(", ")}`), e.items && a.push(`items: ${B(e.items)}`);
      for (const [l, t] of Object.entries(e.properties ?? {}))
        a.push(`${l}: ${B(t)}`);
      return a.join(" · ");
    }
    function R(e) {
      const a = i(e);
      if (e.value_type === "secret" && !String(u.value[a] ?? "").length)
        return delete c.value[a], "";
      let l = u.value[a], t;
      try {
        e.value_type === "json" ? l = JSON.parse(String(l)) : ((e.value_type === "int" || e.schema?.type === "integer" || e.schema?.type === "number") && (l = Number(l)), e.schema?.type === "string" && (l = String(l))), t = z(e.schema, l);
      } catch (r) {
        t = r instanceof Error ? r.message : String(r);
      }
      return t ? c.value[a] = t : delete c.value[a], t;
    }
    function te(e, a) {
      u.value[i(e)] = e.value_type === "json" ? JSON.stringify(a, null, 2) : a;
    }
    function ue(e) {
      te(e, e.value_type === "secret" ? "" : e.value);
    }
    function ce(e, a) {
      te(e, a), R(e);
    }
    async function T() {
      k.value = !0, g.value = "";
      try {
        const e = m.all ? "/api/v1/settings" : `/api/v1/settings?namespace=${encodeURIComponent(m.namespace)}`, { data: a } = await J.get(e);
        if (!a?.success) throw new Error(a?.error || "failed to load settings");
        v.value = Array.isArray(a.settings) ? a.settings : [];
        for (const l of v.value) ue(l);
      } catch (e) {
        g.value = e instanceof Error ? e.message : String(e);
      } finally {
        k.value = !1;
      }
    }
    function ae(e, a) {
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
    const de = (e) => {
      const a = u.value[i(e)];
      return e.value_type === "secret" ? String(a ?? "").length > 0 : e.value_type === "json" ? a !== JSON.stringify(e.value, null, 2) : a !== e.value;
    };
    async function me(e) {
      const a = i(e);
      if (!R(e) && !y.value) {
        y.value = a, g.value = "";
        try {
          const l = ae(e, u.value[a]);
          if (!await ie(e, l, f(e), "Save")) return;
          const { data: t } = await J.put("/api/v1/settings", { namespace: e.namespace, key: e.key, value: l });
          if (!t?.success) {
            c.value[a] = t?.error || "save failed";
            return;
          }
          delete c.value[a], x.value = a, setTimeout(() => {
            x.value === a && (x.value = "");
          }, 2e3), await T();
        } catch (l) {
          c.value[a] = l instanceof Error ? l.message : String(l);
        } finally {
          y.value = "";
        }
      }
    }
    async function fe(e) {
      if (y.value) return;
      const a = i(e);
      y.value = a, g.value = "";
      try {
        if (!await ie(e, e.default, f(e), "Reset to default")) return;
        const { data: l } = await J.put("/api/v1/settings", { namespace: e.namespace, key: e.key, value: null });
        if (!l?.success) throw new Error(l?.error || "reset failed");
        await T();
      } catch (l) {
        g.value = l instanceof Error ? l.message : String(l);
      } finally {
        y.value = "";
      }
    }
    async function pe() {
      await T();
    }
    return $e(() => [m.namespace, m.all], T), xe(T), (e, a) => (n(), o("div", Ye, [
      g.value ? (n(), o("div", Qe, $(g.value), 1)) : _("", !0),
      k.value ? (n(), o("div", We, "Loading…")) : v.value.length ? (n(), o(I, { key: 3 }, [
        s.all ? we((n(), o("input", {
          key: 0,
          "onUpdate:modelValue": a[0] || (a[0] = (l) => M.value = l),
          type: "search",
          class: "ks-input ks-all-search",
          "aria-label": "Search settings",
          placeholder: "Search settings"
        }, null, 512)), [
          [Se, M.value]
        ]) : _("", !0),
        (n(!0), o(I, null, H(E.value, (l) => (n(), A(ze, {
          key: l.name,
          title: re.value ? void 0 : l.name,
          count: l.items.length
        }, {
          default: N(() => [
            (n(), A(U(s.all ? "table" : "div"), {
              class: D({ "ks-all-table": s.all })
            }, {
              default: N(() => [
                s.all ? (n(), o("thead", Ze, [...a[1] || (a[1] = [
                  h("tr", null, [
                    h("th", { scope: "col" }, "Owner"),
                    h("th", { scope: "col" }, "Setting"),
                    h("th", { scope: "col" }, "Value")
                  ], -1)
                ])])) : _("", !0),
                (n(), A(U(s.all ? "tbody" : "div"), null, {
                  default: N(() => [
                    (n(!0), o(I, null, H(l.items, (t) => (n(), A(U(s.all ? "tr" : "div"), {
                      key: i(t),
                      class: D(["ks-row", { "ks-row-invalid": t.error || c.value[i(t)], "ks-row-wc": t.ui }])
                    }, {
                      default: N(() => [
                        s.all ? (n(), o("td", et, $(O(t)), 1)) : _("", !0),
                        (n(), A(U(s.all ? "td" : "div"), { class: "ks-row-main" }, {
                          default: N(() => [
                            h("div", tt, [
                              h("span", {
                                id: p(t, "title"),
                                class: "ks-title"
                              }, $(f(t)), 9, at),
                              h("code", nt, $(t.key), 1),
                              t.is_secret && t.has_value ? (n(), o("span", lt, "set")) : !t.is_default && !t.is_secret ? (n(), o("span", it, "overridden")) : _("", !0)
                            ]),
                            t.error ? (n(), o("p", {
                              key: 0,
                              id: p(t, "error"),
                              class: "ks-field-err",
                              role: "alert"
                            }, $(t.error), 9, ot)) : _("", !0),
                            t.description ? (n(), o("p", {
                              key: 1,
                              id: p(t, "description"),
                              class: "ks-desc"
                            }, $(t.description), 9, rt)) : _("", !0),
                            B(t.schema) ? (n(), o("p", {
                              key: 2,
                              id: p(t, "hint"),
                              class: "ks-hint"
                            }, $(B(t.schema)), 9, st)) : _("", !0),
                            !t.is_default && t.updated_by ? (n(), o("p", ut, [
                              Q("by " + $(t.updated_by), 1),
                              t.updated_at ? (n(), o("span", ct, " · " + $(j(qe)(t.updated_at)), 1)) : _("", !0)
                            ])) : _("", !0)
                          ]),
                          _: 2
                        }, 1024)),
                        t.ui ? (n(), A(U(s.all ? "td" : "div"), {
                          key: 1,
                          class: "ks-wc-slot"
                        }, {
                          default: N(() => [
                            (n(), A(W, {
                              key: i(t),
                              tag: t.ui,
                              config: se(t),
                              label: f(t),
                              attrs: { role: "group", ...b(t) },
                              onChange: pe
                            }, null, 8, ["tag", "config", "label", "attrs"]))
                          ]),
                          _: 2
                        }, 1024)) : (n(), A(U(s.all ? "td" : "div"), {
                          key: 2,
                          class: "ks-control"
                        }, {
                          default: N(() => [
                            h("div", dt, [
                              t.editable === !1 ? (n(), o("span", mt, $(t.value), 1)) : (n(), o(I, { key: 1 }, [
                                t.control ? (n(), A(W, {
                                  key: 0,
                                  tag: t.control.tag,
                                  label: f(t),
                                  attrs: { ...t.control.props, role: "group", description: t.description, ...b(t), value: ae(t, u.value[i(t)]) },
                                  onSelect: (r) => ce(t, r)
                                }, null, 8, ["tag", "label", "attrs", "onSelect"])) : t.value_type === "bool" ? (n(), A(j(Ae), {
                                  key: 1,
                                  pt: { input: b(t) },
                                  "model-value": !!u.value[i(t)],
                                  "onUpdate:modelValue": (r) => u.value[i(t)] = r
                                }, null, 8, ["pt", "model-value", "onUpdate:modelValue"])) : ee(t) ? (n(), A(j(Me), {
                                  key: 2,
                                  class: D(["ks-select", { "ks-select-invalid": c.value[i(t)] }]),
                                  pt: { label: b(t) },
                                  "model-value": u.value[i(t)],
                                  options: ee(t),
                                  "onUpdate:modelValue": (r) => {
                                    u.value[i(t)] = r, R(t);
                                  }
                                }, null, 8, ["pt", "class", "model-value", "options", "onUpdate:modelValue"])) : t.value_type === "int" ? (n(), o("input", G({
                                  key: 3,
                                  ref_for: !0
                                }, b(t), {
                                  type: "number",
                                  class: ["ks-input", { "ks-input-invalid": c.value[i(t)] }],
                                  min: t.schema?.minimum,
                                  max: t.schema?.maximum,
                                  value: u.value[i(t)],
                                  onInput: (r) => {
                                    u.value[i(t)] = Number(r.target.value), R(t);
                                  }
                                }), null, 16, ft)) : t.value_type === "json" ? (n(), o("textarea", G({
                                  key: 4,
                                  ref_for: !0
                                }, b(t), {
                                  rows: "4",
                                  class: ["ks-input", { "ks-input-invalid": c.value[i(t)] }],
                                  value: u.value[i(t)],
                                  onInput: (r) => {
                                    u.value[i(t)] = r.target.value, R(t);
                                  }
                                }), null, 16, pt)) : t.value_type === "secret" ? (n(), o("input", G({
                                  key: 5,
                                  ref_for: !0
                                }, b(t), {
                                  type: "password",
                                  autocomplete: "off",
                                  class: ["ks-input", { "ks-input-invalid": c.value[i(t)] }],
                                  placeholder: t.has_value ? "•••••••• set — type to replace" : "Not set",
                                  value: u.value[i(t)],
                                  onInput: (r) => {
                                    u.value[i(t)] = r.target.value, R(t);
                                  }
                                }), null, 16, vt)) : (n(), o("input", G({
                                  key: 6,
                                  ref_for: !0
                                }, b(t), {
                                  type: "text",
                                  class: ["ks-input", { "ks-input-invalid": c.value[i(t)] }],
                                  minlength: t.schema?.minLength,
                                  maxlength: t.schema?.maxLength,
                                  value: u.value[i(t)],
                                  onInput: (r) => {
                                    u.value[i(t)] = r.target.value, R(t);
                                  }
                                }), null, 16, yt)),
                                x.value === i(t) ? (n(), o("span", ht, [...a[2] || (a[2] = [
                                  h("span", { class: "ks-saved-tick" }, "✓", -1),
                                  Q(" Saved", -1)
                                ])])) : _("", !0),
                                F(j(le), {
                                  type: "button",
                                  label: y.value === i(t) ? "Saving…" : "Save",
                                  "aria-label": `Save ${f(t)}`,
                                  "aria-describedby": L(t),
                                  loading: y.value === i(t),
                                  disabled: y.value === i(t) || !!c.value[i(t)] || t.value_type !== "bool" && !de(t),
                                  onClick: (r) => me(t)
                                }, null, 8, ["label", "aria-label", "aria-describedby", "loading", "disabled", "onClick"]),
                                t.is_default ? _("", !0) : (n(), A(j(le), {
                                  key: 8,
                                  type: "button",
                                  severity: "secondary",
                                  text: "",
                                  rounded: "",
                                  disabled: y.value === i(t),
                                  title: "Reset to default",
                                  "aria-label": `Reset ${f(t)} to default`,
                                  "aria-describedby": L(t),
                                  onClick: (r) => fe(t)
                                }, {
                                  icon: N(() => [
                                    F(j(Z), {
                                      icon: "tabler:rotate",
                                      "aria-hidden": "true"
                                    })
                                  ]),
                                  _: 1
                                }, 8, ["disabled", "aria-label", "aria-describedby", "onClick"]))
                              ], 64))
                            ]),
                            c.value[i(t)] ? (n(), o("p", {
                              key: 0,
                              id: p(t, "validation"),
                              role: "alert",
                              class: "ks-field-err"
                            }, $(c.value[i(t)]), 9, gt)) : _("", !0)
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
      ], 64)) : (n(), o("div", Xe, "No settings declared."))
    ]));
  }
}), kt = { class: "ks" }, bt = {
  key: 0,
  class: "ks-err"
}, _t = {
  key: 1,
  class: "ks-err",
  role: "status"
}, $t = {
  key: 2,
  class: "ks-loading"
}, xt = {
  key: 3,
  class: "ks-empty"
}, wt = {
  key: 4,
  class: "ks-shell"
}, St = { class: "ks-pane-head" }, At = { class: "ks-pane-ico" }, Mt = { class: "ks-pane-head-text" }, Ct = { key: 0 }, jt = {
  key: 2,
  class: "ks-empty"
}, Nt = /* @__PURE__ */ K({
  __name: "settings",
  setup(s) {
    const m = Be(), v = P(() => {
      const d = m.value?.route;
      return typeof d == "string" && d.length ? d : "";
    }), k = C([]), g = C([]), y = C(!0), x = C(""), u = C(""), c = C(!1), i = { value: "", label: "All settings", icon: "tabler:table" }, V = P(() => {
      const d = [];
      for (const f of k.value) {
        const M = f.group || "", O = { value: f.key, label: f.title, icon: f.icon || "tabler:adjustments" }, E = d[d.length - 1];
        E && E.heading === M ? E.items.push(O) : d.push({ heading: M, items: [O] });
      }
      return d;
    }), p = P(() => k.value.find((d) => d.key === u.value) || null);
    function L(d) {
      c.value = d === i.value, c.value || (u.value = d);
    }
    async function b() {
      y.value = !0, x.value = "", g.value = [];
      try {
        const { data: d } = await J.get("/api/v1/settings/blocks");
        if (!d?.success) throw new Error(d?.error || "failed to load settings blocks");
        k.value = Array.isArray(d.blocks) ? d.blocks : [], g.value = Array.isArray(d.diagnostics) ? d.diagnostics : [];
        const f = v.value && k.value.some((M) => M.key === v.value) ? v.value : k.value.some((M) => M.key === u.value) ? u.value : k.value[0]?.key || "";
        u.value = f, v.value === "all-settings" && !k.value.some((M) => M.key === v.value) && (c.value = !0);
      } catch (d) {
        x.value = d instanceof Error ? d.message : String(d);
      } finally {
        y.value = !1;
      }
    }
    return he(b), (d, f) => (n(), o("div", kt, [
      x.value ? (n(), o("div", bt, $(x.value), 1)) : _("", !0),
      g.value.length ? (n(), o("div", _t, [
        (n(!0), o(I, null, H(g.value, (M, O) => (n(), o("p", { key: O }, $(M.details.block_id) + " — " + $(M.message), 1))), 128))
      ])) : _("", !0),
      y.value ? (n(), o("div", $t, "Loading…")) : k.value.length ? (n(), o("div", wt, [
        F(Pe, {
          label: "Settings sections",
          value: c.value ? i.value : u.value,
          groups: V.value,
          "leading-item": i,
          "onUpdate:value": L
        }, null, 8, ["value", "groups"]),
        h("section", {
          class: D(["ks-pane", { "ks-pane-flush": !c.value && p.value && p.value.component_tag }])
        }, [
          c.value ? (n(), o(I, { key: 0 }, [
            f[0] || (f[0] = h("header", { class: "ks-pane-head" }, [
              h("h1", null, "All settings")
            ], -1)),
            F(oe, {
              key: "all-settings-table",
              namespace: "",
              all: "",
              blocks: k.value
            }, null, 8, ["blocks"])
          ], 64)) : p.value ? (n(), o(I, { key: 1 }, [
            p.value.component_tag ? (n(), A(W, {
              key: p.value.key,
              tag: p.value.component_tag,
              config: p.value.config
            }, null, 8, ["tag", "config"])) : p.value.namespace ? (n(), o(I, { key: 1 }, [
              h("header", St, [
                h("span", At, [
                  F(j(Z), {
                    icon: p.value.icon || "tabler:adjustments",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])
                ]),
                h("div", Mt, [
                  h("h1", null, $(p.value.title), 1),
                  typeof p.value.config?.description == "string" ? (n(), o("p", Ct, $(p.value.config.description), 1)) : _("", !0)
                ])
              ]),
              (n(), A(oe, {
                key: p.value.key,
                namespace: p.value.namespace
              }, null, 8, ["namespace"]))
            ], 64)) : (n(), o("div", jt, "This block has no editor."))
          ], 64)) : _("", !0)
        ], 2)
      ])) : (n(), o("div", xt, "No settings declared."))
    ]));
  }
}), Ut = {
  rootComponent: Nt,
  plugins: [ge]
};
export {
  Ut as mountConfig
};
//# sourceMappingURL=lazy-mount-WrMW1l6f.js.map
