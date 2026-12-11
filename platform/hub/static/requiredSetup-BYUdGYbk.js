function h(e) {
  return String(e || "").trim().toLowerCase();
}
function _(e) {
  if (!e) return [];
  const t = /* @__PURE__ */ new Set(), n = (s) => {
    const o = h(s);
    o && t.add(o);
  };
  if (n(e.full_name), n(e.component), n(e.module), e.org && e.name && n(`${e.org}/${e.name}`), typeof e.organization == "string" && e.name && n(`${e.organization}/${e.name}`), e.organization && typeof e.organization == "object" && e.name) {
    const s = e.organization;
    s.slug && n(`${s.slug}/${e.name}`), s.name && n(`${s.name}/${e.name}`);
  }
  e.namespace && e.name && n(`${e.namespace}/${e.name}`);
  const r = h(e.name);
  r.includes("/") && n(r);
  const i = h(e.id);
  return i.includes("/") && n(i), Array.from(t);
}
function O(e, t) {
  const n = h(t);
  return n ? _(e).includes(n) : !1;
}
function $(e) {
  return e ? e >= 1e6 ? (e / 1e6).toFixed(1) + "M" : e >= 1e3 ? (e / 1e3).toFixed(1) + "k" : String(e) : "0";
}
function D(e) {
  return e ? e >= 1048576 ? (e / 1048576).toFixed(1) + " MB" : e >= 1024 ? (e / 1024).toFixed(1) + " KB" : e + " B" : "";
}
function K(e) {
  return e?.replace(/[^\s()]+/g, (t) => t.startsWith("LicenseRef-") ? t.slice(11).replace(/-/g, " ") : t) ?? "";
}
const N = {
  library: "tabler:book-2",
  service: "tabler:server",
  application: "tabler:apps",
  app: "tabler:apps",
  page: "tabler:browser",
  agent: "tabler:robot"
}, w = [261, 200, 24, 142, 330, 174, 12, 220, 280, 50];
function j(e) {
  const t = String(e.full_name || e.name || e.id || "");
  let n = 0;
  for (let r = 0; r < t.length; r++) n = n * 31 + t.charCodeAt(r) | 0;
  return `hsl(${w[Math.abs(n) % w.length]} 70% 56%)`;
}
function x(e) {
  return N[String(e.type || "").toLowerCase()] || "tabler:package";
}
function P(e) {
  const t = String(e?.type || "").toLowerCase();
  return t === "app" || t === "application";
}
function U(e) {
  return !(!e || e.deprecated === !0);
}
function m(e) {
  return typeof e == "string" ? e.trim().toLowerCase() : "";
}
function z(e) {
  if (!e) return !1;
  if (e.is_private === !0 || e.private === !0 || (m(e.visibility) || m(e.module_visibility) || m(e.access)) === "private") return !0;
  const n = e.meta && typeof e.meta == "object" ? e.meta : void 0;
  if (!n) return !1;
  if ((m(n.visibility) || m(n.module_visibility) || m(n.access)) === "private") return !0;
  const i = n.hub && typeof n.hub == "object" ? n.hub : void 0;
  return (i ? m(i.visibility) || m(i.module_visibility) || m(i.access) : "") === "private";
}
function L(e) {
  return e.full_name ? e.full_name : e.component ? e.component : e.org && e.name ? `${e.org}/${e.name}` : e.namespace && e.name ? `${e.namespace}/${e.name}` : "";
}
function V(e) {
  return e.display_name || L(e) || e.id || "—";
}
function F(e) {
  return String(e.full_name || e.id || L(e));
}
function W(e, t) {
  const n = t.trim().toLowerCase();
  return n ? e.filter((r) => {
    const i = (r.display_name || r.name || "").toLowerCase(), s = (r.full_name || "").toLowerCase(), o = (r.description || "").toLowerCase();
    return i.includes(n) || s.includes(n) || o.includes(n);
  }) : e;
}
function H(e, t) {
  const n = [...e];
  return t === "name" ? n.sort((r, i) => String(r.display_name || r.name).localeCompare(String(i.display_name || i.name))) : t === "recent" ? n.sort((r, i) => String(i.update_time || "").localeCompare(String(r.update_time || ""))) : n.sort((r, i) => (i.total_downloads || 0) - (r.total_downloads || 0));
}
function C(e, t) {
  return P(t(e.component)) ? 0 : String(e.component || "").startsWith("kickside/") ? 1 : 2;
}
function G(e, t) {
  return e.slice().sort((n, r) => {
    const i = C(n, t) - C(r, t);
    return i !== 0 ? i : String(n.component || "").localeCompare(String(r.component || ""));
  });
}
function T(e) {
  return typeof e.is_root == "boolean" ? e.is_root : (e.used_by_count || 0) === 0 && (!e.used_by || e.used_by.length === 0);
}
function Z(e) {
  return T(e) ? "root" : "transitive";
}
function X(e) {
  const t = (e.used_by || []).filter(Boolean), n = e.used_by_count ?? t.length;
  return n <= 0 ? "" : t.length > 0 ? `used by ${t.join(", ")}` : `used by ${n} root${n === 1 ? "" : "s"}`;
}
function Y(e) {
  const t = e.meta?.hub?.resolved_modules?.find((i) => i.name === e.component)?.version;
  if (t) return String(t);
  const n = (e.entries || []).find((i) => i.module === e.component && i.module_version)?.module_version;
  if (n) return String(n);
  const r = String(e.version || "").trim();
  return r === "*" || r === ">=v0.0.0" || r === ">=0.0.0" ? "" : r.replace(/^[>=<~^]+v?/, "");
}
function J(e) {
  return (e.parameter_name || e.full_id || e.id || e.name || "").trim();
}
function k(e) {
  return String(e.path || e.module || "").trim();
}
function Q(e) {
  const t = e.map((s) => ({ ...s, children: [] })), n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
  for (const s of t) {
    const o = k(s);
    o && n.set(o, s);
    const u = r.get(s.module) || [];
    u.push(s), r.set(s.module, u);
  }
  const i = [];
  for (const s of t) {
    let o;
    const u = String(s.parent || "").trim();
    if (u && (o = n.get(u) || r.get(u)?.[0]), !o && s.path && s.path.includes("/")) {
      const g = s.path.lastIndexOf("/");
      o = n.get(s.path.slice(0, g));
    }
    o && o !== s ? o.children.push(s) : i.push(s);
  }
  return i;
}
function ee(e, t) {
  const n = [], r = String(t?.currentVersion || "");
  return r && e.version && (!t?.targetModule || e.module === t.targetModule || e.direct) && r !== String(e.version) && n.push({ label: `upgrade from ${r}`, tone: "upgrade" }), e.installed ? n.push({ label: "installed", tone: "installed" }) : e.shared ? n.push({ label: "shared", tone: "shared" }) : n.push({ label: "new", tone: "new" }), n;
}
function te(e, t) {
  return e.transitive === !0 || (e.depth || 0) > 0 ? !0 : !!(t && e.module && e.module !== t);
}
function ne(e) {
  return String(e.module || e.namespace || "a dependency");
}
function re(e) {
  if (!e || typeof e != "object") return [];
  const t = e;
  return Array.isArray(t.required_by) ? t.required_by.map(String).filter(Boolean) : t.required_by && typeof t.required_by == "object" ? Object.values(t.required_by).map(String).filter(Boolean) : typeof t.required_by_text == "string" ? t.required_by_text.split(",").map((n) => n.trim()).filter(Boolean) : [];
}
function ie(e) {
  if (!e || typeof e != "object") return [];
  const t = e;
  return t.payload?.execution || t.execution || [];
}
function se(e) {
  return String(e.step || "").replace(/[._-]+/g, " ").trim() || "step";
}
function oe(e) {
  return !!(e?.authenticated && e.expired !== !0);
}
function ae(e, t = "Something went wrong") {
  if (e instanceof Error) return e.message;
  if (typeof e == "string") return e;
  if (e && typeof e == "object") {
    const n = e;
    return n.response?.data?.error || n.message || t;
  }
  return t;
}
class d extends Error {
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
      throw new d("UNKNOWN", "empty or malformed response body", n);
    if (t.success === !1) {
      const i = t;
      throw new d(i.code || "UNKNOWN", i.error || "request failed", n, i.details);
    }
    return t;
  }).catch((t) => {
    if (t instanceof d) throw t;
    const n = t, r = n?.response?.data;
    if (r && r.success === !1)
      throw new d(r.code || "UNKNOWN", r.error || "request failed", n.response?.status, r.details);
    const i = n?.response?.status, s = t instanceof Error && t.message || "network error";
    throw new d(i === 401 ? "UNAUTHORIZED" : i === 403 ? "FORBIDDEN" : "NETWORK", s, i);
  });
}
function ue(e) {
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
      if (!Array.isArray(t.setups)) throw new d("UNKNOWN", "The required setup list is malformed.");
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
      const s = new Set(i), o = [], u = /* @__PURE__ */ new Set(), g = 50;
      function y(l) {
        const c = _(l)[0] || String(l.full_name || l.id || "").trim().toLowerCase();
        !c || u.has(c) || (u.add(c), o.push(l));
      }
      async function* p(l) {
        for (let c = 1; c <= g; c++) {
          const f = await a(e.get("/api/v1/keeper/hub/browse", {
            params: { ...l, page: c, page_size: n }
          })), b = f.items || [];
          if (yield b, typeof f.total == "number" && c * n >= f.total || b.length < n) return;
        }
      }
      for (const l of i)
        for await (const c of p({ q: l }))
          for (const f of c) {
            const b = (f.keywords || []).map((S) => String(S).trim().toLowerCase()), q = typeof f.org == "string" ? f.org : typeof f.organization == "string" ? f.organization : f.organization?.slug || f.organization?.name || String(f.full_name || "").split("/")[0], A = String(q || "").trim().toLowerCase();
            !b.some((S) => s.has(S)) && !s.has(A) || y(f);
          }
      const v = /* @__PURE__ */ new Set();
      for await (const l of p({ visibility: "private" }))
        for (const c of l) {
          for (const f of _(c)) v.add(f);
          r && y(c);
        }
      for (const l of o)
        _(l).some((c) => v.has(c)) && (l.visibility = "private");
      return o;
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
function R(e) {
  for (const t of e.plans || []) {
    const n = E(t);
    if (n) return n;
  }
  return e.applicable === !0 ? null : "Install plan cannot be applied";
}
async function le(e, t, n = !1) {
  const r = "plans" in t ? R(t) : E(t);
  if (r) throw new d("PLAN_NOT_APPLICABLE", r);
  const i = t.install_payload;
  if (!i) throw new d("INSTALL_PAYLOAD_MISSING", "Install plan returned no install payload");
  const s = await e.install(n ? { ...i, dry_run: !0 } : i);
  if (s.success !== !0)
    throw new d("INSTALL_INCOMPLETE", "Keeper does not confirm a successful install.", void 0, s);
  return s;
}
function ce(e) {
  return e ? Array.isArray(e) ? e : Object.entries(e).map(([t, n]) => ({
    name: t,
    value: n
  })) : [];
}
const I = "registry:v1:", B = 3e4, M = 250;
function fe(e) {
  const t = /* @__PURE__ */ new Set();
  for (const n of e) {
    if (n.name !== "required_setup" && n.short_name !== "required_setup") continue;
    const r = String(n.value ?? "").trim() || String(n.default ?? "").trim(), i = r.startsWith(I) ? r.slice(I.length) : "";
    if (!/^[A-Za-z0-9_.-]+:[A-Za-z0-9_.-]+$/.test(i))
      throw new d("INVALID_SETUP_DESCRIPTOR", "The module declares an invalid required setup descriptor.");
    t.add(i);
  }
  return [...t];
}
async function de(e, t, n = {}) {
  const r = () => {
    if (n.isCurrent && !n.isCurrent())
      throw new d("INSTALL_SUPERSEDED", "Installation is closed or superseded.");
  };
  for (const i of t) {
    r(), n.onPhase?.("Checking required setup…");
    const s = Date.now() + B;
    let o;
    for (; !o; ) {
      r();
      try {
        const p = await e.requiredSetupStatus(i);
        r(), p.status !== "building" && (o = p);
      } catch (p) {
        if (!(p instanceof d) || p.status !== 404) throw p;
      }
      if (o) break;
      const y = s - Date.now();
      if (y <= 0)
        throw new d("SETUP_DESCRIPTOR_NOT_VISIBLE", "Required setup does not become available after installation.");
      await new Promise((p) => setTimeout(p, Math.min(M, y)));
    }
    if (o.success && o.ready && o.status === "ready") continue;
    r(), n.onPhase?.(o.pending_label || "Running required setup…");
    const u = await e.applyRequiredSetup(i);
    if (r(), !u.success || !u.ready || u.status !== "ready")
      throw new d("SETUP_INCOMPLETE", u.error || u.detail || "Required setup fails.", void 0, u);
    n.onPhase?.("Verifying required setup…");
    const g = await e.requiredSetupStatus(i);
    if (r(), !g.success || !g.ready || g.status !== "ready")
      throw new d("SETUP_POSTCONDITION_FAILED", g.error || g.detail || "Required setup fails verification.", void 0, g);
  }
}
export {
  J as A,
  Q as B,
  ne as C,
  fe as D,
  ee as E,
  de as F,
  P as G,
  $ as H,
  K as I,
  D as J,
  d as K,
  L as a,
  V as b,
  O as c,
  re as d,
  ae as e,
  ie as f,
  E as g,
  oe as h,
  le as i,
  _ as j,
  W as k,
  F as l,
  z as m,
  G as n,
  T as o,
  ce as p,
  Z as q,
  Y as r,
  H as s,
  X as t,
  se as u,
  x as v,
  j as w,
  ue as x,
  U as y,
  te as z
};
//# sourceMappingURL=requiredSetup-BYUdGYbk.js.map
