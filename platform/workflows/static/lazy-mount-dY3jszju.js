import { u as Qf, b as ep, a as sw, P as aw } from "./wc-runtime-BGqR6wyP.js";
import lw from "primevue/confirmationservice";
import uw from "primevue/toastservice";
import { watch as Ne, onBeforeUnmount as rt, defineComponent as Ce, ref as G, nextTick as ze, openBlock as b, createElementBlock as C, normalizeStyle as Ge, renderSlot as Ye, createCommentVNode as Y, computed as W, onMounted as je, onUpdated as cw, createElementVNode as v, createVNode as V, unref as p, normalizeClass as _e, toDisplayString as j, withCtx as ae, withModifiers as Re, Fragment as de, renderList as Me, createTextVNode as me, withKeys as nt, createBlock as ue, withDirectives as Vt, createPropsRestProxy as dw, toRef as De, getCurrentScope as tp, inject as Tt, effectScope as np, provide as an, getCurrentInstance as Wn, useAttrs as Rl, mergeProps as Ho, Teleport as fw, useSlots as op, onUnmounted as pw, reactive as Dl, onScopeDispose as er, resolveDynamicComponent as kn, onBeforeMount as hw, shallowRef as vt, isMemoSame as vw, toValue as Le, isRef as Pl, toRefs as gw, customRef as mw, resolveComponent as ip, h as We, markRaw as ht, readonly as yw, watchEffect as rp, normalizeProps as ww, vShow as Io, vModelText as hr, proxyRefs as sp, createStaticVNode as bw } from "vue";
import { on as Po, api as ho, loadByTagName as Gr, host as ap } from "@wippy-fe/proxy";
import { v as kw, l as _w } from "./cutTitle-6veEhyuz.js";
import ct from "primevue/inputtext";
import ye from "primevue/button";
import Xe from "primevue/message";
import tc from "primevue/skeleton";
import Ut from "primevue/dialog";
import { Icon as se } from "@iconify/vue";
import { p as $w, a as vr, s as Ew, g as lp, h as qe, i as Uo, b as up, c as Lt, F as qt, o as Yr, d as cp, k as qo, e as hi, f as dp, K as dt, r as xw, C as Sw, j as Rs, l as Cw, m as nc, n as Nw, B as Iw } from "./node-policy-DPNYAcJ6.js";
import { n as Fn, s as Ll, a as Mw, u as Tw, c as Ow, d as Aw, l as Bl, b as Rw, e as oc, f as fp, g as Dw, h as ic, i as rc, t as Pw, j as Vl, k as Xr, m as Fl, o as Lw, p as sc, _ as Bw, q as Vw, r as Fw, v as zw, w as Hw, x as Uw, y as qw, z as Ww, A as pp } from "./WorkflowSearchList.vue_vue_type_script_setup_true_lang-B7rBlzlL.js";
import { r as Gt, a as gr, b as so, c as zl, f as Hl, i as jw, s as Gw, d as ac, e as lc, g as hp, p as uc, n as Yw, h as Lo, j as Wo, k as mr, l as vp, m as Xw, o as Kw, q as gp, t as Zw, u as cc } from "./http-error-relNGB6y.js";
import mp from "primevue/iconfield";
import yp from "primevue/inputicon";
import zt from "primevue/select";
import yr from "primevue/selectbutton";
import xt from "primevue/progressspinner";
import $t from "primevue/tag";
import Jw from "primevue/fileupload";
import Ul from "primevue/textarea";
import { useConfirm as wp } from "primevue/useconfirm";
import { useToast as Qw } from "primevue/usetoast";
import { g as tr, s as eb, l as Za, a as tb, _ as $o, b as ql, e as nb, c as dc } from "./RunPayload.vue_vue_type_script_setup_true_lang-CXEdfXgT.js";
import { p as ob, P as ib, l as bp, g as kp, a as rb, r as sb } from "./versions-CVLFf3ig.js";
import _p from "primevue/confirmdialog";
import ab from "primevue/drawer";
import lb from "primevue/toast";
import fc from "primevue/tab";
import ub from "primevue/tablist";
import cb from "primevue/tabs";
import { _ as nr } from "./WcMount.vue_vue_type_script_setup_true_lang-CNWT59Oh.js";
import { e as db } from "./errMsg-CxKGcp1F.js";
import { _ as Wl, h as Qn, A as pc } from "./SchemaEditor.vue_vue_type_script_setup_true_lang-D5txrnWr.js";
import jo from "primevue/inputnumber";
import fb from "primevue/panel";
import pb from "primevue/buttongroup";
function Eo(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function hb(e, t) {
  return e;
}
function vb(e, t, n) {
  const i = Eo(e) ? e : {}, o = [
    i,
    Eo(i.data) ? i.data : null,
    Eo(i.payload) ? i.payload : null,
    Eo(i.detail) ? i.detail : null
  ].filter(Boolean);
  for (const r of o) {
    if (r.event !== "component.meta.changed" && r.event !== "component.deleting" && r.event !== "component.deleted") continue;
    const s = String(r.component_id || ""), a = String(i.topic || r.topic || "");
    if (!s && (!a.startsWith("component.") || a === "component.")) continue;
    const l = s || t || a.slice(10);
    return r.event === "component.deleting" && typeof r.deletion_job_id == "string" && r.deletion_job_id ? { event: r.event, component_id: l, deletion_job_id: r.deletion_job_id } : r.event !== "component.meta.changed" ? { event: r.event, component_id: l } : {
      event: "component.meta.changed",
      component_id: l,
      meta: hb(Eo(r.meta) ? r.meta : {}),
      deleted: Array.isArray(r.deleted) ? r.deleted.map(String) : []
    };
  }
  return null;
}
function gb(e, t) {
  const n = vb(e, t);
  return n && n.event !== "component.meta.changed" ? n : null;
}
function mb(e, t, n, i) {
  const o = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Map();
  function s(c, u) {
    const d = e.value.find((E) => t(E) === c), f = r.get(c), h = u?.job_id || f?.state.deletion_job_id || d?.deletion_job_id, w = f ? f.state.deletion_job_id : d?.deleting_at ? d.deletion_job_id : void 0;
    if ((f || d?.deleting_at) && h === w || h && f?.superseded.has(h)) return;
    const k = {
      deleting_at: f?.state.deleting_at || d?.deleting_at || (/* @__PURE__ */ new Date()).toISOString(),
      deletion_job_id: h
    }, g = new Set(f?.superseded);
    for (const E of [f?.state.deletion_job_id, d?.deletion_job_id])
      E && E !== h && g.add(E);
    r.set(c, { state: k, superseded: g }), d && (Object.assign(d, k), d.deletion_job = void 0);
  }
  const a = Ne(() => e.value, (c, u = []) => {
    const d = c.filter((f) => !o.has(t(f)));
    for (const f of u)
      o.has(t(f)) || d.some((h) => t(h) === t(f)) || f.deleting_at && i?.(t(f));
    if (d.length !== c.length) {
      e.value = d;
      return;
    }
    for (const f of c) {
      f.deleting_at && f.deletion_job === void 0 && !u.includes(f) && (f.deletion_job = null);
      const h = r.get(t(f));
      if (h) {
        const k = f.deletion_job_id;
        f.deleting_at && k && k !== h.state.deletion_job_id && !h.superseded.has(k) && (h.state.deletion_job_id && h.superseded.add(h.state.deletion_job_id), h.state.deletion_job_id = k), k !== h.state.deletion_job_id && (f.deletion_job = void 0), Object.assign(f, h.state);
      }
      const w = u.find((k) => t(k) === t(f));
      f.deletion_job === void 0 && w?.deletion_job_id === f.deletion_job_id && (f.deletion_job = w?.deletion_job);
    }
  }, { immediate: !0 }), l = Po("@message", (c) => {
    const u = gb(c);
    if (!u) return;
    const d = e.value.find((f) => t(f) === u.component_id);
    u.event === "component.deleted" ? (d && !o.has(u.component_id) && i?.(u.component_id), o.add(u.component_id), r.delete(u.component_id), e.value = e.value.filter((f) => t(f) !== u.component_id)) : d && s(u.component_id, { job_id: u.deletion_job_id });
  });
  return rt(() => {
    a(), typeof l == "function" && l();
  }), { acceptDeletion: s };
}
async function jl(e, t) {
  const n = Fn(t), i = await $w(`/api/v1/workflows/${encodeURIComponent(e)}/labels`, { labels: n }), o = vr(i.state), r = Array.isArray(o.labels) ? o.labels : Array.isArray(i.labels) ? i.labels : n;
  return Fn(r);
}
function hc(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function yb(e) {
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
async function Gl(e) {
  const t = await lp(`/api/v1/workflows/${encodeURIComponent(e)}/export`);
  return yb(t.flow);
}
async function wb(e) {
  let t;
  try {
    t = (await ho.post("/api/v1/workflows/import", { flow: e, bindings: {} })).data;
  } catch (r) {
    const s = Ew(r);
    throw s ? new Error(s) : r;
  }
  const n = vr(t);
  if (n.success === !1) throw new Error(String(n.error || "import failed"));
  const i = vr(n.flow), o = String(i.flow_id || "");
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
const bb = "__ungrouped__", kb = {
  ok: "tabler:circle-check",
  error: "tabler:alert-triangle",
  pending: "tabler:loader-2"
};
function _b(e, t) {
  const n = [];
  return e > 0 && n.push(`${e} step${e === 1 ? "" : "s"}`), t > 0 && n.push(`${t} run${t === 1 ? "" : "s"}`), n.join(" · ");
}
function $b(e) {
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
function Eb(e) {
  const t = (e.breadcrumb || e.parent_name || "").trim();
  return t ? { present: !0, label: t, title: `In ${t}` } : { present: !1, label: "", title: "" };
}
function xb(e, t) {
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
function Sb(e, t = Date.now()) {
  const n = e.last_run;
  if (!n || !n.status)
    return { present: !1, tone: "pending", icon: "tabler:minus", label: "No runs", duration: "", status: "", cause: "", title: "No runs yet" };
  const i = gr(n.status), o = n.started_at || n.finished_at || null, r = Gt(o, t), s = so(n.status), a = zl(n), l = xb(n.started_at, n.finished_at);
  return {
    present: !0,
    tone: i,
    icon: kb[i],
    label: o ? r : s,
    duration: l,
    status: n.status,
    cause: a,
    title: [s, o ? r : "", l, a].filter(Boolean).join(" · ")
  };
}
function Cb(e, t = Date.now()) {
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
    location: Eb(e),
    subline: _b(n, i),
    status: $b(e),
    lastRun: Sb(e, t),
    updated: e.updated_at ? Gt(e.updated_at, t) : "No edits"
  };
}
function Nb(e, t = Date.now()) {
  return e.map((n) => Cb(n, t));
}
function Ib(e, t, n) {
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
    key: `folder:${bb}`,
    folderId: null,
    header: "Uncategorized",
    color: "slate",
    empty: !0,
    editable: !1,
    rows: r
  }), i;
}
function Mb(e) {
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
const Ja = "", Tb = "No label";
function Ob(e) {
  const t = [];
  for (const n of e)
    for (const i of n.labels)
      t.some((o) => Ll(o, i)) || t.push(i);
  return t.sort((n, i) => n.localeCompare(i, void 0, { sensitivity: "base" }));
}
function Ep(e, t) {
  const n = t.trim();
  return !n || e.some((i) => Ll(i, n)) ? e : [...e, n];
}
function xp(e, t) {
  const n = t.trim();
  return n ? e.filter((i) => !Ll(i, n)) : e;
}
function Ab(e) {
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
  return n.length && i.push({ key: Ja, header: Tb, rows: n }), i;
}
class Rb {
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
}, Kr = ["retry_policy", "start_to_close_timeout", "schedule_to_close_timeout"];
function gt() {
  const e = globalThis.crypto;
  return e && typeof e.randomUUID == "function" ? e.randomUUID() : `id-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}
function Go(e) {
  const t = { id: e.id || gt(), kind: e.kind, title: e.title };
  e.ref && (t.ref = e.ref), e.config && (t.config = e.config);
  for (const n of Kr) e[n] !== void 0 && (t[n] = e[n]);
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
function wr(e, t) {
  return { type: He.EDGE_UPDATE, body: { id: e, ...t } };
}
function Xo(e) {
  return { type: He.EDGE_REMOVE, body: { id: e } };
}
function Qa(e) {
  const t = { id: e.id || gt(), body: e.text };
  return e.kind && (t.kind = e.kind), e.width && (t.width = e.width), e.height && (t.height = e.height), e.color && (t.color = e.color), { type: He.NOTE_ADD, body: t };
}
function Db(e, t) {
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
function Pb(e) {
  return { type: He.LAYOUT_SET_DIRECTION, body: { direction: e } };
}
const mc = { type: "object", properties: {} };
function Lb() {
  const e = gt(), t = gt();
  return [
    Go({ id: e, kind: "start", title: "Start", config: { input_schema: mc } }),
    _t(e, 240, 80),
    Go({ id: t, kind: "finish", title: "Finish", config: { output_schema: mc } }),
    _t(t, 240, 340)
  ];
}
const Bb = 2e3;
function yc(e) {
  const t = e.margin ?? 8, n = e.gap ?? 4, i = Math.max(0, e.viewportWidth), o = Math.max(0, e.viewportHeight), r = Math.max(0, i - t * 2), s = Math.min(Math.max(0, e.requestedWidth), r), a = e.align === "right" ? e.anchor.right - s : e.anchor.left, l = Math.max(t, Math.min(a, i - t - s)), c = Math.max(0, o - e.anchor.bottom - n - t), u = Math.max(0, e.anchor.top - n - t), d = c < e.requestedMaxHeight && u > c ? "above" : "below", f = d === "above" ? u : c, h = Math.round(Math.min(Math.max(0, e.requestedMaxHeight), f)), w = Math.min(Math.max(0, e.panelHeight ?? h), h), k = d === "above" ? e.anchor.top - n - w : e.anchor.bottom + n, g = e.containingBlockOrigin ?? { left: 0, top: 0 };
  return {
    left: Math.round(l - g.left),
    width: Math.round(s),
    maxHeight: h,
    side: d,
    top: Math.round(k - g.top)
  };
}
const eo = /* @__PURE__ */ Ce({
  __name: "AnchoredPanel",
  props: {
    open: { type: Boolean },
    anchor: {},
    align: { default: "left" },
    width: { default: "anchor" },
    minWidth: { default: 0 },
    maxHeight: { default: 340 },
    gap: { default: 4 },
    zIndex: { default: Bb }
  },
  emits: ["update:open"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = G(null), r = G({ position: "fixed", visibility: "hidden" });
    function s() {
      const k = n.anchor, g = o.value;
      if (!k || !g) return;
      const E = k.getBoundingClientRect(), x = n.width === "anchor" ? Math.max(n.minWidth, E.width) : Math.max(n.minWidth, n.width), $ = {
        anchor: E,
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
        requestedWidth: x,
        requestedMaxHeight: n.maxHeight,
        align: n.align,
        gap: n.gap
      }, m = yc($);
      Object.assign(g.style, {
        position: "fixed",
        left: "0px",
        top: "0px",
        right: "auto",
        bottom: "auto",
        width: `${m.width}px`,
        maxHeight: `${m.maxHeight}px`,
        visibility: "hidden"
      });
      const M = g.getBoundingClientRect(), y = yc({
        ...$,
        containingBlockOrigin: { left: M.left, top: M.top },
        panelHeight: M.height
      }), P = {
        position: "fixed",
        left: `${y.left}px`,
        top: `${y.top}px`,
        width: `${y.width}px`,
        maxHeight: `${y.maxHeight}px`,
        "--anchored-panel-available-height": `${y.maxHeight}px`,
        margin: "0",
        zIndex: String(n.zIndex),
        visibility: "visible"
      };
      r.value = P;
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
    Ne(() => n.open, async (k) => {
      d(), k && (r.value = { position: "fixed", visibility: "hidden" }, await ze(), s(), u());
    }, { immediate: !0 });
    function f(k) {
      if (!n.open) return;
      const g = k.composedPath();
      o.value && g.includes(o.value) || n.anchor && g.includes(n.anchor) || i("update:open", !1);
    }
    function h(k) {
      !n.open || k.key !== "Escape" || (k.preventDefault(), k.stopImmediatePropagation(), i("update:open", !1));
    }
    function w() {
      n.open && s();
    }
    return document.addEventListener("click", f), document.addEventListener("keydown", h, !0), window.addEventListener("resize", w), window.addEventListener("scroll", w, !0), rt(() => {
      d(), document.removeEventListener("click", f), document.removeEventListener("keydown", h, !0), window.removeEventListener("resize", w), window.removeEventListener("scroll", w, !0);
    }), (k, g) => e.open ? (b(), C("div", {
      key: 0,
      ref_key: "panel",
      ref: o,
      class: "anchored-panel",
      style: Ge(r.value)
    }, [
      Ye(k.$slots, "default")
    ], 4)) : Y("", !0);
  }
}), Vb = { class: "kx-head-icon" }, Fb = { class: "kx-head-text" }, zb = { class: "wf-head-title-row" }, Hb = { class: "kx-head-actions" }, Ub = { class: "wf-view-lbl" }, qb = {
  key: 0,
  class: "wf-filter-count"
}, Wb = { class: "wf-pop-head" }, jb = { class: "wf-pop-chips" }, Gb = ["onClick"], Yb = { class: "wf-pop-sec" }, Xb = { class: "wf-pop-chips wf-pop-chips--scroll" }, Kb = ["onClick"], Zb = {
  key: 0,
  class: "wf-pop-chip-cnt"
}, Jb = {
  key: 0,
  class: "wf-pop-empty"
}, Qb = "Build Workflows from steps, tools, and AI agents. Publish them to use them in Automations, other Workflows, or agents.", e1 = /* @__PURE__ */ Ce({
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
    ], a = G(null), l = G(!1), c = G(null), u = G(""), d = W(() => n.labelCounts.length ? n.labelCounts : n.labelVocab.map((P) => ({ label: P, count: 0 }))), f = W(() => {
      const P = u.value.trim().toLowerCase();
      return P ? d.value.filter((N) => N.label.toLowerCase().includes(P)) : d.value;
    }), h = W(() => (n.statusFilter ? 1 : 0) + n.selectedLabels.length), w = W(() => n.totalCount === null ? "0" : n.filteredCount !== null && n.filteredCount !== n.totalCount ? `${n.filteredCount} / ${n.totalCount}` : String(n.totalCount));
    function k(P) {
      P && i("update:viewMode", P);
    }
    function g(P) {
      P && i("update:groupBy", P);
    }
    function E(P) {
      c.value = P.currentTarget instanceof HTMLElement ? P.currentTarget : null, l.value = !l.value;
    }
    function x(P) {
      const N = P.toLowerCase(), A = n.selectedLabels.some((z) => z.toLowerCase() === N) ? n.selectedLabels.filter((z) => z.toLowerCase() !== N) : [...n.selectedLabels, P];
      i("update:selectedLabels", A);
    }
    function $(P) {
      const N = P.toLowerCase();
      return n.selectedLabels.some((R) => R.toLowerCase() === N);
    }
    function m() {
      i("update:statusFilter", null), i("update:selectedLabels", []), u.value = "";
    }
    function M() {
      a.value?.querySelectorAll('[data-testid="view-mode"] button')?.forEach((R, A) => {
        const z = o[A]?.label;
        z && R.setAttribute("aria-label", z);
      }), a.value?.querySelectorAll('[data-testid="group-by-seg"] button')?.forEach((R, A) => {
        const z = r[A]?.label;
        z && R.setAttribute("aria-label", `Group by ${z}`);
      });
    }
    je(M), cw(M);
    function y(P) {
      return P.currentTarget instanceof HTMLElement ? P.currentTarget : null;
    }
    return (P, N) => (b(), C("header", {
      ref_key: "headerEl",
      ref: a,
      class: "kx-head wf-head-unified"
    }, [
      v("div", Vb, [
        V(p(se), {
          icon: "tabler:route",
          "aria-hidden": "true"
        })
      ]),
      v("div", Fb, [
        v("div", zb, [
          v("h1", {
            class: "kx-title",
            title: Qb
          }, "Workflows"),
          v("span", {
            class: _e(["kx-count-muted wf-count-badge", { "kx-count--pending": e.totalCount === null }])
          }, j(w.value), 3)
        ])
      ]),
      v("div", Hb, [
        V(p(yr), {
          "data-testid": "view-mode",
          class: "kx-seg wf-view-seg",
          "model-value": e.viewMode,
          options: [...o],
          "option-label": "label",
          "option-value": "value",
          "aria-label": "View mode",
          "allow-empty": !1,
          "onUpdate:modelValue": k
        }, {
          option: ae(({ option: R }) => [
            V(p(se), {
              icon: R.icon,
              class: "wf-seg-ico",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            v("span", Ub, j(R.label), 1)
          ]),
          _: 1
        }, 8, ["model-value", "options"]),
        V(p(yr), {
          "data-testid": "group-by-seg",
          class: "kx-seg wf-group-seg",
          "model-value": e.groupBy,
          options: [...r],
          "option-label": "label",
          "option-value": "value",
          "aria-label": "Group workflows by",
          "allow-empty": !1,
          "onUpdate:modelValue": g
        }, null, 8, ["model-value", "options"]),
        V(p(zt), {
          "data-testid": "group-by-select",
          class: "wf-group-select wf-label-select",
          "model-value": e.groupBy,
          options: [...r],
          "option-label": "compactLabel",
          "option-value": "value",
          title: "Group workflows by",
          "aria-label": "Group workflows by",
          "onUpdate:modelValue": g
        }, null, 8, ["model-value", "options"]),
        V(p(mp), { class: "kx-search" }, {
          default: ae(() => [
            V(p(yp), null, {
              default: ae(() => [
                V(p(se), {
                  icon: "tabler:search",
                  class: "kx-search-ico",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }),
            V(p(ct), {
              value: e.q,
              class: "kx-search-input",
              type: "text",
              placeholder: "Search…",
              title: "Search workflows",
              "aria-label": "Search Workflows",
              onInput: N[0] || (N[0] = (R) => i("update:q", R.target.value))
            }, null, 8, ["value"])
          ]),
          _: 1
        }),
        V(p(ye), {
          "data-testid": "filter-workflows",
          class: "wf-filter-btn",
          severity: h.value > 0 ? void 0 : "secondary",
          outlined: h.value === 0,
          "aria-expanded": l.value,
          "aria-haspopup": "dialog",
          "aria-label": "Filter workflows",
          onClick: Re(E, ["stop"])
        }, {
          default: ae(() => [
            V(p(se), {
              icon: "tabler:filter",
              "aria-hidden": "true"
            }),
            N[7] || (N[7] = v("span", { class: "wf-btn-lbl-md" }, "Filter", -1)),
            h.value > 0 ? (b(), C("span", qb, j(h.value), 1)) : Y("", !0)
          ]),
          _: 1
        }, 8, ["severity", "outlined", "aria-expanded"]),
        V(p(ye), {
          "data-testid": "create-folder",
          class: "wf-folder-btn",
          severity: "secondary",
          outlined: "",
          title: "Create a new workflow folder",
          "aria-label": "New folder",
          onClick: N[1] || (N[1] = (R) => i("create-folder", y(R)))
        }, {
          default: ae(() => [
            V(p(se), {
              icon: "tabler:folder-plus",
              "aria-hidden": "true"
            }),
            N[8] || (N[8] = v("span", { class: "wf-btn-lbl-lg" }, "New folder", -1))
          ]),
          _: 1
        }),
        V(p(ye), {
          "data-testid": "import-workflow",
          class: "wf-import-btn",
          severity: "secondary",
          outlined: "",
          title: "Import a Workflow JSON file",
          "aria-label": "Import workflow",
          onClick: N[2] || (N[2] = (R) => i("import", y(R)))
        }, {
          default: ae(() => [
            V(p(se), {
              icon: "tabler:file-import",
              "aria-hidden": "true"
            }),
            N[9] || (N[9] = v("span", { class: "wf-btn-lbl-xl" }, "Import", -1))
          ]),
          _: 1
        }),
        V(p(ye), {
          "data-testid": "create-workflow",
          "aria-label": "New Workflow",
          onClick: N[3] || (N[3] = (R) => i("create", y(R)))
        }, {
          default: ae(() => [
            V(p(se), {
              icon: "tabler:plus",
              "aria-hidden": "true"
            }),
            N[10] || (N[10] = v("span", { class: "wf-btn-lbl-sm" }, "New Workflow", -1))
          ]),
          _: 1
        })
      ]),
      V(eo, {
        open: l.value,
        "onUpdate:open": N[6] || (N[6] = (R) => l.value = R),
        anchor: c.value,
        align: "right",
        width: 320
      }, {
        default: ae(() => [
          v("div", {
            class: "wf-popover",
            role: "dialog",
            "aria-label": "Filter workflows",
            onClick: N[5] || (N[5] = Re(() => {
            }, ["stop"]))
          }, [
            v("div", Wb, [
              N[11] || (N[11] = v("span", null, "Filter workflows", -1)),
              h.value > 0 ? (b(), C("button", {
                key: 0,
                type: "button",
                class: "wf-pop-link",
                onClick: m
              }, "Reset")) : Y("", !0)
            ]),
            N[12] || (N[12] = v("div", { class: "wf-pop-sec" }, "Status", -1)),
            v("div", jb, [
              (b(), C(de, null, Me(s, (R) => v("button", {
                key: R.label,
                type: "button",
                class: _e(["wf-pop-chip", { "is-selected": e.statusFilter === R.value }]),
                onClick: (A) => i("update:statusFilter", R.value)
              }, j(R.label), 11, Gb)), 64))
            ]),
            d.value.length ? (b(), C(de, { key: 0 }, [
              v("div", Yb, "Labels (" + j(d.value.length) + ")", 1),
              V(p(ct), {
                modelValue: u.value,
                "onUpdate:modelValue": N[4] || (N[4] = (R) => u.value = R),
                class: "wf-pop-input",
                type: "text",
                placeholder: "Search labels…",
                "aria-label": "Search labels"
              }, null, 8, ["modelValue"]),
              v("div", Xb, [
                (b(!0), C(de, null, Me(f.value, (R) => (b(), C("button", {
                  key: R.label,
                  type: "button",
                  class: _e(["wf-pop-chip", { "is-selected": $(R.label) }]),
                  onClick: (A) => x(R.label)
                }, [
                  v("span", null, j(R.label), 1),
                  R.count > 0 ? (b(), C("span", Zb, j(R.count), 1)) : Y("", !0)
                ], 10, Kb))), 128)),
                f.value.length ? Y("", !0) : (b(), C("span", Jb, "No matching labels"))
              ])
            ], 64)) : Y("", !0)
          ])
        ]),
        _: 1
      }, 8, ["open", "anchor"])
    ], 512));
  }
}), t1 = { key: 0 }, Np = /* @__PURE__ */ Ce({
  __name: "ComponentDeletion",
  props: {
    state: {}
  },
  emits: ["retry"],
  setup(e) {
    const t = e, n = W(() => t.state.deletion_job === null || ["dead", "cancelled"].includes(t.state.deletion_job?.status || ""));
    return (i, o) => e.state.deleting_at ? (b(), C("span", {
      key: 0,
      class: "component-deletion",
      role: "status",
      onClick: o[1] || (o[1] = Re(() => {
      }, ["stop"])),
      onKeydown: o[2] || (o[2] = Re(() => {
      }, ["stop"]))
    }, [
      n.value ? (b(), C(de, { key: 0 }, [
        v("span", null, [
          o[3] || (o[3] = me("Deletion failed", -1)),
          e.state.deletion_job?.last_error ? (b(), C("span", t1, ": " + j(e.state.deletion_job.last_error), 1)) : Y("", !0)
        ]),
        V(p(ye), {
          label: "Retry deletion",
          severity: "secondary",
          size: "small",
          outlined: "",
          onClick: o[0] || (o[0] = Re((r) => i.$emit("retry"), ["stop"]))
        })
      ], 64)) : (b(), C(de, { key: 1 }, [
        V(p(xt), {
          class: "component-deletion-spinner",
          "aria-label": "Deletion in progress"
        }),
        o[4] || (o[4] = v("span", null, "Deleting…", -1))
      ], 64))
    ], 32)) : Y("", !0);
  }
});
function Yl(e) {
  return `${(e || "").normalize("NFKD").replace(/[^\w\s-]/g, "").trim().replace(/[\s_]+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "").toLowerCase() || "flow"}.flow.json`;
}
function Zr(e, t) {
  if (typeof document > "u") return;
  const n = new Blob([JSON.stringify(t, null, 2)], { type: "application/json" }), i = URL.createObjectURL(n), o = document.createElement("a");
  o.href = i, o.download = e, document.body.appendChild(o), o.click(), o.remove(), URL.revokeObjectURL(i);
}
const n1 = ["viewBox"], o1 = ["d"], i1 = ["x", "y", "width", "height"], r1 = ["x", "y"], s1 = ["x", "y"], a1 = {
  key: 0,
  points: "7 5 18 12 7 19 7 5",
  fill: "currentColor",
  stroke: "none"
}, l1 = {
  key: 6,
  points: "20 6 9 17 4 12"
}, u1 = {
  key: 7,
  points: "13 2 3 14 12 14 11 22 21 10 12 10 13 2"
}, c1 = ["x", "y"], d1 = ["cx", "cy"], f1 = {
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
      const a = s.nodes.slice(0, 12), l = [...new Set(a.map((N) => Math.round(N.x / 10) * 10))].sort((N, R) => N - R), c = /* @__PURE__ */ new Map();
      l.forEach((N, R) => c.set(N, R));
      const u = Math.max(1, l.length), d = 14, f = u >= 6 ? 10 : 14, h = Math.min(82, Math.max(46, Math.floor((t.width - d * 2 - f * (u - 1)) / u))), w = 24, k = u * h + (u - 1) * f, g = Math.max(d, (t.width - k) / 2), E = t.topPad, $ = Math.max(w, t.height - E - 14 - w), m = Math.max(4, Math.floor((h - 24) / 4.8)), M = /* @__PURE__ */ new Map();
      a.forEach((N, R) => {
        const A = c.get(Math.round(N.x / 10) * 10) ?? 0, z = M.get(A) ?? [];
        z.push(R), M.set(A, z);
      });
      const y = new Array(a.length);
      for (const [N, R] of M.entries()) {
        R.sort((O, J) => a[O].y - a[J].y);
        const A = R.length, z = g + N * (h + f);
        R.forEach((O, J) => {
          const _ = a[O];
          let I;
          if (A === 1)
            I = E + _.y / 100 * $;
          else {
            const D = Math.min(w + 10, $ / Math.max(1, A - 1)), L = D * (A - 1);
            I = E + ($ - L) / 2 + J * D;
          }
          const S = _.l.length > m ? `${_.l.slice(0, m - 1)}…` : _.l;
          y[O] = { id: _.id, k: _.k, label: S, x: z, y: I, w: h, h: w };
        });
      }
      const P = [];
      return s.edges.slice(0, 24).forEach((N, R) => {
        const A = y[N[0]], z = y[N[1]];
        if (!A || !z) return;
        const O = A.x + A.w, J = A.y + A.h / 2, _ = z.x, I = z.y + z.h / 2, S = Math.max(10, Math.abs(_ - O) * 0.48), D = `M ${O.toFixed(1)} ${J.toFixed(1)} C ${(O + S).toFixed(1)} ${J.toFixed(1)}, ${(_ - S).toFixed(1)} ${I.toFixed(1)}, ${_.toFixed(1)} ${I.toFixed(1)}`;
        P.push({ key: `e-${R}`, d: D, branch: N[2] ?? "" });
      }), { nodes: y, edges: P };
    });
    return (s, a) => (b(), C("div", {
      ref_key: "hostEl",
      ref: n,
      class: "wf-dag-wrap"
    }, [
      i.value && r.value.nodes.length ? (b(), C("svg", {
        key: 0,
        class: "wf-dag-svg",
        viewBox: `0 0 ${e.width} ${e.height}`,
        preserveAspectRatio: "xMidYMid meet",
        "aria-hidden": "true"
      }, [
        (b(!0), C(de, null, Me(r.value.edges, (l) => (b(), C("path", {
          key: l.key,
          d: l.d,
          fill: "none",
          class: _e(["wf-dag-edge", [
            l.branch === "error" && "wf-dag-edge--err",
            l.branch !== "error" && e.runTone === "ok" && "wf-dag-edge--ok"
          ]])
        }, null, 10, o1))), 128)),
        (b(!0), C(de, null, Me(r.value.nodes, (l) => (b(), C("g", {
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
          }, null, 8, i1),
          v("rect", {
            x: l.x + 3,
            y: l.y + 4,
            width: "16",
            height: "16",
            rx: "4",
            class: "wf-dag-node-ico-bg"
          }, null, 8, r1),
          (b(), C("svg", {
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
            l.k === "trigger" ? (b(), C("polygon", a1)) : l.k === "agent" ? (b(), C(de, { key: 1 }, [
              a[0] || (a[0] = v("rect", {
                x: "5",
                y: "7",
                width: "14",
                height: "11",
                rx: "2"
              }, null, -1)),
              a[1] || (a[1] = v("path", { d: "M12 7V4M9 12h.01M15 12h.01" }, null, -1))
            ], 64)) : l.k === "condition" ? (b(), C(de, { key: 2 }, [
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
            ], 64)) : l.k === "tool" ? (b(), C(de, { key: 3 }, [
              a[6] || (a[6] = v("polyline", { points: "16 18 22 12 16 6" }, null, -1)),
              a[7] || (a[7] = v("polyline", { points: "8 6 2 12 8 18" }, null, -1))
            ], 64)) : l.k === "review" ? (b(), C(de, { key: 4 }, [
              a[8] || (a[8] = v("polyline", { points: "22 12 16 12 14 15 10 15 8 12 2 12" }, null, -1)),
              a[9] || (a[9] = v("path", { d: "M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" }, null, -1))
            ], 64)) : l.k === "subflow" ? (b(), C(de, { key: 5 }, [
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
            ], 64)) : l.k === "end" ? (b(), C("polyline", l1)) : (b(), C("polygon", u1))
          ], 8, s1)),
          v("text", {
            x: l.x + 22,
            y: l.y + 15.2,
            class: "wf-dag-node-lbl"
          }, j(l.label), 9, c1),
          e.runTone === "ok" || e.runTone === "error" ? (b(), C("circle", {
            key: 0,
            cx: l.x + l.w - 4,
            cy: l.y + 4,
            r: "2.4",
            class: _e(["wf-dag-run-dot", e.runTone === "error" ? "wf-dag-run-dot--err" : "wf-dag-run-dot--ok"])
          }, null, 10, d1)) : Y("", !0)
        ], 2))), 128))
      ], 8, n1)) : (b(), C("div", f1, "No steps yet"))
    ], 512));
  }
}), p1 = {
  class: "wf-table-head",
  role: "row"
}, h1 = {
  key: 0,
  role: "columnheader"
}, v1 = ["onClick", "onKeydown", "onDragover", "onDragleave", "onDrop"], g1 = ["title"], m1 = { class: "wf-group-count" }, y1 = {
  key: 2,
  class: "wf-group-summary"
}, w1 = ["aria-label", "onClick"], b1 = ["aria-label", "onClick"], k1 = ["tabindex", "aria-disabled", "draggable", "onDragstart", "onClick", "onKeydown"], _1 = {
  class: "wf-row-main",
  role: "cell"
}, $1 = {
  key: 0,
  class: "wf-drag-grip",
  "aria-hidden": "true",
  title: "Drag to another folder"
}, E1 = { class: "wf-row-ico" }, x1 = { class: "wf-row-text" }, S1 = { class: "wf-title-line" }, C1 = { class: "wf-row-name" }, N1 = ["title"], I1 = ["title", "aria-label", "disabled", "onClick"], M1 = ["aria-label", "disabled", "onClick"], T1 = { key: 0 }, O1 = ["title"], A1 = {
  key: 2,
  class: "wf-row-sub"
}, R1 = {
  key: 0,
  class: "wf-folder-cell",
  role: "cell",
  "data-label": "Folder"
}, D1 = ["title"], P1 = { class: "wf-folder-pill-name" }, L1 = {
  key: 1,
  class: "wf-folder-pill wf-folder-pill--uncat"
}, B1 = ["aria-label", "title", "onClick"], V1 = ["title"], F1 = {
  key: 0,
  class: "wf-fs-extra"
}, z1 = {
  key: 1,
  class: "wf-flow-empty"
}, H1 = {
  class: "wf-status-cell",
  role: "cell",
  "data-label": "Status"
}, U1 = {
  class: "wf-lastrun",
  role: "cell",
  "data-label": "Last run"
}, q1 = ["title"], W1 = {
  key: 1,
  class: "wf-last-run-meta"
}, j1 = {
  class: "wf-row-updated",
  role: "cell",
  "data-label": "Updated"
}, G1 = ["aria-label"], Y1 = { class: "wf-pop-head" }, X1 = ["title"], K1 = { class: "wf-pop-sec" }, Z1 = { class: "wf-pop-chips" }, J1 = ["aria-label", "disabled", "onClick"], Q1 = {
  key: 0,
  class: "wf-pop-empty"
}, e0 = {
  key: 0,
  class: "wf-pop-chips wf-pop-chips--scroll"
}, t0 = ["disabled", "onClick"], n0 = ["aria-label"], o0 = { class: "wf-dag-pop-head" }, i0 = { class: "wf-dag-pop-titles" }, r0 = { class: "wf-dag-pop-name" }, s0 = { class: "wf-dag-pop-sub" }, a0 = { class: "wf-dag-pop-canvas" }, l0 = { class: "wf-dag-pop-foot" }, u0 = { class: "wf-dag-pop-meta" }, c0 = ["onClick"], d0 = { class: "wf-menu-grow" }, f0 = ["disabled", "title"], p0 = /* @__PURE__ */ Ce({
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
    const r = e, s = t, a = G(null), l = G(null), c = G(""), u = G(""), d = G(null), f = W({
      get: () => a.value !== null,
      set: (ee) => {
        ee || z();
      }
    }), h = W(() => R(a.value)), w = G(null), k = G(null), g = W({
      get: () => w.value !== null,
      set: (ee) => {
        ee || J();
      }
    }), E = W(() => R(w.value)), x = G(null), $ = G(""), m = G(null), M = W({
      get: () => x.value !== null,
      set: (ee) => {
        ee || U();
      }
    }), y = W(() => R(x.value)), P = G(null), N = G(null);
    function R(ee) {
      if (!ee) return null;
      const X = r.items.find((q) => q.kind === "row" && q.row.id === ee);
      return X?.kind === "row" ? X.row : null;
    }
    function A(ee, X) {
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
    function O(ee, X) {
      if (X.stopPropagation(), U(), z(), w.value === ee) {
        J();
        return;
      }
      w.value = ee, k.value = X.currentTarget instanceof HTMLElement ? X.currentTarget : null;
    }
    function J() {
      w.value = null, k.value = null;
    }
    const _ = W(() => {
      const ee = h.value;
      if (!ee) return [];
      const X = new Set(ee.labels.map((ce) => ce.toLowerCase())), q = c.value.trim().toLowerCase();
      return r.allLabels.filter((ce) => !X.has(ce.toLowerCase()) && (!q || ce.toLowerCase().includes(q))).slice(0, 14);
    });
    async function I(ee, X) {
      u.value = ee, s("label-error", "");
      try {
        const q = await jl(ee, X);
        s("labels-saved", ee, q);
      } catch (q) {
        s("label-error", qe(q, "Couldn’t update labels."));
      } finally {
        u.value = "";
      }
    }
    async function S(ee, X) {
      const q = X ?? c.value, ce = Fn(ee.labels), be = Ep(ce, q);
      X || (c.value = ""), be !== ce && await I(ee.id, be);
    }
    async function D(ee, X) {
      await I(ee.id, xp(Fn(ee.labels), X));
    }
    function L(ee, X) {
      if (X.stopPropagation(), z(), J(), x.value === ee) {
        U();
        return;
      }
      x.value = ee, m.value = X.currentTarget instanceof HTMLElement ? X.currentTarget : null;
    }
    function U() {
      x.value = null, m.value = null;
    }
    async function te(ee) {
      U(), $.value = ee.id, s("export-error", "");
      try {
        const X = await Gl(ee.id);
        Zr(Yl(ee.title), X);
      } catch (X) {
        s("export-error", qe(X, "Couldn’t export this Workflow."));
      } finally {
        $.value = "";
      }
    }
    function Q(ee, X) {
      r.draggable && (P.value = ee, X.dataTransfer?.setData("text/plain", ee));
    }
    function le() {
      P.value = null, N.value = null;
    }
    function Z(ee, X) {
      !r.draggable || !P.value || (X.preventDefault(), N.value = ee);
    }
    function ie(ee, X) {
      if (!r.draggable || ee === void 0) return;
      X.preventDefault();
      const q = P.value || X.dataTransfer?.getData("text/plain") || "";
      P.value = null, N.value = null, q && s("move-to-folder", q, ee);
    }
    function ne(ee) {
      return ee.slice(2).join(", ");
    }
    return (ee, X) => (b(), C(de, null, [
      v("div", {
        class: _e(["kx-list wf-table", { "wf-table--with-folder": e.showFolderCol }]),
        role: "table",
        "aria-label": "Workflows"
      }, [
        v("div", p1, [
          X[19] || (X[19] = v("span", { role: "columnheader" }, "Workflow & Labels", -1)),
          e.showFolderCol ? (b(), C("span", h1, "Folder")) : Y("", !0),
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
        (b(!0), C(de, null, Me(e.items, (q) => (b(), C(de, {
          key: q.key
        }, [
          q.kind === "header" ? (b(), C("div", {
            key: 0,
            class: _e(["wf-group-head", {
              "wf-group-head--empty": q.empty,
              "is-collapsed": q.collapsed,
              "is-drag-over": N.value === q.key
            }]),
            role: "row",
            tabindex: "0",
            onClick: (ce) => s("toggle-group", q.key),
            onKeydown: [
              nt(Re((ce) => s("toggle-group", q.key), ["prevent"]), ["enter"]),
              nt(Re((ce) => s("toggle-group", q.key), ["prevent"]), ["space"])
            ],
            onDragover: (ce) => Z(q.key, ce),
            onDragleave: (ce) => N.value === q.key && (N.value = null),
            onDrop: (ce) => ie(q.folderId, ce)
          }, [
            V(p(se), {
              icon: "tabler:chevron-down",
              class: "wf-group-chev",
              "aria-hidden": "true"
            }),
            q.color ? (b(), C("span", {
              key: 0,
              class: _e(["wf-folder-dot", `wf-dot--${q.color}`]),
              "aria-hidden": "true"
            }, null, 2)) : (b(), ue(p(se), {
              key: 1,
              icon: q.empty ? "tabler:tag-off" : "tabler:tag",
              "aria-hidden": "true"
            }, null, 8, ["icon"])),
            v("span", {
              class: "wf-group-title",
              title: q.header
            }, j(q.header), 9, g1),
            v("span", m1, j(q.count), 1),
            q.summary ? (b(), C("span", y1, j(q.summary), 1)) : Y("", !0),
            q.editable && q.folderId ? (b(), C("span", {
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
                V(p(se), {
                  icon: "tabler:pencil",
                  "aria-hidden": "true"
                }),
                X[25] || (X[25] = v("span", null, "Rename", -1))
              ], 8, w1),
              v("button", {
                type: "button",
                class: "wf-group-act-btn wf-group-act-btn--danger",
                "aria-label": `Delete ${q.header}`,
                title: "Delete folder (keeps workflows)",
                onClick: (ce) => s("delete-folder", q.folderId)
              }, [
                V(p(se), {
                  icon: "tabler:trash",
                  "aria-hidden": "true"
                })
              ], 8, b1)
            ])) : Y("", !0)
          ], 42, v1)) : (b(), C("div", {
            key: 1,
            class: _e(["kx-row wf-row", {
              "kx-row-deleting": !!q.row.deleting_at,
              "is-dragging": P.value === q.row.id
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
            v("span", _1, [
              e.draggable ? (b(), C("span", $1, [
                V(p(se), { icon: "tabler:grip-vertical" })
              ])) : Y("", !0),
              v("span", E1, [
                V(p(se), {
                  icon: "tabler:route",
                  "aria-hidden": "true"
                })
              ]),
              v("span", x1, [
                v("span", S1, [
                  Vt((b(), C("span", C1, [
                    me(j(q.row.title), 1)
                  ])), [
                    [p(kw)]
                  ]),
                  v("span", {
                    class: "wf-labels-cell",
                    role: "group",
                    "aria-label": "Labels",
                    onClick: X[1] || (X[1] = Re(() => {
                    }, ["stop"]))
                  }, [
                    (b(!0), C(de, null, Me(q.row.labels, (ce, be) => (b(), C("span", {
                      key: ce,
                      class: _e(["wf-label-chip", be >= 2 && "wf-label-chip--overflow"])
                    }, [
                      v("span", {
                        class: "wf-label-chip-text",
                        title: ce
                      }, j(ce), 9, N1)
                    ], 2))), 128)),
                    q.row.labels.length > 2 ? (b(), C("button", {
                      key: 0,
                      type: "button",
                      class: "wf-label-more",
                      title: ne(q.row.labels),
                      "aria-label": `Manage all ${q.row.labels.length} labels for ${q.row.title}`,
                      disabled: !!q.row.deleting_at || u.value === q.row.id,
                      onClick: Re((ce) => A(q.row.id, ce), ["stop"])
                    }, "+" + j(q.row.labels.length - 2), 9, I1)) : (b(), C("button", {
                      key: 1,
                      type: "button",
                      class: _e(["wf-label-add-inline", { "wf-label-add-inline--empty": !q.row.labels.length }]),
                      "aria-label": `Manage labels for ${q.row.title}`,
                      disabled: !!q.row.deleting_at || u.value === q.row.id,
                      onClick: Re((ce) => A(q.row.id, ce), ["stop"])
                    }, [
                      V(p(se), {
                        icon: "tabler:plus",
                        "aria-hidden": "true"
                      }),
                      q.row.labels.length ? Y("", !0) : (b(), C("span", T1, "Label"))
                    ], 10, M1))
                  ])
                ]),
                q.row.deleting_at ? (b(), ue(Np, {
                  key: 0,
                  state: q.row,
                  inline: ""
                }, null, 8, ["state"])) : q.row.description ? (b(), C("span", {
                  key: 1,
                  class: "wf-row-sub",
                  title: q.row.description
                }, j(q.row.description), 9, O1)) : q.row.subline ? (b(), C("span", A1, j(q.row.subline), 1)) : Y("", !0)
              ])
            ]),
            e.showFolderCol ? (b(), C("span", R1, [
              q.row.groupName ? (b(), C("span", {
                key: 0,
                class: "wf-folder-pill",
                title: q.row.groupName
              }, [
                v("span", {
                  class: _e(["wf-folder-dot", `wf-dot--${q.row.groupColor}`]),
                  "aria-hidden": "true"
                }, null, 2),
                v("span", P1, j(q.row.groupName), 1)
              ], 8, D1)) : (b(), C("span", L1, "Uncategorized"))
            ])) : Y("", !0),
            v("span", {
              class: "wf-flow-cell",
              role: "cell",
              "data-label": "Flow",
              onClick: X[2] || (X[2] = Re(() => {
              }, ["stop"]))
            }, [
              q.row.preview && q.row.preview.nodes.length ? (b(), C("button", {
                key: 0,
                type: "button",
                class: _e(["wf-flow-strip", { "is-active": w.value === q.row.id }]),
                "aria-label": `Preview workflow graph for ${q.row.title}`,
                title: `Preview ${q.row.preview.n} steps`,
                onClick: Re((ce) => O(q.row.id, ce), ["stop"])
              }, [
                (b(!0), C(de, null, Me(q.row.preview.nodes.slice(0, 5), (ce, be) => (b(), C(de, {
                  key: ce.id
                }, [
                  be > 0 ? (b(), ue(p(se), {
                    key: 0,
                    icon: "tabler:arrow-narrow-right",
                    class: "wf-fs-arrow",
                    "aria-hidden": "true"
                  })) : Y("", !0),
                  v("span", {
                    class: _e(["wf-fs-node", `wf-fs--${ce.k}`]),
                    title: ce.l
                  }, [
                    V(p(se), {
                      icon: o(ce.k),
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ], 10, V1)
                ], 64))), 128)),
                q.row.preview.n > 5 ? (b(), C("span", F1, "+" + j(q.row.preview.n - 5), 1)) : Y("", !0)
              ], 10, B1)) : (b(), C("span", z1, j(q.row.steps > 0 ? `${q.row.steps} steps` : "Empty draft"), 1))
            ]),
            v("span", H1, [
              V(p($t), {
                class: "wf-status-tag",
                severity: n(q.row.status.tone),
                title: q.row.status.hasDraft && q.row.status.published ? "Published, with unpublished draft edits" : q.row.status.published ? "Published" : "Not published yet"
              }, {
                default: ae(() => [
                  q.row.status.hasDraft && q.row.status.published ? (b(), ue(p(se), {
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
            v("span", U1, [
              V(p($t), {
                class: "wf-last-run-tag",
                severity: i(q.row),
                title: q.row.lastRun.title
              }, {
                default: ae(() => [
                  q.row.lastRun.present && q.row.lastRun.tone === "pending" ? (b(), ue(p(xt), {
                    key: 0,
                    class: "wf-status-spinner",
                    "stroke-width": "4",
                    "aria-label": "Run in progress"
                  })) : (b(), ue(p(se), {
                    key: 1,
                    icon: q.row.lastRun.icon,
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])),
                  v("span", null, j(q.row.lastRun.label), 1)
                ]),
                _: 2
              }, 1032, ["severity", "title"]),
              q.row.lastRun.cause ? (b(), C("span", {
                key: 0,
                class: "wf-last-run-cause",
                title: q.row.lastRun.cause
              }, j(q.row.lastRun.cause), 9, q1)) : q.row.lastRun.duration || q.row.runs > 0 ? (b(), C("span", W1, j([q.row.lastRun.duration, q.row.runs > 0 ? `${q.row.runs} run${q.row.runs === 1 ? "" : "s"}` : ""].filter(Boolean).join(" · ")), 1)) : Y("", !0)
            ]),
            v("span", j1, j(q.row.updated), 1),
            v("span", {
              class: "wf-row-actions",
              role: "cell",
              onClick: X[3] || (X[3] = Re(() => {
              }, ["stop"]))
            }, [
              V(p(ye), {
                class: _e(["wf-row-menu-btn", x.value === q.row.id && "is-open"]),
                disabled: !!q.row.deleting_at,
                text: "",
                rounded: "",
                severity: "secondary",
                "aria-label": `Actions for ${q.row.title}`,
                "aria-expanded": x.value === q.row.id,
                onClick: Re((ce) => L(q.row.id, ce), ["stop"])
              }, {
                default: ae(() => [
                  V(p(se), {
                    icon: "tabler:dots-vertical",
                    "aria-hidden": "true"
                  })
                ]),
                _: 1
              }, 8, ["disabled", "class", "aria-label", "aria-expanded", "onClick"])
            ])
          ], 42, k1))
        ], 64))), 128))
      ], 2),
      V(eo, {
        open: f.value,
        "onUpdate:open": X[7] || (X[7] = (q) => f.value = q),
        anchor: l.value,
        align: "left",
        width: 310
      }, {
        default: ae(() => [
          h.value ? (b(), C("div", {
            key: 0,
            class: "wf-popover",
            role: "dialog",
            "aria-label": `Labels for ${h.value.title}`,
            onClick: X[6] || (X[6] = Re(() => {
            }, ["stop"]))
          }, [
            v("div", Y1, [
              v("span", {
                class: "wf-pop-title",
                title: h.value.title
              }, j(h.value.title), 9, X1),
              v("button", {
                type: "button",
                class: "wf-pop-close",
                "aria-label": "Close labels",
                onClick: z
              }, "×")
            ]),
            v("div", K1, "Assigned (" + j(h.value.labels.length) + ")", 1),
            v("div", Z1, [
              (b(!0), C(de, null, Me(h.value.labels, (q) => (b(), C("span", {
                key: q,
                class: "wf-pop-chip is-selected"
              }, [
                v("span", null, j(q), 1),
                v("button", {
                  type: "button",
                  class: "wf-pop-chip-rm",
                  "aria-label": `Remove label ${q} from ${h.value.title}`,
                  disabled: u.value === h.value.id,
                  onClick: (ce) => D(h.value, q)
                }, "×", 8, J1)
              ]))), 128)),
              h.value.labels.length ? Y("", !0) : (b(), C("span", Q1, "No labels assigned"))
            ]),
            X[26] || (X[26] = v("div", { class: "wf-pop-sec" }, "Add label", -1)),
            V(p(ct), {
              ref_key: "labelInputRef",
              ref: d,
              modelValue: c.value,
              "onUpdate:modelValue": X[4] || (X[4] = (q) => c.value = q),
              class: "wf-pop-input",
              type: "text",
              placeholder: "Type label and press Enter…",
              "aria-label": `Add a label to ${h.value.title}`,
              onKeydown: [
                X[5] || (X[5] = nt(Re((q) => S(h.value), ["stop", "prevent"]), ["enter"])),
                nt(Re(z, ["stop"]), ["escape"])
              ]
            }, null, 8, ["modelValue", "aria-label", "onKeydown"]),
            _.value.length ? (b(), C("div", e0, [
              (b(!0), C(de, null, Me(_.value, (q) => (b(), C("button", {
                key: q,
                type: "button",
                class: "wf-pop-chip",
                disabled: u.value === h.value.id,
                onClick: (ce) => S(h.value, q)
              }, "+ " + j(q), 9, t0))), 128))
            ])) : Y("", !0)
          ], 8, G1)) : Y("", !0)
        ]),
        _: 1
      }, 8, ["open", "anchor"]),
      V(eo, {
        open: g.value,
        "onUpdate:open": X[10] || (X[10] = (q) => g.value = q),
        anchor: k.value,
        align: "left",
        width: 380
      }, {
        default: ae(() => [
          E.value ? (b(), C("div", {
            key: 0,
            class: "wf-dag-popover",
            role: "dialog",
            "aria-label": `Graph preview for ${E.value.title}`,
            onClick: X[9] || (X[9] = Re(() => {
            }, ["stop"]))
          }, [
            v("div", o0, [
              v("div", i0, [
                v("div", r0, j(E.value.title), 1),
                v("div", s0, j(E.value.preview ? `${E.value.preview.n} steps · ${E.value.preview.e} connections` : E.value.subline), 1)
              ]),
              v("button", {
                type: "button",
                class: "wf-pop-close",
                "aria-label": "Close preview",
                onClick: J
              }, "×")
            ]),
            v("div", a0, [
              V(Ip, {
                preview: E.value.preview,
                width: 380,
                height: 164,
                "top-pad": 18,
                "run-tone": E.value.lastRun.present ? E.value.lastRun.tone : ""
              }, null, 8, ["preview", "run-tone"])
            ]),
            v("div", l0, [
              v("span", u0, j(E.value.lastRun.title), 1),
              V(p(ye), {
                size: "small",
                severity: "secondary",
                outlined: "",
                onClick: X[8] || (X[8] = (q) => {
                  J(), s("open", E.value.id);
                })
              }, {
                default: ae(() => [
                  X[27] || (X[27] = v("span", null, "Open in Builder", -1)),
                  V(p(se), {
                    icon: "tabler:arrow-right",
                    "aria-hidden": "true"
                  })
                ]),
                _: 1
              })
            ])
          ], 8, n0)) : Y("", !0)
        ]),
        _: 1
      }, 8, ["open", "anchor"]),
      V(eo, {
        open: M.value,
        "onUpdate:open": X[18] || (X[18] = (q) => M.value = q),
        anchor: m.value,
        align: "right",
        width: 216
      }, {
        default: ae(() => [
          y.value ? (b(), C("div", {
            key: 0,
            class: "wf-row-menu",
            role: "menu",
            "aria-label": "Workflow actions",
            onClick: X[17] || (X[17] = Re(() => {
            }, ["stop"]))
          }, [
            e.folders.length ? (b(), C(de, { key: 0 }, [
              X[30] || (X[30] = v("div", { class: "wf-row-menu-sec" }, "Move to folder", -1)),
              (b(!0), C(de, null, Me(e.folders, (q) => (b(), C("button", {
                key: q.id,
                type: "button",
                class: "wf-row-menu-item",
                role: "menuitem",
                onClick: (ce) => {
                  s("move-to-folder", y.value.id, q.id), U();
                }
              }, [
                v("span", {
                  class: _e(["wf-folder-dot", `wf-dot--${q.color}`]),
                  "aria-hidden": "true"
                }, null, 2),
                v("span", d0, j(q.name), 1),
                y.value.groupId === q.id ? (b(), ue(p(se), {
                  key: 0,
                  icon: "tabler:check",
                  class: "wf-menu-check",
                  "aria-hidden": "true"
                })) : Y("", !0)
              ], 8, c0))), 128)),
              v("button", {
                type: "button",
                class: "wf-row-menu-item",
                role: "menuitem",
                onClick: X[11] || (X[11] = (q) => {
                  s("move-to-folder", y.value.id, null), U();
                })
              }, [
                X[28] || (X[28] = v("span", {
                  class: "wf-folder-dot wf-dot--slate",
                  "aria-hidden": "true"
                }, null, -1)),
                X[29] || (X[29] = v("span", { class: "wf-menu-grow" }, "Uncategorized", -1)),
                y.value.groupId ? Y("", !0) : (b(), ue(p(se), {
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
            y.value.preview && y.value.preview.nodes.length ? (b(), C("button", {
              key: 1,
              type: "button",
              class: "wf-row-menu-item",
              role: "menuitem",
              onClick: X[12] || (X[12] = (q) => O(y.value.id, { currentTarget: m.value, stopPropagation() {
              } }))
            }, [
              V(p(se), {
                icon: "tabler:hierarchy-2",
                "aria-hidden": "true"
              }),
              X[32] || (X[32] = v("span", null, "Preview graph", -1))
            ])) : Y("", !0),
            v("button", {
              type: "button",
              class: "wf-row-menu-item",
              role: "menuitem",
              onClick: X[13] || (X[13] = (q) => A(y.value.id, { currentTarget: m.value, stopPropagation() {
              } }))
            }, [
              V(p(se), {
                icon: "tabler:tag",
                "aria-hidden": "true"
              }),
              v("span", null, "Manage labels (" + j(y.value.labels.length) + ")", 1)
            ]),
            v("button", {
              type: "button",
              class: "wf-row-menu-item",
              role: "menuitem",
              onClick: X[14] || (X[14] = (q) => {
                s("share", y.value, m.value), U();
              })
            }, [
              V(p(se), {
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
              disabled: !y.value.status.published || $.value === y.value.id,
              title: y.value.status.published ? "Download this Workflow as JSON" : "Publish this Workflow before exporting",
              onClick: X[15] || (X[15] = (q) => te(y.value))
            }, [
              V(p(se), {
                icon: "tabler:download",
                "aria-hidden": "true"
              }),
              v("span", null, j($.value === y.value.id ? "Exporting…" : "Export"), 1)
            ], 8, f0),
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
                s("ask-delete", y.value, m.value), U();
              })
            }, [
              V(p(se), {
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
}), h0 = { class: "wf-cards-root" }, v0 = ["onClick", "onKeydown", "onDragover", "onDragleave", "onDrop"], g0 = ["title"], m0 = { class: "wf-group-count" }, y0 = { class: "wf-group-summary" }, w0 = ["aria-label", "onClick"], b0 = ["aria-label", "onClick"], k0 = {
  key: 1,
  class: "wf-cards-grid"
}, _0 = ["draggable", "onDragstart", "onClick"], $0 = { class: "wf-card-canvas" }, E0 = { class: "wf-card-canvas-badges" }, x0 = {
  key: 0,
  class: "wf-canvas-badge"
}, S0 = {
  key: 1,
  class: "wf-canvas-badge"
}, C0 = { class: "wf-canvas-badge" }, N0 = { class: "wf-card-body" }, I0 = { class: "wf-card-title-row" }, M0 = ["title"], T0 = ["title"], O0 = {
  key: 2,
  class: "wf-card-desc"
}, A0 = ["title"], R0 = ["title", "disabled", "onClick"], D0 = ["disabled", "onClick"], P0 = { key: 0 }, L0 = ["title"], B0 = {
  key: 0,
  class: "wf-card-runs-cnt"
}, V0 = ["aria-label"], F0 = { class: "wf-pop-head" }, z0 = { class: "wf-pop-title" }, H0 = { class: "wf-pop-sec" }, U0 = { class: "wf-pop-chips" }, q0 = ["onClick"], W0 = {
  key: 0,
  class: "wf-pop-empty"
}, j0 = {
  key: 0,
  class: "wf-pop-chips wf-pop-chips--scroll"
}, G0 = ["onClick"], Y0 = ["onClick"], X0 = { class: "wf-menu-grow" }, K0 = ["disabled"], Z0 = /* @__PURE__ */ Ce({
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
    function n(S) {
      return S === "published" ? "success" : "warn";
    }
    const i = e, o = t, r = G(null), s = G(null), a = G(""), l = G(""), c = G(null), u = W({
      get: () => r.value !== null,
      set: (S) => {
        S || (r.value = null, s.value = null);
      }
    }), d = G(null), f = G(null), h = G(""), w = W({
      get: () => d.value !== null,
      set: (S) => {
        S || (d.value = null, f.value = null);
      }
    }), k = G(null), g = G(null);
    function E(S) {
      if (!S) return null;
      for (const D of i.sections) {
        const L = D.rows.find((U) => U.id === S);
        if (L) return L;
      }
      return null;
    }
    const x = W(() => E(r.value)), $ = W(() => E(d.value)), m = W(() => {
      const S = x.value;
      if (!S) return [];
      const D = new Set(S.labels.map((U) => U.toLowerCase())), L = a.value.trim().toLowerCase();
      return i.allLabels.filter((U) => !D.has(U.toLowerCase()) && (!L || U.toLowerCase().includes(L))).slice(0, 14);
    });
    function M(S) {
      if (!S.rows.length) return "Empty — drop workflows here";
      const D = S.rows.filter((U) => U.status.published).length, L = S.rows.length - D;
      return [D > 0 ? `${D} published` : "", L > 0 ? `${L} draft` : ""].filter(Boolean).join(" · ");
    }
    function y(S, D) {
      if (D.stopPropagation(), d.value = null, r.value === S) {
        r.value = null;
        return;
      }
      r.value = S, s.value = D.currentTarget instanceof HTMLElement ? D.currentTarget : null, a.value = "", ze(() => {
        const L = c.value?.$el;
        L instanceof HTMLInputElement && L.focus();
      });
    }
    async function P(S, D) {
      l.value = S, o("label-error", "");
      try {
        const L = await jl(S, D);
        o("labels-saved", S, L);
      } catch (L) {
        o("label-error", qe(L, "Couldn’t update labels."));
      } finally {
        l.value = "";
      }
    }
    async function N(S, D) {
      const L = D ?? a.value, U = Fn(S.labels), te = Ep(U, L);
      D || (a.value = ""), te !== U && await P(S.id, te);
    }
    async function R(S, D) {
      await P(S.id, xp(Fn(S.labels), D));
    }
    function A(S, D) {
      if (D.stopPropagation(), r.value = null, d.value === S) {
        d.value = null;
        return;
      }
      d.value = S, f.value = D.currentTarget instanceof HTMLElement ? D.currentTarget : null;
    }
    async function z(S) {
      d.value = null, h.value = S.id, o("export-error", "");
      try {
        const D = await Gl(S.id);
        Zr(Yl(S.title), D);
      } catch (D) {
        o("export-error", qe(D, "Couldn’t export this Workflow."));
      } finally {
        h.value = "";
      }
    }
    function O(S, D) {
      i.draggable && (k.value = S, D.dataTransfer?.setData("text/plain", S));
    }
    function J() {
      k.value = null, g.value = null;
    }
    function _(S, D) {
      !i.draggable || !k.value || (D.preventDefault(), g.value = S);
    }
    function I(S, D) {
      if (!i.draggable || S === void 0) return;
      D.preventDefault();
      const L = k.value || D.dataTransfer?.getData("text/plain") || "";
      k.value = null, g.value = null, L && o("move-to-folder", L, S);
    }
    return (S, D) => (b(), C(de, null, [
      v("div", h0, [
        (b(!0), C(de, null, Me(e.sections, (L) => (b(), C("section", {
          key: L.key,
          class: "wf-cards-section"
        }, [
          e.showHeaders ? (b(), C("div", {
            key: 0,
            class: _e(["wf-cards-group-head", {
              "is-collapsed": e.collapsedKeys.has(L.key),
              "is-drag-over": g.value === L.key
            }]),
            role: "button",
            tabindex: "0",
            onClick: (U) => o("toggle-group", L.key),
            onKeydown: [
              nt(Re((U) => o("toggle-group", L.key), ["prevent"]), ["enter"]),
              nt(Re((U) => o("toggle-group", L.key), ["prevent"]), ["space"])
            ],
            onDragover: (U) => _(L.key, U),
            onDragleave: (U) => g.value === L.key && (g.value = null),
            onDrop: (U) => I(L.folderId, U)
          }, [
            V(p(se), {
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
            }, j(L.header), 9, g0),
            v("span", m0, j(L.rows.length), 1),
            v("span", y0, j(M(L)), 1),
            L.editable && L.folderId ? (b(), C("span", {
              key: 0,
              class: "wf-group-actions",
              onClick: D[0] || (D[0] = Re(() => {
              }, ["stop"]))
            }, [
              v("button", {
                type: "button",
                class: "wf-group-act-btn",
                "aria-label": `Rename ${L.header}`,
                onClick: (U) => o("rename-folder", L.folderId)
              }, [
                V(p(se), {
                  icon: "tabler:pencil",
                  "aria-hidden": "true"
                }),
                D[15] || (D[15] = v("span", null, "Rename", -1))
              ], 8, w0),
              v("button", {
                type: "button",
                class: "wf-group-act-btn wf-group-act-btn--danger",
                "aria-label": `Delete ${L.header}`,
                onClick: (U) => o("delete-folder", L.folderId)
              }, [
                V(p(se), {
                  icon: "tabler:trash",
                  "aria-hidden": "true"
                })
              ], 8, b0)
            ])) : Y("", !0)
          ], 42, v0)) : Y("", !0),
          e.collapsedKeys.has(L.key) ? Y("", !0) : (b(), C("div", k0, [
            (b(!0), C(de, null, Me(L.rows, (U) => (b(), C("article", {
              key: U.id,
              class: _e(["wf-card", {
                "kx-row-deleting": !!U.deleting_at,
                "is-dragging": k.value === U.id
              }]),
              draggable: e.draggable && !U.deleting_at,
              onDragstart: (te) => O(U.id, te),
              onDragend: J,
              onClick: (te) => !U.deleting_at && o("open", U.id)
            }, [
              v("div", $0, [
                v("div", E0, [
                  U.groupName && !e.showHeaders ? (b(), C("span", x0, [
                    v("span", {
                      class: _e(["wf-folder-dot", `wf-dot--${U.groupColor}`]),
                      "aria-hidden": "true"
                    }, null, 2),
                    v("span", null, j(U.groupName), 1)
                  ])) : (b(), C("span", S0, j(U.updated), 1)),
                  v("span", C0, j(U.steps) + " step" + j(U.steps === 1 ? "" : "s"), 1)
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
              v("div", N0, [
                v("div", I0, [
                  v("span", {
                    class: "wf-card-title",
                    title: U.title
                  }, j(U.title), 9, M0),
                  V(p($t), {
                    class: "wf-status-tag",
                    severity: n(U.status.tone)
                  }, {
                    default: ae(() => [
                      U.status.hasDraft && U.status.published ? (b(), ue(p(se), {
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
                U.deleting_at ? (b(), ue(Np, {
                  key: 0,
                  state: U,
                  inline: ""
                }, null, 8, ["state"])) : U.description ? (b(), C("p", {
                  key: 1,
                  class: "wf-card-desc",
                  title: U.description
                }, j(U.description), 9, T0)) : U.subline ? (b(), C("p", O0, j(U.subline), 1)) : Y("", !0),
                v("div", {
                  class: "wf-labels-cell wf-card-tags",
                  onClick: D[1] || (D[1] = Re(() => {
                  }, ["stop"]))
                }, [
                  (b(!0), C(de, null, Me(U.labels, (te, Q) => (b(), C("span", {
                    key: te,
                    class: _e(["wf-label-chip", Q >= 2 && "wf-label-chip--overflow"])
                  }, [
                    v("span", {
                      class: "wf-label-chip-text",
                      title: te
                    }, j(te), 9, A0)
                  ], 2))), 128)),
                  U.labels.length > 2 ? (b(), C("button", {
                    key: 0,
                    type: "button",
                    class: "wf-label-more",
                    title: U.labels.slice(2).join(", "),
                    disabled: !!U.deleting_at || l.value === U.id,
                    onClick: Re((te) => y(U.id, te), ["stop"])
                  }, "+" + j(U.labels.length - 2), 9, R0)) : (b(), C("button", {
                    key: 1,
                    type: "button",
                    class: _e(["wf-label-add-inline", { "wf-label-add-inline--empty": !U.labels.length }]),
                    disabled: !!U.deleting_at || l.value === U.id,
                    onClick: Re((te) => y(U.id, te), ["stop"])
                  }, [
                    V(p(se), {
                      icon: "tabler:plus",
                      "aria-hidden": "true"
                    }),
                    U.labels.length ? Y("", !0) : (b(), C("span", P0, "Label"))
                  ], 10, D0))
                ])
              ]),
              v("div", {
                class: "wf-card-foot",
                onClick: D[2] || (D[2] = Re(() => {
                }, ["stop"]))
              }, [
                v("span", {
                  class: _e(["wf-card-run", `wf-card-run--${U.lastRun.present ? U.lastRun.tone : "none"}`]),
                  title: U.lastRun.title
                }, [
                  V(p(se), {
                    icon: U.lastRun.icon,
                    "aria-hidden": "true"
                  }, null, 8, ["icon"]),
                  v("span", null, j(U.lastRun.label), 1),
                  U.runs > 0 ? (b(), C("span", B0, "· " + j(U.runs) + " run" + j(U.runs === 1 ? "" : "s"), 1)) : Y("", !0)
                ], 10, L0),
                V(p(ye), {
                  class: "wf-row-menu-btn",
                  disabled: !!U.deleting_at,
                  text: "",
                  rounded: "",
                  severity: "secondary",
                  "aria-label": `Actions for ${U.title}`,
                  onClick: Re((te) => A(U.id, te), ["stop"])
                }, {
                  default: ae(() => [
                    V(p(se), {
                      icon: "tabler:dots-vertical",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }, 8, ["disabled", "aria-label", "onClick"])
              ])
            ], 42, _0))), 128))
          ]))
        ]))), 128))
      ]),
      V(eo, {
        open: u.value,
        "onUpdate:open": D[8] || (D[8] = (L) => u.value = L),
        anchor: s.value,
        align: "left",
        width: 310
      }, {
        default: ae(() => [
          x.value ? (b(), C("div", {
            key: 0,
            class: "wf-popover",
            role: "dialog",
            "aria-label": `Labels for ${x.value.title}`,
            onClick: D[7] || (D[7] = Re(() => {
            }, ["stop"]))
          }, [
            v("div", F0, [
              v("span", z0, j(x.value.title), 1),
              v("button", {
                type: "button",
                class: "wf-pop-close",
                "aria-label": "Close labels",
                onClick: D[3] || (D[3] = (L) => u.value = !1)
              }, "×")
            ]),
            v("div", H0, "Assigned (" + j(x.value.labels.length) + ")", 1),
            v("div", U0, [
              (b(!0), C(de, null, Me(x.value.labels, (L) => (b(), C("span", {
                key: L,
                class: "wf-pop-chip is-selected"
              }, [
                v("span", null, j(L), 1),
                v("button", {
                  type: "button",
                  class: "wf-pop-chip-rm",
                  onClick: (U) => R(x.value, L)
                }, "×", 8, q0)
              ]))), 128)),
              x.value.labels.length ? Y("", !0) : (b(), C("span", W0, "No labels assigned"))
            ]),
            D[16] || (D[16] = v("div", { class: "wf-pop-sec" }, "Add label", -1)),
            V(p(ct), {
              ref_key: "labelInputRef",
              ref: c,
              modelValue: a.value,
              "onUpdate:modelValue": D[4] || (D[4] = (L) => a.value = L),
              class: "wf-pop-input",
              type: "text",
              placeholder: "Type label and press Enter…",
              onKeydown: [
                D[5] || (D[5] = nt(Re((L) => N(x.value), ["stop", "prevent"]), ["enter"])),
                D[6] || (D[6] = nt(Re((L) => u.value = !1, ["stop"]), ["escape"]))
              ]
            }, null, 8, ["modelValue"]),
            m.value.length ? (b(), C("div", j0, [
              (b(!0), C(de, null, Me(m.value, (L) => (b(), C("button", {
                key: L,
                type: "button",
                class: "wf-pop-chip",
                onClick: (U) => N(x.value, L)
              }, "+ " + j(L), 9, G0))), 128))
            ])) : Y("", !0)
          ], 8, V0)) : Y("", !0)
        ]),
        _: 1
      }, 8, ["open", "anchor"]),
      V(eo, {
        open: w.value,
        "onUpdate:open": D[14] || (D[14] = (L) => w.value = L),
        anchor: f.value,
        align: "right",
        width: 216
      }, {
        default: ae(() => [
          $.value ? (b(), C("div", {
            key: 0,
            class: "wf-row-menu",
            role: "menu",
            "aria-label": "Workflow actions",
            onClick: D[13] || (D[13] = Re(() => {
            }, ["stop"]))
          }, [
            e.folders.length ? (b(), C(de, { key: 0 }, [
              D[19] || (D[19] = v("div", { class: "wf-row-menu-sec" }, "Move to folder", -1)),
              (b(!0), C(de, null, Me(e.folders, (L) => (b(), C("button", {
                key: L.id,
                type: "button",
                class: "wf-row-menu-item",
                role: "menuitem",
                onClick: (U) => {
                  o("move-to-folder", $.value.id, L.id), w.value = !1;
                }
              }, [
                v("span", {
                  class: _e(["wf-folder-dot", `wf-dot--${L.color}`]),
                  "aria-hidden": "true"
                }, null, 2),
                v("span", X0, j(L.name), 1),
                $.value.groupId === L.id ? (b(), ue(p(se), {
                  key: 0,
                  icon: "tabler:check",
                  class: "wf-menu-check",
                  "aria-hidden": "true"
                })) : Y("", !0)
              ], 8, Y0))), 128)),
              v("button", {
                type: "button",
                class: "wf-row-menu-item",
                role: "menuitem",
                onClick: D[9] || (D[9] = (L) => {
                  o("move-to-folder", $.value.id, null), w.value = !1;
                })
              }, [
                D[17] || (D[17] = v("span", {
                  class: "wf-folder-dot wf-dot--slate",
                  "aria-hidden": "true"
                }, null, -1)),
                D[18] || (D[18] = v("span", { class: "wf-menu-grow" }, "Uncategorized", -1)),
                $.value.groupId ? Y("", !0) : (b(), ue(p(se), {
                  key: 0,
                  icon: "tabler:check",
                  class: "wf-menu-check",
                  "aria-hidden": "true"
                }))
              ]),
              D[20] || (D[20] = v("div", {
                class: "wf-row-menu-sep",
                role: "separator"
              }, null, -1))
            ], 64)) : Y("", !0),
            v("button", {
              type: "button",
              class: "wf-row-menu-item",
              role: "menuitem",
              onClick: D[10] || (D[10] = (L) => {
                o("share", $.value, f.value), w.value = !1;
              })
            }, [
              V(p(se), {
                icon: "tabler:share",
                "aria-hidden": "true"
              }),
              D[21] || (D[21] = v("span", null, "Share", -1))
            ]),
            D[23] || (D[23] = v("div", {
              class: "wf-row-menu-sep",
              role: "separator"
            }, null, -1)),
            v("button", {
              type: "button",
              class: "wf-row-menu-item",
              role: "menuitem",
              disabled: !$.value.status.published || h.value === $.value.id,
              onClick: D[11] || (D[11] = (L) => z($.value))
            }, [
              V(p(se), {
                icon: "tabler:download",
                "aria-hidden": "true"
              }),
              v("span", null, j(h.value === $.value.id ? "Exporting…" : "Export"), 1)
            ], 8, K0),
            D[24] || (D[24] = v("div", {
              class: "wf-row-menu-sep",
              role: "separator"
            }, null, -1)),
            v("button", {
              type: "button",
              class: "wf-row-menu-item wf-row-menu-item--danger",
              role: "menuitem",
              onClick: D[12] || (D[12] = (L) => {
                o("ask-delete", $.value, f.value), w.value = !1;
              })
            }, [
              V(p(se), {
                icon: "tabler:trash",
                "aria-hidden": "true"
              }),
              D[22] || (D[22] = v("span", null, "Delete", -1))
            ])
          ])) : Y("", !0)
        ]),
        _: 1
      }, 8, ["open", "anchor"])
    ], 64));
  }
}), J0 = { class: "kx-modal-head-icon" }, Q0 = { class: "kx-modal-body" }, ek = { class: "kx-field" }, tk = { class: "kx-field" }, nk = /* @__PURE__ */ Ce({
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
    Ne(() => n.open, (h) => {
      h && (o.value = "", s.value = "", a.value?.clear());
    });
    function u(h) {
      h || i("close");
    }
    async function d(h) {
      const w = Array.isArray(h.files) ? h.files[0] : void 0;
      if (w) {
        s.value = "";
        try {
          o.value = await w.text();
        } catch {
          s.value = "Couldn’t read that file.";
        } finally {
          a.value?.clear();
        }
      }
    }
    async function f() {
      if (r.value) return;
      const h = o.value.trim();
      if (!h) {
        s.value = "Paste a Workflow export, or choose a file.";
        return;
      }
      let w;
      try {
        w = JSON.parse(h);
      } catch {
        s.value = "That isn’t valid JSON — paste a Workflow export.";
        return;
      }
      r.value = !0, s.value = "";
      try {
        const { flowId: k } = await wb(w);
        i("open", k);
      } catch (k) {
        s.value = qe(k, "Couldn’t import this Workflow.");
      } finally {
        r.value = !1;
      }
    }
    return (h, w) => (b(), ue(p(Ut), {
      visible: e.open,
      modal: !0,
      "dismissable-mask": !0,
      class: "kx-modal",
      pt: c,
      "aria-label": "Import Workflow",
      "onUpdate:visible": u
    }, {
      header: ae(() => [
        v("span", J0, [
          V(p(se), {
            icon: "tabler:file-import",
            "aria-hidden": "true"
          })
        ]),
        w[2] || (w[2] = v("div", {
          class: "kx-modal-head-text",
          style: { flex: "1" }
        }, [
          v("div", { class: "kx-modal-head-title" }, "Import a Workflow"),
          v("div", { class: "kx-modal-head-sub" }, "Paste an exported Workflow or choose a file. We’ll create a draft copy.")
        ], -1))
      ]),
      footer: ae(() => [
        V(p(ye), {
          severity: "secondary",
          outlined: "",
          onClick: w[1] || (w[1] = (k) => i("close"))
        }, {
          default: ae(() => [...w[4] || (w[4] = [
            me("Cancel", -1)
          ])]),
          _: 1
        }),
        V(p(ye), {
          disabled: r.value,
          loading: r.value,
          onClick: f
        }, {
          default: ae(() => [
            r.value ? Y("", !0) : (b(), ue(p(se), {
              key: 0,
              icon: "tabler:file-import",
              "aria-hidden": "true"
            })),
            w[5] || (w[5] = v("span", null, "Import", -1))
          ]),
          _: 1
        }, 8, ["disabled", "loading"])
      ]),
      default: ae(() => [
        v("div", Q0, [
          v("div", ek, [
            V(p(Jw), {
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
                V(p(se), {
                  icon: "tabler:upload",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 512)
          ]),
          v("div", tk, [
            w[3] || (w[3] = v("label", { class: "kx-field-lbl" }, "Exported Workflow JSON", -1)),
            V(p(Ul), {
              modelValue: o.value,
              "onUpdate:modelValue": w[0] || (w[0] = (k) => o.value = k),
              class: "kx-input wf-import-text wf-mono",
              rows: "9",
              placeholder: '{ "title": "My Workflow", "spec": { … } }',
              "aria-label": "Exported Workflow JSON"
            }, null, 8, ["modelValue"])
          ]),
          s.value ? (b(), ue(p(Xe), {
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
}), Ds = "kickside-share";
function ok(e, t = "Workflow") {
  return {
    resource_id: e,
    access_url: `/api/v1/component-access/grants/${encodeURIComponent(e)}`,
    share_url: `/api/v1/component-access/share/${encodeURIComponent(e)}`,
    title: t.trim() || "Workflow"
  };
}
async function Mp(e, t, n, i, o) {
  if (e.innerHTML = "", !customElements.get(Ds))
    try {
      await Gr(Ds, { timeoutMs: 8e3 });
    } catch (f) {
      const h = f instanceof Error && f.message ? f.message : "Could not load sharing dialog.";
      return o?.(h), i(), null;
    }
  const r = document.createElement(Ds);
  r.setAttribute("config", JSON.stringify(ok(t, n))), r.style.display = "block";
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
const ik = {
  key: 0,
  class: "wf-active-filters",
  role: "region",
  "aria-label": "Active filters"
}, rk = {
  key: 0,
  class: "wf-af-pill"
}, sk = ["aria-label", "onClick"], ak = { class: "kx-modal-head-icon" }, lk = {
  class: "kx-modal-head-text",
  style: { flex: "1" }
}, uk = { class: "kx-modal-head-title" }, ck = { class: "kx-modal-body" }, dk = { class: "kx-field" }, fk = { class: "kx-field" }, pk = {
  class: "wf-color-picker",
  role: "radiogroup",
  "aria-label": "Folder color"
}, hk = ["aria-label", "aria-checked", "onClick"], vk = { class: "kx-modal-head-icon" }, gk = { class: "kx-modal-body" }, mk = { class: "kx-field" }, yk = { class: "kx-field" }, wk = {
  key: 0,
  class: "wf-create-place"
}, bk = { class: "kx-modal-head-icon wf-del-icon" }, kk = { class: "kx-modal-body" }, _k = { class: "wf-del-note" }, $k = {
  key: 1,
  role: "status",
  "aria-label": "Loading Workflows"
}, Ek = {
  class: "wf-list-skeleton",
  "aria-hidden": "true"
}, xk = {
  key: 2,
  class: "kx-empty",
  role: "alert"
}, Sk = { class: "kx-empty-sub" }, Ck = {
  key: 3,
  class: "kx-empty"
}, Nk = { class: "kx-empty-ico" }, Ik = {
  key: 4,
  class: "kx-empty"
}, Mk = { class: "kx-empty-ico" }, Tk = { class: "kx-empty-sub" }, wc = "kickside.workflows.collapsedGroups", Ok = /* @__PURE__ */ Ce({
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
    const a = G([]), l = G([]), c = G(!0), u = G(""), d = G(!1), f = W(() => c.value && a.value.length === 0), h = G(""), w = G(""), k = G(""), g = G([]), E = G(null), x = G("folder"), $ = G("list"), m = G(r()), M = G(""), y = G(""), P = G(!1), N = G(!1), R = G(!1), A = G(!1), z = G(null), O = G(""), J = G("coral"), _ = G(!1), I = ["coral", "blue", "emerald", "amber", "violet", "slate"], S = G(null), D = G(null), L = G(null), U = G(null), te = G(null);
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
    const ie = new Rb({
      createWorkflow: (ge, re) => Dw(ge, re),
      applyScaffold: (ge) => fp(ge, Lb()).then(() => {
      }),
      setLabels: (ge, re) => jl(ge, re).then(() => {
      }),
      deleteWorkflow: (ge) => oc(ge)
    }), ne = W(() => Nb(a.value)), ee = W(() => Ob(ne.value)), X = W(() => {
      const ge = /* @__PURE__ */ new Map();
      for (const re of ne.value)
        for (const ve of re.labels) {
          const Ze = ve.toLowerCase(), Qe = ge.get(Ze);
          Qe ? Qe.count += 1 : ge.set(Ze, { label: ve, count: 1 });
        }
      return [...ge.values()].sort((re, ve) => ve.count - re.count || re.label.localeCompare(ve.label, void 0, { sensitivity: "base" }));
    }), q = W(() => {
      const ge = k.value.trim().toLowerCase();
      return ne.value.filter((re) => {
        if (E.value && re.status.filterKey !== E.value) return !1;
        if (g.value.length > 0) {
          const ve = new Set(re.labels.map((Ze) => Ze.toLowerCase()));
          for (const Ze of g.value)
            if (!ve.has(Ze.toLowerCase())) return !1;
        }
        return !(ge && !`${re.title} ${re.description} ${re.groupName} ${re.labels.join(" ")} ${re.id}`.toLowerCase().includes(ge));
      });
    }), ce = W(() => !!E.value || g.value.length > 0);
    function be(ge) {
      if (!ge.length) return "Empty — drop workflows here";
      const re = ge.filter((Ze) => Ze.status.published).length, ve = ge.length - re;
      return [re > 0 ? `${re} published` : "", ve > 0 ? `${ve} draft` : ""].filter(Boolean).join(" · ");
    }
    const Ae = W(() => {
      if (x.value === "flat")
        return [{
          key: "__flat__",
          folderId: void 0,
          header: "",
          color: "slate",
          empty: !1,
          editable: !1,
          rows: q.value
        }];
      if (x.value === "folder") {
        const ge = !k.value.trim() && !ce.value;
        return Ib(q.value, l.value, ge);
      }
      return x.value === "status" ? Mb(q.value) : Ab(q.value).map((ge) => ({
        key: `label:${ge.key}`,
        folderId: void 0,
        header: ge.header,
        color: ge.key === Ja ? "slate" : "coral",
        empty: ge.key === Ja,
        editable: !1,
        rows: ge.rows
      }));
    }), we = W(() => !(x.value === "flat" || x.value === "folder" && l.value.length === 0)), xe = W(() => {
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
    function T(ge, re) {
      a.value = a.value.map((ve) => ve.id === ge ? { ...ve, labels: re } : ve);
    }
    async function H(ge, re) {
      h.value = "";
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
        await Mw(ge, re);
      } catch (Qe) {
        a.value = Ze, h.value = qe(Qe, "Couldn’t move this Workflow.");
      }
    }
    function K() {
      le(), z.value = null, O.value = "", J.value = "coral", h.value = "", A.value = !0;
    }
    function pe(ge) {
      const re = l.value.find((ve) => ve.id === ge);
      re && (le(), z.value = re.id, O.value = re.name, J.value = re.color, h.value = "", A.value = !0);
    }
    function $e() {
      A.value = !1, Z();
    }
    async function Ie() {
      const ge = O.value.trim();
      if (!(!ge || _.value)) {
        _.value = !0, h.value = "";
        try {
          if (z.value) {
            const re = await Tw(z.value, { name: ge, color: J.value });
            l.value = l.value.map((ve) => ve.id === re.id ? { ...ve, ...re } : ve), a.value = a.value.map(
              (ve) => ve.group_id === re.id ? { ...ve, group_name: re.name, group_color: re.color } : ve
            );
          } else {
            const re = await Ow(ge, J.value);
            l.value = [...l.value, re], x.value = "folder";
          }
          A.value = !1;
        } catch (re) {
          h.value = qe(re, "Couldn’t save folder.");
        } finally {
          _.value = !1;
        }
      }
    }
    async function ke(ge) {
      h.value = "";
      try {
        await Aw(ge), l.value = l.value.filter((re) => re.id !== ge), a.value = a.value.map(
          (re) => re.group_id === ge ? { ...re, group_id: null, group_name: void 0, group_color: void 0 } : re
        );
      } catch (re) {
        h.value = qe(re, "Couldn’t delete folder.");
      }
    }
    function Te() {
      E.value = null, g.value = [];
    }
    function Pe(ge) {
      g.value = g.value.filter((re) => re.toLowerCase() !== ge.toLowerCase());
    }
    const Ve = _w();
    async function lt() {
      const ge = Ve();
      c.value = !0, u.value = "";
      try {
        const re = await Bl({ includeInterfaces: !1, includePreviews: !0, limit: 100 });
        if (!ge()) return;
        a.value = re, d.value = !0;
        const ve = await Rw().catch(() => null);
        ge() && ve && (l.value = ve.groups);
      } catch (re) {
        ge() && (u.value = qe(re, "Couldn’t load your Workflows."));
      } finally {
        ge() && (c.value = !1);
      }
    }
    const ft = W(() => !!M.value.trim() && !P.value);
    function go() {
      le(), M.value = "", y.value = "", h.value = "", N.value = !0;
    }
    function jn() {
      N.value = !1, Z(), ie.pendingDraftId && ie.abandon().then(lt);
    }
    async function Sn() {
      if (!N.value || P.value) return;
      const ge = M.value.trim();
      if (!ge) {
        h.value = "Name your Workflow first.";
        return;
      }
      P.value = !0, h.value = "";
      try {
        const re = await ie.create(ge, y.value, o.value || void 0);
        N.value = !1, n("open", re, ge);
      } catch (re) {
        h.value = qe(re, "Couldn’t create the Workflow.");
      } finally {
        P.value = !1;
      }
    }
    const dn = G(null), fn = G(!1), pn = G(!1), mo = {
      header: { class: "kx-modal-head" },
      content: { style: "padding: 0" },
      footer: { class: "kx-modal-foot" }
    };
    function hs() {
      le(), R.value = !0;
    }
    function vs() {
      R.value = !1, Z();
    }
    function $i(ge) {
      const re = Array.from(L.value?.querySelectorAll("button[aria-label]") ?? []).find((ve) => ve.getAttribute("aria-label") === `Actions for ${ge.title}`) ?? null;
      le(re), pn.value = !1, dn.value = ge;
    }
    function Ei() {
      pn.value = !1, dn.value = null, Z();
    }
    async function gs() {
      pn.value && (pn.value = !1, await ze(), L.value?.querySelector('button[aria-label^="Actions for"]')?.focus(), Q += 1, U.value = null, te.value = null);
    }
    async function ms() {
      const ge = dn.value;
      if (!(!ge || fn.value)) {
        fn.value = !0, h.value = "";
        try {
          await oc(ge.id), ws(ge.id), await lt(), pn.value = !0, dn.value = null;
        } catch (re) {
          h.value = qe(re, "Couldn’t delete this Workflow.");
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
      if (S.value = ge, await ze(), !Nn || ve !== Cn || !D.value) return;
      const Ze = await Mp(D.value, ge.id, ge.title, ys, (Qe) => {
        h.value = Qe;
      });
      if (!Nn || ve !== Cn || !S.value) {
        Ze?.dispose();
        return;
      }
      Rt = Ze;
    }
    function ys() {
      Cn++, Rt?.dispose(), Rt = null, S.value = null, Z();
    }
    rt(() => {
      Nn = !1, Cn++, Rt?.dispose(), Rt = null;
    });
    function Si(ge) {
      const re = a.value.find((ve) => ve.id === ge);
      n("open", ge, re?.title);
    }
    ep(lt);
    const { acceptDeletion: ws } = mb(a, (ge) => ge.id, void 0, lt);
    return (ge, re) => (b(), C("div", {
      ref_key: "rootEl",
      ref: L,
      class: "wf-list kx"
    }, [
      V(e1, {
        "total-count": d.value ? B.value : null,
        "filtered-count": d.value ? q.value.length : null,
        "label-counts": X.value,
        "label-vocab": ee.value,
        q: k.value,
        "onUpdate:q": re[0] || (re[0] = (ve) => k.value = ve),
        "selected-labels": g.value,
        "onUpdate:selectedLabels": re[1] || (re[1] = (ve) => g.value = ve),
        "status-filter": E.value,
        "onUpdate:statusFilter": re[2] || (re[2] = (ve) => E.value = ve),
        "group-by": x.value,
        "onUpdate:groupBy": re[3] || (re[3] = (ve) => x.value = ve),
        "view-mode": $.value,
        "onUpdate:viewMode": re[4] || (re[4] = (ve) => $.value = ve),
        onCreateFolder: K,
        onImport: hs,
        onCreate: go
      }, null, 8, ["total-count", "filtered-count", "label-counts", "label-vocab", "q", "selected-labels", "status-filter", "group-by", "view-mode"]),
      ce.value ? (b(), C("div", ik, [
        re[19] || (re[19] = v("span", { class: "wf-af-label" }, "Active filters:", -1)),
        E.value ? (b(), C("span", rk, [
          v("span", null, "Status: " + j(E.value === "published" ? "Published" : E.value === "edits" ? "Draft edits" : "Draft"), 1),
          v("button", {
            type: "button",
            "aria-label": "Clear status filter",
            onClick: re[5] || (re[5] = (ve) => E.value = null)
          }, "×")
        ])) : Y("", !0),
        (b(!0), C(de, null, Me(g.value, (ve) => (b(), C("span", {
          key: ve,
          class: "wf-af-pill"
        }, [
          v("span", null, "Label: " + j(ve), 1),
          v("button", {
            type: "button",
            "aria-label": `Remove label filter ${ve}`,
            onClick: (Ze) => Pe(ve)
          }, "×", 8, sk)
        ]))), 128)),
        v("button", {
          type: "button",
          class: "wf-af-clear",
          onClick: Te
        }, "Clear all")
      ])) : Y("", !0),
      h.value ? (b(), ue(p(Xe), {
        key: 1,
        class: "wf-banner",
        severity: "error",
        onClose: re[6] || (re[6] = (ve) => h.value = "")
      }, {
        default: ae(() => [
          me(j(h.value), 1)
        ]),
        _: 1
      })) : Y("", !0),
      w.value ? (b(), ue(p(Xe), {
        key: 2,
        class: "wf-banner",
        severity: "error",
        onClose: re[7] || (re[7] = (ve) => w.value = "")
      }, {
        default: ae(() => [
          me(j(w.value), 1)
        ]),
        _: 1
      })) : Y("", !0),
      V(p(Ut), {
        visible: A.value,
        modal: !0,
        "dismissable-mask": !0,
        class: "kx-modal",
        pt: mo,
        "aria-label": z.value ? "Rename Folder" : "New Folder",
        "onUpdate:visible": re[9] || (re[9] = (ve) => {
          ve || $e();
        })
      }, {
        header: ae(() => [
          v("span", ak, [
            V(p(se), {
              icon: "tabler:folder-plus",
              "aria-hidden": "true"
            })
          ]),
          v("div", lk, [
            v("div", uk, j(z.value ? "Rename folder" : "New workflow folder"), 1),
            re[20] || (re[20] = v("div", { class: "kx-modal-head-sub" }, "Group related workflows together. Deleting a folder keeps its workflows.", -1))
          ])
        ]),
        footer: ae(() => [
          V(p(ye), {
            severity: "secondary",
            outlined: "",
            onClick: $e
          }, {
            default: ae(() => [...re[23] || (re[23] = [
              me("Cancel", -1)
            ])]),
            _: 1
          }),
          V(p(ye), {
            disabled: !O.value.trim() || _.value,
            loading: _.value,
            onClick: Ie
          }, {
            default: ae(() => [
              v("span", null, j(z.value ? "Save changes" : "Create folder"), 1)
            ]),
            _: 1
          }, 8, ["disabled", "loading"])
        ]),
        default: ae(() => [
          v("div", ck, [
            v("div", dk, [
              re[21] || (re[21] = v("label", { class: "kx-field-lbl" }, "Folder name", -1)),
              V(p(ct), {
                modelValue: O.value,
                "onUpdate:modelValue": re[8] || (re[8] = (ve) => O.value = ve),
                class: "kx-input",
                type: "text",
                placeholder: "e.g. Revenue & Deal Desk",
                "aria-label": "Folder name",
                autofocus: "",
                onKeydown: nt(Ie, ["enter"])
              }, null, 8, ["modelValue"])
            ]),
            v("div", fk, [
              re[22] || (re[22] = v("label", { class: "kx-field-lbl" }, "Color marker", -1)),
              v("div", pk, [
                (b(), C(de, null, Me(I, (ve) => v("button", {
                  key: ve,
                  type: "button",
                  class: _e(["wf-color-opt", [`wf-dot--${ve}`, J.value === ve && "is-selected"]]),
                  "aria-label": ve,
                  "aria-checked": J.value === ve,
                  role: "radio",
                  onClick: (Ze) => J.value = ve
                }, null, 10, hk)), 64))
              ])
            ])
          ])
        ]),
        _: 1
      }, 8, ["visible", "aria-label"]),
      V(p(Ut), {
        visible: N.value,
        modal: !0,
        "dismissable-mask": !0,
        class: "kx-modal",
        pt: mo,
        "aria-label": "New Workflow",
        "onUpdate:visible": re[12] || (re[12] = (ve) => {
          ve || jn();
        })
      }, {
        header: ae(() => [
          v("span", vk, [
            V(p(se), {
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
          V(p(ye), {
            severity: "secondary",
            outlined: "",
            onClick: jn
          }, {
            default: ae(() => [...re[28] || (re[28] = [
              me("Cancel", -1)
            ])]),
            _: 1
          }),
          V(p(ye), {
            disabled: !ft.value,
            loading: P.value,
            onClick: Sn
          }, {
            default: ae(() => [
              P.value ? Y("", !0) : (b(), ue(p(se), {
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
          v("div", gk, [
            v("div", mk, [
              re[25] || (re[25] = v("label", { class: "kx-field-lbl" }, "Name", -1)),
              V(p(ct), {
                modelValue: M.value,
                "onUpdate:modelValue": re[10] || (re[10] = (ve) => M.value = ve),
                class: "kx-input",
                type: "text",
                placeholder: "Name your Workflow",
                "aria-label": "Workflow name",
                autofocus: "",
                onKeydown: nt(Sn, ["enter"])
              }, null, 8, ["modelValue"])
            ]),
            v("div", yk, [
              re[26] || (re[26] = v("label", { class: "kx-field-lbl" }, [
                me("Label "),
                v("span", { class: "kx-field-opt" }, "optional")
              ], -1)),
              V(p(ct), {
                modelValue: y.value,
                "onUpdate:modelValue": re[11] || (re[11] = (ve) => y.value = ve),
                class: "kx-input",
                type: "text",
                placeholder: "e.g. sales",
                "aria-label": "Workflow label",
                onKeydown: nt(Sn, ["enter"])
              }, null, 8, ["modelValue"])
            ]),
            o.value ? (b(), C("p", wk, [
              V(p(se), {
                icon: "tabler:folder",
                "aria-hidden": "true"
              }),
              re[27] || (re[27] = v("span", null, "Placed in the selected folder.", -1))
            ])) : Y("", !0)
          ])
        ]),
        _: 1
      }, 8, ["visible"]),
      V(nk, {
        open: R.value,
        onClose: vs,
        onOpen: re[13] || (re[13] = (ve) => n("open", ve))
      }, null, 8, ["open"]),
      V(p(Ut), {
        visible: !!dn.value,
        modal: !0,
        "dismissable-mask": !0,
        class: "kx-modal wf-del-modal",
        pt: mo,
        "aria-label": "Delete Workflow",
        "onUpdate:visible": re[14] || (re[14] = (ve) => {
          ve || Ei();
        }),
        onAfterHide: gs
      }, {
        header: ae(() => [
          v("span", bk, [
            V(p(se), {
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
          V(p(ye), {
            severity: "secondary",
            outlined: "",
            onClick: Ei
          }, {
            default: ae(() => [...re[33] || (re[33] = [
              me("Cancel", -1)
            ])]),
            _: 1
          }),
          V(p(ye), {
            severity: "danger",
            disabled: fn.value,
            loading: fn.value,
            onClick: ms
          }, {
            default: ae(() => [
              fn.value ? Y("", !0) : (b(), ue(p(se), {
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
          v("div", kk, [
            v("p", _k, [
              re[31] || (re[31] = me("Delete ", -1)),
              v("strong", null, j(dn.value?.title), 1),
              re[32] || (re[32] = me("?", -1))
            ])
          ])
        ]),
        _: 1
      }, 8, ["visible"]),
      v("main", {
        class: _e(["kx-body", { "kx-body--state": !f.value && !q.value.length }])
      }, [
        u.value && a.value.length ? (b(), ue(p(Xe), {
          key: 0,
          class: "wf-banner",
          severity: "error"
        }, {
          default: ae(() => [
            me(j(u.value) + " ", 1),
            V(p(ye), {
              label: "Retry",
              size: "small",
              text: "",
              onClick: lt
            })
          ]),
          _: 1
        })) : Y("", !0),
        f.value ? (b(), C("div", $k, [
          v("div", Ek, [
            (b(), C(de, null, Me(3, (ve) => v("div", {
              key: ve,
              class: "wf-list-skeleton-row"
            }, [
              V(p(tc), {
                width: "2rem",
                height: "2rem",
                animation: "none"
              }),
              V(p(tc), {
                width: "min(12rem, 45%)",
                height: "0.875rem",
                animation: "none"
              })
            ])), 64))
          ])
        ])) : u.value && !a.value.length ? (b(), C("div", xk, [
          re[35] || (re[35] = v("p", { class: "kx-empty-title" }, "Couldn’t load Workflows", -1)),
          v("p", Sk, j(u.value), 1),
          V(p(ye), {
            label: "Retry",
            onClick: lt
          })
        ])) : !q.value.length && !k.value.trim() && !ce.value ? (b(), C("div", Ck, [
          v("div", Nk, [
            V(p(se), {
              icon: "tabler:route",
              "aria-hidden": "true"
            })
          ]),
          re[36] || (re[36] = v("p", { class: "kx-empty-title" }, "No Workflows yet", -1)),
          re[37] || (re[37] = v("p", { class: "kx-empty-sub" }, "Create a Workflow from typed Blocks, then publish it when it’s ready.", -1))
        ])) : q.value.length ? $.value === "cards" ? (b(), ue(Z0, {
          key: 5,
          sections: Ae.value,
          "collapsed-keys": m.value,
          folders: l.value,
          "all-labels": ee.value,
          draggable: x.value === "folder" && l.value.length > 0,
          "show-headers": we.value,
          onOpen: Si,
          onLabelsSaved: T,
          onLabelError: re[15] || (re[15] = (ve) => w.value = ve),
          onExportError: re[16] || (re[16] = (ve) => h.value = ve),
          onShare: xi,
          onAskDelete: $i,
          onToggleGroup: F,
          onMoveToFolder: H,
          onRenameFolder: pe,
          onDeleteFolder: ke
        }, null, 8, ["sections", "collapsed-keys", "folders", "all-labels", "draggable", "show-headers"])) : (b(), ue(p0, {
          key: 6,
          items: xe.value,
          folders: l.value,
          "all-labels": ee.value,
          "show-folder-col": x.value !== "folder" && l.value.length > 0,
          draggable: x.value === "folder" && l.value.length > 0,
          onOpen: Si,
          onLabelsSaved: T,
          onLabelError: re[17] || (re[17] = (ve) => w.value = ve),
          onExportError: re[18] || (re[18] = (ve) => h.value = ve),
          onShare: xi,
          onAskDelete: $i,
          onToggleGroup: F,
          onMoveToFolder: H,
          onRenameFolder: pe,
          onDeleteFolder: ke
        }, null, 8, ["items", "folders", "all-labels", "show-folder-col", "draggable"])) : (b(), C("div", Ik, [
          v("div", Mk, [
            V(p(se), {
              icon: "tabler:search",
              "aria-hidden": "true"
            })
          ]),
          re[38] || (re[38] = v("p", { class: "kx-empty-title" }, "No matching Workflows", -1)),
          v("p", Tk, j(ce.value ? "Try clearing one of your active status or label filters." : `Nothing matches "${k.value}".`), 1),
          ce.value ? (b(), ue(p(ye), {
            key: 0,
            severity: "secondary",
            outlined: "",
            label: "Clear filters",
            onClick: Te
          })) : Y("", !0)
        ]))
      ], 2),
      S.value ? (b(), C("div", {
        key: 3,
        ref_key: "shareHost",
        ref: D
      }, null, 512)) : Y("", !0)
    ], 512));
  }
});
function Ko(e) {
  return tp() ? (er(e), !0) : !1;
}
function tn(e) {
  return typeof e == "function" ? e() : p(e);
}
const Ak = typeof window < "u" && typeof document < "u", Rk = (e) => typeof e < "u", Dk = Object.prototype.toString, Pk = (e) => Dk.call(e) === "[object Object]", Lk = () => {
};
function Bk(e, t) {
  function n(...i) {
    return new Promise((o, r) => {
      Promise.resolve(e(() => t.apply(this, i), { fn: t, thisArg: this, args: i })).then(o).catch(r);
    });
  }
  return n;
}
const Tp = (e) => e();
function Vk(e = Tp) {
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
  return { isActive: yw(t), pause: n, resume: i, eventFilter: o };
}
function bc(e, t = !1, n = "Timeout") {
  return new Promise((i, o) => {
    setTimeout(t ? () => o(n) : i, e);
  });
}
function Fk(e, t, n = {}) {
  const {
    eventFilter: i = Tp,
    ...o
  } = n;
  return Ne(
    e,
    Bk(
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
  } = n, { eventFilter: r, pause: s, resume: a, isActive: l } = Vk(i);
  return { stop: Fk(
    e,
    t,
    {
      ...o,
      eventFilter: r
    }
  ), pause: s, resume: a, isActive: l };
}
function zk(e, t = {}) {
  if (!Pl(e))
    return gw(e);
  const n = Array.isArray(e.value) ? Array.from({ length: e.value.length }) : {};
  for (const i in e.value)
    n[i] = mw(() => ({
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
function el(e, t = !1) {
  function n(d, { flush: f = "sync", deep: h = !1, timeout: w, throwOnTimeout: k } = {}) {
    let g = null;
    const x = [new Promise(($) => {
      g = Ne(
        e,
        (m) => {
          d(m) !== t && (g?.(), $(m));
        },
        {
          flush: f,
          deep: h,
          immediate: !0
        }
      );
    })];
    return w != null && x.push(
      bc(w, k).then(() => tn(e)).finally(() => g?.())
    ), Promise.race(x);
  }
  function i(d, f) {
    if (!Pl(d))
      return n((m) => m === d, f);
    const { flush: h = "sync", deep: w = !1, timeout: k, throwOnTimeout: g } = f ?? {};
    let E = null;
    const $ = [new Promise((m) => {
      E = Ne(
        [e, d],
        ([M, y]) => {
          t !== (M === y) && (E?.(), m(M));
        },
        {
          flush: h,
          deep: w,
          immediate: !0
        }
      );
    })];
    return k != null && $.push(
      bc(k, g).then(() => tn(e)).finally(() => (E?.(), tn(e)))
    ), Promise.race($);
  }
  function o(d) {
    return n((f) => !!f, d);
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
  function l(d, f) {
    return n((h) => {
      const w = Array.from(h);
      return w.includes(d) || w.includes(tn(d));
    }, f);
  }
  function c(d) {
    return u(1, d);
  }
  function u(d = 1, f) {
    let h = -1;
    return n(() => (h += 1, h >= d), f);
  }
  return Array.isArray(tn(e)) ? {
    toMatch: n,
    toContains: l,
    changed: c,
    changedTimes: u,
    get not() {
      return el(e, !t);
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
      return el(e, !t);
    }
  };
}
function tl(e) {
  return el(e);
}
function Hk(e) {
  var t;
  const n = tn(e);
  return (t = n?.$el) != null ? t : n;
}
const Op = Ak ? window : void 0;
function Ap(...e) {
  let t, n, i, o;
  if (typeof e[0] == "string" || Array.isArray(e[0]) ? ([n, i, o] = e, t = Op) : [t, n, i, o] = e, !t)
    return Lk;
  Array.isArray(n) || (n = [n]), Array.isArray(i) || (i = [i]);
  const r = [], s = () => {
    r.forEach((u) => u()), r.length = 0;
  }, a = (u, d, f, h) => (u.addEventListener(d, f, h), () => u.removeEventListener(d, f, h)), l = Ne(
    () => [Hk(t), tn(o)],
    ([u, d]) => {
      if (s(), !u)
        return;
      const f = Pk(d) ? { ...d } : d;
      r.push(
        ...n.flatMap((h) => i.map((w) => a(u, h, w, f)))
      );
    },
    { immediate: !0, flush: "post" }
  ), c = () => {
    l(), s();
  };
  return Ko(c), c;
}
function Uk(e) {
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
  } = i, l = Uk(t);
  return Ap(o, r, (u) => {
    u.repeat && tn(a) || l(u) && n(u);
  }, s);
}
function qk(e) {
  return JSON.parse(JSON.stringify(e));
}
function Ps(e, t, n, i = {}) {
  var o, r, s;
  const {
    clone: a = !1,
    passive: l = !1,
    eventName: c,
    deep: u = !1,
    defaultValue: d,
    shouldEmit: f
  } = i, h = Wn(), w = n || h?.emit || ((o = h?.$emit) == null ? void 0 : o.bind(h)) || ((s = (r = h?.proxy) == null ? void 0 : r.$emit) == null ? void 0 : s.bind(h?.proxy));
  let k = c;
  t || (t = "modelValue"), k = k || `update:${t.toString()}`;
  const g = ($) => a ? typeof a == "function" ? a($) : qk($) : $, E = () => Rk(e[t]) ? g(e[t]) : d, x = ($) => {
    f ? f($) && w(k, $) : w(k, $);
  };
  if (l) {
    const $ = E(), m = G($);
    let M = !1;
    return Ne(
      () => e[t],
      (y) => {
        M || (M = !0, m.value = g(y), ze(() => M = !1));
      }
    ), Ne(
      m,
      (y) => {
        !M && (y !== e[t] || u) && x(y);
      },
      { deep: u }
    ), m;
  } else
    return W({
      get() {
        return E();
      },
      set($) {
        x($);
      }
    });
}
var Wk = { value: () => {
} };
function Jr() {
  for (var e = 0, t = arguments.length, n = {}, i; e < t; ++e) {
    if (!(i = arguments[e] + "") || i in n || /[\s.]/.test(i))
      throw new Error("illegal type: " + i);
    n[i] = [];
  }
  return new or(n);
}
function or(e) {
  this._ = e;
}
function jk(e, t) {
  return e.trim().split(/^|\s+/).map(function(n) {
    var i = "", o = n.indexOf(".");
    if (o >= 0 && (i = n.slice(o + 1), n = n.slice(0, o)), n && !t.hasOwnProperty(n))
      throw new Error("unknown type: " + n);
    return { type: n, name: i };
  });
}
or.prototype = Jr.prototype = {
  constructor: or,
  on: function(e, t) {
    var n = this._, i = jk(e + "", n), o, r = -1, s = i.length;
    if (arguments.length < 2) {
      for (; ++r < s; )
        if ((o = (e = i[r]).type) && (o = Gk(n[o], e.name)))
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
    return new or(e);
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
function Gk(e, t) {
  for (var n = 0, i = e.length, o; n < i; ++n)
    if ((o = e[n]).name === t)
      return o.value;
}
function _c(e, t, n) {
  for (var i = 0, o = e.length; i < o; ++i)
    if (e[i].name === t) {
      e[i] = Wk, e = e.slice(0, i).concat(e.slice(i + 1));
      break;
    }
  return n != null && e.push({ name: t, value: n }), e;
}
var nl = "http://www.w3.org/1999/xhtml";
const $c = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: nl,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};
function Qr(e) {
  var t = e += "", n = t.indexOf(":");
  return n >= 0 && (t = e.slice(0, n)) !== "xmlns" && (e = e.slice(n + 1)), $c.hasOwnProperty(t) ? { space: $c[t], local: e } : e;
}
function Yk(e) {
  return function() {
    var t = this.ownerDocument, n = this.namespaceURI;
    return n === nl && t.documentElement.namespaceURI === nl ? t.createElement(e) : t.createElementNS(n, e);
  };
}
function Xk(e) {
  return function() {
    return this.ownerDocument.createElementNS(e.space, e.local);
  };
}
function Rp(e) {
  var t = Qr(e);
  return (t.local ? Xk : Yk)(t);
}
function Kk() {
}
function Xl(e) {
  return e == null ? Kk : function() {
    return this.querySelector(e);
  };
}
function Zk(e) {
  typeof e != "function" && (e = Xl(e));
  for (var t = this._groups, n = t.length, i = new Array(n), o = 0; o < n; ++o)
    for (var r = t[o], s = r.length, a = i[o] = new Array(s), l, c, u = 0; u < s; ++u)
      (l = r[u]) && (c = e.call(l, l.__data__, u, r)) && ("__data__" in l && (c.__data__ = l.__data__), a[u] = c);
  return new wt(i, this._parents);
}
function Jk(e) {
  return e == null ? [] : Array.isArray(e) ? e : Array.from(e);
}
function Qk() {
  return [];
}
function Dp(e) {
  return e == null ? Qk : function() {
    return this.querySelectorAll(e);
  };
}
function e_(e) {
  return function() {
    return Jk(e.apply(this, arguments));
  };
}
function t_(e) {
  typeof e == "function" ? e = e_(e) : e = Dp(e);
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
var n_ = Array.prototype.find;
function o_(e) {
  return function() {
    return n_.call(this.children, e);
  };
}
function i_() {
  return this.firstElementChild;
}
function r_(e) {
  return this.select(e == null ? i_ : o_(typeof e == "function" ? e : Lp(e)));
}
var s_ = Array.prototype.filter;
function a_() {
  return Array.from(this.children);
}
function l_(e) {
  return function() {
    return s_.call(this.children, e);
  };
}
function u_(e) {
  return this.selectAll(e == null ? a_ : l_(typeof e == "function" ? e : Lp(e)));
}
function c_(e) {
  typeof e != "function" && (e = Pp(e));
  for (var t = this._groups, n = t.length, i = new Array(n), o = 0; o < n; ++o)
    for (var r = t[o], s = r.length, a = i[o] = [], l, c = 0; c < s; ++c)
      (l = r[c]) && e.call(l, l.__data__, c, r) && a.push(l);
  return new wt(i, this._parents);
}
function Bp(e) {
  return new Array(e.length);
}
function d_() {
  return new wt(this._enter || this._groups.map(Bp), this._parents);
}
function br(e, t) {
  this.ownerDocument = e.ownerDocument, this.namespaceURI = e.namespaceURI, this._next = null, this._parent = e, this.__data__ = t;
}
br.prototype = {
  constructor: br,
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
function f_(e) {
  return function() {
    return e;
  };
}
function p_(e, t, n, i, o, r) {
  for (var s = 0, a, l = t.length, c = r.length; s < c; ++s)
    (a = t[s]) ? (a.__data__ = r[s], i[s] = a) : n[s] = new br(e, r[s]);
  for (; s < l; ++s)
    (a = t[s]) && (o[s] = a);
}
function h_(e, t, n, i, o, r, s) {
  var a, l, c = /* @__PURE__ */ new Map(), u = t.length, d = r.length, f = new Array(u), h;
  for (a = 0; a < u; ++a)
    (l = t[a]) && (f[a] = h = s.call(l, l.__data__, a, t) + "", c.has(h) ? o[a] = l : c.set(h, l));
  for (a = 0; a < d; ++a)
    h = s.call(e, r[a], a, r) + "", (l = c.get(h)) ? (i[a] = l, l.__data__ = r[a], c.delete(h)) : n[a] = new br(e, r[a]);
  for (a = 0; a < u; ++a)
    (l = t[a]) && c.get(f[a]) === l && (o[a] = l);
}
function v_(e) {
  return e.__data__;
}
function g_(e, t) {
  if (!arguments.length)
    return Array.from(this, v_);
  var n = t ? h_ : p_, i = this._parents, o = this._groups;
  typeof e != "function" && (e = f_(e));
  for (var r = o.length, s = new Array(r), a = new Array(r), l = new Array(r), c = 0; c < r; ++c) {
    var u = i[c], d = o[c], f = d.length, h = m_(e.call(u, u && u.__data__, c, i)), w = h.length, k = a[c] = new Array(w), g = s[c] = new Array(w), E = l[c] = new Array(f);
    n(u, d, k, g, E, h, t);
    for (var x = 0, $ = 0, m, M; x < w; ++x)
      if (m = k[x]) {
        for (x >= $ && ($ = x + 1); !(M = g[$]) && ++$ < w; )
          ;
        m._next = M || null;
      }
  }
  return s = new wt(s, i), s._enter = a, s._exit = l, s;
}
function m_(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function y_() {
  return new wt(this._exit || this._groups.map(Bp), this._parents);
}
function w_(e, t, n) {
  var i = this.enter(), o = this, r = this.exit();
  return typeof e == "function" ? (i = e(i), i && (i = i.selection())) : i = i.append(e + ""), t != null && (o = t(o), o && (o = o.selection())), n == null ? r.remove() : n(r), i && o ? i.merge(o).order() : o;
}
function b_(e) {
  for (var t = e.selection ? e.selection() : e, n = this._groups, i = t._groups, o = n.length, r = i.length, s = Math.min(o, r), a = new Array(o), l = 0; l < s; ++l)
    for (var c = n[l], u = i[l], d = c.length, f = a[l] = new Array(d), h, w = 0; w < d; ++w)
      (h = c[w] || u[w]) && (f[w] = h);
  for (; l < o; ++l)
    a[l] = n[l];
  return new wt(a, this._parents);
}
function k_() {
  for (var e = this._groups, t = -1, n = e.length; ++t < n; )
    for (var i = e[t], o = i.length - 1, r = i[o], s; --o >= 0; )
      (s = i[o]) && (r && s.compareDocumentPosition(r) ^ 4 && r.parentNode.insertBefore(s, r), r = s);
  return this;
}
function __(e) {
  e || (e = $_);
  function t(d, f) {
    return d && f ? e(d.__data__, f.__data__) : !d - !f;
  }
  for (var n = this._groups, i = n.length, o = new Array(i), r = 0; r < i; ++r) {
    for (var s = n[r], a = s.length, l = o[r] = new Array(a), c, u = 0; u < a; ++u)
      (c = s[u]) && (l[u] = c);
    l.sort(t);
  }
  return new wt(o, this._parents).order();
}
function $_(e, t) {
  return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function E_() {
  var e = arguments[0];
  return arguments[0] = this, e.apply(null, arguments), this;
}
function x_() {
  return Array.from(this);
}
function S_() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var i = e[t], o = 0, r = i.length; o < r; ++o) {
      var s = i[o];
      if (s)
        return s;
    }
  return null;
}
function C_() {
  let e = 0;
  for (const t of this)
    ++e;
  return e;
}
function N_() {
  return !this.node();
}
function I_(e) {
  for (var t = this._groups, n = 0, i = t.length; n < i; ++n)
    for (var o = t[n], r = 0, s = o.length, a; r < s; ++r)
      (a = o[r]) && e.call(a, a.__data__, r, o);
  return this;
}
function M_(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function T_(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function O_(e, t) {
  return function() {
    this.setAttribute(e, t);
  };
}
function A_(e, t) {
  return function() {
    this.setAttributeNS(e.space, e.local, t);
  };
}
function R_(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttribute(e) : this.setAttribute(e, n);
  };
}
function D_(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttributeNS(e.space, e.local) : this.setAttributeNS(e.space, e.local, n);
  };
}
function P_(e, t) {
  var n = Qr(e);
  if (arguments.length < 2) {
    var i = this.node();
    return n.local ? i.getAttributeNS(n.space, n.local) : i.getAttribute(n);
  }
  return this.each((t == null ? n.local ? T_ : M_ : typeof t == "function" ? n.local ? D_ : R_ : n.local ? A_ : O_)(n, t));
}
function Vp(e) {
  return e.ownerDocument && e.ownerDocument.defaultView || e.document && e || e.defaultView;
}
function L_(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function B_(e, t, n) {
  return function() {
    this.style.setProperty(e, t, n);
  };
}
function V_(e, t, n) {
  return function() {
    var i = t.apply(this, arguments);
    i == null ? this.style.removeProperty(e) : this.style.setProperty(e, i, n);
  };
}
function F_(e, t, n) {
  return arguments.length > 1 ? this.each((t == null ? L_ : typeof t == "function" ? V_ : B_)(e, t, n ?? "")) : ao(this.node(), e);
}
function ao(e, t) {
  return e.style.getPropertyValue(t) || Vp(e).getComputedStyle(e, null).getPropertyValue(t);
}
function z_(e) {
  return function() {
    delete this[e];
  };
}
function H_(e, t) {
  return function() {
    this[e] = t;
  };
}
function U_(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? delete this[e] : this[e] = n;
  };
}
function q_(e, t) {
  return arguments.length > 1 ? this.each((t == null ? z_ : typeof t == "function" ? U_ : H_)(e, t)) : this.node()[e];
}
function Fp(e) {
  return e.trim().split(/^|\s+/);
}
function Kl(e) {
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
  for (var n = Kl(e), i = -1, o = t.length; ++i < o; )
    n.add(t[i]);
}
function Up(e, t) {
  for (var n = Kl(e), i = -1, o = t.length; ++i < o; )
    n.remove(t[i]);
}
function W_(e) {
  return function() {
    Hp(this, e);
  };
}
function j_(e) {
  return function() {
    Up(this, e);
  };
}
function G_(e, t) {
  return function() {
    (t.apply(this, arguments) ? Hp : Up)(this, e);
  };
}
function Y_(e, t) {
  var n = Fp(e + "");
  if (arguments.length < 2) {
    for (var i = Kl(this.node()), o = -1, r = n.length; ++o < r; )
      if (!i.contains(n[o]))
        return !1;
    return !0;
  }
  return this.each((typeof t == "function" ? G_ : t ? W_ : j_)(n, t));
}
function X_() {
  this.textContent = "";
}
function K_(e) {
  return function() {
    this.textContent = e;
  };
}
function Z_(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.textContent = t ?? "";
  };
}
function J_(e) {
  return arguments.length ? this.each(e == null ? X_ : (typeof e == "function" ? Z_ : K_)(e)) : this.node().textContent;
}
function Q_() {
  this.innerHTML = "";
}
function e$(e) {
  return function() {
    this.innerHTML = e;
  };
}
function t$(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.innerHTML = t ?? "";
  };
}
function n$(e) {
  return arguments.length ? this.each(e == null ? Q_ : (typeof e == "function" ? t$ : e$)(e)) : this.node().innerHTML;
}
function o$() {
  this.nextSibling && this.parentNode.appendChild(this);
}
function i$() {
  return this.each(o$);
}
function r$() {
  this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function s$() {
  return this.each(r$);
}
function a$(e) {
  var t = typeof e == "function" ? e : Rp(e);
  return this.select(function() {
    return this.appendChild(t.apply(this, arguments));
  });
}
function l$() {
  return null;
}
function u$(e, t) {
  var n = typeof e == "function" ? e : Rp(e), i = t == null ? l$ : typeof t == "function" ? t : Xl(t);
  return this.select(function() {
    return this.insertBefore(n.apply(this, arguments), i.apply(this, arguments) || null);
  });
}
function c$() {
  var e = this.parentNode;
  e && e.removeChild(this);
}
function d$() {
  return this.each(c$);
}
function f$() {
  var e = this.cloneNode(!1), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function p$() {
  var e = this.cloneNode(!0), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function h$(e) {
  return this.select(e ? p$ : f$);
}
function v$(e) {
  return arguments.length ? this.property("__data__", e) : this.node().__data__;
}
function g$(e) {
  return function(t) {
    e.call(this, t, this.__data__);
  };
}
function m$(e) {
  return e.trim().split(/^|\s+/).map(function(t) {
    var n = "", i = t.indexOf(".");
    return i >= 0 && (n = t.slice(i + 1), t = t.slice(0, i)), { type: t, name: n };
  });
}
function y$(e) {
  return function() {
    var t = this.__on;
    if (t) {
      for (var n = 0, i = -1, o = t.length, r; n < o; ++n)
        r = t[n], (!e.type || r.type === e.type) && r.name === e.name ? this.removeEventListener(r.type, r.listener, r.options) : t[++i] = r;
      ++i ? t.length = i : delete this.__on;
    }
  };
}
function w$(e, t, n) {
  return function() {
    var i = this.__on, o, r = g$(t);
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
function b$(e, t, n) {
  var i = m$(e + ""), o, r = i.length, s;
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
  for (a = t ? w$ : y$, o = 0; o < r; ++o)
    this.each(a(i[o], t, n));
  return this;
}
function qp(e, t, n) {
  var i = Vp(e), o = i.CustomEvent;
  typeof o == "function" ? o = new o(t, n) : (o = i.document.createEvent("Event"), n ? (o.initEvent(t, n.bubbles, n.cancelable), o.detail = n.detail) : o.initEvent(t, !1, !1)), e.dispatchEvent(o);
}
function k$(e, t) {
  return function() {
    return qp(this, e, t);
  };
}
function _$(e, t) {
  return function() {
    return qp(this, e, t.apply(this, arguments));
  };
}
function $$(e, t) {
  return this.each((typeof t == "function" ? _$ : k$)(e, t));
}
function* E$() {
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
function x$() {
  return this;
}
wt.prototype = vi.prototype = {
  constructor: wt,
  select: Zk,
  selectAll: t_,
  selectChild: r_,
  selectChildren: u_,
  filter: c_,
  data: g_,
  enter: d_,
  exit: y_,
  join: w_,
  merge: b_,
  selection: x$,
  order: k_,
  sort: __,
  call: E_,
  nodes: x_,
  node: S_,
  size: C_,
  empty: N_,
  each: I_,
  attr: P_,
  style: F_,
  property: q_,
  classed: Y_,
  text: J_,
  html: n$,
  raise: i$,
  lower: s$,
  append: a$,
  insert: u$,
  remove: d$,
  clone: h$,
  datum: v$,
  on: b$,
  dispatch: $$,
  [Symbol.iterator]: E$
};
function Ct(e) {
  return typeof e == "string" ? new wt([[document.querySelector(e)]], [document.documentElement]) : new wt([[e]], Wp);
}
function S$(e) {
  let t;
  for (; t = e.sourceEvent; )
    e = t;
  return e;
}
function Pt(e, t) {
  if (e = S$(e), t === void 0 && (t = e.currentTarget), t) {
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
const C$ = { passive: !1 }, Zo = { capture: !0, passive: !1 };
function Ls(e) {
  e.stopImmediatePropagation();
}
function to(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function jp(e) {
  var t = e.document.documentElement, n = Ct(e).on("dragstart.drag", to, Zo);
  "onselectstart" in t ? n.on("selectstart.drag", to, Zo) : (t.__noselect = t.style.MozUserSelect, t.style.MozUserSelect = "none");
}
function Gp(e, t) {
  var n = e.document.documentElement, i = Ct(e).on("dragstart.drag", null);
  t && (i.on("click.drag", to, Zo), setTimeout(function() {
    i.on("click.drag", null);
  }, 0)), "onselectstart" in n ? i.on("selectstart.drag", null) : (n.style.MozUserSelect = n.__noselect, delete n.__noselect);
}
const Di = (e) => () => e;
function ol(e, {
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
ol.prototype.on = function() {
  var e = this._.on.apply(this._, arguments);
  return e === this._ ? this : e;
};
function N$(e) {
  return !e.ctrlKey && !e.button;
}
function I$() {
  return this.parentNode;
}
function M$(e, t) {
  return t ?? { x: e.x, y: e.y };
}
function T$() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function O$() {
  var e = N$, t = I$, n = M$, i = T$, o = {}, r = Jr("start", "drag", "end"), s = 0, a, l, c, u, d = 0;
  function f(m) {
    m.on("mousedown.drag", h).filter(i).on("touchstart.drag", g).on("touchmove.drag", E, C$).on("touchend.drag touchcancel.drag", x).style("touch-action", "none").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  function h(m, M) {
    if (!(u || !e.call(this, m, M))) {
      var y = $(this, t.call(this, m, M), m, M, "mouse");
      y && (Ct(m.view).on("mousemove.drag", w, Zo).on("mouseup.drag", k, Zo), jp(m.view), Ls(m), c = !1, a = m.clientX, l = m.clientY, y("start", m));
    }
  }
  function w(m) {
    if (to(m), !c) {
      var M = m.clientX - a, y = m.clientY - l;
      c = M * M + y * y > d;
    }
    o.mouse("drag", m);
  }
  function k(m) {
    Ct(m.view).on("mousemove.drag mouseup.drag", null), Gp(m.view, c), to(m), o.mouse("end", m);
  }
  function g(m, M) {
    if (e.call(this, m, M)) {
      var y = m.changedTouches, P = t.call(this, m, M), N = y.length, R, A;
      for (R = 0; R < N; ++R)
        (A = $(this, P, m, M, y[R].identifier, y[R])) && (Ls(m), A("start", m, y[R]));
    }
  }
  function E(m) {
    var M = m.changedTouches, y = M.length, P, N;
    for (P = 0; P < y; ++P)
      (N = o[M[P].identifier]) && (to(m), N("drag", m, M[P]));
  }
  function x(m) {
    var M = m.changedTouches, y = M.length, P, N;
    for (u && clearTimeout(u), u = setTimeout(function() {
      u = null;
    }, 500), P = 0; P < y; ++P)
      (N = o[M[P].identifier]) && (Ls(m), N("end", m, M[P]));
  }
  function $(m, M, y, P, N, R) {
    var A = r.copy(), z = Pt(R || y, M), O, J, _;
    if ((_ = n.call(m, new ol("beforestart", {
      sourceEvent: y,
      target: f,
      identifier: N,
      active: s,
      x: z[0],
      y: z[1],
      dx: 0,
      dy: 0,
      dispatch: A
    }), P)) != null)
      return O = _.x - z[0] || 0, J = _.y - z[1] || 0, function I(S, D, L) {
        var U = z, te;
        switch (S) {
          case "start":
            o[N] = I, te = s++;
            break;
          case "end":
            delete o[N], --s;
          case "drag":
            z = Pt(L || D, M), te = s;
            break;
        }
        A.call(
          S,
          m,
          new ol(S, {
            sourceEvent: D,
            subject: _,
            target: f,
            identifier: N,
            active: te,
            x: z[0] + O,
            y: z[1] + J,
            dx: z[0] - U[0],
            dy: z[1] - U[1],
            dispatch: A
          }),
          P
        );
      };
  }
  return f.filter = function(m) {
    return arguments.length ? (e = typeof m == "function" ? m : Di(!!m), f) : e;
  }, f.container = function(m) {
    return arguments.length ? (t = typeof m == "function" ? m : Di(m), f) : t;
  }, f.subject = function(m) {
    return arguments.length ? (n = typeof m == "function" ? m : Di(m), f) : n;
  }, f.touchable = function(m) {
    return arguments.length ? (i = typeof m == "function" ? m : Di(!!m), f) : i;
  }, f.on = function() {
    var m = r.on.apply(r, arguments);
    return m === r ? f : m;
  }, f.clickDistance = function(m) {
    return arguments.length ? (d = (m = +m) * m, f) : Math.sqrt(d);
  }, f;
}
function Zl(e, t, n) {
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
var Jo = 0.7, kr = 1 / Jo, no = "\\s*([+-]?\\d+)\\s*", Qo = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", Wt = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", A$ = /^#([0-9a-f]{3,8})$/, R$ = new RegExp(`^rgb\\(${no},${no},${no}\\)$`), D$ = new RegExp(`^rgb\\(${Wt},${Wt},${Wt}\\)$`), P$ = new RegExp(`^rgba\\(${no},${no},${no},${Qo}\\)$`), L$ = new RegExp(`^rgba\\(${Wt},${Wt},${Wt},${Qo}\\)$`), B$ = new RegExp(`^hsl\\(${Qo},${Wt},${Wt}\\)$`), V$ = new RegExp(`^hsla\\(${Qo},${Wt},${Wt},${Qo}\\)$`), Ec = {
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
Zl(gi, zn, {
  copy(e) {
    return Object.assign(new this.constructor(), this, e);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: xc,
  // Deprecated! Use color.formatHex.
  formatHex: xc,
  formatHex8: F$,
  formatHsl: z$,
  formatRgb: Sc,
  toString: Sc
});
function xc() {
  return this.rgb().formatHex();
}
function F$() {
  return this.rgb().formatHex8();
}
function z$() {
  return Xp(this).formatHsl();
}
function Sc() {
  return this.rgb().formatRgb();
}
function zn(e) {
  var t, n;
  return e = (e + "").trim().toLowerCase(), (t = A$.exec(e)) ? (n = t[1].length, t = parseInt(t[1], 16), n === 6 ? Cc(t) : n === 3 ? new mt(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : n === 8 ? Pi(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : n === 4 ? Pi(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = R$.exec(e)) ? new mt(t[1], t[2], t[3], 1) : (t = D$.exec(e)) ? new mt(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = P$.exec(e)) ? Pi(t[1], t[2], t[3], t[4]) : (t = L$.exec(e)) ? Pi(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = B$.exec(e)) ? Mc(t[1], t[2] / 100, t[3] / 100, 1) : (t = V$.exec(e)) ? Mc(t[1], t[2] / 100, t[3] / 100, t[4]) : Ec.hasOwnProperty(e) ? Cc(Ec[e]) : e === "transparent" ? new mt(NaN, NaN, NaN, 0) : null;
}
function Cc(e) {
  return new mt(e >> 16 & 255, e >> 8 & 255, e & 255, 1);
}
function Pi(e, t, n, i) {
  return i <= 0 && (e = t = n = NaN), new mt(e, t, n, i);
}
function H$(e) {
  return e instanceof gi || (e = zn(e)), e ? (e = e.rgb(), new mt(e.r, e.g, e.b, e.opacity)) : new mt();
}
function il(e, t, n, i) {
  return arguments.length === 1 ? H$(e) : new mt(e, t, n, i ?? 1);
}
function mt(e, t, n, i) {
  this.r = +e, this.g = +t, this.b = +n, this.opacity = +i;
}
Zl(mt, il, Yp(gi, {
  brighter(e) {
    return e = e == null ? kr : Math.pow(kr, e), new mt(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? Jo : Math.pow(Jo, e), new mt(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  rgb() {
    return this;
  },
  clamp() {
    return new mt(Pn(this.r), Pn(this.g), Pn(this.b), _r(this.opacity));
  },
  displayable() {
    return -0.5 <= this.r && this.r < 255.5 && -0.5 <= this.g && this.g < 255.5 && -0.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
  },
  hex: Nc,
  // Deprecated! Use color.formatHex.
  formatHex: Nc,
  formatHex8: U$,
  formatRgb: Ic,
  toString: Ic
}));
function Nc() {
  return `#${Rn(this.r)}${Rn(this.g)}${Rn(this.b)}`;
}
function U$() {
  return `#${Rn(this.r)}${Rn(this.g)}${Rn(this.b)}${Rn((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function Ic() {
  const e = _r(this.opacity);
  return `${e === 1 ? "rgb(" : "rgba("}${Pn(this.r)}, ${Pn(this.g)}, ${Pn(this.b)}${e === 1 ? ")" : `, ${e})`}`;
}
function _r(e) {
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
function q$(e, t, n, i) {
  return arguments.length === 1 ? Xp(e) : new Nt(e, t, n, i ?? 1);
}
function Nt(e, t, n, i) {
  this.h = +e, this.s = +t, this.l = +n, this.opacity = +i;
}
Zl(Nt, q$, Yp(gi, {
  brighter(e) {
    return e = e == null ? kr : Math.pow(kr, e), new Nt(this.h, this.s, this.l * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? Jo : Math.pow(Jo, e), new Nt(this.h, this.s, this.l * e, this.opacity);
  },
  rgb() {
    var e = this.h % 360 + (this.h < 0) * 360, t = isNaN(e) || isNaN(this.s) ? 0 : this.s, n = this.l, i = n + (n < 0.5 ? n : 1 - n) * t, o = 2 * n - i;
    return new mt(
      Bs(e >= 240 ? e - 240 : e + 120, o, i),
      Bs(e, o, i),
      Bs(e < 120 ? e + 240 : e - 120, o, i),
      this.opacity
    );
  },
  clamp() {
    return new Nt(Tc(this.h), Li(this.s), Li(this.l), _r(this.opacity));
  },
  displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
  },
  formatHsl() {
    const e = _r(this.opacity);
    return `${e === 1 ? "hsl(" : "hsla("}${Tc(this.h)}, ${Li(this.s) * 100}%, ${Li(this.l) * 100}%${e === 1 ? ")" : `, ${e})`}`;
  }
}));
function Tc(e) {
  return e = (e || 0) % 360, e < 0 ? e + 360 : e;
}
function Li(e) {
  return Math.max(0, Math.min(1, e || 0));
}
function Bs(e, t, n) {
  return (e < 60 ? t + (n - t) * e / 60 : e < 180 ? n : e < 240 ? t + (n - t) * (240 - e) / 60 : t) * 255;
}
const Jl = (e) => () => e;
function W$(e, t) {
  return function(n) {
    return e + n * t;
  };
}
function j$(e, t, n) {
  return e = Math.pow(e, n), t = Math.pow(t, n) - e, n = 1 / n, function(i) {
    return Math.pow(e + i * t, n);
  };
}
function G$(e) {
  return (e = +e) == 1 ? Kp : function(t, n) {
    return n - t ? j$(t, n, e) : Jl(isNaN(t) ? n : t);
  };
}
function Kp(e, t) {
  var n = t - e;
  return n ? W$(e, n) : Jl(isNaN(e) ? t : e);
}
const $r = (function e(t) {
  var n = G$(t);
  function i(o, r) {
    var s = n((o = il(o)).r, (r = il(r)).r), a = n(o.g, r.g), l = n(o.b, r.b), c = Kp(o.opacity, r.opacity);
    return function(u) {
      return o.r = s(u), o.g = a(u), o.b = l(u), o.opacity = c(u), o + "";
    };
  }
  return i.gamma = e, i;
})(1);
function Y$(e, t) {
  t || (t = []);
  var n = e ? Math.min(t.length, e.length) : 0, i = t.slice(), o;
  return function(r) {
    for (o = 0; o < n; ++o)
      i[o] = e[o] * (1 - r) + t[o] * r;
    return i;
  };
}
function X$(e) {
  return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
function K$(e, t) {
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
function Z$(e, t) {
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
function J$(e, t) {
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
var rl = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, Vs = new RegExp(rl.source, "g");
function Q$(e) {
  return function() {
    return e;
  };
}
function eE(e) {
  return function(t) {
    return e(t) + "";
  };
}
function Zp(e, t) {
  var n = rl.lastIndex = Vs.lastIndex = 0, i, o, r, s = -1, a = [], l = [];
  for (e = e + "", t = t + ""; (i = rl.exec(e)) && (o = Vs.exec(t)); )
    (r = o.index) > n && (r = t.slice(n, r), a[s] ? a[s] += r : a[++s] = r), (i = i[0]) === (o = o[0]) ? a[s] ? a[s] += o : a[++s] = o : (a[++s] = null, l.push({ i: s, x: Bt(i, o) })), n = Vs.lastIndex;
  return n < t.length && (r = t.slice(n), a[s] ? a[s] += r : a[++s] = r), a.length < 2 ? l[0] ? eE(l[0].x) : Q$(t) : (t = l.length, function(c) {
    for (var u = 0, d; u < t; ++u)
      a[(d = l[u]).i] = d.x(c);
    return a.join("");
  });
}
function Bo(e, t) {
  var n = typeof t, i;
  return t == null || n === "boolean" ? Jl(t) : (n === "number" ? Bt : n === "string" ? (i = zn(t)) ? (t = i, $r) : Zp : t instanceof zn ? $r : t instanceof Date ? Z$ : X$(t) ? Y$ : Array.isArray(t) ? K$ : typeof t.valueOf != "function" && typeof t.toString != "function" || isNaN(t) ? J$ : Bt)(e, t);
}
var Oc = 180 / Math.PI, sl = {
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
function tE(e) {
  const t = new (typeof DOMMatrix == "function" ? DOMMatrix : WebKitCSSMatrix)(e + "");
  return t.isIdentity ? sl : Jp(t.a, t.b, t.c, t.d, t.e, t.f);
}
function nE(e) {
  return e == null || (Bi || (Bi = document.createElementNS("http://www.w3.org/2000/svg", "g")), Bi.setAttribute("transform", e), !(e = Bi.transform.baseVal.consolidate())) ? sl : (e = e.matrix, Jp(e.a, e.b, e.c, e.d, e.e, e.f));
}
function Qp(e, t, n, i) {
  function o(c) {
    return c.length ? c.pop() + " " : "";
  }
  function r(c, u, d, f, h, w) {
    if (c !== d || u !== f) {
      var k = h.push("translate(", null, t, null, n);
      w.push({ i: k - 4, x: Bt(c, d) }, { i: k - 2, x: Bt(u, f) });
    } else (d || f) && h.push("translate(" + d + t + f + n);
  }
  function s(c, u, d, f) {
    c !== u ? (c - u > 180 ? u += 360 : u - c > 180 && (c += 360), f.push({ i: d.push(o(d) + "rotate(", null, i) - 2, x: Bt(c, u) })) : u && d.push(o(d) + "rotate(" + u + i);
  }
  function a(c, u, d, f) {
    c !== u ? f.push({ i: d.push(o(d) + "skewX(", null, i) - 2, x: Bt(c, u) }) : u && d.push(o(d) + "skewX(" + u + i);
  }
  function l(c, u, d, f, h, w) {
    if (c !== d || u !== f) {
      var k = h.push(o(h) + "scale(", null, ",", null, ")");
      w.push({ i: k - 4, x: Bt(c, d) }, { i: k - 2, x: Bt(u, f) });
    } else (d !== 1 || f !== 1) && h.push(o(h) + "scale(" + d + "," + f + ")");
  }
  return function(c, u) {
    var d = [], f = [];
    return c = e(c), u = e(u), r(c.translateX, c.translateY, u.translateX, u.translateY, d, f), s(c.rotate, u.rotate, d, f), a(c.skewX, u.skewX, d, f), l(c.scaleX, c.scaleY, u.scaleX, u.scaleY, d, f), c = u = null, function(h) {
      for (var w = -1, k = f.length, g; ++w < k; )
        d[(g = f[w]).i] = g.x(h);
      return d.join("");
    };
  };
}
var oE = Qp(tE, "px, ", "px)", "deg)"), iE = Qp(nE, ", ", ")", ")"), rE = 1e-12;
function Ac(e) {
  return ((e = Math.exp(e)) + 1 / e) / 2;
}
function sE(e) {
  return ((e = Math.exp(e)) - 1 / e) / 2;
}
function aE(e) {
  return ((e = Math.exp(2 * e)) - 1) / (e + 1);
}
const ir = (function e(t, n, i) {
  function o(r, s) {
    var a = r[0], l = r[1], c = r[2], u = s[0], d = s[1], f = s[2], h = u - a, w = d - l, k = h * h + w * w, g, E;
    if (k < rE)
      E = Math.log(f / c) / t, g = function(P) {
        return [
          a + P * h,
          l + P * w,
          c * Math.exp(t * P * E)
        ];
      };
    else {
      var x = Math.sqrt(k), $ = (f * f - c * c + i * k) / (2 * c * n * x), m = (f * f - c * c - i * k) / (2 * f * n * x), M = Math.log(Math.sqrt($ * $ + 1) - $), y = Math.log(Math.sqrt(m * m + 1) - m);
      E = (y - M) / t, g = function(P) {
        var N = P * E, R = Ac(M), A = c / (n * x) * (R * aE(t * N + M) - sE(M));
        return [
          a + A * h,
          l + A * w,
          c * R / Ac(t * N + M)
        ];
      };
    }
    return g.duration = E * 1e3 * t / Math.SQRT2, g;
  }
  return o.rho = function(r) {
    var s = Math.max(1e-3, +r), a = s * s, l = a * a;
    return e(s, a, l);
  }, o;
})(Math.SQRT2, 2, 4);
var lo = 0, Mo = 0, xo = 0, eh = 1e3, Er, To, xr = 0, Hn = 0, es = 0, ei = typeof performance == "object" && performance.now ? performance : Date, th = typeof window == "object" && window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : function(e) {
  setTimeout(e, 17);
};
function Ql() {
  return Hn || (th(lE), Hn = ei.now() + es);
}
function lE() {
  Hn = 0;
}
function Sr() {
  this._call = this._time = this._next = null;
}
Sr.prototype = nh.prototype = {
  constructor: Sr,
  restart: function(e, t, n) {
    if (typeof e != "function")
      throw new TypeError("callback is not a function");
    n = (n == null ? Ql() : +n) + (t == null ? 0 : +t), !this._next && To !== this && (To ? To._next = this : Er = this, To = this), this._call = e, this._time = n, al();
  },
  stop: function() {
    this._call && (this._call = null, this._time = 1 / 0, al());
  }
};
function nh(e, t, n) {
  var i = new Sr();
  return i.restart(e, t, n), i;
}
function uE() {
  Ql(), ++lo;
  for (var e = Er, t; e; )
    (t = Hn - e._time) >= 0 && e._call.call(void 0, t), e = e._next;
  --lo;
}
function Rc() {
  Hn = (xr = ei.now()) + es, lo = Mo = 0;
  try {
    uE();
  } finally {
    lo = 0, dE(), Hn = 0;
  }
}
function cE() {
  var e = ei.now(), t = e - xr;
  t > eh && (es -= t, xr = e);
}
function dE() {
  for (var e, t = Er, n, i = 1 / 0; t; )
    t._call ? (i > t._time && (i = t._time), e = t, t = t._next) : (n = t._next, t._next = null, t = e ? e._next = n : Er = n);
  To = e, al(i);
}
function al(e) {
  if (!lo) {
    Mo && (Mo = clearTimeout(Mo));
    var t = e - Hn;
    t > 24 ? (e < 1 / 0 && (Mo = setTimeout(Rc, e - ei.now() - es)), xo && (xo = clearInterval(xo))) : (xo || (xr = ei.now(), xo = setInterval(cE, eh)), lo = 1, th(Rc));
  }
}
function Dc(e, t, n) {
  var i = new Sr();
  return t = t == null ? 0 : +t, i.restart((o) => {
    i.stop(), e(o + t);
  }, t, n), i;
}
var fE = Jr("start", "end", "cancel", "interrupt"), pE = [], oh = 0, Pc = 1, ll = 2, rr = 3, Lc = 4, ul = 5, sr = 6;
function ts(e, t, n, i, o, r) {
  var s = e.__transition;
  if (!s)
    e.__transition = {};
  else if (n in s)
    return;
  hE(e, n, {
    name: t,
    index: i,
    // For context during callback.
    group: o,
    // For context during callback.
    on: fE,
    tween: pE,
    time: r.time,
    delay: r.delay,
    duration: r.duration,
    ease: r.ease,
    timer: null,
    state: oh
  });
}
function eu(e, t) {
  var n = Ot(e, t);
  if (n.state > oh)
    throw new Error("too late; already scheduled");
  return n;
}
function Xt(e, t) {
  var n = Ot(e, t);
  if (n.state > rr)
    throw new Error("too late; already running");
  return n;
}
function Ot(e, t) {
  var n = e.__transition;
  if (!n || !(n = n[t]))
    throw new Error("transition not found");
  return n;
}
function hE(e, t, n) {
  var i = e.__transition, o;
  i[t] = n, n.timer = nh(r, 0, n.time);
  function r(c) {
    n.state = Pc, n.timer.restart(s, n.delay, n.time), n.delay <= c && s(c - n.delay);
  }
  function s(c) {
    var u, d, f, h;
    if (n.state !== Pc)
      return l();
    for (u in i)
      if (h = i[u], h.name === n.name) {
        if (h.state === rr)
          return Dc(s);
        h.state === Lc ? (h.state = sr, h.timer.stop(), h.on.call("interrupt", e, e.__data__, h.index, h.group), delete i[u]) : +u < t && (h.state = sr, h.timer.stop(), h.on.call("cancel", e, e.__data__, h.index, h.group), delete i[u]);
      }
    if (Dc(function() {
      n.state === rr && (n.state = Lc, n.timer.restart(a, n.delay, n.time), a(c));
    }), n.state = ll, n.on.call("start", e, e.__data__, n.index, n.group), n.state === ll) {
      for (n.state = rr, o = new Array(f = n.tween.length), u = 0, d = -1; u < f; ++u)
        (h = n.tween[u].value.call(e, e.__data__, n.index, n.group)) && (o[++d] = h);
      o.length = d + 1;
    }
  }
  function a(c) {
    for (var u = c < n.duration ? n.ease.call(null, c / n.duration) : (n.timer.restart(l), n.state = ul, 1), d = -1, f = o.length; ++d < f; )
      o[d].call(e, u);
    n.state === ul && (n.on.call("end", e, e.__data__, n.index, n.group), l());
  }
  function l() {
    n.state = sr, n.timer.stop(), delete i[t];
    for (var c in i)
      return;
    delete e.__transition;
  }
}
function ar(e, t) {
  var n = e.__transition, i, o, r = !0, s;
  if (n) {
    t = t == null ? null : t + "";
    for (s in n) {
      if ((i = n[s]).name !== t) {
        r = !1;
        continue;
      }
      o = i.state > ll && i.state < ul, i.state = sr, i.timer.stop(), i.on.call(o ? "interrupt" : "cancel", e, e.__data__, i.index, i.group), delete n[s];
    }
    r && delete e.__transition;
  }
}
function vE(e) {
  return this.each(function() {
    ar(this, e);
  });
}
function gE(e, t) {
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
function mE(e, t, n) {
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
function yE(e, t) {
  var n = this._id;
  if (e += "", arguments.length < 2) {
    for (var i = Ot(this.node(), n).tween, o = 0, r = i.length, s; o < r; ++o)
      if ((s = i[o]).name === e)
        return s.value;
    return null;
  }
  return this.each((t == null ? gE : mE)(n, e, t));
}
function tu(e, t, n) {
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
  return (typeof t == "number" ? Bt : t instanceof zn ? $r : (n = zn(t)) ? (t = n, $r) : Zp)(e, t);
}
function wE(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function bE(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function kE(e, t, n) {
  var i, o = n + "", r;
  return function() {
    var s = this.getAttribute(e);
    return s === o ? null : s === i ? r : r = t(i = s, n);
  };
}
function _E(e, t, n) {
  var i, o = n + "", r;
  return function() {
    var s = this.getAttributeNS(e.space, e.local);
    return s === o ? null : s === i ? r : r = t(i = s, n);
  };
}
function $E(e, t, n) {
  var i, o, r;
  return function() {
    var s, a = n(this), l;
    return a == null ? void this.removeAttribute(e) : (s = this.getAttribute(e), l = a + "", s === l ? null : s === i && l === o ? r : (o = l, r = t(i = s, a)));
  };
}
function EE(e, t, n) {
  var i, o, r;
  return function() {
    var s, a = n(this), l;
    return a == null ? void this.removeAttributeNS(e.space, e.local) : (s = this.getAttributeNS(e.space, e.local), l = a + "", s === l ? null : s === i && l === o ? r : (o = l, r = t(i = s, a)));
  };
}
function xE(e, t) {
  var n = Qr(e), i = n === "transform" ? iE : ih;
  return this.attrTween(e, typeof t == "function" ? (n.local ? EE : $E)(n, i, tu(this, "attr." + e, t)) : t == null ? (n.local ? bE : wE)(n) : (n.local ? _E : kE)(n, i, t));
}
function SE(e, t) {
  return function(n) {
    this.setAttribute(e, t.call(this, n));
  };
}
function CE(e, t) {
  return function(n) {
    this.setAttributeNS(e.space, e.local, t.call(this, n));
  };
}
function NE(e, t) {
  var n, i;
  function o() {
    var r = t.apply(this, arguments);
    return r !== i && (n = (i = r) && CE(e, r)), n;
  }
  return o._value = t, o;
}
function IE(e, t) {
  var n, i;
  function o() {
    var r = t.apply(this, arguments);
    return r !== i && (n = (i = r) && SE(e, r)), n;
  }
  return o._value = t, o;
}
function ME(e, t) {
  var n = "attr." + e;
  if (arguments.length < 2)
    return (n = this.tween(n)) && n._value;
  if (t == null)
    return this.tween(n, null);
  if (typeof t != "function")
    throw new Error();
  var i = Qr(e);
  return this.tween(n, (i.local ? NE : IE)(i, t));
}
function TE(e, t) {
  return function() {
    eu(this, e).delay = +t.apply(this, arguments);
  };
}
function OE(e, t) {
  return t = +t, function() {
    eu(this, e).delay = t;
  };
}
function AE(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? TE : OE)(t, e)) : Ot(this.node(), t).delay;
}
function RE(e, t) {
  return function() {
    Xt(this, e).duration = +t.apply(this, arguments);
  };
}
function DE(e, t) {
  return t = +t, function() {
    Xt(this, e).duration = t;
  };
}
function PE(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? RE : DE)(t, e)) : Ot(this.node(), t).duration;
}
function LE(e, t) {
  if (typeof t != "function")
    throw new Error();
  return function() {
    Xt(this, e).ease = t;
  };
}
function BE(e) {
  var t = this._id;
  return arguments.length ? this.each(LE(t, e)) : Ot(this.node(), t).ease;
}
function VE(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    if (typeof n != "function")
      throw new Error();
    Xt(this, e).ease = n;
  };
}
function FE(e) {
  if (typeof e != "function")
    throw new Error();
  return this.each(VE(this._id, e));
}
function zE(e) {
  typeof e != "function" && (e = Pp(e));
  for (var t = this._groups, n = t.length, i = new Array(n), o = 0; o < n; ++o)
    for (var r = t[o], s = r.length, a = i[o] = [], l, c = 0; c < s; ++c)
      (l = r[c]) && e.call(l, l.__data__, c, r) && a.push(l);
  return new ln(i, this._parents, this._name, this._id);
}
function HE(e) {
  if (e._id !== this._id)
    throw new Error();
  for (var t = this._groups, n = e._groups, i = t.length, o = n.length, r = Math.min(i, o), s = new Array(i), a = 0; a < r; ++a)
    for (var l = t[a], c = n[a], u = l.length, d = s[a] = new Array(u), f, h = 0; h < u; ++h)
      (f = l[h] || c[h]) && (d[h] = f);
  for (; a < i; ++a)
    s[a] = t[a];
  return new ln(s, this._parents, this._name, this._id);
}
function UE(e) {
  return (e + "").trim().split(/^|\s+/).every(function(t) {
    var n = t.indexOf(".");
    return n >= 0 && (t = t.slice(0, n)), !t || t === "start";
  });
}
function qE(e, t, n) {
  var i, o, r = UE(t) ? eu : Xt;
  return function() {
    var s = r(this, e), a = s.on;
    a !== i && (o = (i = a).copy()).on(t, n), s.on = o;
  };
}
function WE(e, t) {
  var n = this._id;
  return arguments.length < 2 ? Ot(this.node(), n).on.on(e) : this.each(qE(n, e, t));
}
function jE(e) {
  return function() {
    var t = this.parentNode;
    for (var n in this.__transition)
      if (+n !== e)
        return;
    t && t.removeChild(this);
  };
}
function GE() {
  return this.on("end.remove", jE(this._id));
}
function YE(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = Xl(e));
  for (var i = this._groups, o = i.length, r = new Array(o), s = 0; s < o; ++s)
    for (var a = i[s], l = a.length, c = r[s] = new Array(l), u, d, f = 0; f < l; ++f)
      (u = a[f]) && (d = e.call(u, u.__data__, f, a)) && ("__data__" in u && (d.__data__ = u.__data__), c[f] = d, ts(c[f], t, n, f, c, Ot(u, n)));
  return new ln(r, this._parents, t, n);
}
function XE(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = Dp(e));
  for (var i = this._groups, o = i.length, r = [], s = [], a = 0; a < o; ++a)
    for (var l = i[a], c = l.length, u, d = 0; d < c; ++d)
      if (u = l[d]) {
        for (var f = e.call(u, u.__data__, d, l), h, w = Ot(u, n), k = 0, g = f.length; k < g; ++k)
          (h = f[k]) && ts(h, t, n, k, f, w);
        r.push(f), s.push(u);
      }
  return new ln(r, s, t, n);
}
var KE = vi.prototype.constructor;
function ZE() {
  return new KE(this._groups, this._parents);
}
function JE(e, t) {
  var n, i, o;
  return function() {
    var r = ao(this, e), s = (this.style.removeProperty(e), ao(this, e));
    return r === s ? null : r === n && s === i ? o : o = t(n = r, i = s);
  };
}
function rh(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function QE(e, t, n) {
  var i, o = n + "", r;
  return function() {
    var s = ao(this, e);
    return s === o ? null : s === i ? r : r = t(i = s, n);
  };
}
function ex(e, t, n) {
  var i, o, r;
  return function() {
    var s = ao(this, e), a = n(this), l = a + "";
    return a == null && (l = a = (this.style.removeProperty(e), ao(this, e))), s === l ? null : s === i && l === o ? r : (o = l, r = t(i = s, a));
  };
}
function tx(e, t) {
  var n, i, o, r = "style." + t, s = "end." + r, a;
  return function() {
    var l = Xt(this, e), c = l.on, u = l.value[r] == null ? a || (a = rh(t)) : void 0;
    (c !== n || o !== u) && (i = (n = c).copy()).on(s, o = u), l.on = i;
  };
}
function nx(e, t, n) {
  var i = (e += "") == "transform" ? oE : ih;
  return t == null ? this.styleTween(e, JE(e, i)).on("end.style." + e, rh(e)) : typeof t == "function" ? this.styleTween(e, ex(e, i, tu(this, "style." + e, t))).each(tx(this._id, e)) : this.styleTween(e, QE(e, i, t), n).on("end.style." + e, null);
}
function ox(e, t, n) {
  return function(i) {
    this.style.setProperty(e, t.call(this, i), n);
  };
}
function ix(e, t, n) {
  var i, o;
  function r() {
    var s = t.apply(this, arguments);
    return s !== o && (i = (o = s) && ox(e, s, n)), i;
  }
  return r._value = t, r;
}
function rx(e, t, n) {
  var i = "style." + (e += "");
  if (arguments.length < 2)
    return (i = this.tween(i)) && i._value;
  if (t == null)
    return this.tween(i, null);
  if (typeof t != "function")
    throw new Error();
  return this.tween(i, ix(e, t, n ?? ""));
}
function sx(e) {
  return function() {
    this.textContent = e;
  };
}
function ax(e) {
  return function() {
    var t = e(this);
    this.textContent = t ?? "";
  };
}
function lx(e) {
  return this.tween("text", typeof e == "function" ? ax(tu(this, "text", e)) : sx(e == null ? "" : e + ""));
}
function ux(e) {
  return function(t) {
    this.textContent = e.call(this, t);
  };
}
function cx(e) {
  var t, n;
  function i() {
    var o = e.apply(this, arguments);
    return o !== n && (t = (n = o) && ux(o)), t;
  }
  return i._value = e, i;
}
function dx(e) {
  var t = "text";
  if (arguments.length < 1)
    return (t = this.tween(t)) && t._value;
  if (e == null)
    return this.tween(t, null);
  if (typeof e != "function")
    throw new Error();
  return this.tween(t, cx(e));
}
function fx() {
  for (var e = this._name, t = this._id, n = sh(), i = this._groups, o = i.length, r = 0; r < o; ++r)
    for (var s = i[r], a = s.length, l, c = 0; c < a; ++c)
      if (l = s[c]) {
        var u = Ot(l, t);
        ts(l, e, n, c, s, {
          time: u.time + u.delay + u.duration,
          delay: 0,
          duration: u.duration,
          ease: u.ease
        });
      }
  return new ln(i, this._parents, e, n);
}
function px() {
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
var hx = 0;
function ln(e, t, n, i) {
  this._groups = e, this._parents = t, this._name = n, this._id = i;
}
function sh() {
  return ++hx;
}
var Qt = vi.prototype;
ln.prototype = {
  constructor: ln,
  select: YE,
  selectAll: XE,
  selectChild: Qt.selectChild,
  selectChildren: Qt.selectChildren,
  filter: zE,
  merge: HE,
  selection: ZE,
  transition: fx,
  call: Qt.call,
  nodes: Qt.nodes,
  node: Qt.node,
  size: Qt.size,
  empty: Qt.empty,
  each: Qt.each,
  on: WE,
  attr: xE,
  attrTween: ME,
  style: nx,
  styleTween: rx,
  text: lx,
  textTween: dx,
  remove: GE,
  tween: yE,
  delay: AE,
  duration: PE,
  ease: BE,
  easeVarying: FE,
  end: px,
  [Symbol.iterator]: Qt[Symbol.iterator]
};
function vx(e) {
  return ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
}
var gx = {
  time: null,
  // Set on use.
  delay: 0,
  duration: 250,
  ease: vx
};
function mx(e, t) {
  for (var n; !(n = e.__transition) || !(n = n[t]); )
    if (!(e = e.parentNode))
      throw new Error(`transition ${t} not found`);
  return n;
}
function yx(e) {
  var t, n;
  e instanceof ln ? (t = e._id, e = e._name) : (t = sh(), (n = gx).time = Ql(), e = e == null ? null : e + "");
  for (var i = this._groups, o = i.length, r = 0; r < o; ++r)
    for (var s = i[r], a = s.length, l, c = 0; c < a; ++c)
      (l = s[c]) && ts(l, e, t, c, s, n || mx(l, t));
  return new ln(i, this._parents, e, t);
}
vi.prototype.interrupt = vE;
vi.prototype.transition = yx;
const Vi = (e) => () => e;
function wx(e, {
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
var uo = new nn(1, 0, 0);
nn.prototype;
function Fs(e) {
  e.stopImmediatePropagation();
}
function So(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function bx(e) {
  return (!e.ctrlKey || e.type === "wheel") && !e.button;
}
function kx() {
  var e = this;
  return e instanceof SVGElement ? (e = e.ownerSVGElement || e, e.hasAttribute("viewBox") ? (e = e.viewBox.baseVal, [[e.x, e.y], [e.x + e.width, e.y + e.height]]) : [[0, 0], [e.width.baseVal.value, e.height.baseVal.value]]) : [[0, 0], [e.clientWidth, e.clientHeight]];
}
function Bc() {
  return this.__zoom || uo;
}
function _x(e) {
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * (e.ctrlKey ? 10 : 1);
}
function $x() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function Ex(e, t, n) {
  var i = e.invertX(t[0][0]) - n[0][0], o = e.invertX(t[1][0]) - n[1][0], r = e.invertY(t[0][1]) - n[0][1], s = e.invertY(t[1][1]) - n[1][1];
  return e.translate(
    o > i ? (i + o) / 2 : Math.min(0, i) || Math.max(0, o),
    s > r ? (r + s) / 2 : Math.min(0, r) || Math.max(0, s)
  );
}
function xx() {
  var e = bx, t = kx, n = Ex, i = _x, o = $x, r = [0, 1 / 0], s = [[-1 / 0, -1 / 0], [1 / 0, 1 / 0]], a = 250, l = ir, c = Jr("start", "zoom", "end"), u, d, f, h = 500, w = 150, k = 0, g = 10;
  function E(_) {
    _.property("__zoom", Bc).on("wheel.zoom", N, { passive: !1 }).on("mousedown.zoom", R).on("dblclick.zoom", A).filter(o).on("touchstart.zoom", z).on("touchmove.zoom", O).on("touchend.zoom touchcancel.zoom", J).style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  E.transform = function(_, I, S, D) {
    var L = _.selection ? _.selection() : _;
    L.property("__zoom", Bc), _ !== L ? M(_, I, S, D) : L.interrupt().each(function() {
      y(this, arguments).event(D).start().zoom(null, typeof I == "function" ? I.apply(this, arguments) : I).end();
    });
  }, E.scaleBy = function(_, I, S, D) {
    E.scaleTo(_, function() {
      var L = this.__zoom.k, U = typeof I == "function" ? I.apply(this, arguments) : I;
      return L * U;
    }, S, D);
  }, E.scaleTo = function(_, I, S, D) {
    E.transform(_, function() {
      var L = t.apply(this, arguments), U = this.__zoom, te = S == null ? m(L) : typeof S == "function" ? S.apply(this, arguments) : S, Q = U.invert(te), le = typeof I == "function" ? I.apply(this, arguments) : I;
      return n($(x(U, le), te, Q), L, s);
    }, S, D);
  }, E.translateBy = function(_, I, S, D) {
    E.transform(_, function() {
      return n(this.__zoom.translate(
        typeof I == "function" ? I.apply(this, arguments) : I,
        typeof S == "function" ? S.apply(this, arguments) : S
      ), t.apply(this, arguments), s);
    }, null, D);
  }, E.translateTo = function(_, I, S, D, L) {
    E.transform(_, function() {
      var U = t.apply(this, arguments), te = this.__zoom, Q = D == null ? m(U) : typeof D == "function" ? D.apply(this, arguments) : D;
      return n(uo.translate(Q[0], Q[1]).scale(te.k).translate(
        typeof I == "function" ? -I.apply(this, arguments) : -I,
        typeof S == "function" ? -S.apply(this, arguments) : -S
      ), U, s);
    }, D, L);
  };
  function x(_, I) {
    return I = Math.max(r[0], Math.min(r[1], I)), I === _.k ? _ : new nn(I, _.x, _.y);
  }
  function $(_, I, S) {
    var D = I[0] - S[0] * _.k, L = I[1] - S[1] * _.k;
    return D === _.x && L === _.y ? _ : new nn(_.k, D, L);
  }
  function m(_) {
    return [(+_[0][0] + +_[1][0]) / 2, (+_[0][1] + +_[1][1]) / 2];
  }
  function M(_, I, S, D) {
    _.on("start.zoom", function() {
      y(this, arguments).event(D).start();
    }).on("interrupt.zoom end.zoom", function() {
      y(this, arguments).event(D).end();
    }).tween("zoom", function() {
      var L = this, U = arguments, te = y(L, U).event(D), Q = t.apply(L, U), le = S == null ? m(Q) : typeof S == "function" ? S.apply(L, U) : S, Z = Math.max(Q[1][0] - Q[0][0], Q[1][1] - Q[0][1]), ie = L.__zoom, ne = typeof I == "function" ? I.apply(L, U) : I, ee = l(ie.invert(le).concat(Z / ie.k), ne.invert(le).concat(Z / ne.k));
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
  function y(_, I, S) {
    return !S && _.__zooming || new P(_, I);
  }
  function P(_, I) {
    this.that = _, this.args = I, this.active = 0, this.sourceEvent = null, this.extent = t.apply(_, I), this.taps = 0;
  }
  P.prototype = {
    event: function(_) {
      return _ && (this.sourceEvent = _), this;
    },
    start: function() {
      return ++this.active === 1 && (this.that.__zooming = this, this.emit("start")), this;
    },
    zoom: function(_, I) {
      return this.mouse && _ !== "mouse" && (this.mouse[1] = I.invert(this.mouse[0])), this.touch0 && _ !== "touch" && (this.touch0[1] = I.invert(this.touch0[0])), this.touch1 && _ !== "touch" && (this.touch1[1] = I.invert(this.touch1[0])), this.that.__zoom = I, this.emit("zoom"), this;
    },
    end: function() {
      return --this.active === 0 && (delete this.that.__zooming, this.emit("end")), this;
    },
    emit: function(_) {
      var I = Ct(this.that).datum();
      c.call(
        _,
        this.that,
        new wx(_, {
          sourceEvent: this.sourceEvent,
          target: E,
          transform: this.that.__zoom,
          dispatch: c
        }),
        I
      );
    }
  };
  function N(_, ...I) {
    if (!e.apply(this, arguments))
      return;
    var S = y(this, I).event(_), D = this.__zoom, L = Math.max(r[0], Math.min(r[1], D.k * Math.pow(2, i.apply(this, arguments)))), U = Pt(_);
    if (S.wheel)
      (S.mouse[0][0] !== U[0] || S.mouse[0][1] !== U[1]) && (S.mouse[1] = D.invert(S.mouse[0] = U)), clearTimeout(S.wheel);
    else {
      if (D.k === L)
        return;
      S.mouse = [U, D.invert(U)], ar(this), S.start();
    }
    So(_), S.wheel = setTimeout(te, w), S.zoom("mouse", n($(x(D, L), S.mouse[0], S.mouse[1]), S.extent, s));
    function te() {
      S.wheel = null, S.end();
    }
  }
  function R(_, ...I) {
    if (f || !e.apply(this, arguments))
      return;
    var S = _.currentTarget, D = y(this, I, !0).event(_), L = Ct(_.view).on("mousemove.zoom", le, !0).on("mouseup.zoom", Z, !0), U = Pt(_, S), te = _.clientX, Q = _.clientY;
    jp(_.view), Fs(_), D.mouse = [U, this.__zoom.invert(U)], ar(this), D.start();
    function le(ie) {
      if (So(ie), !D.moved) {
        var ne = ie.clientX - te, ee = ie.clientY - Q;
        D.moved = ne * ne + ee * ee > k;
      }
      D.event(ie).zoom("mouse", n($(D.that.__zoom, D.mouse[0] = Pt(ie, S), D.mouse[1]), D.extent, s));
    }
    function Z(ie) {
      L.on("mousemove.zoom mouseup.zoom", null), Gp(ie.view, D.moved), So(ie), D.event(ie).end();
    }
  }
  function A(_, ...I) {
    if (e.apply(this, arguments)) {
      var S = this.__zoom, D = Pt(_.changedTouches ? _.changedTouches[0] : _, this), L = S.invert(D), U = S.k * (_.shiftKey ? 0.5 : 2), te = n($(x(S, U), D, L), t.apply(this, I), s);
      So(_), a > 0 ? Ct(this).transition().duration(a).call(M, te, D, _) : Ct(this).call(E.transform, te, D, _);
    }
  }
  function z(_, ...I) {
    if (e.apply(this, arguments)) {
      var S = _.touches, D = S.length, L = y(this, I, _.changedTouches.length === D).event(_), U, te, Q, le;
      for (Fs(_), te = 0; te < D; ++te)
        Q = S[te], le = Pt(Q, this), le = [le, this.__zoom.invert(le), Q.identifier], L.touch0 ? !L.touch1 && L.touch0[2] !== le[2] && (L.touch1 = le, L.taps = 0) : (L.touch0 = le, U = !0, L.taps = 1 + !!u);
      u && (u = clearTimeout(u)), U && (L.taps < 2 && (d = le[0], u = setTimeout(function() {
        u = null;
      }, h)), ar(this), L.start());
    }
  }
  function O(_, ...I) {
    if (this.__zooming) {
      var S = y(this, I).event(_), D = _.changedTouches, L = D.length, U, te, Q, le;
      for (So(_), U = 0; U < L; ++U)
        te = D[U], Q = Pt(te, this), S.touch0 && S.touch0[2] === te.identifier ? S.touch0[0] = Q : S.touch1 && S.touch1[2] === te.identifier && (S.touch1[0] = Q);
      if (te = S.that.__zoom, S.touch1) {
        var Z = S.touch0[0], ie = S.touch0[1], ne = S.touch1[0], ee = S.touch1[1], X = (X = ne[0] - Z[0]) * X + (X = ne[1] - Z[1]) * X, q = (q = ee[0] - ie[0]) * q + (q = ee[1] - ie[1]) * q;
        te = x(te, Math.sqrt(X / q)), Q = [(Z[0] + ne[0]) / 2, (Z[1] + ne[1]) / 2], le = [(ie[0] + ee[0]) / 2, (ie[1] + ee[1]) / 2];
      } else if (S.touch0)
        Q = S.touch0[0], le = S.touch0[1];
      else
        return;
      S.zoom("touch", n($(te, Q, le), S.extent, s));
    }
  }
  function J(_, ...I) {
    if (this.__zooming) {
      var S = y(this, I).event(_), D = _.changedTouches, L = D.length, U, te;
      for (Fs(_), f && clearTimeout(f), f = setTimeout(function() {
        f = null;
      }, h), U = 0; U < L; ++U)
        te = D[U], S.touch0 && S.touch0[2] === te.identifier ? delete S.touch0 : S.touch1 && S.touch1[2] === te.identifier && delete S.touch1;
      if (S.touch1 && !S.touch0 && (S.touch0 = S.touch1, delete S.touch1), S.touch0)
        S.touch0[1] = this.__zoom.invert(S.touch0[0]);
      else if (S.end(), S.taps === 2 && (te = Pt(te, this), Math.hypot(d[0] - te[0], d[1] - te[1]) < g)) {
        var Q = Ct(this).on("dblclick.zoom");
        Q && Q.apply(this, arguments);
      }
    }
  }
  return E.wheelDelta = function(_) {
    return arguments.length ? (i = typeof _ == "function" ? _ : Vi(+_), E) : i;
  }, E.filter = function(_) {
    return arguments.length ? (e = typeof _ == "function" ? _ : Vi(!!_), E) : e;
  }, E.touchable = function(_) {
    return arguments.length ? (o = typeof _ == "function" ? _ : Vi(!!_), E) : o;
  }, E.extent = function(_) {
    return arguments.length ? (t = typeof _ == "function" ? _ : Vi([[+_[0][0], +_[0][1]], [+_[1][0], +_[1][1]]]), E) : t;
  }, E.scaleExtent = function(_) {
    return arguments.length ? (r[0] = +_[0], r[1] = +_[1], E) : [r[0], r[1]];
  }, E.translateExtent = function(_) {
    return arguments.length ? (s[0][0] = +_[0][0], s[1][0] = +_[1][0], s[0][1] = +_[0][1], s[1][1] = +_[1][1], E) : [[s[0][0], s[0][1]], [s[1][0], s[1][1]]];
  }, E.constrain = function(_) {
    return arguments.length ? (n = _, E) : n;
  }, E.duration = function(_) {
    return arguments.length ? (a = +_, E) : a;
  }, E.interpolate = function(_) {
    return arguments.length ? (l = _, E) : l;
  }, E.on = function() {
    var _ = c.on.apply(c, arguments);
    return _ === c ? E : _;
  }, E.clickDistance = function(_) {
    return arguments.length ? (k = (_ = +_) * _, E) : Math.sqrt(k);
  }, E.tapDistance = function(_) {
    return arguments.length ? (g = +_, E) : g;
  }, E;
}
var Ee = /* @__PURE__ */ ((e) => (e.Left = "left", e.Top = "top", e.Right = "right", e.Bottom = "bottom", e))(Ee || {}), nu = /* @__PURE__ */ ((e) => (e.Partial = "partial", e.Full = "full", e))(nu || {}), Tn = /* @__PURE__ */ ((e) => (e.Bezier = "default", e.SimpleBezier = "simple-bezier", e.Straight = "straight", e.Step = "step", e.SmoothStep = "smoothstep", e))(Tn || {}), En = /* @__PURE__ */ ((e) => (e.Strict = "strict", e.Loose = "loose", e))(En || {}), Cr = /* @__PURE__ */ ((e) => (e.Arrow = "arrow", e.ArrowClosed = "arrowclosed", e))(Cr || {}), Vo = /* @__PURE__ */ ((e) => (e.Free = "free", e.Vertical = "vertical", e.Horizontal = "horizontal", e))(Vo || {}), ah = /* @__PURE__ */ ((e) => (e.TopLeft = "top-left", e.TopCenter = "top-center", e.TopRight = "top-right", e.BottomLeft = "bottom-left", e.BottomCenter = "bottom-center", e.BottomRight = "bottom-right", e))(ah || {});
const Sx = ["INPUT", "SELECT", "TEXTAREA"], Cx = typeof document < "u" ? document : null;
function cl(e) {
  var t, n;
  const i = ((n = (t = e.composedPath) == null ? void 0 : t.call(e)) == null ? void 0 : n[0]) || e.target, o = typeof i?.hasAttribute == "function" ? i.hasAttribute("contenteditable") : !1, r = typeof i?.closest == "function" ? i.closest(".nokey") : null;
  return Sx.includes(i?.nodeName) || o || !!r;
}
function Nx(e) {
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
function Ix(e, t) {
  return (n) => {
    if (!n.code && !n.key)
      return !1;
    const i = Mx(n.code, e);
    return Array.isArray(e) ? e.some((o) => Vc(n[i], o, t, n.type === "keyup")) : Vc(n[i], e, t, n.type === "keyup");
  };
}
function Mx(e, t) {
  return t.includes(e) ? "code" : "key";
}
function Fo(e, t) {
  const n = W(() => Le(t?.target) ?? Cx), i = vt(Le(e) === !0);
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
      const f = Le(t?.actInsideInputWithModifier) ?? !0, h = Le(t?.preventDefault) ?? !1;
      if (o = Nx(c), (!o || o && !f) && cl(c))
        return;
      const k = ((d = (u = c.composedPath) == null ? void 0 : u.call(c)) == null ? void 0 : d[0]) || c.target, g = k?.nodeName === "BUTTON" || k?.nodeName === "A";
      !h && (o || !g) && c.preventDefault(), i.value = !0;
    },
    { eventName: "keydown", target: n }
  ), kc(
    (...c) => s(...c),
    (c) => {
      const u = Le(t?.actInsideInputWithModifier) ?? !0;
      if (i.value) {
        if ((!o || o && !u) && cl(c))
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
    return c === null ? (a(), () => !1) : typeof c == "boolean" ? (a(), i.value = c, () => !1) : Array.isArray(c) || typeof c == "string" ? Ix(c, r) : c;
  }
  return i;
}
const lh = "vue-flow__node-desc", uh = "vue-flow__edge-desc", Tx = "vue-flow__aria-live", ch = ["Enter", " ", "Escape"], oo = {
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 }
};
function Nr(e) {
  return {
    ...e.computedPosition || { x: 0, y: 0 },
    width: e.dimensions.width || 0,
    height: e.dimensions.height || 0
  };
}
function Ir(e, t) {
  const n = Math.max(0, Math.min(e.x + e.width, t.x + t.width) - Math.max(e.x, t.x)), i = Math.max(0, Math.min(e.y + e.height, t.y + t.height) - Math.max(e.y, t.y));
  return Math.ceil(n * i);
}
function ns(e) {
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
function Oo(e) {
  return Ln(e) && "computedPosition" in e;
}
function Fi(e) {
  return !Number.isNaN(e) && Number.isFinite(e);
}
function Ox(e) {
  return Fi(e.width) && Fi(e.height) && Fi(e.x) && Fi(e.y);
}
function Ax(e, t, n) {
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
function Rx(...e) {
  if (e.length === 3) {
    const [r, s, a] = e;
    return ph(r, s, a, "target");
  }
  const [t, n] = e, i = typeof t == "string" ? t : t.id;
  return n.filter((r) => xn(r) && r.source === i).map((r) => n.find((s) => Ln(s) && s.id === r.target));
}
function Dx(...e) {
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
function Px(e, t) {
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
  return r ? os(a, s) : a;
}
function vh(e, t) {
  return {
    x: Math.min(e.x, t.x),
    y: Math.min(e.y, t.y),
    x2: Math.max(e.x2, t.x2),
    y2: Math.max(e.y2, t.y2)
  };
}
function Mr({ x: e, y: t, width: n, height: i }) {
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
function Lx(e, t) {
  return gh(vh(Mr(e), Mr(t)));
}
function ou(e) {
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
      Mr({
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
    const { dimensions: l, selectable: c = !0, hidden: u = !1 } = a, d = l.width ?? a.width ?? null, f = l.height ?? a.height ?? null;
    if (o && !c || u)
      continue;
    const h = Ir(r, Nr(a)), w = d === null || f === null, k = i && h > 0, g = (d ?? 0) * (f ?? 0);
    (w || k || h >= g || a.dragging) && s.push(a);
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
function Bx(e, t, n) {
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
function Vx(e, t, n, i, o, r) {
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
  const s = Bx(r, t, n), a = (t - s.x) / e.width, l = (n - s.y) / e.height, c = Math.min(a, l), u = un(c, i, o), d = e.x + e.width / 2, f = e.y + e.height / 2, h = t / 2 - d * u, w = n / 2 - f * u, k = Vx(e, h, w, u, t, n), g = {
    left: Math.min(k.left - s.left, 0),
    top: Math.min(k.top - s.top, 0),
    right: Math.min(k.right - s.right, 0),
    bottom: Math.min(k.bottom - s.bottom, 0)
  };
  return {
    x: h - g.left + g.right,
    y: w - g.top + g.bottom,
    zoom: u
  };
}
function Fx(e, t) {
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
function dl(e) {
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
function zs(e, t) {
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
            if (Oo(s) && (typeof a.position < "u" && (s.position = a.position), typeof a.dragging < "u" && (s.dragging = a.dragging), s.expandParent && s.parentNode)) {
              const l = t[r.indexOf(s.parentNode)];
              l && Oo(l) && zs(s, l);
            }
            break;
          case "dimensions":
            if (Oo(s) && (typeof a.dimensions < "u" && (s.dimensions = a.dimensions), typeof a.updateStyle < "u" && a.updateStyle && (s.style = {
              ...s.style || {},
              width: `${(n = a.dimensions) == null ? void 0 : n.width}px`,
              height: `${(i = a.dimensions) == null ? void 0 : i.height}px`
            }), typeof a.resizing < "u" && (s.resizing = a.resizing), s.expandParent && s.parentNode)) {
              const l = t[r.indexOf(s.parentNode)];
              l && Oo(l) && (!!l.dimensions.width && !!l.dimensions.height ? zs(s, l) : ze(() => {
                zs(s, l);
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
  const o = () => t.size > 0 || i(), r = (f) => {
    n = f;
  }, s = () => {
    n = Gc;
  }, a = (f) => {
    i = f;
  }, l = () => {
    i = () => !1;
  }, c = (f) => {
    t.delete(f);
  };
  return {
    on: (f) => {
      t.add(f);
      const h = () => c(f);
      return Ko(h), { off: h };
    },
    off: c,
    trigger: (f) => {
      const h = [n];
      return o() ? h.push(...t) : e && h.push(e), Promise.allSettled(h.map((w) => w(f)));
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
function zx(e, t, n, i) {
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
function Hs({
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
function Hx(e, t, n) {
  const [i, o, r, s] = typeof e != "string" ? bh(e.padding) : [0, 0, 0, 0];
  return n && typeof n.computedPosition.x < "u" && typeof n.computedPosition.y < "u" && typeof n.dimensions.width < "u" && typeof n.dimensions.height < "u" ? [
    [n.computedPosition.x + s, n.computedPosition.y + i],
    [
      n.computedPosition.x + n.dimensions.width - o,
      n.computedPosition.y + n.dimensions.height - r
    ]
  ] : !1;
}
function Ux(e, t, n, i) {
  let o = e.extent || n;
  if ((o === "parent" || !Array.isArray(o) && o?.range === "parent") && !e.expandParent)
    if (e.parentNode && i && e.dimensions.width && e.dimensions.height) {
      const r = Hx(o, e, i);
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
function qx({ width: e, height: t }, n) {
  return [n[0], [n[1][0] - (e || 0), n[1][1] - (t || 0)]];
}
function iu(e, t, n, i, o) {
  const r = qx(e.dimensions, Ux(e, n, i, o)), s = dh(t, r);
  return {
    position: {
      x: s.x - (o?.computedPosition.x || 0),
      y: s.y - (o?.computedPosition.y || 0)
    },
    computedPosition: s
  };
}
function co(e, t, n = Ee.Left, i = !1) {
  const o = (t?.x ?? 0) + e.computedPosition.x, r = (t?.y ?? 0) + e.computedPosition.y, { width: s, height: a } = t ?? Yx(e);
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
function Wx({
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
  const u = Mr({
    x: (0 - l.x) / l.zoom,
    y: (0 - l.y) / l.zoom,
    width: s / l.zoom,
    height: a / l.zoom
  }), d = Math.max(0, Math.min(u.x2, c.x2) - Math.max(u.x, c.x)), f = Math.max(0, Math.min(u.y2, c.y2) - Math.max(u.y, c.y));
  return Math.ceil(d * f) > 0;
}
function jx(e, t, n = !1) {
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
function ru(e) {
  return "clientX" in e;
}
function Gx(e) {
  return "sourceEvent" in e;
}
function Ft(e, t) {
  const n = ru(e);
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
function Yx(e) {
  var t, n;
  return {
    width: ((t = e.dimensions) == null ? void 0 : t.width) ?? e.width ?? 0,
    height: ((n = e.dimensions) == null ? void 0 : n.height) ?? e.height ?? 0
  };
}
function os(e, t = [1, 1]) {
  return {
    x: t[0] * Math.round(e.x / t[0]),
    y: t[1] * Math.round(e.y / t[1])
  };
}
const Xx = () => !0;
function Us(e) {
  e?.classList.remove("valid", "connecting", "vue-flow__handle-valid", "vue-flow__handle-connecting");
}
function Kx(e, t, n) {
  const i = [], o = {
    x: e.x - n,
    y: e.y - n,
    width: n * 2,
    height: n * 2
  };
  for (const r of t.values())
    Ir(o, Nr(r)) > 0 && i.push(r);
  return i;
}
const Zx = 250;
function Jx(e, t, n, i) {
  var o, r;
  let s = [], a = Number.POSITIVE_INFINITY;
  const l = Kx(e, n, t + Zx);
  for (const c of l) {
    const u = [...((o = c.handleBounds) == null ? void 0 : o.source) ?? [], ...((r = c.handleBounds) == null ? void 0 : r.target) ?? []];
    for (const d of u) {
      if (i.nodeId === d.nodeId && i.type === d.type && i.id === d.id)
        continue;
      const { x: f, y: h } = co(c, d, d.position, !0), w = Math.sqrt((f - e.x) ** 2 + (h - e.y) ** 2);
      w > t || (w < a ? (s = [{ ...d, x: f, y: h }], a = w) : w === a && s.push({ ...d, x: f, y: h }));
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
  isValidConnection: c = Xx
}, u, d, f, h) {
  const w = r === "target", k = t ? s.querySelector(`.${a}-flow__handle[data-id="${l}-${t?.nodeId}-${t?.id}-${t?.type}"]`) : null, { x: g, y: E } = Ft(e), x = s.elementFromPoint(g, E), $ = x?.classList.contains(`${a}-flow__handle`) ? x : k, m = {
    handleDomNode: $,
    isValid: !1,
    connection: null,
    toHandle: null
  };
  if ($) {
    const M = kh(void 0, $), y = $.getAttribute("data-nodeid"), P = $.getAttribute("data-handleid"), N = $.classList.contains("connectable"), R = $.classList.contains("connectableend");
    if (!y || !M)
      return m;
    const A = {
      source: w ? y : i,
      sourceHandle: w ? P : o,
      target: w ? i : y,
      targetHandle: w ? o : P
    };
    m.connection = A;
    const O = N && R && (n === En.Strict ? w && M === "source" || !w && M === "target" : y !== i || P !== o);
    m.isValid = O && c(A, {
      nodes: d,
      edges: u,
      sourceNode: f(A.source),
      targetNode: f(A.target)
    }), m.toHandle = _h(y, M, P, h, n, !0);
  }
  return m;
}
function kh(e, t) {
  return e || (t?.classList.contains("target") ? "target" : t?.classList.contains("source") ? "source" : null);
}
function Qx(e, t) {
  let n = null;
  return t ? n = "valid" : e && !t && (n = "invalid"), n;
}
function eS(e, t) {
  let n = null;
  return t ? n = !0 : e && !t && (n = !1), n;
}
function _h(e, t, n, i, o, r = !1) {
  var s, a, l;
  const c = i.get(e);
  if (!c)
    return null;
  const u = o === En.Strict ? (s = c.handleBounds) == null ? void 0 : s[t] : [...((a = c.handleBounds) == null ? void 0 : a.source) ?? [], ...((l = c.handleBounds) == null ? void 0 : l.target) ?? []], d = (n ? u?.find((f) => f.id === n) : u?.[0]) ?? null;
  return d && r ? { ...d, ...co(c, d, d.position, !0) } : d;
}
const fl = {
  [Ee.Left]: Ee.Right,
  [Ee.Right]: Ee.Left,
  [Ee.Top]: Ee.Bottom,
  [Ee.Bottom]: Ee.Top
}, tS = ["production", "prod"];
function mi(e, ...t) {
  $h() && console.warn(`[Vue Flow]: ${e}`, ...t);
}
function $h() {
  return !tS.includes("production");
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
      ...ns(s)
    };
  }) : null;
}
function pl(e, t, n, i, o, r = !1, s) {
  o.value = !1, e.selected ? (r || e.selected && t) && (i([e]), ze(() => {
    s.blur();
  })) : n([e]);
}
function et(e) {
  return typeof p(e) < "u";
}
function nS(e, t, n, i) {
  if (!e || !e.source || !e.target)
    return n(new st(ot.EDGE_INVALID, e?.id ?? "[ID UNKNOWN]")), !1;
  let o;
  return xn(e) ? o = e : o = {
    ...e,
    id: hh(e)
  }, o = fh(o, void 0, i), Px(o, t) ? !1 : o;
}
function oS(e, t, n, i, o) {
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
    const a = Ax(s, t(s.id), s.parentNode);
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
function qs(e, t, n) {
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
function Ws(e, t, n, i, o, r, s, a) {
  const l = [];
  for (const c of e) {
    const u = xn(c) ? c : nS(c, a, o, r);
    if (!u)
      continue;
    const d = n(u.source), f = n(u.target);
    if (!d || !f) {
      o(new st(ot.EDGE_SOURCE_TARGET_MISSING, u.id, u.source, u.target));
      continue;
    }
    if (!d) {
      o(new st(ot.EDGE_SOURCE_MISSING, u.id, u.source));
      continue;
    }
    if (!f) {
      o(new st(ot.EDGE_TARGET_MISSING, u.id, u.target));
      continue;
    }
    if (t && !t(u, {
      edges: a,
      nodes: s,
      sourceNode: d,
      targetNode: f
    })) {
      o(new st(ot.EDGE_INVALID, u.id));
      continue;
    }
    const h = i(u.id);
    l.push({
      ...fh(u, h, r),
      sourceNode: d,
      targetNode: f
    });
  }
  return l;
}
const nd = Symbol("vueFlow"), su = Symbol("nodeId"), Eh = Symbol("nodeRef"), iS = Symbol("edgeId"), rS = Symbol("edgeRef"), is = Symbol("slots");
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
    panBy: f,
    findNode: h,
    multiSelectionActive: w,
    nodesSelectionActive: k,
    selectNodesOnDrag: g,
    removeSelectedElements: E,
    addSelectedNodes: x,
    updateNodePositions: $,
    emits: m
  } = Ue(), { onStart: M, onDrag: y, onStop: P, onClick: N, el: R, disabled: A, id: z, selectable: O, dragHandle: J } = e, _ = vt(!1);
  let I = [], S, D = null, L = { x: void 0, y: void 0 }, U = { x: 0, y: 0 }, te = null, Q = !1, le = !1, Z = 0, ie = !1;
  const ne = Sh(), ee = ({ x: we, y: xe }) => {
    L = { x: we, y: xe };
    let B = !1;
    if (I = I.map((F) => {
      const T = { x: we - F.distance.x, y: xe - F.distance.y }, { computedPosition: H } = iu(
        F,
        n.value ? os(T, i.value) : T,
        m.error,
        s.value,
        F.parentNode ? h(F.parentNode) : void 0
      );
      return B = B || F.position.x !== H.x || F.position.y !== H.y, F.position = H, F;
    }), le = le || B, !!B && ($(I, !0, !0), _.value = !0, te)) {
      const [F, T] = Hs({
        id: z,
        dragItems: I,
        findNode: h
      });
      y({ event: te, node: F, nodes: T });
    }
  }, X = () => {
    if (!D)
      return;
    const [we, xe] = wh(U, D, u.value);
    if (we !== 0 || xe !== 0) {
      const B = {
        x: (L.x ?? 0) - we / l.value.zoom,
        y: (L.y ?? 0) - xe / l.value.zoom
      };
      f({ x: we, y: xe }) && ee(B);
    }
    Z = requestAnimationFrame(X);
  }, q = (we, xe) => {
    Q = !0;
    const B = h(z);
    !g.value && !w.value && B && (B.selected || E()), B && Le(O) && g.value && pl(
      B,
      w.value,
      x,
      E,
      k,
      !1,
      xe
    );
    const F = ne(we.sourceEvent);
    if (L = F, I = zx(r.value, d.value, F, z), I.length) {
      const [T, H] = Hs({
        id: z,
        dragItems: I,
        findNode: h
      });
      M({ event: we.sourceEvent, node: T, nodes: H });
    }
  }, ce = (we, xe) => {
    var B;
    we.sourceEvent.type === "touchmove" && we.sourceEvent.touches.length > 1 || (le = !1, a.value === 0 && q(we, xe), L = ne(we.sourceEvent), D = ((B = t.value) == null ? void 0 : B.getBoundingClientRect()) || null, U = Ft(we.sourceEvent, D));
  }, be = (we, xe) => {
    const B = ne(we.sourceEvent);
    if (!ie && Q && c.value && (ie = !0, X()), !Q) {
      const F = B.xSnapped - (L.x ?? 0), T = B.ySnapped - (L.y ?? 0);
      Math.sqrt(F * F + T * T) > a.value && q(we, xe);
    }
    (L.x !== B.xSnapped || L.y !== B.ySnapped) && I.length && Q && (te = we.sourceEvent, U = Ft(we.sourceEvent, D), ee(B));
  }, Ae = (we) => {
    let xe = !1;
    if (!Q && !_.value && !w.value) {
      const B = we.sourceEvent, F = ne(B), T = F.xSnapped - (L.x ?? 0), H = F.ySnapped - (L.y ?? 0), K = Math.sqrt(T * T + H * H);
      K !== 0 && K <= a.value && (N?.(B), xe = !0);
    }
    if (I.length && !xe) {
      le && ($(I, !1, !1), le = !1);
      const [B, F] = Hs({
        id: z,
        dragItems: I,
        findNode: h
      });
      P({ event: we.sourceEvent, node: B, nodes: F });
    }
    I = [], _.value = !1, ie = !1, Q = !1, L = { x: void 0, y: void 0 }, cancelAnimationFrame(Z);
  };
  return Ne([() => Le(A), R], ([we, xe], B, F) => {
    if (xe) {
      const T = Ct(xe);
      we || (S = O$().on("start", (H) => ce(H, xe)).on("drag", (H) => be(H, xe)).on("end", (H) => Ae(H)).filter((H) => {
        const K = H.target, pe = Le(J);
        return !H.button && (!o.value || !Yc(K, `.${o.value}`, xe) && (!pe || Yc(K, pe, xe)));
      }), T.call(S)), F(() => {
        T.on(".drag", null), S && (S.on("start", null), S.on("drag", null), S.on("end", null));
      });
    }
  }), _;
}
function sS() {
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
function aS(e, t) {
  const n = sS();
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
    const s = ((r = i.value) == null ? void 0 : r.getBoundingClientRect()) ?? { left: 0, top: 0 }, a = Gx(o) ? o.sourceEvent : o, { x: l, y: c } = Ft(a, s), u = ni({ x: l, y: c }, e.value), { x: d, y: f } = n.value ? os(u, t.value) : u;
    return {
      xSnapped: d,
      ySnapped: f,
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
    connectionClickStartHandle: f,
    nodesConnectable: h,
    autoPanOnConnect: w,
    autoPanSpeed: k,
    findNode: g,
    panBy: E,
    startConnection: x,
    updateConnection: $,
    endConnection: m,
    emits: M,
    viewport: y,
    edges: P,
    nodes: N,
    isValidConnection: R,
    nodeLookup: A
  } = Ue();
  let z = null, O = !1, J = null;
  function _(S) {
    var D;
    const L = Le(n) === "target", U = ru(S), te = Fc(S.target), Q = S.currentTarget;
    if (Q && (U && S.button === 0 || !U)) {
      let le = function(ke) {
        B = Ft(ke, Ae), ee = Jx(
          ni(B, y.value, !1, [1, 1]),
          u.value,
          A.value,
          H
        ), F || (T(), F = !0);
        const Te = Zc(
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
            nodeLookup: A.value
          },
          P.value,
          N.value,
          g,
          A.value
        );
        J = Te.handleDomNode, z = Te.connection, O = eS(!!ee, Te.isValid);
        const Pe = {
          // from stays the same
          ...Ie,
          isValid: O,
          to: Te.toHandle && O ? ti({ x: Te.toHandle.x, y: Te.toHandle.y }, y.value) : B,
          toHandle: Te.toHandle,
          toPosition: O && Te.toHandle ? Te.toHandle.position : fl[H.position],
          toNode: Te.toHandle ? A.value.get(Te.toHandle.nodeId) : null
        };
        if (O && ee && Ie?.toHandle && Pe.toHandle && Ie.toHandle.type === Pe.toHandle.type && Ie.toHandle.nodeId === Pe.toHandle.nodeId && Ie.toHandle.id === Pe.toHandle.id && Ie.to.x === Pe.to.x && Ie.to.y === Pe.to.y)
          return;
        const Ve = ee ?? Te.toHandle;
        if ($(
          Ve && O ? ti(
            {
              x: Ve.x,
              y: Ve.y
            },
            y.value
          ) : B,
          Ve,
          Qx(!!Ve, O)
        ), Ie = Pe, !ee && !O && !J)
          return Us(xe);
        z && z.source !== z.target && J && (Us(xe), xe = J, J.classList.add("connecting", "vue-flow__handle-connecting"), J.classList.toggle("valid", !!O), J.classList.toggle("vue-flow__handle-valid", !!O));
      }, Z = function(ke) {
        "touches" in ke && ke.touches.length > 0 || ((ee || J) && z && O && (r ? r(ke, z) : M.connect(z)), M.connectEnd(ke), o && s?.(ke), Us(xe), cancelAnimationFrame(X), m(ke), F = !1, O = !1, z = null, J = null, te.removeEventListener("mousemove", le), te.removeEventListener("mouseup", Z), te.removeEventListener("touchmove", le), te.removeEventListener("touchend", Z));
      };
      const ie = g(Le(t));
      let ne = Le(i) || R.value || zi;
      !ne && ie && (ne = (L ? ie.isValidSourcePos : ie.isValidTargetPos) || zi);
      let ee, X = 0;
      const { x: q, y: ce } = Ft(S), be = kh(Le(o), Q), Ae = (D = l.value) == null ? void 0 : D.getBoundingClientRect();
      if (!Ae || !be)
        return;
      const we = _h(Le(t), be, Le(e), A.value, c.value);
      if (!we)
        return;
      let xe, B = Ft(S, Ae), F = !1;
      const T = () => {
        if (!w.value)
          return;
        const [ke, Te] = wh(B, Ae, k.value);
        E({ x: ke, y: Te }), X = requestAnimationFrame(T);
      }, H = {
        ...we,
        nodeId: Le(t),
        type: be,
        position: we.position
      }, K = A.value.get(Le(t)), $e = {
        inProgress: !0,
        isValid: null,
        from: co(K, H, Ee.Left, !0),
        fromHandle: H,
        fromPosition: H.position,
        fromNode: K,
        to: B,
        toHandle: null,
        toPosition: fl[H.position],
        toNode: null
      };
      x(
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
      ), M.connectStart({ event: S, nodeId: Le(t), handleId: Le(e), handleType: be });
      let Ie = $e;
      te.addEventListener("mousemove", le), te.addEventListener("mouseup", Z), te.addEventListener("touchmove", le), te.addEventListener("touchend", Z);
    }
  }
  function I(S) {
    var D, L;
    if (!d.value)
      return;
    const U = Le(n) === "target";
    if (!f.value) {
      M.clickConnectStart({ event: S, nodeId: Le(t), handleId: Le(e) }), x(
        {
          nodeId: Le(t),
          type: Le(n),
          id: Le(e),
          position: Ee.Top,
          ...Ft(S)
        },
        void 0,
        !0
      );
      return;
    }
    let te = Le(i) || R.value || zi;
    const Q = g(Le(t));
    if (!te && Q && (te = (U ? Q.isValidSourcePos : Q.isValidTargetPos) || zi), Q && (typeof Q.connectable > "u" ? h.value : Q.connectable) === !1)
      return;
    const le = Fc(S.target), Z = Zc(
      S,
      {
        handle: {
          nodeId: Le(t),
          id: Le(e),
          type: Le(n),
          position: Ee.Top,
          ...Ft(S)
        },
        connectionMode: c.value,
        fromNodeId: f.value.nodeId,
        fromHandleId: f.value.id ?? null,
        fromType: f.value.type,
        isValidConnection: te,
        doc: le,
        lib: "vue",
        flowId: a,
        nodeLookup: A.value
      },
      P.value,
      N.value,
      g,
      A.value
    ), ie = ((D = Z.connection) == null ? void 0 : D.source) === ((L = Z.connection) == null ? void 0 : L.target);
    Z.isValid && Z.connection && !ie && M.connect(Z.connection), M.clickConnectEnd(S), m(S, !0);
  }
  return {
    handlePointerDown: _,
    handleClick: I
  };
}
function lS() {
  return Tt(su, "");
}
function Nh(e) {
  const t = e ?? lS() ?? "", n = Tt(Eh, G(null)), { findNode: i, edges: o, emits: r } = Ue(), s = i(t);
  return s || r.error(new st(ot.NODE_NOT_FOUND, t)), {
    id: t,
    nodeEl: n,
    node: s,
    parentNode: W(() => i(s.parentNode)),
    connectedEdges: W(() => On([s], o.value))
  };
}
function uS() {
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
function cS(e, t) {
  const n = uS();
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
    const u = r.value ? o.value[0] : 5, d = r.value ? o.value[1] : 5, f = c ? 4 : 1, h = l.x * u * f, w = l.y * d * f, k = [];
    for (const g of e.value)
      if (g.draggable || s && typeof g.draggable > "u") {
        const E = { x: g.computedPosition.x + h, y: g.computedPosition.y + w }, { position: x } = iu(
          g,
          E,
          a.error,
          t.value,
          g.parentNode ? i(g.parentNode) : void 0
        );
        k.push({
          id: g.id,
          position: x,
          from: g.position,
          distance: { x: l.x, y: l.y },
          dimensions: g.dimensions
        });
      }
    n(k, !0, !1);
  };
}
const Hi = 0.1, dS = (e) => ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
function gn() {
  return mi("Viewport not initialized yet."), Promise.resolve(!1);
}
const fS = {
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
function pS(e) {
  function t(i, o) {
    return new Promise((r) => {
      e.d3Selection && e.d3Zoom ? e.d3Zoom.interpolate(o?.interpolate === "linear" ? Bo : ir).scaleBy(
        js(e.d3Selection, o?.duration, o?.ease, () => {
          r(!0);
        }),
        i
      ) : r(!1);
    });
  }
  function n(i, o, r, s) {
    return new Promise((a) => {
      var l;
      const { x: c, y: u } = dh({ x: -i, y: -o }, e.translateExtent), d = uo.translate(-c, -u).scale(r);
      e.d3Selection && e.d3Zoom ? (l = e.d3Zoom) == null || l.interpolate(s?.interpolate === "linear" ? Bo : ir).transform(
        js(e.d3Selection, s?.duration, s?.ease, () => {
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
      e.d3Selection && e.d3Zoom ? e.d3Zoom.interpolate(r?.interpolate === "linear" ? Bo : ir).scaleTo(
        js(e.d3Selection, r?.duration, r?.ease, () => {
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
      for (const f of e.nodes)
        f.dimensions.width && f.dimensions.height && (o?.includeHiddenNodes || !f.hidden) && (!((r = o.nodes) != null && r.length) || (s = o.nodes) != null && s.length && o.nodes.includes(f.id)) && a.push(f);
      if (!a.length)
        return Promise.resolve(!1);
      const l = ou(a), { x: c, y: u, zoom: d } = zc(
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
  } : fS);
}
function js(e, t = 0, n = dS, i = () => {
}) {
  const o = typeof t == "number" && t > 0;
  return o || i(), o ? e.transition().duration(t).ease(n).on("end", i) : e;
}
function hS(e, t, n) {
  const i = np(!0);
  return i.run(() => {
    const o = () => {
      i.run(() => {
        let k, g, E = !!(n.nodes.value.length || n.edges.value.length);
        k = Zn([e.modelValue, () => {
          var x, $;
          return ($ = (x = e.modelValue) == null ? void 0 : x.value) == null ? void 0 : $.length;
        }], ([x]) => {
          x && Array.isArray(x) && (g?.pause(), n.setElements(x), !g && !E && x.length ? E = !0 : g?.resume());
        }), g = Zn(
          [n.nodes, n.edges, () => n.edges.value.length, () => n.nodes.value.length],
          ([x, $]) => {
            var m;
            (m = e.modelValue) != null && m.value && Array.isArray(e.modelValue.value) && (k?.pause(), e.modelValue.value = [...x, ...$], ze(() => {
              k?.resume();
            }));
          },
          { immediate: E }
        ), er(() => {
          k?.stop(), g?.stop();
        });
      });
    }, r = () => {
      i.run(() => {
        let k, g, E = !!n.nodes.value.length;
        k = Zn([e.nodes, () => {
          var x, $;
          return ($ = (x = e.nodes) == null ? void 0 : x.value) == null ? void 0 : $.length;
        }], ([x]) => {
          x && Array.isArray(x) && (g?.pause(), n.setNodes(x), !g && !E && x.length ? E = !0 : g?.resume());
        }), g = Zn(
          [n.nodes, () => n.nodes.value.length],
          ([x]) => {
            var $;
            ($ = e.nodes) != null && $.value && Array.isArray(e.nodes.value) && (k?.pause(), e.nodes.value = [...x], ze(() => {
              k?.resume();
            }));
          },
          { immediate: E }
        ), er(() => {
          k?.stop(), g?.stop();
        });
      });
    }, s = () => {
      i.run(() => {
        let k, g, E = !!n.edges.value.length;
        k = Zn([e.edges, () => {
          var x, $;
          return ($ = (x = e.edges) == null ? void 0 : x.value) == null ? void 0 : $.length;
        }], ([x]) => {
          x && Array.isArray(x) && (g?.pause(), n.setEdges(x), !g && !E && x.length ? E = !0 : g?.resume());
        }), g = Zn(
          [n.edges, () => n.edges.value.length],
          ([x]) => {
            var $;
            ($ = e.edges) != null && $.value && Array.isArray(e.edges.value) && (k?.pause(), e.edges.value = [...x], ze(() => {
              k?.resume();
            }));
          },
          { immediate: E }
        ), er(() => {
          k?.stop(), g?.stop();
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
    }, f = () => {
      i.run(() => {
        const k = async (g) => {
          let E = g;
          typeof t.autoConnect == "function" && (E = await t.autoConnect(g)), E !== !1 && n.addEdges([E]);
        };
        Ne(
          () => t.autoConnect,
          () => {
            et(t.autoConnect) && (n.autoConnect.value = t.autoConnect);
          },
          { immediate: !0 }
        ), Ne(
          n.autoConnect,
          (g, E, x) => {
            g ? n.onConnect(k) : n.hooks.value.connect.off(k), x(() => {
              n.hooks.value.connect.off(k);
            });
          },
          { immediate: !0 }
        );
      });
    }, h = () => {
      const k = [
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
      for (const g of Object.keys(t)) {
        const E = g;
        if (!k.includes(E)) {
          const x = De(() => t[E]), $ = n[E];
          Pl($) && i.run(() => {
            Ne(
              x,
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
      o(), r(), s(), l(), a(), c(), u(), d(), f(), h();
    })();
  }), () => i.stop();
}
function vS() {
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
function gS(e, t) {
  const n = Wn();
  hw(() => {
    for (const [o, r] of Object.entries(t.value)) {
      const s = (a) => {
        e(o, a);
      };
      r.setEmitter(s), Ko(r.removeEmitter), r.setHasEmitListeners(() => i(o)), Ko(r.removeHasEmitListeners);
    }
  });
  function i(o) {
    var r;
    const s = mS(o);
    return !!((r = n?.vnode.props) == null ? void 0 : r[s]);
  }
}
function mS(e) {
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
    selectionMode: nu.Full,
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
    hooks: vS(),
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
const yS = [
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
function wS(e, t, n) {
  const i = pS(e), o = (B) => {
    const F = B ?? [];
    e.hooks.updateNodeInternals.trigger(F);
  }, r = (B) => Dx(B, e.nodes, e.edges), s = (B) => Rx(B, e.nodes, e.edges), a = (B) => On(B, e.edges), l = ({ id: B, type: F, nodeId: T }) => {
    var H;
    const K = B ? `-${F}-${B}` : `-${F}`;
    return Array.from(((H = e.connectionLookup.get(`${T}${K}`)) == null ? void 0 : H.values()) ?? []);
  }, c = (B) => {
    if (B)
      return t.value.get(B);
  }, u = (B) => {
    if (B)
      return n.value.get(B);
  }, d = (B, F, T) => {
    var H, K;
    const pe = [];
    for (const $e of B) {
      const Ie = {
        id: $e.id,
        type: "position",
        dragging: T,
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
  }, f = (B) => {
    if (!e.vueFlowRef)
      return;
    const F = e.vueFlowRef.querySelector(".vue-flow__transformationpane");
    if (!F)
      return;
    const T = window.getComputedStyle(F), { m22: H } = new window.DOMMatrixReadOnly(T.transform), K = [];
    for (const pe of B) {
      const $e = pe, Ie = c($e.id);
      if (Ie) {
        const ke = ns($e.nodeElement);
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
  }, h = (B, F) => {
    const T = /* @__PURE__ */ new Set(), H = /* @__PURE__ */ new Set();
    for (const $e of B)
      Ln($e) ? T.add($e.id) : xn($e) && H.add($e.id);
    const K = wn(t.value, T, !0), pe = wn(n.value, H);
    if (e.multiSelectionActive) {
      for (const $e of T)
        K.push(mn($e, F));
      for (const $e of H)
        pe.push(mn($e, F));
    }
    K.length && e.hooks.nodesChange.trigger(K), pe.length && e.hooks.edgesChange.trigger(pe);
  }, w = (B) => {
    if (e.multiSelectionActive) {
      const F = B.map((T) => mn(T.id, !0));
      e.hooks.nodesChange.trigger(F);
      return;
    }
    e.hooks.nodesChange.trigger(wn(t.value, new Set(B.map((F) => F.id)), !0)), e.hooks.edgesChange.trigger(wn(n.value));
  }, k = (B) => {
    if (e.multiSelectionActive) {
      const F = B.map((T) => mn(T.id, !0));
      e.hooks.edgesChange.trigger(F);
      return;
    }
    e.hooks.edgesChange.trigger(wn(n.value, new Set(B.map((F) => F.id)))), e.hooks.nodesChange.trigger(wn(t.value, /* @__PURE__ */ new Set(), !0));
  }, g = (B) => {
    h(B, !0);
  }, E = (B) => {
    const T = (B || e.nodes).map((H) => (H.selected = !1, mn(H.id, !1)));
    e.hooks.nodesChange.trigger(T);
  }, x = (B) => {
    const T = (B || e.edges).map((H) => (H.selected = !1, mn(H.id, !1)));
    e.hooks.edgesChange.trigger(T);
  }, $ = (B) => {
    if (!B || !B.length)
      return h([], !1);
    const F = B.reduce(
      (T, H) => {
        const K = mn(H.id, !1);
        return Ln(H) ? T.nodes.push(K) : T.edges.push(K), T;
      },
      { nodes: [], edges: [] }
    );
    F.nodes.length && e.hooks.nodesChange.trigger(F.nodes), F.edges.length && e.hooks.edgesChange.trigger(F.edges);
  }, m = (B) => {
    var F;
    (F = e.d3Zoom) == null || F.scaleExtent([B, e.maxZoom]), e.minZoom = B;
  }, M = (B) => {
    var F;
    (F = e.d3Zoom) == null || F.scaleExtent([e.minZoom, B]), e.maxZoom = B;
  }, y = (B) => {
    var F;
    (F = e.d3Zoom) == null || F.translateExtent(B), e.translateExtent = B;
  }, P = (B) => {
    e.nodeExtent = B, o();
  }, N = (B) => {
    var F;
    (F = e.d3Zoom) == null || F.clickDistance(B);
  }, R = (B) => {
    e.nodesDraggable = B, e.nodesConnectable = B, e.elementsSelectable = B;
  }, A = (B) => {
    const F = B instanceof Function ? B(e.nodes) : B;
    !e.initialized && !F.length || (e.nodes = Qc(F, c, e.hooks.error.trigger));
  }, z = (B) => {
    const F = B instanceof Function ? B(e.edges) : B;
    if (!e.initialized && !F.length)
      return;
    const T = Ws(
      F,
      e.isValidConnection,
      c,
      u,
      e.hooks.error.trigger,
      e.defaultEdgeOptions,
      e.nodes,
      e.edges
    );
    qs(e.connectionLookup, n.value, T), e.edges = T;
  }, O = (B) => {
    const F = B instanceof Function ? B([...e.nodes, ...e.edges]) : B;
    !e.initialized && !F.length || (A(F.filter(Ln)), z(F.filter(xn)));
  }, J = (B) => {
    let F = B instanceof Function ? B(e.nodes) : B;
    F = Array.isArray(F) ? F : [F];
    const T = Qc(F, c, e.hooks.error.trigger), H = [];
    for (const K of T)
      H.push(qc(K));
    H.length && e.hooks.nodesChange.trigger(H);
  }, _ = (B) => {
    let F = B instanceof Function ? B(e.edges) : B;
    F = Array.isArray(F) ? F : [F];
    const T = Ws(
      F,
      e.isValidConnection,
      c,
      u,
      e.hooks.error.trigger,
      e.defaultEdgeOptions,
      e.nodes,
      e.edges
    ), H = [];
    for (const K of T)
      H.push(qc(K));
    H.length && e.hooks.edgesChange.trigger(H);
  }, I = (B, F = !0, T = !1) => {
    const H = B instanceof Function ? B(e.nodes) : B, K = Array.isArray(H) ? H : [H], pe = [], $e = [];
    function Ie(Te) {
      const Pe = a(Te);
      for (const Ve of Pe)
        (!et(Ve.deletable) || Ve.deletable) && $e.push(jc(Ve.id, Ve.source, Ve.target, Ve.sourceHandle, Ve.targetHandle));
    }
    function ke(Te) {
      const Pe = [];
      for (const Ve of e.nodes)
        Ve.parentNode === Te && Pe.push(Ve);
      if (Pe.length) {
        for (const Ve of Pe)
          pe.push(Wc(Ve.id));
        F && Ie(Pe);
        for (const Ve of Pe)
          ke(Ve.id);
      }
    }
    for (const Te of K) {
      const Pe = typeof Te == "string" ? c(Te) : Te;
      Pe && (et(Pe.deletable) && !Pe.deletable || (pe.push(Wc(Pe.id)), F && Ie([Pe]), T && ke(Pe.id)));
    }
    $e.length && e.hooks.edgesChange.trigger($e), pe.length && e.hooks.nodesChange.trigger(pe);
  }, S = (B) => {
    const F = B instanceof Function ? B(e.edges) : B, T = Array.isArray(F) ? F : [F], H = [];
    for (const K of T) {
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
  }, D = (B, F, T = !0) => {
    const H = u(B.id);
    if (!H)
      return !1;
    const K = e.edges.indexOf(H), pe = oS(B, F, H, T, e.hooks.error.trigger);
    if (pe) {
      const [$e] = Ws(
        [pe],
        e.isValidConnection,
        c,
        u,
        e.hooks.error.trigger,
        e.defaultEdgeOptions,
        e.nodes,
        e.edges
      );
      return e.edges = e.edges.map((Ie, ke) => ke === K ? $e : Ie), qs(e.connectionLookup, n.value, [$e]), $e;
    }
    return !1;
  }, L = (B, F, T = { replace: !1 }) => {
    const H = u(B);
    if (!H)
      return;
    const K = typeof F == "function" ? F(H) : F;
    H.data = T.replace ? K : { ...H.data, ...K };
  }, U = (B) => Uc(B, e.nodes), te = (B) => {
    const F = Uc(B, e.edges);
    return qs(e.connectionLookup, n.value, F), F;
  }, Q = (B, F, T = { replace: !1 }) => {
    const H = c(B);
    if (!H)
      return;
    const K = typeof F == "function" ? F(H) : F;
    T.replace ? e.nodes.splice(e.nodes.indexOf(H), 1, K) : Object.assign(H, K);
  }, le = (B, F, T = { replace: !1 }) => {
    const H = c(B);
    if (!H)
      return;
    const K = typeof F == "function" ? F(H) : F;
    H.data = T.replace ? K : { ...H.data, ...K };
  }, Z = (B, F, T = !1) => {
    T ? e.connectionClickStartHandle = B : e.connectionStartHandle = B, e.connectionEndHandle = null, e.connectionStatus = null, F && (e.connectionPosition = F);
  }, ie = (B, F = null, T = null) => {
    e.connectionStartHandle && (e.connectionPosition = B, e.connectionEndHandle = F, e.connectionStatus = T);
  }, ne = (B, F) => {
    e.connectionPosition = { x: Number.NaN, y: Number.NaN }, e.connectionEndHandle = null, e.connectionStatus = null, F ? e.connectionClickStartHandle = null : e.connectionStartHandle = null;
  }, ee = (B) => {
    const F = Ox(B), T = F ? null : Oo(B) ? B : c(B.id);
    return !F && !T ? [null, null, F] : [F ? B : Nr(T), T, F];
  }, X = (B, F = !0, T = e.nodes) => {
    const [H, K, pe] = ee(B);
    if (!H)
      return [];
    const $e = [];
    for (const Ie of T || e.nodes) {
      if (!pe && (Ie.id === K.id || !Ie.computedPosition))
        continue;
      const ke = Nr(Ie), Te = Ir(ke, H);
      (F && Te > 0 || Te >= ke.width * ke.height || Te >= Number(H.width) * Number(H.height)) && $e.push(Ie);
    }
    return $e;
  }, q = (B, F, T = !0) => {
    const [H] = ee(B);
    if (!H)
      return !1;
    const K = Ir(H, F);
    return T && K > 0 || K >= Number(H.width) * Number(H.height);
  }, ce = (B) => {
    const { viewport: F, dimensions: T, d3Zoom: H, d3Selection: K, translateExtent: pe } = e;
    if (!H || !K || !B.x && !B.y)
      return !1;
    const $e = uo.translate(F.x + B.x, F.y + B.y).scale(F.zoom), Ie = [
      [0, 0],
      [T.width, T.height]
    ], ke = H.constrain()($e, Ie, pe), Te = e.viewport.x !== ke.x || e.viewport.y !== ke.y || e.viewport.zoom !== ke.k;
    return H.transform(K, ke), Te;
  }, be = (B) => {
    const F = B instanceof Function ? B(e) : B, T = [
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
    H && (F.modelValue && H.push(...F.modelValue), F.nodes && H.push(...F.nodes), F.edges && H.push(...F.edges), O(H));
    const K = () => {
      et(F.maxZoom) && M(F.maxZoom), et(F.minZoom) && m(F.minZoom), et(F.translateExtent) && y(F.translateExtent);
    };
    for (const pe of Object.keys(F)) {
      const $e = pe, Ie = F[$e];
      ![...yS, ...T].includes($e) && et(Ie) && (e[$e] = Ie);
    }
    tl(() => e.d3Zoom).not.toBeNull().then(K), e.initialized || (e.initialized = !0);
  };
  return {
    updateNodePositions: d,
    updateNodeDimensions: f,
    setElements: O,
    setNodes: A,
    setEdges: z,
    addNodes: J,
    addEdges: _,
    removeNodes: I,
    removeEdges: S,
    findNode: c,
    findEdge: u,
    updateEdge: D,
    updateEdgeData: L,
    updateNode: Q,
    updateNodeData: le,
    applyEdgeChanges: te,
    applyNodeChanges: U,
    addSelectedElements: g,
    addSelectedNodes: w,
    addSelectedEdges: k,
    setMinZoom: m,
    setMaxZoom: M,
    setTranslateExtent: y,
    setNodeExtent: P,
    setPaneClickDistance: N,
    removeSelectedElements: $,
    removeSelectedNodes: E,
    removeSelectedEdges: x,
    startConnection: Z,
    updateConnection: ie,
    endConnection: ne,
    setInteractive: R,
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
    setCenter: (B, F, T) => i.value.setCenter(B, F, T),
    fitBounds: (B, F) => i.value.fitBounds(B, F),
    project: (B) => i.value.project(B),
    screenToFlowCoordinate: (B) => i.value.screenToFlowCoordinate(B),
    flowToScreenCoordinate: (B) => i.value.flowToScreenCoordinate(B),
    toObject: () => {
      const B = [], F = [];
      for (const T of e.nodes) {
        const {
          computedPosition: H,
          handleBounds: K,
          selected: pe,
          dimensions: $e,
          isParent: Ie,
          resizing: ke,
          dragging: Te,
          events: Pe,
          ...Ve
        } = T;
        B.push(Ve);
      }
      for (const T of e.edges) {
        const { selected: H, sourceNode: K, targetNode: pe, events: $e, ...Ie } = T;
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
      const { nodes: T, edges: H, position: K, zoom: pe, viewport: $e } = B;
      T && A(T), H && z(H);
      const [Ie, ke] = $e?.x && $e?.y ? [$e.x, $e.y] : K ?? [null, null];
      if (Ie && ke) {
        const Te = $e?.zoom || pe || e.viewport.zoom;
        return tl(() => i.value.viewportInitialized).toBe(!0).then(() => {
          i.value.setViewport({
            x: Ie,
            y: ke,
            zoom: Te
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
        const F = uo.translate(B.defaultViewport.x ?? 0, B.defaultViewport.y ?? 0).scale(un(B.defaultViewport.zoom ?? 1, B.minZoom, B.maxZoom)), T = e.viewportRef.getBoundingClientRect(), H = [
          [0, 0],
          [T.width, T.height]
        ], K = e.d3Zoom.constrain()(F, H, B.translateExtent);
        e.d3Zoom.transform(e.d3Selection, K);
      }
      be(B);
    },
    $destroy: () => {
    }
  };
}
const bS = ["data-id", "data-handleid", "data-nodeid", "data-handlepos"], kS = {
  name: "Handle",
  compatConfig: { MODE: 3 }
}, Bn = /* @__PURE__ */ Ce({
  ...kS,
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
    const n = dw(e, ["position", "connectable", "connectableStart", "connectableEnd", "id"]), i = De(() => n.type ?? "source"), o = De(() => n.isValidConnection ?? null), {
      id: r,
      connectionStartHandle: s,
      connectionClickStartHandle: a,
      connectionEndHandle: l,
      vueFlowRef: c,
      nodesConnectable: u,
      noDragClassName: d,
      noPanClassName: f
    } = Ue(), { id: h, node: w, nodeEl: k, connectedEdges: g } = Nh(), E = G(), x = De(() => typeof e.connectableStart < "u" ? e.connectableStart : !0), $ = De(() => typeof e.connectableEnd < "u" ? e.connectableEnd : !0), m = De(
      () => {
        var z, O, J, _, I, S;
        return ((z = s.value) == null ? void 0 : z.nodeId) === h && ((O = s.value) == null ? void 0 : O.id) === e.id && ((J = s.value) == null ? void 0 : J.type) === i.value || ((_ = l.value) == null ? void 0 : _.nodeId) === h && ((I = l.value) == null ? void 0 : I.id) === e.id && ((S = l.value) == null ? void 0 : S.type) === i.value;
      }
    ), M = De(
      () => {
        var z, O, J;
        return ((z = a.value) == null ? void 0 : z.nodeId) === h && ((O = a.value) == null ? void 0 : O.id) === e.id && ((J = a.value) == null ? void 0 : J.type) === i.value;
      }
    ), { handlePointerDown: y, handleClick: P } = Ch({
      nodeId: h,
      handleId: e.id,
      isValidConnection: o,
      type: i
    }), N = W(() => typeof e.connectable == "string" && e.connectable === "single" ? !g.value.some((z) => {
      const O = z[`${i.value}Handle`];
      return z[i.value] !== h ? !1 : O ? O === e.id : !0;
    }) : typeof e.connectable == "number" ? g.value.filter((z) => {
      const O = z[`${i.value}Handle`];
      return z[i.value] !== h ? !1 : O ? O === e.id : !0;
    }).length < e.connectable : typeof e.connectable == "function" ? e.connectable(w, g.value) : et(e.connectable) ? e.connectable : u.value);
    je(() => {
      var z;
      if (!w.dimensions.width || !w.dimensions.height)
        return;
      const O = (z = w.handleBounds[i.value]) == null ? void 0 : z.find((U) => U.id === e.id);
      if (!c.value || O)
        return;
      const J = c.value.querySelector(".vue-flow__transformationpane");
      if (!k.value || !E.value || !J || !e.id)
        return;
      const _ = k.value.getBoundingClientRect(), I = E.value.getBoundingClientRect(), S = window.getComputedStyle(J), { m22: D } = new window.DOMMatrixReadOnly(S.transform), L = {
        id: e.id,
        position: e.position,
        x: (I.left - _.left) / D,
        y: (I.top - _.top) / D,
        type: i.value,
        nodeId: h,
        ...ns(E.value)
      };
      w.handleBounds[i.value] = [...w.handleBounds[i.value] ?? [], L];
    });
    function R(z) {
      const O = ru(z);
      N.value && x.value && (O && z.button === 0 || !O) && y(z);
    }
    function A(z) {
      !h || !a.value && !x.value || N.value && P(z);
    }
    return t({
      handleClick: P,
      handlePointerDown: y,
      onClick: A,
      onPointerDown: R
    }), (z, O) => (b(), C("div", {
      ref_key: "handle",
      ref: E,
      "data-id": `${p(r)}-${p(h)}-${e.id}-${i.value}`,
      "data-handleid": e.id,
      "data-nodeid": p(h),
      "data-handlepos": z.position,
      class: _e(["vue-flow__handle", [
        `vue-flow__handle-${z.position}`,
        `vue-flow__handle-${e.id}`,
        p(d),
        p(f),
        i.value,
        {
          connectable: N.value,
          connecting: M.value,
          connectablestart: x.value,
          connectableend: $.value,
          connectionindicator: N.value && (x.value && !m.value || $.value && m.value)
        }
      ]]),
      onMousedown: R,
      onTouchstartPassive: R,
      onClick: A
    }, [
      Ye(z.$slots, "default", { id: z.id })
    ], 42, bS));
  }
}), rs = function({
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
    We(Bn, { type: "target", position: t, connectable: i, isValidConnection: o }),
    typeof a != "string" && a ? We(a) : We(de, [a]),
    We(Bn, { type: "source", position: e, connectable: i, isValidConnection: r })
  ];
};
rs.props = ["sourcePosition", "targetPosition", "label", "isValidTargetPos", "isValidSourcePos", "connectable", "data"];
rs.inheritAttrs = !1;
rs.compatConfig = { MODE: 3 };
const _S = rs, ss = function({
  targetPosition: e = Ee.Top,
  label: t,
  connectable: n = !0,
  isValidTargetPos: i,
  data: o
}) {
  const r = o.label ?? t;
  return [
    We(Bn, { type: "target", position: e, connectable: n, isValidConnection: i }),
    typeof r != "string" && r ? We(r) : We(de, [r])
  ];
};
ss.props = ["targetPosition", "label", "isValidTargetPos", "connectable", "data"];
ss.inheritAttrs = !1;
ss.compatConfig = { MODE: 3 };
const $S = ss, as = function({
  sourcePosition: e = Ee.Bottom,
  label: t,
  connectable: n = !0,
  isValidSourcePos: i,
  data: o
}) {
  const r = o.label ?? t;
  return [
    typeof r != "string" && r ? We(r) : We(de, [r]),
    We(Bn, { type: "source", position: e, connectable: n, isValidConnection: i })
  ];
};
as.props = ["sourcePosition", "label", "isValidSourcePos", "connectable", "data"];
as.inheritAttrs = !1;
as.compatConfig = { MODE: 3 };
const ES = as, xS = ["transform"], SS = ["width", "height", "x", "y", "rx", "ry"], CS = ["y"], NS = {
  name: "EdgeText",
  compatConfig: { MODE: 3 }
}, IS = /* @__PURE__ */ Ce({
  ...NS,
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
    return (r, s) => (b(), C("g", {
      transform: i.value,
      class: "vue-flow__edge-textwrapper"
    }, [
      r.labelShowBg ? (b(), C("rect", {
        key: 0,
        class: "vue-flow__edge-textbg",
        width: `${t.value.width + 2 * r.labelBgPadding[0]}px`,
        height: `${t.value.height + 2 * r.labelBgPadding[1]}px`,
        x: -r.labelBgPadding[0],
        y: -r.labelBgPadding[1],
        style: Ge(r.labelBgStyle),
        rx: r.labelBgBorderRadius,
        ry: r.labelBgBorderRadius
      }, null, 12, SS)) : Y("", !0),
      v("text", Ho(r.$attrs, {
        ref_key: "el",
        ref: n,
        class: "vue-flow__edge-text",
        y: t.value.height / 2,
        dy: "0.3em",
        style: r.labelStyle
      }), [
        Ye(r.$slots, "default", {}, () => [
          typeof r.label != "string" ? (b(), ue(kn(r.label), { key: 0 })) : (b(), C(de, { key: 1 }, [
            me(j(r.label), 1)
          ], 64))
        ])
      ], 16, CS)
    ], 8, xS));
  }
}), MS = ["id", "d", "marker-end", "marker-start"], TS = ["d", "stroke-width"], OS = {
  name: "BaseEdge",
  inheritAttrs: !1,
  compatConfig: { MODE: 3 }
}, yi = /* @__PURE__ */ Ce({
  ...OS,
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
    const n = G(null), i = G(null), o = G(null), r = Rl();
    return t({
      pathEl: n,
      interactionEl: i,
      labelEl: o
    }), (s, a) => (b(), C(de, null, [
      v("path", Ho(p(r), {
        id: s.id,
        ref_key: "pathEl",
        ref: n,
        d: s.path,
        class: "vue-flow__edge-path",
        "marker-end": s.markerEnd,
        "marker-start": s.markerStart
      }), null, 16, MS),
      s.interactionWidth ? (b(), C("path", {
        key: 0,
        ref_key: "interactionEl",
        ref: i,
        fill: "none",
        d: s.path,
        "stroke-width": s.interactionWidth,
        "stroke-opacity": 0,
        class: "vue-flow__edge-interaction"
      }, null, 8, TS)) : Y("", !0),
      s.label && s.labelX && s.labelY ? (b(), ue(IS, {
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
function ls(e) {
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
  }), [f, h, w, k] = Oh({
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
    f,
    h,
    w,
    k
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
  }), [d, f, h, w] = Oh({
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
    f,
    h,
    w
  ];
}
const rd = {
  [Ee.Left]: { x: -1, y: 0 },
  [Ee.Right]: { x: 1, y: 0 },
  [Ee.Top]: { x: 0, y: -1 },
  [Ee.Bottom]: { x: 0, y: 1 }
};
function AS({
  source: e,
  sourcePosition: t = Ee.Bottom,
  target: n
}) {
  return t === Ee.Left || t === Ee.Right ? e.x < n.x ? { x: 1, y: 0 } : { x: -1, y: 0 } : e.y < n.y ? { x: 0, y: 1 } : { x: 0, y: -1 };
}
function sd(e, t) {
  return Math.sqrt((t.x - e.x) ** 2 + (t.y - e.y) ** 2);
}
function RS({
  source: e,
  sourcePosition: t = Ee.Bottom,
  target: n,
  targetPosition: i = Ee.Top,
  center: o,
  offset: r
}) {
  const s = rd[t], a = rd[i], l = { x: e.x + s.x * r, y: e.y + s.y * r }, c = { x: n.x + a.x * r, y: n.y + a.y * r }, u = AS({
    source: l,
    sourcePosition: t,
    target: c
  }), d = u.x !== 0 ? "x" : "y", f = u[d];
  let h, w, k;
  const g = { x: 0, y: 0 }, E = { x: 0, y: 0 }, [x, $, m, M] = Th({
    sourceX: e.x,
    sourceY: e.y,
    targetX: n.x,
    targetY: n.y
  });
  if (s[d] * a[d] === -1) {
    w = o.x ?? x, k = o.y ?? $;
    const P = [
      { x: w, y: l.y },
      { x: w, y: c.y }
    ], N = [
      { x: l.x, y: k },
      { x: c.x, y: k }
    ];
    s[d] === f ? h = d === "x" ? P : N : h = d === "x" ? N : P;
  } else {
    const P = [{ x: l.x, y: c.y }], N = [{ x: c.x, y: l.y }];
    if (d === "x" ? h = s.x === f ? N : P : h = s.y === f ? P : N, t === i) {
      const J = Math.abs(e[d] - n[d]);
      if (J <= r) {
        const _ = Math.min(r - 1, r - J);
        s[d] === f ? g[d] = (l[d] > e[d] ? -1 : 1) * _ : E[d] = (c[d] > n[d] ? -1 : 1) * _;
      }
    }
    if (t !== i) {
      const J = d === "x" ? "y" : "x", _ = s[d] === a[J], I = l[J] > c[J], S = l[J] < c[J];
      (s[d] === 1 && (!_ && I || _ && S) || s[d] !== 1 && (!_ && S || _ && I)) && (h = d === "x" ? P : N);
    }
    const R = { x: l.x + g.x, y: l.y + g.y }, A = { x: c.x + E.x, y: c.y + E.y }, z = Math.max(Math.abs(R.x - h[0].x), Math.abs(A.x - h[0].x)), O = Math.max(Math.abs(R.y - h[0].y), Math.abs(A.y - h[0].y));
    z >= O ? (w = (R.x + A.x) / 2, k = h[0].y) : (w = h[0].x, k = (R.y + A.y) / 2);
  }
  return [[
    e,
    { x: l.x + g.x, y: l.y + g.y },
    ...h,
    { x: c.x + E.x, y: c.y + E.y },
    n
  ], w, k, m, M];
}
function DS(e, t, n, i) {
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
function hl(e) {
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
  } = e, [d, f, h, w, k] = RS({
    source: { x: t, y: n },
    sourcePosition: i,
    target: { x: o, y: r },
    targetPosition: s,
    center: { x: l, y: c },
    offset: u
  });
  return [d.reduce((E, x, $) => {
    let m;
    return $ > 0 && $ < d.length - 1 ? m = DS(d[$ - 1], x, d[$ + 1], a) : m = `${$ === 0 ? "M" : "L"}${x.x} ${x.y}`, E += m, E;
  }, ""), f, h, w, k];
}
function PS(e) {
  const { sourceX: t, sourceY: n, targetX: i, targetY: o } = e, [r, s, a, l] = Th({
    sourceX: t,
    sourceY: n,
    targetX: i,
    targetY: o
  });
  return [`M ${t},${n}L ${i},${o}`, r, s, a, l];
}
const LS = Ce({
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
      const [n, i, o] = PS(e);
      return We(yi, {
        path: n,
        labelX: i,
        labelY: o,
        ...t,
        ...e
      });
    };
  }
}), BS = LS, VS = Ce({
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
      const [n, i, o] = hl({
        ...e,
        sourcePosition: e.sourcePosition ?? Ee.Bottom,
        targetPosition: e.targetPosition ?? Ee.Top
      });
      return We(yi, {
        path: n,
        labelX: i,
        labelY: o,
        ...t,
        ...e
      });
    };
  }
}), Rh = VS, FS = Ce({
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
    return () => We(Rh, { ...e, ...t, borderRadius: 0 });
  }
}), zS = FS, HS = Ce({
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
      const [n, i, o] = ls({
        ...e,
        sourcePosition: e.sourcePosition ?? Ee.Bottom,
        targetPosition: e.targetPosition ?? Ee.Top
      });
      return We(yi, {
        path: n,
        labelX: i,
        labelY: o,
        ...t,
        ...e
      });
    };
  }
}), US = HS, qS = Ce({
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
      return We(yi, {
        path: n,
        labelX: i,
        labelY: o,
        ...t,
        ...e
      });
    };
  }
}), WS = qS, jS = {
  input: ES,
  default: _S,
  output: $S
}, GS = {
  default: US,
  straight: BS,
  step: zS,
  smoothstep: Rh,
  simplebezier: WS
};
function YS(e, t, n) {
  const i = W(() => (k) => t.value.get(k)), o = W(() => (k) => n.value.get(k)), r = W(() => {
    const k = {
      ...GS,
      ...e.edgeTypes
    }, g = Object.keys(k);
    for (const E of e.edges)
      E.type && !g.includes(E.type) && (k[E.type] = E.type);
    return k;
  }), s = W(() => {
    const k = {
      ...jS,
      ...e.nodeTypes
    }, g = Object.keys(k);
    for (const E of e.nodes)
      E.type && !g.includes(E.type) && (k[E.type] = E.type);
    return k;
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
      const k = [];
      for (const g of e.edges) {
        const E = t.value.get(g.source), x = t.value.get(g.target);
        Wx({
          sourcePos: E.computedPosition || { x: 0, y: 0 },
          targetPos: x.computedPosition || { x: 0, y: 0 },
          sourceWidth: E.dimensions.width,
          sourceHeight: E.dimensions.height,
          targetWidth: x.dimensions.width,
          targetHeight: x.dimensions.height,
          width: e.dimensions.width,
          height: e.dimensions.height,
          viewport: e.viewport
        }) && k.push(g);
      }
      return k;
    }
    return e.edges;
  }), c = W(() => [...a.value, ...l.value]), u = W(() => {
    const k = [];
    for (const g of e.nodes)
      g.selected && k.push(g);
    return k;
  }), d = W(() => {
    const k = [];
    for (const g of e.edges)
      g.selected && k.push(g);
    return k;
  }), f = W(() => [
    ...u.value,
    ...d.value
  ]), h = W(() => {
    const k = [];
    for (const g of e.nodes)
      g.dimensions.width && g.dimensions.height && g.handleBounds !== void 0 && k.push(g);
    return k;
  }), w = W(
    () => a.value.length > 0 && h.value.length === a.value.length
  );
  return {
    getNode: i,
    getEdge: o,
    getElements: c,
    getEdgeTypes: r,
    getNodeTypes: s,
    getEdges: l,
    getNodes: a,
    getSelectedElements: f,
    getSelectedNodes: u,
    getSelectedEdges: d,
    getNodesInitialized: h,
    areNodesInitialized: w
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
    const i = Mh(), o = Dl(i), r = {};
    for (const [f, h] of Object.entries(o.hooks)) {
      const w = `on${f.charAt(0).toUpperCase() + f.slice(1)}`;
      r[w] = h.on;
    }
    const s = {};
    for (const [f, h] of Object.entries(o.hooks))
      s[f] = h.trigger;
    const a = W(() => {
      const f = /* @__PURE__ */ new Map();
      for (const h of o.nodes)
        f.set(h.id, h);
      return f;
    }), l = W(() => {
      const f = /* @__PURE__ */ new Map();
      for (const h of o.edges)
        f.set(h.id, h);
      return f;
    }), c = YS(o, a, l), u = wS(o, a, l);
    u.setState({ ...o, ...n });
    const d = {
      ...r,
      ...c,
      ...u,
      ...zk(o),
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
        (d, f, h) => {
          const w = (g) => {
            c.applyNodeChanges(g);
          }, k = (g) => {
            c.applyEdgeChanges(g);
          };
          d ? (c.onNodesChange(w), c.onEdgesChange(k)) : (c.hooks.value.nodesChange.off(w), c.hooks.value.edgesChange.off(k)), h(() => {
            c.hooks.value.nodesChange.off(w), c.hooks.value.edgesChange.off(k);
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
function XS(e) {
  const { emits: t, dimensions: n } = Ue();
  let i;
  je(() => {
    const o = () => {
      var r, s;
      if (!e.value || !(((s = (r = e.value).checkVisibility) == null ? void 0 : s.call(r)) ?? !0))
        return;
      const a = ns(e.value);
      (a.width === 0 || a.height === 0) && t.error(new st(ot.MISSING_VIEWPORT_DIMENSIONS)), n.value = { width: a.width || 500, height: a.height || 500 };
    };
    o(), window.addEventListener("resize", o), e.value && (i = new ResizeObserver(() => o()), i.observe(e.value)), rt(() => {
      window.removeEventListener("resize", o), i && e.value && i.unobserve(e.value);
    });
  });
}
const KS = {
  name: "UserSelection",
  compatConfig: { MODE: 3 }
}, ZS = /* @__PURE__ */ Ce({
  ...KS,
  props: {
    userSelectionRect: {}
  },
  setup(e) {
    return (t, n) => (b(), C("div", {
      class: "vue-flow__selection vue-flow__container",
      style: Ge({
        width: `${t.userSelectionRect.width}px`,
        height: `${t.userSelectionRect.height}px`,
        transform: `translate(${t.userSelectionRect.x}px, ${t.userSelectionRect.y}px)`
      })
    }, null, 4));
  }
}), JS = ["tabIndex"], QS = {
  name: "NodesSelection",
  compatConfig: { MODE: 3 }
}, eC = /* @__PURE__ */ Ce({
  ...QS,
  setup(e) {
    const { emits: t, viewport: n, getSelectedNodes: i, noPanClassName: o, disableKeyboardA11y: r, userSelectionActive: s } = Ue(), a = Ih(), l = G(null), c = xh({
      el: l,
      onStart(w) {
        t.selectionDragStart(w), t.nodeDragStart(w);
      },
      onDrag(w) {
        t.selectionDrag(w), t.nodeDrag(w);
      },
      onStop(w) {
        t.selectionDragStop(w), t.nodeDragStop(w);
      }
    });
    je(() => {
      var w;
      r.value || (w = l.value) == null || w.focus({ preventScroll: !0 });
    });
    const u = W(() => ou(i.value)), d = W(() => ({
      width: `${u.value.width}px`,
      height: `${u.value.height}px`,
      top: `${u.value.y}px`,
      left: `${u.value.x}px`
    }));
    function f(w) {
      t.selectionContextMenu({ event: w, nodes: i.value });
    }
    function h(w) {
      r.value || oo[w.key] && (w.preventDefault(), a(
        {
          x: oo[w.key].x,
          y: oo[w.key].y
        },
        w.shiftKey
      ));
    }
    return (w, k) => !p(s) && u.value.width && u.value.height ? (b(), C("div", {
      key: 0,
      class: _e(["vue-flow__nodesselection vue-flow__container", p(o)]),
      style: Ge({ transform: `translate(${p(n).x}px,${p(n).y}px) scale(${p(n).zoom})` })
    }, [
      v("div", {
        ref_key: "el",
        ref: l,
        class: _e([{ dragging: p(c) }, "vue-flow__nodesselection-rect"]),
        style: Ge(d.value),
        tabIndex: p(r) ? void 0 : -1,
        onContextmenu: f,
        onKeydown: h
      }, null, 46, JS)
    ], 6)) : Y("", !0);
  }
});
function tC(e, t) {
  return {
    x: e.clientX - t.left,
    y: e.clientY - t.top
  };
}
const nC = {
  name: "Pane",
  compatConfig: { MODE: 3 }
}, oC = /* @__PURE__ */ Ce({
  ...nC,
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
      removeNodes: f,
      removeEdges: h,
      selectionMode: w,
      deleteKeyCode: k,
      multiSelectionKeyCode: g,
      multiSelectionActive: E,
      edgeLookup: x,
      nodeLookup: $,
      connectionLookup: m,
      defaultEdgeOptions: M,
      connectionStartHandle: y,
      panOnDrag: P
    } = Ue(), N = vt(null), R = vt(/* @__PURE__ */ new Set()), A = vt(/* @__PURE__ */ new Set()), z = vt(null), O = De(() => l.value && (e.isSelecting || r.value)), J = De(() => y.value !== null);
    let _ = !1, I = !1;
    const S = Fo(k, { actInsideInputWithModifier: !1 }), D = Fo(g);
    Ne(S, (ne) => {
      ne && (f(d.value), h(u.value), c.value = !1);
    }), Ne(D, (ne) => {
      E.value = ne;
    });
    function L(ne, ee) {
      return (X) => {
        X.target === ee && ne?.(X);
      };
    }
    function U(ne) {
      if (_ || J.value) {
        _ = !1;
        return;
      }
      o.paneClick(ne), s(), c.value = !1;
    }
    function te(ne) {
      var ee;
      if (Array.isArray(P.value) && ((ee = P.value) != null && ee.includes(2))) {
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
      if (z.value = ((ee = t.value) == null ? void 0 : ee.getBoundingClientRect()) ?? null, !l.value || !e.isSelecting || ne.button !== 0 || ne.target !== N.value || !z.value)
        return;
      (q = (X = ne.target) == null ? void 0 : X.setPointerCapture) == null || q.call(X, ne.pointerId);
      const { x: ce, y: be } = tC(ne, z.value);
      I = !0, _ = !1, s(), a.value = {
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
      _ = !0;
      const { x: X, y: q } = Ft(ne, z.value), { startX: ce = 0, startY: be = 0 } = a.value, Ae = {
        startX: ce,
        startY: be,
        x: X < ce ? X : ce,
        y: q < be ? q : be,
        width: Math.abs(X - ce),
        height: Math.abs(q - be)
      }, we = R.value, xe = A.value;
      R.value = new Set(
        mh(n.value, Ae, i.value, w.value === nu.Partial, !0).map(
          (F) => F.id
        )
      ), A.value = /* @__PURE__ */ new Set();
      const B = ((ee = M.value) == null ? void 0 : ee.selectable) ?? !0;
      for (const F of R.value) {
        const T = m.value.get(F);
        if (T)
          for (const { edgeId: H } of T.values()) {
            const K = x.value.get(H);
            K && (K.selectable ?? B) && A.value.add(H);
          }
      }
      if (!td(we, R.value)) {
        const F = wn($.value, R.value, !0);
        o.nodesChange(F);
      }
      if (!td(xe, A.value)) {
        const F = wn(x.value, A.value);
        o.edgesChange(F);
      }
      a.value = Ae, r.value = !0, c.value = !1;
    }
    function ie(ne) {
      var ee;
      ne.button !== 0 || !I || ((ee = ne.target) == null || ee.releasePointerCapture(ne.pointerId), !r.value && a.value && ne.target === N.value && U(ne), r.value = !1, a.value = null, c.value = R.value.size > 0, o.selectionEnd(ne), e.selectionKeyPressed && (_ = !1), I = !1);
    }
    return (ne, ee) => (b(), C("div", {
      ref_key: "container",
      ref: N,
      class: _e(["vue-flow__pane vue-flow__container", { selection: ne.isSelecting }]),
      onClick: ee[0] || (ee[0] = (X) => O.value ? void 0 : L(U, N.value)(X)),
      onContextmenu: ee[1] || (ee[1] = (X) => L(te, N.value)(X)),
      onWheelPassive: ee[2] || (ee[2] = (X) => L(Q, N.value)(X)),
      onPointerenter: ee[3] || (ee[3] = (X) => O.value ? void 0 : p(o).paneMouseEnter(X)),
      onPointerdown: ee[4] || (ee[4] = (X) => O.value ? le(X) : p(o).paneMouseMove(X)),
      onPointermove: ee[5] || (ee[5] = (X) => O.value ? Z(X) : p(o).paneMouseMove(X)),
      onPointerup: ee[6] || (ee[6] = (X) => O.value ? ie(X) : void 0),
      onPointerleave: ee[7] || (ee[7] = (X) => p(o).paneMouseLeave(X))
    }, [
      Ye(ne.$slots, "default"),
      p(r) && p(a) ? (b(), ue(ZS, {
        key: 0,
        "user-selection-rect": p(a)
      }, null, 8, ["user-selection-rect"])) : Y("", !0),
      p(c) && p(d).length ? (b(), ue(eC, { key: 1 })) : Y("", !0)
    ], 34));
  }
}), iC = {
  name: "Transform",
  compatConfig: { MODE: 3 }
}, rC = /* @__PURE__ */ Ce({
  ...iC,
  setup(e) {
    const { viewport: t, fitViewOnInit: n, fitViewOnInitDone: i } = Ue(), o = W(() => n.value ? !i.value : !1), r = W(() => `translate(${t.value.x}px,${t.value.y}px) scale(${t.value.zoom})`);
    return (s, a) => (b(), C("div", {
      class: "vue-flow__transformationpane vue-flow__container",
      style: Ge({ transform: r.value, opacity: o.value ? 0 : void 0 })
    }, [
      Ye(s.$slots, "default")
    ], 4));
  }
}), sC = {
  name: "Viewport",
  compatConfig: { MODE: 3 }
}, aC = /* @__PURE__ */ Ce({
  ...sC,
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
      zoomOnDoubleClick: f,
      zoomOnPinch: h,
      zoomOnScroll: w,
      preventScrolling: k,
      noWheelClassName: g,
      noPanClassName: E,
      emits: x,
      connectionStartHandle: $,
      userSelectionActive: m,
      paneDragging: M,
      d3Zoom: y,
      d3Selection: P,
      d3ZoomHandler: N,
      viewport: R,
      viewportRef: A,
      paneClickDistance: z
    } = Ue();
    XS(A);
    const O = vt(!1), J = vt(!1);
    let _ = null, I = !1, S = 0, D = {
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
      if (!A.value) {
        mi("Viewport element is missing");
        return;
      }
      const be = A.value, Ae = be.getBoundingClientRect(), we = xx().clickDistance(z.value).scaleExtent([t.value, n.value]).translateExtent(o.value), xe = Ct(be).call(we), B = xe.on("wheel.zoom"), F = uo.translate(i.value.x ?? 0, i.value.y ?? 0).scale(un(i.value.zoom ?? 1, t.value, n.value)), T = [
        [0, 0],
        [Ae.width, Ae.height]
      ], H = we.constrain()(F, T, o.value);
      we.transform(xe, H), we.wheelDelta(dl), y.value = we, P.value = xe, N.value = B, R.value = { x: H.x, y: H.y, zoom: H.k }, we.on("start", (K) => {
        var pe;
        if (!K.sourceEvent)
          return null;
        S = K.sourceEvent.button, O.value = !0;
        const $e = q(K.transform);
        ((pe = K.sourceEvent) == null ? void 0 : pe.type) === "mousedown" && (M.value = !0), D = $e, x.viewportChangeStart($e), x.moveStart({ event: K, flowTransform: $e });
      }), we.on("end", (K) => {
        if (!K.sourceEvent)
          return null;
        if (O.value = !1, M.value = !1, ee(Q.value, S ?? 0) && !I && x.paneContextMenu(K.sourceEvent), I = !1, X(D, K.transform)) {
          const pe = q(K.transform);
          D = pe, x.viewportChangeEnd(pe), x.moveEnd({ event: K, flowTransform: pe });
        }
      }), we.filter((K) => {
        var pe;
        const $e = te.value || w.value, Ie = h.value && K.ctrlKey, ke = K.button, Te = K.type === "wheel";
        if (ke === 1 && K.type === "mousedown" && (ce(K, "vue-flow__node") || ce(K, "vue-flow__edge")))
          return !0;
        if (!Q.value && !$e && !le.value && !f.value && !h.value || m.value || ne.value && !Te || !f.value && K.type === "dblclick" || ce(K, g.value) && Te || ce(K, E.value) && (!Te || le.value && Te && !te.value) || !h.value && K.ctrlKey && Te || !$e && !le.value && !Ie && Te)
          return !1;
        if (!h && K.type === "touchstart" && ((pe = K.touches) == null ? void 0 : pe.length) > 1)
          return K.preventDefault(), !1;
        if (!Q.value && (K.type === "mousedown" || K.type === "touchstart") || Z.value && Array.isArray(d.value) && d.value.includes(0) && ke === 0 || Array.isArray(d.value) && !d.value.includes(ke) && (K.type === "mousedown" || K.type === "touchstart"))
          return !1;
        const Pe = Array.isArray(d.value) && d.value.includes(ke) || s.value === !0 && Array.isArray(d.value) && !d.value.includes(0) || !ke || ke <= 1;
        return (!K.ctrlKey || L.value || Te) && Pe;
      }), Ne(
        [m, Q],
        () => {
          m.value && !O.value ? we.on("zoom", null) : m.value || we.on("zoom", (K) => {
            R.value = { x: K.transform.x, y: K.transform.y, zoom: K.transform.k };
            const pe = q(K.transform);
            I = ee(Q.value, S ?? 0), x.viewportChange(pe), x.move({ event: K, flowTransform: pe });
          });
        },
        { immediate: !0 }
      ), Ne(
        [m, le, c, te, h, k, g],
        () => {
          le.value && !te.value && !m.value ? xe.on(
            "wheel.zoom",
            (K) => {
              if (ce(K, g.value))
                return !1;
              const pe = te.value || w.value, $e = h.value && K.ctrlKey;
              if (!(!k.value || le.value || pe || $e))
                return !1;
              K.preventDefault(), K.stopImmediatePropagation();
              const ke = xe.property("__zoom").k || 1, Te = ii();
              if (!L.value && K.ctrlKey && h.value && Te) {
                const go = Pt(K), jn = dl(K), Sn = ke * 2 ** jn;
                we.scaleTo(xe, Sn, go, K);
                return;
              }
              const Pe = K.deltaMode === 1 ? 20 : 1;
              let Ve = c.value === Vo.Vertical ? 0 : K.deltaX * Pe, lt = c.value === Vo.Horizontal ? 0 : K.deltaY * Pe;
              !Te && K.shiftKey && c.value !== Vo.Vertical && !Ve && lt && (Ve = lt, lt = 0), we.translateBy(
                xe,
                -(Ve / ke) * u.value,
                -(lt / ke) * u.value
              );
              const ft = q(xe.property("__zoom"));
              _ && clearTimeout(_), J.value ? (x.move({ event: K, flowTransform: ft }), x.viewportChange(ft), _ = setTimeout(() => {
                x.moveEnd({ event: K, flowTransform: ft }), x.viewportChangeEnd(ft), J.value = !1;
              }, 150)) : (J.value = !0, x.moveStart({ event: K, flowTransform: ft }), x.viewportChangeStart(ft));
            },
            { passive: !1 }
          ) : typeof B < "u" && xe.on(
            "wheel.zoom",
            function(K, pe) {
              const $e = !k.value && K.type === "wheel" && !K.ctrlKey, Ie = te.value || w.value, ke = h.value && K.ctrlKey;
              if (!Ie && !l.value && !ke && K.type === "wheel" || $e || ce(K, g.value))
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
    return (be, Ae) => (b(), C("div", {
      ref_key: "viewportRef",
      ref: A,
      class: "vue-flow__viewport vue-flow__container"
    }, [
      V(oC, {
        "is-selecting": ie.value,
        "selection-key-pressed": p(U),
        class: _e({
          connecting: ne.value,
          dragging: p(M),
          draggable: p(d) === !0 || Array.isArray(p(d)) && p(d).includes(0)
        })
      }, {
        default: ae(() => [
          V(rC, null, {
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
}), lC = ["id"], uC = ["id"], cC = ["id"], dC = {
  name: "A11yDescriptions",
  compatConfig: { MODE: 3 }
}, fC = /* @__PURE__ */ Ce({
  ...dC,
  setup(e) {
    const { id: t, disableKeyboardA11y: n, ariaLiveMessage: i } = Ue();
    return (o, r) => (b(), C(de, null, [
      v("div", {
        id: `${p(lh)}-${p(t)}`,
        style: { display: "none" }
      }, " Press enter or space to select a node. " + j(p(n) ? "" : "You can then use the arrow keys to move the node around.") + " You can then use the arrow keys to move the node around, press delete to remove it and press escape to cancel. ", 9, lC),
      v("div", {
        id: `${p(uh)}-${p(t)}`,
        style: { display: "none" }
      }, " Press enter or space to select an edge. You can then press delete to remove it or press escape to cancel. ", 8, uC),
      p(n) ? Y("", !0) : (b(), C("div", {
        key: 0,
        id: `${p(Tx)}-${p(t)}`,
        "aria-live": "assertive",
        "aria-atomic": "true",
        style: { position: "absolute", width: "1px", height: "1px", margin: "-1px", border: "0", padding: "0", overflow: "hidden", clip: "rect(0px, 0px, 0px, 0px)", "clip-path": "inset(100%)" }
      }, j(p(i)), 9, cC))
    ], 64));
  }
});
function pC() {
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
function hC(e, t, n) {
  return n === Ee.Left ? e - t : n === Ee.Right ? e + t : e;
}
function vC(e, t, n) {
  return n === Ee.Top ? e - t : n === Ee.Bottom ? e + t : e;
}
const au = function({
  radius: e = 10,
  centerX: t = 0,
  centerY: n = 0,
  position: i = Ee.Top,
  type: o
}) {
  return We("circle", {
    class: `vue-flow__edgeupdater vue-flow__edgeupdater-${o}`,
    cx: hC(t, e, i),
    cy: vC(n, e, i),
    r: e,
    stroke: "transparent",
    fill: "transparent"
  });
};
au.props = ["radius", "centerX", "centerY", "position", "type"];
au.compatConfig = { MODE: 3 };
const ad = au, gC = Ce({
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
      isValidConnection: f,
      multiSelectionActive: h,
      disableKeyboardA11y: w,
      elementsSelectable: k,
      edgesUpdatable: g,
      edgesFocusable: E,
      hooks: x
    } = Ue(), $ = W(() => u(e.id)), { emit: m, on: M } = aS($.value, r), y = Tt(is), P = Wn(), N = G(!1), R = G(!1), A = G(""), z = G(null), O = G("source"), J = G(null), _ = De(
      () => typeof $.value.selectable > "u" ? k.value : $.value.selectable
    ), I = De(() => typeof $.value.updatable > "u" ? g.value : $.value.updatable), S = De(() => typeof $.value.focusable > "u" ? E.value : $.value.focusable);
    an(iS, e.id), an(rS, J);
    const D = W(() => $.value.class instanceof Function ? $.value.class($.value) : $.value.class), L = W(() => $.value.style instanceof Function ? $.value.style($.value) : $.value.style), U = W(() => {
      const F = $.value.type || "default", T = y?.[`edge-${F}`];
      if (T)
        return T;
      let H = $.value.template ?? l.value[F];
      if (typeof H == "string" && P) {
        const K = Object.keys(P.appContext.components);
        K && K.includes(F) && (H = ip(F, !1));
      }
      return H && typeof H != "string" ? H : (r.error(new st(ot.EDGE_TYPE_MISSING, H)), !1);
    }), { handlePointerDown: te } = Ch({
      nodeId: A,
      handleId: z,
      type: O,
      isValidConnection: f,
      edgeUpdaterType: O,
      onEdgeUpdate: Z,
      onEdgeUpdateEnd: ie
    });
    return () => {
      const F = d($.value.source), T = d($.value.target), H = "pathOptions" in $.value ? $.value.pathOptions : {};
      if (!F && !T)
        return r.error(new st(ot.EDGE_SOURCE_TARGET_MISSING, $.value.id, $.value.source, $.value.target)), null;
      if (!F)
        return r.error(new st(ot.EDGE_SOURCE_MISSING, $.value.id, $.value.source)), null;
      if (!T)
        return r.error(new st(ot.EDGE_TARGET_MISSING, $.value.id, $.value.target)), null;
      if (!$.value || $.value.hidden || F.hidden || T.hidden)
        return null;
      let K;
      i.value === En.Strict ? K = F.handleBounds.source : K = [...F.handleBounds.source || [], ...F.handleBounds.target || []];
      const pe = Xc(K, $.value.sourceHandle);
      let $e;
      i.value === En.Strict ? $e = T.handleBounds.target : $e = [...T.handleBounds.target || [], ...T.handleBounds.source || []];
      const Ie = Xc($e, $.value.targetHandle), ke = pe?.position || Ee.Bottom, Te = Ie?.position || Ee.Top, { x: Pe, y: Ve } = co(F, pe, ke), { x: lt, y: ft } = co(T, Ie, Te);
      return $.value.sourceX = Pe, $.value.sourceY = Ve, $.value.targetX = lt, $.value.targetY = ft, We(
        "g",
        {
          ref: J,
          key: e.id,
          "data-id": e.id,
          class: [
            "vue-flow__edge",
            `vue-flow__edge-${U.value === !1 ? "default" : $.value.type || "default"}`,
            a.value,
            D.value,
            {
              updating: N.value,
              selected: $.value.selected,
              animated: $.value.animated,
              inactive: !_.value && !x.value.edgeClick.hasListeners()
            }
          ],
          tabIndex: S.value ? 0 : void 0,
          "aria-label": $.value.ariaLabel === null ? void 0 : $.value.ariaLabel ?? `Edge from ${$.value.source} to ${$.value.target}`,
          "aria-describedby": S.value ? `${uh}-${t}` : void 0,
          "aria-roledescription": "edge",
          role: S.value ? "group" : "img",
          ...$.value.domAttributes,
          onClick: ee,
          onContextmenu: X,
          onDblclick: q,
          onMouseenter: ce,
          onMousemove: be,
          onMouseleave: Ae,
          onKeyDown: S.value ? B : void 0
        },
        [
          R.value ? null : We(U.value === !1 ? l.value.default : U.value, {
            id: e.id,
            sourceNode: F,
            targetNode: T,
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
            events: { ...$.value.events, ...M },
            style: L.value,
            markerStart: `url('#${oi($.value.markerStart, t)}')`,
            markerEnd: `url('#${oi($.value.markerEnd, t)}')`,
            sourcePosition: ke,
            targetPosition: Te,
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
              We(
                "g",
                {
                  onMousedown: we,
                  onMouseenter: Q,
                  onMouseout: le
                },
                We(ad, {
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
              We(
                "g",
                {
                  onMousedown: xe,
                  onMouseenter: Q,
                  onMouseout: le
                },
                We(ad, {
                  position: Te,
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
      N.value = !0;
    }
    function le() {
      N.value = !1;
    }
    function Z(F, T) {
      m.update({ event: F, edge: $.value, connection: T });
    }
    function ie(F) {
      m.updateEnd({ event: F, edge: $.value }), R.value = !1;
    }
    function ne(F, T) {
      F.button === 0 && (R.value = !0, A.value = T ? $.value.target : $.value.source, z.value = (T ? $.value.targetHandle : $.value.sourceHandle) ?? null, O.value = T ? "target" : "source", m.updateStart({ event: F, edge: $.value }), te(F));
    }
    function ee(F) {
      var T;
      const H = { event: F, edge: $.value };
      _.value && (s.value = !1, $.value.selected && h.value ? (c([$.value]), (T = J.value) == null || T.blur()) : n([$.value])), m.click(H);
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
      var T;
      !w.value && ch.includes(F.key) && _.value && (F.key === "Escape" ? ((T = J.value) == null || T.blur(), c([u(e.id)])) : n([u(e.id)]));
    }
  }
}), mC = gC, yC = Ce({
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
    } = Ue(), f = (e = Tt(is)) == null ? void 0 : e["connection-line"], h = W(() => {
      var x;
      return d((x = i.value) == null ? void 0 : x.nodeId);
    }), w = W(() => {
      var x;
      return d((x = o.value) == null ? void 0 : x.nodeId) ?? null;
    }), k = W(() => ({
      x: (r.value.x - u.value.x) / u.value.zoom,
      y: (r.value.y - u.value.y) / u.value.zoom
    })), g = W(
      () => l.value.markerStart ? `url(#${oi(l.value.markerStart, t)})` : ""
    ), E = W(
      () => l.value.markerEnd ? `url(#${oi(l.value.markerEnd, t)})` : ""
    );
    return () => {
      var x, $, m;
      if (!h.value || !i.value)
        return null;
      const M = i.value.id, y = i.value.type, P = h.value.handleBounds;
      let N = P?.[y] ?? [];
      if (n.value === En.Loose) {
        const L = P?.[y === "source" ? "target" : "source"] ?? [];
        N = [...N, ...L];
      }
      if (!N)
        return null;
      const R = (M ? N.find((L) => L.id === M) : N[0]) ?? null, A = R?.position ?? Ee.Top, { x: z, y: O } = co(h.value, R, A);
      let J = null;
      w.value && (n.value === En.Strict ? J = ((x = w.value.handleBounds[y === "source" ? "target" : "source"]) == null ? void 0 : x.find(
        (L) => {
          var U;
          return L.id === ((U = o.value) == null ? void 0 : U.id);
        }
      )) || null : J = (($ = [...w.value.handleBounds.source ?? [], ...w.value.handleBounds.target ?? []]) == null ? void 0 : $.find(
        (L) => {
          var U;
          return L.id === ((U = o.value) == null ? void 0 : U.id);
        }
      )) || null);
      const _ = ((m = o.value) == null ? void 0 : m.position) ?? (A ? fl[A] : null);
      if (!A || !_)
        return null;
      const I = s.value ?? l.value.type ?? Tn.Bezier;
      let S = "";
      const D = {
        sourceX: z,
        sourceY: O,
        sourcePosition: A,
        targetX: k.value.x,
        targetY: k.value.y,
        targetPosition: _
      };
      return I === Tn.Bezier ? [S] = ls(D) : I === Tn.Step ? [S] = hl({
        ...D,
        borderRadius: 0
      }) : I === Tn.SmoothStep ? [S] = hl(D) : I === Tn.SimpleBezier ? [S] = Ah(D) : S = `M${z},${O} ${k.value.x},${k.value.y}`, We(
        "svg",
        { class: "vue-flow__edges vue-flow__connectionline vue-flow__container" },
        We(
          "g",
          { class: "vue-flow__connection" },
          f ? We(f, {
            sourceX: z,
            sourceY: O,
            sourcePosition: A,
            targetX: k.value.x,
            targetY: k.value.y,
            targetPosition: _,
            sourceNode: h.value,
            sourceHandle: R,
            targetNode: w.value,
            targetHandle: J,
            markerEnd: E.value,
            markerStart: g.value,
            connectionStatus: c.value
          }) : We("path", {
            d: S,
            class: [l.value.class, c.value, "vue-flow__connection-path"],
            style: {
              ...a.value,
              ...l.value.style
            },
            "marker-end": E.value,
            "marker-start": g.value
          })
        )
      );
    };
  }
}), wC = yC, bC = ["id", "markerWidth", "markerHeight", "markerUnits", "orient"], kC = {
  name: "MarkerType",
  compatConfig: { MODE: 3 }
}, _C = /* @__PURE__ */ Ce({
  ...kC,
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
    return (t, n) => (b(), C("marker", {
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
      t.type === p(Cr).ArrowClosed ? (b(), C("polyline", {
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
      t.type === p(Cr).Arrow ? (b(), C("polyline", {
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
    ], 8, bC));
  }
}), $C = {
  class: "vue-flow__marker vue-flow__container",
  "aria-hidden": "true"
}, EC = {
  name: "MarkerDefinitions",
  compatConfig: { MODE: 3 }
}, xC = /* @__PURE__ */ Ce({
  ...EC,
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
    return (s, a) => (b(), C("svg", $C, [
      v("defs", null, [
        (b(!0), C(de, null, Me(r.value, (l) => (b(), ue(_C, {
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
}), SC = {
  name: "Edges",
  compatConfig: { MODE: 3 }
}, CC = /* @__PURE__ */ Ce({
  ...SC,
  setup(e) {
    const { findNode: t, getEdges: n, elevateEdgesOnSelect: i } = Ue();
    return (o, r) => (b(), C(de, null, [
      V(xC),
      (b(!0), C(de, null, Me(p(n), (s) => (b(), C("svg", {
        key: s.id,
        class: "vue-flow__edges vue-flow__container",
        style: Ge({ zIndex: p(jx)(s, p(t), p(i)) })
      }, [
        V(p(mC), {
          id: s.id
        }, null, 8, ["id"])
      ], 4))), 128)),
      V(p(wC))
    ], 64));
  }
}), NC = Ce({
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
      nodeExtent: f,
      elevateNodesOnSelect: h,
      disableKeyboardA11y: w,
      ariaLiveMessage: k,
      snapToGrid: g,
      snapGrid: E,
      nodeDragThreshold: x,
      nodesDraggable: $,
      elementsSelectable: m,
      nodesConnectable: M,
      nodesFocusable: y,
      hooks: P
    } = Ue(), N = G(null);
    an(Eh, N), an(su, e.id);
    const R = Tt(is), A = Wn(), z = Ih(), { node: O, parentNode: J } = Nh(e.id), { emit: _, on: I } = cS(O, s), S = De(() => typeof O.draggable > "u" ? $.value : O.draggable), D = De(() => typeof O.selectable > "u" ? m.value : O.selectable), L = De(() => typeof O.connectable > "u" ? M.value : O.connectable), U = De(() => typeof O.focusable > "u" ? y.value : O.focusable), te = W(
      () => D.value || S.value || P.value.nodeClick.hasListeners() || P.value.nodeDoubleClick.hasListeners() || P.value.nodeMouseEnter.hasListeners() || P.value.nodeMouseMove.hasListeners() || P.value.nodeMouseLeave.hasListeners()
    ), Q = De(() => !!O.dimensions.width && !!O.dimensions.height), le = W(() => {
      const T = O.type || "default", H = R?.[`node-${T}`];
      if (H)
        return H;
      let K = O.template || d.value[T];
      if (typeof K == "string" && A) {
        const pe = Object.keys(A.appContext.components);
        pe && pe.includes(T) && (K = ip(T, !1));
      }
      return K && typeof K != "string" ? K : (s.error(new st(ot.NODE_TYPE_MISSING, K)), !1);
    }), Z = xh({
      id: e.id,
      el: N,
      disabled: () => !S.value,
      selectable: D,
      dragHandle: () => O.dragHandle,
      onStart(T) {
        _.dragStart(T);
      },
      onDrag(T) {
        _.drag(T);
      },
      onStop(T) {
        _.dragStop(T);
      },
      onClick(T) {
        B(T);
      }
    }), ie = W(() => O.class instanceof Function ? O.class(O) : O.class), ne = W(() => {
      const T = (O.style instanceof Function ? O.style(O) : O.style) || {}, H = O.width instanceof Function ? O.width(O) : O.width, K = O.height instanceof Function ? O.height(O) : O.height;
      return !T.width && H && (T.width = typeof H == "string" ? H : `${H}px`), !T.height && K && (T.height = typeof K == "string" ? K : `${K}px`), T;
    }), ee = De(() => Number(O.zIndex ?? ne.value.zIndex ?? 0));
    return u((T) => {
      (T.includes(e.id) || !T.length) && q();
    }), je(() => {
      Ne(
        () => O.hidden,
        (T = !1, H, K) => {
          !T && N.value && (e.resizeObserver.observe(N.value), K(() => {
            N.value && e.resizeObserver.unobserve(N.value);
          }));
        },
        { immediate: !0, flush: "post" }
      );
    }), Ne([() => O.type, () => O.sourcePosition, () => O.targetPosition], () => {
      ze(() => {
        c([{ id: e.id, nodeElement: N.value, forceUpdate: !0 }]);
      });
    }), Ne(
      [
        () => O.position.x,
        () => O.position.y,
        () => {
          var T;
          return (T = J.value) == null ? void 0 : T.computedPosition.x;
        },
        () => {
          var T;
          return (T = J.value) == null ? void 0 : T.computedPosition.y;
        },
        () => {
          var T;
          return (T = J.value) == null ? void 0 : T.computedPosition.z;
        },
        ee,
        () => O.selected,
        () => O.dimensions.height,
        () => O.dimensions.width,
        () => {
          var T;
          return (T = J.value) == null ? void 0 : T.dimensions.height;
        },
        () => {
          var T;
          return (T = J.value) == null ? void 0 : T.dimensions.width;
        }
      ],
      ([T, H, K, pe, $e, Ie]) => {
        const ke = {
          x: T,
          y: H,
          z: Ie + (h.value && O.selected ? 1e3 : 0)
        };
        typeof K < "u" && typeof pe < "u" ? O.computedPosition = Fx({ x: K, y: pe, z: $e }, ke) : O.computedPosition = ke;
      },
      { flush: "post", immediate: !0 }
    ), Ne([() => O.extent, f], ([T, H], [K, pe]) => {
      (T !== K || H !== pe) && X();
    }), O.extent === "parent" || typeof O.extent == "object" && "range" in O.extent && O.extent.range === "parent" ? tl(() => Q).toBe(!0).then(X) : X(), () => O.hidden ? null : We(
      "div",
      {
        ref: N,
        "data-id": O.id,
        class: [
          "vue-flow__node",
          `vue-flow__node-${le.value === !1 ? "default" : O.type || "default"}`,
          {
            [n.value]: S.value,
            dragging: Z?.value,
            draggable: S.value,
            selected: O.selected,
            selectable: D.value,
            parent: O.isParent
          },
          ie.value
        ],
        style: {
          visibility: Q.value ? "visible" : "hidden",
          zIndex: O.computedPosition.z ?? ee.value,
          transform: `translate(${O.computedPosition.x}px,${O.computedPosition.y}px)`,
          pointerEvents: te.value ? "all" : "none",
          ...ne.value
        },
        tabIndex: U.value ? 0 : void 0,
        role: U.value ? "group" : void 0,
        "aria-describedby": w.value ? void 0 : `${lh}-${t}`,
        "aria-label": O.ariaLabel,
        "aria-roledescription": "node",
        ...O.domAttributes,
        onMouseenter: ce,
        onMousemove: be,
        onMouseleave: Ae,
        onContextmenu: we,
        onClick: B,
        onDblclick: xe,
        onKeydown: F
      },
      [
        We(le.value === !1 ? d.value.default : le.value, {
          id: O.id,
          type: O.type,
          data: O.data,
          events: { ...O.events, ...I },
          selected: O.selected,
          resizing: O.resizing,
          dragging: Z.value,
          connectable: L.value,
          position: O.computedPosition,
          dimensions: O.dimensions,
          isValidTargetPos: O.isValidTargetPos,
          isValidSourcePos: O.isValidSourcePos,
          parent: O.parentNode,
          parentNodeId: O.parentNode,
          zIndex: O.computedPosition.z ?? ee.value,
          targetPosition: O.targetPosition,
          sourcePosition: O.sourcePosition,
          label: O.label,
          dragHandle: O.dragHandle,
          onUpdateNodeInternals: q
        })
      ]
    );
    function X() {
      const T = O.computedPosition, { computedPosition: H, position: K } = iu(
        O,
        g.value ? os(T, E.value) : T,
        s.error,
        f.value,
        J.value
      );
      (O.computedPosition.x !== H.x || O.computedPosition.y !== H.y) && (O.computedPosition = { ...O.computedPosition, ...H }), (O.position.x !== K.x || O.position.y !== K.y) && (O.position = K);
    }
    function q() {
      N.value && c([{ id: e.id, nodeElement: N.value, forceUpdate: !0 }]);
    }
    function ce(T) {
      Z?.value || _.mouseEnter({ event: T, node: O });
    }
    function be(T) {
      Z?.value || _.mouseMove({ event: T, node: O });
    }
    function Ae(T) {
      Z?.value || _.mouseLeave({ event: T, node: O });
    }
    function we(T) {
      return _.contextMenu({ event: T, node: O });
    }
    function xe(T) {
      return _.doubleClick({ event: T, node: O });
    }
    function B(T) {
      D.value && (!i.value || !S.value || x.value > 0) && pl(
        O,
        r.value,
        l,
        a,
        o,
        !1,
        N.value
      ), _.click({ event: T, node: O });
    }
    function F(T) {
      if (!(cl(T) || w.value))
        if (ch.includes(T.key) && D.value) {
          const H = T.key === "Escape";
          pl(
            O,
            r.value,
            l,
            a,
            o,
            H,
            N.value
          );
        } else S.value && O.selected && oo[T.key] && (T.preventDefault(), k.value = `Moved selected node ${T.key.replace("Arrow", "").toLowerCase()}. New position, x: ${~~O.position.x}, y: ${~~O.position.y}`, z(
          {
            x: oo[T.key].x,
            y: oo[T.key].y
          },
          T.shiftKey
        ));
    }
  }
}), IC = NC, MC = {
  height: "0",
  width: "0"
}, TC = {
  name: "EdgeLabelRenderer",
  compatConfig: { MODE: 3 }
}, Gs = /* @__PURE__ */ Ce({
  ...TC,
  setup(e) {
    const { viewportRef: t } = Ue(), n = De(() => {
      var i;
      return (i = t.value) == null ? void 0 : i.getElementsByClassName("vue-flow__edge-labels")[0];
    });
    return (i, o) => (b(), C("svg", null, [
      (b(), C("foreignObject", MC, [
        (b(), ue(fw, {
          to: n.value,
          disabled: !n.value
        }, [
          Ye(i.$slots, "default")
        ], 8, ["to", "disabled"]))
      ]))
    ]));
  }
});
function OC(e = { includeHiddenNodes: !1 }) {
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
const AC = { class: "vue-flow__nodes vue-flow__container" }, RC = {
  name: "Nodes",
  compatConfig: { MODE: 3 }
}, DC = /* @__PURE__ */ Ce({
  ...RC,
  setup(e) {
    const { getNodes: t, updateNodeDimensions: n, emits: i } = Ue(), o = OC(), r = G();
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
    }), (s, a) => (b(), C("div", AC, [
      r.value ? (b(!0), C(de, { key: 0 }, Me(p(t), (l, c, u, d) => {
        const f = [l.id];
        if (d && d.key === l.id && vw(d, f))
          return d;
        const h = (b(), ue(p(IC), {
          id: l.id,
          key: l.id,
          "resize-observer": r.value
        }, null, 8, ["id", "resize-observer"]));
        return h.memo = f, h;
      }, a, 0), 128)) : Y("", !0)
    ]));
  }
});
function PC() {
  const { emits: e } = Ue();
  je(() => {
    if ($h()) {
      const t = document.querySelector(".vue-flow__pane");
      t && window.getComputedStyle(t).zIndex !== "1" && e.error(new st(ot.MISSING_STYLES));
    }
  });
}
const LC = /* @__PURE__ */ v("div", { class: "vue-flow__edge-labels" }, null, -1), BC = {
  name: "VueFlow",
  compatConfig: { MODE: 3 }
}, Dh = /* @__PURE__ */ Ce({
  ...BC,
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
    const i = e, o = op(), r = Ps(i, "modelValue", n), s = Ps(i, "nodes", n), a = Ps(i, "edges", n), l = Ue(i), c = hS({ modelValue: r, nodes: s, edges: a }, i, l);
    return gS(n, l.hooks), pC(), PC(), an(is, o), pw(c), t(l), (u, d) => (b(), C("div", {
      ref: p(l).vueFlowRef,
      class: "vue-flow"
    }, [
      V(aC, null, {
        default: ae(() => [
          V(CC),
          LC,
          V(DC),
          Ye(u.$slots, "zoom-pane")
        ]),
        _: 3
      }),
      Ye(u.$slots, "default"),
      V(fC)
    ], 512));
  }
}), VC = {
  name: "Panel",
  compatConfig: { MODE: 3 }
}, Ph = /* @__PURE__ */ Ce({
  ...VC,
  props: {
    position: {}
  },
  setup(e) {
    const t = e, { userSelectionActive: n } = Ue(), i = W(() => `${t.position}`.split("-"));
    return (o, r) => (b(), C("div", {
      class: _e(["vue-flow__panel", i.value]),
      style: Ge({ pointerEvents: p(n) ? "none" : "all" })
    }, [
      Ye(o.$slots, "default")
    ], 6));
  }
}), ri = 268, wi = 96, vl = 64, Ao = 6, gl = 8, Ys = gl * 2, FC = 4, Lh = 28, Tr = 304;
function Bh(e, t = !1) {
  const o = (e.length > 1 || (e[0]?.id ?? "") !== "" ? Math.max(e.length, 1) : 1) + (t ? 1 : 0), r = Math.max(
    1,
    Math.floor((Tr - Ys + Ao) / (vl + Ao))
  ), s = Math.min(o, FC, r), a = Math.ceil(o / s), l = o <= 2 ? ri : Ys + s * vl + (s - 1) * Ao, c = Math.min(Tr, Math.max(ri, l)), u = Math.floor((c - Ys - (s - 1) * Ao) / s);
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
function lu(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function zC(e) {
  return lu(e).mode === "first_wins" ? "first_wins" : "wait_all";
}
function HC(e, t) {
  return zC(t);
}
function UC(e) {
  return lu(e).output_mode === "array" ? "array" : "object";
}
function qC(e, t, n) {
  return { kind: "combine", config: { ...lu(e), mode: t, output_mode: n } };
}
function WC(e, t) {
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
function jC(e) {
  return `These are the True and False arms of “${e}” — only one ever runs, so wait-all would wait forever for the other. Use first-wins here.`;
}
function Vh(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
const GC = 8;
function YC(e, t) {
  const n = Vh(t), i = Number(n.batch_size), o = Number.isFinite(i) && i > 0 ? i : GC, r = n.continue_on_error === !0;
  return { sourceKey: String(n.source_array_key || ""), batchSize: o, continueOnError: r };
}
function XC(e, t) {
  return { kind: "for_each", config: {
    ...Vh(e),
    source_array_key: t.sourceKey.trim(),
    batch_size: Math.max(1, Math.round(t.batchSize) || 1),
    continue_on_error: t.continueOnError
  } };
}
function uu(e, t) {
  if (t === "start") return "ok";
  const n = (e || "").toLowerCase();
  return n === "failed" || n === "error" ? "err" : n === "false" || n === "no" ? "false" : n === "reject" || n === "rejected" || n === "declined" || n === "timeout" || n === "timed_out" ? "reject" : n === "true" || n === "yes" || n === "approve" || n === "approved" || n === "result" || n === "done" || n === "out" || n === "" ? "ok" : "default";
}
function KC(e) {
  return e === "start" ? "Input Contract" : e === "finish" ? "Success Output" : e === "error" ? "Error Output" : null;
}
function ml(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function Xs(e, t) {
  const n = ml(e), i = ml(n.properties), o = Object.keys(i);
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
function ZC(e, t = !1) {
  const n = ml(e.config);
  if (e.kind === "start")
    return Xs(n.input_schema ?? e.input_schema, "No input fields");
  if (e.kind === "finish")
    return Xs(n.output_schema ?? e.output_schema, "Pass-through output");
  if (e.kind === "error")
    return Xs(n.error_schema ?? e.error_schema, "{ code, message }");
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
    return o != null || r != null ? `${ic(o)} → ${ic(r)}` : void 0;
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
const cu = Symbol("wf-canvas-port-interaction"), JC = ["title", "aria-label"], QC = ["title"], e2 = { class: "wfn-main" }, t2 = { class: "wfn-well" }, n2 = {
  key: 0,
  class: "wfn-status wfn-status--ok",
  "aria-hidden": "true"
}, o2 = {
  key: 1,
  class: "wfn-status wfn-status--fail",
  "aria-hidden": "true"
}, i2 = { class: "wfn-body" }, r2 = { class: "wfn-eyebrow" }, s2 = { class: "wfn-kind" }, a2 = { class: "wfn-eyebrow-badges" }, l2 = {
  key: 0,
  class: "wfn-await-pulse",
  "aria-hidden": "true"
}, u2 = {
  key: 1,
  class: "wfn-pin-chip",
  title: "Sample output pinned locally"
}, c2 = {
  class: "wfn-grip",
  "aria-hidden": "true"
}, d2 = { class: "wfn-title" }, f2 = ["title"], p2 = {
  key: 3,
  class: "wfn-ports wfn-portrow",
  role: "group",
  "aria-label": "Outputs"
}, h2 = ["data-port-id", "onPointerdown", "onClick"], v2 = ["title"], Fh = /* @__PURE__ */ Ce({
  __name: "WorkflowNode",
  props: {
    id: {},
    data: {},
    selected: { type: Boolean }
  },
  setup(e) {
    const t = e, n = Tt(cu, null), i = W(() => t.id || t.data.id || ""), o = W(() => t.data.outPorts.length > 1 || (t.data.outPorts[0]?.id ?? "") !== ""), r = W(() => t.data.boundaryRole), s = W(() => t.data.direction || "TB"), a = W(() => r.value !== "start"), l = W(() => r.value !== "finish" && r.value !== "error"), c = W(() => a.value && s.value === "TB" && r.value !== "error"), u = W(() => a.value && (s.value === "LR" || r.value === "error")), d = W(() => KC(r.value) || t.data.kindLabel), f = W(() => t.data.summary || t.data.sub || ""), h = W(() => new Set(t.data.wiredPorts || [])), w = W(() => {
      if (!l.value) return [];
      const A = s.value === "LR" && !o.value ? Ee.Right : Ee.Bottom, z = [];
      if (o.value)
        for (const O of t.data.outPorts)
          z.push({
            handleId: O.id,
            portKey: O.id,
            label: O.label || O.id,
            tone: uu(O.id, r.value),
            wired: h.value.has(O.id),
            isFailed: !1,
            position: Ee.Bottom
          });
      else {
        const O = s.value === "LR" ? "out-right" : "out-bottom";
        z.push({
          handleId: O,
          portKey: "",
          label: r.value === "start" ? "Start" : "Result",
          tone: (r.value === "start", "ok"),
          wired: h.value.has("") || h.value.has("out") || h.value.has(O),
          isFailed: !1,
          position: A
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
    }), k = {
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
    }, g = W(() => Bh(t.data.outPorts, t.data.failedPort)), E = W(() => ({
      width: `${g.value.width}px`,
      minHeight: `${l.value ? g.value.height : 74}px`,
      "--wfn-port-columns": String(Math.min(w.value.length || 1, g.value.columns || 1)),
      "--wfn-port-rows": String(g.value.rows),
      "--wfn-port-cell-width": `${g.value.cellWidth}px`,
      "--wfn-port-row-height": `${Lh}px`,
      "--wfn-port-left": `${gl}px`,
      "--wfn-port-right": `${gl}px`,
      "--wfn-port-gap": `${Ao}px`,
      "--wfn-port-min-width": `${vl}px`
    })), x = W(() => {
      const A = t.data.runStatus;
      return A === "completed" ? { tone: "ok", label: t.data.runDurationLabel ? `✓ ${t.data.runDurationLabel}` : "✓ Done" } : A === "awaiting" ? { tone: "wait", label: t.data.awaitingLabel || "Waiting for review" } : A === "running" ? { tone: "wait", label: "Running" } : A === "failed" ? { tone: "fail", label: "✕ Failed" } : null;
    });
    let $ = null;
    function m(A, z) {
      A.button === 0 && ($ = { x: A.clientX, y: A.clientY, portId: z });
    }
    function M(A, z) {
      if (A.stopPropagation(), $ && $.portId === z) {
        const _ = Math.hypot(A.clientX - $.x, A.clientY - $.y);
        if ($ = null, _ > 6) return;
      } else
        $ = null;
      const O = A.currentTarget;
      if (!O || !n || !i.value) return;
      const J = O.getBoundingClientRect();
      n.onPortClick(i.value, z, {
        left: J.left,
        top: J.top,
        right: J.right,
        bottom: J.bottom,
        width: J.width,
        height: J.height
      });
    }
    function y(A) {
      return !n || !i.value ? !1 : n.activePortKey.value === `${i.value}:${A}`;
    }
    function P() {
      n && i.value && n.onNodeHover(i.value);
    }
    function N() {
      n && n.hoveredNodeId.value === i.value && n.onNodeHover(null);
    }
    function R() {
      t.data.answerRoute && n?.onOpenAnswerRoute?.(t.data.answerRoute);
    }
    return (A, z) => (b(), C("div", {
      class: _e(["wfn", [
        `wfn--${e.data.kind}`,
        p(up)(e.data.hueVar),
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
      onMouseenter: P,
      onMouseleave: N
    }, [
      e.data.issue ? (b(), C("span", {
        key: 0,
        class: "wfn-issue",
        title: e.data.issue,
        "aria-hidden": "true"
      }, [
        V(p(se), { icon: "tabler:alert-triangle" })
      ], 8, QC)) : Y("", !0),
      c.value ? (b(), ue(p(Bn), {
        key: 1,
        id: "in-top",
        type: "target",
        position: p(Ee).Top,
        class: "wfn-port wfn-port--in",
        "aria-label": "Connect into step",
        title: "Connect into step"
      }, null, 8, ["position"])) : Y("", !0),
      u.value ? (b(), ue(p(Bn), {
        key: 2,
        id: "in-left",
        type: "target",
        position: p(Ee).Left,
        class: "wfn-port wfn-port--in wfn-port--in-left",
        "aria-label": "Connect into step",
        title: "Connect into step"
      }, null, 8, ["position"])) : Y("", !0),
      z[4] || (z[4] = v("span", {
        class: "wfn-ring",
        "aria-hidden": "true"
      }, null, -1)),
      v("div", e2, [
        v("div", t2, [
          V(p(se), {
            icon: e.data.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          e.data.runStatus === "completed" ? (b(), C("span", n2, [
            V(p(se), { icon: "tabler:check" })
          ])) : e.data.runStatus === "failed" ? (b(), C("span", o2, [
            V(p(se), { icon: "tabler:x" })
          ])) : Y("", !0)
        ]),
        v("div", i2, [
          v("div", r2, [
            v("span", s2, j(d.value), 1),
            v("span", a2, [
              x.value ? (b(), C("span", {
                key: 0,
                class: _e(["wfn-inline-run", [`wfn-inline-run--${x.value.tone}`, e.data.runStatus === "awaiting" && "wfn-await"]])
              }, [
                e.data.runStatus === "awaiting" ? (b(), C("span", l2)) : Y("", !0),
                v("span", null, j(x.value.label), 1)
              ], 2)) : Y("", !0),
              e.data.pinnedOutput ? (b(), C("span", u2, [
                V(p(se), {
                  icon: "tabler:pin-filled",
                  "aria-hidden": "true"
                }),
                z[0] || (z[0] = v("span", null, "Pinned", -1))
              ])) : Y("", !0),
              v("span", c2, [
                V(p(se), { icon: "tabler:grip-vertical" })
              ])
            ])
          ]),
          v("div", d2, j(e.data.title), 1),
          f.value ? (b(), C("div", {
            key: 0,
            class: "wfn-sub",
            title: f.value
          }, j(f.value), 9, f2)) : Y("", !0),
          e.data.runStatus === "awaiting" && e.data.answerRoute ? (b(), C("button", {
            key: 1,
            type: "button",
            class: "wfn-await-action",
            onClick: Re(R, ["stop"])
          }, [
            V(p(se), {
              icon: "tabler:inbox",
              "aria-hidden": "true"
            }),
            z[1] || (z[1] = v("span", null, "Answer in Inbox", -1)),
            V(p(se), {
              icon: "tabler:arrow-up-right",
              "aria-hidden": "true"
            })
          ])) : Y("", !0)
        ])
      ]),
      l.value && w.value.length ? (b(), C("div", p2, [
        (b(!0), C(de, null, Me(w.value, (O) => (b(), C("div", {
          key: O.handleId,
          class: _e(["wfn-port-pill", [
            `wfn-port-pill--${O.tone}`,
            O.isFailed && !O.wired && "is-unwired",
            y(O.portKey) && "is-active"
          ]]),
          "data-port-id": O.portKey,
          onPointerdown: (J) => m(J, O.portKey),
          onClick: (J) => M(J, O.portKey)
        }, [
          V(p(Bn), {
            id: O.handleId,
            type: "source",
            position: O.position,
            class: _e(["wfn-port wfn-port--pill-handle", [`wfn-port--${O.handleId}`, O.isFailed && "wfn-port--failed"]]),
            style: k,
            "aria-label": `Connect from ${O.label}`,
            title: `Connect from ${O.label}`
          }, null, 8, ["id", "position", "class", "aria-label", "title"]),
          z[2] || (z[2] = v("span", {
            class: "wfn-port-dot",
            "aria-hidden": "true"
          }, null, -1)),
          v("span", {
            class: "wfn-port-text",
            title: O.label
          }, j(O.label), 9, v2),
          z[3] || (z[3] = v("span", {
            class: "wfn-port-socket",
            "aria-hidden": "true"
          }, null, -1))
        ], 42, h2))), 128))
      ])) : Y("", !0)
    ], 46, JC));
  }
});
var yl = "http://www.w3.org/1999/xhtml";
const cd = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: yl,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};
function zh(e) {
  var t = e += "", n = t.indexOf(":");
  return n >= 0 && (t = e.slice(0, n)) !== "xmlns" && (e = e.slice(n + 1)), cd.hasOwnProperty(t) ? { space: cd[t], local: e } : e;
}
function g2(e) {
  return function() {
    var t = this.ownerDocument, n = this.namespaceURI;
    return n === yl && t.documentElement.namespaceURI === yl ? t.createElement(e) : t.createElementNS(n, e);
  };
}
function m2(e) {
  return function() {
    return this.ownerDocument.createElementNS(e.space, e.local);
  };
}
function Hh(e) {
  var t = zh(e);
  return (t.local ? m2 : g2)(t);
}
function y2() {
}
function Uh(e) {
  return e == null ? y2 : function() {
    return this.querySelector(e);
  };
}
function w2(e) {
  typeof e != "function" && (e = Uh(e));
  for (var t = this._groups, n = t.length, i = new Array(n), o = 0; o < n; ++o)
    for (var r = t[o], s = r.length, a = i[o] = new Array(s), l, c, u = 0; u < s; ++u)
      (l = r[u]) && (c = e.call(l, l.__data__, u, r)) && ("__data__" in l && (c.__data__ = l.__data__), a[u] = c);
  return new St(i, this._parents);
}
function b2(e) {
  return e == null ? [] : Array.isArray(e) ? e : Array.from(e);
}
function k2() {
  return [];
}
function _2(e) {
  return e == null ? k2 : function() {
    return this.querySelectorAll(e);
  };
}
function $2(e) {
  return function() {
    return b2(e.apply(this, arguments));
  };
}
function E2(e) {
  typeof e == "function" ? e = $2(e) : e = _2(e);
  for (var t = this._groups, n = t.length, i = [], o = [], r = 0; r < n; ++r)
    for (var s = t[r], a = s.length, l, c = 0; c < a; ++c)
      (l = s[c]) && (i.push(e.call(l, l.__data__, c, s)), o.push(l));
  return new St(i, o);
}
function x2(e) {
  return function() {
    return this.matches(e);
  };
}
function qh(e) {
  return function(t) {
    return t.matches(e);
  };
}
var S2 = Array.prototype.find;
function C2(e) {
  return function() {
    return S2.call(this.children, e);
  };
}
function N2() {
  return this.firstElementChild;
}
function I2(e) {
  return this.select(e == null ? N2 : C2(typeof e == "function" ? e : qh(e)));
}
var M2 = Array.prototype.filter;
function T2() {
  return Array.from(this.children);
}
function O2(e) {
  return function() {
    return M2.call(this.children, e);
  };
}
function A2(e) {
  return this.selectAll(e == null ? T2 : O2(typeof e == "function" ? e : qh(e)));
}
function R2(e) {
  typeof e != "function" && (e = x2(e));
  for (var t = this._groups, n = t.length, i = new Array(n), o = 0; o < n; ++o)
    for (var r = t[o], s = r.length, a = i[o] = [], l, c = 0; c < s; ++c)
      (l = r[c]) && e.call(l, l.__data__, c, r) && a.push(l);
  return new St(i, this._parents);
}
function Wh(e) {
  return new Array(e.length);
}
function D2() {
  return new St(this._enter || this._groups.map(Wh), this._parents);
}
function Or(e, t) {
  this.ownerDocument = e.ownerDocument, this.namespaceURI = e.namespaceURI, this._next = null, this._parent = e, this.__data__ = t;
}
Or.prototype = {
  constructor: Or,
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
function P2(e) {
  return function() {
    return e;
  };
}
function L2(e, t, n, i, o, r) {
  for (var s = 0, a, l = t.length, c = r.length; s < c; ++s)
    (a = t[s]) ? (a.__data__ = r[s], i[s] = a) : n[s] = new Or(e, r[s]);
  for (; s < l; ++s)
    (a = t[s]) && (o[s] = a);
}
function B2(e, t, n, i, o, r, s) {
  var a, l, c = /* @__PURE__ */ new Map(), u = t.length, d = r.length, f = new Array(u), h;
  for (a = 0; a < u; ++a)
    (l = t[a]) && (f[a] = h = s.call(l, l.__data__, a, t) + "", c.has(h) ? o[a] = l : c.set(h, l));
  for (a = 0; a < d; ++a)
    h = s.call(e, r[a], a, r) + "", (l = c.get(h)) ? (i[a] = l, l.__data__ = r[a], c.delete(h)) : n[a] = new Or(e, r[a]);
  for (a = 0; a < u; ++a)
    (l = t[a]) && c.get(f[a]) === l && (o[a] = l);
}
function V2(e) {
  return e.__data__;
}
function F2(e, t) {
  if (!arguments.length) return Array.from(this, V2);
  var n = t ? B2 : L2, i = this._parents, o = this._groups;
  typeof e != "function" && (e = P2(e));
  for (var r = o.length, s = new Array(r), a = new Array(r), l = new Array(r), c = 0; c < r; ++c) {
    var u = i[c], d = o[c], f = d.length, h = z2(e.call(u, u && u.__data__, c, i)), w = h.length, k = a[c] = new Array(w), g = s[c] = new Array(w), E = l[c] = new Array(f);
    n(u, d, k, g, E, h, t);
    for (var x = 0, $ = 0, m, M; x < w; ++x)
      if (m = k[x]) {
        for (x >= $ && ($ = x + 1); !(M = g[$]) && ++$ < w; ) ;
        m._next = M || null;
      }
  }
  return s = new St(s, i), s._enter = a, s._exit = l, s;
}
function z2(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function H2() {
  return new St(this._exit || this._groups.map(Wh), this._parents);
}
function U2(e, t, n) {
  var i = this.enter(), o = this, r = this.exit();
  return typeof e == "function" ? (i = e(i), i && (i = i.selection())) : i = i.append(e + ""), t != null && (o = t(o), o && (o = o.selection())), n == null ? r.remove() : n(r), i && o ? i.merge(o).order() : o;
}
function q2(e) {
  for (var t = e.selection ? e.selection() : e, n = this._groups, i = t._groups, o = n.length, r = i.length, s = Math.min(o, r), a = new Array(o), l = 0; l < s; ++l)
    for (var c = n[l], u = i[l], d = c.length, f = a[l] = new Array(d), h, w = 0; w < d; ++w)
      (h = c[w] || u[w]) && (f[w] = h);
  for (; l < o; ++l)
    a[l] = n[l];
  return new St(a, this._parents);
}
function W2() {
  for (var e = this._groups, t = -1, n = e.length; ++t < n; )
    for (var i = e[t], o = i.length - 1, r = i[o], s; --o >= 0; )
      (s = i[o]) && (r && s.compareDocumentPosition(r) ^ 4 && r.parentNode.insertBefore(s, r), r = s);
  return this;
}
function j2(e) {
  e || (e = G2);
  function t(d, f) {
    return d && f ? e(d.__data__, f.__data__) : !d - !f;
  }
  for (var n = this._groups, i = n.length, o = new Array(i), r = 0; r < i; ++r) {
    for (var s = n[r], a = s.length, l = o[r] = new Array(a), c, u = 0; u < a; ++u)
      (c = s[u]) && (l[u] = c);
    l.sort(t);
  }
  return new St(o, this._parents).order();
}
function G2(e, t) {
  return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function Y2() {
  var e = arguments[0];
  return arguments[0] = this, e.apply(null, arguments), this;
}
function X2() {
  return Array.from(this);
}
function K2() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var i = e[t], o = 0, r = i.length; o < r; ++o) {
      var s = i[o];
      if (s) return s;
    }
  return null;
}
function Z2() {
  let e = 0;
  for (const t of this) ++e;
  return e;
}
function J2() {
  return !this.node();
}
function Q2(e) {
  for (var t = this._groups, n = 0, i = t.length; n < i; ++n)
    for (var o = t[n], r = 0, s = o.length, a; r < s; ++r)
      (a = o[r]) && e.call(a, a.__data__, r, o);
  return this;
}
function eN(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function tN(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function nN(e, t) {
  return function() {
    this.setAttribute(e, t);
  };
}
function oN(e, t) {
  return function() {
    this.setAttributeNS(e.space, e.local, t);
  };
}
function iN(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttribute(e) : this.setAttribute(e, n);
  };
}
function rN(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttributeNS(e.space, e.local) : this.setAttributeNS(e.space, e.local, n);
  };
}
function sN(e, t) {
  var n = zh(e);
  if (arguments.length < 2) {
    var i = this.node();
    return n.local ? i.getAttributeNS(n.space, n.local) : i.getAttribute(n);
  }
  return this.each((t == null ? n.local ? tN : eN : typeof t == "function" ? n.local ? rN : iN : n.local ? oN : nN)(n, t));
}
function jh(e) {
  return e.ownerDocument && e.ownerDocument.defaultView || e.document && e || e.defaultView;
}
function aN(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function lN(e, t, n) {
  return function() {
    this.style.setProperty(e, t, n);
  };
}
function uN(e, t, n) {
  return function() {
    var i = t.apply(this, arguments);
    i == null ? this.style.removeProperty(e) : this.style.setProperty(e, i, n);
  };
}
function cN(e, t, n) {
  return arguments.length > 1 ? this.each((t == null ? aN : typeof t == "function" ? uN : lN)(e, t, n ?? "")) : dN(this.node(), e);
}
function dN(e, t) {
  return e.style.getPropertyValue(t) || jh(e).getComputedStyle(e, null).getPropertyValue(t);
}
function fN(e) {
  return function() {
    delete this[e];
  };
}
function pN(e, t) {
  return function() {
    this[e] = t;
  };
}
function hN(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? delete this[e] : this[e] = n;
  };
}
function vN(e, t) {
  return arguments.length > 1 ? this.each((t == null ? fN : typeof t == "function" ? hN : pN)(e, t)) : this.node()[e];
}
function Gh(e) {
  return e.trim().split(/^|\s+/);
}
function du(e) {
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
  for (var n = du(e), i = -1, o = t.length; ++i < o; ) n.add(t[i]);
}
function Kh(e, t) {
  for (var n = du(e), i = -1, o = t.length; ++i < o; ) n.remove(t[i]);
}
function gN(e) {
  return function() {
    Xh(this, e);
  };
}
function mN(e) {
  return function() {
    Kh(this, e);
  };
}
function yN(e, t) {
  return function() {
    (t.apply(this, arguments) ? Xh : Kh)(this, e);
  };
}
function wN(e, t) {
  var n = Gh(e + "");
  if (arguments.length < 2) {
    for (var i = du(this.node()), o = -1, r = n.length; ++o < r; ) if (!i.contains(n[o])) return !1;
    return !0;
  }
  return this.each((typeof t == "function" ? yN : t ? gN : mN)(n, t));
}
function bN() {
  this.textContent = "";
}
function kN(e) {
  return function() {
    this.textContent = e;
  };
}
function _N(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.textContent = t ?? "";
  };
}
function $N(e) {
  return arguments.length ? this.each(e == null ? bN : (typeof e == "function" ? _N : kN)(e)) : this.node().textContent;
}
function EN() {
  this.innerHTML = "";
}
function xN(e) {
  return function() {
    this.innerHTML = e;
  };
}
function SN(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.innerHTML = t ?? "";
  };
}
function CN(e) {
  return arguments.length ? this.each(e == null ? EN : (typeof e == "function" ? SN : xN)(e)) : this.node().innerHTML;
}
function NN() {
  this.nextSibling && this.parentNode.appendChild(this);
}
function IN() {
  return this.each(NN);
}
function MN() {
  this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function TN() {
  return this.each(MN);
}
function ON(e) {
  var t = typeof e == "function" ? e : Hh(e);
  return this.select(function() {
    return this.appendChild(t.apply(this, arguments));
  });
}
function AN() {
  return null;
}
function RN(e, t) {
  var n = typeof e == "function" ? e : Hh(e), i = t == null ? AN : typeof t == "function" ? t : Uh(t);
  return this.select(function() {
    return this.insertBefore(n.apply(this, arguments), i.apply(this, arguments) || null);
  });
}
function DN() {
  var e = this.parentNode;
  e && e.removeChild(this);
}
function PN() {
  return this.each(DN);
}
function LN() {
  var e = this.cloneNode(!1), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function BN() {
  var e = this.cloneNode(!0), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function VN(e) {
  return this.select(e ? BN : LN);
}
function FN(e) {
  return arguments.length ? this.property("__data__", e) : this.node().__data__;
}
function zN(e) {
  return function(t) {
    e.call(this, t, this.__data__);
  };
}
function HN(e) {
  return e.trim().split(/^|\s+/).map(function(t) {
    var n = "", i = t.indexOf(".");
    return i >= 0 && (n = t.slice(i + 1), t = t.slice(0, i)), { type: t, name: n };
  });
}
function UN(e) {
  return function() {
    var t = this.__on;
    if (t) {
      for (var n = 0, i = -1, o = t.length, r; n < o; ++n)
        r = t[n], (!e.type || r.type === e.type) && r.name === e.name ? this.removeEventListener(r.type, r.listener, r.options) : t[++i] = r;
      ++i ? t.length = i : delete this.__on;
    }
  };
}
function qN(e, t, n) {
  return function() {
    var i = this.__on, o, r = zN(t);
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
function WN(e, t, n) {
  var i = HN(e + ""), o, r = i.length, s;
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
  for (a = t ? qN : UN, o = 0; o < r; ++o) this.each(a(i[o], t, n));
  return this;
}
function Zh(e, t, n) {
  var i = jh(e), o = i.CustomEvent;
  typeof o == "function" ? o = new o(t, n) : (o = i.document.createEvent("Event"), n ? (o.initEvent(t, n.bubbles, n.cancelable), o.detail = n.detail) : o.initEvent(t, !1, !1)), e.dispatchEvent(o);
}
function jN(e, t) {
  return function() {
    return Zh(this, e, t);
  };
}
function GN(e, t) {
  return function() {
    return Zh(this, e, t.apply(this, arguments));
  };
}
function YN(e, t) {
  return this.each((typeof t == "function" ? GN : jN)(e, t));
}
function* XN() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var i = e[t], o = 0, r = i.length, s; o < r; ++o)
      (s = i[o]) && (yield s);
}
var KN = [null];
function St(e, t) {
  this._groups = e, this._parents = t;
}
function ZN() {
  return this;
}
St.prototype = {
  constructor: St,
  select: w2,
  selectAll: E2,
  selectChild: I2,
  selectChildren: A2,
  filter: R2,
  data: F2,
  enter: D2,
  exit: H2,
  join: U2,
  merge: q2,
  selection: ZN,
  order: W2,
  sort: j2,
  call: Y2,
  nodes: X2,
  node: K2,
  size: Z2,
  empty: J2,
  each: Q2,
  attr: sN,
  style: cN,
  property: vN,
  classed: wN,
  text: $N,
  html: CN,
  raise: IN,
  lower: TN,
  append: ON,
  insert: RN,
  remove: PN,
  clone: VN,
  datum: FN,
  on: WN,
  dispatch: YN,
  [Symbol.iterator]: XN
};
function ai(e) {
  return typeof e == "string" ? new St([[document.querySelector(e)]], [document.documentElement]) : new St([[e]], KN);
}
function JN(e) {
  let t;
  for (; t = e.sourceEvent; ) e = t;
  return e;
}
function dd(e, t) {
  if (e = JN(e), t === void 0 && (t = e.currentTarget), t) {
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
var QN = { value: () => {
} };
function Jh() {
  for (var e = 0, t = arguments.length, n = {}, i; e < t; ++e) {
    if (!(i = arguments[e] + "") || i in n || /[\s.]/.test(i)) throw new Error("illegal type: " + i);
    n[i] = [];
  }
  return new lr(n);
}
function lr(e) {
  this._ = e;
}
function eI(e, t) {
  return e.trim().split(/^|\s+/).map(function(n) {
    var i = "", o = n.indexOf(".");
    if (o >= 0 && (i = n.slice(o + 1), n = n.slice(0, o)), n && !t.hasOwnProperty(n)) throw new Error("unknown type: " + n);
    return { type: n, name: i };
  });
}
lr.prototype = Jh.prototype = {
  constructor: lr,
  on: function(e, t) {
    var n = this._, i = eI(e + "", n), o, r = -1, s = i.length;
    if (arguments.length < 2) {
      for (; ++r < s; ) if ((o = (e = i[r]).type) && (o = tI(n[o], e.name))) return o;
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
    return new lr(e);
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
function tI(e, t) {
  for (var n = 0, i = e.length, o; n < i; ++n)
    if ((o = e[n]).name === t)
      return o.value;
}
function fd(e, t, n) {
  for (var i = 0, o = e.length; i < o; ++i)
    if (e[i].name === t) {
      e[i] = QN, e = e.slice(0, i).concat(e.slice(i + 1));
      break;
    }
  return n != null && e.push({ name: t, value: n }), e;
}
const nI = { passive: !1 }, li = { capture: !0, passive: !1 };
function Ks(e) {
  e.stopImmediatePropagation();
}
function io(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function oI(e) {
  var t = e.document.documentElement, n = ai(e).on("dragstart.drag", io, li);
  "onselectstart" in t ? n.on("selectstart.drag", io, li) : (t.__noselect = t.style.MozUserSelect, t.style.MozUserSelect = "none");
}
function iI(e, t) {
  var n = e.document.documentElement, i = ai(e).on("dragstart.drag", null);
  t && (i.on("click.drag", io, li), setTimeout(function() {
    i.on("click.drag", null);
  }, 0)), "onselectstart" in n ? i.on("selectstart.drag", null) : (n.style.MozUserSelect = n.__noselect, delete n.__noselect);
}
const qi = (e) => () => e;
function wl(e, {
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
wl.prototype.on = function() {
  var e = this._.on.apply(this._, arguments);
  return e === this._ ? this : e;
};
function rI(e) {
  return !e.ctrlKey && !e.button;
}
function sI() {
  return this.parentNode;
}
function aI(e, t) {
  return t ?? { x: e.x, y: e.y };
}
function lI() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function uI() {
  var e = rI, t = sI, n = aI, i = lI, o = {}, r = Jh("start", "drag", "end"), s = 0, a, l, c, u, d = 0;
  function f(m) {
    m.on("mousedown.drag", h).filter(i).on("touchstart.drag", g).on("touchmove.drag", E, nI).on("touchend.drag touchcancel.drag", x).style("touch-action", "none").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  function h(m, M) {
    if (!(u || !e.call(this, m, M))) {
      var y = $(this, t.call(this, m, M), m, M, "mouse");
      y && (ai(m.view).on("mousemove.drag", w, li).on("mouseup.drag", k, li), oI(m.view), Ks(m), c = !1, a = m.clientX, l = m.clientY, y("start", m));
    }
  }
  function w(m) {
    if (io(m), !c) {
      var M = m.clientX - a, y = m.clientY - l;
      c = M * M + y * y > d;
    }
    o.mouse("drag", m);
  }
  function k(m) {
    ai(m.view).on("mousemove.drag mouseup.drag", null), iI(m.view, c), io(m), o.mouse("end", m);
  }
  function g(m, M) {
    if (e.call(this, m, M)) {
      var y = m.changedTouches, P = t.call(this, m, M), N = y.length, R, A;
      for (R = 0; R < N; ++R)
        (A = $(this, P, m, M, y[R].identifier, y[R])) && (Ks(m), A("start", m, y[R]));
    }
  }
  function E(m) {
    var M = m.changedTouches, y = M.length, P, N;
    for (P = 0; P < y; ++P)
      (N = o[M[P].identifier]) && (io(m), N("drag", m, M[P]));
  }
  function x(m) {
    var M = m.changedTouches, y = M.length, P, N;
    for (u && clearTimeout(u), u = setTimeout(function() {
      u = null;
    }, 500), P = 0; P < y; ++P)
      (N = o[M[P].identifier]) && (Ks(m), N("end", m, M[P]));
  }
  function $(m, M, y, P, N, R) {
    var A = r.copy(), z = dd(R || y, M), O, J, _;
    if ((_ = n.call(m, new wl("beforestart", {
      sourceEvent: y,
      target: f,
      identifier: N,
      active: s,
      x: z[0],
      y: z[1],
      dx: 0,
      dy: 0,
      dispatch: A
    }), P)) != null)
      return O = _.x - z[0] || 0, J = _.y - z[1] || 0, function I(S, D, L) {
        var U = z, te;
        switch (S) {
          case "start":
            o[N] = I, te = s++;
            break;
          case "end":
            delete o[N], --s;
          case "drag":
            z = dd(L || D, M), te = s;
            break;
        }
        A.call(
          S,
          m,
          new wl(S, {
            sourceEvent: D,
            subject: _,
            target: f,
            identifier: N,
            active: te,
            x: z[0] + O,
            y: z[1] + J,
            dx: z[0] - U[0],
            dy: z[1] - U[1],
            dispatch: A
          }),
          P
        );
      };
  }
  return f.filter = function(m) {
    return arguments.length ? (e = typeof m == "function" ? m : qi(!!m), f) : e;
  }, f.container = function(m) {
    return arguments.length ? (t = typeof m == "function" ? m : qi(m), f) : t;
  }, f.subject = function(m) {
    return arguments.length ? (n = typeof m == "function" ? m : qi(m), f) : n;
  }, f.touchable = function(m) {
    return arguments.length ? (i = typeof m == "function" ? m : qi(!!m), f) : i;
  }, f.on = function() {
    var m = r.on.apply(r, arguments);
    return m === r ? f : m;
  }, f.clickDistance = function(m) {
    return arguments.length ? (d = (m = +m) * m, f) : Math.sqrt(d);
  }, f;
}
var Un = /* @__PURE__ */ ((e) => (e.Line = "line", e.Handle = "handle", e))(Un || {});
function cI({ width: e, prevWidth: t, height: n, prevHeight: i, invertX: o, invertY: r }) {
  const s = e - t, a = n - i, l = [s > 0 ? 1 : s < 0 ? -1 : 0, a > 0 ? 1 : a < 0 ? -1 : 0];
  return s && o && (l[0] = l[0] * -1), a && r && (l[1] = l[1] * -1), l;
}
const dI = {
  [Un.Line]: "right",
  [Un.Handle]: "bottom-right"
}, fI = {
  [Un.Line]: "borderColor",
  [Un.Handle]: "backgroundColor"
}, pI = {
  name: "ResizeControl",
  compatConfig: { MODE: 3 }
}, pd = /* @__PURE__ */ Ce({
  ...pI,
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
    let d = o, f = i;
    const h = De(() => n.position ?? dI[n.variant]), w = W(() => h.value.split("-")), k = De(() => n.color ? { [fI[n.variant]]: n.color } : {}), g = De(() => n.variant === Un.Handle), E = W(() => g.value && n.autoScale ? `${Math.max(1 / a.value.zoom, 1)}` : void 0);
    return rp((x) => {
      if (!u.value || !n.nodeId)
        return;
      const $ = ai(u.value), m = h.value.includes("right") || h.value.includes("left"), M = h.value.includes("bottom") || h.value.includes("top"), y = h.value.includes("left"), P = h.value.includes("top"), N = uI().on("start", (R) => {
        const A = r(n.nodeId), { xSnapped: z, ySnapped: O } = c(R);
        f = {
          width: A?.dimensions.width ?? 0,
          height: A?.dimensions.height ?? 0,
          x: A?.position.x ?? 0,
          y: A?.position.y ?? 0
        }, d = {
          ...f,
          pointerX: z,
          pointerY: O,
          aspectRatio: f.width / f.height
        }, t("resizeStart", { event: R, params: f });
      }).on("drag", (R) => {
        var A;
        const { xSnapped: z, ySnapped: O } = c(R), J = r(n.nodeId);
        if (J) {
          const _ = [], {
            pointerX: I,
            pointerY: S,
            width: D,
            height: L,
            x: U,
            y: te,
            aspectRatio: Q
          } = d, { x: le, y: Z, width: ie, height: ne } = f, ee = Math.floor(m ? z - I : 0), X = Math.floor(M ? O - S : 0);
          let q = un(D + (y ? -ee : ee), n.minWidth, n.maxWidth), ce = un(L + (P ? -X : X), n.minHeight, n.maxHeight);
          if (n.keepAspectRatio) {
            const F = q / ce;
            let T = Q;
            typeof n.keepAspectRatio == "number" && F !== n.keepAspectRatio && (T = n.keepAspectRatio);
            const H = m && M, K = m && !M, pe = M && !m;
            q = F <= T && H || pe ? ce * T : q, ce = F > T && H || K ? q / T : ce, q >= n.maxWidth ? (q = n.maxWidth, ce = n.maxWidth / T) : q <= n.minWidth && (q = n.minWidth, ce = n.minWidth / T), ce >= n.maxHeight ? (ce = n.maxHeight, q = n.maxHeight * T) : ce <= n.minHeight && (ce = n.minHeight, q = n.minHeight * T);
          }
          const be = q !== ie, Ae = ce !== ne;
          if (y || P) {
            const F = y ? U - (q - D) : U, T = P ? te - (ce - L) : te, H = F !== le && be, K = T !== Z && Ae;
            if (H || K) {
              const pe = {
                id: J.id,
                type: "position",
                from: J.position,
                position: {
                  x: H ? F : le,
                  y: K ? T : Z
                }
              };
              _.push(pe), f.x = pe.position.x, f.y = pe.position.y;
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
            _.push(F), f.width = q, f.height = ce;
          }
          if (_.length === 0)
            return;
          const we = cI({
            width: f.width,
            prevWidth: ie,
            height: f.height,
            prevHeight: ne,
            invertX: y,
            invertY: P
          }), xe = { ...f, direction: we };
          if (((A = n.shouldResize) == null ? void 0 : A.call(n, R, xe)) === !1)
            return;
          t("resize", { event: R, params: xe }), s.nodesChange(_);
        }
      }).on("end", (R) => {
        if (n.nodeId) {
          const A = {
            id: n.nodeId,
            type: "dimensions",
            resizing: !1
          };
          t("resizeEnd", { event: R, params: f }), s.nodesChange([A]);
        }
      });
      $.call(N), x(() => {
        $.on(".drag", null);
      });
    }), (x, $) => (b(), C("div", {
      ref_key: "resizeControlRef",
      ref: u,
      class: _e(["vue-flow__resize-control", [...w.value, x.variant, p(l)]]),
      style: Ge({
        ...k.value,
        scale: E.value
      })
    }, [
      Ye(x.$slots, "default")
    ], 6));
  }
}), hI = {
  name: "NodeResizer",
  compatConfig: { MODE: 3 },
  inheritAttrs: !1
}, Qh = /* @__PURE__ */ Ce({
  ...hI,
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
    const n = e, { findNode: i, emits: o } = Ue(), r = ["top-left", "top-right", "bottom-left", "bottom-right"], s = ["top", "right", "bottom", "left"], a = Tt(su, null), l = De(() => typeof n.nodeId == "string" ? n.nodeId : a), c = W(() => i(l.value));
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
      ([u, d, f, h, w]) => {
        const k = c.value;
        if (k && w) {
          const g = {
            id: k.id,
            type: "dimensions",
            updateStyle: !0,
            dimensions: {
              width: k.dimensions.width,
              height: k.dimensions.height
            }
          };
          u && k.dimensions.width < u && (g.dimensions.width = u), d && k.dimensions.height < d && (g.dimensions.height = d), f && k.dimensions.width > f && (g.dimensions.width = f), h && k.dimensions.height > h && (g.dimensions.height = h), (g.dimensions.width !== k.dimensions.width || g.dimensions.height !== k.dimensions.height) && o.nodesChange([g]);
        }
      },
      { flush: "post", immediate: !0 }
    ), (u, d) => u.isVisible ? (b(), C(de, { key: 0 }, [
      (b(), C(de, null, Me(s, (f) => V(pd, {
        key: f,
        class: _e(u.lineClassName),
        style: Ge(u.lineStyle),
        "node-id": l.value,
        position: f,
        variant: p(Un).Line,
        color: u.color,
        "min-width": u.minWidth,
        "min-height": u.minHeight,
        "max-width": u.maxWidth,
        "max-height": u.maxHeight,
        "should-resize": u.shouldResize,
        "keep-aspect-ratio": u.keepAspectRatio,
        "auto-scale": u.autoScale,
        onResizeStart: d[0] || (d[0] = (h) => t("resizeStart", h)),
        onResize: d[1] || (d[1] = (h) => t("resize", h)),
        onResizeEnd: d[2] || (d[2] = (h) => t("resizeEnd", h))
      }, null, 8, ["class", "style", "node-id", "position", "variant", "color", "min-width", "min-height", "max-width", "max-height", "should-resize", "keep-aspect-ratio", "auto-scale"])), 64)),
      (b(), C(de, null, Me(r, (f) => V(pd, {
        key: f,
        class: _e(u.handleClassName),
        style: Ge(u.handleStyle),
        "node-id": l.value,
        position: f,
        color: u.color,
        "min-width": u.minWidth,
        "min-height": u.minHeight,
        "max-width": u.maxWidth,
        "max-height": u.maxHeight,
        "should-resize": u.shouldResize,
        "keep-aspect-ratio": u.keepAspectRatio,
        "auto-scale": u.autoScale,
        onResizeStart: d[3] || (d[3] = (h) => t("resizeStart", h)),
        onResize: d[4] || (d[4] = (h) => t("resize", h)),
        onResizeEnd: d[5] || (d[5] = (h) => t("resizeEnd", h))
      }, null, 8, ["class", "style", "node-id", "position", "color", "min-width", "min-height", "max-width", "max-height", "should-resize", "keep-aspect-ratio", "auto-scale"])), 64))
    ], 64)) : Y("", !0);
  }
}), fu = [
  { key: "amber", hue: "var(--wf-amber)" },
  { key: "teal", hue: "var(--wf-teal)" },
  { key: "blue", hue: "var(--wf-blue)" },
  { key: "violet", hue: "var(--wf-violet)" },
  { key: "rose", hue: "var(--wf-rose)" },
  { key: "slate", hue: "var(--wf-muted)" }
];
function vI(e) {
  return fu.find((t) => t.key === e)?.hue || "var(--wf-amber)";
}
function pu(e) {
  return `wf-note--${fu.find((n) => n.key === e)?.key || "amber"}`;
}
const ev = 200, tv = 120, nv = "wfPersistNoteSize";
function ov(e, t) {
  const n = W(() => vI(t().color)), i = Tt(nv, null);
  function o(r) {
    const s = r.params;
    i?.(e, s.x, s.y, s.width, s.height);
  }
  return { hue: n, onResizeEnd: o };
}
const gI = ["source"], mI = {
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
      Gr("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
      });
    }), (o, r) => (b(), C(de, null, [
      V(p(Qh), {
        "min-width": p(ev),
        "min-height": p(tv),
        "is-visible": !!e.selected,
        color: p(n),
        onResizeEnd: p(i)
      }, null, 8, ["min-width", "min-height", "is-visible", "color", "onResizeEnd"]),
      v("div", {
        class: _e(["wf-note", [e.selected && "wf-note--selected", p(pu)(e.data.color)]])
      }, [
        t.data.text ? (b(), C("wc-render-markdown", {
          key: 0,
          class: "wf-note-md",
          source: t.data.text
        }, null, 8, gI)) : (b(), C("div", mI, "Empty note — write markdown in the panel"))
      ], 2)
    ], 64));
  }
}), yI = { class: "wf-frame-title" }, rv = /* @__PURE__ */ Ce({
  __name: "FrameNode",
  props: {
    id: {},
    data: {},
    selected: { type: Boolean }
  },
  setup(e) {
    const t = e, { hue: n, onResizeEnd: i } = ov(t.id, () => t.data), o = W(() => (t.data.text || "").split(`
`)[0]?.trim() || "");
    return (r, s) => (b(), C(de, null, [
      V(p(Qh), {
        "min-width": p(ev),
        "min-height": p(tv),
        "is-visible": !!e.selected,
        color: p(n),
        onResizeEnd: p(i)
      }, null, 8, ["min-width", "min-height", "is-visible", "color", "onResizeEnd"]),
      v("div", {
        class: _e(["wf-frame", [e.selected && "wf-frame--selected", p(pu)(e.data.color)]])
      }, [
        v("div", yI, j(o.value || "Frame"), 1)
      ], 2)
    ], 64));
  }
}), wI = { class: "wf-container-head" }, bI = { class: "wf-container-kind" }, kI = {
  key: 0,
  class: "wf-container-label"
}, sv = /* @__PURE__ */ Ce({
  __name: "ContainerNode",
  props: {
    data: {}
  },
  setup(e) {
    return (t, n) => (b(), C("div", {
      class: _e(["wf-container", `wf-container--${e.data.kind}`])
    }, [
      v("div", wI, [
        V(p(se), {
          icon: e.data.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"]),
        v("span", bI, j(e.data.kind === "cycle" ? "Loop" : "For each"), 1),
        e.data.label ? (b(), C("span", kI, j(e.data.label), 1)) : Y("", !0)
      ])
    ], 2));
  }
});
function _I(e, t, n, i, o, r, s = 1) {
  const a = n - e, l = i - t, c = Math.max(Math.hypot(a, l), 1);
  let u = -l / c, d = a / c;
  d > 0 && (u = -u, d = -d);
  const f = 48 / Math.max(s, 0.1);
  return {
    x: e + a * 0.35 + u * f,
    y: t + l * 0.35 + d * f
  };
}
function Ar(e, t) {
  return Lt(e) || t === "error" ? "err" : uu(e);
}
function $I(e, t, n, i, o) {
  const s = t + 14, a = Math.max(o, e + 20), l = i - s, c = l >= 0 ? 1 : -1;
  if (Math.abs(l) < 20) {
    const f = i, h = Math.min(10, Math.max(4, Math.abs(f - t) / 2));
    return { path: `M ${e} ${t} L ${e} ${f - h} Q ${e} ${f} ${e + h} ${f} L ${n} ${i}`, labelX: (e + n) / 2, labelY: f, isBus: !0 };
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
function EI(e, t, n, i, o, r = 20) {
  const a = t + 14, l = i - Math.max(16, r);
  if (l <= a + 20) {
    const [f, h, w] = ls({
      sourceX: e,
      sourceY: t,
      sourcePosition: Ee.Bottom,
      targetX: n,
      targetY: i,
      targetPosition: Ee.Top
    });
    return { path: f, labelX: h, labelY: w, isBus: !1 };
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
function xI(e) {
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
    const k = c != null ? Math.min(o - 36, Math.max(c, t + 28)) : (t + o) / 2;
    return $I(t, n, o, r, k);
  }
  if (u != null && i === Ee.Bottom && s === Ee.Top && r - n > 150)
    return EI(t, n, o, r, u, d);
  const [f, h, w] = ls({
    sourceX: t,
    sourceY: n,
    sourcePosition: i,
    targetX: o,
    targetY: r,
    targetPosition: s,
    curvature: a
  });
  return { path: f, labelX: h, labelY: w, isBus: !1 };
}
const SI = ["d"], CI = ["title"], av = /* @__PURE__ */ Ce({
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
    const t = e, { getViewport: n } = Ue(), i = Tt(cu, null), o = W(() => {
      const x = t.data?.targetOffset || 0;
      return (t.targetPosition || Ee.Top) === Ee.Top ? t.targetX + x : t.targetX;
    }), r = W(() => xI({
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
      const x = i?.activePortKey.value || null, $ = i?.hoveredNodeId.value || (x ? x.split(":")[0] : null), m = `${t.source}:${t.data?.sourcePort || ""}`, M = !!x && x === m, y = !!$ && (t.source === $ || t.target === $), P = t.data?.dimmed === !0 || !!x && !M || !x && !!$ && !y, N = t.data?.highlighted === !0 || M || !x && y;
      return { dimmed: P, highlighted: N };
    }), u = W(() => t.data?.tone === "err" && !c.value.dimmed), d = W(() => i?.hoveredEdgeId.value === t.id), f = W(() => !i?.readOnly.value && !l.value), h = W(() => d.value || t.selected === !0), w = W(() => _I(
      t.sourceX,
      t.sourceY,
      o.value,
      t.targetY,
      r.value.labelX,
      r.value.labelY,
      n().zoom
    ));
    function k(x) {
      x.stopPropagation(), i?.onEdgeInsert(t.id, { x: x.clientX, y: x.clientY });
    }
    function g() {
      i?.onEdgeHover(t.id);
    }
    function E() {
      i?.hoveredEdgeId.value === t.id && i.onEdgeHover(null);
    }
    return (x, $) => (b(), C(de, null, [
      v("g", {
        class: _e([c.value.dimmed && "wf-edge--dim", c.value.highlighted && "wf-edge--highlight"])
      }, [
        u.value ? (b(), C("path", {
          key: 0,
          d: r.value.path,
          class: "wf-edge-halo",
          fill: "none"
        }, null, 8, SI)) : Y("", !0),
        V(p(yi), {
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
      l.value ? (b(), ue(p(Gs), { key: 0 }, {
        default: ae(() => [
          v("span", {
            class: "wf-edge-run-pill",
            style: Ge({ transform: `translate(-50%, -50%) translate(${r.value.labelX}px, ${r.value.labelY}px)` })
          }, j(l.value), 5)
        ]),
        _: 1
      })) : Y("", !0),
      f.value ? (b(), ue(p(Gs), { key: 1 }, {
        default: ae(() => [
          v("button", {
            type: "button",
            class: _e(["wf-edge-insert-btn", { "is-visible": h.value }]),
            title: "Insert step on this connection",
            "aria-label": "Insert step on this connection",
            style: Ge({ transform: `translate(-50%, -50%) translate(${r.value.labelX}px, ${r.value.labelY}px)` }),
            onMouseenter: g,
            onMouseleave: E,
            onClick: k
          }, [
            V(p(se), {
              icon: "tabler:plus",
              "aria-hidden": "true"
            })
          ], 38)
        ]),
        _: 1
      })) : Y("", !0),
      s.value || a.value ? (b(), ue(p(Gs), { key: 2 }, {
        default: ae(() => [
          v("span", {
            class: _e(["wf-edge-completeness-badge", a.value && "is-contract-unavailable"]),
            title: a.value ? "This step’s input fields are unavailable" : `${s.value} required field${s.value === 1 ? "" : "s"} need mapping`,
            style: Ge({ transform: `translate(-50%, -50%) translate(${w.value.x}px, ${w.value.y}px)` })
          }, j(a.value ? "!" : s.value), 15, CI)
        ]),
        _: 1
      })) : Y("", !0)
    ], 64));
  }
});
function Et(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : null;
}
function vo(e) {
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
function hu(e) {
  const t = e.type;
  return typeof t == "string" && t ? t : Array.isArray(t) && t.length && typeof t[0] == "string" ? t[0] : Et(e.properties) ? "object" : "any";
}
function lv(e, t, n, i, o) {
  const r = Et(e.properties);
  if (!r) return [];
  const s = [];
  for (const [a, l] of Object.entries(r)) {
    const c = Et(l) || {}, u = n ? `${n}.${a}` : a, d = hu(c), f = d === "object" && Et(c.properties) && i + 1 < o ? lv(c, t, u, i + 1, o) : [];
    s.push({
      name: a,
      path: u,
      expr: `${t}.${u}`,
      type: d,
      description: typeof c.description == "string" ? c.description : void 0,
      depth: i,
      children: f,
      expandable: f.length > 0
    });
  }
  return s;
}
function uv(e, t = "output", n = 4) {
  const i = vo(e);
  return i ? lv(i, t, "", 0, n) : [];
}
function NI(e, t = "output") {
  const n = vo(e);
  if (!n || Et(n.properties)) return null;
  const i = hu(n);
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
  const t = vo(e);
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
function II(e, t) {
  const n = e ?? "";
  if (t === "number" || t === "integer") {
    const i = Number(n);
    return Number.isFinite(i) && n.trim() !== "" ? String(i) : "0";
  }
  return t === "boolean" ? n === "true" || n === "1" ? "true" : "false" : JSON.stringify(String(n));
}
function cv(e) {
  return e.mode === "skip" ? null : e.mode === "expr" ? (e.value || "").trim() || null : (e.value ?? "") === "" ? null : II(e.value, e.type);
}
function bl(e) {
  const t = [];
  for (const n of e) {
    if (!n.key) continue;
    const i = cv(n);
    i !== null && t.push(`${n.key}: ${i}`);
  }
  return t.length ? `{ ${t.join(", ")} }` : "";
}
function MI(e) {
  return e.map((t) => ({ key: t.key, mode: t.required ? "static" : "skip", value: "", type: t.type }));
}
function vu(e, t) {
  const n = new Map(t.map((o) => [o.key, o])), i = [];
  for (const o of e) {
    if (!o.required) continue;
    const r = n.get(o.key);
    (!r || cv(r) === null) && i.push(o.title || o.key);
  }
  return i;
}
function TI(e, t) {
  const n = vu(e, t);
  return n.length ? `${n.length} required field${n.length === 1 ? "" : "s"} unmapped` : "";
}
function dv(e, t, n = "output") {
  const i = vo(e), o = i ? Et(i.properties) : null;
  if (!o) return [];
  const r = [];
  for (const s of bi(t)) {
    const a = Et(o[s.key]);
    if (!a) continue;
    const l = hu(a), c = s.type || "any";
    gu(l, c) && r.push({ key: s.key, mode: "expr", value: `${n}.${s.key}`, type: s.type });
  }
  return r;
}
function gu(e, t) {
  if (e === t) return !0;
  const n = /* @__PURE__ */ new Set(["number", "integer"]);
  return !!(n.has(e) && n.has(t) || e === "any" || t === "any");
}
function OI(e, t) {
  return !e || !t || e === "any" || t === "any" ? "neutral" : gu(e, t) ? "ok" : "mismatch";
}
function mu(e) {
  const t = (i) => {
    const o = i.trim();
    return !o || o === "input" || o === "output" ? "" : o;
  };
  if (typeof e == "string") return t(e);
  const n = Et(e);
  return n && typeof n.expr == "string" ? t(n.expr) : "";
}
function AI(e, t, n) {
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
function RI(e, t) {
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
function DI(e) {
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
  const i = RI(n, ",");
  if (i === null) return null;
  const o = [];
  for (const r of i) {
    const s = r.trim();
    if (!s) continue;
    const a = DI(s);
    if (a < 0) return null;
    let l = s.slice(0, a).trim();
    const c = s.slice(a + 1).trim();
    if (!c || ((l.startsWith('"') && l.endsWith('"') || l.startsWith("'") && l.endsWith("'")) && (l = l.slice(1, -1)), !/^[A-Za-z_$][A-Za-z0-9_$]*$/.test(l))) return null;
    o.push({ key: l, rhs: c });
  }
  return o;
}
function kl(e, t) {
  const n = bi(e), i = MI(n), o = (t || "").trim();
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
const hd = 500, PI = new Set(Object.values(Sp));
function pv(e) {
  const t = mu(e);
  return t ? AI(t, "input", "output") : "";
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
const LI = /* @__PURE__ */ new Set([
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
function BI(e) {
  return typeof e == "string" && LI.has(e) ? e : null;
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
  const t = String(e.id || ""), n = BI(e.kind);
  if (!t || !n) return null;
  const i = { id: t, kind: n, title: String(e.title ?? "Step") };
  e.ref != null && (i.ref = String(e.ref)), e.ref_label != null && (i.ref_label = String(e.ref_label)), e.config != null && (i.config = kt(e.config));
  for (const o of Kr)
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
function ur(e, t) {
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
      for (const s of Kr)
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
function Rr(e, t) {
  for (const n of t) ur(e, { type: Sp[n.type], body: n.body });
}
class VI {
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
      for (const t of this.pending.values()) Rr(this.doc, t);
      this.pending.size || (this.confirmed = null);
    }
  }
  // Reset to a fetched /state snapshot. It reflects everything at or below its
  // head_seq; confirmed events and undo/redo cursors beyond that stay in the doc.
  reset(t) {
    const { canUndo: n, canRedo: i } = this.doc;
    this.doc = vv(t), this.doc.headSeq >= this.historySeq ? this.historySeq = this.doc.headSeq : Object.assign(this.doc, { canUndo: n, canRedo: i }), this.tail = this.tail.filter((o) => o.seq > this.doc.headSeq);
    for (const o of this.tail)
      ur(this.doc, o), this.advanceHead(o);
    this.lastAppliedSeq = this.doc.headSeq, this.echoes = [], this.confirmed = this.pending.size ? this.doc : null, this.projectPending();
  }
  // The server command/event mapping identifies definition edits. Publication and
  // restore markers advance only the raw head and refresh version metadata.
  advanceHead(t) {
    t.seq > this.doc.headSeq && (this.doc.headSeq = t.seq), PI.has(t.type) && t.seq > this.doc.definitionEditSeq && (this.doc.definitionEditSeq = t.seq);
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
          this.confirmed && ur(this.doc, l), this.lastAppliedSeq = l.seq, this.advanceHead(l);
          continue;
        }
      }
      const c = ur(this.doc, l);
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
function FI({ engine: e, request: t, rebuild: n, recover: i, checkpoint: o }) {
  const r = [];
  let s = null, a = null, l = !1;
  const c = () => o?.([...s ? [s.commands] : [], ...r.map((k) => k.commands)]);
  async function u() {
    for (; r.length; ) {
      const k = r.shift();
      s = k;
      try {
        c(), e.applyResponse(await t(k.commands), Date.now(), k.stage), k.resolve(!0), s = null, c(), n();
      } catch (g) {
        l = !0, r.unshift(k), s = null, await i(g);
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
  const w = Object.assign((k, g = !1) => {
    if (!k.length) return Promise.resolve(!0);
    const E = vd(k);
    let x;
    if (E) {
      for (let $ = r.length - 1; $ >= 0; $--) {
        const m = vd(r[$].commands);
        if (!m) break;
        if (m === E) {
          x = r[$];
          break;
        }
      }
      if (!x && !r.length && s && ui(s.commands, k)) return s.done;
    }
    if (x) {
      const $ = [{ ...k[0], body: { ...x.commands[0].body, ...k[0].body } }];
      if (ui(x.commands, $)) return x.done;
      e.rejectCommands(x.stage), x.commands = $, x.stage = e.stageCommands($);
    } else {
      let $;
      const m = new Promise((M) => {
        $ = M;
      });
      x = { commands: k, stage: e.stageCommands(k), done: m, resolve: $ }, r.push(x);
    }
    try {
      c();
    } catch ($) {
      return l = !0, i($).then(() => {
        for (const m of r) m.resolve(!1);
      }), x.done;
    }
    return n(g), l ? x.resolve(!1) : d(), x.done;
  }, { flush: async () => {
    do
      if (!await d()) return !1;
    while (s || r.length);
    return !0;
  }, pending: !1 });
  return Object.defineProperty(w, "pending", { get: () => !!s || r.length > 0 }), w;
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
const zI = new Set(Object.values(He));
function HI(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return typeof t.type == "string" && zI.has(t.type) && !!t.body && typeof t.body == "object" && !Array.isArray(t.body);
}
class UI {
  constructor(t, n, i) {
    this.storage = i, this.key = `kickside.workflow-edits.v1:${encodeURIComponent(t)}:${encodeURIComponent(n)}`;
  }
  key;
  write(t) {
    t.length ? this.storage.setItem(this.key, JSON.stringify(gd(t))) : this.storage.removeItem(this.key);
  }
  read(t) {
    const n = JSON.parse(this.storage.getItem(this.key) ?? "[]");
    if (!Array.isArray(n) || !n.every((o) => Array.isArray(o) && o.every(HI)))
      throw new Error("Invalid pending Workflow edits. The recovery record has been retained.");
    const i = JSON.parse(JSON.stringify(t));
    return gd(n).flatMap((o) => {
      const r = o.filter((a) => {
        const l = String(a.body.id || "");
        return a.type === He.NODE_ADD ? !i.nodes[l] : a.type === He.EDGE_ADD ? !i.edges[l] : a.type === He.NOTE_ADD ? !i.notes[l] : !0;
      }), s = JSON.parse(JSON.stringify(i));
      return Rr(i, r), ui(s, i) ? [] : [r];
    });
  }
}
const Dr = /* @__PURE__ */ new Map();
async function qI(e) {
  const t = Dr.get(e);
  t && await t.flush();
}
function WI(e, t) {
  Dr.set(e, t);
}
function jI(e, t) {
  const n = () => {
    e.flush();
  }, i = () => {
    document.visibilityState === "hidden" && n();
  };
  je(() => {
    window.addEventListener("pagehide", n), document.addEventListener("visibilitychange", i);
  }), rt(() => {
    window.removeEventListener("pagehide", n), document.removeEventListener("visibilitychange", i), e.flush().then(() => {
      Dr.get(t()) === e && Dr.delete(t());
    });
  });
}
function bv(e) {
  const t = e.trim();
  return !t || /\s/.test(t) ? !1 : t.includes(":") ? !0 : /^[a-z0-9_-]+(\.[a-z0-9_-]+){2,}$/i.test(t);
}
function GI(e) {
  const t = e.split(":").pop() || e, n = t.split(".").pop() || t;
  return n.split("/").pop() || n;
}
function yu(e) {
  return e.replace(/[_-]+/g, " ").replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/\s+/g, " ").trim().split(" ").map((t) => t && t[0].toUpperCase() + t.slice(1)).join(" ");
}
function tt(e, t) {
  const n = (e || "").trim();
  if (n && !bv(n)) return n;
  const i = n || (t || "").trim();
  return i ? yu(GI(i)) || i : "";
}
function md(e) {
  return !!e && (typeof e.type == "string" || !!e.properties && typeof e.properties == "object");
}
function wu(e, t) {
  const n = rc(e), i = rc(t);
  if (!md(n) || !md(i)) return { status: "neutral" };
  const o = n.type, r = i.type;
  if (o && r && !Pw(o, r))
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
function YI(e, t) {
  return wu(e, t).status === "error" ? "needs-mapping" : "ok";
}
const kv = /* @__PURE__ */ new Set(["out-bottom", "out-right", "in-top", "in-left"]);
function Pr(e) {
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
function XI(e, t, n) {
  const i = bi(t), o = i.filter((u) => u.required).map((u) => u.title || u.key);
  if (!o.length) return { required: o, unmappedRequired: [] };
  const r = mu(e.transform), s = kl(t, r), a = r.trim() ? [] : dv(n, t), l = new Map(a.map((u) => [u.key, u])), c = s.rows.map((u) => l.get(u.key) || u);
  return {
    required: o,
    unmappedRequired: s.raw ? [] : vu(i, c)
  };
}
function KI(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var Zs, yd;
function bu() {
  if (yd) return Zs;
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
      var f = arguments, h = this;
      return u.forEach(function(w) {
        f.length > 1 ? h.setNode(w, d) : h.setNode(w);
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
        var f = (h) => d.removeEdge(d._edgeObjs[h]);
        delete this._nodes[u], this._isCompound && (this._removeFromParentsChildList(u), delete this._parent[u], this.children(u).forEach(function(h) {
          d.setParent(h);
        }), delete this._children[u]), Object.keys(this._in[u]).forEach(f), delete this._in[u], delete this._preds[u], Object.keys(this._out[u]).forEach(f), delete this._out[u], delete this._sucs[u], --this._nodeCount;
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
        for (var f = d; f !== void 0; f = this.parent(f))
          if (f === u)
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
        const h = new Set(d);
        for (var f of this.successors(u))
          h.add(f);
        return Array.from(h.values());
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
      var f = this;
      Object.entries(this._nodes).forEach(function([k, g]) {
        u(k) && d.setNode(k, g);
      }), Object.values(this._edgeObjs).forEach(function(k) {
        d.hasNode(k.v) && d.hasNode(k.w) && d.setEdge(k, f.edge(k));
      });
      var h = {};
      function w(k) {
        var g = f.parent(k);
        return g === void 0 || d.hasNode(g) ? (h[k] = g, g) : g in h ? h[g] : w(g);
      }
      return this._isCompound && d.nodes().forEach((k) => d.setParent(k, w(k))), d;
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
      var f = this, h = arguments;
      return u.reduce(function(w, k) {
        return h.length > 1 ? f.setEdge(w, k, d) : f.setEdge(w, k), k;
      }), this;
    }
    /**
     * Creates or updates the label for the edge (v, w) with the optionally supplied
     * name. If label is supplied it is set as the value for the edge. If label is not
     * supplied and the edge was created by this call then the default edge label will
     * be assigned. The name parameter is only useful with multigraphs.
     */
    setEdge() {
      var u, d, f, h, w = !1, k = arguments[0];
      typeof k == "object" && k !== null && "v" in k ? (u = k.v, d = k.w, f = k.name, arguments.length === 2 && (h = arguments[1], w = !0)) : (u = k, d = arguments[1], f = arguments[3], arguments.length > 2 && (h = arguments[2], w = !0)), u = "" + u, d = "" + d, f !== void 0 && (f = "" + f);
      var g = s(this._isDirected, u, d, f);
      if (Object.hasOwn(this._edgeLabels, g))
        return w && (this._edgeLabels[g] = h), this;
      if (f !== void 0 && !this._isMultigraph)
        throw new Error("Cannot set a named edge when isMultigraph = false");
      this.setNode(u), this.setNode(d), this._edgeLabels[g] = w ? h : this._defaultEdgeLabelFn(u, d, f);
      var E = a(this._isDirected, u, d, f);
      return u = E.v, d = E.w, Object.freeze(E), this._edgeObjs[g] = E, o(this._preds[d], u), o(this._sucs[u], d), this._in[d][g] = E, this._out[u][g] = E, this._edgeCount++, this;
    }
    /**
     * Gets the label for the specified edge.
     * Complexity: O(1).
     */
    edge(u, d, f) {
      var h = arguments.length === 1 ? l(this._isDirected, arguments[0]) : s(this._isDirected, u, d, f);
      return this._edgeLabels[h];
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
    hasEdge(u, d, f) {
      var h = arguments.length === 1 ? l(this._isDirected, arguments[0]) : s(this._isDirected, u, d, f);
      return Object.hasOwn(this._edgeLabels, h);
    }
    /**
     * Removes the specified edge from the graph. No subgraphs are considered.
     * Complexity: O(1).
     */
    removeEdge(u, d, f) {
      var h = arguments.length === 1 ? l(this._isDirected, arguments[0]) : s(this._isDirected, u, d, f), w = this._edgeObjs[h];
      return w && (u = w.v, d = w.w, delete this._edgeLabels[h], delete this._edgeObjs[h], r(this._preds[d], u), r(this._sucs[u], d), delete this._in[d][h], delete this._out[u][h], this._edgeCount--), this;
    }
    /**
     * Return all edges that point to the node v. Optionally filters those edges down to just those
     * coming from node u. Behavior is undefined for undirected graphs - use nodeEdges instead.
     * Complexity: O(|E|).
     */
    inEdges(u, d) {
      var f = this._in[u];
      if (f) {
        var h = Object.values(f);
        return d ? h.filter((w) => w.v === d) : h;
      }
    }
    /**
     * Return all edges that are pointed at by node v. Optionally filters those edges down to just
     * those point to w. Behavior is undefined for undirected graphs - use nodeEdges instead.
     * Complexity: O(|E|).
     */
    outEdges(u, d) {
      var f = this._out[u];
      if (f) {
        var h = Object.values(f);
        return d ? h.filter((w) => w.w === d) : h;
      }
    }
    /**
     * Returns all edges to or from node v regardless of direction. Optionally filters those edges
     * down to just those between nodes v and w regardless of direction.
     * Complexity: O(|E|).
     */
    nodeEdges(u, d) {
      var f = this.inEdges(u, d);
      if (f)
        return f.concat(this.outEdges(u, d));
    }
  }
  function o(c, u) {
    c[u] ? c[u]++ : c[u] = 1;
  }
  function r(c, u) {
    --c[u] || delete c[u];
  }
  function s(c, u, d, f) {
    var h = "" + u, w = "" + d;
    if (!c && h > w) {
      var k = h;
      h = w, w = k;
    }
    return h + n + w + n + (f === void 0 ? e : f);
  }
  function a(c, u, d, f) {
    var h = "" + u, w = "" + d;
    if (!c && h > w) {
      var k = h;
      h = w, w = k;
    }
    var g = { v: h, w };
    return f && (g.name = f), g;
  }
  function l(c, u) {
    return s(c, u.v, u.w, u.name);
  }
  return Zs = i, Zs;
}
var Js, wd;
function ZI() {
  return wd || (wd = 1, Js = "2.2.4"), Js;
}
var Qs, bd;
function JI() {
  return bd || (bd = 1, Qs = {
    Graph: bu(),
    version: ZI()
  }), Qs;
}
var ea, kd;
function QI() {
  if (kd) return ea;
  kd = 1;
  var e = bu();
  ea = {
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
  return ea;
}
var ta, _d;
function eM() {
  if (_d) return ta;
  _d = 1, ta = e;
  function e(t) {
    var n = {}, i = [], o;
    function r(s) {
      Object.hasOwn(n, s) || (n[s] = !0, o.push(s), t.successors(s).forEach(r), t.predecessors(s).forEach(r));
    }
    return t.nodes().forEach(function(s) {
      o = [], r(s), o.length && i.push(o);
    }), i;
  }
  return ta;
}
var na, $d;
function $v() {
  if ($d) return na;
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
  return na = e, na;
}
var oa, Ed;
function Ev() {
  if (Ed) return oa;
  Ed = 1;
  var e = $v();
  oa = n;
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
    var l = {}, c = new e(), u, d, f = function(h) {
      var w = h.v !== u ? h.v : h.w, k = l[w], g = s(h), E = d.distance + g;
      if (g < 0)
        throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + h + " Weight: " + g);
      E < k.distance && (k.distance = E, k.predecessor = u, c.decrease(w, E));
    };
    for (o.nodes().forEach(function(h) {
      var w = h === r ? 0 : Number.POSITIVE_INFINITY;
      l[h] = { distance: w }, c.add(h, w);
    }); c.size() > 0 && (u = c.removeMin(), d = l[u], d.distance !== Number.POSITIVE_INFINITY); )
      a(u).forEach(f);
    return l;
  }
  return oa;
}
var ia, xd;
function tM() {
  if (xd) return ia;
  xd = 1;
  var e = Ev();
  ia = t;
  function t(n, i, o) {
    return n.nodes().reduce(function(r, s) {
      return r[s] = e(n, s, i, o), r;
    }, {});
  }
  return ia;
}
var ra, Sd;
function xv() {
  if (Sd) return ra;
  Sd = 1, ra = e;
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
  return ra;
}
var sa, Cd;
function nM() {
  if (Cd) return sa;
  Cd = 1;
  var e = xv();
  sa = t;
  function t(n) {
    return e(n).filter(function(i) {
      return i.length > 1 || i.length === 1 && n.hasEdge(i[0], i[0]);
    });
  }
  return sa;
}
var aa, Nd;
function oM() {
  if (Nd) return aa;
  Nd = 1, aa = t;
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
        a.forEach(function(f) {
          var h = d[l], w = c[f], k = d[f], g = h.distance + w.distance;
          g < k.distance && (k.distance = g, k.predecessor = w.predecessor);
        });
      });
    }), s;
  }
  return aa;
}
var la, Id;
function Sv() {
  if (Id) return la;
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
  return la = e, e.CycleException = t, la;
}
var ua, Md;
function iM() {
  if (Md) return ua;
  Md = 1;
  var e = Sv();
  ua = t;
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
  return ua;
}
var ca, Td;
function Cv() {
  if (Td) return ca;
  Td = 1, ca = e;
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
  return ca;
}
var da, Od;
function rM() {
  if (Od) return da;
  Od = 1;
  var e = Cv();
  da = t;
  function t(n, i) {
    return e(n, i, "post");
  }
  return da;
}
var fa, Ad;
function sM() {
  if (Ad) return fa;
  Ad = 1;
  var e = Cv();
  fa = t;
  function t(n, i) {
    return e(n, i, "pre");
  }
  return fa;
}
var pa, Rd;
function aM() {
  if (Rd) return pa;
  Rd = 1;
  var e = bu(), t = $v();
  pa = n;
  function n(i, o) {
    var r = new e(), s = {}, a = new t(), l;
    function c(d) {
      var f = d.v === l ? d.w : d.v, h = a.priority(f);
      if (h !== void 0) {
        var w = o(d);
        w < h && (s[f] = l, a.decrease(f, w));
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
  return pa;
}
var ha, Dd;
function lM() {
  return Dd || (Dd = 1, ha = {
    components: eM(),
    dijkstra: Ev(),
    dijkstraAll: tM(),
    findCycles: nM(),
    floydWarshall: oM(),
    isAcyclic: iM(),
    postorder: rM(),
    preorder: sM(),
    prim: aM(),
    tarjan: xv(),
    topsort: Sv()
  }), ha;
}
var va, Pd;
function Mt() {
  if (Pd) return va;
  Pd = 1;
  var e = JI();
  return va = {
    Graph: e.Graph,
    json: QI(),
    alg: lM(),
    version: e.version
  }, va;
}
var ga, Ld;
function uM() {
  if (Ld) return ga;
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
  return ga = e, ga;
}
var ma, Bd;
function cM() {
  if (Bd) return ma;
  Bd = 1;
  let e = Mt().Graph, t = uM();
  ma = i;
  let n = () => 1;
  function i(c, u) {
    if (c.nodeCount() <= 1)
      return [];
    let d = s(c, u || n);
    return o(d.graph, d.buckets, d.zeroIdx).flatMap((h) => c.outEdges(h.v, h.w));
  }
  function o(c, u, d) {
    let f = [], h = u[u.length - 1], w = u[0], k;
    for (; c.nodeCount(); ) {
      for (; k = w.dequeue(); )
        r(c, u, d, k);
      for (; k = h.dequeue(); )
        r(c, u, d, k);
      if (c.nodeCount()) {
        for (let g = u.length - 2; g > 0; --g)
          if (k = u[g].dequeue(), k) {
            f = f.concat(r(c, u, d, k, !0));
            break;
          }
      }
    }
    return f;
  }
  function r(c, u, d, f, h) {
    let w = h ? [] : void 0;
    return c.inEdges(f.v).forEach((k) => {
      let g = c.edge(k), E = c.node(k.v);
      h && w.push({ v: k.v, w: k.w }), E.out -= g, a(u, d, E);
    }), c.outEdges(f.v).forEach((k) => {
      let g = c.edge(k), E = k.w, x = c.node(E);
      x.in -= g, a(u, d, x);
    }), c.removeNode(f.v), w;
  }
  function s(c, u) {
    let d = new e(), f = 0, h = 0;
    c.nodes().forEach((g) => {
      d.setNode(g, { v: g, in: 0, out: 0 });
    }), c.edges().forEach((g) => {
      let E = d.edge(g.v, g.w) || 0, x = u(g), $ = E + x;
      d.setEdge(g.v, g.w, $), h = Math.max(h, d.node(g.v).out += x), f = Math.max(f, d.node(g.w).in += x);
    });
    let w = l(h + f + 3).map(() => new t()), k = f + 1;
    return d.nodes().forEach((g) => {
      a(w, k, d.node(g));
    }), { graph: d, buckets: w, zeroIdx: k };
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
  return ma;
}
var ya, Vd;
function it() {
  if (Vd) return ya;
  Vd = 1;
  let e = Mt().Graph;
  ya = {
    addBorderNode: u,
    addDummyNode: t,
    applyWithChunking: h,
    asNonCompoundGraph: i,
    buildLayerMatrix: a,
    intersectRect: s,
    mapValues: y,
    maxRank: w,
    normalizeRanks: l,
    notime: E,
    partition: k,
    pick: M,
    predecessorWeights: r,
    range: m,
    removeEmptyRanks: c,
    simplify: n,
    successorWeights: o,
    time: g,
    uniqueId: $,
    zipObject: P
  };
  function t(N, R, A, z) {
    for (var O = z; N.hasNode(O); )
      O = $(z);
    return A.dummy = R, N.setNode(O, A), O;
  }
  function n(N) {
    let R = new e().setGraph(N.graph());
    return N.nodes().forEach((A) => R.setNode(A, N.node(A))), N.edges().forEach((A) => {
      let z = R.edge(A.v, A.w) || { weight: 0, minlen: 1 }, O = N.edge(A);
      R.setEdge(A.v, A.w, {
        weight: z.weight + O.weight,
        minlen: Math.max(z.minlen, O.minlen)
      });
    }), R;
  }
  function i(N) {
    let R = new e({ multigraph: N.isMultigraph() }).setGraph(N.graph());
    return N.nodes().forEach((A) => {
      N.children(A).length || R.setNode(A, N.node(A));
    }), N.edges().forEach((A) => {
      R.setEdge(A, N.edge(A));
    }), R;
  }
  function o(N) {
    let R = N.nodes().map((A) => {
      let z = {};
      return N.outEdges(A).forEach((O) => {
        z[O.w] = (z[O.w] || 0) + N.edge(O).weight;
      }), z;
    });
    return P(N.nodes(), R);
  }
  function r(N) {
    let R = N.nodes().map((A) => {
      let z = {};
      return N.inEdges(A).forEach((O) => {
        z[O.v] = (z[O.v] || 0) + N.edge(O).weight;
      }), z;
    });
    return P(N.nodes(), R);
  }
  function s(N, R) {
    let A = N.x, z = N.y, O = R.x - A, J = R.y - z, _ = N.width / 2, I = N.height / 2;
    if (!O && !J)
      throw new Error("Not possible to find intersection inside of the rectangle");
    let S, D;
    return Math.abs(J) * _ > Math.abs(O) * I ? (J < 0 && (I = -I), S = I * O / J, D = I) : (O < 0 && (_ = -_), S = _, D = _ * J / O), { x: A + S, y: z + D };
  }
  function a(N) {
    let R = m(w(N) + 1).map(() => []);
    return N.nodes().forEach((A) => {
      let z = N.node(A), O = z.rank;
      O !== void 0 && (R[O][z.order] = A);
    }), R;
  }
  function l(N) {
    let R = N.nodes().map((z) => {
      let O = N.node(z).rank;
      return O === void 0 ? Number.MAX_VALUE : O;
    }), A = h(Math.min, R);
    N.nodes().forEach((z) => {
      let O = N.node(z);
      Object.hasOwn(O, "rank") && (O.rank -= A);
    });
  }
  function c(N) {
    let R = N.nodes().map((_) => N.node(_).rank), A = h(Math.min, R), z = [];
    N.nodes().forEach((_) => {
      let I = N.node(_).rank - A;
      z[I] || (z[I] = []), z[I].push(_);
    });
    let O = 0, J = N.graph().nodeRankFactor;
    Array.from(z).forEach((_, I) => {
      _ === void 0 && I % J !== 0 ? --O : _ !== void 0 && O && _.forEach((S) => N.node(S).rank += O);
    });
  }
  function u(N, R, A, z) {
    let O = {
      width: 0,
      height: 0
    };
    return arguments.length >= 4 && (O.rank = A, O.order = z), t(N, "border", O, R);
  }
  function d(N, R = f) {
    const A = [];
    for (let z = 0; z < N.length; z += R) {
      const O = N.slice(z, z + R);
      A.push(O);
    }
    return A;
  }
  const f = 65535;
  function h(N, R) {
    if (R.length > f) {
      const A = d(R);
      return N.apply(null, A.map((z) => N.apply(null, z)));
    } else
      return N.apply(null, R);
  }
  function w(N) {
    const A = N.nodes().map((z) => {
      let O = N.node(z).rank;
      return O === void 0 ? Number.MIN_VALUE : O;
    });
    return h(Math.max, A);
  }
  function k(N, R) {
    let A = { lhs: [], rhs: [] };
    return N.forEach((z) => {
      R(z) ? A.lhs.push(z) : A.rhs.push(z);
    }), A;
  }
  function g(N, R) {
    let A = Date.now();
    try {
      return R();
    } finally {
      console.log(N + " time: " + (Date.now() - A) + "ms");
    }
  }
  function E(N, R) {
    return R();
  }
  let x = 0;
  function $(N) {
    var R = ++x;
    return N + ("" + R);
  }
  function m(N, R, A = 1) {
    R == null && (R = N, N = 0);
    let z = (J) => J < R;
    A < 0 && (z = (J) => R < J);
    const O = [];
    for (let J = N; z(J); J += A)
      O.push(J);
    return O;
  }
  function M(N, R) {
    const A = {};
    for (const z of R)
      N[z] !== void 0 && (A[z] = N[z]);
    return A;
  }
  function y(N, R) {
    let A = R;
    return typeof R == "string" && (A = (z) => z[R]), Object.entries(N).reduce((z, [O, J]) => (z[O] = A(J, O), z), {});
  }
  function P(N, R) {
    return N.reduce((A, z, O) => (A[z] = R[O], A), {});
  }
  return ya;
}
var wa, Fd;
function dM() {
  if (Fd) return wa;
  Fd = 1;
  let e = cM(), t = it().uniqueId;
  wa = {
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
  return wa;
}
var ba, zd;
function fM() {
  if (zd) return ba;
  zd = 1;
  let e = it();
  ba = {
    run: t,
    undo: i
  };
  function t(o) {
    o.graph().dummyChains = [], o.edges().forEach((r) => n(o, r));
  }
  function n(o, r) {
    let s = r.v, a = o.node(s).rank, l = r.w, c = o.node(l).rank, u = r.name, d = o.edge(r), f = d.labelRank;
    if (c === a + 1) return;
    o.removeEdge(r);
    let h, w, k;
    for (k = 0, ++a; a < c; ++k, ++a)
      d.points = [], w = {
        width: 0,
        height: 0,
        edgeLabel: d,
        edgeObj: r,
        rank: a
      }, h = e.addDummyNode(o, "edge", w, "_d"), a === f && (w.width = d.width, w.height = d.height, w.dummy = "edge-label", w.labelpos = d.labelpos), o.setEdge(s, h, { weight: d.weight }, u), k === 0 && o.graph().dummyChains.push(h), s = h;
    o.setEdge(s, l, { weight: d.weight }, u);
  }
  function i(o) {
    o.graph().dummyChains.forEach((r) => {
      let s = o.node(r), a = s.edgeLabel, l;
      for (o.setEdge(s.edgeObj, a); s.dummy; )
        l = o.successors(r)[0], o.removeNode(r), a.points.push({ x: s.x, y: s.y }), s.dummy === "edge-label" && (a.x = s.x, a.y = s.y, a.width = s.width, a.height = s.height), r = l, s = o.node(r);
    });
  }
  return ba;
}
var ka, Hd;
function Lr() {
  if (Hd) return ka;
  Hd = 1;
  const { applyWithChunking: e } = it();
  ka = {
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
  return ka;
}
var _a, Ud;
function Nv() {
  if (Ud) return _a;
  Ud = 1;
  var e = Mt().Graph, t = Lr().slack;
  _a = n;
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
        var d = u.v, f = c === d ? u.w : d;
        !s.hasNode(f) && !t(a, u) && (s.setNode(f, {}), s.setEdge(c, f, {}), l(f));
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
  return _a;
}
var $a, qd;
function pM() {
  if (qd) return $a;
  qd = 1;
  var e = Nv(), t = Lr().slack, n = Lr().longestPath, i = Mt().alg.preorder, o = Mt().alg.postorder, r = it().simplify;
  $a = s, s.initLowLimValues = u, s.initCutValues = a, s.calcCutValue = c, s.leaveEdge = f, s.enterEdge = h, s.exchangeEdges = w;
  function s(x) {
    x = r(x), n(x);
    var $ = e(x);
    u($), a($, x);
    for (var m, M; m = f($); )
      M = h($, x, m), w($, x, m, M);
  }
  function a(x, $) {
    var m = o(x, x.nodes());
    m = m.slice(0, m.length - 1), m.forEach((M) => l(x, $, M));
  }
  function l(x, $, m) {
    var M = x.node(m), y = M.parent;
    x.edge(m, y).cutvalue = c(x, $, m);
  }
  function c(x, $, m) {
    var M = x.node(m), y = M.parent, P = !0, N = $.edge(m, y), R = 0;
    return N || (P = !1, N = $.edge(y, m)), R = N.weight, $.nodeEdges(m).forEach((A) => {
      var z = A.v === m, O = z ? A.w : A.v;
      if (O !== y) {
        var J = z === P, _ = $.edge(A).weight;
        if (R += J ? _ : -_, g(x, m, O)) {
          var I = x.edge(m, O).cutvalue;
          R += J ? -I : I;
        }
      }
    }), R;
  }
  function u(x, $) {
    arguments.length < 2 && ($ = x.nodes()[0]), d(x, {}, 1, $);
  }
  function d(x, $, m, M, y) {
    var P = m, N = x.node(M);
    return $[M] = !0, x.neighbors(M).forEach((R) => {
      Object.hasOwn($, R) || (m = d(x, $, m, R, M));
    }), N.low = P, N.lim = m++, y ? N.parent = y : delete N.parent, m;
  }
  function f(x) {
    return x.edges().find(($) => x.edge($).cutvalue < 0);
  }
  function h(x, $, m) {
    var M = m.v, y = m.w;
    $.hasEdge(M, y) || (M = m.w, y = m.v);
    var P = x.node(M), N = x.node(y), R = P, A = !1;
    P.lim > N.lim && (R = N, A = !0);
    var z = $.edges().filter((O) => A === E(x, x.node(O.v), R) && A !== E(x, x.node(O.w), R));
    return z.reduce((O, J) => t($, J) < t($, O) ? J : O);
  }
  function w(x, $, m, M) {
    var y = m.v, P = m.w;
    x.removeEdge(y, P), x.setEdge(M.v, M.w, {}), u(x), a(x, $), k(x, $);
  }
  function k(x, $) {
    var m = x.nodes().find((y) => !$.node(y).parent), M = i(x, m);
    M = M.slice(1), M.forEach((y) => {
      var P = x.node(y).parent, N = $.edge(y, P), R = !1;
      N || (N = $.edge(P, y), R = !0), $.node(y).rank = $.node(P).rank + (R ? N.minlen : -N.minlen);
    });
  }
  function g(x, $, m) {
    return x.hasEdge($, m);
  }
  function E(x, $, m) {
    return m.low <= $.lim && $.lim <= m.lim;
  }
  return $a;
}
var Ea, Wd;
function hM() {
  if (Wd) return Ea;
  Wd = 1;
  var e = Lr(), t = e.longestPath, n = Nv(), i = pM();
  Ea = o;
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
  return Ea;
}
var xa, jd;
function vM() {
  if (jd) return xa;
  jd = 1, xa = e;
  function e(i) {
    let o = n(i);
    i.graph().dummyChains.forEach((r) => {
      let s = i.node(r), a = s.edgeObj, l = t(i, o, a.v, a.w), c = l.path, u = l.lca, d = 0, f = c[d], h = !0;
      for (; r !== a.w; ) {
        if (s = i.node(r), h) {
          for (; (f = c[d]) !== u && i.node(f).maxRank < s.rank; )
            d++;
          f === u && (h = !1);
        }
        if (!h) {
          for (; d < c.length - 1 && i.node(f = c[d + 1]).minRank <= s.rank; )
            d++;
          f = c[d];
        }
        i.setParent(r, f), r = i.successors(r)[0];
      }
    });
  }
  function t(i, o, r, s) {
    let a = [], l = [], c = Math.min(o[r].low, o[s].low), u = Math.max(o[r].lim, o[s].lim), d, f;
    d = r;
    do
      d = i.parent(d), a.push(d);
    while (d && (o[d].low > c || u > o[d].lim));
    for (f = d, d = s; (d = i.parent(d)) !== f; )
      l.push(d);
    return { path: a.concat(l.reverse()), lca: f };
  }
  function n(i) {
    let o = {}, r = 0;
    function s(a) {
      let l = r;
      i.children(a).forEach(s), o[a] = { low: l, lim: r++ };
    }
    return i.children().forEach(s), o;
  }
  return xa;
}
var Sa, Gd;
function gM() {
  if (Gd) return Sa;
  Gd = 1;
  let e = it();
  Sa = {
    run: t,
    cleanup: r
  };
  function t(s) {
    let a = e.addDummyNode(s, "root", {}, "_root"), l = i(s), c = Object.values(l), u = e.applyWithChunking(Math.max, c) - 1, d = 2 * u + 1;
    s.graph().nestingRoot = a, s.edges().forEach((h) => s.edge(h).minlen *= d);
    let f = o(s) + 1;
    s.children().forEach((h) => n(s, a, d, f, u, l, h)), s.graph().nodeRankFactor = d;
  }
  function n(s, a, l, c, u, d, f) {
    let h = s.children(f);
    if (!h.length) {
      f !== a && s.setEdge(a, f, { weight: 0, minlen: l });
      return;
    }
    let w = e.addBorderNode(s, "_bt"), k = e.addBorderNode(s, "_bb"), g = s.node(f);
    s.setParent(w, f), g.borderTop = w, s.setParent(k, f), g.borderBottom = k, h.forEach((E) => {
      n(s, a, l, c, u, d, E);
      let x = s.node(E), $ = x.borderTop ? x.borderTop : E, m = x.borderBottom ? x.borderBottom : E, M = x.borderTop ? c : 2 * c, y = $ !== m ? 1 : u - d[f] + 1;
      s.setEdge(w, $, {
        weight: M,
        minlen: y,
        nestingEdge: !0
      }), s.setEdge(m, k, {
        weight: M,
        minlen: y,
        nestingEdge: !0
      });
    }), s.parent(f) || s.setEdge(a, w, { weight: 0, minlen: u + d[f] });
  }
  function i(s) {
    var a = {};
    function l(c, u) {
      var d = s.children(c);
      d && d.length && d.forEach((f) => l(f, u + 1)), a[c] = u;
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
  return Sa;
}
var Ca, Yd;
function mM() {
  if (Yd) return Ca;
  Yd = 1;
  let e = it();
  Ca = t;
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
  return Ca;
}
var Na, Xd;
function yM() {
  if (Xd) return Na;
  Xd = 1, Na = {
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
  return Na;
}
var Ia, Kd;
function wM() {
  if (Kd) return Ia;
  Kd = 1;
  let e = it();
  Ia = t;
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
  return Ia;
}
var Ma, Zd;
function bM() {
  if (Zd) return Ma;
  Zd = 1;
  let e = it().zipObject;
  Ma = t;
  function t(i, o) {
    let r = 0;
    for (let s = 1; s < o.length; ++s)
      r += n(i, o[s - 1], o[s]);
    return r;
  }
  function n(i, o, r) {
    let s = e(r, r.map((f, h) => h)), a = o.flatMap((f) => i.outEdges(f).map((h) => ({ pos: s[h.w], weight: i.edge(h).weight })).sort((h, w) => h.pos - w.pos)), l = 1;
    for (; l < r.length; ) l <<= 1;
    let c = 2 * l - 1;
    l -= 1;
    let u = new Array(c).fill(0), d = 0;
    return a.forEach((f) => {
      let h = f.pos + l;
      u[h] += f.weight;
      let w = 0;
      for (; h > 0; )
        h % 2 && (w += u[h + 1]), h = h - 1 >> 1, u[h] += f.weight;
      d += f.weight * w;
    }), d;
  }
  return Ma;
}
var Ta, Jd;
function kM() {
  if (Jd) return Ta;
  Jd = 1, Ta = e;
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
  return Ta;
}
var Oa, Qd;
function _M() {
  if (Qd) return Oa;
  Qd = 1;
  let e = it();
  Oa = t;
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
  return Oa;
}
var Aa, ef;
function $M() {
  if (ef) return Aa;
  ef = 1;
  let e = it();
  Aa = t;
  function t(o, r) {
    let s = e.partition(o, (w) => Object.hasOwn(w, "barycenter")), a = s.lhs, l = s.rhs.sort((w, k) => k.i - w.i), c = [], u = 0, d = 0, f = 0;
    a.sort(i(!!r)), f = n(c, l, f), a.forEach((w) => {
      f += w.vs.length, c.push(w.vs), u += w.barycenter * w.weight, d += w.weight, f = n(c, l, f);
    });
    let h = { vs: c.flat(!0) };
    return d && (h.barycenter = u / d, h.weight = d), h;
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
  return Aa;
}
var Ra, tf;
function EM() {
  if (tf) return Ra;
  tf = 1;
  let e = kM(), t = _M(), n = $M();
  Ra = i;
  function i(s, a, l, c) {
    let u = s.children(a), d = s.node(a), f = d ? d.borderLeft : void 0, h = d ? d.borderRight : void 0, w = {};
    f && (u = u.filter((x) => x !== f && x !== h));
    let k = e(s, u);
    k.forEach((x) => {
      if (s.children(x.v).length) {
        let $ = i(s, x.v, l, c);
        w[x.v] = $, Object.hasOwn($, "barycenter") && r(x, $);
      }
    });
    let g = t(k, l);
    o(g, w);
    let E = n(g, c);
    if (f && (E.vs = [f, E.vs, h].flat(!0), s.predecessors(f).length)) {
      let x = s.node(s.predecessors(f)[0]), $ = s.node(s.predecessors(h)[0]);
      Object.hasOwn(E, "barycenter") || (E.barycenter = 0, E.weight = 0), E.barycenter = (E.barycenter * E.weight + x.order + $.order) / (E.weight + 2), E.weight += 2;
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
  return Ra;
}
var Da, nf;
function xM() {
  if (nf) return Da;
  nf = 1;
  let e = Mt().Graph, t = it();
  Da = n;
  function n(o, r, s, a) {
    a || (a = o.nodes());
    let l = i(o), c = new e({ compound: !0 }).setGraph({ root: l }).setDefaultNodeLabel((u) => o.node(u));
    return a.forEach((u) => {
      let d = o.node(u), f = o.parent(u);
      (d.rank === r || d.minRank <= r && r <= d.maxRank) && (c.setNode(u), c.setParent(u, f || l), o[s](u).forEach((h) => {
        let w = h.v === u ? h.w : h.v, k = c.edge(w, u), g = k !== void 0 ? k.weight : 0;
        c.setEdge(w, u, { weight: o.edge(h).weight + g });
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
  return Da;
}
var Pa, of;
function SM() {
  if (of) return Pa;
  of = 1, Pa = e;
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
  return Pa;
}
var La, rf;
function CM() {
  if (rf) return La;
  rf = 1;
  let e = wM(), t = bM(), n = EM(), i = xM(), o = SM(), r = Mt().Graph, s = it();
  La = a;
  function a(d, f) {
    if (f && typeof f.customOrder == "function") {
      f.customOrder(d, a);
      return;
    }
    let h = s.maxRank(d), w = l(d, s.range(1, h + 1), "inEdges"), k = l(d, s.range(h - 1, -1, -1), "outEdges"), g = e(d);
    if (u(d, g), f && f.disableOptimalOrderHeuristic)
      return;
    let E = Number.POSITIVE_INFINITY, x;
    for (let $ = 0, m = 0; m < 4; ++$, ++m) {
      c($ % 2 ? w : k, $ % 4 >= 2), g = s.buildLayerMatrix(d);
      let M = t(d, g);
      M < E && (m = 0, x = Object.assign({}, g), E = M);
    }
    u(d, x);
  }
  function l(d, f, h) {
    const w = /* @__PURE__ */ new Map(), k = (g, E) => {
      w.has(g) || w.set(g, []), w.get(g).push(E);
    };
    for (const g of d.nodes()) {
      const E = d.node(g);
      if (typeof E.rank == "number" && k(E.rank, g), typeof E.minRank == "number" && typeof E.maxRank == "number")
        for (let x = E.minRank; x <= E.maxRank; x++)
          x !== E.rank && k(x, g);
    }
    return f.map(function(g) {
      return i(d, g, h, w.get(g) || []);
    });
  }
  function c(d, f) {
    let h = new r();
    d.forEach(function(w) {
      let k = w.graph().root, g = n(w, k, h, f);
      g.vs.forEach((E, x) => w.node(E).order = x), o(w, h, g.vs);
    });
  }
  function u(d, f) {
    Object.values(f).forEach((h) => h.forEach((w, k) => d.node(w).order = k));
  }
  return La;
}
var Ba, sf;
function NM() {
  if (sf) return Ba;
  sf = 1;
  let e = Mt().Graph, t = it();
  Ba = {
    positionX: h,
    findType1Conflicts: n,
    findType2Conflicts: i,
    addConflict: r,
    hasConflict: s,
    verticalAlignment: a,
    horizontalCompaction: l,
    alignCoordinates: d,
    findSmallestWidthAlignment: u,
    balance: f
  };
  function n(g, E) {
    let x = {};
    function $(m, M) {
      let y = 0, P = 0, N = m.length, R = M[M.length - 1];
      return M.forEach((A, z) => {
        let O = o(g, A), J = O ? g.node(O).order : N;
        (O || A === R) && (M.slice(P, z + 1).forEach((_) => {
          g.predecessors(_).forEach((I) => {
            let S = g.node(I), D = S.order;
            (D < y || J < D) && !(S.dummy && g.node(_).dummy) && r(x, I, _);
          });
        }), P = z + 1, y = J);
      }), M;
    }
    return E.length && E.reduce($), x;
  }
  function i(g, E) {
    let x = {};
    function $(M, y, P, N, R) {
      let A;
      t.range(y, P).forEach((z) => {
        A = M[z], g.node(A).dummy && g.predecessors(A).forEach((O) => {
          let J = g.node(O);
          J.dummy && (J.order < N || J.order > R) && r(x, O, A);
        });
      });
    }
    function m(M, y) {
      let P = -1, N, R = 0;
      return y.forEach((A, z) => {
        if (g.node(A).dummy === "border") {
          let O = g.predecessors(A);
          O.length && (N = g.node(O[0]).order, $(y, R, z, P, N), R = z, P = N);
        }
        $(y, R, y.length, N, M.length);
      }), y;
    }
    return E.length && E.reduce(m), x;
  }
  function o(g, E) {
    if (g.node(E).dummy)
      return g.predecessors(E).find((x) => g.node(x).dummy);
  }
  function r(g, E, x) {
    if (E > x) {
      let m = E;
      E = x, x = m;
    }
    let $ = g[E];
    $ || (g[E] = $ = {}), $[x] = !0;
  }
  function s(g, E, x) {
    if (E > x) {
      let $ = E;
      E = x, x = $;
    }
    return !!g[E] && Object.hasOwn(g[E], x);
  }
  function a(g, E, x, $) {
    let m = {}, M = {}, y = {};
    return E.forEach((P) => {
      P.forEach((N, R) => {
        m[N] = N, M[N] = N, y[N] = R;
      });
    }), E.forEach((P) => {
      let N = -1;
      P.forEach((R) => {
        let A = $(R);
        if (A.length) {
          A = A.sort((O, J) => y[O] - y[J]);
          let z = (A.length - 1) / 2;
          for (let O = Math.floor(z), J = Math.ceil(z); O <= J; ++O) {
            let _ = A[O];
            M[R] === R && N < y[_] && !s(x, R, _) && (M[_] = R, M[R] = m[R] = m[_], N = y[_]);
          }
        }
      });
    }), { root: m, align: M };
  }
  function l(g, E, x, $, m) {
    let M = {}, y = c(g, E, x, m), P = m ? "borderLeft" : "borderRight";
    function N(z, O) {
      let J = y.nodes(), _ = J.pop(), I = {};
      for (; _; )
        I[_] ? z(_) : (I[_] = !0, J.push(_), J = J.concat(O(_))), _ = J.pop();
    }
    function R(z) {
      M[z] = y.inEdges(z).reduce((O, J) => Math.max(O, M[J.v] + y.edge(J)), 0);
    }
    function A(z) {
      let O = y.outEdges(z).reduce((_, I) => Math.min(_, M[I.w] - y.edge(I)), Number.POSITIVE_INFINITY), J = g.node(z);
      O !== Number.POSITIVE_INFINITY && J.borderType !== P && (M[z] = Math.max(M[z], O));
    }
    return N(R, y.predecessors.bind(y)), N(A, y.successors.bind(y)), Object.keys($).forEach((z) => M[z] = M[x[z]]), M;
  }
  function c(g, E, x, $) {
    let m = new e(), M = g.graph(), y = w(M.nodesep, M.edgesep, $);
    return E.forEach((P) => {
      let N;
      P.forEach((R) => {
        let A = x[R];
        if (m.setNode(A), N) {
          var z = x[N], O = m.edge(z, A);
          m.setEdge(z, A, Math.max(y(g, R, N), O || 0));
        }
        N = R;
      });
    }), m;
  }
  function u(g, E) {
    return Object.values(E).reduce((x, $) => {
      let m = Number.NEGATIVE_INFINITY, M = Number.POSITIVE_INFINITY;
      Object.entries($).forEach(([P, N]) => {
        let R = k(g, P) / 2;
        m = Math.max(N + R, m), M = Math.min(N - R, M);
      });
      const y = m - M;
      return y < x[0] && (x = [y, $]), x;
    }, [Number.POSITIVE_INFINITY, null])[1];
  }
  function d(g, E) {
    let x = Object.values(E), $ = t.applyWithChunking(Math.min, x), m = t.applyWithChunking(Math.max, x);
    ["u", "d"].forEach((M) => {
      ["l", "r"].forEach((y) => {
        let P = M + y, N = g[P];
        if (N === E) return;
        let R = Object.values(N), A = $ - t.applyWithChunking(Math.min, R);
        y !== "l" && (A = m - t.applyWithChunking(Math.max, R)), A && (g[P] = t.mapValues(N, (z) => z + A));
      });
    });
  }
  function f(g, E) {
    return t.mapValues(g.ul, (x, $) => {
      if (E)
        return g[E.toLowerCase()][$];
      {
        let m = Object.values(g).map((M) => M[$]).sort((M, y) => M - y);
        return (m[1] + m[2]) / 2;
      }
    });
  }
  function h(g) {
    let E = t.buildLayerMatrix(g), x = Object.assign(
      n(g, E),
      i(g, E)
    ), $ = {}, m;
    ["u", "d"].forEach((y) => {
      m = y === "u" ? E : Object.values(E).reverse(), ["l", "r"].forEach((P) => {
        P === "r" && (m = m.map((z) => Object.values(z).reverse()));
        let N = (y === "u" ? g.predecessors : g.successors).bind(g), R = a(g, m, x, N), A = l(
          g,
          m,
          R.root,
          R.align,
          P === "r"
        );
        P === "r" && (A = t.mapValues(A, (z) => -z)), $[y + P] = A;
      });
    });
    let M = u(g, $);
    return d($, M), f($, g.graph().align);
  }
  function w(g, E, x) {
    return ($, m, M) => {
      let y = $.node(m), P = $.node(M), N = 0, R;
      if (N += y.width / 2, Object.hasOwn(y, "labelpos"))
        switch (y.labelpos.toLowerCase()) {
          case "l":
            R = -y.width / 2;
            break;
          case "r":
            R = y.width / 2;
            break;
        }
      if (R && (N += x ? R : -R), R = 0, N += (y.dummy ? E : g) / 2, N += (P.dummy ? E : g) / 2, N += P.width / 2, Object.hasOwn(P, "labelpos"))
        switch (P.labelpos.toLowerCase()) {
          case "l":
            R = P.width / 2;
            break;
          case "r":
            R = -P.width / 2;
            break;
        }
      return R && (N += x ? R : -R), R = 0, N;
    };
  }
  function k(g, E) {
    return g.node(E).width;
  }
  return Ba;
}
var Va, af;
function IM() {
  if (af) return Va;
  af = 1;
  let e = it(), t = NM().positionX;
  Va = n;
  function n(o) {
    o = e.asNonCompoundGraph(o), i(o), Object.entries(t(o)).forEach(([r, s]) => o.node(r).x = s);
  }
  function i(o) {
    let r = e.buildLayerMatrix(o), s = o.graph().ranksep, a = 0;
    r.forEach((l) => {
      const c = l.reduce((u, d) => {
        const f = o.node(d).height;
        return u > f ? u : f;
      }, 0);
      l.forEach((u) => o.node(u).y = a + c / 2), a += c + s;
    });
  }
  return Va;
}
var Fa, lf;
function MM() {
  if (lf) return Fa;
  lf = 1;
  let e = dM(), t = fM(), n = hM(), i = it().normalizeRanks, o = vM(), r = it().removeEmptyRanks, s = gM(), a = mM(), l = yM(), c = CM(), u = IM(), d = it(), f = Mt().Graph;
  Fa = h;
  function h(Z, ie) {
    let ne = ie && ie.debugTiming ? d.time : d.notime;
    ne("layout", () => {
      let ee = ne("  buildLayoutGraph", () => N(Z));
      ne("  runLayout", () => w(ee, ne, ie)), ne("  updateInputGraph", () => k(Z, ee));
    });
  }
  function w(Z, ie, ne) {
    ie("    makeSpaceForEdgeLabels", () => R(Z)), ie("    removeSelfEdges", () => L(Z)), ie("    acyclic", () => e.run(Z)), ie("    nestingGraph.run", () => s.run(Z)), ie("    rank", () => n(d.asNonCompoundGraph(Z))), ie("    injectEdgeLabelProxies", () => A(Z)), ie("    removeEmptyRanks", () => r(Z)), ie("    nestingGraph.cleanup", () => s.cleanup(Z)), ie("    normalizeRanks", () => i(Z)), ie("    assignRankMinMax", () => z(Z)), ie("    removeEdgeLabelProxies", () => O(Z)), ie("    normalize.run", () => t.run(Z)), ie("    parentDummyChains", () => o(Z)), ie("    addBorderSegments", () => a(Z)), ie("    order", () => c(Z, ne)), ie("    insertSelfEdges", () => U(Z)), ie("    adjustCoordinateSystem", () => l.adjust(Z)), ie("    position", () => u(Z)), ie("    positionSelfEdges", () => te(Z)), ie("    removeBorderNodes", () => D(Z)), ie("    normalize.undo", () => t.undo(Z)), ie("    fixupEdgeLabelCoords", () => I(Z)), ie("    undoCoordinateSystem", () => l.undo(Z)), ie("    translateGraph", () => J(Z)), ie("    assignNodeIntersects", () => _(Z)), ie("    reversePoints", () => S(Z)), ie("    acyclic.undo", () => e.undo(Z));
  }
  function k(Z, ie) {
    Z.nodes().forEach((ne) => {
      let ee = Z.node(ne), X = ie.node(ne);
      ee && (ee.x = X.x, ee.y = X.y, ee.rank = X.rank, ie.children(ne).length && (ee.width = X.width, ee.height = X.height));
    }), Z.edges().forEach((ne) => {
      let ee = Z.edge(ne), X = ie.edge(ne);
      ee.points = X.points, Object.hasOwn(X, "x") && (ee.x = X.x, ee.y = X.y);
    }), Z.graph().width = ie.graph().width, Z.graph().height = ie.graph().height;
  }
  let g = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"], E = { ranksep: 50, edgesep: 20, nodesep: 50, rankdir: "tb" }, x = ["acyclicer", "ranker", "rankdir", "align"], $ = ["width", "height", "rank"], m = { width: 0, height: 0 }, M = ["minlen", "weight", "width", "height", "labeloffset"], y = {
    minlen: 1,
    weight: 1,
    width: 0,
    height: 0,
    labeloffset: 10,
    labelpos: "r"
  }, P = ["labelpos"];
  function N(Z) {
    let ie = new f({ multigraph: !0, compound: !0 }), ne = le(Z.graph());
    return ie.setGraph(Object.assign(
      {},
      E,
      Q(ne, g),
      d.pick(ne, x)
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
        y,
        Q(X, M),
        d.pick(X, P)
      ));
    }), ie;
  }
  function R(Z) {
    let ie = Z.graph();
    ie.ranksep /= 2, Z.edges().forEach((ne) => {
      let ee = Z.edge(ne);
      ee.minlen *= 2, ee.labelpos.toLowerCase() !== "c" && (ie.rankdir === "TB" || ie.rankdir === "BT" ? ee.width += ee.labeloffset : ee.height += ee.labeloffset);
    });
  }
  function A(Z) {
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
  function O(Z) {
    Z.nodes().forEach((ie) => {
      let ne = Z.node(ie);
      ne.dummy === "edge-proxy" && (Z.edge(ne.e).labelRank = ne.rank, Z.removeNode(ie));
    });
  }
  function J(Z) {
    let ie = Number.POSITIVE_INFINITY, ne = 0, ee = Number.POSITIVE_INFINITY, X = 0, q = Z.graph(), ce = q.marginx || 0, be = q.marginy || 0;
    function Ae(we) {
      let xe = we.x, B = we.y, F = we.width, T = we.height;
      ie = Math.min(ie, xe - F / 2), ne = Math.max(ne, xe + F / 2), ee = Math.min(ee, B - T / 2), X = Math.max(X, B + T / 2);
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
  function _(Z) {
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
  function S(Z) {
    Z.edges().forEach((ie) => {
      let ne = Z.edge(ie);
      ne.reversed && ne.points.reverse();
    });
  }
  function D(Z) {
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
  return Fa;
}
var za, uf;
function TM() {
  if (uf) return za;
  uf = 1;
  let e = it(), t = Mt().Graph;
  za = {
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
  return za;
}
var Ha, cf;
function OM() {
  return cf || (cf = 1, Ha = "1.1.8"), Ha;
}
var Ua, df;
function AM() {
  return df || (df = 1, Ua = {
    graphlib: Mt(),
    layout: MM(),
    debug: TM(),
    util: {
      time: it().time,
      notime: it().notime
    },
    version: OM()
  }), Ua;
}
var RM = AM();
const ff = /* @__PURE__ */ KI(RM), Wi = 26, pf = 26, DM = 120;
function Iv(e) {
  const t = [{ id: "result", label: "Finished" }];
  return (e.child_interface?.error_schema != null || e.error_schema != null) && t.push({ id: "failed", label: "Failed" }), t;
}
function us(e) {
  if (!cp(e.kind)) return !1;
  const n = (e.config || {}).flow_ref;
  if (!n || typeof n != "object" || Array.isArray(n)) return !1;
  const i = n;
  return i.kind === "flow" && typeof i.id == "string" && i.id.length > 0 && typeof i.version == "number" && Number.isInteger(i.version) && i.version > 0;
}
function Ht(e) {
  return us(e) ? Iv(e).filter((t) => t.id !== qt.id) : Yr(e.kind, e.ref).filter((t) => t.id !== qt.id);
}
function PM(e) {
  return (us(e) ? void 0 : qo(e.kind, e.ref).continuation) || Ht(e)[0]?.id || void 0;
}
function ku(e) {
  return us(e) ? Iv(e).some((t) => t.id === qt.id) : Yr(e.kind, e.ref).some((t) => t.id === qt.id);
}
function Yt(e) {
  const t = Ht(e);
  return Bh(t, ku(e));
}
function Mv(e) {
  return !!e && Number.isFinite(e.x) && Number.isFinite(e.y);
}
function _l(e, t, n, i) {
  const o = e.positions[t];
  return Mv(o) ? o : i[t] ? i[t] : { x: 60 + n % 4 * 280, y: 60 + Math.floor(n / 4) * 170 };
}
function sn(e, t = "TB") {
  const i = Object.keys(e.nodes).some((r) => !Mv(e.positions[r])) ? Ov(e, t) : {}, o = {};
  return Object.values(e.nodes).forEach((r, s) => {
    o[r.id] = _l(e, r.id, s, i);
  }), o;
}
function LM(e) {
  const t = {};
  for (const n of Object.values(e.edges)) (t[n.source_id] ||= []).push(n);
  return t;
}
function BM(e, t, n) {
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
function cs(e, t, n) {
  const i = n || LM(e), o = {}, r = [], s = Object.values(e.nodes).filter((a) => Uo(a.kind) || a.kind === "cycle").map((a) => a.id).sort();
  for (const a of s) {
    const l = [], c = /* @__PURE__ */ new Set(), u = (i[a] || []).filter((d) => d.source_port === "body").map((d) => d.target_id);
    for (; u.length; ) {
      const d = u.pop();
      if (!(d === a || c.has(d) || !e.nodes[d]) && (c.add(d), !o[d])) {
        o[d] = a, l.push(d);
        for (const f of i[d] || []) u.push(f.target_id);
      }
    }
    l.length && r.push({ id: a, kind: e.nodes[a].kind, members: l, box: BM(e, l, t) });
  }
  return { containers: r, parentOf: o };
}
function VM(e, t, n, i, o, r = DM) {
  let s = 1 / 0, a = 1 / 0, l = -1 / 0, c = -1 / 0;
  const u = i[t], d = (h, w, k) => {
    const g = Yt(e.nodes[h]);
    s = Math.min(s, w), a = Math.min(a, k), l = Math.max(l, w + g.width), c = Math.max(c, k + g.height);
  };
  u && d(t, u.x, u.y);
  for (const h of n) {
    if (h === o) continue;
    const w = i[h];
    w && d(h, w.x, w.y);
  }
  Number.isFinite(s) || (s = 0, a = 0, l = ri, c = wi);
  const f = o && e.nodes[o] ? Yt(e.nodes[o]) : null;
  return {
    x: s - r,
    y: a - r,
    width: Math.max(l - s + r * 2, f?.width || 0),
    height: Math.max(c - a + r * 2, f?.height || 0)
  };
}
function FM(e, t, n, i = { width: ri, height: wi }) {
  const o = Math.max(n.x, n.x + n.width - i.width), r = Math.max(n.y, n.y + n.height - i.height);
  return {
    x: Math.min(Math.max(e, n.x), o),
    y: Math.min(Math.max(t, n.y), r)
  };
}
function Tv(e, t, n, i) {
  const { containers: o } = cs(e, n, i);
  let r = null;
  for (const s of o) {
    const a = s.box;
    t.x < a.x || t.x > a.x + a.width || t.y < a.y || t.y > a.y + a.height || (!r || a.width * a.height < r.box.width * r.box.height) && (r = s);
  }
  return r?.id ?? null;
}
function zM(e, t) {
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
  const o = {}, r = zM(e, i).map((h) => {
    const w = new Set(h), k = new ff.graphlib.Graph();
    k.setGraph({ rankdir: t, nodesep: 48, ranksep: 84, marginx: 0, marginy: 0 }), k.setDefaultEdgeLabel(() => ({}));
    for (const y of h) k.setNode(y, Yt(e.nodes[y]));
    const g = /* @__PURE__ */ new Set();
    for (const y of Object.values(e.edges)) {
      if (!w.has(y.source_id) || !w.has(y.target_id)) continue;
      const P = `${y.source_id}->${y.target_id}`;
      g.has(P) || (g.add(P), k.setEdge(y.source_id, y.target_id));
    }
    ff.layout(k);
    let E = 1 / 0, x = 1 / 0, $ = -1 / 0, m = -1 / 0;
    const M = {};
    for (const y of h) {
      const P = k.node(y);
      if (!P) continue;
      const N = P.x - P.width / 2, R = P.y - P.height / 2;
      M[y] = { x: N, y: R }, E = Math.min(E, N), x = Math.min(x, R), $ = Math.max($, N + P.width), m = Math.max(m, R + P.height);
    }
    for (const y of Object.values(M))
      y.x -= E, y.y -= x;
    return { ids: h, local: M, width: $ - E, height: m - x };
  }), s = Math.max(0.01, n?.minZoom || 1), a = Math.max(Tr, (n?.width || 1200) / s - 80), l = Math.max(wi, (n?.height || 800) / s - 80), c = a <= Tr + 8 ? 6 : Math.max(12, Math.min(48, Math.floor(Math.min(a, l) * 0.04)));
  let u = 40, d = 40, f = 0;
  for (const h of r)
    if (t === "TB") {
      u > 40 && u + h.width > 40 + a && (u = 40, d += f + c, f = 0);
      for (const w of h.ids) o[w] = { x: Math.round(u + h.local[w].x), y: Math.round(d + h.local[w].y) };
      u += h.width + c, f = Math.max(f, h.height);
    } else {
      d > 40 && d + h.height > 40 + l && (d = 40, u += f + c, f = 0);
      for (const w of h.ids) o[w] = { x: Math.round(u + h.local[w].x), y: Math.round(d + h.local[w].y) };
      d += h.height + c, f = Math.max(f, h.width);
    }
  return o;
}
const HM = 248, UM = 128, qM = 420, WM = 280;
function jM(e) {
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
function GM(e, t) {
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
  for (const y of Object.values(e.edges)) (c[y.source_id] ||= []).push(y);
  const u = Object.values(e.notes);
  u.forEach((y, P) => {
    if (y.kind !== "frame") return;
    const N = _l(e, y.id, P, {}), R = N.width || y.width || qM, A = N.height || y.height || WM;
    s.push({
      id: y.id,
      type: "wfFrame",
      ariaLabel: `Frame: ${y.text || "Untitled frame"}`,
      focusable: !0,
      position: { x: N.x, y: N.y },
      data: { text: y.text, kind: "frame", width: R, height: A, color: y.color },
      zIndex: 0,
      style: { width: `${R}px`, height: `${A}px` }
    });
  });
  const { containers: d } = cs(e, l, c);
  for (const y of d) {
    const P = e.nodes[y.id];
    s.push({
      id: `__box_${y.id}`,
      type: "wfContainer",
      position: { x: y.box.x, y: y.box.y },
      class: "wf-container-node",
      data: {
        kind: y.kind,
        label: tt(P.title, P.ref),
        icon: qo(y.kind).icon
      },
      zIndex: 0,
      selectable: !1,
      draggable: !1,
      focusable: !1,
      style: {
        width: `${y.box.width}px`,
        height: `${y.box.height}px`,
        pointerEvents: "none"
      }
    });
  }
  u.forEach((y, P) => {
    if (y.kind === "frame") return;
    const N = _l(e, y.id, P, {}), R = N.width || y.width || HM, A = N.height || y.height || UM;
    s.push({
      id: y.id,
      type: "wfNote",
      ariaLabel: `Note: ${y.text || "Empty note"}`,
      focusable: !0,
      position: { x: N.x, y: N.y },
      data: { text: y.text, kind: "note", width: R, height: A, color: y.color },
      zIndex: 0,
      style: { width: `${R}px`, height: `${A}px` }
    });
  });
  let f = 0;
  for (const y of a) {
    if (y.kind === "error") continue;
    const P = l[y.id];
    if (!P) continue;
    const N = Yt(y);
    f = Math.max(f, P.x + N.width);
  }
  const h = {};
  a.forEach((y) => {
    const P = qo(y.kind, y.ref), N = l[y.id], R = hi(y.kind) ? y.kind : void 0, A = !!R || y.pinned === !0 || !!y.boundary, z = us(y), O = Ht(y), J = ku(y), _ = c[y.id] || [], I = _.map((le) => le.source_port || ""), S = J && _.some((le) => Lt(le.source_port)), D = tt(y.title, y.ref), L = t?.node[y.id] || "idle", U = t?.durationMs?.[y.id], te = U != null ? Hl(U) : void 0, Q = ZC(y, z);
    h[y.id] = YM(O, R, J, n), s.push({
      id: y.id,
      type: "wfNode",
      ariaLabel: `${P.label} step: ${D}${L === "idle" ? "" : `, status ${L}`}`,
      focusable: !0,
      position: { x: N.x, y: N.y },
      zIndex: 1,
      data: {
        id: y.id,
        kind: y.kind,
        kindLabel: P.label,
        title: D,
        ref: y.ref_label || y.ref || "",
        icon: y.icon || P.icon,
        hueVar: P.hueVar,
        runStatus: L,
        runDurationLabel: te,
        outPorts: O,
        failedPort: J,
        failedWired: S,
        wiredPorts: I,
        pinned: A,
        pinnedOutput: r.pinnedOutputIds?.has(y.id) === !0,
        boundaryRole: R,
        direction: n,
        awaitingLabel: "Waiting for review",
        awaitingIcon: "tabler:hourglass",
        answerRoute: L === "awaiting" ? t?.answerRoute?.[y.id] : void 0,
        sub: z ? Q : void 0,
        summary: Q,
        issue: i?.get(y.id)
      }
    });
  });
  const w = new Set(a.map((y) => y.id)), k = Object.values(e.edges).filter(
    (y) => w.has(y.source_id) && w.has(y.target_id)
  ), g = /* @__PURE__ */ new Map();
  for (const y of k) {
    const P = g.get(y.target_id) || [];
    P.push(y), g.set(y.target_id, P);
  }
  let E = 0;
  const x = /* @__PURE__ */ new Map();
  for (const y of k) {
    if (n !== "TB") continue;
    const P = l[y.source_id], N = l[y.target_id], R = e.nodes[y.target_id];
    if (!P || !N || !R || R.kind === "error") continue;
    if (Ar(y.source_port, R.kind) === "false" && R.kind === "finish" && N.y - P.y > 150 && Math.abs(P.x - N.x) < 160) {
      const z = E++;
      x.set(y.id, {
        laneX: f + 26 + z * 24,
        landOffset: 18 + z * 8
      });
    }
  }
  const $ = /* @__PURE__ */ new Map();
  for (const [y, P] of g) {
    const N = e.nodes[y];
    if (n !== "TB" || !N || N.kind !== "finish" || P.length < 2) continue;
    const R = [...P].sort((O, J) => {
      const _ = x.has(O.id) ? 1 : 0, I = x.has(J.id) ? 1 : 0;
      return _ !== I ? _ - I : (l[O.source_id]?.y || 0) - (l[J.source_id]?.y || 0);
    }), A = Math.min(34, Math.floor(140 / Math.max(1, R.length - 1))), z = -Math.round((R.length - 1) * A / 2);
    R.forEach((O, J) => {
      $.set(O.id, z + J * A);
    });
  }
  const m = f + 28 + E * 24, M = [];
  for (const y of k) {
    const P = e.nodes[y.source_id], N = e.nodes[y.target_id], R = Vl(e, y), A = Xr(N), z = Fl(N, A), O = !y.transform && YI(R, A) === "needs-mapping", J = XI(y, A, R), _ = tt(P.title, P.ref), I = tt(N.title, N.ref), S = Lt(y.source_port) ? "Failed" : Ht(P).find((ce) => ce.id === (y.source_port || ""))?.label, D = `Connection from ${_}${S ? `, ${S} output` : ""} to ${I}`, L = Ar(y.source_port, N.kind), U = x.get(y.id), te = `${y.source_id}:${y.source_port || ""}`, Q = r.focusPortKey || null, le = r.focusNodeId || (Q ? Q.split(":")[0] : null), Z = !!Q && Q === te, ie = !!le && (y.source_id === le || y.target_id === le), ne = t?.edge[y.id], X = !!t && ne !== "done" && ne !== "active" || !!Q && !Z || !Q && !!le && !ie, q = Z || !Q && ie;
    M.push(XM(
      y,
      t,
      !o && O,
      o ? [] : J.unmappedRequired,
      n,
      {
        sources: h[y.source_id]?.sources,
        targets: h[y.target_id]?.targets
      },
      !o && z,
      D,
      {
        tone: L,
        targetKind: N.kind,
        busX: L === "err" ? m : void 0,
        bypassLaneX: U?.laneX,
        bypassLandOffset: U?.landOffset,
        targetOffset: $.get(y.id),
        runPill: GM(y, t),
        dimmed: X,
        highlighted: q
      }
    ));
  }
  return { flowNodes: s, flowEdges: M };
}
function YM(e, t, n = !1, i = "TB") {
  const o = t === "start" ? [] : i === "LR" || t === "error" ? ["in-left"] : ["in-top"], r = e.length > 1 || (e[0]?.id ?? "") !== "", s = t !== "finish" && t !== "error", a = s ? r ? e.map((l) => l.id) : [i === "LR" ? "out-right" : "out-bottom"] : [];
  return s && n && a.push(qt.id), { sources: a, targets: o };
}
function hf(e, t, n) {
  const i = e || n;
  return !t || t.includes(i) ? i : t.includes(n) ? n : t[0] ?? n;
}
function XM(e, t, n = !1, i = [], o = "TB", r, s = !1, a, l = {}) {
  const c = t?.edge[e.id] === "active", u = t?.edge[e.id] === "done", d = l.tone || Ar(e.source_port, l.targetKind), f = ["wf-edge", `wf-edge--tone-${d}`];
  c ? f.push("wf-edge--active") : u ? f.push("wf-edge--done") : n && f.push("wf-edge--needs-map"), i.length && f.push("wf-edge--unmapped-required"), s && f.push("wf-edge--contract-unavailable"), l.dimmed && f.push("wf-edge--dim"), l.highlighted && f.push("wf-edge--highlight");
  const h = o === "LR" || l.targetKind === "error" ? "in-left" : "in-top", w = {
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
    class: f.join(" "),
    style: { strokeWidth: l.highlighted ? 2.6 : c ? 2.4 : 1.9 },
    markerEnd: {
      type: Cr.ArrowClosed,
      width: 14,
      height: 12,
      color: jM(d)
    },
    labelBgPadding: [5, 3],
    labelBgBorderRadius: 4
  };
  return w.sourceHandle = hf(
    e.source_port,
    r?.sources,
    o === "LR" ? "out-right" : "out-bottom"
  ), w.targetHandle = hf(
    e.target_port,
    r?.targets,
    h
  ), w;
}
function Br(e) {
  return e.toLowerCase().replace(/[^a-z0-9]+/g, "");
}
function KM(e) {
  const t = e.match === "exact" ? "the names match" : `“${e.sourceName}” is the same field name`, n = e.typed ? "the types are compatible" : "the upstream type isn’t declared, so type wasn’t checked";
  return `${e.title} ← ${e.expr} · ${t} and ${n}.`;
}
function ZM(e, t) {
  return uv(e, t).map((i) => ({ name: i.name, expr: i.expr, type: i.type || "any" }));
}
function vf(e, t) {
  const n = Br(e.key), i = e.type || "any";
  return t.filter((o) => Br(o.name) === n && gu(o.type, i));
}
function JM(e, t) {
  const n = Br(e.key);
  return t.some((o) => Br(o.name) === n) ? "type" : "none";
}
function QM(e, t) {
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
    why: KM({ title: e.title || e.key, expr: t.expr, sourceName: t.name, match: n, typed: i })
  };
}
function eT(e, t, n = "output") {
  const i = bi(t);
  if (!i.length || !vo(t))
    return { status: "skip", fields: [], transform: "", unresolved: [] };
  const o = ZM(e, n), r = [], s = [];
  for (const l of i) {
    const c = vf(l, o);
    if (c.length === 1) {
      s.push(QM(l, c[0]));
      continue;
    }
    if (l.required) {
      const u = c.length > 1 ? "multiple" : JM(l, o);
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
  return { status: "auto", fields: s, transform: bl(a), unresolved: [] };
}
function tT(e, t) {
  const n = e.nodes[t];
  return n ? Yr(n.kind, n.ref).some((o) => o.id === "failed") : !1;
}
function nT(e, t, n, i = gt) {
  const o = e.edges[t.id];
  if (!o) return null;
  if (n.kind === "mapping")
    return {
      commands: [wr(o.id, { transform: n.transform })],
      select: { kind: "edge", id: o.id },
      refit: !1
    };
  if (n.kind === "failure_route") {
    const r = e.nodes[o.source_id];
    return !n.available || !r || !tT(e, r.id) ? null : {
      commands: [
        // A success-path transform is not valid for the stable {code,message} failure
        // envelope. Clear it and let the normal mapper loudness guide any recovery input.
        wr(o.id, { source_port: "failed", transform: "" })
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
function oT(e, t, n) {
  const i = t.source, o = t.target;
  if (!i || !o) return null;
  const r = sn(e, n), { parentOf: s } = cs(e, r), a = t.sourceHandle === "body" ? i : s[i];
  if (!a || s[o] === a || Tv(e, r[o], r) === a) return null;
  const l = r[i];
  return l ? { x: l.x, y: l.y + 120 } : null;
}
function Vr(e, t, n) {
  const i = e.nodes[t.source], o = e.nodes[t.target], r = Pr(t.sourceHandle) && i?.kind === "start" ? "out" : $n(t.sourceHandle), s = Pr(t.targetHandle) && (o?.kind === "finish" || o?.kind === "error") ? "in" : $n(t.targetHandle), a = {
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
  })], u = oT(e, t, n);
  u && c.push(_t(t.target, u.x, u.y));
  const d = e.nodes[t.source], f = e.nodes[t.target], h = Vl(e, { source_id: t.source, source_port: t.sourceHandle || void 0 });
  let w = Xr(f);
  const k = Lw(h, f);
  k && f && (c.push(Cp(f.id, { config: { ...f.config || {}, output_schema: k } })), w = k);
  const g = eT(h, w, "output"), E = d ? Yr(d.kind, d.ref) : [], x = !!d && E.some((m) => m.id === "failed");
  let $ = k ? "adopt-finish" : Fl(f, w) ? "contract-unavailable" : "plain";
  return !k && $ !== "contract-unavailable" && g.status === "auto" ? (c.push(wr(l, { transform: g.transform })), $ = "auto") : !k && $ !== "contract-unavailable" && g.status === "ambiguous" && ($ = "ambiguous"), { edgeId: l, cmds: c, action: $, result: g, sourceId: t.source, targetId: t.target, sourceSchema: h, targetSchema: w, sourceFailureAvailable: x };
}
function iT(e, t, n, i, o) {
  const r = e.edges[t];
  if (!r) return null;
  const s = { ...e }, a = [...i, Xo(t)];
  Rr(s, a);
  const l = s.nodes[n];
  if (!l || hi(l.kind)) return null;
  const c = Vr(s, {
    source: r.source_id,
    sourceHandle: r.source_port ?? null,
    target: n,
    targetHandle: null
  }, o);
  if (!c) return null;
  Rr(s, c.cmds);
  const u = Vr(s, {
    source: n,
    sourceHandle: PM(l) ?? null,
    target: r.target_id,
    targetHandle: r.target_port ?? null
  }, o);
  return u ? [...a, ...c.cmds, ...u.cmds] : null;
}
function rT(e, t, n, i) {
  const o = e.edges[t];
  if (!o) return null;
  const r = e.nodes[n.source], s = e.nodes[n.target], a = Pr(n.sourceHandle) && r?.kind === "start" ? "out" : $n(n.sourceHandle), l = Pr(n.targetHandle) && (s?.kind === "finish" || s?.kind === "error") ? "in" : $n(n.targetHandle);
  if (n.source === o.source_id && n.target === o.target_id && (a || void 0) === (o.source_port || void 0) && (l || void 0) === (o.target_port || void 0))
    return null;
  const c = { ...e.edges };
  delete c[t];
  const u = { ...e, edges: c }, d = Vr(u, n, i);
  return d ? {
    ...d,
    cmds: [Xo(t), ...d.cmds]
  } : null;
}
function sT(e) {
  const { engine: t, apply: n, select: i, layoutDir: o, viewingRun: r } = e, s = G(null), a = G(""), l = G(null), c = G(null), u = Dl(/* @__PURE__ */ new Map()), d = G(0);
  function f() {
    d.value++;
  }
  function h() {
    return { stroke: s.value === "error" ? "var(--wf-danger)" : s.value === "warn" ? "var(--wf-amber)" : s.value === "ok" ? "var(--p-success-500)" : "var(--wf-line-strong)", strokeWidth: 2, strokeDasharray: "4 3" };
  }
  function w(_) {
    if (!_v(_, Object.values(t.doc.edges)))
      return s.value = "error", a.value = _.source && _.source === _.target ? "A step can’t connect to itself." : "These steps are already connected.", "error";
    const I = t.doc.nodes[_.target || ""], S = Vl(t.doc, { source_id: _.source || "", source_port: _.sourceHandle || void 0 }), D = Xr(I);
    if (Fl(I, D))
      return s.value = "warn", a.value = "Input fields are still loading — connect to keep the route visible.", "warn";
    const L = wu(S, D);
    return L.status === "error" ? (s.value = "warn", a.value = "Needs a mapping — connect, then describe what flows here.", "warn") : (s.value = L.status, a.value = "", L.status);
  }
  function k(_) {
    return "id" in _ ? !0 : r.value ? !1 : w(_) !== "error";
  }
  function g() {
    s.value = null, a.value = "", l.value = null;
  }
  function E(_) {
    u.clear(), c.value = null, n(_.cmds), _.action === "auto" ? (u.set(_.edgeId, { id: _.edgeId, sourceId: _.sourceId, targetId: _.targetId, result: _.result }), c.value = null, f()) : _.action === "ambiguous" ? (c.value = {
      id: _.edgeId,
      sourceId: _.sourceId,
      targetId: _.targetId,
      sourceSchema: _.sourceSchema,
      targetSchema: _.targetSchema,
      sourceRoot: "output",
      sourceFailureAvailable: _.sourceFailureAvailable,
      unresolved: _.result.unresolved
    }, f()) : (_.action === "plain" || _.action === "contract-unavailable") && i("edge", _.edgeId);
  }
  function x(_) {
    if (g(), r.value) return;
    const I = Vr(t.doc, _, o.value);
    I && E(I);
  }
  function $(_) {
    if (g(), r.value || !_?.edge?.id || !_?.connection) return;
    const I = rT(t.doc, String(_.edge.id), _.connection, o.value);
    I && E(I);
  }
  function m() {
    c.value = null, f();
  }
  function M() {
    const _ = !!c.value || u.size > 0;
    c.value = null, u.clear(), _ && f();
  }
  function y(_) {
    const I = c.value;
    if (!I) return;
    const S = nT(t.doc, I, _);
    S && (S.commands.length && n(S.commands, S.refit), S.select && i(S.select.kind, S.select.id), c.value = null, f());
  }
  function P() {
    const _ = c.value;
    _ && (i("edge", _.id), c.value = null, f());
  }
  function N(_) {
    u.delete(_) && f();
  }
  function R(_) {
    i("edge", _), u.delete(_) && f();
  }
  function A(_) {
    for (const I of [...u.keys()])
      _.has(I) || u.delete(I);
    c.value && !_.has(c.value.id) && (c.value = null);
  }
  function z(_) {
    for (const I of _) {
      const S = String(I.id), D = c.value?.id === S ? "wf-edge--pending" : u.has(S) ? "wf-edge--auto" : "";
      if (!D) continue;
      const L = typeof I.class == "string" ? I.class : "";
      I.class = L ? `${L} ${D}` : D;
    }
  }
  function O() {
    g();
  }
  function J(_) {
    s.value && (l.value = { x: _.clientX, y: _.clientY });
  }
  return je(() => window.addEventListener("pointerup", g)), rt(() => window.removeEventListener("pointerup", g)), {
    connectStatus: s,
    connectMessage: a,
    connectXY: l,
    connectLineStyle: h,
    isValidConnection: k,
    resetConnectHint: g,
    onConnect: x,
    onEdgeUpdate: $,
    onConnectEnd: O,
    onCanvasMouseMove: J,
    // intent-edge
    pendingEdge: c,
    autoMapped: u,
    intentRev: d,
    dismissPending: m,
    clearIntentOverlays: M,
    acceptPending: y,
    openPendingMapper: P,
    dismissAutoMapped: N,
    openAutoMapped: R,
    pruneIntent: A,
    decorateEdges: z
  };
}
const _u = 28, Rv = 8;
function aT(e, t = _u, n = Rv) {
  const i = (e % n + n) % n;
  return { dx: i * t, dy: i * t };
}
const Dv = 64;
function lT(e, t, n = Dv) {
  return Math.abs(e.x - t.x) < n && Math.abs(e.y - t.y) < n;
}
function uT(e, t, n = _u, i = Dv, o = 40) {
  let r = { x: e.x, y: e.y }, s = 0;
  for (; s < o && t.some((a) => lT(r, a, i)); )
    r = { x: r.x + n, y: r.y + n }, s++;
  return r;
}
function cT(e, t, n = 20) {
  return e.x < t.x + t.width + n && e.x + e.width + n > t.x && e.y < t.y + t.height + n && e.y + e.height + n > t.y;
}
function dT(e, t, n, i = _u, o = 20, r = 24) {
  const s = (a) => !n.some((l) => cT({ ...a, ...t }, l, o));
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
function fT(e) {
  return (e instanceof Element ? e.closest(".vue-flow__edge") : null)?.getAttribute("data-id") || null;
}
function pT(e) {
  const { engine: t, layoutDir: n, apply: i, select: o, catalog: r, getViewport: s, screenToFlowCoordinate: a } = e, l = G(null);
  function c() {
    try {
      const m = s(), M = l.value?.getBoundingClientRect(), y = M ? M.width / 2 : 400, P = M ? M.height / 2 : 260;
      return { x: Math.round((y - m.x) / m.zoom), y: Math.round((P - m.y) / m.zoom) };
    } catch {
      return { x: 200, y: 160 };
    }
  }
  const u = G(0);
  function d() {
    return Object.values(sn(t.doc, n.value));
  }
  function f(m = sn(t.doc, n.value)) {
    return Object.entries(m).flatMap(([M, y]) => {
      const P = t.doc.nodes[M];
      if (!P) return [];
      const N = Yt(P);
      return [{ x: y.x, y: y.y, width: N.width, height: N.height }];
    });
  }
  function h() {
    const m = c(), { dx: M, dy: y } = aT(u.value);
    return u.value = (u.value + 1) % Rv, uT({ x: m.x + M, y: m.y + y }, d());
  }
  function w(m, M, y = {}) {
    const P = M ? (u.value = 0, M) : h(), N = gt(), R = [
      Go({
        id: N,
        kind: m.kind,
        title: m.title,
        ref: m.ref
      }),
      _t(N, P.x, P.y)
    ], z = (y.edge ? iT(t.doc, y.edge, N, R, n.value) : null) ?? (y.bodyParent ? [...R, Yo({ id: gt(), source_id: y.bodyParent, target_id: N, source_port: "body" })] : R);
    return i(z), o("node", N), N;
  }
  function k(m) {
    const M = m ? (u.value = 0, m) : h(), y = gt();
    i([Qa({ id: y, text: "" }), _t(y, M.x, M.y)]), o("note", y);
  }
  function g(m) {
    const M = m ? (u.value = 0, m) : h(), y = gt();
    i([
      Qa({ id: y, text: "Frame", kind: "frame", color: "slate" }),
      _t(y, M.x, M.y, 420, 280)
    ]), o("note", y);
  }
  an(nv, (m, M, y, P, N) => {
    t.recordLayoutEcho(m, M, y), i([_t(m, M, y, P, N)]);
  });
  function x(m) {
    m.preventDefault();
    const M = m.dataTransfer?.getData("application/wf-item");
    if (!M) return;
    let y = { x: 200, y: 160 };
    try {
      y = a({ x: m.clientX, y: m.clientY });
    } catch {
    }
    if (M === "note:new") {
      k(y);
      return;
    }
    if (M === "frame:new") {
      g(y);
      return;
    }
    const P = r.value.find((O) => O.paletteId === M);
    if (!P) return;
    const N = sn(t.doc, n.value), R = Tv(t.doc, y, N), A = Yt({ kind: P.kind, title: P.title }), z = R ? y : dT(y, A, f(N));
    w(P, z, { edge: fT(m.target) ?? void 0, bodyParent: R || void 0 });
  }
  function $(m) {
    m.preventDefault(), m.dataTransfer && (m.dataTransfer.dropEffect = "copy");
  }
  return { canvasEl: l, placeItem: w, placeNote: k, placeFrame: g, onDrop: x, onDragOver: $ };
}
const hT = /* @__PURE__ */ new Set(["INPUT", "TEXTAREA", "SELECT"]);
function Pv(e) {
  const t = e;
  if (!t) return !1;
  if (t.isContentEditable) return !0;
  const n = t.tagName;
  return typeof n == "string" && hT.has(n.toUpperCase());
}
function vT(e) {
  const t = !!(e.ctrlKey || e.metaKey);
  return t && (e.key === "k" || e.key === "K") ? "palette" : Pv(e.target) ? null : t && (e.key === "z" || e.key === "Z") ? e.shiftKey ? "redo" : "undo" : t && (e.key === "y" || e.key === "Y") ? "redo" : t && !e.shiftKey && (e.key === "c" || e.key === "C") ? "copy" : t && !e.shiftKey && (e.key === "v" || e.key === "V") ? "paste" : t && !e.shiftKey && (e.key === "d" || e.key === "D") ? "duplicate" : t && !e.shiftKey && (e.key === "a" || e.key === "A") ? "select-all" : t && e.key === "Enter" ? "run" : e.shiftKey && !t && (e.key === "1" || e.key === "!") ? "fit" : e.shiftKey && !t && (e.key === "2" || e.key === "@") ? "zoom-selection" : e.key === "Delete" || e.key === "Backspace" ? "delete" : e.key === "Escape" ? "escape" : null;
}
const gT = [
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
function mT(e, t) {
  if (!e || typeof e != "object") return !1;
  let n = "nodeType" in e && e.nodeType === 3 ? e.parentElement : e;
  for (; n; ) {
    if (n === t) return !1;
    if (n.isContentEditable || typeof n.matches == "function" && n.matches(gT)) return !0;
    if (n.parentElement)
      n = n.parentElement;
    else {
      const i = typeof n.getRootNode == "function" ? n.getRootNode() : null;
      n = i && "host" in i ? i.host : null;
    }
  }
  return !1;
}
function yT(e) {
  const {
    deleteSelection: t,
    runHistory: n,
    paletteOpen: i,
    hasSelection: o,
    clearSelection: r,
    dismissOpenMenu: s,
    fit: a,
    zoomSelection: l,
    copySelection: c,
    pasteSelection: u,
    duplicateSelection: d,
    selectAll: f,
    runWorkflow: h
  } = e, w = G(null), k = G(!1);
  function g(y) {
    y.preventDefault(), y.stopPropagation();
  }
  function E(y) {
    return y.composedPath().some((P) => {
      const N = P;
      return typeof N.getAttribute == "function" && N.getAttribute("role") === "dialog";
    });
  }
  function x() {
    ze(() => {
      w.value?.querySelector(".wf-palette-search input")?.focus();
    });
  }
  function $(y) {
    if (E(y)) return;
    const P = (typeof y.composedPath == "function" ? y.composedPath()[0] : void 0) ?? y.target;
    if (Pv(P)) {
      y.key === "Escape" && (P.blur?.(), g(y));
      return;
    }
    if ((y.key === " " || y.code === "Space") && !y.ctrlKey && !y.metaKey && !y.altKey && !mT(P, w.value)) {
      k.value = !0, g(y);
      return;
    }
    const N = vT({ key: y.key, ctrlKey: y.ctrlKey, metaKey: y.metaKey, shiftKey: y.shiftKey, target: P });
    N === "delete" ? (g(y), t()) : N === "undo" ? (g(y), n("undo")) : N === "redo" ? (g(y), n("redo")) : N === "palette" ? (g(y), i.value = !0, x()) : N === "copy" ? c && (g(y), c()) : N === "paste" ? u && (g(y), u()) : N === "duplicate" ? d && (g(y), d()) : N === "select-all" ? f && (g(y), f()) : N === "run" ? h && (g(y), h()) : N === "fit" ? a && (g(y), a()) : N === "zoom-selection" ? l && o.value && (g(y), l()) : N === "escape" && (s?.() ? g(y) : o.value && (g(y), r()));
  }
  function m(y) {
    (y.key === " " || y.code === "Space") && (k.value = !1);
  }
  function M() {
    k.value = !1;
  }
  return je(() => {
    window.addEventListener("keyup", m), window.addEventListener("blur", M);
  }), rt(() => {
    window.removeEventListener("keyup", m), window.removeEventListener("blur", M);
  }), { rootEl: w, spacePanning: k, onKeyDown: $, onKeyUp: m, focusPaletteSearch: x };
}
function wT(e) {
  const { engine: t, workflowId: n, rev: i, runState: o, viewingRun: r, viewingNodeHeaders: s, rebuild: a, clearSelection: l, error: c, panelOpen: u, historyOpen: d } = e, f = G(null), h = G(null);
  let w = !1, k = !1, g = "", E = null;
  function x(B) {
    if (B === g || (E?.(), E = null, g = B, !B)) return !1;
    try {
      const F = Po(`dataflow:${B}`, () => {
        y();
      });
      typeof F == "function" && (E = F);
    } catch {
      return !1;
    }
    return !0;
  }
  function $() {
    return f.value || r.value?.run_id || "";
  }
  function m({ run: B, nodes: F, errorRouted: T }) {
    return h.value = B, r.value && (r.value = B, s.value = F), o.value = lc(t.doc, F, B.status, T), a(), x(ac(B.status) && B.dataflow_id || "");
  }
  function M() {
    x(""), f.value = null, r.value = null, s.value = [], o.value = hp(), l(), a();
  }
  async function y() {
    const B = $();
    if (B) {
      if (w) {
        k = !0;
        return;
      }
      w = !0;
      try {
        const F = await tr(n, B);
        if ($() !== B) return;
        m(F) && (k = !0);
        const { run: T } = F;
        f.value && !ac(T.status) && T.status !== "completed" && (c.value = T.error || `Run ${T.status}.`);
      } catch (F) {
        c.value = qe(F, "Couldn’t refresh this run.");
      } finally {
        w = !1, k && (k = !1, y());
      }
    }
  }
  const P = [];
  try {
    const B = Po(`kickside.thread.${n}`, (T) => {
      jw(T, n) && y();
    });
    typeof B == "function" && P.push(B);
    const F = Po("@visibility", (T) => {
      T === !0 && y();
    });
    typeof F == "function" && P.push(F);
  } catch {
  }
  const N = G(!1), R = G([]), A = G(!1), z = G("");
  async function O() {
    A.value = !0, z.value = "";
    try {
      const B = await Za(n, 20);
      R.value = B, B.length && !h.value && (h.value = B[0]);
    } catch (B) {
      z.value = qe(B, "Couldn’t load runs.");
    } finally {
      A.value = !1;
    }
  }
  async function J() {
    if (!h.value)
      try {
        const B = await Za(n, 1);
        B.length && !h.value && (h.value = B[0]);
      } catch {
      }
  }
  function _() {
    N.value = !N.value, N.value && (S.value = !1, d.value = !1, O());
  }
  async function I(B) {
    N.value = !1, M(), r.value = B, u.value = !0;
    try {
      const F = await tr(n, B.run_id);
      if (r.value?.run_id !== B.run_id) return;
      m(F) && y();
    } catch (F) {
      c.value = qe(F, "Couldn’t load this run.");
    }
  }
  const S = G(!1), D = G(!1), L = G({}), U = G(0), te = G(""), Q = G(!0), le = W(() => {
    i.value;
    const B = Gw(t.doc);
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
  const ne = W(() => ie(Z.value)), ee = W(() => !D.value && Q.value);
  function X(B) {
    r.value && M(), N.value = !1, d.value = !1, c.value = "", te.value = "", L.value = B, Q.value = !0, U.value++, S.value = !0;
  }
  function q() {
    if (o.value.active) {
      M();
      return;
    }
    X({});
  }
  function ce() {
    S.value = !1;
  }
  async function be(B) {
    let F = {};
    try {
      const T = await tr(n, B.run_id);
      T.input && (F = T.input);
    } catch {
    }
    X(F);
  }
  function Ae(B) {
    L.value = B || {};
  }
  function we(B) {
    Q.value = B;
  }
  async function xe() {
    const B = {};
    B.input = L.value || {}, te.value = "", D.value = !0;
    try {
      f.value = await eb(n, B), o.value = lc(t.doc, [], "running"), S.value = !1, a(), await y();
    } catch (F) {
      te.value = qe(F, "Couldn’t start the run.");
    } finally {
      D.value = !1;
    }
  }
  return rt(() => {
    x("");
    for (const B of P) B();
  }), {
    runId: f,
    latestRun: h,
    runsOpen: N,
    runRows: R,
    runsLoading: A,
    runsError: z,
    simOpen: S,
    simBusy: D,
    simInput: L,
    simInputKey: U,
    simError: te,
    simInputValid: Q,
    startInputSchema: Z,
    startHasFields: ne,
    canRunSimulate: ee,
    stopRun: M,
    loadRuns: O,
    seedLatestRun: J,
    toggleRuns: _,
    viewRun: I,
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
function bT(e, t, n, i, o, r = 10) {
  const s = t.x + n.width / 2, a = t.y + n.height / 2;
  let l = null, c = null;
  for (let u = 0; u < o.length; u++) {
    const d = o[u];
    if (d.id !== e && (l === null && Math.abs(s - d.cx) <= r && (l = d.cx * i.zoom + i.x), c === null && Math.abs(a - d.cy) <= r && (c = d.cy * i.zoom + i.y), l !== null && c !== null))
      break;
  }
  return { x: l, y: c };
}
const kT = 48;
function _T(e) {
  return e ? hi(e.kind) || e.pinned === !0 || !!e.boundary : !0;
}
function zo(e) {
  return e === void 0 ? e : JSON.parse(JSON.stringify(e));
}
function Lv(e, t, n, i) {
  const o = [...new Set(n)].filter((f) => !_T(e.nodes[f])), r = [...new Set(i)].filter((f) => !!e.notes[f]);
  if (!o.length && !r.length) return null;
  const s = new Set(o), a = sn(e, t), l = {}, c = o.map((f) => {
    const h = e.nodes[f], w = a[f] || e.positions[f] || { x: 120, y: 120 };
    return l[f] = { x: Math.round(w.x), y: Math.round(w.y) }, zo(h);
  }), u = r.map((f) => {
    const h = e.notes[f], w = e.positions[f];
    return l[f] = {
      x: Math.round(w?.x ?? 120),
      y: Math.round(w?.y ?? 120),
      width: w?.width ?? h.width,
      height: w?.height ?? h.height
    }, zo(h);
  }), d = Object.values(e.edges).filter((f) => s.has(f.source_id) && s.has(f.target_id)).map((f) => zo(f));
  return { nodes: c, edges: d, notes: u, positions: l };
}
function Bv(e, t = 1) {
  const n = Math.max(1, t) * kT, i = /* @__PURE__ */ new Map(), o = [], r = [], s = [];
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
    for (const d of Kr)
      a[d] !== void 0 && (c[d] = zo(a[d]));
    o.push(Go(c));
    const u = e.positions[a.id] || { x: 120, y: 120 };
    o.push(_t(l, u.x + n, u.y + n));
  }
  for (const a of e.notes) {
    const l = gt();
    s.push(l);
    const c = e.positions[a.id] || { x: 120, y: 120 };
    o.push(Qa({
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
function $T(e, t, n, i) {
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
function ET(e) {
  const { rootEl: t, panelOpen: n, paletteOpen: i, hasSelection: o, viewingRun: r, reframe: s } = e, a = G(!1), l = G(!1), c = W(() => n.value && (o.value || !!r.value));
  let u = null, d = 0, f = !1;
  function h() {
    const x = ++d;
    ze(() => requestAnimationFrame(() => requestAnimationFrame(() => {
      x === d && s();
    })));
  }
  function w() {
    const x = !i.value;
    x && a.value && c.value && (n.value = !1), i.value = x;
  }
  function k() {
    a.value && (i.value = !1), n.value = !0;
  }
  function g() {
    n.value = !1;
  }
  async function E() {
    return !a.value || !i.value ? !1 : (f = !0, i.value = !1, await ze(), await new Promise((x) => requestAnimationFrame(() => requestAnimationFrame(() => x()))), f = !1, !0);
  }
  return Ne([a, c], ([x, $], m) => {
    x && $ && i.value && (i.value = !1), m && m[1] !== $ && h();
  }), Ne(i, (x, $) => {
    x && a.value && c.value && (n.value = !1), x !== $ && !f && h();
  }), je(() => {
    const x = t.value;
    if (!x || typeof ResizeObserver > "u") return;
    let $ = !1;
    const m = (M) => {
      M <= 0 || (a.value = M <= 1180, l.value = M <= 640, $ || ($ = !0, l.value && i.value && (i.value = !1)));
    };
    m(x.getBoundingClientRect().width), u = new ResizeObserver((M) => m(M[0]?.contentRect.width || 0)), u.observe(x);
  }), rt(() => {
    u?.disconnect(), u = null;
  }), { compact: a, narrow: l, inspectorVisible: c, togglePalette: w, openInspector: k, closeInspector: g, prepareCanvasAction: E };
}
const Vv = 0.7;
function Fv(e = 250, t = 0.2, n = 1) {
  const i = Number.isFinite(n) ? Math.max(1, n) : 1;
  return { padding: t, minZoom: Vv / i, maxZoom: 1 / i, duration: e };
}
function xT(e) {
  const t = G(null), n = G(null), i = G(null), o = W(() => (e.revision.value, t.value && e.doc().nodes[t.value] || null)), r = W(() => (e.revision.value, n.value && e.doc().edges[n.value] || null)), s = W(() => (e.revision.value, i.value && e.doc().notes[i.value] || null)), a = W(() => !!(o.value || r.value || s.value));
  function l(y, P) {
    t.value = y === "node" ? P : null, n.value = y === "edge" ? P : null, i.value = y === "note" ? P : null, e.openInspector();
  }
  function c() {
    t.value = null, n.value = null, i.value = null;
  }
  function u(y) {
    if (y.node.type === "wfContainer") return;
    const P = y.node.type === "wfNote" || y.node.type === "wfFrame";
    if (e.readOnly()) {
      P || l("node", y.node.id);
      return;
    }
    l(P ? "note" : "node", y.node.id);
  }
  function d(y) {
    e.readOnly() || l("edge", y.edge.id);
  }
  function f(y) {
    o.value && e.apply([Cp(o.value.id, y)]);
  }
  function h(y) {
    r.value && e.apply([wr(r.value.id, y)]);
  }
  function w(y) {
    s.value && e.apply([Db(s.value.id, y)]);
  }
  function k(y) {
    return y ? y.kind === "start" || y.kind === "finish" || y.kind === "error" || y.pinned === !0 || !!y.boundary : !1;
  }
  function g(y) {
    const P = e.doc().nodes[y];
    if (P) {
      if (k(P)) {
        e.reportError("Start, Finish, and Error steps are locked and can’t be deleted.");
        return;
      }
      e.confirmNodeRemoval(P, () => {
        e.readOnly() || !e.doc().nodes[P.id] || (t.value === P.id && c(), e.apply([vc(P.id)]));
      });
    }
  }
  function E() {
    o.value && g(o.value.id);
  }
  function x() {
    const y = r.value;
    y && (c(), e.apply([Xo(y.id)]));
  }
  function $(y) {
    e.readOnly() || !e.doc().edges[y] || (n.value === y && c(), e.apply([Xo(y)]));
  }
  function m() {
    const y = s.value;
    y && (c(), e.apply([gc(y.id)]));
  }
  function M() {
    if (e.readOnly()) return;
    const y = e.doc(), P = [...new Set(e.getMultiSelectedIds?.() || [])];
    if (P.length > 1) {
      const N = [], R = P.filter((O) => y.nodes[O] && k(y.nodes[O])).length, A = [];
      for (const O of P) {
        const J = y.nodes[O];
        if (J) {
          k(J) || N.push(J);
          continue;
        }
        y.notes[O] && A.push(O);
      }
      if (!N.length && !A.length) {
        R > 0 && e.reportError("Start, Finish, and Error steps are locked and can’t be deleted.");
        return;
      }
      const z = () => {
        if (e.readOnly()) return;
        const O = e.doc(), J = [];
        for (const _ of N)
          O.nodes[_.id] && J.push(vc(_.id));
        for (const _ of A)
          O.notes[_] && J.push(gc(_));
        c(), J.length && e.apply(J);
      };
      N.length > 1 && e.confirmBatchNodeRemoval ? e.confirmBatchNodeRemoval(N, z) : N.length >= 1 ? e.confirmNodeRemoval(N[0], z) : z();
      return;
    }
    r.value ? x() : s.value ? m() : o.value && E();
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
    updateNode: f,
    updateEdge: h,
    updateNote: w,
    removeNodeById: g,
    removeSelectedNode: E,
    removeSelectedEdge: x,
    removeEdge: $,
    removeSelectedNote: m,
    deleteSelection: M
  };
}
function ST() {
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
function CT(e) {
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
    const _ = o.value;
    if (_)
      return Lt(_.source_port) ? dp : sc(t.doc.nodes[_.source_id]);
  }), f = W(() => {
    n.value;
    const _ = o.value;
    return _ ? Xr(t.doc.nodes[_.target_id], d.value) : void 0;
  }), h = W(() => {
    n.value;
    const _ = o.value, I = _ ? t.doc.nodes[_.source_id] : null;
    return I ? tt(I.title, I.ref) : "";
  }), w = W(() => {
    n.value;
    const _ = o.value, I = _ ? t.doc.nodes[_.target_id] : null;
    return I ? tt(I.title, I.ref) : "";
  }), k = W(() => {
    n.value;
    const _ = i.value;
    if (!_) return;
    const I = Object.values(t.doc.edges).filter((S) => S.target_id === _.id);
    if (I.length === 1)
      return sc(t.doc.nodes[I[0].source_id]);
  }), g = W(() => {
    n.value;
    const _ = i.value;
    if (!_) return null;
    const I = WC(t.doc, _.id);
    if (!I) return null;
    const S = t.doc.nodes[I];
    return tt(S?.title, S?.ref) || "a Condition";
  }), E = W(() => (n.value, i.value ? r.value.node[i.value.id] : void 0)), x = W(() => {
    n.value;
    const _ = r.value.node;
    for (const I of Object.keys(t.doc.nodes))
      if (_[I] === "failed") return t.doc.nodes[I] || null;
    return null;
  }), $ = W(() => {
    const _ = x.value;
    return _ ? tt(_.title, _.ref) || "A step" : "";
  }), m = W(() => uc(s.value?.error)), M = W(() => m.value.generic ? "" : m.value.message), y = W(() => uc(a.value));
  function P() {
    const _ = x.value;
    _ && (u("node", _.id), c.value = !0);
  }
  const N = W(() => (n.value, { nodes: Object.keys(t.doc.nodes).length, edges: Object.keys(t.doc.edges).length }));
  function R(_, I) {
    return `${_} ${I}${_ === 1 ? "" : "s"}`;
  }
  const A = W(() => `${R(N.value.nodes, "step")} · ${R(N.value.edges, "connection")}`), z = W(() => (n.value, t.doc.canUndo)), O = W(() => (n.value, t.doc.canRedo)), J = W(() => (n.value, !l.value && N.value.nodes === 0 && Object.keys(t.doc.notes).length === 0));
  return {
    selectedEdgeUpstream: d,
    selectedEdgeDownstream: f,
    selectedEdgeSourceTitle: h,
    selectedEdgeTargetTitle: w,
    selectedNodeUpstream: k,
    selectedCombineConflict: g,
    selectedRunStatus: E,
    failedNode: x,
    failedNodeTitle: $,
    failedReason: M,
    runErrorView: m,
    errorView: y,
    openFailedDetails: P,
    counts: N,
    countLabel: A,
    canUndo: z,
    canRedo: O,
    isEmpty: J
  };
}
const NT = "Set a value or make it an input.", yf = {
  node_config_missing: `This step is missing required configuration. ${NT}`,
  branch_predicate_missing: "Set the condition."
};
function IT(e) {
  if (e.code === "branch_predicate_missing") return yf.branch_predicate_missing;
  const t = (e.message || "").trim();
  return t ? t.replace(/^node\s+\S+\s+/i, "").trim() || t : yf[e.code] || "This step isn’t ready to publish yet.";
}
function MT(e) {
  return e.find((t) => !!t.nodeId)?.nodeId || "";
}
function TT(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e) {
    if (!n.nodeId) continue;
    const i = t.get(n.nodeId);
    i ? i.push(n) : t.set(n.nodeId, [n]);
  }
  return t;
}
function OT(e) {
  const { engine: t, workflowId: n, revision: i, error: o, notice: r, historyOpen: s, publishIssues: a, rebuild: l, select: c } = e, u = G(!1), d = G(0), f = G(!1);
  async function h() {
    try {
      const E = await bp(n);
      d.value = E.reduce((x, $) => Math.max(x, $.version), 0);
    } catch {
    }
  }
  async function w() {
    if (!(!d.value || f.value)) {
      f.value = !0, o.value = "";
      try {
        const E = await Gl(n);
        Zr(Yl(E.title), E);
      } catch (E) {
        o.value = qe(E, "Couldn’t export this Workflow.");
      } finally {
        f.value = !1;
      }
    }
  }
  const k = W(() => (i.value, t.doc.definitionEditSeq));
  async function g() {
    s.value = !1, u.value = !0, o.value = "", r.value = "";
    try {
      const E = await ob(n);
      a.value.size && (a.value = /* @__PURE__ */ new Map(), l()), E.version && (d.value = Math.max(d.value, E.version)), r.value = E.version ? `Published version ${E.version}. You can now use it in an Automation, another Workflow, or an agent.` : "Published. You can now use it in an Automation, another Workflow, or an agent.", E.version && e.published?.(E.version);
    } catch (E) {
      o.value = qe(E, "Couldn’t publish this Workflow.");
      const x = /* @__PURE__ */ new Map();
      if (E instanceof ib) {
        for (const [m, M] of TT(E.issues)) x.set(m, IT(M[0]));
        const $ = MT(E.issues);
        $ && t.doc.nodes[$] && c("node", $);
      }
      a.value = x, l();
    } finally {
      u.value = !1;
    }
  }
  return {
    publishBusy: u,
    publishedVersion: d,
    exportBusy: f,
    loadPublishedState: h,
    exportDefinition: w,
    definitionEditSeq: k,
    doPublish: g
  };
}
const AT = "kickside-automation-manager", RT = "Triggers", DT = "Automations that run this Workflow. Add one, or pause and edit the ones already here.", $l = "Publish this Workflow before adding a trigger";
function zv(e) {
  return Number.isFinite(e) && e > 0;
}
function PT(e, t) {
  return {
    tag: AT,
    attrs: {
      "component-id": e,
      mode: "component",
      input: JSON.stringify({ sink_port: "kickside.workflows:run_sink", sink_config: { flow_ref: { kind: "flow", id: e, version: t } } })
    }
  };
}
function LT(e) {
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
    restoreOverlayFocusFallback: f,
    openRunDialog: h,
    closeSim: w,
    toggleRunsPanel: k
  } = e;
  let g = null, E = 0, x = !0;
  async function $(J = null) {
    u(), d(J), g?.dispose(), g = null;
    const _ = ++E;
    if (n.value = !0, await ze(), !x || _ !== E || !i.value) return;
    const I = await Mp(i.value, t, "Workflow", m, (S) => {
      c.value = S;
    });
    if (!x || _ !== E || !n.value) {
      I?.dispose();
      return;
    }
    g = I;
  }
  function m() {
    E++, g?.dispose(), g = null, n.value = !1, f();
  }
  Wn() && rt(() => {
    x = !1, E++, g?.dispose(), g = null;
  });
  function M(J = null) {
    u(), o.value || d(J), o.value = !o.value, o.value && (s.value = !1, a.value = !1);
  }
  function y() {
    o.value = !1, f();
  }
  function P(J = null) {
    if (!zv(l.value)) {
      c.value = `${$l}.`;
      return;
    }
    u(), d(J), r.value = !0, o.value = !1, s.value = !1, a.value = !1;
  }
  function N() {
    r.value = !1, f();
  }
  function R(J = null) {
    u(), d(J), h();
  }
  function A() {
    w(), f();
  }
  function z(J = null) {
    u(), s.value || d(J), k();
  }
  function O() {
    s.value = !1, f();
  }
  return {
    openShare: $,
    closeShare: m,
    toggleHistory: M,
    closeHistory: y,
    openAddTrigger: P,
    closeAddTrigger: N,
    openSim: R,
    closeRunDialog: A,
    toggleRuns: z,
    closeRuns: O
  };
}
function BT(e) {
  const { engine: t, layoutDir: n, viewingRun: i, canvasEl: o, apply: r, prepareCanvasAction: s, fitView: a, canvasFitOptions: l } = e;
  function c(h) {
    const w = h.nodes?.length ? h.nodes : [h.node], k = sn(t.doc, n.value), { parentOf: g, containers: E } = cs(t.doc, k), x = [];
    for (const $ of w) {
      if (!$) continue;
      let { x: m, y: M } = $.position;
      const y = g[String($.id)];
      if (y) {
        const P = E.find((N) => N.id === y);
        if (P) {
          const N = VM(t.doc, y, P.members, k, String($.id)), R = t.doc.nodes[String($.id)];
          ({ x: m, y: M } = FM(m, M, N, R ? Yt(R) : void 0));
        }
      }
      t.recordLayoutEcho(String($.id), m, M), x.push(_t(String($.id), m, M));
    }
    r(x);
  }
  async function u(h = t.doc.direction) {
    if (i.value) return;
    await s();
    const w = o.value?.getBoundingClientRect(), k = Ov(t.doc, h, w ? {
      width: w.width,
      height: w.height,
      minZoom: Vv
    } : void 0), g = Object.entries(k).map(([E, x]) => _t(E, x.x, x.y));
    h !== t.doc.direction && g.unshift(Pb(h)), g.length && await r(g, !0);
  }
  function d() {
    u(t.doc.direction === "TB" ? "LR" : "TB");
  }
  async function f() {
    await s();
    try {
      a(l());
    } catch {
    }
  }
  return { onNodeDragStop: c, runAutoLayout: u, toggleDir: d, fit: f };
}
function VT(e) {
  return Object.values(e.edges).map((t) => {
    const n = e.nodes[t.source_id], i = e.nodes[t.target_id], o = n ? tt(n.title, n.ref) : "Missing source step", r = i ? tt(i.title, i.ref) : "Missing destination step", s = t.source_port ? t.source_port === qt.id ? qt.label : (n ? Ht(n).find((a) => a.id === t.source_port)?.label : void 0) || t.source_port : "Output";
    return {
      id: t.id,
      label: `${o} — ${s} to ${r}`
    };
  });
}
function FT(e) {
  const { engine: t, revision: n, layoutDir: i, clearIntentOverlays: o, rememberOverlayInvoker: r, restoreOverlayFocusFallback: s, onConnect: a } = e, l = G(!1), c = W(() => {
    n.value;
    const g = [];
    for (const E of Object.values(t.doc.nodes)) {
      if (E.kind === "finish" || E.kind === "error") continue;
      const x = tt(E.title, E.ref), $ = Ht(E), m = $.length > 1 || ($[0]?.id ?? "") !== "";
      for (const M of $) {
        const y = m ? M.id : i.value === "LR" ? "out-right" : "out-bottom";
        g.push({
          key: JSON.stringify([E.id, y]),
          nodeId: E.id,
          handle: y,
          label: `${x} — ${M.label || "Output"}`
        });
      }
      ku(E) && g.push({
        key: JSON.stringify([E.id, qt.id]),
        nodeId: E.id,
        handle: qt.id,
        label: `${x} — ${qt.label}`
      });
    }
    return g;
  }), u = W(() => (n.value, Object.values(t.doc.nodes).filter((g) => g.kind !== "start").map((g) => ({ nodeId: g.id, label: tt(g.title, g.ref) })))), d = W(() => (n.value, VT(t.doc))), f = W(() => i.value === "LR" ? "in-left" : "in-top");
  function h(g = null) {
    o(), r(g), l.value = !0;
  }
  function w() {
    l.value = !1, s();
  }
  function k(g) {
    a(g);
  }
  return {
    connectionsOpen: l,
    connectionSources: c,
    connectionTargets: u,
    connectionEdges: d,
    connectionTargetHandle: f,
    openConnections: h,
    closeConnections: w,
    createConnection: k
  };
}
const Dt = 8, zT = 196, HT = 148, UT = 196, qT = 132, wf = 264, bf = 344;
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
function WT(e) {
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
  } = e, f = G(null), h = G(null), w = G(null), k = G(null), g = G(null);
  let E = null, x = null, $ = null, m = !1;
  function M(Q) {
    t.value || (Q.preventDefault(), Q.stopPropagation(), h.value = null, g.value = null, x = null, E = { x: Q.clientX, y: Q.clientY }, f.value = ji(Q.clientX, Q.clientY, UT, qT), ze(() => _f(w.value)));
  }
  function y(Q) {
    M(Q);
  }
  function P(Q) {
    if (kf(Q.event)) {
      if (Q.node.type === "wfFrame" || Q.node.type === "wfNote") {
        M(Q.event);
        return;
      }
      if (Q.node.type === "wfNode") {
        if (t.value) return;
        Q.event.preventDefault(), Q.event.stopPropagation(), f.value = null, E = null, g.value = null, x = null, d?.(Q.node.id);
        const le = ji(Q.event.clientX, Q.event.clientY, zT, HT);
        h.value = { x: le.x, y: le.y, nodeId: Q.node.id }, ze(() => _f(k.value));
      }
    }
  }
  function N() {
    f.value = null, E = null;
  }
  function R() {
    h.value = null;
  }
  function A(Q) {
    if (Q.key === "Escape") {
      Q.preventDefault(), Q.stopPropagation(), R(), N();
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
    const Q = E || f.value;
    if (!Q) return { x: 0, y: 0 };
    const le = o({ x: Q.x, y: Q.y });
    return { x: Math.round(le.x), y: Math.round(le.y) };
  }
  function O() {
    N(), i.value = !0, l();
  }
  function J() {
    const Q = z();
    N(), s(Q);
  }
  function _() {
    const Q = z();
    N(), a(Q);
  }
  function I(Q) {
    m = !1, $ = Q?.nodeId && Q?.handleType === "source" ? { node: Q.nodeId, handle: Q.handleId ?? void 0 } : null;
  }
  function S(Q) {
    m = !0, c(Q);
  }
  function D(Q) {
    u();
    const le = $;
    if ($ = null, m || !le || t.value || !kf(Q)) return;
    const Z = Q.target;
    if (!Z || !Z.classList.contains("vue-flow__pane")) return;
    f.value = null, E = null, h.value = null, x = { x: Q.clientX, y: Q.clientY };
    const ie = ji(Q.clientX, Q.clientY, wf, bf);
    g.value = { x: ie.x, y: ie.y, source: le.node, sourceHandle: le.handle };
  }
  function L(Q, le) {
    if (t.value) return;
    f.value = null, E = null, h.value = null, x = { x: le.x, y: le.y };
    const Z = ji(le.x, le.y, wf, bf);
    g.value = { x: Z.x, y: Z.y, edgeId: Q };
  }
  function U() {
    g.value = null, x = null;
  }
  function te(Q) {
    const le = g.value, Z = x || le;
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
    paneMenu: f,
    nodeMenu: h,
    paneMenuEl: w,
    nodeMenuEl: k,
    openPaneMenu: M,
    onPaneContextMenu: y,
    onNodeContextMenu: P,
    closePaneMenu: N,
    closeNodeMenu: R,
    onMenuKeyDown: A,
    menuAddStep: O,
    menuAddNote: J,
    menuAddFrame: _,
    dropPicker: g,
    openEdgeInsertPicker: L,
    onConnectStart: I,
    onConnect: S,
    onConnectEnd: D,
    closeDropPicker: U,
    dropPickerPick: te
  };
}
function $f(e, t, n, i, o = 12, r = 14) {
  const s = t.left + n / 2 + o, a = t.right - n / 2 - o, l = s <= a ? Math.min(Math.max(e.left, s), a) : (t.left + t.right) / 2, c = t.top + i + r + o, u = t.bottom - o, d = c <= u ? Math.min(Math.max(e.top, c), u) : Math.max(t.top + o, u);
  return { left: l, top: d };
}
function jT(e, t, n, i) {
  return {
    left: e.left - t / 2,
    right: e.left + t / 2,
    top: e.top - i - n,
    bottom: e.top - i
  };
}
function GT(e, t) {
  const n = Math.max(0, Math.min(e.right, t.right) - Math.max(e.left, t.left)), i = Math.max(0, Math.min(e.bottom, t.bottom) - Math.max(e.top, t.top));
  return n * i;
}
function YT(e, t, n, i, o, r = 12, s = 14) {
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
    const d = $f(u, t, n, i, r, s), f = jT(d, n, i, s), h = o.reduce((g, E) => g + GT(f, E), 0), w = (d.left - e.left) ** 2 + (d.top - e.top) ** 2, k = h * 1e6 + w;
    k < c && (l = d, c = k);
  }
  return l;
}
function XT(e, t, n) {
  return {
    left: Math.min(Math.max(e.left + 14, 8), Math.max(8, t - 190)),
    top: Math.min(Math.max(e.top + 14, 8), Math.max(8, n - 44))
  };
}
function KT(e) {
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
    rebuild: f
  } = e, h = G(null), w = Dl(/* @__PURE__ */ new Map()), k = G(0);
  Ne(l, () => {
    for (const R of [...w.keys()]) u.has(R) || w.delete(R);
    c.value || (h.value = null), f();
  }), Ne(() => c.value?.id, () => {
    h.value = null;
  });
  function g(R, A) {
    return !!R && Math.abs(R.width - A.width) < 0.5 && Math.abs(R.height - A.height) < 0.5;
  }
  function E(R) {
    g(h.value, R) || (h.value = R, k.value++);
  }
  function x(R, A) {
    g(w.get(R), A) || (w.set(R, A), k.value++);
  }
  function $(R) {
    const A = o(R);
    if (!A) return null;
    const z = A.computedPosition || A.position, O = A.dimensions || { width: 180, height: 64 };
    return z ? { x: z.x + (O.width || 180) / 2, y: z.y + (O.height || 64) / 2 } : null;
  }
  function m(R) {
    const A = r();
    return n.value.flatMap((z) => {
      const O = o(z.id);
      if (!O) return [];
      const J = O.computedPosition || O.position, _ = O.dimensions || { width: 180, height: 64 };
      if (!J) return [];
      const I = R.left + A.x + J.x * A.zoom, S = R.top + A.y + J.y * A.zoom;
      return [{
        left: I,
        top: S,
        right: I + (_.width || 180) * A.zoom,
        bottom: S + (_.height || 64) * A.zoom
      }];
    });
  }
  function M(R, A, z) {
    const O = $(R), J = $(A);
    if (!O || !J) return null;
    const _ = i.value?.getBoundingClientRect(), I = r(), S = (O.x + J.x) / 2, D = (O.y + J.y) / 2, L = { left: (_?.left || 0) + I.x + S * I.zoom, top: (_?.top || 0) + I.y + D * I.zoom };
    return _ ? {
      ...YT(L, _, z.width, z.height, m(_)),
      maxHeight: Math.max(80, _.height - 24)
    } : { ...L, maxHeight: Math.max(80, window.innerHeight - 24) };
  }
  const y = W(() => {
    s.value, a.value, l.value, k.value;
    const R = c.value;
    return R ? M(R.sourceId, R.targetId, h.value || { width: 300, height: 1 }) : null;
  }), P = W(() => {
    s.value, a.value, l.value, k.value;
    const R = [];
    for (const A of u.values()) {
      if (!t.doc.edges[A.id]) continue;
      const z = w.get(A.id), O = M(A.sourceId, A.targetId, z || { width: 300, height: 1 });
      O && R.push({ id: A.id, entry: A, left: O.left, top: O.top, maxHeight: O.maxHeight, placed: !!z });
    }
    return R;
  }), N = W(() => d.value ? XT(
    { left: d.value.x, top: d.value.y },
    window.innerWidth,
    window.innerHeight
  ) : null);
  return {
    pendingOverlaySize: h,
    autoOverlaySizes: w,
    pendingAnchor: y,
    autoMapAnchored: P,
    connectHintPosition: N,
    measurePending: E,
    measureAuto: x
  };
}
function ZT(e) {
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
async function JT(e, t) {
  try {
    const n = [];
    let i = 0;
    do {
      const o = e.includes("?") ? "&" : "?", s = (await ho.get(`${e}${o}limit=100&offset=${i}`)).data;
      if (s && s.success === !1) return { rows: [], error: ut(s.error) || `${e} failed` };
      n.push(...ZT(s?.[t]));
      const a = s?.next_offset;
      if (a != null && (typeof a != "number" || !Number.isSafeInteger(a) || a <= i)) return { rows: [], error: `${e} returns an invalid offset` };
      i = a ?? void 0;
    } while (i !== void 0);
    return { rows: n };
  } catch (n) {
    return { rows: [], error: n instanceof Error ? n.message : `couldn’t load ${e}` };
  }
}
function QT(e) {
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
      label: ut(t.label) || yu(ut(t.id)) || "Output",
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
function eO(e) {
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
const tO = [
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
], nO = [
  { paletteId: "boundary:start", kind: "start", category: "Structure", title: dt.start.label, subtitle: "Declares the run input", icon: dt.start.icon },
  { paletteId: "boundary:finish", kind: "finish", category: "Structure", title: dt.finish.label, subtitle: "Declares the successful output", icon: dt.finish.icon },
  { paletteId: "boundary:error", kind: "error", category: "Structure", title: dt.error.label, subtitle: "Declares the failed output", icon: dt.error.icon }
], oO = 12;
function iO(e) {
  const n = (e || "").split(":")[0].split(".").filter(Boolean), i = n.length >= 2 ? n[1] : n[0];
  return i ? yu(i) : "Other";
}
function rO(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e) {
    const i = iO(n.ref);
    t.has(i) || t.set(i, []), t.get(i).push(n);
  }
  return [...t.entries()].sort((n, i) => n[0].localeCompare(i[0])).map(([n, i]) => ({ module: n, items: [...i].sort((o, r) => o.title.localeCompare(r.title)) }));
}
const sO = "Notes";
function aO(e, t, n) {
  const i = t.trim().toLowerCase(), o = /* @__PURE__ */ new Map(), r = [...n];
  for (const s of n) o.set(s, []);
  for (const s of e)
    i && !`${s.title} ${s.subtitle} ${s.ref || ""} ${s.kind} ${s.category}`.toLowerCase().includes(i) || (o.has(s.category) || (o.set(s.category, []), r.push(s.category)), o.get(s.category).push(s));
  return r.filter((s) => s === sO || (o.get(s)?.length ?? 0) > 0).map((s) => ({ cat: s, items: o.get(s) || [] }));
}
async function lO() {
  const e = await JT("/api/v1/workflows/blocks?fields=blurb,input_schema,config_schema,config_wc,output_schema,error_schema,ports,execution", "blocks"), t = e.rows.map(QT).filter((i) => i.id && i.public === !0);
  return xw(t), { items: [
    ...nO,
    ...t.map(eO),
    ...tO
  ], errors: e.error ? [e.error] : [] };
}
function uO(e) {
  const { workflowId: t, engine: n, catalog: i, catalogErrors: o, catalogLoading: r, load: s, loadPublishedState: a, rebuild: l } = e;
  async function c() {
    try {
      const d = await lO();
      i.value = d.items, o.value = d.errors;
    } catch (d) {
      i.value = [], o.value = [qe(d, "Couldn’t load Workflow steps.")];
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
        Po(`workflow.${t}`, (d) => {
          const f = d && typeof d == "object" ? d : {}, h = f.data && typeof f.data == "object" ? f.data : f;
          if (h.workflow_id && String(h.workflow_id) !== t) return;
          const w = Array.isArray(h.events) ? h.events : [];
          if (!w.length) return;
          const k = n.ingest(w);
          if (k.needsRefetch) {
            s();
            return;
          }
          k.changed && l();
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
const cO = "kickside.wf.pinned_outputs:";
function El(e) {
  return `${cO}${e}`;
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
    const n = t.getItem(El(e));
    if (!n) return {};
    const i = JSON.parse(n);
    return i && typeof i == "object" && !Array.isArray(i) ? i : {};
  } catch {
    return {};
  }
}
function dO(e, t) {
  if (!e) return;
  const n = Hv();
  if (n)
    try {
      Object.keys(t).length === 0 ? n.removeItem(El(e)) : n.setItem(El(e), JSON.stringify(t));
    } catch {
    }
}
var on = /* @__PURE__ */ ((e) => (e.Lines = "lines", e.Dots = "dots", e))(on || {});
const Uv = function({ dimensions: e, size: t, color: n }) {
  return We("path", {
    stroke: n,
    "stroke-width": t,
    d: `M${e[0] / 2} 0 V${e[1]} M0 ${e[1] / 2} H${e[0]}`
  });
}, qv = function({ radius: e, color: t }) {
  return We("circle", { cx: e, cy: e, r: e, fill: t });
};
on.Lines + "", on.Dots + "";
const fO = {
  [on.Dots]: "#81818a",
  [on.Lines]: "#eee"
}, pO = ["id", "x", "y", "width", "height", "patternTransform"], hO = {
  key: 2,
  height: "100",
  width: "100"
}, vO = ["fill"], gO = ["x", "y", "fill"], mO = {
  name: "Background",
  compatConfig: { MODE: 3 }
}, Wv = /* @__PURE__ */ Ce({
  ...mO,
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
      const s = n.value.zoom, [a, l] = Array.isArray(e.gap) ? e.gap : [e.gap, e.gap], c = [a * s || 1, l * s || 1], u = e.size * s, [d, f] = Array.isArray(e.offset) ? e.offset : [e.offset, e.offset], h = [d * s || 1 + c[0] / 2, f * s || 1 + c[1] / 2];
      return {
        scaledGap: c,
        offset: h,
        size: u
      };
    }), o = De(() => `pattern-${t}${e.id ? `-${e.id}` : ""}`), r = De(() => e.color || e.patternColor || fO[e.variant || on.Dots]);
    return (s, a) => (b(), C("svg", {
      class: "vue-flow__background vue-flow__container",
      style: Ge({
        height: `${s.height > 100 ? 100 : s.height}%`,
        width: `${s.width > 100 ? 100 : s.width}%`
      })
    }, [
      Ye(s.$slots, "pattern-container", { id: o.value }, () => [
        v("pattern", {
          id: o.value,
          x: p(n).x % i.value.scaledGap[0],
          y: p(n).y % i.value.scaledGap[1],
          width: i.value.scaledGap[0],
          height: i.value.scaledGap[1],
          patternTransform: `translate(-${i.value.offset[0]},-${i.value.offset[1]})`,
          patternUnits: "userSpaceOnUse"
        }, [
          Ye(s.$slots, "pattern", {}, () => [
            s.variant === p(on).Lines ? (b(), ue(p(Uv), {
              key: 0,
              size: s.lineWidth,
              color: r.value,
              dimensions: i.value.scaledGap
            }, null, 8, ["size", "color", "dimensions"])) : s.variant === p(on).Dots ? (b(), ue(p(qv), {
              key: 1,
              color: r.value,
              radius: i.value.size / 2
            }, null, 8, ["color", "radius"])) : Y("", !0),
            s.bgColor ? (b(), C("svg", hO, [
              v("rect", {
                width: "100%",
                height: "100%",
                fill: s.bgColor
              }, null, 8, vO)
            ])) : Y("", !0)
          ])
        ], 8, pO)
      ]),
      v("rect", {
        x: s.x,
        y: s.y,
        width: "100%",
        height: "100%",
        fill: `url(#${o.value})`
      }, null, 8, gO),
      Ye(s.$slots, "default", { id: o.value })
    ], 4));
  }
}), yO = {
  name: "ControlButton",
  compatConfig: { MODE: 3 }
}, wO = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [i, o] of t)
    n[i] = o;
  return n;
}, bO = {
  type: "button",
  class: "vue-flow__controls-button"
};
function kO(e, t, n, i, o, r) {
  return b(), C("button", bO, [
    Ye(e.$slots, "default")
  ]);
}
const Gi = /* @__PURE__ */ wO(yO, [["render", kO]]), _O = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 32 32"
}, $O = /* @__PURE__ */ v("path", { d: "M32 18.133H18.133V32h-4.266V18.133H0v-4.266h13.867V0h4.266v13.867H32z" }, null, -1), EO = [
  $O
];
function xO(e, t) {
  return b(), C("svg", _O, EO);
}
const SO = { render: xO }, CO = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 32 5"
}, NO = /* @__PURE__ */ v("path", { d: "M0 0h32v4.2H0z" }, null, -1), IO = [
  NO
];
function MO(e, t) {
  return b(), C("svg", CO, IO);
}
const TO = { render: MO }, OO = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 32 30"
}, AO = /* @__PURE__ */ v("path", { d: "M3.692 4.63c0-.53.4-.938.939-.938h5.215V0H4.708C2.13 0 0 2.054 0 4.63v5.216h3.692V4.631zM27.354 0h-5.2v3.692h5.17c.53 0 .984.4.984.939v5.215H32V4.631A4.624 4.624 0 0 0 27.354 0zm.954 24.83c0 .532-.4.94-.939.94h-5.215v3.768h5.215c2.577 0 4.631-2.13 4.631-4.707v-5.139h-3.692v5.139zm-23.677.94a.919.919 0 0 1-.939-.94v-5.138H0v5.139c0 2.577 2.13 4.707 4.708 4.707h5.138V25.77H4.631z" }, null, -1), RO = [
  AO
];
function DO(e, t) {
  return b(), C("svg", OO, RO);
}
const PO = { render: DO }, LO = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 25 32"
}, BO = /* @__PURE__ */ v("path", { d: "M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0 8 0 4.571 3.429 4.571 7.619v3.048H3.048A3.056 3.056 0 0 0 0 13.714v15.238A3.056 3.056 0 0 0 3.048 32h18.285a3.056 3.056 0 0 0 3.048-3.048V13.714a3.056 3.056 0 0 0-3.048-3.047zM12.19 24.533a3.056 3.056 0 0 1-3.047-3.047 3.056 3.056 0 0 1 3.047-3.048 3.056 3.056 0 0 1 3.048 3.048 3.056 3.056 0 0 1-3.048 3.047zm4.724-13.866H7.467V7.619c0-2.59 2.133-4.724 4.723-4.724 2.591 0 4.724 2.133 4.724 4.724v3.048z" }, null, -1), VO = [
  BO
];
function FO(e, t) {
  return b(), C("svg", LO, VO);
}
const zO = { render: FO }, HO = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 25 32"
}, UO = /* @__PURE__ */ v("path", { d: "M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0c-4.114 1.828-1.37 2.133.305 2.438 1.676.305 4.42 2.59 4.42 5.181v3.048H3.047A3.056 3.056 0 0 0 0 13.714v15.238A3.056 3.056 0 0 0 3.048 32h18.285a3.056 3.056 0 0 0 3.048-3.048V13.714a3.056 3.056 0 0 0-3.048-3.047zM12.19 24.533a3.056 3.056 0 0 1-3.047-3.047 3.056 3.056 0 0 1 3.047-3.048 3.056 3.056 0 0 1 3.048 3.048 3.056 3.056 0 0 1-3.048 3.047z" }, null, -1), qO = [
  UO
];
function WO(e, t) {
  return b(), C("svg", HO, qO);
}
const jO = { render: WO }, GO = {
  name: "Controls",
  compatConfig: { MODE: 3 }
}, YO = /* @__PURE__ */ Ce({
  ...GO,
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
    } = Ue(), f = De(() => n.value || i.value || o.value), h = De(() => c.value.zoom <= u.value), w = De(() => c.value.zoom >= d.value);
    function k() {
      s(), t("zoomIn");
    }
    function g() {
      a(), t("zoomOut");
    }
    function E() {
      l(e.fitViewParams), t("fitView");
    }
    function x() {
      r(!f.value), t("interactionChange", !f.value);
    }
    return ($, m) => (b(), ue(p(Ph), {
      class: "vue-flow__controls",
      position: $.position
    }, {
      default: ae(() => [
        Ye($.$slots, "top"),
        $.showZoom ? (b(), C(de, { key: 0 }, [
          Ye($.$slots, "control-zoom-in", {}, () => [
            V(Gi, {
              class: "vue-flow__controls-zoomin",
              disabled: w.value,
              onClick: k
            }, {
              default: ae(() => [
                Ye($.$slots, "icon-zoom-in", {}, () => [
                  (b(), ue(kn(p(SO))))
                ])
              ]),
              _: 3
            }, 8, ["disabled"])
          ]),
          Ye($.$slots, "control-zoom-out", {}, () => [
            V(Gi, {
              class: "vue-flow__controls-zoomout",
              disabled: h.value,
              onClick: g
            }, {
              default: ae(() => [
                Ye($.$slots, "icon-zoom-out", {}, () => [
                  (b(), ue(kn(p(TO))))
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
                (b(), ue(kn(p(PO))))
              ])
            ]),
            _: 3
          })
        ]) : Y("", !0),
        $.showInteractive ? Ye($.$slots, "control-interactive", { key: 2 }, () => [
          $.showInteractive ? (b(), ue(Gi, {
            key: 0,
            class: "vue-flow__controls-interactive",
            onClick: x
          }, {
            default: ae(() => [
              f.value ? Ye($.$slots, "icon-unlock", { key: 0 }, () => [
                (b(), ue(kn(p(jO))))
              ]) : Y("", !0),
              f.value ? Y("", !0) : Ye($.$slots, "icon-lock", { key: 1 }, () => [
                (b(), ue(kn(p(zO))))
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
var XO = { value: () => {
} };
function $u() {
  for (var e = 0, t = arguments.length, n = {}, i; e < t; ++e) {
    if (!(i = arguments[e] + "") || i in n || /[\s.]/.test(i)) throw new Error("illegal type: " + i);
    n[i] = [];
  }
  return new cr(n);
}
function cr(e) {
  this._ = e;
}
function KO(e, t) {
  return e.trim().split(/^|\s+/).map(function(n) {
    var i = "", o = n.indexOf(".");
    if (o >= 0 && (i = n.slice(o + 1), n = n.slice(0, o)), n && !t.hasOwnProperty(n)) throw new Error("unknown type: " + n);
    return { type: n, name: i };
  });
}
cr.prototype = $u.prototype = {
  constructor: cr,
  on: function(e, t) {
    var n = this._, i = KO(e + "", n), o, r = -1, s = i.length;
    if (arguments.length < 2) {
      for (; ++r < s; ) if ((o = (e = i[r]).type) && (o = ZO(n[o], e.name))) return o;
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
    return new cr(e);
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
function ZO(e, t) {
  for (var n = 0, i = e.length, o; n < i; ++n)
    if ((o = e[n]).name === t)
      return o.value;
}
function xf(e, t, n) {
  for (var i = 0, o = e.length; i < o; ++i)
    if (e[i].name === t) {
      e[i] = XO, e = e.slice(0, i).concat(e.slice(i + 1));
      break;
    }
  return n != null && e.push({ name: t, value: n }), e;
}
var xl = "http://www.w3.org/1999/xhtml";
const Sf = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: xl,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};
function ds(e) {
  var t = e += "", n = t.indexOf(":");
  return n >= 0 && (t = e.slice(0, n)) !== "xmlns" && (e = e.slice(n + 1)), Sf.hasOwnProperty(t) ? { space: Sf[t], local: e } : e;
}
function JO(e) {
  return function() {
    var t = this.ownerDocument, n = this.namespaceURI;
    return n === xl && t.documentElement.namespaceURI === xl ? t.createElement(e) : t.createElementNS(n, e);
  };
}
function QO(e) {
  return function() {
    return this.ownerDocument.createElementNS(e.space, e.local);
  };
}
function jv(e) {
  var t = ds(e);
  return (t.local ? QO : JO)(t);
}
function eA() {
}
function Eu(e) {
  return e == null ? eA : function() {
    return this.querySelector(e);
  };
}
function tA(e) {
  typeof e != "function" && (e = Eu(e));
  for (var t = this._groups, n = t.length, i = new Array(n), o = 0; o < n; ++o)
    for (var r = t[o], s = r.length, a = i[o] = new Array(s), l, c, u = 0; u < s; ++u)
      (l = r[u]) && (c = e.call(l, l.__data__, u, r)) && ("__data__" in l && (c.__data__ = l.__data__), a[u] = c);
  return new bt(i, this._parents);
}
function nA(e) {
  return e == null ? [] : Array.isArray(e) ? e : Array.from(e);
}
function oA() {
  return [];
}
function Gv(e) {
  return e == null ? oA : function() {
    return this.querySelectorAll(e);
  };
}
function iA(e) {
  return function() {
    return nA(e.apply(this, arguments));
  };
}
function rA(e) {
  typeof e == "function" ? e = iA(e) : e = Gv(e);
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
var sA = Array.prototype.find;
function aA(e) {
  return function() {
    return sA.call(this.children, e);
  };
}
function lA() {
  return this.firstElementChild;
}
function uA(e) {
  return this.select(e == null ? lA : aA(typeof e == "function" ? e : Xv(e)));
}
var cA = Array.prototype.filter;
function dA() {
  return Array.from(this.children);
}
function fA(e) {
  return function() {
    return cA.call(this.children, e);
  };
}
function pA(e) {
  return this.selectAll(e == null ? dA : fA(typeof e == "function" ? e : Xv(e)));
}
function hA(e) {
  typeof e != "function" && (e = Yv(e));
  for (var t = this._groups, n = t.length, i = new Array(n), o = 0; o < n; ++o)
    for (var r = t[o], s = r.length, a = i[o] = [], l, c = 0; c < s; ++c)
      (l = r[c]) && e.call(l, l.__data__, c, r) && a.push(l);
  return new bt(i, this._parents);
}
function Kv(e) {
  return new Array(e.length);
}
function vA() {
  return new bt(this._enter || this._groups.map(Kv), this._parents);
}
function Fr(e, t) {
  this.ownerDocument = e.ownerDocument, this.namespaceURI = e.namespaceURI, this._next = null, this._parent = e, this.__data__ = t;
}
Fr.prototype = {
  constructor: Fr,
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
function gA(e) {
  return function() {
    return e;
  };
}
function mA(e, t, n, i, o, r) {
  for (var s = 0, a, l = t.length, c = r.length; s < c; ++s)
    (a = t[s]) ? (a.__data__ = r[s], i[s] = a) : n[s] = new Fr(e, r[s]);
  for (; s < l; ++s)
    (a = t[s]) && (o[s] = a);
}
function yA(e, t, n, i, o, r, s) {
  var a, l, c = /* @__PURE__ */ new Map(), u = t.length, d = r.length, f = new Array(u), h;
  for (a = 0; a < u; ++a)
    (l = t[a]) && (f[a] = h = s.call(l, l.__data__, a, t) + "", c.has(h) ? o[a] = l : c.set(h, l));
  for (a = 0; a < d; ++a)
    h = s.call(e, r[a], a, r) + "", (l = c.get(h)) ? (i[a] = l, l.__data__ = r[a], c.delete(h)) : n[a] = new Fr(e, r[a]);
  for (a = 0; a < u; ++a)
    (l = t[a]) && c.get(f[a]) === l && (o[a] = l);
}
function wA(e) {
  return e.__data__;
}
function bA(e, t) {
  if (!arguments.length) return Array.from(this, wA);
  var n = t ? yA : mA, i = this._parents, o = this._groups;
  typeof e != "function" && (e = gA(e));
  for (var r = o.length, s = new Array(r), a = new Array(r), l = new Array(r), c = 0; c < r; ++c) {
    var u = i[c], d = o[c], f = d.length, h = kA(e.call(u, u && u.__data__, c, i)), w = h.length, k = a[c] = new Array(w), g = s[c] = new Array(w), E = l[c] = new Array(f);
    n(u, d, k, g, E, h, t);
    for (var x = 0, $ = 0, m, M; x < w; ++x)
      if (m = k[x]) {
        for (x >= $ && ($ = x + 1); !(M = g[$]) && ++$ < w; ) ;
        m._next = M || null;
      }
  }
  return s = new bt(s, i), s._enter = a, s._exit = l, s;
}
function kA(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function _A() {
  return new bt(this._exit || this._groups.map(Kv), this._parents);
}
function $A(e, t, n) {
  var i = this.enter(), o = this, r = this.exit();
  return typeof e == "function" ? (i = e(i), i && (i = i.selection())) : i = i.append(e + ""), t != null && (o = t(o), o && (o = o.selection())), n == null ? r.remove() : n(r), i && o ? i.merge(o).order() : o;
}
function EA(e) {
  for (var t = e.selection ? e.selection() : e, n = this._groups, i = t._groups, o = n.length, r = i.length, s = Math.min(o, r), a = new Array(o), l = 0; l < s; ++l)
    for (var c = n[l], u = i[l], d = c.length, f = a[l] = new Array(d), h, w = 0; w < d; ++w)
      (h = c[w] || u[w]) && (f[w] = h);
  for (; l < o; ++l)
    a[l] = n[l];
  return new bt(a, this._parents);
}
function xA() {
  for (var e = this._groups, t = -1, n = e.length; ++t < n; )
    for (var i = e[t], o = i.length - 1, r = i[o], s; --o >= 0; )
      (s = i[o]) && (r && s.compareDocumentPosition(r) ^ 4 && r.parentNode.insertBefore(s, r), r = s);
  return this;
}
function SA(e) {
  e || (e = CA);
  function t(d, f) {
    return d && f ? e(d.__data__, f.__data__) : !d - !f;
  }
  for (var n = this._groups, i = n.length, o = new Array(i), r = 0; r < i; ++r) {
    for (var s = n[r], a = s.length, l = o[r] = new Array(a), c, u = 0; u < a; ++u)
      (c = s[u]) && (l[u] = c);
    l.sort(t);
  }
  return new bt(o, this._parents).order();
}
function CA(e, t) {
  return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function NA() {
  var e = arguments[0];
  return arguments[0] = this, e.apply(null, arguments), this;
}
function IA() {
  return Array.from(this);
}
function MA() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var i = e[t], o = 0, r = i.length; o < r; ++o) {
      var s = i[o];
      if (s) return s;
    }
  return null;
}
function TA() {
  let e = 0;
  for (const t of this) ++e;
  return e;
}
function OA() {
  return !this.node();
}
function AA(e) {
  for (var t = this._groups, n = 0, i = t.length; n < i; ++n)
    for (var o = t[n], r = 0, s = o.length, a; r < s; ++r)
      (a = o[r]) && e.call(a, a.__data__, r, o);
  return this;
}
function RA(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function DA(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function PA(e, t) {
  return function() {
    this.setAttribute(e, t);
  };
}
function LA(e, t) {
  return function() {
    this.setAttributeNS(e.space, e.local, t);
  };
}
function BA(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttribute(e) : this.setAttribute(e, n);
  };
}
function VA(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttributeNS(e.space, e.local) : this.setAttributeNS(e.space, e.local, n);
  };
}
function FA(e, t) {
  var n = ds(e);
  if (arguments.length < 2) {
    var i = this.node();
    return n.local ? i.getAttributeNS(n.space, n.local) : i.getAttribute(n);
  }
  return this.each((t == null ? n.local ? DA : RA : typeof t == "function" ? n.local ? VA : BA : n.local ? LA : PA)(n, t));
}
function Zv(e) {
  return e.ownerDocument && e.ownerDocument.defaultView || e.document && e || e.defaultView;
}
function zA(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function HA(e, t, n) {
  return function() {
    this.style.setProperty(e, t, n);
  };
}
function UA(e, t, n) {
  return function() {
    var i = t.apply(this, arguments);
    i == null ? this.style.removeProperty(e) : this.style.setProperty(e, i, n);
  };
}
function qA(e, t, n) {
  return arguments.length > 1 ? this.each((t == null ? zA : typeof t == "function" ? UA : HA)(e, t, n ?? "")) : fo(this.node(), e);
}
function fo(e, t) {
  return e.style.getPropertyValue(t) || Zv(e).getComputedStyle(e, null).getPropertyValue(t);
}
function WA(e) {
  return function() {
    delete this[e];
  };
}
function jA(e, t) {
  return function() {
    this[e] = t;
  };
}
function GA(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? delete this[e] : this[e] = n;
  };
}
function YA(e, t) {
  return arguments.length > 1 ? this.each((t == null ? WA : typeof t == "function" ? GA : jA)(e, t)) : this.node()[e];
}
function Jv(e) {
  return e.trim().split(/^|\s+/);
}
function xu(e) {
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
  for (var n = xu(e), i = -1, o = t.length; ++i < o; ) n.add(t[i]);
}
function tg(e, t) {
  for (var n = xu(e), i = -1, o = t.length; ++i < o; ) n.remove(t[i]);
}
function XA(e) {
  return function() {
    eg(this, e);
  };
}
function KA(e) {
  return function() {
    tg(this, e);
  };
}
function ZA(e, t) {
  return function() {
    (t.apply(this, arguments) ? eg : tg)(this, e);
  };
}
function JA(e, t) {
  var n = Jv(e + "");
  if (arguments.length < 2) {
    for (var i = xu(this.node()), o = -1, r = n.length; ++o < r; ) if (!i.contains(n[o])) return !1;
    return !0;
  }
  return this.each((typeof t == "function" ? ZA : t ? XA : KA)(n, t));
}
function QA() {
  this.textContent = "";
}
function eR(e) {
  return function() {
    this.textContent = e;
  };
}
function tR(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.textContent = t ?? "";
  };
}
function nR(e) {
  return arguments.length ? this.each(e == null ? QA : (typeof e == "function" ? tR : eR)(e)) : this.node().textContent;
}
function oR() {
  this.innerHTML = "";
}
function iR(e) {
  return function() {
    this.innerHTML = e;
  };
}
function rR(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.innerHTML = t ?? "";
  };
}
function sR(e) {
  return arguments.length ? this.each(e == null ? oR : (typeof e == "function" ? rR : iR)(e)) : this.node().innerHTML;
}
function aR() {
  this.nextSibling && this.parentNode.appendChild(this);
}
function lR() {
  return this.each(aR);
}
function uR() {
  this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function cR() {
  return this.each(uR);
}
function dR(e) {
  var t = typeof e == "function" ? e : jv(e);
  return this.select(function() {
    return this.appendChild(t.apply(this, arguments));
  });
}
function fR() {
  return null;
}
function pR(e, t) {
  var n = typeof e == "function" ? e : jv(e), i = t == null ? fR : typeof t == "function" ? t : Eu(t);
  return this.select(function() {
    return this.insertBefore(n.apply(this, arguments), i.apply(this, arguments) || null);
  });
}
function hR() {
  var e = this.parentNode;
  e && e.removeChild(this);
}
function vR() {
  return this.each(hR);
}
function gR() {
  var e = this.cloneNode(!1), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function mR() {
  var e = this.cloneNode(!0), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function yR(e) {
  return this.select(e ? mR : gR);
}
function wR(e) {
  return arguments.length ? this.property("__data__", e) : this.node().__data__;
}
function bR(e) {
  return function(t) {
    e.call(this, t, this.__data__);
  };
}
function kR(e) {
  return e.trim().split(/^|\s+/).map(function(t) {
    var n = "", i = t.indexOf(".");
    return i >= 0 && (n = t.slice(i + 1), t = t.slice(0, i)), { type: t, name: n };
  });
}
function _R(e) {
  return function() {
    var t = this.__on;
    if (t) {
      for (var n = 0, i = -1, o = t.length, r; n < o; ++n)
        r = t[n], (!e.type || r.type === e.type) && r.name === e.name ? this.removeEventListener(r.type, r.listener, r.options) : t[++i] = r;
      ++i ? t.length = i : delete this.__on;
    }
  };
}
function $R(e, t, n) {
  return function() {
    var i = this.__on, o, r = bR(t);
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
function ER(e, t, n) {
  var i = kR(e + ""), o, r = i.length, s;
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
  for (a = t ? $R : _R, o = 0; o < r; ++o) this.each(a(i[o], t, n));
  return this;
}
function ng(e, t, n) {
  var i = Zv(e), o = i.CustomEvent;
  typeof o == "function" ? o = new o(t, n) : (o = i.document.createEvent("Event"), n ? (o.initEvent(t, n.bubbles, n.cancelable), o.detail = n.detail) : o.initEvent(t, !1, !1)), e.dispatchEvent(o);
}
function xR(e, t) {
  return function() {
    return ng(this, e, t);
  };
}
function SR(e, t) {
  return function() {
    return ng(this, e, t.apply(this, arguments));
  };
}
function CR(e, t) {
  return this.each((typeof t == "function" ? SR : xR)(e, t));
}
function* NR() {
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
function IR() {
  return this;
}
bt.prototype = ki.prototype = {
  constructor: bt,
  select: tA,
  selectAll: rA,
  selectChild: uA,
  selectChildren: pA,
  filter: hA,
  data: bA,
  enter: vA,
  exit: _A,
  join: $A,
  merge: EA,
  selection: IR,
  order: xA,
  sort: SA,
  call: NA,
  nodes: IA,
  node: MA,
  size: TA,
  empty: OA,
  each: AA,
  attr: FA,
  style: qA,
  property: YA,
  classed: JA,
  text: nR,
  html: sR,
  raise: lR,
  lower: cR,
  append: dR,
  insert: pR,
  remove: vR,
  clone: yR,
  datum: wR,
  on: ER,
  dispatch: CR,
  [Symbol.iterator]: NR
};
function _n(e) {
  return typeof e == "string" ? new bt([[document.querySelector(e)]], [document.documentElement]) : new bt([[e]], og);
}
function MR(e) {
  let t;
  for (; t = e.sourceEvent; ) e = t;
  return e;
}
function yn(e, t) {
  if (e = MR(e), t === void 0 && (t = e.currentTarget), t) {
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
const Sl = { capture: !0, passive: !1 };
function Cl(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function TR(e) {
  var t = e.document.documentElement, n = _n(e).on("dragstart.drag", Cl, Sl);
  "onselectstart" in t ? n.on("selectstart.drag", Cl, Sl) : (t.__noselect = t.style.MozUserSelect, t.style.MozUserSelect = "none");
}
function OR(e, t) {
  var n = e.document.documentElement, i = _n(e).on("dragstart.drag", null);
  t && (i.on("click.drag", Cl, Sl), setTimeout(function() {
    i.on("click.drag", null);
  }, 0)), "onselectstart" in n ? i.on("selectstart.drag", null) : (n.style.MozUserSelect = n.__noselect, delete n.__noselect);
}
function Su(e, t, n) {
  e.prototype = t.prototype = n, n.constructor = e;
}
function ig(e, t) {
  var n = Object.create(e.prototype);
  for (var i in t) n[i] = t[i];
  return n;
}
function _i() {
}
var ci = 0.7, zr = 1 / ci, ro = "\\s*([+-]?\\d+)\\s*", di = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", jt = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", AR = /^#([0-9a-f]{3,8})$/, RR = new RegExp(`^rgb\\(${ro},${ro},${ro}\\)$`), DR = new RegExp(`^rgb\\(${jt},${jt},${jt}\\)$`), PR = new RegExp(`^rgba\\(${ro},${ro},${ro},${di}\\)$`), LR = new RegExp(`^rgba\\(${jt},${jt},${jt},${di}\\)$`), BR = new RegExp(`^hsl\\(${di},${jt},${jt}\\)$`), VR = new RegExp(`^hsla\\(${di},${jt},${jt},${di}\\)$`), Cf = {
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
Su(_i, fi, {
  copy(e) {
    return Object.assign(new this.constructor(), this, e);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: Nf,
  // Deprecated! Use color.formatHex.
  formatHex: Nf,
  formatHex8: FR,
  formatHsl: zR,
  formatRgb: If,
  toString: If
});
function Nf() {
  return this.rgb().formatHex();
}
function FR() {
  return this.rgb().formatHex8();
}
function zR() {
  return rg(this).formatHsl();
}
function If() {
  return this.rgb().formatRgb();
}
function fi(e) {
  var t, n;
  return e = (e + "").trim().toLowerCase(), (t = AR.exec(e)) ? (n = t[1].length, t = parseInt(t[1], 16), n === 6 ? Mf(t) : n === 3 ? new yt(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : n === 8 ? Yi(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : n === 4 ? Yi(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = RR.exec(e)) ? new yt(t[1], t[2], t[3], 1) : (t = DR.exec(e)) ? new yt(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = PR.exec(e)) ? Yi(t[1], t[2], t[3], t[4]) : (t = LR.exec(e)) ? Yi(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = BR.exec(e)) ? Af(t[1], t[2] / 100, t[3] / 100, 1) : (t = VR.exec(e)) ? Af(t[1], t[2] / 100, t[3] / 100, t[4]) : Cf.hasOwnProperty(e) ? Mf(Cf[e]) : e === "transparent" ? new yt(NaN, NaN, NaN, 0) : null;
}
function Mf(e) {
  return new yt(e >> 16 & 255, e >> 8 & 255, e & 255, 1);
}
function Yi(e, t, n, i) {
  return i <= 0 && (e = t = n = NaN), new yt(e, t, n, i);
}
function HR(e) {
  return e instanceof _i || (e = fi(e)), e ? (e = e.rgb(), new yt(e.r, e.g, e.b, e.opacity)) : new yt();
}
function Nl(e, t, n, i) {
  return arguments.length === 1 ? HR(e) : new yt(e, t, n, i ?? 1);
}
function yt(e, t, n, i) {
  this.r = +e, this.g = +t, this.b = +n, this.opacity = +i;
}
Su(yt, Nl, ig(_i, {
  brighter(e) {
    return e = e == null ? zr : Math.pow(zr, e), new yt(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? ci : Math.pow(ci, e), new yt(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  rgb() {
    return this;
  },
  clamp() {
    return new yt(Vn(this.r), Vn(this.g), Vn(this.b), Hr(this.opacity));
  },
  displayable() {
    return -0.5 <= this.r && this.r < 255.5 && -0.5 <= this.g && this.g < 255.5 && -0.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
  },
  hex: Tf,
  // Deprecated! Use color.formatHex.
  formatHex: Tf,
  formatHex8: UR,
  formatRgb: Of,
  toString: Of
}));
function Tf() {
  return `#${Dn(this.r)}${Dn(this.g)}${Dn(this.b)}`;
}
function UR() {
  return `#${Dn(this.r)}${Dn(this.g)}${Dn(this.b)}${Dn((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function Of() {
  const e = Hr(this.opacity);
  return `${e === 1 ? "rgb(" : "rgba("}${Vn(this.r)}, ${Vn(this.g)}, ${Vn(this.b)}${e === 1 ? ")" : `, ${e})`}`;
}
function Hr(e) {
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
function qR(e, t, n, i) {
  return arguments.length === 1 ? rg(e) : new It(e, t, n, i ?? 1);
}
function It(e, t, n, i) {
  this.h = +e, this.s = +t, this.l = +n, this.opacity = +i;
}
Su(It, qR, ig(_i, {
  brighter(e) {
    return e = e == null ? zr : Math.pow(zr, e), new It(this.h, this.s, this.l * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? ci : Math.pow(ci, e), new It(this.h, this.s, this.l * e, this.opacity);
  },
  rgb() {
    var e = this.h % 360 + (this.h < 0) * 360, t = isNaN(e) || isNaN(this.s) ? 0 : this.s, n = this.l, i = n + (n < 0.5 ? n : 1 - n) * t, o = 2 * n - i;
    return new yt(
      qa(e >= 240 ? e - 240 : e + 120, o, i),
      qa(e, o, i),
      qa(e < 120 ? e + 240 : e - 120, o, i),
      this.opacity
    );
  },
  clamp() {
    return new It(Rf(this.h), Xi(this.s), Xi(this.l), Hr(this.opacity));
  },
  displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
  },
  formatHsl() {
    const e = Hr(this.opacity);
    return `${e === 1 ? "hsl(" : "hsla("}${Rf(this.h)}, ${Xi(this.s) * 100}%, ${Xi(this.l) * 100}%${e === 1 ? ")" : `, ${e})`}`;
  }
}));
function Rf(e) {
  return e = (e || 0) % 360, e < 0 ? e + 360 : e;
}
function Xi(e) {
  return Math.max(0, Math.min(1, e || 0));
}
function qa(e, t, n) {
  return (e < 60 ? t + (n - t) * e / 60 : e < 180 ? n : e < 240 ? t + (n - t) * (240 - e) / 60 : t) * 255;
}
const sg = (e) => () => e;
function WR(e, t) {
  return function(n) {
    return e + n * t;
  };
}
function jR(e, t, n) {
  return e = Math.pow(e, n), t = Math.pow(t, n) - e, n = 1 / n, function(i) {
    return Math.pow(e + i * t, n);
  };
}
function GR(e) {
  return (e = +e) == 1 ? ag : function(t, n) {
    return n - t ? jR(t, n, e) : sg(isNaN(t) ? n : t);
  };
}
function ag(e, t) {
  var n = t - e;
  return n ? WR(e, n) : sg(isNaN(e) ? t : e);
}
const Df = (function e(t) {
  var n = GR(t);
  function i(o, r) {
    var s = n((o = Nl(o)).r, (r = Nl(r)).r), a = n(o.g, r.g), l = n(o.b, r.b), c = ag(o.opacity, r.opacity);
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
var Il = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, Wa = new RegExp(Il.source, "g");
function YR(e) {
  return function() {
    return e;
  };
}
function XR(e) {
  return function(t) {
    return e(t) + "";
  };
}
function KR(e, t) {
  var n = Il.lastIndex = Wa.lastIndex = 0, i, o, r, s = -1, a = [], l = [];
  for (e = e + "", t = t + ""; (i = Il.exec(e)) && (o = Wa.exec(t)); )
    (r = o.index) > n && (r = t.slice(n, r), a[s] ? a[s] += r : a[++s] = r), (i = i[0]) === (o = o[0]) ? a[s] ? a[s] += o : a[++s] = o : (a[++s] = null, l.push({ i: s, x: bn(i, o) })), n = Wa.lastIndex;
  return n < t.length && (r = t.slice(n), a[s] ? a[s] += r : a[++s] = r), a.length < 2 ? l[0] ? XR(l[0].x) : YR(t) : (t = l.length, function(c) {
    for (var u = 0, d; u < t; ++u) a[(d = l[u]).i] = d.x(c);
    return a.join("");
  });
}
var Pf = 180 / Math.PI, Ml = {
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
function ZR(e) {
  const t = new (typeof DOMMatrix == "function" ? DOMMatrix : WebKitCSSMatrix)(e + "");
  return t.isIdentity ? Ml : lg(t.a, t.b, t.c, t.d, t.e, t.f);
}
function JR(e) {
  return e == null || (Ki || (Ki = document.createElementNS("http://www.w3.org/2000/svg", "g")), Ki.setAttribute("transform", e), !(e = Ki.transform.baseVal.consolidate())) ? Ml : (e = e.matrix, lg(e.a, e.b, e.c, e.d, e.e, e.f));
}
function ug(e, t, n, i) {
  function o(c) {
    return c.length ? c.pop() + " " : "";
  }
  function r(c, u, d, f, h, w) {
    if (c !== d || u !== f) {
      var k = h.push("translate(", null, t, null, n);
      w.push({ i: k - 4, x: bn(c, d) }, { i: k - 2, x: bn(u, f) });
    } else (d || f) && h.push("translate(" + d + t + f + n);
  }
  function s(c, u, d, f) {
    c !== u ? (c - u > 180 ? u += 360 : u - c > 180 && (c += 360), f.push({ i: d.push(o(d) + "rotate(", null, i) - 2, x: bn(c, u) })) : u && d.push(o(d) + "rotate(" + u + i);
  }
  function a(c, u, d, f) {
    c !== u ? f.push({ i: d.push(o(d) + "skewX(", null, i) - 2, x: bn(c, u) }) : u && d.push(o(d) + "skewX(" + u + i);
  }
  function l(c, u, d, f, h, w) {
    if (c !== d || u !== f) {
      var k = h.push(o(h) + "scale(", null, ",", null, ")");
      w.push({ i: k - 4, x: bn(c, d) }, { i: k - 2, x: bn(u, f) });
    } else (d !== 1 || f !== 1) && h.push(o(h) + "scale(" + d + "," + f + ")");
  }
  return function(c, u) {
    var d = [], f = [];
    return c = e(c), u = e(u), r(c.translateX, c.translateY, u.translateX, u.translateY, d, f), s(c.rotate, u.rotate, d, f), a(c.skewX, u.skewX, d, f), l(c.scaleX, c.scaleY, u.scaleX, u.scaleY, d, f), c = u = null, function(h) {
      for (var w = -1, k = f.length, g; ++w < k; ) d[(g = f[w]).i] = g.x(h);
      return d.join("");
    };
  };
}
var QR = ug(ZR, "px, ", "px)", "deg)"), eD = ug(JR, ", ", ")", ")"), tD = 1e-12;
function Lf(e) {
  return ((e = Math.exp(e)) + 1 / e) / 2;
}
function nD(e) {
  return ((e = Math.exp(e)) - 1 / e) / 2;
}
function oD(e) {
  return ((e = Math.exp(2 * e)) - 1) / (e + 1);
}
const iD = (function e(t, n, i) {
  function o(r, s) {
    var a = r[0], l = r[1], c = r[2], u = s[0], d = s[1], f = s[2], h = u - a, w = d - l, k = h * h + w * w, g, E;
    if (k < tD)
      E = Math.log(f / c) / t, g = function(P) {
        return [
          a + P * h,
          l + P * w,
          c * Math.exp(t * P * E)
        ];
      };
    else {
      var x = Math.sqrt(k), $ = (f * f - c * c + i * k) / (2 * c * n * x), m = (f * f - c * c - i * k) / (2 * f * n * x), M = Math.log(Math.sqrt($ * $ + 1) - $), y = Math.log(Math.sqrt(m * m + 1) - m);
      E = (y - M) / t, g = function(P) {
        var N = P * E, R = Lf(M), A = c / (n * x) * (R * oD(t * N + M) - nD(M));
        return [
          a + A * h,
          l + A * w,
          c * R / Lf(t * N + M)
        ];
      };
    }
    return g.duration = E * 1e3 * t / Math.SQRT2, g;
  }
  return o.rho = function(r) {
    var s = Math.max(1e-3, +r), a = s * s, l = a * a;
    return e(s, a, l);
  }, o;
})(Math.SQRT2, 2, 4);
var po = 0, Ro = 0, Co = 0, cg = 1e3, Ur, Do, qr = 0, qn = 0, fs = 0, pi = typeof performance == "object" && performance.now ? performance : Date, dg = typeof window == "object" && window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : function(e) {
  setTimeout(e, 17);
};
function Cu() {
  return qn || (dg(rD), qn = pi.now() + fs);
}
function rD() {
  qn = 0;
}
function Wr() {
  this._call = this._time = this._next = null;
}
Wr.prototype = fg.prototype = {
  constructor: Wr,
  restart: function(e, t, n) {
    if (typeof e != "function") throw new TypeError("callback is not a function");
    n = (n == null ? Cu() : +n) + (t == null ? 0 : +t), !this._next && Do !== this && (Do ? Do._next = this : Ur = this, Do = this), this._call = e, this._time = n, Tl();
  },
  stop: function() {
    this._call && (this._call = null, this._time = 1 / 0, Tl());
  }
};
function fg(e, t, n) {
  var i = new Wr();
  return i.restart(e, t, n), i;
}
function sD() {
  Cu(), ++po;
  for (var e = Ur, t; e; )
    (t = qn - e._time) >= 0 && e._call.call(void 0, t), e = e._next;
  --po;
}
function Bf() {
  qn = (qr = pi.now()) + fs, po = Ro = 0;
  try {
    sD();
  } finally {
    po = 0, lD(), qn = 0;
  }
}
function aD() {
  var e = pi.now(), t = e - qr;
  t > cg && (fs -= t, qr = e);
}
function lD() {
  for (var e, t = Ur, n, i = 1 / 0; t; )
    t._call ? (i > t._time && (i = t._time), e = t, t = t._next) : (n = t._next, t._next = null, t = e ? e._next = n : Ur = n);
  Do = e, Tl(i);
}
function Tl(e) {
  if (!po) {
    Ro && (Ro = clearTimeout(Ro));
    var t = e - qn;
    t > 24 ? (e < 1 / 0 && (Ro = setTimeout(Bf, e - pi.now() - fs)), Co && (Co = clearInterval(Co))) : (Co || (qr = pi.now(), Co = setInterval(aD, cg)), po = 1, dg(Bf));
  }
}
function Vf(e, t, n) {
  var i = new Wr();
  return t = t == null ? 0 : +t, i.restart((o) => {
    i.stop(), e(o + t);
  }, t, n), i;
}
var uD = $u("start", "end", "cancel", "interrupt"), cD = [], pg = 0, Ff = 1, Ol = 2, dr = 3, zf = 4, Al = 5, fr = 6;
function ps(e, t, n, i, o, r) {
  var s = e.__transition;
  if (!s) e.__transition = {};
  else if (n in s) return;
  dD(e, n, {
    name: t,
    index: i,
    // For context during callback.
    group: o,
    // For context during callback.
    on: uD,
    tween: cD,
    time: r.time,
    delay: r.delay,
    duration: r.duration,
    ease: r.ease,
    timer: null,
    state: pg
  });
}
function Nu(e, t) {
  var n = At(e, t);
  if (n.state > pg) throw new Error("too late; already scheduled");
  return n;
}
function Kt(e, t) {
  var n = At(e, t);
  if (n.state > dr) throw new Error("too late; already running");
  return n;
}
function At(e, t) {
  var n = e.__transition;
  if (!n || !(n = n[t])) throw new Error("transition not found");
  return n;
}
function dD(e, t, n) {
  var i = e.__transition, o;
  i[t] = n, n.timer = fg(r, 0, n.time);
  function r(c) {
    n.state = Ff, n.timer.restart(s, n.delay, n.time), n.delay <= c && s(c - n.delay);
  }
  function s(c) {
    var u, d, f, h;
    if (n.state !== Ff) return l();
    for (u in i)
      if (h = i[u], h.name === n.name) {
        if (h.state === dr) return Vf(s);
        h.state === zf ? (h.state = fr, h.timer.stop(), h.on.call("interrupt", e, e.__data__, h.index, h.group), delete i[u]) : +u < t && (h.state = fr, h.timer.stop(), h.on.call("cancel", e, e.__data__, h.index, h.group), delete i[u]);
      }
    if (Vf(function() {
      n.state === dr && (n.state = zf, n.timer.restart(a, n.delay, n.time), a(c));
    }), n.state = Ol, n.on.call("start", e, e.__data__, n.index, n.group), n.state === Ol) {
      for (n.state = dr, o = new Array(f = n.tween.length), u = 0, d = -1; u < f; ++u)
        (h = n.tween[u].value.call(e, e.__data__, n.index, n.group)) && (o[++d] = h);
      o.length = d + 1;
    }
  }
  function a(c) {
    for (var u = c < n.duration ? n.ease.call(null, c / n.duration) : (n.timer.restart(l), n.state = Al, 1), d = -1, f = o.length; ++d < f; )
      o[d].call(e, u);
    n.state === Al && (n.on.call("end", e, e.__data__, n.index, n.group), l());
  }
  function l() {
    n.state = fr, n.timer.stop(), delete i[t];
    for (var c in i) return;
    delete e.__transition;
  }
}
function pr(e, t) {
  var n = e.__transition, i, o, r = !0, s;
  if (n) {
    t = t == null ? null : t + "";
    for (s in n) {
      if ((i = n[s]).name !== t) {
        r = !1;
        continue;
      }
      o = i.state > Ol && i.state < Al, i.state = fr, i.timer.stop(), i.on.call(o ? "interrupt" : "cancel", e, e.__data__, i.index, i.group), delete n[s];
    }
    r && delete e.__transition;
  }
}
function fD(e) {
  return this.each(function() {
    pr(this, e);
  });
}
function pD(e, t) {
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
function hD(e, t, n) {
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
function vD(e, t) {
  var n = this._id;
  if (e += "", arguments.length < 2) {
    for (var i = At(this.node(), n).tween, o = 0, r = i.length, s; o < r; ++o)
      if ((s = i[o]).name === e)
        return s.value;
    return null;
  }
  return this.each((t == null ? pD : hD)(n, e, t));
}
function Iu(e, t, n) {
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
  return (typeof t == "number" ? bn : t instanceof fi ? Df : (n = fi(t)) ? (t = n, Df) : KR)(e, t);
}
function gD(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function mD(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function yD(e, t, n) {
  var i, o = n + "", r;
  return function() {
    var s = this.getAttribute(e);
    return s === o ? null : s === i ? r : r = t(i = s, n);
  };
}
function wD(e, t, n) {
  var i, o = n + "", r;
  return function() {
    var s = this.getAttributeNS(e.space, e.local);
    return s === o ? null : s === i ? r : r = t(i = s, n);
  };
}
function bD(e, t, n) {
  var i, o, r;
  return function() {
    var s, a = n(this), l;
    return a == null ? void this.removeAttribute(e) : (s = this.getAttribute(e), l = a + "", s === l ? null : s === i && l === o ? r : (o = l, r = t(i = s, a)));
  };
}
function kD(e, t, n) {
  var i, o, r;
  return function() {
    var s, a = n(this), l;
    return a == null ? void this.removeAttributeNS(e.space, e.local) : (s = this.getAttributeNS(e.space, e.local), l = a + "", s === l ? null : s === i && l === o ? r : (o = l, r = t(i = s, a)));
  };
}
function _D(e, t) {
  var n = ds(e), i = n === "transform" ? eD : hg;
  return this.attrTween(e, typeof t == "function" ? (n.local ? kD : bD)(n, i, Iu(this, "attr." + e, t)) : t == null ? (n.local ? mD : gD)(n) : (n.local ? wD : yD)(n, i, t));
}
function $D(e, t) {
  return function(n) {
    this.setAttribute(e, t.call(this, n));
  };
}
function ED(e, t) {
  return function(n) {
    this.setAttributeNS(e.space, e.local, t.call(this, n));
  };
}
function xD(e, t) {
  var n, i;
  function o() {
    var r = t.apply(this, arguments);
    return r !== i && (n = (i = r) && ED(e, r)), n;
  }
  return o._value = t, o;
}
function SD(e, t) {
  var n, i;
  function o() {
    var r = t.apply(this, arguments);
    return r !== i && (n = (i = r) && $D(e, r)), n;
  }
  return o._value = t, o;
}
function CD(e, t) {
  var n = "attr." + e;
  if (arguments.length < 2) return (n = this.tween(n)) && n._value;
  if (t == null) return this.tween(n, null);
  if (typeof t != "function") throw new Error();
  var i = ds(e);
  return this.tween(n, (i.local ? xD : SD)(i, t));
}
function ND(e, t) {
  return function() {
    Nu(this, e).delay = +t.apply(this, arguments);
  };
}
function ID(e, t) {
  return t = +t, function() {
    Nu(this, e).delay = t;
  };
}
function MD(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? ND : ID)(t, e)) : At(this.node(), t).delay;
}
function TD(e, t) {
  return function() {
    Kt(this, e).duration = +t.apply(this, arguments);
  };
}
function OD(e, t) {
  return t = +t, function() {
    Kt(this, e).duration = t;
  };
}
function AD(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? TD : OD)(t, e)) : At(this.node(), t).duration;
}
function RD(e, t) {
  if (typeof t != "function") throw new Error();
  return function() {
    Kt(this, e).ease = t;
  };
}
function DD(e) {
  var t = this._id;
  return arguments.length ? this.each(RD(t, e)) : At(this.node(), t).ease;
}
function PD(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    if (typeof n != "function") throw new Error();
    Kt(this, e).ease = n;
  };
}
function LD(e) {
  if (typeof e != "function") throw new Error();
  return this.each(PD(this._id, e));
}
function BD(e) {
  typeof e != "function" && (e = Yv(e));
  for (var t = this._groups, n = t.length, i = new Array(n), o = 0; o < n; ++o)
    for (var r = t[o], s = r.length, a = i[o] = [], l, c = 0; c < s; ++c)
      (l = r[c]) && e.call(l, l.__data__, c, r) && a.push(l);
  return new cn(i, this._parents, this._name, this._id);
}
function VD(e) {
  if (e._id !== this._id) throw new Error();
  for (var t = this._groups, n = e._groups, i = t.length, o = n.length, r = Math.min(i, o), s = new Array(i), a = 0; a < r; ++a)
    for (var l = t[a], c = n[a], u = l.length, d = s[a] = new Array(u), f, h = 0; h < u; ++h)
      (f = l[h] || c[h]) && (d[h] = f);
  for (; a < i; ++a)
    s[a] = t[a];
  return new cn(s, this._parents, this._name, this._id);
}
function FD(e) {
  return (e + "").trim().split(/^|\s+/).every(function(t) {
    var n = t.indexOf(".");
    return n >= 0 && (t = t.slice(0, n)), !t || t === "start";
  });
}
function zD(e, t, n) {
  var i, o, r = FD(t) ? Nu : Kt;
  return function() {
    var s = r(this, e), a = s.on;
    a !== i && (o = (i = a).copy()).on(t, n), s.on = o;
  };
}
function HD(e, t) {
  var n = this._id;
  return arguments.length < 2 ? At(this.node(), n).on.on(e) : this.each(zD(n, e, t));
}
function UD(e) {
  return function() {
    var t = this.parentNode;
    for (var n in this.__transition) if (+n !== e) return;
    t && t.removeChild(this);
  };
}
function qD() {
  return this.on("end.remove", UD(this._id));
}
function WD(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = Eu(e));
  for (var i = this._groups, o = i.length, r = new Array(o), s = 0; s < o; ++s)
    for (var a = i[s], l = a.length, c = r[s] = new Array(l), u, d, f = 0; f < l; ++f)
      (u = a[f]) && (d = e.call(u, u.__data__, f, a)) && ("__data__" in u && (d.__data__ = u.__data__), c[f] = d, ps(c[f], t, n, f, c, At(u, n)));
  return new cn(r, this._parents, t, n);
}
function jD(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = Gv(e));
  for (var i = this._groups, o = i.length, r = [], s = [], a = 0; a < o; ++a)
    for (var l = i[a], c = l.length, u, d = 0; d < c; ++d)
      if (u = l[d]) {
        for (var f = e.call(u, u.__data__, d, l), h, w = At(u, n), k = 0, g = f.length; k < g; ++k)
          (h = f[k]) && ps(h, t, n, k, f, w);
        r.push(f), s.push(u);
      }
  return new cn(r, s, t, n);
}
var GD = ki.prototype.constructor;
function YD() {
  return new GD(this._groups, this._parents);
}
function XD(e, t) {
  var n, i, o;
  return function() {
    var r = fo(this, e), s = (this.style.removeProperty(e), fo(this, e));
    return r === s ? null : r === n && s === i ? o : o = t(n = r, i = s);
  };
}
function vg(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function KD(e, t, n) {
  var i, o = n + "", r;
  return function() {
    var s = fo(this, e);
    return s === o ? null : s === i ? r : r = t(i = s, n);
  };
}
function ZD(e, t, n) {
  var i, o, r;
  return function() {
    var s = fo(this, e), a = n(this), l = a + "";
    return a == null && (l = a = (this.style.removeProperty(e), fo(this, e))), s === l ? null : s === i && l === o ? r : (o = l, r = t(i = s, a));
  };
}
function JD(e, t) {
  var n, i, o, r = "style." + t, s = "end." + r, a;
  return function() {
    var l = Kt(this, e), c = l.on, u = l.value[r] == null ? a || (a = vg(t)) : void 0;
    (c !== n || o !== u) && (i = (n = c).copy()).on(s, o = u), l.on = i;
  };
}
function QD(e, t, n) {
  var i = (e += "") == "transform" ? QR : hg;
  return t == null ? this.styleTween(e, XD(e, i)).on("end.style." + e, vg(e)) : typeof t == "function" ? this.styleTween(e, ZD(e, i, Iu(this, "style." + e, t))).each(JD(this._id, e)) : this.styleTween(e, KD(e, i, t), n).on("end.style." + e, null);
}
function e3(e, t, n) {
  return function(i) {
    this.style.setProperty(e, t.call(this, i), n);
  };
}
function t3(e, t, n) {
  var i, o;
  function r() {
    var s = t.apply(this, arguments);
    return s !== o && (i = (o = s) && e3(e, s, n)), i;
  }
  return r._value = t, r;
}
function n3(e, t, n) {
  var i = "style." + (e += "");
  if (arguments.length < 2) return (i = this.tween(i)) && i._value;
  if (t == null) return this.tween(i, null);
  if (typeof t != "function") throw new Error();
  return this.tween(i, t3(e, t, n ?? ""));
}
function o3(e) {
  return function() {
    this.textContent = e;
  };
}
function i3(e) {
  return function() {
    var t = e(this);
    this.textContent = t ?? "";
  };
}
function r3(e) {
  return this.tween("text", typeof e == "function" ? i3(Iu(this, "text", e)) : o3(e == null ? "" : e + ""));
}
function s3(e) {
  return function(t) {
    this.textContent = e.call(this, t);
  };
}
function a3(e) {
  var t, n;
  function i() {
    var o = e.apply(this, arguments);
    return o !== n && (t = (n = o) && s3(o)), t;
  }
  return i._value = e, i;
}
function l3(e) {
  var t = "text";
  if (arguments.length < 1) return (t = this.tween(t)) && t._value;
  if (e == null) return this.tween(t, null);
  if (typeof e != "function") throw new Error();
  return this.tween(t, a3(e));
}
function u3() {
  for (var e = this._name, t = this._id, n = gg(), i = this._groups, o = i.length, r = 0; r < o; ++r)
    for (var s = i[r], a = s.length, l, c = 0; c < a; ++c)
      if (l = s[c]) {
        var u = At(l, t);
        ps(l, e, n, c, s, {
          time: u.time + u.delay + u.duration,
          delay: 0,
          duration: u.duration,
          ease: u.ease
        });
      }
  return new cn(i, this._parents, e, n);
}
function c3() {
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
var d3 = 0;
function cn(e, t, n, i) {
  this._groups = e, this._parents = t, this._name = n, this._id = i;
}
function gg() {
  return ++d3;
}
var en = ki.prototype;
cn.prototype = {
  constructor: cn,
  select: WD,
  selectAll: jD,
  selectChild: en.selectChild,
  selectChildren: en.selectChildren,
  filter: BD,
  merge: VD,
  selection: YD,
  transition: u3,
  call: en.call,
  nodes: en.nodes,
  node: en.node,
  size: en.size,
  empty: en.empty,
  each: en.each,
  on: HD,
  attr: _D,
  attrTween: CD,
  style: QD,
  styleTween: n3,
  text: r3,
  textTween: l3,
  remove: qD,
  tween: vD,
  delay: MD,
  duration: AD,
  ease: DD,
  easeVarying: LD,
  end: c3,
  [Symbol.iterator]: en[Symbol.iterator]
};
function f3(e) {
  return ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
}
var p3 = {
  time: null,
  // Set on use.
  delay: 0,
  duration: 250,
  ease: f3
};
function h3(e, t) {
  for (var n; !(n = e.__transition) || !(n = n[t]); )
    if (!(e = e.parentNode))
      throw new Error(`transition ${t} not found`);
  return n;
}
function v3(e) {
  var t, n;
  e instanceof cn ? (t = e._id, e = e._name) : (t = gg(), (n = p3).time = Cu(), e = e == null ? null : e + "");
  for (var i = this._groups, o = i.length, r = 0; r < o; ++r)
    for (var s = i[r], a = s.length, l, c = 0; c < a; ++c)
      (l = s[c]) && ps(l, e, t, c, s, n || h3(l, t));
  return new cn(i, this._parents, e, t);
}
ki.prototype.interrupt = fD;
ki.prototype.transition = v3;
const Zi = (e) => () => e;
function g3(e, {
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
var Mu = new rn(1, 0, 0);
rn.prototype;
function ja(e) {
  e.stopImmediatePropagation();
}
function No(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function m3(e) {
  return (!e.ctrlKey || e.type === "wheel") && !e.button;
}
function y3() {
  var e = this;
  return e instanceof SVGElement ? (e = e.ownerSVGElement || e, e.hasAttribute("viewBox") ? (e = e.viewBox.baseVal, [[e.x, e.y], [e.x + e.width, e.y + e.height]]) : [[0, 0], [e.width.baseVal.value, e.height.baseVal.value]]) : [[0, 0], [e.clientWidth, e.clientHeight]];
}
function Hf() {
  return this.__zoom || Mu;
}
function w3(e) {
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * (e.ctrlKey ? 10 : 1);
}
function b3() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function k3(e, t, n) {
  var i = e.invertX(t[0][0]) - n[0][0], o = e.invertX(t[1][0]) - n[1][0], r = e.invertY(t[0][1]) - n[0][1], s = e.invertY(t[1][1]) - n[1][1];
  return e.translate(
    o > i ? (i + o) / 2 : Math.min(0, i) || Math.max(0, o),
    s > r ? (r + s) / 2 : Math.min(0, r) || Math.max(0, s)
  );
}
function _3() {
  var e = m3, t = y3, n = k3, i = w3, o = b3, r = [0, 1 / 0], s = [[-1 / 0, -1 / 0], [1 / 0, 1 / 0]], a = 250, l = iD, c = $u("start", "zoom", "end"), u, d, f, h = 500, w = 150, k = 0, g = 10;
  function E(_) {
    _.property("__zoom", Hf).on("wheel.zoom", N, { passive: !1 }).on("mousedown.zoom", R).on("dblclick.zoom", A).filter(o).on("touchstart.zoom", z).on("touchmove.zoom", O).on("touchend.zoom touchcancel.zoom", J).style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  E.transform = function(_, I, S, D) {
    var L = _.selection ? _.selection() : _;
    L.property("__zoom", Hf), _ !== L ? M(_, I, S, D) : L.interrupt().each(function() {
      y(this, arguments).event(D).start().zoom(null, typeof I == "function" ? I.apply(this, arguments) : I).end();
    });
  }, E.scaleBy = function(_, I, S, D) {
    E.scaleTo(_, function() {
      var L = this.__zoom.k, U = typeof I == "function" ? I.apply(this, arguments) : I;
      return L * U;
    }, S, D);
  }, E.scaleTo = function(_, I, S, D) {
    E.transform(_, function() {
      var L = t.apply(this, arguments), U = this.__zoom, te = S == null ? m(L) : typeof S == "function" ? S.apply(this, arguments) : S, Q = U.invert(te), le = typeof I == "function" ? I.apply(this, arguments) : I;
      return n($(x(U, le), te, Q), L, s);
    }, S, D);
  }, E.translateBy = function(_, I, S, D) {
    E.transform(_, function() {
      return n(this.__zoom.translate(
        typeof I == "function" ? I.apply(this, arguments) : I,
        typeof S == "function" ? S.apply(this, arguments) : S
      ), t.apply(this, arguments), s);
    }, null, D);
  }, E.translateTo = function(_, I, S, D, L) {
    E.transform(_, function() {
      var U = t.apply(this, arguments), te = this.__zoom, Q = D == null ? m(U) : typeof D == "function" ? D.apply(this, arguments) : D;
      return n(Mu.translate(Q[0], Q[1]).scale(te.k).translate(
        typeof I == "function" ? -I.apply(this, arguments) : -I,
        typeof S == "function" ? -S.apply(this, arguments) : -S
      ), U, s);
    }, D, L);
  };
  function x(_, I) {
    return I = Math.max(r[0], Math.min(r[1], I)), I === _.k ? _ : new rn(I, _.x, _.y);
  }
  function $(_, I, S) {
    var D = I[0] - S[0] * _.k, L = I[1] - S[1] * _.k;
    return D === _.x && L === _.y ? _ : new rn(_.k, D, L);
  }
  function m(_) {
    return [(+_[0][0] + +_[1][0]) / 2, (+_[0][1] + +_[1][1]) / 2];
  }
  function M(_, I, S, D) {
    _.on("start.zoom", function() {
      y(this, arguments).event(D).start();
    }).on("interrupt.zoom end.zoom", function() {
      y(this, arguments).event(D).end();
    }).tween("zoom", function() {
      var L = this, U = arguments, te = y(L, U).event(D), Q = t.apply(L, U), le = S == null ? m(Q) : typeof S == "function" ? S.apply(L, U) : S, Z = Math.max(Q[1][0] - Q[0][0], Q[1][1] - Q[0][1]), ie = L.__zoom, ne = typeof I == "function" ? I.apply(L, U) : I, ee = l(ie.invert(le).concat(Z / ie.k), ne.invert(le).concat(Z / ne.k));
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
  function y(_, I, S) {
    return !S && _.__zooming || new P(_, I);
  }
  function P(_, I) {
    this.that = _, this.args = I, this.active = 0, this.sourceEvent = null, this.extent = t.apply(_, I), this.taps = 0;
  }
  P.prototype = {
    event: function(_) {
      return _ && (this.sourceEvent = _), this;
    },
    start: function() {
      return ++this.active === 1 && (this.that.__zooming = this, this.emit("start")), this;
    },
    zoom: function(_, I) {
      return this.mouse && _ !== "mouse" && (this.mouse[1] = I.invert(this.mouse[0])), this.touch0 && _ !== "touch" && (this.touch0[1] = I.invert(this.touch0[0])), this.touch1 && _ !== "touch" && (this.touch1[1] = I.invert(this.touch1[0])), this.that.__zoom = I, this.emit("zoom"), this;
    },
    end: function() {
      return --this.active === 0 && (delete this.that.__zooming, this.emit("end")), this;
    },
    emit: function(_) {
      var I = _n(this.that).datum();
      c.call(
        _,
        this.that,
        new g3(_, {
          sourceEvent: this.sourceEvent,
          target: E,
          transform: this.that.__zoom,
          dispatch: c
        }),
        I
      );
    }
  };
  function N(_, ...I) {
    if (!e.apply(this, arguments)) return;
    var S = y(this, I).event(_), D = this.__zoom, L = Math.max(r[0], Math.min(r[1], D.k * Math.pow(2, i.apply(this, arguments)))), U = yn(_);
    if (S.wheel)
      (S.mouse[0][0] !== U[0] || S.mouse[0][1] !== U[1]) && (S.mouse[1] = D.invert(S.mouse[0] = U)), clearTimeout(S.wheel);
    else {
      if (D.k === L) return;
      S.mouse = [U, D.invert(U)], pr(this), S.start();
    }
    No(_), S.wheel = setTimeout(te, w), S.zoom("mouse", n($(x(D, L), S.mouse[0], S.mouse[1]), S.extent, s));
    function te() {
      S.wheel = null, S.end();
    }
  }
  function R(_, ...I) {
    if (f || !e.apply(this, arguments)) return;
    var S = _.currentTarget, D = y(this, I, !0).event(_), L = _n(_.view).on("mousemove.zoom", le, !0).on("mouseup.zoom", Z, !0), U = yn(_, S), te = _.clientX, Q = _.clientY;
    TR(_.view), ja(_), D.mouse = [U, this.__zoom.invert(U)], pr(this), D.start();
    function le(ie) {
      if (No(ie), !D.moved) {
        var ne = ie.clientX - te, ee = ie.clientY - Q;
        D.moved = ne * ne + ee * ee > k;
      }
      D.event(ie).zoom("mouse", n($(D.that.__zoom, D.mouse[0] = yn(ie, S), D.mouse[1]), D.extent, s));
    }
    function Z(ie) {
      L.on("mousemove.zoom mouseup.zoom", null), OR(ie.view, D.moved), No(ie), D.event(ie).end();
    }
  }
  function A(_, ...I) {
    if (e.apply(this, arguments)) {
      var S = this.__zoom, D = yn(_.changedTouches ? _.changedTouches[0] : _, this), L = S.invert(D), U = S.k * (_.shiftKey ? 0.5 : 2), te = n($(x(S, U), D, L), t.apply(this, I), s);
      No(_), a > 0 ? _n(this).transition().duration(a).call(M, te, D, _) : _n(this).call(E.transform, te, D, _);
    }
  }
  function z(_, ...I) {
    if (e.apply(this, arguments)) {
      var S = _.touches, D = S.length, L = y(this, I, _.changedTouches.length === D).event(_), U, te, Q, le;
      for (ja(_), te = 0; te < D; ++te)
        Q = S[te], le = yn(Q, this), le = [le, this.__zoom.invert(le), Q.identifier], L.touch0 ? !L.touch1 && L.touch0[2] !== le[2] && (L.touch1 = le, L.taps = 0) : (L.touch0 = le, U = !0, L.taps = 1 + !!u);
      u && (u = clearTimeout(u)), U && (L.taps < 2 && (d = le[0], u = setTimeout(function() {
        u = null;
      }, h)), pr(this), L.start());
    }
  }
  function O(_, ...I) {
    if (this.__zooming) {
      var S = y(this, I).event(_), D = _.changedTouches, L = D.length, U, te, Q, le;
      for (No(_), U = 0; U < L; ++U)
        te = D[U], Q = yn(te, this), S.touch0 && S.touch0[2] === te.identifier ? S.touch0[0] = Q : S.touch1 && S.touch1[2] === te.identifier && (S.touch1[0] = Q);
      if (te = S.that.__zoom, S.touch1) {
        var Z = S.touch0[0], ie = S.touch0[1], ne = S.touch1[0], ee = S.touch1[1], X = (X = ne[0] - Z[0]) * X + (X = ne[1] - Z[1]) * X, q = (q = ee[0] - ie[0]) * q + (q = ee[1] - ie[1]) * q;
        te = x(te, Math.sqrt(X / q)), Q = [(Z[0] + ne[0]) / 2, (Z[1] + ne[1]) / 2], le = [(ie[0] + ee[0]) / 2, (ie[1] + ee[1]) / 2];
      } else if (S.touch0) Q = S.touch0[0], le = S.touch0[1];
      else return;
      S.zoom("touch", n($(te, Q, le), S.extent, s));
    }
  }
  function J(_, ...I) {
    if (this.__zooming) {
      var S = y(this, I).event(_), D = _.changedTouches, L = D.length, U, te;
      for (ja(_), f && clearTimeout(f), f = setTimeout(function() {
        f = null;
      }, h), U = 0; U < L; ++U)
        te = D[U], S.touch0 && S.touch0[2] === te.identifier ? delete S.touch0 : S.touch1 && S.touch1[2] === te.identifier && delete S.touch1;
      if (S.touch1 && !S.touch0 && (S.touch0 = S.touch1, delete S.touch1), S.touch0) S.touch0[1] = this.__zoom.invert(S.touch0[0]);
      else if (S.end(), S.taps === 2 && (te = yn(te, this), Math.hypot(d[0] - te[0], d[1] - te[1]) < g)) {
        var Q = _n(this).on("dblclick.zoom");
        Q && Q.apply(this, arguments);
      }
    }
  }
  return E.wheelDelta = function(_) {
    return arguments.length ? (i = typeof _ == "function" ? _ : Zi(+_), E) : i;
  }, E.filter = function(_) {
    return arguments.length ? (e = typeof _ == "function" ? _ : Zi(!!_), E) : e;
  }, E.touchable = function(_) {
    return arguments.length ? (o = typeof _ == "function" ? _ : Zi(!!_), E) : o;
  }, E.extent = function(_) {
    return arguments.length ? (t = typeof _ == "function" ? _ : Zi([[+_[0][0], +_[0][1]], [+_[1][0], +_[1][1]]]), E) : t;
  }, E.scaleExtent = function(_) {
    return arguments.length ? (r[0] = +_[0], r[1] = +_[1], E) : [r[0], r[1]];
  }, E.translateExtent = function(_) {
    return arguments.length ? (s[0][0] = +_[0][0], s[1][0] = +_[1][0], s[0][1] = +_[0][1], s[1][1] = +_[1][1], E) : [[s[0][0], s[0][1]], [s[1][0], s[1][1]]];
  }, E.constrain = function(_) {
    return arguments.length ? (n = _, E) : n;
  }, E.duration = function(_) {
    return arguments.length ? (a = +_, E) : a;
  }, E.interpolate = function(_) {
    return arguments.length ? (l = _, E) : l;
  }, E.on = function() {
    var _ = c.on.apply(c, arguments);
    return _ === c ? E : _;
  }, E.clickDistance = function(_) {
    return arguments.length ? (k = (_ = +_) * _, E) : Math.sqrt(k);
  }, E.tapDistance = function(_) {
    return arguments.length ? (g = +_, E) : g;
  }, E;
}
const mg = Symbol("MiniMapSlots"), $3 = ["id", "x", "y", "rx", "ry", "width", "height", "fill", "stroke", "stroke-width", "shape-rendering"], E3 = {
  name: "MiniMapNode",
  compatConfig: { MODE: 3 },
  inheritAttrs: !1
}, x3 = /* @__PURE__ */ Ce({
  ...E3,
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
    const n = e, i = Tt(mg), o = Rl(), r = De(() => o.style ?? {});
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
    return (d, f) => !d.hidden && d.dimensions.width !== 0 && d.dimensions.height !== 0 ? (b(), C(de, { key: 0 }, [
      p(i)[`node-${n.type}`] ? (b(), ue(kn(p(i)[`node-${n.type}`]), ww(Ho({ key: 0 }, { ...n, ...d.$attrs })), null, 16)) : (b(), C("rect", Ho({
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
      }), null, 16, $3))
    ], 64)) : Y("", !0);
  }
}), S3 = ["width", "height", "viewBox", "aria-labelledby"], C3 = ["id"], N3 = ["d", "fill", "stroke", "stroke-width"], I3 = {
  name: "MiniMap",
  compatConfig: { MODE: 3 }
}, M3 = /* @__PURE__ */ Ce({
  ...I3,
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
    const n = op(), i = Rl(), o = 200, r = 150, { id: s, edges: a, viewport: l, translateExtent: c, dimensions: u, emits: d, d3Selection: f, d3Zoom: h, getNodesInitialized: w } = Ue(), k = G();
    an(mg, n);
    const g = De(() => {
      var L;
      return e.width ?? ((L = i.style) == null ? void 0 : L.width) ?? o;
    }), E = De(() => {
      var L;
      return e.height ?? ((L = i.style) == null ? void 0 : L.height) ?? r;
    }), x = typeof window > "u" || window.chrome ? "crispEdges" : "geometricPrecision", $ = W(() => typeof e.nodeColor == "string" ? () => e.nodeColor : e.nodeColor), m = W(
      () => typeof e.nodeStrokeColor == "string" ? () => e.nodeStrokeColor : e.nodeStrokeColor
    ), M = W(
      () => typeof e.nodeClassName == "string" ? () => e.nodeClassName : typeof e.nodeClassName == "function" ? e.nodeClassName : () => ""
    ), y = W(() => ou(w.value.filter((L) => !L.hidden))), P = W(() => ({
      x: -l.value.x / l.value.zoom,
      y: -l.value.y / l.value.zoom,
      width: u.value.width / l.value.zoom,
      height: u.value.height / l.value.zoom
    })), N = W(
      () => w.value && w.value.length ? Lx(y.value, P.value) : P.value
    ), R = W(() => {
      const L = N.value.width / g.value, U = N.value.height / E.value;
      return Math.max(L, U);
    }), A = W(() => {
      const L = R.value * g.value, U = R.value * E.value, te = e.offsetScale * R.value;
      return {
        offset: te,
        x: N.value.x - (L - N.value.width) / 2 - te,
        y: N.value.y - (U - N.value.height) / 2 - te,
        width: L + te * 2,
        height: U + te * 2
      };
    }), z = W(() => !A.value.x || !A.value.y ? "" : `
    M${A.value.x - A.value.offset},${A.value.y - A.value.offset}
    h${A.value.width + A.value.offset * 2}
    v${A.value.height + A.value.offset * 2}
    h${-A.value.width - A.value.offset * 2}z
    M${P.value.x + e.maskBorderRadius},${P.value.y}
    h${P.value.width - 2 * e.maskBorderRadius}
    a${e.maskBorderRadius},${e.maskBorderRadius} 0 0 1 ${e.maskBorderRadius},${e.maskBorderRadius}
    v${P.value.height - 2 * e.maskBorderRadius}
    a${e.maskBorderRadius},${e.maskBorderRadius} 0 0 1 -${e.maskBorderRadius},${e.maskBorderRadius}
    h${-(P.value.width - 2 * e.maskBorderRadius)}
    a${e.maskBorderRadius},${e.maskBorderRadius} 0 0 1 -${e.maskBorderRadius},-${e.maskBorderRadius}
    v${-(P.value.height - 2 * e.maskBorderRadius)}
    a${e.maskBorderRadius},${e.maskBorderRadius} 0 0 1 ${e.maskBorderRadius},-${e.maskBorderRadius}z`);
    rp(
      (L) => {
        if (k.value) {
          const U = _n(k.value), te = (Z) => {
            if (Z.sourceEvent.type !== "wheel" || !f.value || !h.value)
              return;
            const ie = Z.sourceEvent.ctrlKey && ii() ? 10 : 1, ne = -Z.sourceEvent.deltaY * (Z.sourceEvent.deltaMode === 1 ? 0.05 : Z.sourceEvent.deltaMode ? 1 : 2e-3) * e.zoomStep, ee = l.value.zoom * 2 ** (ne * ie);
            h.value.scaleTo(f.value, ee);
          }, Q = (Z) => {
            if (Z.sourceEvent.type !== "mousemove" || !f.value || !h.value)
              return;
            const ie = R.value * Math.max(1, l.value.zoom) * (e.inversePan ? -1 : 1), ne = {
              x: l.value.x - Z.sourceEvent.movementX * ie,
              y: l.value.y - Z.sourceEvent.movementY * ie
            }, ee = [
              [0, 0],
              [u.value.width, u.value.height]
            ], X = Mu.translate(ne.x, ne.y).scale(l.value.zoom), q = h.value.constrain()(X, ee, c.value);
            h.value.transform(f.value, q);
          }, le = _3().wheelDelta((Z) => dl(Z) * (e.zoomStep / 10)).on("zoom", e.pannable ? Q : () => {
          }).on("zoom.wheel", e.zoomable ? te : () => {
          });
          U.call(le), L(() => {
            U.on("zoom", null);
          });
        }
      },
      { flush: "post" }
    );
    function O(L) {
      const [U, te] = yn(L);
      t("click", { event: L, position: { x: U, y: te } });
    }
    function J(L, U) {
      const te = { event: L, node: U, connectedEdges: On([U], a.value) };
      d.miniMapNodeClick(te), t("nodeClick", te);
    }
    function _(L, U) {
      const te = { event: L, node: U, connectedEdges: On([U], a.value) };
      d.miniMapNodeDoubleClick(te), t("nodeDblclick", te);
    }
    function I(L, U) {
      const te = { event: L, node: U, connectedEdges: On([U], a.value) };
      d.miniMapNodeMouseEnter(te), t("nodeMouseenter", te);
    }
    function S(L, U) {
      const te = { event: L, node: U, connectedEdges: On([U], a.value) };
      d.miniMapNodeMouseMove(te), t("nodeMousemove", te);
    }
    function D(L, U) {
      const te = { event: L, node: U, connectedEdges: On([U], a.value) };
      d.miniMapNodeMouseLeave(te), t("nodeMouseleave", te);
    }
    return (L, U) => (b(), ue(p(Ph), {
      position: L.position,
      class: _e(["vue-flow__minimap", { pannable: L.pannable, zoomable: L.zoomable }])
    }, {
      default: ae(() => [
        (b(), C("svg", {
          ref_key: "el",
          ref: k,
          width: g.value,
          height: E.value,
          viewBox: [A.value.x, A.value.y, A.value.width, A.value.height].join(" "),
          role: "img",
          "aria-labelledby": `vue-flow__minimap-${p(s)}`,
          onClick: O
        }, [
          L.ariaLabel ? (b(), C("title", {
            key: 0,
            id: `vue-flow__minimap-${p(s)}`
          }, j(L.ariaLabel), 9, C3)) : Y("", !0),
          (b(!0), C(de, null, Me(p(w), (te) => (b(), ue(x3, {
            id: te.id,
            key: te.id,
            f: "",
            position: te.computedPosition,
            dimensions: te.dimensions,
            selected: te.selected,
            dragging: te.dragging,
            style: Ge(te.style),
            class: _e(M.value(te)),
            color: $.value(te),
            "border-radius": L.nodeBorderRadius,
            "stroke-color": m.value(te),
            "stroke-width": L.nodeStrokeWidth,
            "shape-rendering": p(x),
            type: te.type,
            hidden: te.hidden,
            onClick: (Q) => J(Q, te),
            onDblclick: (Q) => _(Q, te),
            onMouseenter: (Q) => I(Q, te),
            onMousemove: (Q) => S(Q, te),
            onMouseleave: (Q) => D(Q, te)
          }, null, 8, ["id", "position", "dimensions", "selected", "dragging", "style", "class", "color", "border-radius", "stroke-color", "stroke-width", "shape-rendering", "type", "hidden", "onClick", "onDblclick", "onMouseenter", "onMousemove", "onMouseleave"]))), 128)),
          v("path", {
            class: "vue-flow__minimap-mask",
            d: z.value,
            fill: L.maskColor,
            stroke: L.maskStrokeColor,
            "stroke-width": L.maskStrokeWidth,
            "fill-rule": "evenodd"
          }, null, 8, N3)
        ], 8, S3))
      ]),
      _: 1
    }, 8, ["position", "class"]));
  }
}), T3 = {
  id: "workflow-step-palette",
  class: "wf-palette"
}, O3 = { class: "wf-palette-scroll" }, A3 = {
  key: 0,
  class: "wf-palette-loading"
}, R3 = ["id"], D3 = { class: "wf-palette-ico wf-palette-ico--note" }, P3 = { class: "wf-palette-ico wf-palette-ico--note" }, L3 = { class: "wf-palette-count" }, B3 = ["id"], V3 = { class: "wf-palette-count" }, F3 = { class: "wf-palette-item-body" }, z3 = { class: "wf-palette-item-t" }, H3 = {
  key: 0,
  class: "wf-palette-item-s"
}, U3 = /* @__PURE__ */ Ce({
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
    const l = W(() => aO(n.items, o.value, Sw));
    function c($) {
      const m = new Set(r.value);
      m.has($) ? m.delete($) : m.add($), r.value = m;
    }
    function u($) {
      return `palette-group-${$.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
    }
    const d = G(/* @__PURE__ */ new Set());
    function f($, m) {
      return `${$}::${m}`;
    }
    function h($, m) {
      return s.value || d.value.has(f($, m));
    }
    function w($, m) {
      const M = f($, m), y = new Set(d.value);
      y.has(M) ? y.delete(M) : y.add(M), d.value = y;
    }
    function k($) {
      if ($.items.length < oO)
        return $.items.map((M) => ({ kind: "item", key: M.paletteId, item: M }));
      const m = [];
      for (const M of rO($.items)) {
        const y = h($.cat, M.module);
        if (m.push({ kind: "sub", key: `s:${M.module}`, module: M.module, count: M.items.length, open: y }), y) for (const P of M.items) m.push({ kind: "item", key: `${M.module}:${P.paletteId}`, item: P });
      }
      return m;
    }
    function g($, m) {
      $.dataTransfer && ($.dataTransfer.setData("application/wf-item", m.paletteId), $.dataTransfer.effectAllowed = "copy");
    }
    function E($) {
      $.dataTransfer && ($.dataTransfer.setData("application/wf-item", "note:new"), $.dataTransfer.effectAllowed = "copy");
    }
    function x($) {
      $.dataTransfer && ($.dataTransfer.setData("application/wf-item", "frame:new"), $.dataTransfer.effectAllowed = "copy");
    }
    return ($, m) => (b(), C("div", T3, [
      V(p(mp), { class: "wf-palette-search" }, {
        default: ae(() => [
          V(p(yp), null, {
            default: ae(() => [
              V(p(se), {
                icon: "tabler:search",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }),
          V(p(ct), {
            modelValue: o.value,
            "onUpdate:modelValue": m[0] || (m[0] = (M) => o.value = M),
            type: "text",
            placeholder: "Search steps  (⌘K)",
            "aria-label": "Search steps"
          }, null, 8, ["modelValue"])
        ]),
        _: 1
      }),
      v("div", O3, [
        e.loading ? (b(), C("div", A3, [
          V(p(xt), {
            class: "wf-status-spinner",
            "stroke-width": "4",
            "aria-label": "Loading catalog"
          }),
          m[3] || (m[3] = v("span", null, "Loading the catalog…", -1))
        ])) : Y("", !0),
        (b(!0), C(de, null, Me(e.loading ? [] : l.value, (M) => (b(), C("div", {
          key: M.cat,
          class: "wf-palette-group"
        }, [
          M.cat === "Notes" ? (b(), C(de, { key: 0 }, [
            V(p(ye), {
              class: "wf-palette-cat",
              severity: "secondary",
              text: "",
              "aria-expanded": a(M.cat),
              "aria-controls": u(M.cat),
              onClick: (y) => c(M.cat)
            }, {
              default: ae(() => [
                V(p(se), {
                  icon: a(M.cat) ? "tabler:chevron-down" : "tabler:chevron-right",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                m[4] || (m[4] = v("span", null, "Notes", -1))
              ]),
              _: 2
            }, 1032, ["aria-expanded", "aria-controls", "onClick"]),
            a(M.cat) ? (b(), C("div", {
              key: 0,
              id: u(M.cat)
            }, [
              V(p(ye), {
                class: "wf-palette-item",
                severity: "secondary",
                text: "",
                draggable: "true",
                onClick: m[1] || (m[1] = (y) => i("place-note")),
                onDragstart: E
              }, {
                default: ae(() => [
                  v("span", D3, [
                    V(p(se), {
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
              a(M.cat) ? (b(), ue(p(ye), {
                key: 0,
                class: "wf-palette-item",
                severity: "secondary",
                text: "",
                draggable: "true",
                onClick: m[2] || (m[2] = (y) => i("place-frame")),
                onDragstart: x
              }, {
                default: ae(() => [
                  v("span", P3, [
                    V(p(se), {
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
            ], 8, R3)) : Y("", !0)
          ], 64)) : (b(), C(de, { key: 1 }, [
            V(p(ye), {
              class: "wf-palette-cat",
              severity: "secondary",
              text: "",
              "aria-expanded": a(M.cat),
              "aria-controls": u(M.cat),
              onClick: (y) => c(M.cat)
            }, {
              default: ae(() => [
                V(p(se), {
                  icon: a(M.cat) ? "tabler:chevron-down" : "tabler:chevron-right",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                v("span", null, j(M.cat), 1),
                v("span", L3, j(M.items.length), 1)
              ]),
              _: 2
            }, 1032, ["aria-expanded", "aria-controls", "onClick"]),
            a(M.cat) ? (b(), C("div", {
              key: 0,
              id: u(M.cat)
            }, [
              (b(!0), C(de, null, Me(k(M), (y) => (b(), C(de, {
                key: y.key
              }, [
                y.kind === "sub" ? (b(), ue(p(ye), {
                  key: 0,
                  class: "wf-palette-subcat",
                  severity: "secondary",
                  text: "",
                  "aria-expanded": y.open,
                  onClick: (P) => w(M.cat, y.module)
                }, {
                  default: ae(() => [
                    V(p(se), {
                      icon: y.open ? "tabler:chevron-down" : "tabler:chevron-right",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"]),
                    v("span", null, j(y.module), 1),
                    v("span", V3, j(y.count), 1)
                  ]),
                  _: 2
                }, 1032, ["aria-expanded", "onClick"])) : (b(), ue(p(ye), {
                  key: 1,
                  class: "wf-palette-item",
                  severity: "secondary",
                  text: "",
                  draggable: "true",
                  onClick: (P) => i("place", y.item),
                  onDragstart: (P) => g(P, y.item)
                }, {
                  default: ae(() => [
                    v("span", {
                      class: _e(["wf-palette-ico", `wf-palette-ico--${y.item.kind}`])
                    }, [
                      V(p(se), {
                        icon: y.item.icon,
                        "aria-hidden": "true"
                      }, null, 8, ["icon"])
                    ], 2),
                    v("span", F3, [
                      v("span", z3, j(y.item.title), 1),
                      y.item.subtitle ? (b(), C("span", H3, j(y.item.subtitle), 1)) : Y("", !0)
                    ])
                  ]),
                  _: 2
                }, 1032, ["onClick", "onDragstart"]))
              ], 64))), 128))
            ], 8, B3)) : Y("", !0)
          ], 64))
        ]))), 128)),
        e.errors.length ? (b(), ue(p(Xe), {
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
function q3(e) {
  return `flow-run-${(e || "run").replace(/[^a-zA-Z0-9._-]+/g, "-").replace(/^-|-$/g, "") || "run"}.redacted.json`;
}
const W3 = {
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
function j3(e, t = []) {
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
    let l = W3[r.type] || "Activity recorded";
    if (r.type === "node.updated") {
      const c = typeof a.status == "string" ? a.status : "", u = Yw(c);
      l = c === "waiting" ? "Waiting" : u === "idle" ? "Updated" : u.charAt(0).toUpperCase() + u.slice(1);
    }
    if (r.type === "flow.failed") {
      const c = zl({ status: "failed", error: typeof a.error == "string" ? a.error : void 0 });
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
const G3 = {
  class: "wf-run-timeline",
  "aria-label": "Run timeline"
}, Y3 = { class: "wf-run-section-h" }, X3 = {
  key: 0,
  class: "wf-panel-note"
}, K3 = {
  key: 2,
  class: "wf-panel-hint"
}, Z3 = {
  key: 3,
  class: "wf-timeline-list"
}, J3 = ["title", "onClick"], Q3 = { class: "wf-timeline-head" }, eP = { class: "wf-timeline-type" }, tP = { class: "wf-timeline-when" }, nP = { class: "wf-timeline-outcome" }, oP = {
  key: 1,
  class: "wf-timeline-static"
}, iP = { class: "wf-timeline-head" }, rP = { class: "wf-timeline-type" }, sP = { class: "wf-timeline-when" }, aP = { class: "wf-timeline-outcome" }, lP = /* @__PURE__ */ Ce({
  __name: "RunTimeline",
  props: {
    workflowId: {},
    runId: {},
    nodeHeaders: {}
  },
  emits: ["select-node"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = G(!1), r = G(!1), s = G(""), a = G(null);
    async function l(c = !0) {
      c ? (o.value = !0, s.value = "", a.value = null) : r.value = !0;
      try {
        const u = c ? 0 : a.value?.next_offset ?? 0, d = await tb(n.workflowId, n.runId, 100, u);
        !c && a.value && (d.events = [...a.value.events, ...d.events]), a.value = d;
      } catch (u) {
        s.value = qe(u, "Couldn’t load this run’s timeline. Try again.");
      } finally {
        o.value = !1, r.value = !1;
      }
    }
    return Ne(() => [n.workflowId, n.runId], () => {
      l();
    }), je(() => {
      l();
    }), (c, u) => (b(), C("section", G3, [
      v("div", Y3, [
        V(p(se), {
          icon: "tabler:timeline-event",
          "aria-hidden": "true"
        }),
        u[2] || (u[2] = v("span", null, "Timeline", -1))
      ]),
      u[5] || (u[5] = v("p", { class: "wf-panel-hint" }, "Steps and outcomes recorded for this run.", -1)),
      o.value ? (b(), C("div", X3, [
        V(p(xt), {
          class: "wf-status-spinner",
          "stroke-width": "4",
          "aria-label": "Loading timeline"
        }),
        u[3] || (u[3] = v("span", null, "Loading timeline…", -1))
      ])) : s.value ? (b(), ue(p(Xe), {
        key: 1,
        severity: "error",
        closable: !1
      }, {
        default: ae(() => [
          me(j(s.value) + " ", 1),
          V(p(ye), {
            label: "Try again",
            link: "",
            size: "small",
            onClick: u[0] || (u[0] = (d) => l())
          })
        ]),
        _: 1
      })) : a.value?.events.length ? (b(), C("ol", Z3, [
        (b(!0), C(de, null, Me(p(j3)(a.value.events, e.nodeHeaders), (d) => (b(), C("li", {
          key: d.key,
          class: _e(["wf-timeline-event", { "is-link": !!d.defNodeId }])
        }, [
          d.defNodeId ? (b(), C("button", {
            key: 0,
            type: "button",
            class: "wf-timeline-btn",
            title: `Focus ${d.title} on canvas`,
            onClick: (f) => i("select-node", d.defNodeId)
          }, [
            v("div", Q3, [
              v("span", eP, j(d.title), 1),
              V(p(se), {
                icon: "tabler:focus-2",
                class: "wf-timeline-go",
                "aria-hidden": "true"
              })
            ]),
            v("span", tP, j(p(Gt)(d.occurredAt)), 1),
            v("p", nP, j(d.outcome), 1)
          ], 8, J3)) : (b(), C("div", oP, [
            v("div", iP, [
              v("span", rP, j(d.title), 1)
            ]),
            v("span", sP, j(p(Gt)(d.occurredAt)), 1),
            v("p", aP, j(d.outcome), 1)
          ]))
        ], 2))), 128))
      ])) : (b(), C("p", K3, "No activity was recorded for this run.")),
      a.value?.next_offset != null ? (b(), ue(p(ye), {
        key: 4,
        severity: "secondary",
        outlined: "",
        disabled: r.value,
        loading: r.value,
        onClick: u[1] || (u[1] = (d) => l(!1))
      }, {
        default: ae(() => [
          r.value ? Y("", !0) : (b(), ue(p(se), {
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
}), uP = { class: "wf-panel wf-panel--run" }, cP = { class: "wf-panel-hdr wf-panel-hdr--run" }, dP = { class: "wf-panel-how" }, fP = { key: 0 }, pP = { class: "wf-run-actions" }, hP = { class: "wf-run-actions" }, vP = {
  key: 2,
  class: "wf-panel-hint wf-run-select-hint"
}, gP = { class: "wf-panel-label" }, mP = {
  key: 0,
  class: "wf-run-status"
}, yP = {
  key: 0,
  class: "wf-run-timing"
}, wP = {
  key: 1,
  class: "wf-run-actions"
}, bP = {
  key: 2,
  class: "wf-panel-note"
}, kP = {
  key: 0,
  class: "wf-run-fail"
}, _P = { class: "wf-run-fail-h" }, $P = {
  key: 0,
  class: "wf-run-fail-code"
}, EP = {
  key: 1,
  class: "wf-run-fail-note"
}, xP = {
  key: 1,
  class: "wf-pin-bar"
}, SP = { class: "wf-pin-bar-txt" }, CP = { key: 0 }, NP = {
  key: 5,
  class: "wf-run-trace"
}, IP = { class: "wf-run-section-h" }, MP = { class: "wf-panel-hint" }, TP = {
  class: "wf-run-tool-list",
  "aria-label": "Tools called"
}, OP = { key: 0 }, AP = {
  key: 1,
  class: "wf-run-tool-id"
}, RP = {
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
  emits: ["close", "exit-run", "rerun", "toggle-pin", "select-node"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = G(!1), r = G(null), s = G(""), a = G({});
    let l = 0;
    function c(_) {
      return _ && typeof _ == "object" && !Array.isArray(_) ? _ : {};
    }
    function u(_) {
      return typeof _ == "string" ? _.trim() : "";
    }
    function d(_) {
      return u(c(_).registry_id);
    }
    function f(_) {
      const I = c(_);
      return a.value[d(_)] || u(I.title) || u(I.name) || "Tool";
    }
    function h(_) {
      return u(c(_).name);
    }
    async function w(_, I) {
      const S = [...new Set(_.flatMap((D) => D.toolCalls.map(d).filter(Boolean)))];
      if (S.length)
        try {
          const { data: D } = await ho.get(`/api/v1/agents/tools?ids=${encodeURIComponent(S.join(","))}`);
          if (I !== l) return;
          const L = {}, U = Array.isArray(D?.tools) ? D.tools : [];
          for (const te of U) {
            const Q = u(te?.id), le = u(te?.title);
            Q && le && (L[Q] = le);
          }
          a.value = L;
        } catch {
        }
    }
    async function k() {
      const _ = ++l;
      r.value = null, a.value = {}, s.value = "";
      const I = n.node;
      if (I) {
        o.value = !0;
        try {
          const S = await ql(n.workflowId, n.run.run_id, I.id), D = vp(S, {
            failed: n.nodeStatus === "failed",
            runError: n.run.error
          });
          if (_ !== l) return;
          r.value = D, w(D.agentActions, _);
        } catch {
          s.value = "Couldn’t load this step’s data.";
        } finally {
          o.value = !1;
        }
      }
    }
    Ne(() => [n.run.run_id, n.node?.id, n.nodeStatus], k, { immediate: !0 }), je(() => {
      Gr("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
      });
    });
    const g = W(() => tt(n.node?.title, n.node?.ref) || "Step"), E = W(() => {
      const _ = r.value?.timing.durationMs;
      return _ != null ? Hl(_) : "";
    }), x = W(() => {
      const _ = r.value?.output;
      return _ ?? (n.node?.kind === "finish" ? n.run.output ?? null : null);
    }), $ = W(() => {
      const _ = r.value;
      return !!_ && (_.input != null || x.value != null || _.error != null || _.agentActions.length > 0);
    }), m = W(() => {
      const _ = n.run.step_data_retention_days, I = Date.parse(n.run.finished_at ?? "");
      return _ != null && Number.isFinite(I) && Date.now() - I > _ * 864e5;
    }), M = W(() => {
      const _ = r.value;
      return _ ? _.dataUnavailable || m.value && !$.value : !1;
    }), y = W(() => x.value != null), P = W(() => Lo(n.run.flow_ref?.version ?? 0)), N = G("overview"), R = G(!1), A = G("");
    function z(_) {
      const I = gr(_);
      return I === "ok" ? "success" : I === "error" ? "danger" : "info";
    }
    function O() {
      n.answerRoute && ap.navigate(n.answerRoute);
    }
    async function J() {
      if (!R.value) {
        R.value = !0, A.value = "";
        try {
          Zr(q3(n.run.run_id), await nb(n.workflowId, n.run.run_id));
        } catch {
          A.value = "Couldn’t download the run details. Try again.";
        } finally {
          R.value = !1;
        }
      }
    }
    return (_, I) => (b(), C("aside", uP, [
      V(p(ye), {
        class: "wf-panel-close",
        text: "",
        rounded: "",
        severity: "secondary",
        title: "Close inspector",
        "aria-label": "Close inspector",
        onClick: I[0] || (I[0] = (S) => i("close"))
      }, {
        default: ae(() => [
          V(p(se), {
            icon: "tabler:x",
            "aria-hidden": "true"
          })
        ]),
        _: 1
      }),
      v("div", cP, [
        V(p(se), {
          icon: "tabler:history",
          "aria-hidden": "true"
        }),
        I[6] || (I[6] = v("span", { class: "wf-panel-hdr-kind" }, "Viewing run", -1))
      ]),
      v("p", dP, [
        V(p($t), {
          class: "wf-run-status-tag",
          severity: z(p(Wo)(e.run)),
          value: p(so)(p(Wo)(e.run))
        }, null, 8, ["severity", "value"]),
        V(p($t), {
          class: "wf-run-version-tag",
          severity: P.value.kind === "published" ? "secondary" : "warn",
          value: P.value.label,
          title: P.value.title
        }, null, 8, ["severity", "value", "title"]),
        v("span", null, [
          me(" Run " + j(p(mr)(e.run.run_id)) + " · started " + j(p(Gt)(e.run.started_at)), 1),
          e.run.finished_at ? (b(), C("span", fP, " · finished " + j(p(Gt)(e.run.finished_at)), 1)) : Y("", !0),
          I[7] || (I[7] = me(". Read-only — nothing here can be edited.", -1))
        ])
      ]),
      v("div", pP, [
        V(p(ye), {
          severity: "secondary",
          outlined: "",
          onClick: I[1] || (I[1] = (S) => i("rerun"))
        }, {
          default: ae(() => [
            V(p(se), {
              icon: "tabler:refresh",
              "aria-hidden": "true"
            }),
            I[8] || (I[8] = v("span", null, "Re-run with same input", -1))
          ]),
          _: 1
        }),
        V(p(ye), {
          severity: "secondary",
          outlined: "",
          onClick: I[2] || (I[2] = (S) => i("exit-run"))
        }, {
          default: ae(() => [
            V(p(se), {
              icon: "tabler:pencil",
              "aria-hidden": "true"
            }),
            I[9] || (I[9] = v("span", null, "Back to editing", -1))
          ]),
          _: 1
        })
      ]),
      v("div", hP, [
        V(p(ye), {
          severity: "secondary",
          outlined: "",
          disabled: R.value,
          loading: R.value,
          onClick: J
        }, {
          default: ae(() => [
            R.value ? Y("", !0) : (b(), ue(p(se), {
              key: 0,
              icon: "tabler:download",
              "aria-hidden": "true"
            })),
            I[10] || (I[10] = v("span", null, "Download run details", -1))
          ]),
          _: 1
        }, 8, ["disabled", "loading"])
      ]),
      A.value ? (b(), ue(p(Xe), {
        key: 0,
        severity: "error",
        closable: !1
      }, {
        default: ae(() => [
          me(j(A.value), 1)
        ]),
        _: 1
      })) : Y("", !0),
      V(p(cb), {
        value: N.value,
        "onUpdate:value": I[3] || (I[3] = (S) => N.value = S),
        class: "wf-run-tabs"
      }, {
        default: ae(() => [
          V(p(ub), { "aria-label": "Run inspector sections" }, {
            default: ae(() => [
              V(p(fc), { value: "overview" }, {
                default: ae(() => [...I[11] || (I[11] = [
                  me("Overview", -1)
                ])]),
                _: 1
              }),
              V(p(fc), { value: "timeline" }, {
                default: ae(() => [...I[12] || (I[12] = [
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
      N.value === "timeline" ? (b(), ue(lP, {
        key: 1,
        "workflow-id": e.workflowId,
        "run-id": e.run.run_id,
        "node-headers": e.nodeHeaders,
        onSelectNode: I[4] || (I[4] = (S) => i("select-node", S))
      }, null, 8, ["workflow-id", "run-id", "node-headers"])) : e.node ? (b(), C(de, { key: 3 }, [
        v("div", gP, j(g.value), 1),
        e.nodeStatus ? (b(), C("p", mP, [
          V(p($t), {
            class: "wf-run-status-tag",
            severity: z(e.nodeStatus),
            value: p(so)(e.nodeStatus)
          }, null, 8, ["severity", "value"]),
          E.value ? (b(), C("span", yP, [
            V(p(se), {
              icon: "tabler:clock",
              "aria-hidden": "true"
            }),
            me(j(E.value), 1)
          ])) : Y("", !0)
        ])) : Y("", !0),
        e.nodeStatus === "awaiting" && e.answerRoute ? (b(), C("div", wP, [
          V(p(ye), {
            size: "small",
            onClick: O
          }, {
            default: ae(() => [
              V(p(se), {
                icon: "tabler:inbox",
                "aria-hidden": "true"
              }),
              I[13] || (I[13] = v("span", null, "Answer in Inbox", -1))
            ]),
            _: 1
          })
        ])) : Y("", !0),
        o.value ? (b(), C("div", bP, [
          V(p(xt), {
            class: "wf-status-spinner",
            "stroke-width": "4",
            "aria-label": "Loading step data"
          }),
          I[14] || (I[14] = v("span", null, "Loading this step’s data…", -1))
        ])) : s.value ? (b(), ue(p(Xe), {
          key: 3,
          severity: "error",
          closable: !1
        }, {
          default: ae(() => [
            me(j(s.value), 1)
          ]),
          _: 1
        })) : r.value ? (b(), C(de, { key: 4 }, [
          r.value.error ? (b(), C("div", kP, [
            v("div", _P, [
              V(p(se), {
                icon: "tabler:alert-triangle",
                "aria-hidden": "true"
              }),
              v("span", null, j(r.value.error.message), 1)
            ]),
            r.value.error.code ? (b(), C("span", $P, j(r.value.error.code), 1)) : Y("", !0),
            r.value.error.hasDetail ? r.value.error.detail != null ? (b(), ue($o, {
              key: 2,
              value: r.value.error.detail,
              label: "Error detail",
              icon: "tabler:alert-triangle",
              open: !1
            }, null, 8, ["value"])) : Y("", !0) : (b(), C("p", EP, "No further detail was recorded for this failure. Re-run with the same input to try again, or open the step to adjust it."))
          ])) : Y("", !0),
          y.value ? (b(), C("div", xP, [
            v("div", SP, [
              v("strong", null, j(e.pinnedOutput ? "Test output pinned" : "Pin test output"), 1),
              v("small", null, j(e.pinnedOutput ? "Saved locally for inspecting this step while editing. Test runs still execute every step." : "Save this output locally to inspect while editing downstream steps."), 1)
            ]),
            v("button", {
              type: "button",
              class: _e(["wf-pin-btn", e.pinnedOutput && "is-pinned"]),
              onClick: I[5] || (I[5] = (S) => i("toggle-pin", e.node.id, x.value))
            }, [
              V(p(se), {
                icon: e.pinnedOutput ? "tabler:pin-filled" : "tabler:pin",
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              v("span", null, j(e.pinnedOutput ? "Pinned" : "Pin data"), 1)
            ], 2)
          ])) : Y("", !0),
          M.value ? (b(), ue(p(Xe), {
            key: 2,
            severity: "info",
            closable: !1
          }, {
            default: ae(() => [
              I[15] || (I[15] = me("Step data is no longer available", -1)),
              e.run.step_data_retention_days != null ? (b(), C("span", CP, ". Step data is kept for " + j(e.run.step_data_retention_days) + " days.", 1)) : Y("", !0)
            ]),
            _: 1
          })) : Y("", !0),
          r.value.input != null ? (b(), ue($o, {
            key: 3,
            value: r.value.input,
            label: "Input",
            icon: "tabler:login-2"
          }, null, 8, ["value"])) : Y("", !0),
          y.value ? (b(), ue($o, {
            key: 4,
            value: x.value,
            label: "Output",
            icon: "tabler:logout-2"
          }, null, 8, ["value"])) : Y("", !0),
          r.value.agentActions.length ? (b(), C("section", NP, [
            v("div", IP, [
              V(p(se), {
                icon: "tabler:robot",
                "aria-hidden": "true"
              }),
              I[16] || (I[16] = v("span", null, "Agent trace", -1))
            ]),
            (b(!0), C(de, null, Me(r.value.agentActions, (S, D) => (b(), C("div", {
              key: D,
              class: "wf-run-trace-item"
            }, [
              v("p", MP, j(S.toolCalls.length ? `Called ${S.toolCalls.length} tool${S.toolCalls.length === 1 ? "" : "s"}` : "No tools were called — the model answered directly."), 1),
              S.toolCalls.length ? (b(), C(de, { key: 0 }, [
                v("ul", TP, [
                  (b(!0), C(de, null, Me(S.toolCalls, (L, U) => (b(), C("li", { key: U }, [
                    v("strong", null, j(f(L)), 1),
                    h(L) && h(L) !== f(L) ? (b(), C("span", OP, " · " + j(h(L)), 1)) : Y("", !0),
                    d(L) ? (b(), C("code", AP, j(d(L)), 1)) : Y("", !0)
                  ]))), 128))
                ]),
                V($o, {
                  value: S.toolCalls,
                  label: "Tool call details",
                  icon: "tabler:tool",
                  open: !1
                }, null, 8, ["value"])
              ], 64)) : Y("", !0),
              V($o, {
                value: S.raw,
                label: "Generation",
                icon: "tabler:sparkles",
                open: !1
              }, null, 8, ["value"])
            ]))), 128))
          ])) : Y("", !0),
          !$.value && !M.value ? (b(), C("p", RP, "This step recorded no input or output in this run.")) : Y("", !0)
        ], 64)) : Y("", !0)
      ], 64)) : (b(), C("p", vP, "Click a step on the canvas to see what it received and produced in this run."))
    ]));
  }
}), DP = {
  key: 0,
  class: "wf-runs-loading"
}, PP = {
  key: 2,
  class: "wf-sim-note"
}, LP = {
  key: 3,
  class: "wf-runs-body"
}, BP = { class: "wf-runs-summary" }, VP = { class: "wf-runs-count" }, FP = {
  key: 0,
  class: "wf-runs-tallies"
}, zP = {
  key: 0,
  class: "wf-runs-tally wf-runs-tally--error"
}, HP = {
  key: 1,
  class: "wf-runs-tally wf-runs-tally--pending"
}, UP = { class: "wf-runs-list" }, qP = { class: "wf-runs-status-cell" }, WP = { class: "wf-runs-meta" }, jP = ["title"], GP = { class: "wf-runs-sub" }, YP = ["title"], XP = {
  key: 0,
  class: "wf-runs-dot",
  "aria-hidden": "true"
}, KP = {
  key: 1,
  class: "wf-runs-origin"
}, ZP = ["title"], JP = {
  class: "wf-runs-duration",
  title: "Duration"
}, QP = { class: "wf-runs-ver-cell" }, e4 = /* @__PURE__ */ Ce({
  __name: "RunsPanel",
  props: {
    rows: {},
    loading: { type: Boolean },
    error: {}
  },
  emits: ["select", "close"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = W(() => Xw(n.rows).map((l) => ({
      row: l,
      status: Wo(l),
      ver: Lo(l.flow_ref?.version ?? 0),
      cause: zl(l),
      origin: Kw(l),
      duration: l.started_at && l.finished_at ? Hl(Date.parse(l.finished_at) - Date.parse(l.started_at)) : "—"
    }))), r = W(() => {
      const l = o.value.length;
      let c = 0, u = 0;
      for (const d of o.value)
        gr(d.status) === "error" ? c += 1 : d.status.toLowerCase() === "waiting" && (u += 1);
      return { total: l, failed: c, waiting: u };
    });
    function s(l) {
      const c = gr(l);
      return c === "ok" ? "success" : c === "error" ? "danger" : "info";
    }
    function a(l) {
      l || i("close");
    }
    return (l, c) => (b(), ue(p(Ut), {
      visible: !0,
      modal: "",
      "dismissable-mask": "",
      header: "Runs",
      class: "wf-sim-pop wf-runs-pop",
      "onUpdate:visible": a
    }, {
      default: ae(() => [
        e.loading ? (b(), C("div", DP, [
          V(p(xt), {
            class: "wf-status-spinner",
            "stroke-width": "4",
            "aria-label": "Loading runs"
          }),
          c[0] || (c[0] = v("span", null, "Loading runs…", -1))
        ])) : e.error ? (b(), ue(p(Xe), {
          key: 1,
          severity: "error",
          closable: !1
        }, {
          default: ae(() => [
            me(j(e.error), 1)
          ]),
          _: 1
        })) : o.value.length ? (b(), C("div", LP, [
          v("div", BP, [
            v("span", VP, j(r.value.total) + " " + j(r.value.total === 1 ? "run" : "runs") + " · newest first", 1),
            r.value.failed || r.value.waiting ? (b(), C("span", FP, [
              r.value.failed ? (b(), C("span", zP, j(r.value.failed) + " failed", 1)) : Y("", !0),
              r.value.waiting ? (b(), C("span", HP, j(r.value.waiting) + " waiting", 1)) : Y("", !0)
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
          v("div", UP, [
            (b(!0), C(de, null, Me(o.value, ({ row: u, status: d, ver: f, cause: h, origin: w, duration: k }) => (b(), ue(p(ye), {
              key: u.run_id,
              text: "",
              class: "wf-runs-row",
              onClick: (g) => i("select", u)
            }, {
              default: ae(() => [
                v("span", qP, [
                  V(p($t), {
                    class: "wf-run-status-tag",
                    severity: s(d),
                    value: p(so)(d)
                  }, null, 8, ["severity", "value"])
                ]),
                v("span", WP, [
                  v("span", {
                    class: "wf-runs-time",
                    title: u.started_at || u.finished_at || ""
                  }, "Started " + j(p(Gt)(u.started_at || u.finished_at)), 9, jP),
                  v("span", GP, [
                    v("span", {
                      class: "wf-runs-id",
                      title: u.run_id
                    }, j(p(mr)(u.run_id)), 9, YP),
                    w ? (b(), C("span", XP, "·")) : Y("", !0),
                    w ? (b(), C("span", KP, j(w), 1)) : Y("", !0)
                  ]),
                  h ? (b(), C("span", {
                    key: 0,
                    class: "wf-runs-cause",
                    title: h
                  }, j(h), 9, ZP)) : Y("", !0)
                ]),
                v("span", JP, j(k), 1),
                v("span", QP, [
                  V(p($t), {
                    class: "wf-run-version-tag",
                    severity: f.kind === "published" ? "secondary" : "warn",
                    value: f.label,
                    title: f.title
                  }, null, 8, ["severity", "value", "title"])
                ]),
                V(p(se), {
                  icon: "tabler:chevron-right",
                  class: "wf-runs-go",
                  "aria-hidden": "true"
                })
              ]),
              _: 2
            }, 1032, ["onClick"]))), 128))
          ])
        ])) : (b(), C("p", PP, "No runs yet. Choose “Run with an input”, or publish and trigger this Workflow, to see runs here."))
      ]),
      _: 1
    }));
  }
});
function t4(e, t) {
  return t == null ? !1 : e > t;
}
function Ga(e, t) {
  return t ?? e.length;
}
function n4(e) {
  const t = e?.input_keys ?? [], n = e?.output_keys ?? [], i = e?.error_keys ?? [], o = Ga(t, e?.input_count), r = Ga(n, e?.output_count), s = Ga(i, e?.error_count);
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
function Ya(e, t) {
  return e.length ? e.join(", ") : t > 0 ? `${t} field${t === 1 ? "" : "s"}` : "none";
}
function o4(e) {
  return `Restore v${e} as a new unpublished draft. This never changes version history.`;
}
function i4(e, t) {
  if (!e) return t;
  for (const o of ["title", "name", "label"])
    if (typeof e[o] == "string" && e[o]) return e[o];
  const n = typeof e.source_id == "string" ? e.source_id : "", i = typeof e.target_id == "string" ? e.target_id : "";
  return n && i ? `${n} → ${i}` : t;
}
function r4(e) {
  return e.map((t) => ({ id: t.id, name: i4(t.after || t.before, t.id) }));
}
function s4(e) {
  if (typeof e == "string" && e) return e;
  if (!e || typeof e != "object" || Array.isArray(e)) return "Input or result changed.";
  const t = e, n = typeof t.field == "string" ? t.field : typeof t.key == "string" ? t.key : "Input or result", i = typeof t.type == "string" ? t.type : typeof t.kind == "string" ? t.kind : "changed";
  return `${n}: ${i}`;
}
function a4(e) {
  const t = e.graph;
  return e.interface.changes.length > 0 || Object.values(t.nodes).some((n) => n.length > 0) || Object.values(t.edges).some((n) => n.length > 0);
}
const l4 = {
  key: 0,
  class: "wf-runs-loading"
}, u4 = {
  key: 0,
  class: "wf-sim-note"
}, c4 = { key: 0 }, d4 = { key: 1 }, f4 = { class: "wf-vers-list" }, p4 = { class: "wf-vers-meta" }, h4 = { class: "wf-vers-when" }, v4 = {
  key: 0,
  class: "wf-vers-current"
}, g4 = { class: "wf-vers-who" }, m4 = {
  key: 0,
  class: "wf-vers-detail"
}, y4 = {
  key: 0,
  class: "wf-runs-loading"
}, w4 = { class: "wf-vers-detail-h" }, b4 = { class: "wf-vers-detail-title" }, k4 = {
  key: 0,
  class: "wf-sim-note"
}, _4 = {
  key: 1,
  class: "wf-vers-io"
}, $4 = { class: "wf-vers-io-row" }, E4 = { class: "wf-vers-io-row" }, x4 = { class: "wf-vers-io-row" }, S4 = { class: "wf-vers-actions" }, C4 = {
  key: 0,
  class: "wf-vers-compare"
}, N4 = {
  key: 3,
  class: "wf-vers-diff",
  "aria-label": "Changes between versions"
}, I4 = { class: "wf-vers-detail-h" }, M4 = { class: "wf-vers-detail-title" }, T4 = {
  key: 0,
  class: "wf-panel-hint"
}, O4 = /* @__PURE__ */ Ce({
  __name: "VersionHistoryPanel",
  props: {
    workflowId: {},
    definitionEditSeq: {}
  },
  emits: ["close", "restore"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = G(!1), r = G(""), s = G([]), a = G(null), l = G(null), c = G(!1), u = G(""), d = G(null), f = G(null), h = G(!1), w = G(""), k = G(!1), g = G(""), E = wp();
    async function x() {
      o.value = !0, r.value = "";
      try {
        s.value = await bp(n.workflowId), s.value.length && $(s.value[0].version);
      } catch (I) {
        r.value = qe(I, "Couldn’t load version history.");
      } finally {
        o.value = !1;
      }
    }
    async function $(I) {
      a.value = I, l.value = null, u.value = "", f.value = null, w.value = "", c.value = !0;
      try {
        const S = await kp(n.workflowId, I);
        if (a.value !== I) return;
        l.value = S;
      } catch (S) {
        u.value = qe(S, "Couldn’t load this version.");
      } finally {
        a.value === I && (c.value = !1);
      }
    }
    je(x), Ne(() => n.workflowId, () => {
      a.value = null, l.value = null, x();
    });
    const m = W(() => s.value[0] ?? null), M = W(() => t4(n.definitionEditSeq, m.value?.def_seq)), y = W(() => l.value ? n4(l.value.interface) : null), P = W(() => {
      const I = s.value.findIndex((S) => S.version === a.value);
      return I >= 0 ? s.value[I + 1]?.version ?? null : null;
    }), N = W(() => d.value || P.value), R = W(() => s.value.filter((I) => I.version !== a.value)), A = W(() => [
      { label: "previous version", value: null },
      ...R.value.map((I) => ({ label: `v${I.version}`, value: I.version }))
    ]);
    async function z() {
      if (!(a.value == null || N.value == null || h.value)) {
        h.value = !0, w.value = "", f.value = null;
        try {
          const I = Math.min(a.value, N.value), S = Math.max(a.value, N.value);
          f.value = await rb(n.workflowId, I, S);
        } catch (I) {
          w.value = qe(I, "Couldn’t load this version diff.");
        } finally {
          h.value = !1;
        }
      }
    }
    async function O() {
      if (!(a.value == null || k.value)) {
        k.value = !0, g.value = "";
        try {
          i("restore", await sb(n.workflowId, a.value));
        } catch (I) {
          g.value = qe(I, "Couldn’t restore this version as a new draft.");
        } finally {
          k.value = !1;
        }
      }
    }
    function J() {
      if (a.value == null || k.value) return;
      const I = {
        group: "version-restore",
        header: "Restore as new draft",
        message: o4(a.value),
        rejectLabel: "Cancel",
        rejectProps: { severity: "secondary", outlined: !0 },
        acceptLabel: "Create new draft",
        accept: () => {
          O();
        }
      };
      E.require(I);
    }
    function _(I) {
      I || i("close");
    }
    return (I, S) => (b(), C(de, null, [
      V(p(_p), { group: "version-restore" }),
      V(p(Ut), {
        visible: !0,
        modal: "",
        "dismissable-mask": "",
        header: "Version history",
        class: "wf-sim-pop wf-vers-pop",
        "onUpdate:visible": _
      }, {
        default: ae(() => [
          o.value ? (b(), C("div", l4, [
            V(p(xt), {
              class: "wf-status-spinner",
              "stroke-width": "4",
              "aria-label": "Loading versions"
            }),
            S[1] || (S[1] = v("span", null, "Loading versions…", -1))
          ])) : r.value ? (b(), ue(p(Xe), {
            key: 1,
            severity: "error",
            closable: !1
          }, {
            default: ae(() => [
              me(j(r.value), 1)
            ]),
            _: 1
          })) : (b(), C(de, { key: 2 }, [
            s.value.length ? (b(), C(de, { key: 1 }, [
              v("p", {
                class: _e(["wf-vers-draft", M.value ? "is-pending" : "is-clean"]),
                role: "status"
              }, [
                V(p(se), {
                  icon: M.value ? "tabler:pencil" : "tabler:circle-check",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                M.value ? (b(), C("span", c4, "Draft has unpublished edits since v" + j(m.value?.version) + ".", 1)) : (b(), C("span", d4, "Draft matches v" + j(m.value?.version) + " — nothing to publish.", 1))
              ], 2),
              v("div", f4, [
                (b(!0), C(de, null, Me(s.value, (D, L) => (b(), ue(p(ye), {
                  key: D.version,
                  class: _e(["wf-vers-row", D.version === a.value && "is-selected"]),
                  text: "",
                  severity: "secondary",
                  onClick: (U) => $(D.version)
                }, {
                  default: ae(() => [
                    V(p($t), {
                      class: "wf-version-tag",
                      severity: "secondary",
                      value: `v${D.version}`
                    }, null, 8, ["value"]),
                    v("span", p4, [
                      v("span", h4, [
                        me(j(p(Gt)(D.created_at)), 1),
                        L === 0 ? (b(), C("span", v4, "Current")) : Y("", !0)
                      ]),
                      v("span", g4, j(D.created_by || "Unknown"), 1)
                    ]),
                    V(p(se), {
                      icon: "tabler:chevron-right",
                      class: "wf-runs-go",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 2
                }, 1032, ["class", "onClick"]))), 128))
              ]),
              a.value != null ? (b(), C("section", m4, [
                c.value ? (b(), C("div", y4, [
                  V(p(xt), {
                    class: "wf-status-spinner",
                    "stroke-width": "4",
                    "aria-label": `Loading version ${a.value}`
                  }, null, 8, ["aria-label"]),
                  v("span", null, "Loading v" + j(a.value) + "…", 1)
                ])) : u.value ? (b(), ue(p(Xe), {
                  key: 1,
                  severity: "error",
                  closable: !1
                }, {
                  default: ae(() => [
                    me(j(u.value), 1)
                  ]),
                  _: 1
                })) : l.value && y.value ? (b(), C(de, { key: 2 }, [
                  v("div", w4, [
                    v("span", b4, "v" + j(l.value.version) + " inputs and results", 1),
                    S[2] || (S[2] = v("span", { class: "wf-vers-detail-note" }, "Read-only", -1))
                  ]),
                  y.value.empty ? (b(), C("p", k4, "This version does not define expected input, a result, or error details.")) : (b(), C("dl", _4, [
                    v("div", $4, [
                      S[3] || (S[3] = v("dt", null, "In", -1)),
                      v("dd", null, j(p(Ya)(y.value.input, y.value.inputCount)), 1)
                    ]),
                    v("div", E4, [
                      S[4] || (S[4] = v("dt", null, "Out", -1)),
                      v("dd", null, j(p(Ya)(y.value.output, y.value.outputCount)), 1)
                    ]),
                    v("div", x4, [
                      S[5] || (S[5] = v("dt", null, "Error", -1)),
                      v("dd", null, j(p(Ya)(y.value.error, y.value.errorCount)), 1)
                    ])
                  ])),
                  v("div", S4, [
                    R.value.length ? (b(), C("label", C4, [
                      S[6] || (S[6] = me("Compare with ", -1)),
                      V(p(zt), {
                        modelValue: d.value,
                        "onUpdate:modelValue": S[0] || (S[0] = (D) => d.value = D),
                        options: A.value,
                        "option-label": "label",
                        "option-value": "value",
                        "aria-label": "Compare with version"
                      }, null, 8, ["modelValue", "options"])
                    ])) : Y("", !0),
                    V(p(ye), {
                      severity: "secondary",
                      outlined: "",
                      disabled: !N.value || h.value,
                      loading: h.value,
                      onClick: z
                    }, {
                      default: ae(() => [
                        h.value ? Y("", !0) : (b(), ue(p(se), {
                          key: 0,
                          icon: "tabler:git-compare",
                          "aria-hidden": "true"
                        })),
                        S[7] || (S[7] = v("span", null, "Compare", -1))
                      ]),
                      _: 1
                    }, 8, ["disabled", "loading"]),
                    V(p(ye), {
                      disabled: k.value,
                      loading: k.value,
                      onClick: J
                    }, {
                      default: ae(() => [
                        k.value ? Y("", !0) : (b(), ue(p(se), {
                          key: 0,
                          icon: "tabler:history-up",
                          "aria-hidden": "true"
                        })),
                        S[8] || (S[8] = v("span", null, "Restore as new draft", -1))
                      ]),
                      _: 1
                    }, 8, ["disabled", "loading"])
                  ]),
                  g.value ? (b(), ue(p(Xe), {
                    key: 2,
                    severity: "error",
                    closable: !1
                  }, {
                    default: ae(() => [
                      me(j(g.value), 1)
                    ]),
                    _: 1
                  })) : Y("", !0),
                  f.value ? (b(), C("section", N4, [
                    v("div", I4, [
                      v("span", M4, "Changes from v" + j(f.value.from_version) + " to v" + j(f.value.to_version), 1),
                      S[9] || (S[9] = v("span", { class: "wf-vers-detail-note" }, "Read-only", -1))
                    ]),
                    p(a4)(f.value) ? (b(), C(de, { key: 1 }, [
                      f.value.interface.changes.length ? (b(), ue(p(Xe), {
                        key: 0,
                        class: "wf-vers-compat",
                        severity: "warn",
                        closable: !1
                      }, {
                        default: ae(() => [
                          V(p(se), {
                            icon: "tabler:alert-triangle",
                            "aria-hidden": "true"
                          }),
                          v("div", null, [
                            S[10] || (S[10] = v("strong", null, "Expected input or result changed", -1)),
                            (b(!0), C(de, null, Me(f.value.interface.changes, (D, L) => (b(), C("span", { key: L }, j(p(s4)(D)), 1))), 128))
                          ])
                        ]),
                        _: 1
                      })) : Y("", !0),
                      (b(!0), C(de, null, Me([{ label: "Steps added", rows: f.value.graph.nodes.added }, { label: "Steps removed", rows: f.value.graph.nodes.removed }, { label: "Steps changed", rows: f.value.graph.nodes.changed }, { label: "Connections added", rows: f.value.graph.edges.added }, { label: "Connections removed", rows: f.value.graph.edges.removed }, { label: "Connections changed", rows: f.value.graph.edges.changed }], (D) => Vt((b(), C("div", {
                        key: D.label,
                        class: "wf-vers-diff-group"
                      }, [
                        v("strong", null, j(D.label), 1),
                        (b(!0), C(de, null, Me(p(r4)(D.rows), (L) => (b(), C("span", {
                          key: L.id
                        }, j(L.name), 1))), 128))
                      ])), [
                        [Io, D.rows.length]
                      ])), 128))
                    ], 64)) : (b(), C("p", T4, "No input, result, step, or connection changes were recorded."))
                  ])) : Y("", !0)
                ], 64)) : Y("", !0)
              ])) : Y("", !0)
            ], 64)) : (b(), C("p", u4, " No versions published yet. Publish to save the current Workflow as v1; you can keep editing it as a draft. "))
          ], 64))
        ]),
        _: 1
      })
    ], 64));
  }
}), A4 = { class: "wf-sim-hint" }, R4 = {
  key: 1,
  class: "wf-runs-loading",
  role: "status"
}, D4 = { class: "wf-sim-field" }, P4 = {
  key: 1,
  class: "wf-published-run-launcher"
}, L4 = /* @__PURE__ */ Ce({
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
      const h = ++c;
      a.value = !1, l.value = "", r.value = {}, s.value = !0;
      try {
        if (!n.workflowId || !Number.isInteger(n.publishedVersion) || n.publishedVersion < 1)
          throw new Error("Publish this Workflow before running a published version");
        const w = await kp(n.workflowId, n.publishedVersion);
        if (h !== c) return;
        if (w.version !== n.publishedVersion)
          throw new Error("Published version does not match the request");
        o.value = w.input_schema, a.value = !0;
      } catch (w) {
        h === c && (l.value = db(w, "Could not read the published Workflow"));
      }
    }
    function f(h) {
      h || i("close");
    }
    return Ne(() => [n.workflowId, n.publishedVersion], () => {
      d();
    }, { immediate: !0 }), rt(() => {
      c += 1;
    }), (h, w) => (b(), ue(p(Ut), {
      visible: !0,
      modal: "",
      "dismissable-mask": "",
      header: "Run published Workflow",
      class: "wf-sim-pop wf-published-run-dialog",
      "onUpdate:visible": f
    }, {
      footer: ae(() => [
        V(p(ye), {
          label: "Close",
          severity: "secondary",
          text: "",
          onClick: w[2] || (w[2] = (k) => i("close"))
        })
      ]),
      default: ae(() => [
        v("p", A4, " Run published version " + j(e.publishedVersion) + " with the selected account. Follow its progress in Past runs. ", 1),
        l.value ? (b(), ue(p(Xe), {
          key: 0,
          class: "wf-sim-err",
          severity: "error",
          closable: !1
        }, {
          default: ae(() => [
            me(j(l.value), 1)
          ]),
          _: 1
        })) : a.value ? (b(), C(de, { key: 2 }, [
          v("div", D4, [
            w[4] || (w[4] = v("span", { class: "wf-sim-label" }, "Input", -1)),
            V(Wl, {
              mode: "value",
              schema: o.value,
              "model-value": r.value,
              "reset-key": p(c),
              rows: 5,
              "onUpdate:modelValue": w[0] || (w[0] = (k) => r.value = k),
              onValid: w[1] || (w[1] = (k) => s.value = k)
            }, null, 8, ["schema", "model-value", "reset-key"])
          ]),
          s.value ? Y("", !0) : (b(), ue(p(Xe), {
            key: 0,
            class: "wf-sim-err",
            severity: "error",
            closable: !1
          }, {
            default: ae(() => [...w[5] || (w[5] = [
              me(" Fix the input before queuing a run. ", -1)
            ])]),
            _: 1
          })),
          s.value ? (b(), C("div", P4, [
            V(nr, {
              tag: "wc-manual-task-launcher",
              attrs: { target: u.value, parent: e.workflowId, title: "Published Workflow run" }
            }, null, 8, ["attrs"])
          ])) : Y("", !0)
        ], 64)) : (b(), C("div", R4, [
          V(p(xt), {
            class: "wf-status-spinner",
            "stroke-width": "4",
            "aria-label": "Loading published input"
          }),
          w[3] || (w[3] = v("span", null, "Loading published input…", -1))
        ]))
      ]),
      _: 1
    }));
  }
}), B4 = { class: "wf-trigger-description" }, V4 = { class: "wf-trigger-body" }, F4 = {
  key: 2,
  class: "wf-trigger-loading"
}, z4 = /* @__PURE__ */ Ce({
  __name: "AddTriggerPanel",
  props: {
    workflowId: {},
    publishedVersion: {}
  },
  emits: ["close"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = W(() => PT(n.workflowId, n.publishedVersion)), r = G(!1), s = G("");
    je(async () => {
      try {
        await Gr(o.value.tag, { timeoutMs: 8e3 }), r.value = !0;
      } catch {
        s.value = "Couldn’t load the triggers. Try again from Automations.";
      }
    });
    function a(l) {
      l || i("close");
    }
    return (l, c) => (b(), ue(p(Ut), {
      visible: !0,
      modal: "",
      "dismissable-mask": "",
      header: p(RT),
      class: "wf-trigger-modal",
      "onUpdate:visible": a
    }, {
      default: ae(() => [
        v("p", B4, j(p(DT)), 1),
        v("div", V4, [
          r.value ? (b(), ue(kn(o.value.tag), Ho({ key: 0 }, o.value.attrs, {
            onClose: c[0] || (c[0] = (u) => i("close"))
          }), null, 16)) : s.value ? (b(), ue(p(Xe), {
            key: 1,
            class: "wf-setup-error",
            severity: "error",
            closable: !1
          }, {
            default: ae(() => [
              me(j(s.value), 1)
            ]),
            _: 1
          })) : (b(), C("div", F4, [
            V(p(xt), {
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
}), H4 = {
  key: 0,
  class: "wf-callpick-selected"
}, U4 = { class: "wf-callpick-selected-top" }, q4 = { class: "wf-callpick-badges" }, W4 = { class: "wf-callpick-io" }, j4 = { class: "wf-callpick-ico" }, G4 = { class: "wf-callpick-main" }, Y4 = { class: "wf-callpick-title" }, X4 = { class: "wf-callpick-meta" }, K4 = { key: 0 }, Z4 = { key: 1 }, J4 = { class: "wf-callpick-schema" }, Q4 = ["title"], e8 = /* @__PURE__ */ Ce({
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
        const g = await Bl({ filter: "published" });
        s.value = g.map((E) => Vw(E, {}, [], n.workflowId)).filter((E) => E.callable && !!E.published_version);
      } catch (g) {
        r.value = g instanceof Error ? g.message : "Could not load Workflows.";
      } finally {
        o.value = !1;
      }
    }
    je(a), Ne(() => n.workflowId, a);
    function l(g, E) {
      return g.title.toLowerCase().includes(E) || g.trigger_label.toLowerCase().includes(E) || g.id.toLowerCase().includes(E);
    }
    const c = W(() => s.value.find((g) => g.id === n.selectedId) || null);
    function u(g) {
      return wu(n.upstreamSchema, g.input_schema);
    }
    function d(g) {
      const E = u(g).status;
      return E === "error" ? "tabler:alert-triangle" : E === "ok" ? "tabler:circle-check" : "tabler:circle-dashed";
    }
    function f(g) {
      const E = u(g);
      return E.status === "error" ? E.message || "Needs mapping" : E.status === "ok" ? "Input matches" : "Input unknown";
    }
    function h(g) {
      return [g.id === n.selectedId && "is-selected", g.is_current && "is-current"];
    }
    function w(g) {
      return g.is_current;
    }
    function k(g) {
      return g.id === n.selectedId;
    }
    return (g, E) => (b(), ue(Bw, {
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
      "row-extra-class": h,
      "is-disabled": w,
      "is-emphasized": k,
      "empty-class": "wf-palette-empty",
      onSelect: E[0] || (E[0] = (x) => i("select", x))
    }, {
      "before-list": ae(() => [
        c.value ? (b(), C("div", H4, [
          v("div", U4, [
            V(p(se), {
              icon: "tabler:route",
              "aria-hidden": "true"
            }),
            v("span", null, j(c.value.title), 1)
          ]),
          v("div", q4, [
            V(p($t), {
              class: "wf-callpick-badge",
              severity: "success",
              value: `Published v${c.value.published_version}`
            }, null, 8, ["value"]),
            c.value.has_draft_changes ? (b(), ue(p($t), {
              key: 0,
              class: "wf-callpick-badge",
              severity: "warn",
              value: "Draft changes"
            })) : Y("", !0)
          ]),
          v("div", W4, [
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
      row: ae(({ item: x }) => [
        v("span", j4, [
          V(p(se), {
            icon: "tabler:route",
            "aria-hidden": "true"
          })
        ]),
        v("span", G4, [
          v("span", Y4, j(x.title), 1),
          v("span", X4, [
            x.is_current ? (b(), C("span", K4, "Current")) : Y("", !0),
            v("span", null, "v" + j(x.published_version), 1),
            x.has_draft_changes ? (b(), C("span", Z4, "Draft")) : Y("", !0)
          ]),
          v("span", J4, [
            v("span", null, [
              E[4] || (E[4] = v("strong", null, "In", -1)),
              me(j(x.input_summary), 1)
            ]),
            v("span", null, [
              E[5] || (E[5] = v("strong", null, "Out", -1)),
              me(j(x.output_summary), 1)
            ])
          ])
        ]),
        v("span", {
          class: _e(["wf-callpick-compat", `is-${u(x).status}`]),
          title: f(x)
        }, [
          V(p(se), {
            icon: d(x),
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ], 10, Q4)
      ]),
      _: 1
    }, 8, ["rows", "loading", "error"]));
  }
}), t8 = {
  class: "wf-retries",
  "aria-label": "Retries"
}, n8 = { class: "wf-retry-heading" }, o8 = { class: "wf-panel-hint" }, i8 = { class: "wf-retry-field" }, r8 = { class: "wf-panel-hint" }, s8 = ["for"], a8 = { class: "wf-panel-hint" }, l8 = { class: "wf-retry-field" }, u8 = { class: "wf-panel-hint" }, c8 = { class: "wf-retry-field" }, d8 = { class: "wf-panel-hint" }, f8 = { class: "wf-retry-heading" }, p8 = ["for"], h8 = {
  key: 0,
  class: "wf-panel-hint",
  role: "alert"
}, v8 = { class: "wf-panel-hint" }, g8 = /* @__PURE__ */ Ce({
  __name: "RetryPolicyPanel",
  props: {
    node: {},
    execution: {}
  },
  emits: ["update-node"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = W(() => n.node.retry_policy || n.execution.retry_policy || void 0), r = W(() => n.execution.retry_policy || void 0), s = W(() => o.value?.maximum_attempts === 0), a = W(() => s.value && !f(n.node.schedule_to_close_timeout || n.execution.schedule_to_close_timeout).trim()), l = ["NotFound", "AlreadyExists", "Invalid", "PermissionDenied", "Unavailable", "Internal", "Canceled", "Conflict", "Timeout", "RateLimited"], c = [
      { field: "initial_interval", label: "Initial interval", default: "1s" },
      { field: "maximum_interval", label: "Maximum interval", default: "100 × initial interval" }
    ], u = [
      { field: "start_to_close_timeout", label: "Per-attempt timeout" },
      { field: "schedule_to_close_timeout", label: "Total window" }
    ];
    function d(w, k) {
      const g = { ...o.value, [w]: k };
      k === void 0 && delete g[w], i("update-node", { retry_policy: g });
    }
    function f(w) {
      return typeof w == "number" ? `${w}ms` : String(w ?? "");
    }
    function h(w) {
      return w.target.value.trim();
    }
    return (w, k) => (b(), C("section", t8, [
      v("div", n8, [
        k[5] || (k[5] = v("h3", { class: "wf-panel-label" }, "Retries", -1)),
        e.node.retry_policy ? (b(), ue(p(ye), {
          key: 1,
          label: "Reset",
          "aria-label": "Reset retry policy",
          size: "small",
          text: "",
          onClick: k[1] || (k[1] = (g) => i("update-node", { retry_policy: !1 }))
        })) : (b(), ue(p(ye), {
          key: 0,
          label: "Override",
          "aria-label": "Override retry policy",
          size: "small",
          text: "",
          onClick: k[0] || (k[0] = (g) => i("update-node", { retry_policy: { ...r.value } }))
        }))
      ]),
      v("p", o8, j(o.value ? "Maximum attempts includes the first attempt and defaults to 3. A zero attempt limit requires a total window." : "One attempt. Override the retry policy to retry failed attempts."), 1),
      o.value ? (b(), C(de, { key: 0 }, [
        v("div", i8, [
          k[6] || (k[6] = v("label", {
            class: "wf-retry-label",
            for: "wf-retry-attempts"
          }, "Maximum attempts", -1)),
          V(p(jo), {
            "input-id": "wf-retry-attempts",
            class: "wf-input",
            "input-class": "wf-input",
            "model-value": o.value.maximum_attempts ?? 3,
            "aria-label": "Maximum attempts",
            "use-grouping": !1,
            min: 0,
            max: Number.MAX_SAFE_INTEGER,
            "max-fraction-digits": 0,
            "onUpdate:modelValue": k[2] || (k[2] = (g) => d("maximum_attempts", g ?? void 0))
          }, null, 8, ["model-value", "max"]),
          v("p", r8, "Block default: " + j(r.value ? r.value.maximum_attempts ?? 3 : "one attempt"), 1)
        ]),
        (b(), C(de, null, Me(c, (g) => v("div", {
          key: g.field,
          class: "wf-retry-field"
        }, [
          v("label", {
            class: "wf-retry-label",
            for: `wf-retry-${g.field}`
          }, j(g.label), 9, s8),
          V(p(ct), {
            id: `wf-retry-${g.field}`,
            class: "wf-input",
            "model-value": f(o.value[g.field]),
            "aria-label": g.label,
            placeholder: g.default,
            onChange: (E) => d(g.field, h(E) || void 0)
          }, null, 8, ["id", "model-value", "aria-label", "placeholder", "onChange"]),
          v("p", a8, "Block default: " + j(f(r.value?.[g.field]) || (r.value ? g.default : "no policy")), 1)
        ])), 64)),
        v("div", l8, [
          k[7] || (k[7] = v("label", {
            class: "wf-retry-label",
            for: "wf-retry-backoff"
          }, "Backoff coefficient", -1)),
          V(p(jo), {
            "input-id": "wf-retry-backoff",
            class: "wf-input",
            "input-class": "wf-input",
            "model-value": o.value.backoff_coefficient ?? 2,
            "aria-label": "Backoff coefficient",
            min: 1,
            "max-fraction-digits": 6,
            "use-grouping": !1,
            "onUpdate:modelValue": k[3] || (k[3] = (g) => d("backoff_coefficient", g ?? void 0))
          }, null, 8, ["model-value"]),
          v("p", u8, "Block default: " + j(r.value ? r.value.backoff_coefficient ?? 2 : "no policy"), 1)
        ]),
        v("div", c8, [
          k[8] || (k[8] = v("span", {
            id: "wf-retry-kinds-label",
            class: "wf-retry-label"
          }, "Non-retryable error kinds", -1)),
          V(p(yr), {
            class: "wf-retry-kinds",
            "model-value": o.value.non_retryable_error_types || [],
            options: l,
            multiple: "",
            "aria-labelledby": "wf-retry-kinds-label",
            "onUpdate:modelValue": k[4] || (k[4] = (g) => d("non_retryable_error_types", g ?? []))
          }, null, 8, ["model-value"]),
          v("p", d8, "Block default: " + j(r.value?.non_retryable_error_types?.join(", ") || "none"), 1)
        ])
      ], 64)) : Y("", !0),
      (b(), C(de, null, Me(u, (g) => v("div", {
        key: g.field,
        class: "wf-retry-field"
      }, [
        v("div", f8, [
          v("label", {
            class: "wf-retry-label",
            for: `wf-retry-${g.field}`
          }, j(g.label), 9, p8),
          e.node[g.field] !== void 0 && e.node[g.field] !== !1 ? (b(), ue(p(ye), {
            key: 0,
            label: "Reset",
            "aria-label": `Reset ${g.label.toLowerCase()}`,
            text: "",
            size: "small",
            onClick: (E) => i("update-node", { [g.field]: !1 })
          }, null, 8, ["aria-label", "onClick"])) : Y("", !0)
        ]),
        V(p(ct), {
          id: `wf-retry-${g.field}`,
          class: "wf-input",
          "model-value": f(e.node[g.field] || e.execution[g.field]),
          "aria-label": g.label,
          "aria-required": g.field === "schedule_to_close_timeout" && s.value,
          invalid: g.field === "schedule_to_close_timeout" && a.value,
          placeholder: "No timeout",
          onChange: (E) => i("update-node", { [g.field]: h(E) || !1 })
        }, null, 8, ["id", "model-value", "aria-label", "aria-required", "invalid", "onChange"]),
        g.field === "schedule_to_close_timeout" && a.value ? (b(), C("p", h8, "A zero attempt limit requires a positive total window.")) : Y("", !0),
        v("p", v8, "Block default: " + j(f(e.execution[g.field]) || "no timeout") + ". Use durations such as 500ms or 30s.", 1)
      ])), 64))
    ]));
  }
}), m8 = "Checked after every pass. Reference result (the last pass’s output), state or iteration — a bare name reads from state.", y8 = "Safety cap. If the condition still holds after this many passes, the step fails with MAX_ITERATIONS_EXCEEDED — wire its Failed port to recover instead of ending the run. 0 uses the default (8).", w8 = "Runs the same steps once per item of a list. Wire those steps from the “each item” port; the collected results continue from “all results”. How many run at the same time is the batch size below.", b8 = "How many items run at the same time. Default 8.", k8 = "Attempts every item and keeps going when one fails. The output is one entry per item, each carrying its result or its error { code, message }.", _8 = "Stops at the first item that fails — that failure becomes this step’s failure (route it with the Failed port). The output is the results array in source order.", $8 = "Runs the selected Workflow and waits for it to finish. Its result continues from the Finished port; if it fails, the Failed port carries { code, message }.";
function E8(e) {
  const t = e && typeof e == "object" && !Array.isArray(e) ? e : {};
  return typeof t.predicate == "string" ? t.predicate : "";
}
function x8(e, t) {
  return { ...e && typeof e == "object" && !Array.isArray(e) ? e : {}, predicate: t.trim() };
}
function S8(e) {
  return "config" in e;
}
const Ji = "The assistant couldn’t draft these settings.";
async function C8(e) {
  let t;
  try {
    t = (await ho.post(`/api/v1/workflows/${encodeURIComponent(e.workflowId)}/assist/config`, {
      intent: e.intent,
      node_id: e.nodeId,
      ...e.upstreamSchema ? { upstream_schema: e.upstreamSchema } : {}
    }, { timeout: 105e3 })).data;
  } catch (i) {
    const o = i?.response?.data;
    return o && typeof o == "object" && (typeof o.message == "string" || typeof o.code == "string") ? { error: Qn(o, Ji) } : gp(i) === 404 ? { error: pc, unavailable: !0 } : o ? { error: Qn(o, Ji) } : { error: i instanceof Error && i.message ? i.message : Ji };
  }
  if (!t || typeof t != "object") return { error: pc, unavailable: !0 };
  const n = t;
  return n.success === !1 ? { error: Qn(n, Ji) } : !n.config || typeof n.config != "object" || Array.isArray(n.config) ? { error: "The assistant returned no settings." } : {
    config: n.config,
    notes: typeof n.notes == "string" && n.notes.trim() ? n.notes.trim() : void 0,
    ...n.config_schema && typeof n.config_schema == "object" && !Array.isArray(n.config_schema) ? { configSchema: n.config_schema } : {}
  };
}
const N8 = {
  class: "wf-config-assist",
  "aria-label": "Describe this step"
}, I8 = ["for"], M8 = { class: "wf-config-assist__compose" }, T8 = {
  key: 1,
  class: "wf-config-assist__preview",
  role: "region",
  "aria-label": "Drafted settings"
}, O8 = { class: "wf-config-assist__preview-head" }, A8 = {
  key: 0,
  class: "wf-config-assist__notes"
}, R8 = { class: "wf-config-assist__changes" }, D8 = {
  key: 0,
  class: "wf-config-assist__before"
}, P8 = { class: "wf-config-assist__after" }, L8 = { class: "wf-config-assist__actions" }, Xa = "This step changed while the draft was being prepared. Review the current settings and draft again.", yg = /* @__PURE__ */ Ce({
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
    let f = 0, h = "";
    function w(I) {
      const S = /* @__PURE__ */ new WeakSet();
      function D(L, U) {
        if (U > 20) return "[max-depth]";
        if (!L || typeof L != "object") return L;
        if (S.has(L)) return "[cycle]";
        if (S.add(L), Array.isArray(L)) {
          const Q = L.map((le) => D(le, U + 1));
          return S.delete(L), Q;
        }
        const te = {};
        for (const Q of Object.keys(L).sort())
          te[Q] = D(L[Q], U + 1);
        return S.delete(L), te;
      }
      try {
        return JSON.stringify(D(I, 0));
      } catch {
        return "[unserializable]";
      }
    }
    const k = W(() => w([
      n.workflowId,
      n.resetKey,
      n.configSchema || {}
    ])), g = W(() => c.value || n.configSchema || {}), E = W(() => w(n.currentConfig)), x = W(() => w([
      n.workflowId,
      n.resetKey,
      n.configSchema,
      n.currentConfig
    ]));
    function $() {
      const I = r.value || l.value !== null;
      f += 1, h = "", o.value = "", r.value = !1, s.value = I ? Xa : "", a.value = "", l.value = null, c.value = null, u.value = null, d.value = !1;
    }
    Ne(k, $, { flush: "sync" }), Ne(E, (I) => {
      if (h && I === h) {
        h = "";
        return;
      }
      const S = r.value || l.value !== null;
      f += 1, r.value = !1, l.value = null, a.value = "", u.value = null, d.value = !1, S && (s.value = Xa);
    }, { flush: "sync" }), rt(() => {
      f += 1;
    });
    function m(I, S) {
      return w(I) === w(S);
    }
    function M(I) {
      const S = g.value.properties;
      if (S && typeof S == "object" && !Array.isArray(S)) {
        const D = S[I];
        if (D && typeof D == "object" && !Array.isArray(D)) {
          const L = D.title;
          if (typeof L == "string" && L.trim()) return L.trim();
        }
      }
      return I.replace(/_/g, " ").replace(/^./, (D) => D.toUpperCase());
    }
    function y(I) {
      if (I === void 0) return "Not set";
      if (typeof I == "string") return I || "Empty";
      if (Array.isArray(I)) return `${I.length} item${I.length === 1 ? "" : "s"}`;
      if (I && typeof I == "object") {
        const S = I, D = S.properties && typeof S.properties == "object" && !Array.isArray(S.properties) ? Object.keys(S.properties) : [];
        if (S.type === "object" || D.length) {
          const L = Array.isArray(S.required) ? S.required.length : 0;
          return `${D.length} field${D.length === 1 ? "" : "s"}${L ? ` · ${L} required` : ""}`;
        }
        try {
          return JSON.stringify(S, null, 2);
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
    const P = W(() => Array.from(/* @__PURE__ */ new Set([
      ...Object.keys(n.currentConfig),
      ...Object.keys(l.value || {})
    ])).sort().map((I) => ({
      key: I,
      label: M(I),
      before: n.currentConfig[I],
      after: l.value?.[I],
      changed: !m(n.currentConfig[I], l.value?.[I])
    })));
    function N(I, S = 0) {
      if (!I || typeof I != "object" || Array.isArray(I) || S > 12) return S > 12;
      const D = I;
      if (D.picker != null || D.class != null) return !0;
      const L = D.properties;
      return L && typeof L == "object" && !Array.isArray(L) && Object.values(L).some((U) => N(U, S + 1)) || N(D.items, S + 1) ? !0 : N(D.additionalProperties, S + 1);
    }
    function R(I, S, D) {
      const L = D && typeof D == "object" && !Array.isArray(D) ? D : {};
      if (!(L.type === "object" || !!L.properties && typeof L.properties == "object" && !Array.isArray(L.properties)) || !I || typeof I != "object" || Array.isArray(I) || !S || typeof S != "object" || Array.isArray(S)) return S;
      const te = L.properties && typeof L.properties == "object" && !Array.isArray(L.properties) ? L.properties : {}, Q = { ...I };
      for (const [le, Z] of Object.entries(S)) {
        const ie = te[le] ?? (L.additionalProperties && typeof L.additionalProperties == "object" ? L.additionalProperties : void 0);
        Q[le] = R(Q[le], Z, ie);
      }
      return Q;
    }
    function A(I) {
      const S = g.value.properties, D = S && typeof S == "object" && !Array.isArray(S) ? S : {};
      if (!Object.keys(D).length) return { ...n.currentConfig, ...I };
      const L = {};
      for (const [U, te] of Object.entries(I)) {
        const Q = D[U], le = Q && typeof Q == "object" && !Array.isArray(Q) ? Q : {};
        N(le) || (L[U] = te);
      }
      return R(n.currentConfig, L, g.value);
    }
    async function z() {
      const I = o.value.trim();
      if (!I || r.value) return;
      r.value = !0;
      const S = ++f, D = x.value;
      s.value = "", d.value = !1;
      const L = await C8({
        workflowId: n.workflowId,
        nodeId: n.resetKey,
        intent: I,
        ...n.upstreamSchema ? { upstreamSchema: n.upstreamSchema } : {}
      });
      if (S === f) {
        if (D !== x.value) {
          r.value = !1, l.value = null, a.value = "", s.value = Xa;
          return;
        }
        if (r.value = !1, !S8(L)) {
          s.value = L.error, l.value = null, a.value = "";
          return;
        }
        L.configSchema && (c.value = L.configSchema), l.value = A(L.config), a.value = L.notes || "";
      }
    }
    function O() {
      l.value = null, a.value = "", s.value = "";
    }
    function J() {
      if (!l.value) return;
      u.value = { ...n.currentConfig };
      const I = { ...l.value };
      h = w(I), i("accept", I), l.value = null, a.value = "", d.value = !0;
    }
    function _() {
      if (!u.value) return;
      const I = { ...u.value };
      h = w(I), i("undo", I), u.value = null, d.value = !1;
    }
    return (I, S) => (b(), C("section", N8, [
      v("label", {
        class: "wf-config-assist__label",
        for: `wf-config-intent-${e.resetKey}`
      }, "Describe this step", 8, I8),
      v("div", M8, [
        V(p(Ul), {
          id: `wf-config-intent-${e.resetKey}`,
          modelValue: o.value,
          "onUpdate:modelValue": S[0] || (S[0] = (D) => o.value = D),
          class: "wf-textarea",
          rows: "2",
          placeholder: "Explain how this step should behave…",
          onKeydown: [
            nt(Re(z, ["meta", "prevent"]), ["enter"]),
            nt(Re(z, ["ctrl", "prevent"]), ["enter"])
          ]
        }, null, 8, ["id", "modelValue", "onKeydown"]),
        V(p(ye), {
          class: "wf-config-assist__draft",
          disabled: !o.value.trim() || r.value,
          loading: r.value,
          onClick: z
        }, {
          default: ae(() => [
            r.value ? Y("", !0) : (b(), ue(p(se), {
              key: 0,
              icon: "tabler:sparkles",
              "aria-hidden": "true"
            })),
            v("span", null, j(r.value ? "Drafting…" : "Draft with AI"), 1)
          ]),
          _: 1
        }, 8, ["disabled", "loading"])
      ]),
      s.value ? (b(), ue(p(Xe), {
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
      l.value ? (b(), C("div", T8, [
        v("div", O8, [
          S[1] || (S[1] = v("strong", null, "Review drafted settings", -1)),
          v("span", null, j(P.value.filter((D) => D.changed).length) + " changed", 1)
        ]),
        a.value ? (b(), C("p", A8, j(a.value), 1)) : Y("", !0),
        v("dl", R8, [
          (b(!0), C(de, null, Me(P.value, (D) => (b(), C("div", {
            key: D.key,
            class: _e({ "is-unchanged": !D.changed })
          }, [
            v("dt", null, j(D.label), 1),
            v("dd", null, [
              D.changed ? (b(), C("span", D8, j(y(D.before)), 1)) : Y("", !0),
              v("span", P8, j(y(D.after)), 1)
            ])
          ], 2))), 128))
        ]),
        v("div", L8, [
          V(p(ye), {
            class: "wf-config-assist__accept",
            onClick: J
          }, {
            default: ae(() => [...S[2] || (S[2] = [
              me("Accept", -1)
            ])]),
            _: 1
          }),
          V(p(ye), {
            severity: "secondary",
            text: "",
            onClick: O
          }, {
            default: ae(() => [...S[3] || (S[3] = [
              me("Cancel", -1)
            ])]),
            _: 1
          })
        ])
      ])) : d.value ? (b(), ue(p(Xe), {
        key: 2,
        class: "wf-config-assist__applied",
        severity: "success",
        closable: !1
      }, {
        default: ae(() => [
          S[5] || (S[5] = v("span", null, "Draft applied. You can edit every field below.", -1)),
          V(p(ye), {
            severity: "secondary",
            outlined: "",
            onClick: _
          }, {
            default: ae(() => [...S[4] || (S[4] = [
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
function B8(e) {
  const t = Array.isArray(e.type) ? e.type.find((n) => n !== "null") : e.type;
  return t === "string" || t === "number" || t === "integer" || t === "boolean" || t === "array" ? t === "integer" ? "number" : t : "unknown";
}
function wg(e, t = !1) {
  const n = [];
  function i(o, r = "", s = 0) {
    if (s > 10) return;
    const a = Qi(o), l = Qi(a.properties);
    for (const [c, u] of Object.entries(l)) {
      const d = Qi(u), f = r ? `${r}.${c}` : c, h = B8(d), w = typeof d.title == "string" && d.title.trim() ? d.title.trim() : c.replace(/_/g, " ");
      h === "array" ? t && n.push({ path: f, label: w, type: h }) : h === "unknown" && Object.keys(Qi(d.properties)).length ? i(d, f, s + 1) : t || n.push({ path: f, label: w, type: h });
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
function V8(e) {
  return `'${e.replace(/\\/g, "\\\\").replace(/'/g, "\\'")}'`;
}
function F8(e, t, n = "output") {
  const i = e.field.trim();
  if (!i) return "";
  const o = `${n}.${i}`;
  if (e.operator === "truthy") return `${o} == true`;
  if (e.operator === "falsy") return `${o} == false`;
  const r = { eq: "==", neq: "!=", gt: ">", gte: ">=", lt: "<", lte: "<=" }[e.operator];
  if (!r) return "";
  const s = e.value.trim();
  if (!s) return "";
  const a = t === "number" && Number.isFinite(Number(s)) ? String(Number(s)) : V8(s);
  return `${o} ${r} ${a}`;
}
function z8(e, t = "output") {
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
const H8 = ["aria-label"], U8 = {
  key: 0,
  class: "wf-predicate-row"
}, q8 = { key: 0 }, W8 = {
  key: 1,
  class: "wf-panel-hint wf-panel-hint--warn"
}, j8 = { class: "wf-predicate-advanced" }, Wf = /* @__PURE__ */ Ce({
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
    const c = W(() => o.value.find((m) => m.path === r.value.field)), u = W(() => qf(c.value?.type || "unknown")), d = W(() => r.value.operator !== "truthy" && r.value.operator !== "falsy"), f = W(() => c.value?.type === "number" ? "number" : "text"), h = W(() => {
      const m = Number(r.value.value);
      return r.value.value.trim() !== "" && Number.isFinite(m) ? m : null;
    });
    function w(m) {
      a.value = m || "";
      const M = z8(m || "", n.root);
      M && o.value.some((y) => y.path === M.field) ? (r.value = M, s.value = !0) : (r.value = { field: "", operator: "eq", value: "" }, s.value = !m);
    }
    Ne(() => [n.modelValue, n.root, n.schema], () => {
      if (l) {
        l = !1;
        return;
      }
      w(n.modelValue);
    }, { immediate: !0, deep: !0 });
    function k(m) {
      l = !0, a.value = m, i("update:modelValue", m);
    }
    function g() {
      const m = F8(r.value, c.value?.type || "unknown", n.root);
      k(m);
    }
    function E(m) {
      r.value.value = m == null ? "" : String(m), g();
    }
    function x(m) {
      r.value.field = m || "";
      const M = qf(c.value?.type || "unknown").map((y) => y.value);
      M.includes(r.value.operator) || (r.value.operator = M[0] || "eq"), r.value.value = "", g();
    }
    function $(m) {
      m && (r.value.operator = m, g());
    }
    return (m, M) => (b(), C("section", {
      class: _e(["wf-predicate", { "is-compact": e.compact }]),
      "aria-label": e.label
    }, [
      o.value.length ? (b(), C("div", U8, [
        v("label", null, [
          M[4] || (M[4] = v("span", null, "Field", -1)),
          V(p(zt), {
            "model-value": r.value.field || null,
            options: o.value,
            "option-label": "label",
            "option-value": "path",
            placeholder: "Choose a field…",
            "aria-label": "Condition field",
            "onUpdate:modelValue": x
          }, null, 8, ["model-value", "options"])
        ]),
        v("label", null, [
          M[5] || (M[5] = v("span", null, "Check", -1)),
          V(p(zt), {
            "model-value": r.value.operator,
            options: u.value,
            "option-label": "label",
            "option-value": "value",
            disabled: !r.value.field,
            "aria-label": "Condition operator",
            "onUpdate:modelValue": $
          }, null, 8, ["model-value", "options", "disabled"])
        ]),
        d.value ? (b(), C("label", q8, [
          M[6] || (M[6] = v("span", null, "Value", -1)),
          f.value === "number" ? (b(), ue(p(jo), {
            key: 0,
            "model-value": h.value,
            disabled: !r.value.field,
            "use-grouping": !1,
            "aria-label": "Condition value",
            placeholder: "Enter a value",
            "onUpdate:modelValue": E
          }, null, 8, ["model-value", "disabled"])) : (b(), ue(p(ct), {
            key: 1,
            modelValue: r.value.value,
            "onUpdate:modelValue": M[0] || (M[0] = (y) => r.value.value = y),
            disabled: !r.value.field,
            "aria-label": "Condition value",
            placeholder: "Enter a value",
            onChange: g
          }, null, 8, ["modelValue", "disabled"]))
        ])) : Y("", !0)
      ])) : (b(), C("p", W8, "Connect a step with declared output fields to build this visually.")),
      V(p(fb), {
        collapsed: s.value,
        "onUpdate:collapsed": M[3] || (M[3] = (y) => s.value = y),
        class: "wf-predicate-disclosure",
        header: "Advanced expression",
        toggleable: ""
      }, {
        default: ae(() => [
          v("div", j8, [
            V(p(ct), {
              modelValue: a.value,
              "onUpdate:modelValue": M[1] || (M[1] = (y) => a.value = y),
              class: "wf-input wf-mono",
              "aria-label": "Condition expression",
              placeholder: "output.status == 'ready'",
              onChange: M[2] || (M[2] = (y) => k(a.value.trim()))
            }, null, 8, ["modelValue"]),
            M[7] || (M[7] = v("p", { class: "wf-panel-hint" }, "Use expr-lang only when the visual controls cannot express the rule.", -1))
          ])
        ]),
        _: 1
      }, 8, ["collapsed"])
    ], 10, H8));
  }
}), G8 = { class: "wf-panel-hint" }, Y8 = { class: "wf-panel-hint" }, X8 = { class: "wf-panel-hint" }, K8 = { class: "wf-panel-hint" }, Z8 = { class: "wf-panel-hint" }, J8 = { class: "wf-panel-hint" }, Q8 = {
  key: 0,
  class: "wf-panel-hint wf-panel-hint--warn"
}, eL = /* @__PURE__ */ Ce({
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
      n.node?.kind === "branch" && (r.value = E8(o.value));
    }, { immediate: !0 });
    function s() {
      i("update-node", { config: x8(o.value, r.value) });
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
    function f(I) {
      const S = Number(I);
      u.value = Number.isFinite(S) ? S : 0, d();
    }
    function h(I) {
      c.value = I, d();
    }
    const w = G(""), k = G(8), g = G(!1), E = W(() => wg(n.upstreamSchema, !0)), x = [
      { label: "Stop — fail this step at the first failed item", value: !1 },
      { label: "Continue — attempt every item, collect each result or error", value: !0 }
    ];
    Ne(() => n.node?.id, () => {
      if (!Uo(n.node?.kind)) return;
      const I = YC(n.node?.kind, o.value);
      w.value = I.sourceKey, k.value = I.batchSize, g.value = I.continueOnError;
    }, { immediate: !0 });
    function $() {
      i("update-node", XC(o.value, {
        sourceKey: w.value,
        batchSize: k.value,
        continueOnError: g.value
      }));
    }
    function m(I) {
      w.value = I || "", $();
    }
    function M(I) {
      g.value = I, $();
    }
    function y(I) {
      const S = Number(I);
      k.value = Math.max(1, Math.round(Number.isFinite(S) ? S : 1)), $();
    }
    const P = G("wait_all"), N = G("object"), R = [
      { label: "Wait for all — every incoming path must finish first", value: "wait_all" },
      { label: "First wins — continue as soon as one path arrives", value: "first_wins" }
    ], A = [
      { label: "Object — merge each path’s output by key", value: "object" },
      { label: "Array — collect each path’s output as a list", value: "array" }
    ];
    Ne(() => n.node?.id, () => {
      si(n.node?.kind) && (P.value = HC(n.node?.kind, o.value), N.value = UC(o.value));
    }, { immediate: !0 });
    const z = W(
      () => P.value === "wait_all" && n.combineBranchConflict ? jC(n.combineBranchConflict) : ""
    );
    function O() {
      i("update-node", qC(o.value, P.value, N.value));
    }
    function J(I) {
      I && (P.value = I, O());
    }
    function _(I) {
      I && (N.value = I, O());
    }
    return (I, S) => e.node.kind === "branch" ? (b(), C(de, { key: 0 }, [
      S[1] || (S[1] = v("p", { class: "wf-panel-hint" }, [
        me("Set the condition, then connect "),
        v("strong", null, "True"),
        me(" and "),
        v("strong", null, "False"),
        me(" to the steps that should run. Exactly one path runs.")
      ], -1)),
      S[2] || (S[2] = v("div", { class: "wf-panel-label" }, "Condition", -1)),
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
      S[3] || (S[3] = v("div", {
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
    ], 64)) : e.node.kind === "cycle" ? (b(), C(de, { key: 1 }, [
      S[4] || (S[4] = v("p", { class: "wf-panel-hint" }, [
        me("Use it when one step needs to run more than once — retrying a bounded operation or working through repeated passes — until the condition below stops holding. Wire the repeated steps from the "),
        v("strong", null, "each pass"),
        me(" port; the "),
        v("strong", null, "when done"),
        me(" port continues after the loop.")
      ], -1)),
      S[5] || (S[5] = v("div", { class: "wf-panel-label" }, "Repeat while", -1)),
      V(Wf, {
        "model-value": c.value,
        schema: e.upstreamSchema,
        root: "input",
        label: "Repeat while",
        "onUpdate:modelValue": h
      }, null, 8, ["model-value", "schema"]),
      v("p", G8, j(p(m8)), 1),
      S[6] || (S[6] = v("div", { class: "wf-panel-label" }, "Max iterations", -1)),
      V(p(jo), {
        "model-value": u.value,
        min: 0,
        "use-grouping": !1,
        class: "wf-input",
        placeholder: "8",
        "aria-label": "Max iterations",
        "onUpdate:modelValue": f
      }, null, 8, ["model-value"]),
      v("p", Y8, j(p(y8)), 1)
    ], 64)) : p(Uo)(e.node.kind) ? (b(), C(de, { key: 2 }, [
      v("p", X8, j(p(w8)), 1),
      S[7] || (S[7] = v("div", { class: "wf-panel-label" }, "Items to iterate", -1)),
      E.value.length ? (b(), ue(p(zt), {
        key: 0,
        "model-value": w.value || null,
        options: E.value,
        "option-label": "label",
        "option-value": "path",
        class: "wf-input",
        placeholder: "Choose an array field…",
        "aria-label": "Items to iterate",
        "onUpdate:modelValue": m
      }, null, 8, ["model-value", "options"])) : (b(), ue(p(ct), {
        key: 1,
        modelValue: w.value,
        "onUpdate:modelValue": S[0] || (S[0] = (D) => w.value = D),
        class: "wf-input wf-mono",
        placeholder: "items",
        "aria-label": "Source array key",
        onChange: $
      }, null, 8, ["modelValue"])),
      S[8] || (S[8] = v("p", { class: "wf-panel-hint" }, "The upstream field holding the array to fan out over — one run of the body per item.", -1)),
      S[9] || (S[9] = v("div", { class: "wf-panel-label" }, "Batch size", -1)),
      V(p(jo), {
        "model-value": k.value,
        min: 1,
        "use-grouping": !1,
        class: "wf-input",
        "aria-label": "Batch size",
        "onUpdate:modelValue": y
      }, null, 8, ["model-value"]),
      v("p", K8, j(p(b8)), 1),
      S[10] || (S[10] = v("div", { class: "wf-panel-label" }, "If an item fails", -1)),
      V(p(zt), {
        "model-value": g.value,
        options: x,
        "option-label": "label",
        "option-value": "value",
        class: "wf-input",
        "aria-label": "If an item fails",
        "onUpdate:modelValue": M
      }, null, 8, ["model-value"]),
      v("p", Z8, j(g.value ? p(k8) : p(_8)), 1)
    ], 64)) : p(si)(e.node.kind) ? (b(), C(de, { key: 3 }, [
      S[11] || (S[11] = v("p", { class: "wf-panel-hint" }, "Use it to bring several paths back into one. Choose below whether it waits for every path to finish or continues on the first to arrive.", -1)),
      S[12] || (S[12] = v("div", { class: "wf-panel-label" }, "When to continue", -1)),
      V(p(zt), {
        "model-value": P.value,
        options: R,
        "option-label": "label",
        "option-value": "value",
        class: "wf-input",
        "aria-label": "When to continue",
        "onUpdate:modelValue": J
      }, null, 8, ["model-value"]),
      v("p", J8, j(P.value === "wait_all" ? "Waits for every incoming path to finish, then continues once. Use it when parallel work must all complete before the next step." : "Continues the moment the first path arrives, without waiting for the rest. Use it to bring Condition paths back together, where only one ever runs."), 1),
      z.value ? (b(), C("p", Q8, [
        V(p(se), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        me(" " + j(z.value), 1)
      ])) : Y("", !0),
      S[13] || (S[13] = v("div", { class: "wf-panel-label" }, "Combine as", -1)),
      V(p(zt), {
        "model-value": N.value,
        options: A,
        "option-label": "label",
        "option-value": "value",
        class: "wf-input",
        "aria-label": "Combine as",
        "onUpdate:modelValue": _
      }, null, 8, ["model-value"]),
      S[14] || (S[14] = v("p", { class: "wf-panel-hint" }, "How the arriving outputs are shaped before they continue.", -1))
    ], 64)) : Y("", !0);
  }
}), tL = { class: "fm-top" }, nL = {
  key: 0,
  class: "fm-note"
}, oL = {
  key: 1,
  class: "fm-err"
}, iL = {
  key: 2,
  class: "fm-armbar"
}, rL = {
  key: 3,
  class: "fm-contract-missing"
}, sL = {
  key: 4,
  class: "fm-empty fm-no-mapping"
}, aL = {
  key: 5,
  class: "fm-cols"
}, lL = {
  class: "fm-col fm-col--src",
  "aria-label": "Source fields"
}, uL = { class: "fm-col-hd" }, cL = { class: "fm-pills" }, dL = ["aria-expanded", "aria-label", "onClick"], fL = {
  key: 1,
  class: "fm-twist-sp",
  "aria-hidden": "true"
}, pL = ["title", "onClick", "onDragstart"], hL = { class: "fm-pill-name" }, vL = { class: "fm-pill-type" }, gL = {
  key: 0,
  class: "fm-empty"
}, mL = {
  class: "fm-col fm-col--tgt",
  "aria-label": "Target fields"
}, yL = { class: "fm-col-hd" }, wL = { class: "fm-raw" }, bL = ["value", "placeholder"], kL = {
  key: 1,
  class: "fm-rows"
}, _L = {
  key: 0,
  class: "fm-empty"
}, $L = ["data-test", "onDragover", "onDragleave", "onDrop"], EL = ["aria-label", "onClick"], xL = { class: "fm-row-name" }, SL = {
  key: 0,
  class: "fm-req"
}, CL = { class: "fm-row-type" }, NL = {
  key: 1,
  class: "fm-compat fm-compat--warn",
  title: "This field's type may not match the target"
}, IL = {
  key: 0,
  class: "fm-simple-row"
}, ML = ["value", "aria-label", "onChange"], TL = { value: "" }, OL = ["value"], AL = ["aria-label", "onClick"], RL = {
  key: 1,
  class: "fm-row-body"
}, DL = ["value", "aria-label", "onChange"], PL = {
  key: 0,
  value: "skip"
}, LL = ["onClick"], BL = ["value", "placeholder", "aria-label", "onInput"], VL = ["value", "placeholder", "aria-label", "onInput"], FL = ["aria-label", "onClick"], zL = {
  key: 2,
  class: "fm-empty"
}, HL = /* @__PURE__ */ Ce({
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
    const n = e, i = t, o = G([]), r = G(!1), s = G(""), a = G(null), l = G({}), c = G(null), u = G(!1), d = G(!1), f = W(() => n.sourceRoot || "output"), h = W(() => uv(n.sourceSchema, f.value)), w = W(() => NI(n.sourceSchema, f.value)), k = W(() => h.value.length ? h.value : w.value ? [w.value] : []), g = W(() => bi(n.targetSchema)), E = W(() => g.value.length > 0), x = W(() => !!a.value), $ = W(() => {
      const B = /* @__PURE__ */ new Map(), F = (T) => T.forEach((H) => {
        B.set(H.expr, H), H.children.length && F(H.children);
      });
      return F(k.value), B;
    }), m = W(() => {
      const B = [], F = (T) => {
        for (const H of T)
          B.push(H), H.expandable && l.value[H.path] && F(H.children);
      };
      return F(k.value), B;
    }), M = W(() => {
      const B = [], F = (T) => T.forEach((H) => {
        B.push(H), F(H.children);
      });
      return F(k.value), B;
    }), y = W(() => r.value ? s.value.trim() ? [] : g.value.filter((B) => B.required).map((B) => B.title || B.key) : vu(g.value, o.value)), P = W(() => r.value ? "" : TI(g.value, o.value)), N = W(() => vo(n.targetSchema)), R = W(() => N.value ? !E.value && !r.value ? "No mapping needed" : E.value ? P.value || (d.value ? "Required fields pass through unchanged" : "All required fields mapped") : "Custom mapping" : "Input fields unavailable"), A = W(() => !!P.value || !N.value), z = W(() => d.value ? "" : r.value ? s.value.trim() : bl(o.value));
    function O() {
      if (a.value = null, d.value = !1, !E.value) {
        s.value = mu(n.modelValue), r.value = s.value !== "", o.value = [];
        return;
      }
      const B = kl(n.targetSchema, n.modelValue), F = (n.modelValue || "").trim() ? [] : dv(n.sourceSchema, n.targetSchema, f.value), T = new Map(F.map((H) => [H.key, H]));
      o.value = B.rows.map((H) => T.get(H.key) || H), d.value = F.length > 0, s.value = B.raw, r.value = B.raw !== "";
    }
    Ne(() => n.resetKey, O, { immediate: !0 }), Ne(z, (B) => i("update:modelValue", B)), Ne(y, (B) => i("update:missing", B), { immediate: !0 });
    function J(B) {
      return o.value.find((F) => F.key === B) || { key: B, mode: "skip", value: "" };
    }
    function _(B) {
      return (B.mode === "expr" || B.mode === "static") && (B.value ?? "") !== "";
    }
    function I(B) {
      const F = J(B.key);
      if (F.mode !== "expr" || !F.value) return "neutral";
      const T = $.value.get(F.value.trim());
      return T ? OI(T.type, B.type) : "neutral";
    }
    function S(B) {
      a.value = a.value === B ? null : B;
    }
    function D(B) {
      l.value = { ...l.value, [B]: !l.value[B] };
    }
    function L(B, F) {
      d.value = !1, o.value = o.value.map((T) => T.key === B ? { ...T, mode: "expr", value: F } : T);
    }
    function U(B) {
      a.value && (L(B, a.value), a.value = null);
    }
    function te(B, F) {
      F ? L(B, F) : Z(B), a.value = null;
    }
    function Q(B, F) {
      d.value = !1, o.value = o.value.map((T) => T.key === B ? { ...T, mode: F } : T);
    }
    function le(B, F) {
      d.value = !1, o.value = o.value.map((T) => T.key === B ? { ...T, value: F } : T);
    }
    function Z(B) {
      d.value = !1;
      const F = g.value.find((T) => T.key === B);
      o.value = o.value.map((T) => T.key === B ? { key: B, mode: F?.required ? "static" : "skip", value: "", type: T.type } : T), a.value = null;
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
      const T = B.dataTransfer?.getData("text/plain") || a.value;
      T && (L(F, T), a.value = null), c.value = null;
    }
    function q() {
      d.value = !1, s.value = bl(o.value), r.value = !0, a.value = null;
    }
    function ce() {
      const B = kl(n.targetSchema, s.value);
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
        const F = `${f.value}.`;
        return B.value.startsWith(F) ? `From ${B.value.slice(F.length)}` : "Custom mapping";
      }
      return "Choose a field";
    }
    const xe = W(() => `{ field: ${f.value}.value }`);
    return (B, F) => (b(), C("div", {
      class: _e(["fm", { "fm--armed": x.value }]),
      onKeydown: Ae
    }, [
      v("div", tL, [
        v("span", {
          class: _e(["fm-status", A.value ? "fm-status--warn" : "fm-status--ok"])
        }, [
          V(p(se), {
            icon: A.value ? "tabler:alert-triangle" : "tabler:circle-check",
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          v("span", null, j(R.value), 1)
        ], 2),
        e.showAssist && N.value ? (b(), C("button", {
          key: 0,
          type: "button",
          class: "fm-ai",
          onClick: F[0] || (F[0] = (T) => e.assistPending ? i("cancel-assist") : i("assist"))
        }, [
          V(p(se), {
            icon: e.assistPending ? "tabler:x" : "tabler:wand",
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          v("span", null, j(e.assistPending ? "Cancel" : "Draft with AI"), 1)
        ])) : Y("", !0)
      ]),
      e.assistPending ? (b(), C("p", nL, "Drafting a field mapping…")) : e.assistError ? (b(), C("p", oL, [
        V(p(se), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        me(" " + j(e.assistError), 1)
      ])) : Y("", !0),
      x.value ? (b(), C("div", iL, [
        V(p(se), {
          icon: "tabler:pointer",
          "aria-hidden": "true"
        }),
        v("span", null, [
          F[2] || (F[2] = me("Mapping ", -1)),
          v("code", null, j(a.value), 1),
          F[3] || (F[3] = me(" — pick a target field, or press Esc.", -1))
        ])
      ])) : Y("", !0),
      e.simple && !N.value ? (b(), C("div", rL, [
        V(p(se), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        F[4] || (F[4] = v("span", null, "This step’s input fields didn’t load. Refresh the step before mapping it.", -1))
      ])) : !E.value && !r.value ? (b(), C("p", sL, " This step takes no input fields, so the connection passes through without a mapping. ")) : (b(), C("div", aL, [
        v("section", lL, [
          v("div", uL, j(e.sourceTitle || "From"), 1),
          v("div", cL, [
            (b(!0), C(de, null, Me(m.value, (T) => (b(), C("div", {
              key: T.expr,
              class: "fm-pill-row",
              style: Ge({ "--fm-depth": `${T.depth * 14}px` })
            }, [
              T.expandable ? (b(), C("button", {
                key: 0,
                type: "button",
                class: "fm-twist",
                "aria-expanded": !!l.value[T.path],
                "aria-label": `Expand ${T.name}`,
                onClick: (H) => D(T.path)
              }, [
                V(p(se), {
                  icon: l.value[T.path] ? "tabler:chevron-down" : "tabler:chevron-right",
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ], 8, dL)) : (b(), C("span", fL)),
              v("button", {
                type: "button",
                class: _e(["fm-pill", { "is-sel": a.value === T.expr }]),
                draggable: "true",
                title: T.description || T.expr,
                onClick: (H) => S(T.expr),
                onDragstart: (H) => ie(H, T.expr)
              }, [
                v("span", hL, j(T.name), 1),
                v("span", vL, j(T.type), 1)
              ], 42, pL)
            ], 4))), 128)),
            m.value.length ? Y("", !0) : (b(), C("p", gL, " No fields are available from the previous step yet. "))
          ])
        ]),
        v("section", mL, [
          v("div", yL, j(e.targetTitle || "To"), 1),
          r.value && (!e.simple || u.value) ? (b(), C(de, { key: 0 }, [
            v("label", wL, [
              F[5] || (F[5] = v("span", { class: "fm-raw-lbl" }, "Expression", -1)),
              v("textarea", {
                class: "fm-raw-input",
                value: s.value,
                rows: "4",
                spellcheck: "false",
                placeholder: xe.value,
                "aria-label": "Mapping expression",
                onInput: be
              }, null, 40, bL)
            ]),
            F[6] || (F[6] = v("p", { class: "fm-hint" }, "Build the complete input with one expression.", -1))
          ], 64)) : r.value ? (b(), C("p", zL, "A custom mapping is configured. Open Advanced mapping to inspect it.")) : (b(), C("div", kL, [
            g.value.length ? Y("", !0) : (b(), C("p", _L, "This target takes no input — nothing to map.")),
            (b(!0), C(de, null, Me(g.value, (T) => (b(), C("div", {
              key: T.key,
              class: _e(["fm-row", {
                "fm-row--needed": T.required && y.value.includes(T.title || T.key),
                "is-drop": c.value === T.key,
                "is-mapped": _(J(T.key))
              }]),
              "data-test": `fm-row-${T.key}`,
              onDragover: (H) => ne(H, T.key),
              onDragleave: (H) => ee(T.key),
              onDrop: (H) => X(H, T.key)
            }, [
              v("button", {
                type: "button",
                class: "fm-row-hd",
                "aria-label": x.value ? `Map ${a.value} into ${T.title}` : T.title,
                onClick: (H) => U(T.key)
              }, [
                v("span", xL, j(T.title), 1),
                T.required ? (b(), C("span", SL, "required")) : Y("", !0),
                v("span", CL, j(T.type || "any"), 1),
                I(T) === "mismatch" ? (b(), C("span", NL, "type?")) : Y("", !0),
                x.value ? (b(), ue(p(se), {
                  key: 2,
                  class: "fm-row-drop",
                  icon: "tabler:arrow-bar-to-down",
                  "aria-hidden": "true"
                })) : Y("", !0)
              ], 8, EL),
              e.simple && !u.value ? (b(), C("div", IL, [
                v("select", {
                  class: "fm-simple-value",
                  value: J(T.key).mode === "expr" ? J(T.key).value : "",
                  "aria-label": `Choose a source field for ${T.title}`,
                  onChange: (H) => te(T.key, H.target.value)
                }, [
                  v("option", TL, j(we(J(T.key))), 1),
                  (b(!0), C(de, null, Me(M.value, (H) => (b(), C("option", {
                    key: H.expr,
                    value: H.expr
                  }, j(H.name), 9, OL))), 128))
                ], 40, ML),
                _(J(T.key)) ? (b(), C("button", {
                  key: 0,
                  type: "button",
                  class: "fm-clear",
                  "aria-label": `Clear ${T.title}`,
                  title: "Clear",
                  onClick: (H) => Z(T.key)
                }, [
                  V(p(se), {
                    icon: "tabler:x",
                    "aria-hidden": "true"
                  })
                ], 8, AL)) : Y("", !0)
              ])) : (b(), C("div", RL, [
                v("select", {
                  class: "fm-mode",
                  value: J(T.key).mode,
                  "aria-label": `How to fill ${T.title}`,
                  onChange: (H) => Q(T.key, H.target.value)
                }, [
                  F[7] || (F[7] = v("option", { value: "expr" }, "Field / expression", -1)),
                  F[8] || (F[8] = v("option", { value: "static" }, "Fixed value", -1)),
                  T.required ? Y("", !0) : (b(), C("option", PL, "Leave empty"))
                ], 40, DL),
                J(T.key).mode === "skip" ? (b(), C("button", {
                  key: 0,
                  type: "button",
                  class: "fm-cell fm-cell--empty",
                  onClick: (H) => U(T.key)
                }, j(x.value ? "Drop it here" : "Left empty"), 9, LL)) : J(T.key).mode === "static" ? (b(), C("input", {
                  key: 1,
                  class: "fm-cell fm-input",
                  value: J(T.key).value,
                  placeholder: T.description || "value",
                  "aria-label": `${T.title} fixed value`,
                  onInput: (H) => le(T.key, H.target.value)
                }, null, 40, BL)) : (b(), C("input", {
                  key: 2,
                  class: "fm-cell fm-input fm-mono",
                  value: J(T.key).value,
                  placeholder: a.value || `${f.value}.field`,
                  "aria-label": `${T.title} expression`,
                  onInput: (H) => le(T.key, H.target.value)
                }, null, 40, VL)),
                _(J(T.key)) ? (b(), C("button", {
                  key: 3,
                  type: "button",
                  class: "fm-clear",
                  "aria-label": `Clear ${T.title}`,
                  title: "Clear",
                  onClick: (H) => Z(T.key)
                }, [
                  V(p(se), {
                    icon: "tabler:x",
                    "aria-hidden": "true"
                  })
                ], 8, FL)) : Y("", !0)
              ]))
            ], 42, $L))), 128))
          ]))
        ])
      ])),
      e.simple && (E.value || r.value) ? (b(), C("button", {
        key: 6,
        type: "button",
        class: "fm-linkbtn",
        onClick: F[1] || (F[1] = (T) => u.value = !u.value)
      }, j(u.value ? "Hide advanced mapping" : "Advanced mapping"), 1)) : E.value && !r.value ? (b(), C("button", {
        key: 7,
        type: "button",
        class: "fm-linkbtn",
        onClick: q
      }, " Write the whole expression myself ")) : E.value && r.value ? (b(), C("button", {
        key: 8,
        type: "button",
        class: "fm-linkbtn",
        onClick: ce
      }, " Back to fields ")) : Y("", !0),
      e.simple && u.value && E.value && !r.value ? (b(), C("button", {
        key: 9,
        type: "button",
        class: "fm-linkbtn",
        onClick: q
      }, " Edit the complete expression ")) : Y("", !0),
      e.simple && u.value && E.value && r.value ? (b(), C("button", {
        key: 10,
        type: "button",
        class: "fm-linkbtn",
        onClick: ce
      }, " Back to field mapping ")) : Y("", !0)
    ], 34));
  }
}), jr = "The assistant couldn’t generate a mapping.", bg = 11e4;
function kg(e) {
  if (gp(e) === 404) return "The mapping assistant isn’t available yet.";
  const t = e?.response?.data;
  return t ? Qn(t, e instanceof Error && e.message ? e.message : jr) : e instanceof Error && e.message ? e.message : jr;
}
async function UL(e, t, n, i, o = {}, r) {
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
    const { data: a } = await ho.post(`/api/v1/workflows/${encodeURIComponent(e)}/assist/edge`, s, { timeout: bg, signal: r });
    return a && a.success === !1 ? { error: Qn(a, jr) } : a && typeof a.transform == "string" ? { transform: a.transform } : { error: "The assistant returned no mapping." };
  } catch (s) {
    return { error: kg(s) };
  }
}
async function qL(e, t, n, i, o, r, s, a = {}, l) {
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
    const { data: u } = await ho.post(`/api/v1/workflows/${encodeURIComponent(e)}/assist/edge`, c, { timeout: bg, signal: l });
    return u && u.success === !1 ? { error: Qn(u, jr) } : u?.kind === "mapping" && typeof u.transform == "string" ? { kind: "mapping", transform: u.transform, summary: typeof u.summary == "string" ? u.summary : "" } : u?.kind === "condition" && typeof u.predicate == "string" ? { kind: "condition", predicate: u.predicate, summary: typeof u.summary == "string" ? u.summary : "" } : u?.kind === "failure_route" && typeof u.available == "boolean" && u.source_port === "failed" ? { kind: "failure_route", available: u.available, source_port: "failed", summary: typeof u.summary == "string" ? u.summary : "" } : u?.kind === "insert_node" && typeof u.block_id == "string" && typeof u.block_title == "string" ? { kind: "insert_node", block_id: u.block_id, block_title: u.block_title, summary: typeof u.summary == "string" ? u.summary : "" } : { error: "The assistant returned no usable connection preview." };
  } catch (c) {
    return { error: kg(c) };
  }
}
function WL(e) {
  return "transform" in e && typeof e.transform == "string";
}
function jL(e) {
  return "kind" in e;
}
const GL = { class: "wf-edge-route" }, YL = ["title"], XL = ["title"], KL = { class: "wf-panel-foot" }, ZL = /* @__PURE__ */ Ce({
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
    function u(w) {
      o.value = w, i("update-edge", { transform: w });
    }
    async function d(w) {
      try {
        const k = await Za(n.workflowId, 5);
        for (const g of k) {
          const E = await ql(n.workflowId, g.run_id, w), x = Zw(E);
          if (x != null) return x;
        }
      } catch {
      }
      return null;
    }
    async function f() {
      if (!n.edge) return;
      l();
      const w = new AbortController(), k = n.edge.id;
      a = w, r.value = { kind: "loading" };
      const g = await d(n.edge.source_id);
      if (w.signal.aborted || a !== w || n.edge.id !== k) return;
      const E = await UL(
        n.workflowId,
        { id: n.edge.id, source_id: n.edge.source_id, target_id: n.edge.target_id, transform: o.value },
        n.edgeUpstreamSchema,
        n.edgeDownstreamSchema,
        g != null ? { upstreamSample: g } : {},
        w.signal
      );
      w.signal.aborted || a !== w || n.edge.id !== k || (a = null, WL(E) ? (o.value = E.transform, i("update-edge", { transform: E.transform }), r.value = null, s.value++) : r.value = { kind: "error", message: E.error });
    }
    function h() {
      l();
    }
    return rt(l), (w, k) => (b(), C(de, null, [
      k[2] || (k[2] = v("div", { class: "wf-panel-hdr wf-panel-hdr--edge" }, [
        v("span", { class: "wf-panel-hdr-kind" }, "Connection")
      ], -1)),
      v("h3", GL, [
        v("span", {
          class: "wf-edge-route-name",
          title: e.sourceTitle || "Previous step"
        }, j(e.sourceTitle || "Previous step"), 9, YL),
        V(p(se), {
          icon: "tabler:arrow-right",
          "aria-hidden": "true"
        }),
        v("span", {
          class: "wf-edge-route-name",
          title: e.targetTitle || "Next step"
        }, j(e.targetTitle || "Next step"), 9, XL)
      ]),
      k[3] || (k[3] = v("p", { class: "wf-panel-how" }, "Choose what the next step receives. Matching fields are connected automatically.", -1)),
      k[4] || (k[4] = v("div", { class: "wf-panel-label" }, "Data", -1)),
      V(HL, {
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
        onAssist: f,
        onCancelAssist: h
      }, null, 8, ["source-schema", "target-schema", "source-title", "target-title", "model-value", "reset-key", "assist-pending", "assist-error"]),
      k[5] || (k[5] = v("p", { class: "wf-panel-hint" }, "Select a field on the left, then the field it should fill on the right. Matching names need no setup.", -1)),
      v("div", KL, [
        V(p(ye), {
          severity: "danger",
          onClick: k[0] || (k[0] = (g) => i("remove-edge"))
        }, {
          default: ae(() => [
            V(p(se), {
              icon: "tabler:trash",
              "aria-hidden": "true"
            }),
            k[1] || (k[1] = v("span", null, "Delete connection", -1))
          ]),
          _: 1
        })
      ])
    ], 64));
  }
}), JL = { class: "wf-panel-hdr wf-panel-hdr--note" }, QL = { class: "wf-panel-hdr-kind" }, e5 = { class: "wf-sr-only" }, t5 = { class: "wf-panel-foot" }, n5 = /* @__PURE__ */ Ce({
  __name: "NotePanel",
  props: {
    note: {}
  },
  emits: ["update-note", "remove-note"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = W(() => n.note?.kind === "frame"), r = [...fu], s = W({
      get: () => n.note?.color || "amber",
      set: (l) => i("update-note", { color: l })
    }), a = G("");
    return Ne(() => n.note?.id, () => {
      a.value = n.note?.text || "";
    }, { immediate: !0 }), (l, c) => (b(), C(de, null, [
      v("div", JL, [
        v("span", QL, j(o.value ? "Frame" : "Note"), 1)
      ]),
      V(p(yr), {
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
            class: _e(["wf-note-color-dot", p(pu)(u.key).replace("wf-note--", "wf-swatch--")]),
            "aria-hidden": "true"
          }, null, 2),
          v("span", e5, j(u.key), 1)
        ]),
        _: 1
      }, 8, ["modelValue", "aria-label"]),
      o.value ? (b(), C(de, { key: 0 }, [
        c[7] || (c[7] = v("div", { class: "wf-panel-label" }, "Title", -1)),
        V(p(ct), {
          modelValue: a.value,
          "onUpdate:modelValue": c[1] || (c[1] = (u) => a.value = u),
          class: "wf-input",
          placeholder: "Frame title",
          "aria-label": "Frame title",
          onChange: c[2] || (c[2] = (u) => i("update-note", { text: a.value })),
          onKeydown: c[3] || (c[3] = nt((u) => i("update-note", { text: a.value }), ["enter"]))
        }, null, 8, ["modelValue"]),
        c[8] || (c[8] = v("p", { class: "wf-panel-hint" }, "A colored background region — drag steps onto it to group them, and resize it from its corners.", -1))
      ], 64)) : (b(), C(de, { key: 1 }, [
        V(p(Ul), {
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
      v("div", t5, [
        V(p(ye), {
          severity: "danger",
          onClick: c[6] || (c[6] = (u) => i("remove-note"))
        }, {
          default: ae(() => [
            V(p(se), {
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
function o5(e) {
  const t = Fw(e), n = t?.properties;
  if (!n || typeof n != "object") return;
  const i = new Set(Array.isArray(t.required) ? t.required.map(String) : []), o = {};
  for (const [r, s] of Object.entries(n)) {
    const a = s && typeof s == "object" ? { ...s } : {};
    i.has(r) && (a.required = !0), o[r] = a;
  }
  return Object.keys(o).length ? o : void 0;
}
function i5(e) {
  const t = o5(e);
  return t ? { config_schema: t } : null;
}
const r5 = { class: "wf-panel" }, s5 = { class: "wf-panel-hdr-kind" }, a5 = { class: "wf-panel-how" }, l5 = ["aria-selected", "tabindex"], u5 = ["aria-selected", "tabindex"], c5 = ["aria-selected", "tabindex"], d5 = {
  key: 0,
  class: "wf-ins-tab-dot",
  title: "Sample output pinned locally",
  "aria-hidden": "true"
}, f5 = ["aria-selected", "tabindex"], p5 = {
  class: "wf-ins-pane",
  role: "tabpanel",
  "aria-label": "Settings"
}, h5 = { class: "wf-boundary-tag" }, v5 = { class: "wf-panel-hint" }, g5 = {
  key: 0,
  class: "wf-panel-hint"
}, m5 = {
  key: 1,
  class: "wf-mod-panel"
}, y5 = { class: "wf-mod-panel-bar" }, w5 = { class: "wf-mod-panel-title" }, b5 = {
  key: 0,
  class: "wf-mod-panel-pill"
}, k5 = { class: "wf-mod-panel-inner" }, _5 = { class: "wf-panel-label" }, $5 = {
  key: 0,
  class: "wf-panel-hint"
}, E5 = {
  key: 0,
  class: "wf-panel-label"
}, x5 = {
  key: 1,
  class: "wf-panel-hint"
}, S5 = { class: "wf-panel-hint" }, C5 = {
  key: 4,
  class: "wf-ins-card"
}, N5 = ["onClick"], I5 = {
  class: "wf-ins-pane",
  role: "tabpanel",
  "aria-label": "Input"
}, M5 = { class: "wf-ins-card" }, T5 = { class: "wf-ins-card-title" }, O5 = {
  key: 0,
  class: "wf-ins-card-meta"
}, A5 = {
  key: 1,
  class: "wf-panel-hint"
}, R5 = { class: "wf-ins-card" }, D5 = {
  key: 1,
  class: "wf-panel-hint"
}, P5 = {
  class: "wf-ins-pane",
  role: "tabpanel",
  "aria-label": "Output"
}, L5 = { class: "wf-pin-bar" }, B5 = { class: "wf-pin-bar-txt" }, V5 = {
  key: 0,
  class: "wf-ins-card"
}, F5 = {
  key: 0,
  class: "wf-pin-err"
}, z5 = { class: "wf-pin-actions" }, H5 = { class: "wf-ins-card" }, U5 = { class: "wf-ins-card-title" }, q5 = {
  key: 1,
  class: "wf-panel-hint"
}, W5 = {
  key: 1,
  class: "wf-ins-card"
}, j5 = { class: "wf-ins-card" }, G5 = {
  class: "wf-ins-pane",
  role: "tabpanel",
  "aria-label": "Retries"
}, Y5 = {
  key: 1,
  class: "wf-ins-card"
}, X5 = { class: "wf-ins-card" }, K5 = { class: "wf-ins-kv" }, Z5 = {
  key: 0,
  class: "is-ok"
}, J5 = {
  key: 1,
  class: "is-warn"
}, Q5 = {
  key: 0,
  class: "wf-panel-foot"
}, e6 = { class: "wf-panel-hint wf-panel-pinned-note" }, t6 = {
  key: 1,
  class: "wf-panel-foot"
}, n6 = "wc-schema-form", jf = /* @__PURE__ */ Ce({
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
    function u(T, H) {
      const K = o.indexOf(H);
      if (K < 0) return;
      let pe = -1;
      if (T.key === "ArrowRight" ? pe = (K + 1) % o.length : T.key === "ArrowLeft" ? pe = (K - 1 + o.length) % o.length : T.key === "Home" ? pe = 0 : T.key === "End" && (pe = o.length - 1), pe < 0) return;
      T.preventDefault(), r.value = o[pe], s.value?.querySelectorAll('[role="tab"]')?.[pe]?.focus();
    }
    Ne(() => n.node?.id, () => {
      r.value = "settings", a.value = !1, c.value = "";
    });
    const d = W(() => n.node ? qo(n.node.kind, n.node.ref) : null), f = G({});
    Ne(() => [n.node?.id, n.node?.config], () => {
      f.value = { ...n.node?.config };
    }, { immediate: !0, flush: "sync" });
    function h(T) {
      f.value = T, i("update-node", { config: T });
    }
    const w = W(() => n.node?.kind === "block" && !!n.node.ref), k = W(() => n.node?.ref ? Rs[n.node.ref]?.execution : void 0), g = W(() => w.value && ["function", "tool"].includes(k.value?.kind || "")), E = W(() => w.value && Cw(n.node?.ref)), x = W(() => {
      const T = n.node?.ref || "";
      if (!T) return "";
      const H = T.split(":")[0] || "", K = H.split("."), pe = K[K.length - 1] || H;
      return pe ? `${pe.charAt(0).toUpperCase()}${pe.slice(1)} module` : "";
    }), $ = W(() => !n.node || !w.value ? null : i5(nc(n.node.ref))), m = W(() => n.node?.ref === "kickside.inbox:block.review" && $.value?.config_schema.assignee?.readOnly === !0), M = W(() => m.value && typeof f.value.assignee == "string" && f.value.assignee !== ""), y = W(() => {
      const T = $.value;
      if (!T || !m.value) return T;
      const H = { ...T.config_schema };
      return delete H.assignee, { config_schema: H };
    });
    function P() {
      if (!M.value) return;
      const T = { ...f.value };
      delete T.assignee, h(T);
    }
    const N = W(() => n.node && w.value ? Nw(n.node.ref) : void 0), R = W(() => zw(y.value, "workflow-extension-node")), A = W(() => Hw(y.value, "workflow-extension-node")), z = W(() => {
      const T = A.value && typeof A.value == "object" ? A.value.properties : null;
      return T && typeof T == "object" && !Array.isArray(T) ? Object.keys(T) : [];
    }), O = W(() => Object.fromEntries(
      z.value.filter((T) => f.value[T] !== void 0).map((T) => [T, f.value[T]])
    )), J = W(() => !!n.node && hi(n.node.kind)), _ = W(() => !!n.node && (J.value || n.node.pinned === !0 || !!n.node.boundary)), I = W(() => n.node && J.value ? Iw[n.node.kind] : ""), S = W(() => {
      const T = f.value[I.value];
      return T && typeof T == "object" && !Array.isArray(T) ? T : { type: "object", properties: {} };
    }), D = W(() => n.node?.kind === "start" ? "Expected input" : n.node?.kind === "finish" ? "Result" : "Error details");
    function L(T) {
      I.value && h({ ...f.value, [I.value]: T });
    }
    function U(T) {
      !n.node || !T || typeof T != "object" || Array.isArray(T) || h({ ...f.value, ...T });
    }
    function te(T) {
      if (!R.value || !T || typeof T != "object" || Array.isArray(T)) return;
      const H = R.value.key;
      H in T && h({ ...f.value, [H]: T[H] });
    }
    function Q(T) {
      if (!n.node) return;
      const H = { ...f.value };
      for (const K of z.value) delete H[K];
      Object.assign(H, T), h(H);
    }
    const le = W(() => {
      const T = f.value.flow_ref;
      return T && typeof T == "object" && !Array.isArray(T) ? String(T.id || n.node?.ref || "") : String(n.node?.ref || "");
    });
    function Z(T) {
      n.node && i("update-node", {
        title: T.title,
        config: {
          flow_ref: {
            kind: "flow",
            id: T.id,
            version: T.published_version
          }
        }
      });
    }
    const ie = W(() => {
      const T = n.node?.kind;
      return T === "branch" || T === "cycle" || Uo(T) || si(T);
    }), ne = G("");
    Ne(() => n.node?.id, () => {
      ne.value = tt(n.node?.title, n.node?.ref);
    }, { immediate: !0 });
    function ee() {
      const T = ne.value.trim();
      n.node && T && T !== n.node.title && i("update-node", { title: T });
    }
    function X(T) {
      if (!T || typeof T != "object" || Array.isArray(T)) return [];
      const H = T.properties;
      return !H || typeof H != "object" || Array.isArray(H) ? [] : Object.entries(H).map(([K, pe]) => {
        const $e = pe && typeof pe == "object" && !Array.isArray(pe) ? String(pe.type || "any") : "any";
        return { key: K, type: $e };
      });
    }
    const q = W(() => X(n.nodeUpstreamSchema)), ce = W(() => {
      if (!n.node) return [];
      const T = n.node.output_schema ?? (n.node.ref ? Rs[n.node.ref]?.output_schema : void 0) ?? n.node.child_interface?.output_schema;
      return X(T);
    }), be = W(() => {
      if (!n.node) return [];
      const T = n.node.error_schema ?? (n.node.ref ? Rs[n.node.ref]?.error_schema : void 0) ?? dp;
      return X(T);
    }), Ae = W(() => n.latestRunInput ?? n.upstreamPinnedOutput ?? null), we = W(() => n.hasPinnedOutput ? n.pinnedOutput : n.latestRunOutput ?? null), xe = W(() => (n.nodeOutEdges || []).find((T) => T.portId === "failed" || T.tone === "err") || null);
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
      const T = {};
      for (const H of ce.value)
        T[H.key] = H.type === "number" || H.type === "integer" ? 0 : H.type === "boolean" ? !0 : H.type === "array" ? [] : H.type === "object" ? {} : "";
      l.value = JSON.stringify(Object.keys(T).length ? T : { ok: !0 }, null, 2), c.value = "", a.value = !0;
    }
    function F() {
      if (n.node)
        try {
          const T = JSON.parse(l.value);
          c.value = "", a.value = !1, i("toggle-pin", n.node.id, T);
        } catch {
          c.value = "Enter valid JSON to pin test output.";
        }
    }
    return (T, H) => (b(), C("aside", r5, [
      V(p(ye), {
        class: "wf-panel-close",
        text: "",
        rounded: "",
        severity: "secondary",
        title: "Close",
        "aria-label": "Close inspector",
        onClick: H[0] || (H[0] = (K) => i("close"))
      }, {
        default: ae(() => [
          V(p(se), {
            icon: "tabler:x",
            "aria-hidden": "true"
          })
        ]),
        _: 1
      }),
      e.node && d.value ? (b(), C(de, { key: 0 }, [
        v("div", {
          class: _e(["wf-panel-hdr", p(up)(d.value.hueVar)])
        }, [
          H[19] || (H[19] = v("span", { class: "wf-panel-hdr-dot" }, null, -1)),
          v("span", s5, j(d.value.label), 1)
        ], 2),
        V(p(ct), {
          modelValue: ne.value,
          "onUpdate:modelValue": H[1] || (H[1] = (K) => ne.value = K),
          class: "wf-panel-title-input",
          "aria-label": "Step title",
          onChange: ee,
          onKeydown: nt(ee, ["enter"])
        }, null, 8, ["modelValue"]),
        v("p", a5, j(d.value.blurb), 1),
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
          }, "Settings", 42, l5),
          v("button", {
            type: "button",
            role: "tab",
            class: _e(["wf-ins-tab", r.value === "input" && "is-active"]),
            "aria-selected": r.value === "input",
            tabindex: r.value === "input" ? 0 : -1,
            onClick: H[4] || (H[4] = (K) => r.value = "input"),
            onKeydown: H[5] || (H[5] = (K) => u(K, "input"))
          }, "Input", 42, u5),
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
            e.hasPinnedOutput ? (b(), C("span", d5)) : Y("", !0)
          ], 42, c5),
          v("button", {
            type: "button",
            role: "tab",
            class: _e(["wf-ins-tab", r.value === "retries" && "is-active"]),
            "aria-selected": r.value === "retries",
            tabindex: r.value === "retries" ? 0 : -1,
            onClick: H[8] || (H[8] = (K) => r.value = "retries"),
            onKeydown: H[9] || (H[9] = (K) => u(K, "retries"))
          }, "Retries", 42, f5)
        ], 512),
        Vt(v("div", p5, [
          J.value ? (b(), C(de, { key: 0 }, [
            v("div", h5, [
              V(p(se), {
                icon: "tabler:lock",
                "aria-hidden": "true"
              }),
              H[21] || (H[21] = v("span", null, "Workflow boundary · can’t be removed", -1))
            ]),
            V(Wl, {
              mode: "schema",
              "model-value": S.value,
              "reset-key": e.node.id,
              surface: `workflow.boundary.${e.node.kind}`,
              label: D.value,
              onChange: L
            }, null, 8, ["model-value", "reset-key", "surface", "label"]),
            v("p", v5, j(e.node.kind === "start" ? "Describe what someone provides when this Workflow starts." : e.node.kind === "finish" ? "Describe what a successful run returns." : "Describe what a failed run returns."), 1)
          ], 64)) : Y("", !0),
          w.value ? (b(), C(de, { key: 1 }, [
            m.value ? (b(), C(de, { key: 0 }, [
              H[23] || (H[23] = v("p", { class: "wf-panel-hint" }, "Review goes to the person running this Flow.", -1)),
              M.value ? (b(), C("p", g5, "This step has a saved assignee from an earlier version.")) : Y("", !0),
              M.value ? (b(), ue(p(ye), {
                key: 1,
                severity: "secondary",
                text: "",
                onClick: P
              }, {
                default: ae(() => [...H[22] || (H[22] = [
                  me("Use Flow runner", -1)
                ])]),
                _: 1
              })) : Y("", !0)
            ], 64)) : Y("", !0),
            N.value ? (b(), C("div", m5, [
              v("div", y5, [
                v("span", w5, j(d.value.label) + " Configuration", 1),
                x.value ? (b(), C("span", b5, j(x.value), 1)) : Y("", !0)
              ]),
              v("div", k5, [
                V(nr, {
                  tag: N.value,
                  schema: p(nc)(e.node.ref),
                  config: f.value,
                  onChange: U
                }, null, 8, ["tag", "schema", "config"])
              ])
            ])) : R.value ? (b(), C(de, { key: 2 }, [
              v("div", _5, j(E.value ? "Fixed input overrides" : R.value.title || "Configuration"), 1),
              E.value ? (b(), C("p", $5, " Optional fixed values override matching inputs from the connection. Leave them empty to use incoming data. ")) : Y("", !0),
              V(nr, {
                tag: R.value.tag,
                schema: R.value.schema,
                config: f.value,
                attrs: { value: f.value },
                onChange: te
              }, null, 8, ["tag", "schema", "config", "attrs"])
            ], 64)) : Y("", !0),
            !N.value && A.value ? (b(), C(de, { key: 3 }, [
              R.value ? Y("", !0) : (b(), C("div", E5, j(E.value ? "Fixed input overrides" : "Configuration"), 1)),
              E.value && !R.value ? (b(), C("p", x5, " Optional fixed values override matching inputs from the connection. Leave them empty to use incoming data. ")) : Y("", !0),
              V(yg, {
                "workflow-id": e.workflowId,
                "reset-key": e.node.id,
                "config-schema": A.value,
                "current-config": O.value,
                "upstream-schema": e.nodeUpstreamSchema,
                onAccept: Q,
                onUndo: Q
              }, null, 8, ["workflow-id", "reset-key", "config-schema", "current-config", "upstream-schema"]),
              V(nr, {
                tag: n6,
                schema: A.value,
                config: f.value,
                onChange: U
              }, null, 8, ["schema", "config"])
            ], 64)) : Y("", !0)
          ], 64)) : Y("", !0),
          p(cp)(e.node.kind) ? (b(), C(de, { key: 2 }, [
            H[24] || (H[24] = v("div", { class: "wf-panel-label" }, "Workflow", -1)),
            V(e8, {
              "workflow-id": n.workflowId,
              "selected-id": le.value,
              "upstream-schema": n.nodeUpstreamSchema,
              onSelect: Z
            }, null, 8, ["workflow-id", "selected-id", "upstream-schema"]),
            v("p", S5, j(p($8)), 1)
          ], 64)) : Y("", !0),
          ie.value ? (b(), ue(eL, {
            key: 3,
            "workflow-id": e.workflowId,
            node: e.node,
            "upstream-schema": e.nodeUpstreamSchema,
            "combine-branch-conflict": e.combineBranchConflict,
            onUpdateNode: H[10] || (H[10] = (K) => i("update-node", K))
          }, null, 8, ["workflow-id", "node", "upstream-schema", "combine-branch-conflict"])) : Y("", !0),
          e.nodeOutEdges && e.nodeOutEdges.length ? (b(), C("div", C5, [
            H[25] || (H[25] = v("div", { class: "wf-ins-card-title" }, "Connected Ports", -1)),
            (b(!0), C(de, null, Me(e.nodeOutEdges, (K) => (b(), C("button", {
              key: K.edgeId,
              type: "button",
              class: "wf-ins-kv wf-ins-kv--btn",
              onClick: (pe) => i("select-edge", K.edgeId)
            }, [
              v("span", null, j(K.portLabel), 1),
              v("code", {
                class: _e(K.tone === "err" && "is-err")
              }, "→ " + j(K.targetTitle), 3)
            ], 8, N5))), 128))
          ])) : Y("", !0)
        ], 512), [
          [Io, r.value === "settings"]
        ]),
        Vt(v("div", I5, [
          v("div", M5, [
            v("div", T5, [
              H[26] || (H[26] = v("span", null, "Upstream Input Payload", -1)),
              e.upstreamSourceTitle ? (b(), C("span", O5, j(e.upstreamSourceTitle), 1)) : Y("", !0)
            ]),
            Ae.value != null ? (b(), ue(dc, {
              key: 0,
              text: p(cc)(Ae.value)
            }, null, 8, ["text"])) : (b(), C("p", A5, "Run this workflow or pin an upstream step’s sample output to preview incoming data here."))
          ]),
          v("div", R5, [
            H[27] || (H[27] = v("div", { class: "wf-ins-card-title" }, "Expected Upstream Fields", -1)),
            q.value.length ? (b(!0), C(de, { key: 0 }, Me(q.value, (K) => (b(), C("div", {
              key: K.key,
              class: "wf-ins-kv"
            }, [
              v("span", null, j(K.key), 1),
              v("code", null, j(K.type), 1)
            ]))), 128)) : (b(), C("p", D5, "No typed upstream fields declared yet."))
          ])
        ], 512), [
          [Io, r.value === "input"]
        ]),
        Vt(v("div", P5, [
          v("div", L5, [
            v("div", B5, [
              v("strong", null, j(e.hasPinnedOutput ? "Test output pinned" : "Pin test output"), 1),
              v("small", null, j(e.hasPinnedOutput ? "Saved locally for inspecting this step and downstream Input tabs while editing. Test runs still execute every step." : "Save a local sample output to inspect here and in downstream Input tabs while editing."), 1)
            ]),
            v("button", {
              type: "button",
              class: _e(["wf-pin-btn", e.hasPinnedOutput && "is-pinned"]),
              onClick: B
            }, [
              V(p(se), {
                icon: e.hasPinnedOutput ? "tabler:pin-filled" : "tabler:pin",
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              v("span", null, j(e.hasPinnedOutput ? "Pinned" : "Pin data"), 1)
            ], 2)
          ]),
          a.value ? (b(), C("div", V5, [
            H[30] || (H[30] = v("div", { class: "wf-ins-card-title" }, "Pin JSON Snapshot", -1)),
            Vt(v("textarea", {
              "onUpdate:modelValue": H[11] || (H[11] = (K) => l.value = K),
              class: "wf-pin-textarea wf-mono",
              rows: "6",
              "aria-label": "Pinned test output JSON"
            }, null, 512), [
              [hr, l.value]
            ]),
            c.value ? (b(), C("p", F5, j(c.value), 1)) : Y("", !0),
            v("div", z5, [
              V(p(ye), {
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
              V(p(ye), {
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
          v("div", H5, [
            v("div", U5, [
              v("span", null, j(e.hasPinnedOutput ? "Pinned Output Snapshot" : "Last Run Output"), 1)
            ]),
            we.value != null ? (b(), ue(dc, {
              key: 0,
              text: p(cc)(we.value)
            }, null, 8, ["text"])) : (b(), C("p", q5, "No output recorded yet. Run the workflow or click Pin data to seed a test snapshot."))
          ]),
          ce.value.length ? (b(), C("div", W5, [
            H[31] || (H[31] = v("div", { class: "wf-ins-card-title" }, "Output Schema", -1)),
            (b(!0), C(de, null, Me(ce.value, (K) => (b(), C("div", {
              key: K.key,
              class: "wf-ins-kv"
            }, [
              v("span", null, j(K.key), 1),
              v("code", null, j(K.type), 1)
            ]))), 128))
          ])) : Y("", !0),
          v("div", j5, [
            H[32] || (H[32] = v("div", { class: "wf-ins-card-title" }, "Error Payload Schema", -1)),
            (b(!0), C(de, null, Me(be.value, (K) => (b(), C("div", {
              key: K.key,
              class: "wf-ins-kv"
            }, [
              v("span", null, j(K.key), 1),
              v("code", null, j(K.type), 1)
            ]))), 128))
          ])
        ], 512), [
          [Io, r.value === "output"]
        ]),
        Vt(v("div", G5, [
          e.node && g.value && k.value ? (b(), ue(g8, {
            key: e.node.id,
            node: e.node,
            execution: k.value,
            onUpdateNode: H[13] || (H[13] = (K) => i("update-node", K))
          }, null, 8, ["node", "execution"])) : (b(), C("div", Y5, [...H[33] || (H[33] = [
            v("div", { class: "wf-ins-card-title" }, "Retry Policy", -1),
            v("p", { class: "wf-panel-hint" }, "This step executes without configurable retry overrides.", -1)
          ])])),
          v("div", X5, [
            H[35] || (H[35] = v("div", { class: "wf-ins-card-title" }, "Failure Routing", -1)),
            v("div", K5, [
              H[34] || (H[34] = v("span", null, "On Failed", -1)),
              xe.value ? (b(), C("code", Z5, "→ " + j(xe.value.targetTitle), 1)) : (b(), C("code", J5, "Unwired"))
            ])
          ])
        ], 512), [
          [Io, r.value === "retries"]
        ]),
        _.value ? (b(), C("div", Q5, [
          v("p", e6, [
            V(p(se), {
              icon: "tabler:lock",
              "aria-hidden": "true"
            }),
            H[36] || (H[36] = v("span", null, "This step is required and can’t be deleted.", -1))
          ])
        ])) : (b(), C("div", t6, [
          V(p(ye), {
            severity: "danger",
            outlined: "",
            onClick: H[14] || (H[14] = (K) => i("remove-node"))
          }, {
            default: ae(() => [
              V(p(se), {
                icon: "tabler:trash",
                "aria-hidden": "true"
              }),
              H[37] || (H[37] = v("span", null, "Delete step", -1))
            ]),
            _: 1
          })
        ]))
      ], 64)) : e.edge ? (b(), ue(ZL, {
        key: 1,
        "workflow-id": n.workflowId,
        edge: e.edge,
        "edge-upstream-schema": e.edgeUpstreamSchema,
        "edge-downstream-schema": e.edgeDownstreamSchema,
        "source-title": e.edgeSourceTitle,
        "target-title": e.edgeTargetTitle,
        onUpdateEdge: H[15] || (H[15] = (K) => i("update-edge", K)),
        onRemoveEdge: H[16] || (H[16] = (K) => i("remove-edge"))
      }, null, 8, ["workflow-id", "edge", "edge-upstream-schema", "edge-downstream-schema", "source-title", "target-title"])) : e.note ? (b(), ue(n5, {
        key: 2,
        note: e.note,
        onUpdateNote: H[17] || (H[17] = (K) => i("update-note", K)),
        onRemoveNote: H[18] || (H[18] = (K) => i("remove-note"))
      }, null, 8, ["note"])) : Y("", !0)
    ]));
  }
}), o6 = {
  key: 0,
  class: "wf-sim-field"
}, i6 = {
  key: 1,
  class: "wf-sim-note"
}, r6 = /* @__PURE__ */ Ce({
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
    return (o, r) => (b(), ue(p(Ut), {
      visible: !0,
      modal: "",
      "dismissable-mask": "",
      header: "Run with input",
      class: "wf-sim-pop",
      "onUpdate:visible": i
    }, {
      footer: ae(() => [
        V(p(ye), {
          label: "Cancel",
          severity: "secondary",
          outlined: "",
          onClick: r[2] || (r[2] = (s) => n("close"))
        }),
        V(p(ye), {
          disabled: !e.canRun,
          onClick: r[3] || (r[3] = (s) => n("run"))
        }, {
          default: ae(() => [
            V(p(se), {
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
        e.hasFields ? (b(), C("div", o6, [
          r[4] || (r[4] = v("span", { class: "wf-sim-label" }, "Input", -1)),
          V(Wl, {
            mode: "value",
            schema: e.schema,
            "model-value": e.modelValue,
            "reset-key": e.resetKey,
            rows: 7,
            placeholder: '{ "key": "value" }',
            "onUpdate:modelValue": r[0] || (r[0] = (s) => n("update:modelValue", s)),
            onValid: r[1] || (r[1] = (s) => n("valid", s))
          }, null, 8, ["schema", "model-value", "reset-key"])
        ])) : (b(), C("p", i6, "This Workflow needs no input.")),
        e.valid ? Y("", !0) : (b(), ue(p(Xe), {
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
        e.errorMessage ? (b(), ue(p(Xe), {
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
const Gf = "Mapped automatically", Ka = "Mapped automatically — view", s6 = "Click to open the full mapper.";
function a6(e) {
  return `Mapped ${e} field${e === 1 ? "" : "s"} by name and type.`;
}
const l6 = "What should flow here?", Yf = "e.g. use the first search result’s link", u6 = "Describe what should happen — mapping, branching and failure routes are previewed before anything changes.", c6 = "Draft", d6 = "Drafting from your description — this can take up to a minute.", f6 = "Here’s the mapping I drafted", p6 = "Apply", Xf = "Open mapper", Kf = "Redraft", Zf = "Dismiss", Jf = "I couldn’t draft that connection — edit your description and try again, or open the mapper to continue by hand.", h6 = "The connection stays — it needs a mapping before this Workflow can run.", v6 = { class: "wf-intent-hd" }, g6 = {
  key: 0,
  class: "wf-intent-needs"
}, m6 = {
  key: 1,
  class: "wf-intent-note"
}, y6 = {
  key: 2,
  class: "wf-intent-help"
}, w6 = { class: "wf-intent-foot" }, b6 = { class: "wf-intent-hd" }, k6 = {
  key: 0,
  class: "wf-intent-summary"
}, _6 = {
  key: 1,
  class: "wf-intent-rows"
}, $6 = { class: "wf-intent-src" }, E6 = { class: "wf-intent-tgt" }, x6 = {
  key: 1,
  class: "wf-intent-raw"
}, S6 = {
  key: 2,
  class: "wf-intent-topology"
}, C6 = { class: "wf-intent-step" }, N6 = { class: "wf-intent-raw" }, I6 = {
  key: 3,
  class: "wf-intent-topology"
}, M6 = {
  key: 4,
  class: "wf-intent-topology"
}, T6 = { class: "wf-intent-step" }, O6 = { class: "wf-intent-foot" }, A6 = { class: "wf-intent-hd wf-intent-hd--err" }, R6 = { class: "wf-intent-help" }, D6 = { class: "wf-intent-foot" }, P6 = /* @__PURE__ */ Ce({
  __name: "EdgeIntentPopover",
  props: {
    workflowId: {},
    edge: {},
    availableSteps: {}
  },
  emits: ["accept", "suggest-node", "open-mapper", "dismiss", "measure"],
  setup(e, { emit: t }) {
    const n = e, i = t, { overlayEl: o } = _g((M) => i("measure", M)), r = G("intent"), s = G(""), a = G(null), l = G(""), c = G(null);
    let u = null;
    function d() {
      const M = c.value?.$el;
      M instanceof HTMLInputElement && M.focus();
    }
    je(() => ze(d));
    function f() {
      u?.abort(), u = null, r.value = "intent", s.value = "", a.value = null, l.value = "", ze(d);
    }
    Ne(() => n.edge.id, f), rt(() => u?.abort());
    const h = W(() => n.edge.unresolved.map((M) => M.title).filter(Boolean)), w = W(() => {
      const M = a.value?.kind === "mapping" ? a.value.transform : "", y = fv(M);
      return y && y.length ? y : null;
    }), k = W(() => a.value?.kind === "condition" ? "Add a Condition?" : a.value?.kind === "failure_route" ? "Use the Failed route?" : a.value?.kind === "insert_node" ? "Suggested step" : f6), g = W(() => a.value?.kind === "condition" ? "tabler:arrows-split-2" : a.value?.kind === "failure_route" ? "tabler:route-x-2" : a.value?.kind === "insert_node" ? "tabler:box-padding" : "tabler:sparkles"), E = W(() => a.value?.kind === "condition" ? "Add Condition" : a.value?.kind === "failure_route" ? "Use Failed route" : a.value?.kind === "insert_node" ? "Show in palette" : p6);
    async function x() {
      const M = s.value.trim();
      if (!M || r.value === "drafting") return;
      u?.abort();
      const y = new AbortController(), P = n.edge.id;
      u = y, r.value = "drafting", l.value = "";
      const N = await qL(
        n.workflowId,
        { id: n.edge.id, source_id: n.edge.sourceId, target_id: n.edge.targetId },
        n.edge.sourceSchema,
        n.edge.targetSchema,
        M,
        n.edge.sourceFailureAvailable,
        n.availableSteps,
        {},
        y.signal
      );
      y.signal.aborted || u !== y || n.edge.id !== P || (u = null, jL(N) ? (a.value = N, r.value = "preview") : (l.value = N.error || Jf, r.value = "error"));
    }
    function $() {
      const M = a.value;
      M && (M.kind === "insert_node" ? i("suggest-node", M.block_id) : (M.kind !== "failure_route" || M.available) && i("accept", M));
    }
    function m() {
      r.value = "intent", ze(d);
    }
    return (M, y) => (b(), C("div", {
      ref_key: "overlayEl",
      ref: o,
      class: "wf-intent",
      role: "region",
      "aria-label": "Describe this connection",
      onKeydown: y[6] || (y[6] = nt(Re((P) => i("dismiss"), ["stop", "prevent"]), ["esc"])),
      onPointerdown: y[7] || (y[7] = Re(() => {
      }, ["stop"]))
    }, [
      V(p(ye), {
        class: "wf-intent-x",
        text: "",
        rounded: "",
        severity: "secondary",
        "aria-label": "Dismiss",
        title: p(Zf),
        onClick: y[0] || (y[0] = (P) => i("dismiss"))
      }, {
        default: ae(() => [
          V(p(se), {
            icon: "tabler:x",
            "aria-hidden": "true"
          })
        ]),
        _: 1
      }, 8, ["title"]),
      r.value === "intent" || r.value === "drafting" ? (b(), C(de, { key: 0 }, [
        v("div", v6, [
          V(p(se), {
            icon: "tabler:wand",
            "aria-hidden": "true"
          }),
          v("span", null, j(p(l6)), 1)
        ]),
        h.value.length ? (b(), C("p", g6, [
          y[8] || (y[8] = me("Needs ", -1)),
          v("strong", null, j(h.value.join(", ")), 1),
          y[9] || (y[9] = me(".", -1))
        ])) : Y("", !0),
        V(p(ct), {
          ref_key: "inputEl",
          ref: c,
          modelValue: s.value,
          "onUpdate:modelValue": y[1] || (y[1] = (P) => s.value = P),
          class: "wf-intent-input",
          placeholder: p(Yf),
          disabled: r.value === "drafting",
          "aria-label": "What should flow across this connection",
          onKeydown: nt(Re(x, ["prevent"]), ["enter"])
        }, null, 8, ["modelValue", "placeholder", "disabled", "onKeydown"]),
        r.value === "drafting" ? (b(), C("p", m6, [
          V(p(xt), {
            class: "wf-status-spinner",
            "stroke-width": "4",
            "aria-label": "Drafting connection"
          }),
          me(" " + j(p(d6)), 1)
        ])) : (b(), C("p", y6, j(p(u6)), 1)),
        v("div", w6, [
          V(p(ye), {
            severity: "secondary",
            outlined: "",
            onClick: y[2] || (y[2] = (P) => i("dismiss"))
          }, {
            default: ae(() => [
              me(j(p(Zf)), 1)
            ]),
            _: 1
          }),
          V(p(ye), {
            class: "wf-intent-submit",
            disabled: !s.value.trim() || r.value === "drafting",
            loading: r.value === "drafting",
            onClick: x
          }, {
            default: ae(() => [
              r.value !== "drafting" ? (b(), ue(p(se), {
                key: 0,
                icon: "tabler:sparkles",
                "aria-hidden": "true"
              })) : Y("", !0),
              v("span", null, j(p(c6)), 1)
            ]),
            _: 1
          }, 8, ["disabled", "loading"])
        ])
      ], 64)) : r.value === "preview" ? (b(), C(de, { key: 1 }, [
        v("div", b6, [
          V(p(se), {
            icon: g.value,
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          v("span", null, j(k.value), 1)
        ]),
        a.value?.summary ? (b(), C("p", k6, j(a.value.summary), 1)) : Y("", !0),
        a.value?.kind === "mapping" ? (b(), C("div", _6, [
          w.value && w.value.length ? (b(!0), C(de, { key: 0 }, Me(w.value, (P) => (b(), C("div", {
            key: P.key,
            class: "wf-intent-row"
          }, [
            v("code", $6, j(P.rhs), 1),
            V(p(se), {
              icon: "tabler:arrow-right",
              "aria-hidden": "true"
            }),
            v("code", E6, j(P.key), 1)
          ]))), 128)) : (b(), C("code", x6, j(a.value.transform), 1))
        ])) : a.value?.kind === "condition" ? (b(), C("div", S6, [
          v("span", C6, [
            V(p(se), {
              icon: "tabler:arrows-split-2",
              "aria-hidden": "true"
            }),
            y[10] || (y[10] = me("Condition", -1))
          ]),
          v("code", N6, j(a.value.predicate), 1),
          y[11] || (y[11] = v("p", { class: "wf-intent-help" }, "The current connection becomes the True path. The False path stays visible for you to connect.", -1))
        ])) : a.value?.kind === "failure_route" ? (b(), C("div", I6, [
          v("span", {
            class: _e(["wf-intent-step", !a.value.available && "is-unavailable"])
          }, [
            V(p(se), {
              icon: "tabler:route-x-2",
              "aria-hidden": "true"
            }),
            y[12] || (y[12] = me("Failed", -1))
          ], 2),
          a.value.available ? Y("", !0) : (b(), ue(p(Xe), {
            key: 0,
            class: "wf-intent-err",
            severity: "warn",
            closable: !1
          }, {
            default: ae(() => [...y[13] || (y[13] = [
              me("This step has no Failed output to connect.", -1)
            ])]),
            _: 1
          }))
        ])) : a.value?.kind === "insert_node" ? (b(), C("div", M6, [
          v("span", T6, [
            V(p(se), {
              icon: "tabler:box-padding",
              "aria-hidden": "true"
            }),
            me(j(a.value.block_title), 1)
          ]),
          y[14] || (y[14] = v("p", { class: "wf-intent-help" }, "This is an existing Workflow step. Choose it from the palette before the graph changes.", -1))
        ])) : Y("", !0),
        v("div", O6, [
          V(p(ye), {
            severity: "secondary",
            outlined: "",
            onClick: m
          }, {
            default: ae(() => [
              me(j(p(Kf)), 1)
            ]),
            _: 1
          }),
          a.value?.kind === "mapping" ? (b(), ue(p(ye), {
            key: 0,
            severity: "secondary",
            outlined: "",
            onClick: y[3] || (y[3] = (P) => i("open-mapper"))
          }, {
            default: ae(() => [
              me(j(p(Xf)), 1)
            ]),
            _: 1
          })) : Y("", !0),
          V(p(ye), {
            class: "wf-intent-submit",
            disabled: a.value?.kind === "failure_route" && !a.value.available,
            onClick: $
          }, {
            default: ae(() => [
              V(p(se), {
                icon: "tabler:check",
                "aria-hidden": "true"
              }),
              v("span", null, j(E.value), 1)
            ]),
            _: 1
          }, 8, ["disabled"])
        ])
      ], 64)) : (b(), C(de, { key: 2 }, [
        v("div", A6, [
          V(p(se), {
            icon: "tabler:alert-triangle",
            "aria-hidden": "true"
          }),
          y[15] || (y[15] = v("span", null, "Couldn’t draft that", -1))
        ]),
        V(p(Xe), {
          class: "wf-intent-err",
          severity: "error",
          closable: !1
        }, {
          default: ae(() => [
            me(j(l.value || p(Jf)), 1)
          ]),
          _: 1
        }),
        V(p(ct), {
          ref_key: "inputEl",
          ref: c,
          modelValue: s.value,
          "onUpdate:modelValue": y[4] || (y[4] = (P) => s.value = P),
          class: "wf-intent-input",
          placeholder: p(Yf),
          "aria-label": "What should flow across this connection",
          onKeydown: nt(Re(x, ["prevent"]), ["enter"])
        }, null, 8, ["modelValue", "placeholder", "onKeydown"]),
        v("p", R6, j(p(h6)), 1),
        v("div", D6, [
          V(p(ye), {
            severity: "secondary",
            outlined: "",
            onClick: y[5] || (y[5] = (P) => i("open-mapper"))
          }, {
            default: ae(() => [
              me(j(p(Xf)), 1)
            ]),
            _: 1
          }),
          V(p(ye), {
            class: "wf-intent-submit",
            disabled: !s.value.trim(),
            onClick: x
          }, {
            default: ae(() => [
              V(p(se), {
                icon: "tabler:refresh",
                "aria-hidden": "true"
              }),
              v("span", null, j(p(Kf)), 1)
            ]),
            _: 1
          }, 8, ["disabled"])
        ])
      ], 64))
    ], 544));
  }
}), L6 = { class: "wf-automap-hd" }, B6 = { class: "wf-automap-title" }, V6 = { class: "wf-automap-count" }, F6 = { class: "wf-automap-pairs" }, z6 = ["title"], H6 = { class: "wf-automap-src" }, U6 = { class: "wf-automap-tgt" }, q6 = { class: "wf-automap-hint" }, W6 = { class: "wf-automap-tracelbl" }, j6 = {
  key: 0,
  class: "wf-automap-why"
}, G6 = 2600, Y6 = 1200, X6 = /* @__PURE__ */ Ce({
  __name: "AutoMapReveal",
  props: {
    entry: {}
  },
  emits: ["open", "dismiss", "measure"],
  setup(e, { emit: t }) {
    const n = e, i = t, { overlayEl: o } = _g((h) => i("measure", h)), r = G("reveal"), s = G(!1);
    let a = null;
    const l = W(() => n.entry.result.fields), c = W(() => a6(l.value.length));
    function u(h) {
      a && clearTimeout(a), a = setTimeout(() => {
        r.value = "trace";
      }, h);
    }
    function d() {
      a && (clearTimeout(a), a = null);
    }
    function f() {
      r.value === "reveal" && u(Y6);
    }
    return je(() => u(G6)), rt(() => {
      a && clearTimeout(a);
    }), (h, w) => (b(), C("div", {
      ref_key: "overlayEl",
      ref: o,
      class: "wf-automap",
      onPointerdown: w[7] || (w[7] = Re(() => {
      }, ["stop"]))
    }, [
      r.value === "reveal" ? (b(), ue(p(ye), {
        key: 0,
        class: "wf-automap-card",
        severity: "secondary",
        outlined: "",
        "aria-label": `${p(Gf)}. ${c.value}. Open mapping`,
        onMouseenter: d,
        onMouseleave: f,
        onClick: w[0] || (w[0] = (k) => i("open", e.entry.id))
      }, {
        default: ae(() => [
          v("span", L6, [
            V(p(se), {
              icon: "tabler:wand",
              "aria-hidden": "true"
            }),
            v("span", B6, j(p(Gf)), 1),
            v("span", V6, j(c.value), 1)
          ]),
          v("span", F6, [
            (b(!0), C(de, null, Me(l.value, (k) => (b(), C("span", {
              key: k.key,
              class: "wf-automap-pair",
              title: k.why
            }, [
              v("code", H6, j(k.sourceName), 1),
              V(p(se), {
                icon: "tabler:arrow-right",
                "aria-hidden": "true"
              }),
              v("code", U6, j(k.title), 1)
            ], 8, z6))), 128))
          ]),
          v("span", q6, j(p(s6)), 1)
        ]),
        _: 1
      }, 8, ["aria-label"])) : (b(), C("div", {
        key: 1,
        class: _e(["wf-automap-trace", { "is-open": s.value }]),
        onMouseenter: w[3] || (w[3] = (k) => s.value = !0),
        onMouseleave: w[4] || (w[4] = (k) => s.value = !1),
        onFocusin: w[5] || (w[5] = (k) => s.value = !0),
        onFocusout: w[6] || (w[6] = (k) => s.value = !1)
      }, [
        V(p(ye), {
          class: "wf-automap-tracebtn",
          text: "",
          rounded: "",
          severity: "secondary",
          "aria-label": p(Ka),
          title: p(Ka),
          onClick: w[1] || (w[1] = (k) => i("open", e.entry.id))
        }, {
          default: ae(() => [
            V(p(se), {
              icon: "tabler:wand",
              "aria-hidden": "true"
            }),
            v("span", W6, j(p(Ka)), 1)
          ]),
          _: 1
        }, 8, ["aria-label", "title"]),
        V(p(ye), {
          class: "wf-automap-tracex",
          text: "",
          rounded: "",
          severity: "secondary",
          "aria-label": "Dismiss automatic mapping explanation",
          onClick: w[2] || (w[2] = (k) => i("dismiss", e.entry.id))
        }, {
          default: ae(() => [
            V(p(se), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }),
        s.value ? (b(), C("div", j6, [
          (b(!0), C(de, null, Me(l.value, (k) => (b(), C("p", {
            key: k.key,
            class: "wf-automap-whyline"
          }, j(k.why), 1))), 128))
        ])) : Y("", !0)
      ], 34))
    ], 544));
  }
}), K6 = { class: "wf-top" }, Z6 = { class: "wf-top-identity" }, J6 = ["title"], Q6 = {
  key: 1,
  class: "wf-top-slash",
  "aria-hidden": "true"
}, eB = ["title"], tB = { class: "wf-top-status-full" }, nB = { class: "wf-top-status-short" }, oB = {
  key: 3,
  class: "wf-top-count"
}, iB = { class: "wf-toolbar-menu-wrap" }, rB = ["disabled"], sB = ["aria-pressed"], aB = { class: "wf-toolbar-menu-wrap" }, lB = ["disabled"], uB = /* @__PURE__ */ Ce({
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
    const n = e, i = W(() => zv(n.publishedVersion)), o = W(() => i.value ? "Choose when this Workflow runs" : $l), r = W(() => i.value ? "Add trigger" : `Add trigger unavailable. ${$l}.`), s = W(() => n.publishedVersion > 0 && !n.hasDraftChanges ? {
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
      const $ = G(!1), m = G(null), M = G(null);
      async function y() {
        $.value = !$.value, $.value && (await ze(), M.value?.querySelector("button:not(:disabled)")?.focus());
      }
      function P(A = !1) {
        $.value && ($.value = !1, A && ze(() => m.value?.focus()));
      }
      async function N(A) {
        $.value = !1, await ze(), m.value?.focus(), A();
      }
      function R(A) {
        if (A.key === "Escape") {
          A.preventDefault(), P(!0);
          return;
        }
        if (A.key !== "ArrowDown" && A.key !== "ArrowUp" && A.key !== "Home" && A.key !== "End") return;
        const z = Array.from(M.value?.querySelectorAll("button:not(:disabled)") || []);
        if (!z.length) return;
        A.preventDefault();
        const O = z.indexOf(document.activeElement), J = A.key === "Home" ? 0 : A.key === "End" ? z.length - 1 : A.key === "ArrowDown" ? (O + 1 + z.length) % z.length : (O - 1 + z.length) % z.length;
        z[J].focus();
      }
      return { open: $, button: m, menu: M, toggle: y, close: P, choose: N, onKeydown: R };
    }
    const u = c(), d = c();
    async function f() {
      d.close(), await u.toggle();
    }
    async function h() {
      u.close(), await d.toggle();
    }
    function w($) {
      if ($ instanceof HTMLElement) return $;
      const m = $?.$el;
      return m instanceof HTMLElement ? m : null;
    }
    function k($) {
      u.button.value = w($);
    }
    function g($) {
      u.menu.value = w($);
    }
    function E($) {
      d.button.value = w($);
    }
    function x($) {
      d.menu.value = w($);
    }
    return ($, m) => (b(), C("header", K6, [
      v("div", Z6, [
        V(p(ye), {
          severity: "secondary",
          text: "",
          rounded: "",
          title: "Back to Workflows",
          "aria-label": "Back to Workflows",
          onClick: m[0] || (m[0] = (M) => a("back"))
        }, {
          default: ae(() => [
            V(p(se), {
              icon: "tabler:arrow-left",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }),
        e.workflowFolder ? (b(), C("span", {
          key: 0,
          class: "wf-top-folder",
          title: e.workflowFolder
        }, [
          V(p(se), {
            icon: "tabler:folder",
            "aria-hidden": "true"
          }),
          v("span", null, j(e.workflowFolder), 1)
        ], 8, J6)) : Y("", !0),
        e.workflowFolder && e.workflowTitle ? (b(), C("span", Q6, "/")) : Y("", !0),
        e.workflowTitle ? (b(), C("span", {
          key: 2,
          class: "wf-top-title",
          title: e.workflowTitle
        }, j(e.workflowTitle), 9, eB)) : Y("", !0),
        v("span", {
          class: _e(["wf-top-status", `is-${s.value.tone}`])
        }, [
          m[20] || (m[20] = v("span", {
            class: "wf-top-status-dot",
            "aria-hidden": "true"
          }, null, -1)),
          v("span", tB, j(s.value.full), 1),
          v("span", nB, j(s.value.short), 1)
        ], 2),
        e.countLabel ? (b(), C("span", oB, j(e.countLabel), 1)) : Y("", !0)
      ]),
      m[32] || (m[32] = v("div", { class: "wf-top-spacer" }, null, -1)),
      V(p(pb), { class: "wf-edit-actions" }, {
        default: ae(() => [
          V(p(ye), {
            severity: "secondary",
            outlined: "",
            disabled: !e.canUndo || e.viewingRun,
            title: "Undo (⌘Z)",
            "aria-label": "Undo",
            onClick: m[1] || (m[1] = (M) => a("undo"))
          }, {
            default: ae(() => [
              V(p(se), {
                icon: "tabler:arrow-back-up",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }, 8, ["disabled"]),
          V(p(ye), {
            severity: "secondary",
            outlined: "",
            disabled: !e.canRedo || e.viewingRun,
            title: "Redo (⌘⇧Z)",
            "aria-label": "Redo",
            onClick: m[2] || (m[2] = (M) => a("redo"))
          }, {
            default: ae(() => [
              V(p(se), {
                icon: "tabler:arrow-forward-up",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }, 8, ["disabled"]),
          V(p(ye), {
            severity: "secondary",
            outlined: "",
            disabled: e.viewingRun,
            title: "Edit connections",
            "aria-label": "Edit connections",
            onClick: m[3] || (m[3] = (M) => a("edit-connections", l(M)))
          }, {
            default: ae(() => [
              V(p(se), {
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
      v("div", iB, [
        V(p(ye), {
          ref: k,
          class: "wf-toolbar-compactable",
          severity: "secondary",
          outlined: !p(u).open.value,
          title: "View controls",
          "aria-label": "View controls",
          "aria-haspopup": "menu",
          "aria-expanded": p(u).open.value,
          onClick: f
        }, {
          default: ae(() => [
            V(p(se), {
              icon: "tabler:layout-grid",
              "aria-hidden": "true"
            }),
            m[21] || (m[21] = v("span", null, "View", -1))
          ]),
          _: 1
        }, 8, ["outlined", "aria-expanded"]),
        p(u).open.value ? (b(), C("div", {
          key: 0,
          class: "wf-toolbar-menu-backdrop",
          onClick: m[4] || (m[4] = (M) => p(u).close())
        })) : Y("", !0),
        p(u).open.value ? (b(), C("div", {
          key: 1,
          ref: g,
          class: "wf-toolbar-menu",
          role: "menu",
          "aria-label": "View controls",
          onKeydown: m[9] || (m[9] = //@ts-ignore
          (...M) => p(u).onKeydown && p(u).onKeydown(...M))
        }, [
          v("button", {
            role: "menuitem",
            onClick: m[5] || (m[5] = (M) => p(u).choose(() => a("fit")))
          }, [
            V(p(se), {
              icon: "tabler:maximize",
              "aria-hidden": "true"
            }),
            m[22] || (m[22] = me("Fit view", -1))
          ]),
          v("button", {
            role: "menuitem",
            disabled: e.viewingRun,
            onClick: m[6] || (m[6] = (M) => p(u).choose(() => a("auto-layout")))
          }, [
            V(p(se), {
              icon: "tabler:layout-distribute-vertical",
              "aria-hidden": "true"
            }),
            m[23] || (m[23] = me("Auto layout", -1))
          ], 8, rB),
          v("button", {
            role: "menuitem",
            onClick: m[7] || (m[7] = (M) => p(u).choose(() => a("toggle-direction")))
          }, [
            V(p(se), {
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
            onClick: m[8] || (m[8] = (M) => p(u).choose(() => a("toggle-palette")))
          }, [
            V(p(se), {
              icon: e.paletteOpen ? "tabler:layout-sidebar-left-collapse" : "tabler:layout-sidebar-left-expand",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            me(j(e.paletteOpen ? "Hide steps" : "Show steps"), 1)
          ], 8, sB)
        ], 544)) : Y("", !0)
      ]),
      V(p(ye), {
        class: "wf-toolbar-compactable",
        severity: "secondary",
        outlined: !(e.runsOpen || e.viewingRun),
        title: "Past runs",
        "aria-label": "Past runs",
        onClick: m[10] || (m[10] = (M) => a("toggle-runs", l(M)))
      }, {
        default: ae(() => [
          V(p(se), {
            icon: "tabler:history",
            "aria-hidden": "true"
          }),
          m[25] || (m[25] = v("span", null, "Past runs", -1))
        ]),
        _: 1
      }, 8, ["outlined"]),
      V(p(ye), {
        class: "wf-toolbar-compactable wf-hide-phone",
        severity: "secondary",
        outlined: !e.historyOpen,
        title: "Version history",
        "aria-label": "Versions",
        onClick: m[11] || (m[11] = (M) => a("toggle-history", l(M)))
      }, {
        default: ae(() => [
          V(p(se), {
            icon: "tabler:versions",
            "aria-hidden": "true"
          }),
          m[26] || (m[26] = v("span", null, "Versions", -1))
        ]),
        _: 1
      }, 8, ["outlined"]),
      m[34] || (m[34] = v("span", { class: "wf-vsep" }, null, -1)),
      V(p(ye), {
        class: "wf-toolbar-compactable wf-hide-phone",
        severity: "secondary",
        outlined: "",
        disabled: !i.value,
        title: o.value,
        "aria-label": r.value,
        onClick: m[12] || (m[12] = (M) => a("add-trigger", l(M)))
      }, {
        default: ae(() => [
          V(p(se), {
            icon: "tabler:plug-connected",
            "aria-hidden": "true"
          }),
          m[27] || (m[27] = v("span", null, "Add trigger", -1))
        ]),
        _: 1
      }, 8, ["disabled", "title", "aria-label"]),
      m[35] || (m[35] = v("div", { class: "wf-top-spacer" }, null, -1)),
      e.viewingRun && e.runActive ? Y("", !0) : (b(), ue(p(ye), {
        key: 0,
        severity: e.runActive ? "secondary" : void 0,
        disabled: e.simBusy,
        loading: e.simBusy,
        title: e.runActive ? "Close the run view. The run itself keeps going." : "Run with an input",
        onClick: m[13] || (m[13] = (M) => a("run", l(M)))
      }, {
        default: ae(() => [
          e.simBusy ? Y("", !0) : (b(), ue(p(se), {
            key: 0,
            icon: e.runActive ? "tabler:x" : "tabler:player-play",
            "aria-hidden": "true"
          }, null, 8, ["icon"])),
          v("span", null, j(e.runActive ? "Close run" : "Run"), 1)
        ]),
        _: 1
      }, 8, ["severity", "disabled", "loading", "title"])),
      V(p(ye), {
        class: "wf-run-published-btn",
        severity: "secondary",
        outlined: "",
        "aria-label": "Run published",
        disabled: !e.publishedVersion || e.viewingRun,
        title: "Run a published version with a selected account",
        onClick: m[14] || (m[14] = (M) => a("run-published", l(M)))
      }, {
        default: ae(() => [...m[28] || (m[28] = [
          me("Run published", -1)
        ])]),
        _: 1
      }, 8, ["disabled"]),
      v("div", aB, [
        V(p(ye), {
          ref: E,
          text: "",
          rounded: "",
          severity: p(d).open.value ? void 0 : "secondary",
          title: "More workflow actions",
          "aria-label": "More workflow actions",
          "aria-haspopup": "menu",
          "aria-expanded": p(d).open.value,
          onClick: h
        }, {
          default: ae(() => [
            V(p(se), {
              icon: "tabler:dots",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["severity", "aria-expanded"]),
        p(d).open.value ? (b(), C("div", {
          key: 0,
          class: "wf-toolbar-menu-backdrop",
          onClick: m[15] || (m[15] = (M) => p(d).close())
        })) : Y("", !0),
        p(d).open.value ? (b(), C("div", {
          key: 1,
          ref: x,
          class: "wf-toolbar-menu",
          role: "menu",
          "aria-label": "More workflow actions",
          onKeydown: m[18] || (m[18] = //@ts-ignore
          (...M) => p(d).onKeydown && p(d).onKeydown(...M))
        }, [
          v("button", {
            role: "menuitem",
            onClick: m[16] || (m[16] = (M) => p(d).choose(() => a("share", p(d).button.value)))
          }, [
            V(p(se), {
              icon: "tabler:share",
              "aria-hidden": "true"
            }),
            m[29] || (m[29] = me("Share", -1))
          ]),
          v("button", {
            role: "menuitem",
            disabled: !e.publishedVersion || e.exportBusy,
            onClick: m[17] || (m[17] = (M) => p(d).choose(() => a("export")))
          }, [
            V(p(se), {
              icon: "tabler:download",
              "aria-hidden": "true"
            }),
            m[30] || (m[30] = me("Export", -1))
          ], 8, lB)
        ], 544)) : Y("", !0)
      ]),
      V(p(ye), {
        class: "wf-publish-btn",
        severity: "secondary",
        outlined: "",
        disabled: e.publishBusy,
        loading: e.publishBusy,
        title: "Publish this workflow",
        onClick: m[19] || (m[19] = (M) => a("publish"))
      }, {
        default: ae(() => [
          e.publishBusy ? Y("", !0) : (b(), ue(p(se), {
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
}), cB = { class: "kx-modal-head-icon" }, dB = { class: "kx-modal-body" }, fB = {
  class: "wf-connections-form",
  "aria-describedby": "wf-connection-help"
}, pB = { class: "wf-connections-field" }, hB = {
  key: 0,
  id: "wf-connection-source-error",
  role: "alert"
}, vB = { class: "wf-connections-field" }, gB = {
  key: 0,
  id: "wf-connection-target-error",
  role: "alert"
}, mB = {
  class: "wf-connections-existing",
  "aria-labelledby": "wf-connections-existing-title"
}, yB = { key: 1 }, wB = /* @__PURE__ */ Ce({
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
    }, r = G(null), s = G(null), a = G(!1), l = W(() => n.sources.find((k) => k.key === r.value)), c = W(() => n.targets.filter((k) => k.nodeId !== l.value?.nodeId)), u = W(() => a.value && !l.value), d = W(() => a.value && !s.value);
    Ne(r, () => {
      c.value.some((k) => k.nodeId === s.value) || (s.value = null);
    });
    function f(k) {
      k || i("close");
    }
    function h(k) {
      k.composedPath().find((E) => E instanceof HTMLElement && E.getAttribute("role") === "combobox")?.getAttribute("aria-expanded") !== "true" && i("close");
    }
    function w() {
      a.value = !0;
      const k = l.value;
      !k || !s.value || (i("create", {
        source: k.nodeId,
        sourceHandle: k.handle,
        target: s.value,
        targetHandle: n.targetHandle
      }), i("close"));
    }
    return (k, g) => (b(), ue(p(Ut), {
      visible: !0,
      modal: "",
      "dismissable-mask": "",
      class: "kx-modal wf-connections-modal",
      pt: o,
      "aria-label": "Edit connections",
      "aria-labelledby": null,
      "onUpdate:visible": f,
      onKeydownCapture: nt(h, ["esc"])
    }, {
      header: ae(() => [
        v("span", cB, [
          V(p(se), {
            icon: "tabler:arrows-join-2",
            "aria-hidden": "true"
          })
        ]),
        g[3] || (g[3] = v("div", { class: "kx-modal-head-text" }, [
          v("div", { class: "kx-modal-head-title" }, "Edit connections"),
          v("div", {
            id: "wf-connection-help",
            class: "kx-modal-head-sub"
          }, " Create a connection without dragging on the canvas, or remove an existing connection below. ")
        ], -1))
      ]),
      footer: ae(() => [
        V(p(ye), {
          severity: "secondary",
          outlined: "",
          onClick: g[2] || (g[2] = (E) => i("close"))
        }, {
          default: ae(() => [...g[8] || (g[8] = [
            me("Close", -1)
          ])]),
          _: 1
        }),
        V(p(ye), {
          disabled: e.disabled,
          onClick: w
        }, {
          default: ae(() => [...g[9] || (g[9] = [
            me("Create connection", -1)
          ])]),
          _: 1
        }, 8, ["disabled"])
      ]),
      default: ae(() => [
        v("div", dB, [
          v("div", fB, [
            v("div", pB, [
              g[4] || (g[4] = v("label", { for: "wf-connection-source" }, [
                me("From "),
                v("span", { "aria-hidden": "true" }, "*")
              ], -1)),
              V(p(zt), {
                modelValue: r.value,
                "onUpdate:modelValue": g[0] || (g[0] = (E) => r.value = E),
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
              u.value ? (b(), C("small", hB, "Choose a source step and output.")) : Y("", !0)
            ]),
            v("div", vB, [
              g[5] || (g[5] = v("label", { for: "wf-connection-target" }, [
                me("To "),
                v("span", { "aria-hidden": "true" }, "*")
              ], -1)),
              V(p(zt), {
                modelValue: s.value,
                "onUpdate:modelValue": g[1] || (g[1] = (E) => s.value = E),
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
              d.value ? (b(), C("small", gB, "Choose a destination step.")) : Y("", !0)
            ])
          ]),
          v("section", mB, [
            g[7] || (g[7] = v("h3", { id: "wf-connections-existing-title" }, "Existing connections", -1)),
            e.edges.length ? (b(), C("ul", yB, [
              (b(!0), C(de, null, Me(e.edges, (E) => (b(), C("li", {
                key: E.id
              }, [
                v("span", null, j(E.label), 1),
                V(p(ye), {
                  text: "",
                  rounded: "",
                  severity: "danger",
                  disabled: e.disabled,
                  "aria-label": `Delete ${E.label}`,
                  title: "Delete connection",
                  onClick: (x) => i("remove", E.id)
                }, {
                  default: ae(() => [
                    V(p(se), {
                      icon: "tabler:trash",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }, 8, ["disabled", "aria-label", "onClick"])
              ]))), 128))
            ])) : (b(), ue(p(Xe), {
              key: 0,
              severity: "info",
              closable: !1
            }, {
              default: ae(() => [...g[6] || (g[6] = [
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
}), bB = { class: "wf-drop-search" }, kB = {
  class: "wf-drop-list",
  role: "listbox"
}, _B = ["aria-selected", "onMouseenter", "onClick"], $B = { class: "wf-drop-title" }, EB = { class: "wf-drop-cat" }, xB = {
  key: 0,
  class: "wf-drop-empty"
}, SB = /* @__PURE__ */ Ce({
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
      return (d ? n.items.filter((h) => `${h.title} ${h.subtitle} ${h.category}`.toLowerCase().includes(d)) : n.items).slice(0, 12);
    });
    function l(d) {
      const f = a.value.length;
      f && (r.value = (r.value + d + f) % f);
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
    }), (d, f) => (b(), C(de, null, [
      v("div", {
        class: "wf-ctx-backdrop",
        onClick: f[0] || (f[0] = (h) => i("close")),
        onContextmenu: f[1] || (f[1] = Re((h) => i("close"), ["prevent"]))
      }, null, 32),
      v("div", {
        class: "wf-drop-picker",
        role: "dialog",
        "aria-label": "Add a connected step",
        style: Ge({ left: e.x + "px", top: e.y + "px" })
      }, [
        v("div", bB, [
          V(p(se), {
            icon: "tabler:search",
            "aria-hidden": "true"
          }),
          Vt(v("input", {
            ref_key: "inputEl",
            ref: s,
            "onUpdate:modelValue": f[2] || (f[2] = (h) => o.value = h),
            placeholder: "Add a step…",
            onKeydown: u
          }, null, 544), [
            [hr, o.value]
          ])
        ]),
        v("ul", kB, [
          (b(!0), C(de, null, Me(a.value, (h, w) => (b(), C("li", {
            key: h.paletteId
          }, [
            v("button", {
              class: _e(["wf-drop-item", { on: w === r.value }]),
              role: "option",
              "aria-selected": w === r.value,
              onMouseenter: (k) => r.value = w,
              onClick: (k) => i("pick", h)
            }, [
              V(p(se), {
                icon: h.icon,
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              v("span", $B, j(h.title), 1),
              v("span", EB, j(h.category), 1)
            ], 42, _B)
          ]))), 128)),
          a.value.length ? Y("", !0) : (b(), C("li", xB, "No steps match."))
        ])
      ], 4)
    ], 64));
  }
}), CB = ["aria-label"], NB = { class: "wf-pp-head" }, IB = { class: "wf-pp-title" }, MB = { class: "wf-pp-sec-label" }, TB = { class: "wf-pp-search" }, OB = { class: "wf-pp-step-list" }, AB = ["onClick"], RB = { class: "wf-pp-action-label" }, DB = {
  key: 0,
  class: "wf-pp-empty"
}, PB = { class: "wf-pp-conn-list" }, LB = ["data-edge-id"], BB = { class: "wf-pp-conn-to" }, VB = { class: "wf-pp-conn-map" }, FB = { class: "wf-pp-conn-actions" }, zB = ["title", "aria-label", "onClick"], HB = ["title", "aria-label", "onClick"], UB = ["title", "aria-label", "onClick"], qB = ["title", "aria-label", "onClick"], WB = { class: "wf-pp-conn" }, jB = { class: "wf-pp-conn-to" }, GB = { class: "wf-pp-conn-map" }, YB = {
  key: 0,
  class: "wf-pp-search"
}, XB = { class: "wf-pp-step-list" }, KB = ["onClick"], ZB = { class: "wf-pp-action-label" }, JB = { class: "wf-pp-sec-label" }, QB = ["onClick"], eV = { class: "wf-pp-action-label" }, tV = {
  key: 2,
  class: "wf-pp-empty"
}, nV = {
  key: 1,
  class: "wf-pp-empty"
}, oV = /* @__PURE__ */ Ce({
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
      return E ? n.routeTargets.filter((x) => `${x.title} ${x.kind}`.toLowerCase().includes(E)) : n.routeTargets;
    }), f = W(() => {
      const E = u.value;
      return E ? n.quickSteps.filter((x) => `${x.title} ${x.subtitle || ""} ${x.category || ""}`.toLowerCase().includes(E)) : n.quickSteps;
    });
    function h(E) {
      r.value = E, s.value = "", o.value = !0;
    }
    function w() {
      o.value = !1, s.value = "";
    }
    function k(E) {
      o.value = !1, s.value = "", i("insert-step", E, r.value);
    }
    function g(E) {
      E.key === "Escape" && (E.preventDefault(), o.value ? w() : i("close"));
    }
    return je(() => window.addEventListener("keydown", g)), rt(() => window.removeEventListener("keydown", g)), (E, x) => (b(), C(de, null, [
      v("div", {
        class: "wf-port-pop-backdrop",
        onClick: x[0] || (x[0] = ($) => i("close"))
      }),
      v("div", {
        class: _e(["wf-port-pop", [`wf-port-pop--${e.tone}`, `wf-port-pop--caret-${e.caretSide}`]]),
        role: "dialog",
        "aria-label": `${e.portLabel} port connection`,
        style: Ge({ left: `${e.left}px`, top: `${e.top}px` }),
        onClick: x[9] || (x[9] = Re(() => {
        }, ["stop"]))
      }, [
        v("div", NB, [
          v("div", IB, [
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
            onClick: x[1] || (x[1] = ($) => i("close"))
          }, [
            V(p(se), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ])
        ]),
        o.value ? (b(), C(de, { key: 0 }, [
          v("div", MB, [
            v("button", {
              type: "button",
              class: "wf-pp-back",
              onClick: w
            }, [
              V(p(se), {
                icon: "tabler:arrow-left",
                "aria-hidden": "true"
              }),
              v("span", null, j(r.value ? "Choose step to insert" : `Add step on ${e.portLabel}`), 1)
            ])
          ]),
          v("div", TB, [
            V(p(se), {
              icon: "tabler:search",
              "aria-hidden": "true"
            }),
            Vt(v("input", {
              "onUpdate:modelValue": x[2] || (x[2] = ($) => s.value = $),
              type: "search",
              placeholder: "Search steps…",
              "aria-label": "Search steps"
            }, null, 512), [
              [hr, s.value]
            ])
          ]),
          v("div", OB, [
            (b(!0), C(de, null, Me(f.value, ($) => (b(), C("button", {
              key: $.paletteId,
              type: "button",
              class: "wf-pp-action",
              onClick: (m) => k($)
            }, [
              V(p(se), {
                icon: $.icon,
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              v("span", RB, j($.title), 1)
            ], 8, AB))), 128)),
            f.value.length ? Y("", !0) : (b(), C("p", DB, "No steps match “" + j(s.value) + "”.", 1))
          ])
        ], 64)) : l.value ? (b(), C(de, { key: 1 }, [
          v("div", PB, [
            (b(!0), C(de, null, Me(e.connections, ($) => (b(), C("div", {
              key: $.edgeId,
              class: "wf-pp-conn wf-pp-conn--multi",
              "data-edge-id": $.edgeId
            }, [
              v("div", BB, "→ " + j($.targetTitle), 1),
              v("div", VB, j($.mappingSummary), 1),
              v("div", FB, [
                v("button", {
                  type: "button",
                  class: "wf-pp-mini-btn",
                  title: `Jump to ${$.targetTitle}`,
                  "aria-label": `Jump to ${$.targetTitle}`,
                  onClick: (m) => i("jump-node", $.targetId)
                }, [
                  V(p(se), {
                    icon: "tabler:arrow-right",
                    "aria-hidden": "true"
                  }),
                  x[10] || (x[10] = v("span", null, "Jump", -1))
                ], 8, zB),
                e.readOnly ? Y("", !0) : (b(), C("button", {
                  key: 0,
                  type: "button",
                  class: "wf-pp-mini-btn",
                  title: `Edit mapping to ${$.targetTitle}`,
                  "aria-label": `Edit mapping to ${$.targetTitle}`,
                  onClick: (m) => i("edit-edge", $.edgeId)
                }, [
                  V(p(se), {
                    icon: "tabler:pencil",
                    "aria-hidden": "true"
                  }),
                  x[11] || (x[11] = v("span", null, "Map", -1))
                ], 8, HB)),
                !e.readOnly && e.quickSteps.length ? (b(), C("button", {
                  key: 1,
                  type: "button",
                  class: "wf-pp-mini-btn",
                  title: `Insert step before ${$.targetTitle}`,
                  "aria-label": `Insert step before ${$.targetTitle}`,
                  onClick: (m) => h($.edgeId)
                }, [
                  V(p(se), {
                    icon: "tabler:circle-plus",
                    "aria-hidden": "true"
                  }),
                  x[12] || (x[12] = v("span", null, "Insert", -1))
                ], 8, UB)) : Y("", !0),
                e.readOnly ? Y("", !0) : (b(), C("button", {
                  key: 2,
                  type: "button",
                  class: "wf-pp-mini-btn wf-pp-mini-btn--danger",
                  title: `Disconnect ${$.targetTitle}`,
                  "aria-label": `Disconnect ${$.targetTitle}`,
                  onClick: (m) => i("disconnect-edge", $.edgeId)
                }, [
                  V(p(se), {
                    icon: "tabler:unlink",
                    "aria-hidden": "true"
                  })
                ], 8, qB))
              ])
            ], 8, LB))), 128))
          ]),
          !e.readOnly && e.quickSteps.length ? (b(), C("button", {
            key: 0,
            type: "button",
            class: "wf-pp-action",
            onClick: x[3] || (x[3] = ($) => h(void 0))
          }, [
            V(p(se), {
              icon: "tabler:plus",
              "aria-hidden": "true"
            }),
            x[13] || (x[13] = v("span", null, "+ Connect another step…", -1))
          ])) : Y("", !0)
        ], 64)) : a.value ? (b(), C(de, { key: 2 }, [
          v("div", WB, [
            v("div", jB, "→ " + j(a.value.targetTitle), 1),
            v("div", GB, j(a.value.mappingSummary), 1)
          ]),
          v("button", {
            type: "button",
            class: "wf-pp-action",
            onClick: x[4] || (x[4] = ($) => i("jump-node", a.value.targetId))
          }, [
            V(p(se), {
              icon: "tabler:arrow-right",
              "aria-hidden": "true"
            }),
            v("span", null, "Jump to “" + j(a.value.targetTitle) + "”", 1)
          ]),
          e.readOnly ? Y("", !0) : (b(), C("button", {
            key: 0,
            type: "button",
            class: "wf-pp-action",
            onClick: x[5] || (x[5] = ($) => i("edit-edge", a.value.edgeId))
          }, [
            V(p(se), {
              icon: "tabler:pencil",
              "aria-hidden": "true"
            }),
            x[14] || (x[14] = v("span", null, "Edit payload mapping", -1))
          ])),
          !e.readOnly && e.quickSteps.length ? (b(), C("button", {
            key: 1,
            type: "button",
            class: "wf-pp-action",
            onClick: x[6] || (x[6] = ($) => h(a.value.edgeId))
          }, [
            V(p(se), {
              icon: "tabler:circle-plus",
              "aria-hidden": "true"
            }),
            v("span", null, j(c.value ? "+ Insert recovery step…" : "+ Insert step between…"), 1)
          ])) : Y("", !0),
          e.readOnly ? Y("", !0) : (b(), C("button", {
            key: 2,
            type: "button",
            class: "wf-pp-action wf-pp-action--danger",
            onClick: x[7] || (x[7] = ($) => i("disconnect-edge", a.value.edgeId))
          }, [
            V(p(se), {
              icon: "tabler:unlink",
              "aria-hidden": "true"
            }),
            v("span", null, "Disconnect " + j(e.portLabel) + " edge", 1)
          ]))
        ], 64)) : (b(), C(de, { key: 3 }, [
          !e.readOnly && (e.routeTargets.length || e.quickSteps.length) ? (b(), C("div", YB, [
            V(p(se), {
              icon: "tabler:search",
              "aria-hidden": "true"
            }),
            Vt(v("input", {
              "onUpdate:modelValue": x[8] || (x[8] = ($) => s.value = $),
              type: "search",
              placeholder: "Filter steps or targets…",
              "aria-label": "Filter steps or targets"
            }, null, 512), [
              [hr, s.value]
            ])
          ])) : Y("", !0),
          v("div", XB, [
            d.value.length && !e.readOnly ? (b(), C(de, { key: 0 }, [
              x[15] || (x[15] = v("div", { class: "wf-pp-sec-label" }, "Route to existing step", -1)),
              (b(!0), C(de, null, Me(d.value, ($) => (b(), C("button", {
                key: $.nodeId,
                type: "button",
                class: "wf-pp-action",
                onClick: (m) => i("connect-existing", $.nodeId)
              }, [
                V(p(se), {
                  icon: $.icon,
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                v("span", ZB, "Route to " + j($.title), 1)
              ], 8, KB))), 128))
            ], 64)) : Y("", !0),
            f.value.length && !e.readOnly ? (b(), C(de, { key: 1 }, [
              v("div", JB, "Or add a new step on " + j(e.portLabel), 1),
              (b(!0), C(de, null, Me(f.value, ($) => (b(), C("button", {
                key: $.paletteId,
                type: "button",
                class: "wf-pp-action",
                onClick: (m) => i("insert-step", $)
              }, [
                V(p(se), {
                  icon: $.icon,
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                v("span", eV, "+ Add " + j($.title), 1)
              ], 8, QB))), 128))
            ], 64)) : Y("", !0),
            !e.readOnly && u.value && !d.value.length && !f.value.length ? (b(), C("p", tV, " No targets or steps match “" + j(s.value) + "”. ", 1)) : Y("", !0)
          ]),
          e.readOnly ? (b(), C("p", nV, "This port is not connected in this run.")) : Y("", !0)
        ], 64))
      ], 14, CB)
    ], 64));
  }
}), iV = ["disabled"], rV = ["disabled"], sV = ["disabled"], aV = ["title"], lV = {
  key: 0,
  class: "wf-err-code"
}, uV = { class: "wf-body" }, cV = {
  key: 0,
  class: "wf-snap-guides",
  "aria-hidden": "true"
}, dV = ["x1", "x2"], fV = ["y1", "y2"], pV = {
  key: 1,
  class: "wf-drag-hud",
  role: "status",
  "aria-live": "polite"
}, hV = {
  key: 3,
  class: "wf-empty-canvas"
}, vV = {
  key: 4,
  class: "wf-run-fail-strip",
  role: "status"
}, gV = { class: "wf-run-fail-strip-txt" }, mV = { key: 0 }, yV = {
  key: 7,
  class: "wf-canvas-loading"
}, wV = /* @__PURE__ */ Ce({
  __name: "WorkflowCanvasView",
  props: {
    workflowId: {},
    model: {}
  },
  emits: ["back", "open-workflow"],
  setup(e, { emit: t }) {
    const n = e, i = n.workflowId, o = sp(n.model), r = De(o, "rootEl"), s = De(o, "canvasEl"), a = De(o, "shareHost"), l = De(o, "paneMenuEl"), c = De(o, "nodeMenuEl"), u = t;
    return (d, f) => (b(), C("div", {
      ref_key: "rootEl",
      ref: r,
      class: _e(["wf-canvas-root", { "wf--run": p(o).runState.active || !!p(o).viewingRun }]),
      tabindex: "0",
      onKeydown: f[32] || (f[32] = //@ts-ignore
      (...h) => p(o).onKeyDown && p(o).onKeyDown(...h))
    }, [
      V(p(_p), { group: "node-delete" }),
      V(uB, {
        "workflow-title": p(o).workflowTitle,
        "workflow-folder": p(o).workflowFolder,
        "has-draft-changes": p(o).hasDraftChanges,
        "palette-open": p(o).paletteOpen,
        "count-label": p(o).countLabel,
        "can-undo": p(o).canUndo,
        "can-redo": p(o).canRedo,
        "viewing-run": !!p(o).viewingRun,
        "layout-dir": p(o).layoutDir,
        "runs-open": p(o).runsOpen,
        "run-active": p(o).runState.active,
        "sim-busy": p(o).simBusy,
        "published-version": p(o).publishedVersion,
        "export-busy": p(o).exportBusy,
        "history-open": p(o).historyOpen,
        "publish-busy": p(o).publishBusy,
        onBack: f[0] || (f[0] = (h) => u("back")),
        onTogglePalette: p(o).togglePalette,
        onUndo: f[1] || (f[1] = (h) => p(o).runHistory("undo")),
        onRedo: f[2] || (f[2] = (h) => p(o).runHistory("redo")),
        onFit: p(o).fit,
        onAutoLayout: f[3] || (f[3] = (h) => p(o).runAutoLayout()),
        onToggleDirection: p(o).toggleDir,
        onEditConnections: p(o).openConnections,
        onToggleRuns: p(o).toggleRuns,
        onAddTrigger: p(o).openAddTrigger,
        onShare: p(o).openShare,
        onRun: p(o).openSim,
        onRunPublished: p(o).openPublishedRun,
        onExport: p(o).exportDefinition,
        onToggleHistory: p(o).toggleHistory,
        onPublish: p(o).doPublish
      }, null, 8, ["workflow-title", "workflow-folder", "has-draft-changes", "palette-open", "count-label", "can-undo", "can-redo", "viewing-run", "layout-dir", "runs-open", "run-active", "sim-busy", "published-version", "export-busy", "history-open", "publish-busy", "onTogglePalette", "onFit", "onToggleDirection", "onEditConnections", "onToggleRuns", "onAddTrigger", "onShare", "onRun", "onRunPublished", "onExport", "onToggleHistory", "onPublish"]),
      p(o).publishedRunOpen ? (b(), ue(L4, {
        key: 0,
        "workflow-id": p(i),
        "published-version": p(o).publishedVersion,
        onClose: p(o).closePublishedRun
      }, null, 8, ["workflow-id", "published-version", "onClose"])) : Y("", !0),
      p(o).connectionsOpen ? (b(), ue(wB, {
        key: 1,
        sources: p(o).connectionSources,
        targets: p(o).connectionTargets,
        edges: p(o).connectionEdges,
        "target-handle": p(o).connectionTargetHandle,
        disabled: !!p(o).viewingRun,
        onClose: p(o).closeConnections,
        onCreate: p(o).createConnection,
        onRemove: p(o).removeEdge
      }, null, 8, ["sources", "targets", "edges", "target-handle", "disabled", "onClose", "onCreate", "onRemove"])) : Y("", !0),
      p(o).runsOpen ? (b(), ue(e4, {
        key: 2,
        rows: p(o).runRows,
        loading: p(o).runsLoading,
        error: p(o).runsError,
        onSelect: p(o).viewRun,
        onClose: p(o).closeRuns
      }, null, 8, ["rows", "loading", "error", "onSelect", "onClose"])) : Y("", !0),
      p(o).simOpen ? (b(), ue(r6, {
        key: 3,
        schema: p(o).startInputSchema,
        "model-value": p(o).simInput,
        "reset-key": p(o).simInputKey,
        "has-fields": p(o).startHasFields,
        valid: p(o).simInputValid,
        "error-message": p(o).simError,
        "can-run": p(o).canRunSimulate,
        onClose: p(o).closeRunDialog,
        onRun: p(o).runSimulate,
        "onUpdate:modelValue": p(o).onSimInput,
        onValid: p(o).onSimValid
      }, null, 8, ["schema", "model-value", "reset-key", "has-fields", "valid", "error-message", "can-run", "onClose", "onRun", "onUpdate:modelValue", "onValid"])) : Y("", !0),
      p(o).historyOpen ? (b(), ue(O4, {
        key: 4,
        "workflow-id": p(i),
        "definition-edit-seq": p(o).definitionEditSeq,
        onClose: p(o).closeHistory,
        onRestore: f[4] || (f[4] = (h) => u("open-workflow", h))
      }, null, 8, ["workflow-id", "definition-edit-seq", "onClose"])) : Y("", !0),
      p(o).addTriggerOpen ? (b(), ue(z4, {
        key: 5,
        "workflow-id": p(i),
        "published-version": p(o).publishedVersion,
        onClose: p(o).closeAddTrigger
      }, null, 8, ["workflow-id", "published-version", "onClose"])) : Y("", !0),
      p(o).shareOpen ? (b(), C("div", {
        key: 6,
        ref_key: "shareHost",
        ref: a
      }, null, 512)) : Y("", !0),
      p(o).dropPicker ? (b(), ue(SB, {
        key: 7,
        items: p(o).catalog,
        x: p(o).dropPicker.x,
        y: p(o).dropPicker.y,
        onPick: p(o).dropPickerPick,
        onClose: p(o).closeDropPicker
      }, null, 8, ["items", "x", "y", "onPick", "onClose"])) : Y("", !0),
      p(o).paneMenu ? (b(), C(de, { key: 8 }, [
        v("div", {
          class: "wf-ctx-backdrop",
          onClick: f[5] || (f[5] = //@ts-ignore
          (...h) => p(o).closePaneMenu && p(o).closePaneMenu(...h)),
          onContextmenu: f[6] || (f[6] = Re(
            //@ts-ignore
            (...h) => p(o).closePaneMenu && p(o).closePaneMenu(...h),
            ["prevent"]
          ))
        }, null, 32),
        v("div", {
          ref_key: "paneMenuEl",
          ref: l,
          class: "wf-ctx",
          role: "menu",
          tabindex: "-1",
          style: Ge({ left: p(o).paneMenu.x + "px", top: p(o).paneMenu.y + "px" }),
          onKeydown: f[10] || (f[10] = //@ts-ignore
          (...h) => p(o).onMenuKeyDown && p(o).onMenuKeyDown(...h))
        }, [
          v("button", {
            class: "wf-ctx-item",
            role: "menuitem",
            onClick: f[7] || (f[7] = //@ts-ignore
            (...h) => p(o).menuAddStep && p(o).menuAddStep(...h))
          }, [
            V(p(se), {
              icon: "tabler:search",
              "aria-hidden": "true"
            }),
            f[33] || (f[33] = me(" Add step…", -1))
          ]),
          v("button", {
            class: "wf-ctx-item",
            role: "menuitem",
            onClick: f[8] || (f[8] = //@ts-ignore
            (...h) => p(o).menuAddNote && p(o).menuAddNote(...h))
          }, [
            V(p(se), {
              icon: "tabler:note",
              "aria-hidden": "true"
            }),
            f[34] || (f[34] = me(" Add note", -1))
          ]),
          v("button", {
            class: "wf-ctx-item",
            role: "menuitem",
            onClick: f[9] || (f[9] = //@ts-ignore
            (...h) => p(o).menuAddFrame && p(o).menuAddFrame(...h))
          }, [
            V(p(se), {
              icon: "tabler:frame",
              "aria-hidden": "true"
            }),
            f[35] || (f[35] = me(" Add frame", -1))
          ])
        ], 36)
      ], 64)) : Y("", !0),
      p(o).nodeMenu ? (b(), C(de, { key: 9 }, [
        v("div", {
          class: "wf-ctx-backdrop",
          onClick: f[11] || (f[11] = //@ts-ignore
          (...h) => p(o).closeNodeMenu && p(o).closeNodeMenu(...h)),
          onContextmenu: f[12] || (f[12] = Re(
            //@ts-ignore
            (...h) => p(o).closeNodeMenu && p(o).closeNodeMenu(...h),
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
          style: Ge({ left: p(o).nodeMenu.x + "px", top: p(o).nodeMenu.y + "px" }),
          onKeydown: f[16] || (f[16] = //@ts-ignore
          (...h) => p(o).onMenuKeyDown && p(o).onMenuKeyDown(...h))
        }, [
          v("button", {
            type: "button",
            class: "wf-ctx-item",
            role: "menuitem",
            disabled: p(o).nodeMenuLocked,
            onClick: f[13] || (f[13] = //@ts-ignore
            (...h) => p(o).nodeMenuCopy && p(o).nodeMenuCopy(...h))
          }, [
            V(p(se), {
              icon: "tabler:copy",
              "aria-hidden": "true"
            }),
            f[36] || (f[36] = v("span", null, "Copy", -1)),
            f[37] || (f[37] = v("kbd", { class: "wf-ctx-kbd" }, "⌘C", -1))
          ], 8, iV),
          v("button", {
            type: "button",
            class: "wf-ctx-item",
            role: "menuitem",
            disabled: p(o).nodeMenuLocked,
            onClick: f[14] || (f[14] = //@ts-ignore
            (...h) => p(o).nodeMenuDuplicate && p(o).nodeMenuDuplicate(...h))
          }, [
            V(p(se), {
              icon: "tabler:squares-diagonal",
              "aria-hidden": "true"
            }),
            f[38] || (f[38] = v("span", null, "Duplicate", -1)),
            f[39] || (f[39] = v("kbd", { class: "wf-ctx-kbd" }, "⌘D", -1))
          ], 8, rV),
          f[42] || (f[42] = v("div", {
            class: "wf-ctx-sep",
            role: "separator"
          }, null, -1)),
          v("button", {
            type: "button",
            class: "wf-ctx-item wf-ctx-item--danger",
            role: "menuitem",
            disabled: p(o).nodeMenuLocked,
            onClick: f[15] || (f[15] = //@ts-ignore
            (...h) => p(o).nodeMenuDelete && p(o).nodeMenuDelete(...h))
          }, [
            V(p(se), {
              icon: "tabler:trash",
              "aria-hidden": "true"
            }),
            f[40] || (f[40] = v("span", null, "Delete", -1)),
            f[41] || (f[41] = v("kbd", { class: "wf-ctx-kbd" }, "⌫", -1))
          ], 8, sV)
        ], 36)
      ], 64)) : Y("", !0),
      V(p(lb), { position: "top-center" }),
      p(o).viewingRun ? (b(), ue(p(Xe), {
        key: 10,
        class: "wf-banner wf-banner--run",
        pt: { content: { class: "wf-run-notice-content" }, text: { class: "wf-run-notice-body" } },
        severity: "info",
        closable: !1
      }, {
        default: ae(() => [
          V(p($t), {
            class: "wf-run-version-tag",
            severity: p(Lo)(p(o).viewingRun.flow_ref?.version ?? 0).kind === "published" ? "secondary" : "warn",
            value: p(Lo)(p(o).viewingRun.flow_ref?.version ?? 0).label,
            title: p(Lo)(p(o).viewingRun.flow_ref?.version ?? 0).title
          }, null, 8, ["severity", "value", "title"]),
          v("span", {
            class: "wf-run-notice-text",
            title: `Viewing run ${p(mr)(p(o).viewingRun.run_id)} · ${p(so)(p(Wo)(p(o).viewingRun))} · started ${p(Gt)(p(o).viewingRun.started_at)} — read-only.`
          }, "Viewing run " + j(p(mr)(p(o).viewingRun.run_id)) + " · " + j(p(so)(p(Wo)(p(o).viewingRun))) + " · started " + j(p(Gt)(p(o).viewingRun.started_at)) + " — read-only.", 9, aV),
          V(p(ye), {
            class: "wf-run-notice-action",
            onClick: p(o).stopRun
          }, {
            default: ae(() => [...f[43] || (f[43] = [
              me("Back to editing", -1)
            ])]),
            _: 1
          }, 8, ["onClick"])
        ]),
        _: 1
      })) : Y("", !0),
      p(o).error ? (b(), ue(p(Xe), {
        key: 11,
        class: "wf-banner wf-banner--error",
        pt: { content: { class: "wf-err-content" } },
        severity: "error",
        closable: "",
        onClose: f[17] || (f[17] = (h) => p(o).error = "")
      }, {
        default: ae(() => [
          v("span", null, j(p(o).errorView.message), 1),
          p(o).errorView.code ? (b(), C("span", lV, j(p(o).errorView.code), 1)) : Y("", !0)
        ]),
        _: 1
      })) : Y("", !0),
      v("div", uV, [
        p(o).paletteOpen && !p(o).viewingRun ? (b(), ue(U3, {
          key: 0,
          items: p(o).catalog,
          loading: p(o).catalogLoading || p(o).loading && !p(o).documentReady,
          errors: p(o).catalogErrors,
          onPlace: p(o).placeItem,
          onPlaceNote: f[18] || (f[18] = () => p(o).placeNote()),
          onPlaceFrame: f[19] || (f[19] = () => p(o).placeFrame())
        }, null, 8, ["items", "loading", "errors", "onPlace"])) : Y("", !0),
        v("main", {
          ref_key: "canvasEl",
          ref: s,
          class: _e(["wf-canvas", { "wf--space-pan": p(o).spacePanning }]),
          onDrop: f[22] || (f[22] = //@ts-ignore
          (...h) => p(o).onDrop && p(o).onDrop(...h)),
          onDragover: f[23] || (f[23] = //@ts-ignore
          (...h) => p(o).onDragOver && p(o).onDragOver(...h)),
          onMousemove: f[24] || (f[24] = //@ts-ignore
          (...h) => p(o).onCanvasMouseMove && p(o).onCanvasMouseMove(...h))
        }, [
          p(o).dragGuideScreen && (p(o).dragGuideScreen.x != null || p(o).dragGuideScreen.y != null) ? (b(), C("svg", cV, [
            p(o).dragGuideScreen.x != null ? (b(), C("line", {
              key: 0,
              class: "wf-snap-guide",
              x1: p(o).dragGuideScreen.x,
              y1: "0",
              x2: p(o).dragGuideScreen.x,
              y2: "100%"
            }, null, 8, dV)) : Y("", !0),
            p(o).dragGuideScreen.y != null ? (b(), C("line", {
              key: 1,
              class: "wf-snap-guide",
              x1: "0",
              y1: p(o).dragGuideScreen.y,
              x2: "100%",
              y2: p(o).dragGuideScreen.y
            }, null, 8, fV)) : Y("", !0)
          ])) : Y("", !0),
          V(p(Dh), {
            id: p(o).flowId,
            nodes: p(o).flowNodes,
            "onUpdate:nodes": f[20] || (f[20] = (h) => p(o).flowNodes = h),
            edges: p(o).flowEdges,
            "onUpdate:edges": f[21] || (f[21] = (h) => p(o).flowEdges = h),
            "node-types": p(o).nodeTypes,
            "edge-types": p(o).edgeTypes,
            "connection-line-style": p(o).connectLineStyle(),
            "is-valid-connection": p(o).isValidConnection,
            "only-render-visible-elements": !0,
            "edges-updatable": !p(o).viewingRun,
            "selection-key-code": p(o).spacePanning ? null : "Shift",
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
            onNodeClick: p(o).onNodeClick,
            onEdgeClick: p(o).onEdgeClick,
            onPaneClick: p(o).onPaneClick,
            onPaneContextMenu: p(o).onPaneContextMenu,
            onNodeContextMenu: p(o).onNodeContextMenu,
            onConnectStart: p(o).onConnectStart,
            onConnect: p(o).onConnect,
            onEdgeUpdate: p(o).onEdgeUpdate,
            onConnectEnd: p(o).onConnectEnd,
            onNodeDragStart: p(o).onNodeDragStart,
            onNodeDrag: p(o).onNodeDrag,
            onNodeDragStop: p(o).onNodeDragStop,
            onEdgeMouseEnter: p(o).onEdgeMouseEnter,
            onEdgeMouseLeave: p(o).onEdgeMouseLeave,
            onMove: p(o).onViewportMove
          }, {
            default: ae(() => [
              V(p(Wv), {
                "pattern-color": "var(--wf-dot)",
                gap: 20,
                size: 1.25
              }),
              V(p(YO), {
                position: "bottom-left",
                "show-interactive": !1
              }),
              p(o).inspectorVisible ? Y("", !0) : (b(), ue(p(M3), {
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
          p(o).dragHudText ? (b(), C("div", pV, j(p(o).dragHudText), 1)) : Y("", !0),
          p(o).portPopoverModel ? (b(), ue(oV, {
            key: 2,
            "node-id": p(o).portPopoverModel.nodeId,
            "port-id": p(o).portPopoverModel.portId,
            "port-label": p(o).portPopoverModel.portLabel,
            tone: p(o).portPopoverModel.tone,
            connections: p(o).portPopoverModel.connections,
            "route-targets": p(o).portPopoverModel.routeTargets,
            "quick-steps": p(o).portPopoverModel.quickSteps,
            left: p(o).portPopoverModel.left,
            top: p(o).portPopoverModel.top,
            "caret-side": p(o).portPopoverModel.caretSide,
            "read-only": !!p(o).viewingRun,
            onClose: p(o).closePortPopover,
            onJumpNode: p(o).portJumpToNode,
            onEditEdge: p(o).portEditEdge,
            onDisconnectEdge: p(o).portDisconnectEdge,
            onConnectExisting: p(o).portConnectExisting,
            onInsertStep: p(o).portInsertStep
          }, null, 8, ["node-id", "port-id", "port-label", "tone", "connections", "route-targets", "quick-steps", "left", "top", "caret-side", "read-only", "onClose", "onJumpNode", "onEditEdge", "onDisconnectEdge", "onConnectExisting", "onInsertStep"])) : Y("", !0),
          p(o).isEmpty ? (b(), C("div", hV, [...f[44] || (f[44] = [
            bw('<div class="wf-empty-flow" aria-hidden="true"><span class="wf-gnode wf-gnode--start"></span><span class="wf-gwire"></span><span class="wf-gnode wf-gnode--block"></span><span class="wf-gwire"></span><span class="wf-gnode wf-gnode--block"></span></div><p class="wf-empty-title">Add your first step</p><p class="wf-empty-sub">Drag a Start or Block from the left — or press ⌘K to search.</p>', 3)
          ])])) : Y("", !0),
          p(o).viewingRun && p(o).failedNode ? (b(), C("div", vV, [
            V(p(se), {
              icon: "tabler:alert-triangle",
              "aria-hidden": "true"
            }),
            v("span", gV, [
              v("strong", null, j(p(o).failedNodeTitle), 1),
              f[45] || (f[45] = me(" failed", -1)),
              p(o).failedReason ? (b(), C("span", mV, ": " + j(p(o).failedReason), 1)) : Y("", !0),
              f[46] || (f[46] = me(".", -1))
            ]),
            V(p(ye), {
              severity: "secondary",
              outlined: "",
              onClick: p(o).openFailedDetails
            }, {
              default: ae(() => [
                V(p(se), {
                  icon: "tabler:list-search",
                  "aria-hidden": "true"
                }),
                f[47] || (f[47] = v("span", null, "View details", -1))
              ]),
              _: 1
            }, 8, ["onClick"])
          ])) : Y("", !0),
          p(o).connectStatus && p(o).connectStatus !== "neutral" && p(o).connectHintPosition ? (b(), C("div", {
            key: 5,
            class: _e(["wf-connect-hint", `is-${p(o).connectStatus}`]),
            style: Ge({ left: p(o).connectHintPosition.left + "px", top: p(o).connectHintPosition.top + "px" })
          }, [
            V(p(se), {
              icon: p(o).connectStatus === "ok" ? "tabler:plug-connected" : p(o).connectStatus === "warn" ? "tabler:wand" : "tabler:plug-connected-x",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            v("span", null, j(p(o).connectStatus === "ok" ? "Compatible" : p(o).connectStatus === "warn" ? p(o).connectMessage || "Needs a mapping" : p(o).connectMessage || "Incompatible"), 1)
          ], 6)) : Y("", !0),
          (b(!0), C(de, null, Me(p(o).autoMapAnchored, (h) => (b(), ue(X6, {
            key: h.id,
            entry: h.entry,
            style: Ge({ left: h.left + "px", top: h.top + "px", visibility: h.placed ? "visible" : "hidden", "--wf-overlay-max-height": h.maxHeight + "px" }),
            onMeasure: (w) => p(o).measureAuto(h.id, w),
            onOpen: p(o).openAutoMapped,
            onDismiss: p(o).dismissAutoMapped
          }, null, 8, ["entry", "style", "onMeasure", "onOpen", "onDismiss"]))), 128)),
          p(o).pendingEdge && p(o).pendingAnchor ? (b(), ue(P6, {
            key: p(o).pendingEdge.id,
            "workflow-id": p(i),
            edge: p(o).pendingEdge,
            "available-steps": p(o).availableSteps,
            style: Ge({ left: p(o).pendingAnchor.left + "px", top: p(o).pendingAnchor.top + "px", visibility: p(o).pendingOverlaySize ? "visible" : "hidden", "--wf-overlay-max-height": p(o).pendingAnchor.maxHeight + "px" }),
            onMeasure: p(o).measurePending,
            onAccept: p(o).acceptPending,
            onSuggestNode: p(o).showSuggestedNode,
            onOpenMapper: p(o).openPendingMapper,
            onDismiss: p(o).dismissPending
          }, null, 8, ["workflow-id", "edge", "available-steps", "style", "onMeasure", "onAccept", "onSuggestNode", "onOpenMapper", "onDismiss"])) : Y("", !0),
          p(o).loading ? (b(), C("div", yV, [
            V(p(xt), {
              class: "wf-status-spinner",
              "stroke-width": "4",
              "aria-label": "Loading workflow canvas"
            })
          ])) : Y("", !0)
        ], 34),
        !p(o).panelOpen && (p(o).hasSelection || p(o).viewingRun) ? (b(), ue(p(ye), {
          key: 1,
          class: "wf-panel-rail",
          text: "",
          rounded: "",
          severity: "secondary",
          title: "Show inspector",
          "aria-label": "Show inspector",
          onClick: p(o).openInspector
        }, {
          default: ae(() => [
            V(p(se), {
              icon: "tabler:chevron-left",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["onClick"])) : Y("", !0),
        p(o).narrowEditor ? (b(), ue(p(ab), {
          key: 2,
          class: "wf-inspector-drawer",
          visible: p(o).inspectorVisible,
          position: "right",
          modal: !0,
          dismissable: !0,
          "close-on-escape": !0,
          "show-close-icon": !1,
          style: { width: "min(356px, calc(100vw - 44px))" },
          "aria-label": "Workflow inspector",
          "onUpdate:visible": f[28] || (f[28] = (h) => {
            h || p(o).closeInspector();
          })
        }, {
          default: ae(() => [
            p(o).viewingRun ? (b(), ue(Uf, {
              key: 0,
              "workflow-id": p(i),
              run: p(o).viewingRun,
              node: p(o).selectedNode,
              "node-status": p(o).selectedRunStatus,
              "node-headers": p(o).viewingNodeHeaders,
              "pinned-output": p(o).selectedNodeHasPinnedOutput,
              "answer-route": p(o).selectedRunAnswerRoute,
              onClose: p(o).clearSelection,
              onExitRun: p(o).stopRun,
              onRerun: f[25] || (f[25] = (h) => p(o).rerunSameInput(p(o).viewingRun)),
              onTogglePin: p(o).togglePinOutput,
              onSelectNode: p(o).focusNode
            }, null, 8, ["workflow-id", "run", "node", "node-status", "node-headers", "pinned-output", "answer-route", "onClose", "onExitRun", "onTogglePin", "onSelectNode"])) : p(o).hasSelection ? (b(), ue(jf, {
              key: 1,
              "workflow-id": p(i),
              node: p(o).selectedNode,
              edge: p(o).selectedEdge,
              note: p(o).selectedNote,
              catalog: p(o).catalog,
              "edge-upstream-schema": p(o).selectedEdgeUpstream,
              "edge-downstream-schema": p(o).selectedEdgeDownstream,
              "edge-source-title": p(o).selectedEdgeSourceTitle,
              "edge-target-title": p(o).selectedEdgeTargetTitle,
              "node-upstream-schema": p(o).selectedNodeUpstream,
              "combine-branch-conflict": p(o).selectedCombineConflict,
              "node-out-edges": p(o).selectedNodeOutEdges,
              "has-pinned-output": p(o).selectedNodeHasPinnedOutput,
              "pinned-output": p(o).selectedNodePinnedOutput,
              "upstream-source-title": p(o).selectedNodeUpstreamTitle,
              "upstream-pinned-output": p(o).selectedNodeUpstreamPinnedOutput,
              "latest-run-input": p(o).selectedNodeLatestInput,
              "latest-run-output": p(o).selectedNodeLatestOutput,
              onUpdateNode: p(o).updateNode,
              onRemoveNode: p(o).removeSelectedNode,
              onUpdateEdge: p(o).updateEdge,
              onRemoveEdge: p(o).removeSelectedEdge,
              onUpdateNote: p(o).updateNote,
              onRemoveNote: p(o).removeSelectedNote,
              onClose: p(o).clearSelection,
              onTogglePin: p(o).togglePinOutput,
              onSelectNode: f[26] || (f[26] = (h) => p(o).select("node", h)),
              onSelectEdge: f[27] || (f[27] = (h) => p(o).select("edge", h))
            }, null, 8, ["workflow-id", "node", "edge", "note", "catalog", "edge-upstream-schema", "edge-downstream-schema", "edge-source-title", "edge-target-title", "node-upstream-schema", "combine-branch-conflict", "node-out-edges", "has-pinned-output", "pinned-output", "upstream-source-title", "upstream-pinned-output", "latest-run-input", "latest-run-output", "onUpdateNode", "onRemoveNode", "onUpdateEdge", "onRemoveEdge", "onUpdateNote", "onRemoveNote", "onClose", "onTogglePin"])) : Y("", !0)
          ]),
          _: 1
        }, 8, ["visible"])) : (b(), C(de, { key: 3 }, [
          p(o).panelOpen && p(o).viewingRun ? (b(), ue(Uf, {
            key: 0,
            "workflow-id": p(i),
            run: p(o).viewingRun,
            node: p(o).selectedNode,
            "node-status": p(o).selectedRunStatus,
            "node-headers": p(o).viewingNodeHeaders,
            "pinned-output": p(o).selectedNodeHasPinnedOutput,
            "answer-route": p(o).selectedRunAnswerRoute,
            onClose: p(o).clearSelection,
            onExitRun: p(o).stopRun,
            onRerun: f[29] || (f[29] = (h) => p(o).rerunSameInput(p(o).viewingRun)),
            onTogglePin: p(o).togglePinOutput,
            onSelectNode: p(o).focusNode
          }, null, 8, ["workflow-id", "run", "node", "node-status", "node-headers", "pinned-output", "answer-route", "onClose", "onExitRun", "onTogglePin", "onSelectNode"])) : p(o).panelOpen && p(o).hasSelection ? (b(), ue(jf, {
            key: 1,
            "workflow-id": p(i),
            node: p(o).selectedNode,
            edge: p(o).selectedEdge,
            note: p(o).selectedNote,
            catalog: p(o).catalog,
            "edge-upstream-schema": p(o).selectedEdgeUpstream,
            "edge-downstream-schema": p(o).selectedEdgeDownstream,
            "edge-source-title": p(o).selectedEdgeSourceTitle,
            "edge-target-title": p(o).selectedEdgeTargetTitle,
            "node-upstream-schema": p(o).selectedNodeUpstream,
            "combine-branch-conflict": p(o).selectedCombineConflict,
            "node-out-edges": p(o).selectedNodeOutEdges,
            "has-pinned-output": p(o).selectedNodeHasPinnedOutput,
            "pinned-output": p(o).selectedNodePinnedOutput,
            "upstream-source-title": p(o).selectedNodeUpstreamTitle,
            "upstream-pinned-output": p(o).selectedNodeUpstreamPinnedOutput,
            "latest-run-input": p(o).selectedNodeLatestInput,
            "latest-run-output": p(o).selectedNodeLatestOutput,
            onUpdateNode: p(o).updateNode,
            onRemoveNode: p(o).removeSelectedNode,
            onUpdateEdge: p(o).updateEdge,
            onRemoveEdge: p(o).removeSelectedEdge,
            onUpdateNote: p(o).updateNote,
            onRemoveNote: p(o).removeSelectedNote,
            onClose: p(o).clearSelection,
            onTogglePin: p(o).togglePinOutput,
            onSelectNode: f[30] || (f[30] = (h) => p(o).select("node", h)),
            onSelectEdge: f[31] || (f[31] = (h) => p(o).select("edge", h))
          }, null, 8, ["workflow-id", "node", "edge", "note", "catalog", "edge-upstream-schema", "edge-downstream-schema", "edge-source-title", "edge-target-title", "node-upstream-schema", "combine-branch-conflict", "node-out-edges", "has-pinned-output", "pinned-output", "upstream-source-title", "upstream-pinned-output", "latest-run-input", "latest-run-output", "onUpdateNode", "onRemoveNode", "onUpdateEdge", "onRemoveEdge", "onUpdateNote", "onRemoveNote", "onClose", "onTogglePin"])) : Y("", !0)
        ], 64))
      ])
    ], 34));
  }
}), bV = /* @__PURE__ */ Ce({
  __name: "WorkflowCanvas",
  props: {
    workflowId: {},
    workflowTitle: {},
    workflowFolder: {},
    runId: {}
  },
  emits: ["back", "open-workflow", "published"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = G(""), r = G(""), s = G(!1), a = W(() => (n.workflowTitle || "").trim() || o.value), l = W(() => (n.workflowFolder || "").trim() || r.value), c = new VI(), u = G(0), d = G(!0), f = G(""), h = vt(null), w = vt(null);
    let k = 0;
    function g(oe = null) {
      k += 1;
      const fe = In.value?.getRootNode();
      h.value = fe?.activeElement instanceof HTMLElement ? fe.activeElement : null, w.value = oe ?? In.value?.querySelector(
        'button[aria-label="More workflow actions"]'
      ) ?? null;
    }
    async function E() {
      const oe = k, fe = h.value, he = w.value ?? In.value?.querySelector(
        'button[aria-label="More workflow actions"]'
      ) ?? null;
      await ze();
      const Oe = In.value?.getRootNode();
      await $p({
        root: Oe ?? null,
        target: fe,
        fallback: he,
        isCurrent: () => oe === k
      }) && (k += 1, h.value = null, w.value = null);
    }
    const x = vt([]), $ = vt([]), m = G(/* @__PURE__ */ new Map()), M = G(Ef(n.workflowId));
    Ne(() => n.workflowId, (oe) => {
      M.value = Ef(oe);
    });
    const y = W(() => new Set(Object.keys(M.value)));
    function P(oe, fe) {
      const he = { ...M.value };
      oe in he && fe === void 0 || oe in he && fe !== void 0 && JSON.stringify(he[oe]) === JSON.stringify(fe) ? delete he[oe] : he[oe] = fe, M.value = he, dO(n.workflowId, he), Zt();
    }
    const N = G(null), R = G(null), A = G(null), z = W(() => A.value ? `${A.value.nodeId}:${A.value.portId}` : null);
    function O() {
      A.value && (A.value = null);
    }
    function J(oe) {
      N.value !== oe && (N.value = oe);
    }
    function _(oe) {
      R.value !== oe && (R.value = oe);
    }
    function I(oe) {
      _(String(oe.edge.id));
    }
    function S(oe) {
      R.value === String(oe.edge.id) && _(null);
    }
    const D = G(""), L = G({ x: null, y: null }), U = W(() => (u.value, c.doc.direction)), te = G([]), Q = G([]), le = G(!0), Z = W(() => {
      const oe = /* @__PURE__ */ new Map();
      for (const fe of te.value) {
        const he = String(fe.kind);
        fe.ref || he === "start" || he === "finish" || he === "error" || oe.has(he) || oe.set(he, fe.title);
      }
      return [...oe].map(([fe, he]) => ({ kind: fe, title: he }));
    }), ie = G(hp()), ne = G(""), ee = Qw(), X = wp();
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
    } = ST(), {
      selectedNodeId: T,
      selectedNoteId: H,
      selectedNode: K,
      selectedEdge: pe,
      selectedNote: $e,
      hasSelection: Ie,
      select: ke,
      clearSelection: Te,
      onNodeClick: Pe,
      onEdgeClick: Ve,
      onPaneClick: lt,
      updateNode: ft,
      updateEdge: go,
      updateNote: jn,
      removeNodeById: Sn,
      removeSelectedNode: dn,
      removeSelectedEdge: fn,
      removeEdge: pn,
      removeSelectedNote: mo,
      deleteSelection: hs
    } = xT({
      doc: () => c.doc,
      revision: u,
      readOnly: () => !!q.value,
      apply: (oe) => Xn(oe),
      openInspector: () => {
        be.value = !0;
      },
      reportError: (oe) => {
        f.value = oe;
      },
      getMultiSelectedIds: () => ks.value.filter((oe) => oe.type !== "wfContainer").map((oe) => String(oe.id)),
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
    function vs(oe) {
      O(), Jt(), Pe(oe);
    }
    function $i(oe) {
      O(), Jt(), Ve(oe);
    }
    function Ei() {
      O(), Jt(), lt();
    }
    function gs(oe, fe, he) {
      const Oe = `${oe}:${fe}`;
      if (z.value === Oe) {
        O();
        return;
      }
      c.doc.nodes[oe] && ke("node", oe), A.value = { nodeId: oe, portId: fe, rect: he };
    }
    const ms = W(() => !!q.value);
    let Rt = () => {
    };
    an(cu, {
      activePortKey: z,
      hoveredNodeId: N,
      hoveredEdgeId: R,
      readOnly: ms,
      onPortClick: gs,
      onNodeHover: J,
      onEdgeHover: _,
      onEdgeInsert: (oe, fe) => Rt(oe, fe),
      onOpenAnswerRoute: (oe) => {
        oe && ap.navigate(oe);
      }
    });
    const {
      publishBusy: Cn,
      publishedVersion: Nn,
      exportBusy: xi,
      loadPublishedState: ys,
      exportDefinition: Si,
      definitionEditSeq: ws,
      doPublish: ge
    } = OT({
      engine: c,
      workflowId: n.workflowId,
      revision: u,
      error: f,
      notice: ne,
      historyOpen: we,
      publishIssues: m,
      rebuild: Zt,
      select: ke,
      published: (oe) => i("published", { kind: "flow", id: n.workflowId, version: oe })
    }), re = { wfNode: ht(Fh), wfNote: ht(iv), wfFrame: ht(rv), wfContainer: ht(sv) }, ve = { "mapping-completeness": ht(av) }, Ze = `wf-${n.workflowId}`, { fitView: Qe, screenToFlowCoordinate: Tu, getViewport: bs, onNodesInitialized: $g, findNode: Eg, getNodes: xg, getSelectedNodes: ks, addSelectedNodes: Sg } = Ue(Ze), _s = G(0);
    function Cg() {
      if (_s.value++, !A.value) return;
      const oe = In.value, fe = A.value, he = oe?.querySelector(
        `[data-id="${CSS.escape(fe.nodeId)}"] [data-port-id="${CSS.escape(fe.portId)}"]`
      );
      if (!he) return;
      const Oe = he.getBoundingClientRect();
      Oe.width > 0 && Oe.height > 0 && (A.value = {
        ...fe,
        rect: { left: Oe.left, top: Oe.top, right: Oe.right, bottom: Oe.bottom, width: Oe.width, height: Oe.height }
      });
    }
    let Ou = !1;
    $g(() => {
      Ou || d.value || (Ou = !0, ze(() => Qe(Mi())));
    });
    const Ng = CT({
      engine: c,
      revision: u,
      selectedNode: K,
      selectedEdge: pe,
      runState: ie,
      viewingRun: q,
      error: f,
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
          tone: Ar(he.source_port, Oe?.kind)
        };
      });
    }), jg = W(() => !!K.value && K.value.id in M.value), Gg = W(() => K.value ? M.value[K.value.id] : void 0), Au = W(() => {
      u.value;
      const oe = K.value;
      if (!oe) return null;
      const fe = Object.values(c.doc.edges).filter((he) => he.target_id === oe.id);
      return fe.length && c.doc.nodes[fe[0].source_id] || null;
    }), Yg = W(() => {
      const oe = Au.value;
      return oe ? tt(oe.title, oe.ref) : "";
    }), Xg = W(() => {
      const oe = Au.value;
      return oe && oe.id in M.value ? M.value[oe.id] : void 0;
    }), Kg = W(() => {
      u.value, _s.value;
      const oe = A.value;
      if (!oe) return null;
      const fe = c.doc.nodes[oe.nodeId];
      if (!fe) return null;
      const he = wo.value?.getBoundingClientRect(), Oe = Ht(fe), Ke = Lt(oe.portId) ? "Failed" : Oe.find((Fe) => Fe.id === oe.portId)?.label || (fe.kind === "start" ? "Start" : "Result"), Je = uu(oe.portId, fe.kind === "start" ? "start" : void 0), pt = Object.values(c.doc.edges).filter((Fe) => Fe.source_id === oe.nodeId && (Fe.source_port || "") === oe.portId).map((Fe) => {
        const vn = c.doc.nodes[Fe.target_id];
        return {
          edgeId: Fe.id,
          targetId: Fe.target_id,
          targetTitle: vn ? tt(vn.title, vn.ref) : Fe.target_id,
          mappingSummary: Fe.transform ? Fe.transform : Lt(oe.portId) ? "code, message → error" : "Pass-through"
        };
      }), hn = new Set(pt.map((Fe) => Fe.targetId)), _o = Object.values(c.doc.nodes).filter((Fe) => Fe.id !== oe.nodeId && Fe.kind !== "start" && !hn.has(Fe.id)).sort((Fe, vn) => {
        const iw = Lt(oe.portId) ? Fe.kind === "error" ? 0 : Fe.kind === "finish" ? 1 : 2 : Fe.kind === "finish" ? 0 : Fe.kind === "error" ? 2 : 1, rw = Lt(oe.portId) ? vn.kind === "error" ? 0 : vn.kind === "finish" ? 1 : 2 : vn.kind === "finish" ? 0 : vn.kind === "error" ? 2 : 1;
        return iw - rw;
      }).map((Fe) => ({
        nodeId: Fe.id,
        title: tt(Fe.title, Fe.ref),
        kind: Fe.kind,
        icon: Fe.icon || qo(Fe.kind, Fe.ref).icon
      })), Os = te.value.filter((Fe) => Fe.kind !== "start" && Fe.kind !== "finish" && Fe.kind !== "error"), Ai = 260, Jy = 260, Qy = he ? oe.rect.right - he.left + 20 : oe.rect.right + 20, ew = he ? oe.rect.top - he.top - 42 : oe.rect.top - 42, tw = he ? he.width : window.innerWidth, nw = he ? he.height : window.innerHeight;
      let As = Qy, ec = "left";
      As + Ai > tw - 14 && (As = Math.max(12, (he ? oe.rect.left - he.left : oe.rect.left) - Ai - 20), ec = "right");
      const ow = Math.max(12, Math.min(nw - Jy - 14, ew));
      return {
        nodeId: oe.nodeId,
        portId: oe.portId,
        portLabel: Ke,
        tone: Je,
        connections: pt,
        routeTargets: _o,
        quickSteps: Os,
        left: As,
        top: ow,
        caretSide: ec
      };
    });
    function Zg(oe) {
      O(), c.doc.nodes[oe] && ke("node", oe);
    }
    function Jg(oe) {
      O(), c.doc.edges[oe] && ke("edge", oe);
    }
    function Qg(oe) {
      pn(oe), Zt();
    }
    function em(oe) {
      const fe = A.value;
      if (!fe) return;
      const he = c.doc.nodes[fe.nodeId], Oe = he ? Ht(he) : [], Ke = Oe.length > 1 || (Oe[0]?.id ?? "") !== "", Je = fe.portId || (Ke ? Oe[0]?.id : U.value === "LR" ? "out-right" : "out-bottom");
      Ti({
        source: fe.nodeId,
        sourceHandle: Je || null,
        target: oe,
        targetHandle: null
      }), O();
    }
    function tm(oe, fe) {
      const he = A.value;
      if (!he) return;
      const Oe = sn(c.doc, U.value), Ke = Oe[he.nodeId] || { x: 120, y: 120 };
      if (fe && c.doc.edges[fe]) {
        const Je = c.doc.edges[fe], pt = Oe[Je.target_id] || { x: Ke.x, y: Ke.y + 160 }, hn = { x: Math.round((Ke.x + pt.x) / 2), y: Math.round((Ke.y + pt.y) / 2) };
        Ii(oe, hn, { edge: fe });
      } else {
        const Je = { x: Ke.x + (Lt(he.portId) ? 280 : 0), y: Ke.y + 140 }, pt = Ii(oe, Je), hn = c.doc.nodes[he.nodeId], _o = hn ? Ht(hn) : [], Os = _o.length > 1 || (_o[0]?.id ?? "") !== "", Ai = he.portId || (Os ? _o[0]?.id : U.value === "LR" ? "out-right" : "out-bottom");
        Ti({
          source: he.nodeId,
          sourceHandle: Ai || null,
          target: pt,
          targetHandle: null
        });
      }
      O();
    }
    function Zt(oe = !1) {
      Uw(c.doc.nodes, te.value);
      const fe = ie.value.active || !!q.value, he = Av(
        c.doc,
        fe ? ie.value : void 0,
        U.value,
        m.value,
        !!q.value,
        {
          pinnedOutputIds: y.value
        }
      );
      Sm(new Set(he.flowEdges.map((Oe) => String(Oe.id)))), Cm(he.flowEdges), x.value = he.flowNodes, $.value = he.flowEdges, u.value++, oe && ze(() => requestAnimationFrame(() => requestAnimationFrame(() => {
        try {
          Qe(Mi());
        } catch {
        }
      })));
    }
    let yo = null, $s = !1, Es = !1, Gn = null, Ci = "";
    const Ni = G(!1);
    async function nm() {
      try {
        if (!Gn) {
          const fe = await lp("/api/v1/user/me"), he = vr(fe.user), Oe = String(he.id || he.email || "");
          if (!Oe) throw new Error("Unable to identify the Workflow editor session.");
          Ci = `${Oe}:${n.workflowId}`, await qI(Ci), Gn = new UI(Oe, n.workflowId, localStorage);
        }
        const oe = await pp(n.workflowId);
        if (c.reset(oe), !Ni.value) {
          const fe = Gn.read(c.doc);
          Gn.write(fe), Ni.value = !0, WI(Ci, Yn);
          for (const he of fe) Yn(he);
        }
        m.value = /* @__PURE__ */ new Map(), f.value = "", Zt(Es), Es = !1;
      } catch (oe) {
        f.value = qe(oe, "Couldn’t load this Workflow.");
      }
    }
    function xs(oe = !1) {
      return Es ||= oe, yo ? ($s = !0, yo) : (yo = (async () => {
        d.value = !0;
        do
          $s = !1, await nm();
        while ($s);
        d.value = !1, yo = null;
      })(), yo);
    }
    async function om() {
      try {
        const fe = (await Bl()).find((he) => he.id === n.workflowId);
        if (!fe) return;
        fe.title && (o.value = fe.title), (fe.breadcrumb || fe.parent_name) && (r.value = fe.breadcrumb || fe.parent_name || ""), s.value = fe.has_draft_changes === !0;
      } catch {
      }
    }
    je(() => {
      om();
    });
    const Yn = FI({
      checkpoint: (oe) => {
        if (!Gn) throw new Error("Workflow edits are not ready to save.");
        Gn.write(oe);
      },
      engine: c,
      request: async (oe) => {
        const fe = await fp(n.workflowId, oe);
        return f.value = "", fe;
      },
      rebuild: Zt,
      recover: async (oe) => {
        const fe = qe(oe, "Couldn’t save the change.");
        await xs(), f.value = fe;
      }
    });
    jI(Yn, () => Ci);
    async function Ru(oe) {
      await Yn.flush() && oe();
    }
    async function Xn(oe, fe = !1) {
      if (q.value)
        return f.value = "Exit run view to edit this Workflow.", !1;
      if (!oe.length) return !1;
      if (!Ni.value)
        return f.value = "Wait for Workflow edits to finish loading.", !1;
      try {
        return await Yn(oe, fe);
      } catch (he) {
        return f.value = qe(he, "Couldn’t preserve the pending change."), !1;
      }
    }
    async function Du(oe) {
      if (!q.value && !(oe === "undo" && !c.doc.canUndo) && !(oe === "redo" && !c.doc.canRedo))
        try {
          if (!await Yn.flush()) return;
          c.applyResponse(await (oe === "undo" ? qw : Ww)(n.workflowId)), Zt(), await xs();
        } catch (fe) {
          f.value = qe(fe, oe === "undo" ? "Nothing to undo." : "Nothing to redo.");
        }
    }
    let Pu = async () => !1;
    const { canvasEl: wo, placeItem: Ii, placeNote: Lu, placeFrame: Bu, onDrop: im, onDragOver: rm } = pT({
      engine: c,
      layoutDir: U,
      apply: Xn,
      select: ke,
      catalog: te,
      getViewport: bs,
      screenToFlowCoordinate: Tu
    }), { onNodeDragStop: sm, runAutoLayout: am, toggleDir: lm, fit: Vu } = BT({
      engine: c,
      layoutDir: U,
      viewingRun: q,
      canvasEl: wo,
      apply: Xn,
      prepareCanvasAction: () => Pu(),
      fitView: Qe,
      canvasFitOptions: Mi
    });
    let bo = null;
    function um(oe) {
      O(), Jt();
      const fe = oe.nodes?.length ? oe.nodes : oe.node ? [oe.node] : [], he = new Set(fe.map((Oe) => String(Oe.id)));
      bo = gf(c.doc, U.value, he);
    }
    function cm(oe) {
      const fe = oe.node;
      if (!fe) return;
      O();
      const he = String(fe.id), Oe = c.doc.nodes[he], Ke = Oe ? tt(Oe.title, Oe.ref) : he, Je = Math.round(fe.position.x), pt = Math.round(fe.position.y);
      D.value = `Dragging “${Ke}” · x: ${Je}, y: ${pt}`, bo || (bo = gf(c.doc, U.value, /* @__PURE__ */ new Set([he])));
      const hn = Oe ? Yt(Oe) : { width: 268, height: 96 };
      L.value = bT(he, fe.position, hn, bs(), bo);
    }
    function dm(oe) {
      bo = null, D.value = "", L.value = { x: null, y: null }, sm(oe);
    }
    function Mi(oe = 250) {
      const fe = wo.value?.getBoundingClientRect().width || 0, he = typeof document > "u" ? 1 : Number.parseFloat(getComputedStyle(document.documentElement).zoom || "1") || 1;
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
      pendingEdge: Fu,
      autoMapped: bm,
      intentRev: km,
      dismissPending: zu,
      acceptPending: _m,
      openPendingMapper: $m,
      dismissAutoMapped: Em,
      openAutoMapped: xm,
      clearIntentOverlays: Ss,
      pruneIntent: Sm,
      decorateEdges: Cm
    } = sT({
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
    } = FT({
      engine: c,
      revision: u,
      layoutDir: U,
      clearIntentOverlays: Ss,
      rememberOverlayInvoker: g,
      restoreOverlayFocusFallback: E,
      onConnect: Ti
    }), {
      pendingOverlaySize: Pm,
      pendingAnchor: Lm,
      autoMapAnchored: Bm,
      connectHintPosition: Vm,
      measurePending: Fm,
      measureAuto: zm
    } = KT({
      engine: c,
      flowNodes: x,
      canvasEl: wo,
      findNode: Eg,
      getViewport: bs,
      revision: u,
      viewportRevision: _s,
      intentRevision: km,
      pendingEdge: Fu,
      autoMapped: bm,
      connectXY: hm,
      rebuild: Zt
    }), {
      latestRun: ko,
      runsOpen: Cs,
      runRows: Hm,
      runsLoading: Um,
      runsError: qm,
      simOpen: Ns,
      simBusy: Wm,
      simInput: jm,
      simInputKey: Gm,
      simError: Ym,
      simInputValid: Xm,
      startInputSchema: Km,
      startHasFields: Zm,
      canRunSimulate: Jm,
      stopRun: Qm,
      seedLatestRun: ey,
      toggleRuns: ty,
      viewRun: Hu,
      openSim: ny,
      closeSim: oy,
      rerunSameInput: iy,
      onSimInput: ry,
      onSimValid: sy,
      runSimulate: ay
    } = wT({
      engine: c,
      workflowId: n.workflowId,
      rev: u,
      runState: ie,
      viewingRun: q,
      viewingNodeHeaders: ce,
      rebuild: Zt,
      clearSelection: Te,
      error: f,
      panelOpen: be,
      historyOpen: we
    });
    je(() => {
      ey();
    });
    const Kn = G({}), Oi = /* @__PURE__ */ new Map();
    Ne(() => [n.workflowId, ko.value?.run_id], () => {
      Kn.value = {}, Oi.clear();
    }), Ne(() => [K.value?.id, ko.value?.run_id, !!q.value], async ([oe, fe, he]) => {
      if (!oe || !fe || he) return;
      const Oe = `${fe}:${oe}`;
      if (Oe in Kn.value) return;
      const Ke = (Oi.get(Oe) || 0) + 1;
      Oi.set(Oe, Ke);
      try {
        const Je = await ql(n.workflowId, fe, oe);
        if (Oi.get(Oe) !== Ke || ko.value?.run_id !== fe) return;
        const pt = vp(Je);
        Kn.value = {
          ...Kn.value,
          [Oe]: { input: pt.input ?? void 0, output: pt.output ?? void 0 }
        };
      } catch {
      }
    }, { immediate: !0 });
    const ly = W(() => {
      const oe = K.value, fe = ko.value?.run_id;
      if (!(!oe || !fe))
        return Kn.value[`${fe}:${oe.id}`]?.input;
    }), uy = W(() => {
      const oe = K.value, fe = ko.value;
      if (!oe || !fe) return;
      const he = Kn.value[`${fe.run_id}:${oe.id}`]?.output;
      return he !== void 0 ? he : oe.kind === "finish" ? fe.output : void 0;
    }), cy = W(() => K.value ? ie.value.answerRoute?.[K.value.id] : void 0);
    function dy(oe) {
      c.doc.nodes[oe] && (ke("node", oe), ze(() => {
        try {
          Qe({ nodes: [oe], padding: 0.4, duration: 220, maxZoom: 1.2 });
        } catch {
        }
      }));
    }
    const Is = G(null);
    let Ms = 0;
    function Uu(oe) {
      if (oe)
        return c.doc.nodes[oe] ? { nodeIds: [oe], noteIds: [] } : c.doc.notes[oe] ? { nodeIds: [], noteIds: [oe] } : { nodeIds: [], noteIds: [] };
      const fe = ks.value.filter((Je) => Je.type !== "wfContainer").map((Je) => String(Je.id)), he = fe.length ? fe : [T.value, H.value].filter((Je) => !!Je), Oe = he.filter((Je) => Je in c.doc.nodes), Ke = he.filter((Je) => Je in c.doc.notes);
      return { nodeIds: Oe, noteIds: Ke };
    }
    function qu(oe) {
      if (q.value) return;
      const { nodeIds: fe, noteIds: he } = Uu(oe), Oe = Lv(c.doc, U.value, fe, he);
      Oe && (Is.value = Oe, Ms = 0);
    }
    async function fy() {
      q.value || !Is.value || (Ms += 1, await mf(
        Bv(Is.value, Ms),
        Xn,
        ke,
        (oe) => {
          f.value = qe(oe, "Couldn’t paste the selection.");
        }
      ));
    }
    async function Wu(oe) {
      if (q.value) return;
      const { nodeIds: fe, noteIds: he } = Uu(oe), Oe = $T(c.doc, U.value, fe, he);
      Oe && await mf(
        Oe,
        Xn,
        ke,
        (Ke) => {
          f.value = qe(Ke, "Couldn’t duplicate the selection.");
        }
      );
    }
    function py() {
      const oe = xg.value.filter((fe) => fe.selectable !== !1);
      oe.length && Sg(oe);
    }
    const {
      openShare: hy,
      toggleHistory: vy,
      closeHistory: gy,
      openAddTrigger: my,
      closeAddTrigger: yy,
      openSim: ju,
      closeRunDialog: wy,
      toggleRuns: by,
      closeRuns: ky
    } = LT({
      workflowId: n.workflowId,
      shareOpen: B,
      shareHost: F,
      historyOpen: we,
      addTriggerOpen: xe,
      runsOpen: Cs,
      simOpen: Ns,
      publishedVersion: Nn,
      error: f,
      clearIntentOverlays: Ss,
      rememberOverlayInvoker: g,
      restoreOverlayFocusFallback: E,
      openRunDialog: ny,
      closeSim: oy,
      toggleRunsPanel: ty
    }), Ts = G(!1);
    function _y(oe = null) {
      !Nn.value || q.value || (Ss(), g(oe), Ts.value = !0, we.value = !1, Cs.value = !1, Ns.value = !1, xe.value = !1);
    }
    function $y() {
      Ts.value = !1, E();
    }
    let Gu = () => !1;
    const { rootEl: In, spacePanning: Ey, onKeyDown: xy, focusPaletteSearch: Sy } = yT({
      deleteSelection: hs,
      runHistory: Du,
      paletteOpen: Ae,
      hasSelection: Ie,
      clearSelection: Te,
      dismissOpenMenu: () => Gu(),
      copySelection: () => qu(),
      pasteSelection: () => {
        fy();
      },
      duplicateSelection: () => {
        Wu();
      },
      selectAll: py,
      runWorkflow: () => {
        q.value || ju();
      },
      fit: () => Vu(),
      zoomSelection: () => {
        const oe = ks.value.map((fe) => fe.id);
        oe.length && Qe({ nodes: oe, padding: 0.4, duration: 200, maxZoom: 1.2 });
      }
    }), {
      paneMenu: Yu,
      nodeMenu: Mn,
      paneMenuEl: Cy,
      nodeMenuEl: Ny,
      onPaneContextMenu: Iy,
      onNodeContextMenu: My,
      closePaneMenu: Xu,
      closeNodeMenu: Jt,
      onMenuKeyDown: Ty,
      menuAddStep: Oy,
      menuAddNote: Ay,
      menuAddFrame: Ry,
      dropPicker: Ku,
      openEdgeInsertPicker: Dy,
      onConnectStart: Py,
      onConnect: Ly,
      onConnectEnd: By,
      closeDropPicker: Zu,
      dropPickerPick: Vy
    } = WT({
      viewingRun: q,
      catalog: te,
      paletteOpen: Ae,
      screenToFlowCoordinate: Tu,
      placeItem: Ii,
      placeNote: Lu,
      placeFrame: Bu,
      focusPaletteSearch: Sy,
      onConnect: Ti,
      settleConnectHint: ym,
      onSelectNode: (oe) => {
        c.doc.nodes[oe] && ke("node", oe);
      }
    });
    Gu = () => Mn.value ? (Jt(), !0) : Yu.value ? (Xu(), !0) : Ku.value ? (Zu(), !0) : !1, Rt = Dy;
    const Fy = W(() => (u.value, Mn.value && c.doc.nodes[Mn.value.nodeId] || null)), zy = W(() => {
      const oe = Fy.value;
      return !oe || hi(oe.kind) || oe.pinned === !0 || !!oe.boundary;
    });
    function Hy() {
      const oe = Mn.value?.nodeId;
      Jt(), oe && qu(oe);
    }
    function Uy() {
      const oe = Mn.value?.nodeId;
      Jt(), oe && Wu(oe);
    }
    function qy() {
      const oe = Mn.value?.nodeId;
      Jt(), oe && Sn(oe);
    }
    const Ju = ET({
      rootEl: In,
      panelOpen: be,
      paletteOpen: Ae,
      hasSelection: Ie,
      viewingRun: q,
      reframe: () => {
        try {
          Qe(Mi(180));
        } catch {
        }
      }
    }), { narrow: Wy, inspectorVisible: jy, togglePalette: Gy, openInspector: Yy, closeInspector: Xy } = Ju;
    Pu = Ju.prepareCanvasAction;
    function Ky(oe) {
      const fe = te.value.find((he) => !he.ref && String(he.kind) === oe);
      zu(), Ae.value = !0, ne.value = fe ? `Suggested step: ${fe.title}. Choose it from the palette.` : "Choose the suggested step from the palette.";
    }
    let Qu = "";
    Ne(d, async (oe) => {
      const fe = n.runId || "";
      if (!(oe || !fe || fe === Qu || f.value)) {
        Qu = fe;
        try {
          const { run: he } = await tr(n.workflowId, fe);
          Hu(he);
        } catch (he) {
          f.value = qe(he, "Couldn’t load this run.");
        }
      }
    }), uO({
      workflowId: n.workflowId,
      engine: c,
      catalog: te,
      catalogErrors: Q,
      catalogLoading: le,
      load: xs,
      loadPublishedState: ys,
      rebuild: Zt
    });
    const Zy = sp({
      rootEl: In,
      canvasEl: wo,
      shareHost: F,
      workflowTitle: a,
      workflowFolder: l,
      hasDraftChanges: s,
      runState: ie,
      viewingRun: q,
      onKeyDown: xy,
      paletteOpen: Ae,
      countLabel: zg,
      canUndo: Hg,
      canRedo: Ug,
      layoutDir: U,
      runsOpen: Cs,
      simBusy: Wm,
      publishedVersion: Nn,
      exportBusy: xi,
      historyOpen: we,
      publishBusy: Cn,
      publishedRunOpen: Ts,
      openPublishedRun: _y,
      closePublishedRun: $y,
      togglePalette: Gy,
      runHistory: Du,
      fit: Vu,
      runAutoLayout: am,
      toggleDir: lm,
      openConnections: Am,
      toggleRuns: by,
      openAddTrigger: my,
      openShare: hy,
      openSim: ju,
      exportDefinition: Si,
      toggleHistory: vy,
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
      viewRun: Hu,
      closeRuns: ky,
      simOpen: Ns,
      startInputSchema: Km,
      simInput: jm,
      simInputKey: Gm,
      startHasFields: Zm,
      simInputValid: Xm,
      simError: Ym,
      canRunSimulate: Jm,
      closeRunDialog: wy,
      runSimulate: ay,
      onSimInput: ry,
      onSimValid: sy,
      definitionEditSeq: ws,
      closeHistory: gy,
      addTriggerOpen: xe,
      closeAddTrigger: yy,
      shareOpen: B,
      dropPicker: Ku,
      catalog: te,
      dropPickerPick: Vy,
      closeDropPicker: Zu,
      paneMenu: Yu,
      paneMenuEl: Cy,
      closePaneMenu: Xu,
      onMenuKeyDown: Ty,
      menuAddStep: Oy,
      menuAddNote: Ay,
      menuAddFrame: Ry,
      nodeMenu: Mn,
      nodeMenuEl: Ny,
      nodeMenuLocked: zy,
      closeNodeMenu: Jt,
      nodeMenuCopy: Hy,
      nodeMenuDuplicate: Uy,
      nodeMenuDelete: qy,
      stopRun: Qm,
      spacePanning: Ey,
      error: f,
      errorView: Vg,
      catalogLoading: le,
      catalogErrors: Q,
      placeItem: Ii,
      placeNote: Lu,
      placeFrame: Bu,
      onDrop: im,
      onDragOver: rm,
      onCanvasMouseMove: wm,
      flowId: Ze,
      flowNodes: x,
      flowEdges: $,
      nodeTypes: re,
      edgeTypes: ve,
      connectLineStyle: vm,
      isValidConnection: gm,
      onNodeClick: vs,
      onEdgeClick: $i,
      onPaneClick: Ei,
      onPaneContextMenu: Iy,
      onNodeContextMenu: My,
      onConnectStart: Py,
      onConnect: Ly,
      onEdgeUpdate: mm,
      onConnectEnd: By,
      onNodeDragStart: um,
      onNodeDrag: cm,
      onNodeDragStop: dm,
      onEdgeMouseEnter: I,
      onEdgeMouseLeave: S,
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
      pendingEdge: Fu,
      pendingAnchor: Lm,
      availableSteps: Z,
      pendingOverlaySize: Pm,
      measurePending: Fm,
      acceptPending: _m,
      showSuggestedNode: Ky,
      openPendingMapper: $m,
      dismissPending: zu,
      loading: d,
      documentReady: Ni,
      panelOpen: be,
      hasSelection: Ie,
      openInspector: Yy,
      narrowEditor: Wy,
      inspectorVisible: jy,
      closeInspector: Xy,
      selectedNode: K,
      selectedRunStatus: Dg,
      selectedRunAnswerRoute: cy,
      viewingNodeHeaders: ce,
      clearSelection: Te,
      rerunSameInput: iy,
      focusNode: dy,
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
      updateEdge: go,
      removeSelectedEdge: fn,
      updateNote: jn,
      removeSelectedNote: mo,
      selectedNodeOutEdges: Wg,
      selectedNodeHasPinnedOutput: jg,
      selectedNodePinnedOutput: Gg,
      selectedNodeUpstreamTitle: Yg,
      selectedNodeUpstreamPinnedOutput: Xg,
      selectedNodeLatestInput: ly,
      selectedNodeLatestOutput: uy,
      togglePinOutput: P,
      select: ke,
      portPopoverModel: Kg,
      closePortPopover: O,
      portJumpToNode: Zg,
      portEditEdge: Jg,
      portDisconnectEdge: Qg,
      portConnectExisting: em,
      portInsertStep: tm,
      dragHudText: D,
      dragGuideScreen: L
    });
    return (oe, fe) => (b(), ue(wV, {
      "workflow-id": n.workflowId,
      model: p(Zy),
      onBack: fe[0] || (fe[0] = (he) => Ru(() => i("back"))),
      onOpenWorkflow: fe[1] || (fe[1] = (he) => Ru(() => i("open-workflow", he)))
    }, null, 8, ["workflow-id", "model"]));
  }
}), kV = { class: "wfp" }, _V = {
  key: 0,
  class: "wfp-state"
}, $V = {
  key: 1,
  class: "wfp-state wfp-error",
  role: "alert"
}, EV = /* @__PURE__ */ Ce({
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
        const f = vv(await pp(t.workflowId)), h = Av(f);
        a.value = h.flowNodes, l.value = h.flowEdges;
      } catch (f) {
        u.value = f instanceof Error ? f.message : "The workflow could not load.";
      } finally {
        c.value = !1;
      }
    }
    return Ne(() => t.workflowId, d, { immediate: !0 }), (f, h) => (b(), C("div", kV, [
      c.value ? (b(), C("div", _V, [
        V(p(se), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        h[0] || (h[0] = me(" Loading workflow…", -1))
      ])) : u.value ? (b(), C("div", $V, j(u.value), 1)) : (b(), ue(p(Dh), {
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
          V(p(Wv), {
            "pattern-color": "var(--wf-dot)",
            gap: 20,
            size: 1.2
          })
        ]),
        _: 1
      }, 8, ["nodes", "edges"]))
    ]));
  }
}), xV = /* @__PURE__ */ Ce({
  __name: "WorkflowBuilder",
  setup(e) {
    const t = Qf(), n = sw(), i = G(null), o = G("");
    Ne(
      () => t.value?.route,
      () => {
        i.value = null;
      }
    );
    const r = W(() => i.value ?? t.value?.route ?? ""), s = W(() => r.value.replace(/^\//, "").split("/")), a = W(() => s.value[1] === "return" ? decodeURIComponent(s.value[2] || "") : ""), l = W(() => {
      const k = /^\/?([^/]+)(?:\/(?:return|runs)\/[^/]+)?\/?$/.exec(r.value.trim()), g = k ? k[1] : "";
      return g && g !== "/" ? g : "";
    }), c = W(() => s.value[1] === "runs" ? decodeURIComponent(s.value[2] || "") : "");
    function u(k, g) {
      g !== void 0 ? o.value = g : k || (o.value = ""), i.value = k, n("navigate", { route: k });
    }
    function d() {
      a.value ? n("navigate", { route: a.value }) : u("");
    }
    function f() {
      a.value && n("navigate", { route: a.value });
    }
    const h = G(null), w = W(() => t.value?.mode === "preview");
    return (k, g) => (b(), C("div", {
      ref_key: "rootEl",
      ref: h,
      class: "wf"
    }, [
      w.value && l.value ? (b(), ue(EV, {
        key: 0,
        "workflow-id": l.value
      }, null, 8, ["workflow-id"])) : l.value ? (b(), ue(bV, {
        key: 1,
        "workflow-id": l.value,
        "workflow-title": o.value,
        "run-id": c.value,
        onBack: d,
        onOpenWorkflow: u,
        onPublished: f
      }, null, 8, ["workflow-id", "workflow-title", "run-id"])) : (b(), ue(Ok, {
        key: 2,
        onOpen: g[0] || (g[0] = (E, x) => u(E, x))
      }))
    ], 512));
  }
}), SV = {
  install(e) {
    e.use(lw), e.use(uw);
  }
}, fF = {
  rootComponent: xV,
  plugins: [aw, SV]
};
export {
  fF as mountConfig
};
