import { ref as O, computed as $, openBlock as p, createElementBlock as m, mergeProps as Me, createElementVNode as c, renderSlot as Mt, defineComponent as Ae, normalizeClass as ne, createVNode as x, unref as u, toDisplayString as C, createCommentVNode as E, createTextVNode as J, Fragment as Y, renderList as Z, useModel as We, withDirectives as Ce, withKeys as Ot, withModifiers as Et, vModelText as Ye, normalizeStyle as st, mergeModels as Xe, watch as _t, onMounted as Tt, onBeforeUnmount as Pt, createBlock as Nt, vShow as ze } from "vue";
import { Icon as N } from "@iconify/vue";
import { api as je } from "@wippy-fe/proxy";
import { E as Rt, g as Bt, i as qt, G as at, a as ee, j as de, m as ve, b as se, z as it, H as zt, s as Ft, x as Dt, w as jt, _ as Vt, y as Kt } from "./SystemTabs.vue_vue_type_script_setup_true_lang-CM_lWZVs.js";
import { A as Gt, B as Ut, f as Qt } from "./wc-runtime-D9o8nEJ7.js";
const Ht = () => Gt(), Q = (e) => e.trim().toLowerCase();
function Ge(e, n) {
  return e.includes(n) ? e.filter((t) => t !== n) : [...e, n];
}
function lt() {
  return { offers: [], addons: {}, choices: {}, connections: [], extras: [] };
}
function Wt(e) {
  return {
    ...lt(),
    offers: e.filter((n) => n.placement === "offer" && n.selected).map((n) => n.id)
  };
}
function Yt(e, n) {
  return { ...e, offers: Ge(e.offers, n) };
}
function Xt(e, n, t) {
  return {
    ...e,
    addons: { ...e.addons, [n]: Ge(e.addons[n] || [], Q(t)) }
  };
}
function Jt(e, n, t, s) {
  const o = { ...e.choices[n] || {} };
  return s ? o[t] = Q(s) : delete o[t], { ...e, choices: { ...e.choices, [n]: o } };
}
function Zt(e, n) {
  return { ...e, connections: Ge(e.connections, Q(n)) };
}
function en(e, n) {
  const t = n.trim(), s = e.extras.some((o) => Q(o) === Q(t));
  return {
    ...e,
    extras: s ? e.extras.filter((o) => Q(o) !== Q(t)) : [...e.extras, t]
  };
}
function tn(e, n) {
  const t = [...e.extras], s = new Set(t.map(Q));
  for (const o of n) {
    const a = o.trim();
    !a || s.has(Q(a)) || (s.add(Q(a)), t.push(a));
  }
  return { ...e, extras: t };
}
function rt(e, n) {
  if (!e.needsModel || n[e.needsModel] === !0) return { available: !0 };
  const t = n[e.needsModel], s = t === void 0 ? "checking" : t === null ? "unchecked" : "missing";
  return { available: !1, capability: e.needsModel, reason: s };
}
function ct(e, n, t) {
  return (e.addons[n] || []).includes(Q(t));
}
function Ve(e, n, t) {
  return e.choices[n]?.[t] || null;
}
function Ee(e, n) {
  return e.known && e.keys.has(Q(n));
}
function nn(e, n, t) {
  return e.packages.length && e.packages.every((s) => Ee(t, s.component)) ? "installed" : n.offers.includes(e.id) ? "selected" : "add";
}
function on(e, n, t, s) {
  const o = [], a = /* @__PURE__ */ new Set(), l = (i) => {
    const d = Q(i.component);
    !d || a.has(d) || Ee(t, i.component) || (a.add(d), o.push(i));
  }, r = (i, d, f) => ({ component: i.component, ...i.title ? { title: i.title } : {}, ...i.parameters?.length ? { parameters: i.parameters } : {}, source: d, profile: f });
  if (t.known) {
    for (const i of e)
      if (i.placement === "included")
        for (const d of i.packages) l(r(d, "included", i.id));
  }
  for (const i of e)
    if (!(i.placement !== "offer" || !n.offers.includes(i.id))) {
      for (const d of i.packages) l(r(d, "offer", i.id));
      for (const d of i.addons)
        ct(n, i.id, d.component) && rt(d, s).available && l(r(d, "addon", i.id));
      for (const d of i.chooseOne) {
        const f = Ve(n, i.id, d.id), g = d.options.find((b) => Q(b.component) === f);
        g && l(r(g, "choice", i.id));
      }
    }
  for (const i of e)
    if (i.placement === "connection")
      for (const d of i.packages)
        n.connections.includes(Q(d.component)) && l(r(d, "connection", i.id));
  for (const i of n.extras) l({ component: i, source: "extra" });
  return o;
}
function sn(e, n) {
  return e.filter((t) => t.placement === "offer" && n.offers.includes(t.id) || t.placement === "connection" && t.packages.some((s) => n.connections.includes(Q(s.component)))).map((t) => t.id);
}
function an(e) {
  return new Set(e.filter((n) => n.placement === "administrator").flatMap((n) => n.packages.map((t) => Q(t.component))));
}
function ln({ hub: e, installed: n, installedCount: t, error: s, selectableCandidates: o, candidateKey: a, candidateById: l, queuedLabel: r, profileParameters: i, loadInstalled: d, apiMessage: f }) {
  const g = O([]), b = O(!1), h = O(0), w = O(0), I = O([]), X = /* @__PURE__ */ new Map();
  function oe(A) {
    return g.value.some((M) => M.toLowerCase() === a(A));
  }
  function ie(A) {
    const M = ee(A).trim(), R = M.toLowerCase();
    !M || !l(M) || b.value || (g.value = oe(A) ? g.value.filter((z) => z.toLowerCase() !== R) : [...g.value, M], T());
  }
  function le(A) {
    const M = [...g.value], R = new Set(M.map((z) => z.toLowerCase()));
    for (const z of A) {
      const _ = l(z);
      if (!_) continue;
      const V = ee(_).trim(), H = V.toLowerCase();
      !V || R.has(H) || (R.add(H), M.push(V));
    }
    g.value = M, T();
  }
  function T() {
    h.value = 0, w.value = 0, I.value = [];
  }
  function B(A, M, R) {
    const z = A.toLowerCase();
    I.value = I.value.map((_) => _.component.toLowerCase() === z ? { ..._, status: M, message: R } : _);
  }
  function D() {
    I.value.length && (I.value = I.value.map((A) => n.value.has(A.component.toLowerCase()) && !X.has(A.component.toLowerCase()) ? { ...A, status: "installed" } : A), h.value = I.value.filter((A) => A.status === "installed").length);
  }
  async function j() {
    if (b.value || !g.value.length) return;
    b.value = !0, s.value = "";
    try {
      if (await d(), D(), A(), !g.value.length) return;
      (!w.value || !I.value.length) && (h.value = 0, w.value = g.value.length, I.value = g.value.map((_) => ({
        component: _,
        label: r(_),
        status: "pending"
      })));
      const M = [...g.value], R = [];
      let z = !1;
      g.value = [];
      for (const _ of M) {
        B(_, "installing");
        try {
          const V = _.toLowerCase();
          let H = X.get(V);
          if (!n.value.has(V) || !H) {
            const me = i(_), re = {
              component: _,
              migration_policy: "up",
              ...me?.length ? { parameters: me } : {}
            }, U = Date.now() + 15e3;
            for (; !(await e.securityProjectionStatus()).current; ) {
              const ue = U - Date.now();
              if (ue <= 0) throw new Error("Security permissions do not become current after installation.");
              await new Promise((we) => setTimeout(we, Math.min(250, ue)));
            }
            const ae = await e.planInstall(re);
            H = Rt(ae.requirements || []);
            const ce = Bt(ae);
            if (ce) throw new Error(ce);
            H.length && X.set(V, H), await qt(e, ae);
          }
          await at(e, H), X.delete(V);
        } catch (V) {
          const H = f(V, "Install failed.");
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
    } catch (M) {
      s.value = f(M, "Could not refresh installed modules before starting the queue.");
    } finally {
      b.value = !1;
    }
    function A() {
      const M = new Set(o().map(a));
      g.value = g.value.filter((R, z, _) => {
        const V = R.toLowerCase();
        return (M.has(V) || X.has(V)) && _.findIndex((H) => H.toLowerCase() === V) === z;
      });
    }
  }
  return { queue: g, advancing: b, queueCompleted: h, queueTotal: w, queueLedger: I, toggleQueued: ie, addQueued: le, isQueued: oe, resetRunProgress: T, setLedgerStatus: B, reconcileLedgerWithInstalled: D, startQueue: j };
}
const rn = [
  { id: "connections", label: "Connect services", terms: ["connection", "integration", "oauth", "provider"] },
  { id: "automation", label: "Build automations", terms: ["automation", "workflow", "sync", "webhook"] },
  { id: "knowledge", label: "Give agents knowledge", terms: ["knowledge", "documents", "search", "memory"] },
  { id: "analysis", label: "Analyze data", terms: ["analysis", "data", "statistics", "reporting"] },
  { id: "crm", label: "Manage customer data", terms: ["crm", "contacts", "customers", "sales"] },
  { id: "agents", label: "Add agent capabilities", terms: ["agents", "tools", "skills", "mcp"] }
], Je = "kickside", cn = 60, dt = 100, dn = 240, un = 8, fn = 48, pn = 80, mn = /* @__PURE__ */ new Set([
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
function $e(e, n) {
  return F(e).slice(0, n);
}
function hn(e) {
  return e.slice(0, cn).map((n) => ({
    component: ee(n).trim(),
    title: $e(se(n), dt),
    description: $e(n.description, dn),
    keywords: (n.keywords || []).slice(0, un).map((t) => $e(String(t), fn)).filter(Boolean)
  })).filter((n) => n.component);
}
function gn(e, n, t) {
  const s = /* @__PURE__ */ new Map();
  for (const r of t) {
    const i = $e(se(r), dt);
    if (i)
      for (const d of de(r)) s.has(d) || s.set(d, i);
  }
  const o = /* @__PURE__ */ new Map(), a = (r, i, d) => {
    const f = F(r), g = f.toLowerCase();
    if (!f) return;
    const b = s.get(g), h = $e(i, 48), w = o.get(g);
    o.set(g, {
      component: f,
      ...b && b.toLowerCase() !== g || w?.title ? { title: b || w?.title } : {},
      ...h || w?.version ? { version: h || w?.version } : {},
      relationship: d === "root" || w?.relationship === "root" ? "root" : "transitive"
    });
  }, l = /* @__PURE__ */ new Set();
  for (const r of e) {
    if (r.installed === !1) {
      for (const i of de(r)) l.add(i);
      continue;
    }
    a(r.component, r.version, r.is_root === !1 ? "transitive" : "root");
  }
  for (const r of n) {
    const i = de({ module: r.name, name: r.name });
    if (r.installed === !1 || i.some((f) => l.has(f))) continue;
    const d = r.used_by_count ?? r.used_by?.length ?? 0;
    r.is_root !== !0 && r.transitive === !0 && d === 0 || a(
      r.name,
      r.version,
      r.is_root === !0 || r.transitive === !1 ? "root" : "transitive"
    );
  }
  return Array.from(o.values()).sort((r, i) => +(r.relationship === "transitive") - +(i.relationship === "transitive") || W(r.component, i.component)).slice(0, pn);
}
function W(e, n) {
  const t = e.trim().toLowerCase(), s = n.trim().toLowerCase();
  return t < s ? -1 : t > s ? 1 : 0;
}
function Se(e) {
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
function Ze(e, n) {
  const t = /* @__PURE__ */ new Set();
  for (const o of e.toLowerCase().match(/[a-z0-9][a-z0-9_-]{2,}/g) || [])
    mn.has(o) || t.add(o);
  const s = new Set(Array.from(n, (o) => String(o)));
  for (const o of rn)
    if (s.has(o.id))
      for (const a of o.terms) t.add(a);
  return Array.from(t);
}
function bn(e) {
  return {
    component: ee(e).toLowerCase(),
    title: se(e).toLowerCase(),
    description: F(e.description).toLowerCase(),
    keywords: new Set((e.keywords || []).map((n) => String(n).trim().toLowerCase()).filter(Boolean))
  };
}
function vn(e, n) {
  if (n.length === 0) return 1;
  const t = bn(e);
  let s = 0;
  for (const o of n)
    t.keywords.has(o) && (s += 40), t.component.split(/[^a-z0-9]+/).includes(o) ? s += 28 : t.component.includes(o) && (s += 12), t.title.split(/[^a-z0-9]+/).includes(o) ? s += 24 : t.title.includes(o) && (s += 10), t.description.includes(o) && (s += 5);
  return s;
}
function wn(e, n = []) {
  const t = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Set();
  for (const o of e) {
    const a = de(o);
    if (o.installed === !1) {
      for (const l of a) s.add(l);
      continue;
    }
    for (const l of a) t.add(l);
  }
  for (const o of n) {
    if (o.installed === !1) continue;
    const a = de({ module: o.name, name: o.name });
    if (!a.some((l) => s.has(l)))
      for (const l of a) t.add(l);
  }
  return t;
}
function yn(e, n) {
  const t = /* @__PURE__ */ new Map(), s = e.slice().sort((o, a) => {
    const l = de(o)[0] || "", r = de(a)[0] || "";
    return W(l, r) || Number(ve(a)) - Number(ve(o)) || W(Se(o), Se(a)) || W(se(o), se(a)) || W(F(o.description), F(a.description)) || W((o.keywords || []).map(String).sort(W).join("\0"), (a.keywords || []).map(String).sort(W).join("\0")) || Oe(a.total_downloads) - Oe(o.total_downloads) || W(F(o.type), F(a.type)) || W(F(o.latest_version), F(a.latest_version)) || W(F(o.id), F(a.id));
  });
  for (const o of s) {
    if (!it(o) || zt(o)) continue;
    const a = de(o), l = a[0];
    !l || a.some((r) => n.has(r)) || t.has(l) || t.set(l, o);
  }
  return Array.from(t.values());
}
function et(e, n, t = 5) {
  if (!Array.isArray(e)) return [];
  const s = /* @__PURE__ */ new Map();
  for (const l of n) {
    const r = String(l || "").trim();
    r && !s.has(r.toLowerCase()) && s.set(r.toLowerCase(), r);
  }
  const o = [], a = /* @__PURE__ */ new Set();
  for (const l of e) {
    if (typeof l != "string") continue;
    const r = l.trim().toLowerCase(), i = s.get(r);
    if (!(!i || a.has(r)) && (a.add(r), o.push(i), o.length >= t))
      break;
  }
  return o;
}
function kn(e, n = 3) {
  const t = [], s = /* @__PURE__ */ new Set();
  for (const o of e)
    for (const a of o.modules) {
      const l = ee(a).trim(), r = l.toLowerCase();
      if (!(!l || s.has(r)) && (s.add(r), t.push(l), t.length >= n))
        return t;
    }
  return t;
}
function Fe(e, n) {
  return e.map((t) => ({ module: t, score: vn(t, n) })).filter((t) => n.length === 0 || t.score > 0).sort((t, s) => s.score - t.score || Oe(s.module.total_downloads) - Oe(t.module.total_downloads) || W(se(t.module), se(s.module)) || W(ee(t.module), ee(s.module))).map((t) => t.module);
}
function Oe(e) {
  const n = Number(e);
  return Number.isFinite(n) ? n : 0;
}
function De(e, n, t) {
  const s = e.filter((d) => !ve(d)), o = Fe(
    s.filter((d) => Se(d).toLowerCase() === Je),
    n
  ), a = [];
  o.length && a.push({ id: "official", title: "Recommended by KickSide", modules: o, private: !1 });
  const l = /* @__PURE__ */ new Map(), r = t.slice().sort((d, f) => W(F(d.name), F(f.name)) || W(F(d.display_name), F(f.display_name)));
  for (const d of r) {
    const f = F(d.name).toLowerCase();
    f && !l.has(f) && l.set(f, d);
  }
  for (const [d, f] of Array.from(l.entries()).sort(([g], [b]) => W(g, b))) {
    const g = Fe(
      e.filter((b) => ve(b) && Se(b).toLowerCase() === d),
      n
    );
    g.length && a.push({
      id: `private:${d}`,
      title: `Private modules from ${F(f.display_name) || F(f.name)}`,
      modules: g,
      private: !0
    });
  }
  const i = Fe(
    s.filter((d) => Se(d).toLowerCase() !== Je),
    n
  );
  return i.length && a.push({ id: "community", title: "Other available modules", modules: i, private: !1 }), a;
}
const ut = "kickside.hub:onboarding_profile", Cn = /^[a-z0-9][a-z0-9._-]*\/[a-z0-9][a-z0-9._-]*$/i, ft = /^[a-z0-9][a-z0-9._-]*$/i, $n = /* @__PURE__ */ new Set(["offer", "included", "connection", "administrator"]);
function pe(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function G(e, n) {
  return typeof e == "string" ? e.trim().slice(0, n) : "";
}
function fe(e, n) {
  const t = e.trim().toLowerCase(), s = n.trim().toLowerCase();
  return t < s ? -1 : t > s ? 1 : 0;
}
function Sn(e) {
  const n = pe(e);
  return { ...pe(n.data), ...n };
}
function An(e) {
  if (typeof e == "boolean") return e;
  if (typeof e == "number") return Number.isFinite(e) ? e : null;
  if (Array.isArray(e)) return e;
  if (e && typeof e == "object") return pe(e);
  const n = G(e, 500);
  return n || null;
}
function Ln(e) {
  if (!Array.isArray(e)) return [];
  const n = [], t = /* @__PURE__ */ new Set();
  for (const s of e) {
    const o = pe(s), a = G(o.name, 200), l = An(o.value);
    !a || l === null || t.has(a) || (t.add(a), n.push({ name: a, value: l }));
  }
  return n;
}
function xn(e) {
  const n = typeof e == "string" ? { component: e } : pe(e), t = G(n.component, 200);
  if (!Cn.test(t)) return null;
  const s = G(n.title, 100), o = G(n.description, 200), a = G(n.needs_model, 40), l = Ln(n.parameters);
  return {
    component: t,
    ...s ? { title: s } : {},
    ...o ? { description: o } : {},
    ...l.length ? { parameters: l } : {},
    ...ft.test(a) ? { needsModel: a } : {}
  };
}
function Ke(e, n) {
  if (!Array.isArray(e)) return [];
  const t = [];
  for (const s of e) {
    const o = xn(s), a = o?.component.toLowerCase();
    !o || !a || n.has(a) || (n.add(a), t.push(o));
  }
  return t;
}
function pt(e) {
  return e.map(({ needsModel: n, ...t }) => t);
}
function In(e, n) {
  if (!Array.isArray(e)) return [];
  const t = [], s = /* @__PURE__ */ new Set();
  for (const o of e) {
    const a = pe(o), l = G(a.id, 80), r = G(a.title, 100);
    if (!ft.test(l) || !r || s.has(l)) continue;
    const i = pt(Ke(a.options, n));
    i.length < 2 || (s.add(l), t.push({ id: l, title: r, description: G(a.description, 200), options: i }));
  }
  return t;
}
function Mn(e) {
  if (G(e.within, 80)) return "within";
  const n = G(e.placement, 40);
  return $n.has(n) ? n : "offer";
}
function tt(e) {
  return [...e.packages, ...e.addons, ...e.chooseOne.flatMap((t) => t.options)].map((t) => `${t.component}\0${t.title || ""}\0${JSON.stringify(t.parameters || [])}`).join("");
}
function On(e) {
  if (!Array.isArray(e)) return [];
  const n = [];
  for (const s of e) {
    const o = Sn(s), a = pe(o.meta);
    if (a.type !== ut || a.private === !0 || o.enabled === !1) continue;
    const l = G(o.profile, 80) || G(o.key, 80) || G(o.id, 160), r = G(o.title, 100);
    if (!l || !r) continue;
    const i = Mn(o), d = /* @__PURE__ */ new Set(), f = pt(Ke(o.packages, d)), g = i === "offer", b = G(o.within, 80);
    n.push({
      id: l,
      title: r,
      description: G(o.description, 280),
      icon: G(o.icon, 100) || "tabler:packages",
      order: Number.isFinite(Number(o.order)) ? Number(o.order) : 500,
      placement: i,
      ...b ? { within: b } : {},
      group: G(o.group, 80) || r,
      needsAccount: o.needs_account === !0,
      selected: g && o.selected === !0,
      publicOnly: o.public_only === !0,
      packages: f,
      addons: g ? Ke(o.addons, d) : [],
      chooseOne: g ? In(o.choose_one, d) : []
    });
  }
  n.sort((s, o) => fe(s.id, o.id) || s.order - o.order || fe(s.title, o.title) || fe(s.description, o.description) || fe(s.placement, o.placement) || Number(o.selected) - Number(s.selected) || fe(tt(s), tt(o)));
  const t = /* @__PURE__ */ new Map();
  for (const s of n) {
    const o = s.id.toLowerCase();
    t.has(o) || t.set(o, s);
  }
  return Array.from(t.values()).sort((s, o) => s.order - o.order || fe(s.title, o.title) || fe(s.id, o.id));
}
function nt(e) {
  return [...e.packages, ...e.addons, ...e.chooseOne.flatMap((n) => n.options)];
}
const ot = 100;
function En({ hub: e, prompt: n, browseQuery: t }) {
  const s = O(!0), o = O(""), a = O(""), l = O(!1), r = O(""), i = O(!1), d = O([]), f = O([]), g = O(/* @__PURE__ */ new Set()), b = O([]), h = O([]), w = O([]), I = O(0);
  let X = Promise.resolve();
  const oe = $(() => Ze(n.value, /* @__PURE__ */ new Set())), ie = $(() => Ze(t.value, /* @__PURE__ */ new Set())), le = $(() => an(d.value)), T = $(() => {
    const v = /* @__PURE__ */ new Map();
    for (const k of d.value)
      if (k.placement !== "administrator")
        for (const S of nt(k)) {
          const L = S.component.toLowerCase();
          v.set(L, v.get(L) || !1 || k.publicOnly);
        }
    return v;
  }), B = $(() => yn(f.value, g.value).filter((v) => !le.value.has(U(v)))), D = $(() => new Set(B.value.map(U))), j = $(() => new Set(f.value.filter((v) => v.visibility === "public" && !ve(v) && it(v) && (!v.status || v.status === "published") && !!v.latest_version).map(U))), A = $(() => f.value.filter((v) => {
    const k = U(v);
    return le.value.has(k) ? !1 : T.value.has(k) ? !T.value.get(k) || j.value.has(k) : D.value.has(k);
  })), M = $(() => new Set(A.value.map(U))), R = $(() => De(B.value, [], w.value)), z = $(() => De(B.value, oe.value, w.value)), _ = $(() => De(B.value, ie.value, w.value)), V = $(() => _.value.reduce((v, k) => v + k.modules.length, 0)), H = $(() => gn(
    b.value,
    h.value,
    f.value
  )), me = $(() => ({ known: i.value, keys: g.value }));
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
      const L = nt(S).find((K) => K.component.toLowerCase() === k);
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
  function we(v) {
    const k = v.toLowerCase();
    return i.value && g.value.has(k) ? "available" : l.value ? M.value.has(k) ? "available" : "unavailable" : "checking";
  }
  function he(v) {
    const k = new Map(f.value.map((S) => [U(S), S]));
    for (const S of v) {
      const L = U(S);
      L && !k.has(L) && k.set(L, S);
    }
    f.value = Array.from(k.values());
  }
  async function ge() {
    const v = await e.listDependencies({ includeEntries: !1, includeMigrations: !1 });
    b.value = v.dependencies || [], h.value = v.modules || [], g.value = wn(
      v.dependencies || [],
      v.modules || []
    ), i.value = !0;
  }
  async function ye() {
    const v = [];
    for (let k = 0; ; k += ot) {
      const { data: S } = await je.get("/api/v1/keeper/registry/entries", {
        params: { kind: "registry.entry", "meta.type": ut, limit: ot, offset: k }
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
      const v = await ye(), k = [], S = await Promise.all(v.map(async (L) => {
        try {
          const { data: K } = await je.get("/api/v1/keeper/registry/entry", { params: { id: L } });
          if (K?.entry) return K.entry;
        } catch {
        }
        return k.push(L), null;
      }));
      d.value = On(S.filter(Boolean)), k.length ? o.value = `Some setup offers could not be read: ${k.sort().join(", ")}.` : o.value = d.value.length ? "" : "No setup offers are declared. You can still browse the catalog.";
    } catch (v) {
      d.value = [], o.value = re(v, "Setup offers could not be loaded. You can still browse the catalog.");
    }
  }
  async function Te(v) {
    w.value = v.authenticated && v.expired !== !0 ? v.orgs || [] : [];
    const k = await Promise.all(w.value.map((S) => String(S.name || "").trim()).filter(Boolean).map((S) => e.fetchAllByKeyword(S).catch(() => [])));
    for (const S of k) he(S);
  }
  async function ke() {
    const v = new Set(f.value.map(U)), k = [];
    for (const [L, K] of T.value)
      (K ? !j.value.has(L) : !v.has(L)) && k.push([L, K]);
    const S = await Promise.all(k.map(([L, K]) => {
      const Ne = L.split("/").pop() || L;
      return e.browseModules({ query: Ne, pageSize: 100, ...K ? { visibility: "public" } : {} }).then((Re) => (Re.items || []).filter((Be) => U(Be) === L)).catch(() => []);
    }));
    for (const L of S) he(L);
  }
  async function te(v, k) {
    he(await v), await Te(await k), await ke();
  }
  async function Pe() {
    s.value = !0, l.value = !1, r.value = "", f.value = [];
    const v = e.fetchAllByKeyword(["kickside", "kickside-plugin"]), k = e.authStatus().catch(() => ({ success: !0, authenticated: !1 })), S = ge().catch((K) => {
      r.value = re(K, "Installed modules could not be read.");
    }), L = _e().finally(() => {
      s.value = !1;
    });
    X = Promise.all([L, S]).then(() => te(v, k)).catch((K) => {
      r.value = re(K, "The Hub catalog could not be read.");
    }).finally(() => {
      l.value = !0;
    }), await L;
  }
  function Le() {
    return X;
  }
  return {
    profilesLoading: s,
    profileError: o,
    error: a,
    catalogReady: l,
    catalogError: r,
    installedKnown: i,
    profiles: d,
    candidates: f,
    installed: g,
    installedState: me,
    installedDependencies: b,
    installedModules: h,
    organizations: w,
    installedCount: I,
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
    availability: we,
    mergeCandidates: he,
    loadInstalled: ge,
    load: Pe,
    whenCatalogReady: Le
  };
}
function _n({ hub: e, emit: n, prompt: t, tokens: s, catalogGroups: o, matchingGroups: a, workspaceComponents: l, mergeCandidates: r, addQueued: i, apiMessage: d, error: f }) {
  const g = O(!1), b = O(null);
  let h = null;
  async function w() {
    if (g.value) return;
    const T = s.value.slice(0, 6);
    if (T.length) {
      g.value = !0, f.value = "";
      try {
        const B = await Promise.all(T.map((A) => e.browseModules({ query: A, pageSize: 100 }).then((M) => M.items || []).catch(() => [])));
        for (const A of B) r(A);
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
  function I() {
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
    const B = hn(T), D = B.map((A) => A.component);
    if (!D.length) return { status: "error", ids: [], message: "No installable catalog packages are available." };
    h && h.abort();
    const j = new AbortController();
    return h = j, new Promise((A) => {
      let M = !1, R = !1;
      const z = (V) => {
        M || (M = !0, clearTimeout(_), h === j && (h = null), A(X(V, D)));
      }, _ = setTimeout(() => {
        j.abort(), z({ success: !1, code: "TIMEOUT", error: "AI recommendations timed out." });
      }, 8e3);
      n("instrumentRecommendations", {
        need: I(),
        candidate_ids: [...D],
        candidates: B,
        workspace_context: { configured_components: l.value },
        signal: j.signal,
        accept: () => {
          M || (R = !0);
        },
        respond: z
      }), R || z({ success: !1, code: "MODEL_UNAVAILABLE", error: "No configured AI model is available for this onboarding session." });
    });
  }
  function ie() {
    const T = kn(a.value);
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
const Tn = 8e3;
function Pn(e) {
  const n = O({});
  let t = null;
  function s(l, r) {
    const i = r && typeof r == "object" && !Array.isArray(r) ? r : {};
    n.value = Object.fromEntries(l.map((d) => {
      const f = Object.hasOwn(i, d) ? i[d] : null;
      return [d, typeof f == "boolean" ? f : null];
    }));
  }
  function o(l) {
    const r = Array.from(new Set(l.filter(Boolean)));
    if (!r.length) return;
    t?.abort();
    const i = new AbortController();
    t = i;
    let d = !1, f = !1;
    const g = (h) => {
      d || i.signal.aborted || t !== i || (d = !0, clearTimeout(b), s(r, h));
    }, b = setTimeout(() => {
      g({}), i.abort();
    }, Tn);
    i.signal.addEventListener("abort", () => clearTimeout(b), { once: !0 }), e("instrumentModelCapabilities", {
      capabilities: [...r],
      signal: i.signal,
      accept: () => {
        d || (f = !0);
      },
      respond: g
    }), f || g({});
  }
  function a() {
    t?.abort(), t = null;
  }
  return { capabilities: n, request: o, abort: a };
}
function Nn(e, n) {
  const t = O([]), s = O(!1), o = O(""), a = $(() => t.value.flatMap((i) => i.descriptor ? [i.descriptor] : []));
  async function l() {
    try {
      t.value = (await e.installedRequiredSetups()).filter((i) => !i.ready);
    } catch (i) {
      o.value = n(i, "The required setup status could not be read. Try again.");
    }
  }
  async function r() {
    if (!(s.value || !a.value.length)) {
      s.value = !0, o.value = "";
      try {
        await at(e, a.value);
      } catch (i) {
        o.value = `${n(i, "Required setup did not finish.")} Run the setup again, or continue and finish it later in Settings, Modules.`;
      }
      await l(), s.value = !1;
    }
  }
  return { pending: t, finishing: s, setupError: o, runnable: a, refreshSetups: l, finishSetups: r };
}
var Rn = `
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
`, Bn = {
  root: {
    position: "relative"
  }
}, qn = {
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
}, zn = Ut.extend({
  name: "toggleswitch",
  style: Rn,
  classes: qn,
  inlineStyles: Bn
}), Fn = {
  name: "BaseToggleSwitch",
  extends: Ft,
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
  style: zn,
  provide: function() {
    return {
      $pcToggleSwitch: this,
      $parentInstance: this
    };
  }
}, mt = {
  name: "ToggleSwitch",
  extends: Fn,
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
      return Qt({
        checked: this.checked,
        disabled: this.disabled,
        invalid: this.$invalid
      });
    }
  }
}, Dn = ["data-p-checked", "data-p-disabled", "data-p"], jn = ["id", "checked", "tabindex", "disabled", "readonly", "aria-checked", "aria-labelledby", "aria-label", "aria-invalid"], Vn = ["data-p"], Kn = ["data-p"];
function Gn(e, n, t, s, o, a) {
  return p(), m("div", Me({
    class: e.cx("root"),
    style: e.sx("root")
  }, a.getPTOptions("root"), {
    "data-p-checked": a.checked,
    "data-p-disabled": e.disabled,
    "data-p": a.dataP
  }), [c("input", Me({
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
  }, a.getPTOptions("input")), null, 16, jn), c("div", Me({
    class: e.cx("slider")
  }, a.getPTOptions("slider"), {
    "data-p": a.dataP
  }), [c("div", Me({
    class: e.cx("handle")
  }, a.getPTOptions("handle"), {
    "data-p": a.dataP
  }), [Mt(e.$slots, "handle", {
    checked: a.checked
  })], 16, Kn)], 16, Vn)], 16, Dn);
}
mt.render = Gn;
const Un = ["aria-pressed", "aria-controls", "disabled"], Qn = { class: "obm-offer-icon" }, Hn = { class: "obm-offer-copy" }, Wn = { class: "obm-offer-title" }, Yn = { class: "obm-offer-promise" }, Xn = {
  key: 0,
  class: "obm-offer-hint"
}, Jn = { class: "obm-offer-state" }, Zn = ["id"], eo = ["aria-label"], to = { class: "obm-addon-copy" }, no = { class: "obm-addon-title" }, oo = {
  key: 0,
  class: "obm-addon-desc"
}, so = ["for"], ao = { class: "obm-addon-title" }, io = {
  key: 0,
  class: "obm-addon-desc"
}, lo = ["id"], ro = { class: "obm-choice-title" }, co = {
  key: 0,
  class: "obm-choice-desc"
}, uo = { class: "obm-choice-options" }, fo = ["name", "value", "checked", "disabled", "onChange"], po = { key: 0 }, mo = { class: "obm-choice-option is-later" }, ho = ["name", "checked", "disabled", "onChange"], go = /* @__PURE__ */ Ae({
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
    const t = e, s = n, o = $(() => nn(t.profile, t.selection, t.installed)), a = $(() => t.selection.offers.includes(t.profile.id)), l = $(() => t.profile.addons.length > 0 || t.profile.chooseOne.length > 0), r = $(() => ({ selected: "Selected", installed: "Installed", add: "Add" })[o.value]), i = $(() => ({
      selected: "tabler:circle-check-filled",
      installed: "tabler:circle-check",
      add: "tabler:circle-plus"
    })[o.value]), d = $(() => [
      ...t.profile.addons.map((b) => b.title || b.component),
      ...t.profile.chooseOne.map((b) => b.title)
    ].join(" · ")), f = $(() => `obm-offer-${t.profile.id}`);
    function g(b) {
      const h = rt(b, t.capabilities);
      return h.available ? "" : h.reason === "checking" ? `Checking for a ${h.capability} model` : h.reason === "unchecked" ? `Could not check for a ${h.capability} model` : `Needs a ${h.capability} model`;
    }
    return (b, h) => (p(), m("li", {
      class: ne(["obm-offer", [`is-${o.value}`, { "is-open": a.value }]])
    }, [
      c("button", {
        type: "button",
        class: "obm-offer-head",
        "aria-pressed": a.value,
        "aria-controls": l.value && a.value ? f.value : void 0,
        disabled: e.disabled,
        onClick: h[0] || (h[0] = (w) => s("toggle"))
      }, [
        c("span", Qn, [
          x(u(N), {
            icon: e.profile.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ]),
        c("span", Hn, [
          c("span", Wn, C(e.profile.title), 1),
          c("span", Yn, C(e.profile.description), 1),
          l.value && !a.value ? (p(), m("span", Xn, "Optional: " + C(d.value), 1)) : E("", !0)
        ]),
        c("span", Jn, [
          x(u(N), {
            icon: i.value,
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          J(" " + C(r.value), 1)
        ])
      ], 8, Un),
      l.value && a.value ? (p(), m("div", {
        key: 0,
        id: f.value,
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
            u(Ee)(e.installed, w.component) ? (p(), m(Y, { key: 0 }, [
              c("span", to, [
                c("span", no, C(w.title || w.component), 1),
                w.description ? (p(), m("span", oo, C(w.description), 1)) : E("", !0)
              ]),
              h[1] || (h[1] = c("span", { class: "obm-tag is-installed kx-tag-sm" }, "Installed", -1))
            ], 64)) : (p(), m(Y, { key: 1 }, [
              c("label", {
                class: "obm-addon-copy",
                for: `${f.value}-${w.component}`
              }, [
                c("span", ao, C(w.title || w.component), 1),
                w.description ? (p(), m("span", io, C(w.description), 1)) : E("", !0),
                g(w) ? (p(), m("span", {
                  key: 1,
                  id: `${f.value}-${w.component}-gate`,
                  class: "obm-tag is-gated kx-tag-sm"
                }, [
                  x(u(N), {
                    icon: "tabler:eye-off",
                    "aria-hidden": "true"
                  }),
                  J(" " + C(g(w)), 1)
                ], 8, lo)) : E("", !0)
              ], 8, so),
              x(u(mt), {
                "input-id": `${f.value}-${w.component}`,
                "model-value": u(ct)(e.selection, e.profile.id, w.component) && !g(w),
                disabled: e.disabled || !!g(w),
                "aria-describedby": g(w) ? `${f.value}-${w.component}-gate` : void 0,
                "onUpdate:modelValue": (I) => s("addon", w.component)
              }, null, 8, ["input-id", "model-value", "disabled", "aria-describedby", "onUpdate:modelValue"])
            ], 64))
          ]))), 128))
        ], 8, eo)) : E("", !0),
        (p(!0), m(Y, null, Z(e.profile.chooseOne, (w) => (p(), m("fieldset", {
          key: w.id,
          class: "obm-choice"
        }, [
          c("legend", null, [
            c("span", ro, C(w.title), 1),
            w.description ? (p(), m("span", co, C(w.description), 1)) : E("", !0)
          ]),
          c("div", uo, [
            (p(!0), m(Y, null, Z(w.options, (I) => (p(), m("label", {
              key: I.component,
              class: "obm-choice-option"
            }, [
              c("input", {
                type: "radio",
                name: `${f.value}-${w.id}`,
                value: I.component.toLowerCase(),
                checked: u(Ve)(e.selection, e.profile.id, w.id) === I.component.toLowerCase(),
                disabled: e.disabled,
                onChange: (X) => s("choose", w.id, I.component)
              }, null, 40, fo),
              c("span", null, [
                J(C(I.title || I.component) + " ", 1),
                I.description ? (p(), m("small", po, C(I.description), 1)) : E("", !0)
              ])
            ]))), 128)),
            c("label", mo, [
              c("input", {
                type: "radio",
                name: `${f.value}-${w.id}`,
                value: "",
                checked: !u(Ve)(e.selection, e.profile.id, w.id),
                disabled: e.disabled,
                onChange: (I) => s("choose", w.id, null)
              }, null, 40, ho),
              h[2] || (h[2] = c("span", null, "Choose later", -1))
            ])
          ])
        ]))), 128))
      ], 8, Zn)) : E("", !0)
    ], 2));
  }
}), bo = { class: "obm-connections" }, vo = { class: "obm-panel-intro" }, wo = ["aria-labelledby"], yo = ["id"], ko = { class: "obm-apps" }, Co = { class: "obm-app-copy" }, $o = { class: "obm-app-title" }, So = {
  key: 0,
  class: "obm-app-desc"
}, Ao = {
  key: 0,
  class: "obm-tag is-installed kx-tag-sm"
}, Lo = {
  key: 0,
  class: "obm-tag is-account kx-tag-sm"
}, xo = ["aria-pressed", "aria-label", "disabled", "onClick"], Io = /* @__PURE__ */ Ae({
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
      const l = [];
      for (const r of t.profiles) {
        const i = l.find((d) => d.title === r.group);
        i ? (i.apps.push(...r.packages), i.needsAccount ||= r.needsAccount) : l.push({ title: r.group, icon: r.icon, needsAccount: r.needsAccount, apps: [...r.packages] });
      }
      return l;
    });
    function a(l) {
      return t.selection.connections.includes(l.toLowerCase());
    }
    return (l, r) => (p(), m("div", bo, [
      c("p", vo, [
        x(u(N), {
          icon: "tabler:plug",
          "aria-hidden": "true"
        }),
        r[0] || (r[0] = c("span", null, "Each app needs its own account. You connect it after you are in, from System → Modules. Pick any you want installed now.", -1))
      ]),
      (p(!0), m(Y, null, Z(o.value, (i, d) => (p(), m("section", {
        key: i.title,
        class: "obm-connection-group",
        "aria-labelledby": `obm-group-${d}`
      }, [
        c("h3", {
          id: `obm-group-${d}`
        }, [
          x(u(N), {
            icon: i.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          J(" " + C(i.title), 1)
        ], 8, yo),
        c("ul", ko, [
          (p(!0), m(Y, null, Z(i.apps, (f) => (p(), m("li", {
            key: f.component,
            class: "obm-app"
          }, [
            c("span", Co, [
              c("span", $o, C(f.title || f.component), 1),
              f.description ? (p(), m("span", So, C(f.description), 1)) : E("", !0)
            ]),
            u(Ee)(e.installed, f.component) ? (p(), m("span", Ao, "Installed")) : (p(), m(Y, { key: 1 }, [
              i.needsAccount ? (p(), m("span", Lo, "Needs an account")) : E("", !0),
              c("button", {
                type: "button",
                class: ne(["obm-app-add kx-btn sm", a(f.component) ? "kx-btn-soft" : "kx-btn-ghost"]),
                "aria-pressed": a(f.component),
                "aria-label": `${a(f.component) ? "Remove" : "Add"} ${f.title || f.component}`,
                disabled: e.disabled,
                onClick: (g) => s("toggle", f.component)
              }, [
                x(u(N), {
                  icon: a(f.component) ? "tabler:check" : "tabler:plus",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                J(" " + C(a(f.component) ? "Added" : "Add"), 1)
              ], 10, xo)
            ], 64))
          ]))), 128))
        ])
      ], 8, wo))), 128))
    ]));
  }
}), Mo = { class: "obm-browse" }, Oo = ["aria-busy"], Eo = { class: "obm-search" }, _o = ["disabled"], To = ["disabled"], Po = { class: "obm-browse-search" }, No = { class: "obm-browse-count" }, Ro = {
  key: 0,
  class: "kx-loading kx-loading-centered"
}, Bo = { class: "kx-loading-inner" }, qo = {
  key: 1,
  class: "obm-groups"
}, zo = { class: "obm-group-head" }, Fo = { class: "obm-package-list" }, Do = { class: "obm-package-icon" }, jo = { class: "obm-package-body" }, Vo = { class: "obm-package-title" }, Ko = {
  key: 0,
  class: "obm-private"
}, Go = ["aria-pressed", "aria-label", "disabled", "title", "onClick"], Uo = {
  key: 2,
  class: "kx-empty"
}, Qo = { class: "kx-empty-ico" }, Ho = { class: "kx-empty-title" }, Wo = {
  key: 0,
  class: "kx-empty-sub"
}, Yo = /* @__PURE__ */ Ae({
  __name: "OnboardBrowse",
  props: /* @__PURE__ */ Xe({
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
  emits: /* @__PURE__ */ Xe(["recommend", "matchCatalog", "toggle"], ["update:prompt", "update:query"]),
  setup(e, { emit: n }) {
    const t = We(e, "prompt"), s = We(e, "query"), o = n;
    return (a, l) => (p(), m("div", Mo, [
      c("div", {
        class: "obm-prompt",
        "aria-busy": e.searching
      }, [
        l[6] || (l[6] = c("label", { for: "obm-need" }, "Recommend packages", -1)),
        c("div", Eo, [
          x(u(N), {
            icon: "tabler:sparkles",
            "aria-hidden": "true"
          }),
          Ce(c("input", {
            id: "obm-need",
            "onUpdate:modelValue": l[0] || (l[0] = (r) => t.value = r),
            placeholder: "Describe what this workspace should do",
            onKeydown: l[1] || (l[1] = Ot(Et((r) => o("recommend"), ["prevent"]), ["enter"]))
          }, null, 544), [
            [Ye, t.value]
          ]),
          c("button", {
            type: "button",
            class: "kx-btn kx-btn-primary sm",
            disabled: e.searching || !e.canRecommend || e.disabled,
            onClick: l[2] || (l[2] = (r) => o("recommend"))
          }, [
            x(u(N), {
              icon: e.searching ? "tabler:loader-2" : "tabler:sparkles",
              class: ne({ spin: e.searching }),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"]),
            J(" " + C(e.searching ? "Finding packages…" : "Recommend"), 1)
          ], 8, _o)
        ]),
        l[7] || (l[7] = c("span", null, "AI picks only from installable packages and adds them to your setup.", -1)),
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
            onClick: l[3] || (l[3] = (r) => o("matchCatalog"))
          }, "Match catalog instead", 8, To)) : E("", !0)
        ], 2)) : E("", !0)
      ], 8, Oo),
      c("div", Po, [
        x(u(N), {
          icon: "tabler:search",
          "aria-hidden": "true"
        }),
        Ce(c("input", {
          "onUpdate:modelValue": l[4] || (l[4] = (r) => s.value = r),
          type: "search",
          placeholder: "Search packages",
          "aria-label": "Search available packages"
        }, null, 512), [
          [Ye, s.value]
        ]),
        c("span", No, C(e.ready ? `${e.resultCount} available` : "Loading"), 1),
        s.value ? (p(), m("button", {
          key: 0,
          type: "button",
          "aria-label": "Clear package search",
          onClick: l[5] || (l[5] = (r) => s.value = "")
        }, [
          x(u(N), {
            icon: "tabler:x",
            "aria-hidden": "true"
          })
        ])) : E("", !0)
      ]),
      e.ready ? e.groups.length ? (p(), m("div", qo, [
        (p(!0), m(Y, null, Z(e.groups, (r) => (p(), m("section", {
          key: r.id,
          class: "obm-group"
        }, [
          c("div", zo, [
            x(u(N), {
              icon: r.private ? "tabler:lock" : r.id === "official" ? "tabler:rosette-discount-check" : "tabler:packages",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            c("h3", null, C(r.title), 1),
            c("span", null, C(r.modules.length), 1)
          ]),
          c("ul", Fo, [
            (p(!0), m(Y, null, Z(r.modules, (i) => (p(), m("li", {
              key: u(ee)(i),
              class: "obm-package-row",
              style: st({ "--module-accent": u(Dt)(i) })
            }, [
              c("div", Do, [
                x(u(N), {
                  icon: u(jt)(i),
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              c("div", jo, [
                c("div", Vo, [
                  c("strong", null, C(u(se)(i)), 1),
                  u(ve)(i) ? (p(), m("span", Ko, "private")) : E("", !0)
                ]),
                c("code", null, C(u(ee)(i)), 1),
                c("p", null, C(i.description || "No description provided."), 1)
              ]),
              c("button", {
                type: "button",
                class: ne(["kx-btn sm", e.isPicked(i) ? "kx-btn-soft" : "kx-btn-ghost"]),
                "aria-pressed": e.isPicked(i),
                "aria-label": `${e.isPicked(i) ? "Remove" : "Add"} ${u(se)(i)}`,
                disabled: e.disabled || e.pickedElsewhere(i),
                title: e.pickedElsewhere(i) ? "Chosen on another tab. Change it there." : void 0,
                onClick: (d) => o("toggle", i)
              }, [
                x(u(N), {
                  icon: e.isPicked(i) ? "tabler:check" : "tabler:plus",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                J(" " + C(e.pickedElsewhere(i) ? "Selected" : e.isPicked(i) ? "Added" : "Add"), 1)
              ], 10, Go)
            ], 4))), 128))
          ])
        ]))), 128))
      ])) : (p(), m("div", Uo, [
        c("div", Qo, [
          x(u(N), {
            icon: "tabler:package-off",
            "aria-hidden": "true"
          })
        ]),
        c("div", Ho, C(s.value ? "No packages match this search" : "Everything available is already installed"), 1),
        s.value ? (p(), m("p", Wo, "Try another name or clear the search.")) : E("", !0)
      ])) : (p(), m("div", Ro, [
        c("div", Bo, [
          x(u(N), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          l[8] || (l[8] = c("span", null, "Loading the Hub catalog", -1))
        ])
      ]))
    ]));
  }
}), Xo = { class: "obm-review-head" }, Jo = {
  class: "obm-review-summary",
  "aria-live": "polite"
}, Zo = ["aria-expanded", "aria-label"], es = ["aria-valuenow"], ts = {
  id: "obm-review-details",
  class: "obm-review-details"
}, ns = {
  key: 0,
  class: "obm-review-block",
  "aria-label": "Already included"
}, os = { class: "obm-review-included" }, ss = {
  key: 1,
  class: "obm-review-block",
  "aria-label": "Install progress"
}, as = { class: "obm-review-list" }, is = { class: "obm-review-name" }, ls = {
  key: 0,
  class: "obm-review-error"
}, rs = {
  key: 2,
  class: "obm-review-block",
  "aria-label": "Packages that will install"
}, cs = {
  key: 0,
  class: "obm-review-list"
}, ds = { class: "obm-review-name" }, us = {
  key: 1,
  class: "obm-review-empty"
}, fs = {
  key: 3,
  class: "obm-review-block is-missing",
  "aria-label": "Not available"
}, ps = { class: "obm-review-list" }, ms = { class: "obm-review-name" }, hs = {
  key: 4,
  class: "obm-review-block",
  "aria-label": "Required setup"
}, gs = {
  key: 0,
  class: "obm-review-error",
  role: "alert"
}, bs = {
  key: 1,
  class: "obm-review-list"
}, vs = { class: "obm-review-name" }, ws = ["disabled"], ys = {
  key: 5,
  class: "obm-review-note"
}, ks = {
  key: 6,
  class: "obm-review-note is-warn",
  role: "status"
}, Cs = ["disabled"], $s = {
  key: 1,
  class: "obm-review-foot"
}, Ss = /* @__PURE__ */ Ae({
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
    const t = e, s = n, o = O(!1), a = $(() => t.rows.filter((g) => g.availability !== "unavailable")), l = $(() => t.rows.filter((g) => g.availability === "unavailable")), r = $(() => t.total ? Math.round(t.completed / t.total * 100) : 0), i = $(() => t.running || t.total ? `${t.completed} of ${t.total} installed` : a.value.length ? `${a.value.length} package${a.value.length === 1 ? "" : "s"} will install` : "Nothing new to install"), d = {
      pending: "tabler:clock",
      installing: "tabler:loader-2",
      installed: "tabler:circle-check-filled",
      failed: "tabler:alert-circle"
    }, f = {
      pending: "Waiting",
      installing: "Installing",
      installed: "Installed",
      failed: "Failed"
    };
    return (g, b) => (p(), m("aside", {
      class: ne(["obm-review", { "is-expanded": o.value }]),
      "aria-labelledby": "obm-review-title"
    }, [
      c("div", Xo, [
        b[3] || (b[3] = c("h2", { id: "obm-review-title" }, "Your setup", -1)),
        c("span", Jo, C(i.value), 1),
        c("button", {
          type: "button",
          class: "obm-review-toggle kx-iconbtn sm",
          "aria-expanded": o.value,
          "aria-controls": "obm-review-details",
          "aria-label": o.value ? "Hide setup details" : "Show setup details",
          onClick: b[0] || (b[0] = (h) => o.value = !o.value)
        }, [
          x(u(N), {
            icon: o.value ? "tabler:chevron-down" : "tabler:chevron-up",
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ], 8, Zo)
      ]),
      e.running || e.total ? (p(), m("div", {
        key: 0,
        class: "obm-review-progress",
        role: "progressbar",
        "aria-label": "Package installation progress",
        "aria-valuemin": "0",
        "aria-valuemax": "100",
        "aria-valuenow": r.value
      }, [
        c("span", {
          style: st({ width: `${r.value}%` })
        }, null, 4)
      ], 8, es)) : E("", !0),
      c("div", ts, [
        e.included.length ? (p(), m("section", ns, [
          b[4] || (b[4] = c("h3", null, "Already included", -1)),
          c("p", os, C(e.included.join(", ")), 1)
        ])) : E("", !0),
        e.ledger.length ? (p(), m("section", ss, [
          c("h3", null, C(e.running ? "Installing" : "Install results"), 1),
          c("ul", as, [
            (p(!0), m(Y, null, Z(e.ledger, (h) => (p(), m("li", {
              key: h.component,
              class: ne(`is-${h.status}`)
            }, [
              x(u(N), {
                icon: d[h.status],
                class: ne({ spin: h.status === "installing" }),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              c("span", is, [
                J(C(h.label) + " ", 1),
                h.message ? (p(), m("small", ls, C(h.message), 1)) : E("", !0)
              ]),
              c("em", null, C(f[h.status]), 1)
            ], 2))), 128))
          ])
        ])) : (p(), m("section", rs, [
          b[5] || (b[5] = c("h3", null, "Will install", -1)),
          a.value.length ? (p(), m("ul", cs, [
            (p(!0), m(Y, null, Z(a.value, (h) => (p(), m("li", {
              key: h.component
            }, [
              x(u(N), {
                icon: "tabler:package",
                "aria-hidden": "true"
              }),
              c("span", ds, C(h.label), 1)
            ]))), 128))
          ])) : (p(), m("p", us, "Pick an offer, an app or a package."))
        ])),
        l.value.length ? (p(), m("section", fs, [
          b[6] || (b[6] = c("h3", null, "Not found in the Hub catalog", -1)),
          c("ul", ps, [
            (p(!0), m(Y, null, Z(l.value, (h) => (p(), m("li", {
              key: h.component
            }, [
              x(u(N), {
                icon: "tabler:alert-triangle",
                "aria-hidden": "true"
              }),
              c("span", ms, [
                J(C(h.label), 1),
                c("small", null, C(h.component) + " will not install", 1)
              ])
            ]))), 128))
          ])
        ])) : E("", !0),
        e.setups.length || e.setupError ? (p(), m("section", hs, [
          b[7] || (b[7] = c("h3", null, "Required setup", -1)),
          e.setupError ? (p(), m("p", gs, C(e.setupError), 1)) : E("", !0),
          e.setups.length ? (p(), m("ul", bs, [
            (p(!0), m(Y, null, Z(e.setups, (h) => (p(), m("li", {
              key: h.requirement
            }, [
              x(u(N), {
                icon: e.finishingSetups ? "tabler:loader-2" : "tabler:settings",
                class: ne({ spin: e.finishingSetups }),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              c("span", vs, [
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
            x(u(N), {
              icon: e.finishingSetups ? "tabler:loader-2" : "tabler:player-play",
              class: ne({ spin: e.finishingSetups }),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"]),
            J(" " + C(e.finishingSetups ? "Running setup" : "Finish setup"), 1)
          ], 8, ws)) : E("", !0)
        ])) : E("", !0),
        e.checking ? (p(), m("p", ys, [
          x(u(N), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          b[8] || (b[8] = J(" Checking the Hub catalog ", -1))
        ])) : E("", !0),
        e.notice ? (p(), m("p", ks, C(e.notice), 1)) : E("", !0)
      ]),
      c("button", {
        type: "button",
        class: "obm-review-action kx-btn kx-btn-primary",
        disabled: e.action.disabled,
        onClick: b[2] || (b[2] = (h) => s("action"))
      }, [
        x(u(N), {
          icon: e.action.icon,
          class: ne({ spin: e.running }),
          "aria-hidden": "true"
        }, null, 8, ["icon", "class"]),
        J(" " + C(e.action.label), 1)
      ], 8, Cs),
      a.value.length && !e.total ? (p(), m("p", $s, "Nothing installs until you confirm.")) : E("", !0)
    ], 2));
  }
}), As = { class: "obm" }, Ls = {
  key: 0,
  class: "kx-notice error",
  role: "alert"
}, xs = {
  key: 1,
  class: "kx-notice info"
}, Is = { class: "obm-layout" }, Ms = { class: "obm-main" }, Os = {
  id: "obm-panel-offers",
  role: "tabpanel",
  "aria-label": "What you want to do",
  class: "obm-panel"
}, Es = {
  key: 0,
  class: "obm-offers",
  "aria-hidden": "true"
}, _s = {
  key: 1,
  class: "obm-offers",
  "aria-label": "Offers"
}, Ts = {
  id: "obm-panel-connections",
  role: "tabpanel",
  "aria-label": "Connect apps",
  class: "obm-panel"
}, Ps = {
  id: "obm-panel-browse",
  role: "tabpanel",
  "aria-label": "Browse everything",
  class: "obm-panel"
}, Ns = { class: "obm-foot" }, Rs = ["disabled"], js = /* @__PURE__ */ Ae({
  __name: "OnboardRecommendations",
  setup(e) {
    const n = Ht(), t = Kt(je), s = O(""), o = O(""), a = O("offers"), l = O(lt()), r = En({ hub: t, prompt: s, browseQuery: o }), {
      profilesLoading: i,
      profileError: d,
      error: f,
      catalogReady: g,
      catalogError: b,
      profiles: h,
      installed: w,
      installedState: I,
      installedCount: X,
      tokens: oe,
      selectableCandidates: ie,
      catalogGroups: le,
      matchingGroups: T,
      browseGroups: B,
      browseResultCount: D,
      workspaceComponents: j,
      apiMessage: A,
      candidateKey: M,
      candidateById: R,
      queuedLabel: z,
      availability: _,
      mergeCandidates: V,
      loadInstalled: H,
      load: me,
      whenCatalogReady: re
    } = r, U = Pn(n), ae = U.capabilities, ce = $(() => h.value.filter((y) => y.placement === "offer")), ue = $(() => h.value.filter((y) => y.placement === "connection")), we = $(() => h.value.filter((y) => y.placement === "included")), he = $(() => ue.value.reduce((y, P) => y + P.packages.length, 0)), ge = $(() => on(h.value, l.value, I.value, ae.value)), ye = $(() => ge.value.map((y) => ({
      component: y.component,
      label: y.title || z(y.component),
      availability: _(y.component)
    }))), _e = $(() => new Map(ge.value.map((y) => [y.component.toLowerCase(), y.parameters]))), Te = ln({
      hub: t,
      installed: w,
      installedCount: X,
      error: f,
      selectableCandidates: () => ie.value,
      candidateKey: M,
      candidateById: R,
      queuedLabel: z,
      profileParameters: (y) => _e.value.get(y.toLowerCase()),
      loadInstalled: H,
      apiMessage: A
    }), { queue: ke, advancing: te, queueCompleted: Pe, queueTotal: Le, queueLedger: v, resetRunProgress: k, startQueue: S } = Te, L = Nn(t, A), { pending: K, finishing: Ne, setupError: Re, runnable: Be, finishSetups: ht } = L, Ue = _n({
      hub: t,
      emit: n,
      prompt: s,
      tokens: oe,
      catalogGroups: le,
      matchingGroups: T,
      workspaceComponents: j,
      mergeCandidates: V,
      addQueued: (y) => be(tn(l.value, y.map(kt))),
      apiMessage: A,
      error: f
    }), { searching: gt, recommendationNotice: bt, recommend: vt, matchCatalog: wt } = Ue, Qe = $(() => v.value.some((y) => y.status === "failed")), qe = $(() => ke.value.length > 0), yt = $(() => {
      if (te.value) return { label: "Installing…", icon: "tabler:loader-2", disabled: !0 };
      if (qe.value && Qe.value) return { label: "Retry failed", icon: "tabler:refresh", disabled: !1 };
      if (qe.value) {
        const y = ke.value.length;
        return { label: `Install ${y} package${y === 1 ? "" : "s"}`, icon: "tabler:download", disabled: !1 };
      }
      return { label: "Continue", icon: "tabler:arrow-right", disabled: i.value };
    });
    function kt(y) {
      const P = R(y);
      return P ? ee(P).trim() : y;
    }
    function xe() {
      te.value || (ke.value = ye.value.filter((y) => y.availability !== "unavailable").map((y) => y.component));
    }
    function be(y) {
      te.value || (l.value = y, k(), xe());
    }
    _t(ye, () => {
      !te.value && !Le.value && xe();
    });
    async function Ct() {
      te.value || (await re(), Qe.value || xe(), await S(), await L.refreshSetups());
    }
    function $t() {
      const y = sn(h.value, l.value);
      n("done", {
        status: X.value === 0 && y.length === 0 ? "skipped" : "completed",
        installed_count: X.value,
        ...y.length === 1 ? { profile: y[0] } : {},
        ...y.length ? { profiles: y } : {}
      });
    }
    function St() {
      qe.value ? Ct() : $t();
    }
    function He(y) {
      const P = M(y);
      return ge.value.find((q) => q.component.toLowerCase() === P)?.source ?? null;
    }
    function At(y) {
      return He(y) !== null;
    }
    function Lt(y) {
      const P = He(y);
      return P !== null && P !== "extra";
    }
    async function xt() {
      await me(), l.value = Wt(h.value), xe(), U.request(ce.value.flatMap((y) => y.addons.flatMap((P) => P.needsModel ? [P.needsModel] : [])));
    }
    return Tt(() => {
      xt(), L.refreshSetups();
    }), Pt(() => {
      Ue.abort(), U.abort();
    }), (y, P) => (p(), m("div", As, [
      u(f) ? (p(), m("div", Ls, [
        x(u(N), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        c("span", null, C(u(f)), 1)
      ])) : E("", !0),
      u(d) ? (p(), m("div", xs, [
        x(u(N), {
          icon: "tabler:info-circle",
          "aria-hidden": "true"
        }),
        c("span", null, C(u(d)), 1)
      ])) : E("", !0),
      c("div", Is, [
        c("div", Ms, [
          x(Vt, {
            value: a.value,
            label: "Ways to choose modules",
            items: [
              { value: "offers", label: "What you want to do", count: ce.value.length, controls: "obm-panel-offers" },
              { value: "connections", label: "Connect apps", count: he.value, controls: "obm-panel-connections" },
              { value: "browse", label: "Browse everything", controls: "obm-panel-browse" }
            ],
            "onUpdate:value": P[0] || (P[0] = (q) => a.value = q)
          }, null, 8, ["value", "items"]),
          Ce(c("div", Os, [
            u(i) ? (p(), m("ul", Es, [
              (p(), m(Y, null, Z(4, (q) => c("li", {
                key: q,
                class: "obm-offer is-skeleton km-skel"
              })), 64))
            ])) : (p(), m("ul", _s, [
              (p(!0), m(Y, null, Z(ce.value, (q) => (p(), Nt(go, {
                key: q.id,
                profile: q,
                selection: l.value,
                installed: u(I),
                capabilities: u(ae),
                disabled: u(te),
                onToggle: (Ie) => be(u(Yt)(l.value, q.id)),
                onAddon: (Ie) => be(u(Xt)(l.value, q.id, Ie)),
                onChoose: (Ie, It) => be(u(Jt)(l.value, q.id, Ie, It))
              }, null, 8, ["profile", "selection", "installed", "capabilities", "disabled", "onToggle", "onAddon", "onChoose"]))), 128))
            ]))
          ], 512), [
            [ze, a.value === "offers"]
          ]),
          Ce(c("div", Ts, [
            x(Io, {
              profiles: ue.value,
              selection: l.value,
              installed: u(I),
              disabled: u(te),
              onToggle: P[1] || (P[1] = (q) => be(u(Zt)(l.value, q)))
            }, null, 8, ["profiles", "selection", "installed", "disabled"])
          ], 512), [
            [ze, a.value === "connections"]
          ]),
          Ce(c("div", Ps, [
            x(Yo, {
              prompt: s.value,
              "onUpdate:prompt": P[2] || (P[2] = (q) => s.value = q),
              query: o.value,
              "onUpdate:query": P[3] || (P[3] = (q) => o.value = q),
              groups: u(B),
              "result-count": u(D),
              ready: u(g),
              searching: u(gt),
              "can-recommend": u(oe).length > 0,
              notice: u(bt),
              disabled: u(te),
              "is-picked": At,
              "picked-elsewhere": Lt,
              onRecommend: u(vt),
              onMatchCatalog: u(wt),
              onToggle: P[4] || (P[4] = (q) => be(u(en)(l.value, u(ee)(q))))
            }, null, 8, ["prompt", "query", "groups", "result-count", "ready", "searching", "can-recommend", "notice", "disabled", "onRecommend", "onMatchCatalog"])
          ], 512), [
            [ze, a.value === "browse"]
          ]),
          c("div", Ns, [
            c("button", {
              type: "button",
              class: "obm-back",
              disabled: u(te),
              onClick: P[5] || (P[5] = (q) => u(n)("back", void 0))
            }, "‹ Back", 8, Rs)
          ])
        ]),
        x(Ss, {
          included: we.value.map((q) => q.title),
          rows: ye.value,
          checking: !u(g),
          notice: u(b),
          running: u(te),
          ledger: u(v),
          completed: u(Pe),
          total: u(Le),
          action: yt.value,
          setups: u(K),
          "setup-error": u(Re),
          "finishing-setups": u(Ne),
          "can-finish-setups": u(Be).length > 0,
          onAction: St,
          onFinishSetups: u(ht)
        }, null, 8, ["included", "rows", "checking", "notice", "running", "ledger", "completed", "total", "action", "setups", "setup-error", "finishing-setups", "can-finish-setups", "onFinishSetups"])
      ])
    ]));
  }
});
export {
  js as default
};
//# sourceMappingURL=OnboardRecommendations-BxASJ6s7.js.map
