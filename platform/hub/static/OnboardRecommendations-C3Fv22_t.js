import { ref as O, computed as $, openBlock as p, createElementBlock as m, mergeProps as Ie, createElementVNode as c, renderSlot as Et, defineComponent as Ae, normalizeClass as ne, createVNode as x, unref as f, toDisplayString as C, createCommentVNode as E, createTextVNode as J, Fragment as Y, renderList as Z, useModel as Ye, withDirectives as $e, withKeys as _t, withModifiers as Tt, vModelText as Xe, normalizeStyle as at, mergeModels as Je, watch as Pt, onMounted as Nt, onBeforeUnmount as Rt, createBlock as Bt, vShow as ze } from "vue";
import { Icon as N } from "@iconify/vue";
import { api as je } from "@wippy-fe/proxy";
import { E as qt, g as zt, i as Ft, G as it, a as ee, j as de, m as pe, b as se, z as lt, H as Dt, s as jt, x as Vt, w as Kt, _ as Gt, y as Ut } from "./SystemTabs.vue_vue_type_script_setup_true_lang-CM_lWZVs.js";
import { A as Qt, B as Ht, f as Wt } from "./wc-runtime-D9o8nEJ7.js";
const Yt = () => Qt(), Q = (e) => e.trim().toLowerCase();
function Ue(e, n) {
  return e.includes(n) ? e.filter((t) => t !== n) : [...e, n];
}
function rt() {
  return { offers: [], addons: {}, choices: {}, connections: [], extras: [] };
}
function Xt(e) {
  return {
    ...rt(),
    offers: e.filter((n) => n.placement === "offer" && n.selected).map((n) => n.id)
  };
}
function Jt(e, n) {
  return { ...e, offers: Ue(e.offers, n) };
}
function Zt(e, n, t) {
  return {
    ...e,
    addons: { ...e.addons, [n]: Ue(e.addons[n] || [], Q(t)) }
  };
}
function en(e, n, t, s) {
  const o = { ...e.choices[n] || {} };
  return s ? o[t] = Q(s) : delete o[t], { ...e, choices: { ...e.choices, [n]: o } };
}
function tn(e, n) {
  return { ...e, connections: Ue(e.connections, Q(n)) };
}
function nn(e, n) {
  const t = n.trim(), s = e.extras.some((o) => Q(o) === Q(t));
  return {
    ...e,
    extras: s ? e.extras.filter((o) => Q(o) !== Q(t)) : [...e.extras, t]
  };
}
function on(e, n) {
  const t = [...e.extras], s = new Set(t.map(Q));
  for (const o of n) {
    const a = o.trim();
    !a || s.has(Q(a)) || (s.add(Q(a)), t.push(a));
  }
  return { ...e, extras: t };
}
function ct(e, n) {
  if (!e.needsModel || n[e.needsModel] === !0) return { available: !0 };
  const t = n[e.needsModel], s = t === void 0 ? "checking" : t === null ? "unchecked" : "missing";
  return { available: !1, capability: e.needsModel, reason: s };
}
function dt(e, n, t) {
  return (e.addons[n] || []).includes(Q(t));
}
function Ve(e, n, t) {
  return e.choices[n]?.[t] || null;
}
function Ee(e, n) {
  return e.known && e.keys.has(Q(n));
}
function sn(e, n, t) {
  return e.packages.length && e.packages.every((s) => Ee(t, s.component)) ? "installed" : n.offers.includes(e.id) ? "selected" : "add";
}
function an(e, n, t, s) {
  const o = [], a = /* @__PURE__ */ new Set(), r = (i) => {
    const d = Q(i.component);
    !d || a.has(d) || Ee(t, i.component) || (a.add(d), o.push(i));
  }, l = (i, d, u) => ({ component: i.component, ...i.title ? { title: i.title } : {}, ...i.parameters?.length ? { parameters: i.parameters } : {}, source: d, profile: u });
  if (t.known) {
    for (const i of e)
      if (i.placement === "included")
        for (const d of i.packages) r(l(d, "included", i.id));
  }
  for (const i of e)
    if (!(i.placement !== "offer" || !n.offers.includes(i.id))) {
      for (const d of i.packages) r(l(d, "offer", i.id));
      for (const d of i.addons)
        dt(n, i.id, d.component) && ct(d, s).available && r(l(d, "addon", i.id));
      for (const d of i.chooseOne) {
        const u = Ve(n, i.id, d.id), g = d.options.find((b) => Q(b.component) === u);
        g && r(l(g, "choice", i.id));
      }
    }
  for (const i of e)
    if (i.placement === "connection")
      for (const d of i.packages)
        n.connections.includes(Q(d.component)) && r(l(d, "connection", i.id));
  for (const i of n.extras) r({ component: i, source: "extra" });
  return o;
}
function ln(e, n) {
  return e.filter((t) => t.placement === "offer" && n.offers.includes(t.id) || t.placement === "connection" && t.packages.some((s) => n.connections.includes(Q(s.component)))).map((t) => t.id);
}
function rn(e) {
  return new Set(e.filter((n) => n.placement === "administrator").flatMap((n) => n.packages.map((t) => Q(t.component))));
}
function cn({ hub: e, installed: n, installedCount: t, error: s, selectableCandidates: o, candidateKey: a, candidateById: r, queuedLabel: l, profileParameters: i, loadInstalled: d, apiMessage: u }) {
  const g = O([]), b = O(!1), h = O(0), w = O(0), M = O([]), X = /* @__PURE__ */ new Map();
  function oe(A) {
    return g.value.some((I) => I.toLowerCase() === a(A));
  }
  function ie(A) {
    const I = ee(A).trim(), R = I.toLowerCase();
    !I || !r(I) || b.value || (g.value = oe(A) ? g.value.filter((z) => z.toLowerCase() !== R) : [...g.value, I], T());
  }
  function le(A) {
    const I = [...g.value], R = new Set(I.map((z) => z.toLowerCase()));
    for (const z of A) {
      const _ = r(z);
      if (!_) continue;
      const V = ee(_).trim(), H = V.toLowerCase();
      !V || R.has(H) || (R.add(H), I.push(V));
    }
    g.value = I, T();
  }
  function T() {
    h.value = 0, w.value = 0, M.value = [];
  }
  function B(A, I, R) {
    const z = A.toLowerCase();
    M.value = M.value.map((_) => _.component.toLowerCase() === z ? { ..._, status: I, message: R } : _);
  }
  function D() {
    M.value.length && (M.value = M.value.map((A) => n.value.has(A.component.toLowerCase()) && !X.has(A.component.toLowerCase()) ? { ...A, status: "installed" } : A), h.value = M.value.filter((A) => A.status === "installed").length);
  }
  async function j() {
    if (b.value || !g.value.length) return;
    b.value = !0, s.value = "";
    try {
      if (await d(), D(), A(), !g.value.length) return;
      (!w.value || !M.value.length) && (h.value = 0, w.value = g.value.length, M.value = g.value.map((_) => ({
        component: _,
        label: l(_),
        status: "pending"
      })));
      const I = [...g.value], R = [];
      let z = !1;
      g.value = [];
      for (const _ of I) {
        B(_, "installing");
        try {
          const V = _.toLowerCase();
          let H = X.get(V);
          if (!n.value.has(V) || !H) {
            const he = i(_), re = {
              component: _,
              migration_policy: "up",
              ...he?.length ? { parameters: he } : {}
            }, U = Date.now() + 15e3;
            for (; !(await e.securityProjectionStatus()).current; ) {
              const ue = U - Date.now();
              if (ue <= 0) throw new Error("Security permissions do not become current after installation.");
              await new Promise((ye) => setTimeout(ye, Math.min(250, ue)));
            }
            const ae = await e.planInstall(re);
            H = qt(ae.requirements || []);
            const ce = zt(ae);
            if (ce) throw new Error(ce);
            H.length && X.set(V, H), await Ft(e, ae);
          }
          await it(e, H), X.delete(V);
        } catch (V) {
          const H = u(V, "Install failed.");
          B(_, "failed", H), R.push(_);
          continue;
        }
        B(_, "installed"), t.value++, h.value++, window.dispatchEvent(new CustomEvent("kickside:modules-changed")), window.dispatchEvent(new CustomEvent("kickside:nav-changed"));
        try {
          await d(), D();
        } catch {
          z = !0;
        }
      }
      g.value = R, R.length ? s.value = `${R.length} package${R.length === 1 ? "" : "s"} could not be installed. Review the failed item${R.length === 1 ? "" : "s"} below and retry.` : z && (s.value = "Packages were installed, but the installed-module list could not be refreshed. Refresh the page before continuing.");
    } catch (I) {
      s.value = u(I, "Could not refresh installed modules before starting the queue.");
    } finally {
      b.value = !1;
    }
    function A() {
      const I = new Set(o().map(a));
      g.value = g.value.filter((R, z, _) => {
        const V = R.toLowerCase();
        return (I.has(V) || X.has(V)) && _.findIndex((H) => H.toLowerCase() === V) === z;
      });
    }
  }
  return { queue: g, advancing: b, queueCompleted: h, queueTotal: w, queueLedger: M, toggleQueued: ie, addQueued: le, isQueued: oe, resetRunProgress: T, setLedgerStatus: B, reconcileLedgerWithInstalled: D, startQueue: j };
}
const dn = [
  { id: "connections", label: "Connect services", terms: ["connection", "integration", "oauth", "provider"] },
  { id: "automation", label: "Build automations", terms: ["automation", "workflow", "sync", "webhook"] },
  { id: "knowledge", label: "Give agents knowledge", terms: ["knowledge", "documents", "search", "memory"] },
  { id: "analysis", label: "Analyze data", terms: ["analysis", "data", "statistics", "reporting"] },
  { id: "crm", label: "Manage customer data", terms: ["crm", "contacts", "customers", "sales"] },
  { id: "agents", label: "Add agent capabilities", terms: ["agents", "tools", "skills", "mcp"] }
], Ke = "kickside", un = 60, ut = 100, fn = 240, pn = 8, mn = 48, hn = 80, gn = /* @__PURE__ */ new Set([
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
function F(e) {
  return typeof e == "string" ? e.trim() : "";
}
function Se(e, n) {
  return F(e).slice(0, n);
}
function bn(e) {
  return e.slice(0, un).map((n) => ({
    component: ee(n).trim(),
    title: Se(se(n), ut),
    description: Se(n.description, fn),
    keywords: (n.keywords || []).slice(0, pn).map((t) => Se(String(t), mn)).filter(Boolean)
  })).filter((n) => n.component);
}
function vn(e, n, t) {
  const s = /* @__PURE__ */ new Map();
  for (const l of t) {
    const i = Se(se(l), ut);
    if (i)
      for (const d of de(l)) s.has(d) || s.set(d, i);
  }
  const o = /* @__PURE__ */ new Map(), a = (l, i, d) => {
    const u = F(l), g = u.toLowerCase();
    if (!u) return;
    const b = s.get(g), h = Se(i, 48), w = o.get(g);
    o.set(g, {
      component: u,
      ...b && b.toLowerCase() !== g || w?.title ? { title: b || w?.title } : {},
      ...h || w?.version ? { version: h || w?.version } : {},
      relationship: d === "root" || w?.relationship === "root" ? "root" : "transitive"
    });
  }, r = /* @__PURE__ */ new Set();
  for (const l of e) {
    if (l.installed === !1) {
      for (const i of de(l)) r.add(i);
      continue;
    }
    a(l.component, l.version, l.is_root === !1 ? "transitive" : "root");
  }
  for (const l of n) {
    const i = de({ module: l.name, name: l.name });
    if (l.installed === !1 || i.some((u) => r.has(u))) continue;
    const d = l.used_by_count ?? l.used_by?.length ?? 0;
    l.is_root !== !0 && l.transitive === !0 && d === 0 || a(
      l.name,
      l.version,
      l.is_root === !0 || l.transitive === !1 ? "root" : "transitive"
    );
  }
  return Array.from(o.values()).sort((l, i) => +(l.relationship === "transitive") - +(i.relationship === "transitive") || W(l.component, i.component)).slice(0, hn);
}
function W(e, n) {
  const t = e.trim().toLowerCase(), s = n.trim().toLowerCase();
  return t < s ? -1 : t > s ? 1 : 0;
}
function we(e) {
  const n = F(e.org);
  if (n) return n;
  if (typeof e.organization == "string") return e.organization.trim();
  if (e.organization && typeof e.organization == "object") {
    const s = e.organization;
    return F(s.slug) || F(s.name);
  }
  const t = ee(e);
  return t.includes("/") ? t.split("/")[0] : "";
}
function wn(e) {
  return pe(e) || we(e).toLowerCase() === Ke;
}
function Ze(e, n) {
  const t = /* @__PURE__ */ new Set();
  for (const o of e.toLowerCase().match(/[a-z0-9][a-z0-9_-]{2,}/g) || [])
    gn.has(o) || t.add(o);
  const s = new Set(Array.from(n, (o) => String(o)));
  for (const o of dn)
    if (s.has(o.id))
      for (const a of o.terms) t.add(a);
  return Array.from(t);
}
function ft(e) {
  return {
    component: ee(e).toLowerCase(),
    title: se(e).toLowerCase(),
    description: F(e.description).toLowerCase(),
    keywords: new Set((e.keywords || []).map((n) => String(n).trim().toLowerCase()).filter(Boolean))
  };
}
function yn(e, n) {
  if (n.length === 0) return 1;
  const t = ft(e);
  let s = 0;
  for (const o of n)
    t.keywords.has(o) && (s += 40), t.component.split(/[^a-z0-9]+/).includes(o) ? s += 28 : t.component.includes(o) && (s += 12), t.title.split(/[^a-z0-9]+/).includes(o) ? s += 24 : t.title.includes(o) && (s += 10), t.description.includes(o) && (s += 5);
  return s;
}
function kn(e, n = []) {
  const t = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Set();
  for (const o of e) {
    const a = de(o);
    if (o.installed === !1) {
      for (const r of a) s.add(r);
      continue;
    }
    for (const r of a) t.add(r);
  }
  for (const o of n) {
    if (o.installed === !1) continue;
    const a = de({ module: o.name, name: o.name });
    if (!a.some((r) => s.has(r)))
      for (const r of a) t.add(r);
  }
  return t;
}
function Cn(e, n) {
  const t = /* @__PURE__ */ new Map(), s = e.slice().sort((o, a) => {
    const r = de(o)[0] || "", l = de(a)[0] || "";
    return W(r, l) || Number(pe(a)) - Number(pe(o)) || W(we(o), we(a)) || W(se(o), se(a)) || W(F(o.description), F(a.description)) || W((o.keywords || []).map(String).sort(W).join("\0"), (a.keywords || []).map(String).sort(W).join("\0")) || Oe(a.total_downloads) - Oe(o.total_downloads) || W(F(o.type), F(a.type)) || W(F(o.latest_version), F(a.latest_version)) || W(F(o.id), F(a.id));
  });
  for (const o of s) {
    if (!lt(o) || Dt(o)) continue;
    const a = de(o), r = a[0];
    !r || a.some((l) => n.has(l)) || t.has(r) || t.set(r, o);
  }
  return Array.from(t.values());
}
function et(e, n, t = 5) {
  if (!Array.isArray(e)) return [];
  const s = /* @__PURE__ */ new Map();
  for (const r of n) {
    const l = String(r || "").trim();
    l && !s.has(l.toLowerCase()) && s.set(l.toLowerCase(), l);
  }
  const o = [], a = /* @__PURE__ */ new Set();
  for (const r of e) {
    if (typeof r != "string") continue;
    const l = r.trim().toLowerCase(), i = s.get(l);
    if (!(!i || a.has(l)) && (a.add(l), o.push(i), o.length >= t))
      break;
  }
  return o;
}
function tt(e, n) {
  const t = ft(e);
  return n.some((s) => t.keywords.has(s) || t.component.includes(s) || t.title.includes(s));
}
function $n(e, n, t = 3) {
  const s = [], o = /* @__PURE__ */ new Set(), r = e.flatMap((l) => l.modules).some((l) => tt(l, n));
  for (const l of e)
    for (const i of l.modules) {
      if (r && !tt(i, n)) continue;
      const d = ee(i).trim(), u = d.toLowerCase();
      if (!(!d || o.has(u)) && (o.add(u), s.push(d), s.length >= t))
        return s;
    }
  return s;
}
function Fe(e, n) {
  return e.map((t) => ({ module: t, score: yn(t, n) })).filter((t) => n.length === 0 || t.score > 0).sort((t, s) => s.score - t.score || Oe(s.module.total_downloads) - Oe(t.module.total_downloads) || W(se(t.module), se(s.module)) || W(ee(t.module), ee(s.module))).map((t) => t.module);
}
function Oe(e) {
  const n = Number(e);
  return Number.isFinite(n) ? n : 0;
}
function De(e, n, t) {
  const s = e.filter((d) => !pe(d)), o = Fe(
    s.filter((d) => we(d).toLowerCase() === Ke),
    n
  ), a = [];
  o.length && a.push({ id: "official", title: "Recommended by KickSide", modules: o, private: !1 });
  const r = /* @__PURE__ */ new Map(), l = t.slice().sort((d, u) => W(F(d.name), F(u.name)) || W(F(d.display_name), F(u.display_name)));
  for (const d of l) {
    const u = F(d.name).toLowerCase();
    u && !r.has(u) && r.set(u, d);
  }
  for (const [d, u] of Array.from(r.entries()).sort(([g], [b]) => W(g, b))) {
    const g = Fe(
      e.filter((b) => pe(b) && we(b).toLowerCase() === d),
      n
    );
    g.length && a.push({
      id: `private:${d}`,
      title: `Private modules from ${F(u.display_name) || F(u.name)}`,
      modules: g,
      private: !0
    });
  }
  const i = Fe(
    s.filter((d) => we(d).toLowerCase() !== Ke),
    n
  );
  return i.length && a.push({ id: "community", title: "Other available modules", modules: i, private: !1 }), a;
}
const pt = "kickside.hub:onboarding_profile", Sn = /^[a-z0-9][a-z0-9._-]*\/[a-z0-9][a-z0-9._-]*$/i, mt = /^[a-z0-9][a-z0-9._-]*$/i, An = /* @__PURE__ */ new Set(["offer", "included", "connection", "administrator"]);
function me(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function G(e, n) {
  return typeof e == "string" ? e.trim().slice(0, n) : "";
}
function fe(e, n) {
  const t = e.trim().toLowerCase(), s = n.trim().toLowerCase();
  return t < s ? -1 : t > s ? 1 : 0;
}
function Ln(e) {
  const n = me(e);
  return { ...me(n.data), ...n };
}
function xn(e) {
  if (typeof e == "boolean") return e;
  if (typeof e == "number") return Number.isFinite(e) ? e : null;
  if (Array.isArray(e)) return e;
  if (e && typeof e == "object") return me(e);
  const n = G(e, 500);
  return n || null;
}
function Mn(e) {
  if (!Array.isArray(e)) return [];
  const n = [], t = /* @__PURE__ */ new Set();
  for (const s of e) {
    const o = me(s), a = G(o.name, 200), r = xn(o.value);
    !a || r === null || t.has(a) || (t.add(a), n.push({ name: a, value: r }));
  }
  return n;
}
function In(e) {
  const n = typeof e == "string" ? { component: e } : me(e), t = G(n.component, 200);
  if (!Sn.test(t)) return null;
  const s = G(n.title, 100), o = G(n.description, 200), a = G(n.needs_model, 40), r = Mn(n.parameters);
  return {
    component: t,
    ...s ? { title: s } : {},
    ...o ? { description: o } : {},
    ...r.length ? { parameters: r } : {},
    ...mt.test(a) ? { needsModel: a } : {}
  };
}
function Ge(e, n) {
  if (!Array.isArray(e)) return [];
  const t = [];
  for (const s of e) {
    const o = In(s), a = o?.component.toLowerCase();
    !o || !a || n.has(a) || (n.add(a), t.push(o));
  }
  return t;
}
function ht(e) {
  return e.map(({ needsModel: n, ...t }) => t);
}
function On(e, n) {
  if (!Array.isArray(e)) return [];
  const t = [], s = /* @__PURE__ */ new Set();
  for (const o of e) {
    const a = me(o), r = G(a.id, 80), l = G(a.title, 100);
    if (!mt.test(r) || !l || s.has(r)) continue;
    const i = ht(Ge(a.options, n));
    i.length < 2 || (s.add(r), t.push({ id: r, title: l, description: G(a.description, 200), options: i }));
  }
  return t;
}
function En(e) {
  if (G(e.within, 80)) return "within";
  const n = G(e.placement, 40);
  return An.has(n) ? n : "offer";
}
function nt(e) {
  return [...e.packages, ...e.addons, ...e.chooseOne.flatMap((t) => t.options)].map((t) => `${t.component}\0${t.title || ""}\0${JSON.stringify(t.parameters || [])}`).join("");
}
function _n(e) {
  if (!Array.isArray(e)) return [];
  const n = [];
  for (const s of e) {
    const o = Ln(s), a = me(o.meta);
    if (a.type !== pt || a.private === !0 || o.enabled === !1) continue;
    const r = G(o.profile, 80) || G(o.key, 80) || G(o.id, 160), l = G(o.title, 100);
    if (!r || !l) continue;
    const i = En(o), d = /* @__PURE__ */ new Set(), u = ht(Ge(o.packages, d)), g = i === "offer", b = G(o.within, 80);
    n.push({
      id: r,
      title: l,
      description: G(o.description, 280),
      icon: G(o.icon, 100) || "tabler:packages",
      order: Number.isFinite(Number(o.order)) ? Number(o.order) : 500,
      placement: i,
      ...b ? { within: b } : {},
      group: G(o.group, 80) || l,
      needsAccount: o.needs_account === !0,
      selected: g && o.selected === !0,
      publicOnly: o.public_only === !0,
      packages: u,
      addons: g ? Ge(o.addons, d) : [],
      chooseOne: g ? On(o.choose_one, d) : []
    });
  }
  n.sort((s, o) => fe(s.id, o.id) || s.order - o.order || fe(s.title, o.title) || fe(s.description, o.description) || fe(s.placement, o.placement) || Number(o.selected) - Number(s.selected) || fe(nt(s), nt(o)));
  const t = /* @__PURE__ */ new Map();
  for (const s of n) {
    const o = s.id.toLowerCase();
    t.has(o) || t.set(o, s);
  }
  return Array.from(t.values()).sort((s, o) => s.order - o.order || fe(s.title, o.title) || fe(s.id, o.id));
}
function ot(e) {
  return [...e.packages, ...e.addons, ...e.chooseOne.flatMap((n) => n.options)];
}
const st = 100;
function Tn({ hub: e, prompt: n, browseQuery: t }) {
  const s = O(!0), o = O(""), a = O(""), r = O(!1), l = O(""), i = O(!1), d = O([]), u = O([]), g = O(/* @__PURE__ */ new Set()), b = O([]), h = O([]), w = O([]), M = O(0);
  let X = Promise.resolve();
  const oe = $(() => Ze(n.value, /* @__PURE__ */ new Set())), ie = $(() => Ze(t.value, /* @__PURE__ */ new Set())), le = $(() => rn(d.value)), T = $(() => {
    const v = /* @__PURE__ */ new Map();
    for (const k of d.value)
      if (k.placement !== "administrator")
        for (const S of ot(k)) {
          const L = S.component.toLowerCase();
          v.set(L, v.get(L) || !1 || k.publicOnly);
        }
    return v;
  }), B = $(() => Cn(u.value, g.value).filter((v) => wn(v) && !le.value.has(U(v)))), D = $(() => new Set(B.value.map(U))), j = $(() => new Set(u.value.filter((v) => v.visibility === "public" && !pe(v) && lt(v) && (!v.status || v.status === "published") && !!v.latest_version).map(U))), A = $(() => u.value.filter((v) => {
    const k = U(v);
    return le.value.has(k) ? !1 : T.value.has(k) ? !T.value.get(k) || j.value.has(k) : D.value.has(k);
  })), I = $(() => new Set(A.value.map(U))), R = $(() => De(B.value, [], w.value)), z = $(() => De(B.value, oe.value, w.value)), _ = $(() => De(B.value, ie.value, w.value)), V = $(() => _.value.reduce((v, k) => v + k.modules.length, 0)), H = $(() => vn(
    b.value,
    h.value,
    u.value
  )), he = $(() => ({ known: i.value, keys: g.value }));
  function re(v, k) {
    const S = v?.response?.data;
    return typeof S?.error == "string" && S.error ? S.error : v instanceof Error && v.message ? v.message : k;
  }
  function U(v) {
    return ee(v).toLowerCase();
  }
  function ae(v) {
    const k = v.toLowerCase();
    return A.value.find((S) => U(S) === k) || null;
  }
  function ce(v) {
    const k = v.toLowerCase();
    for (const S of d.value) {
      const L = ot(S).find((K) => K.component.toLowerCase() === k);
      if (L?.title) return L.title;
    }
    return "";
  }
  function ue(v) {
    const k = ce(v);
    if (k) return k;
    const S = ae(v);
    return S ? se(S) : v.split("/").pop() || v;
  }
  function ye(v) {
    const k = v.toLowerCase();
    return i.value && g.value.has(k) ? "available" : r.value ? I.value.has(k) ? "available" : "unavailable" : "checking";
  }
  function ge(v) {
    const k = new Map(u.value.map((S) => [U(S), S]));
    for (const S of v) {
      const L = U(S);
      L && !k.has(L) && k.set(L, S);
    }
    u.value = Array.from(k.values());
  }
  async function be() {
    const v = await e.listDependencies({ includeEntries: !1, includeMigrations: !1 });
    b.value = v.dependencies || [], h.value = v.modules || [], g.value = kn(
      v.dependencies || [],
      v.modules || []
    ), i.value = !0;
  }
  async function ke() {
    const v = [];
    for (let k = 0; ; k += st) {
      const { data: S } = await je.get("/api/v1/keeper/registry/entries", {
        params: { kind: "registry.entry", "meta.type": pt, limit: st, offset: k }
      });
      for (const L of Array.isArray(S?.entries) ? S.entries : []) {
        const K = L && typeof L == "object" ? L.id : void 0;
        typeof K == "string" && K && v.push(K);
      }
      if (S?.has_more !== !0) return v;
    }
  }
  async function _e() {
    try {
      const v = await ke(), k = [], S = await Promise.all(v.map(async (L) => {
        try {
          const { data: K } = await je.get("/api/v1/keeper/registry/entry", { params: { id: L } });
          if (K?.entry) return K.entry;
        } catch {
        }
        return k.push(L), null;
      }));
      d.value = _n(S.filter(Boolean)), k.length ? o.value = `Some setup offers could not be read: ${k.sort().join(", ")}.` : o.value = d.value.length ? "" : "No setup offers are declared. You can still browse the catalog.";
    } catch (v) {
      d.value = [], o.value = re(v, "Setup offers could not be loaded. You can still browse the catalog.");
    }
  }
  async function Te(v) {
    w.value = v.authenticated && v.expired !== !0 ? v.orgs || [] : [];
    const k = await Promise.all(w.value.map((S) => String(S.name || "").trim()).filter(Boolean).map((S) => e.fetchAllByKeyword(S).catch(() => [])));
    for (const S of k) ge(S);
  }
  async function Ce() {
    const v = new Set(u.value.map(U)), k = [];
    for (const [L, K] of T.value)
      (K ? !j.value.has(L) : !v.has(L)) && k.push([L, K]);
    const S = await Promise.all(k.map(([L, K]) => {
      const Ne = L.split("/").pop() || L;
      return e.browseModules({ query: Ne, pageSize: 100, ...K ? { visibility: "public" } : {} }).then((Re) => (Re.items || []).filter((Be) => U(Be) === L)).catch(() => []);
    }));
    for (const L of S) ge(L);
  }
  async function te(v, k) {
    ge(await v), await Te(await k), await Ce();
  }
  async function Pe() {
    s.value = !0, r.value = !1, l.value = "", u.value = [];
    const v = e.fetchAllByKeyword(["kickside", "kickside-plugin"]), k = e.authStatus().catch(() => ({ success: !0, authenticated: !1 })), S = be().catch((K) => {
      l.value = re(K, "Installed modules could not be read.");
    }), L = _e().finally(() => {
      s.value = !1;
    });
    X = Promise.all([L, S]).then(() => te(v, k)).catch((K) => {
      l.value = re(K, "The Hub catalog could not be read.");
    }).finally(() => {
      r.value = !0;
    }), await L;
  }
  function Le() {
    return X;
  }
  return {
    profilesLoading: s,
    profileError: o,
    error: a,
    catalogReady: r,
    catalogError: l,
    installedKnown: i,
    profiles: d,
    candidates: u,
    installed: g,
    installedState: he,
    installedDependencies: b,
    installedModules: h,
    organizations: w,
    installedCount: M,
    tokens: oe,
    browseTokens: ie,
    available: B,
    selectableCandidates: A,
    catalogGroups: R,
    matchingGroups: z,
    browseGroups: _,
    browseResultCount: V,
    workspaceComponents: H,
    apiMessage: re,
    candidateKey: U,
    candidateById: ae,
    queuedLabel: ue,
    availability: ye,
    mergeCandidates: ge,
    loadInstalled: be,
    load: Pe,
    whenCatalogReady: Le
  };
}
function Pn({ hub: e, emit: n, prompt: t, tokens: s, catalogGroups: o, matchingGroups: a, workspaceComponents: r, mergeCandidates: l, addQueued: i, apiMessage: d, error: u }) {
  const g = O(!1), b = O(null);
  let h = null;
  async function w() {
    if (g.value) return;
    const T = s.value.slice(0, 6);
    if (T.length) {
      g.value = !0, u.value = "";
      try {
        const B = await Promise.all(T.map((A) => e.browseModules({ query: A, pageSize: 100 }).then((I) => I.items || []).catch(() => [])));
        for (const A of B) l(A);
        const D = o.value.flatMap((A) => A.modules), j = await oe(D);
        if (j.status !== "success") {
          b.value = {
            tone: "warning",
            message: j.message || "AI recommendations are unavailable. You can match the live catalog or browse packages."
          };
          return;
        }
        if (!j.ids.length) {
          b.value = { tone: "info", message: "AI did not find a suitable package in the live catalog." };
          return;
        }
        i(j.ids), b.value = {
          tone: "success",
          message: `${j.ids.length} package${j.ids.length === 1 ? "" : "s"} added to your selection. Review the list, then install when ready.`
        };
      } catch (B) {
        b.value = { tone: "warning", message: d(B, "AI recommendations are unavailable.") };
      } finally {
        g.value = !1;
      }
    }
  }
  function M() {
    return t.value.trim();
  }
  function X(T, B) {
    if (Array.isArray(T)) return { status: "success", ids: et(T, B) };
    if (!T || typeof T != "object") return { status: "error", ids: [], message: "The recommendation service returned an invalid response." };
    const D = T;
    if (D.success === !0) return { status: "success", ids: et(D.component_ids, B) };
    const j = typeof D.error == "string" && D.error.trim() ? D.error.trim() : "AI recommendations are unavailable.";
    return { status: D.code === "MODEL_UNAVAILABLE" ? "unavailable" : "error", ids: [], message: j };
  }
  async function oe(T) {
    const B = bn(T), D = B.map((A) => A.component);
    if (!D.length) return { status: "error", ids: [], message: "No installable catalog packages are available." };
    h && h.abort();
    const j = new AbortController();
    return h = j, new Promise((A) => {
      let I = !1, R = !1;
      const z = (V) => {
        I || (I = !0, clearTimeout(_), h === j && (h = null), A(X(V, D)));
      }, _ = setTimeout(() => {
        j.abort(), z({ success: !1, code: "TIMEOUT", error: "AI recommendations timed out." });
      }, 8e3);
      n("instrumentRecommendations", {
        need: M(),
        candidate_ids: [...D],
        candidates: B,
        workspace_context: { configured_components: r.value },
        signal: j.signal,
        accept: () => {
          I || (R = !0);
        },
        respond: z
      }), R || z({ success: !1, code: "MODEL_UNAVAILABLE", error: "No configured AI model is available for this onboarding session." });
    });
  }
  function ie() {
    const T = $n(a.value, s.value);
    if (!T.length) {
      b.value = { tone: "info", message: "No catalog packages matched. Try another description or browse packages." };
      return;
    }
    i(T), b.value = {
      tone: "info",
      message: `${T.length} package${T.length === 1 ? "" : "s"} matched from catalog metadata and added to your selection.`
    };
  }
  function le() {
    h?.abort(), h = null;
  }
  return { searching: g, recommendationNotice: b, recommend: w, matchCatalog: ie, abort: le };
}
const Nn = 8e3;
function Rn(e) {
  const n = O({});
  let t = null;
  function s(r, l) {
    const i = l && typeof l == "object" && !Array.isArray(l) ? l : {};
    n.value = Object.fromEntries(r.map((d) => {
      const u = Object.hasOwn(i, d) ? i[d] : null;
      return [d, typeof u == "boolean" ? u : null];
    }));
  }
  function o(r) {
    const l = Array.from(new Set(r.filter(Boolean)));
    if (!l.length) return;
    t?.abort();
    const i = new AbortController();
    t = i;
    let d = !1, u = !1;
    const g = (h) => {
      d || i.signal.aborted || t !== i || (d = !0, clearTimeout(b), s(l, h));
    }, b = setTimeout(() => {
      g({}), i.abort();
    }, Nn);
    i.signal.addEventListener("abort", () => clearTimeout(b), { once: !0 }), e("instrumentModelCapabilities", {
      capabilities: [...l],
      signal: i.signal,
      accept: () => {
        d || (u = !0);
      },
      respond: g
    }), u || g({});
  }
  function a() {
    t?.abort(), t = null;
  }
  return { capabilities: n, request: o, abort: a };
}
function Bn(e, n) {
  const t = O([]), s = O(!1), o = O(""), a = $(() => t.value.flatMap((i) => i.descriptor ? [i.descriptor] : []));
  async function r() {
    try {
      t.value = (await e.installedRequiredSetups()).filter((i) => !i.ready);
    } catch (i) {
      o.value = n(i, "The required setup status could not be read. Try again.");
    }
  }
  async function l() {
    if (!(s.value || !a.value.length)) {
      s.value = !0, o.value = "";
      try {
        await it(e, a.value);
      } catch (i) {
        o.value = `${n(i, "Required setup did not finish.")} Run the setup again, or continue and finish it later in Settings, Modules.`;
      }
      await r(), s.value = !1;
    }
  }
  return { pending: t, finishing: s, setupError: o, runnable: a, refreshSetups: r, finishSetups: l };
}
var qn = `
    .p-toggleswitch {
        display: inline-block;
        width: dt('toggleswitch.width');
        height: dt('toggleswitch.height');
    }

    .p-toggleswitch-input {
        cursor: pointer;
        appearance: none;
        position: absolute;
        top: 0;
        inset-inline-start: 0;
        width: 100%;
        height: 100%;
        padding: 0;
        margin: 0;
        opacity: 0;
        z-index: 1;
        outline: 0 none;
        border-radius: dt('toggleswitch.border.radius');
    }

    .p-toggleswitch-slider {
        cursor: pointer;
        width: 100%;
        height: 100%;
        border-width: dt('toggleswitch.border.width');
        border-style: solid;
        border-color: dt('toggleswitch.border.color');
        background: dt('toggleswitch.background');
        transition:
            background dt('toggleswitch.transition.duration'),
            color dt('toggleswitch.transition.duration'),
            border-color dt('toggleswitch.transition.duration'),
            outline-color dt('toggleswitch.transition.duration'),
            box-shadow dt('toggleswitch.transition.duration');
        border-radius: dt('toggleswitch.border.radius');
        outline-color: transparent;
        box-shadow: dt('toggleswitch.shadow');
    }

    .p-toggleswitch-handle {
        position: absolute;
        top: 50%;
        display: flex;
        justify-content: center;
        align-items: center;
        background: dt('toggleswitch.handle.background');
        color: dt('toggleswitch.handle.color');
        width: dt('toggleswitch.handle.size');
        height: dt('toggleswitch.handle.size');
        inset-inline-start: dt('toggleswitch.gap');
        margin-block-start: calc(-1 * calc(dt('toggleswitch.handle.size') / 2));
        border-radius: dt('toggleswitch.handle.border.radius');
        transition:
            background dt('toggleswitch.transition.duration'),
            color dt('toggleswitch.transition.duration'),
            inset-inline-start dt('toggleswitch.slide.duration'),
            box-shadow dt('toggleswitch.slide.duration');
    }

    .p-toggleswitch.p-toggleswitch-checked .p-toggleswitch-slider {
        background: dt('toggleswitch.checked.background');
        border-color: dt('toggleswitch.checked.border.color');
    }

    .p-toggleswitch.p-toggleswitch-checked .p-toggleswitch-handle {
        background: dt('toggleswitch.handle.checked.background');
        color: dt('toggleswitch.handle.checked.color');
        inset-inline-start: calc(dt('toggleswitch.width') - calc(dt('toggleswitch.handle.size') + dt('toggleswitch.gap')));
    }

    .p-toggleswitch:not(.p-disabled):has(.p-toggleswitch-input:hover) .p-toggleswitch-slider {
        background: dt('toggleswitch.hover.background');
        border-color: dt('toggleswitch.hover.border.color');
    }

    .p-toggleswitch:not(.p-disabled):has(.p-toggleswitch-input:hover) .p-toggleswitch-handle {
        background: dt('toggleswitch.handle.hover.background');
        color: dt('toggleswitch.handle.hover.color');
    }

    .p-toggleswitch:not(.p-disabled):has(.p-toggleswitch-input:hover).p-toggleswitch-checked .p-toggleswitch-slider {
        background: dt('toggleswitch.checked.hover.background');
        border-color: dt('toggleswitch.checked.hover.border.color');
    }

    .p-toggleswitch:not(.p-disabled):has(.p-toggleswitch-input:hover).p-toggleswitch-checked .p-toggleswitch-handle {
        background: dt('toggleswitch.handle.checked.hover.background');
        color: dt('toggleswitch.handle.checked.hover.color');
    }

    .p-toggleswitch:not(.p-disabled):has(.p-toggleswitch-input:focus-visible) .p-toggleswitch-slider {
        box-shadow: dt('toggleswitch.focus.ring.shadow');
        outline: dt('toggleswitch.focus.ring.width') dt('toggleswitch.focus.ring.style') dt('toggleswitch.focus.ring.color');
        outline-offset: dt('toggleswitch.focus.ring.offset');
    }

    .p-toggleswitch.p-invalid > .p-toggleswitch-slider {
        border-color: dt('toggleswitch.invalid.border.color');
    }

    .p-toggleswitch.p-disabled {
        opacity: 1;
    }

    .p-toggleswitch.p-disabled .p-toggleswitch-slider {
        background: dt('toggleswitch.disabled.background');
    }

    .p-toggleswitch.p-disabled .p-toggleswitch-handle {
        background: dt('toggleswitch.handle.disabled.background');
    }
`, zn = {
  root: {
    position: "relative"
  }
}, Fn = {
  root: function(n) {
    var t = n.instance, s = n.props;
    return ["p-toggleswitch p-component", {
      "p-toggleswitch-checked": t.checked,
      "p-disabled": s.disabled,
      "p-invalid": t.$invalid
    }];
  },
  input: "p-toggleswitch-input",
  slider: "p-toggleswitch-slider",
  handle: "p-toggleswitch-handle"
}, Dn = Ht.extend({
  name: "toggleswitch",
  style: qn,
  classes: Fn,
  inlineStyles: zn
}), jn = {
  name: "BaseToggleSwitch",
  extends: jt,
  props: {
    trueValue: {
      type: null,
      default: !0
    },
    falseValue: {
      type: null,
      default: !1
    },
    readonly: {
      type: Boolean,
      default: !1
    },
    tabindex: {
      type: Number,
      default: null
    },
    inputId: {
      type: String,
      default: null
    },
    inputClass: {
      type: [String, Object],
      default: null
    },
    inputStyle: {
      type: Object,
      default: null
    },
    ariaLabelledby: {
      type: String,
      default: null
    },
    ariaLabel: {
      type: String,
      default: null
    }
  },
  style: Dn,
  provide: function() {
    return {
      $pcToggleSwitch: this,
      $parentInstance: this
    };
  }
}, gt = {
  name: "ToggleSwitch",
  extends: jn,
  inheritAttrs: !1,
  emits: ["change", "focus", "blur"],
  methods: {
    getPTOptions: function(n) {
      var t = n === "root" ? this.ptmi : this.ptm;
      return t(n, {
        context: {
          checked: this.checked,
          disabled: this.disabled
        }
      });
    },
    onChange: function(n) {
      if (!this.disabled && !this.readonly) {
        var t = this.checked ? this.falseValue : this.trueValue;
        this.writeValue(t, n), this.$emit("change", n);
      }
    },
    onFocus: function(n) {
      this.$emit("focus", n);
    },
    onBlur: function(n) {
      var t, s;
      this.$emit("blur", n), (t = (s = this.formField).onBlur) === null || t === void 0 || t.call(s, n);
    }
  },
  computed: {
    checked: function() {
      return this.d_value === this.trueValue;
    },
    dataP: function() {
      return Wt({
        checked: this.checked,
        disabled: this.disabled,
        invalid: this.$invalid
      });
    }
  }
}, Vn = ["data-p-checked", "data-p-disabled", "data-p"], Kn = ["id", "checked", "tabindex", "disabled", "readonly", "aria-checked", "aria-labelledby", "aria-label", "aria-invalid"], Gn = ["data-p"], Un = ["data-p"];
function Qn(e, n, t, s, o, a) {
  return p(), m("div", Ie({
    class: e.cx("root"),
    style: e.sx("root")
  }, a.getPTOptions("root"), {
    "data-p-checked": a.checked,
    "data-p-disabled": e.disabled,
    "data-p": a.dataP
  }), [c("input", Ie({
    id: e.inputId,
    type: "checkbox",
    role: "switch",
    class: [e.cx("input"), e.inputClass],
    style: e.inputStyle,
    checked: a.checked,
    tabindex: e.tabindex,
    disabled: e.disabled,
    readonly: e.readonly,
    "aria-checked": a.checked,
    "aria-labelledby": e.ariaLabelledby,
    "aria-label": e.ariaLabel,
    "aria-invalid": e.invalid || void 0,
    onFocus: n[0] || (n[0] = function() {
      return a.onFocus && a.onFocus.apply(a, arguments);
    }),
    onBlur: n[1] || (n[1] = function() {
      return a.onBlur && a.onBlur.apply(a, arguments);
    }),
    onChange: n[2] || (n[2] = function() {
      return a.onChange && a.onChange.apply(a, arguments);
    })
  }, a.getPTOptions("input")), null, 16, Kn), c("div", Ie({
    class: e.cx("slider")
  }, a.getPTOptions("slider"), {
    "data-p": a.dataP
  }), [c("div", Ie({
    class: e.cx("handle")
  }, a.getPTOptions("handle"), {
    "data-p": a.dataP
  }), [Et(e.$slots, "handle", {
    checked: a.checked
  })], 16, Un)], 16, Gn)], 16, Vn);
}
gt.render = Qn;
const Hn = ["aria-pressed", "aria-controls", "disabled"], Wn = { class: "obm-offer-icon" }, Yn = { class: "obm-offer-copy" }, Xn = { class: "obm-offer-title" }, Jn = { class: "obm-offer-promise" }, Zn = {
  key: 0,
  class: "obm-offer-hint"
}, eo = { class: "obm-offer-state" }, to = ["id"], no = ["aria-label"], oo = { class: "obm-addon-copy" }, so = { class: "obm-addon-title" }, ao = {
  key: 0,
  class: "obm-addon-desc"
}, io = ["for"], lo = { class: "obm-addon-title" }, ro = {
  key: 0,
  class: "obm-addon-desc"
}, co = ["id"], uo = { class: "obm-choice-title" }, fo = {
  key: 0,
  class: "obm-choice-desc"
}, po = { class: "obm-choice-options" }, mo = ["name", "value", "checked", "disabled", "onChange"], ho = { key: 0 }, go = { class: "obm-choice-option is-later" }, bo = ["name", "checked", "disabled", "onChange"], vo = /* @__PURE__ */ Ae({
  __name: "OnboardOffer",
  props: {
    profile: {},
    selection: {},
    installed: {},
    capabilities: {},
    disabled: { type: Boolean }
  },
  emits: ["toggle", "addon", "choose"],
  setup(e, { emit: n }) {
    const t = e, s = n, o = $(() => sn(t.profile, t.selection, t.installed)), a = $(() => t.selection.offers.includes(t.profile.id)), r = $(() => t.profile.addons.length > 0 || t.profile.chooseOne.length > 0), l = $(() => ({ selected: "Selected", installed: "Installed", add: "Add" })[o.value]), i = $(() => ({
      selected: "tabler:circle-check-filled",
      installed: "tabler:circle-check",
      add: "tabler:circle-plus"
    })[o.value]), d = $(() => [
      ...t.profile.addons.map((b) => b.title || b.component),
      ...t.profile.chooseOne.map((b) => b.title)
    ].join(" · ")), u = $(() => `obm-offer-${t.profile.id}`);
    function g(b) {
      const h = ct(b, t.capabilities);
      return h.available ? "" : h.reason === "checking" ? `Checking for a ${h.capability} model` : h.reason === "unchecked" ? `Could not check for a ${h.capability} model` : `Needs a ${h.capability} model`;
    }
    return (b, h) => (p(), m("li", {
      class: ne(["obm-offer", [`is-${o.value}`, { "is-open": a.value }]])
    }, [
      c("button", {
        type: "button",
        class: "obm-offer-head",
        "aria-pressed": a.value,
        "aria-controls": r.value && a.value ? u.value : void 0,
        disabled: e.disabled,
        onClick: h[0] || (h[0] = (w) => s("toggle"))
      }, [
        c("span", Wn, [
          x(f(N), {
            icon: e.profile.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ]),
        c("span", Yn, [
          c("span", Xn, C(e.profile.title), 1),
          c("span", Jn, C(e.profile.description), 1),
          r.value && !a.value ? (p(), m("span", Zn, "Optional: " + C(d.value), 1)) : E("", !0)
        ]),
        c("span", eo, [
          x(f(N), {
            icon: i.value,
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          J(" " + C(l.value), 1)
        ])
      ], 8, Hn),
      r.value && a.value ? (p(), m("div", {
        key: 0,
        id: u.value,
        class: "obm-offer-body"
      }, [
        e.profile.addons.length ? (p(), m("ul", {
          key: 0,
          class: "obm-addons",
          "aria-label": `${e.profile.title} add-ons`
        }, [
          (p(!0), m(Y, null, Z(e.profile.addons, (w) => (p(), m("li", {
            key: w.component,
            class: "obm-addon"
          }, [
            f(Ee)(e.installed, w.component) ? (p(), m(Y, { key: 0 }, [
              c("span", oo, [
                c("span", so, C(w.title || w.component), 1),
                w.description ? (p(), m("span", ao, C(w.description), 1)) : E("", !0)
              ]),
              h[1] || (h[1] = c("span", { class: "obm-tag is-installed kx-tag-sm" }, "Installed", -1))
            ], 64)) : (p(), m(Y, { key: 1 }, [
              c("label", {
                class: "obm-addon-copy",
                for: `${u.value}-${w.component}`
              }, [
                c("span", lo, C(w.title || w.component), 1),
                w.description ? (p(), m("span", ro, C(w.description), 1)) : E("", !0),
                g(w) ? (p(), m("span", {
                  key: 1,
                  id: `${u.value}-${w.component}-gate`,
                  class: "obm-tag is-gated kx-tag-sm"
                }, [
                  x(f(N), {
                    icon: "tabler:eye-off",
                    "aria-hidden": "true"
                  }),
                  J(" " + C(g(w)), 1)
                ], 8, co)) : E("", !0)
              ], 8, io),
              x(f(gt), {
                "input-id": `${u.value}-${w.component}`,
                "model-value": f(dt)(e.selection, e.profile.id, w.component) && !g(w),
                disabled: e.disabled || !!g(w),
                "aria-describedby": g(w) ? `${u.value}-${w.component}-gate` : void 0,
                "onUpdate:modelValue": (M) => s("addon", w.component)
              }, null, 8, ["input-id", "model-value", "disabled", "aria-describedby", "onUpdate:modelValue"])
            ], 64))
          ]))), 128))
        ], 8, no)) : E("", !0),
        (p(!0), m(Y, null, Z(e.profile.chooseOne, (w) => (p(), m("fieldset", {
          key: w.id,
          class: "obm-choice"
        }, [
          c("legend", null, [
            c("span", uo, C(w.title), 1),
            w.description ? (p(), m("span", fo, C(w.description), 1)) : E("", !0)
          ]),
          c("div", po, [
            (p(!0), m(Y, null, Z(w.options, (M) => (p(), m("label", {
              key: M.component,
              class: "obm-choice-option"
            }, [
              c("input", {
                type: "radio",
                name: `${u.value}-${w.id}`,
                value: M.component.toLowerCase(),
                checked: f(Ve)(e.selection, e.profile.id, w.id) === M.component.toLowerCase(),
                disabled: e.disabled,
                onChange: (X) => s("choose", w.id, M.component)
              }, null, 40, mo),
              c("span", null, [
                J(C(M.title || M.component) + " ", 1),
                M.description ? (p(), m("small", ho, C(M.description), 1)) : E("", !0)
              ])
            ]))), 128)),
            c("label", go, [
              c("input", {
                type: "radio",
                name: `${u.value}-${w.id}`,
                value: "",
                checked: !f(Ve)(e.selection, e.profile.id, w.id),
                disabled: e.disabled,
                onChange: (M) => s("choose", w.id, null)
              }, null, 40, bo),
              h[2] || (h[2] = c("span", null, "Choose later", -1))
            ])
          ])
        ]))), 128))
      ], 8, to)) : E("", !0)
    ], 2));
  }
}), wo = { class: "obm-connections" }, yo = { class: "obm-panel-intro" }, ko = ["aria-labelledby"], Co = ["id"], $o = { class: "obm-apps" }, So = { class: "obm-app-copy" }, Ao = { class: "obm-app-title" }, Lo = {
  key: 0,
  class: "obm-app-desc"
}, xo = {
  key: 0,
  class: "obm-tag is-installed kx-tag-sm"
}, Mo = {
  key: 0,
  class: "obm-tag is-account kx-tag-sm"
}, Io = ["aria-pressed", "aria-label", "disabled", "onClick"], Oo = /* @__PURE__ */ Ae({
  __name: "OnboardConnections",
  props: {
    profiles: {},
    selection: {},
    installed: {},
    disabled: { type: Boolean }
  },
  emits: ["toggle"],
  setup(e, { emit: n }) {
    const t = e, s = n, o = $(() => {
      const r = [];
      for (const l of t.profiles) {
        const i = r.find((d) => d.title === l.group);
        i ? (i.apps.push(...l.packages), i.needsAccount ||= l.needsAccount) : r.push({ title: l.group, icon: l.icon, needsAccount: l.needsAccount, apps: [...l.packages] });
      }
      return r;
    });
    function a(r) {
      return t.selection.connections.includes(r.toLowerCase());
    }
    return (r, l) => (p(), m("div", wo, [
      c("p", yo, [
        x(f(N), {
          icon: "tabler:plug",
          "aria-hidden": "true"
        }),
        l[0] || (l[0] = c("span", null, "Each app needs its own account. You connect it after you are in, from System → Modules. Pick any you want installed now.", -1))
      ]),
      (p(!0), m(Y, null, Z(o.value, (i, d) => (p(), m("section", {
        key: i.title,
        class: "obm-connection-group",
        "aria-labelledby": `obm-group-${d}`
      }, [
        c("h3", {
          id: `obm-group-${d}`
        }, [
          x(f(N), {
            icon: i.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          J(" " + C(i.title), 1)
        ], 8, Co),
        c("ul", $o, [
          (p(!0), m(Y, null, Z(i.apps, (u) => (p(), m("li", {
            key: u.component,
            class: "obm-app"
          }, [
            c("span", So, [
              c("span", Ao, C(u.title || u.component), 1),
              u.description ? (p(), m("span", Lo, C(u.description), 1)) : E("", !0)
            ]),
            f(Ee)(e.installed, u.component) ? (p(), m("span", xo, "Installed")) : (p(), m(Y, { key: 1 }, [
              i.needsAccount ? (p(), m("span", Mo, "Needs an account")) : E("", !0),
              c("button", {
                type: "button",
                class: ne(["obm-app-add kx-btn sm", a(u.component) ? "kx-btn-soft" : "kx-btn-ghost"]),
                "aria-pressed": a(u.component),
                "aria-label": `${a(u.component) ? "Remove" : "Add"} ${u.title || u.component}`,
                disabled: e.disabled,
                onClick: (g) => s("toggle", u.component)
              }, [
                x(f(N), {
                  icon: a(u.component) ? "tabler:check" : "tabler:plus",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                J(" " + C(a(u.component) ? "Added" : "Add"), 1)
              ], 10, Io)
            ], 64))
          ]))), 128))
        ])
      ], 8, ko))), 128))
    ]));
  }
}), Eo = { class: "obm-browse" }, _o = ["aria-busy"], To = { class: "obm-search" }, Po = ["disabled"], No = ["disabled"], Ro = { class: "obm-browse-search" }, Bo = { class: "obm-browse-count" }, qo = {
  key: 0,
  class: "kx-loading kx-loading-centered"
}, zo = { class: "kx-loading-inner" }, Fo = {
  key: 1,
  class: "obm-groups"
}, Do = { class: "obm-group-head" }, jo = { class: "obm-package-list" }, Vo = { class: "obm-package-icon" }, Ko = { class: "obm-package-body" }, Go = { class: "obm-package-title" }, Uo = {
  key: 0,
  class: "obm-private"
}, Qo = ["aria-pressed", "aria-label", "disabled", "title", "onClick"], Ho = {
  key: 2,
  class: "kx-empty"
}, Wo = { class: "kx-empty-ico" }, Yo = { class: "kx-empty-title" }, Xo = {
  key: 0,
  class: "kx-empty-sub"
}, Jo = /* @__PURE__ */ Ae({
  __name: "OnboardBrowse",
  props: /* @__PURE__ */ Je({
    groups: {},
    resultCount: {},
    ready: { type: Boolean },
    searching: { type: Boolean },
    canRecommend: { type: Boolean },
    notice: {},
    disabled: { type: Boolean },
    isPicked: { type: Function },
    pickedElsewhere: { type: Function }
  }, {
    prompt: { required: !0 },
    promptModifiers: {},
    query: { required: !0 },
    queryModifiers: {}
  }),
  emits: /* @__PURE__ */ Je(["recommend", "matchCatalog", "toggle"], ["update:prompt", "update:query"]),
  setup(e, { emit: n }) {
    const t = Ye(e, "prompt"), s = Ye(e, "query"), o = n;
    return (a, r) => (p(), m("div", Eo, [
      c("div", {
        class: "obm-prompt",
        "aria-busy": e.searching
      }, [
        r[6] || (r[6] = c("label", { for: "obm-need" }, "Recommend packages", -1)),
        c("div", To, [
          x(f(N), {
            icon: "tabler:sparkles",
            "aria-hidden": "true"
          }),
          $e(c("input", {
            id: "obm-need",
            "onUpdate:modelValue": r[0] || (r[0] = (l) => t.value = l),
            placeholder: "Describe what this workspace should do",
            onKeydown: r[1] || (r[1] = _t(Tt((l) => o("recommend"), ["prevent"]), ["enter"]))
          }, null, 544), [
            [Xe, t.value]
          ]),
          c("button", {
            type: "button",
            class: "kx-btn kx-btn-primary sm",
            disabled: e.searching || !e.canRecommend || e.disabled,
            onClick: r[2] || (r[2] = (l) => o("recommend"))
          }, [
            x(f(N), {
              icon: e.searching ? "tabler:loader-2" : "tabler:sparkles",
              class: ne({ spin: e.searching }),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"]),
            J(" " + C(e.searching ? "Finding packages…" : "Recommend"), 1)
          ], 8, Po)
        ]),
        r[7] || (r[7] = c("span", null, "AI picks only from installable packages and adds them to your setup.", -1)),
        e.notice ? (p(), m("div", {
          key: 0,
          class: ne(["obm-recommendation-result", `is-${e.notice.tone}`]),
          role: "status"
        }, [
          c("span", null, C(e.notice.message), 1),
          e.notice.tone === "warning" ? (p(), m("button", {
            key: 0,
            type: "button",
            disabled: e.disabled,
            onClick: r[3] || (r[3] = (l) => o("matchCatalog"))
          }, "Match catalog instead", 8, No)) : E("", !0)
        ], 2)) : E("", !0)
      ], 8, _o),
      c("div", Ro, [
        x(f(N), {
          icon: "tabler:search",
          "aria-hidden": "true"
        }),
        $e(c("input", {
          "onUpdate:modelValue": r[4] || (r[4] = (l) => s.value = l),
          type: "search",
          placeholder: "Search packages",
          "aria-label": "Search available packages"
        }, null, 512), [
          [Xe, s.value]
        ]),
        c("span", Bo, C(e.ready ? `${e.resultCount} available` : "Loading"), 1),
        s.value ? (p(), m("button", {
          key: 0,
          type: "button",
          "aria-label": "Clear package search",
          onClick: r[5] || (r[5] = (l) => s.value = "")
        }, [
          x(f(N), {
            icon: "tabler:x",
            "aria-hidden": "true"
          })
        ])) : E("", !0)
      ]),
      e.ready ? e.groups.length ? (p(), m("div", Fo, [
        (p(!0), m(Y, null, Z(e.groups, (l) => (p(), m("section", {
          key: l.id,
          class: "obm-group"
        }, [
          c("div", Do, [
            x(f(N), {
              icon: l.private ? "tabler:lock" : l.id === "official" ? "tabler:rosette-discount-check" : "tabler:packages",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            c("h3", null, C(l.title), 1),
            c("span", null, C(l.modules.length), 1)
          ]),
          c("ul", jo, [
            (p(!0), m(Y, null, Z(l.modules, (i) => (p(), m("li", {
              key: f(ee)(i),
              class: "obm-package-row",
              style: at({ "--module-accent": f(Vt)(i) })
            }, [
              c("div", Vo, [
                x(f(N), {
                  icon: f(Kt)(i),
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              c("div", Ko, [
                c("div", Go, [
                  c("strong", null, C(f(se)(i)), 1),
                  f(pe)(i) ? (p(), m("span", Uo, "private")) : E("", !0)
                ]),
                c("code", null, C(f(ee)(i)), 1),
                c("p", null, C(i.description || "No description provided."), 1)
              ]),
              c("button", {
                type: "button",
                class: ne(["kx-btn sm", e.isPicked(i) ? "kx-btn-soft" : "kx-btn-ghost"]),
                "aria-pressed": e.isPicked(i),
                "aria-label": `${e.isPicked(i) ? "Remove" : "Add"} ${f(se)(i)}`,
                disabled: e.disabled || e.pickedElsewhere(i),
                title: e.pickedElsewhere(i) ? "Chosen on another tab. Change it there." : void 0,
                onClick: (d) => o("toggle", i)
              }, [
                x(f(N), {
                  icon: e.isPicked(i) ? "tabler:check" : "tabler:plus",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                J(" " + C(e.pickedElsewhere(i) ? "Selected" : e.isPicked(i) ? "Added" : "Add"), 1)
              ], 10, Qo)
            ], 4))), 128))
          ])
        ]))), 128))
      ])) : (p(), m("div", Ho, [
        c("div", Wo, [
          x(f(N), {
            icon: "tabler:package-off",
            "aria-hidden": "true"
          })
        ]),
        c("div", Yo, C(s.value ? "No packages match this search" : "Everything available is already installed"), 1),
        s.value ? (p(), m("p", Xo, "Try another name or clear the search.")) : E("", !0)
      ])) : (p(), m("div", qo, [
        c("div", zo, [
          x(f(N), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          r[8] || (r[8] = c("span", null, "Loading the Hub catalog", -1))
        ])
      ]))
    ]));
  }
}), Zo = { class: "obm-review-head" }, es = {
  class: "obm-review-summary",
  "aria-live": "polite"
}, ts = ["aria-expanded", "aria-label"], ns = ["aria-valuenow"], os = {
  id: "obm-review-details",
  class: "obm-review-details"
}, ss = {
  key: 0,
  class: "obm-review-block",
  "aria-label": "Already included"
}, as = { class: "obm-review-included" }, is = {
  key: 1,
  class: "obm-review-block",
  "aria-label": "Install progress"
}, ls = { class: "obm-review-list" }, rs = { class: "obm-review-name" }, cs = {
  key: 0,
  class: "obm-review-error"
}, ds = {
  key: 2,
  class: "obm-review-block",
  "aria-label": "Packages that will install"
}, us = {
  key: 0,
  class: "obm-review-list"
}, fs = { class: "obm-review-name" }, ps = {
  key: 1,
  class: "obm-review-empty"
}, ms = {
  key: 3,
  class: "obm-review-block is-missing",
  "aria-label": "Not available"
}, hs = { class: "obm-review-list" }, gs = { class: "obm-review-name" }, bs = {
  key: 4,
  class: "obm-review-block",
  "aria-label": "Required setup"
}, vs = {
  key: 0,
  class: "obm-review-error",
  role: "alert"
}, ws = {
  key: 1,
  class: "obm-review-list"
}, ys = { class: "obm-review-name" }, ks = ["disabled"], Cs = {
  key: 5,
  class: "obm-review-note"
}, $s = {
  key: 6,
  class: "obm-review-note is-warn",
  role: "status"
}, Ss = ["disabled"], As = {
  key: 1,
  class: "obm-review-foot"
}, Ls = /* @__PURE__ */ Ae({
  __name: "OnboardReview",
  props: {
    included: {},
    rows: {},
    checking: { type: Boolean },
    notice: {},
    running: { type: Boolean },
    ledger: {},
    completed: {},
    total: {},
    action: {},
    setups: {},
    setupError: {},
    finishingSetups: { type: Boolean },
    canFinishSetups: { type: Boolean }
  },
  emits: ["action", "finishSetups"],
  setup(e, { emit: n }) {
    const t = e, s = n, o = O(!1), a = $(() => t.rows.filter((g) => g.availability !== "unavailable")), r = $(() => t.rows.filter((g) => g.availability === "unavailable")), l = $(() => t.total ? Math.round(t.completed / t.total * 100) : 0), i = $(() => t.running || t.total ? `${t.completed} of ${t.total} installed` : a.value.length ? `${a.value.length} package${a.value.length === 1 ? "" : "s"} will install` : "Nothing new to install"), d = {
      pending: "tabler:clock",
      installing: "tabler:loader-2",
      installed: "tabler:circle-check-filled",
      failed: "tabler:alert-circle"
    }, u = {
      pending: "Waiting",
      installing: "Installing",
      installed: "Installed",
      failed: "Failed"
    };
    return (g, b) => (p(), m("aside", {
      class: ne(["obm-review", { "is-expanded": o.value }]),
      "aria-labelledby": "obm-review-title"
    }, [
      c("div", Zo, [
        b[3] || (b[3] = c("h2", { id: "obm-review-title" }, "Your setup", -1)),
        c("span", es, C(i.value), 1),
        c("button", {
          type: "button",
          class: "obm-review-toggle kx-iconbtn sm",
          "aria-expanded": o.value,
          "aria-controls": "obm-review-details",
          "aria-label": o.value ? "Hide setup details" : "Show setup details",
          onClick: b[0] || (b[0] = (h) => o.value = !o.value)
        }, [
          x(f(N), {
            icon: o.value ? "tabler:chevron-down" : "tabler:chevron-up",
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ], 8, ts)
      ]),
      e.running || e.total ? (p(), m("div", {
        key: 0,
        class: "obm-review-progress",
        role: "progressbar",
        "aria-label": "Package installation progress",
        "aria-valuemin": "0",
        "aria-valuemax": "100",
        "aria-valuenow": l.value
      }, [
        c("span", {
          style: at({ width: `${l.value}%` })
        }, null, 4)
      ], 8, ns)) : E("", !0),
      c("div", os, [
        e.included.length ? (p(), m("section", ss, [
          b[4] || (b[4] = c("h3", null, "Already included", -1)),
          c("p", as, C(e.included.join(", ")), 1)
        ])) : E("", !0),
        e.ledger.length ? (p(), m("section", is, [
          c("h3", null, C(e.running ? "Installing" : "Install results"), 1),
          c("ul", ls, [
            (p(!0), m(Y, null, Z(e.ledger, (h) => (p(), m("li", {
              key: h.component,
              class: ne(`is-${h.status}`)
            }, [
              x(f(N), {
                icon: d[h.status],
                class: ne({ spin: h.status === "installing" }),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              c("span", rs, [
                J(C(h.label) + " ", 1),
                h.message ? (p(), m("small", cs, C(h.message), 1)) : E("", !0)
              ]),
              c("em", null, C(u[h.status]), 1)
            ], 2))), 128))
          ])
        ])) : (p(), m("section", ds, [
          b[5] || (b[5] = c("h3", null, "Will install", -1)),
          a.value.length ? (p(), m("ul", us, [
            (p(!0), m(Y, null, Z(a.value, (h) => (p(), m("li", {
              key: h.component
            }, [
              x(f(N), {
                icon: "tabler:package",
                "aria-hidden": "true"
              }),
              c("span", fs, C(h.label), 1)
            ]))), 128))
          ])) : (p(), m("p", ps, "Pick an offer, an app or a package."))
        ])),
        r.value.length ? (p(), m("section", ms, [
          b[6] || (b[6] = c("h3", null, "Not found in the Hub catalog", -1)),
          c("ul", hs, [
            (p(!0), m(Y, null, Z(r.value, (h) => (p(), m("li", {
              key: h.component
            }, [
              x(f(N), {
                icon: "tabler:alert-triangle",
                "aria-hidden": "true"
              }),
              c("span", gs, [
                J(C(h.label), 1),
                c("small", null, C(h.component) + " will not install", 1)
              ])
            ]))), 128))
          ])
        ])) : E("", !0),
        e.setups.length || e.setupError ? (p(), m("section", bs, [
          b[7] || (b[7] = c("h3", null, "Required setup", -1)),
          e.setupError ? (p(), m("p", vs, C(e.setupError), 1)) : E("", !0),
          e.setups.length ? (p(), m("ul", ws, [
            (p(!0), m(Y, null, Z(e.setups, (h) => (p(), m("li", {
              key: h.requirement
            }, [
              x(f(N), {
                icon: e.finishingSetups ? "tabler:loader-2" : "tabler:settings",
                class: ne({ spin: e.finishingSetups }),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              c("span", ys, [
                J(C(h.title), 1),
                c("small", null, C(h.error || h.descriptor || h.requirement), 1)
              ])
            ]))), 128))
          ])) : E("", !0),
          e.canFinishSetups ? (p(), m("button", {
            key: 2,
            type: "button",
            class: "kx-btn kx-btn-secondary obm-review-setup",
            disabled: e.finishingSetups || e.running,
            onClick: b[1] || (b[1] = (h) => s("finishSetups"))
          }, [
            x(f(N), {
              icon: e.finishingSetups ? "tabler:loader-2" : "tabler:player-play",
              class: ne({ spin: e.finishingSetups }),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"]),
            J(" " + C(e.finishingSetups ? "Running setup" : "Finish setup"), 1)
          ], 8, ks)) : E("", !0)
        ])) : E("", !0),
        e.checking ? (p(), m("p", Cs, [
          x(f(N), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          b[8] || (b[8] = J(" Checking the Hub catalog ", -1))
        ])) : E("", !0),
        e.notice ? (p(), m("p", $s, C(e.notice), 1)) : E("", !0)
      ]),
      c("button", {
        type: "button",
        class: "obm-review-action kx-btn kx-btn-primary",
        disabled: e.action.disabled,
        onClick: b[2] || (b[2] = (h) => s("action"))
      }, [
        x(f(N), {
          icon: e.action.icon,
          class: ne({ spin: e.running }),
          "aria-hidden": "true"
        }, null, 8, ["icon", "class"]),
        J(" " + C(e.action.label), 1)
      ], 8, Ss),
      a.value.length && !e.total ? (p(), m("p", As, "Nothing installs until you confirm.")) : E("", !0)
    ], 2));
  }
}), xs = { class: "obm" }, Ms = {
  key: 0,
  class: "kx-notice error",
  role: "alert"
}, Is = {
  key: 1,
  class: "kx-notice info"
}, Os = { class: "obm-layout" }, Es = { class: "obm-main" }, _s = {
  id: "obm-panel-offers",
  role: "tabpanel",
  "aria-label": "What you want to do",
  class: "obm-panel"
}, Ts = {
  key: 0,
  class: "obm-offers",
  "aria-hidden": "true"
}, Ps = {
  key: 1,
  class: "obm-offers",
  "aria-label": "Offers"
}, Ns = {
  id: "obm-panel-connections",
  role: "tabpanel",
  "aria-label": "Connect apps",
  class: "obm-panel"
}, Rs = {
  id: "obm-panel-browse",
  role: "tabpanel",
  "aria-label": "Browse everything",
  class: "obm-panel"
}, Bs = { class: "obm-foot" }, qs = ["disabled"], Ks = /* @__PURE__ */ Ae({
  __name: "OnboardRecommendations",
  setup(e) {
    const n = Yt(), t = Ut(je), s = O(""), o = O(""), a = O("offers"), r = O(rt()), l = Tn({ hub: t, prompt: s, browseQuery: o }), {
      profilesLoading: i,
      profileError: d,
      error: u,
      catalogReady: g,
      catalogError: b,
      profiles: h,
      installed: w,
      installedState: M,
      installedCount: X,
      tokens: oe,
      selectableCandidates: ie,
      catalogGroups: le,
      matchingGroups: T,
      browseGroups: B,
      browseResultCount: D,
      workspaceComponents: j,
      apiMessage: A,
      candidateKey: I,
      candidateById: R,
      queuedLabel: z,
      availability: _,
      mergeCandidates: V,
      loadInstalled: H,
      load: he,
      whenCatalogReady: re
    } = l, U = Rn(n), ae = U.capabilities, ce = $(() => h.value.filter((y) => y.placement === "offer")), ue = $(() => h.value.filter((y) => y.placement === "connection")), ye = $(() => h.value.filter((y) => y.placement === "included")), ge = $(() => ue.value.reduce((y, P) => y + P.packages.length, 0)), be = $(() => an(h.value, r.value, M.value, ae.value)), ke = $(() => be.value.map((y) => ({
      component: y.component,
      label: y.title || z(y.component),
      availability: _(y.component)
    }))), _e = $(() => new Map(be.value.map((y) => [y.component.toLowerCase(), y.parameters]))), Te = cn({
      hub: t,
      installed: w,
      installedCount: X,
      error: u,
      selectableCandidates: () => ie.value,
      candidateKey: I,
      candidateById: R,
      queuedLabel: z,
      profileParameters: (y) => _e.value.get(y.toLowerCase()),
      loadInstalled: H,
      apiMessage: A
    }), { queue: Ce, advancing: te, queueCompleted: Pe, queueTotal: Le, queueLedger: v, resetRunProgress: k, startQueue: S } = Te, L = Bn(t, A), { pending: K, finishing: Ne, setupError: Re, runnable: Be, finishSetups: bt } = L, Qe = Pn({
      hub: t,
      emit: n,
      prompt: s,
      tokens: oe,
      catalogGroups: le,
      matchingGroups: T,
      workspaceComponents: j,
      mergeCandidates: V,
      addQueued: (y) => ve(on(r.value, y.map($t))),
      apiMessage: A,
      error: u
    }), { searching: vt, recommendationNotice: wt, recommend: yt, matchCatalog: kt } = Qe, He = $(() => v.value.some((y) => y.status === "failed")), qe = $(() => Ce.value.length > 0), Ct = $(() => {
      if (te.value) return { label: "Installing…", icon: "tabler:loader-2", disabled: !0 };
      if (qe.value && He.value) return { label: "Retry failed", icon: "tabler:refresh", disabled: !1 };
      if (qe.value) {
        const y = Ce.value.length;
        return { label: `Install ${y} package${y === 1 ? "" : "s"}`, icon: "tabler:download", disabled: !1 };
      }
      return { label: "Continue", icon: "tabler:arrow-right", disabled: i.value };
    });
    function $t(y) {
      const P = R(y);
      return P ? ee(P).trim() : y;
    }
    function xe() {
      te.value || (Ce.value = ke.value.filter((y) => y.availability !== "unavailable").map((y) => y.component));
    }
    function ve(y) {
      te.value || (r.value = y, k(), xe());
    }
    Pt(ke, () => {
      !te.value && !Le.value && xe();
    });
    async function St() {
      te.value || (await re(), He.value || xe(), await S(), await L.refreshSetups());
    }
    function At() {
      const y = ln(h.value, r.value);
      n("done", {
        status: X.value === 0 && y.length === 0 ? "skipped" : "completed",
        installed_count: X.value,
        ...y.length === 1 ? { profile: y[0] } : {},
        ...y.length ? { profiles: y } : {}
      });
    }
    function Lt() {
      qe.value ? St() : At();
    }
    function We(y) {
      const P = I(y);
      return be.value.find((q) => q.component.toLowerCase() === P)?.source ?? null;
    }
    function xt(y) {
      return We(y) !== null;
    }
    function Mt(y) {
      const P = We(y);
      return P !== null && P !== "extra";
    }
    async function It() {
      await he(), r.value = Xt(h.value), xe(), U.request(ce.value.flatMap((y) => y.addons.flatMap((P) => P.needsModel ? [P.needsModel] : [])));
    }
    return Nt(() => {
      It(), L.refreshSetups();
    }), Rt(() => {
      Qe.abort(), U.abort();
    }), (y, P) => (p(), m("div", xs, [
      f(u) ? (p(), m("div", Ms, [
        x(f(N), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        c("span", null, C(f(u)), 1)
      ])) : E("", !0),
      f(d) ? (p(), m("div", Is, [
        x(f(N), {
          icon: "tabler:info-circle",
          "aria-hidden": "true"
        }),
        c("span", null, C(f(d)), 1)
      ])) : E("", !0),
      c("div", Os, [
        c("div", Es, [
          x(Gt, {
            value: a.value,
            label: "Ways to choose modules",
            items: [
              { value: "offers", label: "What you want to do", count: ce.value.length, controls: "obm-panel-offers" },
              { value: "connections", label: "Connect apps", count: ge.value, controls: "obm-panel-connections" },
              { value: "browse", label: "Browse everything", controls: "obm-panel-browse" }
            ],
            "onUpdate:value": P[0] || (P[0] = (q) => a.value = q)
          }, null, 8, ["value", "items"]),
          $e(c("div", _s, [
            f(i) ? (p(), m("ul", Ts, [
              (p(), m(Y, null, Z(4, (q) => c("li", {
                key: q,
                class: "obm-offer is-skeleton km-skel"
              })), 64))
            ])) : (p(), m("ul", Ps, [
              (p(!0), m(Y, null, Z(ce.value, (q) => (p(), Bt(vo, {
                key: q.id,
                profile: q,
                selection: r.value,
                installed: f(M),
                capabilities: f(ae),
                disabled: f(te),
                onToggle: (Me) => ve(f(Jt)(r.value, q.id)),
                onAddon: (Me) => ve(f(Zt)(r.value, q.id, Me)),
                onChoose: (Me, Ot) => ve(f(en)(r.value, q.id, Me, Ot))
              }, null, 8, ["profile", "selection", "installed", "capabilities", "disabled", "onToggle", "onAddon", "onChoose"]))), 128))
            ]))
          ], 512), [
            [ze, a.value === "offers"]
          ]),
          $e(c("div", Ns, [
            x(Oo, {
              profiles: ue.value,
              selection: r.value,
              installed: f(M),
              disabled: f(te),
              onToggle: P[1] || (P[1] = (q) => ve(f(tn)(r.value, q)))
            }, null, 8, ["profiles", "selection", "installed", "disabled"])
          ], 512), [
            [ze, a.value === "connections"]
          ]),
          $e(c("div", Rs, [
            x(Jo, {
              prompt: s.value,
              "onUpdate:prompt": P[2] || (P[2] = (q) => s.value = q),
              query: o.value,
              "onUpdate:query": P[3] || (P[3] = (q) => o.value = q),
              groups: f(B),
              "result-count": f(D),
              ready: f(g),
              searching: f(vt),
              "can-recommend": f(oe).length > 0,
              notice: f(wt),
              disabled: f(te),
              "is-picked": xt,
              "picked-elsewhere": Mt,
              onRecommend: f(yt),
              onMatchCatalog: f(kt),
              onToggle: P[4] || (P[4] = (q) => ve(f(nn)(r.value, f(ee)(q))))
            }, null, 8, ["prompt", "query", "groups", "result-count", "ready", "searching", "can-recommend", "notice", "disabled", "onRecommend", "onMatchCatalog"])
          ], 512), [
            [ze, a.value === "browse"]
          ]),
          c("div", Bs, [
            c("button", {
              type: "button",
              class: "obm-back",
              disabled: f(te),
              onClick: P[5] || (P[5] = (q) => f(n)("back", void 0))
            }, "‹ Back", 8, qs)
          ])
        ]),
        x(Ls, {
          included: ye.value.map((q) => q.title),
          rows: ke.value,
          checking: !f(g),
          notice: f(b),
          running: f(te),
          ledger: f(v),
          completed: f(Pe),
          total: f(Le),
          action: Ct.value,
          setups: f(K),
          "setup-error": f(Re),
          "finishing-setups": f(Ne),
          "can-finish-setups": f(Be).length > 0,
          onAction: Lt,
          onFinishSetups: f(bt)
        }, null, 8, ["included", "rows", "checking", "notice", "running", "ledger", "completed", "total", "action", "setups", "setup-error", "finishing-setups", "can-finish-setups", "onFinishSetups"])
      ])
    ]));
  }
});
export {
  Ks as default
};
//# sourceMappingURL=OnboardRecommendations-C3Fv22_t.js.map
