import { ref as z, computed as E, defineComponent as at, onMounted as it, onBeforeUnmount as lt, openBlock as v, createElementBlock as g, unref as e, createVNode as L, createElementVNode as n, toDisplayString as m, createCommentVNode as K, Fragment as me, renderList as ge, createTextVNode as re, normalizeClass as he, withDirectives as Fe, withKeys as rt, withModifiers as ct, vModelText as je, normalizeStyle as Ge } from "vue";
import { Icon as P } from "@iconify/vue";
import { api as $e } from "@wippy-fe/proxy";
import { A as ut } from "./wc-runtime-Chhe4T5p.js";
import { D as dt, g as pt, i as mt, F as ft, a as te, j as ce, m as ye, b as ne, y as Xe, G as bt, w as vt, v as gt, x as ht } from "./requiredSetup-D546yFgi.js";
const yt = () => ut();
function kt({ hub: o, installed: l, installedCount: i, error: s, selectableCandidates: t, candidateKey: a, candidateById: p, queuedLabel: r, profileParameters: k, loadInstalled: f, apiMessage: A }) {
  const h = z([]), y = z(!1), M = z(0), R = z(0), F = z([]), J = /* @__PURE__ */ new Map();
  function Z(_) {
    return h.value.some((S) => S.toLowerCase() === a(_));
  }
  function ue(_) {
    const S = te(_).trim(), q = S.toLowerCase();
    !S || !p(S) || y.value || (h.value = Z(_) ? h.value.filter((x) => x.toLowerCase() !== q) : [...h.value, S], N());
  }
  function ie(_) {
    const S = [...h.value], q = new Set(S.map((x) => x.toLowerCase()));
    for (const x of _) {
      const I = p(x);
      if (!I) continue;
      const T = te(I).trim(), G = T.toLowerCase();
      !T || q.has(G) || (q.add(G), S.push(T));
    }
    h.value = S, N();
  }
  function N() {
    M.value = 0, R.value = 0, F.value = [];
  }
  function j(_, S, q) {
    const x = _.toLowerCase();
    F.value = F.value.map((I) => I.component.toLowerCase() === x ? { ...I, status: S, message: q } : I);
  }
  function O() {
    F.value.length && (F.value = F.value.map((_) => l.value.has(_.component.toLowerCase()) && !J.has(_.component.toLowerCase()) ? { ..._, status: "installed" } : _), M.value = F.value.filter((_) => _.status === "installed").length);
  }
  async function $() {
    if (y.value || !h.value.length) return;
    y.value = !0, s.value = "";
    try {
      if (await f(), O(), _(), !h.value.length) return;
      (!R.value || !F.value.length) && (M.value = 0, R.value = h.value.length, F.value = h.value.map((I) => ({
        component: I,
        label: r(I),
        status: "pending"
      })));
      const S = [...h.value], q = [];
      let x = !1;
      h.value = [];
      for (const I of S) {
        j(I, "installing");
        try {
          const T = I.toLowerCase();
          let G = J.get(T);
          if (!l.value.has(T) || !G) {
            const be = k(I), de = {
              component: I,
              migration_policy: "up",
              ...be?.length ? { parameters: be } : {}
            }, W = Date.now() + 15e3;
            for (; !(await o.securityProjectionStatus()).current; ) {
              const le = W - Date.now();
              if (le <= 0) throw new Error("Security permissions do not become current after installation.");
              await new Promise((we) => setTimeout(we, Math.min(250, le)));
            }
            const oe = await o.planInstall(de);
            G = dt(oe.requirements || []);
            const ee = pt(oe);
            if (ee) throw new Error(ee);
            G.length && J.set(T, G), await mt(o, oe);
          }
          await ft(o, G), J.delete(T);
        } catch (T) {
          const G = A(T, "Install failed.");
          j(I, "failed", G), q.push(I);
          continue;
        }
        j(I, "installed"), i.value++, M.value++, window.dispatchEvent(new CustomEvent("kickside:modules-changed")), window.dispatchEvent(new CustomEvent("kickside:nav-changed"));
        try {
          await f(), O();
        } catch {
          x = !0;
        }
      }
      h.value = q, q.length ? s.value = `${q.length} package${q.length === 1 ? "" : "s"} could not be installed. Review the failed item${q.length === 1 ? "" : "s"} below and retry.` : x && (s.value = "Packages were installed, but the installed-module list could not be refreshed. Refresh the page before continuing.");
    } catch (S) {
      s.value = A(S, "Could not refresh installed modules before starting the queue.");
    } finally {
      y.value = !1;
    }
    function _() {
      const S = new Set(t().map(a));
      h.value = h.value.filter((q, x, I) => {
        const T = q.toLowerCase();
        return (S.has(T) || J.has(T)) && I.findIndex((G) => G.toLowerCase() === T) === x;
      });
    }
  }
  return { queue: h, advancing: y, queueCompleted: M, queueTotal: R, queueLedger: F, toggleQueued: ue, addQueued: ie, isQueued: Z, resetRunProgress: N, setLedgerStatus: j, reconcileLedgerWithInstalled: O, startQueue: $ };
}
const wt = [
  { id: "connections", label: "Connect services", terms: ["connection", "integration", "oauth", "provider"] },
  { id: "automation", label: "Build automations", terms: ["automation", "workflow", "sync", "webhook"] },
  { id: "knowledge", label: "Give agents knowledge", terms: ["knowledge", "documents", "search", "memory"] },
  { id: "analysis", label: "Analyze data", terms: ["analysis", "data", "statistics", "reporting"] },
  { id: "crm", label: "Manage customer data", terms: ["crm", "contacts", "customers", "sales"] },
  { id: "agents", label: "Add agent capabilities", terms: ["agents", "tools", "skills", "mcp"] }
], Qe = "kickside", _t = 60, Ye = 100, Ct = 240, St = 8, At = 48, It = 80, Lt = /* @__PURE__ */ new Set([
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
function Ce(o, l) {
  return B(o).slice(0, l);
}
function Pt(o) {
  return o.slice(0, _t).map((l) => ({
    component: te(l).trim(),
    title: Ce(ne(l), Ye),
    description: Ce(l.description, Ct),
    keywords: (l.keywords || []).slice(0, St).map((i) => Ce(String(i), At)).filter(Boolean)
  })).filter((l) => l.component);
}
function Mt(o, l, i) {
  const s = /* @__PURE__ */ new Map();
  for (const r of i) {
    const k = Ce(ne(r), Ye);
    if (k)
      for (const f of ce(r)) s.has(f) || s.set(f, k);
  }
  const t = /* @__PURE__ */ new Map(), a = (r, k, f) => {
    const A = B(r), h = A.toLowerCase();
    if (!A) return;
    const y = s.get(h), M = Ce(k, 48), R = t.get(h);
    t.set(h, {
      component: A,
      ...y && y.toLowerCase() !== h || R?.title ? { title: y || R?.title } : {},
      ...M || R?.version ? { version: M || R?.version } : {},
      relationship: f === "root" || R?.relationship === "root" ? "root" : "transitive"
    });
  }, p = /* @__PURE__ */ new Set();
  for (const r of o) {
    if (r.installed === !1) {
      for (const k of ce(r)) p.add(k);
      continue;
    }
    a(r.component, r.version, r.is_root === !1 ? "transitive" : "root");
  }
  for (const r of l) {
    const k = ce({ module: r.name, name: r.name });
    if (r.installed === !1 || k.some((A) => p.has(A))) continue;
    const f = r.used_by_count ?? r.used_by?.length ?? 0;
    r.is_root !== !0 && r.transitive === !0 && f === 0 || a(
      r.name,
      r.version,
      r.is_root === !0 || r.transitive === !1 ? "root" : "transitive"
    );
  }
  return Array.from(t.values()).sort((r, k) => +(r.relationship === "transitive") - +(k.relationship === "transitive") || Y(r.component, k.component)).slice(0, It);
}
function Y(o, l) {
  const i = o.trim().toLowerCase(), s = l.trim().toLowerCase();
  return i < s ? -1 : i > s ? 1 : 0;
}
function Se(o) {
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
    Lt.has(t) || i.add(t);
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
    const a = ce(t);
    if (t.installed === !1) {
      for (const p of a) s.add(p);
      continue;
    }
    for (const p of a) i.add(p);
  }
  for (const t of l) {
    if (t.installed === !1) continue;
    const a = ce({ module: t.name, name: t.name });
    if (!a.some((p) => s.has(p)))
      for (const p of a) i.add(p);
  }
  return i;
}
function Ot(o, l) {
  const i = /* @__PURE__ */ new Map(), s = o.slice().sort((t, a) => {
    const p = ce(t)[0] || "", r = ce(a)[0] || "";
    return Y(p, r) || Number(ye(a)) - Number(ye(t)) || Y(Se(t), Se(a)) || Y(ne(t), ne(a)) || Y(B(t.description), B(a.description)) || Y((t.keywords || []).map(String).sort(Y).join("\0"), (a.keywords || []).map(String).sort(Y).join("\0")) || Me(a.total_downloads) - Me(t.total_downloads) || Y(B(t.type), B(a.type)) || Y(B(t.latest_version), B(a.latest_version)) || Y(B(t.id), B(a.id));
  });
  for (const t of s) {
    if (!Xe(t) || bt(t)) continue;
    const a = ce(t), p = a[0];
    !p || a.some((r) => l.has(r)) || i.has(p) || i.set(p, t);
  }
  return Array.from(i.values());
}
function Ue(o, l, i = 5) {
  if (!Array.isArray(o)) return [];
  const s = /* @__PURE__ */ new Map();
  for (const p of l) {
    const r = String(p || "").trim();
    r && !s.has(r.toLowerCase()) && s.set(r.toLowerCase(), r);
  }
  const t = [], a = /* @__PURE__ */ new Set();
  for (const p of o) {
    if (typeof p != "string") continue;
    const r = p.trim().toLowerCase(), k = s.get(r);
    if (!(!k || a.has(r)) && (a.add(r), t.push(k), t.length >= i))
      break;
  }
  return t;
}
function Rt(o, l = 3) {
  const i = [], s = /* @__PURE__ */ new Set();
  for (const t of o)
    for (const a of t.modules) {
      const p = te(a).trim(), r = p.toLowerCase();
      if (!(!p || s.has(r)) && (s.add(r), i.push(p), i.length >= l))
        return i;
    }
  return i;
}
function Te(o, l) {
  return o.map((i) => ({ module: i, score: qt(i, l) })).filter((i) => l.length === 0 || i.score > 0).sort((i, s) => s.score - i.score || Me(s.module.total_downloads) - Me(i.module.total_downloads) || Y(ne(i.module), ne(s.module)) || Y(te(i.module), te(s.module))).map((i) => i.module);
}
function Me(o) {
  const l = Number(o);
  return Number.isFinite(l) ? l : 0;
}
function ze(o, l, i) {
  const s = o.filter((f) => !ye(f)), t = Te(
    s.filter((f) => Se(f).toLowerCase() === Qe),
    l
  ), a = [];
  t.length && a.push({ id: "official", title: "Recommended by KickSide", modules: t, private: !1 });
  const p = /* @__PURE__ */ new Map(), r = i.slice().sort((f, A) => Y(B(f.name), B(A.name)) || Y(B(f.display_name), B(A.display_name)));
  for (const f of r) {
    const A = B(f.name).toLowerCase();
    A && !p.has(A) && p.set(A, f);
  }
  for (const [f, A] of Array.from(p.entries()).sort(([h], [y]) => Y(h, y))) {
    const h = Te(
      o.filter((y) => ye(y) && Se(y).toLowerCase() === f),
      l
    );
    h.length && a.push({
      id: `private:${f}`,
      title: `Private modules from ${B(A.display_name) || B(A.name)}`,
      modules: h,
      private: !0
    });
  }
  const k = Te(
    s.filter((f) => Se(f).toLowerCase() !== Qe),
    l
  );
  return k.length && a.push({ id: "community", title: "Other available modules", modules: k, private: !1 }), a;
}
const We = "kickside.hub:onboarding_profile", Tt = 24, zt = 24, $t = 24, xt = /^[a-z0-9][a-z0-9._-]*\/[a-z0-9][a-z0-9._-]*$/i;
function ke(o) {
  return o && typeof o == "object" && !Array.isArray(o) ? o : {};
}
function se(o, l) {
  return typeof o == "string" ? o.trim().slice(0, l) : "";
}
function fe(o, l) {
  const i = o.trim().toLowerCase(), s = l.trim().toLowerCase();
  return i < s ? -1 : i > s ? 1 : 0;
}
function Bt(o) {
  const l = ke(o);
  return { ...ke(l.data), ...l };
}
function Dt(o) {
  if (typeof o == "boolean") return o;
  if (typeof o == "number") return Number.isFinite(o) ? o : null;
  if (Array.isArray(o)) return o;
  if (o && typeof o == "object") return ke(o);
  const l = se(o, 500);
  return l || null;
}
function Kt(o) {
  if (!Array.isArray(o)) return [];
  const l = [], i = /* @__PURE__ */ new Set();
  for (const s of o.slice(0, $t)) {
    const t = ke(s), a = se(t.name, 200), p = Dt(t.value);
    !a || p === null || i.has(a) || (i.add(a), l.push({ name: a, value: p }));
  }
  return l;
}
function Ft(o) {
  if (!Array.isArray(o)) return [];
  const l = [], i = /* @__PURE__ */ new Set();
  for (const s of o.slice(0, zt)) {
    const t = typeof s == "string" ? { component: s } : ke(s), a = se(t.component, 200), p = a.toLowerCase();
    if (!xt.test(a) || i.has(p)) continue;
    i.add(p);
    const r = se(t.title, 100), k = Kt(t.parameters);
    l.push({
      component: a,
      ...r ? { title: r } : {},
      ...k.length ? { parameters: k } : {}
    });
  }
  return l;
}
function jt(o) {
  if (!Array.isArray(o)) return [];
  const l = [];
  for (const s of o) {
    const t = Bt(s), a = ke(t.meta);
    if (a.type !== We || a.private === !0 || t.enabled === !1) continue;
    const p = se(t.profile, 80) || se(t.key, 80) || se(t.id, 160), r = se(t.title, 100);
    !p || !r || l.push({
      id: p,
      title: r,
      description: se(t.description, 280),
      icon: se(t.icon, 100) || "tabler:packages",
      order: Number.isFinite(Number(t.order)) ? Number(t.order) : 500,
      required: t.required === !0,
      selected: t.selected === !0,
      publicOnly: t.public_only === !0,
      packages: Ft(t.packages)
    });
  }
  l.sort((s, t) => fe(s.id, t.id) || s.order - t.order || fe(s.title, t.title) || fe(s.description, t.description) || fe(s.icon, t.icon) || Number(t.required) - Number(s.required) || Number(t.selected) - Number(s.selected) || Number(t.publicOnly) - Number(s.publicOnly) || fe(
    s.packages.map((a) => `${a.component}\0${a.title || ""}\0${JSON.stringify(a.parameters || [])}`).join(""),
    t.packages.map((a) => `${a.component}\0${a.title || ""}\0${JSON.stringify(a.parameters || [])}`).join("")
  ));
  const i = /* @__PURE__ */ new Map();
  for (const s of l) {
    const t = s.id.toLowerCase();
    i.has(t) || i.set(t, s);
  }
  return Array.from(i.values()).sort((s, t) => s.order - t.order || fe(s.title, t.title) || fe(s.id, t.id)).slice(0, Tt);
}
function Gt(o, l, i) {
  const s = [], t = [], a = [];
  for (const p of o.packages) {
    const r = p.component.toLowerCase();
    l.has(r) ? t.push(p) : i.has(r) ? s.push(p) : a.push(p);
  }
  return { selected: s, installed: t, unavailable: a };
}
function Qt({ hub: o, prompt: l, browseQuery: i, initializeProfileSelection: s }) {
  const t = z(!0), a = z(""), p = z(""), r = z([]), k = z(/* @__PURE__ */ new Set()), f = z([]), A = z(/* @__PURE__ */ new Set()), h = z([]), y = z([]), M = z([]), R = z(0), F = E(() => Ve(l.value, /* @__PURE__ */ new Set())), J = E(() => Ve(i.value, /* @__PURE__ */ new Set())), Z = E(() => Ot(f.value, A.value)), ue = E(() => new Set(Z.value.map(W))), ie = E(() => new Set(r.value.flatMap((d) => d.packages.map((b) => b.component.toLowerCase())))), N = E(() => f.value.filter((d) => {
    const b = W(d);
    return ue.value.has(b) || ie.value.has(b);
  })), j = E(() => ze(Z.value, [], M.value)), O = E(() => ze(Z.value, F.value, M.value)), $ = E(() => ze(Z.value, J.value, M.value)), _ = E(() => $.value.reduce((d, b) => d + b.modules.length, 0)), S = E(() => Mt(
    h.value,
    y.value,
    f.value
  )), q = E(() => new Set(N.value.map(W))), x = E(() => new Set(f.value.filter((d) => d.visibility === "public" && !ye(d) && Xe(d) && (!d.status || d.status === "published") && !!d.latest_version).map(W))), I = E(() => r.value.filter((d) => k.value.has(d.id))), T = E(() => r.value.filter((d) => d.required)), G = E(() => r.value.filter((d) => !d.required)), be = E(() => G.value.filter((d) => k.value.has(d.id)).length);
  function de(d, b) {
    const C = d?.response?.data;
    return typeof C?.error == "string" && C.error ? C.error : d instanceof Error && d.message ? d.message : b;
  }
  function W(d) {
    return te(d).toLowerCase();
  }
  function oe(d) {
    const b = d.toLowerCase();
    return N.value.find((C) => W(C) === b) || null;
  }
  function ee(d) {
    const b = oe(d);
    return b ? ne(b) : d;
  }
  function le(d) {
    return d.packages.map((b) => {
      const C = oe(b.component);
      return C ? ne(C) : b.component.split("/").pop() || b.component;
    }).join(" · ");
  }
  function we(d) {
    const b = d.toLowerCase();
    for (const C of I.value) {
      const w = C.packages.find((U) => U.component.toLowerCase() === b)?.parameters;
      if (w?.length) return w;
    }
  }
  function D(d) {
    const b = new Map(f.value.map((C) => [W(C), C]));
    for (const C of d) {
      const w = W(C);
      w && w !== "kickside/self-reflection" && !b.has(w) && b.set(w, C);
    }
    f.value = Array.from(b.values());
  }
  async function Q() {
    const d = await o.listDependencies({ includeEntries: !1, includeMigrations: !1 });
    h.value = d.dependencies || [], y.value = d.modules || [], A.value = Et(
      d.dependencies || [],
      d.modules || []
    );
  }
  async function _e(d) {
    M.value = d.authenticated && d.expired !== !0 ? d.orgs || [] : [];
    const b = await Promise.all(M.value.map((C) => String(C.name || "").trim()).filter(Boolean).map((C) => o.fetchAllByKeyword(C).catch(() => [])));
    for (const C of b) D(C);
  }
  async function ae() {
    try {
      const { data: d } = await $e.get("/api/v1/keeper/registry/entries", {
        params: { kind: "registry.entry", "meta.type": We, limit: 100 }
      }), b = Array.isArray(d?.entries) ? d.entries : [], C = await Promise.all(b.map(async (w) => {
        const U = w && typeof w == "object" && typeof w.id == "string" ? w.id : "";
        if (!U) return null;
        try {
          const { data: H } = await $e.get("/api/v1/keeper/registry/entry", { params: { id: U } });
          return H?.entry || null;
        } catch {
          return null;
        }
      }));
      r.value = jt(C.filter(Boolean)), p.value = r.value.length ? "" : "No capability bundles are declared. You can still choose packages yourself.";
    } catch (d) {
      r.value = [], p.value = de(d, "Capability bundles could not be loaded. You can still choose packages yourself.");
    }
  }
  async function ve() {
    const d = new Set(f.value.map(W)), b = /* @__PURE__ */ new Map();
    for (const w of r.value)
      for (const U of w.packages) {
        const H = U.component.toLowerCase();
        w.publicOnly && !x.value.has(H) ? b.set(H, !0) : !d.has(H) && !b.has(H) && b.set(H, !1);
      }
    const C = await Promise.all(Array.from(b, ([w, U]) => {
      const H = w.split("/").pop() || w;
      return o.browseModules({ query: H, pageSize: 100, ...U ? { visibility: "public" } : {} }).then((Ie) => (Ie.items || []).filter((Le) => W(Le) === w)).catch(() => []);
    }));
    for (const w of C) D(w);
  }
  async function Ne() {
    t.value = !0, a.value = "", p.value = "";
    try {
      const [d] = await Promise.all([
        o.fetchAllByKeyword(["kickside", "kickside-plugin"]),
        Q(),
        ae()
      ]);
      f.value = [], D(d);
      const b = await o.authStatus().catch(() => ({ success: !0, authenticated: !1 }));
      await _e(b), await ve();
      const C = (w) => !w.publicOnly || w.packages.every((U) => x.value.has(U.component.toLowerCase()));
      if (r.value.some((w) => w.required && !C(w)))
        throw new Error("A required bundle is unavailable in the public Hub catalog.");
      r.value = r.value.filter(C), s();
    } catch (d) {
      f.value = [], a.value = de(d, "Could not load module recommendations.");
    } finally {
      t.value = !1;
    }
  }
  function Ae(d) {
    return Gt(d, A.value, q.value);
  }
  function pe(d) {
    return Ae(d).unavailable.length === 0;
  }
  return {
    loading: t,
    error: a,
    profileError: p,
    prompt: l,
    browseQuery: i,
    profiles: r,
    selectedProfileIds: k,
    candidates: f,
    installed: A,
    installedDependencies: h,
    installedModules: y,
    organizations: M,
    installedCount: R,
    tokens: F,
    browseTokens: J,
    available: Z,
    selectableCandidates: N,
    catalogGroups: j,
    matchingGroups: O,
    browseGroups: $,
    browseResultCount: _,
    workspaceComponents: S,
    availableComponentIds: q,
    selectedProfiles: I,
    requiredProfiles: T,
    optionalProfiles: G,
    optionalProfileCount: be,
    apiMessage: de,
    candidateKey: W,
    candidateById: oe,
    queuedLabel: ee,
    profilePackageLabels: le,
    profileParameters: we,
    mergeCandidates: D,
    loadInstalled: Q,
    loadPrivateOrganizations: _e,
    loadProfiles: ae,
    loadProfileCandidates: ve,
    load: Ne,
    profileSelection: Ae,
    profileUsable: pe
  };
}
function Vt({ hub: o, emit: l, prompt: i, tokens: s, catalogGroups: t, matchingGroups: a, workspaceComponents: p, mergeCandidates: r, addQueued: k, apiMessage: f, error: A }) {
  const h = z(!1), y = z(null);
  let M = null;
  async function R() {
    if (h.value) return;
    const N = s.value.slice(0, 6);
    if (N.length) {
      h.value = !0, A.value = "";
      try {
        const j = await Promise.all(N.map((_) => o.browseModules({ query: _, pageSize: 100 }).then((S) => S.items || []).catch(() => [])));
        for (const _ of j) r(_);
        const O = t.value.flatMap((_) => _.modules), $ = await Z(O);
        if ($.status !== "success") {
          y.value = {
            tone: "warning",
            message: $.message || "AI recommendations are unavailable. You can match the live catalog or browse packages."
          };
          return;
        }
        if (!$.ids.length) {
          y.value = { tone: "info", message: "AI did not find a suitable package in the live catalog." };
          return;
        }
        k($.ids), y.value = {
          tone: "success",
          message: `${$.ids.length} package${$.ids.length === 1 ? "" : "s"} added to your selection. Review the list, then install when ready.`
        };
      } catch (j) {
        y.value = { tone: "warning", message: f(j, "AI recommendations are unavailable.") };
      } finally {
        h.value = !1;
      }
    }
  }
  function F() {
    return i.value.trim();
  }
  function J(N, j) {
    if (Array.isArray(N)) return { status: "success", ids: Ue(N, j) };
    if (!N || typeof N != "object") return { status: "error", ids: [], message: "The recommendation service returned an invalid response." };
    const O = N;
    if (O.success === !0) return { status: "success", ids: Ue(O.component_ids, j) };
    const $ = typeof O.error == "string" && O.error.trim() ? O.error.trim() : "AI recommendations are unavailable.";
    return { status: O.code === "MODEL_UNAVAILABLE" ? "unavailable" : "error", ids: [], message: $ };
  }
  async function Z(N) {
    const j = Pt(N), O = j.map((_) => _.component);
    if (!O.length) return { status: "error", ids: [], message: "No installable catalog packages are available." };
    M && M.abort();
    const $ = new AbortController();
    return M = $, new Promise((_) => {
      let S = !1, q = !1;
      const x = (T) => {
        S || (S = !0, clearTimeout(I), M === $ && (M = null), _(J(T, O)));
      }, I = setTimeout(() => {
        $.abort(), x({ success: !1, code: "TIMEOUT", error: "AI recommendations timed out." });
      }, 8e3);
      l("instrumentRecommendations", {
        need: F(),
        candidate_ids: [...O],
        candidates: j,
        workspace_context: { configured_components: p.value },
        signal: $.signal,
        accept: () => {
          S || (q = !0);
        },
        respond: x
      }), q || x({ success: !1, code: "MODEL_UNAVAILABLE", error: "No configured AI model is available for this onboarding session." });
    });
  }
  function ue() {
    const N = Rt(a.value);
    if (!N.length) {
      y.value = { tone: "info", message: "No catalog packages matched. Try another description or browse packages." };
      return;
    }
    k(N), y.value = {
      tone: "info",
      message: `${N.length} package${N.length === 1 ? "" : "s"} matched from catalog metadata and added to your selection.`
    };
  }
  function ie() {
    M?.abort(), M = null;
  }
  return { searching: h, recommendationNotice: y, recommend: R, matchCatalog: ue, abort: ie };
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
}, pn = {
  class: "obm-profile-grid",
  "aria-label": "Optional capabilities"
}, mn = ["disabled", "aria-pressed", "onClick"], fn = { class: "obm-profile-icon" }, bn = { class: "obm-profile-copy" }, vn = { class: "obm-profile-title" }, gn = { class: "obm-profile-description" }, hn = { class: "obm-profile-packages" }, yn = {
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
}, In = ["disabled"], Ln = { class: "obm-profile-icon" }, Pn = {
  class: "obm-profile-state",
  "aria-hidden": "true"
}, Mn = { class: "obm-custom-head" }, Nn = { key: 0 }, qn = ["aria-busy"], En = { class: "obm-search" }, On = ["disabled"], Rn = ["disabled"], Tn = {
  key: 1,
  class: "obm-browse-search"
}, zn = {
  key: 6,
  class: "obm-groups"
}, $n = { class: "obm-group-head" }, xn = { class: "obm-package-list" }, Bn = { class: "obm-package-icon" }, Dn = { class: "obm-package-body" }, Kn = { class: "obm-package-title" }, Fn = {
  key: 0,
  class: "obm-private"
}, jn = ["aria-pressed", "aria-label", "disabled", "onClick"], Gn = {
  key: 7,
  class: "obm-empty"
}, Qn = { key: 0 }, Vn = {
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
}, no = { class: "obm-foot" }, oo = ["disabled"], co = /* @__PURE__ */ at({
  __name: "OnboardRecommendations",
  setup(o) {
    const l = yt(), i = ht($e), s = z(""), t = z(""), a = z(!1), p = z("recommend"), r = Qt({ hub: i, prompt: s, browseQuery: t, initializeProfileSelection: tt }), {
      loading: k,
      error: f,
      profileError: A,
      profiles: h,
      selectedProfileIds: y,
      installed: M,
      installedCount: R,
      tokens: F,
      selectableCandidates: J,
      catalogGroups: Z,
      matchingGroups: ue,
      browseGroups: ie,
      browseResultCount: N,
      workspaceComponents: j,
      selectedProfiles: O,
      requiredProfiles: $,
      optionalProfiles: _,
      optionalProfileCount: S,
      apiMessage: q,
      candidateKey: x,
      candidateById: I,
      queuedLabel: T,
      profilePackageLabels: G,
      profileParameters: be,
      mergeCandidates: de,
      loadInstalled: W,
      load: oe,
      profileSelection: ee,
      profileUsable: le
    } = r, we = kt({
      hub: i,
      installed: M,
      installedCount: R,
      error: f,
      selectableCandidates: () => J.value,
      candidateKey: x,
      candidateById: I,
      queuedLabel: T,
      profileParameters: be,
      loadInstalled: W,
      apiMessage: q
    }), {
      queue: D,
      advancing: Q,
      queueCompleted: _e,
      queueTotal: ae,
      queueLedger: ve,
      toggleQueued: Ne,
      addQueued: Ae,
      isQueued: pe,
      resetRunProgress: d,
      startQueue: b
    } = we, C = Vt({
      hub: i,
      emit: l,
      prompt: s,
      tokens: F,
      catalogGroups: Z,
      matchingGroups: ue,
      workspaceComponents: j,
      mergeCandidates: de,
      addQueued: Ae,
      apiMessage: q,
      error: f
    }), { searching: w, recommendationNotice: U, recommend: H, matchCatalog: Ie } = C, Le = E(() => !Q.value && D.value.length === 0), qe = E(() => ve.value.some((X) => X.status === "failed")), He = E(() => Q.value ? "Installing packages" : qe.value ? "Some packages need attention" : ae.value ? "Packages installed" : "Selected packages"), Je = E(() => qe.value ? "Retry failed" : "Install selected"), xe = E(() => !k.value && !f.value && Le.value && (a.value || O.value.length > 0)), Ee = E(() => ae.value ? Math.round(_e.value / ae.value * 100) : 0), Ze = E(() => Q.value ? "Installation in progress…" : D.value.length ? "Install selected packages first" : O.value.length ? "Continue with this setup ›" : a.value ? R.value ? "Continue ›" : "Continue without installing ›" : "Choose capability bundles");
    function et() {
      const X = [], c = /* @__PURE__ */ new Set();
      for (const u of O.value)
        for (const V of ee(u).selected) {
          const Oe = I(V.component), Re = Oe ? te(Oe).trim() : V.component, Ke = Re.toLowerCase();
          !Re || c.has(Ke) || (c.add(Ke), X.push(Re));
        }
      return X;
    }
    function Pe() {
      D.value = et(), d();
    }
    function tt() {
      const X = h.value.filter((c) => (c.required || c.selected) && le(c)).map((c) => c.id);
      y.value = new Set(X), Pe();
    }
    function nt(X) {
      if (Q.value || !le(X) || (a.value = !1, X.required)) return;
      const c = new Set(y.value);
      c.has(X.id) ? c.delete(X.id) : c.add(X.id), y.value = c, Pe();
    }
    function Be(X) {
      Q.value || (a.value = !0, p.value = X, U.value = null, y.value = new Set(h.value.filter((c) => c.required).map((c) => c.id)), Pe());
    }
    function De() {
      Q.value || (a.value = !1, U.value = null, Pe());
    }
    function ot() {
      a.value ? De() : l("back", void 0);
    }
    function st() {
      if (!xe.value) return;
      const X = a.value && R.value === 0, c = O.value.map((u) => u.id);
      l("done", {
        status: X ? "skipped" : "completed",
        installed_count: R.value,
        ...c.length === 1 ? { profile: c[0] } : {},
        ...c.length ? { profiles: c } : {}
      });
    }
    return it(oe), lt(C.abort), (X, c) => (v(), g("div", Ut, [
      e(f) ? (v(), g("div", Xt, [
        L(e(P), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        n("span", null, m(e(f)), 1),
        n("button", {
          type: "button",
          onClick: c[0] || (c[0] = (u) => e(D).length ? e(b)() : e(oe))
        }, m(e(D).length ? "Retry failed" : "Try again"), 1)
      ])) : K("", !0),
      e(R) ? (v(), g("div", Yt, [
        L(e(P), {
          icon: "tabler:circle-check",
          "aria-hidden": "true"
        }),
        n("span", null, m(e(R)) + " module" + m(e(R) === 1 ? "" : "s") + " added to this workspace.", 1)
      ])) : K("", !0),
      e(A) ? (v(), g("div", Wt, [
        L(e(P), {
          icon: "tabler:info-circle",
          "aria-hidden": "true"
        }),
        n("span", null, m(e(A)), 1)
      ])) : K("", !0),
      e(k) ? (v(), g("div", Ht, [
        L(e(P), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        c[11] || (c[11] = n("span", null, "Checking available modules…", -1))
      ])) : a.value ? (v(), g(me, { key: 5 }, [
        n("div", Mn, [
          n("button", {
            type: "button",
            onClick: De
          }, [
            L(e(P), {
              icon: "tabler:arrow-left",
              "aria-hidden": "true"
            }),
            c[18] || (c[18] = re(" Profiles", -1))
          ]),
          n("h2", null, m(p.value === "recommend" ? "Recommend packages" : "Browse packages"), 1),
          p.value === "browse" ? (v(), g("span", Nn, m(e(N)) + " available", 1)) : K("", !0)
        ]),
        p.value === "recommend" ? (v(), g("div", {
          key: 0,
          class: "obm-prompt",
          "aria-busy": e(w)
        }, [
          c[19] || (c[19] = n("label", { for: "obm-need" }, "What should this workspace do?", -1)),
          n("div", En, [
            L(e(P), {
              icon: "tabler:sparkles",
              "aria-hidden": "true"
            }),
            Fe(n("input", {
              id: "obm-need",
              "onUpdate:modelValue": c[3] || (c[3] = (u) => s.value = u),
              placeholder: "For example: analyze sales data and create reports",
              onKeydown: c[4] || (c[4] = rt(ct(
                //@ts-ignore
                (...u) => e(H) && e(H)(...u),
                ["prevent"]
              ), ["enter"]))
            }, null, 544), [
              [je, s.value]
            ]),
            n("button", {
              type: "button",
              disabled: e(w) || e(F).length === 0 || e(Q),
              onClick: c[5] || (c[5] = //@ts-ignore
              (...u) => e(H) && e(H)(...u))
            }, [
              L(e(P), {
                icon: e(w) ? "tabler:loader-2" : "tabler:sparkles",
                class: he({ spin: e(w) }),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              re(" " + m(e(w) ? "Finding packages…" : "Recommend packages"), 1)
            ], 8, On)
          ]),
          c[20] || (c[20] = n("span", null, "AI chooses only from installable packages and adds them to your review list. Nothing installs until you confirm.", -1)),
          e(U) ? (v(), g("div", {
            key: 0,
            class: he(["obm-recommendation-result", `is-${e(U).tone}`]),
            role: "status"
          }, [
            n("span", null, m(e(U).message), 1),
            e(U).tone === "warning" ? (v(), g("button", {
              key: 0,
              type: "button",
              disabled: e(Q),
              onClick: c[6] || (c[6] = //@ts-ignore
              (...u) => e(Ie) && e(Ie)(...u))
            }, "Match catalog instead", 8, Rn)) : K("", !0)
          ], 2)) : K("", !0)
        ], 8, qn)) : (v(), g("div", Tn, [
          L(e(P), {
            icon: "tabler:search",
            "aria-hidden": "true"
          }),
          Fe(n("input", {
            "onUpdate:modelValue": c[7] || (c[7] = (u) => t.value = u),
            type: "search",
            placeholder: "Search packages",
            "aria-label": "Search available packages"
          }, null, 512), [
            [je, t.value]
          ]),
          t.value ? (v(), g("button", {
            key: 0,
            type: "button",
            "aria-label": "Clear package search",
            onClick: c[8] || (c[8] = (u) => t.value = "")
          }, [
            L(e(P), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ])) : K("", !0)
        ]))
      ], 64)) : (v(), g("section", Jt, [
        n("div", Zt, [
          c[12] || (c[12] = n("div", null, [
            n("h2", { id: "obm-profile-title" }, "Choose capabilities"),
            n("p", null, "Your foundation is included. Add any capabilities you need, then review and install everything together.")
          ], -1)),
          e(S) ? (v(), g("span", en, m(e(S)) + " selected", 1)) : K("", !0)
        ]),
        e($).length ? (v(), g("div", tn, [
          c[14] || (c[14] = n("div", { class: "obm-menu-label" }, [
            n("span", null, "Included"),
            n("small", null, "Ready in every workspace")
          ], -1)),
          n("ul", nn, [
            (v(!0), g(me, null, ge(e($), (u) => (v(), g("li", {
              key: u.id
            }, [
              n("div", on, [
                n("span", sn, [
                  L(e(P), {
                    icon: u.icon,
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])
                ]),
                n("span", an, [
                  n("span", ln, m(u.title), 1),
                  n("span", rn, m(u.description), 1),
                  n("span", cn, [
                    L(e(P), {
                      icon: "tabler:packages",
                      "aria-hidden": "true"
                    }),
                    re(" " + m(e(G)(u)), 1)
                  ]),
                  e(ee)(u).unavailable.length ? (v(), g("span", un, m(e(ee)(u).unavailable.length) + " package" + m(e(ee)(u).unavailable.length === 1 ? "" : "s") + " unavailable in this catalog ", 1)) : K("", !0)
                ]),
                c[13] || (c[13] = n("span", { class: "obm-profile-state is-included" }, "Included", -1))
              ])
            ]))), 128))
          ])
        ])) : K("", !0),
        e(_).length ? (v(), g("div", dn, [
          c[15] || (c[15] = n("div", { class: "obm-menu-label" }, [
            n("span", null, "Add capabilities"),
            n("small", null, "Choose as many as you need")
          ], -1)),
          n("ul", pn, [
            (v(!0), g(me, null, ge(e(_), (u) => (v(), g("li", {
              key: u.id
            }, [
              n("button", {
                type: "button",
                class: he(["obm-profile-card", { selected: e(y).has(u.id) }]),
                disabled: e(Q) || !e(le)(u),
                "aria-pressed": e(y).has(u.id),
                onClick: (V) => nt(u)
              }, [
                n("span", fn, [
                  L(e(P), {
                    icon: u.icon,
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])
                ]),
                n("span", bn, [
                  n("span", vn, m(u.title), 1),
                  n("span", gn, m(u.description), 1),
                  n("span", hn, [
                    L(e(P), {
                      icon: "tabler:packages",
                      "aria-hidden": "true"
                    }),
                    re(" " + m(e(G)(u)), 1)
                  ]),
                  e(ee)(u).unavailable.length ? (v(), g("span", yn, m(e(ee)(u).unavailable.length) + " package" + m(e(ee)(u).unavailable.length === 1 ? "" : "s") + " unavailable in this catalog ", 1)) : K("", !0)
                ]),
                n("span", kn, [
                  L(e(P), {
                    icon: e(y).has(u.id) ? "tabler:circle-check-filled" : "tabler:circle-plus"
                  }, null, 8, ["icon"]),
                  re(" " + m(e(y).has(u.id) ? "Selected" : "Add"), 1)
                ])
              ], 10, mn)
            ]))), 128))
          ])
        ])) : K("", !0),
        n("div", wn, [
          n("ul", _n, [
            n("li", null, [
              n("button", {
                type: "button",
                class: "obm-profile-card custom",
                disabled: e(Q),
                onClick: c[1] || (c[1] = (u) => Be("recommend"))
              }, [
                n("span", Sn, [
                  L(e(P), {
                    icon: "tabler:sparkles",
                    "aria-hidden": "true"
                  })
                ]),
                c[16] || (c[16] = n("span", { class: "obm-profile-copy" }, [
                  n("span", { class: "obm-profile-title" }, "Recommend packages"),
                  n("span", { class: "obm-profile-description" }, "Describe what you need and let AI prepare a package shortlist for review.")
                ], -1)),
                n("span", An, [
                  L(e(P), { icon: "tabler:chevron-right" })
                ])
              ], 8, Cn)
            ]),
            n("li", null, [
              n("button", {
                type: "button",
                class: "obm-profile-card custom",
                disabled: e(Q),
                onClick: c[2] || (c[2] = (u) => Be("browse"))
              }, [
                n("span", Ln, [
                  L(e(P), {
                    icon: "tabler:packages",
                    "aria-hidden": "true"
                  })
                ]),
                c[17] || (c[17] = n("span", { class: "obm-profile-copy" }, [
                  n("span", { class: "obm-profile-title" }, "Browse packages"),
                  n("span", { class: "obm-profile-description" }, "Search the installable catalog and add packages directly to your review.")
                ], -1)),
                n("span", Pn, [
                  L(e(P), { icon: "tabler:chevron-right" })
                ])
              ], 8, In)
            ])
          ])
        ])
      ])),
      a.value && p.value === "browse" && !e(k) && e(ie).length ? (v(), g("div", zn, [
        (v(!0), g(me, null, ge(e(ie), (u) => (v(), g("section", {
          key: u.id,
          class: "obm-group"
        }, [
          n("div", $n, [
            L(e(P), {
              icon: u.private ? "tabler:lock" : u.id === "official" ? "tabler:rosette-discount-check" : "tabler:packages",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            n("h2", null, m(u.title), 1),
            n("span", null, m(u.modules.length), 1)
          ]),
          n("ul", xn, [
            (v(!0), g(me, null, ge(u.modules, (V) => (v(), g("li", {
              key: e(te)(V),
              class: "obm-package-row",
              style: Ge({ "--module-accent": e(vt)(V) })
            }, [
              n("div", Bn, [
                L(e(P), {
                  icon: e(gt)(V),
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              n("div", Dn, [
                n("div", Kn, [
                  n("strong", null, m(e(ne)(V)), 1),
                  e(ye)(V) ? (v(), g("span", Fn, "private")) : K("", !0)
                ]),
                n("code", null, m(e(te)(V)), 1),
                n("p", null, m(V.description || "No description provided."), 1)
              ]),
              n("button", {
                type: "button",
                class: he({ selected: e(pe)(V) }),
                "aria-pressed": e(pe)(V),
                "aria-label": `${e(pe)(V) ? "Remove" : "Select"} ${e(ne)(V)}`,
                disabled: e(Q),
                onClick: (Oe) => e(Ne)(V)
              }, [
                L(e(P), {
                  icon: e(pe)(V) ? "tabler:check" : "tabler:plus",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                re(" " + m(e(pe)(V) ? "Selected" : "Select"), 1)
              ], 10, jn)
            ], 4))), 128))
          ])
        ]))), 128))
      ])) : a.value && p.value === "browse" && !e(k) && !e(f) ? (v(), g("div", Gn, [
        L(e(P), {
          icon: "tabler:package-off",
          "aria-hidden": "true"
        }),
        n("strong", null, m(t.value ? "No packages match this search" : "Everything available is already installed"), 1),
        t.value ? (v(), g("span", Qn, "Try another name or clear the search.")) : K("", !0)
      ])) : K("", !0),
      e(D).length && !e(Q) && !e(ae) ? (v(), g("section", Vn, [
        n("div", Un, [
          n("div", null, [
            c[21] || (c[21] = n("h2", { id: "obm-selection-title" }, "Review your setup", -1)),
            n("span", null, m(e(D).length) + " package" + m(e(D).length === 1 ? "" : "s") + " ready to install", 1)
          ]),
          L(e(P), {
            icon: "tabler:shopping-bag-check",
            "aria-hidden": "true"
          })
        ]),
        n("ul", Xn, [
          (v(!0), g(me, null, ge(e(D), (u) => (v(), g("li", { key: u }, [
            L(e(P), {
              icon: "tabler:package",
              "aria-hidden": "true"
            }),
            n("span", null, [
              n("strong", null, m(e(T)(u)), 1),
              n("small", null, m(u), 1)
            ])
          ]))), 128))
        ]),
        n("div", Yn, [
          c[22] || (c[22] = n("span", null, "Nothing installs until you confirm.", -1)),
          n("button", {
            type: "button",
            class: "obm-queue-retry",
            onClick: c[9] || (c[9] = //@ts-ignore
            (...u) => e(b) && e(b)(...u))
          }, [
            L(e(P), {
              icon: "tabler:download",
              "aria-hidden": "true"
            }),
            re(" Install " + m(e(D).length) + " package" + m(e(D).length === 1 ? "" : "s"), 1)
          ])
        ])
      ])) : e(Q) || e(ae) ? (v(), g("section", Wn, [
        n("div", Hn, [
          n("div", null, [
            n("h2", Jn, m(He.value), 1),
            n("span", null, m(e(_e)) + " of " + m(e(ae) || e(D).length) + " complete", 1)
          ]),
          n("strong", null, m(Ee.value) + "%", 1)
        ]),
        n("div", {
          class: "obm-queue-progress",
          role: "progressbar",
          "aria-label": "Package installation progress",
          "aria-valuemin": "0",
          "aria-valuemax": "100",
          "aria-valuenow": Ee.value
        }, [
          n("span", {
            style: Ge({ width: `${Ee.value}%` })
          }, null, 4)
        ], 8, Zn),
        n("ul", eo, [
          (v(!0), g(me, null, ge(e(ve).length ? e(ve) : e(D).map((u) => ({ component: u, label: e(T)(u), status: "pending", message: void 0 })), (u) => (v(), g("li", {
            key: u.component,
            class: he(`is-${u.status}`)
          }, [
            L(e(P), {
              icon: u.status === "installed" ? "tabler:circle-check-filled" : u.status === "installing" ? "tabler:loader-2" : u.status === "failed" ? "tabler:alert-circle" : "tabler:clock",
              class: he({ spin: u.status === "installing" }),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"]),
            n("span", null, [
              n("strong", null, m(u.label), 1),
              n("small", null, m(u.component), 1),
              u.message ? (v(), g("small", to, m(u.message), 1)) : K("", !0)
            ]),
            n("em", null, m(u.status), 1)
          ], 2))), 128))
        ]),
        e(D).length && !e(Q) ? (v(), g("button", {
          key: 0,
          type: "button",
          class: "obm-queue-retry",
          onClick: c[10] || (c[10] = //@ts-ignore
          (...u) => e(b) && e(b)(...u))
        }, [
          L(e(P), {
            icon: qe.value ? "tabler:refresh" : "tabler:download",
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          re(" " + m(Je.value), 1)
        ])) : K("", !0)
      ])) : K("", !0),
      n("div", no, [
        n("button", {
          type: "button",
          class: "obm-back",
          onClick: ot
        }, "‹ " + m(a.value ? "Profiles" : "Back"), 1),
        c[23] || (c[23] = n("span", null, null, -1)),
        Le.value ? (v(), g("button", {
          key: 0,
          type: "button",
          class: "obm-continue",
          disabled: !xe.value,
          onClick: st
        }, m(Ze.value), 9, oo)) : K("", !0)
      ])
    ]));
  }
});
export {
  co as default
};
//# sourceMappingURL=OnboardRecommendations-CAcYG0K9.js.map
