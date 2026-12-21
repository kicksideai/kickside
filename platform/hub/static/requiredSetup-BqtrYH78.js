import { c as M, b as V } from "./wc-runtime-D9o8nEJ7.js";
import { ref as T, computed as F, onBeforeUnmount as O } from "vue";
import { host as D } from "@wippy-fe/proxy";
var Y = {
  name: "BaseEditableHolder",
  extends: M,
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
      return n.find(V);
    }
  },
  computed: {
    $filled: function() {
      return V(this.d_value);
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
function E(e) {
  return String(e || "").trim().toLowerCase();
}
function I(e) {
  if (!e) return [];
  const t = /* @__PURE__ */ new Set(), n = (o) => {
    const s = E(o);
    s && t.add(s);
  };
  if (n(e.full_name), n(e.component), n(e.module), e.org && e.name && n(`${e.org}/${e.name}`), typeof e.organization == "string" && e.name && n(`${e.organization}/${e.name}`), e.organization && typeof e.organization == "object" && e.name) {
    const o = e.organization;
    o.slug && n(`${o.slug}/${e.name}`), o.name && n(`${o.name}/${e.name}`);
  }
  e.namespace && e.name && n(`${e.namespace}/${e.name}`);
  const r = E(e.name);
  r.includes("/") && n(r);
  const i = E(e.id);
  return i.includes("/") && n(i), Array.from(t);
}
function J(e, t) {
  const n = E(t);
  return n ? I(e).includes(n) : !1;
}
function ee(e) {
  return e ? e >= 1e6 ? (e / 1e6).toFixed(1) + "M" : e >= 1e3 ? (e / 1e3).toFixed(1) + "k" : String(e) : "0";
}
function te(e) {
  return e ? e >= 1048576 ? (e / 1048576).toFixed(1) + " MB" : e >= 1024 ? (e / 1024).toFixed(1) + " KB" : e + " B" : "";
}
function ne(e) {
  return e?.replace(/[^\s()]+/g, (t) => t.startsWith("LicenseRef-") ? t.slice(11).replace(/-/g, " ") : t) ?? "";
}
const U = {
  library: "tabler:book-2",
  service: "tabler:server",
  application: "tabler:apps",
  app: "tabler:apps",
  page: "tabler:browser",
  agent: "tabler:robot"
}, q = [261, 200, 24, 142, 330, 174, 12, 220, 280, 50];
function re(e) {
  const t = String(e.full_name || e.name || e.id || "");
  let n = 0;
  for (let r = 0; r < t.length; r++) n = n * 31 + t.charCodeAt(r) | 0;
  return `hsl(${q[Math.abs(n) % q.length]} 70% 56%)`;
}
function ie(e) {
  return U[String(e.type || "").toLowerCase()] || "tabler:package";
}
function K(e) {
  const t = String(e?.type || "").toLowerCase();
  return t === "app" || t === "application";
}
function oe(e) {
  return !(!e || e.deprecated === !0);
}
function g(e) {
  return typeof e == "string" ? e.trim().toLowerCase() : "";
}
function se(e) {
  if (!e) return !1;
  if (e.is_private === !0 || e.private === !0 || (g(e.visibility) || g(e.module_visibility) || g(e.access)) === "private") return !0;
  const n = e.meta && typeof e.meta == "object" ? e.meta : void 0;
  if (!n) return !1;
  if ((g(n.visibility) || g(n.module_visibility) || g(n.access)) === "private") return !0;
  const i = n.hub && typeof n.hub == "object" ? n.hub : void 0;
  return (i ? g(i.visibility) || g(i.module_visibility) || g(i.access) : "") === "private";
}
function B(e) {
  return e.full_name ? e.full_name : e.component ? e.component : e.org && e.name ? `${e.org}/${e.name}` : e.namespace && e.name ? `${e.namespace}/${e.name}` : "";
}
function ae(e) {
  return e.display_name || B(e) || e.id || "—";
}
function ue(e) {
  return String(e.full_name || e.id || B(e));
}
function le(e, t) {
  const n = t.trim().toLowerCase();
  return n ? e.filter((r) => {
    const i = (r.display_name || r.name || "").toLowerCase(), o = (r.full_name || "").toLowerCase(), s = (r.description || "").toLowerCase();
    return i.includes(n) || o.includes(n) || s.includes(n);
  }) : e;
}
function ce(e, t) {
  const n = [...e];
  return t === "name" ? n.sort((r, i) => String(r.display_name || r.name).localeCompare(String(i.display_name || i.name))) : t === "recent" ? n.sort((r, i) => String(i.update_time || "").localeCompare(String(r.update_time || ""))) : n.sort((r, i) => (i.total_downloads || 0) - (r.total_downloads || 0));
}
function P(e, t) {
  return K(t(e.component)) ? 0 : String(e.component || "").startsWith("kickside/") ? 1 : 2;
}
function de(e, t) {
  return e.slice().sort((n, r) => {
    const i = P(n, t) - P(r, t);
    return i !== 0 ? i : String(n.component || "").localeCompare(String(r.component || ""));
  });
}
function z(e) {
  return typeof e.is_root == "boolean" ? e.is_root : (e.used_by_count || 0) === 0 && (!e.used_by || e.used_by.length === 0);
}
function fe(e) {
  return z(e) ? "root" : "transitive";
}
function pe(e) {
  const t = (e.used_by || []).filter(Boolean), n = e.used_by_count ?? t.length;
  return n <= 0 ? "" : t.length > 0 ? `used by ${t.join(", ")}` : `used by ${n} root${n === 1 ? "" : "s"}`;
}
function me(e) {
  const t = e.meta?.hub?.resolved_modules?.find((i) => i.name === e.component)?.version;
  if (t) return String(t);
  const n = (e.entries || []).find((i) => i.module === e.component && i.module_version)?.module_version;
  if (n) return String(n);
  const r = String(e.version || "").trim();
  return r === "*" || r === ">=v0.0.0" || r === ">=0.0.0" ? "" : r.replace(/^[>=<~^]+v?/, "");
}
function he(e) {
  return (e.parameter_name || e.full_id || e.id || e.name || "").trim();
}
function j(e) {
  return String(e.path || e.module || "").trim();
}
function ve(e) {
  const t = e.map((o) => ({ ...o, children: [] })), n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
  for (const o of t) {
    const s = j(o);
    s && n.set(s, o);
    const l = r.get(o.module) || [];
    l.push(o), r.set(o.module, l);
  }
  const i = [];
  for (const o of t) {
    let s;
    const l = String(o.parent || "").trim();
    if (l && (s = n.get(l) || r.get(l)?.[0]), !s && o.path && o.path.includes("/")) {
      const m = o.path.lastIndexOf("/");
      s = n.get(o.path.slice(0, m));
    }
    s && s !== o ? s.children.push(o) : i.push(o);
  }
  return i;
}
function ge(e, t) {
  const n = [], r = String(t?.currentVersion || "");
  return r && e.version && (!t?.targetModule || e.module === t.targetModule || e.direct) && r !== String(e.version) && n.push({ label: `upgrade from ${r}`, tone: "upgrade" }), e.installed ? n.push({ label: "installed", tone: "installed" }) : e.shared ? n.push({ label: "shared", tone: "shared" }) : n.push({ label: "new", tone: "new" }), n;
}
function ye(e, t) {
  return e.transitive === !0 || (e.depth || 0) > 0 ? !0 : !!(t && e.module && e.module !== t);
}
function be(e) {
  return String(e.module || e.namespace || "a dependency");
}
function $e(e) {
  if (!e || typeof e != "object") return [];
  const t = e;
  return Array.isArray(t.required_by) ? t.required_by.map(String).filter(Boolean) : t.required_by && typeof t.required_by == "object" ? Object.values(t.required_by).map(String).filter(Boolean) : typeof t.required_by_text == "string" ? t.required_by_text.split(",").map((n) => n.trim()).filter(Boolean) : [];
}
function _e(e) {
  if (!e || typeof e != "object") return [];
  const t = e;
  return t.payload?.execution || t.execution || [];
}
function Se(e) {
  return String(e.step || "").replace(/[._-]+/g, " ").trim() || "step";
}
function we(e) {
  return !!(e?.authenticated && e.expired !== !0);
}
function Ce(e, t = "Something went wrong") {
  if (e instanceof Error) return e.message;
  if (typeof e == "string") return e;
  if (e && typeof e == "object") {
    const n = e;
    return n.response?.data?.error || n.message || t;
  }
  return t;
}
class h extends Error {
  code;
  status;
  details;
  constructor(t, n, r, i) {
    super(n), this.name = "KeeperHubError", this.code = t, this.status = r, this.details = i;
  }
}
function u(e) {
  return e.then(({ data: t, status: n }) => {
    if (!t || typeof t != "object")
      throw new h("UNKNOWN", "empty or malformed response body", n);
    if (t.success === !1) {
      const i = t;
      throw new h(i.code || "UNKNOWN", i.error || "request failed", n, i.details);
    }
    return t;
  }).catch((t) => {
    if (t instanceof h) throw t;
    const n = t, r = n?.response?.data;
    if (r && r.success === !1)
      throw new h(r.code || "UNKNOWN", r.error || "request failed", n.response?.status, r.details);
    const i = n?.response?.status, o = t instanceof Error && t.message || "network error";
    throw new h(i === 401 ? "UNAUTHORIZED" : i === 403 ? "FORBIDDEN" : "NETWORK", o, i);
  });
}
function Fe(e) {
  return {
    securityProjectionStatus() {
      return u(e.get("/api/v1/security/projection"));
    },
    listDependencies(t) {
      const n = {};
      return t?.component && (n.component = t.component), t?.includeEntries === !1 && (n.entries = "0"), t?.includeMigrations === !1 && (n.migrations = "0"), u(e.get("/api/v1/keeper/hub/dependencies", { params: n }));
    },
    browseModules(t) {
      const n = {};
      return t?.query && (n.q = t.query), t?.page && (n.page = t.page), t?.pageSize && (n.page_size = t.pageSize), t?.visibility && (n.visibility = t.visibility), t?.type && (n.type = t.type), t?.sort && (n.sort = t.sort), u(e.get("/api/v1/keeper/hub/browse", { params: n }));
    },
    listVersions(t) {
      return u(e.get("/api/v1/keeper/hub/versions", { params: { module: t } }));
    },
    getReadme(t, n) {
      const r = { module: t };
      return n && (r.version = n), u(e.get("/api/v1/keeper/hub/readme", { params: r }));
    },
    listMigrations(t) {
      const n = {};
      return t && (n.component = t), u(e.get("/api/v1/keeper/hub/migrations", { params: n }));
    },
    planInstall(t) {
      return u(e.post("/api/v1/keeper/hub/dependencies/plan", t));
    },
    planBatchInstall(t) {
      return u(e.post("/api/v1/keeper/hub/dependencies/plan", t));
    },
    install(t) {
      return u(e.post("/api/v1/keeper/hub/dependencies/install", t));
    },
    uninstall(t) {
      return u(e.post("/api/v1/keeper/hub/dependencies/uninstall", t));
    },
    runMigrations(t) {
      return u(e.post("/api/v1/keeper/hub/migrations/run", t));
    },
    requiredSetupStatus(t) {
      return u(e.get("/api/v1/hub/required-setup", { params: { descriptor: t } }));
    },
    async installedRequiredSetups() {
      const t = await u(e.get("/api/v1/hub/required-setups"));
      if (!Array.isArray(t.setups)) throw new h("UNKNOWN", "The required setup list is malformed.");
      return t.setups;
    },
    firstBootStatus() {
      return u(e.get("/api/v1/hub/first-boot"));
    },
    startInstallRun(t) {
      return u(e.post("/api/v1/hub/install-run", { modules: t }));
    },
    installRunStatus() {
      return u(e.get("/api/v1/hub/install-run"));
    },
    applyRequiredSetup(t) {
      return u(e.post("/api/v1/hub/required-setup", { descriptor: t }));
    },
    scan(t) {
      return u(e.post("/api/v1/keeper/hub/scan", t));
    },
    // ── Hub token (manual, native hub.auth seam, admin-set) ──────────────
    authStatus() {
      return u(e.get("/api/v1/hub/auth"));
    },
    authenticate(t) {
      return u(e.post("/api/v1/hub/auth", { token: t }));
    },
    logout() {
      return u(e.delete("/api/v1/hub/auth"));
    },
    async fetchAllByKeyword(t, n = 100, r = !1) {
      const i = (Array.isArray(t) ? t : [t]).map((d) => d.trim().toLowerCase()).filter(Boolean);
      if (i.length === 0) return [];
      const o = new Set(i), s = [], l = /* @__PURE__ */ new Set(), m = 50;
      function $(d) {
        const f = I(d)[0] || String(d.full_name || d.id || "").trim().toLowerCase();
        !f || l.has(f) || (l.add(f), s.push(d));
      }
      async function* p(d) {
        for (let f = 1; f <= m; f++) {
          const c = await u(e.get("/api/v1/keeper/hub/browse", {
            params: { ...d, page: f, page_size: n }
          })), y = c.items || [];
          if (yield y, typeof c.total == "number" && f * n >= c.total || y.length < n) return;
        }
      }
      for (const d of i)
        for await (const f of p({ q: d }))
          for (const c of f) {
            const y = (c.keywords || []).map((w) => String(w).trim().toLowerCase()), R = typeof c.org == "string" ? c.org : typeof c.organization == "string" ? c.organization : c.organization?.slug || c.organization?.name || String(c.full_name || "").split("/")[0], L = String(R || "").trim().toLowerCase();
            !y.some((w) => o.has(w)) && !o.has(L) || $(c);
          }
      const S = /* @__PURE__ */ new Set();
      for await (const d of p({ visibility: "private" }))
        for (const f of d) {
          for (const c of I(f)) S.add(c);
          r && $(f);
        }
      for (const d of s)
        I(d).some((f) => S.has(f)) && (d.visibility = "private");
      return s;
    }
  };
}
const k = "kickside:install-run-changed", x = 2e3;
function N(e) {
  window.dispatchEvent(new CustomEvent(e));
}
function Ne(e, t, n) {
  const r = T(null), i = T(!1), o = T("");
  let s, l = !1;
  const m = F(() => r.value?.status === "running" && r.value.active === !0), $ = F(() => r.value?.status === "running" && r.value.active === !1), p = F(() => (r.value?.modules || []).map((a) => a.status === "failed" && t.value.has(a.component.toLowerCase()) ? { component: a.component, status: "installed", needsSettings: !1 } : { ...a, needsSettings: a.status === "failed" && a.code === "REQUIREMENTS_MISSING" })), S = F(() => p.value.filter((a) => a.status === "failed")), d = F(() => p.value.filter((a) => a.status === "installed").length);
  function f(a, v) {
    if (a === null) return;
    const C = a.id === v.id, _ = new Map((C ? a.modules || [] : []).map((b) => [b.component, b.status]));
    (!C || a.status !== v.status || a.active !== v.active || (v.modules || []).some((b) => _.get(b.component) !== b.status)) && ((v.modules || []).some((b) => b.status === "installed" && _.get(b.component) !== "installed") && (N("kickside:modules-changed"), N("kickside:nav-changed")), N(k));
  }
  async function c() {
    s && clearTimeout(s), s = void 0;
    try {
      const a = await e.installRunStatus();
      if (l) return;
      const v = r.value;
      r.value = a, o.value = "", f(v, a);
    } catch (a) {
      if (l) return;
      o.value = n(a, "Could not read the module installs.");
    }
    !l && r.value?.status === "running" && r.value.active === !0 && (s = setTimeout(c, x));
  }
  async function y(a) {
    if (i.value || m.value || !a.length) return;
    i.value = !0, o.value = "";
    let v = "", C = !1;
    try {
      await e.startInstallRun(a);
    } catch (_) {
      v = n(_, "Could not start the install."), C = _ instanceof h && _.code === "INSTALL_RUN_ACTIVE";
    } finally {
      i.value = !1;
    }
    await c(), N(k), v && !(C && r.value?.status === "running") && (o.value = v);
  }
  function R() {
    return y(S.value.map((a) => ({ component: a.component })));
  }
  function L() {
    return y(p.value.filter((a) => a.status === "pending" || a.status === "installing").map((a) => ({ component: a.component })));
  }
  function w() {
    D.navigate("/system/modules");
  }
  return O(() => {
    l = !0, s && clearTimeout(s);
  }), { run: r, rows: p, failed: S, completed: d, running: m, interrupted: $, starting: i, error: o, refresh: c, start: y, retry: R, resume: L, openModules: w };
}
const A = "registry:v1:", H = 3e4, W = 250;
function Ee(e) {
  const t = /* @__PURE__ */ new Set();
  for (const n of e) {
    if (n.name !== "required_setup" && n.short_name !== "required_setup") continue;
    const r = String(n.value ?? "").trim() || String(n.default ?? "").trim(), i = r.startsWith(A) ? r.slice(A.length) : "";
    if (!/^[A-Za-z0-9_.-]+:[A-Za-z0-9_.-]+$/.test(i))
      throw new h("INVALID_SETUP_DESCRIPTOR", "The module declares an invalid required setup descriptor.");
    t.add(i);
  }
  return [...t];
}
async function Ie(e, t, n = {}) {
  const r = () => {
    if (n.isCurrent && !n.isCurrent())
      throw new h("INSTALL_SUPERSEDED", "Installation is closed or superseded.");
  };
  for (const i of t) {
    r(), n.onPhase?.("Checking required setup…");
    const o = Date.now() + H;
    let s;
    for (; !s; ) {
      r();
      try {
        const p = await e.requiredSetupStatus(i);
        r(), p.status !== "building" && (s = p);
      } catch (p) {
        if (!(p instanceof h) || p.status !== 404) throw p;
      }
      if (s) break;
      const $ = o - Date.now();
      if ($ <= 0)
        throw new h("SETUP_DESCRIPTOR_NOT_VISIBLE", "Required setup does not become available after installation.");
      await new Promise((p) => setTimeout(p, Math.min(W, $)));
    }
    if (s.success && s.ready && s.status === "ready") continue;
    r(), n.onPhase?.(s.pending_label || "Running required setup…");
    const l = await e.applyRequiredSetup(i);
    if (r(), !l.success || !l.ready || l.status !== "ready")
      throw new h("SETUP_INCOMPLETE", l.error || l.detail || "Required setup fails.", void 0, l);
    n.onPhase?.("Verifying required setup…");
    const m = await e.requiredSetupStatus(i);
    if (r(), !m.success || !m.ready || m.status !== "ready")
      throw new h("SETUP_POSTCONDITION_FAILED", m.error || m.detail || "Required setup fails verification.", void 0, m);
  }
}
export {
  ve as A,
  be as B,
  Ee as C,
  ge as D,
  Ie as E,
  K as F,
  ee as G,
  ne as H,
  te as I,
  h as K,
  B as a,
  ae as b,
  J as c,
  _e as d,
  Ce as e,
  $e as f,
  I as g,
  le as h,
  we as i,
  ue as j,
  ce as k,
  de as l,
  se as m,
  z as n,
  fe as o,
  pe as p,
  Se as q,
  me as r,
  Y as s,
  Fe as t,
  Ne as u,
  oe as v,
  ie as w,
  re as x,
  ye as y,
  he as z
};
//# sourceMappingURL=requiredSetup-BqtrYH78.js.map
