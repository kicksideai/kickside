import { u as Jf, b as Qf, a as rw, P as sw } from "./wc-runtime-BGqR6wyP.js";
import aw from "primevue/confirmationservice";
import lw from "primevue/toastservice";
import { watch as Ne, onBeforeUnmount as rt, defineComponent as Ce, ref as G, nextTick as ze, openBlock as w, createElementBlock as C, normalizeStyle as Ge, renderSlot as Ye, createCommentVNode as Y, computed as W, onMounted as je, onUpdated as uw, createElementVNode as v, createVNode as B, unref as p, normalizeClass as _e, toDisplayString as j, withCtx as le, withModifiers as Re, Fragment as de, renderList as Me, createTextVNode as me, withKeys as nt, createBlock as ce, withDirectives as Vt, createPropsRestProxy as cw, toRef as De, getCurrentScope as ep, inject as Tt, effectScope as tp, provide as an, getCurrentInstance as Wn, useAttrs as Dl, mergeProps as zo, Teleport as dw, useSlots as np, onUnmounted as fw, reactive as Pl, onScopeDispose as Qi, resolveDynamicComponent as kn, onBeforeMount as pw, shallowRef as vt, isMemoSame as hw, toValue as Le, isRef as Ll, toRefs as vw, customRef as gw, resolveComponent as op, h as We, markRaw as ht, readonly as mw, watchEffect as ip, normalizeProps as yw, vShow as Io, vModelText as pr, proxyRefs as rp, createStaticVNode as ww } from "vue";
import { on as hr, api as ho, loadByTagName as Gr, host as sp } from "@wippy-fe/proxy";
import { v as bw, l as kw } from "./cutTitle-6veEhyuz.js";
import ct from "primevue/inputtext";
import we from "primevue/button";
import Xe from "primevue/message";
import nc from "primevue/skeleton";
import Ut from "primevue/dialog";
import { Icon as se } from "@iconify/vue";
import { p as _w, a as vr, s as $w, g as ap, h as qe, i as Ho, b as lp, c as Lt, F as qt, o as Yr, d as up, k as Uo, e as pi, f as cp, K as dt, r as Ew, C as xw, j as Rs, l as Sw, m as oc, n as Cw, B as Nw } from "./node-policy-DPNYAcJ6.js";
import { n as Fn, s as Bl, a as Iw, u as Mw, c as Tw, d as Ow, l as Vl, b as Aw, e as ic, f as dp, g as Rw, h as rc, i as sc, t as Dw, j as Fl, k as Xr, m as zl, o as Pw, p as ac, _ as Lw, q as Bw, r as Vw, v as Fw, w as zw, x as Hw, y as Uw, z as qw, A as fp } from "./WorkflowSearchList.vue_vue_type_script_setup_true_lang-B7rBlzlL.js";
import { r as Gt, a as gr, b as so, c as Hl, f as Ul, i as Ww, s as jw, d as Gw, e as Ds, g as pp, p as lc, n as Yw, h as Po, j as qo, k as mr, l as hp, m as Xw, o as Kw, q as vp, t as Zw, u as uc } from "./http-error-DzdpnSrj.js";
import gp from "primevue/iconfield";
import mp from "primevue/inputicon";
import zt from "primevue/select";
import yr from "primevue/selectbutton";
import xt from "primevue/progressspinner";
import $t from "primevue/tag";
import Jw from "primevue/fileupload";
import ql from "primevue/textarea";
import { useConfirm as yp } from "primevue/useconfirm";
import { useToast as Qw } from "primevue/usetoast";
import { g as er, s as eb, l as Ja, a as tb, _ as $o, b as Wl, e as nb, c as cc } from "./RunPayload.vue_vue_type_script_setup_true_lang-DPJmp2bD.js";
import { p as ob, P as ib, l as wp, g as bp, a as rb, r as sb } from "./versions-CVLFf3ig.js";
import kp from "primevue/confirmdialog";
import ab from "primevue/drawer";
import lb from "primevue/toast";
import dc from "primevue/tab";
import ub from "primevue/tablist";
import cb from "primevue/tabs";
import { _ as tr } from "./WcMount.vue_vue_type_script_setup_true_lang-CNWT59Oh.js";
import { e as db } from "./errMsg-CxKGcp1F.js";
import { _ as jl, h as Qn, A as fc } from "./SchemaEditor.vue_vue_type_script_setup_true_lang-DfTbQx6B.js";
import Wo from "primevue/inputnumber";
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
    const d = e.value.find((E) => t(E) === c), f = r.get(c), h = u?.job_id || f?.state.deletion_job_id || d?.deletion_job_id, y = f ? f.state.deletion_job_id : d?.deleting_at ? d.deletion_job_id : void 0;
    if ((f || d?.deleting_at) && h === y || h && f?.superseded.has(h)) return;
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
      const y = u.find((k) => t(k) === t(f));
      f.deletion_job === void 0 && y?.deletion_job_id === f.deletion_job_id && (f.deletion_job = y?.deletion_job);
    }
  }, { immediate: !0 }), l = hr("@message", (c) => {
    const u = gb(c);
    if (!u) return;
    const d = e.value.find((f) => t(f) === u.component_id);
    u.event === "component.deleted" ? (d && !o.has(u.component_id) && i?.(u.component_id), o.add(u.component_id), r.delete(u.component_id), e.value = e.value.filter((f) => t(f) !== u.component_id)) : d && s(u.component_id, { job_id: u.deletion_job_id });
  });
  return rt(() => {
    a(), typeof l == "function" && l();
  }), { acceptDeletion: s };
}
async function Gl(e, t) {
  const n = Fn(t), i = await _w(`/api/v1/workflows/${encodeURIComponent(e)}/labels`, { labels: n }), o = vr(i.state), r = Array.isArray(o.labels) ? o.labels : Array.isArray(i.labels) ? i.labels : n;
  return Fn(r);
}
function pc(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function yb(e) {
  const t = pc(e), n = pc(t.document);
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
async function Yl(e) {
  const t = await ap(`/api/v1/workflows/${encodeURIComponent(e)}/export`);
  return yb(t.flow);
}
async function wb(e) {
  let t;
  try {
    t = (await ho.post("/api/v1/workflows/import", { flow: e, bindings: {} })).data;
  } catch (r) {
    const s = $w(r);
    throw s ? new Error(s) : r;
  }
  const n = vr(t);
  if (n.success === !1) throw new Error(String(n.error || "import failed"));
  const i = vr(n.flow), o = String(i.flow_id || "");
  if (!o) throw new Error("the server did not return a flow id");
  return { flowId: o, title: String(i.title || "Imported Workflow") };
}
function Ai(e) {
  return e instanceof HTMLElement && e.isConnected && e.getClientRects().length > 0 && !e.closest(
    '[hidden], [inert], [aria-hidden="true"], [role="dialog"], [role="menu"], [role="menuitem"]'
  );
}
async function _p({
  root: e,
  target: t,
  fallback: n,
  isCurrent: i,
  delayMs: o = 500
}) {
  return await new Promise((r) => window.setTimeout(r, o)), i() ? (Ai(e?.activeElement ?? null) || (t && Ai(t) && t.focus(), !Ai(e?.activeElement ?? null) && n && Ai(n) && n.focus()), !0) : !1;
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
  const i = gr(n.status), o = n.started_at || n.finished_at || null, r = Gt(o, t), s = so(n.status), a = Hl(n), l = xb(n.started_at, n.finished_at);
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
const Qa = "", Tb = "No label";
function Ob(e) {
  const t = [];
  for (const n of e)
    for (const i of n.labels)
      t.some((o) => Bl(o, i)) || t.push(i);
  return t.sort((n, i) => n.localeCompare(i, void 0, { sensitivity: "base" }));
}
function $p(e, t) {
  const n = t.trim();
  return !n || e.some((i) => Bl(i, n)) ? e : [...e, n];
}
function Ep(e, t) {
  const n = t.trim();
  return n ? e.filter((i) => !Bl(i, n)) : e;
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
  return n.length && i.push({ key: Qa, header: Tb, rows: n }), i;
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
}, xp = {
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
function jo(e) {
  const t = { id: e.id || gt(), kind: e.kind, title: e.title };
  e.ref && (t.ref = e.ref), e.config && (t.config = e.config);
  for (const n of Kr) e[n] !== void 0 && (t[n] = e[n]);
  return { type: He.NODE_ADD, body: t };
}
function Sp(e, t) {
  return { type: He.NODE_UPDATE, body: { id: e, ...t } };
}
function hc(e) {
  return { type: He.NODE_REMOVE, body: { id: e } };
}
function Go(e) {
  const t = { id: e.id || gt(), source_id: e.source_id, target_id: e.target_id };
  return e.source_port && (t.source_port = e.source_port), e.target_port && (t.target_port = e.target_port), e.transform && (t.transform = e.transform), { type: He.EDGE_ADD, body: t };
}
function wr(e, t) {
  return { type: He.EDGE_UPDATE, body: { id: e, ...t } };
}
function Yo(e) {
  return { type: He.EDGE_REMOVE, body: { id: e } };
}
function el(e) {
  const t = { id: e.id || gt(), body: e.text };
  return e.kind && (t.kind = e.kind), e.width && (t.width = e.width), e.height && (t.height = e.height), e.color && (t.color = e.color), { type: He.NOTE_ADD, body: t };
}
function Db(e, t) {
  const n = { id: e };
  return t.text !== void 0 && (n.body = t.text), t.kind !== void 0 && (n.kind = t.kind), t.width !== void 0 && (n.width = t.width), t.height !== void 0 && (n.height = t.height), t.color !== void 0 && (n.color = t.color), { type: He.NOTE_UPDATE, body: n };
}
function vc(e) {
  return { type: He.NOTE_REMOVE, body: { id: e } };
}
function _t(e, t, n, i, o) {
  const r = { node_id: e, x: Math.round(t), y: Math.round(n) };
  return Number.isFinite(i) && i && (r.width = Math.round(i)), Number.isFinite(o) && o && (r.height = Math.round(o)), { type: He.LAYOUT_SET_POSITION, body: r };
}
function Pb(e) {
  return { type: He.LAYOUT_SET_DIRECTION, body: { direction: e } };
}
const gc = { type: "object", properties: {} };
function Lb() {
  const e = gt(), t = gt();
  return [
    jo({ id: e, kind: "start", title: "Start", config: { input_schema: gc } }),
    _t(e, 240, 80),
    jo({ id: t, kind: "finish", title: "Finish", config: { output_schema: gc } }),
    _t(t, 240, 340)
  ];
}
const Bb = 2e3;
function mc(e) {
  const t = e.margin ?? 8, n = e.gap ?? 4, i = Math.max(0, e.viewportWidth), o = Math.max(0, e.viewportHeight), r = Math.max(0, i - t * 2), s = Math.min(Math.max(0, e.requestedWidth), r), a = e.align === "right" ? e.anchor.right - s : e.anchor.left, l = Math.max(t, Math.min(a, i - t - s)), c = Math.max(0, o - e.anchor.bottom - n - t), u = Math.max(0, e.anchor.top - n - t), d = c < e.requestedMaxHeight && u > c ? "above" : "below", f = d === "above" ? u : c, h = Math.round(Math.min(Math.max(0, e.requestedMaxHeight), f)), y = Math.min(Math.max(0, e.panelHeight ?? h), h), k = d === "above" ? e.anchor.top - n - y : e.anchor.bottom + n, g = e.containingBlockOrigin ?? { left: 0, top: 0 };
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
      }, m = mc($);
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
      const M = g.getBoundingClientRect(), b = mc({
        ...$,
        containingBlockOrigin: { left: M.left, top: M.top },
        panelHeight: M.height
      }), P = {
        position: "fixed",
        left: `${b.left}px`,
        top: `${b.top}px`,
        width: `${b.width}px`,
        maxHeight: `${b.maxHeight}px`,
        "--anchored-panel-available-height": `${b.maxHeight}px`,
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
    function y() {
      n.open && s();
    }
    return document.addEventListener("click", f), document.addEventListener("keydown", h, !0), window.addEventListener("resize", y), window.addEventListener("scroll", y, !0), rt(() => {
      d(), document.removeEventListener("click", f), document.removeEventListener("keydown", h, !0), window.removeEventListener("resize", y), window.removeEventListener("scroll", y, !0);
    }), (k, g) => e.open ? (w(), C("div", {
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
      return P ? d.value.filter((I) => I.label.toLowerCase().includes(P)) : d.value;
    }), h = W(() => (n.statusFilter ? 1 : 0) + n.selectedLabels.length), y = W(() => n.totalCount === null ? "0" : n.filteredCount !== null && n.filteredCount !== n.totalCount ? `${n.filteredCount} / ${n.totalCount}` : String(n.totalCount));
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
      const I = P.toLowerCase(), A = n.selectedLabels.some((V) => V.toLowerCase() === I) ? n.selectedLabels.filter((V) => V.toLowerCase() !== I) : [...n.selectedLabels, P];
      i("update:selectedLabels", A);
    }
    function $(P) {
      const I = P.toLowerCase();
      return n.selectedLabels.some((R) => R.toLowerCase() === I);
    }
    function m() {
      i("update:statusFilter", null), i("update:selectedLabels", []), u.value = "";
    }
    function M() {
      a.value?.querySelectorAll('[data-testid="view-mode"] button')?.forEach((R, A) => {
        const V = o[A]?.label;
        V && R.setAttribute("aria-label", V);
      }), a.value?.querySelectorAll('[data-testid="group-by-seg"] button')?.forEach((R, A) => {
        const V = r[A]?.label;
        V && R.setAttribute("aria-label", `Group by ${V}`);
      });
    }
    je(M), uw(M);
    function b(P) {
      return P.currentTarget instanceof HTMLElement ? P.currentTarget : null;
    }
    return (P, I) => (w(), C("header", {
      ref_key: "headerEl",
      ref: a,
      class: "kx-head wf-head-unified"
    }, [
      v("div", Vb, [
        B(p(se), {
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
          }, j(y.value), 3)
        ])
      ]),
      v("div", Hb, [
        B(p(yr), {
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
          option: le(({ option: R }) => [
            B(p(se), {
              icon: R.icon,
              class: "wf-seg-ico",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            v("span", Ub, j(R.label), 1)
          ]),
          _: 1
        }, 8, ["model-value", "options"]),
        B(p(yr), {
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
        B(p(zt), {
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
        B(p(gp), { class: "kx-search" }, {
          default: le(() => [
            B(p(mp), null, {
              default: le(() => [
                B(p(se), {
                  icon: "tabler:search",
                  class: "kx-search-ico",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }),
            B(p(ct), {
              value: e.q,
              class: "kx-search-input",
              type: "text",
              placeholder: "Search…",
              title: "Search workflows",
              "aria-label": "Search Workflows",
              onInput: I[0] || (I[0] = (R) => i("update:q", R.target.value))
            }, null, 8, ["value"])
          ]),
          _: 1
        }),
        B(p(we), {
          "data-testid": "filter-workflows",
          class: "wf-filter-btn",
          severity: h.value > 0 ? void 0 : "secondary",
          outlined: h.value === 0,
          "aria-expanded": l.value,
          "aria-haspopup": "dialog",
          "aria-label": "Filter workflows",
          onClick: Re(E, ["stop"])
        }, {
          default: le(() => [
            B(p(se), {
              icon: "tabler:filter",
              "aria-hidden": "true"
            }),
            I[7] || (I[7] = v("span", { class: "wf-btn-lbl-md" }, "Filter", -1)),
            h.value > 0 ? (w(), C("span", qb, j(h.value), 1)) : Y("", !0)
          ]),
          _: 1
        }, 8, ["severity", "outlined", "aria-expanded"]),
        B(p(we), {
          "data-testid": "create-folder",
          class: "wf-folder-btn",
          severity: "secondary",
          outlined: "",
          title: "Create a new workflow folder",
          "aria-label": "New folder",
          onClick: I[1] || (I[1] = (R) => i("create-folder", b(R)))
        }, {
          default: le(() => [
            B(p(se), {
              icon: "tabler:folder-plus",
              "aria-hidden": "true"
            }),
            I[8] || (I[8] = v("span", { class: "wf-btn-lbl-lg" }, "New folder", -1))
          ]),
          _: 1
        }),
        B(p(we), {
          "data-testid": "import-workflow",
          class: "wf-import-btn",
          severity: "secondary",
          outlined: "",
          title: "Import a Workflow JSON file",
          "aria-label": "Import workflow",
          onClick: I[2] || (I[2] = (R) => i("import", b(R)))
        }, {
          default: le(() => [
            B(p(se), {
              icon: "tabler:file-import",
              "aria-hidden": "true"
            }),
            I[9] || (I[9] = v("span", { class: "wf-btn-lbl-xl" }, "Import", -1))
          ]),
          _: 1
        }),
        B(p(we), {
          "data-testid": "create-workflow",
          "aria-label": "New Workflow",
          onClick: I[3] || (I[3] = (R) => i("create", b(R)))
        }, {
          default: le(() => [
            B(p(se), {
              icon: "tabler:plus",
              "aria-hidden": "true"
            }),
            I[10] || (I[10] = v("span", { class: "wf-btn-lbl-sm" }, "New Workflow", -1))
          ]),
          _: 1
        })
      ]),
      B(eo, {
        open: l.value,
        "onUpdate:open": I[6] || (I[6] = (R) => l.value = R),
        anchor: c.value,
        align: "right",
        width: 320
      }, {
        default: le(() => [
          v("div", {
            class: "wf-popover",
            role: "dialog",
            "aria-label": "Filter workflows",
            onClick: I[5] || (I[5] = Re(() => {
            }, ["stop"]))
          }, [
            v("div", Wb, [
              I[11] || (I[11] = v("span", null, "Filter workflows", -1)),
              h.value > 0 ? (w(), C("button", {
                key: 0,
                type: "button",
                class: "wf-pop-link",
                onClick: m
              }, "Reset")) : Y("", !0)
            ]),
            I[12] || (I[12] = v("div", { class: "wf-pop-sec" }, "Status", -1)),
            v("div", jb, [
              (w(), C(de, null, Me(s, (R) => v("button", {
                key: R.label,
                type: "button",
                class: _e(["wf-pop-chip", { "is-selected": e.statusFilter === R.value }]),
                onClick: (A) => i("update:statusFilter", R.value)
              }, j(R.label), 11, Gb)), 64))
            ]),
            d.value.length ? (w(), C(de, { key: 0 }, [
              v("div", Yb, "Labels (" + j(d.value.length) + ")", 1),
              B(p(ct), {
                modelValue: u.value,
                "onUpdate:modelValue": I[4] || (I[4] = (R) => u.value = R),
                class: "wf-pop-input",
                type: "text",
                placeholder: "Search labels…",
                "aria-label": "Search labels"
              }, null, 8, ["modelValue"]),
              v("div", Xb, [
                (w(!0), C(de, null, Me(f.value, (R) => (w(), C("button", {
                  key: R.label,
                  type: "button",
                  class: _e(["wf-pop-chip", { "is-selected": $(R.label) }]),
                  onClick: (A) => x(R.label)
                }, [
                  v("span", null, j(R.label), 1),
                  R.count > 0 ? (w(), C("span", Zb, j(R.count), 1)) : Y("", !0)
                ], 10, Kb))), 128)),
                f.value.length ? Y("", !0) : (w(), C("span", Jb, "No matching labels"))
              ])
            ], 64)) : Y("", !0)
          ])
        ]),
        _: 1
      }, 8, ["open", "anchor"])
    ], 512));
  }
}), t1 = { key: 0 }, Cp = /* @__PURE__ */ Ce({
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
          e.state.deletion_job?.last_error ? (w(), C("span", t1, ": " + j(e.state.deletion_job.last_error), 1)) : Y("", !0)
        ]),
        B(p(we), {
          label: "Retry deletion",
          severity: "secondary",
          size: "small",
          outlined: "",
          onClick: o[0] || (o[0] = Re((r) => i.$emit("retry"), ["stop"]))
        })
      ], 64)) : (w(), C(de, { key: 1 }, [
        B(p(xt), {
          class: "component-deletion-spinner",
          "aria-label": "Deletion in progress"
        }),
        o[4] || (o[4] = v("span", null, "Deleting…", -1))
      ], 64))
    ], 32)) : Y("", !0);
  }
});
function Xl(e) {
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
}, Np = /* @__PURE__ */ Ce({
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
      const a = s.nodes.slice(0, 12), l = [...new Set(a.map((I) => Math.round(I.x / 10) * 10))].sort((I, R) => I - R), c = /* @__PURE__ */ new Map();
      l.forEach((I, R) => c.set(I, R));
      const u = Math.max(1, l.length), d = 14, f = u >= 6 ? 10 : 14, h = Math.min(82, Math.max(46, Math.floor((t.width - d * 2 - f * (u - 1)) / u))), y = 24, k = u * h + (u - 1) * f, g = Math.max(d, (t.width - k) / 2), E = t.topPad, $ = Math.max(y, t.height - E - 14 - y), m = Math.max(4, Math.floor((h - 24) / 4.8)), M = /* @__PURE__ */ new Map();
      a.forEach((I, R) => {
        const A = c.get(Math.round(I.x / 10) * 10) ?? 0, V = M.get(A) ?? [];
        V.push(R), M.set(A, V);
      });
      const b = new Array(a.length);
      for (const [I, R] of M.entries()) {
        R.sort((T, J) => a[T].y - a[J].y);
        const A = R.length, V = g + I * (h + f);
        R.forEach((T, J) => {
          const _ = a[T];
          let N;
          if (A === 1)
            N = E + _.y / 100 * $;
          else {
            const D = Math.min(y + 10, $ / Math.max(1, A - 1)), L = D * (A - 1);
            N = E + ($ - L) / 2 + J * D;
          }
          const S = _.l.length > m ? `${_.l.slice(0, m - 1)}…` : _.l;
          b[T] = { id: _.id, k: _.k, label: S, x: V, y: N, w: h, h: y };
        });
      }
      const P = [];
      return s.edges.slice(0, 24).forEach((I, R) => {
        const A = b[I[0]], V = b[I[1]];
        if (!A || !V) return;
        const T = A.x + A.w, J = A.y + A.h / 2, _ = V.x, N = V.y + V.h / 2, S = Math.max(10, Math.abs(_ - T) * 0.48), D = `M ${T.toFixed(1)} ${J.toFixed(1)} C ${(T + S).toFixed(1)} ${J.toFixed(1)}, ${(_ - S).toFixed(1)} ${N.toFixed(1)}, ${_.toFixed(1)} ${N.toFixed(1)}`;
        P.push({ key: `e-${R}`, d: D, branch: I[2] ?? "" });
      }), { nodes: b, edges: P };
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
        (w(!0), C(de, null, Me(r.value.edges, (l) => (w(), C("path", {
          key: l.key,
          d: l.d,
          fill: "none",
          class: _e(["wf-dag-edge", [
            l.branch === "error" && "wf-dag-edge--err",
            l.branch !== "error" && e.runTone === "ok" && "wf-dag-edge--ok"
          ]])
        }, null, 10, o1))), 128)),
        (w(!0), C(de, null, Me(r.value.nodes, (l) => (w(), C("g", {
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
            l.k === "trigger" ? (w(), C("polygon", a1)) : l.k === "agent" ? (w(), C(de, { key: 1 }, [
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
            ], 64)) : l.k === "end" ? (w(), C("polyline", l1)) : (w(), C("polygon", u1))
          ], 8, s1)),
          v("text", {
            x: l.x + 22,
            y: l.y + 15.2,
            class: "wf-dag-node-lbl"
          }, j(l.label), 9, c1),
          e.runTone === "ok" || e.runTone === "error" ? (w(), C("circle", {
            key: 0,
            cx: l.x + l.w - 4,
            cy: l.y + 4,
            r: "2.4",
            class: _e(["wf-dag-run-dot", e.runTone === "error" ? "wf-dag-run-dot--err" : "wf-dag-run-dot--ok"])
          }, null, 10, d1)) : Y("", !0)
        ], 2))), 128))
      ], 8, n1)) : (w(), C("div", f1, "No steps yet"))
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
    function n(Q) {
      return Q === "published" ? "success" : "warn";
    }
    function i(Q) {
      return Q.lastRun.present ? Q.lastRun.tone === "ok" ? "success" : Q.lastRun.tone === "error" ? "danger" : "info" : "secondary";
    }
    function o(Q) {
      switch (Q) {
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
      set: (Q) => {
        Q || V();
      }
    }), h = W(() => R(a.value)), y = G(null), k = G(null), g = W({
      get: () => y.value !== null,
      set: (Q) => {
        Q || J();
      }
    }), E = W(() => R(y.value)), x = G(null), $ = G(""), m = G(null), M = W({
      get: () => x.value !== null,
      set: (Q) => {
        Q || q();
      }
    }), b = W(() => R(x.value)), P = G(null), I = G(null);
    function R(Q) {
      if (!Q) return null;
      const X = r.items.find((F) => F.kind === "row" && F.row.id === Q);
      return X?.kind === "row" ? X.row : null;
    }
    function A(Q, X) {
      if (X.stopPropagation(), q(), J(), a.value === Q) {
        V();
        return;
      }
      a.value = Q, l.value = X.currentTarget instanceof HTMLElement ? X.currentTarget : null, c.value = "", s("label-error", ""), ze(() => {
        const F = d.value?.$el;
        F instanceof HTMLInputElement && F.focus();
      });
    }
    function V() {
      a.value = null, l.value = null, c.value = "";
    }
    function T(Q, X) {
      if (X.stopPropagation(), q(), V(), y.value === Q) {
        J();
        return;
      }
      y.value = Q, k.value = X.currentTarget instanceof HTMLElement ? X.currentTarget : null;
    }
    function J() {
      y.value = null, k.value = null;
    }
    const _ = W(() => {
      const Q = h.value;
      if (!Q) return [];
      const X = new Set(Q.labels.map((ae) => ae.toLowerCase())), F = c.value.trim().toLowerCase();
      return r.allLabels.filter((ae) => !X.has(ae.toLowerCase()) && (!F || ae.toLowerCase().includes(F))).slice(0, 14);
    });
    async function N(Q, X) {
      u.value = Q, s("label-error", "");
      try {
        const F = await Gl(Q, X);
        s("labels-saved", Q, F);
      } catch (F) {
        s("label-error", qe(F, "Couldn’t update labels."));
      } finally {
        u.value = "";
      }
    }
    async function S(Q, X) {
      const F = X ?? c.value, ae = Fn(Q.labels), ye = $p(ae, F);
      X || (c.value = ""), ye !== ae && await N(Q.id, ye);
    }
    async function D(Q, X) {
      await N(Q.id, Ep(Fn(Q.labels), X));
    }
    function L(Q, X) {
      if (X.stopPropagation(), V(), J(), x.value === Q) {
        q();
        return;
      }
      x.value = Q, m.value = X.currentTarget instanceof HTMLElement ? X.currentTarget : null;
    }
    function q() {
      x.value = null, m.value = null;
    }
    async function te(Q) {
      q(), $.value = Q.id, s("export-error", "");
      try {
        const X = await Yl(Q.id);
        Zr(Xl(Q.title), X);
      } catch (X) {
        s("export-error", qe(X, "Couldn’t export this Workflow."));
      } finally {
        $.value = "";
      }
    }
    function ee(Q, X) {
      r.draggable && (P.value = Q, X.dataTransfer?.setData("text/plain", Q));
    }
    function ue() {
      P.value = null, I.value = null;
    }
    function Z(Q, X) {
      !r.draggable || !P.value || (X.preventDefault(), I.value = Q);
    }
    function ie(Q, X) {
      if (!r.draggable || Q === void 0) return;
      X.preventDefault();
      const F = P.value || X.dataTransfer?.getData("text/plain") || "";
      P.value = null, I.value = null, F && s("move-to-folder", F, Q);
    }
    function ne(Q) {
      return Q.slice(2).join(", ");
    }
    return (Q, X) => (w(), C(de, null, [
      v("div", {
        class: _e(["kx-list wf-table", { "wf-table--with-folder": e.showFolderCol }]),
        role: "table",
        "aria-label": "Workflows"
      }, [
        v("div", p1, [
          X[19] || (X[19] = v("span", { role: "columnheader" }, "Workflow & Labels", -1)),
          e.showFolderCol ? (w(), C("span", h1, "Folder")) : Y("", !0),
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
        (w(!0), C(de, null, Me(e.items, (F) => (w(), C(de, {
          key: F.key
        }, [
          F.kind === "header" ? (w(), C("div", {
            key: 0,
            class: _e(["wf-group-head", {
              "wf-group-head--empty": F.empty,
              "is-collapsed": F.collapsed,
              "is-drag-over": I.value === F.key
            }]),
            role: "row",
            tabindex: "0",
            onClick: (ae) => s("toggle-group", F.key),
            onKeydown: [
              nt(Re((ae) => s("toggle-group", F.key), ["prevent"]), ["enter"]),
              nt(Re((ae) => s("toggle-group", F.key), ["prevent"]), ["space"])
            ],
            onDragover: (ae) => Z(F.key, ae),
            onDragleave: (ae) => I.value === F.key && (I.value = null),
            onDrop: (ae) => ie(F.folderId, ae)
          }, [
            B(p(se), {
              icon: "tabler:chevron-down",
              class: "wf-group-chev",
              "aria-hidden": "true"
            }),
            F.color ? (w(), C("span", {
              key: 0,
              class: _e(["wf-folder-dot", `wf-dot--${F.color}`]),
              "aria-hidden": "true"
            }, null, 2)) : (w(), ce(p(se), {
              key: 1,
              icon: F.empty ? "tabler:tag-off" : "tabler:tag",
              "aria-hidden": "true"
            }, null, 8, ["icon"])),
            v("span", {
              class: "wf-group-title",
              title: F.header
            }, j(F.header), 9, g1),
            v("span", m1, j(F.count), 1),
            F.summary ? (w(), C("span", y1, j(F.summary), 1)) : Y("", !0),
            F.editable && F.folderId ? (w(), C("span", {
              key: 3,
              class: "wf-group-actions",
              onClick: X[0] || (X[0] = Re(() => {
              }, ["stop"]))
            }, [
              v("button", {
                type: "button",
                class: "wf-group-act-btn",
                "aria-label": `Rename ${F.header}`,
                title: "Rename folder",
                onClick: (ae) => s("rename-folder", F.folderId)
              }, [
                B(p(se), {
                  icon: "tabler:pencil",
                  "aria-hidden": "true"
                }),
                X[25] || (X[25] = v("span", null, "Rename", -1))
              ], 8, w1),
              v("button", {
                type: "button",
                class: "wf-group-act-btn wf-group-act-btn--danger",
                "aria-label": `Delete ${F.header}`,
                title: "Delete folder (keeps workflows)",
                onClick: (ae) => s("delete-folder", F.folderId)
              }, [
                B(p(se), {
                  icon: "tabler:trash",
                  "aria-hidden": "true"
                })
              ], 8, b1)
            ])) : Y("", !0)
          ], 42, v1)) : (w(), C("div", {
            key: 1,
            class: _e(["kx-row wf-row", {
              "kx-row-deleting": !!F.row.deleting_at,
              "is-dragging": P.value === F.row.id
            }]),
            role: "row",
            tabindex: F.row.deleting_at ? -1 : 0,
            "aria-disabled": F.row.deleting_at ? "true" : void 0,
            draggable: e.draggable && !F.row.deleting_at,
            onDragstart: (ae) => ee(F.row.id, ae),
            onDragend: ue,
            onClick: (ae) => !F.row.deleting_at && s("open", F.row.id),
            onKeydown: nt(Re((ae) => !F.row.deleting_at && s("open", F.row.id), ["self"]), ["enter"])
          }, [
            v("span", _1, [
              e.draggable ? (w(), C("span", $1, [
                B(p(se), { icon: "tabler:grip-vertical" })
              ])) : Y("", !0),
              v("span", E1, [
                B(p(se), {
                  icon: "tabler:route",
                  "aria-hidden": "true"
                })
              ]),
              v("span", x1, [
                v("span", S1, [
                  Vt((w(), C("span", C1, [
                    me(j(F.row.title), 1)
                  ])), [
                    [p(bw)]
                  ]),
                  v("span", {
                    class: "wf-labels-cell",
                    role: "group",
                    "aria-label": "Labels",
                    onClick: X[1] || (X[1] = Re(() => {
                    }, ["stop"]))
                  }, [
                    (w(!0), C(de, null, Me(F.row.labels, (ae, ye) => (w(), C("span", {
                      key: ae,
                      class: _e(["wf-label-chip", ye >= 2 && "wf-label-chip--overflow"])
                    }, [
                      v("span", {
                        class: "wf-label-chip-text",
                        title: ae
                      }, j(ae), 9, N1)
                    ], 2))), 128)),
                    F.row.labels.length > 2 ? (w(), C("button", {
                      key: 0,
                      type: "button",
                      class: "wf-label-more",
                      title: ne(F.row.labels),
                      "aria-label": `Manage all ${F.row.labels.length} labels for ${F.row.title}`,
                      disabled: !!F.row.deleting_at || u.value === F.row.id,
                      onClick: Re((ae) => A(F.row.id, ae), ["stop"])
                    }, "+" + j(F.row.labels.length - 2), 9, I1)) : (w(), C("button", {
                      key: 1,
                      type: "button",
                      class: _e(["wf-label-add-inline", { "wf-label-add-inline--empty": !F.row.labels.length }]),
                      "aria-label": `Manage labels for ${F.row.title}`,
                      disabled: !!F.row.deleting_at || u.value === F.row.id,
                      onClick: Re((ae) => A(F.row.id, ae), ["stop"])
                    }, [
                      B(p(se), {
                        icon: "tabler:plus",
                        "aria-hidden": "true"
                      }),
                      F.row.labels.length ? Y("", !0) : (w(), C("span", T1, "Label"))
                    ], 10, M1))
                  ])
                ]),
                F.row.deleting_at ? (w(), ce(Cp, {
                  key: 0,
                  state: F.row,
                  inline: ""
                }, null, 8, ["state"])) : F.row.description ? (w(), C("span", {
                  key: 1,
                  class: "wf-row-sub",
                  title: F.row.description
                }, j(F.row.description), 9, O1)) : F.row.subline ? (w(), C("span", A1, j(F.row.subline), 1)) : Y("", !0)
              ])
            ]),
            e.showFolderCol ? (w(), C("span", R1, [
              F.row.groupName ? (w(), C("span", {
                key: 0,
                class: "wf-folder-pill",
                title: F.row.groupName
              }, [
                v("span", {
                  class: _e(["wf-folder-dot", `wf-dot--${F.row.groupColor}`]),
                  "aria-hidden": "true"
                }, null, 2),
                v("span", P1, j(F.row.groupName), 1)
              ], 8, D1)) : (w(), C("span", L1, "Uncategorized"))
            ])) : Y("", !0),
            v("span", {
              class: "wf-flow-cell",
              role: "cell",
              "data-label": "Flow",
              onClick: X[2] || (X[2] = Re(() => {
              }, ["stop"]))
            }, [
              F.row.preview && F.row.preview.nodes.length ? (w(), C("button", {
                key: 0,
                type: "button",
                class: _e(["wf-flow-strip", { "is-active": y.value === F.row.id }]),
                "aria-label": `Preview workflow graph for ${F.row.title}`,
                title: `Preview ${F.row.preview.n} steps`,
                onClick: Re((ae) => T(F.row.id, ae), ["stop"])
              }, [
                (w(!0), C(de, null, Me(F.row.preview.nodes.slice(0, 5), (ae, ye) => (w(), C(de, {
                  key: ae.id
                }, [
                  ye > 0 ? (w(), ce(p(se), {
                    key: 0,
                    icon: "tabler:arrow-narrow-right",
                    class: "wf-fs-arrow",
                    "aria-hidden": "true"
                  })) : Y("", !0),
                  v("span", {
                    class: _e(["wf-fs-node", `wf-fs--${ae.k}`]),
                    title: ae.l
                  }, [
                    B(p(se), {
                      icon: o(ae.k),
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ], 10, V1)
                ], 64))), 128)),
                F.row.preview.n > 5 ? (w(), C("span", F1, "+" + j(F.row.preview.n - 5), 1)) : Y("", !0)
              ], 10, B1)) : (w(), C("span", z1, j(F.row.steps > 0 ? `${F.row.steps} steps` : "Empty draft"), 1))
            ]),
            v("span", H1, [
              B(p($t), {
                class: "wf-status-tag",
                severity: n(F.row.status.tone),
                title: F.row.status.hasDraft && F.row.status.published ? "Published, with unpublished draft edits" : F.row.status.published ? "Published" : "Not published yet"
              }, {
                default: le(() => [
                  F.row.status.hasDraft && F.row.status.published ? (w(), ce(p(se), {
                    key: 0,
                    icon: "tabler:pencil",
                    class: "wf-pill-ico",
                    "aria-hidden": "true"
                  })) : Y("", !0),
                  me(" " + j(F.row.status.label), 1)
                ]),
                _: 2
              }, 1032, ["severity", "title"])
            ]),
            v("span", U1, [
              B(p($t), {
                class: "wf-last-run-tag",
                severity: i(F.row),
                title: F.row.lastRun.title
              }, {
                default: le(() => [
                  F.row.lastRun.present && F.row.lastRun.tone === "pending" ? (w(), ce(p(xt), {
                    key: 0,
                    class: "wf-status-spinner",
                    "stroke-width": "4",
                    "aria-label": "Run in progress"
                  })) : (w(), ce(p(se), {
                    key: 1,
                    icon: F.row.lastRun.icon,
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])),
                  v("span", null, j(F.row.lastRun.label), 1)
                ]),
                _: 2
              }, 1032, ["severity", "title"]),
              F.row.lastRun.cause ? (w(), C("span", {
                key: 0,
                class: "wf-last-run-cause",
                title: F.row.lastRun.cause
              }, j(F.row.lastRun.cause), 9, q1)) : F.row.lastRun.duration || F.row.runs > 0 ? (w(), C("span", W1, j([F.row.lastRun.duration, F.row.runs > 0 ? `${F.row.runs} run${F.row.runs === 1 ? "" : "s"}` : ""].filter(Boolean).join(" · ")), 1)) : Y("", !0)
            ]),
            v("span", j1, j(F.row.updated), 1),
            v("span", {
              class: "wf-row-actions",
              role: "cell",
              onClick: X[3] || (X[3] = Re(() => {
              }, ["stop"]))
            }, [
              B(p(we), {
                class: _e(["wf-row-menu-btn", x.value === F.row.id && "is-open"]),
                disabled: !!F.row.deleting_at,
                text: "",
                rounded: "",
                severity: "secondary",
                "aria-label": `Actions for ${F.row.title}`,
                "aria-expanded": x.value === F.row.id,
                onClick: Re((ae) => L(F.row.id, ae), ["stop"])
              }, {
                default: le(() => [
                  B(p(se), {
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
      B(eo, {
        open: f.value,
        "onUpdate:open": X[7] || (X[7] = (F) => f.value = F),
        anchor: l.value,
        align: "left",
        width: 310
      }, {
        default: le(() => [
          h.value ? (w(), C("div", {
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
                onClick: V
              }, "×")
            ]),
            v("div", K1, "Assigned (" + j(h.value.labels.length) + ")", 1),
            v("div", Z1, [
              (w(!0), C(de, null, Me(h.value.labels, (F) => (w(), C("span", {
                key: F,
                class: "wf-pop-chip is-selected"
              }, [
                v("span", null, j(F), 1),
                v("button", {
                  type: "button",
                  class: "wf-pop-chip-rm",
                  "aria-label": `Remove label ${F} from ${h.value.title}`,
                  disabled: u.value === h.value.id,
                  onClick: (ae) => D(h.value, F)
                }, "×", 8, J1)
              ]))), 128)),
              h.value.labels.length ? Y("", !0) : (w(), C("span", Q1, "No labels assigned"))
            ]),
            X[26] || (X[26] = v("div", { class: "wf-pop-sec" }, "Add label", -1)),
            B(p(ct), {
              ref_key: "labelInputRef",
              ref: d,
              modelValue: c.value,
              "onUpdate:modelValue": X[4] || (X[4] = (F) => c.value = F),
              class: "wf-pop-input",
              type: "text",
              placeholder: "Type label and press Enter…",
              "aria-label": `Add a label to ${h.value.title}`,
              onKeydown: [
                X[5] || (X[5] = nt(Re((F) => S(h.value), ["stop", "prevent"]), ["enter"])),
                nt(Re(V, ["stop"]), ["escape"])
              ]
            }, null, 8, ["modelValue", "aria-label", "onKeydown"]),
            _.value.length ? (w(), C("div", e0, [
              (w(!0), C(de, null, Me(_.value, (F) => (w(), C("button", {
                key: F,
                type: "button",
                class: "wf-pop-chip",
                disabled: u.value === h.value.id,
                onClick: (ae) => S(h.value, F)
              }, "+ " + j(F), 9, t0))), 128))
            ])) : Y("", !0)
          ], 8, G1)) : Y("", !0)
        ]),
        _: 1
      }, 8, ["open", "anchor"]),
      B(eo, {
        open: g.value,
        "onUpdate:open": X[10] || (X[10] = (F) => g.value = F),
        anchor: k.value,
        align: "left",
        width: 380
      }, {
        default: le(() => [
          E.value ? (w(), C("div", {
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
              B(Np, {
                preview: E.value.preview,
                width: 380,
                height: 164,
                "top-pad": 18,
                "run-tone": E.value.lastRun.present ? E.value.lastRun.tone : ""
              }, null, 8, ["preview", "run-tone"])
            ]),
            v("div", l0, [
              v("span", u0, j(E.value.lastRun.title), 1),
              B(p(we), {
                size: "small",
                severity: "secondary",
                outlined: "",
                onClick: X[8] || (X[8] = (F) => {
                  J(), s("open", E.value.id);
                })
              }, {
                default: le(() => [
                  X[27] || (X[27] = v("span", null, "Open in Builder", -1)),
                  B(p(se), {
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
      B(eo, {
        open: M.value,
        "onUpdate:open": X[18] || (X[18] = (F) => M.value = F),
        anchor: m.value,
        align: "right",
        width: 216
      }, {
        default: le(() => [
          b.value ? (w(), C("div", {
            key: 0,
            class: "wf-row-menu",
            role: "menu",
            "aria-label": "Workflow actions",
            onClick: X[17] || (X[17] = Re(() => {
            }, ["stop"]))
          }, [
            e.folders.length ? (w(), C(de, { key: 0 }, [
              X[30] || (X[30] = v("div", { class: "wf-row-menu-sec" }, "Move to folder", -1)),
              (w(!0), C(de, null, Me(e.folders, (F) => (w(), C("button", {
                key: F.id,
                type: "button",
                class: "wf-row-menu-item",
                role: "menuitem",
                onClick: (ae) => {
                  s("move-to-folder", b.value.id, F.id), q();
                }
              }, [
                v("span", {
                  class: _e(["wf-folder-dot", `wf-dot--${F.color}`]),
                  "aria-hidden": "true"
                }, null, 2),
                v("span", d0, j(F.name), 1),
                b.value.groupId === F.id ? (w(), ce(p(se), {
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
                onClick: X[11] || (X[11] = (F) => {
                  s("move-to-folder", b.value.id, null), q();
                })
              }, [
                X[28] || (X[28] = v("span", {
                  class: "wf-folder-dot wf-dot--slate",
                  "aria-hidden": "true"
                }, null, -1)),
                X[29] || (X[29] = v("span", { class: "wf-menu-grow" }, "Uncategorized", -1)),
                b.value.groupId ? Y("", !0) : (w(), ce(p(se), {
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
            b.value.preview && b.value.preview.nodes.length ? (w(), C("button", {
              key: 1,
              type: "button",
              class: "wf-row-menu-item",
              role: "menuitem",
              onClick: X[12] || (X[12] = (F) => T(b.value.id, { currentTarget: m.value, stopPropagation() {
              } }))
            }, [
              B(p(se), {
                icon: "tabler:hierarchy-2",
                "aria-hidden": "true"
              }),
              X[32] || (X[32] = v("span", null, "Preview graph", -1))
            ])) : Y("", !0),
            v("button", {
              type: "button",
              class: "wf-row-menu-item",
              role: "menuitem",
              onClick: X[13] || (X[13] = (F) => A(b.value.id, { currentTarget: m.value, stopPropagation() {
              } }))
            }, [
              B(p(se), {
                icon: "tabler:tag",
                "aria-hidden": "true"
              }),
              v("span", null, "Manage labels (" + j(b.value.labels.length) + ")", 1)
            ]),
            v("button", {
              type: "button",
              class: "wf-row-menu-item",
              role: "menuitem",
              onClick: X[14] || (X[14] = (F) => {
                s("share", b.value, m.value), q();
              })
            }, [
              B(p(se), {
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
              disabled: !b.value.status.published || $.value === b.value.id,
              title: b.value.status.published ? "Download this Workflow as JSON" : "Publish this Workflow before exporting",
              onClick: X[15] || (X[15] = (F) => te(b.value))
            }, [
              B(p(se), {
                icon: "tabler:download",
                "aria-hidden": "true"
              }),
              v("span", null, j($.value === b.value.id ? "Exporting…" : "Export"), 1)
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
              onClick: X[16] || (X[16] = (F) => {
                s("ask-delete", b.value, m.value), q();
              })
            }, [
              B(p(se), {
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
    }), d = G(null), f = G(null), h = G(""), y = W({
      get: () => d.value !== null,
      set: (S) => {
        S || (d.value = null, f.value = null);
      }
    }), k = G(null), g = G(null);
    function E(S) {
      if (!S) return null;
      for (const D of i.sections) {
        const L = D.rows.find((q) => q.id === S);
        if (L) return L;
      }
      return null;
    }
    const x = W(() => E(r.value)), $ = W(() => E(d.value)), m = W(() => {
      const S = x.value;
      if (!S) return [];
      const D = new Set(S.labels.map((q) => q.toLowerCase())), L = a.value.trim().toLowerCase();
      return i.allLabels.filter((q) => !D.has(q.toLowerCase()) && (!L || q.toLowerCase().includes(L))).slice(0, 14);
    });
    function M(S) {
      if (!S.rows.length) return "Empty — drop workflows here";
      const D = S.rows.filter((q) => q.status.published).length, L = S.rows.length - D;
      return [D > 0 ? `${D} published` : "", L > 0 ? `${L} draft` : ""].filter(Boolean).join(" · ");
    }
    function b(S, D) {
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
        const L = await Gl(S, D);
        o("labels-saved", S, L);
      } catch (L) {
        o("label-error", qe(L, "Couldn’t update labels."));
      } finally {
        l.value = "";
      }
    }
    async function I(S, D) {
      const L = D ?? a.value, q = Fn(S.labels), te = $p(q, L);
      D || (a.value = ""), te !== q && await P(S.id, te);
    }
    async function R(S, D) {
      await P(S.id, Ep(Fn(S.labels), D));
    }
    function A(S, D) {
      if (D.stopPropagation(), r.value = null, d.value === S) {
        d.value = null;
        return;
      }
      d.value = S, f.value = D.currentTarget instanceof HTMLElement ? D.currentTarget : null;
    }
    async function V(S) {
      d.value = null, h.value = S.id, o("export-error", "");
      try {
        const D = await Yl(S.id);
        Zr(Xl(S.title), D);
      } catch (D) {
        o("export-error", qe(D, "Couldn’t export this Workflow."));
      } finally {
        h.value = "";
      }
    }
    function T(S, D) {
      i.draggable && (k.value = S, D.dataTransfer?.setData("text/plain", S));
    }
    function J() {
      k.value = null, g.value = null;
    }
    function _(S, D) {
      !i.draggable || !k.value || (D.preventDefault(), g.value = S);
    }
    function N(S, D) {
      if (!i.draggable || S === void 0) return;
      D.preventDefault();
      const L = k.value || D.dataTransfer?.getData("text/plain") || "";
      k.value = null, g.value = null, L && o("move-to-folder", L, S);
    }
    return (S, D) => (w(), C(de, null, [
      v("div", h0, [
        (w(!0), C(de, null, Me(e.sections, (L) => (w(), C("section", {
          key: L.key,
          class: "wf-cards-section"
        }, [
          e.showHeaders ? (w(), C("div", {
            key: 0,
            class: _e(["wf-cards-group-head", {
              "is-collapsed": e.collapsedKeys.has(L.key),
              "is-drag-over": g.value === L.key
            }]),
            role: "button",
            tabindex: "0",
            onClick: (q) => o("toggle-group", L.key),
            onKeydown: [
              nt(Re((q) => o("toggle-group", L.key), ["prevent"]), ["enter"]),
              nt(Re((q) => o("toggle-group", L.key), ["prevent"]), ["space"])
            ],
            onDragover: (q) => _(L.key, q),
            onDragleave: (q) => g.value === L.key && (g.value = null),
            onDrop: (q) => N(L.folderId, q)
          }, [
            B(p(se), {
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
            L.editable && L.folderId ? (w(), C("span", {
              key: 0,
              class: "wf-group-actions",
              onClick: D[0] || (D[0] = Re(() => {
              }, ["stop"]))
            }, [
              v("button", {
                type: "button",
                class: "wf-group-act-btn",
                "aria-label": `Rename ${L.header}`,
                onClick: (q) => o("rename-folder", L.folderId)
              }, [
                B(p(se), {
                  icon: "tabler:pencil",
                  "aria-hidden": "true"
                }),
                D[15] || (D[15] = v("span", null, "Rename", -1))
              ], 8, w0),
              v("button", {
                type: "button",
                class: "wf-group-act-btn wf-group-act-btn--danger",
                "aria-label": `Delete ${L.header}`,
                onClick: (q) => o("delete-folder", L.folderId)
              }, [
                B(p(se), {
                  icon: "tabler:trash",
                  "aria-hidden": "true"
                })
              ], 8, b0)
            ])) : Y("", !0)
          ], 42, v0)) : Y("", !0),
          e.collapsedKeys.has(L.key) ? Y("", !0) : (w(), C("div", k0, [
            (w(!0), C(de, null, Me(L.rows, (q) => (w(), C("article", {
              key: q.id,
              class: _e(["wf-card", {
                "kx-row-deleting": !!q.deleting_at,
                "is-dragging": k.value === q.id
              }]),
              draggable: e.draggable && !q.deleting_at,
              onDragstart: (te) => T(q.id, te),
              onDragend: J,
              onClick: (te) => !q.deleting_at && o("open", q.id)
            }, [
              v("div", $0, [
                v("div", E0, [
                  q.groupName && !e.showHeaders ? (w(), C("span", x0, [
                    v("span", {
                      class: _e(["wf-folder-dot", `wf-dot--${q.groupColor}`]),
                      "aria-hidden": "true"
                    }, null, 2),
                    v("span", null, j(q.groupName), 1)
                  ])) : (w(), C("span", S0, j(q.updated), 1)),
                  v("span", C0, j(q.steps) + " step" + j(q.steps === 1 ? "" : "s"), 1)
                ]),
                B(Np, {
                  preview: q.preview,
                  width: 420,
                  height: 132,
                  "top-pad": 32,
                  lazy: "",
                  "run-tone": q.lastRun.present ? q.lastRun.tone : ""
                }, null, 8, ["preview", "run-tone"])
              ]),
              v("div", N0, [
                v("div", I0, [
                  v("span", {
                    class: "wf-card-title",
                    title: q.title
                  }, j(q.title), 9, M0),
                  B(p($t), {
                    class: "wf-status-tag",
                    severity: n(q.status.tone)
                  }, {
                    default: le(() => [
                      q.status.hasDraft && q.status.published ? (w(), ce(p(se), {
                        key: 0,
                        icon: "tabler:pencil",
                        class: "wf-pill-ico",
                        "aria-hidden": "true"
                      })) : Y("", !0),
                      me(" " + j(q.status.label), 1)
                    ]),
                    _: 2
                  }, 1032, ["severity"])
                ]),
                q.deleting_at ? (w(), ce(Cp, {
                  key: 0,
                  state: q,
                  inline: ""
                }, null, 8, ["state"])) : q.description ? (w(), C("p", {
                  key: 1,
                  class: "wf-card-desc",
                  title: q.description
                }, j(q.description), 9, T0)) : q.subline ? (w(), C("p", O0, j(q.subline), 1)) : Y("", !0),
                v("div", {
                  class: "wf-labels-cell wf-card-tags",
                  onClick: D[1] || (D[1] = Re(() => {
                  }, ["stop"]))
                }, [
                  (w(!0), C(de, null, Me(q.labels, (te, ee) => (w(), C("span", {
                    key: te,
                    class: _e(["wf-label-chip", ee >= 2 && "wf-label-chip--overflow"])
                  }, [
                    v("span", {
                      class: "wf-label-chip-text",
                      title: te
                    }, j(te), 9, A0)
                  ], 2))), 128)),
                  q.labels.length > 2 ? (w(), C("button", {
                    key: 0,
                    type: "button",
                    class: "wf-label-more",
                    title: q.labels.slice(2).join(", "),
                    disabled: !!q.deleting_at || l.value === q.id,
                    onClick: Re((te) => b(q.id, te), ["stop"])
                  }, "+" + j(q.labels.length - 2), 9, R0)) : (w(), C("button", {
                    key: 1,
                    type: "button",
                    class: _e(["wf-label-add-inline", { "wf-label-add-inline--empty": !q.labels.length }]),
                    disabled: !!q.deleting_at || l.value === q.id,
                    onClick: Re((te) => b(q.id, te), ["stop"])
                  }, [
                    B(p(se), {
                      icon: "tabler:plus",
                      "aria-hidden": "true"
                    }),
                    q.labels.length ? Y("", !0) : (w(), C("span", P0, "Label"))
                  ], 10, D0))
                ])
              ]),
              v("div", {
                class: "wf-card-foot",
                onClick: D[2] || (D[2] = Re(() => {
                }, ["stop"]))
              }, [
                v("span", {
                  class: _e(["wf-card-run", `wf-card-run--${q.lastRun.present ? q.lastRun.tone : "none"}`]),
                  title: q.lastRun.title
                }, [
                  B(p(se), {
                    icon: q.lastRun.icon,
                    "aria-hidden": "true"
                  }, null, 8, ["icon"]),
                  v("span", null, j(q.lastRun.label), 1),
                  q.runs > 0 ? (w(), C("span", B0, "· " + j(q.runs) + " run" + j(q.runs === 1 ? "" : "s"), 1)) : Y("", !0)
                ], 10, L0),
                B(p(we), {
                  class: "wf-row-menu-btn",
                  disabled: !!q.deleting_at,
                  text: "",
                  rounded: "",
                  severity: "secondary",
                  "aria-label": `Actions for ${q.title}`,
                  onClick: Re((te) => A(q.id, te), ["stop"])
                }, {
                  default: le(() => [
                    B(p(se), {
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
      B(eo, {
        open: u.value,
        "onUpdate:open": D[8] || (D[8] = (L) => u.value = L),
        anchor: s.value,
        align: "left",
        width: 310
      }, {
        default: le(() => [
          x.value ? (w(), C("div", {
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
              (w(!0), C(de, null, Me(x.value.labels, (L) => (w(), C("span", {
                key: L,
                class: "wf-pop-chip is-selected"
              }, [
                v("span", null, j(L), 1),
                v("button", {
                  type: "button",
                  class: "wf-pop-chip-rm",
                  onClick: (q) => R(x.value, L)
                }, "×", 8, q0)
              ]))), 128)),
              x.value.labels.length ? Y("", !0) : (w(), C("span", W0, "No labels assigned"))
            ]),
            D[16] || (D[16] = v("div", { class: "wf-pop-sec" }, "Add label", -1)),
            B(p(ct), {
              ref_key: "labelInputRef",
              ref: c,
              modelValue: a.value,
              "onUpdate:modelValue": D[4] || (D[4] = (L) => a.value = L),
              class: "wf-pop-input",
              type: "text",
              placeholder: "Type label and press Enter…",
              onKeydown: [
                D[5] || (D[5] = nt(Re((L) => I(x.value), ["stop", "prevent"]), ["enter"])),
                D[6] || (D[6] = nt(Re((L) => u.value = !1, ["stop"]), ["escape"]))
              ]
            }, null, 8, ["modelValue"]),
            m.value.length ? (w(), C("div", j0, [
              (w(!0), C(de, null, Me(m.value, (L) => (w(), C("button", {
                key: L,
                type: "button",
                class: "wf-pop-chip",
                onClick: (q) => I(x.value, L)
              }, "+ " + j(L), 9, G0))), 128))
            ])) : Y("", !0)
          ], 8, V0)) : Y("", !0)
        ]),
        _: 1
      }, 8, ["open", "anchor"]),
      B(eo, {
        open: y.value,
        "onUpdate:open": D[14] || (D[14] = (L) => y.value = L),
        anchor: f.value,
        align: "right",
        width: 216
      }, {
        default: le(() => [
          $.value ? (w(), C("div", {
            key: 0,
            class: "wf-row-menu",
            role: "menu",
            "aria-label": "Workflow actions",
            onClick: D[13] || (D[13] = Re(() => {
            }, ["stop"]))
          }, [
            e.folders.length ? (w(), C(de, { key: 0 }, [
              D[19] || (D[19] = v("div", { class: "wf-row-menu-sec" }, "Move to folder", -1)),
              (w(!0), C(de, null, Me(e.folders, (L) => (w(), C("button", {
                key: L.id,
                type: "button",
                class: "wf-row-menu-item",
                role: "menuitem",
                onClick: (q) => {
                  o("move-to-folder", $.value.id, L.id), y.value = !1;
                }
              }, [
                v("span", {
                  class: _e(["wf-folder-dot", `wf-dot--${L.color}`]),
                  "aria-hidden": "true"
                }, null, 2),
                v("span", X0, j(L.name), 1),
                $.value.groupId === L.id ? (w(), ce(p(se), {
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
                  o("move-to-folder", $.value.id, null), y.value = !1;
                })
              }, [
                D[17] || (D[17] = v("span", {
                  class: "wf-folder-dot wf-dot--slate",
                  "aria-hidden": "true"
                }, null, -1)),
                D[18] || (D[18] = v("span", { class: "wf-menu-grow" }, "Uncategorized", -1)),
                $.value.groupId ? Y("", !0) : (w(), ce(p(se), {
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
                o("share", $.value, f.value), y.value = !1;
              })
            }, [
              B(p(se), {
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
              onClick: D[11] || (D[11] = (L) => V($.value))
            }, [
              B(p(se), {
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
                o("ask-delete", $.value, f.value), y.value = !1;
              })
            }, [
              B(p(se), {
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
      const y = Array.isArray(h.files) ? h.files[0] : void 0;
      if (y) {
        s.value = "";
        try {
          o.value = await y.text();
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
      let y;
      try {
        y = JSON.parse(h);
      } catch {
        s.value = "That isn’t valid JSON — paste a Workflow export.";
        return;
      }
      r.value = !0, s.value = "";
      try {
        const { flowId: k } = await wb(y);
        i("open", k);
      } catch (k) {
        s.value = qe(k, "Couldn’t import this Workflow.");
      } finally {
        r.value = !1;
      }
    }
    return (h, y) => (w(), ce(p(Ut), {
      visible: e.open,
      modal: !0,
      "dismissable-mask": !0,
      class: "kx-modal",
      pt: c,
      "aria-label": "Import Workflow",
      "onUpdate:visible": u
    }, {
      header: le(() => [
        v("span", J0, [
          B(p(se), {
            icon: "tabler:file-import",
            "aria-hidden": "true"
          })
        ]),
        y[2] || (y[2] = v("div", {
          class: "kx-modal-head-text",
          style: { flex: "1" }
        }, [
          v("div", { class: "kx-modal-head-title" }, "Import a Workflow"),
          v("div", { class: "kx-modal-head-sub" }, "Paste an exported Workflow or choose a file. We’ll create a draft copy.")
        ], -1))
      ]),
      footer: le(() => [
        B(p(we), {
          severity: "secondary",
          outlined: "",
          onClick: y[1] || (y[1] = (k) => i("close"))
        }, {
          default: le(() => [...y[4] || (y[4] = [
            me("Cancel", -1)
          ])]),
          _: 1
        }),
        B(p(we), {
          disabled: r.value,
          loading: r.value,
          onClick: f
        }, {
          default: le(() => [
            r.value ? Y("", !0) : (w(), ce(p(se), {
              key: 0,
              icon: "tabler:file-import",
              "aria-hidden": "true"
            })),
            y[5] || (y[5] = v("span", null, "Import", -1))
          ]),
          _: 1
        }, 8, ["disabled", "loading"])
      ]),
      default: le(() => [
        v("div", Q0, [
          v("div", ek, [
            B(p(Jw), {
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
              chooseicon: le(() => [
                B(p(se), {
                  icon: "tabler:upload",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 512)
          ]),
          v("div", tk, [
            y[3] || (y[3] = v("label", { class: "kx-field-lbl" }, "Exported Workflow JSON", -1)),
            B(p(ql), {
              modelValue: o.value,
              "onUpdate:modelValue": y[0] || (y[0] = (k) => o.value = k),
              class: "kx-input wf-import-text wf-mono",
              rows: "9",
              placeholder: '{ "title": "My Workflow", "spec": { … } }',
              "aria-label": "Exported Workflow JSON"
            }, null, 8, ["modelValue"])
          ]),
          s.value ? (w(), ce(p(Xe), {
            key: 0,
            class: "wf-setup-error",
            severity: "error",
            closable: !1
          }, {
            default: le(() => [
              me(j(s.value), 1)
            ]),
            _: 1
          })) : Y("", !0)
        ])
      ]),
      _: 1
    }, 8, ["visible"]));
  }
}), Ps = "kickside-share";
function ok(e, t = "Workflow") {
  return {
    resource_id: e,
    access_url: `/api/v1/component-access/grants/${encodeURIComponent(e)}`,
    share_url: `/api/v1/component-access/share/${encodeURIComponent(e)}`,
    title: t.trim() || "Workflow"
  };
}
async function Ip(e, t, n, i, o) {
  if (e.innerHTML = "", !customElements.get(Ps))
    try {
      await Gr(Ps, { timeoutMs: 8e3 });
    } catch (f) {
      const h = f instanceof Error && f.message ? f.message : "Could not load sharing dialog.";
      return o?.(h), i(), null;
    }
  const r = document.createElement(Ps);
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
}, Mk = { class: "kx-empty-ico" }, Tk = { class: "kx-empty-sub" }, yc = "kickside.workflows.collapsedGroups", Ok = /* @__PURE__ */ Ce({
  __name: "WorkflowList",
  emits: ["open"],
  setup(e, { emit: t }) {
    const n = t, i = Jf(), o = W(() => {
      const ge = i.value || {};
      return (typeof ge.parentId == "string" ? ge.parentId : "").trim();
    });
    function r() {
      try {
        const ge = localStorage.getItem(yc);
        if (!ge) return /* @__PURE__ */ new Set();
        const re = JSON.parse(ge);
        return Array.isArray(re) ? new Set(re.map(String)) : /* @__PURE__ */ new Set();
      } catch {
        return /* @__PURE__ */ new Set();
      }
    }
    function s(ge) {
      try {
        localStorage.setItem(yc, JSON.stringify([...ge]));
      } catch {
      }
    }
    const a = G([]), l = G([]), c = G(!0), u = G(""), d = G(!1), f = W(() => c.value && a.value.length === 0), h = G(""), y = G(""), k = G(""), g = G([]), E = G(null), x = G("folder"), $ = G("list"), m = G(r()), M = G(""), b = G(""), P = G(!1), I = G(!1), R = G(!1), A = G(!1), V = G(null), T = G(""), J = G("coral"), _ = G(!1), N = ["coral", "blue", "emerald", "amber", "violet", "slate"], S = G(null), D = G(null), L = G(null), q = G(null), te = G(null);
    let ee = 0;
    function ue(ge = null) {
      ee += 1;
      const re = L.value?.getRootNode();
      q.value = re?.activeElement instanceof HTMLElement ? re.activeElement : null, te.value = ge;
    }
    async function Z() {
      const ge = ee, re = q.value, ve = te.value;
      await ze();
      const Ze = L.value?.getRootNode();
      await _p({
        root: Ze ?? null,
        target: re,
        fallback: ve,
        isCurrent: () => ge === ee
      }) && (ee += 1, q.value = null, te.value = null);
    }
    const ie = new Rb({
      createWorkflow: (ge, re) => Rw(ge, re),
      applyScaffold: (ge) => dp(ge, Lb()).then(() => {
      }),
      setLabels: (ge, re) => Gl(ge, re).then(() => {
      }),
      deleteWorkflow: (ge) => ic(ge)
    }), ne = W(() => Nb(a.value)), Q = W(() => Ob(ne.value)), X = W(() => {
      const ge = /* @__PURE__ */ new Map();
      for (const re of ne.value)
        for (const ve of re.labels) {
          const Ze = ve.toLowerCase(), Qe = ge.get(Ze);
          Qe ? Qe.count += 1 : ge.set(Ze, { label: ve, count: 1 });
        }
      return [...ge.values()].sort((re, ve) => ve.count - re.count || re.label.localeCompare(ve.label, void 0, { sensitivity: "base" }));
    }), F = W(() => {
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
    }), ae = W(() => !!E.value || g.value.length > 0);
    function ye(ge) {
      if (!ge.length) return "Empty — drop workflows here";
      const re = ge.filter((Ze) => Ze.status.published).length, ve = ge.length - re;
      return [re > 0 ? `${re} published` : "", ve > 0 ? `${ve} draft` : ""].filter(Boolean).join(" · ");
    }
    const Te = W(() => {
      if (x.value === "flat")
        return [{
          key: "__flat__",
          folderId: void 0,
          header: "",
          color: "slate",
          empty: !1,
          editable: !1,
          rows: F.value
        }];
      if (x.value === "folder") {
        const ge = !k.value.trim() && !ae.value;
        return Ib(F.value, l.value, ge);
      }
      return x.value === "status" ? Mb(F.value) : Ab(F.value).map((ge) => ({
        key: `label:${ge.key}`,
        folderId: void 0,
        header: ge.header,
        color: ge.key === Qa ? "slate" : "coral",
        empty: ge.key === Qa,
        editable: !1,
        rows: ge.rows
      }));
    }), be = W(() => !(x.value === "flat" || x.value === "folder" && l.value.length === 0)), xe = W(() => {
      if (!be.value)
        return F.value.map((re) => ({ kind: "row", key: re.id, row: re }));
      const ge = [];
      for (const re of Te.value) {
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
          summary: ye(re.rows),
          collapsed: ve
        }), !ve)
          for (const Ze of re.rows)
            ge.push({ kind: "row", key: `${re.key}:${Ze.id}`, row: Ze });
      }
      return ge;
    }), U = W(() => a.value.length);
    function H(ge) {
      const re = new Set(m.value);
      re.has(ge) ? re.delete(ge) : re.add(ge), m.value = re, s(re);
    }
    function O(ge, re) {
      a.value = a.value.map((ve) => ve.id === ge ? { ...ve, labels: re } : ve);
    }
    async function z(ge, re) {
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
        await Iw(ge, re);
      } catch (Qe) {
        a.value = Ze, h.value = qe(Qe, "Couldn’t move this Workflow.");
      }
    }
    function K() {
      ue(), V.value = null, T.value = "", J.value = "coral", h.value = "", A.value = !0;
    }
    function pe(ge) {
      const re = l.value.find((ve) => ve.id === ge);
      re && (ue(), V.value = re.id, T.value = re.name, J.value = re.color, h.value = "", A.value = !0);
    }
    function $e() {
      A.value = !1, Z();
    }
    async function Ie() {
      const ge = T.value.trim();
      if (!(!ge || _.value)) {
        _.value = !0, h.value = "";
        try {
          if (V.value) {
            const re = await Mw(V.value, { name: ge, color: J.value });
            l.value = l.value.map((ve) => ve.id === re.id ? { ...ve, ...re } : ve), a.value = a.value.map(
              (ve) => ve.group_id === re.id ? { ...ve, group_name: re.name, group_color: re.color } : ve
            );
          } else {
            const re = await Tw(ge, J.value);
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
        await Ow(ge), l.value = l.value.filter((re) => re.id !== ge), a.value = a.value.map(
          (re) => re.group_id === ge ? { ...re, group_id: null, group_name: void 0, group_color: void 0 } : re
        );
      } catch (re) {
        h.value = qe(re, "Couldn’t delete folder.");
      }
    }
    function Oe() {
      E.value = null, g.value = [];
    }
    function Pe(ge) {
      g.value = g.value.filter((re) => re.toLowerCase() !== ge.toLowerCase());
    }
    const Ve = kw();
    async function lt() {
      const ge = Ve();
      c.value = !0, u.value = "";
      try {
        const re = await Vl({ includeInterfaces: !1, includePreviews: !0, limit: 100 });
        if (!ge()) return;
        a.value = re, d.value = !0;
        const ve = await Aw().catch(() => null);
        ge() && ve && (l.value = ve.groups);
      } catch (re) {
        ge() && (u.value = qe(re, "Couldn’t load your Workflows."));
      } finally {
        ge() && (c.value = !1);
      }
    }
    const ft = W(() => !!M.value.trim() && !P.value);
    function go() {
      ue(), M.value = "", b.value = "", h.value = "", I.value = !0;
    }
    function jn() {
      I.value = !1, Z(), ie.pendingDraftId && ie.abandon().then(lt);
    }
    async function Sn() {
      if (!I.value || P.value) return;
      const ge = M.value.trim();
      if (!ge) {
        h.value = "Name your Workflow first.";
        return;
      }
      P.value = !0, h.value = "";
      try {
        const re = await ie.create(ge, b.value, o.value || void 0);
        I.value = !1, n("open", re, ge);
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
      ue(), R.value = !0;
    }
    function vs() {
      R.value = !1, Z();
    }
    function _i(ge) {
      const re = Array.from(L.value?.querySelectorAll("button[aria-label]") ?? []).find((ve) => ve.getAttribute("aria-label") === `Actions for ${ge.title}`) ?? null;
      ue(re), pn.value = !1, dn.value = ge;
    }
    function $i() {
      pn.value = !1, dn.value = null, Z();
    }
    async function gs() {
      pn.value && (pn.value = !1, await ze(), L.value?.querySelector('button[aria-label^="Actions for"]')?.focus(), ee += 1, q.value = null, te.value = null);
    }
    async function ms() {
      const ge = dn.value;
      if (!(!ge || fn.value)) {
        fn.value = !0, h.value = "";
        try {
          await ic(ge.id), ws(ge.id), await lt(), pn.value = !0, dn.value = null;
        } catch (re) {
          h.value = qe(re, "Couldn’t delete this Workflow.");
        } finally {
          fn.value = !1;
        }
      }
    }
    let Rt = null, Cn = 0, Nn = !0;
    async function Ei(ge) {
      const re = Array.from(L.value?.querySelectorAll("button[aria-label]") ?? []).find((Qe) => Qe.getAttribute("aria-label") === `Actions for ${ge.title}`) ?? null;
      ue(re), Rt?.dispose(), Rt = null;
      const ve = ++Cn;
      if (S.value = ge, await ze(), !Nn || ve !== Cn || !D.value) return;
      const Ze = await Ip(D.value, ge.id, ge.title, ys, (Qe) => {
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
    function xi(ge) {
      const re = a.value.find((ve) => ve.id === ge);
      n("open", ge, re?.title);
    }
    Qf(lt);
    const { acceptDeletion: ws } = mb(a, (ge) => ge.id, void 0, lt);
    return (ge, re) => (w(), C("div", {
      ref_key: "rootEl",
      ref: L,
      class: "wf-list kx"
    }, [
      B(e1, {
        "total-count": d.value ? U.value : null,
        "filtered-count": d.value ? F.value.length : null,
        "label-counts": X.value,
        "label-vocab": Q.value,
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
      ae.value ? (w(), C("div", ik, [
        re[19] || (re[19] = v("span", { class: "wf-af-label" }, "Active filters:", -1)),
        E.value ? (w(), C("span", rk, [
          v("span", null, "Status: " + j(E.value === "published" ? "Published" : E.value === "edits" ? "Draft edits" : "Draft"), 1),
          v("button", {
            type: "button",
            "aria-label": "Clear status filter",
            onClick: re[5] || (re[5] = (ve) => E.value = null)
          }, "×")
        ])) : Y("", !0),
        (w(!0), C(de, null, Me(g.value, (ve) => (w(), C("span", {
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
          onClick: Oe
        }, "Clear all")
      ])) : Y("", !0),
      h.value ? (w(), ce(p(Xe), {
        key: 1,
        class: "wf-banner",
        severity: "error",
        onClose: re[6] || (re[6] = (ve) => h.value = "")
      }, {
        default: le(() => [
          me(j(h.value), 1)
        ]),
        _: 1
      })) : Y("", !0),
      y.value ? (w(), ce(p(Xe), {
        key: 2,
        class: "wf-banner",
        severity: "error",
        onClose: re[7] || (re[7] = (ve) => y.value = "")
      }, {
        default: le(() => [
          me(j(y.value), 1)
        ]),
        _: 1
      })) : Y("", !0),
      B(p(Ut), {
        visible: A.value,
        modal: !0,
        "dismissable-mask": !0,
        class: "kx-modal",
        pt: mo,
        "aria-label": V.value ? "Rename Folder" : "New Folder",
        "onUpdate:visible": re[9] || (re[9] = (ve) => {
          ve || $e();
        })
      }, {
        header: le(() => [
          v("span", ak, [
            B(p(se), {
              icon: "tabler:folder-plus",
              "aria-hidden": "true"
            })
          ]),
          v("div", lk, [
            v("div", uk, j(V.value ? "Rename folder" : "New workflow folder"), 1),
            re[20] || (re[20] = v("div", { class: "kx-modal-head-sub" }, "Group related workflows together. Deleting a folder keeps its workflows.", -1))
          ])
        ]),
        footer: le(() => [
          B(p(we), {
            severity: "secondary",
            outlined: "",
            onClick: $e
          }, {
            default: le(() => [...re[23] || (re[23] = [
              me("Cancel", -1)
            ])]),
            _: 1
          }),
          B(p(we), {
            disabled: !T.value.trim() || _.value,
            loading: _.value,
            onClick: Ie
          }, {
            default: le(() => [
              v("span", null, j(V.value ? "Save changes" : "Create folder"), 1)
            ]),
            _: 1
          }, 8, ["disabled", "loading"])
        ]),
        default: le(() => [
          v("div", ck, [
            v("div", dk, [
              re[21] || (re[21] = v("label", { class: "kx-field-lbl" }, "Folder name", -1)),
              B(p(ct), {
                modelValue: T.value,
                "onUpdate:modelValue": re[8] || (re[8] = (ve) => T.value = ve),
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
                (w(), C(de, null, Me(N, (ve) => v("button", {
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
      B(p(Ut), {
        visible: I.value,
        modal: !0,
        "dismissable-mask": !0,
        class: "kx-modal",
        pt: mo,
        "aria-label": "New Workflow",
        "onUpdate:visible": re[12] || (re[12] = (ve) => {
          ve || jn();
        })
      }, {
        header: le(() => [
          v("span", vk, [
            B(p(se), {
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
        footer: le(() => [
          B(p(we), {
            severity: "secondary",
            outlined: "",
            onClick: jn
          }, {
            default: le(() => [...re[28] || (re[28] = [
              me("Cancel", -1)
            ])]),
            _: 1
          }),
          B(p(we), {
            disabled: !ft.value,
            loading: P.value,
            onClick: Sn
          }, {
            default: le(() => [
              P.value ? Y("", !0) : (w(), ce(p(se), {
                key: 0,
                icon: "tabler:check",
                "aria-hidden": "true"
              })),
              re[29] || (re[29] = v("span", null, "Create", -1))
            ]),
            _: 1
          }, 8, ["disabled", "loading"])
        ]),
        default: le(() => [
          v("div", gk, [
            v("div", mk, [
              re[25] || (re[25] = v("label", { class: "kx-field-lbl" }, "Name", -1)),
              B(p(ct), {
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
              B(p(ct), {
                modelValue: b.value,
                "onUpdate:modelValue": re[11] || (re[11] = (ve) => b.value = ve),
                class: "kx-input",
                type: "text",
                placeholder: "e.g. sales",
                "aria-label": "Workflow label",
                onKeydown: nt(Sn, ["enter"])
              }, null, 8, ["modelValue"])
            ]),
            o.value ? (w(), C("p", wk, [
              B(p(se), {
                icon: "tabler:folder",
                "aria-hidden": "true"
              }),
              re[27] || (re[27] = v("span", null, "Placed in the selected folder.", -1))
            ])) : Y("", !0)
          ])
        ]),
        _: 1
      }, 8, ["visible"]),
      B(nk, {
        open: R.value,
        onClose: vs,
        onOpen: re[13] || (re[13] = (ve) => n("open", ve))
      }, null, 8, ["open"]),
      B(p(Ut), {
        visible: !!dn.value,
        modal: !0,
        "dismissable-mask": !0,
        class: "kx-modal wf-del-modal",
        pt: mo,
        "aria-label": "Delete Workflow",
        "onUpdate:visible": re[14] || (re[14] = (ve) => {
          ve || $i();
        }),
        onAfterHide: gs
      }, {
        header: le(() => [
          v("span", bk, [
            B(p(se), {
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
        footer: le(() => [
          B(p(we), {
            severity: "secondary",
            outlined: "",
            onClick: $i
          }, {
            default: le(() => [...re[33] || (re[33] = [
              me("Cancel", -1)
            ])]),
            _: 1
          }),
          B(p(we), {
            severity: "danger",
            disabled: fn.value,
            loading: fn.value,
            onClick: ms
          }, {
            default: le(() => [
              fn.value ? Y("", !0) : (w(), ce(p(se), {
                key: 0,
                icon: "tabler:trash",
                "aria-hidden": "true"
              })),
              re[34] || (re[34] = v("span", null, "Delete", -1))
            ]),
            _: 1
          }, 8, ["disabled", "loading"])
        ]),
        default: le(() => [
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
        class: _e(["kx-body", { "kx-body--state": !f.value && !F.value.length }])
      }, [
        u.value && a.value.length ? (w(), ce(p(Xe), {
          key: 0,
          class: "wf-banner",
          severity: "error"
        }, {
          default: le(() => [
            me(j(u.value) + " ", 1),
            B(p(we), {
              label: "Retry",
              size: "small",
              text: "",
              onClick: lt
            })
          ]),
          _: 1
        })) : Y("", !0),
        f.value ? (w(), C("div", $k, [
          v("div", Ek, [
            (w(), C(de, null, Me(3, (ve) => v("div", {
              key: ve,
              class: "wf-list-skeleton-row"
            }, [
              B(p(nc), {
                width: "2rem",
                height: "2rem",
                animation: "none"
              }),
              B(p(nc), {
                width: "min(12rem, 45%)",
                height: "0.875rem",
                animation: "none"
              })
            ])), 64))
          ])
        ])) : u.value && !a.value.length ? (w(), C("div", xk, [
          re[35] || (re[35] = v("p", { class: "kx-empty-title" }, "Couldn’t load Workflows", -1)),
          v("p", Sk, j(u.value), 1),
          B(p(we), {
            label: "Retry",
            onClick: lt
          })
        ])) : !F.value.length && !k.value.trim() && !ae.value ? (w(), C("div", Ck, [
          v("div", Nk, [
            B(p(se), {
              icon: "tabler:route",
              "aria-hidden": "true"
            })
          ]),
          re[36] || (re[36] = v("p", { class: "kx-empty-title" }, "No Workflows yet", -1)),
          re[37] || (re[37] = v("p", { class: "kx-empty-sub" }, "Create a Workflow from typed Blocks, then publish it when it’s ready.", -1))
        ])) : F.value.length ? $.value === "cards" ? (w(), ce(Z0, {
          key: 5,
          sections: Te.value,
          "collapsed-keys": m.value,
          folders: l.value,
          "all-labels": Q.value,
          draggable: x.value === "folder" && l.value.length > 0,
          "show-headers": be.value,
          onOpen: xi,
          onLabelsSaved: O,
          onLabelError: re[15] || (re[15] = (ve) => y.value = ve),
          onExportError: re[16] || (re[16] = (ve) => h.value = ve),
          onShare: Ei,
          onAskDelete: _i,
          onToggleGroup: H,
          onMoveToFolder: z,
          onRenameFolder: pe,
          onDeleteFolder: ke
        }, null, 8, ["sections", "collapsed-keys", "folders", "all-labels", "draggable", "show-headers"])) : (w(), ce(p0, {
          key: 6,
          items: xe.value,
          folders: l.value,
          "all-labels": Q.value,
          "show-folder-col": x.value !== "folder" && l.value.length > 0,
          draggable: x.value === "folder" && l.value.length > 0,
          onOpen: xi,
          onLabelsSaved: O,
          onLabelError: re[17] || (re[17] = (ve) => y.value = ve),
          onExportError: re[18] || (re[18] = (ve) => h.value = ve),
          onShare: Ei,
          onAskDelete: _i,
          onToggleGroup: H,
          onMoveToFolder: z,
          onRenameFolder: pe,
          onDeleteFolder: ke
        }, null, 8, ["items", "folders", "all-labels", "show-folder-col", "draggable"])) : (w(), C("div", Ik, [
          v("div", Mk, [
            B(p(se), {
              icon: "tabler:search",
              "aria-hidden": "true"
            })
          ]),
          re[38] || (re[38] = v("p", { class: "kx-empty-title" }, "No matching Workflows", -1)),
          v("p", Tk, j(ae.value ? "Try clearing one of your active status or label filters." : `Nothing matches "${k.value}".`), 1),
          ae.value ? (w(), ce(p(we), {
            key: 0,
            severity: "secondary",
            outlined: "",
            label: "Clear filters",
            onClick: Oe
          })) : Y("", !0)
        ]))
      ], 2),
      S.value ? (w(), C("div", {
        key: 3,
        ref_key: "shareHost",
        ref: D
      }, null, 512)) : Y("", !0)
    ], 512));
  }
});
function Xo(e) {
  return ep() ? (Qi(e), !0) : !1;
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
const Mp = (e) => e();
function Vk(e = Mp) {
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
  return { isActive: mw(t), pause: n, resume: i, eventFilter: o };
}
function wc(e, t = !1, n = "Timeout") {
  return new Promise((i, o) => {
    setTimeout(t ? () => o(n) : i, e);
  });
}
function Fk(e, t, n = {}) {
  const {
    eventFilter: i = Mp,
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
  if (!Ll(e))
    return vw(e);
  const n = Array.isArray(e.value) ? Array.from({ length: e.value.length }) : {};
  for (const i in e.value)
    n[i] = gw(() => ({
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
function tl(e, t = !1) {
  function n(d, { flush: f = "sync", deep: h = !1, timeout: y, throwOnTimeout: k } = {}) {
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
    return y != null && x.push(
      wc(y, k).then(() => tn(e)).finally(() => g?.())
    ), Promise.race(x);
  }
  function i(d, f) {
    if (!Ll(d))
      return n((m) => m === d, f);
    const { flush: h = "sync", deep: y = !1, timeout: k, throwOnTimeout: g } = f ?? {};
    let E = null;
    const $ = [new Promise((m) => {
      E = Ne(
        [e, d],
        ([M, b]) => {
          t !== (M === b) && (E?.(), m(M));
        },
        {
          flush: h,
          deep: y,
          immediate: !0
        }
      );
    })];
    return k != null && $.push(
      wc(k, g).then(() => tn(e)).finally(() => (E?.(), tn(e)))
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
      const y = Array.from(h);
      return y.includes(d) || y.includes(tn(d));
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
      return tl(e, !t);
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
      return tl(e, !t);
    }
  };
}
function nl(e) {
  return tl(e);
}
function Hk(e) {
  var t;
  const n = tn(e);
  return (t = n?.$el) != null ? t : n;
}
const Tp = Ak ? window : void 0;
function Op(...e) {
  let t, n, i, o;
  if (typeof e[0] == "string" || Array.isArray(e[0]) ? ([n, i, o] = e, t = Tp) : [t, n, i, o] = e, !t)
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
        ...n.flatMap((h) => i.map((y) => a(u, h, y, f)))
      );
    },
    { immediate: !0, flush: "post" }
  ), c = () => {
    l(), s();
  };
  return Xo(c), c;
}
function Uk(e) {
  return typeof e == "function" ? e : typeof e == "string" ? (t) => t.key === e : Array.isArray(e) ? (t) => e.includes(t.key) : () => !0;
}
function bc(...e) {
  let t, n, i = {};
  e.length === 3 ? (t = e[0], n = e[1], i = e[2]) : e.length === 2 ? typeof e[1] == "object" ? (t = !0, n = e[0], i = e[1]) : (t = e[0], n = e[1]) : (t = !0, n = e[0]);
  const {
    target: o = Tp,
    eventName: r = "keydown",
    passive: s = !1,
    dedupe: a = !1
  } = i, l = Uk(t);
  return Op(o, r, (u) => {
    u.repeat && tn(a) || l(u) && n(u);
  }, s);
}
function qk(e) {
  return JSON.parse(JSON.stringify(e));
}
function Ls(e, t, n, i = {}) {
  var o, r, s;
  const {
    clone: a = !1,
    passive: l = !1,
    eventName: c,
    deep: u = !1,
    defaultValue: d,
    shouldEmit: f
  } = i, h = Wn(), y = n || h?.emit || ((o = h?.$emit) == null ? void 0 : o.bind(h)) || ((s = (r = h?.proxy) == null ? void 0 : r.$emit) == null ? void 0 : s.bind(h?.proxy));
  let k = c;
  t || (t = "modelValue"), k = k || `update:${t.toString()}`;
  const g = ($) => a ? typeof a == "function" ? a($) : qk($) : $, E = () => Rk(e[t]) ? g(e[t]) : d, x = ($) => {
    f ? f($) && y(k, $) : y(k, $);
  };
  if (l) {
    const $ = E(), m = G($);
    let M = !1;
    return Ne(
      () => e[t],
      (b) => {
        M || (M = !0, m.value = g(b), ze(() => M = !1));
      }
    ), Ne(
      m,
      (b) => {
        !M && (b !== e[t] || u) && x(b);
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
  return new nr(n);
}
function nr(e) {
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
nr.prototype = Jr.prototype = {
  constructor: nr,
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
        n[o] = kc(n[o], e.name, t);
      else if (t == null)
        for (o in n)
          n[o] = kc(n[o], e.name, null);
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
function Gk(e, t) {
  for (var n = 0, i = e.length, o; n < i; ++n)
    if ((o = e[n]).name === t)
      return o.value;
}
function kc(e, t, n) {
  for (var i = 0, o = e.length; i < o; ++i)
    if (e[i].name === t) {
      e[i] = Wk, e = e.slice(0, i).concat(e.slice(i + 1));
      break;
    }
  return n != null && e.push({ name: t, value: n }), e;
}
var ol = "http://www.w3.org/1999/xhtml";
const _c = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: ol,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};
function Qr(e) {
  var t = e += "", n = t.indexOf(":");
  return n >= 0 && (t = e.slice(0, n)) !== "xmlns" && (e = e.slice(n + 1)), _c.hasOwnProperty(t) ? { space: _c[t], local: e } : e;
}
function Yk(e) {
  return function() {
    var t = this.ownerDocument, n = this.namespaceURI;
    return n === ol && t.documentElement.namespaceURI === ol ? t.createElement(e) : t.createElementNS(n, e);
  };
}
function Xk(e) {
  return function() {
    return this.ownerDocument.createElementNS(e.space, e.local);
  };
}
function Ap(e) {
  var t = Qr(e);
  return (t.local ? Xk : Yk)(t);
}
function Kk() {
}
function Kl(e) {
  return e == null ? Kk : function() {
    return this.querySelector(e);
  };
}
function Zk(e) {
  typeof e != "function" && (e = Kl(e));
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
function Rp(e) {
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
  typeof e == "function" ? e = e_(e) : e = Rp(e);
  for (var t = this._groups, n = t.length, i = [], o = [], r = 0; r < n; ++r)
    for (var s = t[r], a = s.length, l, c = 0; c < a; ++c)
      (l = s[c]) && (i.push(e.call(l, l.__data__, c, s)), o.push(l));
  return new wt(i, o);
}
function Dp(e) {
  return function() {
    return this.matches(e);
  };
}
function Pp(e) {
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
  return this.select(e == null ? i_ : o_(typeof e == "function" ? e : Pp(e)));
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
  return this.selectAll(e == null ? a_ : l_(typeof e == "function" ? e : Pp(e)));
}
function c_(e) {
  typeof e != "function" && (e = Dp(e));
  for (var t = this._groups, n = t.length, i = new Array(n), o = 0; o < n; ++o)
    for (var r = t[o], s = r.length, a = i[o] = [], l, c = 0; c < s; ++c)
      (l = r[c]) && e.call(l, l.__data__, c, r) && a.push(l);
  return new wt(i, this._parents);
}
function Lp(e) {
  return new Array(e.length);
}
function d_() {
  return new wt(this._enter || this._groups.map(Lp), this._parents);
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
    var u = i[c], d = o[c], f = d.length, h = m_(e.call(u, u && u.__data__, c, i)), y = h.length, k = a[c] = new Array(y), g = s[c] = new Array(y), E = l[c] = new Array(f);
    n(u, d, k, g, E, h, t);
    for (var x = 0, $ = 0, m, M; x < y; ++x)
      if (m = k[x]) {
        for (x >= $ && ($ = x + 1); !(M = g[$]) && ++$ < y; )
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
  return new wt(this._exit || this._groups.map(Lp), this._parents);
}
function w_(e, t, n) {
  var i = this.enter(), o = this, r = this.exit();
  return typeof e == "function" ? (i = e(i), i && (i = i.selection())) : i = i.append(e + ""), t != null && (o = t(o), o && (o = o.selection())), n == null ? r.remove() : n(r), i && o ? i.merge(o).order() : o;
}
function b_(e) {
  for (var t = e.selection ? e.selection() : e, n = this._groups, i = t._groups, o = n.length, r = i.length, s = Math.min(o, r), a = new Array(o), l = 0; l < s; ++l)
    for (var c = n[l], u = i[l], d = c.length, f = a[l] = new Array(d), h, y = 0; y < d; ++y)
      (h = c[y] || u[y]) && (f[y] = h);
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
function Bp(e) {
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
  return e.style.getPropertyValue(t) || Bp(e).getComputedStyle(e, null).getPropertyValue(t);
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
function Vp(e) {
  return e.trim().split(/^|\s+/);
}
function Zl(e) {
  return e.classList || new Fp(e);
}
function Fp(e) {
  this._node = e, this._names = Vp(e.getAttribute("class") || "");
}
Fp.prototype = {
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
function zp(e, t) {
  for (var n = Zl(e), i = -1, o = t.length; ++i < o; )
    n.add(t[i]);
}
function Hp(e, t) {
  for (var n = Zl(e), i = -1, o = t.length; ++i < o; )
    n.remove(t[i]);
}
function W_(e) {
  return function() {
    zp(this, e);
  };
}
function j_(e) {
  return function() {
    Hp(this, e);
  };
}
function G_(e, t) {
  return function() {
    (t.apply(this, arguments) ? zp : Hp)(this, e);
  };
}
function Y_(e, t) {
  var n = Vp(e + "");
  if (arguments.length < 2) {
    for (var i = Zl(this.node()), o = -1, r = n.length; ++o < r; )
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
  var t = typeof e == "function" ? e : Ap(e);
  return this.select(function() {
    return this.appendChild(t.apply(this, arguments));
  });
}
function l$() {
  return null;
}
function u$(e, t) {
  var n = typeof e == "function" ? e : Ap(e), i = t == null ? l$ : typeof t == "function" ? t : Kl(t);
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
function Up(e, t, n) {
  var i = Bp(e), o = i.CustomEvent;
  typeof o == "function" ? o = new o(t, n) : (o = i.document.createEvent("Event"), n ? (o.initEvent(t, n.bubbles, n.cancelable), o.detail = n.detail) : o.initEvent(t, !1, !1)), e.dispatchEvent(o);
}
function k$(e, t) {
  return function() {
    return Up(this, e, t);
  };
}
function _$(e, t) {
  return function() {
    return Up(this, e, t.apply(this, arguments));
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
var qp = [null];
function wt(e, t) {
  this._groups = e, this._parents = t;
}
function hi() {
  return new wt([[document.documentElement]], qp);
}
function x$() {
  return this;
}
wt.prototype = hi.prototype = {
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
  return typeof e == "string" ? new wt([[document.querySelector(e)]], [document.documentElement]) : new wt([[e]], qp);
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
const C$ = { passive: !1 }, Ko = { capture: !0, passive: !1 };
function Bs(e) {
  e.stopImmediatePropagation();
}
function to(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function Wp(e) {
  var t = e.document.documentElement, n = Ct(e).on("dragstart.drag", to, Ko);
  "onselectstart" in t ? n.on("selectstart.drag", to, Ko) : (t.__noselect = t.style.MozUserSelect, t.style.MozUserSelect = "none");
}
function jp(e, t) {
  var n = e.document.documentElement, i = Ct(e).on("dragstart.drag", null);
  t && (i.on("click.drag", to, Ko), setTimeout(function() {
    i.on("click.drag", null);
  }, 0)), "onselectstart" in n ? i.on("selectstart.drag", null) : (n.style.MozUserSelect = n.__noselect, delete n.__noselect);
}
const Ri = (e) => () => e;
function il(e, {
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
il.prototype.on = function() {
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
      var b = $(this, t.call(this, m, M), m, M, "mouse");
      b && (Ct(m.view).on("mousemove.drag", y, Ko).on("mouseup.drag", k, Ko), Wp(m.view), Bs(m), c = !1, a = m.clientX, l = m.clientY, b("start", m));
    }
  }
  function y(m) {
    if (to(m), !c) {
      var M = m.clientX - a, b = m.clientY - l;
      c = M * M + b * b > d;
    }
    o.mouse("drag", m);
  }
  function k(m) {
    Ct(m.view).on("mousemove.drag mouseup.drag", null), jp(m.view, c), to(m), o.mouse("end", m);
  }
  function g(m, M) {
    if (e.call(this, m, M)) {
      var b = m.changedTouches, P = t.call(this, m, M), I = b.length, R, A;
      for (R = 0; R < I; ++R)
        (A = $(this, P, m, M, b[R].identifier, b[R])) && (Bs(m), A("start", m, b[R]));
    }
  }
  function E(m) {
    var M = m.changedTouches, b = M.length, P, I;
    for (P = 0; P < b; ++P)
      (I = o[M[P].identifier]) && (to(m), I("drag", m, M[P]));
  }
  function x(m) {
    var M = m.changedTouches, b = M.length, P, I;
    for (u && clearTimeout(u), u = setTimeout(function() {
      u = null;
    }, 500), P = 0; P < b; ++P)
      (I = o[M[P].identifier]) && (Bs(m), I("end", m, M[P]));
  }
  function $(m, M, b, P, I, R) {
    var A = r.copy(), V = Pt(R || b, M), T, J, _;
    if ((_ = n.call(m, new il("beforestart", {
      sourceEvent: b,
      target: f,
      identifier: I,
      active: s,
      x: V[0],
      y: V[1],
      dx: 0,
      dy: 0,
      dispatch: A
    }), P)) != null)
      return T = _.x - V[0] || 0, J = _.y - V[1] || 0, function N(S, D, L) {
        var q = V, te;
        switch (S) {
          case "start":
            o[I] = N, te = s++;
            break;
          case "end":
            delete o[I], --s;
          case "drag":
            V = Pt(L || D, M), te = s;
            break;
        }
        A.call(
          S,
          m,
          new il(S, {
            sourceEvent: D,
            subject: _,
            target: f,
            identifier: I,
            active: te,
            x: V[0] + T,
            y: V[1] + J,
            dx: V[0] - q[0],
            dy: V[1] - q[1],
            dispatch: A
          }),
          P
        );
      };
  }
  return f.filter = function(m) {
    return arguments.length ? (e = typeof m == "function" ? m : Ri(!!m), f) : e;
  }, f.container = function(m) {
    return arguments.length ? (t = typeof m == "function" ? m : Ri(m), f) : t;
  }, f.subject = function(m) {
    return arguments.length ? (n = typeof m == "function" ? m : Ri(m), f) : n;
  }, f.touchable = function(m) {
    return arguments.length ? (i = typeof m == "function" ? m : Ri(!!m), f) : i;
  }, f.on = function() {
    var m = r.on.apply(r, arguments);
    return m === r ? f : m;
  }, f.clickDistance = function(m) {
    return arguments.length ? (d = (m = +m) * m, f) : Math.sqrt(d);
  }, f;
}
function Jl(e, t, n) {
  e.prototype = t.prototype = n, n.constructor = e;
}
function Gp(e, t) {
  var n = Object.create(e.prototype);
  for (var i in t)
    n[i] = t[i];
  return n;
}
function vi() {
}
var Zo = 0.7, kr = 1 / Zo, no = "\\s*([+-]?\\d+)\\s*", Jo = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", Wt = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", A$ = /^#([0-9a-f]{3,8})$/, R$ = new RegExp(`^rgb\\(${no},${no},${no}\\)$`), D$ = new RegExp(`^rgb\\(${Wt},${Wt},${Wt}\\)$`), P$ = new RegExp(`^rgba\\(${no},${no},${no},${Jo}\\)$`), L$ = new RegExp(`^rgba\\(${Wt},${Wt},${Wt},${Jo}\\)$`), B$ = new RegExp(`^hsl\\(${Jo},${Wt},${Wt}\\)$`), V$ = new RegExp(`^hsla\\(${Jo},${Wt},${Wt},${Jo}\\)$`), $c = {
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
Jl(vi, zn, {
  copy(e) {
    return Object.assign(new this.constructor(), this, e);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: Ec,
  // Deprecated! Use color.formatHex.
  formatHex: Ec,
  formatHex8: F$,
  formatHsl: z$,
  formatRgb: xc,
  toString: xc
});
function Ec() {
  return this.rgb().formatHex();
}
function F$() {
  return this.rgb().formatHex8();
}
function z$() {
  return Yp(this).formatHsl();
}
function xc() {
  return this.rgb().formatRgb();
}
function zn(e) {
  var t, n;
  return e = (e + "").trim().toLowerCase(), (t = A$.exec(e)) ? (n = t[1].length, t = parseInt(t[1], 16), n === 6 ? Sc(t) : n === 3 ? new mt(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : n === 8 ? Di(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : n === 4 ? Di(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = R$.exec(e)) ? new mt(t[1], t[2], t[3], 1) : (t = D$.exec(e)) ? new mt(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = P$.exec(e)) ? Di(t[1], t[2], t[3], t[4]) : (t = L$.exec(e)) ? Di(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = B$.exec(e)) ? Ic(t[1], t[2] / 100, t[3] / 100, 1) : (t = V$.exec(e)) ? Ic(t[1], t[2] / 100, t[3] / 100, t[4]) : $c.hasOwnProperty(e) ? Sc($c[e]) : e === "transparent" ? new mt(NaN, NaN, NaN, 0) : null;
}
function Sc(e) {
  return new mt(e >> 16 & 255, e >> 8 & 255, e & 255, 1);
}
function Di(e, t, n, i) {
  return i <= 0 && (e = t = n = NaN), new mt(e, t, n, i);
}
function H$(e) {
  return e instanceof vi || (e = zn(e)), e ? (e = e.rgb(), new mt(e.r, e.g, e.b, e.opacity)) : new mt();
}
function rl(e, t, n, i) {
  return arguments.length === 1 ? H$(e) : new mt(e, t, n, i ?? 1);
}
function mt(e, t, n, i) {
  this.r = +e, this.g = +t, this.b = +n, this.opacity = +i;
}
Jl(mt, rl, Gp(vi, {
  brighter(e) {
    return e = e == null ? kr : Math.pow(kr, e), new mt(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? Zo : Math.pow(Zo, e), new mt(this.r * e, this.g * e, this.b * e, this.opacity);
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
  hex: Cc,
  // Deprecated! Use color.formatHex.
  formatHex: Cc,
  formatHex8: U$,
  formatRgb: Nc,
  toString: Nc
}));
function Cc() {
  return `#${Rn(this.r)}${Rn(this.g)}${Rn(this.b)}`;
}
function U$() {
  return `#${Rn(this.r)}${Rn(this.g)}${Rn(this.b)}${Rn((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function Nc() {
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
function Ic(e, t, n, i) {
  return i <= 0 ? e = t = n = NaN : n <= 0 || n >= 1 ? e = t = NaN : t <= 0 && (e = NaN), new Nt(e, t, n, i);
}
function Yp(e) {
  if (e instanceof Nt)
    return new Nt(e.h, e.s, e.l, e.opacity);
  if (e instanceof vi || (e = zn(e)), !e)
    return new Nt();
  if (e instanceof Nt)
    return e;
  e = e.rgb();
  var t = e.r / 255, n = e.g / 255, i = e.b / 255, o = Math.min(t, n, i), r = Math.max(t, n, i), s = NaN, a = r - o, l = (r + o) / 2;
  return a ? (t === r ? s = (n - i) / a + (n < i) * 6 : n === r ? s = (i - t) / a + 2 : s = (t - n) / a + 4, a /= l < 0.5 ? r + o : 2 - r - o, s *= 60) : a = l > 0 && l < 1 ? 0 : s, new Nt(s, a, l, e.opacity);
}
function q$(e, t, n, i) {
  return arguments.length === 1 ? Yp(e) : new Nt(e, t, n, i ?? 1);
}
function Nt(e, t, n, i) {
  this.h = +e, this.s = +t, this.l = +n, this.opacity = +i;
}
Jl(Nt, q$, Gp(vi, {
  brighter(e) {
    return e = e == null ? kr : Math.pow(kr, e), new Nt(this.h, this.s, this.l * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? Zo : Math.pow(Zo, e), new Nt(this.h, this.s, this.l * e, this.opacity);
  },
  rgb() {
    var e = this.h % 360 + (this.h < 0) * 360, t = isNaN(e) || isNaN(this.s) ? 0 : this.s, n = this.l, i = n + (n < 0.5 ? n : 1 - n) * t, o = 2 * n - i;
    return new mt(
      Vs(e >= 240 ? e - 240 : e + 120, o, i),
      Vs(e, o, i),
      Vs(e < 120 ? e + 240 : e - 120, o, i),
      this.opacity
    );
  },
  clamp() {
    return new Nt(Mc(this.h), Pi(this.s), Pi(this.l), _r(this.opacity));
  },
  displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
  },
  formatHsl() {
    const e = _r(this.opacity);
    return `${e === 1 ? "hsl(" : "hsla("}${Mc(this.h)}, ${Pi(this.s) * 100}%, ${Pi(this.l) * 100}%${e === 1 ? ")" : `, ${e})`}`;
  }
}));
function Mc(e) {
  return e = (e || 0) % 360, e < 0 ? e + 360 : e;
}
function Pi(e) {
  return Math.max(0, Math.min(1, e || 0));
}
function Vs(e, t, n) {
  return (e < 60 ? t + (n - t) * e / 60 : e < 180 ? n : e < 240 ? t + (n - t) * (240 - e) / 60 : t) * 255;
}
const Ql = (e) => () => e;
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
  return (e = +e) == 1 ? Xp : function(t, n) {
    return n - t ? j$(t, n, e) : Ql(isNaN(t) ? n : t);
  };
}
function Xp(e, t) {
  var n = t - e;
  return n ? W$(e, n) : Ql(isNaN(e) ? t : e);
}
const $r = (function e(t) {
  var n = G$(t);
  function i(o, r) {
    var s = n((o = rl(o)).r, (r = rl(r)).r), a = n(o.g, r.g), l = n(o.b, r.b), c = Xp(o.opacity, r.opacity);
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
    o[s] = Lo(e[s], t[s]);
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
    o in e ? n[o] = Lo(e[o], t[o]) : i[o] = t[o];
  return function(r) {
    for (o in n)
      i[o] = n[o](r);
    return i;
  };
}
var sl = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, Fs = new RegExp(sl.source, "g");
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
function Kp(e, t) {
  var n = sl.lastIndex = Fs.lastIndex = 0, i, o, r, s = -1, a = [], l = [];
  for (e = e + "", t = t + ""; (i = sl.exec(e)) && (o = Fs.exec(t)); )
    (r = o.index) > n && (r = t.slice(n, r), a[s] ? a[s] += r : a[++s] = r), (i = i[0]) === (o = o[0]) ? a[s] ? a[s] += o : a[++s] = o : (a[++s] = null, l.push({ i: s, x: Bt(i, o) })), n = Fs.lastIndex;
  return n < t.length && (r = t.slice(n), a[s] ? a[s] += r : a[++s] = r), a.length < 2 ? l[0] ? eE(l[0].x) : Q$(t) : (t = l.length, function(c) {
    for (var u = 0, d; u < t; ++u)
      a[(d = l[u]).i] = d.x(c);
    return a.join("");
  });
}
function Lo(e, t) {
  var n = typeof t, i;
  return t == null || n === "boolean" ? Ql(t) : (n === "number" ? Bt : n === "string" ? (i = zn(t)) ? (t = i, $r) : Kp : t instanceof zn ? $r : t instanceof Date ? Z$ : X$(t) ? Y$ : Array.isArray(t) ? K$ : typeof t.valueOf != "function" && typeof t.toString != "function" || isNaN(t) ? J$ : Bt)(e, t);
}
var Tc = 180 / Math.PI, al = {
  translateX: 0,
  translateY: 0,
  rotate: 0,
  skewX: 0,
  scaleX: 1,
  scaleY: 1
};
function Zp(e, t, n, i, o, r) {
  var s, a, l;
  return (s = Math.sqrt(e * e + t * t)) && (e /= s, t /= s), (l = e * n + t * i) && (n -= e * l, i -= t * l), (a = Math.sqrt(n * n + i * i)) && (n /= a, i /= a, l /= a), e * i < t * n && (e = -e, t = -t, l = -l, s = -s), {
    translateX: o,
    translateY: r,
    rotate: Math.atan2(t, e) * Tc,
    skewX: Math.atan(l) * Tc,
    scaleX: s,
    scaleY: a
  };
}
var Li;
function tE(e) {
  const t = new (typeof DOMMatrix == "function" ? DOMMatrix : WebKitCSSMatrix)(e + "");
  return t.isIdentity ? al : Zp(t.a, t.b, t.c, t.d, t.e, t.f);
}
function nE(e) {
  return e == null || (Li || (Li = document.createElementNS("http://www.w3.org/2000/svg", "g")), Li.setAttribute("transform", e), !(e = Li.transform.baseVal.consolidate())) ? al : (e = e.matrix, Zp(e.a, e.b, e.c, e.d, e.e, e.f));
}
function Jp(e, t, n, i) {
  function o(c) {
    return c.length ? c.pop() + " " : "";
  }
  function r(c, u, d, f, h, y) {
    if (c !== d || u !== f) {
      var k = h.push("translate(", null, t, null, n);
      y.push({ i: k - 4, x: Bt(c, d) }, { i: k - 2, x: Bt(u, f) });
    } else (d || f) && h.push("translate(" + d + t + f + n);
  }
  function s(c, u, d, f) {
    c !== u ? (c - u > 180 ? u += 360 : u - c > 180 && (c += 360), f.push({ i: d.push(o(d) + "rotate(", null, i) - 2, x: Bt(c, u) })) : u && d.push(o(d) + "rotate(" + u + i);
  }
  function a(c, u, d, f) {
    c !== u ? f.push({ i: d.push(o(d) + "skewX(", null, i) - 2, x: Bt(c, u) }) : u && d.push(o(d) + "skewX(" + u + i);
  }
  function l(c, u, d, f, h, y) {
    if (c !== d || u !== f) {
      var k = h.push(o(h) + "scale(", null, ",", null, ")");
      y.push({ i: k - 4, x: Bt(c, d) }, { i: k - 2, x: Bt(u, f) });
    } else (d !== 1 || f !== 1) && h.push(o(h) + "scale(" + d + "," + f + ")");
  }
  return function(c, u) {
    var d = [], f = [];
    return c = e(c), u = e(u), r(c.translateX, c.translateY, u.translateX, u.translateY, d, f), s(c.rotate, u.rotate, d, f), a(c.skewX, u.skewX, d, f), l(c.scaleX, c.scaleY, u.scaleX, u.scaleY, d, f), c = u = null, function(h) {
      for (var y = -1, k = f.length, g; ++y < k; )
        d[(g = f[y]).i] = g.x(h);
      return d.join("");
    };
  };
}
var oE = Jp(tE, "px, ", "px)", "deg)"), iE = Jp(nE, ", ", ")", ")"), rE = 1e-12;
function Oc(e) {
  return ((e = Math.exp(e)) + 1 / e) / 2;
}
function sE(e) {
  return ((e = Math.exp(e)) - 1 / e) / 2;
}
function aE(e) {
  return ((e = Math.exp(2 * e)) - 1) / (e + 1);
}
const or = (function e(t, n, i) {
  function o(r, s) {
    var a = r[0], l = r[1], c = r[2], u = s[0], d = s[1], f = s[2], h = u - a, y = d - l, k = h * h + y * y, g, E;
    if (k < rE)
      E = Math.log(f / c) / t, g = function(P) {
        return [
          a + P * h,
          l + P * y,
          c * Math.exp(t * P * E)
        ];
      };
    else {
      var x = Math.sqrt(k), $ = (f * f - c * c + i * k) / (2 * c * n * x), m = (f * f - c * c - i * k) / (2 * f * n * x), M = Math.log(Math.sqrt($ * $ + 1) - $), b = Math.log(Math.sqrt(m * m + 1) - m);
      E = (b - M) / t, g = function(P) {
        var I = P * E, R = Oc(M), A = c / (n * x) * (R * aE(t * I + M) - sE(M));
        return [
          a + A * h,
          l + A * y,
          c * R / Oc(t * I + M)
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
var lo = 0, Mo = 0, xo = 0, Qp = 1e3, Er, To, xr = 0, Hn = 0, es = 0, Qo = typeof performance == "object" && performance.now ? performance : Date, eh = typeof window == "object" && window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : function(e) {
  setTimeout(e, 17);
};
function eu() {
  return Hn || (eh(lE), Hn = Qo.now() + es);
}
function lE() {
  Hn = 0;
}
function Sr() {
  this._call = this._time = this._next = null;
}
Sr.prototype = th.prototype = {
  constructor: Sr,
  restart: function(e, t, n) {
    if (typeof e != "function")
      throw new TypeError("callback is not a function");
    n = (n == null ? eu() : +n) + (t == null ? 0 : +t), !this._next && To !== this && (To ? To._next = this : Er = this, To = this), this._call = e, this._time = n, ll();
  },
  stop: function() {
    this._call && (this._call = null, this._time = 1 / 0, ll());
  }
};
function th(e, t, n) {
  var i = new Sr();
  return i.restart(e, t, n), i;
}
function uE() {
  eu(), ++lo;
  for (var e = Er, t; e; )
    (t = Hn - e._time) >= 0 && e._call.call(void 0, t), e = e._next;
  --lo;
}
function Ac() {
  Hn = (xr = Qo.now()) + es, lo = Mo = 0;
  try {
    uE();
  } finally {
    lo = 0, dE(), Hn = 0;
  }
}
function cE() {
  var e = Qo.now(), t = e - xr;
  t > Qp && (es -= t, xr = e);
}
function dE() {
  for (var e, t = Er, n, i = 1 / 0; t; )
    t._call ? (i > t._time && (i = t._time), e = t, t = t._next) : (n = t._next, t._next = null, t = e ? e._next = n : Er = n);
  To = e, ll(i);
}
function ll(e) {
  if (!lo) {
    Mo && (Mo = clearTimeout(Mo));
    var t = e - Hn;
    t > 24 ? (e < 1 / 0 && (Mo = setTimeout(Ac, e - Qo.now() - es)), xo && (xo = clearInterval(xo))) : (xo || (xr = Qo.now(), xo = setInterval(cE, Qp)), lo = 1, eh(Ac));
  }
}
function Rc(e, t, n) {
  var i = new Sr();
  return t = t == null ? 0 : +t, i.restart((o) => {
    i.stop(), e(o + t);
  }, t, n), i;
}
var fE = Jr("start", "end", "cancel", "interrupt"), pE = [], nh = 0, Dc = 1, ul = 2, ir = 3, Pc = 4, cl = 5, rr = 6;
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
    state: nh
  });
}
function tu(e, t) {
  var n = Ot(e, t);
  if (n.state > nh)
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
function hE(e, t, n) {
  var i = e.__transition, o;
  i[t] = n, n.timer = th(r, 0, n.time);
  function r(c) {
    n.state = Dc, n.timer.restart(s, n.delay, n.time), n.delay <= c && s(c - n.delay);
  }
  function s(c) {
    var u, d, f, h;
    if (n.state !== Dc)
      return l();
    for (u in i)
      if (h = i[u], h.name === n.name) {
        if (h.state === ir)
          return Rc(s);
        h.state === Pc ? (h.state = rr, h.timer.stop(), h.on.call("interrupt", e, e.__data__, h.index, h.group), delete i[u]) : +u < t && (h.state = rr, h.timer.stop(), h.on.call("cancel", e, e.__data__, h.index, h.group), delete i[u]);
      }
    if (Rc(function() {
      n.state === ir && (n.state = Pc, n.timer.restart(a, n.delay, n.time), a(c));
    }), n.state = ul, n.on.call("start", e, e.__data__, n.index, n.group), n.state === ul) {
      for (n.state = ir, o = new Array(f = n.tween.length), u = 0, d = -1; u < f; ++u)
        (h = n.tween[u].value.call(e, e.__data__, n.index, n.group)) && (o[++d] = h);
      o.length = d + 1;
    }
  }
  function a(c) {
    for (var u = c < n.duration ? n.ease.call(null, c / n.duration) : (n.timer.restart(l), n.state = cl, 1), d = -1, f = o.length; ++d < f; )
      o[d].call(e, u);
    n.state === cl && (n.on.call("end", e, e.__data__, n.index, n.group), l());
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
      o = i.state > ul && i.state < cl, i.state = rr, i.timer.stop(), i.on.call(o ? "interrupt" : "cancel", e, e.__data__, i.index, i.group), delete n[s];
    }
    r && delete e.__transition;
  }
}
function vE(e) {
  return this.each(function() {
    sr(this, e);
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
function nu(e, t, n) {
  var i = e._id;
  return e.each(function() {
    var o = Xt(this, i);
    (o.value || (o.value = {}))[t] = n.apply(this, arguments);
  }), function(o) {
    return Ot(o, i).value[t];
  };
}
function oh(e, t) {
  var n;
  return (typeof t == "number" ? Bt : t instanceof zn ? $r : (n = zn(t)) ? (t = n, $r) : Kp)(e, t);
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
  var n = Qr(e), i = n === "transform" ? iE : oh;
  return this.attrTween(e, typeof t == "function" ? (n.local ? EE : $E)(n, i, nu(this, "attr." + e, t)) : t == null ? (n.local ? bE : wE)(n) : (n.local ? _E : kE)(n, i, t));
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
    tu(this, e).delay = +t.apply(this, arguments);
  };
}
function OE(e, t) {
  return t = +t, function() {
    tu(this, e).delay = t;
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
  typeof e != "function" && (e = Dp(e));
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
  var i, o, r = UE(t) ? tu : Xt;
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
  typeof e != "function" && (e = Kl(e));
  for (var i = this._groups, o = i.length, r = new Array(o), s = 0; s < o; ++s)
    for (var a = i[s], l = a.length, c = r[s] = new Array(l), u, d, f = 0; f < l; ++f)
      (u = a[f]) && (d = e.call(u, u.__data__, f, a)) && ("__data__" in u && (d.__data__ = u.__data__), c[f] = d, ts(c[f], t, n, f, c, Ot(u, n)));
  return new ln(r, this._parents, t, n);
}
function XE(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = Rp(e));
  for (var i = this._groups, o = i.length, r = [], s = [], a = 0; a < o; ++a)
    for (var l = i[a], c = l.length, u, d = 0; d < c; ++d)
      if (u = l[d]) {
        for (var f = e.call(u, u.__data__, d, l), h, y = Ot(u, n), k = 0, g = f.length; k < g; ++k)
          (h = f[k]) && ts(h, t, n, k, f, y);
        r.push(f), s.push(u);
      }
  return new ln(r, s, t, n);
}
var KE = hi.prototype.constructor;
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
function ih(e) {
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
    var l = Xt(this, e), c = l.on, u = l.value[r] == null ? a || (a = ih(t)) : void 0;
    (c !== n || o !== u) && (i = (n = c).copy()).on(s, o = u), l.on = i;
  };
}
function nx(e, t, n) {
  var i = (e += "") == "transform" ? oE : oh;
  return t == null ? this.styleTween(e, JE(e, i)).on("end.style." + e, ih(e)) : typeof t == "function" ? this.styleTween(e, ex(e, i, nu(this, "style." + e, t))).each(tx(this._id, e)) : this.styleTween(e, QE(e, i, t), n).on("end.style." + e, null);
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
  return this.tween("text", typeof e == "function" ? ax(nu(this, "text", e)) : sx(e == null ? "" : e + ""));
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
  for (var e = this._name, t = this._id, n = rh(), i = this._groups, o = i.length, r = 0; r < o; ++r)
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
function rh() {
  return ++hx;
}
var Qt = hi.prototype;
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
  e instanceof ln ? (t = e._id, e = e._name) : (t = rh(), (n = gx).time = eu(), e = e == null ? null : e + "");
  for (var i = this._groups, o = i.length, r = 0; r < o; ++r)
    for (var s = i[r], a = s.length, l, c = 0; c < a; ++c)
      (l = s[c]) && ts(l, e, t, c, s, n || mx(l, t));
  return new ln(i, this._parents, e, t);
}
hi.prototype.interrupt = vE;
hi.prototype.transition = yx;
const Bi = (e) => () => e;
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
function zs(e) {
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
function Lc() {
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
  var e = bx, t = kx, n = Ex, i = _x, o = $x, r = [0, 1 / 0], s = [[-1 / 0, -1 / 0], [1 / 0, 1 / 0]], a = 250, l = or, c = Jr("start", "zoom", "end"), u, d, f, h = 500, y = 150, k = 0, g = 10;
  function E(_) {
    _.property("__zoom", Lc).on("wheel.zoom", I, { passive: !1 }).on("mousedown.zoom", R).on("dblclick.zoom", A).filter(o).on("touchstart.zoom", V).on("touchmove.zoom", T).on("touchend.zoom touchcancel.zoom", J).style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  E.transform = function(_, N, S, D) {
    var L = _.selection ? _.selection() : _;
    L.property("__zoom", Lc), _ !== L ? M(_, N, S, D) : L.interrupt().each(function() {
      b(this, arguments).event(D).start().zoom(null, typeof N == "function" ? N.apply(this, arguments) : N).end();
    });
  }, E.scaleBy = function(_, N, S, D) {
    E.scaleTo(_, function() {
      var L = this.__zoom.k, q = typeof N == "function" ? N.apply(this, arguments) : N;
      return L * q;
    }, S, D);
  }, E.scaleTo = function(_, N, S, D) {
    E.transform(_, function() {
      var L = t.apply(this, arguments), q = this.__zoom, te = S == null ? m(L) : typeof S == "function" ? S.apply(this, arguments) : S, ee = q.invert(te), ue = typeof N == "function" ? N.apply(this, arguments) : N;
      return n($(x(q, ue), te, ee), L, s);
    }, S, D);
  }, E.translateBy = function(_, N, S, D) {
    E.transform(_, function() {
      return n(this.__zoom.translate(
        typeof N == "function" ? N.apply(this, arguments) : N,
        typeof S == "function" ? S.apply(this, arguments) : S
      ), t.apply(this, arguments), s);
    }, null, D);
  }, E.translateTo = function(_, N, S, D, L) {
    E.transform(_, function() {
      var q = t.apply(this, arguments), te = this.__zoom, ee = D == null ? m(q) : typeof D == "function" ? D.apply(this, arguments) : D;
      return n(uo.translate(ee[0], ee[1]).scale(te.k).translate(
        typeof N == "function" ? -N.apply(this, arguments) : -N,
        typeof S == "function" ? -S.apply(this, arguments) : -S
      ), q, s);
    }, D, L);
  };
  function x(_, N) {
    return N = Math.max(r[0], Math.min(r[1], N)), N === _.k ? _ : new nn(N, _.x, _.y);
  }
  function $(_, N, S) {
    var D = N[0] - S[0] * _.k, L = N[1] - S[1] * _.k;
    return D === _.x && L === _.y ? _ : new nn(_.k, D, L);
  }
  function m(_) {
    return [(+_[0][0] + +_[1][0]) / 2, (+_[0][1] + +_[1][1]) / 2];
  }
  function M(_, N, S, D) {
    _.on("start.zoom", function() {
      b(this, arguments).event(D).start();
    }).on("interrupt.zoom end.zoom", function() {
      b(this, arguments).event(D).end();
    }).tween("zoom", function() {
      var L = this, q = arguments, te = b(L, q).event(D), ee = t.apply(L, q), ue = S == null ? m(ee) : typeof S == "function" ? S.apply(L, q) : S, Z = Math.max(ee[1][0] - ee[0][0], ee[1][1] - ee[0][1]), ie = L.__zoom, ne = typeof N == "function" ? N.apply(L, q) : N, Q = l(ie.invert(ue).concat(Z / ie.k), ne.invert(ue).concat(Z / ne.k));
      return function(X) {
        if (X === 1)
          X = ne;
        else {
          var F = Q(X), ae = Z / F[2];
          X = new nn(ae, ue[0] - F[0] * ae, ue[1] - F[1] * ae);
        }
        te.zoom(null, X);
      };
    });
  }
  function b(_, N, S) {
    return !S && _.__zooming || new P(_, N);
  }
  function P(_, N) {
    this.that = _, this.args = N, this.active = 0, this.sourceEvent = null, this.extent = t.apply(_, N), this.taps = 0;
  }
  P.prototype = {
    event: function(_) {
      return _ && (this.sourceEvent = _), this;
    },
    start: function() {
      return ++this.active === 1 && (this.that.__zooming = this, this.emit("start")), this;
    },
    zoom: function(_, N) {
      return this.mouse && _ !== "mouse" && (this.mouse[1] = N.invert(this.mouse[0])), this.touch0 && _ !== "touch" && (this.touch0[1] = N.invert(this.touch0[0])), this.touch1 && _ !== "touch" && (this.touch1[1] = N.invert(this.touch1[0])), this.that.__zoom = N, this.emit("zoom"), this;
    },
    end: function() {
      return --this.active === 0 && (delete this.that.__zooming, this.emit("end")), this;
    },
    emit: function(_) {
      var N = Ct(this.that).datum();
      c.call(
        _,
        this.that,
        new wx(_, {
          sourceEvent: this.sourceEvent,
          target: E,
          transform: this.that.__zoom,
          dispatch: c
        }),
        N
      );
    }
  };
  function I(_, ...N) {
    if (!e.apply(this, arguments))
      return;
    var S = b(this, N).event(_), D = this.__zoom, L = Math.max(r[0], Math.min(r[1], D.k * Math.pow(2, i.apply(this, arguments)))), q = Pt(_);
    if (S.wheel)
      (S.mouse[0][0] !== q[0] || S.mouse[0][1] !== q[1]) && (S.mouse[1] = D.invert(S.mouse[0] = q)), clearTimeout(S.wheel);
    else {
      if (D.k === L)
        return;
      S.mouse = [q, D.invert(q)], sr(this), S.start();
    }
    So(_), S.wheel = setTimeout(te, y), S.zoom("mouse", n($(x(D, L), S.mouse[0], S.mouse[1]), S.extent, s));
    function te() {
      S.wheel = null, S.end();
    }
  }
  function R(_, ...N) {
    if (f || !e.apply(this, arguments))
      return;
    var S = _.currentTarget, D = b(this, N, !0).event(_), L = Ct(_.view).on("mousemove.zoom", ue, !0).on("mouseup.zoom", Z, !0), q = Pt(_, S), te = _.clientX, ee = _.clientY;
    Wp(_.view), zs(_), D.mouse = [q, this.__zoom.invert(q)], sr(this), D.start();
    function ue(ie) {
      if (So(ie), !D.moved) {
        var ne = ie.clientX - te, Q = ie.clientY - ee;
        D.moved = ne * ne + Q * Q > k;
      }
      D.event(ie).zoom("mouse", n($(D.that.__zoom, D.mouse[0] = Pt(ie, S), D.mouse[1]), D.extent, s));
    }
    function Z(ie) {
      L.on("mousemove.zoom mouseup.zoom", null), jp(ie.view, D.moved), So(ie), D.event(ie).end();
    }
  }
  function A(_, ...N) {
    if (e.apply(this, arguments)) {
      var S = this.__zoom, D = Pt(_.changedTouches ? _.changedTouches[0] : _, this), L = S.invert(D), q = S.k * (_.shiftKey ? 0.5 : 2), te = n($(x(S, q), D, L), t.apply(this, N), s);
      So(_), a > 0 ? Ct(this).transition().duration(a).call(M, te, D, _) : Ct(this).call(E.transform, te, D, _);
    }
  }
  function V(_, ...N) {
    if (e.apply(this, arguments)) {
      var S = _.touches, D = S.length, L = b(this, N, _.changedTouches.length === D).event(_), q, te, ee, ue;
      for (zs(_), te = 0; te < D; ++te)
        ee = S[te], ue = Pt(ee, this), ue = [ue, this.__zoom.invert(ue), ee.identifier], L.touch0 ? !L.touch1 && L.touch0[2] !== ue[2] && (L.touch1 = ue, L.taps = 0) : (L.touch0 = ue, q = !0, L.taps = 1 + !!u);
      u && (u = clearTimeout(u)), q && (L.taps < 2 && (d = ue[0], u = setTimeout(function() {
        u = null;
      }, h)), sr(this), L.start());
    }
  }
  function T(_, ...N) {
    if (this.__zooming) {
      var S = b(this, N).event(_), D = _.changedTouches, L = D.length, q, te, ee, ue;
      for (So(_), q = 0; q < L; ++q)
        te = D[q], ee = Pt(te, this), S.touch0 && S.touch0[2] === te.identifier ? S.touch0[0] = ee : S.touch1 && S.touch1[2] === te.identifier && (S.touch1[0] = ee);
      if (te = S.that.__zoom, S.touch1) {
        var Z = S.touch0[0], ie = S.touch0[1], ne = S.touch1[0], Q = S.touch1[1], X = (X = ne[0] - Z[0]) * X + (X = ne[1] - Z[1]) * X, F = (F = Q[0] - ie[0]) * F + (F = Q[1] - ie[1]) * F;
        te = x(te, Math.sqrt(X / F)), ee = [(Z[0] + ne[0]) / 2, (Z[1] + ne[1]) / 2], ue = [(ie[0] + Q[0]) / 2, (ie[1] + Q[1]) / 2];
      } else if (S.touch0)
        ee = S.touch0[0], ue = S.touch0[1];
      else
        return;
      S.zoom("touch", n($(te, ee, ue), S.extent, s));
    }
  }
  function J(_, ...N) {
    if (this.__zooming) {
      var S = b(this, N).event(_), D = _.changedTouches, L = D.length, q, te;
      for (zs(_), f && clearTimeout(f), f = setTimeout(function() {
        f = null;
      }, h), q = 0; q < L; ++q)
        te = D[q], S.touch0 && S.touch0[2] === te.identifier ? delete S.touch0 : S.touch1 && S.touch1[2] === te.identifier && delete S.touch1;
      if (S.touch1 && !S.touch0 && (S.touch0 = S.touch1, delete S.touch1), S.touch0)
        S.touch0[1] = this.__zoom.invert(S.touch0[0]);
      else if (S.end(), S.taps === 2 && (te = Pt(te, this), Math.hypot(d[0] - te[0], d[1] - te[1]) < g)) {
        var ee = Ct(this).on("dblclick.zoom");
        ee && ee.apply(this, arguments);
      }
    }
  }
  return E.wheelDelta = function(_) {
    return arguments.length ? (i = typeof _ == "function" ? _ : Bi(+_), E) : i;
  }, E.filter = function(_) {
    return arguments.length ? (e = typeof _ == "function" ? _ : Bi(!!_), E) : e;
  }, E.touchable = function(_) {
    return arguments.length ? (o = typeof _ == "function" ? _ : Bi(!!_), E) : o;
  }, E.extent = function(_) {
    return arguments.length ? (t = typeof _ == "function" ? _ : Bi([[+_[0][0], +_[0][1]], [+_[1][0], +_[1][1]]]), E) : t;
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
var Ee = /* @__PURE__ */ ((e) => (e.Left = "left", e.Top = "top", e.Right = "right", e.Bottom = "bottom", e))(Ee || {}), ou = /* @__PURE__ */ ((e) => (e.Partial = "partial", e.Full = "full", e))(ou || {}), Tn = /* @__PURE__ */ ((e) => (e.Bezier = "default", e.SimpleBezier = "simple-bezier", e.Straight = "straight", e.Step = "step", e.SmoothStep = "smoothstep", e))(Tn || {}), En = /* @__PURE__ */ ((e) => (e.Strict = "strict", e.Loose = "loose", e))(En || {}), Cr = /* @__PURE__ */ ((e) => (e.Arrow = "arrow", e.ArrowClosed = "arrowclosed", e))(Cr || {}), Bo = /* @__PURE__ */ ((e) => (e.Free = "free", e.Vertical = "vertical", e.Horizontal = "horizontal", e))(Bo || {}), sh = /* @__PURE__ */ ((e) => (e.TopLeft = "top-left", e.TopCenter = "top-center", e.TopRight = "top-right", e.BottomLeft = "bottom-left", e.BottomCenter = "bottom-center", e.BottomRight = "bottom-right", e))(sh || {});
const Sx = ["INPUT", "SELECT", "TEXTAREA"], Cx = typeof document < "u" ? document : null;
function dl(e) {
  var t, n;
  const i = ((n = (t = e.composedPath) == null ? void 0 : t.call(e)) == null ? void 0 : n[0]) || e.target, o = typeof i?.hasAttribute == "function" ? i.hasAttribute("contenteditable") : !1, r = typeof i?.closest == "function" ? i.closest(".nokey") : null;
  return Sx.includes(i?.nodeName) || o || !!r;
}
function Nx(e) {
  return e.ctrlKey || e.metaKey || e.shiftKey || e.altKey;
}
function Bc(e, t, n, i) {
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
    return Array.isArray(e) ? e.some((o) => Bc(n[i], o, t, n.type === "keyup")) : Bc(n[i], e, t, n.type === "keyup");
  };
}
function Mx(e, t) {
  return t.includes(e) ? "code" : "key";
}
function Vo(e, t) {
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
  ), Op(["blur", "contextmenu"], a), bc(
    (...c) => s(...c),
    (c) => {
      var u, d;
      const f = Le(t?.actInsideInputWithModifier) ?? !0, h = Le(t?.preventDefault) ?? !1;
      if (o = Nx(c), (!o || o && !f) && dl(c))
        return;
      const k = ((d = (u = c.composedPath) == null ? void 0 : u.call(c)) == null ? void 0 : d[0]) || c.target, g = k?.nodeName === "BUTTON" || k?.nodeName === "A";
      !h && (o || !g) && c.preventDefault(), i.value = !0;
    },
    { eventName: "keydown", target: n }
  ), bc(
    (...c) => s(...c),
    (c) => {
      const u = Le(t?.actInsideInputWithModifier) ?? !0;
      if (i.value) {
        if ((!o || o && !u) && dl(c))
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
const ah = "vue-flow__node-desc", lh = "vue-flow__edge-desc", Tx = "vue-flow__aria-live", uh = ["Enter", " ", "Escape"], oo = {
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
function ch(e, t) {
  return {
    x: un(e.x, t[0][0], t[1][0]),
    y: un(e.y, t[0][1], t[1][1])
  };
}
function Vc(e) {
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
function Vi(e) {
  return !Number.isNaN(e) && Number.isFinite(e);
}
function Ox(e) {
  return Vi(e.width) && Vi(e.height) && Vi(e.x) && Vi(e.y);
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
function dh(e, t, n) {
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
function fh(e, t, n, i) {
  const o = typeof e == "string" ? e : e.id, r = /* @__PURE__ */ new Set(), s = i === "source" ? "target" : "source";
  for (const a of n)
    a[s] === o && r.add(a[i]);
  return t.filter((a) => r.has(a.id));
}
function Rx(...e) {
  if (e.length === 3) {
    const [r, s, a] = e;
    return fh(r, s, a, "target");
  }
  const [t, n] = e, i = typeof t == "string" ? t : t.id;
  return n.filter((r) => xn(r) && r.source === i).map((r) => n.find((s) => Ln(s) && s.id === r.target));
}
function Dx(...e) {
  if (e.length === 3) {
    const [r, s, a] = e;
    return fh(r, s, a, "source");
  }
  const [t, n] = e, i = typeof t == "string" ? t : t.id;
  return n.filter((r) => xn(r) && r.target === i).map((r) => n.find((s) => Ln(s) && s.id === r.source));
}
function ph({ source: e, sourceHandle: t, target: n, targetHandle: i }) {
  return `vueflow__edge-${e}${t ?? ""}-${n}${i ?? ""}`;
}
function Px(e, t) {
  return t.some(
    (n) => xn(n) && n.source === e.source && n.target === e.target && (n.sourceHandle === e.sourceHandle || !n.sourceHandle && !e.sourceHandle) && (n.targetHandle === e.targetHandle || !n.targetHandle && !e.targetHandle)
  );
}
function ei({ x: e, y: t }, { x: n, y: i, zoom: o }) {
  return {
    x: e * o + n,
    y: t * o + i
  };
}
function ti({ x: e, y: t }, { x: n, y: i, zoom: o }, r = !1, s = [1, 1]) {
  const a = {
    x: (e - n) / o,
    y: (t - i) / o
  };
  return r ? os(a, s) : a;
}
function hh(e, t) {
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
function vh({ x: e, y: t, x2: n, y2: i }) {
  return {
    x: e,
    y: t,
    width: n - e,
    height: i - t
  };
}
function Lx(e, t) {
  return vh(hh(Mr(e), Mr(t)));
}
function iu(e) {
  let t = {
    x: Number.POSITIVE_INFINITY,
    y: Number.POSITIVE_INFINITY,
    x2: Number.NEGATIVE_INFINITY,
    y2: Number.NEGATIVE_INFINITY
  };
  for (let n = 0; n < e.length; n++) {
    const i = e[n];
    t = hh(
      t,
      Mr({
        ...i.computedPosition,
        ...i.dimensions
      })
    );
  }
  return vh(t);
}
function gh(e, t, n = { x: 0, y: 0, zoom: 1 }, i = !1, o = !1) {
  const r = {
    ...ti(t, n),
    width: t.width / n.zoom,
    height: t.height / n.zoom
  }, s = [];
  for (const a of e) {
    const { dimensions: l, selectable: c = !0, hidden: u = !1 } = a, d = l.width ?? a.width ?? null, f = l.height ?? a.height ?? null;
    if (o && !c || u)
      continue;
    const h = Ir(r, Nr(a)), y = d === null || f === null, k = i && h > 0, g = (d ?? 0) * (f ?? 0);
    (y || k || h >= g || a.dragging) && s.push(a);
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
  return gi(`The padding value "${e}" is invalid. Please provide a number or a string with a valid unit (px or %).`), 0;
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
  const { x: s, y: a } = ei(e, { x: t, y: n, zoom: i }), { x: l, y: c } = ei(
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
function Fc(e, t, n, i, o, r = 0.1) {
  const s = Bx(r, t, n), a = (t - s.x) / e.width, l = (n - s.y) / e.height, c = Math.min(a, l), u = un(c, i, o), d = e.x + e.width / 2, f = e.y + e.height / 2, h = t / 2 - d * u, y = n / 2 - f * u, k = Vx(e, h, y, u, t, n), g = {
    left: Math.min(k.left - s.left, 0),
    top: Math.min(k.top - s.top, 0),
    right: Math.min(k.right - s.right, 0),
    bottom: Math.min(k.bottom - s.bottom, 0)
  };
  return {
    x: h - g.left + g.right,
    y: y - g.top + g.bottom,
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
function mh(e, t) {
  if (!e.parentNode)
    return !1;
  const n = t.get(e.parentNode);
  return n ? n.selected ? !0 : mh(n, t) : !1;
}
function ni(e, t) {
  return typeof e > "u" ? "" : typeof e == "string" ? e : `${t ? `${t}__` : ""}${Object.keys(e).sort().map((i) => `${i}=${e[i]}`).join("&")}`;
}
function fl(e) {
  const t = e.ctrlKey && oi() ? 10 : 1;
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * t;
}
function zc(e, t, n) {
  return e < t ? un(Math.abs(e - t), 1, t) / t : e > n ? -un(Math.abs(e - n), 1, t) / t : 0;
}
function yh(e, t, n = 15, i = 40) {
  const o = zc(e.x, i, t.width - i) * n, r = zc(e.y, i, t.height - i) * n;
  return [o, r];
}
function Hs(e, t) {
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
function Hc(e, t) {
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
              l && Oo(l) && Hs(s, l);
            }
            break;
          case "dimensions":
            if (Oo(s) && (typeof a.dimensions < "u" && (s.dimensions = a.dimensions), typeof a.updateStyle < "u" && a.updateStyle && (s.style = {
              ...s.style || {},
              width: `${(n = a.dimensions) == null ? void 0 : n.width}px`,
              height: `${(i = a.dimensions) == null ? void 0 : i.height}px`
            }), typeof a.resizing < "u" && (s.resizing = a.resizing), s.expandParent && s.parentNode)) {
              const l = t[r.indexOf(s.parentNode)];
              l && Oo(l) && (!!l.dimensions.width && !!l.dimensions.height ? Hs(s, l) : ze(() => {
                Hs(s, l);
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
function Uc(e) {
  return {
    item: e,
    type: "add"
  };
}
function qc(e) {
  return {
    id: e,
    type: "remove"
  };
}
function Wc(e, t, n, i, o) {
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
const jc = () => {
};
function Se(e) {
  const t = /* @__PURE__ */ new Set();
  let n = jc, i = () => !1;
  const o = () => t.size > 0 || i(), r = (f) => {
    n = f;
  }, s = () => {
    n = jc;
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
      return Xo(h), { off: h };
    },
    off: c,
    trigger: (f) => {
      const h = [n];
      return o() ? h.push(...t) : e && h.push(e), Promise.allSettled(h.map((y) => y(f)));
    },
    hasListeners: o,
    listeners: t,
    setEmitter: r,
    removeEmitter: s,
    setHasEmitListeners: a,
    removeHasEmitListeners: l
  };
}
function Gc(e, t, n) {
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
    (l.selected || l.id === i) && (!l.parentNode || !mh(l, e)) && (l.draggable || t && typeof l.draggable > "u") && e.get(a) && s.set(a, {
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
function Us({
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
function wh(e) {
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
  const [i, o, r, s] = typeof e != "string" ? wh(e.padding) : [0, 0, 0, 0];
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
    const [r, s, a, l] = wh(o.padding), c = i?.computedPosition.x || 0, u = i?.computedPosition.y || 0;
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
function ru(e, t, n, i, o) {
  const r = qx(e.dimensions, Ux(e, n, i, o)), s = ch(t, r);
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
function Yc(e, t) {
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
const Xc = {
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
    super((i = Xc[t]) == null ? void 0 : i.call(Xc, ...n)), this.name = "VueFlowError", this.code = t, this.args = n;
  }
}
function su(e) {
  return "clientX" in e;
}
function Gx(e) {
  return "sourceEvent" in e;
}
function Ft(e, t) {
  const n = su(e);
  let i, o;
  return n ? (i = e.clientX, o = e.clientY) : "touches" in e && e.touches.length > 0 ? (i = e.touches[0].clientX, o = e.touches[0].clientY) : "changedTouches" in e && e.changedTouches.length > 0 ? (i = e.changedTouches[0].clientX, o = e.changedTouches[0].clientY) : (i = 0, o = 0), {
    x: i - (t?.left ?? 0),
    y: o - (t?.top ?? 0)
  };
}
const oi = () => {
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
function qs(e) {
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
      const { x: f, y: h } = co(c, d, d.position, !0), y = Math.sqrt((f - e.x) ** 2 + (h - e.y) ** 2);
      y > t || (y < a ? (s = [{ ...d, x: f, y: h }], a = y) : y === a && s.push({ ...d, x: f, y: h }));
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
function Kc(e, {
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
  const y = r === "target", k = t ? s.querySelector(`.${a}-flow__handle[data-id="${l}-${t?.nodeId}-${t?.id}-${t?.type}"]`) : null, { x: g, y: E } = Ft(e), x = s.elementFromPoint(g, E), $ = x?.classList.contains(`${a}-flow__handle`) ? x : k, m = {
    handleDomNode: $,
    isValid: !1,
    connection: null,
    toHandle: null
  };
  if ($) {
    const M = bh(void 0, $), b = $.getAttribute("data-nodeid"), P = $.getAttribute("data-handleid"), I = $.classList.contains("connectable"), R = $.classList.contains("connectableend");
    if (!b || !M)
      return m;
    const A = {
      source: y ? b : i,
      sourceHandle: y ? P : o,
      target: y ? i : b,
      targetHandle: y ? o : P
    };
    m.connection = A;
    const T = I && R && (n === En.Strict ? y && M === "source" || !y && M === "target" : b !== i || P !== o);
    m.isValid = T && c(A, {
      nodes: d,
      edges: u,
      sourceNode: f(A.source),
      targetNode: f(A.target)
    }), m.toHandle = kh(b, M, P, h, n, !0);
  }
  return m;
}
function bh(e, t) {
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
function kh(e, t, n, i, o, r = !1) {
  var s, a, l;
  const c = i.get(e);
  if (!c)
    return null;
  const u = o === En.Strict ? (s = c.handleBounds) == null ? void 0 : s[t] : [...((a = c.handleBounds) == null ? void 0 : a.source) ?? [], ...((l = c.handleBounds) == null ? void 0 : l.target) ?? []], d = (n ? u?.find((f) => f.id === n) : u?.[0]) ?? null;
  return d && r ? { ...d, ...co(c, d, d.position, !0) } : d;
}
const pl = {
  [Ee.Left]: Ee.Right,
  [Ee.Right]: Ee.Left,
  [Ee.Top]: Ee.Bottom,
  [Ee.Bottom]: Ee.Top
}, tS = ["production", "prod"];
function gi(e, ...t) {
  _h() && console.warn(`[Vue Flow]: ${e}`, ...t);
}
function _h() {
  return !tS.includes("production");
}
function Zc(e, t, n, i, o) {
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
function hl(e, t, n, i, o, r = !1, s) {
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
    id: ph(e)
  }, o = dh(o, void 0, i), Px(o, t) ? !1 : o;
}
function oS(e, t, n, i, o) {
  if (!t.source || !t.target)
    return o(new st(ot.EDGE_INVALID, e.id)), !1;
  if (!n)
    return o(new st(ot.EDGE_NOT_FOUND, e.id)), !1;
  const { id: r, ...s } = e;
  return {
    ...s,
    id: i ? ph(t) : r,
    source: t.source,
    target: t.target,
    sourceHandle: t.sourceHandle,
    targetHandle: t.targetHandle
  };
}
function Jc(e, t, n) {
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
function Qc(e, t, n, i, o, r) {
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
function Ws(e, t, n) {
  e.clear();
  for (const i of n) {
    const { source: o, target: r, sourceHandle: s = null, targetHandle: a = null } = i, l = { edgeId: i.id, source: o, target: r, sourceHandle: s, targetHandle: a }, c = `${o}-${s}--${r}-${a}`, u = `${r}-${a}--${o}-${s}`;
    Qc("source", l, u, e, o, s), Qc("target", l, c, e, r, a);
  }
}
function ed(e, t) {
  if (e.size !== t.size)
    return !1;
  for (const n of e)
    if (!t.has(n))
      return !1;
  return !0;
}
function js(e, t, n, i, o, r, s, a) {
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
      ...dh(u, h, r),
      sourceNode: d,
      targetNode: f
    });
  }
  return l;
}
const td = Symbol("vueFlow"), au = Symbol("nodeId"), $h = Symbol("nodeRef"), iS = Symbol("edgeId"), rS = Symbol("edgeRef"), is = Symbol("slots");
function Eh(e) {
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
    multiSelectionActive: y,
    nodesSelectionActive: k,
    selectNodesOnDrag: g,
    removeSelectedElements: E,
    addSelectedNodes: x,
    updateNodePositions: $,
    emits: m
  } = Ue(), { onStart: M, onDrag: b, onStop: P, onClick: I, el: R, disabled: A, id: V, selectable: T, dragHandle: J } = e, _ = vt(!1);
  let N = [], S, D = null, L = { x: void 0, y: void 0 }, q = { x: 0, y: 0 }, te = null, ee = !1, ue = !1, Z = 0, ie = !1;
  const ne = xh(), Q = ({ x: be, y: xe }) => {
    L = { x: be, y: xe };
    let U = !1;
    if (N = N.map((H) => {
      const O = { x: be - H.distance.x, y: xe - H.distance.y }, { computedPosition: z } = ru(
        H,
        n.value ? os(O, i.value) : O,
        m.error,
        s.value,
        H.parentNode ? h(H.parentNode) : void 0
      );
      return U = U || H.position.x !== z.x || H.position.y !== z.y, H.position = z, H;
    }), ue = ue || U, !!U && ($(N, !0, !0), _.value = !0, te)) {
      const [H, O] = Us({
        id: V,
        dragItems: N,
        findNode: h
      });
      b({ event: te, node: H, nodes: O });
    }
  }, X = () => {
    if (!D)
      return;
    const [be, xe] = yh(q, D, u.value);
    if (be !== 0 || xe !== 0) {
      const U = {
        x: (L.x ?? 0) - be / l.value.zoom,
        y: (L.y ?? 0) - xe / l.value.zoom
      };
      f({ x: be, y: xe }) && Q(U);
    }
    Z = requestAnimationFrame(X);
  }, F = (be, xe) => {
    ee = !0;
    const U = h(V);
    !g.value && !y.value && U && (U.selected || E()), U && Le(T) && g.value && hl(
      U,
      y.value,
      x,
      E,
      k,
      !1,
      xe
    );
    const H = ne(be.sourceEvent);
    if (L = H, N = zx(r.value, d.value, H, V), N.length) {
      const [O, z] = Us({
        id: V,
        dragItems: N,
        findNode: h
      });
      M({ event: be.sourceEvent, node: O, nodes: z });
    }
  }, ae = (be, xe) => {
    var U;
    be.sourceEvent.type === "touchmove" && be.sourceEvent.touches.length > 1 || (ue = !1, a.value === 0 && F(be, xe), L = ne(be.sourceEvent), D = ((U = t.value) == null ? void 0 : U.getBoundingClientRect()) || null, q = Ft(be.sourceEvent, D));
  }, ye = (be, xe) => {
    const U = ne(be.sourceEvent);
    if (!ie && ee && c.value && (ie = !0, X()), !ee) {
      const H = U.xSnapped - (L.x ?? 0), O = U.ySnapped - (L.y ?? 0);
      Math.sqrt(H * H + O * O) > a.value && F(be, xe);
    }
    (L.x !== U.xSnapped || L.y !== U.ySnapped) && N.length && ee && (te = be.sourceEvent, q = Ft(be.sourceEvent, D), Q(U));
  }, Te = (be) => {
    let xe = !1;
    if (!ee && !_.value && !y.value) {
      const U = be.sourceEvent, H = ne(U), O = H.xSnapped - (L.x ?? 0), z = H.ySnapped - (L.y ?? 0), K = Math.sqrt(O * O + z * z);
      K !== 0 && K <= a.value && (I?.(U), xe = !0);
    }
    if (N.length && !xe) {
      ue && ($(N, !1, !1), ue = !1);
      const [U, H] = Us({
        id: V,
        dragItems: N,
        findNode: h
      });
      P({ event: be.sourceEvent, node: U, nodes: H });
    }
    N = [], _.value = !1, ie = !1, ee = !1, L = { x: void 0, y: void 0 }, cancelAnimationFrame(Z);
  };
  return Ne([() => Le(A), R], ([be, xe], U, H) => {
    if (xe) {
      const O = Ct(xe);
      be || (S = O$().on("start", (z) => ae(z, xe)).on("drag", (z) => ye(z, xe)).on("end", (z) => Te(z)).filter((z) => {
        const K = z.target, pe = Le(J);
        return !z.button && (!o.value || !Gc(K, `.${o.value}`, xe) && (!pe || Gc(K, pe, xe)));
      }), O.call(S)), H(() => {
        O.on(".drag", null), S && (S.on("start", null), S.on("drag", null), S.on("end", null));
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
function xh() {
  const { viewport: e, snapGrid: t, snapToGrid: n, vueFlowRef: i } = Ue();
  return (o) => {
    var r;
    const s = ((r = i.value) == null ? void 0 : r.getBoundingClientRect()) ?? { left: 0, top: 0 }, a = Gx(o) ? o.sourceEvent : o, { x: l, y: c } = Ft(a, s), u = ti({ x: l, y: c }, e.value), { x: d, y: f } = n.value ? os(u, t.value) : u;
    return {
      xSnapped: d,
      ySnapped: f,
      ...u
    };
  };
}
function Fi() {
  return !0;
}
function Sh({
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
    autoPanOnConnect: y,
    autoPanSpeed: k,
    findNode: g,
    panBy: E,
    startConnection: x,
    updateConnection: $,
    endConnection: m,
    emits: M,
    viewport: b,
    edges: P,
    nodes: I,
    isValidConnection: R,
    nodeLookup: A
  } = Ue();
  let V = null, T = !1, J = null;
  function _(S) {
    var D;
    const L = Le(n) === "target", q = su(S), te = Vc(S.target), ee = S.currentTarget;
    if (ee && (q && S.button === 0 || !q)) {
      let ue = function(ke) {
        U = Ft(ke, Te), Q = Jx(
          ti(U, b.value, !1, [1, 1]),
          u.value,
          A.value,
          z
        ), H || (O(), H = !0);
        const Oe = Kc(
          ke,
          {
            handle: Q,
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
          I.value,
          g,
          A.value
        );
        J = Oe.handleDomNode, V = Oe.connection, T = eS(!!Q, Oe.isValid);
        const Pe = {
          // from stays the same
          ...Ie,
          isValid: T,
          to: Oe.toHandle && T ? ei({ x: Oe.toHandle.x, y: Oe.toHandle.y }, b.value) : U,
          toHandle: Oe.toHandle,
          toPosition: T && Oe.toHandle ? Oe.toHandle.position : pl[z.position],
          toNode: Oe.toHandle ? A.value.get(Oe.toHandle.nodeId) : null
        };
        if (T && Q && Ie?.toHandle && Pe.toHandle && Ie.toHandle.type === Pe.toHandle.type && Ie.toHandle.nodeId === Pe.toHandle.nodeId && Ie.toHandle.id === Pe.toHandle.id && Ie.to.x === Pe.to.x && Ie.to.y === Pe.to.y)
          return;
        const Ve = Q ?? Oe.toHandle;
        if ($(
          Ve && T ? ei(
            {
              x: Ve.x,
              y: Ve.y
            },
            b.value
          ) : U,
          Ve,
          Qx(!!Ve, T)
        ), Ie = Pe, !Q && !T && !J)
          return qs(xe);
        V && V.source !== V.target && J && (qs(xe), xe = J, J.classList.add("connecting", "vue-flow__handle-connecting"), J.classList.toggle("valid", !!T), J.classList.toggle("vue-flow__handle-valid", !!T));
      }, Z = function(ke) {
        "touches" in ke && ke.touches.length > 0 || ((Q || J) && V && T && (r ? r(ke, V) : M.connect(V)), M.connectEnd(ke), o && s?.(ke), qs(xe), cancelAnimationFrame(X), m(ke), H = !1, T = !1, V = null, J = null, te.removeEventListener("mousemove", ue), te.removeEventListener("mouseup", Z), te.removeEventListener("touchmove", ue), te.removeEventListener("touchend", Z));
      };
      const ie = g(Le(t));
      let ne = Le(i) || R.value || Fi;
      !ne && ie && (ne = (L ? ie.isValidSourcePos : ie.isValidTargetPos) || Fi);
      let Q, X = 0;
      const { x: F, y: ae } = Ft(S), ye = bh(Le(o), ee), Te = (D = l.value) == null ? void 0 : D.getBoundingClientRect();
      if (!Te || !ye)
        return;
      const be = kh(Le(t), ye, Le(e), A.value, c.value);
      if (!be)
        return;
      let xe, U = Ft(S, Te), H = !1;
      const O = () => {
        if (!y.value)
          return;
        const [ke, Oe] = yh(U, Te, k.value);
        E({ x: ke, y: Oe }), X = requestAnimationFrame(O);
      }, z = {
        ...be,
        nodeId: Le(t),
        type: ye,
        position: be.position
      }, K = A.value.get(Le(t)), $e = {
        inProgress: !0,
        isValid: null,
        from: co(K, z, Ee.Left, !0),
        fromHandle: z,
        fromPosition: z.position,
        fromNode: K,
        to: U,
        toHandle: null,
        toPosition: pl[z.position],
        toNode: null
      };
      x(
        {
          nodeId: Le(t),
          id: Le(e),
          type: ye,
          position: ee?.getAttribute("data-handlepos") || Ee.Top,
          ...U
        },
        {
          x: F - Te.left,
          y: ae - Te.top
        }
      ), M.connectStart({ event: S, nodeId: Le(t), handleId: Le(e), handleType: ye });
      let Ie = $e;
      te.addEventListener("mousemove", ue), te.addEventListener("mouseup", Z), te.addEventListener("touchmove", ue), te.addEventListener("touchend", Z);
    }
  }
  function N(S) {
    var D, L;
    if (!d.value)
      return;
    const q = Le(n) === "target";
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
    let te = Le(i) || R.value || Fi;
    const ee = g(Le(t));
    if (!te && ee && (te = (q ? ee.isValidSourcePos : ee.isValidTargetPos) || Fi), ee && (typeof ee.connectable > "u" ? h.value : ee.connectable) === !1)
      return;
    const ue = Vc(S.target), Z = Kc(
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
        doc: ue,
        lib: "vue",
        flowId: a,
        nodeLookup: A.value
      },
      P.value,
      I.value,
      g,
      A.value
    ), ie = ((D = Z.connection) == null ? void 0 : D.source) === ((L = Z.connection) == null ? void 0 : L.target);
    Z.isValid && Z.connection && !ie && M.connect(Z.connection), M.clickConnectEnd(S), m(S, !0);
  }
  return {
    handlePointerDown: _,
    handleClick: N
  };
}
function lS() {
  return Tt(au, "");
}
function Ch(e) {
  const t = e ?? lS() ?? "", n = Tt($h, G(null)), { findNode: i, edges: o, emits: r } = Ue(), s = i(t);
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
function Nh() {
  const { getSelectedNodes: e, nodeExtent: t, updateNodePositions: n, findNode: i, snapGrid: o, snapToGrid: r, nodesDraggable: s, emits: a } = Ue();
  return (l, c = !1) => {
    const u = r.value ? o.value[0] : 5, d = r.value ? o.value[1] : 5, f = c ? 4 : 1, h = l.x * u * f, y = l.y * d * f, k = [];
    for (const g of e.value)
      if (g.draggable || s && typeof g.draggable > "u") {
        const E = { x: g.computedPosition.x + h, y: g.computedPosition.y + y }, { position: x } = ru(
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
const zi = 0.1, dS = (e) => ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
function gn() {
  return gi("Viewport not initialized yet."), Promise.resolve(!1);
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
      e.d3Selection && e.d3Zoom ? e.d3Zoom.interpolate(o?.interpolate === "linear" ? Lo : or).scaleBy(
        Gs(e.d3Selection, o?.duration, o?.ease, () => {
          r(!0);
        }),
        i
      ) : r(!1);
    });
  }
  function n(i, o, r, s) {
    return new Promise((a) => {
      var l;
      const { x: c, y: u } = ch({ x: -i, y: -o }, e.translateExtent), d = uo.translate(-c, -u).scale(r);
      e.d3Selection && e.d3Zoom ? (l = e.d3Zoom) == null || l.interpolate(s?.interpolate === "linear" ? Lo : or).transform(
        Gs(e.d3Selection, s?.duration, s?.ease, () => {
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
      e.d3Selection && e.d3Zoom ? e.d3Zoom.interpolate(r?.interpolate === "linear" ? Lo : or).scaleTo(
        Gs(e.d3Selection, r?.duration, r?.ease, () => {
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
      padding: zi,
      includeHiddenNodes: !1,
      duration: 0
    }) => {
      var r, s;
      const a = [];
      for (const f of e.nodes)
        f.dimensions.width && f.dimensions.height && (o?.includeHiddenNodes || !f.hidden) && (!((r = o.nodes) != null && r.length) || (s = o.nodes) != null && s.length && o.nodes.includes(f.id)) && a.push(f);
      if (!a.length)
        return Promise.resolve(!1);
      const l = iu(a), { x: c, y: u, zoom: d } = Fc(
        l,
        e.dimensions.width,
        e.dimensions.height,
        o.minZoom ?? e.minZoom,
        o.maxZoom ?? e.maxZoom,
        o.padding ?? zi
      );
      return n(c, u, d, o);
    },
    setCenter: (o, r, s) => {
      const a = typeof s?.zoom < "u" ? s.zoom : e.maxZoom, l = e.dimensions.width / 2 - o * a, c = e.dimensions.height / 2 - r * a;
      return n(l, c, a, s);
    },
    fitBounds: (o, r = { padding: zi }) => {
      const { x: s, y: a, zoom: l } = Fc(
        o,
        e.dimensions.width,
        e.dimensions.height,
        e.minZoom,
        e.maxZoom,
        r.padding ?? zi
      );
      return n(s, a, l, r);
    },
    project: (o) => ti(o, e.viewport, e.snapToGrid, e.snapGrid),
    screenToFlowCoordinate: (o) => {
      if (e.vueFlowRef) {
        const { x: r, y: s } = e.vueFlowRef.getBoundingClientRect(), a = {
          x: o.x - r,
          y: o.y - s
        };
        return ti(a, e.viewport, e.snapToGrid, e.snapGrid);
      }
      return { x: 0, y: 0 };
    },
    flowToScreenCoordinate: (o) => {
      if (e.vueFlowRef) {
        const { x: r, y: s } = e.vueFlowRef.getBoundingClientRect(), a = {
          x: o.x + r,
          y: o.y + s
        };
        return ei(a, e.viewport);
      }
      return { x: 0, y: 0 };
    }
  } : fS);
}
function Gs(e, t = 0, n = dS, i = () => {
}) {
  const o = typeof t == "number" && t > 0;
  return o || i(), o ? e.transition().duration(t).ease(n).on("end", i) : e;
}
function hS(e, t, n) {
  const i = tp(!0);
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
        ), Qi(() => {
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
        ), Qi(() => {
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
        ), Qi(() => {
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
          Ll($) && i.run(() => {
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
    error: Se((e) => gi(e.message))
  };
}
function gS(e, t) {
  const n = Wn();
  pw(() => {
    for (const [o, r] of Object.entries(t.value)) {
      const s = (a) => {
        e(o, a);
      };
      r.setEmitter(s), Xo(r.removeEmitter), r.setHasEmitListeners(() => i(o)), Xo(r.removeHasEmitListeners);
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
function Ih() {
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
    selectionMode: ou.Full,
    paneDragging: !1,
    preventScrolling: !0,
    zoomOnScroll: !0,
    zoomOnPinch: !0,
    zoomOnDoubleClick: !0,
    panOnScroll: !1,
    panOnScrollSpeed: 0.5,
    panOnScrollMode: Bo.Free,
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
    multiSelectionKeyCode: oi() ? "Meta" : "Control",
    zoomActivationKeyCode: oi() ? "Meta" : "Control",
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
  const i = pS(e), o = (U) => {
    const H = U ?? [];
    e.hooks.updateNodeInternals.trigger(H);
  }, r = (U) => Dx(U, e.nodes, e.edges), s = (U) => Rx(U, e.nodes, e.edges), a = (U) => On(U, e.edges), l = ({ id: U, type: H, nodeId: O }) => {
    var z;
    const K = U ? `-${H}-${U}` : `-${H}`;
    return Array.from(((z = e.connectionLookup.get(`${O}${K}`)) == null ? void 0 : z.values()) ?? []);
  }, c = (U) => {
    if (U)
      return t.value.get(U);
  }, u = (U) => {
    if (U)
      return n.value.get(U);
  }, d = (U, H, O) => {
    var z, K;
    const pe = [];
    for (const $e of U) {
      const Ie = {
        id: $e.id,
        type: "position",
        dragging: O,
        from: $e.from
      };
      if (H && (Ie.position = $e.position, $e.parentNode)) {
        const ke = c($e.parentNode);
        Ie.position = {
          x: Ie.position.x - (((z = ke?.computedPosition) == null ? void 0 : z.x) ?? 0),
          y: Ie.position.y - (((K = ke?.computedPosition) == null ? void 0 : K.y) ?? 0)
        };
      }
      pe.push(Ie);
    }
    pe?.length && e.hooks.nodesChange.trigger(pe);
  }, f = (U) => {
    if (!e.vueFlowRef)
      return;
    const H = e.vueFlowRef.querySelector(".vue-flow__transformationpane");
    if (!H)
      return;
    const O = window.getComputedStyle(H), { m22: z } = new window.DOMMatrixReadOnly(O.transform), K = [];
    for (const pe of U) {
      const $e = pe, Ie = c($e.id);
      if (Ie) {
        const ke = ns($e.nodeElement);
        if (!!(ke.width && ke.height && (Ie.dimensions.width !== ke.width || Ie.dimensions.height !== ke.height || $e.forceUpdate))) {
          const Pe = $e.nodeElement.getBoundingClientRect();
          Ie.dimensions = ke, Ie.handleBounds.source = Zc("source", $e.nodeElement, Pe, z, Ie.id), Ie.handleBounds.target = Zc("target", $e.nodeElement, Pe, z, Ie.id), K.push({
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
  }, h = (U, H) => {
    const O = /* @__PURE__ */ new Set(), z = /* @__PURE__ */ new Set();
    for (const $e of U)
      Ln($e) ? O.add($e.id) : xn($e) && z.add($e.id);
    const K = wn(t.value, O, !0), pe = wn(n.value, z);
    if (e.multiSelectionActive) {
      for (const $e of O)
        K.push(mn($e, H));
      for (const $e of z)
        pe.push(mn($e, H));
    }
    K.length && e.hooks.nodesChange.trigger(K), pe.length && e.hooks.edgesChange.trigger(pe);
  }, y = (U) => {
    if (e.multiSelectionActive) {
      const H = U.map((O) => mn(O.id, !0));
      e.hooks.nodesChange.trigger(H);
      return;
    }
    e.hooks.nodesChange.trigger(wn(t.value, new Set(U.map((H) => H.id)), !0)), e.hooks.edgesChange.trigger(wn(n.value));
  }, k = (U) => {
    if (e.multiSelectionActive) {
      const H = U.map((O) => mn(O.id, !0));
      e.hooks.edgesChange.trigger(H);
      return;
    }
    e.hooks.edgesChange.trigger(wn(n.value, new Set(U.map((H) => H.id)))), e.hooks.nodesChange.trigger(wn(t.value, /* @__PURE__ */ new Set(), !0));
  }, g = (U) => {
    h(U, !0);
  }, E = (U) => {
    const O = (U || e.nodes).map((z) => (z.selected = !1, mn(z.id, !1)));
    e.hooks.nodesChange.trigger(O);
  }, x = (U) => {
    const O = (U || e.edges).map((z) => (z.selected = !1, mn(z.id, !1)));
    e.hooks.edgesChange.trigger(O);
  }, $ = (U) => {
    if (!U || !U.length)
      return h([], !1);
    const H = U.reduce(
      (O, z) => {
        const K = mn(z.id, !1);
        return Ln(z) ? O.nodes.push(K) : O.edges.push(K), O;
      },
      { nodes: [], edges: [] }
    );
    H.nodes.length && e.hooks.nodesChange.trigger(H.nodes), H.edges.length && e.hooks.edgesChange.trigger(H.edges);
  }, m = (U) => {
    var H;
    (H = e.d3Zoom) == null || H.scaleExtent([U, e.maxZoom]), e.minZoom = U;
  }, M = (U) => {
    var H;
    (H = e.d3Zoom) == null || H.scaleExtent([e.minZoom, U]), e.maxZoom = U;
  }, b = (U) => {
    var H;
    (H = e.d3Zoom) == null || H.translateExtent(U), e.translateExtent = U;
  }, P = (U) => {
    e.nodeExtent = U, o();
  }, I = (U) => {
    var H;
    (H = e.d3Zoom) == null || H.clickDistance(U);
  }, R = (U) => {
    e.nodesDraggable = U, e.nodesConnectable = U, e.elementsSelectable = U;
  }, A = (U) => {
    const H = U instanceof Function ? U(e.nodes) : U;
    !e.initialized && !H.length || (e.nodes = Jc(H, c, e.hooks.error.trigger));
  }, V = (U) => {
    const H = U instanceof Function ? U(e.edges) : U;
    if (!e.initialized && !H.length)
      return;
    const O = js(
      H,
      e.isValidConnection,
      c,
      u,
      e.hooks.error.trigger,
      e.defaultEdgeOptions,
      e.nodes,
      e.edges
    );
    Ws(e.connectionLookup, n.value, O), e.edges = O;
  }, T = (U) => {
    const H = U instanceof Function ? U([...e.nodes, ...e.edges]) : U;
    !e.initialized && !H.length || (A(H.filter(Ln)), V(H.filter(xn)));
  }, J = (U) => {
    let H = U instanceof Function ? U(e.nodes) : U;
    H = Array.isArray(H) ? H : [H];
    const O = Jc(H, c, e.hooks.error.trigger), z = [];
    for (const K of O)
      z.push(Uc(K));
    z.length && e.hooks.nodesChange.trigger(z);
  }, _ = (U) => {
    let H = U instanceof Function ? U(e.edges) : U;
    H = Array.isArray(H) ? H : [H];
    const O = js(
      H,
      e.isValidConnection,
      c,
      u,
      e.hooks.error.trigger,
      e.defaultEdgeOptions,
      e.nodes,
      e.edges
    ), z = [];
    for (const K of O)
      z.push(Uc(K));
    z.length && e.hooks.edgesChange.trigger(z);
  }, N = (U, H = !0, O = !1) => {
    const z = U instanceof Function ? U(e.nodes) : U, K = Array.isArray(z) ? z : [z], pe = [], $e = [];
    function Ie(Oe) {
      const Pe = a(Oe);
      for (const Ve of Pe)
        (!et(Ve.deletable) || Ve.deletable) && $e.push(Wc(Ve.id, Ve.source, Ve.target, Ve.sourceHandle, Ve.targetHandle));
    }
    function ke(Oe) {
      const Pe = [];
      for (const Ve of e.nodes)
        Ve.parentNode === Oe && Pe.push(Ve);
      if (Pe.length) {
        for (const Ve of Pe)
          pe.push(qc(Ve.id));
        H && Ie(Pe);
        for (const Ve of Pe)
          ke(Ve.id);
      }
    }
    for (const Oe of K) {
      const Pe = typeof Oe == "string" ? c(Oe) : Oe;
      Pe && (et(Pe.deletable) && !Pe.deletable || (pe.push(qc(Pe.id)), H && Ie([Pe]), O && ke(Pe.id)));
    }
    $e.length && e.hooks.edgesChange.trigger($e), pe.length && e.hooks.nodesChange.trigger(pe);
  }, S = (U) => {
    const H = U instanceof Function ? U(e.edges) : U, O = Array.isArray(H) ? H : [H], z = [];
    for (const K of O) {
      const pe = typeof K == "string" ? u(K) : K;
      pe && (et(pe.deletable) && !pe.deletable || z.push(
        Wc(
          typeof K == "string" ? K : K.id,
          pe.source,
          pe.target,
          pe.sourceHandle,
          pe.targetHandle
        )
      ));
    }
    e.hooks.edgesChange.trigger(z);
  }, D = (U, H, O = !0) => {
    const z = u(U.id);
    if (!z)
      return !1;
    const K = e.edges.indexOf(z), pe = oS(U, H, z, O, e.hooks.error.trigger);
    if (pe) {
      const [$e] = js(
        [pe],
        e.isValidConnection,
        c,
        u,
        e.hooks.error.trigger,
        e.defaultEdgeOptions,
        e.nodes,
        e.edges
      );
      return e.edges = e.edges.map((Ie, ke) => ke === K ? $e : Ie), Ws(e.connectionLookup, n.value, [$e]), $e;
    }
    return !1;
  }, L = (U, H, O = { replace: !1 }) => {
    const z = u(U);
    if (!z)
      return;
    const K = typeof H == "function" ? H(z) : H;
    z.data = O.replace ? K : { ...z.data, ...K };
  }, q = (U) => Hc(U, e.nodes), te = (U) => {
    const H = Hc(U, e.edges);
    return Ws(e.connectionLookup, n.value, H), H;
  }, ee = (U, H, O = { replace: !1 }) => {
    const z = c(U);
    if (!z)
      return;
    const K = typeof H == "function" ? H(z) : H;
    O.replace ? e.nodes.splice(e.nodes.indexOf(z), 1, K) : Object.assign(z, K);
  }, ue = (U, H, O = { replace: !1 }) => {
    const z = c(U);
    if (!z)
      return;
    const K = typeof H == "function" ? H(z) : H;
    z.data = O.replace ? K : { ...z.data, ...K };
  }, Z = (U, H, O = !1) => {
    O ? e.connectionClickStartHandle = U : e.connectionStartHandle = U, e.connectionEndHandle = null, e.connectionStatus = null, H && (e.connectionPosition = H);
  }, ie = (U, H = null, O = null) => {
    e.connectionStartHandle && (e.connectionPosition = U, e.connectionEndHandle = H, e.connectionStatus = O);
  }, ne = (U, H) => {
    e.connectionPosition = { x: Number.NaN, y: Number.NaN }, e.connectionEndHandle = null, e.connectionStatus = null, H ? e.connectionClickStartHandle = null : e.connectionStartHandle = null;
  }, Q = (U) => {
    const H = Ox(U), O = H ? null : Oo(U) ? U : c(U.id);
    return !H && !O ? [null, null, H] : [H ? U : Nr(O), O, H];
  }, X = (U, H = !0, O = e.nodes) => {
    const [z, K, pe] = Q(U);
    if (!z)
      return [];
    const $e = [];
    for (const Ie of O || e.nodes) {
      if (!pe && (Ie.id === K.id || !Ie.computedPosition))
        continue;
      const ke = Nr(Ie), Oe = Ir(ke, z);
      (H && Oe > 0 || Oe >= ke.width * ke.height || Oe >= Number(z.width) * Number(z.height)) && $e.push(Ie);
    }
    return $e;
  }, F = (U, H, O = !0) => {
    const [z] = Q(U);
    if (!z)
      return !1;
    const K = Ir(z, H);
    return O && K > 0 || K >= Number(z.width) * Number(z.height);
  }, ae = (U) => {
    const { viewport: H, dimensions: O, d3Zoom: z, d3Selection: K, translateExtent: pe } = e;
    if (!z || !K || !U.x && !U.y)
      return !1;
    const $e = uo.translate(H.x + U.x, H.y + U.y).scale(H.zoom), Ie = [
      [0, 0],
      [O.width, O.height]
    ], ke = z.constrain()($e, Ie, pe), Oe = e.viewport.x !== ke.x || e.viewport.y !== ke.y || e.viewport.zoom !== ke.k;
    return z.transform(K, ke), Oe;
  }, ye = (U) => {
    const H = U instanceof Function ? U(e) : U, O = [
      "d3Zoom",
      "d3Selection",
      "d3ZoomHandler",
      "viewportRef",
      "vueFlowRef",
      "dimensions",
      "hooks"
    ];
    et(H.defaultEdgeOptions) && (e.defaultEdgeOptions = H.defaultEdgeOptions);
    const z = H.modelValue || H.nodes || H.edges ? [] : void 0;
    z && (H.modelValue && z.push(...H.modelValue), H.nodes && z.push(...H.nodes), H.edges && z.push(...H.edges), T(z));
    const K = () => {
      et(H.maxZoom) && M(H.maxZoom), et(H.minZoom) && m(H.minZoom), et(H.translateExtent) && b(H.translateExtent);
    };
    for (const pe of Object.keys(H)) {
      const $e = pe, Ie = H[$e];
      ![...yS, ...O].includes($e) && et(Ie) && (e[$e] = Ie);
    }
    nl(() => e.d3Zoom).not.toBeNull().then(K), e.initialized || (e.initialized = !0);
  };
  return {
    updateNodePositions: d,
    updateNodeDimensions: f,
    setElements: T,
    setNodes: A,
    setEdges: V,
    addNodes: J,
    addEdges: _,
    removeNodes: N,
    removeEdges: S,
    findNode: c,
    findEdge: u,
    updateEdge: D,
    updateEdgeData: L,
    updateNode: ee,
    updateNodeData: ue,
    applyEdgeChanges: te,
    applyNodeChanges: q,
    addSelectedElements: g,
    addSelectedNodes: y,
    addSelectedEdges: k,
    setMinZoom: m,
    setMaxZoom: M,
    setTranslateExtent: b,
    setNodeExtent: P,
    setPaneClickDistance: I,
    removeSelectedElements: $,
    removeSelectedNodes: E,
    removeSelectedEdges: x,
    startConnection: Z,
    updateConnection: ie,
    endConnection: ne,
    setInteractive: R,
    setState: ye,
    getIntersectingNodes: X,
    getIncomers: r,
    getOutgoers: s,
    getConnectedEdges: a,
    getHandleConnections: l,
    isNodeIntersecting: F,
    panBy: ae,
    fitView: (U) => i.value.fitView(U),
    zoomIn: (U) => i.value.zoomIn(U),
    zoomOut: (U) => i.value.zoomOut(U),
    zoomTo: (U, H) => i.value.zoomTo(U, H),
    setViewport: (U, H) => i.value.setViewport(U, H),
    setTransform: (U, H) => i.value.setTransform(U, H),
    getViewport: () => i.value.getViewport(),
    getTransform: () => i.value.getTransform(),
    setCenter: (U, H, O) => i.value.setCenter(U, H, O),
    fitBounds: (U, H) => i.value.fitBounds(U, H),
    project: (U) => i.value.project(U),
    screenToFlowCoordinate: (U) => i.value.screenToFlowCoordinate(U),
    flowToScreenCoordinate: (U) => i.value.flowToScreenCoordinate(U),
    toObject: () => {
      const U = [], H = [];
      for (const O of e.nodes) {
        const {
          computedPosition: z,
          handleBounds: K,
          selected: pe,
          dimensions: $e,
          isParent: Ie,
          resizing: ke,
          dragging: Oe,
          events: Pe,
          ...Ve
        } = O;
        U.push(Ve);
      }
      for (const O of e.edges) {
        const { selected: z, sourceNode: K, targetNode: pe, events: $e, ...Ie } = O;
        H.push(Ie);
      }
      return JSON.parse(
        JSON.stringify({
          nodes: U,
          edges: H,
          position: [e.viewport.x, e.viewport.y],
          zoom: e.viewport.zoom,
          viewport: e.viewport
        })
      );
    },
    fromObject: (U) => new Promise((H) => {
      const { nodes: O, edges: z, position: K, zoom: pe, viewport: $e } = U;
      O && A(O), z && V(z);
      const [Ie, ke] = $e?.x && $e?.y ? [$e.x, $e.y] : K ?? [null, null];
      if (Ie && ke) {
        const Oe = $e?.zoom || pe || e.viewport.zoom;
        return nl(() => i.value.viewportInitialized).toBe(!0).then(() => {
          i.value.setViewport({
            x: Ie,
            y: ke,
            zoom: Oe
          }).then(() => {
            H(!0);
          });
        });
      } else
        H(!0);
    }),
    updateNodeInternals: o,
    viewportHelper: i,
    $reset: () => {
      const U = Ih();
      if (e.edges = [], e.nodes = [], e.d3Zoom && e.d3Selection) {
        const H = uo.translate(U.defaultViewport.x ?? 0, U.defaultViewport.y ?? 0).scale(un(U.defaultViewport.zoom ?? 1, U.minZoom, U.maxZoom)), O = e.viewportRef.getBoundingClientRect(), z = [
          [0, 0],
          [O.width, O.height]
        ], K = e.d3Zoom.constrain()(H, z, U.translateExtent);
        e.d3Zoom.transform(e.d3Selection, K);
      }
      ye(U);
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
    const n = cw(e, ["position", "connectable", "connectableStart", "connectableEnd", "id"]), i = De(() => n.type ?? "source"), o = De(() => n.isValidConnection ?? null), {
      id: r,
      connectionStartHandle: s,
      connectionClickStartHandle: a,
      connectionEndHandle: l,
      vueFlowRef: c,
      nodesConnectable: u,
      noDragClassName: d,
      noPanClassName: f
    } = Ue(), { id: h, node: y, nodeEl: k, connectedEdges: g } = Ch(), E = G(), x = De(() => typeof e.connectableStart < "u" ? e.connectableStart : !0), $ = De(() => typeof e.connectableEnd < "u" ? e.connectableEnd : !0), m = De(
      () => {
        var V, T, J, _, N, S;
        return ((V = s.value) == null ? void 0 : V.nodeId) === h && ((T = s.value) == null ? void 0 : T.id) === e.id && ((J = s.value) == null ? void 0 : J.type) === i.value || ((_ = l.value) == null ? void 0 : _.nodeId) === h && ((N = l.value) == null ? void 0 : N.id) === e.id && ((S = l.value) == null ? void 0 : S.type) === i.value;
      }
    ), M = De(
      () => {
        var V, T, J;
        return ((V = a.value) == null ? void 0 : V.nodeId) === h && ((T = a.value) == null ? void 0 : T.id) === e.id && ((J = a.value) == null ? void 0 : J.type) === i.value;
      }
    ), { handlePointerDown: b, handleClick: P } = Sh({
      nodeId: h,
      handleId: e.id,
      isValidConnection: o,
      type: i
    }), I = W(() => typeof e.connectable == "string" && e.connectable === "single" ? !g.value.some((V) => {
      const T = V[`${i.value}Handle`];
      return V[i.value] !== h ? !1 : T ? T === e.id : !0;
    }) : typeof e.connectable == "number" ? g.value.filter((V) => {
      const T = V[`${i.value}Handle`];
      return V[i.value] !== h ? !1 : T ? T === e.id : !0;
    }).length < e.connectable : typeof e.connectable == "function" ? e.connectable(y, g.value) : et(e.connectable) ? e.connectable : u.value);
    je(() => {
      var V;
      if (!y.dimensions.width || !y.dimensions.height)
        return;
      const T = (V = y.handleBounds[i.value]) == null ? void 0 : V.find((q) => q.id === e.id);
      if (!c.value || T)
        return;
      const J = c.value.querySelector(".vue-flow__transformationpane");
      if (!k.value || !E.value || !J || !e.id)
        return;
      const _ = k.value.getBoundingClientRect(), N = E.value.getBoundingClientRect(), S = window.getComputedStyle(J), { m22: D } = new window.DOMMatrixReadOnly(S.transform), L = {
        id: e.id,
        position: e.position,
        x: (N.left - _.left) / D,
        y: (N.top - _.top) / D,
        type: i.value,
        nodeId: h,
        ...ns(E.value)
      };
      y.handleBounds[i.value] = [...y.handleBounds[i.value] ?? [], L];
    });
    function R(V) {
      const T = su(V);
      I.value && x.value && (T && V.button === 0 || !T) && b(V);
    }
    function A(V) {
      !h || !a.value && !x.value || I.value && P(V);
    }
    return t({
      handleClick: P,
      handlePointerDown: b,
      onClick: A,
      onPointerDown: R
    }), (V, T) => (w(), C("div", {
      ref_key: "handle",
      ref: E,
      "data-id": `${p(r)}-${p(h)}-${e.id}-${i.value}`,
      "data-handleid": e.id,
      "data-nodeid": p(h),
      "data-handlepos": V.position,
      class: _e(["vue-flow__handle", [
        `vue-flow__handle-${V.position}`,
        `vue-flow__handle-${e.id}`,
        p(d),
        p(f),
        i.value,
        {
          connectable: I.value,
          connecting: M.value,
          connectablestart: x.value,
          connectableend: $.value,
          connectionindicator: I.value && (x.value && !m.value || $.value && m.value)
        }
      ]]),
      onMousedown: R,
      onTouchstartPassive: R,
      onClick: A
    }, [
      Ye(V.$slots, "default", { id: V.id })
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
      }, null, 12, SS)) : Y("", !0),
      v("text", zo(r.$attrs, {
        ref_key: "el",
        ref: n,
        class: "vue-flow__edge-text",
        y: t.value.height / 2,
        dy: "0.3em",
        style: r.labelStyle
      }), [
        Ye(r.$slots, "default", {}, () => [
          typeof r.label != "string" ? (w(), ce(kn(r.label), { key: 0 })) : (w(), C(de, { key: 1 }, [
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
}, mi = /* @__PURE__ */ Ce({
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
    const n = G(null), i = G(null), o = G(null), r = Dl();
    return t({
      pathEl: n,
      interactionEl: i,
      labelEl: o
    }), (s, a) => (w(), C(de, null, [
      v("path", zo(p(r), {
        id: s.id,
        ref_key: "pathEl",
        ref: n,
        d: s.path,
        class: "vue-flow__edge-path",
        "marker-end": s.markerEnd,
        "marker-start": s.markerStart
      }), null, 16, MS),
      s.interactionWidth ? (w(), C("path", {
        key: 0,
        ref_key: "interactionEl",
        ref: i,
        fill: "none",
        d: s.path,
        "stroke-width": s.interactionWidth,
        "stroke-opacity": 0,
        class: "vue-flow__edge-interaction"
      }, null, 8, TS)) : Y("", !0),
      s.label && s.labelX && s.labelY ? (w(), ce(IS, {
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
function Mh({
  sourceX: e,
  sourceY: t,
  targetX: n,
  targetY: i
}) {
  const o = Math.abs(n - e) / 2, r = n < e ? n + o : n - o, s = Math.abs(i - t) / 2, a = i < t ? i + s : i - s;
  return [r, a, o, s];
}
function Th({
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
function Hi(e, t) {
  return e >= 0 ? 0.5 * e : t * 25 * Math.sqrt(-e);
}
function nd({ pos: e, x1: t, y1: n, x2: i, y2: o, c: r }) {
  let s, a;
  switch (e) {
    case Ee.Left:
      s = t - Hi(t - i, r), a = n;
      break;
    case Ee.Right:
      s = t + Hi(i - t, r), a = n;
      break;
    case Ee.Top:
      s = t, a = n - Hi(n - o, r);
      break;
    case Ee.Bottom:
      s = t, a = n + Hi(o - n, r);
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
  } = e, [l, c] = nd({
    pos: i,
    x1: t,
    y1: n,
    x2: o,
    y2: r,
    c: a
  }), [u, d] = nd({
    pos: s,
    x1: o,
    y1: r,
    x2: t,
    y2: n,
    c: a
  }), [f, h, y, k] = Th({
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
    y,
    k
  ];
}
function od({ pos: e, x1: t, y1: n, x2: i, y2: o }) {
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
function Oh(e) {
  const {
    sourceX: t,
    sourceY: n,
    sourcePosition: i = Ee.Bottom,
    targetX: o,
    targetY: r,
    targetPosition: s = Ee.Top
  } = e, [a, l] = od({
    pos: i,
    x1: t,
    y1: n,
    x2: o,
    y2: r
  }), [c, u] = od({
    pos: s,
    x1: o,
    y1: r,
    x2: t,
    y2: n
  }), [d, f, h, y] = Th({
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
    y
  ];
}
const id = {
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
function rd(e, t) {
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
  const s = id[t], a = id[i], l = { x: e.x + s.x * r, y: e.y + s.y * r }, c = { x: n.x + a.x * r, y: n.y + a.y * r }, u = AS({
    source: l,
    sourcePosition: t,
    target: c
  }), d = u.x !== 0 ? "x" : "y", f = u[d];
  let h, y, k;
  const g = { x: 0, y: 0 }, E = { x: 0, y: 0 }, [x, $, m, M] = Mh({
    sourceX: e.x,
    sourceY: e.y,
    targetX: n.x,
    targetY: n.y
  });
  if (s[d] * a[d] === -1) {
    y = o.x ?? x, k = o.y ?? $;
    const P = [
      { x: y, y: l.y },
      { x: y, y: c.y }
    ], I = [
      { x: l.x, y: k },
      { x: c.x, y: k }
    ];
    s[d] === f ? h = d === "x" ? P : I : h = d === "x" ? I : P;
  } else {
    const P = [{ x: l.x, y: c.y }], I = [{ x: c.x, y: l.y }];
    if (d === "x" ? h = s.x === f ? I : P : h = s.y === f ? P : I, t === i) {
      const J = Math.abs(e[d] - n[d]);
      if (J <= r) {
        const _ = Math.min(r - 1, r - J);
        s[d] === f ? g[d] = (l[d] > e[d] ? -1 : 1) * _ : E[d] = (c[d] > n[d] ? -1 : 1) * _;
      }
    }
    if (t !== i) {
      const J = d === "x" ? "y" : "x", _ = s[d] === a[J], N = l[J] > c[J], S = l[J] < c[J];
      (s[d] === 1 && (!_ && N || _ && S) || s[d] !== 1 && (!_ && S || _ && N)) && (h = d === "x" ? P : I);
    }
    const R = { x: l.x + g.x, y: l.y + g.y }, A = { x: c.x + E.x, y: c.y + E.y }, V = Math.max(Math.abs(R.x - h[0].x), Math.abs(A.x - h[0].x)), T = Math.max(Math.abs(R.y - h[0].y), Math.abs(A.y - h[0].y));
    V >= T ? (y = (R.x + A.x) / 2, k = h[0].y) : (y = h[0].x, k = (R.y + A.y) / 2);
  }
  return [[
    e,
    { x: l.x + g.x, y: l.y + g.y },
    ...h,
    { x: c.x + E.x, y: c.y + E.y },
    n
  ], y, k, m, M];
}
function DS(e, t, n, i) {
  const o = Math.min(rd(e, t) / 2, rd(t, n) / 2, i), { x: r, y: s } = t;
  if (e.x === r && r === n.x || e.y === s && s === n.y)
    return `L${r} ${s}`;
  if (e.y === s) {
    const c = e.x < n.x ? -1 : 1, u = e.y < n.y ? 1 : -1;
    return `L ${r + o * c},${s}Q ${r},${s} ${r},${s + o * u}`;
  }
  const a = e.x < n.x ? 1 : -1, l = e.y < n.y ? -1 : 1;
  return `L ${r},${s + o * l}Q ${r},${s} ${r + o * a},${s}`;
}
function vl(e) {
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
  } = e, [d, f, h, y, k] = RS({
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
  }, ""), f, h, y, k];
}
function PS(e) {
  const { sourceX: t, sourceY: n, targetX: i, targetY: o } = e, [r, s, a, l] = Mh({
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
      return We(mi, {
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
      const [n, i, o] = vl({
        ...e,
        sourcePosition: e.sourcePosition ?? Ee.Bottom,
        targetPosition: e.targetPosition ?? Ee.Top
      });
      return We(mi, {
        path: n,
        labelX: i,
        labelY: o,
        ...t,
        ...e
      });
    };
  }
}), Ah = VS, FS = Ce({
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
    return () => We(Ah, { ...e, ...t, borderRadius: 0 });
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
      return We(mi, {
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
      const [n, i, o] = Oh({
        ...e,
        sourcePosition: e.sourcePosition ?? Ee.Bottom,
        targetPosition: e.targetPosition ?? Ee.Top
      });
      return We(mi, {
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
  smoothstep: Ah,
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
  }), a = W(() => e.onlyRenderVisibleElements ? gh(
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
  }), y = W(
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
    areNodesInitialized: y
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
    const i = Ih(), o = Pl(i), r = {};
    for (const [f, h] of Object.entries(o.hooks)) {
      const y = `on${f.charAt(0).toUpperCase() + f.slice(1)}`;
      r[y] = h.on;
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
  const t = An.getInstance(), n = ep(), i = typeof e == "object", o = i ? e : { id: e }, r = o.id, s = r ?? n?.vueFlowId;
  let a;
  if (n) {
    const l = Tt(td, null);
    typeof l < "u" && l !== null && (!s || l.id === s) && (a = l);
  }
  if (a || s && (a = t.get(s)), !a || s && a.id !== s) {
    const l = r ?? t.getId(), c = t.create(l, o);
    a = c, (n ?? tp(!0)).run(() => {
      Ne(
        c.applyDefault,
        (d, f, h) => {
          const y = (g) => {
            c.applyNodeChanges(g);
          }, k = (g) => {
            c.applyEdgeChanges(g);
          };
          d ? (c.onNodesChange(y), c.onEdgesChange(k)) : (c.hooks.value.nodesChange.off(y), c.hooks.value.edgesChange.off(k)), h(() => {
            c.hooks.value.nodesChange.off(y), c.hooks.value.edgesChange.off(k);
          });
        },
        { immediate: !0 }
      ), Xo(() => {
        if (a) {
          const d = t.get(a.id);
          d ? d.$destroy() : gi(`No store instance found for id ${a.id} in storage.`);
        }
      });
    });
  } else
    i && a.setState(o);
  if (n && (an(td, a), n.vueFlowId = a.id), i) {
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
    return (t, n) => (w(), C("div", {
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
    const { emits: t, viewport: n, getSelectedNodes: i, noPanClassName: o, disableKeyboardA11y: r, userSelectionActive: s } = Ue(), a = Nh(), l = G(null), c = Eh({
      el: l,
      onStart(y) {
        t.selectionDragStart(y), t.nodeDragStart(y);
      },
      onDrag(y) {
        t.selectionDrag(y), t.nodeDrag(y);
      },
      onStop(y) {
        t.selectionDragStop(y), t.nodeDragStop(y);
      }
    });
    je(() => {
      var y;
      r.value || (y = l.value) == null || y.focus({ preventScroll: !0 });
    });
    const u = W(() => iu(i.value)), d = W(() => ({
      width: `${u.value.width}px`,
      height: `${u.value.height}px`,
      top: `${u.value.y}px`,
      left: `${u.value.x}px`
    }));
    function f(y) {
      t.selectionContextMenu({ event: y, nodes: i.value });
    }
    function h(y) {
      r.value || oo[y.key] && (y.preventDefault(), a(
        {
          x: oo[y.key].x,
          y: oo[y.key].y
        },
        y.shiftKey
      ));
    }
    return (y, k) => !p(s) && u.value.width && u.value.height ? (w(), C("div", {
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
      selectionMode: y,
      deleteKeyCode: k,
      multiSelectionKeyCode: g,
      multiSelectionActive: E,
      edgeLookup: x,
      nodeLookup: $,
      connectionLookup: m,
      defaultEdgeOptions: M,
      connectionStartHandle: b,
      panOnDrag: P
    } = Ue(), I = vt(null), R = vt(/* @__PURE__ */ new Set()), A = vt(/* @__PURE__ */ new Set()), V = vt(null), T = De(() => l.value && (e.isSelecting || r.value)), J = De(() => b.value !== null);
    let _ = !1, N = !1;
    const S = Vo(k, { actInsideInputWithModifier: !1 }), D = Vo(g);
    Ne(S, (ne) => {
      ne && (f(d.value), h(u.value), c.value = !1);
    }), Ne(D, (ne) => {
      E.value = ne;
    });
    function L(ne, Q) {
      return (X) => {
        X.target === Q && ne?.(X);
      };
    }
    function q(ne) {
      if (_ || J.value) {
        _ = !1;
        return;
      }
      o.paneClick(ne), s(), c.value = !1;
    }
    function te(ne) {
      var Q;
      if (Array.isArray(P.value) && ((Q = P.value) != null && Q.includes(2))) {
        ne.preventDefault();
        return;
      }
      o.paneContextMenu(ne);
    }
    function ee(ne) {
      o.paneScroll(ne);
    }
    function ue(ne) {
      var Q, X, F;
      if (V.value = ((Q = t.value) == null ? void 0 : Q.getBoundingClientRect()) ?? null, !l.value || !e.isSelecting || ne.button !== 0 || ne.target !== I.value || !V.value)
        return;
      (F = (X = ne.target) == null ? void 0 : X.setPointerCapture) == null || F.call(X, ne.pointerId);
      const { x: ae, y: ye } = tC(ne, V.value);
      N = !0, _ = !1, s(), a.value = {
        width: 0,
        height: 0,
        startX: ae,
        startY: ye,
        x: ae,
        y: ye
      }, o.selectionStart(ne);
    }
    function Z(ne) {
      var Q;
      if (!V.value || !a.value)
        return;
      _ = !0;
      const { x: X, y: F } = Ft(ne, V.value), { startX: ae = 0, startY: ye = 0 } = a.value, Te = {
        startX: ae,
        startY: ye,
        x: X < ae ? X : ae,
        y: F < ye ? F : ye,
        width: Math.abs(X - ae),
        height: Math.abs(F - ye)
      }, be = R.value, xe = A.value;
      R.value = new Set(
        gh(n.value, Te, i.value, y.value === ou.Partial, !0).map(
          (H) => H.id
        )
      ), A.value = /* @__PURE__ */ new Set();
      const U = ((Q = M.value) == null ? void 0 : Q.selectable) ?? !0;
      for (const H of R.value) {
        const O = m.value.get(H);
        if (O)
          for (const { edgeId: z } of O.values()) {
            const K = x.value.get(z);
            K && (K.selectable ?? U) && A.value.add(z);
          }
      }
      if (!ed(be, R.value)) {
        const H = wn($.value, R.value, !0);
        o.nodesChange(H);
      }
      if (!ed(xe, A.value)) {
        const H = wn(x.value, A.value);
        o.edgesChange(H);
      }
      a.value = Te, r.value = !0, c.value = !1;
    }
    function ie(ne) {
      var Q;
      ne.button !== 0 || !N || ((Q = ne.target) == null || Q.releasePointerCapture(ne.pointerId), !r.value && a.value && ne.target === I.value && q(ne), r.value = !1, a.value = null, c.value = R.value.size > 0, o.selectionEnd(ne), e.selectionKeyPressed && (_ = !1), N = !1);
    }
    return (ne, Q) => (w(), C("div", {
      ref_key: "container",
      ref: I,
      class: _e(["vue-flow__pane vue-flow__container", { selection: ne.isSelecting }]),
      onClick: Q[0] || (Q[0] = (X) => T.value ? void 0 : L(q, I.value)(X)),
      onContextmenu: Q[1] || (Q[1] = (X) => L(te, I.value)(X)),
      onWheelPassive: Q[2] || (Q[2] = (X) => L(ee, I.value)(X)),
      onPointerenter: Q[3] || (Q[3] = (X) => T.value ? void 0 : p(o).paneMouseEnter(X)),
      onPointerdown: Q[4] || (Q[4] = (X) => T.value ? ue(X) : p(o).paneMouseMove(X)),
      onPointermove: Q[5] || (Q[5] = (X) => T.value ? Z(X) : p(o).paneMouseMove(X)),
      onPointerup: Q[6] || (Q[6] = (X) => T.value ? ie(X) : void 0),
      onPointerleave: Q[7] || (Q[7] = (X) => p(o).paneMouseLeave(X))
    }, [
      Ye(ne.$slots, "default"),
      p(r) && p(a) ? (w(), ce(ZS, {
        key: 0,
        "user-selection-rect": p(a)
      }, null, 8, ["user-selection-rect"])) : Y("", !0),
      p(c) && p(d).length ? (w(), ce(eC, { key: 1 })) : Y("", !0)
    ], 34));
  }
}), iC = {
  name: "Transform",
  compatConfig: { MODE: 3 }
}, rC = /* @__PURE__ */ Ce({
  ...iC,
  setup(e) {
    const { viewport: t, fitViewOnInit: n, fitViewOnInitDone: i } = Ue(), o = W(() => n.value ? !i.value : !1), r = W(() => `translate(${t.value.x}px,${t.value.y}px) scale(${t.value.zoom})`);
    return (s, a) => (w(), C("div", {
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
      zoomOnScroll: y,
      preventScrolling: k,
      noWheelClassName: g,
      noPanClassName: E,
      emits: x,
      connectionStartHandle: $,
      userSelectionActive: m,
      paneDragging: M,
      d3Zoom: b,
      d3Selection: P,
      d3ZoomHandler: I,
      viewport: R,
      viewportRef: A,
      paneClickDistance: V
    } = Ue();
    XS(A);
    const T = vt(!1), J = vt(!1);
    let _ = null, N = !1, S = 0, D = {
      x: 0,
      y: 0,
      zoom: 0
    };
    const L = Vo(a), q = Vo(s), te = Vo(r), ee = De(
      () => (!q.value || q.value && s.value === !0) && (L.value || d.value)
    ), ue = De(() => L.value || l.value), Z = De(() => s.value === !0 && ee.value !== !0), ie = De(
      () => q.value && s.value !== !0 || m.value || Z.value
    ), ne = De(() => $.value !== null);
    je(() => {
      if (!A.value) {
        gi("Viewport element is missing");
        return;
      }
      const ye = A.value, Te = ye.getBoundingClientRect(), be = xx().clickDistance(V.value).scaleExtent([t.value, n.value]).translateExtent(o.value), xe = Ct(ye).call(be), U = xe.on("wheel.zoom"), H = uo.translate(i.value.x ?? 0, i.value.y ?? 0).scale(un(i.value.zoom ?? 1, t.value, n.value)), O = [
        [0, 0],
        [Te.width, Te.height]
      ], z = be.constrain()(H, O, o.value);
      be.transform(xe, z), be.wheelDelta(fl), b.value = be, P.value = xe, I.value = U, R.value = { x: z.x, y: z.y, zoom: z.k }, be.on("start", (K) => {
        var pe;
        if (!K.sourceEvent)
          return null;
        S = K.sourceEvent.button, T.value = !0;
        const $e = F(K.transform);
        ((pe = K.sourceEvent) == null ? void 0 : pe.type) === "mousedown" && (M.value = !0), D = $e, x.viewportChangeStart($e), x.moveStart({ event: K, flowTransform: $e });
      }), be.on("end", (K) => {
        if (!K.sourceEvent)
          return null;
        if (T.value = !1, M.value = !1, Q(ee.value, S ?? 0) && !N && x.paneContextMenu(K.sourceEvent), N = !1, X(D, K.transform)) {
          const pe = F(K.transform);
          D = pe, x.viewportChangeEnd(pe), x.moveEnd({ event: K, flowTransform: pe });
        }
      }), be.filter((K) => {
        var pe;
        const $e = te.value || y.value, Ie = h.value && K.ctrlKey, ke = K.button, Oe = K.type === "wheel";
        if (ke === 1 && K.type === "mousedown" && (ae(K, "vue-flow__node") || ae(K, "vue-flow__edge")))
          return !0;
        if (!ee.value && !$e && !ue.value && !f.value && !h.value || m.value || ne.value && !Oe || !f.value && K.type === "dblclick" || ae(K, g.value) && Oe || ae(K, E.value) && (!Oe || ue.value && Oe && !te.value) || !h.value && K.ctrlKey && Oe || !$e && !ue.value && !Ie && Oe)
          return !1;
        if (!h && K.type === "touchstart" && ((pe = K.touches) == null ? void 0 : pe.length) > 1)
          return K.preventDefault(), !1;
        if (!ee.value && (K.type === "mousedown" || K.type === "touchstart") || Z.value && Array.isArray(d.value) && d.value.includes(0) && ke === 0 || Array.isArray(d.value) && !d.value.includes(ke) && (K.type === "mousedown" || K.type === "touchstart"))
          return !1;
        const Pe = Array.isArray(d.value) && d.value.includes(ke) || s.value === !0 && Array.isArray(d.value) && !d.value.includes(0) || !ke || ke <= 1;
        return (!K.ctrlKey || L.value || Oe) && Pe;
      }), Ne(
        [m, ee],
        () => {
          m.value && !T.value ? be.on("zoom", null) : m.value || be.on("zoom", (K) => {
            R.value = { x: K.transform.x, y: K.transform.y, zoom: K.transform.k };
            const pe = F(K.transform);
            N = Q(ee.value, S ?? 0), x.viewportChange(pe), x.move({ event: K, flowTransform: pe });
          });
        },
        { immediate: !0 }
      ), Ne(
        [m, ue, c, te, h, k, g],
        () => {
          ue.value && !te.value && !m.value ? xe.on(
            "wheel.zoom",
            (K) => {
              if (ae(K, g.value))
                return !1;
              const pe = te.value || y.value, $e = h.value && K.ctrlKey;
              if (!(!k.value || ue.value || pe || $e))
                return !1;
              K.preventDefault(), K.stopImmediatePropagation();
              const ke = xe.property("__zoom").k || 1, Oe = oi();
              if (!L.value && K.ctrlKey && h.value && Oe) {
                const go = Pt(K), jn = fl(K), Sn = ke * 2 ** jn;
                be.scaleTo(xe, Sn, go, K);
                return;
              }
              const Pe = K.deltaMode === 1 ? 20 : 1;
              let Ve = c.value === Bo.Vertical ? 0 : K.deltaX * Pe, lt = c.value === Bo.Horizontal ? 0 : K.deltaY * Pe;
              !Oe && K.shiftKey && c.value !== Bo.Vertical && !Ve && lt && (Ve = lt, lt = 0), be.translateBy(
                xe,
                -(Ve / ke) * u.value,
                -(lt / ke) * u.value
              );
              const ft = F(xe.property("__zoom"));
              _ && clearTimeout(_), J.value ? (x.move({ event: K, flowTransform: ft }), x.viewportChange(ft), _ = setTimeout(() => {
                x.moveEnd({ event: K, flowTransform: ft }), x.viewportChangeEnd(ft), J.value = !1;
              }, 150)) : (J.value = !0, x.moveStart({ event: K, flowTransform: ft }), x.viewportChangeStart(ft));
            },
            { passive: !1 }
          ) : typeof U < "u" && xe.on(
            "wheel.zoom",
            function(K, pe) {
              const $e = !k.value && K.type === "wheel" && !K.ctrlKey, Ie = te.value || y.value, ke = h.value && K.ctrlKey;
              if (!Ie && !l.value && !ke && K.type === "wheel" || $e || ae(K, g.value))
                return null;
              K.preventDefault(), U.call(this, K, pe);
            },
            { passive: !1 }
          );
        },
        { immediate: !0 }
      );
    });
    function Q(ye, Te) {
      return Te === 2 && Array.isArray(ye) && ye.includes(2);
    }
    function X(ye, Te) {
      return ye.x !== Te.x && !Number.isNaN(Te.x) || ye.y !== Te.y && !Number.isNaN(Te.y) || ye.zoom !== Te.k && !Number.isNaN(Te.k);
    }
    function F(ye) {
      return {
        x: ye.x,
        y: ye.y,
        zoom: ye.k
      };
    }
    function ae(ye, Te) {
      return ye.target.closest(`.${Te}`);
    }
    return (ye, Te) => (w(), C("div", {
      ref_key: "viewportRef",
      ref: A,
      class: "vue-flow__viewport vue-flow__container"
    }, [
      B(oC, {
        "is-selecting": ie.value,
        "selection-key-pressed": p(q),
        class: _e({
          connecting: ne.value,
          dragging: p(M),
          draggable: p(d) === !0 || Array.isArray(p(d)) && p(d).includes(0)
        })
      }, {
        default: le(() => [
          B(rC, null, {
            default: le(() => [
              Ye(ye.$slots, "default")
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
    return (o, r) => (w(), C(de, null, [
      v("div", {
        id: `${p(ah)}-${p(t)}`,
        style: { display: "none" }
      }, " Press enter or space to select a node. " + j(p(n) ? "" : "You can then use the arrow keys to move the node around.") + " You can then use the arrow keys to move the node around, press delete to remove it and press escape to cancel. ", 9, lC),
      v("div", {
        id: `${p(lh)}-${p(t)}`,
        style: { display: "none" }
      }, " Press enter or space to select an edge. You can then press delete to remove it or press escape to cancel. ", 8, uC),
      p(n) ? Y("", !0) : (w(), C("div", {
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
const lu = function({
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
lu.props = ["radius", "centerX", "centerY", "position", "type"];
lu.compatConfig = { MODE: 3 };
const sd = lu, gC = Ce({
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
      disableKeyboardA11y: y,
      elementsSelectable: k,
      edgesUpdatable: g,
      edgesFocusable: E,
      hooks: x
    } = Ue(), $ = W(() => u(e.id)), { emit: m, on: M } = aS($.value, r), b = Tt(is), P = Wn(), I = G(!1), R = G(!1), A = G(""), V = G(null), T = G("source"), J = G(null), _ = De(
      () => typeof $.value.selectable > "u" ? k.value : $.value.selectable
    ), N = De(() => typeof $.value.updatable > "u" ? g.value : $.value.updatable), S = De(() => typeof $.value.focusable > "u" ? E.value : $.value.focusable);
    an(iS, e.id), an(rS, J);
    const D = W(() => $.value.class instanceof Function ? $.value.class($.value) : $.value.class), L = W(() => $.value.style instanceof Function ? $.value.style($.value) : $.value.style), q = W(() => {
      const H = $.value.type || "default", O = b?.[`edge-${H}`];
      if (O)
        return O;
      let z = $.value.template ?? l.value[H];
      if (typeof z == "string" && P) {
        const K = Object.keys(P.appContext.components);
        K && K.includes(H) && (z = op(H, !1));
      }
      return z && typeof z != "string" ? z : (r.error(new st(ot.EDGE_TYPE_MISSING, z)), !1);
    }), { handlePointerDown: te } = Sh({
      nodeId: A,
      handleId: V,
      type: T,
      isValidConnection: f,
      edgeUpdaterType: T,
      onEdgeUpdate: Z,
      onEdgeUpdateEnd: ie
    });
    return () => {
      const H = d($.value.source), O = d($.value.target), z = "pathOptions" in $.value ? $.value.pathOptions : {};
      if (!H && !O)
        return r.error(new st(ot.EDGE_SOURCE_TARGET_MISSING, $.value.id, $.value.source, $.value.target)), null;
      if (!H)
        return r.error(new st(ot.EDGE_SOURCE_MISSING, $.value.id, $.value.source)), null;
      if (!O)
        return r.error(new st(ot.EDGE_TARGET_MISSING, $.value.id, $.value.target)), null;
      if (!$.value || $.value.hidden || H.hidden || O.hidden)
        return null;
      let K;
      i.value === En.Strict ? K = H.handleBounds.source : K = [...H.handleBounds.source || [], ...H.handleBounds.target || []];
      const pe = Yc(K, $.value.sourceHandle);
      let $e;
      i.value === En.Strict ? $e = O.handleBounds.target : $e = [...O.handleBounds.target || [], ...O.handleBounds.source || []];
      const Ie = Yc($e, $.value.targetHandle), ke = pe?.position || Ee.Bottom, Oe = Ie?.position || Ee.Top, { x: Pe, y: Ve } = co(H, pe, ke), { x: lt, y: ft } = co(O, Ie, Oe);
      return $.value.sourceX = Pe, $.value.sourceY = Ve, $.value.targetX = lt, $.value.targetY = ft, We(
        "g",
        {
          ref: J,
          key: e.id,
          "data-id": e.id,
          class: [
            "vue-flow__edge",
            `vue-flow__edge-${q.value === !1 ? "default" : $.value.type || "default"}`,
            a.value,
            D.value,
            {
              updating: I.value,
              selected: $.value.selected,
              animated: $.value.animated,
              inactive: !_.value && !x.value.edgeClick.hasListeners()
            }
          ],
          tabIndex: S.value ? 0 : void 0,
          "aria-label": $.value.ariaLabel === null ? void 0 : $.value.ariaLabel ?? `Edge from ${$.value.source} to ${$.value.target}`,
          "aria-describedby": S.value ? `${lh}-${t}` : void 0,
          "aria-roledescription": "edge",
          role: S.value ? "group" : "img",
          ...$.value.domAttributes,
          onClick: Q,
          onContextmenu: X,
          onDblclick: F,
          onMouseenter: ae,
          onMousemove: ye,
          onMouseleave: Te,
          onKeyDown: S.value ? U : void 0
        },
        [
          R.value ? null : We(q.value === !1 ? l.value.default : q.value, {
            id: e.id,
            sourceNode: H,
            targetNode: O,
            source: $.value.source,
            target: $.value.target,
            type: $.value.type,
            updatable: N.value,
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
            markerStart: `url('#${ni($.value.markerStart, t)}')`,
            markerEnd: `url('#${ni($.value.markerEnd, t)}')`,
            sourcePosition: ke,
            targetPosition: Oe,
            sourceX: Pe,
            sourceY: Ve,
            targetX: lt,
            targetY: ft,
            sourceHandleId: $.value.sourceHandle,
            targetHandleId: $.value.targetHandle,
            interactionWidth: $.value.interactionWidth,
            ...z
          }),
          [
            N.value === "source" || N.value === !0 ? [
              We(
                "g",
                {
                  onMousedown: be,
                  onMouseenter: ee,
                  onMouseout: ue
                },
                We(sd, {
                  position: ke,
                  centerX: Pe,
                  centerY: Ve,
                  radius: o.value,
                  type: "source",
                  "data-type": "source"
                })
              )
            ] : null,
            N.value === "target" || N.value === !0 ? [
              We(
                "g",
                {
                  onMousedown: xe,
                  onMouseenter: ee,
                  onMouseout: ue
                },
                We(sd, {
                  position: Oe,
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
    function ee() {
      I.value = !0;
    }
    function ue() {
      I.value = !1;
    }
    function Z(H, O) {
      m.update({ event: H, edge: $.value, connection: O });
    }
    function ie(H) {
      m.updateEnd({ event: H, edge: $.value }), R.value = !1;
    }
    function ne(H, O) {
      H.button === 0 && (R.value = !0, A.value = O ? $.value.target : $.value.source, V.value = (O ? $.value.targetHandle : $.value.sourceHandle) ?? null, T.value = O ? "target" : "source", m.updateStart({ event: H, edge: $.value }), te(H));
    }
    function Q(H) {
      var O;
      const z = { event: H, edge: $.value };
      _.value && (s.value = !1, $.value.selected && h.value ? (c([$.value]), (O = J.value) == null || O.blur()) : n([$.value])), m.click(z);
    }
    function X(H) {
      m.contextMenu({ event: H, edge: $.value });
    }
    function F(H) {
      m.doubleClick({ event: H, edge: $.value });
    }
    function ae(H) {
      m.mouseEnter({ event: H, edge: $.value });
    }
    function ye(H) {
      m.mouseMove({ event: H, edge: $.value });
    }
    function Te(H) {
      m.mouseLeave({ event: H, edge: $.value });
    }
    function be(H) {
      ne(H, !0);
    }
    function xe(H) {
      ne(H, !1);
    }
    function U(H) {
      var O;
      !y.value && uh.includes(H.key) && _.value && (H.key === "Escape" ? ((O = J.value) == null || O.blur(), c([u(e.id)])) : n([u(e.id)]));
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
    }), y = W(() => {
      var x;
      return d((x = o.value) == null ? void 0 : x.nodeId) ?? null;
    }), k = W(() => ({
      x: (r.value.x - u.value.x) / u.value.zoom,
      y: (r.value.y - u.value.y) / u.value.zoom
    })), g = W(
      () => l.value.markerStart ? `url(#${ni(l.value.markerStart, t)})` : ""
    ), E = W(
      () => l.value.markerEnd ? `url(#${ni(l.value.markerEnd, t)})` : ""
    );
    return () => {
      var x, $, m;
      if (!h.value || !i.value)
        return null;
      const M = i.value.id, b = i.value.type, P = h.value.handleBounds;
      let I = P?.[b] ?? [];
      if (n.value === En.Loose) {
        const L = P?.[b === "source" ? "target" : "source"] ?? [];
        I = [...I, ...L];
      }
      if (!I)
        return null;
      const R = (M ? I.find((L) => L.id === M) : I[0]) ?? null, A = R?.position ?? Ee.Top, { x: V, y: T } = co(h.value, R, A);
      let J = null;
      y.value && (n.value === En.Strict ? J = ((x = y.value.handleBounds[b === "source" ? "target" : "source"]) == null ? void 0 : x.find(
        (L) => {
          var q;
          return L.id === ((q = o.value) == null ? void 0 : q.id);
        }
      )) || null : J = (($ = [...y.value.handleBounds.source ?? [], ...y.value.handleBounds.target ?? []]) == null ? void 0 : $.find(
        (L) => {
          var q;
          return L.id === ((q = o.value) == null ? void 0 : q.id);
        }
      )) || null);
      const _ = ((m = o.value) == null ? void 0 : m.position) ?? (A ? pl[A] : null);
      if (!A || !_)
        return null;
      const N = s.value ?? l.value.type ?? Tn.Bezier;
      let S = "";
      const D = {
        sourceX: V,
        sourceY: T,
        sourcePosition: A,
        targetX: k.value.x,
        targetY: k.value.y,
        targetPosition: _
      };
      return N === Tn.Bezier ? [S] = ls(D) : N === Tn.Step ? [S] = vl({
        ...D,
        borderRadius: 0
      }) : N === Tn.SmoothStep ? [S] = vl(D) : N === Tn.SimpleBezier ? [S] = Oh(D) : S = `M${V},${T} ${k.value.x},${k.value.y}`, We(
        "svg",
        { class: "vue-flow__edges vue-flow__connectionline vue-flow__container" },
        We(
          "g",
          { class: "vue-flow__connection" },
          f ? We(f, {
            sourceX: V,
            sourceY: T,
            sourcePosition: A,
            targetX: k.value.x,
            targetY: k.value.y,
            targetPosition: _,
            sourceNode: h.value,
            sourceHandle: R,
            targetNode: y.value,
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
      t.type === p(Cr).ArrowClosed ? (w(), C("polyline", {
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
      t.type === p(Cr).Arrow ? (w(), C("polyline", {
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
          const u = ni(c, t);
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
    return (s, a) => (w(), C("svg", $C, [
      v("defs", null, [
        (w(!0), C(de, null, Me(r.value, (l) => (w(), ce(_C, {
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
    return (o, r) => (w(), C(de, null, [
      B(xC),
      (w(!0), C(de, null, Me(p(n), (s) => (w(), C("svg", {
        key: s.id,
        class: "vue-flow__edges vue-flow__container",
        style: Ge({ zIndex: p(jx)(s, p(t), p(i)) })
      }, [
        B(p(mC), {
          id: s.id
        }, null, 8, ["id"])
      ], 4))), 128)),
      B(p(wC))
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
      disableKeyboardA11y: y,
      ariaLiveMessage: k,
      snapToGrid: g,
      snapGrid: E,
      nodeDragThreshold: x,
      nodesDraggable: $,
      elementsSelectable: m,
      nodesConnectable: M,
      nodesFocusable: b,
      hooks: P
    } = Ue(), I = G(null);
    an($h, I), an(au, e.id);
    const R = Tt(is), A = Wn(), V = Nh(), { node: T, parentNode: J } = Ch(e.id), { emit: _, on: N } = cS(T, s), S = De(() => typeof T.draggable > "u" ? $.value : T.draggable), D = De(() => typeof T.selectable > "u" ? m.value : T.selectable), L = De(() => typeof T.connectable > "u" ? M.value : T.connectable), q = De(() => typeof T.focusable > "u" ? b.value : T.focusable), te = W(
      () => D.value || S.value || P.value.nodeClick.hasListeners() || P.value.nodeDoubleClick.hasListeners() || P.value.nodeMouseEnter.hasListeners() || P.value.nodeMouseMove.hasListeners() || P.value.nodeMouseLeave.hasListeners()
    ), ee = De(() => !!T.dimensions.width && !!T.dimensions.height), ue = W(() => {
      const O = T.type || "default", z = R?.[`node-${O}`];
      if (z)
        return z;
      let K = T.template || d.value[O];
      if (typeof K == "string" && A) {
        const pe = Object.keys(A.appContext.components);
        pe && pe.includes(O) && (K = op(O, !1));
      }
      return K && typeof K != "string" ? K : (s.error(new st(ot.NODE_TYPE_MISSING, K)), !1);
    }), Z = Eh({
      id: e.id,
      el: I,
      disabled: () => !S.value,
      selectable: D,
      dragHandle: () => T.dragHandle,
      onStart(O) {
        _.dragStart(O);
      },
      onDrag(O) {
        _.drag(O);
      },
      onStop(O) {
        _.dragStop(O);
      },
      onClick(O) {
        U(O);
      }
    }), ie = W(() => T.class instanceof Function ? T.class(T) : T.class), ne = W(() => {
      const O = (T.style instanceof Function ? T.style(T) : T.style) || {}, z = T.width instanceof Function ? T.width(T) : T.width, K = T.height instanceof Function ? T.height(T) : T.height;
      return !O.width && z && (O.width = typeof z == "string" ? z : `${z}px`), !O.height && K && (O.height = typeof K == "string" ? K : `${K}px`), O;
    }), Q = De(() => Number(T.zIndex ?? ne.value.zIndex ?? 0));
    return u((O) => {
      (O.includes(e.id) || !O.length) && F();
    }), je(() => {
      Ne(
        () => T.hidden,
        (O = !1, z, K) => {
          !O && I.value && (e.resizeObserver.observe(I.value), K(() => {
            I.value && e.resizeObserver.unobserve(I.value);
          }));
        },
        { immediate: !0, flush: "post" }
      );
    }), Ne([() => T.type, () => T.sourcePosition, () => T.targetPosition], () => {
      ze(() => {
        c([{ id: e.id, nodeElement: I.value, forceUpdate: !0 }]);
      });
    }), Ne(
      [
        () => T.position.x,
        () => T.position.y,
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
        Q,
        () => T.selected,
        () => T.dimensions.height,
        () => T.dimensions.width,
        () => {
          var O;
          return (O = J.value) == null ? void 0 : O.dimensions.height;
        },
        () => {
          var O;
          return (O = J.value) == null ? void 0 : O.dimensions.width;
        }
      ],
      ([O, z, K, pe, $e, Ie]) => {
        const ke = {
          x: O,
          y: z,
          z: Ie + (h.value && T.selected ? 1e3 : 0)
        };
        typeof K < "u" && typeof pe < "u" ? T.computedPosition = Fx({ x: K, y: pe, z: $e }, ke) : T.computedPosition = ke;
      },
      { flush: "post", immediate: !0 }
    ), Ne([() => T.extent, f], ([O, z], [K, pe]) => {
      (O !== K || z !== pe) && X();
    }), T.extent === "parent" || typeof T.extent == "object" && "range" in T.extent && T.extent.range === "parent" ? nl(() => ee).toBe(!0).then(X) : X(), () => T.hidden ? null : We(
      "div",
      {
        ref: I,
        "data-id": T.id,
        class: [
          "vue-flow__node",
          `vue-flow__node-${ue.value === !1 ? "default" : T.type || "default"}`,
          {
            [n.value]: S.value,
            dragging: Z?.value,
            draggable: S.value,
            selected: T.selected,
            selectable: D.value,
            parent: T.isParent
          },
          ie.value
        ],
        style: {
          visibility: ee.value ? "visible" : "hidden",
          zIndex: T.computedPosition.z ?? Q.value,
          transform: `translate(${T.computedPosition.x}px,${T.computedPosition.y}px)`,
          pointerEvents: te.value ? "all" : "none",
          ...ne.value
        },
        tabIndex: q.value ? 0 : void 0,
        role: q.value ? "group" : void 0,
        "aria-describedby": y.value ? void 0 : `${ah}-${t}`,
        "aria-label": T.ariaLabel,
        "aria-roledescription": "node",
        ...T.domAttributes,
        onMouseenter: ae,
        onMousemove: ye,
        onMouseleave: Te,
        onContextmenu: be,
        onClick: U,
        onDblclick: xe,
        onKeydown: H
      },
      [
        We(ue.value === !1 ? d.value.default : ue.value, {
          id: T.id,
          type: T.type,
          data: T.data,
          events: { ...T.events, ...N },
          selected: T.selected,
          resizing: T.resizing,
          dragging: Z.value,
          connectable: L.value,
          position: T.computedPosition,
          dimensions: T.dimensions,
          isValidTargetPos: T.isValidTargetPos,
          isValidSourcePos: T.isValidSourcePos,
          parent: T.parentNode,
          parentNodeId: T.parentNode,
          zIndex: T.computedPosition.z ?? Q.value,
          targetPosition: T.targetPosition,
          sourcePosition: T.sourcePosition,
          label: T.label,
          dragHandle: T.dragHandle,
          onUpdateNodeInternals: F
        })
      ]
    );
    function X() {
      const O = T.computedPosition, { computedPosition: z, position: K } = ru(
        T,
        g.value ? os(O, E.value) : O,
        s.error,
        f.value,
        J.value
      );
      (T.computedPosition.x !== z.x || T.computedPosition.y !== z.y) && (T.computedPosition = { ...T.computedPosition, ...z }), (T.position.x !== K.x || T.position.y !== K.y) && (T.position = K);
    }
    function F() {
      I.value && c([{ id: e.id, nodeElement: I.value, forceUpdate: !0 }]);
    }
    function ae(O) {
      Z?.value || _.mouseEnter({ event: O, node: T });
    }
    function ye(O) {
      Z?.value || _.mouseMove({ event: O, node: T });
    }
    function Te(O) {
      Z?.value || _.mouseLeave({ event: O, node: T });
    }
    function be(O) {
      return _.contextMenu({ event: O, node: T });
    }
    function xe(O) {
      return _.doubleClick({ event: O, node: T });
    }
    function U(O) {
      D.value && (!i.value || !S.value || x.value > 0) && hl(
        T,
        r.value,
        l,
        a,
        o,
        !1,
        I.value
      ), _.click({ event: O, node: T });
    }
    function H(O) {
      if (!(dl(O) || y.value))
        if (uh.includes(O.key) && D.value) {
          const z = O.key === "Escape";
          hl(
            T,
            r.value,
            l,
            a,
            o,
            z,
            I.value
          );
        } else S.value && T.selected && oo[O.key] && (O.preventDefault(), k.value = `Moved selected node ${O.key.replace("Arrow", "").toLowerCase()}. New position, x: ${~~T.position.x}, y: ${~~T.position.y}`, V(
          {
            x: oo[O.key].x,
            y: oo[O.key].y
          },
          O.shiftKey
        ));
    }
  }
}), IC = NC, MC = {
  height: "0",
  width: "0"
}, TC = {
  name: "EdgeLabelRenderer",
  compatConfig: { MODE: 3 }
}, Ys = /* @__PURE__ */ Ce({
  ...TC,
  setup(e) {
    const { viewportRef: t } = Ue(), n = De(() => {
      var i;
      return (i = t.value) == null ? void 0 : i.getElementsByClassName("vue-flow__edge-labels")[0];
    });
    return (i, o) => (w(), C("svg", null, [
      (w(), C("foreignObject", MC, [
        (w(), ce(dw, {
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
    }), (s, a) => (w(), C("div", AC, [
      r.value ? (w(!0), C(de, { key: 0 }, Me(p(t), (l, c, u, d) => {
        const f = [l.id];
        if (d && d.key === l.id && hw(d, f))
          return d;
        const h = (w(), ce(p(IC), {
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
    if (_h()) {
      const t = document.querySelector(".vue-flow__pane");
      t && window.getComputedStyle(t).zIndex !== "1" && e.error(new st(ot.MISSING_STYLES));
    }
  });
}
const LC = /* @__PURE__ */ v("div", { class: "vue-flow__edge-labels" }, null, -1), BC = {
  name: "VueFlow",
  compatConfig: { MODE: 3 }
}, Rh = /* @__PURE__ */ Ce({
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
    const i = e, o = np(), r = Ls(i, "modelValue", n), s = Ls(i, "nodes", n), a = Ls(i, "edges", n), l = Ue(i), c = hS({ modelValue: r, nodes: s, edges: a }, i, l);
    return gS(n, l.hooks), pC(), PC(), an(is, o), fw(c), t(l), (u, d) => (w(), C("div", {
      ref: p(l).vueFlowRef,
      class: "vue-flow"
    }, [
      B(aC, null, {
        default: le(() => [
          B(CC),
          LC,
          B(DC),
          Ye(u.$slots, "zoom-pane")
        ]),
        _: 3
      }),
      Ye(u.$slots, "default"),
      B(fC)
    ], 512));
  }
}), VC = {
  name: "Panel",
  compatConfig: { MODE: 3 }
}, Dh = /* @__PURE__ */ Ce({
  ...VC,
  props: {
    position: {}
  },
  setup(e) {
    const t = e, { userSelectionActive: n } = Ue(), i = W(() => `${t.position}`.split("-"));
    return (o, r) => (w(), C("div", {
      class: _e(["vue-flow__panel", i.value]),
      style: Ge({ pointerEvents: p(n) ? "none" : "all" })
    }, [
      Ye(o.$slots, "default")
    ], 6));
  }
}), ii = 268, yi = 96, gl = 64, Ao = 6, ml = 8, Xs = ml * 2, FC = 4, Ph = 28, Tr = 304;
function Lh(e, t = !1) {
  const o = (e.length > 1 || (e[0]?.id ?? "") !== "" ? Math.max(e.length, 1) : 1) + (t ? 1 : 0), r = Math.max(
    1,
    Math.floor((Tr - Xs + Ao) / (gl + Ao))
  ), s = Math.min(o, FC, r), a = Math.ceil(o / s), l = o <= 2 ? ii : Xs + s * gl + (s - 1) * Ao, c = Math.min(Tr, Math.max(ii, l)), u = Math.floor((c - Xs - (s - 1) * Ao) / s);
  return {
    width: c,
    height: yi + Math.max(0, a - 1) * Ph,
    columns: s,
    rows: a,
    cellWidth: u
  };
}
function ri(e) {
  return e === "combine";
}
function uu(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function zC(e) {
  return uu(e).mode === "first_wins" ? "first_wins" : "wait_all";
}
function HC(e, t) {
  return zC(t);
}
function UC(e) {
  return uu(e).output_mode === "array" ? "array" : "object";
}
function qC(e, t, n) {
  return { kind: "combine", config: { ...uu(e), mode: t, output_mode: n } };
}
function WC(e, t) {
  const n = e.nodes[t];
  if (!n || !ri(n.kind)) return null;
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
function Bh(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
const GC = 8;
function YC(e, t) {
  const n = Bh(t), i = Number(n.batch_size), o = Number.isFinite(i) && i > 0 ? i : GC, r = n.continue_on_error === !0;
  return { sourceKey: String(n.source_array_key || ""), batchSize: o, continueOnError: r };
}
function XC(e, t) {
  return { kind: "for_each", config: {
    ...Bh(e),
    source_array_key: t.sourceKey.trim(),
    batch_size: Math.max(1, Math.round(t.batchSize) || 1),
    continue_on_error: t.continueOnError
  } };
}
function cu(e, t) {
  if (t === "start") return "ok";
  const n = (e || "").toLowerCase();
  return n === "failed" || n === "error" ? "err" : n === "false" || n === "no" ? "false" : n === "reject" || n === "rejected" || n === "declined" || n === "timeout" || n === "timed_out" ? "reject" : n === "true" || n === "yes" || n === "approve" || n === "approved" || n === "result" || n === "done" || n === "out" || n === "" ? "ok" : "default";
}
function KC(e) {
  return e === "start" ? "Input Contract" : e === "finish" ? "Success Output" : e === "error" ? "Error Output" : null;
}
function yl(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function Ks(e, t) {
  const n = yl(e), i = yl(n.properties), o = Object.keys(i);
  if (!o.length) return t;
  const r = o.slice(0, 4).join(", ");
  return o.length > 4 ? `{ ${r}, +${o.length - 4} }` : `{ ${r} }`;
}
function ad(e) {
  const t = e.trim();
  return t ? (t.includes(":") ? t.slice(t.lastIndexOf(":") + 1) : t).replace(/[_-]+/g, " ").replace(/\b\w/g, (i) => i.toUpperCase()) : "";
}
function ld(e) {
  if (typeof e == "string") {
    const t = e.trim().split(`
`)[0]?.trim() || "";
    return t.length > 36 ? `${t.slice(0, 35)}…` : t;
  }
  return typeof e == "number" || typeof e == "boolean" ? String(e) : Array.isArray(e) ? `${e.length} item${e.length === 1 ? "" : "s"}` : "";
}
function ZC(e, t = !1) {
  const n = yl(e.config);
  if (e.kind === "start")
    return Ks(n.input_schema ?? e.input_schema, "No input fields");
  if (e.kind === "finish")
    return Ks(n.output_schema ?? e.output_schema, "Pass-through output");
  if (e.kind === "error")
    return Ks(n.error_schema ?? e.error_schema, "{ code, message }");
  if (e.kind === "branch") {
    const i = typeof n.predicate == "string" ? n.predicate.trim() : typeof n.expression == "string" ? n.expression.trim() : "";
    return i ? `IF ${i}` : "Configure condition";
  }
  if (e.kind === "cycle") {
    const i = typeof n.predicate == "string" ? n.predicate.trim() : "";
    return i ? `WHILE ${i}` : "Loop while condition holds";
  }
  if (Ho(e.kind)) {
    const i = typeof n.items == "string" ? n.items.trim() : "";
    return i ? `EACH ${i}` : "Iterate over items";
  }
  if (ri(e.kind))
    return n.mode === "first_wins" ? "First path wins" : "Wait for all paths";
  if (t) {
    const i = e.child_interface, o = i?.input_schema ?? e.input_schema, r = i?.output_schema ?? e.output_schema;
    return o != null || r != null ? `${rc(o)} → ${rc(r)}` : void 0;
  }
  if (e.kind === "block") {
    const i = [];
    if (typeof n.agent_id == "string" && n.agent_id.trim() ? i.push(ad(n.agent_id)) : typeof n.name == "string" && n.name.trim() && i.push(n.name.trim()), typeof n.model == "string" && n.model.trim()) {
      const r = n.model.trim().replace(/^class:/, "");
      i.push(r);
    }
    if (Array.isArray(n.tools) && n.tools.length && i.push(`${n.tools.length} tool${n.tools.length === 1 ? "" : "s"}`), i.length) return i.join(" · ");
    if (e.ref === "kickside.inbox:block.review") {
      const r = [];
      return typeof n.assignee == "string" && n.assignee.trim() ? r.push(ad(n.assignee)) : r.push("Flow runner"), typeof n.priority == "string" && n.priority.trim() && r.push(n.priority.trim()), typeof n.timeout == "string" && n.timeout.trim() && r.push(`SLA ${n.timeout.trim()}`), r.join(" · ");
    }
    for (const r of ["code", "script", "expression", "query", "prompt", "instructions"]) {
      const s = n[r];
      if (typeof s == "string" && s.trim())
        return ld(s);
    }
    const o = [];
    for (const [r, s] of Object.entries(n)) {
      if (s == null || s === "" || typeof s == "object") continue;
      const a = ld(s);
      if (a && (o.push(`${r}: ${a}`), o.length >= 2))
        break;
    }
    if (o.length) return o.join(" · ");
  }
}
const du = Symbol("wf-canvas-port-interaction"), JC = ["title", "aria-label"], QC = ["title"], e2 = { class: "wfn-main" }, t2 = { class: "wfn-well" }, n2 = {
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
}, h2 = ["data-port-id", "onPointerdown", "onClick"], v2 = ["title"], Vh = /* @__PURE__ */ Ce({
  __name: "WorkflowNode",
  props: {
    id: {},
    data: {},
    selected: { type: Boolean }
  },
  setup(e) {
    const t = e, n = Tt(du, null), i = W(() => t.id || t.data.id || ""), o = W(() => t.data.outPorts.length > 1 || (t.data.outPorts[0]?.id ?? "") !== ""), r = W(() => t.data.boundaryRole), s = W(() => t.data.direction || "TB"), a = W(() => r.value !== "start"), l = W(() => r.value !== "finish" && r.value !== "error"), c = W(() => a.value && s.value === "TB" && r.value !== "error"), u = W(() => a.value && (s.value === "LR" || r.value === "error")), d = W(() => KC(r.value) || t.data.kindLabel), f = W(() => t.data.summary || t.data.sub || ""), h = W(() => new Set(t.data.wiredPorts || [])), y = W(() => {
      if (!l.value) return [];
      const A = s.value === "LR" && !o.value ? Ee.Right : Ee.Bottom, V = [];
      if (o.value)
        for (const T of t.data.outPorts)
          V.push({
            handleId: T.id,
            portKey: T.id,
            label: T.label || T.id,
            tone: cu(T.id, r.value),
            wired: h.value.has(T.id),
            isFailed: !1,
            position: Ee.Bottom
          });
      else {
        const T = s.value === "LR" ? "out-right" : "out-bottom";
        V.push({
          handleId: T,
          portKey: "",
          label: r.value === "start" ? "Start" : "Result",
          tone: (r.value === "start", "ok"),
          wired: h.value.has("") || h.value.has("out") || h.value.has(T),
          isFailed: !1,
          position: A
        });
      }
      return t.data.failedPort && V.push({
        handleId: "failed",
        portKey: "failed",
        label: "Failed",
        tone: "err",
        wired: t.data.failedWired,
        isFailed: !0,
        position: Ee.Bottom
      }), V;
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
    }, g = W(() => Lh(t.data.outPorts, t.data.failedPort)), E = W(() => ({
      width: `${g.value.width}px`,
      minHeight: `${l.value ? g.value.height : 74}px`,
      "--wfn-port-columns": String(Math.min(y.value.length || 1, g.value.columns || 1)),
      "--wfn-port-rows": String(g.value.rows),
      "--wfn-port-cell-width": `${g.value.cellWidth}px`,
      "--wfn-port-row-height": `${Ph}px`,
      "--wfn-port-left": `${ml}px`,
      "--wfn-port-right": `${ml}px`,
      "--wfn-port-gap": `${Ao}px`,
      "--wfn-port-min-width": `${gl}px`
    })), x = W(() => {
      const A = t.data.runStatus;
      return A === "completed" ? { tone: "ok", label: t.data.runDurationLabel ? `✓ ${t.data.runDurationLabel}` : "✓ Done" } : A === "awaiting" ? { tone: "wait", label: t.data.awaitingLabel || "Waiting for review" } : A === "running" ? { tone: "wait", label: "Running" } : A === "failed" ? { tone: "fail", label: "✕ Failed" } : null;
    });
    let $ = null;
    function m(A, V) {
      A.button === 0 && ($ = { x: A.clientX, y: A.clientY, portId: V });
    }
    function M(A, V) {
      if (A.stopPropagation(), $ && $.portId === V) {
        const _ = Math.hypot(A.clientX - $.x, A.clientY - $.y);
        if ($ = null, _ > 6) return;
      } else
        $ = null;
      const T = A.currentTarget;
      if (!T || !n || !i.value) return;
      const J = T.getBoundingClientRect();
      n.onPortClick(i.value, V, {
        left: J.left,
        top: J.top,
        right: J.right,
        bottom: J.bottom,
        width: J.width,
        height: J.height
      });
    }
    function b(A) {
      return !n || !i.value ? !1 : n.activePortKey.value === `${i.value}:${A}`;
    }
    function P() {
      n && i.value && n.onNodeHover(i.value);
    }
    function I() {
      n && n.hoveredNodeId.value === i.value && n.onNodeHover(null);
    }
    function R() {
      t.data.answerRoute && n?.onOpenAnswerRoute?.(t.data.answerRoute);
    }
    return (A, V) => (w(), C("div", {
      class: _e(["wfn", [
        `wfn--${e.data.kind}`,
        p(lp)(e.data.hueVar),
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
      onMouseleave: I
    }, [
      e.data.issue ? (w(), C("span", {
        key: 0,
        class: "wfn-issue",
        title: e.data.issue,
        "aria-hidden": "true"
      }, [
        B(p(se), { icon: "tabler:alert-triangle" })
      ], 8, QC)) : Y("", !0),
      c.value ? (w(), ce(p(Bn), {
        key: 1,
        id: "in-top",
        type: "target",
        position: p(Ee).Top,
        class: "wfn-port wfn-port--in",
        "aria-label": "Connect into step",
        title: "Connect into step"
      }, null, 8, ["position"])) : Y("", !0),
      u.value ? (w(), ce(p(Bn), {
        key: 2,
        id: "in-left",
        type: "target",
        position: p(Ee).Left,
        class: "wfn-port wfn-port--in wfn-port--in-left",
        "aria-label": "Connect into step",
        title: "Connect into step"
      }, null, 8, ["position"])) : Y("", !0),
      V[4] || (V[4] = v("span", {
        class: "wfn-ring",
        "aria-hidden": "true"
      }, null, -1)),
      v("div", e2, [
        v("div", t2, [
          B(p(se), {
            icon: e.data.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          e.data.runStatus === "completed" ? (w(), C("span", n2, [
            B(p(se), { icon: "tabler:check" })
          ])) : e.data.runStatus === "failed" ? (w(), C("span", o2, [
            B(p(se), { icon: "tabler:x" })
          ])) : Y("", !0)
        ]),
        v("div", i2, [
          v("div", r2, [
            v("span", s2, j(d.value), 1),
            v("span", a2, [
              x.value ? (w(), C("span", {
                key: 0,
                class: _e(["wfn-inline-run", [`wfn-inline-run--${x.value.tone}`, e.data.runStatus === "awaiting" && "wfn-await"]])
              }, [
                e.data.runStatus === "awaiting" ? (w(), C("span", l2)) : Y("", !0),
                v("span", null, j(x.value.label), 1)
              ], 2)) : Y("", !0),
              e.data.pinnedOutput ? (w(), C("span", u2, [
                B(p(se), {
                  icon: "tabler:pin-filled",
                  "aria-hidden": "true"
                }),
                V[0] || (V[0] = v("span", null, "Pinned", -1))
              ])) : Y("", !0),
              v("span", c2, [
                B(p(se), { icon: "tabler:grip-vertical" })
              ])
            ])
          ]),
          v("div", d2, j(e.data.title), 1),
          f.value ? (w(), C("div", {
            key: 0,
            class: "wfn-sub",
            title: f.value
          }, j(f.value), 9, f2)) : Y("", !0),
          e.data.runStatus === "awaiting" && e.data.answerRoute ? (w(), C("button", {
            key: 1,
            type: "button",
            class: "wfn-await-action",
            onClick: Re(R, ["stop"])
          }, [
            B(p(se), {
              icon: "tabler:inbox",
              "aria-hidden": "true"
            }),
            V[1] || (V[1] = v("span", null, "Answer in Inbox", -1)),
            B(p(se), {
              icon: "tabler:arrow-up-right",
              "aria-hidden": "true"
            })
          ])) : Y("", !0)
        ])
      ]),
      l.value && y.value.length ? (w(), C("div", p2, [
        (w(!0), C(de, null, Me(y.value, (T) => (w(), C("div", {
          key: T.handleId,
          class: _e(["wfn-port-pill", [
            `wfn-port-pill--${T.tone}`,
            T.isFailed && !T.wired && "is-unwired",
            b(T.portKey) && "is-active"
          ]]),
          "data-port-id": T.portKey,
          onPointerdown: (J) => m(J, T.portKey),
          onClick: (J) => M(J, T.portKey)
        }, [
          B(p(Bn), {
            id: T.handleId,
            type: "source",
            position: T.position,
            class: _e(["wfn-port wfn-port--pill-handle", [`wfn-port--${T.handleId}`, T.isFailed && "wfn-port--failed"]]),
            style: k,
            "aria-label": `Connect from ${T.label}`,
            title: `Connect from ${T.label}`
          }, null, 8, ["id", "position", "class", "aria-label", "title"]),
          V[2] || (V[2] = v("span", {
            class: "wfn-port-dot",
            "aria-hidden": "true"
          }, null, -1)),
          v("span", {
            class: "wfn-port-text",
            title: T.label
          }, j(T.label), 9, v2),
          V[3] || (V[3] = v("span", {
            class: "wfn-port-socket",
            "aria-hidden": "true"
          }, null, -1))
        ], 42, h2))), 128))
      ])) : Y("", !0)
    ], 46, JC));
  }
});
var wl = "http://www.w3.org/1999/xhtml";
const ud = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: wl,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};
function Fh(e) {
  var t = e += "", n = t.indexOf(":");
  return n >= 0 && (t = e.slice(0, n)) !== "xmlns" && (e = e.slice(n + 1)), ud.hasOwnProperty(t) ? { space: ud[t], local: e } : e;
}
function g2(e) {
  return function() {
    var t = this.ownerDocument, n = this.namespaceURI;
    return n === wl && t.documentElement.namespaceURI === wl ? t.createElement(e) : t.createElementNS(n, e);
  };
}
function m2(e) {
  return function() {
    return this.ownerDocument.createElementNS(e.space, e.local);
  };
}
function zh(e) {
  var t = Fh(e);
  return (t.local ? m2 : g2)(t);
}
function y2() {
}
function Hh(e) {
  return e == null ? y2 : function() {
    return this.querySelector(e);
  };
}
function w2(e) {
  typeof e != "function" && (e = Hh(e));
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
function Uh(e) {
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
  return this.select(e == null ? N2 : C2(typeof e == "function" ? e : Uh(e)));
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
  return this.selectAll(e == null ? T2 : O2(typeof e == "function" ? e : Uh(e)));
}
function R2(e) {
  typeof e != "function" && (e = x2(e));
  for (var t = this._groups, n = t.length, i = new Array(n), o = 0; o < n; ++o)
    for (var r = t[o], s = r.length, a = i[o] = [], l, c = 0; c < s; ++c)
      (l = r[c]) && e.call(l, l.__data__, c, r) && a.push(l);
  return new St(i, this._parents);
}
function qh(e) {
  return new Array(e.length);
}
function D2() {
  return new St(this._enter || this._groups.map(qh), this._parents);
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
    var u = i[c], d = o[c], f = d.length, h = z2(e.call(u, u && u.__data__, c, i)), y = h.length, k = a[c] = new Array(y), g = s[c] = new Array(y), E = l[c] = new Array(f);
    n(u, d, k, g, E, h, t);
    for (var x = 0, $ = 0, m, M; x < y; ++x)
      if (m = k[x]) {
        for (x >= $ && ($ = x + 1); !(M = g[$]) && ++$ < y; ) ;
        m._next = M || null;
      }
  }
  return s = new St(s, i), s._enter = a, s._exit = l, s;
}
function z2(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function H2() {
  return new St(this._exit || this._groups.map(qh), this._parents);
}
function U2(e, t, n) {
  var i = this.enter(), o = this, r = this.exit();
  return typeof e == "function" ? (i = e(i), i && (i = i.selection())) : i = i.append(e + ""), t != null && (o = t(o), o && (o = o.selection())), n == null ? r.remove() : n(r), i && o ? i.merge(o).order() : o;
}
function q2(e) {
  for (var t = e.selection ? e.selection() : e, n = this._groups, i = t._groups, o = n.length, r = i.length, s = Math.min(o, r), a = new Array(o), l = 0; l < s; ++l)
    for (var c = n[l], u = i[l], d = c.length, f = a[l] = new Array(d), h, y = 0; y < d; ++y)
      (h = c[y] || u[y]) && (f[y] = h);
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
  var n = Fh(e);
  if (arguments.length < 2) {
    var i = this.node();
    return n.local ? i.getAttributeNS(n.space, n.local) : i.getAttribute(n);
  }
  return this.each((t == null ? n.local ? tN : eN : typeof t == "function" ? n.local ? rN : iN : n.local ? oN : nN)(n, t));
}
function Wh(e) {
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
  return e.style.getPropertyValue(t) || Wh(e).getComputedStyle(e, null).getPropertyValue(t);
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
function jh(e) {
  return e.trim().split(/^|\s+/);
}
function fu(e) {
  return e.classList || new Gh(e);
}
function Gh(e) {
  this._node = e, this._names = jh(e.getAttribute("class") || "");
}
Gh.prototype = {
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
function Yh(e, t) {
  for (var n = fu(e), i = -1, o = t.length; ++i < o; ) n.add(t[i]);
}
function Xh(e, t) {
  for (var n = fu(e), i = -1, o = t.length; ++i < o; ) n.remove(t[i]);
}
function gN(e) {
  return function() {
    Yh(this, e);
  };
}
function mN(e) {
  return function() {
    Xh(this, e);
  };
}
function yN(e, t) {
  return function() {
    (t.apply(this, arguments) ? Yh : Xh)(this, e);
  };
}
function wN(e, t) {
  var n = jh(e + "");
  if (arguments.length < 2) {
    for (var i = fu(this.node()), o = -1, r = n.length; ++o < r; ) if (!i.contains(n[o])) return !1;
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
  var t = typeof e == "function" ? e : zh(e);
  return this.select(function() {
    return this.appendChild(t.apply(this, arguments));
  });
}
function AN() {
  return null;
}
function RN(e, t) {
  var n = typeof e == "function" ? e : zh(e), i = t == null ? AN : typeof t == "function" ? t : Hh(t);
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
function Kh(e, t, n) {
  var i = Wh(e), o = i.CustomEvent;
  typeof o == "function" ? o = new o(t, n) : (o = i.document.createEvent("Event"), n ? (o.initEvent(t, n.bubbles, n.cancelable), o.detail = n.detail) : o.initEvent(t, !1, !1)), e.dispatchEvent(o);
}
function jN(e, t) {
  return function() {
    return Kh(this, e, t);
  };
}
function GN(e, t) {
  return function() {
    return Kh(this, e, t.apply(this, arguments));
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
function si(e) {
  return typeof e == "string" ? new St([[document.querySelector(e)]], [document.documentElement]) : new St([[e]], KN);
}
function JN(e) {
  let t;
  for (; t = e.sourceEvent; ) e = t;
  return e;
}
function cd(e, t) {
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
function Zh() {
  for (var e = 0, t = arguments.length, n = {}, i; e < t; ++e) {
    if (!(i = arguments[e] + "") || i in n || /[\s.]/.test(i)) throw new Error("illegal type: " + i);
    n[i] = [];
  }
  return new ar(n);
}
function ar(e) {
  this._ = e;
}
function eI(e, t) {
  return e.trim().split(/^|\s+/).map(function(n) {
    var i = "", o = n.indexOf(".");
    if (o >= 0 && (i = n.slice(o + 1), n = n.slice(0, o)), n && !t.hasOwnProperty(n)) throw new Error("unknown type: " + n);
    return { type: n, name: i };
  });
}
ar.prototype = Zh.prototype = {
  constructor: ar,
  on: function(e, t) {
    var n = this._, i = eI(e + "", n), o, r = -1, s = i.length;
    if (arguments.length < 2) {
      for (; ++r < s; ) if ((o = (e = i[r]).type) && (o = tI(n[o], e.name))) return o;
      return;
    }
    if (t != null && typeof t != "function") throw new Error("invalid callback: " + t);
    for (; ++r < s; )
      if (o = (e = i[r]).type) n[o] = dd(n[o], e.name, t);
      else if (t == null) for (o in n) n[o] = dd(n[o], e.name, null);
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
function tI(e, t) {
  for (var n = 0, i = e.length, o; n < i; ++n)
    if ((o = e[n]).name === t)
      return o.value;
}
function dd(e, t, n) {
  for (var i = 0, o = e.length; i < o; ++i)
    if (e[i].name === t) {
      e[i] = QN, e = e.slice(0, i).concat(e.slice(i + 1));
      break;
    }
  return n != null && e.push({ name: t, value: n }), e;
}
const nI = { passive: !1 }, ai = { capture: !0, passive: !1 };
function Zs(e) {
  e.stopImmediatePropagation();
}
function io(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function oI(e) {
  var t = e.document.documentElement, n = si(e).on("dragstart.drag", io, ai);
  "onselectstart" in t ? n.on("selectstart.drag", io, ai) : (t.__noselect = t.style.MozUserSelect, t.style.MozUserSelect = "none");
}
function iI(e, t) {
  var n = e.document.documentElement, i = si(e).on("dragstart.drag", null);
  t && (i.on("click.drag", io, ai), setTimeout(function() {
    i.on("click.drag", null);
  }, 0)), "onselectstart" in n ? i.on("selectstart.drag", null) : (n.style.MozUserSelect = n.__noselect, delete n.__noselect);
}
const Ui = (e) => () => e;
function bl(e, {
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
bl.prototype.on = function() {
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
  var e = rI, t = sI, n = aI, i = lI, o = {}, r = Zh("start", "drag", "end"), s = 0, a, l, c, u, d = 0;
  function f(m) {
    m.on("mousedown.drag", h).filter(i).on("touchstart.drag", g).on("touchmove.drag", E, nI).on("touchend.drag touchcancel.drag", x).style("touch-action", "none").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  function h(m, M) {
    if (!(u || !e.call(this, m, M))) {
      var b = $(this, t.call(this, m, M), m, M, "mouse");
      b && (si(m.view).on("mousemove.drag", y, ai).on("mouseup.drag", k, ai), oI(m.view), Zs(m), c = !1, a = m.clientX, l = m.clientY, b("start", m));
    }
  }
  function y(m) {
    if (io(m), !c) {
      var M = m.clientX - a, b = m.clientY - l;
      c = M * M + b * b > d;
    }
    o.mouse("drag", m);
  }
  function k(m) {
    si(m.view).on("mousemove.drag mouseup.drag", null), iI(m.view, c), io(m), o.mouse("end", m);
  }
  function g(m, M) {
    if (e.call(this, m, M)) {
      var b = m.changedTouches, P = t.call(this, m, M), I = b.length, R, A;
      for (R = 0; R < I; ++R)
        (A = $(this, P, m, M, b[R].identifier, b[R])) && (Zs(m), A("start", m, b[R]));
    }
  }
  function E(m) {
    var M = m.changedTouches, b = M.length, P, I;
    for (P = 0; P < b; ++P)
      (I = o[M[P].identifier]) && (io(m), I("drag", m, M[P]));
  }
  function x(m) {
    var M = m.changedTouches, b = M.length, P, I;
    for (u && clearTimeout(u), u = setTimeout(function() {
      u = null;
    }, 500), P = 0; P < b; ++P)
      (I = o[M[P].identifier]) && (Zs(m), I("end", m, M[P]));
  }
  function $(m, M, b, P, I, R) {
    var A = r.copy(), V = cd(R || b, M), T, J, _;
    if ((_ = n.call(m, new bl("beforestart", {
      sourceEvent: b,
      target: f,
      identifier: I,
      active: s,
      x: V[0],
      y: V[1],
      dx: 0,
      dy: 0,
      dispatch: A
    }), P)) != null)
      return T = _.x - V[0] || 0, J = _.y - V[1] || 0, function N(S, D, L) {
        var q = V, te;
        switch (S) {
          case "start":
            o[I] = N, te = s++;
            break;
          case "end":
            delete o[I], --s;
          case "drag":
            V = cd(L || D, M), te = s;
            break;
        }
        A.call(
          S,
          m,
          new bl(S, {
            sourceEvent: D,
            subject: _,
            target: f,
            identifier: I,
            active: te,
            x: V[0] + T,
            y: V[1] + J,
            dx: V[0] - q[0],
            dy: V[1] - q[1],
            dispatch: A
          }),
          P
        );
      };
  }
  return f.filter = function(m) {
    return arguments.length ? (e = typeof m == "function" ? m : Ui(!!m), f) : e;
  }, f.container = function(m) {
    return arguments.length ? (t = typeof m == "function" ? m : Ui(m), f) : t;
  }, f.subject = function(m) {
    return arguments.length ? (n = typeof m == "function" ? m : Ui(m), f) : n;
  }, f.touchable = function(m) {
    return arguments.length ? (i = typeof m == "function" ? m : Ui(!!m), f) : i;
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
}, fd = /* @__PURE__ */ Ce({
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
    }, { findNode: r, emits: s, viewport: a, noDragClassName: l } = Ue(), c = xh(), u = G();
    let d = o, f = i;
    const h = De(() => n.position ?? dI[n.variant]), y = W(() => h.value.split("-")), k = De(() => n.color ? { [fI[n.variant]]: n.color } : {}), g = De(() => n.variant === Un.Handle), E = W(() => g.value && n.autoScale ? `${Math.max(1 / a.value.zoom, 1)}` : void 0);
    return ip((x) => {
      if (!u.value || !n.nodeId)
        return;
      const $ = si(u.value), m = h.value.includes("right") || h.value.includes("left"), M = h.value.includes("bottom") || h.value.includes("top"), b = h.value.includes("left"), P = h.value.includes("top"), I = uI().on("start", (R) => {
        const A = r(n.nodeId), { xSnapped: V, ySnapped: T } = c(R);
        f = {
          width: A?.dimensions.width ?? 0,
          height: A?.dimensions.height ?? 0,
          x: A?.position.x ?? 0,
          y: A?.position.y ?? 0
        }, d = {
          ...f,
          pointerX: V,
          pointerY: T,
          aspectRatio: f.width / f.height
        }, t("resizeStart", { event: R, params: f });
      }).on("drag", (R) => {
        var A;
        const { xSnapped: V, ySnapped: T } = c(R), J = r(n.nodeId);
        if (J) {
          const _ = [], {
            pointerX: N,
            pointerY: S,
            width: D,
            height: L,
            x: q,
            y: te,
            aspectRatio: ee
          } = d, { x: ue, y: Z, width: ie, height: ne } = f, Q = Math.floor(m ? V - N : 0), X = Math.floor(M ? T - S : 0);
          let F = un(D + (b ? -Q : Q), n.minWidth, n.maxWidth), ae = un(L + (P ? -X : X), n.minHeight, n.maxHeight);
          if (n.keepAspectRatio) {
            const H = F / ae;
            let O = ee;
            typeof n.keepAspectRatio == "number" && H !== n.keepAspectRatio && (O = n.keepAspectRatio);
            const z = m && M, K = m && !M, pe = M && !m;
            F = H <= O && z || pe ? ae * O : F, ae = H > O && z || K ? F / O : ae, F >= n.maxWidth ? (F = n.maxWidth, ae = n.maxWidth / O) : F <= n.minWidth && (F = n.minWidth, ae = n.minWidth / O), ae >= n.maxHeight ? (ae = n.maxHeight, F = n.maxHeight * O) : ae <= n.minHeight && (ae = n.minHeight, F = n.minHeight * O);
          }
          const ye = F !== ie, Te = ae !== ne;
          if (b || P) {
            const H = b ? q - (F - D) : q, O = P ? te - (ae - L) : te, z = H !== ue && ye, K = O !== Z && Te;
            if (z || K) {
              const pe = {
                id: J.id,
                type: "position",
                from: J.position,
                position: {
                  x: z ? H : ue,
                  y: K ? O : Z
                }
              };
              _.push(pe), f.x = pe.position.x, f.y = pe.position.y;
            }
          }
          if (n.nodeId && (ye || Te)) {
            const H = {
              id: n.nodeId,
              type: "dimensions",
              updateStyle: !0,
              resizing: !0,
              dimensions: {
                width: F,
                height: ae
              }
            };
            _.push(H), f.width = F, f.height = ae;
          }
          if (_.length === 0)
            return;
          const be = cI({
            width: f.width,
            prevWidth: ie,
            height: f.height,
            prevHeight: ne,
            invertX: b,
            invertY: P
          }), xe = { ...f, direction: be };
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
      $.call(I), x(() => {
        $.on(".drag", null);
      });
    }), (x, $) => (w(), C("div", {
      ref_key: "resizeControlRef",
      ref: u,
      class: _e(["vue-flow__resize-control", [...y.value, x.variant, p(l)]]),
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
}, Jh = /* @__PURE__ */ Ce({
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
    const n = e, { findNode: i, emits: o } = Ue(), r = ["top-left", "top-right", "bottom-left", "bottom-right"], s = ["top", "right", "bottom", "left"], a = Tt(au, null), l = De(() => typeof n.nodeId == "string" ? n.nodeId : a), c = W(() => i(l.value));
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
      ([u, d, f, h, y]) => {
        const k = c.value;
        if (k && y) {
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
    ), (u, d) => u.isVisible ? (w(), C(de, { key: 0 }, [
      (w(), C(de, null, Me(s, (f) => B(fd, {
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
      (w(), C(de, null, Me(r, (f) => B(fd, {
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
}), pu = [
  { key: "amber", hue: "var(--wf-amber)" },
  { key: "teal", hue: "var(--wf-teal)" },
  { key: "blue", hue: "var(--wf-blue)" },
  { key: "violet", hue: "var(--wf-violet)" },
  { key: "rose", hue: "var(--wf-rose)" },
  { key: "slate", hue: "var(--wf-muted)" }
];
function vI(e) {
  return pu.find((t) => t.key === e)?.hue || "var(--wf-amber)";
}
function hu(e) {
  return `wf-note--${pu.find((n) => n.key === e)?.key || "amber"}`;
}
const Qh = 200, ev = 120, tv = "wfPersistNoteSize";
function nv(e, t) {
  const n = W(() => vI(t().color)), i = Tt(tv, null);
  function o(r) {
    const s = r.params;
    i?.(e, s.x, s.y, s.width, s.height);
  }
  return { hue: n, onResizeEnd: o };
}
const gI = ["source"], mI = {
  key: 1,
  class: "wf-note-empty"
}, ov = /* @__PURE__ */ Ce({
  __name: "NoteNode",
  props: {
    id: {},
    data: {},
    selected: { type: Boolean }
  },
  setup(e) {
    const t = e, { hue: n, onResizeEnd: i } = nv(t.id, () => t.data);
    return je(() => {
      Gr("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
      });
    }), (o, r) => (w(), C(de, null, [
      B(p(Jh), {
        "min-width": p(Qh),
        "min-height": p(ev),
        "is-visible": !!e.selected,
        color: p(n),
        onResizeEnd: p(i)
      }, null, 8, ["min-width", "min-height", "is-visible", "color", "onResizeEnd"]),
      v("div", {
        class: _e(["wf-note", [e.selected && "wf-note--selected", p(hu)(e.data.color)]])
      }, [
        t.data.text ? (w(), C("wc-render-markdown", {
          key: 0,
          class: "wf-note-md",
          source: t.data.text
        }, null, 8, gI)) : (w(), C("div", mI, "Empty note — write markdown in the panel"))
      ], 2)
    ], 64));
  }
}), yI = { class: "wf-frame-title" }, iv = /* @__PURE__ */ Ce({
  __name: "FrameNode",
  props: {
    id: {},
    data: {},
    selected: { type: Boolean }
  },
  setup(e) {
    const t = e, { hue: n, onResizeEnd: i } = nv(t.id, () => t.data), o = W(() => (t.data.text || "").split(`
`)[0]?.trim() || "");
    return (r, s) => (w(), C(de, null, [
      B(p(Jh), {
        "min-width": p(Qh),
        "min-height": p(ev),
        "is-visible": !!e.selected,
        color: p(n),
        onResizeEnd: p(i)
      }, null, 8, ["min-width", "min-height", "is-visible", "color", "onResizeEnd"]),
      v("div", {
        class: _e(["wf-frame", [e.selected && "wf-frame--selected", p(hu)(e.data.color)]])
      }, [
        v("div", yI, j(o.value || "Frame"), 1)
      ], 2)
    ], 64));
  }
}), wI = { class: "wf-container-head" }, bI = { class: "wf-container-kind" }, kI = {
  key: 0,
  class: "wf-container-label"
}, rv = /* @__PURE__ */ Ce({
  __name: "ContainerNode",
  props: {
    data: {}
  },
  setup(e) {
    return (t, n) => (w(), C("div", {
      class: _e(["wf-container", `wf-container--${e.data.kind}`])
    }, [
      v("div", wI, [
        B(p(se), {
          icon: e.data.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"]),
        v("span", bI, j(e.data.kind === "cycle" ? "Loop" : "For each"), 1),
        e.data.label ? (w(), C("span", kI, j(e.data.label), 1)) : Y("", !0)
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
  return Lt(e) || t === "error" ? "err" : cu(e);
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
    const [f, h, y] = ls({
      sourceX: e,
      sourceY: t,
      sourcePosition: Ee.Bottom,
      targetX: n,
      targetY: i,
      targetPosition: Ee.Top
    });
    return { path: f, labelX: h, labelY: y, isBus: !1 };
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
  const [f, h, y] = ls({
    sourceX: t,
    sourceY: n,
    sourcePosition: i,
    targetX: o,
    targetY: r,
    targetPosition: s,
    curvature: a
  });
  return { path: f, labelX: h, labelY: y, isBus: !1 };
}
const SI = ["d"], CI = ["title"], sv = /* @__PURE__ */ Ce({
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
    const t = e, { getViewport: n } = Ue(), i = Tt(du, null), o = W(() => {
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
      const x = i?.activePortKey.value || null, $ = i?.hoveredNodeId.value || (x ? x.split(":")[0] : null), m = `${t.source}:${t.data?.sourcePort || ""}`, M = !!x && x === m, b = !!$ && (t.source === $ || t.target === $), P = t.data?.dimmed === !0 || !!x && !M || !x && !!$ && !b, I = t.data?.highlighted === !0 || M || !x && b;
      return { dimmed: P, highlighted: I };
    }), u = W(() => t.data?.tone === "err" && !c.value.dimmed), d = W(() => i?.hoveredEdgeId.value === t.id), f = W(() => !i?.readOnly.value && !l.value), h = W(() => d.value || t.selected === !0), y = W(() => _I(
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
    return (x, $) => (w(), C(de, null, [
      v("g", {
        class: _e([c.value.dimmed && "wf-edge--dim", c.value.highlighted && "wf-edge--highlight"])
      }, [
        u.value ? (w(), C("path", {
          key: 0,
          d: r.value.path,
          class: "wf-edge-halo",
          fill: "none"
        }, null, 8, SI)) : Y("", !0),
        B(p(mi), {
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
      l.value ? (w(), ce(p(Ys), { key: 0 }, {
        default: le(() => [
          v("span", {
            class: "wf-edge-run-pill",
            style: Ge({ transform: `translate(-50%, -50%) translate(${r.value.labelX}px, ${r.value.labelY}px)` })
          }, j(l.value), 5)
        ]),
        _: 1
      })) : Y("", !0),
      f.value ? (w(), ce(p(Ys), { key: 1 }, {
        default: le(() => [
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
            B(p(se), {
              icon: "tabler:plus",
              "aria-hidden": "true"
            })
          ], 38)
        ]),
        _: 1
      })) : Y("", !0),
      s.value || a.value ? (w(), ce(p(Ys), { key: 2 }, {
        default: le(() => [
          v("span", {
            class: _e(["wf-edge-completeness-badge", a.value && "is-contract-unavailable"]),
            title: a.value ? "This step’s input fields are unavailable" : `${s.value} required field${s.value === 1 ? "" : "s"} need mapping`,
            style: Ge({ transform: `translate(-50%, -50%) translate(${y.value.x}px, ${y.value.y}px)` })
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
function vu(e) {
  const t = e.type;
  return typeof t == "string" && t ? t : Array.isArray(t) && t.length && typeof t[0] == "string" ? t[0] : Et(e.properties) ? "object" : "any";
}
function av(e, t, n, i, o) {
  const r = Et(e.properties);
  if (!r) return [];
  const s = [];
  for (const [a, l] of Object.entries(r)) {
    const c = Et(l) || {}, u = n ? `${n}.${a}` : a, d = vu(c), f = d === "object" && Et(c.properties) && i + 1 < o ? av(c, t, u, i + 1, o) : [];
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
function lv(e, t = "output", n = 4) {
  const i = vo(e);
  return i ? av(i, t, "", 0, n) : [];
}
function NI(e, t = "output") {
  const n = vo(e);
  if (!n || Et(n.properties)) return null;
  const i = vu(n);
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
function wi(e) {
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
function uv(e) {
  return e.mode === "skip" ? null : e.mode === "expr" ? (e.value || "").trim() || null : (e.value ?? "") === "" ? null : II(e.value, e.type);
}
function kl(e) {
  const t = [];
  for (const n of e) {
    if (!n.key) continue;
    const i = uv(n);
    i !== null && t.push(`${n.key}: ${i}`);
  }
  return t.length ? `{ ${t.join(", ")} }` : "";
}
function MI(e) {
  return e.map((t) => ({ key: t.key, mode: t.required ? "static" : "skip", value: "", type: t.type }));
}
function gu(e, t) {
  const n = new Map(t.map((o) => [o.key, o])), i = [];
  for (const o of e) {
    if (!o.required) continue;
    const r = n.get(o.key);
    (!r || uv(r) === null) && i.push(o.title || o.key);
  }
  return i;
}
function TI(e, t) {
  const n = gu(e, t);
  return n.length ? `${n.length} required field${n.length === 1 ? "" : "s"} unmapped` : "";
}
function cv(e, t, n = "output") {
  const i = vo(e), o = i ? Et(i.properties) : null;
  if (!o) return [];
  const r = [];
  for (const s of wi(t)) {
    const a = Et(o[s.key]);
    if (!a) continue;
    const l = vu(a), c = s.type || "any";
    mu(l, c) && r.push({ key: s.key, mode: "expr", value: `${n}.${s.key}`, type: s.type });
  }
  return r;
}
function mu(e, t) {
  if (e === t) return !0;
  const n = /* @__PURE__ */ new Set(["number", "integer"]);
  return !!(n.has(e) && n.has(t) || e === "any" || t === "any");
}
function OI(e, t) {
  return !e || !t || e === "any" || t === "any" ? "neutral" : mu(e, t) ? "ok" : "mismatch";
}
function yu(e) {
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
function dv(e) {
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
function _l(e, t) {
  const n = wi(e), i = MI(n), o = (t || "").trim();
  if (!o) return { rows: i, raw: "" };
  const r = dv(o);
  if (!r) return { rows: i, raw: o };
  if (n.length) {
    const s = new Set(n.map((c) => c.key));
    if (r.some((c) => !s.has(c.key))) return { rows: i, raw: o };
    const a = new Map(r.map((c) => [c.key, c.rhs]));
    return { rows: i.map((c) => a.has(c.key) ? { key: c.key, mode: "expr", value: a.get(c.key), type: c.type } : c), raw: "" };
  }
  return { rows: r.map((s) => ({ key: s.key, mode: "expr", value: s.rhs })), raw: "" };
}
const pd = 500, PI = new Set(Object.values(xp));
function fv(e) {
  const t = yu(e);
  return t ? AI(t, "input", "output") : "";
}
function pv() {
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
function hv(e) {
  const t = kt(e), n = pv();
  for (const s of Array.isArray(t.nodes) ? t.nodes : []) {
    const a = vv(kt(s));
    a && (n.nodes[a.id] = a);
  }
  for (const s of Array.isArray(t.edges) ? t.edges : []) {
    const a = gv(kt(s));
    a && (n.edges[a.id] = a);
  }
  for (const s of Array.isArray(t.notes) ? t.notes : []) {
    const a = mv(kt(s));
    a && (n.notes[a.id] = a);
  }
  const i = kt(t.layout), o = kt(i.positions ?? t.layout);
  for (const [s, a] of Object.entries(o)) {
    const l = kt(a);
    "x" in l && "y" in l && (n.positions[s] = yv(l));
  }
  const r = kt(t.viewport ?? i.viewport);
  return ("zoom" in r || "x" in r && "y" in r) && (n.viewport = { x: at(r.x), y: at(r.y), zoom: at(r.zoom, 1) }), n.direction = i.direction === "LR" ? "LR" : "TB", n.params = kt(t.params), n.labels = Array.isArray(t.labels) ? t.labels.filter((s) => typeof s == "string") : [], n.headSeq = at(t.head_seq), n.definitionEditSeq = at(t.definition_edit_seq), n.canUndo = t.can_undo === !0, n.canRedo = t.can_redo === !0, n;
}
function vv(e) {
  const t = String(e.id || ""), n = BI(e.kind);
  if (!t || !n) return null;
  const i = { id: t, kind: n, title: String(e.title ?? "Step") };
  e.ref != null && (i.ref = String(e.ref)), e.ref_label != null && (i.ref_label = String(e.ref_label)), e.config != null && (i.config = kt(e.config));
  for (const o of Kr)
    e[o] !== void 0 && e[o] !== !1 && (i[o] = e[o]);
  return e.input_schema !== void 0 && (i.input_schema = e.input_schema), e.output_schema !== void 0 && (i.output_schema = e.output_schema), e.config_schema !== void 0 && (i.config_schema = e.config_schema), e.icon != null && (i.icon = String(e.icon)), e.pinned != null && (i.pinned = e.pinned === !0), e.deletable != null && (i.deletable = e.deletable === !0), e.boundary != null && typeof e.boundary == "object" && (i.boundary = e.boundary), e.child_interface != null && typeof e.child_interface == "object" && (i.child_interface = e.child_interface), Array.isArray(e.ports) && (i.ports = e.ports), i;
}
function gv(e) {
  const t = String(e.id || ""), n = String(e.source_id || ""), i = String(e.target_id || "");
  if (!t || !n || !i) return null;
  const o = { id: t, source_id: n, target_id: i };
  return e.source_port != null && (o.source_port = String(e.source_port)), e.target_port != null && (o.target_port = String(e.target_port)), e.transform != null && (o.transform = fv(e.transform)), o;
}
function mv(e) {
  const t = String(e.id || "");
  if (!t) return null;
  const n = { id: t, text: String(e.body ?? "") };
  return e.kind === "frame" ? n.kind = "frame" : e.kind === "note" && (n.kind = "note"), e.width != null && (n.width = at(e.width)), e.height != null && (n.height = at(e.height)), e.color != null && e.color !== "" && (n.color = String(e.color)), n;
}
function yv(e) {
  const t = { x: at(e.x), y: at(e.y) };
  return e.width != null && (t.width = at(e.width)), e.height != null && (t.height = at(e.height)), t;
}
function lr(e, t) {
  const n = kt(t.body);
  switch (t.type) {
    case Be.NODE_ADDED: {
      const i = vv(n);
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
      const i = gv(n);
      return i ? (e.edges = { ...e.edges, [i.id]: i }, { changed: !0, unknown: !1 }) : { changed: !1, unknown: !1 };
    }
    case Be.EDGE_UPDATED: {
      const i = String(n.id || ""), o = e.edges[i];
      if (!o) return { changed: !1, unknown: !1 };
      const r = {};
      for (const s of ["source_id", "target_id", "source_port", "target_port"])
        s in n && (r[s] = n[s]);
      return "transform" in n && (r.transform = fv(n.transform)), e.edges = { ...e.edges, [i]: { ...o, ...r } }, { changed: !0, unknown: !1 };
    }
    case Be.EDGE_REMOVED: {
      const i = String(n.id || "");
      if (!e.edges[i]) return { changed: !1, unknown: !1 };
      const o = { ...e.edges };
      return delete o[i], e.edges = o, { changed: !0, unknown: !1 };
    }
    case Be.NOTE_ADDED: {
      const i = mv(n);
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
      const o = e.positions[i], r = yv(n);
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
  for (const n of t) lr(e, { type: xp[n.type], body: n.body });
}
class VI {
  doc = pv();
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
    this.doc = hv(t), this.doc.headSeq >= this.historySeq ? this.historySeq = this.doc.headSeq : Object.assign(this.doc, { canUndo: n, canRedo: i }), this.tail = this.tail.filter((o) => o.seq > this.doc.headSeq);
    for (const o of this.tail)
      lr(this.doc, o), this.advanceHead(o);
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
    this.echoes.length && (this.echoes = this.echoes.filter((n) => t - n.ts <= pd));
  }
  matchEcho(t, n, i, o) {
    const r = this.echoes.findIndex(
      (s) => s.nodeId === t && s.x === Math.round(n) && s.y === Math.round(i) && o - s.ts <= pd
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
function li(e, t) {
  if (Object.is(e, t)) return !0;
  if (!e || !t || typeof e != "object" || typeof t != "object") return !1;
  if (Array.isArray(e) || Array.isArray(t))
    return Array.isArray(e) && Array.isArray(t) && e.length === t.length && e.every((r, s) => li(r, t[s]));
  const n = e, i = t, o = Object.keys(n);
  return o.length === Object.keys(i).length && o.every((r) => Object.hasOwn(i, r) && li(n[r], i[r]));
}
function hd(e) {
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
  const y = Object.assign((k, g = !1) => {
    if (!k.length) return Promise.resolve(!0);
    const E = hd(k);
    let x;
    if (E) {
      for (let $ = r.length - 1; $ >= 0; $--) {
        const m = hd(r[$].commands);
        if (!m) break;
        if (m === E) {
          x = r[$];
          break;
        }
      }
      if (!x && !r.length && s && li(s.commands, k)) return s.done;
    }
    if (x) {
      const $ = [{ ...k[0], body: { ...x.commands[0].body, ...k[0].body } }];
      if (li(x.commands, $)) return x.done;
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
  return Object.defineProperty(y, "pending", { get: () => !!s || r.length > 0 }), y;
}
function vd(e) {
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
    t.length ? this.storage.setItem(this.key, JSON.stringify(vd(t))) : this.storage.removeItem(this.key);
  }
  read(t) {
    const n = JSON.parse(this.storage.getItem(this.key) ?? "[]");
    if (!Array.isArray(n) || !n.every((o) => Array.isArray(o) && o.every(HI)))
      throw new Error("Invalid pending Workflow edits. The recovery record has been retained.");
    const i = JSON.parse(JSON.stringify(t));
    return vd(n).flatMap((o) => {
      const r = o.filter((a) => {
        const l = String(a.body.id || "");
        return a.type === He.NODE_ADD ? !i.nodes[l] : a.type === He.EDGE_ADD ? !i.edges[l] : a.type === He.NOTE_ADD ? !i.notes[l] : !0;
      }), s = JSON.parse(JSON.stringify(i));
      return Rr(i, r), li(s, i) ? [] : [r];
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
function wv(e) {
  const t = e.trim();
  return !t || /\s/.test(t) ? !1 : t.includes(":") ? !0 : /^[a-z0-9_-]+(\.[a-z0-9_-]+){2,}$/i.test(t);
}
function GI(e) {
  const t = e.split(":").pop() || e, n = t.split(".").pop() || t;
  return n.split("/").pop() || n;
}
function wu(e) {
  return e.replace(/[_-]+/g, " ").replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/\s+/g, " ").trim().split(" ").map((t) => t && t[0].toUpperCase() + t.slice(1)).join(" ");
}
function tt(e, t) {
  const n = (e || "").trim();
  if (n && !wv(n)) return n;
  const i = n || (t || "").trim();
  return i ? wu(GI(i)) || i : "";
}
function gd(e) {
  return !!e && (typeof e.type == "string" || !!e.properties && typeof e.properties == "object");
}
function bu(e, t) {
  const n = sc(e), i = sc(t);
  if (!gd(n) || !gd(i)) return { status: "neutral" };
  const o = n.type, r = i.type;
  if (o && r && !Dw(o, r))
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
  return bu(e, t).status === "error" ? "needs-mapping" : "ok";
}
const bv = /* @__PURE__ */ new Set(["out-bottom", "out-right", "in-top", "in-left"]);
function Pr(e) {
  return !!e && bv.has(e);
}
function $n(e) {
  const t = e || void 0;
  return t && !bv.has(t) ? t : void 0;
}
function kv(e, t) {
  if (!e.source || !e.target || e.source === e.target) return !1;
  const n = $n(e.sourceHandle), i = $n(e.targetHandle);
  return !t.some((o) => !(e.id != null && o.id === e.id) && o.source_id === e.source && o.target_id === e.target && $n(o.source_port) === n && $n(o.target_port) === i);
}
function XI(e, t, n) {
  const i = wi(t), o = i.filter((u) => u.required).map((u) => u.title || u.key);
  if (!o.length) return { required: o, unmappedRequired: [] };
  const r = yu(e.transform), s = _l(t, r), a = r.trim() ? [] : cv(n, t), l = new Map(a.map((u) => [u.key, u])), c = s.rows.map((u) => l.get(u.key) || u);
  return {
    required: o,
    unmappedRequired: s.raw ? [] : gu(i, c)
  };
}
function KI(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var Js, md;
function ku() {
  if (md) return Js;
  md = 1;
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
      return u.forEach(function(y) {
        f.length > 1 ? h.setNode(y, d) : h.setNode(y);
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
      function y(k) {
        var g = f.parent(k);
        return g === void 0 || d.hasNode(g) ? (h[k] = g, g) : g in h ? h[g] : y(g);
      }
      return this._isCompound && d.nodes().forEach((k) => d.setParent(k, y(k))), d;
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
      return u.reduce(function(y, k) {
        return h.length > 1 ? f.setEdge(y, k, d) : f.setEdge(y, k), k;
      }), this;
    }
    /**
     * Creates or updates the label for the edge (v, w) with the optionally supplied
     * name. If label is supplied it is set as the value for the edge. If label is not
     * supplied and the edge was created by this call then the default edge label will
     * be assigned. The name parameter is only useful with multigraphs.
     */
    setEdge() {
      var u, d, f, h, y = !1, k = arguments[0];
      typeof k == "object" && k !== null && "v" in k ? (u = k.v, d = k.w, f = k.name, arguments.length === 2 && (h = arguments[1], y = !0)) : (u = k, d = arguments[1], f = arguments[3], arguments.length > 2 && (h = arguments[2], y = !0)), u = "" + u, d = "" + d, f !== void 0 && (f = "" + f);
      var g = s(this._isDirected, u, d, f);
      if (Object.hasOwn(this._edgeLabels, g))
        return y && (this._edgeLabels[g] = h), this;
      if (f !== void 0 && !this._isMultigraph)
        throw new Error("Cannot set a named edge when isMultigraph = false");
      this.setNode(u), this.setNode(d), this._edgeLabels[g] = y ? h : this._defaultEdgeLabelFn(u, d, f);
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
      var h = arguments.length === 1 ? l(this._isDirected, arguments[0]) : s(this._isDirected, u, d, f), y = this._edgeObjs[h];
      return y && (u = y.v, d = y.w, delete this._edgeLabels[h], delete this._edgeObjs[h], r(this._preds[d], u), r(this._sucs[u], d), delete this._in[d][h], delete this._out[u][h], this._edgeCount--), this;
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
        return d ? h.filter((y) => y.v === d) : h;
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
        return d ? h.filter((y) => y.w === d) : h;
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
    var h = "" + u, y = "" + d;
    if (!c && h > y) {
      var k = h;
      h = y, y = k;
    }
    return h + n + y + n + (f === void 0 ? e : f);
  }
  function a(c, u, d, f) {
    var h = "" + u, y = "" + d;
    if (!c && h > y) {
      var k = h;
      h = y, y = k;
    }
    var g = { v: h, w: y };
    return f && (g.name = f), g;
  }
  function l(c, u) {
    return s(c, u.v, u.w, u.name);
  }
  return Js = i, Js;
}
var Qs, yd;
function ZI() {
  return yd || (yd = 1, Qs = "2.2.4"), Qs;
}
var ea, wd;
function JI() {
  return wd || (wd = 1, ea = {
    Graph: ku(),
    version: ZI()
  }), ea;
}
var ta, bd;
function QI() {
  if (bd) return ta;
  bd = 1;
  var e = ku();
  ta = {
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
  return ta;
}
var na, kd;
function eM() {
  if (kd) return na;
  kd = 1, na = e;
  function e(t) {
    var n = {}, i = [], o;
    function r(s) {
      Object.hasOwn(n, s) || (n[s] = !0, o.push(s), t.successors(s).forEach(r), t.predecessors(s).forEach(r));
    }
    return t.nodes().forEach(function(s) {
      o = [], r(s), o.length && i.push(o);
    }), i;
  }
  return na;
}
var oa, _d;
function _v() {
  if (_d) return oa;
  _d = 1;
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
  return oa = e, oa;
}
var ia, $d;
function $v() {
  if ($d) return ia;
  $d = 1;
  var e = _v();
  ia = n;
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
      var y = h.v !== u ? h.v : h.w, k = l[y], g = s(h), E = d.distance + g;
      if (g < 0)
        throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + h + " Weight: " + g);
      E < k.distance && (k.distance = E, k.predecessor = u, c.decrease(y, E));
    };
    for (o.nodes().forEach(function(h) {
      var y = h === r ? 0 : Number.POSITIVE_INFINITY;
      l[h] = { distance: y }, c.add(h, y);
    }); c.size() > 0 && (u = c.removeMin(), d = l[u], d.distance !== Number.POSITIVE_INFINITY); )
      a(u).forEach(f);
    return l;
  }
  return ia;
}
var ra, Ed;
function tM() {
  if (Ed) return ra;
  Ed = 1;
  var e = $v();
  ra = t;
  function t(n, i, o) {
    return n.nodes().reduce(function(r, s) {
      return r[s] = e(n, s, i, o), r;
    }, {});
  }
  return ra;
}
var sa, xd;
function Ev() {
  if (xd) return sa;
  xd = 1, sa = e;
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
  return sa;
}
var aa, Sd;
function nM() {
  if (Sd) return aa;
  Sd = 1;
  var e = Ev();
  aa = t;
  function t(n) {
    return e(n).filter(function(i) {
      return i.length > 1 || i.length === 1 && n.hasEdge(i[0], i[0]);
    });
  }
  return aa;
}
var la, Cd;
function oM() {
  if (Cd) return la;
  Cd = 1, la = t;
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
          var h = d[l], y = c[f], k = d[f], g = h.distance + y.distance;
          g < k.distance && (k.distance = g, k.predecessor = y.predecessor);
        });
      });
    }), s;
  }
  return la;
}
var ua, Nd;
function xv() {
  if (Nd) return ua;
  Nd = 1;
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
  return ua = e, e.CycleException = t, ua;
}
var ca, Id;
function iM() {
  if (Id) return ca;
  Id = 1;
  var e = xv();
  ca = t;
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
  return ca;
}
var da, Md;
function Sv() {
  if (Md) return da;
  Md = 1, da = e;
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
  return da;
}
var fa, Td;
function rM() {
  if (Td) return fa;
  Td = 1;
  var e = Sv();
  fa = t;
  function t(n, i) {
    return e(n, i, "post");
  }
  return fa;
}
var pa, Od;
function sM() {
  if (Od) return pa;
  Od = 1;
  var e = Sv();
  pa = t;
  function t(n, i) {
    return e(n, i, "pre");
  }
  return pa;
}
var ha, Ad;
function aM() {
  if (Ad) return ha;
  Ad = 1;
  var e = ku(), t = _v();
  ha = n;
  function n(i, o) {
    var r = new e(), s = {}, a = new t(), l;
    function c(d) {
      var f = d.v === l ? d.w : d.v, h = a.priority(f);
      if (h !== void 0) {
        var y = o(d);
        y < h && (s[f] = l, a.decrease(f, y));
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
  return ha;
}
var va, Rd;
function lM() {
  return Rd || (Rd = 1, va = {
    components: eM(),
    dijkstra: $v(),
    dijkstraAll: tM(),
    findCycles: nM(),
    floydWarshall: oM(),
    isAcyclic: iM(),
    postorder: rM(),
    preorder: sM(),
    prim: aM(),
    tarjan: Ev(),
    topsort: xv()
  }), va;
}
var ga, Dd;
function Mt() {
  if (Dd) return ga;
  Dd = 1;
  var e = JI();
  return ga = {
    Graph: e.Graph,
    json: QI(),
    alg: lM(),
    version: e.version
  }, ga;
}
var ma, Pd;
function uM() {
  if (Pd) return ma;
  Pd = 1;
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
  return ma = e, ma;
}
var ya, Ld;
function cM() {
  if (Ld) return ya;
  Ld = 1;
  let e = Mt().Graph, t = uM();
  ya = i;
  let n = () => 1;
  function i(c, u) {
    if (c.nodeCount() <= 1)
      return [];
    let d = s(c, u || n);
    return o(d.graph, d.buckets, d.zeroIdx).flatMap((h) => c.outEdges(h.v, h.w));
  }
  function o(c, u, d) {
    let f = [], h = u[u.length - 1], y = u[0], k;
    for (; c.nodeCount(); ) {
      for (; k = y.dequeue(); )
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
    let y = h ? [] : void 0;
    return c.inEdges(f.v).forEach((k) => {
      let g = c.edge(k), E = c.node(k.v);
      h && y.push({ v: k.v, w: k.w }), E.out -= g, a(u, d, E);
    }), c.outEdges(f.v).forEach((k) => {
      let g = c.edge(k), E = k.w, x = c.node(E);
      x.in -= g, a(u, d, x);
    }), c.removeNode(f.v), y;
  }
  function s(c, u) {
    let d = new e(), f = 0, h = 0;
    c.nodes().forEach((g) => {
      d.setNode(g, { v: g, in: 0, out: 0 });
    }), c.edges().forEach((g) => {
      let E = d.edge(g.v, g.w) || 0, x = u(g), $ = E + x;
      d.setEdge(g.v, g.w, $), h = Math.max(h, d.node(g.v).out += x), f = Math.max(f, d.node(g.w).in += x);
    });
    let y = l(h + f + 3).map(() => new t()), k = f + 1;
    return d.nodes().forEach((g) => {
      a(y, k, d.node(g));
    }), { graph: d, buckets: y, zeroIdx: k };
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
  return ya;
}
var wa, Bd;
function it() {
  if (Bd) return wa;
  Bd = 1;
  let e = Mt().Graph;
  wa = {
    addBorderNode: u,
    addDummyNode: t,
    applyWithChunking: h,
    asNonCompoundGraph: i,
    buildLayerMatrix: a,
    intersectRect: s,
    mapValues: b,
    maxRank: y,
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
  function t(I, R, A, V) {
    for (var T = V; I.hasNode(T); )
      T = $(V);
    return A.dummy = R, I.setNode(T, A), T;
  }
  function n(I) {
    let R = new e().setGraph(I.graph());
    return I.nodes().forEach((A) => R.setNode(A, I.node(A))), I.edges().forEach((A) => {
      let V = R.edge(A.v, A.w) || { weight: 0, minlen: 1 }, T = I.edge(A);
      R.setEdge(A.v, A.w, {
        weight: V.weight + T.weight,
        minlen: Math.max(V.minlen, T.minlen)
      });
    }), R;
  }
  function i(I) {
    let R = new e({ multigraph: I.isMultigraph() }).setGraph(I.graph());
    return I.nodes().forEach((A) => {
      I.children(A).length || R.setNode(A, I.node(A));
    }), I.edges().forEach((A) => {
      R.setEdge(A, I.edge(A));
    }), R;
  }
  function o(I) {
    let R = I.nodes().map((A) => {
      let V = {};
      return I.outEdges(A).forEach((T) => {
        V[T.w] = (V[T.w] || 0) + I.edge(T).weight;
      }), V;
    });
    return P(I.nodes(), R);
  }
  function r(I) {
    let R = I.nodes().map((A) => {
      let V = {};
      return I.inEdges(A).forEach((T) => {
        V[T.v] = (V[T.v] || 0) + I.edge(T).weight;
      }), V;
    });
    return P(I.nodes(), R);
  }
  function s(I, R) {
    let A = I.x, V = I.y, T = R.x - A, J = R.y - V, _ = I.width / 2, N = I.height / 2;
    if (!T && !J)
      throw new Error("Not possible to find intersection inside of the rectangle");
    let S, D;
    return Math.abs(J) * _ > Math.abs(T) * N ? (J < 0 && (N = -N), S = N * T / J, D = N) : (T < 0 && (_ = -_), S = _, D = _ * J / T), { x: A + S, y: V + D };
  }
  function a(I) {
    let R = m(y(I) + 1).map(() => []);
    return I.nodes().forEach((A) => {
      let V = I.node(A), T = V.rank;
      T !== void 0 && (R[T][V.order] = A);
    }), R;
  }
  function l(I) {
    let R = I.nodes().map((V) => {
      let T = I.node(V).rank;
      return T === void 0 ? Number.MAX_VALUE : T;
    }), A = h(Math.min, R);
    I.nodes().forEach((V) => {
      let T = I.node(V);
      Object.hasOwn(T, "rank") && (T.rank -= A);
    });
  }
  function c(I) {
    let R = I.nodes().map((_) => I.node(_).rank), A = h(Math.min, R), V = [];
    I.nodes().forEach((_) => {
      let N = I.node(_).rank - A;
      V[N] || (V[N] = []), V[N].push(_);
    });
    let T = 0, J = I.graph().nodeRankFactor;
    Array.from(V).forEach((_, N) => {
      _ === void 0 && N % J !== 0 ? --T : _ !== void 0 && T && _.forEach((S) => I.node(S).rank += T);
    });
  }
  function u(I, R, A, V) {
    let T = {
      width: 0,
      height: 0
    };
    return arguments.length >= 4 && (T.rank = A, T.order = V), t(I, "border", T, R);
  }
  function d(I, R = f) {
    const A = [];
    for (let V = 0; V < I.length; V += R) {
      const T = I.slice(V, V + R);
      A.push(T);
    }
    return A;
  }
  const f = 65535;
  function h(I, R) {
    if (R.length > f) {
      const A = d(R);
      return I.apply(null, A.map((V) => I.apply(null, V)));
    } else
      return I.apply(null, R);
  }
  function y(I) {
    const A = I.nodes().map((V) => {
      let T = I.node(V).rank;
      return T === void 0 ? Number.MIN_VALUE : T;
    });
    return h(Math.max, A);
  }
  function k(I, R) {
    let A = { lhs: [], rhs: [] };
    return I.forEach((V) => {
      R(V) ? A.lhs.push(V) : A.rhs.push(V);
    }), A;
  }
  function g(I, R) {
    let A = Date.now();
    try {
      return R();
    } finally {
      console.log(I + " time: " + (Date.now() - A) + "ms");
    }
  }
  function E(I, R) {
    return R();
  }
  let x = 0;
  function $(I) {
    var R = ++x;
    return I + ("" + R);
  }
  function m(I, R, A = 1) {
    R == null && (R = I, I = 0);
    let V = (J) => J < R;
    A < 0 && (V = (J) => R < J);
    const T = [];
    for (let J = I; V(J); J += A)
      T.push(J);
    return T;
  }
  function M(I, R) {
    const A = {};
    for (const V of R)
      I[V] !== void 0 && (A[V] = I[V]);
    return A;
  }
  function b(I, R) {
    let A = R;
    return typeof R == "string" && (A = (V) => V[R]), Object.entries(I).reduce((V, [T, J]) => (V[T] = A(J, T), V), {});
  }
  function P(I, R) {
    return I.reduce((A, V, T) => (A[V] = R[T], A), {});
  }
  return wa;
}
var ba, Vd;
function dM() {
  if (Vd) return ba;
  Vd = 1;
  let e = cM(), t = it().uniqueId;
  ba = {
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
  return ba;
}
var ka, Fd;
function fM() {
  if (Fd) return ka;
  Fd = 1;
  let e = it();
  ka = {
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
    let h, y, k;
    for (k = 0, ++a; a < c; ++k, ++a)
      d.points = [], y = {
        width: 0,
        height: 0,
        edgeLabel: d,
        edgeObj: r,
        rank: a
      }, h = e.addDummyNode(o, "edge", y, "_d"), a === f && (y.width = d.width, y.height = d.height, y.dummy = "edge-label", y.labelpos = d.labelpos), o.setEdge(s, h, { weight: d.weight }, u), k === 0 && o.graph().dummyChains.push(h), s = h;
    o.setEdge(s, l, { weight: d.weight }, u);
  }
  function i(o) {
    o.graph().dummyChains.forEach((r) => {
      let s = o.node(r), a = s.edgeLabel, l;
      for (o.setEdge(s.edgeObj, a); s.dummy; )
        l = o.successors(r)[0], o.removeNode(r), a.points.push({ x: s.x, y: s.y }), s.dummy === "edge-label" && (a.x = s.x, a.y = s.y, a.width = s.width, a.height = s.height), r = l, s = o.node(r);
    });
  }
  return ka;
}
var _a, zd;
function Lr() {
  if (zd) return _a;
  zd = 1;
  const { applyWithChunking: e } = it();
  _a = {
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
  return _a;
}
var $a, Hd;
function Cv() {
  if (Hd) return $a;
  Hd = 1;
  var e = Mt().Graph, t = Lr().slack;
  $a = n;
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
  return $a;
}
var Ea, Ud;
function pM() {
  if (Ud) return Ea;
  Ud = 1;
  var e = Cv(), t = Lr().slack, n = Lr().longestPath, i = Mt().alg.preorder, o = Mt().alg.postorder, r = it().simplify;
  Ea = s, s.initLowLimValues = u, s.initCutValues = a, s.calcCutValue = c, s.leaveEdge = f, s.enterEdge = h, s.exchangeEdges = y;
  function s(x) {
    x = r(x), n(x);
    var $ = e(x);
    u($), a($, x);
    for (var m, M; m = f($); )
      M = h($, x, m), y($, x, m, M);
  }
  function a(x, $) {
    var m = o(x, x.nodes());
    m = m.slice(0, m.length - 1), m.forEach((M) => l(x, $, M));
  }
  function l(x, $, m) {
    var M = x.node(m), b = M.parent;
    x.edge(m, b).cutvalue = c(x, $, m);
  }
  function c(x, $, m) {
    var M = x.node(m), b = M.parent, P = !0, I = $.edge(m, b), R = 0;
    return I || (P = !1, I = $.edge(b, m)), R = I.weight, $.nodeEdges(m).forEach((A) => {
      var V = A.v === m, T = V ? A.w : A.v;
      if (T !== b) {
        var J = V === P, _ = $.edge(A).weight;
        if (R += J ? _ : -_, g(x, m, T)) {
          var N = x.edge(m, T).cutvalue;
          R += J ? -N : N;
        }
      }
    }), R;
  }
  function u(x, $) {
    arguments.length < 2 && ($ = x.nodes()[0]), d(x, {}, 1, $);
  }
  function d(x, $, m, M, b) {
    var P = m, I = x.node(M);
    return $[M] = !0, x.neighbors(M).forEach((R) => {
      Object.hasOwn($, R) || (m = d(x, $, m, R, M));
    }), I.low = P, I.lim = m++, b ? I.parent = b : delete I.parent, m;
  }
  function f(x) {
    return x.edges().find(($) => x.edge($).cutvalue < 0);
  }
  function h(x, $, m) {
    var M = m.v, b = m.w;
    $.hasEdge(M, b) || (M = m.w, b = m.v);
    var P = x.node(M), I = x.node(b), R = P, A = !1;
    P.lim > I.lim && (R = I, A = !0);
    var V = $.edges().filter((T) => A === E(x, x.node(T.v), R) && A !== E(x, x.node(T.w), R));
    return V.reduce((T, J) => t($, J) < t($, T) ? J : T);
  }
  function y(x, $, m, M) {
    var b = m.v, P = m.w;
    x.removeEdge(b, P), x.setEdge(M.v, M.w, {}), u(x), a(x, $), k(x, $);
  }
  function k(x, $) {
    var m = x.nodes().find((b) => !$.node(b).parent), M = i(x, m);
    M = M.slice(1), M.forEach((b) => {
      var P = x.node(b).parent, I = $.edge(b, P), R = !1;
      I || (I = $.edge(P, b), R = !0), $.node(b).rank = $.node(P).rank + (R ? I.minlen : -I.minlen);
    });
  }
  function g(x, $, m) {
    return x.hasEdge($, m);
  }
  function E(x, $, m) {
    return m.low <= $.lim && $.lim <= m.lim;
  }
  return Ea;
}
var xa, qd;
function hM() {
  if (qd) return xa;
  qd = 1;
  var e = Lr(), t = e.longestPath, n = Cv(), i = pM();
  xa = o;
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
  return xa;
}
var Sa, Wd;
function vM() {
  if (Wd) return Sa;
  Wd = 1, Sa = e;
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
  return Sa;
}
var Ca, jd;
function gM() {
  if (jd) return Ca;
  jd = 1;
  let e = it();
  Ca = {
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
    let y = e.addBorderNode(s, "_bt"), k = e.addBorderNode(s, "_bb"), g = s.node(f);
    s.setParent(y, f), g.borderTop = y, s.setParent(k, f), g.borderBottom = k, h.forEach((E) => {
      n(s, a, l, c, u, d, E);
      let x = s.node(E), $ = x.borderTop ? x.borderTop : E, m = x.borderBottom ? x.borderBottom : E, M = x.borderTop ? c : 2 * c, b = $ !== m ? 1 : u - d[f] + 1;
      s.setEdge(y, $, {
        weight: M,
        minlen: b,
        nestingEdge: !0
      }), s.setEdge(m, k, {
        weight: M,
        minlen: b,
        nestingEdge: !0
      });
    }), s.parent(f) || s.setEdge(a, y, { weight: 0, minlen: u + d[f] });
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
  return Ca;
}
var Na, Gd;
function mM() {
  if (Gd) return Na;
  Gd = 1;
  let e = it();
  Na = t;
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
  return Na;
}
var Ia, Yd;
function yM() {
  if (Yd) return Ia;
  Yd = 1, Ia = {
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
  return Ia;
}
var Ma, Xd;
function wM() {
  if (Xd) return Ma;
  Xd = 1;
  let e = it();
  Ma = t;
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
  return Ma;
}
var Ta, Kd;
function bM() {
  if (Kd) return Ta;
  Kd = 1;
  let e = it().zipObject;
  Ta = t;
  function t(i, o) {
    let r = 0;
    for (let s = 1; s < o.length; ++s)
      r += n(i, o[s - 1], o[s]);
    return r;
  }
  function n(i, o, r) {
    let s = e(r, r.map((f, h) => h)), a = o.flatMap((f) => i.outEdges(f).map((h) => ({ pos: s[h.w], weight: i.edge(h).weight })).sort((h, y) => h.pos - y.pos)), l = 1;
    for (; l < r.length; ) l <<= 1;
    let c = 2 * l - 1;
    l -= 1;
    let u = new Array(c).fill(0), d = 0;
    return a.forEach((f) => {
      let h = f.pos + l;
      u[h] += f.weight;
      let y = 0;
      for (; h > 0; )
        h % 2 && (y += u[h + 1]), h = h - 1 >> 1, u[h] += f.weight;
      d += f.weight * y;
    }), d;
  }
  return Ta;
}
var Oa, Zd;
function kM() {
  if (Zd) return Oa;
  Zd = 1, Oa = e;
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
  return Oa;
}
var Aa, Jd;
function _M() {
  if (Jd) return Aa;
  Jd = 1;
  let e = it();
  Aa = t;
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
  return Aa;
}
var Ra, Qd;
function $M() {
  if (Qd) return Ra;
  Qd = 1;
  let e = it();
  Ra = t;
  function t(o, r) {
    let s = e.partition(o, (y) => Object.hasOwn(y, "barycenter")), a = s.lhs, l = s.rhs.sort((y, k) => k.i - y.i), c = [], u = 0, d = 0, f = 0;
    a.sort(i(!!r)), f = n(c, l, f), a.forEach((y) => {
      f += y.vs.length, c.push(y.vs), u += y.barycenter * y.weight, d += y.weight, f = n(c, l, f);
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
  return Ra;
}
var Da, ef;
function EM() {
  if (ef) return Da;
  ef = 1;
  let e = kM(), t = _M(), n = $M();
  Da = i;
  function i(s, a, l, c) {
    let u = s.children(a), d = s.node(a), f = d ? d.borderLeft : void 0, h = d ? d.borderRight : void 0, y = {};
    f && (u = u.filter((x) => x !== f && x !== h));
    let k = e(s, u);
    k.forEach((x) => {
      if (s.children(x.v).length) {
        let $ = i(s, x.v, l, c);
        y[x.v] = $, Object.hasOwn($, "barycenter") && r(x, $);
      }
    });
    let g = t(k, l);
    o(g, y);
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
  return Da;
}
var Pa, tf;
function xM() {
  if (tf) return Pa;
  tf = 1;
  let e = Mt().Graph, t = it();
  Pa = n;
  function n(o, r, s, a) {
    a || (a = o.nodes());
    let l = i(o), c = new e({ compound: !0 }).setGraph({ root: l }).setDefaultNodeLabel((u) => o.node(u));
    return a.forEach((u) => {
      let d = o.node(u), f = o.parent(u);
      (d.rank === r || d.minRank <= r && r <= d.maxRank) && (c.setNode(u), c.setParent(u, f || l), o[s](u).forEach((h) => {
        let y = h.v === u ? h.w : h.v, k = c.edge(y, u), g = k !== void 0 ? k.weight : 0;
        c.setEdge(y, u, { weight: o.edge(h).weight + g });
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
  return Pa;
}
var La, nf;
function SM() {
  if (nf) return La;
  nf = 1, La = e;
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
  return La;
}
var Ba, of;
function CM() {
  if (of) return Ba;
  of = 1;
  let e = wM(), t = bM(), n = EM(), i = xM(), o = SM(), r = Mt().Graph, s = it();
  Ba = a;
  function a(d, f) {
    if (f && typeof f.customOrder == "function") {
      f.customOrder(d, a);
      return;
    }
    let h = s.maxRank(d), y = l(d, s.range(1, h + 1), "inEdges"), k = l(d, s.range(h - 1, -1, -1), "outEdges"), g = e(d);
    if (u(d, g), f && f.disableOptimalOrderHeuristic)
      return;
    let E = Number.POSITIVE_INFINITY, x;
    for (let $ = 0, m = 0; m < 4; ++$, ++m) {
      c($ % 2 ? y : k, $ % 4 >= 2), g = s.buildLayerMatrix(d);
      let M = t(d, g);
      M < E && (m = 0, x = Object.assign({}, g), E = M);
    }
    u(d, x);
  }
  function l(d, f, h) {
    const y = /* @__PURE__ */ new Map(), k = (g, E) => {
      y.has(g) || y.set(g, []), y.get(g).push(E);
    };
    for (const g of d.nodes()) {
      const E = d.node(g);
      if (typeof E.rank == "number" && k(E.rank, g), typeof E.minRank == "number" && typeof E.maxRank == "number")
        for (let x = E.minRank; x <= E.maxRank; x++)
          x !== E.rank && k(x, g);
    }
    return f.map(function(g) {
      return i(d, g, h, y.get(g) || []);
    });
  }
  function c(d, f) {
    let h = new r();
    d.forEach(function(y) {
      let k = y.graph().root, g = n(y, k, h, f);
      g.vs.forEach((E, x) => y.node(E).order = x), o(y, h, g.vs);
    });
  }
  function u(d, f) {
    Object.values(f).forEach((h) => h.forEach((y, k) => d.node(y).order = k));
  }
  return Ba;
}
var Va, rf;
function NM() {
  if (rf) return Va;
  rf = 1;
  let e = Mt().Graph, t = it();
  Va = {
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
      let b = 0, P = 0, I = m.length, R = M[M.length - 1];
      return M.forEach((A, V) => {
        let T = o(g, A), J = T ? g.node(T).order : I;
        (T || A === R) && (M.slice(P, V + 1).forEach((_) => {
          g.predecessors(_).forEach((N) => {
            let S = g.node(N), D = S.order;
            (D < b || J < D) && !(S.dummy && g.node(_).dummy) && r(x, N, _);
          });
        }), P = V + 1, b = J);
      }), M;
    }
    return E.length && E.reduce($), x;
  }
  function i(g, E) {
    let x = {};
    function $(M, b, P, I, R) {
      let A;
      t.range(b, P).forEach((V) => {
        A = M[V], g.node(A).dummy && g.predecessors(A).forEach((T) => {
          let J = g.node(T);
          J.dummy && (J.order < I || J.order > R) && r(x, T, A);
        });
      });
    }
    function m(M, b) {
      let P = -1, I, R = 0;
      return b.forEach((A, V) => {
        if (g.node(A).dummy === "border") {
          let T = g.predecessors(A);
          T.length && (I = g.node(T[0]).order, $(b, R, V, P, I), R = V, P = I);
        }
        $(b, R, b.length, I, M.length);
      }), b;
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
    let m = {}, M = {}, b = {};
    return E.forEach((P) => {
      P.forEach((I, R) => {
        m[I] = I, M[I] = I, b[I] = R;
      });
    }), E.forEach((P) => {
      let I = -1;
      P.forEach((R) => {
        let A = $(R);
        if (A.length) {
          A = A.sort((T, J) => b[T] - b[J]);
          let V = (A.length - 1) / 2;
          for (let T = Math.floor(V), J = Math.ceil(V); T <= J; ++T) {
            let _ = A[T];
            M[R] === R && I < b[_] && !s(x, R, _) && (M[_] = R, M[R] = m[R] = m[_], I = b[_]);
          }
        }
      });
    }), { root: m, align: M };
  }
  function l(g, E, x, $, m) {
    let M = {}, b = c(g, E, x, m), P = m ? "borderLeft" : "borderRight";
    function I(V, T) {
      let J = b.nodes(), _ = J.pop(), N = {};
      for (; _; )
        N[_] ? V(_) : (N[_] = !0, J.push(_), J = J.concat(T(_))), _ = J.pop();
    }
    function R(V) {
      M[V] = b.inEdges(V).reduce((T, J) => Math.max(T, M[J.v] + b.edge(J)), 0);
    }
    function A(V) {
      let T = b.outEdges(V).reduce((_, N) => Math.min(_, M[N.w] - b.edge(N)), Number.POSITIVE_INFINITY), J = g.node(V);
      T !== Number.POSITIVE_INFINITY && J.borderType !== P && (M[V] = Math.max(M[V], T));
    }
    return I(R, b.predecessors.bind(b)), I(A, b.successors.bind(b)), Object.keys($).forEach((V) => M[V] = M[x[V]]), M;
  }
  function c(g, E, x, $) {
    let m = new e(), M = g.graph(), b = y(M.nodesep, M.edgesep, $);
    return E.forEach((P) => {
      let I;
      P.forEach((R) => {
        let A = x[R];
        if (m.setNode(A), I) {
          var V = x[I], T = m.edge(V, A);
          m.setEdge(V, A, Math.max(b(g, R, I), T || 0));
        }
        I = R;
      });
    }), m;
  }
  function u(g, E) {
    return Object.values(E).reduce((x, $) => {
      let m = Number.NEGATIVE_INFINITY, M = Number.POSITIVE_INFINITY;
      Object.entries($).forEach(([P, I]) => {
        let R = k(g, P) / 2;
        m = Math.max(I + R, m), M = Math.min(I - R, M);
      });
      const b = m - M;
      return b < x[0] && (x = [b, $]), x;
    }, [Number.POSITIVE_INFINITY, null])[1];
  }
  function d(g, E) {
    let x = Object.values(E), $ = t.applyWithChunking(Math.min, x), m = t.applyWithChunking(Math.max, x);
    ["u", "d"].forEach((M) => {
      ["l", "r"].forEach((b) => {
        let P = M + b, I = g[P];
        if (I === E) return;
        let R = Object.values(I), A = $ - t.applyWithChunking(Math.min, R);
        b !== "l" && (A = m - t.applyWithChunking(Math.max, R)), A && (g[P] = t.mapValues(I, (V) => V + A));
      });
    });
  }
  function f(g, E) {
    return t.mapValues(g.ul, (x, $) => {
      if (E)
        return g[E.toLowerCase()][$];
      {
        let m = Object.values(g).map((M) => M[$]).sort((M, b) => M - b);
        return (m[1] + m[2]) / 2;
      }
    });
  }
  function h(g) {
    let E = t.buildLayerMatrix(g), x = Object.assign(
      n(g, E),
      i(g, E)
    ), $ = {}, m;
    ["u", "d"].forEach((b) => {
      m = b === "u" ? E : Object.values(E).reverse(), ["l", "r"].forEach((P) => {
        P === "r" && (m = m.map((V) => Object.values(V).reverse()));
        let I = (b === "u" ? g.predecessors : g.successors).bind(g), R = a(g, m, x, I), A = l(
          g,
          m,
          R.root,
          R.align,
          P === "r"
        );
        P === "r" && (A = t.mapValues(A, (V) => -V)), $[b + P] = A;
      });
    });
    let M = u(g, $);
    return d($, M), f($, g.graph().align);
  }
  function y(g, E, x) {
    return ($, m, M) => {
      let b = $.node(m), P = $.node(M), I = 0, R;
      if (I += b.width / 2, Object.hasOwn(b, "labelpos"))
        switch (b.labelpos.toLowerCase()) {
          case "l":
            R = -b.width / 2;
            break;
          case "r":
            R = b.width / 2;
            break;
        }
      if (R && (I += x ? R : -R), R = 0, I += (b.dummy ? E : g) / 2, I += (P.dummy ? E : g) / 2, I += P.width / 2, Object.hasOwn(P, "labelpos"))
        switch (P.labelpos.toLowerCase()) {
          case "l":
            R = P.width / 2;
            break;
          case "r":
            R = -P.width / 2;
            break;
        }
      return R && (I += x ? R : -R), R = 0, I;
    };
  }
  function k(g, E) {
    return g.node(E).width;
  }
  return Va;
}
var Fa, sf;
function IM() {
  if (sf) return Fa;
  sf = 1;
  let e = it(), t = NM().positionX;
  Fa = n;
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
  return Fa;
}
var za, af;
function MM() {
  if (af) return za;
  af = 1;
  let e = dM(), t = fM(), n = hM(), i = it().normalizeRanks, o = vM(), r = it().removeEmptyRanks, s = gM(), a = mM(), l = yM(), c = CM(), u = IM(), d = it(), f = Mt().Graph;
  za = h;
  function h(Z, ie) {
    let ne = ie && ie.debugTiming ? d.time : d.notime;
    ne("layout", () => {
      let Q = ne("  buildLayoutGraph", () => I(Z));
      ne("  runLayout", () => y(Q, ne, ie)), ne("  updateInputGraph", () => k(Z, Q));
    });
  }
  function y(Z, ie, ne) {
    ie("    makeSpaceForEdgeLabels", () => R(Z)), ie("    removeSelfEdges", () => L(Z)), ie("    acyclic", () => e.run(Z)), ie("    nestingGraph.run", () => s.run(Z)), ie("    rank", () => n(d.asNonCompoundGraph(Z))), ie("    injectEdgeLabelProxies", () => A(Z)), ie("    removeEmptyRanks", () => r(Z)), ie("    nestingGraph.cleanup", () => s.cleanup(Z)), ie("    normalizeRanks", () => i(Z)), ie("    assignRankMinMax", () => V(Z)), ie("    removeEdgeLabelProxies", () => T(Z)), ie("    normalize.run", () => t.run(Z)), ie("    parentDummyChains", () => o(Z)), ie("    addBorderSegments", () => a(Z)), ie("    order", () => c(Z, ne)), ie("    insertSelfEdges", () => q(Z)), ie("    adjustCoordinateSystem", () => l.adjust(Z)), ie("    position", () => u(Z)), ie("    positionSelfEdges", () => te(Z)), ie("    removeBorderNodes", () => D(Z)), ie("    normalize.undo", () => t.undo(Z)), ie("    fixupEdgeLabelCoords", () => N(Z)), ie("    undoCoordinateSystem", () => l.undo(Z)), ie("    translateGraph", () => J(Z)), ie("    assignNodeIntersects", () => _(Z)), ie("    reversePoints", () => S(Z)), ie("    acyclic.undo", () => e.undo(Z));
  }
  function k(Z, ie) {
    Z.nodes().forEach((ne) => {
      let Q = Z.node(ne), X = ie.node(ne);
      Q && (Q.x = X.x, Q.y = X.y, Q.rank = X.rank, ie.children(ne).length && (Q.width = X.width, Q.height = X.height));
    }), Z.edges().forEach((ne) => {
      let Q = Z.edge(ne), X = ie.edge(ne);
      Q.points = X.points, Object.hasOwn(X, "x") && (Q.x = X.x, Q.y = X.y);
    }), Z.graph().width = ie.graph().width, Z.graph().height = ie.graph().height;
  }
  let g = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"], E = { ranksep: 50, edgesep: 20, nodesep: 50, rankdir: "tb" }, x = ["acyclicer", "ranker", "rankdir", "align"], $ = ["width", "height", "rank"], m = { width: 0, height: 0 }, M = ["minlen", "weight", "width", "height", "labeloffset"], b = {
    minlen: 1,
    weight: 1,
    width: 0,
    height: 0,
    labeloffset: 10,
    labelpos: "r"
  }, P = ["labelpos"];
  function I(Z) {
    let ie = new f({ multigraph: !0, compound: !0 }), ne = ue(Z.graph());
    return ie.setGraph(Object.assign(
      {},
      E,
      ee(ne, g),
      d.pick(ne, x)
    )), Z.nodes().forEach((Q) => {
      let X = ue(Z.node(Q));
      const F = ee(X, $);
      Object.keys(m).forEach((ae) => {
        F[ae] === void 0 && (F[ae] = m[ae]);
      }), ie.setNode(Q, F), ie.setParent(Q, Z.parent(Q));
    }), Z.edges().forEach((Q) => {
      let X = ue(Z.edge(Q));
      ie.setEdge(Q, Object.assign(
        {},
        b,
        ee(X, M),
        d.pick(X, P)
      ));
    }), ie;
  }
  function R(Z) {
    let ie = Z.graph();
    ie.ranksep /= 2, Z.edges().forEach((ne) => {
      let Q = Z.edge(ne);
      Q.minlen *= 2, Q.labelpos.toLowerCase() !== "c" && (ie.rankdir === "TB" || ie.rankdir === "BT" ? Q.width += Q.labeloffset : Q.height += Q.labeloffset);
    });
  }
  function A(Z) {
    Z.edges().forEach((ie) => {
      let ne = Z.edge(ie);
      if (ne.width && ne.height) {
        let Q = Z.node(ie.v), F = { rank: (Z.node(ie.w).rank - Q.rank) / 2 + Q.rank, e: ie };
        d.addDummyNode(Z, "edge-proxy", F, "_ep");
      }
    });
  }
  function V(Z) {
    let ie = 0;
    Z.nodes().forEach((ne) => {
      let Q = Z.node(ne);
      Q.borderTop && (Q.minRank = Z.node(Q.borderTop).rank, Q.maxRank = Z.node(Q.borderBottom).rank, ie = Math.max(ie, Q.maxRank));
    }), Z.graph().maxRank = ie;
  }
  function T(Z) {
    Z.nodes().forEach((ie) => {
      let ne = Z.node(ie);
      ne.dummy === "edge-proxy" && (Z.edge(ne.e).labelRank = ne.rank, Z.removeNode(ie));
    });
  }
  function J(Z) {
    let ie = Number.POSITIVE_INFINITY, ne = 0, Q = Number.POSITIVE_INFINITY, X = 0, F = Z.graph(), ae = F.marginx || 0, ye = F.marginy || 0;
    function Te(be) {
      let xe = be.x, U = be.y, H = be.width, O = be.height;
      ie = Math.min(ie, xe - H / 2), ne = Math.max(ne, xe + H / 2), Q = Math.min(Q, U - O / 2), X = Math.max(X, U + O / 2);
    }
    Z.nodes().forEach((be) => Te(Z.node(be))), Z.edges().forEach((be) => {
      let xe = Z.edge(be);
      Object.hasOwn(xe, "x") && Te(xe);
    }), ie -= ae, Q -= ye, Z.nodes().forEach((be) => {
      let xe = Z.node(be);
      xe.x -= ie, xe.y -= Q;
    }), Z.edges().forEach((be) => {
      let xe = Z.edge(be);
      xe.points.forEach((U) => {
        U.x -= ie, U.y -= Q;
      }), Object.hasOwn(xe, "x") && (xe.x -= ie), Object.hasOwn(xe, "y") && (xe.y -= Q);
    }), F.width = ne - ie + ae, F.height = X - Q + ye;
  }
  function _(Z) {
    Z.edges().forEach((ie) => {
      let ne = Z.edge(ie), Q = Z.node(ie.v), X = Z.node(ie.w), F, ae;
      ne.points ? (F = ne.points[0], ae = ne.points[ne.points.length - 1]) : (ne.points = [], F = X, ae = Q), ne.points.unshift(d.intersectRect(Q, F)), ne.points.push(d.intersectRect(X, ae));
    });
  }
  function N(Z) {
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
        let ne = Z.node(ie), Q = Z.node(ne.borderTop), X = Z.node(ne.borderBottom), F = Z.node(ne.borderLeft[ne.borderLeft.length - 1]), ae = Z.node(ne.borderRight[ne.borderRight.length - 1]);
        ne.width = Math.abs(ae.x - F.x), ne.height = Math.abs(X.y - Q.y), ne.x = F.x + ne.width / 2, ne.y = Q.y + ne.height / 2;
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
  function q(Z) {
    var ie = d.buildLayerMatrix(Z);
    ie.forEach((ne) => {
      var Q = 0;
      ne.forEach((X, F) => {
        var ae = Z.node(X);
        ae.order = F + Q, (ae.selfEdges || []).forEach((ye) => {
          d.addDummyNode(Z, "selfedge", {
            width: ye.label.width,
            height: ye.label.height,
            rank: ae.rank,
            order: F + ++Q,
            e: ye.e,
            label: ye.label
          }, "_se");
        }), delete ae.selfEdges;
      });
    });
  }
  function te(Z) {
    Z.nodes().forEach((ie) => {
      var ne = Z.node(ie);
      if (ne.dummy === "selfedge") {
        var Q = Z.node(ne.e.v), X = Q.x + Q.width / 2, F = Q.y, ae = ne.x - X, ye = Q.height / 2;
        Z.setEdge(ne.e, ne.label), Z.removeNode(ie), ne.label.points = [
          { x: X + 2 * ae / 3, y: F - ye },
          { x: X + 5 * ae / 6, y: F - ye },
          { x: X + ae, y: F },
          { x: X + 5 * ae / 6, y: F + ye },
          { x: X + 2 * ae / 3, y: F + ye }
        ], ne.label.x = ne.x, ne.label.y = ne.y;
      }
    });
  }
  function ee(Z, ie) {
    return d.mapValues(d.pick(Z, ie), Number);
  }
  function ue(Z) {
    var ie = {};
    return Z && Object.entries(Z).forEach(([ne, Q]) => {
      typeof ne == "string" && (ne = ne.toLowerCase()), ie[ne] = Q;
    }), ie;
  }
  return za;
}
var Ha, lf;
function TM() {
  if (lf) return Ha;
  lf = 1;
  let e = it(), t = Mt().Graph;
  Ha = {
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
  return Ha;
}
var Ua, uf;
function OM() {
  return uf || (uf = 1, Ua = "1.1.8"), Ua;
}
var qa, cf;
function AM() {
  return cf || (cf = 1, qa = {
    graphlib: Mt(),
    layout: MM(),
    debug: TM(),
    util: {
      time: it().time,
      notime: it().notime
    },
    version: OM()
  }), qa;
}
var RM = AM();
const df = /* @__PURE__ */ KI(RM), qi = 26, ff = 26, DM = 120;
function Nv(e) {
  const t = [{ id: "result", label: "Finished" }];
  return (e.child_interface?.error_schema != null || e.error_schema != null) && t.push({ id: "failed", label: "Failed" }), t;
}
function us(e) {
  if (!up(e.kind)) return !1;
  const n = (e.config || {}).flow_ref;
  if (!n || typeof n != "object" || Array.isArray(n)) return !1;
  const i = n;
  return i.kind === "flow" && typeof i.id == "string" && i.id.length > 0 && typeof i.version == "number" && Number.isInteger(i.version) && i.version > 0;
}
function Ht(e) {
  return us(e) ? Nv(e).filter((t) => t.id !== qt.id) : Yr(e.kind, e.ref).filter((t) => t.id !== qt.id);
}
function PM(e) {
  return (us(e) ? void 0 : Uo(e.kind, e.ref).continuation) || Ht(e)[0]?.id || void 0;
}
function _u(e) {
  return us(e) ? Nv(e).some((t) => t.id === qt.id) : Yr(e.kind, e.ref).some((t) => t.id === qt.id);
}
function Yt(e) {
  const t = Ht(e);
  return Lh(t, _u(e));
}
function Iv(e) {
  return !!e && Number.isFinite(e.x) && Number.isFinite(e.y);
}
function $l(e, t, n, i) {
  const o = e.positions[t];
  return Iv(o) ? o : i[t] ? i[t] : { x: 60 + n % 4 * 280, y: 60 + Math.floor(n / 4) * 170 };
}
function sn(e, t = "TB") {
  const i = Object.keys(e.nodes).some((r) => !Iv(e.positions[r])) ? Tv(e, t) : {}, o = {};
  return Object.values(e.nodes).forEach((r, s) => {
    o[r.id] = $l(e, r.id, s, i);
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
  return Number.isFinite(i) || (i = 0, o = 0, r = ii, s = yi), {
    x: i - qi,
    y: o - qi - ff,
    width: r - i + qi * 2,
    height: s - o + qi * 2 + ff
  };
}
function cs(e, t, n) {
  const i = n || LM(e), o = {}, r = [], s = Object.values(e.nodes).filter((a) => Ho(a.kind) || a.kind === "cycle").map((a) => a.id).sort();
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
  const u = i[t], d = (h, y, k) => {
    const g = Yt(e.nodes[h]);
    s = Math.min(s, y), a = Math.min(a, k), l = Math.max(l, y + g.width), c = Math.max(c, k + g.height);
  };
  u && d(t, u.x, u.y);
  for (const h of n) {
    if (h === o) continue;
    const y = i[h];
    y && d(h, y.x, y.y);
  }
  Number.isFinite(s) || (s = 0, a = 0, l = ii, c = yi);
  const f = o && e.nodes[o] ? Yt(e.nodes[o]) : null;
  return {
    x: s - r,
    y: a - r,
    width: Math.max(l - s + r * 2, f?.width || 0),
    height: Math.max(c - a + r * 2, f?.height || 0)
  };
}
function FM(e, t, n, i = { width: ii, height: yi }) {
  const o = Math.max(n.x, n.x + n.width - i.width), r = Math.max(n.y, n.y + n.height - i.height);
  return {
    x: Math.min(Math.max(e, n.x), o),
    y: Math.min(Math.max(t, n.y), r)
  };
}
function Mv(e, t, n, i) {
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
function Tv(e, t, n) {
  const i = Object.keys(e.nodes);
  if (!i.length) return {};
  const o = {}, r = zM(e, i).map((h) => {
    const y = new Set(h), k = new df.graphlib.Graph();
    k.setGraph({ rankdir: t, nodesep: 48, ranksep: 84, marginx: 0, marginy: 0 }), k.setDefaultEdgeLabel(() => ({}));
    for (const b of h) k.setNode(b, Yt(e.nodes[b]));
    const g = /* @__PURE__ */ new Set();
    for (const b of Object.values(e.edges)) {
      if (!y.has(b.source_id) || !y.has(b.target_id)) continue;
      const P = `${b.source_id}->${b.target_id}`;
      g.has(P) || (g.add(P), k.setEdge(b.source_id, b.target_id));
    }
    df.layout(k);
    let E = 1 / 0, x = 1 / 0, $ = -1 / 0, m = -1 / 0;
    const M = {};
    for (const b of h) {
      const P = k.node(b);
      if (!P) continue;
      const I = P.x - P.width / 2, R = P.y - P.height / 2;
      M[b] = { x: I, y: R }, E = Math.min(E, I), x = Math.min(x, R), $ = Math.max($, I + P.width), m = Math.max(m, R + P.height);
    }
    for (const b of Object.values(M))
      b.x -= E, b.y -= x;
    return { ids: h, local: M, width: $ - E, height: m - x };
  }), s = Math.max(0.01, n?.minZoom || 1), a = Math.max(Tr, (n?.width || 1200) / s - 80), l = Math.max(yi, (n?.height || 800) / s - 80), c = a <= Tr + 8 ? 6 : Math.max(12, Math.min(48, Math.floor(Math.min(a, l) * 0.04)));
  let u = 40, d = 40, f = 0;
  for (const h of r)
    if (t === "TB") {
      u > 40 && u + h.width > 40 + a && (u = 40, d += f + c, f = 0);
      for (const y of h.ids) o[y] = { x: Math.round(u + h.local[y].x), y: Math.round(d + h.local[y].y) };
      u += h.width + c, f = Math.max(f, h.height);
    } else {
      d > 40 && d + h.height > 40 + l && (d = 40, u += f + c, f = 0);
      for (const y of h.ids) o[y] = { x: Math.round(u + h.local[y].x), y: Math.round(d + h.local[y].y) };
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
function Ov(e, t, n = "TB", i, o = !1, r = {}) {
  const s = [], a = Object.values(e.nodes), l = sn(e, n), c = {};
  for (const b of Object.values(e.edges)) (c[b.source_id] ||= []).push(b);
  const u = Object.values(e.notes);
  u.forEach((b, P) => {
    if (b.kind !== "frame") return;
    const I = $l(e, b.id, P, {}), R = I.width || b.width || qM, A = I.height || b.height || WM;
    s.push({
      id: b.id,
      type: "wfFrame",
      ariaLabel: `Frame: ${b.text || "Untitled frame"}`,
      focusable: !0,
      position: { x: I.x, y: I.y },
      data: { text: b.text, kind: "frame", width: R, height: A, color: b.color },
      zIndex: 0,
      style: { width: `${R}px`, height: `${A}px` }
    });
  });
  const { containers: d } = cs(e, l, c);
  for (const b of d) {
    const P = e.nodes[b.id];
    s.push({
      id: `__box_${b.id}`,
      type: "wfContainer",
      position: { x: b.box.x, y: b.box.y },
      class: "wf-container-node",
      data: {
        kind: b.kind,
        label: tt(P.title, P.ref),
        icon: Uo(b.kind).icon
      },
      zIndex: 0,
      selectable: !1,
      draggable: !1,
      focusable: !1,
      style: {
        width: `${b.box.width}px`,
        height: `${b.box.height}px`,
        pointerEvents: "none"
      }
    });
  }
  u.forEach((b, P) => {
    if (b.kind === "frame") return;
    const I = $l(e, b.id, P, {}), R = I.width || b.width || HM, A = I.height || b.height || UM;
    s.push({
      id: b.id,
      type: "wfNote",
      ariaLabel: `Note: ${b.text || "Empty note"}`,
      focusable: !0,
      position: { x: I.x, y: I.y },
      data: { text: b.text, kind: "note", width: R, height: A, color: b.color },
      zIndex: 0,
      style: { width: `${R}px`, height: `${A}px` }
    });
  });
  let f = 0;
  for (const b of a) {
    if (b.kind === "error") continue;
    const P = l[b.id];
    if (!P) continue;
    const I = Yt(b);
    f = Math.max(f, P.x + I.width);
  }
  const h = {};
  a.forEach((b) => {
    const P = Uo(b.kind, b.ref), I = l[b.id], R = pi(b.kind) ? b.kind : void 0, A = !!R || b.pinned === !0 || !!b.boundary, V = us(b), T = Ht(b), J = _u(b), _ = c[b.id] || [], N = _.map((ue) => ue.source_port || ""), S = J && _.some((ue) => Lt(ue.source_port)), D = tt(b.title, b.ref), L = t?.node[b.id] || "idle", q = t?.durationMs?.[b.id], te = q != null ? Ul(q) : void 0, ee = ZC(b, V);
    h[b.id] = YM(T, R, J, n), s.push({
      id: b.id,
      type: "wfNode",
      ariaLabel: `${P.label} step: ${D}${L === "idle" ? "" : `, status ${L}`}`,
      focusable: !0,
      position: { x: I.x, y: I.y },
      zIndex: 1,
      data: {
        id: b.id,
        kind: b.kind,
        kindLabel: P.label,
        title: D,
        ref: b.ref_label || b.ref || "",
        icon: b.icon || P.icon,
        hueVar: P.hueVar,
        runStatus: L,
        runDurationLabel: te,
        outPorts: T,
        failedPort: J,
        failedWired: S,
        wiredPorts: N,
        pinned: A,
        pinnedOutput: r.pinnedOutputIds?.has(b.id) === !0,
        boundaryRole: R,
        direction: n,
        awaitingLabel: "Waiting for review",
        awaitingIcon: "tabler:hourglass",
        answerRoute: L === "awaiting" ? t?.answerRoute?.[b.id] : void 0,
        sub: V ? ee : void 0,
        summary: ee,
        issue: i?.get(b.id)
      }
    });
  });
  const y = new Set(a.map((b) => b.id)), k = Object.values(e.edges).filter(
    (b) => y.has(b.source_id) && y.has(b.target_id)
  ), g = /* @__PURE__ */ new Map();
  for (const b of k) {
    const P = g.get(b.target_id) || [];
    P.push(b), g.set(b.target_id, P);
  }
  let E = 0;
  const x = /* @__PURE__ */ new Map();
  for (const b of k) {
    if (n !== "TB") continue;
    const P = l[b.source_id], I = l[b.target_id], R = e.nodes[b.target_id];
    if (!P || !I || !R || R.kind === "error") continue;
    if (Ar(b.source_port, R.kind) === "false" && R.kind === "finish" && I.y - P.y > 150 && Math.abs(P.x - I.x) < 160) {
      const V = E++;
      x.set(b.id, {
        laneX: f + 26 + V * 24,
        landOffset: 18 + V * 8
      });
    }
  }
  const $ = /* @__PURE__ */ new Map();
  for (const [b, P] of g) {
    const I = e.nodes[b];
    if (n !== "TB" || !I || I.kind !== "finish" || P.length < 2) continue;
    const R = [...P].sort((T, J) => {
      const _ = x.has(T.id) ? 1 : 0, N = x.has(J.id) ? 1 : 0;
      return _ !== N ? _ - N : (l[T.source_id]?.y || 0) - (l[J.source_id]?.y || 0);
    }), A = Math.min(34, Math.floor(140 / Math.max(1, R.length - 1))), V = -Math.round((R.length - 1) * A / 2);
    R.forEach((T, J) => {
      $.set(T.id, V + J * A);
    });
  }
  const m = f + 28 + E * 24, M = [];
  for (const b of k) {
    const P = e.nodes[b.source_id], I = e.nodes[b.target_id], R = Fl(e, b), A = Xr(I), V = zl(I, A), T = !b.transform && YI(R, A) === "needs-mapping", J = XI(b, A, R), _ = tt(P.title, P.ref), N = tt(I.title, I.ref), S = Lt(b.source_port) ? "Failed" : Ht(P).find((ae) => ae.id === (b.source_port || ""))?.label, D = `Connection from ${_}${S ? `, ${S} output` : ""} to ${N}`, L = Ar(b.source_port, I.kind), q = x.get(b.id), te = `${b.source_id}:${b.source_port || ""}`, ee = r.focusPortKey || null, ue = r.focusNodeId || (ee ? ee.split(":")[0] : null), Z = !!ee && ee === te, ie = !!ue && (b.source_id === ue || b.target_id === ue), ne = t?.edge[b.id], X = !!t && ne !== "done" && ne !== "active" || !!ee && !Z || !ee && !!ue && !ie, F = Z || !ee && ie;
    M.push(XM(
      b,
      t,
      !o && T,
      o ? [] : J.unmappedRequired,
      n,
      {
        sources: h[b.source_id]?.sources,
        targets: h[b.target_id]?.targets
      },
      !o && V,
      D,
      {
        tone: L,
        targetKind: I.kind,
        busX: L === "err" ? m : void 0,
        bypassLaneX: q?.laneX,
        bypassLandOffset: q?.landOffset,
        targetOffset: $.get(b.id),
        runPill: GM(b, t),
        dimmed: X,
        highlighted: F
      }
    ));
  }
  return { flowNodes: s, flowEdges: M };
}
function YM(e, t, n = !1, i = "TB") {
  const o = t === "start" ? [] : i === "LR" || t === "error" ? ["in-left"] : ["in-top"], r = e.length > 1 || (e[0]?.id ?? "") !== "", s = t !== "finish" && t !== "error", a = s ? r ? e.map((l) => l.id) : [i === "LR" ? "out-right" : "out-bottom"] : [];
  return s && n && a.push(qt.id), { sources: a, targets: o };
}
function pf(e, t, n) {
  const i = e || n;
  return !t || t.includes(i) ? i : t.includes(n) ? n : t[0] ?? n;
}
function XM(e, t, n = !1, i = [], o = "TB", r, s = !1, a, l = {}) {
  const c = t?.edge[e.id] === "active", u = t?.edge[e.id] === "done", d = l.tone || Ar(e.source_port, l.targetKind), f = ["wf-edge", `wf-edge--tone-${d}`];
  c ? f.push("wf-edge--active") : u ? f.push("wf-edge--done") : n && f.push("wf-edge--needs-map"), i.length && f.push("wf-edge--unmapped-required"), s && f.push("wf-edge--contract-unavailable"), l.dimmed && f.push("wf-edge--dim"), l.highlighted && f.push("wf-edge--highlight");
  const h = o === "LR" || l.targetKind === "error" ? "in-left" : "in-top", y = {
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
  return y.sourceHandle = pf(
    e.source_port,
    r?.sources,
    o === "LR" ? "out-right" : "out-bottom"
  ), y.targetHandle = pf(
    e.target_port,
    r?.targets,
    h
  ), y;
}
function Br(e) {
  return e.toLowerCase().replace(/[^a-z0-9]+/g, "");
}
function KM(e) {
  const t = e.match === "exact" ? "the names match" : `“${e.sourceName}” is the same field name`, n = e.typed ? "the types are compatible" : "the upstream type isn’t declared, so type wasn’t checked";
  return `${e.title} ← ${e.expr} · ${t} and ${n}.`;
}
function ZM(e, t) {
  return lv(e, t).map((i) => ({ name: i.name, expr: i.expr, type: i.type || "any" }));
}
function hf(e, t) {
  const n = Br(e.key), i = e.type || "any";
  return t.filter((o) => Br(o.name) === n && mu(o.type, i));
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
  const i = wi(t);
  if (!i.length || !vo(t))
    return { status: "skip", fields: [], transform: "", unresolved: [] };
  const o = ZM(e, n), r = [], s = [];
  for (const l of i) {
    const c = hf(l, o);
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
        candidates: (c.length > 1 ? c : hf(l, o)).map((d) => d.expr)
      });
    }
  }
  if (r.length)
    return { status: "ambiguous", fields: [], transform: "", unresolved: r };
  if (!s.length)
    return { status: "skip", fields: [], transform: "", unresolved: [] };
  const a = s.map((l) => ({ key: l.key, mode: "expr", value: l.expr }));
  return { status: "auto", fields: s, transform: kl(a), unresolved: [] };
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
      Yo(o.id),
      jo({
        id: r,
        kind: "branch",
        title: "Condition",
        config: { predicate: n.predicate }
      }),
      Go({
        id: s,
        source_id: o.source_id,
        target_id: r,
        source_port: o.source_port
      }),
      Go({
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
  if (!a || s[o] === a || Mv(e, r[o], r) === a) return null;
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
  if (!kv(a, Object.values(e.edges))) return null;
  const l = gt(), c = [Go({
    id: l,
    source_id: t.source,
    target_id: t.target,
    source_port: r,
    target_port: s
  })], u = oT(e, t, n);
  u && c.push(_t(t.target, u.x, u.y));
  const d = e.nodes[t.source], f = e.nodes[t.target], h = Fl(e, { source_id: t.source, source_port: t.sourceHandle || void 0 });
  let y = Xr(f);
  const k = Pw(h, f);
  k && f && (c.push(Sp(f.id, { config: { ...f.config || {}, output_schema: k } })), y = k);
  const g = eT(h, y, "output"), E = d ? Yr(d.kind, d.ref) : [], x = !!d && E.some((m) => m.id === "failed");
  let $ = k ? "adopt-finish" : zl(f, y) ? "contract-unavailable" : "plain";
  return !k && $ !== "contract-unavailable" && g.status === "auto" ? (c.push(wr(l, { transform: g.transform })), $ = "auto") : !k && $ !== "contract-unavailable" && g.status === "ambiguous" && ($ = "ambiguous"), { edgeId: l, cmds: c, action: $, result: g, sourceId: t.source, targetId: t.target, sourceSchema: h, targetSchema: y, sourceFailureAvailable: x };
}
function iT(e, t, n, i, o) {
  const r = e.edges[t];
  if (!r) return null;
  const s = { ...e }, a = [...i, Yo(t)];
  Rr(s, a);
  const l = s.nodes[n];
  if (!l || pi(l.kind)) return null;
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
    cmds: [Yo(t), ...d.cmds]
  } : null;
}
function sT(e) {
  const { engine: t, apply: n, select: i, layoutDir: o, viewingRun: r } = e, s = G(null), a = G(""), l = G(null), c = G(null), u = Pl(/* @__PURE__ */ new Map()), d = G(0);
  function f() {
    d.value++;
  }
  function h() {
    return { stroke: s.value === "error" ? "var(--wf-danger)" : s.value === "warn" ? "var(--wf-amber)" : s.value === "ok" ? "var(--p-success-500)" : "var(--wf-line-strong)", strokeWidth: 2, strokeDasharray: "4 3" };
  }
  function y(_) {
    if (!kv(_, Object.values(t.doc.edges)))
      return s.value = "error", a.value = _.source && _.source === _.target ? "A step can’t connect to itself." : "These steps are already connected.", "error";
    const N = t.doc.nodes[_.target || ""], S = Fl(t.doc, { source_id: _.source || "", source_port: _.sourceHandle || void 0 }), D = Xr(N);
    if (zl(N, D))
      return s.value = "warn", a.value = "Input fields are still loading — connect to keep the route visible.", "warn";
    const L = bu(S, D);
    return L.status === "error" ? (s.value = "warn", a.value = "Needs a mapping — connect, then describe what flows here.", "warn") : (s.value = L.status, a.value = "", L.status);
  }
  function k(_) {
    return "id" in _ ? !0 : r.value ? !1 : y(_) !== "error";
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
    const N = Vr(t.doc, _, o.value);
    N && E(N);
  }
  function $(_) {
    if (g(), r.value || !_?.edge?.id || !_?.connection) return;
    const N = rT(t.doc, String(_.edge.id), _.connection, o.value);
    N && E(N);
  }
  function m() {
    c.value = null, f();
  }
  function M() {
    const _ = !!c.value || u.size > 0;
    c.value = null, u.clear(), _ && f();
  }
  function b(_) {
    const N = c.value;
    if (!N) return;
    const S = nT(t.doc, N, _);
    S && (S.commands.length && n(S.commands, S.refit), S.select && i(S.select.kind, S.select.id), c.value = null, f());
  }
  function P() {
    const _ = c.value;
    _ && (i("edge", _.id), c.value = null, f());
  }
  function I(_) {
    u.delete(_) && f();
  }
  function R(_) {
    i("edge", _), u.delete(_) && f();
  }
  function A(_) {
    for (const N of [...u.keys()])
      _.has(N) || u.delete(N);
    c.value && !_.has(c.value.id) && (c.value = null);
  }
  function V(_) {
    for (const N of _) {
      const S = String(N.id), D = c.value?.id === S ? "wf-edge--pending" : u.has(S) ? "wf-edge--auto" : "";
      if (!D) continue;
      const L = typeof N.class == "string" ? N.class : "";
      N.class = L ? `${L} ${D}` : D;
    }
  }
  function T() {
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
    onConnectEnd: T,
    onCanvasMouseMove: J,
    // intent-edge
    pendingEdge: c,
    autoMapped: u,
    intentRev: d,
    dismissPending: m,
    clearIntentOverlays: M,
    acceptPending: b,
    openPendingMapper: P,
    dismissAutoMapped: I,
    openAutoMapped: R,
    pruneIntent: A,
    decorateEdges: V
  };
}
const $u = 28, Av = 8;
function aT(e, t = $u, n = Av) {
  const i = (e % n + n) % n;
  return { dx: i * t, dy: i * t };
}
const Rv = 64;
function lT(e, t, n = Rv) {
  return Math.abs(e.x - t.x) < n && Math.abs(e.y - t.y) < n;
}
function uT(e, t, n = $u, i = Rv, o = 40) {
  let r = { x: e.x, y: e.y }, s = 0;
  for (; s < o && t.some((a) => lT(r, a, i)); )
    r = { x: r.x + n, y: r.y + n }, s++;
  return r;
}
function cT(e, t, n = 20) {
  return e.x < t.x + t.width + n && e.x + e.width + n > t.x && e.y < t.y + t.height + n && e.y + e.height + n > t.y;
}
function dT(e, t, n, i = $u, o = 20, r = 24) {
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
      const m = s(), M = l.value?.getBoundingClientRect(), b = M ? M.width / 2 : 400, P = M ? M.height / 2 : 260;
      return { x: Math.round((b - m.x) / m.zoom), y: Math.round((P - m.y) / m.zoom) };
    } catch {
      return { x: 200, y: 160 };
    }
  }
  const u = G(0);
  function d() {
    return Object.values(sn(t.doc, n.value));
  }
  function f(m = sn(t.doc, n.value)) {
    return Object.entries(m).flatMap(([M, b]) => {
      const P = t.doc.nodes[M];
      if (!P) return [];
      const I = Yt(P);
      return [{ x: b.x, y: b.y, width: I.width, height: I.height }];
    });
  }
  function h() {
    const m = c(), { dx: M, dy: b } = aT(u.value);
    return u.value = (u.value + 1) % Av, uT({ x: m.x + M, y: m.y + b }, d());
  }
  function y(m, M, b = {}) {
    const P = M ? (u.value = 0, M) : h(), I = gt(), R = [
      jo({
        id: I,
        kind: m.kind,
        title: m.title,
        ref: m.ref
      }),
      _t(I, P.x, P.y)
    ], V = (b.edge ? iT(t.doc, b.edge, I, R, n.value) : null) ?? (b.bodyParent ? [...R, Go({ id: gt(), source_id: b.bodyParent, target_id: I, source_port: "body" })] : R);
    return i(V), o("node", I), I;
  }
  function k(m) {
    const M = m ? (u.value = 0, m) : h(), b = gt();
    i([el({ id: b, text: "" }), _t(b, M.x, M.y)]), o("note", b);
  }
  function g(m) {
    const M = m ? (u.value = 0, m) : h(), b = gt();
    i([
      el({ id: b, text: "Frame", kind: "frame", color: "slate" }),
      _t(b, M.x, M.y, 420, 280)
    ]), o("note", b);
  }
  an(tv, (m, M, b, P, I) => {
    t.recordLayoutEcho(m, M, b), i([_t(m, M, b, P, I)]);
  });
  function x(m) {
    m.preventDefault();
    const M = m.dataTransfer?.getData("application/wf-item");
    if (!M) return;
    let b = { x: 200, y: 160 };
    try {
      b = a({ x: m.clientX, y: m.clientY });
    } catch {
    }
    if (M === "note:new") {
      k(b);
      return;
    }
    if (M === "frame:new") {
      g(b);
      return;
    }
    const P = r.value.find((T) => T.paletteId === M);
    if (!P) return;
    const I = sn(t.doc, n.value), R = Mv(t.doc, b, I), A = Yt({ kind: P.kind, title: P.title }), V = R ? b : dT(b, A, f(I));
    y(P, V, { edge: fT(m.target) ?? void 0, bodyParent: R || void 0 });
  }
  function $(m) {
    m.preventDefault(), m.dataTransfer && (m.dataTransfer.dropEffect = "copy");
  }
  return { canvasEl: l, placeItem: y, placeNote: k, placeFrame: g, onDrop: x, onDragOver: $ };
}
const hT = /* @__PURE__ */ new Set(["INPUT", "TEXTAREA", "SELECT"]);
function Dv(e) {
  const t = e;
  if (!t) return !1;
  if (t.isContentEditable) return !0;
  const n = t.tagName;
  return typeof n == "string" && hT.has(n.toUpperCase());
}
function vT(e) {
  const t = !!(e.ctrlKey || e.metaKey);
  return t && (e.key === "k" || e.key === "K") ? "palette" : Dv(e.target) ? null : t && (e.key === "z" || e.key === "Z") ? e.shiftKey ? "redo" : "undo" : t && (e.key === "y" || e.key === "Y") ? "redo" : t && !e.shiftKey && (e.key === "c" || e.key === "C") ? "copy" : t && !e.shiftKey && (e.key === "v" || e.key === "V") ? "paste" : t && !e.shiftKey && (e.key === "d" || e.key === "D") ? "duplicate" : t && !e.shiftKey && (e.key === "a" || e.key === "A") ? "select-all" : t && e.key === "Enter" ? "run" : e.shiftKey && !t && (e.key === "1" || e.key === "!") ? "fit" : e.shiftKey && !t && (e.key === "2" || e.key === "@") ? "zoom-selection" : e.key === "Delete" || e.key === "Backspace" ? "delete" : e.key === "Escape" ? "escape" : null;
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
  } = e, y = G(null), k = G(!1);
  function g(b) {
    b.preventDefault(), b.stopPropagation();
  }
  function E(b) {
    return b.composedPath().some((P) => {
      const I = P;
      return typeof I.getAttribute == "function" && I.getAttribute("role") === "dialog";
    });
  }
  function x() {
    ze(() => {
      y.value?.querySelector(".wf-palette-search input")?.focus();
    });
  }
  function $(b) {
    if (E(b)) return;
    const P = (typeof b.composedPath == "function" ? b.composedPath()[0] : void 0) ?? b.target;
    if (Dv(P)) {
      b.key === "Escape" && (P.blur?.(), g(b));
      return;
    }
    if ((b.key === " " || b.code === "Space") && !b.ctrlKey && !b.metaKey && !b.altKey && !mT(P, y.value)) {
      k.value = !0, g(b);
      return;
    }
    const I = vT({ key: b.key, ctrlKey: b.ctrlKey, metaKey: b.metaKey, shiftKey: b.shiftKey, target: P });
    I === "delete" ? (g(b), t()) : I === "undo" ? (g(b), n("undo")) : I === "redo" ? (g(b), n("redo")) : I === "palette" ? (g(b), i.value = !0, x()) : I === "copy" ? c && (g(b), c()) : I === "paste" ? u && (g(b), u()) : I === "duplicate" ? d && (g(b), d()) : I === "select-all" ? f && (g(b), f()) : I === "run" ? h && (g(b), h()) : I === "fit" ? a && (g(b), a()) : I === "zoom-selection" ? l && o.value && (g(b), l()) : I === "escape" && (s?.() ? g(b) : o.value && (g(b), r()));
  }
  function m(b) {
    (b.key === " " || b.code === "Space") && (k.value = !1);
  }
  function M() {
    k.value = !1;
  }
  return je(() => {
    window.addEventListener("keyup", m), window.addEventListener("blur", M);
  }), rt(() => {
    window.removeEventListener("keyup", m), window.removeEventListener("blur", M);
  }), { rootEl: y, spacePanning: k, onKeyDown: $, onKeyUp: m, focusPaletteSearch: x };
}
function wT(e) {
  const { engine: t, workflowId: n, rev: i, runState: o, viewingRun: r, viewingNodeHeaders: s, rebuild: a, clearSelection: l, error: c, panelOpen: u, historyOpen: d } = e, f = G(null), h = G(null);
  let y = !1;
  function k() {
    f.value = null, r.value = null, s.value = [], o.value = pp(), l(), a();
  }
  async function g() {
    const F = f.value;
    if (!(!F || y)) {
      y = !0;
      try {
        const { run: ae, nodes: ye, errorRouted: Te } = await er(n, F);
        if (f.value !== F) return;
        h.value = ae;
        const be = Gw(ae.status);
        o.value = Ds(t.doc, ye, ae.status, Te), a(), !be && ae.status !== "completed" && (c.value = ae.error || `Run ${ae.status}.`);
      } catch (ae) {
        c.value = qe(ae, "Couldn’t refresh this run.");
      } finally {
        y = !1;
      }
    }
  }
  const E = [];
  try {
    const F = hr(`kickside.thread.${n}`, (ye) => {
      Ww(ye, n) && g();
    });
    typeof F == "function" && E.push(F);
    const ae = hr("@visibility", (ye) => {
      ye === !0 && g();
    });
    typeof ae == "function" && E.push(ae);
  } catch {
  }
  const x = G(!1), $ = G([]), m = G(!1), M = G("");
  async function b() {
    m.value = !0, M.value = "";
    try {
      const F = await Ja(n, 20);
      $.value = F, F.length && !h.value && (h.value = F[0]);
    } catch (F) {
      M.value = qe(F, "Couldn’t load runs.");
    } finally {
      m.value = !1;
    }
  }
  async function P() {
    if (!h.value)
      try {
        const F = await Ja(n, 1);
        F.length && !h.value && (h.value = F[0]);
      } catch {
      }
  }
  function I() {
    x.value = !x.value, x.value && (A.value = !1, d.value = !1, b());
  }
  async function R(F) {
    x.value = !1, k(), r.value = F, u.value = !0;
    try {
      const { run: ae, nodes: ye, errorRouted: Te } = await er(n, F.run_id);
      if (r.value?.run_id !== F.run_id) return;
      r.value = ae, h.value = ae, s.value = ye, o.value = Ds(t.doc, ye, ae.status, Te), a();
    } catch (ae) {
      c.value = qe(ae, "Couldn’t load this run.");
    }
  }
  const A = G(!1), V = G(!1), T = G({}), J = G(0), _ = G(""), N = G(!0), S = W(() => {
    i.value;
    const F = jw(t.doc);
    return F && t.doc.nodes[F] || null;
  }), D = W(() => {
    const F = S.value;
    return F ? (F.config || {}).input_schema ?? F.input_schema : void 0;
  });
  function L(F) {
    if (!F || typeof F != "object") return !1;
    const ae = F.properties;
    return !!ae && typeof ae == "object" && Object.keys(ae).length > 0;
  }
  const q = W(() => L(D.value)), te = W(() => !V.value && N.value);
  function ee(F) {
    r.value && k(), x.value = !1, d.value = !1, c.value = "", _.value = "", T.value = F, N.value = !0, J.value++, A.value = !0;
  }
  function ue() {
    if (o.value.active) {
      k();
      return;
    }
    ee({});
  }
  function Z() {
    A.value = !1;
  }
  async function ie(F) {
    let ae = {};
    try {
      const ye = await er(n, F.run_id);
      ye.input && (ae = ye.input);
    } catch {
    }
    ee(ae);
  }
  function ne(F) {
    T.value = F || {};
  }
  function Q(F) {
    N.value = F;
  }
  async function X() {
    const F = {};
    F.input = T.value || {}, _.value = "", V.value = !0;
    try {
      f.value = await eb(n, F), o.value = Ds(t.doc, [], "running"), A.value = !1, a(), await g();
    } catch (ae) {
      _.value = qe(ae, "Couldn’t start the run.");
    } finally {
      V.value = !1;
    }
  }
  return rt(() => {
    for (const F of E) F();
  }), {
    runId: f,
    latestRun: h,
    runsOpen: x,
    runRows: $,
    runsLoading: m,
    runsError: M,
    simOpen: A,
    simBusy: V,
    simInput: T,
    simInputKey: J,
    simError: _,
    simInputValid: N,
    startInputSchema: D,
    startHasFields: q,
    canRunSimulate: te,
    stopRun: k,
    loadRuns: b,
    seedLatestRun: P,
    toggleRuns: I,
    viewRun: R,
    openSim: ue,
    closeSim: Z,
    rerunSameInput: ie,
    onSimInput: ne,
    onSimValid: Q,
    runSimulate: X
  };
}
function vf(e, t, n = /* @__PURE__ */ new Set()) {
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
  return e ? pi(e.kind) || e.pinned === !0 || !!e.boundary : !0;
}
function Fo(e) {
  return e === void 0 ? e : JSON.parse(JSON.stringify(e));
}
function Pv(e, t, n, i) {
  const o = [...new Set(n)].filter((f) => !_T(e.nodes[f])), r = [...new Set(i)].filter((f) => !!e.notes[f]);
  if (!o.length && !r.length) return null;
  const s = new Set(o), a = sn(e, t), l = {}, c = o.map((f) => {
    const h = e.nodes[f], y = a[f] || e.positions[f] || { x: 120, y: 120 };
    return l[f] = { x: Math.round(y.x), y: Math.round(y.y) }, Fo(h);
  }), u = r.map((f) => {
    const h = e.notes[f], y = e.positions[f];
    return l[f] = {
      x: Math.round(y?.x ?? 120),
      y: Math.round(y?.y ?? 120),
      width: y?.width ?? h.width,
      height: y?.height ?? h.height
    }, Fo(h);
  }), d = Object.values(e.edges).filter((f) => s.has(f.source_id) && s.has(f.target_id)).map((f) => Fo(f));
  return { nodes: c, edges: d, notes: u, positions: l };
}
function Lv(e, t = 1) {
  const n = Math.max(1, t) * kT, i = /* @__PURE__ */ new Map(), o = [], r = [], s = [];
  for (const a of e.nodes) {
    const l = gt();
    i.set(a.id, l), r.push(l);
    const c = {
      id: l,
      kind: a.kind,
      title: a.title,
      ref: a.ref,
      config: a.config ? Fo(a.config) : void 0
    };
    for (const d of Kr)
      a[d] !== void 0 && (c[d] = Fo(a[d]));
    o.push(jo(c));
    const u = e.positions[a.id] || { x: 120, y: 120 };
    o.push(_t(l, u.x + n, u.y + n));
  }
  for (const a of e.notes) {
    const l = gt();
    s.push(l);
    const c = e.positions[a.id] || { x: 120, y: 120 };
    o.push(el({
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
    !l || !c || o.push(Go({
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
  const o = Pv(e, t, n, i);
  return o ? Lv(o, 1) : null;
}
async function gf(e, t, n, i) {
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
  function y() {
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
  }), { compact: a, narrow: l, inspectorVisible: c, togglePalette: y, openInspector: k, closeInspector: g, prepareCanvasAction: E };
}
const Bv = 0.7;
function Vv(e = 250, t = 0.2, n = 1) {
  const i = Number.isFinite(n) ? Math.max(1, n) : 1;
  return { padding: t, minZoom: Bv / i, maxZoom: 1 / i, duration: e };
}
function xT(e) {
  const t = G(null), n = G(null), i = G(null), o = W(() => (e.revision.value, t.value && e.doc().nodes[t.value] || null)), r = W(() => (e.revision.value, n.value && e.doc().edges[n.value] || null)), s = W(() => (e.revision.value, i.value && e.doc().notes[i.value] || null)), a = W(() => !!(o.value || r.value || s.value));
  function l(b, P) {
    t.value = b === "node" ? P : null, n.value = b === "edge" ? P : null, i.value = b === "note" ? P : null, e.openInspector();
  }
  function c() {
    t.value = null, n.value = null, i.value = null;
  }
  function u(b) {
    if (b.node.type === "wfContainer") return;
    const P = b.node.type === "wfNote" || b.node.type === "wfFrame";
    if (e.readOnly()) {
      P || l("node", b.node.id);
      return;
    }
    l(P ? "note" : "node", b.node.id);
  }
  function d(b) {
    e.readOnly() || l("edge", b.edge.id);
  }
  function f(b) {
    o.value && e.apply([Sp(o.value.id, b)]);
  }
  function h(b) {
    r.value && e.apply([wr(r.value.id, b)]);
  }
  function y(b) {
    s.value && e.apply([Db(s.value.id, b)]);
  }
  function k(b) {
    return b ? b.kind === "start" || b.kind === "finish" || b.kind === "error" || b.pinned === !0 || !!b.boundary : !1;
  }
  function g(b) {
    const P = e.doc().nodes[b];
    if (P) {
      if (k(P)) {
        e.reportError("Start, Finish, and Error steps are locked and can’t be deleted.");
        return;
      }
      e.confirmNodeRemoval(P, () => {
        e.readOnly() || !e.doc().nodes[P.id] || (t.value === P.id && c(), e.apply([hc(P.id)]));
      });
    }
  }
  function E() {
    o.value && g(o.value.id);
  }
  function x() {
    const b = r.value;
    b && (c(), e.apply([Yo(b.id)]));
  }
  function $(b) {
    e.readOnly() || !e.doc().edges[b] || (n.value === b && c(), e.apply([Yo(b)]));
  }
  function m() {
    const b = s.value;
    b && (c(), e.apply([vc(b.id)]));
  }
  function M() {
    if (e.readOnly()) return;
    const b = e.doc(), P = [...new Set(e.getMultiSelectedIds?.() || [])];
    if (P.length > 1) {
      const I = [], R = P.filter((T) => b.nodes[T] && k(b.nodes[T])).length, A = [];
      for (const T of P) {
        const J = b.nodes[T];
        if (J) {
          k(J) || I.push(J);
          continue;
        }
        b.notes[T] && A.push(T);
      }
      if (!I.length && !A.length) {
        R > 0 && e.reportError("Start, Finish, and Error steps are locked and can’t be deleted.");
        return;
      }
      const V = () => {
        if (e.readOnly()) return;
        const T = e.doc(), J = [];
        for (const _ of I)
          T.nodes[_.id] && J.push(hc(_.id));
        for (const _ of A)
          T.notes[_] && J.push(vc(_));
        c(), J.length && e.apply(J);
      };
      I.length > 1 && e.confirmBatchNodeRemoval ? e.confirmBatchNodeRemoval(I, V) : I.length >= 1 ? e.confirmNodeRemoval(I[0], V) : V();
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
    updateNote: y,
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
      return Lt(_.source_port) ? cp : ac(t.doc.nodes[_.source_id]);
  }), f = W(() => {
    n.value;
    const _ = o.value;
    return _ ? Xr(t.doc.nodes[_.target_id], d.value) : void 0;
  }), h = W(() => {
    n.value;
    const _ = o.value, N = _ ? t.doc.nodes[_.source_id] : null;
    return N ? tt(N.title, N.ref) : "";
  }), y = W(() => {
    n.value;
    const _ = o.value, N = _ ? t.doc.nodes[_.target_id] : null;
    return N ? tt(N.title, N.ref) : "";
  }), k = W(() => {
    n.value;
    const _ = i.value;
    if (!_) return;
    const N = Object.values(t.doc.edges).filter((S) => S.target_id === _.id);
    if (N.length === 1)
      return ac(t.doc.nodes[N[0].source_id]);
  }), g = W(() => {
    n.value;
    const _ = i.value;
    if (!_) return null;
    const N = WC(t.doc, _.id);
    if (!N) return null;
    const S = t.doc.nodes[N];
    return tt(S?.title, S?.ref) || "a Condition";
  }), E = W(() => (n.value, i.value ? r.value.node[i.value.id] : void 0)), x = W(() => {
    n.value;
    const _ = r.value.node;
    for (const N of Object.keys(t.doc.nodes))
      if (_[N] === "failed") return t.doc.nodes[N] || null;
    return null;
  }), $ = W(() => {
    const _ = x.value;
    return _ ? tt(_.title, _.ref) || "A step" : "";
  }), m = W(() => lc(s.value?.error)), M = W(() => m.value.generic ? "" : m.value.message), b = W(() => lc(a.value));
  function P() {
    const _ = x.value;
    _ && (u("node", _.id), c.value = !0);
  }
  const I = W(() => (n.value, { nodes: Object.keys(t.doc.nodes).length, edges: Object.keys(t.doc.edges).length }));
  function R(_, N) {
    return `${_} ${N}${_ === 1 ? "" : "s"}`;
  }
  const A = W(() => `${R(I.value.nodes, "step")} · ${R(I.value.edges, "connection")}`), V = W(() => (n.value, t.doc.canUndo)), T = W(() => (n.value, t.doc.canRedo)), J = W(() => (n.value, !l.value && I.value.nodes === 0 && Object.keys(t.doc.notes).length === 0));
  return {
    selectedEdgeUpstream: d,
    selectedEdgeDownstream: f,
    selectedEdgeSourceTitle: h,
    selectedEdgeTargetTitle: y,
    selectedNodeUpstream: k,
    selectedCombineConflict: g,
    selectedRunStatus: E,
    failedNode: x,
    failedNodeTitle: $,
    failedReason: M,
    runErrorView: m,
    errorView: b,
    openFailedDetails: P,
    counts: I,
    countLabel: A,
    canUndo: V,
    canRedo: T,
    isEmpty: J
  };
}
const NT = "Set a value or make it an input.", mf = {
  node_config_missing: `This step is missing required configuration. ${NT}`,
  branch_predicate_missing: "Set the condition."
};
function IT(e) {
  if (e.code === "branch_predicate_missing") return mf.branch_predicate_missing;
  const t = (e.message || "").trim();
  return t ? t.replace(/^node\s+\S+\s+/i, "").trim() || t : mf[e.code] || "This step isn’t ready to publish yet.";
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
      const E = await wp(n);
      d.value = E.reduce((x, $) => Math.max(x, $.version), 0);
    } catch {
    }
  }
  async function y() {
    if (!(!d.value || f.value)) {
      f.value = !0, o.value = "";
      try {
        const E = await Yl(n);
        Zr(Xl(E.title), E);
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
    exportDefinition: y,
    definitionEditSeq: k,
    doPublish: g
  };
}
const AT = "kickside-automation-manager", RT = "Triggers", DT = "Automations that run this Workflow. Add one, or pause and edit the ones already here.", El = "Publish this Workflow before adding a trigger";
function Fv(e) {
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
    closeSim: y,
    toggleRunsPanel: k
  } = e;
  let g = null, E = 0, x = !0;
  async function $(J = null) {
    u(), d(J), g?.dispose(), g = null;
    const _ = ++E;
    if (n.value = !0, await ze(), !x || _ !== E || !i.value) return;
    const N = await Ip(i.value, t, "Workflow", m, (S) => {
      c.value = S;
    });
    if (!x || _ !== E || !n.value) {
      N?.dispose();
      return;
    }
    g = N;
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
  function b() {
    o.value = !1, f();
  }
  function P(J = null) {
    if (!Fv(l.value)) {
      c.value = `${El}.`;
      return;
    }
    u(), d(J), r.value = !0, o.value = !1, s.value = !1, a.value = !1;
  }
  function I() {
    r.value = !1, f();
  }
  function R(J = null) {
    u(), d(J), h();
  }
  function A() {
    y(), f();
  }
  function V(J = null) {
    u(), s.value || d(J), k();
  }
  function T() {
    s.value = !1, f();
  }
  return {
    openShare: $,
    closeShare: m,
    toggleHistory: M,
    closeHistory: b,
    openAddTrigger: P,
    closeAddTrigger: I,
    openSim: R,
    closeRunDialog: A,
    toggleRuns: V,
    closeRuns: T
  };
}
function BT(e) {
  const { engine: t, layoutDir: n, viewingRun: i, canvasEl: o, apply: r, prepareCanvasAction: s, fitView: a, canvasFitOptions: l } = e;
  function c(h) {
    const y = h.nodes?.length ? h.nodes : [h.node], k = sn(t.doc, n.value), { parentOf: g, containers: E } = cs(t.doc, k), x = [];
    for (const $ of y) {
      if (!$) continue;
      let { x: m, y: M } = $.position;
      const b = g[String($.id)];
      if (b) {
        const P = E.find((I) => I.id === b);
        if (P) {
          const I = VM(t.doc, b, P.members, k, String($.id)), R = t.doc.nodes[String($.id)];
          ({ x: m, y: M } = FM(m, M, I, R ? Yt(R) : void 0));
        }
      }
      t.recordLayoutEcho(String($.id), m, M), x.push(_t(String($.id), m, M));
    }
    r(x);
  }
  async function u(h = t.doc.direction) {
    if (i.value) return;
    await s();
    const y = o.value?.getBoundingClientRect(), k = Tv(t.doc, h, y ? {
      width: y.width,
      height: y.height,
      minZoom: Bv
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
        const b = m ? M.id : i.value === "LR" ? "out-right" : "out-bottom";
        g.push({
          key: JSON.stringify([E.id, b]),
          nodeId: E.id,
          handle: b,
          label: `${x} — ${M.label || "Output"}`
        });
      }
      _u(E) && g.push({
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
  function y() {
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
    closeConnections: y,
    createConnection: k
  };
}
const Dt = 8, zT = 196, HT = 148, UT = 196, qT = 132, yf = 264, wf = 344;
function bf(e) {
  if (!e || typeof e != "object" || "touches" in e) return !1;
  const t = e;
  return typeof t.clientX == "number" && typeof t.clientY == "number";
}
function Wi(e, t, n, i) {
  const o = Number.isFinite(e) ? e : Dt, r = Number.isFinite(t) ? t : Dt, s = typeof window < "u" && typeof window.innerWidth == "number" && window.innerWidth > 0 ? window.innerWidth : o + n + Dt, a = typeof window < "u" && typeof window.innerHeight == "number" && window.innerHeight > 0 ? window.innerHeight : r + i + Dt, l = Math.max(Dt, s - n - Dt), c = Math.max(Dt, a - i - Dt);
  return {
    x: Math.max(Dt, Math.min(o, l)),
    y: Math.max(Dt, Math.min(r, c))
  };
}
function kf(e) {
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
  } = e, f = G(null), h = G(null), y = G(null), k = G(null), g = G(null);
  let E = null, x = null, $ = null, m = !1;
  function M(ee) {
    t.value || (ee.preventDefault(), ee.stopPropagation(), h.value = null, g.value = null, x = null, E = { x: ee.clientX, y: ee.clientY }, f.value = Wi(ee.clientX, ee.clientY, UT, qT), ze(() => kf(y.value)));
  }
  function b(ee) {
    M(ee);
  }
  function P(ee) {
    if (bf(ee.event)) {
      if (ee.node.type === "wfFrame" || ee.node.type === "wfNote") {
        M(ee.event);
        return;
      }
      if (ee.node.type === "wfNode") {
        if (t.value) return;
        ee.event.preventDefault(), ee.event.stopPropagation(), f.value = null, E = null, g.value = null, x = null, d?.(ee.node.id);
        const ue = Wi(ee.event.clientX, ee.event.clientY, zT, HT);
        h.value = { x: ue.x, y: ue.y, nodeId: ee.node.id }, ze(() => kf(k.value));
      }
    }
  }
  function I() {
    f.value = null, E = null;
  }
  function R() {
    h.value = null;
  }
  function A(ee) {
    if (ee.key === "Escape") {
      ee.preventDefault(), ee.stopPropagation(), R(), I();
      return;
    }
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(ee.key)) return;
    const ue = ee.currentTarget;
    if (!ue) return;
    const Z = Array.from(ue.querySelectorAll('[role="menuitem"]:not(:disabled)'));
    if (!Z.length) return;
    ee.preventDefault(), ee.stopPropagation();
    const ne = ue.getRootNode()?.activeElement ?? document.activeElement, Q = Z.findIndex((F) => F === ne || F === ee.target);
    let X = 0;
    ee.key === "ArrowDown" ? X = Q >= 0 ? (Q + 1) % Z.length : 0 : ee.key === "ArrowUp" ? X = Q >= 0 ? (Q - 1 + Z.length) % Z.length : Z.length - 1 : ee.key === "Home" ? X = 0 : ee.key === "End" && (X = Z.length - 1), Z[X]?.focus();
  }
  function V() {
    const ee = E || f.value;
    if (!ee) return { x: 0, y: 0 };
    const ue = o({ x: ee.x, y: ee.y });
    return { x: Math.round(ue.x), y: Math.round(ue.y) };
  }
  function T() {
    I(), i.value = !0, l();
  }
  function J() {
    const ee = V();
    I(), s(ee);
  }
  function _() {
    const ee = V();
    I(), a(ee);
  }
  function N(ee) {
    m = !1, $ = ee?.nodeId && ee?.handleType === "source" ? { node: ee.nodeId, handle: ee.handleId ?? void 0 } : null;
  }
  function S(ee) {
    m = !0, c(ee);
  }
  function D(ee) {
    u();
    const ue = $;
    if ($ = null, m || !ue || t.value || !bf(ee)) return;
    const Z = ee.target;
    if (!Z || !Z.classList.contains("vue-flow__pane")) return;
    f.value = null, E = null, h.value = null, x = { x: ee.clientX, y: ee.clientY };
    const ie = Wi(ee.clientX, ee.clientY, yf, wf);
    g.value = { x: ie.x, y: ie.y, source: ue.node, sourceHandle: ue.handle };
  }
  function L(ee, ue) {
    if (t.value) return;
    f.value = null, E = null, h.value = null, x = { x: ue.x, y: ue.y };
    const Z = Wi(ue.x, ue.y, yf, wf);
    g.value = { x: Z.x, y: Z.y, edgeId: ee };
  }
  function q() {
    g.value = null, x = null;
  }
  function te(ee) {
    const ue = g.value, Z = x || ue;
    if (!ue || !Z) return;
    q();
    const ie = o({ x: Z.x, y: Z.y }), ne = { x: Math.round(ie.x), y: Math.round(ie.y) };
    if (ue.edgeId) {
      r(ee, ne, { edge: ue.edgeId });
      return;
    }
    const Q = r(ee, ne);
    ue.source && c({ source: ue.source, sourceHandle: ue.sourceHandle ?? null, target: Q, targetHandle: null });
  }
  return {
    paneMenu: f,
    nodeMenu: h,
    paneMenuEl: y,
    nodeMenuEl: k,
    openPaneMenu: M,
    onPaneContextMenu: b,
    onNodeContextMenu: P,
    closePaneMenu: I,
    closeNodeMenu: R,
    onMenuKeyDown: A,
    menuAddStep: T,
    menuAddNote: J,
    menuAddFrame: _,
    dropPicker: g,
    openEdgeInsertPicker: L,
    onConnectStart: N,
    onConnect: S,
    onConnectEnd: D,
    closeDropPicker: q,
    dropPickerPick: te
  };
}
function _f(e, t, n, i, o = 12, r = 14) {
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
  let l = _f(a[0], t, n, i, r, s), c = Number.POSITIVE_INFINITY;
  for (const u of a) {
    const d = _f(u, t, n, i, r, s), f = jT(d, n, i, s), h = o.reduce((g, E) => g + GT(f, E), 0), y = (d.left - e.left) ** 2 + (d.top - e.top) ** 2, k = h * 1e6 + y;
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
  } = e, h = G(null), y = Pl(/* @__PURE__ */ new Map()), k = G(0);
  Ne(l, () => {
    for (const R of [...y.keys()]) u.has(R) || y.delete(R);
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
    g(y.get(R), A) || (y.set(R, A), k.value++);
  }
  function $(R) {
    const A = o(R);
    if (!A) return null;
    const V = A.computedPosition || A.position, T = A.dimensions || { width: 180, height: 64 };
    return V ? { x: V.x + (T.width || 180) / 2, y: V.y + (T.height || 64) / 2 } : null;
  }
  function m(R) {
    const A = r();
    return n.value.flatMap((V) => {
      const T = o(V.id);
      if (!T) return [];
      const J = T.computedPosition || T.position, _ = T.dimensions || { width: 180, height: 64 };
      if (!J) return [];
      const N = R.left + A.x + J.x * A.zoom, S = R.top + A.y + J.y * A.zoom;
      return [{
        left: N,
        top: S,
        right: N + (_.width || 180) * A.zoom,
        bottom: S + (_.height || 64) * A.zoom
      }];
    });
  }
  function M(R, A, V) {
    const T = $(R), J = $(A);
    if (!T || !J) return null;
    const _ = i.value?.getBoundingClientRect(), N = r(), S = (T.x + J.x) / 2, D = (T.y + J.y) / 2, L = { left: (_?.left || 0) + N.x + S * N.zoom, top: (_?.top || 0) + N.y + D * N.zoom };
    return _ ? {
      ...YT(L, _, V.width, V.height, m(_)),
      maxHeight: Math.max(80, _.height - 24)
    } : { ...L, maxHeight: Math.max(80, window.innerHeight - 24) };
  }
  const b = W(() => {
    s.value, a.value, l.value, k.value;
    const R = c.value;
    return R ? M(R.sourceId, R.targetId, h.value || { width: 300, height: 1 }) : null;
  }), P = W(() => {
    s.value, a.value, l.value, k.value;
    const R = [];
    for (const A of u.values()) {
      if (!t.doc.edges[A.id]) continue;
      const V = y.get(A.id), T = M(A.sourceId, A.targetId, V || { width: 300, height: 1 });
      T && R.push({ id: A.id, entry: A, left: T.left, top: T.top, maxHeight: T.maxHeight, placed: !!V });
    }
    return R;
  }), I = W(() => d.value ? XT(
    { left: d.value.x, top: d.value.y },
    window.innerWidth,
    window.innerHeight
  ) : null);
  return {
    pendingOverlaySize: h,
    autoOverlaySizes: y,
    pendingAnchor: b,
    autoMapAnchored: P,
    connectHintPosition: I,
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
      label: ut(t.label) || wu(ut(t.id)) || "Output",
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
  return i ? wu(i) : "Other";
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
  return Ew(t), { items: [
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
  Qf(c);
  let u = [];
  je(() => {
    try {
      u.push(
        hr(`workflow.${t}`, (d) => {
          const f = d && typeof d == "object" ? d : {}, h = f.data && typeof f.data == "object" ? f.data : f;
          if (h.workflow_id && String(h.workflow_id) !== t) return;
          const y = Array.isArray(h.events) ? h.events : [];
          if (!y.length) return;
          const k = n.ingest(y);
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
function xl(e) {
  return `${cO}${e}`;
}
function zv() {
  try {
    return typeof localStorage < "u" ? localStorage : null;
  } catch {
    return null;
  }
}
function $f(e) {
  if (!e) return {};
  const t = zv();
  if (!t) return {};
  try {
    const n = t.getItem(xl(e));
    if (!n) return {};
    const i = JSON.parse(n);
    return i && typeof i == "object" && !Array.isArray(i) ? i : {};
  } catch {
    return {};
  }
}
function dO(e, t) {
  if (!e) return;
  const n = zv();
  if (n)
    try {
      Object.keys(t).length === 0 ? n.removeItem(xl(e)) : n.setItem(xl(e), JSON.stringify(t));
    } catch {
    }
}
var on = /* @__PURE__ */ ((e) => (e.Lines = "lines", e.Dots = "dots", e))(on || {});
const Hv = function({ dimensions: e, size: t, color: n }) {
  return We("path", {
    stroke: n,
    "stroke-width": t,
    d: `M${e[0] / 2} 0 V${e[1]} M0 ${e[1] / 2} H${e[0]}`
  });
}, Uv = function({ radius: e, color: t }) {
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
}, qv = /* @__PURE__ */ Ce({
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
          x: p(n).x % i.value.scaledGap[0],
          y: p(n).y % i.value.scaledGap[1],
          width: i.value.scaledGap[0],
          height: i.value.scaledGap[1],
          patternTransform: `translate(-${i.value.offset[0]},-${i.value.offset[1]})`,
          patternUnits: "userSpaceOnUse"
        }, [
          Ye(s.$slots, "pattern", {}, () => [
            s.variant === p(on).Lines ? (w(), ce(p(Hv), {
              key: 0,
              size: s.lineWidth,
              color: r.value,
              dimensions: i.value.scaledGap
            }, null, 8, ["size", "color", "dimensions"])) : s.variant === p(on).Dots ? (w(), ce(p(Uv), {
              key: 1,
              color: r.value,
              radius: i.value.size / 2
            }, null, 8, ["color", "radius"])) : Y("", !0),
            s.bgColor ? (w(), C("svg", hO, [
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
  return w(), C("button", bO, [
    Ye(e.$slots, "default")
  ]);
}
const ji = /* @__PURE__ */ wO(yO, [["render", kO]]), _O = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 32 32"
}, $O = /* @__PURE__ */ v("path", { d: "M32 18.133H18.133V32h-4.266V18.133H0v-4.266h13.867V0h4.266v13.867H32z" }, null, -1), EO = [
  $O
];
function xO(e, t) {
  return w(), C("svg", _O, EO);
}
const SO = { render: xO }, CO = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 32 5"
}, NO = /* @__PURE__ */ v("path", { d: "M0 0h32v4.2H0z" }, null, -1), IO = [
  NO
];
function MO(e, t) {
  return w(), C("svg", CO, IO);
}
const TO = { render: MO }, OO = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 32 30"
}, AO = /* @__PURE__ */ v("path", { d: "M3.692 4.63c0-.53.4-.938.939-.938h5.215V0H4.708C2.13 0 0 2.054 0 4.63v5.216h3.692V4.631zM27.354 0h-5.2v3.692h5.17c.53 0 .984.4.984.939v5.215H32V4.631A4.624 4.624 0 0 0 27.354 0zm.954 24.83c0 .532-.4.94-.939.94h-5.215v3.768h5.215c2.577 0 4.631-2.13 4.631-4.707v-5.139h-3.692v5.139zm-23.677.94a.919.919 0 0 1-.939-.94v-5.138H0v5.139c0 2.577 2.13 4.707 4.708 4.707h5.138V25.77H4.631z" }, null, -1), RO = [
  AO
];
function DO(e, t) {
  return w(), C("svg", OO, RO);
}
const PO = { render: DO }, LO = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 25 32"
}, BO = /* @__PURE__ */ v("path", { d: "M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0 8 0 4.571 3.429 4.571 7.619v3.048H3.048A3.056 3.056 0 0 0 0 13.714v15.238A3.056 3.056 0 0 0 3.048 32h18.285a3.056 3.056 0 0 0 3.048-3.048V13.714a3.056 3.056 0 0 0-3.048-3.047zM12.19 24.533a3.056 3.056 0 0 1-3.047-3.047 3.056 3.056 0 0 1 3.047-3.048 3.056 3.056 0 0 1 3.048 3.048 3.056 3.056 0 0 1-3.048 3.047zm4.724-13.866H7.467V7.619c0-2.59 2.133-4.724 4.723-4.724 2.591 0 4.724 2.133 4.724 4.724v3.048z" }, null, -1), VO = [
  BO
];
function FO(e, t) {
  return w(), C("svg", LO, VO);
}
const zO = { render: FO }, HO = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 25 32"
}, UO = /* @__PURE__ */ v("path", { d: "M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0c-4.114 1.828-1.37 2.133.305 2.438 1.676.305 4.42 2.59 4.42 5.181v3.048H3.047A3.056 3.056 0 0 0 0 13.714v15.238A3.056 3.056 0 0 0 3.048 32h18.285a3.056 3.056 0 0 0 3.048-3.048V13.714a3.056 3.056 0 0 0-3.048-3.047zM12.19 24.533a3.056 3.056 0 0 1-3.047-3.047 3.056 3.056 0 0 1 3.047-3.048 3.056 3.056 0 0 1 3.048 3.048 3.056 3.056 0 0 1-3.048 3.047z" }, null, -1), qO = [
  UO
];
function WO(e, t) {
  return w(), C("svg", HO, qO);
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
    position: { default: () => sh.BottomLeft }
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
    } = Ue(), f = De(() => n.value || i.value || o.value), h = De(() => c.value.zoom <= u.value), y = De(() => c.value.zoom >= d.value);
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
    return ($, m) => (w(), ce(p(Dh), {
      class: "vue-flow__controls",
      position: $.position
    }, {
      default: le(() => [
        Ye($.$slots, "top"),
        $.showZoom ? (w(), C(de, { key: 0 }, [
          Ye($.$slots, "control-zoom-in", {}, () => [
            B(ji, {
              class: "vue-flow__controls-zoomin",
              disabled: y.value,
              onClick: k
            }, {
              default: le(() => [
                Ye($.$slots, "icon-zoom-in", {}, () => [
                  (w(), ce(kn(p(SO))))
                ])
              ]),
              _: 3
            }, 8, ["disabled"])
          ]),
          Ye($.$slots, "control-zoom-out", {}, () => [
            B(ji, {
              class: "vue-flow__controls-zoomout",
              disabled: h.value,
              onClick: g
            }, {
              default: le(() => [
                Ye($.$slots, "icon-zoom-out", {}, () => [
                  (w(), ce(kn(p(TO))))
                ])
              ]),
              _: 3
            }, 8, ["disabled"])
          ])
        ], 64)) : Y("", !0),
        $.showFitView ? Ye($.$slots, "control-fit-view", { key: 1 }, () => [
          B(ji, {
            class: "vue-flow__controls-fitview",
            onClick: E
          }, {
            default: le(() => [
              Ye($.$slots, "icon-fit-view", {}, () => [
                (w(), ce(kn(p(PO))))
              ])
            ]),
            _: 3
          })
        ]) : Y("", !0),
        $.showInteractive ? Ye($.$slots, "control-interactive", { key: 2 }, () => [
          $.showInteractive ? (w(), ce(ji, {
            key: 0,
            class: "vue-flow__controls-interactive",
            onClick: x
          }, {
            default: le(() => [
              f.value ? Ye($.$slots, "icon-unlock", { key: 0 }, () => [
                (w(), ce(kn(p(jO))))
              ]) : Y("", !0),
              f.value ? Y("", !0) : Ye($.$slots, "icon-lock", { key: 1 }, () => [
                (w(), ce(kn(p(zO))))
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
function Eu() {
  for (var e = 0, t = arguments.length, n = {}, i; e < t; ++e) {
    if (!(i = arguments[e] + "") || i in n || /[\s.]/.test(i)) throw new Error("illegal type: " + i);
    n[i] = [];
  }
  return new ur(n);
}
function ur(e) {
  this._ = e;
}
function KO(e, t) {
  return e.trim().split(/^|\s+/).map(function(n) {
    var i = "", o = n.indexOf(".");
    if (o >= 0 && (i = n.slice(o + 1), n = n.slice(0, o)), n && !t.hasOwnProperty(n)) throw new Error("unknown type: " + n);
    return { type: n, name: i };
  });
}
ur.prototype = Eu.prototype = {
  constructor: ur,
  on: function(e, t) {
    var n = this._, i = KO(e + "", n), o, r = -1, s = i.length;
    if (arguments.length < 2) {
      for (; ++r < s; ) if ((o = (e = i[r]).type) && (o = ZO(n[o], e.name))) return o;
      return;
    }
    if (t != null && typeof t != "function") throw new Error("invalid callback: " + t);
    for (; ++r < s; )
      if (o = (e = i[r]).type) n[o] = Ef(n[o], e.name, t);
      else if (t == null) for (o in n) n[o] = Ef(n[o], e.name, null);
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
function ZO(e, t) {
  for (var n = 0, i = e.length, o; n < i; ++n)
    if ((o = e[n]).name === t)
      return o.value;
}
function Ef(e, t, n) {
  for (var i = 0, o = e.length; i < o; ++i)
    if (e[i].name === t) {
      e[i] = XO, e = e.slice(0, i).concat(e.slice(i + 1));
      break;
    }
  return n != null && e.push({ name: t, value: n }), e;
}
var Sl = "http://www.w3.org/1999/xhtml";
const xf = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: Sl,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};
function ds(e) {
  var t = e += "", n = t.indexOf(":");
  return n >= 0 && (t = e.slice(0, n)) !== "xmlns" && (e = e.slice(n + 1)), xf.hasOwnProperty(t) ? { space: xf[t], local: e } : e;
}
function JO(e) {
  return function() {
    var t = this.ownerDocument, n = this.namespaceURI;
    return n === Sl && t.documentElement.namespaceURI === Sl ? t.createElement(e) : t.createElementNS(n, e);
  };
}
function QO(e) {
  return function() {
    return this.ownerDocument.createElementNS(e.space, e.local);
  };
}
function Wv(e) {
  var t = ds(e);
  return (t.local ? QO : JO)(t);
}
function eA() {
}
function xu(e) {
  return e == null ? eA : function() {
    return this.querySelector(e);
  };
}
function tA(e) {
  typeof e != "function" && (e = xu(e));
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
function jv(e) {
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
  typeof e == "function" ? e = iA(e) : e = jv(e);
  for (var t = this._groups, n = t.length, i = [], o = [], r = 0; r < n; ++r)
    for (var s = t[r], a = s.length, l, c = 0; c < a; ++c)
      (l = s[c]) && (i.push(e.call(l, l.__data__, c, s)), o.push(l));
  return new bt(i, o);
}
function Gv(e) {
  return function() {
    return this.matches(e);
  };
}
function Yv(e) {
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
  return this.select(e == null ? lA : aA(typeof e == "function" ? e : Yv(e)));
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
  return this.selectAll(e == null ? dA : fA(typeof e == "function" ? e : Yv(e)));
}
function hA(e) {
  typeof e != "function" && (e = Gv(e));
  for (var t = this._groups, n = t.length, i = new Array(n), o = 0; o < n; ++o)
    for (var r = t[o], s = r.length, a = i[o] = [], l, c = 0; c < s; ++c)
      (l = r[c]) && e.call(l, l.__data__, c, r) && a.push(l);
  return new bt(i, this._parents);
}
function Xv(e) {
  return new Array(e.length);
}
function vA() {
  return new bt(this._enter || this._groups.map(Xv), this._parents);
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
    var u = i[c], d = o[c], f = d.length, h = kA(e.call(u, u && u.__data__, c, i)), y = h.length, k = a[c] = new Array(y), g = s[c] = new Array(y), E = l[c] = new Array(f);
    n(u, d, k, g, E, h, t);
    for (var x = 0, $ = 0, m, M; x < y; ++x)
      if (m = k[x]) {
        for (x >= $ && ($ = x + 1); !(M = g[$]) && ++$ < y; ) ;
        m._next = M || null;
      }
  }
  return s = new bt(s, i), s._enter = a, s._exit = l, s;
}
function kA(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function _A() {
  return new bt(this._exit || this._groups.map(Xv), this._parents);
}
function $A(e, t, n) {
  var i = this.enter(), o = this, r = this.exit();
  return typeof e == "function" ? (i = e(i), i && (i = i.selection())) : i = i.append(e + ""), t != null && (o = t(o), o && (o = o.selection())), n == null ? r.remove() : n(r), i && o ? i.merge(o).order() : o;
}
function EA(e) {
  for (var t = e.selection ? e.selection() : e, n = this._groups, i = t._groups, o = n.length, r = i.length, s = Math.min(o, r), a = new Array(o), l = 0; l < s; ++l)
    for (var c = n[l], u = i[l], d = c.length, f = a[l] = new Array(d), h, y = 0; y < d; ++y)
      (h = c[y] || u[y]) && (f[y] = h);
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
function Kv(e) {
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
  return e.style.getPropertyValue(t) || Kv(e).getComputedStyle(e, null).getPropertyValue(t);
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
function Zv(e) {
  return e.trim().split(/^|\s+/);
}
function Su(e) {
  return e.classList || new Jv(e);
}
function Jv(e) {
  this._node = e, this._names = Zv(e.getAttribute("class") || "");
}
Jv.prototype = {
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
function Qv(e, t) {
  for (var n = Su(e), i = -1, o = t.length; ++i < o; ) n.add(t[i]);
}
function eg(e, t) {
  for (var n = Su(e), i = -1, o = t.length; ++i < o; ) n.remove(t[i]);
}
function XA(e) {
  return function() {
    Qv(this, e);
  };
}
function KA(e) {
  return function() {
    eg(this, e);
  };
}
function ZA(e, t) {
  return function() {
    (t.apply(this, arguments) ? Qv : eg)(this, e);
  };
}
function JA(e, t) {
  var n = Zv(e + "");
  if (arguments.length < 2) {
    for (var i = Su(this.node()), o = -1, r = n.length; ++o < r; ) if (!i.contains(n[o])) return !1;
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
  var t = typeof e == "function" ? e : Wv(e);
  return this.select(function() {
    return this.appendChild(t.apply(this, arguments));
  });
}
function fR() {
  return null;
}
function pR(e, t) {
  var n = typeof e == "function" ? e : Wv(e), i = t == null ? fR : typeof t == "function" ? t : xu(t);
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
function tg(e, t, n) {
  var i = Kv(e), o = i.CustomEvent;
  typeof o == "function" ? o = new o(t, n) : (o = i.document.createEvent("Event"), n ? (o.initEvent(t, n.bubbles, n.cancelable), o.detail = n.detail) : o.initEvent(t, !1, !1)), e.dispatchEvent(o);
}
function xR(e, t) {
  return function() {
    return tg(this, e, t);
  };
}
function SR(e, t) {
  return function() {
    return tg(this, e, t.apply(this, arguments));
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
var ng = [null];
function bt(e, t) {
  this._groups = e, this._parents = t;
}
function bi() {
  return new bt([[document.documentElement]], ng);
}
function IR() {
  return this;
}
bt.prototype = bi.prototype = {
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
  return typeof e == "string" ? new bt([[document.querySelector(e)]], [document.documentElement]) : new bt([[e]], ng);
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
const Cl = { capture: !0, passive: !1 };
function Nl(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function TR(e) {
  var t = e.document.documentElement, n = _n(e).on("dragstart.drag", Nl, Cl);
  "onselectstart" in t ? n.on("selectstart.drag", Nl, Cl) : (t.__noselect = t.style.MozUserSelect, t.style.MozUserSelect = "none");
}
function OR(e, t) {
  var n = e.document.documentElement, i = _n(e).on("dragstart.drag", null);
  t && (i.on("click.drag", Nl, Cl), setTimeout(function() {
    i.on("click.drag", null);
  }, 0)), "onselectstart" in n ? i.on("selectstart.drag", null) : (n.style.MozUserSelect = n.__noselect, delete n.__noselect);
}
function Cu(e, t, n) {
  e.prototype = t.prototype = n, n.constructor = e;
}
function og(e, t) {
  var n = Object.create(e.prototype);
  for (var i in t) n[i] = t[i];
  return n;
}
function ki() {
}
var ui = 0.7, zr = 1 / ui, ro = "\\s*([+-]?\\d+)\\s*", ci = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", jt = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", AR = /^#([0-9a-f]{3,8})$/, RR = new RegExp(`^rgb\\(${ro},${ro},${ro}\\)$`), DR = new RegExp(`^rgb\\(${jt},${jt},${jt}\\)$`), PR = new RegExp(`^rgba\\(${ro},${ro},${ro},${ci}\\)$`), LR = new RegExp(`^rgba\\(${jt},${jt},${jt},${ci}\\)$`), BR = new RegExp(`^hsl\\(${ci},${jt},${jt}\\)$`), VR = new RegExp(`^hsla\\(${ci},${jt},${jt},${ci}\\)$`), Sf = {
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
Cu(ki, di, {
  copy(e) {
    return Object.assign(new this.constructor(), this, e);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: Cf,
  // Deprecated! Use color.formatHex.
  formatHex: Cf,
  formatHex8: FR,
  formatHsl: zR,
  formatRgb: Nf,
  toString: Nf
});
function Cf() {
  return this.rgb().formatHex();
}
function FR() {
  return this.rgb().formatHex8();
}
function zR() {
  return ig(this).formatHsl();
}
function Nf() {
  return this.rgb().formatRgb();
}
function di(e) {
  var t, n;
  return e = (e + "").trim().toLowerCase(), (t = AR.exec(e)) ? (n = t[1].length, t = parseInt(t[1], 16), n === 6 ? If(t) : n === 3 ? new yt(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : n === 8 ? Gi(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : n === 4 ? Gi(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = RR.exec(e)) ? new yt(t[1], t[2], t[3], 1) : (t = DR.exec(e)) ? new yt(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = PR.exec(e)) ? Gi(t[1], t[2], t[3], t[4]) : (t = LR.exec(e)) ? Gi(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = BR.exec(e)) ? Of(t[1], t[2] / 100, t[3] / 100, 1) : (t = VR.exec(e)) ? Of(t[1], t[2] / 100, t[3] / 100, t[4]) : Sf.hasOwnProperty(e) ? If(Sf[e]) : e === "transparent" ? new yt(NaN, NaN, NaN, 0) : null;
}
function If(e) {
  return new yt(e >> 16 & 255, e >> 8 & 255, e & 255, 1);
}
function Gi(e, t, n, i) {
  return i <= 0 && (e = t = n = NaN), new yt(e, t, n, i);
}
function HR(e) {
  return e instanceof ki || (e = di(e)), e ? (e = e.rgb(), new yt(e.r, e.g, e.b, e.opacity)) : new yt();
}
function Il(e, t, n, i) {
  return arguments.length === 1 ? HR(e) : new yt(e, t, n, i ?? 1);
}
function yt(e, t, n, i) {
  this.r = +e, this.g = +t, this.b = +n, this.opacity = +i;
}
Cu(yt, Il, og(ki, {
  brighter(e) {
    return e = e == null ? zr : Math.pow(zr, e), new yt(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? ui : Math.pow(ui, e), new yt(this.r * e, this.g * e, this.b * e, this.opacity);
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
  hex: Mf,
  // Deprecated! Use color.formatHex.
  formatHex: Mf,
  formatHex8: UR,
  formatRgb: Tf,
  toString: Tf
}));
function Mf() {
  return `#${Dn(this.r)}${Dn(this.g)}${Dn(this.b)}`;
}
function UR() {
  return `#${Dn(this.r)}${Dn(this.g)}${Dn(this.b)}${Dn((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function Tf() {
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
function Of(e, t, n, i) {
  return i <= 0 ? e = t = n = NaN : n <= 0 || n >= 1 ? e = t = NaN : t <= 0 && (e = NaN), new It(e, t, n, i);
}
function ig(e) {
  if (e instanceof It) return new It(e.h, e.s, e.l, e.opacity);
  if (e instanceof ki || (e = di(e)), !e) return new It();
  if (e instanceof It) return e;
  e = e.rgb();
  var t = e.r / 255, n = e.g / 255, i = e.b / 255, o = Math.min(t, n, i), r = Math.max(t, n, i), s = NaN, a = r - o, l = (r + o) / 2;
  return a ? (t === r ? s = (n - i) / a + (n < i) * 6 : n === r ? s = (i - t) / a + 2 : s = (t - n) / a + 4, a /= l < 0.5 ? r + o : 2 - r - o, s *= 60) : a = l > 0 && l < 1 ? 0 : s, new It(s, a, l, e.opacity);
}
function qR(e, t, n, i) {
  return arguments.length === 1 ? ig(e) : new It(e, t, n, i ?? 1);
}
function It(e, t, n, i) {
  this.h = +e, this.s = +t, this.l = +n, this.opacity = +i;
}
Cu(It, qR, og(ki, {
  brighter(e) {
    return e = e == null ? zr : Math.pow(zr, e), new It(this.h, this.s, this.l * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? ui : Math.pow(ui, e), new It(this.h, this.s, this.l * e, this.opacity);
  },
  rgb() {
    var e = this.h % 360 + (this.h < 0) * 360, t = isNaN(e) || isNaN(this.s) ? 0 : this.s, n = this.l, i = n + (n < 0.5 ? n : 1 - n) * t, o = 2 * n - i;
    return new yt(
      Wa(e >= 240 ? e - 240 : e + 120, o, i),
      Wa(e, o, i),
      Wa(e < 120 ? e + 240 : e - 120, o, i),
      this.opacity
    );
  },
  clamp() {
    return new It(Af(this.h), Yi(this.s), Yi(this.l), Hr(this.opacity));
  },
  displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
  },
  formatHsl() {
    const e = Hr(this.opacity);
    return `${e === 1 ? "hsl(" : "hsla("}${Af(this.h)}, ${Yi(this.s) * 100}%, ${Yi(this.l) * 100}%${e === 1 ? ")" : `, ${e})`}`;
  }
}));
function Af(e) {
  return e = (e || 0) % 360, e < 0 ? e + 360 : e;
}
function Yi(e) {
  return Math.max(0, Math.min(1, e || 0));
}
function Wa(e, t, n) {
  return (e < 60 ? t + (n - t) * e / 60 : e < 180 ? n : e < 240 ? t + (n - t) * (240 - e) / 60 : t) * 255;
}
const rg = (e) => () => e;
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
  return (e = +e) == 1 ? sg : function(t, n) {
    return n - t ? jR(t, n, e) : rg(isNaN(t) ? n : t);
  };
}
function sg(e, t) {
  var n = t - e;
  return n ? WR(e, n) : rg(isNaN(e) ? t : e);
}
const Rf = (function e(t) {
  var n = GR(t);
  function i(o, r) {
    var s = n((o = Il(o)).r, (r = Il(r)).r), a = n(o.g, r.g), l = n(o.b, r.b), c = sg(o.opacity, r.opacity);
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
var Ml = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, ja = new RegExp(Ml.source, "g");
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
  var n = Ml.lastIndex = ja.lastIndex = 0, i, o, r, s = -1, a = [], l = [];
  for (e = e + "", t = t + ""; (i = Ml.exec(e)) && (o = ja.exec(t)); )
    (r = o.index) > n && (r = t.slice(n, r), a[s] ? a[s] += r : a[++s] = r), (i = i[0]) === (o = o[0]) ? a[s] ? a[s] += o : a[++s] = o : (a[++s] = null, l.push({ i: s, x: bn(i, o) })), n = ja.lastIndex;
  return n < t.length && (r = t.slice(n), a[s] ? a[s] += r : a[++s] = r), a.length < 2 ? l[0] ? XR(l[0].x) : YR(t) : (t = l.length, function(c) {
    for (var u = 0, d; u < t; ++u) a[(d = l[u]).i] = d.x(c);
    return a.join("");
  });
}
var Df = 180 / Math.PI, Tl = {
  translateX: 0,
  translateY: 0,
  rotate: 0,
  skewX: 0,
  scaleX: 1,
  scaleY: 1
};
function ag(e, t, n, i, o, r) {
  var s, a, l;
  return (s = Math.sqrt(e * e + t * t)) && (e /= s, t /= s), (l = e * n + t * i) && (n -= e * l, i -= t * l), (a = Math.sqrt(n * n + i * i)) && (n /= a, i /= a, l /= a), e * i < t * n && (e = -e, t = -t, l = -l, s = -s), {
    translateX: o,
    translateY: r,
    rotate: Math.atan2(t, e) * Df,
    skewX: Math.atan(l) * Df,
    scaleX: s,
    scaleY: a
  };
}
var Xi;
function ZR(e) {
  const t = new (typeof DOMMatrix == "function" ? DOMMatrix : WebKitCSSMatrix)(e + "");
  return t.isIdentity ? Tl : ag(t.a, t.b, t.c, t.d, t.e, t.f);
}
function JR(e) {
  return e == null || (Xi || (Xi = document.createElementNS("http://www.w3.org/2000/svg", "g")), Xi.setAttribute("transform", e), !(e = Xi.transform.baseVal.consolidate())) ? Tl : (e = e.matrix, ag(e.a, e.b, e.c, e.d, e.e, e.f));
}
function lg(e, t, n, i) {
  function o(c) {
    return c.length ? c.pop() + " " : "";
  }
  function r(c, u, d, f, h, y) {
    if (c !== d || u !== f) {
      var k = h.push("translate(", null, t, null, n);
      y.push({ i: k - 4, x: bn(c, d) }, { i: k - 2, x: bn(u, f) });
    } else (d || f) && h.push("translate(" + d + t + f + n);
  }
  function s(c, u, d, f) {
    c !== u ? (c - u > 180 ? u += 360 : u - c > 180 && (c += 360), f.push({ i: d.push(o(d) + "rotate(", null, i) - 2, x: bn(c, u) })) : u && d.push(o(d) + "rotate(" + u + i);
  }
  function a(c, u, d, f) {
    c !== u ? f.push({ i: d.push(o(d) + "skewX(", null, i) - 2, x: bn(c, u) }) : u && d.push(o(d) + "skewX(" + u + i);
  }
  function l(c, u, d, f, h, y) {
    if (c !== d || u !== f) {
      var k = h.push(o(h) + "scale(", null, ",", null, ")");
      y.push({ i: k - 4, x: bn(c, d) }, { i: k - 2, x: bn(u, f) });
    } else (d !== 1 || f !== 1) && h.push(o(h) + "scale(" + d + "," + f + ")");
  }
  return function(c, u) {
    var d = [], f = [];
    return c = e(c), u = e(u), r(c.translateX, c.translateY, u.translateX, u.translateY, d, f), s(c.rotate, u.rotate, d, f), a(c.skewX, u.skewX, d, f), l(c.scaleX, c.scaleY, u.scaleX, u.scaleY, d, f), c = u = null, function(h) {
      for (var y = -1, k = f.length, g; ++y < k; ) d[(g = f[y]).i] = g.x(h);
      return d.join("");
    };
  };
}
var QR = lg(ZR, "px, ", "px)", "deg)"), eD = lg(JR, ", ", ")", ")"), tD = 1e-12;
function Pf(e) {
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
    var a = r[0], l = r[1], c = r[2], u = s[0], d = s[1], f = s[2], h = u - a, y = d - l, k = h * h + y * y, g, E;
    if (k < tD)
      E = Math.log(f / c) / t, g = function(P) {
        return [
          a + P * h,
          l + P * y,
          c * Math.exp(t * P * E)
        ];
      };
    else {
      var x = Math.sqrt(k), $ = (f * f - c * c + i * k) / (2 * c * n * x), m = (f * f - c * c - i * k) / (2 * f * n * x), M = Math.log(Math.sqrt($ * $ + 1) - $), b = Math.log(Math.sqrt(m * m + 1) - m);
      E = (b - M) / t, g = function(P) {
        var I = P * E, R = Pf(M), A = c / (n * x) * (R * oD(t * I + M) - nD(M));
        return [
          a + A * h,
          l + A * y,
          c * R / Pf(t * I + M)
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
var po = 0, Ro = 0, Co = 0, ug = 1e3, Ur, Do, qr = 0, qn = 0, fs = 0, fi = typeof performance == "object" && performance.now ? performance : Date, cg = typeof window == "object" && window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : function(e) {
  setTimeout(e, 17);
};
function Nu() {
  return qn || (cg(rD), qn = fi.now() + fs);
}
function rD() {
  qn = 0;
}
function Wr() {
  this._call = this._time = this._next = null;
}
Wr.prototype = dg.prototype = {
  constructor: Wr,
  restart: function(e, t, n) {
    if (typeof e != "function") throw new TypeError("callback is not a function");
    n = (n == null ? Nu() : +n) + (t == null ? 0 : +t), !this._next && Do !== this && (Do ? Do._next = this : Ur = this, Do = this), this._call = e, this._time = n, Ol();
  },
  stop: function() {
    this._call && (this._call = null, this._time = 1 / 0, Ol());
  }
};
function dg(e, t, n) {
  var i = new Wr();
  return i.restart(e, t, n), i;
}
function sD() {
  Nu(), ++po;
  for (var e = Ur, t; e; )
    (t = qn - e._time) >= 0 && e._call.call(void 0, t), e = e._next;
  --po;
}
function Lf() {
  qn = (qr = fi.now()) + fs, po = Ro = 0;
  try {
    sD();
  } finally {
    po = 0, lD(), qn = 0;
  }
}
function aD() {
  var e = fi.now(), t = e - qr;
  t > ug && (fs -= t, qr = e);
}
function lD() {
  for (var e, t = Ur, n, i = 1 / 0; t; )
    t._call ? (i > t._time && (i = t._time), e = t, t = t._next) : (n = t._next, t._next = null, t = e ? e._next = n : Ur = n);
  Do = e, Ol(i);
}
function Ol(e) {
  if (!po) {
    Ro && (Ro = clearTimeout(Ro));
    var t = e - qn;
    t > 24 ? (e < 1 / 0 && (Ro = setTimeout(Lf, e - fi.now() - fs)), Co && (Co = clearInterval(Co))) : (Co || (qr = fi.now(), Co = setInterval(aD, ug)), po = 1, cg(Lf));
  }
}
function Bf(e, t, n) {
  var i = new Wr();
  return t = t == null ? 0 : +t, i.restart((o) => {
    i.stop(), e(o + t);
  }, t, n), i;
}
var uD = Eu("start", "end", "cancel", "interrupt"), cD = [], fg = 0, Vf = 1, Al = 2, cr = 3, Ff = 4, Rl = 5, dr = 6;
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
    state: fg
  });
}
function Iu(e, t) {
  var n = At(e, t);
  if (n.state > fg) throw new Error("too late; already scheduled");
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
function dD(e, t, n) {
  var i = e.__transition, o;
  i[t] = n, n.timer = dg(r, 0, n.time);
  function r(c) {
    n.state = Vf, n.timer.restart(s, n.delay, n.time), n.delay <= c && s(c - n.delay);
  }
  function s(c) {
    var u, d, f, h;
    if (n.state !== Vf) return l();
    for (u in i)
      if (h = i[u], h.name === n.name) {
        if (h.state === cr) return Bf(s);
        h.state === Ff ? (h.state = dr, h.timer.stop(), h.on.call("interrupt", e, e.__data__, h.index, h.group), delete i[u]) : +u < t && (h.state = dr, h.timer.stop(), h.on.call("cancel", e, e.__data__, h.index, h.group), delete i[u]);
      }
    if (Bf(function() {
      n.state === cr && (n.state = Ff, n.timer.restart(a, n.delay, n.time), a(c));
    }), n.state = Al, n.on.call("start", e, e.__data__, n.index, n.group), n.state === Al) {
      for (n.state = cr, o = new Array(f = n.tween.length), u = 0, d = -1; u < f; ++u)
        (h = n.tween[u].value.call(e, e.__data__, n.index, n.group)) && (o[++d] = h);
      o.length = d + 1;
    }
  }
  function a(c) {
    for (var u = c < n.duration ? n.ease.call(null, c / n.duration) : (n.timer.restart(l), n.state = Rl, 1), d = -1, f = o.length; ++d < f; )
      o[d].call(e, u);
    n.state === Rl && (n.on.call("end", e, e.__data__, n.index, n.group), l());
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
      o = i.state > Al && i.state < Rl, i.state = dr, i.timer.stop(), i.on.call(o ? "interrupt" : "cancel", e, e.__data__, i.index, i.group), delete n[s];
    }
    r && delete e.__transition;
  }
}
function fD(e) {
  return this.each(function() {
    fr(this, e);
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
function Mu(e, t, n) {
  var i = e._id;
  return e.each(function() {
    var o = Kt(this, i);
    (o.value || (o.value = {}))[t] = n.apply(this, arguments);
  }), function(o) {
    return At(o, i).value[t];
  };
}
function pg(e, t) {
  var n;
  return (typeof t == "number" ? bn : t instanceof di ? Rf : (n = di(t)) ? (t = n, Rf) : KR)(e, t);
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
  var n = ds(e), i = n === "transform" ? eD : pg;
  return this.attrTween(e, typeof t == "function" ? (n.local ? kD : bD)(n, i, Mu(this, "attr." + e, t)) : t == null ? (n.local ? mD : gD)(n) : (n.local ? wD : yD)(n, i, t));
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
    Iu(this, e).delay = +t.apply(this, arguments);
  };
}
function ID(e, t) {
  return t = +t, function() {
    Iu(this, e).delay = t;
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
  typeof e != "function" && (e = Gv(e));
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
  var i, o, r = FD(t) ? Iu : Kt;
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
  typeof e != "function" && (e = xu(e));
  for (var i = this._groups, o = i.length, r = new Array(o), s = 0; s < o; ++s)
    for (var a = i[s], l = a.length, c = r[s] = new Array(l), u, d, f = 0; f < l; ++f)
      (u = a[f]) && (d = e.call(u, u.__data__, f, a)) && ("__data__" in u && (d.__data__ = u.__data__), c[f] = d, ps(c[f], t, n, f, c, At(u, n)));
  return new cn(r, this._parents, t, n);
}
function jD(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = jv(e));
  for (var i = this._groups, o = i.length, r = [], s = [], a = 0; a < o; ++a)
    for (var l = i[a], c = l.length, u, d = 0; d < c; ++d)
      if (u = l[d]) {
        for (var f = e.call(u, u.__data__, d, l), h, y = At(u, n), k = 0, g = f.length; k < g; ++k)
          (h = f[k]) && ps(h, t, n, k, f, y);
        r.push(f), s.push(u);
      }
  return new cn(r, s, t, n);
}
var GD = bi.prototype.constructor;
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
function hg(e) {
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
    var l = Kt(this, e), c = l.on, u = l.value[r] == null ? a || (a = hg(t)) : void 0;
    (c !== n || o !== u) && (i = (n = c).copy()).on(s, o = u), l.on = i;
  };
}
function QD(e, t, n) {
  var i = (e += "") == "transform" ? QR : pg;
  return t == null ? this.styleTween(e, XD(e, i)).on("end.style." + e, hg(e)) : typeof t == "function" ? this.styleTween(e, ZD(e, i, Mu(this, "style." + e, t))).each(JD(this._id, e)) : this.styleTween(e, KD(e, i, t), n).on("end.style." + e, null);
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
  return this.tween("text", typeof e == "function" ? i3(Mu(this, "text", e)) : o3(e == null ? "" : e + ""));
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
  for (var e = this._name, t = this._id, n = vg(), i = this._groups, o = i.length, r = 0; r < o; ++r)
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
function vg() {
  return ++d3;
}
var en = bi.prototype;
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
  e instanceof cn ? (t = e._id, e = e._name) : (t = vg(), (n = p3).time = Nu(), e = e == null ? null : e + "");
  for (var i = this._groups, o = i.length, r = 0; r < o; ++r)
    for (var s = i[r], a = s.length, l, c = 0; c < a; ++c)
      (l = s[c]) && ps(l, e, t, c, s, n || h3(l, t));
  return new cn(i, this._parents, e, t);
}
bi.prototype.interrupt = fD;
bi.prototype.transition = v3;
const Ki = (e) => () => e;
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
var Tu = new rn(1, 0, 0);
rn.prototype;
function Ga(e) {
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
function zf() {
  return this.__zoom || Tu;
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
  var e = m3, t = y3, n = k3, i = w3, o = b3, r = [0, 1 / 0], s = [[-1 / 0, -1 / 0], [1 / 0, 1 / 0]], a = 250, l = iD, c = Eu("start", "zoom", "end"), u, d, f, h = 500, y = 150, k = 0, g = 10;
  function E(_) {
    _.property("__zoom", zf).on("wheel.zoom", I, { passive: !1 }).on("mousedown.zoom", R).on("dblclick.zoom", A).filter(o).on("touchstart.zoom", V).on("touchmove.zoom", T).on("touchend.zoom touchcancel.zoom", J).style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  E.transform = function(_, N, S, D) {
    var L = _.selection ? _.selection() : _;
    L.property("__zoom", zf), _ !== L ? M(_, N, S, D) : L.interrupt().each(function() {
      b(this, arguments).event(D).start().zoom(null, typeof N == "function" ? N.apply(this, arguments) : N).end();
    });
  }, E.scaleBy = function(_, N, S, D) {
    E.scaleTo(_, function() {
      var L = this.__zoom.k, q = typeof N == "function" ? N.apply(this, arguments) : N;
      return L * q;
    }, S, D);
  }, E.scaleTo = function(_, N, S, D) {
    E.transform(_, function() {
      var L = t.apply(this, arguments), q = this.__zoom, te = S == null ? m(L) : typeof S == "function" ? S.apply(this, arguments) : S, ee = q.invert(te), ue = typeof N == "function" ? N.apply(this, arguments) : N;
      return n($(x(q, ue), te, ee), L, s);
    }, S, D);
  }, E.translateBy = function(_, N, S, D) {
    E.transform(_, function() {
      return n(this.__zoom.translate(
        typeof N == "function" ? N.apply(this, arguments) : N,
        typeof S == "function" ? S.apply(this, arguments) : S
      ), t.apply(this, arguments), s);
    }, null, D);
  }, E.translateTo = function(_, N, S, D, L) {
    E.transform(_, function() {
      var q = t.apply(this, arguments), te = this.__zoom, ee = D == null ? m(q) : typeof D == "function" ? D.apply(this, arguments) : D;
      return n(Tu.translate(ee[0], ee[1]).scale(te.k).translate(
        typeof N == "function" ? -N.apply(this, arguments) : -N,
        typeof S == "function" ? -S.apply(this, arguments) : -S
      ), q, s);
    }, D, L);
  };
  function x(_, N) {
    return N = Math.max(r[0], Math.min(r[1], N)), N === _.k ? _ : new rn(N, _.x, _.y);
  }
  function $(_, N, S) {
    var D = N[0] - S[0] * _.k, L = N[1] - S[1] * _.k;
    return D === _.x && L === _.y ? _ : new rn(_.k, D, L);
  }
  function m(_) {
    return [(+_[0][0] + +_[1][0]) / 2, (+_[0][1] + +_[1][1]) / 2];
  }
  function M(_, N, S, D) {
    _.on("start.zoom", function() {
      b(this, arguments).event(D).start();
    }).on("interrupt.zoom end.zoom", function() {
      b(this, arguments).event(D).end();
    }).tween("zoom", function() {
      var L = this, q = arguments, te = b(L, q).event(D), ee = t.apply(L, q), ue = S == null ? m(ee) : typeof S == "function" ? S.apply(L, q) : S, Z = Math.max(ee[1][0] - ee[0][0], ee[1][1] - ee[0][1]), ie = L.__zoom, ne = typeof N == "function" ? N.apply(L, q) : N, Q = l(ie.invert(ue).concat(Z / ie.k), ne.invert(ue).concat(Z / ne.k));
      return function(X) {
        if (X === 1) X = ne;
        else {
          var F = Q(X), ae = Z / F[2];
          X = new rn(ae, ue[0] - F[0] * ae, ue[1] - F[1] * ae);
        }
        te.zoom(null, X);
      };
    });
  }
  function b(_, N, S) {
    return !S && _.__zooming || new P(_, N);
  }
  function P(_, N) {
    this.that = _, this.args = N, this.active = 0, this.sourceEvent = null, this.extent = t.apply(_, N), this.taps = 0;
  }
  P.prototype = {
    event: function(_) {
      return _ && (this.sourceEvent = _), this;
    },
    start: function() {
      return ++this.active === 1 && (this.that.__zooming = this, this.emit("start")), this;
    },
    zoom: function(_, N) {
      return this.mouse && _ !== "mouse" && (this.mouse[1] = N.invert(this.mouse[0])), this.touch0 && _ !== "touch" && (this.touch0[1] = N.invert(this.touch0[0])), this.touch1 && _ !== "touch" && (this.touch1[1] = N.invert(this.touch1[0])), this.that.__zoom = N, this.emit("zoom"), this;
    },
    end: function() {
      return --this.active === 0 && (delete this.that.__zooming, this.emit("end")), this;
    },
    emit: function(_) {
      var N = _n(this.that).datum();
      c.call(
        _,
        this.that,
        new g3(_, {
          sourceEvent: this.sourceEvent,
          target: E,
          transform: this.that.__zoom,
          dispatch: c
        }),
        N
      );
    }
  };
  function I(_, ...N) {
    if (!e.apply(this, arguments)) return;
    var S = b(this, N).event(_), D = this.__zoom, L = Math.max(r[0], Math.min(r[1], D.k * Math.pow(2, i.apply(this, arguments)))), q = yn(_);
    if (S.wheel)
      (S.mouse[0][0] !== q[0] || S.mouse[0][1] !== q[1]) && (S.mouse[1] = D.invert(S.mouse[0] = q)), clearTimeout(S.wheel);
    else {
      if (D.k === L) return;
      S.mouse = [q, D.invert(q)], fr(this), S.start();
    }
    No(_), S.wheel = setTimeout(te, y), S.zoom("mouse", n($(x(D, L), S.mouse[0], S.mouse[1]), S.extent, s));
    function te() {
      S.wheel = null, S.end();
    }
  }
  function R(_, ...N) {
    if (f || !e.apply(this, arguments)) return;
    var S = _.currentTarget, D = b(this, N, !0).event(_), L = _n(_.view).on("mousemove.zoom", ue, !0).on("mouseup.zoom", Z, !0), q = yn(_, S), te = _.clientX, ee = _.clientY;
    TR(_.view), Ga(_), D.mouse = [q, this.__zoom.invert(q)], fr(this), D.start();
    function ue(ie) {
      if (No(ie), !D.moved) {
        var ne = ie.clientX - te, Q = ie.clientY - ee;
        D.moved = ne * ne + Q * Q > k;
      }
      D.event(ie).zoom("mouse", n($(D.that.__zoom, D.mouse[0] = yn(ie, S), D.mouse[1]), D.extent, s));
    }
    function Z(ie) {
      L.on("mousemove.zoom mouseup.zoom", null), OR(ie.view, D.moved), No(ie), D.event(ie).end();
    }
  }
  function A(_, ...N) {
    if (e.apply(this, arguments)) {
      var S = this.__zoom, D = yn(_.changedTouches ? _.changedTouches[0] : _, this), L = S.invert(D), q = S.k * (_.shiftKey ? 0.5 : 2), te = n($(x(S, q), D, L), t.apply(this, N), s);
      No(_), a > 0 ? _n(this).transition().duration(a).call(M, te, D, _) : _n(this).call(E.transform, te, D, _);
    }
  }
  function V(_, ...N) {
    if (e.apply(this, arguments)) {
      var S = _.touches, D = S.length, L = b(this, N, _.changedTouches.length === D).event(_), q, te, ee, ue;
      for (Ga(_), te = 0; te < D; ++te)
        ee = S[te], ue = yn(ee, this), ue = [ue, this.__zoom.invert(ue), ee.identifier], L.touch0 ? !L.touch1 && L.touch0[2] !== ue[2] && (L.touch1 = ue, L.taps = 0) : (L.touch0 = ue, q = !0, L.taps = 1 + !!u);
      u && (u = clearTimeout(u)), q && (L.taps < 2 && (d = ue[0], u = setTimeout(function() {
        u = null;
      }, h)), fr(this), L.start());
    }
  }
  function T(_, ...N) {
    if (this.__zooming) {
      var S = b(this, N).event(_), D = _.changedTouches, L = D.length, q, te, ee, ue;
      for (No(_), q = 0; q < L; ++q)
        te = D[q], ee = yn(te, this), S.touch0 && S.touch0[2] === te.identifier ? S.touch0[0] = ee : S.touch1 && S.touch1[2] === te.identifier && (S.touch1[0] = ee);
      if (te = S.that.__zoom, S.touch1) {
        var Z = S.touch0[0], ie = S.touch0[1], ne = S.touch1[0], Q = S.touch1[1], X = (X = ne[0] - Z[0]) * X + (X = ne[1] - Z[1]) * X, F = (F = Q[0] - ie[0]) * F + (F = Q[1] - ie[1]) * F;
        te = x(te, Math.sqrt(X / F)), ee = [(Z[0] + ne[0]) / 2, (Z[1] + ne[1]) / 2], ue = [(ie[0] + Q[0]) / 2, (ie[1] + Q[1]) / 2];
      } else if (S.touch0) ee = S.touch0[0], ue = S.touch0[1];
      else return;
      S.zoom("touch", n($(te, ee, ue), S.extent, s));
    }
  }
  function J(_, ...N) {
    if (this.__zooming) {
      var S = b(this, N).event(_), D = _.changedTouches, L = D.length, q, te;
      for (Ga(_), f && clearTimeout(f), f = setTimeout(function() {
        f = null;
      }, h), q = 0; q < L; ++q)
        te = D[q], S.touch0 && S.touch0[2] === te.identifier ? delete S.touch0 : S.touch1 && S.touch1[2] === te.identifier && delete S.touch1;
      if (S.touch1 && !S.touch0 && (S.touch0 = S.touch1, delete S.touch1), S.touch0) S.touch0[1] = this.__zoom.invert(S.touch0[0]);
      else if (S.end(), S.taps === 2 && (te = yn(te, this), Math.hypot(d[0] - te[0], d[1] - te[1]) < g)) {
        var ee = _n(this).on("dblclick.zoom");
        ee && ee.apply(this, arguments);
      }
    }
  }
  return E.wheelDelta = function(_) {
    return arguments.length ? (i = typeof _ == "function" ? _ : Ki(+_), E) : i;
  }, E.filter = function(_) {
    return arguments.length ? (e = typeof _ == "function" ? _ : Ki(!!_), E) : e;
  }, E.touchable = function(_) {
    return arguments.length ? (o = typeof _ == "function" ? _ : Ki(!!_), E) : o;
  }, E.extent = function(_) {
    return arguments.length ? (t = typeof _ == "function" ? _ : Ki([[+_[0][0], +_[0][1]], [+_[1][0], +_[1][1]]]), E) : t;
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
const gg = Symbol("MiniMapSlots"), $3 = ["id", "x", "y", "rx", "ry", "width", "height", "fill", "stroke", "stroke-width", "shape-rendering"], E3 = {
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
    const n = e, i = Tt(gg), o = Dl(), r = De(() => o.style ?? {});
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
    return (d, f) => !d.hidden && d.dimensions.width !== 0 && d.dimensions.height !== 0 ? (w(), C(de, { key: 0 }, [
      p(i)[`node-${n.type}`] ? (w(), ce(kn(p(i)[`node-${n.type}`]), yw(zo({ key: 0 }, { ...n, ...d.$attrs })), null, 16)) : (w(), C("rect", zo({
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
    const n = np(), i = Dl(), o = 200, r = 150, { id: s, edges: a, viewport: l, translateExtent: c, dimensions: u, emits: d, d3Selection: f, d3Zoom: h, getNodesInitialized: y } = Ue(), k = G();
    an(gg, n);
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
    ), b = W(() => iu(y.value.filter((L) => !L.hidden))), P = W(() => ({
      x: -l.value.x / l.value.zoom,
      y: -l.value.y / l.value.zoom,
      width: u.value.width / l.value.zoom,
      height: u.value.height / l.value.zoom
    })), I = W(
      () => y.value && y.value.length ? Lx(b.value, P.value) : P.value
    ), R = W(() => {
      const L = I.value.width / g.value, q = I.value.height / E.value;
      return Math.max(L, q);
    }), A = W(() => {
      const L = R.value * g.value, q = R.value * E.value, te = e.offsetScale * R.value;
      return {
        offset: te,
        x: I.value.x - (L - I.value.width) / 2 - te,
        y: I.value.y - (q - I.value.height) / 2 - te,
        width: L + te * 2,
        height: q + te * 2
      };
    }), V = W(() => !A.value.x || !A.value.y ? "" : `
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
    ip(
      (L) => {
        if (k.value) {
          const q = _n(k.value), te = (Z) => {
            if (Z.sourceEvent.type !== "wheel" || !f.value || !h.value)
              return;
            const ie = Z.sourceEvent.ctrlKey && oi() ? 10 : 1, ne = -Z.sourceEvent.deltaY * (Z.sourceEvent.deltaMode === 1 ? 0.05 : Z.sourceEvent.deltaMode ? 1 : 2e-3) * e.zoomStep, Q = l.value.zoom * 2 ** (ne * ie);
            h.value.scaleTo(f.value, Q);
          }, ee = (Z) => {
            if (Z.sourceEvent.type !== "mousemove" || !f.value || !h.value)
              return;
            const ie = R.value * Math.max(1, l.value.zoom) * (e.inversePan ? -1 : 1), ne = {
              x: l.value.x - Z.sourceEvent.movementX * ie,
              y: l.value.y - Z.sourceEvent.movementY * ie
            }, Q = [
              [0, 0],
              [u.value.width, u.value.height]
            ], X = Tu.translate(ne.x, ne.y).scale(l.value.zoom), F = h.value.constrain()(X, Q, c.value);
            h.value.transform(f.value, F);
          }, ue = _3().wheelDelta((Z) => fl(Z) * (e.zoomStep / 10)).on("zoom", e.pannable ? ee : () => {
          }).on("zoom.wheel", e.zoomable ? te : () => {
          });
          q.call(ue), L(() => {
            q.on("zoom", null);
          });
        }
      },
      { flush: "post" }
    );
    function T(L) {
      const [q, te] = yn(L);
      t("click", { event: L, position: { x: q, y: te } });
    }
    function J(L, q) {
      const te = { event: L, node: q, connectedEdges: On([q], a.value) };
      d.miniMapNodeClick(te), t("nodeClick", te);
    }
    function _(L, q) {
      const te = { event: L, node: q, connectedEdges: On([q], a.value) };
      d.miniMapNodeDoubleClick(te), t("nodeDblclick", te);
    }
    function N(L, q) {
      const te = { event: L, node: q, connectedEdges: On([q], a.value) };
      d.miniMapNodeMouseEnter(te), t("nodeMouseenter", te);
    }
    function S(L, q) {
      const te = { event: L, node: q, connectedEdges: On([q], a.value) };
      d.miniMapNodeMouseMove(te), t("nodeMousemove", te);
    }
    function D(L, q) {
      const te = { event: L, node: q, connectedEdges: On([q], a.value) };
      d.miniMapNodeMouseLeave(te), t("nodeMouseleave", te);
    }
    return (L, q) => (w(), ce(p(Dh), {
      position: L.position,
      class: _e(["vue-flow__minimap", { pannable: L.pannable, zoomable: L.zoomable }])
    }, {
      default: le(() => [
        (w(), C("svg", {
          ref_key: "el",
          ref: k,
          width: g.value,
          height: E.value,
          viewBox: [A.value.x, A.value.y, A.value.width, A.value.height].join(" "),
          role: "img",
          "aria-labelledby": `vue-flow__minimap-${p(s)}`,
          onClick: T
        }, [
          L.ariaLabel ? (w(), C("title", {
            key: 0,
            id: `vue-flow__minimap-${p(s)}`
          }, j(L.ariaLabel), 9, C3)) : Y("", !0),
          (w(!0), C(de, null, Me(p(y), (te) => (w(), ce(x3, {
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
            onClick: (ee) => J(ee, te),
            onDblclick: (ee) => _(ee, te),
            onMouseenter: (ee) => N(ee, te),
            onMousemove: (ee) => S(ee, te),
            onMouseleave: (ee) => D(ee, te)
          }, null, 8, ["id", "position", "dimensions", "selected", "dragging", "style", "class", "color", "border-radius", "stroke-color", "stroke-width", "shape-rendering", "type", "hidden", "onClick", "onDblclick", "onMouseenter", "onMousemove", "onMouseleave"]))), 128)),
          v("path", {
            class: "vue-flow__minimap-mask",
            d: V.value,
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
    const l = W(() => aO(n.items, o.value, xw));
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
    function y($, m) {
      const M = f($, m), b = new Set(d.value);
      b.has(M) ? b.delete(M) : b.add(M), d.value = b;
    }
    function k($) {
      if ($.items.length < oO)
        return $.items.map((M) => ({ kind: "item", key: M.paletteId, item: M }));
      const m = [];
      for (const M of rO($.items)) {
        const b = h($.cat, M.module);
        if (m.push({ kind: "sub", key: `s:${M.module}`, module: M.module, count: M.items.length, open: b }), b) for (const P of M.items) m.push({ kind: "item", key: `${M.module}:${P.paletteId}`, item: P });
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
    return ($, m) => (w(), C("div", T3, [
      B(p(gp), { class: "wf-palette-search" }, {
        default: le(() => [
          B(p(mp), null, {
            default: le(() => [
              B(p(se), {
                icon: "tabler:search",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }),
          B(p(ct), {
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
        e.loading ? (w(), C("div", A3, [
          B(p(xt), {
            class: "wf-status-spinner",
            "stroke-width": "4",
            "aria-label": "Loading catalog"
          }),
          m[3] || (m[3] = v("span", null, "Loading the catalog…", -1))
        ])) : Y("", !0),
        (w(!0), C(de, null, Me(e.loading ? [] : l.value, (M) => (w(), C("div", {
          key: M.cat,
          class: "wf-palette-group"
        }, [
          M.cat === "Notes" ? (w(), C(de, { key: 0 }, [
            B(p(we), {
              class: "wf-palette-cat",
              severity: "secondary",
              text: "",
              "aria-expanded": a(M.cat),
              "aria-controls": u(M.cat),
              onClick: (b) => c(M.cat)
            }, {
              default: le(() => [
                B(p(se), {
                  icon: a(M.cat) ? "tabler:chevron-down" : "tabler:chevron-right",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                m[4] || (m[4] = v("span", null, "Notes", -1))
              ]),
              _: 2
            }, 1032, ["aria-expanded", "aria-controls", "onClick"]),
            a(M.cat) ? (w(), C("div", {
              key: 0,
              id: u(M.cat)
            }, [
              B(p(we), {
                class: "wf-palette-item",
                severity: "secondary",
                text: "",
                draggable: "true",
                onClick: m[1] || (m[1] = (b) => i("place-note")),
                onDragstart: E
              }, {
                default: le(() => [
                  v("span", D3, [
                    B(p(se), {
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
              a(M.cat) ? (w(), ce(p(we), {
                key: 0,
                class: "wf-palette-item",
                severity: "secondary",
                text: "",
                draggable: "true",
                onClick: m[2] || (m[2] = (b) => i("place-frame")),
                onDragstart: x
              }, {
                default: le(() => [
                  v("span", P3, [
                    B(p(se), {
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
          ], 64)) : (w(), C(de, { key: 1 }, [
            B(p(we), {
              class: "wf-palette-cat",
              severity: "secondary",
              text: "",
              "aria-expanded": a(M.cat),
              "aria-controls": u(M.cat),
              onClick: (b) => c(M.cat)
            }, {
              default: le(() => [
                B(p(se), {
                  icon: a(M.cat) ? "tabler:chevron-down" : "tabler:chevron-right",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                v("span", null, j(M.cat), 1),
                v("span", L3, j(M.items.length), 1)
              ]),
              _: 2
            }, 1032, ["aria-expanded", "aria-controls", "onClick"]),
            a(M.cat) ? (w(), C("div", {
              key: 0,
              id: u(M.cat)
            }, [
              (w(!0), C(de, null, Me(k(M), (b) => (w(), C(de, {
                key: b.key
              }, [
                b.kind === "sub" ? (w(), ce(p(we), {
                  key: 0,
                  class: "wf-palette-subcat",
                  severity: "secondary",
                  text: "",
                  "aria-expanded": b.open,
                  onClick: (P) => y(M.cat, b.module)
                }, {
                  default: le(() => [
                    B(p(se), {
                      icon: b.open ? "tabler:chevron-down" : "tabler:chevron-right",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"]),
                    v("span", null, j(b.module), 1),
                    v("span", V3, j(b.count), 1)
                  ]),
                  _: 2
                }, 1032, ["aria-expanded", "onClick"])) : (w(), ce(p(we), {
                  key: 1,
                  class: "wf-palette-item",
                  severity: "secondary",
                  text: "",
                  draggable: "true",
                  onClick: (P) => i("place", b.item),
                  onDragstart: (P) => g(P, b.item)
                }, {
                  default: le(() => [
                    v("span", {
                      class: _e(["wf-palette-ico", `wf-palette-ico--${b.item.kind}`])
                    }, [
                      B(p(se), {
                        icon: b.item.icon,
                        "aria-hidden": "true"
                      }, null, 8, ["icon"])
                    ], 2),
                    v("span", F3, [
                      v("span", z3, j(b.item.title), 1),
                      b.item.subtitle ? (w(), C("span", H3, j(b.item.subtitle), 1)) : Y("", !0)
                    ])
                  ]),
                  _: 2
                }, 1032, ["onClick", "onDragstart"]))
              ], 64))), 128))
            ], 8, B3)) : Y("", !0)
          ], 64))
        ]))), 128)),
        e.errors.length ? (w(), ce(p(Xe), {
          key: 1,
          class: "wf-palette-errors",
          severity: "warn",
          closable: !1
        }, {
          default: le(() => [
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
      if (l && !wv(l)) return l;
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
      const c = Hl({ status: "failed", error: typeof a.error == "string" ? a.error : void 0 });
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
    }), (c, u) => (w(), C("section", G3, [
      v("div", Y3, [
        B(p(se), {
          icon: "tabler:timeline-event",
          "aria-hidden": "true"
        }),
        u[2] || (u[2] = v("span", null, "Timeline", -1))
      ]),
      u[5] || (u[5] = v("p", { class: "wf-panel-hint" }, "Steps and outcomes recorded for this run.", -1)),
      o.value ? (w(), C("div", X3, [
        B(p(xt), {
          class: "wf-status-spinner",
          "stroke-width": "4",
          "aria-label": "Loading timeline"
        }),
        u[3] || (u[3] = v("span", null, "Loading timeline…", -1))
      ])) : s.value ? (w(), ce(p(Xe), {
        key: 1,
        severity: "error",
        closable: !1
      }, {
        default: le(() => [
          me(j(s.value) + " ", 1),
          B(p(we), {
            label: "Try again",
            link: "",
            size: "small",
            onClick: u[0] || (u[0] = (d) => l())
          })
        ]),
        _: 1
      })) : a.value?.events.length ? (w(), C("ol", Z3, [
        (w(!0), C(de, null, Me(p(j3)(a.value.events, e.nodeHeaders), (d) => (w(), C("li", {
          key: d.key,
          class: _e(["wf-timeline-event", { "is-link": !!d.defNodeId }])
        }, [
          d.defNodeId ? (w(), C("button", {
            key: 0,
            type: "button",
            class: "wf-timeline-btn",
            title: `Focus ${d.title} on canvas`,
            onClick: (f) => i("select-node", d.defNodeId)
          }, [
            v("div", Q3, [
              v("span", eP, j(d.title), 1),
              B(p(se), {
                icon: "tabler:focus-2",
                class: "wf-timeline-go",
                "aria-hidden": "true"
              })
            ]),
            v("span", tP, j(p(Gt)(d.occurredAt)), 1),
            v("p", nP, j(d.outcome), 1)
          ], 8, J3)) : (w(), C("div", oP, [
            v("div", iP, [
              v("span", rP, j(d.title), 1)
            ]),
            v("span", sP, j(p(Gt)(d.occurredAt)), 1),
            v("p", aP, j(d.outcome), 1)
          ]))
        ], 2))), 128))
      ])) : (w(), C("p", K3, "No activity was recorded for this run.")),
      a.value?.next_offset != null ? (w(), ce(p(we), {
        key: 4,
        severity: "secondary",
        outlined: "",
        disabled: r.value,
        loading: r.value,
        onClick: u[1] || (u[1] = (d) => l(!1))
      }, {
        default: le(() => [
          r.value ? Y("", !0) : (w(), ce(p(se), {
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
}, Hf = /* @__PURE__ */ Ce({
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
      const N = c(_);
      return a.value[d(_)] || u(N.title) || u(N.name) || "Tool";
    }
    function h(_) {
      return u(c(_).name);
    }
    async function y(_, N) {
      const S = [...new Set(_.flatMap((D) => D.toolCalls.map(d).filter(Boolean)))];
      if (S.length)
        try {
          const { data: D } = await ho.get(`/api/v1/agents/tools?ids=${encodeURIComponent(S.join(","))}`);
          if (N !== l) return;
          const L = {}, q = Array.isArray(D?.tools) ? D.tools : [];
          for (const te of q) {
            const ee = u(te?.id), ue = u(te?.title);
            ee && ue && (L[ee] = ue);
          }
          a.value = L;
        } catch {
        }
    }
    async function k() {
      const _ = ++l;
      r.value = null, a.value = {}, s.value = "";
      const N = n.node;
      if (N) {
        o.value = !0;
        try {
          const S = await Wl(n.workflowId, n.run.run_id, N.id), D = hp(S, {
            failed: n.nodeStatus === "failed",
            runError: n.run.error
          });
          if (_ !== l) return;
          r.value = D, y(D.agentActions, _);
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
      return _ != null ? Ul(_) : "";
    }), x = W(() => {
      const _ = r.value?.output;
      return _ ?? (n.node?.kind === "finish" ? n.run.output ?? null : null);
    }), $ = W(() => {
      const _ = r.value;
      return !!_ && (_.input != null || x.value != null || _.error != null || _.agentActions.length > 0);
    }), m = W(() => {
      const _ = n.run.step_data_retention_days, N = Date.parse(n.run.finished_at ?? "");
      return _ != null && Number.isFinite(N) && Date.now() - N > _ * 864e5;
    }), M = W(() => {
      const _ = r.value;
      return _ ? _.dataUnavailable || m.value && !$.value : !1;
    }), b = W(() => x.value != null), P = W(() => Po(n.run.flow_ref?.version ?? 0)), I = G("overview"), R = G(!1), A = G("");
    function V(_) {
      const N = gr(_);
      return N === "ok" ? "success" : N === "error" ? "danger" : "info";
    }
    function T() {
      n.answerRoute && sp.navigate(n.answerRoute);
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
    return (_, N) => (w(), C("aside", uP, [
      B(p(we), {
        class: "wf-panel-close",
        text: "",
        rounded: "",
        severity: "secondary",
        title: "Close inspector",
        "aria-label": "Close inspector",
        onClick: N[0] || (N[0] = (S) => i("close"))
      }, {
        default: le(() => [
          B(p(se), {
            icon: "tabler:x",
            "aria-hidden": "true"
          })
        ]),
        _: 1
      }),
      v("div", cP, [
        B(p(se), {
          icon: "tabler:history",
          "aria-hidden": "true"
        }),
        N[6] || (N[6] = v("span", { class: "wf-panel-hdr-kind" }, "Viewing run", -1))
      ]),
      v("p", dP, [
        B(p($t), {
          class: "wf-run-status-tag",
          severity: V(p(qo)(e.run)),
          value: p(so)(p(qo)(e.run))
        }, null, 8, ["severity", "value"]),
        B(p($t), {
          class: "wf-run-version-tag",
          severity: P.value.kind === "published" ? "secondary" : "warn",
          value: P.value.label,
          title: P.value.title
        }, null, 8, ["severity", "value", "title"]),
        v("span", null, [
          me(" Run " + j(p(mr)(e.run.run_id)) + " · started " + j(p(Gt)(e.run.started_at)), 1),
          e.run.finished_at ? (w(), C("span", fP, " · finished " + j(p(Gt)(e.run.finished_at)), 1)) : Y("", !0),
          N[7] || (N[7] = me(". Read-only — nothing here can be edited.", -1))
        ])
      ]),
      v("div", pP, [
        B(p(we), {
          severity: "secondary",
          outlined: "",
          onClick: N[1] || (N[1] = (S) => i("rerun"))
        }, {
          default: le(() => [
            B(p(se), {
              icon: "tabler:refresh",
              "aria-hidden": "true"
            }),
            N[8] || (N[8] = v("span", null, "Re-run with same input", -1))
          ]),
          _: 1
        }),
        B(p(we), {
          severity: "secondary",
          outlined: "",
          onClick: N[2] || (N[2] = (S) => i("exit-run"))
        }, {
          default: le(() => [
            B(p(se), {
              icon: "tabler:pencil",
              "aria-hidden": "true"
            }),
            N[9] || (N[9] = v("span", null, "Back to editing", -1))
          ]),
          _: 1
        })
      ]),
      v("div", hP, [
        B(p(we), {
          severity: "secondary",
          outlined: "",
          disabled: R.value,
          loading: R.value,
          onClick: J
        }, {
          default: le(() => [
            R.value ? Y("", !0) : (w(), ce(p(se), {
              key: 0,
              icon: "tabler:download",
              "aria-hidden": "true"
            })),
            N[10] || (N[10] = v("span", null, "Download run details", -1))
          ]),
          _: 1
        }, 8, ["disabled", "loading"])
      ]),
      A.value ? (w(), ce(p(Xe), {
        key: 0,
        severity: "error",
        closable: !1
      }, {
        default: le(() => [
          me(j(A.value), 1)
        ]),
        _: 1
      })) : Y("", !0),
      B(p(cb), {
        value: I.value,
        "onUpdate:value": N[3] || (N[3] = (S) => I.value = S),
        class: "wf-run-tabs"
      }, {
        default: le(() => [
          B(p(ub), { "aria-label": "Run inspector sections" }, {
            default: le(() => [
              B(p(dc), { value: "overview" }, {
                default: le(() => [...N[11] || (N[11] = [
                  me("Overview", -1)
                ])]),
                _: 1
              }),
              B(p(dc), { value: "timeline" }, {
                default: le(() => [...N[12] || (N[12] = [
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
      I.value === "timeline" ? (w(), ce(lP, {
        key: 1,
        "workflow-id": e.workflowId,
        "run-id": e.run.run_id,
        "node-headers": e.nodeHeaders,
        onSelectNode: N[4] || (N[4] = (S) => i("select-node", S))
      }, null, 8, ["workflow-id", "run-id", "node-headers"])) : e.node ? (w(), C(de, { key: 3 }, [
        v("div", gP, j(g.value), 1),
        e.nodeStatus ? (w(), C("p", mP, [
          B(p($t), {
            class: "wf-run-status-tag",
            severity: V(e.nodeStatus),
            value: p(so)(e.nodeStatus)
          }, null, 8, ["severity", "value"]),
          E.value ? (w(), C("span", yP, [
            B(p(se), {
              icon: "tabler:clock",
              "aria-hidden": "true"
            }),
            me(j(E.value), 1)
          ])) : Y("", !0)
        ])) : Y("", !0),
        e.nodeStatus === "awaiting" && e.answerRoute ? (w(), C("div", wP, [
          B(p(we), {
            size: "small",
            onClick: T
          }, {
            default: le(() => [
              B(p(se), {
                icon: "tabler:inbox",
                "aria-hidden": "true"
              }),
              N[13] || (N[13] = v("span", null, "Answer in Inbox", -1))
            ]),
            _: 1
          })
        ])) : Y("", !0),
        o.value ? (w(), C("div", bP, [
          B(p(xt), {
            class: "wf-status-spinner",
            "stroke-width": "4",
            "aria-label": "Loading step data"
          }),
          N[14] || (N[14] = v("span", null, "Loading this step’s data…", -1))
        ])) : s.value ? (w(), ce(p(Xe), {
          key: 3,
          severity: "error",
          closable: !1
        }, {
          default: le(() => [
            me(j(s.value), 1)
          ]),
          _: 1
        })) : r.value ? (w(), C(de, { key: 4 }, [
          r.value.error ? (w(), C("div", kP, [
            v("div", _P, [
              B(p(se), {
                icon: "tabler:alert-triangle",
                "aria-hidden": "true"
              }),
              v("span", null, j(r.value.error.message), 1)
            ]),
            r.value.error.code ? (w(), C("span", $P, j(r.value.error.code), 1)) : Y("", !0),
            r.value.error.hasDetail ? r.value.error.detail != null ? (w(), ce($o, {
              key: 2,
              value: r.value.error.detail,
              label: "Error detail",
              icon: "tabler:alert-triangle",
              open: !1
            }, null, 8, ["value"])) : Y("", !0) : (w(), C("p", EP, "No further detail was recorded for this failure. Re-run with the same input to try again, or open the step to adjust it."))
          ])) : Y("", !0),
          b.value ? (w(), C("div", xP, [
            v("div", SP, [
              v("strong", null, j(e.pinnedOutput ? "Test output pinned" : "Pin test output"), 1),
              v("small", null, j(e.pinnedOutput ? "Saved locally for inspecting this step while editing. Test runs still execute every step." : "Save this output locally to inspect while editing downstream steps."), 1)
            ]),
            v("button", {
              type: "button",
              class: _e(["wf-pin-btn", e.pinnedOutput && "is-pinned"]),
              onClick: N[5] || (N[5] = (S) => i("toggle-pin", e.node.id, x.value))
            }, [
              B(p(se), {
                icon: e.pinnedOutput ? "tabler:pin-filled" : "tabler:pin",
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              v("span", null, j(e.pinnedOutput ? "Pinned" : "Pin data"), 1)
            ], 2)
          ])) : Y("", !0),
          M.value ? (w(), ce(p(Xe), {
            key: 2,
            severity: "info",
            closable: !1
          }, {
            default: le(() => [
              N[15] || (N[15] = me("Step data is no longer available", -1)),
              e.run.step_data_retention_days != null ? (w(), C("span", CP, ". Step data is kept for " + j(e.run.step_data_retention_days) + " days.", 1)) : Y("", !0)
            ]),
            _: 1
          })) : Y("", !0),
          r.value.input != null ? (w(), ce($o, {
            key: 3,
            value: r.value.input,
            label: "Input",
            icon: "tabler:login-2"
          }, null, 8, ["value"])) : Y("", !0),
          b.value ? (w(), ce($o, {
            key: 4,
            value: x.value,
            label: "Output",
            icon: "tabler:logout-2"
          }, null, 8, ["value"])) : Y("", !0),
          r.value.agentActions.length ? (w(), C("section", NP, [
            v("div", IP, [
              B(p(se), {
                icon: "tabler:robot",
                "aria-hidden": "true"
              }),
              N[16] || (N[16] = v("span", null, "Agent trace", -1))
            ]),
            (w(!0), C(de, null, Me(r.value.agentActions, (S, D) => (w(), C("div", {
              key: D,
              class: "wf-run-trace-item"
            }, [
              v("p", MP, j(S.toolCalls.length ? `Called ${S.toolCalls.length} tool${S.toolCalls.length === 1 ? "" : "s"}` : "No tools were called — the model answered directly."), 1),
              S.toolCalls.length ? (w(), C(de, { key: 0 }, [
                v("ul", TP, [
                  (w(!0), C(de, null, Me(S.toolCalls, (L, q) => (w(), C("li", { key: q }, [
                    v("strong", null, j(f(L)), 1),
                    h(L) && h(L) !== f(L) ? (w(), C("span", OP, " · " + j(h(L)), 1)) : Y("", !0),
                    d(L) ? (w(), C("code", AP, j(d(L)), 1)) : Y("", !0)
                  ]))), 128))
                ]),
                B($o, {
                  value: S.toolCalls,
                  label: "Tool call details",
                  icon: "tabler:tool",
                  open: !1
                }, null, 8, ["value"])
              ], 64)) : Y("", !0),
              B($o, {
                value: S.raw,
                label: "Generation",
                icon: "tabler:sparkles",
                open: !1
              }, null, 8, ["value"])
            ]))), 128))
          ])) : Y("", !0),
          !$.value && !M.value ? (w(), C("p", RP, "This step recorded no input or output in this run.")) : Y("", !0)
        ], 64)) : Y("", !0)
      ], 64)) : (w(), C("p", vP, "Click a step on the canvas to see what it received and produced in this run."))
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
      status: qo(l),
      ver: Po(l.flow_ref?.version ?? 0),
      cause: Hl(l),
      origin: Kw(l),
      duration: l.started_at && l.finished_at ? Ul(Date.parse(l.finished_at) - Date.parse(l.started_at)) : "—"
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
    return (l, c) => (w(), ce(p(Ut), {
      visible: !0,
      modal: "",
      "dismissable-mask": "",
      header: "Runs",
      class: "wf-sim-pop wf-runs-pop",
      "onUpdate:visible": a
    }, {
      default: le(() => [
        e.loading ? (w(), C("div", DP, [
          B(p(xt), {
            class: "wf-status-spinner",
            "stroke-width": "4",
            "aria-label": "Loading runs"
          }),
          c[0] || (c[0] = v("span", null, "Loading runs…", -1))
        ])) : e.error ? (w(), ce(p(Xe), {
          key: 1,
          severity: "error",
          closable: !1
        }, {
          default: le(() => [
            me(j(e.error), 1)
          ]),
          _: 1
        })) : o.value.length ? (w(), C("div", LP, [
          v("div", BP, [
            v("span", VP, j(r.value.total) + " " + j(r.value.total === 1 ? "run" : "runs") + " · newest first", 1),
            r.value.failed || r.value.waiting ? (w(), C("span", FP, [
              r.value.failed ? (w(), C("span", zP, j(r.value.failed) + " failed", 1)) : Y("", !0),
              r.value.waiting ? (w(), C("span", HP, j(r.value.waiting) + " waiting", 1)) : Y("", !0)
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
            (w(!0), C(de, null, Me(o.value, ({ row: u, status: d, ver: f, cause: h, origin: y, duration: k }) => (w(), ce(p(we), {
              key: u.run_id,
              text: "",
              class: "wf-runs-row",
              onClick: (g) => i("select", u)
            }, {
              default: le(() => [
                v("span", qP, [
                  B(p($t), {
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
                    y ? (w(), C("span", XP, "·")) : Y("", !0),
                    y ? (w(), C("span", KP, j(y), 1)) : Y("", !0)
                  ]),
                  h ? (w(), C("span", {
                    key: 0,
                    class: "wf-runs-cause",
                    title: h
                  }, j(h), 9, ZP)) : Y("", !0)
                ]),
                v("span", JP, j(k), 1),
                v("span", QP, [
                  B(p($t), {
                    class: "wf-run-version-tag",
                    severity: f.kind === "published" ? "secondary" : "warn",
                    value: f.label,
                    title: f.title
                  }, null, 8, ["severity", "value", "title"])
                ]),
                B(p(se), {
                  icon: "tabler:chevron-right",
                  class: "wf-runs-go",
                  "aria-hidden": "true"
                })
              ]),
              _: 2
            }, 1032, ["onClick"]))), 128))
          ])
        ])) : (w(), C("p", PP, "No runs yet. Choose “Run with an input”, or publish and trigger this Workflow, to see runs here."))
      ]),
      _: 1
    }));
  }
});
function t4(e, t) {
  return t == null ? !1 : e > t;
}
function Ya(e, t) {
  return t ?? e.length;
}
function n4(e) {
  const t = e?.input_keys ?? [], n = e?.output_keys ?? [], i = e?.error_keys ?? [], o = Ya(t, e?.input_count), r = Ya(n, e?.output_count), s = Ya(i, e?.error_count);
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
function Xa(e, t) {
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
    const n = e, i = t, o = G(!1), r = G(""), s = G([]), a = G(null), l = G(null), c = G(!1), u = G(""), d = G(null), f = G(null), h = G(!1), y = G(""), k = G(!1), g = G(""), E = yp();
    async function x() {
      o.value = !0, r.value = "";
      try {
        s.value = await wp(n.workflowId), s.value.length && $(s.value[0].version);
      } catch (N) {
        r.value = qe(N, "Couldn’t load version history.");
      } finally {
        o.value = !1;
      }
    }
    async function $(N) {
      a.value = N, l.value = null, u.value = "", f.value = null, y.value = "", c.value = !0;
      try {
        const S = await bp(n.workflowId, N);
        if (a.value !== N) return;
        l.value = S;
      } catch (S) {
        u.value = qe(S, "Couldn’t load this version.");
      } finally {
        a.value === N && (c.value = !1);
      }
    }
    je(x), Ne(() => n.workflowId, () => {
      a.value = null, l.value = null, x();
    });
    const m = W(() => s.value[0] ?? null), M = W(() => t4(n.definitionEditSeq, m.value?.def_seq)), b = W(() => l.value ? n4(l.value.interface) : null), P = W(() => {
      const N = s.value.findIndex((S) => S.version === a.value);
      return N >= 0 ? s.value[N + 1]?.version ?? null : null;
    }), I = W(() => d.value || P.value), R = W(() => s.value.filter((N) => N.version !== a.value)), A = W(() => [
      { label: "previous version", value: null },
      ...R.value.map((N) => ({ label: `v${N.version}`, value: N.version }))
    ]);
    async function V() {
      if (!(a.value == null || I.value == null || h.value)) {
        h.value = !0, y.value = "", f.value = null;
        try {
          const N = Math.min(a.value, I.value), S = Math.max(a.value, I.value);
          f.value = await rb(n.workflowId, N, S);
        } catch (N) {
          y.value = qe(N, "Couldn’t load this version diff.");
        } finally {
          h.value = !1;
        }
      }
    }
    async function T() {
      if (!(a.value == null || k.value)) {
        k.value = !0, g.value = "";
        try {
          i("restore", await sb(n.workflowId, a.value));
        } catch (N) {
          g.value = qe(N, "Couldn’t restore this version as a new draft.");
        } finally {
          k.value = !1;
        }
      }
    }
    function J() {
      if (a.value == null || k.value) return;
      const N = {
        group: "version-restore",
        header: "Restore as new draft",
        message: o4(a.value),
        rejectLabel: "Cancel",
        rejectProps: { severity: "secondary", outlined: !0 },
        acceptLabel: "Create new draft",
        accept: () => {
          T();
        }
      };
      E.require(N);
    }
    function _(N) {
      N || i("close");
    }
    return (N, S) => (w(), C(de, null, [
      B(p(kp), { group: "version-restore" }),
      B(p(Ut), {
        visible: !0,
        modal: "",
        "dismissable-mask": "",
        header: "Version history",
        class: "wf-sim-pop wf-vers-pop",
        "onUpdate:visible": _
      }, {
        default: le(() => [
          o.value ? (w(), C("div", l4, [
            B(p(xt), {
              class: "wf-status-spinner",
              "stroke-width": "4",
              "aria-label": "Loading versions"
            }),
            S[1] || (S[1] = v("span", null, "Loading versions…", -1))
          ])) : r.value ? (w(), ce(p(Xe), {
            key: 1,
            severity: "error",
            closable: !1
          }, {
            default: le(() => [
              me(j(r.value), 1)
            ]),
            _: 1
          })) : (w(), C(de, { key: 2 }, [
            s.value.length ? (w(), C(de, { key: 1 }, [
              v("p", {
                class: _e(["wf-vers-draft", M.value ? "is-pending" : "is-clean"]),
                role: "status"
              }, [
                B(p(se), {
                  icon: M.value ? "tabler:pencil" : "tabler:circle-check",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                M.value ? (w(), C("span", c4, "Draft has unpublished edits since v" + j(m.value?.version) + ".", 1)) : (w(), C("span", d4, "Draft matches v" + j(m.value?.version) + " — nothing to publish.", 1))
              ], 2),
              v("div", f4, [
                (w(!0), C(de, null, Me(s.value, (D, L) => (w(), ce(p(we), {
                  key: D.version,
                  class: _e(["wf-vers-row", D.version === a.value && "is-selected"]),
                  text: "",
                  severity: "secondary",
                  onClick: (q) => $(D.version)
                }, {
                  default: le(() => [
                    B(p($t), {
                      class: "wf-version-tag",
                      severity: "secondary",
                      value: `v${D.version}`
                    }, null, 8, ["value"]),
                    v("span", p4, [
                      v("span", h4, [
                        me(j(p(Gt)(D.created_at)), 1),
                        L === 0 ? (w(), C("span", v4, "Current")) : Y("", !0)
                      ]),
                      v("span", g4, j(D.created_by || "Unknown"), 1)
                    ]),
                    B(p(se), {
                      icon: "tabler:chevron-right",
                      class: "wf-runs-go",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 2
                }, 1032, ["class", "onClick"]))), 128))
              ]),
              a.value != null ? (w(), C("section", m4, [
                c.value ? (w(), C("div", y4, [
                  B(p(xt), {
                    class: "wf-status-spinner",
                    "stroke-width": "4",
                    "aria-label": `Loading version ${a.value}`
                  }, null, 8, ["aria-label"]),
                  v("span", null, "Loading v" + j(a.value) + "…", 1)
                ])) : u.value ? (w(), ce(p(Xe), {
                  key: 1,
                  severity: "error",
                  closable: !1
                }, {
                  default: le(() => [
                    me(j(u.value), 1)
                  ]),
                  _: 1
                })) : l.value && b.value ? (w(), C(de, { key: 2 }, [
                  v("div", w4, [
                    v("span", b4, "v" + j(l.value.version) + " inputs and results", 1),
                    S[2] || (S[2] = v("span", { class: "wf-vers-detail-note" }, "Read-only", -1))
                  ]),
                  b.value.empty ? (w(), C("p", k4, "This version does not define expected input, a result, or error details.")) : (w(), C("dl", _4, [
                    v("div", $4, [
                      S[3] || (S[3] = v("dt", null, "In", -1)),
                      v("dd", null, j(p(Xa)(b.value.input, b.value.inputCount)), 1)
                    ]),
                    v("div", E4, [
                      S[4] || (S[4] = v("dt", null, "Out", -1)),
                      v("dd", null, j(p(Xa)(b.value.output, b.value.outputCount)), 1)
                    ]),
                    v("div", x4, [
                      S[5] || (S[5] = v("dt", null, "Error", -1)),
                      v("dd", null, j(p(Xa)(b.value.error, b.value.errorCount)), 1)
                    ])
                  ])),
                  v("div", S4, [
                    R.value.length ? (w(), C("label", C4, [
                      S[6] || (S[6] = me("Compare with ", -1)),
                      B(p(zt), {
                        modelValue: d.value,
                        "onUpdate:modelValue": S[0] || (S[0] = (D) => d.value = D),
                        options: A.value,
                        "option-label": "label",
                        "option-value": "value",
                        "aria-label": "Compare with version"
                      }, null, 8, ["modelValue", "options"])
                    ])) : Y("", !0),
                    B(p(we), {
                      severity: "secondary",
                      outlined: "",
                      disabled: !I.value || h.value,
                      loading: h.value,
                      onClick: V
                    }, {
                      default: le(() => [
                        h.value ? Y("", !0) : (w(), ce(p(se), {
                          key: 0,
                          icon: "tabler:git-compare",
                          "aria-hidden": "true"
                        })),
                        S[7] || (S[7] = v("span", null, "Compare", -1))
                      ]),
                      _: 1
                    }, 8, ["disabled", "loading"]),
                    B(p(we), {
                      disabled: k.value,
                      loading: k.value,
                      onClick: J
                    }, {
                      default: le(() => [
                        k.value ? Y("", !0) : (w(), ce(p(se), {
                          key: 0,
                          icon: "tabler:history-up",
                          "aria-hidden": "true"
                        })),
                        S[8] || (S[8] = v("span", null, "Restore as new draft", -1))
                      ]),
                      _: 1
                    }, 8, ["disabled", "loading"])
                  ]),
                  g.value ? (w(), ce(p(Xe), {
                    key: 2,
                    severity: "error",
                    closable: !1
                  }, {
                    default: le(() => [
                      me(j(g.value), 1)
                    ]),
                    _: 1
                  })) : Y("", !0),
                  f.value ? (w(), C("section", N4, [
                    v("div", I4, [
                      v("span", M4, "Changes from v" + j(f.value.from_version) + " to v" + j(f.value.to_version), 1),
                      S[9] || (S[9] = v("span", { class: "wf-vers-detail-note" }, "Read-only", -1))
                    ]),
                    p(a4)(f.value) ? (w(), C(de, { key: 1 }, [
                      f.value.interface.changes.length ? (w(), ce(p(Xe), {
                        key: 0,
                        class: "wf-vers-compat",
                        severity: "warn",
                        closable: !1
                      }, {
                        default: le(() => [
                          B(p(se), {
                            icon: "tabler:alert-triangle",
                            "aria-hidden": "true"
                          }),
                          v("div", null, [
                            S[10] || (S[10] = v("strong", null, "Expected input or result changed", -1)),
                            (w(!0), C(de, null, Me(f.value.interface.changes, (D, L) => (w(), C("span", { key: L }, j(p(s4)(D)), 1))), 128))
                          ])
                        ]),
                        _: 1
                      })) : Y("", !0),
                      (w(!0), C(de, null, Me([{ label: "Steps added", rows: f.value.graph.nodes.added }, { label: "Steps removed", rows: f.value.graph.nodes.removed }, { label: "Steps changed", rows: f.value.graph.nodes.changed }, { label: "Connections added", rows: f.value.graph.edges.added }, { label: "Connections removed", rows: f.value.graph.edges.removed }, { label: "Connections changed", rows: f.value.graph.edges.changed }], (D) => Vt((w(), C("div", {
                        key: D.label,
                        class: "wf-vers-diff-group"
                      }, [
                        v("strong", null, j(D.label), 1),
                        (w(!0), C(de, null, Me(p(r4)(D.rows), (L) => (w(), C("span", {
                          key: L.id
                        }, j(L.name), 1))), 128))
                      ])), [
                        [Io, D.rows.length]
                      ])), 128))
                    ], 64)) : (w(), C("p", T4, "No input, result, step, or connection changes were recorded."))
                  ])) : Y("", !0)
                ], 64)) : Y("", !0)
              ])) : Y("", !0)
            ], 64)) : (w(), C("p", u4, " No versions published yet. Publish to save the current Workflow as v1; you can keep editing it as a draft. "))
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
        const y = await bp(n.workflowId, n.publishedVersion);
        if (h !== c) return;
        if (y.version !== n.publishedVersion)
          throw new Error("Published version does not match the request");
        o.value = y.input_schema, a.value = !0;
      } catch (y) {
        h === c && (l.value = db(y, "Could not read the published Workflow"));
      }
    }
    function f(h) {
      h || i("close");
    }
    return Ne(() => [n.workflowId, n.publishedVersion], () => {
      d();
    }, { immediate: !0 }), rt(() => {
      c += 1;
    }), (h, y) => (w(), ce(p(Ut), {
      visible: !0,
      modal: "",
      "dismissable-mask": "",
      header: "Run published Workflow",
      class: "wf-sim-pop wf-published-run-dialog",
      "onUpdate:visible": f
    }, {
      footer: le(() => [
        B(p(we), {
          label: "Close",
          severity: "secondary",
          text: "",
          onClick: y[2] || (y[2] = (k) => i("close"))
        })
      ]),
      default: le(() => [
        v("p", A4, " Run published version " + j(e.publishedVersion) + " with the selected account. Follow its progress in Past runs. ", 1),
        l.value ? (w(), ce(p(Xe), {
          key: 0,
          class: "wf-sim-err",
          severity: "error",
          closable: !1
        }, {
          default: le(() => [
            me(j(l.value), 1)
          ]),
          _: 1
        })) : a.value ? (w(), C(de, { key: 2 }, [
          v("div", D4, [
            y[4] || (y[4] = v("span", { class: "wf-sim-label" }, "Input", -1)),
            B(jl, {
              mode: "value",
              schema: o.value,
              "model-value": r.value,
              "reset-key": p(c),
              rows: 5,
              "onUpdate:modelValue": y[0] || (y[0] = (k) => r.value = k),
              onValid: y[1] || (y[1] = (k) => s.value = k)
            }, null, 8, ["schema", "model-value", "reset-key"])
          ]),
          s.value ? Y("", !0) : (w(), ce(p(Xe), {
            key: 0,
            class: "wf-sim-err",
            severity: "error",
            closable: !1
          }, {
            default: le(() => [...y[5] || (y[5] = [
              me(" Fix the input before queuing a run. ", -1)
            ])]),
            _: 1
          })),
          s.value ? (w(), C("div", P4, [
            B(tr, {
              tag: "wc-manual-task-launcher",
              attrs: { target: u.value, parent: e.workflowId, title: "Published Workflow run" }
            }, null, 8, ["attrs"])
          ])) : Y("", !0)
        ], 64)) : (w(), C("div", R4, [
          B(p(xt), {
            class: "wf-status-spinner",
            "stroke-width": "4",
            "aria-label": "Loading published input"
          }),
          y[3] || (y[3] = v("span", null, "Loading published input…", -1))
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
    return (l, c) => (w(), ce(p(Ut), {
      visible: !0,
      modal: "",
      "dismissable-mask": "",
      header: p(RT),
      class: "wf-trigger-modal",
      "onUpdate:visible": a
    }, {
      default: le(() => [
        v("p", B4, j(p(DT)), 1),
        v("div", V4, [
          r.value ? (w(), ce(kn(o.value.tag), zo({ key: 0 }, o.value.attrs, {
            onClose: c[0] || (c[0] = (u) => i("close"))
          }), null, 16)) : s.value ? (w(), ce(p(Xe), {
            key: 1,
            class: "wf-setup-error",
            severity: "error",
            closable: !1
          }, {
            default: le(() => [
              me(j(s.value), 1)
            ]),
            _: 1
          })) : (w(), C("div", F4, [
            B(p(xt), {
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
        const g = await Vl({ filter: "published" });
        s.value = g.map((E) => Bw(E, {}, [], n.workflowId)).filter((E) => E.callable && !!E.published_version);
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
      return bu(n.upstreamSchema, g.input_schema);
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
    function y(g) {
      return g.is_current;
    }
    function k(g) {
      return g.id === n.selectedId;
    }
    return (g, E) => (w(), ce(Lw, {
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
      "is-disabled": y,
      "is-emphasized": k,
      "empty-class": "wf-palette-empty",
      onSelect: E[0] || (E[0] = (x) => i("select", x))
    }, {
      "before-list": le(() => [
        c.value ? (w(), C("div", H4, [
          v("div", U4, [
            B(p(se), {
              icon: "tabler:route",
              "aria-hidden": "true"
            }),
            v("span", null, j(c.value.title), 1)
          ]),
          v("div", q4, [
            B(p($t), {
              class: "wf-callpick-badge",
              severity: "success",
              value: `Published v${c.value.published_version}`
            }, null, 8, ["value"]),
            c.value.has_draft_changes ? (w(), ce(p($t), {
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
      row: le(({ item: x }) => [
        v("span", j4, [
          B(p(se), {
            icon: "tabler:route",
            "aria-hidden": "true"
          })
        ]),
        v("span", G4, [
          v("span", Y4, j(x.title), 1),
          v("span", X4, [
            x.is_current ? (w(), C("span", K4, "Current")) : Y("", !0),
            v("span", null, "v" + j(x.published_version), 1),
            x.has_draft_changes ? (w(), C("span", Z4, "Draft")) : Y("", !0)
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
          B(p(se), {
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
    function d(y, k) {
      const g = { ...o.value, [y]: k };
      k === void 0 && delete g[y], i("update-node", { retry_policy: g });
    }
    function f(y) {
      return typeof y == "number" ? `${y}ms` : String(y ?? "");
    }
    function h(y) {
      return y.target.value.trim();
    }
    return (y, k) => (w(), C("section", t8, [
      v("div", n8, [
        k[5] || (k[5] = v("h3", { class: "wf-panel-label" }, "Retries", -1)),
        e.node.retry_policy ? (w(), ce(p(we), {
          key: 1,
          label: "Reset",
          "aria-label": "Reset retry policy",
          size: "small",
          text: "",
          onClick: k[1] || (k[1] = (g) => i("update-node", { retry_policy: !1 }))
        })) : (w(), ce(p(we), {
          key: 0,
          label: "Override",
          "aria-label": "Override retry policy",
          size: "small",
          text: "",
          onClick: k[0] || (k[0] = (g) => i("update-node", { retry_policy: { ...r.value } }))
        }))
      ]),
      v("p", o8, j(o.value ? "Maximum attempts includes the first attempt and defaults to 3. A zero attempt limit requires a total window." : "One attempt. Override the retry policy to retry failed attempts."), 1),
      o.value ? (w(), C(de, { key: 0 }, [
        v("div", i8, [
          k[6] || (k[6] = v("label", {
            class: "wf-retry-label",
            for: "wf-retry-attempts"
          }, "Maximum attempts", -1)),
          B(p(Wo), {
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
        (w(), C(de, null, Me(c, (g) => v("div", {
          key: g.field,
          class: "wf-retry-field"
        }, [
          v("label", {
            class: "wf-retry-label",
            for: `wf-retry-${g.field}`
          }, j(g.label), 9, s8),
          B(p(ct), {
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
          B(p(Wo), {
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
          B(p(yr), {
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
      (w(), C(de, null, Me(u, (g) => v("div", {
        key: g.field,
        class: "wf-retry-field"
      }, [
        v("div", f8, [
          v("label", {
            class: "wf-retry-label",
            for: `wf-retry-${g.field}`
          }, j(g.label), 9, p8),
          e.node[g.field] !== void 0 && e.node[g.field] !== !1 ? (w(), ce(p(we), {
            key: 0,
            label: "Reset",
            "aria-label": `Reset ${g.label.toLowerCase()}`,
            text: "",
            size: "small",
            onClick: (E) => i("update-node", { [g.field]: !1 })
          }, null, 8, ["aria-label", "onClick"])) : Y("", !0)
        ]),
        B(p(ct), {
          id: `wf-retry-${g.field}`,
          class: "wf-input",
          "model-value": f(e.node[g.field] || e.execution[g.field]),
          "aria-label": g.label,
          "aria-required": g.field === "schedule_to_close_timeout" && s.value,
          invalid: g.field === "schedule_to_close_timeout" && a.value,
          placeholder: "No timeout",
          onChange: (E) => i("update-node", { [g.field]: h(E) || !1 })
        }, null, 8, ["id", "model-value", "aria-label", "aria-required", "invalid", "onChange"]),
        g.field === "schedule_to_close_timeout" && a.value ? (w(), C("p", h8, "A zero attempt limit requires a positive total window.")) : Y("", !0),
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
const Zi = "The assistant couldn’t draft these settings.";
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
    return o && typeof o == "object" && (typeof o.message == "string" || typeof o.code == "string") ? { error: Qn(o, Zi) } : vp(i) === 404 ? { error: fc, unavailable: !0 } : o ? { error: Qn(o, Zi) } : { error: i instanceof Error && i.message ? i.message : Zi };
  }
  if (!t || typeof t != "object") return { error: fc, unavailable: !0 };
  const n = t;
  return n.success === !1 ? { error: Qn(n, Zi) } : !n.config || typeof n.config != "object" || Array.isArray(n.config) ? { error: "The assistant returned no settings." } : {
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
}, P8 = { class: "wf-config-assist__after" }, L8 = { class: "wf-config-assist__actions" }, Ka = "This step changed while the draft was being prepared. Review the current settings and draft again.", mg = /* @__PURE__ */ Ce({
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
    function y(N) {
      const S = /* @__PURE__ */ new WeakSet();
      function D(L, q) {
        if (q > 20) return "[max-depth]";
        if (!L || typeof L != "object") return L;
        if (S.has(L)) return "[cycle]";
        if (S.add(L), Array.isArray(L)) {
          const ee = L.map((ue) => D(ue, q + 1));
          return S.delete(L), ee;
        }
        const te = {};
        for (const ee of Object.keys(L).sort())
          te[ee] = D(L[ee], q + 1);
        return S.delete(L), te;
      }
      try {
        return JSON.stringify(D(N, 0));
      } catch {
        return "[unserializable]";
      }
    }
    const k = W(() => y([
      n.workflowId,
      n.resetKey,
      n.configSchema || {}
    ])), g = W(() => c.value || n.configSchema || {}), E = W(() => y(n.currentConfig)), x = W(() => y([
      n.workflowId,
      n.resetKey,
      n.configSchema,
      n.currentConfig
    ]));
    function $() {
      const N = r.value || l.value !== null;
      f += 1, h = "", o.value = "", r.value = !1, s.value = N ? Ka : "", a.value = "", l.value = null, c.value = null, u.value = null, d.value = !1;
    }
    Ne(k, $, { flush: "sync" }), Ne(E, (N) => {
      if (h && N === h) {
        h = "";
        return;
      }
      const S = r.value || l.value !== null;
      f += 1, r.value = !1, l.value = null, a.value = "", u.value = null, d.value = !1, S && (s.value = Ka);
    }, { flush: "sync" }), rt(() => {
      f += 1;
    });
    function m(N, S) {
      return y(N) === y(S);
    }
    function M(N) {
      const S = g.value.properties;
      if (S && typeof S == "object" && !Array.isArray(S)) {
        const D = S[N];
        if (D && typeof D == "object" && !Array.isArray(D)) {
          const L = D.title;
          if (typeof L == "string" && L.trim()) return L.trim();
        }
      }
      return N.replace(/_/g, " ").replace(/^./, (D) => D.toUpperCase());
    }
    function b(N) {
      if (N === void 0) return "Not set";
      if (typeof N == "string") return N || "Empty";
      if (Array.isArray(N)) return `${N.length} item${N.length === 1 ? "" : "s"}`;
      if (N && typeof N == "object") {
        const S = N, D = S.properties && typeof S.properties == "object" && !Array.isArray(S.properties) ? Object.keys(S.properties) : [];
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
        return JSON.stringify(N);
      } catch {
        return String(N);
      }
    }
    const P = W(() => Array.from(/* @__PURE__ */ new Set([
      ...Object.keys(n.currentConfig),
      ...Object.keys(l.value || {})
    ])).sort().map((N) => ({
      key: N,
      label: M(N),
      before: n.currentConfig[N],
      after: l.value?.[N],
      changed: !m(n.currentConfig[N], l.value?.[N])
    })));
    function I(N, S = 0) {
      if (!N || typeof N != "object" || Array.isArray(N) || S > 12) return S > 12;
      const D = N;
      if (D.picker != null || D.class != null) return !0;
      const L = D.properties;
      return L && typeof L == "object" && !Array.isArray(L) && Object.values(L).some((q) => I(q, S + 1)) || I(D.items, S + 1) ? !0 : I(D.additionalProperties, S + 1);
    }
    function R(N, S, D) {
      const L = D && typeof D == "object" && !Array.isArray(D) ? D : {};
      if (!(L.type === "object" || !!L.properties && typeof L.properties == "object" && !Array.isArray(L.properties)) || !N || typeof N != "object" || Array.isArray(N) || !S || typeof S != "object" || Array.isArray(S)) return S;
      const te = L.properties && typeof L.properties == "object" && !Array.isArray(L.properties) ? L.properties : {}, ee = { ...N };
      for (const [ue, Z] of Object.entries(S)) {
        const ie = te[ue] ?? (L.additionalProperties && typeof L.additionalProperties == "object" ? L.additionalProperties : void 0);
        ee[ue] = R(ee[ue], Z, ie);
      }
      return ee;
    }
    function A(N) {
      const S = g.value.properties, D = S && typeof S == "object" && !Array.isArray(S) ? S : {};
      if (!Object.keys(D).length) return { ...n.currentConfig, ...N };
      const L = {};
      for (const [q, te] of Object.entries(N)) {
        const ee = D[q], ue = ee && typeof ee == "object" && !Array.isArray(ee) ? ee : {};
        I(ue) || (L[q] = te);
      }
      return R(n.currentConfig, L, g.value);
    }
    async function V() {
      const N = o.value.trim();
      if (!N || r.value) return;
      r.value = !0;
      const S = ++f, D = x.value;
      s.value = "", d.value = !1;
      const L = await C8({
        workflowId: n.workflowId,
        nodeId: n.resetKey,
        intent: N,
        ...n.upstreamSchema ? { upstreamSchema: n.upstreamSchema } : {}
      });
      if (S === f) {
        if (D !== x.value) {
          r.value = !1, l.value = null, a.value = "", s.value = Ka;
          return;
        }
        if (r.value = !1, !S8(L)) {
          s.value = L.error, l.value = null, a.value = "";
          return;
        }
        L.configSchema && (c.value = L.configSchema), l.value = A(L.config), a.value = L.notes || "";
      }
    }
    function T() {
      l.value = null, a.value = "", s.value = "";
    }
    function J() {
      if (!l.value) return;
      u.value = { ...n.currentConfig };
      const N = { ...l.value };
      h = y(N), i("accept", N), l.value = null, a.value = "", d.value = !0;
    }
    function _() {
      if (!u.value) return;
      const N = { ...u.value };
      h = y(N), i("undo", N), u.value = null, d.value = !1;
    }
    return (N, S) => (w(), C("section", N8, [
      v("label", {
        class: "wf-config-assist__label",
        for: `wf-config-intent-${e.resetKey}`
      }, "Describe this step", 8, I8),
      v("div", M8, [
        B(p(ql), {
          id: `wf-config-intent-${e.resetKey}`,
          modelValue: o.value,
          "onUpdate:modelValue": S[0] || (S[0] = (D) => o.value = D),
          class: "wf-textarea",
          rows: "2",
          placeholder: "Explain how this step should behave…",
          onKeydown: [
            nt(Re(V, ["meta", "prevent"]), ["enter"]),
            nt(Re(V, ["ctrl", "prevent"]), ["enter"])
          ]
        }, null, 8, ["id", "modelValue", "onKeydown"]),
        B(p(we), {
          class: "wf-config-assist__draft",
          disabled: !o.value.trim() || r.value,
          loading: r.value,
          onClick: V
        }, {
          default: le(() => [
            r.value ? Y("", !0) : (w(), ce(p(se), {
              key: 0,
              icon: "tabler:sparkles",
              "aria-hidden": "true"
            })),
            v("span", null, j(r.value ? "Drafting…" : "Draft with AI"), 1)
          ]),
          _: 1
        }, 8, ["disabled", "loading"])
      ]),
      s.value ? (w(), ce(p(Xe), {
        key: 0,
        class: "wf-config-assist__error",
        severity: "error",
        closable: !1
      }, {
        default: le(() => [
          me(j(s.value), 1)
        ]),
        _: 1
      })) : Y("", !0),
      l.value ? (w(), C("div", T8, [
        v("div", O8, [
          S[1] || (S[1] = v("strong", null, "Review drafted settings", -1)),
          v("span", null, j(P.value.filter((D) => D.changed).length) + " changed", 1)
        ]),
        a.value ? (w(), C("p", A8, j(a.value), 1)) : Y("", !0),
        v("dl", R8, [
          (w(!0), C(de, null, Me(P.value, (D) => (w(), C("div", {
            key: D.key,
            class: _e({ "is-unchanged": !D.changed })
          }, [
            v("dt", null, j(D.label), 1),
            v("dd", null, [
              D.changed ? (w(), C("span", D8, j(b(D.before)), 1)) : Y("", !0),
              v("span", P8, j(b(D.after)), 1)
            ])
          ], 2))), 128))
        ]),
        v("div", L8, [
          B(p(we), {
            class: "wf-config-assist__accept",
            onClick: J
          }, {
            default: le(() => [...S[2] || (S[2] = [
              me("Accept", -1)
            ])]),
            _: 1
          }),
          B(p(we), {
            severity: "secondary",
            text: "",
            onClick: T
          }, {
            default: le(() => [...S[3] || (S[3] = [
              me("Cancel", -1)
            ])]),
            _: 1
          })
        ])
      ])) : d.value ? (w(), ce(p(Xe), {
        key: 2,
        class: "wf-config-assist__applied",
        severity: "success",
        closable: !1
      }, {
        default: le(() => [
          S[5] || (S[5] = v("span", null, "Draft applied. You can edit every field below.", -1)),
          B(p(we), {
            severity: "secondary",
            outlined: "",
            onClick: _
          }, {
            default: le(() => [...S[4] || (S[4] = [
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
function Ji(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function B8(e) {
  const t = Array.isArray(e.type) ? e.type.find((n) => n !== "null") : e.type;
  return t === "string" || t === "number" || t === "integer" || t === "boolean" || t === "array" ? t === "integer" ? "number" : t : "unknown";
}
function yg(e, t = !1) {
  const n = [];
  function i(o, r = "", s = 0) {
    if (s > 10) return;
    const a = Ji(o), l = Ji(a.properties);
    for (const [c, u] of Object.entries(l)) {
      const d = Ji(u), f = r ? `${r}.${c}` : c, h = B8(d), y = typeof d.title == "string" && d.title.trim() ? d.title.trim() : c.replace(/_/g, " ");
      h === "array" ? t && n.push({ path: f, label: y, type: h }) : h === "unknown" && Object.keys(Ji(d.properties)).length ? i(d, f, s + 1) : t || n.push({ path: f, label: y, type: h });
    }
  }
  return i(e), n;
}
function Uf(e) {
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
}, j8 = { class: "wf-predicate-advanced" }, qf = /* @__PURE__ */ Ce({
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
    const n = e, i = t, o = W(() => yg(n.schema)), r = G({ field: "", operator: "eq", value: "" }), s = G(!0), a = G("");
    let l = !1;
    const c = W(() => o.value.find((m) => m.path === r.value.field)), u = W(() => Uf(c.value?.type || "unknown")), d = W(() => r.value.operator !== "truthy" && r.value.operator !== "falsy"), f = W(() => c.value?.type === "number" ? "number" : "text"), h = W(() => {
      const m = Number(r.value.value);
      return r.value.value.trim() !== "" && Number.isFinite(m) ? m : null;
    });
    function y(m) {
      a.value = m || "";
      const M = z8(m || "", n.root);
      M && o.value.some((b) => b.path === M.field) ? (r.value = M, s.value = !0) : (r.value = { field: "", operator: "eq", value: "" }, s.value = !m);
    }
    Ne(() => [n.modelValue, n.root, n.schema], () => {
      if (l) {
        l = !1;
        return;
      }
      y(n.modelValue);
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
      const M = Uf(c.value?.type || "unknown").map((b) => b.value);
      M.includes(r.value.operator) || (r.value.operator = M[0] || "eq"), r.value.value = "", g();
    }
    function $(m) {
      m && (r.value.operator = m, g());
    }
    return (m, M) => (w(), C("section", {
      class: _e(["wf-predicate", { "is-compact": e.compact }]),
      "aria-label": e.label
    }, [
      o.value.length ? (w(), C("div", U8, [
        v("label", null, [
          M[4] || (M[4] = v("span", null, "Field", -1)),
          B(p(zt), {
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
          B(p(zt), {
            "model-value": r.value.operator,
            options: u.value,
            "option-label": "label",
            "option-value": "value",
            disabled: !r.value.field,
            "aria-label": "Condition operator",
            "onUpdate:modelValue": $
          }, null, 8, ["model-value", "options", "disabled"])
        ]),
        d.value ? (w(), C("label", q8, [
          M[6] || (M[6] = v("span", null, "Value", -1)),
          f.value === "number" ? (w(), ce(p(Wo), {
            key: 0,
            "model-value": h.value,
            disabled: !r.value.field,
            "use-grouping": !1,
            "aria-label": "Condition value",
            placeholder: "Enter a value",
            "onUpdate:modelValue": E
          }, null, 8, ["model-value", "disabled"])) : (w(), ce(p(ct), {
            key: 1,
            modelValue: r.value.value,
            "onUpdate:modelValue": M[0] || (M[0] = (b) => r.value.value = b),
            disabled: !r.value.field,
            "aria-label": "Condition value",
            placeholder: "Enter a value",
            onChange: g
          }, null, 8, ["modelValue", "disabled"]))
        ])) : Y("", !0)
      ])) : (w(), C("p", W8, "Connect a step with declared output fields to build this visually.")),
      B(p(fb), {
        collapsed: s.value,
        "onUpdate:collapsed": M[3] || (M[3] = (b) => s.value = b),
        class: "wf-predicate-disclosure",
        header: "Advanced expression",
        toggleable: ""
      }, {
        default: le(() => [
          v("div", j8, [
            B(p(ct), {
              modelValue: a.value,
              "onUpdate:modelValue": M[1] || (M[1] = (b) => a.value = b),
              class: "wf-input wf-mono",
              "aria-label": "Condition expression",
              placeholder: "output.status == 'ready'",
              onChange: M[2] || (M[2] = (b) => k(a.value.trim()))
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
    function a(N) {
      r.value = N, s();
    }
    function l(N) {
      a(typeof N.predicate == "string" ? N.predicate : "");
    }
    const c = G(""), u = G(0);
    Ne(() => n.node?.id, () => {
      c.value = String(o.value.continue_condition || "");
      const N = Number(o.value.max_iterations);
      u.value = Number.isFinite(N) && N > 0 ? N : 0;
    }, { immediate: !0 });
    function d() {
      const N = { ...o.value, continue_condition: c.value.trim() };
      u.value > 0 ? N.max_iterations = Math.round(u.value) : delete N.max_iterations, i("update-node", { config: N });
    }
    function f(N) {
      const S = Number(N);
      u.value = Number.isFinite(S) ? S : 0, d();
    }
    function h(N) {
      c.value = N, d();
    }
    const y = G(""), k = G(8), g = G(!1), E = W(() => yg(n.upstreamSchema, !0)), x = [
      { label: "Stop — fail this step at the first failed item", value: !1 },
      { label: "Continue — attempt every item, collect each result or error", value: !0 }
    ];
    Ne(() => n.node?.id, () => {
      if (!Ho(n.node?.kind)) return;
      const N = YC(n.node?.kind, o.value);
      y.value = N.sourceKey, k.value = N.batchSize, g.value = N.continueOnError;
    }, { immediate: !0 });
    function $() {
      i("update-node", XC(o.value, {
        sourceKey: y.value,
        batchSize: k.value,
        continueOnError: g.value
      }));
    }
    function m(N) {
      y.value = N || "", $();
    }
    function M(N) {
      g.value = N, $();
    }
    function b(N) {
      const S = Number(N);
      k.value = Math.max(1, Math.round(Number.isFinite(S) ? S : 1)), $();
    }
    const P = G("wait_all"), I = G("object"), R = [
      { label: "Wait for all — every incoming path must finish first", value: "wait_all" },
      { label: "First wins — continue as soon as one path arrives", value: "first_wins" }
    ], A = [
      { label: "Object — merge each path’s output by key", value: "object" },
      { label: "Array — collect each path’s output as a list", value: "array" }
    ];
    Ne(() => n.node?.id, () => {
      ri(n.node?.kind) && (P.value = HC(n.node?.kind, o.value), I.value = UC(o.value));
    }, { immediate: !0 });
    const V = W(
      () => P.value === "wait_all" && n.combineBranchConflict ? jC(n.combineBranchConflict) : ""
    );
    function T() {
      i("update-node", qC(o.value, P.value, I.value));
    }
    function J(N) {
      N && (P.value = N, T());
    }
    function _(N) {
      N && (I.value = N, T());
    }
    return (N, S) => e.node.kind === "branch" ? (w(), C(de, { key: 0 }, [
      S[1] || (S[1] = v("p", { class: "wf-panel-hint" }, [
        me("Set the condition, then connect "),
        v("strong", null, "True"),
        me(" and "),
        v("strong", null, "False"),
        me(" to the steps that should run. Exactly one path runs.")
      ], -1)),
      S[2] || (S[2] = v("div", { class: "wf-panel-label" }, "Condition", -1)),
      B(qf, {
        "model-value": r.value,
        schema: e.upstreamSchema,
        "onUpdate:modelValue": a
      }, null, 8, ["model-value", "schema"]),
      B(mg, {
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
    ], 64)) : e.node.kind === "cycle" ? (w(), C(de, { key: 1 }, [
      S[4] || (S[4] = v("p", { class: "wf-panel-hint" }, [
        me("Use it when one step needs to run more than once — retrying a bounded operation or working through repeated passes — until the condition below stops holding. Wire the repeated steps from the "),
        v("strong", null, "each pass"),
        me(" port; the "),
        v("strong", null, "when done"),
        me(" port continues after the loop.")
      ], -1)),
      S[5] || (S[5] = v("div", { class: "wf-panel-label" }, "Repeat while", -1)),
      B(qf, {
        "model-value": c.value,
        schema: e.upstreamSchema,
        root: "input",
        label: "Repeat while",
        "onUpdate:modelValue": h
      }, null, 8, ["model-value", "schema"]),
      v("p", G8, j(p(m8)), 1),
      S[6] || (S[6] = v("div", { class: "wf-panel-label" }, "Max iterations", -1)),
      B(p(Wo), {
        "model-value": u.value,
        min: 0,
        "use-grouping": !1,
        class: "wf-input",
        placeholder: "8",
        "aria-label": "Max iterations",
        "onUpdate:modelValue": f
      }, null, 8, ["model-value"]),
      v("p", Y8, j(p(y8)), 1)
    ], 64)) : p(Ho)(e.node.kind) ? (w(), C(de, { key: 2 }, [
      v("p", X8, j(p(w8)), 1),
      S[7] || (S[7] = v("div", { class: "wf-panel-label" }, "Items to iterate", -1)),
      E.value.length ? (w(), ce(p(zt), {
        key: 0,
        "model-value": y.value || null,
        options: E.value,
        "option-label": "label",
        "option-value": "path",
        class: "wf-input",
        placeholder: "Choose an array field…",
        "aria-label": "Items to iterate",
        "onUpdate:modelValue": m
      }, null, 8, ["model-value", "options"])) : (w(), ce(p(ct), {
        key: 1,
        modelValue: y.value,
        "onUpdate:modelValue": S[0] || (S[0] = (D) => y.value = D),
        class: "wf-input wf-mono",
        placeholder: "items",
        "aria-label": "Source array key",
        onChange: $
      }, null, 8, ["modelValue"])),
      S[8] || (S[8] = v("p", { class: "wf-panel-hint" }, "The upstream field holding the array to fan out over — one run of the body per item.", -1)),
      S[9] || (S[9] = v("div", { class: "wf-panel-label" }, "Batch size", -1)),
      B(p(Wo), {
        "model-value": k.value,
        min: 1,
        "use-grouping": !1,
        class: "wf-input",
        "aria-label": "Batch size",
        "onUpdate:modelValue": b
      }, null, 8, ["model-value"]),
      v("p", K8, j(p(b8)), 1),
      S[10] || (S[10] = v("div", { class: "wf-panel-label" }, "If an item fails", -1)),
      B(p(zt), {
        "model-value": g.value,
        options: x,
        "option-label": "label",
        "option-value": "value",
        class: "wf-input",
        "aria-label": "If an item fails",
        "onUpdate:modelValue": M
      }, null, 8, ["model-value"]),
      v("p", Z8, j(g.value ? p(k8) : p(_8)), 1)
    ], 64)) : p(ri)(e.node.kind) ? (w(), C(de, { key: 3 }, [
      S[11] || (S[11] = v("p", { class: "wf-panel-hint" }, "Use it to bring several paths back into one. Choose below whether it waits for every path to finish or continues on the first to arrive.", -1)),
      S[12] || (S[12] = v("div", { class: "wf-panel-label" }, "When to continue", -1)),
      B(p(zt), {
        "model-value": P.value,
        options: R,
        "option-label": "label",
        "option-value": "value",
        class: "wf-input",
        "aria-label": "When to continue",
        "onUpdate:modelValue": J
      }, null, 8, ["model-value"]),
      v("p", J8, j(P.value === "wait_all" ? "Waits for every incoming path to finish, then continues once. Use it when parallel work must all complete before the next step." : "Continues the moment the first path arrives, without waiting for the rest. Use it to bring Condition paths back together, where only one ever runs."), 1),
      V.value ? (w(), C("p", Q8, [
        B(p(se), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        me(" " + j(V.value), 1)
      ])) : Y("", !0),
      S[13] || (S[13] = v("div", { class: "wf-panel-label" }, "Combine as", -1)),
      B(p(zt), {
        "model-value": I.value,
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
    const n = e, i = t, o = G([]), r = G(!1), s = G(""), a = G(null), l = G({}), c = G(null), u = G(!1), d = G(!1), f = W(() => n.sourceRoot || "output"), h = W(() => lv(n.sourceSchema, f.value)), y = W(() => NI(n.sourceSchema, f.value)), k = W(() => h.value.length ? h.value : y.value ? [y.value] : []), g = W(() => wi(n.targetSchema)), E = W(() => g.value.length > 0), x = W(() => !!a.value), $ = W(() => {
      const U = /* @__PURE__ */ new Map(), H = (O) => O.forEach((z) => {
        U.set(z.expr, z), z.children.length && H(z.children);
      });
      return H(k.value), U;
    }), m = W(() => {
      const U = [], H = (O) => {
        for (const z of O)
          U.push(z), z.expandable && l.value[z.path] && H(z.children);
      };
      return H(k.value), U;
    }), M = W(() => {
      const U = [], H = (O) => O.forEach((z) => {
        U.push(z), H(z.children);
      });
      return H(k.value), U;
    }), b = W(() => r.value ? s.value.trim() ? [] : g.value.filter((U) => U.required).map((U) => U.title || U.key) : gu(g.value, o.value)), P = W(() => r.value ? "" : TI(g.value, o.value)), I = W(() => vo(n.targetSchema)), R = W(() => I.value ? !E.value && !r.value ? "No mapping needed" : E.value ? P.value || (d.value ? "Required fields pass through unchanged" : "All required fields mapped") : "Custom mapping" : "Input fields unavailable"), A = W(() => !!P.value || !I.value), V = W(() => d.value ? "" : r.value ? s.value.trim() : kl(o.value));
    function T() {
      if (a.value = null, d.value = !1, !E.value) {
        s.value = yu(n.modelValue), r.value = s.value !== "", o.value = [];
        return;
      }
      const U = _l(n.targetSchema, n.modelValue), H = (n.modelValue || "").trim() ? [] : cv(n.sourceSchema, n.targetSchema, f.value), O = new Map(H.map((z) => [z.key, z]));
      o.value = U.rows.map((z) => O.get(z.key) || z), d.value = H.length > 0, s.value = U.raw, r.value = U.raw !== "";
    }
    Ne(() => n.resetKey, T, { immediate: !0 }), Ne(V, (U) => i("update:modelValue", U)), Ne(b, (U) => i("update:missing", U), { immediate: !0 });
    function J(U) {
      return o.value.find((H) => H.key === U) || { key: U, mode: "skip", value: "" };
    }
    function _(U) {
      return (U.mode === "expr" || U.mode === "static") && (U.value ?? "") !== "";
    }
    function N(U) {
      const H = J(U.key);
      if (H.mode !== "expr" || !H.value) return "neutral";
      const O = $.value.get(H.value.trim());
      return O ? OI(O.type, U.type) : "neutral";
    }
    function S(U) {
      a.value = a.value === U ? null : U;
    }
    function D(U) {
      l.value = { ...l.value, [U]: !l.value[U] };
    }
    function L(U, H) {
      d.value = !1, o.value = o.value.map((O) => O.key === U ? { ...O, mode: "expr", value: H } : O);
    }
    function q(U) {
      a.value && (L(U, a.value), a.value = null);
    }
    function te(U, H) {
      H ? L(U, H) : Z(U), a.value = null;
    }
    function ee(U, H) {
      d.value = !1, o.value = o.value.map((O) => O.key === U ? { ...O, mode: H } : O);
    }
    function ue(U, H) {
      d.value = !1, o.value = o.value.map((O) => O.key === U ? { ...O, value: H } : O);
    }
    function Z(U) {
      d.value = !1;
      const H = g.value.find((O) => O.key === U);
      o.value = o.value.map((O) => O.key === U ? { key: U, mode: H?.required ? "static" : "skip", value: "", type: O.type } : O), a.value = null;
    }
    function ie(U, H) {
      U.dataTransfer && (U.dataTransfer.setData("text/plain", H), U.dataTransfer.effectAllowed = "copy"), a.value = H;
    }
    function ne(U, H) {
      U.preventDefault(), c.value = H;
    }
    function Q(U) {
      c.value === U && (c.value = null);
    }
    function X(U, H) {
      U.preventDefault();
      const O = U.dataTransfer?.getData("text/plain") || a.value;
      O && (L(H, O), a.value = null), c.value = null;
    }
    function F() {
      d.value = !1, s.value = kl(o.value), r.value = !0, a.value = null;
    }
    function ae() {
      const U = _l(n.targetSchema, s.value);
      o.value = U.rows, U.raw === "" && (r.value = !1);
    }
    function ye(U) {
      s.value = U.target.value;
    }
    function Te(U) {
      U.key === "Escape" && a.value && (a.value = null, U.stopPropagation());
    }
    function be(U) {
      if (U.mode === "static" && U.value) return `Fixed value: ${U.value}`;
      if (U.mode === "expr" && U.value) {
        const H = `${f.value}.`;
        return U.value.startsWith(H) ? `From ${U.value.slice(H.length)}` : "Custom mapping";
      }
      return "Choose a field";
    }
    const xe = W(() => `{ field: ${f.value}.value }`);
    return (U, H) => (w(), C("div", {
      class: _e(["fm", { "fm--armed": x.value }]),
      onKeydown: Te
    }, [
      v("div", tL, [
        v("span", {
          class: _e(["fm-status", A.value ? "fm-status--warn" : "fm-status--ok"])
        }, [
          B(p(se), {
            icon: A.value ? "tabler:alert-triangle" : "tabler:circle-check",
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          v("span", null, j(R.value), 1)
        ], 2),
        e.showAssist && I.value ? (w(), C("button", {
          key: 0,
          type: "button",
          class: "fm-ai",
          onClick: H[0] || (H[0] = (O) => e.assistPending ? i("cancel-assist") : i("assist"))
        }, [
          B(p(se), {
            icon: e.assistPending ? "tabler:x" : "tabler:wand",
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          v("span", null, j(e.assistPending ? "Cancel" : "Draft with AI"), 1)
        ])) : Y("", !0)
      ]),
      e.assistPending ? (w(), C("p", nL, "Drafting a field mapping…")) : e.assistError ? (w(), C("p", oL, [
        B(p(se), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        me(" " + j(e.assistError), 1)
      ])) : Y("", !0),
      x.value ? (w(), C("div", iL, [
        B(p(se), {
          icon: "tabler:pointer",
          "aria-hidden": "true"
        }),
        v("span", null, [
          H[2] || (H[2] = me("Mapping ", -1)),
          v("code", null, j(a.value), 1),
          H[3] || (H[3] = me(" — pick a target field, or press Esc.", -1))
        ])
      ])) : Y("", !0),
      e.simple && !I.value ? (w(), C("div", rL, [
        B(p(se), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        H[4] || (H[4] = v("span", null, "This step’s input fields didn’t load. Refresh the step before mapping it.", -1))
      ])) : !E.value && !r.value ? (w(), C("p", sL, " This step takes no input fields, so the connection passes through without a mapping. ")) : (w(), C("div", aL, [
        v("section", lL, [
          v("div", uL, j(e.sourceTitle || "From"), 1),
          v("div", cL, [
            (w(!0), C(de, null, Me(m.value, (O) => (w(), C("div", {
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
                onClick: (z) => D(O.path)
              }, [
                B(p(se), {
                  icon: l.value[O.path] ? "tabler:chevron-down" : "tabler:chevron-right",
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ], 8, dL)) : (w(), C("span", fL)),
              v("button", {
                type: "button",
                class: _e(["fm-pill", { "is-sel": a.value === O.expr }]),
                draggable: "true",
                title: O.description || O.expr,
                onClick: (z) => S(O.expr),
                onDragstart: (z) => ie(z, O.expr)
              }, [
                v("span", hL, j(O.name), 1),
                v("span", vL, j(O.type), 1)
              ], 42, pL)
            ], 4))), 128)),
            m.value.length ? Y("", !0) : (w(), C("p", gL, " No fields are available from the previous step yet. "))
          ])
        ]),
        v("section", mL, [
          v("div", yL, j(e.targetTitle || "To"), 1),
          r.value && (!e.simple || u.value) ? (w(), C(de, { key: 0 }, [
            v("label", wL, [
              H[5] || (H[5] = v("span", { class: "fm-raw-lbl" }, "Expression", -1)),
              v("textarea", {
                class: "fm-raw-input",
                value: s.value,
                rows: "4",
                spellcheck: "false",
                placeholder: xe.value,
                "aria-label": "Mapping expression",
                onInput: ye
              }, null, 40, bL)
            ]),
            H[6] || (H[6] = v("p", { class: "fm-hint" }, "Build the complete input with one expression.", -1))
          ], 64)) : r.value ? (w(), C("p", zL, "A custom mapping is configured. Open Advanced mapping to inspect it.")) : (w(), C("div", kL, [
            g.value.length ? Y("", !0) : (w(), C("p", _L, "This target takes no input — nothing to map.")),
            (w(!0), C(de, null, Me(g.value, (O) => (w(), C("div", {
              key: O.key,
              class: _e(["fm-row", {
                "fm-row--needed": O.required && b.value.includes(O.title || O.key),
                "is-drop": c.value === O.key,
                "is-mapped": _(J(O.key))
              }]),
              "data-test": `fm-row-${O.key}`,
              onDragover: (z) => ne(z, O.key),
              onDragleave: (z) => Q(O.key),
              onDrop: (z) => X(z, O.key)
            }, [
              v("button", {
                type: "button",
                class: "fm-row-hd",
                "aria-label": x.value ? `Map ${a.value} into ${O.title}` : O.title,
                onClick: (z) => q(O.key)
              }, [
                v("span", xL, j(O.title), 1),
                O.required ? (w(), C("span", SL, "required")) : Y("", !0),
                v("span", CL, j(O.type || "any"), 1),
                N(O) === "mismatch" ? (w(), C("span", NL, "type?")) : Y("", !0),
                x.value ? (w(), ce(p(se), {
                  key: 2,
                  class: "fm-row-drop",
                  icon: "tabler:arrow-bar-to-down",
                  "aria-hidden": "true"
                })) : Y("", !0)
              ], 8, EL),
              e.simple && !u.value ? (w(), C("div", IL, [
                v("select", {
                  class: "fm-simple-value",
                  value: J(O.key).mode === "expr" ? J(O.key).value : "",
                  "aria-label": `Choose a source field for ${O.title}`,
                  onChange: (z) => te(O.key, z.target.value)
                }, [
                  v("option", TL, j(be(J(O.key))), 1),
                  (w(!0), C(de, null, Me(M.value, (z) => (w(), C("option", {
                    key: z.expr,
                    value: z.expr
                  }, j(z.name), 9, OL))), 128))
                ], 40, ML),
                _(J(O.key)) ? (w(), C("button", {
                  key: 0,
                  type: "button",
                  class: "fm-clear",
                  "aria-label": `Clear ${O.title}`,
                  title: "Clear",
                  onClick: (z) => Z(O.key)
                }, [
                  B(p(se), {
                    icon: "tabler:x",
                    "aria-hidden": "true"
                  })
                ], 8, AL)) : Y("", !0)
              ])) : (w(), C("div", RL, [
                v("select", {
                  class: "fm-mode",
                  value: J(O.key).mode,
                  "aria-label": `How to fill ${O.title}`,
                  onChange: (z) => ee(O.key, z.target.value)
                }, [
                  H[7] || (H[7] = v("option", { value: "expr" }, "Field / expression", -1)),
                  H[8] || (H[8] = v("option", { value: "static" }, "Fixed value", -1)),
                  O.required ? Y("", !0) : (w(), C("option", PL, "Leave empty"))
                ], 40, DL),
                J(O.key).mode === "skip" ? (w(), C("button", {
                  key: 0,
                  type: "button",
                  class: "fm-cell fm-cell--empty",
                  onClick: (z) => q(O.key)
                }, j(x.value ? "Drop it here" : "Left empty"), 9, LL)) : J(O.key).mode === "static" ? (w(), C("input", {
                  key: 1,
                  class: "fm-cell fm-input",
                  value: J(O.key).value,
                  placeholder: O.description || "value",
                  "aria-label": `${O.title} fixed value`,
                  onInput: (z) => ue(O.key, z.target.value)
                }, null, 40, BL)) : (w(), C("input", {
                  key: 2,
                  class: "fm-cell fm-input fm-mono",
                  value: J(O.key).value,
                  placeholder: a.value || `${f.value}.field`,
                  "aria-label": `${O.title} expression`,
                  onInput: (z) => ue(O.key, z.target.value)
                }, null, 40, VL)),
                _(J(O.key)) ? (w(), C("button", {
                  key: 3,
                  type: "button",
                  class: "fm-clear",
                  "aria-label": `Clear ${O.title}`,
                  title: "Clear",
                  onClick: (z) => Z(O.key)
                }, [
                  B(p(se), {
                    icon: "tabler:x",
                    "aria-hidden": "true"
                  })
                ], 8, FL)) : Y("", !0)
              ]))
            ], 42, $L))), 128))
          ]))
        ])
      ])),
      e.simple && (E.value || r.value) ? (w(), C("button", {
        key: 6,
        type: "button",
        class: "fm-linkbtn",
        onClick: H[1] || (H[1] = (O) => u.value = !u.value)
      }, j(u.value ? "Hide advanced mapping" : "Advanced mapping"), 1)) : E.value && !r.value ? (w(), C("button", {
        key: 7,
        type: "button",
        class: "fm-linkbtn",
        onClick: F
      }, " Write the whole expression myself ")) : E.value && r.value ? (w(), C("button", {
        key: 8,
        type: "button",
        class: "fm-linkbtn",
        onClick: ae
      }, " Back to fields ")) : Y("", !0),
      e.simple && u.value && E.value && !r.value ? (w(), C("button", {
        key: 9,
        type: "button",
        class: "fm-linkbtn",
        onClick: F
      }, " Edit the complete expression ")) : Y("", !0),
      e.simple && u.value && E.value && r.value ? (w(), C("button", {
        key: 10,
        type: "button",
        class: "fm-linkbtn",
        onClick: ae
      }, " Back to field mapping ")) : Y("", !0)
    ], 34));
  }
}), jr = "The assistant couldn’t generate a mapping.", wg = 11e4;
function bg(e) {
  if (vp(e) === 404) return "The mapping assistant isn’t available yet.";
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
    const { data: a } = await ho.post(`/api/v1/workflows/${encodeURIComponent(e)}/assist/edge`, s, { timeout: wg, signal: r });
    return a && a.success === !1 ? { error: Qn(a, jr) } : a && typeof a.transform == "string" ? { transform: a.transform } : { error: "The assistant returned no mapping." };
  } catch (s) {
    return { error: bg(s) };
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
    const { data: u } = await ho.post(`/api/v1/workflows/${encodeURIComponent(e)}/assist/edge`, c, { timeout: wg, signal: l });
    return u && u.success === !1 ? { error: Qn(u, jr) } : u?.kind === "mapping" && typeof u.transform == "string" ? { kind: "mapping", transform: u.transform, summary: typeof u.summary == "string" ? u.summary : "" } : u?.kind === "condition" && typeof u.predicate == "string" ? { kind: "condition", predicate: u.predicate, summary: typeof u.summary == "string" ? u.summary : "" } : u?.kind === "failure_route" && typeof u.available == "boolean" && u.source_port === "failed" ? { kind: "failure_route", available: u.available, source_port: "failed", summary: typeof u.summary == "string" ? u.summary : "" } : u?.kind === "insert_node" && typeof u.block_id == "string" && typeof u.block_title == "string" ? { kind: "insert_node", block_id: u.block_id, block_title: u.block_title, summary: typeof u.summary == "string" ? u.summary : "" } : { error: "The assistant returned no usable connection preview." };
  } catch (c) {
    return { error: bg(c) };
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
    function u(y) {
      o.value = y, i("update-edge", { transform: y });
    }
    async function d(y) {
      try {
        const k = await Ja(n.workflowId, 5);
        for (const g of k) {
          const E = await Wl(n.workflowId, g.run_id, y), x = Zw(E);
          if (x != null) return x;
        }
      } catch {
      }
      return null;
    }
    async function f() {
      if (!n.edge) return;
      l();
      const y = new AbortController(), k = n.edge.id;
      a = y, r.value = { kind: "loading" };
      const g = await d(n.edge.source_id);
      if (y.signal.aborted || a !== y || n.edge.id !== k) return;
      const E = await UL(
        n.workflowId,
        { id: n.edge.id, source_id: n.edge.source_id, target_id: n.edge.target_id, transform: o.value },
        n.edgeUpstreamSchema,
        n.edgeDownstreamSchema,
        g != null ? { upstreamSample: g } : {},
        y.signal
      );
      y.signal.aborted || a !== y || n.edge.id !== k || (a = null, WL(E) ? (o.value = E.transform, i("update-edge", { transform: E.transform }), r.value = null, s.value++) : r.value = { kind: "error", message: E.error });
    }
    function h() {
      l();
    }
    return rt(l), (y, k) => (w(), C(de, null, [
      k[2] || (k[2] = v("div", { class: "wf-panel-hdr wf-panel-hdr--edge" }, [
        v("span", { class: "wf-panel-hdr-kind" }, "Connection")
      ], -1)),
      v("h3", GL, [
        v("span", {
          class: "wf-edge-route-name",
          title: e.sourceTitle || "Previous step"
        }, j(e.sourceTitle || "Previous step"), 9, YL),
        B(p(se), {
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
      B(HL, {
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
        B(p(we), {
          severity: "danger",
          onClick: k[0] || (k[0] = (g) => i("remove-edge"))
        }, {
          default: le(() => [
            B(p(se), {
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
    const n = e, i = t, o = W(() => n.note?.kind === "frame"), r = [...pu], s = W({
      get: () => n.note?.color || "amber",
      set: (l) => i("update-note", { color: l })
    }), a = G("");
    return Ne(() => n.note?.id, () => {
      a.value = n.note?.text || "";
    }, { immediate: !0 }), (l, c) => (w(), C(de, null, [
      v("div", JL, [
        v("span", QL, j(o.value ? "Frame" : "Note"), 1)
      ]),
      B(p(yr), {
        modelValue: s.value,
        "onUpdate:modelValue": c[0] || (c[0] = (u) => s.value = u),
        class: "wf-note-colors",
        options: r,
        "option-label": "key",
        "option-value": "key",
        "aria-label": o.value ? "Frame color" : "Note color"
      }, {
        option: le(({ option: u }) => [
          v("span", {
            class: _e(["wf-note-color-dot", p(hu)(u.key).replace("wf-note--", "wf-swatch--")]),
            "aria-hidden": "true"
          }, null, 2),
          v("span", e5, j(u.key), 1)
        ]),
        _: 1
      }, 8, ["modelValue", "aria-label"]),
      o.value ? (w(), C(de, { key: 0 }, [
        c[7] || (c[7] = v("div", { class: "wf-panel-label" }, "Title", -1)),
        B(p(ct), {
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
        B(p(ql), {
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
        B(p(we), {
          severity: "danger",
          onClick: c[6] || (c[6] = (u) => i("remove-note"))
        }, {
          default: le(() => [
            B(p(se), {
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
  const t = Vw(e), n = t?.properties;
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
}, n6 = "wc-schema-form", Wf = /* @__PURE__ */ Ce({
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
    function u(O, z) {
      const K = o.indexOf(z);
      if (K < 0) return;
      let pe = -1;
      if (O.key === "ArrowRight" ? pe = (K + 1) % o.length : O.key === "ArrowLeft" ? pe = (K - 1 + o.length) % o.length : O.key === "Home" ? pe = 0 : O.key === "End" && (pe = o.length - 1), pe < 0) return;
      O.preventDefault(), r.value = o[pe], s.value?.querySelectorAll('[role="tab"]')?.[pe]?.focus();
    }
    Ne(() => n.node?.id, () => {
      r.value = "settings", a.value = !1, c.value = "";
    });
    const d = W(() => n.node ? Uo(n.node.kind, n.node.ref) : null), f = G({});
    Ne(() => [n.node?.id, n.node?.config], () => {
      f.value = { ...n.node?.config };
    }, { immediate: !0, flush: "sync" });
    function h(O) {
      f.value = O, i("update-node", { config: O });
    }
    const y = W(() => n.node?.kind === "block" && !!n.node.ref), k = W(() => n.node?.ref ? Rs[n.node.ref]?.execution : void 0), g = W(() => y.value && ["function", "tool"].includes(k.value?.kind || "")), E = W(() => y.value && Sw(n.node?.ref)), x = W(() => {
      const O = n.node?.ref || "";
      if (!O) return "";
      const z = O.split(":")[0] || "", K = z.split("."), pe = K[K.length - 1] || z;
      return pe ? `${pe.charAt(0).toUpperCase()}${pe.slice(1)} module` : "";
    }), $ = W(() => !n.node || !y.value ? null : i5(oc(n.node.ref))), m = W(() => n.node?.ref === "kickside.inbox:block.review" && $.value?.config_schema.assignee?.readOnly === !0), M = W(() => m.value && typeof f.value.assignee == "string" && f.value.assignee !== ""), b = W(() => {
      const O = $.value;
      if (!O || !m.value) return O;
      const z = { ...O.config_schema };
      return delete z.assignee, { config_schema: z };
    });
    function P() {
      if (!M.value) return;
      const O = { ...f.value };
      delete O.assignee, h(O);
    }
    const I = W(() => n.node && y.value ? Cw(n.node.ref) : void 0), R = W(() => Fw(b.value, "workflow-extension-node")), A = W(() => zw(b.value, "workflow-extension-node")), V = W(() => {
      const O = A.value && typeof A.value == "object" ? A.value.properties : null;
      return O && typeof O == "object" && !Array.isArray(O) ? Object.keys(O) : [];
    }), T = W(() => Object.fromEntries(
      V.value.filter((O) => f.value[O] !== void 0).map((O) => [O, f.value[O]])
    )), J = W(() => !!n.node && pi(n.node.kind)), _ = W(() => !!n.node && (J.value || n.node.pinned === !0 || !!n.node.boundary)), N = W(() => n.node && J.value ? Nw[n.node.kind] : ""), S = W(() => {
      const O = f.value[N.value];
      return O && typeof O == "object" && !Array.isArray(O) ? O : { type: "object", properties: {} };
    }), D = W(() => n.node?.kind === "start" ? "Expected input" : n.node?.kind === "finish" ? "Result" : "Error details");
    function L(O) {
      N.value && h({ ...f.value, [N.value]: O });
    }
    function q(O) {
      !n.node || !O || typeof O != "object" || Array.isArray(O) || h({ ...f.value, ...O });
    }
    function te(O) {
      if (!R.value || !O || typeof O != "object" || Array.isArray(O)) return;
      const z = R.value.key;
      z in O && h({ ...f.value, [z]: O[z] });
    }
    function ee(O) {
      if (!n.node) return;
      const z = { ...f.value };
      for (const K of V.value) delete z[K];
      Object.assign(z, O), h(z);
    }
    const ue = W(() => {
      const O = f.value.flow_ref;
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
      return O === "branch" || O === "cycle" || Ho(O) || ri(O);
    }), ne = G("");
    Ne(() => n.node?.id, () => {
      ne.value = tt(n.node?.title, n.node?.ref);
    }, { immediate: !0 });
    function Q() {
      const O = ne.value.trim();
      n.node && O && O !== n.node.title && i("update-node", { title: O });
    }
    function X(O) {
      if (!O || typeof O != "object" || Array.isArray(O)) return [];
      const z = O.properties;
      return !z || typeof z != "object" || Array.isArray(z) ? [] : Object.entries(z).map(([K, pe]) => {
        const $e = pe && typeof pe == "object" && !Array.isArray(pe) ? String(pe.type || "any") : "any";
        return { key: K, type: $e };
      });
    }
    const F = W(() => X(n.nodeUpstreamSchema)), ae = W(() => {
      if (!n.node) return [];
      const O = n.node.output_schema ?? (n.node.ref ? Rs[n.node.ref]?.output_schema : void 0) ?? n.node.child_interface?.output_schema;
      return X(O);
    }), ye = W(() => {
      if (!n.node) return [];
      const O = n.node.error_schema ?? (n.node.ref ? Rs[n.node.ref]?.error_schema : void 0) ?? cp;
      return X(O);
    }), Te = W(() => n.latestRunInput ?? n.upstreamPinnedOutput ?? null), be = W(() => n.hasPinnedOutput ? n.pinnedOutput : n.latestRunOutput ?? null), xe = W(() => (n.nodeOutEdges || []).find((O) => O.portId === "failed" || O.tone === "err") || null);
    function U() {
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
      for (const z of ae.value)
        O[z.key] = z.type === "number" || z.type === "integer" ? 0 : z.type === "boolean" ? !0 : z.type === "array" ? [] : z.type === "object" ? {} : "";
      l.value = JSON.stringify(Object.keys(O).length ? O : { ok: !0 }, null, 2), c.value = "", a.value = !0;
    }
    function H() {
      if (n.node)
        try {
          const O = JSON.parse(l.value);
          c.value = "", a.value = !1, i("toggle-pin", n.node.id, O);
        } catch {
          c.value = "Enter valid JSON to pin test output.";
        }
    }
    return (O, z) => (w(), C("aside", r5, [
      B(p(we), {
        class: "wf-panel-close",
        text: "",
        rounded: "",
        severity: "secondary",
        title: "Close",
        "aria-label": "Close inspector",
        onClick: z[0] || (z[0] = (K) => i("close"))
      }, {
        default: le(() => [
          B(p(se), {
            icon: "tabler:x",
            "aria-hidden": "true"
          })
        ]),
        _: 1
      }),
      e.node && d.value ? (w(), C(de, { key: 0 }, [
        v("div", {
          class: _e(["wf-panel-hdr", p(lp)(d.value.hueVar)])
        }, [
          z[19] || (z[19] = v("span", { class: "wf-panel-hdr-dot" }, null, -1)),
          v("span", s5, j(d.value.label), 1)
        ], 2),
        B(p(ct), {
          modelValue: ne.value,
          "onUpdate:modelValue": z[1] || (z[1] = (K) => ne.value = K),
          class: "wf-panel-title-input",
          "aria-label": "Step title",
          onChange: Q,
          onKeydown: nt(Q, ["enter"])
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
            onClick: z[2] || (z[2] = (K) => r.value = "settings"),
            onKeydown: z[3] || (z[3] = (K) => u(K, "settings"))
          }, "Settings", 42, l5),
          v("button", {
            type: "button",
            role: "tab",
            class: _e(["wf-ins-tab", r.value === "input" && "is-active"]),
            "aria-selected": r.value === "input",
            tabindex: r.value === "input" ? 0 : -1,
            onClick: z[4] || (z[4] = (K) => r.value = "input"),
            onKeydown: z[5] || (z[5] = (K) => u(K, "input"))
          }, "Input", 42, u5),
          v("button", {
            type: "button",
            role: "tab",
            class: _e(["wf-ins-tab", r.value === "output" && "is-active"]),
            "aria-selected": r.value === "output",
            tabindex: r.value === "output" ? 0 : -1,
            onClick: z[6] || (z[6] = (K) => r.value = "output"),
            onKeydown: z[7] || (z[7] = (K) => u(K, "output"))
          }, [
            z[20] || (z[20] = v("span", null, "Output", -1)),
            e.hasPinnedOutput ? (w(), C("span", d5)) : Y("", !0)
          ], 42, c5),
          v("button", {
            type: "button",
            role: "tab",
            class: _e(["wf-ins-tab", r.value === "retries" && "is-active"]),
            "aria-selected": r.value === "retries",
            tabindex: r.value === "retries" ? 0 : -1,
            onClick: z[8] || (z[8] = (K) => r.value = "retries"),
            onKeydown: z[9] || (z[9] = (K) => u(K, "retries"))
          }, "Retries", 42, f5)
        ], 512),
        Vt(v("div", p5, [
          J.value ? (w(), C(de, { key: 0 }, [
            v("div", h5, [
              B(p(se), {
                icon: "tabler:lock",
                "aria-hidden": "true"
              }),
              z[21] || (z[21] = v("span", null, "Workflow boundary · can’t be removed", -1))
            ]),
            B(jl, {
              mode: "schema",
              "model-value": S.value,
              "reset-key": e.node.id,
              surface: `workflow.boundary.${e.node.kind}`,
              label: D.value,
              onChange: L
            }, null, 8, ["model-value", "reset-key", "surface", "label"]),
            v("p", v5, j(e.node.kind === "start" ? "Describe what someone provides when this Workflow starts." : e.node.kind === "finish" ? "Describe what a successful run returns." : "Describe what a failed run returns."), 1)
          ], 64)) : Y("", !0),
          y.value ? (w(), C(de, { key: 1 }, [
            m.value ? (w(), C(de, { key: 0 }, [
              z[23] || (z[23] = v("p", { class: "wf-panel-hint" }, "Review goes to the person running this Flow.", -1)),
              M.value ? (w(), C("p", g5, "This step has a saved assignee from an earlier version.")) : Y("", !0),
              M.value ? (w(), ce(p(we), {
                key: 1,
                severity: "secondary",
                text: "",
                onClick: P
              }, {
                default: le(() => [...z[22] || (z[22] = [
                  me("Use Flow runner", -1)
                ])]),
                _: 1
              })) : Y("", !0)
            ], 64)) : Y("", !0),
            I.value ? (w(), C("div", m5, [
              v("div", y5, [
                v("span", w5, j(d.value.label) + " Configuration", 1),
                x.value ? (w(), C("span", b5, j(x.value), 1)) : Y("", !0)
              ]),
              v("div", k5, [
                B(tr, {
                  tag: I.value,
                  schema: p(oc)(e.node.ref),
                  config: f.value,
                  onChange: q
                }, null, 8, ["tag", "schema", "config"])
              ])
            ])) : R.value ? (w(), C(de, { key: 2 }, [
              v("div", _5, j(E.value ? "Fixed input overrides" : R.value.title || "Configuration"), 1),
              E.value ? (w(), C("p", $5, " Optional fixed values override matching inputs from the connection. Leave them empty to use incoming data. ")) : Y("", !0),
              B(tr, {
                tag: R.value.tag,
                schema: R.value.schema,
                config: f.value,
                attrs: { value: f.value },
                onChange: te
              }, null, 8, ["tag", "schema", "config", "attrs"])
            ], 64)) : Y("", !0),
            !I.value && A.value ? (w(), C(de, { key: 3 }, [
              R.value ? Y("", !0) : (w(), C("div", E5, j(E.value ? "Fixed input overrides" : "Configuration"), 1)),
              E.value && !R.value ? (w(), C("p", x5, " Optional fixed values override matching inputs from the connection. Leave them empty to use incoming data. ")) : Y("", !0),
              B(mg, {
                "workflow-id": e.workflowId,
                "reset-key": e.node.id,
                "config-schema": A.value,
                "current-config": T.value,
                "upstream-schema": e.nodeUpstreamSchema,
                onAccept: ee,
                onUndo: ee
              }, null, 8, ["workflow-id", "reset-key", "config-schema", "current-config", "upstream-schema"]),
              B(tr, {
                tag: n6,
                schema: A.value,
                config: f.value,
                onChange: q
              }, null, 8, ["schema", "config"])
            ], 64)) : Y("", !0)
          ], 64)) : Y("", !0),
          p(up)(e.node.kind) ? (w(), C(de, { key: 2 }, [
            z[24] || (z[24] = v("div", { class: "wf-panel-label" }, "Workflow", -1)),
            B(e8, {
              "workflow-id": n.workflowId,
              "selected-id": ue.value,
              "upstream-schema": n.nodeUpstreamSchema,
              onSelect: Z
            }, null, 8, ["workflow-id", "selected-id", "upstream-schema"]),
            v("p", S5, j(p($8)), 1)
          ], 64)) : Y("", !0),
          ie.value ? (w(), ce(eL, {
            key: 3,
            "workflow-id": e.workflowId,
            node: e.node,
            "upstream-schema": e.nodeUpstreamSchema,
            "combine-branch-conflict": e.combineBranchConflict,
            onUpdateNode: z[10] || (z[10] = (K) => i("update-node", K))
          }, null, 8, ["workflow-id", "node", "upstream-schema", "combine-branch-conflict"])) : Y("", !0),
          e.nodeOutEdges && e.nodeOutEdges.length ? (w(), C("div", C5, [
            z[25] || (z[25] = v("div", { class: "wf-ins-card-title" }, "Connected Ports", -1)),
            (w(!0), C(de, null, Me(e.nodeOutEdges, (K) => (w(), C("button", {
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
              z[26] || (z[26] = v("span", null, "Upstream Input Payload", -1)),
              e.upstreamSourceTitle ? (w(), C("span", O5, j(e.upstreamSourceTitle), 1)) : Y("", !0)
            ]),
            Te.value != null ? (w(), ce(cc, {
              key: 0,
              text: p(uc)(Te.value)
            }, null, 8, ["text"])) : (w(), C("p", A5, "Run this workflow or pin an upstream step’s sample output to preview incoming data here."))
          ]),
          v("div", R5, [
            z[27] || (z[27] = v("div", { class: "wf-ins-card-title" }, "Expected Upstream Fields", -1)),
            F.value.length ? (w(!0), C(de, { key: 0 }, Me(F.value, (K) => (w(), C("div", {
              key: K.key,
              class: "wf-ins-kv"
            }, [
              v("span", null, j(K.key), 1),
              v("code", null, j(K.type), 1)
            ]))), 128)) : (w(), C("p", D5, "No typed upstream fields declared yet."))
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
              onClick: U
            }, [
              B(p(se), {
                icon: e.hasPinnedOutput ? "tabler:pin-filled" : "tabler:pin",
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              v("span", null, j(e.hasPinnedOutput ? "Pinned" : "Pin data"), 1)
            ], 2)
          ]),
          a.value ? (w(), C("div", V5, [
            z[30] || (z[30] = v("div", { class: "wf-ins-card-title" }, "Pin JSON Snapshot", -1)),
            Vt(v("textarea", {
              "onUpdate:modelValue": z[11] || (z[11] = (K) => l.value = K),
              class: "wf-pin-textarea wf-mono",
              rows: "6",
              "aria-label": "Pinned test output JSON"
            }, null, 512), [
              [pr, l.value]
            ]),
            c.value ? (w(), C("p", F5, j(c.value), 1)) : Y("", !0),
            v("div", z5, [
              B(p(we), {
                size: "small",
                severity: "secondary",
                outlined: "",
                onClick: z[12] || (z[12] = (K) => a.value = !1)
              }, {
                default: le(() => [...z[28] || (z[28] = [
                  me("Cancel", -1)
                ])]),
                _: 1
              }),
              B(p(we), {
                size: "small",
                onClick: H
              }, {
                default: le(() => [...z[29] || (z[29] = [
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
            be.value != null ? (w(), ce(cc, {
              key: 0,
              text: p(uc)(be.value)
            }, null, 8, ["text"])) : (w(), C("p", q5, "No output recorded yet. Run the workflow or click Pin data to seed a test snapshot."))
          ]),
          ae.value.length ? (w(), C("div", W5, [
            z[31] || (z[31] = v("div", { class: "wf-ins-card-title" }, "Output Schema", -1)),
            (w(!0), C(de, null, Me(ae.value, (K) => (w(), C("div", {
              key: K.key,
              class: "wf-ins-kv"
            }, [
              v("span", null, j(K.key), 1),
              v("code", null, j(K.type), 1)
            ]))), 128))
          ])) : Y("", !0),
          v("div", j5, [
            z[32] || (z[32] = v("div", { class: "wf-ins-card-title" }, "Error Payload Schema", -1)),
            (w(!0), C(de, null, Me(ye.value, (K) => (w(), C("div", {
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
          e.node && g.value && k.value ? (w(), ce(g8, {
            key: e.node.id,
            node: e.node,
            execution: k.value,
            onUpdateNode: z[13] || (z[13] = (K) => i("update-node", K))
          }, null, 8, ["node", "execution"])) : (w(), C("div", Y5, [...z[33] || (z[33] = [
            v("div", { class: "wf-ins-card-title" }, "Retry Policy", -1),
            v("p", { class: "wf-panel-hint" }, "This step executes without configurable retry overrides.", -1)
          ])])),
          v("div", X5, [
            z[35] || (z[35] = v("div", { class: "wf-ins-card-title" }, "Failure Routing", -1)),
            v("div", K5, [
              z[34] || (z[34] = v("span", null, "On Failed", -1)),
              xe.value ? (w(), C("code", Z5, "→ " + j(xe.value.targetTitle), 1)) : (w(), C("code", J5, "Unwired"))
            ])
          ])
        ], 512), [
          [Io, r.value === "retries"]
        ]),
        _.value ? (w(), C("div", Q5, [
          v("p", e6, [
            B(p(se), {
              icon: "tabler:lock",
              "aria-hidden": "true"
            }),
            z[36] || (z[36] = v("span", null, "This step is required and can’t be deleted.", -1))
          ])
        ])) : (w(), C("div", t6, [
          B(p(we), {
            severity: "danger",
            outlined: "",
            onClick: z[14] || (z[14] = (K) => i("remove-node"))
          }, {
            default: le(() => [
              B(p(se), {
                icon: "tabler:trash",
                "aria-hidden": "true"
              }),
              z[37] || (z[37] = v("span", null, "Delete step", -1))
            ]),
            _: 1
          })
        ]))
      ], 64)) : e.edge ? (w(), ce(ZL, {
        key: 1,
        "workflow-id": n.workflowId,
        edge: e.edge,
        "edge-upstream-schema": e.edgeUpstreamSchema,
        "edge-downstream-schema": e.edgeDownstreamSchema,
        "source-title": e.edgeSourceTitle,
        "target-title": e.edgeTargetTitle,
        onUpdateEdge: z[15] || (z[15] = (K) => i("update-edge", K)),
        onRemoveEdge: z[16] || (z[16] = (K) => i("remove-edge"))
      }, null, 8, ["workflow-id", "edge", "edge-upstream-schema", "edge-downstream-schema", "source-title", "target-title"])) : e.note ? (w(), ce(n5, {
        key: 2,
        note: e.note,
        onUpdateNote: z[17] || (z[17] = (K) => i("update-note", K)),
        onRemoveNote: z[18] || (z[18] = (K) => i("remove-note"))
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
    return (o, r) => (w(), ce(p(Ut), {
      visible: !0,
      modal: "",
      "dismissable-mask": "",
      header: "Run with input",
      class: "wf-sim-pop",
      "onUpdate:visible": i
    }, {
      footer: le(() => [
        B(p(we), {
          label: "Cancel",
          severity: "secondary",
          outlined: "",
          onClick: r[2] || (r[2] = (s) => n("close"))
        }),
        B(p(we), {
          disabled: !e.canRun,
          onClick: r[3] || (r[3] = (s) => n("run"))
        }, {
          default: le(() => [
            B(p(se), {
              icon: "tabler:player-play",
              "aria-hidden": "true"
            }),
            r[6] || (r[6] = v("span", null, "Run", -1))
          ]),
          _: 1
        }, 8, ["disabled"])
      ]),
      default: le(() => [
        r[7] || (r[7] = v("p", { class: "wf-sim-hint" }, "Try this Workflow with the input below. It checks the expected input and does not publish your changes.", -1)),
        e.hasFields ? (w(), C("div", o6, [
          r[4] || (r[4] = v("span", { class: "wf-sim-label" }, "Input", -1)),
          B(jl, {
            mode: "value",
            schema: e.schema,
            "model-value": e.modelValue,
            "reset-key": e.resetKey,
            rows: 7,
            placeholder: '{ "key": "value" }',
            "onUpdate:modelValue": r[0] || (r[0] = (s) => n("update:modelValue", s)),
            onValid: r[1] || (r[1] = (s) => n("valid", s))
          }, null, 8, ["schema", "model-value", "reset-key"])
        ])) : (w(), C("p", i6, "This Workflow needs no input.")),
        e.valid ? Y("", !0) : (w(), ce(p(Xe), {
          key: 2,
          class: "wf-sim-err",
          severity: "error",
          closable: !1
        }, {
          default: le(() => [...r[5] || (r[5] = [
            me("Fix the JSON above before running.", -1)
          ])]),
          _: 1
        })),
        e.errorMessage ? (w(), ce(p(Xe), {
          key: 3,
          class: "wf-sim-err",
          severity: "error",
          closable: !1
        }, {
          default: le(() => [
            me(j(e.errorMessage), 1)
          ]),
          _: 1
        })) : Y("", !0)
      ]),
      _: 1
    }));
  }
});
function kg(e) {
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
const jf = "Mapped automatically", Za = "Mapped automatically — view", s6 = "Click to open the full mapper.";
function a6(e) {
  return `Mapped ${e} field${e === 1 ? "" : "s"} by name and type.`;
}
const l6 = "What should flow here?", Gf = "e.g. use the first search result’s link", u6 = "Describe what should happen — mapping, branching and failure routes are previewed before anything changes.", c6 = "Draft", d6 = "Drafting from your description — this can take up to a minute.", f6 = "Here’s the mapping I drafted", p6 = "Apply", Yf = "Open mapper", Xf = "Redraft", Kf = "Dismiss", Zf = "I couldn’t draft that connection — edit your description and try again, or open the mapper to continue by hand.", h6 = "The connection stays — it needs a mapping before this Workflow can run.", v6 = { class: "wf-intent-hd" }, g6 = {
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
    const n = e, i = t, { overlayEl: o } = kg((M) => i("measure", M)), r = G("intent"), s = G(""), a = G(null), l = G(""), c = G(null);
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
    const h = W(() => n.edge.unresolved.map((M) => M.title).filter(Boolean)), y = W(() => {
      const M = a.value?.kind === "mapping" ? a.value.transform : "", b = dv(M);
      return b && b.length ? b : null;
    }), k = W(() => a.value?.kind === "condition" ? "Add a Condition?" : a.value?.kind === "failure_route" ? "Use the Failed route?" : a.value?.kind === "insert_node" ? "Suggested step" : f6), g = W(() => a.value?.kind === "condition" ? "tabler:arrows-split-2" : a.value?.kind === "failure_route" ? "tabler:route-x-2" : a.value?.kind === "insert_node" ? "tabler:box-padding" : "tabler:sparkles"), E = W(() => a.value?.kind === "condition" ? "Add Condition" : a.value?.kind === "failure_route" ? "Use Failed route" : a.value?.kind === "insert_node" ? "Show in palette" : p6);
    async function x() {
      const M = s.value.trim();
      if (!M || r.value === "drafting") return;
      u?.abort();
      const b = new AbortController(), P = n.edge.id;
      u = b, r.value = "drafting", l.value = "";
      const I = await qL(
        n.workflowId,
        { id: n.edge.id, source_id: n.edge.sourceId, target_id: n.edge.targetId },
        n.edge.sourceSchema,
        n.edge.targetSchema,
        M,
        n.edge.sourceFailureAvailable,
        n.availableSteps,
        {},
        b.signal
      );
      b.signal.aborted || u !== b || n.edge.id !== P || (u = null, jL(I) ? (a.value = I, r.value = "preview") : (l.value = I.error || Zf, r.value = "error"));
    }
    function $() {
      const M = a.value;
      M && (M.kind === "insert_node" ? i("suggest-node", M.block_id) : (M.kind !== "failure_route" || M.available) && i("accept", M));
    }
    function m() {
      r.value = "intent", ze(d);
    }
    return (M, b) => (w(), C("div", {
      ref_key: "overlayEl",
      ref: o,
      class: "wf-intent",
      role: "region",
      "aria-label": "Describe this connection",
      onKeydown: b[6] || (b[6] = nt(Re((P) => i("dismiss"), ["stop", "prevent"]), ["esc"])),
      onPointerdown: b[7] || (b[7] = Re(() => {
      }, ["stop"]))
    }, [
      B(p(we), {
        class: "wf-intent-x",
        text: "",
        rounded: "",
        severity: "secondary",
        "aria-label": "Dismiss",
        title: p(Kf),
        onClick: b[0] || (b[0] = (P) => i("dismiss"))
      }, {
        default: le(() => [
          B(p(se), {
            icon: "tabler:x",
            "aria-hidden": "true"
          })
        ]),
        _: 1
      }, 8, ["title"]),
      r.value === "intent" || r.value === "drafting" ? (w(), C(de, { key: 0 }, [
        v("div", v6, [
          B(p(se), {
            icon: "tabler:wand",
            "aria-hidden": "true"
          }),
          v("span", null, j(p(l6)), 1)
        ]),
        h.value.length ? (w(), C("p", g6, [
          b[8] || (b[8] = me("Needs ", -1)),
          v("strong", null, j(h.value.join(", ")), 1),
          b[9] || (b[9] = me(".", -1))
        ])) : Y("", !0),
        B(p(ct), {
          ref_key: "inputEl",
          ref: c,
          modelValue: s.value,
          "onUpdate:modelValue": b[1] || (b[1] = (P) => s.value = P),
          class: "wf-intent-input",
          placeholder: p(Gf),
          disabled: r.value === "drafting",
          "aria-label": "What should flow across this connection",
          onKeydown: nt(Re(x, ["prevent"]), ["enter"])
        }, null, 8, ["modelValue", "placeholder", "disabled", "onKeydown"]),
        r.value === "drafting" ? (w(), C("p", m6, [
          B(p(xt), {
            class: "wf-status-spinner",
            "stroke-width": "4",
            "aria-label": "Drafting connection"
          }),
          me(" " + j(p(d6)), 1)
        ])) : (w(), C("p", y6, j(p(u6)), 1)),
        v("div", w6, [
          B(p(we), {
            severity: "secondary",
            outlined: "",
            onClick: b[2] || (b[2] = (P) => i("dismiss"))
          }, {
            default: le(() => [
              me(j(p(Kf)), 1)
            ]),
            _: 1
          }),
          B(p(we), {
            class: "wf-intent-submit",
            disabled: !s.value.trim() || r.value === "drafting",
            loading: r.value === "drafting",
            onClick: x
          }, {
            default: le(() => [
              r.value !== "drafting" ? (w(), ce(p(se), {
                key: 0,
                icon: "tabler:sparkles",
                "aria-hidden": "true"
              })) : Y("", !0),
              v("span", null, j(p(c6)), 1)
            ]),
            _: 1
          }, 8, ["disabled", "loading"])
        ])
      ], 64)) : r.value === "preview" ? (w(), C(de, { key: 1 }, [
        v("div", b6, [
          B(p(se), {
            icon: g.value,
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          v("span", null, j(k.value), 1)
        ]),
        a.value?.summary ? (w(), C("p", k6, j(a.value.summary), 1)) : Y("", !0),
        a.value?.kind === "mapping" ? (w(), C("div", _6, [
          y.value && y.value.length ? (w(!0), C(de, { key: 0 }, Me(y.value, (P) => (w(), C("div", {
            key: P.key,
            class: "wf-intent-row"
          }, [
            v("code", $6, j(P.rhs), 1),
            B(p(se), {
              icon: "tabler:arrow-right",
              "aria-hidden": "true"
            }),
            v("code", E6, j(P.key), 1)
          ]))), 128)) : (w(), C("code", x6, j(a.value.transform), 1))
        ])) : a.value?.kind === "condition" ? (w(), C("div", S6, [
          v("span", C6, [
            B(p(se), {
              icon: "tabler:arrows-split-2",
              "aria-hidden": "true"
            }),
            b[10] || (b[10] = me("Condition", -1))
          ]),
          v("code", N6, j(a.value.predicate), 1),
          b[11] || (b[11] = v("p", { class: "wf-intent-help" }, "The current connection becomes the True path. The False path stays visible for you to connect.", -1))
        ])) : a.value?.kind === "failure_route" ? (w(), C("div", I6, [
          v("span", {
            class: _e(["wf-intent-step", !a.value.available && "is-unavailable"])
          }, [
            B(p(se), {
              icon: "tabler:route-x-2",
              "aria-hidden": "true"
            }),
            b[12] || (b[12] = me("Failed", -1))
          ], 2),
          a.value.available ? Y("", !0) : (w(), ce(p(Xe), {
            key: 0,
            class: "wf-intent-err",
            severity: "warn",
            closable: !1
          }, {
            default: le(() => [...b[13] || (b[13] = [
              me("This step has no Failed output to connect.", -1)
            ])]),
            _: 1
          }))
        ])) : a.value?.kind === "insert_node" ? (w(), C("div", M6, [
          v("span", T6, [
            B(p(se), {
              icon: "tabler:box-padding",
              "aria-hidden": "true"
            }),
            me(j(a.value.block_title), 1)
          ]),
          b[14] || (b[14] = v("p", { class: "wf-intent-help" }, "This is an existing Workflow step. Choose it from the palette before the graph changes.", -1))
        ])) : Y("", !0),
        v("div", O6, [
          B(p(we), {
            severity: "secondary",
            outlined: "",
            onClick: m
          }, {
            default: le(() => [
              me(j(p(Xf)), 1)
            ]),
            _: 1
          }),
          a.value?.kind === "mapping" ? (w(), ce(p(we), {
            key: 0,
            severity: "secondary",
            outlined: "",
            onClick: b[3] || (b[3] = (P) => i("open-mapper"))
          }, {
            default: le(() => [
              me(j(p(Yf)), 1)
            ]),
            _: 1
          })) : Y("", !0),
          B(p(we), {
            class: "wf-intent-submit",
            disabled: a.value?.kind === "failure_route" && !a.value.available,
            onClick: $
          }, {
            default: le(() => [
              B(p(se), {
                icon: "tabler:check",
                "aria-hidden": "true"
              }),
              v("span", null, j(E.value), 1)
            ]),
            _: 1
          }, 8, ["disabled"])
        ])
      ], 64)) : (w(), C(de, { key: 2 }, [
        v("div", A6, [
          B(p(se), {
            icon: "tabler:alert-triangle",
            "aria-hidden": "true"
          }),
          b[15] || (b[15] = v("span", null, "Couldn’t draft that", -1))
        ]),
        B(p(Xe), {
          class: "wf-intent-err",
          severity: "error",
          closable: !1
        }, {
          default: le(() => [
            me(j(l.value || p(Zf)), 1)
          ]),
          _: 1
        }),
        B(p(ct), {
          ref_key: "inputEl",
          ref: c,
          modelValue: s.value,
          "onUpdate:modelValue": b[4] || (b[4] = (P) => s.value = P),
          class: "wf-intent-input",
          placeholder: p(Gf),
          "aria-label": "What should flow across this connection",
          onKeydown: nt(Re(x, ["prevent"]), ["enter"])
        }, null, 8, ["modelValue", "placeholder", "onKeydown"]),
        v("p", R6, j(p(h6)), 1),
        v("div", D6, [
          B(p(we), {
            severity: "secondary",
            outlined: "",
            onClick: b[5] || (b[5] = (P) => i("open-mapper"))
          }, {
            default: le(() => [
              me(j(p(Yf)), 1)
            ]),
            _: 1
          }),
          B(p(we), {
            class: "wf-intent-submit",
            disabled: !s.value.trim(),
            onClick: x
          }, {
            default: le(() => [
              B(p(se), {
                icon: "tabler:refresh",
                "aria-hidden": "true"
              }),
              v("span", null, j(p(Xf)), 1)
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
    const n = e, i = t, { overlayEl: o } = kg((h) => i("measure", h)), r = G("reveal"), s = G(!1);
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
    }), (h, y) => (w(), C("div", {
      ref_key: "overlayEl",
      ref: o,
      class: "wf-automap",
      onPointerdown: y[7] || (y[7] = Re(() => {
      }, ["stop"]))
    }, [
      r.value === "reveal" ? (w(), ce(p(we), {
        key: 0,
        class: "wf-automap-card",
        severity: "secondary",
        outlined: "",
        "aria-label": `${p(jf)}. ${c.value}. Open mapping`,
        onMouseenter: d,
        onMouseleave: f,
        onClick: y[0] || (y[0] = (k) => i("open", e.entry.id))
      }, {
        default: le(() => [
          v("span", L6, [
            B(p(se), {
              icon: "tabler:wand",
              "aria-hidden": "true"
            }),
            v("span", B6, j(p(jf)), 1),
            v("span", V6, j(c.value), 1)
          ]),
          v("span", F6, [
            (w(!0), C(de, null, Me(l.value, (k) => (w(), C("span", {
              key: k.key,
              class: "wf-automap-pair",
              title: k.why
            }, [
              v("code", H6, j(k.sourceName), 1),
              B(p(se), {
                icon: "tabler:arrow-right",
                "aria-hidden": "true"
              }),
              v("code", U6, j(k.title), 1)
            ], 8, z6))), 128))
          ]),
          v("span", q6, j(p(s6)), 1)
        ]),
        _: 1
      }, 8, ["aria-label"])) : (w(), C("div", {
        key: 1,
        class: _e(["wf-automap-trace", { "is-open": s.value }]),
        onMouseenter: y[3] || (y[3] = (k) => s.value = !0),
        onMouseleave: y[4] || (y[4] = (k) => s.value = !1),
        onFocusin: y[5] || (y[5] = (k) => s.value = !0),
        onFocusout: y[6] || (y[6] = (k) => s.value = !1)
      }, [
        B(p(we), {
          class: "wf-automap-tracebtn",
          text: "",
          rounded: "",
          severity: "secondary",
          "aria-label": p(Za),
          title: p(Za),
          onClick: y[1] || (y[1] = (k) => i("open", e.entry.id))
        }, {
          default: le(() => [
            B(p(se), {
              icon: "tabler:wand",
              "aria-hidden": "true"
            }),
            v("span", W6, j(p(Za)), 1)
          ]),
          _: 1
        }, 8, ["aria-label", "title"]),
        B(p(we), {
          class: "wf-automap-tracex",
          text: "",
          rounded: "",
          severity: "secondary",
          "aria-label": "Dismiss automatic mapping explanation",
          onClick: y[2] || (y[2] = (k) => i("dismiss", e.entry.id))
        }, {
          default: le(() => [
            B(p(se), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }),
        s.value ? (w(), C("div", j6, [
          (w(!0), C(de, null, Me(l.value, (k) => (w(), C("p", {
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
    const n = e, i = W(() => Fv(n.publishedVersion)), o = W(() => i.value ? "Choose when this Workflow runs" : El), r = W(() => i.value ? "Add trigger" : `Add trigger unavailable. ${El}.`), s = W(() => n.publishedVersion > 0 && !n.hasDraftChanges ? {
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
      async function b() {
        $.value = !$.value, $.value && (await ze(), M.value?.querySelector("button:not(:disabled)")?.focus());
      }
      function P(A = !1) {
        $.value && ($.value = !1, A && ze(() => m.value?.focus()));
      }
      async function I(A) {
        $.value = !1, await ze(), m.value?.focus(), A();
      }
      function R(A) {
        if (A.key === "Escape") {
          A.preventDefault(), P(!0);
          return;
        }
        if (A.key !== "ArrowDown" && A.key !== "ArrowUp" && A.key !== "Home" && A.key !== "End") return;
        const V = Array.from(M.value?.querySelectorAll("button:not(:disabled)") || []);
        if (!V.length) return;
        A.preventDefault();
        const T = V.indexOf(document.activeElement), J = A.key === "Home" ? 0 : A.key === "End" ? V.length - 1 : A.key === "ArrowDown" ? (T + 1 + V.length) % V.length : (T - 1 + V.length) % V.length;
        V[J].focus();
      }
      return { open: $, button: m, menu: M, toggle: b, close: P, choose: I, onKeydown: R };
    }
    const u = c(), d = c();
    async function f() {
      d.close(), await u.toggle();
    }
    async function h() {
      u.close(), await d.toggle();
    }
    function y($) {
      if ($ instanceof HTMLElement) return $;
      const m = $?.$el;
      return m instanceof HTMLElement ? m : null;
    }
    function k($) {
      u.button.value = y($);
    }
    function g($) {
      u.menu.value = y($);
    }
    function E($) {
      d.button.value = y($);
    }
    function x($) {
      d.menu.value = y($);
    }
    return ($, m) => (w(), C("header", K6, [
      v("div", Z6, [
        B(p(we), {
          severity: "secondary",
          text: "",
          rounded: "",
          title: "Back to Workflows",
          "aria-label": "Back to Workflows",
          onClick: m[0] || (m[0] = (M) => a("back"))
        }, {
          default: le(() => [
            B(p(se), {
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
          B(p(se), {
            icon: "tabler:folder",
            "aria-hidden": "true"
          }),
          v("span", null, j(e.workflowFolder), 1)
        ], 8, J6)) : Y("", !0),
        e.workflowFolder && e.workflowTitle ? (w(), C("span", Q6, "/")) : Y("", !0),
        e.workflowTitle ? (w(), C("span", {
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
        e.countLabel ? (w(), C("span", oB, j(e.countLabel), 1)) : Y("", !0)
      ]),
      m[32] || (m[32] = v("div", { class: "wf-top-spacer" }, null, -1)),
      B(p(pb), { class: "wf-edit-actions" }, {
        default: le(() => [
          B(p(we), {
            severity: "secondary",
            outlined: "",
            disabled: !e.canUndo || e.viewingRun,
            title: "Undo (⌘Z)",
            "aria-label": "Undo",
            onClick: m[1] || (m[1] = (M) => a("undo"))
          }, {
            default: le(() => [
              B(p(se), {
                icon: "tabler:arrow-back-up",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }, 8, ["disabled"]),
          B(p(we), {
            severity: "secondary",
            outlined: "",
            disabled: !e.canRedo || e.viewingRun,
            title: "Redo (⌘⇧Z)",
            "aria-label": "Redo",
            onClick: m[2] || (m[2] = (M) => a("redo"))
          }, {
            default: le(() => [
              B(p(se), {
                icon: "tabler:arrow-forward-up",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }, 8, ["disabled"]),
          B(p(we), {
            severity: "secondary",
            outlined: "",
            disabled: e.viewingRun,
            title: "Edit connections",
            "aria-label": "Edit connections",
            onClick: m[3] || (m[3] = (M) => a("edit-connections", l(M)))
          }, {
            default: le(() => [
              B(p(se), {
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
        B(p(we), {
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
          default: le(() => [
            B(p(se), {
              icon: "tabler:layout-grid",
              "aria-hidden": "true"
            }),
            m[21] || (m[21] = v("span", null, "View", -1))
          ]),
          _: 1
        }, 8, ["outlined", "aria-expanded"]),
        p(u).open.value ? (w(), C("div", {
          key: 0,
          class: "wf-toolbar-menu-backdrop",
          onClick: m[4] || (m[4] = (M) => p(u).close())
        })) : Y("", !0),
        p(u).open.value ? (w(), C("div", {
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
            B(p(se), {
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
            B(p(se), {
              icon: "tabler:layout-distribute-vertical",
              "aria-hidden": "true"
            }),
            m[23] || (m[23] = me("Auto layout", -1))
          ], 8, rB),
          v("button", {
            role: "menuitem",
            onClick: m[7] || (m[7] = (M) => p(u).choose(() => a("toggle-direction")))
          }, [
            B(p(se), {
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
            B(p(se), {
              icon: e.paletteOpen ? "tabler:layout-sidebar-left-collapse" : "tabler:layout-sidebar-left-expand",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            me(j(e.paletteOpen ? "Hide steps" : "Show steps"), 1)
          ], 8, sB)
        ], 544)) : Y("", !0)
      ]),
      B(p(we), {
        class: "wf-toolbar-compactable",
        severity: "secondary",
        outlined: !(e.runsOpen || e.viewingRun),
        title: "Past runs",
        "aria-label": "Past runs",
        onClick: m[10] || (m[10] = (M) => a("toggle-runs", l(M)))
      }, {
        default: le(() => [
          B(p(se), {
            icon: "tabler:history",
            "aria-hidden": "true"
          }),
          m[25] || (m[25] = v("span", null, "Past runs", -1))
        ]),
        _: 1
      }, 8, ["outlined"]),
      B(p(we), {
        class: "wf-toolbar-compactable wf-hide-phone",
        severity: "secondary",
        outlined: !e.historyOpen,
        title: "Version history",
        "aria-label": "Versions",
        onClick: m[11] || (m[11] = (M) => a("toggle-history", l(M)))
      }, {
        default: le(() => [
          B(p(se), {
            icon: "tabler:versions",
            "aria-hidden": "true"
          }),
          m[26] || (m[26] = v("span", null, "Versions", -1))
        ]),
        _: 1
      }, 8, ["outlined"]),
      m[34] || (m[34] = v("span", { class: "wf-vsep" }, null, -1)),
      B(p(we), {
        class: "wf-toolbar-compactable wf-hide-phone",
        severity: "secondary",
        outlined: "",
        disabled: !i.value,
        title: o.value,
        "aria-label": r.value,
        onClick: m[12] || (m[12] = (M) => a("add-trigger", l(M)))
      }, {
        default: le(() => [
          B(p(se), {
            icon: "tabler:plug-connected",
            "aria-hidden": "true"
          }),
          m[27] || (m[27] = v("span", null, "Add trigger", -1))
        ]),
        _: 1
      }, 8, ["disabled", "title", "aria-label"]),
      m[35] || (m[35] = v("div", { class: "wf-top-spacer" }, null, -1)),
      e.viewingRun && e.runActive ? Y("", !0) : (w(), ce(p(we), {
        key: 0,
        severity: e.runActive ? "secondary" : void 0,
        disabled: e.simBusy,
        loading: e.simBusy,
        title: e.runActive ? "Close the run view. The run itself keeps going." : "Run with an input",
        onClick: m[13] || (m[13] = (M) => a("run", l(M)))
      }, {
        default: le(() => [
          e.simBusy ? Y("", !0) : (w(), ce(p(se), {
            key: 0,
            icon: e.runActive ? "tabler:x" : "tabler:player-play",
            "aria-hidden": "true"
          }, null, 8, ["icon"])),
          v("span", null, j(e.runActive ? "Close run" : "Run"), 1)
        ]),
        _: 1
      }, 8, ["severity", "disabled", "loading", "title"])),
      B(p(we), {
        class: "wf-run-published-btn",
        severity: "secondary",
        outlined: "",
        "aria-label": "Run published",
        disabled: !e.publishedVersion || e.viewingRun,
        title: "Run a published version with a selected account",
        onClick: m[14] || (m[14] = (M) => a("run-published", l(M)))
      }, {
        default: le(() => [...m[28] || (m[28] = [
          me("Run published", -1)
        ])]),
        _: 1
      }, 8, ["disabled"]),
      v("div", aB, [
        B(p(we), {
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
          default: le(() => [
            B(p(se), {
              icon: "tabler:dots",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["severity", "aria-expanded"]),
        p(d).open.value ? (w(), C("div", {
          key: 0,
          class: "wf-toolbar-menu-backdrop",
          onClick: m[15] || (m[15] = (M) => p(d).close())
        })) : Y("", !0),
        p(d).open.value ? (w(), C("div", {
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
            B(p(se), {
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
            B(p(se), {
              icon: "tabler:download",
              "aria-hidden": "true"
            }),
            m[30] || (m[30] = me("Export", -1))
          ], 8, lB)
        ], 544)) : Y("", !0)
      ]),
      B(p(we), {
        class: "wf-publish-btn",
        severity: "secondary",
        outlined: "",
        disabled: e.publishBusy,
        loading: e.publishBusy,
        title: "Publish this workflow",
        onClick: m[19] || (m[19] = (M) => a("publish"))
      }, {
        default: le(() => [
          e.publishBusy ? Y("", !0) : (w(), ce(p(se), {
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
    function y() {
      a.value = !0;
      const k = l.value;
      !k || !s.value || (i("create", {
        source: k.nodeId,
        sourceHandle: k.handle,
        target: s.value,
        targetHandle: n.targetHandle
      }), i("close"));
    }
    return (k, g) => (w(), ce(p(Ut), {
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
      header: le(() => [
        v("span", cB, [
          B(p(se), {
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
      footer: le(() => [
        B(p(we), {
          severity: "secondary",
          outlined: "",
          onClick: g[2] || (g[2] = (E) => i("close"))
        }, {
          default: le(() => [...g[8] || (g[8] = [
            me("Close", -1)
          ])]),
          _: 1
        }),
        B(p(we), {
          disabled: e.disabled,
          onClick: y
        }, {
          default: le(() => [...g[9] || (g[9] = [
            me("Create connection", -1)
          ])]),
          _: 1
        }, 8, ["disabled"])
      ]),
      default: le(() => [
        v("div", dB, [
          v("div", fB, [
            v("div", pB, [
              g[4] || (g[4] = v("label", { for: "wf-connection-source" }, [
                me("From "),
                v("span", { "aria-hidden": "true" }, "*")
              ], -1)),
              B(p(zt), {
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
              u.value ? (w(), C("small", hB, "Choose a source step and output.")) : Y("", !0)
            ]),
            v("div", vB, [
              g[5] || (g[5] = v("label", { for: "wf-connection-target" }, [
                me("To "),
                v("span", { "aria-hidden": "true" }, "*")
              ], -1)),
              B(p(zt), {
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
              d.value ? (w(), C("small", gB, "Choose a destination step.")) : Y("", !0)
            ])
          ]),
          v("section", mB, [
            g[7] || (g[7] = v("h3", { id: "wf-connections-existing-title" }, "Existing connections", -1)),
            e.edges.length ? (w(), C("ul", yB, [
              (w(!0), C(de, null, Me(e.edges, (E) => (w(), C("li", {
                key: E.id
              }, [
                v("span", null, j(E.label), 1),
                B(p(we), {
                  text: "",
                  rounded: "",
                  severity: "danger",
                  disabled: e.disabled,
                  "aria-label": `Delete ${E.label}`,
                  title: "Delete connection",
                  onClick: (x) => i("remove", E.id)
                }, {
                  default: le(() => [
                    B(p(se), {
                      icon: "tabler:trash",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }, 8, ["disabled", "aria-label", "onClick"])
              ]))), 128))
            ])) : (w(), ce(p(Xe), {
              key: 0,
              severity: "info",
              closable: !1
            }, {
              default: le(() => [...g[6] || (g[6] = [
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
    }), (d, f) => (w(), C(de, null, [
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
          B(p(se), {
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
            [pr, o.value]
          ])
        ]),
        v("ul", kB, [
          (w(!0), C(de, null, Me(a.value, (h, y) => (w(), C("li", {
            key: h.paletteId
          }, [
            v("button", {
              class: _e(["wf-drop-item", { on: y === r.value }]),
              role: "option",
              "aria-selected": y === r.value,
              onMouseenter: (k) => r.value = y,
              onClick: (k) => i("pick", h)
            }, [
              B(p(se), {
                icon: h.icon,
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              v("span", $B, j(h.title), 1),
              v("span", EB, j(h.category), 1)
            ], 42, _B)
          ]))), 128)),
          a.value.length ? Y("", !0) : (w(), C("li", xB, "No steps match."))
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
    function y() {
      o.value = !1, s.value = "";
    }
    function k(E) {
      o.value = !1, s.value = "", i("insert-step", E, r.value);
    }
    function g(E) {
      E.key === "Escape" && (E.preventDefault(), o.value ? y() : i("close"));
    }
    return je(() => window.addEventListener("keydown", g)), rt(() => window.removeEventListener("keydown", g)), (E, x) => (w(), C(de, null, [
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
            B(p(se), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ])
        ]),
        o.value ? (w(), C(de, { key: 0 }, [
          v("div", MB, [
            v("button", {
              type: "button",
              class: "wf-pp-back",
              onClick: y
            }, [
              B(p(se), {
                icon: "tabler:arrow-left",
                "aria-hidden": "true"
              }),
              v("span", null, j(r.value ? "Choose step to insert" : `Add step on ${e.portLabel}`), 1)
            ])
          ]),
          v("div", TB, [
            B(p(se), {
              icon: "tabler:search",
              "aria-hidden": "true"
            }),
            Vt(v("input", {
              "onUpdate:modelValue": x[2] || (x[2] = ($) => s.value = $),
              type: "search",
              placeholder: "Search steps…",
              "aria-label": "Search steps"
            }, null, 512), [
              [pr, s.value]
            ])
          ]),
          v("div", OB, [
            (w(!0), C(de, null, Me(f.value, ($) => (w(), C("button", {
              key: $.paletteId,
              type: "button",
              class: "wf-pp-action",
              onClick: (m) => k($)
            }, [
              B(p(se), {
                icon: $.icon,
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              v("span", RB, j($.title), 1)
            ], 8, AB))), 128)),
            f.value.length ? Y("", !0) : (w(), C("p", DB, "No steps match “" + j(s.value) + "”.", 1))
          ])
        ], 64)) : l.value ? (w(), C(de, { key: 1 }, [
          v("div", PB, [
            (w(!0), C(de, null, Me(e.connections, ($) => (w(), C("div", {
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
                  B(p(se), {
                    icon: "tabler:arrow-right",
                    "aria-hidden": "true"
                  }),
                  x[10] || (x[10] = v("span", null, "Jump", -1))
                ], 8, zB),
                e.readOnly ? Y("", !0) : (w(), C("button", {
                  key: 0,
                  type: "button",
                  class: "wf-pp-mini-btn",
                  title: `Edit mapping to ${$.targetTitle}`,
                  "aria-label": `Edit mapping to ${$.targetTitle}`,
                  onClick: (m) => i("edit-edge", $.edgeId)
                }, [
                  B(p(se), {
                    icon: "tabler:pencil",
                    "aria-hidden": "true"
                  }),
                  x[11] || (x[11] = v("span", null, "Map", -1))
                ], 8, HB)),
                !e.readOnly && e.quickSteps.length ? (w(), C("button", {
                  key: 1,
                  type: "button",
                  class: "wf-pp-mini-btn",
                  title: `Insert step before ${$.targetTitle}`,
                  "aria-label": `Insert step before ${$.targetTitle}`,
                  onClick: (m) => h($.edgeId)
                }, [
                  B(p(se), {
                    icon: "tabler:circle-plus",
                    "aria-hidden": "true"
                  }),
                  x[12] || (x[12] = v("span", null, "Insert", -1))
                ], 8, UB)) : Y("", !0),
                e.readOnly ? Y("", !0) : (w(), C("button", {
                  key: 2,
                  type: "button",
                  class: "wf-pp-mini-btn wf-pp-mini-btn--danger",
                  title: `Disconnect ${$.targetTitle}`,
                  "aria-label": `Disconnect ${$.targetTitle}`,
                  onClick: (m) => i("disconnect-edge", $.edgeId)
                }, [
                  B(p(se), {
                    icon: "tabler:unlink",
                    "aria-hidden": "true"
                  })
                ], 8, qB))
              ])
            ], 8, LB))), 128))
          ]),
          !e.readOnly && e.quickSteps.length ? (w(), C("button", {
            key: 0,
            type: "button",
            class: "wf-pp-action",
            onClick: x[3] || (x[3] = ($) => h(void 0))
          }, [
            B(p(se), {
              icon: "tabler:plus",
              "aria-hidden": "true"
            }),
            x[13] || (x[13] = v("span", null, "+ Connect another step…", -1))
          ])) : Y("", !0)
        ], 64)) : a.value ? (w(), C(de, { key: 2 }, [
          v("div", WB, [
            v("div", jB, "→ " + j(a.value.targetTitle), 1),
            v("div", GB, j(a.value.mappingSummary), 1)
          ]),
          v("button", {
            type: "button",
            class: "wf-pp-action",
            onClick: x[4] || (x[4] = ($) => i("jump-node", a.value.targetId))
          }, [
            B(p(se), {
              icon: "tabler:arrow-right",
              "aria-hidden": "true"
            }),
            v("span", null, "Jump to “" + j(a.value.targetTitle) + "”", 1)
          ]),
          e.readOnly ? Y("", !0) : (w(), C("button", {
            key: 0,
            type: "button",
            class: "wf-pp-action",
            onClick: x[5] || (x[5] = ($) => i("edit-edge", a.value.edgeId))
          }, [
            B(p(se), {
              icon: "tabler:pencil",
              "aria-hidden": "true"
            }),
            x[14] || (x[14] = v("span", null, "Edit payload mapping", -1))
          ])),
          !e.readOnly && e.quickSteps.length ? (w(), C("button", {
            key: 1,
            type: "button",
            class: "wf-pp-action",
            onClick: x[6] || (x[6] = ($) => h(a.value.edgeId))
          }, [
            B(p(se), {
              icon: "tabler:circle-plus",
              "aria-hidden": "true"
            }),
            v("span", null, j(c.value ? "+ Insert recovery step…" : "+ Insert step between…"), 1)
          ])) : Y("", !0),
          e.readOnly ? Y("", !0) : (w(), C("button", {
            key: 2,
            type: "button",
            class: "wf-pp-action wf-pp-action--danger",
            onClick: x[7] || (x[7] = ($) => i("disconnect-edge", a.value.edgeId))
          }, [
            B(p(se), {
              icon: "tabler:unlink",
              "aria-hidden": "true"
            }),
            v("span", null, "Disconnect " + j(e.portLabel) + " edge", 1)
          ]))
        ], 64)) : (w(), C(de, { key: 3 }, [
          !e.readOnly && (e.routeTargets.length || e.quickSteps.length) ? (w(), C("div", YB, [
            B(p(se), {
              icon: "tabler:search",
              "aria-hidden": "true"
            }),
            Vt(v("input", {
              "onUpdate:modelValue": x[8] || (x[8] = ($) => s.value = $),
              type: "search",
              placeholder: "Filter steps or targets…",
              "aria-label": "Filter steps or targets"
            }, null, 512), [
              [pr, s.value]
            ])
          ])) : Y("", !0),
          v("div", XB, [
            d.value.length && !e.readOnly ? (w(), C(de, { key: 0 }, [
              x[15] || (x[15] = v("div", { class: "wf-pp-sec-label" }, "Route to existing step", -1)),
              (w(!0), C(de, null, Me(d.value, ($) => (w(), C("button", {
                key: $.nodeId,
                type: "button",
                class: "wf-pp-action",
                onClick: (m) => i("connect-existing", $.nodeId)
              }, [
                B(p(se), {
                  icon: $.icon,
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                v("span", ZB, "Route to " + j($.title), 1)
              ], 8, KB))), 128))
            ], 64)) : Y("", !0),
            f.value.length && !e.readOnly ? (w(), C(de, { key: 1 }, [
              v("div", JB, "Or add a new step on " + j(e.portLabel), 1),
              (w(!0), C(de, null, Me(f.value, ($) => (w(), C("button", {
                key: $.paletteId,
                type: "button",
                class: "wf-pp-action",
                onClick: (m) => i("insert-step", $)
              }, [
                B(p(se), {
                  icon: $.icon,
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                v("span", eV, "+ Add " + j($.title), 1)
              ], 8, QB))), 128))
            ], 64)) : Y("", !0),
            !e.readOnly && u.value && !d.value.length && !f.value.length ? (w(), C("p", tV, " No targets or steps match “" + j(s.value) + "”. ", 1)) : Y("", !0)
          ]),
          e.readOnly ? (w(), C("p", nV, "This port is not connected in this run.")) : Y("", !0)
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
    const n = e, i = n.workflowId, o = rp(n.model), r = De(o, "rootEl"), s = De(o, "canvasEl"), a = De(o, "shareHost"), l = De(o, "paneMenuEl"), c = De(o, "nodeMenuEl"), u = t;
    return (d, f) => (w(), C("div", {
      ref_key: "rootEl",
      ref: r,
      class: _e(["wf-canvas-root", { "wf--run": p(o).runState.active || !!p(o).viewingRun }]),
      tabindex: "0",
      onKeydown: f[32] || (f[32] = //@ts-ignore
      (...h) => p(o).onKeyDown && p(o).onKeyDown(...h))
    }, [
      B(p(kp), { group: "node-delete" }),
      B(uB, {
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
      p(o).publishedRunOpen ? (w(), ce(L4, {
        key: 0,
        "workflow-id": p(i),
        "published-version": p(o).publishedVersion,
        onClose: p(o).closePublishedRun
      }, null, 8, ["workflow-id", "published-version", "onClose"])) : Y("", !0),
      p(o).connectionsOpen ? (w(), ce(wB, {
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
      p(o).runsOpen ? (w(), ce(e4, {
        key: 2,
        rows: p(o).runRows,
        loading: p(o).runsLoading,
        error: p(o).runsError,
        onSelect: p(o).viewRun,
        onClose: p(o).closeRuns
      }, null, 8, ["rows", "loading", "error", "onSelect", "onClose"])) : Y("", !0),
      p(o).simOpen ? (w(), ce(r6, {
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
      p(o).historyOpen ? (w(), ce(O4, {
        key: 4,
        "workflow-id": p(i),
        "definition-edit-seq": p(o).definitionEditSeq,
        onClose: p(o).closeHistory,
        onRestore: f[4] || (f[4] = (h) => u("open-workflow", h))
      }, null, 8, ["workflow-id", "definition-edit-seq", "onClose"])) : Y("", !0),
      p(o).addTriggerOpen ? (w(), ce(z4, {
        key: 5,
        "workflow-id": p(i),
        "published-version": p(o).publishedVersion,
        onClose: p(o).closeAddTrigger
      }, null, 8, ["workflow-id", "published-version", "onClose"])) : Y("", !0),
      p(o).shareOpen ? (w(), C("div", {
        key: 6,
        ref_key: "shareHost",
        ref: a
      }, null, 512)) : Y("", !0),
      p(o).dropPicker ? (w(), ce(SB, {
        key: 7,
        items: p(o).catalog,
        x: p(o).dropPicker.x,
        y: p(o).dropPicker.y,
        onPick: p(o).dropPickerPick,
        onClose: p(o).closeDropPicker
      }, null, 8, ["items", "x", "y", "onPick", "onClose"])) : Y("", !0),
      p(o).paneMenu ? (w(), C(de, { key: 8 }, [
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
            B(p(se), {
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
            B(p(se), {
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
            B(p(se), {
              icon: "tabler:frame",
              "aria-hidden": "true"
            }),
            f[35] || (f[35] = me(" Add frame", -1))
          ])
        ], 36)
      ], 64)) : Y("", !0),
      p(o).nodeMenu ? (w(), C(de, { key: 9 }, [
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
            B(p(se), {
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
            B(p(se), {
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
            B(p(se), {
              icon: "tabler:trash",
              "aria-hidden": "true"
            }),
            f[40] || (f[40] = v("span", null, "Delete", -1)),
            f[41] || (f[41] = v("kbd", { class: "wf-ctx-kbd" }, "⌫", -1))
          ], 8, sV)
        ], 36)
      ], 64)) : Y("", !0),
      B(p(lb), { position: "top-center" }),
      p(o).viewingRun ? (w(), ce(p(Xe), {
        key: 10,
        class: "wf-banner wf-banner--run",
        pt: { content: { class: "wf-run-notice-content" }, text: { class: "wf-run-notice-body" } },
        severity: "info",
        closable: !1
      }, {
        default: le(() => [
          B(p($t), {
            class: "wf-run-version-tag",
            severity: p(Po)(p(o).viewingRun.flow_ref?.version ?? 0).kind === "published" ? "secondary" : "warn",
            value: p(Po)(p(o).viewingRun.flow_ref?.version ?? 0).label,
            title: p(Po)(p(o).viewingRun.flow_ref?.version ?? 0).title
          }, null, 8, ["severity", "value", "title"]),
          v("span", {
            class: "wf-run-notice-text",
            title: `Viewing run ${p(mr)(p(o).viewingRun.run_id)} · ${p(so)(p(qo)(p(o).viewingRun))} · started ${p(Gt)(p(o).viewingRun.started_at)} — read-only.`
          }, "Viewing run " + j(p(mr)(p(o).viewingRun.run_id)) + " · " + j(p(so)(p(qo)(p(o).viewingRun))) + " · started " + j(p(Gt)(p(o).viewingRun.started_at)) + " — read-only.", 9, aV),
          B(p(we), {
            class: "wf-run-notice-action",
            onClick: p(o).stopRun
          }, {
            default: le(() => [...f[43] || (f[43] = [
              me("Back to editing", -1)
            ])]),
            _: 1
          }, 8, ["onClick"])
        ]),
        _: 1
      })) : Y("", !0),
      p(o).error ? (w(), ce(p(Xe), {
        key: 11,
        class: "wf-banner wf-banner--error",
        pt: { content: { class: "wf-err-content" } },
        severity: "error",
        closable: "",
        onClose: f[17] || (f[17] = (h) => p(o).error = "")
      }, {
        default: le(() => [
          v("span", null, j(p(o).errorView.message), 1),
          p(o).errorView.code ? (w(), C("span", lV, j(p(o).errorView.code), 1)) : Y("", !0)
        ]),
        _: 1
      })) : Y("", !0),
      v("div", uV, [
        p(o).paletteOpen && !p(o).viewingRun ? (w(), ce(U3, {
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
          p(o).dragGuideScreen && (p(o).dragGuideScreen.x != null || p(o).dragGuideScreen.y != null) ? (w(), C("svg", cV, [
            p(o).dragGuideScreen.x != null ? (w(), C("line", {
              key: 0,
              class: "wf-snap-guide",
              x1: p(o).dragGuideScreen.x,
              y1: "0",
              x2: p(o).dragGuideScreen.x,
              y2: "100%"
            }, null, 8, dV)) : Y("", !0),
            p(o).dragGuideScreen.y != null ? (w(), C("line", {
              key: 1,
              class: "wf-snap-guide",
              x1: "0",
              y1: p(o).dragGuideScreen.y,
              x2: "100%",
              y2: p(o).dragGuideScreen.y
            }, null, 8, fV)) : Y("", !0)
          ])) : Y("", !0),
          B(p(Rh), {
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
            default: le(() => [
              B(p(qv), {
                "pattern-color": "var(--wf-dot)",
                gap: 20,
                size: 1.25
              }),
              B(p(YO), {
                position: "bottom-left",
                "show-interactive": !1
              }),
              p(o).inspectorVisible ? Y("", !0) : (w(), ce(p(M3), {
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
          p(o).dragHudText ? (w(), C("div", pV, j(p(o).dragHudText), 1)) : Y("", !0),
          p(o).portPopoverModel ? (w(), ce(oV, {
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
          p(o).isEmpty ? (w(), C("div", hV, [...f[44] || (f[44] = [
            ww('<div class="wf-empty-flow" aria-hidden="true"><span class="wf-gnode wf-gnode--start"></span><span class="wf-gwire"></span><span class="wf-gnode wf-gnode--block"></span><span class="wf-gwire"></span><span class="wf-gnode wf-gnode--block"></span></div><p class="wf-empty-title">Add your first step</p><p class="wf-empty-sub">Drag a Start or Block from the left — or press ⌘K to search.</p>', 3)
          ])])) : Y("", !0),
          p(o).viewingRun && p(o).failedNode ? (w(), C("div", vV, [
            B(p(se), {
              icon: "tabler:alert-triangle",
              "aria-hidden": "true"
            }),
            v("span", gV, [
              v("strong", null, j(p(o).failedNodeTitle), 1),
              f[45] || (f[45] = me(" failed", -1)),
              p(o).failedReason ? (w(), C("span", mV, ": " + j(p(o).failedReason), 1)) : Y("", !0),
              f[46] || (f[46] = me(".", -1))
            ]),
            B(p(we), {
              severity: "secondary",
              outlined: "",
              onClick: p(o).openFailedDetails
            }, {
              default: le(() => [
                B(p(se), {
                  icon: "tabler:list-search",
                  "aria-hidden": "true"
                }),
                f[47] || (f[47] = v("span", null, "View details", -1))
              ]),
              _: 1
            }, 8, ["onClick"])
          ])) : Y("", !0),
          p(o).connectStatus && p(o).connectStatus !== "neutral" && p(o).connectHintPosition ? (w(), C("div", {
            key: 5,
            class: _e(["wf-connect-hint", `is-${p(o).connectStatus}`]),
            style: Ge({ left: p(o).connectHintPosition.left + "px", top: p(o).connectHintPosition.top + "px" })
          }, [
            B(p(se), {
              icon: p(o).connectStatus === "ok" ? "tabler:plug-connected" : p(o).connectStatus === "warn" ? "tabler:wand" : "tabler:plug-connected-x",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            v("span", null, j(p(o).connectStatus === "ok" ? "Compatible" : p(o).connectStatus === "warn" ? p(o).connectMessage || "Needs a mapping" : p(o).connectMessage || "Incompatible"), 1)
          ], 6)) : Y("", !0),
          (w(!0), C(de, null, Me(p(o).autoMapAnchored, (h) => (w(), ce(X6, {
            key: h.id,
            entry: h.entry,
            style: Ge({ left: h.left + "px", top: h.top + "px", visibility: h.placed ? "visible" : "hidden", "--wf-overlay-max-height": h.maxHeight + "px" }),
            onMeasure: (y) => p(o).measureAuto(h.id, y),
            onOpen: p(o).openAutoMapped,
            onDismiss: p(o).dismissAutoMapped
          }, null, 8, ["entry", "style", "onMeasure", "onOpen", "onDismiss"]))), 128)),
          p(o).pendingEdge && p(o).pendingAnchor ? (w(), ce(P6, {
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
          p(o).loading ? (w(), C("div", yV, [
            B(p(xt), {
              class: "wf-status-spinner",
              "stroke-width": "4",
              "aria-label": "Loading workflow canvas"
            })
          ])) : Y("", !0)
        ], 34),
        !p(o).panelOpen && (p(o).hasSelection || p(o).viewingRun) ? (w(), ce(p(we), {
          key: 1,
          class: "wf-panel-rail",
          text: "",
          rounded: "",
          severity: "secondary",
          title: "Show inspector",
          "aria-label": "Show inspector",
          onClick: p(o).openInspector
        }, {
          default: le(() => [
            B(p(se), {
              icon: "tabler:chevron-left",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["onClick"])) : Y("", !0),
        p(o).narrowEditor ? (w(), ce(p(ab), {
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
          default: le(() => [
            p(o).viewingRun ? (w(), ce(Hf, {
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
            }, null, 8, ["workflow-id", "run", "node", "node-status", "node-headers", "pinned-output", "answer-route", "onClose", "onExitRun", "onTogglePin", "onSelectNode"])) : p(o).hasSelection ? (w(), ce(Wf, {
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
        }, 8, ["visible"])) : (w(), C(de, { key: 3 }, [
          p(o).panelOpen && p(o).viewingRun ? (w(), ce(Hf, {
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
          }, null, 8, ["workflow-id", "run", "node", "node-status", "node-headers", "pinned-output", "answer-route", "onClose", "onExitRun", "onTogglePin", "onSelectNode"])) : p(o).panelOpen && p(o).hasSelection ? (w(), ce(Wf, {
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
    const n = e, i = t, o = G(""), r = G(""), s = G(!1), a = W(() => (n.workflowTitle || "").trim() || o.value), l = W(() => (n.workflowFolder || "").trim() || r.value), c = new VI(), u = G(0), d = G(!0), f = G(""), h = vt(null), y = vt(null);
    let k = 0;
    function g(oe = null) {
      k += 1;
      const fe = In.value?.getRootNode();
      h.value = fe?.activeElement instanceof HTMLElement ? fe.activeElement : null, y.value = oe ?? In.value?.querySelector(
        'button[aria-label="More workflow actions"]'
      ) ?? null;
    }
    async function E() {
      const oe = k, fe = h.value, he = y.value ?? In.value?.querySelector(
        'button[aria-label="More workflow actions"]'
      ) ?? null;
      await ze();
      const Ae = In.value?.getRootNode();
      await _p({
        root: Ae ?? null,
        target: fe,
        fallback: he,
        isCurrent: () => oe === k
      }) && (k += 1, h.value = null, y.value = null);
    }
    const x = vt([]), $ = vt([]), m = G(/* @__PURE__ */ new Map()), M = G($f(n.workflowId));
    Ne(() => n.workflowId, (oe) => {
      M.value = $f(oe);
    });
    const b = W(() => new Set(Object.keys(M.value)));
    function P(oe, fe) {
      const he = { ...M.value };
      oe in he && fe === void 0 || oe in he && fe !== void 0 && JSON.stringify(he[oe]) === JSON.stringify(fe) ? delete he[oe] : he[oe] = fe, M.value = he, dO(n.workflowId, he), Zt();
    }
    const I = G(null), R = G(null), A = G(null), V = W(() => A.value ? `${A.value.nodeId}:${A.value.portId}` : null);
    function T() {
      A.value && (A.value = null);
    }
    function J(oe) {
      I.value !== oe && (I.value = oe);
    }
    function _(oe) {
      R.value !== oe && (R.value = oe);
    }
    function N(oe) {
      _(String(oe.edge.id));
    }
    function S(oe) {
      R.value === String(oe.edge.id) && _(null);
    }
    const D = G(""), L = G({ x: null, y: null }), q = W(() => (u.value, c.doc.direction)), te = G([]), ee = G([]), ue = G(!0), Z = W(() => {
      const oe = /* @__PURE__ */ new Map();
      for (const fe of te.value) {
        const he = String(fe.kind);
        fe.ref || he === "start" || he === "finish" || he === "error" || oe.has(he) || oe.set(he, fe.title);
      }
      return [...oe].map(([fe, he]) => ({ kind: fe, title: he }));
    }), ie = G(pp()), ne = G(""), Q = Qw(), X = yp();
    Ne(ne, (oe) => {
      oe && (Q.add({ severity: "success", summary: "Workflow updated", detail: oe, life: 5e3 }), ne.value = "");
    });
    const F = G(null), ae = G([]), {
      panelOpen: ye,
      paletteOpen: Te,
      historyOpen: be,
      addTriggerOpen: xe,
      shareOpen: U,
      shareHost: H
    } = ST(), {
      selectedNodeId: O,
      selectedNoteId: z,
      selectedNode: K,
      selectedEdge: pe,
      selectedNote: $e,
      hasSelection: Ie,
      select: ke,
      clearSelection: Oe,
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
      readOnly: () => !!F.value,
      apply: (oe) => Xn(oe),
      openInspector: () => {
        ye.value = !0;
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
      T(), Jt(), Pe(oe);
    }
    function _i(oe) {
      T(), Jt(), Ve(oe);
    }
    function $i() {
      T(), Jt(), lt();
    }
    function gs(oe, fe, he) {
      const Ae = `${oe}:${fe}`;
      if (V.value === Ae) {
        T();
        return;
      }
      c.doc.nodes[oe] && ke("node", oe), A.value = { nodeId: oe, portId: fe, rect: he };
    }
    const ms = W(() => !!F.value);
    let Rt = () => {
    };
    an(du, {
      activePortKey: V,
      hoveredNodeId: I,
      hoveredEdgeId: R,
      readOnly: ms,
      onPortClick: gs,
      onNodeHover: J,
      onEdgeHover: _,
      onEdgeInsert: (oe, fe) => Rt(oe, fe),
      onOpenAnswerRoute: (oe) => {
        oe && sp.navigate(oe);
      }
    });
    const {
      publishBusy: Cn,
      publishedVersion: Nn,
      exportBusy: Ei,
      loadPublishedState: ys,
      exportDefinition: xi,
      definitionEditSeq: ws,
      doPublish: ge
    } = OT({
      engine: c,
      workflowId: n.workflowId,
      revision: u,
      error: f,
      notice: ne,
      historyOpen: be,
      publishIssues: m,
      rebuild: Zt,
      select: ke,
      published: (oe) => i("published", { kind: "flow", id: n.workflowId, version: oe })
    }), re = { wfNode: ht(Vh), wfNote: ht(ov), wfFrame: ht(iv), wfContainer: ht(rv) }, ve = { "mapping-completeness": ht(sv) }, Ze = `wf-${n.workflowId}`, { fitView: Qe, screenToFlowCoordinate: Ou, getViewport: bs, onNodesInitialized: _g, findNode: $g, getNodes: Eg, getSelectedNodes: ks, addSelectedNodes: xg } = Ue(Ze), _s = G(0);
    function Sg() {
      if (_s.value++, !A.value) return;
      const oe = In.value, fe = A.value, he = oe?.querySelector(
        `[data-id="${CSS.escape(fe.nodeId)}"] [data-port-id="${CSS.escape(fe.portId)}"]`
      );
      if (!he) return;
      const Ae = he.getBoundingClientRect();
      Ae.width > 0 && Ae.height > 0 && (A.value = {
        ...fe,
        rect: { left: Ae.left, top: Ae.top, right: Ae.right, bottom: Ae.bottom, width: Ae.width, height: Ae.height }
      });
    }
    let Au = !1;
    _g(() => {
      Au || d.value || (Au = !0, ze(() => Qe(Ii())));
    });
    const Cg = CT({
      engine: c,
      revision: u,
      selectedNode: K,
      selectedEdge: pe,
      runState: ie,
      viewingRun: F,
      error: f,
      loading: d,
      panelOpen: ye,
      select: ke
    }), {
      selectedEdgeUpstream: Ng,
      selectedEdgeDownstream: Ig,
      selectedEdgeSourceTitle: Mg,
      selectedEdgeTargetTitle: Tg,
      selectedNodeUpstream: Og,
      selectedCombineConflict: Ag,
      selectedRunStatus: Rg,
      failedNode: Dg,
      failedNodeTitle: Pg,
      failedReason: Lg,
      errorView: Bg,
      openFailedDetails: Vg,
      countLabel: Fg,
      canUndo: zg,
      canRedo: Hg,
      isEmpty: Ug
    } = Cg, qg = W(() => {
      u.value;
      const oe = K.value;
      if (!oe) return [];
      const fe = Ht(oe);
      return Object.values(c.doc.edges).filter((he) => he.source_id === oe.id).map((he) => {
        const Ae = c.doc.nodes[he.target_id], Ke = he.source_port || "", Je = Lt(Ke) ? "Failed" : fe.find((pt) => pt.id === Ke)?.label || (oe.kind === "start" ? "Start" : "Result");
        return {
          edgeId: he.id,
          portId: Ke,
          portLabel: Je,
          targetId: he.target_id,
          targetTitle: Ae ? tt(Ae.title, Ae.ref) : he.target_id,
          tone: Ar(he.source_port, Ae?.kind)
        };
      });
    }), Wg = W(() => !!K.value && K.value.id in M.value), jg = W(() => K.value ? M.value[K.value.id] : void 0), Ru = W(() => {
      u.value;
      const oe = K.value;
      if (!oe) return null;
      const fe = Object.values(c.doc.edges).filter((he) => he.target_id === oe.id);
      return fe.length && c.doc.nodes[fe[0].source_id] || null;
    }), Gg = W(() => {
      const oe = Ru.value;
      return oe ? tt(oe.title, oe.ref) : "";
    }), Yg = W(() => {
      const oe = Ru.value;
      return oe && oe.id in M.value ? M.value[oe.id] : void 0;
    }), Xg = W(() => {
      u.value, _s.value;
      const oe = A.value;
      if (!oe) return null;
      const fe = c.doc.nodes[oe.nodeId];
      if (!fe) return null;
      const he = wo.value?.getBoundingClientRect(), Ae = Ht(fe), Ke = Lt(oe.portId) ? "Failed" : Ae.find((Fe) => Fe.id === oe.portId)?.label || (fe.kind === "start" ? "Start" : "Result"), Je = cu(oe.portId, fe.kind === "start" ? "start" : void 0), pt = Object.values(c.doc.edges).filter((Fe) => Fe.source_id === oe.nodeId && (Fe.source_port || "") === oe.portId).map((Fe) => {
        const vn = c.doc.nodes[Fe.target_id];
        return {
          edgeId: Fe.id,
          targetId: Fe.target_id,
          targetTitle: vn ? tt(vn.title, vn.ref) : Fe.target_id,
          mappingSummary: Fe.transform ? Fe.transform : Lt(oe.portId) ? "code, message → error" : "Pass-through"
        };
      }), hn = new Set(pt.map((Fe) => Fe.targetId)), _o = Object.values(c.doc.nodes).filter((Fe) => Fe.id !== oe.nodeId && Fe.kind !== "start" && !hn.has(Fe.id)).sort((Fe, vn) => {
        const ow = Lt(oe.portId) ? Fe.kind === "error" ? 0 : Fe.kind === "finish" ? 1 : 2 : Fe.kind === "finish" ? 0 : Fe.kind === "error" ? 2 : 1, iw = Lt(oe.portId) ? vn.kind === "error" ? 0 : vn.kind === "finish" ? 1 : 2 : vn.kind === "finish" ? 0 : vn.kind === "error" ? 2 : 1;
        return ow - iw;
      }).map((Fe) => ({
        nodeId: Fe.id,
        title: tt(Fe.title, Fe.ref),
        kind: Fe.kind,
        icon: Fe.icon || Uo(Fe.kind, Fe.ref).icon
      })), Os = te.value.filter((Fe) => Fe.kind !== "start" && Fe.kind !== "finish" && Fe.kind !== "error"), Oi = 260, Zy = 260, Jy = he ? oe.rect.right - he.left + 20 : oe.rect.right + 20, Qy = he ? oe.rect.top - he.top - 42 : oe.rect.top - 42, ew = he ? he.width : window.innerWidth, tw = he ? he.height : window.innerHeight;
      let As = Jy, tc = "left";
      As + Oi > ew - 14 && (As = Math.max(12, (he ? oe.rect.left - he.left : oe.rect.left) - Oi - 20), tc = "right");
      const nw = Math.max(12, Math.min(tw - Zy - 14, Qy));
      return {
        nodeId: oe.nodeId,
        portId: oe.portId,
        portLabel: Ke,
        tone: Je,
        connections: pt,
        routeTargets: _o,
        quickSteps: Os,
        left: As,
        top: nw,
        caretSide: tc
      };
    });
    function Kg(oe) {
      T(), c.doc.nodes[oe] && ke("node", oe);
    }
    function Zg(oe) {
      T(), c.doc.edges[oe] && ke("edge", oe);
    }
    function Jg(oe) {
      pn(oe), Zt();
    }
    function Qg(oe) {
      const fe = A.value;
      if (!fe) return;
      const he = c.doc.nodes[fe.nodeId], Ae = he ? Ht(he) : [], Ke = Ae.length > 1 || (Ae[0]?.id ?? "") !== "", Je = fe.portId || (Ke ? Ae[0]?.id : q.value === "LR" ? "out-right" : "out-bottom");
      Mi({
        source: fe.nodeId,
        sourceHandle: Je || null,
        target: oe,
        targetHandle: null
      }), T();
    }
    function em(oe, fe) {
      const he = A.value;
      if (!he) return;
      const Ae = sn(c.doc, q.value), Ke = Ae[he.nodeId] || { x: 120, y: 120 };
      if (fe && c.doc.edges[fe]) {
        const Je = c.doc.edges[fe], pt = Ae[Je.target_id] || { x: Ke.x, y: Ke.y + 160 }, hn = { x: Math.round((Ke.x + pt.x) / 2), y: Math.round((Ke.y + pt.y) / 2) };
        Ni(oe, hn, { edge: fe });
      } else {
        const Je = { x: Ke.x + (Lt(he.portId) ? 280 : 0), y: Ke.y + 140 }, pt = Ni(oe, Je), hn = c.doc.nodes[he.nodeId], _o = hn ? Ht(hn) : [], Os = _o.length > 1 || (_o[0]?.id ?? "") !== "", Oi = he.portId || (Os ? _o[0]?.id : q.value === "LR" ? "out-right" : "out-bottom");
        Mi({
          source: he.nodeId,
          sourceHandle: Oi || null,
          target: pt,
          targetHandle: null
        });
      }
      T();
    }
    function Zt(oe = !1) {
      Hw(c.doc.nodes, te.value);
      const fe = ie.value.active || !!F.value, he = Ov(
        c.doc,
        fe ? ie.value : void 0,
        q.value,
        m.value,
        !!F.value,
        {
          pinnedOutputIds: b.value
        }
      );
      xm(new Set(he.flowEdges.map((Ae) => String(Ae.id)))), Sm(he.flowEdges), x.value = he.flowNodes, $.value = he.flowEdges, u.value++, oe && ze(() => requestAnimationFrame(() => requestAnimationFrame(() => {
        try {
          Qe(Ii());
        } catch {
        }
      })));
    }
    let yo = null, $s = !1, Es = !1, Gn = null, Si = "";
    const Ci = G(!1);
    async function tm() {
      try {
        if (!Gn) {
          const fe = await ap("/api/v1/user/me"), he = vr(fe.user), Ae = String(he.id || he.email || "");
          if (!Ae) throw new Error("Unable to identify the Workflow editor session.");
          Si = `${Ae}:${n.workflowId}`, await qI(Si), Gn = new UI(Ae, n.workflowId, localStorage);
        }
        const oe = await fp(n.workflowId);
        if (c.reset(oe), !Ci.value) {
          const fe = Gn.read(c.doc);
          Gn.write(fe), Ci.value = !0, WI(Si, Yn);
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
          $s = !1, await tm();
        while ($s);
        d.value = !1, yo = null;
      })(), yo);
    }
    async function nm() {
      try {
        const fe = (await Vl()).find((he) => he.id === n.workflowId);
        if (!fe) return;
        fe.title && (o.value = fe.title), (fe.breadcrumb || fe.parent_name) && (r.value = fe.breadcrumb || fe.parent_name || ""), s.value = fe.has_draft_changes === !0;
      } catch {
      }
    }
    je(() => {
      nm();
    });
    const Yn = FI({
      checkpoint: (oe) => {
        if (!Gn) throw new Error("Workflow edits are not ready to save.");
        Gn.write(oe);
      },
      engine: c,
      request: async (oe) => {
        const fe = await dp(n.workflowId, oe);
        return f.value = "", fe;
      },
      rebuild: Zt,
      recover: async (oe) => {
        const fe = qe(oe, "Couldn’t save the change.");
        await xs(), f.value = fe;
      }
    });
    jI(Yn, () => Si);
    async function Du(oe) {
      await Yn.flush() && oe();
    }
    async function Xn(oe, fe = !1) {
      if (F.value)
        return f.value = "Exit run view to edit this Workflow.", !1;
      if (!oe.length) return !1;
      if (!Ci.value)
        return f.value = "Wait for Workflow edits to finish loading.", !1;
      try {
        return await Yn(oe, fe);
      } catch (he) {
        return f.value = qe(he, "Couldn’t preserve the pending change."), !1;
      }
    }
    async function Pu(oe) {
      if (!F.value && !(oe === "undo" && !c.doc.canUndo) && !(oe === "redo" && !c.doc.canRedo))
        try {
          if (!await Yn.flush()) return;
          c.applyResponse(await (oe === "undo" ? Uw : qw)(n.workflowId)), Zt(), await xs();
        } catch (fe) {
          f.value = qe(fe, oe === "undo" ? "Nothing to undo." : "Nothing to redo.");
        }
    }
    let Lu = async () => !1;
    const { canvasEl: wo, placeItem: Ni, placeNote: Bu, placeFrame: Vu, onDrop: om, onDragOver: im } = pT({
      engine: c,
      layoutDir: q,
      apply: Xn,
      select: ke,
      catalog: te,
      getViewport: bs,
      screenToFlowCoordinate: Ou
    }), { onNodeDragStop: rm, runAutoLayout: sm, toggleDir: am, fit: Fu } = BT({
      engine: c,
      layoutDir: q,
      viewingRun: F,
      canvasEl: wo,
      apply: Xn,
      prepareCanvasAction: () => Lu(),
      fitView: Qe,
      canvasFitOptions: Ii
    });
    let bo = null;
    function lm(oe) {
      T(), Jt();
      const fe = oe.nodes?.length ? oe.nodes : oe.node ? [oe.node] : [], he = new Set(fe.map((Ae) => String(Ae.id)));
      bo = vf(c.doc, q.value, he);
    }
    function um(oe) {
      const fe = oe.node;
      if (!fe) return;
      T();
      const he = String(fe.id), Ae = c.doc.nodes[he], Ke = Ae ? tt(Ae.title, Ae.ref) : he, Je = Math.round(fe.position.x), pt = Math.round(fe.position.y);
      D.value = `Dragging “${Ke}” · x: ${Je}, y: ${pt}`, bo || (bo = vf(c.doc, q.value, /* @__PURE__ */ new Set([he])));
      const hn = Ae ? Yt(Ae) : { width: 268, height: 96 };
      L.value = bT(he, fe.position, hn, bs(), bo);
    }
    function cm(oe) {
      bo = null, D.value = "", L.value = { x: null, y: null }, rm(oe);
    }
    function Ii(oe = 250) {
      const fe = wo.value?.getBoundingClientRect().width || 0, he = typeof document > "u" ? 1 : Number.parseFloat(getComputedStyle(document.documentElement).zoom || "1") || 1;
      return Vv(oe, fe > 0 && fe <= 640 ? 0.04 : 0.14, he);
    }
    const {
      connectStatus: dm,
      connectMessage: fm,
      connectXY: pm,
      connectLineStyle: hm,
      isValidConnection: vm,
      onConnect: Mi,
      onEdgeUpdate: gm,
      onConnectEnd: mm,
      onCanvasMouseMove: ym,
      pendingEdge: zu,
      autoMapped: wm,
      intentRev: bm,
      dismissPending: Hu,
      acceptPending: km,
      openPendingMapper: _m,
      dismissAutoMapped: $m,
      openAutoMapped: Em,
      clearIntentOverlays: Ss,
      pruneIntent: xm,
      decorateEdges: Sm
    } = sT({
      engine: c,
      apply: Xn,
      select: ke,
      layoutDir: q,
      viewingRun: F
    }), {
      connectionsOpen: Cm,
      connectionSources: Nm,
      connectionTargets: Im,
      connectionEdges: Mm,
      connectionTargetHandle: Tm,
      openConnections: Om,
      closeConnections: Am,
      createConnection: Rm
    } = FT({
      engine: c,
      revision: u,
      layoutDir: q,
      clearIntentOverlays: Ss,
      rememberOverlayInvoker: g,
      restoreOverlayFocusFallback: E,
      onConnect: Mi
    }), {
      pendingOverlaySize: Dm,
      pendingAnchor: Pm,
      autoMapAnchored: Lm,
      connectHintPosition: Bm,
      measurePending: Vm,
      measureAuto: Fm
    } = KT({
      engine: c,
      flowNodes: x,
      canvasEl: wo,
      findNode: $g,
      getViewport: bs,
      revision: u,
      viewportRevision: _s,
      intentRevision: bm,
      pendingEdge: zu,
      autoMapped: wm,
      connectXY: pm,
      rebuild: Zt
    }), {
      latestRun: ko,
      runsOpen: Cs,
      runRows: zm,
      runsLoading: Hm,
      runsError: Um,
      simOpen: Ns,
      simBusy: qm,
      simInput: Wm,
      simInputKey: jm,
      simError: Gm,
      simInputValid: Ym,
      startInputSchema: Xm,
      startHasFields: Km,
      canRunSimulate: Zm,
      stopRun: Jm,
      seedLatestRun: Qm,
      toggleRuns: ey,
      viewRun: Uu,
      openSim: ty,
      closeSim: ny,
      rerunSameInput: oy,
      onSimInput: iy,
      onSimValid: ry,
      runSimulate: sy
    } = wT({
      engine: c,
      workflowId: n.workflowId,
      rev: u,
      runState: ie,
      viewingRun: F,
      viewingNodeHeaders: ae,
      rebuild: Zt,
      clearSelection: Oe,
      error: f,
      panelOpen: ye,
      historyOpen: be
    });
    je(() => {
      Qm();
    });
    const Kn = G({}), Ti = /* @__PURE__ */ new Map();
    Ne(() => [n.workflowId, ko.value?.run_id], () => {
      Kn.value = {}, Ti.clear();
    }), Ne(() => [K.value?.id, ko.value?.run_id, !!F.value], async ([oe, fe, he]) => {
      if (!oe || !fe || he) return;
      const Ae = `${fe}:${oe}`;
      if (Ae in Kn.value) return;
      const Ke = (Ti.get(Ae) || 0) + 1;
      Ti.set(Ae, Ke);
      try {
        const Je = await Wl(n.workflowId, fe, oe);
        if (Ti.get(Ae) !== Ke || ko.value?.run_id !== fe) return;
        const pt = hp(Je);
        Kn.value = {
          ...Kn.value,
          [Ae]: { input: pt.input ?? void 0, output: pt.output ?? void 0 }
        };
      } catch {
      }
    }, { immediate: !0 });
    const ay = W(() => {
      const oe = K.value, fe = ko.value?.run_id;
      if (!(!oe || !fe))
        return Kn.value[`${fe}:${oe.id}`]?.input;
    }), ly = W(() => {
      const oe = K.value, fe = ko.value;
      if (!oe || !fe) return;
      const he = Kn.value[`${fe.run_id}:${oe.id}`]?.output;
      return he !== void 0 ? he : oe.kind === "finish" ? fe.output : void 0;
    }), uy = W(() => K.value ? ie.value.answerRoute?.[K.value.id] : void 0);
    function cy(oe) {
      c.doc.nodes[oe] && (ke("node", oe), ze(() => {
        try {
          Qe({ nodes: [oe], padding: 0.4, duration: 220, maxZoom: 1.2 });
        } catch {
        }
      }));
    }
    const Is = G(null);
    let Ms = 0;
    function qu(oe) {
      if (oe)
        return c.doc.nodes[oe] ? { nodeIds: [oe], noteIds: [] } : c.doc.notes[oe] ? { nodeIds: [], noteIds: [oe] } : { nodeIds: [], noteIds: [] };
      const fe = ks.value.filter((Je) => Je.type !== "wfContainer").map((Je) => String(Je.id)), he = fe.length ? fe : [O.value, z.value].filter((Je) => !!Je), Ae = he.filter((Je) => Je in c.doc.nodes), Ke = he.filter((Je) => Je in c.doc.notes);
      return { nodeIds: Ae, noteIds: Ke };
    }
    function Wu(oe) {
      if (F.value) return;
      const { nodeIds: fe, noteIds: he } = qu(oe), Ae = Pv(c.doc, q.value, fe, he);
      Ae && (Is.value = Ae, Ms = 0);
    }
    async function dy() {
      F.value || !Is.value || (Ms += 1, await gf(
        Lv(Is.value, Ms),
        Xn,
        ke,
        (oe) => {
          f.value = qe(oe, "Couldn’t paste the selection.");
        }
      ));
    }
    async function ju(oe) {
      if (F.value) return;
      const { nodeIds: fe, noteIds: he } = qu(oe), Ae = $T(c.doc, q.value, fe, he);
      Ae && await gf(
        Ae,
        Xn,
        ke,
        (Ke) => {
          f.value = qe(Ke, "Couldn’t duplicate the selection.");
        }
      );
    }
    function fy() {
      const oe = Eg.value.filter((fe) => fe.selectable !== !1);
      oe.length && xg(oe);
    }
    const {
      openShare: py,
      toggleHistory: hy,
      closeHistory: vy,
      openAddTrigger: gy,
      closeAddTrigger: my,
      openSim: Gu,
      closeRunDialog: yy,
      toggleRuns: wy,
      closeRuns: by
    } = LT({
      workflowId: n.workflowId,
      shareOpen: U,
      shareHost: H,
      historyOpen: be,
      addTriggerOpen: xe,
      runsOpen: Cs,
      simOpen: Ns,
      publishedVersion: Nn,
      error: f,
      clearIntentOverlays: Ss,
      rememberOverlayInvoker: g,
      restoreOverlayFocusFallback: E,
      openRunDialog: ty,
      closeSim: ny,
      toggleRunsPanel: ey
    }), Ts = G(!1);
    function ky(oe = null) {
      !Nn.value || F.value || (Ss(), g(oe), Ts.value = !0, be.value = !1, Cs.value = !1, Ns.value = !1, xe.value = !1);
    }
    function _y() {
      Ts.value = !1, E();
    }
    let Yu = () => !1;
    const { rootEl: In, spacePanning: $y, onKeyDown: Ey, focusPaletteSearch: xy } = yT({
      deleteSelection: hs,
      runHistory: Pu,
      paletteOpen: Te,
      hasSelection: Ie,
      clearSelection: Oe,
      dismissOpenMenu: () => Yu(),
      copySelection: () => Wu(),
      pasteSelection: () => {
        dy();
      },
      duplicateSelection: () => {
        ju();
      },
      selectAll: fy,
      runWorkflow: () => {
        F.value || Gu();
      },
      fit: () => Fu(),
      zoomSelection: () => {
        const oe = ks.value.map((fe) => fe.id);
        oe.length && Qe({ nodes: oe, padding: 0.4, duration: 200, maxZoom: 1.2 });
      }
    }), {
      paneMenu: Xu,
      nodeMenu: Mn,
      paneMenuEl: Sy,
      nodeMenuEl: Cy,
      onPaneContextMenu: Ny,
      onNodeContextMenu: Iy,
      closePaneMenu: Ku,
      closeNodeMenu: Jt,
      onMenuKeyDown: My,
      menuAddStep: Ty,
      menuAddNote: Oy,
      menuAddFrame: Ay,
      dropPicker: Zu,
      openEdgeInsertPicker: Ry,
      onConnectStart: Dy,
      onConnect: Py,
      onConnectEnd: Ly,
      closeDropPicker: Ju,
      dropPickerPick: By
    } = WT({
      viewingRun: F,
      catalog: te,
      paletteOpen: Te,
      screenToFlowCoordinate: Ou,
      placeItem: Ni,
      placeNote: Bu,
      placeFrame: Vu,
      focusPaletteSearch: xy,
      onConnect: Mi,
      settleConnectHint: mm,
      onSelectNode: (oe) => {
        c.doc.nodes[oe] && ke("node", oe);
      }
    });
    Yu = () => Mn.value ? (Jt(), !0) : Xu.value ? (Ku(), !0) : Zu.value ? (Ju(), !0) : !1, Rt = Ry;
    const Vy = W(() => (u.value, Mn.value && c.doc.nodes[Mn.value.nodeId] || null)), Fy = W(() => {
      const oe = Vy.value;
      return !oe || pi(oe.kind) || oe.pinned === !0 || !!oe.boundary;
    });
    function zy() {
      const oe = Mn.value?.nodeId;
      Jt(), oe && Wu(oe);
    }
    function Hy() {
      const oe = Mn.value?.nodeId;
      Jt(), oe && ju(oe);
    }
    function Uy() {
      const oe = Mn.value?.nodeId;
      Jt(), oe && Sn(oe);
    }
    const Qu = ET({
      rootEl: In,
      panelOpen: ye,
      paletteOpen: Te,
      hasSelection: Ie,
      viewingRun: F,
      reframe: () => {
        try {
          Qe(Ii(180));
        } catch {
        }
      }
    }), { narrow: qy, inspectorVisible: Wy, togglePalette: jy, openInspector: Gy, closeInspector: Yy } = Qu;
    Lu = Qu.prepareCanvasAction;
    function Xy(oe) {
      const fe = te.value.find((he) => !he.ref && String(he.kind) === oe);
      Hu(), Te.value = !0, ne.value = fe ? `Suggested step: ${fe.title}. Choose it from the palette.` : "Choose the suggested step from the palette.";
    }
    let ec = "";
    Ne(d, async (oe) => {
      const fe = n.runId || "";
      if (!(oe || !fe || fe === ec || f.value)) {
        ec = fe;
        try {
          const { run: he } = await er(n.workflowId, fe);
          Uu(he);
        } catch (he) {
          f.value = qe(he, "Couldn’t load this run.");
        }
      }
    }), uO({
      workflowId: n.workflowId,
      engine: c,
      catalog: te,
      catalogErrors: ee,
      catalogLoading: ue,
      load: xs,
      loadPublishedState: ys,
      rebuild: Zt
    });
    const Ky = rp({
      rootEl: In,
      canvasEl: wo,
      shareHost: H,
      workflowTitle: a,
      workflowFolder: l,
      hasDraftChanges: s,
      runState: ie,
      viewingRun: F,
      onKeyDown: Ey,
      paletteOpen: Te,
      countLabel: Fg,
      canUndo: zg,
      canRedo: Hg,
      layoutDir: q,
      runsOpen: Cs,
      simBusy: qm,
      publishedVersion: Nn,
      exportBusy: Ei,
      historyOpen: be,
      publishBusy: Cn,
      publishedRunOpen: Ts,
      openPublishedRun: ky,
      closePublishedRun: _y,
      togglePalette: jy,
      runHistory: Pu,
      fit: Fu,
      runAutoLayout: sm,
      toggleDir: am,
      openConnections: Om,
      toggleRuns: wy,
      openAddTrigger: gy,
      openShare: py,
      openSim: Gu,
      exportDefinition: xi,
      toggleHistory: hy,
      doPublish: ge,
      connectionsOpen: Cm,
      connectionSources: Nm,
      connectionTargets: Im,
      connectionEdges: Mm,
      connectionTargetHandle: Tm,
      removeEdge: pn,
      closeConnections: Am,
      createConnection: Rm,
      runRows: zm,
      runsLoading: Hm,
      runsError: Um,
      viewRun: Uu,
      closeRuns: by,
      simOpen: Ns,
      startInputSchema: Xm,
      simInput: Wm,
      simInputKey: jm,
      startHasFields: Km,
      simInputValid: Ym,
      simError: Gm,
      canRunSimulate: Zm,
      closeRunDialog: yy,
      runSimulate: sy,
      onSimInput: iy,
      onSimValid: ry,
      definitionEditSeq: ws,
      closeHistory: vy,
      addTriggerOpen: xe,
      closeAddTrigger: my,
      shareOpen: U,
      dropPicker: Zu,
      catalog: te,
      dropPickerPick: By,
      closeDropPicker: Ju,
      paneMenu: Xu,
      paneMenuEl: Sy,
      closePaneMenu: Ku,
      onMenuKeyDown: My,
      menuAddStep: Ty,
      menuAddNote: Oy,
      menuAddFrame: Ay,
      nodeMenu: Mn,
      nodeMenuEl: Cy,
      nodeMenuLocked: Fy,
      closeNodeMenu: Jt,
      nodeMenuCopy: zy,
      nodeMenuDuplicate: Hy,
      nodeMenuDelete: Uy,
      stopRun: Jm,
      spacePanning: $y,
      error: f,
      errorView: Bg,
      catalogLoading: ue,
      catalogErrors: ee,
      placeItem: Ni,
      placeNote: Bu,
      placeFrame: Vu,
      onDrop: om,
      onDragOver: im,
      onCanvasMouseMove: ym,
      flowId: Ze,
      flowNodes: x,
      flowEdges: $,
      nodeTypes: re,
      edgeTypes: ve,
      connectLineStyle: hm,
      isValidConnection: vm,
      onNodeClick: vs,
      onEdgeClick: _i,
      onPaneClick: $i,
      onPaneContextMenu: Ny,
      onNodeContextMenu: Iy,
      onConnectStart: Dy,
      onConnect: Py,
      onEdgeUpdate: gm,
      onConnectEnd: Ly,
      onNodeDragStart: lm,
      onNodeDrag: um,
      onNodeDragStop: cm,
      onEdgeMouseEnter: N,
      onEdgeMouseLeave: S,
      onViewportMove: Sg,
      isEmpty: Ug,
      failedNode: Dg,
      failedNodeTitle: Pg,
      failedReason: Lg,
      openFailedDetails: Vg,
      connectStatus: dm,
      connectHintPosition: Bm,
      connectMessage: fm,
      autoMapAnchored: Lm,
      measureAuto: Fm,
      openAutoMapped: Em,
      dismissAutoMapped: $m,
      pendingEdge: zu,
      pendingAnchor: Pm,
      availableSteps: Z,
      pendingOverlaySize: Dm,
      measurePending: Vm,
      acceptPending: km,
      showSuggestedNode: Xy,
      openPendingMapper: _m,
      dismissPending: Hu,
      loading: d,
      documentReady: Ci,
      panelOpen: ye,
      hasSelection: Ie,
      openInspector: Gy,
      narrowEditor: qy,
      inspectorVisible: Wy,
      closeInspector: Yy,
      selectedNode: K,
      selectedRunStatus: Rg,
      selectedRunAnswerRoute: uy,
      viewingNodeHeaders: ae,
      clearSelection: Oe,
      rerunSameInput: oy,
      focusNode: cy,
      selectedEdge: pe,
      selectedNote: $e,
      selectedEdgeUpstream: Ng,
      selectedEdgeDownstream: Ig,
      selectedEdgeSourceTitle: Mg,
      selectedEdgeTargetTitle: Tg,
      selectedNodeUpstream: Og,
      selectedCombineConflict: Ag,
      updateNode: ft,
      removeSelectedNode: dn,
      updateEdge: go,
      removeSelectedEdge: fn,
      updateNote: jn,
      removeSelectedNote: mo,
      selectedNodeOutEdges: qg,
      selectedNodeHasPinnedOutput: Wg,
      selectedNodePinnedOutput: jg,
      selectedNodeUpstreamTitle: Gg,
      selectedNodeUpstreamPinnedOutput: Yg,
      selectedNodeLatestInput: ay,
      selectedNodeLatestOutput: ly,
      togglePinOutput: P,
      select: ke,
      portPopoverModel: Xg,
      closePortPopover: T,
      portJumpToNode: Kg,
      portEditEdge: Zg,
      portDisconnectEdge: Jg,
      portConnectExisting: Qg,
      portInsertStep: em,
      dragHudText: D,
      dragGuideScreen: L
    });
    return (oe, fe) => (w(), ce(wV, {
      "workflow-id": n.workflowId,
      model: p(Ky),
      onBack: fe[0] || (fe[0] = (he) => Du(() => i("back"))),
      onOpenWorkflow: fe[1] || (fe[1] = (he) => Du(() => i("open-workflow", he)))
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
    const t = e, n = { wfNode: ht(Vh), wfNote: ht(ov), wfFrame: ht(iv), wfContainer: ht(rv) }, i = { "mapping-completeness": ht(sv) }, o = `wf-preview-${t.workflowId}`, { fitView: r, onNodesInitialized: s } = Ue(o);
    s(() => {
      r(Vv(0));
    });
    const a = vt([]), l = vt([]), c = G(!0), u = G("");
    async function d() {
      c.value = !0, u.value = "";
      try {
        const f = hv(await fp(t.workflowId)), h = Ov(f);
        a.value = h.flowNodes, l.value = h.flowEdges;
      } catch (f) {
        u.value = f instanceof Error ? f.message : "The workflow could not load.";
      } finally {
        c.value = !1;
      }
    }
    return Ne(() => t.workflowId, d, { immediate: !0 }), (f, h) => (w(), C("div", kV, [
      c.value ? (w(), C("div", _V, [
        B(p(se), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        h[0] || (h[0] = me(" Loading workflow…", -1))
      ])) : u.value ? (w(), C("div", $V, j(u.value), 1)) : (w(), ce(p(Rh), {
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
        default: le(() => [
          B(p(qv), {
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
    const t = Jf(), n = rw(), i = G(null), o = G("");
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
    const h = G(null), y = W(() => t.value?.mode === "preview");
    return (k, g) => (w(), C("div", {
      ref_key: "rootEl",
      ref: h,
      class: "wf"
    }, [
      y.value && l.value ? (w(), ce(EV, {
        key: 0,
        "workflow-id": l.value
      }, null, 8, ["workflow-id"])) : l.value ? (w(), ce(bV, {
        key: 1,
        "workflow-id": l.value,
        "workflow-title": o.value,
        "run-id": c.value,
        onBack: d,
        onOpenWorkflow: u,
        onPublished: f
      }, null, 8, ["workflow-id", "workflow-title", "run-id"])) : (w(), ce(Ok, {
        key: 2,
        onOpen: g[0] || (g[0] = (E, x) => u(E, x))
      }))
    ], 512));
  }
}), SV = {
  install(e) {
    e.use(aw), e.use(lw);
  }
}, fF = {
  rootComponent: xV,
  plugins: [sw, SV]
};
export {
  fF as mountConfig
};
