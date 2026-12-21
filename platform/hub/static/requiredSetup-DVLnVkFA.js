import { c as P, b as S } from "./wc-runtime-D9o8nEJ7.js";
var k = {
  name: "BaseEditableHolder",
  extends: P,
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
      handler: function(t) {
        this.d_value = t;
      }
    },
    defaultValue: function(t) {
      this.d_value = t;
    },
    $formName: {
      immediate: !0,
      handler: function(t) {
        var n, r;
        this.formField = ((n = this.$pcForm) === null || n === void 0 || (r = n.register) === null || r === void 0 ? void 0 : r.call(n, t, this.$formControl)) || {};
      }
    },
    $formControl: {
      immediate: !0,
      handler: function(t) {
        var n, r;
        this.formField = ((n = this.$pcForm) === null || n === void 0 || (r = n.register) === null || r === void 0 ? void 0 : r.call(n, this.$formName, t)) || {};
      }
    },
    $formDefaultValue: {
      immediate: !0,
      handler: function(t) {
        this.d_value !== t && (this.d_value = t);
      }
    },
    $formValue: {
      immediate: !1,
      handler: function(t) {
        var n;
        (n = this.$pcForm) !== null && n !== void 0 && n.getFieldState(this.$formName) && t !== this.d_value && (this.d_value = t);
      }
    }
  },
  formField: {},
  methods: {
    writeValue: function(t, n) {
      var r, i;
      this.controlled && (this.d_value = t, this.$emit("update:modelValue", t)), this.$emit("value-change", t), (r = (i = this.formField).onChange) === null || r === void 0 || r.call(i, {
        originalEvent: n,
        value: t
      });
    },
    // @todo move to @primeuix/utils
    findNonEmpty: function() {
      for (var t = arguments.length, n = new Array(t), r = 0; r < t; r++)
        n[r] = arguments[r];
      return n.find(S);
    }
  },
  computed: {
    $filled: function() {
      return S(this.d_value);
    },
    $invalid: function() {
      var t, n;
      return !this.$formNovalidate && this.findNonEmpty(this.invalid, (t = this.$pcFormField) === null || t === void 0 || (t = t.$field) === null || t === void 0 ? void 0 : t.invalid, (n = this.$pcForm) === null || n === void 0 || (n = n.getFieldState(this.$formName)) === null || n === void 0 ? void 0 : n.invalid);
    },
    $formName: function() {
      var t;
      return this.$formNovalidate ? void 0 : this.name || ((t = this.$formControl) === null || t === void 0 ? void 0 : t.name);
    },
    $formControl: function() {
      var t;
      return this.formControl || ((t = this.$pcFormField) === null || t === void 0 ? void 0 : t.formControl);
    },
    $formNovalidate: function() {
      var t;
      return (t = this.$formControl) === null || t === void 0 ? void 0 : t.novalidate;
    },
    $formDefaultValue: function() {
      var t, n;
      return this.findNonEmpty(this.d_value, (t = this.$pcFormField) === null || t === void 0 ? void 0 : t.initialValue, (n = this.$pcForm) === null || n === void 0 || (n = n.initialValues) === null || n === void 0 ? void 0 : n[this.$formName]);
    },
    $formValue: function() {
      var t, n;
      return this.findNonEmpty((t = this.$pcFormField) === null || t === void 0 || (t = t.$field) === null || t === void 0 ? void 0 : t.value, (n = this.$pcForm) === null || n === void 0 || (n = n.getFieldState(this.$formName)) === null || n === void 0 ? void 0 : n.value);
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
function y(e) {
  return String(e || "").trim().toLowerCase();
}
function b(e) {
  if (!e) return [];
  const t = /* @__PURE__ */ new Set(), n = (o) => {
    const s = y(o);
    s && t.add(s);
  };
  if (n(e.full_name), n(e.component), n(e.module), e.org && e.name && n(`${e.org}/${e.name}`), typeof e.organization == "string" && e.name && n(`${e.organization}/${e.name}`), e.organization && typeof e.organization == "object" && e.name) {
    const o = e.organization;
    o.slug && n(`${o.slug}/${e.name}`), o.name && n(`${o.name}/${e.name}`);
  }
  e.namespace && e.name && n(`${e.namespace}/${e.name}`);
  const r = y(e.name);
  r.includes("/") && n(r);
  const i = y(e.id);
  return i.includes("/") && n(i), Array.from(t);
}
function D(e, t) {
  const n = y(t);
  return n ? b(e).includes(n) : !1;
}
function j(e) {
  return e ? e >= 1e6 ? (e / 1e6).toFixed(1) + "M" : e >= 1e3 ? (e / 1e3).toFixed(1) + "k" : String(e) : "0";
}
function K(e) {
  return e ? e >= 1048576 ? (e / 1048576).toFixed(1) + " MB" : e >= 1024 ? (e / 1024).toFixed(1) + " KB" : e + " B" : "";
}
function x(e) {
  return e?.replace(/[^\s()]+/g, (t) => t.startsWith("LicenseRef-") ? t.slice(11).replace(/-/g, " ") : t) ?? "";
}
const q = {
  library: "tabler:book-2",
  service: "tabler:server",
  application: "tabler:apps",
  app: "tabler:apps",
  page: "tabler:browser",
  agent: "tabler:robot"
}, w = [261, 200, 24, 142, 330, 174, 12, 220, 280, 50];
function U(e) {
  const t = String(e.full_name || e.name || e.id || "");
  let n = 0;
  for (let r = 0; r < t.length; r++) n = n * 31 + t.charCodeAt(r) | 0;
  return `hsl(${w[Math.abs(n) % w.length]} 70% 56%)`;
}
function z(e) {
  return q[String(e.type || "").toLowerCase()] || "tabler:package";
}
function A(e) {
  const t = String(e?.type || "").toLowerCase();
  return t === "app" || t === "application";
}
function H(e) {
  return !(!e || e.deprecated === !0);
}
function W(e) {
  return String(e?.type || "").toLowerCase() === "library";
}
function h(e) {
  return typeof e == "string" ? e.trim().toLowerCase() : "";
}
function G(e) {
  if (!e) return !1;
  if (e.is_private === !0 || e.private === !0 || (h(e.visibility) || h(e.module_visibility) || h(e.access)) === "private") return !0;
  const n = e.meta && typeof e.meta == "object" ? e.meta : void 0;
  if (!n) return !1;
  if ((h(n.visibility) || h(n.module_visibility) || h(n.access)) === "private") return !0;
  const i = n.hub && typeof n.hub == "object" ? n.hub : void 0;
  return (i ? h(i.visibility) || h(i.module_visibility) || h(i.access) : "") === "private";
}
function N(e) {
  return e.full_name ? e.full_name : e.component ? e.component : e.org && e.name ? `${e.org}/${e.name}` : e.namespace && e.name ? `${e.namespace}/${e.name}` : "";
}
function Z(e) {
  return e.display_name || N(e) || e.id || "—";
}
function X(e) {
  return String(e.full_name || e.id || N(e));
}
function Y(e, t) {
  const n = t.trim().toLowerCase();
  return n ? e.filter((r) => {
    const i = (r.display_name || r.name || "").toLowerCase(), o = (r.full_name || "").toLowerCase(), s = (r.description || "").toLowerCase();
    return i.includes(n) || o.includes(n) || s.includes(n);
  }) : e;
}
function J(e, t) {
  const n = [...e];
  return t === "name" ? n.sort((r, i) => String(r.display_name || r.name).localeCompare(String(i.display_name || i.name))) : t === "recent" ? n.sort((r, i) => String(i.update_time || "").localeCompare(String(r.update_time || ""))) : n.sort((r, i) => (i.total_downloads || 0) - (r.total_downloads || 0));
}
function C(e, t) {
  return A(t(e.component)) ? 0 : String(e.component || "").startsWith("kickside/") ? 1 : 2;
}
function Q(e, t) {
  return e.slice().sort((n, r) => {
    const i = C(n, t) - C(r, t);
    return i !== 0 ? i : String(n.component || "").localeCompare(String(r.component || ""));
  });
}
function V(e) {
  return typeof e.is_root == "boolean" ? e.is_root : (e.used_by_count || 0) === 0 && (!e.used_by || e.used_by.length === 0);
}
function ee(e) {
  return V(e) ? "root" : "transitive";
}
function te(e) {
  const t = (e.used_by || []).filter(Boolean), n = e.used_by_count ?? t.length;
  return n <= 0 ? "" : t.length > 0 ? `used by ${t.join(", ")}` : `used by ${n} root${n === 1 ? "" : "s"}`;
}
function ne(e) {
  const t = e.meta?.hub?.resolved_modules?.find((i) => i.name === e.component)?.version;
  if (t) return String(t);
  const n = (e.entries || []).find((i) => i.module === e.component && i.module_version)?.module_version;
  if (n) return String(n);
  const r = String(e.version || "").trim();
  return r === "*" || r === ">=v0.0.0" || r === ">=0.0.0" ? "" : r.replace(/^[>=<~^]+v?/, "");
}
function re(e) {
  return (e.parameter_name || e.full_id || e.id || e.name || "").trim();
}
function T(e) {
  return String(e.path || e.module || "").trim();
}
function ie(e) {
  const t = e.map((o) => ({ ...o, children: [] })), n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
  for (const o of t) {
    const s = T(o);
    s && n.set(s, o);
    const u = r.get(o.module) || [];
    u.push(o), r.set(o.module, u);
  }
  const i = [];
  for (const o of t) {
    let s;
    const u = String(o.parent || "").trim();
    if (u && (s = n.get(u) || r.get(u)?.[0]), !s && o.path && o.path.includes("/")) {
      const m = o.path.lastIndexOf("/");
      s = n.get(o.path.slice(0, m));
    }
    s && s !== o ? s.children.push(o) : i.push(o);
  }
  return i;
}
function oe(e, t) {
  const n = [], r = String(t?.currentVersion || "");
  return r && e.version && (!t?.targetModule || e.module === t.targetModule || e.direct) && r !== String(e.version) && n.push({ label: `upgrade from ${r}`, tone: "upgrade" }), e.installed ? n.push({ label: "installed", tone: "installed" }) : e.shared ? n.push({ label: "shared", tone: "shared" }) : n.push({ label: "new", tone: "new" }), n;
}
function se(e, t) {
  return e.transitive === !0 || (e.depth || 0) > 0 ? !0 : !!(t && e.module && e.module !== t);
}
function ae(e) {
  return String(e.module || e.namespace || "a dependency");
}
function ue(e) {
  if (!e || typeof e != "object") return [];
  const t = e;
  return Array.isArray(t.required_by) ? t.required_by.map(String).filter(Boolean) : t.required_by && typeof t.required_by == "object" ? Object.values(t.required_by).map(String).filter(Boolean) : typeof t.required_by_text == "string" ? t.required_by_text.split(",").map((n) => n.trim()).filter(Boolean) : [];
}
function le(e) {
  if (!e || typeof e != "object") return [];
  const t = e;
  return t.payload?.execution || t.execution || [];
}
function de(e) {
  return String(e.step || "").replace(/[._-]+/g, " ").trim() || "step";
}
function ce(e) {
  return !!(e?.authenticated && e.expired !== !0);
}
function fe(e, t = "Something went wrong") {
  if (e instanceof Error) return e.message;
  if (typeof e == "string") return e;
  if (e && typeof e == "object") {
    const n = e;
    return n.response?.data?.error || n.message || t;
  }
  return t;
}
class f extends Error {
  code;
  status;
  details;
  constructor(t, n, r, i) {
    super(n), this.name = "KeeperHubError", this.code = t, this.status = r, this.details = i;
  }
}
function a(e) {
  return e.then(({ data: t, status: n }) => {
    if (!t || typeof t != "object")
      throw new f("UNKNOWN", "empty or malformed response body", n);
    if (t.success === !1) {
      const i = t;
      throw new f(i.code || "UNKNOWN", i.error || "request failed", n, i.details);
    }
    return t;
  }).catch((t) => {
    if (t instanceof f) throw t;
    const n = t, r = n?.response?.data;
    if (r && r.success === !1)
      throw new f(r.code || "UNKNOWN", r.error || "request failed", n.response?.status, r.details);
    const i = n?.response?.status, o = t instanceof Error && t.message || "network error";
    throw new f(i === 401 ? "UNAUTHORIZED" : i === 403 ? "FORBIDDEN" : "NETWORK", o, i);
  });
}
function pe(e) {
  return {
    securityProjectionStatus() {
      return a(e.get("/api/v1/security/projection"));
    },
    listDependencies(t) {
      const n = {};
      return t?.component && (n.component = t.component), t?.includeEntries === !1 && (n.entries = "0"), t?.includeMigrations === !1 && (n.migrations = "0"), a(e.get("/api/v1/keeper/hub/dependencies", { params: n }));
    },
    browseModules(t) {
      const n = {};
      return t?.query && (n.q = t.query), t?.page && (n.page = t.page), t?.pageSize && (n.page_size = t.pageSize), t?.visibility && (n.visibility = t.visibility), t?.type && (n.type = t.type), t?.sort && (n.sort = t.sort), a(e.get("/api/v1/keeper/hub/browse", { params: n }));
    },
    listVersions(t) {
      return a(e.get("/api/v1/keeper/hub/versions", { params: { module: t } }));
    },
    getReadme(t, n) {
      const r = { module: t };
      return n && (r.version = n), a(e.get("/api/v1/keeper/hub/readme", { params: r }));
    },
    listMigrations(t) {
      const n = {};
      return t && (n.component = t), a(e.get("/api/v1/keeper/hub/migrations", { params: n }));
    },
    planInstall(t) {
      return a(e.post("/api/v1/keeper/hub/dependencies/plan", t));
    },
    planBatchInstall(t) {
      return a(e.post("/api/v1/keeper/hub/dependencies/plan", t));
    },
    install(t) {
      return a(e.post("/api/v1/keeper/hub/dependencies/install", t));
    },
    uninstall(t) {
      return a(e.post("/api/v1/keeper/hub/dependencies/uninstall", t));
    },
    runMigrations(t) {
      return a(e.post("/api/v1/keeper/hub/migrations/run", t));
    },
    requiredSetupStatus(t) {
      return a(e.get("/api/v1/hub/required-setup", { params: { descriptor: t } }));
    },
    async installedRequiredSetups() {
      const t = await a(e.get("/api/v1/hub/required-setups"));
      if (!Array.isArray(t.setups)) throw new f("UNKNOWN", "The required setup list is malformed.");
      return t.setups;
    },
    firstBootStatus() {
      return a(e.get("/api/v1/hub/first-boot"));
    },
    applyRequiredSetup(t) {
      return a(e.post("/api/v1/hub/required-setup", { descriptor: t }));
    },
    scan(t) {
      return a(e.post("/api/v1/keeper/hub/scan", t));
    },
    // ── Hub token (manual, native hub.auth seam, admin-set) ──────────────
    authStatus() {
      return a(e.get("/api/v1/hub/auth"));
    },
    authenticate(t) {
      return a(e.post("/api/v1/hub/auth", { token: t }));
    },
    logout() {
      return a(e.delete("/api/v1/hub/auth"));
    },
    async fetchAllByKeyword(t, n = 100, r = !1) {
      const i = (Array.isArray(t) ? t : [t]).map((l) => l.trim().toLowerCase()).filter(Boolean);
      if (i.length === 0) return [];
      const o = new Set(i), s = [], u = /* @__PURE__ */ new Set(), m = 50;
      function g(l) {
        const d = b(l)[0] || String(l.full_name || l.id || "").trim().toLowerCase();
        !d || u.has(d) || (u.add(d), s.push(l));
      }
      async function* p(l) {
        for (let d = 1; d <= m; d++) {
          const c = await a(e.get("/api/v1/keeper/hub/browse", {
            params: { ...l, page: d, page_size: n }
          })), v = c.items || [];
          if (yield v, typeof c.total == "number" && d * n >= c.total || v.length < n) return;
        }
      }
      for (const l of i)
        for await (const d of p({ q: l }))
          for (const c of d) {
            const v = (c.keywords || []).map(($) => String($).trim().toLowerCase()), L = typeof c.org == "string" ? c.org : typeof c.organization == "string" ? c.organization : c.organization?.slug || c.organization?.name || String(c.full_name || "").split("/")[0], I = String(L || "").trim().toLowerCase();
            !v.some(($) => o.has($)) && !o.has(I) || g(c);
          }
      const _ = /* @__PURE__ */ new Set();
      for await (const l of p({ visibility: "private" }))
        for (const d of l) {
          for (const c of b(d)) _.add(c);
          r && g(d);
        }
      for (const l of s)
        b(l).some((d) => _.has(d)) && (l.visibility = "private");
      return s;
    }
  };
}
function E(e) {
  const t = Array.from(/* @__PURE__ */ new Set([
    ...e.missing_requirements || [],
    ...(e.requirements || []).filter((r) => r.missing).map((r) => r.full_id || r.parameter_name || r.name || "unknown requirement")
  ])), n = (e.requirements || []).filter((r) => r.invalid).map((r) => `${r.id || r.parameter_name}: ${r.invalid_reason || "invalid value"}`);
  return t.length || n.length ? [
    t.length ? `Missing required settings: ${t.join(", ")}` : "",
    n.length ? `Invalid settings: ${n.join(", ")}` : ""
  ].filter(Boolean).join(". ") : e.applicable === !0 ? null : "Install plan cannot be applied";
}
function B(e) {
  for (const t of e.plans || []) {
    const n = E(t);
    if (n) return n;
  }
  return e.applicable === !0 ? null : "Install plan cannot be applied";
}
async function me(e, t, n = !1) {
  const r = "plans" in t ? B(t) : E(t);
  if (r) throw new f("PLAN_NOT_APPLICABLE", r);
  const i = t.install_payload;
  if (!i) throw new f("INSTALL_PAYLOAD_MISSING", "Install plan returned no install payload");
  const o = await e.install(n ? { ...i, dry_run: !0 } : i);
  if (o.success !== !0)
    throw new f("INSTALL_INCOMPLETE", "Keeper does not confirm a successful install.", void 0, o);
  return o;
}
function he(e) {
  return e ? Array.isArray(e) ? e : Object.entries(e).map(([t, n]) => ({
    name: t,
    value: n
  })) : [];
}
const F = "registry:v1:", O = 3e4, M = 250;
function ge(e) {
  const t = /* @__PURE__ */ new Set();
  for (const n of e) {
    if (n.name !== "required_setup" && n.short_name !== "required_setup") continue;
    const r = String(n.value ?? "").trim() || String(n.default ?? "").trim(), i = r.startsWith(F) ? r.slice(F.length) : "";
    if (!/^[A-Za-z0-9_.-]+:[A-Za-z0-9_.-]+$/.test(i))
      throw new f("INVALID_SETUP_DESCRIPTOR", "The module declares an invalid required setup descriptor.");
    t.add(i);
  }
  return [...t];
}
async function ve(e, t, n = {}) {
  const r = () => {
    if (n.isCurrent && !n.isCurrent())
      throw new f("INSTALL_SUPERSEDED", "Installation is closed or superseded.");
  };
  for (const i of t) {
    r(), n.onPhase?.("Checking required setup…");
    const o = Date.now() + O;
    let s;
    for (; !s; ) {
      r();
      try {
        const p = await e.requiredSetupStatus(i);
        r(), p.status !== "building" && (s = p);
      } catch (p) {
        if (!(p instanceof f) || p.status !== 404) throw p;
      }
      if (s) break;
      const g = o - Date.now();
      if (g <= 0)
        throw new f("SETUP_DESCRIPTOR_NOT_VISIBLE", "Required setup does not become available after installation.");
      await new Promise((p) => setTimeout(p, Math.min(M, g)));
    }
    if (s.success && s.ready && s.status === "ready") continue;
    r(), n.onPhase?.(s.pending_label || "Running required setup…");
    const u = await e.applyRequiredSetup(i);
    if (r(), !u.success || !u.ready || u.status !== "ready")
      throw new f("SETUP_INCOMPLETE", u.error || u.detail || "Required setup fails.", void 0, u);
    n.onPhase?.("Verifying required setup…");
    const m = await e.requiredSetupStatus(i);
    if (r(), !m.success || !m.ready || m.status !== "ready")
      throw new f("SETUP_POSTCONDITION_FAILED", m.error || m.detail || "Required setup fails verification.", void 0, m);
  }
}
export {
  H as A,
  se as B,
  re as C,
  ie as D,
  ae as E,
  ge as F,
  oe as G,
  ve as H,
  A as I,
  j as J,
  f as K,
  x as L,
  K as M,
  N as a,
  Z as b,
  D as c,
  le as d,
  fe as e,
  ue as f,
  E as g,
  ce as h,
  me as i,
  b as j,
  Y as k,
  W as l,
  G as m,
  X as n,
  J as o,
  he as p,
  Q as q,
  ne as r,
  k as s,
  V as t,
  ee as u,
  te as v,
  de as w,
  z as x,
  U as y,
  pe as z
};
//# sourceMappingURL=requiredSetup-DVLnVkFA.js.map
