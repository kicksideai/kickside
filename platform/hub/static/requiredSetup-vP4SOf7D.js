import { s as P, a as V, d as S } from "./wc-runtime-AD174tJY.js";
import { openBlock as T, createElementBlock as q, mergeProps as B, createElementVNode as O } from "vue";
var k = {
  name: "ChevronRightIcon",
  extends: P
};
function M(e) {
  return x(e) || j(e) || D(e) || R();
}
function R() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function D(e, t) {
  if (e) {
    if (typeof e == "string") return _(e, t);
    var r = {}.toString.call(e).slice(8, -1);
    return r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set" ? Array.from(e) : r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? _(e, t) : void 0;
  }
}
function j(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function x(e) {
  if (Array.isArray(e)) return _(e);
}
function _(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function K(e, t, r, n, i, o) {
  return T(), q("svg", B({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), M(t[0] || (t[0] = [O("path", {
    d: "M4.38708 13C4.28408 13.0005 4.18203 12.9804 4.08691 12.9409C3.99178 12.9014 3.9055 12.8433 3.83313 12.7701C3.68634 12.6231 3.60388 12.4238 3.60388 12.2161C3.60388 12.0084 3.68634 11.8091 3.83313 11.6622L8.50507 6.99022L3.83313 2.31827C3.69467 2.16968 3.61928 1.97313 3.62287 1.77005C3.62645 1.56698 3.70872 1.37322 3.85234 1.22959C3.99596 1.08597 4.18972 1.00371 4.3928 1.00012C4.59588 0.996539 4.79242 1.07192 4.94102 1.21039L10.1669 6.43628C10.3137 6.58325 10.3962 6.78249 10.3962 6.99022C10.3962 7.19795 10.3137 7.39718 10.1669 7.54416L4.94102 12.7701C4.86865 12.8433 4.78237 12.9014 4.68724 12.9409C4.59212 12.9804 4.49007 13.0005 4.38708 13Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
k.render = K;
var Q = {
  name: "BaseEditableHolder",
  extends: V,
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
        var r, n;
        this.formField = ((r = this.$pcForm) === null || r === void 0 || (n = r.register) === null || n === void 0 ? void 0 : n.call(r, t, this.$formControl)) || {};
      }
    },
    $formControl: {
      immediate: !0,
      handler: function(t) {
        var r, n;
        this.formField = ((r = this.$pcForm) === null || r === void 0 || (n = r.register) === null || n === void 0 ? void 0 : n.call(r, this.$formName, t)) || {};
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
        var r;
        (r = this.$pcForm) !== null && r !== void 0 && r.getFieldState(this.$formName) && t !== this.d_value && (this.d_value = t);
      }
    }
  },
  formField: {},
  methods: {
    writeValue: function(t, r) {
      var n, i;
      this.controlled && (this.d_value = t, this.$emit("update:modelValue", t)), this.$emit("value-change", t), (n = (i = this.formField).onChange) === null || n === void 0 || n.call(i, {
        originalEvent: r,
        value: t
      });
    },
    // @todo move to @primeuix/utils
    findNonEmpty: function() {
      for (var t = arguments.length, r = new Array(t), n = 0; n < t; n++)
        r[n] = arguments[n];
      return r.find(S);
    }
  },
  computed: {
    $filled: function() {
      return S(this.d_value);
    },
    $invalid: function() {
      var t, r;
      return !this.$formNovalidate && this.findNonEmpty(this.invalid, (t = this.$pcFormField) === null || t === void 0 || (t = t.$field) === null || t === void 0 ? void 0 : t.invalid, (r = this.$pcForm) === null || r === void 0 || (r = r.getFieldState(this.$formName)) === null || r === void 0 ? void 0 : r.invalid);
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
      var t, r;
      return this.findNonEmpty(this.d_value, (t = this.$pcFormField) === null || t === void 0 ? void 0 : t.initialValue, (r = this.$pcForm) === null || r === void 0 || (r = r.initialValues) === null || r === void 0 ? void 0 : r[this.$formName]);
    },
    $formValue: function() {
      var t, r;
      return this.findNonEmpty((t = this.$pcFormField) === null || t === void 0 || (t = t.$field) === null || t === void 0 ? void 0 : t.value, (r = this.$pcForm) === null || r === void 0 || (r = r.getFieldState(this.$formName)) === null || r === void 0 ? void 0 : r.value);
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
function v(e) {
  return String(e || "").trim().toLowerCase();
}
function b(e) {
  if (!e) return [];
  const t = /* @__PURE__ */ new Set(), r = (o) => {
    const a = v(o);
    a && t.add(a);
  };
  if (r(e.full_name), r(e.component), r(e.module), e.org && e.name && r(`${e.org}/${e.name}`), typeof e.organization == "string" && e.name && r(`${e.organization}/${e.name}`), e.organization && typeof e.organization == "object" && e.name) {
    const o = e.organization;
    o.slug && r(`${o.slug}/${e.name}`), o.name && r(`${o.name}/${e.name}`);
  }
  e.namespace && e.name && r(`${e.namespace}/${e.name}`);
  const n = v(e.name);
  n.includes("/") && r(n);
  const i = v(e.id);
  return i.includes("/") && r(i), Array.from(t);
}
function ee(e, t) {
  const r = v(t);
  return r ? b(e).includes(r) : !1;
}
function te(e) {
  return e ? e >= 1e6 ? (e / 1e6).toFixed(1) + "M" : e >= 1e3 ? (e / 1e3).toFixed(1) + "k" : String(e) : "0";
}
function re(e) {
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
}, C = [261, 200, 24, 142, 330, 174, 12, 220, 280, 50];
function ie(e) {
  const t = String(e.full_name || e.name || e.id || "");
  let r = 0;
  for (let n = 0; n < t.length; n++) r = r * 31 + t.charCodeAt(n) | 0;
  return `hsl(${C[Math.abs(r) % C.length]} 70% 56%)`;
}
function oe(e) {
  return U[String(e.type || "").toLowerCase()] || "tabler:package";
}
function z(e) {
  const t = String(e?.type || "").toLowerCase();
  return t === "app" || t === "application";
}
function ae(e) {
  return !(!e || e.deprecated === !0);
}
function h(e) {
  return typeof e == "string" ? e.trim().toLowerCase() : "";
}
function se(e) {
  if (!e) return !1;
  if (e.is_private === !0 || e.private === !0 || (h(e.visibility) || h(e.module_visibility) || h(e.access)) === "private") return !0;
  const r = e.meta && typeof e.meta == "object" ? e.meta : void 0;
  if (!r) return !1;
  if ((h(r.visibility) || h(r.module_visibility) || h(r.access)) === "private") return !0;
  const i = r.hub && typeof r.hub == "object" ? r.hub : void 0;
  return (i ? h(i.visibility) || h(i.module_visibility) || h(i.access) : "") === "private";
}
function E(e) {
  return e.full_name ? e.full_name : e.component ? e.component : e.org && e.name ? `${e.org}/${e.name}` : e.namespace && e.name ? `${e.namespace}/${e.name}` : "";
}
function ue(e) {
  return e.display_name || E(e) || e.id || "—";
}
function le(e) {
  return String(e.full_name || e.id || E(e));
}
function de(e, t) {
  const r = t.trim().toLowerCase();
  return r ? e.filter((n) => {
    const i = (n.display_name || n.name || "").toLowerCase(), o = (n.full_name || "").toLowerCase(), a = (n.description || "").toLowerCase();
    return i.includes(r) || o.includes(r) || a.includes(r);
  }) : e;
}
function ce(e, t) {
  const r = [...e];
  return t === "name" ? r.sort((n, i) => String(n.display_name || n.name).localeCompare(String(i.display_name || i.name))) : t === "recent" ? r.sort((n, i) => String(i.update_time || "").localeCompare(String(n.update_time || ""))) : r.sort((n, i) => (i.total_downloads || 0) - (n.total_downloads || 0));
}
function F(e, t) {
  return z(t(e.component)) ? 0 : String(e.component || "").startsWith("kickside/") ? 1 : 2;
}
function fe(e, t) {
  return e.slice().sort((r, n) => {
    const i = F(r, t) - F(n, t);
    return i !== 0 ? i : String(r.component || "").localeCompare(String(n.component || ""));
  });
}
function H(e) {
  return typeof e.is_root == "boolean" ? e.is_root : (e.used_by_count || 0) === 0 && (!e.used_by || e.used_by.length === 0);
}
function pe(e) {
  return H(e) ? "root" : "transitive";
}
function me(e) {
  const t = (e.used_by || []).filter(Boolean), r = e.used_by_count ?? t.length;
  return r <= 0 ? "" : t.length > 0 ? `used by ${t.join(", ")}` : `used by ${r} root${r === 1 ? "" : "s"}`;
}
function he(e) {
  if (e.installedVersion) return e.installedVersion;
  const t = e.meta?.hub?.resolved_modules?.find((i) => i.name === e.component)?.version;
  if (t) return String(t);
  const r = (e.entries || []).find((i) => i.module === e.component && i.module_version)?.module_version;
  if (r) return String(r);
  const n = String(e.version || "").trim();
  return n === "*" || n === ">=v0.0.0" || n === ">=0.0.0" ? "" : n.replace(/^[>=<~^]+v?/, "");
}
function ge(e) {
  return (e.parameter_name || e.full_id || e.id || e.name || "").trim();
}
function W(e) {
  return String(e.path || e.module || "").trim();
}
function ye(e) {
  const t = e.map((o) => ({ ...o, children: [] })), r = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map();
  for (const o of t) {
    const a = W(o);
    a && r.set(a, o);
    const u = n.get(o.module) || [];
    u.push(o), n.set(o.module, u);
  }
  const i = [];
  for (const o of t) {
    let a;
    const u = String(o.parent || "").trim();
    if (u && (a = r.get(u) || n.get(u)?.[0]), !a && o.path && o.path.includes("/")) {
      const m = o.path.lastIndexOf("/");
      a = r.get(o.path.slice(0, m));
    }
    a && a !== o ? a.children.push(o) : i.push(o);
  }
  return i;
}
function ve(e, t) {
  const r = [], n = String(t?.currentVersion || "");
  return n && e.version && (!t?.targetModule || e.module === t.targetModule || e.direct) && n !== String(e.version) && r.push({ label: `upgrade from ${n}`, tone: "upgrade" }), e.installed ? r.push({ label: "installed", tone: "installed" }) : e.shared ? r.push({ label: "shared", tone: "shared" }) : r.push({ label: "new", tone: "new" }), r;
}
function be(e, t) {
  return e.transitive === !0 || (e.depth || 0) > 0 ? !0 : !!(t && e.module && e.module !== t);
}
function $e(e) {
  return String(e.module || e.namespace || "a dependency");
}
function _e(e) {
  if (!e || typeof e != "object") return [];
  const t = e;
  return Array.isArray(t.required_by) ? t.required_by.map(String).filter(Boolean) : t.required_by && typeof t.required_by == "object" ? Object.values(t.required_by).map(String).filter(Boolean) : typeof t.required_by_text == "string" ? t.required_by_text.split(",").map((r) => r.trim()).filter(Boolean) : [];
}
function we(e) {
  if (!e || typeof e != "object") return [];
  const t = e;
  return t.payload?.execution || t.execution || [];
}
function Se(e) {
  return String(e.step || "").replace(/[._-]+/g, " ").trim() || "step";
}
function Ce(e) {
  return !!(e?.authenticated && e.expired !== !0);
}
function Fe(e, t = "Something went wrong") {
  if (e instanceof Error) return e.message;
  if (typeof e == "string") return e;
  if (e && typeof e == "object") {
    const r = e;
    return r.response?.data?.error || r.message || t;
  }
  return t;
}
class f extends Error {
  code;
  status;
  details;
  constructor(t, r, n, i) {
    super(r), this.name = "KeeperHubError", this.code = t, this.status = n, this.details = i;
  }
}
function s(e) {
  return e.then(({ data: t, status: r }) => {
    if (!t || typeof t != "object")
      throw new f("UNKNOWN", "empty or malformed response body", r);
    if (t.success === !1) {
      const i = t;
      throw new f(i.code || "UNKNOWN", i.error || "request failed", r, i.details);
    }
    return t;
  }).catch((t) => {
    if (t instanceof f) throw t;
    const r = t, n = r?.response?.data;
    if (n && n.success === !1)
      throw new f(n.code || "UNKNOWN", n.error || "request failed", r.response?.status, n.details);
    const i = r?.response?.status, o = t instanceof Error && t.message || "network error";
    throw new f(i === 401 ? "UNAUTHORIZED" : i === 403 ? "FORBIDDEN" : "NETWORK", o, i);
  });
}
function Ne(e) {
  return {
    securityProjectionStatus() {
      return s(e.get("/api/v1/security/projection"));
    },
    listDependencies(t) {
      const r = {};
      return t?.component && (r.component = t.component), t?.includeEntries === !1 && (r.entries = "0"), t?.includeMigrations === !1 && (r.migrations = "0"), s(e.get("/api/v1/keeper/hub/dependencies", { params: r }));
    },
    browseModules(t) {
      const r = {};
      return t?.query && (r.q = t.query), t?.page && (r.page = t.page), t?.pageSize && (r.page_size = t.pageSize), t?.visibility && (r.visibility = t.visibility), t?.type && (r.type = t.type), t?.sort && (r.sort = t.sort), s(e.get("/api/v1/keeper/hub/browse", { params: r }));
    },
    listVersions(t) {
      return s(e.get("/api/v1/keeper/hub/versions", { params: { module: t } }));
    },
    getReadme(t, r) {
      const n = { module: t };
      return r && (n.version = r), s(e.get("/api/v1/keeper/hub/readme", { params: n }));
    },
    listMigrations(t) {
      const r = {};
      return t && (r.component = t), s(e.get("/api/v1/keeper/hub/migrations", { params: r }));
    },
    planInstall(t) {
      return s(e.post("/api/v1/keeper/hub/dependencies/plan", t));
    },
    planBatchInstall(t) {
      return s(e.post("/api/v1/keeper/hub/dependencies/plan", t));
    },
    install(t) {
      return s(e.post("/api/v1/keeper/hub/dependencies/install", t));
    },
    uninstall(t) {
      return s(e.post("/api/v1/keeper/hub/dependencies/uninstall", t));
    },
    runMigrations(t) {
      return s(e.post("/api/v1/keeper/hub/migrations/run", t));
    },
    requiredSetupStatus(t) {
      return s(e.get("/api/v1/hub/required-setup", { params: { descriptor: t } }));
    },
    async installedRequiredSetups() {
      const t = await s(e.get("/api/v1/hub/required-setups"));
      if (!Array.isArray(t.setups)) throw new f("UNKNOWN", "The required setup list is malformed.");
      return t.setups;
    },
    firstBootStatus() {
      return s(e.get("/api/v1/hub/first-boot"));
    },
    applyRequiredSetup(t) {
      return s(e.post("/api/v1/hub/required-setup", { descriptor: t }));
    },
    scan(t) {
      return s(e.post("/api/v1/keeper/hub/scan", t));
    },
    // ── Hub token (manual, native hub.auth seam, admin-set) ──────────────
    authStatus() {
      return s(e.get("/api/v1/hub/auth"));
    },
    authenticate(t) {
      return s(e.post("/api/v1/hub/auth", { token: t }));
    },
    logout() {
      return s(e.delete("/api/v1/hub/auth"));
    },
    async fetchAllByKeyword(t, r = 100, n = !1) {
      const i = (Array.isArray(t) ? t : [t]).map((l) => l.trim().toLowerCase()).filter(Boolean);
      if (i.length === 0) return [];
      const o = new Set(i), a = [], u = /* @__PURE__ */ new Set(), m = 50;
      function g(l) {
        const d = b(l)[0] || String(l.full_name || l.id || "").trim().toLowerCase();
        !d || u.has(d) || (u.add(d), a.push(l));
      }
      async function* p(l) {
        for (let d = 1; d <= m; d++) {
          const c = await s(e.get("/api/v1/keeper/hub/browse", {
            params: { ...l, page: d, page_size: r }
          })), y = c.items || [];
          if (yield y, typeof c.total == "number" && d * r >= c.total || y.length < r) return;
        }
      }
      for (const l of i)
        for await (const d of p({ q: l }))
          for (const c of d) {
            const y = (c.keywords || []).map(($) => String($).trim().toLowerCase()), A = typeof c.org == "string" ? c.org : typeof c.organization == "string" ? c.organization : c.organization?.slug || c.organization?.name || String(c.full_name || "").split("/")[0], L = String(A || "").trim().toLowerCase();
            !y.some(($) => o.has($)) && !o.has(L) || g(c);
          }
      const w = /* @__PURE__ */ new Set();
      for await (const l of p({ visibility: "private" }))
        for (const d of l) {
          for (const c of b(d)) w.add(c);
          n && g(d);
        }
      for (const l of a)
        b(l).some((d) => w.has(d)) && (l.visibility = "private");
      return a;
    }
  };
}
function I(e) {
  const t = Array.from(/* @__PURE__ */ new Set([
    ...e.missing_requirements || [],
    ...(e.requirements || []).filter((n) => n.missing).map((n) => n.full_id || n.parameter_name || n.name || "unknown requirement")
  ])), r = (e.requirements || []).filter((n) => n.invalid).map((n) => `${n.id || n.parameter_name}: ${n.invalid_reason || "invalid value"}`);
  return t.length || r.length ? [
    t.length ? `Missing required settings: ${t.join(", ")}` : "",
    r.length ? `Invalid settings: ${r.join(", ")}` : ""
  ].filter(Boolean).join(". ") : e.applicable === !0 ? null : "Install plan cannot be applied";
}
function Z(e) {
  for (const t of e.plans || []) {
    const r = I(t);
    if (r) return r;
  }
  return e.applicable === !0 ? null : "Install plan cannot be applied";
}
async function Ee(e, t, r = !1) {
  const n = "plans" in t ? Z(t) : I(t);
  if (n) throw new f("PLAN_NOT_APPLICABLE", n);
  const i = t.install_payload;
  if (!i) throw new f("INSTALL_PAYLOAD_MISSING", "Install plan returned no install payload");
  const o = await e.install(r ? { ...i, dry_run: !0 } : i);
  if (o.success !== !0)
    throw new f("INSTALL_INCOMPLETE", "Keeper does not confirm a successful install.", void 0, o);
  return o;
}
function Ie(e) {
  return e ? Array.isArray(e) ? e : Object.entries(e).map(([t, r]) => ({
    name: t,
    value: r
  })) : [];
}
const N = "registry:v1:", G = 3e4, X = 250;
function Ae(e) {
  const t = /* @__PURE__ */ new Set();
  for (const r of e) {
    if (r.name !== "required_setup" && r.short_name !== "required_setup") continue;
    const n = String(r.value ?? "").trim() || String(r.default ?? "").trim(), i = n.startsWith(N) ? n.slice(N.length) : "";
    if (!/^[A-Za-z0-9_.-]+:[A-Za-z0-9_.-]+$/.test(i))
      throw new f("INVALID_SETUP_DESCRIPTOR", "The module declares an invalid required setup descriptor.");
    t.add(i);
  }
  return [...t];
}
async function Le(e, t, r = {}) {
  const n = () => {
    if (r.isCurrent && !r.isCurrent())
      throw new f("INSTALL_SUPERSEDED", "Installation is closed or superseded.");
  };
  for (const i of t) {
    n(), r.onPhase?.("Checking required setup…");
    const o = Date.now() + G;
    let a;
    for (; !a; ) {
      n();
      try {
        const p = await e.requiredSetupStatus(i);
        n(), p.status !== "building" && (a = p);
      } catch (p) {
        if (!(p instanceof f) || p.status !== 404) throw p;
      }
      if (a) break;
      const g = o - Date.now();
      if (g <= 0)
        throw new f("SETUP_DESCRIPTOR_NOT_VISIBLE", "Required setup does not become available after installation.");
      await new Promise((p) => setTimeout(p, Math.min(X, g)));
    }
    if (a.success && a.ready && a.status === "ready") continue;
    n(), r.onPhase?.(a.pending_label || "Running required setup…");
    const u = await e.applyRequiredSetup(i);
    if (n(), !u.success || !u.ready || u.status !== "ready")
      throw new f("SETUP_INCOMPLETE", u.error || u.detail || "Required setup fails.", void 0, u);
    r.onPhase?.("Verifying required setup…");
    const m = await e.requiredSetupStatus(i);
    if (n(), !m.success || !m.ready || m.status !== "ready")
      throw new f("SETUP_POSTCONDITION_FAILED", m.error || m.detail || "Required setup fails verification.", void 0, m);
  }
}
export {
  ae as A,
  be as B,
  ge as C,
  ye as D,
  $e as E,
  Ae as F,
  ve as G,
  Le as H,
  z as I,
  te as J,
  f as K,
  ne as L,
  re as M,
  Q as a,
  E as b,
  ue as c,
  ee as d,
  _e as e,
  Fe as f,
  we as g,
  I as h,
  Ee as i,
  Ce as j,
  b as k,
  de as l,
  se as m,
  le as n,
  ce as o,
  Ie as p,
  fe as q,
  he as r,
  k as s,
  H as t,
  pe as u,
  me as v,
  Se as w,
  oe as x,
  ie as y,
  Ne as z
};
//# sourceMappingURL=requiredSetup-vP4SOf7D.js.map
