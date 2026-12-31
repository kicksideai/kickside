import { c as K, b as P } from "./wc-runtime-D9o8nEJ7.js";
import { ref as R, computed as E, onBeforeUnmount as x, defineComponent as j, openBlock as D, createElementBlock as U, Fragment as z, createElementVNode as H, toDisplayString as V, unref as W, createCommentVNode as G } from "vue";
import { host as Y } from "@wippy-fe/proxy";
var ce = {
  name: "BaseEditableHolder",
  extends: K,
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
      return n.find(P);
    }
  },
  computed: {
    $filled: function() {
      return P(this.d_value);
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
function T(e) {
  return String(e || "").trim().toLowerCase();
}
function A(e) {
  if (!e) return [];
  const t = /* @__PURE__ */ new Set(), n = (o) => {
    const s = T(o);
    s && t.add(s);
  };
  if (n(e.full_name), n(e.component), n(e.module), e.org && e.name && n(`${e.org}/${e.name}`), typeof e.organization == "string" && e.name && n(`${e.organization}/${e.name}`), e.organization && typeof e.organization == "object" && e.name) {
    const o = e.organization;
    o.slug && n(`${o.slug}/${e.name}`), o.name && n(`${o.name}/${e.name}`);
  }
  e.namespace && e.name && n(`${e.namespace}/${e.name}`);
  const r = T(e.name);
  r.includes("/") && n(r);
  const i = T(e.id);
  return i.includes("/") && n(i), Array.from(t);
}
function fe(e, t) {
  const n = T(t);
  return n ? A(e).includes(n) : !1;
}
function pe(e) {
  return e ? e >= 1e6 ? (e / 1e6).toFixed(1) + "M" : e >= 1e3 ? (e / 1e3).toFixed(1) + "k" : String(e) : "0";
}
function me(e) {
  return e ? e >= 1048576 ? (e / 1048576).toFixed(1) + " MB" : e >= 1024 ? (e / 1024).toFixed(1) + " KB" : e + " B" : "";
}
function he(e) {
  return e?.replace(/[^\s()]+/g, (t) => t.startsWith("LicenseRef-") ? t.slice(11).replace(/-/g, " ") : t) ?? "";
}
const Z = {
  library: "tabler:book-2",
  service: "tabler:server",
  application: "tabler:apps",
  app: "tabler:apps",
  page: "tabler:browser",
  agent: "tabler:robot"
}, O = [261, 200, 24, 142, 330, 174, 12, 220, 280, 50];
function ge(e) {
  const t = String(e.full_name || e.name || e.id || "");
  let n = 0;
  for (let r = 0; r < t.length; r++) n = n * 31 + t.charCodeAt(r) | 0;
  return `hsl(${O[Math.abs(n) % O.length]} 70% 56%)`;
}
function ve(e) {
  return Z[String(e.type || "").toLowerCase()] || "tabler:package";
}
function Q(e) {
  const t = String(e?.type || "").toLowerCase();
  return t === "app" || t === "application";
}
function ye(e) {
  return !(!e || e.deprecated === !0);
}
function _e(e) {
  return String(e?.type || "").toLowerCase() === "library";
}
function v(e) {
  return typeof e == "string" ? e.trim().toLowerCase() : "";
}
function be(e) {
  if (!e) return !1;
  if (e.is_private === !0 || e.private === !0 || (v(e.visibility) || v(e.module_visibility) || v(e.access)) === "private") return !0;
  const n = e.meta && typeof e.meta == "object" ? e.meta : void 0;
  if (!n) return !1;
  if ((v(n.visibility) || v(n.module_visibility) || v(n.access)) === "private") return !0;
  const i = n.hub && typeof n.hub == "object" ? n.hub : void 0;
  return (i ? v(i.visibility) || v(i.module_visibility) || v(i.access) : "") === "private";
}
function M(e) {
  return e.full_name ? e.full_name : e.component ? e.component : e.org && e.name ? `${e.org}/${e.name}` : e.namespace && e.name ? `${e.namespace}/${e.name}` : "";
}
function Se(e) {
  return e.display_name || M(e) || e.id || "—";
}
function $e(e) {
  return String(e.full_name || e.id || M(e));
}
function Ee(e, t) {
  const n = t.trim().toLowerCase();
  return n ? e.filter((r) => {
    const i = (r.display_name || r.name || "").toLowerCase(), o = (r.full_name || "").toLowerCase(), s = (r.description || "").toLowerCase();
    return i.includes(n) || o.includes(n) || s.includes(n);
  }) : e;
}
function we(e, t) {
  const n = [...e];
  return t === "name" ? n.sort((r, i) => String(r.display_name || r.name).localeCompare(String(i.display_name || i.name))) : t === "recent" ? n.sort((r, i) => String(i.update_time || "").localeCompare(String(r.update_time || ""))) : n.sort((r, i) => (i.total_downloads || 0) - (r.total_downloads || 0));
}
function B(e, t) {
  return Q(t(e.component)) ? 0 : String(e.component || "").startsWith("kickside/") ? 1 : 2;
}
function Ie(e, t) {
  return e.slice().sort((n, r) => {
    const i = B(n, t) - B(r, t);
    return i !== 0 ? i : String(n.component || "").localeCompare(String(r.component || ""));
  });
}
function X(e) {
  return typeof e.is_root == "boolean" ? e.is_root : (e.used_by_count || 0) === 0 && (!e.used_by || e.used_by.length === 0);
}
function Ne(e) {
  return X(e) ? "root" : "transitive";
}
function Le(e) {
  const t = (e.used_by || []).filter(Boolean), n = e.used_by_count ?? t.length;
  return n <= 0 ? "" : t.length > 0 ? `used by ${t.join(", ")}` : `used by ${n} root${n === 1 ? "" : "s"}`;
}
function Te(e) {
  const t = e.used_by_count ?? (e.used_by || []).filter(Boolean).length;
  return t > 0 ? `Used by ${t} module${t === 1 ? "" : "s"}` : "";
}
function Ae(e) {
  const t = e.meta?.hub?.resolved_modules?.find((i) => i.name === e.component)?.version;
  if (t) return String(t);
  const n = (e.entries || []).find((i) => i.module === e.component && i.module_version)?.module_version;
  if (n) return String(n);
  const r = String(e.version || "").trim();
  return r === "*" || r === ">=v0.0.0" || r === ">=0.0.0" ? "" : r.replace(/^[>=<~^]+v?/, "");
}
function Ce(e) {
  return (e.parameter_name || e.full_id || e.id || e.name || "").trim();
}
function J(e) {
  return String(e.path || e.module || "").trim();
}
function Fe(e) {
  const t = e.map((o) => ({ ...o, children: [] })), n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
  for (const o of t) {
    const s = J(o);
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
function Re(e, t) {
  const n = [], r = String(t?.currentVersion || "");
  return r && e.version && (!t?.targetModule || e.module === t.targetModule || e.direct) && r !== String(e.version) && n.push({ label: `upgrade from ${r}`, tone: "upgrade" }), e.installed ? n.push({ label: "installed", tone: "installed" }) : e.shared ? n.push({ label: "shared", tone: "shared" }) : n.push({ label: "new", tone: "new" }), n;
}
function Pe(e, t) {
  return e.transitive === !0 || (e.depth || 0) > 0 ? !0 : !!(t && e.module && e.module !== t);
}
function De(e) {
  return String(e.module || e.namespace || "a dependency");
}
function Ue(e) {
  if (!e || typeof e != "object") return [];
  const t = e;
  return Array.isArray(t.required_by) ? t.required_by.map(String).filter(Boolean) : t.required_by && typeof t.required_by == "object" ? Object.values(t.required_by).map(String).filter(Boolean) : typeof t.required_by_text == "string" ? t.required_by_text.split(",").map((n) => n.trim()).filter(Boolean) : [];
}
function Ve(e) {
  if (!e || typeof e != "object") return [];
  const t = e;
  return t.payload?.execution || t.execution || [];
}
function Oe(e) {
  return String(e.step || "").replace(/[._-]+/g, " ").trim() || "step";
}
function Be(e) {
  return !!(e?.authenticated && e.expired !== !0);
}
function ke(e, t = "Something went wrong") {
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
function qe(e) {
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
    // The server cancels a request whose client disconnects, also before the run is recorded. Keepalive holds the
    // request open when the page that sent it is torn down. The endpoint takes at most 16 KiB; keepalive allows 64.
    startInstallRun(t) {
      return u(e.post(
        "/api/v1/hub/install-run",
        { modules: t },
        { adapter: "fetch", fetchOptions: { keepalive: !0 } }
      ));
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
      const i = (Array.isArray(t) ? t : [t]).map((c) => c.trim().toLowerCase()).filter(Boolean);
      if (i.length === 0) return [];
      const o = new Set(i), s = [], l = /* @__PURE__ */ new Set(), m = 50;
      function b(c) {
        const f = A(c)[0] || String(c.full_name || c.id || "").trim().toLowerCase();
        !f || l.has(f) || (l.add(f), s.push(c));
      }
      async function* p(c) {
        for (let f = 1; f <= m; f++) {
          const d = await u(e.get("/api/v1/keeper/hub/browse", {
            params: { ...c, page: f, page_size: n }
          })), y = d.items || [];
          if (yield y, typeof d.total == "number" && f * n >= d.total || y.length < n) return;
        }
      }
      for (const c of i)
        for await (const f of p({ q: c }))
          for (const d of f) {
            const y = (d.keywords || []).map((I) => String(I).trim().toLowerCase()), C = typeof d.org == "string" ? d.org : typeof d.organization == "string" ? d.organization : d.organization?.slug || d.organization?.name || String(d.full_name || "").split("/")[0], F = String(C || "").trim().toLowerCase();
            !y.some((I) => o.has(I)) && !o.has(F) || b(d);
          }
      const w = /* @__PURE__ */ new Set();
      for await (const c of p({ visibility: "private" }))
        for (const f of c) {
          for (const d of A(f)) w.add(d);
          r && b(f);
        }
      for (const c of s)
        A(c).some((f) => w.has(f)) && (c.visibility = "private");
      return s;
    }
  };
}
const k = "kickside:install-run-changed", ee = 2e3;
function L(e) {
  window.dispatchEvent(new CustomEvent(e));
}
function Me(e, t, n) {
  const r = R(null), i = R(!1), o = R("");
  let s, l = !1;
  const m = E(() => r.value?.status === "running" && r.value.active === !0), b = E(() => r.value?.status === "running" && r.value.active === !1), p = E(() => (r.value?.modules || []).map((a) => a.status === "failed" && t.value.has(a.component.toLowerCase()) ? { component: a.component, status: "installed", needsSettings: !1 } : { ...a, needsSettings: a.status === "failed" && a.code === "REQUIREMENTS_MISSING" })), w = E(() => p.value.filter((a) => a.status === "failed")), c = E(() => p.value.filter((a) => a.status === "installed").length);
  function f(a, g) {
    if (a === null) return;
    const N = a.id === g.id, $ = new Map((N ? a.modules || [] : []).map((_) => [_.component, _.status]));
    (!N || a.status !== g.status || a.active !== g.active || (g.modules || []).some((_) => $.get(_.component) !== _.status)) && ((g.modules || []).some((_) => _.status === "installed" && $.get(_.component) !== "installed") && (L("kickside:modules-changed"), L("kickside:nav-changed")), L(k));
  }
  async function d() {
    s && clearTimeout(s), s = void 0;
    try {
      const a = await e.installRunStatus();
      if (l) return;
      const g = r.value;
      r.value = a, o.value = "", f(g, a);
    } catch (a) {
      if (l) return;
      o.value = n(a, "Could not read the module installs.");
    }
    !l && r.value?.status === "running" && r.value.active === !0 && (s = setTimeout(d, ee));
  }
  async function y(a) {
    if (i.value || m.value || !a.length) return;
    i.value = !0, o.value = "";
    let g = "", N = !1;
    try {
      await e.startInstallRun(a);
    } catch ($) {
      g = n($, "Could not start the install."), N = $ instanceof h && $.code === "INSTALL_RUN_ACTIVE";
    } finally {
      i.value = !1;
    }
    await d(), L(k), g && !(N && r.value?.status === "running") && (o.value = g);
  }
  function C() {
    return y(w.value.map((a) => ({ component: a.component })));
  }
  function F() {
    return y(p.value.filter((a) => a.status === "pending" || a.status === "installing").map((a) => ({ component: a.component })));
  }
  function I() {
    Y.navigate("/system/modules");
  }
  return x(() => {
    l = !0, s && clearTimeout(s);
  }), { run: r, rows: p, failed: w, completed: c, running: m, interrupted: b, starting: i, error: o, refresh: d, start: y, retry: C, resume: F, openModules: I };
}
const q = "registry:v1:", te = 3e4, ne = 250;
function Ke(e) {
  const t = /* @__PURE__ */ new Set();
  for (const n of e) {
    if (n.name !== "required_setup" && n.short_name !== "required_setup") continue;
    const r = String(n.value ?? "").trim() || String(n.default ?? "").trim(), i = r.startsWith(q) ? r.slice(q.length) : "";
    if (!/^[A-Za-z0-9_.-]+:[A-Za-z0-9_.-]+$/.test(i))
      throw new h("INVALID_SETUP_DESCRIPTOR", "The module declares an invalid required setup descriptor.");
    t.add(i);
  }
  return [...t];
}
async function xe(e, t, n = {}) {
  const r = () => {
    if (n.isCurrent && !n.isCurrent())
      throw new h("INSTALL_SUPERSEDED", "Installation is closed or superseded.");
  };
  for (const i of t) {
    r(), n.onPhase?.("Checking required setup…");
    const o = Date.now() + te;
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
      const b = o - Date.now();
      if (b <= 0)
        throw new h("SETUP_DESCRIPTOR_NOT_VISIBLE", "Required setup does not become available after installation.");
      await new Promise((p) => setTimeout(p, Math.min(ne, b)));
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
const S = "Installed, but its setup did not finish.", re = {
  MIGRATIONS_FAILED: "Installation failed while updating the database.",
  MIGRATION_SELECTION_STALE: "Installation failed because the database changed.",
  BOOTLOADERS_FAILED: "Installation failed while the module was starting.",
  ROLLBACK_FAILED: "Installation failed and was not fully undone.",
  PRE_APPLY_VALIDATION_FAILED: "The module did not pass the install checks.",
  REQUIREMENTS_MISSING: "The module needs settings first.",
  CONFLICT: "The module conflicts with an installed module.",
  CONSUMER_USE_BROKEN: "Another module does not work with this version.",
  INSTALL_PLAN_FAILED: "The install could not be planned.",
  INSTALL_PLAN_INVALID: "The install could not be planned.",
  INVENTORY_FAILED: "The installed modules could not be read.",
  UNAVAILABLE: "The installer did not answer in time.",
  TIMEOUT: "The installer did not answer in time.",
  KEEPER_UNAVAILABLE: "The installer did not answer in time.",
  INSTALLER_UNAVAILABLE: "The installer could not start.",
  INSTALL_INTERRUPTED: "The install stopped before this module finished.",
  RUN_INTERRUPTED: "The install stopped before this module finished.",
  INVALID_APPLIED_PLAN: S,
  INVALID_SETUP_DESCRIPTOR: S,
  SETUP_STATUS_FAILED: S,
  SETUP_STATUS_INVALID: S,
  SETUP_BUILD_STALLED: S,
  SETUP_APPLY_FAILED: S,
  SETUP_APPLY_UNCERTAIN: S
};
function ie(e) {
  return e && re[e] || "Installation failed.";
}
const oe = { class: "km-first-boot-reason" }, se = ["title"], je = /* @__PURE__ */ j({
  __name: "InstallFailure",
  props: {
    code: {},
    detail: {},
    missing: {}
  },
  setup(e) {
    const t = e, n = E(() => t.missing?.length ? t.missing.join(", ") : t.detail || "");
    return (r, i) => (D(), U(z, null, [
      H("span", oe, V(W(ie)(e.code)), 1),
      n.value ? (D(), U("span", {
        key: 0,
        class: "km-first-boot-detail kx-cut",
        title: n.value
      }, V(n.value), 9, se)) : G("", !0)
    ], 64));
  }
});
export {
  Pe as A,
  Ce as B,
  Fe as C,
  De as D,
  Ke as E,
  Re as F,
  xe as G,
  Q as H,
  pe as I,
  he as J,
  h as K,
  me as L,
  je as _,
  M as a,
  Se as b,
  fe as c,
  Ve as d,
  ke as e,
  Ue as f,
  A as g,
  Ee as h,
  Be as i,
  _e as j,
  $e as k,
  we as l,
  be as m,
  Ie as n,
  X as o,
  Ne as p,
  Le as q,
  Ae as r,
  ce as s,
  Oe as t,
  Me as u,
  qe as v,
  ye as w,
  Te as x,
  ve as y,
  ge as z
};
//# sourceMappingURL=InstallFailure.vue_vue_type_script_setup_true_lang-ejYAVS06.js.map
