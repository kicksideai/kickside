import { ref as z, computed as R, defineComponent as st, onMounted as at, onBeforeUnmount as it, openBlock as b, createElementBlock as v, unref as e, createVNode as A, createElementVNode as n, toDisplayString as p, createCommentVNode as D, Fragment as fe, renderList as ge, createTextVNode as ue, normalizeClass as he, withDirectives as Fe, withKeys as lt, withModifiers as rt, vModelText as Ge, normalizeStyle as Qe } from "vue";
import { Icon as L } from "@iconify/vue";
import { api as Oe } from "@wippy-fe/proxy";
import { A as ct } from "./wc-runtime-Chhe4T5p.js";
import { D as ut, g as dt, i as mt, F as pt, a as te, j as de, m as Ce, b as ne, y as ft, G as bt, w as vt, v as gt, x as ht } from "./requiredSetup-D546yFgi.js";
const yt = () => ct();
function kt({ hub: o, installed: l, installedCount: i, error: s, selectableCandidates: t, candidateKey: a, candidateById: m, queuedLabel: u, profileParameters: y, loadInstalled: f, apiMessage: S }) {
  const g = z([]), h = z(!1), P = z(0), T = z(0), K = z([]), H = /* @__PURE__ */ new Map();
  function J(w) {
    return g.value.some((C) => C.toLowerCase() === a(w));
  }
  function me(w) {
    const C = te(w).trim(), N = C.toLowerCase();
    !C || !m(C) || h.value || (g.value = J(w) ? g.value.filter((x) => x.toLowerCase() !== N) : [...g.value, C], M());
  }
  function ae(w) {
    const C = [...g.value], N = new Set(C.map((x) => x.toLowerCase()));
    for (const x of w) {
      const I = m(x);
      if (!I) continue;
      const E = te(I).trim(), j = E.toLowerCase();
      !E || N.has(j) || (N.add(j), C.push(E));
    }
    g.value = C, M();
  }
  function M() {
    P.value = 0, T.value = 0, K.value = [];
  }
  function F(w, C, N) {
    const x = w.toLowerCase();
    K.value = K.value.map((I) => I.component.toLowerCase() === x ? { ...I, status: C, message: N } : I);
  }
  function q() {
    K.value.length && (K.value = K.value.map((w) => l.value.has(w.component.toLowerCase()) && !H.has(w.component.toLowerCase()) ? { ...w, status: "installed" } : w), P.value = K.value.filter((w) => w.status === "installed").length);
  }
  async function $() {
    if (h.value || !g.value.length) return;
    h.value = !0, s.value = "";
    try {
      if (await f(), q(), w(), !g.value.length) return;
      (!T.value || !K.value.length) && (P.value = 0, T.value = g.value.length, K.value = g.value.map((I) => ({
        component: I,
        label: u(I),
        status: "pending"
      })));
      const C = [...g.value], N = [];
      let x = !1;
      g.value = [];
      for (const I of C) {
        F(I, "installing");
        try {
          const E = I.toLowerCase();
          let j = H.get(E);
          if (!l.value.has(E) || !j) {
            const ie = y(I), W = {
              component: I,
              migration_policy: "up",
              ...ie?.length ? { parameters: ie } : {}
            }, pe = Date.now() + 15e3;
            for (; !(await o.securityProjectionStatus()).current; ) {
              const re = pe - Date.now();
              if (re <= 0) throw new Error("Security permissions do not become current after installation.");
              await new Promise((ce) => setTimeout(ce, Math.min(250, re)));
            }
            const le = await o.planInstall(W);
            j = ut(le.requirements || []);
            const Z = dt(le);
            if (Z) throw new Error(Z);
            j.length && H.set(E, j), await mt(o, le);
          }
          await pt(o, j), H.delete(E);
        } catch (E) {
          const j = S(E, "Install failed.");
          F(I, "failed", j), N.push(I);
          continue;
        }
        F(I, "installed"), i.value++, P.value++, window.dispatchEvent(new CustomEvent("kickside:modules-changed")), window.dispatchEvent(new CustomEvent("kickside:nav-changed"));
        try {
          await f(), q();
        } catch {
          x = !0;
        }
      }
      g.value = N, N.length ? s.value = `${N.length} package${N.length === 1 ? "" : "s"} could not be installed. Review the failed item${N.length === 1 ? "" : "s"} below and retry.` : x && (s.value = "Packages were installed, but the installed-module list could not be refreshed. Refresh the page before continuing.");
    } catch (C) {
      s.value = S(C, "Could not refresh installed modules before starting the queue.");
    } finally {
      h.value = !1;
    }
    function w() {
      const C = new Set(t().map(a));
      g.value = g.value.filter((N, x, I) => {
        const E = N.toLowerCase();
        return (C.has(E) || H.has(E)) && I.findIndex((j) => j.toLowerCase() === E) === x;
      });
    }
  }
  return { queue: g, advancing: h, queueCompleted: P, queueTotal: T, queueLedger: K, toggleQueued: me, addQueued: ae, isQueued: J, resetRunProgress: M, setLedgerStatus: F, reconcileLedgerWithInstalled: q, startQueue: $ };
}
const wt = [
  { id: "connections", label: "Connect services", terms: ["connection", "integration", "oauth", "provider"] },
  { id: "automation", label: "Build automations", terms: ["automation", "workflow", "sync", "webhook"] },
  { id: "knowledge", label: "Give agents knowledge", terms: ["knowledge", "documents", "search", "memory"] },
  { id: "analysis", label: "Analyze data", terms: ["analysis", "data", "statistics", "reporting"] },
  { id: "crm", label: "Manage customer data", terms: ["crm", "contacts", "customers", "sales"] },
  { id: "agents", label: "Add agent capabilities", terms: ["agents", "tools", "skills", "mcp"] }
], je = "kickside", _t = 60, Xe = 100, Ct = 240, St = 8, At = 48, Lt = 80, It = /* @__PURE__ */ new Set([
  "about",
  "and",
  "for",
  "from",
  "into",
  "that",
  "the",
  "this",
  "with",
  "workspace",
  "want",
  "need",
  "make",
  "have",
  "help",
  "use",
  "using",
  "our",
  "your"
]);
function B(o) {
  return typeof o == "string" ? o.trim() : "";
}
function we(o, l) {
  return B(o).slice(0, l);
}
function Pt(o) {
  return o.slice(0, _t).map((l) => ({
    component: te(l).trim(),
    title: we(ne(l), Xe),
    description: we(l.description, Ct),
    keywords: (l.keywords || []).slice(0, St).map((i) => we(String(i), At)).filter(Boolean)
  })).filter((l) => l.component);
}
function Mt(o, l, i) {
  const s = /* @__PURE__ */ new Map();
  for (const u of i) {
    const y = we(ne(u), Xe);
    if (y)
      for (const f of de(u)) s.has(f) || s.set(f, y);
  }
  const t = /* @__PURE__ */ new Map(), a = (u, y, f) => {
    const S = B(u), g = S.toLowerCase();
    if (!S) return;
    const h = s.get(g), P = we(y, 48), T = t.get(g);
    t.set(g, {
      component: S,
      ...h && h.toLowerCase() !== g || T?.title ? { title: h || T?.title } : {},
      ...P || T?.version ? { version: P || T?.version } : {},
      relationship: f === "root" || T?.relationship === "root" ? "root" : "transitive"
    });
  }, m = /* @__PURE__ */ new Set();
  for (const u of o) {
    if (u.installed === !1) {
      for (const y of de(u)) m.add(y);
      continue;
    }
    a(u.component, u.version, u.is_root === !1 ? "transitive" : "root");
  }
  for (const u of l) {
    const y = de({ module: u.name, name: u.name });
    if (u.installed === !1 || y.some((S) => m.has(S))) continue;
    const f = u.used_by_count ?? u.used_by?.length ?? 0;
    u.is_root !== !0 && u.transitive === !0 && f === 0 || a(
      u.name,
      u.version,
      u.is_root === !0 || u.transitive === !1 ? "root" : "transitive"
    );
  }
  return Array.from(t.values()).sort((u, y) => +(u.relationship === "transitive") - +(y.relationship === "transitive") || X(u.component, y.component)).slice(0, Lt);
}
function X(o, l) {
  const i = o.trim().toLowerCase(), s = l.trim().toLowerCase();
  return i < s ? -1 : i > s ? 1 : 0;
}
function _e(o) {
  const l = B(o.org);
  if (l) return l;
  if (typeof o.organization == "string") return o.organization.trim();
  if (o.organization && typeof o.organization == "object") {
    const s = o.organization;
    return B(s.slug) || B(s.name);
  }
  const i = te(o);
  return i.includes("/") ? i.split("/")[0] : "";
}
function Ve(o, l) {
  const i = /* @__PURE__ */ new Set();
  for (const t of o.toLowerCase().match(/[a-z0-9][a-z0-9_-]{2,}/g) || [])
    It.has(t) || i.add(t);
  const s = new Set(Array.from(l, (t) => String(t)));
  for (const t of wt)
    if (s.has(t.id))
      for (const a of t.terms) i.add(a);
  return Array.from(i);
}
function Nt(o) {
  return {
    component: te(o).toLowerCase(),
    title: ne(o).toLowerCase(),
    description: B(o.description).toLowerCase(),
    keywords: new Set((o.keywords || []).map((l) => String(l).trim().toLowerCase()).filter(Boolean))
  };
}
function qt(o, l) {
  if (l.length === 0) return 1;
  const i = Nt(o);
  let s = 0;
  for (const t of l)
    i.keywords.has(t) && (s += 40), i.component.split(/[^a-z0-9]+/).includes(t) ? s += 28 : i.component.includes(t) && (s += 12), i.title.split(/[^a-z0-9]+/).includes(t) ? s += 24 : i.title.includes(t) && (s += 10), i.description.includes(t) && (s += 5);
  return s;
}
function Et(o, l = []) {
  const i = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Set();
  for (const t of o) {
    const a = de(t);
    if (t.installed === !1) {
      for (const m of a) s.add(m);
      continue;
    }
    for (const m of a) i.add(m);
  }
  for (const t of l) {
    if (t.installed === !1) continue;
    const a = de({ module: t.name, name: t.name });
    if (!a.some((m) => s.has(m)))
      for (const m of a) i.add(m);
  }
  return i;
}
function Rt(o, l) {
  const i = /* @__PURE__ */ new Map(), s = o.slice().sort((t, a) => {
    const m = de(t)[0] || "", u = de(a)[0] || "";
    return X(m, u) || Number(Ce(a)) - Number(Ce(t)) || X(_e(t), _e(a)) || X(ne(t), ne(a)) || X(B(t.description), B(a.description)) || X((t.keywords || []).map(String).sort(X).join("\0"), (a.keywords || []).map(String).sort(X).join("\0")) || Ie(a.total_downloads) - Ie(t.total_downloads) || X(B(t.type), B(a.type)) || X(B(t.latest_version), B(a.latest_version)) || X(B(t.id), B(a.id));
  });
  for (const t of s) {
    if (!ft(t) || bt(t)) continue;
    const a = de(t), m = a[0];
    !m || a.some((u) => l.has(u)) || i.has(m) || i.set(m, t);
  }
  return Array.from(i.values());
}
function Ue(o, l, i = 5) {
  if (!Array.isArray(o)) return [];
  const s = /* @__PURE__ */ new Map();
  for (const m of l) {
    const u = String(m || "").trim();
    u && !s.has(u.toLowerCase()) && s.set(u.toLowerCase(), u);
  }
  const t = [], a = /* @__PURE__ */ new Set();
  for (const m of o) {
    if (typeof m != "string") continue;
    const u = m.trim().toLowerCase(), y = s.get(u);
    if (!(!y || a.has(u)) && (a.add(u), t.push(y), t.length >= i))
      break;
  }
  return t;
}
function Tt(o, l = 3) {
  const i = [], s = /* @__PURE__ */ new Set();
  for (const t of o)
    for (const a of t.modules) {
      const m = te(a).trim(), u = m.toLowerCase();
      if (!(!m || s.has(u)) && (s.add(u), i.push(m), i.length >= l))
        return i;
    }
  return i;
}
function Re(o, l) {
  return o.map((i) => ({ module: i, score: qt(i, l) })).filter((i) => l.length === 0 || i.score > 0).sort((i, s) => s.score - i.score || Ie(s.module.total_downloads) - Ie(i.module.total_downloads) || X(ne(i.module), ne(s.module)) || X(te(i.module), te(s.module))).map((i) => i.module);
}
function Ie(o) {
  const l = Number(o);
  return Number.isFinite(l) ? l : 0;
}
function Te(o, l, i) {
  const s = o.filter((f) => !Ce(f)), t = Re(
    s.filter((f) => _e(f).toLowerCase() === je),
    l
  ), a = [];
  t.length && a.push({ id: "official", title: "Recommended by KickSide", modules: t, private: !1 });
  const m = /* @__PURE__ */ new Map(), u = i.slice().sort((f, S) => X(B(f.name), B(S.name)) || X(B(f.display_name), B(S.display_name)));
  for (const f of u) {
    const S = B(f.name).toLowerCase();
    S && !m.has(S) && m.set(S, f);
  }
  for (const [f, S] of Array.from(m.entries()).sort(([g], [h]) => X(g, h))) {
    const g = Re(
      o.filter((h) => Ce(h) && _e(h).toLowerCase() === f),
      l
    );
    g.length && a.push({
      id: `private:${f}`,
      title: `Private modules from ${B(S.display_name) || B(S.name)}`,
      modules: g,
      private: !0
    });
  }
  const y = Re(
    s.filter((f) => _e(f).toLowerCase() !== je),
    l
  );
  return y.length && a.push({ id: "community", title: "Other available modules", modules: y, private: !1 }), a;
}
const Ye = "kickside.hub:onboarding_profile", Ot = 12, zt = 24, $t = 24, xt = /^[a-z0-9][a-z0-9._-]*\/[a-z0-9][a-z0-9._-]*$/i;
function Se(o) {
  return o && typeof o == "object" && !Array.isArray(o) ? o : {};
}
function oe(o, l) {
  return typeof o == "string" ? o.trim().slice(0, l) : "";
}
function be(o, l) {
  const i = o.trim().toLowerCase(), s = l.trim().toLowerCase();
  return i < s ? -1 : i > s ? 1 : 0;
}
function Bt(o) {
  const l = Se(o);
  return { ...Se(l.data), ...l };
}
function Dt(o) {
  if (typeof o == "boolean") return o;
  if (typeof o == "number") return Number.isFinite(o) ? o : null;
  const l = oe(o, 500);
  return l || null;
}
function Kt(o) {
  if (!Array.isArray(o)) return [];
  const l = [], i = /* @__PURE__ */ new Set();
  for (const s of o.slice(0, $t)) {
    const t = Se(s), a = oe(t.name, 200), m = Dt(t.value);
    !a || m === null || i.has(a) || (i.add(a), l.push({ name: a, value: m }));
  }
  return l;
}
function Ft(o) {
  if (!Array.isArray(o)) return [];
  const l = [], i = /* @__PURE__ */ new Set();
  for (const s of o.slice(0, zt)) {
    const t = typeof s == "string" ? { component: s } : Se(s), a = oe(t.component, 200), m = a.toLowerCase();
    if (!xt.test(a) || i.has(m)) continue;
    i.add(m);
    const u = oe(t.title, 100), y = Kt(t.parameters);
    l.push({
      component: a,
      ...u ? { title: u } : {},
      ...y.length ? { parameters: y } : {}
    });
  }
  return l;
}
function Gt(o) {
  if (!Array.isArray(o)) return [];
  const l = [];
  for (const s of o) {
    const t = Bt(s), a = Se(t.meta);
    if (a.type !== Ye || a.private === !0 || t.enabled === !1) continue;
    const m = oe(t.profile, 80) || oe(t.key, 80) || oe(t.id, 160), u = oe(t.title, 100);
    !m || !u || l.push({
      id: m,
      title: u,
      description: oe(t.description, 280),
      icon: oe(t.icon, 100) || "tabler:packages",
      order: Number.isFinite(Number(t.order)) ? Number(t.order) : 500,
      required: t.required === !0,
      selected: t.selected === !0,
      packages: Ft(t.packages)
    });
  }
  l.sort((s, t) => be(s.id, t.id) || s.order - t.order || be(s.title, t.title) || be(s.description, t.description) || be(s.icon, t.icon) || Number(t.required) - Number(s.required) || Number(t.selected) - Number(s.selected) || be(
    s.packages.map((a) => `${a.component}\0${a.title || ""}\0${JSON.stringify(a.parameters || [])}`).join(""),
    t.packages.map((a) => `${a.component}\0${a.title || ""}\0${JSON.stringify(a.parameters || [])}`).join("")
  ));
  const i = /* @__PURE__ */ new Map();
  for (const s of l) {
    const t = s.id.toLowerCase();
    i.has(t) || i.set(t, s);
  }
  return Array.from(i.values()).sort((s, t) => s.order - t.order || be(s.title, t.title) || be(s.id, t.id)).slice(0, Ot);
}
function Qt(o, l, i) {
  const s = [], t = [], a = [];
  for (const m of o.packages) {
    const u = m.component.toLowerCase();
    l.has(u) ? t.push(m) : i.has(u) ? s.push(m) : a.push(m);
  }
  return { selected: s, installed: t, unavailable: a };
}
function jt({ hub: o, prompt: l, browseQuery: i, initializeProfileSelection: s }) {
  const t = z(!0), a = z(""), m = z(""), u = z([]), y = z(/* @__PURE__ */ new Set()), f = z([]), S = z(/* @__PURE__ */ new Set()), g = z([]), h = z([]), P = z([]), T = z(0), K = R(() => Ve(l.value, /* @__PURE__ */ new Set())), H = R(() => Ve(i.value, /* @__PURE__ */ new Set())), J = R(() => Rt(f.value, S.value)), me = R(() => new Set(J.value.map(W))), ae = R(() => new Set(u.value.flatMap((d) => d.packages.map((k) => k.component.toLowerCase())))), M = R(() => f.value.filter((d) => {
    const k = W(d);
    return me.value.has(k) || ae.value.has(k);
  })), F = R(() => Te(J.value, [], P.value)), q = R(() => Te(J.value, K.value, P.value)), $ = R(() => Te(J.value, H.value, P.value)), w = R(() => $.value.reduce((d, k) => d + k.modules.length, 0)), C = R(() => Mt(
    g.value,
    h.value,
    f.value
  )), N = R(() => new Set(M.value.map(W))), x = R(() => u.value.filter((d) => y.value.has(d.id))), I = R(() => u.value.filter((d) => d.required)), E = R(() => u.value.filter((d) => !d.required)), j = R(() => E.value.filter((d) => y.value.has(d.id)).length);
  function ie(d, k) {
    const _ = d?.response?.data;
    return typeof _?.error == "string" && _.error ? _.error : d instanceof Error && d.message ? d.message : k;
  }
  function W(d) {
    return te(d).toLowerCase();
  }
  function pe(d) {
    const k = d.toLowerCase();
    return M.value.find((_) => W(_) === k) || null;
  }
  function le(d) {
    const k = pe(d);
    return k ? ne(k) : d;
  }
  function Z(d) {
    return d.packages.map((k) => {
      const _ = pe(k.component);
      return _ ? ne(_) : k.component.split("/").pop() || k.component;
    }).join(" · ");
  }
  function re(d) {
    const k = d.toLowerCase();
    for (const _ of x.value) {
      const O = _.packages.find((Y) => Y.component.toLowerCase() === k)?.parameters;
      if (O?.length) return O;
    }
  }
  function ce(d) {
    const k = new Map(f.value.map((_) => [W(_), _]));
    for (const _ of d) {
      const O = W(_);
      O && !k.has(O) && k.set(O, _);
    }
    f.value = Array.from(k.values());
  }
  async function V() {
    const d = await o.listDependencies({ includeEntries: !1, includeMigrations: !1 });
    g.value = d.dependencies || [], h.value = d.modules || [], S.value = Et(
      d.dependencies || [],
      d.modules || []
    );
  }
  async function G(d) {
    P.value = d.authenticated && d.expired !== !0 ? d.orgs || [] : [];
    const k = await Promise.all(P.value.map((_) => String(_.name || "").trim()).filter(Boolean).map((_) => o.fetchAllByKeyword(_).catch(() => [])));
    for (const _ of k) ce(_);
  }
  async function ye() {
    try {
      const { data: d } = await Oe.get("/api/v1/keeper/registry/entries", {
        params: { kind: "registry.entry", "meta.type": Ye, limit: 100 }
      }), k = Array.isArray(d?.entries) ? d.entries : [], _ = await Promise.all(k.map(async (O) => {
        const Y = O && typeof O == "object" && typeof O.id == "string" ? O.id : "";
        if (!Y) return null;
        try {
          const { data: ee } = await Oe.get("/api/v1/keeper/registry/entry", { params: { id: Y } });
          return ee?.entry || null;
        } catch {
          return null;
        }
      }));
      u.value = Gt(_.filter(Boolean)), m.value = u.value.length ? "" : "No capability bundles are declared. You can still choose packages yourself.";
    } catch (d) {
      u.value = [], m.value = ie(d, "Capability bundles could not be loaded. You can still choose packages yourself.");
    }
  }
  async function se() {
    const d = new Set(f.value.map(W)), k = /* @__PURE__ */ new Set();
    for (const O of u.value)
      for (const Y of O.packages) {
        const ee = Y.component.toLowerCase();
        d.has(ee) || k.add(Y.component);
      }
    const _ = await Promise.all(Array.from(k).map((O) => {
      const Y = O.split("/").pop() || O;
      return o.browseModules({ query: Y, pageSize: 100 }).then((ee) => (ee.items || []).filter((ve) => W(ve) === O.toLowerCase())).catch(() => []);
    }));
    for (const O of _) ce(O);
  }
  async function ke() {
    t.value = !0, a.value = "", m.value = "";
    try {
      const [d] = await Promise.all([
        o.fetchAllByKeyword(["kickside", "kickside-plugin"]),
        V(),
        ye()
      ]);
      f.value = [], ce(d);
      const k = await o.authStatus().catch(() => ({ success: !0, authenticated: !1 }));
      await G(k), await se(), s();
    } catch (d) {
      f.value = [], a.value = ie(d, "Could not load module recommendations.");
    } finally {
      t.value = !1;
    }
  }
  function Ae(d) {
    return Qt(d, S.value, N.value);
  }
  function Pe(d) {
    return Ae(d).unavailable.length === 0;
  }
  return {
    loading: t,
    error: a,
    profileError: m,
    prompt: l,
    browseQuery: i,
    profiles: u,
    selectedProfileIds: y,
    candidates: f,
    installed: S,
    installedDependencies: g,
    installedModules: h,
    organizations: P,
    installedCount: T,
    tokens: K,
    browseTokens: H,
    available: J,
    selectableCandidates: M,
    catalogGroups: F,
    matchingGroups: q,
    browseGroups: $,
    browseResultCount: w,
    workspaceComponents: C,
    availableComponentIds: N,
    selectedProfiles: x,
    requiredProfiles: I,
    optionalProfiles: E,
    optionalProfileCount: j,
    apiMessage: ie,
    candidateKey: W,
    candidateById: pe,
    queuedLabel: le,
    profilePackageLabels: Z,
    profileParameters: re,
    mergeCandidates: ce,
    loadInstalled: V,
    loadPrivateOrganizations: G,
    loadProfiles: ye,
    loadProfileCandidates: se,
    load: ke,
    profileSelection: Ae,
    profileUsable: Pe
  };
}
function Vt({ hub: o, emit: l, prompt: i, tokens: s, catalogGroups: t, matchingGroups: a, workspaceComponents: m, mergeCandidates: u, addQueued: y, apiMessage: f, error: S }) {
  const g = z(!1), h = z(null);
  let P = null;
  async function T() {
    if (g.value) return;
    const M = s.value.slice(0, 6);
    if (M.length) {
      g.value = !0, S.value = "";
      try {
        const F = await Promise.all(M.map((w) => o.browseModules({ query: w, pageSize: 100 }).then((C) => C.items || []).catch(() => [])));
        for (const w of F) u(w);
        const q = t.value.flatMap((w) => w.modules), $ = await J(q);
        if ($.status !== "success") {
          h.value = {
            tone: "warning",
            message: $.message || "AI recommendations are unavailable. You can match the live catalog or browse packages."
          };
          return;
        }
        if (!$.ids.length) {
          h.value = { tone: "info", message: "AI did not find a suitable package in the live catalog." };
          return;
        }
        y($.ids), h.value = {
          tone: "success",
          message: `${$.ids.length} package${$.ids.length === 1 ? "" : "s"} added to your selection. Review the list, then install when ready.`
        };
      } catch (F) {
        h.value = { tone: "warning", message: f(F, "AI recommendations are unavailable.") };
      } finally {
        g.value = !1;
      }
    }
  }
  function K() {
    return i.value.trim();
  }
  function H(M, F) {
    if (Array.isArray(M)) return { status: "success", ids: Ue(M, F) };
    if (!M || typeof M != "object") return { status: "error", ids: [], message: "The recommendation service returned an invalid response." };
    const q = M;
    if (q.success === !0) return { status: "success", ids: Ue(q.component_ids, F) };
    const $ = typeof q.error == "string" && q.error.trim() ? q.error.trim() : "AI recommendations are unavailable.";
    return { status: q.code === "MODEL_UNAVAILABLE" ? "unavailable" : "error", ids: [], message: $ };
  }
  async function J(M) {
    const F = Pt(M), q = F.map((w) => w.component);
    if (!q.length) return { status: "error", ids: [], message: "No installable catalog packages are available." };
    P && P.abort();
    const $ = new AbortController();
    return P = $, new Promise((w) => {
      let C = !1, N = !1;
      const x = (E) => {
        C || (C = !0, clearTimeout(I), P === $ && (P = null), w(H(E, q)));
      }, I = setTimeout(() => {
        $.abort(), x({ success: !1, code: "TIMEOUT", error: "AI recommendations timed out." });
      }, 8e3);
      l("instrumentRecommendations", {
        need: K(),
        candidate_ids: [...q],
        candidates: F,
        workspace_context: { configured_components: m.value },
        signal: $.signal,
        accept: () => {
          C || (N = !0);
        },
        respond: x
      }), N || x({ success: !1, code: "MODEL_UNAVAILABLE", error: "No configured AI model is available for this onboarding session." });
    });
  }
  function me() {
    const M = Tt(a.value);
    if (!M.length) {
      h.value = { tone: "info", message: "No catalog packages matched. Try another description or browse packages." };
      return;
    }
    y(M), h.value = {
      tone: "info",
      message: `${M.length} package${M.length === 1 ? "" : "s"} matched from catalog metadata and added to your selection.`
    };
  }
  function ae() {
    P?.abort(), P = null;
  }
  return { searching: g, recommendationNotice: h, recommend: T, matchCatalog: me, abort: ae };
}
const Ut = { class: "obm" }, Xt = {
  key: 0,
  class: "obm-error"
}, Yt = {
  key: 1,
  class: "obm-success"
}, Wt = {
  key: 2,
  class: "obm-note"
}, Ht = {
  key: 3,
  class: "obm-loading"
}, Jt = {
  key: 4,
  class: "obm-profiles",
  "aria-labelledby": "obm-profile-title"
}, Zt = { class: "obm-profile-head" }, en = { key: 0 }, tn = {
  key: 0,
  class: "obm-menu-section"
}, nn = {
  class: "obm-profile-grid",
  "aria-label": "Included capabilities"
}, on = { class: "obm-profile-card required" }, sn = { class: "obm-profile-icon" }, an = { class: "obm-profile-copy" }, ln = { class: "obm-profile-title" }, rn = { class: "obm-profile-description" }, cn = { class: "obm-profile-packages" }, un = {
  key: 0,
  class: "obm-profile-warning"
}, dn = {
  key: 1,
  class: "obm-menu-section"
}, mn = {
  class: "obm-profile-grid",
  "aria-label": "Optional capabilities"
}, pn = ["disabled", "aria-pressed", "onClick"], fn = { class: "obm-profile-icon" }, bn = { class: "obm-profile-copy" }, vn = { class: "obm-profile-title" }, gn = { class: "obm-profile-description" }, hn = { class: "obm-profile-packages" }, yn = {
  key: 0,
  class: "obm-profile-warning"
}, kn = {
  class: "obm-profile-state",
  "aria-hidden": "true"
}, wn = { class: "obm-menu-section obm-custom-section" }, _n = {
  class: "obm-profile-grid obm-custom-grid",
  "aria-label": "More ways to build your setup"
}, Cn = ["disabled"], Sn = { class: "obm-profile-icon" }, An = {
  class: "obm-profile-state",
  "aria-hidden": "true"
}, Ln = ["disabled"], In = { class: "obm-profile-icon" }, Pn = {
  class: "obm-profile-state",
  "aria-hidden": "true"
}, Mn = { class: "obm-custom-head" }, Nn = { key: 0 }, qn = ["aria-busy"], En = { class: "obm-search" }, Rn = ["disabled"], Tn = ["disabled"], On = {
  key: 1,
  class: "obm-browse-search"
}, zn = {
  key: 6,
  class: "obm-groups"
}, $n = { class: "obm-group-head" }, xn = { class: "obm-package-list" }, Bn = { class: "obm-package-icon" }, Dn = { class: "obm-package-body" }, Kn = { class: "obm-package-title" }, Fn = {
  key: 0,
  class: "obm-private"
}, Gn = ["aria-pressed", "aria-label", "disabled", "onClick"], Qn = {
  key: 7,
  class: "obm-empty"
}, jn = { key: 0 }, Vn = {
  key: 8,
  class: "obm-selection",
  "aria-labelledby": "obm-selection-title"
}, Un = { class: "obm-selection-head" }, Xn = {
  class: "obm-selection-items",
  "aria-label": "Packages ready to install"
}, Yn = { class: "obm-selection-action" }, Wn = {
  key: 9,
  class: "obm-queue",
  "aria-labelledby": "obm-install-title",
  "aria-live": "polite"
}, Hn = { class: "obm-queue-head" }, Jn = { id: "obm-install-title" }, Zn = ["aria-valuenow"], eo = {
  class: "obm-queue-items",
  "aria-label": "Selected packages"
}, to = {
  key: 0,
  class: "obm-queue-error"
}, no = { class: "obm-foot" }, oo = ["disabled"], co = /* @__PURE__ */ st({
  __name: "OnboardRecommendations",
  setup(o) {
    const l = yt(), i = ht(Oe), s = z(""), t = z(""), a = z(!1), m = z("recommend"), u = jt({ hub: i, prompt: s, browseQuery: t, initializeProfileSelection: et }), {
      loading: y,
      error: f,
      profileError: S,
      profiles: g,
      selectedProfileIds: h,
      installed: P,
      installedCount: T,
      tokens: K,
      selectableCandidates: H,
      catalogGroups: J,
      matchingGroups: me,
      browseGroups: ae,
      browseResultCount: M,
      workspaceComponents: F,
      selectedProfiles: q,
      requiredProfiles: $,
      optionalProfiles: w,
      optionalProfileCount: C,
      apiMessage: N,
      candidateKey: x,
      candidateById: I,
      queuedLabel: E,
      profilePackageLabels: j,
      profileParameters: ie,
      mergeCandidates: W,
      loadInstalled: pe,
      load: le,
      profileSelection: Z,
      profileUsable: re
    } = u, ce = kt({
      hub: i,
      installed: P,
      installedCount: T,
      error: f,
      selectableCandidates: () => H.value,
      candidateKey: x,
      candidateById: I,
      queuedLabel: E,
      profileParameters: ie,
      loadInstalled: pe,
      apiMessage: N
    }), {
      queue: V,
      advancing: G,
      queueCompleted: ye,
      queueTotal: se,
      queueLedger: ke,
      toggleQueued: Ae,
      addQueued: Pe,
      isQueued: d,
      resetRunProgress: k,
      startQueue: _
    } = ce, O = Vt({
      hub: i,
      emit: l,
      prompt: s,
      tokens: K,
      catalogGroups: J,
      matchingGroups: me,
      workspaceComponents: F,
      mergeCandidates: W,
      addQueued: Pe,
      apiMessage: N,
      error: f
    }), { searching: Y, recommendationNotice: ee, recommend: ve, matchCatalog: ze } = O, $e = R(() => !G.value && V.value.length === 0), Me = R(() => ke.value.some((U) => U.status === "failed")), We = R(() => G.value ? "Installing packages" : Me.value ? "Some packages need attention" : se.value ? "Packages installed" : "Selected packages"), He = R(() => Me.value ? "Retry failed" : "Install selected"), xe = R(() => !y.value && !f.value && $e.value && (a.value || q.value.length > 0)), Ne = R(() => se.value ? Math.round(ye.value / se.value * 100) : 0), Je = R(() => G.value ? "Installation in progress…" : V.value.length ? "Install selected packages first" : q.value.length ? "Continue with this setup ›" : a.value ? T.value ? "Continue ›" : "Continue without installing ›" : "Choose capability bundles");
    function Ze() {
      const U = [], r = /* @__PURE__ */ new Set();
      for (const c of q.value)
        for (const Q of Z(c).selected) {
          const qe = I(Q.component), Ee = qe ? te(qe).trim() : Q.component, Ke = Ee.toLowerCase();
          !Ee || r.has(Ke) || (r.add(Ke), U.push(Ee));
        }
      return U;
    }
    function Le() {
      V.value = Ze(), k();
    }
    function et() {
      const U = g.value.filter((r) => (r.required || r.selected) && re(r)).map((r) => r.id);
      h.value = new Set(U), Le();
    }
    function tt(U) {
      if (G.value || !re(U) || (a.value = !1, U.required)) return;
      const r = new Set(h.value);
      r.has(U.id) ? r.delete(U.id) : r.add(U.id), h.value = r, Le();
    }
    function Be(U) {
      G.value || (a.value = !0, m.value = U, ee.value = null, h.value = new Set(g.value.filter((r) => r.required).map((r) => r.id)), Le());
    }
    function De() {
      G.value || (a.value = !1, ee.value = null, Le());
    }
    function nt() {
      a.value ? De() : l("back", void 0);
    }
    function ot() {
      if (!xe.value) return;
      const U = a.value && T.value === 0, r = q.value.map((c) => c.id);
      l("done", {
        status: U ? "skipped" : "completed",
        installed_count: T.value,
        ...r.length === 1 ? { profile: r[0] } : {},
        ...r.length ? { profiles: r } : {}
      });
    }
    return at(le), it(O.abort), (U, r) => (b(), v("div", Ut, [
      e(f) ? (b(), v("div", Xt, [
        A(e(L), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        n("span", null, p(e(f)), 1),
        n("button", {
          type: "button",
          onClick: r[0] || (r[0] = (c) => e(V).length ? e(_)() : e(le))
        }, p(e(V).length ? "Retry failed" : "Try again"), 1)
      ])) : D("", !0),
      e(T) ? (b(), v("div", Yt, [
        A(e(L), {
          icon: "tabler:circle-check",
          "aria-hidden": "true"
        }),
        n("span", null, p(e(T)) + " module" + p(e(T) === 1 ? "" : "s") + " added to this workspace.", 1)
      ])) : D("", !0),
      e(S) ? (b(), v("div", Wt, [
        A(e(L), {
          icon: "tabler:info-circle",
          "aria-hidden": "true"
        }),
        n("span", null, p(e(S)), 1)
      ])) : D("", !0),
      e(y) ? (b(), v("div", Ht, [
        A(e(L), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        r[11] || (r[11] = n("span", null, "Checking available modules…", -1))
      ])) : a.value ? (b(), v(fe, { key: 5 }, [
        n("div", Mn, [
          n("button", {
            type: "button",
            onClick: De
          }, [
            A(e(L), {
              icon: "tabler:arrow-left",
              "aria-hidden": "true"
            }),
            r[18] || (r[18] = ue(" Profiles", -1))
          ]),
          n("h2", null, p(m.value === "recommend" ? "Recommend packages" : "Browse packages"), 1),
          m.value === "browse" ? (b(), v("span", Nn, p(e(M)) + " available", 1)) : D("", !0)
        ]),
        m.value === "recommend" ? (b(), v("div", {
          key: 0,
          class: "obm-prompt",
          "aria-busy": e(Y)
        }, [
          r[19] || (r[19] = n("label", { for: "obm-need" }, "What should this workspace do?", -1)),
          n("div", En, [
            A(e(L), {
              icon: "tabler:sparkles",
              "aria-hidden": "true"
            }),
            Fe(n("input", {
              id: "obm-need",
              "onUpdate:modelValue": r[3] || (r[3] = (c) => s.value = c),
              placeholder: "For example: analyze sales data and create reports",
              onKeydown: r[4] || (r[4] = lt(rt(
                //@ts-ignore
                (...c) => e(ve) && e(ve)(...c),
                ["prevent"]
              ), ["enter"]))
            }, null, 544), [
              [Ge, s.value]
            ]),
            n("button", {
              type: "button",
              disabled: e(Y) || e(K).length === 0 || e(G),
              onClick: r[5] || (r[5] = //@ts-ignore
              (...c) => e(ve) && e(ve)(...c))
            }, [
              A(e(L), {
                icon: e(Y) ? "tabler:loader-2" : "tabler:sparkles",
                class: he({ spin: e(Y) }),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              ue(" " + p(e(Y) ? "Finding packages…" : "Recommend packages"), 1)
            ], 8, Rn)
          ]),
          r[20] || (r[20] = n("span", null, "AI chooses only from installable packages and adds them to your review list. Nothing installs until you confirm.", -1)),
          e(ee) ? (b(), v("div", {
            key: 0,
            class: he(["obm-recommendation-result", `is-${e(ee).tone}`]),
            role: "status"
          }, [
            n("span", null, p(e(ee).message), 1),
            e(ee).tone === "warning" ? (b(), v("button", {
              key: 0,
              type: "button",
              disabled: e(G),
              onClick: r[6] || (r[6] = //@ts-ignore
              (...c) => e(ze) && e(ze)(...c))
            }, "Match catalog instead", 8, Tn)) : D("", !0)
          ], 2)) : D("", !0)
        ], 8, qn)) : (b(), v("div", On, [
          A(e(L), {
            icon: "tabler:search",
            "aria-hidden": "true"
          }),
          Fe(n("input", {
            "onUpdate:modelValue": r[7] || (r[7] = (c) => t.value = c),
            type: "search",
            placeholder: "Search packages",
            "aria-label": "Search available packages"
          }, null, 512), [
            [Ge, t.value]
          ]),
          t.value ? (b(), v("button", {
            key: 0,
            type: "button",
            "aria-label": "Clear package search",
            onClick: r[8] || (r[8] = (c) => t.value = "")
          }, [
            A(e(L), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ])) : D("", !0)
        ]))
      ], 64)) : (b(), v("section", Jt, [
        n("div", Zt, [
          r[12] || (r[12] = n("div", null, [
            n("h2", { id: "obm-profile-title" }, "Choose capabilities"),
            n("p", null, "Your foundation is included. Add any capabilities you need, then review and install everything together.")
          ], -1)),
          e(C) ? (b(), v("span", en, p(e(C)) + " selected", 1)) : D("", !0)
        ]),
        e($).length ? (b(), v("div", tn, [
          r[14] || (r[14] = n("div", { class: "obm-menu-label" }, [
            n("span", null, "Included"),
            n("small", null, "Ready in every workspace")
          ], -1)),
          n("ul", nn, [
            (b(!0), v(fe, null, ge(e($), (c) => (b(), v("li", {
              key: c.id
            }, [
              n("div", on, [
                n("span", sn, [
                  A(e(L), {
                    icon: c.icon,
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])
                ]),
                n("span", an, [
                  n("span", ln, p(c.title), 1),
                  n("span", rn, p(c.description), 1),
                  n("span", cn, [
                    A(e(L), {
                      icon: "tabler:packages",
                      "aria-hidden": "true"
                    }),
                    ue(" " + p(e(j)(c)), 1)
                  ]),
                  e(Z)(c).unavailable.length ? (b(), v("span", un, p(e(Z)(c).unavailable.length) + " package" + p(e(Z)(c).unavailable.length === 1 ? "" : "s") + " unavailable in this catalog ", 1)) : D("", !0)
                ]),
                r[13] || (r[13] = n("span", { class: "obm-profile-state is-included" }, "Included", -1))
              ])
            ]))), 128))
          ])
        ])) : D("", !0),
        e(w).length ? (b(), v("div", dn, [
          r[15] || (r[15] = n("div", { class: "obm-menu-label" }, [
            n("span", null, "Add capabilities"),
            n("small", null, "Choose as many as you need")
          ], -1)),
          n("ul", mn, [
            (b(!0), v(fe, null, ge(e(w), (c) => (b(), v("li", {
              key: c.id
            }, [
              n("button", {
                type: "button",
                class: he(["obm-profile-card", { selected: e(h).has(c.id) }]),
                disabled: e(G) || !e(re)(c),
                "aria-pressed": e(h).has(c.id),
                onClick: (Q) => tt(c)
              }, [
                n("span", fn, [
                  A(e(L), {
                    icon: c.icon,
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])
                ]),
                n("span", bn, [
                  n("span", vn, p(c.title), 1),
                  n("span", gn, p(c.description), 1),
                  n("span", hn, [
                    A(e(L), {
                      icon: "tabler:packages",
                      "aria-hidden": "true"
                    }),
                    ue(" " + p(e(j)(c)), 1)
                  ]),
                  e(Z)(c).unavailable.length ? (b(), v("span", yn, p(e(Z)(c).unavailable.length) + " package" + p(e(Z)(c).unavailable.length === 1 ? "" : "s") + " unavailable in this catalog ", 1)) : D("", !0)
                ]),
                n("span", kn, [
                  A(e(L), {
                    icon: e(h).has(c.id) ? "tabler:circle-check-filled" : "tabler:circle-plus"
                  }, null, 8, ["icon"]),
                  ue(" " + p(e(h).has(c.id) ? "Selected" : "Add"), 1)
                ])
              ], 10, pn)
            ]))), 128))
          ])
        ])) : D("", !0),
        n("div", wn, [
          n("ul", _n, [
            n("li", null, [
              n("button", {
                type: "button",
                class: "obm-profile-card custom",
                disabled: e(G),
                onClick: r[1] || (r[1] = (c) => Be("recommend"))
              }, [
                n("span", Sn, [
                  A(e(L), {
                    icon: "tabler:sparkles",
                    "aria-hidden": "true"
                  })
                ]),
                r[16] || (r[16] = n("span", { class: "obm-profile-copy" }, [
                  n("span", { class: "obm-profile-title" }, "Recommend packages"),
                  n("span", { class: "obm-profile-description" }, "Describe what you need and let AI prepare a package shortlist for review.")
                ], -1)),
                n("span", An, [
                  A(e(L), { icon: "tabler:chevron-right" })
                ])
              ], 8, Cn)
            ]),
            n("li", null, [
              n("button", {
                type: "button",
                class: "obm-profile-card custom",
                disabled: e(G),
                onClick: r[2] || (r[2] = (c) => Be("browse"))
              }, [
                n("span", In, [
                  A(e(L), {
                    icon: "tabler:packages",
                    "aria-hidden": "true"
                  })
                ]),
                r[17] || (r[17] = n("span", { class: "obm-profile-copy" }, [
                  n("span", { class: "obm-profile-title" }, "Browse packages"),
                  n("span", { class: "obm-profile-description" }, "Search the installable catalog and add packages directly to your review.")
                ], -1)),
                n("span", Pn, [
                  A(e(L), { icon: "tabler:chevron-right" })
                ])
              ], 8, Ln)
            ])
          ])
        ])
      ])),
      a.value && m.value === "browse" && !e(y) && e(ae).length ? (b(), v("div", zn, [
        (b(!0), v(fe, null, ge(e(ae), (c) => (b(), v("section", {
          key: c.id,
          class: "obm-group"
        }, [
          n("div", $n, [
            A(e(L), {
              icon: c.private ? "tabler:lock" : c.id === "official" ? "tabler:rosette-discount-check" : "tabler:packages",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            n("h2", null, p(c.title), 1),
            n("span", null, p(c.modules.length), 1)
          ]),
          n("ul", xn, [
            (b(!0), v(fe, null, ge(c.modules, (Q) => (b(), v("li", {
              key: e(te)(Q),
              class: "obm-package-row",
              style: Qe({ "--module-accent": e(vt)(Q) })
            }, [
              n("div", Bn, [
                A(e(L), {
                  icon: e(gt)(Q),
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              n("div", Dn, [
                n("div", Kn, [
                  n("strong", null, p(e(ne)(Q)), 1),
                  e(Ce)(Q) ? (b(), v("span", Fn, "private")) : D("", !0)
                ]),
                n("code", null, p(e(te)(Q)), 1),
                n("p", null, p(Q.description || "No description provided."), 1)
              ]),
              n("button", {
                type: "button",
                class: he({ selected: e(d)(Q) }),
                "aria-pressed": e(d)(Q),
                "aria-label": `${e(d)(Q) ? "Remove" : "Select"} ${e(ne)(Q)}`,
                disabled: e(G),
                onClick: (qe) => e(Ae)(Q)
              }, [
                A(e(L), {
                  icon: e(d)(Q) ? "tabler:check" : "tabler:plus",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                ue(" " + p(e(d)(Q) ? "Selected" : "Select"), 1)
              ], 10, Gn)
            ], 4))), 128))
          ])
        ]))), 128))
      ])) : a.value && m.value === "browse" && !e(y) && !e(f) ? (b(), v("div", Qn, [
        A(e(L), {
          icon: "tabler:package-off",
          "aria-hidden": "true"
        }),
        n("strong", null, p(t.value ? "No packages match this search" : "Everything available is already installed"), 1),
        t.value ? (b(), v("span", jn, "Try another name or clear the search.")) : D("", !0)
      ])) : D("", !0),
      e(V).length && !e(G) && !e(se) ? (b(), v("section", Vn, [
        n("div", Un, [
          n("div", null, [
            r[21] || (r[21] = n("h2", { id: "obm-selection-title" }, "Review your setup", -1)),
            n("span", null, p(e(V).length) + " package" + p(e(V).length === 1 ? "" : "s") + " ready to install", 1)
          ]),
          A(e(L), {
            icon: "tabler:shopping-bag-check",
            "aria-hidden": "true"
          })
        ]),
        n("ul", Xn, [
          (b(!0), v(fe, null, ge(e(V), (c) => (b(), v("li", { key: c }, [
            A(e(L), {
              icon: "tabler:package",
              "aria-hidden": "true"
            }),
            n("span", null, [
              n("strong", null, p(e(E)(c)), 1),
              n("small", null, p(c), 1)
            ])
          ]))), 128))
        ]),
        n("div", Yn, [
          r[22] || (r[22] = n("span", null, "Nothing installs until you confirm.", -1)),
          n("button", {
            type: "button",
            class: "obm-queue-retry",
            onClick: r[9] || (r[9] = //@ts-ignore
            (...c) => e(_) && e(_)(...c))
          }, [
            A(e(L), {
              icon: "tabler:download",
              "aria-hidden": "true"
            }),
            ue(" Install " + p(e(V).length) + " package" + p(e(V).length === 1 ? "" : "s"), 1)
          ])
        ])
      ])) : e(G) || e(se) ? (b(), v("section", Wn, [
        n("div", Hn, [
          n("div", null, [
            n("h2", Jn, p(We.value), 1),
            n("span", null, p(e(ye)) + " of " + p(e(se) || e(V).length) + " complete", 1)
          ]),
          n("strong", null, p(Ne.value) + "%", 1)
        ]),
        n("div", {
          class: "obm-queue-progress",
          role: "progressbar",
          "aria-label": "Package installation progress",
          "aria-valuemin": "0",
          "aria-valuemax": "100",
          "aria-valuenow": Ne.value
        }, [
          n("span", {
            style: Qe({ width: `${Ne.value}%` })
          }, null, 4)
        ], 8, Zn),
        n("ul", eo, [
          (b(!0), v(fe, null, ge(e(ke).length ? e(ke) : e(V).map((c) => ({ component: c, label: e(E)(c), status: "pending", message: void 0 })), (c) => (b(), v("li", {
            key: c.component,
            class: he(`is-${c.status}`)
          }, [
            A(e(L), {
              icon: c.status === "installed" ? "tabler:circle-check-filled" : c.status === "installing" ? "tabler:loader-2" : c.status === "failed" ? "tabler:alert-circle" : "tabler:clock",
              class: he({ spin: c.status === "installing" }),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"]),
            n("span", null, [
              n("strong", null, p(c.label), 1),
              n("small", null, p(c.component), 1),
              c.message ? (b(), v("small", to, p(c.message), 1)) : D("", !0)
            ]),
            n("em", null, p(c.status), 1)
          ], 2))), 128))
        ]),
        e(V).length && !e(G) ? (b(), v("button", {
          key: 0,
          type: "button",
          class: "obm-queue-retry",
          onClick: r[10] || (r[10] = //@ts-ignore
          (...c) => e(_) && e(_)(...c))
        }, [
          A(e(L), {
            icon: Me.value ? "tabler:refresh" : "tabler:download",
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          ue(" " + p(He.value), 1)
        ])) : D("", !0)
      ])) : D("", !0),
      n("div", no, [
        n("button", {
          type: "button",
          class: "obm-back",
          onClick: nt
        }, "‹ " + p(a.value ? "Profiles" : "Back"), 1),
        r[23] || (r[23] = n("span", null, null, -1)),
        $e.value ? (b(), v("button", {
          key: 0,
          type: "button",
          class: "obm-continue",
          disabled: !xe.value,
          onClick: ot
        }, p(Je.value), 9, oo)) : D("", !0)
      ])
    ]));
  }
});
export {
  co as default
};
//# sourceMappingURL=OnboardRecommendations-HMB5889o.js.map
