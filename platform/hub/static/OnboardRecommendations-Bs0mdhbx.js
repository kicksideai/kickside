import { ref as N, computed as R, defineComponent as pt, onMounted as mt, onBeforeUnmount as ft, openBlock as f, createElementBlock as b, unref as e, createVNode as _, createElementVNode as n, toDisplayString as m, createCommentVNode as z, Fragment as de, renderList as ve, createTextVNode as ae, normalizeClass as pe, withDirectives as Xe, withKeys as bt, withModifiers as vt, vModelText as Ye, normalizeStyle as We } from "vue";
import { Icon as C } from "@iconify/vue";
import { api as Be } from "@wippy-fe/proxy";
import { A as ht } from "./wc-runtime-Chhe4T5p.js";
import { D as gt, g as yt, i as kt, F as et, a as te, j as me, m as Ae, b as ne, y as wt, G as _t, w as Ct, v as St, x as At } from "./requiredSetup-BYUdGYbk.js";
const It = () => ht();
function Lt({ hub: o, installed: l, installedCount: i, error: s, selectableCandidates: t, candidateKey: a, candidateById: d, queuedLabel: u, profileParameters: v, loadInstalled: h, apiMessage: A }) {
  const g = N([]), y = N(!1), P = N(0), $ = N(0), K = N([]), H = /* @__PURE__ */ new Map();
  function J(w) {
    return g.value.some((S) => S.toLowerCase() === a(w));
  }
  function fe(w) {
    const S = te(w).trim(), M = S.toLowerCase();
    !S || !d(S) || y.value || (g.value = J(w) ? g.value.filter((B) => B.toLowerCase() !== M) : [...g.value, S], q());
  }
  function ie(w) {
    const S = [...g.value], M = new Set(S.map((B) => B.toLowerCase()));
    for (const B of w) {
      const L = d(B);
      if (!L) continue;
      const T = te(L).trim(), j = T.toLowerCase();
      !T || M.has(j) || (M.add(j), S.push(T));
    }
    g.value = S, q();
  }
  function q() {
    P.value = 0, $.value = 0, K.value = [];
  }
  function G(w, S, M) {
    const B = w.toLowerCase();
    K.value = K.value.map((L) => L.component.toLowerCase() === B ? { ...L, status: S, message: M } : L);
  }
  function E() {
    K.value.length && (K.value = K.value.map((w) => l.value.has(w.component.toLowerCase()) && !H.has(w.component.toLowerCase()) ? { ...w, status: "installed" } : w), P.value = K.value.filter((w) => w.status === "installed").length);
  }
  async function x() {
    if (y.value || !g.value.length) return;
    y.value = !0, s.value = "";
    try {
      if (await h(), E(), w(), !g.value.length) return;
      (!$.value || !K.value.length) && (P.value = 0, $.value = g.value.length, K.value = g.value.map((L) => ({
        component: L,
        label: u(L),
        status: "pending"
      })));
      const S = [...g.value], M = [];
      let B = !1;
      g.value = [];
      for (const L of S) {
        G(L, "installing");
        try {
          const T = L.toLowerCase();
          let j = H.get(T);
          if (!l.value.has(T) || !j) {
            const le = v(L), W = {
              component: L,
              migration_policy: "up",
              ...le?.length ? { parameters: le } : {}
            }, be = Date.now() + 15e3;
            for (; !(await o.securityProjectionStatus()).current; ) {
              const ce = be - Date.now();
              if (ce <= 0) throw new Error("Security permissions do not become current after installation.");
              await new Promise((ue) => setTimeout(ue, Math.min(250, ce)));
            }
            const re = await o.planInstall(W);
            j = gt(re.requirements || []);
            const Z = yt(re);
            if (Z) throw new Error(Z);
            j.length && H.set(T, j), await kt(o, re);
          }
          await et(o, j), H.delete(T);
        } catch (T) {
          const j = A(T, "Install failed.");
          G(L, "failed", j), M.push(L);
          continue;
        }
        G(L, "installed"), i.value++, P.value++, window.dispatchEvent(new CustomEvent("kickside:modules-changed")), window.dispatchEvent(new CustomEvent("kickside:nav-changed"));
        try {
          await h(), E();
        } catch {
          B = !0;
        }
      }
      g.value = M, M.length ? s.value = `${M.length} package${M.length === 1 ? "" : "s"} could not be installed. Review the failed item${M.length === 1 ? "" : "s"} below and retry.` : B && (s.value = "Packages were installed, but the installed-module list could not be refreshed. Refresh the page before continuing.");
    } catch (S) {
      s.value = A(S, "Could not refresh installed modules before starting the queue.");
    } finally {
      y.value = !1;
    }
    function w() {
      const S = new Set(t().map(a));
      g.value = g.value.filter((M, B, L) => {
        const T = M.toLowerCase();
        return (S.has(T) || H.has(T)) && L.findIndex((j) => j.toLowerCase() === T) === B;
      });
    }
  }
  return { queue: g, advancing: y, queueCompleted: P, queueTotal: $, queueLedger: K, toggleQueued: fe, addQueued: ie, isQueued: J, resetRunProgress: q, setLedgerStatus: G, reconcileLedgerWithInstalled: E, startQueue: x };
}
const Pt = [
  { id: "connections", label: "Connect services", terms: ["connection", "integration", "oauth", "provider"] },
  { id: "automation", label: "Build automations", terms: ["automation", "workflow", "sync", "webhook"] },
  { id: "knowledge", label: "Give agents knowledge", terms: ["knowledge", "documents", "search", "memory"] },
  { id: "analysis", label: "Analyze data", terms: ["analysis", "data", "statistics", "reporting"] },
  { id: "crm", label: "Manage customer data", terms: ["crm", "contacts", "customers", "sales"] },
  { id: "agents", label: "Add agent capabilities", terms: ["agents", "tools", "skills", "mcp"] }
], He = "kickside", qt = 60, tt = 100, Mt = 240, Nt = 8, Rt = 48, Et = 80, Tt = /* @__PURE__ */ new Set([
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
function D(o) {
  return typeof o == "string" ? o.trim() : "";
}
function Ce(o, l) {
  return D(o).slice(0, l);
}
function Ot(o) {
  return o.slice(0, qt).map((l) => ({
    component: te(l).trim(),
    title: Ce(ne(l), tt),
    description: Ce(l.description, Mt),
    keywords: (l.keywords || []).slice(0, Nt).map((i) => Ce(String(i), Rt)).filter(Boolean)
  })).filter((l) => l.component);
}
function $t(o, l, i) {
  const s = /* @__PURE__ */ new Map();
  for (const u of i) {
    const v = Ce(ne(u), tt);
    if (v)
      for (const h of me(u)) s.has(h) || s.set(h, v);
  }
  const t = /* @__PURE__ */ new Map(), a = (u, v, h) => {
    const A = D(u), g = A.toLowerCase();
    if (!A) return;
    const y = s.get(g), P = Ce(v, 48), $ = t.get(g);
    t.set(g, {
      component: A,
      ...y && y.toLowerCase() !== g || $?.title ? { title: y || $?.title } : {},
      ...P || $?.version ? { version: P || $?.version } : {},
      relationship: h === "root" || $?.relationship === "root" ? "root" : "transitive"
    });
  }, d = /* @__PURE__ */ new Set();
  for (const u of o) {
    if (u.installed === !1) {
      for (const v of me(u)) d.add(v);
      continue;
    }
    a(u.component, u.version, u.is_root === !1 ? "transitive" : "root");
  }
  for (const u of l) {
    const v = me({ module: u.name, name: u.name });
    if (u.installed === !1 || v.some((A) => d.has(A))) continue;
    const h = u.used_by_count ?? u.used_by?.length ?? 0;
    u.is_root !== !0 && u.transitive === !0 && h === 0 || a(
      u.name,
      u.version,
      u.is_root === !0 || u.transitive === !1 ? "root" : "transitive"
    );
  }
  return Array.from(t.values()).sort((u, v) => +(u.relationship === "transitive") - +(v.relationship === "transitive") || X(u.component, v.component)).slice(0, Et);
}
function X(o, l) {
  const i = o.trim().toLowerCase(), s = l.trim().toLowerCase();
  return i < s ? -1 : i > s ? 1 : 0;
}
function Se(o) {
  const l = D(o.org);
  if (l) return l;
  if (typeof o.organization == "string") return o.organization.trim();
  if (o.organization && typeof o.organization == "object") {
    const s = o.organization;
    return D(s.slug) || D(s.name);
  }
  const i = te(o);
  return i.includes("/") ? i.split("/")[0] : "";
}
function Je(o, l) {
  const i = /* @__PURE__ */ new Set();
  for (const t of o.toLowerCase().match(/[a-z0-9][a-z0-9_-]{2,}/g) || [])
    Tt.has(t) || i.add(t);
  const s = new Set(Array.from(l, (t) => String(t)));
  for (const t of Pt)
    if (s.has(t.id))
      for (const a of t.terms) i.add(a);
  return Array.from(i);
}
function zt(o) {
  return {
    component: te(o).toLowerCase(),
    title: ne(o).toLowerCase(),
    description: D(o.description).toLowerCase(),
    keywords: new Set((o.keywords || []).map((l) => String(l).trim().toLowerCase()).filter(Boolean))
  };
}
function xt(o, l) {
  if (l.length === 0) return 1;
  const i = zt(o);
  let s = 0;
  for (const t of l)
    i.keywords.has(t) && (s += 40), i.component.split(/[^a-z0-9]+/).includes(t) ? s += 28 : i.component.includes(t) && (s += 12), i.title.split(/[^a-z0-9]+/).includes(t) ? s += 24 : i.title.includes(t) && (s += 10), i.description.includes(t) && (s += 5);
  return s;
}
function Bt(o, l = []) {
  const i = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Set();
  for (const t of o) {
    const a = me(t);
    if (t.installed === !1) {
      for (const d of a) s.add(d);
      continue;
    }
    for (const d of a) i.add(d);
  }
  for (const t of l) {
    if (t.installed === !1) continue;
    const a = me({ module: t.name, name: t.name });
    if (!a.some((d) => s.has(d)))
      for (const d of a) i.add(d);
  }
  return i;
}
function Dt(o, l) {
  const i = /* @__PURE__ */ new Map(), s = o.slice().sort((t, a) => {
    const d = me(t)[0] || "", u = me(a)[0] || "";
    return X(d, u) || Number(Ae(a)) - Number(Ae(t)) || X(Se(t), Se(a)) || X(ne(t), ne(a)) || X(D(t.description), D(a.description)) || X((t.keywords || []).map(String).sort(X).join("\0"), (a.keywords || []).map(String).sort(X).join("\0")) || Me(a.total_downloads) - Me(t.total_downloads) || X(D(t.type), D(a.type)) || X(D(t.latest_version), D(a.latest_version)) || X(D(t.id), D(a.id));
  });
  for (const t of s) {
    if (!wt(t) || _t(t)) continue;
    const a = me(t), d = a[0];
    !d || a.some((u) => l.has(u)) || i.has(d) || i.set(d, t);
  }
  return Array.from(i.values());
}
function Ze(o, l, i = 5) {
  if (!Array.isArray(o)) return [];
  const s = /* @__PURE__ */ new Map();
  for (const d of l) {
    const u = String(d || "").trim();
    u && !s.has(u.toLowerCase()) && s.set(u.toLowerCase(), u);
  }
  const t = [], a = /* @__PURE__ */ new Set();
  for (const d of o) {
    if (typeof d != "string") continue;
    const u = d.trim().toLowerCase(), v = s.get(u);
    if (!(!v || a.has(u)) && (a.add(u), t.push(v), t.length >= i))
      break;
  }
  return t;
}
function Ft(o, l = 3) {
  const i = [], s = /* @__PURE__ */ new Set();
  for (const t of o)
    for (const a of t.modules) {
      const d = te(a).trim(), u = d.toLowerCase();
      if (!(!d || s.has(u)) && (s.add(u), i.push(d), i.length >= l))
        return i;
    }
  return i;
}
function ze(o, l) {
  return o.map((i) => ({ module: i, score: xt(i, l) })).filter((i) => l.length === 0 || i.score > 0).sort((i, s) => s.score - i.score || Me(s.module.total_downloads) - Me(i.module.total_downloads) || X(ne(i.module), ne(s.module)) || X(te(i.module), te(s.module))).map((i) => i.module);
}
function Me(o) {
  const l = Number(o);
  return Number.isFinite(l) ? l : 0;
}
function xe(o, l, i) {
  const s = o.filter((h) => !Ae(h)), t = ze(
    s.filter((h) => Se(h).toLowerCase() === He),
    l
  ), a = [];
  t.length && a.push({ id: "official", title: "Recommended by KickSide", modules: t, private: !1 });
  const d = /* @__PURE__ */ new Map(), u = i.slice().sort((h, A) => X(D(h.name), D(A.name)) || X(D(h.display_name), D(A.display_name)));
  for (const h of u) {
    const A = D(h.name).toLowerCase();
    A && !d.has(A) && d.set(A, h);
  }
  for (const [h, A] of Array.from(d.entries()).sort(([g], [y]) => X(g, y))) {
    const g = ze(
      o.filter((y) => Ae(y) && Se(y).toLowerCase() === h),
      l
    );
    g.length && a.push({
      id: `private:${h}`,
      title: `Private modules from ${D(A.display_name) || D(A.name)}`,
      modules: g,
      private: !0
    });
  }
  const v = ze(
    s.filter((h) => Se(h).toLowerCase() !== He),
    l
  );
  return v.length && a.push({ id: "community", title: "Other available modules", modules: v, private: !1 }), a;
}
const nt = "kickside.hub:onboarding_profile", Kt = 12, Gt = 24, Qt = 24, jt = /^[a-z0-9][a-z0-9._-]*\/[a-z0-9][a-z0-9._-]*$/i;
function Ie(o) {
  return o && typeof o == "object" && !Array.isArray(o) ? o : {};
}
function oe(o, l) {
  return typeof o == "string" ? o.trim().slice(0, l) : "";
}
function he(o, l) {
  const i = o.trim().toLowerCase(), s = l.trim().toLowerCase();
  return i < s ? -1 : i > s ? 1 : 0;
}
function Vt(o) {
  const l = Ie(o);
  return { ...Ie(l.data), ...l };
}
function Ut(o) {
  if (typeof o == "boolean") return o;
  if (typeof o == "number") return Number.isFinite(o) ? o : null;
  const l = oe(o, 500);
  return l || null;
}
function Xt(o) {
  if (!Array.isArray(o)) return [];
  const l = [], i = /* @__PURE__ */ new Set();
  for (const s of o.slice(0, Qt)) {
    const t = Ie(s), a = oe(t.name, 200), d = Ut(t.value);
    !a || d === null || i.has(a) || (i.add(a), l.push({ name: a, value: d }));
  }
  return l;
}
function Yt(o) {
  if (!Array.isArray(o)) return [];
  const l = [], i = /* @__PURE__ */ new Set();
  for (const s of o.slice(0, Gt)) {
    const t = typeof s == "string" ? { component: s } : Ie(s), a = oe(t.component, 200), d = a.toLowerCase();
    if (!jt.test(a) || i.has(d)) continue;
    i.add(d);
    const u = oe(t.title, 100), v = Xt(t.parameters);
    l.push({
      component: a,
      ...u ? { title: u } : {},
      ...v.length ? { parameters: v } : {}
    });
  }
  return l;
}
function Wt(o) {
  if (!Array.isArray(o)) return [];
  const l = [];
  for (const s of o) {
    const t = Vt(s), a = Ie(t.meta);
    if (a.type !== nt || a.private === !0 || t.enabled === !1) continue;
    const d = oe(t.profile, 80) || oe(t.key, 80) || oe(t.id, 160), u = oe(t.title, 100);
    !d || !u || l.push({
      id: d,
      title: u,
      description: oe(t.description, 280),
      icon: oe(t.icon, 100) || "tabler:packages",
      order: Number.isFinite(Number(t.order)) ? Number(t.order) : 500,
      required: t.required === !0,
      selected: t.selected === !0,
      packages: Yt(t.packages)
    });
  }
  l.sort((s, t) => he(s.id, t.id) || s.order - t.order || he(s.title, t.title) || he(s.description, t.description) || he(s.icon, t.icon) || Number(t.required) - Number(s.required) || Number(t.selected) - Number(s.selected) || he(
    s.packages.map((a) => `${a.component}\0${a.title || ""}\0${JSON.stringify(a.parameters || [])}`).join(""),
    t.packages.map((a) => `${a.component}\0${a.title || ""}\0${JSON.stringify(a.parameters || [])}`).join("")
  ));
  const i = /* @__PURE__ */ new Map();
  for (const s of l) {
    const t = s.id.toLowerCase();
    i.has(t) || i.set(t, s);
  }
  return Array.from(i.values()).sort((s, t) => s.order - t.order || he(s.title, t.title) || he(s.id, t.id)).slice(0, Kt);
}
function Ht(o, l, i) {
  const s = [], t = [], a = [];
  for (const d of o.packages) {
    const u = d.component.toLowerCase();
    l.has(u) ? t.push(d) : i.has(u) ? s.push(d) : a.push(d);
  }
  return { selected: s, installed: t, unavailable: a };
}
function Jt({ hub: o, prompt: l, browseQuery: i, initializeProfileSelection: s }) {
  const t = N(!0), a = N(""), d = N(""), u = N([]), v = N(/* @__PURE__ */ new Set()), h = N([]), A = N(/* @__PURE__ */ new Set()), g = N([]), y = N([]), P = N([]), $ = N(0), K = R(() => Je(l.value, /* @__PURE__ */ new Set())), H = R(() => Je(i.value, /* @__PURE__ */ new Set())), J = R(() => Dt(h.value, A.value)), fe = R(() => new Set(J.value.map(W))), ie = R(() => new Set(u.value.flatMap((p) => p.packages.map((k) => k.component.toLowerCase())))), q = R(() => h.value.filter((p) => {
    const k = W(p);
    return fe.value.has(k) || ie.value.has(k);
  })), G = R(() => xe(J.value, [], P.value)), E = R(() => xe(J.value, K.value, P.value)), x = R(() => xe(J.value, H.value, P.value)), w = R(() => x.value.reduce((p, k) => p + k.modules.length, 0)), S = R(() => $t(
    g.value,
    y.value,
    h.value
  )), M = R(() => new Set(q.value.map(W))), B = R(() => u.value.filter((p) => v.value.has(p.id))), L = R(() => u.value.filter((p) => p.required)), T = R(() => u.value.filter((p) => !p.required)), j = R(() => T.value.filter((p) => v.value.has(p.id)).length);
  function le(p, k) {
    const I = p?.response?.data;
    return typeof I?.error == "string" && I.error ? I.error : p instanceof Error && p.message ? p.message : k;
  }
  function W(p) {
    return te(p).toLowerCase();
  }
  function be(p) {
    const k = p.toLowerCase();
    return q.value.find((I) => W(I) === k) || null;
  }
  function re(p) {
    const k = be(p);
    return k ? ne(k) : p;
  }
  function Z(p) {
    return p.packages.map((k) => {
      const I = be(k.component);
      return I ? ne(I) : k.component.split("/").pop() || k.component;
    }).join(" · ");
  }
  function ce(p) {
    const k = p.toLowerCase();
    for (const I of B.value) {
      const O = I.packages.find((Y) => Y.component.toLowerCase() === k)?.parameters;
      if (O?.length) return O;
    }
  }
  function ue(p) {
    const k = new Map(h.value.map((I) => [W(I), I]));
    for (const I of p) {
      const O = W(I);
      O && !k.has(O) && k.set(O, I);
    }
    h.value = Array.from(k.values());
  }
  async function V() {
    const p = await o.listDependencies({ includeEntries: !1, includeMigrations: !1 });
    g.value = p.dependencies || [], y.value = p.modules || [], A.value = Bt(
      p.dependencies || [],
      p.modules || []
    );
  }
  async function F(p) {
    P.value = p.authenticated && p.expired !== !0 ? p.orgs || [] : [];
    const k = await Promise.all(P.value.map((I) => String(I.name || "").trim()).filter(Boolean).map((I) => o.fetchAllByKeyword(I).catch(() => [])));
    for (const I of k) ue(I);
  }
  async function ye() {
    try {
      const { data: p } = await Be.get("/api/v1/keeper/registry/entries", {
        params: { kind: "registry.entry", "meta.type": nt, limit: 100 }
      }), k = Array.isArray(p?.entries) ? p.entries : [], I = await Promise.all(k.map(async (O) => {
        const Y = O && typeof O == "object" && typeof O.id == "string" ? O.id : "";
        if (!Y) return null;
        try {
          const { data: ee } = await Be.get("/api/v1/keeper/registry/entry", { params: { id: Y } });
          return ee?.entry || null;
        } catch {
          return null;
        }
      }));
      u.value = Wt(I.filter(Boolean)), d.value = u.value.length ? "" : "No capability bundles are declared. You can still choose packages yourself.";
    } catch (p) {
      u.value = [], d.value = le(p, "Capability bundles could not be loaded. You can still choose packages yourself.");
    }
  }
  async function se() {
    const p = new Set(h.value.map(W)), k = /* @__PURE__ */ new Set();
    for (const O of u.value)
      for (const Y of O.packages) {
        const ee = Y.component.toLowerCase();
        p.has(ee) || k.add(Y.component);
      }
    const I = await Promise.all(Array.from(k).map((O) => {
      const Y = O.split("/").pop() || O;
      return o.browseModules({ query: Y, pageSize: 100 }).then((ee) => (ee.items || []).filter((we) => W(we) === O.toLowerCase())).catch(() => []);
    }));
    for (const O of I) ue(O);
  }
  async function ke() {
    t.value = !0, a.value = "", d.value = "";
    try {
      const [p] = await Promise.all([
        o.fetchAllByKeyword(["kickside", "kickside-plugin"]),
        V(),
        ye()
      ]);
      h.value = [], ue(p);
      const k = await o.authStatus().catch(() => ({ success: !0, authenticated: !1 }));
      await F(k), await se(), s();
    } catch (p) {
      h.value = [], a.value = le(p, "Could not load module recommendations.");
    } finally {
      t.value = !1;
    }
  }
  function Le(p) {
    return Ht(p, A.value, M.value);
  }
  function Ne(p) {
    return Le(p).unavailable.length === 0;
  }
  return {
    loading: t,
    error: a,
    profileError: d,
    prompt: l,
    browseQuery: i,
    profiles: u,
    selectedProfileIds: v,
    candidates: h,
    installed: A,
    installedDependencies: g,
    installedModules: y,
    organizations: P,
    installedCount: $,
    tokens: K,
    browseTokens: H,
    available: J,
    selectableCandidates: q,
    catalogGroups: G,
    matchingGroups: E,
    browseGroups: x,
    browseResultCount: w,
    workspaceComponents: S,
    availableComponentIds: M,
    selectedProfiles: B,
    requiredProfiles: L,
    optionalProfiles: T,
    optionalProfileCount: j,
    apiMessage: le,
    candidateKey: W,
    candidateById: be,
    queuedLabel: re,
    profilePackageLabels: Z,
    profileParameters: ce,
    mergeCandidates: ue,
    loadInstalled: V,
    loadPrivateOrganizations: F,
    loadProfiles: ye,
    loadProfileCandidates: se,
    load: ke,
    profileSelection: Le,
    profileUsable: Ne
  };
}
function Zt({ hub: o, emit: l, prompt: i, tokens: s, catalogGroups: t, matchingGroups: a, workspaceComponents: d, mergeCandidates: u, addQueued: v, apiMessage: h, error: A }) {
  const g = N(!1), y = N(null);
  let P = null;
  async function $() {
    if (g.value) return;
    const q = s.value.slice(0, 6);
    if (q.length) {
      g.value = !0, A.value = "";
      try {
        const G = await Promise.all(q.map((w) => o.browseModules({ query: w, pageSize: 100 }).then((S) => S.items || []).catch(() => [])));
        for (const w of G) u(w);
        const E = t.value.flatMap((w) => w.modules), x = await J(E);
        if (x.status !== "success") {
          y.value = {
            tone: "warning",
            message: x.message || "AI recommendations are unavailable. You can match the live catalog or browse packages."
          };
          return;
        }
        if (!x.ids.length) {
          y.value = { tone: "info", message: "AI did not find a suitable package in the live catalog." };
          return;
        }
        v(x.ids), y.value = {
          tone: "success",
          message: `${x.ids.length} package${x.ids.length === 1 ? "" : "s"} added to your selection. Review the list, then install when ready.`
        };
      } catch (G) {
        y.value = { tone: "warning", message: h(G, "AI recommendations are unavailable.") };
      } finally {
        g.value = !1;
      }
    }
  }
  function K() {
    return i.value.trim();
  }
  function H(q, G) {
    if (Array.isArray(q)) return { status: "success", ids: Ze(q, G) };
    if (!q || typeof q != "object") return { status: "error", ids: [], message: "The recommendation service returned an invalid response." };
    const E = q;
    if (E.success === !0) return { status: "success", ids: Ze(E.component_ids, G) };
    const x = typeof E.error == "string" && E.error.trim() ? E.error.trim() : "AI recommendations are unavailable.";
    return { status: E.code === "MODEL_UNAVAILABLE" ? "unavailable" : "error", ids: [], message: x };
  }
  async function J(q) {
    const G = Ot(q), E = G.map((w) => w.component);
    if (!E.length) return { status: "error", ids: [], message: "No installable catalog packages are available." };
    P && P.abort();
    const x = new AbortController();
    return P = x, new Promise((w) => {
      let S = !1, M = !1;
      const B = (T) => {
        S || (S = !0, clearTimeout(L), P === x && (P = null), w(H(T, E)));
      }, L = setTimeout(() => {
        x.abort(), B({ success: !1, code: "TIMEOUT", error: "AI recommendations timed out." });
      }, 8e3);
      l("instrumentRecommendations", {
        need: K(),
        candidate_ids: [...E],
        candidates: G,
        workspace_context: { configured_components: d.value },
        signal: x.signal,
        accept: () => {
          S || (M = !0);
        },
        respond: B
      }), M || B({ success: !1, code: "MODEL_UNAVAILABLE", error: "No configured AI model is available for this onboarding session." });
    });
  }
  function fe() {
    const q = Ft(a.value);
    if (!q.length) {
      y.value = { tone: "info", message: "No catalog packages matched. Try another description or browse packages." };
      return;
    }
    v(q), y.value = {
      tone: "info",
      message: `${q.length} package${q.length === 1 ? "" : "s"} matched from catalog metadata and added to your selection.`
    };
  }
  function ie() {
    P?.abort(), P = null;
  }
  return { searching: g, recommendationNotice: y, recommend: $, matchCatalog: fe, abort: ie };
}
function en(o, l) {
  const i = N([]), s = N(!1), t = N(""), a = R(() => i.value.flatMap((v) => v.descriptor ? [v.descriptor] : []));
  async function d() {
    try {
      i.value = (await o.installedRequiredSetups()).filter((v) => !v.ready);
    } catch (v) {
      t.value = l(v, "The required setup status could not be read. Try again.");
    }
  }
  async function u() {
    if (!(s.value || !a.value.length)) {
      s.value = !0, t.value = "";
      try {
        await et(o, a.value);
      } catch (v) {
        t.value = `${l(v, "Required setup did not finish.")} Run the setup again, or continue and finish it later in Settings, Modules.`;
      }
      await d(), s.value = !1;
    }
  }
  return { pending: i, finishing: s, setupError: t, runnable: a, refreshSetups: d, finishSetups: u };
}
const tn = { class: "obm" }, nn = {
  key: 0,
  class: "obm-error"
}, on = {
  key: 1,
  class: "obm-success"
}, sn = {
  key: 2,
  class: "obm-note"
}, an = {
  key: 3,
  class: "obm-loading"
}, ln = {
  key: 4,
  class: "obm-profiles",
  "aria-labelledby": "obm-profile-title"
}, rn = { class: "obm-profile-head" }, cn = { key: 0 }, un = {
  key: 0,
  class: "obm-menu-section"
}, dn = {
  class: "obm-profile-grid",
  "aria-label": "Included capabilities"
}, pn = { class: "obm-profile-card required" }, mn = { class: "obm-profile-icon" }, fn = { class: "obm-profile-copy" }, bn = { class: "obm-profile-title" }, vn = { class: "obm-profile-description" }, hn = { class: "obm-profile-packages" }, gn = {
  key: 0,
  class: "obm-profile-warning"
}, yn = {
  key: 1,
  class: "obm-menu-section"
}, kn = {
  class: "obm-profile-grid",
  "aria-label": "Optional capabilities"
}, wn = ["disabled", "aria-pressed", "onClick"], _n = { class: "obm-profile-icon" }, Cn = { class: "obm-profile-copy" }, Sn = { class: "obm-profile-title" }, An = { class: "obm-profile-description" }, In = { class: "obm-profile-packages" }, Ln = {
  key: 0,
  class: "obm-profile-warning"
}, Pn = {
  class: "obm-profile-state",
  "aria-hidden": "true"
}, qn = { class: "obm-menu-section obm-custom-section" }, Mn = {
  class: "obm-profile-grid obm-custom-grid",
  "aria-label": "More ways to build your setup"
}, Nn = ["disabled"], Rn = { class: "obm-profile-icon" }, En = {
  class: "obm-profile-state",
  "aria-hidden": "true"
}, Tn = ["disabled"], On = { class: "obm-profile-icon" }, $n = {
  class: "obm-profile-state",
  "aria-hidden": "true"
}, zn = { class: "obm-custom-head" }, xn = { key: 0 }, Bn = ["aria-busy"], Dn = { class: "obm-search" }, Fn = ["disabled"], Kn = ["disabled"], Gn = {
  key: 1,
  class: "obm-browse-search"
}, Qn = {
  key: 6,
  class: "obm-groups"
}, jn = { class: "obm-group-head" }, Vn = { class: "obm-package-list" }, Un = { class: "obm-package-icon" }, Xn = { class: "obm-package-body" }, Yn = { class: "obm-package-title" }, Wn = {
  key: 0,
  class: "obm-private"
}, Hn = ["aria-pressed", "aria-label", "disabled", "onClick"], Jn = {
  key: 7,
  class: "obm-empty"
}, Zn = { key: 0 }, eo = {
  key: 8,
  class: "obm-selection",
  "aria-labelledby": "obm-selection-title"
}, to = { class: "obm-selection-head" }, no = {
  class: "obm-selection-items",
  "aria-label": "Packages ready to install"
}, oo = { class: "obm-selection-action" }, so = {
  key: 9,
  class: "obm-queue",
  "aria-labelledby": "obm-install-title",
  "aria-live": "polite"
}, ao = { class: "obm-queue-head" }, io = { id: "obm-install-title" }, lo = ["aria-valuenow"], ro = {
  class: "obm-queue-items",
  "aria-label": "Selected packages"
}, co = {
  key: 0,
  class: "obm-queue-error"
}, uo = {
  key: 10,
  class: "obm-selection obm-setups",
  "aria-labelledby": "obm-setups-title"
}, po = { class: "obm-selection-head" }, mo = {
  key: 0,
  class: "obm-queue-error",
  role: "alert"
}, fo = {
  class: "obm-selection-items",
  "aria-label": "Required setup to finish"
}, bo = {
  key: 1,
  class: "obm-selection-action"
}, vo = ["disabled"], ho = { class: "obm-foot" }, go = ["disabled"], So = /* @__PURE__ */ pt({
  __name: "OnboardRecommendations",
  setup(o) {
    const l = It(), i = At(Be), s = N(""), t = N(""), a = N(!1), d = N("recommend"), u = Jt({ hub: i, prompt: s, browseQuery: t, initializeProfileSelection: rt }), {
      loading: v,
      error: h,
      profileError: A,
      profiles: g,
      selectedProfileIds: y,
      installed: P,
      installedCount: $,
      tokens: K,
      selectableCandidates: H,
      catalogGroups: J,
      matchingGroups: fe,
      browseGroups: ie,
      browseResultCount: q,
      workspaceComponents: G,
      selectedProfiles: E,
      requiredProfiles: x,
      optionalProfiles: w,
      optionalProfileCount: S,
      apiMessage: M,
      candidateKey: B,
      candidateById: L,
      queuedLabel: T,
      profilePackageLabels: j,
      profileParameters: le,
      mergeCandidates: W,
      loadInstalled: be,
      load: re,
      profileSelection: Z,
      profileUsable: ce
    } = u, ue = Lt({
      hub: i,
      installed: P,
      installedCount: $,
      error: h,
      selectableCandidates: () => H.value,
      candidateKey: B,
      candidateById: L,
      queuedLabel: T,
      profileParameters: le,
      loadInstalled: be,
      apiMessage: M
    }), {
      queue: V,
      advancing: F,
      queueCompleted: ye,
      queueTotal: se,
      queueLedger: ke,
      toggleQueued: Le,
      addQueued: Ne,
      isQueued: p,
      resetRunProgress: k,
      startQueue: I
    } = ue, O = en(i, M), { pending: Y, finishing: ee, setupError: we, runnable: ot, finishSetups: De } = O;
    async function Re() {
      await I(), await O.refreshSetups();
    }
    const Fe = Zt({
      hub: i,
      emit: l,
      prompt: s,
      tokens: K,
      catalogGroups: J,
      matchingGroups: fe,
      workspaceComponents: G,
      mergeCandidates: W,
      addQueued: Ne,
      apiMessage: M,
      error: h
    }), { searching: _e, recommendationNotice: ge, recommend: Pe, matchCatalog: Ke } = Fe, Ge = R(() => !F.value && V.value.length === 0), Ee = R(() => ke.value.some((U) => U.status === "failed")), st = R(() => F.value ? "Installing packages" : Ee.value ? "Some packages need attention" : se.value ? "Packages installed" : "Selected packages"), at = R(() => Ee.value ? "Retry failed" : "Install selected"), Qe = R(() => !v.value && !h.value && Ge.value && (a.value || E.value.length > 0)), Te = R(() => se.value ? Math.round(ye.value / se.value * 100) : 0), it = R(() => F.value ? "Installation in progress…" : V.value.length ? "Install selected packages first" : E.value.length ? "Continue with this setup ›" : a.value ? $.value ? "Continue ›" : "Continue without installing ›" : "Choose capability bundles");
    function lt() {
      const U = [], c = /* @__PURE__ */ new Set();
      for (const r of E.value)
        for (const Q of Z(r).selected) {
          const Oe = L(Q.component), $e = Oe ? te(Oe).trim() : Q.component, Ue = $e.toLowerCase();
          !$e || c.has(Ue) || (c.add(Ue), U.push($e));
        }
      return U;
    }
    function qe() {
      V.value = lt(), k();
    }
    function rt() {
      const U = g.value.filter((c) => (c.required || c.selected) && ce(c)).map((c) => c.id);
      y.value = new Set(U), qe();
    }
    function ct(U) {
      if (F.value || !ce(U) || (a.value = !1, U.required)) return;
      const c = new Set(y.value);
      c.has(U.id) ? c.delete(U.id) : c.add(U.id), y.value = c, qe();
    }
    function je(U) {
      F.value || (a.value = !0, d.value = U, ge.value = null, y.value = new Set(g.value.filter((c) => c.required).map((c) => c.id)), qe());
    }
    function Ve() {
      F.value || (a.value = !1, ge.value = null, qe());
    }
    function ut() {
      a.value ? Ve() : l("back", void 0);
    }
    function dt() {
      if (!Qe.value) return;
      const U = a.value && $.value === 0, c = E.value.map((r) => r.id);
      l("done", {
        status: U ? "skipped" : "completed",
        installed_count: $.value,
        ...c.length === 1 ? { profile: c[0] } : {},
        ...c.length ? { profiles: c } : {}
      });
    }
    return mt(() => {
      re(), O.refreshSetups();
    }), ft(Fe.abort), (U, c) => (f(), b("div", tn, [
      e(h) ? (f(), b("div", nn, [
        _(e(C), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        n("span", null, m(e(h)), 1),
        n("button", {
          type: "button",
          onClick: c[0] || (c[0] = (r) => e(V).length ? Re() : e(re)())
        }, m(e(V).length ? "Retry failed" : "Try again"), 1)
      ])) : z("", !0),
      e($) ? (f(), b("div", on, [
        _(e(C), {
          icon: "tabler:circle-check",
          "aria-hidden": "true"
        }),
        n("span", null, m(e($)) + " module" + m(e($) === 1 ? "" : "s") + " added to this workspace.", 1)
      ])) : z("", !0),
      e(A) ? (f(), b("div", sn, [
        _(e(C), {
          icon: "tabler:info-circle",
          "aria-hidden": "true"
        }),
        n("span", null, m(e(A)), 1)
      ])) : z("", !0),
      e(v) ? (f(), b("div", an, [
        _(e(C), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        c[10] || (c[10] = n("span", null, "Checking available modules…", -1))
      ])) : a.value ? (f(), b(de, { key: 5 }, [
        n("div", zn, [
          n("button", {
            type: "button",
            onClick: Ve
          }, [
            _(e(C), {
              icon: "tabler:arrow-left",
              "aria-hidden": "true"
            }),
            c[17] || (c[17] = ae(" Profiles", -1))
          ]),
          n("h2", null, m(d.value === "recommend" ? "Recommend packages" : "Browse packages"), 1),
          d.value === "browse" ? (f(), b("span", xn, m(e(q)) + " available", 1)) : z("", !0)
        ]),
        d.value === "recommend" ? (f(), b("div", {
          key: 0,
          class: "obm-prompt",
          "aria-busy": e(_e)
        }, [
          c[18] || (c[18] = n("label", { for: "obm-need" }, "What should this workspace do?", -1)),
          n("div", Dn, [
            _(e(C), {
              icon: "tabler:sparkles",
              "aria-hidden": "true"
            }),
            Xe(n("input", {
              id: "obm-need",
              "onUpdate:modelValue": c[3] || (c[3] = (r) => s.value = r),
              placeholder: "For example: analyze sales data and create reports",
              onKeydown: c[4] || (c[4] = bt(vt(
                //@ts-ignore
                (...r) => e(Pe) && e(Pe)(...r),
                ["prevent"]
              ), ["enter"]))
            }, null, 544), [
              [Ye, s.value]
            ]),
            n("button", {
              type: "button",
              disabled: e(_e) || e(K).length === 0 || e(F),
              onClick: c[5] || (c[5] = //@ts-ignore
              (...r) => e(Pe) && e(Pe)(...r))
            }, [
              _(e(C), {
                icon: e(_e) ? "tabler:loader-2" : "tabler:sparkles",
                class: pe({ spin: e(_e) }),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              ae(" " + m(e(_e) ? "Finding packages…" : "Recommend packages"), 1)
            ], 8, Fn)
          ]),
          c[19] || (c[19] = n("span", null, "AI chooses only from installable packages and adds them to your review list. Nothing installs until you confirm.", -1)),
          e(ge) ? (f(), b("div", {
            key: 0,
            class: pe(["obm-recommendation-result", `is-${e(ge).tone}`]),
            role: "status"
          }, [
            n("span", null, m(e(ge).message), 1),
            e(ge).tone === "warning" ? (f(), b("button", {
              key: 0,
              type: "button",
              disabled: e(F),
              onClick: c[6] || (c[6] = //@ts-ignore
              (...r) => e(Ke) && e(Ke)(...r))
            }, "Match catalog instead", 8, Kn)) : z("", !0)
          ], 2)) : z("", !0)
        ], 8, Bn)) : (f(), b("div", Gn, [
          _(e(C), {
            icon: "tabler:search",
            "aria-hidden": "true"
          }),
          Xe(n("input", {
            "onUpdate:modelValue": c[7] || (c[7] = (r) => t.value = r),
            type: "search",
            placeholder: "Search packages",
            "aria-label": "Search available packages"
          }, null, 512), [
            [Ye, t.value]
          ]),
          t.value ? (f(), b("button", {
            key: 0,
            type: "button",
            "aria-label": "Clear package search",
            onClick: c[8] || (c[8] = (r) => t.value = "")
          }, [
            _(e(C), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ])) : z("", !0)
        ]))
      ], 64)) : (f(), b("section", ln, [
        n("div", rn, [
          c[11] || (c[11] = n("div", null, [
            n("h2", { id: "obm-profile-title" }, "Choose capabilities"),
            n("p", null, "Your foundation is included. Add any capabilities you need, then review and install everything together.")
          ], -1)),
          e(S) ? (f(), b("span", cn, m(e(S)) + " selected", 1)) : z("", !0)
        ]),
        e(x).length ? (f(), b("div", un, [
          c[13] || (c[13] = n("div", { class: "obm-menu-label" }, [
            n("span", null, "Included"),
            n("small", null, "Ready in every workspace")
          ], -1)),
          n("ul", dn, [
            (f(!0), b(de, null, ve(e(x), (r) => (f(), b("li", {
              key: r.id
            }, [
              n("div", pn, [
                n("span", mn, [
                  _(e(C), {
                    icon: r.icon,
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])
                ]),
                n("span", fn, [
                  n("span", bn, m(r.title), 1),
                  n("span", vn, m(r.description), 1),
                  n("span", hn, [
                    _(e(C), {
                      icon: "tabler:packages",
                      "aria-hidden": "true"
                    }),
                    ae(" " + m(e(j)(r)), 1)
                  ]),
                  e(Z)(r).unavailable.length ? (f(), b("span", gn, m(e(Z)(r).unavailable.length) + " package" + m(e(Z)(r).unavailable.length === 1 ? "" : "s") + " unavailable in this catalog ", 1)) : z("", !0)
                ]),
                c[12] || (c[12] = n("span", { class: "obm-profile-state is-included" }, "Included", -1))
              ])
            ]))), 128))
          ])
        ])) : z("", !0),
        e(w).length ? (f(), b("div", yn, [
          c[14] || (c[14] = n("div", { class: "obm-menu-label" }, [
            n("span", null, "Add capabilities"),
            n("small", null, "Choose as many as you need")
          ], -1)),
          n("ul", kn, [
            (f(!0), b(de, null, ve(e(w), (r) => (f(), b("li", {
              key: r.id
            }, [
              n("button", {
                type: "button",
                class: pe(["obm-profile-card", { selected: e(y).has(r.id) }]),
                disabled: e(F) || !e(ce)(r),
                "aria-pressed": e(y).has(r.id),
                onClick: (Q) => ct(r)
              }, [
                n("span", _n, [
                  _(e(C), {
                    icon: r.icon,
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])
                ]),
                n("span", Cn, [
                  n("span", Sn, m(r.title), 1),
                  n("span", An, m(r.description), 1),
                  n("span", In, [
                    _(e(C), {
                      icon: "tabler:packages",
                      "aria-hidden": "true"
                    }),
                    ae(" " + m(e(j)(r)), 1)
                  ]),
                  e(Z)(r).unavailable.length ? (f(), b("span", Ln, m(e(Z)(r).unavailable.length) + " package" + m(e(Z)(r).unavailable.length === 1 ? "" : "s") + " unavailable in this catalog ", 1)) : z("", !0)
                ]),
                n("span", Pn, [
                  _(e(C), {
                    icon: e(y).has(r.id) ? "tabler:circle-check-filled" : "tabler:circle-plus"
                  }, null, 8, ["icon"]),
                  ae(" " + m(e(y).has(r.id) ? "Selected" : "Add"), 1)
                ])
              ], 10, wn)
            ]))), 128))
          ])
        ])) : z("", !0),
        n("div", qn, [
          n("ul", Mn, [
            n("li", null, [
              n("button", {
                type: "button",
                class: "obm-profile-card custom",
                disabled: e(F),
                onClick: c[1] || (c[1] = (r) => je("recommend"))
              }, [
                n("span", Rn, [
                  _(e(C), {
                    icon: "tabler:sparkles",
                    "aria-hidden": "true"
                  })
                ]),
                c[15] || (c[15] = n("span", { class: "obm-profile-copy" }, [
                  n("span", { class: "obm-profile-title" }, "Recommend packages"),
                  n("span", { class: "obm-profile-description" }, "Describe what you need and let AI prepare a package shortlist for review.")
                ], -1)),
                n("span", En, [
                  _(e(C), { icon: "tabler:chevron-right" })
                ])
              ], 8, Nn)
            ]),
            n("li", null, [
              n("button", {
                type: "button",
                class: "obm-profile-card custom",
                disabled: e(F),
                onClick: c[2] || (c[2] = (r) => je("browse"))
              }, [
                n("span", On, [
                  _(e(C), {
                    icon: "tabler:packages",
                    "aria-hidden": "true"
                  })
                ]),
                c[16] || (c[16] = n("span", { class: "obm-profile-copy" }, [
                  n("span", { class: "obm-profile-title" }, "Browse packages"),
                  n("span", { class: "obm-profile-description" }, "Search the installable catalog and add packages directly to your review.")
                ], -1)),
                n("span", $n, [
                  _(e(C), { icon: "tabler:chevron-right" })
                ])
              ], 8, Tn)
            ])
          ])
        ])
      ])),
      a.value && d.value === "browse" && !e(v) && e(ie).length ? (f(), b("div", Qn, [
        (f(!0), b(de, null, ve(e(ie), (r) => (f(), b("section", {
          key: r.id,
          class: "obm-group"
        }, [
          n("div", jn, [
            _(e(C), {
              icon: r.private ? "tabler:lock" : r.id === "official" ? "tabler:rosette-discount-check" : "tabler:packages",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            n("h2", null, m(r.title), 1),
            n("span", null, m(r.modules.length), 1)
          ]),
          n("ul", Vn, [
            (f(!0), b(de, null, ve(r.modules, (Q) => (f(), b("li", {
              key: e(te)(Q),
              class: "obm-package-row",
              style: We({ "--module-accent": e(Ct)(Q) })
            }, [
              n("div", Un, [
                _(e(C), {
                  icon: e(St)(Q),
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              n("div", Xn, [
                n("div", Yn, [
                  n("strong", null, m(e(ne)(Q)), 1),
                  e(Ae)(Q) ? (f(), b("span", Wn, "private")) : z("", !0)
                ]),
                n("code", null, m(e(te)(Q)), 1),
                n("p", null, m(Q.description || "No description provided."), 1)
              ]),
              n("button", {
                type: "button",
                class: pe({ selected: e(p)(Q) }),
                "aria-pressed": e(p)(Q),
                "aria-label": `${e(p)(Q) ? "Remove" : "Select"} ${e(ne)(Q)}`,
                disabled: e(F),
                onClick: (Oe) => e(Le)(Q)
              }, [
                _(e(C), {
                  icon: e(p)(Q) ? "tabler:check" : "tabler:plus",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                ae(" " + m(e(p)(Q) ? "Selected" : "Select"), 1)
              ], 10, Hn)
            ], 4))), 128))
          ])
        ]))), 128))
      ])) : a.value && d.value === "browse" && !e(v) && !e(h) ? (f(), b("div", Jn, [
        _(e(C), {
          icon: "tabler:package-off",
          "aria-hidden": "true"
        }),
        n("strong", null, m(t.value ? "No packages match this search" : "Everything available is already installed"), 1),
        t.value ? (f(), b("span", Zn, "Try another name or clear the search.")) : z("", !0)
      ])) : z("", !0),
      e(V).length && !e(F) && !e(se) ? (f(), b("section", eo, [
        n("div", to, [
          n("div", null, [
            c[20] || (c[20] = n("h2", { id: "obm-selection-title" }, "Review your setup", -1)),
            n("span", null, m(e(V).length) + " package" + m(e(V).length === 1 ? "" : "s") + " ready to install", 1)
          ]),
          _(e(C), {
            icon: "tabler:shopping-bag-check",
            "aria-hidden": "true"
          })
        ]),
        n("ul", no, [
          (f(!0), b(de, null, ve(e(V), (r) => (f(), b("li", { key: r }, [
            _(e(C), {
              icon: "tabler:package",
              "aria-hidden": "true"
            }),
            n("span", null, [
              n("strong", null, m(e(T)(r)), 1),
              n("small", null, m(r), 1)
            ])
          ]))), 128))
        ]),
        n("div", oo, [
          c[21] || (c[21] = n("span", null, "Nothing installs until you confirm.", -1)),
          n("button", {
            type: "button",
            class: "obm-queue-retry",
            onClick: Re
          }, [
            _(e(C), {
              icon: "tabler:download",
              "aria-hidden": "true"
            }),
            ae(" Install " + m(e(V).length) + " package" + m(e(V).length === 1 ? "" : "s"), 1)
          ])
        ])
      ])) : e(F) || e(se) ? (f(), b("section", so, [
        n("div", ao, [
          n("div", null, [
            n("h2", io, m(st.value), 1),
            n("span", null, m(e(ye)) + " of " + m(e(se) || e(V).length) + " complete", 1)
          ]),
          n("strong", null, m(Te.value) + "%", 1)
        ]),
        n("div", {
          class: "obm-queue-progress",
          role: "progressbar",
          "aria-label": "Package installation progress",
          "aria-valuemin": "0",
          "aria-valuemax": "100",
          "aria-valuenow": Te.value
        }, [
          n("span", {
            style: We({ width: `${Te.value}%` })
          }, null, 4)
        ], 8, lo),
        n("ul", ro, [
          (f(!0), b(de, null, ve(e(ke).length ? e(ke) : e(V).map((r) => ({ component: r, label: e(T)(r), status: "pending", message: void 0 })), (r) => (f(), b("li", {
            key: r.component,
            class: pe(`is-${r.status}`)
          }, [
            _(e(C), {
              icon: r.status === "installed" ? "tabler:circle-check-filled" : r.status === "installing" ? "tabler:loader-2" : r.status === "failed" ? "tabler:alert-circle" : "tabler:clock",
              class: pe({ spin: r.status === "installing" }),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"]),
            n("span", null, [
              n("strong", null, m(r.label), 1),
              n("small", null, m(r.component), 1),
              r.message ? (f(), b("small", co, m(r.message), 1)) : z("", !0)
            ]),
            n("em", null, m(r.status), 1)
          ], 2))), 128))
        ]),
        e(V).length && !e(F) ? (f(), b("button", {
          key: 0,
          type: "button",
          class: "obm-queue-retry",
          onClick: Re
        }, [
          _(e(C), {
            icon: Ee.value ? "tabler:refresh" : "tabler:download",
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          ae(" " + m(at.value), 1)
        ])) : z("", !0)
      ])) : z("", !0),
      e(Y).length || e(we) ? (f(), b("section", uo, [
        n("div", po, [
          n("div", null, [
            c[22] || (c[22] = n("h2", { id: "obm-setups-title" }, "Required setup", -1)),
            n("span", null, m(e(Y).length) + " installed module setup" + m(e(Y).length === 1 ? "" : "s") + " to finish", 1)
          ]),
          _(e(C), {
            icon: "tabler:settings",
            "aria-hidden": "true"
          })
        ]),
        e(we) ? (f(), b("p", mo, m(e(we)), 1)) : z("", !0),
        n("ul", fo, [
          (f(!0), b(de, null, ve(e(Y), (r) => (f(), b("li", {
            key: r.requirement
          }, [
            _(e(C), {
              icon: e(ee) ? "tabler:loader-2" : "tabler:settings",
              class: pe({ spin: e(ee) }),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"]),
            n("span", null, [
              n("strong", null, m(r.title), 1),
              n("small", null, m(r.error || r.descriptor || r.requirement), 1)
            ])
          ]))), 128))
        ]),
        e(ot).length ? (f(), b("div", bo, [
          c[23] || (c[23] = n("span", null, "Each module checks its own setup.", -1)),
          n("button", {
            type: "button",
            class: "obm-queue-retry",
            disabled: e(ee) || e(F),
            onClick: c[9] || (c[9] = //@ts-ignore
            (...r) => e(De) && e(De)(...r))
          }, [
            _(e(C), {
              icon: e(ee) ? "tabler:loader-2" : "tabler:player-play",
              class: pe({ spin: e(ee) }),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"]),
            ae(" " + m(e(ee) ? "Running setup" : "Finish setup"), 1)
          ], 8, vo)
        ])) : z("", !0)
      ])) : z("", !0),
      n("div", ho, [
        n("button", {
          type: "button",
          class: "obm-back",
          onClick: ut
        }, "‹ " + m(a.value ? "Profiles" : "Back"), 1),
        c[24] || (c[24] = n("span", null, null, -1)),
        Ge.value ? (f(), b("button", {
          key: 0,
          type: "button",
          class: "obm-continue",
          disabled: !Qe.value,
          onClick: dt
        }, m(it.value), 9, go)) : z("", !0)
      ])
    ]));
  }
});
export {
  So as default
};
//# sourceMappingURL=OnboardRecommendations-Bs0mdhbx.js.map
