import { u as Qf, b as ep, a as cw, P as dw } from "./wc-runtime-BGqR6wyP.js";
import fw from "primevue/confirmationservice";
import pw from "primevue/toastservice";
import { watch as Ne, onBeforeUnmount as rt, defineComponent as Ce, ref as G, nextTick as ze, openBlock as w, createElementBlock as C, normalizeStyle as Ge, renderSlot as Ye, createCommentVNode as Y, computed as W, onMounted as je, onUpdated as hw, createElementVNode as v, createVNode as V, unref as f, normalizeClass as _e, toDisplayString as j, withCtx as ae, withModifiers as Re, Fragment as de, renderList as Te, createTextVNode as me, withKeys as nt, createBlock as ue, withDirectives as Vt, createPropsRestProxy as vw, toRef as De, getCurrentScope as tp, inject as Tt, effectScope as np, provide as an, getCurrentInstance as Wn, useAttrs as Al, mergeProps as Ho, Teleport as gw, useSlots as op, onUnmounted as mw, reactive as Rl, onScopeDispose as er, resolveDynamicComponent as kn, onBeforeMount as yw, shallowRef as vt, isMemoSame as ww, toValue as Le, isRef as Dl, toRefs as bw, customRef as kw, resolveComponent as ip, h as qe, markRaw as ht, readonly as _w, watchEffect as rp, normalizeProps as $w, vShow as Mo, vModelText as pr, proxyRefs as sp, createStaticVNode as Ew } from "vue";
import { on as Qn, api as vo, loadByTagName as jr, host as ap } from "@wippy-fe/proxy";
import { v as xw, l as Sw } from "./cutTitle-6veEhyuz.js";
import ct from "primevue/inputtext";
import ye from "primevue/button";
import Xe from "primevue/message";
import ec from "primevue/skeleton";
import Ut from "primevue/dialog";
import { Icon as se } from "@iconify/vue";
import { p as Cw, a as hr, s as Nw, g as lp, h as We, i as Uo, b as up, c as Lt, F as qt, o as Gr, d as cp, k as qo, e as hi, f as dp, K as dt, r as Iw, C as Mw, j as As, l as Tw, m as tc, n as Ow, B as Aw } from "./node-policy-DPNYAcJ6.js";
import { n as Fn, s as Pl, a as Rw, u as Dw, c as Pw, d as Lw, l as Ll, b as Bw, e as nc, f as fp, g as Vw, h as oc, i as ic, t as Fw, j as Bl, k as Yr, m as Vl, o as zw, p as rc, _ as Hw, q as Uw, r as qw, v as Ww, w as jw, x as Gw, y as Yw, z as Xw, A as pp } from "./WorkflowSearchList.vue_vue_type_script_setup_true_lang-B7rBlzlL.js";
import { r as Gt, a as vr, b as ao, c as Fl, f as zl, i as Kw, s as Zw, d as sc, e as ac, g as Jw, h as hp, p as lc, n as Qw, j as Lo, k as Wo, l as gr, m as vp, o as eb, q as tb, t as gp, u as nb, v as uc } from "./run-gone-RtdIgm1P.js";
import mp from "primevue/iconfield";
import yp from "primevue/inputicon";
import zt from "primevue/select";
import mr from "primevue/selectbutton";
import xt from "primevue/progressspinner";
import $t from "primevue/tag";
import ob from "primevue/fileupload";
import Hl from "primevue/textarea";
import { useConfirm as wp } from "primevue/useconfirm";
import { useToast as ib } from "primevue/usetoast";
import { g as cc, s as rb, l as Ka, a as sb, _ as Eo, b as Ul, e as ab, c as dc, d as lb } from "./RunGone.vue_vue_type_script_setup_true_lang-oL6pgCbf.js";
import { p as ub, P as cb, l as bp, g as kp, a as db, r as fb } from "./versions-CVLFf3ig.js";
import _p from "primevue/confirmdialog";
import pb from "primevue/drawer";
import hb from "primevue/toast";
import fc from "primevue/tab";
import vb from "primevue/tablist";
import gb from "primevue/tabs";
import { _ as tr } from "./WcMount.vue_vue_type_script_setup_true_lang-CNWT59Oh.js";
import { e as mb } from "./errMsg-CxKGcp1F.js";
import { _ as ql, h as eo, A as pc } from "./SchemaEditor.vue_vue_type_script_setup_true_lang-DIn2z2vj.js";
import jo from "primevue/inputnumber";
import yb from "primevue/panel";
import wb from "primevue/buttongroup";
function xo(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function bb(e, t) {
  return e;
}
function kb(e, t, n) {
  const i = xo(e) ? e : {}, o = [
    i,
    xo(i.data) ? i.data : null,
    xo(i.payload) ? i.payload : null,
    xo(i.detail) ? i.detail : null
  ].filter(Boolean);
  for (const r of o) {
    if (r.event !== "component.meta.changed" && r.event !== "component.deleting" && r.event !== "component.deleted") continue;
    const s = String(r.component_id || ""), a = String(i.topic || r.topic || "");
    if (!s && (!a.startsWith("component.") || a === "component.")) continue;
    const l = s || t || a.slice(10);
    return r.event === "component.deleting" && typeof r.deletion_job_id == "string" && r.deletion_job_id ? { event: r.event, component_id: l, deletion_job_id: r.deletion_job_id } : r.event !== "component.meta.changed" ? { event: r.event, component_id: l } : {
      event: "component.meta.changed",
      component_id: l,
      meta: bb(xo(r.meta) ? r.meta : {}),
      deleted: Array.isArray(r.deleted) ? r.deleted.map(String) : []
    };
  }
  return null;
}
function _b(e, t) {
  const n = kb(e, t);
  return n && n.event !== "component.meta.changed" ? n : null;
}
function $b(e, t, n, i) {
  const o = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Map();
  function s(c, u) {
    const d = e.value.find((E) => t(E) === c), h = r.get(c), p = u?.job_id || h?.state.deletion_job_id || d?.deletion_job_id, g = h ? h.state.deletion_job_id : d?.deleting_at ? d.deletion_job_id : void 0;
    if ((h || d?.deleting_at) && p === g || p && h?.superseded.has(p)) return;
    const b = {
      deleting_at: h?.state.deleting_at || d?.deleting_at || (/* @__PURE__ */ new Date()).toISOString(),
      deletion_job_id: p
    }, y = new Set(h?.superseded);
    for (const E of [h?.state.deletion_job_id, d?.deletion_job_id])
      E && E !== p && y.add(E);
    r.set(c, { state: b, superseded: y }), d && (Object.assign(d, b), d.deletion_job = void 0);
  }
  const a = Ne(() => e.value, (c, u = []) => {
    const d = c.filter((h) => !o.has(t(h)));
    for (const h of u)
      o.has(t(h)) || d.some((p) => t(p) === t(h)) || h.deleting_at && i?.(t(h));
    if (d.length !== c.length) {
      e.value = d;
      return;
    }
    for (const h of c) {
      h.deleting_at && h.deletion_job === void 0 && !u.includes(h) && (h.deletion_job = null);
      const p = r.get(t(h));
      if (p) {
        const b = h.deletion_job_id;
        h.deleting_at && b && b !== p.state.deletion_job_id && !p.superseded.has(b) && (p.state.deletion_job_id && p.superseded.add(p.state.deletion_job_id), p.state.deletion_job_id = b), b !== p.state.deletion_job_id && (h.deletion_job = void 0), Object.assign(h, p.state);
      }
      const g = u.find((b) => t(b) === t(h));
      h.deletion_job === void 0 && g?.deletion_job_id === h.deletion_job_id && (h.deletion_job = g?.deletion_job);
    }
  }, { immediate: !0 }), l = Qn("@message", (c) => {
    const u = _b(c);
    if (!u) return;
    const d = e.value.find((h) => t(h) === u.component_id);
    u.event === "component.deleted" ? (d && !o.has(u.component_id) && i?.(u.component_id), o.add(u.component_id), r.delete(u.component_id), e.value = e.value.filter((h) => t(h) !== u.component_id)) : d && s(u.component_id, { job_id: u.deletion_job_id });
  });
  return rt(() => {
    a(), typeof l == "function" && l();
  }), { acceptDeletion: s };
}
async function Wl(e, t) {
  const n = Fn(t), i = await Cw(`/api/v1/workflows/${encodeURIComponent(e)}/labels`, { labels: n }), o = hr(i.state), r = Array.isArray(o.labels) ? o.labels : Array.isArray(i.labels) ? i.labels : n;
  return Fn(r);
}
function hc(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function Eb(e) {
  const t = hc(e), n = hc(t.document);
  if (t.api_version !== "kickside.flow/v1" || t.kind !== "flow" || typeof t.key != "string" || !t.key.trim() || typeof t.title != "string" || !t.title.trim() || !Number.isInteger(t.version) || Number(t.version) < 1 || !Array.isArray(t.refs) || !Object.keys(n).length || typeof t.checksum != "string" || !/^[0-9a-f]{64}$/.test(t.checksum)) throw new Error("The server returned an invalid Workflow artifact.");
  return {
    api_version: "kickside.flow/v1",
    key: t.key,
    kind: "flow",
    title: t.title,
    version: Number(t.version),
    refs: t.refs,
    document: n,
    checksum: t.checksum
  };
}
async function jl(e) {
  const t = await lp(`/api/v1/workflows/${encodeURIComponent(e)}/export`);
  return Eb(t.flow);
}
async function xb(e) {
  let t;
  try {
    t = (await vo.post("/api/v1/workflows/import", { flow: e, bindings: {} })).data;
  } catch (r) {
    const s = Nw(r);
    throw s ? new Error(s) : r;
  }
  const n = hr(t);
  if (n.success === !1) throw new Error(String(n.error || "import failed"));
  const i = hr(n.flow), o = String(i.flow_id || "");
  if (!o) throw new Error("the server did not return a flow id");
  return { flowId: o, title: String(i.title || "Imported Workflow") };
}
function Ri(e) {
  return e instanceof HTMLElement && e.isConnected && e.getClientRects().length > 0 && !e.closest(
    '[hidden], [inert], [aria-hidden="true"], [role="dialog"], [role="menu"], [role="menuitem"]'
  );
}
async function $p({
  root: e,
  target: t,
  fallback: n,
  isCurrent: i,
  delayMs: o = 500
}) {
  return await new Promise((r) => window.setTimeout(r, o)), i() ? (Ri(e?.activeElement ?? null) || (t && Ri(t) && t.focus(), !Ri(e?.activeElement ?? null) && n && Ri(n) && n.focus()), !0) : !1;
}
const Sb = "__ungrouped__", Cb = {
  ok: "tabler:circle-check",
  error: "tabler:alert-triangle",
  pending: "tabler:loader-2"
};
function Nb(e, t) {
  const n = [];
  return e > 0 && n.push(`${e} step${e === 1 ? "" : "s"}`), t > 0 && n.push(`${t} run${t === 1 ? "" : "s"}`), n.join(" · ");
}
function Ib(e) {
  const t = Number(e.published_version) || 0;
  if (t > 0) {
    const n = e.has_draft_changes === !0;
    return {
      published: !0,
      publishedVersion: t,
      version: `v${t}`,
      hasDraft: n,
      label: n ? `v${t} · draft` : `v${t}`,
      tone: n ? "draft" : "published",
      filterKey: n ? "edits" : "published"
    };
  }
  return {
    published: !1,
    publishedVersion: 0,
    version: null,
    hasDraft: !0,
    label: "Draft",
    tone: "draft",
    filterKey: "draft"
  };
}
function Mb(e) {
  const t = (e.breadcrumb || e.parent_name || "").trim();
  return t ? { present: !0, label: t, title: `In ${t}` } : { present: !1, label: "", title: "" };
}
function Tb(e, t) {
  if (!e || !t) return "";
  const n = Date.parse(e), i = Date.parse(t);
  if (!Number.isFinite(n) || !Number.isFinite(i) || i < n) return "";
  const o = i - n;
  if (o < 1e3) return `${o}ms`;
  const r = o / 1e3;
  if (r < 60) return `${r.toFixed(1)}s`;
  const s = Math.floor(r / 60), a = Math.round(r % 60);
  return a > 0 ? `${s}m ${a}s` : `${s}m`;
}
function Ob(e, t = Date.now()) {
  const n = e.last_run;
  if (!n || !n.status)
    return { present: !1, tone: "pending", icon: "tabler:minus", label: "No runs", duration: "", status: "", cause: "", title: "No runs yet" };
  const i = vr(n.status), o = n.started_at || n.finished_at || null, r = Gt(o, t), s = ao(n.status), a = Fl(n), l = Tb(n.started_at, n.finished_at);
  return {
    present: !0,
    tone: i,
    icon: Cb[i],
    label: o ? r : s,
    duration: l,
    status: n.status,
    cause: a,
    title: [s, o ? r : "", l, a].filter(Boolean).join(" · ")
  };
}
function Ab(e, t = Date.now()) {
  const n = Number(e.node_count) || (e.preview?.n ?? 0), i = Number(e.run_count) || 0;
  return {
    id: e.id,
    deleting_at: e.deleting_at,
    deletion_job_id: e.deletion_job_id,
    deletion_job: e.deletion_job,
    title: e.title,
    description: (e.description ?? "").trim(),
    steps: n,
    runs: i,
    labels: Fn(e.labels),
    groupId: e.group_id ?? null,
    groupName: (e.group_name ?? "").trim(),
    groupColor: e.group_color ?? "slate",
    preview: e.preview ?? null,
    location: Mb(e),
    subline: Nb(n, i),
    status: Ib(e),
    lastRun: Ob(e, t),
    updated: e.updated_at ? Gt(e.updated_at, t) : "No edits"
  };
}
function Rb(e, t = Date.now()) {
  return e.map((n) => Ab(n, t));
}
function Db(e, t, n) {
  const i = [], o = /* @__PURE__ */ new Map(), r = [], s = new Set(t.map((a) => a.id));
  for (const a of e)
    if (a.groupId && s.has(a.groupId)) {
      const l = o.get(a.groupId) ?? [];
      l.push(a), o.set(a.groupId, l);
    } else
      r.push(a);
  for (const a of t) {
    const l = o.get(a.id) ?? [];
    (l.length > 0 || n) && i.push({
      key: `folder:${a.id}`,
      folderId: a.id,
      header: a.name,
      color: a.color,
      empty: !1,
      editable: !0,
      rows: l
    });
  }
  return (r.length > 0 || i.length === 0) && i.push({
    key: `folder:${Sb}`,
    folderId: null,
    header: "Uncategorized",
    color: "slate",
    empty: !0,
    editable: !1,
    rows: r
  }), i;
}
function Pb(e) {
  return [
    { key: "published", header: "Published", color: "emerald" },
    { key: "edits", header: "Published with draft edits", color: "amber" },
    { key: "draft", header: "Drafts", color: "slate" }
  ].map((n) => ({
    key: `status:${n.key}`,
    folderId: void 0,
    header: n.header,
    color: n.color,
    empty: n.key === "draft",
    editable: !1,
    rows: e.filter((i) => i.status.filterKey === n.key)
  })).filter((n) => n.rows.length > 0);
}
const Za = "", Lb = "No label";
function Bb(e) {
  const t = [];
  for (const n of e)
    for (const i of n.labels)
      t.some((o) => Pl(o, i)) || t.push(i);
  return t.sort((n, i) => n.localeCompare(i, void 0, { sensitivity: "base" }));
}
function Ep(e, t) {
  const n = t.trim();
  return !n || e.some((i) => Pl(i, n)) ? e : [...e, n];
}
function xp(e, t) {
  const n = t.trim();
  return n ? e.filter((i) => !Pl(i, n)) : e;
}
function Vb(e) {
  const t = /* @__PURE__ */ new Map(), n = [];
  for (const o of e) {
    if (o.labels.length === 0) {
      n.push(o);
      continue;
    }
    for (const r of o.labels) {
      const s = r.toLowerCase(), a = t.get(s);
      a ? a.rows.push(o) : t.set(s, { key: r, header: r, rows: [o] });
    }
  }
  const i = Array.from(t.values()).sort(
    (o, r) => o.header.localeCompare(r.header, void 0, { sensitivity: "base" })
  );
  return n.length && i.push({ key: Za, header: Lb, rows: n }), i;
}
class Fb {
  constructor(t) {
    this.deps = t;
  }
  draft = "";
  // The id of a workflow created but not yet fully scaffolded — non-empty only between a
  // failed create() and its retry or abandon().
  get pendingDraftId() {
    return this.draft;
  }
  // Create (or reuse a prior draft), scaffold, then apply an optional label. On any failure
  // before scaffolding completes, the draft id is retained so the next call reuses it rather
  // than minting a second workflow. A label failure is soft: the workflow still opens.
  async create(t, n, i) {
    this.draft || (this.draft = await this.deps.createWorkflow(t, i)), await this.deps.applyScaffold(this.draft);
    const o = n.trim();
    if (o)
      try {
        await this.deps.setLabels(this.draft, [o]);
      } catch {
      }
    const r = this.draft;
    return this.draft = "", r;
  }
  // Best-effort teardown of a draft that was created but never scaffolded (the user closed
  // the dialog after a failed create). Clearing the id first means a delete failure leaves
  // nothing pending to retry — the row can still be removed from the list later.
  async abandon() {
    if (!this.draft) return;
    const t = this.draft;
    this.draft = "";
    try {
      await this.deps.deleteWorkflow(t);
    } catch {
    }
  }
}
const He = {
  NODE_ADD: "node.add",
  NODE_UPDATE: "node.update",
  NODE_REMOVE: "node.remove",
  EDGE_ADD: "edge.add",
  EDGE_UPDATE: "edge.update",
  EDGE_REMOVE: "edge.remove",
  NOTE_ADD: "note.add",
  NOTE_UPDATE: "note.update",
  NOTE_REMOVE: "note.remove",
  LAYOUT_SET_POSITION: "layout.set-position",
  LAYOUT_CLEAR_POSITION: "layout.clear-position",
  LAYOUT_SET_VIEWPORT: "layout.set-viewport",
  LAYOUT_SET_DIRECTION: "layout.set-direction",
  PARAM_SET: "param.set",
  LABELS_SET: "labels.set"
}, Be = {
  NODE_ADDED: "kickside.workflows.events:node.added",
  NODE_UPDATED: "kickside.workflows.events:node.updated",
  NODE_REMOVED: "kickside.workflows.events:node.removed",
  EDGE_ADDED: "kickside.workflows.events:edge.added",
  EDGE_UPDATED: "kickside.workflows.events:edge.updated",
  EDGE_REMOVED: "kickside.workflows.events:edge.removed",
  NOTE_ADDED: "kickside.workflows.events:note.added",
  NOTE_UPDATED: "kickside.workflows.events:note.updated",
  NOTE_REMOVED: "kickside.workflows.events:note.removed",
  LAYOUT_POSITION_SET: "kickside.workflows.events:layout.position-set",
  LAYOUT_POSITION_CLEARED: "kickside.workflows.events:layout.position-cleared",
  LAYOUT_VIEWPORT_SET: "kickside.workflows.events:layout.viewport-set",
  LAYOUT_DIRECTION_SET: "kickside.workflows.events:layout.direction-set",
  PARAM_SET: "kickside.workflows.events:param.set",
  LABELS_SET: "kickside.workflows.events:labels.set",
  VERSION_PUBLISHED: "kickside.workflows.events:version.published",
  VERSION_RESTORED: "kickside.workflows.events:version.restored"
}, Sp = {
  [He.NODE_ADD]: Be.NODE_ADDED,
  [He.NODE_UPDATE]: Be.NODE_UPDATED,
  [He.NODE_REMOVE]: Be.NODE_REMOVED,
  [He.EDGE_ADD]: Be.EDGE_ADDED,
  [He.EDGE_UPDATE]: Be.EDGE_UPDATED,
  [He.EDGE_REMOVE]: Be.EDGE_REMOVED,
  [He.NOTE_ADD]: Be.NOTE_ADDED,
  [He.NOTE_UPDATE]: Be.NOTE_UPDATED,
  [He.NOTE_REMOVE]: Be.NOTE_REMOVED,
  [He.LAYOUT_SET_POSITION]: Be.LAYOUT_POSITION_SET,
  [He.LAYOUT_CLEAR_POSITION]: Be.LAYOUT_POSITION_CLEARED,
  [He.LAYOUT_SET_VIEWPORT]: Be.LAYOUT_VIEWPORT_SET,
  [He.LAYOUT_SET_DIRECTION]: Be.LAYOUT_DIRECTION_SET,
  [He.PARAM_SET]: Be.PARAM_SET,
  [He.LABELS_SET]: Be.LABELS_SET
}, Xr = ["retry_policy", "start_to_close_timeout", "schedule_to_close_timeout"];
function gt() {
  const e = globalThis.crypto;
  return e && typeof e.randomUUID == "function" ? e.randomUUID() : `id-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}
function Go(e) {
  const t = { id: e.id || gt(), kind: e.kind, title: e.title };
  e.ref && (t.ref = e.ref), e.config && (t.config = e.config);
  for (const n of Xr) e[n] !== void 0 && (t[n] = e[n]);
  return { type: He.NODE_ADD, body: t };
}
function Cp(e, t) {
  return { type: He.NODE_UPDATE, body: { id: e, ...t } };
}
function vc(e) {
  return { type: He.NODE_REMOVE, body: { id: e } };
}
function Yo(e) {
  const t = { id: e.id || gt(), source_id: e.source_id, target_id: e.target_id };
  return e.source_port && (t.source_port = e.source_port), e.target_port && (t.target_port = e.target_port), e.transform && (t.transform = e.transform), { type: He.EDGE_ADD, body: t };
}
function yr(e, t) {
  return { type: He.EDGE_UPDATE, body: { id: e, ...t } };
}
function Xo(e) {
  return { type: He.EDGE_REMOVE, body: { id: e } };
}
function Ja(e) {
  const t = { id: e.id || gt(), body: e.text };
  return e.kind && (t.kind = e.kind), e.width && (t.width = e.width), e.height && (t.height = e.height), e.color && (t.color = e.color), { type: He.NOTE_ADD, body: t };
}
function zb(e, t) {
  const n = { id: e };
  return t.text !== void 0 && (n.body = t.text), t.kind !== void 0 && (n.kind = t.kind), t.width !== void 0 && (n.width = t.width), t.height !== void 0 && (n.height = t.height), t.color !== void 0 && (n.color = t.color), { type: He.NOTE_UPDATE, body: n };
}
function gc(e) {
  return { type: He.NOTE_REMOVE, body: { id: e } };
}
function _t(e, t, n, i, o) {
  const r = { node_id: e, x: Math.round(t), y: Math.round(n) };
  return Number.isFinite(i) && i && (r.width = Math.round(i)), Number.isFinite(o) && o && (r.height = Math.round(o)), { type: He.LAYOUT_SET_POSITION, body: r };
}
function Hb(e) {
  return { type: He.LAYOUT_SET_DIRECTION, body: { direction: e } };
}
const mc = { type: "object", properties: {} };
function Ub() {
  const e = gt(), t = gt();
  return [
    Go({ id: e, kind: "start", title: "Start", config: { input_schema: mc } }),
    _t(e, 240, 80),
    Go({ id: t, kind: "finish", title: "Finish", config: { output_schema: mc } }),
    _t(t, 240, 340)
  ];
}
const qb = 2e3;
function yc(e) {
  const t = e.margin ?? 8, n = e.gap ?? 4, i = Math.max(0, e.viewportWidth), o = Math.max(0, e.viewportHeight), r = Math.max(0, i - t * 2), s = Math.min(Math.max(0, e.requestedWidth), r), a = e.align === "right" ? e.anchor.right - s : e.anchor.left, l = Math.max(t, Math.min(a, i - t - s)), c = Math.max(0, o - e.anchor.bottom - n - t), u = Math.max(0, e.anchor.top - n - t), d = c < e.requestedMaxHeight && u > c ? "above" : "below", h = d === "above" ? u : c, p = Math.round(Math.min(Math.max(0, e.requestedMaxHeight), h)), g = Math.min(Math.max(0, e.panelHeight ?? p), p), b = d === "above" ? e.anchor.top - n - g : e.anchor.bottom + n, y = e.containingBlockOrigin ?? { left: 0, top: 0 };
  return {
    left: Math.round(l - y.left),
    width: Math.round(s),
    maxHeight: p,
    side: d,
    top: Math.round(b - y.top)
  };
}
const to = /* @__PURE__ */ Ce({
  __name: "AnchoredPanel",
  props: {
    open: { type: Boolean },
    anchor: {},
    align: { default: "left" },
    width: { default: "anchor" },
    minWidth: { default: 0 },
    maxHeight: { default: 340 },
    gap: { default: 4 },
    zIndex: { default: qb }
  },
  emits: ["update:open"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = G(null), r = G({ position: "fixed", visibility: "hidden" });
    function s() {
      const b = n.anchor, y = o.value;
      if (!b || !y) return;
      const E = b.getBoundingClientRect(), S = n.width === "anchor" ? Math.max(n.minWidth, E.width) : Math.max(n.minWidth, n.width), $ = {
        anchor: E,
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
        requestedWidth: S,
        requestedMaxHeight: n.maxHeight,
        align: n.align,
        gap: n.gap
      }, m = yc($);
      Object.assign(y.style, {
        position: "fixed",
        left: "0px",
        top: "0px",
        right: "auto",
        bottom: "auto",
        width: `${m.width}px`,
        maxHeight: `${m.maxHeight}px`,
        visibility: "hidden"
      });
      const N = y.getBoundingClientRect(), _ = yc({
        ...$,
        containingBlockOrigin: { left: N.left, top: N.top },
        panelHeight: N.height
      }), T = {
        position: "fixed",
        left: `${_.left}px`,
        top: `${_.top}px`,
        width: `${_.width}px`,
        maxHeight: `${_.maxHeight}px`,
        "--anchored-panel-available-height": `${_.maxHeight}px`,
        margin: "0",
        zIndex: String(n.zIndex),
        visibility: "visible"
      };
      r.value = T;
    }
    let a = null, l = !1;
    function c() {
      l || !n.open || (l = !0, requestAnimationFrame(() => {
        l = !1, n.open && s();
      }));
    }
    function u() {
      typeof ResizeObserver > "u" || (a = new ResizeObserver(c), o.value && a.observe(o.value), n.anchor && a.observe(n.anchor));
    }
    function d() {
      a?.disconnect(), a = null, l = !1;
    }
    Ne(() => n.open, async (b) => {
      d(), b && (r.value = { position: "fixed", visibility: "hidden" }, await ze(), s(), u());
    }, { immediate: !0 });
    function h(b) {
      if (!n.open) return;
      const y = b.composedPath();
      o.value && y.includes(o.value) || n.anchor && y.includes(n.anchor) || i("update:open", !1);
    }
    function p(b) {
      !n.open || b.key !== "Escape" || (b.preventDefault(), b.stopImmediatePropagation(), i("update:open", !1));
    }
    function g() {
      n.open && s();
    }
    return document.addEventListener("click", h), document.addEventListener("keydown", p, !0), window.addEventListener("resize", g), window.addEventListener("scroll", g, !0), rt(() => {
      d(), document.removeEventListener("click", h), document.removeEventListener("keydown", p, !0), window.removeEventListener("resize", g), window.removeEventListener("scroll", g, !0);
    }), (b, y) => e.open ? (w(), C("div", {
      key: 0,
      ref_key: "panel",
      ref: o,
      class: "anchored-panel",
      style: Ge(r.value)
    }, [
      Ye(b.$slots, "default")
    ], 4)) : Y("", !0);
  }
}), Wb = { class: "kx-head-icon" }, jb = { class: "kx-head-text" }, Gb = { class: "wf-head-title-row" }, Yb = { class: "kx-head-actions" }, Xb = { class: "wf-view-lbl" }, Kb = {
  key: 0,
  class: "wf-filter-count"
}, Zb = { class: "wf-pop-head" }, Jb = { class: "wf-pop-chips" }, Qb = ["onClick"], e1 = { class: "wf-pop-sec" }, t1 = { class: "wf-pop-chips wf-pop-chips--scroll" }, n1 = ["onClick"], o1 = {
  key: 0,
  class: "wf-pop-chip-cnt"
}, i1 = {
  key: 0,
  class: "wf-pop-empty"
}, r1 = "Build Workflows from steps, tools, and AI agents. Publish them to use them in Automations, other Workflows, or agents.", s1 = /* @__PURE__ */ Ce({
  __name: "WorkflowListHeader",
  props: {
    totalCount: {},
    filteredCount: { default: null },
    labelCounts: { default: () => [] },
    labelVocab: { default: () => [] },
    q: {},
    selectedLabels: { default: () => [] },
    statusFilter: { default: null },
    groupBy: {},
    viewMode: { default: "list" }
  },
  emits: ["update:q", "update:selectedLabels", "update:statusFilter", "update:groupBy", "update:viewMode", "create-folder", "import", "create"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = [
      { label: "List", value: "list", icon: "tabler:list" },
      { label: "Cards", value: "cards", icon: "tabler:layout-grid" }
    ], r = [
      { label: "Folder", compactLabel: "Group: Folder", value: "folder" },
      { label: "Label", compactLabel: "Group: Label", value: "label" },
      { label: "Status", compactLabel: "Group: Status", value: "status" },
      { label: "Flat", compactLabel: "Group: Flat", value: "flat" }
    ], s = [
      { value: null, label: "All" },
      { value: "published", label: "Published" },
      { value: "edits", label: "Draft edits" },
      { value: "draft", label: "Draft" }
    ], a = G(null), l = G(!1), c = G(null), u = G(""), d = W(() => n.labelCounts.length ? n.labelCounts : n.labelVocab.map((T) => ({ label: T, count: 0 }))), h = W(() => {
      const T = u.value.trim().toLowerCase();
      return T ? d.value.filter((M) => M.label.toLowerCase().includes(T)) : d.value;
    }), p = W(() => (n.statusFilter ? 1 : 0) + n.selectedLabels.length), g = W(() => n.totalCount === null ? "0" : n.filteredCount !== null && n.filteredCount !== n.totalCount ? `${n.filteredCount} / ${n.totalCount}` : String(n.totalCount));
    function b(T) {
      T && i("update:viewMode", T);
    }
    function y(T) {
      T && i("update:groupBy", T);
    }
    function E(T) {
      c.value = T.currentTarget instanceof HTMLElement ? T.currentTarget : null, l.value = !l.value;
    }
    function S(T) {
      const M = T.toLowerCase(), D = n.selectedLabels.some((z) => z.toLowerCase() === M) ? n.selectedLabels.filter((z) => z.toLowerCase() !== M) : [...n.selectedLabels, T];
      i("update:selectedLabels", D);
    }
    function $(T) {
      const M = T.toLowerCase();
      return n.selectedLabels.some((A) => A.toLowerCase() === M);
    }
    function m() {
      i("update:statusFilter", null), i("update:selectedLabels", []), u.value = "";
    }
    function N() {
      a.value?.querySelectorAll('[data-testid="view-mode"] button')?.forEach((A, D) => {
        const z = o[D]?.label;
        z && A.setAttribute("aria-label", z);
      }), a.value?.querySelectorAll('[data-testid="group-by-seg"] button')?.forEach((A, D) => {
        const z = r[D]?.label;
        z && A.setAttribute("aria-label", `Group by ${z}`);
      });
    }
    je(N), hw(N);
    function _(T) {
      return T.currentTarget instanceof HTMLElement ? T.currentTarget : null;
    }
    return (T, M) => (w(), C("header", {
      ref_key: "headerEl",
      ref: a,
      class: "kx-head wf-head-unified"
    }, [
      v("div", Wb, [
        V(f(se), {
          icon: "tabler:route",
          "aria-hidden": "true"
        })
      ]),
      v("div", jb, [
        v("div", Gb, [
          v("h1", {
            class: "kx-title",
            title: r1
          }, "Workflows"),
          v("span", {
            class: _e(["kx-count-muted wf-count-badge", { "kx-count--pending": e.totalCount === null }])
          }, j(g.value), 3)
        ])
      ]),
      v("div", Yb, [
        V(f(mr), {
          "data-testid": "view-mode",
          class: "kx-seg wf-view-seg",
          "model-value": e.viewMode,
          options: [...o],
          "option-label": "label",
          "option-value": "value",
          "aria-label": "View mode",
          "allow-empty": !1,
          "onUpdate:modelValue": b
        }, {
          option: ae(({ option: A }) => [
            V(f(se), {
              icon: A.icon,
              class: "wf-seg-ico",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            v("span", Xb, j(A.label), 1)
          ]),
          _: 1
        }, 8, ["model-value", "options"]),
        V(f(mr), {
          "data-testid": "group-by-seg",
          class: "kx-seg wf-group-seg",
          "model-value": e.groupBy,
          options: [...r],
          "option-label": "label",
          "option-value": "value",
          "aria-label": "Group workflows by",
          "allow-empty": !1,
          "onUpdate:modelValue": y
        }, null, 8, ["model-value", "options"]),
        V(f(zt), {
          "data-testid": "group-by-select",
          class: "wf-group-select wf-label-select",
          "model-value": e.groupBy,
          options: [...r],
          "option-label": "compactLabel",
          "option-value": "value",
          title: "Group workflows by",
          "aria-label": "Group workflows by",
          "onUpdate:modelValue": y
        }, null, 8, ["model-value", "options"]),
        V(f(mp), { class: "kx-search" }, {
          default: ae(() => [
            V(f(yp), null, {
              default: ae(() => [
                V(f(se), {
                  icon: "tabler:search",
                  class: "kx-search-ico",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }),
            V(f(ct), {
              value: e.q,
              class: "kx-search-input",
              type: "text",
              placeholder: "Search…",
              title: "Search workflows",
              "aria-label": "Search Workflows",
              onInput: M[0] || (M[0] = (A) => i("update:q", A.target.value))
            }, null, 8, ["value"])
          ]),
          _: 1
        }),
        V(f(ye), {
          "data-testid": "filter-workflows",
          class: "wf-filter-btn",
          severity: p.value > 0 ? void 0 : "secondary",
          outlined: p.value === 0,
          "aria-expanded": l.value,
          "aria-haspopup": "dialog",
          "aria-label": "Filter workflows",
          onClick: Re(E, ["stop"])
        }, {
          default: ae(() => [
            V(f(se), {
              icon: "tabler:filter",
              "aria-hidden": "true"
            }),
            M[7] || (M[7] = v("span", { class: "wf-btn-lbl-md" }, "Filter", -1)),
            p.value > 0 ? (w(), C("span", Kb, j(p.value), 1)) : Y("", !0)
          ]),
          _: 1
        }, 8, ["severity", "outlined", "aria-expanded"]),
        V(f(ye), {
          "data-testid": "create-folder",
          class: "wf-folder-btn",
          severity: "secondary",
          outlined: "",
          title: "Create a new workflow folder",
          "aria-label": "New folder",
          onClick: M[1] || (M[1] = (A) => i("create-folder", _(A)))
        }, {
          default: ae(() => [
            V(f(se), {
              icon: "tabler:folder-plus",
              "aria-hidden": "true"
            }),
            M[8] || (M[8] = v("span", { class: "wf-btn-lbl-lg" }, "New folder", -1))
          ]),
          _: 1
        }),
        V(f(ye), {
          "data-testid": "import-workflow",
          class: "wf-import-btn",
          severity: "secondary",
          outlined: "",
          title: "Import a Workflow JSON file",
          "aria-label": "Import workflow",
          onClick: M[2] || (M[2] = (A) => i("import", _(A)))
        }, {
          default: ae(() => [
            V(f(se), {
              icon: "tabler:file-import",
              "aria-hidden": "true"
            }),
            M[9] || (M[9] = v("span", { class: "wf-btn-lbl-xl" }, "Import", -1))
          ]),
          _: 1
        }),
        V(f(ye), {
          "data-testid": "create-workflow",
          "aria-label": "New Workflow",
          onClick: M[3] || (M[3] = (A) => i("create", _(A)))
        }, {
          default: ae(() => [
            V(f(se), {
              icon: "tabler:plus",
              "aria-hidden": "true"
            }),
            M[10] || (M[10] = v("span", { class: "wf-btn-lbl-sm" }, "New Workflow", -1))
          ]),
          _: 1
        })
      ]),
      V(to, {
        open: l.value,
        "onUpdate:open": M[6] || (M[6] = (A) => l.value = A),
        anchor: c.value,
        align: "right",
        width: 320
      }, {
        default: ae(() => [
          v("div", {
            class: "wf-popover",
            role: "dialog",
            "aria-label": "Filter workflows",
            onClick: M[5] || (M[5] = Re(() => {
            }, ["stop"]))
          }, [
            v("div", Zb, [
              M[11] || (M[11] = v("span", null, "Filter workflows", -1)),
              p.value > 0 ? (w(), C("button", {
                key: 0,
                type: "button",
                class: "wf-pop-link",
                onClick: m
              }, "Reset")) : Y("", !0)
            ]),
            M[12] || (M[12] = v("div", { class: "wf-pop-sec" }, "Status", -1)),
            v("div", Jb, [
              (w(), C(de, null, Te(s, (A) => v("button", {
                key: A.label,
                type: "button",
                class: _e(["wf-pop-chip", { "is-selected": e.statusFilter === A.value }]),
                onClick: (D) => i("update:statusFilter", A.value)
              }, j(A.label), 11, Qb)), 64))
            ]),
            d.value.length ? (w(), C(de, { key: 0 }, [
              v("div", e1, "Labels (" + j(d.value.length) + ")", 1),
              V(f(ct), {
                modelValue: u.value,
                "onUpdate:modelValue": M[4] || (M[4] = (A) => u.value = A),
                class: "wf-pop-input",
                type: "text",
                placeholder: "Search labels…",
                "aria-label": "Search labels"
              }, null, 8, ["modelValue"]),
              v("div", t1, [
                (w(!0), C(de, null, Te(h.value, (A) => (w(), C("button", {
                  key: A.label,
                  type: "button",
                  class: _e(["wf-pop-chip", { "is-selected": $(A.label) }]),
                  onClick: (D) => S(A.label)
                }, [
                  v("span", null, j(A.label), 1),
                  A.count > 0 ? (w(), C("span", o1, j(A.count), 1)) : Y("", !0)
                ], 10, n1))), 128)),
                h.value.length ? Y("", !0) : (w(), C("span", i1, "No matching labels"))
              ])
            ], 64)) : Y("", !0)
          ])
        ]),
        _: 1
      }, 8, ["open", "anchor"])
    ], 512));
  }
}), a1 = { key: 0 }, Np = /* @__PURE__ */ Ce({
  __name: "ComponentDeletion",
  props: {
    state: {}
  },
  emits: ["retry"],
  setup(e) {
    const t = e, n = W(() => t.state.deletion_job === null || ["dead", "cancelled"].includes(t.state.deletion_job?.status || ""));
    return (i, o) => e.state.deleting_at ? (w(), C("span", {
      key: 0,
      class: "component-deletion",
      role: "status",
      onClick: o[1] || (o[1] = Re(() => {
      }, ["stop"])),
      onKeydown: o[2] || (o[2] = Re(() => {
      }, ["stop"]))
    }, [
      n.value ? (w(), C(de, { key: 0 }, [
        v("span", null, [
          o[3] || (o[3] = me("Deletion failed", -1)),
          e.state.deletion_job?.last_error ? (w(), C("span", a1, ": " + j(e.state.deletion_job.last_error), 1)) : Y("", !0)
        ]),
        V(f(ye), {
          label: "Retry deletion",
          severity: "secondary",
          size: "small",
          outlined: "",
          onClick: o[0] || (o[0] = Re((r) => i.$emit("retry"), ["stop"]))
        })
      ], 64)) : (w(), C(de, { key: 1 }, [
        V(f(xt), {
          class: "component-deletion-spinner",
          "aria-label": "Deletion in progress"
        }),
        o[4] || (o[4] = v("span", null, "Deleting…", -1))
      ], 64))
    ], 32)) : Y("", !0);
  }
});
function Gl(e) {
  return `${(e || "").normalize("NFKD").replace(/[^\w\s-]/g, "").trim().replace(/[\s_]+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "").toLowerCase() || "flow"}.flow.json`;
}
function Kr(e, t) {
  if (typeof document > "u") return;
  const n = new Blob([JSON.stringify(t, null, 2)], { type: "application/json" }), i = URL.createObjectURL(n), o = document.createElement("a");
  o.href = i, o.download = e, document.body.appendChild(o), o.click(), o.remove(), URL.revokeObjectURL(i);
}
const l1 = ["viewBox"], u1 = ["d"], c1 = ["x", "y", "width", "height"], d1 = ["x", "y"], f1 = ["x", "y"], p1 = {
  key: 0,
  points: "7 5 18 12 7 19 7 5",
  fill: "currentColor",
  stroke: "none"
}, h1 = {
  key: 6,
  points: "20 6 9 17 4 12"
}, v1 = {
  key: 7,
  points: "13 2 3 14 12 14 11 22 21 10 12 10 13 2"
}, g1 = ["x", "y"], m1 = ["cx", "cy"], y1 = {
  key: 1,
  class: "wf-dag-empty"
}, Ip = /* @__PURE__ */ Ce({
  __name: "MiniDagPreview",
  props: {
    preview: { default: null },
    width: { default: 420 },
    height: { default: 134 },
    topPad: { default: 32 },
    lazy: { type: Boolean, default: !1 },
    runTone: { default: "" }
  },
  setup(e) {
    const t = e, n = G(null), i = G(!t.lazy);
    let o = null;
    je(() => {
      if (!(!t.lazy || i.value)) {
        if (typeof IntersectionObserver > "u" || !n.value) {
          i.value = !0;
          return;
        }
        o = new IntersectionObserver(
          (s) => {
            s.some((a) => a.isIntersecting) && (i.value = !0, o?.disconnect(), o = null);
          },
          { rootMargin: "200px 0px" }
        ), o.observe(n.value);
      }
    }), rt(() => {
      o?.disconnect(), o = null;
    });
    const r = W(() => {
      const s = t.preview;
      if (!s || !s.nodes.length) return { nodes: [], edges: [] };
      const a = s.nodes.slice(0, 12), l = [...new Set(a.map((M) => Math.round(M.x / 10) * 10))].sort((M, A) => M - A), c = /* @__PURE__ */ new Map();
      l.forEach((M, A) => c.set(M, A));
      const u = Math.max(1, l.length), d = 14, h = u >= 6 ? 10 : 14, p = Math.min(82, Math.max(46, Math.floor((t.width - d * 2 - h * (u - 1)) / u))), g = 24, b = u * p + (u - 1) * h, y = Math.max(d, (t.width - b) / 2), E = t.topPad, $ = Math.max(g, t.height - E - 14 - g), m = Math.max(4, Math.floor((p - 24) / 4.8)), N = /* @__PURE__ */ new Map();
      a.forEach((M, A) => {
        const D = c.get(Math.round(M.x / 10) * 10) ?? 0, z = N.get(D) ?? [];
        z.push(A), N.set(D, z);
      });
      const _ = new Array(a.length);
      for (const [M, A] of N.entries()) {
        A.sort((R, J) => a[R].y - a[J].y);
        const D = A.length, z = y + M * (p + h);
        A.forEach((R, J) => {
          const k = a[R];
          let I;
          if (D === 1)
            I = E + k.y / 100 * $;
          else {
            const P = Math.min(g + 10, $ / Math.max(1, D - 1)), L = P * (D - 1);
            I = E + ($ - L) / 2 + J * P;
          }
          const x = k.l.length > m ? `${k.l.slice(0, m - 1)}…` : k.l;
          _[R] = { id: k.id, k: k.k, label: x, x: z, y: I, w: p, h: g };
        });
      }
      const T = [];
      return s.edges.slice(0, 24).forEach((M, A) => {
        const D = _[M[0]], z = _[M[1]];
        if (!D || !z) return;
        const R = D.x + D.w, J = D.y + D.h / 2, k = z.x, I = z.y + z.h / 2, x = Math.max(10, Math.abs(k - R) * 0.48), P = `M ${R.toFixed(1)} ${J.toFixed(1)} C ${(R + x).toFixed(1)} ${J.toFixed(1)}, ${(k - x).toFixed(1)} ${I.toFixed(1)}, ${k.toFixed(1)} ${I.toFixed(1)}`;
        T.push({ key: `e-${A}`, d: P, branch: M[2] ?? "" });
      }), { nodes: _, edges: T };
    });
    return (s, a) => (w(), C("div", {
      ref_key: "hostEl",
      ref: n,
      class: "wf-dag-wrap"
    }, [
      i.value && r.value.nodes.length ? (w(), C("svg", {
        key: 0,
        class: "wf-dag-svg",
        viewBox: `0 0 ${e.width} ${e.height}`,
        preserveAspectRatio: "xMidYMid meet",
        "aria-hidden": "true"
      }, [
        (w(!0), C(de, null, Te(r.value.edges, (l) => (w(), C("path", {
          key: l.key,
          d: l.d,
          fill: "none",
          class: _e(["wf-dag-edge", [
            l.branch === "error" && "wf-dag-edge--err",
            l.branch !== "error" && e.runTone === "ok" && "wf-dag-edge--ok"
          ]])
        }, null, 10, u1))), 128)),
        (w(!0), C(de, null, Te(r.value.nodes, (l) => (w(), C("g", {
          key: l.id,
          class: _e(["wf-dag-node", `wf-dag-node--${l.k}`])
        }, [
          v("rect", {
            x: l.x,
            y: l.y,
            width: l.w,
            height: l.h,
            rx: "6",
            class: "wf-dag-node-bg"
          }, null, 8, c1),
          v("rect", {
            x: l.x + 3,
            y: l.y + 4,
            width: "16",
            height: "16",
            rx: "4",
            class: "wf-dag-node-ico-bg"
          }, null, 8, d1),
          (w(), C("svg", {
            x: l.x + 6,
            y: l.y + 7,
            width: "10",
            height: "10",
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "2.4",
            "stroke-linecap": "round",
            "stroke-linejoin": "round",
            class: "wf-dag-node-ico"
          }, [
            l.k === "trigger" ? (w(), C("polygon", p1)) : l.k === "agent" ? (w(), C(de, { key: 1 }, [
              a[0] || (a[0] = v("rect", {
                x: "5",
                y: "7",
                width: "14",
                height: "11",
                rx: "2"
              }, null, -1)),
              a[1] || (a[1] = v("path", { d: "M12 7V4M9 12h.01M15 12h.01" }, null, -1))
            ], 64)) : l.k === "condition" ? (w(), C(de, { key: 2 }, [
              a[2] || (a[2] = v("circle", {
                cx: "6",
                cy: "6",
                r: "2.2"
              }, null, -1)),
              a[3] || (a[3] = v("circle", {
                cx: "18",
                cy: "6",
                r: "2.2"
              }, null, -1)),
              a[4] || (a[4] = v("circle", {
                cx: "12",
                cy: "18",
                r: "2.2"
              }, null, -1)),
              a[5] || (a[5] = v("path", { d: "M6 8.2v2a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3v-2M12 13.2V16" }, null, -1))
            ], 64)) : l.k === "tool" ? (w(), C(de, { key: 3 }, [
              a[6] || (a[6] = v("polyline", { points: "16 18 22 12 16 6" }, null, -1)),
              a[7] || (a[7] = v("polyline", { points: "8 6 2 12 8 18" }, null, -1))
            ], 64)) : l.k === "review" ? (w(), C(de, { key: 4 }, [
              a[8] || (a[8] = v("polyline", { points: "22 12 16 12 14 15 10 15 8 12 2 12" }, null, -1)),
              a[9] || (a[9] = v("path", { d: "M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" }, null, -1))
            ], 64)) : l.k === "subflow" ? (w(), C(de, { key: 5 }, [
              a[10] || (a[10] = v("rect", {
                x: "3",
                y: "3",
                width: "7",
                height: "7",
                rx: "1"
              }, null, -1)),
              a[11] || (a[11] = v("rect", {
                x: "14",
                y: "14",
                width: "7",
                height: "7",
                rx: "1"
              }, null, -1)),
              a[12] || (a[12] = v("path", { d: "M10 6.5h4a2 2 0 0 1 2 2V14" }, null, -1))
            ], 64)) : l.k === "end" ? (w(), C("polyline", h1)) : (w(), C("polygon", v1))
          ], 8, f1)),
          v("text", {
            x: l.x + 22,
            y: l.y + 15.2,
            class: "wf-dag-node-lbl"
          }, j(l.label), 9, g1),
          e.runTone === "ok" || e.runTone === "error" ? (w(), C("circle", {
            key: 0,
            cx: l.x + l.w - 4,
            cy: l.y + 4,
            r: "2.4",
            class: _e(["wf-dag-run-dot", e.runTone === "error" ? "wf-dag-run-dot--err" : "wf-dag-run-dot--ok"])
          }, null, 10, m1)) : Y("", !0)
        ], 2))), 128))
      ], 8, l1)) : (w(), C("div", y1, "No steps yet"))
    ], 512));
  }
}), w1 = {
  class: "wf-table-head",
  role: "row"
}, b1 = {
  key: 0,
  role: "columnheader"
}, k1 = ["onClick", "onKeydown", "onDragover", "onDragleave", "onDrop"], _1 = ["title"], $1 = { class: "wf-group-count" }, E1 = {
  key: 2,
  class: "wf-group-summary"
}, x1 = ["aria-label", "onClick"], S1 = ["aria-label", "onClick"], C1 = ["tabindex", "aria-disabled", "draggable", "onDragstart", "onClick", "onKeydown"], N1 = {
  class: "wf-row-main",
  role: "cell"
}, I1 = {
  key: 0,
  class: "wf-drag-grip",
  "aria-hidden": "true",
  title: "Drag to another folder"
}, M1 = { class: "wf-row-ico" }, T1 = { class: "wf-row-text" }, O1 = { class: "wf-title-line" }, A1 = { class: "wf-row-name" }, R1 = ["title"], D1 = ["title", "aria-label", "disabled", "onClick"], P1 = ["aria-label", "disabled", "onClick"], L1 = { key: 0 }, B1 = ["title"], V1 = {
  key: 2,
  class: "wf-row-sub"
}, F1 = {
  key: 0,
  class: "wf-folder-cell",
  role: "cell",
  "data-label": "Folder"
}, z1 = ["title"], H1 = { class: "wf-folder-pill-name" }, U1 = {
  key: 1,
  class: "wf-folder-pill wf-folder-pill--uncat"
}, q1 = ["aria-label", "title", "onClick"], W1 = ["title"], j1 = {
  key: 0,
  class: "wf-fs-extra"
}, G1 = {
  key: 1,
  class: "wf-flow-empty"
}, Y1 = {
  class: "wf-status-cell",
  role: "cell",
  "data-label": "Status"
}, X1 = {
  class: "wf-lastrun",
  role: "cell",
  "data-label": "Last run"
}, K1 = ["title"], Z1 = {
  key: 1,
  class: "wf-last-run-meta"
}, J1 = {
  class: "wf-row-updated",
  role: "cell",
  "data-label": "Updated"
}, Q1 = ["aria-label"], e0 = { class: "wf-pop-head" }, t0 = ["title"], n0 = { class: "wf-pop-sec" }, o0 = { class: "wf-pop-chips" }, i0 = ["aria-label", "disabled", "onClick"], r0 = {
  key: 0,
  class: "wf-pop-empty"
}, s0 = {
  key: 0,
  class: "wf-pop-chips wf-pop-chips--scroll"
}, a0 = ["disabled", "onClick"], l0 = ["aria-label"], u0 = { class: "wf-dag-pop-head" }, c0 = { class: "wf-dag-pop-titles" }, d0 = { class: "wf-dag-pop-name" }, f0 = { class: "wf-dag-pop-sub" }, p0 = { class: "wf-dag-pop-canvas" }, h0 = { class: "wf-dag-pop-foot" }, v0 = { class: "wf-dag-pop-meta" }, g0 = ["onClick"], m0 = { class: "wf-menu-grow" }, y0 = ["disabled", "title"], w0 = /* @__PURE__ */ Ce({
  __name: "WorkflowTable",
  props: {
    items: {},
    folders: { default: () => [] },
    allLabels: { default: () => [] },
    showFolderCol: { type: Boolean, default: !1 },
    draggable: { type: Boolean, default: !1 }
  },
  emits: ["open", "labels-saved", "label-error", "export-error", "share", "ask-delete", "toggle-group", "move-to-folder", "rename-folder", "delete-folder"],
  setup(e, { emit: t }) {
    function n(ee) {
      return ee === "published" ? "success" : "warn";
    }
    function i(ee) {
      return ee.lastRun.present ? ee.lastRun.tone === "ok" ? "success" : ee.lastRun.tone === "error" ? "danger" : "info" : "secondary";
    }
    function o(ee) {
      switch (ee) {
        case "trigger":
          return "tabler:player-play";
        case "agent":
          return "tabler:robot";
        case "condition":
          return "tabler:git-branch";
        case "tool":
          return "tabler:code";
        case "review":
          return "tabler:inbox";
        case "subflow":
          return "tabler:subtask";
        case "end":
          return "tabler:check";
        default:
          return "tabler:bolt";
      }
    }
    const r = e, s = t, a = G(null), l = G(null), c = G(""), u = G(""), d = G(null), h = W({
      get: () => a.value !== null,
      set: (ee) => {
        ee || z();
      }
    }), p = W(() => A(a.value)), g = G(null), b = G(null), y = W({
      get: () => g.value !== null,
      set: (ee) => {
        ee || J();
      }
    }), E = W(() => A(g.value)), S = G(null), $ = G(""), m = G(null), N = W({
      get: () => S.value !== null,
      set: (ee) => {
        ee || U();
      }
    }), _ = W(() => A(S.value)), T = G(null), M = G(null);
    function A(ee) {
      if (!ee) return null;
      const X = r.items.find((q) => q.kind === "row" && q.row.id === ee);
      return X?.kind === "row" ? X.row : null;
    }
    function D(ee, X) {
      if (X.stopPropagation(), U(), J(), a.value === ee) {
        z();
        return;
      }
      a.value = ee, l.value = X.currentTarget instanceof HTMLElement ? X.currentTarget : null, c.value = "", s("label-error", ""), ze(() => {
        const q = d.value?.$el;
        q instanceof HTMLInputElement && q.focus();
      });
    }
    function z() {
      a.value = null, l.value = null, c.value = "";
    }
    function R(ee, X) {
      if (X.stopPropagation(), U(), z(), g.value === ee) {
        J();
        return;
      }
      g.value = ee, b.value = X.currentTarget instanceof HTMLElement ? X.currentTarget : null;
    }
    function J() {
      g.value = null, b.value = null;
    }
    const k = W(() => {
      const ee = p.value;
      if (!ee) return [];
      const X = new Set(ee.labels.map((ce) => ce.toLowerCase())), q = c.value.trim().toLowerCase();
      return r.allLabels.filter((ce) => !X.has(ce.toLowerCase()) && (!q || ce.toLowerCase().includes(q))).slice(0, 14);
    });
    async function I(ee, X) {
      u.value = ee, s("label-error", "");
      try {
        const q = await Wl(ee, X);
        s("labels-saved", ee, q);
      } catch (q) {
        s("label-error", We(q, "Couldn’t update labels."));
      } finally {
        u.value = "";
      }
    }
    async function x(ee, X) {
      const q = X ?? c.value, ce = Fn(ee.labels), be = Ep(ce, q);
      X || (c.value = ""), be !== ce && await I(ee.id, be);
    }
    async function P(ee, X) {
      await I(ee.id, xp(Fn(ee.labels), X));
    }
    function L(ee, X) {
      if (X.stopPropagation(), z(), J(), S.value === ee) {
        U();
        return;
      }
      S.value = ee, m.value = X.currentTarget instanceof HTMLElement ? X.currentTarget : null;
    }
    function U() {
      S.value = null, m.value = null;
    }
    async function te(ee) {
      U(), $.value = ee.id, s("export-error", "");
      try {
        const X = await jl(ee.id);
        Kr(Gl(ee.title), X);
      } catch (X) {
        s("export-error", We(X, "Couldn’t export this Workflow."));
      } finally {
        $.value = "";
      }
    }
    function Q(ee, X) {
      r.draggable && (T.value = ee, X.dataTransfer?.setData("text/plain", ee));
    }
    function le() {
      T.value = null, M.value = null;
    }
    function Z(ee, X) {
      !r.draggable || !T.value || (X.preventDefault(), M.value = ee);
    }
    function ie(ee, X) {
      if (!r.draggable || ee === void 0) return;
      X.preventDefault();
      const q = T.value || X.dataTransfer?.getData("text/plain") || "";
      T.value = null, M.value = null, q && s("move-to-folder", q, ee);
    }
    function ne(ee) {
      return ee.slice(2).join(", ");
    }
    return (ee, X) => (w(), C(de, null, [
      v("div", {
        class: _e(["kx-list wf-table", { "wf-table--with-folder": e.showFolderCol }]),
        role: "table",
        "aria-label": "Workflows"
      }, [
        v("div", w1, [
          X[19] || (X[19] = v("span", { role: "columnheader" }, "Workflow & Labels", -1)),
          e.showFolderCol ? (w(), C("span", b1, "Folder")) : Y("", !0),
          X[20] || (X[20] = v("span", {
            class: "wf-col-flow",
            role: "columnheader"
          }, "Flow Preview", -1)),
          X[21] || (X[21] = v("span", { role: "columnheader" }, "Status", -1)),
          X[22] || (X[22] = v("span", { role: "columnheader" }, "Last run", -1)),
          X[23] || (X[23] = v("span", {
            role: "columnheader",
            class: "wf-th-right"
          }, "Updated", -1)),
          X[24] || (X[24] = v("span", {
            role: "columnheader",
            class: "wf-sr-only"
          }, "Actions", -1))
        ]),
        (w(!0), C(de, null, Te(e.items, (q) => (w(), C(de, {
          key: q.key
        }, [
          q.kind === "header" ? (w(), C("div", {
            key: 0,
            class: _e(["wf-group-head", {
              "wf-group-head--empty": q.empty,
              "is-collapsed": q.collapsed,
              "is-drag-over": M.value === q.key
            }]),
            role: "row",
            tabindex: "0",
            onClick: (ce) => s("toggle-group", q.key),
            onKeydown: [
              nt(Re((ce) => s("toggle-group", q.key), ["prevent"]), ["enter"]),
              nt(Re((ce) => s("toggle-group", q.key), ["prevent"]), ["space"])
            ],
            onDragover: (ce) => Z(q.key, ce),
            onDragleave: (ce) => M.value === q.key && (M.value = null),
            onDrop: (ce) => ie(q.folderId, ce)
          }, [
            V(f(se), {
              icon: "tabler:chevron-down",
              class: "wf-group-chev",
              "aria-hidden": "true"
            }),
            q.color ? (w(), C("span", {
              key: 0,
              class: _e(["wf-folder-dot", `wf-dot--${q.color}`]),
              "aria-hidden": "true"
            }, null, 2)) : (w(), ue(f(se), {
              key: 1,
              icon: q.empty ? "tabler:tag-off" : "tabler:tag",
              "aria-hidden": "true"
            }, null, 8, ["icon"])),
            v("span", {
              class: "wf-group-title",
              title: q.header
            }, j(q.header), 9, _1),
            v("span", $1, j(q.count), 1),
            q.summary ? (w(), C("span", E1, j(q.summary), 1)) : Y("", !0),
            q.editable && q.folderId ? (w(), C("span", {
              key: 3,
              class: "wf-group-actions",
              onClick: X[0] || (X[0] = Re(() => {
              }, ["stop"]))
            }, [
              v("button", {
                type: "button",
                class: "wf-group-act-btn",
                "aria-label": `Rename ${q.header}`,
                title: "Rename folder",
                onClick: (ce) => s("rename-folder", q.folderId)
              }, [
                V(f(se), {
                  icon: "tabler:pencil",
                  "aria-hidden": "true"
                }),
                X[25] || (X[25] = v("span", null, "Rename", -1))
              ], 8, x1),
              v("button", {
                type: "button",
                class: "wf-group-act-btn wf-group-act-btn--danger",
                "aria-label": `Delete ${q.header}`,
                title: "Delete folder (keeps workflows)",
                onClick: (ce) => s("delete-folder", q.folderId)
              }, [
                V(f(se), {
                  icon: "tabler:trash",
                  "aria-hidden": "true"
                })
              ], 8, S1)
            ])) : Y("", !0)
          ], 42, k1)) : (w(), C("div", {
            key: 1,
            class: _e(["kx-row wf-row", {
              "kx-row-deleting": !!q.row.deleting_at,
              "is-dragging": T.value === q.row.id
            }]),
            role: "row",
            tabindex: q.row.deleting_at ? -1 : 0,
            "aria-disabled": q.row.deleting_at ? "true" : void 0,
            draggable: e.draggable && !q.row.deleting_at,
            onDragstart: (ce) => Q(q.row.id, ce),
            onDragend: le,
            onClick: (ce) => !q.row.deleting_at && s("open", q.row.id),
            onKeydown: nt(Re((ce) => !q.row.deleting_at && s("open", q.row.id), ["self"]), ["enter"])
          }, [
            v("span", N1, [
              e.draggable ? (w(), C("span", I1, [
                V(f(se), { icon: "tabler:grip-vertical" })
              ])) : Y("", !0),
              v("span", M1, [
                V(f(se), {
                  icon: "tabler:route",
                  "aria-hidden": "true"
                })
              ]),
              v("span", T1, [
                v("span", O1, [
                  Vt((w(), C("span", A1, [
                    me(j(q.row.title), 1)
                  ])), [
                    [f(xw)]
                  ]),
                  v("span", {
                    class: "wf-labels-cell",
                    role: "group",
                    "aria-label": "Labels",
                    onClick: X[1] || (X[1] = Re(() => {
                    }, ["stop"]))
                  }, [
                    (w(!0), C(de, null, Te(q.row.labels, (ce, be) => (w(), C("span", {
                      key: ce,
                      class: _e(["wf-label-chip", be >= 2 && "wf-label-chip--overflow"])
                    }, [
                      v("span", {
                        class: "wf-label-chip-text",
                        title: ce
                      }, j(ce), 9, R1)
                    ], 2))), 128)),
                    q.row.labels.length > 2 ? (w(), C("button", {
                      key: 0,
                      type: "button",
                      class: "wf-label-more",
                      title: ne(q.row.labels),
                      "aria-label": `Manage all ${q.row.labels.length} labels for ${q.row.title}`,
                      disabled: !!q.row.deleting_at || u.value === q.row.id,
                      onClick: Re((ce) => D(q.row.id, ce), ["stop"])
                    }, "+" + j(q.row.labels.length - 2), 9, D1)) : (w(), C("button", {
                      key: 1,
                      type: "button",
                      class: _e(["wf-label-add-inline", { "wf-label-add-inline--empty": !q.row.labels.length }]),
                      "aria-label": `Manage labels for ${q.row.title}`,
                      disabled: !!q.row.deleting_at || u.value === q.row.id,
                      onClick: Re((ce) => D(q.row.id, ce), ["stop"])
                    }, [
                      V(f(se), {
                        icon: "tabler:plus",
                        "aria-hidden": "true"
                      }),
                      q.row.labels.length ? Y("", !0) : (w(), C("span", L1, "Label"))
                    ], 10, P1))
                  ])
                ]),
                q.row.deleting_at ? (w(), ue(Np, {
                  key: 0,
                  state: q.row,
                  inline: ""
                }, null, 8, ["state"])) : q.row.description ? (w(), C("span", {
                  key: 1,
                  class: "wf-row-sub",
                  title: q.row.description
                }, j(q.row.description), 9, B1)) : q.row.subline ? (w(), C("span", V1, j(q.row.subline), 1)) : Y("", !0)
              ])
            ]),
            e.showFolderCol ? (w(), C("span", F1, [
              q.row.groupName ? (w(), C("span", {
                key: 0,
                class: "wf-folder-pill",
                title: q.row.groupName
              }, [
                v("span", {
                  class: _e(["wf-folder-dot", `wf-dot--${q.row.groupColor}`]),
                  "aria-hidden": "true"
                }, null, 2),
                v("span", H1, j(q.row.groupName), 1)
              ], 8, z1)) : (w(), C("span", U1, "Uncategorized"))
            ])) : Y("", !0),
            v("span", {
              class: "wf-flow-cell",
              role: "cell",
              "data-label": "Flow",
              onClick: X[2] || (X[2] = Re(() => {
              }, ["stop"]))
            }, [
              q.row.preview && q.row.preview.nodes.length ? (w(), C("button", {
                key: 0,
                type: "button",
                class: _e(["wf-flow-strip", { "is-active": g.value === q.row.id }]),
                "aria-label": `Preview workflow graph for ${q.row.title}`,
                title: `Preview ${q.row.preview.n} steps`,
                onClick: Re((ce) => R(q.row.id, ce), ["stop"])
              }, [
                (w(!0), C(de, null, Te(q.row.preview.nodes.slice(0, 5), (ce, be) => (w(), C(de, {
                  key: ce.id
                }, [
                  be > 0 ? (w(), ue(f(se), {
                    key: 0,
                    icon: "tabler:arrow-narrow-right",
                    class: "wf-fs-arrow",
                    "aria-hidden": "true"
                  })) : Y("", !0),
                  v("span", {
                    class: _e(["wf-fs-node", `wf-fs--${ce.k}`]),
                    title: ce.l
                  }, [
                    V(f(se), {
                      icon: o(ce.k),
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ], 10, W1)
                ], 64))), 128)),
                q.row.preview.n > 5 ? (w(), C("span", j1, "+" + j(q.row.preview.n - 5), 1)) : Y("", !0)
              ], 10, q1)) : (w(), C("span", G1, j(q.row.steps > 0 ? `${q.row.steps} steps` : "Empty draft"), 1))
            ]),
            v("span", Y1, [
              V(f($t), {
                class: "wf-status-tag",
                severity: n(q.row.status.tone),
                title: q.row.status.hasDraft && q.row.status.published ? "Published, with unpublished draft edits" : q.row.status.published ? "Published" : "Not published yet"
              }, {
                default: ae(() => [
                  q.row.status.hasDraft && q.row.status.published ? (w(), ue(f(se), {
                    key: 0,
                    icon: "tabler:pencil",
                    class: "wf-pill-ico",
                    "aria-hidden": "true"
                  })) : Y("", !0),
                  me(" " + j(q.row.status.label), 1)
                ]),
                _: 2
              }, 1032, ["severity", "title"])
            ]),
            v("span", X1, [
              V(f($t), {
                class: "wf-last-run-tag",
                severity: i(q.row),
                title: q.row.lastRun.title
              }, {
                default: ae(() => [
                  q.row.lastRun.present && q.row.lastRun.tone === "pending" ? (w(), ue(f(xt), {
                    key: 0,
                    class: "wf-status-spinner",
                    "stroke-width": "4",
                    "aria-label": "Run in progress"
                  })) : (w(), ue(f(se), {
                    key: 1,
                    icon: q.row.lastRun.icon,
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])),
                  v("span", null, j(q.row.lastRun.label), 1)
                ]),
                _: 2
              }, 1032, ["severity", "title"]),
              q.row.lastRun.cause ? (w(), C("span", {
                key: 0,
                class: "wf-last-run-cause",
                title: q.row.lastRun.cause
              }, j(q.row.lastRun.cause), 9, K1)) : q.row.lastRun.duration || q.row.runs > 0 ? (w(), C("span", Z1, j([q.row.lastRun.duration, q.row.runs > 0 ? `${q.row.runs} run${q.row.runs === 1 ? "" : "s"}` : ""].filter(Boolean).join(" · ")), 1)) : Y("", !0)
            ]),
            v("span", J1, j(q.row.updated), 1),
            v("span", {
              class: "wf-row-actions",
              role: "cell",
              onClick: X[3] || (X[3] = Re(() => {
              }, ["stop"]))
            }, [
              V(f(ye), {
                class: _e(["wf-row-menu-btn", S.value === q.row.id && "is-open"]),
                disabled: !!q.row.deleting_at,
                text: "",
                rounded: "",
                severity: "secondary",
                "aria-label": `Actions for ${q.row.title}`,
                "aria-expanded": S.value === q.row.id,
                onClick: Re((ce) => L(q.row.id, ce), ["stop"])
              }, {
                default: ae(() => [
                  V(f(se), {
                    icon: "tabler:dots-vertical",
                    "aria-hidden": "true"
                  })
                ]),
                _: 1
              }, 8, ["disabled", "class", "aria-label", "aria-expanded", "onClick"])
            ])
          ], 42, C1))
        ], 64))), 128))
      ], 2),
      V(to, {
        open: h.value,
        "onUpdate:open": X[7] || (X[7] = (q) => h.value = q),
        anchor: l.value,
        align: "left",
        width: 310
      }, {
        default: ae(() => [
          p.value ? (w(), C("div", {
            key: 0,
            class: "wf-popover",
            role: "dialog",
            "aria-label": `Labels for ${p.value.title}`,
            onClick: X[6] || (X[6] = Re(() => {
            }, ["stop"]))
          }, [
            v("div", e0, [
              v("span", {
                class: "wf-pop-title",
                title: p.value.title
              }, j(p.value.title), 9, t0),
              v("button", {
                type: "button",
                class: "wf-pop-close",
                "aria-label": "Close labels",
                onClick: z
              }, "×")
            ]),
            v("div", n0, "Assigned (" + j(p.value.labels.length) + ")", 1),
            v("div", o0, [
              (w(!0), C(de, null, Te(p.value.labels, (q) => (w(), C("span", {
                key: q,
                class: "wf-pop-chip is-selected"
              }, [
                v("span", null, j(q), 1),
                v("button", {
                  type: "button",
                  class: "wf-pop-chip-rm",
                  "aria-label": `Remove label ${q} from ${p.value.title}`,
                  disabled: u.value === p.value.id,
                  onClick: (ce) => P(p.value, q)
                }, "×", 8, i0)
              ]))), 128)),
              p.value.labels.length ? Y("", !0) : (w(), C("span", r0, "No labels assigned"))
            ]),
            X[26] || (X[26] = v("div", { class: "wf-pop-sec" }, "Add label", -1)),
            V(f(ct), {
              ref_key: "labelInputRef",
              ref: d,
              modelValue: c.value,
              "onUpdate:modelValue": X[4] || (X[4] = (q) => c.value = q),
              class: "wf-pop-input",
              type: "text",
              placeholder: "Type label and press Enter…",
              "aria-label": `Add a label to ${p.value.title}`,
              onKeydown: [
                X[5] || (X[5] = nt(Re((q) => x(p.value), ["stop", "prevent"]), ["enter"])),
                nt(Re(z, ["stop"]), ["escape"])
              ]
            }, null, 8, ["modelValue", "aria-label", "onKeydown"]),
            k.value.length ? (w(), C("div", s0, [
              (w(!0), C(de, null, Te(k.value, (q) => (w(), C("button", {
                key: q,
                type: "button",
                class: "wf-pop-chip",
                disabled: u.value === p.value.id,
                onClick: (ce) => x(p.value, q)
              }, "+ " + j(q), 9, a0))), 128))
            ])) : Y("", !0)
          ], 8, Q1)) : Y("", !0)
        ]),
        _: 1
      }, 8, ["open", "anchor"]),
      V(to, {
        open: y.value,
        "onUpdate:open": X[10] || (X[10] = (q) => y.value = q),
        anchor: b.value,
        align: "left",
        width: 380
      }, {
        default: ae(() => [
          E.value ? (w(), C("div", {
            key: 0,
            class: "wf-dag-popover",
            role: "dialog",
            "aria-label": `Graph preview for ${E.value.title}`,
            onClick: X[9] || (X[9] = Re(() => {
            }, ["stop"]))
          }, [
            v("div", u0, [
              v("div", c0, [
                v("div", d0, j(E.value.title), 1),
                v("div", f0, j(E.value.preview ? `${E.value.preview.n} steps · ${E.value.preview.e} connections` : E.value.subline), 1)
              ]),
              v("button", {
                type: "button",
                class: "wf-pop-close",
                "aria-label": "Close preview",
                onClick: J
              }, "×")
            ]),
            v("div", p0, [
              V(Ip, {
                preview: E.value.preview,
                width: 380,
                height: 164,
                "top-pad": 18,
                "run-tone": E.value.lastRun.present ? E.value.lastRun.tone : ""
              }, null, 8, ["preview", "run-tone"])
            ]),
            v("div", h0, [
              v("span", v0, j(E.value.lastRun.title), 1),
              V(f(ye), {
                size: "small",
                severity: "secondary",
                outlined: "",
                onClick: X[8] || (X[8] = (q) => {
                  J(), s("open", E.value.id);
                })
              }, {
                default: ae(() => [
                  X[27] || (X[27] = v("span", null, "Open in Builder", -1)),
                  V(f(se), {
                    icon: "tabler:arrow-right",
                    "aria-hidden": "true"
                  })
                ]),
                _: 1
              })
            ])
          ], 8, l0)) : Y("", !0)
        ]),
        _: 1
      }, 8, ["open", "anchor"]),
      V(to, {
        open: N.value,
        "onUpdate:open": X[18] || (X[18] = (q) => N.value = q),
        anchor: m.value,
        align: "right",
        width: 216
      }, {
        default: ae(() => [
          _.value ? (w(), C("div", {
            key: 0,
            class: "wf-row-menu",
            role: "menu",
            "aria-label": "Workflow actions",
            onClick: X[17] || (X[17] = Re(() => {
            }, ["stop"]))
          }, [
            e.folders.length ? (w(), C(de, { key: 0 }, [
              X[30] || (X[30] = v("div", { class: "wf-row-menu-sec" }, "Move to folder", -1)),
              (w(!0), C(de, null, Te(e.folders, (q) => (w(), C("button", {
                key: q.id,
                type: "button",
                class: "wf-row-menu-item",
                role: "menuitem",
                onClick: (ce) => {
                  s("move-to-folder", _.value.id, q.id), U();
                }
              }, [
                v("span", {
                  class: _e(["wf-folder-dot", `wf-dot--${q.color}`]),
                  "aria-hidden": "true"
                }, null, 2),
                v("span", m0, j(q.name), 1),
                _.value.groupId === q.id ? (w(), ue(f(se), {
                  key: 0,
                  icon: "tabler:check",
                  class: "wf-menu-check",
                  "aria-hidden": "true"
                })) : Y("", !0)
              ], 8, g0))), 128)),
              v("button", {
                type: "button",
                class: "wf-row-menu-item",
                role: "menuitem",
                onClick: X[11] || (X[11] = (q) => {
                  s("move-to-folder", _.value.id, null), U();
                })
              }, [
                X[28] || (X[28] = v("span", {
                  class: "wf-folder-dot wf-dot--slate",
                  "aria-hidden": "true"
                }, null, -1)),
                X[29] || (X[29] = v("span", { class: "wf-menu-grow" }, "Uncategorized", -1)),
                _.value.groupId ? Y("", !0) : (w(), ue(f(se), {
                  key: 0,
                  icon: "tabler:check",
                  class: "wf-menu-check",
                  "aria-hidden": "true"
                }))
              ]),
              X[31] || (X[31] = v("div", {
                class: "wf-row-menu-sep",
                role: "separator"
              }, null, -1))
            ], 64)) : Y("", !0),
            _.value.preview && _.value.preview.nodes.length ? (w(), C("button", {
              key: 1,
              type: "button",
              class: "wf-row-menu-item",
              role: "menuitem",
              onClick: X[12] || (X[12] = (q) => R(_.value.id, { currentTarget: m.value, stopPropagation() {
              } }))
            }, [
              V(f(se), {
                icon: "tabler:hierarchy-2",
                "aria-hidden": "true"
              }),
              X[32] || (X[32] = v("span", null, "Preview graph", -1))
            ])) : Y("", !0),
            v("button", {
              type: "button",
              class: "wf-row-menu-item",
              role: "menuitem",
              onClick: X[13] || (X[13] = (q) => D(_.value.id, { currentTarget: m.value, stopPropagation() {
              } }))
            }, [
              V(f(se), {
                icon: "tabler:tag",
                "aria-hidden": "true"
              }),
              v("span", null, "Manage labels (" + j(_.value.labels.length) + ")", 1)
            ]),
            v("button", {
              type: "button",
              class: "wf-row-menu-item",
              role: "menuitem",
              onClick: X[14] || (X[14] = (q) => {
                s("share", _.value, m.value), U();
              })
            }, [
              V(f(se), {
                icon: "tabler:share",
                "aria-hidden": "true"
              }),
              X[33] || (X[33] = v("span", null, "Share", -1))
            ]),
            X[35] || (X[35] = v("div", {
              class: "wf-row-menu-sep",
              role: "separator"
            }, null, -1)),
            v("button", {
              type: "button",
              class: "wf-row-menu-item",
              role: "menuitem",
              disabled: !_.value.status.published || $.value === _.value.id,
              title: _.value.status.published ? "Download this Workflow as JSON" : "Publish this Workflow before exporting",
              onClick: X[15] || (X[15] = (q) => te(_.value))
            }, [
              V(f(se), {
                icon: "tabler:download",
                "aria-hidden": "true"
              }),
              v("span", null, j($.value === _.value.id ? "Exporting…" : "Export"), 1)
            ], 8, y0),
            X[36] || (X[36] = v("div", {
              class: "wf-row-menu-sep",
              role: "separator"
            }, null, -1)),
            v("button", {
              type: "button",
              class: "wf-row-menu-item wf-row-menu-item--danger",
              role: "menuitem",
              "aria-label": "Delete",
              onClick: X[16] || (X[16] = (q) => {
                s("ask-delete", _.value, m.value), U();
              })
            }, [
              V(f(se), {
                icon: "tabler:trash",
                "aria-hidden": "true"
              }),
              X[34] || (X[34] = v("span", null, "Delete", -1))
            ])
          ])) : Y("", !0)
        ]),
        _: 1
      }, 8, ["open", "anchor"])
    ], 64));
  }
}), b0 = { class: "wf-cards-root" }, k0 = ["onClick", "onKeydown", "onDragover", "onDragleave", "onDrop"], _0 = ["title"], $0 = { class: "wf-group-count" }, E0 = { class: "wf-group-summary" }, x0 = ["aria-label", "onClick"], S0 = ["aria-label", "onClick"], C0 = {
  key: 1,
  class: "wf-cards-grid"
}, N0 = ["draggable", "onDragstart", "onClick"], I0 = { class: "wf-card-canvas" }, M0 = { class: "wf-card-canvas-badges" }, T0 = {
  key: 0,
  class: "wf-canvas-badge"
}, O0 = {
  key: 1,
  class: "wf-canvas-badge"
}, A0 = { class: "wf-canvas-badge" }, R0 = { class: "wf-card-body" }, D0 = { class: "wf-card-title-row" }, P0 = ["title"], L0 = ["title"], B0 = {
  key: 2,
  class: "wf-card-desc"
}, V0 = ["title"], F0 = ["title", "disabled", "onClick"], z0 = ["disabled", "onClick"], H0 = { key: 0 }, U0 = ["title"], q0 = {
  key: 0,
  class: "wf-card-runs-cnt"
}, W0 = ["aria-label"], j0 = { class: "wf-pop-head" }, G0 = { class: "wf-pop-title" }, Y0 = { class: "wf-pop-sec" }, X0 = { class: "wf-pop-chips" }, K0 = ["onClick"], Z0 = {
  key: 0,
  class: "wf-pop-empty"
}, J0 = {
  key: 0,
  class: "wf-pop-chips wf-pop-chips--scroll"
}, Q0 = ["onClick"], ek = ["onClick"], tk = { class: "wf-menu-grow" }, nk = ["disabled"], ok = /* @__PURE__ */ Ce({
  __name: "WorkflowCards",
  props: {
    sections: {},
    collapsedKeys: {},
    folders: {},
    allLabels: {},
    draggable: { type: Boolean, default: !1 },
    showHeaders: { type: Boolean, default: !0 }
  },
  emits: ["open", "labels-saved", "label-error", "export-error", "share", "ask-delete", "toggle-group", "move-to-folder", "rename-folder", "delete-folder"],
  setup(e, { emit: t }) {
    function n(x) {
      return x === "published" ? "success" : "warn";
    }
    const i = e, o = t, r = G(null), s = G(null), a = G(""), l = G(""), c = G(null), u = W({
      get: () => r.value !== null,
      set: (x) => {
        x || (r.value = null, s.value = null);
      }
    }), d = G(null), h = G(null), p = G(""), g = W({
      get: () => d.value !== null,
      set: (x) => {
        x || (d.value = null, h.value = null);
      }
    }), b = G(null), y = G(null);
    function E(x) {
      if (!x) return null;
      for (const P of i.sections) {
        const L = P.rows.find((U) => U.id === x);
        if (L) return L;
      }
      return null;
    }
    const S = W(() => E(r.value)), $ = W(() => E(d.value)), m = W(() => {
      const x = S.value;
      if (!x) return [];
      const P = new Set(x.labels.map((U) => U.toLowerCase())), L = a.value.trim().toLowerCase();
      return i.allLabels.filter((U) => !P.has(U.toLowerCase()) && (!L || U.toLowerCase().includes(L))).slice(0, 14);
    });
    function N(x) {
      if (!x.rows.length) return "Empty — drop workflows here";
      const P = x.rows.filter((U) => U.status.published).length, L = x.rows.length - P;
      return [P > 0 ? `${P} published` : "", L > 0 ? `${L} draft` : ""].filter(Boolean).join(" · ");
    }
    function _(x, P) {
      if (P.stopPropagation(), d.value = null, r.value === x) {
        r.value = null;
        return;
      }
      r.value = x, s.value = P.currentTarget instanceof HTMLElement ? P.currentTarget : null, a.value = "", ze(() => {
        const L = c.value?.$el;
        L instanceof HTMLInputElement && L.focus();
      });
    }
    async function T(x, P) {
      l.value = x, o("label-error", "");
      try {
        const L = await Wl(x, P);
        o("labels-saved", x, L);
      } catch (L) {
        o("label-error", We(L, "Couldn’t update labels."));
      } finally {
        l.value = "";
      }
    }
    async function M(x, P) {
      const L = P ?? a.value, U = Fn(x.labels), te = Ep(U, L);
      P || (a.value = ""), te !== U && await T(x.id, te);
    }
    async function A(x, P) {
      await T(x.id, xp(Fn(x.labels), P));
    }
    function D(x, P) {
      if (P.stopPropagation(), r.value = null, d.value === x) {
        d.value = null;
        return;
      }
      d.value = x, h.value = P.currentTarget instanceof HTMLElement ? P.currentTarget : null;
    }
    async function z(x) {
      d.value = null, p.value = x.id, o("export-error", "");
      try {
        const P = await jl(x.id);
        Kr(Gl(x.title), P);
      } catch (P) {
        o("export-error", We(P, "Couldn’t export this Workflow."));
      } finally {
        p.value = "";
      }
    }
    function R(x, P) {
      i.draggable && (b.value = x, P.dataTransfer?.setData("text/plain", x));
    }
    function J() {
      b.value = null, y.value = null;
    }
    function k(x, P) {
      !i.draggable || !b.value || (P.preventDefault(), y.value = x);
    }
    function I(x, P) {
      if (!i.draggable || x === void 0) return;
      P.preventDefault();
      const L = b.value || P.dataTransfer?.getData("text/plain") || "";
      b.value = null, y.value = null, L && o("move-to-folder", L, x);
    }
    return (x, P) => (w(), C(de, null, [
      v("div", b0, [
        (w(!0), C(de, null, Te(e.sections, (L) => (w(), C("section", {
          key: L.key,
          class: "wf-cards-section"
        }, [
          e.showHeaders ? (w(), C("div", {
            key: 0,
            class: _e(["wf-cards-group-head", {
              "is-collapsed": e.collapsedKeys.has(L.key),
              "is-drag-over": y.value === L.key
            }]),
            role: "button",
            tabindex: "0",
            onClick: (U) => o("toggle-group", L.key),
            onKeydown: [
              nt(Re((U) => o("toggle-group", L.key), ["prevent"]), ["enter"]),
              nt(Re((U) => o("toggle-group", L.key), ["prevent"]), ["space"])
            ],
            onDragover: (U) => k(L.key, U),
            onDragleave: (U) => y.value === L.key && (y.value = null),
            onDrop: (U) => I(L.folderId, U)
          }, [
            V(f(se), {
              icon: "tabler:chevron-down",
              class: "wf-group-chev",
              "aria-hidden": "true"
            }),
            v("span", {
              class: _e(["wf-folder-dot", `wf-dot--${L.color}`]),
              "aria-hidden": "true"
            }, null, 2),
            v("span", {
              class: "wf-group-title",
              title: L.header
            }, j(L.header), 9, _0),
            v("span", $0, j(L.rows.length), 1),
            v("span", E0, j(N(L)), 1),
            L.editable && L.folderId ? (w(), C("span", {
              key: 0,
              class: "wf-group-actions",
              onClick: P[0] || (P[0] = Re(() => {
              }, ["stop"]))
            }, [
              v("button", {
                type: "button",
                class: "wf-group-act-btn",
                "aria-label": `Rename ${L.header}`,
                onClick: (U) => o("rename-folder", L.folderId)
              }, [
                V(f(se), {
                  icon: "tabler:pencil",
                  "aria-hidden": "true"
                }),
                P[15] || (P[15] = v("span", null, "Rename", -1))
              ], 8, x0),
              v("button", {
                type: "button",
                class: "wf-group-act-btn wf-group-act-btn--danger",
                "aria-label": `Delete ${L.header}`,
                onClick: (U) => o("delete-folder", L.folderId)
              }, [
                V(f(se), {
                  icon: "tabler:trash",
                  "aria-hidden": "true"
                })
              ], 8, S0)
            ])) : Y("", !0)
          ], 42, k0)) : Y("", !0),
          e.collapsedKeys.has(L.key) ? Y("", !0) : (w(), C("div", C0, [
            (w(!0), C(de, null, Te(L.rows, (U) => (w(), C("article", {
              key: U.id,
              class: _e(["wf-card", {
                "kx-row-deleting": !!U.deleting_at,
                "is-dragging": b.value === U.id
              }]),
              draggable: e.draggable && !U.deleting_at,
              onDragstart: (te) => R(U.id, te),
              onDragend: J,
              onClick: (te) => !U.deleting_at && o("open", U.id)
            }, [
              v("div", I0, [
                v("div", M0, [
                  U.groupName && !e.showHeaders ? (w(), C("span", T0, [
                    v("span", {
                      class: _e(["wf-folder-dot", `wf-dot--${U.groupColor}`]),
                      "aria-hidden": "true"
                    }, null, 2),
                    v("span", null, j(U.groupName), 1)
                  ])) : (w(), C("span", O0, j(U.updated), 1)),
                  v("span", A0, j(U.steps) + " step" + j(U.steps === 1 ? "" : "s"), 1)
                ]),
                V(Ip, {
                  preview: U.preview,
                  width: 420,
                  height: 132,
                  "top-pad": 32,
                  lazy: "",
                  "run-tone": U.lastRun.present ? U.lastRun.tone : ""
                }, null, 8, ["preview", "run-tone"])
              ]),
              v("div", R0, [
                v("div", D0, [
                  v("span", {
                    class: "wf-card-title",
                    title: U.title
                  }, j(U.title), 9, P0),
                  V(f($t), {
                    class: "wf-status-tag",
                    severity: n(U.status.tone)
                  }, {
                    default: ae(() => [
                      U.status.hasDraft && U.status.published ? (w(), ue(f(se), {
                        key: 0,
                        icon: "tabler:pencil",
                        class: "wf-pill-ico",
                        "aria-hidden": "true"
                      })) : Y("", !0),
                      me(" " + j(U.status.label), 1)
                    ]),
                    _: 2
                  }, 1032, ["severity"])
                ]),
                U.deleting_at ? (w(), ue(Np, {
                  key: 0,
                  state: U,
                  inline: ""
                }, null, 8, ["state"])) : U.description ? (w(), C("p", {
                  key: 1,
                  class: "wf-card-desc",
                  title: U.description
                }, j(U.description), 9, L0)) : U.subline ? (w(), C("p", B0, j(U.subline), 1)) : Y("", !0),
                v("div", {
                  class: "wf-labels-cell wf-card-tags",
                  onClick: P[1] || (P[1] = Re(() => {
                  }, ["stop"]))
                }, [
                  (w(!0), C(de, null, Te(U.labels, (te, Q) => (w(), C("span", {
                    key: te,
                    class: _e(["wf-label-chip", Q >= 2 && "wf-label-chip--overflow"])
                  }, [
                    v("span", {
                      class: "wf-label-chip-text",
                      title: te
                    }, j(te), 9, V0)
                  ], 2))), 128)),
                  U.labels.length > 2 ? (w(), C("button", {
                    key: 0,
                    type: "button",
                    class: "wf-label-more",
                    title: U.labels.slice(2).join(", "),
                    disabled: !!U.deleting_at || l.value === U.id,
                    onClick: Re((te) => _(U.id, te), ["stop"])
                  }, "+" + j(U.labels.length - 2), 9, F0)) : (w(), C("button", {
                    key: 1,
                    type: "button",
                    class: _e(["wf-label-add-inline", { "wf-label-add-inline--empty": !U.labels.length }]),
                    disabled: !!U.deleting_at || l.value === U.id,
                    onClick: Re((te) => _(U.id, te), ["stop"])
                  }, [
                    V(f(se), {
                      icon: "tabler:plus",
                      "aria-hidden": "true"
                    }),
                    U.labels.length ? Y("", !0) : (w(), C("span", H0, "Label"))
                  ], 10, z0))
                ])
              ]),
              v("div", {
                class: "wf-card-foot",
                onClick: P[2] || (P[2] = Re(() => {
                }, ["stop"]))
              }, [
                v("span", {
                  class: _e(["wf-card-run", `wf-card-run--${U.lastRun.present ? U.lastRun.tone : "none"}`]),
                  title: U.lastRun.title
                }, [
                  V(f(se), {
                    icon: U.lastRun.icon,
                    "aria-hidden": "true"
                  }, null, 8, ["icon"]),
                  v("span", null, j(U.lastRun.label), 1),
                  U.runs > 0 ? (w(), C("span", q0, "· " + j(U.runs) + " run" + j(U.runs === 1 ? "" : "s"), 1)) : Y("", !0)
                ], 10, U0),
                V(f(ye), {
                  class: "wf-row-menu-btn",
                  disabled: !!U.deleting_at,
                  text: "",
                  rounded: "",
                  severity: "secondary",
                  "aria-label": `Actions for ${U.title}`,
                  onClick: Re((te) => D(U.id, te), ["stop"])
                }, {
                  default: ae(() => [
                    V(f(se), {
                      icon: "tabler:dots-vertical",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }, 8, ["disabled", "aria-label", "onClick"])
              ])
            ], 42, N0))), 128))
          ]))
        ]))), 128))
      ]),
      V(to, {
        open: u.value,
        "onUpdate:open": P[8] || (P[8] = (L) => u.value = L),
        anchor: s.value,
        align: "left",
        width: 310
      }, {
        default: ae(() => [
          S.value ? (w(), C("div", {
            key: 0,
            class: "wf-popover",
            role: "dialog",
            "aria-label": `Labels for ${S.value.title}`,
            onClick: P[7] || (P[7] = Re(() => {
            }, ["stop"]))
          }, [
            v("div", j0, [
              v("span", G0, j(S.value.title), 1),
              v("button", {
                type: "button",
                class: "wf-pop-close",
                "aria-label": "Close labels",
                onClick: P[3] || (P[3] = (L) => u.value = !1)
              }, "×")
            ]),
            v("div", Y0, "Assigned (" + j(S.value.labels.length) + ")", 1),
            v("div", X0, [
              (w(!0), C(de, null, Te(S.value.labels, (L) => (w(), C("span", {
                key: L,
                class: "wf-pop-chip is-selected"
              }, [
                v("span", null, j(L), 1),
                v("button", {
                  type: "button",
                  class: "wf-pop-chip-rm",
                  onClick: (U) => A(S.value, L)
                }, "×", 8, K0)
              ]))), 128)),
              S.value.labels.length ? Y("", !0) : (w(), C("span", Z0, "No labels assigned"))
            ]),
            P[16] || (P[16] = v("div", { class: "wf-pop-sec" }, "Add label", -1)),
            V(f(ct), {
              ref_key: "labelInputRef",
              ref: c,
              modelValue: a.value,
              "onUpdate:modelValue": P[4] || (P[4] = (L) => a.value = L),
              class: "wf-pop-input",
              type: "text",
              placeholder: "Type label and press Enter…",
              onKeydown: [
                P[5] || (P[5] = nt(Re((L) => M(S.value), ["stop", "prevent"]), ["enter"])),
                P[6] || (P[6] = nt(Re((L) => u.value = !1, ["stop"]), ["escape"]))
              ]
            }, null, 8, ["modelValue"]),
            m.value.length ? (w(), C("div", J0, [
              (w(!0), C(de, null, Te(m.value, (L) => (w(), C("button", {
                key: L,
                type: "button",
                class: "wf-pop-chip",
                onClick: (U) => M(S.value, L)
              }, "+ " + j(L), 9, Q0))), 128))
            ])) : Y("", !0)
          ], 8, W0)) : Y("", !0)
        ]),
        _: 1
      }, 8, ["open", "anchor"]),
      V(to, {
        open: g.value,
        "onUpdate:open": P[14] || (P[14] = (L) => g.value = L),
        anchor: h.value,
        align: "right",
        width: 216
      }, {
        default: ae(() => [
          $.value ? (w(), C("div", {
            key: 0,
            class: "wf-row-menu",
            role: "menu",
            "aria-label": "Workflow actions",
            onClick: P[13] || (P[13] = Re(() => {
            }, ["stop"]))
          }, [
            e.folders.length ? (w(), C(de, { key: 0 }, [
              P[19] || (P[19] = v("div", { class: "wf-row-menu-sec" }, "Move to folder", -1)),
              (w(!0), C(de, null, Te(e.folders, (L) => (w(), C("button", {
                key: L.id,
                type: "button",
                class: "wf-row-menu-item",
                role: "menuitem",
                onClick: (U) => {
                  o("move-to-folder", $.value.id, L.id), g.value = !1;
                }
              }, [
                v("span", {
                  class: _e(["wf-folder-dot", `wf-dot--${L.color}`]),
                  "aria-hidden": "true"
                }, null, 2),
                v("span", tk, j(L.name), 1),
                $.value.groupId === L.id ? (w(), ue(f(se), {
                  key: 0,
                  icon: "tabler:check",
                  class: "wf-menu-check",
                  "aria-hidden": "true"
                })) : Y("", !0)
              ], 8, ek))), 128)),
              v("button", {
                type: "button",
                class: "wf-row-menu-item",
                role: "menuitem",
                onClick: P[9] || (P[9] = (L) => {
                  o("move-to-folder", $.value.id, null), g.value = !1;
                })
              }, [
                P[17] || (P[17] = v("span", {
                  class: "wf-folder-dot wf-dot--slate",
                  "aria-hidden": "true"
                }, null, -1)),
                P[18] || (P[18] = v("span", { class: "wf-menu-grow" }, "Uncategorized", -1)),
                $.value.groupId ? Y("", !0) : (w(), ue(f(se), {
                  key: 0,
                  icon: "tabler:check",
                  class: "wf-menu-check",
                  "aria-hidden": "true"
                }))
              ]),
              P[20] || (P[20] = v("div", {
                class: "wf-row-menu-sep",
                role: "separator"
              }, null, -1))
            ], 64)) : Y("", !0),
            v("button", {
              type: "button",
              class: "wf-row-menu-item",
              role: "menuitem",
              onClick: P[10] || (P[10] = (L) => {
                o("share", $.value, h.value), g.value = !1;
              })
            }, [
              V(f(se), {
                icon: "tabler:share",
                "aria-hidden": "true"
              }),
              P[21] || (P[21] = v("span", null, "Share", -1))
            ]),
            P[23] || (P[23] = v("div", {
              class: "wf-row-menu-sep",
              role: "separator"
            }, null, -1)),
            v("button", {
              type: "button",
              class: "wf-row-menu-item",
              role: "menuitem",
              disabled: !$.value.status.published || p.value === $.value.id,
              onClick: P[11] || (P[11] = (L) => z($.value))
            }, [
              V(f(se), {
                icon: "tabler:download",
                "aria-hidden": "true"
              }),
              v("span", null, j(p.value === $.value.id ? "Exporting…" : "Export"), 1)
            ], 8, nk),
            P[24] || (P[24] = v("div", {
              class: "wf-row-menu-sep",
              role: "separator"
            }, null, -1)),
            v("button", {
              type: "button",
              class: "wf-row-menu-item wf-row-menu-item--danger",
              role: "menuitem",
              onClick: P[12] || (P[12] = (L) => {
                o("ask-delete", $.value, h.value), g.value = !1;
              })
            }, [
              V(f(se), {
                icon: "tabler:trash",
                "aria-hidden": "true"
              }),
              P[22] || (P[22] = v("span", null, "Delete", -1))
            ])
          ])) : Y("", !0)
        ]),
        _: 1
      }, 8, ["open", "anchor"])
    ], 64));
  }
}), ik = { class: "kx-modal-head-icon" }, rk = { class: "kx-modal-body" }, sk = { class: "kx-field" }, ak = { class: "kx-field" }, lk = /* @__PURE__ */ Ce({
  __name: "ImportModal",
  props: {
    open: { type: Boolean }
  },
  emits: ["close", "open"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = G(""), r = G(!1), s = G(""), a = G(null), l = { severity: "secondary", outlined: !0 }, c = {
      header: { class: "kx-modal-head" },
      content: { style: "padding: 0" },
      footer: { class: "kx-modal-foot" }
    };
    Ne(() => n.open, (p) => {
      p && (o.value = "", s.value = "", a.value?.clear());
    });
    function u(p) {
      p || i("close");
    }
    async function d(p) {
      const g = Array.isArray(p.files) ? p.files[0] : void 0;
      if (g) {
        s.value = "";
        try {
          o.value = await g.text();
        } catch {
          s.value = "Couldn’t read that file.";
        } finally {
          a.value?.clear();
        }
      }
    }
    async function h() {
      if (r.value) return;
      const p = o.value.trim();
      if (!p) {
        s.value = "Paste a Workflow export, or choose a file.";
        return;
      }
      let g;
      try {
        g = JSON.parse(p);
      } catch {
        s.value = "That isn’t valid JSON — paste a Workflow export.";
        return;
      }
      r.value = !0, s.value = "";
      try {
        const { flowId: b } = await xb(g);
        i("open", b);
      } catch (b) {
        s.value = We(b, "Couldn’t import this Workflow.");
      } finally {
        r.value = !1;
      }
    }
    return (p, g) => (w(), ue(f(Ut), {
      visible: e.open,
      modal: !0,
      "dismissable-mask": !0,
      class: "kx-modal",
      pt: c,
      "aria-label": "Import Workflow",
      "onUpdate:visible": u
    }, {
      header: ae(() => [
        v("span", ik, [
          V(f(se), {
            icon: "tabler:file-import",
            "aria-hidden": "true"
          })
        ]),
        g[2] || (g[2] = v("div", {
          class: "kx-modal-head-text",
          style: { flex: "1" }
        }, [
          v("div", { class: "kx-modal-head-title" }, "Import a Workflow"),
          v("div", { class: "kx-modal-head-sub" }, "Paste an exported Workflow or choose a file. We’ll create a draft copy.")
        ], -1))
      ]),
      footer: ae(() => [
        V(f(ye), {
          severity: "secondary",
          outlined: "",
          onClick: g[1] || (g[1] = (b) => i("close"))
        }, {
          default: ae(() => [...g[4] || (g[4] = [
            me("Cancel", -1)
          ])]),
          _: 1
        }),
        V(f(ye), {
          disabled: r.value,
          loading: r.value,
          onClick: h
        }, {
          default: ae(() => [
            r.value ? Y("", !0) : (w(), ue(f(se), {
              key: 0,
              icon: "tabler:file-import",
              "aria-hidden": "true"
            })),
            g[5] || (g[5] = v("span", null, "Import", -1))
          ]),
          _: 1
        }, 8, ["disabled", "loading"])
      ]),
      default: ae(() => [
        v("div", rk, [
          v("div", sk, [
            V(f(ob), {
              ref_key: "importUploadRef",
              ref: a,
              mode: "basic",
              name: "workflow",
              accept: "application/json,.json",
              "choose-label": "Choose file…",
              class: "wf-import-upload",
              multiple: !1,
              auto: !1,
              "choose-button-props": l,
              onSelect: d
            }, {
              chooseicon: ae(() => [
                V(f(se), {
                  icon: "tabler:upload",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 512)
          ]),
          v("div", ak, [
            g[3] || (g[3] = v("label", { class: "kx-field-lbl" }, "Exported Workflow JSON", -1)),
            V(f(Hl), {
              modelValue: o.value,
              "onUpdate:modelValue": g[0] || (g[0] = (b) => o.value = b),
              class: "kx-input wf-import-text wf-mono",
              rows: "9",
              placeholder: '{ "title": "My Workflow", "spec": { … } }',
              "aria-label": "Exported Workflow JSON"
            }, null, 8, ["modelValue"])
          ]),
          s.value ? (w(), ue(f(Xe), {
            key: 0,
            class: "wf-setup-error",
            severity: "error",
            closable: !1
          }, {
            default: ae(() => [
              me(j(s.value), 1)
            ]),
            _: 1
          })) : Y("", !0)
        ])
      ]),
      _: 1
    }, 8, ["visible"]));
  }
}), Rs = "kickside-share";
function uk(e, t = "Workflow") {
  return {
    resource_id: e,
    access_url: `/api/v1/component-access/grants/${encodeURIComponent(e)}`,
    share_url: `/api/v1/component-access/share/${encodeURIComponent(e)}`,
    title: t.trim() || "Workflow"
  };
}
async function Mp(e, t, n, i, o) {
  if (e.innerHTML = "", !customElements.get(Rs))
    try {
      await jr(Rs, { timeoutMs: 8e3 });
    } catch (h) {
      const p = h instanceof Error && h.message ? h.message : "Could not load sharing dialog.";
      return o?.(p), i(), null;
    }
  const r = document.createElement(Rs);
  r.setAttribute("config", JSON.stringify(uk(t, n))), r.style.display = "block";
  let s = null, a = !1, l = !1;
  const c = () => {
    l || (l = !0, s?.disconnect(), s = null, r.removeEventListener("close", u), r.remove());
  }, u = () => {
    l || (c(), i());
  }, d = () => {
    !!r.shadowRoot?.querySelector('[role="dialog"]') ? a = !0 : a && u();
  };
  return r.addEventListener("close", u), e.appendChild(r), queueMicrotask(() => {
    l || !r.shadowRoot || (s = new MutationObserver(d), s.observe(r.shadowRoot, { childList: !0, subtree: !0 }), d());
  }), { el: r, dispose: c };
}
const ck = {
  key: 0,
  class: "wf-active-filters",
  role: "region",
  "aria-label": "Active filters"
}, dk = {
  key: 0,
  class: "wf-af-pill"
}, fk = ["aria-label", "onClick"], pk = { class: "kx-modal-head-icon" }, hk = {
  class: "kx-modal-head-text",
  style: { flex: "1" }
}, vk = { class: "kx-modal-head-title" }, gk = { class: "kx-modal-body" }, mk = { class: "kx-field" }, yk = { class: "kx-field" }, wk = {
  class: "wf-color-picker",
  role: "radiogroup",
  "aria-label": "Folder color"
}, bk = ["aria-label", "aria-checked", "onClick"], kk = { class: "kx-modal-head-icon" }, _k = { class: "kx-modal-body" }, $k = { class: "kx-field" }, Ek = { class: "kx-field" }, xk = {
  key: 0,
  class: "wf-create-place"
}, Sk = { class: "kx-modal-head-icon wf-del-icon" }, Ck = { class: "kx-modal-body" }, Nk = { class: "wf-del-note" }, Ik = {
  key: 1,
  role: "status",
  "aria-label": "Loading Workflows"
}, Mk = {
  class: "wf-list-skeleton",
  "aria-hidden": "true"
}, Tk = {
  key: 2,
  class: "kx-empty",
  role: "alert"
}, Ok = { class: "kx-empty-sub" }, Ak = {
  key: 3,
  class: "kx-empty"
}, Rk = { class: "kx-empty-ico" }, Dk = {
  key: 4,
  class: "kx-empty"
}, Pk = { class: "kx-empty-ico" }, Lk = { class: "kx-empty-sub" }, wc = "kickside.workflows.collapsedGroups", Bk = /* @__PURE__ */ Ce({
  __name: "WorkflowList",
  emits: ["open"],
  setup(e, { emit: t }) {
    const n = t, i = Qf(), o = W(() => {
      const ge = i.value || {};
      return (typeof ge.parentId == "string" ? ge.parentId : "").trim();
    });
    function r() {
      try {
        const ge = localStorage.getItem(wc);
        if (!ge) return /* @__PURE__ */ new Set();
        const re = JSON.parse(ge);
        return Array.isArray(re) ? new Set(re.map(String)) : /* @__PURE__ */ new Set();
      } catch {
        return /* @__PURE__ */ new Set();
      }
    }
    function s(ge) {
      try {
        localStorage.setItem(wc, JSON.stringify([...ge]));
      } catch {
      }
    }
    const a = G([]), l = G([]), c = G(!0), u = G(""), d = G(!1), h = W(() => c.value && a.value.length === 0), p = G(""), g = G(""), b = G(""), y = G([]), E = G(null), S = G("folder"), $ = G("list"), m = G(r()), N = G(""), _ = G(""), T = G(!1), M = G(!1), A = G(!1), D = G(!1), z = G(null), R = G(""), J = G("coral"), k = G(!1), I = ["coral", "blue", "emerald", "amber", "violet", "slate"], x = G(null), P = G(null), L = G(null), U = G(null), te = G(null);
    let Q = 0;
    function le(ge = null) {
      Q += 1;
      const re = L.value?.getRootNode();
      U.value = re?.activeElement instanceof HTMLElement ? re.activeElement : null, te.value = ge;
    }
    async function Z() {
      const ge = Q, re = U.value, ve = te.value;
      await ze();
      const Ze = L.value?.getRootNode();
      await $p({
        root: Ze ?? null,
        target: re,
        fallback: ve,
        isCurrent: () => ge === Q
      }) && (Q += 1, U.value = null, te.value = null);
    }
    const ie = new Fb({
      createWorkflow: (ge, re) => Vw(ge, re),
      applyScaffold: (ge) => fp(ge, Ub()).then(() => {
      }),
      setLabels: (ge, re) => Wl(ge, re).then(() => {
      }),
      deleteWorkflow: (ge) => nc(ge)
    }), ne = W(() => Rb(a.value)), ee = W(() => Bb(ne.value)), X = W(() => {
      const ge = /* @__PURE__ */ new Map();
      for (const re of ne.value)
        for (const ve of re.labels) {
          const Ze = ve.toLowerCase(), Qe = ge.get(Ze);
          Qe ? Qe.count += 1 : ge.set(Ze, { label: ve, count: 1 });
        }
      return [...ge.values()].sort((re, ve) => ve.count - re.count || re.label.localeCompare(ve.label, void 0, { sensitivity: "base" }));
    }), q = W(() => {
      const ge = b.value.trim().toLowerCase();
      return ne.value.filter((re) => {
        if (E.value && re.status.filterKey !== E.value) return !1;
        if (y.value.length > 0) {
          const ve = new Set(re.labels.map((Ze) => Ze.toLowerCase()));
          for (const Ze of y.value)
            if (!ve.has(Ze.toLowerCase())) return !1;
        }
        return !(ge && !`${re.title} ${re.description} ${re.groupName} ${re.labels.join(" ")} ${re.id}`.toLowerCase().includes(ge));
      });
    }), ce = W(() => !!E.value || y.value.length > 0);
    function be(ge) {
      if (!ge.length) return "Empty — drop workflows here";
      const re = ge.filter((Ze) => Ze.status.published).length, ve = ge.length - re;
      return [re > 0 ? `${re} published` : "", ve > 0 ? `${ve} draft` : ""].filter(Boolean).join(" · ");
    }
    const Ae = W(() => {
      if (S.value === "flat")
        return [{
          key: "__flat__",
          folderId: void 0,
          header: "",
          color: "slate",
          empty: !1,
          editable: !1,
          rows: q.value
        }];
      if (S.value === "folder") {
        const ge = !b.value.trim() && !ce.value;
        return Db(q.value, l.value, ge);
      }
      return S.value === "status" ? Pb(q.value) : Vb(q.value).map((ge) => ({
        key: `label:${ge.key}`,
        folderId: void 0,
        header: ge.header,
        color: ge.key === Za ? "slate" : "coral",
        empty: ge.key === Za,
        editable: !1,
        rows: ge.rows
      }));
    }), we = W(() => !(S.value === "flat" || S.value === "folder" && l.value.length === 0)), xe = W(() => {
      if (!we.value)
        return q.value.map((re) => ({ kind: "row", key: re.id, row: re }));
      const ge = [];
      for (const re of Ae.value) {
        const ve = m.value.has(re.key);
        if (ge.push({
          kind: "header",
          key: re.key,
          header: re.header,
          empty: re.empty,
          count: re.rows.length,
          color: re.color,
          folderId: re.folderId,
          editable: re.editable,
          summary: be(re.rows),
          collapsed: ve
        }), !ve)
          for (const Ze of re.rows)
            ge.push({ kind: "row", key: `${re.key}:${Ze.id}`, row: Ze });
      }
      return ge;
    }), B = W(() => a.value.length);
    function F(ge) {
      const re = new Set(m.value);
      re.has(ge) ? re.delete(ge) : re.add(ge), m.value = re, s(re);
    }
    function O(ge, re) {
      a.value = a.value.map((ve) => ve.id === ge ? { ...ve, labels: re } : ve);
    }
    async function H(ge, re) {
      p.value = "";
      const ve = re ? l.value.find((Qe) => Qe.id === re) ?? null : null, Ze = a.value;
      a.value = a.value.map(
        (Qe) => Qe.id === ge ? {
          ...Qe,
          group_id: re,
          group_name: ve?.name ?? void 0,
          group_color: ve?.color ?? void 0
        } : Qe
      );
      try {
        await Rw(ge, re);
      } catch (Qe) {
        a.value = Ze, p.value = We(Qe, "Couldn’t move this Workflow.");
      }
    }
    function K() {
      le(), z.value = null, R.value = "", J.value = "coral", p.value = "", D.value = !0;
    }
    function pe(ge) {
      const re = l.value.find((ve) => ve.id === ge);
      re && (le(), z.value = re.id, R.value = re.name, J.value = re.color, p.value = "", D.value = !0);
    }
    function $e() {
      D.value = !1, Z();
    }
    async function Ie() {
      const ge = R.value.trim();
      if (!(!ge || k.value)) {
        k.value = !0, p.value = "";
        try {
          if (z.value) {
            const re = await Dw(z.value, { name: ge, color: J.value });
            l.value = l.value.map((ve) => ve.id === re.id ? { ...ve, ...re } : ve), a.value = a.value.map(
              (ve) => ve.group_id === re.id ? { ...ve, group_name: re.name, group_color: re.color } : ve
            );
          } else {
            const re = await Pw(ge, J.value);
            l.value = [...l.value, re], S.value = "folder";
          }
          D.value = !1;
        } catch (re) {
          p.value = We(re, "Couldn’t save folder.");
        } finally {
          k.value = !1;
        }
      }
    }
    async function ke(ge) {
      p.value = "";
      try {
        await Lw(ge), l.value = l.value.filter((re) => re.id !== ge), a.value = a.value.map(
          (re) => re.group_id === ge ? { ...re, group_id: null, group_name: void 0, group_color: void 0 } : re
        );
      } catch (re) {
        p.value = We(re, "Couldn’t delete folder.");
      }
    }
    function Me() {
      E.value = null, y.value = [];
    }
    function Pe(ge) {
      y.value = y.value.filter((re) => re.toLowerCase() !== ge.toLowerCase());
    }
    const Ve = Sw();
    async function lt() {
      const ge = Ve();
      c.value = !0, u.value = "";
      try {
        const re = await Ll({ includeInterfaces: !1, includePreviews: !0, limit: 100 });
        if (!ge()) return;
        a.value = re, d.value = !0;
        const ve = await Bw().catch(() => null);
        ge() && ve && (l.value = ve.groups);
      } catch (re) {
        ge() && (u.value = We(re, "Couldn’t load your Workflows."));
      } finally {
        ge() && (c.value = !1);
      }
    }
    const ft = W(() => !!N.value.trim() && !T.value);
    function mo() {
      le(), N.value = "", _.value = "", p.value = "", M.value = !0;
    }
    function jn() {
      M.value = !1, Z(), ie.pendingDraftId && ie.abandon().then(lt);
    }
    async function Sn() {
      if (!M.value || T.value) return;
      const ge = N.value.trim();
      if (!ge) {
        p.value = "Name your Workflow first.";
        return;
      }
      T.value = !0, p.value = "";
      try {
        const re = await ie.create(ge, _.value, o.value || void 0);
        M.value = !1, n("open", re, ge);
      } catch (re) {
        p.value = We(re, "Couldn’t create the Workflow.");
      } finally {
        T.value = !1;
      }
    }
    const dn = G(null), fn = G(!1), pn = G(!1), yo = {
      header: { class: "kx-modal-head" },
      content: { style: "padding: 0" },
      footer: { class: "kx-modal-foot" }
    };
    function ps() {
      le(), A.value = !0;
    }
    function hs() {
      A.value = !1, Z();
    }
    function $i(ge) {
      const re = Array.from(L.value?.querySelectorAll("button[aria-label]") ?? []).find((ve) => ve.getAttribute("aria-label") === `Actions for ${ge.title}`) ?? null;
      le(re), pn.value = !1, dn.value = ge;
    }
    function Ei() {
      pn.value = !1, dn.value = null, Z();
    }
    async function vs() {
      pn.value && (pn.value = !1, await ze(), L.value?.querySelector('button[aria-label^="Actions for"]')?.focus(), Q += 1, U.value = null, te.value = null);
    }
    async function gs() {
      const ge = dn.value;
      if (!(!ge || fn.value)) {
        fn.value = !0, p.value = "";
        try {
          await nc(ge.id), ys(ge.id), await lt(), pn.value = !0, dn.value = null;
        } catch (re) {
          p.value = We(re, "Couldn’t delete this Workflow.");
        } finally {
          fn.value = !1;
        }
      }
    }
    let Rt = null, Cn = 0, Nn = !0;
    async function xi(ge) {
      const re = Array.from(L.value?.querySelectorAll("button[aria-label]") ?? []).find((Qe) => Qe.getAttribute("aria-label") === `Actions for ${ge.title}`) ?? null;
      le(re), Rt?.dispose(), Rt = null;
      const ve = ++Cn;
      if (x.value = ge, await ze(), !Nn || ve !== Cn || !P.value) return;
      const Ze = await Mp(P.value, ge.id, ge.title, ms, (Qe) => {
        p.value = Qe;
      });
      if (!Nn || ve !== Cn || !x.value) {
        Ze?.dispose();
        return;
      }
      Rt = Ze;
    }
    function ms() {
      Cn++, Rt?.dispose(), Rt = null, x.value = null, Z();
    }
    rt(() => {
      Nn = !1, Cn++, Rt?.dispose(), Rt = null;
    });
    function Si(ge) {
      const re = a.value.find((ve) => ve.id === ge);
      n("open", ge, re?.title);
    }
    ep(lt);
    const { acceptDeletion: ys } = $b(a, (ge) => ge.id, void 0, lt);
    return (ge, re) => (w(), C("div", {
      ref_key: "rootEl",
      ref: L,
      class: "wf-list kx"
    }, [
      V(s1, {
        "total-count": d.value ? B.value : null,
        "filtered-count": d.value ? q.value.length : null,
        "label-counts": X.value,
        "label-vocab": ee.value,
        q: b.value,
        "onUpdate:q": re[0] || (re[0] = (ve) => b.value = ve),
        "selected-labels": y.value,
        "onUpdate:selectedLabels": re[1] || (re[1] = (ve) => y.value = ve),
        "status-filter": E.value,
        "onUpdate:statusFilter": re[2] || (re[2] = (ve) => E.value = ve),
        "group-by": S.value,
        "onUpdate:groupBy": re[3] || (re[3] = (ve) => S.value = ve),
        "view-mode": $.value,
        "onUpdate:viewMode": re[4] || (re[4] = (ve) => $.value = ve),
        onCreateFolder: K,
        onImport: ps,
        onCreate: mo
      }, null, 8, ["total-count", "filtered-count", "label-counts", "label-vocab", "q", "selected-labels", "status-filter", "group-by", "view-mode"]),
      ce.value ? (w(), C("div", ck, [
        re[19] || (re[19] = v("span", { class: "wf-af-label" }, "Active filters:", -1)),
        E.value ? (w(), C("span", dk, [
          v("span", null, "Status: " + j(E.value === "published" ? "Published" : E.value === "edits" ? "Draft edits" : "Draft"), 1),
          v("button", {
            type: "button",
            "aria-label": "Clear status filter",
            onClick: re[5] || (re[5] = (ve) => E.value = null)
          }, "×")
        ])) : Y("", !0),
        (w(!0), C(de, null, Te(y.value, (ve) => (w(), C("span", {
          key: ve,
          class: "wf-af-pill"
        }, [
          v("span", null, "Label: " + j(ve), 1),
          v("button", {
            type: "button",
            "aria-label": `Remove label filter ${ve}`,
            onClick: (Ze) => Pe(ve)
          }, "×", 8, fk)
        ]))), 128)),
        v("button", {
          type: "button",
          class: "wf-af-clear",
          onClick: Me
        }, "Clear all")
      ])) : Y("", !0),
      p.value ? (w(), ue(f(Xe), {
        key: 1,
        class: "wf-banner",
        severity: "error",
        onClose: re[6] || (re[6] = (ve) => p.value = "")
      }, {
        default: ae(() => [
          me(j(p.value), 1)
        ]),
        _: 1
      })) : Y("", !0),
      g.value ? (w(), ue(f(Xe), {
        key: 2,
        class: "wf-banner",
        severity: "error",
        onClose: re[7] || (re[7] = (ve) => g.value = "")
      }, {
        default: ae(() => [
          me(j(g.value), 1)
        ]),
        _: 1
      })) : Y("", !0),
      V(f(Ut), {
        visible: D.value,
        modal: !0,
        "dismissable-mask": !0,
        class: "kx-modal",
        pt: yo,
        "aria-label": z.value ? "Rename Folder" : "New Folder",
        "onUpdate:visible": re[9] || (re[9] = (ve) => {
          ve || $e();
        })
      }, {
        header: ae(() => [
          v("span", pk, [
            V(f(se), {
              icon: "tabler:folder-plus",
              "aria-hidden": "true"
            })
          ]),
          v("div", hk, [
            v("div", vk, j(z.value ? "Rename folder" : "New workflow folder"), 1),
            re[20] || (re[20] = v("div", { class: "kx-modal-head-sub" }, "Group related workflows together. Deleting a folder keeps its workflows.", -1))
          ])
        ]),
        footer: ae(() => [
          V(f(ye), {
            severity: "secondary",
            outlined: "",
            onClick: $e
          }, {
            default: ae(() => [...re[23] || (re[23] = [
              me("Cancel", -1)
            ])]),
            _: 1
          }),
          V(f(ye), {
            disabled: !R.value.trim() || k.value,
            loading: k.value,
            onClick: Ie
          }, {
            default: ae(() => [
              v("span", null, j(z.value ? "Save changes" : "Create folder"), 1)
            ]),
            _: 1
          }, 8, ["disabled", "loading"])
        ]),
        default: ae(() => [
          v("div", gk, [
            v("div", mk, [
              re[21] || (re[21] = v("label", { class: "kx-field-lbl" }, "Folder name", -1)),
              V(f(ct), {
                modelValue: R.value,
                "onUpdate:modelValue": re[8] || (re[8] = (ve) => R.value = ve),
                class: "kx-input",
                type: "text",
                placeholder: "e.g. Revenue & Deal Desk",
                "aria-label": "Folder name",
                autofocus: "",
                onKeydown: nt(Ie, ["enter"])
              }, null, 8, ["modelValue"])
            ]),
            v("div", yk, [
              re[22] || (re[22] = v("label", { class: "kx-field-lbl" }, "Color marker", -1)),
              v("div", wk, [
                (w(), C(de, null, Te(I, (ve) => v("button", {
                  key: ve,
                  type: "button",
                  class: _e(["wf-color-opt", [`wf-dot--${ve}`, J.value === ve && "is-selected"]]),
                  "aria-label": ve,
                  "aria-checked": J.value === ve,
                  role: "radio",
                  onClick: (Ze) => J.value = ve
                }, null, 10, bk)), 64))
              ])
            ])
          ])
        ]),
        _: 1
      }, 8, ["visible", "aria-label"]),
      V(f(Ut), {
        visible: M.value,
        modal: !0,
        "dismissable-mask": !0,
        class: "kx-modal",
        pt: yo,
        "aria-label": "New Workflow",
        "onUpdate:visible": re[12] || (re[12] = (ve) => {
          ve || jn();
        })
      }, {
        header: ae(() => [
          v("span", kk, [
            V(f(se), {
              icon: "tabler:route",
              "aria-hidden": "true"
            })
          ]),
          re[24] || (re[24] = v("div", {
            class: "kx-modal-head-text",
            style: { flex: "1" }
          }, [
            v("div", { class: "kx-modal-head-title" }, "New Workflow"),
            v("div", { class: "kx-modal-head-sub" }, "Start with inputs and a result. Add an Error exit only when you need one.")
          ], -1))
        ]),
        footer: ae(() => [
          V(f(ye), {
            severity: "secondary",
            outlined: "",
            onClick: jn
          }, {
            default: ae(() => [...re[28] || (re[28] = [
              me("Cancel", -1)
            ])]),
            _: 1
          }),
          V(f(ye), {
            disabled: !ft.value,
            loading: T.value,
            onClick: Sn
          }, {
            default: ae(() => [
              T.value ? Y("", !0) : (w(), ue(f(se), {
                key: 0,
                icon: "tabler:check",
                "aria-hidden": "true"
              })),
              re[29] || (re[29] = v("span", null, "Create", -1))
            ]),
            _: 1
          }, 8, ["disabled", "loading"])
        ]),
        default: ae(() => [
          v("div", _k, [
            v("div", $k, [
              re[25] || (re[25] = v("label", { class: "kx-field-lbl" }, "Name", -1)),
              V(f(ct), {
                modelValue: N.value,
                "onUpdate:modelValue": re[10] || (re[10] = (ve) => N.value = ve),
                class: "kx-input",
                type: "text",
                placeholder: "Name your Workflow",
                "aria-label": "Workflow name",
                autofocus: "",
                onKeydown: nt(Sn, ["enter"])
              }, null, 8, ["modelValue"])
            ]),
            v("div", Ek, [
              re[26] || (re[26] = v("label", { class: "kx-field-lbl" }, [
                me("Label "),
                v("span", { class: "kx-field-opt" }, "optional")
              ], -1)),
              V(f(ct), {
                modelValue: _.value,
                "onUpdate:modelValue": re[11] || (re[11] = (ve) => _.value = ve),
                class: "kx-input",
                type: "text",
                placeholder: "e.g. sales",
                "aria-label": "Workflow label",
                onKeydown: nt(Sn, ["enter"])
              }, null, 8, ["modelValue"])
            ]),
            o.value ? (w(), C("p", xk, [
              V(f(se), {
                icon: "tabler:folder",
                "aria-hidden": "true"
              }),
              re[27] || (re[27] = v("span", null, "Placed in the selected folder.", -1))
            ])) : Y("", !0)
          ])
        ]),
        _: 1
      }, 8, ["visible"]),
      V(lk, {
        open: A.value,
        onClose: hs,
        onOpen: re[13] || (re[13] = (ve) => n("open", ve))
      }, null, 8, ["open"]),
      V(f(Ut), {
        visible: !!dn.value,
        modal: !0,
        "dismissable-mask": !0,
        class: "kx-modal wf-del-modal",
        pt: yo,
        "aria-label": "Delete Workflow",
        "onUpdate:visible": re[14] || (re[14] = (ve) => {
          ve || Ei();
        }),
        onAfterHide: vs
      }, {
        header: ae(() => [
          v("span", Sk, [
            V(f(se), {
              icon: "tabler:trash",
              "aria-hidden": "true"
            })
          ]),
          re[30] || (re[30] = v("div", {
            class: "kx-modal-head-text",
            style: { flex: "1" }
          }, [
            v("div", { class: "kx-modal-head-title" }, "Delete Workflow"),
            v("div", { class: "kx-modal-head-sub" }, "This removes the Workflow and its history. It can’t be undone.")
          ], -1))
        ]),
        footer: ae(() => [
          V(f(ye), {
            severity: "secondary",
            outlined: "",
            onClick: Ei
          }, {
            default: ae(() => [...re[33] || (re[33] = [
              me("Cancel", -1)
            ])]),
            _: 1
          }),
          V(f(ye), {
            severity: "danger",
            disabled: fn.value,
            loading: fn.value,
            onClick: gs
          }, {
            default: ae(() => [
              fn.value ? Y("", !0) : (w(), ue(f(se), {
                key: 0,
                icon: "tabler:trash",
                "aria-hidden": "true"
              })),
              re[34] || (re[34] = v("span", null, "Delete", -1))
            ]),
            _: 1
          }, 8, ["disabled", "loading"])
        ]),
        default: ae(() => [
          v("div", Ck, [
            v("p", Nk, [
              re[31] || (re[31] = me("Delete ", -1)),
              v("strong", null, j(dn.value?.title), 1),
              re[32] || (re[32] = me("?", -1))
            ])
          ])
        ]),
        _: 1
      }, 8, ["visible"]),
      v("main", {
        class: _e(["kx-body", { "kx-body--state": !h.value && !q.value.length }])
      }, [
        u.value && a.value.length ? (w(), ue(f(Xe), {
          key: 0,
          class: "wf-banner",
          severity: "error"
        }, {
          default: ae(() => [
            me(j(u.value) + " ", 1),
            V(f(ye), {
              label: "Retry",
              size: "small",
              text: "",
              onClick: lt
            })
          ]),
          _: 1
        })) : Y("", !0),
        h.value ? (w(), C("div", Ik, [
          v("div", Mk, [
            (w(), C(de, null, Te(3, (ve) => v("div", {
              key: ve,
              class: "wf-list-skeleton-row"
            }, [
              V(f(ec), {
                width: "2rem",
                height: "2rem",
                animation: "none"
              }),
              V(f(ec), {
                width: "min(12rem, 45%)",
                height: "0.875rem",
                animation: "none"
              })
            ])), 64))
          ])
        ])) : u.value && !a.value.length ? (w(), C("div", Tk, [
          re[35] || (re[35] = v("p", { class: "kx-empty-title" }, "Couldn’t load Workflows", -1)),
          v("p", Ok, j(u.value), 1),
          V(f(ye), {
            label: "Retry",
            onClick: lt
          })
        ])) : !q.value.length && !b.value.trim() && !ce.value ? (w(), C("div", Ak, [
          v("div", Rk, [
            V(f(se), {
              icon: "tabler:route",
              "aria-hidden": "true"
            })
          ]),
          re[36] || (re[36] = v("p", { class: "kx-empty-title" }, "No Workflows yet", -1)),
          re[37] || (re[37] = v("p", { class: "kx-empty-sub" }, "Create a Workflow from typed Blocks, then publish it when it’s ready.", -1))
        ])) : q.value.length ? $.value === "cards" ? (w(), ue(ok, {
          key: 5,
          sections: Ae.value,
          "collapsed-keys": m.value,
          folders: l.value,
          "all-labels": ee.value,
          draggable: S.value === "folder" && l.value.length > 0,
          "show-headers": we.value,
          onOpen: Si,
          onLabelsSaved: O,
          onLabelError: re[15] || (re[15] = (ve) => g.value = ve),
          onExportError: re[16] || (re[16] = (ve) => p.value = ve),
          onShare: xi,
          onAskDelete: $i,
          onToggleGroup: F,
          onMoveToFolder: H,
          onRenameFolder: pe,
          onDeleteFolder: ke
        }, null, 8, ["sections", "collapsed-keys", "folders", "all-labels", "draggable", "show-headers"])) : (w(), ue(w0, {
          key: 6,
          items: xe.value,
          folders: l.value,
          "all-labels": ee.value,
          "show-folder-col": S.value !== "folder" && l.value.length > 0,
          draggable: S.value === "folder" && l.value.length > 0,
          onOpen: Si,
          onLabelsSaved: O,
          onLabelError: re[17] || (re[17] = (ve) => g.value = ve),
          onExportError: re[18] || (re[18] = (ve) => p.value = ve),
          onShare: xi,
          onAskDelete: $i,
          onToggleGroup: F,
          onMoveToFolder: H,
          onRenameFolder: pe,
          onDeleteFolder: ke
        }, null, 8, ["items", "folders", "all-labels", "show-folder-col", "draggable"])) : (w(), C("div", Dk, [
          v("div", Pk, [
            V(f(se), {
              icon: "tabler:search",
              "aria-hidden": "true"
            })
          ]),
          re[38] || (re[38] = v("p", { class: "kx-empty-title" }, "No matching Workflows", -1)),
          v("p", Lk, j(ce.value ? "Try clearing one of your active status or label filters." : `Nothing matches "${b.value}".`), 1),
          ce.value ? (w(), ue(f(ye), {
            key: 0,
            severity: "secondary",
            outlined: "",
            label: "Clear filters",
            onClick: Me
          })) : Y("", !0)
        ]))
      ], 2),
      x.value ? (w(), C("div", {
        key: 3,
        ref_key: "shareHost",
        ref: P
      }, null, 512)) : Y("", !0)
    ], 512));
  }
});
function Ko(e) {
  return tp() ? (er(e), !0) : !1;
}
function tn(e) {
  return typeof e == "function" ? e() : f(e);
}
const Vk = typeof window < "u" && typeof document < "u", Fk = (e) => typeof e < "u", zk = Object.prototype.toString, Hk = (e) => zk.call(e) === "[object Object]", Uk = () => {
};
function qk(e, t) {
  function n(...i) {
    return new Promise((o, r) => {
      Promise.resolve(e(() => t.apply(this, i), { fn: t, thisArg: this, args: i })).then(o).catch(r);
    });
  }
  return n;
}
const Tp = (e) => e();
function Wk(e = Tp) {
  const t = G(!0);
  function n() {
    t.value = !1;
  }
  function i() {
    t.value = !0;
  }
  const o = (...r) => {
    t.value && e(...r);
  };
  return { isActive: _w(t), pause: n, resume: i, eventFilter: o };
}
function bc(e, t = !1, n = "Timeout") {
  return new Promise((i, o) => {
    setTimeout(t ? () => o(n) : i, e);
  });
}
function jk(e, t, n = {}) {
  const {
    eventFilter: i = Tp,
    ...o
  } = n;
  return Ne(
    e,
    qk(
      i,
      t
    ),
    o
  );
}
function Zn(e, t, n = {}) {
  const {
    eventFilter: i,
    ...o
  } = n, { eventFilter: r, pause: s, resume: a, isActive: l } = Wk(i);
  return { stop: jk(
    e,
    t,
    {
      ...o,
      eventFilter: r
    }
  ), pause: s, resume: a, isActive: l };
}
function Gk(e, t = {}) {
  if (!Dl(e))
    return bw(e);
  const n = Array.isArray(e.value) ? Array.from({ length: e.value.length }) : {};
  for (const i in e.value)
    n[i] = kw(() => ({
      get() {
        return e.value[i];
      },
      set(o) {
        var r;
        if ((r = tn(t.replaceRef)) != null ? r : !0)
          if (Array.isArray(e.value)) {
            const a = [...e.value];
            a[i] = o, e.value = a;
          } else {
            const a = { ...e.value, [i]: o };
            Object.setPrototypeOf(a, Object.getPrototypeOf(e.value)), e.value = a;
          }
        else
          e.value[i] = o;
      }
    }));
  return n;
}
function Qa(e, t = !1) {
  function n(d, { flush: h = "sync", deep: p = !1, timeout: g, throwOnTimeout: b } = {}) {
    let y = null;
    const S = [new Promise(($) => {
      y = Ne(
        e,
        (m) => {
          d(m) !== t && (y?.(), $(m));
        },
        {
          flush: h,
          deep: p,
          immediate: !0
        }
      );
    })];
    return g != null && S.push(
      bc(g, b).then(() => tn(e)).finally(() => y?.())
    ), Promise.race(S);
  }
  function i(d, h) {
    if (!Dl(d))
      return n((m) => m === d, h);
    const { flush: p = "sync", deep: g = !1, timeout: b, throwOnTimeout: y } = h ?? {};
    let E = null;
    const $ = [new Promise((m) => {
      E = Ne(
        [e, d],
        ([N, _]) => {
          t !== (N === _) && (E?.(), m(N));
        },
        {
          flush: p,
          deep: g,
          immediate: !0
        }
      );
    })];
    return b != null && $.push(
      bc(b, y).then(() => tn(e)).finally(() => (E?.(), tn(e)))
    ), Promise.race($);
  }
  function o(d) {
    return n((h) => !!h, d);
  }
  function r(d) {
    return i(null, d);
  }
  function s(d) {
    return i(void 0, d);
  }
  function a(d) {
    return n(Number.isNaN, d);
  }
  function l(d, h) {
    return n((p) => {
      const g = Array.from(p);
      return g.includes(d) || g.includes(tn(d));
    }, h);
  }
  function c(d) {
    return u(1, d);
  }
  function u(d = 1, h) {
    let p = -1;
    return n(() => (p += 1, p >= d), h);
  }
  return Array.isArray(tn(e)) ? {
    toMatch: n,
    toContains: l,
    changed: c,
    changedTimes: u,
    get not() {
      return Qa(e, !t);
    }
  } : {
    toMatch: n,
    toBe: i,
    toBeTruthy: o,
    toBeNull: r,
    toBeNaN: a,
    toBeUndefined: s,
    changed: c,
    changedTimes: u,
    get not() {
      return Qa(e, !t);
    }
  };
}
function el(e) {
  return Qa(e);
}
function Yk(e) {
  var t;
  const n = tn(e);
  return (t = n?.$el) != null ? t : n;
}
const Op = Vk ? window : void 0;
function Ap(...e) {
  let t, n, i, o;
  if (typeof e[0] == "string" || Array.isArray(e[0]) ? ([n, i, o] = e, t = Op) : [t, n, i, o] = e, !t)
    return Uk;
  Array.isArray(n) || (n = [n]), Array.isArray(i) || (i = [i]);
  const r = [], s = () => {
    r.forEach((u) => u()), r.length = 0;
  }, a = (u, d, h, p) => (u.addEventListener(d, h, p), () => u.removeEventListener(d, h, p)), l = Ne(
    () => [Yk(t), tn(o)],
    ([u, d]) => {
      if (s(), !u)
        return;
      const h = Hk(d) ? { ...d } : d;
      r.push(
        ...n.flatMap((p) => i.map((g) => a(u, p, g, h)))
      );
    },
    { immediate: !0, flush: "post" }
  ), c = () => {
    l(), s();
  };
  return Ko(c), c;
}
function Xk(e) {
  return typeof e == "function" ? e : typeof e == "string" ? (t) => t.key === e : Array.isArray(e) ? (t) => e.includes(t.key) : () => !0;
}
function kc(...e) {
  let t, n, i = {};
  e.length === 3 ? (t = e[0], n = e[1], i = e[2]) : e.length === 2 ? typeof e[1] == "object" ? (t = !0, n = e[0], i = e[1]) : (t = e[0], n = e[1]) : (t = !0, n = e[0]);
  const {
    target: o = Op,
    eventName: r = "keydown",
    passive: s = !1,
    dedupe: a = !1
  } = i, l = Xk(t);
  return Ap(o, r, (u) => {
    u.repeat && tn(a) || l(u) && n(u);
  }, s);
}
function Kk(e) {
  return JSON.parse(JSON.stringify(e));
}
function Ds(e, t, n, i = {}) {
  var o, r, s;
  const {
    clone: a = !1,
    passive: l = !1,
    eventName: c,
    deep: u = !1,
    defaultValue: d,
    shouldEmit: h
  } = i, p = Wn(), g = n || p?.emit || ((o = p?.$emit) == null ? void 0 : o.bind(p)) || ((s = (r = p?.proxy) == null ? void 0 : r.$emit) == null ? void 0 : s.bind(p?.proxy));
  let b = c;
  t || (t = "modelValue"), b = b || `update:${t.toString()}`;
  const y = ($) => a ? typeof a == "function" ? a($) : Kk($) : $, E = () => Fk(e[t]) ? y(e[t]) : d, S = ($) => {
    h ? h($) && g(b, $) : g(b, $);
  };
  if (l) {
    const $ = E(), m = G($);
    let N = !1;
    return Ne(
      () => e[t],
      (_) => {
        N || (N = !0, m.value = y(_), ze(() => N = !1));
      }
    ), Ne(
      m,
      (_) => {
        !N && (_ !== e[t] || u) && S(_);
      },
      { deep: u }
    ), m;
  } else
    return W({
      get() {
        return E();
      },
      set($) {
        S($);
      }
    });
}
var Zk = { value: () => {
} };
function Zr() {
  for (var e = 0, t = arguments.length, n = {}, i; e < t; ++e) {
    if (!(i = arguments[e] + "") || i in n || /[\s.]/.test(i))
      throw new Error("illegal type: " + i);
    n[i] = [];
  }
  return new nr(n);
}
function nr(e) {
  this._ = e;
}
function Jk(e, t) {
  return e.trim().split(/^|\s+/).map(function(n) {
    var i = "", o = n.indexOf(".");
    if (o >= 0 && (i = n.slice(o + 1), n = n.slice(0, o)), n && !t.hasOwnProperty(n))
      throw new Error("unknown type: " + n);
    return { type: n, name: i };
  });
}
nr.prototype = Zr.prototype = {
  constructor: nr,
  on: function(e, t) {
    var n = this._, i = Jk(e + "", n), o, r = -1, s = i.length;
    if (arguments.length < 2) {
      for (; ++r < s; )
        if ((o = (e = i[r]).type) && (o = Qk(n[o], e.name)))
          return o;
      return;
    }
    if (t != null && typeof t != "function")
      throw new Error("invalid callback: " + t);
    for (; ++r < s; )
      if (o = (e = i[r]).type)
        n[o] = _c(n[o], e.name, t);
      else if (t == null)
        for (o in n)
          n[o] = _c(n[o], e.name, null);
    return this;
  },
  copy: function() {
    var e = {}, t = this._;
    for (var n in t)
      e[n] = t[n].slice();
    return new nr(e);
  },
  call: function(e, t) {
    if ((o = arguments.length - 2) > 0)
      for (var n = new Array(o), i = 0, o, r; i < o; ++i)
        n[i] = arguments[i + 2];
    if (!this._.hasOwnProperty(e))
      throw new Error("unknown type: " + e);
    for (r = this._[e], i = 0, o = r.length; i < o; ++i)
      r[i].value.apply(t, n);
  },
  apply: function(e, t, n) {
    if (!this._.hasOwnProperty(e))
      throw new Error("unknown type: " + e);
    for (var i = this._[e], o = 0, r = i.length; o < r; ++o)
      i[o].value.apply(t, n);
  }
};
function Qk(e, t) {
  for (var n = 0, i = e.length, o; n < i; ++n)
    if ((o = e[n]).name === t)
      return o.value;
}
function _c(e, t, n) {
  for (var i = 0, o = e.length; i < o; ++i)
    if (e[i].name === t) {
      e[i] = Zk, e = e.slice(0, i).concat(e.slice(i + 1));
      break;
    }
  return n != null && e.push({ name: t, value: n }), e;
}
var tl = "http://www.w3.org/1999/xhtml";
const $c = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: tl,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};
function Jr(e) {
  var t = e += "", n = t.indexOf(":");
  return n >= 0 && (t = e.slice(0, n)) !== "xmlns" && (e = e.slice(n + 1)), $c.hasOwnProperty(t) ? { space: $c[t], local: e } : e;
}
function e_(e) {
  return function() {
    var t = this.ownerDocument, n = this.namespaceURI;
    return n === tl && t.documentElement.namespaceURI === tl ? t.createElement(e) : t.createElementNS(n, e);
  };
}
function t_(e) {
  return function() {
    return this.ownerDocument.createElementNS(e.space, e.local);
  };
}
function Rp(e) {
  var t = Jr(e);
  return (t.local ? t_ : e_)(t);
}
function n_() {
}
function Yl(e) {
  return e == null ? n_ : function() {
    return this.querySelector(e);
  };
}
function o_(e) {
  typeof e != "function" && (e = Yl(e));
  for (var t = this._groups, n = t.length, i = new Array(n), o = 0; o < n; ++o)
    for (var r = t[o], s = r.length, a = i[o] = new Array(s), l, c, u = 0; u < s; ++u)
      (l = r[u]) && (c = e.call(l, l.__data__, u, r)) && ("__data__" in l && (c.__data__ = l.__data__), a[u] = c);
  return new wt(i, this._parents);
}
function i_(e) {
  return e == null ? [] : Array.isArray(e) ? e : Array.from(e);
}
function r_() {
  return [];
}
function Dp(e) {
  return e == null ? r_ : function() {
    return this.querySelectorAll(e);
  };
}
function s_(e) {
  return function() {
    return i_(e.apply(this, arguments));
  };
}
function a_(e) {
  typeof e == "function" ? e = s_(e) : e = Dp(e);
  for (var t = this._groups, n = t.length, i = [], o = [], r = 0; r < n; ++r)
    for (var s = t[r], a = s.length, l, c = 0; c < a; ++c)
      (l = s[c]) && (i.push(e.call(l, l.__data__, c, s)), o.push(l));
  return new wt(i, o);
}
function Pp(e) {
  return function() {
    return this.matches(e);
  };
}
function Lp(e) {
  return function(t) {
    return t.matches(e);
  };
}
var l_ = Array.prototype.find;
function u_(e) {
  return function() {
    return l_.call(this.children, e);
  };
}
function c_() {
  return this.firstElementChild;
}
function d_(e) {
  return this.select(e == null ? c_ : u_(typeof e == "function" ? e : Lp(e)));
}
var f_ = Array.prototype.filter;
function p_() {
  return Array.from(this.children);
}
function h_(e) {
  return function() {
    return f_.call(this.children, e);
  };
}
function v_(e) {
  return this.selectAll(e == null ? p_ : h_(typeof e == "function" ? e : Lp(e)));
}
function g_(e) {
  typeof e != "function" && (e = Pp(e));
  for (var t = this._groups, n = t.length, i = new Array(n), o = 0; o < n; ++o)
    for (var r = t[o], s = r.length, a = i[o] = [], l, c = 0; c < s; ++c)
      (l = r[c]) && e.call(l, l.__data__, c, r) && a.push(l);
  return new wt(i, this._parents);
}
function Bp(e) {
  return new Array(e.length);
}
function m_() {
  return new wt(this._enter || this._groups.map(Bp), this._parents);
}
function wr(e, t) {
  this.ownerDocument = e.ownerDocument, this.namespaceURI = e.namespaceURI, this._next = null, this._parent = e, this.__data__ = t;
}
wr.prototype = {
  constructor: wr,
  appendChild: function(e) {
    return this._parent.insertBefore(e, this._next);
  },
  insertBefore: function(e, t) {
    return this._parent.insertBefore(e, t);
  },
  querySelector: function(e) {
    return this._parent.querySelector(e);
  },
  querySelectorAll: function(e) {
    return this._parent.querySelectorAll(e);
  }
};
function y_(e) {
  return function() {
    return e;
  };
}
function w_(e, t, n, i, o, r) {
  for (var s = 0, a, l = t.length, c = r.length; s < c; ++s)
    (a = t[s]) ? (a.__data__ = r[s], i[s] = a) : n[s] = new wr(e, r[s]);
  for (; s < l; ++s)
    (a = t[s]) && (o[s] = a);
}
function b_(e, t, n, i, o, r, s) {
  var a, l, c = /* @__PURE__ */ new Map(), u = t.length, d = r.length, h = new Array(u), p;
  for (a = 0; a < u; ++a)
    (l = t[a]) && (h[a] = p = s.call(l, l.__data__, a, t) + "", c.has(p) ? o[a] = l : c.set(p, l));
  for (a = 0; a < d; ++a)
    p = s.call(e, r[a], a, r) + "", (l = c.get(p)) ? (i[a] = l, l.__data__ = r[a], c.delete(p)) : n[a] = new wr(e, r[a]);
  for (a = 0; a < u; ++a)
    (l = t[a]) && c.get(h[a]) === l && (o[a] = l);
}
function k_(e) {
  return e.__data__;
}
function __(e, t) {
  if (!arguments.length)
    return Array.from(this, k_);
  var n = t ? b_ : w_, i = this._parents, o = this._groups;
  typeof e != "function" && (e = y_(e));
  for (var r = o.length, s = new Array(r), a = new Array(r), l = new Array(r), c = 0; c < r; ++c) {
    var u = i[c], d = o[c], h = d.length, p = $_(e.call(u, u && u.__data__, c, i)), g = p.length, b = a[c] = new Array(g), y = s[c] = new Array(g), E = l[c] = new Array(h);
    n(u, d, b, y, E, p, t);
    for (var S = 0, $ = 0, m, N; S < g; ++S)
      if (m = b[S]) {
        for (S >= $ && ($ = S + 1); !(N = y[$]) && ++$ < g; )
          ;
        m._next = N || null;
      }
  }
  return s = new wt(s, i), s._enter = a, s._exit = l, s;
}
function $_(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function E_() {
  return new wt(this._exit || this._groups.map(Bp), this._parents);
}
function x_(e, t, n) {
  var i = this.enter(), o = this, r = this.exit();
  return typeof e == "function" ? (i = e(i), i && (i = i.selection())) : i = i.append(e + ""), t != null && (o = t(o), o && (o = o.selection())), n == null ? r.remove() : n(r), i && o ? i.merge(o).order() : o;
}
function S_(e) {
  for (var t = e.selection ? e.selection() : e, n = this._groups, i = t._groups, o = n.length, r = i.length, s = Math.min(o, r), a = new Array(o), l = 0; l < s; ++l)
    for (var c = n[l], u = i[l], d = c.length, h = a[l] = new Array(d), p, g = 0; g < d; ++g)
      (p = c[g] || u[g]) && (h[g] = p);
  for (; l < o; ++l)
    a[l] = n[l];
  return new wt(a, this._parents);
}
function C_() {
  for (var e = this._groups, t = -1, n = e.length; ++t < n; )
    for (var i = e[t], o = i.length - 1, r = i[o], s; --o >= 0; )
      (s = i[o]) && (r && s.compareDocumentPosition(r) ^ 4 && r.parentNode.insertBefore(s, r), r = s);
  return this;
}
function N_(e) {
  e || (e = I_);
  function t(d, h) {
    return d && h ? e(d.__data__, h.__data__) : !d - !h;
  }
  for (var n = this._groups, i = n.length, o = new Array(i), r = 0; r < i; ++r) {
    for (var s = n[r], a = s.length, l = o[r] = new Array(a), c, u = 0; u < a; ++u)
      (c = s[u]) && (l[u] = c);
    l.sort(t);
  }
  return new wt(o, this._parents).order();
}
function I_(e, t) {
  return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function M_() {
  var e = arguments[0];
  return arguments[0] = this, e.apply(null, arguments), this;
}
function T_() {
  return Array.from(this);
}
function O_() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var i = e[t], o = 0, r = i.length; o < r; ++o) {
      var s = i[o];
      if (s)
        return s;
    }
  return null;
}
function A_() {
  let e = 0;
  for (const t of this)
    ++e;
  return e;
}
function R_() {
  return !this.node();
}
function D_(e) {
  for (var t = this._groups, n = 0, i = t.length; n < i; ++n)
    for (var o = t[n], r = 0, s = o.length, a; r < s; ++r)
      (a = o[r]) && e.call(a, a.__data__, r, o);
  return this;
}
function P_(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function L_(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function B_(e, t) {
  return function() {
    this.setAttribute(e, t);
  };
}
function V_(e, t) {
  return function() {
    this.setAttributeNS(e.space, e.local, t);
  };
}
function F_(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttribute(e) : this.setAttribute(e, n);
  };
}
function z_(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttributeNS(e.space, e.local) : this.setAttributeNS(e.space, e.local, n);
  };
}
function H_(e, t) {
  var n = Jr(e);
  if (arguments.length < 2) {
    var i = this.node();
    return n.local ? i.getAttributeNS(n.space, n.local) : i.getAttribute(n);
  }
  return this.each((t == null ? n.local ? L_ : P_ : typeof t == "function" ? n.local ? z_ : F_ : n.local ? V_ : B_)(n, t));
}
function Vp(e) {
  return e.ownerDocument && e.ownerDocument.defaultView || e.document && e || e.defaultView;
}
function U_(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function q_(e, t, n) {
  return function() {
    this.style.setProperty(e, t, n);
  };
}
function W_(e, t, n) {
  return function() {
    var i = t.apply(this, arguments);
    i == null ? this.style.removeProperty(e) : this.style.setProperty(e, i, n);
  };
}
function j_(e, t, n) {
  return arguments.length > 1 ? this.each((t == null ? U_ : typeof t == "function" ? W_ : q_)(e, t, n ?? "")) : lo(this.node(), e);
}
function lo(e, t) {
  return e.style.getPropertyValue(t) || Vp(e).getComputedStyle(e, null).getPropertyValue(t);
}
function G_(e) {
  return function() {
    delete this[e];
  };
}
function Y_(e, t) {
  return function() {
    this[e] = t;
  };
}
function X_(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? delete this[e] : this[e] = n;
  };
}
function K_(e, t) {
  return arguments.length > 1 ? this.each((t == null ? G_ : typeof t == "function" ? X_ : Y_)(e, t)) : this.node()[e];
}
function Fp(e) {
  return e.trim().split(/^|\s+/);
}
function Xl(e) {
  return e.classList || new zp(e);
}
function zp(e) {
  this._node = e, this._names = Fp(e.getAttribute("class") || "");
}
zp.prototype = {
  add: function(e) {
    var t = this._names.indexOf(e);
    t < 0 && (this._names.push(e), this._node.setAttribute("class", this._names.join(" ")));
  },
  remove: function(e) {
    var t = this._names.indexOf(e);
    t >= 0 && (this._names.splice(t, 1), this._node.setAttribute("class", this._names.join(" ")));
  },
  contains: function(e) {
    return this._names.indexOf(e) >= 0;
  }
};
function Hp(e, t) {
  for (var n = Xl(e), i = -1, o = t.length; ++i < o; )
    n.add(t[i]);
}
function Up(e, t) {
  for (var n = Xl(e), i = -1, o = t.length; ++i < o; )
    n.remove(t[i]);
}
function Z_(e) {
  return function() {
    Hp(this, e);
  };
}
function J_(e) {
  return function() {
    Up(this, e);
  };
}
function Q_(e, t) {
  return function() {
    (t.apply(this, arguments) ? Hp : Up)(this, e);
  };
}
function e$(e, t) {
  var n = Fp(e + "");
  if (arguments.length < 2) {
    for (var i = Xl(this.node()), o = -1, r = n.length; ++o < r; )
      if (!i.contains(n[o]))
        return !1;
    return !0;
  }
  return this.each((typeof t == "function" ? Q_ : t ? Z_ : J_)(n, t));
}
function t$() {
  this.textContent = "";
}
function n$(e) {
  return function() {
    this.textContent = e;
  };
}
function o$(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.textContent = t ?? "";
  };
}
function i$(e) {
  return arguments.length ? this.each(e == null ? t$ : (typeof e == "function" ? o$ : n$)(e)) : this.node().textContent;
}
function r$() {
  this.innerHTML = "";
}
function s$(e) {
  return function() {
    this.innerHTML = e;
  };
}
function a$(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.innerHTML = t ?? "";
  };
}
function l$(e) {
  return arguments.length ? this.each(e == null ? r$ : (typeof e == "function" ? a$ : s$)(e)) : this.node().innerHTML;
}
function u$() {
  this.nextSibling && this.parentNode.appendChild(this);
}
function c$() {
  return this.each(u$);
}
function d$() {
  this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function f$() {
  return this.each(d$);
}
function p$(e) {
  var t = typeof e == "function" ? e : Rp(e);
  return this.select(function() {
    return this.appendChild(t.apply(this, arguments));
  });
}
function h$() {
  return null;
}
function v$(e, t) {
  var n = typeof e == "function" ? e : Rp(e), i = t == null ? h$ : typeof t == "function" ? t : Yl(t);
  return this.select(function() {
    return this.insertBefore(n.apply(this, arguments), i.apply(this, arguments) || null);
  });
}
function g$() {
  var e = this.parentNode;
  e && e.removeChild(this);
}
function m$() {
  return this.each(g$);
}
function y$() {
  var e = this.cloneNode(!1), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function w$() {
  var e = this.cloneNode(!0), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function b$(e) {
  return this.select(e ? w$ : y$);
}
function k$(e) {
  return arguments.length ? this.property("__data__", e) : this.node().__data__;
}
function _$(e) {
  return function(t) {
    e.call(this, t, this.__data__);
  };
}
function $$(e) {
  return e.trim().split(/^|\s+/).map(function(t) {
    var n = "", i = t.indexOf(".");
    return i >= 0 && (n = t.slice(i + 1), t = t.slice(0, i)), { type: t, name: n };
  });
}
function E$(e) {
  return function() {
    var t = this.__on;
    if (t) {
      for (var n = 0, i = -1, o = t.length, r; n < o; ++n)
        r = t[n], (!e.type || r.type === e.type) && r.name === e.name ? this.removeEventListener(r.type, r.listener, r.options) : t[++i] = r;
      ++i ? t.length = i : delete this.__on;
    }
  };
}
function x$(e, t, n) {
  return function() {
    var i = this.__on, o, r = _$(t);
    if (i) {
      for (var s = 0, a = i.length; s < a; ++s)
        if ((o = i[s]).type === e.type && o.name === e.name) {
          this.removeEventListener(o.type, o.listener, o.options), this.addEventListener(o.type, o.listener = r, o.options = n), o.value = t;
          return;
        }
    }
    this.addEventListener(e.type, r, n), o = { type: e.type, name: e.name, value: t, listener: r, options: n }, i ? i.push(o) : this.__on = [o];
  };
}
function S$(e, t, n) {
  var i = $$(e + ""), o, r = i.length, s;
  if (arguments.length < 2) {
    var a = this.node().__on;
    if (a) {
      for (var l = 0, c = a.length, u; l < c; ++l)
        for (o = 0, u = a[l]; o < r; ++o)
          if ((s = i[o]).type === u.type && s.name === u.name)
            return u.value;
    }
    return;
  }
  for (a = t ? x$ : E$, o = 0; o < r; ++o)
    this.each(a(i[o], t, n));
  return this;
}
function qp(e, t, n) {
  var i = Vp(e), o = i.CustomEvent;
  typeof o == "function" ? o = new o(t, n) : (o = i.document.createEvent("Event"), n ? (o.initEvent(t, n.bubbles, n.cancelable), o.detail = n.detail) : o.initEvent(t, !1, !1)), e.dispatchEvent(o);
}
function C$(e, t) {
  return function() {
    return qp(this, e, t);
  };
}
function N$(e, t) {
  return function() {
    return qp(this, e, t.apply(this, arguments));
  };
}
function I$(e, t) {
  return this.each((typeof t == "function" ? N$ : C$)(e, t));
}
function* M$() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var i = e[t], o = 0, r = i.length, s; o < r; ++o)
      (s = i[o]) && (yield s);
}
var Wp = [null];
function wt(e, t) {
  this._groups = e, this._parents = t;
}
function vi() {
  return new wt([[document.documentElement]], Wp);
}
function T$() {
  return this;
}
wt.prototype = vi.prototype = {
  constructor: wt,
  select: o_,
  selectAll: a_,
  selectChild: d_,
  selectChildren: v_,
  filter: g_,
  data: __,
  enter: m_,
  exit: E_,
  join: x_,
  merge: S_,
  selection: T$,
  order: C_,
  sort: N_,
  call: M_,
  nodes: T_,
  node: O_,
  size: A_,
  empty: R_,
  each: D_,
  attr: H_,
  style: j_,
  property: K_,
  classed: e$,
  text: i$,
  html: l$,
  raise: c$,
  lower: f$,
  append: p$,
  insert: v$,
  remove: m$,
  clone: b$,
  datum: k$,
  on: S$,
  dispatch: I$,
  [Symbol.iterator]: M$
};
function Ct(e) {
  return typeof e == "string" ? new wt([[document.querySelector(e)]], [document.documentElement]) : new wt([[e]], Wp);
}
function O$(e) {
  let t;
  for (; t = e.sourceEvent; )
    e = t;
  return e;
}
function Pt(e, t) {
  if (e = O$(e), t === void 0 && (t = e.currentTarget), t) {
    var n = t.ownerSVGElement || t;
    if (n.createSVGPoint) {
      var i = n.createSVGPoint();
      return i.x = e.clientX, i.y = e.clientY, i = i.matrixTransform(t.getScreenCTM().inverse()), [i.x, i.y];
    }
    if (t.getBoundingClientRect) {
      var o = t.getBoundingClientRect();
      return [e.clientX - o.left - t.clientLeft, e.clientY - o.top - t.clientTop];
    }
  }
  return [e.pageX, e.pageY];
}
const A$ = { passive: !1 }, Zo = { capture: !0, passive: !1 };
function Ps(e) {
  e.stopImmediatePropagation();
}
function no(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function jp(e) {
  var t = e.document.documentElement, n = Ct(e).on("dragstart.drag", no, Zo);
  "onselectstart" in t ? n.on("selectstart.drag", no, Zo) : (t.__noselect = t.style.MozUserSelect, t.style.MozUserSelect = "none");
}
function Gp(e, t) {
  var n = e.document.documentElement, i = Ct(e).on("dragstart.drag", null);
  t && (i.on("click.drag", no, Zo), setTimeout(function() {
    i.on("click.drag", null);
  }, 0)), "onselectstart" in n ? i.on("selectstart.drag", null) : (n.style.MozUserSelect = n.__noselect, delete n.__noselect);
}
const Di = (e) => () => e;
function nl(e, {
  sourceEvent: t,
  subject: n,
  target: i,
  identifier: o,
  active: r,
  x: s,
  y: a,
  dx: l,
  dy: c,
  dispatch: u
}) {
  Object.defineProperties(this, {
    type: { value: e, enumerable: !0, configurable: !0 },
    sourceEvent: { value: t, enumerable: !0, configurable: !0 },
    subject: { value: n, enumerable: !0, configurable: !0 },
    target: { value: i, enumerable: !0, configurable: !0 },
    identifier: { value: o, enumerable: !0, configurable: !0 },
    active: { value: r, enumerable: !0, configurable: !0 },
    x: { value: s, enumerable: !0, configurable: !0 },
    y: { value: a, enumerable: !0, configurable: !0 },
    dx: { value: l, enumerable: !0, configurable: !0 },
    dy: { value: c, enumerable: !0, configurable: !0 },
    _: { value: u }
  });
}
nl.prototype.on = function() {
  var e = this._.on.apply(this._, arguments);
  return e === this._ ? this : e;
};
function R$(e) {
  return !e.ctrlKey && !e.button;
}
function D$() {
  return this.parentNode;
}
function P$(e, t) {
  return t ?? { x: e.x, y: e.y };
}
function L$() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function B$() {
  var e = R$, t = D$, n = P$, i = L$, o = {}, r = Zr("start", "drag", "end"), s = 0, a, l, c, u, d = 0;
  function h(m) {
    m.on("mousedown.drag", p).filter(i).on("touchstart.drag", y).on("touchmove.drag", E, A$).on("touchend.drag touchcancel.drag", S).style("touch-action", "none").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  function p(m, N) {
    if (!(u || !e.call(this, m, N))) {
      var _ = $(this, t.call(this, m, N), m, N, "mouse");
      _ && (Ct(m.view).on("mousemove.drag", g, Zo).on("mouseup.drag", b, Zo), jp(m.view), Ps(m), c = !1, a = m.clientX, l = m.clientY, _("start", m));
    }
  }
  function g(m) {
    if (no(m), !c) {
      var N = m.clientX - a, _ = m.clientY - l;
      c = N * N + _ * _ > d;
    }
    o.mouse("drag", m);
  }
  function b(m) {
    Ct(m.view).on("mousemove.drag mouseup.drag", null), Gp(m.view, c), no(m), o.mouse("end", m);
  }
  function y(m, N) {
    if (e.call(this, m, N)) {
      var _ = m.changedTouches, T = t.call(this, m, N), M = _.length, A, D;
      for (A = 0; A < M; ++A)
        (D = $(this, T, m, N, _[A].identifier, _[A])) && (Ps(m), D("start", m, _[A]));
    }
  }
  function E(m) {
    var N = m.changedTouches, _ = N.length, T, M;
    for (T = 0; T < _; ++T)
      (M = o[N[T].identifier]) && (no(m), M("drag", m, N[T]));
  }
  function S(m) {
    var N = m.changedTouches, _ = N.length, T, M;
    for (u && clearTimeout(u), u = setTimeout(function() {
      u = null;
    }, 500), T = 0; T < _; ++T)
      (M = o[N[T].identifier]) && (Ps(m), M("end", m, N[T]));
  }
  function $(m, N, _, T, M, A) {
    var D = r.copy(), z = Pt(A || _, N), R, J, k;
    if ((k = n.call(m, new nl("beforestart", {
      sourceEvent: _,
      target: h,
      identifier: M,
      active: s,
      x: z[0],
      y: z[1],
      dx: 0,
      dy: 0,
      dispatch: D
    }), T)) != null)
      return R = k.x - z[0] || 0, J = k.y - z[1] || 0, function I(x, P, L) {
        var U = z, te;
        switch (x) {
          case "start":
            o[M] = I, te = s++;
            break;
          case "end":
            delete o[M], --s;
          case "drag":
            z = Pt(L || P, N), te = s;
            break;
        }
        D.call(
          x,
          m,
          new nl(x, {
            sourceEvent: P,
            subject: k,
            target: h,
            identifier: M,
            active: te,
            x: z[0] + R,
            y: z[1] + J,
            dx: z[0] - U[0],
            dy: z[1] - U[1],
            dispatch: D
          }),
          T
        );
      };
  }
  return h.filter = function(m) {
    return arguments.length ? (e = typeof m == "function" ? m : Di(!!m), h) : e;
  }, h.container = function(m) {
    return arguments.length ? (t = typeof m == "function" ? m : Di(m), h) : t;
  }, h.subject = function(m) {
    return arguments.length ? (n = typeof m == "function" ? m : Di(m), h) : n;
  }, h.touchable = function(m) {
    return arguments.length ? (i = typeof m == "function" ? m : Di(!!m), h) : i;
  }, h.on = function() {
    var m = r.on.apply(r, arguments);
    return m === r ? h : m;
  }, h.clickDistance = function(m) {
    return arguments.length ? (d = (m = +m) * m, h) : Math.sqrt(d);
  }, h;
}
function Kl(e, t, n) {
  e.prototype = t.prototype = n, n.constructor = e;
}
function Yp(e, t) {
  var n = Object.create(e.prototype);
  for (var i in t)
    n[i] = t[i];
  return n;
}
function gi() {
}
var Jo = 0.7, br = 1 / Jo, oo = "\\s*([+-]?\\d+)\\s*", Qo = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", Wt = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", V$ = /^#([0-9a-f]{3,8})$/, F$ = new RegExp(`^rgb\\(${oo},${oo},${oo}\\)$`), z$ = new RegExp(`^rgb\\(${Wt},${Wt},${Wt}\\)$`), H$ = new RegExp(`^rgba\\(${oo},${oo},${oo},${Qo}\\)$`), U$ = new RegExp(`^rgba\\(${Wt},${Wt},${Wt},${Qo}\\)$`), q$ = new RegExp(`^hsl\\(${Qo},${Wt},${Wt}\\)$`), W$ = new RegExp(`^hsla\\(${Qo},${Wt},${Wt},${Qo}\\)$`), Ec = {
  aliceblue: 15792383,
  antiquewhite: 16444375,
  aqua: 65535,
  aquamarine: 8388564,
  azure: 15794175,
  beige: 16119260,
  bisque: 16770244,
  black: 0,
  blanchedalmond: 16772045,
  blue: 255,
  blueviolet: 9055202,
  brown: 10824234,
  burlywood: 14596231,
  cadetblue: 6266528,
  chartreuse: 8388352,
  chocolate: 13789470,
  coral: 16744272,
  cornflowerblue: 6591981,
  cornsilk: 16775388,
  crimson: 14423100,
  cyan: 65535,
  darkblue: 139,
  darkcyan: 35723,
  darkgoldenrod: 12092939,
  darkgray: 11119017,
  darkgreen: 25600,
  darkgrey: 11119017,
  darkkhaki: 12433259,
  darkmagenta: 9109643,
  darkolivegreen: 5597999,
  darkorange: 16747520,
  darkorchid: 10040012,
  darkred: 9109504,
  darksalmon: 15308410,
  darkseagreen: 9419919,
  darkslateblue: 4734347,
  darkslategray: 3100495,
  darkslategrey: 3100495,
  darkturquoise: 52945,
  darkviolet: 9699539,
  deeppink: 16716947,
  deepskyblue: 49151,
  dimgray: 6908265,
  dimgrey: 6908265,
  dodgerblue: 2003199,
  firebrick: 11674146,
  floralwhite: 16775920,
  forestgreen: 2263842,
  fuchsia: 16711935,
  gainsboro: 14474460,
  ghostwhite: 16316671,
  gold: 16766720,
  goldenrod: 14329120,
  gray: 8421504,
  green: 32768,
  greenyellow: 11403055,
  grey: 8421504,
  honeydew: 15794160,
  hotpink: 16738740,
  indianred: 13458524,
  indigo: 4915330,
  ivory: 16777200,
  khaki: 15787660,
  lavender: 15132410,
  lavenderblush: 16773365,
  lawngreen: 8190976,
  lemonchiffon: 16775885,
  lightblue: 11393254,
  lightcoral: 15761536,
  lightcyan: 14745599,
  lightgoldenrodyellow: 16448210,
  lightgray: 13882323,
  lightgreen: 9498256,
  lightgrey: 13882323,
  lightpink: 16758465,
  lightsalmon: 16752762,
  lightseagreen: 2142890,
  lightskyblue: 8900346,
  lightslategray: 7833753,
  lightslategrey: 7833753,
  lightsteelblue: 11584734,
  lightyellow: 16777184,
  lime: 65280,
  limegreen: 3329330,
  linen: 16445670,
  magenta: 16711935,
  maroon: 8388608,
  mediumaquamarine: 6737322,
  mediumblue: 205,
  mediumorchid: 12211667,
  mediumpurple: 9662683,
  mediumseagreen: 3978097,
  mediumslateblue: 8087790,
  mediumspringgreen: 64154,
  mediumturquoise: 4772300,
  mediumvioletred: 13047173,
  midnightblue: 1644912,
  mintcream: 16121850,
  mistyrose: 16770273,
  moccasin: 16770229,
  navajowhite: 16768685,
  navy: 128,
  oldlace: 16643558,
  olive: 8421376,
  olivedrab: 7048739,
  orange: 16753920,
  orangered: 16729344,
  orchid: 14315734,
  palegoldenrod: 15657130,
  palegreen: 10025880,
  paleturquoise: 11529966,
  palevioletred: 14381203,
  papayawhip: 16773077,
  peachpuff: 16767673,
  peru: 13468991,
  pink: 16761035,
  plum: 14524637,
  powderblue: 11591910,
  purple: 8388736,
  rebeccapurple: 6697881,
  red: 16711680,
  rosybrown: 12357519,
  royalblue: 4286945,
  saddlebrown: 9127187,
  salmon: 16416882,
  sandybrown: 16032864,
  seagreen: 3050327,
  seashell: 16774638,
  sienna: 10506797,
  silver: 12632256,
  skyblue: 8900331,
  slateblue: 6970061,
  slategray: 7372944,
  slategrey: 7372944,
  snow: 16775930,
  springgreen: 65407,
  steelblue: 4620980,
  tan: 13808780,
  teal: 32896,
  thistle: 14204888,
  tomato: 16737095,
  turquoise: 4251856,
  violet: 15631086,
  wheat: 16113331,
  white: 16777215,
  whitesmoke: 16119285,
  yellow: 16776960,
  yellowgreen: 10145074
};
Kl(gi, zn, {
  copy(e) {
    return Object.assign(new this.constructor(), this, e);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: xc,
  // Deprecated! Use color.formatHex.
  formatHex: xc,
  formatHex8: j$,
  formatHsl: G$,
  formatRgb: Sc,
  toString: Sc
});
function xc() {
  return this.rgb().formatHex();
}
function j$() {
  return this.rgb().formatHex8();
}
function G$() {
  return Xp(this).formatHsl();
}
function Sc() {
  return this.rgb().formatRgb();
}
function zn(e) {
  var t, n;
  return e = (e + "").trim().toLowerCase(), (t = V$.exec(e)) ? (n = t[1].length, t = parseInt(t[1], 16), n === 6 ? Cc(t) : n === 3 ? new mt(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : n === 8 ? Pi(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : n === 4 ? Pi(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = F$.exec(e)) ? new mt(t[1], t[2], t[3], 1) : (t = z$.exec(e)) ? new mt(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = H$.exec(e)) ? Pi(t[1], t[2], t[3], t[4]) : (t = U$.exec(e)) ? Pi(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = q$.exec(e)) ? Mc(t[1], t[2] / 100, t[3] / 100, 1) : (t = W$.exec(e)) ? Mc(t[1], t[2] / 100, t[3] / 100, t[4]) : Ec.hasOwnProperty(e) ? Cc(Ec[e]) : e === "transparent" ? new mt(NaN, NaN, NaN, 0) : null;
}
function Cc(e) {
  return new mt(e >> 16 & 255, e >> 8 & 255, e & 255, 1);
}
function Pi(e, t, n, i) {
  return i <= 0 && (e = t = n = NaN), new mt(e, t, n, i);
}
function Y$(e) {
  return e instanceof gi || (e = zn(e)), e ? (e = e.rgb(), new mt(e.r, e.g, e.b, e.opacity)) : new mt();
}
function ol(e, t, n, i) {
  return arguments.length === 1 ? Y$(e) : new mt(e, t, n, i ?? 1);
}
function mt(e, t, n, i) {
  this.r = +e, this.g = +t, this.b = +n, this.opacity = +i;
}
Kl(mt, ol, Yp(gi, {
  brighter(e) {
    return e = e == null ? br : Math.pow(br, e), new mt(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? Jo : Math.pow(Jo, e), new mt(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  rgb() {
    return this;
  },
  clamp() {
    return new mt(Pn(this.r), Pn(this.g), Pn(this.b), kr(this.opacity));
  },
  displayable() {
    return -0.5 <= this.r && this.r < 255.5 && -0.5 <= this.g && this.g < 255.5 && -0.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
  },
  hex: Nc,
  // Deprecated! Use color.formatHex.
  formatHex: Nc,
  formatHex8: X$,
  formatRgb: Ic,
  toString: Ic
}));
function Nc() {
  return `#${Rn(this.r)}${Rn(this.g)}${Rn(this.b)}`;
}
function X$() {
  return `#${Rn(this.r)}${Rn(this.g)}${Rn(this.b)}${Rn((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function Ic() {
  const e = kr(this.opacity);
  return `${e === 1 ? "rgb(" : "rgba("}${Pn(this.r)}, ${Pn(this.g)}, ${Pn(this.b)}${e === 1 ? ")" : `, ${e})`}`;
}
function kr(e) {
  return isNaN(e) ? 1 : Math.max(0, Math.min(1, e));
}
function Pn(e) {
  return Math.max(0, Math.min(255, Math.round(e) || 0));
}
function Rn(e) {
  return e = Pn(e), (e < 16 ? "0" : "") + e.toString(16);
}
function Mc(e, t, n, i) {
  return i <= 0 ? e = t = n = NaN : n <= 0 || n >= 1 ? e = t = NaN : t <= 0 && (e = NaN), new Nt(e, t, n, i);
}
function Xp(e) {
  if (e instanceof Nt)
    return new Nt(e.h, e.s, e.l, e.opacity);
  if (e instanceof gi || (e = zn(e)), !e)
    return new Nt();
  if (e instanceof Nt)
    return e;
  e = e.rgb();
  var t = e.r / 255, n = e.g / 255, i = e.b / 255, o = Math.min(t, n, i), r = Math.max(t, n, i), s = NaN, a = r - o, l = (r + o) / 2;
  return a ? (t === r ? s = (n - i) / a + (n < i) * 6 : n === r ? s = (i - t) / a + 2 : s = (t - n) / a + 4, a /= l < 0.5 ? r + o : 2 - r - o, s *= 60) : a = l > 0 && l < 1 ? 0 : s, new Nt(s, a, l, e.opacity);
}
function K$(e, t, n, i) {
  return arguments.length === 1 ? Xp(e) : new Nt(e, t, n, i ?? 1);
}
function Nt(e, t, n, i) {
  this.h = +e, this.s = +t, this.l = +n, this.opacity = +i;
}
Kl(Nt, K$, Yp(gi, {
  brighter(e) {
    return e = e == null ? br : Math.pow(br, e), new Nt(this.h, this.s, this.l * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? Jo : Math.pow(Jo, e), new Nt(this.h, this.s, this.l * e, this.opacity);
  },
  rgb() {
    var e = this.h % 360 + (this.h < 0) * 360, t = isNaN(e) || isNaN(this.s) ? 0 : this.s, n = this.l, i = n + (n < 0.5 ? n : 1 - n) * t, o = 2 * n - i;
    return new mt(
      Ls(e >= 240 ? e - 240 : e + 120, o, i),
      Ls(e, o, i),
      Ls(e < 120 ? e + 240 : e - 120, o, i),
      this.opacity
    );
  },
  clamp() {
    return new Nt(Tc(this.h), Li(this.s), Li(this.l), kr(this.opacity));
  },
  displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
  },
  formatHsl() {
    const e = kr(this.opacity);
    return `${e === 1 ? "hsl(" : "hsla("}${Tc(this.h)}, ${Li(this.s) * 100}%, ${Li(this.l) * 100}%${e === 1 ? ")" : `, ${e})`}`;
  }
}));
function Tc(e) {
  return e = (e || 0) % 360, e < 0 ? e + 360 : e;
}
function Li(e) {
  return Math.max(0, Math.min(1, e || 0));
}
function Ls(e, t, n) {
  return (e < 60 ? t + (n - t) * e / 60 : e < 180 ? n : e < 240 ? t + (n - t) * (240 - e) / 60 : t) * 255;
}
const Zl = (e) => () => e;
function Z$(e, t) {
  return function(n) {
    return e + n * t;
  };
}
function J$(e, t, n) {
  return e = Math.pow(e, n), t = Math.pow(t, n) - e, n = 1 / n, function(i) {
    return Math.pow(e + i * t, n);
  };
}
function Q$(e) {
  return (e = +e) == 1 ? Kp : function(t, n) {
    return n - t ? J$(t, n, e) : Zl(isNaN(t) ? n : t);
  };
}
function Kp(e, t) {
  var n = t - e;
  return n ? Z$(e, n) : Zl(isNaN(e) ? t : e);
}
const _r = (function e(t) {
  var n = Q$(t);
  function i(o, r) {
    var s = n((o = ol(o)).r, (r = ol(r)).r), a = n(o.g, r.g), l = n(o.b, r.b), c = Kp(o.opacity, r.opacity);
    return function(u) {
      return o.r = s(u), o.g = a(u), o.b = l(u), o.opacity = c(u), o + "";
    };
  }
  return i.gamma = e, i;
})(1);
function eE(e, t) {
  t || (t = []);
  var n = e ? Math.min(t.length, e.length) : 0, i = t.slice(), o;
  return function(r) {
    for (o = 0; o < n; ++o)
      i[o] = e[o] * (1 - r) + t[o] * r;
    return i;
  };
}
function tE(e) {
  return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
function nE(e, t) {
  var n = t ? t.length : 0, i = e ? Math.min(n, e.length) : 0, o = new Array(i), r = new Array(n), s;
  for (s = 0; s < i; ++s)
    o[s] = Bo(e[s], t[s]);
  for (; s < n; ++s)
    r[s] = t[s];
  return function(a) {
    for (s = 0; s < i; ++s)
      r[s] = o[s](a);
    return r;
  };
}
function oE(e, t) {
  var n = /* @__PURE__ */ new Date();
  return e = +e, t = +t, function(i) {
    return n.setTime(e * (1 - i) + t * i), n;
  };
}
function Bt(e, t) {
  return e = +e, t = +t, function(n) {
    return e * (1 - n) + t * n;
  };
}
function iE(e, t) {
  var n = {}, i = {}, o;
  (e === null || typeof e != "object") && (e = {}), (t === null || typeof t != "object") && (t = {});
  for (o in t)
    o in e ? n[o] = Bo(e[o], t[o]) : i[o] = t[o];
  return function(r) {
    for (o in n)
      i[o] = n[o](r);
    return i;
  };
}
var il = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, Bs = new RegExp(il.source, "g");
function rE(e) {
  return function() {
    return e;
  };
}
function sE(e) {
  return function(t) {
    return e(t) + "";
  };
}
function Zp(e, t) {
  var n = il.lastIndex = Bs.lastIndex = 0, i, o, r, s = -1, a = [], l = [];
  for (e = e + "", t = t + ""; (i = il.exec(e)) && (o = Bs.exec(t)); )
    (r = o.index) > n && (r = t.slice(n, r), a[s] ? a[s] += r : a[++s] = r), (i = i[0]) === (o = o[0]) ? a[s] ? a[s] += o : a[++s] = o : (a[++s] = null, l.push({ i: s, x: Bt(i, o) })), n = Bs.lastIndex;
  return n < t.length && (r = t.slice(n), a[s] ? a[s] += r : a[++s] = r), a.length < 2 ? l[0] ? sE(l[0].x) : rE(t) : (t = l.length, function(c) {
    for (var u = 0, d; u < t; ++u)
      a[(d = l[u]).i] = d.x(c);
    return a.join("");
  });
}
function Bo(e, t) {
  var n = typeof t, i;
  return t == null || n === "boolean" ? Zl(t) : (n === "number" ? Bt : n === "string" ? (i = zn(t)) ? (t = i, _r) : Zp : t instanceof zn ? _r : t instanceof Date ? oE : tE(t) ? eE : Array.isArray(t) ? nE : typeof t.valueOf != "function" && typeof t.toString != "function" || isNaN(t) ? iE : Bt)(e, t);
}
var Oc = 180 / Math.PI, rl = {
  translateX: 0,
  translateY: 0,
  rotate: 0,
  skewX: 0,
  scaleX: 1,
  scaleY: 1
};
function Jp(e, t, n, i, o, r) {
  var s, a, l;
  return (s = Math.sqrt(e * e + t * t)) && (e /= s, t /= s), (l = e * n + t * i) && (n -= e * l, i -= t * l), (a = Math.sqrt(n * n + i * i)) && (n /= a, i /= a, l /= a), e * i < t * n && (e = -e, t = -t, l = -l, s = -s), {
    translateX: o,
    translateY: r,
    rotate: Math.atan2(t, e) * Oc,
    skewX: Math.atan(l) * Oc,
    scaleX: s,
    scaleY: a
  };
}
var Bi;
function aE(e) {
  const t = new (typeof DOMMatrix == "function" ? DOMMatrix : WebKitCSSMatrix)(e + "");
  return t.isIdentity ? rl : Jp(t.a, t.b, t.c, t.d, t.e, t.f);
}
function lE(e) {
  return e == null || (Bi || (Bi = document.createElementNS("http://www.w3.org/2000/svg", "g")), Bi.setAttribute("transform", e), !(e = Bi.transform.baseVal.consolidate())) ? rl : (e = e.matrix, Jp(e.a, e.b, e.c, e.d, e.e, e.f));
}
function Qp(e, t, n, i) {
  function o(c) {
    return c.length ? c.pop() + " " : "";
  }
  function r(c, u, d, h, p, g) {
    if (c !== d || u !== h) {
      var b = p.push("translate(", null, t, null, n);
      g.push({ i: b - 4, x: Bt(c, d) }, { i: b - 2, x: Bt(u, h) });
    } else (d || h) && p.push("translate(" + d + t + h + n);
  }
  function s(c, u, d, h) {
    c !== u ? (c - u > 180 ? u += 360 : u - c > 180 && (c += 360), h.push({ i: d.push(o(d) + "rotate(", null, i) - 2, x: Bt(c, u) })) : u && d.push(o(d) + "rotate(" + u + i);
  }
  function a(c, u, d, h) {
    c !== u ? h.push({ i: d.push(o(d) + "skewX(", null, i) - 2, x: Bt(c, u) }) : u && d.push(o(d) + "skewX(" + u + i);
  }
  function l(c, u, d, h, p, g) {
    if (c !== d || u !== h) {
      var b = p.push(o(p) + "scale(", null, ",", null, ")");
      g.push({ i: b - 4, x: Bt(c, d) }, { i: b - 2, x: Bt(u, h) });
    } else (d !== 1 || h !== 1) && p.push(o(p) + "scale(" + d + "," + h + ")");
  }
  return function(c, u) {
    var d = [], h = [];
    return c = e(c), u = e(u), r(c.translateX, c.translateY, u.translateX, u.translateY, d, h), s(c.rotate, u.rotate, d, h), a(c.skewX, u.skewX, d, h), l(c.scaleX, c.scaleY, u.scaleX, u.scaleY, d, h), c = u = null, function(p) {
      for (var g = -1, b = h.length, y; ++g < b; )
        d[(y = h[g]).i] = y.x(p);
      return d.join("");
    };
  };
}
var uE = Qp(aE, "px, ", "px)", "deg)"), cE = Qp(lE, ", ", ")", ")"), dE = 1e-12;
function Ac(e) {
  return ((e = Math.exp(e)) + 1 / e) / 2;
}
function fE(e) {
  return ((e = Math.exp(e)) - 1 / e) / 2;
}
function pE(e) {
  return ((e = Math.exp(2 * e)) - 1) / (e + 1);
}
const or = (function e(t, n, i) {
  function o(r, s) {
    var a = r[0], l = r[1], c = r[2], u = s[0], d = s[1], h = s[2], p = u - a, g = d - l, b = p * p + g * g, y, E;
    if (b < dE)
      E = Math.log(h / c) / t, y = function(T) {
        return [
          a + T * p,
          l + T * g,
          c * Math.exp(t * T * E)
        ];
      };
    else {
      var S = Math.sqrt(b), $ = (h * h - c * c + i * b) / (2 * c * n * S), m = (h * h - c * c - i * b) / (2 * h * n * S), N = Math.log(Math.sqrt($ * $ + 1) - $), _ = Math.log(Math.sqrt(m * m + 1) - m);
      E = (_ - N) / t, y = function(T) {
        var M = T * E, A = Ac(N), D = c / (n * S) * (A * pE(t * M + N) - fE(N));
        return [
          a + D * p,
          l + D * g,
          c * A / Ac(t * M + N)
        ];
      };
    }
    return y.duration = E * 1e3 * t / Math.SQRT2, y;
  }
  return o.rho = function(r) {
    var s = Math.max(1e-3, +r), a = s * s, l = a * a;
    return e(s, a, l);
  }, o;
})(Math.SQRT2, 2, 4);
var uo = 0, To = 0, So = 0, eh = 1e3, $r, Oo, Er = 0, Hn = 0, Qr = 0, ei = typeof performance == "object" && performance.now ? performance : Date, th = typeof window == "object" && window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : function(e) {
  setTimeout(e, 17);
};
function Jl() {
  return Hn || (th(hE), Hn = ei.now() + Qr);
}
function hE() {
  Hn = 0;
}
function xr() {
  this._call = this._time = this._next = null;
}
xr.prototype = nh.prototype = {
  constructor: xr,
  restart: function(e, t, n) {
    if (typeof e != "function")
      throw new TypeError("callback is not a function");
    n = (n == null ? Jl() : +n) + (t == null ? 0 : +t), !this._next && Oo !== this && (Oo ? Oo._next = this : $r = this, Oo = this), this._call = e, this._time = n, sl();
  },
  stop: function() {
    this._call && (this._call = null, this._time = 1 / 0, sl());
  }
};
function nh(e, t, n) {
  var i = new xr();
  return i.restart(e, t, n), i;
}
function vE() {
  Jl(), ++uo;
  for (var e = $r, t; e; )
    (t = Hn - e._time) >= 0 && e._call.call(void 0, t), e = e._next;
  --uo;
}
function Rc() {
  Hn = (Er = ei.now()) + Qr, uo = To = 0;
  try {
    vE();
  } finally {
    uo = 0, mE(), Hn = 0;
  }
}
function gE() {
  var e = ei.now(), t = e - Er;
  t > eh && (Qr -= t, Er = e);
}
function mE() {
  for (var e, t = $r, n, i = 1 / 0; t; )
    t._call ? (i > t._time && (i = t._time), e = t, t = t._next) : (n = t._next, t._next = null, t = e ? e._next = n : $r = n);
  Oo = e, sl(i);
}
function sl(e) {
  if (!uo) {
    To && (To = clearTimeout(To));
    var t = e - Hn;
    t > 24 ? (e < 1 / 0 && (To = setTimeout(Rc, e - ei.now() - Qr)), So && (So = clearInterval(So))) : (So || (Er = ei.now(), So = setInterval(gE, eh)), uo = 1, th(Rc));
  }
}
function Dc(e, t, n) {
  var i = new xr();
  return t = t == null ? 0 : +t, i.restart((o) => {
    i.stop(), e(o + t);
  }, t, n), i;
}
var yE = Zr("start", "end", "cancel", "interrupt"), wE = [], oh = 0, Pc = 1, al = 2, ir = 3, Lc = 4, ll = 5, rr = 6;
function es(e, t, n, i, o, r) {
  var s = e.__transition;
  if (!s)
    e.__transition = {};
  else if (n in s)
    return;
  bE(e, n, {
    name: t,
    index: i,
    // For context during callback.
    group: o,
    // For context during callback.
    on: yE,
    tween: wE,
    time: r.time,
    delay: r.delay,
    duration: r.duration,
    ease: r.ease,
    timer: null,
    state: oh
  });
}
function Ql(e, t) {
  var n = Ot(e, t);
  if (n.state > oh)
    throw new Error("too late; already scheduled");
  return n;
}
function Xt(e, t) {
  var n = Ot(e, t);
  if (n.state > ir)
    throw new Error("too late; already running");
  return n;
}
function Ot(e, t) {
  var n = e.__transition;
  if (!n || !(n = n[t]))
    throw new Error("transition not found");
  return n;
}
function bE(e, t, n) {
  var i = e.__transition, o;
  i[t] = n, n.timer = nh(r, 0, n.time);
  function r(c) {
    n.state = Pc, n.timer.restart(s, n.delay, n.time), n.delay <= c && s(c - n.delay);
  }
  function s(c) {
    var u, d, h, p;
    if (n.state !== Pc)
      return l();
    for (u in i)
      if (p = i[u], p.name === n.name) {
        if (p.state === ir)
          return Dc(s);
        p.state === Lc ? (p.state = rr, p.timer.stop(), p.on.call("interrupt", e, e.__data__, p.index, p.group), delete i[u]) : +u < t && (p.state = rr, p.timer.stop(), p.on.call("cancel", e, e.__data__, p.index, p.group), delete i[u]);
      }
    if (Dc(function() {
      n.state === ir && (n.state = Lc, n.timer.restart(a, n.delay, n.time), a(c));
    }), n.state = al, n.on.call("start", e, e.__data__, n.index, n.group), n.state === al) {
      for (n.state = ir, o = new Array(h = n.tween.length), u = 0, d = -1; u < h; ++u)
        (p = n.tween[u].value.call(e, e.__data__, n.index, n.group)) && (o[++d] = p);
      o.length = d + 1;
    }
  }
  function a(c) {
    for (var u = c < n.duration ? n.ease.call(null, c / n.duration) : (n.timer.restart(l), n.state = ll, 1), d = -1, h = o.length; ++d < h; )
      o[d].call(e, u);
    n.state === ll && (n.on.call("end", e, e.__data__, n.index, n.group), l());
  }
  function l() {
    n.state = rr, n.timer.stop(), delete i[t];
    for (var c in i)
      return;
    delete e.__transition;
  }
}
function sr(e, t) {
  var n = e.__transition, i, o, r = !0, s;
  if (n) {
    t = t == null ? null : t + "";
    for (s in n) {
      if ((i = n[s]).name !== t) {
        r = !1;
        continue;
      }
      o = i.state > al && i.state < ll, i.state = rr, i.timer.stop(), i.on.call(o ? "interrupt" : "cancel", e, e.__data__, i.index, i.group), delete n[s];
    }
    r && delete e.__transition;
  }
}
function kE(e) {
  return this.each(function() {
    sr(this, e);
  });
}
function _E(e, t) {
  var n, i;
  return function() {
    var o = Xt(this, e), r = o.tween;
    if (r !== n) {
      i = n = r;
      for (var s = 0, a = i.length; s < a; ++s)
        if (i[s].name === t) {
          i = i.slice(), i.splice(s, 1);
          break;
        }
    }
    o.tween = i;
  };
}
function $E(e, t, n) {
  var i, o;
  if (typeof n != "function")
    throw new Error();
  return function() {
    var r = Xt(this, e), s = r.tween;
    if (s !== i) {
      o = (i = s).slice();
      for (var a = { name: t, value: n }, l = 0, c = o.length; l < c; ++l)
        if (o[l].name === t) {
          o[l] = a;
          break;
        }
      l === c && o.push(a);
    }
    r.tween = o;
  };
}
function EE(e, t) {
  var n = this._id;
  if (e += "", arguments.length < 2) {
    for (var i = Ot(this.node(), n).tween, o = 0, r = i.length, s; o < r; ++o)
      if ((s = i[o]).name === e)
        return s.value;
    return null;
  }
  return this.each((t == null ? _E : $E)(n, e, t));
}
function eu(e, t, n) {
  var i = e._id;
  return e.each(function() {
    var o = Xt(this, i);
    (o.value || (o.value = {}))[t] = n.apply(this, arguments);
  }), function(o) {
    return Ot(o, i).value[t];
  };
}
function ih(e, t) {
  var n;
  return (typeof t == "number" ? Bt : t instanceof zn ? _r : (n = zn(t)) ? (t = n, _r) : Zp)(e, t);
}
function xE(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function SE(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function CE(e, t, n) {
  var i, o = n + "", r;
  return function() {
    var s = this.getAttribute(e);
    return s === o ? null : s === i ? r : r = t(i = s, n);
  };
}
function NE(e, t, n) {
  var i, o = n + "", r;
  return function() {
    var s = this.getAttributeNS(e.space, e.local);
    return s === o ? null : s === i ? r : r = t(i = s, n);
  };
}
function IE(e, t, n) {
  var i, o, r;
  return function() {
    var s, a = n(this), l;
    return a == null ? void this.removeAttribute(e) : (s = this.getAttribute(e), l = a + "", s === l ? null : s === i && l === o ? r : (o = l, r = t(i = s, a)));
  };
}
function ME(e, t, n) {
  var i, o, r;
  return function() {
    var s, a = n(this), l;
    return a == null ? void this.removeAttributeNS(e.space, e.local) : (s = this.getAttributeNS(e.space, e.local), l = a + "", s === l ? null : s === i && l === o ? r : (o = l, r = t(i = s, a)));
  };
}
function TE(e, t) {
  var n = Jr(e), i = n === "transform" ? cE : ih;
  return this.attrTween(e, typeof t == "function" ? (n.local ? ME : IE)(n, i, eu(this, "attr." + e, t)) : t == null ? (n.local ? SE : xE)(n) : (n.local ? NE : CE)(n, i, t));
}
function OE(e, t) {
  return function(n) {
    this.setAttribute(e, t.call(this, n));
  };
}
function AE(e, t) {
  return function(n) {
    this.setAttributeNS(e.space, e.local, t.call(this, n));
  };
}
function RE(e, t) {
  var n, i;
  function o() {
    var r = t.apply(this, arguments);
    return r !== i && (n = (i = r) && AE(e, r)), n;
  }
  return o._value = t, o;
}
function DE(e, t) {
  var n, i;
  function o() {
    var r = t.apply(this, arguments);
    return r !== i && (n = (i = r) && OE(e, r)), n;
  }
  return o._value = t, o;
}
function PE(e, t) {
  var n = "attr." + e;
  if (arguments.length < 2)
    return (n = this.tween(n)) && n._value;
  if (t == null)
    return this.tween(n, null);
  if (typeof t != "function")
    throw new Error();
  var i = Jr(e);
  return this.tween(n, (i.local ? RE : DE)(i, t));
}
function LE(e, t) {
  return function() {
    Ql(this, e).delay = +t.apply(this, arguments);
  };
}
function BE(e, t) {
  return t = +t, function() {
    Ql(this, e).delay = t;
  };
}
function VE(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? LE : BE)(t, e)) : Ot(this.node(), t).delay;
}
function FE(e, t) {
  return function() {
    Xt(this, e).duration = +t.apply(this, arguments);
  };
}
function zE(e, t) {
  return t = +t, function() {
    Xt(this, e).duration = t;
  };
}
function HE(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? FE : zE)(t, e)) : Ot(this.node(), t).duration;
}
function UE(e, t) {
  if (typeof t != "function")
    throw new Error();
  return function() {
    Xt(this, e).ease = t;
  };
}
function qE(e) {
  var t = this._id;
  return arguments.length ? this.each(UE(t, e)) : Ot(this.node(), t).ease;
}
function WE(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    if (typeof n != "function")
      throw new Error();
    Xt(this, e).ease = n;
  };
}
function jE(e) {
  if (typeof e != "function")
    throw new Error();
  return this.each(WE(this._id, e));
}
function GE(e) {
  typeof e != "function" && (e = Pp(e));
  for (var t = this._groups, n = t.length, i = new Array(n), o = 0; o < n; ++o)
    for (var r = t[o], s = r.length, a = i[o] = [], l, c = 0; c < s; ++c)
      (l = r[c]) && e.call(l, l.__data__, c, r) && a.push(l);
  return new ln(i, this._parents, this._name, this._id);
}
function YE(e) {
  if (e._id !== this._id)
    throw new Error();
  for (var t = this._groups, n = e._groups, i = t.length, o = n.length, r = Math.min(i, o), s = new Array(i), a = 0; a < r; ++a)
    for (var l = t[a], c = n[a], u = l.length, d = s[a] = new Array(u), h, p = 0; p < u; ++p)
      (h = l[p] || c[p]) && (d[p] = h);
  for (; a < i; ++a)
    s[a] = t[a];
  return new ln(s, this._parents, this._name, this._id);
}
function XE(e) {
  return (e + "").trim().split(/^|\s+/).every(function(t) {
    var n = t.indexOf(".");
    return n >= 0 && (t = t.slice(0, n)), !t || t === "start";
  });
}
function KE(e, t, n) {
  var i, o, r = XE(t) ? Ql : Xt;
  return function() {
    var s = r(this, e), a = s.on;
    a !== i && (o = (i = a).copy()).on(t, n), s.on = o;
  };
}
function ZE(e, t) {
  var n = this._id;
  return arguments.length < 2 ? Ot(this.node(), n).on.on(e) : this.each(KE(n, e, t));
}
function JE(e) {
  return function() {
    var t = this.parentNode;
    for (var n in this.__transition)
      if (+n !== e)
        return;
    t && t.removeChild(this);
  };
}
function QE() {
  return this.on("end.remove", JE(this._id));
}
function ex(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = Yl(e));
  for (var i = this._groups, o = i.length, r = new Array(o), s = 0; s < o; ++s)
    for (var a = i[s], l = a.length, c = r[s] = new Array(l), u, d, h = 0; h < l; ++h)
      (u = a[h]) && (d = e.call(u, u.__data__, h, a)) && ("__data__" in u && (d.__data__ = u.__data__), c[h] = d, es(c[h], t, n, h, c, Ot(u, n)));
  return new ln(r, this._parents, t, n);
}
function tx(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = Dp(e));
  for (var i = this._groups, o = i.length, r = [], s = [], a = 0; a < o; ++a)
    for (var l = i[a], c = l.length, u, d = 0; d < c; ++d)
      if (u = l[d]) {
        for (var h = e.call(u, u.__data__, d, l), p, g = Ot(u, n), b = 0, y = h.length; b < y; ++b)
          (p = h[b]) && es(p, t, n, b, h, g);
        r.push(h), s.push(u);
      }
  return new ln(r, s, t, n);
}
var nx = vi.prototype.constructor;
function ox() {
  return new nx(this._groups, this._parents);
}
function ix(e, t) {
  var n, i, o;
  return function() {
    var r = lo(this, e), s = (this.style.removeProperty(e), lo(this, e));
    return r === s ? null : r === n && s === i ? o : o = t(n = r, i = s);
  };
}
function rh(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function rx(e, t, n) {
  var i, o = n + "", r;
  return function() {
    var s = lo(this, e);
    return s === o ? null : s === i ? r : r = t(i = s, n);
  };
}
function sx(e, t, n) {
  var i, o, r;
  return function() {
    var s = lo(this, e), a = n(this), l = a + "";
    return a == null && (l = a = (this.style.removeProperty(e), lo(this, e))), s === l ? null : s === i && l === o ? r : (o = l, r = t(i = s, a));
  };
}
function ax(e, t) {
  var n, i, o, r = "style." + t, s = "end." + r, a;
  return function() {
    var l = Xt(this, e), c = l.on, u = l.value[r] == null ? a || (a = rh(t)) : void 0;
    (c !== n || o !== u) && (i = (n = c).copy()).on(s, o = u), l.on = i;
  };
}
function lx(e, t, n) {
  var i = (e += "") == "transform" ? uE : ih;
  return t == null ? this.styleTween(e, ix(e, i)).on("end.style." + e, rh(e)) : typeof t == "function" ? this.styleTween(e, sx(e, i, eu(this, "style." + e, t))).each(ax(this._id, e)) : this.styleTween(e, rx(e, i, t), n).on("end.style." + e, null);
}
function ux(e, t, n) {
  return function(i) {
    this.style.setProperty(e, t.call(this, i), n);
  };
}
function cx(e, t, n) {
  var i, o;
  function r() {
    var s = t.apply(this, arguments);
    return s !== o && (i = (o = s) && ux(e, s, n)), i;
  }
  return r._value = t, r;
}
function dx(e, t, n) {
  var i = "style." + (e += "");
  if (arguments.length < 2)
    return (i = this.tween(i)) && i._value;
  if (t == null)
    return this.tween(i, null);
  if (typeof t != "function")
    throw new Error();
  return this.tween(i, cx(e, t, n ?? ""));
}
function fx(e) {
  return function() {
    this.textContent = e;
  };
}
function px(e) {
  return function() {
    var t = e(this);
    this.textContent = t ?? "";
  };
}
function hx(e) {
  return this.tween("text", typeof e == "function" ? px(eu(this, "text", e)) : fx(e == null ? "" : e + ""));
}
function vx(e) {
  return function(t) {
    this.textContent = e.call(this, t);
  };
}
function gx(e) {
  var t, n;
  function i() {
    var o = e.apply(this, arguments);
    return o !== n && (t = (n = o) && vx(o)), t;
  }
  return i._value = e, i;
}
function mx(e) {
  var t = "text";
  if (arguments.length < 1)
    return (t = this.tween(t)) && t._value;
  if (e == null)
    return this.tween(t, null);
  if (typeof e != "function")
    throw new Error();
  return this.tween(t, gx(e));
}
function yx() {
  for (var e = this._name, t = this._id, n = sh(), i = this._groups, o = i.length, r = 0; r < o; ++r)
    for (var s = i[r], a = s.length, l, c = 0; c < a; ++c)
      if (l = s[c]) {
        var u = Ot(l, t);
        es(l, e, n, c, s, {
          time: u.time + u.delay + u.duration,
          delay: 0,
          duration: u.duration,
          ease: u.ease
        });
      }
  return new ln(i, this._parents, e, n);
}
function wx() {
  var e, t, n = this, i = n._id, o = n.size();
  return new Promise(function(r, s) {
    var a = { value: s }, l = { value: function() {
      --o === 0 && r();
    } };
    n.each(function() {
      var c = Xt(this, i), u = c.on;
      u !== e && (t = (e = u).copy(), t._.cancel.push(a), t._.interrupt.push(a), t._.end.push(l)), c.on = t;
    }), o === 0 && r();
  });
}
var bx = 0;
function ln(e, t, n, i) {
  this._groups = e, this._parents = t, this._name = n, this._id = i;
}
function sh() {
  return ++bx;
}
var Qt = vi.prototype;
ln.prototype = {
  constructor: ln,
  select: ex,
  selectAll: tx,
  selectChild: Qt.selectChild,
  selectChildren: Qt.selectChildren,
  filter: GE,
  merge: YE,
  selection: ox,
  transition: yx,
  call: Qt.call,
  nodes: Qt.nodes,
  node: Qt.node,
  size: Qt.size,
  empty: Qt.empty,
  each: Qt.each,
  on: ZE,
  attr: TE,
  attrTween: PE,
  style: lx,
  styleTween: dx,
  text: hx,
  textTween: mx,
  remove: QE,
  tween: EE,
  delay: VE,
  duration: HE,
  ease: qE,
  easeVarying: jE,
  end: wx,
  [Symbol.iterator]: Qt[Symbol.iterator]
};
function kx(e) {
  return ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
}
var _x = {
  time: null,
  // Set on use.
  delay: 0,
  duration: 250,
  ease: kx
};
function $x(e, t) {
  for (var n; !(n = e.__transition) || !(n = n[t]); )
    if (!(e = e.parentNode))
      throw new Error(`transition ${t} not found`);
  return n;
}
function Ex(e) {
  var t, n;
  e instanceof ln ? (t = e._id, e = e._name) : (t = sh(), (n = _x).time = Jl(), e = e == null ? null : e + "");
  for (var i = this._groups, o = i.length, r = 0; r < o; ++r)
    for (var s = i[r], a = s.length, l, c = 0; c < a; ++c)
      (l = s[c]) && es(l, e, t, c, s, n || $x(l, t));
  return new ln(i, this._parents, e, t);
}
vi.prototype.interrupt = kE;
vi.prototype.transition = Ex;
const Vi = (e) => () => e;
function xx(e, {
  sourceEvent: t,
  target: n,
  transform: i,
  dispatch: o
}) {
  Object.defineProperties(this, {
    type: { value: e, enumerable: !0, configurable: !0 },
    sourceEvent: { value: t, enumerable: !0, configurable: !0 },
    target: { value: n, enumerable: !0, configurable: !0 },
    transform: { value: i, enumerable: !0, configurable: !0 },
    _: { value: o }
  });
}
function nn(e, t, n) {
  this.k = e, this.x = t, this.y = n;
}
nn.prototype = {
  constructor: nn,
  scale: function(e) {
    return e === 1 ? this : new nn(this.k * e, this.x, this.y);
  },
  translate: function(e, t) {
    return e === 0 & t === 0 ? this : new nn(this.k, this.x + this.k * e, this.y + this.k * t);
  },
  apply: function(e) {
    return [e[0] * this.k + this.x, e[1] * this.k + this.y];
  },
  applyX: function(e) {
    return e * this.k + this.x;
  },
  applyY: function(e) {
    return e * this.k + this.y;
  },
  invert: function(e) {
    return [(e[0] - this.x) / this.k, (e[1] - this.y) / this.k];
  },
  invertX: function(e) {
    return (e - this.x) / this.k;
  },
  invertY: function(e) {
    return (e - this.y) / this.k;
  },
  rescaleX: function(e) {
    return e.copy().domain(e.range().map(this.invertX, this).map(e.invert, e));
  },
  rescaleY: function(e) {
    return e.copy().domain(e.range().map(this.invertY, this).map(e.invert, e));
  },
  toString: function() {
    return "translate(" + this.x + "," + this.y + ") scale(" + this.k + ")";
  }
};
var co = new nn(1, 0, 0);
nn.prototype;
function Vs(e) {
  e.stopImmediatePropagation();
}
function Co(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function Sx(e) {
  return (!e.ctrlKey || e.type === "wheel") && !e.button;
}
function Cx() {
  var e = this;
  return e instanceof SVGElement ? (e = e.ownerSVGElement || e, e.hasAttribute("viewBox") ? (e = e.viewBox.baseVal, [[e.x, e.y], [e.x + e.width, e.y + e.height]]) : [[0, 0], [e.width.baseVal.value, e.height.baseVal.value]]) : [[0, 0], [e.clientWidth, e.clientHeight]];
}
function Bc() {
  return this.__zoom || co;
}
function Nx(e) {
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * (e.ctrlKey ? 10 : 1);
}
function Ix() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function Mx(e, t, n) {
  var i = e.invertX(t[0][0]) - n[0][0], o = e.invertX(t[1][0]) - n[1][0], r = e.invertY(t[0][1]) - n[0][1], s = e.invertY(t[1][1]) - n[1][1];
  return e.translate(
    o > i ? (i + o) / 2 : Math.min(0, i) || Math.max(0, o),
    s > r ? (r + s) / 2 : Math.min(0, r) || Math.max(0, s)
  );
}
function Tx() {
  var e = Sx, t = Cx, n = Mx, i = Nx, o = Ix, r = [0, 1 / 0], s = [[-1 / 0, -1 / 0], [1 / 0, 1 / 0]], a = 250, l = or, c = Zr("start", "zoom", "end"), u, d, h, p = 500, g = 150, b = 0, y = 10;
  function E(k) {
    k.property("__zoom", Bc).on("wheel.zoom", M, { passive: !1 }).on("mousedown.zoom", A).on("dblclick.zoom", D).filter(o).on("touchstart.zoom", z).on("touchmove.zoom", R).on("touchend.zoom touchcancel.zoom", J).style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  E.transform = function(k, I, x, P) {
    var L = k.selection ? k.selection() : k;
    L.property("__zoom", Bc), k !== L ? N(k, I, x, P) : L.interrupt().each(function() {
      _(this, arguments).event(P).start().zoom(null, typeof I == "function" ? I.apply(this, arguments) : I).end();
    });
  }, E.scaleBy = function(k, I, x, P) {
    E.scaleTo(k, function() {
      var L = this.__zoom.k, U = typeof I == "function" ? I.apply(this, arguments) : I;
      return L * U;
    }, x, P);
  }, E.scaleTo = function(k, I, x, P) {
    E.transform(k, function() {
      var L = t.apply(this, arguments), U = this.__zoom, te = x == null ? m(L) : typeof x == "function" ? x.apply(this, arguments) : x, Q = U.invert(te), le = typeof I == "function" ? I.apply(this, arguments) : I;
      return n($(S(U, le), te, Q), L, s);
    }, x, P);
  }, E.translateBy = function(k, I, x, P) {
    E.transform(k, function() {
      return n(this.__zoom.translate(
        typeof I == "function" ? I.apply(this, arguments) : I,
        typeof x == "function" ? x.apply(this, arguments) : x
      ), t.apply(this, arguments), s);
    }, null, P);
  }, E.translateTo = function(k, I, x, P, L) {
    E.transform(k, function() {
      var U = t.apply(this, arguments), te = this.__zoom, Q = P == null ? m(U) : typeof P == "function" ? P.apply(this, arguments) : P;
      return n(co.translate(Q[0], Q[1]).scale(te.k).translate(
        typeof I == "function" ? -I.apply(this, arguments) : -I,
        typeof x == "function" ? -x.apply(this, arguments) : -x
      ), U, s);
    }, P, L);
  };
  function S(k, I) {
    return I = Math.max(r[0], Math.min(r[1], I)), I === k.k ? k : new nn(I, k.x, k.y);
  }
  function $(k, I, x) {
    var P = I[0] - x[0] * k.k, L = I[1] - x[1] * k.k;
    return P === k.x && L === k.y ? k : new nn(k.k, P, L);
  }
  function m(k) {
    return [(+k[0][0] + +k[1][0]) / 2, (+k[0][1] + +k[1][1]) / 2];
  }
  function N(k, I, x, P) {
    k.on("start.zoom", function() {
      _(this, arguments).event(P).start();
    }).on("interrupt.zoom end.zoom", function() {
      _(this, arguments).event(P).end();
    }).tween("zoom", function() {
      var L = this, U = arguments, te = _(L, U).event(P), Q = t.apply(L, U), le = x == null ? m(Q) : typeof x == "function" ? x.apply(L, U) : x, Z = Math.max(Q[1][0] - Q[0][0], Q[1][1] - Q[0][1]), ie = L.__zoom, ne = typeof I == "function" ? I.apply(L, U) : I, ee = l(ie.invert(le).concat(Z / ie.k), ne.invert(le).concat(Z / ne.k));
      return function(X) {
        if (X === 1)
          X = ne;
        else {
          var q = ee(X), ce = Z / q[2];
          X = new nn(ce, le[0] - q[0] * ce, le[1] - q[1] * ce);
        }
        te.zoom(null, X);
      };
    });
  }
  function _(k, I, x) {
    return !x && k.__zooming || new T(k, I);
  }
  function T(k, I) {
    this.that = k, this.args = I, this.active = 0, this.sourceEvent = null, this.extent = t.apply(k, I), this.taps = 0;
  }
  T.prototype = {
    event: function(k) {
      return k && (this.sourceEvent = k), this;
    },
    start: function() {
      return ++this.active === 1 && (this.that.__zooming = this, this.emit("start")), this;
    },
    zoom: function(k, I) {
      return this.mouse && k !== "mouse" && (this.mouse[1] = I.invert(this.mouse[0])), this.touch0 && k !== "touch" && (this.touch0[1] = I.invert(this.touch0[0])), this.touch1 && k !== "touch" && (this.touch1[1] = I.invert(this.touch1[0])), this.that.__zoom = I, this.emit("zoom"), this;
    },
    end: function() {
      return --this.active === 0 && (delete this.that.__zooming, this.emit("end")), this;
    },
    emit: function(k) {
      var I = Ct(this.that).datum();
      c.call(
        k,
        this.that,
        new xx(k, {
          sourceEvent: this.sourceEvent,
          target: E,
          transform: this.that.__zoom,
          dispatch: c
        }),
        I
      );
    }
  };
  function M(k, ...I) {
    if (!e.apply(this, arguments))
      return;
    var x = _(this, I).event(k), P = this.__zoom, L = Math.max(r[0], Math.min(r[1], P.k * Math.pow(2, i.apply(this, arguments)))), U = Pt(k);
    if (x.wheel)
      (x.mouse[0][0] !== U[0] || x.mouse[0][1] !== U[1]) && (x.mouse[1] = P.invert(x.mouse[0] = U)), clearTimeout(x.wheel);
    else {
      if (P.k === L)
        return;
      x.mouse = [U, P.invert(U)], sr(this), x.start();
    }
    Co(k), x.wheel = setTimeout(te, g), x.zoom("mouse", n($(S(P, L), x.mouse[0], x.mouse[1]), x.extent, s));
    function te() {
      x.wheel = null, x.end();
    }
  }
  function A(k, ...I) {
    if (h || !e.apply(this, arguments))
      return;
    var x = k.currentTarget, P = _(this, I, !0).event(k), L = Ct(k.view).on("mousemove.zoom", le, !0).on("mouseup.zoom", Z, !0), U = Pt(k, x), te = k.clientX, Q = k.clientY;
    jp(k.view), Vs(k), P.mouse = [U, this.__zoom.invert(U)], sr(this), P.start();
    function le(ie) {
      if (Co(ie), !P.moved) {
        var ne = ie.clientX - te, ee = ie.clientY - Q;
        P.moved = ne * ne + ee * ee > b;
      }
      P.event(ie).zoom("mouse", n($(P.that.__zoom, P.mouse[0] = Pt(ie, x), P.mouse[1]), P.extent, s));
    }
    function Z(ie) {
      L.on("mousemove.zoom mouseup.zoom", null), Gp(ie.view, P.moved), Co(ie), P.event(ie).end();
    }
  }
  function D(k, ...I) {
    if (e.apply(this, arguments)) {
      var x = this.__zoom, P = Pt(k.changedTouches ? k.changedTouches[0] : k, this), L = x.invert(P), U = x.k * (k.shiftKey ? 0.5 : 2), te = n($(S(x, U), P, L), t.apply(this, I), s);
      Co(k), a > 0 ? Ct(this).transition().duration(a).call(N, te, P, k) : Ct(this).call(E.transform, te, P, k);
    }
  }
  function z(k, ...I) {
    if (e.apply(this, arguments)) {
      var x = k.touches, P = x.length, L = _(this, I, k.changedTouches.length === P).event(k), U, te, Q, le;
      for (Vs(k), te = 0; te < P; ++te)
        Q = x[te], le = Pt(Q, this), le = [le, this.__zoom.invert(le), Q.identifier], L.touch0 ? !L.touch1 && L.touch0[2] !== le[2] && (L.touch1 = le, L.taps = 0) : (L.touch0 = le, U = !0, L.taps = 1 + !!u);
      u && (u = clearTimeout(u)), U && (L.taps < 2 && (d = le[0], u = setTimeout(function() {
        u = null;
      }, p)), sr(this), L.start());
    }
  }
  function R(k, ...I) {
    if (this.__zooming) {
      var x = _(this, I).event(k), P = k.changedTouches, L = P.length, U, te, Q, le;
      for (Co(k), U = 0; U < L; ++U)
        te = P[U], Q = Pt(te, this), x.touch0 && x.touch0[2] === te.identifier ? x.touch0[0] = Q : x.touch1 && x.touch1[2] === te.identifier && (x.touch1[0] = Q);
      if (te = x.that.__zoom, x.touch1) {
        var Z = x.touch0[0], ie = x.touch0[1], ne = x.touch1[0], ee = x.touch1[1], X = (X = ne[0] - Z[0]) * X + (X = ne[1] - Z[1]) * X, q = (q = ee[0] - ie[0]) * q + (q = ee[1] - ie[1]) * q;
        te = S(te, Math.sqrt(X / q)), Q = [(Z[0] + ne[0]) / 2, (Z[1] + ne[1]) / 2], le = [(ie[0] + ee[0]) / 2, (ie[1] + ee[1]) / 2];
      } else if (x.touch0)
        Q = x.touch0[0], le = x.touch0[1];
      else
        return;
      x.zoom("touch", n($(te, Q, le), x.extent, s));
    }
  }
  function J(k, ...I) {
    if (this.__zooming) {
      var x = _(this, I).event(k), P = k.changedTouches, L = P.length, U, te;
      for (Vs(k), h && clearTimeout(h), h = setTimeout(function() {
        h = null;
      }, p), U = 0; U < L; ++U)
        te = P[U], x.touch0 && x.touch0[2] === te.identifier ? delete x.touch0 : x.touch1 && x.touch1[2] === te.identifier && delete x.touch1;
      if (x.touch1 && !x.touch0 && (x.touch0 = x.touch1, delete x.touch1), x.touch0)
        x.touch0[1] = this.__zoom.invert(x.touch0[0]);
      else if (x.end(), x.taps === 2 && (te = Pt(te, this), Math.hypot(d[0] - te[0], d[1] - te[1]) < y)) {
        var Q = Ct(this).on("dblclick.zoom");
        Q && Q.apply(this, arguments);
      }
    }
  }
  return E.wheelDelta = function(k) {
    return arguments.length ? (i = typeof k == "function" ? k : Vi(+k), E) : i;
  }, E.filter = function(k) {
    return arguments.length ? (e = typeof k == "function" ? k : Vi(!!k), E) : e;
  }, E.touchable = function(k) {
    return arguments.length ? (o = typeof k == "function" ? k : Vi(!!k), E) : o;
  }, E.extent = function(k) {
    return arguments.length ? (t = typeof k == "function" ? k : Vi([[+k[0][0], +k[0][1]], [+k[1][0], +k[1][1]]]), E) : t;
  }, E.scaleExtent = function(k) {
    return arguments.length ? (r[0] = +k[0], r[1] = +k[1], E) : [r[0], r[1]];
  }, E.translateExtent = function(k) {
    return arguments.length ? (s[0][0] = +k[0][0], s[1][0] = +k[1][0], s[0][1] = +k[0][1], s[1][1] = +k[1][1], E) : [[s[0][0], s[0][1]], [s[1][0], s[1][1]]];
  }, E.constrain = function(k) {
    return arguments.length ? (n = k, E) : n;
  }, E.duration = function(k) {
    return arguments.length ? (a = +k, E) : a;
  }, E.interpolate = function(k) {
    return arguments.length ? (l = k, E) : l;
  }, E.on = function() {
    var k = c.on.apply(c, arguments);
    return k === c ? E : k;
  }, E.clickDistance = function(k) {
    return arguments.length ? (b = (k = +k) * k, E) : Math.sqrt(b);
  }, E.tapDistance = function(k) {
    return arguments.length ? (y = +k, E) : y;
  }, E;
}
var Ee = /* @__PURE__ */ ((e) => (e.Left = "left", e.Top = "top", e.Right = "right", e.Bottom = "bottom", e))(Ee || {}), tu = /* @__PURE__ */ ((e) => (e.Partial = "partial", e.Full = "full", e))(tu || {}), Tn = /* @__PURE__ */ ((e) => (e.Bezier = "default", e.SimpleBezier = "simple-bezier", e.Straight = "straight", e.Step = "step", e.SmoothStep = "smoothstep", e))(Tn || {}), En = /* @__PURE__ */ ((e) => (e.Strict = "strict", e.Loose = "loose", e))(En || {}), Sr = /* @__PURE__ */ ((e) => (e.Arrow = "arrow", e.ArrowClosed = "arrowclosed", e))(Sr || {}), Vo = /* @__PURE__ */ ((e) => (e.Free = "free", e.Vertical = "vertical", e.Horizontal = "horizontal", e))(Vo || {}), ah = /* @__PURE__ */ ((e) => (e.TopLeft = "top-left", e.TopCenter = "top-center", e.TopRight = "top-right", e.BottomLeft = "bottom-left", e.BottomCenter = "bottom-center", e.BottomRight = "bottom-right", e))(ah || {});
const Ox = ["INPUT", "SELECT", "TEXTAREA"], Ax = typeof document < "u" ? document : null;
function ul(e) {
  var t, n;
  const i = ((n = (t = e.composedPath) == null ? void 0 : t.call(e)) == null ? void 0 : n[0]) || e.target, o = typeof i?.hasAttribute == "function" ? i.hasAttribute("contenteditable") : !1, r = typeof i?.closest == "function" ? i.closest(".nokey") : null;
  return Ox.includes(i?.nodeName) || o || !!r;
}
function Rx(e) {
  return e.ctrlKey || e.metaKey || e.shiftKey || e.altKey;
}
function Vc(e, t, n, i) {
  const o = t.replace("+", `
`).replace(`

`, `
+`).split(`
`).map((s) => s.trim().toLowerCase());
  if (o.length === 1)
    return e.toLowerCase() === t.toLowerCase();
  i || n.add(e.toLowerCase());
  const r = o.every(
    (s, a) => n.has(s) && Array.from(n.values())[a] === o[a]
  );
  return i && n.delete(e.toLowerCase()), r;
}
function Dx(e, t) {
  return (n) => {
    if (!n.code && !n.key)
      return !1;
    const i = Px(n.code, e);
    return Array.isArray(e) ? e.some((o) => Vc(n[i], o, t, n.type === "keyup")) : Vc(n[i], e, t, n.type === "keyup");
  };
}
function Px(e, t) {
  return t.includes(e) ? "code" : "key";
}
function Fo(e, t) {
  const n = W(() => Le(t?.target) ?? Ax), i = vt(Le(e) === !0);
  let o = !1;
  const r = /* @__PURE__ */ new Set();
  let s = l(Le(e));
  Ne(
    () => Le(e),
    (c, u) => {
      typeof u == "boolean" && typeof c != "boolean" && a(), s = l(c);
    },
    {
      immediate: !0
    }
  ), Ap(["blur", "contextmenu"], a), kc(
    (...c) => s(...c),
    (c) => {
      var u, d;
      const h = Le(t?.actInsideInputWithModifier) ?? !0, p = Le(t?.preventDefault) ?? !1;
      if (o = Rx(c), (!o || o && !h) && ul(c))
        return;
      const b = ((d = (u = c.composedPath) == null ? void 0 : u.call(c)) == null ? void 0 : d[0]) || c.target, y = b?.nodeName === "BUTTON" || b?.nodeName === "A";
      !p && (o || !y) && c.preventDefault(), i.value = !0;
    },
    { eventName: "keydown", target: n }
  ), kc(
    (...c) => s(...c),
    (c) => {
      const u = Le(t?.actInsideInputWithModifier) ?? !0;
      if (i.value) {
        if ((!o || o && !u) && ul(c))
          return;
        o = !1, i.value = !1;
      }
    },
    { eventName: "keyup", target: n }
  );
  function a() {
    o = !1, r.clear(), i.value = Le(e) === !0;
  }
  function l(c) {
    return c === null ? (a(), () => !1) : typeof c == "boolean" ? (a(), i.value = c, () => !1) : Array.isArray(c) || typeof c == "string" ? Dx(c, r) : c;
  }
  return i;
}
const lh = "vue-flow__node-desc", uh = "vue-flow__edge-desc", Lx = "vue-flow__aria-live", ch = ["Enter", " ", "Escape"], io = {
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 }
};
function Cr(e) {
  return {
    ...e.computedPosition || { x: 0, y: 0 },
    width: e.dimensions.width || 0,
    height: e.dimensions.height || 0
  };
}
function Nr(e, t) {
  const n = Math.max(0, Math.min(e.x + e.width, t.x + t.width) - Math.max(e.x, t.x)), i = Math.max(0, Math.min(e.y + e.height, t.y + t.height) - Math.max(e.y, t.y));
  return Math.ceil(n * i);
}
function ts(e) {
  return {
    width: e.offsetWidth,
    height: e.offsetHeight
  };
}
function un(e, t = 0, n = 1) {
  return Math.min(Math.max(e, t), n);
}
function dh(e, t) {
  return {
    x: un(e.x, t[0][0], t[1][0]),
    y: un(e.y, t[0][1], t[1][1])
  };
}
function Fc(e) {
  const t = e.getRootNode();
  return "elementFromPoint" in t ? t : window.document;
}
function xn(e) {
  return e && typeof e == "object" && "id" in e && "source" in e && "target" in e;
}
function Ln(e) {
  return e && typeof e == "object" && "id" in e && "position" in e && !xn(e);
}
function Ao(e) {
  return Ln(e) && "computedPosition" in e;
}
function Fi(e) {
  return !Number.isNaN(e) && Number.isFinite(e);
}
function Bx(e) {
  return Fi(e.width) && Fi(e.height) && Fi(e.x) && Fi(e.y);
}
function Vx(e, t, n) {
  const i = {
    id: e.id.toString(),
    type: e.type ?? "default",
    dimensions: ht({
      width: 0,
      height: 0
    }),
    computedPosition: ht({
      z: 0,
      ...e.position
    }),
    // todo: shouldn't be defined initially, as we want to use handleBounds to check if a node was actually initialized or not
    handleBounds: {
      source: [],
      target: []
    },
    draggable: void 0,
    selectable: void 0,
    connectable: void 0,
    focusable: void 0,
    selected: !1,
    dragging: !1,
    resizing: !1,
    initialized: !1,
    isParent: !1,
    position: {
      x: 0,
      y: 0
    },
    data: et(e.data) ? e.data : {},
    events: ht(et(e.events) ? e.events : {})
  };
  return Object.assign(t ?? i, e, { id: e.id.toString(), parentNode: n });
}
function fh(e, t, n) {
  var i, o;
  const r = {
    id: e.id.toString(),
    type: e.type ?? t?.type ?? "default",
    source: e.source.toString(),
    target: e.target.toString(),
    sourceHandle: (i = e.sourceHandle) == null ? void 0 : i.toString(),
    targetHandle: (o = e.targetHandle) == null ? void 0 : o.toString(),
    updatable: e.updatable ?? n?.updatable,
    selectable: e.selectable ?? n?.selectable,
    focusable: e.focusable ?? n?.focusable,
    data: et(e.data) ? e.data : {},
    events: ht(et(e.events) ? e.events : {}),
    label: e.label ?? "",
    interactionWidth: e.interactionWidth ?? n?.interactionWidth,
    ...n ?? {}
  };
  return Object.assign(t ?? r, e, { id: e.id.toString() });
}
function ph(e, t, n, i) {
  const o = typeof e == "string" ? e : e.id, r = /* @__PURE__ */ new Set(), s = i === "source" ? "target" : "source";
  for (const a of n)
    a[s] === o && r.add(a[i]);
  return t.filter((a) => r.has(a.id));
}
function Fx(...e) {
  if (e.length === 3) {
    const [r, s, a] = e;
    return ph(r, s, a, "target");
  }
  const [t, n] = e, i = typeof t == "string" ? t : t.id;
  return n.filter((r) => xn(r) && r.source === i).map((r) => n.find((s) => Ln(s) && s.id === r.target));
}
function zx(...e) {
  if (e.length === 3) {
    const [r, s, a] = e;
    return ph(r, s, a, "source");
  }
  const [t, n] = e, i = typeof t == "string" ? t : t.id;
  return n.filter((r) => xn(r) && r.target === i).map((r) => n.find((s) => Ln(s) && s.id === r.source));
}
function hh({ source: e, sourceHandle: t, target: n, targetHandle: i }) {
  return `vueflow__edge-${e}${t ?? ""}-${n}${i ?? ""}`;
}
function Hx(e, t) {
  return t.some(
    (n) => xn(n) && n.source === e.source && n.target === e.target && (n.sourceHandle === e.sourceHandle || !n.sourceHandle && !e.sourceHandle) && (n.targetHandle === e.targetHandle || !n.targetHandle && !e.targetHandle)
  );
}
function ti({ x: e, y: t }, { x: n, y: i, zoom: o }) {
  return {
    x: e * o + n,
    y: t * o + i
  };
}
function ni({ x: e, y: t }, { x: n, y: i, zoom: o }, r = !1, s = [1, 1]) {
  const a = {
    x: (e - n) / o,
    y: (t - i) / o
  };
  return r ? ns(a, s) : a;
}
function vh(e, t) {
  return {
    x: Math.min(e.x, t.x),
    y: Math.min(e.y, t.y),
    x2: Math.max(e.x2, t.x2),
    y2: Math.max(e.y2, t.y2)
  };
}
function Ir({ x: e, y: t, width: n, height: i }) {
  return {
    x: e,
    y: t,
    x2: e + n,
    y2: t + i
  };
}
function gh({ x: e, y: t, x2: n, y2: i }) {
  return {
    x: e,
    y: t,
    width: n - e,
    height: i - t
  };
}
function Ux(e, t) {
  return gh(vh(Ir(e), Ir(t)));
}
function nu(e) {
  let t = {
    x: Number.POSITIVE_INFINITY,
    y: Number.POSITIVE_INFINITY,
    x2: Number.NEGATIVE_INFINITY,
    y2: Number.NEGATIVE_INFINITY
  };
  for (let n = 0; n < e.length; n++) {
    const i = e[n];
    t = vh(
      t,
      Ir({
        ...i.computedPosition,
        ...i.dimensions
      })
    );
  }
  return gh(t);
}
function mh(e, t, n = { x: 0, y: 0, zoom: 1 }, i = !1, o = !1) {
  const r = {
    ...ni(t, n),
    width: t.width / n.zoom,
    height: t.height / n.zoom
  }, s = [];
  for (const a of e) {
    const { dimensions: l, selectable: c = !0, hidden: u = !1 } = a, d = l.width ?? a.width ?? null, h = l.height ?? a.height ?? null;
    if (o && !c || u)
      continue;
    const p = Nr(r, Cr(a)), g = d === null || h === null, b = i && p > 0, y = (d ?? 0) * (h ?? 0);
    (g || b || p >= y || a.dragging) && s.push(a);
  }
  return s;
}
function On(e, t) {
  const n = /* @__PURE__ */ new Set();
  if (typeof e == "string")
    n.add(e);
  else if (e.length >= 1)
    for (const i of e)
      n.add(i.id);
  return t.filter((i) => n.has(i.source) || n.has(i.target));
}
function Jn(e, t) {
  if (typeof e == "number")
    return Math.floor((t - t / (1 + e)) * 0.5);
  if (typeof e == "string" && e.endsWith("px")) {
    const n = Number.parseFloat(e);
    if (!Number.isNaN(n))
      return Math.floor(n);
  }
  if (typeof e == "string" && e.endsWith("%")) {
    const n = Number.parseFloat(e);
    if (!Number.isNaN(n))
      return Math.floor(t * n * 0.01);
  }
  return mi(`The padding value "${e}" is invalid. Please provide a number or a string with a valid unit (px or %).`), 0;
}
function qx(e, t, n) {
  if (typeof e == "string" || typeof e == "number") {
    const i = Jn(e, n), o = Jn(e, t);
    return {
      top: i,
      right: o,
      bottom: i,
      left: o,
      x: o * 2,
      y: i * 2
    };
  }
  if (typeof e == "object") {
    const i = Jn(e.top ?? e.y ?? 0, n), o = Jn(e.bottom ?? e.y ?? 0, n), r = Jn(e.left ?? e.x ?? 0, t), s = Jn(e.right ?? e.x ?? 0, t);
    return { top: i, right: s, bottom: o, left: r, x: r + s, y: i + o };
  }
  return { top: 0, right: 0, bottom: 0, left: 0, x: 0, y: 0 };
}
function Wx(e, t, n, i, o, r) {
  const { x: s, y: a } = ti(e, { x: t, y: n, zoom: i }), { x: l, y: c } = ti(
    { x: e.x + e.width, y: e.y + e.height },
    {
      x: t,
      y: n,
      zoom: i
    }
  ), u = o - l, d = r - c;
  return {
    left: Math.floor(s),
    top: Math.floor(a),
    right: Math.floor(u),
    bottom: Math.floor(d)
  };
}
function zc(e, t, n, i, o, r = 0.1) {
  const s = qx(r, t, n), a = (t - s.x) / e.width, l = (n - s.y) / e.height, c = Math.min(a, l), u = un(c, i, o), d = e.x + e.width / 2, h = e.y + e.height / 2, p = t / 2 - d * u, g = n / 2 - h * u, b = Wx(e, p, g, u, t, n), y = {
    left: Math.min(b.left - s.left, 0),
    top: Math.min(b.top - s.top, 0),
    right: Math.min(b.right - s.right, 0),
    bottom: Math.min(b.bottom - s.bottom, 0)
  };
  return {
    x: p - y.left + y.right,
    y: g - y.top + y.bottom,
    zoom: u
  };
}
function jx(e, t) {
  return {
    x: t.x + e.x,
    y: t.y + e.y,
    z: (e.z > t.z ? e.z : t.z) + 1
  };
}
function yh(e, t) {
  if (!e.parentNode)
    return !1;
  const n = t.get(e.parentNode);
  return n ? n.selected ? !0 : yh(n, t) : !1;
}
function oi(e, t) {
  return typeof e > "u" ? "" : typeof e == "string" ? e : `${t ? `${t}__` : ""}${Object.keys(e).sort().map((i) => `${i}=${e[i]}`).join("&")}`;
}
function cl(e) {
  const t = e.ctrlKey && ii() ? 10 : 1;
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * t;
}
function Hc(e, t, n) {
  return e < t ? un(Math.abs(e - t), 1, t) / t : e > n ? -un(Math.abs(e - n), 1, t) / t : 0;
}
function wh(e, t, n = 15, i = 40) {
  const o = Hc(e.x, i, t.width - i) * n, r = Hc(e.y, i, t.height - i) * n;
  return [o, r];
}
function Fs(e, t) {
  if (t) {
    const n = e.position.x + e.dimensions.width - t.dimensions.width, i = e.position.y + e.dimensions.height - t.dimensions.height;
    if (n > 0 || i > 0 || e.position.x < 0 || e.position.y < 0) {
      let o = {};
      if (typeof t.style == "function" ? o = { ...t.style(t) } : t.style && (o = { ...t.style }), o.width = o.width ?? `${t.dimensions.width}px`, o.height = o.height ?? `${t.dimensions.height}px`, n > 0)
        if (typeof o.width == "string") {
          const r = Number(o.width.replace("px", ""));
          o.width = `${r + n}px`;
        } else
          o.width += n;
      if (i > 0)
        if (typeof o.height == "string") {
          const r = Number(o.height.replace("px", ""));
          o.height = `${r + i}px`;
        } else
          o.height += i;
      if (e.position.x < 0) {
        const r = Math.abs(e.position.x);
        if (t.position.x = t.position.x - r, typeof o.width == "string") {
          const s = Number(o.width.replace("px", ""));
          o.width = `${s + r}px`;
        } else
          o.width += r;
        e.position.x = 0;
      }
      if (e.position.y < 0) {
        const r = Math.abs(e.position.y);
        if (t.position.y = t.position.y - r, typeof o.height == "string") {
          const s = Number(o.height.replace("px", ""));
          o.height = `${s + r}px`;
        } else
          o.height += r;
        e.position.y = 0;
      }
      t.dimensions.width = Number(o.width.toString().replace("px", "")), t.dimensions.height = Number(o.height.toString().replace("px", "")), typeof t.style == "function" ? t.style = (r) => {
        const s = t.style;
        return {
          ...s(r),
          ...o
        };
      } : t.style = {
        ...t.style,
        ...o
      };
    }
  }
}
function Uc(e, t) {
  var n, i;
  const o = e.filter((s) => s.type === "add" || s.type === "remove");
  for (const s of o)
    if (s.type === "add")
      t.findIndex((l) => l.id === s.item.id) === -1 && t.push(s.item);
    else if (s.type === "remove") {
      const a = t.findIndex((l) => l.id === s.id);
      a !== -1 && t.splice(a, 1);
    }
  const r = t.map((s) => s.id);
  for (const s of t)
    for (const a of e)
      if (a.id === s.id)
        switch (a.type) {
          case "select":
            s.selected = a.selected;
            break;
          case "position":
            if (Ao(s) && (typeof a.position < "u" && (s.position = a.position), typeof a.dragging < "u" && (s.dragging = a.dragging), s.expandParent && s.parentNode)) {
              const l = t[r.indexOf(s.parentNode)];
              l && Ao(l) && Fs(s, l);
            }
            break;
          case "dimensions":
            if (Ao(s) && (typeof a.dimensions < "u" && (s.dimensions = a.dimensions), typeof a.updateStyle < "u" && a.updateStyle && (s.style = {
              ...s.style || {},
              width: `${(n = a.dimensions) == null ? void 0 : n.width}px`,
              height: `${(i = a.dimensions) == null ? void 0 : i.height}px`
            }), typeof a.resizing < "u" && (s.resizing = a.resizing), s.expandParent && s.parentNode)) {
              const l = t[r.indexOf(s.parentNode)];
              l && Ao(l) && (!!l.dimensions.width && !!l.dimensions.height ? Fs(s, l) : ze(() => {
                Fs(s, l);
              }));
            }
            break;
        }
  return t;
}
function mn(e, t) {
  return {
    id: e,
    type: "select",
    selected: t
  };
}
function qc(e) {
  return {
    item: e,
    type: "add"
  };
}
function Wc(e) {
  return {
    id: e,
    type: "remove"
  };
}
function jc(e, t, n, i, o) {
  return {
    id: e,
    source: t,
    target: n,
    sourceHandle: i || null,
    targetHandle: o || null,
    type: "remove"
  };
}
function wn(e, t = /* @__PURE__ */ new Set(), n = !1) {
  const i = [];
  for (const [o, r] of e) {
    const s = t.has(o);
    !(r.selected === void 0 && !s) && r.selected !== s && (n && (r.selected = s), i.push(mn(r.id, s)));
  }
  return i;
}
const Gc = () => {
};
function Se(e) {
  const t = /* @__PURE__ */ new Set();
  let n = Gc, i = () => !1;
  const o = () => t.size > 0 || i(), r = (h) => {
    n = h;
  }, s = () => {
    n = Gc;
  }, a = (h) => {
    i = h;
  }, l = () => {
    i = () => !1;
  }, c = (h) => {
    t.delete(h);
  };
  return {
    on: (h) => {
      t.add(h);
      const p = () => c(h);
      return Ko(p), { off: p };
    },
    off: c,
    trigger: (h) => {
      const p = [n];
      return o() ? p.push(...t) : e && p.push(e), Promise.allSettled(p.map((g) => g(h)));
    },
    hasListeners: o,
    listeners: t,
    setEmitter: r,
    removeEmitter: s,
    setHasEmitListeners: a,
    removeHasEmitListeners: l
  };
}
function Yc(e, t, n) {
  let i = e;
  do {
    if (i && i.matches(t))
      return !0;
    if (i === n)
      return !1;
    i = i.parentElement;
  } while (i);
  return !1;
}
function Gx(e, t, n, i) {
  var o, r;
  const s = /* @__PURE__ */ new Map();
  for (const [a, l] of e)
    (l.selected || l.id === i) && (!l.parentNode || !yh(l, e)) && (l.draggable || t && typeof l.draggable > "u") && e.get(a) && s.set(a, {
      id: l.id,
      position: l.position || { x: 0, y: 0 },
      distance: {
        x: n.x - ((o = l.computedPosition) == null ? void 0 : o.x) || 0,
        y: n.y - ((r = l.computedPosition) == null ? void 0 : r.y) || 0
      },
      from: { x: l.computedPosition.x, y: l.computedPosition.y },
      extent: l.extent,
      parentNode: l.parentNode,
      dimensions: { ...l.dimensions },
      expandParent: l.expandParent
    });
  return Array.from(s.values());
}
function zs({
  id: e,
  dragItems: t,
  findNode: n
}) {
  const i = [];
  for (const o of t) {
    const r = n(o.id);
    r && i.push(r);
  }
  return [e ? i.find((o) => o.id === e) : i[0], i];
}
function bh(e) {
  if (Array.isArray(e))
    switch (e.length) {
      case 1:
        return [e[0], e[0], e[0], e[0]];
      case 2:
        return [e[0], e[1], e[0], e[1]];
      case 3:
        return [e[0], e[1], e[2], e[1]];
      case 4:
        return e;
      default:
        return [0, 0, 0, 0];
    }
  return [e, e, e, e];
}
function Yx(e, t, n) {
  const [i, o, r, s] = typeof e != "string" ? bh(e.padding) : [0, 0, 0, 0];
  return n && typeof n.computedPosition.x < "u" && typeof n.computedPosition.y < "u" && typeof n.dimensions.width < "u" && typeof n.dimensions.height < "u" ? [
    [n.computedPosition.x + s, n.computedPosition.y + i],
    [
      n.computedPosition.x + n.dimensions.width - o,
      n.computedPosition.y + n.dimensions.height - r
    ]
  ] : !1;
}
function Xx(e, t, n, i) {
  let o = e.extent || n;
  if ((o === "parent" || !Array.isArray(o) && o?.range === "parent") && !e.expandParent)
    if (e.parentNode && i && e.dimensions.width && e.dimensions.height) {
      const r = Yx(o, e, i);
      r && (o = r);
    } else
      t(new st(ot.NODE_EXTENT_INVALID, e.id)), o = n;
  else if (Array.isArray(o)) {
    const r = i?.computedPosition.x || 0, s = i?.computedPosition.y || 0;
    o = [
      [o[0][0] + r, o[0][1] + s],
      [o[1][0] + r, o[1][1] + s]
    ];
  } else if (o !== "parent" && o?.range && Array.isArray(o.range)) {
    const [r, s, a, l] = bh(o.padding), c = i?.computedPosition.x || 0, u = i?.computedPosition.y || 0;
    o = [
      [o.range[0][0] + c + l, o.range[0][1] + u + r],
      [o.range[1][0] + c - s, o.range[1][1] + u - a]
    ];
  }
  return o === "parent" ? [
    [Number.NEGATIVE_INFINITY, Number.NEGATIVE_INFINITY],
    [Number.POSITIVE_INFINITY, Number.POSITIVE_INFINITY]
  ] : o;
}
function Kx({ width: e, height: t }, n) {
  return [n[0], [n[1][0] - (e || 0), n[1][1] - (t || 0)]];
}
function ou(e, t, n, i, o) {
  const r = Kx(e.dimensions, Xx(e, n, i, o)), s = dh(t, r);
  return {
    position: {
      x: s.x - (o?.computedPosition.x || 0),
      y: s.y - (o?.computedPosition.y || 0)
    },
    computedPosition: s
  };
}
function fo(e, t, n = Ee.Left, i = !1) {
  const o = (t?.x ?? 0) + e.computedPosition.x, r = (t?.y ?? 0) + e.computedPosition.y, { width: s, height: a } = t ?? eS(e);
  if (i)
    return { x: o + s / 2, y: r + a / 2 };
  switch (t?.position ?? n) {
    case Ee.Top:
      return { x: o + s / 2, y: r };
    case Ee.Right:
      return { x: o + s, y: r + a / 2 };
    case Ee.Bottom:
      return { x: o + s / 2, y: r + a };
    case Ee.Left:
      return { x: o, y: r + a / 2 };
  }
}
function Xc(e, t) {
  return e && (t ? e.find((n) => n.id === t) : e[0]) || null;
}
function Zx({
  sourcePos: e,
  targetPos: t,
  sourceWidth: n,
  sourceHeight: i,
  targetWidth: o,
  targetHeight: r,
  width: s,
  height: a,
  viewport: l
}) {
  const c = {
    x: Math.min(e.x, t.x),
    y: Math.min(e.y, t.y),
    x2: Math.max(e.x + n, t.x + o),
    y2: Math.max(e.y + i, t.y + r)
  };
  c.x === c.x2 && (c.x2 += 1), c.y === c.y2 && (c.y2 += 1);
  const u = Ir({
    x: (0 - l.x) / l.zoom,
    y: (0 - l.y) / l.zoom,
    width: s / l.zoom,
    height: a / l.zoom
  }), d = Math.max(0, Math.min(u.x2, c.x2) - Math.max(u.x, c.x)), h = Math.max(0, Math.min(u.y2, c.y2) - Math.max(u.y, c.y));
  return Math.ceil(d * h) > 0;
}
function Jx(e, t, n = !1) {
  const i = typeof e.zIndex == "number";
  let o = i ? e.zIndex : 0;
  const r = t(e.source), s = t(e.target);
  return !r || !s ? 0 : (n && (o = i ? e.zIndex : Math.max(r.computedPosition.z || 0, s.computedPosition.z || 0)), o);
}
var ot = /* @__PURE__ */ ((e) => (e.MISSING_STYLES = "MISSING_STYLES", e.MISSING_VIEWPORT_DIMENSIONS = "MISSING_VIEWPORT_DIMENSIONS", e.NODE_INVALID = "NODE_INVALID", e.NODE_NOT_FOUND = "NODE_NOT_FOUND", e.NODE_MISSING_PARENT = "NODE_MISSING_PARENT", e.NODE_TYPE_MISSING = "NODE_TYPE_MISSING", e.NODE_EXTENT_INVALID = "NODE_EXTENT_INVALID", e.EDGE_INVALID = "EDGE_INVALID", e.EDGE_NOT_FOUND = "EDGE_NOT_FOUND", e.EDGE_SOURCE_MISSING = "EDGE_SOURCE_MISSING", e.EDGE_TARGET_MISSING = "EDGE_TARGET_MISSING", e.EDGE_TYPE_MISSING = "EDGE_TYPE_MISSING", e.EDGE_SOURCE_TARGET_SAME = "EDGE_SOURCE_TARGET_SAME", e.EDGE_SOURCE_TARGET_MISSING = "EDGE_SOURCE_TARGET_MISSING", e.EDGE_ORPHANED = "EDGE_ORPHANED", e.USEVUEFLOW_OPTIONS = "USEVUEFLOW_OPTIONS", e))(ot || {});
const Kc = {
  MISSING_STYLES: () => "It seems that you haven't loaded the necessary styles. Please import '@vue-flow/core/dist/style.css' to ensure that the graph is rendered correctly",
  MISSING_VIEWPORT_DIMENSIONS: () => "The Vue Flow parent container needs a width and a height to render the graph",
  NODE_INVALID: (e) => `Node is invalid
Node: ${e}`,
  NODE_NOT_FOUND: (e) => `Node not found
Node: ${e}`,
  NODE_MISSING_PARENT: (e, t) => `Node is missing a parent
Node: ${e}
Parent: ${t}`,
  NODE_TYPE_MISSING: (e) => `Node type is missing
Type: ${e}`,
  NODE_EXTENT_INVALID: (e) => `Only child nodes can use a parent extent
Node: ${e}`,
  EDGE_INVALID: (e) => `An edge needs a source and a target
Edge: ${e}`,
  EDGE_SOURCE_MISSING: (e, t) => `Edge source is missing
Edge: ${e}
Source: ${t}`,
  EDGE_TARGET_MISSING: (e, t) => `Edge target is missing
Edge: ${e}
Target: ${t}`,
  EDGE_TYPE_MISSING: (e) => `Edge type is missing
Type: ${e}`,
  EDGE_SOURCE_TARGET_SAME: (e, t, n) => `Edge source and target are the same
Edge: ${e}
Source: ${t}
Target: ${n}`,
  EDGE_SOURCE_TARGET_MISSING: (e, t, n) => `Edge source or target is missing
Edge: ${e}
Source: ${t}
Target: ${n}`,
  EDGE_ORPHANED: (e) => `Edge was orphaned (suddenly missing source or target) and has been removed
Edge: ${e}`,
  EDGE_NOT_FOUND: (e) => `Edge not found
Edge: ${e}`,
  // deprecation errors
  USEVUEFLOW_OPTIONS: () => "The options parameter is deprecated and will be removed in the next major version. Please use the id parameter instead"
};
class st extends Error {
  constructor(t, ...n) {
    var i;
    super((i = Kc[t]) == null ? void 0 : i.call(Kc, ...n)), this.name = "VueFlowError", this.code = t, this.args = n;
  }
}
function iu(e) {
  return "clientX" in e;
}
function Qx(e) {
  return "sourceEvent" in e;
}
function Ft(e, t) {
  const n = iu(e);
  let i, o;
  return n ? (i = e.clientX, o = e.clientY) : "touches" in e && e.touches.length > 0 ? (i = e.touches[0].clientX, o = e.touches[0].clientY) : "changedTouches" in e && e.changedTouches.length > 0 ? (i = e.changedTouches[0].clientX, o = e.changedTouches[0].clientY) : (i = 0, o = 0), {
    x: i - (t?.left ?? 0),
    y: o - (t?.top ?? 0)
  };
}
const ii = () => {
  var e;
  return typeof navigator < "u" && ((e = navigator?.userAgent) == null ? void 0 : e.indexOf("Mac")) >= 0;
};
function eS(e) {
  var t, n;
  return {
    width: ((t = e.dimensions) == null ? void 0 : t.width) ?? e.width ?? 0,
    height: ((n = e.dimensions) == null ? void 0 : n.height) ?? e.height ?? 0
  };
}
function ns(e, t = [1, 1]) {
  return {
    x: t[0] * Math.round(e.x / t[0]),
    y: t[1] * Math.round(e.y / t[1])
  };
}
const tS = () => !0;
function Hs(e) {
  e?.classList.remove("valid", "connecting", "vue-flow__handle-valid", "vue-flow__handle-connecting");
}
function nS(e, t, n) {
  const i = [], o = {
    x: e.x - n,
    y: e.y - n,
    width: n * 2,
    height: n * 2
  };
  for (const r of t.values())
    Nr(o, Cr(r)) > 0 && i.push(r);
  return i;
}
const oS = 250;
function iS(e, t, n, i) {
  var o, r;
  let s = [], a = Number.POSITIVE_INFINITY;
  const l = nS(e, n, t + oS);
  for (const c of l) {
    const u = [...((o = c.handleBounds) == null ? void 0 : o.source) ?? [], ...((r = c.handleBounds) == null ? void 0 : r.target) ?? []];
    for (const d of u) {
      if (i.nodeId === d.nodeId && i.type === d.type && i.id === d.id)
        continue;
      const { x: h, y: p } = fo(c, d, d.position, !0), g = Math.sqrt((h - e.x) ** 2 + (p - e.y) ** 2);
      g > t || (g < a ? (s = [{ ...d, x: h, y: p }], a = g) : g === a && s.push({ ...d, x: h, y: p }));
    }
  }
  if (!s.length)
    return null;
  if (s.length > 1) {
    const c = i.type === "source" ? "target" : "source";
    return s.find((u) => u.type === c) ?? s[0];
  }
  return s[0];
}
function Zc(e, {
  handle: t,
  connectionMode: n,
  fromNodeId: i,
  fromHandleId: o,
  fromType: r,
  doc: s,
  lib: a,
  flowId: l,
  isValidConnection: c = tS
}, u, d, h, p) {
  const g = r === "target", b = t ? s.querySelector(`.${a}-flow__handle[data-id="${l}-${t?.nodeId}-${t?.id}-${t?.type}"]`) : null, { x: y, y: E } = Ft(e), S = s.elementFromPoint(y, E), $ = S?.classList.contains(`${a}-flow__handle`) ? S : b, m = {
    handleDomNode: $,
    isValid: !1,
    connection: null,
    toHandle: null
  };
  if ($) {
    const N = kh(void 0, $), _ = $.getAttribute("data-nodeid"), T = $.getAttribute("data-handleid"), M = $.classList.contains("connectable"), A = $.classList.contains("connectableend");
    if (!_ || !N)
      return m;
    const D = {
      source: g ? _ : i,
      sourceHandle: g ? T : o,
      target: g ? i : _,
      targetHandle: g ? o : T
    };
    m.connection = D;
    const R = M && A && (n === En.Strict ? g && N === "source" || !g && N === "target" : _ !== i || T !== o);
    m.isValid = R && c(D, {
      nodes: d,
      edges: u,
      sourceNode: h(D.source),
      targetNode: h(D.target)
    }), m.toHandle = _h(_, N, T, p, n, !0);
  }
  return m;
}
function kh(e, t) {
  return e || (t?.classList.contains("target") ? "target" : t?.classList.contains("source") ? "source" : null);
}
function rS(e, t) {
  let n = null;
  return t ? n = "valid" : e && !t && (n = "invalid"), n;
}
function sS(e, t) {
  let n = null;
  return t ? n = !0 : e && !t && (n = !1), n;
}
function _h(e, t, n, i, o, r = !1) {
  var s, a, l;
  const c = i.get(e);
  if (!c)
    return null;
  const u = o === En.Strict ? (s = c.handleBounds) == null ? void 0 : s[t] : [...((a = c.handleBounds) == null ? void 0 : a.source) ?? [], ...((l = c.handleBounds) == null ? void 0 : l.target) ?? []], d = (n ? u?.find((h) => h.id === n) : u?.[0]) ?? null;
  return d && r ? { ...d, ...fo(c, d, d.position, !0) } : d;
}
const dl = {
  [Ee.Left]: Ee.Right,
  [Ee.Right]: Ee.Left,
  [Ee.Top]: Ee.Bottom,
  [Ee.Bottom]: Ee.Top
}, aS = ["production", "prod"];
function mi(e, ...t) {
  $h() && console.warn(`[Vue Flow]: ${e}`, ...t);
}
function $h() {
  return !aS.includes("production");
}
function Jc(e, t, n, i, o) {
  const r = t.querySelectorAll(`.vue-flow__handle.${e}`);
  return r?.length ? Array.from(r).map((s) => {
    const a = s.getBoundingClientRect();
    return {
      id: s.getAttribute("data-handleid"),
      type: e,
      nodeId: o,
      position: s.getAttribute("data-handlepos"),
      x: (a.left - n.left) / i,
      y: (a.top - n.top) / i,
      ...ts(s)
    };
  }) : null;
}
function fl(e, t, n, i, o, r = !1, s) {
  o.value = !1, e.selected ? (r || e.selected && t) && (i([e]), ze(() => {
    s.blur();
  })) : n([e]);
}
function et(e) {
  return typeof f(e) < "u";
}
function lS(e, t, n, i) {
  if (!e || !e.source || !e.target)
    return n(new st(ot.EDGE_INVALID, e?.id ?? "[ID UNKNOWN]")), !1;
  let o;
  return xn(e) ? o = e : o = {
    ...e,
    id: hh(e)
  }, o = fh(o, void 0, i), Hx(o, t) ? !1 : o;
}
function uS(e, t, n, i, o) {
  if (!t.source || !t.target)
    return o(new st(ot.EDGE_INVALID, e.id)), !1;
  if (!n)
    return o(new st(ot.EDGE_NOT_FOUND, e.id)), !1;
  const { id: r, ...s } = e;
  return {
    ...s,
    id: i ? hh(t) : r,
    source: t.source,
    target: t.target,
    sourceHandle: t.sourceHandle,
    targetHandle: t.targetHandle
  };
}
function Qc(e, t, n) {
  const i = {}, o = [];
  for (let r = 0; r < e.length; ++r) {
    const s = e[r];
    if (!Ln(s)) {
      n(
        new st(ot.NODE_INVALID, s?.id) || `[ID UNKNOWN|INDEX ${r}]`
      );
      continue;
    }
    const a = Vx(s, t(s.id), s.parentNode);
    s.parentNode && (i[s.parentNode] = !0), o[r] = a;
  }
  for (const r of o) {
    const s = t(r.parentNode) || o.find((a) => a.id === r.parentNode);
    r.parentNode && !s && n(new st(ot.NODE_MISSING_PARENT, r.id, r.parentNode)), (r.parentNode || i[r.id]) && (i[r.id] && (r.isParent = !0), s && (s.isParent = !0));
  }
  return o;
}
function ed(e, t, n, i, o, r) {
  let s = o;
  const a = i.get(s) || /* @__PURE__ */ new Map();
  i.set(s, a.set(n, t)), s = `${o}-${e}`;
  const l = i.get(s) || /* @__PURE__ */ new Map();
  if (i.set(s, l.set(n, t)), r) {
    s = `${o}-${e}-${r}`;
    const c = i.get(s) || /* @__PURE__ */ new Map();
    i.set(s, c.set(n, t));
  }
}
function Us(e, t, n) {
  e.clear();
  for (const i of n) {
    const { source: o, target: r, sourceHandle: s = null, targetHandle: a = null } = i, l = { edgeId: i.id, source: o, target: r, sourceHandle: s, targetHandle: a }, c = `${o}-${s}--${r}-${a}`, u = `${r}-${a}--${o}-${s}`;
    ed("source", l, u, e, o, s), ed("target", l, c, e, r, a);
  }
}
function td(e, t) {
  if (e.size !== t.size)
    return !1;
  for (const n of e)
    if (!t.has(n))
      return !1;
  return !0;
}
function qs(e, t, n, i, o, r, s, a) {
  const l = [];
  for (const c of e) {
    const u = xn(c) ? c : lS(c, a, o, r);
    if (!u)
      continue;
    const d = n(u.source), h = n(u.target);
    if (!d || !h) {
      o(new st(ot.EDGE_SOURCE_TARGET_MISSING, u.id, u.source, u.target));
      continue;
    }
    if (!d) {
      o(new st(ot.EDGE_SOURCE_MISSING, u.id, u.source));
      continue;
    }
    if (!h) {
      o(new st(ot.EDGE_TARGET_MISSING, u.id, u.target));
      continue;
    }
    if (t && !t(u, {
      edges: a,
      nodes: s,
      sourceNode: d,
      targetNode: h
    })) {
      o(new st(ot.EDGE_INVALID, u.id));
      continue;
    }
    const p = i(u.id);
    l.push({
      ...fh(u, p, r),
      sourceNode: d,
      targetNode: h
    });
  }
  return l;
}
const nd = Symbol("vueFlow"), ru = Symbol("nodeId"), Eh = Symbol("nodeRef"), cS = Symbol("edgeId"), dS = Symbol("edgeRef"), os = Symbol("slots");
function xh(e) {
  const {
    vueFlowRef: t,
    snapToGrid: n,
    snapGrid: i,
    noDragClassName: o,
    nodeLookup: r,
    nodeExtent: s,
    nodeDragThreshold: a,
    viewport: l,
    autoPanOnNodeDrag: c,
    autoPanSpeed: u,
    nodesDraggable: d,
    panBy: h,
    findNode: p,
    multiSelectionActive: g,
    nodesSelectionActive: b,
    selectNodesOnDrag: y,
    removeSelectedElements: E,
    addSelectedNodes: S,
    updateNodePositions: $,
    emits: m
  } = Ue(), { onStart: N, onDrag: _, onStop: T, onClick: M, el: A, disabled: D, id: z, selectable: R, dragHandle: J } = e, k = vt(!1);
  let I = [], x, P = null, L = { x: void 0, y: void 0 }, U = { x: 0, y: 0 }, te = null, Q = !1, le = !1, Z = 0, ie = !1;
  const ne = Sh(), ee = ({ x: we, y: xe }) => {
    L = { x: we, y: xe };
    let B = !1;
    if (I = I.map((F) => {
      const O = { x: we - F.distance.x, y: xe - F.distance.y }, { computedPosition: H } = ou(
        F,
        n.value ? ns(O, i.value) : O,
        m.error,
        s.value,
        F.parentNode ? p(F.parentNode) : void 0
      );
      return B = B || F.position.x !== H.x || F.position.y !== H.y, F.position = H, F;
    }), le = le || B, !!B && ($(I, !0, !0), k.value = !0, te)) {
      const [F, O] = zs({
        id: z,
        dragItems: I,
        findNode: p
      });
      _({ event: te, node: F, nodes: O });
    }
  }, X = () => {
    if (!P)
      return;
    const [we, xe] = wh(U, P, u.value);
    if (we !== 0 || xe !== 0) {
      const B = {
        x: (L.x ?? 0) - we / l.value.zoom,
        y: (L.y ?? 0) - xe / l.value.zoom
      };
      h({ x: we, y: xe }) && ee(B);
    }
    Z = requestAnimationFrame(X);
  }, q = (we, xe) => {
    Q = !0;
    const B = p(z);
    !y.value && !g.value && B && (B.selected || E()), B && Le(R) && y.value && fl(
      B,
      g.value,
      S,
      E,
      b,
      !1,
      xe
    );
    const F = ne(we.sourceEvent);
    if (L = F, I = Gx(r.value, d.value, F, z), I.length) {
      const [O, H] = zs({
        id: z,
        dragItems: I,
        findNode: p
      });
      N({ event: we.sourceEvent, node: O, nodes: H });
    }
  }, ce = (we, xe) => {
    var B;
    we.sourceEvent.type === "touchmove" && we.sourceEvent.touches.length > 1 || (le = !1, a.value === 0 && q(we, xe), L = ne(we.sourceEvent), P = ((B = t.value) == null ? void 0 : B.getBoundingClientRect()) || null, U = Ft(we.sourceEvent, P));
  }, be = (we, xe) => {
    const B = ne(we.sourceEvent);
    if (!ie && Q && c.value && (ie = !0, X()), !Q) {
      const F = B.xSnapped - (L.x ?? 0), O = B.ySnapped - (L.y ?? 0);
      Math.sqrt(F * F + O * O) > a.value && q(we, xe);
    }
    (L.x !== B.xSnapped || L.y !== B.ySnapped) && I.length && Q && (te = we.sourceEvent, U = Ft(we.sourceEvent, P), ee(B));
  }, Ae = (we) => {
    let xe = !1;
    if (!Q && !k.value && !g.value) {
      const B = we.sourceEvent, F = ne(B), O = F.xSnapped - (L.x ?? 0), H = F.ySnapped - (L.y ?? 0), K = Math.sqrt(O * O + H * H);
      K !== 0 && K <= a.value && (M?.(B), xe = !0);
    }
    if (I.length && !xe) {
      le && ($(I, !1, !1), le = !1);
      const [B, F] = zs({
        id: z,
        dragItems: I,
        findNode: p
      });
      T({ event: we.sourceEvent, node: B, nodes: F });
    }
    I = [], k.value = !1, ie = !1, Q = !1, L = { x: void 0, y: void 0 }, cancelAnimationFrame(Z);
  };
  return Ne([() => Le(D), A], ([we, xe], B, F) => {
    if (xe) {
      const O = Ct(xe);
      we || (x = B$().on("start", (H) => ce(H, xe)).on("drag", (H) => be(H, xe)).on("end", (H) => Ae(H)).filter((H) => {
        const K = H.target, pe = Le(J);
        return !H.button && (!o.value || !Yc(K, `.${o.value}`, xe) && (!pe || Yc(K, pe, xe)));
      }), O.call(x)), F(() => {
        O.on(".drag", null), x && (x.on("start", null), x.on("drag", null), x.on("end", null));
      });
    }
  }), k;
}
function fS() {
  return {
    doubleClick: Se(),
    click: Se(),
    mouseEnter: Se(),
    mouseMove: Se(),
    mouseLeave: Se(),
    contextMenu: Se(),
    updateStart: Se(),
    update: Se(),
    updateEnd: Se()
  };
}
function pS(e, t) {
  const n = fS();
  return n.doubleClick.on((i) => {
    var o, r;
    t.edgeDoubleClick(i), (r = (o = e.events) == null ? void 0 : o.doubleClick) == null || r.call(o, i);
  }), n.click.on((i) => {
    var o, r;
    t.edgeClick(i), (r = (o = e.events) == null ? void 0 : o.click) == null || r.call(o, i);
  }), n.mouseEnter.on((i) => {
    var o, r;
    t.edgeMouseEnter(i), (r = (o = e.events) == null ? void 0 : o.mouseEnter) == null || r.call(o, i);
  }), n.mouseMove.on((i) => {
    var o, r;
    t.edgeMouseMove(i), (r = (o = e.events) == null ? void 0 : o.mouseMove) == null || r.call(o, i);
  }), n.mouseLeave.on((i) => {
    var o, r;
    t.edgeMouseLeave(i), (r = (o = e.events) == null ? void 0 : o.mouseLeave) == null || r.call(o, i);
  }), n.contextMenu.on((i) => {
    var o, r;
    t.edgeContextMenu(i), (r = (o = e.events) == null ? void 0 : o.contextMenu) == null || r.call(o, i);
  }), n.updateStart.on((i) => {
    var o, r;
    t.edgeUpdateStart(i), (r = (o = e.events) == null ? void 0 : o.updateStart) == null || r.call(o, i);
  }), n.update.on((i) => {
    var o, r;
    t.edgeUpdate(i), (r = (o = e.events) == null ? void 0 : o.update) == null || r.call(o, i);
  }), n.updateEnd.on((i) => {
    var o, r;
    t.edgeUpdateEnd(i), (r = (o = e.events) == null ? void 0 : o.updateEnd) == null || r.call(o, i);
  }), Object.entries(n).reduce(
    (i, [o, r]) => (i.emit[o] = r.trigger, i.on[o] = r.on, i),
    { emit: {}, on: {} }
  );
}
function Sh() {
  const { viewport: e, snapGrid: t, snapToGrid: n, vueFlowRef: i } = Ue();
  return (o) => {
    var r;
    const s = ((r = i.value) == null ? void 0 : r.getBoundingClientRect()) ?? { left: 0, top: 0 }, a = Qx(o) ? o.sourceEvent : o, { x: l, y: c } = Ft(a, s), u = ni({ x: l, y: c }, e.value), { x: d, y: h } = n.value ? ns(u, t.value) : u;
    return {
      xSnapped: d,
      ySnapped: h,
      ...u
    };
  };
}
function zi() {
  return !0;
}
function Ch({
  handleId: e,
  nodeId: t,
  type: n,
  isValidConnection: i,
  edgeUpdaterType: o,
  onEdgeUpdate: r,
  onEdgeUpdateEnd: s
}) {
  const {
    id: a,
    vueFlowRef: l,
    connectionMode: c,
    connectionRadius: u,
    connectOnClick: d,
    connectionClickStartHandle: h,
    nodesConnectable: p,
    autoPanOnConnect: g,
    autoPanSpeed: b,
    findNode: y,
    panBy: E,
    startConnection: S,
    updateConnection: $,
    endConnection: m,
    emits: N,
    viewport: _,
    edges: T,
    nodes: M,
    isValidConnection: A,
    nodeLookup: D
  } = Ue();
  let z = null, R = !1, J = null;
  function k(x) {
    var P;
    const L = Le(n) === "target", U = iu(x), te = Fc(x.target), Q = x.currentTarget;
    if (Q && (U && x.button === 0 || !U)) {
      let le = function(ke) {
        B = Ft(ke, Ae), ee = iS(
          ni(B, _.value, !1, [1, 1]),
          u.value,
          D.value,
          H
        ), F || (O(), F = !0);
        const Me = Zc(
          ke,
          {
            handle: ee,
            connectionMode: c.value,
            fromNodeId: Le(t),
            fromHandleId: Le(e),
            fromType: L ? "target" : "source",
            isValidConnection: ne,
            doc: te,
            lib: "vue",
            flowId: a,
            nodeLookup: D.value
          },
          T.value,
          M.value,
          y,
          D.value
        );
        J = Me.handleDomNode, z = Me.connection, R = sS(!!ee, Me.isValid);
        const Pe = {
          // from stays the same
          ...Ie,
          isValid: R,
          to: Me.toHandle && R ? ti({ x: Me.toHandle.x, y: Me.toHandle.y }, _.value) : B,
          toHandle: Me.toHandle,
          toPosition: R && Me.toHandle ? Me.toHandle.position : dl[H.position],
          toNode: Me.toHandle ? D.value.get(Me.toHandle.nodeId) : null
        };
        if (R && ee && Ie?.toHandle && Pe.toHandle && Ie.toHandle.type === Pe.toHandle.type && Ie.toHandle.nodeId === Pe.toHandle.nodeId && Ie.toHandle.id === Pe.toHandle.id && Ie.to.x === Pe.to.x && Ie.to.y === Pe.to.y)
          return;
        const Ve = ee ?? Me.toHandle;
        if ($(
          Ve && R ? ti(
            {
              x: Ve.x,
              y: Ve.y
            },
            _.value
          ) : B,
          Ve,
          rS(!!Ve, R)
        ), Ie = Pe, !ee && !R && !J)
          return Hs(xe);
        z && z.source !== z.target && J && (Hs(xe), xe = J, J.classList.add("connecting", "vue-flow__handle-connecting"), J.classList.toggle("valid", !!R), J.classList.toggle("vue-flow__handle-valid", !!R));
      }, Z = function(ke) {
        "touches" in ke && ke.touches.length > 0 || ((ee || J) && z && R && (r ? r(ke, z) : N.connect(z)), N.connectEnd(ke), o && s?.(ke), Hs(xe), cancelAnimationFrame(X), m(ke), F = !1, R = !1, z = null, J = null, te.removeEventListener("mousemove", le), te.removeEventListener("mouseup", Z), te.removeEventListener("touchmove", le), te.removeEventListener("touchend", Z));
      };
      const ie = y(Le(t));
      let ne = Le(i) || A.value || zi;
      !ne && ie && (ne = (L ? ie.isValidSourcePos : ie.isValidTargetPos) || zi);
      let ee, X = 0;
      const { x: q, y: ce } = Ft(x), be = kh(Le(o), Q), Ae = (P = l.value) == null ? void 0 : P.getBoundingClientRect();
      if (!Ae || !be)
        return;
      const we = _h(Le(t), be, Le(e), D.value, c.value);
      if (!we)
        return;
      let xe, B = Ft(x, Ae), F = !1;
      const O = () => {
        if (!g.value)
          return;
        const [ke, Me] = wh(B, Ae, b.value);
        E({ x: ke, y: Me }), X = requestAnimationFrame(O);
      }, H = {
        ...we,
        nodeId: Le(t),
        type: be,
        position: we.position
      }, K = D.value.get(Le(t)), $e = {
        inProgress: !0,
        isValid: null,
        from: fo(K, H, Ee.Left, !0),
        fromHandle: H,
        fromPosition: H.position,
        fromNode: K,
        to: B,
        toHandle: null,
        toPosition: dl[H.position],
        toNode: null
      };
      S(
        {
          nodeId: Le(t),
          id: Le(e),
          type: be,
          position: Q?.getAttribute("data-handlepos") || Ee.Top,
          ...B
        },
        {
          x: q - Ae.left,
          y: ce - Ae.top
        }
      ), N.connectStart({ event: x, nodeId: Le(t), handleId: Le(e), handleType: be });
      let Ie = $e;
      te.addEventListener("mousemove", le), te.addEventListener("mouseup", Z), te.addEventListener("touchmove", le), te.addEventListener("touchend", Z);
    }
  }
  function I(x) {
    var P, L;
    if (!d.value)
      return;
    const U = Le(n) === "target";
    if (!h.value) {
      N.clickConnectStart({ event: x, nodeId: Le(t), handleId: Le(e) }), S(
        {
          nodeId: Le(t),
          type: Le(n),
          id: Le(e),
          position: Ee.Top,
          ...Ft(x)
        },
        void 0,
        !0
      );
      return;
    }
    let te = Le(i) || A.value || zi;
    const Q = y(Le(t));
    if (!te && Q && (te = (U ? Q.isValidSourcePos : Q.isValidTargetPos) || zi), Q && (typeof Q.connectable > "u" ? p.value : Q.connectable) === !1)
      return;
    const le = Fc(x.target), Z = Zc(
      x,
      {
        handle: {
          nodeId: Le(t),
          id: Le(e),
          type: Le(n),
          position: Ee.Top,
          ...Ft(x)
        },
        connectionMode: c.value,
        fromNodeId: h.value.nodeId,
        fromHandleId: h.value.id ?? null,
        fromType: h.value.type,
        isValidConnection: te,
        doc: le,
        lib: "vue",
        flowId: a,
        nodeLookup: D.value
      },
      T.value,
      M.value,
      y,
      D.value
    ), ie = ((P = Z.connection) == null ? void 0 : P.source) === ((L = Z.connection) == null ? void 0 : L.target);
    Z.isValid && Z.connection && !ie && N.connect(Z.connection), N.clickConnectEnd(x), m(x, !0);
  }
  return {
    handlePointerDown: k,
    handleClick: I
  };
}
function hS() {
  return Tt(ru, "");
}
function Nh(e) {
  const t = e ?? hS() ?? "", n = Tt(Eh, G(null)), { findNode: i, edges: o, emits: r } = Ue(), s = i(t);
  return s || r.error(new st(ot.NODE_NOT_FOUND, t)), {
    id: t,
    nodeEl: n,
    node: s,
    parentNode: W(() => i(s.parentNode)),
    connectedEdges: W(() => On([s], o.value))
  };
}
function vS() {
  return {
    doubleClick: Se(),
    click: Se(),
    mouseEnter: Se(),
    mouseMove: Se(),
    mouseLeave: Se(),
    contextMenu: Se(),
    dragStart: Se(),
    drag: Se(),
    dragStop: Se()
  };
}
function gS(e, t) {
  const n = vS();
  return n.doubleClick.on((i) => {
    var o, r;
    t.nodeDoubleClick(i), (r = (o = e.events) == null ? void 0 : o.doubleClick) == null || r.call(o, i);
  }), n.click.on((i) => {
    var o, r;
    t.nodeClick(i), (r = (o = e.events) == null ? void 0 : o.click) == null || r.call(o, i);
  }), n.mouseEnter.on((i) => {
    var o, r;
    t.nodeMouseEnter(i), (r = (o = e.events) == null ? void 0 : o.mouseEnter) == null || r.call(o, i);
  }), n.mouseMove.on((i) => {
    var o, r;
    t.nodeMouseMove(i), (r = (o = e.events) == null ? void 0 : o.mouseMove) == null || r.call(o, i);
  }), n.mouseLeave.on((i) => {
    var o, r;
    t.nodeMouseLeave(i), (r = (o = e.events) == null ? void 0 : o.mouseLeave) == null || r.call(o, i);
  }), n.contextMenu.on((i) => {
    var o, r;
    t.nodeContextMenu(i), (r = (o = e.events) == null ? void 0 : o.contextMenu) == null || r.call(o, i);
  }), n.dragStart.on((i) => {
    var o, r;
    t.nodeDragStart(i), (r = (o = e.events) == null ? void 0 : o.dragStart) == null || r.call(o, i);
  }), n.drag.on((i) => {
    var o, r;
    t.nodeDrag(i), (r = (o = e.events) == null ? void 0 : o.drag) == null || r.call(o, i);
  }), n.dragStop.on((i) => {
    var o, r;
    t.nodeDragStop(i), (r = (o = e.events) == null ? void 0 : o.dragStop) == null || r.call(o, i);
  }), Object.entries(n).reduce(
    (i, [o, r]) => (i.emit[o] = r.trigger, i.on[o] = r.on, i),
    { emit: {}, on: {} }
  );
}
function Ih() {
  const { getSelectedNodes: e, nodeExtent: t, updateNodePositions: n, findNode: i, snapGrid: o, snapToGrid: r, nodesDraggable: s, emits: a } = Ue();
  return (l, c = !1) => {
    const u = r.value ? o.value[0] : 5, d = r.value ? o.value[1] : 5, h = c ? 4 : 1, p = l.x * u * h, g = l.y * d * h, b = [];
    for (const y of e.value)
      if (y.draggable || s && typeof y.draggable > "u") {
        const E = { x: y.computedPosition.x + p, y: y.computedPosition.y + g }, { position: S } = ou(
          y,
          E,
          a.error,
          t.value,
          y.parentNode ? i(y.parentNode) : void 0
        );
        b.push({
          id: y.id,
          position: S,
          from: y.position,
          distance: { x: l.x, y: l.y },
          dimensions: y.dimensions
        });
      }
    n(b, !0, !1);
  };
}
const Hi = 0.1, mS = (e) => ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
function gn() {
  return mi("Viewport not initialized yet."), Promise.resolve(!1);
}
const yS = {
  zoomIn: gn,
  zoomOut: gn,
  zoomTo: gn,
  fitView: gn,
  setCenter: gn,
  fitBounds: gn,
  project: (e) => e,
  screenToFlowCoordinate: (e) => e,
  flowToScreenCoordinate: (e) => e,
  setViewport: gn,
  setTransform: gn,
  getViewport: () => ({ x: 0, y: 0, zoom: 1 }),
  getTransform: () => ({ x: 0, y: 0, zoom: 1 }),
  viewportInitialized: !1
};
function wS(e) {
  function t(i, o) {
    return new Promise((r) => {
      e.d3Selection && e.d3Zoom ? e.d3Zoom.interpolate(o?.interpolate === "linear" ? Bo : or).scaleBy(
        Ws(e.d3Selection, o?.duration, o?.ease, () => {
          r(!0);
        }),
        i
      ) : r(!1);
    });
  }
  function n(i, o, r, s) {
    return new Promise((a) => {
      var l;
      const { x: c, y: u } = dh({ x: -i, y: -o }, e.translateExtent), d = co.translate(-c, -u).scale(r);
      e.d3Selection && e.d3Zoom ? (l = e.d3Zoom) == null || l.interpolate(s?.interpolate === "linear" ? Bo : or).transform(
        Ws(e.d3Selection, s?.duration, s?.ease, () => {
          a(!0);
        }),
        d
      ) : a(!1);
    });
  }
  return W(() => e.d3Zoom && e.d3Selection && e.dimensions.width && e.dimensions.height ? {
    viewportInitialized: !0,
    // todo: allow passing scale as option
    zoomIn: (o) => t(1.2, o),
    zoomOut: (o) => t(1 / 1.2, o),
    zoomTo: (o, r) => new Promise((s) => {
      e.d3Selection && e.d3Zoom ? e.d3Zoom.interpolate(r?.interpolate === "linear" ? Bo : or).scaleTo(
        Ws(e.d3Selection, r?.duration, r?.ease, () => {
          s(!0);
        }),
        o
      ) : s(!1);
    }),
    setViewport: (o, r) => n(o.x, o.y, o.zoom, r),
    setTransform: (o, r) => n(o.x, o.y, o.zoom, r),
    getViewport: () => ({
      x: e.viewport.x,
      y: e.viewport.y,
      zoom: e.viewport.zoom
    }),
    getTransform: () => ({
      x: e.viewport.x,
      y: e.viewport.y,
      zoom: e.viewport.zoom
    }),
    fitView: (o = {
      padding: Hi,
      includeHiddenNodes: !1,
      duration: 0
    }) => {
      var r, s;
      const a = [];
      for (const h of e.nodes)
        h.dimensions.width && h.dimensions.height && (o?.includeHiddenNodes || !h.hidden) && (!((r = o.nodes) != null && r.length) || (s = o.nodes) != null && s.length && o.nodes.includes(h.id)) && a.push(h);
      if (!a.length)
        return Promise.resolve(!1);
      const l = nu(a), { x: c, y: u, zoom: d } = zc(
        l,
        e.dimensions.width,
        e.dimensions.height,
        o.minZoom ?? e.minZoom,
        o.maxZoom ?? e.maxZoom,
        o.padding ?? Hi
      );
      return n(c, u, d, o);
    },
    setCenter: (o, r, s) => {
      const a = typeof s?.zoom < "u" ? s.zoom : e.maxZoom, l = e.dimensions.width / 2 - o * a, c = e.dimensions.height / 2 - r * a;
      return n(l, c, a, s);
    },
    fitBounds: (o, r = { padding: Hi }) => {
      const { x: s, y: a, zoom: l } = zc(
        o,
        e.dimensions.width,
        e.dimensions.height,
        e.minZoom,
        e.maxZoom,
        r.padding ?? Hi
      );
      return n(s, a, l, r);
    },
    project: (o) => ni(o, e.viewport, e.snapToGrid, e.snapGrid),
    screenToFlowCoordinate: (o) => {
      if (e.vueFlowRef) {
        const { x: r, y: s } = e.vueFlowRef.getBoundingClientRect(), a = {
          x: o.x - r,
          y: o.y - s
        };
        return ni(a, e.viewport, e.snapToGrid, e.snapGrid);
      }
      return { x: 0, y: 0 };
    },
    flowToScreenCoordinate: (o) => {
      if (e.vueFlowRef) {
        const { x: r, y: s } = e.vueFlowRef.getBoundingClientRect(), a = {
          x: o.x + r,
          y: o.y + s
        };
        return ti(a, e.viewport);
      }
      return { x: 0, y: 0 };
    }
  } : yS);
}
function Ws(e, t = 0, n = mS, i = () => {
}) {
  const o = typeof t == "number" && t > 0;
  return o || i(), o ? e.transition().duration(t).ease(n).on("end", i) : e;
}
function bS(e, t, n) {
  const i = np(!0);
  return i.run(() => {
    const o = () => {
      i.run(() => {
        let b, y, E = !!(n.nodes.value.length || n.edges.value.length);
        b = Zn([e.modelValue, () => {
          var S, $;
          return ($ = (S = e.modelValue) == null ? void 0 : S.value) == null ? void 0 : $.length;
        }], ([S]) => {
          S && Array.isArray(S) && (y?.pause(), n.setElements(S), !y && !E && S.length ? E = !0 : y?.resume());
        }), y = Zn(
          [n.nodes, n.edges, () => n.edges.value.length, () => n.nodes.value.length],
          ([S, $]) => {
            var m;
            (m = e.modelValue) != null && m.value && Array.isArray(e.modelValue.value) && (b?.pause(), e.modelValue.value = [...S, ...$], ze(() => {
              b?.resume();
            }));
          },
          { immediate: E }
        ), er(() => {
          b?.stop(), y?.stop();
        });
      });
    }, r = () => {
      i.run(() => {
        let b, y, E = !!n.nodes.value.length;
        b = Zn([e.nodes, () => {
          var S, $;
          return ($ = (S = e.nodes) == null ? void 0 : S.value) == null ? void 0 : $.length;
        }], ([S]) => {
          S && Array.isArray(S) && (y?.pause(), n.setNodes(S), !y && !E && S.length ? E = !0 : y?.resume());
        }), y = Zn(
          [n.nodes, () => n.nodes.value.length],
          ([S]) => {
            var $;
            ($ = e.nodes) != null && $.value && Array.isArray(e.nodes.value) && (b?.pause(), e.nodes.value = [...S], ze(() => {
              b?.resume();
            }));
          },
          { immediate: E }
        ), er(() => {
          b?.stop(), y?.stop();
        });
      });
    }, s = () => {
      i.run(() => {
        let b, y, E = !!n.edges.value.length;
        b = Zn([e.edges, () => {
          var S, $;
          return ($ = (S = e.edges) == null ? void 0 : S.value) == null ? void 0 : $.length;
        }], ([S]) => {
          S && Array.isArray(S) && (y?.pause(), n.setEdges(S), !y && !E && S.length ? E = !0 : y?.resume());
        }), y = Zn(
          [n.edges, () => n.edges.value.length],
          ([S]) => {
            var $;
            ($ = e.edges) != null && $.value && Array.isArray(e.edges.value) && (b?.pause(), e.edges.value = [...S], ze(() => {
              b?.resume();
            }));
          },
          { immediate: E }
        ), er(() => {
          b?.stop(), y?.stop();
        });
      });
    }, a = () => {
      i.run(() => {
        Ne(
          () => t.maxZoom,
          () => {
            t.maxZoom && et(t.maxZoom) && n.setMaxZoom(t.maxZoom);
          },
          {
            immediate: !0
          }
        );
      });
    }, l = () => {
      i.run(() => {
        Ne(
          () => t.minZoom,
          () => {
            t.minZoom && et(t.minZoom) && n.setMinZoom(t.minZoom);
          },
          { immediate: !0 }
        );
      });
    }, c = () => {
      i.run(() => {
        Ne(
          () => t.translateExtent,
          () => {
            t.translateExtent && et(t.translateExtent) && n.setTranslateExtent(t.translateExtent);
          },
          {
            immediate: !0
          }
        );
      });
    }, u = () => {
      i.run(() => {
        Ne(
          () => t.nodeExtent,
          () => {
            t.nodeExtent && et(t.nodeExtent) && n.setNodeExtent(t.nodeExtent);
          },
          {
            immediate: !0
          }
        );
      });
    }, d = () => {
      i.run(() => {
        Ne(
          () => t.applyDefault,
          () => {
            et(t.applyDefault) && (n.applyDefault.value = t.applyDefault);
          },
          {
            immediate: !0
          }
        );
      });
    }, h = () => {
      i.run(() => {
        const b = async (y) => {
          let E = y;
          typeof t.autoConnect == "function" && (E = await t.autoConnect(y)), E !== !1 && n.addEdges([E]);
        };
        Ne(
          () => t.autoConnect,
          () => {
            et(t.autoConnect) && (n.autoConnect.value = t.autoConnect);
          },
          { immediate: !0 }
        ), Ne(
          n.autoConnect,
          (y, E, S) => {
            y ? n.onConnect(b) : n.hooks.value.connect.off(b), S(() => {
              n.hooks.value.connect.off(b);
            });
          },
          { immediate: !0 }
        );
      });
    }, p = () => {
      const b = [
        "id",
        "modelValue",
        "translateExtent",
        "nodeExtent",
        "edges",
        "nodes",
        "maxZoom",
        "minZoom",
        "applyDefault",
        "autoConnect"
      ];
      for (const y of Object.keys(t)) {
        const E = y;
        if (!b.includes(E)) {
          const S = De(() => t[E]), $ = n[E];
          Dl($) && i.run(() => {
            Ne(
              S,
              (m) => {
                et(m) && ($.value = m);
              },
              { immediate: !0 }
            );
          });
        }
      }
    };
    (() => {
      o(), r(), s(), l(), a(), c(), u(), d(), h(), p();
    })();
  }), () => i.stop();
}
function kS() {
  return {
    edgesChange: Se(),
    nodesChange: Se(),
    nodeDoubleClick: Se(),
    nodeClick: Se(),
    nodeMouseEnter: Se(),
    nodeMouseMove: Se(),
    nodeMouseLeave: Se(),
    nodeContextMenu: Se(),
    nodeDragStart: Se(),
    nodeDrag: Se(),
    nodeDragStop: Se(),
    nodesInitialized: Se(),
    miniMapNodeClick: Se(),
    miniMapNodeDoubleClick: Se(),
    miniMapNodeMouseEnter: Se(),
    miniMapNodeMouseMove: Se(),
    miniMapNodeMouseLeave: Se(),
    connect: Se(),
    connectStart: Se(),
    connectEnd: Se(),
    clickConnectStart: Se(),
    clickConnectEnd: Se(),
    paneReady: Se(),
    init: Se(),
    move: Se(),
    moveStart: Se(),
    moveEnd: Se(),
    selectionDragStart: Se(),
    selectionDrag: Se(),
    selectionDragStop: Se(),
    selectionContextMenu: Se(),
    selectionStart: Se(),
    selectionEnd: Se(),
    viewportChangeStart: Se(),
    viewportChange: Se(),
    viewportChangeEnd: Se(),
    paneScroll: Se(),
    paneClick: Se(),
    paneContextMenu: Se(),
    paneMouseEnter: Se(),
    paneMouseMove: Se(),
    paneMouseLeave: Se(),
    edgeContextMenu: Se(),
    edgeMouseEnter: Se(),
    edgeMouseMove: Se(),
    edgeMouseLeave: Se(),
    edgeDoubleClick: Se(),
    edgeClick: Se(),
    edgeUpdateStart: Se(),
    edgeUpdate: Se(),
    edgeUpdateEnd: Se(),
    updateNodeInternals: Se(),
    error: Se((e) => mi(e.message))
  };
}
function _S(e, t) {
  const n = Wn();
  yw(() => {
    for (const [o, r] of Object.entries(t.value)) {
      const s = (a) => {
        e(o, a);
      };
      r.setEmitter(s), Ko(r.removeEmitter), r.setHasEmitListeners(() => i(o)), Ko(r.removeHasEmitListeners);
    }
  });
  function i(o) {
    var r;
    const s = $S(o);
    return !!((r = n?.vnode.props) == null ? void 0 : r[s]);
  }
}
function $S(e) {
  const [t, ...n] = e.split(":");
  return `on${t.replace(/(?:^|-)(\w)/g, (o, r) => r.toUpperCase())}${n.length ? `:${n.join(":")}` : ""}`;
}
function Mh() {
  return {
    vueFlowRef: null,
    viewportRef: null,
    nodes: [],
    edges: [],
    connectionLookup: /* @__PURE__ */ new Map(),
    nodeTypes: {},
    edgeTypes: {},
    initialized: !1,
    dimensions: {
      width: 0,
      height: 0
    },
    viewport: { x: 0, y: 0, zoom: 1 },
    d3Zoom: null,
    d3Selection: null,
    d3ZoomHandler: null,
    minZoom: 0.5,
    maxZoom: 2,
    translateExtent: [
      [Number.NEGATIVE_INFINITY, Number.NEGATIVE_INFINITY],
      [Number.POSITIVE_INFINITY, Number.POSITIVE_INFINITY]
    ],
    nodeExtent: [
      [Number.NEGATIVE_INFINITY, Number.NEGATIVE_INFINITY],
      [Number.POSITIVE_INFINITY, Number.POSITIVE_INFINITY]
    ],
    selectionMode: tu.Full,
    paneDragging: !1,
    preventScrolling: !0,
    zoomOnScroll: !0,
    zoomOnPinch: !0,
    zoomOnDoubleClick: !0,
    panOnScroll: !1,
    panOnScrollSpeed: 0.5,
    panOnScrollMode: Vo.Free,
    paneClickDistance: 0,
    panOnDrag: !0,
    edgeUpdaterRadius: 10,
    onlyRenderVisibleElements: !1,
    defaultViewport: { x: 0, y: 0, zoom: 1 },
    nodesSelectionActive: !1,
    userSelectionActive: !1,
    userSelectionRect: null,
    defaultMarkerColor: "#b1b1b7",
    connectionLineStyle: {},
    connectionLineType: null,
    connectionLineOptions: {
      type: Tn.Bezier,
      style: {}
    },
    connectionMode: En.Loose,
    connectionStartHandle: null,
    connectionEndHandle: null,
    connectionClickStartHandle: null,
    connectionPosition: { x: Number.NaN, y: Number.NaN },
    connectionRadius: 20,
    connectOnClick: !0,
    connectionStatus: null,
    isValidConnection: null,
    snapGrid: [15, 15],
    snapToGrid: !1,
    edgesUpdatable: !1,
    edgesFocusable: !0,
    nodesFocusable: !0,
    nodesConnectable: !0,
    nodesDraggable: !0,
    nodeDragThreshold: 1,
    elementsSelectable: !0,
    selectNodesOnDrag: !0,
    multiSelectionActive: !1,
    selectionKeyCode: "Shift",
    multiSelectionKeyCode: ii() ? "Meta" : "Control",
    zoomActivationKeyCode: ii() ? "Meta" : "Control",
    deleteKeyCode: "Backspace",
    panActivationKeyCode: "Space",
    hooks: kS(),
    applyDefault: !0,
    autoConnect: !1,
    fitViewOnInit: !1,
    fitViewOnInitDone: !1,
    noDragClassName: "nodrag",
    noWheelClassName: "nowheel",
    noPanClassName: "nopan",
    defaultEdgeOptions: void 0,
    elevateEdgesOnSelect: !1,
    elevateNodesOnSelect: !0,
    autoPanOnNodeDrag: !0,
    autoPanOnConnect: !0,
    autoPanSpeed: 15,
    disableKeyboardA11y: !1,
    ariaLiveMessage: ""
  };
}
const ES = [
  "id",
  "vueFlowRef",
  "viewportRef",
  "initialized",
  "modelValue",
  "nodes",
  "edges",
  "maxZoom",
  "minZoom",
  "translateExtent",
  "hooks",
  "defaultEdgeOptions"
];
function xS(e, t, n) {
  const i = wS(e), o = (B) => {
    const F = B ?? [];
    e.hooks.updateNodeInternals.trigger(F);
  }, r = (B) => zx(B, e.nodes, e.edges), s = (B) => Fx(B, e.nodes, e.edges), a = (B) => On(B, e.edges), l = ({ id: B, type: F, nodeId: O }) => {
    var H;
    const K = B ? `-${F}-${B}` : `-${F}`;
    return Array.from(((H = e.connectionLookup.get(`${O}${K}`)) == null ? void 0 : H.values()) ?? []);
  }, c = (B) => {
    if (B)
      return t.value.get(B);
  }, u = (B) => {
    if (B)
      return n.value.get(B);
  }, d = (B, F, O) => {
    var H, K;
    const pe = [];
    for (const $e of B) {
      const Ie = {
        id: $e.id,
        type: "position",
        dragging: O,
        from: $e.from
      };
      if (F && (Ie.position = $e.position, $e.parentNode)) {
        const ke = c($e.parentNode);
        Ie.position = {
          x: Ie.position.x - (((H = ke?.computedPosition) == null ? void 0 : H.x) ?? 0),
          y: Ie.position.y - (((K = ke?.computedPosition) == null ? void 0 : K.y) ?? 0)
        };
      }
      pe.push(Ie);
    }
    pe?.length && e.hooks.nodesChange.trigger(pe);
  }, h = (B) => {
    if (!e.vueFlowRef)
      return;
    const F = e.vueFlowRef.querySelector(".vue-flow__transformationpane");
    if (!F)
      return;
    const O = window.getComputedStyle(F), { m22: H } = new window.DOMMatrixReadOnly(O.transform), K = [];
    for (const pe of B) {
      const $e = pe, Ie = c($e.id);
      if (Ie) {
        const ke = ts($e.nodeElement);
        if (!!(ke.width && ke.height && (Ie.dimensions.width !== ke.width || Ie.dimensions.height !== ke.height || $e.forceUpdate))) {
          const Pe = $e.nodeElement.getBoundingClientRect();
          Ie.dimensions = ke, Ie.handleBounds.source = Jc("source", $e.nodeElement, Pe, H, Ie.id), Ie.handleBounds.target = Jc("target", $e.nodeElement, Pe, H, Ie.id), K.push({
            id: Ie.id,
            type: "dimensions",
            dimensions: ke
          });
        }
      }
    }
    !e.fitViewOnInitDone && e.fitViewOnInit && i.value.fitView().then(() => {
      e.fitViewOnInitDone = !0;
    }), K.length && e.hooks.nodesChange.trigger(K);
  }, p = (B, F) => {
    const O = /* @__PURE__ */ new Set(), H = /* @__PURE__ */ new Set();
    for (const $e of B)
      Ln($e) ? O.add($e.id) : xn($e) && H.add($e.id);
    const K = wn(t.value, O, !0), pe = wn(n.value, H);
    if (e.multiSelectionActive) {
      for (const $e of O)
        K.push(mn($e, F));
      for (const $e of H)
        pe.push(mn($e, F));
    }
    K.length && e.hooks.nodesChange.trigger(K), pe.length && e.hooks.edgesChange.trigger(pe);
  }, g = (B) => {
    if (e.multiSelectionActive) {
      const F = B.map((O) => mn(O.id, !0));
      e.hooks.nodesChange.trigger(F);
      return;
    }
    e.hooks.nodesChange.trigger(wn(t.value, new Set(B.map((F) => F.id)), !0)), e.hooks.edgesChange.trigger(wn(n.value));
  }, b = (B) => {
    if (e.multiSelectionActive) {
      const F = B.map((O) => mn(O.id, !0));
      e.hooks.edgesChange.trigger(F);
      return;
    }
    e.hooks.edgesChange.trigger(wn(n.value, new Set(B.map((F) => F.id)))), e.hooks.nodesChange.trigger(wn(t.value, /* @__PURE__ */ new Set(), !0));
  }, y = (B) => {
    p(B, !0);
  }, E = (B) => {
    const O = (B || e.nodes).map((H) => (H.selected = !1, mn(H.id, !1)));
    e.hooks.nodesChange.trigger(O);
  }, S = (B) => {
    const O = (B || e.edges).map((H) => (H.selected = !1, mn(H.id, !1)));
    e.hooks.edgesChange.trigger(O);
  }, $ = (B) => {
    if (!B || !B.length)
      return p([], !1);
    const F = B.reduce(
      (O, H) => {
        const K = mn(H.id, !1);
        return Ln(H) ? O.nodes.push(K) : O.edges.push(K), O;
      },
      { nodes: [], edges: [] }
    );
    F.nodes.length && e.hooks.nodesChange.trigger(F.nodes), F.edges.length && e.hooks.edgesChange.trigger(F.edges);
  }, m = (B) => {
    var F;
    (F = e.d3Zoom) == null || F.scaleExtent([B, e.maxZoom]), e.minZoom = B;
  }, N = (B) => {
    var F;
    (F = e.d3Zoom) == null || F.scaleExtent([e.minZoom, B]), e.maxZoom = B;
  }, _ = (B) => {
    var F;
    (F = e.d3Zoom) == null || F.translateExtent(B), e.translateExtent = B;
  }, T = (B) => {
    e.nodeExtent = B, o();
  }, M = (B) => {
    var F;
    (F = e.d3Zoom) == null || F.clickDistance(B);
  }, A = (B) => {
    e.nodesDraggable = B, e.nodesConnectable = B, e.elementsSelectable = B;
  }, D = (B) => {
    const F = B instanceof Function ? B(e.nodes) : B;
    !e.initialized && !F.length || (e.nodes = Qc(F, c, e.hooks.error.trigger));
  }, z = (B) => {
    const F = B instanceof Function ? B(e.edges) : B;
    if (!e.initialized && !F.length)
      return;
    const O = qs(
      F,
      e.isValidConnection,
      c,
      u,
      e.hooks.error.trigger,
      e.defaultEdgeOptions,
      e.nodes,
      e.edges
    );
    Us(e.connectionLookup, n.value, O), e.edges = O;
  }, R = (B) => {
    const F = B instanceof Function ? B([...e.nodes, ...e.edges]) : B;
    !e.initialized && !F.length || (D(F.filter(Ln)), z(F.filter(xn)));
  }, J = (B) => {
    let F = B instanceof Function ? B(e.nodes) : B;
    F = Array.isArray(F) ? F : [F];
    const O = Qc(F, c, e.hooks.error.trigger), H = [];
    for (const K of O)
      H.push(qc(K));
    H.length && e.hooks.nodesChange.trigger(H);
  }, k = (B) => {
    let F = B instanceof Function ? B(e.edges) : B;
    F = Array.isArray(F) ? F : [F];
    const O = qs(
      F,
      e.isValidConnection,
      c,
      u,
      e.hooks.error.trigger,
      e.defaultEdgeOptions,
      e.nodes,
      e.edges
    ), H = [];
    for (const K of O)
      H.push(qc(K));
    H.length && e.hooks.edgesChange.trigger(H);
  }, I = (B, F = !0, O = !1) => {
    const H = B instanceof Function ? B(e.nodes) : B, K = Array.isArray(H) ? H : [H], pe = [], $e = [];
    function Ie(Me) {
      const Pe = a(Me);
      for (const Ve of Pe)
        (!et(Ve.deletable) || Ve.deletable) && $e.push(jc(Ve.id, Ve.source, Ve.target, Ve.sourceHandle, Ve.targetHandle));
    }
    function ke(Me) {
      const Pe = [];
      for (const Ve of e.nodes)
        Ve.parentNode === Me && Pe.push(Ve);
      if (Pe.length) {
        for (const Ve of Pe)
          pe.push(Wc(Ve.id));
        F && Ie(Pe);
        for (const Ve of Pe)
          ke(Ve.id);
      }
    }
    for (const Me of K) {
      const Pe = typeof Me == "string" ? c(Me) : Me;
      Pe && (et(Pe.deletable) && !Pe.deletable || (pe.push(Wc(Pe.id)), F && Ie([Pe]), O && ke(Pe.id)));
    }
    $e.length && e.hooks.edgesChange.trigger($e), pe.length && e.hooks.nodesChange.trigger(pe);
  }, x = (B) => {
    const F = B instanceof Function ? B(e.edges) : B, O = Array.isArray(F) ? F : [F], H = [];
    for (const K of O) {
      const pe = typeof K == "string" ? u(K) : K;
      pe && (et(pe.deletable) && !pe.deletable || H.push(
        jc(
          typeof K == "string" ? K : K.id,
          pe.source,
          pe.target,
          pe.sourceHandle,
          pe.targetHandle
        )
      ));
    }
    e.hooks.edgesChange.trigger(H);
  }, P = (B, F, O = !0) => {
    const H = u(B.id);
    if (!H)
      return !1;
    const K = e.edges.indexOf(H), pe = uS(B, F, H, O, e.hooks.error.trigger);
    if (pe) {
      const [$e] = qs(
        [pe],
        e.isValidConnection,
        c,
        u,
        e.hooks.error.trigger,
        e.defaultEdgeOptions,
        e.nodes,
        e.edges
      );
      return e.edges = e.edges.map((Ie, ke) => ke === K ? $e : Ie), Us(e.connectionLookup, n.value, [$e]), $e;
    }
    return !1;
  }, L = (B, F, O = { replace: !1 }) => {
    const H = u(B);
    if (!H)
      return;
    const K = typeof F == "function" ? F(H) : F;
    H.data = O.replace ? K : { ...H.data, ...K };
  }, U = (B) => Uc(B, e.nodes), te = (B) => {
    const F = Uc(B, e.edges);
    return Us(e.connectionLookup, n.value, F), F;
  }, Q = (B, F, O = { replace: !1 }) => {
    const H = c(B);
    if (!H)
      return;
    const K = typeof F == "function" ? F(H) : F;
    O.replace ? e.nodes.splice(e.nodes.indexOf(H), 1, K) : Object.assign(H, K);
  }, le = (B, F, O = { replace: !1 }) => {
    const H = c(B);
    if (!H)
      return;
    const K = typeof F == "function" ? F(H) : F;
    H.data = O.replace ? K : { ...H.data, ...K };
  }, Z = (B, F, O = !1) => {
    O ? e.connectionClickStartHandle = B : e.connectionStartHandle = B, e.connectionEndHandle = null, e.connectionStatus = null, F && (e.connectionPosition = F);
  }, ie = (B, F = null, O = null) => {
    e.connectionStartHandle && (e.connectionPosition = B, e.connectionEndHandle = F, e.connectionStatus = O);
  }, ne = (B, F) => {
    e.connectionPosition = { x: Number.NaN, y: Number.NaN }, e.connectionEndHandle = null, e.connectionStatus = null, F ? e.connectionClickStartHandle = null : e.connectionStartHandle = null;
  }, ee = (B) => {
    const F = Bx(B), O = F ? null : Ao(B) ? B : c(B.id);
    return !F && !O ? [null, null, F] : [F ? B : Cr(O), O, F];
  }, X = (B, F = !0, O = e.nodes) => {
    const [H, K, pe] = ee(B);
    if (!H)
      return [];
    const $e = [];
    for (const Ie of O || e.nodes) {
      if (!pe && (Ie.id === K.id || !Ie.computedPosition))
        continue;
      const ke = Cr(Ie), Me = Nr(ke, H);
      (F && Me > 0 || Me >= ke.width * ke.height || Me >= Number(H.width) * Number(H.height)) && $e.push(Ie);
    }
    return $e;
  }, q = (B, F, O = !0) => {
    const [H] = ee(B);
    if (!H)
      return !1;
    const K = Nr(H, F);
    return O && K > 0 || K >= Number(H.width) * Number(H.height);
  }, ce = (B) => {
    const { viewport: F, dimensions: O, d3Zoom: H, d3Selection: K, translateExtent: pe } = e;
    if (!H || !K || !B.x && !B.y)
      return !1;
    const $e = co.translate(F.x + B.x, F.y + B.y).scale(F.zoom), Ie = [
      [0, 0],
      [O.width, O.height]
    ], ke = H.constrain()($e, Ie, pe), Me = e.viewport.x !== ke.x || e.viewport.y !== ke.y || e.viewport.zoom !== ke.k;
    return H.transform(K, ke), Me;
  }, be = (B) => {
    const F = B instanceof Function ? B(e) : B, O = [
      "d3Zoom",
      "d3Selection",
      "d3ZoomHandler",
      "viewportRef",
      "vueFlowRef",
      "dimensions",
      "hooks"
    ];
    et(F.defaultEdgeOptions) && (e.defaultEdgeOptions = F.defaultEdgeOptions);
    const H = F.modelValue || F.nodes || F.edges ? [] : void 0;
    H && (F.modelValue && H.push(...F.modelValue), F.nodes && H.push(...F.nodes), F.edges && H.push(...F.edges), R(H));
    const K = () => {
      et(F.maxZoom) && N(F.maxZoom), et(F.minZoom) && m(F.minZoom), et(F.translateExtent) && _(F.translateExtent);
    };
    for (const pe of Object.keys(F)) {
      const $e = pe, Ie = F[$e];
      ![...ES, ...O].includes($e) && et(Ie) && (e[$e] = Ie);
    }
    el(() => e.d3Zoom).not.toBeNull().then(K), e.initialized || (e.initialized = !0);
  };
  return {
    updateNodePositions: d,
    updateNodeDimensions: h,
    setElements: R,
    setNodes: D,
    setEdges: z,
    addNodes: J,
    addEdges: k,
    removeNodes: I,
    removeEdges: x,
    findNode: c,
    findEdge: u,
    updateEdge: P,
    updateEdgeData: L,
    updateNode: Q,
    updateNodeData: le,
    applyEdgeChanges: te,
    applyNodeChanges: U,
    addSelectedElements: y,
    addSelectedNodes: g,
    addSelectedEdges: b,
    setMinZoom: m,
    setMaxZoom: N,
    setTranslateExtent: _,
    setNodeExtent: T,
    setPaneClickDistance: M,
    removeSelectedElements: $,
    removeSelectedNodes: E,
    removeSelectedEdges: S,
    startConnection: Z,
    updateConnection: ie,
    endConnection: ne,
    setInteractive: A,
    setState: be,
    getIntersectingNodes: X,
    getIncomers: r,
    getOutgoers: s,
    getConnectedEdges: a,
    getHandleConnections: l,
    isNodeIntersecting: q,
    panBy: ce,
    fitView: (B) => i.value.fitView(B),
    zoomIn: (B) => i.value.zoomIn(B),
    zoomOut: (B) => i.value.zoomOut(B),
    zoomTo: (B, F) => i.value.zoomTo(B, F),
    setViewport: (B, F) => i.value.setViewport(B, F),
    setTransform: (B, F) => i.value.setTransform(B, F),
    getViewport: () => i.value.getViewport(),
    getTransform: () => i.value.getTransform(),
    setCenter: (B, F, O) => i.value.setCenter(B, F, O),
    fitBounds: (B, F) => i.value.fitBounds(B, F),
    project: (B) => i.value.project(B),
    screenToFlowCoordinate: (B) => i.value.screenToFlowCoordinate(B),
    flowToScreenCoordinate: (B) => i.value.flowToScreenCoordinate(B),
    toObject: () => {
      const B = [], F = [];
      for (const O of e.nodes) {
        const {
          computedPosition: H,
          handleBounds: K,
          selected: pe,
          dimensions: $e,
          isParent: Ie,
          resizing: ke,
          dragging: Me,
          events: Pe,
          ...Ve
        } = O;
        B.push(Ve);
      }
      for (const O of e.edges) {
        const { selected: H, sourceNode: K, targetNode: pe, events: $e, ...Ie } = O;
        F.push(Ie);
      }
      return JSON.parse(
        JSON.stringify({
          nodes: B,
          edges: F,
          position: [e.viewport.x, e.viewport.y],
          zoom: e.viewport.zoom,
          viewport: e.viewport
        })
      );
    },
    fromObject: (B) => new Promise((F) => {
      const { nodes: O, edges: H, position: K, zoom: pe, viewport: $e } = B;
      O && D(O), H && z(H);
      const [Ie, ke] = $e?.x && $e?.y ? [$e.x, $e.y] : K ?? [null, null];
      if (Ie && ke) {
        const Me = $e?.zoom || pe || e.viewport.zoom;
        return el(() => i.value.viewportInitialized).toBe(!0).then(() => {
          i.value.setViewport({
            x: Ie,
            y: ke,
            zoom: Me
          }).then(() => {
            F(!0);
          });
        });
      } else
        F(!0);
    }),
    updateNodeInternals: o,
    viewportHelper: i,
    $reset: () => {
      const B = Mh();
      if (e.edges = [], e.nodes = [], e.d3Zoom && e.d3Selection) {
        const F = co.translate(B.defaultViewport.x ?? 0, B.defaultViewport.y ?? 0).scale(un(B.defaultViewport.zoom ?? 1, B.minZoom, B.maxZoom)), O = e.viewportRef.getBoundingClientRect(), H = [
          [0, 0],
          [O.width, O.height]
        ], K = e.d3Zoom.constrain()(F, H, B.translateExtent);
        e.d3Zoom.transform(e.d3Selection, K);
      }
      be(B);
    },
    $destroy: () => {
    }
  };
}
const SS = ["data-id", "data-handleid", "data-nodeid", "data-handlepos"], CS = {
  name: "Handle",
  compatConfig: { MODE: 3 }
}, Bn = /* @__PURE__ */ Ce({
  ...CS,
  props: {
    id: { default: null },
    type: {},
    position: { default: () => Ee.Top },
    isValidConnection: { type: Function },
    connectable: { type: [Boolean, Number, String, Function], default: void 0 },
    connectableStart: { type: Boolean, default: !0 },
    connectableEnd: { type: Boolean, default: !0 }
  },
  setup(e, { expose: t }) {
    const n = vw(e, ["position", "connectable", "connectableStart", "connectableEnd", "id"]), i = De(() => n.type ?? "source"), o = De(() => n.isValidConnection ?? null), {
      id: r,
      connectionStartHandle: s,
      connectionClickStartHandle: a,
      connectionEndHandle: l,
      vueFlowRef: c,
      nodesConnectable: u,
      noDragClassName: d,
      noPanClassName: h
    } = Ue(), { id: p, node: g, nodeEl: b, connectedEdges: y } = Nh(), E = G(), S = De(() => typeof e.connectableStart < "u" ? e.connectableStart : !0), $ = De(() => typeof e.connectableEnd < "u" ? e.connectableEnd : !0), m = De(
      () => {
        var z, R, J, k, I, x;
        return ((z = s.value) == null ? void 0 : z.nodeId) === p && ((R = s.value) == null ? void 0 : R.id) === e.id && ((J = s.value) == null ? void 0 : J.type) === i.value || ((k = l.value) == null ? void 0 : k.nodeId) === p && ((I = l.value) == null ? void 0 : I.id) === e.id && ((x = l.value) == null ? void 0 : x.type) === i.value;
      }
    ), N = De(
      () => {
        var z, R, J;
        return ((z = a.value) == null ? void 0 : z.nodeId) === p && ((R = a.value) == null ? void 0 : R.id) === e.id && ((J = a.value) == null ? void 0 : J.type) === i.value;
      }
    ), { handlePointerDown: _, handleClick: T } = Ch({
      nodeId: p,
      handleId: e.id,
      isValidConnection: o,
      type: i
    }), M = W(() => typeof e.connectable == "string" && e.connectable === "single" ? !y.value.some((z) => {
      const R = z[`${i.value}Handle`];
      return z[i.value] !== p ? !1 : R ? R === e.id : !0;
    }) : typeof e.connectable == "number" ? y.value.filter((z) => {
      const R = z[`${i.value}Handle`];
      return z[i.value] !== p ? !1 : R ? R === e.id : !0;
    }).length < e.connectable : typeof e.connectable == "function" ? e.connectable(g, y.value) : et(e.connectable) ? e.connectable : u.value);
    je(() => {
      var z;
      if (!g.dimensions.width || !g.dimensions.height)
        return;
      const R = (z = g.handleBounds[i.value]) == null ? void 0 : z.find((U) => U.id === e.id);
      if (!c.value || R)
        return;
      const J = c.value.querySelector(".vue-flow__transformationpane");
      if (!b.value || !E.value || !J || !e.id)
        return;
      const k = b.value.getBoundingClientRect(), I = E.value.getBoundingClientRect(), x = window.getComputedStyle(J), { m22: P } = new window.DOMMatrixReadOnly(x.transform), L = {
        id: e.id,
        position: e.position,
        x: (I.left - k.left) / P,
        y: (I.top - k.top) / P,
        type: i.value,
        nodeId: p,
        ...ts(E.value)
      };
      g.handleBounds[i.value] = [...g.handleBounds[i.value] ?? [], L];
    });
    function A(z) {
      const R = iu(z);
      M.value && S.value && (R && z.button === 0 || !R) && _(z);
    }
    function D(z) {
      !p || !a.value && !S.value || M.value && T(z);
    }
    return t({
      handleClick: T,
      handlePointerDown: _,
      onClick: D,
      onPointerDown: A
    }), (z, R) => (w(), C("div", {
      ref_key: "handle",
      ref: E,
      "data-id": `${f(r)}-${f(p)}-${e.id}-${i.value}`,
      "data-handleid": e.id,
      "data-nodeid": f(p),
      "data-handlepos": z.position,
      class: _e(["vue-flow__handle", [
        `vue-flow__handle-${z.position}`,
        `vue-flow__handle-${e.id}`,
        f(d),
        f(h),
        i.value,
        {
          connectable: M.value,
          connecting: N.value,
          connectablestart: S.value,
          connectableend: $.value,
          connectionindicator: M.value && (S.value && !m.value || $.value && m.value)
        }
      ]]),
      onMousedown: A,
      onTouchstartPassive: A,
      onClick: D
    }, [
      Ye(z.$slots, "default", { id: z.id })
    ], 42, SS));
  }
}), is = function({
  sourcePosition: e = Ee.Bottom,
  targetPosition: t = Ee.Top,
  label: n,
  connectable: i = !0,
  isValidTargetPos: o,
  isValidSourcePos: r,
  data: s
}) {
  const a = s.label ?? n;
  return [
    qe(Bn, { type: "target", position: t, connectable: i, isValidConnection: o }),
    typeof a != "string" && a ? qe(a) : qe(de, [a]),
    qe(Bn, { type: "source", position: e, connectable: i, isValidConnection: r })
  ];
};
is.props = ["sourcePosition", "targetPosition", "label", "isValidTargetPos", "isValidSourcePos", "connectable", "data"];
is.inheritAttrs = !1;
is.compatConfig = { MODE: 3 };
const NS = is, rs = function({
  targetPosition: e = Ee.Top,
  label: t,
  connectable: n = !0,
  isValidTargetPos: i,
  data: o
}) {
  const r = o.label ?? t;
  return [
    qe(Bn, { type: "target", position: e, connectable: n, isValidConnection: i }),
    typeof r != "string" && r ? qe(r) : qe(de, [r])
  ];
};
rs.props = ["targetPosition", "label", "isValidTargetPos", "connectable", "data"];
rs.inheritAttrs = !1;
rs.compatConfig = { MODE: 3 };
const IS = rs, ss = function({
  sourcePosition: e = Ee.Bottom,
  label: t,
  connectable: n = !0,
  isValidSourcePos: i,
  data: o
}) {
  const r = o.label ?? t;
  return [
    typeof r != "string" && r ? qe(r) : qe(de, [r]),
    qe(Bn, { type: "source", position: e, connectable: n, isValidConnection: i })
  ];
};
ss.props = ["sourcePosition", "label", "isValidSourcePos", "connectable", "data"];
ss.inheritAttrs = !1;
ss.compatConfig = { MODE: 3 };
const MS = ss, TS = ["transform"], OS = ["width", "height", "x", "y", "rx", "ry"], AS = ["y"], RS = {
  name: "EdgeText",
  compatConfig: { MODE: 3 }
}, DS = /* @__PURE__ */ Ce({
  ...RS,
  props: {
    x: {},
    y: {},
    label: {},
    labelStyle: { default: () => ({}) },
    labelShowBg: { type: Boolean, default: !0 },
    labelBgStyle: { default: () => ({}) },
    labelBgPadding: { default: () => [2, 4] },
    labelBgBorderRadius: { default: 2 }
  },
  setup(e) {
    const t = G({ x: 0, y: 0, width: 0, height: 0 }), n = G(null), i = W(() => `translate(${e.x - t.value.width / 2} ${e.y - t.value.height / 2})`);
    je(o), Ne([() => e.x, () => e.y, n, () => e.label], o);
    function o() {
      if (!n.value)
        return;
      const r = n.value.getBBox();
      (r.width !== t.value.width || r.height !== t.value.height) && (t.value = r);
    }
    return (r, s) => (w(), C("g", {
      transform: i.value,
      class: "vue-flow__edge-textwrapper"
    }, [
      r.labelShowBg ? (w(), C("rect", {
        key: 0,
        class: "vue-flow__edge-textbg",
        width: `${t.value.width + 2 * r.labelBgPadding[0]}px`,
        height: `${t.value.height + 2 * r.labelBgPadding[1]}px`,
        x: -r.labelBgPadding[0],
        y: -r.labelBgPadding[1],
        style: Ge(r.labelBgStyle),
        rx: r.labelBgBorderRadius,
        ry: r.labelBgBorderRadius
      }, null, 12, OS)) : Y("", !0),
      v("text", Ho(r.$attrs, {
        ref_key: "el",
        ref: n,
        class: "vue-flow__edge-text",
        y: t.value.height / 2,
        dy: "0.3em",
        style: r.labelStyle
      }), [
        Ye(r.$slots, "default", {}, () => [
          typeof r.label != "string" ? (w(), ue(kn(r.label), { key: 0 })) : (w(), C(de, { key: 1 }, [
            me(j(r.label), 1)
          ], 64))
        ])
      ], 16, AS)
    ], 8, TS));
  }
}), PS = ["id", "d", "marker-end", "marker-start"], LS = ["d", "stroke-width"], BS = {
  name: "BaseEdge",
  inheritAttrs: !1,
  compatConfig: { MODE: 3 }
}, yi = /* @__PURE__ */ Ce({
  ...BS,
  props: {
    id: {},
    labelX: {},
    labelY: {},
    path: {},
    label: {},
    markerStart: {},
    markerEnd: {},
    interactionWidth: { default: 20 },
    labelStyle: {},
    labelShowBg: { type: Boolean },
    labelBgStyle: {},
    labelBgPadding: {},
    labelBgBorderRadius: {}
  },
  setup(e, { expose: t }) {
    const n = G(null), i = G(null), o = G(null), r = Al();
    return t({
      pathEl: n,
      interactionEl: i,
      labelEl: o
    }), (s, a) => (w(), C(de, null, [
      v("path", Ho(f(r), {
        id: s.id,
        ref_key: "pathEl",
        ref: n,
        d: s.path,
        class: "vue-flow__edge-path",
        "marker-end": s.markerEnd,
        "marker-start": s.markerStart
      }), null, 16, PS),
      s.interactionWidth ? (w(), C("path", {
        key: 0,
        ref_key: "interactionEl",
        ref: i,
        fill: "none",
        d: s.path,
        "stroke-width": s.interactionWidth,
        "stroke-opacity": 0,
        class: "vue-flow__edge-interaction"
      }, null, 8, LS)) : Y("", !0),
      s.label && s.labelX && s.labelY ? (w(), ue(DS, {
        key: 1,
        ref_key: "labelEl",
        ref: o,
        x: s.labelX,
        y: s.labelY,
        label: s.label,
        "label-show-bg": s.labelShowBg,
        "label-bg-style": s.labelBgStyle,
        "label-bg-padding": s.labelBgPadding,
        "label-bg-border-radius": s.labelBgBorderRadius,
        "label-style": s.labelStyle
      }, null, 8, ["x", "y", "label", "label-show-bg", "label-bg-style", "label-bg-padding", "label-bg-border-radius", "label-style"])) : Y("", !0)
    ], 64));
  }
});
function Th({
  sourceX: e,
  sourceY: t,
  targetX: n,
  targetY: i
}) {
  const o = Math.abs(n - e) / 2, r = n < e ? n + o : n - o, s = Math.abs(i - t) / 2, a = i < t ? i + s : i - s;
  return [r, a, o, s];
}
function Oh({
  sourceX: e,
  sourceY: t,
  targetX: n,
  targetY: i,
  sourceControlX: o,
  sourceControlY: r,
  targetControlX: s,
  targetControlY: a
}) {
  const l = e * 0.125 + o * 0.375 + s * 0.375 + n * 0.125, c = t * 0.125 + r * 0.375 + a * 0.375 + i * 0.125, u = Math.abs(l - e), d = Math.abs(c - t);
  return [l, c, u, d];
}
function Ui(e, t) {
  return e >= 0 ? 0.5 * e : t * 25 * Math.sqrt(-e);
}
function od({ pos: e, x1: t, y1: n, x2: i, y2: o, c: r }) {
  let s, a;
  switch (e) {
    case Ee.Left:
      s = t - Ui(t - i, r), a = n;
      break;
    case Ee.Right:
      s = t + Ui(i - t, r), a = n;
      break;
    case Ee.Top:
      s = t, a = n - Ui(n - o, r);
      break;
    case Ee.Bottom:
      s = t, a = n + Ui(o - n, r);
      break;
  }
  return [s, a];
}
function as(e) {
  const {
    sourceX: t,
    sourceY: n,
    sourcePosition: i = Ee.Bottom,
    targetX: o,
    targetY: r,
    targetPosition: s = Ee.Top,
    curvature: a = 0.25
  } = e, [l, c] = od({
    pos: i,
    x1: t,
    y1: n,
    x2: o,
    y2: r,
    c: a
  }), [u, d] = od({
    pos: s,
    x1: o,
    y1: r,
    x2: t,
    y2: n,
    c: a
  }), [h, p, g, b] = Oh({
    sourceX: t,
    sourceY: n,
    targetX: o,
    targetY: r,
    sourceControlX: l,
    sourceControlY: c,
    targetControlX: u,
    targetControlY: d
  });
  return [
    `M${t},${n} C${l},${c} ${u},${d} ${o},${r}`,
    h,
    p,
    g,
    b
  ];
}
function id({ pos: e, x1: t, y1: n, x2: i, y2: o }) {
  let r, s;
  switch (e) {
    case Ee.Left:
    case Ee.Right:
      r = 0.5 * (t + i), s = n;
      break;
    case Ee.Top:
    case Ee.Bottom:
      r = t, s = 0.5 * (n + o);
      break;
  }
  return [r, s];
}
function Ah(e) {
  const {
    sourceX: t,
    sourceY: n,
    sourcePosition: i = Ee.Bottom,
    targetX: o,
    targetY: r,
    targetPosition: s = Ee.Top
  } = e, [a, l] = id({
    pos: i,
    x1: t,
    y1: n,
    x2: o,
    y2: r
  }), [c, u] = id({
    pos: s,
    x1: o,
    y1: r,
    x2: t,
    y2: n
  }), [d, h, p, g] = Oh({
    sourceX: t,
    sourceY: n,
    targetX: o,
    targetY: r,
    sourceControlX: a,
    sourceControlY: l,
    targetControlX: c,
    targetControlY: u
  });
  return [
    `M${t},${n} C${a},${l} ${c},${u} ${o},${r}`,
    d,
    h,
    p,
    g
  ];
}
const rd = {
  [Ee.Left]: { x: -1, y: 0 },
  [Ee.Right]: { x: 1, y: 0 },
  [Ee.Top]: { x: 0, y: -1 },
  [Ee.Bottom]: { x: 0, y: 1 }
};
function VS({
  source: e,
  sourcePosition: t = Ee.Bottom,
  target: n
}) {
  return t === Ee.Left || t === Ee.Right ? e.x < n.x ? { x: 1, y: 0 } : { x: -1, y: 0 } : e.y < n.y ? { x: 0, y: 1 } : { x: 0, y: -1 };
}
function sd(e, t) {
  return Math.sqrt((t.x - e.x) ** 2 + (t.y - e.y) ** 2);
}
function FS({
  source: e,
  sourcePosition: t = Ee.Bottom,
  target: n,
  targetPosition: i = Ee.Top,
  center: o,
  offset: r
}) {
  const s = rd[t], a = rd[i], l = { x: e.x + s.x * r, y: e.y + s.y * r }, c = { x: n.x + a.x * r, y: n.y + a.y * r }, u = VS({
    source: l,
    sourcePosition: t,
    target: c
  }), d = u.x !== 0 ? "x" : "y", h = u[d];
  let p, g, b;
  const y = { x: 0, y: 0 }, E = { x: 0, y: 0 }, [S, $, m, N] = Th({
    sourceX: e.x,
    sourceY: e.y,
    targetX: n.x,
    targetY: n.y
  });
  if (s[d] * a[d] === -1) {
    g = o.x ?? S, b = o.y ?? $;
    const T = [
      { x: g, y: l.y },
      { x: g, y: c.y }
    ], M = [
      { x: l.x, y: b },
      { x: c.x, y: b }
    ];
    s[d] === h ? p = d === "x" ? T : M : p = d === "x" ? M : T;
  } else {
    const T = [{ x: l.x, y: c.y }], M = [{ x: c.x, y: l.y }];
    if (d === "x" ? p = s.x === h ? M : T : p = s.y === h ? T : M, t === i) {
      const J = Math.abs(e[d] - n[d]);
      if (J <= r) {
        const k = Math.min(r - 1, r - J);
        s[d] === h ? y[d] = (l[d] > e[d] ? -1 : 1) * k : E[d] = (c[d] > n[d] ? -1 : 1) * k;
      }
    }
    if (t !== i) {
      const J = d === "x" ? "y" : "x", k = s[d] === a[J], I = l[J] > c[J], x = l[J] < c[J];
      (s[d] === 1 && (!k && I || k && x) || s[d] !== 1 && (!k && x || k && I)) && (p = d === "x" ? T : M);
    }
    const A = { x: l.x + y.x, y: l.y + y.y }, D = { x: c.x + E.x, y: c.y + E.y }, z = Math.max(Math.abs(A.x - p[0].x), Math.abs(D.x - p[0].x)), R = Math.max(Math.abs(A.y - p[0].y), Math.abs(D.y - p[0].y));
    z >= R ? (g = (A.x + D.x) / 2, b = p[0].y) : (g = p[0].x, b = (A.y + D.y) / 2);
  }
  return [[
    e,
    { x: l.x + y.x, y: l.y + y.y },
    ...p,
    { x: c.x + E.x, y: c.y + E.y },
    n
  ], g, b, m, N];
}
function zS(e, t, n, i) {
  const o = Math.min(sd(e, t) / 2, sd(t, n) / 2, i), { x: r, y: s } = t;
  if (e.x === r && r === n.x || e.y === s && s === n.y)
    return `L${r} ${s}`;
  if (e.y === s) {
    const c = e.x < n.x ? -1 : 1, u = e.y < n.y ? 1 : -1;
    return `L ${r + o * c},${s}Q ${r},${s} ${r},${s + o * u}`;
  }
  const a = e.x < n.x ? 1 : -1, l = e.y < n.y ? -1 : 1;
  return `L ${r},${s + o * l}Q ${r},${s} ${r + o * a},${s}`;
}
function pl(e) {
  const {
    sourceX: t,
    sourceY: n,
    sourcePosition: i = Ee.Bottom,
    targetX: o,
    targetY: r,
    targetPosition: s = Ee.Top,
    borderRadius: a = 5,
    centerX: l,
    centerY: c,
    offset: u = 20
  } = e, [d, h, p, g, b] = FS({
    source: { x: t, y: n },
    sourcePosition: i,
    target: { x: o, y: r },
    targetPosition: s,
    center: { x: l, y: c },
    offset: u
  });
  return [d.reduce((E, S, $) => {
    let m;
    return $ > 0 && $ < d.length - 1 ? m = zS(d[$ - 1], S, d[$ + 1], a) : m = `${$ === 0 ? "M" : "L"}${S.x} ${S.y}`, E += m, E;
  }, ""), h, p, g, b];
}
function HS(e) {
  const { sourceX: t, sourceY: n, targetX: i, targetY: o } = e, [r, s, a, l] = Th({
    sourceX: t,
    sourceY: n,
    targetX: i,
    targetY: o
  });
  return [`M ${t},${n}L ${i},${o}`, r, s, a, l];
}
const US = Ce({
  name: "StraightEdge",
  props: [
    "label",
    "labelStyle",
    "labelShowBg",
    "labelBgStyle",
    "labelBgPadding",
    "labelBgBorderRadius",
    "sourceY",
    "sourceX",
    "targetX",
    "targetY",
    "markerEnd",
    "markerStart",
    "interactionWidth"
  ],
  compatConfig: { MODE: 3 },
  setup(e, { attrs: t }) {
    return () => {
      const [n, i, o] = HS(e);
      return qe(yi, {
        path: n,
        labelX: i,
        labelY: o,
        ...t,
        ...e
      });
    };
  }
}), qS = US, WS = Ce({
  name: "SmoothStepEdge",
  props: [
    "sourcePosition",
    "targetPosition",
    "label",
    "labelStyle",
    "labelShowBg",
    "labelBgStyle",
    "labelBgPadding",
    "labelBgBorderRadius",
    "sourceY",
    "sourceX",
    "targetX",
    "targetY",
    "borderRadius",
    "markerEnd",
    "markerStart",
    "interactionWidth",
    "offset"
  ],
  compatConfig: { MODE: 3 },
  setup(e, { attrs: t }) {
    return () => {
      const [n, i, o] = pl({
        ...e,
        sourcePosition: e.sourcePosition ?? Ee.Bottom,
        targetPosition: e.targetPosition ?? Ee.Top
      });
      return qe(yi, {
        path: n,
        labelX: i,
        labelY: o,
        ...t,
        ...e
      });
    };
  }
}), Rh = WS, jS = Ce({
  name: "StepEdge",
  props: [
    "sourcePosition",
    "targetPosition",
    "label",
    "labelStyle",
    "labelShowBg",
    "labelBgStyle",
    "labelBgPadding",
    "labelBgBorderRadius",
    "sourceY",
    "sourceX",
    "targetX",
    "targetY",
    "markerEnd",
    "markerStart",
    "interactionWidth"
  ],
  setup(e, { attrs: t }) {
    return () => qe(Rh, { ...e, ...t, borderRadius: 0 });
  }
}), GS = jS, YS = Ce({
  name: "BezierEdge",
  props: [
    "sourcePosition",
    "targetPosition",
    "label",
    "labelStyle",
    "labelShowBg",
    "labelBgStyle",
    "labelBgPadding",
    "labelBgBorderRadius",
    "sourceY",
    "sourceX",
    "targetX",
    "targetY",
    "curvature",
    "markerEnd",
    "markerStart",
    "interactionWidth"
  ],
  compatConfig: { MODE: 3 },
  setup(e, { attrs: t }) {
    return () => {
      const [n, i, o] = as({
        ...e,
        sourcePosition: e.sourcePosition ?? Ee.Bottom,
        targetPosition: e.targetPosition ?? Ee.Top
      });
      return qe(yi, {
        path: n,
        labelX: i,
        labelY: o,
        ...t,
        ...e
      });
    };
  }
}), XS = YS, KS = Ce({
  name: "SimpleBezierEdge",
  props: [
    "sourcePosition",
    "targetPosition",
    "label",
    "labelStyle",
    "labelShowBg",
    "labelBgStyle",
    "labelBgPadding",
    "labelBgBorderRadius",
    "sourceY",
    "sourceX",
    "targetX",
    "targetY",
    "markerEnd",
    "markerStart",
    "interactionWidth"
  ],
  compatConfig: { MODE: 3 },
  setup(e, { attrs: t }) {
    return () => {
      const [n, i, o] = Ah({
        ...e,
        sourcePosition: e.sourcePosition ?? Ee.Bottom,
        targetPosition: e.targetPosition ?? Ee.Top
      });
      return qe(yi, {
        path: n,
        labelX: i,
        labelY: o,
        ...t,
        ...e
      });
    };
  }
}), ZS = KS, JS = {
  input: MS,
  default: NS,
  output: IS
}, QS = {
  default: XS,
  straight: qS,
  step: GS,
  smoothstep: Rh,
  simplebezier: ZS
};
function eC(e, t, n) {
  const i = W(() => (b) => t.value.get(b)), o = W(() => (b) => n.value.get(b)), r = W(() => {
    const b = {
      ...QS,
      ...e.edgeTypes
    }, y = Object.keys(b);
    for (const E of e.edges)
      E.type && !y.includes(E.type) && (b[E.type] = E.type);
    return b;
  }), s = W(() => {
    const b = {
      ...JS,
      ...e.nodeTypes
    }, y = Object.keys(b);
    for (const E of e.nodes)
      E.type && !y.includes(E.type) && (b[E.type] = E.type);
    return b;
  }), a = W(() => e.onlyRenderVisibleElements ? mh(
    e.nodes,
    {
      x: 0,
      y: 0,
      width: e.dimensions.width,
      height: e.dimensions.height
    },
    e.viewport,
    !0
  ) : e.nodes), l = W(() => {
    if (e.onlyRenderVisibleElements) {
      const b = [];
      for (const y of e.edges) {
        const E = t.value.get(y.source), S = t.value.get(y.target);
        Zx({
          sourcePos: E.computedPosition || { x: 0, y: 0 },
          targetPos: S.computedPosition || { x: 0, y: 0 },
          sourceWidth: E.dimensions.width,
          sourceHeight: E.dimensions.height,
          targetWidth: S.dimensions.width,
          targetHeight: S.dimensions.height,
          width: e.dimensions.width,
          height: e.dimensions.height,
          viewport: e.viewport
        }) && b.push(y);
      }
      return b;
    }
    return e.edges;
  }), c = W(() => [...a.value, ...l.value]), u = W(() => {
    const b = [];
    for (const y of e.nodes)
      y.selected && b.push(y);
    return b;
  }), d = W(() => {
    const b = [];
    for (const y of e.edges)
      y.selected && b.push(y);
    return b;
  }), h = W(() => [
    ...u.value,
    ...d.value
  ]), p = W(() => {
    const b = [];
    for (const y of e.nodes)
      y.dimensions.width && y.dimensions.height && y.handleBounds !== void 0 && b.push(y);
    return b;
  }), g = W(
    () => a.value.length > 0 && p.value.length === a.value.length
  );
  return {
    getNode: i,
    getEdge: o,
    getElements: c,
    getEdgeTypes: r,
    getNodeTypes: s,
    getEdges: l,
    getNodes: a,
    getSelectedElements: h,
    getSelectedNodes: u,
    getSelectedEdges: d,
    getNodesInitialized: p,
    areNodesInitialized: g
  };
}
class An {
  constructor() {
    this.currentId = 0, this.flows = /* @__PURE__ */ new Map();
  }
  static getInstance() {
    var t;
    const n = (t = Wn()) == null ? void 0 : t.appContext.app, i = n?.config.globalProperties.$vueFlowStorage ?? An.instance;
    return An.instance = i ?? new An(), n && (n.config.globalProperties.$vueFlowStorage = An.instance), An.instance;
  }
  set(t, n) {
    return this.flows.set(t, n);
  }
  get(t) {
    return this.flows.get(t);
  }
  remove(t) {
    return this.flows.delete(t);
  }
  create(t, n) {
    const i = Mh(), o = Rl(i), r = {};
    for (const [h, p] of Object.entries(o.hooks)) {
      const g = `on${h.charAt(0).toUpperCase() + h.slice(1)}`;
      r[g] = p.on;
    }
    const s = {};
    for (const [h, p] of Object.entries(o.hooks))
      s[h] = p.trigger;
    const a = W(() => {
      const h = /* @__PURE__ */ new Map();
      for (const p of o.nodes)
        h.set(p.id, p);
      return h;
    }), l = W(() => {
      const h = /* @__PURE__ */ new Map();
      for (const p of o.edges)
        h.set(p.id, p);
      return h;
    }), c = eC(o, a, l), u = xS(o, a, l);
    u.setState({ ...o, ...n });
    const d = {
      ...r,
      ...c,
      ...u,
      ...Gk(o),
      nodeLookup: a,
      edgeLookup: l,
      emits: s,
      id: t,
      vueFlowVersion: "1.48.2",
      $destroy: () => {
        this.remove(t);
      }
    };
    return this.set(t, d), d;
  }
  getId() {
    return `vue-flow-${this.currentId++}`;
  }
}
function Ue(e) {
  const t = An.getInstance(), n = tp(), i = typeof e == "object", o = i ? e : { id: e }, r = o.id, s = r ?? n?.vueFlowId;
  let a;
  if (n) {
    const l = Tt(nd, null);
    typeof l < "u" && l !== null && (!s || l.id === s) && (a = l);
  }
  if (a || s && (a = t.get(s)), !a || s && a.id !== s) {
    const l = r ?? t.getId(), c = t.create(l, o);
    a = c, (n ?? np(!0)).run(() => {
      Ne(
        c.applyDefault,
        (d, h, p) => {
          const g = (y) => {
            c.applyNodeChanges(y);
          }, b = (y) => {
            c.applyEdgeChanges(y);
          };
          d ? (c.onNodesChange(g), c.onEdgesChange(b)) : (c.hooks.value.nodesChange.off(g), c.hooks.value.edgesChange.off(b)), p(() => {
            c.hooks.value.nodesChange.off(g), c.hooks.value.edgesChange.off(b);
          });
        },
        { immediate: !0 }
      ), Ko(() => {
        if (a) {
          const d = t.get(a.id);
          d ? d.$destroy() : mi(`No store instance found for id ${a.id} in storage.`);
        }
      });
    });
  } else
    i && a.setState(o);
  if (n && (an(nd, a), n.vueFlowId = a.id), i) {
    const l = Wn();
    l?.type.name !== "VueFlow" && a.emits.error(new st(ot.USEVUEFLOW_OPTIONS));
  }
  return a;
}
function tC(e) {
  const { emits: t, dimensions: n } = Ue();
  let i;
  je(() => {
    const o = () => {
      var r, s;
      if (!e.value || !(((s = (r = e.value).checkVisibility) == null ? void 0 : s.call(r)) ?? !0))
        return;
      const a = ts(e.value);
      (a.width === 0 || a.height === 0) && t.error(new st(ot.MISSING_VIEWPORT_DIMENSIONS)), n.value = { width: a.width || 500, height: a.height || 500 };
    };
    o(), window.addEventListener("resize", o), e.value && (i = new ResizeObserver(() => o()), i.observe(e.value)), rt(() => {
      window.removeEventListener("resize", o), i && e.value && i.unobserve(e.value);
    });
  });
}
const nC = {
  name: "UserSelection",
  compatConfig: { MODE: 3 }
}, oC = /* @__PURE__ */ Ce({
  ...nC,
  props: {
    userSelectionRect: {}
  },
  setup(e) {
    return (t, n) => (w(), C("div", {
      class: "vue-flow__selection vue-flow__container",
      style: Ge({
        width: `${t.userSelectionRect.width}px`,
        height: `${t.userSelectionRect.height}px`,
        transform: `translate(${t.userSelectionRect.x}px, ${t.userSelectionRect.y}px)`
      })
    }, null, 4));
  }
}), iC = ["tabIndex"], rC = {
  name: "NodesSelection",
  compatConfig: { MODE: 3 }
}, sC = /* @__PURE__ */ Ce({
  ...rC,
  setup(e) {
    const { emits: t, viewport: n, getSelectedNodes: i, noPanClassName: o, disableKeyboardA11y: r, userSelectionActive: s } = Ue(), a = Ih(), l = G(null), c = xh({
      el: l,
      onStart(g) {
        t.selectionDragStart(g), t.nodeDragStart(g);
      },
      onDrag(g) {
        t.selectionDrag(g), t.nodeDrag(g);
      },
      onStop(g) {
        t.selectionDragStop(g), t.nodeDragStop(g);
      }
    });
    je(() => {
      var g;
      r.value || (g = l.value) == null || g.focus({ preventScroll: !0 });
    });
    const u = W(() => nu(i.value)), d = W(() => ({
      width: `${u.value.width}px`,
      height: `${u.value.height}px`,
      top: `${u.value.y}px`,
      left: `${u.value.x}px`
    }));
    function h(g) {
      t.selectionContextMenu({ event: g, nodes: i.value });
    }
    function p(g) {
      r.value || io[g.key] && (g.preventDefault(), a(
        {
          x: io[g.key].x,
          y: io[g.key].y
        },
        g.shiftKey
      ));
    }
    return (g, b) => !f(s) && u.value.width && u.value.height ? (w(), C("div", {
      key: 0,
      class: _e(["vue-flow__nodesselection vue-flow__container", f(o)]),
      style: Ge({ transform: `translate(${f(n).x}px,${f(n).y}px) scale(${f(n).zoom})` })
    }, [
      v("div", {
        ref_key: "el",
        ref: l,
        class: _e([{ dragging: f(c) }, "vue-flow__nodesselection-rect"]),
        style: Ge(d.value),
        tabIndex: f(r) ? void 0 : -1,
        onContextmenu: h,
        onKeydown: p
      }, null, 46, iC)
    ], 6)) : Y("", !0);
  }
});
function aC(e, t) {
  return {
    x: e.clientX - t.left,
    y: e.clientY - t.top
  };
}
const lC = {
  name: "Pane",
  compatConfig: { MODE: 3 }
}, uC = /* @__PURE__ */ Ce({
  ...lC,
  props: {
    isSelecting: { type: Boolean },
    selectionKeyPressed: { type: Boolean }
  },
  setup(e) {
    const {
      vueFlowRef: t,
      nodes: n,
      viewport: i,
      emits: o,
      userSelectionActive: r,
      removeSelectedElements: s,
      userSelectionRect: a,
      elementsSelectable: l,
      nodesSelectionActive: c,
      getSelectedEdges: u,
      getSelectedNodes: d,
      removeNodes: h,
      removeEdges: p,
      selectionMode: g,
      deleteKeyCode: b,
      multiSelectionKeyCode: y,
      multiSelectionActive: E,
      edgeLookup: S,
      nodeLookup: $,
      connectionLookup: m,
      defaultEdgeOptions: N,
      connectionStartHandle: _,
      panOnDrag: T
    } = Ue(), M = vt(null), A = vt(/* @__PURE__ */ new Set()), D = vt(/* @__PURE__ */ new Set()), z = vt(null), R = De(() => l.value && (e.isSelecting || r.value)), J = De(() => _.value !== null);
    let k = !1, I = !1;
    const x = Fo(b, { actInsideInputWithModifier: !1 }), P = Fo(y);
    Ne(x, (ne) => {
      ne && (h(d.value), p(u.value), c.value = !1);
    }), Ne(P, (ne) => {
      E.value = ne;
    });
    function L(ne, ee) {
      return (X) => {
        X.target === ee && ne?.(X);
      };
    }
    function U(ne) {
      if (k || J.value) {
        k = !1;
        return;
      }
      o.paneClick(ne), s(), c.value = !1;
    }
    function te(ne) {
      var ee;
      if (Array.isArray(T.value) && ((ee = T.value) != null && ee.includes(2))) {
        ne.preventDefault();
        return;
      }
      o.paneContextMenu(ne);
    }
    function Q(ne) {
      o.paneScroll(ne);
    }
    function le(ne) {
      var ee, X, q;
      if (z.value = ((ee = t.value) == null ? void 0 : ee.getBoundingClientRect()) ?? null, !l.value || !e.isSelecting || ne.button !== 0 || ne.target !== M.value || !z.value)
        return;
      (q = (X = ne.target) == null ? void 0 : X.setPointerCapture) == null || q.call(X, ne.pointerId);
      const { x: ce, y: be } = aC(ne, z.value);
      I = !0, k = !1, s(), a.value = {
        width: 0,
        height: 0,
        startX: ce,
        startY: be,
        x: ce,
        y: be
      }, o.selectionStart(ne);
    }
    function Z(ne) {
      var ee;
      if (!z.value || !a.value)
        return;
      k = !0;
      const { x: X, y: q } = Ft(ne, z.value), { startX: ce = 0, startY: be = 0 } = a.value, Ae = {
        startX: ce,
        startY: be,
        x: X < ce ? X : ce,
        y: q < be ? q : be,
        width: Math.abs(X - ce),
        height: Math.abs(q - be)
      }, we = A.value, xe = D.value;
      A.value = new Set(
        mh(n.value, Ae, i.value, g.value === tu.Partial, !0).map(
          (F) => F.id
        )
      ), D.value = /* @__PURE__ */ new Set();
      const B = ((ee = N.value) == null ? void 0 : ee.selectable) ?? !0;
      for (const F of A.value) {
        const O = m.value.get(F);
        if (O)
          for (const { edgeId: H } of O.values()) {
            const K = S.value.get(H);
            K && (K.selectable ?? B) && D.value.add(H);
          }
      }
      if (!td(we, A.value)) {
        const F = wn($.value, A.value, !0);
        o.nodesChange(F);
      }
      if (!td(xe, D.value)) {
        const F = wn(S.value, D.value);
        o.edgesChange(F);
      }
      a.value = Ae, r.value = !0, c.value = !1;
    }
    function ie(ne) {
      var ee;
      ne.button !== 0 || !I || ((ee = ne.target) == null || ee.releasePointerCapture(ne.pointerId), !r.value && a.value && ne.target === M.value && U(ne), r.value = !1, a.value = null, c.value = A.value.size > 0, o.selectionEnd(ne), e.selectionKeyPressed && (k = !1), I = !1);
    }
    return (ne, ee) => (w(), C("div", {
      ref_key: "container",
      ref: M,
      class: _e(["vue-flow__pane vue-flow__container", { selection: ne.isSelecting }]),
      onClick: ee[0] || (ee[0] = (X) => R.value ? void 0 : L(U, M.value)(X)),
      onContextmenu: ee[1] || (ee[1] = (X) => L(te, M.value)(X)),
      onWheelPassive: ee[2] || (ee[2] = (X) => L(Q, M.value)(X)),
      onPointerenter: ee[3] || (ee[3] = (X) => R.value ? void 0 : f(o).paneMouseEnter(X)),
      onPointerdown: ee[4] || (ee[4] = (X) => R.value ? le(X) : f(o).paneMouseMove(X)),
      onPointermove: ee[5] || (ee[5] = (X) => R.value ? Z(X) : f(o).paneMouseMove(X)),
      onPointerup: ee[6] || (ee[6] = (X) => R.value ? ie(X) : void 0),
      onPointerleave: ee[7] || (ee[7] = (X) => f(o).paneMouseLeave(X))
    }, [
      Ye(ne.$slots, "default"),
      f(r) && f(a) ? (w(), ue(oC, {
        key: 0,
        "user-selection-rect": f(a)
      }, null, 8, ["user-selection-rect"])) : Y("", !0),
      f(c) && f(d).length ? (w(), ue(sC, { key: 1 })) : Y("", !0)
    ], 34));
  }
}), cC = {
  name: "Transform",
  compatConfig: { MODE: 3 }
}, dC = /* @__PURE__ */ Ce({
  ...cC,
  setup(e) {
    const { viewport: t, fitViewOnInit: n, fitViewOnInitDone: i } = Ue(), o = W(() => n.value ? !i.value : !1), r = W(() => `translate(${t.value.x}px,${t.value.y}px) scale(${t.value.zoom})`);
    return (s, a) => (w(), C("div", {
      class: "vue-flow__transformationpane vue-flow__container",
      style: Ge({ transform: r.value, opacity: o.value ? 0 : void 0 })
    }, [
      Ye(s.$slots, "default")
    ], 4));
  }
}), fC = {
  name: "Viewport",
  compatConfig: { MODE: 3 }
}, pC = /* @__PURE__ */ Ce({
  ...fC,
  setup(e) {
    const {
      minZoom: t,
      maxZoom: n,
      defaultViewport: i,
      translateExtent: o,
      zoomActivationKeyCode: r,
      selectionKeyCode: s,
      panActivationKeyCode: a,
      panOnScroll: l,
      panOnScrollMode: c,
      panOnScrollSpeed: u,
      panOnDrag: d,
      zoomOnDoubleClick: h,
      zoomOnPinch: p,
      zoomOnScroll: g,
      preventScrolling: b,
      noWheelClassName: y,
      noPanClassName: E,
      emits: S,
      connectionStartHandle: $,
      userSelectionActive: m,
      paneDragging: N,
      d3Zoom: _,
      d3Selection: T,
      d3ZoomHandler: M,
      viewport: A,
      viewportRef: D,
      paneClickDistance: z
    } = Ue();
    tC(D);
    const R = vt(!1), J = vt(!1);
    let k = null, I = !1, x = 0, P = {
      x: 0,
      y: 0,
      zoom: 0
    };
    const L = Fo(a), U = Fo(s), te = Fo(r), Q = De(
      () => (!U.value || U.value && s.value === !0) && (L.value || d.value)
    ), le = De(() => L.value || l.value), Z = De(() => s.value === !0 && Q.value !== !0), ie = De(
      () => U.value && s.value !== !0 || m.value || Z.value
    ), ne = De(() => $.value !== null);
    je(() => {
      if (!D.value) {
        mi("Viewport element is missing");
        return;
      }
      const be = D.value, Ae = be.getBoundingClientRect(), we = Tx().clickDistance(z.value).scaleExtent([t.value, n.value]).translateExtent(o.value), xe = Ct(be).call(we), B = xe.on("wheel.zoom"), F = co.translate(i.value.x ?? 0, i.value.y ?? 0).scale(un(i.value.zoom ?? 1, t.value, n.value)), O = [
        [0, 0],
        [Ae.width, Ae.height]
      ], H = we.constrain()(F, O, o.value);
      we.transform(xe, H), we.wheelDelta(cl), _.value = we, T.value = xe, M.value = B, A.value = { x: H.x, y: H.y, zoom: H.k }, we.on("start", (K) => {
        var pe;
        if (!K.sourceEvent)
          return null;
        x = K.sourceEvent.button, R.value = !0;
        const $e = q(K.transform);
        ((pe = K.sourceEvent) == null ? void 0 : pe.type) === "mousedown" && (N.value = !0), P = $e, S.viewportChangeStart($e), S.moveStart({ event: K, flowTransform: $e });
      }), we.on("end", (K) => {
        if (!K.sourceEvent)
          return null;
        if (R.value = !1, N.value = !1, ee(Q.value, x ?? 0) && !I && S.paneContextMenu(K.sourceEvent), I = !1, X(P, K.transform)) {
          const pe = q(K.transform);
          P = pe, S.viewportChangeEnd(pe), S.moveEnd({ event: K, flowTransform: pe });
        }
      }), we.filter((K) => {
        var pe;
        const $e = te.value || g.value, Ie = p.value && K.ctrlKey, ke = K.button, Me = K.type === "wheel";
        if (ke === 1 && K.type === "mousedown" && (ce(K, "vue-flow__node") || ce(K, "vue-flow__edge")))
          return !0;
        if (!Q.value && !$e && !le.value && !h.value && !p.value || m.value || ne.value && !Me || !h.value && K.type === "dblclick" || ce(K, y.value) && Me || ce(K, E.value) && (!Me || le.value && Me && !te.value) || !p.value && K.ctrlKey && Me || !$e && !le.value && !Ie && Me)
          return !1;
        if (!p && K.type === "touchstart" && ((pe = K.touches) == null ? void 0 : pe.length) > 1)
          return K.preventDefault(), !1;
        if (!Q.value && (K.type === "mousedown" || K.type === "touchstart") || Z.value && Array.isArray(d.value) && d.value.includes(0) && ke === 0 || Array.isArray(d.value) && !d.value.includes(ke) && (K.type === "mousedown" || K.type === "touchstart"))
          return !1;
        const Pe = Array.isArray(d.value) && d.value.includes(ke) || s.value === !0 && Array.isArray(d.value) && !d.value.includes(0) || !ke || ke <= 1;
        return (!K.ctrlKey || L.value || Me) && Pe;
      }), Ne(
        [m, Q],
        () => {
          m.value && !R.value ? we.on("zoom", null) : m.value || we.on("zoom", (K) => {
            A.value = { x: K.transform.x, y: K.transform.y, zoom: K.transform.k };
            const pe = q(K.transform);
            I = ee(Q.value, x ?? 0), S.viewportChange(pe), S.move({ event: K, flowTransform: pe });
          });
        },
        { immediate: !0 }
      ), Ne(
        [m, le, c, te, p, b, y],
        () => {
          le.value && !te.value && !m.value ? xe.on(
            "wheel.zoom",
            (K) => {
              if (ce(K, y.value))
                return !1;
              const pe = te.value || g.value, $e = p.value && K.ctrlKey;
              if (!(!b.value || le.value || pe || $e))
                return !1;
              K.preventDefault(), K.stopImmediatePropagation();
              const ke = xe.property("__zoom").k || 1, Me = ii();
              if (!L.value && K.ctrlKey && p.value && Me) {
                const mo = Pt(K), jn = cl(K), Sn = ke * 2 ** jn;
                we.scaleTo(xe, Sn, mo, K);
                return;
              }
              const Pe = K.deltaMode === 1 ? 20 : 1;
              let Ve = c.value === Vo.Vertical ? 0 : K.deltaX * Pe, lt = c.value === Vo.Horizontal ? 0 : K.deltaY * Pe;
              !Me && K.shiftKey && c.value !== Vo.Vertical && !Ve && lt && (Ve = lt, lt = 0), we.translateBy(
                xe,
                -(Ve / ke) * u.value,
                -(lt / ke) * u.value
              );
              const ft = q(xe.property("__zoom"));
              k && clearTimeout(k), J.value ? (S.move({ event: K, flowTransform: ft }), S.viewportChange(ft), k = setTimeout(() => {
                S.moveEnd({ event: K, flowTransform: ft }), S.viewportChangeEnd(ft), J.value = !1;
              }, 150)) : (J.value = !0, S.moveStart({ event: K, flowTransform: ft }), S.viewportChangeStart(ft));
            },
            { passive: !1 }
          ) : typeof B < "u" && xe.on(
            "wheel.zoom",
            function(K, pe) {
              const $e = !b.value && K.type === "wheel" && !K.ctrlKey, Ie = te.value || g.value, ke = p.value && K.ctrlKey;
              if (!Ie && !l.value && !ke && K.type === "wheel" || $e || ce(K, y.value))
                return null;
              K.preventDefault(), B.call(this, K, pe);
            },
            { passive: !1 }
          );
        },
        { immediate: !0 }
      );
    });
    function ee(be, Ae) {
      return Ae === 2 && Array.isArray(be) && be.includes(2);
    }
    function X(be, Ae) {
      return be.x !== Ae.x && !Number.isNaN(Ae.x) || be.y !== Ae.y && !Number.isNaN(Ae.y) || be.zoom !== Ae.k && !Number.isNaN(Ae.k);
    }
    function q(be) {
      return {
        x: be.x,
        y: be.y,
        zoom: be.k
      };
    }
    function ce(be, Ae) {
      return be.target.closest(`.${Ae}`);
    }
    return (be, Ae) => (w(), C("div", {
      ref_key: "viewportRef",
      ref: D,
      class: "vue-flow__viewport vue-flow__container"
    }, [
      V(uC, {
        "is-selecting": ie.value,
        "selection-key-pressed": f(U),
        class: _e({
          connecting: ne.value,
          dragging: f(N),
          draggable: f(d) === !0 || Array.isArray(f(d)) && f(d).includes(0)
        })
      }, {
        default: ae(() => [
          V(dC, null, {
            default: ae(() => [
              Ye(be.$slots, "default")
            ]),
            _: 3
          })
        ]),
        _: 3
      }, 8, ["is-selecting", "selection-key-pressed", "class"])
    ], 512));
  }
}), hC = ["id"], vC = ["id"], gC = ["id"], mC = {
  name: "A11yDescriptions",
  compatConfig: { MODE: 3 }
}, yC = /* @__PURE__ */ Ce({
  ...mC,
  setup(e) {
    const { id: t, disableKeyboardA11y: n, ariaLiveMessage: i } = Ue();
    return (o, r) => (w(), C(de, null, [
      v("div", {
        id: `${f(lh)}-${f(t)}`,
        style: { display: "none" }
      }, " Press enter or space to select a node. " + j(f(n) ? "" : "You can then use the arrow keys to move the node around.") + " You can then use the arrow keys to move the node around, press delete to remove it and press escape to cancel. ", 9, hC),
      v("div", {
        id: `${f(uh)}-${f(t)}`,
        style: { display: "none" }
      }, " Press enter or space to select an edge. You can then press delete to remove it or press escape to cancel. ", 8, vC),
      f(n) ? Y("", !0) : (w(), C("div", {
        key: 0,
        id: `${f(Lx)}-${f(t)}`,
        "aria-live": "assertive",
        "aria-atomic": "true",
        style: { position: "absolute", width: "1px", height: "1px", margin: "-1px", border: "0", padding: "0", overflow: "hidden", clip: "rect(0px, 0px, 0px, 0px)", "clip-path": "inset(100%)" }
      }, j(f(i)), 9, gC))
    ], 64));
  }
});
function wC() {
  const e = Ue();
  Ne(
    () => e.viewportHelper.value.viewportInitialized,
    (t) => {
      t && setTimeout(() => {
        e.emits.init(e), e.emits.paneReady(e);
      }, 1);
    }
  );
}
function bC(e, t, n) {
  return n === Ee.Left ? e - t : n === Ee.Right ? e + t : e;
}
function kC(e, t, n) {
  return n === Ee.Top ? e - t : n === Ee.Bottom ? e + t : e;
}
const su = function({
  radius: e = 10,
  centerX: t = 0,
  centerY: n = 0,
  position: i = Ee.Top,
  type: o
}) {
  return qe("circle", {
    class: `vue-flow__edgeupdater vue-flow__edgeupdater-${o}`,
    cx: bC(t, e, i),
    cy: kC(n, e, i),
    r: e,
    stroke: "transparent",
    fill: "transparent"
  });
};
su.props = ["radius", "centerX", "centerY", "position", "type"];
su.compatConfig = { MODE: 3 };
const ad = su, _C = Ce({
  name: "Edge",
  compatConfig: { MODE: 3 },
  props: ["id"],
  setup(e) {
    const {
      id: t,
      addSelectedEdges: n,
      connectionMode: i,
      edgeUpdaterRadius: o,
      emits: r,
      nodesSelectionActive: s,
      noPanClassName: a,
      getEdgeTypes: l,
      removeSelectedEdges: c,
      findEdge: u,
      findNode: d,
      isValidConnection: h,
      multiSelectionActive: p,
      disableKeyboardA11y: g,
      elementsSelectable: b,
      edgesUpdatable: y,
      edgesFocusable: E,
      hooks: S
    } = Ue(), $ = W(() => u(e.id)), { emit: m, on: N } = pS($.value, r), _ = Tt(os), T = Wn(), M = G(!1), A = G(!1), D = G(""), z = G(null), R = G("source"), J = G(null), k = De(
      () => typeof $.value.selectable > "u" ? b.value : $.value.selectable
    ), I = De(() => typeof $.value.updatable > "u" ? y.value : $.value.updatable), x = De(() => typeof $.value.focusable > "u" ? E.value : $.value.focusable);
    an(cS, e.id), an(dS, J);
    const P = W(() => $.value.class instanceof Function ? $.value.class($.value) : $.value.class), L = W(() => $.value.style instanceof Function ? $.value.style($.value) : $.value.style), U = W(() => {
      const F = $.value.type || "default", O = _?.[`edge-${F}`];
      if (O)
        return O;
      let H = $.value.template ?? l.value[F];
      if (typeof H == "string" && T) {
        const K = Object.keys(T.appContext.components);
        K && K.includes(F) && (H = ip(F, !1));
      }
      return H && typeof H != "string" ? H : (r.error(new st(ot.EDGE_TYPE_MISSING, H)), !1);
    }), { handlePointerDown: te } = Ch({
      nodeId: D,
      handleId: z,
      type: R,
      isValidConnection: h,
      edgeUpdaterType: R,
      onEdgeUpdate: Z,
      onEdgeUpdateEnd: ie
    });
    return () => {
      const F = d($.value.source), O = d($.value.target), H = "pathOptions" in $.value ? $.value.pathOptions : {};
      if (!F && !O)
        return r.error(new st(ot.EDGE_SOURCE_TARGET_MISSING, $.value.id, $.value.source, $.value.target)), null;
      if (!F)
        return r.error(new st(ot.EDGE_SOURCE_MISSING, $.value.id, $.value.source)), null;
      if (!O)
        return r.error(new st(ot.EDGE_TARGET_MISSING, $.value.id, $.value.target)), null;
      if (!$.value || $.value.hidden || F.hidden || O.hidden)
        return null;
      let K;
      i.value === En.Strict ? K = F.handleBounds.source : K = [...F.handleBounds.source || [], ...F.handleBounds.target || []];
      const pe = Xc(K, $.value.sourceHandle);
      let $e;
      i.value === En.Strict ? $e = O.handleBounds.target : $e = [...O.handleBounds.target || [], ...O.handleBounds.source || []];
      const Ie = Xc($e, $.value.targetHandle), ke = pe?.position || Ee.Bottom, Me = Ie?.position || Ee.Top, { x: Pe, y: Ve } = fo(F, pe, ke), { x: lt, y: ft } = fo(O, Ie, Me);
      return $.value.sourceX = Pe, $.value.sourceY = Ve, $.value.targetX = lt, $.value.targetY = ft, qe(
        "g",
        {
          ref: J,
          key: e.id,
          "data-id": e.id,
          class: [
            "vue-flow__edge",
            `vue-flow__edge-${U.value === !1 ? "default" : $.value.type || "default"}`,
            a.value,
            P.value,
            {
              updating: M.value,
              selected: $.value.selected,
              animated: $.value.animated,
              inactive: !k.value && !S.value.edgeClick.hasListeners()
            }
          ],
          tabIndex: x.value ? 0 : void 0,
          "aria-label": $.value.ariaLabel === null ? void 0 : $.value.ariaLabel ?? `Edge from ${$.value.source} to ${$.value.target}`,
          "aria-describedby": x.value ? `${uh}-${t}` : void 0,
          "aria-roledescription": "edge",
          role: x.value ? "group" : "img",
          ...$.value.domAttributes,
          onClick: ee,
          onContextmenu: X,
          onDblclick: q,
          onMouseenter: ce,
          onMousemove: be,
          onMouseleave: Ae,
          onKeyDown: x.value ? B : void 0
        },
        [
          A.value ? null : qe(U.value === !1 ? l.value.default : U.value, {
            id: e.id,
            sourceNode: F,
            targetNode: O,
            source: $.value.source,
            target: $.value.target,
            type: $.value.type,
            updatable: I.value,
            selected: $.value.selected,
            animated: $.value.animated,
            label: $.value.label,
            labelStyle: $.value.labelStyle,
            labelShowBg: $.value.labelShowBg,
            labelBgStyle: $.value.labelBgStyle,
            labelBgPadding: $.value.labelBgPadding,
            labelBgBorderRadius: $.value.labelBgBorderRadius,
            data: $.value.data,
            events: { ...$.value.events, ...N },
            style: L.value,
            markerStart: `url('#${oi($.value.markerStart, t)}')`,
            markerEnd: `url('#${oi($.value.markerEnd, t)}')`,
            sourcePosition: ke,
            targetPosition: Me,
            sourceX: Pe,
            sourceY: Ve,
            targetX: lt,
            targetY: ft,
            sourceHandleId: $.value.sourceHandle,
            targetHandleId: $.value.targetHandle,
            interactionWidth: $.value.interactionWidth,
            ...H
          }),
          [
            I.value === "source" || I.value === !0 ? [
              qe(
                "g",
                {
                  onMousedown: we,
                  onMouseenter: Q,
                  onMouseout: le
                },
                qe(ad, {
                  position: ke,
                  centerX: Pe,
                  centerY: Ve,
                  radius: o.value,
                  type: "source",
                  "data-type": "source"
                })
              )
            ] : null,
            I.value === "target" || I.value === !0 ? [
              qe(
                "g",
                {
                  onMousedown: xe,
                  onMouseenter: Q,
                  onMouseout: le
                },
                qe(ad, {
                  position: Me,
                  centerX: lt,
                  centerY: ft,
                  radius: o.value,
                  type: "target",
                  "data-type": "target"
                })
              )
            ] : null
          ]
        ]
      );
    };
    function Q() {
      M.value = !0;
    }
    function le() {
      M.value = !1;
    }
    function Z(F, O) {
      m.update({ event: F, edge: $.value, connection: O });
    }
    function ie(F) {
      m.updateEnd({ event: F, edge: $.value }), A.value = !1;
    }
    function ne(F, O) {
      F.button === 0 && (A.value = !0, D.value = O ? $.value.target : $.value.source, z.value = (O ? $.value.targetHandle : $.value.sourceHandle) ?? null, R.value = O ? "target" : "source", m.updateStart({ event: F, edge: $.value }), te(F));
    }
    function ee(F) {
      var O;
      const H = { event: F, edge: $.value };
      k.value && (s.value = !1, $.value.selected && p.value ? (c([$.value]), (O = J.value) == null || O.blur()) : n([$.value])), m.click(H);
    }
    function X(F) {
      m.contextMenu({ event: F, edge: $.value });
    }
    function q(F) {
      m.doubleClick({ event: F, edge: $.value });
    }
    function ce(F) {
      m.mouseEnter({ event: F, edge: $.value });
    }
    function be(F) {
      m.mouseMove({ event: F, edge: $.value });
    }
    function Ae(F) {
      m.mouseLeave({ event: F, edge: $.value });
    }
    function we(F) {
      ne(F, !0);
    }
    function xe(F) {
      ne(F, !1);
    }
    function B(F) {
      var O;
      !g.value && ch.includes(F.key) && k.value && (F.key === "Escape" ? ((O = J.value) == null || O.blur(), c([u(e.id)])) : n([u(e.id)]));
    }
  }
}), $C = _C, EC = Ce({
  name: "ConnectionLine",
  compatConfig: { MODE: 3 },
  setup() {
    var e;
    const {
      id: t,
      connectionMode: n,
      connectionStartHandle: i,
      connectionEndHandle: o,
      connectionPosition: r,
      connectionLineType: s,
      connectionLineStyle: a,
      connectionLineOptions: l,
      connectionStatus: c,
      viewport: u,
      findNode: d
    } = Ue(), h = (e = Tt(os)) == null ? void 0 : e["connection-line"], p = W(() => {
      var S;
      return d((S = i.value) == null ? void 0 : S.nodeId);
    }), g = W(() => {
      var S;
      return d((S = o.value) == null ? void 0 : S.nodeId) ?? null;
    }), b = W(() => ({
      x: (r.value.x - u.value.x) / u.value.zoom,
      y: (r.value.y - u.value.y) / u.value.zoom
    })), y = W(
      () => l.value.markerStart ? `url(#${oi(l.value.markerStart, t)})` : ""
    ), E = W(
      () => l.value.markerEnd ? `url(#${oi(l.value.markerEnd, t)})` : ""
    );
    return () => {
      var S, $, m;
      if (!p.value || !i.value)
        return null;
      const N = i.value.id, _ = i.value.type, T = p.value.handleBounds;
      let M = T?.[_] ?? [];
      if (n.value === En.Loose) {
        const L = T?.[_ === "source" ? "target" : "source"] ?? [];
        M = [...M, ...L];
      }
      if (!M)
        return null;
      const A = (N ? M.find((L) => L.id === N) : M[0]) ?? null, D = A?.position ?? Ee.Top, { x: z, y: R } = fo(p.value, A, D);
      let J = null;
      g.value && (n.value === En.Strict ? J = ((S = g.value.handleBounds[_ === "source" ? "target" : "source"]) == null ? void 0 : S.find(
        (L) => {
          var U;
          return L.id === ((U = o.value) == null ? void 0 : U.id);
        }
      )) || null : J = (($ = [...g.value.handleBounds.source ?? [], ...g.value.handleBounds.target ?? []]) == null ? void 0 : $.find(
        (L) => {
          var U;
          return L.id === ((U = o.value) == null ? void 0 : U.id);
        }
      )) || null);
      const k = ((m = o.value) == null ? void 0 : m.position) ?? (D ? dl[D] : null);
      if (!D || !k)
        return null;
      const I = s.value ?? l.value.type ?? Tn.Bezier;
      let x = "";
      const P = {
        sourceX: z,
        sourceY: R,
        sourcePosition: D,
        targetX: b.value.x,
        targetY: b.value.y,
        targetPosition: k
      };
      return I === Tn.Bezier ? [x] = as(P) : I === Tn.Step ? [x] = pl({
        ...P,
        borderRadius: 0
      }) : I === Tn.SmoothStep ? [x] = pl(P) : I === Tn.SimpleBezier ? [x] = Ah(P) : x = `M${z},${R} ${b.value.x},${b.value.y}`, qe(
        "svg",
        { class: "vue-flow__edges vue-flow__connectionline vue-flow__container" },
        qe(
          "g",
          { class: "vue-flow__connection" },
          h ? qe(h, {
            sourceX: z,
            sourceY: R,
            sourcePosition: D,
            targetX: b.value.x,
            targetY: b.value.y,
            targetPosition: k,
            sourceNode: p.value,
            sourceHandle: A,
            targetNode: g.value,
            targetHandle: J,
            markerEnd: E.value,
            markerStart: y.value,
            connectionStatus: c.value
          }) : qe("path", {
            d: x,
            class: [l.value.class, c.value, "vue-flow__connection-path"],
            style: {
              ...a.value,
              ...l.value.style
            },
            "marker-end": E.value,
            "marker-start": y.value
          })
        )
      );
    };
  }
}), xC = EC, SC = ["id", "markerWidth", "markerHeight", "markerUnits", "orient"], CC = {
  name: "MarkerType",
  compatConfig: { MODE: 3 }
}, NC = /* @__PURE__ */ Ce({
  ...CC,
  props: {
    id: {},
    type: {},
    color: { default: "none" },
    width: { default: 12.5 },
    height: { default: 12.5 },
    markerUnits: { default: "strokeWidth" },
    orient: { default: "auto-start-reverse" },
    strokeWidth: { default: 1 }
  },
  setup(e) {
    return (t, n) => (w(), C("marker", {
      id: t.id,
      class: "vue-flow__arrowhead",
      viewBox: "-10 -10 20 20",
      refX: "0",
      refY: "0",
      markerWidth: `${t.width}`,
      markerHeight: `${t.height}`,
      markerUnits: t.markerUnits,
      orient: t.orient
    }, [
      t.type === f(Sr).ArrowClosed ? (w(), C("polyline", {
        key: 0,
        style: Ge({
          stroke: t.color,
          fill: t.color,
          strokeWidth: t.strokeWidth
        }),
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        points: "-5,-4 0,0 -5,4 -5,-4"
      }, null, 4)) : Y("", !0),
      t.type === f(Sr).Arrow ? (w(), C("polyline", {
        key: 1,
        style: Ge({
          stroke: t.color,
          strokeWidth: t.strokeWidth
        }),
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        fill: "none",
        points: "-5,-4 0,0 -5,4"
      }, null, 4)) : Y("", !0)
    ], 8, SC));
  }
}), IC = {
  class: "vue-flow__marker vue-flow__container",
  "aria-hidden": "true"
}, MC = {
  name: "MarkerDefinitions",
  compatConfig: { MODE: 3 }
}, TC = /* @__PURE__ */ Ce({
  ...MC,
  setup(e) {
    const { id: t, edges: n, connectionLineOptions: i, defaultMarkerColor: o } = Ue(), r = W(() => {
      const s = /* @__PURE__ */ new Set(), a = [], l = (c) => {
        if (c) {
          const u = oi(c, t);
          s.has(u) || (typeof c == "object" ? a.push({ ...c, id: u, color: c.color || o.value }) : a.push({ id: u, color: o.value, type: c }), s.add(u));
        }
      };
      for (const c of [i.value.markerEnd, i.value.markerStart])
        l(c);
      for (const c of n.value)
        for (const u of [c.markerStart, c.markerEnd])
          l(u);
      return a.sort((c, u) => c.id.localeCompare(u.id));
    });
    return (s, a) => (w(), C("svg", IC, [
      v("defs", null, [
        (w(!0), C(de, null, Te(r.value, (l) => (w(), ue(NC, {
          id: l.id,
          key: l.id,
          type: l.type,
          color: l.color,
          width: l.width,
          height: l.height,
          markerUnits: l.markerUnits,
          "stroke-width": l.strokeWidth,
          orient: l.orient
        }, null, 8, ["id", "type", "color", "width", "height", "markerUnits", "stroke-width", "orient"]))), 128))
      ])
    ]));
  }
}), OC = {
  name: "Edges",
  compatConfig: { MODE: 3 }
}, AC = /* @__PURE__ */ Ce({
  ...OC,
  setup(e) {
    const { findNode: t, getEdges: n, elevateEdgesOnSelect: i } = Ue();
    return (o, r) => (w(), C(de, null, [
      V(TC),
      (w(!0), C(de, null, Te(f(n), (s) => (w(), C("svg", {
        key: s.id,
        class: "vue-flow__edges vue-flow__container",
        style: Ge({ zIndex: f(Jx)(s, f(t), f(i)) })
      }, [
        V(f($C), {
          id: s.id
        }, null, 8, ["id"])
      ], 4))), 128)),
      V(f(xC))
    ], 64));
  }
}), RC = Ce({
  name: "Node",
  compatConfig: { MODE: 3 },
  props: ["id", "resizeObserver"],
  setup(e) {
    const {
      id: t,
      noPanClassName: n,
      selectNodesOnDrag: i,
      nodesSelectionActive: o,
      multiSelectionActive: r,
      emits: s,
      removeSelectedNodes: a,
      addSelectedNodes: l,
      updateNodeDimensions: c,
      onUpdateNodeInternals: u,
      getNodeTypes: d,
      nodeExtent: h,
      elevateNodesOnSelect: p,
      disableKeyboardA11y: g,
      ariaLiveMessage: b,
      snapToGrid: y,
      snapGrid: E,
      nodeDragThreshold: S,
      nodesDraggable: $,
      elementsSelectable: m,
      nodesConnectable: N,
      nodesFocusable: _,
      hooks: T
    } = Ue(), M = G(null);
    an(Eh, M), an(ru, e.id);
    const A = Tt(os), D = Wn(), z = Ih(), { node: R, parentNode: J } = Nh(e.id), { emit: k, on: I } = gS(R, s), x = De(() => typeof R.draggable > "u" ? $.value : R.draggable), P = De(() => typeof R.selectable > "u" ? m.value : R.selectable), L = De(() => typeof R.connectable > "u" ? N.value : R.connectable), U = De(() => typeof R.focusable > "u" ? _.value : R.focusable), te = W(
      () => P.value || x.value || T.value.nodeClick.hasListeners() || T.value.nodeDoubleClick.hasListeners() || T.value.nodeMouseEnter.hasListeners() || T.value.nodeMouseMove.hasListeners() || T.value.nodeMouseLeave.hasListeners()
    ), Q = De(() => !!R.dimensions.width && !!R.dimensions.height), le = W(() => {
      const O = R.type || "default", H = A?.[`node-${O}`];
      if (H)
        return H;
      let K = R.template || d.value[O];
      if (typeof K == "string" && D) {
        const pe = Object.keys(D.appContext.components);
        pe && pe.includes(O) && (K = ip(O, !1));
      }
      return K && typeof K != "string" ? K : (s.error(new st(ot.NODE_TYPE_MISSING, K)), !1);
    }), Z = xh({
      id: e.id,
      el: M,
      disabled: () => !x.value,
      selectable: P,
      dragHandle: () => R.dragHandle,
      onStart(O) {
        k.dragStart(O);
      },
      onDrag(O) {
        k.drag(O);
      },
      onStop(O) {
        k.dragStop(O);
      },
      onClick(O) {
        B(O);
      }
    }), ie = W(() => R.class instanceof Function ? R.class(R) : R.class), ne = W(() => {
      const O = (R.style instanceof Function ? R.style(R) : R.style) || {}, H = R.width instanceof Function ? R.width(R) : R.width, K = R.height instanceof Function ? R.height(R) : R.height;
      return !O.width && H && (O.width = typeof H == "string" ? H : `${H}px`), !O.height && K && (O.height = typeof K == "string" ? K : `${K}px`), O;
    }), ee = De(() => Number(R.zIndex ?? ne.value.zIndex ?? 0));
    return u((O) => {
      (O.includes(e.id) || !O.length) && q();
    }), je(() => {
      Ne(
        () => R.hidden,
        (O = !1, H, K) => {
          !O && M.value && (e.resizeObserver.observe(M.value), K(() => {
            M.value && e.resizeObserver.unobserve(M.value);
          }));
        },
        { immediate: !0, flush: "post" }
      );
    }), Ne([() => R.type, () => R.sourcePosition, () => R.targetPosition], () => {
      ze(() => {
        c([{ id: e.id, nodeElement: M.value, forceUpdate: !0 }]);
      });
    }), Ne(
      [
        () => R.position.x,
        () => R.position.y,
        () => {
          var O;
          return (O = J.value) == null ? void 0 : O.computedPosition.x;
        },
        () => {
          var O;
          return (O = J.value) == null ? void 0 : O.computedPosition.y;
        },
        () => {
          var O;
          return (O = J.value) == null ? void 0 : O.computedPosition.z;
        },
        ee,
        () => R.selected,
        () => R.dimensions.height,
        () => R.dimensions.width,
        () => {
          var O;
          return (O = J.value) == null ? void 0 : O.dimensions.height;
        },
        () => {
          var O;
          return (O = J.value) == null ? void 0 : O.dimensions.width;
        }
      ],
      ([O, H, K, pe, $e, Ie]) => {
        const ke = {
          x: O,
          y: H,
          z: Ie + (p.value && R.selected ? 1e3 : 0)
        };
        typeof K < "u" && typeof pe < "u" ? R.computedPosition = jx({ x: K, y: pe, z: $e }, ke) : R.computedPosition = ke;
      },
      { flush: "post", immediate: !0 }
    ), Ne([() => R.extent, h], ([O, H], [K, pe]) => {
      (O !== K || H !== pe) && X();
    }), R.extent === "parent" || typeof R.extent == "object" && "range" in R.extent && R.extent.range === "parent" ? el(() => Q).toBe(!0).then(X) : X(), () => R.hidden ? null : qe(
      "div",
      {
        ref: M,
        "data-id": R.id,
        class: [
          "vue-flow__node",
          `vue-flow__node-${le.value === !1 ? "default" : R.type || "default"}`,
          {
            [n.value]: x.value,
            dragging: Z?.value,
            draggable: x.value,
            selected: R.selected,
            selectable: P.value,
            parent: R.isParent
          },
          ie.value
        ],
        style: {
          visibility: Q.value ? "visible" : "hidden",
          zIndex: R.computedPosition.z ?? ee.value,
          transform: `translate(${R.computedPosition.x}px,${R.computedPosition.y}px)`,
          pointerEvents: te.value ? "all" : "none",
          ...ne.value
        },
        tabIndex: U.value ? 0 : void 0,
        role: U.value ? "group" : void 0,
        "aria-describedby": g.value ? void 0 : `${lh}-${t}`,
        "aria-label": R.ariaLabel,
        "aria-roledescription": "node",
        ...R.domAttributes,
        onMouseenter: ce,
        onMousemove: be,
        onMouseleave: Ae,
        onContextmenu: we,
        onClick: B,
        onDblclick: xe,
        onKeydown: F
      },
      [
        qe(le.value === !1 ? d.value.default : le.value, {
          id: R.id,
          type: R.type,
          data: R.data,
          events: { ...R.events, ...I },
          selected: R.selected,
          resizing: R.resizing,
          dragging: Z.value,
          connectable: L.value,
          position: R.computedPosition,
          dimensions: R.dimensions,
          isValidTargetPos: R.isValidTargetPos,
          isValidSourcePos: R.isValidSourcePos,
          parent: R.parentNode,
          parentNodeId: R.parentNode,
          zIndex: R.computedPosition.z ?? ee.value,
          targetPosition: R.targetPosition,
          sourcePosition: R.sourcePosition,
          label: R.label,
          dragHandle: R.dragHandle,
          onUpdateNodeInternals: q
        })
      ]
    );
    function X() {
      const O = R.computedPosition, { computedPosition: H, position: K } = ou(
        R,
        y.value ? ns(O, E.value) : O,
        s.error,
        h.value,
        J.value
      );
      (R.computedPosition.x !== H.x || R.computedPosition.y !== H.y) && (R.computedPosition = { ...R.computedPosition, ...H }), (R.position.x !== K.x || R.position.y !== K.y) && (R.position = K);
    }
    function q() {
      M.value && c([{ id: e.id, nodeElement: M.value, forceUpdate: !0 }]);
    }
    function ce(O) {
      Z?.value || k.mouseEnter({ event: O, node: R });
    }
    function be(O) {
      Z?.value || k.mouseMove({ event: O, node: R });
    }
    function Ae(O) {
      Z?.value || k.mouseLeave({ event: O, node: R });
    }
    function we(O) {
      return k.contextMenu({ event: O, node: R });
    }
    function xe(O) {
      return k.doubleClick({ event: O, node: R });
    }
    function B(O) {
      P.value && (!i.value || !x.value || S.value > 0) && fl(
        R,
        r.value,
        l,
        a,
        o,
        !1,
        M.value
      ), k.click({ event: O, node: R });
    }
    function F(O) {
      if (!(ul(O) || g.value))
        if (ch.includes(O.key) && P.value) {
          const H = O.key === "Escape";
          fl(
            R,
            r.value,
            l,
            a,
            o,
            H,
            M.value
          );
        } else x.value && R.selected && io[O.key] && (O.preventDefault(), b.value = `Moved selected node ${O.key.replace("Arrow", "").toLowerCase()}. New position, x: ${~~R.position.x}, y: ${~~R.position.y}`, z(
          {
            x: io[O.key].x,
            y: io[O.key].y
          },
          O.shiftKey
        ));
    }
  }
}), DC = RC, PC = {
  height: "0",
  width: "0"
}, LC = {
  name: "EdgeLabelRenderer",
  compatConfig: { MODE: 3 }
}, js = /* @__PURE__ */ Ce({
  ...LC,
  setup(e) {
    const { viewportRef: t } = Ue(), n = De(() => {
      var i;
      return (i = t.value) == null ? void 0 : i.getElementsByClassName("vue-flow__edge-labels")[0];
    });
    return (i, o) => (w(), C("svg", null, [
      (w(), C("foreignObject", PC, [
        (w(), ue(gw, {
          to: n.value,
          disabled: !n.value
        }, [
          Ye(i.$slots, "default")
        ], 8, ["to", "disabled"]))
      ]))
    ]));
  }
});
function BC(e = { includeHiddenNodes: !1 }) {
  const { nodes: t } = Ue();
  return W(() => {
    if (t.value.length === 0)
      return !1;
    for (const n of t.value)
      if ((e.includeHiddenNodes || !n.hidden) && (n?.handleBounds === void 0 || n.dimensions.width === 0 || n.dimensions.height === 0))
        return !1;
    return !0;
  });
}
const VC = { class: "vue-flow__nodes vue-flow__container" }, FC = {
  name: "Nodes",
  compatConfig: { MODE: 3 }
}, zC = /* @__PURE__ */ Ce({
  ...FC,
  setup(e) {
    const { getNodes: t, updateNodeDimensions: n, emits: i } = Ue(), o = BC(), r = G();
    return Ne(
      o,
      (s) => {
        s && ze(() => {
          i.nodesInitialized(t.value);
        });
      },
      { immediate: !0 }
    ), je(() => {
      r.value = new ResizeObserver((s) => {
        const a = s.map((l) => ({
          id: l.target.getAttribute("data-id"),
          nodeElement: l.target,
          forceUpdate: !0
        }));
        ze(() => n(a));
      });
    }), rt(() => {
      var s;
      return (s = r.value) == null ? void 0 : s.disconnect();
    }), (s, a) => (w(), C("div", VC, [
      r.value ? (w(!0), C(de, { key: 0 }, Te(f(t), (l, c, u, d) => {
        const h = [l.id];
        if (d && d.key === l.id && ww(d, h))
          return d;
        const p = (w(), ue(f(DC), {
          id: l.id,
          key: l.id,
          "resize-observer": r.value
        }, null, 8, ["id", "resize-observer"]));
        return p.memo = h, p;
      }, a, 0), 128)) : Y("", !0)
    ]));
  }
});
function HC() {
  const { emits: e } = Ue();
  je(() => {
    if ($h()) {
      const t = document.querySelector(".vue-flow__pane");
      t && window.getComputedStyle(t).zIndex !== "1" && e.error(new st(ot.MISSING_STYLES));
    }
  });
}
const UC = /* @__PURE__ */ v("div", { class: "vue-flow__edge-labels" }, null, -1), qC = {
  name: "VueFlow",
  compatConfig: { MODE: 3 }
}, Dh = /* @__PURE__ */ Ce({
  ...qC,
  props: {
    id: {},
    modelValue: {},
    nodes: {},
    edges: {},
    edgeTypes: {},
    nodeTypes: {},
    connectionMode: {},
    connectionLineType: {},
    connectionLineStyle: { default: void 0 },
    connectionLineOptions: { default: void 0 },
    connectionRadius: {},
    isValidConnection: { type: [Function, null], default: void 0 },
    deleteKeyCode: { default: void 0 },
    selectionKeyCode: { type: [Boolean, null], default: void 0 },
    multiSelectionKeyCode: { default: void 0 },
    zoomActivationKeyCode: { default: void 0 },
    panActivationKeyCode: { default: void 0 },
    snapToGrid: { type: Boolean, default: void 0 },
    snapGrid: {},
    onlyRenderVisibleElements: { type: Boolean, default: void 0 },
    edgesUpdatable: { type: [Boolean, String], default: void 0 },
    nodesDraggable: { type: Boolean, default: void 0 },
    nodesConnectable: { type: Boolean, default: void 0 },
    nodeDragThreshold: {},
    elementsSelectable: { type: Boolean, default: void 0 },
    selectNodesOnDrag: { type: Boolean, default: void 0 },
    panOnDrag: { type: [Boolean, Array], default: void 0 },
    minZoom: {},
    maxZoom: {},
    defaultViewport: {},
    translateExtent: {},
    nodeExtent: {},
    defaultMarkerColor: {},
    zoomOnScroll: { type: Boolean, default: void 0 },
    zoomOnPinch: { type: Boolean, default: void 0 },
    panOnScroll: { type: Boolean, default: void 0 },
    panOnScrollSpeed: {},
    panOnScrollMode: {},
    paneClickDistance: {},
    zoomOnDoubleClick: { type: Boolean, default: void 0 },
    preventScrolling: { type: Boolean, default: void 0 },
    selectionMode: {},
    edgeUpdaterRadius: {},
    fitViewOnInit: { type: Boolean, default: void 0 },
    connectOnClick: { type: Boolean, default: void 0 },
    applyDefault: { type: Boolean, default: void 0 },
    autoConnect: { type: [Boolean, Function], default: void 0 },
    noDragClassName: {},
    noWheelClassName: {},
    noPanClassName: {},
    defaultEdgeOptions: {},
    elevateEdgesOnSelect: { type: Boolean, default: void 0 },
    elevateNodesOnSelect: { type: Boolean, default: void 0 },
    disableKeyboardA11y: { type: Boolean, default: void 0 },
    edgesFocusable: { type: Boolean, default: void 0 },
    nodesFocusable: { type: Boolean, default: void 0 },
    autoPanOnConnect: { type: Boolean, default: void 0 },
    autoPanOnNodeDrag: { type: Boolean, default: void 0 },
    autoPanSpeed: {}
  },
  emits: ["nodesChange", "edgesChange", "nodesInitialized", "paneReady", "init", "updateNodeInternals", "error", "connect", "connectStart", "connectEnd", "clickConnectStart", "clickConnectEnd", "moveStart", "move", "moveEnd", "selectionDragStart", "selectionDrag", "selectionDragStop", "selectionContextMenu", "selectionStart", "selectionEnd", "viewportChangeStart", "viewportChange", "viewportChangeEnd", "paneScroll", "paneClick", "paneContextMenu", "paneMouseEnter", "paneMouseMove", "paneMouseLeave", "edgeUpdate", "edgeContextMenu", "edgeMouseEnter", "edgeMouseMove", "edgeMouseLeave", "edgeDoubleClick", "edgeClick", "edgeUpdateStart", "edgeUpdateEnd", "nodeContextMenu", "nodeMouseEnter", "nodeMouseMove", "nodeMouseLeave", "nodeDoubleClick", "nodeClick", "nodeDragStart", "nodeDrag", "nodeDragStop", "miniMapNodeClick", "miniMapNodeDoubleClick", "miniMapNodeMouseEnter", "miniMapNodeMouseMove", "miniMapNodeMouseLeave", "update:modelValue", "update:nodes", "update:edges"],
  setup(e, { expose: t, emit: n }) {
    const i = e, o = op(), r = Ds(i, "modelValue", n), s = Ds(i, "nodes", n), a = Ds(i, "edges", n), l = Ue(i), c = bS({ modelValue: r, nodes: s, edges: a }, i, l);
    return _S(n, l.hooks), wC(), HC(), an(os, o), mw(c), t(l), (u, d) => (w(), C("div", {
      ref: f(l).vueFlowRef,
      class: "vue-flow"
    }, [
      V(pC, null, {
        default: ae(() => [
          V(AC),
          UC,
          V(zC),
          Ye(u.$slots, "zoom-pane")
        ]),
        _: 3
      }),
      Ye(u.$slots, "default"),
      V(yC)
    ], 512));
  }
}), WC = {
  name: "Panel",
  compatConfig: { MODE: 3 }
}, Ph = /* @__PURE__ */ Ce({
  ...WC,
  props: {
    position: {}
  },
  setup(e) {
    const t = e, { userSelectionActive: n } = Ue(), i = W(() => `${t.position}`.split("-"));
    return (o, r) => (w(), C("div", {
      class: _e(["vue-flow__panel", i.value]),
      style: Ge({ pointerEvents: f(n) ? "none" : "all" })
    }, [
      Ye(o.$slots, "default")
    ], 6));
  }
}), ri = 268, wi = 96, hl = 64, Ro = 6, vl = 8, Gs = vl * 2, jC = 4, Lh = 28, Mr = 304;
function Bh(e, t = !1) {
  const o = (e.length > 1 || (e[0]?.id ?? "") !== "" ? Math.max(e.length, 1) : 1) + (t ? 1 : 0), r = Math.max(
    1,
    Math.floor((Mr - Gs + Ro) / (hl + Ro))
  ), s = Math.min(o, jC, r), a = Math.ceil(o / s), l = o <= 2 ? ri : Gs + s * hl + (s - 1) * Ro, c = Math.min(Mr, Math.max(ri, l)), u = Math.floor((c - Gs - (s - 1) * Ro) / s);
  return {
    width: c,
    height: wi + Math.max(0, a - 1) * Lh,
    columns: s,
    rows: a,
    cellWidth: u
  };
}
function si(e) {
  return e === "combine";
}
function au(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function GC(e) {
  return au(e).mode === "first_wins" ? "first_wins" : "wait_all";
}
function YC(e, t) {
  return GC(t);
}
function XC(e) {
  return au(e).output_mode === "array" ? "array" : "object";
}
function KC(e, t, n) {
  return { kind: "combine", config: { ...au(e), mode: t, output_mode: n } };
}
function ZC(e, t) {
  const n = e.nodes[t];
  if (!n || !si(n.kind)) return null;
  const i = Object.values(e.edges).filter((s) => s.target_id === t);
  if (i.length < 2) return null;
  let o = null;
  const r = /* @__PURE__ */ new Set();
  for (const s of i) {
    const a = e.nodes[s.source_id];
    if (!a || a.kind !== "branch") return null;
    const l = s.source_port;
    if (l !== "true" && l !== "false") return null;
    if (o === null) o = s.source_id;
    else if (o !== s.source_id) return null;
    r.add(l);
  }
  return o && r.has("true") && r.has("false") ? o : null;
}
function JC(e) {
  return `These are the True and False arms of “${e}” — only one ever runs, so wait-all would wait forever for the other. Use first-wins here.`;
}
function Vh(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
const QC = 8;
function e2(e, t) {
  const n = Vh(t), i = Number(n.batch_size), o = Number.isFinite(i) && i > 0 ? i : QC, r = n.continue_on_error === !0;
  return { sourceKey: String(n.source_array_key || ""), batchSize: o, continueOnError: r };
}
function t2(e, t) {
  return { kind: "for_each", config: {
    ...Vh(e),
    source_array_key: t.sourceKey.trim(),
    batch_size: Math.max(1, Math.round(t.batchSize) || 1),
    continue_on_error: t.continueOnError
  } };
}
function lu(e, t) {
  if (t === "start") return "ok";
  const n = (e || "").toLowerCase();
  return n === "failed" || n === "error" ? "err" : n === "false" || n === "no" ? "false" : n === "reject" || n === "rejected" || n === "declined" || n === "timeout" || n === "timed_out" ? "reject" : n === "true" || n === "yes" || n === "approve" || n === "approved" || n === "result" || n === "done" || n === "out" || n === "" ? "ok" : "default";
}
function n2(e) {
  return e === "start" ? "Input Contract" : e === "finish" ? "Success Output" : e === "error" ? "Error Output" : null;
}
function gl(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function Ys(e, t) {
  const n = gl(e), i = gl(n.properties), o = Object.keys(i);
  if (!o.length) return t;
  const r = o.slice(0, 4).join(", ");
  return o.length > 4 ? `{ ${r}, +${o.length - 4} }` : `{ ${r} }`;
}
function ld(e) {
  const t = e.trim();
  return t ? (t.includes(":") ? t.slice(t.lastIndexOf(":") + 1) : t).replace(/[_-]+/g, " ").replace(/\b\w/g, (i) => i.toUpperCase()) : "";
}
function ud(e) {
  if (typeof e == "string") {
    const t = e.trim().split(`
`)[0]?.trim() || "";
    return t.length > 36 ? `${t.slice(0, 35)}…` : t;
  }
  return typeof e == "number" || typeof e == "boolean" ? String(e) : Array.isArray(e) ? `${e.length} item${e.length === 1 ? "" : "s"}` : "";
}
function o2(e, t = !1) {
  const n = gl(e.config);
  if (e.kind === "start")
    return Ys(n.input_schema ?? e.input_schema, "No input fields");
  if (e.kind === "finish")
    return Ys(n.output_schema ?? e.output_schema, "Pass-through output");
  if (e.kind === "error")
    return Ys(n.error_schema ?? e.error_schema, "{ code, message }");
  if (e.kind === "branch") {
    const i = typeof n.predicate == "string" ? n.predicate.trim() : typeof n.expression == "string" ? n.expression.trim() : "";
    return i ? `IF ${i}` : "Configure condition";
  }
  if (e.kind === "cycle") {
    const i = typeof n.predicate == "string" ? n.predicate.trim() : "";
    return i ? `WHILE ${i}` : "Loop while condition holds";
  }
  if (Uo(e.kind)) {
    const i = typeof n.items == "string" ? n.items.trim() : "";
    return i ? `EACH ${i}` : "Iterate over items";
  }
  if (si(e.kind))
    return n.mode === "first_wins" ? "First path wins" : "Wait for all paths";
  if (t) {
    const i = e.child_interface, o = i?.input_schema ?? e.input_schema, r = i?.output_schema ?? e.output_schema;
    return o != null || r != null ? `${oc(o)} → ${oc(r)}` : void 0;
  }
  if (e.kind === "block") {
    const i = [];
    if (typeof n.agent_id == "string" && n.agent_id.trim() ? i.push(ld(n.agent_id)) : typeof n.name == "string" && n.name.trim() && i.push(n.name.trim()), typeof n.model == "string" && n.model.trim()) {
      const r = n.model.trim().replace(/^class:/, "");
      i.push(r);
    }
    if (Array.isArray(n.tools) && n.tools.length && i.push(`${n.tools.length} tool${n.tools.length === 1 ? "" : "s"}`), i.length) return i.join(" · ");
    if (e.ref === "kickside.inbox:block.review") {
      const r = [];
      return typeof n.assignee == "string" && n.assignee.trim() ? r.push(ld(n.assignee)) : r.push("Flow runner"), typeof n.priority == "string" && n.priority.trim() && r.push(n.priority.trim()), typeof n.timeout == "string" && n.timeout.trim() && r.push(`SLA ${n.timeout.trim()}`), r.join(" · ");
    }
    for (const r of ["code", "script", "expression", "query", "prompt", "instructions"]) {
      const s = n[r];
      if (typeof s == "string" && s.trim())
        return ud(s);
    }
    const o = [];
    for (const [r, s] of Object.entries(n)) {
      if (s == null || s === "" || typeof s == "object") continue;
      const a = ud(s);
      if (a && (o.push(`${r}: ${a}`), o.length >= 2))
        break;
    }
    if (o.length) return o.join(" · ");
  }
}
const uu = Symbol("wf-canvas-port-interaction"), i2 = ["title", "aria-label"], r2 = ["title"], s2 = { class: "wfn-main" }, a2 = { class: "wfn-well" }, l2 = {
  key: 0,
  class: "wfn-status wfn-status--ok",
  "aria-hidden": "true"
}, u2 = {
  key: 1,
  class: "wfn-status wfn-status--fail",
  "aria-hidden": "true"
}, c2 = { class: "wfn-body" }, d2 = { class: "wfn-eyebrow" }, f2 = { class: "wfn-kind" }, p2 = { class: "wfn-eyebrow-badges" }, h2 = {
  key: 0,
  class: "wfn-await-pulse",
  "aria-hidden": "true"
}, v2 = {
  key: 1,
  class: "wfn-pin-chip",
  title: "Sample output pinned locally"
}, g2 = {
  class: "wfn-grip",
  "aria-hidden": "true"
}, m2 = { class: "wfn-title" }, y2 = ["title"], w2 = {
  key: 3,
  class: "wfn-ports wfn-portrow",
  role: "group",
  "aria-label": "Outputs"
}, b2 = ["data-port-id", "onPointerdown", "onClick"], k2 = ["title"], Fh = /* @__PURE__ */ Ce({
  __name: "WorkflowNode",
  props: {
    id: {},
    data: {},
    selected: { type: Boolean }
  },
  setup(e) {
    const t = e, n = Tt(uu, null), i = W(() => t.id || t.data.id || ""), o = W(() => t.data.outPorts.length > 1 || (t.data.outPorts[0]?.id ?? "") !== ""), r = W(() => t.data.boundaryRole), s = W(() => t.data.direction || "TB"), a = W(() => r.value !== "start"), l = W(() => r.value !== "finish" && r.value !== "error"), c = W(() => a.value && s.value === "TB" && r.value !== "error"), u = W(() => a.value && (s.value === "LR" || r.value === "error")), d = W(() => n2(r.value) || t.data.kindLabel), h = W(() => t.data.summary || t.data.sub || ""), p = W(() => new Set(t.data.wiredPorts || [])), g = W(() => {
      if (!l.value) return [];
      const D = s.value === "LR" && !o.value ? Ee.Right : Ee.Bottom, z = [];
      if (o.value)
        for (const R of t.data.outPorts)
          z.push({
            handleId: R.id,
            portKey: R.id,
            label: R.label || R.id,
            tone: lu(R.id, r.value),
            wired: p.value.has(R.id),
            isFailed: !1,
            position: Ee.Bottom
          });
      else {
        const R = s.value === "LR" ? "out-right" : "out-bottom";
        z.push({
          handleId: R,
          portKey: "",
          label: r.value === "start" ? "Start" : "Result",
          tone: (r.value === "start", "ok"),
          wired: p.value.has("") || p.value.has("out") || p.value.has(R),
          isFailed: !1,
          position: D
        });
      }
      return t.data.failedPort && z.push({
        handleId: "failed",
        portKey: "failed",
        label: "Failed",
        tone: "err",
        wired: t.data.failedWired,
        isFailed: !0,
        position: Ee.Bottom
      }), z;
    }), b = {
      position: "absolute",
      inset: "0",
      width: "100%",
      height: "100%",
      transform: "none",
      left: "0",
      top: "0",
      borderRadius: "inherit",
      background: "transparent",
      border: "0"
    }, y = W(() => Bh(t.data.outPorts, t.data.failedPort)), E = W(() => ({
      width: `${y.value.width}px`,
      minHeight: `${l.value ? y.value.height : 74}px`,
      "--wfn-port-columns": String(Math.min(g.value.length || 1, y.value.columns || 1)),
      "--wfn-port-rows": String(y.value.rows),
      "--wfn-port-cell-width": `${y.value.cellWidth}px`,
      "--wfn-port-row-height": `${Lh}px`,
      "--wfn-port-left": `${vl}px`,
      "--wfn-port-right": `${vl}px`,
      "--wfn-port-gap": `${Ro}px`,
      "--wfn-port-min-width": `${hl}px`
    })), S = W(() => {
      const D = t.data.runStatus;
      return D === "completed" ? { tone: "ok", label: t.data.runDurationLabel ? `✓ ${t.data.runDurationLabel}` : "✓ Done" } : D === "awaiting" ? { tone: "wait", label: t.data.awaitingLabel || "Waiting for review" } : D === "running" ? { tone: "wait", label: "Running" } : D === "failed" ? { tone: "fail", label: "✕ Failed" } : null;
    });
    let $ = null;
    function m(D, z) {
      D.button === 0 && ($ = { x: D.clientX, y: D.clientY, portId: z });
    }
    function N(D, z) {
      if (D.stopPropagation(), $ && $.portId === z) {
        const k = Math.hypot(D.clientX - $.x, D.clientY - $.y);
        if ($ = null, k > 6) return;
      } else
        $ = null;
      const R = D.currentTarget;
      if (!R || !n || !i.value) return;
      const J = R.getBoundingClientRect();
      n.onPortClick(i.value, z, {
        left: J.left,
        top: J.top,
        right: J.right,
        bottom: J.bottom,
        width: J.width,
        height: J.height
      });
    }
    function _(D) {
      return !n || !i.value ? !1 : n.activePortKey.value === `${i.value}:${D}`;
    }
    function T() {
      n && i.value && n.onNodeHover(i.value);
    }
    function M() {
      n && n.hoveredNodeId.value === i.value && n.onNodeHover(null);
    }
    function A() {
      t.data.answerRoute && n?.onOpenAnswerRoute?.(t.data.answerRoute);
    }
    return (D, z) => (w(), C("div", {
      class: _e(["wfn", [
        `wfn--${e.data.kind}`,
        f(up)(e.data.hueVar),
        e.selected && "wfn--selected",
        `is-${e.data.runStatus}`,
        l.value && "wfn--has-tray",
        o.value && "wfn--ports",
        e.data.failedPort && "wfn--has-failport",
        e.data.pinned && "wfn--pinned",
        e.data.failedWired && "wfn--failwired",
        e.data.issue && "wfn--issue",
        r.value && `wfn--boundary wfn--boundary-${r.value}`
      ]]),
      style: Ge(E.value),
      title: e.data.issue || e.data.ref || e.data.title,
      role: "group",
      "aria-label": `${e.data.kindLabel}: ${e.data.title}${e.data.runStatus !== "idle" ? `, ${e.data.runStatus}` : ""}`,
      onMouseenter: T,
      onMouseleave: M
    }, [
      e.data.issue ? (w(), C("span", {
        key: 0,
        class: "wfn-issue",
        title: e.data.issue,
        "aria-hidden": "true"
      }, [
        V(f(se), { icon: "tabler:alert-triangle" })
      ], 8, r2)) : Y("", !0),
      c.value ? (w(), ue(f(Bn), {
        key: 1,
        id: "in-top",
        type: "target",
        position: f(Ee).Top,
        class: "wfn-port wfn-port--in",
        "aria-label": "Connect into step",
        title: "Connect into step"
      }, null, 8, ["position"])) : Y("", !0),
      u.value ? (w(), ue(f(Bn), {
        key: 2,
        id: "in-left",
        type: "target",
        position: f(Ee).Left,
        class: "wfn-port wfn-port--in wfn-port--in-left",
        "aria-label": "Connect into step",
        title: "Connect into step"
      }, null, 8, ["position"])) : Y("", !0),
      z[4] || (z[4] = v("span", {
        class: "wfn-ring",
        "aria-hidden": "true"
      }, null, -1)),
      v("div", s2, [
        v("div", a2, [
          V(f(se), {
            icon: e.data.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          e.data.runStatus === "completed" ? (w(), C("span", l2, [
            V(f(se), { icon: "tabler:check" })
          ])) : e.data.runStatus === "failed" ? (w(), C("span", u2, [
            V(f(se), { icon: "tabler:x" })
          ])) : Y("", !0)
        ]),
        v("div", c2, [
          v("div", d2, [
            v("span", f2, j(d.value), 1),
            v("span", p2, [
              S.value ? (w(), C("span", {
                key: 0,
                class: _e(["wfn-inline-run", [`wfn-inline-run--${S.value.tone}`, e.data.runStatus === "awaiting" && "wfn-await"]])
              }, [
                e.data.runStatus === "awaiting" ? (w(), C("span", h2)) : Y("", !0),
                v("span", null, j(S.value.label), 1)
              ], 2)) : Y("", !0),
              e.data.pinnedOutput ? (w(), C("span", v2, [
                V(f(se), {
                  icon: "tabler:pin-filled",
                  "aria-hidden": "true"
                }),
                z[0] || (z[0] = v("span", null, "Pinned", -1))
              ])) : Y("", !0),
              v("span", g2, [
                V(f(se), { icon: "tabler:grip-vertical" })
              ])
            ])
          ]),
          v("div", m2, j(e.data.title), 1),
          h.value ? (w(), C("div", {
            key: 0,
            class: "wfn-sub",
            title: h.value
          }, j(h.value), 9, y2)) : Y("", !0),
          e.data.runStatus === "awaiting" && e.data.answerRoute ? (w(), C("button", {
            key: 1,
            type: "button",
            class: "wfn-await-action",
            onClick: Re(A, ["stop"])
          }, [
            V(f(se), {
              icon: "tabler:inbox",
              "aria-hidden": "true"
            }),
            z[1] || (z[1] = v("span", null, "Answer in Inbox", -1)),
            V(f(se), {
              icon: "tabler:arrow-up-right",
              "aria-hidden": "true"
            })
          ])) : Y("", !0)
        ])
      ]),
      l.value && g.value.length ? (w(), C("div", w2, [
        (w(!0), C(de, null, Te(g.value, (R) => (w(), C("div", {
          key: R.handleId,
          class: _e(["wfn-port-pill", [
            `wfn-port-pill--${R.tone}`,
            R.isFailed && !R.wired && "is-unwired",
            _(R.portKey) && "is-active"
          ]]),
          "data-port-id": R.portKey,
          onPointerdown: (J) => m(J, R.portKey),
          onClick: (J) => N(J, R.portKey)
        }, [
          V(f(Bn), {
            id: R.handleId,
            type: "source",
            position: R.position,
            class: _e(["wfn-port wfn-port--pill-handle", [`wfn-port--${R.handleId}`, R.isFailed && "wfn-port--failed"]]),
            style: b,
            "aria-label": `Connect from ${R.label}`,
            title: `Connect from ${R.label}`
          }, null, 8, ["id", "position", "class", "aria-label", "title"]),
          z[2] || (z[2] = v("span", {
            class: "wfn-port-dot",
            "aria-hidden": "true"
          }, null, -1)),
          v("span", {
            class: "wfn-port-text",
            title: R.label
          }, j(R.label), 9, k2),
          z[3] || (z[3] = v("span", {
            class: "wfn-port-socket",
            "aria-hidden": "true"
          }, null, -1))
        ], 42, b2))), 128))
      ])) : Y("", !0)
    ], 46, i2));
  }
});
var ml = "http://www.w3.org/1999/xhtml";
const cd = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: ml,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};
function zh(e) {
  var t = e += "", n = t.indexOf(":");
  return n >= 0 && (t = e.slice(0, n)) !== "xmlns" && (e = e.slice(n + 1)), cd.hasOwnProperty(t) ? { space: cd[t], local: e } : e;
}
function _2(e) {
  return function() {
    var t = this.ownerDocument, n = this.namespaceURI;
    return n === ml && t.documentElement.namespaceURI === ml ? t.createElement(e) : t.createElementNS(n, e);
  };
}
function $2(e) {
  return function() {
    return this.ownerDocument.createElementNS(e.space, e.local);
  };
}
function Hh(e) {
  var t = zh(e);
  return (t.local ? $2 : _2)(t);
}
function E2() {
}
function Uh(e) {
  return e == null ? E2 : function() {
    return this.querySelector(e);
  };
}
function x2(e) {
  typeof e != "function" && (e = Uh(e));
  for (var t = this._groups, n = t.length, i = new Array(n), o = 0; o < n; ++o)
    for (var r = t[o], s = r.length, a = i[o] = new Array(s), l, c, u = 0; u < s; ++u)
      (l = r[u]) && (c = e.call(l, l.__data__, u, r)) && ("__data__" in l && (c.__data__ = l.__data__), a[u] = c);
  return new St(i, this._parents);
}
function S2(e) {
  return e == null ? [] : Array.isArray(e) ? e : Array.from(e);
}
function C2() {
  return [];
}
function N2(e) {
  return e == null ? C2 : function() {
    return this.querySelectorAll(e);
  };
}
function I2(e) {
  return function() {
    return S2(e.apply(this, arguments));
  };
}
function M2(e) {
  typeof e == "function" ? e = I2(e) : e = N2(e);
  for (var t = this._groups, n = t.length, i = [], o = [], r = 0; r < n; ++r)
    for (var s = t[r], a = s.length, l, c = 0; c < a; ++c)
      (l = s[c]) && (i.push(e.call(l, l.__data__, c, s)), o.push(l));
  return new St(i, o);
}
function T2(e) {
  return function() {
    return this.matches(e);
  };
}
function qh(e) {
  return function(t) {
    return t.matches(e);
  };
}
var O2 = Array.prototype.find;
function A2(e) {
  return function() {
    return O2.call(this.children, e);
  };
}
function R2() {
  return this.firstElementChild;
}
function D2(e) {
  return this.select(e == null ? R2 : A2(typeof e == "function" ? e : qh(e)));
}
var P2 = Array.prototype.filter;
function L2() {
  return Array.from(this.children);
}
function B2(e) {
  return function() {
    return P2.call(this.children, e);
  };
}
function V2(e) {
  return this.selectAll(e == null ? L2 : B2(typeof e == "function" ? e : qh(e)));
}
function F2(e) {
  typeof e != "function" && (e = T2(e));
  for (var t = this._groups, n = t.length, i = new Array(n), o = 0; o < n; ++o)
    for (var r = t[o], s = r.length, a = i[o] = [], l, c = 0; c < s; ++c)
      (l = r[c]) && e.call(l, l.__data__, c, r) && a.push(l);
  return new St(i, this._parents);
}
function Wh(e) {
  return new Array(e.length);
}
function z2() {
  return new St(this._enter || this._groups.map(Wh), this._parents);
}
function Tr(e, t) {
  this.ownerDocument = e.ownerDocument, this.namespaceURI = e.namespaceURI, this._next = null, this._parent = e, this.__data__ = t;
}
Tr.prototype = {
  constructor: Tr,
  appendChild: function(e) {
    return this._parent.insertBefore(e, this._next);
  },
  insertBefore: function(e, t) {
    return this._parent.insertBefore(e, t);
  },
  querySelector: function(e) {
    return this._parent.querySelector(e);
  },
  querySelectorAll: function(e) {
    return this._parent.querySelectorAll(e);
  }
};
function H2(e) {
  return function() {
    return e;
  };
}
function U2(e, t, n, i, o, r) {
  for (var s = 0, a, l = t.length, c = r.length; s < c; ++s)
    (a = t[s]) ? (a.__data__ = r[s], i[s] = a) : n[s] = new Tr(e, r[s]);
  for (; s < l; ++s)
    (a = t[s]) && (o[s] = a);
}
function q2(e, t, n, i, o, r, s) {
  var a, l, c = /* @__PURE__ */ new Map(), u = t.length, d = r.length, h = new Array(u), p;
  for (a = 0; a < u; ++a)
    (l = t[a]) && (h[a] = p = s.call(l, l.__data__, a, t) + "", c.has(p) ? o[a] = l : c.set(p, l));
  for (a = 0; a < d; ++a)
    p = s.call(e, r[a], a, r) + "", (l = c.get(p)) ? (i[a] = l, l.__data__ = r[a], c.delete(p)) : n[a] = new Tr(e, r[a]);
  for (a = 0; a < u; ++a)
    (l = t[a]) && c.get(h[a]) === l && (o[a] = l);
}
function W2(e) {
  return e.__data__;
}
function j2(e, t) {
  if (!arguments.length) return Array.from(this, W2);
  var n = t ? q2 : U2, i = this._parents, o = this._groups;
  typeof e != "function" && (e = H2(e));
  for (var r = o.length, s = new Array(r), a = new Array(r), l = new Array(r), c = 0; c < r; ++c) {
    var u = i[c], d = o[c], h = d.length, p = G2(e.call(u, u && u.__data__, c, i)), g = p.length, b = a[c] = new Array(g), y = s[c] = new Array(g), E = l[c] = new Array(h);
    n(u, d, b, y, E, p, t);
    for (var S = 0, $ = 0, m, N; S < g; ++S)
      if (m = b[S]) {
        for (S >= $ && ($ = S + 1); !(N = y[$]) && ++$ < g; ) ;
        m._next = N || null;
      }
  }
  return s = new St(s, i), s._enter = a, s._exit = l, s;
}
function G2(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function Y2() {
  return new St(this._exit || this._groups.map(Wh), this._parents);
}
function X2(e, t, n) {
  var i = this.enter(), o = this, r = this.exit();
  return typeof e == "function" ? (i = e(i), i && (i = i.selection())) : i = i.append(e + ""), t != null && (o = t(o), o && (o = o.selection())), n == null ? r.remove() : n(r), i && o ? i.merge(o).order() : o;
}
function K2(e) {
  for (var t = e.selection ? e.selection() : e, n = this._groups, i = t._groups, o = n.length, r = i.length, s = Math.min(o, r), a = new Array(o), l = 0; l < s; ++l)
    for (var c = n[l], u = i[l], d = c.length, h = a[l] = new Array(d), p, g = 0; g < d; ++g)
      (p = c[g] || u[g]) && (h[g] = p);
  for (; l < o; ++l)
    a[l] = n[l];
  return new St(a, this._parents);
}
function Z2() {
  for (var e = this._groups, t = -1, n = e.length; ++t < n; )
    for (var i = e[t], o = i.length - 1, r = i[o], s; --o >= 0; )
      (s = i[o]) && (r && s.compareDocumentPosition(r) ^ 4 && r.parentNode.insertBefore(s, r), r = s);
  return this;
}
function J2(e) {
  e || (e = Q2);
  function t(d, h) {
    return d && h ? e(d.__data__, h.__data__) : !d - !h;
  }
  for (var n = this._groups, i = n.length, o = new Array(i), r = 0; r < i; ++r) {
    for (var s = n[r], a = s.length, l = o[r] = new Array(a), c, u = 0; u < a; ++u)
      (c = s[u]) && (l[u] = c);
    l.sort(t);
  }
  return new St(o, this._parents).order();
}
function Q2(e, t) {
  return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function eN() {
  var e = arguments[0];
  return arguments[0] = this, e.apply(null, arguments), this;
}
function tN() {
  return Array.from(this);
}
function nN() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var i = e[t], o = 0, r = i.length; o < r; ++o) {
      var s = i[o];
      if (s) return s;
    }
  return null;
}
function oN() {
  let e = 0;
  for (const t of this) ++e;
  return e;
}
function iN() {
  return !this.node();
}
function rN(e) {
  for (var t = this._groups, n = 0, i = t.length; n < i; ++n)
    for (var o = t[n], r = 0, s = o.length, a; r < s; ++r)
      (a = o[r]) && e.call(a, a.__data__, r, o);
  return this;
}
function sN(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function aN(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function lN(e, t) {
  return function() {
    this.setAttribute(e, t);
  };
}
function uN(e, t) {
  return function() {
    this.setAttributeNS(e.space, e.local, t);
  };
}
function cN(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttribute(e) : this.setAttribute(e, n);
  };
}
function dN(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttributeNS(e.space, e.local) : this.setAttributeNS(e.space, e.local, n);
  };
}
function fN(e, t) {
  var n = zh(e);
  if (arguments.length < 2) {
    var i = this.node();
    return n.local ? i.getAttributeNS(n.space, n.local) : i.getAttribute(n);
  }
  return this.each((t == null ? n.local ? aN : sN : typeof t == "function" ? n.local ? dN : cN : n.local ? uN : lN)(n, t));
}
function jh(e) {
  return e.ownerDocument && e.ownerDocument.defaultView || e.document && e || e.defaultView;
}
function pN(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function hN(e, t, n) {
  return function() {
    this.style.setProperty(e, t, n);
  };
}
function vN(e, t, n) {
  return function() {
    var i = t.apply(this, arguments);
    i == null ? this.style.removeProperty(e) : this.style.setProperty(e, i, n);
  };
}
function gN(e, t, n) {
  return arguments.length > 1 ? this.each((t == null ? pN : typeof t == "function" ? vN : hN)(e, t, n ?? "")) : mN(this.node(), e);
}
function mN(e, t) {
  return e.style.getPropertyValue(t) || jh(e).getComputedStyle(e, null).getPropertyValue(t);
}
function yN(e) {
  return function() {
    delete this[e];
  };
}
function wN(e, t) {
  return function() {
    this[e] = t;
  };
}
function bN(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? delete this[e] : this[e] = n;
  };
}
function kN(e, t) {
  return arguments.length > 1 ? this.each((t == null ? yN : typeof t == "function" ? bN : wN)(e, t)) : this.node()[e];
}
function Gh(e) {
  return e.trim().split(/^|\s+/);
}
function cu(e) {
  return e.classList || new Yh(e);
}
function Yh(e) {
  this._node = e, this._names = Gh(e.getAttribute("class") || "");
}
Yh.prototype = {
  add: function(e) {
    var t = this._names.indexOf(e);
    t < 0 && (this._names.push(e), this._node.setAttribute("class", this._names.join(" ")));
  },
  remove: function(e) {
    var t = this._names.indexOf(e);
    t >= 0 && (this._names.splice(t, 1), this._node.setAttribute("class", this._names.join(" ")));
  },
  contains: function(e) {
    return this._names.indexOf(e) >= 0;
  }
};
function Xh(e, t) {
  for (var n = cu(e), i = -1, o = t.length; ++i < o; ) n.add(t[i]);
}
function Kh(e, t) {
  for (var n = cu(e), i = -1, o = t.length; ++i < o; ) n.remove(t[i]);
}
function _N(e) {
  return function() {
    Xh(this, e);
  };
}
function $N(e) {
  return function() {
    Kh(this, e);
  };
}
function EN(e, t) {
  return function() {
    (t.apply(this, arguments) ? Xh : Kh)(this, e);
  };
}
function xN(e, t) {
  var n = Gh(e + "");
  if (arguments.length < 2) {
    for (var i = cu(this.node()), o = -1, r = n.length; ++o < r; ) if (!i.contains(n[o])) return !1;
    return !0;
  }
  return this.each((typeof t == "function" ? EN : t ? _N : $N)(n, t));
}
function SN() {
  this.textContent = "";
}
function CN(e) {
  return function() {
    this.textContent = e;
  };
}
function NN(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.textContent = t ?? "";
  };
}
function IN(e) {
  return arguments.length ? this.each(e == null ? SN : (typeof e == "function" ? NN : CN)(e)) : this.node().textContent;
}
function MN() {
  this.innerHTML = "";
}
function TN(e) {
  return function() {
    this.innerHTML = e;
  };
}
function ON(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.innerHTML = t ?? "";
  };
}
function AN(e) {
  return arguments.length ? this.each(e == null ? MN : (typeof e == "function" ? ON : TN)(e)) : this.node().innerHTML;
}
function RN() {
  this.nextSibling && this.parentNode.appendChild(this);
}
function DN() {
  return this.each(RN);
}
function PN() {
  this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function LN() {
  return this.each(PN);
}
function BN(e) {
  var t = typeof e == "function" ? e : Hh(e);
  return this.select(function() {
    return this.appendChild(t.apply(this, arguments));
  });
}
function VN() {
  return null;
}
function FN(e, t) {
  var n = typeof e == "function" ? e : Hh(e), i = t == null ? VN : typeof t == "function" ? t : Uh(t);
  return this.select(function() {
    return this.insertBefore(n.apply(this, arguments), i.apply(this, arguments) || null);
  });
}
function zN() {
  var e = this.parentNode;
  e && e.removeChild(this);
}
function HN() {
  return this.each(zN);
}
function UN() {
  var e = this.cloneNode(!1), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function qN() {
  var e = this.cloneNode(!0), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function WN(e) {
  return this.select(e ? qN : UN);
}
function jN(e) {
  return arguments.length ? this.property("__data__", e) : this.node().__data__;
}
function GN(e) {
  return function(t) {
    e.call(this, t, this.__data__);
  };
}
function YN(e) {
  return e.trim().split(/^|\s+/).map(function(t) {
    var n = "", i = t.indexOf(".");
    return i >= 0 && (n = t.slice(i + 1), t = t.slice(0, i)), { type: t, name: n };
  });
}
function XN(e) {
  return function() {
    var t = this.__on;
    if (t) {
      for (var n = 0, i = -1, o = t.length, r; n < o; ++n)
        r = t[n], (!e.type || r.type === e.type) && r.name === e.name ? this.removeEventListener(r.type, r.listener, r.options) : t[++i] = r;
      ++i ? t.length = i : delete this.__on;
    }
  };
}
function KN(e, t, n) {
  return function() {
    var i = this.__on, o, r = GN(t);
    if (i) {
      for (var s = 0, a = i.length; s < a; ++s)
        if ((o = i[s]).type === e.type && o.name === e.name) {
          this.removeEventListener(o.type, o.listener, o.options), this.addEventListener(o.type, o.listener = r, o.options = n), o.value = t;
          return;
        }
    }
    this.addEventListener(e.type, r, n), o = { type: e.type, name: e.name, value: t, listener: r, options: n }, i ? i.push(o) : this.__on = [o];
  };
}
function ZN(e, t, n) {
  var i = YN(e + ""), o, r = i.length, s;
  if (arguments.length < 2) {
    var a = this.node().__on;
    if (a) {
      for (var l = 0, c = a.length, u; l < c; ++l)
        for (o = 0, u = a[l]; o < r; ++o)
          if ((s = i[o]).type === u.type && s.name === u.name)
            return u.value;
    }
    return;
  }
  for (a = t ? KN : XN, o = 0; o < r; ++o) this.each(a(i[o], t, n));
  return this;
}
function Zh(e, t, n) {
  var i = jh(e), o = i.CustomEvent;
  typeof o == "function" ? o = new o(t, n) : (o = i.document.createEvent("Event"), n ? (o.initEvent(t, n.bubbles, n.cancelable), o.detail = n.detail) : o.initEvent(t, !1, !1)), e.dispatchEvent(o);
}
function JN(e, t) {
  return function() {
    return Zh(this, e, t);
  };
}
function QN(e, t) {
  return function() {
    return Zh(this, e, t.apply(this, arguments));
  };
}
function eI(e, t) {
  return this.each((typeof t == "function" ? QN : JN)(e, t));
}
function* tI() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var i = e[t], o = 0, r = i.length, s; o < r; ++o)
      (s = i[o]) && (yield s);
}
var nI = [null];
function St(e, t) {
  this._groups = e, this._parents = t;
}
function oI() {
  return this;
}
St.prototype = {
  constructor: St,
  select: x2,
  selectAll: M2,
  selectChild: D2,
  selectChildren: V2,
  filter: F2,
  data: j2,
  enter: z2,
  exit: Y2,
  join: X2,
  merge: K2,
  selection: oI,
  order: Z2,
  sort: J2,
  call: eN,
  nodes: tN,
  node: nN,
  size: oN,
  empty: iN,
  each: rN,
  attr: fN,
  style: gN,
  property: kN,
  classed: xN,
  text: IN,
  html: AN,
  raise: DN,
  lower: LN,
  append: BN,
  insert: FN,
  remove: HN,
  clone: WN,
  datum: jN,
  on: ZN,
  dispatch: eI,
  [Symbol.iterator]: tI
};
function ai(e) {
  return typeof e == "string" ? new St([[document.querySelector(e)]], [document.documentElement]) : new St([[e]], nI);
}
function iI(e) {
  let t;
  for (; t = e.sourceEvent; ) e = t;
  return e;
}
function dd(e, t) {
  if (e = iI(e), t === void 0 && (t = e.currentTarget), t) {
    var n = t.ownerSVGElement || t;
    if (n.createSVGPoint) {
      var i = n.createSVGPoint();
      return i.x = e.clientX, i.y = e.clientY, i = i.matrixTransform(t.getScreenCTM().inverse()), [i.x, i.y];
    }
    if (t.getBoundingClientRect) {
      var o = t.getBoundingClientRect();
      return [e.clientX - o.left - t.clientLeft, e.clientY - o.top - t.clientTop];
    }
  }
  return [e.pageX, e.pageY];
}
var rI = { value: () => {
} };
function Jh() {
  for (var e = 0, t = arguments.length, n = {}, i; e < t; ++e) {
    if (!(i = arguments[e] + "") || i in n || /[\s.]/.test(i)) throw new Error("illegal type: " + i);
    n[i] = [];
  }
  return new ar(n);
}
function ar(e) {
  this._ = e;
}
function sI(e, t) {
  return e.trim().split(/^|\s+/).map(function(n) {
    var i = "", o = n.indexOf(".");
    if (o >= 0 && (i = n.slice(o + 1), n = n.slice(0, o)), n && !t.hasOwnProperty(n)) throw new Error("unknown type: " + n);
    return { type: n, name: i };
  });
}
ar.prototype = Jh.prototype = {
  constructor: ar,
  on: function(e, t) {
    var n = this._, i = sI(e + "", n), o, r = -1, s = i.length;
    if (arguments.length < 2) {
      for (; ++r < s; ) if ((o = (e = i[r]).type) && (o = aI(n[o], e.name))) return o;
      return;
    }
    if (t != null && typeof t != "function") throw new Error("invalid callback: " + t);
    for (; ++r < s; )
      if (o = (e = i[r]).type) n[o] = fd(n[o], e.name, t);
      else if (t == null) for (o in n) n[o] = fd(n[o], e.name, null);
    return this;
  },
  copy: function() {
    var e = {}, t = this._;
    for (var n in t) e[n] = t[n].slice();
    return new ar(e);
  },
  call: function(e, t) {
    if ((o = arguments.length - 2) > 0) for (var n = new Array(o), i = 0, o, r; i < o; ++i) n[i] = arguments[i + 2];
    if (!this._.hasOwnProperty(e)) throw new Error("unknown type: " + e);
    for (r = this._[e], i = 0, o = r.length; i < o; ++i) r[i].value.apply(t, n);
  },
  apply: function(e, t, n) {
    if (!this._.hasOwnProperty(e)) throw new Error("unknown type: " + e);
    for (var i = this._[e], o = 0, r = i.length; o < r; ++o) i[o].value.apply(t, n);
  }
};
function aI(e, t) {
  for (var n = 0, i = e.length, o; n < i; ++n)
    if ((o = e[n]).name === t)
      return o.value;
}
function fd(e, t, n) {
  for (var i = 0, o = e.length; i < o; ++i)
    if (e[i].name === t) {
      e[i] = rI, e = e.slice(0, i).concat(e.slice(i + 1));
      break;
    }
  return n != null && e.push({ name: t, value: n }), e;
}
const lI = { passive: !1 }, li = { capture: !0, passive: !1 };
function Xs(e) {
  e.stopImmediatePropagation();
}
function ro(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function uI(e) {
  var t = e.document.documentElement, n = ai(e).on("dragstart.drag", ro, li);
  "onselectstart" in t ? n.on("selectstart.drag", ro, li) : (t.__noselect = t.style.MozUserSelect, t.style.MozUserSelect = "none");
}
function cI(e, t) {
  var n = e.document.documentElement, i = ai(e).on("dragstart.drag", null);
  t && (i.on("click.drag", ro, li), setTimeout(function() {
    i.on("click.drag", null);
  }, 0)), "onselectstart" in n ? i.on("selectstart.drag", null) : (n.style.MozUserSelect = n.__noselect, delete n.__noselect);
}
const qi = (e) => () => e;
function yl(e, {
  sourceEvent: t,
  subject: n,
  target: i,
  identifier: o,
  active: r,
  x: s,
  y: a,
  dx: l,
  dy: c,
  dispatch: u
}) {
  Object.defineProperties(this, {
    type: { value: e, enumerable: !0, configurable: !0 },
    sourceEvent: { value: t, enumerable: !0, configurable: !0 },
    subject: { value: n, enumerable: !0, configurable: !0 },
    target: { value: i, enumerable: !0, configurable: !0 },
    identifier: { value: o, enumerable: !0, configurable: !0 },
    active: { value: r, enumerable: !0, configurable: !0 },
    x: { value: s, enumerable: !0, configurable: !0 },
    y: { value: a, enumerable: !0, configurable: !0 },
    dx: { value: l, enumerable: !0, configurable: !0 },
    dy: { value: c, enumerable: !0, configurable: !0 },
    _: { value: u }
  });
}
yl.prototype.on = function() {
  var e = this._.on.apply(this._, arguments);
  return e === this._ ? this : e;
};
function dI(e) {
  return !e.ctrlKey && !e.button;
}
function fI() {
  return this.parentNode;
}
function pI(e, t) {
  return t ?? { x: e.x, y: e.y };
}
function hI() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function vI() {
  var e = dI, t = fI, n = pI, i = hI, o = {}, r = Jh("start", "drag", "end"), s = 0, a, l, c, u, d = 0;
  function h(m) {
    m.on("mousedown.drag", p).filter(i).on("touchstart.drag", y).on("touchmove.drag", E, lI).on("touchend.drag touchcancel.drag", S).style("touch-action", "none").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  function p(m, N) {
    if (!(u || !e.call(this, m, N))) {
      var _ = $(this, t.call(this, m, N), m, N, "mouse");
      _ && (ai(m.view).on("mousemove.drag", g, li).on("mouseup.drag", b, li), uI(m.view), Xs(m), c = !1, a = m.clientX, l = m.clientY, _("start", m));
    }
  }
  function g(m) {
    if (ro(m), !c) {
      var N = m.clientX - a, _ = m.clientY - l;
      c = N * N + _ * _ > d;
    }
    o.mouse("drag", m);
  }
  function b(m) {
    ai(m.view).on("mousemove.drag mouseup.drag", null), cI(m.view, c), ro(m), o.mouse("end", m);
  }
  function y(m, N) {
    if (e.call(this, m, N)) {
      var _ = m.changedTouches, T = t.call(this, m, N), M = _.length, A, D;
      for (A = 0; A < M; ++A)
        (D = $(this, T, m, N, _[A].identifier, _[A])) && (Xs(m), D("start", m, _[A]));
    }
  }
  function E(m) {
    var N = m.changedTouches, _ = N.length, T, M;
    for (T = 0; T < _; ++T)
      (M = o[N[T].identifier]) && (ro(m), M("drag", m, N[T]));
  }
  function S(m) {
    var N = m.changedTouches, _ = N.length, T, M;
    for (u && clearTimeout(u), u = setTimeout(function() {
      u = null;
    }, 500), T = 0; T < _; ++T)
      (M = o[N[T].identifier]) && (Xs(m), M("end", m, N[T]));
  }
  function $(m, N, _, T, M, A) {
    var D = r.copy(), z = dd(A || _, N), R, J, k;
    if ((k = n.call(m, new yl("beforestart", {
      sourceEvent: _,
      target: h,
      identifier: M,
      active: s,
      x: z[0],
      y: z[1],
      dx: 0,
      dy: 0,
      dispatch: D
    }), T)) != null)
      return R = k.x - z[0] || 0, J = k.y - z[1] || 0, function I(x, P, L) {
        var U = z, te;
        switch (x) {
          case "start":
            o[M] = I, te = s++;
            break;
          case "end":
            delete o[M], --s;
          case "drag":
            z = dd(L || P, N), te = s;
            break;
        }
        D.call(
          x,
          m,
          new yl(x, {
            sourceEvent: P,
            subject: k,
            target: h,
            identifier: M,
            active: te,
            x: z[0] + R,
            y: z[1] + J,
            dx: z[0] - U[0],
            dy: z[1] - U[1],
            dispatch: D
          }),
          T
        );
      };
  }
  return h.filter = function(m) {
    return arguments.length ? (e = typeof m == "function" ? m : qi(!!m), h) : e;
  }, h.container = function(m) {
    return arguments.length ? (t = typeof m == "function" ? m : qi(m), h) : t;
  }, h.subject = function(m) {
    return arguments.length ? (n = typeof m == "function" ? m : qi(m), h) : n;
  }, h.touchable = function(m) {
    return arguments.length ? (i = typeof m == "function" ? m : qi(!!m), h) : i;
  }, h.on = function() {
    var m = r.on.apply(r, arguments);
    return m === r ? h : m;
  }, h.clickDistance = function(m) {
    return arguments.length ? (d = (m = +m) * m, h) : Math.sqrt(d);
  }, h;
}
var Un = /* @__PURE__ */ ((e) => (e.Line = "line", e.Handle = "handle", e))(Un || {});
function gI({ width: e, prevWidth: t, height: n, prevHeight: i, invertX: o, invertY: r }) {
  const s = e - t, a = n - i, l = [s > 0 ? 1 : s < 0 ? -1 : 0, a > 0 ? 1 : a < 0 ? -1 : 0];
  return s && o && (l[0] = l[0] * -1), a && r && (l[1] = l[1] * -1), l;
}
const mI = {
  [Un.Line]: "right",
  [Un.Handle]: "bottom-right"
}, yI = {
  [Un.Line]: "borderColor",
  [Un.Handle]: "backgroundColor"
}, wI = {
  name: "ResizeControl",
  compatConfig: { MODE: 3 }
}, pd = /* @__PURE__ */ Ce({
  ...wI,
  props: {
    nodeId: {},
    color: {},
    minWidth: { default: 10 },
    minHeight: { default: 10 },
    maxWidth: { default: Number.MAX_VALUE },
    maxHeight: { default: Number.MAX_VALUE },
    position: {},
    variant: { default: "handle" },
    shouldResize: {},
    keepAspectRatio: { type: [Boolean, Number], default: !1 },
    autoScale: { type: Boolean, default: !0 },
    handleClassName: {},
    handleStyle: {},
    lineClassName: {},
    lineStyle: {},
    isVisible: { type: Boolean }
  },
  emits: ["resizeStart", "resize", "resizeEnd"],
  setup(e, { emit: t }) {
    const n = e, i = { width: 0, height: 0, x: 0, y: 0 }, o = {
      ...i,
      pointerX: 0,
      pointerY: 0,
      aspectRatio: 1
    }, { findNode: r, emits: s, viewport: a, noDragClassName: l } = Ue(), c = Sh(), u = G();
    let d = o, h = i;
    const p = De(() => n.position ?? mI[n.variant]), g = W(() => p.value.split("-")), b = De(() => n.color ? { [yI[n.variant]]: n.color } : {}), y = De(() => n.variant === Un.Handle), E = W(() => y.value && n.autoScale ? `${Math.max(1 / a.value.zoom, 1)}` : void 0);
    return rp((S) => {
      if (!u.value || !n.nodeId)
        return;
      const $ = ai(u.value), m = p.value.includes("right") || p.value.includes("left"), N = p.value.includes("bottom") || p.value.includes("top"), _ = p.value.includes("left"), T = p.value.includes("top"), M = vI().on("start", (A) => {
        const D = r(n.nodeId), { xSnapped: z, ySnapped: R } = c(A);
        h = {
          width: D?.dimensions.width ?? 0,
          height: D?.dimensions.height ?? 0,
          x: D?.position.x ?? 0,
          y: D?.position.y ?? 0
        }, d = {
          ...h,
          pointerX: z,
          pointerY: R,
          aspectRatio: h.width / h.height
        }, t("resizeStart", { event: A, params: h });
      }).on("drag", (A) => {
        var D;
        const { xSnapped: z, ySnapped: R } = c(A), J = r(n.nodeId);
        if (J) {
          const k = [], {
            pointerX: I,
            pointerY: x,
            width: P,
            height: L,
            x: U,
            y: te,
            aspectRatio: Q
          } = d, { x: le, y: Z, width: ie, height: ne } = h, ee = Math.floor(m ? z - I : 0), X = Math.floor(N ? R - x : 0);
          let q = un(P + (_ ? -ee : ee), n.minWidth, n.maxWidth), ce = un(L + (T ? -X : X), n.minHeight, n.maxHeight);
          if (n.keepAspectRatio) {
            const F = q / ce;
            let O = Q;
            typeof n.keepAspectRatio == "number" && F !== n.keepAspectRatio && (O = n.keepAspectRatio);
            const H = m && N, K = m && !N, pe = N && !m;
            q = F <= O && H || pe ? ce * O : q, ce = F > O && H || K ? q / O : ce, q >= n.maxWidth ? (q = n.maxWidth, ce = n.maxWidth / O) : q <= n.minWidth && (q = n.minWidth, ce = n.minWidth / O), ce >= n.maxHeight ? (ce = n.maxHeight, q = n.maxHeight * O) : ce <= n.minHeight && (ce = n.minHeight, q = n.minHeight * O);
          }
          const be = q !== ie, Ae = ce !== ne;
          if (_ || T) {
            const F = _ ? U - (q - P) : U, O = T ? te - (ce - L) : te, H = F !== le && be, K = O !== Z && Ae;
            if (H || K) {
              const pe = {
                id: J.id,
                type: "position",
                from: J.position,
                position: {
                  x: H ? F : le,
                  y: K ? O : Z
                }
              };
              k.push(pe), h.x = pe.position.x, h.y = pe.position.y;
            }
          }
          if (n.nodeId && (be || Ae)) {
            const F = {
              id: n.nodeId,
              type: "dimensions",
              updateStyle: !0,
              resizing: !0,
              dimensions: {
                width: q,
                height: ce
              }
            };
            k.push(F), h.width = q, h.height = ce;
          }
          if (k.length === 0)
            return;
          const we = gI({
            width: h.width,
            prevWidth: ie,
            height: h.height,
            prevHeight: ne,
            invertX: _,
            invertY: T
          }), xe = { ...h, direction: we };
          if (((D = n.shouldResize) == null ? void 0 : D.call(n, A, xe)) === !1)
            return;
          t("resize", { event: A, params: xe }), s.nodesChange(k);
        }
      }).on("end", (A) => {
        if (n.nodeId) {
          const D = {
            id: n.nodeId,
            type: "dimensions",
            resizing: !1
          };
          t("resizeEnd", { event: A, params: h }), s.nodesChange([D]);
        }
      });
      $.call(M), S(() => {
        $.on(".drag", null);
      });
    }), (S, $) => (w(), C("div", {
      ref_key: "resizeControlRef",
      ref: u,
      class: _e(["vue-flow__resize-control", [...g.value, S.variant, f(l)]]),
      style: Ge({
        ...b.value,
        scale: E.value
      })
    }, [
      Ye(S.$slots, "default")
    ], 6));
  }
}), bI = {
  name: "NodeResizer",
  compatConfig: { MODE: 3 },
  inheritAttrs: !1
}, Qh = /* @__PURE__ */ Ce({
  ...bI,
  props: {
    nodeId: {},
    color: {},
    handleClassName: {},
    handleStyle: {},
    lineClassName: {},
    lineStyle: {},
    isVisible: { type: Boolean, default: !0 },
    minWidth: {},
    minHeight: {},
    maxWidth: {},
    maxHeight: {},
    shouldResize: {},
    keepAspectRatio: { type: [Boolean, Number] },
    autoScale: { type: Boolean, default: !0 }
  },
  emits: ["resizeStart", "resize", "resizeEnd"],
  setup(e, { emit: t }) {
    const n = e, { findNode: i, emits: o } = Ue(), r = ["top-left", "top-right", "bottom-left", "bottom-right"], s = ["top", "right", "bottom", "left"], a = Tt(ru, null), l = De(() => typeof n.nodeId == "string" ? n.nodeId : a), c = W(() => i(l.value));
    return Ne(
      [
        () => n.minWidth,
        () => n.minHeight,
        () => n.maxWidth,
        () => n.maxHeight,
        () => {
          var u;
          return !!((u = c.value) != null && u.dimensions.width) && !!c.value.dimensions.height;
        }
      ],
      ([u, d, h, p, g]) => {
        const b = c.value;
        if (b && g) {
          const y = {
            id: b.id,
            type: "dimensions",
            updateStyle: !0,
            dimensions: {
              width: b.dimensions.width,
              height: b.dimensions.height
            }
          };
          u && b.dimensions.width < u && (y.dimensions.width = u), d && b.dimensions.height < d && (y.dimensions.height = d), h && b.dimensions.width > h && (y.dimensions.width = h), p && b.dimensions.height > p && (y.dimensions.height = p), (y.dimensions.width !== b.dimensions.width || y.dimensions.height !== b.dimensions.height) && o.nodesChange([y]);
        }
      },
      { flush: "post", immediate: !0 }
    ), (u, d) => u.isVisible ? (w(), C(de, { key: 0 }, [
      (w(), C(de, null, Te(s, (h) => V(pd, {
        key: h,
        class: _e(u.lineClassName),
        style: Ge(u.lineStyle),
        "node-id": l.value,
        position: h,
        variant: f(Un).Line,
        color: u.color,
        "min-width": u.minWidth,
        "min-height": u.minHeight,
        "max-width": u.maxWidth,
        "max-height": u.maxHeight,
        "should-resize": u.shouldResize,
        "keep-aspect-ratio": u.keepAspectRatio,
        "auto-scale": u.autoScale,
        onResizeStart: d[0] || (d[0] = (p) => t("resizeStart", p)),
        onResize: d[1] || (d[1] = (p) => t("resize", p)),
        onResizeEnd: d[2] || (d[2] = (p) => t("resizeEnd", p))
      }, null, 8, ["class", "style", "node-id", "position", "variant", "color", "min-width", "min-height", "max-width", "max-height", "should-resize", "keep-aspect-ratio", "auto-scale"])), 64)),
      (w(), C(de, null, Te(r, (h) => V(pd, {
        key: h,
        class: _e(u.handleClassName),
        style: Ge(u.handleStyle),
        "node-id": l.value,
        position: h,
        color: u.color,
        "min-width": u.minWidth,
        "min-height": u.minHeight,
        "max-width": u.maxWidth,
        "max-height": u.maxHeight,
        "should-resize": u.shouldResize,
        "keep-aspect-ratio": u.keepAspectRatio,
        "auto-scale": u.autoScale,
        onResizeStart: d[3] || (d[3] = (p) => t("resizeStart", p)),
        onResize: d[4] || (d[4] = (p) => t("resize", p)),
        onResizeEnd: d[5] || (d[5] = (p) => t("resizeEnd", p))
      }, null, 8, ["class", "style", "node-id", "position", "color", "min-width", "min-height", "max-width", "max-height", "should-resize", "keep-aspect-ratio", "auto-scale"])), 64))
    ], 64)) : Y("", !0);
  }
}), du = [
  { key: "amber", hue: "var(--wf-amber)" },
  { key: "teal", hue: "var(--wf-teal)" },
  { key: "blue", hue: "var(--wf-blue)" },
  { key: "violet", hue: "var(--wf-violet)" },
  { key: "rose", hue: "var(--wf-rose)" },
  { key: "slate", hue: "var(--wf-muted)" }
];
function kI(e) {
  return du.find((t) => t.key === e)?.hue || "var(--wf-amber)";
}
function fu(e) {
  return `wf-note--${du.find((n) => n.key === e)?.key || "amber"}`;
}
const ev = 200, tv = 120, nv = "wfPersistNoteSize";
function ov(e, t) {
  const n = W(() => kI(t().color)), i = Tt(nv, null);
  function o(r) {
    const s = r.params;
    i?.(e, s.x, s.y, s.width, s.height);
  }
  return { hue: n, onResizeEnd: o };
}
const _I = ["source"], $I = {
  key: 1,
  class: "wf-note-empty"
}, iv = /* @__PURE__ */ Ce({
  __name: "NoteNode",
  props: {
    id: {},
    data: {},
    selected: { type: Boolean }
  },
  setup(e) {
    const t = e, { hue: n, onResizeEnd: i } = ov(t.id, () => t.data);
    return je(() => {
      jr("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
      });
    }), (o, r) => (w(), C(de, null, [
      V(f(Qh), {
        "min-width": f(ev),
        "min-height": f(tv),
        "is-visible": !!e.selected,
        color: f(n),
        onResizeEnd: f(i)
      }, null, 8, ["min-width", "min-height", "is-visible", "color", "onResizeEnd"]),
      v("div", {
        class: _e(["wf-note", [e.selected && "wf-note--selected", f(fu)(e.data.color)]])
      }, [
        t.data.text ? (w(), C("wc-render-markdown", {
          key: 0,
          class: "wf-note-md",
          source: t.data.text
        }, null, 8, _I)) : (w(), C("div", $I, "Empty note — write markdown in the panel"))
      ], 2)
    ], 64));
  }
}), EI = { class: "wf-frame-title" }, rv = /* @__PURE__ */ Ce({
  __name: "FrameNode",
  props: {
    id: {},
    data: {},
    selected: { type: Boolean }
  },
  setup(e) {
    const t = e, { hue: n, onResizeEnd: i } = ov(t.id, () => t.data), o = W(() => (t.data.text || "").split(`
`)[0]?.trim() || "");
    return (r, s) => (w(), C(de, null, [
      V(f(Qh), {
        "min-width": f(ev),
        "min-height": f(tv),
        "is-visible": !!e.selected,
        color: f(n),
        onResizeEnd: f(i)
      }, null, 8, ["min-width", "min-height", "is-visible", "color", "onResizeEnd"]),
      v("div", {
        class: _e(["wf-frame", [e.selected && "wf-frame--selected", f(fu)(e.data.color)]])
      }, [
        v("div", EI, j(o.value || "Frame"), 1)
      ], 2)
    ], 64));
  }
}), xI = { class: "wf-container-head" }, SI = { class: "wf-container-kind" }, CI = {
  key: 0,
  class: "wf-container-label"
}, sv = /* @__PURE__ */ Ce({
  __name: "ContainerNode",
  props: {
    data: {}
  },
  setup(e) {
    return (t, n) => (w(), C("div", {
      class: _e(["wf-container", `wf-container--${e.data.kind}`])
    }, [
      v("div", xI, [
        V(f(se), {
          icon: e.data.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"]),
        v("span", SI, j(e.data.kind === "cycle" ? "Loop" : "For each"), 1),
        e.data.label ? (w(), C("span", CI, j(e.data.label), 1)) : Y("", !0)
      ])
    ], 2));
  }
});
function NI(e, t, n, i, o, r, s = 1) {
  const a = n - e, l = i - t, c = Math.max(Math.hypot(a, l), 1);
  let u = -l / c, d = a / c;
  d > 0 && (u = -u, d = -d);
  const h = 48 / Math.max(s, 0.1);
  return {
    x: e + a * 0.35 + u * h,
    y: t + l * 0.35 + d * h
  };
}
function Or(e, t) {
  return Lt(e) || t === "error" ? "err" : lu(e);
}
function II(e, t, n, i, o) {
  const s = t + 14, a = Math.max(o, e + 20), l = i - s, c = l >= 0 ? 1 : -1;
  if (Math.abs(l) < 20) {
    const h = i, p = Math.min(10, Math.max(4, Math.abs(h - t) / 2));
    return { path: `M ${e} ${t} L ${e} ${h - p} Q ${e} ${h} ${e + p} ${h} L ${n} ${i}`, labelX: (e + n) / 2, labelY: h, isBus: !0 };
  }
  const u = n >= a ? 1 : -1;
  return {
    path: [
      `M ${e} ${t}`,
      `L ${e} ${s - 10}`,
      `Q ${e} ${s} ${e + 10} ${s}`,
      `L ${a - 10} ${s}`,
      `Q ${a} ${s} ${a} ${s + c * 10}`,
      `L ${a} ${i - c * 10}`,
      `Q ${a} ${i} ${a + u * 10} ${i}`,
      `L ${n} ${i}`
    ].join(" "),
    labelX: a,
    labelY: (s + i) / 2,
    isBus: !0
  };
}
function MI(e, t, n, i, o, r = 20) {
  const a = t + 14, l = i - Math.max(16, r);
  if (l <= a + 20) {
    const [h, p, g] = as({
      sourceX: e,
      sourceY: t,
      sourcePosition: Ee.Bottom,
      targetX: n,
      targetY: i,
      targetPosition: Ee.Top
    });
    return { path: h, labelX: p, labelY: g, isBus: !1 };
  }
  const c = o >= e ? 1 : -1, u = n >= o ? 1 : -1;
  return {
    path: [
      `M ${e} ${t}`,
      `L ${e} ${a - 10}`,
      `Q ${e} ${a} ${e + c * 10} ${a}`,
      `L ${o - c * 10} ${a}`,
      `Q ${o} ${a} ${o} ${a + 10}`,
      `L ${o} ${l - 10}`,
      `Q ${o} ${l} ${o + u * 10} ${l}`,
      `L ${n - u * 10} ${l}`,
      `Q ${n} ${l} ${n} ${l + 10}`,
      `L ${n} ${i}`
    ].join(" "),
    labelX: o,
    labelY: (a + l) / 2,
    isBus: !0
  };
}
function TI(e) {
  const {
    sourceX: t,
    sourceY: n,
    sourcePosition: i,
    targetX: o,
    targetY: r,
    targetPosition: s,
    curvature: a,
    tone: l,
    busX: c,
    bypassLaneX: u,
    bypassLandOffset: d
  } = e;
  if (l === "err" && i === Ee.Bottom && s === Ee.Left && o > t + 24) {
    const b = c != null ? Math.min(o - 36, Math.max(c, t + 28)) : (t + o) / 2;
    return II(t, n, o, r, b);
  }
  if (u != null && i === Ee.Bottom && s === Ee.Top && r - n > 150)
    return MI(t, n, o, r, u, d);
  const [h, p, g] = as({
    sourceX: t,
    sourceY: n,
    sourcePosition: i,
    targetX: o,
    targetY: r,
    targetPosition: s,
    curvature: a
  });
  return { path: h, labelX: p, labelY: g, isBus: !1 };
}
const OI = ["d"], AI = ["title"], av = /* @__PURE__ */ Ce({
  __name: "MappingCompletenessEdge",
  props: {
    id: {},
    sourceNode: {},
    targetNode: {},
    source: {},
    target: {},
    type: {},
    label: { type: [String, Object, Function] },
    style: {},
    selected: { type: Boolean },
    sourcePosition: {},
    targetPosition: {},
    sourceHandleId: {},
    targetHandleId: {},
    animated: { type: Boolean },
    updatable: { type: Boolean },
    markerStart: {},
    markerEnd: {},
    curvature: {},
    interactionWidth: {},
    data: {},
    events: {},
    labelStyle: {},
    labelShowBg: { type: Boolean },
    labelBgStyle: {},
    labelBgPadding: {},
    labelBgBorderRadius: {},
    sourceX: {},
    sourceY: {},
    targetX: {},
    targetY: {}
  },
  setup(e) {
    const t = e, { getViewport: n } = Ue(), i = Tt(uu, null), o = W(() => {
      const S = t.data?.targetOffset || 0;
      return (t.targetPosition || Ee.Top) === Ee.Top ? t.targetX + S : t.targetX;
    }), r = W(() => TI({
      sourceX: t.sourceX,
      sourceY: t.sourceY,
      sourcePosition: t.sourcePosition || Ee.Bottom,
      targetX: o.value,
      targetY: t.targetY,
      targetPosition: t.targetPosition || Ee.Top,
      curvature: t.curvature,
      tone: t.data?.tone,
      busX: t.data?.busX,
      bypassLaneX: t.data?.bypassLaneX,
      bypassLandOffset: t.data?.bypassLandOffset
    })), s = W(() => t.data?.unmappedRequired?.length || 0), a = W(() => t.data?.contractUnavailable === !0), l = W(() => t.data?.runPill || ""), c = W(() => {
      const S = i?.activePortKey.value || null, $ = i?.hoveredNodeId.value || (S ? S.split(":")[0] : null), m = `${t.source}:${t.data?.sourcePort || ""}`, N = !!S && S === m, _ = !!$ && (t.source === $ || t.target === $), T = t.data?.dimmed === !0 || !!S && !N || !S && !!$ && !_, M = t.data?.highlighted === !0 || N || !S && _;
      return { dimmed: T, highlighted: M };
    }), u = W(() => t.data?.tone === "err" && !c.value.dimmed), d = W(() => i?.hoveredEdgeId.value === t.id), h = W(() => !i?.readOnly.value && !l.value), p = W(() => d.value || t.selected === !0), g = W(() => NI(
      t.sourceX,
      t.sourceY,
      o.value,
      t.targetY,
      r.value.labelX,
      r.value.labelY,
      n().zoom
    ));
    function b(S) {
      S.stopPropagation(), i?.onEdgeInsert(t.id, { x: S.clientX, y: S.clientY });
    }
    function y() {
      i?.onEdgeHover(t.id);
    }
    function E() {
      i?.hoveredEdgeId.value === t.id && i.onEdgeHover(null);
    }
    return (S, $) => (w(), C(de, null, [
      v("g", {
        class: _e([c.value.dimmed && "wf-edge--dim", c.value.highlighted && "wf-edge--highlight"])
      }, [
        u.value ? (w(), C("path", {
          key: 0,
          d: r.value.path,
          class: "wf-edge-halo",
          fill: "none"
        }, null, 8, OI)) : Y("", !0),
        V(f(yi), {
          id: e.id,
          path: r.value.path,
          label: e.label,
          "label-x": r.value.labelX,
          "label-y": r.value.labelY,
          "label-style": e.labelStyle,
          "label-show-bg": e.labelShowBg,
          "label-bg-style": e.labelBgStyle,
          "label-bg-padding": e.labelBgPadding,
          "label-bg-border-radius": e.labelBgBorderRadius,
          "marker-start": e.markerStart,
          "marker-end": e.markerEnd,
          "interaction-width": e.interactionWidth
        }, null, 8, ["id", "path", "label", "label-x", "label-y", "label-style", "label-show-bg", "label-bg-style", "label-bg-padding", "label-bg-border-radius", "marker-start", "marker-end", "interaction-width"])
      ], 2),
      l.value ? (w(), ue(f(js), { key: 0 }, {
        default: ae(() => [
          v("span", {
            class: "wf-edge-run-pill",
            style: Ge({ transform: `translate(-50%, -50%) translate(${r.value.labelX}px, ${r.value.labelY}px)` })
          }, j(l.value), 5)
        ]),
        _: 1
      })) : Y("", !0),
      h.value ? (w(), ue(f(js), { key: 1 }, {
        default: ae(() => [
          v("button", {
            type: "button",
            class: _e(["wf-edge-insert-btn", { "is-visible": p.value }]),
            title: "Insert step on this connection",
            "aria-label": "Insert step on this connection",
            style: Ge({ transform: `translate(-50%, -50%) translate(${r.value.labelX}px, ${r.value.labelY}px)` }),
            onMouseenter: y,
            onMouseleave: E,
            onClick: b
          }, [
            V(f(se), {
              icon: "tabler:plus",
              "aria-hidden": "true"
            })
          ], 38)
        ]),
        _: 1
      })) : Y("", !0),
      s.value || a.value ? (w(), ue(f(js), { key: 2 }, {
        default: ae(() => [
          v("span", {
            class: _e(["wf-edge-completeness-badge", a.value && "is-contract-unavailable"]),
            title: a.value ? "This step’s input fields are unavailable" : `${s.value} required field${s.value === 1 ? "" : "s"} need mapping`,
            style: Ge({ transform: `translate(-50%, -50%) translate(${g.value.x}px, ${g.value.y}px)` })
          }, j(a.value ? "!" : s.value), 15, AI)
        ]),
        _: 1
      })) : Y("", !0)
    ], 64));
  }
});
function Et(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : null;
}
function go(e) {
  if (typeof e == "string") {
    const t = e.trim();
    if (!t) return null;
    try {
      return Et(JSON.parse(t));
    } catch {
      return null;
    }
  }
  return Et(e);
}
function pu(e) {
  const t = e.type;
  return typeof t == "string" && t ? t : Array.isArray(t) && t.length && typeof t[0] == "string" ? t[0] : Et(e.properties) ? "object" : "any";
}
function lv(e, t, n, i, o) {
  const r = Et(e.properties);
  if (!r) return [];
  const s = [];
  for (const [a, l] of Object.entries(r)) {
    const c = Et(l) || {}, u = n ? `${n}.${a}` : a, d = pu(c), h = d === "object" && Et(c.properties) && i + 1 < o ? lv(c, t, u, i + 1, o) : [];
    s.push({
      name: a,
      path: u,
      expr: `${t}.${u}`,
      type: d,
      description: typeof c.description == "string" ? c.description : void 0,
      depth: i,
      children: h,
      expandable: h.length > 0
    });
  }
  return s;
}
function uv(e, t = "output", n = 4) {
  const i = go(e);
  return i ? lv(i, t, "", 0, n) : [];
}
function RI(e, t = "output") {
  const n = go(e);
  if (!n || Et(n.properties)) return null;
  const i = pu(n);
  return i === "object" ? null : {
    name: t,
    path: "",
    expr: t,
    type: i,
    description: typeof n.description == "string" ? n.description : void 0,
    depth: 0,
    children: [],
    expandable: !1
  };
}
function bi(e) {
  const t = go(e);
  if (!t) return [];
  const n = Et(t.properties);
  if (!n) return [];
  const i = new Set(Array.isArray(t.required) ? t.required.map(String) : []), o = [];
  for (const [r, s] of Object.entries(n)) {
    const a = Et(s) || {};
    o.push({
      key: r,
      title: typeof a.title == "string" && a.title ? a.title : r,
      type: typeof a.type == "string" ? a.type : void 0,
      required: i.has(r),
      description: typeof a.description == "string" ? a.description : void 0
    });
  }
  return o;
}
function DI(e, t) {
  const n = e ?? "";
  if (t === "number" || t === "integer") {
    const i = Number(n);
    return Number.isFinite(i) && n.trim() !== "" ? String(i) : "0";
  }
  return t === "boolean" ? n === "true" || n === "1" ? "true" : "false" : JSON.stringify(String(n));
}
function cv(e) {
  return e.mode === "skip" ? null : e.mode === "expr" ? (e.value || "").trim() || null : (e.value ?? "") === "" ? null : DI(e.value, e.type);
}
function wl(e) {
  const t = [];
  for (const n of e) {
    if (!n.key) continue;
    const i = cv(n);
    i !== null && t.push(`${n.key}: ${i}`);
  }
  return t.length ? `{ ${t.join(", ")} }` : "";
}
function PI(e) {
  return e.map((t) => ({ key: t.key, mode: t.required ? "static" : "skip", value: "", type: t.type }));
}
function hu(e, t) {
  const n = new Map(t.map((o) => [o.key, o])), i = [];
  for (const o of e) {
    if (!o.required) continue;
    const r = n.get(o.key);
    (!r || cv(r) === null) && i.push(o.title || o.key);
  }
  return i;
}
function LI(e, t) {
  const n = hu(e, t);
  return n.length ? `${n.length} required field${n.length === 1 ? "" : "s"} unmapped` : "";
}
function dv(e, t, n = "output") {
  const i = go(e), o = i ? Et(i.properties) : null;
  if (!o) return [];
  const r = [];
  for (const s of bi(t)) {
    const a = Et(o[s.key]);
    if (!a) continue;
    const l = pu(a), c = s.type || "any";
    vu(l, c) && r.push({ key: s.key, mode: "expr", value: `${n}.${s.key}`, type: s.type });
  }
  return r;
}
function vu(e, t) {
  if (e === t) return !0;
  const n = /* @__PURE__ */ new Set(["number", "integer"]);
  return !!(n.has(e) && n.has(t) || e === "any" || t === "any");
}
function BI(e, t) {
  return !e || !t || e === "any" || t === "any" ? "neutral" : vu(e, t) ? "ok" : "mismatch";
}
function gu(e) {
  const t = (i) => {
    const o = i.trim();
    return !o || o === "input" || o === "output" ? "" : o;
  };
  if (typeof e == "string") return t(e);
  const n = Et(e);
  return n && typeof n.expr == "string" ? t(n.expr) : "";
}
function VI(e, t, n) {
  if (!e || !t) return e;
  const i = (a) => /[A-Za-z0-9_$]/.test(a);
  let o = "", r = "", s = 0;
  for (; s < e.length; ) {
    const a = e[s];
    if (r) {
      o += a, a === r && e[s - 1] !== "\\" && (r = ""), s++;
      continue;
    }
    if (a === '"' || a === "'" || a === "`") {
      r = a, o += a, s++;
      continue;
    }
    if (e.startsWith(t, s) && (s === 0 || !i(e[s - 1])) && (s + t.length >= e.length || !i(e[s + t.length]))) {
      o += n, s += t.length;
      continue;
    }
    o += a, s++;
  }
  return o;
}
function FI(e, t) {
  const n = [];
  let i = 0, o = "", r = 0;
  for (let s = 0; s < e.length; s++) {
    const a = e[s];
    if (o) {
      if (a === "\\") {
        s++;
        continue;
      }
      a === o && (o = "");
      continue;
    }
    if (a === '"' || a === "'" || a === "`") {
      o = a;
      continue;
    }
    if (a === "(" || a === "[" || a === "{") {
      i++;
      continue;
    }
    if (a === ")" || a === "]" || a === "}") {
      if (i--, i < 0) return null;
      continue;
    }
    a === t && i === 0 && (n.push(e.slice(r, s)), r = s + 1);
  }
  return i !== 0 || o ? null : (n.push(e.slice(r)), n);
}
function zI(e) {
  let t = 0, n = "";
  for (let i = 0; i < e.length; i++) {
    const o = e[i];
    if (n) {
      if (o === "\\") {
        i++;
        continue;
      }
      o === n && (n = "");
      continue;
    }
    if (o === '"' || o === "'" || o === "`") {
      n = o;
      continue;
    }
    if (o === "(" || o === "[" || o === "{") {
      t++;
      continue;
    }
    if (o === ")" || o === "]" || o === "}") {
      t--;
      continue;
    }
    if (o === ":" && t === 0) return i;
  }
  return -1;
}
function fv(e) {
  const t = (e || "").trim();
  if (!t.startsWith("{") || !t.endsWith("}")) return null;
  const n = t.slice(1, -1).trim();
  if (!n) return [];
  const i = FI(n, ",");
  if (i === null) return null;
  const o = [];
  for (const r of i) {
    const s = r.trim();
    if (!s) continue;
    const a = zI(s);
    if (a < 0) return null;
    let l = s.slice(0, a).trim();
    const c = s.slice(a + 1).trim();
    if (!c || ((l.startsWith('"') && l.endsWith('"') || l.startsWith("'") && l.endsWith("'")) && (l = l.slice(1, -1)), !/^[A-Za-z_$][A-Za-z0-9_$]*$/.test(l))) return null;
    o.push({ key: l, rhs: c });
  }
  return o;
}
function bl(e, t) {
  const n = bi(e), i = PI(n), o = (t || "").trim();
  if (!o) return { rows: i, raw: "" };
  const r = fv(o);
  if (!r) return { rows: i, raw: o };
  if (n.length) {
    const s = new Set(n.map((c) => c.key));
    if (r.some((c) => !s.has(c.key))) return { rows: i, raw: o };
    const a = new Map(r.map((c) => [c.key, c.rhs]));
    return { rows: i.map((c) => a.has(c.key) ? { key: c.key, mode: "expr", value: a.get(c.key), type: c.type } : c), raw: "" };
  }
  return { rows: r.map((s) => ({ key: s.key, mode: "expr", value: s.rhs })), raw: "" };
}
const hd = 500, HI = new Set(Object.values(Sp));
function pv(e) {
  const t = gu(e);
  return t ? VI(t, "input", "output") : "";
}
function hv() {
  return { nodes: {}, edges: {}, notes: {}, positions: {}, viewport: null, direction: "TB", params: {}, labels: [], headSeq: 0, definitionEditSeq: 0, canUndo: !1, canRedo: !1 };
}
function kt(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function at(e, t = 0) {
  const n = Number(e);
  return Number.isFinite(n) ? n : t;
}
const UI = /* @__PURE__ */ new Set([
  "block",
  "branch",
  "cycle",
  "combine",
  "for_each",
  "flow",
  "start",
  "finish",
  "error"
]);
function qI(e) {
  return typeof e == "string" && UI.has(e) ? e : null;
}
function vv(e) {
  const t = kt(e), n = hv();
  for (const s of Array.isArray(t.nodes) ? t.nodes : []) {
    const a = gv(kt(s));
    a && (n.nodes[a.id] = a);
  }
  for (const s of Array.isArray(t.edges) ? t.edges : []) {
    const a = mv(kt(s));
    a && (n.edges[a.id] = a);
  }
  for (const s of Array.isArray(t.notes) ? t.notes : []) {
    const a = yv(kt(s));
    a && (n.notes[a.id] = a);
  }
  const i = kt(t.layout), o = kt(i.positions ?? t.layout);
  for (const [s, a] of Object.entries(o)) {
    const l = kt(a);
    "x" in l && "y" in l && (n.positions[s] = wv(l));
  }
  const r = kt(t.viewport ?? i.viewport);
  return ("zoom" in r || "x" in r && "y" in r) && (n.viewport = { x: at(r.x), y: at(r.y), zoom: at(r.zoom, 1) }), n.direction = i.direction === "LR" ? "LR" : "TB", n.params = kt(t.params), n.labels = Array.isArray(t.labels) ? t.labels.filter((s) => typeof s == "string") : [], n.headSeq = at(t.head_seq), n.definitionEditSeq = at(t.definition_edit_seq), n.canUndo = t.can_undo === !0, n.canRedo = t.can_redo === !0, n;
}
function gv(e) {
  const t = String(e.id || ""), n = qI(e.kind);
  if (!t || !n) return null;
  const i = { id: t, kind: n, title: String(e.title ?? "Step") };
  e.ref != null && (i.ref = String(e.ref)), e.ref_label != null && (i.ref_label = String(e.ref_label)), e.config != null && (i.config = kt(e.config));
  for (const o of Xr)
    e[o] !== void 0 && e[o] !== !1 && (i[o] = e[o]);
  return e.input_schema !== void 0 && (i.input_schema = e.input_schema), e.output_schema !== void 0 && (i.output_schema = e.output_schema), e.config_schema !== void 0 && (i.config_schema = e.config_schema), e.icon != null && (i.icon = String(e.icon)), e.pinned != null && (i.pinned = e.pinned === !0), e.deletable != null && (i.deletable = e.deletable === !0), e.boundary != null && typeof e.boundary == "object" && (i.boundary = e.boundary), e.child_interface != null && typeof e.child_interface == "object" && (i.child_interface = e.child_interface), Array.isArray(e.ports) && (i.ports = e.ports), i;
}
function mv(e) {
  const t = String(e.id || ""), n = String(e.source_id || ""), i = String(e.target_id || "");
  if (!t || !n || !i) return null;
  const o = { id: t, source_id: n, target_id: i };
  return e.source_port != null && (o.source_port = String(e.source_port)), e.target_port != null && (o.target_port = String(e.target_port)), e.transform != null && (o.transform = pv(e.transform)), o;
}
function yv(e) {
  const t = String(e.id || "");
  if (!t) return null;
  const n = { id: t, text: String(e.body ?? "") };
  return e.kind === "frame" ? n.kind = "frame" : e.kind === "note" && (n.kind = "note"), e.width != null && (n.width = at(e.width)), e.height != null && (n.height = at(e.height)), e.color != null && e.color !== "" && (n.color = String(e.color)), n;
}
function wv(e) {
  const t = { x: at(e.x), y: at(e.y) };
  return e.width != null && (t.width = at(e.width)), e.height != null && (t.height = at(e.height)), t;
}
function lr(e, t) {
  const n = kt(t.body);
  switch (t.type) {
    case Be.NODE_ADDED: {
      const i = gv(n);
      return i ? (e.nodes = { ...e.nodes, [i.id]: i }, { changed: !0, unknown: !1 }) : { changed: !1, unknown: !1 };
    }
    case Be.NODE_UPDATED: {
      const i = String(n.id || ""), o = e.nodes[i];
      if (!o) return { changed: !1, unknown: !1 };
      const r = {};
      for (const s of ["kind", "title", "ref", "ref_label", "config", "input_schema", "output_schema", "config_schema", "icon", "pinned", "deletable", "boundary", "child_interface", "ports"])
        s in n && (r[s] = n[s]);
      for (const s of Xr)
        s in n && (r[s] = n[s] === !1 ? void 0 : n[s]);
      return e.nodes = { ...e.nodes, [i]: { ...o, ...r } }, { changed: !0, unknown: !1 };
    }
    case Be.NODE_REMOVED: {
      const i = String(n.id || "");
      if (!e.nodes[i]) return { changed: !1, unknown: !1 };
      const o = { ...e.nodes };
      delete o[i], e.nodes = o;
      const r = { ...e.positions };
      return delete r[i], e.positions = r, e.edges = Object.fromEntries(
        Object.entries(e.edges).filter(([, s]) => s.source_id !== i && s.target_id !== i)
      ), { changed: !0, unknown: !1 };
    }
    case Be.EDGE_ADDED: {
      const i = mv(n);
      return i ? (e.edges = { ...e.edges, [i.id]: i }, { changed: !0, unknown: !1 }) : { changed: !1, unknown: !1 };
    }
    case Be.EDGE_UPDATED: {
      const i = String(n.id || ""), o = e.edges[i];
      if (!o) return { changed: !1, unknown: !1 };
      const r = {};
      for (const s of ["source_id", "target_id", "source_port", "target_port"])
        s in n && (r[s] = n[s]);
      return "transform" in n && (r.transform = pv(n.transform)), e.edges = { ...e.edges, [i]: { ...o, ...r } }, { changed: !0, unknown: !1 };
    }
    case Be.EDGE_REMOVED: {
      const i = String(n.id || "");
      if (!e.edges[i]) return { changed: !1, unknown: !1 };
      const o = { ...e.edges };
      return delete o[i], e.edges = o, { changed: !0, unknown: !1 };
    }
    case Be.NOTE_ADDED: {
      const i = yv(n);
      return i ? (e.notes = { ...e.notes, [i.id]: i }, { changed: !0, unknown: !1 }) : { changed: !1, unknown: !1 };
    }
    case Be.NOTE_UPDATED: {
      const i = String(n.id || ""), o = e.notes[i];
      if (!o) return { changed: !1, unknown: !1 };
      const r = {};
      return "body" in n ? r.text = String(n.body ?? "") : "text" in n && (r.text = String(n.text ?? "")), (n.kind === "frame" || n.kind === "note") && (r.kind = n.kind), "width" in n && (r.width = at(n.width)), "height" in n && (r.height = at(n.height)), "color" in n && (r.color = String(n.color ?? "")), e.notes = { ...e.notes, [i]: { ...o, ...r } }, { changed: !0, unknown: !1 };
    }
    case Be.NOTE_REMOVED: {
      const i = String(n.id || "");
      if (!e.notes[i]) return { changed: !1, unknown: !1 };
      const o = { ...e.notes };
      return delete o[i], e.notes = o, { changed: !0, unknown: !1 };
    }
    case Be.LAYOUT_POSITION_SET: {
      const i = String(n.node_id || "");
      if (!i) return { changed: !1, unknown: !1 };
      const o = e.positions[i], r = wv(n);
      return o && (r.width == null && o.width != null && (r.width = o.width), r.height == null && o.height != null && (r.height = o.height)), e.positions = { ...e.positions, [i]: r }, { changed: !0, unknown: !1 };
    }
    case Be.LAYOUT_POSITION_CLEARED: {
      const i = String(n.node_id || "");
      if (!e.positions[i]) return { changed: !1, unknown: !1 };
      const o = { ...e.positions };
      return delete o[i], e.positions = o, { changed: !0, unknown: !1 };
    }
    case Be.LAYOUT_VIEWPORT_SET:
      return e.viewport = { x: at(n.x), y: at(n.y), zoom: at(n.zoom, 1) }, { changed: !0, unknown: !1 };
    case Be.LAYOUT_DIRECTION_SET:
      return e.direction = n.direction === "LR" ? "LR" : "TB", { changed: !0, unknown: !1 };
    case Be.PARAM_SET: {
      const i = String(n.key || "");
      return i ? (e.params = { ...e.params, [i]: n.value }, { changed: !0, unknown: !1 }) : { changed: !1, unknown: !1 };
    }
    case Be.LABELS_SET:
      return e.labels = Array.isArray(n.labels) ? n.labels.filter((i) => typeof i == "string") : [], { changed: !0, unknown: !1 };
    case Be.VERSION_PUBLISHED:
    case Be.VERSION_RESTORED:
      return { changed: !1, unknown: !1 };
    default:
      return { changed: !1, unknown: !0 };
  }
}
function Ar(e, t) {
  for (const n of t) lr(e, { type: Sp[n.type], body: n.body });
}
class WI {
  doc = hv();
  lastAppliedSeq = 0;
  echoes = [];
  confirmed = null;
  pending = /* @__PURE__ */ new Map();
  nextEdit = 0;
  historySeq = 0;
  // Confirmed events that no /state answer covers yet.
  tail = [];
  // Pending edits are an ordered projection over the sequenced server document.
  // Both HTTP and realtime fold into the same base; neither can replace an edit
  // that has not yet been acknowledged by its HTTP response.
  stageCommands(t) {
    this.confirmed || (this.confirmed = this.copyDoc(this.doc));
    const n = ++this.nextEdit;
    return this.pending.set(n, t), this.projectPending(), n;
  }
  rejectCommands(t) {
    this.pending.delete(t), this.projectPending();
  }
  copyDoc(t) {
    return { ...t, nodes: Object.fromEntries(Object.entries(t.nodes).map(([n, i]) => [n, { ...i }])) };
  }
  projectPending() {
    if (this.confirmed) {
      this.doc = this.copyDoc(this.confirmed);
      for (const t of this.pending.values()) Ar(this.doc, t);
      this.pending.size || (this.confirmed = null);
    }
  }
  // Reset to a fetched /state snapshot. It reflects everything at or below its
  // head_seq; confirmed events and undo/redo cursors beyond that stay in the doc.
  reset(t) {
    const { canUndo: n, canRedo: i } = this.doc;
    this.doc = vv(t), this.doc.headSeq >= this.historySeq ? this.historySeq = this.doc.headSeq : Object.assign(this.doc, { canUndo: n, canRedo: i }), this.tail = this.tail.filter((o) => o.seq > this.doc.headSeq);
    for (const o of this.tail)
      lr(this.doc, o), this.advanceHead(o);
    this.lastAppliedSeq = this.doc.headSeq, this.echoes = [], this.confirmed = this.pending.size ? this.doc : null, this.projectPending();
  }
  // The server command/event mapping identifies definition edits. Publication and
  // restore markers advance only the raw head and refresh version metadata.
  advanceHead(t) {
    t.seq > this.doc.headSeq && (this.doc.headSeq = t.seq), HI.has(t.type) && t.seq > this.doc.definitionEditSeq && (this.doc.definitionEditSeq = t.seq);
  }
  // Record that the local user just committed a node to (x, y), so the matching
  // broadcast echo is suppressed. Coordinates are rounded to match the command.
  recordLayoutEcho(t, n, i, o = Date.now()) {
    this.echoes.push({ nodeId: t, x: Math.round(n), y: Math.round(i), ts: o });
  }
  pruneEchoes(t) {
    this.echoes.length && (this.echoes = this.echoes.filter((n) => t - n.ts <= hd));
  }
  matchEcho(t, n, i, o) {
    const r = this.echoes.findIndex(
      (s) => s.nodeId === t && s.x === Math.round(n) && s.y === Math.round(i) && o - s.ts <= hd
    );
    return r < 0 ? !1 : (this.echoes.splice(r, 1), !0);
  }
  // Apply a batch of events (from an apply response or the topic). Events are
  // ordered by seq; duplicates and own echoes are handled per the invariants above.
  ingest(t, n = {}) {
    this.confirmed && (this.doc = this.confirmed);
    const i = n.now ?? Date.now();
    this.pruneEchoes(i);
    const o = [...t].sort((l, c) => l.seq - c.seq), r = [];
    let s = !1, a = !1;
    for (const l of o) {
      if (l.seq <= this.lastAppliedSeq) continue;
      if (this.tail.push(l), l.type === Be.LAYOUT_POSITION_SET) {
        const u = kt(l.body), d = String(u.node_id || "");
        if (d && this.matchEcho(d, at(u.x), at(u.y), i)) {
          this.confirmed && lr(this.doc, l), this.lastAppliedSeq = l.seq, this.advanceHead(l);
          continue;
        }
      }
      const c = lr(this.doc, l);
      this.lastAppliedSeq = l.seq, this.advanceHead(l), c.unknown || l.type === Be.VERSION_PUBLISHED || l.type === Be.VERSION_RESTORED ? s = !0 : c.changed && (r.push(l), a = !0);
    }
    return this.projectPending(), { applied: r, needsRefetch: s, changed: a };
  }
  // Fold an apply/undo/redo response: patch the doc from its events, then take the
  // authoritative undo/redo/head cursors from the envelope.
  applyResponse(t, n = Date.now(), i) {
    i !== void 0 && this.pending.delete(i);
    const o = this.ingest(t.events || [], { now: n });
    return this.confirmed && (this.doc = this.confirmed), Number.isFinite(t.head_seq) && (this.doc.headSeq = Math.max(this.doc.headSeq, t.head_seq), this.doc.definitionEditSeq = Math.max(this.doc.definitionEditSeq, t.head_seq), this.lastAppliedSeq = Math.max(this.lastAppliedSeq, t.head_seq)), t.head_seq >= this.historySeq && (this.historySeq = t.head_seq, this.doc.canUndo = t.can_undo === !0, this.doc.canRedo = t.can_redo === !0), this.projectPending(), o;
  }
}
function ui(e, t) {
  if (Object.is(e, t)) return !0;
  if (!e || !t || typeof e != "object" || typeof t != "object") return !1;
  if (Array.isArray(e) || Array.isArray(t))
    return Array.isArray(e) && Array.isArray(t) && e.length === t.length && e.every((r, s) => ui(r, t[s]));
  const n = e, i = t, o = Object.keys(n);
  return o.length === Object.keys(i).length && o.every((r) => Object.hasOwn(i, r) && ui(n[r], i[r]));
}
function vd(e) {
  const t = e.length === 1 ? e[0] : null;
  return t?.type === "node.update" && typeof t.body.id == "string" ? t.body.id : null;
}
function jI({ engine: e, request: t, rebuild: n, recover: i, checkpoint: o }) {
  const r = [];
  let s = null, a = null, l = !1;
  const c = () => o?.([...s ? [s.commands] : [], ...r.map((b) => b.commands)]);
  async function u() {
    for (; r.length; ) {
      const b = r.shift();
      s = b;
      try {
        c(), e.applyResponse(await t(b.commands), Date.now(), b.stage), b.resolve(!0), s = null, c(), n();
      } catch (y) {
        l = !0, r.unshift(b), s = null, await i(y);
        for (const E of r) E.resolve(!1);
        return !1;
      }
    }
    return !0;
  }
  function d() {
    return !a && !l && (a = Promise.resolve().then(u).finally(() => {
      a = null, r.length && !l && d();
    })), a ?? Promise.resolve(!l);
  }
  const g = Object.assign((b, y = !1) => {
    if (!b.length) return Promise.resolve(!0);
    const E = vd(b);
    let S;
    if (E) {
      for (let $ = r.length - 1; $ >= 0; $--) {
        const m = vd(r[$].commands);
        if (!m) break;
        if (m === E) {
          S = r[$];
          break;
        }
      }
      if (!S && !r.length && s && ui(s.commands, b)) return s.done;
    }
    if (S) {
      const $ = [{ ...b[0], body: { ...S.commands[0].body, ...b[0].body } }];
      if (ui(S.commands, $)) return S.done;
      e.rejectCommands(S.stage), S.commands = $, S.stage = e.stageCommands($);
    } else {
      let $;
      const m = new Promise((N) => {
        $ = N;
      });
      S = { commands: b, stage: e.stageCommands(b), done: m, resolve: $ }, r.push(S);
    }
    try {
      c();
    } catch ($) {
      return l = !0, i($).then(() => {
        for (const m of r) m.resolve(!1);
      }), S.done;
    }
    return n(y), l ? S.resolve(!1) : d(), S.done;
  }, { flush: async () => {
    do
      if (!await d()) return !1;
    while (s || r.length);
    return !0;
  }, pending: !1 });
  return Object.defineProperty(g, "pending", { get: () => !!s || r.length > 0 }), g;
}
function gd(e) {
  const t = [];
  for (const n of e) {
    const i = n.length === 1 ? n[0] : null;
    let o = !1;
    if (i?.type === He.NODE_UPDATE)
      for (let r = t.length - 1; r >= 0; r--) {
        const s = t[r].length === 1 ? t[r][0] : null;
        if (s?.type !== He.NODE_UPDATE) break;
        if (s.body.id === i.body.id) {
          t[r] = [{ ...i, body: { ...s.body, ...i.body } }], o = !0;
          break;
        }
      }
    o || t.push(n);
  }
  return t;
}
const GI = new Set(Object.values(He));
function YI(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return typeof t.type == "string" && GI.has(t.type) && !!t.body && typeof t.body == "object" && !Array.isArray(t.body);
}
class XI {
  constructor(t, n, i) {
    this.storage = i, this.key = `kickside.workflow-edits.v1:${encodeURIComponent(t)}:${encodeURIComponent(n)}`;
  }
  key;
  write(t) {
    t.length ? this.storage.setItem(this.key, JSON.stringify(gd(t))) : this.storage.removeItem(this.key);
  }
  read(t) {
    const n = JSON.parse(this.storage.getItem(this.key) ?? "[]");
    if (!Array.isArray(n) || !n.every((o) => Array.isArray(o) && o.every(YI)))
      throw new Error("Invalid pending Workflow edits. The recovery record has been retained.");
    const i = JSON.parse(JSON.stringify(t));
    return gd(n).flatMap((o) => {
      const r = o.filter((a) => {
        const l = String(a.body.id || "");
        return a.type === He.NODE_ADD ? !i.nodes[l] : a.type === He.EDGE_ADD ? !i.edges[l] : a.type === He.NOTE_ADD ? !i.notes[l] : !0;
      }), s = JSON.parse(JSON.stringify(i));
      return Ar(i, r), ui(s, i) ? [] : [r];
    });
  }
}
const Rr = /* @__PURE__ */ new Map();
async function KI(e) {
  const t = Rr.get(e);
  t && await t.flush();
}
function ZI(e, t) {
  Rr.set(e, t);
}
function JI(e, t) {
  const n = () => {
    e.flush();
  }, i = () => {
    document.visibilityState === "hidden" && n();
  };
  je(() => {
    window.addEventListener("pagehide", n), document.addEventListener("visibilitychange", i);
  }), rt(() => {
    window.removeEventListener("pagehide", n), document.removeEventListener("visibilitychange", i), e.flush().then(() => {
      Rr.get(t()) === e && Rr.delete(t());
    });
  });
}
function bv(e) {
  const t = e.trim();
  return !t || /\s/.test(t) ? !1 : t.includes(":") ? !0 : /^[a-z0-9_-]+(\.[a-z0-9_-]+){2,}$/i.test(t);
}
function QI(e) {
  const t = e.split(":").pop() || e, n = t.split(".").pop() || t;
  return n.split("/").pop() || n;
}
function mu(e) {
  return e.replace(/[_-]+/g, " ").replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/\s+/g, " ").trim().split(" ").map((t) => t && t[0].toUpperCase() + t.slice(1)).join(" ");
}
function tt(e, t) {
  const n = (e || "").trim();
  if (n && !bv(n)) return n;
  const i = n || (t || "").trim();
  return i ? mu(QI(i)) || i : "";
}
function md(e) {
  return !!e && (typeof e.type == "string" || !!e.properties && typeof e.properties == "object");
}
function yu(e, t) {
  const n = ic(e), i = ic(t);
  if (!md(n) || !md(i)) return { status: "neutral" };
  const o = n.type, r = i.type;
  if (o && r && !Fw(o, r))
    return { status: "error", message: `Type mismatch: upstream emits ${o}, this step expects ${r}.` };
  if (o === "any" || r === "any") return { status: "ok" };
  if (r === "object" || !!i.properties && !r) {
    const a = n.properties || {};
    for (const l of i.required || [])
      if (!(l in a))
        return { status: "error", message: `Missing field “${l}”: upstream output has no “${l}”.` };
  }
  return { status: "ok" };
}
function eM(e, t) {
  return yu(e, t).status === "error" ? "needs-mapping" : "ok";
}
const kv = /* @__PURE__ */ new Set(["out-bottom", "out-right", "in-top", "in-left"]);
function Dr(e) {
  return !!e && kv.has(e);
}
function $n(e) {
  const t = e || void 0;
  return t && !kv.has(t) ? t : void 0;
}
function _v(e, t) {
  if (!e.source || !e.target || e.source === e.target) return !1;
  const n = $n(e.sourceHandle), i = $n(e.targetHandle);
  return !t.some((o) => !(e.id != null && o.id === e.id) && o.source_id === e.source && o.target_id === e.target && $n(o.source_port) === n && $n(o.target_port) === i);
}
function tM(e, t, n) {
  const i = bi(t), o = i.filter((u) => u.required).map((u) => u.title || u.key);
  if (!o.length) return { required: o, unmappedRequired: [] };
  const r = gu(e.transform), s = bl(t, r), a = r.trim() ? [] : dv(n, t), l = new Map(a.map((u) => [u.key, u])), c = s.rows.map((u) => l.get(u.key) || u);
  return {
    required: o,
    unmappedRequired: s.raw ? [] : hu(i, c)
  };
}
function nM(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var Ks, yd;
function wu() {
  if (yd) return Ks;
  yd = 1;
  var e = "\0", t = "\0", n = "";
  class i {
    _isDirected = !0;
    _isMultigraph = !1;
    _isCompound = !1;
    // Label for the graph itself
    _label;
    // Defaults to be set when creating a new node
    _defaultNodeLabelFn = () => {
    };
    // Defaults to be set when creating a new edge
    _defaultEdgeLabelFn = () => {
    };
    // v -> label
    _nodes = {};
    // v -> edgeObj
    _in = {};
    // u -> v -> Number
    _preds = {};
    // v -> edgeObj
    _out = {};
    // v -> w -> Number
    _sucs = {};
    // e -> edgeObj
    _edgeObjs = {};
    // e -> label
    _edgeLabels = {};
    /* Number of nodes in the graph. Should only be changed by the implementation. */
    _nodeCount = 0;
    /* Number of edges in the graph. Should only be changed by the implementation. */
    _edgeCount = 0;
    _parent;
    _children;
    constructor(u) {
      u && (this._isDirected = Object.hasOwn(u, "directed") ? u.directed : !0, this._isMultigraph = Object.hasOwn(u, "multigraph") ? u.multigraph : !1, this._isCompound = Object.hasOwn(u, "compound") ? u.compound : !1), this._isCompound && (this._parent = {}, this._children = {}, this._children[t] = {});
    }
    /* === Graph functions ========= */
    /**
     * Whether graph was created with 'directed' flag set to true or not.
     */
    isDirected() {
      return this._isDirected;
    }
    /**
     * Whether graph was created with 'multigraph' flag set to true or not.
     */
    isMultigraph() {
      return this._isMultigraph;
    }
    /**
     * Whether graph was created with 'compound' flag set to true or not.
     */
    isCompound() {
      return this._isCompound;
    }
    /**
     * Sets the label of the graph.
     */
    setGraph(u) {
      return this._label = u, this;
    }
    /**
     * Gets the graph label.
     */
    graph() {
      return this._label;
    }
    /* === Node functions ========== */
    /**
     * Sets the default node label. If newDefault is a function, it will be
     * invoked ach time when setting a label for a node. Otherwise, this label
     * will be assigned as default label in case if no label was specified while
     * setting a node.
     * Complexity: O(1).
     */
    setDefaultNodeLabel(u) {
      return this._defaultNodeLabelFn = u, typeof u != "function" && (this._defaultNodeLabelFn = () => u), this;
    }
    /**
     * Gets the number of nodes in the graph.
     * Complexity: O(1).
     */
    nodeCount() {
      return this._nodeCount;
    }
    /**
     * Gets all nodes of the graph. Note, the in case of compound graph subnodes are
     * not included in list.
     * Complexity: O(1).
     */
    nodes() {
      return Object.keys(this._nodes);
    }
    /**
     * Gets list of nodes without in-edges.
     * Complexity: O(|V|).
     */
    sources() {
      var u = this;
      return this.nodes().filter((d) => Object.keys(u._in[d]).length === 0);
    }
    /**
     * Gets list of nodes without out-edges.
     * Complexity: O(|V|).
     */
    sinks() {
      var u = this;
      return this.nodes().filter((d) => Object.keys(u._out[d]).length === 0);
    }
    /**
     * Invokes setNode method for each node in names list.
     * Complexity: O(|names|).
     */
    setNodes(u, d) {
      var h = arguments, p = this;
      return u.forEach(function(g) {
        h.length > 1 ? p.setNode(g, d) : p.setNode(g);
      }), this;
    }
    /**
     * Creates or updates the value for the node v in the graph. If label is supplied
     * it is set as the value for the node. If label is not supplied and the node was
     * created by this call then the default node label will be assigned.
     * Complexity: O(1).
     */
    setNode(u, d) {
      return Object.hasOwn(this._nodes, u) ? (arguments.length > 1 && (this._nodes[u] = d), this) : (this._nodes[u] = arguments.length > 1 ? d : this._defaultNodeLabelFn(u), this._isCompound && (this._parent[u] = t, this._children[u] = {}, this._children[t][u] = !0), this._in[u] = {}, this._preds[u] = {}, this._out[u] = {}, this._sucs[u] = {}, ++this._nodeCount, this);
    }
    /**
     * Gets the label of node with specified name.
     * Complexity: O(|V|).
     */
    node(u) {
      return this._nodes[u];
    }
    /**
     * Detects whether graph has a node with specified name or not.
     */
    hasNode(u) {
      return Object.hasOwn(this._nodes, u);
    }
    /**
     * Remove the node with the name from the graph or do nothing if the node is not in
     * the graph. If the node was removed this function also removes any incident
     * edges.
     * Complexity: O(1).
     */
    removeNode(u) {
      var d = this;
      if (Object.hasOwn(this._nodes, u)) {
        var h = (p) => d.removeEdge(d._edgeObjs[p]);
        delete this._nodes[u], this._isCompound && (this._removeFromParentsChildList(u), delete this._parent[u], this.children(u).forEach(function(p) {
          d.setParent(p);
        }), delete this._children[u]), Object.keys(this._in[u]).forEach(h), delete this._in[u], delete this._preds[u], Object.keys(this._out[u]).forEach(h), delete this._out[u], delete this._sucs[u], --this._nodeCount;
      }
      return this;
    }
    /**
     * Sets node p as a parent for node v if it is defined, or removes the
     * parent for v if p is undefined. Method throws an exception in case of
     * invoking it in context of noncompound graph.
     * Average-case complexity: O(1).
     */
    setParent(u, d) {
      if (!this._isCompound)
        throw new Error("Cannot set parent in a non-compound graph");
      if (d === void 0)
        d = t;
      else {
        d += "";
        for (var h = d; h !== void 0; h = this.parent(h))
          if (h === u)
            throw new Error("Setting " + d + " as parent of " + u + " would create a cycle");
        this.setNode(d);
      }
      return this.setNode(u), this._removeFromParentsChildList(u), this._parent[u] = d, this._children[d][u] = !0, this;
    }
    _removeFromParentsChildList(u) {
      delete this._children[this._parent[u]][u];
    }
    /**
     * Gets parent node for node v.
     * Complexity: O(1).
     */
    parent(u) {
      if (this._isCompound) {
        var d = this._parent[u];
        if (d !== t)
          return d;
      }
    }
    /**
     * Gets list of direct children of node v.
     * Complexity: O(1).
     */
    children(u = t) {
      if (this._isCompound) {
        var d = this._children[u];
        if (d)
          return Object.keys(d);
      } else {
        if (u === t)
          return this.nodes();
        if (this.hasNode(u))
          return [];
      }
    }
    /**
     * Return all nodes that are predecessors of the specified node or undefined if node v is not in
     * the graph. Behavior is undefined for undirected graphs - use neighbors instead.
     * Complexity: O(|V|).
     */
    predecessors(u) {
      var d = this._preds[u];
      if (d)
        return Object.keys(d);
    }
    /**
     * Return all nodes that are successors of the specified node or undefined if node v is not in
     * the graph. Behavior is undefined for undirected graphs - use neighbors instead.
     * Complexity: O(|V|).
     */
    successors(u) {
      var d = this._sucs[u];
      if (d)
        return Object.keys(d);
    }
    /**
     * Return all nodes that are predecessors or successors of the specified node or undefined if
     * node v is not in the graph.
     * Complexity: O(|V|).
     */
    neighbors(u) {
      var d = this.predecessors(u);
      if (d) {
        const p = new Set(d);
        for (var h of this.successors(u))
          p.add(h);
        return Array.from(p.values());
      }
    }
    isLeaf(u) {
      var d;
      return this.isDirected() ? d = this.successors(u) : d = this.neighbors(u), d.length === 0;
    }
    /**
     * Creates new graph with nodes filtered via filter. Edges incident to rejected node
     * are also removed. In case of compound graph, if parent is rejected by filter,
     * than all its children are rejected too.
     * Average-case complexity: O(|E|+|V|).
     */
    filterNodes(u) {
      var d = new this.constructor({
        directed: this._isDirected,
        multigraph: this._isMultigraph,
        compound: this._isCompound
      });
      d.setGraph(this.graph());
      var h = this;
      Object.entries(this._nodes).forEach(function([b, y]) {
        u(b) && d.setNode(b, y);
      }), Object.values(this._edgeObjs).forEach(function(b) {
        d.hasNode(b.v) && d.hasNode(b.w) && d.setEdge(b, h.edge(b));
      });
      var p = {};
      function g(b) {
        var y = h.parent(b);
        return y === void 0 || d.hasNode(y) ? (p[b] = y, y) : y in p ? p[y] : g(y);
      }
      return this._isCompound && d.nodes().forEach((b) => d.setParent(b, g(b))), d;
    }
    /* === Edge functions ========== */
    /**
     * Sets the default edge label or factory function. This label will be
     * assigned as default label in case if no label was specified while setting
     * an edge or this function will be invoked each time when setting an edge
     * with no label specified and returned value * will be used as a label for edge.
     * Complexity: O(1).
     */
    setDefaultEdgeLabel(u) {
      return this._defaultEdgeLabelFn = u, typeof u != "function" && (this._defaultEdgeLabelFn = () => u), this;
    }
    /**
     * Gets the number of edges in the graph.
     * Complexity: O(1).
     */
    edgeCount() {
      return this._edgeCount;
    }
    /**
     * Gets edges of the graph. In case of compound graph subgraphs are not considered.
     * Complexity: O(|E|).
     */
    edges() {
      return Object.values(this._edgeObjs);
    }
    /**
     * Establish an edges path over the nodes in nodes list. If some edge is already
     * exists, it will update its label, otherwise it will create an edge between pair
     * of nodes with label provided or default label if no label provided.
     * Complexity: O(|nodes|).
     */
    setPath(u, d) {
      var h = this, p = arguments;
      return u.reduce(function(g, b) {
        return p.length > 1 ? h.setEdge(g, b, d) : h.setEdge(g, b), b;
      }), this;
    }
    /**
     * Creates or updates the label for the edge (v, w) with the optionally supplied
     * name. If label is supplied it is set as the value for the edge. If label is not
     * supplied and the edge was created by this call then the default edge label will
     * be assigned. The name parameter is only useful with multigraphs.
     */
    setEdge() {
      var u, d, h, p, g = !1, b = arguments[0];
      typeof b == "object" && b !== null && "v" in b ? (u = b.v, d = b.w, h = b.name, arguments.length === 2 && (p = arguments[1], g = !0)) : (u = b, d = arguments[1], h = arguments[3], arguments.length > 2 && (p = arguments[2], g = !0)), u = "" + u, d = "" + d, h !== void 0 && (h = "" + h);
      var y = s(this._isDirected, u, d, h);
      if (Object.hasOwn(this._edgeLabels, y))
        return g && (this._edgeLabels[y] = p), this;
      if (h !== void 0 && !this._isMultigraph)
        throw new Error("Cannot set a named edge when isMultigraph = false");
      this.setNode(u), this.setNode(d), this._edgeLabels[y] = g ? p : this._defaultEdgeLabelFn(u, d, h);
      var E = a(this._isDirected, u, d, h);
      return u = E.v, d = E.w, Object.freeze(E), this._edgeObjs[y] = E, o(this._preds[d], u), o(this._sucs[u], d), this._in[d][y] = E, this._out[u][y] = E, this._edgeCount++, this;
    }
    /**
     * Gets the label for the specified edge.
     * Complexity: O(1).
     */
    edge(u, d, h) {
      var p = arguments.length === 1 ? l(this._isDirected, arguments[0]) : s(this._isDirected, u, d, h);
      return this._edgeLabels[p];
    }
    /**
     * Gets the label for the specified edge and converts it to an object.
     * Complexity: O(1)
     */
    edgeAsObj() {
      const u = this.edge(...arguments);
      return typeof u != "object" ? { label: u } : u;
    }
    /**
     * Detects whether the graph contains specified edge or not. No subgraphs are considered.
     * Complexity: O(1).
     */
    hasEdge(u, d, h) {
      var p = arguments.length === 1 ? l(this._isDirected, arguments[0]) : s(this._isDirected, u, d, h);
      return Object.hasOwn(this._edgeLabels, p);
    }
    /**
     * Removes the specified edge from the graph. No subgraphs are considered.
     * Complexity: O(1).
     */
    removeEdge(u, d, h) {
      var p = arguments.length === 1 ? l(this._isDirected, arguments[0]) : s(this._isDirected, u, d, h), g = this._edgeObjs[p];
      return g && (u = g.v, d = g.w, delete this._edgeLabels[p], delete this._edgeObjs[p], r(this._preds[d], u), r(this._sucs[u], d), delete this._in[d][p], delete this._out[u][p], this._edgeCount--), this;
    }
    /**
     * Return all edges that point to the node v. Optionally filters those edges down to just those
     * coming from node u. Behavior is undefined for undirected graphs - use nodeEdges instead.
     * Complexity: O(|E|).
     */
    inEdges(u, d) {
      var h = this._in[u];
      if (h) {
        var p = Object.values(h);
        return d ? p.filter((g) => g.v === d) : p;
      }
    }
    /**
     * Return all edges that are pointed at by node v. Optionally filters those edges down to just
     * those point to w. Behavior is undefined for undirected graphs - use nodeEdges instead.
     * Complexity: O(|E|).
     */
    outEdges(u, d) {
      var h = this._out[u];
      if (h) {
        var p = Object.values(h);
        return d ? p.filter((g) => g.w === d) : p;
      }
    }
    /**
     * Returns all edges to or from node v regardless of direction. Optionally filters those edges
     * down to just those between nodes v and w regardless of direction.
     * Complexity: O(|E|).
     */
    nodeEdges(u, d) {
      var h = this.inEdges(u, d);
      if (h)
        return h.concat(this.outEdges(u, d));
    }
  }
  function o(c, u) {
    c[u] ? c[u]++ : c[u] = 1;
  }
  function r(c, u) {
    --c[u] || delete c[u];
  }
  function s(c, u, d, h) {
    var p = "" + u, g = "" + d;
    if (!c && p > g) {
      var b = p;
      p = g, g = b;
    }
    return p + n + g + n + (h === void 0 ? e : h);
  }
  function a(c, u, d, h) {
    var p = "" + u, g = "" + d;
    if (!c && p > g) {
      var b = p;
      p = g, g = b;
    }
    var y = { v: p, w: g };
    return h && (y.name = h), y;
  }
  function l(c, u) {
    return s(c, u.v, u.w, u.name);
  }
  return Ks = i, Ks;
}
var Zs, wd;
function oM() {
  return wd || (wd = 1, Zs = "2.2.4"), Zs;
}
var Js, bd;
function iM() {
  return bd || (bd = 1, Js = {
    Graph: wu(),
    version: oM()
  }), Js;
}
var Qs, kd;
function rM() {
  if (kd) return Qs;
  kd = 1;
  var e = wu();
  Qs = {
    write: t,
    read: o
  };
  function t(r) {
    var s = {
      options: {
        directed: r.isDirected(),
        multigraph: r.isMultigraph(),
        compound: r.isCompound()
      },
      nodes: n(r),
      edges: i(r)
    };
    return r.graph() !== void 0 && (s.value = structuredClone(r.graph())), s;
  }
  function n(r) {
    return r.nodes().map(function(s) {
      var a = r.node(s), l = r.parent(s), c = { v: s };
      return a !== void 0 && (c.value = a), l !== void 0 && (c.parent = l), c;
    });
  }
  function i(r) {
    return r.edges().map(function(s) {
      var a = r.edge(s), l = { v: s.v, w: s.w };
      return s.name !== void 0 && (l.name = s.name), a !== void 0 && (l.value = a), l;
    });
  }
  function o(r) {
    var s = new e(r.options).setGraph(r.value);
    return r.nodes.forEach(function(a) {
      s.setNode(a.v, a.value), a.parent && s.setParent(a.v, a.parent);
    }), r.edges.forEach(function(a) {
      s.setEdge({ v: a.v, w: a.w, name: a.name }, a.value);
    }), s;
  }
  return Qs;
}
var ea, _d;
function sM() {
  if (_d) return ea;
  _d = 1, ea = e;
  function e(t) {
    var n = {}, i = [], o;
    function r(s) {
      Object.hasOwn(n, s) || (n[s] = !0, o.push(s), t.successors(s).forEach(r), t.predecessors(s).forEach(r));
    }
    return t.nodes().forEach(function(s) {
      o = [], r(s), o.length && i.push(o);
    }), i;
  }
  return ea;
}
var ta, $d;
function $v() {
  if ($d) return ta;
  $d = 1;
  class e {
    _arr = [];
    _keyIndices = {};
    /**
     * Returns the number of elements in the queue. Takes `O(1)` time.
     */
    size() {
      return this._arr.length;
    }
    /**
     * Returns the keys that are in the queue. Takes `O(n)` time.
     */
    keys() {
      return this._arr.map(function(n) {
        return n.key;
      });
    }
    /**
     * Returns `true` if **key** is in the queue and `false` if not.
     */
    has(n) {
      return Object.hasOwn(this._keyIndices, n);
    }
    /**
     * Returns the priority for **key**. If **key** is not present in the queue
     * then this function returns `undefined`. Takes `O(1)` time.
     *
     * @param {Object} key
     */
    priority(n) {
      var i = this._keyIndices[n];
      if (i !== void 0)
        return this._arr[i].priority;
    }
    /**
     * Returns the key for the minimum element in this queue. If the queue is
     * empty this function throws an Error. Takes `O(1)` time.
     */
    min() {
      if (this.size() === 0)
        throw new Error("Queue underflow");
      return this._arr[0].key;
    }
    /**
     * Inserts a new key into the priority queue. If the key already exists in
     * the queue this function returns `false`; otherwise it will return `true`.
     * Takes `O(n)` time.
     *
     * @param {Object} key the key to add
     * @param {Number} priority the initial priority for the key
     */
    add(n, i) {
      var o = this._keyIndices;
      if (n = String(n), !Object.hasOwn(o, n)) {
        var r = this._arr, s = r.length;
        return o[n] = s, r.push({ key: n, priority: i }), this._decrease(s), !0;
      }
      return !1;
    }
    /**
     * Removes and returns the smallest key in the queue. Takes `O(log n)` time.
     */
    removeMin() {
      this._swap(0, this._arr.length - 1);
      var n = this._arr.pop();
      return delete this._keyIndices[n.key], this._heapify(0), n.key;
    }
    /**
     * Decreases the priority for **key** to **priority**. If the new priority is
     * greater than the previous priority, this function will throw an Error.
     *
     * @param {Object} key the key for which to raise priority
     * @param {Number} priority the new priority for the key
     */
    decrease(n, i) {
      var o = this._keyIndices[n];
      if (i > this._arr[o].priority)
        throw new Error("New priority is greater than current priority. Key: " + n + " Old: " + this._arr[o].priority + " New: " + i);
      this._arr[o].priority = i, this._decrease(o);
    }
    _heapify(n) {
      var i = this._arr, o = 2 * n, r = o + 1, s = n;
      o < i.length && (s = i[o].priority < i[s].priority ? o : s, r < i.length && (s = i[r].priority < i[s].priority ? r : s), s !== n && (this._swap(n, s), this._heapify(s)));
    }
    _decrease(n) {
      for (var i = this._arr, o = i[n].priority, r; n !== 0 && (r = n >> 1, !(i[r].priority < o)); )
        this._swap(n, r), n = r;
    }
    _swap(n, i) {
      var o = this._arr, r = this._keyIndices, s = o[n], a = o[i];
      o[n] = a, o[i] = s, r[a.key] = n, r[s.key] = i;
    }
  }
  return ta = e, ta;
}
var na, Ed;
function Ev() {
  if (Ed) return na;
  Ed = 1;
  var e = $v();
  na = n;
  var t = () => 1;
  function n(o, r, s, a) {
    return i(
      o,
      String(r),
      s || t,
      a || function(l) {
        return o.outEdges(l);
      }
    );
  }
  function i(o, r, s, a) {
    var l = {}, c = new e(), u, d, h = function(p) {
      var g = p.v !== u ? p.v : p.w, b = l[g], y = s(p), E = d.distance + y;
      if (y < 0)
        throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + p + " Weight: " + y);
      E < b.distance && (b.distance = E, b.predecessor = u, c.decrease(g, E));
    };
    for (o.nodes().forEach(function(p) {
      var g = p === r ? 0 : Number.POSITIVE_INFINITY;
      l[p] = { distance: g }, c.add(p, g);
    }); c.size() > 0 && (u = c.removeMin(), d = l[u], d.distance !== Number.POSITIVE_INFINITY); )
      a(u).forEach(h);
    return l;
  }
  return na;
}
var oa, xd;
function aM() {
  if (xd) return oa;
  xd = 1;
  var e = Ev();
  oa = t;
  function t(n, i, o) {
    return n.nodes().reduce(function(r, s) {
      return r[s] = e(n, s, i, o), r;
    }, {});
  }
  return oa;
}
var ia, Sd;
function xv() {
  if (Sd) return ia;
  Sd = 1, ia = e;
  function e(t) {
    var n = 0, i = [], o = {}, r = [];
    function s(a) {
      var l = o[a] = {
        onStack: !0,
        lowlink: n,
        index: n++
      };
      if (i.push(a), t.successors(a).forEach(function(d) {
        Object.hasOwn(o, d) ? o[d].onStack && (l.lowlink = Math.min(l.lowlink, o[d].index)) : (s(d), l.lowlink = Math.min(l.lowlink, o[d].lowlink));
      }), l.lowlink === l.index) {
        var c = [], u;
        do
          u = i.pop(), o[u].onStack = !1, c.push(u);
        while (a !== u);
        r.push(c);
      }
    }
    return t.nodes().forEach(function(a) {
      Object.hasOwn(o, a) || s(a);
    }), r;
  }
  return ia;
}
var ra, Cd;
function lM() {
  if (Cd) return ra;
  Cd = 1;
  var e = xv();
  ra = t;
  function t(n) {
    return e(n).filter(function(i) {
      return i.length > 1 || i.length === 1 && n.hasEdge(i[0], i[0]);
    });
  }
  return ra;
}
var sa, Nd;
function uM() {
  if (Nd) return sa;
  Nd = 1, sa = t;
  var e = () => 1;
  function t(i, o, r) {
    return n(
      i,
      o || e,
      r || function(s) {
        return i.outEdges(s);
      }
    );
  }
  function n(i, o, r) {
    var s = {}, a = i.nodes();
    return a.forEach(function(l) {
      s[l] = {}, s[l][l] = { distance: 0 }, a.forEach(function(c) {
        l !== c && (s[l][c] = { distance: Number.POSITIVE_INFINITY });
      }), r(l).forEach(function(c) {
        var u = c.v === l ? c.w : c.v, d = o(c);
        s[l][u] = { distance: d, predecessor: l };
      });
    }), a.forEach(function(l) {
      var c = s[l];
      a.forEach(function(u) {
        var d = s[u];
        a.forEach(function(h) {
          var p = d[l], g = c[h], b = d[h], y = p.distance + g.distance;
          y < b.distance && (b.distance = y, b.predecessor = g.predecessor);
        });
      });
    }), s;
  }
  return sa;
}
var aa, Id;
function Sv() {
  if (Id) return aa;
  Id = 1;
  function e(n) {
    var i = {}, o = {}, r = [];
    function s(a) {
      if (Object.hasOwn(o, a))
        throw new t();
      Object.hasOwn(i, a) || (o[a] = !0, i[a] = !0, n.predecessors(a).forEach(s), delete o[a], r.push(a));
    }
    if (n.sinks().forEach(s), Object.keys(i).length !== n.nodeCount())
      throw new t();
    return r;
  }
  class t extends Error {
    constructor() {
      super(...arguments);
    }
  }
  return aa = e, e.CycleException = t, aa;
}
var la, Md;
function cM() {
  if (Md) return la;
  Md = 1;
  var e = Sv();
  la = t;
  function t(n) {
    try {
      e(n);
    } catch (i) {
      if (i instanceof e.CycleException)
        return !1;
      throw i;
    }
    return !0;
  }
  return la;
}
var ua, Td;
function Cv() {
  if (Td) return ua;
  Td = 1, ua = e;
  function e(o, r, s) {
    Array.isArray(r) || (r = [r]);
    var a = o.isDirected() ? (d) => o.successors(d) : (d) => o.neighbors(d), l = s === "post" ? t : n, c = [], u = {};
    return r.forEach((d) => {
      if (!o.hasNode(d))
        throw new Error("Graph does not have node: " + d);
      l(d, a, u, c);
    }), c;
  }
  function t(o, r, s, a) {
    for (var l = [[o, !1]]; l.length > 0; ) {
      var c = l.pop();
      c[1] ? a.push(c[0]) : Object.hasOwn(s, c[0]) || (s[c[0]] = !0, l.push([c[0], !0]), i(r(c[0]), (u) => l.push([u, !1])));
    }
  }
  function n(o, r, s, a) {
    for (var l = [o]; l.length > 0; ) {
      var c = l.pop();
      Object.hasOwn(s, c) || (s[c] = !0, a.push(c), i(r(c), (u) => l.push(u)));
    }
  }
  function i(o, r) {
    for (var s = o.length; s--; )
      r(o[s], s, o);
    return o;
  }
  return ua;
}
var ca, Od;
function dM() {
  if (Od) return ca;
  Od = 1;
  var e = Cv();
  ca = t;
  function t(n, i) {
    return e(n, i, "post");
  }
  return ca;
}
var da, Ad;
function fM() {
  if (Ad) return da;
  Ad = 1;
  var e = Cv();
  da = t;
  function t(n, i) {
    return e(n, i, "pre");
  }
  return da;
}
var fa, Rd;
function pM() {
  if (Rd) return fa;
  Rd = 1;
  var e = wu(), t = $v();
  fa = n;
  function n(i, o) {
    var r = new e(), s = {}, a = new t(), l;
    function c(d) {
      var h = d.v === l ? d.w : d.v, p = a.priority(h);
      if (p !== void 0) {
        var g = o(d);
        g < p && (s[h] = l, a.decrease(h, g));
      }
    }
    if (i.nodeCount() === 0)
      return r;
    i.nodes().forEach(function(d) {
      a.add(d, Number.POSITIVE_INFINITY), r.setNode(d);
    }), a.decrease(i.nodes()[0], 0);
    for (var u = !1; a.size() > 0; ) {
      if (l = a.removeMin(), Object.hasOwn(s, l))
        r.setEdge(l, s[l]);
      else {
        if (u)
          throw new Error("Input graph is not connected: " + i);
        u = !0;
      }
      i.nodeEdges(l).forEach(c);
    }
    return r;
  }
  return fa;
}
var pa, Dd;
function hM() {
  return Dd || (Dd = 1, pa = {
    components: sM(),
    dijkstra: Ev(),
    dijkstraAll: aM(),
    findCycles: lM(),
    floydWarshall: uM(),
    isAcyclic: cM(),
    postorder: dM(),
    preorder: fM(),
    prim: pM(),
    tarjan: xv(),
    topsort: Sv()
  }), pa;
}
var ha, Pd;
function Mt() {
  if (Pd) return ha;
  Pd = 1;
  var e = iM();
  return ha = {
    Graph: e.Graph,
    json: rM(),
    alg: hM(),
    version: e.version
  }, ha;
}
var va, Ld;
function vM() {
  if (Ld) return va;
  Ld = 1;
  class e {
    constructor() {
      let o = {};
      o._next = o._prev = o, this._sentinel = o;
    }
    dequeue() {
      let o = this._sentinel, r = o._prev;
      if (r !== o)
        return t(r), r;
    }
    enqueue(o) {
      let r = this._sentinel;
      o._prev && o._next && t(o), o._next = r._next, r._next._prev = o, r._next = o, o._prev = r;
    }
    toString() {
      let o = [], r = this._sentinel, s = r._prev;
      for (; s !== r; )
        o.push(JSON.stringify(s, n)), s = s._prev;
      return "[" + o.join(", ") + "]";
    }
  }
  function t(i) {
    i._prev._next = i._next, i._next._prev = i._prev, delete i._next, delete i._prev;
  }
  function n(i, o) {
    if (i !== "_next" && i !== "_prev")
      return o;
  }
  return va = e, va;
}
var ga, Bd;
function gM() {
  if (Bd) return ga;
  Bd = 1;
  let e = Mt().Graph, t = vM();
  ga = i;
  let n = () => 1;
  function i(c, u) {
    if (c.nodeCount() <= 1)
      return [];
    let d = s(c, u || n);
    return o(d.graph, d.buckets, d.zeroIdx).flatMap((p) => c.outEdges(p.v, p.w));
  }
  function o(c, u, d) {
    let h = [], p = u[u.length - 1], g = u[0], b;
    for (; c.nodeCount(); ) {
      for (; b = g.dequeue(); )
        r(c, u, d, b);
      for (; b = p.dequeue(); )
        r(c, u, d, b);
      if (c.nodeCount()) {
        for (let y = u.length - 2; y > 0; --y)
          if (b = u[y].dequeue(), b) {
            h = h.concat(r(c, u, d, b, !0));
            break;
          }
      }
    }
    return h;
  }
  function r(c, u, d, h, p) {
    let g = p ? [] : void 0;
    return c.inEdges(h.v).forEach((b) => {
      let y = c.edge(b), E = c.node(b.v);
      p && g.push({ v: b.v, w: b.w }), E.out -= y, a(u, d, E);
    }), c.outEdges(h.v).forEach((b) => {
      let y = c.edge(b), E = b.w, S = c.node(E);
      S.in -= y, a(u, d, S);
    }), c.removeNode(h.v), g;
  }
  function s(c, u) {
    let d = new e(), h = 0, p = 0;
    c.nodes().forEach((y) => {
      d.setNode(y, { v: y, in: 0, out: 0 });
    }), c.edges().forEach((y) => {
      let E = d.edge(y.v, y.w) || 0, S = u(y), $ = E + S;
      d.setEdge(y.v, y.w, $), p = Math.max(p, d.node(y.v).out += S), h = Math.max(h, d.node(y.w).in += S);
    });
    let g = l(p + h + 3).map(() => new t()), b = h + 1;
    return d.nodes().forEach((y) => {
      a(g, b, d.node(y));
    }), { graph: d, buckets: g, zeroIdx: b };
  }
  function a(c, u, d) {
    d.out ? d.in ? c[d.out - d.in + u].enqueue(d) : c[c.length - 1].enqueue(d) : c[0].enqueue(d);
  }
  function l(c) {
    const u = [];
    for (let d = 0; d < c; d++)
      u.push(d);
    return u;
  }
  return ga;
}
var ma, Vd;
function it() {
  if (Vd) return ma;
  Vd = 1;
  let e = Mt().Graph;
  ma = {
    addBorderNode: u,
    addDummyNode: t,
    applyWithChunking: p,
    asNonCompoundGraph: i,
    buildLayerMatrix: a,
    intersectRect: s,
    mapValues: _,
    maxRank: g,
    normalizeRanks: l,
    notime: E,
    partition: b,
    pick: N,
    predecessorWeights: r,
    range: m,
    removeEmptyRanks: c,
    simplify: n,
    successorWeights: o,
    time: y,
    uniqueId: $,
    zipObject: T
  };
  function t(M, A, D, z) {
    for (var R = z; M.hasNode(R); )
      R = $(z);
    return D.dummy = A, M.setNode(R, D), R;
  }
  function n(M) {
    let A = new e().setGraph(M.graph());
    return M.nodes().forEach((D) => A.setNode(D, M.node(D))), M.edges().forEach((D) => {
      let z = A.edge(D.v, D.w) || { weight: 0, minlen: 1 }, R = M.edge(D);
      A.setEdge(D.v, D.w, {
        weight: z.weight + R.weight,
        minlen: Math.max(z.minlen, R.minlen)
      });
    }), A;
  }
  function i(M) {
    let A = new e({ multigraph: M.isMultigraph() }).setGraph(M.graph());
    return M.nodes().forEach((D) => {
      M.children(D).length || A.setNode(D, M.node(D));
    }), M.edges().forEach((D) => {
      A.setEdge(D, M.edge(D));
    }), A;
  }
  function o(M) {
    let A = M.nodes().map((D) => {
      let z = {};
      return M.outEdges(D).forEach((R) => {
        z[R.w] = (z[R.w] || 0) + M.edge(R).weight;
      }), z;
    });
    return T(M.nodes(), A);
  }
  function r(M) {
    let A = M.nodes().map((D) => {
      let z = {};
      return M.inEdges(D).forEach((R) => {
        z[R.v] = (z[R.v] || 0) + M.edge(R).weight;
      }), z;
    });
    return T(M.nodes(), A);
  }
  function s(M, A) {
    let D = M.x, z = M.y, R = A.x - D, J = A.y - z, k = M.width / 2, I = M.height / 2;
    if (!R && !J)
      throw new Error("Not possible to find intersection inside of the rectangle");
    let x, P;
    return Math.abs(J) * k > Math.abs(R) * I ? (J < 0 && (I = -I), x = I * R / J, P = I) : (R < 0 && (k = -k), x = k, P = k * J / R), { x: D + x, y: z + P };
  }
  function a(M) {
    let A = m(g(M) + 1).map(() => []);
    return M.nodes().forEach((D) => {
      let z = M.node(D), R = z.rank;
      R !== void 0 && (A[R][z.order] = D);
    }), A;
  }
  function l(M) {
    let A = M.nodes().map((z) => {
      let R = M.node(z).rank;
      return R === void 0 ? Number.MAX_VALUE : R;
    }), D = p(Math.min, A);
    M.nodes().forEach((z) => {
      let R = M.node(z);
      Object.hasOwn(R, "rank") && (R.rank -= D);
    });
  }
  function c(M) {
    let A = M.nodes().map((k) => M.node(k).rank), D = p(Math.min, A), z = [];
    M.nodes().forEach((k) => {
      let I = M.node(k).rank - D;
      z[I] || (z[I] = []), z[I].push(k);
    });
    let R = 0, J = M.graph().nodeRankFactor;
    Array.from(z).forEach((k, I) => {
      k === void 0 && I % J !== 0 ? --R : k !== void 0 && R && k.forEach((x) => M.node(x).rank += R);
    });
  }
  function u(M, A, D, z) {
    let R = {
      width: 0,
      height: 0
    };
    return arguments.length >= 4 && (R.rank = D, R.order = z), t(M, "border", R, A);
  }
  function d(M, A = h) {
    const D = [];
    for (let z = 0; z < M.length; z += A) {
      const R = M.slice(z, z + A);
      D.push(R);
    }
    return D;
  }
  const h = 65535;
  function p(M, A) {
    if (A.length > h) {
      const D = d(A);
      return M.apply(null, D.map((z) => M.apply(null, z)));
    } else
      return M.apply(null, A);
  }
  function g(M) {
    const D = M.nodes().map((z) => {
      let R = M.node(z).rank;
      return R === void 0 ? Number.MIN_VALUE : R;
    });
    return p(Math.max, D);
  }
  function b(M, A) {
    let D = { lhs: [], rhs: [] };
    return M.forEach((z) => {
      A(z) ? D.lhs.push(z) : D.rhs.push(z);
    }), D;
  }
  function y(M, A) {
    let D = Date.now();
    try {
      return A();
    } finally {
      console.log(M + " time: " + (Date.now() - D) + "ms");
    }
  }
  function E(M, A) {
    return A();
  }
  let S = 0;
  function $(M) {
    var A = ++S;
    return M + ("" + A);
  }
  function m(M, A, D = 1) {
    A == null && (A = M, M = 0);
    let z = (J) => J < A;
    D < 0 && (z = (J) => A < J);
    const R = [];
    for (let J = M; z(J); J += D)
      R.push(J);
    return R;
  }
  function N(M, A) {
    const D = {};
    for (const z of A)
      M[z] !== void 0 && (D[z] = M[z]);
    return D;
  }
  function _(M, A) {
    let D = A;
    return typeof A == "string" && (D = (z) => z[A]), Object.entries(M).reduce((z, [R, J]) => (z[R] = D(J, R), z), {});
  }
  function T(M, A) {
    return M.reduce((D, z, R) => (D[z] = A[R], D), {});
  }
  return ma;
}
var ya, Fd;
function mM() {
  if (Fd) return ya;
  Fd = 1;
  let e = gM(), t = it().uniqueId;
  ya = {
    run: n,
    undo: o
  };
  function n(r) {
    (r.graph().acyclicer === "greedy" ? e(r, a(r)) : i(r)).forEach((l) => {
      let c = r.edge(l);
      r.removeEdge(l), c.forwardName = l.name, c.reversed = !0, r.setEdge(l.w, l.v, c, t("rev"));
    });
    function a(l) {
      return (c) => l.edge(c).weight;
    }
  }
  function i(r) {
    let s = [], a = {}, l = {};
    function c(u) {
      Object.hasOwn(l, u) || (l[u] = !0, a[u] = !0, r.outEdges(u).forEach((d) => {
        Object.hasOwn(a, d.w) ? s.push(d) : c(d.w);
      }), delete a[u]);
    }
    return r.nodes().forEach(c), s;
  }
  function o(r) {
    r.edges().forEach((s) => {
      let a = r.edge(s);
      if (a.reversed) {
        r.removeEdge(s);
        let l = a.forwardName;
        delete a.reversed, delete a.forwardName, r.setEdge(s.w, s.v, a, l);
      }
    });
  }
  return ya;
}
var wa, zd;
function yM() {
  if (zd) return wa;
  zd = 1;
  let e = it();
  wa = {
    run: t,
    undo: i
  };
  function t(o) {
    o.graph().dummyChains = [], o.edges().forEach((r) => n(o, r));
  }
  function n(o, r) {
    let s = r.v, a = o.node(s).rank, l = r.w, c = o.node(l).rank, u = r.name, d = o.edge(r), h = d.labelRank;
    if (c === a + 1) return;
    o.removeEdge(r);
    let p, g, b;
    for (b = 0, ++a; a < c; ++b, ++a)
      d.points = [], g = {
        width: 0,
        height: 0,
        edgeLabel: d,
        edgeObj: r,
        rank: a
      }, p = e.addDummyNode(o, "edge", g, "_d"), a === h && (g.width = d.width, g.height = d.height, g.dummy = "edge-label", g.labelpos = d.labelpos), o.setEdge(s, p, { weight: d.weight }, u), b === 0 && o.graph().dummyChains.push(p), s = p;
    o.setEdge(s, l, { weight: d.weight }, u);
  }
  function i(o) {
    o.graph().dummyChains.forEach((r) => {
      let s = o.node(r), a = s.edgeLabel, l;
      for (o.setEdge(s.edgeObj, a); s.dummy; )
        l = o.successors(r)[0], o.removeNode(r), a.points.push({ x: s.x, y: s.y }), s.dummy === "edge-label" && (a.x = s.x, a.y = s.y, a.width = s.width, a.height = s.height), r = l, s = o.node(r);
    });
  }
  return wa;
}
var ba, Hd;
function Pr() {
  if (Hd) return ba;
  Hd = 1;
  const { applyWithChunking: e } = it();
  ba = {
    longestPath: t,
    slack: n
  };
  function t(i) {
    var o = {};
    function r(s) {
      var a = i.node(s);
      if (Object.hasOwn(o, s))
        return a.rank;
      o[s] = !0;
      let l = i.outEdges(s).map((u) => u == null ? Number.POSITIVE_INFINITY : r(u.w) - i.edge(u).minlen);
      var c = e(Math.min, l);
      return c === Number.POSITIVE_INFINITY && (c = 0), a.rank = c;
    }
    i.sources().forEach(r);
  }
  function n(i, o) {
    return i.node(o.w).rank - i.node(o.v).rank - i.edge(o).minlen;
  }
  return ba;
}
var ka, Ud;
function Nv() {
  if (Ud) return ka;
  Ud = 1;
  var e = Mt().Graph, t = Pr().slack;
  ka = n;
  function n(s) {
    var a = new e({ directed: !1 }), l = s.nodes()[0], c = s.nodeCount();
    a.setNode(l, {});
    for (var u, d; i(a, s) < c; )
      u = o(a, s), d = a.hasNode(u.v) ? t(s, u) : -t(s, u), r(a, s, d);
    return a;
  }
  function i(s, a) {
    function l(c) {
      a.nodeEdges(c).forEach((u) => {
        var d = u.v, h = c === d ? u.w : d;
        !s.hasNode(h) && !t(a, u) && (s.setNode(h, {}), s.setEdge(c, h, {}), l(h));
      });
    }
    return s.nodes().forEach(l), s.nodeCount();
  }
  function o(s, a) {
    return a.edges().reduce((c, u) => {
      let d = Number.POSITIVE_INFINITY;
      return s.hasNode(u.v) !== s.hasNode(u.w) && (d = t(a, u)), d < c[0] ? [d, u] : c;
    }, [Number.POSITIVE_INFINITY, null])[1];
  }
  function r(s, a, l) {
    s.nodes().forEach((c) => a.node(c).rank += l);
  }
  return ka;
}
var _a, qd;
function wM() {
  if (qd) return _a;
  qd = 1;
  var e = Nv(), t = Pr().slack, n = Pr().longestPath, i = Mt().alg.preorder, o = Mt().alg.postorder, r = it().simplify;
  _a = s, s.initLowLimValues = u, s.initCutValues = a, s.calcCutValue = c, s.leaveEdge = h, s.enterEdge = p, s.exchangeEdges = g;
  function s(S) {
    S = r(S), n(S);
    var $ = e(S);
    u($), a($, S);
    for (var m, N; m = h($); )
      N = p($, S, m), g($, S, m, N);
  }
  function a(S, $) {
    var m = o(S, S.nodes());
    m = m.slice(0, m.length - 1), m.forEach((N) => l(S, $, N));
  }
  function l(S, $, m) {
    var N = S.node(m), _ = N.parent;
    S.edge(m, _).cutvalue = c(S, $, m);
  }
  function c(S, $, m) {
    var N = S.node(m), _ = N.parent, T = !0, M = $.edge(m, _), A = 0;
    return M || (T = !1, M = $.edge(_, m)), A = M.weight, $.nodeEdges(m).forEach((D) => {
      var z = D.v === m, R = z ? D.w : D.v;
      if (R !== _) {
        var J = z === T, k = $.edge(D).weight;
        if (A += J ? k : -k, y(S, m, R)) {
          var I = S.edge(m, R).cutvalue;
          A += J ? -I : I;
        }
      }
    }), A;
  }
  function u(S, $) {
    arguments.length < 2 && ($ = S.nodes()[0]), d(S, {}, 1, $);
  }
  function d(S, $, m, N, _) {
    var T = m, M = S.node(N);
    return $[N] = !0, S.neighbors(N).forEach((A) => {
      Object.hasOwn($, A) || (m = d(S, $, m, A, N));
    }), M.low = T, M.lim = m++, _ ? M.parent = _ : delete M.parent, m;
  }
  function h(S) {
    return S.edges().find(($) => S.edge($).cutvalue < 0);
  }
  function p(S, $, m) {
    var N = m.v, _ = m.w;
    $.hasEdge(N, _) || (N = m.w, _ = m.v);
    var T = S.node(N), M = S.node(_), A = T, D = !1;
    T.lim > M.lim && (A = M, D = !0);
    var z = $.edges().filter((R) => D === E(S, S.node(R.v), A) && D !== E(S, S.node(R.w), A));
    return z.reduce((R, J) => t($, J) < t($, R) ? J : R);
  }
  function g(S, $, m, N) {
    var _ = m.v, T = m.w;
    S.removeEdge(_, T), S.setEdge(N.v, N.w, {}), u(S), a(S, $), b(S, $);
  }
  function b(S, $) {
    var m = S.nodes().find((_) => !$.node(_).parent), N = i(S, m);
    N = N.slice(1), N.forEach((_) => {
      var T = S.node(_).parent, M = $.edge(_, T), A = !1;
      M || (M = $.edge(T, _), A = !0), $.node(_).rank = $.node(T).rank + (A ? M.minlen : -M.minlen);
    });
  }
  function y(S, $, m) {
    return S.hasEdge($, m);
  }
  function E(S, $, m) {
    return m.low <= $.lim && $.lim <= m.lim;
  }
  return _a;
}
var $a, Wd;
function bM() {
  if (Wd) return $a;
  Wd = 1;
  var e = Pr(), t = e.longestPath, n = Nv(), i = wM();
  $a = o;
  function o(l) {
    var c = l.graph().ranker;
    if (c instanceof Function)
      return c(l);
    switch (l.graph().ranker) {
      case "network-simplex":
        a(l);
        break;
      case "tight-tree":
        s(l);
        break;
      case "longest-path":
        r(l);
        break;
      case "none":
        break;
      default:
        a(l);
    }
  }
  var r = t;
  function s(l) {
    t(l), n(l);
  }
  function a(l) {
    i(l);
  }
  return $a;
}
var Ea, jd;
function kM() {
  if (jd) return Ea;
  jd = 1, Ea = e;
  function e(i) {
    let o = n(i);
    i.graph().dummyChains.forEach((r) => {
      let s = i.node(r), a = s.edgeObj, l = t(i, o, a.v, a.w), c = l.path, u = l.lca, d = 0, h = c[d], p = !0;
      for (; r !== a.w; ) {
        if (s = i.node(r), p) {
          for (; (h = c[d]) !== u && i.node(h).maxRank < s.rank; )
            d++;
          h === u && (p = !1);
        }
        if (!p) {
          for (; d < c.length - 1 && i.node(h = c[d + 1]).minRank <= s.rank; )
            d++;
          h = c[d];
        }
        i.setParent(r, h), r = i.successors(r)[0];
      }
    });
  }
  function t(i, o, r, s) {
    let a = [], l = [], c = Math.min(o[r].low, o[s].low), u = Math.max(o[r].lim, o[s].lim), d, h;
    d = r;
    do
      d = i.parent(d), a.push(d);
    while (d && (o[d].low > c || u > o[d].lim));
    for (h = d, d = s; (d = i.parent(d)) !== h; )
      l.push(d);
    return { path: a.concat(l.reverse()), lca: h };
  }
  function n(i) {
    let o = {}, r = 0;
    function s(a) {
      let l = r;
      i.children(a).forEach(s), o[a] = { low: l, lim: r++ };
    }
    return i.children().forEach(s), o;
  }
  return Ea;
}
var xa, Gd;
function _M() {
  if (Gd) return xa;
  Gd = 1;
  let e = it();
  xa = {
    run: t,
    cleanup: r
  };
  function t(s) {
    let a = e.addDummyNode(s, "root", {}, "_root"), l = i(s), c = Object.values(l), u = e.applyWithChunking(Math.max, c) - 1, d = 2 * u + 1;
    s.graph().nestingRoot = a, s.edges().forEach((p) => s.edge(p).minlen *= d);
    let h = o(s) + 1;
    s.children().forEach((p) => n(s, a, d, h, u, l, p)), s.graph().nodeRankFactor = d;
  }
  function n(s, a, l, c, u, d, h) {
    let p = s.children(h);
    if (!p.length) {
      h !== a && s.setEdge(a, h, { weight: 0, minlen: l });
      return;
    }
    let g = e.addBorderNode(s, "_bt"), b = e.addBorderNode(s, "_bb"), y = s.node(h);
    s.setParent(g, h), y.borderTop = g, s.setParent(b, h), y.borderBottom = b, p.forEach((E) => {
      n(s, a, l, c, u, d, E);
      let S = s.node(E), $ = S.borderTop ? S.borderTop : E, m = S.borderBottom ? S.borderBottom : E, N = S.borderTop ? c : 2 * c, _ = $ !== m ? 1 : u - d[h] + 1;
      s.setEdge(g, $, {
        weight: N,
        minlen: _,
        nestingEdge: !0
      }), s.setEdge(m, b, {
        weight: N,
        minlen: _,
        nestingEdge: !0
      });
    }), s.parent(h) || s.setEdge(a, g, { weight: 0, minlen: u + d[h] });
  }
  function i(s) {
    var a = {};
    function l(c, u) {
      var d = s.children(c);
      d && d.length && d.forEach((h) => l(h, u + 1)), a[c] = u;
    }
    return s.children().forEach((c) => l(c, 1)), a;
  }
  function o(s) {
    return s.edges().reduce((a, l) => a + s.edge(l).weight, 0);
  }
  function r(s) {
    var a = s.graph();
    s.removeNode(a.nestingRoot), delete a.nestingRoot, s.edges().forEach((l) => {
      var c = s.edge(l);
      c.nestingEdge && s.removeEdge(l);
    });
  }
  return xa;
}
var Sa, Yd;
function $M() {
  if (Yd) return Sa;
  Yd = 1;
  let e = it();
  Sa = t;
  function t(i) {
    function o(r) {
      let s = i.children(r), a = i.node(r);
      if (s.length && s.forEach(o), Object.hasOwn(a, "minRank")) {
        a.borderLeft = [], a.borderRight = [];
        for (let l = a.minRank, c = a.maxRank + 1; l < c; ++l)
          n(i, "borderLeft", "_bl", r, a, l), n(i, "borderRight", "_br", r, a, l);
      }
    }
    i.children().forEach(o);
  }
  function n(i, o, r, s, a, l) {
    let c = { width: 0, height: 0, rank: l, borderType: o }, u = a[o][l - 1], d = e.addDummyNode(i, "border", c, r);
    a[o][l] = d, i.setParent(d, s), u && i.setEdge(u, d, { weight: 1 });
  }
  return Sa;
}
var Ca, Xd;
function EM() {
  if (Xd) return Ca;
  Xd = 1, Ca = {
    adjust: e,
    undo: t
  };
  function e(l) {
    let c = l.graph().rankdir.toLowerCase();
    (c === "lr" || c === "rl") && n(l);
  }
  function t(l) {
    let c = l.graph().rankdir.toLowerCase();
    (c === "bt" || c === "rl") && o(l), (c === "lr" || c === "rl") && (s(l), n(l));
  }
  function n(l) {
    l.nodes().forEach((c) => i(l.node(c))), l.edges().forEach((c) => i(l.edge(c)));
  }
  function i(l) {
    let c = l.width;
    l.width = l.height, l.height = c;
  }
  function o(l) {
    l.nodes().forEach((c) => r(l.node(c))), l.edges().forEach((c) => {
      let u = l.edge(c);
      u.points.forEach(r), Object.hasOwn(u, "y") && r(u);
    });
  }
  function r(l) {
    l.y = -l.y;
  }
  function s(l) {
    l.nodes().forEach((c) => a(l.node(c))), l.edges().forEach((c) => {
      let u = l.edge(c);
      u.points.forEach(a), Object.hasOwn(u, "x") && a(u);
    });
  }
  function a(l) {
    let c = l.x;
    l.x = l.y, l.y = c;
  }
  return Ca;
}
var Na, Kd;
function xM() {
  if (Kd) return Na;
  Kd = 1;
  let e = it();
  Na = t;
  function t(n) {
    let i = {}, o = n.nodes().filter((u) => !n.children(u).length), r = o.map((u) => n.node(u).rank), s = e.applyWithChunking(Math.max, r), a = e.range(s + 1).map(() => []);
    function l(u) {
      if (i[u]) return;
      i[u] = !0;
      let d = n.node(u);
      a[d.rank].push(u), n.successors(u).forEach(l);
    }
    return o.sort((u, d) => n.node(u).rank - n.node(d).rank).forEach(l), a;
  }
  return Na;
}
var Ia, Zd;
function SM() {
  if (Zd) return Ia;
  Zd = 1;
  let e = it().zipObject;
  Ia = t;
  function t(i, o) {
    let r = 0;
    for (let s = 1; s < o.length; ++s)
      r += n(i, o[s - 1], o[s]);
    return r;
  }
  function n(i, o, r) {
    let s = e(r, r.map((h, p) => p)), a = o.flatMap((h) => i.outEdges(h).map((p) => ({ pos: s[p.w], weight: i.edge(p).weight })).sort((p, g) => p.pos - g.pos)), l = 1;
    for (; l < r.length; ) l <<= 1;
    let c = 2 * l - 1;
    l -= 1;
    let u = new Array(c).fill(0), d = 0;
    return a.forEach((h) => {
      let p = h.pos + l;
      u[p] += h.weight;
      let g = 0;
      for (; p > 0; )
        p % 2 && (g += u[p + 1]), p = p - 1 >> 1, u[p] += h.weight;
      d += h.weight * g;
    }), d;
  }
  return Ia;
}
var Ma, Jd;
function CM() {
  if (Jd) return Ma;
  Jd = 1, Ma = e;
  function e(t, n = []) {
    return n.map((i) => {
      let o = t.inEdges(i);
      if (o.length) {
        let r = o.reduce((s, a) => {
          let l = t.edge(a), c = t.node(a.v);
          return {
            sum: s.sum + l.weight * c.order,
            weight: s.weight + l.weight
          };
        }, { sum: 0, weight: 0 });
        return {
          v: i,
          barycenter: r.sum / r.weight,
          weight: r.weight
        };
      } else
        return { v: i };
    });
  }
  return Ma;
}
var Ta, Qd;
function NM() {
  if (Qd) return Ta;
  Qd = 1;
  let e = it();
  Ta = t;
  function t(o, r) {
    let s = {};
    o.forEach((l, c) => {
      let u = s[l.v] = {
        indegree: 0,
        in: [],
        out: [],
        vs: [l.v],
        i: c
      };
      l.barycenter !== void 0 && (u.barycenter = l.barycenter, u.weight = l.weight);
    }), r.edges().forEach((l) => {
      let c = s[l.v], u = s[l.w];
      c !== void 0 && u !== void 0 && (u.indegree++, c.out.push(s[l.w]));
    });
    let a = Object.values(s).filter((l) => !l.indegree);
    return n(a);
  }
  function n(o) {
    let r = [];
    function s(l) {
      return (c) => {
        c.merged || (c.barycenter === void 0 || l.barycenter === void 0 || c.barycenter >= l.barycenter) && i(l, c);
      };
    }
    function a(l) {
      return (c) => {
        c.in.push(l), --c.indegree === 0 && o.push(c);
      };
    }
    for (; o.length; ) {
      let l = o.pop();
      r.push(l), l.in.reverse().forEach(s(l)), l.out.forEach(a(l));
    }
    return r.filter((l) => !l.merged).map((l) => e.pick(l, ["vs", "i", "barycenter", "weight"]));
  }
  function i(o, r) {
    let s = 0, a = 0;
    o.weight && (s += o.barycenter * o.weight, a += o.weight), r.weight && (s += r.barycenter * r.weight, a += r.weight), o.vs = r.vs.concat(o.vs), o.barycenter = s / a, o.weight = a, o.i = Math.min(r.i, o.i), r.merged = !0;
  }
  return Ta;
}
var Oa, ef;
function IM() {
  if (ef) return Oa;
  ef = 1;
  let e = it();
  Oa = t;
  function t(o, r) {
    let s = e.partition(o, (g) => Object.hasOwn(g, "barycenter")), a = s.lhs, l = s.rhs.sort((g, b) => b.i - g.i), c = [], u = 0, d = 0, h = 0;
    a.sort(i(!!r)), h = n(c, l, h), a.forEach((g) => {
      h += g.vs.length, c.push(g.vs), u += g.barycenter * g.weight, d += g.weight, h = n(c, l, h);
    });
    let p = { vs: c.flat(!0) };
    return d && (p.barycenter = u / d, p.weight = d), p;
  }
  function n(o, r, s) {
    let a;
    for (; r.length && (a = r[r.length - 1]).i <= s; )
      r.pop(), o.push(a.vs), s++;
    return s;
  }
  function i(o) {
    return (r, s) => r.barycenter < s.barycenter ? -1 : r.barycenter > s.barycenter ? 1 : o ? s.i - r.i : r.i - s.i;
  }
  return Oa;
}
var Aa, tf;
function MM() {
  if (tf) return Aa;
  tf = 1;
  let e = CM(), t = NM(), n = IM();
  Aa = i;
  function i(s, a, l, c) {
    let u = s.children(a), d = s.node(a), h = d ? d.borderLeft : void 0, p = d ? d.borderRight : void 0, g = {};
    h && (u = u.filter((S) => S !== h && S !== p));
    let b = e(s, u);
    b.forEach((S) => {
      if (s.children(S.v).length) {
        let $ = i(s, S.v, l, c);
        g[S.v] = $, Object.hasOwn($, "barycenter") && r(S, $);
      }
    });
    let y = t(b, l);
    o(y, g);
    let E = n(y, c);
    if (h && (E.vs = [h, E.vs, p].flat(!0), s.predecessors(h).length)) {
      let S = s.node(s.predecessors(h)[0]), $ = s.node(s.predecessors(p)[0]);
      Object.hasOwn(E, "barycenter") || (E.barycenter = 0, E.weight = 0), E.barycenter = (E.barycenter * E.weight + S.order + $.order) / (E.weight + 2), E.weight += 2;
    }
    return E;
  }
  function o(s, a) {
    s.forEach((l) => {
      l.vs = l.vs.flatMap((c) => a[c] ? a[c].vs : c);
    });
  }
  function r(s, a) {
    s.barycenter !== void 0 ? (s.barycenter = (s.barycenter * s.weight + a.barycenter * a.weight) / (s.weight + a.weight), s.weight += a.weight) : (s.barycenter = a.barycenter, s.weight = a.weight);
  }
  return Aa;
}
var Ra, nf;
function TM() {
  if (nf) return Ra;
  nf = 1;
  let e = Mt().Graph, t = it();
  Ra = n;
  function n(o, r, s, a) {
    a || (a = o.nodes());
    let l = i(o), c = new e({ compound: !0 }).setGraph({ root: l }).setDefaultNodeLabel((u) => o.node(u));
    return a.forEach((u) => {
      let d = o.node(u), h = o.parent(u);
      (d.rank === r || d.minRank <= r && r <= d.maxRank) && (c.setNode(u), c.setParent(u, h || l), o[s](u).forEach((p) => {
        let g = p.v === u ? p.w : p.v, b = c.edge(g, u), y = b !== void 0 ? b.weight : 0;
        c.setEdge(g, u, { weight: o.edge(p).weight + y });
      }), Object.hasOwn(d, "minRank") && c.setNode(u, {
        borderLeft: d.borderLeft[r],
        borderRight: d.borderRight[r]
      }));
    }), c;
  }
  function i(o) {
    for (var r; o.hasNode(r = t.uniqueId("_root")); ) ;
    return r;
  }
  return Ra;
}
var Da, of;
function OM() {
  if (of) return Da;
  of = 1, Da = e;
  function e(t, n, i) {
    let o = {}, r;
    i.forEach((s) => {
      let a = t.parent(s), l, c;
      for (; a; ) {
        if (l = t.parent(a), l ? (c = o[l], o[l] = a) : (c = r, r = a), c && c !== a) {
          n.setEdge(c, a);
          return;
        }
        a = l;
      }
    });
  }
  return Da;
}
var Pa, rf;
function AM() {
  if (rf) return Pa;
  rf = 1;
  let e = xM(), t = SM(), n = MM(), i = TM(), o = OM(), r = Mt().Graph, s = it();
  Pa = a;
  function a(d, h) {
    if (h && typeof h.customOrder == "function") {
      h.customOrder(d, a);
      return;
    }
    let p = s.maxRank(d), g = l(d, s.range(1, p + 1), "inEdges"), b = l(d, s.range(p - 1, -1, -1), "outEdges"), y = e(d);
    if (u(d, y), h && h.disableOptimalOrderHeuristic)
      return;
    let E = Number.POSITIVE_INFINITY, S;
    for (let $ = 0, m = 0; m < 4; ++$, ++m) {
      c($ % 2 ? g : b, $ % 4 >= 2), y = s.buildLayerMatrix(d);
      let N = t(d, y);
      N < E && (m = 0, S = Object.assign({}, y), E = N);
    }
    u(d, S);
  }
  function l(d, h, p) {
    const g = /* @__PURE__ */ new Map(), b = (y, E) => {
      g.has(y) || g.set(y, []), g.get(y).push(E);
    };
    for (const y of d.nodes()) {
      const E = d.node(y);
      if (typeof E.rank == "number" && b(E.rank, y), typeof E.minRank == "number" && typeof E.maxRank == "number")
        for (let S = E.minRank; S <= E.maxRank; S++)
          S !== E.rank && b(S, y);
    }
    return h.map(function(y) {
      return i(d, y, p, g.get(y) || []);
    });
  }
  function c(d, h) {
    let p = new r();
    d.forEach(function(g) {
      let b = g.graph().root, y = n(g, b, p, h);
      y.vs.forEach((E, S) => g.node(E).order = S), o(g, p, y.vs);
    });
  }
  function u(d, h) {
    Object.values(h).forEach((p) => p.forEach((g, b) => d.node(g).order = b));
  }
  return Pa;
}
var La, sf;
function RM() {
  if (sf) return La;
  sf = 1;
  let e = Mt().Graph, t = it();
  La = {
    positionX: p,
    findType1Conflicts: n,
    findType2Conflicts: i,
    addConflict: r,
    hasConflict: s,
    verticalAlignment: a,
    horizontalCompaction: l,
    alignCoordinates: d,
    findSmallestWidthAlignment: u,
    balance: h
  };
  function n(y, E) {
    let S = {};
    function $(m, N) {
      let _ = 0, T = 0, M = m.length, A = N[N.length - 1];
      return N.forEach((D, z) => {
        let R = o(y, D), J = R ? y.node(R).order : M;
        (R || D === A) && (N.slice(T, z + 1).forEach((k) => {
          y.predecessors(k).forEach((I) => {
            let x = y.node(I), P = x.order;
            (P < _ || J < P) && !(x.dummy && y.node(k).dummy) && r(S, I, k);
          });
        }), T = z + 1, _ = J);
      }), N;
    }
    return E.length && E.reduce($), S;
  }
  function i(y, E) {
    let S = {};
    function $(N, _, T, M, A) {
      let D;
      t.range(_, T).forEach((z) => {
        D = N[z], y.node(D).dummy && y.predecessors(D).forEach((R) => {
          let J = y.node(R);
          J.dummy && (J.order < M || J.order > A) && r(S, R, D);
        });
      });
    }
    function m(N, _) {
      let T = -1, M, A = 0;
      return _.forEach((D, z) => {
        if (y.node(D).dummy === "border") {
          let R = y.predecessors(D);
          R.length && (M = y.node(R[0]).order, $(_, A, z, T, M), A = z, T = M);
        }
        $(_, A, _.length, M, N.length);
      }), _;
    }
    return E.length && E.reduce(m), S;
  }
  function o(y, E) {
    if (y.node(E).dummy)
      return y.predecessors(E).find((S) => y.node(S).dummy);
  }
  function r(y, E, S) {
    if (E > S) {
      let m = E;
      E = S, S = m;
    }
    let $ = y[E];
    $ || (y[E] = $ = {}), $[S] = !0;
  }
  function s(y, E, S) {
    if (E > S) {
      let $ = E;
      E = S, S = $;
    }
    return !!y[E] && Object.hasOwn(y[E], S);
  }
  function a(y, E, S, $) {
    let m = {}, N = {}, _ = {};
    return E.forEach((T) => {
      T.forEach((M, A) => {
        m[M] = M, N[M] = M, _[M] = A;
      });
    }), E.forEach((T) => {
      let M = -1;
      T.forEach((A) => {
        let D = $(A);
        if (D.length) {
          D = D.sort((R, J) => _[R] - _[J]);
          let z = (D.length - 1) / 2;
          for (let R = Math.floor(z), J = Math.ceil(z); R <= J; ++R) {
            let k = D[R];
            N[A] === A && M < _[k] && !s(S, A, k) && (N[k] = A, N[A] = m[A] = m[k], M = _[k]);
          }
        }
      });
    }), { root: m, align: N };
  }
  function l(y, E, S, $, m) {
    let N = {}, _ = c(y, E, S, m), T = m ? "borderLeft" : "borderRight";
    function M(z, R) {
      let J = _.nodes(), k = J.pop(), I = {};
      for (; k; )
        I[k] ? z(k) : (I[k] = !0, J.push(k), J = J.concat(R(k))), k = J.pop();
    }
    function A(z) {
      N[z] = _.inEdges(z).reduce((R, J) => Math.max(R, N[J.v] + _.edge(J)), 0);
    }
    function D(z) {
      let R = _.outEdges(z).reduce((k, I) => Math.min(k, N[I.w] - _.edge(I)), Number.POSITIVE_INFINITY), J = y.node(z);
      R !== Number.POSITIVE_INFINITY && J.borderType !== T && (N[z] = Math.max(N[z], R));
    }
    return M(A, _.predecessors.bind(_)), M(D, _.successors.bind(_)), Object.keys($).forEach((z) => N[z] = N[S[z]]), N;
  }
  function c(y, E, S, $) {
    let m = new e(), N = y.graph(), _ = g(N.nodesep, N.edgesep, $);
    return E.forEach((T) => {
      let M;
      T.forEach((A) => {
        let D = S[A];
        if (m.setNode(D), M) {
          var z = S[M], R = m.edge(z, D);
          m.setEdge(z, D, Math.max(_(y, A, M), R || 0));
        }
        M = A;
      });
    }), m;
  }
  function u(y, E) {
    return Object.values(E).reduce((S, $) => {
      let m = Number.NEGATIVE_INFINITY, N = Number.POSITIVE_INFINITY;
      Object.entries($).forEach(([T, M]) => {
        let A = b(y, T) / 2;
        m = Math.max(M + A, m), N = Math.min(M - A, N);
      });
      const _ = m - N;
      return _ < S[0] && (S = [_, $]), S;
    }, [Number.POSITIVE_INFINITY, null])[1];
  }
  function d(y, E) {
    let S = Object.values(E), $ = t.applyWithChunking(Math.min, S), m = t.applyWithChunking(Math.max, S);
    ["u", "d"].forEach((N) => {
      ["l", "r"].forEach((_) => {
        let T = N + _, M = y[T];
        if (M === E) return;
        let A = Object.values(M), D = $ - t.applyWithChunking(Math.min, A);
        _ !== "l" && (D = m - t.applyWithChunking(Math.max, A)), D && (y[T] = t.mapValues(M, (z) => z + D));
      });
    });
  }
  function h(y, E) {
    return t.mapValues(y.ul, (S, $) => {
      if (E)
        return y[E.toLowerCase()][$];
      {
        let m = Object.values(y).map((N) => N[$]).sort((N, _) => N - _);
        return (m[1] + m[2]) / 2;
      }
    });
  }
  function p(y) {
    let E = t.buildLayerMatrix(y), S = Object.assign(
      n(y, E),
      i(y, E)
    ), $ = {}, m;
    ["u", "d"].forEach((_) => {
      m = _ === "u" ? E : Object.values(E).reverse(), ["l", "r"].forEach((T) => {
        T === "r" && (m = m.map((z) => Object.values(z).reverse()));
        let M = (_ === "u" ? y.predecessors : y.successors).bind(y), A = a(y, m, S, M), D = l(
          y,
          m,
          A.root,
          A.align,
          T === "r"
        );
        T === "r" && (D = t.mapValues(D, (z) => -z)), $[_ + T] = D;
      });
    });
    let N = u(y, $);
    return d($, N), h($, y.graph().align);
  }
  function g(y, E, S) {
    return ($, m, N) => {
      let _ = $.node(m), T = $.node(N), M = 0, A;
      if (M += _.width / 2, Object.hasOwn(_, "labelpos"))
        switch (_.labelpos.toLowerCase()) {
          case "l":
            A = -_.width / 2;
            break;
          case "r":
            A = _.width / 2;
            break;
        }
      if (A && (M += S ? A : -A), A = 0, M += (_.dummy ? E : y) / 2, M += (T.dummy ? E : y) / 2, M += T.width / 2, Object.hasOwn(T, "labelpos"))
        switch (T.labelpos.toLowerCase()) {
          case "l":
            A = T.width / 2;
            break;
          case "r":
            A = -T.width / 2;
            break;
        }
      return A && (M += S ? A : -A), A = 0, M;
    };
  }
  function b(y, E) {
    return y.node(E).width;
  }
  return La;
}
var Ba, af;
function DM() {
  if (af) return Ba;
  af = 1;
  let e = it(), t = RM().positionX;
  Ba = n;
  function n(o) {
    o = e.asNonCompoundGraph(o), i(o), Object.entries(t(o)).forEach(([r, s]) => o.node(r).x = s);
  }
  function i(o) {
    let r = e.buildLayerMatrix(o), s = o.graph().ranksep, a = 0;
    r.forEach((l) => {
      const c = l.reduce((u, d) => {
        const h = o.node(d).height;
        return u > h ? u : h;
      }, 0);
      l.forEach((u) => o.node(u).y = a + c / 2), a += c + s;
    });
  }
  return Ba;
}
var Va, lf;
function PM() {
  if (lf) return Va;
  lf = 1;
  let e = mM(), t = yM(), n = bM(), i = it().normalizeRanks, o = kM(), r = it().removeEmptyRanks, s = _M(), a = $M(), l = EM(), c = AM(), u = DM(), d = it(), h = Mt().Graph;
  Va = p;
  function p(Z, ie) {
    let ne = ie && ie.debugTiming ? d.time : d.notime;
    ne("layout", () => {
      let ee = ne("  buildLayoutGraph", () => M(Z));
      ne("  runLayout", () => g(ee, ne, ie)), ne("  updateInputGraph", () => b(Z, ee));
    });
  }
  function g(Z, ie, ne) {
    ie("    makeSpaceForEdgeLabels", () => A(Z)), ie("    removeSelfEdges", () => L(Z)), ie("    acyclic", () => e.run(Z)), ie("    nestingGraph.run", () => s.run(Z)), ie("    rank", () => n(d.asNonCompoundGraph(Z))), ie("    injectEdgeLabelProxies", () => D(Z)), ie("    removeEmptyRanks", () => r(Z)), ie("    nestingGraph.cleanup", () => s.cleanup(Z)), ie("    normalizeRanks", () => i(Z)), ie("    assignRankMinMax", () => z(Z)), ie("    removeEdgeLabelProxies", () => R(Z)), ie("    normalize.run", () => t.run(Z)), ie("    parentDummyChains", () => o(Z)), ie("    addBorderSegments", () => a(Z)), ie("    order", () => c(Z, ne)), ie("    insertSelfEdges", () => U(Z)), ie("    adjustCoordinateSystem", () => l.adjust(Z)), ie("    position", () => u(Z)), ie("    positionSelfEdges", () => te(Z)), ie("    removeBorderNodes", () => P(Z)), ie("    normalize.undo", () => t.undo(Z)), ie("    fixupEdgeLabelCoords", () => I(Z)), ie("    undoCoordinateSystem", () => l.undo(Z)), ie("    translateGraph", () => J(Z)), ie("    assignNodeIntersects", () => k(Z)), ie("    reversePoints", () => x(Z)), ie("    acyclic.undo", () => e.undo(Z));
  }
  function b(Z, ie) {
    Z.nodes().forEach((ne) => {
      let ee = Z.node(ne), X = ie.node(ne);
      ee && (ee.x = X.x, ee.y = X.y, ee.rank = X.rank, ie.children(ne).length && (ee.width = X.width, ee.height = X.height));
    }), Z.edges().forEach((ne) => {
      let ee = Z.edge(ne), X = ie.edge(ne);
      ee.points = X.points, Object.hasOwn(X, "x") && (ee.x = X.x, ee.y = X.y);
    }), Z.graph().width = ie.graph().width, Z.graph().height = ie.graph().height;
  }
  let y = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"], E = { ranksep: 50, edgesep: 20, nodesep: 50, rankdir: "tb" }, S = ["acyclicer", "ranker", "rankdir", "align"], $ = ["width", "height", "rank"], m = { width: 0, height: 0 }, N = ["minlen", "weight", "width", "height", "labeloffset"], _ = {
    minlen: 1,
    weight: 1,
    width: 0,
    height: 0,
    labeloffset: 10,
    labelpos: "r"
  }, T = ["labelpos"];
  function M(Z) {
    let ie = new h({ multigraph: !0, compound: !0 }), ne = le(Z.graph());
    return ie.setGraph(Object.assign(
      {},
      E,
      Q(ne, y),
      d.pick(ne, S)
    )), Z.nodes().forEach((ee) => {
      let X = le(Z.node(ee));
      const q = Q(X, $);
      Object.keys(m).forEach((ce) => {
        q[ce] === void 0 && (q[ce] = m[ce]);
      }), ie.setNode(ee, q), ie.setParent(ee, Z.parent(ee));
    }), Z.edges().forEach((ee) => {
      let X = le(Z.edge(ee));
      ie.setEdge(ee, Object.assign(
        {},
        _,
        Q(X, N),
        d.pick(X, T)
      ));
    }), ie;
  }
  function A(Z) {
    let ie = Z.graph();
    ie.ranksep /= 2, Z.edges().forEach((ne) => {
      let ee = Z.edge(ne);
      ee.minlen *= 2, ee.labelpos.toLowerCase() !== "c" && (ie.rankdir === "TB" || ie.rankdir === "BT" ? ee.width += ee.labeloffset : ee.height += ee.labeloffset);
    });
  }
  function D(Z) {
    Z.edges().forEach((ie) => {
      let ne = Z.edge(ie);
      if (ne.width && ne.height) {
        let ee = Z.node(ie.v), q = { rank: (Z.node(ie.w).rank - ee.rank) / 2 + ee.rank, e: ie };
        d.addDummyNode(Z, "edge-proxy", q, "_ep");
      }
    });
  }
  function z(Z) {
    let ie = 0;
    Z.nodes().forEach((ne) => {
      let ee = Z.node(ne);
      ee.borderTop && (ee.minRank = Z.node(ee.borderTop).rank, ee.maxRank = Z.node(ee.borderBottom).rank, ie = Math.max(ie, ee.maxRank));
    }), Z.graph().maxRank = ie;
  }
  function R(Z) {
    Z.nodes().forEach((ie) => {
      let ne = Z.node(ie);
      ne.dummy === "edge-proxy" && (Z.edge(ne.e).labelRank = ne.rank, Z.removeNode(ie));
    });
  }
  function J(Z) {
    let ie = Number.POSITIVE_INFINITY, ne = 0, ee = Number.POSITIVE_INFINITY, X = 0, q = Z.graph(), ce = q.marginx || 0, be = q.marginy || 0;
    function Ae(we) {
      let xe = we.x, B = we.y, F = we.width, O = we.height;
      ie = Math.min(ie, xe - F / 2), ne = Math.max(ne, xe + F / 2), ee = Math.min(ee, B - O / 2), X = Math.max(X, B + O / 2);
    }
    Z.nodes().forEach((we) => Ae(Z.node(we))), Z.edges().forEach((we) => {
      let xe = Z.edge(we);
      Object.hasOwn(xe, "x") && Ae(xe);
    }), ie -= ce, ee -= be, Z.nodes().forEach((we) => {
      let xe = Z.node(we);
      xe.x -= ie, xe.y -= ee;
    }), Z.edges().forEach((we) => {
      let xe = Z.edge(we);
      xe.points.forEach((B) => {
        B.x -= ie, B.y -= ee;
      }), Object.hasOwn(xe, "x") && (xe.x -= ie), Object.hasOwn(xe, "y") && (xe.y -= ee);
    }), q.width = ne - ie + ce, q.height = X - ee + be;
  }
  function k(Z) {
    Z.edges().forEach((ie) => {
      let ne = Z.edge(ie), ee = Z.node(ie.v), X = Z.node(ie.w), q, ce;
      ne.points ? (q = ne.points[0], ce = ne.points[ne.points.length - 1]) : (ne.points = [], q = X, ce = ee), ne.points.unshift(d.intersectRect(ee, q)), ne.points.push(d.intersectRect(X, ce));
    });
  }
  function I(Z) {
    Z.edges().forEach((ie) => {
      let ne = Z.edge(ie);
      if (Object.hasOwn(ne, "x"))
        switch ((ne.labelpos === "l" || ne.labelpos === "r") && (ne.width -= ne.labeloffset), ne.labelpos) {
          case "l":
            ne.x -= ne.width / 2 + ne.labeloffset;
            break;
          case "r":
            ne.x += ne.width / 2 + ne.labeloffset;
            break;
        }
    });
  }
  function x(Z) {
    Z.edges().forEach((ie) => {
      let ne = Z.edge(ie);
      ne.reversed && ne.points.reverse();
    });
  }
  function P(Z) {
    Z.nodes().forEach((ie) => {
      if (Z.children(ie).length) {
        let ne = Z.node(ie), ee = Z.node(ne.borderTop), X = Z.node(ne.borderBottom), q = Z.node(ne.borderLeft[ne.borderLeft.length - 1]), ce = Z.node(ne.borderRight[ne.borderRight.length - 1]);
        ne.width = Math.abs(ce.x - q.x), ne.height = Math.abs(X.y - ee.y), ne.x = q.x + ne.width / 2, ne.y = ee.y + ne.height / 2;
      }
    }), Z.nodes().forEach((ie) => {
      Z.node(ie).dummy === "border" && Z.removeNode(ie);
    });
  }
  function L(Z) {
    Z.edges().forEach((ie) => {
      if (ie.v === ie.w) {
        var ne = Z.node(ie.v);
        ne.selfEdges || (ne.selfEdges = []), ne.selfEdges.push({ e: ie, label: Z.edge(ie) }), Z.removeEdge(ie);
      }
    });
  }
  function U(Z) {
    var ie = d.buildLayerMatrix(Z);
    ie.forEach((ne) => {
      var ee = 0;
      ne.forEach((X, q) => {
        var ce = Z.node(X);
        ce.order = q + ee, (ce.selfEdges || []).forEach((be) => {
          d.addDummyNode(Z, "selfedge", {
            width: be.label.width,
            height: be.label.height,
            rank: ce.rank,
            order: q + ++ee,
            e: be.e,
            label: be.label
          }, "_se");
        }), delete ce.selfEdges;
      });
    });
  }
  function te(Z) {
    Z.nodes().forEach((ie) => {
      var ne = Z.node(ie);
      if (ne.dummy === "selfedge") {
        var ee = Z.node(ne.e.v), X = ee.x + ee.width / 2, q = ee.y, ce = ne.x - X, be = ee.height / 2;
        Z.setEdge(ne.e, ne.label), Z.removeNode(ie), ne.label.points = [
          { x: X + 2 * ce / 3, y: q - be },
          { x: X + 5 * ce / 6, y: q - be },
          { x: X + ce, y: q },
          { x: X + 5 * ce / 6, y: q + be },
          { x: X + 2 * ce / 3, y: q + be }
        ], ne.label.x = ne.x, ne.label.y = ne.y;
      }
    });
  }
  function Q(Z, ie) {
    return d.mapValues(d.pick(Z, ie), Number);
  }
  function le(Z) {
    var ie = {};
    return Z && Object.entries(Z).forEach(([ne, ee]) => {
      typeof ne == "string" && (ne = ne.toLowerCase()), ie[ne] = ee;
    }), ie;
  }
  return Va;
}
var Fa, uf;
function LM() {
  if (uf) return Fa;
  uf = 1;
  let e = it(), t = Mt().Graph;
  Fa = {
    debugOrdering: n
  };
  function n(i) {
    let o = e.buildLayerMatrix(i), r = new t({ compound: !0, multigraph: !0 }).setGraph({});
    return i.nodes().forEach((s) => {
      r.setNode(s, { label: s }), r.setParent(s, "layer" + i.node(s).rank);
    }), i.edges().forEach((s) => r.setEdge(s.v, s.w, {}, s.name)), o.forEach((s, a) => {
      let l = "layer" + a;
      r.setNode(l, { rank: "same" }), s.reduce((c, u) => (r.setEdge(c, u, { style: "invis" }), u));
    }), r;
  }
  return Fa;
}
var za, cf;
function BM() {
  return cf || (cf = 1, za = "1.1.8"), za;
}
var Ha, df;
function VM() {
  return df || (df = 1, Ha = {
    graphlib: Mt(),
    layout: PM(),
    debug: LM(),
    util: {
      time: it().time,
      notime: it().notime
    },
    version: BM()
  }), Ha;
}
var FM = VM();
const ff = /* @__PURE__ */ nM(FM), Wi = 26, pf = 26, zM = 120;
function Iv(e) {
  const t = [{ id: "result", label: "Finished" }];
  return (e.child_interface?.error_schema != null || e.error_schema != null) && t.push({ id: "failed", label: "Failed" }), t;
}
function ls(e) {
  if (!cp(e.kind)) return !1;
  const n = (e.config || {}).flow_ref;
  if (!n || typeof n != "object" || Array.isArray(n)) return !1;
  const i = n;
  return i.kind === "flow" && typeof i.id == "string" && i.id.length > 0 && typeof i.version == "number" && Number.isInteger(i.version) && i.version > 0;
}
function Ht(e) {
  return ls(e) ? Iv(e).filter((t) => t.id !== qt.id) : Gr(e.kind, e.ref).filter((t) => t.id !== qt.id);
}
function HM(e) {
  return (ls(e) ? void 0 : qo(e.kind, e.ref).continuation) || Ht(e)[0]?.id || void 0;
}
function bu(e) {
  return ls(e) ? Iv(e).some((t) => t.id === qt.id) : Gr(e.kind, e.ref).some((t) => t.id === qt.id);
}
function Yt(e) {
  const t = Ht(e);
  return Bh(t, bu(e));
}
function Mv(e) {
  return !!e && Number.isFinite(e.x) && Number.isFinite(e.y);
}
function kl(e, t, n, i) {
  const o = e.positions[t];
  return Mv(o) ? o : i[t] ? i[t] : { x: 60 + n % 4 * 280, y: 60 + Math.floor(n / 4) * 170 };
}
function sn(e, t = "TB") {
  const i = Object.keys(e.nodes).some((r) => !Mv(e.positions[r])) ? Ov(e, t) : {}, o = {};
  return Object.values(e.nodes).forEach((r, s) => {
    o[r.id] = kl(e, r.id, s, i);
  }), o;
}
function UM(e) {
  const t = {};
  for (const n of Object.values(e.edges)) (t[n.source_id] ||= []).push(n);
  return t;
}
function qM(e, t, n) {
  let i = 1 / 0, o = 1 / 0, r = -1 / 0, s = -1 / 0;
  for (const a of t) {
    const l = n[a];
    if (!l) continue;
    i = Math.min(i, l.x), o = Math.min(o, l.y);
    const c = Yt(e.nodes[a]);
    r = Math.max(r, l.x + c.width), s = Math.max(s, l.y + c.height);
  }
  return Number.isFinite(i) || (i = 0, o = 0, r = ri, s = wi), {
    x: i - Wi,
    y: o - Wi - pf,
    width: r - i + Wi * 2,
    height: s - o + Wi * 2 + pf
  };
}
function us(e, t, n) {
  const i = n || UM(e), o = {}, r = [], s = Object.values(e.nodes).filter((a) => Uo(a.kind) || a.kind === "cycle").map((a) => a.id).sort();
  for (const a of s) {
    const l = [], c = /* @__PURE__ */ new Set(), u = (i[a] || []).filter((d) => d.source_port === "body").map((d) => d.target_id);
    for (; u.length; ) {
      const d = u.pop();
      if (!(d === a || c.has(d) || !e.nodes[d]) && (c.add(d), !o[d])) {
        o[d] = a, l.push(d);
        for (const h of i[d] || []) u.push(h.target_id);
      }
    }
    l.length && r.push({ id: a, kind: e.nodes[a].kind, members: l, box: qM(e, l, t) });
  }
  return { containers: r, parentOf: o };
}
function WM(e, t, n, i, o, r = zM) {
  let s = 1 / 0, a = 1 / 0, l = -1 / 0, c = -1 / 0;
  const u = i[t], d = (p, g, b) => {
    const y = Yt(e.nodes[p]);
    s = Math.min(s, g), a = Math.min(a, b), l = Math.max(l, g + y.width), c = Math.max(c, b + y.height);
  };
  u && d(t, u.x, u.y);
  for (const p of n) {
    if (p === o) continue;
    const g = i[p];
    g && d(p, g.x, g.y);
  }
  Number.isFinite(s) || (s = 0, a = 0, l = ri, c = wi);
  const h = o && e.nodes[o] ? Yt(e.nodes[o]) : null;
  return {
    x: s - r,
    y: a - r,
    width: Math.max(l - s + r * 2, h?.width || 0),
    height: Math.max(c - a + r * 2, h?.height || 0)
  };
}
function jM(e, t, n, i = { width: ri, height: wi }) {
  const o = Math.max(n.x, n.x + n.width - i.width), r = Math.max(n.y, n.y + n.height - i.height);
  return {
    x: Math.min(Math.max(e, n.x), o),
    y: Math.min(Math.max(t, n.y), r)
  };
}
function Tv(e, t, n, i) {
  const { containers: o } = us(e, n, i);
  let r = null;
  for (const s of o) {
    const a = s.box;
    t.x < a.x || t.x > a.x + a.width || t.y < a.y || t.y > a.y + a.height || (!r || a.width * a.height < r.box.width * r.box.height) && (r = s);
  }
  return r?.id ?? null;
}
function GM(e, t) {
  const n = new Map(t.map((r) => [r, /* @__PURE__ */ new Set()]));
  for (const r of Object.values(e.edges))
    !n.has(r.source_id) || !n.has(r.target_id) || (n.get(r.source_id)?.add(r.target_id), n.get(r.target_id)?.add(r.source_id));
  const i = /* @__PURE__ */ new Set(), o = [];
  for (const r of t) {
    if (i.has(r)) continue;
    const s = [], a = [r];
    for (i.add(r); a.length; ) {
      const l = a.pop();
      s.push(l);
      for (const c of n.get(l) || []) i.has(c) || (i.add(c), a.push(c));
    }
    o.push(s);
  }
  return o;
}
function Ov(e, t, n) {
  const i = Object.keys(e.nodes);
  if (!i.length) return {};
  const o = {}, r = GM(e, i).map((p) => {
    const g = new Set(p), b = new ff.graphlib.Graph();
    b.setGraph({ rankdir: t, nodesep: 48, ranksep: 84, marginx: 0, marginy: 0 }), b.setDefaultEdgeLabel(() => ({}));
    for (const _ of p) b.setNode(_, Yt(e.nodes[_]));
    const y = /* @__PURE__ */ new Set();
    for (const _ of Object.values(e.edges)) {
      if (!g.has(_.source_id) || !g.has(_.target_id)) continue;
      const T = `${_.source_id}->${_.target_id}`;
      y.has(T) || (y.add(T), b.setEdge(_.source_id, _.target_id));
    }
    ff.layout(b);
    let E = 1 / 0, S = 1 / 0, $ = -1 / 0, m = -1 / 0;
    const N = {};
    for (const _ of p) {
      const T = b.node(_);
      if (!T) continue;
      const M = T.x - T.width / 2, A = T.y - T.height / 2;
      N[_] = { x: M, y: A }, E = Math.min(E, M), S = Math.min(S, A), $ = Math.max($, M + T.width), m = Math.max(m, A + T.height);
    }
    for (const _ of Object.values(N))
      _.x -= E, _.y -= S;
    return { ids: p, local: N, width: $ - E, height: m - S };
  }), s = Math.max(0.01, n?.minZoom || 1), a = Math.max(Mr, (n?.width || 1200) / s - 80), l = Math.max(wi, (n?.height || 800) / s - 80), c = a <= Mr + 8 ? 6 : Math.max(12, Math.min(48, Math.floor(Math.min(a, l) * 0.04)));
  let u = 40, d = 40, h = 0;
  for (const p of r)
    if (t === "TB") {
      u > 40 && u + p.width > 40 + a && (u = 40, d += h + c, h = 0);
      for (const g of p.ids) o[g] = { x: Math.round(u + p.local[g].x), y: Math.round(d + p.local[g].y) };
      u += p.width + c, h = Math.max(h, p.height);
    } else {
      d > 40 && d + p.height > 40 + l && (d = 40, u += h + c, h = 0);
      for (const g of p.ids) o[g] = { x: Math.round(u + p.local[g].x), y: Math.round(d + p.local[g].y) };
      d += p.height + c, h = Math.max(h, p.width);
    }
  return o;
}
const YM = 248, XM = 128, KM = 420, ZM = 280;
function JM(e) {
  switch (e) {
    case "ok":
      return "var(--wf-edge-ok)";
    case "err":
      return "var(--wf-edge-err)";
    case "reject":
      return "var(--wf-edge-reject)";
    case "false":
      return "var(--wf-edge-false)";
    default:
      return "var(--wf-edge-default)";
  }
}
function QM(e, t) {
  if (!t) return;
  const n = t.edge[e.id];
  if (n !== "done" && n !== "active") return;
  const i = (e.source_port || "").toLowerCase();
  if (i === "true") return "True";
  if (i === "false") return "False";
  if (i === "approve" || i === "approved") return "Approved";
  if (i === "reject" || i === "rejected") return "Rejected";
  if (i === "failed") return "Failed";
}
function Av(e, t, n = "TB", i, o = !1, r = {}) {
  const s = [], a = Object.values(e.nodes), l = sn(e, n), c = {};
  for (const _ of Object.values(e.edges)) (c[_.source_id] ||= []).push(_);
  const u = Object.values(e.notes);
  u.forEach((_, T) => {
    if (_.kind !== "frame") return;
    const M = kl(e, _.id, T, {}), A = M.width || _.width || KM, D = M.height || _.height || ZM;
    s.push({
      id: _.id,
      type: "wfFrame",
      ariaLabel: `Frame: ${_.text || "Untitled frame"}`,
      focusable: !0,
      position: { x: M.x, y: M.y },
      data: { text: _.text, kind: "frame", width: A, height: D, color: _.color },
      zIndex: 0,
      style: { width: `${A}px`, height: `${D}px` }
    });
  });
  const { containers: d } = us(e, l, c);
  for (const _ of d) {
    const T = e.nodes[_.id];
    s.push({
      id: `__box_${_.id}`,
      type: "wfContainer",
      position: { x: _.box.x, y: _.box.y },
      class: "wf-container-node",
      data: {
        kind: _.kind,
        label: tt(T.title, T.ref),
        icon: qo(_.kind).icon
      },
      zIndex: 0,
      selectable: !1,
      draggable: !1,
      focusable: !1,
      style: {
        width: `${_.box.width}px`,
        height: `${_.box.height}px`,
        pointerEvents: "none"
      }
    });
  }
  u.forEach((_, T) => {
    if (_.kind === "frame") return;
    const M = kl(e, _.id, T, {}), A = M.width || _.width || YM, D = M.height || _.height || XM;
    s.push({
      id: _.id,
      type: "wfNote",
      ariaLabel: `Note: ${_.text || "Empty note"}`,
      focusable: !0,
      position: { x: M.x, y: M.y },
      data: { text: _.text, kind: "note", width: A, height: D, color: _.color },
      zIndex: 0,
      style: { width: `${A}px`, height: `${D}px` }
    });
  });
  let h = 0;
  for (const _ of a) {
    if (_.kind === "error") continue;
    const T = l[_.id];
    if (!T) continue;
    const M = Yt(_);
    h = Math.max(h, T.x + M.width);
  }
  const p = {};
  a.forEach((_) => {
    const T = qo(_.kind, _.ref), M = l[_.id], A = hi(_.kind) ? _.kind : void 0, D = !!A || _.pinned === !0 || !!_.boundary, z = ls(_), R = Ht(_), J = bu(_), k = c[_.id] || [], I = k.map((le) => le.source_port || ""), x = J && k.some((le) => Lt(le.source_port)), P = tt(_.title, _.ref), L = t?.node[_.id] || "idle", U = t?.durationMs?.[_.id], te = U != null ? zl(U) : void 0, Q = o2(_, z);
    p[_.id] = eT(R, A, J, n), s.push({
      id: _.id,
      type: "wfNode",
      ariaLabel: `${T.label} step: ${P}${L === "idle" ? "" : `, status ${L}`}`,
      focusable: !0,
      position: { x: M.x, y: M.y },
      zIndex: 1,
      data: {
        id: _.id,
        kind: _.kind,
        kindLabel: T.label,
        title: P,
        ref: _.ref_label || _.ref || "",
        icon: _.icon || T.icon,
        hueVar: T.hueVar,
        runStatus: L,
        runDurationLabel: te,
        outPorts: R,
        failedPort: J,
        failedWired: x,
        wiredPorts: I,
        pinned: D,
        pinnedOutput: r.pinnedOutputIds?.has(_.id) === !0,
        boundaryRole: A,
        direction: n,
        awaitingLabel: "Waiting for review",
        awaitingIcon: "tabler:hourglass",
        answerRoute: L === "awaiting" ? t?.answerRoute?.[_.id] : void 0,
        sub: z ? Q : void 0,
        summary: Q,
        issue: i?.get(_.id)
      }
    });
  });
  const g = new Set(a.map((_) => _.id)), b = Object.values(e.edges).filter(
    (_) => g.has(_.source_id) && g.has(_.target_id)
  ), y = /* @__PURE__ */ new Map();
  for (const _ of b) {
    const T = y.get(_.target_id) || [];
    T.push(_), y.set(_.target_id, T);
  }
  let E = 0;
  const S = /* @__PURE__ */ new Map();
  for (const _ of b) {
    if (n !== "TB") continue;
    const T = l[_.source_id], M = l[_.target_id], A = e.nodes[_.target_id];
    if (!T || !M || !A || A.kind === "error") continue;
    if (Or(_.source_port, A.kind) === "false" && A.kind === "finish" && M.y - T.y > 150 && Math.abs(T.x - M.x) < 160) {
      const z = E++;
      S.set(_.id, {
        laneX: h + 26 + z * 24,
        landOffset: 18 + z * 8
      });
    }
  }
  const $ = /* @__PURE__ */ new Map();
  for (const [_, T] of y) {
    const M = e.nodes[_];
    if (n !== "TB" || !M || M.kind !== "finish" || T.length < 2) continue;
    const A = [...T].sort((R, J) => {
      const k = S.has(R.id) ? 1 : 0, I = S.has(J.id) ? 1 : 0;
      return k !== I ? k - I : (l[R.source_id]?.y || 0) - (l[J.source_id]?.y || 0);
    }), D = Math.min(34, Math.floor(140 / Math.max(1, A.length - 1))), z = -Math.round((A.length - 1) * D / 2);
    A.forEach((R, J) => {
      $.set(R.id, z + J * D);
    });
  }
  const m = h + 28 + E * 24, N = [];
  for (const _ of b) {
    const T = e.nodes[_.source_id], M = e.nodes[_.target_id], A = Bl(e, _), D = Yr(M), z = Vl(M, D), R = !_.transform && eM(A, D) === "needs-mapping", J = tM(_, D, A), k = tt(T.title, T.ref), I = tt(M.title, M.ref), x = Lt(_.source_port) ? "Failed" : Ht(T).find((ce) => ce.id === (_.source_port || ""))?.label, P = `Connection from ${k}${x ? `, ${x} output` : ""} to ${I}`, L = Or(_.source_port, M.kind), U = S.get(_.id), te = `${_.source_id}:${_.source_port || ""}`, Q = r.focusPortKey || null, le = r.focusNodeId || (Q ? Q.split(":")[0] : null), Z = !!Q && Q === te, ie = !!le && (_.source_id === le || _.target_id === le), ne = t?.edge[_.id], X = !!t && ne !== "done" && ne !== "active" || !!Q && !Z || !Q && !!le && !ie, q = Z || !Q && ie;
    N.push(tT(
      _,
      t,
      !o && R,
      o ? [] : J.unmappedRequired,
      n,
      {
        sources: p[_.source_id]?.sources,
        targets: p[_.target_id]?.targets
      },
      !o && z,
      P,
      {
        tone: L,
        targetKind: M.kind,
        busX: L === "err" ? m : void 0,
        bypassLaneX: U?.laneX,
        bypassLandOffset: U?.landOffset,
        targetOffset: $.get(_.id),
        runPill: QM(_, t),
        dimmed: X,
        highlighted: q
      }
    ));
  }
  return { flowNodes: s, flowEdges: N };
}
function eT(e, t, n = !1, i = "TB") {
  const o = t === "start" ? [] : i === "LR" || t === "error" ? ["in-left"] : ["in-top"], r = e.length > 1 || (e[0]?.id ?? "") !== "", s = t !== "finish" && t !== "error", a = s ? r ? e.map((l) => l.id) : [i === "LR" ? "out-right" : "out-bottom"] : [];
  return s && n && a.push(qt.id), { sources: a, targets: o };
}
function hf(e, t, n) {
  const i = e || n;
  return !t || t.includes(i) ? i : t.includes(n) ? n : t[0] ?? n;
}
function tT(e, t, n = !1, i = [], o = "TB", r, s = !1, a, l = {}) {
  const c = t?.edge[e.id] === "active", u = t?.edge[e.id] === "done", d = l.tone || Or(e.source_port, l.targetKind), h = ["wf-edge", `wf-edge--tone-${d}`];
  c ? h.push("wf-edge--active") : u ? h.push("wf-edge--done") : n && h.push("wf-edge--needs-map"), i.length && h.push("wf-edge--unmapped-required"), s && h.push("wf-edge--contract-unavailable"), l.dimmed && h.push("wf-edge--dim"), l.highlighted && h.push("wf-edge--highlight");
  const p = o === "LR" || l.targetKind === "error" ? "in-left" : "in-top", g = {
    id: e.id,
    source: e.source_id,
    target: e.target_id,
    type: "mapping-completeness",
    ariaLabel: a,
    focusable: !0,
    animated: c,
    data: {
      active: c,
      done: u,
      needsMapping: n,
      unmappedRequired: i,
      contractUnavailable: s,
      transform: e.transform || "",
      sourcePort: e.source_port || "",
      tone: d,
      busX: l.busX,
      bypassLaneX: l.bypassLaneX,
      bypassLandOffset: l.bypassLandOffset,
      targetOffset: l.targetOffset,
      runPill: l.runPill,
      dimmed: l.dimmed,
      highlighted: l.highlighted
    },
    class: h.join(" "),
    style: { strokeWidth: l.highlighted ? 2.6 : c ? 2.4 : 1.9 },
    markerEnd: {
      type: Sr.ArrowClosed,
      width: 14,
      height: 12,
      color: JM(d)
    },
    labelBgPadding: [5, 3],
    labelBgBorderRadius: 4
  };
  return g.sourceHandle = hf(
    e.source_port,
    r?.sources,
    o === "LR" ? "out-right" : "out-bottom"
  ), g.targetHandle = hf(
    e.target_port,
    r?.targets,
    p
  ), g;
}
function Lr(e) {
  return e.toLowerCase().replace(/[^a-z0-9]+/g, "");
}
function nT(e) {
  const t = e.match === "exact" ? "the names match" : `“${e.sourceName}” is the same field name`, n = e.typed ? "the types are compatible" : "the upstream type isn’t declared, so type wasn’t checked";
  return `${e.title} ← ${e.expr} · ${t} and ${n}.`;
}
function oT(e, t) {
  return uv(e, t).map((i) => ({ name: i.name, expr: i.expr, type: i.type || "any" }));
}
function vf(e, t) {
  const n = Lr(e.key), i = e.type || "any";
  return t.filter((o) => Lr(o.name) === n && vu(o.type, i));
}
function iT(e, t) {
  const n = Lr(e.key);
  return t.some((o) => Lr(o.name) === n) ? "type" : "none";
}
function rT(e, t) {
  const n = t.name === e.key ? "exact" : "canonical", i = t.type !== "any" && !!e.type && e.type !== "any";
  return {
    key: e.key,
    title: e.title || e.key,
    expr: t.expr,
    sourceName: t.name,
    sourceType: t.type,
    targetType: e.type || "any",
    required: e.required,
    match: n,
    typed: i,
    why: nT({ title: e.title || e.key, expr: t.expr, sourceName: t.name, match: n, typed: i })
  };
}
function sT(e, t, n = "output") {
  const i = bi(t);
  if (!i.length || !go(t))
    return { status: "skip", fields: [], transform: "", unresolved: [] };
  const o = oT(e, n), r = [], s = [];
  for (const l of i) {
    const c = vf(l, o);
    if (c.length === 1) {
      s.push(rT(l, c[0]));
      continue;
    }
    if (l.required) {
      const u = c.length > 1 ? "multiple" : iT(l, o);
      r.push({
        key: l.key,
        title: l.title || l.key,
        reason: u,
        candidates: (c.length > 1 ? c : vf(l, o)).map((d) => d.expr)
      });
    }
  }
  if (r.length)
    return { status: "ambiguous", fields: [], transform: "", unresolved: r };
  if (!s.length)
    return { status: "skip", fields: [], transform: "", unresolved: [] };
  const a = s.map((l) => ({ key: l.key, mode: "expr", value: l.expr }));
  return { status: "auto", fields: s, transform: wl(a), unresolved: [] };
}
function aT(e, t) {
  const n = e.nodes[t];
  return n ? Gr(n.kind, n.ref).some((o) => o.id === "failed") : !1;
}
function lT(e, t, n, i = gt) {
  const o = e.edges[t.id];
  if (!o) return null;
  if (n.kind === "mapping")
    return {
      commands: [yr(o.id, { transform: n.transform })],
      select: { kind: "edge", id: o.id },
      refit: !1
    };
  if (n.kind === "failure_route") {
    const r = e.nodes[o.source_id];
    return !n.available || !r || !aT(e, r.id) ? null : {
      commands: [
        // A success-path transform is not valid for the stable {code,message} failure
        // envelope. Clear it and let the normal mapper loudness guide any recovery input.
        yr(o.id, { source_port: "failed", transform: "" })
      ],
      select: { kind: "edge", id: o.id },
      refit: !1
    };
  }
  if (n.kind === "condition") {
    const r = i(), s = i(), a = i(), l = [
      Xo(o.id),
      Go({
        id: r,
        kind: "branch",
        title: "Condition",
        config: { predicate: n.predicate }
      }),
      Yo({
        id: s,
        source_id: o.source_id,
        target_id: r,
        source_port: o.source_port
      }),
      Yo({
        id: a,
        source_id: r,
        target_id: o.target_id,
        source_port: "true",
        target_port: o.target_port,
        transform: o.transform
      })
    ], c = e.positions[o.source_id], u = e.positions[o.target_id];
    return c && u && l.push(_t(
      r,
      (c.x + u.x) / 2,
      (c.y + u.y) / 2
    )), {
      commands: l,
      select: { kind: "node", id: r },
      refit: !0
    };
  }
  return { commands: [], select: null, refit: !1 };
}
function uT(e, t, n) {
  const i = t.source, o = t.target;
  if (!i || !o) return null;
  const r = sn(e, n), { parentOf: s } = us(e, r), a = t.sourceHandle === "body" ? i : s[i];
  if (!a || s[o] === a || Tv(e, r[o], r) === a) return null;
  const l = r[i];
  return l ? { x: l.x, y: l.y + 120 } : null;
}
function Br(e, t, n) {
  const i = e.nodes[t.source], o = e.nodes[t.target], r = Dr(t.sourceHandle) && i?.kind === "start" ? "out" : $n(t.sourceHandle), s = Dr(t.targetHandle) && (o?.kind === "finish" || o?.kind === "error") ? "in" : $n(t.targetHandle), a = {
    source: t.source,
    target: t.target,
    sourceHandle: r,
    targetHandle: s
  };
  if (!_v(a, Object.values(e.edges))) return null;
  const l = gt(), c = [Yo({
    id: l,
    source_id: t.source,
    target_id: t.target,
    source_port: r,
    target_port: s
  })], u = uT(e, t, n);
  u && c.push(_t(t.target, u.x, u.y));
  const d = e.nodes[t.source], h = e.nodes[t.target], p = Bl(e, { source_id: t.source, source_port: t.sourceHandle || void 0 });
  let g = Yr(h);
  const b = zw(p, h);
  b && h && (c.push(Cp(h.id, { config: { ...h.config || {}, output_schema: b } })), g = b);
  const y = sT(p, g, "output"), E = d ? Gr(d.kind, d.ref) : [], S = !!d && E.some((m) => m.id === "failed");
  let $ = b ? "adopt-finish" : Vl(h, g) ? "contract-unavailable" : "plain";
  return !b && $ !== "contract-unavailable" && y.status === "auto" ? (c.push(yr(l, { transform: y.transform })), $ = "auto") : !b && $ !== "contract-unavailable" && y.status === "ambiguous" && ($ = "ambiguous"), { edgeId: l, cmds: c, action: $, result: y, sourceId: t.source, targetId: t.target, sourceSchema: p, targetSchema: g, sourceFailureAvailable: S };
}
function cT(e, t, n, i, o) {
  const r = e.edges[t];
  if (!r) return null;
  const s = { ...e }, a = [...i, Xo(t)];
  Ar(s, a);
  const l = s.nodes[n];
  if (!l || hi(l.kind)) return null;
  const c = Br(s, {
    source: r.source_id,
    sourceHandle: r.source_port ?? null,
    target: n,
    targetHandle: null
  }, o);
  if (!c) return null;
  Ar(s, c.cmds);
  const u = Br(s, {
    source: n,
    sourceHandle: HM(l) ?? null,
    target: r.target_id,
    targetHandle: r.target_port ?? null
  }, o);
  return u ? [...a, ...c.cmds, ...u.cmds] : null;
}
function dT(e, t, n, i) {
  const o = e.edges[t];
  if (!o) return null;
  const r = e.nodes[n.source], s = e.nodes[n.target], a = Dr(n.sourceHandle) && r?.kind === "start" ? "out" : $n(n.sourceHandle), l = Dr(n.targetHandle) && (s?.kind === "finish" || s?.kind === "error") ? "in" : $n(n.targetHandle);
  if (n.source === o.source_id && n.target === o.target_id && (a || void 0) === (o.source_port || void 0) && (l || void 0) === (o.target_port || void 0))
    return null;
  const c = { ...e.edges };
  delete c[t];
  const u = { ...e, edges: c }, d = Br(u, n, i);
  return d ? {
    ...d,
    cmds: [Xo(t), ...d.cmds]
  } : null;
}
function fT(e) {
  const { engine: t, apply: n, select: i, layoutDir: o, viewingRun: r } = e, s = G(null), a = G(""), l = G(null), c = G(null), u = Rl(/* @__PURE__ */ new Map()), d = G(0);
  function h() {
    d.value++;
  }
  function p() {
    return { stroke: s.value === "error" ? "var(--wf-danger)" : s.value === "warn" ? "var(--wf-amber)" : s.value === "ok" ? "var(--p-success-500)" : "var(--wf-line-strong)", strokeWidth: 2, strokeDasharray: "4 3" };
  }
  function g(k) {
    if (!_v(k, Object.values(t.doc.edges)))
      return s.value = "error", a.value = k.source && k.source === k.target ? "A step can’t connect to itself." : "These steps are already connected.", "error";
    const I = t.doc.nodes[k.target || ""], x = Bl(t.doc, { source_id: k.source || "", source_port: k.sourceHandle || void 0 }), P = Yr(I);
    if (Vl(I, P))
      return s.value = "warn", a.value = "Input fields are still loading — connect to keep the route visible.", "warn";
    const L = yu(x, P);
    return L.status === "error" ? (s.value = "warn", a.value = "Needs a mapping — connect, then describe what flows here.", "warn") : (s.value = L.status, a.value = "", L.status);
  }
  function b(k) {
    return "id" in k ? !0 : r.value ? !1 : g(k) !== "error";
  }
  function y() {
    s.value = null, a.value = "", l.value = null;
  }
  function E(k) {
    u.clear(), c.value = null, n(k.cmds), k.action === "auto" ? (u.set(k.edgeId, { id: k.edgeId, sourceId: k.sourceId, targetId: k.targetId, result: k.result }), c.value = null, h()) : k.action === "ambiguous" ? (c.value = {
      id: k.edgeId,
      sourceId: k.sourceId,
      targetId: k.targetId,
      sourceSchema: k.sourceSchema,
      targetSchema: k.targetSchema,
      sourceRoot: "output",
      sourceFailureAvailable: k.sourceFailureAvailable,
      unresolved: k.result.unresolved
    }, h()) : (k.action === "plain" || k.action === "contract-unavailable") && i("edge", k.edgeId);
  }
  function S(k) {
    if (y(), r.value) return;
    const I = Br(t.doc, k, o.value);
    I && E(I);
  }
  function $(k) {
    if (y(), r.value || !k?.edge?.id || !k?.connection) return;
    const I = dT(t.doc, String(k.edge.id), k.connection, o.value);
    I && E(I);
  }
  function m() {
    c.value = null, h();
  }
  function N() {
    const k = !!c.value || u.size > 0;
    c.value = null, u.clear(), k && h();
  }
  function _(k) {
    const I = c.value;
    if (!I) return;
    const x = lT(t.doc, I, k);
    x && (x.commands.length && n(x.commands, x.refit), x.select && i(x.select.kind, x.select.id), c.value = null, h());
  }
  function T() {
    const k = c.value;
    k && (i("edge", k.id), c.value = null, h());
  }
  function M(k) {
    u.delete(k) && h();
  }
  function A(k) {
    i("edge", k), u.delete(k) && h();
  }
  function D(k) {
    for (const I of [...u.keys()])
      k.has(I) || u.delete(I);
    c.value && !k.has(c.value.id) && (c.value = null);
  }
  function z(k) {
    for (const I of k) {
      const x = String(I.id), P = c.value?.id === x ? "wf-edge--pending" : u.has(x) ? "wf-edge--auto" : "";
      if (!P) continue;
      const L = typeof I.class == "string" ? I.class : "";
      I.class = L ? `${L} ${P}` : P;
    }
  }
  function R() {
    y();
  }
  function J(k) {
    s.value && (l.value = { x: k.clientX, y: k.clientY });
  }
  return je(() => window.addEventListener("pointerup", y)), rt(() => window.removeEventListener("pointerup", y)), {
    connectStatus: s,
    connectMessage: a,
    connectXY: l,
    connectLineStyle: p,
    isValidConnection: b,
    resetConnectHint: y,
    onConnect: S,
    onEdgeUpdate: $,
    onConnectEnd: R,
    onCanvasMouseMove: J,
    // intent-edge
    pendingEdge: c,
    autoMapped: u,
    intentRev: d,
    dismissPending: m,
    clearIntentOverlays: N,
    acceptPending: _,
    openPendingMapper: T,
    dismissAutoMapped: M,
    openAutoMapped: A,
    pruneIntent: D,
    decorateEdges: z
  };
}
const ku = 28, Rv = 8;
function pT(e, t = ku, n = Rv) {
  const i = (e % n + n) % n;
  return { dx: i * t, dy: i * t };
}
const Dv = 64;
function hT(e, t, n = Dv) {
  return Math.abs(e.x - t.x) < n && Math.abs(e.y - t.y) < n;
}
function vT(e, t, n = ku, i = Dv, o = 40) {
  let r = { x: e.x, y: e.y }, s = 0;
  for (; s < o && t.some((a) => hT(r, a, i)); )
    r = { x: r.x + n, y: r.y + n }, s++;
  return r;
}
function gT(e, t, n = 20) {
  return e.x < t.x + t.width + n && e.x + e.width + n > t.x && e.y < t.y + t.height + n && e.y + e.height + n > t.y;
}
function mT(e, t, n, i = ku, o = 20, r = 24) {
  const s = (a) => !n.some((l) => gT({ ...a, ...t }, l, o));
  if (s(e)) return { ...e };
  for (let a = 1; a <= r; a++) {
    const l = a * i, u = [
      { x: e.x + l, y: e.y },
      { x: e.x, y: e.y + l },
      { x: e.x - l, y: e.y },
      { x: e.x, y: e.y - l },
      { x: e.x + l, y: e.y + l },
      { x: e.x - l, y: e.y + l },
      { x: e.x + l, y: e.y - l },
      { x: e.x - l, y: e.y - l }
    ].find(s);
    if (u) return u;
  }
  return { x: e.x + r * i, y: e.y + r * i };
}
function yT(e) {
  return (e instanceof Element ? e.closest(".vue-flow__edge") : null)?.getAttribute("data-id") || null;
}
function wT(e) {
  const { engine: t, layoutDir: n, apply: i, select: o, catalog: r, getViewport: s, screenToFlowCoordinate: a } = e, l = G(null);
  function c() {
    try {
      const m = s(), N = l.value?.getBoundingClientRect(), _ = N ? N.width / 2 : 400, T = N ? N.height / 2 : 260;
      return { x: Math.round((_ - m.x) / m.zoom), y: Math.round((T - m.y) / m.zoom) };
    } catch {
      return { x: 200, y: 160 };
    }
  }
  const u = G(0);
  function d() {
    return Object.values(sn(t.doc, n.value));
  }
  function h(m = sn(t.doc, n.value)) {
    return Object.entries(m).flatMap(([N, _]) => {
      const T = t.doc.nodes[N];
      if (!T) return [];
      const M = Yt(T);
      return [{ x: _.x, y: _.y, width: M.width, height: M.height }];
    });
  }
  function p() {
    const m = c(), { dx: N, dy: _ } = pT(u.value);
    return u.value = (u.value + 1) % Rv, vT({ x: m.x + N, y: m.y + _ }, d());
  }
  function g(m, N, _ = {}) {
    const T = N ? (u.value = 0, N) : p(), M = gt(), A = [
      Go({
        id: M,
        kind: m.kind,
        title: m.title,
        ref: m.ref
      }),
      _t(M, T.x, T.y)
    ], z = (_.edge ? cT(t.doc, _.edge, M, A, n.value) : null) ?? (_.bodyParent ? [...A, Yo({ id: gt(), source_id: _.bodyParent, target_id: M, source_port: "body" })] : A);
    return i(z), o("node", M), M;
  }
  function b(m) {
    const N = m ? (u.value = 0, m) : p(), _ = gt();
    i([Ja({ id: _, text: "" }), _t(_, N.x, N.y)]), o("note", _);
  }
  function y(m) {
    const N = m ? (u.value = 0, m) : p(), _ = gt();
    i([
      Ja({ id: _, text: "Frame", kind: "frame", color: "slate" }),
      _t(_, N.x, N.y, 420, 280)
    ]), o("note", _);
  }
  an(nv, (m, N, _, T, M) => {
    t.recordLayoutEcho(m, N, _), i([_t(m, N, _, T, M)]);
  });
  function S(m) {
    m.preventDefault();
    const N = m.dataTransfer?.getData("application/wf-item");
    if (!N) return;
    let _ = { x: 200, y: 160 };
    try {
      _ = a({ x: m.clientX, y: m.clientY });
    } catch {
    }
    if (N === "note:new") {
      b(_);
      return;
    }
    if (N === "frame:new") {
      y(_);
      return;
    }
    const T = r.value.find((R) => R.paletteId === N);
    if (!T) return;
    const M = sn(t.doc, n.value), A = Tv(t.doc, _, M), D = Yt({ kind: T.kind, title: T.title }), z = A ? _ : mT(_, D, h(M));
    g(T, z, { edge: yT(m.target) ?? void 0, bodyParent: A || void 0 });
  }
  function $(m) {
    m.preventDefault(), m.dataTransfer && (m.dataTransfer.dropEffect = "copy");
  }
  return { canvasEl: l, placeItem: g, placeNote: b, placeFrame: y, onDrop: S, onDragOver: $ };
}
const bT = /* @__PURE__ */ new Set(["INPUT", "TEXTAREA", "SELECT"]);
function Pv(e) {
  const t = e;
  if (!t) return !1;
  if (t.isContentEditable) return !0;
  const n = t.tagName;
  return typeof n == "string" && bT.has(n.toUpperCase());
}
function kT(e) {
  const t = !!(e.ctrlKey || e.metaKey);
  return t && (e.key === "k" || e.key === "K") ? "palette" : Pv(e.target) ? null : t && (e.key === "z" || e.key === "Z") ? e.shiftKey ? "redo" : "undo" : t && (e.key === "y" || e.key === "Y") ? "redo" : t && !e.shiftKey && (e.key === "c" || e.key === "C") ? "copy" : t && !e.shiftKey && (e.key === "v" || e.key === "V") ? "paste" : t && !e.shiftKey && (e.key === "d" || e.key === "D") ? "duplicate" : t && !e.shiftKey && (e.key === "a" || e.key === "A") ? "select-all" : t && e.key === "Enter" ? "run" : e.shiftKey && !t && (e.key === "1" || e.key === "!") ? "fit" : e.shiftKey && !t && (e.key === "2" || e.key === "@") ? "zoom-selection" : e.key === "Delete" || e.key === "Backspace" ? "delete" : e.key === "Escape" ? "escape" : null;
}
const _T = [
  "button",
  "a",
  "summary",
  "input",
  "textarea",
  "select",
  '[role="combobox"]',
  '[role="checkbox"]',
  '[role="switch"]',
  '[role="tab"]',
  '[role="menuitem"]',
  '[role="option"]',
  '[contenteditable]:not([contenteditable="false"])',
  '[tabindex]:not([tabindex="-1"]):not(.wf-canvas-root):not(.vue-flow__node):not(.vue-flow__edge)'
].join(", ");
function $T(e, t) {
  if (!e || typeof e != "object") return !1;
  let n = "nodeType" in e && e.nodeType === 3 ? e.parentElement : e;
  for (; n; ) {
    if (n === t) return !1;
    if (n.isContentEditable || typeof n.matches == "function" && n.matches(_T)) return !0;
    if (n.parentElement)
      n = n.parentElement;
    else {
      const i = typeof n.getRootNode == "function" ? n.getRootNode() : null;
      n = i && "host" in i ? i.host : null;
    }
  }
  return !1;
}
function ET(e) {
  const {
    deleteSelection: t,
    runHistory: n,
    paletteOpen: i,
    hasSelection: o,
    clearSelection: r,
    dismissOpenMenu: s,
    leaveInspectorLevel: a,
    fit: l,
    zoomSelection: c,
    copySelection: u,
    pasteSelection: d,
    duplicateSelection: h,
    selectAll: p,
    runWorkflow: g
  } = e, b = G(null), y = G(!1);
  function E(T) {
    T.preventDefault(), T.stopPropagation();
  }
  function S(T) {
    return T.composedPath().some((M) => {
      const A = M;
      return typeof A.getAttribute == "function" && A.getAttribute("role") === "dialog";
    });
  }
  function $() {
    ze(() => {
      b.value?.querySelector(".wf-palette-search input")?.focus();
    });
  }
  function m(T) {
    if (S(T)) return;
    const M = (typeof T.composedPath == "function" ? T.composedPath()[0] : void 0) ?? T.target;
    if (Pv(M)) {
      T.key === "Escape" && (M.blur?.(), E(T));
      return;
    }
    if ((T.key === " " || T.code === "Space") && !T.ctrlKey && !T.metaKey && !T.altKey && !$T(M, b.value)) {
      y.value = !0, E(T);
      return;
    }
    const A = kT({ key: T.key, ctrlKey: T.ctrlKey, metaKey: T.metaKey, shiftKey: T.shiftKey, target: M });
    A === "delete" ? (E(T), t()) : A === "undo" ? (E(T), n("undo")) : A === "redo" ? (E(T), n("redo")) : A === "palette" ? (E(T), i.value = !0, $()) : A === "copy" ? u && (E(T), u()) : A === "paste" ? d && (E(T), d()) : A === "duplicate" ? h && (E(T), h()) : A === "select-all" ? p && (E(T), p()) : A === "run" ? g && (E(T), g()) : A === "fit" ? l && (E(T), l()) : A === "zoom-selection" ? c && o.value && (E(T), c()) : A === "escape" && (s?.() ? E(T) : o.value ? (E(T), r(), b.value?.focus({ preventScroll: !0 })) : a?.() && E(T));
  }
  function N(T) {
    (T.key === " " || T.code === "Space") && (y.value = !1);
  }
  function _() {
    y.value = !1;
  }
  return je(() => {
    window.addEventListener("keyup", N), window.addEventListener("blur", _);
  }), rt(() => {
    window.removeEventListener("keyup", N), window.removeEventListener("blur", _);
  }), { rootEl: b, spacePanning: y, onKeyDown: m, onKeyUp: N, focusPaletteSearch: $ };
}
function xT(e) {
  const { engine: t, workflowId: n, rev: i, runState: o, viewingRun: r, viewingNodeHeaders: s, rebuild: a, clearSelection: l, error: c, panelOpen: u, historyOpen: d } = e, h = G(null);
  let p = !1, g = !1, b = { id: "", viewed: !1 }, y = "";
  const E = G(!1);
  let S = null;
  function $(B) {
    if (B !== y && (S?.(), S = null, y = B, !!B))
      try {
        const F = Qn(`dataflow:${B}`, () => {
          N();
        });
        typeof F == "function" && (S = F), g = !0;
      } catch {
      }
  }
  function m() {
    $(""), b = { id: "", viewed: !1 }, E.value = !1, r.value = null, s.value = [], o.value = hp(), l(), a();
  }
  async function N() {
    const B = b;
    if (B.id) {
      if (p) {
        g = !0;
        return;
      }
      p = !0;
      try {
        const { run: F, nodes: O, errorRouted: H } = await cc(n, B.id);
        if (b !== B) return;
        h.value = F, B.viewed && (r.value = F, s.value = O), o.value = sc(t.doc, O, F.status, H), a(), $(ac(F.status) && F.dataflow_id || ""), !B.viewed && !ac(F.status) && F.status !== "completed" && (c.value = F.error || `Run ${F.status}.`);
      } catch (F) {
        if (b !== B) return;
        if (Jw(F)) {
          h.value?.run_id === B.id && (h.value = null), m(), E.value = !0;
          return;
        }
        B.viewed && !r.value && m(), c.value = We(F, "Couldn’t load this run.");
      } finally {
        p = !1, g && (g = !1, N());
      }
    }
  }
  const _ = [];
  try {
    for (const B of [
      Qn(`kickside.thread.${n}`, (F) => {
        Kw(F, n) && N();
      }),
      Qn("@visibility", (F) => {
        F === !0 && N();
      }),
      Qn("@reconnect", () => {
        N();
      })
    ]) typeof B == "function" && _.push(B);
  } catch {
  }
  const T = G(!1), M = G([]), A = G(!1), D = G("");
  async function z() {
    A.value = !0, D.value = "";
    try {
      const B = await Ka(n, 20);
      M.value = B, B.length && !h.value && (h.value = B[0]);
    } catch (B) {
      D.value = We(B, "Couldn’t load runs.");
    } finally {
      A.value = !1;
    }
  }
  async function R() {
    if (!h.value)
      try {
        const B = await Ka(n, 1);
        B.length && !h.value && (h.value = B[0]);
      } catch {
      }
  }
  function J() {
    T.value = !T.value, T.value && (x.value = !1, d.value = !1, z());
  }
  function k(B, F = null) {
    return T.value = !1, m(), b = { id: B, viewed: !0 }, r.value = F, u.value = !0, N();
  }
  function I(B) {
    return k(B.run_id, B);
  }
  const x = G(!1), P = G(!1), L = G({}), U = G(0), te = G(""), Q = G(!0), le = W(() => {
    i.value;
    const B = Zw(t.doc);
    return B && t.doc.nodes[B] || null;
  }), Z = W(() => {
    const B = le.value;
    return B ? (B.config || {}).input_schema ?? B.input_schema : void 0;
  });
  function ie(B) {
    if (!B || typeof B != "object") return !1;
    const F = B.properties;
    return !!F && typeof F == "object" && Object.keys(F).length > 0;
  }
  const ne = W(() => ie(Z.value)), ee = W(() => !P.value && Q.value);
  function X(B) {
    b.viewed && m(), T.value = !1, d.value = !1, c.value = "", E.value = !1, te.value = "", L.value = B, Q.value = !0, U.value++, x.value = !0;
  }
  function q() {
    if (o.value.active) {
      m();
      return;
    }
    X({});
  }
  function ce() {
    x.value = !1;
  }
  async function be(B) {
    const F = b;
    let O = {};
    try {
      const H = await cc(n, B.run_id);
      H.input && (O = H.input);
    } catch {
    }
    b === F && X(O);
  }
  function Ae(B) {
    L.value = B || {};
  }
  function we(B) {
    Q.value = B;
  }
  async function xe() {
    const B = {};
    B.input = L.value || {}, te.value = "", P.value = !0;
    const F = b;
    try {
      const O = await rb(n, B);
      if (b !== F) return;
      b = { id: O, viewed: !1 }, o.value = sc(t.doc, [], "running"), x.value = !1, a(), await N();
    } catch (O) {
      te.value = We(O, "Couldn’t start the run.");
    } finally {
      P.value = !1;
    }
  }
  return rt(() => {
    b = { id: "", viewed: !1 }, $("");
    for (const B of _) B();
  }), {
    latestRun: h,
    runsOpen: T,
    runRows: M,
    runsLoading: A,
    runsError: D,
    simOpen: x,
    simBusy: P,
    simInput: L,
    simInputKey: U,
    simError: te,
    simInputValid: Q,
    startInputSchema: Z,
    startHasFields: ne,
    canRunSimulate: ee,
    stopRun: m,
    runGone: E,
    recheckRun: N,
    loadRuns: z,
    seedLatestRun: R,
    toggleRuns: J,
    viewRun: I,
    openRun: k,
    openSim: q,
    closeSim: ce,
    rerunSameInput: be,
    onSimInput: Ae,
    onSimValid: we,
    runSimulate: xe
  };
}
function gf(e, t, n = /* @__PURE__ */ new Set()) {
  const i = sn(e, t), o = [];
  for (const [r, s] of Object.entries(i)) {
    if (n.has(r)) continue;
    const a = e.nodes[r];
    if (!a) continue;
    const l = Yt(a);
    o.push({
      id: r,
      cx: s.x + l.width / 2,
      cy: s.y + l.height / 2
    });
  }
  return o;
}
function ST(e, t, n, i, o, r = 10) {
  const s = t.x + n.width / 2, a = t.y + n.height / 2;
  let l = null, c = null;
  for (let u = 0; u < o.length; u++) {
    const d = o[u];
    if (d.id !== e && (l === null && Math.abs(s - d.cx) <= r && (l = d.cx * i.zoom + i.x), c === null && Math.abs(a - d.cy) <= r && (c = d.cy * i.zoom + i.y), l !== null && c !== null))
      break;
  }
  return { x: l, y: c };
}
const CT = 48;
function NT(e) {
  return e ? hi(e.kind) || e.pinned === !0 || !!e.boundary : !0;
}
function zo(e) {
  return e === void 0 ? e : JSON.parse(JSON.stringify(e));
}
function Lv(e, t, n, i) {
  const o = [...new Set(n)].filter((h) => !NT(e.nodes[h])), r = [...new Set(i)].filter((h) => !!e.notes[h]);
  if (!o.length && !r.length) return null;
  const s = new Set(o), a = sn(e, t), l = {}, c = o.map((h) => {
    const p = e.nodes[h], g = a[h] || e.positions[h] || { x: 120, y: 120 };
    return l[h] = { x: Math.round(g.x), y: Math.round(g.y) }, zo(p);
  }), u = r.map((h) => {
    const p = e.notes[h], g = e.positions[h];
    return l[h] = {
      x: Math.round(g?.x ?? 120),
      y: Math.round(g?.y ?? 120),
      width: g?.width ?? p.width,
      height: g?.height ?? p.height
    }, zo(p);
  }), d = Object.values(e.edges).filter((h) => s.has(h.source_id) && s.has(h.target_id)).map((h) => zo(h));
  return { nodes: c, edges: d, notes: u, positions: l };
}
function Bv(e, t = 1) {
  const n = Math.max(1, t) * CT, i = /* @__PURE__ */ new Map(), o = [], r = [], s = [];
  for (const a of e.nodes) {
    const l = gt();
    i.set(a.id, l), r.push(l);
    const c = {
      id: l,
      kind: a.kind,
      title: a.title,
      ref: a.ref,
      config: a.config ? zo(a.config) : void 0
    };
    for (const d of Xr)
      a[d] !== void 0 && (c[d] = zo(a[d]));
    o.push(Go(c));
    const u = e.positions[a.id] || { x: 120, y: 120 };
    o.push(_t(l, u.x + n, u.y + n));
  }
  for (const a of e.notes) {
    const l = gt();
    s.push(l);
    const c = e.positions[a.id] || { x: 120, y: 120 };
    o.push(Ja({
      id: l,
      text: a.text,
      kind: a.kind,
      width: c.width,
      height: c.height,
      color: a.color
    })), o.push(_t(l, c.x + n, c.y + n, c.width, c.height));
  }
  for (const a of e.edges) {
    const l = i.get(a.source_id), c = i.get(a.target_id);
    !l || !c || o.push(Yo({
      id: gt(),
      source_id: l,
      target_id: c,
      source_port: a.source_port,
      target_port: a.target_port,
      transform: a.transform
    }));
  }
  return { commands: o, newNodeIds: r, newNoteIds: s };
}
function IT(e, t, n, i) {
  const o = Lv(e, t, n, i);
  return o ? Bv(o, 1) : null;
}
async function mf(e, t, n, i) {
  if (!e.commands.length) return !1;
  let o;
  try {
    o = await t(e.commands);
  } catch (r) {
    if (i)
      return i(r), !1;
    throw r;
  }
  return o === !1 ? !1 : (e.newNodeIds.length ? n("node", e.newNodeIds[0]) : e.newNoteIds.length && n("note", e.newNoteIds[0]), !0);
}
function MT(e) {
  const { rootEl: t, panelOpen: n, paletteOpen: i, hasSelection: o, viewingRun: r, clearSelection: s, reframe: a } = e, l = G(!1), c = G(!1), u = W(() => n.value && (o.value || !!r.value));
  let d = null, h = 0, p = !1;
  function g() {
    const m = ++h;
    ze(() => requestAnimationFrame(() => requestAnimationFrame(() => {
      m === h && a();
    })));
  }
  function b() {
    const m = !i.value;
    m && l.value && u.value && (n.value = !1), i.value = m;
  }
  function y() {
    l.value && (i.value = !1), n.value = !0;
  }
  function E() {
    n.value = !1;
  }
  function S() {
    return u.value ? (r.value && o.value ? s() : E(), !0) : !1;
  }
  async function $() {
    return !l.value || !i.value ? !1 : (p = !0, i.value = !1, await ze(), await new Promise((m) => requestAnimationFrame(() => requestAnimationFrame(() => m()))), p = !1, !0);
  }
  return Ne([l, u], ([m, N], _) => {
    m && N && i.value && (i.value = !1), _ && _[1] !== N && g();
  }), Ne(i, (m, N) => {
    m && l.value && u.value && (n.value = !1), m !== N && !p && g();
  }), je(() => {
    const m = t.value;
    if (!m || typeof ResizeObserver > "u") return;
    let N = !1;
    const _ = (T) => {
      T <= 0 || (l.value = T <= 1180, c.value = T <= 640, N || (N = !0, c.value && i.value && (i.value = !1)));
    };
    _(m.getBoundingClientRect().width), d = new ResizeObserver((T) => _(T[0]?.contentRect.width || 0)), d.observe(m);
  }), rt(() => {
    d?.disconnect(), d = null;
  }), { compact: l, narrow: c, inspectorVisible: u, togglePalette: b, openInspector: y, closeInspector: E, leaveInspectorLevel: S, prepareCanvasAction: $ };
}
const Vv = 0.7;
function Fv(e = 250, t = 0.2, n = 1) {
  const i = Number.isFinite(n) ? Math.max(1, n) : 1;
  return { padding: t, minZoom: Vv / i, maxZoom: 1 / i, duration: e };
}
function TT(e) {
  const t = G(null), n = G(null), i = G(null), o = W(() => (e.revision.value, t.value && e.doc().nodes[t.value] || null)), r = W(() => (e.revision.value, n.value && e.doc().edges[n.value] || null)), s = W(() => (e.revision.value, i.value && e.doc().notes[i.value] || null)), a = W(() => !!(o.value || r.value || s.value));
  function l(_, T) {
    t.value = _ === "node" ? T : null, n.value = _ === "edge" ? T : null, i.value = _ === "note" ? T : null, e.openInspector();
  }
  function c() {
    t.value = null, n.value = null, i.value = null;
  }
  function u(_) {
    if (_.node.type === "wfContainer") return;
    const T = _.node.type === "wfNote" || _.node.type === "wfFrame";
    if (e.readOnly()) {
      T || l("node", _.node.id);
      return;
    }
    l(T ? "note" : "node", _.node.id);
  }
  function d(_) {
    e.readOnly() || l("edge", _.edge.id);
  }
  function h(_) {
    o.value && e.apply([Cp(o.value.id, _)]);
  }
  function p(_) {
    r.value && e.apply([yr(r.value.id, _)]);
  }
  function g(_) {
    s.value && e.apply([zb(s.value.id, _)]);
  }
  function b(_) {
    return _ ? _.kind === "start" || _.kind === "finish" || _.kind === "error" || _.pinned === !0 || !!_.boundary : !1;
  }
  function y(_) {
    const T = e.doc().nodes[_];
    if (T) {
      if (b(T)) {
        e.reportError("Start, Finish, and Error steps are locked and can’t be deleted.");
        return;
      }
      e.confirmNodeRemoval(T, () => {
        e.readOnly() || !e.doc().nodes[T.id] || (t.value === T.id && c(), e.apply([vc(T.id)]));
      });
    }
  }
  function E() {
    o.value && y(o.value.id);
  }
  function S() {
    const _ = r.value;
    _ && (c(), e.apply([Xo(_.id)]));
  }
  function $(_) {
    e.readOnly() || !e.doc().edges[_] || (n.value === _ && c(), e.apply([Xo(_)]));
  }
  function m() {
    const _ = s.value;
    _ && (c(), e.apply([gc(_.id)]));
  }
  function N() {
    if (e.readOnly()) return;
    const _ = e.doc(), T = [...new Set(e.getMultiSelectedIds?.() || [])];
    if (T.length > 1) {
      const M = [], A = T.filter((R) => _.nodes[R] && b(_.nodes[R])).length, D = [];
      for (const R of T) {
        const J = _.nodes[R];
        if (J) {
          b(J) || M.push(J);
          continue;
        }
        _.notes[R] && D.push(R);
      }
      if (!M.length && !D.length) {
        A > 0 && e.reportError("Start, Finish, and Error steps are locked and can’t be deleted.");
        return;
      }
      const z = () => {
        if (e.readOnly()) return;
        const R = e.doc(), J = [];
        for (const k of M)
          R.nodes[k.id] && J.push(vc(k.id));
        for (const k of D)
          R.notes[k] && J.push(gc(k));
        c(), J.length && e.apply(J);
      };
      M.length > 1 && e.confirmBatchNodeRemoval ? e.confirmBatchNodeRemoval(M, z) : M.length >= 1 ? e.confirmNodeRemoval(M[0], z) : z();
      return;
    }
    r.value ? S() : s.value ? m() : o.value && E();
  }
  return {
    selectedNodeId: t,
    selectedEdgeId: n,
    selectedNoteId: i,
    selectedNode: o,
    selectedEdge: r,
    selectedNote: s,
    hasSelection: a,
    select: l,
    clearSelection: c,
    onNodeClick: u,
    onEdgeClick: d,
    onPaneClick: c,
    updateNode: h,
    updateEdge: p,
    updateNote: g,
    removeNodeById: y,
    removeSelectedNode: E,
    removeSelectedEdge: S,
    removeEdge: $,
    removeSelectedNote: m,
    deleteSelection: N
  };
}
function OT() {
  const e = G(!0), t = G(!0), n = G(!1), i = G(!1), o = G(!1), r = G(null);
  return {
    panelOpen: e,
    paletteOpen: t,
    historyOpen: n,
    addTriggerOpen: i,
    shareOpen: o,
    shareHost: r
  };
}
function AT(e) {
  const {
    engine: t,
    revision: n,
    selectedNode: i,
    selectedEdge: o,
    runState: r,
    viewingRun: s,
    error: a,
    loading: l,
    panelOpen: c,
    select: u
  } = e, d = W(() => {
    n.value;
    const k = o.value;
    if (k)
      return Lt(k.source_port) ? dp : rc(t.doc.nodes[k.source_id]);
  }), h = W(() => {
    n.value;
    const k = o.value;
    return k ? Yr(t.doc.nodes[k.target_id], d.value) : void 0;
  }), p = W(() => {
    n.value;
    const k = o.value, I = k ? t.doc.nodes[k.source_id] : null;
    return I ? tt(I.title, I.ref) : "";
  }), g = W(() => {
    n.value;
    const k = o.value, I = k ? t.doc.nodes[k.target_id] : null;
    return I ? tt(I.title, I.ref) : "";
  }), b = W(() => {
    n.value;
    const k = i.value;
    if (!k) return;
    const I = Object.values(t.doc.edges).filter((x) => x.target_id === k.id);
    if (I.length === 1)
      return rc(t.doc.nodes[I[0].source_id]);
  }), y = W(() => {
    n.value;
    const k = i.value;
    if (!k) return null;
    const I = ZC(t.doc, k.id);
    if (!I) return null;
    const x = t.doc.nodes[I];
    return tt(x?.title, x?.ref) || "a Condition";
  }), E = W(() => (n.value, i.value ? r.value.node[i.value.id] : void 0)), S = W(() => {
    n.value;
    const k = r.value.node;
    for (const I of Object.keys(t.doc.nodes))
      if (k[I] === "failed") return t.doc.nodes[I] || null;
    return null;
  }), $ = W(() => {
    const k = S.value;
    return k ? tt(k.title, k.ref) || "A step" : "";
  }), m = W(() => lc(s.value?.error)), N = W(() => m.value.generic ? "" : m.value.message), _ = W(() => lc(a.value));
  function T() {
    const k = S.value;
    k && (u("node", k.id), c.value = !0);
  }
  const M = W(() => (n.value, { nodes: Object.keys(t.doc.nodes).length, edges: Object.keys(t.doc.edges).length }));
  function A(k, I) {
    return `${k} ${I}${k === 1 ? "" : "s"}`;
  }
  const D = W(() => `${A(M.value.nodes, "step")} · ${A(M.value.edges, "connection")}`), z = W(() => (n.value, t.doc.canUndo)), R = W(() => (n.value, t.doc.canRedo)), J = W(() => (n.value, !l.value && M.value.nodes === 0 && Object.keys(t.doc.notes).length === 0));
  return {
    selectedEdgeUpstream: d,
    selectedEdgeDownstream: h,
    selectedEdgeSourceTitle: p,
    selectedEdgeTargetTitle: g,
    selectedNodeUpstream: b,
    selectedCombineConflict: y,
    selectedRunStatus: E,
    failedNode: S,
    failedNodeTitle: $,
    failedReason: N,
    runErrorView: m,
    errorView: _,
    openFailedDetails: T,
    counts: M,
    countLabel: D,
    canUndo: z,
    canRedo: R,
    isEmpty: J
  };
}
const RT = "Set a value or make it an input.", yf = {
  node_config_missing: `This step is missing required configuration. ${RT}`,
  branch_predicate_missing: "Set the condition."
};
function DT(e) {
  if (e.code === "branch_predicate_missing") return yf.branch_predicate_missing;
  const t = (e.message || "").trim();
  return t ? t.replace(/^node\s+\S+\s+/i, "").trim() || t : yf[e.code] || "This step isn’t ready to publish yet.";
}
function PT(e) {
  return e.find((t) => !!t.nodeId)?.nodeId || "";
}
function LT(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e) {
    if (!n.nodeId) continue;
    const i = t.get(n.nodeId);
    i ? i.push(n) : t.set(n.nodeId, [n]);
  }
  return t;
}
function BT(e) {
  const { engine: t, workflowId: n, revision: i, error: o, notice: r, historyOpen: s, publishIssues: a, rebuild: l, select: c } = e, u = G(!1), d = G(0), h = G(!1);
  async function p() {
    try {
      const E = await bp(n);
      d.value = E.reduce((S, $) => Math.max(S, $.version), 0);
    } catch {
    }
  }
  async function g() {
    if (!(!d.value || h.value)) {
      h.value = !0, o.value = "";
      try {
        const E = await jl(n);
        Kr(Gl(E.title), E);
      } catch (E) {
        o.value = We(E, "Couldn’t export this Workflow.");
      } finally {
        h.value = !1;
      }
    }
  }
  const b = W(() => (i.value, t.doc.definitionEditSeq));
  async function y() {
    s.value = !1, u.value = !0, o.value = "", r.value = "";
    try {
      const E = await ub(n);
      a.value.size && (a.value = /* @__PURE__ */ new Map(), l()), E.version && (d.value = Math.max(d.value, E.version)), r.value = E.version ? `Published version ${E.version}. You can now use it in an Automation, another Workflow, or an agent.` : "Published. You can now use it in an Automation, another Workflow, or an agent.", E.version && e.published?.(E.version);
    } catch (E) {
      o.value = We(E, "Couldn’t publish this Workflow.");
      const S = /* @__PURE__ */ new Map();
      if (E instanceof cb) {
        for (const [m, N] of LT(E.issues)) S.set(m, DT(N[0]));
        const $ = PT(E.issues);
        $ && t.doc.nodes[$] && c("node", $);
      }
      a.value = S, l();
    } finally {
      u.value = !1;
    }
  }
  return {
    publishBusy: u,
    publishedVersion: d,
    exportBusy: h,
    loadPublishedState: p,
    exportDefinition: g,
    definitionEditSeq: b,
    doPublish: y
  };
}
const VT = "kickside-automation-manager", FT = "Triggers", zT = "Automations that run this Workflow. Add one, or pause and edit the ones already here.", _l = "Publish this Workflow before adding a trigger";
function zv(e) {
  return Number.isFinite(e) && e > 0;
}
function HT(e, t) {
  return {
    tag: VT,
    attrs: {
      "component-id": e,
      mode: "component",
      input: JSON.stringify({ sink_port: "kickside.workflows:run_sink", sink_config: { flow_ref: { kind: "flow", id: e, version: t } } })
    }
  };
}
function UT(e) {
  const {
    workflowId: t,
    shareOpen: n,
    shareHost: i,
    historyOpen: o,
    addTriggerOpen: r,
    runsOpen: s,
    simOpen: a,
    publishedVersion: l,
    error: c,
    clearIntentOverlays: u,
    rememberOverlayInvoker: d,
    restoreOverlayFocusFallback: h,
    openRunDialog: p,
    closeSim: g,
    toggleRunsPanel: b
  } = e;
  let y = null, E = 0, S = !0;
  async function $(J = null) {
    u(), d(J), y?.dispose(), y = null;
    const k = ++E;
    if (n.value = !0, await ze(), !S || k !== E || !i.value) return;
    const I = await Mp(i.value, t, "Workflow", m, (x) => {
      c.value = x;
    });
    if (!S || k !== E || !n.value) {
      I?.dispose();
      return;
    }
    y = I;
  }
  function m() {
    E++, y?.dispose(), y = null, n.value = !1, h();
  }
  Wn() && rt(() => {
    S = !1, E++, y?.dispose(), y = null;
  });
  function N(J = null) {
    u(), o.value || d(J), o.value = !o.value, o.value && (s.value = !1, a.value = !1);
  }
  function _() {
    o.value = !1, h();
  }
  function T(J = null) {
    if (!zv(l.value)) {
      c.value = `${_l}.`;
      return;
    }
    u(), d(J), r.value = !0, o.value = !1, s.value = !1, a.value = !1;
  }
  function M() {
    r.value = !1, h();
  }
  function A(J = null) {
    u(), d(J), p();
  }
  function D() {
    g(), h();
  }
  function z(J = null) {
    u(), s.value || d(J), b();
  }
  function R() {
    s.value = !1, h();
  }
  return {
    openShare: $,
    closeShare: m,
    toggleHistory: N,
    closeHistory: _,
    openAddTrigger: T,
    closeAddTrigger: M,
    openSim: A,
    closeRunDialog: D,
    toggleRuns: z,
    closeRuns: R
  };
}
function qT(e) {
  const { engine: t, layoutDir: n, viewingRun: i, canvasEl: o, apply: r, prepareCanvasAction: s, fitView: a, canvasFitOptions: l } = e;
  function c(p) {
    const g = p.nodes?.length ? p.nodes : [p.node], b = sn(t.doc, n.value), { parentOf: y, containers: E } = us(t.doc, b), S = [];
    for (const $ of g) {
      if (!$) continue;
      let { x: m, y: N } = $.position;
      const _ = y[String($.id)];
      if (_) {
        const T = E.find((M) => M.id === _);
        if (T) {
          const M = WM(t.doc, _, T.members, b, String($.id)), A = t.doc.nodes[String($.id)];
          ({ x: m, y: N } = jM(m, N, M, A ? Yt(A) : void 0));
        }
      }
      t.recordLayoutEcho(String($.id), m, N), S.push(_t(String($.id), m, N));
    }
    r(S);
  }
  async function u(p = t.doc.direction) {
    if (i.value) return;
    await s();
    const g = o.value?.getBoundingClientRect(), b = Ov(t.doc, p, g ? {
      width: g.width,
      height: g.height,
      minZoom: Vv
    } : void 0), y = Object.entries(b).map(([E, S]) => _t(E, S.x, S.y));
    p !== t.doc.direction && y.unshift(Hb(p)), y.length && await r(y, !0);
  }
  function d() {
    u(t.doc.direction === "TB" ? "LR" : "TB");
  }
  async function h() {
    await s();
    try {
      a(l());
    } catch {
    }
  }
  return { onNodeDragStop: c, runAutoLayout: u, toggleDir: d, fit: h };
}
function WT(e) {
  return Object.values(e.edges).map((t) => {
    const n = e.nodes[t.source_id], i = e.nodes[t.target_id], o = n ? tt(n.title, n.ref) : "Missing source step", r = i ? tt(i.title, i.ref) : "Missing destination step", s = t.source_port ? t.source_port === qt.id ? qt.label : (n ? Ht(n).find((a) => a.id === t.source_port)?.label : void 0) || t.source_port : "Output";
    return {
      id: t.id,
      label: `${o} — ${s} to ${r}`
    };
  });
}
function jT(e) {
  const { engine: t, revision: n, layoutDir: i, clearIntentOverlays: o, rememberOverlayInvoker: r, restoreOverlayFocusFallback: s, onConnect: a } = e, l = G(!1), c = W(() => {
    n.value;
    const y = [];
    for (const E of Object.values(t.doc.nodes)) {
      if (E.kind === "finish" || E.kind === "error") continue;
      const S = tt(E.title, E.ref), $ = Ht(E), m = $.length > 1 || ($[0]?.id ?? "") !== "";
      for (const N of $) {
        const _ = m ? N.id : i.value === "LR" ? "out-right" : "out-bottom";
        y.push({
          key: JSON.stringify([E.id, _]),
          nodeId: E.id,
          handle: _,
          label: `${S} — ${N.label || "Output"}`
        });
      }
      bu(E) && y.push({
        key: JSON.stringify([E.id, qt.id]),
        nodeId: E.id,
        handle: qt.id,
        label: `${S} — ${qt.label}`
      });
    }
    return y;
  }), u = W(() => (n.value, Object.values(t.doc.nodes).filter((y) => y.kind !== "start").map((y) => ({ nodeId: y.id, label: tt(y.title, y.ref) })))), d = W(() => (n.value, WT(t.doc))), h = W(() => i.value === "LR" ? "in-left" : "in-top");
  function p(y = null) {
    o(), r(y), l.value = !0;
  }
  function g() {
    l.value = !1, s();
  }
  function b(y) {
    a(y);
  }
  return {
    connectionsOpen: l,
    connectionSources: c,
    connectionTargets: u,
    connectionEdges: d,
    connectionTargetHandle: h,
    openConnections: p,
    closeConnections: g,
    createConnection: b
  };
}
const Dt = 8, GT = 196, YT = 148, XT = 196, KT = 132, wf = 264, bf = 344;
function kf(e) {
  if (!e || typeof e != "object" || "touches" in e) return !1;
  const t = e;
  return typeof t.clientX == "number" && typeof t.clientY == "number";
}
function ji(e, t, n, i) {
  const o = Number.isFinite(e) ? e : Dt, r = Number.isFinite(t) ? t : Dt, s = typeof window < "u" && typeof window.innerWidth == "number" && window.innerWidth > 0 ? window.innerWidth : o + n + Dt, a = typeof window < "u" && typeof window.innerHeight == "number" && window.innerHeight > 0 ? window.innerHeight : r + i + Dt, l = Math.max(Dt, s - n - Dt), c = Math.max(Dt, a - i - Dt);
  return {
    x: Math.max(Dt, Math.min(o, l)),
    y: Math.max(Dt, Math.min(r, c))
  };
}
function _f(e) {
  if (!e) return;
  const t = e.querySelector('[role="menuitem"]:not(:disabled)');
  t ? t.focus() : e.focus();
}
function ZT(e) {
  const {
    viewingRun: t,
    catalog: n,
    paletteOpen: i,
    screenToFlowCoordinate: o,
    placeItem: r,
    placeNote: s,
    placeFrame: a,
    focusPaletteSearch: l,
    onConnect: c,
    settleConnectHint: u,
    onSelectNode: d
  } = e, h = G(null), p = G(null), g = G(null), b = G(null), y = G(null);
  let E = null, S = null, $ = null, m = !1;
  function N(Q) {
    t.value || (Q.preventDefault(), Q.stopPropagation(), p.value = null, y.value = null, S = null, E = { x: Q.clientX, y: Q.clientY }, h.value = ji(Q.clientX, Q.clientY, XT, KT), ze(() => _f(g.value)));
  }
  function _(Q) {
    N(Q);
  }
  function T(Q) {
    if (kf(Q.event)) {
      if (Q.node.type === "wfFrame" || Q.node.type === "wfNote") {
        N(Q.event);
        return;
      }
      if (Q.node.type === "wfNode") {
        if (t.value) return;
        Q.event.preventDefault(), Q.event.stopPropagation(), h.value = null, E = null, y.value = null, S = null, d?.(Q.node.id);
        const le = ji(Q.event.clientX, Q.event.clientY, GT, YT);
        p.value = { x: le.x, y: le.y, nodeId: Q.node.id }, ze(() => _f(b.value));
      }
    }
  }
  function M() {
    h.value = null, E = null;
  }
  function A() {
    p.value = null;
  }
  function D(Q) {
    if (Q.key === "Escape") {
      Q.preventDefault(), Q.stopPropagation(), A(), M();
      return;
    }
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(Q.key)) return;
    const le = Q.currentTarget;
    if (!le) return;
    const Z = Array.from(le.querySelectorAll('[role="menuitem"]:not(:disabled)'));
    if (!Z.length) return;
    Q.preventDefault(), Q.stopPropagation();
    const ne = le.getRootNode()?.activeElement ?? document.activeElement, ee = Z.findIndex((q) => q === ne || q === Q.target);
    let X = 0;
    Q.key === "ArrowDown" ? X = ee >= 0 ? (ee + 1) % Z.length : 0 : Q.key === "ArrowUp" ? X = ee >= 0 ? (ee - 1 + Z.length) % Z.length : Z.length - 1 : Q.key === "Home" ? X = 0 : Q.key === "End" && (X = Z.length - 1), Z[X]?.focus();
  }
  function z() {
    const Q = E || h.value;
    if (!Q) return { x: 0, y: 0 };
    const le = o({ x: Q.x, y: Q.y });
    return { x: Math.round(le.x), y: Math.round(le.y) };
  }
  function R() {
    M(), i.value = !0, l();
  }
  function J() {
    const Q = z();
    M(), s(Q);
  }
  function k() {
    const Q = z();
    M(), a(Q);
  }
  function I(Q) {
    m = !1, $ = Q?.nodeId && Q?.handleType === "source" ? { node: Q.nodeId, handle: Q.handleId ?? void 0 } : null;
  }
  function x(Q) {
    m = !0, c(Q);
  }
  function P(Q) {
    u();
    const le = $;
    if ($ = null, m || !le || t.value || !kf(Q)) return;
    const Z = Q.target;
    if (!Z || !Z.classList.contains("vue-flow__pane")) return;
    h.value = null, E = null, p.value = null, S = { x: Q.clientX, y: Q.clientY };
    const ie = ji(Q.clientX, Q.clientY, wf, bf);
    y.value = { x: ie.x, y: ie.y, source: le.node, sourceHandle: le.handle };
  }
  function L(Q, le) {
    if (t.value) return;
    h.value = null, E = null, p.value = null, S = { x: le.x, y: le.y };
    const Z = ji(le.x, le.y, wf, bf);
    y.value = { x: Z.x, y: Z.y, edgeId: Q };
  }
  function U() {
    y.value = null, S = null;
  }
  function te(Q) {
    const le = y.value, Z = S || le;
    if (!le || !Z) return;
    U();
    const ie = o({ x: Z.x, y: Z.y }), ne = { x: Math.round(ie.x), y: Math.round(ie.y) };
    if (le.edgeId) {
      r(Q, ne, { edge: le.edgeId });
      return;
    }
    const ee = r(Q, ne);
    le.source && c({ source: le.source, sourceHandle: le.sourceHandle ?? null, target: ee, targetHandle: null });
  }
  return {
    paneMenu: h,
    nodeMenu: p,
    paneMenuEl: g,
    nodeMenuEl: b,
    openPaneMenu: N,
    onPaneContextMenu: _,
    onNodeContextMenu: T,
    closePaneMenu: M,
    closeNodeMenu: A,
    onMenuKeyDown: D,
    menuAddStep: R,
    menuAddNote: J,
    menuAddFrame: k,
    dropPicker: y,
    openEdgeInsertPicker: L,
    onConnectStart: I,
    onConnect: x,
    onConnectEnd: P,
    closeDropPicker: U,
    dropPickerPick: te
  };
}
function $f(e, t, n, i, o = 12, r = 14) {
  const s = t.left + n / 2 + o, a = t.right - n / 2 - o, l = s <= a ? Math.min(Math.max(e.left, s), a) : (t.left + t.right) / 2, c = t.top + i + r + o, u = t.bottom - o, d = c <= u ? Math.min(Math.max(e.top, c), u) : Math.max(t.top + o, u);
  return { left: l, top: d };
}
function JT(e, t, n, i) {
  return {
    left: e.left - t / 2,
    right: e.left + t / 2,
    top: e.top - i - n,
    bottom: e.top - i
  };
}
function QT(e, t) {
  const n = Math.max(0, Math.min(e.right, t.right) - Math.max(e.left, t.left)), i = Math.max(0, Math.min(e.bottom, t.bottom) - Math.max(e.top, t.top));
  return n * i;
}
function eO(e, t, n, i, o, r = 12, s = 14) {
  const a = [e];
  for (const u of o)
    a.push(
      { left: e.left, top: u.top - r },
      { left: e.left, top: u.bottom + i + s + r },
      { left: u.left - n / 2 - r, top: e.top },
      { left: u.right + n / 2 + r, top: e.top }
    );
  let l = $f(a[0], t, n, i, r, s), c = Number.POSITIVE_INFINITY;
  for (const u of a) {
    const d = $f(u, t, n, i, r, s), h = JT(d, n, i, s), p = o.reduce((y, E) => y + QT(h, E), 0), g = (d.left - e.left) ** 2 + (d.top - e.top) ** 2, b = p * 1e6 + g;
    b < c && (l = d, c = b);
  }
  return l;
}
function tO(e, t, n) {
  return {
    left: Math.min(Math.max(e.left + 14, 8), Math.max(8, t - 190)),
    top: Math.min(Math.max(e.top + 14, 8), Math.max(8, n - 44))
  };
}
function nO(e) {
  const {
    engine: t,
    flowNodes: n,
    canvasEl: i,
    findNode: o,
    getViewport: r,
    revision: s,
    viewportRevision: a,
    intentRevision: l,
    pendingEdge: c,
    autoMapped: u,
    connectXY: d,
    rebuild: h
  } = e, p = G(null), g = Rl(/* @__PURE__ */ new Map()), b = G(0);
  Ne(l, () => {
    for (const A of [...g.keys()]) u.has(A) || g.delete(A);
    c.value || (p.value = null), h();
  }), Ne(() => c.value?.id, () => {
    p.value = null;
  });
  function y(A, D) {
    return !!A && Math.abs(A.width - D.width) < 0.5 && Math.abs(A.height - D.height) < 0.5;
  }
  function E(A) {
    y(p.value, A) || (p.value = A, b.value++);
  }
  function S(A, D) {
    y(g.get(A), D) || (g.set(A, D), b.value++);
  }
  function $(A) {
    const D = o(A);
    if (!D) return null;
    const z = D.computedPosition || D.position, R = D.dimensions || { width: 180, height: 64 };
    return z ? { x: z.x + (R.width || 180) / 2, y: z.y + (R.height || 64) / 2 } : null;
  }
  function m(A) {
    const D = r();
    return n.value.flatMap((z) => {
      const R = o(z.id);
      if (!R) return [];
      const J = R.computedPosition || R.position, k = R.dimensions || { width: 180, height: 64 };
      if (!J) return [];
      const I = A.left + D.x + J.x * D.zoom, x = A.top + D.y + J.y * D.zoom;
      return [{
        left: I,
        top: x,
        right: I + (k.width || 180) * D.zoom,
        bottom: x + (k.height || 64) * D.zoom
      }];
    });
  }
  function N(A, D, z) {
    const R = $(A), J = $(D);
    if (!R || !J) return null;
    const k = i.value?.getBoundingClientRect(), I = r(), x = (R.x + J.x) / 2, P = (R.y + J.y) / 2, L = { left: (k?.left || 0) + I.x + x * I.zoom, top: (k?.top || 0) + I.y + P * I.zoom };
    return k ? {
      ...eO(L, k, z.width, z.height, m(k)),
      maxHeight: Math.max(80, k.height - 24)
    } : { ...L, maxHeight: Math.max(80, window.innerHeight - 24) };
  }
  const _ = W(() => {
    s.value, a.value, l.value, b.value;
    const A = c.value;
    return A ? N(A.sourceId, A.targetId, p.value || { width: 300, height: 1 }) : null;
  }), T = W(() => {
    s.value, a.value, l.value, b.value;
    const A = [];
    for (const D of u.values()) {
      if (!t.doc.edges[D.id]) continue;
      const z = g.get(D.id), R = N(D.sourceId, D.targetId, z || { width: 300, height: 1 });
      R && A.push({ id: D.id, entry: D, left: R.left, top: R.top, maxHeight: R.maxHeight, placed: !!z });
    }
    return A;
  }), M = W(() => d.value ? tO(
    { left: d.value.x, top: d.value.y },
    window.innerWidth,
    window.innerHeight
  ) : null);
  return {
    pendingOverlaySize: p,
    autoOverlaySizes: g,
    pendingAnchor: _,
    autoMapAnchored: T,
    connectHintPosition: M,
    measurePending: E,
    measureAuto: S
  };
}
function oO(e) {
  return Array.isArray(e) ? e : [];
}
function ut(e) {
  if (e == null) return "";
  if (typeof e == "string" || typeof e == "number" || typeof e == "boolean") return String(e);
  if (e && typeof e == "object" && !Array.isArray(e)) {
    const t = e;
    return ut(t.message ?? t.error ?? t.code);
  }
  return "";
}
async function iO(e, t) {
  try {
    const n = [];
    let i = 0;
    do {
      const o = e.includes("?") ? "&" : "?", s = (await vo.get(`${e}${o}limit=100&offset=${i}`)).data;
      if (s && s.success === !1) return { rows: [], error: ut(s.error) || `${e} failed` };
      n.push(...oO(s?.[t]));
      const a = s?.next_offset;
      if (a != null && (typeof a != "number" || !Number.isSafeInteger(a) || a <= i)) return { rows: [], error: `${e} returns an invalid offset` };
      i = a ?? void 0;
    } while (i !== void 0);
    return { rows: n };
  } catch (n) {
    return { rows: [], error: n instanceof Error ? n.message : `couldn’t load ${e}` };
  }
}
function rO(e) {
  return {
    id: ut(e.id),
    label: ut(e.label) || ut(e.id),
    category: e.category ? ut(e.category) : void 0,
    icon: e.icon ? ut(e.icon) : void 0,
    hue: e.hue ? ut(e.hue) : void 0,
    blurb: ut(e.blurb),
    waits: e.waits === !0,
    ports: Array.isArray(e.ports) ? e.ports.map((t) => ({
      id: ut(t.id),
      label: ut(t.label) || mu(ut(t.id)) || "Output",
      condition: t.condition != null ? ut(t.condition) : void 0,
      direction: t.direction != null ? ut(t.direction) : void 0,
      schema: t.schema
    })) : void 0,
    input_schema: e.input_schema,
    config_schema: e.config_schema,
    config_wc: e.config_wc ? ut(e.config_wc) : void 0,
    output_schema: e.output_schema,
    error_schema: e.error_schema,
    source_kind: ut(e.source_kind) === "tool" ? "tool" : "block",
    tool: e.tool === !0 || ut(e.source_kind) === "tool",
    public: e.public === !0,
    execution: e.execution
  };
}
function sO(e) {
  return {
    paletteId: `block:${e.id}`,
    kind: "block",
    category: e.category || "Blocks",
    title: e.label,
    subtitle: e.blurb || "",
    icon: e.icon || "tabler:puzzle",
    ref: e.id,
    config_schema: e.config_schema,
    config_wc: e.config_wc,
    input_schema: e.input_schema,
    output_schema: e.output_schema,
    error_schema: e.error_schema,
    source_kind: e.source_kind,
    tool: e.tool
  };
}
const aO = [
  { paletteId: "logic:branch", kind: "branch", category: "Logic", title: dt.branch.label, subtitle: "Choose a path from a condition", icon: dt.branch.icon },
  { paletteId: "logic:combine", kind: "combine", category: "Logic", title: dt.combine.label, subtitle: "Bring several paths back into one", icon: dt.combine.icon },
  { paletteId: "logic:for-each", kind: "for_each", category: "Logic", title: dt.for_each.label, subtitle: "Run the same steps once per array item", icon: dt.for_each.icon },
  { paletteId: "logic:cycle", kind: "cycle", category: "Logic", title: dt.cycle.label, subtitle: "Repeat while a condition holds", icon: dt.cycle.icon },
  {
    paletteId: "flow:published",
    kind: "flow",
    category: "Workflows",
    title: dt.flow.label,
    subtitle: "Compose an exact published Workflow",
    icon: dt.flow.icon
  }
], lO = [
  { paletteId: "boundary:start", kind: "start", category: "Structure", title: dt.start.label, subtitle: "Declares the run input", icon: dt.start.icon },
  { paletteId: "boundary:finish", kind: "finish", category: "Structure", title: dt.finish.label, subtitle: "Declares the successful output", icon: dt.finish.icon },
  { paletteId: "boundary:error", kind: "error", category: "Structure", title: dt.error.label, subtitle: "Declares the failed output", icon: dt.error.icon }
], uO = 12;
function cO(e) {
  const n = (e || "").split(":")[0].split(".").filter(Boolean), i = n.length >= 2 ? n[1] : n[0];
  return i ? mu(i) : "Other";
}
function dO(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e) {
    const i = cO(n.ref);
    t.has(i) || t.set(i, []), t.get(i).push(n);
  }
  return [...t.entries()].sort((n, i) => n[0].localeCompare(i[0])).map(([n, i]) => ({ module: n, items: [...i].sort((o, r) => o.title.localeCompare(r.title)) }));
}
const fO = "Notes";
function pO(e, t, n) {
  const i = t.trim().toLowerCase(), o = /* @__PURE__ */ new Map(), r = [...n];
  for (const s of n) o.set(s, []);
  for (const s of e)
    i && !`${s.title} ${s.subtitle} ${s.ref || ""} ${s.kind} ${s.category}`.toLowerCase().includes(i) || (o.has(s.category) || (o.set(s.category, []), r.push(s.category)), o.get(s.category).push(s));
  return r.filter((s) => s === fO || (o.get(s)?.length ?? 0) > 0).map((s) => ({ cat: s, items: o.get(s) || [] }));
}
async function hO() {
  const e = await iO("/api/v1/workflows/blocks?fields=blurb,input_schema,config_schema,config_wc,output_schema,error_schema,ports,execution", "blocks"), t = e.rows.map(rO).filter((i) => i.id && i.public === !0);
  return Iw(t), { items: [
    ...lO,
    ...t.map(sO),
    ...aO
  ], errors: e.error ? [e.error] : [] };
}
function vO(e) {
  const { workflowId: t, engine: n, catalog: i, catalogErrors: o, catalogLoading: r, load: s, loadPublishedState: a, rebuild: l } = e;
  async function c() {
    try {
      const d = await hO();
      i.value = d.items, o.value = d.errors;
    } catch (d) {
      i.value = [], o.value = [We(d, "Couldn’t load Workflow steps.")];
    } finally {
      r.value = !1;
    }
    await s(!0), a();
  }
  ep(c);
  let u = [];
  je(() => {
    try {
      u.push(
        Qn(`workflow.${t}`, (d) => {
          const h = d && typeof d == "object" ? d : {}, p = h.data && typeof h.data == "object" ? h.data : h;
          if (p.workflow_id && String(p.workflow_id) !== t) return;
          const g = Array.isArray(p.events) ? p.events : [];
          if (!g.length) return;
          const b = n.ingest(g);
          if (b.needsRefetch) {
            s();
            return;
          }
          b.changed && l();
        })
      );
    } catch {
    }
  }), rt(() => {
    for (const d of u)
      try {
        d();
      } catch {
      }
    u = [];
  });
}
const gO = "kickside.wf.pinned_outputs:";
function $l(e) {
  return `${gO}${e}`;
}
function Hv() {
  try {
    return typeof localStorage < "u" ? localStorage : null;
  } catch {
    return null;
  }
}
function Ef(e) {
  if (!e) return {};
  const t = Hv();
  if (!t) return {};
  try {
    const n = t.getItem($l(e));
    if (!n) return {};
    const i = JSON.parse(n);
    return i && typeof i == "object" && !Array.isArray(i) ? i : {};
  } catch {
    return {};
  }
}
function mO(e, t) {
  if (!e) return;
  const n = Hv();
  if (n)
    try {
      Object.keys(t).length === 0 ? n.removeItem($l(e)) : n.setItem($l(e), JSON.stringify(t));
    } catch {
    }
}
var on = /* @__PURE__ */ ((e) => (e.Lines = "lines", e.Dots = "dots", e))(on || {});
const Uv = function({ dimensions: e, size: t, color: n }) {
  return qe("path", {
    stroke: n,
    "stroke-width": t,
    d: `M${e[0] / 2} 0 V${e[1]} M0 ${e[1] / 2} H${e[0]}`
  });
}, qv = function({ radius: e, color: t }) {
  return qe("circle", { cx: e, cy: e, r: e, fill: t });
};
on.Lines + "", on.Dots + "";
const yO = {
  [on.Dots]: "#81818a",
  [on.Lines]: "#eee"
}, wO = ["id", "x", "y", "width", "height", "patternTransform"], bO = {
  key: 2,
  height: "100",
  width: "100"
}, kO = ["fill"], _O = ["x", "y", "fill"], $O = {
  name: "Background",
  compatConfig: { MODE: 3 }
}, Wv = /* @__PURE__ */ Ce({
  ...$O,
  props: {
    id: {},
    variant: { default: () => on.Dots },
    gap: { default: 20 },
    size: { default: 1 },
    lineWidth: { default: 1 },
    patternColor: {},
    color: {},
    bgColor: {},
    height: { default: 100 },
    width: { default: 100 },
    x: { default: 0 },
    y: { default: 0 },
    offset: { default: 0 }
  },
  setup(e) {
    const { id: t, viewport: n } = Ue(), i = W(() => {
      const s = n.value.zoom, [a, l] = Array.isArray(e.gap) ? e.gap : [e.gap, e.gap], c = [a * s || 1, l * s || 1], u = e.size * s, [d, h] = Array.isArray(e.offset) ? e.offset : [e.offset, e.offset], p = [d * s || 1 + c[0] / 2, h * s || 1 + c[1] / 2];
      return {
        scaledGap: c,
        offset: p,
        size: u
      };
    }), o = De(() => `pattern-${t}${e.id ? `-${e.id}` : ""}`), r = De(() => e.color || e.patternColor || yO[e.variant || on.Dots]);
    return (s, a) => (w(), C("svg", {
      class: "vue-flow__background vue-flow__container",
      style: Ge({
        height: `${s.height > 100 ? 100 : s.height}%`,
        width: `${s.width > 100 ? 100 : s.width}%`
      })
    }, [
      Ye(s.$slots, "pattern-container", { id: o.value }, () => [
        v("pattern", {
          id: o.value,
          x: f(n).x % i.value.scaledGap[0],
          y: f(n).y % i.value.scaledGap[1],
          width: i.value.scaledGap[0],
          height: i.value.scaledGap[1],
          patternTransform: `translate(-${i.value.offset[0]},-${i.value.offset[1]})`,
          patternUnits: "userSpaceOnUse"
        }, [
          Ye(s.$slots, "pattern", {}, () => [
            s.variant === f(on).Lines ? (w(), ue(f(Uv), {
              key: 0,
              size: s.lineWidth,
              color: r.value,
              dimensions: i.value.scaledGap
            }, null, 8, ["size", "color", "dimensions"])) : s.variant === f(on).Dots ? (w(), ue(f(qv), {
              key: 1,
              color: r.value,
              radius: i.value.size / 2
            }, null, 8, ["color", "radius"])) : Y("", !0),
            s.bgColor ? (w(), C("svg", bO, [
              v("rect", {
                width: "100%",
                height: "100%",
                fill: s.bgColor
              }, null, 8, kO)
            ])) : Y("", !0)
          ])
        ], 8, wO)
      ]),
      v("rect", {
        x: s.x,
        y: s.y,
        width: "100%",
        height: "100%",
        fill: `url(#${o.value})`
      }, null, 8, _O),
      Ye(s.$slots, "default", { id: o.value })
    ], 4));
  }
}), EO = {
  name: "ControlButton",
  compatConfig: { MODE: 3 }
}, xO = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [i, o] of t)
    n[i] = o;
  return n;
}, SO = {
  type: "button",
  class: "vue-flow__controls-button"
};
function CO(e, t, n, i, o, r) {
  return w(), C("button", SO, [
    Ye(e.$slots, "default")
  ]);
}
const Gi = /* @__PURE__ */ xO(EO, [["render", CO]]), NO = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 32 32"
}, IO = /* @__PURE__ */ v("path", { d: "M32 18.133H18.133V32h-4.266V18.133H0v-4.266h13.867V0h4.266v13.867H32z" }, null, -1), MO = [
  IO
];
function TO(e, t) {
  return w(), C("svg", NO, MO);
}
const OO = { render: TO }, AO = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 32 5"
}, RO = /* @__PURE__ */ v("path", { d: "M0 0h32v4.2H0z" }, null, -1), DO = [
  RO
];
function PO(e, t) {
  return w(), C("svg", AO, DO);
}
const LO = { render: PO }, BO = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 32 30"
}, VO = /* @__PURE__ */ v("path", { d: "M3.692 4.63c0-.53.4-.938.939-.938h5.215V0H4.708C2.13 0 0 2.054 0 4.63v5.216h3.692V4.631zM27.354 0h-5.2v3.692h5.17c.53 0 .984.4.984.939v5.215H32V4.631A4.624 4.624 0 0 0 27.354 0zm.954 24.83c0 .532-.4.94-.939.94h-5.215v3.768h5.215c2.577 0 4.631-2.13 4.631-4.707v-5.139h-3.692v5.139zm-23.677.94a.919.919 0 0 1-.939-.94v-5.138H0v5.139c0 2.577 2.13 4.707 4.708 4.707h5.138V25.77H4.631z" }, null, -1), FO = [
  VO
];
function zO(e, t) {
  return w(), C("svg", BO, FO);
}
const HO = { render: zO }, UO = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 25 32"
}, qO = /* @__PURE__ */ v("path", { d: "M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0 8 0 4.571 3.429 4.571 7.619v3.048H3.048A3.056 3.056 0 0 0 0 13.714v15.238A3.056 3.056 0 0 0 3.048 32h18.285a3.056 3.056 0 0 0 3.048-3.048V13.714a3.056 3.056 0 0 0-3.048-3.047zM12.19 24.533a3.056 3.056 0 0 1-3.047-3.047 3.056 3.056 0 0 1 3.047-3.048 3.056 3.056 0 0 1 3.048 3.048 3.056 3.056 0 0 1-3.048 3.047zm4.724-13.866H7.467V7.619c0-2.59 2.133-4.724 4.723-4.724 2.591 0 4.724 2.133 4.724 4.724v3.048z" }, null, -1), WO = [
  qO
];
function jO(e, t) {
  return w(), C("svg", UO, WO);
}
const GO = { render: jO }, YO = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 25 32"
}, XO = /* @__PURE__ */ v("path", { d: "M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0c-4.114 1.828-1.37 2.133.305 2.438 1.676.305 4.42 2.59 4.42 5.181v3.048H3.047A3.056 3.056 0 0 0 0 13.714v15.238A3.056 3.056 0 0 0 3.048 32h18.285a3.056 3.056 0 0 0 3.048-3.048V13.714a3.056 3.056 0 0 0-3.048-3.047zM12.19 24.533a3.056 3.056 0 0 1-3.047-3.047 3.056 3.056 0 0 1 3.047-3.048 3.056 3.056 0 0 1 3.048 3.048 3.056 3.056 0 0 1-3.048 3.047z" }, null, -1), KO = [
  XO
];
function ZO(e, t) {
  return w(), C("svg", YO, KO);
}
const JO = { render: ZO }, QO = {
  name: "Controls",
  compatConfig: { MODE: 3 }
}, eA = /* @__PURE__ */ Ce({
  ...QO,
  props: {
    showZoom: { type: Boolean, default: !0 },
    showFitView: { type: Boolean, default: !0 },
    showInteractive: { type: Boolean, default: !0 },
    fitViewParams: {},
    position: { default: () => ah.BottomLeft }
  },
  emits: ["zoomIn", "zoomOut", "fitView", "interactionChange"],
  setup(e, { emit: t }) {
    const {
      nodesDraggable: n,
      nodesConnectable: i,
      elementsSelectable: o,
      setInteractive: r,
      zoomIn: s,
      zoomOut: a,
      fitView: l,
      viewport: c,
      minZoom: u,
      maxZoom: d
    } = Ue(), h = De(() => n.value || i.value || o.value), p = De(() => c.value.zoom <= u.value), g = De(() => c.value.zoom >= d.value);
    function b() {
      s(), t("zoomIn");
    }
    function y() {
      a(), t("zoomOut");
    }
    function E() {
      l(e.fitViewParams), t("fitView");
    }
    function S() {
      r(!h.value), t("interactionChange", !h.value);
    }
    return ($, m) => (w(), ue(f(Ph), {
      class: "vue-flow__controls",
      position: $.position
    }, {
      default: ae(() => [
        Ye($.$slots, "top"),
        $.showZoom ? (w(), C(de, { key: 0 }, [
          Ye($.$slots, "control-zoom-in", {}, () => [
            V(Gi, {
              class: "vue-flow__controls-zoomin",
              disabled: g.value,
              onClick: b
            }, {
              default: ae(() => [
                Ye($.$slots, "icon-zoom-in", {}, () => [
                  (w(), ue(kn(f(OO))))
                ])
              ]),
              _: 3
            }, 8, ["disabled"])
          ]),
          Ye($.$slots, "control-zoom-out", {}, () => [
            V(Gi, {
              class: "vue-flow__controls-zoomout",
              disabled: p.value,
              onClick: y
            }, {
              default: ae(() => [
                Ye($.$slots, "icon-zoom-out", {}, () => [
                  (w(), ue(kn(f(LO))))
                ])
              ]),
              _: 3
            }, 8, ["disabled"])
          ])
        ], 64)) : Y("", !0),
        $.showFitView ? Ye($.$slots, "control-fit-view", { key: 1 }, () => [
          V(Gi, {
            class: "vue-flow__controls-fitview",
            onClick: E
          }, {
            default: ae(() => [
              Ye($.$slots, "icon-fit-view", {}, () => [
                (w(), ue(kn(f(HO))))
              ])
            ]),
            _: 3
          })
        ]) : Y("", !0),
        $.showInteractive ? Ye($.$slots, "control-interactive", { key: 2 }, () => [
          $.showInteractive ? (w(), ue(Gi, {
            key: 0,
            class: "vue-flow__controls-interactive",
            onClick: S
          }, {
            default: ae(() => [
              h.value ? Ye($.$slots, "icon-unlock", { key: 0 }, () => [
                (w(), ue(kn(f(JO))))
              ]) : Y("", !0),
              h.value ? Y("", !0) : Ye($.$slots, "icon-lock", { key: 1 }, () => [
                (w(), ue(kn(f(GO))))
              ])
            ]),
            _: 3
          })) : Y("", !0)
        ]) : Y("", !0),
        Ye($.$slots, "default")
      ]),
      _: 3
    }, 8, ["position"]));
  }
});
var tA = { value: () => {
} };
function _u() {
  for (var e = 0, t = arguments.length, n = {}, i; e < t; ++e) {
    if (!(i = arguments[e] + "") || i in n || /[\s.]/.test(i)) throw new Error("illegal type: " + i);
    n[i] = [];
  }
  return new ur(n);
}
function ur(e) {
  this._ = e;
}
function nA(e, t) {
  return e.trim().split(/^|\s+/).map(function(n) {
    var i = "", o = n.indexOf(".");
    if (o >= 0 && (i = n.slice(o + 1), n = n.slice(0, o)), n && !t.hasOwnProperty(n)) throw new Error("unknown type: " + n);
    return { type: n, name: i };
  });
}
ur.prototype = _u.prototype = {
  constructor: ur,
  on: function(e, t) {
    var n = this._, i = nA(e + "", n), o, r = -1, s = i.length;
    if (arguments.length < 2) {
      for (; ++r < s; ) if ((o = (e = i[r]).type) && (o = oA(n[o], e.name))) return o;
      return;
    }
    if (t != null && typeof t != "function") throw new Error("invalid callback: " + t);
    for (; ++r < s; )
      if (o = (e = i[r]).type) n[o] = xf(n[o], e.name, t);
      else if (t == null) for (o in n) n[o] = xf(n[o], e.name, null);
    return this;
  },
  copy: function() {
    var e = {}, t = this._;
    for (var n in t) e[n] = t[n].slice();
    return new ur(e);
  },
  call: function(e, t) {
    if ((o = arguments.length - 2) > 0) for (var n = new Array(o), i = 0, o, r; i < o; ++i) n[i] = arguments[i + 2];
    if (!this._.hasOwnProperty(e)) throw new Error("unknown type: " + e);
    for (r = this._[e], i = 0, o = r.length; i < o; ++i) r[i].value.apply(t, n);
  },
  apply: function(e, t, n) {
    if (!this._.hasOwnProperty(e)) throw new Error("unknown type: " + e);
    for (var i = this._[e], o = 0, r = i.length; o < r; ++o) i[o].value.apply(t, n);
  }
};
function oA(e, t) {
  for (var n = 0, i = e.length, o; n < i; ++n)
    if ((o = e[n]).name === t)
      return o.value;
}
function xf(e, t, n) {
  for (var i = 0, o = e.length; i < o; ++i)
    if (e[i].name === t) {
      e[i] = tA, e = e.slice(0, i).concat(e.slice(i + 1));
      break;
    }
  return n != null && e.push({ name: t, value: n }), e;
}
var El = "http://www.w3.org/1999/xhtml";
const Sf = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: El,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};
function cs(e) {
  var t = e += "", n = t.indexOf(":");
  return n >= 0 && (t = e.slice(0, n)) !== "xmlns" && (e = e.slice(n + 1)), Sf.hasOwnProperty(t) ? { space: Sf[t], local: e } : e;
}
function iA(e) {
  return function() {
    var t = this.ownerDocument, n = this.namespaceURI;
    return n === El && t.documentElement.namespaceURI === El ? t.createElement(e) : t.createElementNS(n, e);
  };
}
function rA(e) {
  return function() {
    return this.ownerDocument.createElementNS(e.space, e.local);
  };
}
function jv(e) {
  var t = cs(e);
  return (t.local ? rA : iA)(t);
}
function sA() {
}
function $u(e) {
  return e == null ? sA : function() {
    return this.querySelector(e);
  };
}
function aA(e) {
  typeof e != "function" && (e = $u(e));
  for (var t = this._groups, n = t.length, i = new Array(n), o = 0; o < n; ++o)
    for (var r = t[o], s = r.length, a = i[o] = new Array(s), l, c, u = 0; u < s; ++u)
      (l = r[u]) && (c = e.call(l, l.__data__, u, r)) && ("__data__" in l && (c.__data__ = l.__data__), a[u] = c);
  return new bt(i, this._parents);
}
function lA(e) {
  return e == null ? [] : Array.isArray(e) ? e : Array.from(e);
}
function uA() {
  return [];
}
function Gv(e) {
  return e == null ? uA : function() {
    return this.querySelectorAll(e);
  };
}
function cA(e) {
  return function() {
    return lA(e.apply(this, arguments));
  };
}
function dA(e) {
  typeof e == "function" ? e = cA(e) : e = Gv(e);
  for (var t = this._groups, n = t.length, i = [], o = [], r = 0; r < n; ++r)
    for (var s = t[r], a = s.length, l, c = 0; c < a; ++c)
      (l = s[c]) && (i.push(e.call(l, l.__data__, c, s)), o.push(l));
  return new bt(i, o);
}
function Yv(e) {
  return function() {
    return this.matches(e);
  };
}
function Xv(e) {
  return function(t) {
    return t.matches(e);
  };
}
var fA = Array.prototype.find;
function pA(e) {
  return function() {
    return fA.call(this.children, e);
  };
}
function hA() {
  return this.firstElementChild;
}
function vA(e) {
  return this.select(e == null ? hA : pA(typeof e == "function" ? e : Xv(e)));
}
var gA = Array.prototype.filter;
function mA() {
  return Array.from(this.children);
}
function yA(e) {
  return function() {
    return gA.call(this.children, e);
  };
}
function wA(e) {
  return this.selectAll(e == null ? mA : yA(typeof e == "function" ? e : Xv(e)));
}
function bA(e) {
  typeof e != "function" && (e = Yv(e));
  for (var t = this._groups, n = t.length, i = new Array(n), o = 0; o < n; ++o)
    for (var r = t[o], s = r.length, a = i[o] = [], l, c = 0; c < s; ++c)
      (l = r[c]) && e.call(l, l.__data__, c, r) && a.push(l);
  return new bt(i, this._parents);
}
function Kv(e) {
  return new Array(e.length);
}
function kA() {
  return new bt(this._enter || this._groups.map(Kv), this._parents);
}
function Vr(e, t) {
  this.ownerDocument = e.ownerDocument, this.namespaceURI = e.namespaceURI, this._next = null, this._parent = e, this.__data__ = t;
}
Vr.prototype = {
  constructor: Vr,
  appendChild: function(e) {
    return this._parent.insertBefore(e, this._next);
  },
  insertBefore: function(e, t) {
    return this._parent.insertBefore(e, t);
  },
  querySelector: function(e) {
    return this._parent.querySelector(e);
  },
  querySelectorAll: function(e) {
    return this._parent.querySelectorAll(e);
  }
};
function _A(e) {
  return function() {
    return e;
  };
}
function $A(e, t, n, i, o, r) {
  for (var s = 0, a, l = t.length, c = r.length; s < c; ++s)
    (a = t[s]) ? (a.__data__ = r[s], i[s] = a) : n[s] = new Vr(e, r[s]);
  for (; s < l; ++s)
    (a = t[s]) && (o[s] = a);
}
function EA(e, t, n, i, o, r, s) {
  var a, l, c = /* @__PURE__ */ new Map(), u = t.length, d = r.length, h = new Array(u), p;
  for (a = 0; a < u; ++a)
    (l = t[a]) && (h[a] = p = s.call(l, l.__data__, a, t) + "", c.has(p) ? o[a] = l : c.set(p, l));
  for (a = 0; a < d; ++a)
    p = s.call(e, r[a], a, r) + "", (l = c.get(p)) ? (i[a] = l, l.__data__ = r[a], c.delete(p)) : n[a] = new Vr(e, r[a]);
  for (a = 0; a < u; ++a)
    (l = t[a]) && c.get(h[a]) === l && (o[a] = l);
}
function xA(e) {
  return e.__data__;
}
function SA(e, t) {
  if (!arguments.length) return Array.from(this, xA);
  var n = t ? EA : $A, i = this._parents, o = this._groups;
  typeof e != "function" && (e = _A(e));
  for (var r = o.length, s = new Array(r), a = new Array(r), l = new Array(r), c = 0; c < r; ++c) {
    var u = i[c], d = o[c], h = d.length, p = CA(e.call(u, u && u.__data__, c, i)), g = p.length, b = a[c] = new Array(g), y = s[c] = new Array(g), E = l[c] = new Array(h);
    n(u, d, b, y, E, p, t);
    for (var S = 0, $ = 0, m, N; S < g; ++S)
      if (m = b[S]) {
        for (S >= $ && ($ = S + 1); !(N = y[$]) && ++$ < g; ) ;
        m._next = N || null;
      }
  }
  return s = new bt(s, i), s._enter = a, s._exit = l, s;
}
function CA(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function NA() {
  return new bt(this._exit || this._groups.map(Kv), this._parents);
}
function IA(e, t, n) {
  var i = this.enter(), o = this, r = this.exit();
  return typeof e == "function" ? (i = e(i), i && (i = i.selection())) : i = i.append(e + ""), t != null && (o = t(o), o && (o = o.selection())), n == null ? r.remove() : n(r), i && o ? i.merge(o).order() : o;
}
function MA(e) {
  for (var t = e.selection ? e.selection() : e, n = this._groups, i = t._groups, o = n.length, r = i.length, s = Math.min(o, r), a = new Array(o), l = 0; l < s; ++l)
    for (var c = n[l], u = i[l], d = c.length, h = a[l] = new Array(d), p, g = 0; g < d; ++g)
      (p = c[g] || u[g]) && (h[g] = p);
  for (; l < o; ++l)
    a[l] = n[l];
  return new bt(a, this._parents);
}
function TA() {
  for (var e = this._groups, t = -1, n = e.length; ++t < n; )
    for (var i = e[t], o = i.length - 1, r = i[o], s; --o >= 0; )
      (s = i[o]) && (r && s.compareDocumentPosition(r) ^ 4 && r.parentNode.insertBefore(s, r), r = s);
  return this;
}
function OA(e) {
  e || (e = AA);
  function t(d, h) {
    return d && h ? e(d.__data__, h.__data__) : !d - !h;
  }
  for (var n = this._groups, i = n.length, o = new Array(i), r = 0; r < i; ++r) {
    for (var s = n[r], a = s.length, l = o[r] = new Array(a), c, u = 0; u < a; ++u)
      (c = s[u]) && (l[u] = c);
    l.sort(t);
  }
  return new bt(o, this._parents).order();
}
function AA(e, t) {
  return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function RA() {
  var e = arguments[0];
  return arguments[0] = this, e.apply(null, arguments), this;
}
function DA() {
  return Array.from(this);
}
function PA() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var i = e[t], o = 0, r = i.length; o < r; ++o) {
      var s = i[o];
      if (s) return s;
    }
  return null;
}
function LA() {
  let e = 0;
  for (const t of this) ++e;
  return e;
}
function BA() {
  return !this.node();
}
function VA(e) {
  for (var t = this._groups, n = 0, i = t.length; n < i; ++n)
    for (var o = t[n], r = 0, s = o.length, a; r < s; ++r)
      (a = o[r]) && e.call(a, a.__data__, r, o);
  return this;
}
function FA(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function zA(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function HA(e, t) {
  return function() {
    this.setAttribute(e, t);
  };
}
function UA(e, t) {
  return function() {
    this.setAttributeNS(e.space, e.local, t);
  };
}
function qA(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttribute(e) : this.setAttribute(e, n);
  };
}
function WA(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttributeNS(e.space, e.local) : this.setAttributeNS(e.space, e.local, n);
  };
}
function jA(e, t) {
  var n = cs(e);
  if (arguments.length < 2) {
    var i = this.node();
    return n.local ? i.getAttributeNS(n.space, n.local) : i.getAttribute(n);
  }
  return this.each((t == null ? n.local ? zA : FA : typeof t == "function" ? n.local ? WA : qA : n.local ? UA : HA)(n, t));
}
function Zv(e) {
  return e.ownerDocument && e.ownerDocument.defaultView || e.document && e || e.defaultView;
}
function GA(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function YA(e, t, n) {
  return function() {
    this.style.setProperty(e, t, n);
  };
}
function XA(e, t, n) {
  return function() {
    var i = t.apply(this, arguments);
    i == null ? this.style.removeProperty(e) : this.style.setProperty(e, i, n);
  };
}
function KA(e, t, n) {
  return arguments.length > 1 ? this.each((t == null ? GA : typeof t == "function" ? XA : YA)(e, t, n ?? "")) : po(this.node(), e);
}
function po(e, t) {
  return e.style.getPropertyValue(t) || Zv(e).getComputedStyle(e, null).getPropertyValue(t);
}
function ZA(e) {
  return function() {
    delete this[e];
  };
}
function JA(e, t) {
  return function() {
    this[e] = t;
  };
}
function QA(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? delete this[e] : this[e] = n;
  };
}
function eR(e, t) {
  return arguments.length > 1 ? this.each((t == null ? ZA : typeof t == "function" ? QA : JA)(e, t)) : this.node()[e];
}
function Jv(e) {
  return e.trim().split(/^|\s+/);
}
function Eu(e) {
  return e.classList || new Qv(e);
}
function Qv(e) {
  this._node = e, this._names = Jv(e.getAttribute("class") || "");
}
Qv.prototype = {
  add: function(e) {
    var t = this._names.indexOf(e);
    t < 0 && (this._names.push(e), this._node.setAttribute("class", this._names.join(" ")));
  },
  remove: function(e) {
    var t = this._names.indexOf(e);
    t >= 0 && (this._names.splice(t, 1), this._node.setAttribute("class", this._names.join(" ")));
  },
  contains: function(e) {
    return this._names.indexOf(e) >= 0;
  }
};
function eg(e, t) {
  for (var n = Eu(e), i = -1, o = t.length; ++i < o; ) n.add(t[i]);
}
function tg(e, t) {
  for (var n = Eu(e), i = -1, o = t.length; ++i < o; ) n.remove(t[i]);
}
function tR(e) {
  return function() {
    eg(this, e);
  };
}
function nR(e) {
  return function() {
    tg(this, e);
  };
}
function oR(e, t) {
  return function() {
    (t.apply(this, arguments) ? eg : tg)(this, e);
  };
}
function iR(e, t) {
  var n = Jv(e + "");
  if (arguments.length < 2) {
    for (var i = Eu(this.node()), o = -1, r = n.length; ++o < r; ) if (!i.contains(n[o])) return !1;
    return !0;
  }
  return this.each((typeof t == "function" ? oR : t ? tR : nR)(n, t));
}
function rR() {
  this.textContent = "";
}
function sR(e) {
  return function() {
    this.textContent = e;
  };
}
function aR(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.textContent = t ?? "";
  };
}
function lR(e) {
  return arguments.length ? this.each(e == null ? rR : (typeof e == "function" ? aR : sR)(e)) : this.node().textContent;
}
function uR() {
  this.innerHTML = "";
}
function cR(e) {
  return function() {
    this.innerHTML = e;
  };
}
function dR(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.innerHTML = t ?? "";
  };
}
function fR(e) {
  return arguments.length ? this.each(e == null ? uR : (typeof e == "function" ? dR : cR)(e)) : this.node().innerHTML;
}
function pR() {
  this.nextSibling && this.parentNode.appendChild(this);
}
function hR() {
  return this.each(pR);
}
function vR() {
  this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function gR() {
  return this.each(vR);
}
function mR(e) {
  var t = typeof e == "function" ? e : jv(e);
  return this.select(function() {
    return this.appendChild(t.apply(this, arguments));
  });
}
function yR() {
  return null;
}
function wR(e, t) {
  var n = typeof e == "function" ? e : jv(e), i = t == null ? yR : typeof t == "function" ? t : $u(t);
  return this.select(function() {
    return this.insertBefore(n.apply(this, arguments), i.apply(this, arguments) || null);
  });
}
function bR() {
  var e = this.parentNode;
  e && e.removeChild(this);
}
function kR() {
  return this.each(bR);
}
function _R() {
  var e = this.cloneNode(!1), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function $R() {
  var e = this.cloneNode(!0), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function ER(e) {
  return this.select(e ? $R : _R);
}
function xR(e) {
  return arguments.length ? this.property("__data__", e) : this.node().__data__;
}
function SR(e) {
  return function(t) {
    e.call(this, t, this.__data__);
  };
}
function CR(e) {
  return e.trim().split(/^|\s+/).map(function(t) {
    var n = "", i = t.indexOf(".");
    return i >= 0 && (n = t.slice(i + 1), t = t.slice(0, i)), { type: t, name: n };
  });
}
function NR(e) {
  return function() {
    var t = this.__on;
    if (t) {
      for (var n = 0, i = -1, o = t.length, r; n < o; ++n)
        r = t[n], (!e.type || r.type === e.type) && r.name === e.name ? this.removeEventListener(r.type, r.listener, r.options) : t[++i] = r;
      ++i ? t.length = i : delete this.__on;
    }
  };
}
function IR(e, t, n) {
  return function() {
    var i = this.__on, o, r = SR(t);
    if (i) {
      for (var s = 0, a = i.length; s < a; ++s)
        if ((o = i[s]).type === e.type && o.name === e.name) {
          this.removeEventListener(o.type, o.listener, o.options), this.addEventListener(o.type, o.listener = r, o.options = n), o.value = t;
          return;
        }
    }
    this.addEventListener(e.type, r, n), o = { type: e.type, name: e.name, value: t, listener: r, options: n }, i ? i.push(o) : this.__on = [o];
  };
}
function MR(e, t, n) {
  var i = CR(e + ""), o, r = i.length, s;
  if (arguments.length < 2) {
    var a = this.node().__on;
    if (a) {
      for (var l = 0, c = a.length, u; l < c; ++l)
        for (o = 0, u = a[l]; o < r; ++o)
          if ((s = i[o]).type === u.type && s.name === u.name)
            return u.value;
    }
    return;
  }
  for (a = t ? IR : NR, o = 0; o < r; ++o) this.each(a(i[o], t, n));
  return this;
}
function ng(e, t, n) {
  var i = Zv(e), o = i.CustomEvent;
  typeof o == "function" ? o = new o(t, n) : (o = i.document.createEvent("Event"), n ? (o.initEvent(t, n.bubbles, n.cancelable), o.detail = n.detail) : o.initEvent(t, !1, !1)), e.dispatchEvent(o);
}
function TR(e, t) {
  return function() {
    return ng(this, e, t);
  };
}
function OR(e, t) {
  return function() {
    return ng(this, e, t.apply(this, arguments));
  };
}
function AR(e, t) {
  return this.each((typeof t == "function" ? OR : TR)(e, t));
}
function* RR() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var i = e[t], o = 0, r = i.length, s; o < r; ++o)
      (s = i[o]) && (yield s);
}
var og = [null];
function bt(e, t) {
  this._groups = e, this._parents = t;
}
function ki() {
  return new bt([[document.documentElement]], og);
}
function DR() {
  return this;
}
bt.prototype = ki.prototype = {
  constructor: bt,
  select: aA,
  selectAll: dA,
  selectChild: vA,
  selectChildren: wA,
  filter: bA,
  data: SA,
  enter: kA,
  exit: NA,
  join: IA,
  merge: MA,
  selection: DR,
  order: TA,
  sort: OA,
  call: RA,
  nodes: DA,
  node: PA,
  size: LA,
  empty: BA,
  each: VA,
  attr: jA,
  style: KA,
  property: eR,
  classed: iR,
  text: lR,
  html: fR,
  raise: hR,
  lower: gR,
  append: mR,
  insert: wR,
  remove: kR,
  clone: ER,
  datum: xR,
  on: MR,
  dispatch: AR,
  [Symbol.iterator]: RR
};
function _n(e) {
  return typeof e == "string" ? new bt([[document.querySelector(e)]], [document.documentElement]) : new bt([[e]], og);
}
function PR(e) {
  let t;
  for (; t = e.sourceEvent; ) e = t;
  return e;
}
function yn(e, t) {
  if (e = PR(e), t === void 0 && (t = e.currentTarget), t) {
    var n = t.ownerSVGElement || t;
    if (n.createSVGPoint) {
      var i = n.createSVGPoint();
      return i.x = e.clientX, i.y = e.clientY, i = i.matrixTransform(t.getScreenCTM().inverse()), [i.x, i.y];
    }
    if (t.getBoundingClientRect) {
      var o = t.getBoundingClientRect();
      return [e.clientX - o.left - t.clientLeft, e.clientY - o.top - t.clientTop];
    }
  }
  return [e.pageX, e.pageY];
}
const xl = { capture: !0, passive: !1 };
function Sl(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function LR(e) {
  var t = e.document.documentElement, n = _n(e).on("dragstart.drag", Sl, xl);
  "onselectstart" in t ? n.on("selectstart.drag", Sl, xl) : (t.__noselect = t.style.MozUserSelect, t.style.MozUserSelect = "none");
}
function BR(e, t) {
  var n = e.document.documentElement, i = _n(e).on("dragstart.drag", null);
  t && (i.on("click.drag", Sl, xl), setTimeout(function() {
    i.on("click.drag", null);
  }, 0)), "onselectstart" in n ? i.on("selectstart.drag", null) : (n.style.MozUserSelect = n.__noselect, delete n.__noselect);
}
function xu(e, t, n) {
  e.prototype = t.prototype = n, n.constructor = e;
}
function ig(e, t) {
  var n = Object.create(e.prototype);
  for (var i in t) n[i] = t[i];
  return n;
}
function _i() {
}
var ci = 0.7, Fr = 1 / ci, so = "\\s*([+-]?\\d+)\\s*", di = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", jt = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", VR = /^#([0-9a-f]{3,8})$/, FR = new RegExp(`^rgb\\(${so},${so},${so}\\)$`), zR = new RegExp(`^rgb\\(${jt},${jt},${jt}\\)$`), HR = new RegExp(`^rgba\\(${so},${so},${so},${di}\\)$`), UR = new RegExp(`^rgba\\(${jt},${jt},${jt},${di}\\)$`), qR = new RegExp(`^hsl\\(${di},${jt},${jt}\\)$`), WR = new RegExp(`^hsla\\(${di},${jt},${jt},${di}\\)$`), Cf = {
  aliceblue: 15792383,
  antiquewhite: 16444375,
  aqua: 65535,
  aquamarine: 8388564,
  azure: 15794175,
  beige: 16119260,
  bisque: 16770244,
  black: 0,
  blanchedalmond: 16772045,
  blue: 255,
  blueviolet: 9055202,
  brown: 10824234,
  burlywood: 14596231,
  cadetblue: 6266528,
  chartreuse: 8388352,
  chocolate: 13789470,
  coral: 16744272,
  cornflowerblue: 6591981,
  cornsilk: 16775388,
  crimson: 14423100,
  cyan: 65535,
  darkblue: 139,
  darkcyan: 35723,
  darkgoldenrod: 12092939,
  darkgray: 11119017,
  darkgreen: 25600,
  darkgrey: 11119017,
  darkkhaki: 12433259,
  darkmagenta: 9109643,
  darkolivegreen: 5597999,
  darkorange: 16747520,
  darkorchid: 10040012,
  darkred: 9109504,
  darksalmon: 15308410,
  darkseagreen: 9419919,
  darkslateblue: 4734347,
  darkslategray: 3100495,
  darkslategrey: 3100495,
  darkturquoise: 52945,
  darkviolet: 9699539,
  deeppink: 16716947,
  deepskyblue: 49151,
  dimgray: 6908265,
  dimgrey: 6908265,
  dodgerblue: 2003199,
  firebrick: 11674146,
  floralwhite: 16775920,
  forestgreen: 2263842,
  fuchsia: 16711935,
  gainsboro: 14474460,
  ghostwhite: 16316671,
  gold: 16766720,
  goldenrod: 14329120,
  gray: 8421504,
  green: 32768,
  greenyellow: 11403055,
  grey: 8421504,
  honeydew: 15794160,
  hotpink: 16738740,
  indianred: 13458524,
  indigo: 4915330,
  ivory: 16777200,
  khaki: 15787660,
  lavender: 15132410,
  lavenderblush: 16773365,
  lawngreen: 8190976,
  lemonchiffon: 16775885,
  lightblue: 11393254,
  lightcoral: 15761536,
  lightcyan: 14745599,
  lightgoldenrodyellow: 16448210,
  lightgray: 13882323,
  lightgreen: 9498256,
  lightgrey: 13882323,
  lightpink: 16758465,
  lightsalmon: 16752762,
  lightseagreen: 2142890,
  lightskyblue: 8900346,
  lightslategray: 7833753,
  lightslategrey: 7833753,
  lightsteelblue: 11584734,
  lightyellow: 16777184,
  lime: 65280,
  limegreen: 3329330,
  linen: 16445670,
  magenta: 16711935,
  maroon: 8388608,
  mediumaquamarine: 6737322,
  mediumblue: 205,
  mediumorchid: 12211667,
  mediumpurple: 9662683,
  mediumseagreen: 3978097,
  mediumslateblue: 8087790,
  mediumspringgreen: 64154,
  mediumturquoise: 4772300,
  mediumvioletred: 13047173,
  midnightblue: 1644912,
  mintcream: 16121850,
  mistyrose: 16770273,
  moccasin: 16770229,
  navajowhite: 16768685,
  navy: 128,
  oldlace: 16643558,
  olive: 8421376,
  olivedrab: 7048739,
  orange: 16753920,
  orangered: 16729344,
  orchid: 14315734,
  palegoldenrod: 15657130,
  palegreen: 10025880,
  paleturquoise: 11529966,
  palevioletred: 14381203,
  papayawhip: 16773077,
  peachpuff: 16767673,
  peru: 13468991,
  pink: 16761035,
  plum: 14524637,
  powderblue: 11591910,
  purple: 8388736,
  rebeccapurple: 6697881,
  red: 16711680,
  rosybrown: 12357519,
  royalblue: 4286945,
  saddlebrown: 9127187,
  salmon: 16416882,
  sandybrown: 16032864,
  seagreen: 3050327,
  seashell: 16774638,
  sienna: 10506797,
  silver: 12632256,
  skyblue: 8900331,
  slateblue: 6970061,
  slategray: 7372944,
  slategrey: 7372944,
  snow: 16775930,
  springgreen: 65407,
  steelblue: 4620980,
  tan: 13808780,
  teal: 32896,
  thistle: 14204888,
  tomato: 16737095,
  turquoise: 4251856,
  violet: 15631086,
  wheat: 16113331,
  white: 16777215,
  whitesmoke: 16119285,
  yellow: 16776960,
  yellowgreen: 10145074
};
xu(_i, fi, {
  copy(e) {
    return Object.assign(new this.constructor(), this, e);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: Nf,
  // Deprecated! Use color.formatHex.
  formatHex: Nf,
  formatHex8: jR,
  formatHsl: GR,
  formatRgb: If,
  toString: If
});
function Nf() {
  return this.rgb().formatHex();
}
function jR() {
  return this.rgb().formatHex8();
}
function GR() {
  return rg(this).formatHsl();
}
function If() {
  return this.rgb().formatRgb();
}
function fi(e) {
  var t, n;
  return e = (e + "").trim().toLowerCase(), (t = VR.exec(e)) ? (n = t[1].length, t = parseInt(t[1], 16), n === 6 ? Mf(t) : n === 3 ? new yt(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : n === 8 ? Yi(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : n === 4 ? Yi(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = FR.exec(e)) ? new yt(t[1], t[2], t[3], 1) : (t = zR.exec(e)) ? new yt(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = HR.exec(e)) ? Yi(t[1], t[2], t[3], t[4]) : (t = UR.exec(e)) ? Yi(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = qR.exec(e)) ? Af(t[1], t[2] / 100, t[3] / 100, 1) : (t = WR.exec(e)) ? Af(t[1], t[2] / 100, t[3] / 100, t[4]) : Cf.hasOwnProperty(e) ? Mf(Cf[e]) : e === "transparent" ? new yt(NaN, NaN, NaN, 0) : null;
}
function Mf(e) {
  return new yt(e >> 16 & 255, e >> 8 & 255, e & 255, 1);
}
function Yi(e, t, n, i) {
  return i <= 0 && (e = t = n = NaN), new yt(e, t, n, i);
}
function YR(e) {
  return e instanceof _i || (e = fi(e)), e ? (e = e.rgb(), new yt(e.r, e.g, e.b, e.opacity)) : new yt();
}
function Cl(e, t, n, i) {
  return arguments.length === 1 ? YR(e) : new yt(e, t, n, i ?? 1);
}
function yt(e, t, n, i) {
  this.r = +e, this.g = +t, this.b = +n, this.opacity = +i;
}
xu(yt, Cl, ig(_i, {
  brighter(e) {
    return e = e == null ? Fr : Math.pow(Fr, e), new yt(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? ci : Math.pow(ci, e), new yt(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  rgb() {
    return this;
  },
  clamp() {
    return new yt(Vn(this.r), Vn(this.g), Vn(this.b), zr(this.opacity));
  },
  displayable() {
    return -0.5 <= this.r && this.r < 255.5 && -0.5 <= this.g && this.g < 255.5 && -0.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
  },
  hex: Tf,
  // Deprecated! Use color.formatHex.
  formatHex: Tf,
  formatHex8: XR,
  formatRgb: Of,
  toString: Of
}));
function Tf() {
  return `#${Dn(this.r)}${Dn(this.g)}${Dn(this.b)}`;
}
function XR() {
  return `#${Dn(this.r)}${Dn(this.g)}${Dn(this.b)}${Dn((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function Of() {
  const e = zr(this.opacity);
  return `${e === 1 ? "rgb(" : "rgba("}${Vn(this.r)}, ${Vn(this.g)}, ${Vn(this.b)}${e === 1 ? ")" : `, ${e})`}`;
}
function zr(e) {
  return isNaN(e) ? 1 : Math.max(0, Math.min(1, e));
}
function Vn(e) {
  return Math.max(0, Math.min(255, Math.round(e) || 0));
}
function Dn(e) {
  return e = Vn(e), (e < 16 ? "0" : "") + e.toString(16);
}
function Af(e, t, n, i) {
  return i <= 0 ? e = t = n = NaN : n <= 0 || n >= 1 ? e = t = NaN : t <= 0 && (e = NaN), new It(e, t, n, i);
}
function rg(e) {
  if (e instanceof It) return new It(e.h, e.s, e.l, e.opacity);
  if (e instanceof _i || (e = fi(e)), !e) return new It();
  if (e instanceof It) return e;
  e = e.rgb();
  var t = e.r / 255, n = e.g / 255, i = e.b / 255, o = Math.min(t, n, i), r = Math.max(t, n, i), s = NaN, a = r - o, l = (r + o) / 2;
  return a ? (t === r ? s = (n - i) / a + (n < i) * 6 : n === r ? s = (i - t) / a + 2 : s = (t - n) / a + 4, a /= l < 0.5 ? r + o : 2 - r - o, s *= 60) : a = l > 0 && l < 1 ? 0 : s, new It(s, a, l, e.opacity);
}
function KR(e, t, n, i) {
  return arguments.length === 1 ? rg(e) : new It(e, t, n, i ?? 1);
}
function It(e, t, n, i) {
  this.h = +e, this.s = +t, this.l = +n, this.opacity = +i;
}
xu(It, KR, ig(_i, {
  brighter(e) {
    return e = e == null ? Fr : Math.pow(Fr, e), new It(this.h, this.s, this.l * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? ci : Math.pow(ci, e), new It(this.h, this.s, this.l * e, this.opacity);
  },
  rgb() {
    var e = this.h % 360 + (this.h < 0) * 360, t = isNaN(e) || isNaN(this.s) ? 0 : this.s, n = this.l, i = n + (n < 0.5 ? n : 1 - n) * t, o = 2 * n - i;
    return new yt(
      Ua(e >= 240 ? e - 240 : e + 120, o, i),
      Ua(e, o, i),
      Ua(e < 120 ? e + 240 : e - 120, o, i),
      this.opacity
    );
  },
  clamp() {
    return new It(Rf(this.h), Xi(this.s), Xi(this.l), zr(this.opacity));
  },
  displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
  },
  formatHsl() {
    const e = zr(this.opacity);
    return `${e === 1 ? "hsl(" : "hsla("}${Rf(this.h)}, ${Xi(this.s) * 100}%, ${Xi(this.l) * 100}%${e === 1 ? ")" : `, ${e})`}`;
  }
}));
function Rf(e) {
  return e = (e || 0) % 360, e < 0 ? e + 360 : e;
}
function Xi(e) {
  return Math.max(0, Math.min(1, e || 0));
}
function Ua(e, t, n) {
  return (e < 60 ? t + (n - t) * e / 60 : e < 180 ? n : e < 240 ? t + (n - t) * (240 - e) / 60 : t) * 255;
}
const sg = (e) => () => e;
function ZR(e, t) {
  return function(n) {
    return e + n * t;
  };
}
function JR(e, t, n) {
  return e = Math.pow(e, n), t = Math.pow(t, n) - e, n = 1 / n, function(i) {
    return Math.pow(e + i * t, n);
  };
}
function QR(e) {
  return (e = +e) == 1 ? ag : function(t, n) {
    return n - t ? JR(t, n, e) : sg(isNaN(t) ? n : t);
  };
}
function ag(e, t) {
  var n = t - e;
  return n ? ZR(e, n) : sg(isNaN(e) ? t : e);
}
const Df = (function e(t) {
  var n = QR(t);
  function i(o, r) {
    var s = n((o = Cl(o)).r, (r = Cl(r)).r), a = n(o.g, r.g), l = n(o.b, r.b), c = ag(o.opacity, r.opacity);
    return function(u) {
      return o.r = s(u), o.g = a(u), o.b = l(u), o.opacity = c(u), o + "";
    };
  }
  return i.gamma = e, i;
})(1);
function bn(e, t) {
  return e = +e, t = +t, function(n) {
    return e * (1 - n) + t * n;
  };
}
var Nl = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, qa = new RegExp(Nl.source, "g");
function eD(e) {
  return function() {
    return e;
  };
}
function tD(e) {
  return function(t) {
    return e(t) + "";
  };
}
function nD(e, t) {
  var n = Nl.lastIndex = qa.lastIndex = 0, i, o, r, s = -1, a = [], l = [];
  for (e = e + "", t = t + ""; (i = Nl.exec(e)) && (o = qa.exec(t)); )
    (r = o.index) > n && (r = t.slice(n, r), a[s] ? a[s] += r : a[++s] = r), (i = i[0]) === (o = o[0]) ? a[s] ? a[s] += o : a[++s] = o : (a[++s] = null, l.push({ i: s, x: bn(i, o) })), n = qa.lastIndex;
  return n < t.length && (r = t.slice(n), a[s] ? a[s] += r : a[++s] = r), a.length < 2 ? l[0] ? tD(l[0].x) : eD(t) : (t = l.length, function(c) {
    for (var u = 0, d; u < t; ++u) a[(d = l[u]).i] = d.x(c);
    return a.join("");
  });
}
var Pf = 180 / Math.PI, Il = {
  translateX: 0,
  translateY: 0,
  rotate: 0,
  skewX: 0,
  scaleX: 1,
  scaleY: 1
};
function lg(e, t, n, i, o, r) {
  var s, a, l;
  return (s = Math.sqrt(e * e + t * t)) && (e /= s, t /= s), (l = e * n + t * i) && (n -= e * l, i -= t * l), (a = Math.sqrt(n * n + i * i)) && (n /= a, i /= a, l /= a), e * i < t * n && (e = -e, t = -t, l = -l, s = -s), {
    translateX: o,
    translateY: r,
    rotate: Math.atan2(t, e) * Pf,
    skewX: Math.atan(l) * Pf,
    scaleX: s,
    scaleY: a
  };
}
var Ki;
function oD(e) {
  const t = new (typeof DOMMatrix == "function" ? DOMMatrix : WebKitCSSMatrix)(e + "");
  return t.isIdentity ? Il : lg(t.a, t.b, t.c, t.d, t.e, t.f);
}
function iD(e) {
  return e == null || (Ki || (Ki = document.createElementNS("http://www.w3.org/2000/svg", "g")), Ki.setAttribute("transform", e), !(e = Ki.transform.baseVal.consolidate())) ? Il : (e = e.matrix, lg(e.a, e.b, e.c, e.d, e.e, e.f));
}
function ug(e, t, n, i) {
  function o(c) {
    return c.length ? c.pop() + " " : "";
  }
  function r(c, u, d, h, p, g) {
    if (c !== d || u !== h) {
      var b = p.push("translate(", null, t, null, n);
      g.push({ i: b - 4, x: bn(c, d) }, { i: b - 2, x: bn(u, h) });
    } else (d || h) && p.push("translate(" + d + t + h + n);
  }
  function s(c, u, d, h) {
    c !== u ? (c - u > 180 ? u += 360 : u - c > 180 && (c += 360), h.push({ i: d.push(o(d) + "rotate(", null, i) - 2, x: bn(c, u) })) : u && d.push(o(d) + "rotate(" + u + i);
  }
  function a(c, u, d, h) {
    c !== u ? h.push({ i: d.push(o(d) + "skewX(", null, i) - 2, x: bn(c, u) }) : u && d.push(o(d) + "skewX(" + u + i);
  }
  function l(c, u, d, h, p, g) {
    if (c !== d || u !== h) {
      var b = p.push(o(p) + "scale(", null, ",", null, ")");
      g.push({ i: b - 4, x: bn(c, d) }, { i: b - 2, x: bn(u, h) });
    } else (d !== 1 || h !== 1) && p.push(o(p) + "scale(" + d + "," + h + ")");
  }
  return function(c, u) {
    var d = [], h = [];
    return c = e(c), u = e(u), r(c.translateX, c.translateY, u.translateX, u.translateY, d, h), s(c.rotate, u.rotate, d, h), a(c.skewX, u.skewX, d, h), l(c.scaleX, c.scaleY, u.scaleX, u.scaleY, d, h), c = u = null, function(p) {
      for (var g = -1, b = h.length, y; ++g < b; ) d[(y = h[g]).i] = y.x(p);
      return d.join("");
    };
  };
}
var rD = ug(oD, "px, ", "px)", "deg)"), sD = ug(iD, ", ", ")", ")"), aD = 1e-12;
function Lf(e) {
  return ((e = Math.exp(e)) + 1 / e) / 2;
}
function lD(e) {
  return ((e = Math.exp(e)) - 1 / e) / 2;
}
function uD(e) {
  return ((e = Math.exp(2 * e)) - 1) / (e + 1);
}
const cD = (function e(t, n, i) {
  function o(r, s) {
    var a = r[0], l = r[1], c = r[2], u = s[0], d = s[1], h = s[2], p = u - a, g = d - l, b = p * p + g * g, y, E;
    if (b < aD)
      E = Math.log(h / c) / t, y = function(T) {
        return [
          a + T * p,
          l + T * g,
          c * Math.exp(t * T * E)
        ];
      };
    else {
      var S = Math.sqrt(b), $ = (h * h - c * c + i * b) / (2 * c * n * S), m = (h * h - c * c - i * b) / (2 * h * n * S), N = Math.log(Math.sqrt($ * $ + 1) - $), _ = Math.log(Math.sqrt(m * m + 1) - m);
      E = (_ - N) / t, y = function(T) {
        var M = T * E, A = Lf(N), D = c / (n * S) * (A * uD(t * M + N) - lD(N));
        return [
          a + D * p,
          l + D * g,
          c * A / Lf(t * M + N)
        ];
      };
    }
    return y.duration = E * 1e3 * t / Math.SQRT2, y;
  }
  return o.rho = function(r) {
    var s = Math.max(1e-3, +r), a = s * s, l = a * a;
    return e(s, a, l);
  }, o;
})(Math.SQRT2, 2, 4);
var ho = 0, Do = 0, No = 0, cg = 1e3, Hr, Po, Ur = 0, qn = 0, ds = 0, pi = typeof performance == "object" && performance.now ? performance : Date, dg = typeof window == "object" && window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : function(e) {
  setTimeout(e, 17);
};
function Su() {
  return qn || (dg(dD), qn = pi.now() + ds);
}
function dD() {
  qn = 0;
}
function qr() {
  this._call = this._time = this._next = null;
}
qr.prototype = fg.prototype = {
  constructor: qr,
  restart: function(e, t, n) {
    if (typeof e != "function") throw new TypeError("callback is not a function");
    n = (n == null ? Su() : +n) + (t == null ? 0 : +t), !this._next && Po !== this && (Po ? Po._next = this : Hr = this, Po = this), this._call = e, this._time = n, Ml();
  },
  stop: function() {
    this._call && (this._call = null, this._time = 1 / 0, Ml());
  }
};
function fg(e, t, n) {
  var i = new qr();
  return i.restart(e, t, n), i;
}
function fD() {
  Su(), ++ho;
  for (var e = Hr, t; e; )
    (t = qn - e._time) >= 0 && e._call.call(void 0, t), e = e._next;
  --ho;
}
function Bf() {
  qn = (Ur = pi.now()) + ds, ho = Do = 0;
  try {
    fD();
  } finally {
    ho = 0, hD(), qn = 0;
  }
}
function pD() {
  var e = pi.now(), t = e - Ur;
  t > cg && (ds -= t, Ur = e);
}
function hD() {
  for (var e, t = Hr, n, i = 1 / 0; t; )
    t._call ? (i > t._time && (i = t._time), e = t, t = t._next) : (n = t._next, t._next = null, t = e ? e._next = n : Hr = n);
  Po = e, Ml(i);
}
function Ml(e) {
  if (!ho) {
    Do && (Do = clearTimeout(Do));
    var t = e - qn;
    t > 24 ? (e < 1 / 0 && (Do = setTimeout(Bf, e - pi.now() - ds)), No && (No = clearInterval(No))) : (No || (Ur = pi.now(), No = setInterval(pD, cg)), ho = 1, dg(Bf));
  }
}
function Vf(e, t, n) {
  var i = new qr();
  return t = t == null ? 0 : +t, i.restart((o) => {
    i.stop(), e(o + t);
  }, t, n), i;
}
var vD = _u("start", "end", "cancel", "interrupt"), gD = [], pg = 0, Ff = 1, Tl = 2, cr = 3, zf = 4, Ol = 5, dr = 6;
function fs(e, t, n, i, o, r) {
  var s = e.__transition;
  if (!s) e.__transition = {};
  else if (n in s) return;
  mD(e, n, {
    name: t,
    index: i,
    // For context during callback.
    group: o,
    // For context during callback.
    on: vD,
    tween: gD,
    time: r.time,
    delay: r.delay,
    duration: r.duration,
    ease: r.ease,
    timer: null,
    state: pg
  });
}
function Cu(e, t) {
  var n = At(e, t);
  if (n.state > pg) throw new Error("too late; already scheduled");
  return n;
}
function Kt(e, t) {
  var n = At(e, t);
  if (n.state > cr) throw new Error("too late; already running");
  return n;
}
function At(e, t) {
  var n = e.__transition;
  if (!n || !(n = n[t])) throw new Error("transition not found");
  return n;
}
function mD(e, t, n) {
  var i = e.__transition, o;
  i[t] = n, n.timer = fg(r, 0, n.time);
  function r(c) {
    n.state = Ff, n.timer.restart(s, n.delay, n.time), n.delay <= c && s(c - n.delay);
  }
  function s(c) {
    var u, d, h, p;
    if (n.state !== Ff) return l();
    for (u in i)
      if (p = i[u], p.name === n.name) {
        if (p.state === cr) return Vf(s);
        p.state === zf ? (p.state = dr, p.timer.stop(), p.on.call("interrupt", e, e.__data__, p.index, p.group), delete i[u]) : +u < t && (p.state = dr, p.timer.stop(), p.on.call("cancel", e, e.__data__, p.index, p.group), delete i[u]);
      }
    if (Vf(function() {
      n.state === cr && (n.state = zf, n.timer.restart(a, n.delay, n.time), a(c));
    }), n.state = Tl, n.on.call("start", e, e.__data__, n.index, n.group), n.state === Tl) {
      for (n.state = cr, o = new Array(h = n.tween.length), u = 0, d = -1; u < h; ++u)
        (p = n.tween[u].value.call(e, e.__data__, n.index, n.group)) && (o[++d] = p);
      o.length = d + 1;
    }
  }
  function a(c) {
    for (var u = c < n.duration ? n.ease.call(null, c / n.duration) : (n.timer.restart(l), n.state = Ol, 1), d = -1, h = o.length; ++d < h; )
      o[d].call(e, u);
    n.state === Ol && (n.on.call("end", e, e.__data__, n.index, n.group), l());
  }
  function l() {
    n.state = dr, n.timer.stop(), delete i[t];
    for (var c in i) return;
    delete e.__transition;
  }
}
function fr(e, t) {
  var n = e.__transition, i, o, r = !0, s;
  if (n) {
    t = t == null ? null : t + "";
    for (s in n) {
      if ((i = n[s]).name !== t) {
        r = !1;
        continue;
      }
      o = i.state > Tl && i.state < Ol, i.state = dr, i.timer.stop(), i.on.call(o ? "interrupt" : "cancel", e, e.__data__, i.index, i.group), delete n[s];
    }
    r && delete e.__transition;
  }
}
function yD(e) {
  return this.each(function() {
    fr(this, e);
  });
}
function wD(e, t) {
  var n, i;
  return function() {
    var o = Kt(this, e), r = o.tween;
    if (r !== n) {
      i = n = r;
      for (var s = 0, a = i.length; s < a; ++s)
        if (i[s].name === t) {
          i = i.slice(), i.splice(s, 1);
          break;
        }
    }
    o.tween = i;
  };
}
function bD(e, t, n) {
  var i, o;
  if (typeof n != "function") throw new Error();
  return function() {
    var r = Kt(this, e), s = r.tween;
    if (s !== i) {
      o = (i = s).slice();
      for (var a = { name: t, value: n }, l = 0, c = o.length; l < c; ++l)
        if (o[l].name === t) {
          o[l] = a;
          break;
        }
      l === c && o.push(a);
    }
    r.tween = o;
  };
}
function kD(e, t) {
  var n = this._id;
  if (e += "", arguments.length < 2) {
    for (var i = At(this.node(), n).tween, o = 0, r = i.length, s; o < r; ++o)
      if ((s = i[o]).name === e)
        return s.value;
    return null;
  }
  return this.each((t == null ? wD : bD)(n, e, t));
}
function Nu(e, t, n) {
  var i = e._id;
  return e.each(function() {
    var o = Kt(this, i);
    (o.value || (o.value = {}))[t] = n.apply(this, arguments);
  }), function(o) {
    return At(o, i).value[t];
  };
}
function hg(e, t) {
  var n;
  return (typeof t == "number" ? bn : t instanceof fi ? Df : (n = fi(t)) ? (t = n, Df) : nD)(e, t);
}
function _D(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function $D(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function ED(e, t, n) {
  var i, o = n + "", r;
  return function() {
    var s = this.getAttribute(e);
    return s === o ? null : s === i ? r : r = t(i = s, n);
  };
}
function xD(e, t, n) {
  var i, o = n + "", r;
  return function() {
    var s = this.getAttributeNS(e.space, e.local);
    return s === o ? null : s === i ? r : r = t(i = s, n);
  };
}
function SD(e, t, n) {
  var i, o, r;
  return function() {
    var s, a = n(this), l;
    return a == null ? void this.removeAttribute(e) : (s = this.getAttribute(e), l = a + "", s === l ? null : s === i && l === o ? r : (o = l, r = t(i = s, a)));
  };
}
function CD(e, t, n) {
  var i, o, r;
  return function() {
    var s, a = n(this), l;
    return a == null ? void this.removeAttributeNS(e.space, e.local) : (s = this.getAttributeNS(e.space, e.local), l = a + "", s === l ? null : s === i && l === o ? r : (o = l, r = t(i = s, a)));
  };
}
function ND(e, t) {
  var n = cs(e), i = n === "transform" ? sD : hg;
  return this.attrTween(e, typeof t == "function" ? (n.local ? CD : SD)(n, i, Nu(this, "attr." + e, t)) : t == null ? (n.local ? $D : _D)(n) : (n.local ? xD : ED)(n, i, t));
}
function ID(e, t) {
  return function(n) {
    this.setAttribute(e, t.call(this, n));
  };
}
function MD(e, t) {
  return function(n) {
    this.setAttributeNS(e.space, e.local, t.call(this, n));
  };
}
function TD(e, t) {
  var n, i;
  function o() {
    var r = t.apply(this, arguments);
    return r !== i && (n = (i = r) && MD(e, r)), n;
  }
  return o._value = t, o;
}
function OD(e, t) {
  var n, i;
  function o() {
    var r = t.apply(this, arguments);
    return r !== i && (n = (i = r) && ID(e, r)), n;
  }
  return o._value = t, o;
}
function AD(e, t) {
  var n = "attr." + e;
  if (arguments.length < 2) return (n = this.tween(n)) && n._value;
  if (t == null) return this.tween(n, null);
  if (typeof t != "function") throw new Error();
  var i = cs(e);
  return this.tween(n, (i.local ? TD : OD)(i, t));
}
function RD(e, t) {
  return function() {
    Cu(this, e).delay = +t.apply(this, arguments);
  };
}
function DD(e, t) {
  return t = +t, function() {
    Cu(this, e).delay = t;
  };
}
function PD(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? RD : DD)(t, e)) : At(this.node(), t).delay;
}
function LD(e, t) {
  return function() {
    Kt(this, e).duration = +t.apply(this, arguments);
  };
}
function BD(e, t) {
  return t = +t, function() {
    Kt(this, e).duration = t;
  };
}
function VD(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? LD : BD)(t, e)) : At(this.node(), t).duration;
}
function FD(e, t) {
  if (typeof t != "function") throw new Error();
  return function() {
    Kt(this, e).ease = t;
  };
}
function zD(e) {
  var t = this._id;
  return arguments.length ? this.each(FD(t, e)) : At(this.node(), t).ease;
}
function HD(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    if (typeof n != "function") throw new Error();
    Kt(this, e).ease = n;
  };
}
function UD(e) {
  if (typeof e != "function") throw new Error();
  return this.each(HD(this._id, e));
}
function qD(e) {
  typeof e != "function" && (e = Yv(e));
  for (var t = this._groups, n = t.length, i = new Array(n), o = 0; o < n; ++o)
    for (var r = t[o], s = r.length, a = i[o] = [], l, c = 0; c < s; ++c)
      (l = r[c]) && e.call(l, l.__data__, c, r) && a.push(l);
  return new cn(i, this._parents, this._name, this._id);
}
function WD(e) {
  if (e._id !== this._id) throw new Error();
  for (var t = this._groups, n = e._groups, i = t.length, o = n.length, r = Math.min(i, o), s = new Array(i), a = 0; a < r; ++a)
    for (var l = t[a], c = n[a], u = l.length, d = s[a] = new Array(u), h, p = 0; p < u; ++p)
      (h = l[p] || c[p]) && (d[p] = h);
  for (; a < i; ++a)
    s[a] = t[a];
  return new cn(s, this._parents, this._name, this._id);
}
function jD(e) {
  return (e + "").trim().split(/^|\s+/).every(function(t) {
    var n = t.indexOf(".");
    return n >= 0 && (t = t.slice(0, n)), !t || t === "start";
  });
}
function GD(e, t, n) {
  var i, o, r = jD(t) ? Cu : Kt;
  return function() {
    var s = r(this, e), a = s.on;
    a !== i && (o = (i = a).copy()).on(t, n), s.on = o;
  };
}
function YD(e, t) {
  var n = this._id;
  return arguments.length < 2 ? At(this.node(), n).on.on(e) : this.each(GD(n, e, t));
}
function XD(e) {
  return function() {
    var t = this.parentNode;
    for (var n in this.__transition) if (+n !== e) return;
    t && t.removeChild(this);
  };
}
function KD() {
  return this.on("end.remove", XD(this._id));
}
function ZD(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = $u(e));
  for (var i = this._groups, o = i.length, r = new Array(o), s = 0; s < o; ++s)
    for (var a = i[s], l = a.length, c = r[s] = new Array(l), u, d, h = 0; h < l; ++h)
      (u = a[h]) && (d = e.call(u, u.__data__, h, a)) && ("__data__" in u && (d.__data__ = u.__data__), c[h] = d, fs(c[h], t, n, h, c, At(u, n)));
  return new cn(r, this._parents, t, n);
}
function JD(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = Gv(e));
  for (var i = this._groups, o = i.length, r = [], s = [], a = 0; a < o; ++a)
    for (var l = i[a], c = l.length, u, d = 0; d < c; ++d)
      if (u = l[d]) {
        for (var h = e.call(u, u.__data__, d, l), p, g = At(u, n), b = 0, y = h.length; b < y; ++b)
          (p = h[b]) && fs(p, t, n, b, h, g);
        r.push(h), s.push(u);
      }
  return new cn(r, s, t, n);
}
var QD = ki.prototype.constructor;
function e3() {
  return new QD(this._groups, this._parents);
}
function t3(e, t) {
  var n, i, o;
  return function() {
    var r = po(this, e), s = (this.style.removeProperty(e), po(this, e));
    return r === s ? null : r === n && s === i ? o : o = t(n = r, i = s);
  };
}
function vg(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function n3(e, t, n) {
  var i, o = n + "", r;
  return function() {
    var s = po(this, e);
    return s === o ? null : s === i ? r : r = t(i = s, n);
  };
}
function o3(e, t, n) {
  var i, o, r;
  return function() {
    var s = po(this, e), a = n(this), l = a + "";
    return a == null && (l = a = (this.style.removeProperty(e), po(this, e))), s === l ? null : s === i && l === o ? r : (o = l, r = t(i = s, a));
  };
}
function i3(e, t) {
  var n, i, o, r = "style." + t, s = "end." + r, a;
  return function() {
    var l = Kt(this, e), c = l.on, u = l.value[r] == null ? a || (a = vg(t)) : void 0;
    (c !== n || o !== u) && (i = (n = c).copy()).on(s, o = u), l.on = i;
  };
}
function r3(e, t, n) {
  var i = (e += "") == "transform" ? rD : hg;
  return t == null ? this.styleTween(e, t3(e, i)).on("end.style." + e, vg(e)) : typeof t == "function" ? this.styleTween(e, o3(e, i, Nu(this, "style." + e, t))).each(i3(this._id, e)) : this.styleTween(e, n3(e, i, t), n).on("end.style." + e, null);
}
function s3(e, t, n) {
  return function(i) {
    this.style.setProperty(e, t.call(this, i), n);
  };
}
function a3(e, t, n) {
  var i, o;
  function r() {
    var s = t.apply(this, arguments);
    return s !== o && (i = (o = s) && s3(e, s, n)), i;
  }
  return r._value = t, r;
}
function l3(e, t, n) {
  var i = "style." + (e += "");
  if (arguments.length < 2) return (i = this.tween(i)) && i._value;
  if (t == null) return this.tween(i, null);
  if (typeof t != "function") throw new Error();
  return this.tween(i, a3(e, t, n ?? ""));
}
function u3(e) {
  return function() {
    this.textContent = e;
  };
}
function c3(e) {
  return function() {
    var t = e(this);
    this.textContent = t ?? "";
  };
}
function d3(e) {
  return this.tween("text", typeof e == "function" ? c3(Nu(this, "text", e)) : u3(e == null ? "" : e + ""));
}
function f3(e) {
  return function(t) {
    this.textContent = e.call(this, t);
  };
}
function p3(e) {
  var t, n;
  function i() {
    var o = e.apply(this, arguments);
    return o !== n && (t = (n = o) && f3(o)), t;
  }
  return i._value = e, i;
}
function h3(e) {
  var t = "text";
  if (arguments.length < 1) return (t = this.tween(t)) && t._value;
  if (e == null) return this.tween(t, null);
  if (typeof e != "function") throw new Error();
  return this.tween(t, p3(e));
}
function v3() {
  for (var e = this._name, t = this._id, n = gg(), i = this._groups, o = i.length, r = 0; r < o; ++r)
    for (var s = i[r], a = s.length, l, c = 0; c < a; ++c)
      if (l = s[c]) {
        var u = At(l, t);
        fs(l, e, n, c, s, {
          time: u.time + u.delay + u.duration,
          delay: 0,
          duration: u.duration,
          ease: u.ease
        });
      }
  return new cn(i, this._parents, e, n);
}
function g3() {
  var e, t, n = this, i = n._id, o = n.size();
  return new Promise(function(r, s) {
    var a = { value: s }, l = { value: function() {
      --o === 0 && r();
    } };
    n.each(function() {
      var c = Kt(this, i), u = c.on;
      u !== e && (t = (e = u).copy(), t._.cancel.push(a), t._.interrupt.push(a), t._.end.push(l)), c.on = t;
    }), o === 0 && r();
  });
}
var m3 = 0;
function cn(e, t, n, i) {
  this._groups = e, this._parents = t, this._name = n, this._id = i;
}
function gg() {
  return ++m3;
}
var en = ki.prototype;
cn.prototype = {
  constructor: cn,
  select: ZD,
  selectAll: JD,
  selectChild: en.selectChild,
  selectChildren: en.selectChildren,
  filter: qD,
  merge: WD,
  selection: e3,
  transition: v3,
  call: en.call,
  nodes: en.nodes,
  node: en.node,
  size: en.size,
  empty: en.empty,
  each: en.each,
  on: YD,
  attr: ND,
  attrTween: AD,
  style: r3,
  styleTween: l3,
  text: d3,
  textTween: h3,
  remove: KD,
  tween: kD,
  delay: PD,
  duration: VD,
  ease: zD,
  easeVarying: UD,
  end: g3,
  [Symbol.iterator]: en[Symbol.iterator]
};
function y3(e) {
  return ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
}
var w3 = {
  time: null,
  // Set on use.
  delay: 0,
  duration: 250,
  ease: y3
};
function b3(e, t) {
  for (var n; !(n = e.__transition) || !(n = n[t]); )
    if (!(e = e.parentNode))
      throw new Error(`transition ${t} not found`);
  return n;
}
function k3(e) {
  var t, n;
  e instanceof cn ? (t = e._id, e = e._name) : (t = gg(), (n = w3).time = Su(), e = e == null ? null : e + "");
  for (var i = this._groups, o = i.length, r = 0; r < o; ++r)
    for (var s = i[r], a = s.length, l, c = 0; c < a; ++c)
      (l = s[c]) && fs(l, e, t, c, s, n || b3(l, t));
  return new cn(i, this._parents, e, t);
}
ki.prototype.interrupt = yD;
ki.prototype.transition = k3;
const Zi = (e) => () => e;
function _3(e, {
  sourceEvent: t,
  target: n,
  transform: i,
  dispatch: o
}) {
  Object.defineProperties(this, {
    type: { value: e, enumerable: !0, configurable: !0 },
    sourceEvent: { value: t, enumerable: !0, configurable: !0 },
    target: { value: n, enumerable: !0, configurable: !0 },
    transform: { value: i, enumerable: !0, configurable: !0 },
    _: { value: o }
  });
}
function rn(e, t, n) {
  this.k = e, this.x = t, this.y = n;
}
rn.prototype = {
  constructor: rn,
  scale: function(e) {
    return e === 1 ? this : new rn(this.k * e, this.x, this.y);
  },
  translate: function(e, t) {
    return e === 0 & t === 0 ? this : new rn(this.k, this.x + this.k * e, this.y + this.k * t);
  },
  apply: function(e) {
    return [e[0] * this.k + this.x, e[1] * this.k + this.y];
  },
  applyX: function(e) {
    return e * this.k + this.x;
  },
  applyY: function(e) {
    return e * this.k + this.y;
  },
  invert: function(e) {
    return [(e[0] - this.x) / this.k, (e[1] - this.y) / this.k];
  },
  invertX: function(e) {
    return (e - this.x) / this.k;
  },
  invertY: function(e) {
    return (e - this.y) / this.k;
  },
  rescaleX: function(e) {
    return e.copy().domain(e.range().map(this.invertX, this).map(e.invert, e));
  },
  rescaleY: function(e) {
    return e.copy().domain(e.range().map(this.invertY, this).map(e.invert, e));
  },
  toString: function() {
    return "translate(" + this.x + "," + this.y + ") scale(" + this.k + ")";
  }
};
var Iu = new rn(1, 0, 0);
rn.prototype;
function Wa(e) {
  e.stopImmediatePropagation();
}
function Io(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function $3(e) {
  return (!e.ctrlKey || e.type === "wheel") && !e.button;
}
function E3() {
  var e = this;
  return e instanceof SVGElement ? (e = e.ownerSVGElement || e, e.hasAttribute("viewBox") ? (e = e.viewBox.baseVal, [[e.x, e.y], [e.x + e.width, e.y + e.height]]) : [[0, 0], [e.width.baseVal.value, e.height.baseVal.value]]) : [[0, 0], [e.clientWidth, e.clientHeight]];
}
function Hf() {
  return this.__zoom || Iu;
}
function x3(e) {
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * (e.ctrlKey ? 10 : 1);
}
function S3() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function C3(e, t, n) {
  var i = e.invertX(t[0][0]) - n[0][0], o = e.invertX(t[1][0]) - n[1][0], r = e.invertY(t[0][1]) - n[0][1], s = e.invertY(t[1][1]) - n[1][1];
  return e.translate(
    o > i ? (i + o) / 2 : Math.min(0, i) || Math.max(0, o),
    s > r ? (r + s) / 2 : Math.min(0, r) || Math.max(0, s)
  );
}
function N3() {
  var e = $3, t = E3, n = C3, i = x3, o = S3, r = [0, 1 / 0], s = [[-1 / 0, -1 / 0], [1 / 0, 1 / 0]], a = 250, l = cD, c = _u("start", "zoom", "end"), u, d, h, p = 500, g = 150, b = 0, y = 10;
  function E(k) {
    k.property("__zoom", Hf).on("wheel.zoom", M, { passive: !1 }).on("mousedown.zoom", A).on("dblclick.zoom", D).filter(o).on("touchstart.zoom", z).on("touchmove.zoom", R).on("touchend.zoom touchcancel.zoom", J).style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  E.transform = function(k, I, x, P) {
    var L = k.selection ? k.selection() : k;
    L.property("__zoom", Hf), k !== L ? N(k, I, x, P) : L.interrupt().each(function() {
      _(this, arguments).event(P).start().zoom(null, typeof I == "function" ? I.apply(this, arguments) : I).end();
    });
  }, E.scaleBy = function(k, I, x, P) {
    E.scaleTo(k, function() {
      var L = this.__zoom.k, U = typeof I == "function" ? I.apply(this, arguments) : I;
      return L * U;
    }, x, P);
  }, E.scaleTo = function(k, I, x, P) {
    E.transform(k, function() {
      var L = t.apply(this, arguments), U = this.__zoom, te = x == null ? m(L) : typeof x == "function" ? x.apply(this, arguments) : x, Q = U.invert(te), le = typeof I == "function" ? I.apply(this, arguments) : I;
      return n($(S(U, le), te, Q), L, s);
    }, x, P);
  }, E.translateBy = function(k, I, x, P) {
    E.transform(k, function() {
      return n(this.__zoom.translate(
        typeof I == "function" ? I.apply(this, arguments) : I,
        typeof x == "function" ? x.apply(this, arguments) : x
      ), t.apply(this, arguments), s);
    }, null, P);
  }, E.translateTo = function(k, I, x, P, L) {
    E.transform(k, function() {
      var U = t.apply(this, arguments), te = this.__zoom, Q = P == null ? m(U) : typeof P == "function" ? P.apply(this, arguments) : P;
      return n(Iu.translate(Q[0], Q[1]).scale(te.k).translate(
        typeof I == "function" ? -I.apply(this, arguments) : -I,
        typeof x == "function" ? -x.apply(this, arguments) : -x
      ), U, s);
    }, P, L);
  };
  function S(k, I) {
    return I = Math.max(r[0], Math.min(r[1], I)), I === k.k ? k : new rn(I, k.x, k.y);
  }
  function $(k, I, x) {
    var P = I[0] - x[0] * k.k, L = I[1] - x[1] * k.k;
    return P === k.x && L === k.y ? k : new rn(k.k, P, L);
  }
  function m(k) {
    return [(+k[0][0] + +k[1][0]) / 2, (+k[0][1] + +k[1][1]) / 2];
  }
  function N(k, I, x, P) {
    k.on("start.zoom", function() {
      _(this, arguments).event(P).start();
    }).on("interrupt.zoom end.zoom", function() {
      _(this, arguments).event(P).end();
    }).tween("zoom", function() {
      var L = this, U = arguments, te = _(L, U).event(P), Q = t.apply(L, U), le = x == null ? m(Q) : typeof x == "function" ? x.apply(L, U) : x, Z = Math.max(Q[1][0] - Q[0][0], Q[1][1] - Q[0][1]), ie = L.__zoom, ne = typeof I == "function" ? I.apply(L, U) : I, ee = l(ie.invert(le).concat(Z / ie.k), ne.invert(le).concat(Z / ne.k));
      return function(X) {
        if (X === 1) X = ne;
        else {
          var q = ee(X), ce = Z / q[2];
          X = new rn(ce, le[0] - q[0] * ce, le[1] - q[1] * ce);
        }
        te.zoom(null, X);
      };
    });
  }
  function _(k, I, x) {
    return !x && k.__zooming || new T(k, I);
  }
  function T(k, I) {
    this.that = k, this.args = I, this.active = 0, this.sourceEvent = null, this.extent = t.apply(k, I), this.taps = 0;
  }
  T.prototype = {
    event: function(k) {
      return k && (this.sourceEvent = k), this;
    },
    start: function() {
      return ++this.active === 1 && (this.that.__zooming = this, this.emit("start")), this;
    },
    zoom: function(k, I) {
      return this.mouse && k !== "mouse" && (this.mouse[1] = I.invert(this.mouse[0])), this.touch0 && k !== "touch" && (this.touch0[1] = I.invert(this.touch0[0])), this.touch1 && k !== "touch" && (this.touch1[1] = I.invert(this.touch1[0])), this.that.__zoom = I, this.emit("zoom"), this;
    },
    end: function() {
      return --this.active === 0 && (delete this.that.__zooming, this.emit("end")), this;
    },
    emit: function(k) {
      var I = _n(this.that).datum();
      c.call(
        k,
        this.that,
        new _3(k, {
          sourceEvent: this.sourceEvent,
          target: E,
          transform: this.that.__zoom,
          dispatch: c
        }),
        I
      );
    }
  };
  function M(k, ...I) {
    if (!e.apply(this, arguments)) return;
    var x = _(this, I).event(k), P = this.__zoom, L = Math.max(r[0], Math.min(r[1], P.k * Math.pow(2, i.apply(this, arguments)))), U = yn(k);
    if (x.wheel)
      (x.mouse[0][0] !== U[0] || x.mouse[0][1] !== U[1]) && (x.mouse[1] = P.invert(x.mouse[0] = U)), clearTimeout(x.wheel);
    else {
      if (P.k === L) return;
      x.mouse = [U, P.invert(U)], fr(this), x.start();
    }
    Io(k), x.wheel = setTimeout(te, g), x.zoom("mouse", n($(S(P, L), x.mouse[0], x.mouse[1]), x.extent, s));
    function te() {
      x.wheel = null, x.end();
    }
  }
  function A(k, ...I) {
    if (h || !e.apply(this, arguments)) return;
    var x = k.currentTarget, P = _(this, I, !0).event(k), L = _n(k.view).on("mousemove.zoom", le, !0).on("mouseup.zoom", Z, !0), U = yn(k, x), te = k.clientX, Q = k.clientY;
    LR(k.view), Wa(k), P.mouse = [U, this.__zoom.invert(U)], fr(this), P.start();
    function le(ie) {
      if (Io(ie), !P.moved) {
        var ne = ie.clientX - te, ee = ie.clientY - Q;
        P.moved = ne * ne + ee * ee > b;
      }
      P.event(ie).zoom("mouse", n($(P.that.__zoom, P.mouse[0] = yn(ie, x), P.mouse[1]), P.extent, s));
    }
    function Z(ie) {
      L.on("mousemove.zoom mouseup.zoom", null), BR(ie.view, P.moved), Io(ie), P.event(ie).end();
    }
  }
  function D(k, ...I) {
    if (e.apply(this, arguments)) {
      var x = this.__zoom, P = yn(k.changedTouches ? k.changedTouches[0] : k, this), L = x.invert(P), U = x.k * (k.shiftKey ? 0.5 : 2), te = n($(S(x, U), P, L), t.apply(this, I), s);
      Io(k), a > 0 ? _n(this).transition().duration(a).call(N, te, P, k) : _n(this).call(E.transform, te, P, k);
    }
  }
  function z(k, ...I) {
    if (e.apply(this, arguments)) {
      var x = k.touches, P = x.length, L = _(this, I, k.changedTouches.length === P).event(k), U, te, Q, le;
      for (Wa(k), te = 0; te < P; ++te)
        Q = x[te], le = yn(Q, this), le = [le, this.__zoom.invert(le), Q.identifier], L.touch0 ? !L.touch1 && L.touch0[2] !== le[2] && (L.touch1 = le, L.taps = 0) : (L.touch0 = le, U = !0, L.taps = 1 + !!u);
      u && (u = clearTimeout(u)), U && (L.taps < 2 && (d = le[0], u = setTimeout(function() {
        u = null;
      }, p)), fr(this), L.start());
    }
  }
  function R(k, ...I) {
    if (this.__zooming) {
      var x = _(this, I).event(k), P = k.changedTouches, L = P.length, U, te, Q, le;
      for (Io(k), U = 0; U < L; ++U)
        te = P[U], Q = yn(te, this), x.touch0 && x.touch0[2] === te.identifier ? x.touch0[0] = Q : x.touch1 && x.touch1[2] === te.identifier && (x.touch1[0] = Q);
      if (te = x.that.__zoom, x.touch1) {
        var Z = x.touch0[0], ie = x.touch0[1], ne = x.touch1[0], ee = x.touch1[1], X = (X = ne[0] - Z[0]) * X + (X = ne[1] - Z[1]) * X, q = (q = ee[0] - ie[0]) * q + (q = ee[1] - ie[1]) * q;
        te = S(te, Math.sqrt(X / q)), Q = [(Z[0] + ne[0]) / 2, (Z[1] + ne[1]) / 2], le = [(ie[0] + ee[0]) / 2, (ie[1] + ee[1]) / 2];
      } else if (x.touch0) Q = x.touch0[0], le = x.touch0[1];
      else return;
      x.zoom("touch", n($(te, Q, le), x.extent, s));
    }
  }
  function J(k, ...I) {
    if (this.__zooming) {
      var x = _(this, I).event(k), P = k.changedTouches, L = P.length, U, te;
      for (Wa(k), h && clearTimeout(h), h = setTimeout(function() {
        h = null;
      }, p), U = 0; U < L; ++U)
        te = P[U], x.touch0 && x.touch0[2] === te.identifier ? delete x.touch0 : x.touch1 && x.touch1[2] === te.identifier && delete x.touch1;
      if (x.touch1 && !x.touch0 && (x.touch0 = x.touch1, delete x.touch1), x.touch0) x.touch0[1] = this.__zoom.invert(x.touch0[0]);
      else if (x.end(), x.taps === 2 && (te = yn(te, this), Math.hypot(d[0] - te[0], d[1] - te[1]) < y)) {
        var Q = _n(this).on("dblclick.zoom");
        Q && Q.apply(this, arguments);
      }
    }
  }
  return E.wheelDelta = function(k) {
    return arguments.length ? (i = typeof k == "function" ? k : Zi(+k), E) : i;
  }, E.filter = function(k) {
    return arguments.length ? (e = typeof k == "function" ? k : Zi(!!k), E) : e;
  }, E.touchable = function(k) {
    return arguments.length ? (o = typeof k == "function" ? k : Zi(!!k), E) : o;
  }, E.extent = function(k) {
    return arguments.length ? (t = typeof k == "function" ? k : Zi([[+k[0][0], +k[0][1]], [+k[1][0], +k[1][1]]]), E) : t;
  }, E.scaleExtent = function(k) {
    return arguments.length ? (r[0] = +k[0], r[1] = +k[1], E) : [r[0], r[1]];
  }, E.translateExtent = function(k) {
    return arguments.length ? (s[0][0] = +k[0][0], s[1][0] = +k[1][0], s[0][1] = +k[0][1], s[1][1] = +k[1][1], E) : [[s[0][0], s[0][1]], [s[1][0], s[1][1]]];
  }, E.constrain = function(k) {
    return arguments.length ? (n = k, E) : n;
  }, E.duration = function(k) {
    return arguments.length ? (a = +k, E) : a;
  }, E.interpolate = function(k) {
    return arguments.length ? (l = k, E) : l;
  }, E.on = function() {
    var k = c.on.apply(c, arguments);
    return k === c ? E : k;
  }, E.clickDistance = function(k) {
    return arguments.length ? (b = (k = +k) * k, E) : Math.sqrt(b);
  }, E.tapDistance = function(k) {
    return arguments.length ? (y = +k, E) : y;
  }, E;
}
const mg = Symbol("MiniMapSlots"), I3 = ["id", "x", "y", "rx", "ry", "width", "height", "fill", "stroke", "stroke-width", "shape-rendering"], M3 = {
  name: "MiniMapNode",
  compatConfig: { MODE: 3 },
  inheritAttrs: !1
}, T3 = /* @__PURE__ */ Ce({
  ...M3,
  props: {
    id: {},
    type: {},
    selected: { type: Boolean },
    dragging: { type: Boolean },
    position: {},
    dimensions: {},
    borderRadius: {},
    color: {},
    shapeRendering: {},
    strokeColor: {},
    strokeWidth: {},
    hidden: { type: Boolean }
  },
  emits: ["click", "dblclick", "mouseenter", "mousemove", "mouseleave"],
  setup(e, { emit: t }) {
    const n = e, i = Tt(mg), o = Al(), r = De(() => o.style ?? {});
    function s(d) {
      t("click", d);
    }
    function a(d) {
      t("dblclick", d);
    }
    function l(d) {
      t("mouseenter", d);
    }
    function c(d) {
      t("mousemove", d);
    }
    function u(d) {
      t("mouseleave", d);
    }
    return (d, h) => !d.hidden && d.dimensions.width !== 0 && d.dimensions.height !== 0 ? (w(), C(de, { key: 0 }, [
      f(i)[`node-${n.type}`] ? (w(), ue(kn(f(i)[`node-${n.type}`]), $w(Ho({ key: 0 }, { ...n, ...d.$attrs })), null, 16)) : (w(), C("rect", Ho({
        key: 1,
        id: d.id
      }, d.$attrs, {
        class: ["vue-flow__minimap-node", { selected: d.selected, dragging: d.dragging }],
        x: d.position.x,
        y: d.position.y,
        rx: d.borderRadius,
        ry: d.borderRadius,
        width: d.dimensions.width,
        height: d.dimensions.height,
        fill: d.color || r.value.background || r.value.backgroundColor,
        stroke: d.strokeColor,
        "stroke-width": d.strokeWidth,
        "shape-rendering": d.shapeRendering,
        onClick: s,
        onDblclick: a,
        onMouseenter: l,
        onMousemove: c,
        onMouseleave: u
      }), null, 16, I3))
    ], 64)) : Y("", !0);
  }
}), O3 = ["width", "height", "viewBox", "aria-labelledby"], A3 = ["id"], R3 = ["d", "fill", "stroke", "stroke-width"], D3 = {
  name: "MiniMap",
  compatConfig: { MODE: 3 }
}, P3 = /* @__PURE__ */ Ce({
  ...D3,
  props: {
    nodeColor: { type: [String, Function], default: "#e2e2e2" },
    nodeStrokeColor: { type: [String, Function], default: "transparent" },
    nodeClassName: { type: [String, Function] },
    nodeBorderRadius: { default: 5 },
    nodeStrokeWidth: { default: 2 },
    maskColor: { default: "rgb(240, 240, 240, 0.6)" },
    maskStrokeColor: { default: "none" },
    maskStrokeWidth: { default: 1 },
    position: { default: "bottom-right" },
    pannable: { type: Boolean, default: !1 },
    zoomable: { type: Boolean, default: !1 },
    width: {},
    height: {},
    ariaLabel: { default: "Vue Flow mini map" },
    inversePan: { type: Boolean, default: !1 },
    zoomStep: { default: 1 },
    offsetScale: { default: 5 },
    maskBorderRadius: { default: 0 }
  },
  emits: ["click", "nodeClick", "nodeDblclick", "nodeMouseenter", "nodeMousemove", "nodeMouseleave"],
  setup(e, { emit: t }) {
    const n = op(), i = Al(), o = 200, r = 150, { id: s, edges: a, viewport: l, translateExtent: c, dimensions: u, emits: d, d3Selection: h, d3Zoom: p, getNodesInitialized: g } = Ue(), b = G();
    an(mg, n);
    const y = De(() => {
      var L;
      return e.width ?? ((L = i.style) == null ? void 0 : L.width) ?? o;
    }), E = De(() => {
      var L;
      return e.height ?? ((L = i.style) == null ? void 0 : L.height) ?? r;
    }), S = typeof window > "u" || window.chrome ? "crispEdges" : "geometricPrecision", $ = W(() => typeof e.nodeColor == "string" ? () => e.nodeColor : e.nodeColor), m = W(
      () => typeof e.nodeStrokeColor == "string" ? () => e.nodeStrokeColor : e.nodeStrokeColor
    ), N = W(
      () => typeof e.nodeClassName == "string" ? () => e.nodeClassName : typeof e.nodeClassName == "function" ? e.nodeClassName : () => ""
    ), _ = W(() => nu(g.value.filter((L) => !L.hidden))), T = W(() => ({
      x: -l.value.x / l.value.zoom,
      y: -l.value.y / l.value.zoom,
      width: u.value.width / l.value.zoom,
      height: u.value.height / l.value.zoom
    })), M = W(
      () => g.value && g.value.length ? Ux(_.value, T.value) : T.value
    ), A = W(() => {
      const L = M.value.width / y.value, U = M.value.height / E.value;
      return Math.max(L, U);
    }), D = W(() => {
      const L = A.value * y.value, U = A.value * E.value, te = e.offsetScale * A.value;
      return {
        offset: te,
        x: M.value.x - (L - M.value.width) / 2 - te,
        y: M.value.y - (U - M.value.height) / 2 - te,
        width: L + te * 2,
        height: U + te * 2
      };
    }), z = W(() => !D.value.x || !D.value.y ? "" : `
    M${D.value.x - D.value.offset},${D.value.y - D.value.offset}
    h${D.value.width + D.value.offset * 2}
    v${D.value.height + D.value.offset * 2}
    h${-D.value.width - D.value.offset * 2}z
    M${T.value.x + e.maskBorderRadius},${T.value.y}
    h${T.value.width - 2 * e.maskBorderRadius}
    a${e.maskBorderRadius},${e.maskBorderRadius} 0 0 1 ${e.maskBorderRadius},${e.maskBorderRadius}
    v${T.value.height - 2 * e.maskBorderRadius}
    a${e.maskBorderRadius},${e.maskBorderRadius} 0 0 1 -${e.maskBorderRadius},${e.maskBorderRadius}
    h${-(T.value.width - 2 * e.maskBorderRadius)}
    a${e.maskBorderRadius},${e.maskBorderRadius} 0 0 1 -${e.maskBorderRadius},-${e.maskBorderRadius}
    v${-(T.value.height - 2 * e.maskBorderRadius)}
    a${e.maskBorderRadius},${e.maskBorderRadius} 0 0 1 ${e.maskBorderRadius},-${e.maskBorderRadius}z`);
    rp(
      (L) => {
        if (b.value) {
          const U = _n(b.value), te = (Z) => {
            if (Z.sourceEvent.type !== "wheel" || !h.value || !p.value)
              return;
            const ie = Z.sourceEvent.ctrlKey && ii() ? 10 : 1, ne = -Z.sourceEvent.deltaY * (Z.sourceEvent.deltaMode === 1 ? 0.05 : Z.sourceEvent.deltaMode ? 1 : 2e-3) * e.zoomStep, ee = l.value.zoom * 2 ** (ne * ie);
            p.value.scaleTo(h.value, ee);
          }, Q = (Z) => {
            if (Z.sourceEvent.type !== "mousemove" || !h.value || !p.value)
              return;
            const ie = A.value * Math.max(1, l.value.zoom) * (e.inversePan ? -1 : 1), ne = {
              x: l.value.x - Z.sourceEvent.movementX * ie,
              y: l.value.y - Z.sourceEvent.movementY * ie
            }, ee = [
              [0, 0],
              [u.value.width, u.value.height]
            ], X = Iu.translate(ne.x, ne.y).scale(l.value.zoom), q = p.value.constrain()(X, ee, c.value);
            p.value.transform(h.value, q);
          }, le = N3().wheelDelta((Z) => cl(Z) * (e.zoomStep / 10)).on("zoom", e.pannable ? Q : () => {
          }).on("zoom.wheel", e.zoomable ? te : () => {
          });
          U.call(le), L(() => {
            U.on("zoom", null);
          });
        }
      },
      { flush: "post" }
    );
    function R(L) {
      const [U, te] = yn(L);
      t("click", { event: L, position: { x: U, y: te } });
    }
    function J(L, U) {
      const te = { event: L, node: U, connectedEdges: On([U], a.value) };
      d.miniMapNodeClick(te), t("nodeClick", te);
    }
    function k(L, U) {
      const te = { event: L, node: U, connectedEdges: On([U], a.value) };
      d.miniMapNodeDoubleClick(te), t("nodeDblclick", te);
    }
    function I(L, U) {
      const te = { event: L, node: U, connectedEdges: On([U], a.value) };
      d.miniMapNodeMouseEnter(te), t("nodeMouseenter", te);
    }
    function x(L, U) {
      const te = { event: L, node: U, connectedEdges: On([U], a.value) };
      d.miniMapNodeMouseMove(te), t("nodeMousemove", te);
    }
    function P(L, U) {
      const te = { event: L, node: U, connectedEdges: On([U], a.value) };
      d.miniMapNodeMouseLeave(te), t("nodeMouseleave", te);
    }
    return (L, U) => (w(), ue(f(Ph), {
      position: L.position,
      class: _e(["vue-flow__minimap", { pannable: L.pannable, zoomable: L.zoomable }])
    }, {
      default: ae(() => [
        (w(), C("svg", {
          ref_key: "el",
          ref: b,
          width: y.value,
          height: E.value,
          viewBox: [D.value.x, D.value.y, D.value.width, D.value.height].join(" "),
          role: "img",
          "aria-labelledby": `vue-flow__minimap-${f(s)}`,
          onClick: R
        }, [
          L.ariaLabel ? (w(), C("title", {
            key: 0,
            id: `vue-flow__minimap-${f(s)}`
          }, j(L.ariaLabel), 9, A3)) : Y("", !0),
          (w(!0), C(de, null, Te(f(g), (te) => (w(), ue(T3, {
            id: te.id,
            key: te.id,
            f: "",
            position: te.computedPosition,
            dimensions: te.dimensions,
            selected: te.selected,
            dragging: te.dragging,
            style: Ge(te.style),
            class: _e(N.value(te)),
            color: $.value(te),
            "border-radius": L.nodeBorderRadius,
            "stroke-color": m.value(te),
            "stroke-width": L.nodeStrokeWidth,
            "shape-rendering": f(S),
            type: te.type,
            hidden: te.hidden,
            onClick: (Q) => J(Q, te),
            onDblclick: (Q) => k(Q, te),
            onMouseenter: (Q) => I(Q, te),
            onMousemove: (Q) => x(Q, te),
            onMouseleave: (Q) => P(Q, te)
          }, null, 8, ["id", "position", "dimensions", "selected", "dragging", "style", "class", "color", "border-radius", "stroke-color", "stroke-width", "shape-rendering", "type", "hidden", "onClick", "onDblclick", "onMouseenter", "onMousemove", "onMouseleave"]))), 128)),
          v("path", {
            class: "vue-flow__minimap-mask",
            d: z.value,
            fill: L.maskColor,
            stroke: L.maskStrokeColor,
            "stroke-width": L.maskStrokeWidth,
            "fill-rule": "evenodd"
          }, null, 8, R3)
        ], 8, O3))
      ]),
      _: 1
    }, 8, ["position", "class"]));
  }
}), L3 = {
  id: "workflow-step-palette",
  class: "wf-palette"
}, B3 = { class: "wf-palette-scroll" }, V3 = {
  key: 0,
  class: "wf-palette-loading"
}, F3 = ["id"], z3 = { class: "wf-palette-ico wf-palette-ico--note" }, H3 = { class: "wf-palette-ico wf-palette-ico--note" }, U3 = { class: "wf-palette-count" }, q3 = ["id"], W3 = { class: "wf-palette-count" }, j3 = { class: "wf-palette-item-body" }, G3 = { class: "wf-palette-item-t" }, Y3 = {
  key: 0,
  class: "wf-palette-item-s"
}, X3 = /* @__PURE__ */ Ce({
  __name: "Palette",
  props: {
    items: {},
    loading: { type: Boolean },
    errors: {}
  },
  emits: ["place", "place-note", "place-frame"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = G(""), r = G(/* @__PURE__ */ new Set(["Tools", "Destinations", "Notes"])), s = W(() => o.value.trim().length > 0);
    function a($) {
      return s.value || !r.value.has($);
    }
    const l = W(() => pO(n.items, o.value, Mw));
    function c($) {
      const m = new Set(r.value);
      m.has($) ? m.delete($) : m.add($), r.value = m;
    }
    function u($) {
      return `palette-group-${$.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
    }
    const d = G(/* @__PURE__ */ new Set());
    function h($, m) {
      return `${$}::${m}`;
    }
    function p($, m) {
      return s.value || d.value.has(h($, m));
    }
    function g($, m) {
      const N = h($, m), _ = new Set(d.value);
      _.has(N) ? _.delete(N) : _.add(N), d.value = _;
    }
    function b($) {
      if ($.items.length < uO)
        return $.items.map((N) => ({ kind: "item", key: N.paletteId, item: N }));
      const m = [];
      for (const N of dO($.items)) {
        const _ = p($.cat, N.module);
        if (m.push({ kind: "sub", key: `s:${N.module}`, module: N.module, count: N.items.length, open: _ }), _) for (const T of N.items) m.push({ kind: "item", key: `${N.module}:${T.paletteId}`, item: T });
      }
      return m;
    }
    function y($, m) {
      $.dataTransfer && ($.dataTransfer.setData("application/wf-item", m.paletteId), $.dataTransfer.effectAllowed = "copy");
    }
    function E($) {
      $.dataTransfer && ($.dataTransfer.setData("application/wf-item", "note:new"), $.dataTransfer.effectAllowed = "copy");
    }
    function S($) {
      $.dataTransfer && ($.dataTransfer.setData("application/wf-item", "frame:new"), $.dataTransfer.effectAllowed = "copy");
    }
    return ($, m) => (w(), C("div", L3, [
      V(f(mp), { class: "wf-palette-search" }, {
        default: ae(() => [
          V(f(yp), null, {
            default: ae(() => [
              V(f(se), {
                icon: "tabler:search",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }),
          V(f(ct), {
            modelValue: o.value,
            "onUpdate:modelValue": m[0] || (m[0] = (N) => o.value = N),
            type: "text",
            placeholder: "Search steps  (⌘K)",
            "aria-label": "Search steps"
          }, null, 8, ["modelValue"])
        ]),
        _: 1
      }),
      v("div", B3, [
        e.loading ? (w(), C("div", V3, [
          V(f(xt), {
            class: "wf-status-spinner",
            "stroke-width": "4",
            "aria-label": "Loading catalog"
          }),
          m[3] || (m[3] = v("span", null, "Loading the catalog…", -1))
        ])) : Y("", !0),
        (w(!0), C(de, null, Te(e.loading ? [] : l.value, (N) => (w(), C("div", {
          key: N.cat,
          class: "wf-palette-group"
        }, [
          N.cat === "Notes" ? (w(), C(de, { key: 0 }, [
            V(f(ye), {
              class: "wf-palette-cat",
              severity: "secondary",
              text: "",
              "aria-expanded": a(N.cat),
              "aria-controls": u(N.cat),
              onClick: (_) => c(N.cat)
            }, {
              default: ae(() => [
                V(f(se), {
                  icon: a(N.cat) ? "tabler:chevron-down" : "tabler:chevron-right",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                m[4] || (m[4] = v("span", null, "Notes", -1))
              ]),
              _: 2
            }, 1032, ["aria-expanded", "aria-controls", "onClick"]),
            a(N.cat) ? (w(), C("div", {
              key: 0,
              id: u(N.cat)
            }, [
              V(f(ye), {
                class: "wf-palette-item",
                severity: "secondary",
                text: "",
                draggable: "true",
                onClick: m[1] || (m[1] = (_) => i("place-note")),
                onDragstart: E
              }, {
                default: ae(() => [
                  v("span", z3, [
                    V(f(se), {
                      icon: "tabler:note",
                      "aria-hidden": "true"
                    })
                  ]),
                  m[5] || (m[5] = v("span", { class: "wf-palette-item-body" }, [
                    v("span", { class: "wf-palette-item-t" }, "Sticky Note"),
                    v("span", { class: "wf-palette-item-s" }, "Annotate the canvas")
                  ], -1))
                ]),
                _: 1
              }),
              a(N.cat) ? (w(), ue(f(ye), {
                key: 0,
                class: "wf-palette-item",
                severity: "secondary",
                text: "",
                draggable: "true",
                onClick: m[2] || (m[2] = (_) => i("place-frame")),
                onDragstart: S
              }, {
                default: ae(() => [
                  v("span", H3, [
                    V(f(se), {
                      icon: "tabler:box",
                      "aria-hidden": "true"
                    })
                  ]),
                  m[6] || (m[6] = v("span", { class: "wf-palette-item-body" }, [
                    v("span", { class: "wf-palette-item-t" }, "Frame"),
                    v("span", { class: "wf-palette-item-s" }, "Group nodes in a colored region")
                  ], -1))
                ]),
                _: 1
              })) : Y("", !0)
            ], 8, F3)) : Y("", !0)
          ], 64)) : (w(), C(de, { key: 1 }, [
            V(f(ye), {
              class: "wf-palette-cat",
              severity: "secondary",
              text: "",
              "aria-expanded": a(N.cat),
              "aria-controls": u(N.cat),
              onClick: (_) => c(N.cat)
            }, {
              default: ae(() => [
                V(f(se), {
                  icon: a(N.cat) ? "tabler:chevron-down" : "tabler:chevron-right",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                v("span", null, j(N.cat), 1),
                v("span", U3, j(N.items.length), 1)
              ]),
              _: 2
            }, 1032, ["aria-expanded", "aria-controls", "onClick"]),
            a(N.cat) ? (w(), C("div", {
              key: 0,
              id: u(N.cat)
            }, [
              (w(!0), C(de, null, Te(b(N), (_) => (w(), C(de, {
                key: _.key
              }, [
                _.kind === "sub" ? (w(), ue(f(ye), {
                  key: 0,
                  class: "wf-palette-subcat",
                  severity: "secondary",
                  text: "",
                  "aria-expanded": _.open,
                  onClick: (T) => g(N.cat, _.module)
                }, {
                  default: ae(() => [
                    V(f(se), {
                      icon: _.open ? "tabler:chevron-down" : "tabler:chevron-right",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"]),
                    v("span", null, j(_.module), 1),
                    v("span", W3, j(_.count), 1)
                  ]),
                  _: 2
                }, 1032, ["aria-expanded", "onClick"])) : (w(), ue(f(ye), {
                  key: 1,
                  class: "wf-palette-item",
                  severity: "secondary",
                  text: "",
                  draggable: "true",
                  onClick: (T) => i("place", _.item),
                  onDragstart: (T) => y(T, _.item)
                }, {
                  default: ae(() => [
                    v("span", {
                      class: _e(["wf-palette-ico", `wf-palette-ico--${_.item.kind}`])
                    }, [
                      V(f(se), {
                        icon: _.item.icon,
                        "aria-hidden": "true"
                      }, null, 8, ["icon"])
                    ], 2),
                    v("span", j3, [
                      v("span", G3, j(_.item.title), 1),
                      _.item.subtitle ? (w(), C("span", Y3, j(_.item.subtitle), 1)) : Y("", !0)
                    ])
                  ]),
                  _: 2
                }, 1032, ["onClick", "onDragstart"]))
              ], 64))), 128))
            ], 8, q3)) : Y("", !0)
          ], 64))
        ]))), 128)),
        e.errors.length ? (w(), ue(f(Xe), {
          key: 1,
          class: "wf-palette-errors",
          severity: "warn",
          closable: !1
        }, {
          default: ae(() => [
            me(" Some catalogs couldn’t load. " + j(e.errors[0]), 1)
          ]),
          _: 1
        })) : Y("", !0)
      ])
    ]));
  }
});
function K3(e) {
  return `flow-run-${(e || "run").replace(/[^a-zA-Z0-9._-]+/g, "-").replace(/^-|-$/g, "") || "run"}.redacted.json`;
}
const Z3 = {
  "flow.started": "Started",
  "flow.finished": "Completed",
  "flow.failed": "Failed",
  "node.created": "Ready",
  "data.dataflow.input": "Input received",
  "data.dataflow.output": "Output recorded",
  "data.node.input": "Input received",
  "data.node.result": "Output recorded",
  "data.node.error": "Failure recorded",
  "data.agent.action": "Agent activity recorded"
};
function J3(e, t = []) {
  const n = new Map(t.map((r) => [r.engine_node_id, r]));
  function i(r) {
    const s = /* @__PURE__ */ new Set();
    let a = n.get(r);
    for (; a && !s.has(a.engine_node_id); ) {
      s.add(a.engine_node_id);
      const l = a.title.trim();
      if (l && !bv(l)) return l;
      a = n.get(a.parent_engine_node_id || "");
    }
    return "Step";
  }
  function o(r) {
    const s = /* @__PURE__ */ new Set();
    let a = n.get(r);
    for (; a && !s.has(a.engine_node_id); ) {
      if (s.add(a.engine_node_id), a.def_node_id) return a.def_node_id;
      a = n.get(a.parent_engine_node_id || "");
    }
  }
  return e.map((r, s) => {
    const a = r.raw && typeof r.raw == "object" && !Array.isArray(r.raw) ? r.raw : {};
    let l = Z3[r.type] || "Activity recorded";
    if (r.type === "node.updated") {
      const c = typeof a.status == "string" ? a.status : "", u = Qw(c);
      l = c === "waiting" ? "Waiting" : u === "idle" ? "Updated" : u.charAt(0).toUpperCase() + u.slice(1);
    }
    if (r.type === "flow.failed") {
      const c = Fl({ status: "failed", error: typeof a.error == "string" ? a.error : void 0 });
      c && (l += `: ${c}`);
    }
    return {
      key: `${r.seq || s}:${r.type}:${r.engine_node_id || ""}`,
      occurredAt: r.occurred_at,
      title: r.engine_node_id ? i(r.engine_node_id) : "Workflow",
      outcome: l,
      ...r.engine_node_id && o(r.engine_node_id) ? { defNodeId: o(r.engine_node_id) } : {}
    };
  });
}
const Q3 = {
  class: "wf-run-timeline",
  "aria-label": "Run timeline"
}, eP = { class: "wf-run-section-h" }, tP = {
  key: 0,
  class: "wf-panel-note"
}, nP = {
  key: 2,
  class: "wf-panel-hint"
}, oP = {
  key: 3,
  class: "wf-timeline-list"
}, iP = ["title", "onClick"], rP = { class: "wf-timeline-head" }, sP = { class: "wf-timeline-type" }, aP = { class: "wf-timeline-when" }, lP = { class: "wf-timeline-outcome" }, uP = {
  key: 1,
  class: "wf-timeline-static"
}, cP = { class: "wf-timeline-head" }, dP = { class: "wf-timeline-type" }, fP = { class: "wf-timeline-when" }, pP = { class: "wf-timeline-outcome" }, hP = /* @__PURE__ */ Ce({
  __name: "RunTimeline",
  props: {
    workflowId: {},
    runId: {},
    nodeHeaders: {}
  },
  emits: ["select-node", "read-failed"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = G(!1), r = G(!1), s = G(""), a = G(null);
    async function l(c = !0) {
      c ? (o.value = !0, s.value = "", a.value = null) : r.value = !0;
      try {
        const u = c ? 0 : a.value?.next_offset ?? 0, d = await sb(n.workflowId, n.runId, 100, u);
        !c && a.value && (d.events = [...a.value.events, ...d.events]), a.value = d;
      } catch (u) {
        s.value = We(u, "Couldn’t load this run’s timeline. Try again."), i("read-failed");
      } finally {
        o.value = !1, r.value = !1;
      }
    }
    return Ne(() => [n.workflowId, n.runId], () => {
      l();
    }), je(() => {
      l();
    }), (c, u) => (w(), C("section", Q3, [
      v("div", eP, [
        V(f(se), {
          icon: "tabler:timeline-event",
          "aria-hidden": "true"
        }),
        u[2] || (u[2] = v("span", null, "Timeline", -1))
      ]),
      u[5] || (u[5] = v("p", { class: "wf-panel-hint" }, "Steps and outcomes recorded for this run.", -1)),
      o.value ? (w(), C("div", tP, [
        V(f(xt), {
          class: "wf-status-spinner",
          "stroke-width": "4",
          "aria-label": "Loading timeline"
        }),
        u[3] || (u[3] = v("span", null, "Loading timeline…", -1))
      ])) : s.value ? (w(), ue(f(Xe), {
        key: 1,
        severity: "error",
        closable: !1
      }, {
        default: ae(() => [
          me(j(s.value) + " ", 1),
          V(f(ye), {
            label: "Try again",
            link: "",
            size: "small",
            onClick: u[0] || (u[0] = (d) => l())
          })
        ]),
        _: 1
      })) : a.value?.events.length ? (w(), C("ol", oP, [
        (w(!0), C(de, null, Te(f(J3)(a.value.events, e.nodeHeaders), (d) => (w(), C("li", {
          key: d.key,
          class: _e(["wf-timeline-event", { "is-link": !!d.defNodeId }])
        }, [
          d.defNodeId ? (w(), C("button", {
            key: 0,
            type: "button",
            class: "wf-timeline-btn",
            title: `Focus ${d.title} on canvas`,
            onClick: (h) => i("select-node", d.defNodeId)
          }, [
            v("div", rP, [
              v("span", sP, j(d.title), 1),
              V(f(se), {
                icon: "tabler:focus-2",
                class: "wf-timeline-go",
                "aria-hidden": "true"
              })
            ]),
            v("span", aP, j(f(Gt)(d.occurredAt)), 1),
            v("p", lP, j(d.outcome), 1)
          ], 8, iP)) : (w(), C("div", uP, [
            v("div", cP, [
              v("span", dP, j(d.title), 1)
            ]),
            v("span", fP, j(f(Gt)(d.occurredAt)), 1),
            v("p", pP, j(d.outcome), 1)
          ]))
        ], 2))), 128))
      ])) : (w(), C("p", nP, "No activity was recorded for this run.")),
      a.value?.next_offset != null ? (w(), ue(f(ye), {
        key: 4,
        severity: "secondary",
        outlined: "",
        disabled: r.value,
        loading: r.value,
        onClick: u[1] || (u[1] = (d) => l(!1))
      }, {
        default: ae(() => [
          r.value ? Y("", !0) : (w(), ue(f(se), {
            key: 0,
            icon: "tabler:plus",
            "aria-hidden": "true"
          })),
          u[4] || (u[4] = v("span", null, "Load more activity", -1))
        ]),
        _: 1
      }, 8, ["disabled", "loading"])) : Y("", !0)
    ]));
  }
}), vP = { class: "wf-panel wf-panel--run" }, gP = { class: "wf-panel-hdr wf-panel-hdr--run" }, mP = { class: "wf-panel-how" }, yP = { key: 0 }, wP = { class: "wf-run-actions" }, bP = { class: "wf-run-actions" }, kP = {
  key: 2,
  class: "wf-panel-hint wf-run-select-hint"
}, _P = { class: "wf-panel-label" }, $P = {
  key: 0,
  class: "wf-run-status"
}, EP = {
  key: 0,
  class: "wf-run-timing"
}, xP = {
  key: 1,
  class: "wf-run-actions"
}, SP = {
  key: 2,
  class: "wf-panel-note"
}, CP = {
  key: 0,
  class: "wf-run-fail"
}, NP = { class: "wf-run-fail-h" }, IP = {
  key: 0,
  class: "wf-run-fail-code"
}, MP = {
  key: 1,
  class: "wf-run-fail-note"
}, TP = {
  key: 1,
  class: "wf-pin-bar"
}, OP = { class: "wf-pin-bar-txt" }, AP = { key: 0 }, RP = {
  key: 5,
  class: "wf-run-trace"
}, DP = { class: "wf-run-section-h" }, PP = { class: "wf-panel-hint" }, LP = {
  class: "wf-run-tool-list",
  "aria-label": "Tools called"
}, BP = { key: 0 }, VP = {
  key: 1,
  class: "wf-run-tool-id"
}, FP = {
  key: 6,
  class: "wf-panel-hint"
}, Uf = /* @__PURE__ */ Ce({
  __name: "RunNodeOutput",
  props: {
    workflowId: {},
    run: {},
    node: {},
    nodeStatus: {},
    nodeHeaders: {},
    pinnedOutput: { type: Boolean },
    answerRoute: {}
  },
  emits: ["close", "exit-run", "rerun", "toggle-pin", "select-node", "read-failed"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = G(!1), r = G(null), s = G(""), a = G({});
    let l = 0;
    function c(k) {
      return k && typeof k == "object" && !Array.isArray(k) ? k : {};
    }
    function u(k) {
      return typeof k == "string" ? k.trim() : "";
    }
    function d(k) {
      return u(c(k).registry_id);
    }
    function h(k) {
      const I = c(k);
      return a.value[d(k)] || u(I.title) || u(I.name) || "Tool";
    }
    function p(k) {
      return u(c(k).name);
    }
    async function g(k, I) {
      const x = [...new Set(k.flatMap((P) => P.toolCalls.map(d).filter(Boolean)))];
      if (x.length)
        try {
          const { data: P } = await vo.get(`/api/v1/agents/tools?ids=${encodeURIComponent(x.join(","))}`);
          if (I !== l) return;
          const L = {}, U = Array.isArray(P?.tools) ? P.tools : [];
          for (const te of U) {
            const Q = u(te?.id), le = u(te?.title);
            Q && le && (L[Q] = le);
          }
          a.value = L;
        } catch {
        }
    }
    async function b() {
      const k = ++l;
      r.value = null, a.value = {}, s.value = "";
      const I = n.node;
      if (I) {
        o.value = !0;
        try {
          const x = await Ul(n.workflowId, n.run.run_id, I.id), P = vp(x, {
            failed: n.nodeStatus === "failed",
            runError: n.run.error
          });
          if (k !== l) return;
          r.value = P, g(P.agentActions, k);
        } catch {
          s.value = "Couldn’t load this step’s data.", i("read-failed");
        } finally {
          o.value = !1;
        }
      }
    }
    Ne([() => n.run.run_id, () => n.node?.id, () => n.nodeStatus], b, { immediate: !0 }), je(() => {
      jr("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
      });
    });
    const y = W(() => tt(n.node?.title, n.node?.ref) || "Step"), E = W(() => {
      const k = r.value?.timing.durationMs;
      return k != null ? zl(k) : "";
    }), S = W(() => {
      const k = r.value?.output;
      return k ?? (n.node?.kind === "finish" ? n.run.output ?? null : null);
    }), $ = W(() => {
      const k = r.value;
      return !!k && (k.input != null || S.value != null || k.error != null || k.agentActions.length > 0);
    }), m = W(() => {
      const k = n.run.step_data_retention_days, I = Date.parse(n.run.finished_at ?? "");
      return k != null && Number.isFinite(I) && Date.now() - I > k * 864e5;
    }), N = W(() => {
      const k = r.value;
      return k ? k.dataUnavailable || m.value && !$.value : !1;
    }), _ = W(() => S.value != null), T = W(() => Lo(n.run.flow_ref?.version ?? 0)), M = G("overview"), A = G(!1), D = G("");
    function z(k) {
      const I = vr(k);
      return I === "ok" ? "success" : I === "error" ? "danger" : "info";
    }
    function R() {
      n.answerRoute && ap.navigate(n.answerRoute);
    }
    async function J() {
      if (!A.value) {
        A.value = !0, D.value = "";
        try {
          Kr(K3(n.run.run_id), await ab(n.workflowId, n.run.run_id));
        } catch {
          D.value = "Couldn’t download the run details. Try again.", i("read-failed");
        } finally {
          A.value = !1;
        }
      }
    }
    return (k, I) => (w(), C("aside", vP, [
      V(f(ye), {
        class: "wf-panel-close",
        text: "",
        rounded: "",
        severity: "secondary",
        title: "Close inspector",
        "aria-label": "Close inspector",
        onClick: I[0] || (I[0] = (x) => i("close"))
      }, {
        default: ae(() => [
          V(f(se), {
            icon: "tabler:x",
            "aria-hidden": "true"
          })
        ]),
        _: 1
      }),
      v("div", gP, [
        V(f(se), {
          icon: "tabler:history",
          "aria-hidden": "true"
        }),
        I[7] || (I[7] = v("span", { class: "wf-panel-hdr-kind" }, "Viewing run", -1))
      ]),
      v("p", mP, [
        V(f($t), {
          class: "wf-run-status-tag",
          severity: z(f(Wo)(e.run)),
          value: f(ao)(f(Wo)(e.run))
        }, null, 8, ["severity", "value"]),
        V(f($t), {
          class: "wf-run-version-tag",
          severity: T.value.kind === "published" ? "secondary" : "warn",
          value: T.value.label,
          title: T.value.title
        }, null, 8, ["severity", "value", "title"]),
        v("span", null, [
          me(" Run " + j(f(gr)(e.run.run_id)) + " · started " + j(f(Gt)(e.run.started_at)), 1),
          e.run.finished_at ? (w(), C("span", yP, " · finished " + j(f(Gt)(e.run.finished_at)), 1)) : Y("", !0),
          I[8] || (I[8] = me(". Read-only — nothing here can be edited.", -1))
        ])
      ]),
      v("div", wP, [
        V(f(ye), {
          severity: "secondary",
          outlined: "",
          onClick: I[1] || (I[1] = (x) => i("rerun"))
        }, {
          default: ae(() => [
            V(f(se), {
              icon: "tabler:refresh",
              "aria-hidden": "true"
            }),
            I[9] || (I[9] = v("span", null, "Re-run with same input", -1))
          ]),
          _: 1
        }),
        V(f(ye), {
          severity: "secondary",
          outlined: "",
          onClick: I[2] || (I[2] = (x) => i("exit-run"))
        }, {
          default: ae(() => [
            V(f(se), {
              icon: "tabler:pencil",
              "aria-hidden": "true"
            }),
            I[10] || (I[10] = v("span", null, "Back to editing", -1))
          ]),
          _: 1
        })
      ]),
      v("div", bP, [
        V(f(ye), {
          severity: "secondary",
          outlined: "",
          disabled: A.value,
          loading: A.value,
          onClick: J
        }, {
          default: ae(() => [
            A.value ? Y("", !0) : (w(), ue(f(se), {
              key: 0,
              icon: "tabler:download",
              "aria-hidden": "true"
            })),
            I[11] || (I[11] = v("span", null, "Download run details", -1))
          ]),
          _: 1
        }, 8, ["disabled", "loading"])
      ]),
      D.value ? (w(), ue(f(Xe), {
        key: 0,
        severity: "error",
        closable: !1
      }, {
        default: ae(() => [
          me(j(D.value), 1)
        ]),
        _: 1
      })) : Y("", !0),
      V(f(gb), {
        value: M.value,
        "onUpdate:value": I[3] || (I[3] = (x) => M.value = x),
        class: "wf-run-tabs"
      }, {
        default: ae(() => [
          V(f(vb), { "aria-label": "Run inspector sections" }, {
            default: ae(() => [
              V(f(fc), { value: "overview" }, {
                default: ae(() => [...I[12] || (I[12] = [
                  me("Overview", -1)
                ])]),
                _: 1
              }),
              V(f(fc), { value: "timeline" }, {
                default: ae(() => [...I[13] || (I[13] = [
                  me("Timeline", -1)
                ])]),
                _: 1
              })
            ]),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["value"]),
      M.value === "timeline" ? (w(), ue(hP, {
        key: 1,
        "workflow-id": e.workflowId,
        "run-id": e.run.run_id,
        "node-headers": e.nodeHeaders,
        onSelectNode: I[4] || (I[4] = (x) => i("select-node", x)),
        onReadFailed: I[5] || (I[5] = (x) => i("read-failed"))
      }, null, 8, ["workflow-id", "run-id", "node-headers"])) : e.node ? (w(), C(de, { key: 3 }, [
        v("div", _P, j(y.value), 1),
        e.nodeStatus ? (w(), C("p", $P, [
          V(f($t), {
            class: "wf-run-status-tag",
            severity: z(e.nodeStatus),
            value: f(ao)(e.nodeStatus)
          }, null, 8, ["severity", "value"]),
          E.value ? (w(), C("span", EP, [
            V(f(se), {
              icon: "tabler:clock",
              "aria-hidden": "true"
            }),
            me(j(E.value), 1)
          ])) : Y("", !0)
        ])) : Y("", !0),
        e.nodeStatus === "awaiting" && e.answerRoute ? (w(), C("div", xP, [
          V(f(ye), {
            size: "small",
            onClick: R
          }, {
            default: ae(() => [
              V(f(se), {
                icon: "tabler:inbox",
                "aria-hidden": "true"
              }),
              I[14] || (I[14] = v("span", null, "Answer in Inbox", -1))
            ]),
            _: 1
          })
        ])) : Y("", !0),
        o.value ? (w(), C("div", SP, [
          V(f(xt), {
            class: "wf-status-spinner",
            "stroke-width": "4",
            "aria-label": "Loading step data"
          }),
          I[15] || (I[15] = v("span", null, "Loading this step’s data…", -1))
        ])) : s.value ? (w(), ue(f(Xe), {
          key: 3,
          severity: "error",
          closable: !1
        }, {
          default: ae(() => [
            me(j(s.value), 1)
          ]),
          _: 1
        })) : r.value ? (w(), C(de, { key: 4 }, [
          r.value.error ? (w(), C("div", CP, [
            v("div", NP, [
              V(f(se), {
                icon: "tabler:alert-triangle",
                "aria-hidden": "true"
              }),
              v("span", null, j(r.value.error.message), 1)
            ]),
            r.value.error.code ? (w(), C("span", IP, j(r.value.error.code), 1)) : Y("", !0),
            r.value.error.hasDetail ? r.value.error.detail != null ? (w(), ue(Eo, {
              key: 2,
              value: r.value.error.detail,
              label: "Error detail",
              icon: "tabler:alert-triangle",
              open: !1
            }, null, 8, ["value"])) : Y("", !0) : (w(), C("p", MP, "No further detail was recorded for this failure. Re-run with the same input to try again, or open the step to adjust it."))
          ])) : Y("", !0),
          _.value ? (w(), C("div", TP, [
            v("div", OP, [
              v("strong", null, j(e.pinnedOutput ? "Test output pinned" : "Pin test output"), 1),
              v("small", null, j(e.pinnedOutput ? "Saved locally for inspecting this step while editing. Test runs still execute every step." : "Save this output locally to inspect while editing downstream steps."), 1)
            ]),
            v("button", {
              type: "button",
              class: _e(["wf-pin-btn", e.pinnedOutput && "is-pinned"]),
              onClick: I[6] || (I[6] = (x) => i("toggle-pin", e.node.id, S.value))
            }, [
              V(f(se), {
                icon: e.pinnedOutput ? "tabler:pin-filled" : "tabler:pin",
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              v("span", null, j(e.pinnedOutput ? "Pinned" : "Pin data"), 1)
            ], 2)
          ])) : Y("", !0),
          N.value ? (w(), ue(f(Xe), {
            key: 2,
            severity: "info",
            closable: !1
          }, {
            default: ae(() => [
              I[16] || (I[16] = me("Step data is no longer available", -1)),
              e.run.step_data_retention_days != null ? (w(), C("span", AP, ". Step data is kept for " + j(e.run.step_data_retention_days) + " days.", 1)) : Y("", !0)
            ]),
            _: 1
          })) : Y("", !0),
          r.value.input != null ? (w(), ue(Eo, {
            key: 3,
            value: r.value.input,
            label: "Input",
            icon: "tabler:login-2"
          }, null, 8, ["value"])) : Y("", !0),
          _.value ? (w(), ue(Eo, {
            key: 4,
            value: S.value,
            label: "Output",
            icon: "tabler:logout-2"
          }, null, 8, ["value"])) : Y("", !0),
          r.value.agentActions.length ? (w(), C("section", RP, [
            v("div", DP, [
              V(f(se), {
                icon: "tabler:robot",
                "aria-hidden": "true"
              }),
              I[17] || (I[17] = v("span", null, "Agent trace", -1))
            ]),
            (w(!0), C(de, null, Te(r.value.agentActions, (x, P) => (w(), C("div", {
              key: P,
              class: "wf-run-trace-item"
            }, [
              v("p", PP, j(x.toolCalls.length ? `Called ${x.toolCalls.length} tool${x.toolCalls.length === 1 ? "" : "s"}` : "No tools were called — the model answered directly."), 1),
              x.toolCalls.length ? (w(), C(de, { key: 0 }, [
                v("ul", LP, [
                  (w(!0), C(de, null, Te(x.toolCalls, (L, U) => (w(), C("li", { key: U }, [
                    v("strong", null, j(h(L)), 1),
                    p(L) && p(L) !== h(L) ? (w(), C("span", BP, " · " + j(p(L)), 1)) : Y("", !0),
                    d(L) ? (w(), C("code", VP, j(d(L)), 1)) : Y("", !0)
                  ]))), 128))
                ]),
                V(Eo, {
                  value: x.toolCalls,
                  label: "Tool call details",
                  icon: "tabler:tool",
                  open: !1
                }, null, 8, ["value"])
              ], 64)) : Y("", !0),
              V(Eo, {
                value: x.raw,
                label: "Generation",
                icon: "tabler:sparkles",
                open: !1
              }, null, 8, ["value"])
            ]))), 128))
          ])) : Y("", !0),
          !$.value && !N.value ? (w(), C("p", FP, "This step recorded no input or output in this run.")) : Y("", !0)
        ], 64)) : Y("", !0)
      ], 64)) : (w(), C("p", kP, "Click a step on the canvas to see what it received and produced in this run."))
    ]));
  }
}), zP = {
  key: 0,
  class: "wf-runs-loading"
}, HP = {
  key: 2,
  class: "wf-sim-note"
}, UP = {
  key: 3,
  class: "wf-runs-body"
}, qP = { class: "wf-runs-summary" }, WP = { class: "wf-runs-count" }, jP = {
  key: 0,
  class: "wf-runs-tallies"
}, GP = {
  key: 0,
  class: "wf-runs-tally wf-runs-tally--error"
}, YP = {
  key: 1,
  class: "wf-runs-tally wf-runs-tally--pending"
}, XP = { class: "wf-runs-list" }, KP = { class: "wf-runs-status-cell" }, ZP = { class: "wf-runs-meta" }, JP = ["title"], QP = { class: "wf-runs-sub" }, e4 = ["title"], t4 = {
  key: 0,
  class: "wf-runs-dot",
  "aria-hidden": "true"
}, n4 = {
  key: 1,
  class: "wf-runs-origin"
}, o4 = ["title"], i4 = {
  class: "wf-runs-duration",
  title: "Duration"
}, r4 = { class: "wf-runs-ver-cell" }, s4 = /* @__PURE__ */ Ce({
  __name: "RunsPanel",
  props: {
    rows: {},
    loading: { type: Boolean },
    error: {}
  },
  emits: ["select", "close"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = W(() => eb(n.rows).map((l) => ({
      row: l,
      status: Wo(l),
      ver: Lo(l.flow_ref?.version ?? 0),
      cause: Fl(l),
      origin: tb(l),
      duration: l.started_at && l.finished_at ? zl(Date.parse(l.finished_at) - Date.parse(l.started_at)) : "—"
    }))), r = W(() => {
      const l = o.value.length;
      let c = 0, u = 0;
      for (const d of o.value)
        vr(d.status) === "error" ? c += 1 : d.status.toLowerCase() === "waiting" && (u += 1);
      return { total: l, failed: c, waiting: u };
    });
    function s(l) {
      const c = vr(l);
      return c === "ok" ? "success" : c === "error" ? "danger" : "info";
    }
    function a(l) {
      l || i("close");
    }
    return (l, c) => (w(), ue(f(Ut), {
      visible: !0,
      modal: "",
      "dismissable-mask": "",
      header: "Runs",
      class: "wf-sim-pop wf-runs-pop",
      "onUpdate:visible": a
    }, {
      default: ae(() => [
        e.loading ? (w(), C("div", zP, [
          V(f(xt), {
            class: "wf-status-spinner",
            "stroke-width": "4",
            "aria-label": "Loading runs"
          }),
          c[0] || (c[0] = v("span", null, "Loading runs…", -1))
        ])) : e.error ? (w(), ue(f(Xe), {
          key: 1,
          severity: "error",
          closable: !1
        }, {
          default: ae(() => [
            me(j(e.error), 1)
          ]),
          _: 1
        })) : o.value.length ? (w(), C("div", UP, [
          v("div", qP, [
            v("span", WP, j(r.value.total) + " " + j(r.value.total === 1 ? "run" : "runs") + " · newest first", 1),
            r.value.failed || r.value.waiting ? (w(), C("span", jP, [
              r.value.failed ? (w(), C("span", GP, j(r.value.failed) + " failed", 1)) : Y("", !0),
              r.value.waiting ? (w(), C("span", YP, j(r.value.waiting) + " waiting", 1)) : Y("", !0)
            ])) : Y("", !0)
          ]),
          c[1] || (c[1] = v("div", {
            class: "wf-runs-colhead",
            "aria-hidden": "true"
          }, [
            v("span", null, "Status"),
            v("span", null, "Run"),
            v("span", { class: "wf-runs-colhead-right" }, "Duration"),
            v("span", { class: "wf-runs-colhead-right" }, "Version"),
            v("span")
          ], -1)),
          v("div", XP, [
            (w(!0), C(de, null, Te(o.value, ({ row: u, status: d, ver: h, cause: p, origin: g, duration: b }) => (w(), ue(f(ye), {
              key: u.run_id,
              text: "",
              class: "wf-runs-row",
              onClick: (y) => i("select", u)
            }, {
              default: ae(() => [
                v("span", KP, [
                  V(f($t), {
                    class: "wf-run-status-tag",
                    severity: s(d),
                    value: f(ao)(d)
                  }, null, 8, ["severity", "value"])
                ]),
                v("span", ZP, [
                  v("span", {
                    class: "wf-runs-time",
                    title: u.started_at || u.finished_at || ""
                  }, "Started " + j(f(Gt)(u.started_at || u.finished_at)), 9, JP),
                  v("span", QP, [
                    v("span", {
                      class: "wf-runs-id",
                      title: u.run_id
                    }, j(f(gr)(u.run_id)), 9, e4),
                    g ? (w(), C("span", t4, "·")) : Y("", !0),
                    g ? (w(), C("span", n4, j(g), 1)) : Y("", !0)
                  ]),
                  p ? (w(), C("span", {
                    key: 0,
                    class: "wf-runs-cause",
                    title: p
                  }, j(p), 9, o4)) : Y("", !0)
                ]),
                v("span", i4, j(b), 1),
                v("span", r4, [
                  V(f($t), {
                    class: "wf-run-version-tag",
                    severity: h.kind === "published" ? "secondary" : "warn",
                    value: h.label,
                    title: h.title
                  }, null, 8, ["severity", "value", "title"])
                ]),
                V(f(se), {
                  icon: "tabler:chevron-right",
                  class: "wf-runs-go",
                  "aria-hidden": "true"
                })
              ]),
              _: 2
            }, 1032, ["onClick"]))), 128))
          ])
        ])) : (w(), C("p", HP, "No runs yet. Choose “Run with an input”, or publish and trigger this Workflow, to see runs here."))
      ]),
      _: 1
    }));
  }
});
function a4(e, t) {
  return t == null ? !1 : e > t;
}
function ja(e, t) {
  return t ?? e.length;
}
function l4(e) {
  const t = e?.input_keys ?? [], n = e?.output_keys ?? [], i = e?.error_keys ?? [], o = ja(t, e?.input_count), r = ja(n, e?.output_count), s = ja(i, e?.error_count);
  return {
    input: t,
    output: n,
    error: i,
    inputCount: o,
    outputCount: r,
    errorCount: s,
    empty: o === 0 && r === 0 && s === 0
  };
}
function Ga(e, t) {
  return e.length ? e.join(", ") : t > 0 ? `${t} field${t === 1 ? "" : "s"}` : "none";
}
function u4(e) {
  return `Restore v${e} as a new unpublished draft. This never changes version history.`;
}
function c4(e, t) {
  if (!e) return t;
  for (const o of ["title", "name", "label"])
    if (typeof e[o] == "string" && e[o]) return e[o];
  const n = typeof e.source_id == "string" ? e.source_id : "", i = typeof e.target_id == "string" ? e.target_id : "";
  return n && i ? `${n} → ${i}` : t;
}
function d4(e) {
  return e.map((t) => ({ id: t.id, name: c4(t.after || t.before, t.id) }));
}
function f4(e) {
  if (typeof e == "string" && e) return e;
  if (!e || typeof e != "object" || Array.isArray(e)) return "Input or result changed.";
  const t = e, n = typeof t.field == "string" ? t.field : typeof t.key == "string" ? t.key : "Input or result", i = typeof t.type == "string" ? t.type : typeof t.kind == "string" ? t.kind : "changed";
  return `${n}: ${i}`;
}
function p4(e) {
  const t = e.graph;
  return e.interface.changes.length > 0 || Object.values(t.nodes).some((n) => n.length > 0) || Object.values(t.edges).some((n) => n.length > 0);
}
const h4 = {
  key: 0,
  class: "wf-runs-loading"
}, v4 = {
  key: 0,
  class: "wf-sim-note"
}, g4 = { key: 0 }, m4 = { key: 1 }, y4 = { class: "wf-vers-list" }, w4 = { class: "wf-vers-meta" }, b4 = { class: "wf-vers-when" }, k4 = {
  key: 0,
  class: "wf-vers-current"
}, _4 = { class: "wf-vers-who" }, $4 = {
  key: 0,
  class: "wf-vers-detail"
}, E4 = {
  key: 0,
  class: "wf-runs-loading"
}, x4 = { class: "wf-vers-detail-h" }, S4 = { class: "wf-vers-detail-title" }, C4 = {
  key: 0,
  class: "wf-sim-note"
}, N4 = {
  key: 1,
  class: "wf-vers-io"
}, I4 = { class: "wf-vers-io-row" }, M4 = { class: "wf-vers-io-row" }, T4 = { class: "wf-vers-io-row" }, O4 = { class: "wf-vers-actions" }, A4 = {
  key: 0,
  class: "wf-vers-compare"
}, R4 = {
  key: 3,
  class: "wf-vers-diff",
  "aria-label": "Changes between versions"
}, D4 = { class: "wf-vers-detail-h" }, P4 = { class: "wf-vers-detail-title" }, L4 = {
  key: 0,
  class: "wf-panel-hint"
}, B4 = /* @__PURE__ */ Ce({
  __name: "VersionHistoryPanel",
  props: {
    workflowId: {},
    definitionEditSeq: {}
  },
  emits: ["close", "restore"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = G(!1), r = G(""), s = G([]), a = G(null), l = G(null), c = G(!1), u = G(""), d = G(null), h = G(null), p = G(!1), g = G(""), b = G(!1), y = G(""), E = wp();
    async function S() {
      o.value = !0, r.value = "";
      try {
        s.value = await bp(n.workflowId), s.value.length && $(s.value[0].version);
      } catch (I) {
        r.value = We(I, "Couldn’t load version history.");
      } finally {
        o.value = !1;
      }
    }
    async function $(I) {
      a.value = I, l.value = null, u.value = "", h.value = null, g.value = "", c.value = !0;
      try {
        const x = await kp(n.workflowId, I);
        if (a.value !== I) return;
        l.value = x;
      } catch (x) {
        u.value = We(x, "Couldn’t load this version.");
      } finally {
        a.value === I && (c.value = !1);
      }
    }
    je(S), Ne(() => n.workflowId, () => {
      a.value = null, l.value = null, S();
    });
    const m = W(() => s.value[0] ?? null), N = W(() => a4(n.definitionEditSeq, m.value?.def_seq)), _ = W(() => l.value ? l4(l.value.interface) : null), T = W(() => {
      const I = s.value.findIndex((x) => x.version === a.value);
      return I >= 0 ? s.value[I + 1]?.version ?? null : null;
    }), M = W(() => d.value || T.value), A = W(() => s.value.filter((I) => I.version !== a.value)), D = W(() => [
      { label: "previous version", value: null },
      ...A.value.map((I) => ({ label: `v${I.version}`, value: I.version }))
    ]);
    async function z() {
      if (!(a.value == null || M.value == null || p.value)) {
        p.value = !0, g.value = "", h.value = null;
        try {
          const I = Math.min(a.value, M.value), x = Math.max(a.value, M.value);
          h.value = await db(n.workflowId, I, x);
        } catch (I) {
          g.value = We(I, "Couldn’t load this version diff.");
        } finally {
          p.value = !1;
        }
      }
    }
    async function R() {
      if (!(a.value == null || b.value)) {
        b.value = !0, y.value = "";
        try {
          i("restore", await fb(n.workflowId, a.value));
        } catch (I) {
          y.value = We(I, "Couldn’t restore this version as a new draft.");
        } finally {
          b.value = !1;
        }
      }
    }
    function J() {
      if (a.value == null || b.value) return;
      const I = {
        group: "version-restore",
        header: "Restore as new draft",
        message: u4(a.value),
        rejectLabel: "Cancel",
        rejectProps: { severity: "secondary", outlined: !0 },
        acceptLabel: "Create new draft",
        accept: () => {
          R();
        }
      };
      E.require(I);
    }
    function k(I) {
      I || i("close");
    }
    return (I, x) => (w(), C(de, null, [
      V(f(_p), { group: "version-restore" }),
      V(f(Ut), {
        visible: !0,
        modal: "",
        "dismissable-mask": "",
        header: "Version history",
        class: "wf-sim-pop wf-vers-pop",
        "onUpdate:visible": k
      }, {
        default: ae(() => [
          o.value ? (w(), C("div", h4, [
            V(f(xt), {
              class: "wf-status-spinner",
              "stroke-width": "4",
              "aria-label": "Loading versions"
            }),
            x[1] || (x[1] = v("span", null, "Loading versions…", -1))
          ])) : r.value ? (w(), ue(f(Xe), {
            key: 1,
            severity: "error",
            closable: !1
          }, {
            default: ae(() => [
              me(j(r.value), 1)
            ]),
            _: 1
          })) : (w(), C(de, { key: 2 }, [
            s.value.length ? (w(), C(de, { key: 1 }, [
              v("p", {
                class: _e(["wf-vers-draft", N.value ? "is-pending" : "is-clean"]),
                role: "status"
              }, [
                V(f(se), {
                  icon: N.value ? "tabler:pencil" : "tabler:circle-check",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                N.value ? (w(), C("span", g4, "Draft has unpublished edits since v" + j(m.value?.version) + ".", 1)) : (w(), C("span", m4, "Draft matches v" + j(m.value?.version) + " — nothing to publish.", 1))
              ], 2),
              v("div", y4, [
                (w(!0), C(de, null, Te(s.value, (P, L) => (w(), ue(f(ye), {
                  key: P.version,
                  class: _e(["wf-vers-row", P.version === a.value && "is-selected"]),
                  text: "",
                  severity: "secondary",
                  onClick: (U) => $(P.version)
                }, {
                  default: ae(() => [
                    V(f($t), {
                      class: "wf-version-tag",
                      severity: "secondary",
                      value: `v${P.version}`
                    }, null, 8, ["value"]),
                    v("span", w4, [
                      v("span", b4, [
                        me(j(f(Gt)(P.created_at)), 1),
                        L === 0 ? (w(), C("span", k4, "Current")) : Y("", !0)
                      ]),
                      v("span", _4, j(P.created_by || "Unknown"), 1)
                    ]),
                    V(f(se), {
                      icon: "tabler:chevron-right",
                      class: "wf-runs-go",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 2
                }, 1032, ["class", "onClick"]))), 128))
              ]),
              a.value != null ? (w(), C("section", $4, [
                c.value ? (w(), C("div", E4, [
                  V(f(xt), {
                    class: "wf-status-spinner",
                    "stroke-width": "4",
                    "aria-label": `Loading version ${a.value}`
                  }, null, 8, ["aria-label"]),
                  v("span", null, "Loading v" + j(a.value) + "…", 1)
                ])) : u.value ? (w(), ue(f(Xe), {
                  key: 1,
                  severity: "error",
                  closable: !1
                }, {
                  default: ae(() => [
                    me(j(u.value), 1)
                  ]),
                  _: 1
                })) : l.value && _.value ? (w(), C(de, { key: 2 }, [
                  v("div", x4, [
                    v("span", S4, "v" + j(l.value.version) + " inputs and results", 1),
                    x[2] || (x[2] = v("span", { class: "wf-vers-detail-note" }, "Read-only", -1))
                  ]),
                  _.value.empty ? (w(), C("p", C4, "This version does not define expected input, a result, or error details.")) : (w(), C("dl", N4, [
                    v("div", I4, [
                      x[3] || (x[3] = v("dt", null, "In", -1)),
                      v("dd", null, j(f(Ga)(_.value.input, _.value.inputCount)), 1)
                    ]),
                    v("div", M4, [
                      x[4] || (x[4] = v("dt", null, "Out", -1)),
                      v("dd", null, j(f(Ga)(_.value.output, _.value.outputCount)), 1)
                    ]),
                    v("div", T4, [
                      x[5] || (x[5] = v("dt", null, "Error", -1)),
                      v("dd", null, j(f(Ga)(_.value.error, _.value.errorCount)), 1)
                    ])
                  ])),
                  v("div", O4, [
                    A.value.length ? (w(), C("label", A4, [
                      x[6] || (x[6] = me("Compare with ", -1)),
                      V(f(zt), {
                        modelValue: d.value,
                        "onUpdate:modelValue": x[0] || (x[0] = (P) => d.value = P),
                        options: D.value,
                        "option-label": "label",
                        "option-value": "value",
                        "aria-label": "Compare with version"
                      }, null, 8, ["modelValue", "options"])
                    ])) : Y("", !0),
                    V(f(ye), {
                      severity: "secondary",
                      outlined: "",
                      disabled: !M.value || p.value,
                      loading: p.value,
                      onClick: z
                    }, {
                      default: ae(() => [
                        p.value ? Y("", !0) : (w(), ue(f(se), {
                          key: 0,
                          icon: "tabler:git-compare",
                          "aria-hidden": "true"
                        })),
                        x[7] || (x[7] = v("span", null, "Compare", -1))
                      ]),
                      _: 1
                    }, 8, ["disabled", "loading"]),
                    V(f(ye), {
                      disabled: b.value,
                      loading: b.value,
                      onClick: J
                    }, {
                      default: ae(() => [
                        b.value ? Y("", !0) : (w(), ue(f(se), {
                          key: 0,
                          icon: "tabler:history-up",
                          "aria-hidden": "true"
                        })),
                        x[8] || (x[8] = v("span", null, "Restore as new draft", -1))
                      ]),
                      _: 1
                    }, 8, ["disabled", "loading"])
                  ]),
                  y.value ? (w(), ue(f(Xe), {
                    key: 2,
                    severity: "error",
                    closable: !1
                  }, {
                    default: ae(() => [
                      me(j(y.value), 1)
                    ]),
                    _: 1
                  })) : Y("", !0),
                  h.value ? (w(), C("section", R4, [
                    v("div", D4, [
                      v("span", P4, "Changes from v" + j(h.value.from_version) + " to v" + j(h.value.to_version), 1),
                      x[9] || (x[9] = v("span", { class: "wf-vers-detail-note" }, "Read-only", -1))
                    ]),
                    f(p4)(h.value) ? (w(), C(de, { key: 1 }, [
                      h.value.interface.changes.length ? (w(), ue(f(Xe), {
                        key: 0,
                        class: "wf-vers-compat",
                        severity: "warn",
                        closable: !1
                      }, {
                        default: ae(() => [
                          V(f(se), {
                            icon: "tabler:alert-triangle",
                            "aria-hidden": "true"
                          }),
                          v("div", null, [
                            x[10] || (x[10] = v("strong", null, "Expected input or result changed", -1)),
                            (w(!0), C(de, null, Te(h.value.interface.changes, (P, L) => (w(), C("span", { key: L }, j(f(f4)(P)), 1))), 128))
                          ])
                        ]),
                        _: 1
                      })) : Y("", !0),
                      (w(!0), C(de, null, Te([{ label: "Steps added", rows: h.value.graph.nodes.added }, { label: "Steps removed", rows: h.value.graph.nodes.removed }, { label: "Steps changed", rows: h.value.graph.nodes.changed }, { label: "Connections added", rows: h.value.graph.edges.added }, { label: "Connections removed", rows: h.value.graph.edges.removed }, { label: "Connections changed", rows: h.value.graph.edges.changed }], (P) => Vt((w(), C("div", {
                        key: P.label,
                        class: "wf-vers-diff-group"
                      }, [
                        v("strong", null, j(P.label), 1),
                        (w(!0), C(de, null, Te(f(d4)(P.rows), (L) => (w(), C("span", {
                          key: L.id
                        }, j(L.name), 1))), 128))
                      ])), [
                        [Mo, P.rows.length]
                      ])), 128))
                    ], 64)) : (w(), C("p", L4, "No input, result, step, or connection changes were recorded."))
                  ])) : Y("", !0)
                ], 64)) : Y("", !0)
              ])) : Y("", !0)
            ], 64)) : (w(), C("p", v4, " No versions published yet. Publish to save the current Workflow as v1; you can keep editing it as a draft. "))
          ], 64))
        ]),
        _: 1
      })
    ], 64));
  }
}), V4 = { class: "wf-sim-hint" }, F4 = {
  key: 1,
  class: "wf-runs-loading",
  role: "status"
}, z4 = { class: "wf-sim-field" }, H4 = {
  key: 1,
  class: "wf-published-run-launcher"
}, U4 = /* @__PURE__ */ Ce({
  __name: "PublishedRunPanel",
  props: {
    workflowId: {},
    publishedVersion: {}
  },
  emits: ["close"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = G(null), r = G({}), s = G(!0), a = G(!1), l = G("");
    let c = 0;
    const u = W(() => JSON.stringify({
      kind: "workflow",
      flow_ref: { kind: "flow", id: n.workflowId, version: n.publishedVersion },
      input: r.value
    }));
    async function d() {
      const p = ++c;
      a.value = !1, l.value = "", r.value = {}, s.value = !0;
      try {
        if (!n.workflowId || !Number.isInteger(n.publishedVersion) || n.publishedVersion < 1)
          throw new Error("Publish this Workflow before running a published version");
        const g = await kp(n.workflowId, n.publishedVersion);
        if (p !== c) return;
        if (g.version !== n.publishedVersion)
          throw new Error("Published version does not match the request");
        o.value = g.input_schema, a.value = !0;
      } catch (g) {
        p === c && (l.value = mb(g, "Could not read the published Workflow"));
      }
    }
    function h(p) {
      p || i("close");
    }
    return Ne(() => [n.workflowId, n.publishedVersion], () => {
      d();
    }, { immediate: !0 }), rt(() => {
      c += 1;
    }), (p, g) => (w(), ue(f(Ut), {
      visible: !0,
      modal: "",
      "dismissable-mask": "",
      header: "Run published Workflow",
      class: "wf-sim-pop wf-published-run-dialog",
      "onUpdate:visible": h
    }, {
      footer: ae(() => [
        V(f(ye), {
          label: "Close",
          severity: "secondary",
          text: "",
          onClick: g[2] || (g[2] = (b) => i("close"))
        })
      ]),
      default: ae(() => [
        v("p", V4, " Run published version " + j(e.publishedVersion) + " with the selected account. Follow its progress in Past runs. ", 1),
        l.value ? (w(), ue(f(Xe), {
          key: 0,
          class: "wf-sim-err",
          severity: "error",
          closable: !1
        }, {
          default: ae(() => [
            me(j(l.value), 1)
          ]),
          _: 1
        })) : a.value ? (w(), C(de, { key: 2 }, [
          v("div", z4, [
            g[4] || (g[4] = v("span", { class: "wf-sim-label" }, "Input", -1)),
            V(ql, {
              mode: "value",
              schema: o.value,
              "model-value": r.value,
              "reset-key": f(c),
              rows: 5,
              "onUpdate:modelValue": g[0] || (g[0] = (b) => r.value = b),
              onValid: g[1] || (g[1] = (b) => s.value = b)
            }, null, 8, ["schema", "model-value", "reset-key"])
          ]),
          s.value ? Y("", !0) : (w(), ue(f(Xe), {
            key: 0,
            class: "wf-sim-err",
            severity: "error",
            closable: !1
          }, {
            default: ae(() => [...g[5] || (g[5] = [
              me(" Fix the input before queuing a run. ", -1)
            ])]),
            _: 1
          })),
          s.value ? (w(), C("div", H4, [
            V(tr, {
              tag: "wc-manual-task-launcher",
              attrs: { target: u.value, parent: e.workflowId, title: "Published Workflow run" }
            }, null, 8, ["attrs"])
          ])) : Y("", !0)
        ], 64)) : (w(), C("div", F4, [
          V(f(xt), {
            class: "wf-status-spinner",
            "stroke-width": "4",
            "aria-label": "Loading published input"
          }),
          g[3] || (g[3] = v("span", null, "Loading published input…", -1))
        ]))
      ]),
      _: 1
    }));
  }
}), q4 = { class: "wf-trigger-description" }, W4 = { class: "wf-trigger-body" }, j4 = {
  key: 2,
  class: "wf-trigger-loading"
}, G4 = /* @__PURE__ */ Ce({
  __name: "AddTriggerPanel",
  props: {
    workflowId: {},
    publishedVersion: {}
  },
  emits: ["close"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = W(() => HT(n.workflowId, n.publishedVersion)), r = G(!1), s = G("");
    je(async () => {
      try {
        await jr(o.value.tag, { timeoutMs: 8e3 }), r.value = !0;
      } catch {
        s.value = "Couldn’t load the triggers. Try again from Automations.";
      }
    });
    function a(l) {
      l || i("close");
    }
    return (l, c) => (w(), ue(f(Ut), {
      visible: !0,
      modal: "",
      "dismissable-mask": "",
      header: f(FT),
      class: "wf-trigger-modal",
      "onUpdate:visible": a
    }, {
      default: ae(() => [
        v("p", q4, j(f(zT)), 1),
        v("div", W4, [
          r.value ? (w(), ue(kn(o.value.tag), Ho({ key: 0 }, o.value.attrs, {
            onClose: c[0] || (c[0] = (u) => i("close"))
          }), null, 16)) : s.value ? (w(), ue(f(Xe), {
            key: 1,
            class: "wf-setup-error",
            severity: "error",
            closable: !1
          }, {
            default: ae(() => [
              me(j(s.value), 1)
            ]),
            _: 1
          })) : (w(), C("div", j4, [
            V(f(xt), {
              class: "wf-status-spinner",
              "stroke-width": "4",
              "aria-label": "Loading triggers"
            }),
            c[1] || (c[1] = v("span", null, "Loading triggers…", -1))
          ]))
        ])
      ]),
      _: 1
    }, 8, ["header"]));
  }
}), Y4 = {
  key: 0,
  class: "wf-callpick-selected"
}, X4 = { class: "wf-callpick-selected-top" }, K4 = { class: "wf-callpick-badges" }, Z4 = { class: "wf-callpick-io" }, J4 = { class: "wf-callpick-ico" }, Q4 = { class: "wf-callpick-main" }, e8 = { class: "wf-callpick-title" }, t8 = { class: "wf-callpick-meta" }, n8 = { key: 0 }, o8 = { key: 1 }, i8 = { class: "wf-callpick-schema" }, r8 = ["title"], s8 = /* @__PURE__ */ Ce({
  __name: "FlowPicker",
  props: {
    workflowId: {},
    selectedId: {},
    upstreamSchema: {}
  },
  emits: ["select"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = G(!1), r = G(""), s = G([]);
    async function a() {
      o.value = !0, r.value = "";
      try {
        const y = await Ll({ filter: "published" });
        s.value = y.map((E) => Uw(E, {}, [], n.workflowId)).filter((E) => E.callable && !!E.published_version);
      } catch (y) {
        r.value = y instanceof Error ? y.message : "Could not load Workflows.";
      } finally {
        o.value = !1;
      }
    }
    je(a), Ne(() => n.workflowId, a);
    function l(y, E) {
      return y.title.toLowerCase().includes(E) || y.trigger_label.toLowerCase().includes(E) || y.id.toLowerCase().includes(E);
    }
    const c = W(() => s.value.find((y) => y.id === n.selectedId) || null);
    function u(y) {
      return yu(n.upstreamSchema, y.input_schema);
    }
    function d(y) {
      const E = u(y).status;
      return E === "error" ? "tabler:alert-triangle" : E === "ok" ? "tabler:circle-check" : "tabler:circle-dashed";
    }
    function h(y) {
      const E = u(y);
      return E.status === "error" ? E.message || "Needs mapping" : E.status === "ok" ? "Input matches" : "Input unknown";
    }
    function p(y) {
      return [y.id === n.selectedId && "is-selected", y.is_current && "is-current"];
    }
    function g(y) {
      return y.is_current;
    }
    function b(y) {
      return y.id === n.selectedId;
    }
    return (y, E) => (w(), ue(Hw, {
      rows: s.value,
      loading: o.value,
      error: r.value,
      matches: l,
      placeholder: "Search published Workflows",
      "empty-message": "No published Workflows available.",
      "root-class": "wf-callpick",
      "search-class": "wf-callpick-search",
      "note-class": "wf-panel-note",
      "error-class": "wf-field-err",
      "list-class": "wf-callpick-list",
      "row-class": "wf-callpick-row",
      "row-extra-class": p,
      "is-disabled": g,
      "is-emphasized": b,
      "empty-class": "wf-palette-empty",
      onSelect: E[0] || (E[0] = (S) => i("select", S))
    }, {
      "before-list": ae(() => [
        c.value ? (w(), C("div", Y4, [
          v("div", X4, [
            V(f(se), {
              icon: "tabler:route",
              "aria-hidden": "true"
            }),
            v("span", null, j(c.value.title), 1)
          ]),
          v("div", K4, [
            V(f($t), {
              class: "wf-callpick-badge",
              severity: "success",
              value: `Published v${c.value.published_version}`
            }, null, 8, ["value"]),
            c.value.has_draft_changes ? (w(), ue(f($t), {
              key: 0,
              class: "wf-callpick-badge",
              severity: "warn",
              value: "Draft changes"
            })) : Y("", !0)
          ]),
          v("div", Z4, [
            v("span", null, [
              E[1] || (E[1] = v("strong", null, "In", -1)),
              me(j(c.value.input_summary), 1)
            ]),
            v("span", null, [
              E[2] || (E[2] = v("strong", null, "Child out", -1)),
              me(j(c.value.output_summary), 1)
            ]),
            E[3] || (E[3] = v("span", null, [
              v("strong", null, "Step out"),
              me("Run details")
            ], -1))
          ])
        ])) : Y("", !0)
      ]),
      row: ae(({ item: S }) => [
        v("span", J4, [
          V(f(se), {
            icon: "tabler:route",
            "aria-hidden": "true"
          })
        ]),
        v("span", Q4, [
          v("span", e8, j(S.title), 1),
          v("span", t8, [
            S.is_current ? (w(), C("span", n8, "Current")) : Y("", !0),
            v("span", null, "v" + j(S.published_version), 1),
            S.has_draft_changes ? (w(), C("span", o8, "Draft")) : Y("", !0)
          ]),
          v("span", i8, [
            v("span", null, [
              E[4] || (E[4] = v("strong", null, "In", -1)),
              me(j(S.input_summary), 1)
            ]),
            v("span", null, [
              E[5] || (E[5] = v("strong", null, "Out", -1)),
              me(j(S.output_summary), 1)
            ])
          ])
        ]),
        v("span", {
          class: _e(["wf-callpick-compat", `is-${u(S).status}`]),
          title: h(S)
        }, [
          V(f(se), {
            icon: d(S),
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ], 10, r8)
      ]),
      _: 1
    }, 8, ["rows", "loading", "error"]));
  }
}), a8 = {
  class: "wf-retries",
  "aria-label": "Retries"
}, l8 = { class: "wf-retry-heading" }, u8 = { class: "wf-panel-hint" }, c8 = { class: "wf-retry-field" }, d8 = { class: "wf-panel-hint" }, f8 = ["for"], p8 = { class: "wf-panel-hint" }, h8 = { class: "wf-retry-field" }, v8 = { class: "wf-panel-hint" }, g8 = { class: "wf-retry-field" }, m8 = { class: "wf-panel-hint" }, y8 = { class: "wf-retry-heading" }, w8 = ["for"], b8 = {
  key: 0,
  class: "wf-panel-hint",
  role: "alert"
}, k8 = { class: "wf-panel-hint" }, _8 = /* @__PURE__ */ Ce({
  __name: "RetryPolicyPanel",
  props: {
    node: {},
    execution: {}
  },
  emits: ["update-node"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = W(() => n.node.retry_policy || n.execution.retry_policy || void 0), r = W(() => n.execution.retry_policy || void 0), s = W(() => o.value?.maximum_attempts === 0), a = W(() => s.value && !h(n.node.schedule_to_close_timeout || n.execution.schedule_to_close_timeout).trim()), l = ["NotFound", "AlreadyExists", "Invalid", "PermissionDenied", "Unavailable", "Internal", "Canceled", "Conflict", "Timeout", "RateLimited"], c = [
      { field: "initial_interval", label: "Initial interval", default: "1s" },
      { field: "maximum_interval", label: "Maximum interval", default: "100 × initial interval" }
    ], u = [
      { field: "start_to_close_timeout", label: "Per-attempt timeout" },
      { field: "schedule_to_close_timeout", label: "Total window" }
    ];
    function d(g, b) {
      const y = { ...o.value, [g]: b };
      b === void 0 && delete y[g], i("update-node", { retry_policy: y });
    }
    function h(g) {
      return typeof g == "number" ? `${g}ms` : String(g ?? "");
    }
    function p(g) {
      return g.target.value.trim();
    }
    return (g, b) => (w(), C("section", a8, [
      v("div", l8, [
        b[5] || (b[5] = v("h3", { class: "wf-panel-label" }, "Retries", -1)),
        e.node.retry_policy ? (w(), ue(f(ye), {
          key: 1,
          label: "Reset",
          "aria-label": "Reset retry policy",
          size: "small",
          text: "",
          onClick: b[1] || (b[1] = (y) => i("update-node", { retry_policy: !1 }))
        })) : (w(), ue(f(ye), {
          key: 0,
          label: "Override",
          "aria-label": "Override retry policy",
          size: "small",
          text: "",
          onClick: b[0] || (b[0] = (y) => i("update-node", { retry_policy: { ...r.value } }))
        }))
      ]),
      v("p", u8, j(o.value ? "Maximum attempts includes the first attempt and defaults to 3. A zero attempt limit requires a total window." : "One attempt. Override the retry policy to retry failed attempts."), 1),
      o.value ? (w(), C(de, { key: 0 }, [
        v("div", c8, [
          b[6] || (b[6] = v("label", {
            class: "wf-retry-label",
            for: "wf-retry-attempts"
          }, "Maximum attempts", -1)),
          V(f(jo), {
            "input-id": "wf-retry-attempts",
            class: "wf-input",
            "input-class": "wf-input",
            "model-value": o.value.maximum_attempts ?? 3,
            "aria-label": "Maximum attempts",
            "use-grouping": !1,
            min: 0,
            max: Number.MAX_SAFE_INTEGER,
            "max-fraction-digits": 0,
            "onUpdate:modelValue": b[2] || (b[2] = (y) => d("maximum_attempts", y ?? void 0))
          }, null, 8, ["model-value", "max"]),
          v("p", d8, "Block default: " + j(r.value ? r.value.maximum_attempts ?? 3 : "one attempt"), 1)
        ]),
        (w(), C(de, null, Te(c, (y) => v("div", {
          key: y.field,
          class: "wf-retry-field"
        }, [
          v("label", {
            class: "wf-retry-label",
            for: `wf-retry-${y.field}`
          }, j(y.label), 9, f8),
          V(f(ct), {
            id: `wf-retry-${y.field}`,
            class: "wf-input",
            "model-value": h(o.value[y.field]),
            "aria-label": y.label,
            placeholder: y.default,
            onChange: (E) => d(y.field, p(E) || void 0)
          }, null, 8, ["id", "model-value", "aria-label", "placeholder", "onChange"]),
          v("p", p8, "Block default: " + j(h(r.value?.[y.field]) || (r.value ? y.default : "no policy")), 1)
        ])), 64)),
        v("div", h8, [
          b[7] || (b[7] = v("label", {
            class: "wf-retry-label",
            for: "wf-retry-backoff"
          }, "Backoff coefficient", -1)),
          V(f(jo), {
            "input-id": "wf-retry-backoff",
            class: "wf-input",
            "input-class": "wf-input",
            "model-value": o.value.backoff_coefficient ?? 2,
            "aria-label": "Backoff coefficient",
            min: 1,
            "max-fraction-digits": 6,
            "use-grouping": !1,
            "onUpdate:modelValue": b[3] || (b[3] = (y) => d("backoff_coefficient", y ?? void 0))
          }, null, 8, ["model-value"]),
          v("p", v8, "Block default: " + j(r.value ? r.value.backoff_coefficient ?? 2 : "no policy"), 1)
        ]),
        v("div", g8, [
          b[8] || (b[8] = v("span", {
            id: "wf-retry-kinds-label",
            class: "wf-retry-label"
          }, "Non-retryable error kinds", -1)),
          V(f(mr), {
            class: "wf-retry-kinds",
            "model-value": o.value.non_retryable_error_types || [],
            options: l,
            multiple: "",
            "aria-labelledby": "wf-retry-kinds-label",
            "onUpdate:modelValue": b[4] || (b[4] = (y) => d("non_retryable_error_types", y ?? []))
          }, null, 8, ["model-value"]),
          v("p", m8, "Block default: " + j(r.value?.non_retryable_error_types?.join(", ") || "none"), 1)
        ])
      ], 64)) : Y("", !0),
      (w(), C(de, null, Te(u, (y) => v("div", {
        key: y.field,
        class: "wf-retry-field"
      }, [
        v("div", y8, [
          v("label", {
            class: "wf-retry-label",
            for: `wf-retry-${y.field}`
          }, j(y.label), 9, w8),
          e.node[y.field] !== void 0 && e.node[y.field] !== !1 ? (w(), ue(f(ye), {
            key: 0,
            label: "Reset",
            "aria-label": `Reset ${y.label.toLowerCase()}`,
            text: "",
            size: "small",
            onClick: (E) => i("update-node", { [y.field]: !1 })
          }, null, 8, ["aria-label", "onClick"])) : Y("", !0)
        ]),
        V(f(ct), {
          id: `wf-retry-${y.field}`,
          class: "wf-input",
          "model-value": h(e.node[y.field] || e.execution[y.field]),
          "aria-label": y.label,
          "aria-required": y.field === "schedule_to_close_timeout" && s.value,
          invalid: y.field === "schedule_to_close_timeout" && a.value,
          placeholder: "No timeout",
          onChange: (E) => i("update-node", { [y.field]: p(E) || !1 })
        }, null, 8, ["id", "model-value", "aria-label", "aria-required", "invalid", "onChange"]),
        y.field === "schedule_to_close_timeout" && a.value ? (w(), C("p", b8, "A zero attempt limit requires a positive total window.")) : Y("", !0),
        v("p", k8, "Block default: " + j(h(e.execution[y.field]) || "no timeout") + ". Use durations such as 500ms or 30s.", 1)
      ])), 64))
    ]));
  }
}), $8 = "Checked after every pass. Reference result (the last pass’s output), state or iteration — a bare name reads from state.", E8 = "Safety cap. If the condition still holds after this many passes, the step fails with MAX_ITERATIONS_EXCEEDED — wire its Failed port to recover instead of ending the run. 0 uses the default (8).", x8 = "Runs the same steps once per item of a list. Wire those steps from the “each item” port; the collected results continue from “all results”. How many run at the same time is the batch size below.", S8 = "How many items run at the same time. Default 8.", C8 = "Attempts every item and keeps going when one fails. The output is one entry per item, each carrying its result or its error { code, message }.", N8 = "Stops at the first item that fails — that failure becomes this step’s failure (route it with the Failed port). The output is the results array in source order.", I8 = "Runs the selected Workflow and waits for it to finish. Its result continues from the Finished port; if it fails, the Failed port carries { code, message }.";
function M8(e) {
  const t = e && typeof e == "object" && !Array.isArray(e) ? e : {};
  return typeof t.predicate == "string" ? t.predicate : "";
}
function T8(e, t) {
  return { ...e && typeof e == "object" && !Array.isArray(e) ? e : {}, predicate: t.trim() };
}
function O8(e) {
  return "config" in e;
}
const Ji = "The assistant couldn’t draft these settings.";
async function A8(e) {
  let t;
  try {
    t = (await vo.post(`/api/v1/workflows/${encodeURIComponent(e.workflowId)}/assist/config`, {
      intent: e.intent,
      node_id: e.nodeId,
      ...e.upstreamSchema ? { upstream_schema: e.upstreamSchema } : {}
    }, { timeout: 105e3 })).data;
  } catch (i) {
    const o = i?.response?.data;
    return o && typeof o == "object" && (typeof o.message == "string" || typeof o.code == "string") ? { error: eo(o, Ji) } : gp(i) === 404 ? { error: pc, unavailable: !0 } : o ? { error: eo(o, Ji) } : { error: i instanceof Error && i.message ? i.message : Ji };
  }
  if (!t || typeof t != "object") return { error: pc, unavailable: !0 };
  const n = t;
  return n.success === !1 ? { error: eo(n, Ji) } : !n.config || typeof n.config != "object" || Array.isArray(n.config) ? { error: "The assistant returned no settings." } : {
    config: n.config,
    notes: typeof n.notes == "string" && n.notes.trim() ? n.notes.trim() : void 0,
    ...n.config_schema && typeof n.config_schema == "object" && !Array.isArray(n.config_schema) ? { configSchema: n.config_schema } : {}
  };
}
const R8 = {
  class: "wf-config-assist",
  "aria-label": "Describe this step"
}, D8 = ["for"], P8 = { class: "wf-config-assist__compose" }, L8 = {
  key: 1,
  class: "wf-config-assist__preview",
  role: "region",
  "aria-label": "Drafted settings"
}, B8 = { class: "wf-config-assist__preview-head" }, V8 = {
  key: 0,
  class: "wf-config-assist__notes"
}, F8 = { class: "wf-config-assist__changes" }, z8 = {
  key: 0,
  class: "wf-config-assist__before"
}, H8 = { class: "wf-config-assist__after" }, U8 = { class: "wf-config-assist__actions" }, Ya = "This step changed while the draft was being prepared. Review the current settings and draft again.", yg = /* @__PURE__ */ Ce({
  __name: "ConfigAssist",
  props: {
    workflowId: {},
    resetKey: {},
    configSchema: {},
    currentConfig: {},
    upstreamSchema: {}
  },
  emits: ["accept", "undo"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = G(""), r = G(!1), s = G(""), a = G(""), l = G(null), c = G(null), u = G(null), d = G(!1);
    let h = 0, p = "";
    function g(I) {
      const x = /* @__PURE__ */ new WeakSet();
      function P(L, U) {
        if (U > 20) return "[max-depth]";
        if (!L || typeof L != "object") return L;
        if (x.has(L)) return "[cycle]";
        if (x.add(L), Array.isArray(L)) {
          const Q = L.map((le) => P(le, U + 1));
          return x.delete(L), Q;
        }
        const te = {};
        for (const Q of Object.keys(L).sort())
          te[Q] = P(L[Q], U + 1);
        return x.delete(L), te;
      }
      try {
        return JSON.stringify(P(I, 0));
      } catch {
        return "[unserializable]";
      }
    }
    const b = W(() => g([
      n.workflowId,
      n.resetKey,
      n.configSchema || {}
    ])), y = W(() => c.value || n.configSchema || {}), E = W(() => g(n.currentConfig)), S = W(() => g([
      n.workflowId,
      n.resetKey,
      n.configSchema,
      n.currentConfig
    ]));
    function $() {
      const I = r.value || l.value !== null;
      h += 1, p = "", o.value = "", r.value = !1, s.value = I ? Ya : "", a.value = "", l.value = null, c.value = null, u.value = null, d.value = !1;
    }
    Ne(b, $, { flush: "sync" }), Ne(E, (I) => {
      if (p && I === p) {
        p = "";
        return;
      }
      const x = r.value || l.value !== null;
      h += 1, r.value = !1, l.value = null, a.value = "", u.value = null, d.value = !1, x && (s.value = Ya);
    }, { flush: "sync" }), rt(() => {
      h += 1;
    });
    function m(I, x) {
      return g(I) === g(x);
    }
    function N(I) {
      const x = y.value.properties;
      if (x && typeof x == "object" && !Array.isArray(x)) {
        const P = x[I];
        if (P && typeof P == "object" && !Array.isArray(P)) {
          const L = P.title;
          if (typeof L == "string" && L.trim()) return L.trim();
        }
      }
      return I.replace(/_/g, " ").replace(/^./, (P) => P.toUpperCase());
    }
    function _(I) {
      if (I === void 0) return "Not set";
      if (typeof I == "string") return I || "Empty";
      if (Array.isArray(I)) return `${I.length} item${I.length === 1 ? "" : "s"}`;
      if (I && typeof I == "object") {
        const x = I, P = x.properties && typeof x.properties == "object" && !Array.isArray(x.properties) ? Object.keys(x.properties) : [];
        if (x.type === "object" || P.length) {
          const L = Array.isArray(x.required) ? x.required.length : 0;
          return `${P.length} field${P.length === 1 ? "" : "s"}${L ? ` · ${L} required` : ""}`;
        }
        try {
          return JSON.stringify(x, null, 2);
        } catch {
          return "Settings";
        }
      }
      try {
        return JSON.stringify(I);
      } catch {
        return String(I);
      }
    }
    const T = W(() => Array.from(/* @__PURE__ */ new Set([
      ...Object.keys(n.currentConfig),
      ...Object.keys(l.value || {})
    ])).sort().map((I) => ({
      key: I,
      label: N(I),
      before: n.currentConfig[I],
      after: l.value?.[I],
      changed: !m(n.currentConfig[I], l.value?.[I])
    })));
    function M(I, x = 0) {
      if (!I || typeof I != "object" || Array.isArray(I) || x > 12) return x > 12;
      const P = I;
      if (P.picker != null || P.class != null) return !0;
      const L = P.properties;
      return L && typeof L == "object" && !Array.isArray(L) && Object.values(L).some((U) => M(U, x + 1)) || M(P.items, x + 1) ? !0 : M(P.additionalProperties, x + 1);
    }
    function A(I, x, P) {
      const L = P && typeof P == "object" && !Array.isArray(P) ? P : {};
      if (!(L.type === "object" || !!L.properties && typeof L.properties == "object" && !Array.isArray(L.properties)) || !I || typeof I != "object" || Array.isArray(I) || !x || typeof x != "object" || Array.isArray(x)) return x;
      const te = L.properties && typeof L.properties == "object" && !Array.isArray(L.properties) ? L.properties : {}, Q = { ...I };
      for (const [le, Z] of Object.entries(x)) {
        const ie = te[le] ?? (L.additionalProperties && typeof L.additionalProperties == "object" ? L.additionalProperties : void 0);
        Q[le] = A(Q[le], Z, ie);
      }
      return Q;
    }
    function D(I) {
      const x = y.value.properties, P = x && typeof x == "object" && !Array.isArray(x) ? x : {};
      if (!Object.keys(P).length) return { ...n.currentConfig, ...I };
      const L = {};
      for (const [U, te] of Object.entries(I)) {
        const Q = P[U], le = Q && typeof Q == "object" && !Array.isArray(Q) ? Q : {};
        M(le) || (L[U] = te);
      }
      return A(n.currentConfig, L, y.value);
    }
    async function z() {
      const I = o.value.trim();
      if (!I || r.value) return;
      r.value = !0;
      const x = ++h, P = S.value;
      s.value = "", d.value = !1;
      const L = await A8({
        workflowId: n.workflowId,
        nodeId: n.resetKey,
        intent: I,
        ...n.upstreamSchema ? { upstreamSchema: n.upstreamSchema } : {}
      });
      if (x === h) {
        if (P !== S.value) {
          r.value = !1, l.value = null, a.value = "", s.value = Ya;
          return;
        }
        if (r.value = !1, !O8(L)) {
          s.value = L.error, l.value = null, a.value = "";
          return;
        }
        L.configSchema && (c.value = L.configSchema), l.value = D(L.config), a.value = L.notes || "";
      }
    }
    function R() {
      l.value = null, a.value = "", s.value = "";
    }
    function J() {
      if (!l.value) return;
      u.value = { ...n.currentConfig };
      const I = { ...l.value };
      p = g(I), i("accept", I), l.value = null, a.value = "", d.value = !0;
    }
    function k() {
      if (!u.value) return;
      const I = { ...u.value };
      p = g(I), i("undo", I), u.value = null, d.value = !1;
    }
    return (I, x) => (w(), C("section", R8, [
      v("label", {
        class: "wf-config-assist__label",
        for: `wf-config-intent-${e.resetKey}`
      }, "Describe this step", 8, D8),
      v("div", P8, [
        V(f(Hl), {
          id: `wf-config-intent-${e.resetKey}`,
          modelValue: o.value,
          "onUpdate:modelValue": x[0] || (x[0] = (P) => o.value = P),
          class: "wf-textarea",
          rows: "2",
          placeholder: "Explain how this step should behave…",
          onKeydown: [
            nt(Re(z, ["meta", "prevent"]), ["enter"]),
            nt(Re(z, ["ctrl", "prevent"]), ["enter"])
          ]
        }, null, 8, ["id", "modelValue", "onKeydown"]),
        V(f(ye), {
          class: "wf-config-assist__draft",
          disabled: !o.value.trim() || r.value,
          loading: r.value,
          onClick: z
        }, {
          default: ae(() => [
            r.value ? Y("", !0) : (w(), ue(f(se), {
              key: 0,
              icon: "tabler:sparkles",
              "aria-hidden": "true"
            })),
            v("span", null, j(r.value ? "Drafting…" : "Draft with AI"), 1)
          ]),
          _: 1
        }, 8, ["disabled", "loading"])
      ]),
      s.value ? (w(), ue(f(Xe), {
        key: 0,
        class: "wf-config-assist__error",
        severity: "error",
        closable: !1
      }, {
        default: ae(() => [
          me(j(s.value), 1)
        ]),
        _: 1
      })) : Y("", !0),
      l.value ? (w(), C("div", L8, [
        v("div", B8, [
          x[1] || (x[1] = v("strong", null, "Review drafted settings", -1)),
          v("span", null, j(T.value.filter((P) => P.changed).length) + " changed", 1)
        ]),
        a.value ? (w(), C("p", V8, j(a.value), 1)) : Y("", !0),
        v("dl", F8, [
          (w(!0), C(de, null, Te(T.value, (P) => (w(), C("div", {
            key: P.key,
            class: _e({ "is-unchanged": !P.changed })
          }, [
            v("dt", null, j(P.label), 1),
            v("dd", null, [
              P.changed ? (w(), C("span", z8, j(_(P.before)), 1)) : Y("", !0),
              v("span", H8, j(_(P.after)), 1)
            ])
          ], 2))), 128))
        ]),
        v("div", U8, [
          V(f(ye), {
            class: "wf-config-assist__accept",
            onClick: J
          }, {
            default: ae(() => [...x[2] || (x[2] = [
              me("Accept", -1)
            ])]),
            _: 1
          }),
          V(f(ye), {
            severity: "secondary",
            text: "",
            onClick: R
          }, {
            default: ae(() => [...x[3] || (x[3] = [
              me("Cancel", -1)
            ])]),
            _: 1
          })
        ])
      ])) : d.value ? (w(), ue(f(Xe), {
        key: 2,
        class: "wf-config-assist__applied",
        severity: "success",
        closable: !1
      }, {
        default: ae(() => [
          x[5] || (x[5] = v("span", null, "Draft applied. You can edit every field below.", -1)),
          V(f(ye), {
            severity: "secondary",
            outlined: "",
            onClick: k
          }, {
            default: ae(() => [...x[4] || (x[4] = [
              me("Undo", -1)
            ])]),
            _: 1
          })
        ]),
        _: 1
      })) : Y("", !0)
    ]));
  }
});
function Qi(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function q8(e) {
  const t = Array.isArray(e.type) ? e.type.find((n) => n !== "null") : e.type;
  return t === "string" || t === "number" || t === "integer" || t === "boolean" || t === "array" ? t === "integer" ? "number" : t : "unknown";
}
function wg(e, t = !1) {
  const n = [];
  function i(o, r = "", s = 0) {
    if (s > 10) return;
    const a = Qi(o), l = Qi(a.properties);
    for (const [c, u] of Object.entries(l)) {
      const d = Qi(u), h = r ? `${r}.${c}` : c, p = q8(d), g = typeof d.title == "string" && d.title.trim() ? d.title.trim() : c.replace(/_/g, " ");
      p === "array" ? t && n.push({ path: h, label: g, type: p }) : p === "unknown" && Object.keys(Qi(d.properties)).length ? i(d, h, s + 1) : t || n.push({ path: h, label: g, type: p });
    }
  }
  return i(e), n;
}
function qf(e) {
  return e === "boolean" ? [
    { value: "truthy", label: "is true" },
    { value: "falsy", label: "is false" }
  ] : e === "number" ? [
    { value: "eq", label: "equals" },
    { value: "neq", label: "does not equal" },
    { value: "gt", label: "is greater than" },
    { value: "gte", label: "is at least" },
    { value: "lt", label: "is less than" },
    { value: "lte", label: "is at most" }
  ] : [{ value: "eq", label: "equals" }, { value: "neq", label: "does not equal" }];
}
function W8(e) {
  return `'${e.replace(/\\/g, "\\\\").replace(/'/g, "\\'")}'`;
}
function j8(e, t, n = "output") {
  const i = e.field.trim();
  if (!i) return "";
  const o = `${n}.${i}`;
  if (e.operator === "truthy") return `${o} == true`;
  if (e.operator === "falsy") return `${o} == false`;
  const r = { eq: "==", neq: "!=", gt: ">", gte: ">=", lt: "<", lte: "<=" }[e.operator];
  if (!r) return "";
  const s = e.value.trim();
  if (!s) return "";
  const a = t === "number" && Number.isFinite(Number(s)) ? String(Number(s)) : W8(s);
  return `${o} ${r} ${a}`;
}
function G8(e, t = "output") {
  const n = t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), i = e.trim().match(new RegExp(`^${n}\\.([A-Za-z_][\\w.]*)\\s*(==|!=|>=|<=|>|<)\\s*(.+)$`));
  if (!i) return null;
  const [, o, r, s] = i;
  if ((r === "==" || r === "!=") && (s === "true" || s === "false"))
    return { field: o, operator: s === "true" === (r === "==") ? "truthy" : "falsy", value: "" };
  const a = { "==": "eq", "!=": "neq", ">": "gt", ">=": "gte", "<": "lt", "<=": "lte" }[r];
  if (!a) return null;
  let l = s.trim();
  return (l.startsWith("'") && l.endsWith("'") || l.startsWith('"') && l.endsWith('"')) && (l = l.slice(1, -1)), { field: o, operator: a, value: l };
}
const Y8 = ["aria-label"], X8 = {
  key: 0,
  class: "wf-predicate-row"
}, K8 = { key: 0 }, Z8 = {
  key: 1,
  class: "wf-panel-hint wf-panel-hint--warn"
}, J8 = { class: "wf-predicate-advanced" }, Wf = /* @__PURE__ */ Ce({
  __name: "PredicateComposer",
  props: {
    modelValue: {},
    schema: {},
    root: { default: "output" },
    label: { default: "Condition" },
    compact: { type: Boolean, default: !1 }
  },
  emits: ["update:modelValue"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = W(() => wg(n.schema)), r = G({ field: "", operator: "eq", value: "" }), s = G(!0), a = G("");
    let l = !1;
    const c = W(() => o.value.find((m) => m.path === r.value.field)), u = W(() => qf(c.value?.type || "unknown")), d = W(() => r.value.operator !== "truthy" && r.value.operator !== "falsy"), h = W(() => c.value?.type === "number" ? "number" : "text"), p = W(() => {
      const m = Number(r.value.value);
      return r.value.value.trim() !== "" && Number.isFinite(m) ? m : null;
    });
    function g(m) {
      a.value = m || "";
      const N = G8(m || "", n.root);
      N && o.value.some((_) => _.path === N.field) ? (r.value = N, s.value = !0) : (r.value = { field: "", operator: "eq", value: "" }, s.value = !m);
    }
    Ne(() => [n.modelValue, n.root, n.schema], () => {
      if (l) {
        l = !1;
        return;
      }
      g(n.modelValue);
    }, { immediate: !0, deep: !0 });
    function b(m) {
      l = !0, a.value = m, i("update:modelValue", m);
    }
    function y() {
      const m = j8(r.value, c.value?.type || "unknown", n.root);
      b(m);
    }
    function E(m) {
      r.value.value = m == null ? "" : String(m), y();
    }
    function S(m) {
      r.value.field = m || "";
      const N = qf(c.value?.type || "unknown").map((_) => _.value);
      N.includes(r.value.operator) || (r.value.operator = N[0] || "eq"), r.value.value = "", y();
    }
    function $(m) {
      m && (r.value.operator = m, y());
    }
    return (m, N) => (w(), C("section", {
      class: _e(["wf-predicate", { "is-compact": e.compact }]),
      "aria-label": e.label
    }, [
      o.value.length ? (w(), C("div", X8, [
        v("label", null, [
          N[4] || (N[4] = v("span", null, "Field", -1)),
          V(f(zt), {
            "model-value": r.value.field || null,
            options: o.value,
            "option-label": "label",
            "option-value": "path",
            placeholder: "Choose a field…",
            "aria-label": "Condition field",
            "onUpdate:modelValue": S
          }, null, 8, ["model-value", "options"])
        ]),
        v("label", null, [
          N[5] || (N[5] = v("span", null, "Check", -1)),
          V(f(zt), {
            "model-value": r.value.operator,
            options: u.value,
            "option-label": "label",
            "option-value": "value",
            disabled: !r.value.field,
            "aria-label": "Condition operator",
            "onUpdate:modelValue": $
          }, null, 8, ["model-value", "options", "disabled"])
        ]),
        d.value ? (w(), C("label", K8, [
          N[6] || (N[6] = v("span", null, "Value", -1)),
          h.value === "number" ? (w(), ue(f(jo), {
            key: 0,
            "model-value": p.value,
            disabled: !r.value.field,
            "use-grouping": !1,
            "aria-label": "Condition value",
            placeholder: "Enter a value",
            "onUpdate:modelValue": E
          }, null, 8, ["model-value", "disabled"])) : (w(), ue(f(ct), {
            key: 1,
            modelValue: r.value.value,
            "onUpdate:modelValue": N[0] || (N[0] = (_) => r.value.value = _),
            disabled: !r.value.field,
            "aria-label": "Condition value",
            placeholder: "Enter a value",
            onChange: y
          }, null, 8, ["modelValue", "disabled"]))
        ])) : Y("", !0)
      ])) : (w(), C("p", Z8, "Connect a step with declared output fields to build this visually.")),
      V(f(yb), {
        collapsed: s.value,
        "onUpdate:collapsed": N[3] || (N[3] = (_) => s.value = _),
        class: "wf-predicate-disclosure",
        header: "Advanced expression",
        toggleable: ""
      }, {
        default: ae(() => [
          v("div", J8, [
            V(f(ct), {
              modelValue: a.value,
              "onUpdate:modelValue": N[1] || (N[1] = (_) => a.value = _),
              class: "wf-input wf-mono",
              "aria-label": "Condition expression",
              placeholder: "output.status == 'ready'",
              onChange: N[2] || (N[2] = (_) => b(a.value.trim()))
            }, null, 8, ["modelValue"]),
            N[7] || (N[7] = v("p", { class: "wf-panel-hint" }, "Use expr-lang only when the visual controls cannot express the rule.", -1))
          ])
        ]),
        _: 1
      }, 8, ["collapsed"])
    ], 10, Y8));
  }
}), Q8 = { class: "wf-panel-hint" }, eL = { class: "wf-panel-hint" }, tL = { class: "wf-panel-hint" }, nL = { class: "wf-panel-hint" }, oL = { class: "wf-panel-hint" }, iL = { class: "wf-panel-hint" }, rL = {
  key: 0,
  class: "wf-panel-hint wf-panel-hint--warn"
}, sL = /* @__PURE__ */ Ce({
  __name: "LogicNodePanel",
  props: {
    workflowId: {},
    node: {},
    upstreamSchema: {},
    combineBranchConflict: {}
  },
  emits: ["update-node"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = W(() => n.node?.config || {}), r = G("");
    Ne(() => n.node?.id, () => {
      n.node?.kind === "branch" && (r.value = M8(o.value));
    }, { immediate: !0 });
    function s() {
      i("update-node", { config: T8(o.value, r.value) });
    }
    function a(I) {
      r.value = I, s();
    }
    function l(I) {
      a(typeof I.predicate == "string" ? I.predicate : "");
    }
    const c = G(""), u = G(0);
    Ne(() => n.node?.id, () => {
      c.value = String(o.value.continue_condition || "");
      const I = Number(o.value.max_iterations);
      u.value = Number.isFinite(I) && I > 0 ? I : 0;
    }, { immediate: !0 });
    function d() {
      const I = { ...o.value, continue_condition: c.value.trim() };
      u.value > 0 ? I.max_iterations = Math.round(u.value) : delete I.max_iterations, i("update-node", { config: I });
    }
    function h(I) {
      const x = Number(I);
      u.value = Number.isFinite(x) ? x : 0, d();
    }
    function p(I) {
      c.value = I, d();
    }
    const g = G(""), b = G(8), y = G(!1), E = W(() => wg(n.upstreamSchema, !0)), S = [
      { label: "Stop — fail this step at the first failed item", value: !1 },
      { label: "Continue — attempt every item, collect each result or error", value: !0 }
    ];
    Ne(() => n.node?.id, () => {
      if (!Uo(n.node?.kind)) return;
      const I = e2(n.node?.kind, o.value);
      g.value = I.sourceKey, b.value = I.batchSize, y.value = I.continueOnError;
    }, { immediate: !0 });
    function $() {
      i("update-node", t2(o.value, {
        sourceKey: g.value,
        batchSize: b.value,
        continueOnError: y.value
      }));
    }
    function m(I) {
      g.value = I || "", $();
    }
    function N(I) {
      y.value = I, $();
    }
    function _(I) {
      const x = Number(I);
      b.value = Math.max(1, Math.round(Number.isFinite(x) ? x : 1)), $();
    }
    const T = G("wait_all"), M = G("object"), A = [
      { label: "Wait for all — every incoming path must finish first", value: "wait_all" },
      { label: "First wins — continue as soon as one path arrives", value: "first_wins" }
    ], D = [
      { label: "Object — merge each path’s output by key", value: "object" },
      { label: "Array — collect each path’s output as a list", value: "array" }
    ];
    Ne(() => n.node?.id, () => {
      si(n.node?.kind) && (T.value = YC(n.node?.kind, o.value), M.value = XC(o.value));
    }, { immediate: !0 });
    const z = W(
      () => T.value === "wait_all" && n.combineBranchConflict ? JC(n.combineBranchConflict) : ""
    );
    function R() {
      i("update-node", KC(o.value, T.value, M.value));
    }
    function J(I) {
      I && (T.value = I, R());
    }
    function k(I) {
      I && (M.value = I, R());
    }
    return (I, x) => e.node.kind === "branch" ? (w(), C(de, { key: 0 }, [
      x[1] || (x[1] = v("p", { class: "wf-panel-hint" }, [
        me("Set the condition, then connect "),
        v("strong", null, "True"),
        me(" and "),
        v("strong", null, "False"),
        me(" to the steps that should run. Exactly one path runs.")
      ], -1)),
      x[2] || (x[2] = v("div", { class: "wf-panel-label" }, "Condition", -1)),
      V(Wf, {
        "model-value": r.value,
        schema: e.upstreamSchema,
        "onUpdate:modelValue": a
      }, null, 8, ["model-value", "schema"]),
      V(yg, {
        "workflow-id": e.workflowId,
        "reset-key": e.node.id,
        "current-config": { predicate: r.value },
        "upstream-schema": e.upstreamSchema,
        onAccept: l,
        onUndo: l
      }, null, 8, ["workflow-id", "reset-key", "current-config", "upstream-schema"]),
      x[3] || (x[3] = v("div", {
        class: "wf-branch-outcomes",
        "aria-label": "Condition outcomes"
      }, [
        v("p", null, [
          v("strong", null, "True"),
          v("span", null, "runs when the condition matches")
        ]),
        v("p", null, [
          v("strong", null, "False"),
          v("span", null, "runs when it does not")
        ])
      ], -1))
    ], 64)) : e.node.kind === "cycle" ? (w(), C(de, { key: 1 }, [
      x[4] || (x[4] = v("p", { class: "wf-panel-hint" }, [
        me("Use it when one step needs to run more than once — retrying a bounded operation or working through repeated passes — until the condition below stops holding. Wire the repeated steps from the "),
        v("strong", null, "each pass"),
        me(" port; the "),
        v("strong", null, "when done"),
        me(" port continues after the loop.")
      ], -1)),
      x[5] || (x[5] = v("div", { class: "wf-panel-label" }, "Repeat while", -1)),
      V(Wf, {
        "model-value": c.value,
        schema: e.upstreamSchema,
        root: "input",
        label: "Repeat while",
        "onUpdate:modelValue": p
      }, null, 8, ["model-value", "schema"]),
      v("p", Q8, j(f($8)), 1),
      x[6] || (x[6] = v("div", { class: "wf-panel-label" }, "Max iterations", -1)),
      V(f(jo), {
        "model-value": u.value,
        min: 0,
        "use-grouping": !1,
        class: "wf-input",
        placeholder: "8",
        "aria-label": "Max iterations",
        "onUpdate:modelValue": h
      }, null, 8, ["model-value"]),
      v("p", eL, j(f(E8)), 1)
    ], 64)) : f(Uo)(e.node.kind) ? (w(), C(de, { key: 2 }, [
      v("p", tL, j(f(x8)), 1),
      x[7] || (x[7] = v("div", { class: "wf-panel-label" }, "Items to iterate", -1)),
      E.value.length ? (w(), ue(f(zt), {
        key: 0,
        "model-value": g.value || null,
        options: E.value,
        "option-label": "label",
        "option-value": "path",
        class: "wf-input",
        placeholder: "Choose an array field…",
        "aria-label": "Items to iterate",
        "onUpdate:modelValue": m
      }, null, 8, ["model-value", "options"])) : (w(), ue(f(ct), {
        key: 1,
        modelValue: g.value,
        "onUpdate:modelValue": x[0] || (x[0] = (P) => g.value = P),
        class: "wf-input wf-mono",
        placeholder: "items",
        "aria-label": "Source array key",
        onChange: $
      }, null, 8, ["modelValue"])),
      x[8] || (x[8] = v("p", { class: "wf-panel-hint" }, "The upstream field holding the array to fan out over — one run of the body per item.", -1)),
      x[9] || (x[9] = v("div", { class: "wf-panel-label" }, "Batch size", -1)),
      V(f(jo), {
        "model-value": b.value,
        min: 1,
        "use-grouping": !1,
        class: "wf-input",
        "aria-label": "Batch size",
        "onUpdate:modelValue": _
      }, null, 8, ["model-value"]),
      v("p", nL, j(f(S8)), 1),
      x[10] || (x[10] = v("div", { class: "wf-panel-label" }, "If an item fails", -1)),
      V(f(zt), {
        "model-value": y.value,
        options: S,
        "option-label": "label",
        "option-value": "value",
        class: "wf-input",
        "aria-label": "If an item fails",
        "onUpdate:modelValue": N
      }, null, 8, ["model-value"]),
      v("p", oL, j(y.value ? f(C8) : f(N8)), 1)
    ], 64)) : f(si)(e.node.kind) ? (w(), C(de, { key: 3 }, [
      x[11] || (x[11] = v("p", { class: "wf-panel-hint" }, "Use it to bring several paths back into one. Choose below whether it waits for every path to finish or continues on the first to arrive.", -1)),
      x[12] || (x[12] = v("div", { class: "wf-panel-label" }, "When to continue", -1)),
      V(f(zt), {
        "model-value": T.value,
        options: A,
        "option-label": "label",
        "option-value": "value",
        class: "wf-input",
        "aria-label": "When to continue",
        "onUpdate:modelValue": J
      }, null, 8, ["model-value"]),
      v("p", iL, j(T.value === "wait_all" ? "Waits for every incoming path to finish, then continues once. Use it when parallel work must all complete before the next step." : "Continues the moment the first path arrives, without waiting for the rest. Use it to bring Condition paths back together, where only one ever runs."), 1),
      z.value ? (w(), C("p", rL, [
        V(f(se), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        me(" " + j(z.value), 1)
      ])) : Y("", !0),
      x[13] || (x[13] = v("div", { class: "wf-panel-label" }, "Combine as", -1)),
      V(f(zt), {
        "model-value": M.value,
        options: D,
        "option-label": "label",
        "option-value": "value",
        class: "wf-input",
        "aria-label": "Combine as",
        "onUpdate:modelValue": k
      }, null, 8, ["model-value"]),
      x[14] || (x[14] = v("p", { class: "wf-panel-hint" }, "How the arriving outputs are shaped before they continue.", -1))
    ], 64)) : Y("", !0);
  }
}), aL = { class: "fm-top" }, lL = {
  key: 0,
  class: "fm-note"
}, uL = {
  key: 1,
  class: "fm-err"
}, cL = {
  key: 2,
  class: "fm-armbar"
}, dL = {
  key: 3,
  class: "fm-contract-missing"
}, fL = {
  key: 4,
  class: "fm-empty fm-no-mapping"
}, pL = {
  key: 5,
  class: "fm-cols"
}, hL = {
  class: "fm-col fm-col--src",
  "aria-label": "Source fields"
}, vL = { class: "fm-col-hd" }, gL = { class: "fm-pills" }, mL = ["aria-expanded", "aria-label", "onClick"], yL = {
  key: 1,
  class: "fm-twist-sp",
  "aria-hidden": "true"
}, wL = ["title", "onClick", "onDragstart"], bL = { class: "fm-pill-name" }, kL = { class: "fm-pill-type" }, _L = {
  key: 0,
  class: "fm-empty"
}, $L = {
  class: "fm-col fm-col--tgt",
  "aria-label": "Target fields"
}, EL = { class: "fm-col-hd" }, xL = { class: "fm-raw" }, SL = ["value", "placeholder"], CL = {
  key: 1,
  class: "fm-rows"
}, NL = {
  key: 0,
  class: "fm-empty"
}, IL = ["data-test", "onDragover", "onDragleave", "onDrop"], ML = ["aria-label", "onClick"], TL = { class: "fm-row-name" }, OL = {
  key: 0,
  class: "fm-req"
}, AL = { class: "fm-row-type" }, RL = {
  key: 1,
  class: "fm-compat fm-compat--warn",
  title: "This field's type may not match the target"
}, DL = {
  key: 0,
  class: "fm-simple-row"
}, PL = ["value", "aria-label", "onChange"], LL = { value: "" }, BL = ["value"], VL = ["aria-label", "onClick"], FL = {
  key: 1,
  class: "fm-row-body"
}, zL = ["value", "aria-label", "onChange"], HL = {
  key: 0,
  value: "skip"
}, UL = ["onClick"], qL = ["value", "placeholder", "aria-label", "onInput"], WL = ["value", "placeholder", "aria-label", "onInput"], jL = ["aria-label", "onClick"], GL = {
  key: 2,
  class: "fm-empty"
}, YL = /* @__PURE__ */ Ce({
  __name: "FieldMapper",
  props: {
    sourceSchema: {},
    targetSchema: {},
    sourceRoot: {},
    sourceTitle: {},
    targetTitle: {},
    modelValue: {},
    resetKey: {},
    showAssist: { type: Boolean },
    assistPending: { type: Boolean },
    assistError: {},
    simple: { type: Boolean }
  },
  emits: ["update:modelValue", "update:missing", "assist", "cancel-assist"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = G([]), r = G(!1), s = G(""), a = G(null), l = G({}), c = G(null), u = G(!1), d = G(!1), h = W(() => n.sourceRoot || "output"), p = W(() => uv(n.sourceSchema, h.value)), g = W(() => RI(n.sourceSchema, h.value)), b = W(() => p.value.length ? p.value : g.value ? [g.value] : []), y = W(() => bi(n.targetSchema)), E = W(() => y.value.length > 0), S = W(() => !!a.value), $ = W(() => {
      const B = /* @__PURE__ */ new Map(), F = (O) => O.forEach((H) => {
        B.set(H.expr, H), H.children.length && F(H.children);
      });
      return F(b.value), B;
    }), m = W(() => {
      const B = [], F = (O) => {
        for (const H of O)
          B.push(H), H.expandable && l.value[H.path] && F(H.children);
      };
      return F(b.value), B;
    }), N = W(() => {
      const B = [], F = (O) => O.forEach((H) => {
        B.push(H), F(H.children);
      });
      return F(b.value), B;
    }), _ = W(() => r.value ? s.value.trim() ? [] : y.value.filter((B) => B.required).map((B) => B.title || B.key) : hu(y.value, o.value)), T = W(() => r.value ? "" : LI(y.value, o.value)), M = W(() => go(n.targetSchema)), A = W(() => M.value ? !E.value && !r.value ? "No mapping needed" : E.value ? T.value || (d.value ? "Required fields pass through unchanged" : "All required fields mapped") : "Custom mapping" : "Input fields unavailable"), D = W(() => !!T.value || !M.value), z = W(() => d.value ? "" : r.value ? s.value.trim() : wl(o.value));
    function R() {
      if (a.value = null, d.value = !1, !E.value) {
        s.value = gu(n.modelValue), r.value = s.value !== "", o.value = [];
        return;
      }
      const B = bl(n.targetSchema, n.modelValue), F = (n.modelValue || "").trim() ? [] : dv(n.sourceSchema, n.targetSchema, h.value), O = new Map(F.map((H) => [H.key, H]));
      o.value = B.rows.map((H) => O.get(H.key) || H), d.value = F.length > 0, s.value = B.raw, r.value = B.raw !== "";
    }
    Ne(() => n.resetKey, R, { immediate: !0 }), Ne(z, (B) => i("update:modelValue", B)), Ne(_, (B) => i("update:missing", B), { immediate: !0 });
    function J(B) {
      return o.value.find((F) => F.key === B) || { key: B, mode: "skip", value: "" };
    }
    function k(B) {
      return (B.mode === "expr" || B.mode === "static") && (B.value ?? "") !== "";
    }
    function I(B) {
      const F = J(B.key);
      if (F.mode !== "expr" || !F.value) return "neutral";
      const O = $.value.get(F.value.trim());
      return O ? BI(O.type, B.type) : "neutral";
    }
    function x(B) {
      a.value = a.value === B ? null : B;
    }
    function P(B) {
      l.value = { ...l.value, [B]: !l.value[B] };
    }
    function L(B, F) {
      d.value = !1, o.value = o.value.map((O) => O.key === B ? { ...O, mode: "expr", value: F } : O);
    }
    function U(B) {
      a.value && (L(B, a.value), a.value = null);
    }
    function te(B, F) {
      F ? L(B, F) : Z(B), a.value = null;
    }
    function Q(B, F) {
      d.value = !1, o.value = o.value.map((O) => O.key === B ? { ...O, mode: F } : O);
    }
    function le(B, F) {
      d.value = !1, o.value = o.value.map((O) => O.key === B ? { ...O, value: F } : O);
    }
    function Z(B) {
      d.value = !1;
      const F = y.value.find((O) => O.key === B);
      o.value = o.value.map((O) => O.key === B ? { key: B, mode: F?.required ? "static" : "skip", value: "", type: O.type } : O), a.value = null;
    }
    function ie(B, F) {
      B.dataTransfer && (B.dataTransfer.setData("text/plain", F), B.dataTransfer.effectAllowed = "copy"), a.value = F;
    }
    function ne(B, F) {
      B.preventDefault(), c.value = F;
    }
    function ee(B) {
      c.value === B && (c.value = null);
    }
    function X(B, F) {
      B.preventDefault();
      const O = B.dataTransfer?.getData("text/plain") || a.value;
      O && (L(F, O), a.value = null), c.value = null;
    }
    function q() {
      d.value = !1, s.value = wl(o.value), r.value = !0, a.value = null;
    }
    function ce() {
      const B = bl(n.targetSchema, s.value);
      o.value = B.rows, B.raw === "" && (r.value = !1);
    }
    function be(B) {
      s.value = B.target.value;
    }
    function Ae(B) {
      B.key === "Escape" && a.value && (a.value = null, B.stopPropagation());
    }
    function we(B) {
      if (B.mode === "static" && B.value) return `Fixed value: ${B.value}`;
      if (B.mode === "expr" && B.value) {
        const F = `${h.value}.`;
        return B.value.startsWith(F) ? `From ${B.value.slice(F.length)}` : "Custom mapping";
      }
      return "Choose a field";
    }
    const xe = W(() => `{ field: ${h.value}.value }`);
    return (B, F) => (w(), C("div", {
      class: _e(["fm", { "fm--armed": S.value }]),
      onKeydown: Ae
    }, [
      v("div", aL, [
        v("span", {
          class: _e(["fm-status", D.value ? "fm-status--warn" : "fm-status--ok"])
        }, [
          V(f(se), {
            icon: D.value ? "tabler:alert-triangle" : "tabler:circle-check",
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          v("span", null, j(A.value), 1)
        ], 2),
        e.showAssist && M.value ? (w(), C("button", {
          key: 0,
          type: "button",
          class: "fm-ai",
          onClick: F[0] || (F[0] = (O) => e.assistPending ? i("cancel-assist") : i("assist"))
        }, [
          V(f(se), {
            icon: e.assistPending ? "tabler:x" : "tabler:wand",
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          v("span", null, j(e.assistPending ? "Cancel" : "Draft with AI"), 1)
        ])) : Y("", !0)
      ]),
      e.assistPending ? (w(), C("p", lL, "Drafting a field mapping…")) : e.assistError ? (w(), C("p", uL, [
        V(f(se), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        me(" " + j(e.assistError), 1)
      ])) : Y("", !0),
      S.value ? (w(), C("div", cL, [
        V(f(se), {
          icon: "tabler:pointer",
          "aria-hidden": "true"
        }),
        v("span", null, [
          F[2] || (F[2] = me("Mapping ", -1)),
          v("code", null, j(a.value), 1),
          F[3] || (F[3] = me(" — pick a target field, or press Esc.", -1))
        ])
      ])) : Y("", !0),
      e.simple && !M.value ? (w(), C("div", dL, [
        V(f(se), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        F[4] || (F[4] = v("span", null, "This step’s input fields didn’t load. Refresh the step before mapping it.", -1))
      ])) : !E.value && !r.value ? (w(), C("p", fL, " This step takes no input fields, so the connection passes through without a mapping. ")) : (w(), C("div", pL, [
        v("section", hL, [
          v("div", vL, j(e.sourceTitle || "From"), 1),
          v("div", gL, [
            (w(!0), C(de, null, Te(m.value, (O) => (w(), C("div", {
              key: O.expr,
              class: "fm-pill-row",
              style: Ge({ "--fm-depth": `${O.depth * 14}px` })
            }, [
              O.expandable ? (w(), C("button", {
                key: 0,
                type: "button",
                class: "fm-twist",
                "aria-expanded": !!l.value[O.path],
                "aria-label": `Expand ${O.name}`,
                onClick: (H) => P(O.path)
              }, [
                V(f(se), {
                  icon: l.value[O.path] ? "tabler:chevron-down" : "tabler:chevron-right",
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ], 8, mL)) : (w(), C("span", yL)),
              v("button", {
                type: "button",
                class: _e(["fm-pill", { "is-sel": a.value === O.expr }]),
                draggable: "true",
                title: O.description || O.expr,
                onClick: (H) => x(O.expr),
                onDragstart: (H) => ie(H, O.expr)
              }, [
                v("span", bL, j(O.name), 1),
                v("span", kL, j(O.type), 1)
              ], 42, wL)
            ], 4))), 128)),
            m.value.length ? Y("", !0) : (w(), C("p", _L, " No fields are available from the previous step yet. "))
          ])
        ]),
        v("section", $L, [
          v("div", EL, j(e.targetTitle || "To"), 1),
          r.value && (!e.simple || u.value) ? (w(), C(de, { key: 0 }, [
            v("label", xL, [
              F[5] || (F[5] = v("span", { class: "fm-raw-lbl" }, "Expression", -1)),
              v("textarea", {
                class: "fm-raw-input",
                value: s.value,
                rows: "4",
                spellcheck: "false",
                placeholder: xe.value,
                "aria-label": "Mapping expression",
                onInput: be
              }, null, 40, SL)
            ]),
            F[6] || (F[6] = v("p", { class: "fm-hint" }, "Build the complete input with one expression.", -1))
          ], 64)) : r.value ? (w(), C("p", GL, "A custom mapping is configured. Open Advanced mapping to inspect it.")) : (w(), C("div", CL, [
            y.value.length ? Y("", !0) : (w(), C("p", NL, "This target takes no input — nothing to map.")),
            (w(!0), C(de, null, Te(y.value, (O) => (w(), C("div", {
              key: O.key,
              class: _e(["fm-row", {
                "fm-row--needed": O.required && _.value.includes(O.title || O.key),
                "is-drop": c.value === O.key,
                "is-mapped": k(J(O.key))
              }]),
              "data-test": `fm-row-${O.key}`,
              onDragover: (H) => ne(H, O.key),
              onDragleave: (H) => ee(O.key),
              onDrop: (H) => X(H, O.key)
            }, [
              v("button", {
                type: "button",
                class: "fm-row-hd",
                "aria-label": S.value ? `Map ${a.value} into ${O.title}` : O.title,
                onClick: (H) => U(O.key)
              }, [
                v("span", TL, j(O.title), 1),
                O.required ? (w(), C("span", OL, "required")) : Y("", !0),
                v("span", AL, j(O.type || "any"), 1),
                I(O) === "mismatch" ? (w(), C("span", RL, "type?")) : Y("", !0),
                S.value ? (w(), ue(f(se), {
                  key: 2,
                  class: "fm-row-drop",
                  icon: "tabler:arrow-bar-to-down",
                  "aria-hidden": "true"
                })) : Y("", !0)
              ], 8, ML),
              e.simple && !u.value ? (w(), C("div", DL, [
                v("select", {
                  class: "fm-simple-value",
                  value: J(O.key).mode === "expr" ? J(O.key).value : "",
                  "aria-label": `Choose a source field for ${O.title}`,
                  onChange: (H) => te(O.key, H.target.value)
                }, [
                  v("option", LL, j(we(J(O.key))), 1),
                  (w(!0), C(de, null, Te(N.value, (H) => (w(), C("option", {
                    key: H.expr,
                    value: H.expr
                  }, j(H.name), 9, BL))), 128))
                ], 40, PL),
                k(J(O.key)) ? (w(), C("button", {
                  key: 0,
                  type: "button",
                  class: "fm-clear",
                  "aria-label": `Clear ${O.title}`,
                  title: "Clear",
                  onClick: (H) => Z(O.key)
                }, [
                  V(f(se), {
                    icon: "tabler:x",
                    "aria-hidden": "true"
                  })
                ], 8, VL)) : Y("", !0)
              ])) : (w(), C("div", FL, [
                v("select", {
                  class: "fm-mode",
                  value: J(O.key).mode,
                  "aria-label": `How to fill ${O.title}`,
                  onChange: (H) => Q(O.key, H.target.value)
                }, [
                  F[7] || (F[7] = v("option", { value: "expr" }, "Field / expression", -1)),
                  F[8] || (F[8] = v("option", { value: "static" }, "Fixed value", -1)),
                  O.required ? Y("", !0) : (w(), C("option", HL, "Leave empty"))
                ], 40, zL),
                J(O.key).mode === "skip" ? (w(), C("button", {
                  key: 0,
                  type: "button",
                  class: "fm-cell fm-cell--empty",
                  onClick: (H) => U(O.key)
                }, j(S.value ? "Drop it here" : "Left empty"), 9, UL)) : J(O.key).mode === "static" ? (w(), C("input", {
                  key: 1,
                  class: "fm-cell fm-input",
                  value: J(O.key).value,
                  placeholder: O.description || "value",
                  "aria-label": `${O.title} fixed value`,
                  onInput: (H) => le(O.key, H.target.value)
                }, null, 40, qL)) : (w(), C("input", {
                  key: 2,
                  class: "fm-cell fm-input fm-mono",
                  value: J(O.key).value,
                  placeholder: a.value || `${h.value}.field`,
                  "aria-label": `${O.title} expression`,
                  onInput: (H) => le(O.key, H.target.value)
                }, null, 40, WL)),
                k(J(O.key)) ? (w(), C("button", {
                  key: 3,
                  type: "button",
                  class: "fm-clear",
                  "aria-label": `Clear ${O.title}`,
                  title: "Clear",
                  onClick: (H) => Z(O.key)
                }, [
                  V(f(se), {
                    icon: "tabler:x",
                    "aria-hidden": "true"
                  })
                ], 8, jL)) : Y("", !0)
              ]))
            ], 42, IL))), 128))
          ]))
        ])
      ])),
      e.simple && (E.value || r.value) ? (w(), C("button", {
        key: 6,
        type: "button",
        class: "fm-linkbtn",
        onClick: F[1] || (F[1] = (O) => u.value = !u.value)
      }, j(u.value ? "Hide advanced mapping" : "Advanced mapping"), 1)) : E.value && !r.value ? (w(), C("button", {
        key: 7,
        type: "button",
        class: "fm-linkbtn",
        onClick: q
      }, " Write the whole expression myself ")) : E.value && r.value ? (w(), C("button", {
        key: 8,
        type: "button",
        class: "fm-linkbtn",
        onClick: ce
      }, " Back to fields ")) : Y("", !0),
      e.simple && u.value && E.value && !r.value ? (w(), C("button", {
        key: 9,
        type: "button",
        class: "fm-linkbtn",
        onClick: q
      }, " Edit the complete expression ")) : Y("", !0),
      e.simple && u.value && E.value && r.value ? (w(), C("button", {
        key: 10,
        type: "button",
        class: "fm-linkbtn",
        onClick: ce
      }, " Back to field mapping ")) : Y("", !0)
    ], 34));
  }
}), Wr = "The assistant couldn’t generate a mapping.", bg = 11e4;
function kg(e) {
  if (gp(e) === 404) return "The mapping assistant isn’t available yet.";
  const t = e?.response?.data;
  return t ? eo(t, e instanceof Error && e.message ? e.message : Wr) : e instanceof Error && e.message ? e.message : Wr;
}
async function XL(e, t, n, i, o = {}, r) {
  try {
    const s = {
      edge: {
        source_id: t.source_id,
        target_id: t.target_id,
        transform: t.transform || ""
      },
      upstream_schema: n ?? null,
      downstream_schema: i ?? null
    };
    o.upstreamSample !== void 0 && (s.upstream_sample = o.upstreamSample), o.downstreamSample !== void 0 && (s.downstream_sample = o.downstreamSample);
    const { data: a } = await vo.post(`/api/v1/workflows/${encodeURIComponent(e)}/assist/edge`, s, { timeout: bg, signal: r });
    return a && a.success === !1 ? { error: eo(a, Wr) } : a && typeof a.transform == "string" ? { transform: a.transform } : { error: "The assistant returned no mapping." };
  } catch (s) {
    return { error: kg(s) };
  }
}
async function KL(e, t, n, i, o, r, s, a = {}, l) {
  try {
    const c = {
      mode: "intent",
      edge: {
        source_id: t.source_id,
        target_id: t.target_id,
        transform: t.transform || ""
      },
      intent: o,
      upstream_schema: n ?? null,
      downstream_schema: i ?? null,
      source_failure_available: r,
      available_steps: s
    };
    a.upstreamSample !== void 0 && (c.upstream_sample = a.upstreamSample), a.downstreamSample !== void 0 && (c.downstream_sample = a.downstreamSample);
    const { data: u } = await vo.post(`/api/v1/workflows/${encodeURIComponent(e)}/assist/edge`, c, { timeout: bg, signal: l });
    return u && u.success === !1 ? { error: eo(u, Wr) } : u?.kind === "mapping" && typeof u.transform == "string" ? { kind: "mapping", transform: u.transform, summary: typeof u.summary == "string" ? u.summary : "" } : u?.kind === "condition" && typeof u.predicate == "string" ? { kind: "condition", predicate: u.predicate, summary: typeof u.summary == "string" ? u.summary : "" } : u?.kind === "failure_route" && typeof u.available == "boolean" && u.source_port === "failed" ? { kind: "failure_route", available: u.available, source_port: "failed", summary: typeof u.summary == "string" ? u.summary : "" } : u?.kind === "insert_node" && typeof u.block_id == "string" && typeof u.block_title == "string" ? { kind: "insert_node", block_id: u.block_id, block_title: u.block_title, summary: typeof u.summary == "string" ? u.summary : "" } : { error: "The assistant returned no usable connection preview." };
  } catch (c) {
    return { error: kg(c) };
  }
}
function ZL(e) {
  return "transform" in e && typeof e.transform == "string";
}
function JL(e) {
  return "kind" in e;
}
const QL = { class: "wf-edge-route" }, e5 = ["title"], t5 = ["title"], n5 = { class: "wf-panel-foot" }, o5 = /* @__PURE__ */ Ce({
  __name: "EdgePanel",
  props: {
    workflowId: {},
    edge: {},
    edgeUpstreamSchema: {},
    edgeDownstreamSchema: {},
    sourceTitle: {},
    targetTitle: {}
  },
  emits: ["update-edge", "remove-edge"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = G(""), r = G(null), s = G(0);
    let a = null;
    function l() {
      a?.abort(), a = null, r.value = null;
    }
    Ne(() => n.edge?.id, () => {
      l(), o.value = n.edge?.transform || "", r.value = null;
    }, { immediate: !0 });
    const c = W(() => `${n.edge?.id || ""}:${s.value}`);
    function u(g) {
      o.value = g, i("update-edge", { transform: g });
    }
    async function d(g) {
      try {
        const b = await Ka(n.workflowId, 5);
        for (const y of b) {
          const E = await Ul(n.workflowId, y.run_id, g), S = nb(E);
          if (S != null) return S;
        }
      } catch {
      }
      return null;
    }
    async function h() {
      if (!n.edge) return;
      l();
      const g = new AbortController(), b = n.edge.id;
      a = g, r.value = { kind: "loading" };
      const y = await d(n.edge.source_id);
      if (g.signal.aborted || a !== g || n.edge.id !== b) return;
      const E = await XL(
        n.workflowId,
        { id: n.edge.id, source_id: n.edge.source_id, target_id: n.edge.target_id, transform: o.value },
        n.edgeUpstreamSchema,
        n.edgeDownstreamSchema,
        y != null ? { upstreamSample: y } : {},
        g.signal
      );
      g.signal.aborted || a !== g || n.edge.id !== b || (a = null, ZL(E) ? (o.value = E.transform, i("update-edge", { transform: E.transform }), r.value = null, s.value++) : r.value = { kind: "error", message: E.error });
    }
    function p() {
      l();
    }
    return rt(l), (g, b) => (w(), C(de, null, [
      b[2] || (b[2] = v("div", { class: "wf-panel-hdr wf-panel-hdr--edge" }, [
        v("span", { class: "wf-panel-hdr-kind" }, "Connection")
      ], -1)),
      v("h3", QL, [
        v("span", {
          class: "wf-edge-route-name",
          title: e.sourceTitle || "Previous step"
        }, j(e.sourceTitle || "Previous step"), 9, e5),
        V(f(se), {
          icon: "tabler:arrow-right",
          "aria-hidden": "true"
        }),
        v("span", {
          class: "wf-edge-route-name",
          title: e.targetTitle || "Next step"
        }, j(e.targetTitle || "Next step"), 9, t5)
      ]),
      b[3] || (b[3] = v("p", { class: "wf-panel-how" }, "Choose what the next step receives. Matching fields are connected automatically.", -1)),
      b[4] || (b[4] = v("div", { class: "wf-panel-label" }, "Data", -1)),
      V(YL, {
        "source-schema": e.edgeUpstreamSchema,
        "target-schema": e.edgeDownstreamSchema,
        "source-root": "output",
        "source-title": e.sourceTitle ? `From ${e.sourceTitle}` : "From previous step",
        "target-title": e.targetTitle ? `Into ${e.targetTitle}` : "Into next step",
        "model-value": o.value,
        "reset-key": c.value,
        "show-assist": "",
        simple: "",
        "assist-pending": r.value?.kind === "loading",
        "assist-error": r.value?.kind === "error" ? r.value.message : "",
        "onUpdate:modelValue": u,
        onAssist: h,
        onCancelAssist: p
      }, null, 8, ["source-schema", "target-schema", "source-title", "target-title", "model-value", "reset-key", "assist-pending", "assist-error"]),
      b[5] || (b[5] = v("p", { class: "wf-panel-hint" }, "Select a field on the left, then the field it should fill on the right. Matching names need no setup.", -1)),
      v("div", n5, [
        V(f(ye), {
          severity: "danger",
          onClick: b[0] || (b[0] = (y) => i("remove-edge"))
        }, {
          default: ae(() => [
            V(f(se), {
              icon: "tabler:trash",
              "aria-hidden": "true"
            }),
            b[1] || (b[1] = v("span", null, "Delete connection", -1))
          ]),
          _: 1
        })
      ])
    ], 64));
  }
}), i5 = { class: "wf-panel-hdr wf-panel-hdr--note" }, r5 = { class: "wf-panel-hdr-kind" }, s5 = { class: "wf-sr-only" }, a5 = { class: "wf-panel-foot" }, l5 = /* @__PURE__ */ Ce({
  __name: "NotePanel",
  props: {
    note: {}
  },
  emits: ["update-note", "remove-note"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = W(() => n.note?.kind === "frame"), r = [...du], s = W({
      get: () => n.note?.color || "amber",
      set: (l) => i("update-note", { color: l })
    }), a = G("");
    return Ne(() => n.note?.id, () => {
      a.value = n.note?.text || "";
    }, { immediate: !0 }), (l, c) => (w(), C(de, null, [
      v("div", i5, [
        v("span", r5, j(o.value ? "Frame" : "Note"), 1)
      ]),
      V(f(mr), {
        modelValue: s.value,
        "onUpdate:modelValue": c[0] || (c[0] = (u) => s.value = u),
        class: "wf-note-colors",
        options: r,
        "option-label": "key",
        "option-value": "key",
        "aria-label": o.value ? "Frame color" : "Note color"
      }, {
        option: ae(({ option: u }) => [
          v("span", {
            class: _e(["wf-note-color-dot", f(fu)(u.key).replace("wf-note--", "wf-swatch--")]),
            "aria-hidden": "true"
          }, null, 2),
          v("span", s5, j(u.key), 1)
        ]),
        _: 1
      }, 8, ["modelValue", "aria-label"]),
      o.value ? (w(), C(de, { key: 0 }, [
        c[7] || (c[7] = v("div", { class: "wf-panel-label" }, "Title", -1)),
        V(f(ct), {
          modelValue: a.value,
          "onUpdate:modelValue": c[1] || (c[1] = (u) => a.value = u),
          class: "wf-input",
          placeholder: "Frame title",
          "aria-label": "Frame title",
          onChange: c[2] || (c[2] = (u) => i("update-note", { text: a.value })),
          onKeydown: c[3] || (c[3] = nt((u) => i("update-note", { text: a.value }), ["enter"]))
        }, null, 8, ["modelValue"]),
        c[8] || (c[8] = v("p", { class: "wf-panel-hint" }, "A colored background region — drag steps onto it to group them, and resize it from its corners.", -1))
      ], 64)) : (w(), C(de, { key: 1 }, [
        V(f(Hl), {
          modelValue: a.value,
          "onUpdate:modelValue": c[4] || (c[4] = (u) => a.value = u),
          class: "wf-textarea",
          rows: "6",
          placeholder: "Write a note… markdown supported",
          "aria-label": "Note text",
          onChange: c[5] || (c[5] = (u) => i("update-note", { text: a.value }))
        }, null, 8, ["modelValue"]),
        c[9] || (c[9] = v("p", { class: "wf-panel-hint" }, "Markdown supported — headings, lists, links, and code.", -1))
      ], 64)),
      v("div", a5, [
        V(f(ye), {
          severity: "danger",
          onClick: c[6] || (c[6] = (u) => i("remove-note"))
        }, {
          default: ae(() => [
            V(f(se), {
              icon: "tabler:trash",
              "aria-hidden": "true"
            }),
            v("span", null, "Delete " + j(o.value ? "frame" : "note"), 1)
          ]),
          _: 1
        })
      ])
    ], 64));
  }
});
function u5(e) {
  const t = qw(e), n = t?.properties;
  if (!n || typeof n != "object") return;
  const i = new Set(Array.isArray(t.required) ? t.required.map(String) : []), o = {};
  for (const [r, s] of Object.entries(n)) {
    const a = s && typeof s == "object" ? { ...s } : {};
    i.has(r) && (a.required = !0), o[r] = a;
  }
  return Object.keys(o).length ? o : void 0;
}
function c5(e) {
  const t = u5(e);
  return t ? { config_schema: t } : null;
}
const d5 = { class: "wf-panel" }, f5 = { class: "wf-panel-hdr-kind" }, p5 = { class: "wf-panel-how" }, h5 = ["aria-selected", "tabindex"], v5 = ["aria-selected", "tabindex"], g5 = ["aria-selected", "tabindex"], m5 = {
  key: 0,
  class: "wf-ins-tab-dot",
  title: "Sample output pinned locally",
  "aria-hidden": "true"
}, y5 = ["aria-selected", "tabindex"], w5 = {
  class: "wf-ins-pane",
  role: "tabpanel",
  "aria-label": "Settings"
}, b5 = { class: "wf-boundary-tag" }, k5 = { class: "wf-panel-hint" }, _5 = {
  key: 0,
  class: "wf-panel-hint"
}, $5 = {
  key: 1,
  class: "wf-mod-panel"
}, E5 = { class: "wf-mod-panel-bar" }, x5 = { class: "wf-mod-panel-title" }, S5 = {
  key: 0,
  class: "wf-mod-panel-pill"
}, C5 = { class: "wf-mod-panel-inner" }, N5 = { class: "wf-panel-label" }, I5 = {
  key: 0,
  class: "wf-panel-hint"
}, M5 = {
  key: 0,
  class: "wf-panel-label"
}, T5 = {
  key: 1,
  class: "wf-panel-hint"
}, O5 = { class: "wf-panel-hint" }, A5 = {
  key: 4,
  class: "wf-ins-card"
}, R5 = ["onClick"], D5 = {
  class: "wf-ins-pane",
  role: "tabpanel",
  "aria-label": "Input"
}, P5 = { class: "wf-ins-card" }, L5 = { class: "wf-ins-card-title" }, B5 = {
  key: 0,
  class: "wf-ins-card-meta"
}, V5 = {
  key: 1,
  class: "wf-panel-hint"
}, F5 = { class: "wf-ins-card" }, z5 = {
  key: 1,
  class: "wf-panel-hint"
}, H5 = {
  class: "wf-ins-pane",
  role: "tabpanel",
  "aria-label": "Output"
}, U5 = { class: "wf-pin-bar" }, q5 = { class: "wf-pin-bar-txt" }, W5 = {
  key: 0,
  class: "wf-ins-card"
}, j5 = {
  key: 0,
  class: "wf-pin-err"
}, G5 = { class: "wf-pin-actions" }, Y5 = { class: "wf-ins-card" }, X5 = { class: "wf-ins-card-title" }, K5 = {
  key: 1,
  class: "wf-panel-hint"
}, Z5 = {
  key: 1,
  class: "wf-ins-card"
}, J5 = { class: "wf-ins-card" }, Q5 = {
  class: "wf-ins-pane",
  role: "tabpanel",
  "aria-label": "Retries"
}, e6 = {
  key: 1,
  class: "wf-ins-card"
}, t6 = { class: "wf-ins-card" }, n6 = { class: "wf-ins-kv" }, o6 = {
  key: 0,
  class: "is-ok"
}, i6 = {
  key: 1,
  class: "is-warn"
}, r6 = {
  key: 0,
  class: "wf-panel-foot"
}, s6 = { class: "wf-panel-hint wf-panel-pinned-note" }, a6 = {
  key: 1,
  class: "wf-panel-foot"
}, l6 = "wc-schema-form", jf = /* @__PURE__ */ Ce({
  __name: "NodeConfigPanel",
  props: {
    workflowId: {},
    node: {},
    edge: {},
    note: {},
    catalog: {},
    edgeUpstreamSchema: {},
    edgeDownstreamSchema: {},
    edgeSourceTitle: {},
    edgeTargetTitle: {},
    nodeUpstreamSchema: {},
    combineBranchConflict: {},
    nodeOutEdges: {},
    pinnedOutput: {},
    hasPinnedOutput: { type: Boolean },
    upstreamPinnedOutput: {},
    upstreamSourceTitle: {},
    latestRunOutput: {},
    latestRunInput: {}
  },
  emits: ["update-node", "remove-node", "update-edge", "remove-edge", "update-note", "remove-note", "close", "toggle-pin", "select-node", "select-edge"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = ["settings", "input", "output", "retries"], r = G("settings"), s = G(null), a = G(!1), l = G(`{
  "ok": true
}`), c = G("");
    function u(O, H) {
      const K = o.indexOf(H);
      if (K < 0) return;
      let pe = -1;
      if (O.key === "ArrowRight" ? pe = (K + 1) % o.length : O.key === "ArrowLeft" ? pe = (K - 1 + o.length) % o.length : O.key === "Home" ? pe = 0 : O.key === "End" && (pe = o.length - 1), pe < 0) return;
      O.preventDefault(), r.value = o[pe], s.value?.querySelectorAll('[role="tab"]')?.[pe]?.focus();
    }
    Ne(() => n.node?.id, () => {
      r.value = "settings", a.value = !1, c.value = "";
    });
    const d = W(() => n.node ? qo(n.node.kind, n.node.ref) : null), h = G({});
    Ne(() => [n.node?.id, n.node?.config], () => {
      h.value = { ...n.node?.config };
    }, { immediate: !0, flush: "sync" });
    function p(O) {
      h.value = O, i("update-node", { config: O });
    }
    const g = W(() => n.node?.kind === "block" && !!n.node.ref), b = W(() => n.node?.ref ? As[n.node.ref]?.execution : void 0), y = W(() => g.value && ["function", "tool"].includes(b.value?.kind || "")), E = W(() => g.value && Tw(n.node?.ref)), S = W(() => {
      const O = n.node?.ref || "";
      if (!O) return "";
      const H = O.split(":")[0] || "", K = H.split("."), pe = K[K.length - 1] || H;
      return pe ? `${pe.charAt(0).toUpperCase()}${pe.slice(1)} module` : "";
    }), $ = W(() => !n.node || !g.value ? null : c5(tc(n.node.ref))), m = W(() => n.node?.ref === "kickside.inbox:block.review" && $.value?.config_schema.assignee?.readOnly === !0), N = W(() => m.value && typeof h.value.assignee == "string" && h.value.assignee !== ""), _ = W(() => {
      const O = $.value;
      if (!O || !m.value) return O;
      const H = { ...O.config_schema };
      return delete H.assignee, { config_schema: H };
    });
    function T() {
      if (!N.value) return;
      const O = { ...h.value };
      delete O.assignee, p(O);
    }
    const M = W(() => n.node && g.value ? Ow(n.node.ref) : void 0), A = W(() => Ww(_.value, "workflow-extension-node")), D = W(() => jw(_.value, "workflow-extension-node")), z = W(() => {
      const O = D.value && typeof D.value == "object" ? D.value.properties : null;
      return O && typeof O == "object" && !Array.isArray(O) ? Object.keys(O) : [];
    }), R = W(() => Object.fromEntries(
      z.value.filter((O) => h.value[O] !== void 0).map((O) => [O, h.value[O]])
    )), J = W(() => !!n.node && hi(n.node.kind)), k = W(() => !!n.node && (J.value || n.node.pinned === !0 || !!n.node.boundary)), I = W(() => n.node && J.value ? Aw[n.node.kind] : ""), x = W(() => {
      const O = h.value[I.value];
      return O && typeof O == "object" && !Array.isArray(O) ? O : { type: "object", properties: {} };
    }), P = W(() => n.node?.kind === "start" ? "Expected input" : n.node?.kind === "finish" ? "Result" : "Error details");
    function L(O) {
      I.value && p({ ...h.value, [I.value]: O });
    }
    function U(O) {
      !n.node || !O || typeof O != "object" || Array.isArray(O) || p({ ...h.value, ...O });
    }
    function te(O) {
      if (!A.value || !O || typeof O != "object" || Array.isArray(O)) return;
      const H = A.value.key;
      H in O && p({ ...h.value, [H]: O[H] });
    }
    function Q(O) {
      if (!n.node) return;
      const H = { ...h.value };
      for (const K of z.value) delete H[K];
      Object.assign(H, O), p(H);
    }
    const le = W(() => {
      const O = h.value.flow_ref;
      return O && typeof O == "object" && !Array.isArray(O) ? String(O.id || n.node?.ref || "") : String(n.node?.ref || "");
    });
    function Z(O) {
      n.node && i("update-node", {
        title: O.title,
        config: {
          flow_ref: {
            kind: "flow",
            id: O.id,
            version: O.published_version
          }
        }
      });
    }
    const ie = W(() => {
      const O = n.node?.kind;
      return O === "branch" || O === "cycle" || Uo(O) || si(O);
    }), ne = G("");
    Ne(() => n.node?.id, () => {
      ne.value = tt(n.node?.title, n.node?.ref);
    }, { immediate: !0 });
    function ee() {
      const O = ne.value.trim();
      n.node && O && O !== n.node.title && i("update-node", { title: O });
    }
    function X(O) {
      if (!O || typeof O != "object" || Array.isArray(O)) return [];
      const H = O.properties;
      return !H || typeof H != "object" || Array.isArray(H) ? [] : Object.entries(H).map(([K, pe]) => {
        const $e = pe && typeof pe == "object" && !Array.isArray(pe) ? String(pe.type || "any") : "any";
        return { key: K, type: $e };
      });
    }
    const q = W(() => X(n.nodeUpstreamSchema)), ce = W(() => {
      if (!n.node) return [];
      const O = n.node.output_schema ?? (n.node.ref ? As[n.node.ref]?.output_schema : void 0) ?? n.node.child_interface?.output_schema;
      return X(O);
    }), be = W(() => {
      if (!n.node) return [];
      const O = n.node.error_schema ?? (n.node.ref ? As[n.node.ref]?.error_schema : void 0) ?? dp;
      return X(O);
    }), Ae = W(() => n.latestRunInput ?? n.upstreamPinnedOutput ?? null), we = W(() => n.hasPinnedOutput ? n.pinnedOutput : n.latestRunOutput ?? null), xe = W(() => (n.nodeOutEdges || []).find((O) => O.portId === "failed" || O.tone === "err") || null);
    function B() {
      if (!n.node) return;
      if (n.hasPinnedOutput) {
        i("toggle-pin", n.node.id, void 0);
        return;
      }
      if (n.latestRunOutput !== void 0) {
        i("toggle-pin", n.node.id, n.latestRunOutput);
        return;
      }
      const O = {};
      for (const H of ce.value)
        O[H.key] = H.type === "number" || H.type === "integer" ? 0 : H.type === "boolean" ? !0 : H.type === "array" ? [] : H.type === "object" ? {} : "";
      l.value = JSON.stringify(Object.keys(O).length ? O : { ok: !0 }, null, 2), c.value = "", a.value = !0;
    }
    function F() {
      if (n.node)
        try {
          const O = JSON.parse(l.value);
          c.value = "", a.value = !1, i("toggle-pin", n.node.id, O);
        } catch {
          c.value = "Enter valid JSON to pin test output.";
        }
    }
    return (O, H) => (w(), C("aside", d5, [
      V(f(ye), {
        class: "wf-panel-close",
        text: "",
        rounded: "",
        severity: "secondary",
        title: "Close",
        "aria-label": "Close inspector",
        onClick: H[0] || (H[0] = (K) => i("close"))
      }, {
        default: ae(() => [
          V(f(se), {
            icon: "tabler:x",
            "aria-hidden": "true"
          })
        ]),
        _: 1
      }),
      e.node && d.value ? (w(), C(de, { key: 0 }, [
        v("div", {
          class: _e(["wf-panel-hdr", f(up)(d.value.hueVar)])
        }, [
          H[19] || (H[19] = v("span", { class: "wf-panel-hdr-dot" }, null, -1)),
          v("span", f5, j(d.value.label), 1)
        ], 2),
        V(f(ct), {
          modelValue: ne.value,
          "onUpdate:modelValue": H[1] || (H[1] = (K) => ne.value = K),
          class: "wf-panel-title-input",
          "aria-label": "Step title",
          onChange: ee,
          onKeydown: nt(ee, ["enter"])
        }, null, 8, ["modelValue"]),
        v("p", p5, j(d.value.blurb), 1),
        v("nav", {
          ref_key: "tablistEl",
          ref: s,
          class: "wf-ins-tabs",
          role: "tablist",
          "aria-label": "Step inspector tabs"
        }, [
          v("button", {
            type: "button",
            role: "tab",
            class: _e(["wf-ins-tab", r.value === "settings" && "is-active"]),
            "aria-selected": r.value === "settings",
            tabindex: r.value === "settings" ? 0 : -1,
            onClick: H[2] || (H[2] = (K) => r.value = "settings"),
            onKeydown: H[3] || (H[3] = (K) => u(K, "settings"))
          }, "Settings", 42, h5),
          v("button", {
            type: "button",
            role: "tab",
            class: _e(["wf-ins-tab", r.value === "input" && "is-active"]),
            "aria-selected": r.value === "input",
            tabindex: r.value === "input" ? 0 : -1,
            onClick: H[4] || (H[4] = (K) => r.value = "input"),
            onKeydown: H[5] || (H[5] = (K) => u(K, "input"))
          }, "Input", 42, v5),
          v("button", {
            type: "button",
            role: "tab",
            class: _e(["wf-ins-tab", r.value === "output" && "is-active"]),
            "aria-selected": r.value === "output",
            tabindex: r.value === "output" ? 0 : -1,
            onClick: H[6] || (H[6] = (K) => r.value = "output"),
            onKeydown: H[7] || (H[7] = (K) => u(K, "output"))
          }, [
            H[20] || (H[20] = v("span", null, "Output", -1)),
            e.hasPinnedOutput ? (w(), C("span", m5)) : Y("", !0)
          ], 42, g5),
          v("button", {
            type: "button",
            role: "tab",
            class: _e(["wf-ins-tab", r.value === "retries" && "is-active"]),
            "aria-selected": r.value === "retries",
            tabindex: r.value === "retries" ? 0 : -1,
            onClick: H[8] || (H[8] = (K) => r.value = "retries"),
            onKeydown: H[9] || (H[9] = (K) => u(K, "retries"))
          }, "Retries", 42, y5)
        ], 512),
        Vt(v("div", w5, [
          J.value ? (w(), C(de, { key: 0 }, [
            v("div", b5, [
              V(f(se), {
                icon: "tabler:lock",
                "aria-hidden": "true"
              }),
              H[21] || (H[21] = v("span", null, "Workflow boundary · can’t be removed", -1))
            ]),
            V(ql, {
              mode: "schema",
              "model-value": x.value,
              "reset-key": e.node.id,
              surface: `workflow.boundary.${e.node.kind}`,
              label: P.value,
              onChange: L
            }, null, 8, ["model-value", "reset-key", "surface", "label"]),
            v("p", k5, j(e.node.kind === "start" ? "Describe what someone provides when this Workflow starts." : e.node.kind === "finish" ? "Describe what a successful run returns." : "Describe what a failed run returns."), 1)
          ], 64)) : Y("", !0),
          g.value ? (w(), C(de, { key: 1 }, [
            m.value ? (w(), C(de, { key: 0 }, [
              H[23] || (H[23] = v("p", { class: "wf-panel-hint" }, "Review goes to the person running this Flow.", -1)),
              N.value ? (w(), C("p", _5, "This step has a saved assignee from an earlier version.")) : Y("", !0),
              N.value ? (w(), ue(f(ye), {
                key: 1,
                severity: "secondary",
                text: "",
                onClick: T
              }, {
                default: ae(() => [...H[22] || (H[22] = [
                  me("Use Flow runner", -1)
                ])]),
                _: 1
              })) : Y("", !0)
            ], 64)) : Y("", !0),
            M.value ? (w(), C("div", $5, [
              v("div", E5, [
                v("span", x5, j(d.value.label) + " Configuration", 1),
                S.value ? (w(), C("span", S5, j(S.value), 1)) : Y("", !0)
              ]),
              v("div", C5, [
                V(tr, {
                  tag: M.value,
                  schema: f(tc)(e.node.ref),
                  config: h.value,
                  onChange: U
                }, null, 8, ["tag", "schema", "config"])
              ])
            ])) : A.value ? (w(), C(de, { key: 2 }, [
              v("div", N5, j(E.value ? "Fixed input overrides" : A.value.title || "Configuration"), 1),
              E.value ? (w(), C("p", I5, " Optional fixed values override matching inputs from the connection. Leave them empty to use incoming data. ")) : Y("", !0),
              V(tr, {
                tag: A.value.tag,
                schema: A.value.schema,
                config: h.value,
                attrs: { value: h.value },
                onChange: te
              }, null, 8, ["tag", "schema", "config", "attrs"])
            ], 64)) : Y("", !0),
            !M.value && D.value ? (w(), C(de, { key: 3 }, [
              A.value ? Y("", !0) : (w(), C("div", M5, j(E.value ? "Fixed input overrides" : "Configuration"), 1)),
              E.value && !A.value ? (w(), C("p", T5, " Optional fixed values override matching inputs from the connection. Leave them empty to use incoming data. ")) : Y("", !0),
              V(yg, {
                "workflow-id": e.workflowId,
                "reset-key": e.node.id,
                "config-schema": D.value,
                "current-config": R.value,
                "upstream-schema": e.nodeUpstreamSchema,
                onAccept: Q,
                onUndo: Q
              }, null, 8, ["workflow-id", "reset-key", "config-schema", "current-config", "upstream-schema"]),
              V(tr, {
                tag: l6,
                schema: D.value,
                config: h.value,
                onChange: U
              }, null, 8, ["schema", "config"])
            ], 64)) : Y("", !0)
          ], 64)) : Y("", !0),
          f(cp)(e.node.kind) ? (w(), C(de, { key: 2 }, [
            H[24] || (H[24] = v("div", { class: "wf-panel-label" }, "Workflow", -1)),
            V(s8, {
              "workflow-id": n.workflowId,
              "selected-id": le.value,
              "upstream-schema": n.nodeUpstreamSchema,
              onSelect: Z
            }, null, 8, ["workflow-id", "selected-id", "upstream-schema"]),
            v("p", O5, j(f(I8)), 1)
          ], 64)) : Y("", !0),
          ie.value ? (w(), ue(sL, {
            key: 3,
            "workflow-id": e.workflowId,
            node: e.node,
            "upstream-schema": e.nodeUpstreamSchema,
            "combine-branch-conflict": e.combineBranchConflict,
            onUpdateNode: H[10] || (H[10] = (K) => i("update-node", K))
          }, null, 8, ["workflow-id", "node", "upstream-schema", "combine-branch-conflict"])) : Y("", !0),
          e.nodeOutEdges && e.nodeOutEdges.length ? (w(), C("div", A5, [
            H[25] || (H[25] = v("div", { class: "wf-ins-card-title" }, "Connected Ports", -1)),
            (w(!0), C(de, null, Te(e.nodeOutEdges, (K) => (w(), C("button", {
              key: K.edgeId,
              type: "button",
              class: "wf-ins-kv wf-ins-kv--btn",
              onClick: (pe) => i("select-edge", K.edgeId)
            }, [
              v("span", null, j(K.portLabel), 1),
              v("code", {
                class: _e(K.tone === "err" && "is-err")
              }, "→ " + j(K.targetTitle), 3)
            ], 8, R5))), 128))
          ])) : Y("", !0)
        ], 512), [
          [Mo, r.value === "settings"]
        ]),
        Vt(v("div", D5, [
          v("div", P5, [
            v("div", L5, [
              H[26] || (H[26] = v("span", null, "Upstream Input Payload", -1)),
              e.upstreamSourceTitle ? (w(), C("span", B5, j(e.upstreamSourceTitle), 1)) : Y("", !0)
            ]),
            Ae.value != null ? (w(), ue(dc, {
              key: 0,
              text: f(uc)(Ae.value)
            }, null, 8, ["text"])) : (w(), C("p", V5, "Run this workflow or pin an upstream step’s sample output to preview incoming data here."))
          ]),
          v("div", F5, [
            H[27] || (H[27] = v("div", { class: "wf-ins-card-title" }, "Expected Upstream Fields", -1)),
            q.value.length ? (w(!0), C(de, { key: 0 }, Te(q.value, (K) => (w(), C("div", {
              key: K.key,
              class: "wf-ins-kv"
            }, [
              v("span", null, j(K.key), 1),
              v("code", null, j(K.type), 1)
            ]))), 128)) : (w(), C("p", z5, "No typed upstream fields declared yet."))
          ])
        ], 512), [
          [Mo, r.value === "input"]
        ]),
        Vt(v("div", H5, [
          v("div", U5, [
            v("div", q5, [
              v("strong", null, j(e.hasPinnedOutput ? "Test output pinned" : "Pin test output"), 1),
              v("small", null, j(e.hasPinnedOutput ? "Saved locally for inspecting this step and downstream Input tabs while editing. Test runs still execute every step." : "Save a local sample output to inspect here and in downstream Input tabs while editing."), 1)
            ]),
            v("button", {
              type: "button",
              class: _e(["wf-pin-btn", e.hasPinnedOutput && "is-pinned"]),
              onClick: B
            }, [
              V(f(se), {
                icon: e.hasPinnedOutput ? "tabler:pin-filled" : "tabler:pin",
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              v("span", null, j(e.hasPinnedOutput ? "Pinned" : "Pin data"), 1)
            ], 2)
          ]),
          a.value ? (w(), C("div", W5, [
            H[30] || (H[30] = v("div", { class: "wf-ins-card-title" }, "Pin JSON Snapshot", -1)),
            Vt(v("textarea", {
              "onUpdate:modelValue": H[11] || (H[11] = (K) => l.value = K),
              class: "wf-pin-textarea wf-mono",
              rows: "6",
              "aria-label": "Pinned test output JSON"
            }, null, 512), [
              [pr, l.value]
            ]),
            c.value ? (w(), C("p", j5, j(c.value), 1)) : Y("", !0),
            v("div", G5, [
              V(f(ye), {
                size: "small",
                severity: "secondary",
                outlined: "",
                onClick: H[12] || (H[12] = (K) => a.value = !1)
              }, {
                default: ae(() => [...H[28] || (H[28] = [
                  me("Cancel", -1)
                ])]),
                _: 1
              }),
              V(f(ye), {
                size: "small",
                onClick: F
              }, {
                default: ae(() => [...H[29] || (H[29] = [
                  me("Save pin", -1)
                ])]),
                _: 1
              })
            ])
          ])) : Y("", !0),
          v("div", Y5, [
            v("div", X5, [
              v("span", null, j(e.hasPinnedOutput ? "Pinned Output Snapshot" : "Last Run Output"), 1)
            ]),
            we.value != null ? (w(), ue(dc, {
              key: 0,
              text: f(uc)(we.value)
            }, null, 8, ["text"])) : (w(), C("p", K5, "No output recorded yet. Run the workflow or click Pin data to seed a test snapshot."))
          ]),
          ce.value.length ? (w(), C("div", Z5, [
            H[31] || (H[31] = v("div", { class: "wf-ins-card-title" }, "Output Schema", -1)),
            (w(!0), C(de, null, Te(ce.value, (K) => (w(), C("div", {
              key: K.key,
              class: "wf-ins-kv"
            }, [
              v("span", null, j(K.key), 1),
              v("code", null, j(K.type), 1)
            ]))), 128))
          ])) : Y("", !0),
          v("div", J5, [
            H[32] || (H[32] = v("div", { class: "wf-ins-card-title" }, "Error Payload Schema", -1)),
            (w(!0), C(de, null, Te(be.value, (K) => (w(), C("div", {
              key: K.key,
              class: "wf-ins-kv"
            }, [
              v("span", null, j(K.key), 1),
              v("code", null, j(K.type), 1)
            ]))), 128))
          ])
        ], 512), [
          [Mo, r.value === "output"]
        ]),
        Vt(v("div", Q5, [
          e.node && y.value && b.value ? (w(), ue(_8, {
            key: e.node.id,
            node: e.node,
            execution: b.value,
            onUpdateNode: H[13] || (H[13] = (K) => i("update-node", K))
          }, null, 8, ["node", "execution"])) : (w(), C("div", e6, [...H[33] || (H[33] = [
            v("div", { class: "wf-ins-card-title" }, "Retry Policy", -1),
            v("p", { class: "wf-panel-hint" }, "This step executes without configurable retry overrides.", -1)
          ])])),
          v("div", t6, [
            H[35] || (H[35] = v("div", { class: "wf-ins-card-title" }, "Failure Routing", -1)),
            v("div", n6, [
              H[34] || (H[34] = v("span", null, "On Failed", -1)),
              xe.value ? (w(), C("code", o6, "→ " + j(xe.value.targetTitle), 1)) : (w(), C("code", i6, "Unwired"))
            ])
          ])
        ], 512), [
          [Mo, r.value === "retries"]
        ]),
        k.value ? (w(), C("div", r6, [
          v("p", s6, [
            V(f(se), {
              icon: "tabler:lock",
              "aria-hidden": "true"
            }),
            H[36] || (H[36] = v("span", null, "This step is required and can’t be deleted.", -1))
          ])
        ])) : (w(), C("div", a6, [
          V(f(ye), {
            severity: "danger",
            outlined: "",
            onClick: H[14] || (H[14] = (K) => i("remove-node"))
          }, {
            default: ae(() => [
              V(f(se), {
                icon: "tabler:trash",
                "aria-hidden": "true"
              }),
              H[37] || (H[37] = v("span", null, "Delete step", -1))
            ]),
            _: 1
          })
        ]))
      ], 64)) : e.edge ? (w(), ue(o5, {
        key: 1,
        "workflow-id": n.workflowId,
        edge: e.edge,
        "edge-upstream-schema": e.edgeUpstreamSchema,
        "edge-downstream-schema": e.edgeDownstreamSchema,
        "source-title": e.edgeSourceTitle,
        "target-title": e.edgeTargetTitle,
        onUpdateEdge: H[15] || (H[15] = (K) => i("update-edge", K)),
        onRemoveEdge: H[16] || (H[16] = (K) => i("remove-edge"))
      }, null, 8, ["workflow-id", "edge", "edge-upstream-schema", "edge-downstream-schema", "source-title", "target-title"])) : e.note ? (w(), ue(l5, {
        key: 2,
        note: e.note,
        onUpdateNote: H[17] || (H[17] = (K) => i("update-note", K)),
        onRemoveNote: H[18] || (H[18] = (K) => i("remove-note"))
      }, null, 8, ["note"])) : Y("", !0)
    ]));
  }
}), u6 = {
  key: 0,
  class: "wf-sim-field"
}, c6 = {
  key: 1,
  class: "wf-sim-note"
}, d6 = /* @__PURE__ */ Ce({
  __name: "RunWithInputDialog",
  props: {
    schema: {},
    modelValue: {},
    resetKey: {},
    hasFields: { type: Boolean },
    valid: { type: Boolean },
    errorMessage: {},
    canRun: { type: Boolean }
  },
  emits: ["close", "run", "update:modelValue", "valid"],
  setup(e, { emit: t }) {
    const n = t;
    function i(o) {
      o || n("close");
    }
    return (o, r) => (w(), ue(f(Ut), {
      visible: !0,
      modal: "",
      "dismissable-mask": "",
      header: "Run with input",
      class: "wf-sim-pop",
      "onUpdate:visible": i
    }, {
      footer: ae(() => [
        V(f(ye), {
          label: "Cancel",
          severity: "secondary",
          outlined: "",
          onClick: r[2] || (r[2] = (s) => n("close"))
        }),
        V(f(ye), {
          disabled: !e.canRun,
          onClick: r[3] || (r[3] = (s) => n("run"))
        }, {
          default: ae(() => [
            V(f(se), {
              icon: "tabler:player-play",
              "aria-hidden": "true"
            }),
            r[6] || (r[6] = v("span", null, "Run", -1))
          ]),
          _: 1
        }, 8, ["disabled"])
      ]),
      default: ae(() => [
        r[7] || (r[7] = v("p", { class: "wf-sim-hint" }, "Try this Workflow with the input below. It checks the expected input and does not publish your changes.", -1)),
        e.hasFields ? (w(), C("div", u6, [
          r[4] || (r[4] = v("span", { class: "wf-sim-label" }, "Input", -1)),
          V(ql, {
            mode: "value",
            schema: e.schema,
            "model-value": e.modelValue,
            "reset-key": e.resetKey,
            rows: 7,
            placeholder: '{ "key": "value" }',
            "onUpdate:modelValue": r[0] || (r[0] = (s) => n("update:modelValue", s)),
            onValid: r[1] || (r[1] = (s) => n("valid", s))
          }, null, 8, ["schema", "model-value", "reset-key"])
        ])) : (w(), C("p", c6, "This Workflow needs no input.")),
        e.valid ? Y("", !0) : (w(), ue(f(Xe), {
          key: 2,
          class: "wf-sim-err",
          severity: "error",
          closable: !1
        }, {
          default: ae(() => [...r[5] || (r[5] = [
            me("Fix the JSON above before running.", -1)
          ])]),
          _: 1
        })),
        e.errorMessage ? (w(), ue(f(Xe), {
          key: 3,
          class: "wf-sim-err",
          severity: "error",
          closable: !1
        }, {
          default: ae(() => [
            me(j(e.errorMessage), 1)
          ]),
          _: 1
        })) : Y("", !0)
      ]),
      _: 1
    }));
  }
});
function _g(e) {
  const t = G(null);
  let n = null;
  function i() {
    const o = t.value?.getBoundingClientRect();
    !o || o.width <= 0 || o.height <= 0 || e({ width: o.width, height: o.height });
  }
  return je(async () => {
    await ze(), i(), !(typeof ResizeObserver > "u" || !t.value) && (n = new ResizeObserver(i), n.observe(t.value));
  }), rt(() => {
    n?.disconnect(), n = null;
  }), { overlayEl: t };
}
const Gf = "Mapped automatically", Xa = "Mapped automatically — view", f6 = "Click to open the full mapper.";
function p6(e) {
  return `Mapped ${e} field${e === 1 ? "" : "s"} by name and type.`;
}
const h6 = "What should flow here?", Yf = "e.g. use the first search result’s link", v6 = "Describe what should happen — mapping, branching and failure routes are previewed before anything changes.", g6 = "Draft", m6 = "Drafting from your description — this can take up to a minute.", y6 = "Here’s the mapping I drafted", w6 = "Apply", Xf = "Open mapper", Kf = "Redraft", Zf = "Dismiss", Jf = "I couldn’t draft that connection — edit your description and try again, or open the mapper to continue by hand.", b6 = "The connection stays — it needs a mapping before this Workflow can run.", k6 = { class: "wf-intent-hd" }, _6 = {
  key: 0,
  class: "wf-intent-needs"
}, $6 = {
  key: 1,
  class: "wf-intent-note"
}, E6 = {
  key: 2,
  class: "wf-intent-help"
}, x6 = { class: "wf-intent-foot" }, S6 = { class: "wf-intent-hd" }, C6 = {
  key: 0,
  class: "wf-intent-summary"
}, N6 = {
  key: 1,
  class: "wf-intent-rows"
}, I6 = { class: "wf-intent-src" }, M6 = { class: "wf-intent-tgt" }, T6 = {
  key: 1,
  class: "wf-intent-raw"
}, O6 = {
  key: 2,
  class: "wf-intent-topology"
}, A6 = { class: "wf-intent-step" }, R6 = { class: "wf-intent-raw" }, D6 = {
  key: 3,
  class: "wf-intent-topology"
}, P6 = {
  key: 4,
  class: "wf-intent-topology"
}, L6 = { class: "wf-intent-step" }, B6 = { class: "wf-intent-foot" }, V6 = { class: "wf-intent-hd wf-intent-hd--err" }, F6 = { class: "wf-intent-help" }, z6 = { class: "wf-intent-foot" }, H6 = /* @__PURE__ */ Ce({
  __name: "EdgeIntentPopover",
  props: {
    workflowId: {},
    edge: {},
    availableSteps: {}
  },
  emits: ["accept", "suggest-node", "open-mapper", "dismiss", "measure"],
  setup(e, { emit: t }) {
    const n = e, i = t, { overlayEl: o } = _g((N) => i("measure", N)), r = G("intent"), s = G(""), a = G(null), l = G(""), c = G(null);
    let u = null;
    function d() {
      const N = c.value?.$el;
      N instanceof HTMLInputElement && N.focus();
    }
    je(() => ze(d));
    function h() {
      u?.abort(), u = null, r.value = "intent", s.value = "", a.value = null, l.value = "", ze(d);
    }
    Ne(() => n.edge.id, h), rt(() => u?.abort());
    const p = W(() => n.edge.unresolved.map((N) => N.title).filter(Boolean)), g = W(() => {
      const N = a.value?.kind === "mapping" ? a.value.transform : "", _ = fv(N);
      return _ && _.length ? _ : null;
    }), b = W(() => a.value?.kind === "condition" ? "Add a Condition?" : a.value?.kind === "failure_route" ? "Use the Failed route?" : a.value?.kind === "insert_node" ? "Suggested step" : y6), y = W(() => a.value?.kind === "condition" ? "tabler:arrows-split-2" : a.value?.kind === "failure_route" ? "tabler:route-x-2" : a.value?.kind === "insert_node" ? "tabler:box-padding" : "tabler:sparkles"), E = W(() => a.value?.kind === "condition" ? "Add Condition" : a.value?.kind === "failure_route" ? "Use Failed route" : a.value?.kind === "insert_node" ? "Show in palette" : w6);
    async function S() {
      const N = s.value.trim();
      if (!N || r.value === "drafting") return;
      u?.abort();
      const _ = new AbortController(), T = n.edge.id;
      u = _, r.value = "drafting", l.value = "";
      const M = await KL(
        n.workflowId,
        { id: n.edge.id, source_id: n.edge.sourceId, target_id: n.edge.targetId },
        n.edge.sourceSchema,
        n.edge.targetSchema,
        N,
        n.edge.sourceFailureAvailable,
        n.availableSteps,
        {},
        _.signal
      );
      _.signal.aborted || u !== _ || n.edge.id !== T || (u = null, JL(M) ? (a.value = M, r.value = "preview") : (l.value = M.error || Jf, r.value = "error"));
    }
    function $() {
      const N = a.value;
      N && (N.kind === "insert_node" ? i("suggest-node", N.block_id) : (N.kind !== "failure_route" || N.available) && i("accept", N));
    }
    function m() {
      r.value = "intent", ze(d);
    }
    return (N, _) => (w(), C("div", {
      ref_key: "overlayEl",
      ref: o,
      class: "wf-intent",
      role: "region",
      "aria-label": "Describe this connection",
      onKeydown: _[6] || (_[6] = nt(Re((T) => i("dismiss"), ["stop", "prevent"]), ["esc"])),
      onPointerdown: _[7] || (_[7] = Re(() => {
      }, ["stop"]))
    }, [
      V(f(ye), {
        class: "wf-intent-x",
        text: "",
        rounded: "",
        severity: "secondary",
        "aria-label": "Dismiss",
        title: f(Zf),
        onClick: _[0] || (_[0] = (T) => i("dismiss"))
      }, {
        default: ae(() => [
          V(f(se), {
            icon: "tabler:x",
            "aria-hidden": "true"
          })
        ]),
        _: 1
      }, 8, ["title"]),
      r.value === "intent" || r.value === "drafting" ? (w(), C(de, { key: 0 }, [
        v("div", k6, [
          V(f(se), {
            icon: "tabler:wand",
            "aria-hidden": "true"
          }),
          v("span", null, j(f(h6)), 1)
        ]),
        p.value.length ? (w(), C("p", _6, [
          _[8] || (_[8] = me("Needs ", -1)),
          v("strong", null, j(p.value.join(", ")), 1),
          _[9] || (_[9] = me(".", -1))
        ])) : Y("", !0),
        V(f(ct), {
          ref_key: "inputEl",
          ref: c,
          modelValue: s.value,
          "onUpdate:modelValue": _[1] || (_[1] = (T) => s.value = T),
          class: "wf-intent-input",
          placeholder: f(Yf),
          disabled: r.value === "drafting",
          "aria-label": "What should flow across this connection",
          onKeydown: nt(Re(S, ["prevent"]), ["enter"])
        }, null, 8, ["modelValue", "placeholder", "disabled", "onKeydown"]),
        r.value === "drafting" ? (w(), C("p", $6, [
          V(f(xt), {
            class: "wf-status-spinner",
            "stroke-width": "4",
            "aria-label": "Drafting connection"
          }),
          me(" " + j(f(m6)), 1)
        ])) : (w(), C("p", E6, j(f(v6)), 1)),
        v("div", x6, [
          V(f(ye), {
            severity: "secondary",
            outlined: "",
            onClick: _[2] || (_[2] = (T) => i("dismiss"))
          }, {
            default: ae(() => [
              me(j(f(Zf)), 1)
            ]),
            _: 1
          }),
          V(f(ye), {
            class: "wf-intent-submit",
            disabled: !s.value.trim() || r.value === "drafting",
            loading: r.value === "drafting",
            onClick: S
          }, {
            default: ae(() => [
              r.value !== "drafting" ? (w(), ue(f(se), {
                key: 0,
                icon: "tabler:sparkles",
                "aria-hidden": "true"
              })) : Y("", !0),
              v("span", null, j(f(g6)), 1)
            ]),
            _: 1
          }, 8, ["disabled", "loading"])
        ])
      ], 64)) : r.value === "preview" ? (w(), C(de, { key: 1 }, [
        v("div", S6, [
          V(f(se), {
            icon: y.value,
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          v("span", null, j(b.value), 1)
        ]),
        a.value?.summary ? (w(), C("p", C6, j(a.value.summary), 1)) : Y("", !0),
        a.value?.kind === "mapping" ? (w(), C("div", N6, [
          g.value && g.value.length ? (w(!0), C(de, { key: 0 }, Te(g.value, (T) => (w(), C("div", {
            key: T.key,
            class: "wf-intent-row"
          }, [
            v("code", I6, j(T.rhs), 1),
            V(f(se), {
              icon: "tabler:arrow-right",
              "aria-hidden": "true"
            }),
            v("code", M6, j(T.key), 1)
          ]))), 128)) : (w(), C("code", T6, j(a.value.transform), 1))
        ])) : a.value?.kind === "condition" ? (w(), C("div", O6, [
          v("span", A6, [
            V(f(se), {
              icon: "tabler:arrows-split-2",
              "aria-hidden": "true"
            }),
            _[10] || (_[10] = me("Condition", -1))
          ]),
          v("code", R6, j(a.value.predicate), 1),
          _[11] || (_[11] = v("p", { class: "wf-intent-help" }, "The current connection becomes the True path. The False path stays visible for you to connect.", -1))
        ])) : a.value?.kind === "failure_route" ? (w(), C("div", D6, [
          v("span", {
            class: _e(["wf-intent-step", !a.value.available && "is-unavailable"])
          }, [
            V(f(se), {
              icon: "tabler:route-x-2",
              "aria-hidden": "true"
            }),
            _[12] || (_[12] = me("Failed", -1))
          ], 2),
          a.value.available ? Y("", !0) : (w(), ue(f(Xe), {
            key: 0,
            class: "wf-intent-err",
            severity: "warn",
            closable: !1
          }, {
            default: ae(() => [..._[13] || (_[13] = [
              me("This step has no Failed output to connect.", -1)
            ])]),
            _: 1
          }))
        ])) : a.value?.kind === "insert_node" ? (w(), C("div", P6, [
          v("span", L6, [
            V(f(se), {
              icon: "tabler:box-padding",
              "aria-hidden": "true"
            }),
            me(j(a.value.block_title), 1)
          ]),
          _[14] || (_[14] = v("p", { class: "wf-intent-help" }, "This is an existing Workflow step. Choose it from the palette before the graph changes.", -1))
        ])) : Y("", !0),
        v("div", B6, [
          V(f(ye), {
            severity: "secondary",
            outlined: "",
            onClick: m
          }, {
            default: ae(() => [
              me(j(f(Kf)), 1)
            ]),
            _: 1
          }),
          a.value?.kind === "mapping" ? (w(), ue(f(ye), {
            key: 0,
            severity: "secondary",
            outlined: "",
            onClick: _[3] || (_[3] = (T) => i("open-mapper"))
          }, {
            default: ae(() => [
              me(j(f(Xf)), 1)
            ]),
            _: 1
          })) : Y("", !0),
          V(f(ye), {
            class: "wf-intent-submit",
            disabled: a.value?.kind === "failure_route" && !a.value.available,
            onClick: $
          }, {
            default: ae(() => [
              V(f(se), {
                icon: "tabler:check",
                "aria-hidden": "true"
              }),
              v("span", null, j(E.value), 1)
            ]),
            _: 1
          }, 8, ["disabled"])
        ])
      ], 64)) : (w(), C(de, { key: 2 }, [
        v("div", V6, [
          V(f(se), {
            icon: "tabler:alert-triangle",
            "aria-hidden": "true"
          }),
          _[15] || (_[15] = v("span", null, "Couldn’t draft that", -1))
        ]),
        V(f(Xe), {
          class: "wf-intent-err",
          severity: "error",
          closable: !1
        }, {
          default: ae(() => [
            me(j(l.value || f(Jf)), 1)
          ]),
          _: 1
        }),
        V(f(ct), {
          ref_key: "inputEl",
          ref: c,
          modelValue: s.value,
          "onUpdate:modelValue": _[4] || (_[4] = (T) => s.value = T),
          class: "wf-intent-input",
          placeholder: f(Yf),
          "aria-label": "What should flow across this connection",
          onKeydown: nt(Re(S, ["prevent"]), ["enter"])
        }, null, 8, ["modelValue", "placeholder", "onKeydown"]),
        v("p", F6, j(f(b6)), 1),
        v("div", z6, [
          V(f(ye), {
            severity: "secondary",
            outlined: "",
            onClick: _[5] || (_[5] = (T) => i("open-mapper"))
          }, {
            default: ae(() => [
              me(j(f(Xf)), 1)
            ]),
            _: 1
          }),
          V(f(ye), {
            class: "wf-intent-submit",
            disabled: !s.value.trim(),
            onClick: S
          }, {
            default: ae(() => [
              V(f(se), {
                icon: "tabler:refresh",
                "aria-hidden": "true"
              }),
              v("span", null, j(f(Kf)), 1)
            ]),
            _: 1
          }, 8, ["disabled"])
        ])
      ], 64))
    ], 544));
  }
}), U6 = { class: "wf-automap-hd" }, q6 = { class: "wf-automap-title" }, W6 = { class: "wf-automap-count" }, j6 = { class: "wf-automap-pairs" }, G6 = ["title"], Y6 = { class: "wf-automap-src" }, X6 = { class: "wf-automap-tgt" }, K6 = { class: "wf-automap-hint" }, Z6 = { class: "wf-automap-tracelbl" }, J6 = {
  key: 0,
  class: "wf-automap-why"
}, Q6 = 2600, eB = 1200, tB = /* @__PURE__ */ Ce({
  __name: "AutoMapReveal",
  props: {
    entry: {}
  },
  emits: ["open", "dismiss", "measure"],
  setup(e, { emit: t }) {
    const n = e, i = t, { overlayEl: o } = _g((p) => i("measure", p)), r = G("reveal"), s = G(!1);
    let a = null;
    const l = W(() => n.entry.result.fields), c = W(() => p6(l.value.length));
    function u(p) {
      a && clearTimeout(a), a = setTimeout(() => {
        r.value = "trace";
      }, p);
    }
    function d() {
      a && (clearTimeout(a), a = null);
    }
    function h() {
      r.value === "reveal" && u(eB);
    }
    return je(() => u(Q6)), rt(() => {
      a && clearTimeout(a);
    }), (p, g) => (w(), C("div", {
      ref_key: "overlayEl",
      ref: o,
      class: "wf-automap",
      onPointerdown: g[7] || (g[7] = Re(() => {
      }, ["stop"]))
    }, [
      r.value === "reveal" ? (w(), ue(f(ye), {
        key: 0,
        class: "wf-automap-card",
        severity: "secondary",
        outlined: "",
        "aria-label": `${f(Gf)}. ${c.value}. Open mapping`,
        onMouseenter: d,
        onMouseleave: h,
        onClick: g[0] || (g[0] = (b) => i("open", e.entry.id))
      }, {
        default: ae(() => [
          v("span", U6, [
            V(f(se), {
              icon: "tabler:wand",
              "aria-hidden": "true"
            }),
            v("span", q6, j(f(Gf)), 1),
            v("span", W6, j(c.value), 1)
          ]),
          v("span", j6, [
            (w(!0), C(de, null, Te(l.value, (b) => (w(), C("span", {
              key: b.key,
              class: "wf-automap-pair",
              title: b.why
            }, [
              v("code", Y6, j(b.sourceName), 1),
              V(f(se), {
                icon: "tabler:arrow-right",
                "aria-hidden": "true"
              }),
              v("code", X6, j(b.title), 1)
            ], 8, G6))), 128))
          ]),
          v("span", K6, j(f(f6)), 1)
        ]),
        _: 1
      }, 8, ["aria-label"])) : (w(), C("div", {
        key: 1,
        class: _e(["wf-automap-trace", { "is-open": s.value }]),
        onMouseenter: g[3] || (g[3] = (b) => s.value = !0),
        onMouseleave: g[4] || (g[4] = (b) => s.value = !1),
        onFocusin: g[5] || (g[5] = (b) => s.value = !0),
        onFocusout: g[6] || (g[6] = (b) => s.value = !1)
      }, [
        V(f(ye), {
          class: "wf-automap-tracebtn",
          text: "",
          rounded: "",
          severity: "secondary",
          "aria-label": f(Xa),
          title: f(Xa),
          onClick: g[1] || (g[1] = (b) => i("open", e.entry.id))
        }, {
          default: ae(() => [
            V(f(se), {
              icon: "tabler:wand",
              "aria-hidden": "true"
            }),
            v("span", Z6, j(f(Xa)), 1)
          ]),
          _: 1
        }, 8, ["aria-label", "title"]),
        V(f(ye), {
          class: "wf-automap-tracex",
          text: "",
          rounded: "",
          severity: "secondary",
          "aria-label": "Dismiss automatic mapping explanation",
          onClick: g[2] || (g[2] = (b) => i("dismiss", e.entry.id))
        }, {
          default: ae(() => [
            V(f(se), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }),
        s.value ? (w(), C("div", J6, [
          (w(!0), C(de, null, Te(l.value, (b) => (w(), C("p", {
            key: b.key,
            class: "wf-automap-whyline"
          }, j(b.why), 1))), 128))
        ])) : Y("", !0)
      ], 34))
    ], 544));
  }
}), nB = { class: "wf-top" }, oB = { class: "wf-top-identity" }, iB = ["title"], rB = {
  key: 1,
  class: "wf-top-slash",
  "aria-hidden": "true"
}, sB = ["title"], aB = { class: "wf-top-status-full" }, lB = { class: "wf-top-status-short" }, uB = {
  key: 3,
  class: "wf-top-count"
}, cB = { class: "wf-toolbar-menu-wrap" }, dB = ["disabled"], fB = ["aria-pressed"], pB = { class: "wf-toolbar-menu-wrap" }, hB = ["disabled"], vB = /* @__PURE__ */ Ce({
  __name: "CanvasToolbar",
  props: {
    workflowTitle: {},
    workflowFolder: {},
    hasDraftChanges: { type: Boolean },
    paletteOpen: { type: Boolean },
    countLabel: {},
    canUndo: { type: Boolean },
    canRedo: { type: Boolean },
    viewingRun: { type: Boolean },
    layoutDir: {},
    runsOpen: { type: Boolean },
    runActive: { type: Boolean },
    simBusy: { type: Boolean },
    publishedVersion: {},
    exportBusy: { type: Boolean },
    historyOpen: { type: Boolean },
    publishBusy: { type: Boolean }
  },
  emits: ["back", "toggle-palette", "undo", "redo", "fit", "auto-layout", "toggle-direction", "edit-connections", "toggle-runs", "add-trigger", "share", "run-published", "run", "export", "toggle-history", "publish"],
  setup(e, { emit: t }) {
    const n = e, i = W(() => zv(n.publishedVersion)), o = W(() => i.value ? "Choose when this Workflow runs" : _l), r = W(() => i.value ? "Add trigger" : `Add trigger unavailable. ${_l}.`), s = W(() => n.publishedVersion > 0 && !n.hasDraftChanges ? {
      tone: "published",
      full: `v${n.publishedVersion} Published`,
      short: `v${n.publishedVersion}`
    } : n.publishedVersion > 0 && n.hasDraftChanges ? {
      tone: "draft",
      full: `v${n.publishedVersion} · Draft`,
      short: `v${n.publishedVersion}*`
    } : {
      tone: "draft",
      full: "Draft",
      short: "Draft"
    }), a = t;
    function l($) {
      return $.currentTarget instanceof HTMLElement ? $.currentTarget : null;
    }
    function c() {
      const $ = G(!1), m = G(null), N = G(null);
      async function _() {
        $.value = !$.value, $.value && (await ze(), N.value?.querySelector("button:not(:disabled)")?.focus());
      }
      function T(D = !1) {
        $.value && ($.value = !1, D && ze(() => m.value?.focus()));
      }
      async function M(D) {
        $.value = !1, await ze(), m.value?.focus(), D();
      }
      function A(D) {
        if (D.key === "Escape") {
          D.preventDefault(), T(!0);
          return;
        }
        if (D.key !== "ArrowDown" && D.key !== "ArrowUp" && D.key !== "Home" && D.key !== "End") return;
        const z = Array.from(N.value?.querySelectorAll("button:not(:disabled)") || []);
        if (!z.length) return;
        D.preventDefault();
        const R = z.indexOf(document.activeElement), J = D.key === "Home" ? 0 : D.key === "End" ? z.length - 1 : D.key === "ArrowDown" ? (R + 1 + z.length) % z.length : (R - 1 + z.length) % z.length;
        z[J].focus();
      }
      return { open: $, button: m, menu: N, toggle: _, close: T, choose: M, onKeydown: A };
    }
    const u = c(), d = c();
    async function h() {
      d.close(), await u.toggle();
    }
    async function p() {
      u.close(), await d.toggle();
    }
    function g($) {
      if ($ instanceof HTMLElement) return $;
      const m = $?.$el;
      return m instanceof HTMLElement ? m : null;
    }
    function b($) {
      u.button.value = g($);
    }
    function y($) {
      u.menu.value = g($);
    }
    function E($) {
      d.button.value = g($);
    }
    function S($) {
      d.menu.value = g($);
    }
    return ($, m) => (w(), C("header", nB, [
      v("div", oB, [
        V(f(ye), {
          severity: "secondary",
          text: "",
          rounded: "",
          title: "Back to Workflows",
          "aria-label": "Back to Workflows",
          onClick: m[0] || (m[0] = (N) => a("back"))
        }, {
          default: ae(() => [
            V(f(se), {
              icon: "tabler:arrow-left",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }),
        e.workflowFolder ? (w(), C("span", {
          key: 0,
          class: "wf-top-folder",
          title: e.workflowFolder
        }, [
          V(f(se), {
            icon: "tabler:folder",
            "aria-hidden": "true"
          }),
          v("span", null, j(e.workflowFolder), 1)
        ], 8, iB)) : Y("", !0),
        e.workflowFolder && e.workflowTitle ? (w(), C("span", rB, "/")) : Y("", !0),
        e.workflowTitle ? (w(), C("span", {
          key: 2,
          class: "wf-top-title",
          title: e.workflowTitle
        }, j(e.workflowTitle), 9, sB)) : Y("", !0),
        v("span", {
          class: _e(["wf-top-status", `is-${s.value.tone}`])
        }, [
          m[20] || (m[20] = v("span", {
            class: "wf-top-status-dot",
            "aria-hidden": "true"
          }, null, -1)),
          v("span", aB, j(s.value.full), 1),
          v("span", lB, j(s.value.short), 1)
        ], 2),
        e.countLabel ? (w(), C("span", uB, j(e.countLabel), 1)) : Y("", !0)
      ]),
      m[32] || (m[32] = v("div", { class: "wf-top-spacer" }, null, -1)),
      V(f(wb), { class: "wf-edit-actions" }, {
        default: ae(() => [
          V(f(ye), {
            severity: "secondary",
            outlined: "",
            disabled: !e.canUndo || e.viewingRun,
            title: "Undo (⌘Z)",
            "aria-label": "Undo",
            onClick: m[1] || (m[1] = (N) => a("undo"))
          }, {
            default: ae(() => [
              V(f(se), {
                icon: "tabler:arrow-back-up",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }, 8, ["disabled"]),
          V(f(ye), {
            severity: "secondary",
            outlined: "",
            disabled: !e.canRedo || e.viewingRun,
            title: "Redo (⌘⇧Z)",
            "aria-label": "Redo",
            onClick: m[2] || (m[2] = (N) => a("redo"))
          }, {
            default: ae(() => [
              V(f(se), {
                icon: "tabler:arrow-forward-up",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }, 8, ["disabled"]),
          V(f(ye), {
            severity: "secondary",
            outlined: "",
            disabled: e.viewingRun,
            title: "Edit connections",
            "aria-label": "Edit connections",
            onClick: m[3] || (m[3] = (N) => a("edit-connections", l(N)))
          }, {
            default: ae(() => [
              V(f(se), {
                icon: "tabler:arrows-join-2",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }, 8, ["disabled"])
        ]),
        _: 1
      }),
      m[33] || (m[33] = v("span", { class: "wf-vsep" }, null, -1)),
      v("div", cB, [
        V(f(ye), {
          ref: b,
          class: "wf-toolbar-compactable",
          severity: "secondary",
          outlined: !f(u).open.value,
          title: "View controls",
          "aria-label": "View controls",
          "aria-haspopup": "menu",
          "aria-expanded": f(u).open.value,
          onClick: h
        }, {
          default: ae(() => [
            V(f(se), {
              icon: "tabler:layout-grid",
              "aria-hidden": "true"
            }),
            m[21] || (m[21] = v("span", null, "View", -1))
          ]),
          _: 1
        }, 8, ["outlined", "aria-expanded"]),
        f(u).open.value ? (w(), C("div", {
          key: 0,
          class: "wf-toolbar-menu-backdrop",
          onClick: m[4] || (m[4] = (N) => f(u).close())
        })) : Y("", !0),
        f(u).open.value ? (w(), C("div", {
          key: 1,
          ref: y,
          class: "wf-toolbar-menu",
          role: "menu",
          "aria-label": "View controls",
          onKeydown: m[9] || (m[9] = //@ts-ignore
          (...N) => f(u).onKeydown && f(u).onKeydown(...N))
        }, [
          v("button", {
            role: "menuitem",
            onClick: m[5] || (m[5] = (N) => f(u).choose(() => a("fit")))
          }, [
            V(f(se), {
              icon: "tabler:maximize",
              "aria-hidden": "true"
            }),
            m[22] || (m[22] = me("Fit view", -1))
          ]),
          v("button", {
            role: "menuitem",
            disabled: e.viewingRun,
            onClick: m[6] || (m[6] = (N) => f(u).choose(() => a("auto-layout")))
          }, [
            V(f(se), {
              icon: "tabler:layout-distribute-vertical",
              "aria-hidden": "true"
            }),
            m[23] || (m[23] = me("Auto layout", -1))
          ], 8, dB),
          v("button", {
            role: "menuitem",
            onClick: m[7] || (m[7] = (N) => f(u).choose(() => a("toggle-direction")))
          }, [
            V(f(se), {
              icon: e.layoutDir === "TB" ? "tabler:arrow-right" : "tabler:arrow-down",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            me("Lay out " + j(e.layoutDir === "TB" ? "left to right" : "top to bottom"), 1)
          ]),
          m[24] || (m[24] = v("span", {
            class: "wf-toolbar-menu-sep",
            role: "separator"
          }, null, -1)),
          v("button", {
            role: "menuitem",
            "data-testid": "palette-toggle",
            "aria-pressed": e.paletteOpen,
            onClick: m[8] || (m[8] = (N) => f(u).choose(() => a("toggle-palette")))
          }, [
            V(f(se), {
              icon: e.paletteOpen ? "tabler:layout-sidebar-left-collapse" : "tabler:layout-sidebar-left-expand",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            me(j(e.paletteOpen ? "Hide steps" : "Show steps"), 1)
          ], 8, fB)
        ], 544)) : Y("", !0)
      ]),
      V(f(ye), {
        class: "wf-toolbar-compactable",
        severity: "secondary",
        outlined: !(e.runsOpen || e.viewingRun),
        title: "Past runs",
        "aria-label": "Past runs",
        onClick: m[10] || (m[10] = (N) => a("toggle-runs", l(N)))
      }, {
        default: ae(() => [
          V(f(se), {
            icon: "tabler:history",
            "aria-hidden": "true"
          }),
          m[25] || (m[25] = v("span", null, "Past runs", -1))
        ]),
        _: 1
      }, 8, ["outlined"]),
      V(f(ye), {
        class: "wf-toolbar-compactable wf-hide-phone",
        severity: "secondary",
        outlined: !e.historyOpen,
        title: "Version history",
        "aria-label": "Versions",
        onClick: m[11] || (m[11] = (N) => a("toggle-history", l(N)))
      }, {
        default: ae(() => [
          V(f(se), {
            icon: "tabler:versions",
            "aria-hidden": "true"
          }),
          m[26] || (m[26] = v("span", null, "Versions", -1))
        ]),
        _: 1
      }, 8, ["outlined"]),
      m[34] || (m[34] = v("span", { class: "wf-vsep" }, null, -1)),
      V(f(ye), {
        class: "wf-toolbar-compactable wf-hide-phone",
        severity: "secondary",
        outlined: "",
        disabled: !i.value,
        title: o.value,
        "aria-label": r.value,
        onClick: m[12] || (m[12] = (N) => a("add-trigger", l(N)))
      }, {
        default: ae(() => [
          V(f(se), {
            icon: "tabler:plug-connected",
            "aria-hidden": "true"
          }),
          m[27] || (m[27] = v("span", null, "Add trigger", -1))
        ]),
        _: 1
      }, 8, ["disabled", "title", "aria-label"]),
      m[35] || (m[35] = v("div", { class: "wf-top-spacer" }, null, -1)),
      e.viewingRun && e.runActive ? Y("", !0) : (w(), ue(f(ye), {
        key: 0,
        severity: e.runActive ? "secondary" : void 0,
        disabled: e.simBusy,
        loading: e.simBusy,
        title: e.runActive ? "Close the run view. The run itself keeps going." : "Run with an input",
        onClick: m[13] || (m[13] = (N) => a("run", l(N)))
      }, {
        default: ae(() => [
          e.simBusy ? Y("", !0) : (w(), ue(f(se), {
            key: 0,
            icon: e.runActive ? "tabler:x" : "tabler:player-play",
            "aria-hidden": "true"
          }, null, 8, ["icon"])),
          v("span", null, j(e.runActive ? "Close run" : "Run"), 1)
        ]),
        _: 1
      }, 8, ["severity", "disabled", "loading", "title"])),
      V(f(ye), {
        class: "wf-run-published-btn",
        severity: "secondary",
        outlined: "",
        "aria-label": "Run published",
        disabled: !e.publishedVersion || e.viewingRun,
        title: "Run a published version with a selected account",
        onClick: m[14] || (m[14] = (N) => a("run-published", l(N)))
      }, {
        default: ae(() => [...m[28] || (m[28] = [
          me("Run published", -1)
        ])]),
        _: 1
      }, 8, ["disabled"]),
      v("div", pB, [
        V(f(ye), {
          ref: E,
          text: "",
          rounded: "",
          severity: f(d).open.value ? void 0 : "secondary",
          title: "More workflow actions",
          "aria-label": "More workflow actions",
          "aria-haspopup": "menu",
          "aria-expanded": f(d).open.value,
          onClick: p
        }, {
          default: ae(() => [
            V(f(se), {
              icon: "tabler:dots",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["severity", "aria-expanded"]),
        f(d).open.value ? (w(), C("div", {
          key: 0,
          class: "wf-toolbar-menu-backdrop",
          onClick: m[15] || (m[15] = (N) => f(d).close())
        })) : Y("", !0),
        f(d).open.value ? (w(), C("div", {
          key: 1,
          ref: S,
          class: "wf-toolbar-menu",
          role: "menu",
          "aria-label": "More workflow actions",
          onKeydown: m[18] || (m[18] = //@ts-ignore
          (...N) => f(d).onKeydown && f(d).onKeydown(...N))
        }, [
          v("button", {
            role: "menuitem",
            onClick: m[16] || (m[16] = (N) => f(d).choose(() => a("share", f(d).button.value)))
          }, [
            V(f(se), {
              icon: "tabler:share",
              "aria-hidden": "true"
            }),
            m[29] || (m[29] = me("Share", -1))
          ]),
          v("button", {
            role: "menuitem",
            disabled: !e.publishedVersion || e.exportBusy,
            onClick: m[17] || (m[17] = (N) => f(d).choose(() => a("export")))
          }, [
            V(f(se), {
              icon: "tabler:download",
              "aria-hidden": "true"
            }),
            m[30] || (m[30] = me("Export", -1))
          ], 8, hB)
        ], 544)) : Y("", !0)
      ]),
      V(f(ye), {
        class: "wf-publish-btn",
        severity: "secondary",
        outlined: "",
        disabled: e.publishBusy,
        loading: e.publishBusy,
        title: "Publish this workflow",
        onClick: m[19] || (m[19] = (N) => a("publish"))
      }, {
        default: ae(() => [
          e.publishBusy ? Y("", !0) : (w(), ue(f(se), {
            key: 0,
            icon: "tabler:rocket",
            "aria-hidden": "true"
          })),
          m[31] || (m[31] = v("span", null, "Publish", -1))
        ]),
        _: 1
      }, 8, ["disabled", "loading"])
    ]));
  }
}), gB = { class: "kx-modal-head-icon" }, mB = { class: "kx-modal-body" }, yB = {
  class: "wf-connections-form",
  "aria-describedby": "wf-connection-help"
}, wB = { class: "wf-connections-field" }, bB = {
  key: 0,
  id: "wf-connection-source-error",
  role: "alert"
}, kB = { class: "wf-connections-field" }, _B = {
  key: 0,
  id: "wf-connection-target-error",
  role: "alert"
}, $B = {
  class: "wf-connections-existing",
  "aria-labelledby": "wf-connections-existing-title"
}, EB = { key: 1 }, xB = /* @__PURE__ */ Ce({
  __name: "ConnectionEditorDialog",
  props: {
    sources: {},
    targets: {},
    edges: {},
    targetHandle: {},
    disabled: { type: Boolean }
  },
  emits: ["close", "create", "remove"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = {
      header: { class: "kx-modal-head" },
      content: { style: "padding: 0" },
      footer: { class: "kx-modal-foot" }
    }, r = G(null), s = G(null), a = G(!1), l = W(() => n.sources.find((b) => b.key === r.value)), c = W(() => n.targets.filter((b) => b.nodeId !== l.value?.nodeId)), u = W(() => a.value && !l.value), d = W(() => a.value && !s.value);
    Ne(r, () => {
      c.value.some((b) => b.nodeId === s.value) || (s.value = null);
    });
    function h(b) {
      b || i("close");
    }
    function p(b) {
      b.composedPath().find((E) => E instanceof HTMLElement && E.getAttribute("role") === "combobox")?.getAttribute("aria-expanded") !== "true" && i("close");
    }
    function g() {
      a.value = !0;
      const b = l.value;
      !b || !s.value || (i("create", {
        source: b.nodeId,
        sourceHandle: b.handle,
        target: s.value,
        targetHandle: n.targetHandle
      }), i("close"));
    }
    return (b, y) => (w(), ue(f(Ut), {
      visible: !0,
      modal: "",
      "dismissable-mask": "",
      class: "kx-modal wf-connections-modal",
      pt: o,
      "aria-label": "Edit connections",
      "aria-labelledby": null,
      "onUpdate:visible": h,
      onKeydownCapture: nt(p, ["esc"])
    }, {
      header: ae(() => [
        v("span", gB, [
          V(f(se), {
            icon: "tabler:arrows-join-2",
            "aria-hidden": "true"
          })
        ]),
        y[3] || (y[3] = v("div", { class: "kx-modal-head-text" }, [
          v("div", { class: "kx-modal-head-title" }, "Edit connections"),
          v("div", {
            id: "wf-connection-help",
            class: "kx-modal-head-sub"
          }, " Create a connection without dragging on the canvas, or remove an existing connection below. ")
        ], -1))
      ]),
      footer: ae(() => [
        V(f(ye), {
          severity: "secondary",
          outlined: "",
          onClick: y[2] || (y[2] = (E) => i("close"))
        }, {
          default: ae(() => [...y[8] || (y[8] = [
            me("Close", -1)
          ])]),
          _: 1
        }),
        V(f(ye), {
          disabled: e.disabled,
          onClick: g
        }, {
          default: ae(() => [...y[9] || (y[9] = [
            me("Create connection", -1)
          ])]),
          _: 1
        }, 8, ["disabled"])
      ]),
      default: ae(() => [
        v("div", mB, [
          v("div", yB, [
            v("div", wB, [
              y[4] || (y[4] = v("label", { for: "wf-connection-source" }, [
                me("From "),
                v("span", { "aria-hidden": "true" }, "*")
              ], -1)),
              V(f(zt), {
                modelValue: r.value,
                "onUpdate:modelValue": y[0] || (y[0] = (E) => r.value = E),
                "input-id": "wf-connection-source",
                options: e.sources,
                "option-label": "label",
                "option-value": "key",
                placeholder: "Choose a step and output",
                invalid: u.value,
                "aria-required": "true",
                "aria-invalid": u.value,
                "aria-describedby": u.value ? "wf-connection-source-error" : void 0,
                pt: { label: { autofocus: !0 } }
              }, null, 8, ["modelValue", "options", "invalid", "aria-invalid", "aria-describedby"]),
              u.value ? (w(), C("small", bB, "Choose a source step and output.")) : Y("", !0)
            ]),
            v("div", kB, [
              y[5] || (y[5] = v("label", { for: "wf-connection-target" }, [
                me("To "),
                v("span", { "aria-hidden": "true" }, "*")
              ], -1)),
              V(f(zt), {
                modelValue: s.value,
                "onUpdate:modelValue": y[1] || (y[1] = (E) => s.value = E),
                "input-id": "wf-connection-target",
                options: c.value,
                "option-label": "label",
                "option-value": "nodeId",
                placeholder: "Choose a destination step",
                disabled: !l.value,
                invalid: d.value,
                "aria-required": "true",
                "aria-invalid": d.value,
                "aria-describedby": d.value ? "wf-connection-target-error" : void 0
              }, null, 8, ["modelValue", "options", "disabled", "invalid", "aria-invalid", "aria-describedby"]),
              d.value ? (w(), C("small", _B, "Choose a destination step.")) : Y("", !0)
            ])
          ]),
          v("section", $B, [
            y[7] || (y[7] = v("h3", { id: "wf-connections-existing-title" }, "Existing connections", -1)),
            e.edges.length ? (w(), C("ul", EB, [
              (w(!0), C(de, null, Te(e.edges, (E) => (w(), C("li", {
                key: E.id
              }, [
                v("span", null, j(E.label), 1),
                V(f(ye), {
                  text: "",
                  rounded: "",
                  severity: "danger",
                  disabled: e.disabled,
                  "aria-label": `Delete ${E.label}`,
                  title: "Delete connection",
                  onClick: (S) => i("remove", E.id)
                }, {
                  default: ae(() => [
                    V(f(se), {
                      icon: "tabler:trash",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }, 8, ["disabled", "aria-label", "onClick"])
              ]))), 128))
            ])) : (w(), ue(f(Xe), {
              key: 0,
              severity: "info",
              closable: !1
            }, {
              default: ae(() => [...y[6] || (y[6] = [
                me("There are no connections yet.", -1)
              ])]),
              _: 1
            }))
          ])
        ])
      ]),
      _: 1
    }));
  }
}), SB = { class: "wf-drop-search" }, CB = {
  class: "wf-drop-list",
  role: "listbox"
}, NB = ["aria-selected", "onMouseenter", "onClick"], IB = { class: "wf-drop-title" }, MB = { class: "wf-drop-cat" }, TB = {
  key: 0,
  class: "wf-drop-empty"
}, OB = /* @__PURE__ */ Ce({
  __name: "ConnectDropPicker",
  props: {
    items: {},
    x: {},
    y: {}
  },
  emits: ["pick", "close"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = G(""), r = G(0), s = G(null), a = W(() => {
      const d = o.value.trim().toLowerCase();
      return (d ? n.items.filter((p) => `${p.title} ${p.subtitle} ${p.category}`.toLowerCase().includes(d)) : n.items).slice(0, 12);
    });
    function l(d) {
      const h = a.value.length;
      h && (r.value = (r.value + d + h) % h);
    }
    function c() {
      const d = a.value[r.value];
      d && i("pick", d);
    }
    function u(d) {
      d.key === "ArrowDown" ? (d.preventDefault(), l(1)) : d.key === "ArrowUp" ? (d.preventDefault(), l(-1)) : d.key === "Enter" ? (d.preventDefault(), c()) : d.key === "Escape" ? (d.preventDefault(), d.stopPropagation(), i("close")) : r.value = 0;
    }
    return je(() => {
      ze(() => s.value?.focus());
    }), (d, h) => (w(), C(de, null, [
      v("div", {
        class: "wf-ctx-backdrop",
        onClick: h[0] || (h[0] = (p) => i("close")),
        onContextmenu: h[1] || (h[1] = Re((p) => i("close"), ["prevent"]))
      }, null, 32),
      v("div", {
        class: "wf-drop-picker",
        role: "dialog",
        "aria-label": "Add a connected step",
        style: Ge({ left: e.x + "px", top: e.y + "px" })
      }, [
        v("div", SB, [
          V(f(se), {
            icon: "tabler:search",
            "aria-hidden": "true"
          }),
          Vt(v("input", {
            ref_key: "inputEl",
            ref: s,
            "onUpdate:modelValue": h[2] || (h[2] = (p) => o.value = p),
            placeholder: "Add a step…",
            onKeydown: u
          }, null, 544), [
            [pr, o.value]
          ])
        ]),
        v("ul", CB, [
          (w(!0), C(de, null, Te(a.value, (p, g) => (w(), C("li", {
            key: p.paletteId
          }, [
            v("button", {
              class: _e(["wf-drop-item", { on: g === r.value }]),
              role: "option",
              "aria-selected": g === r.value,
              onMouseenter: (b) => r.value = g,
              onClick: (b) => i("pick", p)
            }, [
              V(f(se), {
                icon: p.icon,
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              v("span", IB, j(p.title), 1),
              v("span", MB, j(p.category), 1)
            ], 42, NB)
          ]))), 128)),
          a.value.length ? Y("", !0) : (w(), C("li", TB, "No steps match."))
        ])
      ], 4)
    ], 64));
  }
}), AB = ["aria-label"], RB = { class: "wf-pp-head" }, DB = { class: "wf-pp-title" }, PB = { class: "wf-pp-sec-label" }, LB = { class: "wf-pp-search" }, BB = { class: "wf-pp-step-list" }, VB = ["onClick"], FB = { class: "wf-pp-action-label" }, zB = {
  key: 0,
  class: "wf-pp-empty"
}, HB = { class: "wf-pp-conn-list" }, UB = ["data-edge-id"], qB = { class: "wf-pp-conn-to" }, WB = { class: "wf-pp-conn-map" }, jB = { class: "wf-pp-conn-actions" }, GB = ["title", "aria-label", "onClick"], YB = ["title", "aria-label", "onClick"], XB = ["title", "aria-label", "onClick"], KB = ["title", "aria-label", "onClick"], ZB = { class: "wf-pp-conn" }, JB = { class: "wf-pp-conn-to" }, QB = { class: "wf-pp-conn-map" }, eV = {
  key: 0,
  class: "wf-pp-search"
}, tV = { class: "wf-pp-step-list" }, nV = ["onClick"], oV = { class: "wf-pp-action-label" }, iV = { class: "wf-pp-sec-label" }, rV = ["onClick"], sV = { class: "wf-pp-action-label" }, aV = {
  key: 2,
  class: "wf-pp-empty"
}, lV = {
  key: 1,
  class: "wf-pp-empty"
}, uV = /* @__PURE__ */ Ce({
  __name: "PortConnectionPopover",
  props: {
    nodeId: {},
    portId: {},
    portLabel: {},
    tone: {},
    connections: {},
    routeTargets: {},
    quickSteps: {},
    left: {},
    top: {},
    caretSide: {},
    readOnly: { type: Boolean }
  },
  emits: ["close", "jump-node", "edit-edge", "disconnect-edge", "connect-existing", "insert-step"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = G(!1), r = G(void 0), s = G(""), a = W(() => n.connections[0] || null), l = W(() => n.connections.length > 1), c = W(() => n.tone === "err"), u = W(() => s.value.trim().toLowerCase()), d = W(() => {
      const E = u.value;
      return E ? n.routeTargets.filter((S) => `${S.title} ${S.kind}`.toLowerCase().includes(E)) : n.routeTargets;
    }), h = W(() => {
      const E = u.value;
      return E ? n.quickSteps.filter((S) => `${S.title} ${S.subtitle || ""} ${S.category || ""}`.toLowerCase().includes(E)) : n.quickSteps;
    });
    function p(E) {
      r.value = E, s.value = "", o.value = !0;
    }
    function g() {
      o.value = !1, s.value = "";
    }
    function b(E) {
      o.value = !1, s.value = "", i("insert-step", E, r.value);
    }
    function y(E) {
      E.key === "Escape" && (E.preventDefault(), o.value ? g() : i("close"));
    }
    return je(() => window.addEventListener("keydown", y)), rt(() => window.removeEventListener("keydown", y)), (E, S) => (w(), C(de, null, [
      v("div", {
        class: "wf-port-pop-backdrop",
        onClick: S[0] || (S[0] = ($) => i("close"))
      }),
      v("div", {
        class: _e(["wf-port-pop", [`wf-port-pop--${e.tone}`, `wf-port-pop--caret-${e.caretSide}`]]),
        role: "dialog",
        "aria-label": `${e.portLabel} port connection`,
        style: Ge({ left: `${e.left}px`, top: `${e.top}px` }),
        onClick: S[9] || (S[9] = Re(() => {
        }, ["stop"]))
      }, [
        v("div", RB, [
          v("div", DB, [
            v("span", {
              class: _e(["wf-pp-badge", `wf-pp-badge--${e.tone}`])
            }, j(e.portLabel), 3),
            v("span", null, j(a.value ? l.value ? `Port Connections (${e.connections.length})` : "Port Connection" : "Connect / Add Step"), 1)
          ]),
          v("button", {
            type: "button",
            class: "wf-pp-close",
            title: "Close",
            "aria-label": "Close port popover",
            onClick: S[1] || (S[1] = ($) => i("close"))
          }, [
            V(f(se), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ])
        ]),
        o.value ? (w(), C(de, { key: 0 }, [
          v("div", PB, [
            v("button", {
              type: "button",
              class: "wf-pp-back",
              onClick: g
            }, [
              V(f(se), {
                icon: "tabler:arrow-left",
                "aria-hidden": "true"
              }),
              v("span", null, j(r.value ? "Choose step to insert" : `Add step on ${e.portLabel}`), 1)
            ])
          ]),
          v("div", LB, [
            V(f(se), {
              icon: "tabler:search",
              "aria-hidden": "true"
            }),
            Vt(v("input", {
              "onUpdate:modelValue": S[2] || (S[2] = ($) => s.value = $),
              type: "search",
              placeholder: "Search steps…",
              "aria-label": "Search steps"
            }, null, 512), [
              [pr, s.value]
            ])
          ]),
          v("div", BB, [
            (w(!0), C(de, null, Te(h.value, ($) => (w(), C("button", {
              key: $.paletteId,
              type: "button",
              class: "wf-pp-action",
              onClick: (m) => b($)
            }, [
              V(f(se), {
                icon: $.icon,
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              v("span", FB, j($.title), 1)
            ], 8, VB))), 128)),
            h.value.length ? Y("", !0) : (w(), C("p", zB, "No steps match “" + j(s.value) + "”.", 1))
          ])
        ], 64)) : l.value ? (w(), C(de, { key: 1 }, [
          v("div", HB, [
            (w(!0), C(de, null, Te(e.connections, ($) => (w(), C("div", {
              key: $.edgeId,
              class: "wf-pp-conn wf-pp-conn--multi",
              "data-edge-id": $.edgeId
            }, [
              v("div", qB, "→ " + j($.targetTitle), 1),
              v("div", WB, j($.mappingSummary), 1),
              v("div", jB, [
                v("button", {
                  type: "button",
                  class: "wf-pp-mini-btn",
                  title: `Jump to ${$.targetTitle}`,
                  "aria-label": `Jump to ${$.targetTitle}`,
                  onClick: (m) => i("jump-node", $.targetId)
                }, [
                  V(f(se), {
                    icon: "tabler:arrow-right",
                    "aria-hidden": "true"
                  }),
                  S[10] || (S[10] = v("span", null, "Jump", -1))
                ], 8, GB),
                e.readOnly ? Y("", !0) : (w(), C("button", {
                  key: 0,
                  type: "button",
                  class: "wf-pp-mini-btn",
                  title: `Edit mapping to ${$.targetTitle}`,
                  "aria-label": `Edit mapping to ${$.targetTitle}`,
                  onClick: (m) => i("edit-edge", $.edgeId)
                }, [
                  V(f(se), {
                    icon: "tabler:pencil",
                    "aria-hidden": "true"
                  }),
                  S[11] || (S[11] = v("span", null, "Map", -1))
                ], 8, YB)),
                !e.readOnly && e.quickSteps.length ? (w(), C("button", {
                  key: 1,
                  type: "button",
                  class: "wf-pp-mini-btn",
                  title: `Insert step before ${$.targetTitle}`,
                  "aria-label": `Insert step before ${$.targetTitle}`,
                  onClick: (m) => p($.edgeId)
                }, [
                  V(f(se), {
                    icon: "tabler:circle-plus",
                    "aria-hidden": "true"
                  }),
                  S[12] || (S[12] = v("span", null, "Insert", -1))
                ], 8, XB)) : Y("", !0),
                e.readOnly ? Y("", !0) : (w(), C("button", {
                  key: 2,
                  type: "button",
                  class: "wf-pp-mini-btn wf-pp-mini-btn--danger",
                  title: `Disconnect ${$.targetTitle}`,
                  "aria-label": `Disconnect ${$.targetTitle}`,
                  onClick: (m) => i("disconnect-edge", $.edgeId)
                }, [
                  V(f(se), {
                    icon: "tabler:unlink",
                    "aria-hidden": "true"
                  })
                ], 8, KB))
              ])
            ], 8, UB))), 128))
          ]),
          !e.readOnly && e.quickSteps.length ? (w(), C("button", {
            key: 0,
            type: "button",
            class: "wf-pp-action",
            onClick: S[3] || (S[3] = ($) => p(void 0))
          }, [
            V(f(se), {
              icon: "tabler:plus",
              "aria-hidden": "true"
            }),
            S[13] || (S[13] = v("span", null, "+ Connect another step…", -1))
          ])) : Y("", !0)
        ], 64)) : a.value ? (w(), C(de, { key: 2 }, [
          v("div", ZB, [
            v("div", JB, "→ " + j(a.value.targetTitle), 1),
            v("div", QB, j(a.value.mappingSummary), 1)
          ]),
          v("button", {
            type: "button",
            class: "wf-pp-action",
            onClick: S[4] || (S[4] = ($) => i("jump-node", a.value.targetId))
          }, [
            V(f(se), {
              icon: "tabler:arrow-right",
              "aria-hidden": "true"
            }),
            v("span", null, "Jump to “" + j(a.value.targetTitle) + "”", 1)
          ]),
          e.readOnly ? Y("", !0) : (w(), C("button", {
            key: 0,
            type: "button",
            class: "wf-pp-action",
            onClick: S[5] || (S[5] = ($) => i("edit-edge", a.value.edgeId))
          }, [
            V(f(se), {
              icon: "tabler:pencil",
              "aria-hidden": "true"
            }),
            S[14] || (S[14] = v("span", null, "Edit payload mapping", -1))
          ])),
          !e.readOnly && e.quickSteps.length ? (w(), C("button", {
            key: 1,
            type: "button",
            class: "wf-pp-action",
            onClick: S[6] || (S[6] = ($) => p(a.value.edgeId))
          }, [
            V(f(se), {
              icon: "tabler:circle-plus",
              "aria-hidden": "true"
            }),
            v("span", null, j(c.value ? "+ Insert recovery step…" : "+ Insert step between…"), 1)
          ])) : Y("", !0),
          e.readOnly ? Y("", !0) : (w(), C("button", {
            key: 2,
            type: "button",
            class: "wf-pp-action wf-pp-action--danger",
            onClick: S[7] || (S[7] = ($) => i("disconnect-edge", a.value.edgeId))
          }, [
            V(f(se), {
              icon: "tabler:unlink",
              "aria-hidden": "true"
            }),
            v("span", null, "Disconnect " + j(e.portLabel) + " edge", 1)
          ]))
        ], 64)) : (w(), C(de, { key: 3 }, [
          !e.readOnly && (e.routeTargets.length || e.quickSteps.length) ? (w(), C("div", eV, [
            V(f(se), {
              icon: "tabler:search",
              "aria-hidden": "true"
            }),
            Vt(v("input", {
              "onUpdate:modelValue": S[8] || (S[8] = ($) => s.value = $),
              type: "search",
              placeholder: "Filter steps or targets…",
              "aria-label": "Filter steps or targets"
            }, null, 512), [
              [pr, s.value]
            ])
          ])) : Y("", !0),
          v("div", tV, [
            d.value.length && !e.readOnly ? (w(), C(de, { key: 0 }, [
              S[15] || (S[15] = v("div", { class: "wf-pp-sec-label" }, "Route to existing step", -1)),
              (w(!0), C(de, null, Te(d.value, ($) => (w(), C("button", {
                key: $.nodeId,
                type: "button",
                class: "wf-pp-action",
                onClick: (m) => i("connect-existing", $.nodeId)
              }, [
                V(f(se), {
                  icon: $.icon,
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                v("span", oV, "Route to " + j($.title), 1)
              ], 8, nV))), 128))
            ], 64)) : Y("", !0),
            h.value.length && !e.readOnly ? (w(), C(de, { key: 1 }, [
              v("div", iV, "Or add a new step on " + j(e.portLabel), 1),
              (w(!0), C(de, null, Te(h.value, ($) => (w(), C("button", {
                key: $.paletteId,
                type: "button",
                class: "wf-pp-action",
                onClick: (m) => i("insert-step", $)
              }, [
                V(f(se), {
                  icon: $.icon,
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                v("span", sV, "+ Add " + j($.title), 1)
              ], 8, rV))), 128))
            ], 64)) : Y("", !0),
            !e.readOnly && u.value && !d.value.length && !h.value.length ? (w(), C("p", aV, " No targets or steps match “" + j(s.value) + "”. ", 1)) : Y("", !0)
          ]),
          e.readOnly ? (w(), C("p", lV, "This port is not connected in this run.")) : Y("", !0)
        ], 64))
      ], 14, AB)
    ], 64));
  }
}), cV = ["disabled"], dV = ["disabled"], fV = ["disabled"], pV = ["title"], hV = {
  key: 0,
  class: "wf-err-code"
}, vV = { class: "wf-body" }, gV = {
  key: 0,
  class: "wf-snap-guides",
  "aria-hidden": "true"
}, mV = ["x1", "x2"], yV = ["y1", "y2"], wV = {
  key: 1,
  class: "wf-drag-hud",
  role: "status",
  "aria-live": "polite"
}, bV = {
  key: 3,
  class: "wf-empty-canvas"
}, kV = {
  key: 4,
  class: "wf-run-fail-strip",
  role: "status"
}, _V = { class: "wf-run-fail-strip-txt" }, $V = { key: 0 }, EV = {
  key: 7,
  class: "wf-canvas-loading"
}, xV = /* @__PURE__ */ Ce({
  __name: "WorkflowCanvasView",
  props: {
    workflowId: {},
    model: {}
  },
  emits: ["back", "open-workflow"],
  setup(e, { emit: t }) {
    const n = e, i = n.workflowId, o = sp(n.model), r = De(o, "rootEl"), s = De(o, "canvasEl"), a = De(o, "shareHost"), l = De(o, "paneMenuEl"), c = De(o, "nodeMenuEl");
    function u(h) {
      h.target === h.currentTarget && o.closeInspector();
    }
    const d = t;
    return (h, p) => (w(), C("div", {
      ref_key: "rootEl",
      ref: r,
      class: _e(["wf-canvas-root", { "wf--run": f(o).runState.active || !!f(o).viewingRun }]),
      tabindex: "0",
      onKeydown: p[33] || (p[33] = //@ts-ignore
      (...g) => f(o).onKeyDown && f(o).onKeyDown(...g))
    }, [
      V(f(_p), { group: "node-delete" }),
      V(vB, {
        "workflow-title": f(o).workflowTitle,
        "workflow-folder": f(o).workflowFolder,
        "has-draft-changes": f(o).hasDraftChanges,
        "palette-open": f(o).paletteOpen,
        "count-label": f(o).countLabel,
        "can-undo": f(o).canUndo,
        "can-redo": f(o).canRedo,
        "viewing-run": !!f(o).viewingRun,
        "layout-dir": f(o).layoutDir,
        "runs-open": f(o).runsOpen,
        "run-active": f(o).runState.active,
        "sim-busy": f(o).simBusy,
        "published-version": f(o).publishedVersion,
        "export-busy": f(o).exportBusy,
        "history-open": f(o).historyOpen,
        "publish-busy": f(o).publishBusy,
        onBack: p[0] || (p[0] = (g) => d("back")),
        onTogglePalette: f(o).togglePalette,
        onUndo: p[1] || (p[1] = (g) => f(o).runHistory("undo")),
        onRedo: p[2] || (p[2] = (g) => f(o).runHistory("redo")),
        onFit: f(o).fit,
        onAutoLayout: p[3] || (p[3] = (g) => f(o).runAutoLayout()),
        onToggleDirection: f(o).toggleDir,
        onEditConnections: f(o).openConnections,
        onToggleRuns: f(o).toggleRuns,
        onAddTrigger: f(o).openAddTrigger,
        onShare: f(o).openShare,
        onRun: f(o).openSim,
        onRunPublished: f(o).openPublishedRun,
        onExport: f(o).exportDefinition,
        onToggleHistory: f(o).toggleHistory,
        onPublish: f(o).doPublish
      }, null, 8, ["workflow-title", "workflow-folder", "has-draft-changes", "palette-open", "count-label", "can-undo", "can-redo", "viewing-run", "layout-dir", "runs-open", "run-active", "sim-busy", "published-version", "export-busy", "history-open", "publish-busy", "onTogglePalette", "onFit", "onToggleDirection", "onEditConnections", "onToggleRuns", "onAddTrigger", "onShare", "onRun", "onRunPublished", "onExport", "onToggleHistory", "onPublish"]),
      f(o).publishedRunOpen ? (w(), ue(U4, {
        key: 0,
        "workflow-id": f(i),
        "published-version": f(o).publishedVersion,
        onClose: f(o).closePublishedRun
      }, null, 8, ["workflow-id", "published-version", "onClose"])) : Y("", !0),
      f(o).connectionsOpen ? (w(), ue(xB, {
        key: 1,
        sources: f(o).connectionSources,
        targets: f(o).connectionTargets,
        edges: f(o).connectionEdges,
        "target-handle": f(o).connectionTargetHandle,
        disabled: !!f(o).viewingRun,
        onClose: f(o).closeConnections,
        onCreate: f(o).createConnection,
        onRemove: f(o).removeEdge
      }, null, 8, ["sources", "targets", "edges", "target-handle", "disabled", "onClose", "onCreate", "onRemove"])) : Y("", !0),
      f(o).runsOpen ? (w(), ue(s4, {
        key: 2,
        rows: f(o).runRows,
        loading: f(o).runsLoading,
        error: f(o).runsError,
        onSelect: p[4] || (p[4] = (g) => {
          f(o).closeRuns(), f(o).viewRun(g);
        }),
        onClose: f(o).closeRuns
      }, null, 8, ["rows", "loading", "error", "onClose"])) : Y("", !0),
      f(o).simOpen ? (w(), ue(d6, {
        key: 3,
        schema: f(o).startInputSchema,
        "model-value": f(o).simInput,
        "reset-key": f(o).simInputKey,
        "has-fields": f(o).startHasFields,
        valid: f(o).simInputValid,
        "error-message": f(o).simError,
        "can-run": f(o).canRunSimulate,
        onClose: f(o).closeRunDialog,
        onRun: f(o).runSimulate,
        "onUpdate:modelValue": f(o).onSimInput,
        onValid: f(o).onSimValid
      }, null, 8, ["schema", "model-value", "reset-key", "has-fields", "valid", "error-message", "can-run", "onClose", "onRun", "onUpdate:modelValue", "onValid"])) : Y("", !0),
      f(o).historyOpen ? (w(), ue(B4, {
        key: 4,
        "workflow-id": f(i),
        "definition-edit-seq": f(o).definitionEditSeq,
        onClose: f(o).closeHistory,
        onRestore: p[5] || (p[5] = (g) => d("open-workflow", g))
      }, null, 8, ["workflow-id", "definition-edit-seq", "onClose"])) : Y("", !0),
      f(o).addTriggerOpen ? (w(), ue(G4, {
        key: 5,
        "workflow-id": f(i),
        "published-version": f(o).publishedVersion,
        onClose: f(o).closeAddTrigger
      }, null, 8, ["workflow-id", "published-version", "onClose"])) : Y("", !0),
      f(o).shareOpen ? (w(), C("div", {
        key: 6,
        ref_key: "shareHost",
        ref: a
      }, null, 512)) : Y("", !0),
      f(o).dropPicker ? (w(), ue(OB, {
        key: 7,
        items: f(o).catalog,
        x: f(o).dropPicker.x,
        y: f(o).dropPicker.y,
        onPick: f(o).dropPickerPick,
        onClose: f(o).closeDropPicker
      }, null, 8, ["items", "x", "y", "onPick", "onClose"])) : Y("", !0),
      f(o).paneMenu ? (w(), C(de, { key: 8 }, [
        v("div", {
          class: "wf-ctx-backdrop",
          onClick: p[6] || (p[6] = //@ts-ignore
          (...g) => f(o).closePaneMenu && f(o).closePaneMenu(...g)),
          onContextmenu: p[7] || (p[7] = Re(
            //@ts-ignore
            (...g) => f(o).closePaneMenu && f(o).closePaneMenu(...g),
            ["prevent"]
          ))
        }, null, 32),
        v("div", {
          ref_key: "paneMenuEl",
          ref: l,
          class: "wf-ctx",
          role: "menu",
          tabindex: "-1",
          style: Ge({ left: f(o).paneMenu.x + "px", top: f(o).paneMenu.y + "px" }),
          onKeydown: p[11] || (p[11] = //@ts-ignore
          (...g) => f(o).onMenuKeyDown && f(o).onMenuKeyDown(...g))
        }, [
          v("button", {
            class: "wf-ctx-item",
            role: "menuitem",
            onClick: p[8] || (p[8] = //@ts-ignore
            (...g) => f(o).menuAddStep && f(o).menuAddStep(...g))
          }, [
            V(f(se), {
              icon: "tabler:search",
              "aria-hidden": "true"
            }),
            p[34] || (p[34] = me(" Add step…", -1))
          ]),
          v("button", {
            class: "wf-ctx-item",
            role: "menuitem",
            onClick: p[9] || (p[9] = //@ts-ignore
            (...g) => f(o).menuAddNote && f(o).menuAddNote(...g))
          }, [
            V(f(se), {
              icon: "tabler:note",
              "aria-hidden": "true"
            }),
            p[35] || (p[35] = me(" Add note", -1))
          ]),
          v("button", {
            class: "wf-ctx-item",
            role: "menuitem",
            onClick: p[10] || (p[10] = //@ts-ignore
            (...g) => f(o).menuAddFrame && f(o).menuAddFrame(...g))
          }, [
            V(f(se), {
              icon: "tabler:frame",
              "aria-hidden": "true"
            }),
            p[36] || (p[36] = me(" Add frame", -1))
          ])
        ], 36)
      ], 64)) : Y("", !0),
      f(o).nodeMenu ? (w(), C(de, { key: 9 }, [
        v("div", {
          class: "wf-ctx-backdrop",
          onClick: p[12] || (p[12] = //@ts-ignore
          (...g) => f(o).closeNodeMenu && f(o).closeNodeMenu(...g)),
          onContextmenu: p[13] || (p[13] = Re(
            //@ts-ignore
            (...g) => f(o).closeNodeMenu && f(o).closeNodeMenu(...g),
            ["prevent"]
          ))
        }, null, 32),
        v("div", {
          ref_key: "nodeMenuEl",
          ref: c,
          class: "wf-ctx",
          role: "menu",
          "aria-label": "Step actions",
          tabindex: "-1",
          style: Ge({ left: f(o).nodeMenu.x + "px", top: f(o).nodeMenu.y + "px" }),
          onKeydown: p[17] || (p[17] = //@ts-ignore
          (...g) => f(o).onMenuKeyDown && f(o).onMenuKeyDown(...g))
        }, [
          v("button", {
            type: "button",
            class: "wf-ctx-item",
            role: "menuitem",
            disabled: f(o).nodeMenuLocked,
            onClick: p[14] || (p[14] = //@ts-ignore
            (...g) => f(o).nodeMenuCopy && f(o).nodeMenuCopy(...g))
          }, [
            V(f(se), {
              icon: "tabler:copy",
              "aria-hidden": "true"
            }),
            p[37] || (p[37] = v("span", null, "Copy", -1)),
            p[38] || (p[38] = v("kbd", { class: "wf-ctx-kbd" }, "⌘C", -1))
          ], 8, cV),
          v("button", {
            type: "button",
            class: "wf-ctx-item",
            role: "menuitem",
            disabled: f(o).nodeMenuLocked,
            onClick: p[15] || (p[15] = //@ts-ignore
            (...g) => f(o).nodeMenuDuplicate && f(o).nodeMenuDuplicate(...g))
          }, [
            V(f(se), {
              icon: "tabler:squares-diagonal",
              "aria-hidden": "true"
            }),
            p[39] || (p[39] = v("span", null, "Duplicate", -1)),
            p[40] || (p[40] = v("kbd", { class: "wf-ctx-kbd" }, "⌘D", -1))
          ], 8, dV),
          p[43] || (p[43] = v("div", {
            class: "wf-ctx-sep",
            role: "separator"
          }, null, -1)),
          v("button", {
            type: "button",
            class: "wf-ctx-item wf-ctx-item--danger",
            role: "menuitem",
            disabled: f(o).nodeMenuLocked,
            onClick: p[16] || (p[16] = //@ts-ignore
            (...g) => f(o).nodeMenuDelete && f(o).nodeMenuDelete(...g))
          }, [
            V(f(se), {
              icon: "tabler:trash",
              "aria-hidden": "true"
            }),
            p[41] || (p[41] = v("span", null, "Delete", -1)),
            p[42] || (p[42] = v("kbd", { class: "wf-ctx-kbd" }, "⌫", -1))
          ], 8, fV)
        ], 36)
      ], 64)) : Y("", !0),
      V(f(hb), { position: "top-center" }),
      f(o).viewingRun ? (w(), ue(f(Xe), {
        key: 10,
        class: "wf-banner wf-banner--run",
        pt: { content: { class: "wf-run-notice-content" }, text: { class: "wf-run-notice-body" } },
        severity: "info",
        closable: !1
      }, {
        default: ae(() => [
          V(f($t), {
            class: "wf-run-version-tag",
            severity: f(Lo)(f(o).viewingRun.flow_ref?.version ?? 0).kind === "published" ? "secondary" : "warn",
            value: f(Lo)(f(o).viewingRun.flow_ref?.version ?? 0).label,
            title: f(Lo)(f(o).viewingRun.flow_ref?.version ?? 0).title
          }, null, 8, ["severity", "value", "title"]),
          v("span", {
            class: "wf-run-notice-text",
            title: `Viewing run ${f(gr)(f(o).viewingRun.run_id)} · ${f(ao)(f(Wo)(f(o).viewingRun))} · started ${f(Gt)(f(o).viewingRun.started_at)} — read-only.`
          }, "Viewing run " + j(f(gr)(f(o).viewingRun.run_id)) + " · " + j(f(ao)(f(Wo)(f(o).viewingRun))) + " · started " + j(f(Gt)(f(o).viewingRun.started_at)) + " — read-only.", 9, pV),
          V(f(ye), {
            class: "wf-run-notice-action",
            onClick: f(o).stopRun
          }, {
            default: ae(() => [...p[44] || (p[44] = [
              me("Back to editing", -1)
            ])]),
            _: 1
          }, 8, ["onClick"])
        ]),
        _: 1
      })) : Y("", !0),
      f(o).runGone ? (w(), ue(lb, {
        key: 11,
        class: "wf-banner"
      }, {
        default: ae(() => [
          V(f(ye), {
            severity: "secondary",
            text: "",
            onClick: f(o).stopRun
          }, {
            default: ae(() => [...p[45] || (p[45] = [
              me("Close", -1)
            ])]),
            _: 1
          }, 8, ["onClick"])
        ]),
        _: 1
      })) : Y("", !0),
      f(o).error ? (w(), ue(f(Xe), {
        key: 12,
        class: "wf-banner wf-banner--error",
        pt: { content: { class: "wf-err-content" } },
        severity: "error",
        closable: "",
        onClose: p[18] || (p[18] = (g) => f(o).error = "")
      }, {
        default: ae(() => [
          v("span", null, j(f(o).errorView.message), 1),
          f(o).errorView.code ? (w(), C("span", hV, j(f(o).errorView.code), 1)) : Y("", !0)
        ]),
        _: 1
      })) : Y("", !0),
      v("div", vV, [
        f(o).paletteOpen && !f(o).viewingRun ? (w(), ue(X3, {
          key: 0,
          items: f(o).catalog,
          loading: f(o).catalogLoading || f(o).loading && !f(o).documentReady,
          errors: f(o).catalogErrors,
          onPlace: f(o).placeItem,
          onPlaceNote: p[19] || (p[19] = () => f(o).placeNote()),
          onPlaceFrame: p[20] || (p[20] = () => f(o).placeFrame())
        }, null, 8, ["items", "loading", "errors", "onPlace"])) : Y("", !0),
        v("main", {
          ref_key: "canvasEl",
          ref: s,
          class: _e(["wf-canvas", { "wf--space-pan": f(o).spacePanning }]),
          onDrop: p[23] || (p[23] = //@ts-ignore
          (...g) => f(o).onDrop && f(o).onDrop(...g)),
          onDragover: p[24] || (p[24] = //@ts-ignore
          (...g) => f(o).onDragOver && f(o).onDragOver(...g)),
          onMousemove: p[25] || (p[25] = //@ts-ignore
          (...g) => f(o).onCanvasMouseMove && f(o).onCanvasMouseMove(...g))
        }, [
          f(o).dragGuideScreen && (f(o).dragGuideScreen.x != null || f(o).dragGuideScreen.y != null) ? (w(), C("svg", gV, [
            f(o).dragGuideScreen.x != null ? (w(), C("line", {
              key: 0,
              class: "wf-snap-guide",
              x1: f(o).dragGuideScreen.x,
              y1: "0",
              x2: f(o).dragGuideScreen.x,
              y2: "100%"
            }, null, 8, mV)) : Y("", !0),
            f(o).dragGuideScreen.y != null ? (w(), C("line", {
              key: 1,
              class: "wf-snap-guide",
              x1: "0",
              y1: f(o).dragGuideScreen.y,
              x2: "100%",
              y2: f(o).dragGuideScreen.y
            }, null, 8, yV)) : Y("", !0)
          ])) : Y("", !0),
          V(f(Dh), {
            id: f(o).flowId,
            nodes: f(o).flowNodes,
            "onUpdate:nodes": p[21] || (p[21] = (g) => f(o).flowNodes = g),
            edges: f(o).flowEdges,
            "onUpdate:edges": p[22] || (p[22] = (g) => f(o).flowEdges = g),
            "node-types": f(o).nodeTypes,
            "edge-types": f(o).edgeTypes,
            "connection-line-style": f(o).connectLineStyle(),
            "is-valid-connection": f(o).isValidConnection,
            "only-render-visible-elements": !0,
            "edges-updatable": !f(o).viewingRun,
            "selection-key-code": f(o).spacePanning ? null : "Shift",
            "multi-selection-key-code": "Shift",
            "delete-key-code": null,
            "nodes-focusable": !0,
            "edges-focusable": !0,
            "aria-label": "Workflow graph",
            "zoom-on-double-click": !1,
            "snap-to-grid": !0,
            "snap-grid": [16, 16],
            "min-zoom": 0.1,
            "max-zoom": 3,
            "connection-radius": 40,
            class: "wf-flow",
            onNodeClick: f(o).onNodeClick,
            onEdgeClick: f(o).onEdgeClick,
            onPaneClick: f(o).onPaneClick,
            onPaneContextMenu: f(o).onPaneContextMenu,
            onNodeContextMenu: f(o).onNodeContextMenu,
            onConnectStart: f(o).onConnectStart,
            onConnect: f(o).onConnect,
            onEdgeUpdate: f(o).onEdgeUpdate,
            onConnectEnd: f(o).onConnectEnd,
            onNodeDragStart: f(o).onNodeDragStart,
            onNodeDrag: f(o).onNodeDrag,
            onNodeDragStop: f(o).onNodeDragStop,
            onEdgeMouseEnter: f(o).onEdgeMouseEnter,
            onEdgeMouseLeave: f(o).onEdgeMouseLeave,
            onMove: f(o).onViewportMove
          }, {
            default: ae(() => [
              V(f(Wv), {
                "pattern-color": "var(--wf-dot)",
                gap: 20,
                size: 1.25
              }),
              V(f(eA), {
                position: "bottom-left",
                "show-interactive": !1
              }),
              f(o).inspectorVisible ? Y("", !0) : (w(), ue(f(P3), {
                key: 0,
                position: "bottom-right",
                pannable: !0,
                zoomable: !0,
                width: 150,
                height: 96,
                "node-color": "var(--wf-minimap-node)"
              }))
            ]),
            _: 1
          }, 8, ["id", "nodes", "edges", "node-types", "edge-types", "connection-line-style", "is-valid-connection", "edges-updatable", "selection-key-code", "onNodeClick", "onEdgeClick", "onPaneClick", "onPaneContextMenu", "onNodeContextMenu", "onConnectStart", "onConnect", "onEdgeUpdate", "onConnectEnd", "onNodeDragStart", "onNodeDrag", "onNodeDragStop", "onEdgeMouseEnter", "onEdgeMouseLeave", "onMove"]),
          f(o).dragHudText ? (w(), C("div", wV, j(f(o).dragHudText), 1)) : Y("", !0),
          f(o).portPopoverModel ? (w(), ue(uV, {
            key: 2,
            "node-id": f(o).portPopoverModel.nodeId,
            "port-id": f(o).portPopoverModel.portId,
            "port-label": f(o).portPopoverModel.portLabel,
            tone: f(o).portPopoverModel.tone,
            connections: f(o).portPopoverModel.connections,
            "route-targets": f(o).portPopoverModel.routeTargets,
            "quick-steps": f(o).portPopoverModel.quickSteps,
            left: f(o).portPopoverModel.left,
            top: f(o).portPopoverModel.top,
            "caret-side": f(o).portPopoverModel.caretSide,
            "read-only": !!f(o).viewingRun,
            onClose: f(o).closePortPopover,
            onJumpNode: f(o).portJumpToNode,
            onEditEdge: f(o).portEditEdge,
            onDisconnectEdge: f(o).portDisconnectEdge,
            onConnectExisting: f(o).portConnectExisting,
            onInsertStep: f(o).portInsertStep
          }, null, 8, ["node-id", "port-id", "port-label", "tone", "connections", "route-targets", "quick-steps", "left", "top", "caret-side", "read-only", "onClose", "onJumpNode", "onEditEdge", "onDisconnectEdge", "onConnectExisting", "onInsertStep"])) : Y("", !0),
          f(o).isEmpty ? (w(), C("div", bV, [...p[46] || (p[46] = [
            Ew('<div class="wf-empty-flow" aria-hidden="true"><span class="wf-gnode wf-gnode--start"></span><span class="wf-gwire"></span><span class="wf-gnode wf-gnode--block"></span><span class="wf-gwire"></span><span class="wf-gnode wf-gnode--block"></span></div><p class="wf-empty-title">Add your first step</p><p class="wf-empty-sub">Drag a Start or Block from the left — or press ⌘K to search.</p>', 3)
          ])])) : Y("", !0),
          f(o).viewingRun && f(o).failedNode ? (w(), C("div", kV, [
            V(f(se), {
              icon: "tabler:alert-triangle",
              "aria-hidden": "true"
            }),
            v("span", _V, [
              v("strong", null, j(f(o).failedNodeTitle), 1),
              p[47] || (p[47] = me(" failed", -1)),
              f(o).failedReason ? (w(), C("span", $V, ": " + j(f(o).failedReason), 1)) : Y("", !0),
              p[48] || (p[48] = me(".", -1))
            ]),
            V(f(ye), {
              severity: "secondary",
              outlined: "",
              onClick: f(o).openFailedDetails
            }, {
              default: ae(() => [
                V(f(se), {
                  icon: "tabler:list-search",
                  "aria-hidden": "true"
                }),
                p[49] || (p[49] = v("span", null, "View details", -1))
              ]),
              _: 1
            }, 8, ["onClick"])
          ])) : Y("", !0),
          f(o).connectStatus && f(o).connectStatus !== "neutral" && f(o).connectHintPosition ? (w(), C("div", {
            key: 5,
            class: _e(["wf-connect-hint", `is-${f(o).connectStatus}`]),
            style: Ge({ left: f(o).connectHintPosition.left + "px", top: f(o).connectHintPosition.top + "px" })
          }, [
            V(f(se), {
              icon: f(o).connectStatus === "ok" ? "tabler:plug-connected" : f(o).connectStatus === "warn" ? "tabler:wand" : "tabler:plug-connected-x",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            v("span", null, j(f(o).connectStatus === "ok" ? "Compatible" : f(o).connectStatus === "warn" ? f(o).connectMessage || "Needs a mapping" : f(o).connectMessage || "Incompatible"), 1)
          ], 6)) : Y("", !0),
          (w(!0), C(de, null, Te(f(o).autoMapAnchored, (g) => (w(), ue(tB, {
            key: g.id,
            entry: g.entry,
            style: Ge({ left: g.left + "px", top: g.top + "px", visibility: g.placed ? "visible" : "hidden", "--wf-overlay-max-height": g.maxHeight + "px" }),
            onMeasure: (b) => f(o).measureAuto(g.id, b),
            onOpen: f(o).openAutoMapped,
            onDismiss: f(o).dismissAutoMapped
          }, null, 8, ["entry", "style", "onMeasure", "onOpen", "onDismiss"]))), 128)),
          f(o).pendingEdge && f(o).pendingAnchor ? (w(), ue(H6, {
            key: f(o).pendingEdge.id,
            "workflow-id": f(i),
            edge: f(o).pendingEdge,
            "available-steps": f(o).availableSteps,
            style: Ge({ left: f(o).pendingAnchor.left + "px", top: f(o).pendingAnchor.top + "px", visibility: f(o).pendingOverlaySize ? "visible" : "hidden", "--wf-overlay-max-height": f(o).pendingAnchor.maxHeight + "px" }),
            onMeasure: f(o).measurePending,
            onAccept: f(o).acceptPending,
            onSuggestNode: f(o).showSuggestedNode,
            onOpenMapper: f(o).openPendingMapper,
            onDismiss: f(o).dismissPending
          }, null, 8, ["workflow-id", "edge", "available-steps", "style", "onMeasure", "onAccept", "onSuggestNode", "onOpenMapper", "onDismiss"])) : Y("", !0),
          f(o).loading ? (w(), C("div", EV, [
            V(f(xt), {
              class: "wf-status-spinner",
              "stroke-width": "4",
              "aria-label": "Loading workflow canvas"
            })
          ])) : Y("", !0)
        ], 34),
        !f(o).panelOpen && (f(o).hasSelection || f(o).viewingRun) ? (w(), ue(f(ye), {
          key: 1,
          class: "wf-panel-rail",
          text: "",
          rounded: "",
          severity: "secondary",
          title: "Show inspector",
          "aria-label": "Show inspector",
          onClick: f(o).openInspector
        }, {
          default: ae(() => [
            V(f(se), {
              icon: "tabler:chevron-left",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["onClick"])) : Y("", !0),
        f(o).narrowEditor ? (w(), ue(f(pb), {
          key: 2,
          class: "wf-inspector-drawer",
          visible: f(o).inspectorVisible,
          position: "right",
          modal: !0,
          dismissable: !1,
          pt: { mask: { onMousedown: u } },
          "close-on-escape": !0,
          "show-close-icon": !1,
          style: { width: "min(356px, calc(100vw - 44px))" },
          "aria-label": "Workflow inspector",
          "onUpdate:visible": p[29] || (p[29] = (g) => {
            g || f(o).leaveInspectorLevel();
          })
        }, {
          default: ae(() => [
            f(o).viewingRun ? (w(), ue(Uf, {
              key: 0,
              "workflow-id": f(i),
              run: f(o).viewingRun,
              node: f(o).selectedNode,
              "node-status": f(o).selectedRunStatus,
              "node-headers": f(o).viewingNodeHeaders,
              "pinned-output": f(o).selectedNodeHasPinnedOutput,
              "answer-route": f(o).selectedRunAnswerRoute,
              onClose: f(o).leaveInspectorLevel,
              onExitRun: f(o).stopRun,
              onRerun: p[26] || (p[26] = (g) => f(o).rerunSameInput(f(o).viewingRun)),
              onTogglePin: f(o).togglePinOutput,
              onSelectNode: f(o).focusNode,
              onReadFailed: f(o).recheckRun
            }, null, 8, ["workflow-id", "run", "node", "node-status", "node-headers", "pinned-output", "answer-route", "onClose", "onExitRun", "onTogglePin", "onSelectNode", "onReadFailed"])) : f(o).hasSelection ? (w(), ue(jf, {
              key: 1,
              "workflow-id": f(i),
              node: f(o).selectedNode,
              edge: f(o).selectedEdge,
              note: f(o).selectedNote,
              catalog: f(o).catalog,
              "edge-upstream-schema": f(o).selectedEdgeUpstream,
              "edge-downstream-schema": f(o).selectedEdgeDownstream,
              "edge-source-title": f(o).selectedEdgeSourceTitle,
              "edge-target-title": f(o).selectedEdgeTargetTitle,
              "node-upstream-schema": f(o).selectedNodeUpstream,
              "combine-branch-conflict": f(o).selectedCombineConflict,
              "node-out-edges": f(o).selectedNodeOutEdges,
              "has-pinned-output": f(o).selectedNodeHasPinnedOutput,
              "pinned-output": f(o).selectedNodePinnedOutput,
              "upstream-source-title": f(o).selectedNodeUpstreamTitle,
              "upstream-pinned-output": f(o).selectedNodeUpstreamPinnedOutput,
              "latest-run-input": f(o).selectedNodeLatestInput,
              "latest-run-output": f(o).selectedNodeLatestOutput,
              onUpdateNode: f(o).updateNode,
              onRemoveNode: f(o).removeSelectedNode,
              onUpdateEdge: f(o).updateEdge,
              onRemoveEdge: f(o).removeSelectedEdge,
              onUpdateNote: f(o).updateNote,
              onRemoveNote: f(o).removeSelectedNote,
              onClose: f(o).clearSelection,
              onTogglePin: f(o).togglePinOutput,
              onSelectNode: p[27] || (p[27] = (g) => f(o).select("node", g)),
              onSelectEdge: p[28] || (p[28] = (g) => f(o).select("edge", g))
            }, null, 8, ["workflow-id", "node", "edge", "note", "catalog", "edge-upstream-schema", "edge-downstream-schema", "edge-source-title", "edge-target-title", "node-upstream-schema", "combine-branch-conflict", "node-out-edges", "has-pinned-output", "pinned-output", "upstream-source-title", "upstream-pinned-output", "latest-run-input", "latest-run-output", "onUpdateNode", "onRemoveNode", "onUpdateEdge", "onRemoveEdge", "onUpdateNote", "onRemoveNote", "onClose", "onTogglePin"])) : Y("", !0)
          ]),
          _: 1
        }, 8, ["visible", "pt"])) : (w(), C(de, { key: 3 }, [
          f(o).panelOpen && f(o).viewingRun ? (w(), ue(Uf, {
            key: 0,
            "workflow-id": f(i),
            run: f(o).viewingRun,
            node: f(o).selectedNode,
            "node-status": f(o).selectedRunStatus,
            "node-headers": f(o).viewingNodeHeaders,
            "pinned-output": f(o).selectedNodeHasPinnedOutput,
            "answer-route": f(o).selectedRunAnswerRoute,
            onClose: f(o).leaveInspectorLevel,
            onExitRun: f(o).stopRun,
            onRerun: p[30] || (p[30] = (g) => f(o).rerunSameInput(f(o).viewingRun)),
            onTogglePin: f(o).togglePinOutput,
            onSelectNode: f(o).focusNode,
            onReadFailed: f(o).recheckRun
          }, null, 8, ["workflow-id", "run", "node", "node-status", "node-headers", "pinned-output", "answer-route", "onClose", "onExitRun", "onTogglePin", "onSelectNode", "onReadFailed"])) : f(o).panelOpen && f(o).hasSelection ? (w(), ue(jf, {
            key: 1,
            "workflow-id": f(i),
            node: f(o).selectedNode,
            edge: f(o).selectedEdge,
            note: f(o).selectedNote,
            catalog: f(o).catalog,
            "edge-upstream-schema": f(o).selectedEdgeUpstream,
            "edge-downstream-schema": f(o).selectedEdgeDownstream,
            "edge-source-title": f(o).selectedEdgeSourceTitle,
            "edge-target-title": f(o).selectedEdgeTargetTitle,
            "node-upstream-schema": f(o).selectedNodeUpstream,
            "combine-branch-conflict": f(o).selectedCombineConflict,
            "node-out-edges": f(o).selectedNodeOutEdges,
            "has-pinned-output": f(o).selectedNodeHasPinnedOutput,
            "pinned-output": f(o).selectedNodePinnedOutput,
            "upstream-source-title": f(o).selectedNodeUpstreamTitle,
            "upstream-pinned-output": f(o).selectedNodeUpstreamPinnedOutput,
            "latest-run-input": f(o).selectedNodeLatestInput,
            "latest-run-output": f(o).selectedNodeLatestOutput,
            onUpdateNode: f(o).updateNode,
            onRemoveNode: f(o).removeSelectedNode,
            onUpdateEdge: f(o).updateEdge,
            onRemoveEdge: f(o).removeSelectedEdge,
            onUpdateNote: f(o).updateNote,
            onRemoveNote: f(o).removeSelectedNote,
            onClose: f(o).clearSelection,
            onTogglePin: f(o).togglePinOutput,
            onSelectNode: p[31] || (p[31] = (g) => f(o).select("node", g)),
            onSelectEdge: p[32] || (p[32] = (g) => f(o).select("edge", g))
          }, null, 8, ["workflow-id", "node", "edge", "note", "catalog", "edge-upstream-schema", "edge-downstream-schema", "edge-source-title", "edge-target-title", "node-upstream-schema", "combine-branch-conflict", "node-out-edges", "has-pinned-output", "pinned-output", "upstream-source-title", "upstream-pinned-output", "latest-run-input", "latest-run-output", "onUpdateNode", "onRemoveNode", "onUpdateEdge", "onRemoveEdge", "onUpdateNote", "onRemoveNote", "onClose", "onTogglePin"])) : Y("", !0)
        ], 64))
      ])
    ], 34));
  }
}), SV = /* @__PURE__ */ Ce({
  __name: "WorkflowCanvas",
  props: {
    workflowId: {},
    workflowTitle: {},
    workflowFolder: {},
    runId: {}
  },
  emits: ["back", "open-workflow", "published"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = G(""), r = G(""), s = G(!1), a = W(() => (n.workflowTitle || "").trim() || o.value), l = W(() => (n.workflowFolder || "").trim() || r.value), c = new WI(), u = G(0), d = G(!0), h = G(""), p = vt(null), g = vt(null);
    let b = 0;
    function y(oe = null) {
      b += 1;
      const fe = In.value?.getRootNode();
      p.value = fe?.activeElement instanceof HTMLElement ? fe.activeElement : null, g.value = oe ?? In.value?.querySelector(
        'button[aria-label="More workflow actions"]'
      ) ?? null;
    }
    async function E() {
      const oe = b, fe = p.value, he = g.value ?? In.value?.querySelector(
        'button[aria-label="More workflow actions"]'
      ) ?? null;
      await ze();
      const Oe = In.value?.getRootNode();
      await $p({
        root: Oe ?? null,
        target: fe,
        fallback: he,
        isCurrent: () => oe === b
      }) && (b += 1, p.value = null, g.value = null);
    }
    const S = vt([]), $ = vt([]), m = G(/* @__PURE__ */ new Map()), N = G(Ef(n.workflowId));
    Ne(() => n.workflowId, (oe) => {
      N.value = Ef(oe);
    });
    const _ = W(() => new Set(Object.keys(N.value)));
    function T(oe, fe) {
      const he = { ...N.value };
      oe in he && fe === void 0 || oe in he && fe !== void 0 && JSON.stringify(he[oe]) === JSON.stringify(fe) ? delete he[oe] : he[oe] = fe, N.value = he, mO(n.workflowId, he), Zt();
    }
    const M = G(null), A = G(null), D = G(null), z = W(() => D.value ? `${D.value.nodeId}:${D.value.portId}` : null);
    function R() {
      D.value && (D.value = null);
    }
    function J(oe) {
      M.value !== oe && (M.value = oe);
    }
    function k(oe) {
      A.value !== oe && (A.value = oe);
    }
    function I(oe) {
      k(String(oe.edge.id));
    }
    function x(oe) {
      A.value === String(oe.edge.id) && k(null);
    }
    const P = G(""), L = G({ x: null, y: null }), U = W(() => (u.value, c.doc.direction)), te = G([]), Q = G([]), le = G(!0), Z = W(() => {
      const oe = /* @__PURE__ */ new Map();
      for (const fe of te.value) {
        const he = String(fe.kind);
        fe.ref || he === "start" || he === "finish" || he === "error" || oe.has(he) || oe.set(he, fe.title);
      }
      return [...oe].map(([fe, he]) => ({ kind: fe, title: he }));
    }), ie = G(hp()), ne = G(""), ee = ib(), X = wp();
    Ne(ne, (oe) => {
      oe && (ee.add({ severity: "success", summary: "Workflow updated", detail: oe, life: 5e3 }), ne.value = "");
    });
    const q = G(null), ce = G([]), {
      panelOpen: be,
      paletteOpen: Ae,
      historyOpen: we,
      addTriggerOpen: xe,
      shareOpen: B,
      shareHost: F
    } = OT(), {
      selectedNodeId: O,
      selectedNoteId: H,
      selectedNode: K,
      selectedEdge: pe,
      selectedNote: $e,
      hasSelection: Ie,
      select: ke,
      clearSelection: Me,
      onNodeClick: Pe,
      onEdgeClick: Ve,
      onPaneClick: lt,
      updateNode: ft,
      updateEdge: mo,
      updateNote: jn,
      removeNodeById: Sn,
      removeSelectedNode: dn,
      removeSelectedEdge: fn,
      removeEdge: pn,
      removeSelectedNote: yo,
      deleteSelection: ps
    } = TT({
      doc: () => c.doc,
      revision: u,
      readOnly: () => !!q.value,
      apply: (oe) => Xn(oe),
      openInspector: () => {
        be.value = !0;
      },
      reportError: (oe) => {
        h.value = oe;
      },
      getMultiSelectedIds: () => bs.value.filter((oe) => oe.type !== "wfContainer").map((oe) => String(oe.id)),
      confirmNodeRemoval: (oe, fe) => {
        X.require({
          group: "node-delete",
          header: "Delete step?",
          message: `Delete “${tt(oe.title, oe.ref)}” and its connections? You can undo this change.`,
          rejectLabel: "Cancel",
          acceptProps: { severity: "danger" },
          rejectProps: { severity: "secondary", outlined: !0 },
          acceptLabel: "Delete step",
          accept: fe
        });
      },
      confirmBatchNodeRemoval: (oe, fe) => {
        X.require({
          group: "node-delete",
          header: `Delete ${oe.length} steps?`,
          message: `Delete ${oe.length} selected steps and their connections? You can undo this change.`,
          rejectLabel: "Cancel",
          acceptProps: { severity: "danger" },
          rejectProps: { severity: "secondary", outlined: !0 },
          acceptLabel: `Delete ${oe.length} steps`,
          accept: fe
        });
      }
    });
    function hs(oe) {
      R(), Jt(), Pe(oe);
    }
    function $i(oe) {
      R(), Jt(), Ve(oe);
    }
    function Ei() {
      R(), Jt(), lt();
    }
    function vs(oe, fe, he) {
      const Oe = `${oe}:${fe}`;
      if (z.value === Oe) {
        R();
        return;
      }
      c.doc.nodes[oe] && ke("node", oe), D.value = { nodeId: oe, portId: fe, rect: he };
    }
    const gs = W(() => !!q.value);
    let Rt = () => {
    };
    an(uu, {
      activePortKey: z,
      hoveredNodeId: M,
      hoveredEdgeId: A,
      readOnly: gs,
      onPortClick: vs,
      onNodeHover: J,
      onEdgeHover: k,
      onEdgeInsert: (oe, fe) => Rt(oe, fe),
      onOpenAnswerRoute: (oe) => {
        oe && ap.navigate(oe);
      }
    });
    const {
      publishBusy: Cn,
      publishedVersion: Nn,
      exportBusy: xi,
      loadPublishedState: ms,
      exportDefinition: Si,
      definitionEditSeq: ys,
      doPublish: ge
    } = BT({
      engine: c,
      workflowId: n.workflowId,
      revision: u,
      error: h,
      notice: ne,
      historyOpen: we,
      publishIssues: m,
      rebuild: Zt,
      select: ke,
      published: (oe) => i("published", { kind: "flow", id: n.workflowId, version: oe })
    }), re = { wfNode: ht(Fh), wfNote: ht(iv), wfFrame: ht(rv), wfContainer: ht(sv) }, ve = { "mapping-completeness": ht(av) }, Ze = `wf-${n.workflowId}`, { fitView: Qe, screenToFlowCoordinate: Mu, getViewport: ws, onNodesInitialized: $g, findNode: Eg, getNodes: xg, getSelectedNodes: bs, addSelectedNodes: Sg } = Ue(Ze), ks = G(0);
    function Cg() {
      if (ks.value++, !D.value) return;
      const oe = In.value, fe = D.value, he = oe?.querySelector(
        `[data-id="${CSS.escape(fe.nodeId)}"] [data-port-id="${CSS.escape(fe.portId)}"]`
      );
      if (!he) return;
      const Oe = he.getBoundingClientRect();
      Oe.width > 0 && Oe.height > 0 && (D.value = {
        ...fe,
        rect: { left: Oe.left, top: Oe.top, right: Oe.right, bottom: Oe.bottom, width: Oe.width, height: Oe.height }
      });
    }
    let Tu = !1;
    $g(() => {
      Tu || d.value || (Tu = !0, ze(() => Qe(Mi())));
    });
    const Ng = AT({
      engine: c,
      revision: u,
      selectedNode: K,
      selectedEdge: pe,
      runState: ie,
      viewingRun: q,
      error: h,
      loading: d,
      panelOpen: be,
      select: ke
    }), {
      selectedEdgeUpstream: Ig,
      selectedEdgeDownstream: Mg,
      selectedEdgeSourceTitle: Tg,
      selectedEdgeTargetTitle: Og,
      selectedNodeUpstream: Ag,
      selectedCombineConflict: Rg,
      selectedRunStatus: Dg,
      failedNode: Pg,
      failedNodeTitle: Lg,
      failedReason: Bg,
      errorView: Vg,
      openFailedDetails: Fg,
      countLabel: zg,
      canUndo: Hg,
      canRedo: Ug,
      isEmpty: qg
    } = Ng, Wg = W(() => {
      u.value;
      const oe = K.value;
      if (!oe) return [];
      const fe = Ht(oe);
      return Object.values(c.doc.edges).filter((he) => he.source_id === oe.id).map((he) => {
        const Oe = c.doc.nodes[he.target_id], Ke = he.source_port || "", Je = Lt(Ke) ? "Failed" : fe.find((pt) => pt.id === Ke)?.label || (oe.kind === "start" ? "Start" : "Result");
        return {
          edgeId: he.id,
          portId: Ke,
          portLabel: Je,
          targetId: he.target_id,
          targetTitle: Oe ? tt(Oe.title, Oe.ref) : he.target_id,
          tone: Or(he.source_port, Oe?.kind)
        };
      });
    }), jg = W(() => !!K.value && K.value.id in N.value), Gg = W(() => K.value ? N.value[K.value.id] : void 0), Ou = W(() => {
      u.value;
      const oe = K.value;
      if (!oe) return null;
      const fe = Object.values(c.doc.edges).filter((he) => he.target_id === oe.id);
      return fe.length && c.doc.nodes[fe[0].source_id] || null;
    }), Yg = W(() => {
      const oe = Ou.value;
      return oe ? tt(oe.title, oe.ref) : "";
    }), Xg = W(() => {
      const oe = Ou.value;
      return oe && oe.id in N.value ? N.value[oe.id] : void 0;
    }), Kg = W(() => {
      u.value, ks.value;
      const oe = D.value;
      if (!oe) return null;
      const fe = c.doc.nodes[oe.nodeId];
      if (!fe) return null;
      const he = bo.value?.getBoundingClientRect(), Oe = Ht(fe), Ke = Lt(oe.portId) ? "Failed" : Oe.find((Fe) => Fe.id === oe.portId)?.label || (fe.kind === "start" ? "Start" : "Result"), Je = lu(oe.portId, fe.kind === "start" ? "start" : void 0), pt = Object.values(c.doc.edges).filter((Fe) => Fe.source_id === oe.nodeId && (Fe.source_port || "") === oe.portId).map((Fe) => {
        const vn = c.doc.nodes[Fe.target_id];
        return {
          edgeId: Fe.id,
          targetId: Fe.target_id,
          targetTitle: vn ? tt(vn.title, vn.ref) : Fe.target_id,
          mappingSummary: Fe.transform ? Fe.transform : Lt(oe.portId) ? "code, message → error" : "Pass-through"
        };
      }), hn = new Set(pt.map((Fe) => Fe.targetId)), $o = Object.values(c.doc.nodes).filter((Fe) => Fe.id !== oe.nodeId && Fe.kind !== "start" && !hn.has(Fe.id)).sort((Fe, vn) => {
        const lw = Lt(oe.portId) ? Fe.kind === "error" ? 0 : Fe.kind === "finish" ? 1 : 2 : Fe.kind === "finish" ? 0 : Fe.kind === "error" ? 2 : 1, uw = Lt(oe.portId) ? vn.kind === "error" ? 0 : vn.kind === "finish" ? 1 : 2 : vn.kind === "finish" ? 0 : vn.kind === "error" ? 2 : 1;
        return lw - uw;
      }).map((Fe) => ({
        nodeId: Fe.id,
        title: tt(Fe.title, Fe.ref),
        kind: Fe.kind,
        icon: Fe.icon || qo(Fe.kind, Fe.ref).icon
      })), Ts = te.value.filter((Fe) => Fe.kind !== "start" && Fe.kind !== "finish" && Fe.kind !== "error"), Ai = 260, nw = 260, ow = he ? oe.rect.right - he.left + 20 : oe.rect.right + 20, iw = he ? oe.rect.top - he.top - 42 : oe.rect.top - 42, rw = he ? he.width : window.innerWidth, sw = he ? he.height : window.innerHeight;
      let Os = ow, Qu = "left";
      Os + Ai > rw - 14 && (Os = Math.max(12, (he ? oe.rect.left - he.left : oe.rect.left) - Ai - 20), Qu = "right");
      const aw = Math.max(12, Math.min(sw - nw - 14, iw));
      return {
        nodeId: oe.nodeId,
        portId: oe.portId,
        portLabel: Ke,
        tone: Je,
        connections: pt,
        routeTargets: $o,
        quickSteps: Ts,
        left: Os,
        top: aw,
        caretSide: Qu
      };
    });
    function Zg(oe) {
      R(), c.doc.nodes[oe] && ke("node", oe);
    }
    function Jg(oe) {
      R(), c.doc.edges[oe] && ke("edge", oe);
    }
    function Qg(oe) {
      pn(oe), Zt();
    }
    function em(oe) {
      const fe = D.value;
      if (!fe) return;
      const he = c.doc.nodes[fe.nodeId], Oe = he ? Ht(he) : [], Ke = Oe.length > 1 || (Oe[0]?.id ?? "") !== "", Je = fe.portId || (Ke ? Oe[0]?.id : U.value === "LR" ? "out-right" : "out-bottom");
      Ti({
        source: fe.nodeId,
        sourceHandle: Je || null,
        target: oe,
        targetHandle: null
      }), R();
    }
    function tm(oe, fe) {
      const he = D.value;
      if (!he) return;
      const Oe = sn(c.doc, U.value), Ke = Oe[he.nodeId] || { x: 120, y: 120 };
      if (fe && c.doc.edges[fe]) {
        const Je = c.doc.edges[fe], pt = Oe[Je.target_id] || { x: Ke.x, y: Ke.y + 160 }, hn = { x: Math.round((Ke.x + pt.x) / 2), y: Math.round((Ke.y + pt.y) / 2) };
        Ii(oe, hn, { edge: fe });
      } else {
        const Je = { x: Ke.x + (Lt(he.portId) ? 280 : 0), y: Ke.y + 140 }, pt = Ii(oe, Je), hn = c.doc.nodes[he.nodeId], $o = hn ? Ht(hn) : [], Ts = $o.length > 1 || ($o[0]?.id ?? "") !== "", Ai = he.portId || (Ts ? $o[0]?.id : U.value === "LR" ? "out-right" : "out-bottom");
        Ti({
          source: he.nodeId,
          sourceHandle: Ai || null,
          target: pt,
          targetHandle: null
        });
      }
      R();
    }
    function Zt(oe = !1) {
      Gw(c.doc.nodes, te.value);
      const fe = ie.value.active || !!q.value, he = Av(
        c.doc,
        fe ? ie.value : void 0,
        U.value,
        m.value,
        !!q.value,
        {
          pinnedOutputIds: _.value
        }
      );
      Sm(new Set(he.flowEdges.map((Oe) => String(Oe.id)))), Cm(he.flowEdges), S.value = he.flowNodes, $.value = he.flowEdges, u.value++, oe && ze(() => requestAnimationFrame(() => requestAnimationFrame(() => {
        try {
          Qe(Mi());
        } catch {
        }
      })));
    }
    let wo = null, _s = !1, $s = !1, Gn = null, Ci = "";
    const Ni = G(!1);
    async function nm() {
      try {
        if (!Gn) {
          const fe = await lp("/api/v1/user/me"), he = hr(fe.user), Oe = String(he.id || he.email || "");
          if (!Oe) throw new Error("Unable to identify the Workflow editor session.");
          Ci = `${Oe}:${n.workflowId}`, await KI(Ci), Gn = new XI(Oe, n.workflowId, localStorage);
        }
        const oe = await pp(n.workflowId);
        if (c.reset(oe), !Ni.value) {
          const fe = Gn.read(c.doc);
          Gn.write(fe), Ni.value = !0, ZI(Ci, Yn);
          for (const he of fe) Yn(he);
        }
        m.value = /* @__PURE__ */ new Map(), h.value = "", Zt($s), $s = !1;
      } catch (oe) {
        h.value = We(oe, "Couldn’t load this Workflow.");
      }
    }
    function Es(oe = !1) {
      return $s ||= oe, wo ? (_s = !0, wo) : (wo = (async () => {
        d.value = !0;
        do
          _s = !1, await nm();
        while (_s);
        d.value = !1, wo = null;
      })(), wo);
    }
    async function om() {
      try {
        const fe = (await Ll()).find((he) => he.id === n.workflowId);
        if (!fe) return;
        fe.title && (o.value = fe.title), (fe.breadcrumb || fe.parent_name) && (r.value = fe.breadcrumb || fe.parent_name || ""), s.value = fe.has_draft_changes === !0;
      } catch {
      }
    }
    je(() => {
      om();
    });
    const Yn = jI({
      checkpoint: (oe) => {
        if (!Gn) throw new Error("Workflow edits are not ready to save.");
        Gn.write(oe);
      },
      engine: c,
      request: async (oe) => {
        const fe = await fp(n.workflowId, oe);
        return h.value = "", fe;
      },
      rebuild: Zt,
      recover: async (oe) => {
        const fe = We(oe, "Couldn’t save the change.");
        await Es(), h.value = fe;
      }
    });
    JI(Yn, () => Ci);
    async function Au(oe) {
      await Yn.flush() && oe();
    }
    async function Xn(oe, fe = !1) {
      if (q.value)
        return h.value = "Exit run view to edit this Workflow.", !1;
      if (!oe.length) return !1;
      if (!Ni.value)
        return h.value = "Wait for Workflow edits to finish loading.", !1;
      try {
        return await Yn(oe, fe);
      } catch (he) {
        return h.value = We(he, "Couldn’t preserve the pending change."), !1;
      }
    }
    async function Ru(oe) {
      if (!q.value && !(oe === "undo" && !c.doc.canUndo) && !(oe === "redo" && !c.doc.canRedo))
        try {
          if (!await Yn.flush()) return;
          c.applyResponse(await (oe === "undo" ? Yw : Xw)(n.workflowId)), Zt(), await Es();
        } catch (fe) {
          h.value = We(fe, oe === "undo" ? "Nothing to undo." : "Nothing to redo.");
        }
    }
    let Du = async () => !1;
    const { canvasEl: bo, placeItem: Ii, placeNote: Pu, placeFrame: Lu, onDrop: im, onDragOver: rm } = wT({
      engine: c,
      layoutDir: U,
      apply: Xn,
      select: ke,
      catalog: te,
      getViewport: ws,
      screenToFlowCoordinate: Mu
    }), { onNodeDragStop: sm, runAutoLayout: am, toggleDir: lm, fit: Bu } = qT({
      engine: c,
      layoutDir: U,
      viewingRun: q,
      canvasEl: bo,
      apply: Xn,
      prepareCanvasAction: () => Du(),
      fitView: Qe,
      canvasFitOptions: Mi
    });
    let ko = null;
    function um(oe) {
      R(), Jt();
      const fe = oe.nodes?.length ? oe.nodes : oe.node ? [oe.node] : [], he = new Set(fe.map((Oe) => String(Oe.id)));
      ko = gf(c.doc, U.value, he);
    }
    function cm(oe) {
      const fe = oe.node;
      if (!fe) return;
      R();
      const he = String(fe.id), Oe = c.doc.nodes[he], Ke = Oe ? tt(Oe.title, Oe.ref) : he, Je = Math.round(fe.position.x), pt = Math.round(fe.position.y);
      P.value = `Dragging “${Ke}” · x: ${Je}, y: ${pt}`, ko || (ko = gf(c.doc, U.value, /* @__PURE__ */ new Set([he])));
      const hn = Oe ? Yt(Oe) : { width: 268, height: 96 };
      L.value = ST(he, fe.position, hn, ws(), ko);
    }
    function dm(oe) {
      ko = null, P.value = "", L.value = { x: null, y: null }, sm(oe);
    }
    function Mi(oe = 250) {
      const fe = bo.value?.getBoundingClientRect().width || 0, he = typeof document > "u" ? 1 : Number.parseFloat(getComputedStyle(document.documentElement).zoom || "1") || 1;
      return Fv(oe, fe > 0 && fe <= 640 ? 0.04 : 0.14, he);
    }
    const {
      connectStatus: fm,
      connectMessage: pm,
      connectXY: hm,
      connectLineStyle: vm,
      isValidConnection: gm,
      onConnect: Ti,
      onEdgeUpdate: mm,
      onConnectEnd: ym,
      onCanvasMouseMove: wm,
      pendingEdge: Vu,
      autoMapped: bm,
      intentRev: km,
      dismissPending: Fu,
      acceptPending: _m,
      openPendingMapper: $m,
      dismissAutoMapped: Em,
      openAutoMapped: xm,
      clearIntentOverlays: xs,
      pruneIntent: Sm,
      decorateEdges: Cm
    } = fT({
      engine: c,
      apply: Xn,
      select: ke,
      layoutDir: U,
      viewingRun: q
    }), {
      connectionsOpen: Nm,
      connectionSources: Im,
      connectionTargets: Mm,
      connectionEdges: Tm,
      connectionTargetHandle: Om,
      openConnections: Am,
      closeConnections: Rm,
      createConnection: Dm
    } = jT({
      engine: c,
      revision: u,
      layoutDir: U,
      clearIntentOverlays: xs,
      rememberOverlayInvoker: y,
      restoreOverlayFocusFallback: E,
      onConnect: Ti
    }), {
      pendingOverlaySize: Pm,
      pendingAnchor: Lm,
      autoMapAnchored: Bm,
      connectHintPosition: Vm,
      measurePending: Fm,
      measureAuto: zm
    } = nO({
      engine: c,
      flowNodes: S,
      canvasEl: bo,
      findNode: Eg,
      getViewport: ws,
      revision: u,
      viewportRevision: ks,
      intentRevision: km,
      pendingEdge: Vu,
      autoMapped: bm,
      connectXY: hm,
      rebuild: Zt
    }), {
      latestRun: _o,
      runsOpen: Ss,
      runRows: Hm,
      runsLoading: Um,
      runsError: qm,
      simOpen: Cs,
      simBusy: Wm,
      simInput: jm,
      simInputKey: Gm,
      simError: Ym,
      simInputValid: Xm,
      startInputSchema: Km,
      startHasFields: Zm,
      canRunSimulate: Jm,
      stopRun: Qm,
      runGone: ey,
      recheckRun: ty,
      seedLatestRun: ny,
      toggleRuns: oy,
      viewRun: iy,
      openRun: ry,
      openSim: sy,
      closeSim: ay,
      rerunSameInput: ly,
      onSimInput: uy,
      onSimValid: cy,
      runSimulate: dy
    } = xT({
      engine: c,
      workflowId: n.workflowId,
      rev: u,
      runState: ie,
      viewingRun: q,
      viewingNodeHeaders: ce,
      rebuild: Zt,
      clearSelection: Me,
      error: h,
      panelOpen: be,
      historyOpen: we
    });
    je(() => {
      ny();
    });
    const Kn = G({}), Oi = /* @__PURE__ */ new Map();
    Ne(() => [n.workflowId, _o.value?.run_id], () => {
      Kn.value = {}, Oi.clear();
    }), Ne(() => [K.value?.id, _o.value?.run_id, !!q.value], async ([oe, fe, he]) => {
      if (!oe || !fe || he) return;
      const Oe = `${fe}:${oe}`;
      if (Oe in Kn.value) return;
      const Ke = (Oi.get(Oe) || 0) + 1;
      Oi.set(Oe, Ke);
      try {
        const Je = await Ul(n.workflowId, fe, oe);
        if (Oi.get(Oe) !== Ke || _o.value?.run_id !== fe) return;
        const pt = vp(Je);
        Kn.value = {
          ...Kn.value,
          [Oe]: { input: pt.input ?? void 0, output: pt.output ?? void 0 }
        };
      } catch {
      }
    }, { immediate: !0 });
    const fy = W(() => {
      const oe = K.value, fe = _o.value?.run_id;
      if (!(!oe || !fe))
        return Kn.value[`${fe}:${oe.id}`]?.input;
    }), py = W(() => {
      const oe = K.value, fe = _o.value;
      if (!oe || !fe) return;
      const he = Kn.value[`${fe.run_id}:${oe.id}`]?.output;
      return he !== void 0 ? he : oe.kind === "finish" ? fe.output : void 0;
    }), hy = W(() => K.value ? ie.value.answerRoute?.[K.value.id] : void 0);
    function vy(oe) {
      c.doc.nodes[oe] && (ke("node", oe), ze(() => {
        try {
          Qe({ nodes: [oe], padding: 0.4, duration: 220, maxZoom: 1.2 });
        } catch {
        }
      }));
    }
    const Ns = G(null);
    let Is = 0;
    function zu(oe) {
      if (oe)
        return c.doc.nodes[oe] ? { nodeIds: [oe], noteIds: [] } : c.doc.notes[oe] ? { nodeIds: [], noteIds: [oe] } : { nodeIds: [], noteIds: [] };
      const fe = bs.value.filter((Je) => Je.type !== "wfContainer").map((Je) => String(Je.id)), he = fe.length ? fe : [O.value, H.value].filter((Je) => !!Je), Oe = he.filter((Je) => Je in c.doc.nodes), Ke = he.filter((Je) => Je in c.doc.notes);
      return { nodeIds: Oe, noteIds: Ke };
    }
    function Hu(oe) {
      if (q.value) return;
      const { nodeIds: fe, noteIds: he } = zu(oe), Oe = Lv(c.doc, U.value, fe, he);
      Oe && (Ns.value = Oe, Is = 0);
    }
    async function gy() {
      q.value || !Ns.value || (Is += 1, await mf(
        Bv(Ns.value, Is),
        Xn,
        ke,
        (oe) => {
          h.value = We(oe, "Couldn’t paste the selection.");
        }
      ));
    }
    async function Uu(oe) {
      if (q.value) return;
      const { nodeIds: fe, noteIds: he } = zu(oe), Oe = IT(c.doc, U.value, fe, he);
      Oe && await mf(
        Oe,
        Xn,
        ke,
        (Ke) => {
          h.value = We(Ke, "Couldn’t duplicate the selection.");
        }
      );
    }
    function my() {
      const oe = xg.value.filter((fe) => fe.selectable !== !1);
      oe.length && Sg(oe);
    }
    const {
      openShare: yy,
      toggleHistory: wy,
      closeHistory: by,
      openAddTrigger: ky,
      closeAddTrigger: _y,
      openSim: qu,
      closeRunDialog: $y,
      toggleRuns: Ey,
      closeRuns: xy
    } = UT({
      workflowId: n.workflowId,
      shareOpen: B,
      shareHost: F,
      historyOpen: we,
      addTriggerOpen: xe,
      runsOpen: Ss,
      simOpen: Cs,
      publishedVersion: Nn,
      error: h,
      clearIntentOverlays: xs,
      rememberOverlayInvoker: y,
      restoreOverlayFocusFallback: E,
      openRunDialog: sy,
      closeSim: ay,
      toggleRunsPanel: oy
    }), Ms = G(!1);
    function Sy(oe = null) {
      !Nn.value || q.value || (xs(), y(oe), Ms.value = !0, we.value = !1, Ss.value = !1, Cs.value = !1, xe.value = !1);
    }
    function Cy() {
      Ms.value = !1, E();
    }
    let Wu = () => !1;
    const { rootEl: In, spacePanning: Ny, onKeyDown: Iy, focusPaletteSearch: My } = ET({
      deleteSelection: ps,
      runHistory: Ru,
      paletteOpen: Ae,
      hasSelection: Ie,
      clearSelection: Me,
      dismissOpenMenu: () => Wu(),
      leaveInspectorLevel: () => Zu(),
      copySelection: () => Hu(),
      pasteSelection: () => {
        gy();
      },
      duplicateSelection: () => {
        Uu();
      },
      selectAll: my,
      runWorkflow: () => {
        q.value || qu();
      },
      fit: () => Bu(),
      zoomSelection: () => {
        const oe = bs.value.map((fe) => fe.id);
        oe.length && Qe({ nodes: oe, padding: 0.4, duration: 200, maxZoom: 1.2 });
      }
    }), {
      paneMenu: ju,
      nodeMenu: Mn,
      paneMenuEl: Ty,
      nodeMenuEl: Oy,
      onPaneContextMenu: Ay,
      onNodeContextMenu: Ry,
      closePaneMenu: Gu,
      closeNodeMenu: Jt,
      onMenuKeyDown: Dy,
      menuAddStep: Py,
      menuAddNote: Ly,
      menuAddFrame: By,
      dropPicker: Yu,
      openEdgeInsertPicker: Vy,
      onConnectStart: Fy,
      onConnect: zy,
      onConnectEnd: Hy,
      closeDropPicker: Xu,
      dropPickerPick: Uy
    } = ZT({
      viewingRun: q,
      catalog: te,
      paletteOpen: Ae,
      screenToFlowCoordinate: Mu,
      placeItem: Ii,
      placeNote: Pu,
      placeFrame: Lu,
      focusPaletteSearch: My,
      onConnect: Ti,
      settleConnectHint: ym,
      onSelectNode: (oe) => {
        c.doc.nodes[oe] && ke("node", oe);
      }
    });
    Wu = () => Mn.value ? (Jt(), !0) : ju.value ? (Gu(), !0) : Yu.value ? (Xu(), !0) : !1, Rt = Vy;
    const qy = W(() => (u.value, Mn.value && c.doc.nodes[Mn.value.nodeId] || null)), Wy = W(() => {
      const oe = qy.value;
      return !oe || hi(oe.kind) || oe.pinned === !0 || !!oe.boundary;
    });
    function jy() {
      const oe = Mn.value?.nodeId;
      Jt(), oe && Hu(oe);
    }
    function Gy() {
      const oe = Mn.value?.nodeId;
      Jt(), oe && Uu(oe);
    }
    function Yy() {
      const oe = Mn.value?.nodeId;
      Jt(), oe && Sn(oe);
    }
    const Ku = MT({
      rootEl: In,
      panelOpen: be,
      paletteOpen: Ae,
      hasSelection: Ie,
      viewingRun: q,
      clearSelection: Me,
      reframe: () => {
        try {
          Qe(Mi(180));
        } catch {
        }
      }
    }), { narrow: Xy, inspectorVisible: Ky, togglePalette: Zy, openInspector: Jy, closeInspector: Qy, leaveInspectorLevel: Zu } = Ku;
    Du = Ku.prepareCanvasAction;
    function ew(oe) {
      const fe = te.value.find((he) => !he.ref && String(he.kind) === oe);
      Fu(), Ae.value = !0, ne.value = fe ? `Suggested step: ${fe.title}. Choose it from the palette.` : "Choose the suggested step from the palette.";
    }
    let Ju = "";
    Ne(d, (oe) => {
      const fe = n.runId || "";
      oe || !fe || fe === Ju || h.value || (Ju = fe, ry(fe));
    }), vO({
      workflowId: n.workflowId,
      engine: c,
      catalog: te,
      catalogErrors: Q,
      catalogLoading: le,
      load: Es,
      loadPublishedState: ms,
      rebuild: Zt
    });
    const tw = sp({
      rootEl: In,
      canvasEl: bo,
      shareHost: F,
      workflowTitle: a,
      workflowFolder: l,
      hasDraftChanges: s,
      runState: ie,
      viewingRun: q,
      runGone: ey,
      recheckRun: ty,
      onKeyDown: Iy,
      paletteOpen: Ae,
      countLabel: zg,
      canUndo: Hg,
      canRedo: Ug,
      layoutDir: U,
      runsOpen: Ss,
      simBusy: Wm,
      publishedVersion: Nn,
      exportBusy: xi,
      historyOpen: we,
      publishBusy: Cn,
      publishedRunOpen: Ms,
      openPublishedRun: Sy,
      closePublishedRun: Cy,
      togglePalette: Zy,
      runHistory: Ru,
      fit: Bu,
      runAutoLayout: am,
      toggleDir: lm,
      openConnections: Am,
      toggleRuns: Ey,
      openAddTrigger: ky,
      openShare: yy,
      openSim: qu,
      exportDefinition: Si,
      toggleHistory: wy,
      doPublish: ge,
      connectionsOpen: Nm,
      connectionSources: Im,
      connectionTargets: Mm,
      connectionEdges: Tm,
      connectionTargetHandle: Om,
      removeEdge: pn,
      closeConnections: Rm,
      createConnection: Dm,
      runRows: Hm,
      runsLoading: Um,
      runsError: qm,
      viewRun: iy,
      closeRuns: xy,
      simOpen: Cs,
      startInputSchema: Km,
      simInput: jm,
      simInputKey: Gm,
      startHasFields: Zm,
      simInputValid: Xm,
      simError: Ym,
      canRunSimulate: Jm,
      closeRunDialog: $y,
      runSimulate: dy,
      onSimInput: uy,
      onSimValid: cy,
      definitionEditSeq: ys,
      closeHistory: by,
      addTriggerOpen: xe,
      closeAddTrigger: _y,
      shareOpen: B,
      dropPicker: Yu,
      catalog: te,
      dropPickerPick: Uy,
      closeDropPicker: Xu,
      paneMenu: ju,
      paneMenuEl: Ty,
      closePaneMenu: Gu,
      onMenuKeyDown: Dy,
      menuAddStep: Py,
      menuAddNote: Ly,
      menuAddFrame: By,
      nodeMenu: Mn,
      nodeMenuEl: Oy,
      nodeMenuLocked: Wy,
      closeNodeMenu: Jt,
      nodeMenuCopy: jy,
      nodeMenuDuplicate: Gy,
      nodeMenuDelete: Yy,
      stopRun: Qm,
      spacePanning: Ny,
      error: h,
      errorView: Vg,
      catalogLoading: le,
      catalogErrors: Q,
      placeItem: Ii,
      placeNote: Pu,
      placeFrame: Lu,
      onDrop: im,
      onDragOver: rm,
      onCanvasMouseMove: wm,
      flowId: Ze,
      flowNodes: S,
      flowEdges: $,
      nodeTypes: re,
      edgeTypes: ve,
      connectLineStyle: vm,
      isValidConnection: gm,
      onNodeClick: hs,
      onEdgeClick: $i,
      onPaneClick: Ei,
      onPaneContextMenu: Ay,
      onNodeContextMenu: Ry,
      onConnectStart: Fy,
      onConnect: zy,
      onEdgeUpdate: mm,
      onConnectEnd: Hy,
      onNodeDragStart: um,
      onNodeDrag: cm,
      onNodeDragStop: dm,
      onEdgeMouseEnter: I,
      onEdgeMouseLeave: x,
      onViewportMove: Cg,
      isEmpty: qg,
      failedNode: Pg,
      failedNodeTitle: Lg,
      failedReason: Bg,
      openFailedDetails: Fg,
      connectStatus: fm,
      connectHintPosition: Vm,
      connectMessage: pm,
      autoMapAnchored: Bm,
      measureAuto: zm,
      openAutoMapped: xm,
      dismissAutoMapped: Em,
      pendingEdge: Vu,
      pendingAnchor: Lm,
      availableSteps: Z,
      pendingOverlaySize: Pm,
      measurePending: Fm,
      acceptPending: _m,
      showSuggestedNode: ew,
      openPendingMapper: $m,
      dismissPending: Fu,
      loading: d,
      documentReady: Ni,
      panelOpen: be,
      hasSelection: Ie,
      openInspector: Jy,
      narrowEditor: Xy,
      inspectorVisible: Ky,
      closeInspector: Qy,
      leaveInspectorLevel: Zu,
      selectedNode: K,
      selectedRunStatus: Dg,
      selectedRunAnswerRoute: hy,
      viewingNodeHeaders: ce,
      clearSelection: Me,
      rerunSameInput: ly,
      focusNode: vy,
      selectedEdge: pe,
      selectedNote: $e,
      selectedEdgeUpstream: Ig,
      selectedEdgeDownstream: Mg,
      selectedEdgeSourceTitle: Tg,
      selectedEdgeTargetTitle: Og,
      selectedNodeUpstream: Ag,
      selectedCombineConflict: Rg,
      updateNode: ft,
      removeSelectedNode: dn,
      updateEdge: mo,
      removeSelectedEdge: fn,
      updateNote: jn,
      removeSelectedNote: yo,
      selectedNodeOutEdges: Wg,
      selectedNodeHasPinnedOutput: jg,
      selectedNodePinnedOutput: Gg,
      selectedNodeUpstreamTitle: Yg,
      selectedNodeUpstreamPinnedOutput: Xg,
      selectedNodeLatestInput: fy,
      selectedNodeLatestOutput: py,
      togglePinOutput: T,
      select: ke,
      portPopoverModel: Kg,
      closePortPopover: R,
      portJumpToNode: Zg,
      portEditEdge: Jg,
      portDisconnectEdge: Qg,
      portConnectExisting: em,
      portInsertStep: tm,
      dragHudText: P,
      dragGuideScreen: L
    });
    return (oe, fe) => (w(), ue(xV, {
      "workflow-id": n.workflowId,
      model: f(tw),
      onBack: fe[0] || (fe[0] = (he) => Au(() => i("back"))),
      onOpenWorkflow: fe[1] || (fe[1] = (he) => Au(() => i("open-workflow", he)))
    }, null, 8, ["workflow-id", "model"]));
  }
}), CV = { class: "wfp" }, NV = {
  key: 0,
  class: "wfp-state"
}, IV = {
  key: 1,
  class: "wfp-state wfp-error",
  role: "alert"
}, MV = /* @__PURE__ */ Ce({
  __name: "WorkflowPreview",
  props: {
    workflowId: {}
  },
  setup(e) {
    const t = e, n = { wfNode: ht(Fh), wfNote: ht(iv), wfFrame: ht(rv), wfContainer: ht(sv) }, i = { "mapping-completeness": ht(av) }, o = `wf-preview-${t.workflowId}`, { fitView: r, onNodesInitialized: s } = Ue(o);
    s(() => {
      r(Fv(0));
    });
    const a = vt([]), l = vt([]), c = G(!0), u = G("");
    async function d() {
      c.value = !0, u.value = "";
      try {
        const h = vv(await pp(t.workflowId)), p = Av(h);
        a.value = p.flowNodes, l.value = p.flowEdges;
      } catch (h) {
        u.value = h instanceof Error ? h.message : "The workflow could not load.";
      } finally {
        c.value = !1;
      }
    }
    return Ne(() => t.workflowId, d, { immediate: !0 }), (h, p) => (w(), C("div", CV, [
      c.value ? (w(), C("div", NV, [
        V(f(se), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        p[0] || (p[0] = me(" Loading workflow…", -1))
      ])) : u.value ? (w(), C("div", IV, j(u.value), 1)) : (w(), ue(f(Dh), {
        key: 2,
        id: o,
        nodes: a.value,
        edges: l.value,
        "node-types": n,
        "edge-types": i,
        "nodes-draggable": !1,
        "nodes-connectable": !1,
        "edges-updatable": !1,
        "elements-selectable": !1,
        "zoom-on-double-click": !1,
        "delete-key-code": null,
        "min-zoom": 0.1,
        "max-zoom": 2,
        "fit-view-on-init": "",
        "aria-label": "Workflow graph preview",
        class: "wfp-flow"
      }, {
        default: ae(() => [
          V(f(Wv), {
            "pattern-color": "var(--wf-dot)",
            gap: 20,
            size: 1.2
          })
        ]),
        _: 1
      }, 8, ["nodes", "edges"]))
    ]));
  }
}), TV = /* @__PURE__ */ Ce({
  __name: "WorkflowBuilder",
  setup(e) {
    const t = Qf(), n = cw(), i = G(null), o = G("");
    Ne(
      () => t.value?.route,
      () => {
        i.value = null;
      }
    );
    const r = W(() => i.value ?? t.value?.route ?? ""), s = W(() => r.value.replace(/^\//, "").split("/")), a = W(() => s.value[1] === "return" ? decodeURIComponent(s.value[2] || "") : ""), l = W(() => {
      const b = /^\/?([^/]+)(?:\/(?:return|runs)\/[^/]+)?\/?$/.exec(r.value.trim()), y = b ? b[1] : "";
      return y && y !== "/" ? y : "";
    }), c = W(() => s.value[1] === "runs" ? decodeURIComponent(s.value[2] || "") : "");
    function u(b, y) {
      y !== void 0 ? o.value = y : b || (o.value = ""), i.value = b, n("navigate", { route: b });
    }
    function d() {
      a.value ? n("navigate", { route: a.value }) : u("");
    }
    function h() {
      a.value && n("navigate", { route: a.value });
    }
    const p = G(null), g = W(() => t.value?.mode === "preview");
    return (b, y) => (w(), C("div", {
      ref_key: "rootEl",
      ref: p,
      class: "wf"
    }, [
      g.value && l.value ? (w(), ue(MV, {
        key: 0,
        "workflow-id": l.value
      }, null, 8, ["workflow-id"])) : l.value ? (w(), ue(SV, {
        key: 1,
        "workflow-id": l.value,
        "workflow-title": o.value,
        "run-id": c.value,
        onBack: d,
        onOpenWorkflow: u,
        onPublished: h
      }, null, 8, ["workflow-id", "workflow-title", "run-id"])) : (w(), ue(Bk, {
        key: 2,
        onOpen: y[0] || (y[0] = (E, S) => u(E, S))
      }))
    ], 512));
  }
}), OV = {
  install(e) {
    e.use(fw), e.use(pw);
  }
}, yF = {
  rootComponent: TV,
  plugins: [dw, OV]
};
export {
  yF as mountConfig
};
