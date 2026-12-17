import { ref as _, computed as $, openBlock as p, createElementBlock as m, mergeProps as Me, createElementVNode as c, renderSlot as xt, defineComponent as Ae, normalizeClass as ne, createVNode as x, unref as u, toDisplayString as C, createCommentVNode as O, createTextVNode as J, Fragment as Y, renderList as Z, useModel as He, withDirectives as Ce, withKeys as It, withModifiers as Mt, vModelText as We, normalizeStyle as ot, mergeModels as Ye, watch as _t, onMounted as Ot, onBeforeUnmount as Tt, createBlock as Pt, vShow as ze } from "vue";
import { Icon as E } from "@iconify/vue";
import { api as je } from "@wippy-fe/proxy";
import { E as Et, g as Nt, i as Rt, G as st, a as ee, j as de, m as be, b as se, z as at, H as Bt, s as qt, x as zt, w as Ft, _ as Dt, y as jt } from "./SystemTabs.vue_vue_type_script_setup_true_lang-CM_lWZVs.js";
import { A as Vt, B as Kt, f as Gt } from "./wc-runtime-D9o8nEJ7.js";
const Ut = () => Vt(), Q = (e) => e.trim().toLowerCase();
function Ge(e, n) {
  return e.includes(n) ? e.filter((t) => t !== n) : [...e, n];
}
function it() {
  return { offers: [], addons: {}, choices: {}, connections: [], extras: [] };
}
function Qt(e) {
  return {
    ...it(),
    offers: e.filter((n) => n.placement === "offer" && n.selected).map((n) => n.id)
  };
}
function Ht(e, n) {
  return { ...e, offers: Ge(e.offers, n) };
}
function Wt(e, n, t) {
  return {
    ...e,
    addons: { ...e.addons, [n]: Ge(e.addons[n] || [], Q(t)) }
  };
}
function Yt(e, n, t, s) {
  const o = { ...e.choices[n] || {} };
  return s ? o[t] = Q(s) : delete o[t], { ...e, choices: { ...e.choices, [n]: o } };
}
function Xt(e, n) {
  return { ...e, connections: Ge(e.connections, Q(n)) };
}
function Jt(e, n) {
  const t = n.trim(), s = e.extras.some((o) => Q(o) === Q(t));
  return {
    ...e,
    extras: s ? e.extras.filter((o) => Q(o) !== Q(t)) : [...e.extras, t]
  };
}
function Zt(e, n) {
  const t = [...e.extras], s = new Set(t.map(Q));
  for (const o of n) {
    const a = o.trim();
    !a || s.has(Q(a)) || (s.add(Q(a)), t.push(a));
  }
  return { ...e, extras: t };
}
function lt(e, n) {
  if (!e.needsModel || n[e.needsModel] === !0) return { available: !0 };
  const t = n[e.needsModel], s = t === void 0 ? "checking" : t === null ? "unchecked" : "missing";
  return { available: !1, capability: e.needsModel, reason: s };
}
function rt(e, n, t) {
  return (e.addons[n] || []).includes(Q(t));
}
function Ve(e, n, t) {
  return e.choices[n]?.[t] || null;
}
function Oe(e, n) {
  return e.known && e.keys.has(Q(n));
}
function en(e, n, t) {
  return e.packages.length && e.packages.every((s) => Oe(t, s.component)) ? "installed" : n.offers.includes(e.id) ? "selected" : "add";
}
function tn(e, n, t, s) {
  const o = [], a = /* @__PURE__ */ new Set(), l = (i) => {
    const d = Q(i.component);
    !d || a.has(d) || Oe(t, i.component) || (a.add(d), o.push(i));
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
        rt(n, i.id, d.component) && lt(d, s).available && l(r(d, "addon", i.id));
      for (const d of i.chooseOne) {
        const f = Ve(n, i.id, d.id), h = d.options.find((b) => Q(b.component) === f);
        h && l(r(h, "choice", i.id));
      }
    }
  for (const i of e)
    if (i.placement === "connection")
      for (const d of i.packages)
        n.connections.includes(Q(d.component)) && l(r(d, "connection", i.id));
  for (const i of n.extras) l({ component: i, source: "extra" });
  return o;
}
function nn(e, n) {
  return e.filter((t) => t.placement === "offer" && n.offers.includes(t.id) || t.placement === "connection" && t.packages.some((s) => n.connections.includes(Q(s.component)))).map((t) => t.id);
}
function on(e) {
  return new Set(e.filter((n) => n.placement === "administrator").flatMap((n) => n.packages.map((t) => Q(t.component))));
}
function sn({ hub: e, installed: n, installedCount: t, error: s, selectableCandidates: o, candidateKey: a, candidateById: l, queuedLabel: r, profileParameters: i, loadInstalled: d, apiMessage: f }) {
  const h = _([]), b = _(!1), g = _(0), y = _(0), I = _([]), X = /* @__PURE__ */ new Map();
  function oe(A) {
    return h.value.some((M) => M.toLowerCase() === a(A));
  }
  function ie(A) {
    const M = ee(A).trim(), N = M.toLowerCase();
    !M || !l(M) || b.value || (h.value = oe(A) ? h.value.filter((z) => z.toLowerCase() !== N) : [...h.value, M], P());
  }
  function le(A) {
    const M = [...h.value], N = new Set(M.map((z) => z.toLowerCase()));
    for (const z of A) {
      const T = l(z);
      if (!T) continue;
      const V = ee(T).trim(), H = V.toLowerCase();
      !V || N.has(H) || (N.add(H), M.push(V));
    }
    h.value = M, P();
  }
  function P() {
    g.value = 0, y.value = 0, I.value = [];
  }
  function R(A, M, N) {
    const z = A.toLowerCase();
    I.value = I.value.map((T) => T.component.toLowerCase() === z ? { ...T, status: M, message: N } : T);
  }
  function D() {
    I.value.length && (I.value = I.value.map((A) => n.value.has(A.component.toLowerCase()) && !X.has(A.component.toLowerCase()) ? { ...A, status: "installed" } : A), g.value = I.value.filter((A) => A.status === "installed").length);
  }
  async function j() {
    if (b.value || !h.value.length) return;
    b.value = !0, s.value = "";
    try {
      if (await d(), D(), A(), !h.value.length) return;
      (!y.value || !I.value.length) && (g.value = 0, y.value = h.value.length, I.value = h.value.map((T) => ({
        component: T,
        label: r(T),
        status: "pending"
      })));
      const M = [...h.value], N = [];
      let z = !1;
      h.value = [];
      for (const T of M) {
        R(T, "installing");
        try {
          const V = T.toLowerCase();
          let H = X.get(V);
          if (!n.value.has(V) || !H) {
            const me = i(T), re = {
              component: T,
              migration_policy: "up",
              ...me?.length ? { parameters: me } : {}
            }, U = Date.now() + 15e3;
            for (; !(await e.securityProjectionStatus()).current; ) {
              const ue = U - Date.now();
              if (ue <= 0) throw new Error("Security permissions do not become current after installation.");
              await new Promise((ve) => setTimeout(ve, Math.min(250, ue)));
            }
            const ae = await e.planInstall(re);
            H = Et(ae.requirements || []);
            const ce = Nt(ae);
            if (ce) throw new Error(ce);
            H.length && X.set(V, H), await Rt(e, ae);
          }
          await st(e, H), X.delete(V);
        } catch (V) {
          const H = f(V, "Install failed.");
          R(T, "failed", H), N.push(T);
          continue;
        }
        R(T, "installed"), t.value++, g.value++, window.dispatchEvent(new CustomEvent("kickside:modules-changed")), window.dispatchEvent(new CustomEvent("kickside:nav-changed"));
        try {
          await d(), D();
        } catch {
          z = !0;
        }
      }
      h.value = N, N.length ? s.value = `${N.length} package${N.length === 1 ? "" : "s"} could not be installed. Review the failed item${N.length === 1 ? "" : "s"} below and retry.` : z && (s.value = "Packages were installed, but the installed-module list could not be refreshed. Refresh the page before continuing.");
    } catch (M) {
      s.value = f(M, "Could not refresh installed modules before starting the queue.");
    } finally {
      b.value = !1;
    }
    function A() {
      const M = new Set(o().map(a));
      h.value = h.value.filter((N, z, T) => {
        const V = N.toLowerCase();
        return (M.has(V) || X.has(V)) && T.findIndex((H) => H.toLowerCase() === V) === z;
      });
    }
  }
  return { queue: h, advancing: b, queueCompleted: g, queueTotal: y, queueLedger: I, toggleQueued: ie, addQueued: le, isQueued: oe, resetRunProgress: P, setLedgerStatus: R, reconcileLedgerWithInstalled: D, startQueue: j };
}
const an = [
  { id: "connections", label: "Connect services", terms: ["connection", "integration", "oauth", "provider"] },
  { id: "automation", label: "Build automations", terms: ["automation", "workflow", "sync", "webhook"] },
  { id: "knowledge", label: "Give agents knowledge", terms: ["knowledge", "documents", "search", "memory"] },
  { id: "analysis", label: "Analyze data", terms: ["analysis", "data", "statistics", "reporting"] },
  { id: "crm", label: "Manage customer data", terms: ["crm", "contacts", "customers", "sales"] },
  { id: "agents", label: "Add agent capabilities", terms: ["agents", "tools", "skills", "mcp"] }
], Xe = "kickside", ln = 60, ct = 100, rn = 240, cn = 8, dn = 48, un = 80, fn = /* @__PURE__ */ new Set([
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
function pn(e) {
  return e.slice(0, ln).map((n) => ({
    component: ee(n).trim(),
    title: $e(se(n), ct),
    description: $e(n.description, rn),
    keywords: (n.keywords || []).slice(0, cn).map((t) => $e(String(t), dn)).filter(Boolean)
  })).filter((n) => n.component);
}
function mn(e, n, t) {
  const s = /* @__PURE__ */ new Map();
  for (const r of t) {
    const i = $e(se(r), ct);
    if (i)
      for (const d of de(r)) s.has(d) || s.set(d, i);
  }
  const o = /* @__PURE__ */ new Map(), a = (r, i, d) => {
    const f = F(r), h = f.toLowerCase();
    if (!f) return;
    const b = s.get(h), g = $e(i, 48), y = o.get(h);
    o.set(h, {
      component: f,
      ...b && b.toLowerCase() !== h || y?.title ? { title: b || y?.title } : {},
      ...g || y?.version ? { version: g || y?.version } : {},
      relationship: d === "root" || y?.relationship === "root" ? "root" : "transitive"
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
  return Array.from(o.values()).sort((r, i) => +(r.relationship === "transitive") - +(i.relationship === "transitive") || W(r.component, i.component)).slice(0, un);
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
function Je(e, n) {
  const t = /* @__PURE__ */ new Set();
  for (const o of e.toLowerCase().match(/[a-z0-9][a-z0-9_-]{2,}/g) || [])
    fn.has(o) || t.add(o);
  const s = new Set(Array.from(n, (o) => String(o)));
  for (const o of an)
    if (s.has(o.id))
      for (const a of o.terms) t.add(a);
  return Array.from(t);
}
function gn(e) {
  return {
    component: ee(e).toLowerCase(),
    title: se(e).toLowerCase(),
    description: F(e.description).toLowerCase(),
    keywords: new Set((e.keywords || []).map((n) => String(n).trim().toLowerCase()).filter(Boolean))
  };
}
function hn(e, n) {
  if (n.length === 0) return 1;
  const t = gn(e);
  let s = 0;
  for (const o of n)
    t.keywords.has(o) && (s += 40), t.component.split(/[^a-z0-9]+/).includes(o) ? s += 28 : t.component.includes(o) && (s += 12), t.title.split(/[^a-z0-9]+/).includes(o) ? s += 24 : t.title.includes(o) && (s += 10), t.description.includes(o) && (s += 5);
  return s;
}
function bn(e, n = []) {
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
function vn(e, n) {
  const t = /* @__PURE__ */ new Map(), s = e.slice().sort((o, a) => {
    const l = de(o)[0] || "", r = de(a)[0] || "";
    return W(l, r) || Number(be(a)) - Number(be(o)) || W(Se(o), Se(a)) || W(se(o), se(a)) || W(F(o.description), F(a.description)) || W((o.keywords || []).map(String).sort(W).join("\0"), (a.keywords || []).map(String).sort(W).join("\0")) || _e(a.total_downloads) - _e(o.total_downloads) || W(F(o.type), F(a.type)) || W(F(o.latest_version), F(a.latest_version)) || W(F(o.id), F(a.id));
  });
  for (const o of s) {
    if (!at(o) || Bt(o)) continue;
    const a = de(o), l = a[0];
    !l || a.some((r) => n.has(r)) || t.has(l) || t.set(l, o);
  }
  return Array.from(t.values());
}
function Ze(e, n, t = 5) {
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
function yn(e, n = 3) {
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
  return e.map((t) => ({ module: t, score: hn(t, n) })).filter((t) => n.length === 0 || t.score > 0).sort((t, s) => s.score - t.score || _e(s.module.total_downloads) - _e(t.module.total_downloads) || W(se(t.module), se(s.module)) || W(ee(t.module), ee(s.module))).map((t) => t.module);
}
function _e(e) {
  const n = Number(e);
  return Number.isFinite(n) ? n : 0;
}
function De(e, n, t) {
  const s = e.filter((d) => !be(d)), o = Fe(
    s.filter((d) => Se(d).toLowerCase() === Xe),
    n
  ), a = [];
  o.length && a.push({ id: "official", title: "Recommended by KickSide", modules: o, private: !1 });
  const l = /* @__PURE__ */ new Map(), r = t.slice().sort((d, f) => W(F(d.name), F(f.name)) || W(F(d.display_name), F(f.display_name)));
  for (const d of r) {
    const f = F(d.name).toLowerCase();
    f && !l.has(f) && l.set(f, d);
  }
  for (const [d, f] of Array.from(l.entries()).sort(([h], [b]) => W(h, b))) {
    const h = Fe(
      e.filter((b) => be(b) && Se(b).toLowerCase() === d),
      n
    );
    h.length && a.push({
      id: `private:${d}`,
      title: `Private modules from ${F(f.display_name) || F(f.name)}`,
      modules: h,
      private: !0
    });
  }
  const i = Fe(
    s.filter((d) => Se(d).toLowerCase() !== Xe),
    n
  );
  return i.length && a.push({ id: "community", title: "Other available modules", modules: i, private: !1 }), a;
}
const dt = "kickside.hub:onboarding_profile", wn = /^[a-z0-9][a-z0-9._-]*\/[a-z0-9][a-z0-9._-]*$/i, ut = /^[a-z0-9][a-z0-9._-]*$/i, kn = /* @__PURE__ */ new Set(["offer", "included", "connection", "administrator"]);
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
function Cn(e) {
  const n = pe(e);
  return { ...pe(n.data), ...n };
}
function $n(e) {
  if (typeof e == "boolean") return e;
  if (typeof e == "number") return Number.isFinite(e) ? e : null;
  if (Array.isArray(e)) return e;
  if (e && typeof e == "object") return pe(e);
  const n = G(e, 500);
  return n || null;
}
function Sn(e) {
  if (!Array.isArray(e)) return [];
  const n = [], t = /* @__PURE__ */ new Set();
  for (const s of e) {
    const o = pe(s), a = G(o.name, 200), l = $n(o.value);
    !a || l === null || t.has(a) || (t.add(a), n.push({ name: a, value: l }));
  }
  return n;
}
function An(e) {
  const n = typeof e == "string" ? { component: e } : pe(e), t = G(n.component, 200);
  if (!wn.test(t)) return null;
  const s = G(n.title, 100), o = G(n.description, 200), a = G(n.needs_model, 40), l = Sn(n.parameters);
  return {
    component: t,
    ...s ? { title: s } : {},
    ...o ? { description: o } : {},
    ...l.length ? { parameters: l } : {},
    ...ut.test(a) ? { needsModel: a } : {}
  };
}
function Ke(e, n) {
  if (!Array.isArray(e)) return [];
  const t = [];
  for (const s of e) {
    const o = An(s), a = o?.component.toLowerCase();
    !o || !a || n.has(a) || (n.add(a), t.push(o));
  }
  return t;
}
function ft(e) {
  return e.map(({ needsModel: n, ...t }) => t);
}
function Ln(e, n) {
  if (!Array.isArray(e)) return [];
  const t = [], s = /* @__PURE__ */ new Set();
  for (const o of e) {
    const a = pe(o), l = G(a.id, 80), r = G(a.title, 100);
    if (!ut.test(l) || !r || s.has(l)) continue;
    const i = ft(Ke(a.options, n));
    i.length < 2 || (s.add(l), t.push({ id: l, title: r, description: G(a.description, 200), options: i }));
  }
  return t;
}
function xn(e) {
  if (G(e.within, 80)) return "within";
  const n = G(e.placement, 40);
  return kn.has(n) ? n : "offer";
}
function et(e) {
  return [...e.packages, ...e.addons, ...e.chooseOne.flatMap((t) => t.options)].map((t) => `${t.component}\0${t.title || ""}\0${JSON.stringify(t.parameters || [])}`).join("");
}
function In(e) {
  if (!Array.isArray(e)) return [];
  const n = [];
  for (const s of e) {
    const o = Cn(s), a = pe(o.meta);
    if (a.type !== dt || a.private === !0 || o.enabled === !1) continue;
    const l = G(o.profile, 80) || G(o.key, 80) || G(o.id, 160), r = G(o.title, 100);
    if (!l || !r) continue;
    const i = xn(o), d = /* @__PURE__ */ new Set(), f = ft(Ke(o.packages, d)), h = i === "offer", b = G(o.within, 80);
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
      selected: h && o.selected === !0,
      publicOnly: o.public_only === !0,
      packages: f,
      addons: h ? Ke(o.addons, d) : [],
      chooseOne: h ? Ln(o.choose_one, d) : []
    });
  }
  n.sort((s, o) => fe(s.id, o.id) || s.order - o.order || fe(s.title, o.title) || fe(s.description, o.description) || fe(s.placement, o.placement) || Number(o.selected) - Number(s.selected) || fe(et(s), et(o)));
  const t = /* @__PURE__ */ new Map();
  for (const s of n) {
    const o = s.id.toLowerCase();
    t.has(o) || t.set(o, s);
  }
  return Array.from(t.values()).sort((s, o) => s.order - o.order || fe(s.title, o.title) || fe(s.id, o.id));
}
function tt(e) {
  return [...e.packages, ...e.addons, ...e.chooseOne.flatMap((n) => n.options)];
}
const nt = 100;
function Mn({ hub: e, prompt: n, browseQuery: t }) {
  const s = _(!0), o = _(""), a = _(""), l = _(!1), r = _(""), i = _(!1), d = _([]), f = _([]), h = _(/* @__PURE__ */ new Set()), b = _([]), g = _([]), y = _([]), I = _(0);
  let X = Promise.resolve();
  const oe = $(() => Je(n.value, /* @__PURE__ */ new Set())), ie = $(() => Je(t.value, /* @__PURE__ */ new Set())), le = $(() => on(d.value)), P = $(() => {
    const v = /* @__PURE__ */ new Map();
    for (const w of d.value)
      if (w.placement !== "administrator")
        for (const S of tt(w)) {
          const L = S.component.toLowerCase();
          v.set(L, v.get(L) || !1 || w.publicOnly);
        }
    return v;
  }), R = $(() => vn(f.value, h.value).filter((v) => !le.value.has(U(v)))), D = $(() => new Set(R.value.map(U))), j = $(() => new Set(f.value.filter((v) => v.visibility === "public" && !be(v) && at(v) && (!v.status || v.status === "published") && !!v.latest_version).map(U))), A = $(() => f.value.filter((v) => {
    const w = U(v);
    return le.value.has(w) ? !1 : P.value.has(w) ? !P.value.get(w) || j.value.has(w) : D.value.has(w);
  })), M = $(() => new Set(A.value.map(U))), N = $(() => De(R.value, [], y.value)), z = $(() => De(R.value, oe.value, y.value)), T = $(() => De(R.value, ie.value, y.value)), V = $(() => T.value.reduce((v, w) => v + w.modules.length, 0)), H = $(() => mn(
    b.value,
    g.value,
    f.value
  )), me = $(() => ({ known: i.value, keys: h.value }));
  function re(v, w) {
    const S = v?.response?.data;
    return typeof S?.error == "string" && S.error ? S.error : v instanceof Error && v.message ? v.message : w;
  }
  function U(v) {
    return ee(v).toLowerCase();
  }
  function ae(v) {
    const w = v.toLowerCase();
    return A.value.find((S) => U(S) === w) || null;
  }
  function ce(v) {
    const w = v.toLowerCase();
    for (const S of d.value) {
      const L = tt(S).find((K) => K.component.toLowerCase() === w);
      if (L?.title) return L.title;
    }
    return "";
  }
  function ue(v) {
    const w = ce(v);
    if (w) return w;
    const S = ae(v);
    return S ? se(S) : v.split("/").pop() || v;
  }
  function ve(v) {
    const w = v.toLowerCase();
    return i.value && h.value.has(w) ? "available" : l.value ? M.value.has(w) ? "available" : "unavailable" : "checking";
  }
  function ge(v) {
    const w = new Map(f.value.map((S) => [U(S), S]));
    for (const S of v) {
      const L = U(S);
      L && !w.has(L) && w.set(L, S);
    }
    f.value = Array.from(w.values());
  }
  async function ye() {
    const v = await e.listDependencies({ includeEntries: !1, includeMigrations: !1 });
    b.value = v.dependencies || [], g.value = v.modules || [], h.value = bn(
      v.dependencies || [],
      v.modules || []
    ), i.value = !0;
  }
  async function we() {
    const v = [];
    for (let w = 0; ; w += nt) {
      const { data: S } = await je.get("/api/v1/keeper/registry/entries", {
        params: { kind: "registry.entry", "meta.type": dt, limit: nt, offset: w }
      });
      for (const L of Array.isArray(S?.entries) ? S.entries : []) {
        const K = L && typeof L == "object" ? L.id : void 0;
        typeof K == "string" && K && v.push(K);
      }
      if (S?.has_more !== !0) return v;
    }
  }
  async function Te() {
    try {
      const v = await we(), w = [], S = await Promise.all(v.map(async (L) => {
        try {
          const { data: K } = await je.get("/api/v1/keeper/registry/entry", { params: { id: L } });
          if (K?.entry) return K.entry;
        } catch {
        }
        return w.push(L), null;
      }));
      d.value = In(S.filter(Boolean)), w.length ? o.value = `Some setup offers could not be read: ${w.sort().join(", ")}.` : o.value = d.value.length ? "" : "No setup offers are declared. You can still browse the catalog.";
    } catch (v) {
      d.value = [], o.value = re(v, "Setup offers could not be loaded. You can still browse the catalog.");
    }
  }
  async function Pe(v) {
    y.value = v.authenticated && v.expired !== !0 ? v.orgs || [] : [];
    const w = await Promise.all(y.value.map((S) => String(S.name || "").trim()).filter(Boolean).map((S) => e.fetchAllByKeyword(S).catch(() => [])));
    for (const S of w) ge(S);
  }
  async function ke() {
    const v = new Set(f.value.map(U)), w = [];
    for (const [L, K] of P.value)
      (K ? !j.value.has(L) : !v.has(L)) && w.push([L, K]);
    const S = await Promise.all(w.map(([L, K]) => {
      const Ne = L.split("/").pop() || L;
      return e.browseModules({ query: Ne, pageSize: 100, ...K ? { visibility: "public" } : {} }).then((Re) => (Re.items || []).filter((Be) => U(Be) === L)).catch(() => []);
    }));
    for (const L of S) ge(L);
  }
  async function te(v, w) {
    ge(await v), await Pe(await w), await ke();
  }
  async function Ee() {
    s.value = !0, l.value = !1, r.value = "", f.value = [];
    const v = e.fetchAllByKeyword(["kickside", "kickside-plugin"]), w = e.authStatus().catch(() => ({ success: !0, authenticated: !1 })), S = ye().catch((K) => {
      r.value = re(K, "Installed modules could not be read.");
    }), L = Te().finally(() => {
      s.value = !1;
    });
    X = Promise.all([L, S]).then(() => te(v, w)).catch((K) => {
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
    installed: h,
    installedState: me,
    installedDependencies: b,
    installedModules: g,
    organizations: y,
    installedCount: I,
    tokens: oe,
    browseTokens: ie,
    available: R,
    selectableCandidates: A,
    catalogGroups: N,
    matchingGroups: z,
    browseGroups: T,
    browseResultCount: V,
    workspaceComponents: H,
    apiMessage: re,
    candidateKey: U,
    candidateById: ae,
    queuedLabel: ue,
    availability: ve,
    mergeCandidates: ge,
    loadInstalled: ye,
    load: Ee,
    whenCatalogReady: Le
  };
}
function _n({ hub: e, emit: n, prompt: t, tokens: s, catalogGroups: o, matchingGroups: a, workspaceComponents: l, mergeCandidates: r, addQueued: i, apiMessage: d, error: f }) {
  const h = _(!1), b = _(null);
  let g = null;
  async function y() {
    if (h.value) return;
    const P = s.value.slice(0, 6);
    if (P.length) {
      h.value = !0, f.value = "";
      try {
        const R = await Promise.all(P.map((A) => e.browseModules({ query: A, pageSize: 100 }).then((M) => M.items || []).catch(() => [])));
        for (const A of R) r(A);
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
      } catch (R) {
        b.value = { tone: "warning", message: d(R, "AI recommendations are unavailable.") };
      } finally {
        h.value = !1;
      }
    }
  }
  function I() {
    return t.value.trim();
  }
  function X(P, R) {
    if (Array.isArray(P)) return { status: "success", ids: Ze(P, R) };
    if (!P || typeof P != "object") return { status: "error", ids: [], message: "The recommendation service returned an invalid response." };
    const D = P;
    if (D.success === !0) return { status: "success", ids: Ze(D.component_ids, R) };
    const j = typeof D.error == "string" && D.error.trim() ? D.error.trim() : "AI recommendations are unavailable.";
    return { status: D.code === "MODEL_UNAVAILABLE" ? "unavailable" : "error", ids: [], message: j };
  }
  async function oe(P) {
    const R = pn(P), D = R.map((A) => A.component);
    if (!D.length) return { status: "error", ids: [], message: "No installable catalog packages are available." };
    g && g.abort();
    const j = new AbortController();
    return g = j, new Promise((A) => {
      let M = !1, N = !1;
      const z = (V) => {
        M || (M = !0, clearTimeout(T), g === j && (g = null), A(X(V, D)));
      }, T = setTimeout(() => {
        j.abort(), z({ success: !1, code: "TIMEOUT", error: "AI recommendations timed out." });
      }, 8e3);
      n("instrumentRecommendations", {
        need: I(),
        candidate_ids: [...D],
        candidates: R,
        workspace_context: { configured_components: l.value },
        signal: j.signal,
        accept: () => {
          M || (N = !0);
        },
        respond: z
      }), N || z({ success: !1, code: "MODEL_UNAVAILABLE", error: "No configured AI model is available for this onboarding session." });
    });
  }
  function ie() {
    const P = yn(a.value);
    if (!P.length) {
      b.value = { tone: "info", message: "No catalog packages matched. Try another description or browse packages." };
      return;
    }
    i(P), b.value = {
      tone: "info",
      message: `${P.length} package${P.length === 1 ? "" : "s"} matched from catalog metadata and added to your selection.`
    };
  }
  function le() {
    g?.abort(), g = null;
  }
  return { searching: h, recommendationNotice: b, recommend: y, matchCatalog: ie, abort: le };
}
const On = 8e3;
function Tn(e) {
  const n = _({});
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
    const h = (g) => {
      d || i.signal.aborted || t !== i || (d = !0, clearTimeout(b), s(r, g));
    }, b = setTimeout(() => {
      h({}), i.abort();
    }, On);
    i.signal.addEventListener("abort", () => clearTimeout(b), { once: !0 }), e("instrumentModelCapabilities", {
      capabilities: [...r],
      signal: i.signal,
      accept: () => {
        d || (f = !0);
      },
      respond: h
    }), f || h({});
  }
  function a() {
    t?.abort(), t = null;
  }
  return { capabilities: n, request: o, abort: a };
}
function Pn(e, n) {
  const t = _([]), s = _(!1), o = _(""), a = $(() => t.value.flatMap((i) => i.descriptor ? [i.descriptor] : []));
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
        await st(e, a.value);
      } catch (i) {
        o.value = `${n(i, "Required setup did not finish.")} Run the setup again, or continue and finish it later in Settings, Modules.`;
      }
      await l(), s.value = !1;
    }
  }
  return { pending: t, finishing: s, setupError: o, runnable: a, refreshSetups: l, finishSetups: r };
}
var En = `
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
`, Nn = {
  root: {
    position: "relative"
  }
}, Rn = {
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
}, Bn = Kt.extend({
  name: "toggleswitch",
  style: En,
  classes: Rn,
  inlineStyles: Nn
}), qn = {
  name: "BaseToggleSwitch",
  extends: qt,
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
  style: Bn,
  provide: function() {
    return {
      $pcToggleSwitch: this,
      $parentInstance: this
    };
  }
}, pt = {
  name: "ToggleSwitch",
  extends: qn,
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
      return Gt({
        checked: this.checked,
        disabled: this.disabled,
        invalid: this.$invalid
      });
    }
  }
}, zn = ["data-p-checked", "data-p-disabled", "data-p"], Fn = ["id", "checked", "tabindex", "disabled", "readonly", "aria-checked", "aria-labelledby", "aria-label", "aria-invalid"], Dn = ["data-p"], jn = ["data-p"];
function Vn(e, n, t, s, o, a) {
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
  }, a.getPTOptions("input")), null, 16, Fn), c("div", Me({
    class: e.cx("slider")
  }, a.getPTOptions("slider"), {
    "data-p": a.dataP
  }), [c("div", Me({
    class: e.cx("handle")
  }, a.getPTOptions("handle"), {
    "data-p": a.dataP
  }), [xt(e.$slots, "handle", {
    checked: a.checked
  })], 16, jn)], 16, Dn)], 16, zn);
}
pt.render = Vn;
const Kn = ["aria-pressed", "aria-controls", "disabled"], Gn = { class: "obm-offer-icon" }, Un = { class: "obm-offer-copy" }, Qn = { class: "obm-offer-title" }, Hn = { class: "obm-offer-promise" }, Wn = {
  key: 0,
  class: "obm-offer-hint"
}, Yn = { class: "obm-offer-state" }, Xn = ["id"], Jn = ["aria-label"], Zn = { class: "obm-addon-copy" }, eo = { class: "obm-addon-title" }, to = {
  key: 0,
  class: "obm-addon-desc"
}, no = ["for"], oo = { class: "obm-addon-title" }, so = {
  key: 0,
  class: "obm-addon-desc"
}, ao = ["id"], io = { class: "obm-choice-title" }, lo = {
  key: 0,
  class: "obm-choice-desc"
}, ro = { class: "obm-choice-options" }, co = ["name", "value", "checked", "disabled", "onChange"], uo = { key: 0 }, fo = { class: "obm-choice-option is-later" }, po = ["name", "checked", "disabled", "onChange"], mo = /* @__PURE__ */ Ae({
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
    const t = e, s = n, o = $(() => en(t.profile, t.selection, t.installed)), a = $(() => t.selection.offers.includes(t.profile.id)), l = $(() => t.profile.addons.length > 0 || t.profile.chooseOne.length > 0), r = $(() => ({ selected: "Selected", installed: "Installed", add: "Add" })[o.value]), i = $(() => ({
      selected: "tabler:circle-check-filled",
      installed: "tabler:circle-check",
      add: "tabler:circle-plus"
    })[o.value]), d = $(() => [
      ...t.profile.addons.map((b) => b.title || b.component),
      ...t.profile.chooseOne.map((b) => b.title)
    ].join(" · ")), f = $(() => `obm-offer-${t.profile.id}`);
    function h(b) {
      const g = lt(b, t.capabilities);
      return g.available ? "" : g.reason === "checking" ? `Checking for a ${g.capability} model` : g.reason === "unchecked" ? `Could not check for a ${g.capability} model` : `Needs a ${g.capability} model`;
    }
    return (b, g) => (p(), m("li", {
      class: ne(["obm-offer", [`is-${o.value}`, { "is-open": a.value }]])
    }, [
      c("button", {
        type: "button",
        class: "obm-offer-head",
        "aria-pressed": a.value,
        "aria-controls": l.value && a.value ? f.value : void 0,
        disabled: e.disabled,
        onClick: g[0] || (g[0] = (y) => s("toggle"))
      }, [
        c("span", Gn, [
          x(u(E), {
            icon: e.profile.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ]),
        c("span", Un, [
          c("span", Qn, C(e.profile.title), 1),
          c("span", Hn, C(e.profile.description), 1),
          l.value && !a.value ? (p(), m("span", Wn, "Optional: " + C(d.value), 1)) : O("", !0)
        ]),
        c("span", Yn, [
          x(u(E), {
            icon: i.value,
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          J(" " + C(r.value), 1)
        ])
      ], 8, Kn),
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
          (p(!0), m(Y, null, Z(e.profile.addons, (y) => (p(), m("li", {
            key: y.component,
            class: "obm-addon"
          }, [
            u(Oe)(e.installed, y.component) ? (p(), m(Y, { key: 0 }, [
              c("span", Zn, [
                c("span", eo, C(y.title || y.component), 1),
                y.description ? (p(), m("span", to, C(y.description), 1)) : O("", !0)
              ]),
              g[1] || (g[1] = c("span", { class: "obm-tag is-installed kx-tag-sm" }, "Installed", -1))
            ], 64)) : (p(), m(Y, { key: 1 }, [
              c("label", {
                class: "obm-addon-copy",
                for: `${f.value}-${y.component}`
              }, [
                c("span", oo, C(y.title || y.component), 1),
                y.description ? (p(), m("span", so, C(y.description), 1)) : O("", !0),
                h(y) ? (p(), m("span", {
                  key: 1,
                  id: `${f.value}-${y.component}-gate`,
                  class: "obm-tag is-gated kx-tag-sm"
                }, [
                  x(u(E), {
                    icon: "tabler:eye-off",
                    "aria-hidden": "true"
                  }),
                  J(" " + C(h(y)), 1)
                ], 8, ao)) : O("", !0)
              ], 8, no),
              x(u(pt), {
                "input-id": `${f.value}-${y.component}`,
                "model-value": u(rt)(e.selection, e.profile.id, y.component) && !h(y),
                disabled: e.disabled || !!h(y),
                "aria-describedby": h(y) ? `${f.value}-${y.component}-gate` : void 0,
                "onUpdate:modelValue": (I) => s("addon", y.component)
              }, null, 8, ["input-id", "model-value", "disabled", "aria-describedby", "onUpdate:modelValue"])
            ], 64))
          ]))), 128))
        ], 8, Jn)) : O("", !0),
        (p(!0), m(Y, null, Z(e.profile.chooseOne, (y) => (p(), m("fieldset", {
          key: y.id,
          class: "obm-choice"
        }, [
          c("legend", null, [
            c("span", io, C(y.title), 1),
            y.description ? (p(), m("span", lo, C(y.description), 1)) : O("", !0)
          ]),
          c("div", ro, [
            (p(!0), m(Y, null, Z(y.options, (I) => (p(), m("label", {
              key: I.component,
              class: "obm-choice-option"
            }, [
              c("input", {
                type: "radio",
                name: `${f.value}-${y.id}`,
                value: I.component.toLowerCase(),
                checked: u(Ve)(e.selection, e.profile.id, y.id) === I.component.toLowerCase(),
                disabled: e.disabled,
                onChange: (X) => s("choose", y.id, I.component)
              }, null, 40, co),
              c("span", null, [
                J(C(I.title || I.component) + " ", 1),
                I.description ? (p(), m("small", uo, C(I.description), 1)) : O("", !0)
              ])
            ]))), 128)),
            c("label", fo, [
              c("input", {
                type: "radio",
                name: `${f.value}-${y.id}`,
                value: "",
                checked: !u(Ve)(e.selection, e.profile.id, y.id),
                disabled: e.disabled,
                onChange: (I) => s("choose", y.id, null)
              }, null, 40, po),
              g[2] || (g[2] = c("span", null, "Choose later", -1))
            ])
          ])
        ]))), 128))
      ], 8, Xn)) : O("", !0)
    ], 2));
  }
}), go = { class: "obm-connections" }, ho = { class: "obm-panel-intro" }, bo = ["aria-labelledby"], vo = ["id"], yo = { class: "obm-apps" }, wo = { class: "obm-app-copy" }, ko = { class: "obm-app-title" }, Co = {
  key: 0,
  class: "obm-app-desc"
}, $o = {
  key: 0,
  class: "obm-tag is-installed kx-tag-sm"
}, So = {
  key: 0,
  class: "obm-tag is-account kx-tag-sm"
}, Ao = ["aria-pressed", "aria-label", "disabled", "onClick"], Lo = /* @__PURE__ */ Ae({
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
    return (l, r) => (p(), m("div", go, [
      c("p", ho, [
        x(u(E), {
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
          x(u(E), {
            icon: i.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          J(" " + C(i.title), 1)
        ], 8, vo),
        c("ul", yo, [
          (p(!0), m(Y, null, Z(i.apps, (f) => (p(), m("li", {
            key: f.component,
            class: "obm-app"
          }, [
            c("span", wo, [
              c("span", ko, C(f.title || f.component), 1),
              f.description ? (p(), m("span", Co, C(f.description), 1)) : O("", !0)
            ]),
            u(Oe)(e.installed, f.component) ? (p(), m("span", $o, "Installed")) : (p(), m(Y, { key: 1 }, [
              i.needsAccount ? (p(), m("span", So, "Needs an account")) : O("", !0),
              c("button", {
                type: "button",
                class: ne(["obm-app-add kx-btn sm", a(f.component) ? "kx-btn-soft" : "kx-btn-ghost"]),
                "aria-pressed": a(f.component),
                "aria-label": `${a(f.component) ? "Remove" : "Add"} ${f.title || f.component}`,
                disabled: e.disabled,
                onClick: (h) => s("toggle", f.component)
              }, [
                x(u(E), {
                  icon: a(f.component) ? "tabler:check" : "tabler:plus",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                J(" " + C(a(f.component) ? "Added" : "Add"), 1)
              ], 10, Ao)
            ], 64))
          ]))), 128))
        ])
      ], 8, bo))), 128))
    ]));
  }
}), xo = { class: "obm-browse" }, Io = ["aria-busy"], Mo = { class: "obm-search" }, _o = ["disabled"], Oo = ["disabled"], To = { class: "obm-browse-search" }, Po = { class: "obm-browse-count" }, Eo = {
  key: 0,
  class: "kx-loading kx-loading-centered"
}, No = { class: "kx-loading-inner" }, Ro = {
  key: 1,
  class: "obm-groups"
}, Bo = { class: "obm-group-head" }, qo = { class: "obm-package-list" }, zo = { class: "obm-package-icon" }, Fo = { class: "obm-package-body" }, Do = { class: "obm-package-title" }, jo = {
  key: 0,
  class: "obm-private"
}, Vo = ["aria-pressed", "aria-label", "disabled", "onClick"], Ko = {
  key: 2,
  class: "kx-empty"
}, Go = { class: "kx-empty-ico" }, Uo = { class: "kx-empty-title" }, Qo = {
  key: 0,
  class: "kx-empty-sub"
}, Ho = /* @__PURE__ */ Ae({
  __name: "OnboardBrowse",
  props: /* @__PURE__ */ Ye({
    groups: {},
    resultCount: {},
    ready: { type: Boolean },
    searching: { type: Boolean },
    canRecommend: { type: Boolean },
    notice: {},
    disabled: { type: Boolean },
    isPicked: { type: Function }
  }, {
    prompt: { required: !0 },
    promptModifiers: {},
    query: { required: !0 },
    queryModifiers: {}
  }),
  emits: /* @__PURE__ */ Ye(["recommend", "matchCatalog", "toggle"], ["update:prompt", "update:query"]),
  setup(e, { emit: n }) {
    const t = He(e, "prompt"), s = He(e, "query"), o = n;
    return (a, l) => (p(), m("div", xo, [
      c("div", {
        class: "obm-prompt",
        "aria-busy": e.searching
      }, [
        l[6] || (l[6] = c("label", { for: "obm-need" }, "Recommend packages", -1)),
        c("div", Mo, [
          x(u(E), {
            icon: "tabler:sparkles",
            "aria-hidden": "true"
          }),
          Ce(c("input", {
            id: "obm-need",
            "onUpdate:modelValue": l[0] || (l[0] = (r) => t.value = r),
            placeholder: "Describe what this workspace should do",
            onKeydown: l[1] || (l[1] = It(Mt((r) => o("recommend"), ["prevent"]), ["enter"]))
          }, null, 544), [
            [We, t.value]
          ]),
          c("button", {
            type: "button",
            class: "kx-btn kx-btn-primary sm",
            disabled: e.searching || !e.canRecommend || e.disabled,
            onClick: l[2] || (l[2] = (r) => o("recommend"))
          }, [
            x(u(E), {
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
          }, "Match catalog instead", 8, Oo)) : O("", !0)
        ], 2)) : O("", !0)
      ], 8, Io),
      c("div", To, [
        x(u(E), {
          icon: "tabler:search",
          "aria-hidden": "true"
        }),
        Ce(c("input", {
          "onUpdate:modelValue": l[4] || (l[4] = (r) => s.value = r),
          type: "search",
          placeholder: "Search packages",
          "aria-label": "Search available packages"
        }, null, 512), [
          [We, s.value]
        ]),
        c("span", Po, C(e.ready ? `${e.resultCount} available` : "Loading"), 1),
        s.value ? (p(), m("button", {
          key: 0,
          type: "button",
          "aria-label": "Clear package search",
          onClick: l[5] || (l[5] = (r) => s.value = "")
        }, [
          x(u(E), {
            icon: "tabler:x",
            "aria-hidden": "true"
          })
        ])) : O("", !0)
      ]),
      e.ready ? e.groups.length ? (p(), m("div", Ro, [
        (p(!0), m(Y, null, Z(e.groups, (r) => (p(), m("section", {
          key: r.id,
          class: "obm-group"
        }, [
          c("div", Bo, [
            x(u(E), {
              icon: r.private ? "tabler:lock" : r.id === "official" ? "tabler:rosette-discount-check" : "tabler:packages",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            c("h3", null, C(r.title), 1),
            c("span", null, C(r.modules.length), 1)
          ]),
          c("ul", qo, [
            (p(!0), m(Y, null, Z(r.modules, (i) => (p(), m("li", {
              key: u(ee)(i),
              class: "obm-package-row",
              style: ot({ "--module-accent": u(zt)(i) })
            }, [
              c("div", zo, [
                x(u(E), {
                  icon: u(Ft)(i),
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              c("div", Fo, [
                c("div", Do, [
                  c("strong", null, C(u(se)(i)), 1),
                  u(be)(i) ? (p(), m("span", jo, "private")) : O("", !0)
                ]),
                c("code", null, C(u(ee)(i)), 1),
                c("p", null, C(i.description || "No description provided."), 1)
              ]),
              c("button", {
                type: "button",
                class: ne(["kx-btn sm", e.isPicked(i) ? "kx-btn-soft" : "kx-btn-ghost"]),
                "aria-pressed": e.isPicked(i),
                "aria-label": `${e.isPicked(i) ? "Remove" : "Add"} ${u(se)(i)}`,
                disabled: e.disabled,
                onClick: (d) => o("toggle", i)
              }, [
                x(u(E), {
                  icon: e.isPicked(i) ? "tabler:check" : "tabler:plus",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                J(" " + C(e.isPicked(i) ? "Added" : "Add"), 1)
              ], 10, Vo)
            ], 4))), 128))
          ])
        ]))), 128))
      ])) : (p(), m("div", Ko, [
        c("div", Go, [
          x(u(E), {
            icon: "tabler:package-off",
            "aria-hidden": "true"
          })
        ]),
        c("div", Uo, C(s.value ? "No packages match this search" : "Everything available is already installed"), 1),
        s.value ? (p(), m("p", Qo, "Try another name or clear the search.")) : O("", !0)
      ])) : (p(), m("div", Eo, [
        c("div", No, [
          x(u(E), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          l[8] || (l[8] = c("span", null, "Loading the Hub catalog", -1))
        ])
      ]))
    ]));
  }
}), Wo = { class: "obm-review-head" }, Yo = {
  class: "obm-review-summary",
  "aria-live": "polite"
}, Xo = ["aria-expanded", "aria-label"], Jo = ["aria-valuenow"], Zo = {
  id: "obm-review-details",
  class: "obm-review-details"
}, es = {
  key: 0,
  class: "obm-review-block",
  "aria-label": "Already included"
}, ts = { class: "obm-review-included" }, ns = {
  key: 1,
  class: "obm-review-block",
  "aria-label": "Install progress"
}, os = { class: "obm-review-list" }, ss = { class: "obm-review-name" }, as = {
  key: 0,
  class: "obm-review-error"
}, is = {
  key: 2,
  class: "obm-review-block",
  "aria-label": "Packages that will install"
}, ls = {
  key: 0,
  class: "obm-review-list"
}, rs = { class: "obm-review-name" }, cs = {
  key: 1,
  class: "obm-review-empty"
}, ds = {
  key: 3,
  class: "obm-review-block is-missing",
  "aria-label": "Not available"
}, us = { class: "obm-review-list" }, fs = { class: "obm-review-name" }, ps = {
  key: 4,
  class: "obm-review-block",
  "aria-label": "Required setup"
}, ms = {
  key: 0,
  class: "obm-review-error",
  role: "alert"
}, gs = {
  key: 1,
  class: "obm-review-list"
}, hs = { class: "obm-review-name" }, bs = ["disabled"], vs = {
  key: 5,
  class: "obm-review-note"
}, ys = {
  key: 6,
  class: "obm-review-note is-warn",
  role: "status"
}, ws = ["disabled"], ks = {
  key: 1,
  class: "obm-review-foot"
}, Cs = /* @__PURE__ */ Ae({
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
    const t = e, s = n, o = _(!1), a = $(() => t.rows.filter((h) => h.availability !== "unavailable")), l = $(() => t.rows.filter((h) => h.availability === "unavailable")), r = $(() => t.total ? Math.round(t.completed / t.total * 100) : 0), i = $(() => t.running || t.total ? `${t.completed} of ${t.total} installed` : a.value.length ? `${a.value.length} package${a.value.length === 1 ? "" : "s"} will install` : "Nothing new to install"), d = {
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
    return (h, b) => (p(), m("aside", {
      class: ne(["obm-review", { "is-expanded": o.value }]),
      "aria-labelledby": "obm-review-title"
    }, [
      c("div", Wo, [
        b[3] || (b[3] = c("h2", { id: "obm-review-title" }, "Your setup", -1)),
        c("span", Yo, C(i.value), 1),
        c("button", {
          type: "button",
          class: "obm-review-toggle kx-iconbtn sm",
          "aria-expanded": o.value,
          "aria-controls": "obm-review-details",
          "aria-label": o.value ? "Hide setup details" : "Show setup details",
          onClick: b[0] || (b[0] = (g) => o.value = !o.value)
        }, [
          x(u(E), {
            icon: o.value ? "tabler:chevron-down" : "tabler:chevron-up",
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ], 8, Xo)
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
          style: ot({ width: `${r.value}%` })
        }, null, 4)
      ], 8, Jo)) : O("", !0),
      c("div", Zo, [
        e.included.length ? (p(), m("section", es, [
          b[4] || (b[4] = c("h3", null, "Already included", -1)),
          c("p", ts, C(e.included.join(", ")), 1)
        ])) : O("", !0),
        e.ledger.length ? (p(), m("section", ns, [
          c("h3", null, C(e.running ? "Installing" : "Install results"), 1),
          c("ul", os, [
            (p(!0), m(Y, null, Z(e.ledger, (g) => (p(), m("li", {
              key: g.component,
              class: ne(`is-${g.status}`)
            }, [
              x(u(E), {
                icon: d[g.status],
                class: ne({ spin: g.status === "installing" }),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              c("span", ss, [
                J(C(g.label) + " ", 1),
                g.message ? (p(), m("small", as, C(g.message), 1)) : O("", !0)
              ]),
              c("em", null, C(f[g.status]), 1)
            ], 2))), 128))
          ])
        ])) : (p(), m("section", is, [
          b[5] || (b[5] = c("h3", null, "Will install", -1)),
          a.value.length ? (p(), m("ul", ls, [
            (p(!0), m(Y, null, Z(a.value, (g) => (p(), m("li", {
              key: g.component
            }, [
              x(u(E), {
                icon: "tabler:package",
                "aria-hidden": "true"
              }),
              c("span", rs, C(g.label), 1)
            ]))), 128))
          ])) : (p(), m("p", cs, "Pick an offer, an app or a package."))
        ])),
        l.value.length ? (p(), m("section", ds, [
          b[6] || (b[6] = c("h3", null, "Not found in the Hub catalog", -1)),
          c("ul", us, [
            (p(!0), m(Y, null, Z(l.value, (g) => (p(), m("li", {
              key: g.component
            }, [
              x(u(E), {
                icon: "tabler:alert-triangle",
                "aria-hidden": "true"
              }),
              c("span", fs, [
                J(C(g.label), 1),
                c("small", null, C(g.component) + " will not install", 1)
              ])
            ]))), 128))
          ])
        ])) : O("", !0),
        e.setups.length || e.setupError ? (p(), m("section", ps, [
          b[7] || (b[7] = c("h3", null, "Required setup", -1)),
          e.setupError ? (p(), m("p", ms, C(e.setupError), 1)) : O("", !0),
          e.setups.length ? (p(), m("ul", gs, [
            (p(!0), m(Y, null, Z(e.setups, (g) => (p(), m("li", {
              key: g.requirement
            }, [
              x(u(E), {
                icon: e.finishingSetups ? "tabler:loader-2" : "tabler:settings",
                class: ne({ spin: e.finishingSetups }),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              c("span", hs, [
                J(C(g.title), 1),
                c("small", null, C(g.error || g.descriptor || g.requirement), 1)
              ])
            ]))), 128))
          ])) : O("", !0),
          e.canFinishSetups ? (p(), m("button", {
            key: 2,
            type: "button",
            class: "kx-btn kx-btn-secondary obm-review-setup",
            disabled: e.finishingSetups || e.running,
            onClick: b[1] || (b[1] = (g) => s("finishSetups"))
          }, [
            x(u(E), {
              icon: e.finishingSetups ? "tabler:loader-2" : "tabler:player-play",
              class: ne({ spin: e.finishingSetups }),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"]),
            J(" " + C(e.finishingSetups ? "Running setup" : "Finish setup"), 1)
          ], 8, bs)) : O("", !0)
        ])) : O("", !0),
        e.checking ? (p(), m("p", vs, [
          x(u(E), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          b[8] || (b[8] = J(" Checking the Hub catalog ", -1))
        ])) : O("", !0),
        e.notice ? (p(), m("p", ys, C(e.notice), 1)) : O("", !0)
      ]),
      c("button", {
        type: "button",
        class: "obm-review-action kx-btn kx-btn-primary",
        disabled: e.action.disabled,
        onClick: b[2] || (b[2] = (g) => s("action"))
      }, [
        x(u(E), {
          icon: e.action.icon,
          class: ne({ spin: e.running }),
          "aria-hidden": "true"
        }, null, 8, ["icon", "class"]),
        J(" " + C(e.action.label), 1)
      ], 8, ws),
      a.value.length && !e.total ? (p(), m("p", ks, "Nothing installs until you confirm.")) : O("", !0)
    ], 2));
  }
}), $s = { class: "obm" }, Ss = {
  key: 0,
  class: "kx-notice error",
  role: "alert"
}, As = {
  key: 1,
  class: "kx-notice info"
}, Ls = { class: "obm-layout" }, xs = { class: "obm-main" }, Is = {
  id: "obm-panel-offers",
  role: "tabpanel",
  "aria-label": "What you want to do",
  class: "obm-panel"
}, Ms = {
  key: 0,
  class: "obm-offers",
  "aria-hidden": "true"
}, _s = {
  key: 1,
  class: "obm-offers",
  "aria-label": "Offers"
}, Os = {
  id: "obm-panel-connections",
  role: "tabpanel",
  "aria-label": "Connect apps",
  class: "obm-panel"
}, Ts = {
  id: "obm-panel-browse",
  role: "tabpanel",
  "aria-label": "Browse everything",
  class: "obm-panel"
}, Ps = { class: "obm-foot" }, Es = ["disabled"], Fs = /* @__PURE__ */ Ae({
  __name: "OnboardRecommendations",
  setup(e) {
    const n = Ut(), t = jt(je), s = _(""), o = _(""), a = _("offers"), l = _(it()), r = Mn({ hub: t, prompt: s, browseQuery: o }), {
      profilesLoading: i,
      profileError: d,
      error: f,
      catalogReady: h,
      catalogError: b,
      profiles: g,
      installed: y,
      installedState: I,
      installedCount: X,
      tokens: oe,
      selectableCandidates: ie,
      catalogGroups: le,
      matchingGroups: P,
      browseGroups: R,
      browseResultCount: D,
      workspaceComponents: j,
      apiMessage: A,
      candidateKey: M,
      candidateById: N,
      queuedLabel: z,
      availability: T,
      mergeCandidates: V,
      loadInstalled: H,
      load: me,
      whenCatalogReady: re
    } = r, U = Tn(n), ae = U.capabilities, ce = $(() => g.value.filter((k) => k.placement === "offer")), ue = $(() => g.value.filter((k) => k.placement === "connection")), ve = $(() => g.value.filter((k) => k.placement === "included")), ge = $(() => ue.value.reduce((k, B) => k + B.packages.length, 0)), ye = $(() => tn(g.value, l.value, I.value, ae.value)), we = $(() => ye.value.map((k) => ({
      component: k.component,
      label: k.title || z(k.component),
      availability: T(k.component)
    }))), Te = $(() => new Map(ye.value.map((k) => [k.component.toLowerCase(), k.parameters]))), Pe = sn({
      hub: t,
      installed: y,
      installedCount: X,
      error: f,
      selectableCandidates: () => ie.value,
      candidateKey: M,
      candidateById: N,
      queuedLabel: z,
      profileParameters: (k) => Te.value.get(k.toLowerCase()),
      loadInstalled: H,
      apiMessage: A
    }), { queue: ke, advancing: te, queueCompleted: Ee, queueTotal: Le, queueLedger: v, resetRunProgress: w, startQueue: S } = Pe, L = Pn(t, A), { pending: K, finishing: Ne, setupError: Re, runnable: Be, finishSetups: mt } = L, Ue = _n({
      hub: t,
      emit: n,
      prompt: s,
      tokens: oe,
      catalogGroups: le,
      matchingGroups: P,
      workspaceComponents: j,
      mergeCandidates: V,
      addQueued: (k) => he(Zt(l.value, k.map(wt))),
      apiMessage: A,
      error: f
    }), { searching: gt, recommendationNotice: ht, recommend: bt, matchCatalog: vt } = Ue, Qe = $(() => v.value.some((k) => k.status === "failed")), qe = $(() => ke.value.length > 0), yt = $(() => {
      if (te.value) return { label: "Installing…", icon: "tabler:loader-2", disabled: !0 };
      if (qe.value && Qe.value) return { label: "Retry failed", icon: "tabler:refresh", disabled: !1 };
      if (qe.value) {
        const k = ke.value.length;
        return { label: `Install ${k} package${k === 1 ? "" : "s"}`, icon: "tabler:download", disabled: !1 };
      }
      return { label: "Continue", icon: "tabler:arrow-right", disabled: i.value };
    });
    function wt(k) {
      const B = N(k);
      return B ? ee(B).trim() : k;
    }
    function xe() {
      te.value || (ke.value = we.value.filter((k) => k.availability !== "unavailable").map((k) => k.component));
    }
    function he(k) {
      te.value || (l.value = k, w(), xe());
    }
    _t(we, () => {
      !te.value && !Le.value && xe();
    });
    async function kt() {
      te.value || (await re(), Qe.value || xe(), await S(), await L.refreshSetups());
    }
    function Ct() {
      const k = nn(g.value, l.value);
      n("done", {
        status: X.value === 0 && k.length === 0 ? "skipped" : "completed",
        installed_count: X.value,
        ...k.length === 1 ? { profile: k[0] } : {},
        ...k.length ? { profiles: k } : {}
      });
    }
    function $t() {
      qe.value ? kt() : Ct();
    }
    function St(k) {
      const B = M(k);
      return l.value.extras.some((q) => q.toLowerCase() === B);
    }
    async function At() {
      await me(), l.value = Qt(g.value), xe(), U.request(ce.value.flatMap((k) => k.addons.flatMap((B) => B.needsModel ? [B.needsModel] : [])));
    }
    return Ot(() => {
      At(), L.refreshSetups();
    }), Tt(() => {
      Ue.abort(), U.abort();
    }), (k, B) => (p(), m("div", $s, [
      u(f) ? (p(), m("div", Ss, [
        x(u(E), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        c("span", null, C(u(f)), 1)
      ])) : O("", !0),
      u(d) ? (p(), m("div", As, [
        x(u(E), {
          icon: "tabler:info-circle",
          "aria-hidden": "true"
        }),
        c("span", null, C(u(d)), 1)
      ])) : O("", !0),
      c("div", Ls, [
        c("div", xs, [
          x(Dt, {
            value: a.value,
            label: "Ways to choose modules",
            items: [
              { value: "offers", label: "What you want to do", count: ce.value.length, controls: "obm-panel-offers" },
              { value: "connections", label: "Connect apps", count: ge.value, controls: "obm-panel-connections" },
              { value: "browse", label: "Browse everything", controls: "obm-panel-browse" }
            ],
            "onUpdate:value": B[0] || (B[0] = (q) => a.value = q)
          }, null, 8, ["value", "items"]),
          Ce(c("div", Is, [
            u(i) ? (p(), m("ul", Ms, [
              (p(), m(Y, null, Z(4, (q) => c("li", {
                key: q,
                class: "obm-offer is-skeleton km-skel"
              })), 64))
            ])) : (p(), m("ul", _s, [
              (p(!0), m(Y, null, Z(ce.value, (q) => (p(), Pt(mo, {
                key: q.id,
                profile: q,
                selection: l.value,
                installed: u(I),
                capabilities: u(ae),
                disabled: u(te),
                onToggle: (Ie) => he(u(Ht)(l.value, q.id)),
                onAddon: (Ie) => he(u(Wt)(l.value, q.id, Ie)),
                onChoose: (Ie, Lt) => he(u(Yt)(l.value, q.id, Ie, Lt))
              }, null, 8, ["profile", "selection", "installed", "capabilities", "disabled", "onToggle", "onAddon", "onChoose"]))), 128))
            ]))
          ], 512), [
            [ze, a.value === "offers"]
          ]),
          Ce(c("div", Os, [
            x(Lo, {
              profiles: ue.value,
              selection: l.value,
              installed: u(I),
              disabled: u(te),
              onToggle: B[1] || (B[1] = (q) => he(u(Xt)(l.value, q)))
            }, null, 8, ["profiles", "selection", "installed", "disabled"])
          ], 512), [
            [ze, a.value === "connections"]
          ]),
          Ce(c("div", Ts, [
            x(Ho, {
              prompt: s.value,
              "onUpdate:prompt": B[2] || (B[2] = (q) => s.value = q),
              query: o.value,
              "onUpdate:query": B[3] || (B[3] = (q) => o.value = q),
              groups: u(R),
              "result-count": u(D),
              ready: u(h),
              searching: u(gt),
              "can-recommend": u(oe).length > 0,
              notice: u(ht),
              disabled: u(te),
              "is-picked": St,
              onRecommend: u(bt),
              onMatchCatalog: u(vt),
              onToggle: B[4] || (B[4] = (q) => he(u(Jt)(l.value, u(ee)(q))))
            }, null, 8, ["prompt", "query", "groups", "result-count", "ready", "searching", "can-recommend", "notice", "disabled", "onRecommend", "onMatchCatalog"])
          ], 512), [
            [ze, a.value === "browse"]
          ]),
          c("div", Ps, [
            c("button", {
              type: "button",
              class: "obm-back",
              disabled: u(te),
              onClick: B[5] || (B[5] = (q) => u(n)("back", void 0))
            }, "‹ Back", 8, Es)
          ])
        ]),
        x(Cs, {
          included: ve.value.map((q) => q.title),
          rows: we.value,
          checking: !u(h),
          notice: u(b),
          running: u(te),
          ledger: u(v),
          completed: u(Ee),
          total: u(Le),
          action: yt.value,
          setups: u(K),
          "setup-error": u(Re),
          "finishing-setups": u(Ne),
          "can-finish-setups": u(Be).length > 0,
          onAction: $t,
          onFinishSetups: u(mt)
        }, null, 8, ["included", "rows", "checking", "notice", "running", "ledger", "completed", "total", "action", "setups", "setup-error", "finishing-setups", "can-finish-setups", "onFinishSetups"])
      ])
    ]));
  }
});
export {
  Fs as default
};
//# sourceMappingURL=OnboardRecommendations-CDVM5kkf.js.map
