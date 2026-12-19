import { c as N, b as D, B as z, R as H, f as Z, p as ot, d as st, Q as C, z as L, s as G, o as P, T as lt, C as ut, K as T, j as dt, V as q } from "./wc-runtime-D9o8nEJ7.js";
import { mergeProps as h, resolveDirective as X, withDirectives as F, openBlock as v, createBlock as w, resolveDynamicComponent as O, withCtx as B, renderSlot as A, normalizeClass as ct, createElementBlock as y, createElementVNode as $, createCommentVNode as V, defineComponent as ft, unref as E, createVNode as bt, Fragment as pt, renderList as ht, createTextVNode as vt, toDisplayString as M } from "vue";
var re = {
  name: "BaseEditableHolder",
  extends: N,
  emits: ["update:modelValue", "value-change"],
  props: {
    modelValue: {
      type: null,
      default: void 0
    },
    defaultValue: {
      type: null,
      default: void 0
    },
    name: {
      type: String,
      default: void 0
    },
    invalid: {
      type: Boolean,
      default: void 0
    },
    disabled: {
      type: Boolean,
      default: !1
    },
    formControl: {
      type: Object,
      default: void 0
    }
  },
  inject: {
    $parentInstance: {
      default: void 0
    },
    $pcForm: {
      default: void 0
    },
    $pcFormField: {
      default: void 0
    }
  },
  data: function() {
    return {
      d_value: this.defaultValue !== void 0 ? this.defaultValue : this.modelValue
    };
  },
  watch: {
    modelValue: {
      deep: !0,
      handler: function(e) {
        this.d_value = e;
      }
    },
    defaultValue: function(e) {
      this.d_value = e;
    },
    $formName: {
      immediate: !0,
      handler: function(e) {
        var n, r;
        this.formField = ((n = this.$pcForm) === null || n === void 0 || (r = n.register) === null || r === void 0 ? void 0 : r.call(n, e, this.$formControl)) || {};
      }
    },
    $formControl: {
      immediate: !0,
      handler: function(e) {
        var n, r;
        this.formField = ((n = this.$pcForm) === null || n === void 0 || (r = n.register) === null || r === void 0 ? void 0 : r.call(n, this.$formName, e)) || {};
      }
    },
    $formDefaultValue: {
      immediate: !0,
      handler: function(e) {
        this.d_value !== e && (this.d_value = e);
      }
    },
    $formValue: {
      immediate: !1,
      handler: function(e) {
        var n;
        (n = this.$pcForm) !== null && n !== void 0 && n.getFieldState(this.$formName) && e !== this.d_value && (this.d_value = e);
      }
    }
  },
  formField: {},
  methods: {
    writeValue: function(e, n) {
      var r, i;
      this.controlled && (this.d_value = e, this.$emit("update:modelValue", e)), this.$emit("value-change", e), (r = (i = this.formField).onChange) === null || r === void 0 || r.call(i, {
        originalEvent: n,
        value: e
      });
    },
    // @todo move to @primeuix/utils
    findNonEmpty: function() {
      for (var e = arguments.length, n = new Array(e), r = 0; r < e; r++)
        n[r] = arguments[r];
      return n.find(D);
    }
  },
  computed: {
    $filled: function() {
      return D(this.d_value);
    },
    $invalid: function() {
      var e, n;
      return !this.$formNovalidate && this.findNonEmpty(this.invalid, (e = this.$pcFormField) === null || e === void 0 || (e = e.$field) === null || e === void 0 ? void 0 : e.invalid, (n = this.$pcForm) === null || n === void 0 || (n = n.getFieldState(this.$formName)) === null || n === void 0 ? void 0 : n.invalid);
    },
    $formName: function() {
      var e;
      return this.$formNovalidate ? void 0 : this.name || ((e = this.$formControl) === null || e === void 0 ? void 0 : e.name);
    },
    $formControl: function() {
      var e;
      return this.formControl || ((e = this.$pcFormField) === null || e === void 0 ? void 0 : e.formControl);
    },
    $formNovalidate: function() {
      var e;
      return (e = this.$formControl) === null || e === void 0 ? void 0 : e.novalidate;
    },
    $formDefaultValue: function() {
      var e, n;
      return this.findNonEmpty(this.d_value, (e = this.$pcFormField) === null || e === void 0 ? void 0 : e.initialValue, (n = this.$pcForm) === null || n === void 0 || (n = n.initialValues) === null || n === void 0 ? void 0 : n[this.$formName]);
    },
    $formValue: function() {
      var e, n;
      return this.findNonEmpty((e = this.$pcFormField) === null || e === void 0 || (e = e.$field) === null || e === void 0 ? void 0 : e.value, (n = this.$pcForm) === null || n === void 0 || (n = n.getFieldState(this.$formName)) === null || n === void 0 ? void 0 : n.value);
    },
    controlled: function() {
      return this.$inProps.hasOwnProperty("modelValue") || !this.$inProps.hasOwnProperty("modelValue") && !this.$inProps.hasOwnProperty("defaultValue");
    },
    // @deprecated use $filled instead
    filled: function() {
      return this.$filled;
    }
  }
};
function k(t) {
  return String(t || "").trim().toLowerCase();
}
function x(t) {
  if (!t) return [];
  const e = /* @__PURE__ */ new Set(), n = (a) => {
    const o = k(a);
    o && e.add(o);
  };
  if (n(t.full_name), n(t.component), n(t.module), t.org && t.name && n(`${t.org}/${t.name}`), typeof t.organization == "string" && t.name && n(`${t.organization}/${t.name}`), t.organization && typeof t.organization == "object" && t.name) {
    const a = t.organization;
    a.slug && n(`${a.slug}/${t.name}`), a.name && n(`${a.name}/${t.name}`);
  }
  t.namespace && t.name && n(`${t.namespace}/${t.name}`);
  const r = k(t.name);
  r.includes("/") && n(r);
  const i = k(t.id);
  return i.includes("/") && n(i), Array.from(e);
}
function ae(t, e) {
  const n = k(e);
  return n ? x(t).includes(n) : !1;
}
function ie(t) {
  return t ? t >= 1e6 ? (t / 1e6).toFixed(1) + "M" : t >= 1e3 ? (t / 1e3).toFixed(1) + "k" : String(t) : "0";
}
function oe(t) {
  return t ? t >= 1048576 ? (t / 1048576).toFixed(1) + " MB" : t >= 1024 ? (t / 1024).toFixed(1) + " KB" : t + " B" : "";
}
function se(t) {
  return t?.replace(/[^\s()]+/g, (e) => e.startsWith("LicenseRef-") ? e.slice(11).replace(/-/g, " ") : e) ?? "";
}
const mt = {
  library: "tabler:book-2",
  service: "tabler:server",
  application: "tabler:apps",
  app: "tabler:apps",
  page: "tabler:browser",
  agent: "tabler:robot"
}, j = [261, 200, 24, 142, 330, 174, 12, 220, 280, 50];
function le(t) {
  const e = String(t.full_name || t.name || t.id || "");
  let n = 0;
  for (let r = 0; r < e.length; r++) n = n * 31 + e.charCodeAt(r) | 0;
  return `hsl(${j[Math.abs(n) % j.length]} 70% 56%)`;
}
function ue(t) {
  return mt[String(t.type || "").toLowerCase()] || "tabler:package";
}
function gt(t) {
  const e = String(t?.type || "").toLowerCase();
  return e === "app" || e === "application";
}
function de(t) {
  return !(!t || t.deprecated === !0);
}
function m(t) {
  return typeof t == "string" ? t.trim().toLowerCase() : "";
}
function ce(t) {
  if (!t) return !1;
  if (t.is_private === !0 || t.private === !0 || (m(t.visibility) || m(t.module_visibility) || m(t.access)) === "private") return !0;
  const n = t.meta && typeof t.meta == "object" ? t.meta : void 0;
  if (!n) return !1;
  if ((m(n.visibility) || m(n.module_visibility) || m(n.access)) === "private") return !0;
  const i = n.hub && typeof n.hub == "object" ? n.hub : void 0;
  return (i ? m(i.visibility) || m(i.module_visibility) || m(i.access) : "") === "private";
}
function Y(t) {
  return t.full_name ? t.full_name : t.component ? t.component : t.org && t.name ? `${t.org}/${t.name}` : t.namespace && t.name ? `${t.namespace}/${t.name}` : "";
}
function fe(t) {
  return t.display_name || Y(t) || t.id || "—";
}
function be(t) {
  return String(t.full_name || t.id || Y(t));
}
function pe(t, e) {
  const n = e.trim().toLowerCase();
  return n ? t.filter((r) => {
    const i = (r.display_name || r.name || "").toLowerCase(), a = (r.full_name || "").toLowerCase(), o = (r.description || "").toLowerCase();
    return i.includes(n) || a.includes(n) || o.includes(n);
  }) : t;
}
function he(t, e) {
  const n = [...t];
  return e === "name" ? n.sort((r, i) => String(r.display_name || r.name).localeCompare(String(i.display_name || i.name))) : e === "recent" ? n.sort((r, i) => String(i.update_time || "").localeCompare(String(r.update_time || ""))) : n.sort((r, i) => (i.total_downloads || 0) - (r.total_downloads || 0));
}
function U(t, e) {
  return gt(e(t.component)) ? 0 : String(t.component || "").startsWith("kickside/") ? 1 : 2;
}
function ve(t, e) {
  return t.slice().sort((n, r) => {
    const i = U(n, e) - U(r, e);
    return i !== 0 ? i : String(n.component || "").localeCompare(String(r.component || ""));
  });
}
function yt(t) {
  return typeof t.is_root == "boolean" ? t.is_root : (t.used_by_count || 0) === 0 && (!t.used_by || t.used_by.length === 0);
}
function me(t) {
  return yt(t) ? "root" : "transitive";
}
function ge(t) {
  const e = (t.used_by || []).filter(Boolean), n = t.used_by_count ?? e.length;
  return n <= 0 ? "" : e.length > 0 ? `used by ${e.join(", ")}` : `used by ${n} root${n === 1 ? "" : "s"}`;
}
function ye(t) {
  const e = t.meta?.hub?.resolved_modules?.find((i) => i.name === t.component)?.version;
  if (e) return String(e);
  const n = (t.entries || []).find((i) => i.module === t.component && i.module_version)?.module_version;
  if (n) return String(n);
  const r = String(t.version || "").trim();
  return r === "*" || r === ">=v0.0.0" || r === ">=0.0.0" ? "" : r.replace(/^[>=<~^]+v?/, "");
}
function $e(t) {
  return (t.parameter_name || t.full_id || t.id || t.name || "").trim();
}
function $t(t) {
  return String(t.path || t.module || "").trim();
}
function we(t) {
  const e = t.map((a) => ({ ...a, children: [] })), n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
  for (const a of e) {
    const o = $t(a);
    o && n.set(o, a);
    const s = r.get(a.module) || [];
    s.push(a), r.set(a.module, s);
  }
  const i = [];
  for (const a of e) {
    let o;
    const s = String(a.parent || "").trim();
    if (s && (o = n.get(s) || r.get(s)?.[0]), !o && a.path && a.path.includes("/")) {
      const d = a.path.lastIndexOf("/");
      o = n.get(a.path.slice(0, d));
    }
    o && o !== a ? o.children.push(a) : i.push(a);
  }
  return i;
}
function _e(t, e) {
  const n = [], r = String(e?.currentVersion || "");
  return r && t.version && (!e?.targetModule || t.module === e.targetModule || t.direct) && r !== String(t.version) && n.push({ label: `upgrade from ${r}`, tone: "upgrade" }), t.installed ? n.push({ label: "installed", tone: "installed" }) : t.shared ? n.push({ label: "shared", tone: "shared" }) : n.push({ label: "new", tone: "new" }), n;
}
function Se(t, e) {
  return t.transitive === !0 || (t.depth || 0) > 0 ? !0 : !!(e && t.module && t.module !== e);
}
function Ce(t) {
  return String(t.module || t.namespace || "a dependency");
}
function Te(t) {
  if (!t || typeof t != "object") return [];
  const e = t;
  return Array.isArray(e.required_by) ? e.required_by.map(String).filter(Boolean) : e.required_by && typeof e.required_by == "object" ? Object.values(e.required_by).map(String).filter(Boolean) : typeof e.required_by_text == "string" ? e.required_by_text.split(",").map((n) => n.trim()).filter(Boolean) : [];
}
function Be(t) {
  if (!t || typeof t != "object") return [];
  const e = t;
  return e.payload?.execution || e.execution || [];
}
function ke(t) {
  return String(t.step || "").replace(/[._-]+/g, " ").trim() || "step";
}
function xe(t) {
  return !!(t?.authenticated && t.expired !== !0);
}
function Le(t, e = "Something went wrong") {
  if (t instanceof Error) return t.message;
  if (typeof t == "string") return t;
  if (t && typeof t == "object") {
    const n = t;
    return n.response?.data?.error || n.message || e;
  }
  return e;
}
class b extends Error {
  code;
  status;
  details;
  constructor(e, n, r, i) {
    super(n), this.name = "KeeperHubError", this.code = e, this.status = r, this.details = i;
  }
}
function l(t) {
  return t.then(({ data: e, status: n }) => {
    if (!e || typeof e != "object")
      throw new b("UNKNOWN", "empty or malformed response body", n);
    if (e.success === !1) {
      const i = e;
      throw new b(i.code || "UNKNOWN", i.error || "request failed", n, i.details);
    }
    return e;
  }).catch((e) => {
    if (e instanceof b) throw e;
    const n = e, r = n?.response?.data;
    if (r && r.success === !1)
      throw new b(r.code || "UNKNOWN", r.error || "request failed", n.response?.status, r.details);
    const i = n?.response?.status, a = e instanceof Error && e.message || "network error";
    throw new b(i === 401 ? "UNAUTHORIZED" : i === 403 ? "FORBIDDEN" : "NETWORK", a, i);
  });
}
function Ae(t) {
  return {
    securityProjectionStatus() {
      return l(t.get("/api/v1/security/projection"));
    },
    listDependencies(e) {
      const n = {};
      return e?.component && (n.component = e.component), e?.includeEntries === !1 && (n.entries = "0"), e?.includeMigrations === !1 && (n.migrations = "0"), l(t.get("/api/v1/keeper/hub/dependencies", { params: n }));
    },
    browseModules(e) {
      const n = {};
      return e?.query && (n.q = e.query), e?.page && (n.page = e.page), e?.pageSize && (n.page_size = e.pageSize), e?.visibility && (n.visibility = e.visibility), e?.type && (n.type = e.type), e?.sort && (n.sort = e.sort), l(t.get("/api/v1/keeper/hub/browse", { params: n }));
    },
    listVersions(e) {
      return l(t.get("/api/v1/keeper/hub/versions", { params: { module: e } }));
    },
    getReadme(e, n) {
      const r = { module: e };
      return n && (r.version = n), l(t.get("/api/v1/keeper/hub/readme", { params: r }));
    },
    listMigrations(e) {
      const n = {};
      return e && (n.component = e), l(t.get("/api/v1/keeper/hub/migrations", { params: n }));
    },
    planInstall(e) {
      return l(t.post("/api/v1/keeper/hub/dependencies/plan", e));
    },
    planBatchInstall(e) {
      return l(t.post("/api/v1/keeper/hub/dependencies/plan", e));
    },
    install(e) {
      return l(t.post("/api/v1/keeper/hub/dependencies/install", e));
    },
    uninstall(e) {
      return l(t.post("/api/v1/keeper/hub/dependencies/uninstall", e));
    },
    runMigrations(e) {
      return l(t.post("/api/v1/keeper/hub/migrations/run", e));
    },
    requiredSetupStatus(e) {
      return l(t.get("/api/v1/hub/required-setup", { params: { descriptor: e } }));
    },
    async installedRequiredSetups() {
      const e = await l(t.get("/api/v1/hub/required-setups"));
      if (!Array.isArray(e.setups)) throw new b("UNKNOWN", "The required setup list is malformed.");
      return e.setups;
    },
    firstBootStatus() {
      return l(t.get("/api/v1/hub/first-boot"));
    },
    applyRequiredSetup(e) {
      return l(t.post("/api/v1/hub/required-setup", { descriptor: e }));
    },
    scan(e) {
      return l(t.post("/api/v1/keeper/hub/scan", e));
    },
    // ── Hub token (manual, native hub.auth seam, admin-set) ──────────────
    authStatus() {
      return l(t.get("/api/v1/hub/auth"));
    },
    authenticate(e) {
      return l(t.post("/api/v1/hub/auth", { token: e }));
    },
    logout() {
      return l(t.delete("/api/v1/hub/auth"));
    },
    async fetchAllByKeyword(e, n = 100, r = !1) {
      const i = (Array.isArray(e) ? e : [e]).map((u) => u.trim().toLowerCase()).filter(Boolean);
      if (i.length === 0) return [];
      const a = new Set(i), o = [], s = /* @__PURE__ */ new Set(), d = 50;
      function g(u) {
        const c = x(u)[0] || String(u.full_name || u.id || "").trim().toLowerCase();
        !c || s.has(c) || (s.add(c), o.push(u));
      }
      async function* p(u) {
        for (let c = 1; c <= d; c++) {
          const f = await l(t.get("/api/v1/keeper/hub/browse", {
            params: { ...u, page: c, page_size: n }
          })), S = f.items || [];
          if (yield S, typeof f.total == "number" && c * n >= f.total || S.length < n) return;
        }
      }
      for (const u of i)
        for await (const c of p({ q: u }))
          for (const f of c) {
            const S = (f.keywords || []).map((I) => String(I).trim().toLowerCase()), at = typeof f.org == "string" ? f.org : typeof f.organization == "string" ? f.organization : f.organization?.slug || f.organization?.name || String(f.full_name || "").split("/")[0], it = String(at || "").trim().toLowerCase();
            !S.some((I) => a.has(I)) && !a.has(it) || g(f);
          }
      const _ = /* @__PURE__ */ new Set();
      for await (const u of p({ visibility: "private" }))
        for (const c of u) {
          for (const f of x(c)) _.add(f);
          r && g(c);
        }
      for (const u of o)
        x(u).some((c) => _.has(c)) && (u.visibility = "private");
      return o;
    }
  };
}
function J(t) {
  const e = Array.from(/* @__PURE__ */ new Set([
    ...t.missing_requirements || [],
    ...(t.requirements || []).filter((r) => r.missing).map((r) => r.full_id || r.parameter_name || r.name || "unknown requirement")
  ])), n = (t.requirements || []).filter((r) => r.invalid).map((r) => `${r.id || r.parameter_name}: ${r.invalid_reason || "invalid value"}`);
  return e.length || n.length ? [
    e.length ? `Missing required settings: ${e.join(", ")}` : "",
    n.length ? `Invalid settings: ${n.join(", ")}` : ""
  ].filter(Boolean).join(". ") : t.applicable === !0 ? null : "Install plan cannot be applied";
}
function wt(t) {
  for (const e of t.plans || []) {
    const n = J(e);
    if (n) return n;
  }
  return t.applicable === !0 ? null : "Install plan cannot be applied";
}
async function Ne(t, e, n = !1) {
  const r = "plans" in e ? wt(e) : J(e);
  if (r) throw new b("PLAN_NOT_APPLICABLE", r);
  const i = e.install_payload;
  if (!i) throw new b("INSTALL_PAYLOAD_MISSING", "Install plan returned no install payload");
  const a = await t.install(n ? { ...i, dry_run: !0 } : i);
  if (a.success !== !0)
    throw new b("INSTALL_INCOMPLETE", "Keeper does not confirm a successful install.", void 0, a);
  return a;
}
function Ie(t) {
  return t ? Array.isArray(t) ? t : Object.entries(t).map(([e, n]) => ({
    name: e,
    value: n
  })) : [];
}
const W = "registry:v1:", _t = 3e4, St = 250;
function Pe(t) {
  const e = /* @__PURE__ */ new Set();
  for (const n of t) {
    if (n.name !== "required_setup" && n.short_name !== "required_setup") continue;
    const r = String(n.value ?? "").trim() || String(n.default ?? "").trim(), i = r.startsWith(W) ? r.slice(W.length) : "";
    if (!/^[A-Za-z0-9_.-]+:[A-Za-z0-9_.-]+$/.test(i))
      throw new b("INVALID_SETUP_DESCRIPTOR", "The module declares an invalid required setup descriptor.");
    e.add(i);
  }
  return [...e];
}
async function Ee(t, e, n = {}) {
  const r = () => {
    if (n.isCurrent && !n.isCurrent())
      throw new b("INSTALL_SUPERSEDED", "Installation is closed or superseded.");
  };
  for (const i of e) {
    r(), n.onPhase?.("Checking required setup…");
    const a = Date.now() + _t;
    let o;
    for (; !o; ) {
      r();
      try {
        const p = await t.requiredSetupStatus(i);
        r(), p.status !== "building" && (o = p);
      } catch (p) {
        if (!(p instanceof b) || p.status !== 404) throw p;
      }
      if (o) break;
      const g = a - Date.now();
      if (g <= 0)
        throw new b("SETUP_DESCRIPTOR_NOT_VISIBLE", "Required setup does not become available after installation.");
      await new Promise((p) => setTimeout(p, Math.min(St, g)));
    }
    if (o.success && o.ready && o.status === "ready") continue;
    r(), n.onPhase?.(o.pending_label || "Running required setup…");
    const s = await t.applyRequiredSetup(i);
    if (r(), !s.success || !s.ready || s.status !== "ready")
      throw new b("SETUP_INCOMPLETE", s.error || s.detail || "Required setup fails.", void 0, s);
    n.onPhase?.("Verifying required setup…");
    const d = await t.requiredSetupStatus(i);
    if (r(), !d.success || !d.ready || d.status !== "ready")
      throw new b("SETUP_POSTCONDITION_FAILED", d.error || d.detail || "Required setup fails verification.", void 0, d);
  }
}
var Ct = {
  root: function(e) {
    var n = e.instance, r = e.props;
    return ["p-tab", {
      "p-tab-active": n.active,
      "p-disabled": r.disabled
    }];
  }
}, Tt = z.extend({
  name: "tab",
  classes: Ct
}), Bt = {
  name: "BaseTab",
  extends: N,
  props: {
    value: {
      type: [String, Number],
      default: void 0
    },
    disabled: {
      type: Boolean,
      default: !1
    },
    as: {
      type: [String, Object],
      default: "BUTTON"
    },
    asChild: {
      type: Boolean,
      default: !1
    }
  },
  style: Tt,
  provide: function() {
    return {
      $pcTab: this,
      $parentInstance: this
    };
  }
}, Q = {
  name: "Tab",
  extends: Bt,
  inheritAttrs: !1,
  inject: ["$pcTabs", "$pcTabList"],
  methods: {
    onFocus: function() {
      this.$pcTabs.selectOnFocus && this.changeActiveValue();
    },
    onClick: function() {
      this.changeActiveValue();
    },
    onKeydown: function(e) {
      switch (e.code) {
        case "ArrowRight":
          this.onArrowRightKey(e);
          break;
        case "ArrowLeft":
          this.onArrowLeftKey(e);
          break;
        case "Home":
          this.onHomeKey(e);
          break;
        case "End":
          this.onEndKey(e);
          break;
        case "PageDown":
          this.onPageDownKey(e);
          break;
        case "PageUp":
          this.onPageUpKey(e);
          break;
        case "Enter":
        case "NumpadEnter":
        case "Space":
          this.onEnterKey(e);
          break;
      }
    },
    onArrowRightKey: function(e) {
      var n = this.findNextTab(e.currentTarget);
      n ? this.changeFocusedTab(e, n) : this.onHomeKey(e), e.preventDefault();
    },
    onArrowLeftKey: function(e) {
      var n = this.findPrevTab(e.currentTarget);
      n ? this.changeFocusedTab(e, n) : this.onEndKey(e), e.preventDefault();
    },
    onHomeKey: function(e) {
      var n = this.findFirstTab();
      this.changeFocusedTab(e, n), e.preventDefault();
    },
    onEndKey: function(e) {
      var n = this.findLastTab();
      this.changeFocusedTab(e, n), e.preventDefault();
    },
    onPageDownKey: function(e) {
      this.scrollInView(this.findLastTab()), e.preventDefault();
    },
    onPageUpKey: function(e) {
      this.scrollInView(this.findFirstTab()), e.preventDefault();
    },
    onEnterKey: function(e) {
      this.changeActiveValue();
    },
    findNextTab: function(e) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1, r = n ? e : e.nextElementSibling;
      return r ? C(r, "data-p-disabled") || C(r, "data-pc-section") === "activebar" ? this.findNextTab(r) : L(r, '[data-pc-name="tab"]') : null;
    },
    findPrevTab: function(e) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1, r = n ? e : e.previousElementSibling;
      return r ? C(r, "data-p-disabled") || C(r, "data-pc-section") === "activebar" ? this.findPrevTab(r) : L(r, '[data-pc-name="tab"]') : null;
    },
    findFirstTab: function() {
      return this.findNextTab(this.$pcTabList.$refs.tabs.firstElementChild, !0);
    },
    findLastTab: function() {
      return this.findPrevTab(this.$pcTabList.$refs.tabs.lastElementChild, !0);
    },
    changeActiveValue: function() {
      this.$pcTabs.updateValue(this.value);
    },
    changeFocusedTab: function(e, n) {
      st(n), this.scrollInView(n);
    },
    scrollInView: function(e) {
      var n;
      e == null || (n = e.scrollIntoView) === null || n === void 0 || n.call(e, {
        block: "nearest"
      });
    }
  },
  computed: {
    active: function() {
      var e;
      return ot((e = this.$pcTabs) === null || e === void 0 ? void 0 : e.d_value, this.value);
    },
    id: function() {
      var e;
      return "".concat((e = this.$pcTabs) === null || e === void 0 ? void 0 : e.$id, "_tab_").concat(this.value);
    },
    ariaControls: function() {
      var e;
      return "".concat((e = this.$pcTabs) === null || e === void 0 ? void 0 : e.$id, "_tabpanel_").concat(this.value);
    },
    attrs: function() {
      return h(this.asAttrs, this.a11yAttrs, this.ptmi("root", this.ptParams));
    },
    asAttrs: function() {
      return this.as === "BUTTON" ? {
        type: "button",
        disabled: this.disabled
      } : void 0;
    },
    a11yAttrs: function() {
      return {
        id: this.id,
        tabindex: this.active ? this.$pcTabs.tabindex : -1,
        role: "tab",
        "aria-selected": this.active,
        "aria-controls": this.ariaControls,
        "data-pc-name": "tab",
        "data-p-disabled": this.disabled,
        "data-p-active": this.active,
        onFocus: this.onFocus,
        onKeydown: this.onKeydown
      };
    },
    ptParams: function() {
      return {
        context: {
          active: this.active
        }
      };
    },
    dataP: function() {
      return Z({
        active: this.active
      });
    }
  },
  directives: {
    ripple: H
  }
};
function kt(t, e, n, r, i, a) {
  var o = X("ripple");
  return t.asChild ? A(t.$slots, "default", {
    key: 1,
    dataP: a.dataP,
    class: ct(t.cx("root")),
    active: a.active,
    a11yAttrs: a.a11yAttrs,
    onClick: a.onClick
  }) : F((v(), w(O(t.as), h({
    key: 0,
    class: t.cx("root"),
    "data-p": a.dataP,
    onClick: a.onClick
  }, a.attrs), {
    default: B(function() {
      return [A(t.$slots, "default")];
    }),
    _: 3
  }, 16, ["class", "data-p", "onClick"])), [[o]]);
}
Q.render = kt;
var tt = {
  name: "ChevronLeftIcon",
  extends: G
};
function xt(t) {
  return It(t) || Nt(t) || At(t) || Lt();
}
function Lt() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function At(t, e) {
  if (t) {
    if (typeof t == "string") return K(t, e);
    var n = {}.toString.call(t).slice(8, -1);
    return n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set" ? Array.from(t) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? K(t, e) : void 0;
  }
}
function Nt(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function It(t) {
  if (Array.isArray(t)) return K(t);
}
function K(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var n = 0, r = Array(e); n < e; n++) r[n] = t[n];
  return r;
}
function Pt(t, e, n, r, i, a) {
  return v(), y("svg", h({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), xt(e[0] || (e[0] = [$("path", {
    d: "M9.61296 13C9.50997 13.0005 9.40792 12.9804 9.3128 12.9409C9.21767 12.9014 9.13139 12.8433 9.05902 12.7701L3.83313 7.54416C3.68634 7.39718 3.60388 7.19795 3.60388 6.99022C3.60388 6.78249 3.68634 6.58325 3.83313 6.43628L9.05902 1.21039C9.20762 1.07192 9.40416 0.996539 9.60724 1.00012C9.81032 1.00371 10.0041 1.08597 10.1477 1.22959C10.2913 1.37322 10.3736 1.56698 10.3772 1.77005C10.3808 1.97313 10.3054 2.16968 10.1669 2.31827L5.49496 6.99022L10.1669 11.6622C10.3137 11.8091 10.3962 12.0084 10.3962 12.2161C10.3962 12.4238 10.3137 12.6231 10.1669 12.7701C10.0945 12.8433 10.0083 12.9014 9.91313 12.9409C9.81801 12.9804 9.71596 13.0005 9.61296 13Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
tt.render = Pt;
var et = {
  name: "ChevronRightIcon",
  extends: G
};
function Et(t) {
  return Kt(t) || Vt(t) || Ot(t) || Ft();
}
function Ft() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Ot(t, e) {
  if (t) {
    if (typeof t == "string") return R(t, e);
    var n = {}.toString.call(t).slice(8, -1);
    return n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set" ? Array.from(t) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? R(t, e) : void 0;
  }
}
function Vt(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function Kt(t) {
  if (Array.isArray(t)) return R(t);
}
function R(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var n = 0, r = Array(e); n < e; n++) r[n] = t[n];
  return r;
}
function Rt(t, e, n, r, i, a) {
  return v(), y("svg", h({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), Et(e[0] || (e[0] = [$("path", {
    d: "M4.38708 13C4.28408 13.0005 4.18203 12.9804 4.08691 12.9409C3.99178 12.9014 3.9055 12.8433 3.83313 12.7701C3.68634 12.6231 3.60388 12.4238 3.60388 12.2161C3.60388 12.0084 3.68634 11.8091 3.83313 11.6622L8.50507 6.99022L3.83313 2.31827C3.69467 2.16968 3.61928 1.97313 3.62287 1.77005C3.62645 1.56698 3.70872 1.37322 3.85234 1.22959C3.99596 1.08597 4.18972 1.00371 4.3928 1.00012C4.59588 0.996539 4.79242 1.07192 4.94102 1.21039L10.1669 6.43628C10.3137 6.58325 10.3962 6.78249 10.3962 6.99022C10.3962 7.19795 10.3137 7.39718 10.1669 7.54416L4.94102 12.7701C4.86865 12.8433 4.78237 12.9014 4.68724 12.9409C4.59212 12.9804 4.49007 13.0005 4.38708 13Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
et.render = Rt;
var zt = {
  root: "p-tablist",
  content: "p-tablist-content p-tablist-viewport",
  tabList: "p-tablist-tab-list",
  activeBar: "p-tablist-active-bar",
  prevButton: "p-tablist-prev-button p-tablist-nav-button",
  nextButton: "p-tablist-next-button p-tablist-nav-button"
}, Dt = z.extend({
  name: "tablist",
  classes: zt
}), qt = {
  name: "BaseTabList",
  extends: N,
  props: {},
  style: Dt,
  provide: function() {
    return {
      $pcTabList: this,
      $parentInstance: this
    };
  }
}, nt = {
  name: "TabList",
  extends: qt,
  inheritAttrs: !1,
  inject: ["$pcTabs"],
  data: function() {
    return {
      isPrevButtonEnabled: !1,
      isNextButtonEnabled: !0
    };
  },
  resizeObserver: void 0,
  inkBarObserver: void 0,
  watch: {
    showNavigators: function(e) {
      e ? this.bindResizeObserver() : this.unbindResizeObserver();
    },
    activeValue: {
      flush: "post",
      handler: function() {
        this.updateInkBar(), this.bindInkBarObserver();
      }
    }
  },
  mounted: function() {
    var e = this;
    setTimeout(function() {
      e.updateInkBar(), e.bindInkBarObserver();
    }, 150), this.showNavigators && (this.updateButtonState(), this.bindResizeObserver());
  },
  updated: function() {
    this.showNavigators && this.updateButtonState();
  },
  beforeUnmount: function() {
    this.unbindResizeObserver(), this.unbindInkBarObserver();
  },
  methods: {
    onScroll: function(e) {
      this.showNavigators && this.updateButtonState(), e.preventDefault();
    },
    onPrevButtonClick: function() {
      var e = this.$refs.content, n = this.getVisibleButtonWidths(), r = P(e) - n, i = Math.abs(e.scrollLeft), a = r * 0.8, o = i - a, s = Math.max(o, 0);
      e.scrollLeft = q(e) ? -1 * s : s;
    },
    onNextButtonClick: function() {
      var e = this.$refs.content, n = this.getVisibleButtonWidths(), r = P(e) - n, i = Math.abs(e.scrollLeft), a = r * 0.8, o = i + a, s = e.scrollWidth - r, d = Math.min(o, s);
      e.scrollLeft = q(e) ? -1 * d : d;
    },
    bindResizeObserver: function() {
      var e = this;
      this.resizeObserver = new ResizeObserver(function() {
        return e.updateButtonState();
      }), this.resizeObserver.observe(this.$refs.list);
    },
    unbindResizeObserver: function() {
      var e;
      (e = this.resizeObserver) === null || e === void 0 || e.unobserve(this.$refs.list), this.resizeObserver = void 0;
    },
    bindInkBarObserver: function() {
      var e = this;
      this.unbindInkBarObserver();
      var n = this.$refs.content, r = L(n, '[data-pc-name="tab"][data-p-active="true"]');
      r && (this.inkBarObserver = new ResizeObserver(function() {
        return e.updateInkBar();
      }), this.inkBarObserver.observe(r));
    },
    unbindInkBarObserver: function() {
      var e;
      (e = this.inkBarObserver) === null || e === void 0 || e.disconnect(), this.inkBarObserver = void 0;
    },
    updateInkBar: function() {
      var e = this.$refs, n = e.content, r = e.inkbar, i = e.tabs;
      if (r) {
        var a = L(n, '[data-pc-name="tab"][data-p-active="true"]');
        this.$pcTabs.isVertical() ? (r.style.height = ut(a) + "px", r.style.top = T(a).top - T(i).top + "px") : (r.style.width = dt(a) + "px", r.style.left = T(a).left - T(i).left + "px");
      }
    },
    updateButtonState: function() {
      var e = this.$refs, n = e.list, r = e.content, i = r.scrollTop, a = r.scrollWidth, o = r.scrollHeight, s = r.offsetWidth, d = r.offsetHeight, g = Math.abs(r.scrollLeft), p = [P(r), lt(r)], _ = p[0], u = p[1];
      this.$pcTabs.isVertical() ? (this.isPrevButtonEnabled = i !== 0, this.isNextButtonEnabled = n.offsetHeight >= d && parseInt(i) !== o - u) : (this.isPrevButtonEnabled = g !== 0, this.isNextButtonEnabled = n.offsetWidth >= s && parseInt(g) !== a - _);
    },
    getVisibleButtonWidths: function() {
      var e = this.$refs, n = e.prevButton, r = e.nextButton, i = 0;
      return this.showNavigators && (i = (n?.offsetWidth || 0) + (r?.offsetWidth || 0)), i;
    }
  },
  computed: {
    templates: function() {
      return this.$pcTabs.$slots;
    },
    activeValue: function() {
      return this.$pcTabs.d_value;
    },
    showNavigators: function() {
      return this.$pcTabs.showNavigators;
    },
    prevButtonAriaLabel: function() {
      return this.$primevue.config.locale.aria ? this.$primevue.config.locale.aria.previous : void 0;
    },
    nextButtonAriaLabel: function() {
      return this.$primevue.config.locale.aria ? this.$primevue.config.locale.aria.next : void 0;
    },
    dataP: function() {
      return Z({
        scrollable: this.$pcTabs.scrollable
      });
    }
  },
  components: {
    ChevronLeftIcon: tt,
    ChevronRightIcon: et
  },
  directives: {
    ripple: H
  }
}, Mt = ["data-p"], jt = ["aria-label", "tabindex"], Ut = ["data-p"], Wt = ["aria-orientation"], Ht = ["aria-label", "tabindex"];
function Zt(t, e, n, r, i, a) {
  var o = X("ripple");
  return v(), y("div", h({
    ref: "list",
    class: t.cx("root"),
    "data-p": a.dataP
  }, t.ptmi("root")), [a.showNavigators && i.isPrevButtonEnabled ? F((v(), y("button", h({
    key: 0,
    ref: "prevButton",
    type: "button",
    class: t.cx("prevButton"),
    "aria-label": a.prevButtonAriaLabel,
    tabindex: a.$pcTabs.tabindex,
    onClick: e[0] || (e[0] = function() {
      return a.onPrevButtonClick && a.onPrevButtonClick.apply(a, arguments);
    })
  }, t.ptm("prevButton"), {
    "data-pc-group-section": "navigator"
  }), [(v(), w(O(a.templates.previcon || "ChevronLeftIcon"), h({
    "aria-hidden": "true"
  }, t.ptm("prevIcon")), null, 16))], 16, jt)), [[o]]) : V("", !0), $("div", h({
    ref: "content",
    class: t.cx("content"),
    onScroll: e[1] || (e[1] = function() {
      return a.onScroll && a.onScroll.apply(a, arguments);
    }),
    "data-p": a.dataP
  }, t.ptm("content")), [$("div", h({
    ref: "tabs",
    class: t.cx("tabList"),
    role: "tablist",
    "aria-orientation": a.$pcTabs.orientation || "horizontal"
  }, t.ptm("tabList")), [A(t.$slots, "default"), $("span", h({
    ref: "inkbar",
    class: t.cx("activeBar"),
    role: "presentation",
    "aria-hidden": "true"
  }, t.ptm("activeBar")), null, 16)], 16, Wt)], 16, Ut), a.showNavigators && i.isNextButtonEnabled ? F((v(), y("button", h({
    key: 1,
    ref: "nextButton",
    type: "button",
    class: t.cx("nextButton"),
    "aria-label": a.nextButtonAriaLabel,
    tabindex: a.$pcTabs.tabindex,
    onClick: e[2] || (e[2] = function() {
      return a.onNextButtonClick && a.onNextButtonClick.apply(a, arguments);
    })
  }, t.ptm("nextButton"), {
    "data-pc-group-section": "navigator"
  }), [(v(), w(O(a.templates.nexticon || "ChevronRightIcon"), h({
    "aria-hidden": "true"
  }, t.ptm("nextIcon")), null, 16))], 16, Ht)), [[o]]) : V("", !0)], 16, Mt);
}
nt.render = Zt;
var Gt = `
    .p-tabs {
        display: flex;
        flex-direction: column;
    }

    .p-tablist {
        display: flex;
        position: relative;
        overflow: hidden;
        background: dt('tabs.tablist.background');
    }

    .p-tablist-viewport {
        overflow-x: auto;
        overflow-y: hidden;
        scroll-behavior: smooth;
        scrollbar-width: none;
        overscroll-behavior: contain auto;
    }

    .p-tablist-viewport::-webkit-scrollbar {
        display: none;
    }

    .p-tablist-tab-list {
        position: relative;
        display: flex;
        border-style: solid;
        border-color: dt('tabs.tablist.border.color');
        border-width: dt('tabs.tablist.border.width');
    }

    .p-tablist-content {
        flex-grow: 1;
    }

    .p-tablist-nav-button {
        all: unset;
        position: absolute !important;
        flex-shrink: 0;
        inset-block-start: 0;
        z-index: 2;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        background: dt('tabs.nav.button.background');
        color: dt('tabs.nav.button.color');
        width: dt('tabs.nav.button.width');
        transition:
            color dt('tabs.transition.duration'),
            outline-color dt('tabs.transition.duration'),
            box-shadow dt('tabs.transition.duration');
        box-shadow: dt('tabs.nav.button.shadow');
        outline-color: transparent;
        cursor: pointer;
    }

    .p-tablist-nav-button:focus-visible {
        z-index: 1;
        box-shadow: dt('tabs.nav.button.focus.ring.shadow');
        outline: dt('tabs.nav.button.focus.ring.width') dt('tabs.nav.button.focus.ring.style') dt('tabs.nav.button.focus.ring.color');
        outline-offset: dt('tabs.nav.button.focus.ring.offset');
    }

    .p-tablist-nav-button:hover {
        color: dt('tabs.nav.button.hover.color');
    }

    .p-tablist-prev-button {
        inset-inline-start: 0;
    }

    .p-tablist-next-button {
        inset-inline-end: 0;
    }

    .p-tablist-prev-button:dir(rtl),
    .p-tablist-next-button:dir(rtl) {
        transform: rotate(180deg);
    }

    .p-tab {
        flex-shrink: 0;
        cursor: pointer;
        user-select: none;
        position: relative;
        border-style: solid;
        white-space: nowrap;
        gap: dt('tabs.tab.gap');
        background: dt('tabs.tab.background');
        border-width: dt('tabs.tab.border.width');
        border-color: dt('tabs.tab.border.color');
        color: dt('tabs.tab.color');
        padding: dt('tabs.tab.padding');
        font-weight: dt('tabs.tab.font.weight');
        transition:
            background dt('tabs.transition.duration'),
            border-color dt('tabs.transition.duration'),
            color dt('tabs.transition.duration'),
            outline-color dt('tabs.transition.duration'),
            box-shadow dt('tabs.transition.duration');
        margin: dt('tabs.tab.margin');
        outline-color: transparent;
    }

    .p-tab:not(.p-disabled):focus-visible {
        z-index: 1;
        box-shadow: dt('tabs.tab.focus.ring.shadow');
        outline: dt('tabs.tab.focus.ring.width') dt('tabs.tab.focus.ring.style') dt('tabs.tab.focus.ring.color');
        outline-offset: dt('tabs.tab.focus.ring.offset');
    }

    .p-tab:not(.p-tab-active):not(.p-disabled):hover {
        background: dt('tabs.tab.hover.background');
        border-color: dt('tabs.tab.hover.border.color');
        color: dt('tabs.tab.hover.color');
    }

    .p-tab-active {
        background: dt('tabs.tab.active.background');
        border-color: dt('tabs.tab.active.border.color');
        color: dt('tabs.tab.active.color');
    }

    .p-tabpanels {
        background: dt('tabs.tabpanel.background');
        color: dt('tabs.tabpanel.color');
        padding: dt('tabs.tabpanel.padding');
        outline: 0 none;
    }

    .p-tabpanel:focus-visible {
        box-shadow: dt('tabs.tabpanel.focus.ring.shadow');
        outline: dt('tabs.tabpanel.focus.ring.width') dt('tabs.tabpanel.focus.ring.style') dt('tabs.tabpanel.focus.ring.color');
        outline-offset: dt('tabs.tabpanel.focus.ring.offset');
    }

    .p-tablist-active-bar {
        z-index: 1;
        display: block;
        position: absolute;
        inset-block-end: dt('tabs.active.bar.bottom');
        height: dt('tabs.active.bar.height');
        background: dt('tabs.active.bar.background');
        transition: 250ms cubic-bezier(0.35, 0, 0.25, 1);
    }
`, Xt = {
  root: function(e) {
    var n = e.props;
    return ["p-tabs p-component", {
      "p-tabs-scrollable": n.scrollable
    }];
  }
}, Yt = z.extend({
  name: "tabs",
  style: Gt,
  classes: Xt
}), Jt = {
  name: "BaseTabs",
  extends: N,
  props: {
    value: {
      type: [String, Number],
      default: void 0
    },
    lazy: {
      type: Boolean,
      default: !1
    },
    scrollable: {
      type: Boolean,
      default: !1
    },
    showNavigators: {
      type: Boolean,
      default: !0
    },
    tabindex: {
      type: Number,
      default: 0
    },
    selectOnFocus: {
      type: Boolean,
      default: !1
    }
  },
  style: Yt,
  provide: function() {
    return {
      $pcTabs: this,
      $parentInstance: this
    };
  }
}, rt = {
  name: "Tabs",
  extends: Jt,
  inheritAttrs: !1,
  emits: ["update:value"],
  data: function() {
    return {
      d_value: this.value
    };
  },
  watch: {
    value: function(e) {
      this.d_value = e;
    }
  },
  methods: {
    updateValue: function(e) {
      this.d_value !== e && (this.d_value = e, this.$emit("update:value", e));
    },
    isVertical: function() {
      return this.orientation === "vertical";
    }
  }
};
function Qt(t, e, n, r, i, a) {
  return v(), y("div", h({
    class: t.cx("root")
  }, t.ptmi("root")), [A(t.$slots, "default")], 16);
}
rt.render = Qt;
const te = {
  key: 0,
  class: "kx-system-tab-count"
}, Fe = /* @__PURE__ */ ft({
  __name: "SystemTabs",
  props: {
    value: {},
    label: {},
    items: {}
  },
  emits: ["update:value"],
  setup(t) {
    return (e, n) => (v(), w(E(rt), {
      class: "kx-system-tabs",
      "data-kx-separator": "surface",
      value: t.value,
      "onUpdate:value": n[0] || (n[0] = (r) => e.$emit("update:value", String(r)))
    }, {
      default: B(() => [
        bt(E(nt), {
          pt: { tabList: { "aria-label": t.label } }
        }, {
          default: B(() => [
            (v(!0), y(pt, null, ht(t.items, (r) => (v(), w(E(Q), h({
              key: r.value,
              value: r.value
            }, { ref_for: !0 }, r.controls ? { "aria-controls": r.controls } : {}), {
              default: B(() => [
                vt(M(r.label), 1),
                r.count !== void 0 ? (v(), y("b", te, M(r.count), 1)) : V("", !0)
              ]),
              _: 2
            }, 1040, ["value"]))), 128))
          ]),
          _: 1
        }, 8, ["pt"])
      ]),
      _: 1
    }, 8, ["value"]));
  }
});
export {
  Se as A,
  $e as B,
  we as C,
  Ce as D,
  Pe as E,
  _e as F,
  Ee as G,
  gt as H,
  ie as I,
  se as J,
  b as K,
  oe as L,
  Fe as _,
  Y as a,
  fe as b,
  ae as c,
  Te as d,
  Le as e,
  Be as f,
  J as g,
  xe as h,
  Ne as i,
  x as j,
  pe as k,
  be as l,
  ce as m,
  he as n,
  ve as o,
  Ie as p,
  yt as q,
  ye as r,
  re as s,
  me as t,
  ge as u,
  ke as v,
  ue as w,
  le as x,
  Ae as y,
  de as z
};
//# sourceMappingURL=SystemTabs.vue_vue_type_script_setup_true_lang-CM_lWZVs.js.map
