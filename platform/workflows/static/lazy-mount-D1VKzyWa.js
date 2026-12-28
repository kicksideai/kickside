import { u as Gf, b as Yf, a as ew, P as tw } from "./wc-runtime-BGqR6wyP.js";
import nw from "primevue/confirmationservice";
import ow from "primevue/toastservice";
import { watch as Ne, onBeforeUnmount as rt, defineComponent as Ce, ref as G, nextTick as Ue, openBlock as b, createElementBlock as C, normalizeStyle as Ge, renderSlot as Ye, createCommentVNode as Y, computed as W, onMounted as je, onUpdated as iw, createElementVNode as v, createVNode as B, unref as f, normalizeClass as _e, toDisplayString as j, withCtx as le, withModifiers as Re, Fragment as de, renderList as Me, createTextVNode as me, withKeys as nt, createBlock as ue, withDirectives as Bt, createPropsRestProxy as rw, toRef as Pe, getCurrentScope as Xf, inject as Tt, effectScope as Kf, provide as sn, getCurrentInstance as Wn, useAttrs as Rl, mergeProps as zo, Teleport as sw, useSlots as Zf, onUnmounted as aw, reactive as Dl, onScopeDispose as Ji, resolveDynamicComponent as kn, onBeforeMount as lw, shallowRef as vt, isMemoSame as uw, toValue as Le, isRef as Pl, toRefs as cw, customRef as dw, resolveComponent as Jf, h as qe, markRaw as ht, readonly as fw, watchEffect as Qf, normalizeProps as pw, vShow as Io, vModelText as fr, proxyRefs as ep, createStaticVNode as hw } from "vue";
import { on as pr, api as ho, loadByTagName as jr, host as tp } from "@wippy-fe/proxy";
import { v as vw, l as gw } from "./cutTitle-6veEhyuz.js";
import ct from "primevue/inputtext";
import we from "primevue/button";
import Xe from "primevue/message";
import Qu from "primevue/skeleton";
import Ht from "primevue/dialog";
import { Icon as re } from "@iconify/vue";
import { p as mw, a as hr, s as yw, g as np, h as We, i as Ho, b as op, c as Pt, F as Ut, o as Gr, d as ip, k as Uo, e as pi, f as rp, K as dt, r as ww, C as bw, j as As, l as kw, m as ec, n as _w, B as $w } from "./node-policy-DPNYAcJ6.js";
import { n as Fn, s as Ll, a as Ew, u as xw, c as Sw, d as Cw, l as Bl, b as Nw, e as tc, f as sp, g as Iw, h as nc, i as oc, t as Mw, j as Vl, k as Yr, m as Fl, o as Tw, p as ic, _ as Ow, q as Aw, r as Rw, v as Dw, w as Pw, x as Lw, y as Bw, z as Vw, A as ap } from "./WorkflowSearchList.vue_vue_type_script_setup_true_lang-B7rBlzlL.js";
import { r as jt, a as vr, b as so, c as zl, f as Hl, i as Fw, s as zw, d as Hw, e as Rs, g as lp, p as rc, n as Uw, h as Po, j as qo, k as gr, l as up, m as qw, o as Ww, q as cp, t as jw, u as sc } from "./http-error-RTtxMlmS.js";
import dp from "primevue/iconfield";
import fp from "primevue/inputicon";
import Ft from "primevue/select";
import mr from "primevue/selectbutton";
import xt from "primevue/progressspinner";
import $t from "primevue/tag";
import Gw from "primevue/fileupload";
import Ul from "primevue/textarea";
import { useConfirm as pp } from "primevue/useconfirm";
import { useToast as Yw } from "primevue/usetoast";
import { g as Qi, s as Xw, l as Za, a as Kw, _ as $o, b as ql, e as Zw, c as ac } from "./RunPayload.vue_vue_type_script_setup_true_lang-D3bAYnMW.js";
import { p as Jw, P as Qw, l as hp, g as vp, a as eb, r as tb } from "./versions-CVLFf3ig.js";
import gp from "primevue/confirmdialog";
import nb from "primevue/drawer";
import ob from "primevue/toast";
import lc from "primevue/tab";
import ib from "primevue/tablist";
import rb from "primevue/tabs";
import { _ as er } from "./WcMount.vue_vue_type_script_setup_true_lang-CNWT59Oh.js";
import { e as sb } from "./errMsg-CxKGcp1F.js";
import { _ as Wl, h as Qn, A as uc } from "./SchemaEditor.vue_vue_type_script_setup_true_lang-2jO9Rnx0.js";
import Wo from "primevue/inputnumber";
import ab from "primevue/panel";
import lb from "primevue/buttongroup";
function Eo(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function ub(e, t) {
  return e;
}
function cb(e, t, n) {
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
      meta: ub(Eo(r.meta) ? r.meta : {}),
      deleted: Array.isArray(r.deleted) ? r.deleted.map(String) : []
    };
  }
  return null;
}
function db(e, t) {
  const n = cb(e, t);
  return n && n.event !== "component.meta.changed" ? n : null;
}
function fb(e, t, n, i) {
  const o = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Map();
  function s(c, u) {
    const d = e.value.find((E) => t(E) === c), p = r.get(c), h = u?.job_id || p?.state.deletion_job_id || d?.deletion_job_id, y = p ? p.state.deletion_job_id : d?.deleting_at ? d.deletion_job_id : void 0;
    if ((p || d?.deleting_at) && h === y || h && p?.superseded.has(h)) return;
    const k = {
      deleting_at: p?.state.deleting_at || d?.deleting_at || (/* @__PURE__ */ new Date()).toISOString(),
      deletion_job_id: h
    }, g = new Set(p?.superseded);
    for (const E of [p?.state.deletion_job_id, d?.deletion_job_id])
      E && E !== h && g.add(E);
    r.set(c, { state: k, superseded: g }), d && (Object.assign(d, k), d.deletion_job = void 0);
  }
  const a = Ne(() => e.value, (c, u = []) => {
    const d = c.filter((p) => !o.has(t(p)));
    for (const p of u)
      o.has(t(p)) || d.some((h) => t(h) === t(p)) || p.deleting_at && i?.(t(p));
    if (d.length !== c.length) {
      e.value = d;
      return;
    }
    for (const p of c) {
      p.deleting_at && p.deletion_job === void 0 && !u.includes(p) && (p.deletion_job = null);
      const h = r.get(t(p));
      if (h) {
        const k = p.deletion_job_id;
        p.deleting_at && k && k !== h.state.deletion_job_id && !h.superseded.has(k) && (h.state.deletion_job_id && h.superseded.add(h.state.deletion_job_id), h.state.deletion_job_id = k), k !== h.state.deletion_job_id && (p.deletion_job = void 0), Object.assign(p, h.state);
      }
      const y = u.find((k) => t(k) === t(p));
      p.deletion_job === void 0 && y?.deletion_job_id === p.deletion_job_id && (p.deletion_job = y?.deletion_job);
    }
  }, { immediate: !0 }), l = pr("@message", (c) => {
    const u = db(c);
    if (!u) return;
    const d = e.value.find((p) => t(p) === u.component_id);
    u.event === "component.deleted" ? (d && !o.has(u.component_id) && i?.(u.component_id), o.add(u.component_id), r.delete(u.component_id), e.value = e.value.filter((p) => t(p) !== u.component_id)) : d && s(u.component_id, { job_id: u.deletion_job_id });
  });
  return rt(() => {
    a(), typeof l == "function" && l();
  }), { acceptDeletion: s };
}
async function jl(e, t) {
  const n = Fn(t), i = await mw(`/api/v1/workflows/${encodeURIComponent(e)}/labels`, { labels: n }), o = hr(i.state), r = Array.isArray(o.labels) ? o.labels : Array.isArray(i.labels) ? i.labels : n;
  return Fn(r);
}
function cc(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function pb(e) {
  const t = cc(e), n = cc(t.document);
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
  const t = await np(`/api/v1/workflows/${encodeURIComponent(e)}/export`);
  return pb(t.flow);
}
async function hb(e) {
  let t;
  try {
    t = (await ho.post("/api/v1/workflows/import", { flow: e, bindings: {} })).data;
  } catch (r) {
    const s = yw(r);
    throw s ? new Error(s) : r;
  }
  const n = hr(t);
  if (n.success === !1) throw new Error(String(n.error || "import failed"));
  const i = hr(n.flow), o = String(i.flow_id || "");
  if (!o) throw new Error("the server did not return a flow id");
  return { flowId: o, title: String(i.title || "Imported Workflow") };
}
function Ai(e) {
  return e instanceof HTMLElement && e.isConnected && e.getClientRects().length > 0 && !e.closest(
    '[hidden], [inert], [aria-hidden="true"], [role="dialog"], [role="menu"], [role="menuitem"]'
  );
}
async function mp({
  root: e,
  target: t,
  fallback: n,
  isCurrent: i,
  delayMs: o = 500
}) {
  return await new Promise((r) => window.setTimeout(r, o)), i() ? (Ai(e?.activeElement ?? null) || (t && Ai(t) && t.focus(), !Ai(e?.activeElement ?? null) && n && Ai(n) && n.focus()), !0) : !1;
}
const vb = "__ungrouped__", gb = {
  ok: "tabler:circle-check",
  error: "tabler:alert-triangle",
  pending: "tabler:loader-2"
};
function mb(e, t) {
  const n = [];
  return e > 0 && n.push(`${e} step${e === 1 ? "" : "s"}`), t > 0 && n.push(`${t} run${t === 1 ? "" : "s"}`), n.join(" · ");
}
function yb(e) {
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
function wb(e) {
  const t = (e.breadcrumb || e.parent_name || "").trim();
  return t ? { present: !0, label: t, title: `In ${t}` } : { present: !1, label: "", title: "" };
}
function bb(e, t) {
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
function kb(e, t = Date.now()) {
  const n = e.last_run;
  if (!n || !n.status)
    return { present: !1, tone: "pending", icon: "tabler:minus", label: "No runs", duration: "", status: "", cause: "", title: "No runs yet" };
  const i = vr(n.status), o = n.started_at || n.finished_at || null, r = jt(o, t), s = so(n.status), a = zl(n), l = bb(n.started_at, n.finished_at);
  return {
    present: !0,
    tone: i,
    icon: gb[i],
    label: o ? r : s,
    duration: l,
    status: n.status,
    cause: a,
    title: [s, o ? r : "", l, a].filter(Boolean).join(" · ")
  };
}
function _b(e, t = Date.now()) {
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
    location: wb(e),
    subline: mb(n, i),
    status: yb(e),
    lastRun: kb(e, t),
    updated: e.updated_at ? jt(e.updated_at, t) : "No edits"
  };
}
function $b(e, t = Date.now()) {
  return e.map((n) => _b(n, t));
}
function Eb(e, t, n) {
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
    key: `folder:${vb}`,
    folderId: null,
    header: "Uncategorized",
    color: "slate",
    empty: !0,
    editable: !1,
    rows: r
  }), i;
}
function xb(e) {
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
const Ja = "", Sb = "No label";
function Cb(e) {
  const t = [];
  for (const n of e)
    for (const i of n.labels)
      t.some((o) => Ll(o, i)) || t.push(i);
  return t.sort((n, i) => n.localeCompare(i, void 0, { sensitivity: "base" }));
}
function yp(e, t) {
  const n = t.trim();
  return !n || e.some((i) => Ll(i, n)) ? e : [...e, n];
}
function wp(e, t) {
  const n = t.trim();
  return n ? e.filter((i) => !Ll(i, n)) : e;
}
function Nb(e) {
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
  return n.length && i.push({ key: Ja, header: Sb, rows: n }), i;
}
class Ib {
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
const ze = {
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
}, bp = {
  [ze.NODE_ADD]: Be.NODE_ADDED,
  [ze.NODE_UPDATE]: Be.NODE_UPDATED,
  [ze.NODE_REMOVE]: Be.NODE_REMOVED,
  [ze.EDGE_ADD]: Be.EDGE_ADDED,
  [ze.EDGE_UPDATE]: Be.EDGE_UPDATED,
  [ze.EDGE_REMOVE]: Be.EDGE_REMOVED,
  [ze.NOTE_ADD]: Be.NOTE_ADDED,
  [ze.NOTE_UPDATE]: Be.NOTE_UPDATED,
  [ze.NOTE_REMOVE]: Be.NOTE_REMOVED,
  [ze.LAYOUT_SET_POSITION]: Be.LAYOUT_POSITION_SET,
  [ze.LAYOUT_CLEAR_POSITION]: Be.LAYOUT_POSITION_CLEARED,
  [ze.LAYOUT_SET_VIEWPORT]: Be.LAYOUT_VIEWPORT_SET,
  [ze.LAYOUT_SET_DIRECTION]: Be.LAYOUT_DIRECTION_SET,
  [ze.PARAM_SET]: Be.PARAM_SET,
  [ze.LABELS_SET]: Be.LABELS_SET
}, Xr = ["retry_policy", "start_to_close_timeout", "schedule_to_close_timeout"];
function gt() {
  const e = globalThis.crypto;
  return e && typeof e.randomUUID == "function" ? e.randomUUID() : `id-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}
function jo(e) {
  const t = { id: e.id || gt(), kind: e.kind, title: e.title };
  e.ref && (t.ref = e.ref), e.config && (t.config = e.config);
  for (const n of Xr) e[n] !== void 0 && (t[n] = e[n]);
  return { type: ze.NODE_ADD, body: t };
}
function kp(e, t) {
  return { type: ze.NODE_UPDATE, body: { id: e, ...t } };
}
function dc(e) {
  return { type: ze.NODE_REMOVE, body: { id: e } };
}
function Go(e) {
  const t = { id: e.id || gt(), source_id: e.source_id, target_id: e.target_id };
  return e.source_port && (t.source_port = e.source_port), e.target_port && (t.target_port = e.target_port), e.transform && (t.transform = e.transform), { type: ze.EDGE_ADD, body: t };
}
function yr(e, t) {
  return { type: ze.EDGE_UPDATE, body: { id: e, ...t } };
}
function Yo(e) {
  return { type: ze.EDGE_REMOVE, body: { id: e } };
}
function Qa(e) {
  const t = { id: e.id || gt(), body: e.text };
  return e.kind && (t.kind = e.kind), e.width && (t.width = e.width), e.height && (t.height = e.height), e.color && (t.color = e.color), { type: ze.NOTE_ADD, body: t };
}
function Mb(e, t) {
  const n = { id: e };
  return t.text !== void 0 && (n.body = t.text), t.kind !== void 0 && (n.kind = t.kind), t.width !== void 0 && (n.width = t.width), t.height !== void 0 && (n.height = t.height), t.color !== void 0 && (n.color = t.color), { type: ze.NOTE_UPDATE, body: n };
}
function fc(e) {
  return { type: ze.NOTE_REMOVE, body: { id: e } };
}
function _t(e, t, n, i, o) {
  const r = { node_id: e, x: Math.round(t), y: Math.round(n) };
  return Number.isFinite(i) && i && (r.width = Math.round(i)), Number.isFinite(o) && o && (r.height = Math.round(o)), { type: ze.LAYOUT_SET_POSITION, body: r };
}
function Tb(e) {
  return { type: ze.LAYOUT_SET_DIRECTION, body: { direction: e } };
}
const pc = { type: "object", properties: {} };
function Ob() {
  const e = gt(), t = gt();
  return [
    jo({ id: e, kind: "start", title: "Start", config: { input_schema: pc } }),
    _t(e, 240, 80),
    jo({ id: t, kind: "finish", title: "Finish", config: { output_schema: pc } }),
    _t(t, 240, 340)
  ];
}
const Ab = 2e3;
function hc(e) {
  const t = e.margin ?? 8, n = e.gap ?? 4, i = Math.max(0, e.viewportWidth), o = Math.max(0, e.viewportHeight), r = Math.max(0, i - t * 2), s = Math.min(Math.max(0, e.requestedWidth), r), a = e.align === "right" ? e.anchor.right - s : e.anchor.left, l = Math.max(t, Math.min(a, i - t - s)), c = Math.max(0, o - e.anchor.bottom - n - t), u = Math.max(0, e.anchor.top - n - t), d = c < e.requestedMaxHeight && u > c ? "above" : "below", p = d === "above" ? u : c, h = Math.round(Math.min(Math.max(0, e.requestedMaxHeight), p)), y = Math.min(Math.max(0, e.panelHeight ?? h), h), k = d === "above" ? e.anchor.top - n - y : e.anchor.bottom + n, g = e.containingBlockOrigin ?? { left: 0, top: 0 };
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
    zIndex: { default: Ab }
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
      }, m = hc($);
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
      const I = g.getBoundingClientRect(), w = hc({
        ...$,
        containingBlockOrigin: { left: I.left, top: I.top },
        panelHeight: I.height
      }), P = {
        position: "fixed",
        left: `${w.left}px`,
        top: `${w.top}px`,
        width: `${w.width}px`,
        maxHeight: `${w.maxHeight}px`,
        "--anchored-panel-available-height": `${w.maxHeight}px`,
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
      d(), k && (r.value = { position: "fixed", visibility: "hidden" }, await Ue(), s(), u());
    }, { immediate: !0 });
    function p(k) {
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
    return document.addEventListener("click", p), document.addEventListener("keydown", h, !0), window.addEventListener("resize", y), window.addEventListener("scroll", y, !0), rt(() => {
      d(), document.removeEventListener("click", p), document.removeEventListener("keydown", h, !0), window.removeEventListener("resize", y), window.removeEventListener("scroll", y, !0);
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
}), Rb = { class: "kx-head-icon" }, Db = { class: "kx-head-text" }, Pb = { class: "wf-head-title-row" }, Lb = { class: "kx-head-actions" }, Bb = { class: "wf-view-lbl" }, Vb = {
  key: 0,
  class: "wf-filter-count"
}, Fb = { class: "wf-pop-head" }, zb = { class: "wf-pop-chips" }, Hb = ["onClick"], Ub = { class: "wf-pop-sec" }, qb = { class: "wf-pop-chips wf-pop-chips--scroll" }, Wb = ["onClick"], jb = {
  key: 0,
  class: "wf-pop-chip-cnt"
}, Gb = {
  key: 0,
  class: "wf-pop-empty"
}, Yb = "Build Workflows from steps, tools, and AI agents. Publish them to use them in Automations, other Workflows, or agents.", Xb = /* @__PURE__ */ Ce({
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
    ], a = G(null), l = G(!1), c = G(null), u = G(""), d = W(() => n.labelCounts.length ? n.labelCounts : n.labelVocab.map((P) => ({ label: P, count: 0 }))), p = W(() => {
      const P = u.value.trim().toLowerCase();
      return P ? d.value.filter((M) => M.label.toLowerCase().includes(P)) : d.value;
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
      const M = P.toLowerCase(), R = n.selectedLabels.some((V) => V.toLowerCase() === M) ? n.selectedLabels.filter((V) => V.toLowerCase() !== M) : [...n.selectedLabels, P];
      i("update:selectedLabels", R);
    }
    function $(P) {
      const M = P.toLowerCase();
      return n.selectedLabels.some((D) => D.toLowerCase() === M);
    }
    function m() {
      i("update:statusFilter", null), i("update:selectedLabels", []), u.value = "";
    }
    function I() {
      a.value?.querySelectorAll('[data-testid="view-mode"] button')?.forEach((D, R) => {
        const V = o[R]?.label;
        V && D.setAttribute("aria-label", V);
      }), a.value?.querySelectorAll('[data-testid="group-by-seg"] button')?.forEach((D, R) => {
        const V = r[R]?.label;
        V && D.setAttribute("aria-label", `Group by ${V}`);
      });
    }
    je(I), iw(I);
    function w(P) {
      return P.currentTarget instanceof HTMLElement ? P.currentTarget : null;
    }
    return (P, M) => (b(), C("header", {
      ref_key: "headerEl",
      ref: a,
      class: "kx-head wf-head-unified"
    }, [
      v("div", Rb, [
        B(f(re), {
          icon: "tabler:route",
          "aria-hidden": "true"
        })
      ]),
      v("div", Db, [
        v("div", Pb, [
          v("h1", {
            class: "kx-title",
            title: Yb
          }, "Workflows"),
          v("span", {
            class: _e(["kx-count-muted wf-count-badge", { "kx-count--pending": e.totalCount === null }])
          }, j(y.value), 3)
        ])
      ]),
      v("div", Lb, [
        B(f(mr), {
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
          option: le(({ option: D }) => [
            B(f(re), {
              icon: D.icon,
              class: "wf-seg-ico",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            v("span", Bb, j(D.label), 1)
          ]),
          _: 1
        }, 8, ["model-value", "options"]),
        B(f(mr), {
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
        B(f(Ft), {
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
        B(f(dp), { class: "kx-search" }, {
          default: le(() => [
            B(f(fp), null, {
              default: le(() => [
                B(f(re), {
                  icon: "tabler:search",
                  class: "kx-search-ico",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }),
            B(f(ct), {
              value: e.q,
              class: "kx-search-input",
              type: "text",
              placeholder: "Search…",
              title: "Search workflows",
              "aria-label": "Search Workflows",
              onInput: M[0] || (M[0] = (D) => i("update:q", D.target.value))
            }, null, 8, ["value"])
          ]),
          _: 1
        }),
        B(f(we), {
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
            B(f(re), {
              icon: "tabler:filter",
              "aria-hidden": "true"
            }),
            M[7] || (M[7] = v("span", { class: "wf-btn-lbl-md" }, "Filter", -1)),
            h.value > 0 ? (b(), C("span", Vb, j(h.value), 1)) : Y("", !0)
          ]),
          _: 1
        }, 8, ["severity", "outlined", "aria-expanded"]),
        B(f(we), {
          "data-testid": "create-folder",
          class: "wf-folder-btn",
          severity: "secondary",
          outlined: "",
          title: "Create a new workflow folder",
          "aria-label": "New folder",
          onClick: M[1] || (M[1] = (D) => i("create-folder", w(D)))
        }, {
          default: le(() => [
            B(f(re), {
              icon: "tabler:folder-plus",
              "aria-hidden": "true"
            }),
            M[8] || (M[8] = v("span", { class: "wf-btn-lbl-lg" }, "New folder", -1))
          ]),
          _: 1
        }),
        B(f(we), {
          "data-testid": "import-workflow",
          class: "wf-import-btn",
          severity: "secondary",
          outlined: "",
          title: "Import a Workflow JSON file",
          "aria-label": "Import workflow",
          onClick: M[2] || (M[2] = (D) => i("import", w(D)))
        }, {
          default: le(() => [
            B(f(re), {
              icon: "tabler:file-import",
              "aria-hidden": "true"
            }),
            M[9] || (M[9] = v("span", { class: "wf-btn-lbl-xl" }, "Import", -1))
          ]),
          _: 1
        }),
        B(f(we), {
          "data-testid": "create-workflow",
          "aria-label": "New Workflow",
          onClick: M[3] || (M[3] = (D) => i("create", w(D)))
        }, {
          default: le(() => [
            B(f(re), {
              icon: "tabler:plus",
              "aria-hidden": "true"
            }),
            M[10] || (M[10] = v("span", { class: "wf-btn-lbl-sm" }, "New Workflow", -1))
          ]),
          _: 1
        })
      ]),
      B(eo, {
        open: l.value,
        "onUpdate:open": M[6] || (M[6] = (D) => l.value = D),
        anchor: c.value,
        align: "right",
        width: 320
      }, {
        default: le(() => [
          v("div", {
            class: "wf-popover",
            role: "dialog",
            "aria-label": "Filter workflows",
            onClick: M[5] || (M[5] = Re(() => {
            }, ["stop"]))
          }, [
            v("div", Fb, [
              M[11] || (M[11] = v("span", null, "Filter workflows", -1)),
              h.value > 0 ? (b(), C("button", {
                key: 0,
                type: "button",
                class: "wf-pop-link",
                onClick: m
              }, "Reset")) : Y("", !0)
            ]),
            M[12] || (M[12] = v("div", { class: "wf-pop-sec" }, "Status", -1)),
            v("div", zb, [
              (b(), C(de, null, Me(s, (D) => v("button", {
                key: D.label,
                type: "button",
                class: _e(["wf-pop-chip", { "is-selected": e.statusFilter === D.value }]),
                onClick: (R) => i("update:statusFilter", D.value)
              }, j(D.label), 11, Hb)), 64))
            ]),
            d.value.length ? (b(), C(de, { key: 0 }, [
              v("div", Ub, "Labels (" + j(d.value.length) + ")", 1),
              B(f(ct), {
                modelValue: u.value,
                "onUpdate:modelValue": M[4] || (M[4] = (D) => u.value = D),
                class: "wf-pop-input",
                type: "text",
                placeholder: "Search labels…",
                "aria-label": "Search labels"
              }, null, 8, ["modelValue"]),
              v("div", qb, [
                (b(!0), C(de, null, Me(p.value, (D) => (b(), C("button", {
                  key: D.label,
                  type: "button",
                  class: _e(["wf-pop-chip", { "is-selected": $(D.label) }]),
                  onClick: (R) => x(D.label)
                }, [
                  v("span", null, j(D.label), 1),
                  D.count > 0 ? (b(), C("span", jb, j(D.count), 1)) : Y("", !0)
                ], 10, Wb))), 128)),
                p.value.length ? Y("", !0) : (b(), C("span", Gb, "No matching labels"))
              ])
            ], 64)) : Y("", !0)
          ])
        ]),
        _: 1
      }, 8, ["open", "anchor"])
    ], 512));
  }
}), Kb = { key: 0 }, _p = /* @__PURE__ */ Ce({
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
          e.state.deletion_job?.last_error ? (b(), C("span", Kb, ": " + j(e.state.deletion_job.last_error), 1)) : Y("", !0)
        ]),
        B(f(we), {
          label: "Retry deletion",
          severity: "secondary",
          size: "small",
          outlined: "",
          onClick: o[0] || (o[0] = Re((r) => i.$emit("retry"), ["stop"]))
        })
      ], 64)) : (b(), C(de, { key: 1 }, [
        B(f(xt), {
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
function Kr(e, t) {
  if (typeof document > "u") return;
  const n = new Blob([JSON.stringify(t, null, 2)], { type: "application/json" }), i = URL.createObjectURL(n), o = document.createElement("a");
  o.href = i, o.download = e, document.body.appendChild(o), o.click(), o.remove(), URL.revokeObjectURL(i);
}
const Zb = ["viewBox"], Jb = ["d"], Qb = ["x", "y", "width", "height"], e1 = ["x", "y"], t1 = ["x", "y"], n1 = {
  key: 0,
  points: "7 5 18 12 7 19 7 5",
  fill: "currentColor",
  stroke: "none"
}, o1 = {
  key: 6,
  points: "20 6 9 17 4 12"
}, i1 = {
  key: 7,
  points: "13 2 3 14 12 14 11 22 21 10 12 10 13 2"
}, r1 = ["x", "y"], s1 = ["cx", "cy"], a1 = {
  key: 1,
  class: "wf-dag-empty"
}, $p = /* @__PURE__ */ Ce({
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
      const a = s.nodes.slice(0, 12), l = [...new Set(a.map((M) => Math.round(M.x / 10) * 10))].sort((M, D) => M - D), c = /* @__PURE__ */ new Map();
      l.forEach((M, D) => c.set(M, D));
      const u = Math.max(1, l.length), d = 14, p = u >= 6 ? 10 : 14, h = Math.min(82, Math.max(46, Math.floor((t.width - d * 2 - p * (u - 1)) / u))), y = 24, k = u * h + (u - 1) * p, g = Math.max(d, (t.width - k) / 2), E = t.topPad, $ = Math.max(y, t.height - E - 14 - y), m = Math.max(4, Math.floor((h - 24) / 4.8)), I = /* @__PURE__ */ new Map();
      a.forEach((M, D) => {
        const R = c.get(Math.round(M.x / 10) * 10) ?? 0, V = I.get(R) ?? [];
        V.push(D), I.set(R, V);
      });
      const w = new Array(a.length);
      for (const [M, D] of I.entries()) {
        D.sort((O, Z) => a[O].y - a[Z].y);
        const R = D.length, V = g + M * (h + p);
        D.forEach((O, Z) => {
          const _ = a[O];
          let N;
          if (R === 1)
            N = E + _.y / 100 * $;
          else {
            const L = Math.min(y + 10, $ / Math.max(1, R - 1)), T = L * (R - 1);
            N = E + ($ - T) / 2 + Z * L;
          }
          const S = _.l.length > m ? `${_.l.slice(0, m - 1)}…` : _.l;
          w[O] = { id: _.id, k: _.k, label: S, x: V, y: N, w: h, h: y };
        });
      }
      const P = [];
      return s.edges.slice(0, 24).forEach((M, D) => {
        const R = w[M[0]], V = w[M[1]];
        if (!R || !V) return;
        const O = R.x + R.w, Z = R.y + R.h / 2, _ = V.x, N = V.y + V.h / 2, S = Math.max(10, Math.abs(_ - O) * 0.48), L = `M ${O.toFixed(1)} ${Z.toFixed(1)} C ${(O + S).toFixed(1)} ${Z.toFixed(1)}, ${(_ - S).toFixed(1)} ${N.toFixed(1)}, ${_.toFixed(1)} ${N.toFixed(1)}`;
        P.push({ key: `e-${D}`, d: L, branch: M[2] ?? "" });
      }), { nodes: w, edges: P };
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
        }, null, 10, Jb))), 128)),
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
          }, null, 8, Qb),
          v("rect", {
            x: l.x + 3,
            y: l.y + 4,
            width: "16",
            height: "16",
            rx: "4",
            class: "wf-dag-node-ico-bg"
          }, null, 8, e1),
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
            l.k === "trigger" ? (b(), C("polygon", n1)) : l.k === "agent" ? (b(), C(de, { key: 1 }, [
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
            ], 64)) : l.k === "end" ? (b(), C("polyline", o1)) : (b(), C("polygon", i1))
          ], 8, t1)),
          v("text", {
            x: l.x + 22,
            y: l.y + 15.2,
            class: "wf-dag-node-lbl"
          }, j(l.label), 9, r1),
          e.runTone === "ok" || e.runTone === "error" ? (b(), C("circle", {
            key: 0,
            cx: l.x + l.w - 4,
            cy: l.y + 4,
            r: "2.4",
            class: _e(["wf-dag-run-dot", e.runTone === "error" ? "wf-dag-run-dot--err" : "wf-dag-run-dot--ok"])
          }, null, 10, s1)) : Y("", !0)
        ], 2))), 128))
      ], 8, Zb)) : (b(), C("div", a1, "No steps yet"))
    ], 512));
  }
}), l1 = {
  class: "wf-table-head",
  role: "row"
}, u1 = {
  key: 0,
  role: "columnheader"
}, c1 = ["onClick", "onKeydown", "onDragover", "onDragleave", "onDrop"], d1 = ["title"], f1 = { class: "wf-group-count" }, p1 = {
  key: 2,
  class: "wf-group-summary"
}, h1 = ["aria-label", "onClick"], v1 = ["aria-label", "onClick"], g1 = ["tabindex", "aria-disabled", "draggable", "onDragstart", "onClick", "onKeydown"], m1 = {
  class: "wf-row-main",
  role: "cell"
}, y1 = {
  key: 0,
  class: "wf-drag-grip",
  "aria-hidden": "true",
  title: "Drag to another folder"
}, w1 = { class: "wf-row-ico" }, b1 = { class: "wf-row-text" }, k1 = { class: "wf-title-line" }, _1 = { class: "wf-row-name" }, $1 = ["title"], E1 = ["title", "aria-label", "disabled", "onClick"], x1 = ["aria-label", "disabled", "onClick"], S1 = { key: 0 }, C1 = ["title"], N1 = {
  key: 2,
  class: "wf-row-sub"
}, I1 = {
  key: 0,
  class: "wf-folder-cell",
  role: "cell",
  "data-label": "Folder"
}, M1 = ["title"], T1 = { class: "wf-folder-pill-name" }, O1 = {
  key: 1,
  class: "wf-folder-pill wf-folder-pill--uncat"
}, A1 = ["aria-label", "title", "onClick"], R1 = ["title"], D1 = {
  key: 0,
  class: "wf-fs-extra"
}, P1 = {
  key: 1,
  class: "wf-flow-empty"
}, L1 = {
  class: "wf-status-cell",
  role: "cell",
  "data-label": "Status"
}, B1 = {
  class: "wf-lastrun",
  role: "cell",
  "data-label": "Last run"
}, V1 = ["title"], F1 = {
  key: 1,
  class: "wf-last-run-meta"
}, z1 = {
  class: "wf-row-updated",
  role: "cell",
  "data-label": "Updated"
}, H1 = ["aria-label"], U1 = { class: "wf-pop-head" }, q1 = ["title"], W1 = { class: "wf-pop-sec" }, j1 = { class: "wf-pop-chips" }, G1 = ["aria-label", "disabled", "onClick"], Y1 = {
  key: 0,
  class: "wf-pop-empty"
}, X1 = {
  key: 0,
  class: "wf-pop-chips wf-pop-chips--scroll"
}, K1 = ["disabled", "onClick"], Z1 = ["aria-label"], J1 = { class: "wf-dag-pop-head" }, Q1 = { class: "wf-dag-pop-titles" }, e0 = { class: "wf-dag-pop-name" }, t0 = { class: "wf-dag-pop-sub" }, n0 = { class: "wf-dag-pop-canvas" }, o0 = { class: "wf-dag-pop-foot" }, i0 = { class: "wf-dag-pop-meta" }, r0 = ["onClick"], s0 = { class: "wf-menu-grow" }, a0 = ["disabled", "title"], l0 = /* @__PURE__ */ Ce({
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
    const r = e, s = t, a = G(null), l = G(null), c = G(""), u = G(""), d = G(null), p = W({
      get: () => a.value !== null,
      set: (ee) => {
        ee || V();
      }
    }), h = W(() => D(a.value)), y = G(null), k = G(null), g = W({
      get: () => y.value !== null,
      set: (ee) => {
        ee || Z();
      }
    }), E = W(() => D(y.value)), x = G(null), $ = G(""), m = G(null), I = W({
      get: () => x.value !== null,
      set: (ee) => {
        ee || H();
      }
    }), w = W(() => D(x.value)), P = G(null), M = G(null);
    function D(ee) {
      if (!ee) return null;
      const K = r.items.find((F) => F.kind === "row" && F.row.id === ee);
      return K?.kind === "row" ? K.row : null;
    }
    function R(ee, K) {
      if (K.stopPropagation(), H(), Z(), a.value === ee) {
        V();
        return;
      }
      a.value = ee, l.value = K.currentTarget instanceof HTMLElement ? K.currentTarget : null, c.value = "", s("label-error", ""), Ue(() => {
        const F = d.value?.$el;
        F instanceof HTMLInputElement && F.focus();
      });
    }
    function V() {
      a.value = null, l.value = null, c.value = "";
    }
    function O(ee, K) {
      if (K.stopPropagation(), H(), V(), y.value === ee) {
        Z();
        return;
      }
      y.value = ee, k.value = K.currentTarget instanceof HTMLElement ? K.currentTarget : null;
    }
    function Z() {
      y.value = null, k.value = null;
    }
    const _ = W(() => {
      const ee = h.value;
      if (!ee) return [];
      const K = new Set(ee.labels.map((ae) => ae.toLowerCase())), F = c.value.trim().toLowerCase();
      return r.allLabels.filter((ae) => !K.has(ae.toLowerCase()) && (!F || ae.toLowerCase().includes(F))).slice(0, 14);
    });
    async function N(ee, K) {
      u.value = ee, s("label-error", "");
      try {
        const F = await jl(ee, K);
        s("labels-saved", ee, F);
      } catch (F) {
        s("label-error", We(F, "Couldn’t update labels."));
      } finally {
        u.value = "";
      }
    }
    async function S(ee, K) {
      const F = K ?? c.value, ae = Fn(ee.labels), ye = yp(ae, F);
      K || (c.value = ""), ye !== ae && await N(ee.id, ye);
    }
    async function L(ee, K) {
      await N(ee.id, wp(Fn(ee.labels), K));
    }
    function T(ee, K) {
      if (K.stopPropagation(), V(), Z(), x.value === ee) {
        H();
        return;
      }
      x.value = ee, m.value = K.currentTarget instanceof HTMLElement ? K.currentTarget : null;
    }
    function H() {
      x.value = null, m.value = null;
    }
    async function J(ee) {
      H(), $.value = ee.id, s("export-error", "");
      try {
        const K = await Gl(ee.id);
        Kr(Yl(ee.title), K);
      } catch (K) {
        s("export-error", We(K, "Couldn’t export this Workflow."));
      } finally {
        $.value = "";
      }
    }
    function se(ee, K) {
      r.draggable && (P.value = ee, K.dataTransfer?.setData("text/plain", ee));
    }
    function ce() {
      P.value = null, M.value = null;
    }
    function Q(ee, K) {
      !r.draggable || !P.value || (K.preventDefault(), M.value = ee);
    }
    function oe(ee, K) {
      if (!r.draggable || ee === void 0) return;
      K.preventDefault();
      const F = P.value || K.dataTransfer?.getData("text/plain") || "";
      P.value = null, M.value = null, F && s("move-to-folder", F, ee);
    }
    function ne(ee) {
      return ee.slice(2).join(", ");
    }
    return (ee, K) => (b(), C(de, null, [
      v("div", {
        class: _e(["kx-list wf-table", { "wf-table--with-folder": e.showFolderCol }]),
        role: "table",
        "aria-label": "Workflows"
      }, [
        v("div", l1, [
          K[19] || (K[19] = v("span", { role: "columnheader" }, "Workflow & Labels", -1)),
          e.showFolderCol ? (b(), C("span", u1, "Folder")) : Y("", !0),
          K[20] || (K[20] = v("span", {
            class: "wf-col-flow",
            role: "columnheader"
          }, "Flow Preview", -1)),
          K[21] || (K[21] = v("span", { role: "columnheader" }, "Status", -1)),
          K[22] || (K[22] = v("span", { role: "columnheader" }, "Last run", -1)),
          K[23] || (K[23] = v("span", {
            role: "columnheader",
            class: "wf-th-right"
          }, "Updated", -1)),
          K[24] || (K[24] = v("span", {
            role: "columnheader",
            class: "wf-sr-only"
          }, "Actions", -1))
        ]),
        (b(!0), C(de, null, Me(e.items, (F) => (b(), C(de, {
          key: F.key
        }, [
          F.kind === "header" ? (b(), C("div", {
            key: 0,
            class: _e(["wf-group-head", {
              "wf-group-head--empty": F.empty,
              "is-collapsed": F.collapsed,
              "is-drag-over": M.value === F.key
            }]),
            role: "row",
            tabindex: "0",
            onClick: (ae) => s("toggle-group", F.key),
            onKeydown: [
              nt(Re((ae) => s("toggle-group", F.key), ["prevent"]), ["enter"]),
              nt(Re((ae) => s("toggle-group", F.key), ["prevent"]), ["space"])
            ],
            onDragover: (ae) => Q(F.key, ae),
            onDragleave: (ae) => M.value === F.key && (M.value = null),
            onDrop: (ae) => oe(F.folderId, ae)
          }, [
            B(f(re), {
              icon: "tabler:chevron-down",
              class: "wf-group-chev",
              "aria-hidden": "true"
            }),
            F.color ? (b(), C("span", {
              key: 0,
              class: _e(["wf-folder-dot", `wf-dot--${F.color}`]),
              "aria-hidden": "true"
            }, null, 2)) : (b(), ue(f(re), {
              key: 1,
              icon: F.empty ? "tabler:tag-off" : "tabler:tag",
              "aria-hidden": "true"
            }, null, 8, ["icon"])),
            v("span", {
              class: "wf-group-title",
              title: F.header
            }, j(F.header), 9, d1),
            v("span", f1, j(F.count), 1),
            F.summary ? (b(), C("span", p1, j(F.summary), 1)) : Y("", !0),
            F.editable && F.folderId ? (b(), C("span", {
              key: 3,
              class: "wf-group-actions",
              onClick: K[0] || (K[0] = Re(() => {
              }, ["stop"]))
            }, [
              v("button", {
                type: "button",
                class: "wf-group-act-btn",
                "aria-label": `Rename ${F.header}`,
                title: "Rename folder",
                onClick: (ae) => s("rename-folder", F.folderId)
              }, [
                B(f(re), {
                  icon: "tabler:pencil",
                  "aria-hidden": "true"
                }),
                K[25] || (K[25] = v("span", null, "Rename", -1))
              ], 8, h1),
              v("button", {
                type: "button",
                class: "wf-group-act-btn wf-group-act-btn--danger",
                "aria-label": `Delete ${F.header}`,
                title: "Delete folder (keeps workflows)",
                onClick: (ae) => s("delete-folder", F.folderId)
              }, [
                B(f(re), {
                  icon: "tabler:trash",
                  "aria-hidden": "true"
                })
              ], 8, v1)
            ])) : Y("", !0)
          ], 42, c1)) : (b(), C("div", {
            key: 1,
            class: _e(["kx-row wf-row", {
              "kx-row-deleting": !!F.row.deleting_at,
              "is-dragging": P.value === F.row.id
            }]),
            role: "row",
            tabindex: F.row.deleting_at ? -1 : 0,
            "aria-disabled": F.row.deleting_at ? "true" : void 0,
            draggable: e.draggable && !F.row.deleting_at,
            onDragstart: (ae) => se(F.row.id, ae),
            onDragend: ce,
            onClick: (ae) => !F.row.deleting_at && s("open", F.row.id),
            onKeydown: nt(Re((ae) => !F.row.deleting_at && s("open", F.row.id), ["self"]), ["enter"])
          }, [
            v("span", m1, [
              e.draggable ? (b(), C("span", y1, [
                B(f(re), { icon: "tabler:grip-vertical" })
              ])) : Y("", !0),
              v("span", w1, [
                B(f(re), {
                  icon: "tabler:route",
                  "aria-hidden": "true"
                })
              ]),
              v("span", b1, [
                v("span", k1, [
                  Bt((b(), C("span", _1, [
                    me(j(F.row.title), 1)
                  ])), [
                    [f(vw)]
                  ]),
                  v("span", {
                    class: "wf-labels-cell",
                    role: "group",
                    "aria-label": "Labels",
                    onClick: K[1] || (K[1] = Re(() => {
                    }, ["stop"]))
                  }, [
                    (b(!0), C(de, null, Me(F.row.labels, (ae, ye) => (b(), C("span", {
                      key: ae,
                      class: _e(["wf-label-chip", ye >= 2 && "wf-label-chip--overflow"])
                    }, [
                      v("span", {
                        class: "wf-label-chip-text",
                        title: ae
                      }, j(ae), 9, $1)
                    ], 2))), 128)),
                    F.row.labels.length > 2 ? (b(), C("button", {
                      key: 0,
                      type: "button",
                      class: "wf-label-more",
                      title: ne(F.row.labels),
                      "aria-label": `Manage all ${F.row.labels.length} labels for ${F.row.title}`,
                      disabled: !!F.row.deleting_at || u.value === F.row.id,
                      onClick: Re((ae) => R(F.row.id, ae), ["stop"])
                    }, "+" + j(F.row.labels.length - 2), 9, E1)) : (b(), C("button", {
                      key: 1,
                      type: "button",
                      class: _e(["wf-label-add-inline", { "wf-label-add-inline--empty": !F.row.labels.length }]),
                      "aria-label": `Manage labels for ${F.row.title}`,
                      disabled: !!F.row.deleting_at || u.value === F.row.id,
                      onClick: Re((ae) => R(F.row.id, ae), ["stop"])
                    }, [
                      B(f(re), {
                        icon: "tabler:plus",
                        "aria-hidden": "true"
                      }),
                      F.row.labels.length ? Y("", !0) : (b(), C("span", S1, "Label"))
                    ], 10, x1))
                  ])
                ]),
                F.row.deleting_at ? (b(), ue(_p, {
                  key: 0,
                  state: F.row,
                  inline: ""
                }, null, 8, ["state"])) : F.row.description ? (b(), C("span", {
                  key: 1,
                  class: "wf-row-sub",
                  title: F.row.description
                }, j(F.row.description), 9, C1)) : F.row.subline ? (b(), C("span", N1, j(F.row.subline), 1)) : Y("", !0)
              ])
            ]),
            e.showFolderCol ? (b(), C("span", I1, [
              F.row.groupName ? (b(), C("span", {
                key: 0,
                class: "wf-folder-pill",
                title: F.row.groupName
              }, [
                v("span", {
                  class: _e(["wf-folder-dot", `wf-dot--${F.row.groupColor}`]),
                  "aria-hidden": "true"
                }, null, 2),
                v("span", T1, j(F.row.groupName), 1)
              ], 8, M1)) : (b(), C("span", O1, "Uncategorized"))
            ])) : Y("", !0),
            v("span", {
              class: "wf-flow-cell",
              role: "cell",
              "data-label": "Flow",
              onClick: K[2] || (K[2] = Re(() => {
              }, ["stop"]))
            }, [
              F.row.preview && F.row.preview.nodes.length ? (b(), C("button", {
                key: 0,
                type: "button",
                class: _e(["wf-flow-strip", { "is-active": y.value === F.row.id }]),
                "aria-label": `Preview workflow graph for ${F.row.title}`,
                title: `Preview ${F.row.preview.n} steps`,
                onClick: Re((ae) => O(F.row.id, ae), ["stop"])
              }, [
                (b(!0), C(de, null, Me(F.row.preview.nodes.slice(0, 5), (ae, ye) => (b(), C(de, {
                  key: ae.id
                }, [
                  ye > 0 ? (b(), ue(f(re), {
                    key: 0,
                    icon: "tabler:arrow-narrow-right",
                    class: "wf-fs-arrow",
                    "aria-hidden": "true"
                  })) : Y("", !0),
                  v("span", {
                    class: _e(["wf-fs-node", `wf-fs--${ae.k}`]),
                    title: ae.l
                  }, [
                    B(f(re), {
                      icon: o(ae.k),
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ], 10, R1)
                ], 64))), 128)),
                F.row.preview.n > 5 ? (b(), C("span", D1, "+" + j(F.row.preview.n - 5), 1)) : Y("", !0)
              ], 10, A1)) : (b(), C("span", P1, j(F.row.steps > 0 ? `${F.row.steps} steps` : "Empty draft"), 1))
            ]),
            v("span", L1, [
              B(f($t), {
                class: "wf-status-tag",
                severity: n(F.row.status.tone),
                title: F.row.status.hasDraft && F.row.status.published ? "Published, with unpublished draft edits" : F.row.status.published ? "Published" : "Not published yet"
              }, {
                default: le(() => [
                  F.row.status.hasDraft && F.row.status.published ? (b(), ue(f(re), {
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
            v("span", B1, [
              B(f($t), {
                class: "wf-last-run-tag",
                severity: i(F.row),
                title: F.row.lastRun.title
              }, {
                default: le(() => [
                  F.row.lastRun.present && F.row.lastRun.tone === "pending" ? (b(), ue(f(xt), {
                    key: 0,
                    class: "wf-status-spinner",
                    "stroke-width": "4",
                    "aria-label": "Run in progress"
                  })) : (b(), ue(f(re), {
                    key: 1,
                    icon: F.row.lastRun.icon,
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])),
                  v("span", null, j(F.row.lastRun.label), 1)
                ]),
                _: 2
              }, 1032, ["severity", "title"]),
              F.row.lastRun.cause ? (b(), C("span", {
                key: 0,
                class: "wf-last-run-cause",
                title: F.row.lastRun.cause
              }, j(F.row.lastRun.cause), 9, V1)) : F.row.lastRun.duration || F.row.runs > 0 ? (b(), C("span", F1, j([F.row.lastRun.duration, F.row.runs > 0 ? `${F.row.runs} run${F.row.runs === 1 ? "" : "s"}` : ""].filter(Boolean).join(" · ")), 1)) : Y("", !0)
            ]),
            v("span", z1, j(F.row.updated), 1),
            v("span", {
              class: "wf-row-actions",
              role: "cell",
              onClick: K[3] || (K[3] = Re(() => {
              }, ["stop"]))
            }, [
              B(f(we), {
                class: _e(["wf-row-menu-btn", x.value === F.row.id && "is-open"]),
                disabled: !!F.row.deleting_at,
                text: "",
                rounded: "",
                severity: "secondary",
                "aria-label": `Actions for ${F.row.title}`,
                "aria-expanded": x.value === F.row.id,
                onClick: Re((ae) => T(F.row.id, ae), ["stop"])
              }, {
                default: le(() => [
                  B(f(re), {
                    icon: "tabler:dots-vertical",
                    "aria-hidden": "true"
                  })
                ]),
                _: 1
              }, 8, ["disabled", "class", "aria-label", "aria-expanded", "onClick"])
            ])
          ], 42, g1))
        ], 64))), 128))
      ], 2),
      B(eo, {
        open: p.value,
        "onUpdate:open": K[7] || (K[7] = (F) => p.value = F),
        anchor: l.value,
        align: "left",
        width: 310
      }, {
        default: le(() => [
          h.value ? (b(), C("div", {
            key: 0,
            class: "wf-popover",
            role: "dialog",
            "aria-label": `Labels for ${h.value.title}`,
            onClick: K[6] || (K[6] = Re(() => {
            }, ["stop"]))
          }, [
            v("div", U1, [
              v("span", {
                class: "wf-pop-title",
                title: h.value.title
              }, j(h.value.title), 9, q1),
              v("button", {
                type: "button",
                class: "wf-pop-close",
                "aria-label": "Close labels",
                onClick: V
              }, "×")
            ]),
            v("div", W1, "Assigned (" + j(h.value.labels.length) + ")", 1),
            v("div", j1, [
              (b(!0), C(de, null, Me(h.value.labels, (F) => (b(), C("span", {
                key: F,
                class: "wf-pop-chip is-selected"
              }, [
                v("span", null, j(F), 1),
                v("button", {
                  type: "button",
                  class: "wf-pop-chip-rm",
                  "aria-label": `Remove label ${F} from ${h.value.title}`,
                  disabled: u.value === h.value.id,
                  onClick: (ae) => L(h.value, F)
                }, "×", 8, G1)
              ]))), 128)),
              h.value.labels.length ? Y("", !0) : (b(), C("span", Y1, "No labels assigned"))
            ]),
            K[26] || (K[26] = v("div", { class: "wf-pop-sec" }, "Add label", -1)),
            B(f(ct), {
              ref_key: "labelInputRef",
              ref: d,
              modelValue: c.value,
              "onUpdate:modelValue": K[4] || (K[4] = (F) => c.value = F),
              class: "wf-pop-input",
              type: "text",
              placeholder: "Type label and press Enter…",
              "aria-label": `Add a label to ${h.value.title}`,
              onKeydown: [
                K[5] || (K[5] = nt(Re((F) => S(h.value), ["stop", "prevent"]), ["enter"])),
                nt(Re(V, ["stop"]), ["escape"])
              ]
            }, null, 8, ["modelValue", "aria-label", "onKeydown"]),
            _.value.length ? (b(), C("div", X1, [
              (b(!0), C(de, null, Me(_.value, (F) => (b(), C("button", {
                key: F,
                type: "button",
                class: "wf-pop-chip",
                disabled: u.value === h.value.id,
                onClick: (ae) => S(h.value, F)
              }, "+ " + j(F), 9, K1))), 128))
            ])) : Y("", !0)
          ], 8, H1)) : Y("", !0)
        ]),
        _: 1
      }, 8, ["open", "anchor"]),
      B(eo, {
        open: g.value,
        "onUpdate:open": K[10] || (K[10] = (F) => g.value = F),
        anchor: k.value,
        align: "left",
        width: 380
      }, {
        default: le(() => [
          E.value ? (b(), C("div", {
            key: 0,
            class: "wf-dag-popover",
            role: "dialog",
            "aria-label": `Graph preview for ${E.value.title}`,
            onClick: K[9] || (K[9] = Re(() => {
            }, ["stop"]))
          }, [
            v("div", J1, [
              v("div", Q1, [
                v("div", e0, j(E.value.title), 1),
                v("div", t0, j(E.value.preview ? `${E.value.preview.n} steps · ${E.value.preview.e} connections` : E.value.subline), 1)
              ]),
              v("button", {
                type: "button",
                class: "wf-pop-close",
                "aria-label": "Close preview",
                onClick: Z
              }, "×")
            ]),
            v("div", n0, [
              B($p, {
                preview: E.value.preview,
                width: 380,
                height: 164,
                "top-pad": 18,
                "run-tone": E.value.lastRun.present ? E.value.lastRun.tone : ""
              }, null, 8, ["preview", "run-tone"])
            ]),
            v("div", o0, [
              v("span", i0, j(E.value.lastRun.title), 1),
              B(f(we), {
                size: "small",
                severity: "secondary",
                outlined: "",
                onClick: K[8] || (K[8] = (F) => {
                  Z(), s("open", E.value.id);
                })
              }, {
                default: le(() => [
                  K[27] || (K[27] = v("span", null, "Open in Builder", -1)),
                  B(f(re), {
                    icon: "tabler:arrow-right",
                    "aria-hidden": "true"
                  })
                ]),
                _: 1
              })
            ])
          ], 8, Z1)) : Y("", !0)
        ]),
        _: 1
      }, 8, ["open", "anchor"]),
      B(eo, {
        open: I.value,
        "onUpdate:open": K[18] || (K[18] = (F) => I.value = F),
        anchor: m.value,
        align: "right",
        width: 216
      }, {
        default: le(() => [
          w.value ? (b(), C("div", {
            key: 0,
            class: "wf-row-menu",
            role: "menu",
            "aria-label": "Workflow actions",
            onClick: K[17] || (K[17] = Re(() => {
            }, ["stop"]))
          }, [
            e.folders.length ? (b(), C(de, { key: 0 }, [
              K[30] || (K[30] = v("div", { class: "wf-row-menu-sec" }, "Move to folder", -1)),
              (b(!0), C(de, null, Me(e.folders, (F) => (b(), C("button", {
                key: F.id,
                type: "button",
                class: "wf-row-menu-item",
                role: "menuitem",
                onClick: (ae) => {
                  s("move-to-folder", w.value.id, F.id), H();
                }
              }, [
                v("span", {
                  class: _e(["wf-folder-dot", `wf-dot--${F.color}`]),
                  "aria-hidden": "true"
                }, null, 2),
                v("span", s0, j(F.name), 1),
                w.value.groupId === F.id ? (b(), ue(f(re), {
                  key: 0,
                  icon: "tabler:check",
                  class: "wf-menu-check",
                  "aria-hidden": "true"
                })) : Y("", !0)
              ], 8, r0))), 128)),
              v("button", {
                type: "button",
                class: "wf-row-menu-item",
                role: "menuitem",
                onClick: K[11] || (K[11] = (F) => {
                  s("move-to-folder", w.value.id, null), H();
                })
              }, [
                K[28] || (K[28] = v("span", {
                  class: "wf-folder-dot wf-dot--slate",
                  "aria-hidden": "true"
                }, null, -1)),
                K[29] || (K[29] = v("span", { class: "wf-menu-grow" }, "Uncategorized", -1)),
                w.value.groupId ? Y("", !0) : (b(), ue(f(re), {
                  key: 0,
                  icon: "tabler:check",
                  class: "wf-menu-check",
                  "aria-hidden": "true"
                }))
              ]),
              K[31] || (K[31] = v("div", {
                class: "wf-row-menu-sep",
                role: "separator"
              }, null, -1))
            ], 64)) : Y("", !0),
            w.value.preview && w.value.preview.nodes.length ? (b(), C("button", {
              key: 1,
              type: "button",
              class: "wf-row-menu-item",
              role: "menuitem",
              onClick: K[12] || (K[12] = (F) => O(w.value.id, { currentTarget: m.value, stopPropagation() {
              } }))
            }, [
              B(f(re), {
                icon: "tabler:hierarchy-2",
                "aria-hidden": "true"
              }),
              K[32] || (K[32] = v("span", null, "Preview graph", -1))
            ])) : Y("", !0),
            v("button", {
              type: "button",
              class: "wf-row-menu-item",
              role: "menuitem",
              onClick: K[13] || (K[13] = (F) => R(w.value.id, { currentTarget: m.value, stopPropagation() {
              } }))
            }, [
              B(f(re), {
                icon: "tabler:tag",
                "aria-hidden": "true"
              }),
              v("span", null, "Manage labels (" + j(w.value.labels.length) + ")", 1)
            ]),
            v("button", {
              type: "button",
              class: "wf-row-menu-item",
              role: "menuitem",
              onClick: K[14] || (K[14] = (F) => {
                s("share", w.value, m.value), H();
              })
            }, [
              B(f(re), {
                icon: "tabler:share",
                "aria-hidden": "true"
              }),
              K[33] || (K[33] = v("span", null, "Share", -1))
            ]),
            K[35] || (K[35] = v("div", {
              class: "wf-row-menu-sep",
              role: "separator"
            }, null, -1)),
            v("button", {
              type: "button",
              class: "wf-row-menu-item",
              role: "menuitem",
              disabled: !w.value.status.published || $.value === w.value.id,
              title: w.value.status.published ? "Download this Workflow as JSON" : "Publish this Workflow before exporting",
              onClick: K[15] || (K[15] = (F) => J(w.value))
            }, [
              B(f(re), {
                icon: "tabler:download",
                "aria-hidden": "true"
              }),
              v("span", null, j($.value === w.value.id ? "Exporting…" : "Export"), 1)
            ], 8, a0),
            K[36] || (K[36] = v("div", {
              class: "wf-row-menu-sep",
              role: "separator"
            }, null, -1)),
            v("button", {
              type: "button",
              class: "wf-row-menu-item wf-row-menu-item--danger",
              role: "menuitem",
              "aria-label": "Delete",
              onClick: K[16] || (K[16] = (F) => {
                s("ask-delete", w.value, m.value), H();
              })
            }, [
              B(f(re), {
                icon: "tabler:trash",
                "aria-hidden": "true"
              }),
              K[34] || (K[34] = v("span", null, "Delete", -1))
            ])
          ])) : Y("", !0)
        ]),
        _: 1
      }, 8, ["open", "anchor"])
    ], 64));
  }
}), u0 = { class: "wf-cards-root" }, c0 = ["onClick", "onKeydown", "onDragover", "onDragleave", "onDrop"], d0 = ["title"], f0 = { class: "wf-group-count" }, p0 = { class: "wf-group-summary" }, h0 = ["aria-label", "onClick"], v0 = ["aria-label", "onClick"], g0 = {
  key: 1,
  class: "wf-cards-grid"
}, m0 = ["draggable", "onDragstart", "onClick"], y0 = { class: "wf-card-canvas" }, w0 = { class: "wf-card-canvas-badges" }, b0 = {
  key: 0,
  class: "wf-canvas-badge"
}, k0 = {
  key: 1,
  class: "wf-canvas-badge"
}, _0 = { class: "wf-canvas-badge" }, $0 = { class: "wf-card-body" }, E0 = { class: "wf-card-title-row" }, x0 = ["title"], S0 = ["title"], C0 = {
  key: 2,
  class: "wf-card-desc"
}, N0 = ["title"], I0 = ["title", "disabled", "onClick"], M0 = ["disabled", "onClick"], T0 = { key: 0 }, O0 = ["title"], A0 = {
  key: 0,
  class: "wf-card-runs-cnt"
}, R0 = ["aria-label"], D0 = { class: "wf-pop-head" }, P0 = { class: "wf-pop-title" }, L0 = { class: "wf-pop-sec" }, B0 = { class: "wf-pop-chips" }, V0 = ["onClick"], F0 = {
  key: 0,
  class: "wf-pop-empty"
}, z0 = {
  key: 0,
  class: "wf-pop-chips wf-pop-chips--scroll"
}, H0 = ["onClick"], U0 = ["onClick"], q0 = { class: "wf-menu-grow" }, W0 = ["disabled"], j0 = /* @__PURE__ */ Ce({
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
    }), d = G(null), p = G(null), h = G(""), y = W({
      get: () => d.value !== null,
      set: (S) => {
        S || (d.value = null, p.value = null);
      }
    }), k = G(null), g = G(null);
    function E(S) {
      if (!S) return null;
      for (const L of i.sections) {
        const T = L.rows.find((H) => H.id === S);
        if (T) return T;
      }
      return null;
    }
    const x = W(() => E(r.value)), $ = W(() => E(d.value)), m = W(() => {
      const S = x.value;
      if (!S) return [];
      const L = new Set(S.labels.map((H) => H.toLowerCase())), T = a.value.trim().toLowerCase();
      return i.allLabels.filter((H) => !L.has(H.toLowerCase()) && (!T || H.toLowerCase().includes(T))).slice(0, 14);
    });
    function I(S) {
      if (!S.rows.length) return "Empty — drop workflows here";
      const L = S.rows.filter((H) => H.status.published).length, T = S.rows.length - L;
      return [L > 0 ? `${L} published` : "", T > 0 ? `${T} draft` : ""].filter(Boolean).join(" · ");
    }
    function w(S, L) {
      if (L.stopPropagation(), d.value = null, r.value === S) {
        r.value = null;
        return;
      }
      r.value = S, s.value = L.currentTarget instanceof HTMLElement ? L.currentTarget : null, a.value = "", Ue(() => {
        const T = c.value?.$el;
        T instanceof HTMLInputElement && T.focus();
      });
    }
    async function P(S, L) {
      l.value = S, o("label-error", "");
      try {
        const T = await jl(S, L);
        o("labels-saved", S, T);
      } catch (T) {
        o("label-error", We(T, "Couldn’t update labels."));
      } finally {
        l.value = "";
      }
    }
    async function M(S, L) {
      const T = L ?? a.value, H = Fn(S.labels), J = yp(H, T);
      L || (a.value = ""), J !== H && await P(S.id, J);
    }
    async function D(S, L) {
      await P(S.id, wp(Fn(S.labels), L));
    }
    function R(S, L) {
      if (L.stopPropagation(), r.value = null, d.value === S) {
        d.value = null;
        return;
      }
      d.value = S, p.value = L.currentTarget instanceof HTMLElement ? L.currentTarget : null;
    }
    async function V(S) {
      d.value = null, h.value = S.id, o("export-error", "");
      try {
        const L = await Gl(S.id);
        Kr(Yl(S.title), L);
      } catch (L) {
        o("export-error", We(L, "Couldn’t export this Workflow."));
      } finally {
        h.value = "";
      }
    }
    function O(S, L) {
      i.draggable && (k.value = S, L.dataTransfer?.setData("text/plain", S));
    }
    function Z() {
      k.value = null, g.value = null;
    }
    function _(S, L) {
      !i.draggable || !k.value || (L.preventDefault(), g.value = S);
    }
    function N(S, L) {
      if (!i.draggable || S === void 0) return;
      L.preventDefault();
      const T = k.value || L.dataTransfer?.getData("text/plain") || "";
      k.value = null, g.value = null, T && o("move-to-folder", T, S);
    }
    return (S, L) => (b(), C(de, null, [
      v("div", u0, [
        (b(!0), C(de, null, Me(e.sections, (T) => (b(), C("section", {
          key: T.key,
          class: "wf-cards-section"
        }, [
          e.showHeaders ? (b(), C("div", {
            key: 0,
            class: _e(["wf-cards-group-head", {
              "is-collapsed": e.collapsedKeys.has(T.key),
              "is-drag-over": g.value === T.key
            }]),
            role: "button",
            tabindex: "0",
            onClick: (H) => o("toggle-group", T.key),
            onKeydown: [
              nt(Re((H) => o("toggle-group", T.key), ["prevent"]), ["enter"]),
              nt(Re((H) => o("toggle-group", T.key), ["prevent"]), ["space"])
            ],
            onDragover: (H) => _(T.key, H),
            onDragleave: (H) => g.value === T.key && (g.value = null),
            onDrop: (H) => N(T.folderId, H)
          }, [
            B(f(re), {
              icon: "tabler:chevron-down",
              class: "wf-group-chev",
              "aria-hidden": "true"
            }),
            v("span", {
              class: _e(["wf-folder-dot", `wf-dot--${T.color}`]),
              "aria-hidden": "true"
            }, null, 2),
            v("span", {
              class: "wf-group-title",
              title: T.header
            }, j(T.header), 9, d0),
            v("span", f0, j(T.rows.length), 1),
            v("span", p0, j(I(T)), 1),
            T.editable && T.folderId ? (b(), C("span", {
              key: 0,
              class: "wf-group-actions",
              onClick: L[0] || (L[0] = Re(() => {
              }, ["stop"]))
            }, [
              v("button", {
                type: "button",
                class: "wf-group-act-btn",
                "aria-label": `Rename ${T.header}`,
                onClick: (H) => o("rename-folder", T.folderId)
              }, [
                B(f(re), {
                  icon: "tabler:pencil",
                  "aria-hidden": "true"
                }),
                L[15] || (L[15] = v("span", null, "Rename", -1))
              ], 8, h0),
              v("button", {
                type: "button",
                class: "wf-group-act-btn wf-group-act-btn--danger",
                "aria-label": `Delete ${T.header}`,
                onClick: (H) => o("delete-folder", T.folderId)
              }, [
                B(f(re), {
                  icon: "tabler:trash",
                  "aria-hidden": "true"
                })
              ], 8, v0)
            ])) : Y("", !0)
          ], 42, c0)) : Y("", !0),
          e.collapsedKeys.has(T.key) ? Y("", !0) : (b(), C("div", g0, [
            (b(!0), C(de, null, Me(T.rows, (H) => (b(), C("article", {
              key: H.id,
              class: _e(["wf-card", {
                "kx-row-deleting": !!H.deleting_at,
                "is-dragging": k.value === H.id
              }]),
              draggable: e.draggable && !H.deleting_at,
              onDragstart: (J) => O(H.id, J),
              onDragend: Z,
              onClick: (J) => !H.deleting_at && o("open", H.id)
            }, [
              v("div", y0, [
                v("div", w0, [
                  H.groupName && !e.showHeaders ? (b(), C("span", b0, [
                    v("span", {
                      class: _e(["wf-folder-dot", `wf-dot--${H.groupColor}`]),
                      "aria-hidden": "true"
                    }, null, 2),
                    v("span", null, j(H.groupName), 1)
                  ])) : (b(), C("span", k0, j(H.updated), 1)),
                  v("span", _0, j(H.steps) + " step" + j(H.steps === 1 ? "" : "s"), 1)
                ]),
                B($p, {
                  preview: H.preview,
                  width: 420,
                  height: 132,
                  "top-pad": 32,
                  lazy: "",
                  "run-tone": H.lastRun.present ? H.lastRun.tone : ""
                }, null, 8, ["preview", "run-tone"])
              ]),
              v("div", $0, [
                v("div", E0, [
                  v("span", {
                    class: "wf-card-title",
                    title: H.title
                  }, j(H.title), 9, x0),
                  B(f($t), {
                    class: "wf-status-tag",
                    severity: n(H.status.tone)
                  }, {
                    default: le(() => [
                      H.status.hasDraft && H.status.published ? (b(), ue(f(re), {
                        key: 0,
                        icon: "tabler:pencil",
                        class: "wf-pill-ico",
                        "aria-hidden": "true"
                      })) : Y("", !0),
                      me(" " + j(H.status.label), 1)
                    ]),
                    _: 2
                  }, 1032, ["severity"])
                ]),
                H.deleting_at ? (b(), ue(_p, {
                  key: 0,
                  state: H,
                  inline: ""
                }, null, 8, ["state"])) : H.description ? (b(), C("p", {
                  key: 1,
                  class: "wf-card-desc",
                  title: H.description
                }, j(H.description), 9, S0)) : H.subline ? (b(), C("p", C0, j(H.subline), 1)) : Y("", !0),
                v("div", {
                  class: "wf-labels-cell wf-card-tags",
                  onClick: L[1] || (L[1] = Re(() => {
                  }, ["stop"]))
                }, [
                  (b(!0), C(de, null, Me(H.labels, (J, se) => (b(), C("span", {
                    key: J,
                    class: _e(["wf-label-chip", se >= 2 && "wf-label-chip--overflow"])
                  }, [
                    v("span", {
                      class: "wf-label-chip-text",
                      title: J
                    }, j(J), 9, N0)
                  ], 2))), 128)),
                  H.labels.length > 2 ? (b(), C("button", {
                    key: 0,
                    type: "button",
                    class: "wf-label-more",
                    title: H.labels.slice(2).join(", "),
                    disabled: !!H.deleting_at || l.value === H.id,
                    onClick: Re((J) => w(H.id, J), ["stop"])
                  }, "+" + j(H.labels.length - 2), 9, I0)) : (b(), C("button", {
                    key: 1,
                    type: "button",
                    class: _e(["wf-label-add-inline", { "wf-label-add-inline--empty": !H.labels.length }]),
                    disabled: !!H.deleting_at || l.value === H.id,
                    onClick: Re((J) => w(H.id, J), ["stop"])
                  }, [
                    B(f(re), {
                      icon: "tabler:plus",
                      "aria-hidden": "true"
                    }),
                    H.labels.length ? Y("", !0) : (b(), C("span", T0, "Label"))
                  ], 10, M0))
                ])
              ]),
              v("div", {
                class: "wf-card-foot",
                onClick: L[2] || (L[2] = Re(() => {
                }, ["stop"]))
              }, [
                v("span", {
                  class: _e(["wf-card-run", `wf-card-run--${H.lastRun.present ? H.lastRun.tone : "none"}`]),
                  title: H.lastRun.title
                }, [
                  B(f(re), {
                    icon: H.lastRun.icon,
                    "aria-hidden": "true"
                  }, null, 8, ["icon"]),
                  v("span", null, j(H.lastRun.label), 1),
                  H.runs > 0 ? (b(), C("span", A0, "· " + j(H.runs) + " run" + j(H.runs === 1 ? "" : "s"), 1)) : Y("", !0)
                ], 10, O0),
                B(f(we), {
                  class: "wf-row-menu-btn",
                  disabled: !!H.deleting_at,
                  text: "",
                  rounded: "",
                  severity: "secondary",
                  "aria-label": `Actions for ${H.title}`,
                  onClick: Re((J) => R(H.id, J), ["stop"])
                }, {
                  default: le(() => [
                    B(f(re), {
                      icon: "tabler:dots-vertical",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }, 8, ["disabled", "aria-label", "onClick"])
              ])
            ], 42, m0))), 128))
          ]))
        ]))), 128))
      ]),
      B(eo, {
        open: u.value,
        "onUpdate:open": L[8] || (L[8] = (T) => u.value = T),
        anchor: s.value,
        align: "left",
        width: 310
      }, {
        default: le(() => [
          x.value ? (b(), C("div", {
            key: 0,
            class: "wf-popover",
            role: "dialog",
            "aria-label": `Labels for ${x.value.title}`,
            onClick: L[7] || (L[7] = Re(() => {
            }, ["stop"]))
          }, [
            v("div", D0, [
              v("span", P0, j(x.value.title), 1),
              v("button", {
                type: "button",
                class: "wf-pop-close",
                "aria-label": "Close labels",
                onClick: L[3] || (L[3] = (T) => u.value = !1)
              }, "×")
            ]),
            v("div", L0, "Assigned (" + j(x.value.labels.length) + ")", 1),
            v("div", B0, [
              (b(!0), C(de, null, Me(x.value.labels, (T) => (b(), C("span", {
                key: T,
                class: "wf-pop-chip is-selected"
              }, [
                v("span", null, j(T), 1),
                v("button", {
                  type: "button",
                  class: "wf-pop-chip-rm",
                  onClick: (H) => D(x.value, T)
                }, "×", 8, V0)
              ]))), 128)),
              x.value.labels.length ? Y("", !0) : (b(), C("span", F0, "No labels assigned"))
            ]),
            L[16] || (L[16] = v("div", { class: "wf-pop-sec" }, "Add label", -1)),
            B(f(ct), {
              ref_key: "labelInputRef",
              ref: c,
              modelValue: a.value,
              "onUpdate:modelValue": L[4] || (L[4] = (T) => a.value = T),
              class: "wf-pop-input",
              type: "text",
              placeholder: "Type label and press Enter…",
              onKeydown: [
                L[5] || (L[5] = nt(Re((T) => M(x.value), ["stop", "prevent"]), ["enter"])),
                L[6] || (L[6] = nt(Re((T) => u.value = !1, ["stop"]), ["escape"]))
              ]
            }, null, 8, ["modelValue"]),
            m.value.length ? (b(), C("div", z0, [
              (b(!0), C(de, null, Me(m.value, (T) => (b(), C("button", {
                key: T,
                type: "button",
                class: "wf-pop-chip",
                onClick: (H) => M(x.value, T)
              }, "+ " + j(T), 9, H0))), 128))
            ])) : Y("", !0)
          ], 8, R0)) : Y("", !0)
        ]),
        _: 1
      }, 8, ["open", "anchor"]),
      B(eo, {
        open: y.value,
        "onUpdate:open": L[14] || (L[14] = (T) => y.value = T),
        anchor: p.value,
        align: "right",
        width: 216
      }, {
        default: le(() => [
          $.value ? (b(), C("div", {
            key: 0,
            class: "wf-row-menu",
            role: "menu",
            "aria-label": "Workflow actions",
            onClick: L[13] || (L[13] = Re(() => {
            }, ["stop"]))
          }, [
            e.folders.length ? (b(), C(de, { key: 0 }, [
              L[19] || (L[19] = v("div", { class: "wf-row-menu-sec" }, "Move to folder", -1)),
              (b(!0), C(de, null, Me(e.folders, (T) => (b(), C("button", {
                key: T.id,
                type: "button",
                class: "wf-row-menu-item",
                role: "menuitem",
                onClick: (H) => {
                  o("move-to-folder", $.value.id, T.id), y.value = !1;
                }
              }, [
                v("span", {
                  class: _e(["wf-folder-dot", `wf-dot--${T.color}`]),
                  "aria-hidden": "true"
                }, null, 2),
                v("span", q0, j(T.name), 1),
                $.value.groupId === T.id ? (b(), ue(f(re), {
                  key: 0,
                  icon: "tabler:check",
                  class: "wf-menu-check",
                  "aria-hidden": "true"
                })) : Y("", !0)
              ], 8, U0))), 128)),
              v("button", {
                type: "button",
                class: "wf-row-menu-item",
                role: "menuitem",
                onClick: L[9] || (L[9] = (T) => {
                  o("move-to-folder", $.value.id, null), y.value = !1;
                })
              }, [
                L[17] || (L[17] = v("span", {
                  class: "wf-folder-dot wf-dot--slate",
                  "aria-hidden": "true"
                }, null, -1)),
                L[18] || (L[18] = v("span", { class: "wf-menu-grow" }, "Uncategorized", -1)),
                $.value.groupId ? Y("", !0) : (b(), ue(f(re), {
                  key: 0,
                  icon: "tabler:check",
                  class: "wf-menu-check",
                  "aria-hidden": "true"
                }))
              ]),
              L[20] || (L[20] = v("div", {
                class: "wf-row-menu-sep",
                role: "separator"
              }, null, -1))
            ], 64)) : Y("", !0),
            v("button", {
              type: "button",
              class: "wf-row-menu-item",
              role: "menuitem",
              onClick: L[10] || (L[10] = (T) => {
                o("share", $.value, p.value), y.value = !1;
              })
            }, [
              B(f(re), {
                icon: "tabler:share",
                "aria-hidden": "true"
              }),
              L[21] || (L[21] = v("span", null, "Share", -1))
            ]),
            L[23] || (L[23] = v("div", {
              class: "wf-row-menu-sep",
              role: "separator"
            }, null, -1)),
            v("button", {
              type: "button",
              class: "wf-row-menu-item",
              role: "menuitem",
              disabled: !$.value.status.published || h.value === $.value.id,
              onClick: L[11] || (L[11] = (T) => V($.value))
            }, [
              B(f(re), {
                icon: "tabler:download",
                "aria-hidden": "true"
              }),
              v("span", null, j(h.value === $.value.id ? "Exporting…" : "Export"), 1)
            ], 8, W0),
            L[24] || (L[24] = v("div", {
              class: "wf-row-menu-sep",
              role: "separator"
            }, null, -1)),
            v("button", {
              type: "button",
              class: "wf-row-menu-item wf-row-menu-item--danger",
              role: "menuitem",
              onClick: L[12] || (L[12] = (T) => {
                o("ask-delete", $.value, p.value), y.value = !1;
              })
            }, [
              B(f(re), {
                icon: "tabler:trash",
                "aria-hidden": "true"
              }),
              L[22] || (L[22] = v("span", null, "Delete", -1))
            ])
          ])) : Y("", !0)
        ]),
        _: 1
      }, 8, ["open", "anchor"])
    ], 64));
  }
}), G0 = { class: "kx-modal-head-icon" }, Y0 = { class: "kx-modal-body" }, X0 = { class: "kx-field" }, K0 = { class: "kx-field" }, Z0 = /* @__PURE__ */ Ce({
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
    async function p() {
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
        const { flowId: k } = await hb(y);
        i("open", k);
      } catch (k) {
        s.value = We(k, "Couldn’t import this Workflow.");
      } finally {
        r.value = !1;
      }
    }
    return (h, y) => (b(), ue(f(Ht), {
      visible: e.open,
      modal: !0,
      "dismissable-mask": !0,
      class: "kx-modal",
      pt: c,
      "aria-label": "Import Workflow",
      "onUpdate:visible": u
    }, {
      header: le(() => [
        v("span", G0, [
          B(f(re), {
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
        B(f(we), {
          severity: "secondary",
          text: "",
          onClick: y[1] || (y[1] = (k) => i("close"))
        }, {
          default: le(() => [...y[4] || (y[4] = [
            me("Cancel", -1)
          ])]),
          _: 1
        }),
        B(f(we), {
          disabled: r.value,
          loading: r.value,
          onClick: p
        }, {
          default: le(() => [
            r.value ? Y("", !0) : (b(), ue(f(re), {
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
        v("div", Y0, [
          v("div", X0, [
            B(f(Gw), {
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
                B(f(re), {
                  icon: "tabler:upload",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 512)
          ]),
          v("div", K0, [
            y[3] || (y[3] = v("label", { class: "kx-field-lbl" }, "Exported Workflow JSON", -1)),
            B(f(Ul), {
              modelValue: o.value,
              "onUpdate:modelValue": y[0] || (y[0] = (k) => o.value = k),
              class: "kx-input wf-import-text wf-mono",
              rows: "9",
              placeholder: '{ "title": "My Workflow", "spec": { … } }',
              "aria-label": "Exported Workflow JSON"
            }, null, 8, ["modelValue"])
          ]),
          s.value ? (b(), ue(f(Xe), {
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
}), Ds = "kickside-share";
function J0(e, t = "Workflow") {
  return {
    resource_id: e,
    access_url: `/api/v1/component-access/grants/${encodeURIComponent(e)}`,
    share_url: `/api/v1/component-access/share/${encodeURIComponent(e)}`,
    title: t.trim() || "Workflow"
  };
}
async function Ep(e, t, n, i, o) {
  if (e.innerHTML = "", !customElements.get(Ds))
    try {
      await jr(Ds, { timeoutMs: 8e3 });
    } catch (p) {
      const h = p instanceof Error && p.message ? p.message : "Could not load sharing dialog.";
      return o?.(h), i(), null;
    }
  const r = document.createElement(Ds);
  r.setAttribute("config", JSON.stringify(J0(t, n))), r.style.display = "block";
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
const Q0 = {
  key: 0,
  class: "wf-active-filters",
  role: "region",
  "aria-label": "Active filters"
}, ek = {
  key: 0,
  class: "wf-af-pill"
}, tk = ["aria-label", "onClick"], nk = { class: "kx-modal-head-icon" }, ok = {
  class: "kx-modal-head-text",
  style: { flex: "1" }
}, ik = { class: "kx-modal-head-title" }, rk = { class: "kx-modal-body" }, sk = { class: "kx-field" }, ak = { class: "kx-field" }, lk = {
  class: "wf-color-picker",
  role: "radiogroup",
  "aria-label": "Folder color"
}, uk = ["aria-label", "aria-checked", "onClick"], ck = { class: "kx-modal-head-icon" }, dk = { class: "kx-modal-body" }, fk = { class: "kx-field" }, pk = { class: "kx-field" }, hk = {
  key: 0,
  class: "wf-create-place"
}, vk = { class: "kx-modal-head-icon wf-del-icon" }, gk = { class: "kx-modal-body" }, mk = { class: "wf-del-note" }, yk = {
  key: 1,
  role: "status",
  "aria-label": "Loading Workflows"
}, wk = {
  class: "wf-list-skeleton",
  "aria-hidden": "true"
}, bk = {
  key: 2,
  class: "kx-empty",
  role: "alert"
}, kk = { class: "kx-empty-sub" }, _k = {
  key: 3,
  class: "kx-empty"
}, $k = { class: "kx-empty-ico" }, Ek = {
  key: 4,
  class: "kx-empty"
}, xk = { class: "kx-empty-ico" }, Sk = { class: "kx-empty-sub" }, vc = "kickside.workflows.collapsedGroups", Ck = /* @__PURE__ */ Ce({
  __name: "WorkflowList",
  emits: ["open"],
  setup(e, { emit: t }) {
    const n = t, i = Gf(), o = W(() => {
      const ge = i.value || {};
      return (typeof ge.parentId == "string" ? ge.parentId : "").trim();
    });
    function r() {
      try {
        const ge = localStorage.getItem(vc);
        if (!ge) return /* @__PURE__ */ new Set();
        const ie = JSON.parse(ge);
        return Array.isArray(ie) ? new Set(ie.map(String)) : /* @__PURE__ */ new Set();
      } catch {
        return /* @__PURE__ */ new Set();
      }
    }
    function s(ge) {
      try {
        localStorage.setItem(vc, JSON.stringify([...ge]));
      } catch {
      }
    }
    const a = G([]), l = G([]), c = G(!0), u = G(""), d = G(!1), p = W(() => c.value && a.value.length === 0), h = G(""), y = G(""), k = G(""), g = G([]), E = G(null), x = G("folder"), $ = G("list"), m = G(r()), I = G(""), w = G(""), P = G(!1), M = G(!1), D = G(!1), R = G(!1), V = G(null), O = G(""), Z = G("coral"), _ = G(!1), N = ["coral", "blue", "emerald", "amber", "violet", "slate"], S = G(null), L = G(null), T = G(null), H = G(null), J = G(null);
    let se = 0;
    function ce(ge = null) {
      se += 1;
      const ie = T.value?.getRootNode();
      H.value = ie?.activeElement instanceof HTMLElement ? ie.activeElement : null, J.value = ge;
    }
    async function Q() {
      const ge = se, ie = H.value, ve = J.value;
      await Ue();
      const Ke = T.value?.getRootNode();
      await mp({
        root: Ke ?? null,
        target: ie,
        fallback: ve,
        isCurrent: () => ge === se
      }) && (se += 1, H.value = null, J.value = null);
    }
    const oe = new Ib({
      createWorkflow: (ge, ie) => Iw(ge, ie),
      applyScaffold: (ge) => sp(ge, Ob()).then(() => {
      }),
      setLabels: (ge, ie) => jl(ge, ie).then(() => {
      }),
      deleteWorkflow: (ge) => tc(ge)
    }), ne = W(() => $b(a.value)), ee = W(() => Cb(ne.value)), K = W(() => {
      const ge = /* @__PURE__ */ new Map();
      for (const ie of ne.value)
        for (const ve of ie.labels) {
          const Ke = ve.toLowerCase(), Je = ge.get(Ke);
          Je ? Je.count += 1 : ge.set(Ke, { label: ve, count: 1 });
        }
      return [...ge.values()].sort((ie, ve) => ve.count - ie.count || ie.label.localeCompare(ve.label, void 0, { sensitivity: "base" }));
    }), F = W(() => {
      const ge = k.value.trim().toLowerCase();
      return ne.value.filter((ie) => {
        if (E.value && ie.status.filterKey !== E.value) return !1;
        if (g.value.length > 0) {
          const ve = new Set(ie.labels.map((Ke) => Ke.toLowerCase()));
          for (const Ke of g.value)
            if (!ve.has(Ke.toLowerCase())) return !1;
        }
        return !(ge && !`${ie.title} ${ie.description} ${ie.groupName} ${ie.labels.join(" ")} ${ie.id}`.toLowerCase().includes(ge));
      });
    }), ae = W(() => !!E.value || g.value.length > 0);
    function ye(ge) {
      if (!ge.length) return "Empty — drop workflows here";
      const ie = ge.filter((Ke) => Ke.status.published).length, ve = ge.length - ie;
      return [ie > 0 ? `${ie} published` : "", ve > 0 ? `${ve} draft` : ""].filter(Boolean).join(" · ");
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
        return Eb(F.value, l.value, ge);
      }
      return x.value === "status" ? xb(F.value) : Nb(F.value).map((ge) => ({
        key: `label:${ge.key}`,
        folderId: void 0,
        header: ge.header,
        color: ge.key === Ja ? "slate" : "coral",
        empty: ge.key === Ja,
        editable: !1,
        rows: ge.rows
      }));
    }), be = W(() => !(x.value === "flat" || x.value === "folder" && l.value.length === 0)), xe = W(() => {
      if (!be.value)
        return F.value.map((ie) => ({ kind: "row", key: ie.id, row: ie }));
      const ge = [];
      for (const ie of Te.value) {
        const ve = m.value.has(ie.key);
        if (ge.push({
          kind: "header",
          key: ie.key,
          header: ie.header,
          empty: ie.empty,
          count: ie.rows.length,
          color: ie.color,
          folderId: ie.folderId,
          editable: ie.editable,
          summary: ye(ie.rows),
          collapsed: ve
        }), !ve)
          for (const Ke of ie.rows)
            ge.push({ kind: "row", key: `${ie.key}:${Ke.id}`, row: Ke });
      }
      return ge;
    }), q = W(() => a.value.length);
    function U(ge) {
      const ie = new Set(m.value);
      ie.has(ge) ? ie.delete(ge) : ie.add(ge), m.value = ie, s(ie);
    }
    function A(ge, ie) {
      a.value = a.value.map((ve) => ve.id === ge ? { ...ve, labels: ie } : ve);
    }
    async function z(ge, ie) {
      h.value = "";
      const ve = ie ? l.value.find((Je) => Je.id === ie) ?? null : null, Ke = a.value;
      a.value = a.value.map(
        (Je) => Je.id === ge ? {
          ...Je,
          group_id: ie,
          group_name: ve?.name ?? void 0,
          group_color: ve?.color ?? void 0
        } : Je
      );
      try {
        await Ew(ge, ie);
      } catch (Je) {
        a.value = Ke, h.value = We(Je, "Couldn’t move this Workflow.");
      }
    }
    function X() {
      ce(), V.value = null, O.value = "", Z.value = "coral", h.value = "", R.value = !0;
    }
    function he(ge) {
      const ie = l.value.find((ve) => ve.id === ge);
      ie && (ce(), V.value = ie.id, O.value = ie.name, Z.value = ie.color, h.value = "", R.value = !0);
    }
    function $e() {
      R.value = !1, Q();
    }
    async function Ie() {
      const ge = O.value.trim();
      if (!(!ge || _.value)) {
        _.value = !0, h.value = "";
        try {
          if (V.value) {
            const ie = await xw(V.value, { name: ge, color: Z.value });
            l.value = l.value.map((ve) => ve.id === ie.id ? { ...ve, ...ie } : ve), a.value = a.value.map(
              (ve) => ve.group_id === ie.id ? { ...ve, group_name: ie.name, group_color: ie.color } : ve
            );
          } else {
            const ie = await Sw(ge, Z.value);
            l.value = [...l.value, ie], x.value = "folder";
          }
          R.value = !1;
        } catch (ie) {
          h.value = We(ie, "Couldn’t save folder.");
        } finally {
          _.value = !1;
        }
      }
    }
    async function ke(ge) {
      h.value = "";
      try {
        await Cw(ge), l.value = l.value.filter((ie) => ie.id !== ge), a.value = a.value.map(
          (ie) => ie.group_id === ge ? { ...ie, group_id: null, group_name: void 0, group_color: void 0 } : ie
        );
      } catch (ie) {
        h.value = We(ie, "Couldn’t delete folder.");
      }
    }
    function Oe() {
      E.value = null, g.value = [];
    }
    function De(ge) {
      g.value = g.value.filter((ie) => ie.toLowerCase() !== ge.toLowerCase());
    }
    const Ve = gw();
    async function lt() {
      const ge = Ve();
      c.value = !0, u.value = "";
      try {
        const ie = await Bl({ includeInterfaces: !1, includePreviews: !0, limit: 100 });
        if (!ge()) return;
        a.value = ie, d.value = !0;
        const ve = await Nw().catch(() => null);
        ge() && ve && (l.value = ve.groups);
      } catch (ie) {
        ge() && (u.value = We(ie, "Couldn’t load your Workflows."));
      } finally {
        ge() && (c.value = !1);
      }
    }
    const ft = W(() => !!I.value.trim() && !P.value);
    function go() {
      ce(), I.value = "", w.value = "", h.value = "", M.value = !0;
    }
    function jn() {
      M.value = !1, Q(), oe.pendingDraftId && oe.abandon().then(lt);
    }
    async function Sn() {
      if (!M.value || P.value) return;
      const ge = I.value.trim();
      if (!ge) {
        h.value = "Name your Workflow first.";
        return;
      }
      P.value = !0, h.value = "";
      try {
        const ie = await oe.create(ge, w.value, o.value || void 0);
        M.value = !1, n("open", ie, ge);
      } catch (ie) {
        h.value = We(ie, "Couldn’t create the Workflow.");
      } finally {
        P.value = !1;
      }
    }
    const cn = G(null), dn = G(!1), fn = G(!1), mo = {
      header: { class: "kx-modal-head" },
      content: { style: "padding: 0" },
      footer: { class: "kx-modal-foot" }
    };
    function ps() {
      ce(), D.value = !0;
    }
    function hs() {
      D.value = !1, Q();
    }
    function _i(ge) {
      const ie = Array.from(T.value?.querySelectorAll("button[aria-label]") ?? []).find((ve) => ve.getAttribute("aria-label") === `Actions for ${ge.title}`) ?? null;
      ce(ie), fn.value = !1, cn.value = ge;
    }
    function $i() {
      fn.value = !1, cn.value = null, Q();
    }
    async function vs() {
      fn.value && (fn.value = !1, await Ue(), T.value?.querySelector('button[aria-label^="Actions for"]')?.focus(), se += 1, H.value = null, J.value = null);
    }
    async function gs() {
      const ge = cn.value;
      if (!(!ge || dn.value)) {
        dn.value = !0, h.value = "";
        try {
          await tc(ge.id), ys(ge.id), await lt(), fn.value = !0, cn.value = null;
        } catch (ie) {
          h.value = We(ie, "Couldn’t delete this Workflow.");
        } finally {
          dn.value = !1;
        }
      }
    }
    let Rt = null, Cn = 0, Nn = !0;
    async function Ei(ge) {
      const ie = Array.from(T.value?.querySelectorAll("button[aria-label]") ?? []).find((Je) => Je.getAttribute("aria-label") === `Actions for ${ge.title}`) ?? null;
      ce(ie), Rt?.dispose(), Rt = null;
      const ve = ++Cn;
      if (S.value = ge, await Ue(), !Nn || ve !== Cn || !L.value) return;
      const Ke = await Ep(L.value, ge.id, ge.title, ms, (Je) => {
        h.value = Je;
      });
      if (!Nn || ve !== Cn || !S.value) {
        Ke?.dispose();
        return;
      }
      Rt = Ke;
    }
    function ms() {
      Cn++, Rt?.dispose(), Rt = null, S.value = null, Q();
    }
    rt(() => {
      Nn = !1, Cn++, Rt?.dispose(), Rt = null;
    });
    function xi(ge) {
      const ie = a.value.find((ve) => ve.id === ge);
      n("open", ge, ie?.title);
    }
    Yf(lt);
    const { acceptDeletion: ys } = fb(a, (ge) => ge.id, void 0, lt);
    return (ge, ie) => (b(), C("div", {
      ref_key: "rootEl",
      ref: T,
      class: "wf-list kx"
    }, [
      B(Xb, {
        "total-count": d.value ? q.value : null,
        "filtered-count": d.value ? F.value.length : null,
        "label-counts": K.value,
        "label-vocab": ee.value,
        q: k.value,
        "onUpdate:q": ie[0] || (ie[0] = (ve) => k.value = ve),
        "selected-labels": g.value,
        "onUpdate:selectedLabels": ie[1] || (ie[1] = (ve) => g.value = ve),
        "status-filter": E.value,
        "onUpdate:statusFilter": ie[2] || (ie[2] = (ve) => E.value = ve),
        "group-by": x.value,
        "onUpdate:groupBy": ie[3] || (ie[3] = (ve) => x.value = ve),
        "view-mode": $.value,
        "onUpdate:viewMode": ie[4] || (ie[4] = (ve) => $.value = ve),
        onCreateFolder: X,
        onImport: ps,
        onCreate: go
      }, null, 8, ["total-count", "filtered-count", "label-counts", "label-vocab", "q", "selected-labels", "status-filter", "group-by", "view-mode"]),
      ae.value ? (b(), C("div", Q0, [
        ie[19] || (ie[19] = v("span", { class: "wf-af-label" }, "Active filters:", -1)),
        E.value ? (b(), C("span", ek, [
          v("span", null, "Status: " + j(E.value === "published" ? "Published" : E.value === "edits" ? "Draft edits" : "Draft"), 1),
          v("button", {
            type: "button",
            "aria-label": "Clear status filter",
            onClick: ie[5] || (ie[5] = (ve) => E.value = null)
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
            onClick: (Ke) => De(ve)
          }, "×", 8, tk)
        ]))), 128)),
        v("button", {
          type: "button",
          class: "wf-af-clear",
          onClick: Oe
        }, "Clear all")
      ])) : Y("", !0),
      h.value ? (b(), ue(f(Xe), {
        key: 1,
        class: "wf-banner",
        severity: "error",
        onClose: ie[6] || (ie[6] = (ve) => h.value = "")
      }, {
        default: le(() => [
          me(j(h.value), 1)
        ]),
        _: 1
      })) : Y("", !0),
      y.value ? (b(), ue(f(Xe), {
        key: 2,
        class: "wf-banner",
        severity: "error",
        onClose: ie[7] || (ie[7] = (ve) => y.value = "")
      }, {
        default: le(() => [
          me(j(y.value), 1)
        ]),
        _: 1
      })) : Y("", !0),
      B(f(Ht), {
        visible: R.value,
        modal: !0,
        "dismissable-mask": !0,
        class: "kx-modal",
        pt: mo,
        "aria-label": V.value ? "Rename Folder" : "New Folder",
        "onUpdate:visible": ie[9] || (ie[9] = (ve) => {
          ve || $e();
        })
      }, {
        header: le(() => [
          v("span", nk, [
            B(f(re), {
              icon: "tabler:folder-plus",
              "aria-hidden": "true"
            })
          ]),
          v("div", ok, [
            v("div", ik, j(V.value ? "Rename folder" : "New workflow folder"), 1),
            ie[20] || (ie[20] = v("div", { class: "kx-modal-head-sub" }, "Group related workflows together. Deleting a folder keeps its workflows.", -1))
          ])
        ]),
        footer: le(() => [
          B(f(we), {
            severity: "secondary",
            text: "",
            onClick: $e
          }, {
            default: le(() => [...ie[23] || (ie[23] = [
              me("Cancel", -1)
            ])]),
            _: 1
          }),
          B(f(we), {
            disabled: !O.value.trim() || _.value,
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
          v("div", rk, [
            v("div", sk, [
              ie[21] || (ie[21] = v("label", { class: "kx-field-lbl" }, "Folder name", -1)),
              B(f(ct), {
                modelValue: O.value,
                "onUpdate:modelValue": ie[8] || (ie[8] = (ve) => O.value = ve),
                class: "kx-input",
                type: "text",
                placeholder: "e.g. Revenue & Deal Desk",
                "aria-label": "Folder name",
                autofocus: "",
                onKeydown: nt(Ie, ["enter"])
              }, null, 8, ["modelValue"])
            ]),
            v("div", ak, [
              ie[22] || (ie[22] = v("label", { class: "kx-field-lbl" }, "Color marker", -1)),
              v("div", lk, [
                (b(), C(de, null, Me(N, (ve) => v("button", {
                  key: ve,
                  type: "button",
                  class: _e(["wf-color-opt", [`wf-dot--${ve}`, Z.value === ve && "is-selected"]]),
                  "aria-label": ve,
                  "aria-checked": Z.value === ve,
                  role: "radio",
                  onClick: (Ke) => Z.value = ve
                }, null, 10, uk)), 64))
              ])
            ])
          ])
        ]),
        _: 1
      }, 8, ["visible", "aria-label"]),
      B(f(Ht), {
        visible: M.value,
        modal: !0,
        "dismissable-mask": !0,
        class: "kx-modal",
        pt: mo,
        "aria-label": "New Workflow",
        "onUpdate:visible": ie[12] || (ie[12] = (ve) => {
          ve || jn();
        })
      }, {
        header: le(() => [
          v("span", ck, [
            B(f(re), {
              icon: "tabler:route",
              "aria-hidden": "true"
            })
          ]),
          ie[24] || (ie[24] = v("div", {
            class: "kx-modal-head-text",
            style: { flex: "1" }
          }, [
            v("div", { class: "kx-modal-head-title" }, "New Workflow"),
            v("div", { class: "kx-modal-head-sub" }, "Start with inputs and a result. Add an Error exit only when you need one.")
          ], -1))
        ]),
        footer: le(() => [
          B(f(we), {
            severity: "secondary",
            text: "",
            onClick: jn
          }, {
            default: le(() => [...ie[28] || (ie[28] = [
              me("Cancel", -1)
            ])]),
            _: 1
          }),
          B(f(we), {
            disabled: !ft.value,
            loading: P.value,
            onClick: Sn
          }, {
            default: le(() => [
              P.value ? Y("", !0) : (b(), ue(f(re), {
                key: 0,
                icon: "tabler:check",
                "aria-hidden": "true"
              })),
              ie[29] || (ie[29] = v("span", null, "Create", -1))
            ]),
            _: 1
          }, 8, ["disabled", "loading"])
        ]),
        default: le(() => [
          v("div", dk, [
            v("div", fk, [
              ie[25] || (ie[25] = v("label", { class: "kx-field-lbl" }, "Name", -1)),
              B(f(ct), {
                modelValue: I.value,
                "onUpdate:modelValue": ie[10] || (ie[10] = (ve) => I.value = ve),
                class: "kx-input",
                type: "text",
                placeholder: "Name your Workflow",
                "aria-label": "Workflow name",
                autofocus: "",
                onKeydown: nt(Sn, ["enter"])
              }, null, 8, ["modelValue"])
            ]),
            v("div", pk, [
              ie[26] || (ie[26] = v("label", { class: "kx-field-lbl" }, [
                me("Label "),
                v("span", { class: "kx-field-opt" }, "optional")
              ], -1)),
              B(f(ct), {
                modelValue: w.value,
                "onUpdate:modelValue": ie[11] || (ie[11] = (ve) => w.value = ve),
                class: "kx-input",
                type: "text",
                placeholder: "e.g. sales",
                "aria-label": "Workflow label",
                onKeydown: nt(Sn, ["enter"])
              }, null, 8, ["modelValue"])
            ]),
            o.value ? (b(), C("p", hk, [
              B(f(re), {
                icon: "tabler:folder",
                "aria-hidden": "true"
              }),
              ie[27] || (ie[27] = v("span", null, "Placed in the selected folder.", -1))
            ])) : Y("", !0)
          ])
        ]),
        _: 1
      }, 8, ["visible"]),
      B(Z0, {
        open: D.value,
        onClose: hs,
        onOpen: ie[13] || (ie[13] = (ve) => n("open", ve))
      }, null, 8, ["open"]),
      B(f(Ht), {
        visible: !!cn.value,
        modal: !0,
        "dismissable-mask": !0,
        class: "kx-modal wf-del-modal",
        pt: mo,
        "aria-label": "Delete Workflow",
        "onUpdate:visible": ie[14] || (ie[14] = (ve) => {
          ve || $i();
        }),
        onAfterHide: vs
      }, {
        header: le(() => [
          v("span", vk, [
            B(f(re), {
              icon: "tabler:trash",
              "aria-hidden": "true"
            })
          ]),
          ie[30] || (ie[30] = v("div", {
            class: "kx-modal-head-text",
            style: { flex: "1" }
          }, [
            v("div", { class: "kx-modal-head-title" }, "Delete Workflow"),
            v("div", { class: "kx-modal-head-sub" }, "This removes the Workflow and its history. It can’t be undone.")
          ], -1))
        ]),
        footer: le(() => [
          B(f(we), {
            severity: "secondary",
            text: "",
            onClick: $i
          }, {
            default: le(() => [...ie[33] || (ie[33] = [
              me("Cancel", -1)
            ])]),
            _: 1
          }),
          B(f(we), {
            severity: "danger",
            disabled: dn.value,
            loading: dn.value,
            onClick: gs
          }, {
            default: le(() => [
              dn.value ? Y("", !0) : (b(), ue(f(re), {
                key: 0,
                icon: "tabler:trash",
                "aria-hidden": "true"
              })),
              ie[34] || (ie[34] = v("span", null, "Delete", -1))
            ]),
            _: 1
          }, 8, ["disabled", "loading"])
        ]),
        default: le(() => [
          v("div", gk, [
            v("p", mk, [
              ie[31] || (ie[31] = me("Delete ", -1)),
              v("strong", null, j(cn.value?.title), 1),
              ie[32] || (ie[32] = me("?", -1))
            ])
          ])
        ]),
        _: 1
      }, 8, ["visible"]),
      v("main", {
        class: _e(["kx-body", { "kx-body--state": !p.value && !F.value.length }])
      }, [
        u.value && a.value.length ? (b(), ue(f(Xe), {
          key: 0,
          class: "wf-banner",
          severity: "error"
        }, {
          default: le(() => [
            me(j(u.value) + " ", 1),
            B(f(we), {
              label: "Retry",
              size: "small",
              text: "",
              onClick: lt
            })
          ]),
          _: 1
        })) : Y("", !0),
        p.value ? (b(), C("div", yk, [
          v("div", wk, [
            (b(), C(de, null, Me(3, (ve) => v("div", {
              key: ve,
              class: "wf-list-skeleton-row"
            }, [
              B(f(Qu), {
                width: "2rem",
                height: "2rem",
                animation: "none"
              }),
              B(f(Qu), {
                width: "min(12rem, 45%)",
                height: "0.875rem",
                animation: "none"
              })
            ])), 64))
          ])
        ])) : u.value && !a.value.length ? (b(), C("div", bk, [
          ie[35] || (ie[35] = v("p", { class: "kx-empty-title" }, "Couldn’t load Workflows", -1)),
          v("p", kk, j(u.value), 1),
          B(f(we), {
            label: "Retry",
            onClick: lt
          })
        ])) : !F.value.length && !k.value.trim() && !ae.value ? (b(), C("div", _k, [
          v("div", $k, [
            B(f(re), {
              icon: "tabler:route",
              "aria-hidden": "true"
            })
          ]),
          ie[36] || (ie[36] = v("p", { class: "kx-empty-title" }, "No Workflows yet", -1)),
          ie[37] || (ie[37] = v("p", { class: "kx-empty-sub" }, "Create a Workflow from typed Blocks, then publish it when it’s ready.", -1))
        ])) : F.value.length ? $.value === "cards" ? (b(), ue(j0, {
          key: 5,
          sections: Te.value,
          "collapsed-keys": m.value,
          folders: l.value,
          "all-labels": ee.value,
          draggable: x.value === "folder" && l.value.length > 0,
          "show-headers": be.value,
          onOpen: xi,
          onLabelsSaved: A,
          onLabelError: ie[15] || (ie[15] = (ve) => y.value = ve),
          onExportError: ie[16] || (ie[16] = (ve) => h.value = ve),
          onShare: Ei,
          onAskDelete: _i,
          onToggleGroup: U,
          onMoveToFolder: z,
          onRenameFolder: he,
          onDeleteFolder: ke
        }, null, 8, ["sections", "collapsed-keys", "folders", "all-labels", "draggable", "show-headers"])) : (b(), ue(l0, {
          key: 6,
          items: xe.value,
          folders: l.value,
          "all-labels": ee.value,
          "show-folder-col": x.value !== "folder" && l.value.length > 0,
          draggable: x.value === "folder" && l.value.length > 0,
          onOpen: xi,
          onLabelsSaved: A,
          onLabelError: ie[17] || (ie[17] = (ve) => y.value = ve),
          onExportError: ie[18] || (ie[18] = (ve) => h.value = ve),
          onShare: Ei,
          onAskDelete: _i,
          onToggleGroup: U,
          onMoveToFolder: z,
          onRenameFolder: he,
          onDeleteFolder: ke
        }, null, 8, ["items", "folders", "all-labels", "show-folder-col", "draggable"])) : (b(), C("div", Ek, [
          v("div", xk, [
            B(f(re), {
              icon: "tabler:search",
              "aria-hidden": "true"
            })
          ]),
          ie[38] || (ie[38] = v("p", { class: "kx-empty-title" }, "No matching Workflows", -1)),
          v("p", Sk, j(ae.value ? "Try clearing one of your active status or label filters." : `Nothing matches "${k.value}".`), 1),
          ae.value ? (b(), ue(f(we), {
            key: 0,
            severity: "secondary",
            outlined: "",
            label: "Clear filters",
            onClick: Oe
          })) : Y("", !0)
        ]))
      ], 2),
      S.value ? (b(), C("div", {
        key: 3,
        ref_key: "shareHost",
        ref: L
      }, null, 512)) : Y("", !0)
    ], 512));
  }
});
function Xo(e) {
  return Xf() ? (Ji(e), !0) : !1;
}
function en(e) {
  return typeof e == "function" ? e() : f(e);
}
const Nk = typeof window < "u" && typeof document < "u", Ik = (e) => typeof e < "u", Mk = Object.prototype.toString, Tk = (e) => Mk.call(e) === "[object Object]", Ok = () => {
};
function Ak(e, t) {
  function n(...i) {
    return new Promise((o, r) => {
      Promise.resolve(e(() => t.apply(this, i), { fn: t, thisArg: this, args: i })).then(o).catch(r);
    });
  }
  return n;
}
const xp = (e) => e();
function Rk(e = xp) {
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
  return { isActive: fw(t), pause: n, resume: i, eventFilter: o };
}
function gc(e, t = !1, n = "Timeout") {
  return new Promise((i, o) => {
    setTimeout(t ? () => o(n) : i, e);
  });
}
function Dk(e, t, n = {}) {
  const {
    eventFilter: i = xp,
    ...o
  } = n;
  return Ne(
    e,
    Ak(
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
  } = n, { eventFilter: r, pause: s, resume: a, isActive: l } = Rk(i);
  return { stop: Dk(
    e,
    t,
    {
      ...o,
      eventFilter: r
    }
  ), pause: s, resume: a, isActive: l };
}
function Pk(e, t = {}) {
  if (!Pl(e))
    return cw(e);
  const n = Array.isArray(e.value) ? Array.from({ length: e.value.length }) : {};
  for (const i in e.value)
    n[i] = dw(() => ({
      get() {
        return e.value[i];
      },
      set(o) {
        var r;
        if ((r = en(t.replaceRef)) != null ? r : !0)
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
  function n(d, { flush: p = "sync", deep: h = !1, timeout: y, throwOnTimeout: k } = {}) {
    let g = null;
    const x = [new Promise(($) => {
      g = Ne(
        e,
        (m) => {
          d(m) !== t && (g?.(), $(m));
        },
        {
          flush: p,
          deep: h,
          immediate: !0
        }
      );
    })];
    return y != null && x.push(
      gc(y, k).then(() => en(e)).finally(() => g?.())
    ), Promise.race(x);
  }
  function i(d, p) {
    if (!Pl(d))
      return n((m) => m === d, p);
    const { flush: h = "sync", deep: y = !1, timeout: k, throwOnTimeout: g } = p ?? {};
    let E = null;
    const $ = [new Promise((m) => {
      E = Ne(
        [e, d],
        ([I, w]) => {
          t !== (I === w) && (E?.(), m(I));
        },
        {
          flush: h,
          deep: y,
          immediate: !0
        }
      );
    })];
    return k != null && $.push(
      gc(k, g).then(() => en(e)).finally(() => (E?.(), en(e)))
    ), Promise.race($);
  }
  function o(d) {
    return n((p) => !!p, d);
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
  function l(d, p) {
    return n((h) => {
      const y = Array.from(h);
      return y.includes(d) || y.includes(en(d));
    }, p);
  }
  function c(d) {
    return u(1, d);
  }
  function u(d = 1, p) {
    let h = -1;
    return n(() => (h += 1, h >= d), p);
  }
  return Array.isArray(en(e)) ? {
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
function Lk(e) {
  var t;
  const n = en(e);
  return (t = n?.$el) != null ? t : n;
}
const Sp = Nk ? window : void 0;
function Cp(...e) {
  let t, n, i, o;
  if (typeof e[0] == "string" || Array.isArray(e[0]) ? ([n, i, o] = e, t = Sp) : [t, n, i, o] = e, !t)
    return Ok;
  Array.isArray(n) || (n = [n]), Array.isArray(i) || (i = [i]);
  const r = [], s = () => {
    r.forEach((u) => u()), r.length = 0;
  }, a = (u, d, p, h) => (u.addEventListener(d, p, h), () => u.removeEventListener(d, p, h)), l = Ne(
    () => [Lk(t), en(o)],
    ([u, d]) => {
      if (s(), !u)
        return;
      const p = Tk(d) ? { ...d } : d;
      r.push(
        ...n.flatMap((h) => i.map((y) => a(u, h, y, p)))
      );
    },
    { immediate: !0, flush: "post" }
  ), c = () => {
    l(), s();
  };
  return Xo(c), c;
}
function Bk(e) {
  return typeof e == "function" ? e : typeof e == "string" ? (t) => t.key === e : Array.isArray(e) ? (t) => e.includes(t.key) : () => !0;
}
function mc(...e) {
  let t, n, i = {};
  e.length === 3 ? (t = e[0], n = e[1], i = e[2]) : e.length === 2 ? typeof e[1] == "object" ? (t = !0, n = e[0], i = e[1]) : (t = e[0], n = e[1]) : (t = !0, n = e[0]);
  const {
    target: o = Sp,
    eventName: r = "keydown",
    passive: s = !1,
    dedupe: a = !1
  } = i, l = Bk(t);
  return Cp(o, r, (u) => {
    u.repeat && en(a) || l(u) && n(u);
  }, s);
}
function Vk(e) {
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
    shouldEmit: p
  } = i, h = Wn(), y = n || h?.emit || ((o = h?.$emit) == null ? void 0 : o.bind(h)) || ((s = (r = h?.proxy) == null ? void 0 : r.$emit) == null ? void 0 : s.bind(h?.proxy));
  let k = c;
  t || (t = "modelValue"), k = k || `update:${t.toString()}`;
  const g = ($) => a ? typeof a == "function" ? a($) : Vk($) : $, E = () => Ik(e[t]) ? g(e[t]) : d, x = ($) => {
    p ? p($) && y(k, $) : y(k, $);
  };
  if (l) {
    const $ = E(), m = G($);
    let I = !1;
    return Ne(
      () => e[t],
      (w) => {
        I || (I = !0, m.value = g(w), Ue(() => I = !1));
      }
    ), Ne(
      m,
      (w) => {
        !I && (w !== e[t] || u) && x(w);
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
var Fk = { value: () => {
} };
function Zr() {
  for (var e = 0, t = arguments.length, n = {}, i; e < t; ++e) {
    if (!(i = arguments[e] + "") || i in n || /[\s.]/.test(i))
      throw new Error("illegal type: " + i);
    n[i] = [];
  }
  return new tr(n);
}
function tr(e) {
  this._ = e;
}
function zk(e, t) {
  return e.trim().split(/^|\s+/).map(function(n) {
    var i = "", o = n.indexOf(".");
    if (o >= 0 && (i = n.slice(o + 1), n = n.slice(0, o)), n && !t.hasOwnProperty(n))
      throw new Error("unknown type: " + n);
    return { type: n, name: i };
  });
}
tr.prototype = Zr.prototype = {
  constructor: tr,
  on: function(e, t) {
    var n = this._, i = zk(e + "", n), o, r = -1, s = i.length;
    if (arguments.length < 2) {
      for (; ++r < s; )
        if ((o = (e = i[r]).type) && (o = Hk(n[o], e.name)))
          return o;
      return;
    }
    if (t != null && typeof t != "function")
      throw new Error("invalid callback: " + t);
    for (; ++r < s; )
      if (o = (e = i[r]).type)
        n[o] = yc(n[o], e.name, t);
      else if (t == null)
        for (o in n)
          n[o] = yc(n[o], e.name, null);
    return this;
  },
  copy: function() {
    var e = {}, t = this._;
    for (var n in t)
      e[n] = t[n].slice();
    return new tr(e);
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
function Hk(e, t) {
  for (var n = 0, i = e.length, o; n < i; ++n)
    if ((o = e[n]).name === t)
      return o.value;
}
function yc(e, t, n) {
  for (var i = 0, o = e.length; i < o; ++i)
    if (e[i].name === t) {
      e[i] = Fk, e = e.slice(0, i).concat(e.slice(i + 1));
      break;
    }
  return n != null && e.push({ name: t, value: n }), e;
}
var nl = "http://www.w3.org/1999/xhtml";
const wc = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: nl,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};
function Jr(e) {
  var t = e += "", n = t.indexOf(":");
  return n >= 0 && (t = e.slice(0, n)) !== "xmlns" && (e = e.slice(n + 1)), wc.hasOwnProperty(t) ? { space: wc[t], local: e } : e;
}
function Uk(e) {
  return function() {
    var t = this.ownerDocument, n = this.namespaceURI;
    return n === nl && t.documentElement.namespaceURI === nl ? t.createElement(e) : t.createElementNS(n, e);
  };
}
function qk(e) {
  return function() {
    return this.ownerDocument.createElementNS(e.space, e.local);
  };
}
function Np(e) {
  var t = Jr(e);
  return (t.local ? qk : Uk)(t);
}
function Wk() {
}
function Xl(e) {
  return e == null ? Wk : function() {
    return this.querySelector(e);
  };
}
function jk(e) {
  typeof e != "function" && (e = Xl(e));
  for (var t = this._groups, n = t.length, i = new Array(n), o = 0; o < n; ++o)
    for (var r = t[o], s = r.length, a = i[o] = new Array(s), l, c, u = 0; u < s; ++u)
      (l = r[u]) && (c = e.call(l, l.__data__, u, r)) && ("__data__" in l && (c.__data__ = l.__data__), a[u] = c);
  return new wt(i, this._parents);
}
function Gk(e) {
  return e == null ? [] : Array.isArray(e) ? e : Array.from(e);
}
function Yk() {
  return [];
}
function Ip(e) {
  return e == null ? Yk : function() {
    return this.querySelectorAll(e);
  };
}
function Xk(e) {
  return function() {
    return Gk(e.apply(this, arguments));
  };
}
function Kk(e) {
  typeof e == "function" ? e = Xk(e) : e = Ip(e);
  for (var t = this._groups, n = t.length, i = [], o = [], r = 0; r < n; ++r)
    for (var s = t[r], a = s.length, l, c = 0; c < a; ++c)
      (l = s[c]) && (i.push(e.call(l, l.__data__, c, s)), o.push(l));
  return new wt(i, o);
}
function Mp(e) {
  return function() {
    return this.matches(e);
  };
}
function Tp(e) {
  return function(t) {
    return t.matches(e);
  };
}
var Zk = Array.prototype.find;
function Jk(e) {
  return function() {
    return Zk.call(this.children, e);
  };
}
function Qk() {
  return this.firstElementChild;
}
function e_(e) {
  return this.select(e == null ? Qk : Jk(typeof e == "function" ? e : Tp(e)));
}
var t_ = Array.prototype.filter;
function n_() {
  return Array.from(this.children);
}
function o_(e) {
  return function() {
    return t_.call(this.children, e);
  };
}
function i_(e) {
  return this.selectAll(e == null ? n_ : o_(typeof e == "function" ? e : Tp(e)));
}
function r_(e) {
  typeof e != "function" && (e = Mp(e));
  for (var t = this._groups, n = t.length, i = new Array(n), o = 0; o < n; ++o)
    for (var r = t[o], s = r.length, a = i[o] = [], l, c = 0; c < s; ++c)
      (l = r[c]) && e.call(l, l.__data__, c, r) && a.push(l);
  return new wt(i, this._parents);
}
function Op(e) {
  return new Array(e.length);
}
function s_() {
  return new wt(this._enter || this._groups.map(Op), this._parents);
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
function a_(e) {
  return function() {
    return e;
  };
}
function l_(e, t, n, i, o, r) {
  for (var s = 0, a, l = t.length, c = r.length; s < c; ++s)
    (a = t[s]) ? (a.__data__ = r[s], i[s] = a) : n[s] = new wr(e, r[s]);
  for (; s < l; ++s)
    (a = t[s]) && (o[s] = a);
}
function u_(e, t, n, i, o, r, s) {
  var a, l, c = /* @__PURE__ */ new Map(), u = t.length, d = r.length, p = new Array(u), h;
  for (a = 0; a < u; ++a)
    (l = t[a]) && (p[a] = h = s.call(l, l.__data__, a, t) + "", c.has(h) ? o[a] = l : c.set(h, l));
  for (a = 0; a < d; ++a)
    h = s.call(e, r[a], a, r) + "", (l = c.get(h)) ? (i[a] = l, l.__data__ = r[a], c.delete(h)) : n[a] = new wr(e, r[a]);
  for (a = 0; a < u; ++a)
    (l = t[a]) && c.get(p[a]) === l && (o[a] = l);
}
function c_(e) {
  return e.__data__;
}
function d_(e, t) {
  if (!arguments.length)
    return Array.from(this, c_);
  var n = t ? u_ : l_, i = this._parents, o = this._groups;
  typeof e != "function" && (e = a_(e));
  for (var r = o.length, s = new Array(r), a = new Array(r), l = new Array(r), c = 0; c < r; ++c) {
    var u = i[c], d = o[c], p = d.length, h = f_(e.call(u, u && u.__data__, c, i)), y = h.length, k = a[c] = new Array(y), g = s[c] = new Array(y), E = l[c] = new Array(p);
    n(u, d, k, g, E, h, t);
    for (var x = 0, $ = 0, m, I; x < y; ++x)
      if (m = k[x]) {
        for (x >= $ && ($ = x + 1); !(I = g[$]) && ++$ < y; )
          ;
        m._next = I || null;
      }
  }
  return s = new wt(s, i), s._enter = a, s._exit = l, s;
}
function f_(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function p_() {
  return new wt(this._exit || this._groups.map(Op), this._parents);
}
function h_(e, t, n) {
  var i = this.enter(), o = this, r = this.exit();
  return typeof e == "function" ? (i = e(i), i && (i = i.selection())) : i = i.append(e + ""), t != null && (o = t(o), o && (o = o.selection())), n == null ? r.remove() : n(r), i && o ? i.merge(o).order() : o;
}
function v_(e) {
  for (var t = e.selection ? e.selection() : e, n = this._groups, i = t._groups, o = n.length, r = i.length, s = Math.min(o, r), a = new Array(o), l = 0; l < s; ++l)
    for (var c = n[l], u = i[l], d = c.length, p = a[l] = new Array(d), h, y = 0; y < d; ++y)
      (h = c[y] || u[y]) && (p[y] = h);
  for (; l < o; ++l)
    a[l] = n[l];
  return new wt(a, this._parents);
}
function g_() {
  for (var e = this._groups, t = -1, n = e.length; ++t < n; )
    for (var i = e[t], o = i.length - 1, r = i[o], s; --o >= 0; )
      (s = i[o]) && (r && s.compareDocumentPosition(r) ^ 4 && r.parentNode.insertBefore(s, r), r = s);
  return this;
}
function m_(e) {
  e || (e = y_);
  function t(d, p) {
    return d && p ? e(d.__data__, p.__data__) : !d - !p;
  }
  for (var n = this._groups, i = n.length, o = new Array(i), r = 0; r < i; ++r) {
    for (var s = n[r], a = s.length, l = o[r] = new Array(a), c, u = 0; u < a; ++u)
      (c = s[u]) && (l[u] = c);
    l.sort(t);
  }
  return new wt(o, this._parents).order();
}
function y_(e, t) {
  return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function w_() {
  var e = arguments[0];
  return arguments[0] = this, e.apply(null, arguments), this;
}
function b_() {
  return Array.from(this);
}
function k_() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var i = e[t], o = 0, r = i.length; o < r; ++o) {
      var s = i[o];
      if (s)
        return s;
    }
  return null;
}
function __() {
  let e = 0;
  for (const t of this)
    ++e;
  return e;
}
function $_() {
  return !this.node();
}
function E_(e) {
  for (var t = this._groups, n = 0, i = t.length; n < i; ++n)
    for (var o = t[n], r = 0, s = o.length, a; r < s; ++r)
      (a = o[r]) && e.call(a, a.__data__, r, o);
  return this;
}
function x_(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function S_(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function C_(e, t) {
  return function() {
    this.setAttribute(e, t);
  };
}
function N_(e, t) {
  return function() {
    this.setAttributeNS(e.space, e.local, t);
  };
}
function I_(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttribute(e) : this.setAttribute(e, n);
  };
}
function M_(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttributeNS(e.space, e.local) : this.setAttributeNS(e.space, e.local, n);
  };
}
function T_(e, t) {
  var n = Jr(e);
  if (arguments.length < 2) {
    var i = this.node();
    return n.local ? i.getAttributeNS(n.space, n.local) : i.getAttribute(n);
  }
  return this.each((t == null ? n.local ? S_ : x_ : typeof t == "function" ? n.local ? M_ : I_ : n.local ? N_ : C_)(n, t));
}
function Ap(e) {
  return e.ownerDocument && e.ownerDocument.defaultView || e.document && e || e.defaultView;
}
function O_(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function A_(e, t, n) {
  return function() {
    this.style.setProperty(e, t, n);
  };
}
function R_(e, t, n) {
  return function() {
    var i = t.apply(this, arguments);
    i == null ? this.style.removeProperty(e) : this.style.setProperty(e, i, n);
  };
}
function D_(e, t, n) {
  return arguments.length > 1 ? this.each((t == null ? O_ : typeof t == "function" ? R_ : A_)(e, t, n ?? "")) : ao(this.node(), e);
}
function ao(e, t) {
  return e.style.getPropertyValue(t) || Ap(e).getComputedStyle(e, null).getPropertyValue(t);
}
function P_(e) {
  return function() {
    delete this[e];
  };
}
function L_(e, t) {
  return function() {
    this[e] = t;
  };
}
function B_(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? delete this[e] : this[e] = n;
  };
}
function V_(e, t) {
  return arguments.length > 1 ? this.each((t == null ? P_ : typeof t == "function" ? B_ : L_)(e, t)) : this.node()[e];
}
function Rp(e) {
  return e.trim().split(/^|\s+/);
}
function Kl(e) {
  return e.classList || new Dp(e);
}
function Dp(e) {
  this._node = e, this._names = Rp(e.getAttribute("class") || "");
}
Dp.prototype = {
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
function Pp(e, t) {
  for (var n = Kl(e), i = -1, o = t.length; ++i < o; )
    n.add(t[i]);
}
function Lp(e, t) {
  for (var n = Kl(e), i = -1, o = t.length; ++i < o; )
    n.remove(t[i]);
}
function F_(e) {
  return function() {
    Pp(this, e);
  };
}
function z_(e) {
  return function() {
    Lp(this, e);
  };
}
function H_(e, t) {
  return function() {
    (t.apply(this, arguments) ? Pp : Lp)(this, e);
  };
}
function U_(e, t) {
  var n = Rp(e + "");
  if (arguments.length < 2) {
    for (var i = Kl(this.node()), o = -1, r = n.length; ++o < r; )
      if (!i.contains(n[o]))
        return !1;
    return !0;
  }
  return this.each((typeof t == "function" ? H_ : t ? F_ : z_)(n, t));
}
function q_() {
  this.textContent = "";
}
function W_(e) {
  return function() {
    this.textContent = e;
  };
}
function j_(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.textContent = t ?? "";
  };
}
function G_(e) {
  return arguments.length ? this.each(e == null ? q_ : (typeof e == "function" ? j_ : W_)(e)) : this.node().textContent;
}
function Y_() {
  this.innerHTML = "";
}
function X_(e) {
  return function() {
    this.innerHTML = e;
  };
}
function K_(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.innerHTML = t ?? "";
  };
}
function Z_(e) {
  return arguments.length ? this.each(e == null ? Y_ : (typeof e == "function" ? K_ : X_)(e)) : this.node().innerHTML;
}
function J_() {
  this.nextSibling && this.parentNode.appendChild(this);
}
function Q_() {
  return this.each(J_);
}
function e$() {
  this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function t$() {
  return this.each(e$);
}
function n$(e) {
  var t = typeof e == "function" ? e : Np(e);
  return this.select(function() {
    return this.appendChild(t.apply(this, arguments));
  });
}
function o$() {
  return null;
}
function i$(e, t) {
  var n = typeof e == "function" ? e : Np(e), i = t == null ? o$ : typeof t == "function" ? t : Xl(t);
  return this.select(function() {
    return this.insertBefore(n.apply(this, arguments), i.apply(this, arguments) || null);
  });
}
function r$() {
  var e = this.parentNode;
  e && e.removeChild(this);
}
function s$() {
  return this.each(r$);
}
function a$() {
  var e = this.cloneNode(!1), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function l$() {
  var e = this.cloneNode(!0), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function u$(e) {
  return this.select(e ? l$ : a$);
}
function c$(e) {
  return arguments.length ? this.property("__data__", e) : this.node().__data__;
}
function d$(e) {
  return function(t) {
    e.call(this, t, this.__data__);
  };
}
function f$(e) {
  return e.trim().split(/^|\s+/).map(function(t) {
    var n = "", i = t.indexOf(".");
    return i >= 0 && (n = t.slice(i + 1), t = t.slice(0, i)), { type: t, name: n };
  });
}
function p$(e) {
  return function() {
    var t = this.__on;
    if (t) {
      for (var n = 0, i = -1, o = t.length, r; n < o; ++n)
        r = t[n], (!e.type || r.type === e.type) && r.name === e.name ? this.removeEventListener(r.type, r.listener, r.options) : t[++i] = r;
      ++i ? t.length = i : delete this.__on;
    }
  };
}
function h$(e, t, n) {
  return function() {
    var i = this.__on, o, r = d$(t);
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
function v$(e, t, n) {
  var i = f$(e + ""), o, r = i.length, s;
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
  for (a = t ? h$ : p$, o = 0; o < r; ++o)
    this.each(a(i[o], t, n));
  return this;
}
function Bp(e, t, n) {
  var i = Ap(e), o = i.CustomEvent;
  typeof o == "function" ? o = new o(t, n) : (o = i.document.createEvent("Event"), n ? (o.initEvent(t, n.bubbles, n.cancelable), o.detail = n.detail) : o.initEvent(t, !1, !1)), e.dispatchEvent(o);
}
function g$(e, t) {
  return function() {
    return Bp(this, e, t);
  };
}
function m$(e, t) {
  return function() {
    return Bp(this, e, t.apply(this, arguments));
  };
}
function y$(e, t) {
  return this.each((typeof t == "function" ? m$ : g$)(e, t));
}
function* w$() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var i = e[t], o = 0, r = i.length, s; o < r; ++o)
      (s = i[o]) && (yield s);
}
var Vp = [null];
function wt(e, t) {
  this._groups = e, this._parents = t;
}
function hi() {
  return new wt([[document.documentElement]], Vp);
}
function b$() {
  return this;
}
wt.prototype = hi.prototype = {
  constructor: wt,
  select: jk,
  selectAll: Kk,
  selectChild: e_,
  selectChildren: i_,
  filter: r_,
  data: d_,
  enter: s_,
  exit: p_,
  join: h_,
  merge: v_,
  selection: b$,
  order: g_,
  sort: m_,
  call: w_,
  nodes: b_,
  node: k_,
  size: __,
  empty: $_,
  each: E_,
  attr: T_,
  style: D_,
  property: V_,
  classed: U_,
  text: G_,
  html: Z_,
  raise: Q_,
  lower: t$,
  append: n$,
  insert: i$,
  remove: s$,
  clone: u$,
  datum: c$,
  on: v$,
  dispatch: y$,
  [Symbol.iterator]: w$
};
function Ct(e) {
  return typeof e == "string" ? new wt([[document.querySelector(e)]], [document.documentElement]) : new wt([[e]], Vp);
}
function k$(e) {
  let t;
  for (; t = e.sourceEvent; )
    e = t;
  return e;
}
function Dt(e, t) {
  if (e = k$(e), t === void 0 && (t = e.currentTarget), t) {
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
const _$ = { passive: !1 }, Ko = { capture: !0, passive: !1 };
function Ls(e) {
  e.stopImmediatePropagation();
}
function to(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function Fp(e) {
  var t = e.document.documentElement, n = Ct(e).on("dragstart.drag", to, Ko);
  "onselectstart" in t ? n.on("selectstart.drag", to, Ko) : (t.__noselect = t.style.MozUserSelect, t.style.MozUserSelect = "none");
}
function zp(e, t) {
  var n = e.document.documentElement, i = Ct(e).on("dragstart.drag", null);
  t && (i.on("click.drag", to, Ko), setTimeout(function() {
    i.on("click.drag", null);
  }, 0)), "onselectstart" in n ? i.on("selectstart.drag", null) : (n.style.MozUserSelect = n.__noselect, delete n.__noselect);
}
const Ri = (e) => () => e;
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
function $$(e) {
  return !e.ctrlKey && !e.button;
}
function E$() {
  return this.parentNode;
}
function x$(e, t) {
  return t ?? { x: e.x, y: e.y };
}
function S$() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function C$() {
  var e = $$, t = E$, n = x$, i = S$, o = {}, r = Zr("start", "drag", "end"), s = 0, a, l, c, u, d = 0;
  function p(m) {
    m.on("mousedown.drag", h).filter(i).on("touchstart.drag", g).on("touchmove.drag", E, _$).on("touchend.drag touchcancel.drag", x).style("touch-action", "none").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  function h(m, I) {
    if (!(u || !e.call(this, m, I))) {
      var w = $(this, t.call(this, m, I), m, I, "mouse");
      w && (Ct(m.view).on("mousemove.drag", y, Ko).on("mouseup.drag", k, Ko), Fp(m.view), Ls(m), c = !1, a = m.clientX, l = m.clientY, w("start", m));
    }
  }
  function y(m) {
    if (to(m), !c) {
      var I = m.clientX - a, w = m.clientY - l;
      c = I * I + w * w > d;
    }
    o.mouse("drag", m);
  }
  function k(m) {
    Ct(m.view).on("mousemove.drag mouseup.drag", null), zp(m.view, c), to(m), o.mouse("end", m);
  }
  function g(m, I) {
    if (e.call(this, m, I)) {
      var w = m.changedTouches, P = t.call(this, m, I), M = w.length, D, R;
      for (D = 0; D < M; ++D)
        (R = $(this, P, m, I, w[D].identifier, w[D])) && (Ls(m), R("start", m, w[D]));
    }
  }
  function E(m) {
    var I = m.changedTouches, w = I.length, P, M;
    for (P = 0; P < w; ++P)
      (M = o[I[P].identifier]) && (to(m), M("drag", m, I[P]));
  }
  function x(m) {
    var I = m.changedTouches, w = I.length, P, M;
    for (u && clearTimeout(u), u = setTimeout(function() {
      u = null;
    }, 500), P = 0; P < w; ++P)
      (M = o[I[P].identifier]) && (Ls(m), M("end", m, I[P]));
  }
  function $(m, I, w, P, M, D) {
    var R = r.copy(), V = Dt(D || w, I), O, Z, _;
    if ((_ = n.call(m, new ol("beforestart", {
      sourceEvent: w,
      target: p,
      identifier: M,
      active: s,
      x: V[0],
      y: V[1],
      dx: 0,
      dy: 0,
      dispatch: R
    }), P)) != null)
      return O = _.x - V[0] || 0, Z = _.y - V[1] || 0, function N(S, L, T) {
        var H = V, J;
        switch (S) {
          case "start":
            o[M] = N, J = s++;
            break;
          case "end":
            delete o[M], --s;
          case "drag":
            V = Dt(T || L, I), J = s;
            break;
        }
        R.call(
          S,
          m,
          new ol(S, {
            sourceEvent: L,
            subject: _,
            target: p,
            identifier: M,
            active: J,
            x: V[0] + O,
            y: V[1] + Z,
            dx: V[0] - H[0],
            dy: V[1] - H[1],
            dispatch: R
          }),
          P
        );
      };
  }
  return p.filter = function(m) {
    return arguments.length ? (e = typeof m == "function" ? m : Ri(!!m), p) : e;
  }, p.container = function(m) {
    return arguments.length ? (t = typeof m == "function" ? m : Ri(m), p) : t;
  }, p.subject = function(m) {
    return arguments.length ? (n = typeof m == "function" ? m : Ri(m), p) : n;
  }, p.touchable = function(m) {
    return arguments.length ? (i = typeof m == "function" ? m : Ri(!!m), p) : i;
  }, p.on = function() {
    var m = r.on.apply(r, arguments);
    return m === r ? p : m;
  }, p.clickDistance = function(m) {
    return arguments.length ? (d = (m = +m) * m, p) : Math.sqrt(d);
  }, p;
}
function Zl(e, t, n) {
  e.prototype = t.prototype = n, n.constructor = e;
}
function Hp(e, t) {
  var n = Object.create(e.prototype);
  for (var i in t)
    n[i] = t[i];
  return n;
}
function vi() {
}
var Zo = 0.7, br = 1 / Zo, no = "\\s*([+-]?\\d+)\\s*", Jo = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", qt = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", N$ = /^#([0-9a-f]{3,8})$/, I$ = new RegExp(`^rgb\\(${no},${no},${no}\\)$`), M$ = new RegExp(`^rgb\\(${qt},${qt},${qt}\\)$`), T$ = new RegExp(`^rgba\\(${no},${no},${no},${Jo}\\)$`), O$ = new RegExp(`^rgba\\(${qt},${qt},${qt},${Jo}\\)$`), A$ = new RegExp(`^hsl\\(${Jo},${qt},${qt}\\)$`), R$ = new RegExp(`^hsla\\(${Jo},${qt},${qt},${Jo}\\)$`), bc = {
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
Zl(vi, zn, {
  copy(e) {
    return Object.assign(new this.constructor(), this, e);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: kc,
  // Deprecated! Use color.formatHex.
  formatHex: kc,
  formatHex8: D$,
  formatHsl: P$,
  formatRgb: _c,
  toString: _c
});
function kc() {
  return this.rgb().formatHex();
}
function D$() {
  return this.rgb().formatHex8();
}
function P$() {
  return Up(this).formatHsl();
}
function _c() {
  return this.rgb().formatRgb();
}
function zn(e) {
  var t, n;
  return e = (e + "").trim().toLowerCase(), (t = N$.exec(e)) ? (n = t[1].length, t = parseInt(t[1], 16), n === 6 ? $c(t) : n === 3 ? new mt(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : n === 8 ? Di(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : n === 4 ? Di(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = I$.exec(e)) ? new mt(t[1], t[2], t[3], 1) : (t = M$.exec(e)) ? new mt(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = T$.exec(e)) ? Di(t[1], t[2], t[3], t[4]) : (t = O$.exec(e)) ? Di(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = A$.exec(e)) ? Sc(t[1], t[2] / 100, t[3] / 100, 1) : (t = R$.exec(e)) ? Sc(t[1], t[2] / 100, t[3] / 100, t[4]) : bc.hasOwnProperty(e) ? $c(bc[e]) : e === "transparent" ? new mt(NaN, NaN, NaN, 0) : null;
}
function $c(e) {
  return new mt(e >> 16 & 255, e >> 8 & 255, e & 255, 1);
}
function Di(e, t, n, i) {
  return i <= 0 && (e = t = n = NaN), new mt(e, t, n, i);
}
function L$(e) {
  return e instanceof vi || (e = zn(e)), e ? (e = e.rgb(), new mt(e.r, e.g, e.b, e.opacity)) : new mt();
}
function il(e, t, n, i) {
  return arguments.length === 1 ? L$(e) : new mt(e, t, n, i ?? 1);
}
function mt(e, t, n, i) {
  this.r = +e, this.g = +t, this.b = +n, this.opacity = +i;
}
Zl(mt, il, Hp(vi, {
  brighter(e) {
    return e = e == null ? br : Math.pow(br, e), new mt(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? Zo : Math.pow(Zo, e), new mt(this.r * e, this.g * e, this.b * e, this.opacity);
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
  hex: Ec,
  // Deprecated! Use color.formatHex.
  formatHex: Ec,
  formatHex8: B$,
  formatRgb: xc,
  toString: xc
}));
function Ec() {
  return `#${Rn(this.r)}${Rn(this.g)}${Rn(this.b)}`;
}
function B$() {
  return `#${Rn(this.r)}${Rn(this.g)}${Rn(this.b)}${Rn((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function xc() {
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
function Sc(e, t, n, i) {
  return i <= 0 ? e = t = n = NaN : n <= 0 || n >= 1 ? e = t = NaN : t <= 0 && (e = NaN), new Nt(e, t, n, i);
}
function Up(e) {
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
function V$(e, t, n, i) {
  return arguments.length === 1 ? Up(e) : new Nt(e, t, n, i ?? 1);
}
function Nt(e, t, n, i) {
  this.h = +e, this.s = +t, this.l = +n, this.opacity = +i;
}
Zl(Nt, V$, Hp(vi, {
  brighter(e) {
    return e = e == null ? br : Math.pow(br, e), new Nt(this.h, this.s, this.l * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? Zo : Math.pow(Zo, e), new Nt(this.h, this.s, this.l * e, this.opacity);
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
    return new Nt(Cc(this.h), Pi(this.s), Pi(this.l), kr(this.opacity));
  },
  displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
  },
  formatHsl() {
    const e = kr(this.opacity);
    return `${e === 1 ? "hsl(" : "hsla("}${Cc(this.h)}, ${Pi(this.s) * 100}%, ${Pi(this.l) * 100}%${e === 1 ? ")" : `, ${e})`}`;
  }
}));
function Cc(e) {
  return e = (e || 0) % 360, e < 0 ? e + 360 : e;
}
function Pi(e) {
  return Math.max(0, Math.min(1, e || 0));
}
function Bs(e, t, n) {
  return (e < 60 ? t + (n - t) * e / 60 : e < 180 ? n : e < 240 ? t + (n - t) * (240 - e) / 60 : t) * 255;
}
const Jl = (e) => () => e;
function F$(e, t) {
  return function(n) {
    return e + n * t;
  };
}
function z$(e, t, n) {
  return e = Math.pow(e, n), t = Math.pow(t, n) - e, n = 1 / n, function(i) {
    return Math.pow(e + i * t, n);
  };
}
function H$(e) {
  return (e = +e) == 1 ? qp : function(t, n) {
    return n - t ? z$(t, n, e) : Jl(isNaN(t) ? n : t);
  };
}
function qp(e, t) {
  var n = t - e;
  return n ? F$(e, n) : Jl(isNaN(e) ? t : e);
}
const _r = (function e(t) {
  var n = H$(t);
  function i(o, r) {
    var s = n((o = il(o)).r, (r = il(r)).r), a = n(o.g, r.g), l = n(o.b, r.b), c = qp(o.opacity, r.opacity);
    return function(u) {
      return o.r = s(u), o.g = a(u), o.b = l(u), o.opacity = c(u), o + "";
    };
  }
  return i.gamma = e, i;
})(1);
function U$(e, t) {
  t || (t = []);
  var n = e ? Math.min(t.length, e.length) : 0, i = t.slice(), o;
  return function(r) {
    for (o = 0; o < n; ++o)
      i[o] = e[o] * (1 - r) + t[o] * r;
    return i;
  };
}
function q$(e) {
  return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
function W$(e, t) {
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
function j$(e, t) {
  var n = /* @__PURE__ */ new Date();
  return e = +e, t = +t, function(i) {
    return n.setTime(e * (1 - i) + t * i), n;
  };
}
function Lt(e, t) {
  return e = +e, t = +t, function(n) {
    return e * (1 - n) + t * n;
  };
}
function G$(e, t) {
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
var rl = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, Vs = new RegExp(rl.source, "g");
function Y$(e) {
  return function() {
    return e;
  };
}
function X$(e) {
  return function(t) {
    return e(t) + "";
  };
}
function Wp(e, t) {
  var n = rl.lastIndex = Vs.lastIndex = 0, i, o, r, s = -1, a = [], l = [];
  for (e = e + "", t = t + ""; (i = rl.exec(e)) && (o = Vs.exec(t)); )
    (r = o.index) > n && (r = t.slice(n, r), a[s] ? a[s] += r : a[++s] = r), (i = i[0]) === (o = o[0]) ? a[s] ? a[s] += o : a[++s] = o : (a[++s] = null, l.push({ i: s, x: Lt(i, o) })), n = Vs.lastIndex;
  return n < t.length && (r = t.slice(n), a[s] ? a[s] += r : a[++s] = r), a.length < 2 ? l[0] ? X$(l[0].x) : Y$(t) : (t = l.length, function(c) {
    for (var u = 0, d; u < t; ++u)
      a[(d = l[u]).i] = d.x(c);
    return a.join("");
  });
}
function Lo(e, t) {
  var n = typeof t, i;
  return t == null || n === "boolean" ? Jl(t) : (n === "number" ? Lt : n === "string" ? (i = zn(t)) ? (t = i, _r) : Wp : t instanceof zn ? _r : t instanceof Date ? j$ : q$(t) ? U$ : Array.isArray(t) ? W$ : typeof t.valueOf != "function" && typeof t.toString != "function" || isNaN(t) ? G$ : Lt)(e, t);
}
var Nc = 180 / Math.PI, sl = {
  translateX: 0,
  translateY: 0,
  rotate: 0,
  skewX: 0,
  scaleX: 1,
  scaleY: 1
};
function jp(e, t, n, i, o, r) {
  var s, a, l;
  return (s = Math.sqrt(e * e + t * t)) && (e /= s, t /= s), (l = e * n + t * i) && (n -= e * l, i -= t * l), (a = Math.sqrt(n * n + i * i)) && (n /= a, i /= a, l /= a), e * i < t * n && (e = -e, t = -t, l = -l, s = -s), {
    translateX: o,
    translateY: r,
    rotate: Math.atan2(t, e) * Nc,
    skewX: Math.atan(l) * Nc,
    scaleX: s,
    scaleY: a
  };
}
var Li;
function K$(e) {
  const t = new (typeof DOMMatrix == "function" ? DOMMatrix : WebKitCSSMatrix)(e + "");
  return t.isIdentity ? sl : jp(t.a, t.b, t.c, t.d, t.e, t.f);
}
function Z$(e) {
  return e == null || (Li || (Li = document.createElementNS("http://www.w3.org/2000/svg", "g")), Li.setAttribute("transform", e), !(e = Li.transform.baseVal.consolidate())) ? sl : (e = e.matrix, jp(e.a, e.b, e.c, e.d, e.e, e.f));
}
function Gp(e, t, n, i) {
  function o(c) {
    return c.length ? c.pop() + " " : "";
  }
  function r(c, u, d, p, h, y) {
    if (c !== d || u !== p) {
      var k = h.push("translate(", null, t, null, n);
      y.push({ i: k - 4, x: Lt(c, d) }, { i: k - 2, x: Lt(u, p) });
    } else (d || p) && h.push("translate(" + d + t + p + n);
  }
  function s(c, u, d, p) {
    c !== u ? (c - u > 180 ? u += 360 : u - c > 180 && (c += 360), p.push({ i: d.push(o(d) + "rotate(", null, i) - 2, x: Lt(c, u) })) : u && d.push(o(d) + "rotate(" + u + i);
  }
  function a(c, u, d, p) {
    c !== u ? p.push({ i: d.push(o(d) + "skewX(", null, i) - 2, x: Lt(c, u) }) : u && d.push(o(d) + "skewX(" + u + i);
  }
  function l(c, u, d, p, h, y) {
    if (c !== d || u !== p) {
      var k = h.push(o(h) + "scale(", null, ",", null, ")");
      y.push({ i: k - 4, x: Lt(c, d) }, { i: k - 2, x: Lt(u, p) });
    } else (d !== 1 || p !== 1) && h.push(o(h) + "scale(" + d + "," + p + ")");
  }
  return function(c, u) {
    var d = [], p = [];
    return c = e(c), u = e(u), r(c.translateX, c.translateY, u.translateX, u.translateY, d, p), s(c.rotate, u.rotate, d, p), a(c.skewX, u.skewX, d, p), l(c.scaleX, c.scaleY, u.scaleX, u.scaleY, d, p), c = u = null, function(h) {
      for (var y = -1, k = p.length, g; ++y < k; )
        d[(g = p[y]).i] = g.x(h);
      return d.join("");
    };
  };
}
var J$ = Gp(K$, "px, ", "px)", "deg)"), Q$ = Gp(Z$, ", ", ")", ")"), eE = 1e-12;
function Ic(e) {
  return ((e = Math.exp(e)) + 1 / e) / 2;
}
function tE(e) {
  return ((e = Math.exp(e)) - 1 / e) / 2;
}
function nE(e) {
  return ((e = Math.exp(2 * e)) - 1) / (e + 1);
}
const nr = (function e(t, n, i) {
  function o(r, s) {
    var a = r[0], l = r[1], c = r[2], u = s[0], d = s[1], p = s[2], h = u - a, y = d - l, k = h * h + y * y, g, E;
    if (k < eE)
      E = Math.log(p / c) / t, g = function(P) {
        return [
          a + P * h,
          l + P * y,
          c * Math.exp(t * P * E)
        ];
      };
    else {
      var x = Math.sqrt(k), $ = (p * p - c * c + i * k) / (2 * c * n * x), m = (p * p - c * c - i * k) / (2 * p * n * x), I = Math.log(Math.sqrt($ * $ + 1) - $), w = Math.log(Math.sqrt(m * m + 1) - m);
      E = (w - I) / t, g = function(P) {
        var M = P * E, D = Ic(I), R = c / (n * x) * (D * nE(t * M + I) - tE(I));
        return [
          a + R * h,
          l + R * y,
          c * D / Ic(t * M + I)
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
var lo = 0, Mo = 0, xo = 0, Yp = 1e3, $r, To, Er = 0, Hn = 0, Qr = 0, Qo = typeof performance == "object" && performance.now ? performance : Date, Xp = typeof window == "object" && window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : function(e) {
  setTimeout(e, 17);
};
function Ql() {
  return Hn || (Xp(oE), Hn = Qo.now() + Qr);
}
function oE() {
  Hn = 0;
}
function xr() {
  this._call = this._time = this._next = null;
}
xr.prototype = Kp.prototype = {
  constructor: xr,
  restart: function(e, t, n) {
    if (typeof e != "function")
      throw new TypeError("callback is not a function");
    n = (n == null ? Ql() : +n) + (t == null ? 0 : +t), !this._next && To !== this && (To ? To._next = this : $r = this, To = this), this._call = e, this._time = n, al();
  },
  stop: function() {
    this._call && (this._call = null, this._time = 1 / 0, al());
  }
};
function Kp(e, t, n) {
  var i = new xr();
  return i.restart(e, t, n), i;
}
function iE() {
  Ql(), ++lo;
  for (var e = $r, t; e; )
    (t = Hn - e._time) >= 0 && e._call.call(void 0, t), e = e._next;
  --lo;
}
function Mc() {
  Hn = (Er = Qo.now()) + Qr, lo = Mo = 0;
  try {
    iE();
  } finally {
    lo = 0, sE(), Hn = 0;
  }
}
function rE() {
  var e = Qo.now(), t = e - Er;
  t > Yp && (Qr -= t, Er = e);
}
function sE() {
  for (var e, t = $r, n, i = 1 / 0; t; )
    t._call ? (i > t._time && (i = t._time), e = t, t = t._next) : (n = t._next, t._next = null, t = e ? e._next = n : $r = n);
  To = e, al(i);
}
function al(e) {
  if (!lo) {
    Mo && (Mo = clearTimeout(Mo));
    var t = e - Hn;
    t > 24 ? (e < 1 / 0 && (Mo = setTimeout(Mc, e - Qo.now() - Qr)), xo && (xo = clearInterval(xo))) : (xo || (Er = Qo.now(), xo = setInterval(rE, Yp)), lo = 1, Xp(Mc));
  }
}
function Tc(e, t, n) {
  var i = new xr();
  return t = t == null ? 0 : +t, i.restart((o) => {
    i.stop(), e(o + t);
  }, t, n), i;
}
var aE = Zr("start", "end", "cancel", "interrupt"), lE = [], Zp = 0, Oc = 1, ll = 2, or = 3, Ac = 4, ul = 5, ir = 6;
function es(e, t, n, i, o, r) {
  var s = e.__transition;
  if (!s)
    e.__transition = {};
  else if (n in s)
    return;
  uE(e, n, {
    name: t,
    index: i,
    // For context during callback.
    group: o,
    // For context during callback.
    on: aE,
    tween: lE,
    time: r.time,
    delay: r.delay,
    duration: r.duration,
    ease: r.ease,
    timer: null,
    state: Zp
  });
}
function eu(e, t) {
  var n = Ot(e, t);
  if (n.state > Zp)
    throw new Error("too late; already scheduled");
  return n;
}
function Yt(e, t) {
  var n = Ot(e, t);
  if (n.state > or)
    throw new Error("too late; already running");
  return n;
}
function Ot(e, t) {
  var n = e.__transition;
  if (!n || !(n = n[t]))
    throw new Error("transition not found");
  return n;
}
function uE(e, t, n) {
  var i = e.__transition, o;
  i[t] = n, n.timer = Kp(r, 0, n.time);
  function r(c) {
    n.state = Oc, n.timer.restart(s, n.delay, n.time), n.delay <= c && s(c - n.delay);
  }
  function s(c) {
    var u, d, p, h;
    if (n.state !== Oc)
      return l();
    for (u in i)
      if (h = i[u], h.name === n.name) {
        if (h.state === or)
          return Tc(s);
        h.state === Ac ? (h.state = ir, h.timer.stop(), h.on.call("interrupt", e, e.__data__, h.index, h.group), delete i[u]) : +u < t && (h.state = ir, h.timer.stop(), h.on.call("cancel", e, e.__data__, h.index, h.group), delete i[u]);
      }
    if (Tc(function() {
      n.state === or && (n.state = Ac, n.timer.restart(a, n.delay, n.time), a(c));
    }), n.state = ll, n.on.call("start", e, e.__data__, n.index, n.group), n.state === ll) {
      for (n.state = or, o = new Array(p = n.tween.length), u = 0, d = -1; u < p; ++u)
        (h = n.tween[u].value.call(e, e.__data__, n.index, n.group)) && (o[++d] = h);
      o.length = d + 1;
    }
  }
  function a(c) {
    for (var u = c < n.duration ? n.ease.call(null, c / n.duration) : (n.timer.restart(l), n.state = ul, 1), d = -1, p = o.length; ++d < p; )
      o[d].call(e, u);
    n.state === ul && (n.on.call("end", e, e.__data__, n.index, n.group), l());
  }
  function l() {
    n.state = ir, n.timer.stop(), delete i[t];
    for (var c in i)
      return;
    delete e.__transition;
  }
}
function rr(e, t) {
  var n = e.__transition, i, o, r = !0, s;
  if (n) {
    t = t == null ? null : t + "";
    for (s in n) {
      if ((i = n[s]).name !== t) {
        r = !1;
        continue;
      }
      o = i.state > ll && i.state < ul, i.state = ir, i.timer.stop(), i.on.call(o ? "interrupt" : "cancel", e, e.__data__, i.index, i.group), delete n[s];
    }
    r && delete e.__transition;
  }
}
function cE(e) {
  return this.each(function() {
    rr(this, e);
  });
}
function dE(e, t) {
  var n, i;
  return function() {
    var o = Yt(this, e), r = o.tween;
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
function fE(e, t, n) {
  var i, o;
  if (typeof n != "function")
    throw new Error();
  return function() {
    var r = Yt(this, e), s = r.tween;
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
function pE(e, t) {
  var n = this._id;
  if (e += "", arguments.length < 2) {
    for (var i = Ot(this.node(), n).tween, o = 0, r = i.length, s; o < r; ++o)
      if ((s = i[o]).name === e)
        return s.value;
    return null;
  }
  return this.each((t == null ? dE : fE)(n, e, t));
}
function tu(e, t, n) {
  var i = e._id;
  return e.each(function() {
    var o = Yt(this, i);
    (o.value || (o.value = {}))[t] = n.apply(this, arguments);
  }), function(o) {
    return Ot(o, i).value[t];
  };
}
function Jp(e, t) {
  var n;
  return (typeof t == "number" ? Lt : t instanceof zn ? _r : (n = zn(t)) ? (t = n, _r) : Wp)(e, t);
}
function hE(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function vE(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function gE(e, t, n) {
  var i, o = n + "", r;
  return function() {
    var s = this.getAttribute(e);
    return s === o ? null : s === i ? r : r = t(i = s, n);
  };
}
function mE(e, t, n) {
  var i, o = n + "", r;
  return function() {
    var s = this.getAttributeNS(e.space, e.local);
    return s === o ? null : s === i ? r : r = t(i = s, n);
  };
}
function yE(e, t, n) {
  var i, o, r;
  return function() {
    var s, a = n(this), l;
    return a == null ? void this.removeAttribute(e) : (s = this.getAttribute(e), l = a + "", s === l ? null : s === i && l === o ? r : (o = l, r = t(i = s, a)));
  };
}
function wE(e, t, n) {
  var i, o, r;
  return function() {
    var s, a = n(this), l;
    return a == null ? void this.removeAttributeNS(e.space, e.local) : (s = this.getAttributeNS(e.space, e.local), l = a + "", s === l ? null : s === i && l === o ? r : (o = l, r = t(i = s, a)));
  };
}
function bE(e, t) {
  var n = Jr(e), i = n === "transform" ? Q$ : Jp;
  return this.attrTween(e, typeof t == "function" ? (n.local ? wE : yE)(n, i, tu(this, "attr." + e, t)) : t == null ? (n.local ? vE : hE)(n) : (n.local ? mE : gE)(n, i, t));
}
function kE(e, t) {
  return function(n) {
    this.setAttribute(e, t.call(this, n));
  };
}
function _E(e, t) {
  return function(n) {
    this.setAttributeNS(e.space, e.local, t.call(this, n));
  };
}
function $E(e, t) {
  var n, i;
  function o() {
    var r = t.apply(this, arguments);
    return r !== i && (n = (i = r) && _E(e, r)), n;
  }
  return o._value = t, o;
}
function EE(e, t) {
  var n, i;
  function o() {
    var r = t.apply(this, arguments);
    return r !== i && (n = (i = r) && kE(e, r)), n;
  }
  return o._value = t, o;
}
function xE(e, t) {
  var n = "attr." + e;
  if (arguments.length < 2)
    return (n = this.tween(n)) && n._value;
  if (t == null)
    return this.tween(n, null);
  if (typeof t != "function")
    throw new Error();
  var i = Jr(e);
  return this.tween(n, (i.local ? $E : EE)(i, t));
}
function SE(e, t) {
  return function() {
    eu(this, e).delay = +t.apply(this, arguments);
  };
}
function CE(e, t) {
  return t = +t, function() {
    eu(this, e).delay = t;
  };
}
function NE(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? SE : CE)(t, e)) : Ot(this.node(), t).delay;
}
function IE(e, t) {
  return function() {
    Yt(this, e).duration = +t.apply(this, arguments);
  };
}
function ME(e, t) {
  return t = +t, function() {
    Yt(this, e).duration = t;
  };
}
function TE(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? IE : ME)(t, e)) : Ot(this.node(), t).duration;
}
function OE(e, t) {
  if (typeof t != "function")
    throw new Error();
  return function() {
    Yt(this, e).ease = t;
  };
}
function AE(e) {
  var t = this._id;
  return arguments.length ? this.each(OE(t, e)) : Ot(this.node(), t).ease;
}
function RE(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    if (typeof n != "function")
      throw new Error();
    Yt(this, e).ease = n;
  };
}
function DE(e) {
  if (typeof e != "function")
    throw new Error();
  return this.each(RE(this._id, e));
}
function PE(e) {
  typeof e != "function" && (e = Mp(e));
  for (var t = this._groups, n = t.length, i = new Array(n), o = 0; o < n; ++o)
    for (var r = t[o], s = r.length, a = i[o] = [], l, c = 0; c < s; ++c)
      (l = r[c]) && e.call(l, l.__data__, c, r) && a.push(l);
  return new an(i, this._parents, this._name, this._id);
}
function LE(e) {
  if (e._id !== this._id)
    throw new Error();
  for (var t = this._groups, n = e._groups, i = t.length, o = n.length, r = Math.min(i, o), s = new Array(i), a = 0; a < r; ++a)
    for (var l = t[a], c = n[a], u = l.length, d = s[a] = new Array(u), p, h = 0; h < u; ++h)
      (p = l[h] || c[h]) && (d[h] = p);
  for (; a < i; ++a)
    s[a] = t[a];
  return new an(s, this._parents, this._name, this._id);
}
function BE(e) {
  return (e + "").trim().split(/^|\s+/).every(function(t) {
    var n = t.indexOf(".");
    return n >= 0 && (t = t.slice(0, n)), !t || t === "start";
  });
}
function VE(e, t, n) {
  var i, o, r = BE(t) ? eu : Yt;
  return function() {
    var s = r(this, e), a = s.on;
    a !== i && (o = (i = a).copy()).on(t, n), s.on = o;
  };
}
function FE(e, t) {
  var n = this._id;
  return arguments.length < 2 ? Ot(this.node(), n).on.on(e) : this.each(VE(n, e, t));
}
function zE(e) {
  return function() {
    var t = this.parentNode;
    for (var n in this.__transition)
      if (+n !== e)
        return;
    t && t.removeChild(this);
  };
}
function HE() {
  return this.on("end.remove", zE(this._id));
}
function UE(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = Xl(e));
  for (var i = this._groups, o = i.length, r = new Array(o), s = 0; s < o; ++s)
    for (var a = i[s], l = a.length, c = r[s] = new Array(l), u, d, p = 0; p < l; ++p)
      (u = a[p]) && (d = e.call(u, u.__data__, p, a)) && ("__data__" in u && (d.__data__ = u.__data__), c[p] = d, es(c[p], t, n, p, c, Ot(u, n)));
  return new an(r, this._parents, t, n);
}
function qE(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = Ip(e));
  for (var i = this._groups, o = i.length, r = [], s = [], a = 0; a < o; ++a)
    for (var l = i[a], c = l.length, u, d = 0; d < c; ++d)
      if (u = l[d]) {
        for (var p = e.call(u, u.__data__, d, l), h, y = Ot(u, n), k = 0, g = p.length; k < g; ++k)
          (h = p[k]) && es(h, t, n, k, p, y);
        r.push(p), s.push(u);
      }
  return new an(r, s, t, n);
}
var WE = hi.prototype.constructor;
function jE() {
  return new WE(this._groups, this._parents);
}
function GE(e, t) {
  var n, i, o;
  return function() {
    var r = ao(this, e), s = (this.style.removeProperty(e), ao(this, e));
    return r === s ? null : r === n && s === i ? o : o = t(n = r, i = s);
  };
}
function Qp(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function YE(e, t, n) {
  var i, o = n + "", r;
  return function() {
    var s = ao(this, e);
    return s === o ? null : s === i ? r : r = t(i = s, n);
  };
}
function XE(e, t, n) {
  var i, o, r;
  return function() {
    var s = ao(this, e), a = n(this), l = a + "";
    return a == null && (l = a = (this.style.removeProperty(e), ao(this, e))), s === l ? null : s === i && l === o ? r : (o = l, r = t(i = s, a));
  };
}
function KE(e, t) {
  var n, i, o, r = "style." + t, s = "end." + r, a;
  return function() {
    var l = Yt(this, e), c = l.on, u = l.value[r] == null ? a || (a = Qp(t)) : void 0;
    (c !== n || o !== u) && (i = (n = c).copy()).on(s, o = u), l.on = i;
  };
}
function ZE(e, t, n) {
  var i = (e += "") == "transform" ? J$ : Jp;
  return t == null ? this.styleTween(e, GE(e, i)).on("end.style." + e, Qp(e)) : typeof t == "function" ? this.styleTween(e, XE(e, i, tu(this, "style." + e, t))).each(KE(this._id, e)) : this.styleTween(e, YE(e, i, t), n).on("end.style." + e, null);
}
function JE(e, t, n) {
  return function(i) {
    this.style.setProperty(e, t.call(this, i), n);
  };
}
function QE(e, t, n) {
  var i, o;
  function r() {
    var s = t.apply(this, arguments);
    return s !== o && (i = (o = s) && JE(e, s, n)), i;
  }
  return r._value = t, r;
}
function ex(e, t, n) {
  var i = "style." + (e += "");
  if (arguments.length < 2)
    return (i = this.tween(i)) && i._value;
  if (t == null)
    return this.tween(i, null);
  if (typeof t != "function")
    throw new Error();
  return this.tween(i, QE(e, t, n ?? ""));
}
function tx(e) {
  return function() {
    this.textContent = e;
  };
}
function nx(e) {
  return function() {
    var t = e(this);
    this.textContent = t ?? "";
  };
}
function ox(e) {
  return this.tween("text", typeof e == "function" ? nx(tu(this, "text", e)) : tx(e == null ? "" : e + ""));
}
function ix(e) {
  return function(t) {
    this.textContent = e.call(this, t);
  };
}
function rx(e) {
  var t, n;
  function i() {
    var o = e.apply(this, arguments);
    return o !== n && (t = (n = o) && ix(o)), t;
  }
  return i._value = e, i;
}
function sx(e) {
  var t = "text";
  if (arguments.length < 1)
    return (t = this.tween(t)) && t._value;
  if (e == null)
    return this.tween(t, null);
  if (typeof e != "function")
    throw new Error();
  return this.tween(t, rx(e));
}
function ax() {
  for (var e = this._name, t = this._id, n = eh(), i = this._groups, o = i.length, r = 0; r < o; ++r)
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
  return new an(i, this._parents, e, n);
}
function lx() {
  var e, t, n = this, i = n._id, o = n.size();
  return new Promise(function(r, s) {
    var a = { value: s }, l = { value: function() {
      --o === 0 && r();
    } };
    n.each(function() {
      var c = Yt(this, i), u = c.on;
      u !== e && (t = (e = u).copy(), t._.cancel.push(a), t._.interrupt.push(a), t._.end.push(l)), c.on = t;
    }), o === 0 && r();
  });
}
var ux = 0;
function an(e, t, n, i) {
  this._groups = e, this._parents = t, this._name = n, this._id = i;
}
function eh() {
  return ++ux;
}
var Jt = hi.prototype;
an.prototype = {
  constructor: an,
  select: UE,
  selectAll: qE,
  selectChild: Jt.selectChild,
  selectChildren: Jt.selectChildren,
  filter: PE,
  merge: LE,
  selection: jE,
  transition: ax,
  call: Jt.call,
  nodes: Jt.nodes,
  node: Jt.node,
  size: Jt.size,
  empty: Jt.empty,
  each: Jt.each,
  on: FE,
  attr: bE,
  attrTween: xE,
  style: ZE,
  styleTween: ex,
  text: ox,
  textTween: sx,
  remove: HE,
  tween: pE,
  delay: NE,
  duration: TE,
  ease: AE,
  easeVarying: DE,
  end: lx,
  [Symbol.iterator]: Jt[Symbol.iterator]
};
function cx(e) {
  return ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
}
var dx = {
  time: null,
  // Set on use.
  delay: 0,
  duration: 250,
  ease: cx
};
function fx(e, t) {
  for (var n; !(n = e.__transition) || !(n = n[t]); )
    if (!(e = e.parentNode))
      throw new Error(`transition ${t} not found`);
  return n;
}
function px(e) {
  var t, n;
  e instanceof an ? (t = e._id, e = e._name) : (t = eh(), (n = dx).time = Ql(), e = e == null ? null : e + "");
  for (var i = this._groups, o = i.length, r = 0; r < o; ++r)
    for (var s = i[r], a = s.length, l, c = 0; c < a; ++c)
      (l = s[c]) && es(l, e, t, c, s, n || fx(l, t));
  return new an(i, this._parents, e, t);
}
hi.prototype.interrupt = cE;
hi.prototype.transition = px;
const Bi = (e) => () => e;
function hx(e, {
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
function tn(e, t, n) {
  this.k = e, this.x = t, this.y = n;
}
tn.prototype = {
  constructor: tn,
  scale: function(e) {
    return e === 1 ? this : new tn(this.k * e, this.x, this.y);
  },
  translate: function(e, t) {
    return e === 0 & t === 0 ? this : new tn(this.k, this.x + this.k * e, this.y + this.k * t);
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
var uo = new tn(1, 0, 0);
tn.prototype;
function Fs(e) {
  e.stopImmediatePropagation();
}
function So(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function vx(e) {
  return (!e.ctrlKey || e.type === "wheel") && !e.button;
}
function gx() {
  var e = this;
  return e instanceof SVGElement ? (e = e.ownerSVGElement || e, e.hasAttribute("viewBox") ? (e = e.viewBox.baseVal, [[e.x, e.y], [e.x + e.width, e.y + e.height]]) : [[0, 0], [e.width.baseVal.value, e.height.baseVal.value]]) : [[0, 0], [e.clientWidth, e.clientHeight]];
}
function Rc() {
  return this.__zoom || uo;
}
function mx(e) {
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * (e.ctrlKey ? 10 : 1);
}
function yx() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function wx(e, t, n) {
  var i = e.invertX(t[0][0]) - n[0][0], o = e.invertX(t[1][0]) - n[1][0], r = e.invertY(t[0][1]) - n[0][1], s = e.invertY(t[1][1]) - n[1][1];
  return e.translate(
    o > i ? (i + o) / 2 : Math.min(0, i) || Math.max(0, o),
    s > r ? (r + s) / 2 : Math.min(0, r) || Math.max(0, s)
  );
}
function bx() {
  var e = vx, t = gx, n = wx, i = mx, o = yx, r = [0, 1 / 0], s = [[-1 / 0, -1 / 0], [1 / 0, 1 / 0]], a = 250, l = nr, c = Zr("start", "zoom", "end"), u, d, p, h = 500, y = 150, k = 0, g = 10;
  function E(_) {
    _.property("__zoom", Rc).on("wheel.zoom", M, { passive: !1 }).on("mousedown.zoom", D).on("dblclick.zoom", R).filter(o).on("touchstart.zoom", V).on("touchmove.zoom", O).on("touchend.zoom touchcancel.zoom", Z).style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  E.transform = function(_, N, S, L) {
    var T = _.selection ? _.selection() : _;
    T.property("__zoom", Rc), _ !== T ? I(_, N, S, L) : T.interrupt().each(function() {
      w(this, arguments).event(L).start().zoom(null, typeof N == "function" ? N.apply(this, arguments) : N).end();
    });
  }, E.scaleBy = function(_, N, S, L) {
    E.scaleTo(_, function() {
      var T = this.__zoom.k, H = typeof N == "function" ? N.apply(this, arguments) : N;
      return T * H;
    }, S, L);
  }, E.scaleTo = function(_, N, S, L) {
    E.transform(_, function() {
      var T = t.apply(this, arguments), H = this.__zoom, J = S == null ? m(T) : typeof S == "function" ? S.apply(this, arguments) : S, se = H.invert(J), ce = typeof N == "function" ? N.apply(this, arguments) : N;
      return n($(x(H, ce), J, se), T, s);
    }, S, L);
  }, E.translateBy = function(_, N, S, L) {
    E.transform(_, function() {
      return n(this.__zoom.translate(
        typeof N == "function" ? N.apply(this, arguments) : N,
        typeof S == "function" ? S.apply(this, arguments) : S
      ), t.apply(this, arguments), s);
    }, null, L);
  }, E.translateTo = function(_, N, S, L, T) {
    E.transform(_, function() {
      var H = t.apply(this, arguments), J = this.__zoom, se = L == null ? m(H) : typeof L == "function" ? L.apply(this, arguments) : L;
      return n(uo.translate(se[0], se[1]).scale(J.k).translate(
        typeof N == "function" ? -N.apply(this, arguments) : -N,
        typeof S == "function" ? -S.apply(this, arguments) : -S
      ), H, s);
    }, L, T);
  };
  function x(_, N) {
    return N = Math.max(r[0], Math.min(r[1], N)), N === _.k ? _ : new tn(N, _.x, _.y);
  }
  function $(_, N, S) {
    var L = N[0] - S[0] * _.k, T = N[1] - S[1] * _.k;
    return L === _.x && T === _.y ? _ : new tn(_.k, L, T);
  }
  function m(_) {
    return [(+_[0][0] + +_[1][0]) / 2, (+_[0][1] + +_[1][1]) / 2];
  }
  function I(_, N, S, L) {
    _.on("start.zoom", function() {
      w(this, arguments).event(L).start();
    }).on("interrupt.zoom end.zoom", function() {
      w(this, arguments).event(L).end();
    }).tween("zoom", function() {
      var T = this, H = arguments, J = w(T, H).event(L), se = t.apply(T, H), ce = S == null ? m(se) : typeof S == "function" ? S.apply(T, H) : S, Q = Math.max(se[1][0] - se[0][0], se[1][1] - se[0][1]), oe = T.__zoom, ne = typeof N == "function" ? N.apply(T, H) : N, ee = l(oe.invert(ce).concat(Q / oe.k), ne.invert(ce).concat(Q / ne.k));
      return function(K) {
        if (K === 1)
          K = ne;
        else {
          var F = ee(K), ae = Q / F[2];
          K = new tn(ae, ce[0] - F[0] * ae, ce[1] - F[1] * ae);
        }
        J.zoom(null, K);
      };
    });
  }
  function w(_, N, S) {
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
        new hx(_, {
          sourceEvent: this.sourceEvent,
          target: E,
          transform: this.that.__zoom,
          dispatch: c
        }),
        N
      );
    }
  };
  function M(_, ...N) {
    if (!e.apply(this, arguments))
      return;
    var S = w(this, N).event(_), L = this.__zoom, T = Math.max(r[0], Math.min(r[1], L.k * Math.pow(2, i.apply(this, arguments)))), H = Dt(_);
    if (S.wheel)
      (S.mouse[0][0] !== H[0] || S.mouse[0][1] !== H[1]) && (S.mouse[1] = L.invert(S.mouse[0] = H)), clearTimeout(S.wheel);
    else {
      if (L.k === T)
        return;
      S.mouse = [H, L.invert(H)], rr(this), S.start();
    }
    So(_), S.wheel = setTimeout(J, y), S.zoom("mouse", n($(x(L, T), S.mouse[0], S.mouse[1]), S.extent, s));
    function J() {
      S.wheel = null, S.end();
    }
  }
  function D(_, ...N) {
    if (p || !e.apply(this, arguments))
      return;
    var S = _.currentTarget, L = w(this, N, !0).event(_), T = Ct(_.view).on("mousemove.zoom", ce, !0).on("mouseup.zoom", Q, !0), H = Dt(_, S), J = _.clientX, se = _.clientY;
    Fp(_.view), Fs(_), L.mouse = [H, this.__zoom.invert(H)], rr(this), L.start();
    function ce(oe) {
      if (So(oe), !L.moved) {
        var ne = oe.clientX - J, ee = oe.clientY - se;
        L.moved = ne * ne + ee * ee > k;
      }
      L.event(oe).zoom("mouse", n($(L.that.__zoom, L.mouse[0] = Dt(oe, S), L.mouse[1]), L.extent, s));
    }
    function Q(oe) {
      T.on("mousemove.zoom mouseup.zoom", null), zp(oe.view, L.moved), So(oe), L.event(oe).end();
    }
  }
  function R(_, ...N) {
    if (e.apply(this, arguments)) {
      var S = this.__zoom, L = Dt(_.changedTouches ? _.changedTouches[0] : _, this), T = S.invert(L), H = S.k * (_.shiftKey ? 0.5 : 2), J = n($(x(S, H), L, T), t.apply(this, N), s);
      So(_), a > 0 ? Ct(this).transition().duration(a).call(I, J, L, _) : Ct(this).call(E.transform, J, L, _);
    }
  }
  function V(_, ...N) {
    if (e.apply(this, arguments)) {
      var S = _.touches, L = S.length, T = w(this, N, _.changedTouches.length === L).event(_), H, J, se, ce;
      for (Fs(_), J = 0; J < L; ++J)
        se = S[J], ce = Dt(se, this), ce = [ce, this.__zoom.invert(ce), se.identifier], T.touch0 ? !T.touch1 && T.touch0[2] !== ce[2] && (T.touch1 = ce, T.taps = 0) : (T.touch0 = ce, H = !0, T.taps = 1 + !!u);
      u && (u = clearTimeout(u)), H && (T.taps < 2 && (d = ce[0], u = setTimeout(function() {
        u = null;
      }, h)), rr(this), T.start());
    }
  }
  function O(_, ...N) {
    if (this.__zooming) {
      var S = w(this, N).event(_), L = _.changedTouches, T = L.length, H, J, se, ce;
      for (So(_), H = 0; H < T; ++H)
        J = L[H], se = Dt(J, this), S.touch0 && S.touch0[2] === J.identifier ? S.touch0[0] = se : S.touch1 && S.touch1[2] === J.identifier && (S.touch1[0] = se);
      if (J = S.that.__zoom, S.touch1) {
        var Q = S.touch0[0], oe = S.touch0[1], ne = S.touch1[0], ee = S.touch1[1], K = (K = ne[0] - Q[0]) * K + (K = ne[1] - Q[1]) * K, F = (F = ee[0] - oe[0]) * F + (F = ee[1] - oe[1]) * F;
        J = x(J, Math.sqrt(K / F)), se = [(Q[0] + ne[0]) / 2, (Q[1] + ne[1]) / 2], ce = [(oe[0] + ee[0]) / 2, (oe[1] + ee[1]) / 2];
      } else if (S.touch0)
        se = S.touch0[0], ce = S.touch0[1];
      else
        return;
      S.zoom("touch", n($(J, se, ce), S.extent, s));
    }
  }
  function Z(_, ...N) {
    if (this.__zooming) {
      var S = w(this, N).event(_), L = _.changedTouches, T = L.length, H, J;
      for (Fs(_), p && clearTimeout(p), p = setTimeout(function() {
        p = null;
      }, h), H = 0; H < T; ++H)
        J = L[H], S.touch0 && S.touch0[2] === J.identifier ? delete S.touch0 : S.touch1 && S.touch1[2] === J.identifier && delete S.touch1;
      if (S.touch1 && !S.touch0 && (S.touch0 = S.touch1, delete S.touch1), S.touch0)
        S.touch0[1] = this.__zoom.invert(S.touch0[0]);
      else if (S.end(), S.taps === 2 && (J = Dt(J, this), Math.hypot(d[0] - J[0], d[1] - J[1]) < g)) {
        var se = Ct(this).on("dblclick.zoom");
        se && se.apply(this, arguments);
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
var Ee = /* @__PURE__ */ ((e) => (e.Left = "left", e.Top = "top", e.Right = "right", e.Bottom = "bottom", e))(Ee || {}), nu = /* @__PURE__ */ ((e) => (e.Partial = "partial", e.Full = "full", e))(nu || {}), Tn = /* @__PURE__ */ ((e) => (e.Bezier = "default", e.SimpleBezier = "simple-bezier", e.Straight = "straight", e.Step = "step", e.SmoothStep = "smoothstep", e))(Tn || {}), En = /* @__PURE__ */ ((e) => (e.Strict = "strict", e.Loose = "loose", e))(En || {}), Sr = /* @__PURE__ */ ((e) => (e.Arrow = "arrow", e.ArrowClosed = "arrowclosed", e))(Sr || {}), Bo = /* @__PURE__ */ ((e) => (e.Free = "free", e.Vertical = "vertical", e.Horizontal = "horizontal", e))(Bo || {}), th = /* @__PURE__ */ ((e) => (e.TopLeft = "top-left", e.TopCenter = "top-center", e.TopRight = "top-right", e.BottomLeft = "bottom-left", e.BottomCenter = "bottom-center", e.BottomRight = "bottom-right", e))(th || {});
const kx = ["INPUT", "SELECT", "TEXTAREA"], _x = typeof document < "u" ? document : null;
function cl(e) {
  var t, n;
  const i = ((n = (t = e.composedPath) == null ? void 0 : t.call(e)) == null ? void 0 : n[0]) || e.target, o = typeof i?.hasAttribute == "function" ? i.hasAttribute("contenteditable") : !1, r = typeof i?.closest == "function" ? i.closest(".nokey") : null;
  return kx.includes(i?.nodeName) || o || !!r;
}
function $x(e) {
  return e.ctrlKey || e.metaKey || e.shiftKey || e.altKey;
}
function Dc(e, t, n, i) {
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
function Ex(e, t) {
  return (n) => {
    if (!n.code && !n.key)
      return !1;
    const i = xx(n.code, e);
    return Array.isArray(e) ? e.some((o) => Dc(n[i], o, t, n.type === "keyup")) : Dc(n[i], e, t, n.type === "keyup");
  };
}
function xx(e, t) {
  return t.includes(e) ? "code" : "key";
}
function Vo(e, t) {
  const n = W(() => Le(t?.target) ?? _x), i = vt(Le(e) === !0);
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
  ), Cp(["blur", "contextmenu"], a), mc(
    (...c) => s(...c),
    (c) => {
      var u, d;
      const p = Le(t?.actInsideInputWithModifier) ?? !0, h = Le(t?.preventDefault) ?? !1;
      if (o = $x(c), (!o || o && !p) && cl(c))
        return;
      const k = ((d = (u = c.composedPath) == null ? void 0 : u.call(c)) == null ? void 0 : d[0]) || c.target, g = k?.nodeName === "BUTTON" || k?.nodeName === "A";
      !h && (o || !g) && c.preventDefault(), i.value = !0;
    },
    { eventName: "keydown", target: n }
  ), mc(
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
    return c === null ? (a(), () => !1) : typeof c == "boolean" ? (a(), i.value = c, () => !1) : Array.isArray(c) || typeof c == "string" ? Ex(c, r) : c;
  }
  return i;
}
const nh = "vue-flow__node-desc", oh = "vue-flow__edge-desc", Sx = "vue-flow__aria-live", ih = ["Enter", " ", "Escape"], oo = {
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
function ln(e, t = 0, n = 1) {
  return Math.min(Math.max(e, t), n);
}
function rh(e, t) {
  return {
    x: ln(e.x, t[0][0], t[1][0]),
    y: ln(e.y, t[0][1], t[1][1])
  };
}
function Pc(e) {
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
function Cx(e) {
  return Vi(e.width) && Vi(e.height) && Vi(e.x) && Vi(e.y);
}
function Nx(e, t, n) {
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
function sh(e, t, n) {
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
function ah(e, t, n, i) {
  const o = typeof e == "string" ? e : e.id, r = /* @__PURE__ */ new Set(), s = i === "source" ? "target" : "source";
  for (const a of n)
    a[s] === o && r.add(a[i]);
  return t.filter((a) => r.has(a.id));
}
function Ix(...e) {
  if (e.length === 3) {
    const [r, s, a] = e;
    return ah(r, s, a, "target");
  }
  const [t, n] = e, i = typeof t == "string" ? t : t.id;
  return n.filter((r) => xn(r) && r.source === i).map((r) => n.find((s) => Ln(s) && s.id === r.target));
}
function Mx(...e) {
  if (e.length === 3) {
    const [r, s, a] = e;
    return ah(r, s, a, "source");
  }
  const [t, n] = e, i = typeof t == "string" ? t : t.id;
  return n.filter((r) => xn(r) && r.target === i).map((r) => n.find((s) => Ln(s) && s.id === r.source));
}
function lh({ source: e, sourceHandle: t, target: n, targetHandle: i }) {
  return `vueflow__edge-${e}${t ?? ""}-${n}${i ?? ""}`;
}
function Tx(e, t) {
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
  return r ? ns(a, s) : a;
}
function uh(e, t) {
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
function ch({ x: e, y: t, x2: n, y2: i }) {
  return {
    x: e,
    y: t,
    width: n - e,
    height: i - t
  };
}
function Ox(e, t) {
  return ch(uh(Ir(e), Ir(t)));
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
    t = uh(
      t,
      Ir({
        ...i.computedPosition,
        ...i.dimensions
      })
    );
  }
  return ch(t);
}
function dh(e, t, n = { x: 0, y: 0, zoom: 1 }, i = !1, o = !1) {
  const r = {
    ...ti(t, n),
    width: t.width / n.zoom,
    height: t.height / n.zoom
  }, s = [];
  for (const a of e) {
    const { dimensions: l, selectable: c = !0, hidden: u = !1 } = a, d = l.width ?? a.width ?? null, p = l.height ?? a.height ?? null;
    if (o && !c || u)
      continue;
    const h = Nr(r, Cr(a)), y = d === null || p === null, k = i && h > 0, g = (d ?? 0) * (p ?? 0);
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
function Ax(e, t, n) {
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
function Rx(e, t, n, i, o, r) {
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
function Lc(e, t, n, i, o, r = 0.1) {
  const s = Ax(r, t, n), a = (t - s.x) / e.width, l = (n - s.y) / e.height, c = Math.min(a, l), u = ln(c, i, o), d = e.x + e.width / 2, p = e.y + e.height / 2, h = t / 2 - d * u, y = n / 2 - p * u, k = Rx(e, h, y, u, t, n), g = {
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
function Dx(e, t) {
  return {
    x: t.x + e.x,
    y: t.y + e.y,
    z: (e.z > t.z ? e.z : t.z) + 1
  };
}
function fh(e, t) {
  if (!e.parentNode)
    return !1;
  const n = t.get(e.parentNode);
  return n ? n.selected ? !0 : fh(n, t) : !1;
}
function ni(e, t) {
  return typeof e > "u" ? "" : typeof e == "string" ? e : `${t ? `${t}__` : ""}${Object.keys(e).sort().map((i) => `${i}=${e[i]}`).join("&")}`;
}
function dl(e) {
  const t = e.ctrlKey && oi() ? 10 : 1;
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * t;
}
function Bc(e, t, n) {
  return e < t ? ln(Math.abs(e - t), 1, t) / t : e > n ? -ln(Math.abs(e - n), 1, t) / t : 0;
}
function ph(e, t, n = 15, i = 40) {
  const o = Bc(e.x, i, t.width - i) * n, r = Bc(e.y, i, t.height - i) * n;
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
function Vc(e, t) {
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
              l && Oo(l) && (!!l.dimensions.width && !!l.dimensions.height ? zs(s, l) : Ue(() => {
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
function Fc(e) {
  return {
    item: e,
    type: "add"
  };
}
function zc(e) {
  return {
    id: e,
    type: "remove"
  };
}
function Hc(e, t, n, i, o) {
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
const Uc = () => {
};
function Se(e) {
  const t = /* @__PURE__ */ new Set();
  let n = Uc, i = () => !1;
  const o = () => t.size > 0 || i(), r = (p) => {
    n = p;
  }, s = () => {
    n = Uc;
  }, a = (p) => {
    i = p;
  }, l = () => {
    i = () => !1;
  }, c = (p) => {
    t.delete(p);
  };
  return {
    on: (p) => {
      t.add(p);
      const h = () => c(p);
      return Xo(h), { off: h };
    },
    off: c,
    trigger: (p) => {
      const h = [n];
      return o() ? h.push(...t) : e && h.push(e), Promise.allSettled(h.map((y) => y(p)));
    },
    hasListeners: o,
    listeners: t,
    setEmitter: r,
    removeEmitter: s,
    setHasEmitListeners: a,
    removeHasEmitListeners: l
  };
}
function qc(e, t, n) {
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
function Px(e, t, n, i) {
  var o, r;
  const s = /* @__PURE__ */ new Map();
  for (const [a, l] of e)
    (l.selected || l.id === i) && (!l.parentNode || !fh(l, e)) && (l.draggable || t && typeof l.draggable > "u") && e.get(a) && s.set(a, {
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
function hh(e) {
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
function Lx(e, t, n) {
  const [i, o, r, s] = typeof e != "string" ? hh(e.padding) : [0, 0, 0, 0];
  return n && typeof n.computedPosition.x < "u" && typeof n.computedPosition.y < "u" && typeof n.dimensions.width < "u" && typeof n.dimensions.height < "u" ? [
    [n.computedPosition.x + s, n.computedPosition.y + i],
    [
      n.computedPosition.x + n.dimensions.width - o,
      n.computedPosition.y + n.dimensions.height - r
    ]
  ] : !1;
}
function Bx(e, t, n, i) {
  let o = e.extent || n;
  if ((o === "parent" || !Array.isArray(o) && o?.range === "parent") && !e.expandParent)
    if (e.parentNode && i && e.dimensions.width && e.dimensions.height) {
      const r = Lx(o, e, i);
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
    const [r, s, a, l] = hh(o.padding), c = i?.computedPosition.x || 0, u = i?.computedPosition.y || 0;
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
function Vx({ width: e, height: t }, n) {
  return [n[0], [n[1][0] - (e || 0), n[1][1] - (t || 0)]];
}
function iu(e, t, n, i, o) {
  const r = Vx(e.dimensions, Bx(e, n, i, o)), s = rh(t, r);
  return {
    position: {
      x: s.x - (o?.computedPosition.x || 0),
      y: s.y - (o?.computedPosition.y || 0)
    },
    computedPosition: s
  };
}
function co(e, t, n = Ee.Left, i = !1) {
  const o = (t?.x ?? 0) + e.computedPosition.x, r = (t?.y ?? 0) + e.computedPosition.y, { width: s, height: a } = t ?? Ux(e);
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
function Wc(e, t) {
  return e && (t ? e.find((n) => n.id === t) : e[0]) || null;
}
function Fx({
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
  }), d = Math.max(0, Math.min(u.x2, c.x2) - Math.max(u.x, c.x)), p = Math.max(0, Math.min(u.y2, c.y2) - Math.max(u.y, c.y));
  return Math.ceil(d * p) > 0;
}
function zx(e, t, n = !1) {
  const i = typeof e.zIndex == "number";
  let o = i ? e.zIndex : 0;
  const r = t(e.source), s = t(e.target);
  return !r || !s ? 0 : (n && (o = i ? e.zIndex : Math.max(r.computedPosition.z || 0, s.computedPosition.z || 0)), o);
}
var ot = /* @__PURE__ */ ((e) => (e.MISSING_STYLES = "MISSING_STYLES", e.MISSING_VIEWPORT_DIMENSIONS = "MISSING_VIEWPORT_DIMENSIONS", e.NODE_INVALID = "NODE_INVALID", e.NODE_NOT_FOUND = "NODE_NOT_FOUND", e.NODE_MISSING_PARENT = "NODE_MISSING_PARENT", e.NODE_TYPE_MISSING = "NODE_TYPE_MISSING", e.NODE_EXTENT_INVALID = "NODE_EXTENT_INVALID", e.EDGE_INVALID = "EDGE_INVALID", e.EDGE_NOT_FOUND = "EDGE_NOT_FOUND", e.EDGE_SOURCE_MISSING = "EDGE_SOURCE_MISSING", e.EDGE_TARGET_MISSING = "EDGE_TARGET_MISSING", e.EDGE_TYPE_MISSING = "EDGE_TYPE_MISSING", e.EDGE_SOURCE_TARGET_SAME = "EDGE_SOURCE_TARGET_SAME", e.EDGE_SOURCE_TARGET_MISSING = "EDGE_SOURCE_TARGET_MISSING", e.EDGE_ORPHANED = "EDGE_ORPHANED", e.USEVUEFLOW_OPTIONS = "USEVUEFLOW_OPTIONS", e))(ot || {});
const jc = {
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
    super((i = jc[t]) == null ? void 0 : i.call(jc, ...n)), this.name = "VueFlowError", this.code = t, this.args = n;
  }
}
function ru(e) {
  return "clientX" in e;
}
function Hx(e) {
  return "sourceEvent" in e;
}
function Vt(e, t) {
  const n = ru(e);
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
function Ux(e) {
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
const qx = () => !0;
function Us(e) {
  e?.classList.remove("valid", "connecting", "vue-flow__handle-valid", "vue-flow__handle-connecting");
}
function Wx(e, t, n) {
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
const jx = 250;
function Gx(e, t, n, i) {
  var o, r;
  let s = [], a = Number.POSITIVE_INFINITY;
  const l = Wx(e, n, t + jx);
  for (const c of l) {
    const u = [...((o = c.handleBounds) == null ? void 0 : o.source) ?? [], ...((r = c.handleBounds) == null ? void 0 : r.target) ?? []];
    for (const d of u) {
      if (i.nodeId === d.nodeId && i.type === d.type && i.id === d.id)
        continue;
      const { x: p, y: h } = co(c, d, d.position, !0), y = Math.sqrt((p - e.x) ** 2 + (h - e.y) ** 2);
      y > t || (y < a ? (s = [{ ...d, x: p, y: h }], a = y) : y === a && s.push({ ...d, x: p, y: h }));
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
function Gc(e, {
  handle: t,
  connectionMode: n,
  fromNodeId: i,
  fromHandleId: o,
  fromType: r,
  doc: s,
  lib: a,
  flowId: l,
  isValidConnection: c = qx
}, u, d, p, h) {
  const y = r === "target", k = t ? s.querySelector(`.${a}-flow__handle[data-id="${l}-${t?.nodeId}-${t?.id}-${t?.type}"]`) : null, { x: g, y: E } = Vt(e), x = s.elementFromPoint(g, E), $ = x?.classList.contains(`${a}-flow__handle`) ? x : k, m = {
    handleDomNode: $,
    isValid: !1,
    connection: null,
    toHandle: null
  };
  if ($) {
    const I = vh(void 0, $), w = $.getAttribute("data-nodeid"), P = $.getAttribute("data-handleid"), M = $.classList.contains("connectable"), D = $.classList.contains("connectableend");
    if (!w || !I)
      return m;
    const R = {
      source: y ? w : i,
      sourceHandle: y ? P : o,
      target: y ? i : w,
      targetHandle: y ? o : P
    };
    m.connection = R;
    const O = M && D && (n === En.Strict ? y && I === "source" || !y && I === "target" : w !== i || P !== o);
    m.isValid = O && c(R, {
      nodes: d,
      edges: u,
      sourceNode: p(R.source),
      targetNode: p(R.target)
    }), m.toHandle = gh(w, I, P, h, n, !0);
  }
  return m;
}
function vh(e, t) {
  return e || (t?.classList.contains("target") ? "target" : t?.classList.contains("source") ? "source" : null);
}
function Yx(e, t) {
  let n = null;
  return t ? n = "valid" : e && !t && (n = "invalid"), n;
}
function Xx(e, t) {
  let n = null;
  return t ? n = !0 : e && !t && (n = !1), n;
}
function gh(e, t, n, i, o, r = !1) {
  var s, a, l;
  const c = i.get(e);
  if (!c)
    return null;
  const u = o === En.Strict ? (s = c.handleBounds) == null ? void 0 : s[t] : [...((a = c.handleBounds) == null ? void 0 : a.source) ?? [], ...((l = c.handleBounds) == null ? void 0 : l.target) ?? []], d = (n ? u?.find((p) => p.id === n) : u?.[0]) ?? null;
  return d && r ? { ...d, ...co(c, d, d.position, !0) } : d;
}
const fl = {
  [Ee.Left]: Ee.Right,
  [Ee.Right]: Ee.Left,
  [Ee.Top]: Ee.Bottom,
  [Ee.Bottom]: Ee.Top
}, Kx = ["production", "prod"];
function gi(e, ...t) {
  mh() && console.warn(`[Vue Flow]: ${e}`, ...t);
}
function mh() {
  return !Kx.includes("production");
}
function Yc(e, t, n, i, o) {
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
function pl(e, t, n, i, o, r = !1, s) {
  o.value = !1, e.selected ? (r || e.selected && t) && (i([e]), Ue(() => {
    s.blur();
  })) : n([e]);
}
function et(e) {
  return typeof f(e) < "u";
}
function Zx(e, t, n, i) {
  if (!e || !e.source || !e.target)
    return n(new st(ot.EDGE_INVALID, e?.id ?? "[ID UNKNOWN]")), !1;
  let o;
  return xn(e) ? o = e : o = {
    ...e,
    id: lh(e)
  }, o = sh(o, void 0, i), Tx(o, t) ? !1 : o;
}
function Jx(e, t, n, i, o) {
  if (!t.source || !t.target)
    return o(new st(ot.EDGE_INVALID, e.id)), !1;
  if (!n)
    return o(new st(ot.EDGE_NOT_FOUND, e.id)), !1;
  const { id: r, ...s } = e;
  return {
    ...s,
    id: i ? lh(t) : r,
    source: t.source,
    target: t.target,
    sourceHandle: t.sourceHandle,
    targetHandle: t.targetHandle
  };
}
function Xc(e, t, n) {
  const i = {}, o = [];
  for (let r = 0; r < e.length; ++r) {
    const s = e[r];
    if (!Ln(s)) {
      n(
        new st(ot.NODE_INVALID, s?.id) || `[ID UNKNOWN|INDEX ${r}]`
      );
      continue;
    }
    const a = Nx(s, t(s.id), s.parentNode);
    s.parentNode && (i[s.parentNode] = !0), o[r] = a;
  }
  for (const r of o) {
    const s = t(r.parentNode) || o.find((a) => a.id === r.parentNode);
    r.parentNode && !s && n(new st(ot.NODE_MISSING_PARENT, r.id, r.parentNode)), (r.parentNode || i[r.id]) && (i[r.id] && (r.isParent = !0), s && (s.isParent = !0));
  }
  return o;
}
function Kc(e, t, n, i, o, r) {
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
    Kc("source", l, u, e, o, s), Kc("target", l, c, e, r, a);
  }
}
function Zc(e, t) {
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
    const u = xn(c) ? c : Zx(c, a, o, r);
    if (!u)
      continue;
    const d = n(u.source), p = n(u.target);
    if (!d || !p) {
      o(new st(ot.EDGE_SOURCE_TARGET_MISSING, u.id, u.source, u.target));
      continue;
    }
    if (!d) {
      o(new st(ot.EDGE_SOURCE_MISSING, u.id, u.source));
      continue;
    }
    if (!p) {
      o(new st(ot.EDGE_TARGET_MISSING, u.id, u.target));
      continue;
    }
    if (t && !t(u, {
      edges: a,
      nodes: s,
      sourceNode: d,
      targetNode: p
    })) {
      o(new st(ot.EDGE_INVALID, u.id));
      continue;
    }
    const h = i(u.id);
    l.push({
      ...sh(u, h, r),
      sourceNode: d,
      targetNode: p
    });
  }
  return l;
}
const Jc = Symbol("vueFlow"), su = Symbol("nodeId"), yh = Symbol("nodeRef"), Qx = Symbol("edgeId"), eS = Symbol("edgeRef"), os = Symbol("slots");
function wh(e) {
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
    panBy: p,
    findNode: h,
    multiSelectionActive: y,
    nodesSelectionActive: k,
    selectNodesOnDrag: g,
    removeSelectedElements: E,
    addSelectedNodes: x,
    updateNodePositions: $,
    emits: m
  } = He(), { onStart: I, onDrag: w, onStop: P, onClick: M, el: D, disabled: R, id: V, selectable: O, dragHandle: Z } = e, _ = vt(!1);
  let N = [], S, L = null, T = { x: void 0, y: void 0 }, H = { x: 0, y: 0 }, J = null, se = !1, ce = !1, Q = 0, oe = !1;
  const ne = bh(), ee = ({ x: be, y: xe }) => {
    T = { x: be, y: xe };
    let q = !1;
    if (N = N.map((U) => {
      const A = { x: be - U.distance.x, y: xe - U.distance.y }, { computedPosition: z } = iu(
        U,
        n.value ? ns(A, i.value) : A,
        m.error,
        s.value,
        U.parentNode ? h(U.parentNode) : void 0
      );
      return q = q || U.position.x !== z.x || U.position.y !== z.y, U.position = z, U;
    }), ce = ce || q, !!q && ($(N, !0, !0), _.value = !0, J)) {
      const [U, A] = Hs({
        id: V,
        dragItems: N,
        findNode: h
      });
      w({ event: J, node: U, nodes: A });
    }
  }, K = () => {
    if (!L)
      return;
    const [be, xe] = ph(H, L, u.value);
    if (be !== 0 || xe !== 0) {
      const q = {
        x: (T.x ?? 0) - be / l.value.zoom,
        y: (T.y ?? 0) - xe / l.value.zoom
      };
      p({ x: be, y: xe }) && ee(q);
    }
    Q = requestAnimationFrame(K);
  }, F = (be, xe) => {
    se = !0;
    const q = h(V);
    !g.value && !y.value && q && (q.selected || E()), q && Le(O) && g.value && pl(
      q,
      y.value,
      x,
      E,
      k,
      !1,
      xe
    );
    const U = ne(be.sourceEvent);
    if (T = U, N = Px(r.value, d.value, U, V), N.length) {
      const [A, z] = Hs({
        id: V,
        dragItems: N,
        findNode: h
      });
      I({ event: be.sourceEvent, node: A, nodes: z });
    }
  }, ae = (be, xe) => {
    var q;
    be.sourceEvent.type === "touchmove" && be.sourceEvent.touches.length > 1 || (ce = !1, a.value === 0 && F(be, xe), T = ne(be.sourceEvent), L = ((q = t.value) == null ? void 0 : q.getBoundingClientRect()) || null, H = Vt(be.sourceEvent, L));
  }, ye = (be, xe) => {
    const q = ne(be.sourceEvent);
    if (!oe && se && c.value && (oe = !0, K()), !se) {
      const U = q.xSnapped - (T.x ?? 0), A = q.ySnapped - (T.y ?? 0);
      Math.sqrt(U * U + A * A) > a.value && F(be, xe);
    }
    (T.x !== q.xSnapped || T.y !== q.ySnapped) && N.length && se && (J = be.sourceEvent, H = Vt(be.sourceEvent, L), ee(q));
  }, Te = (be) => {
    let xe = !1;
    if (!se && !_.value && !y.value) {
      const q = be.sourceEvent, U = ne(q), A = U.xSnapped - (T.x ?? 0), z = U.ySnapped - (T.y ?? 0), X = Math.sqrt(A * A + z * z);
      X !== 0 && X <= a.value && (M?.(q), xe = !0);
    }
    if (N.length && !xe) {
      ce && ($(N, !1, !1), ce = !1);
      const [q, U] = Hs({
        id: V,
        dragItems: N,
        findNode: h
      });
      P({ event: be.sourceEvent, node: q, nodes: U });
    }
    N = [], _.value = !1, oe = !1, se = !1, T = { x: void 0, y: void 0 }, cancelAnimationFrame(Q);
  };
  return Ne([() => Le(R), D], ([be, xe], q, U) => {
    if (xe) {
      const A = Ct(xe);
      be || (S = C$().on("start", (z) => ae(z, xe)).on("drag", (z) => ye(z, xe)).on("end", (z) => Te(z)).filter((z) => {
        const X = z.target, he = Le(Z);
        return !z.button && (!o.value || !qc(X, `.${o.value}`, xe) && (!he || qc(X, he, xe)));
      }), A.call(S)), U(() => {
        A.on(".drag", null), S && (S.on("start", null), S.on("drag", null), S.on("end", null));
      });
    }
  }), _;
}
function tS() {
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
function nS(e, t) {
  const n = tS();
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
function bh() {
  const { viewport: e, snapGrid: t, snapToGrid: n, vueFlowRef: i } = He();
  return (o) => {
    var r;
    const s = ((r = i.value) == null ? void 0 : r.getBoundingClientRect()) ?? { left: 0, top: 0 }, a = Hx(o) ? o.sourceEvent : o, { x: l, y: c } = Vt(a, s), u = ti({ x: l, y: c }, e.value), { x: d, y: p } = n.value ? ns(u, t.value) : u;
    return {
      xSnapped: d,
      ySnapped: p,
      ...u
    };
  };
}
function Fi() {
  return !0;
}
function kh({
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
    connectionClickStartHandle: p,
    nodesConnectable: h,
    autoPanOnConnect: y,
    autoPanSpeed: k,
    findNode: g,
    panBy: E,
    startConnection: x,
    updateConnection: $,
    endConnection: m,
    emits: I,
    viewport: w,
    edges: P,
    nodes: M,
    isValidConnection: D,
    nodeLookup: R
  } = He();
  let V = null, O = !1, Z = null;
  function _(S) {
    var L;
    const T = Le(n) === "target", H = ru(S), J = Pc(S.target), se = S.currentTarget;
    if (se && (H && S.button === 0 || !H)) {
      let ce = function(ke) {
        q = Vt(ke, Te), ee = Gx(
          ti(q, w.value, !1, [1, 1]),
          u.value,
          R.value,
          z
        ), U || (A(), U = !0);
        const Oe = Gc(
          ke,
          {
            handle: ee,
            connectionMode: c.value,
            fromNodeId: Le(t),
            fromHandleId: Le(e),
            fromType: T ? "target" : "source",
            isValidConnection: ne,
            doc: J,
            lib: "vue",
            flowId: a,
            nodeLookup: R.value
          },
          P.value,
          M.value,
          g,
          R.value
        );
        Z = Oe.handleDomNode, V = Oe.connection, O = Xx(!!ee, Oe.isValid);
        const De = {
          // from stays the same
          ...Ie,
          isValid: O,
          to: Oe.toHandle && O ? ei({ x: Oe.toHandle.x, y: Oe.toHandle.y }, w.value) : q,
          toHandle: Oe.toHandle,
          toPosition: O && Oe.toHandle ? Oe.toHandle.position : fl[z.position],
          toNode: Oe.toHandle ? R.value.get(Oe.toHandle.nodeId) : null
        };
        if (O && ee && Ie?.toHandle && De.toHandle && Ie.toHandle.type === De.toHandle.type && Ie.toHandle.nodeId === De.toHandle.nodeId && Ie.toHandle.id === De.toHandle.id && Ie.to.x === De.to.x && Ie.to.y === De.to.y)
          return;
        const Ve = ee ?? Oe.toHandle;
        if ($(
          Ve && O ? ei(
            {
              x: Ve.x,
              y: Ve.y
            },
            w.value
          ) : q,
          Ve,
          Yx(!!Ve, O)
        ), Ie = De, !ee && !O && !Z)
          return Us(xe);
        V && V.source !== V.target && Z && (Us(xe), xe = Z, Z.classList.add("connecting", "vue-flow__handle-connecting"), Z.classList.toggle("valid", !!O), Z.classList.toggle("vue-flow__handle-valid", !!O));
      }, Q = function(ke) {
        "touches" in ke && ke.touches.length > 0 || ((ee || Z) && V && O && (r ? r(ke, V) : I.connect(V)), I.connectEnd(ke), o && s?.(ke), Us(xe), cancelAnimationFrame(K), m(ke), U = !1, O = !1, V = null, Z = null, J.removeEventListener("mousemove", ce), J.removeEventListener("mouseup", Q), J.removeEventListener("touchmove", ce), J.removeEventListener("touchend", Q));
      };
      const oe = g(Le(t));
      let ne = Le(i) || D.value || Fi;
      !ne && oe && (ne = (T ? oe.isValidSourcePos : oe.isValidTargetPos) || Fi);
      let ee, K = 0;
      const { x: F, y: ae } = Vt(S), ye = vh(Le(o), se), Te = (L = l.value) == null ? void 0 : L.getBoundingClientRect();
      if (!Te || !ye)
        return;
      const be = gh(Le(t), ye, Le(e), R.value, c.value);
      if (!be)
        return;
      let xe, q = Vt(S, Te), U = !1;
      const A = () => {
        if (!y.value)
          return;
        const [ke, Oe] = ph(q, Te, k.value);
        E({ x: ke, y: Oe }), K = requestAnimationFrame(A);
      }, z = {
        ...be,
        nodeId: Le(t),
        type: ye,
        position: be.position
      }, X = R.value.get(Le(t)), $e = {
        inProgress: !0,
        isValid: null,
        from: co(X, z, Ee.Left, !0),
        fromHandle: z,
        fromPosition: z.position,
        fromNode: X,
        to: q,
        toHandle: null,
        toPosition: fl[z.position],
        toNode: null
      };
      x(
        {
          nodeId: Le(t),
          id: Le(e),
          type: ye,
          position: se?.getAttribute("data-handlepos") || Ee.Top,
          ...q
        },
        {
          x: F - Te.left,
          y: ae - Te.top
        }
      ), I.connectStart({ event: S, nodeId: Le(t), handleId: Le(e), handleType: ye });
      let Ie = $e;
      J.addEventListener("mousemove", ce), J.addEventListener("mouseup", Q), J.addEventListener("touchmove", ce), J.addEventListener("touchend", Q);
    }
  }
  function N(S) {
    var L, T;
    if (!d.value)
      return;
    const H = Le(n) === "target";
    if (!p.value) {
      I.clickConnectStart({ event: S, nodeId: Le(t), handleId: Le(e) }), x(
        {
          nodeId: Le(t),
          type: Le(n),
          id: Le(e),
          position: Ee.Top,
          ...Vt(S)
        },
        void 0,
        !0
      );
      return;
    }
    let J = Le(i) || D.value || Fi;
    const se = g(Le(t));
    if (!J && se && (J = (H ? se.isValidSourcePos : se.isValidTargetPos) || Fi), se && (typeof se.connectable > "u" ? h.value : se.connectable) === !1)
      return;
    const ce = Pc(S.target), Q = Gc(
      S,
      {
        handle: {
          nodeId: Le(t),
          id: Le(e),
          type: Le(n),
          position: Ee.Top,
          ...Vt(S)
        },
        connectionMode: c.value,
        fromNodeId: p.value.nodeId,
        fromHandleId: p.value.id ?? null,
        fromType: p.value.type,
        isValidConnection: J,
        doc: ce,
        lib: "vue",
        flowId: a,
        nodeLookup: R.value
      },
      P.value,
      M.value,
      g,
      R.value
    ), oe = ((L = Q.connection) == null ? void 0 : L.source) === ((T = Q.connection) == null ? void 0 : T.target);
    Q.isValid && Q.connection && !oe && I.connect(Q.connection), I.clickConnectEnd(S), m(S, !0);
  }
  return {
    handlePointerDown: _,
    handleClick: N
  };
}
function oS() {
  return Tt(su, "");
}
function _h(e) {
  const t = e ?? oS() ?? "", n = Tt(yh, G(null)), { findNode: i, edges: o, emits: r } = He(), s = i(t);
  return s || r.error(new st(ot.NODE_NOT_FOUND, t)), {
    id: t,
    nodeEl: n,
    node: s,
    parentNode: W(() => i(s.parentNode)),
    connectedEdges: W(() => On([s], o.value))
  };
}
function iS() {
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
function rS(e, t) {
  const n = iS();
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
function $h() {
  const { getSelectedNodes: e, nodeExtent: t, updateNodePositions: n, findNode: i, snapGrid: o, snapToGrid: r, nodesDraggable: s, emits: a } = He();
  return (l, c = !1) => {
    const u = r.value ? o.value[0] : 5, d = r.value ? o.value[1] : 5, p = c ? 4 : 1, h = l.x * u * p, y = l.y * d * p, k = [];
    for (const g of e.value)
      if (g.draggable || s && typeof g.draggable > "u") {
        const E = { x: g.computedPosition.x + h, y: g.computedPosition.y + y }, { position: x } = iu(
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
const zi = 0.1, sS = (e) => ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
function vn() {
  return gi("Viewport not initialized yet."), Promise.resolve(!1);
}
const aS = {
  zoomIn: vn,
  zoomOut: vn,
  zoomTo: vn,
  fitView: vn,
  setCenter: vn,
  fitBounds: vn,
  project: (e) => e,
  screenToFlowCoordinate: (e) => e,
  flowToScreenCoordinate: (e) => e,
  setViewport: vn,
  setTransform: vn,
  getViewport: () => ({ x: 0, y: 0, zoom: 1 }),
  getTransform: () => ({ x: 0, y: 0, zoom: 1 }),
  viewportInitialized: !1
};
function lS(e) {
  function t(i, o) {
    return new Promise((r) => {
      e.d3Selection && e.d3Zoom ? e.d3Zoom.interpolate(o?.interpolate === "linear" ? Lo : nr).scaleBy(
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
      const { x: c, y: u } = rh({ x: -i, y: -o }, e.translateExtent), d = uo.translate(-c, -u).scale(r);
      e.d3Selection && e.d3Zoom ? (l = e.d3Zoom) == null || l.interpolate(s?.interpolate === "linear" ? Lo : nr).transform(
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
      e.d3Selection && e.d3Zoom ? e.d3Zoom.interpolate(r?.interpolate === "linear" ? Lo : nr).scaleTo(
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
      padding: zi,
      includeHiddenNodes: !1,
      duration: 0
    }) => {
      var r, s;
      const a = [];
      for (const p of e.nodes)
        p.dimensions.width && p.dimensions.height && (o?.includeHiddenNodes || !p.hidden) && (!((r = o.nodes) != null && r.length) || (s = o.nodes) != null && s.length && o.nodes.includes(p.id)) && a.push(p);
      if (!a.length)
        return Promise.resolve(!1);
      const l = ou(a), { x: c, y: u, zoom: d } = Lc(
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
      const { x: s, y: a, zoom: l } = Lc(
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
  } : aS);
}
function js(e, t = 0, n = sS, i = () => {
}) {
  const o = typeof t == "number" && t > 0;
  return o || i(), o ? e.transition().duration(t).ease(n).on("end", i) : e;
}
function uS(e, t, n) {
  const i = Kf(!0);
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
            (m = e.modelValue) != null && m.value && Array.isArray(e.modelValue.value) && (k?.pause(), e.modelValue.value = [...x, ...$], Ue(() => {
              k?.resume();
            }));
          },
          { immediate: E }
        ), Ji(() => {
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
            ($ = e.nodes) != null && $.value && Array.isArray(e.nodes.value) && (k?.pause(), e.nodes.value = [...x], Ue(() => {
              k?.resume();
            }));
          },
          { immediate: E }
        ), Ji(() => {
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
            ($ = e.edges) != null && $.value && Array.isArray(e.edges.value) && (k?.pause(), e.edges.value = [...x], Ue(() => {
              k?.resume();
            }));
          },
          { immediate: E }
        ), Ji(() => {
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
    }, p = () => {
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
          const x = Pe(() => t[E]), $ = n[E];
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
      o(), r(), s(), l(), a(), c(), u(), d(), p(), h();
    })();
  }), () => i.stop();
}
function cS() {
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
function dS(e, t) {
  const n = Wn();
  lw(() => {
    for (const [o, r] of Object.entries(t.value)) {
      const s = (a) => {
        e(o, a);
      };
      r.setEmitter(s), Xo(r.removeEmitter), r.setHasEmitListeners(() => i(o)), Xo(r.removeHasEmitListeners);
    }
  });
  function i(o) {
    var r;
    const s = fS(o);
    return !!((r = n?.vnode.props) == null ? void 0 : r[s]);
  }
}
function fS(e) {
  const [t, ...n] = e.split(":");
  return `on${t.replace(/(?:^|-)(\w)/g, (o, r) => r.toUpperCase())}${n.length ? `:${n.join(":")}` : ""}`;
}
function Eh() {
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
    hooks: cS(),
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
const pS = [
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
function hS(e, t, n) {
  const i = lS(e), o = (q) => {
    const U = q ?? [];
    e.hooks.updateNodeInternals.trigger(U);
  }, r = (q) => Mx(q, e.nodes, e.edges), s = (q) => Ix(q, e.nodes, e.edges), a = (q) => On(q, e.edges), l = ({ id: q, type: U, nodeId: A }) => {
    var z;
    const X = q ? `-${U}-${q}` : `-${U}`;
    return Array.from(((z = e.connectionLookup.get(`${A}${X}`)) == null ? void 0 : z.values()) ?? []);
  }, c = (q) => {
    if (q)
      return t.value.get(q);
  }, u = (q) => {
    if (q)
      return n.value.get(q);
  }, d = (q, U, A) => {
    var z, X;
    const he = [];
    for (const $e of q) {
      const Ie = {
        id: $e.id,
        type: "position",
        dragging: A,
        from: $e.from
      };
      if (U && (Ie.position = $e.position, $e.parentNode)) {
        const ke = c($e.parentNode);
        Ie.position = {
          x: Ie.position.x - (((z = ke?.computedPosition) == null ? void 0 : z.x) ?? 0),
          y: Ie.position.y - (((X = ke?.computedPosition) == null ? void 0 : X.y) ?? 0)
        };
      }
      he.push(Ie);
    }
    he?.length && e.hooks.nodesChange.trigger(he);
  }, p = (q) => {
    if (!e.vueFlowRef)
      return;
    const U = e.vueFlowRef.querySelector(".vue-flow__transformationpane");
    if (!U)
      return;
    const A = window.getComputedStyle(U), { m22: z } = new window.DOMMatrixReadOnly(A.transform), X = [];
    for (const he of q) {
      const $e = he, Ie = c($e.id);
      if (Ie) {
        const ke = ts($e.nodeElement);
        if (!!(ke.width && ke.height && (Ie.dimensions.width !== ke.width || Ie.dimensions.height !== ke.height || $e.forceUpdate))) {
          const De = $e.nodeElement.getBoundingClientRect();
          Ie.dimensions = ke, Ie.handleBounds.source = Yc("source", $e.nodeElement, De, z, Ie.id), Ie.handleBounds.target = Yc("target", $e.nodeElement, De, z, Ie.id), X.push({
            id: Ie.id,
            type: "dimensions",
            dimensions: ke
          });
        }
      }
    }
    !e.fitViewOnInitDone && e.fitViewOnInit && i.value.fitView().then(() => {
      e.fitViewOnInitDone = !0;
    }), X.length && e.hooks.nodesChange.trigger(X);
  }, h = (q, U) => {
    const A = /* @__PURE__ */ new Set(), z = /* @__PURE__ */ new Set();
    for (const $e of q)
      Ln($e) ? A.add($e.id) : xn($e) && z.add($e.id);
    const X = wn(t.value, A, !0), he = wn(n.value, z);
    if (e.multiSelectionActive) {
      for (const $e of A)
        X.push(mn($e, U));
      for (const $e of z)
        he.push(mn($e, U));
    }
    X.length && e.hooks.nodesChange.trigger(X), he.length && e.hooks.edgesChange.trigger(he);
  }, y = (q) => {
    if (e.multiSelectionActive) {
      const U = q.map((A) => mn(A.id, !0));
      e.hooks.nodesChange.trigger(U);
      return;
    }
    e.hooks.nodesChange.trigger(wn(t.value, new Set(q.map((U) => U.id)), !0)), e.hooks.edgesChange.trigger(wn(n.value));
  }, k = (q) => {
    if (e.multiSelectionActive) {
      const U = q.map((A) => mn(A.id, !0));
      e.hooks.edgesChange.trigger(U);
      return;
    }
    e.hooks.edgesChange.trigger(wn(n.value, new Set(q.map((U) => U.id)))), e.hooks.nodesChange.trigger(wn(t.value, /* @__PURE__ */ new Set(), !0));
  }, g = (q) => {
    h(q, !0);
  }, E = (q) => {
    const A = (q || e.nodes).map((z) => (z.selected = !1, mn(z.id, !1)));
    e.hooks.nodesChange.trigger(A);
  }, x = (q) => {
    const A = (q || e.edges).map((z) => (z.selected = !1, mn(z.id, !1)));
    e.hooks.edgesChange.trigger(A);
  }, $ = (q) => {
    if (!q || !q.length)
      return h([], !1);
    const U = q.reduce(
      (A, z) => {
        const X = mn(z.id, !1);
        return Ln(z) ? A.nodes.push(X) : A.edges.push(X), A;
      },
      { nodes: [], edges: [] }
    );
    U.nodes.length && e.hooks.nodesChange.trigger(U.nodes), U.edges.length && e.hooks.edgesChange.trigger(U.edges);
  }, m = (q) => {
    var U;
    (U = e.d3Zoom) == null || U.scaleExtent([q, e.maxZoom]), e.minZoom = q;
  }, I = (q) => {
    var U;
    (U = e.d3Zoom) == null || U.scaleExtent([e.minZoom, q]), e.maxZoom = q;
  }, w = (q) => {
    var U;
    (U = e.d3Zoom) == null || U.translateExtent(q), e.translateExtent = q;
  }, P = (q) => {
    e.nodeExtent = q, o();
  }, M = (q) => {
    var U;
    (U = e.d3Zoom) == null || U.clickDistance(q);
  }, D = (q) => {
    e.nodesDraggable = q, e.nodesConnectable = q, e.elementsSelectable = q;
  }, R = (q) => {
    const U = q instanceof Function ? q(e.nodes) : q;
    !e.initialized && !U.length || (e.nodes = Xc(U, c, e.hooks.error.trigger));
  }, V = (q) => {
    const U = q instanceof Function ? q(e.edges) : q;
    if (!e.initialized && !U.length)
      return;
    const A = Ws(
      U,
      e.isValidConnection,
      c,
      u,
      e.hooks.error.trigger,
      e.defaultEdgeOptions,
      e.nodes,
      e.edges
    );
    qs(e.connectionLookup, n.value, A), e.edges = A;
  }, O = (q) => {
    const U = q instanceof Function ? q([...e.nodes, ...e.edges]) : q;
    !e.initialized && !U.length || (R(U.filter(Ln)), V(U.filter(xn)));
  }, Z = (q) => {
    let U = q instanceof Function ? q(e.nodes) : q;
    U = Array.isArray(U) ? U : [U];
    const A = Xc(U, c, e.hooks.error.trigger), z = [];
    for (const X of A)
      z.push(Fc(X));
    z.length && e.hooks.nodesChange.trigger(z);
  }, _ = (q) => {
    let U = q instanceof Function ? q(e.edges) : q;
    U = Array.isArray(U) ? U : [U];
    const A = Ws(
      U,
      e.isValidConnection,
      c,
      u,
      e.hooks.error.trigger,
      e.defaultEdgeOptions,
      e.nodes,
      e.edges
    ), z = [];
    for (const X of A)
      z.push(Fc(X));
    z.length && e.hooks.edgesChange.trigger(z);
  }, N = (q, U = !0, A = !1) => {
    const z = q instanceof Function ? q(e.nodes) : q, X = Array.isArray(z) ? z : [z], he = [], $e = [];
    function Ie(Oe) {
      const De = a(Oe);
      for (const Ve of De)
        (!et(Ve.deletable) || Ve.deletable) && $e.push(Hc(Ve.id, Ve.source, Ve.target, Ve.sourceHandle, Ve.targetHandle));
    }
    function ke(Oe) {
      const De = [];
      for (const Ve of e.nodes)
        Ve.parentNode === Oe && De.push(Ve);
      if (De.length) {
        for (const Ve of De)
          he.push(zc(Ve.id));
        U && Ie(De);
        for (const Ve of De)
          ke(Ve.id);
      }
    }
    for (const Oe of X) {
      const De = typeof Oe == "string" ? c(Oe) : Oe;
      De && (et(De.deletable) && !De.deletable || (he.push(zc(De.id)), U && Ie([De]), A && ke(De.id)));
    }
    $e.length && e.hooks.edgesChange.trigger($e), he.length && e.hooks.nodesChange.trigger(he);
  }, S = (q) => {
    const U = q instanceof Function ? q(e.edges) : q, A = Array.isArray(U) ? U : [U], z = [];
    for (const X of A) {
      const he = typeof X == "string" ? u(X) : X;
      he && (et(he.deletable) && !he.deletable || z.push(
        Hc(
          typeof X == "string" ? X : X.id,
          he.source,
          he.target,
          he.sourceHandle,
          he.targetHandle
        )
      ));
    }
    e.hooks.edgesChange.trigger(z);
  }, L = (q, U, A = !0) => {
    const z = u(q.id);
    if (!z)
      return !1;
    const X = e.edges.indexOf(z), he = Jx(q, U, z, A, e.hooks.error.trigger);
    if (he) {
      const [$e] = Ws(
        [he],
        e.isValidConnection,
        c,
        u,
        e.hooks.error.trigger,
        e.defaultEdgeOptions,
        e.nodes,
        e.edges
      );
      return e.edges = e.edges.map((Ie, ke) => ke === X ? $e : Ie), qs(e.connectionLookup, n.value, [$e]), $e;
    }
    return !1;
  }, T = (q, U, A = { replace: !1 }) => {
    const z = u(q);
    if (!z)
      return;
    const X = typeof U == "function" ? U(z) : U;
    z.data = A.replace ? X : { ...z.data, ...X };
  }, H = (q) => Vc(q, e.nodes), J = (q) => {
    const U = Vc(q, e.edges);
    return qs(e.connectionLookup, n.value, U), U;
  }, se = (q, U, A = { replace: !1 }) => {
    const z = c(q);
    if (!z)
      return;
    const X = typeof U == "function" ? U(z) : U;
    A.replace ? e.nodes.splice(e.nodes.indexOf(z), 1, X) : Object.assign(z, X);
  }, ce = (q, U, A = { replace: !1 }) => {
    const z = c(q);
    if (!z)
      return;
    const X = typeof U == "function" ? U(z) : U;
    z.data = A.replace ? X : { ...z.data, ...X };
  }, Q = (q, U, A = !1) => {
    A ? e.connectionClickStartHandle = q : e.connectionStartHandle = q, e.connectionEndHandle = null, e.connectionStatus = null, U && (e.connectionPosition = U);
  }, oe = (q, U = null, A = null) => {
    e.connectionStartHandle && (e.connectionPosition = q, e.connectionEndHandle = U, e.connectionStatus = A);
  }, ne = (q, U) => {
    e.connectionPosition = { x: Number.NaN, y: Number.NaN }, e.connectionEndHandle = null, e.connectionStatus = null, U ? e.connectionClickStartHandle = null : e.connectionStartHandle = null;
  }, ee = (q) => {
    const U = Cx(q), A = U ? null : Oo(q) ? q : c(q.id);
    return !U && !A ? [null, null, U] : [U ? q : Cr(A), A, U];
  }, K = (q, U = !0, A = e.nodes) => {
    const [z, X, he] = ee(q);
    if (!z)
      return [];
    const $e = [];
    for (const Ie of A || e.nodes) {
      if (!he && (Ie.id === X.id || !Ie.computedPosition))
        continue;
      const ke = Cr(Ie), Oe = Nr(ke, z);
      (U && Oe > 0 || Oe >= ke.width * ke.height || Oe >= Number(z.width) * Number(z.height)) && $e.push(Ie);
    }
    return $e;
  }, F = (q, U, A = !0) => {
    const [z] = ee(q);
    if (!z)
      return !1;
    const X = Nr(z, U);
    return A && X > 0 || X >= Number(z.width) * Number(z.height);
  }, ae = (q) => {
    const { viewport: U, dimensions: A, d3Zoom: z, d3Selection: X, translateExtent: he } = e;
    if (!z || !X || !q.x && !q.y)
      return !1;
    const $e = uo.translate(U.x + q.x, U.y + q.y).scale(U.zoom), Ie = [
      [0, 0],
      [A.width, A.height]
    ], ke = z.constrain()($e, Ie, he), Oe = e.viewport.x !== ke.x || e.viewport.y !== ke.y || e.viewport.zoom !== ke.k;
    return z.transform(X, ke), Oe;
  }, ye = (q) => {
    const U = q instanceof Function ? q(e) : q, A = [
      "d3Zoom",
      "d3Selection",
      "d3ZoomHandler",
      "viewportRef",
      "vueFlowRef",
      "dimensions",
      "hooks"
    ];
    et(U.defaultEdgeOptions) && (e.defaultEdgeOptions = U.defaultEdgeOptions);
    const z = U.modelValue || U.nodes || U.edges ? [] : void 0;
    z && (U.modelValue && z.push(...U.modelValue), U.nodes && z.push(...U.nodes), U.edges && z.push(...U.edges), O(z));
    const X = () => {
      et(U.maxZoom) && I(U.maxZoom), et(U.minZoom) && m(U.minZoom), et(U.translateExtent) && w(U.translateExtent);
    };
    for (const he of Object.keys(U)) {
      const $e = he, Ie = U[$e];
      ![...pS, ...A].includes($e) && et(Ie) && (e[$e] = Ie);
    }
    tl(() => e.d3Zoom).not.toBeNull().then(X), e.initialized || (e.initialized = !0);
  };
  return {
    updateNodePositions: d,
    updateNodeDimensions: p,
    setElements: O,
    setNodes: R,
    setEdges: V,
    addNodes: Z,
    addEdges: _,
    removeNodes: N,
    removeEdges: S,
    findNode: c,
    findEdge: u,
    updateEdge: L,
    updateEdgeData: T,
    updateNode: se,
    updateNodeData: ce,
    applyEdgeChanges: J,
    applyNodeChanges: H,
    addSelectedElements: g,
    addSelectedNodes: y,
    addSelectedEdges: k,
    setMinZoom: m,
    setMaxZoom: I,
    setTranslateExtent: w,
    setNodeExtent: P,
    setPaneClickDistance: M,
    removeSelectedElements: $,
    removeSelectedNodes: E,
    removeSelectedEdges: x,
    startConnection: Q,
    updateConnection: oe,
    endConnection: ne,
    setInteractive: D,
    setState: ye,
    getIntersectingNodes: K,
    getIncomers: r,
    getOutgoers: s,
    getConnectedEdges: a,
    getHandleConnections: l,
    isNodeIntersecting: F,
    panBy: ae,
    fitView: (q) => i.value.fitView(q),
    zoomIn: (q) => i.value.zoomIn(q),
    zoomOut: (q) => i.value.zoomOut(q),
    zoomTo: (q, U) => i.value.zoomTo(q, U),
    setViewport: (q, U) => i.value.setViewport(q, U),
    setTransform: (q, U) => i.value.setTransform(q, U),
    getViewport: () => i.value.getViewport(),
    getTransform: () => i.value.getTransform(),
    setCenter: (q, U, A) => i.value.setCenter(q, U, A),
    fitBounds: (q, U) => i.value.fitBounds(q, U),
    project: (q) => i.value.project(q),
    screenToFlowCoordinate: (q) => i.value.screenToFlowCoordinate(q),
    flowToScreenCoordinate: (q) => i.value.flowToScreenCoordinate(q),
    toObject: () => {
      const q = [], U = [];
      for (const A of e.nodes) {
        const {
          computedPosition: z,
          handleBounds: X,
          selected: he,
          dimensions: $e,
          isParent: Ie,
          resizing: ke,
          dragging: Oe,
          events: De,
          ...Ve
        } = A;
        q.push(Ve);
      }
      for (const A of e.edges) {
        const { selected: z, sourceNode: X, targetNode: he, events: $e, ...Ie } = A;
        U.push(Ie);
      }
      return JSON.parse(
        JSON.stringify({
          nodes: q,
          edges: U,
          position: [e.viewport.x, e.viewport.y],
          zoom: e.viewport.zoom,
          viewport: e.viewport
        })
      );
    },
    fromObject: (q) => new Promise((U) => {
      const { nodes: A, edges: z, position: X, zoom: he, viewport: $e } = q;
      A && R(A), z && V(z);
      const [Ie, ke] = $e?.x && $e?.y ? [$e.x, $e.y] : X ?? [null, null];
      if (Ie && ke) {
        const Oe = $e?.zoom || he || e.viewport.zoom;
        return tl(() => i.value.viewportInitialized).toBe(!0).then(() => {
          i.value.setViewport({
            x: Ie,
            y: ke,
            zoom: Oe
          }).then(() => {
            U(!0);
          });
        });
      } else
        U(!0);
    }),
    updateNodeInternals: o,
    viewportHelper: i,
    $reset: () => {
      const q = Eh();
      if (e.edges = [], e.nodes = [], e.d3Zoom && e.d3Selection) {
        const U = uo.translate(q.defaultViewport.x ?? 0, q.defaultViewport.y ?? 0).scale(ln(q.defaultViewport.zoom ?? 1, q.minZoom, q.maxZoom)), A = e.viewportRef.getBoundingClientRect(), z = [
          [0, 0],
          [A.width, A.height]
        ], X = e.d3Zoom.constrain()(U, z, q.translateExtent);
        e.d3Zoom.transform(e.d3Selection, X);
      }
      ye(q);
    },
    $destroy: () => {
    }
  };
}
const vS = ["data-id", "data-handleid", "data-nodeid", "data-handlepos"], gS = {
  name: "Handle",
  compatConfig: { MODE: 3 }
}, Bn = /* @__PURE__ */ Ce({
  ...gS,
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
    const n = rw(e, ["position", "connectable", "connectableStart", "connectableEnd", "id"]), i = Pe(() => n.type ?? "source"), o = Pe(() => n.isValidConnection ?? null), {
      id: r,
      connectionStartHandle: s,
      connectionClickStartHandle: a,
      connectionEndHandle: l,
      vueFlowRef: c,
      nodesConnectable: u,
      noDragClassName: d,
      noPanClassName: p
    } = He(), { id: h, node: y, nodeEl: k, connectedEdges: g } = _h(), E = G(), x = Pe(() => typeof e.connectableStart < "u" ? e.connectableStart : !0), $ = Pe(() => typeof e.connectableEnd < "u" ? e.connectableEnd : !0), m = Pe(
      () => {
        var V, O, Z, _, N, S;
        return ((V = s.value) == null ? void 0 : V.nodeId) === h && ((O = s.value) == null ? void 0 : O.id) === e.id && ((Z = s.value) == null ? void 0 : Z.type) === i.value || ((_ = l.value) == null ? void 0 : _.nodeId) === h && ((N = l.value) == null ? void 0 : N.id) === e.id && ((S = l.value) == null ? void 0 : S.type) === i.value;
      }
    ), I = Pe(
      () => {
        var V, O, Z;
        return ((V = a.value) == null ? void 0 : V.nodeId) === h && ((O = a.value) == null ? void 0 : O.id) === e.id && ((Z = a.value) == null ? void 0 : Z.type) === i.value;
      }
    ), { handlePointerDown: w, handleClick: P } = kh({
      nodeId: h,
      handleId: e.id,
      isValidConnection: o,
      type: i
    }), M = W(() => typeof e.connectable == "string" && e.connectable === "single" ? !g.value.some((V) => {
      const O = V[`${i.value}Handle`];
      return V[i.value] !== h ? !1 : O ? O === e.id : !0;
    }) : typeof e.connectable == "number" ? g.value.filter((V) => {
      const O = V[`${i.value}Handle`];
      return V[i.value] !== h ? !1 : O ? O === e.id : !0;
    }).length < e.connectable : typeof e.connectable == "function" ? e.connectable(y, g.value) : et(e.connectable) ? e.connectable : u.value);
    je(() => {
      var V;
      if (!y.dimensions.width || !y.dimensions.height)
        return;
      const O = (V = y.handleBounds[i.value]) == null ? void 0 : V.find((H) => H.id === e.id);
      if (!c.value || O)
        return;
      const Z = c.value.querySelector(".vue-flow__transformationpane");
      if (!k.value || !E.value || !Z || !e.id)
        return;
      const _ = k.value.getBoundingClientRect(), N = E.value.getBoundingClientRect(), S = window.getComputedStyle(Z), { m22: L } = new window.DOMMatrixReadOnly(S.transform), T = {
        id: e.id,
        position: e.position,
        x: (N.left - _.left) / L,
        y: (N.top - _.top) / L,
        type: i.value,
        nodeId: h,
        ...ts(E.value)
      };
      y.handleBounds[i.value] = [...y.handleBounds[i.value] ?? [], T];
    });
    function D(V) {
      const O = ru(V);
      M.value && x.value && (O && V.button === 0 || !O) && w(V);
    }
    function R(V) {
      !h || !a.value && !x.value || M.value && P(V);
    }
    return t({
      handleClick: P,
      handlePointerDown: w,
      onClick: R,
      onPointerDown: D
    }), (V, O) => (b(), C("div", {
      ref_key: "handle",
      ref: E,
      "data-id": `${f(r)}-${f(h)}-${e.id}-${i.value}`,
      "data-handleid": e.id,
      "data-nodeid": f(h),
      "data-handlepos": V.position,
      class: _e(["vue-flow__handle", [
        `vue-flow__handle-${V.position}`,
        `vue-flow__handle-${e.id}`,
        f(d),
        f(p),
        i.value,
        {
          connectable: M.value,
          connecting: I.value,
          connectablestart: x.value,
          connectableend: $.value,
          connectionindicator: M.value && (x.value && !m.value || $.value && m.value)
        }
      ]]),
      onMousedown: D,
      onTouchstartPassive: D,
      onClick: R
    }, [
      Ye(V.$slots, "default", { id: V.id })
    ], 42, vS));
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
const mS = is, rs = function({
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
const yS = rs, ss = function({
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
const wS = ss, bS = ["transform"], kS = ["width", "height", "x", "y", "rx", "ry"], _S = ["y"], $S = {
  name: "EdgeText",
  compatConfig: { MODE: 3 }
}, ES = /* @__PURE__ */ Ce({
  ...$S,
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
      }, null, 12, kS)) : Y("", !0),
      v("text", zo(r.$attrs, {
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
      ], 16, _S)
    ], 8, bS));
  }
}), xS = ["id", "d", "marker-end", "marker-start"], SS = ["d", "stroke-width"], CS = {
  name: "BaseEdge",
  inheritAttrs: !1,
  compatConfig: { MODE: 3 }
}, mi = /* @__PURE__ */ Ce({
  ...CS,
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
      v("path", zo(f(r), {
        id: s.id,
        ref_key: "pathEl",
        ref: n,
        d: s.path,
        class: "vue-flow__edge-path",
        "marker-end": s.markerEnd,
        "marker-start": s.markerStart
      }), null, 16, xS),
      s.interactionWidth ? (b(), C("path", {
        key: 0,
        ref_key: "interactionEl",
        ref: i,
        fill: "none",
        d: s.path,
        "stroke-width": s.interactionWidth,
        "stroke-opacity": 0,
        class: "vue-flow__edge-interaction"
      }, null, 8, SS)) : Y("", !0),
      s.label && s.labelX && s.labelY ? (b(), ue(ES, {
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
function xh({
  sourceX: e,
  sourceY: t,
  targetX: n,
  targetY: i
}) {
  const o = Math.abs(n - e) / 2, r = n < e ? n + o : n - o, s = Math.abs(i - t) / 2, a = i < t ? i + s : i - s;
  return [r, a, o, s];
}
function Sh({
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
function Qc({ pos: e, x1: t, y1: n, x2: i, y2: o, c: r }) {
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
function as(e) {
  const {
    sourceX: t,
    sourceY: n,
    sourcePosition: i = Ee.Bottom,
    targetX: o,
    targetY: r,
    targetPosition: s = Ee.Top,
    curvature: a = 0.25
  } = e, [l, c] = Qc({
    pos: i,
    x1: t,
    y1: n,
    x2: o,
    y2: r,
    c: a
  }), [u, d] = Qc({
    pos: s,
    x1: o,
    y1: r,
    x2: t,
    y2: n,
    c: a
  }), [p, h, y, k] = Sh({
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
    p,
    h,
    y,
    k
  ];
}
function ed({ pos: e, x1: t, y1: n, x2: i, y2: o }) {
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
function Ch(e) {
  const {
    sourceX: t,
    sourceY: n,
    sourcePosition: i = Ee.Bottom,
    targetX: o,
    targetY: r,
    targetPosition: s = Ee.Top
  } = e, [a, l] = ed({
    pos: i,
    x1: t,
    y1: n,
    x2: o,
    y2: r
  }), [c, u] = ed({
    pos: s,
    x1: o,
    y1: r,
    x2: t,
    y2: n
  }), [d, p, h, y] = Sh({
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
    p,
    h,
    y
  ];
}
const td = {
  [Ee.Left]: { x: -1, y: 0 },
  [Ee.Right]: { x: 1, y: 0 },
  [Ee.Top]: { x: 0, y: -1 },
  [Ee.Bottom]: { x: 0, y: 1 }
};
function NS({
  source: e,
  sourcePosition: t = Ee.Bottom,
  target: n
}) {
  return t === Ee.Left || t === Ee.Right ? e.x < n.x ? { x: 1, y: 0 } : { x: -1, y: 0 } : e.y < n.y ? { x: 0, y: 1 } : { x: 0, y: -1 };
}
function nd(e, t) {
  return Math.sqrt((t.x - e.x) ** 2 + (t.y - e.y) ** 2);
}
function IS({
  source: e,
  sourcePosition: t = Ee.Bottom,
  target: n,
  targetPosition: i = Ee.Top,
  center: o,
  offset: r
}) {
  const s = td[t], a = td[i], l = { x: e.x + s.x * r, y: e.y + s.y * r }, c = { x: n.x + a.x * r, y: n.y + a.y * r }, u = NS({
    source: l,
    sourcePosition: t,
    target: c
  }), d = u.x !== 0 ? "x" : "y", p = u[d];
  let h, y, k;
  const g = { x: 0, y: 0 }, E = { x: 0, y: 0 }, [x, $, m, I] = xh({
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
    ], M = [
      { x: l.x, y: k },
      { x: c.x, y: k }
    ];
    s[d] === p ? h = d === "x" ? P : M : h = d === "x" ? M : P;
  } else {
    const P = [{ x: l.x, y: c.y }], M = [{ x: c.x, y: l.y }];
    if (d === "x" ? h = s.x === p ? M : P : h = s.y === p ? P : M, t === i) {
      const Z = Math.abs(e[d] - n[d]);
      if (Z <= r) {
        const _ = Math.min(r - 1, r - Z);
        s[d] === p ? g[d] = (l[d] > e[d] ? -1 : 1) * _ : E[d] = (c[d] > n[d] ? -1 : 1) * _;
      }
    }
    if (t !== i) {
      const Z = d === "x" ? "y" : "x", _ = s[d] === a[Z], N = l[Z] > c[Z], S = l[Z] < c[Z];
      (s[d] === 1 && (!_ && N || _ && S) || s[d] !== 1 && (!_ && S || _ && N)) && (h = d === "x" ? P : M);
    }
    const D = { x: l.x + g.x, y: l.y + g.y }, R = { x: c.x + E.x, y: c.y + E.y }, V = Math.max(Math.abs(D.x - h[0].x), Math.abs(R.x - h[0].x)), O = Math.max(Math.abs(D.y - h[0].y), Math.abs(R.y - h[0].y));
    V >= O ? (y = (D.x + R.x) / 2, k = h[0].y) : (y = h[0].x, k = (D.y + R.y) / 2);
  }
  return [[
    e,
    { x: l.x + g.x, y: l.y + g.y },
    ...h,
    { x: c.x + E.x, y: c.y + E.y },
    n
  ], y, k, m, I];
}
function MS(e, t, n, i) {
  const o = Math.min(nd(e, t) / 2, nd(t, n) / 2, i), { x: r, y: s } = t;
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
  } = e, [d, p, h, y, k] = IS({
    source: { x: t, y: n },
    sourcePosition: i,
    target: { x: o, y: r },
    targetPosition: s,
    center: { x: l, y: c },
    offset: u
  });
  return [d.reduce((E, x, $) => {
    let m;
    return $ > 0 && $ < d.length - 1 ? m = MS(d[$ - 1], x, d[$ + 1], a) : m = `${$ === 0 ? "M" : "L"}${x.x} ${x.y}`, E += m, E;
  }, ""), p, h, y, k];
}
function TS(e) {
  const { sourceX: t, sourceY: n, targetX: i, targetY: o } = e, [r, s, a, l] = xh({
    sourceX: t,
    sourceY: n,
    targetX: i,
    targetY: o
  });
  return [`M ${t},${n}L ${i},${o}`, r, s, a, l];
}
const OS = Ce({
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
      const [n, i, o] = TS(e);
      return qe(mi, {
        path: n,
        labelX: i,
        labelY: o,
        ...t,
        ...e
      });
    };
  }
}), AS = OS, RS = Ce({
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
      return qe(mi, {
        path: n,
        labelX: i,
        labelY: o,
        ...t,
        ...e
      });
    };
  }
}), Nh = RS, DS = Ce({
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
    return () => qe(Nh, { ...e, ...t, borderRadius: 0 });
  }
}), PS = DS, LS = Ce({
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
      return qe(mi, {
        path: n,
        labelX: i,
        labelY: o,
        ...t,
        ...e
      });
    };
  }
}), BS = LS, VS = Ce({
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
      const [n, i, o] = Ch({
        ...e,
        sourcePosition: e.sourcePosition ?? Ee.Bottom,
        targetPosition: e.targetPosition ?? Ee.Top
      });
      return qe(mi, {
        path: n,
        labelX: i,
        labelY: o,
        ...t,
        ...e
      });
    };
  }
}), FS = VS, zS = {
  input: wS,
  default: mS,
  output: yS
}, HS = {
  default: BS,
  straight: AS,
  step: PS,
  smoothstep: Nh,
  simplebezier: FS
};
function US(e, t, n) {
  const i = W(() => (k) => t.value.get(k)), o = W(() => (k) => n.value.get(k)), r = W(() => {
    const k = {
      ...HS,
      ...e.edgeTypes
    }, g = Object.keys(k);
    for (const E of e.edges)
      E.type && !g.includes(E.type) && (k[E.type] = E.type);
    return k;
  }), s = W(() => {
    const k = {
      ...zS,
      ...e.nodeTypes
    }, g = Object.keys(k);
    for (const E of e.nodes)
      E.type && !g.includes(E.type) && (k[E.type] = E.type);
    return k;
  }), a = W(() => e.onlyRenderVisibleElements ? dh(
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
        Fx({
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
  }), p = W(() => [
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
    getSelectedElements: p,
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
    const i = Eh(), o = Dl(i), r = {};
    for (const [p, h] of Object.entries(o.hooks)) {
      const y = `on${p.charAt(0).toUpperCase() + p.slice(1)}`;
      r[y] = h.on;
    }
    const s = {};
    for (const [p, h] of Object.entries(o.hooks))
      s[p] = h.trigger;
    const a = W(() => {
      const p = /* @__PURE__ */ new Map();
      for (const h of o.nodes)
        p.set(h.id, h);
      return p;
    }), l = W(() => {
      const p = /* @__PURE__ */ new Map();
      for (const h of o.edges)
        p.set(h.id, h);
      return p;
    }), c = US(o, a, l), u = hS(o, a, l);
    u.setState({ ...o, ...n });
    const d = {
      ...r,
      ...c,
      ...u,
      ...Pk(o),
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
function He(e) {
  const t = An.getInstance(), n = Xf(), i = typeof e == "object", o = i ? e : { id: e }, r = o.id, s = r ?? n?.vueFlowId;
  let a;
  if (n) {
    const l = Tt(Jc, null);
    typeof l < "u" && l !== null && (!s || l.id === s) && (a = l);
  }
  if (a || s && (a = t.get(s)), !a || s && a.id !== s) {
    const l = r ?? t.getId(), c = t.create(l, o);
    a = c, (n ?? Kf(!0)).run(() => {
      Ne(
        c.applyDefault,
        (d, p, h) => {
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
  if (n && (sn(Jc, a), n.vueFlowId = a.id), i) {
    const l = Wn();
    l?.type.name !== "VueFlow" && a.emits.error(new st(ot.USEVUEFLOW_OPTIONS));
  }
  return a;
}
function qS(e) {
  const { emits: t, dimensions: n } = He();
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
const WS = {
  name: "UserSelection",
  compatConfig: { MODE: 3 }
}, jS = /* @__PURE__ */ Ce({
  ...WS,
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
}), GS = ["tabIndex"], YS = {
  name: "NodesSelection",
  compatConfig: { MODE: 3 }
}, XS = /* @__PURE__ */ Ce({
  ...YS,
  setup(e) {
    const { emits: t, viewport: n, getSelectedNodes: i, noPanClassName: o, disableKeyboardA11y: r, userSelectionActive: s } = He(), a = $h(), l = G(null), c = wh({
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
    const u = W(() => ou(i.value)), d = W(() => ({
      width: `${u.value.width}px`,
      height: `${u.value.height}px`,
      top: `${u.value.y}px`,
      left: `${u.value.x}px`
    }));
    function p(y) {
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
    return (y, k) => !f(s) && u.value.width && u.value.height ? (b(), C("div", {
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
        onContextmenu: p,
        onKeydown: h
      }, null, 46, GS)
    ], 6)) : Y("", !0);
  }
});
function KS(e, t) {
  return {
    x: e.clientX - t.left,
    y: e.clientY - t.top
  };
}
const ZS = {
  name: "Pane",
  compatConfig: { MODE: 3 }
}, JS = /* @__PURE__ */ Ce({
  ...ZS,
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
      removeNodes: p,
      removeEdges: h,
      selectionMode: y,
      deleteKeyCode: k,
      multiSelectionKeyCode: g,
      multiSelectionActive: E,
      edgeLookup: x,
      nodeLookup: $,
      connectionLookup: m,
      defaultEdgeOptions: I,
      connectionStartHandle: w,
      panOnDrag: P
    } = He(), M = vt(null), D = vt(/* @__PURE__ */ new Set()), R = vt(/* @__PURE__ */ new Set()), V = vt(null), O = Pe(() => l.value && (e.isSelecting || r.value)), Z = Pe(() => w.value !== null);
    let _ = !1, N = !1;
    const S = Vo(k, { actInsideInputWithModifier: !1 }), L = Vo(g);
    Ne(S, (ne) => {
      ne && (p(d.value), h(u.value), c.value = !1);
    }), Ne(L, (ne) => {
      E.value = ne;
    });
    function T(ne, ee) {
      return (K) => {
        K.target === ee && ne?.(K);
      };
    }
    function H(ne) {
      if (_ || Z.value) {
        _ = !1;
        return;
      }
      o.paneClick(ne), s(), c.value = !1;
    }
    function J(ne) {
      var ee;
      if (Array.isArray(P.value) && ((ee = P.value) != null && ee.includes(2))) {
        ne.preventDefault();
        return;
      }
      o.paneContextMenu(ne);
    }
    function se(ne) {
      o.paneScroll(ne);
    }
    function ce(ne) {
      var ee, K, F;
      if (V.value = ((ee = t.value) == null ? void 0 : ee.getBoundingClientRect()) ?? null, !l.value || !e.isSelecting || ne.button !== 0 || ne.target !== M.value || !V.value)
        return;
      (F = (K = ne.target) == null ? void 0 : K.setPointerCapture) == null || F.call(K, ne.pointerId);
      const { x: ae, y: ye } = KS(ne, V.value);
      N = !0, _ = !1, s(), a.value = {
        width: 0,
        height: 0,
        startX: ae,
        startY: ye,
        x: ae,
        y: ye
      }, o.selectionStart(ne);
    }
    function Q(ne) {
      var ee;
      if (!V.value || !a.value)
        return;
      _ = !0;
      const { x: K, y: F } = Vt(ne, V.value), { startX: ae = 0, startY: ye = 0 } = a.value, Te = {
        startX: ae,
        startY: ye,
        x: K < ae ? K : ae,
        y: F < ye ? F : ye,
        width: Math.abs(K - ae),
        height: Math.abs(F - ye)
      }, be = D.value, xe = R.value;
      D.value = new Set(
        dh(n.value, Te, i.value, y.value === nu.Partial, !0).map(
          (U) => U.id
        )
      ), R.value = /* @__PURE__ */ new Set();
      const q = ((ee = I.value) == null ? void 0 : ee.selectable) ?? !0;
      for (const U of D.value) {
        const A = m.value.get(U);
        if (A)
          for (const { edgeId: z } of A.values()) {
            const X = x.value.get(z);
            X && (X.selectable ?? q) && R.value.add(z);
          }
      }
      if (!Zc(be, D.value)) {
        const U = wn($.value, D.value, !0);
        o.nodesChange(U);
      }
      if (!Zc(xe, R.value)) {
        const U = wn(x.value, R.value);
        o.edgesChange(U);
      }
      a.value = Te, r.value = !0, c.value = !1;
    }
    function oe(ne) {
      var ee;
      ne.button !== 0 || !N || ((ee = ne.target) == null || ee.releasePointerCapture(ne.pointerId), !r.value && a.value && ne.target === M.value && H(ne), r.value = !1, a.value = null, c.value = D.value.size > 0, o.selectionEnd(ne), e.selectionKeyPressed && (_ = !1), N = !1);
    }
    return (ne, ee) => (b(), C("div", {
      ref_key: "container",
      ref: M,
      class: _e(["vue-flow__pane vue-flow__container", { selection: ne.isSelecting }]),
      onClick: ee[0] || (ee[0] = (K) => O.value ? void 0 : T(H, M.value)(K)),
      onContextmenu: ee[1] || (ee[1] = (K) => T(J, M.value)(K)),
      onWheelPassive: ee[2] || (ee[2] = (K) => T(se, M.value)(K)),
      onPointerenter: ee[3] || (ee[3] = (K) => O.value ? void 0 : f(o).paneMouseEnter(K)),
      onPointerdown: ee[4] || (ee[4] = (K) => O.value ? ce(K) : f(o).paneMouseMove(K)),
      onPointermove: ee[5] || (ee[5] = (K) => O.value ? Q(K) : f(o).paneMouseMove(K)),
      onPointerup: ee[6] || (ee[6] = (K) => O.value ? oe(K) : void 0),
      onPointerleave: ee[7] || (ee[7] = (K) => f(o).paneMouseLeave(K))
    }, [
      Ye(ne.$slots, "default"),
      f(r) && f(a) ? (b(), ue(jS, {
        key: 0,
        "user-selection-rect": f(a)
      }, null, 8, ["user-selection-rect"])) : Y("", !0),
      f(c) && f(d).length ? (b(), ue(XS, { key: 1 })) : Y("", !0)
    ], 34));
  }
}), QS = {
  name: "Transform",
  compatConfig: { MODE: 3 }
}, eC = /* @__PURE__ */ Ce({
  ...QS,
  setup(e) {
    const { viewport: t, fitViewOnInit: n, fitViewOnInitDone: i } = He(), o = W(() => n.value ? !i.value : !1), r = W(() => `translate(${t.value.x}px,${t.value.y}px) scale(${t.value.zoom})`);
    return (s, a) => (b(), C("div", {
      class: "vue-flow__transformationpane vue-flow__container",
      style: Ge({ transform: r.value, opacity: o.value ? 0 : void 0 })
    }, [
      Ye(s.$slots, "default")
    ], 4));
  }
}), tC = {
  name: "Viewport",
  compatConfig: { MODE: 3 }
}, nC = /* @__PURE__ */ Ce({
  ...tC,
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
      zoomOnDoubleClick: p,
      zoomOnPinch: h,
      zoomOnScroll: y,
      preventScrolling: k,
      noWheelClassName: g,
      noPanClassName: E,
      emits: x,
      connectionStartHandle: $,
      userSelectionActive: m,
      paneDragging: I,
      d3Zoom: w,
      d3Selection: P,
      d3ZoomHandler: M,
      viewport: D,
      viewportRef: R,
      paneClickDistance: V
    } = He();
    qS(R);
    const O = vt(!1), Z = vt(!1);
    let _ = null, N = !1, S = 0, L = {
      x: 0,
      y: 0,
      zoom: 0
    };
    const T = Vo(a), H = Vo(s), J = Vo(r), se = Pe(
      () => (!H.value || H.value && s.value === !0) && (T.value || d.value)
    ), ce = Pe(() => T.value || l.value), Q = Pe(() => s.value === !0 && se.value !== !0), oe = Pe(
      () => H.value && s.value !== !0 || m.value || Q.value
    ), ne = Pe(() => $.value !== null);
    je(() => {
      if (!R.value) {
        gi("Viewport element is missing");
        return;
      }
      const ye = R.value, Te = ye.getBoundingClientRect(), be = bx().clickDistance(V.value).scaleExtent([t.value, n.value]).translateExtent(o.value), xe = Ct(ye).call(be), q = xe.on("wheel.zoom"), U = uo.translate(i.value.x ?? 0, i.value.y ?? 0).scale(ln(i.value.zoom ?? 1, t.value, n.value)), A = [
        [0, 0],
        [Te.width, Te.height]
      ], z = be.constrain()(U, A, o.value);
      be.transform(xe, z), be.wheelDelta(dl), w.value = be, P.value = xe, M.value = q, D.value = { x: z.x, y: z.y, zoom: z.k }, be.on("start", (X) => {
        var he;
        if (!X.sourceEvent)
          return null;
        S = X.sourceEvent.button, O.value = !0;
        const $e = F(X.transform);
        ((he = X.sourceEvent) == null ? void 0 : he.type) === "mousedown" && (I.value = !0), L = $e, x.viewportChangeStart($e), x.moveStart({ event: X, flowTransform: $e });
      }), be.on("end", (X) => {
        if (!X.sourceEvent)
          return null;
        if (O.value = !1, I.value = !1, ee(se.value, S ?? 0) && !N && x.paneContextMenu(X.sourceEvent), N = !1, K(L, X.transform)) {
          const he = F(X.transform);
          L = he, x.viewportChangeEnd(he), x.moveEnd({ event: X, flowTransform: he });
        }
      }), be.filter((X) => {
        var he;
        const $e = J.value || y.value, Ie = h.value && X.ctrlKey, ke = X.button, Oe = X.type === "wheel";
        if (ke === 1 && X.type === "mousedown" && (ae(X, "vue-flow__node") || ae(X, "vue-flow__edge")))
          return !0;
        if (!se.value && !$e && !ce.value && !p.value && !h.value || m.value || ne.value && !Oe || !p.value && X.type === "dblclick" || ae(X, g.value) && Oe || ae(X, E.value) && (!Oe || ce.value && Oe && !J.value) || !h.value && X.ctrlKey && Oe || !$e && !ce.value && !Ie && Oe)
          return !1;
        if (!h && X.type === "touchstart" && ((he = X.touches) == null ? void 0 : he.length) > 1)
          return X.preventDefault(), !1;
        if (!se.value && (X.type === "mousedown" || X.type === "touchstart") || Q.value && Array.isArray(d.value) && d.value.includes(0) && ke === 0 || Array.isArray(d.value) && !d.value.includes(ke) && (X.type === "mousedown" || X.type === "touchstart"))
          return !1;
        const De = Array.isArray(d.value) && d.value.includes(ke) || s.value === !0 && Array.isArray(d.value) && !d.value.includes(0) || !ke || ke <= 1;
        return (!X.ctrlKey || T.value || Oe) && De;
      }), Ne(
        [m, se],
        () => {
          m.value && !O.value ? be.on("zoom", null) : m.value || be.on("zoom", (X) => {
            D.value = { x: X.transform.x, y: X.transform.y, zoom: X.transform.k };
            const he = F(X.transform);
            N = ee(se.value, S ?? 0), x.viewportChange(he), x.move({ event: X, flowTransform: he });
          });
        },
        { immediate: !0 }
      ), Ne(
        [m, ce, c, J, h, k, g],
        () => {
          ce.value && !J.value && !m.value ? xe.on(
            "wheel.zoom",
            (X) => {
              if (ae(X, g.value))
                return !1;
              const he = J.value || y.value, $e = h.value && X.ctrlKey;
              if (!(!k.value || ce.value || he || $e))
                return !1;
              X.preventDefault(), X.stopImmediatePropagation();
              const ke = xe.property("__zoom").k || 1, Oe = oi();
              if (!T.value && X.ctrlKey && h.value && Oe) {
                const go = Dt(X), jn = dl(X), Sn = ke * 2 ** jn;
                be.scaleTo(xe, Sn, go, X);
                return;
              }
              const De = X.deltaMode === 1 ? 20 : 1;
              let Ve = c.value === Bo.Vertical ? 0 : X.deltaX * De, lt = c.value === Bo.Horizontal ? 0 : X.deltaY * De;
              !Oe && X.shiftKey && c.value !== Bo.Vertical && !Ve && lt && (Ve = lt, lt = 0), be.translateBy(
                xe,
                -(Ve / ke) * u.value,
                -(lt / ke) * u.value
              );
              const ft = F(xe.property("__zoom"));
              _ && clearTimeout(_), Z.value ? (x.move({ event: X, flowTransform: ft }), x.viewportChange(ft), _ = setTimeout(() => {
                x.moveEnd({ event: X, flowTransform: ft }), x.viewportChangeEnd(ft), Z.value = !1;
              }, 150)) : (Z.value = !0, x.moveStart({ event: X, flowTransform: ft }), x.viewportChangeStart(ft));
            },
            { passive: !1 }
          ) : typeof q < "u" && xe.on(
            "wheel.zoom",
            function(X, he) {
              const $e = !k.value && X.type === "wheel" && !X.ctrlKey, Ie = J.value || y.value, ke = h.value && X.ctrlKey;
              if (!Ie && !l.value && !ke && X.type === "wheel" || $e || ae(X, g.value))
                return null;
              X.preventDefault(), q.call(this, X, he);
            },
            { passive: !1 }
          );
        },
        { immediate: !0 }
      );
    });
    function ee(ye, Te) {
      return Te === 2 && Array.isArray(ye) && ye.includes(2);
    }
    function K(ye, Te) {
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
    return (ye, Te) => (b(), C("div", {
      ref_key: "viewportRef",
      ref: R,
      class: "vue-flow__viewport vue-flow__container"
    }, [
      B(JS, {
        "is-selecting": oe.value,
        "selection-key-pressed": f(H),
        class: _e({
          connecting: ne.value,
          dragging: f(I),
          draggable: f(d) === !0 || Array.isArray(f(d)) && f(d).includes(0)
        })
      }, {
        default: le(() => [
          B(eC, null, {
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
}), oC = ["id"], iC = ["id"], rC = ["id"], sC = {
  name: "A11yDescriptions",
  compatConfig: { MODE: 3 }
}, aC = /* @__PURE__ */ Ce({
  ...sC,
  setup(e) {
    const { id: t, disableKeyboardA11y: n, ariaLiveMessage: i } = He();
    return (o, r) => (b(), C(de, null, [
      v("div", {
        id: `${f(nh)}-${f(t)}`,
        style: { display: "none" }
      }, " Press enter or space to select a node. " + j(f(n) ? "" : "You can then use the arrow keys to move the node around.") + " You can then use the arrow keys to move the node around, press delete to remove it and press escape to cancel. ", 9, oC),
      v("div", {
        id: `${f(oh)}-${f(t)}`,
        style: { display: "none" }
      }, " Press enter or space to select an edge. You can then press delete to remove it or press escape to cancel. ", 8, iC),
      f(n) ? Y("", !0) : (b(), C("div", {
        key: 0,
        id: `${f(Sx)}-${f(t)}`,
        "aria-live": "assertive",
        "aria-atomic": "true",
        style: { position: "absolute", width: "1px", height: "1px", margin: "-1px", border: "0", padding: "0", overflow: "hidden", clip: "rect(0px, 0px, 0px, 0px)", "clip-path": "inset(100%)" }
      }, j(f(i)), 9, rC))
    ], 64));
  }
});
function lC() {
  const e = He();
  Ne(
    () => e.viewportHelper.value.viewportInitialized,
    (t) => {
      t && setTimeout(() => {
        e.emits.init(e), e.emits.paneReady(e);
      }, 1);
    }
  );
}
function uC(e, t, n) {
  return n === Ee.Left ? e - t : n === Ee.Right ? e + t : e;
}
function cC(e, t, n) {
  return n === Ee.Top ? e - t : n === Ee.Bottom ? e + t : e;
}
const au = function({
  radius: e = 10,
  centerX: t = 0,
  centerY: n = 0,
  position: i = Ee.Top,
  type: o
}) {
  return qe("circle", {
    class: `vue-flow__edgeupdater vue-flow__edgeupdater-${o}`,
    cx: uC(t, e, i),
    cy: cC(n, e, i),
    r: e,
    stroke: "transparent",
    fill: "transparent"
  });
};
au.props = ["radius", "centerX", "centerY", "position", "type"];
au.compatConfig = { MODE: 3 };
const od = au, dC = Ce({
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
      isValidConnection: p,
      multiSelectionActive: h,
      disableKeyboardA11y: y,
      elementsSelectable: k,
      edgesUpdatable: g,
      edgesFocusable: E,
      hooks: x
    } = He(), $ = W(() => u(e.id)), { emit: m, on: I } = nS($.value, r), w = Tt(os), P = Wn(), M = G(!1), D = G(!1), R = G(""), V = G(null), O = G("source"), Z = G(null), _ = Pe(
      () => typeof $.value.selectable > "u" ? k.value : $.value.selectable
    ), N = Pe(() => typeof $.value.updatable > "u" ? g.value : $.value.updatable), S = Pe(() => typeof $.value.focusable > "u" ? E.value : $.value.focusable);
    sn(Qx, e.id), sn(eS, Z);
    const L = W(() => $.value.class instanceof Function ? $.value.class($.value) : $.value.class), T = W(() => $.value.style instanceof Function ? $.value.style($.value) : $.value.style), H = W(() => {
      const U = $.value.type || "default", A = w?.[`edge-${U}`];
      if (A)
        return A;
      let z = $.value.template ?? l.value[U];
      if (typeof z == "string" && P) {
        const X = Object.keys(P.appContext.components);
        X && X.includes(U) && (z = Jf(U, !1));
      }
      return z && typeof z != "string" ? z : (r.error(new st(ot.EDGE_TYPE_MISSING, z)), !1);
    }), { handlePointerDown: J } = kh({
      nodeId: R,
      handleId: V,
      type: O,
      isValidConnection: p,
      edgeUpdaterType: O,
      onEdgeUpdate: Q,
      onEdgeUpdateEnd: oe
    });
    return () => {
      const U = d($.value.source), A = d($.value.target), z = "pathOptions" in $.value ? $.value.pathOptions : {};
      if (!U && !A)
        return r.error(new st(ot.EDGE_SOURCE_TARGET_MISSING, $.value.id, $.value.source, $.value.target)), null;
      if (!U)
        return r.error(new st(ot.EDGE_SOURCE_MISSING, $.value.id, $.value.source)), null;
      if (!A)
        return r.error(new st(ot.EDGE_TARGET_MISSING, $.value.id, $.value.target)), null;
      if (!$.value || $.value.hidden || U.hidden || A.hidden)
        return null;
      let X;
      i.value === En.Strict ? X = U.handleBounds.source : X = [...U.handleBounds.source || [], ...U.handleBounds.target || []];
      const he = Wc(X, $.value.sourceHandle);
      let $e;
      i.value === En.Strict ? $e = A.handleBounds.target : $e = [...A.handleBounds.target || [], ...A.handleBounds.source || []];
      const Ie = Wc($e, $.value.targetHandle), ke = he?.position || Ee.Bottom, Oe = Ie?.position || Ee.Top, { x: De, y: Ve } = co(U, he, ke), { x: lt, y: ft } = co(A, Ie, Oe);
      return $.value.sourceX = De, $.value.sourceY = Ve, $.value.targetX = lt, $.value.targetY = ft, qe(
        "g",
        {
          ref: Z,
          key: e.id,
          "data-id": e.id,
          class: [
            "vue-flow__edge",
            `vue-flow__edge-${H.value === !1 ? "default" : $.value.type || "default"}`,
            a.value,
            L.value,
            {
              updating: M.value,
              selected: $.value.selected,
              animated: $.value.animated,
              inactive: !_.value && !x.value.edgeClick.hasListeners()
            }
          ],
          tabIndex: S.value ? 0 : void 0,
          "aria-label": $.value.ariaLabel === null ? void 0 : $.value.ariaLabel ?? `Edge from ${$.value.source} to ${$.value.target}`,
          "aria-describedby": S.value ? `${oh}-${t}` : void 0,
          "aria-roledescription": "edge",
          role: S.value ? "group" : "img",
          ...$.value.domAttributes,
          onClick: ee,
          onContextmenu: K,
          onDblclick: F,
          onMouseenter: ae,
          onMousemove: ye,
          onMouseleave: Te,
          onKeyDown: S.value ? q : void 0
        },
        [
          D.value ? null : qe(H.value === !1 ? l.value.default : H.value, {
            id: e.id,
            sourceNode: U,
            targetNode: A,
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
            events: { ...$.value.events, ...I },
            style: T.value,
            markerStart: `url('#${ni($.value.markerStart, t)}')`,
            markerEnd: `url('#${ni($.value.markerEnd, t)}')`,
            sourcePosition: ke,
            targetPosition: Oe,
            sourceX: De,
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
              qe(
                "g",
                {
                  onMousedown: be,
                  onMouseenter: se,
                  onMouseout: ce
                },
                qe(od, {
                  position: ke,
                  centerX: De,
                  centerY: Ve,
                  radius: o.value,
                  type: "source",
                  "data-type": "source"
                })
              )
            ] : null,
            N.value === "target" || N.value === !0 ? [
              qe(
                "g",
                {
                  onMousedown: xe,
                  onMouseenter: se,
                  onMouseout: ce
                },
                qe(od, {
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
    function se() {
      M.value = !0;
    }
    function ce() {
      M.value = !1;
    }
    function Q(U, A) {
      m.update({ event: U, edge: $.value, connection: A });
    }
    function oe(U) {
      m.updateEnd({ event: U, edge: $.value }), D.value = !1;
    }
    function ne(U, A) {
      U.button === 0 && (D.value = !0, R.value = A ? $.value.target : $.value.source, V.value = (A ? $.value.targetHandle : $.value.sourceHandle) ?? null, O.value = A ? "target" : "source", m.updateStart({ event: U, edge: $.value }), J(U));
    }
    function ee(U) {
      var A;
      const z = { event: U, edge: $.value };
      _.value && (s.value = !1, $.value.selected && h.value ? (c([$.value]), (A = Z.value) == null || A.blur()) : n([$.value])), m.click(z);
    }
    function K(U) {
      m.contextMenu({ event: U, edge: $.value });
    }
    function F(U) {
      m.doubleClick({ event: U, edge: $.value });
    }
    function ae(U) {
      m.mouseEnter({ event: U, edge: $.value });
    }
    function ye(U) {
      m.mouseMove({ event: U, edge: $.value });
    }
    function Te(U) {
      m.mouseLeave({ event: U, edge: $.value });
    }
    function be(U) {
      ne(U, !0);
    }
    function xe(U) {
      ne(U, !1);
    }
    function q(U) {
      var A;
      !y.value && ih.includes(U.key) && _.value && (U.key === "Escape" ? ((A = Z.value) == null || A.blur(), c([u(e.id)])) : n([u(e.id)]));
    }
  }
}), fC = dC, pC = Ce({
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
    } = He(), p = (e = Tt(os)) == null ? void 0 : e["connection-line"], h = W(() => {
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
      const I = i.value.id, w = i.value.type, P = h.value.handleBounds;
      let M = P?.[w] ?? [];
      if (n.value === En.Loose) {
        const T = P?.[w === "source" ? "target" : "source"] ?? [];
        M = [...M, ...T];
      }
      if (!M)
        return null;
      const D = (I ? M.find((T) => T.id === I) : M[0]) ?? null, R = D?.position ?? Ee.Top, { x: V, y: O } = co(h.value, D, R);
      let Z = null;
      y.value && (n.value === En.Strict ? Z = ((x = y.value.handleBounds[w === "source" ? "target" : "source"]) == null ? void 0 : x.find(
        (T) => {
          var H;
          return T.id === ((H = o.value) == null ? void 0 : H.id);
        }
      )) || null : Z = (($ = [...y.value.handleBounds.source ?? [], ...y.value.handleBounds.target ?? []]) == null ? void 0 : $.find(
        (T) => {
          var H;
          return T.id === ((H = o.value) == null ? void 0 : H.id);
        }
      )) || null);
      const _ = ((m = o.value) == null ? void 0 : m.position) ?? (R ? fl[R] : null);
      if (!R || !_)
        return null;
      const N = s.value ?? l.value.type ?? Tn.Bezier;
      let S = "";
      const L = {
        sourceX: V,
        sourceY: O,
        sourcePosition: R,
        targetX: k.value.x,
        targetY: k.value.y,
        targetPosition: _
      };
      return N === Tn.Bezier ? [S] = as(L) : N === Tn.Step ? [S] = hl({
        ...L,
        borderRadius: 0
      }) : N === Tn.SmoothStep ? [S] = hl(L) : N === Tn.SimpleBezier ? [S] = Ch(L) : S = `M${V},${O} ${k.value.x},${k.value.y}`, qe(
        "svg",
        { class: "vue-flow__edges vue-flow__connectionline vue-flow__container" },
        qe(
          "g",
          { class: "vue-flow__connection" },
          p ? qe(p, {
            sourceX: V,
            sourceY: O,
            sourcePosition: R,
            targetX: k.value.x,
            targetY: k.value.y,
            targetPosition: _,
            sourceNode: h.value,
            sourceHandle: D,
            targetNode: y.value,
            targetHandle: Z,
            markerEnd: E.value,
            markerStart: g.value,
            connectionStatus: c.value
          }) : qe("path", {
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
}), hC = pC, vC = ["id", "markerWidth", "markerHeight", "markerUnits", "orient"], gC = {
  name: "MarkerType",
  compatConfig: { MODE: 3 }
}, mC = /* @__PURE__ */ Ce({
  ...gC,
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
      t.type === f(Sr).ArrowClosed ? (b(), C("polyline", {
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
      t.type === f(Sr).Arrow ? (b(), C("polyline", {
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
    ], 8, vC));
  }
}), yC = {
  class: "vue-flow__marker vue-flow__container",
  "aria-hidden": "true"
}, wC = {
  name: "MarkerDefinitions",
  compatConfig: { MODE: 3 }
}, bC = /* @__PURE__ */ Ce({
  ...wC,
  setup(e) {
    const { id: t, edges: n, connectionLineOptions: i, defaultMarkerColor: o } = He(), r = W(() => {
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
    return (s, a) => (b(), C("svg", yC, [
      v("defs", null, [
        (b(!0), C(de, null, Me(r.value, (l) => (b(), ue(mC, {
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
}), kC = {
  name: "Edges",
  compatConfig: { MODE: 3 }
}, _C = /* @__PURE__ */ Ce({
  ...kC,
  setup(e) {
    const { findNode: t, getEdges: n, elevateEdgesOnSelect: i } = He();
    return (o, r) => (b(), C(de, null, [
      B(bC),
      (b(!0), C(de, null, Me(f(n), (s) => (b(), C("svg", {
        key: s.id,
        class: "vue-flow__edges vue-flow__container",
        style: Ge({ zIndex: f(zx)(s, f(t), f(i)) })
      }, [
        B(f(fC), {
          id: s.id
        }, null, 8, ["id"])
      ], 4))), 128)),
      B(f(hC))
    ], 64));
  }
}), $C = Ce({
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
      nodeExtent: p,
      elevateNodesOnSelect: h,
      disableKeyboardA11y: y,
      ariaLiveMessage: k,
      snapToGrid: g,
      snapGrid: E,
      nodeDragThreshold: x,
      nodesDraggable: $,
      elementsSelectable: m,
      nodesConnectable: I,
      nodesFocusable: w,
      hooks: P
    } = He(), M = G(null);
    sn(yh, M), sn(su, e.id);
    const D = Tt(os), R = Wn(), V = $h(), { node: O, parentNode: Z } = _h(e.id), { emit: _, on: N } = rS(O, s), S = Pe(() => typeof O.draggable > "u" ? $.value : O.draggable), L = Pe(() => typeof O.selectable > "u" ? m.value : O.selectable), T = Pe(() => typeof O.connectable > "u" ? I.value : O.connectable), H = Pe(() => typeof O.focusable > "u" ? w.value : O.focusable), J = W(
      () => L.value || S.value || P.value.nodeClick.hasListeners() || P.value.nodeDoubleClick.hasListeners() || P.value.nodeMouseEnter.hasListeners() || P.value.nodeMouseMove.hasListeners() || P.value.nodeMouseLeave.hasListeners()
    ), se = Pe(() => !!O.dimensions.width && !!O.dimensions.height), ce = W(() => {
      const A = O.type || "default", z = D?.[`node-${A}`];
      if (z)
        return z;
      let X = O.template || d.value[A];
      if (typeof X == "string" && R) {
        const he = Object.keys(R.appContext.components);
        he && he.includes(A) && (X = Jf(A, !1));
      }
      return X && typeof X != "string" ? X : (s.error(new st(ot.NODE_TYPE_MISSING, X)), !1);
    }), Q = wh({
      id: e.id,
      el: M,
      disabled: () => !S.value,
      selectable: L,
      dragHandle: () => O.dragHandle,
      onStart(A) {
        _.dragStart(A);
      },
      onDrag(A) {
        _.drag(A);
      },
      onStop(A) {
        _.dragStop(A);
      },
      onClick(A) {
        q(A);
      }
    }), oe = W(() => O.class instanceof Function ? O.class(O) : O.class), ne = W(() => {
      const A = (O.style instanceof Function ? O.style(O) : O.style) || {}, z = O.width instanceof Function ? O.width(O) : O.width, X = O.height instanceof Function ? O.height(O) : O.height;
      return !A.width && z && (A.width = typeof z == "string" ? z : `${z}px`), !A.height && X && (A.height = typeof X == "string" ? X : `${X}px`), A;
    }), ee = Pe(() => Number(O.zIndex ?? ne.value.zIndex ?? 0));
    return u((A) => {
      (A.includes(e.id) || !A.length) && F();
    }), je(() => {
      Ne(
        () => O.hidden,
        (A = !1, z, X) => {
          !A && M.value && (e.resizeObserver.observe(M.value), X(() => {
            M.value && e.resizeObserver.unobserve(M.value);
          }));
        },
        { immediate: !0, flush: "post" }
      );
    }), Ne([() => O.type, () => O.sourcePosition, () => O.targetPosition], () => {
      Ue(() => {
        c([{ id: e.id, nodeElement: M.value, forceUpdate: !0 }]);
      });
    }), Ne(
      [
        () => O.position.x,
        () => O.position.y,
        () => {
          var A;
          return (A = Z.value) == null ? void 0 : A.computedPosition.x;
        },
        () => {
          var A;
          return (A = Z.value) == null ? void 0 : A.computedPosition.y;
        },
        () => {
          var A;
          return (A = Z.value) == null ? void 0 : A.computedPosition.z;
        },
        ee,
        () => O.selected,
        () => O.dimensions.height,
        () => O.dimensions.width,
        () => {
          var A;
          return (A = Z.value) == null ? void 0 : A.dimensions.height;
        },
        () => {
          var A;
          return (A = Z.value) == null ? void 0 : A.dimensions.width;
        }
      ],
      ([A, z, X, he, $e, Ie]) => {
        const ke = {
          x: A,
          y: z,
          z: Ie + (h.value && O.selected ? 1e3 : 0)
        };
        typeof X < "u" && typeof he < "u" ? O.computedPosition = Dx({ x: X, y: he, z: $e }, ke) : O.computedPosition = ke;
      },
      { flush: "post", immediate: !0 }
    ), Ne([() => O.extent, p], ([A, z], [X, he]) => {
      (A !== X || z !== he) && K();
    }), O.extent === "parent" || typeof O.extent == "object" && "range" in O.extent && O.extent.range === "parent" ? tl(() => se).toBe(!0).then(K) : K(), () => O.hidden ? null : qe(
      "div",
      {
        ref: M,
        "data-id": O.id,
        class: [
          "vue-flow__node",
          `vue-flow__node-${ce.value === !1 ? "default" : O.type || "default"}`,
          {
            [n.value]: S.value,
            dragging: Q?.value,
            draggable: S.value,
            selected: O.selected,
            selectable: L.value,
            parent: O.isParent
          },
          oe.value
        ],
        style: {
          visibility: se.value ? "visible" : "hidden",
          zIndex: O.computedPosition.z ?? ee.value,
          transform: `translate(${O.computedPosition.x}px,${O.computedPosition.y}px)`,
          pointerEvents: J.value ? "all" : "none",
          ...ne.value
        },
        tabIndex: H.value ? 0 : void 0,
        role: H.value ? "group" : void 0,
        "aria-describedby": y.value ? void 0 : `${nh}-${t}`,
        "aria-label": O.ariaLabel,
        "aria-roledescription": "node",
        ...O.domAttributes,
        onMouseenter: ae,
        onMousemove: ye,
        onMouseleave: Te,
        onContextmenu: be,
        onClick: q,
        onDblclick: xe,
        onKeydown: U
      },
      [
        qe(ce.value === !1 ? d.value.default : ce.value, {
          id: O.id,
          type: O.type,
          data: O.data,
          events: { ...O.events, ...N },
          selected: O.selected,
          resizing: O.resizing,
          dragging: Q.value,
          connectable: T.value,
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
          onUpdateNodeInternals: F
        })
      ]
    );
    function K() {
      const A = O.computedPosition, { computedPosition: z, position: X } = iu(
        O,
        g.value ? ns(A, E.value) : A,
        s.error,
        p.value,
        Z.value
      );
      (O.computedPosition.x !== z.x || O.computedPosition.y !== z.y) && (O.computedPosition = { ...O.computedPosition, ...z }), (O.position.x !== X.x || O.position.y !== X.y) && (O.position = X);
    }
    function F() {
      M.value && c([{ id: e.id, nodeElement: M.value, forceUpdate: !0 }]);
    }
    function ae(A) {
      Q?.value || _.mouseEnter({ event: A, node: O });
    }
    function ye(A) {
      Q?.value || _.mouseMove({ event: A, node: O });
    }
    function Te(A) {
      Q?.value || _.mouseLeave({ event: A, node: O });
    }
    function be(A) {
      return _.contextMenu({ event: A, node: O });
    }
    function xe(A) {
      return _.doubleClick({ event: A, node: O });
    }
    function q(A) {
      L.value && (!i.value || !S.value || x.value > 0) && pl(
        O,
        r.value,
        l,
        a,
        o,
        !1,
        M.value
      ), _.click({ event: A, node: O });
    }
    function U(A) {
      if (!(cl(A) || y.value))
        if (ih.includes(A.key) && L.value) {
          const z = A.key === "Escape";
          pl(
            O,
            r.value,
            l,
            a,
            o,
            z,
            M.value
          );
        } else S.value && O.selected && oo[A.key] && (A.preventDefault(), k.value = `Moved selected node ${A.key.replace("Arrow", "").toLowerCase()}. New position, x: ${~~O.position.x}, y: ${~~O.position.y}`, V(
          {
            x: oo[A.key].x,
            y: oo[A.key].y
          },
          A.shiftKey
        ));
    }
  }
}), EC = $C, xC = {
  height: "0",
  width: "0"
}, SC = {
  name: "EdgeLabelRenderer",
  compatConfig: { MODE: 3 }
}, Gs = /* @__PURE__ */ Ce({
  ...SC,
  setup(e) {
    const { viewportRef: t } = He(), n = Pe(() => {
      var i;
      return (i = t.value) == null ? void 0 : i.getElementsByClassName("vue-flow__edge-labels")[0];
    });
    return (i, o) => (b(), C("svg", null, [
      (b(), C("foreignObject", xC, [
        (b(), ue(sw, {
          to: n.value,
          disabled: !n.value
        }, [
          Ye(i.$slots, "default")
        ], 8, ["to", "disabled"]))
      ]))
    ]));
  }
});
function CC(e = { includeHiddenNodes: !1 }) {
  const { nodes: t } = He();
  return W(() => {
    if (t.value.length === 0)
      return !1;
    for (const n of t.value)
      if ((e.includeHiddenNodes || !n.hidden) && (n?.handleBounds === void 0 || n.dimensions.width === 0 || n.dimensions.height === 0))
        return !1;
    return !0;
  });
}
const NC = { class: "vue-flow__nodes vue-flow__container" }, IC = {
  name: "Nodes",
  compatConfig: { MODE: 3 }
}, MC = /* @__PURE__ */ Ce({
  ...IC,
  setup(e) {
    const { getNodes: t, updateNodeDimensions: n, emits: i } = He(), o = CC(), r = G();
    return Ne(
      o,
      (s) => {
        s && Ue(() => {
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
        Ue(() => n(a));
      });
    }), rt(() => {
      var s;
      return (s = r.value) == null ? void 0 : s.disconnect();
    }), (s, a) => (b(), C("div", NC, [
      r.value ? (b(!0), C(de, { key: 0 }, Me(f(t), (l, c, u, d) => {
        const p = [l.id];
        if (d && d.key === l.id && uw(d, p))
          return d;
        const h = (b(), ue(f(EC), {
          id: l.id,
          key: l.id,
          "resize-observer": r.value
        }, null, 8, ["id", "resize-observer"]));
        return h.memo = p, h;
      }, a, 0), 128)) : Y("", !0)
    ]));
  }
});
function TC() {
  const { emits: e } = He();
  je(() => {
    if (mh()) {
      const t = document.querySelector(".vue-flow__pane");
      t && window.getComputedStyle(t).zIndex !== "1" && e.error(new st(ot.MISSING_STYLES));
    }
  });
}
const OC = /* @__PURE__ */ v("div", { class: "vue-flow__edge-labels" }, null, -1), AC = {
  name: "VueFlow",
  compatConfig: { MODE: 3 }
}, Ih = /* @__PURE__ */ Ce({
  ...AC,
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
    const i = e, o = Zf(), r = Ps(i, "modelValue", n), s = Ps(i, "nodes", n), a = Ps(i, "edges", n), l = He(i), c = uS({ modelValue: r, nodes: s, edges: a }, i, l);
    return dS(n, l.hooks), lC(), TC(), sn(os, o), aw(c), t(l), (u, d) => (b(), C("div", {
      ref: f(l).vueFlowRef,
      class: "vue-flow"
    }, [
      B(nC, null, {
        default: le(() => [
          B(_C),
          OC,
          B(MC),
          Ye(u.$slots, "zoom-pane")
        ]),
        _: 3
      }),
      Ye(u.$slots, "default"),
      B(aC)
    ], 512));
  }
}), RC = {
  name: "Panel",
  compatConfig: { MODE: 3 }
}, Mh = /* @__PURE__ */ Ce({
  ...RC,
  props: {
    position: {}
  },
  setup(e) {
    const t = e, { userSelectionActive: n } = He(), i = W(() => `${t.position}`.split("-"));
    return (o, r) => (b(), C("div", {
      class: _e(["vue-flow__panel", i.value]),
      style: Ge({ pointerEvents: f(n) ? "none" : "all" })
    }, [
      Ye(o.$slots, "default")
    ], 6));
  }
}), ii = 268, yi = 96, vl = 64, Ao = 6, gl = 8, Ys = gl * 2, DC = 4, Th = 28, Mr = 304;
function Oh(e, t = !1) {
  const o = (e.length > 1 || (e[0]?.id ?? "") !== "" ? Math.max(e.length, 1) : 1) + (t ? 1 : 0), r = Math.max(
    1,
    Math.floor((Mr - Ys + Ao) / (vl + Ao))
  ), s = Math.min(o, DC, r), a = Math.ceil(o / s), l = o <= 2 ? ii : Ys + s * vl + (s - 1) * Ao, c = Math.min(Mr, Math.max(ii, l)), u = Math.floor((c - Ys - (s - 1) * Ao) / s);
  return {
    width: c,
    height: yi + Math.max(0, a - 1) * Th,
    columns: s,
    rows: a,
    cellWidth: u
  };
}
function ri(e) {
  return e === "combine";
}
function lu(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function PC(e) {
  return lu(e).mode === "first_wins" ? "first_wins" : "wait_all";
}
function LC(e, t) {
  return PC(t);
}
function BC(e) {
  return lu(e).output_mode === "array" ? "array" : "object";
}
function VC(e, t, n) {
  return { kind: "combine", config: { ...lu(e), mode: t, output_mode: n } };
}
function FC(e, t) {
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
function zC(e) {
  return `These are the True and False arms of “${e}” — only one ever runs, so wait-all would wait forever for the other. Use first-wins here.`;
}
function Ah(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
const HC = 8;
function UC(e, t) {
  const n = Ah(t), i = Number(n.batch_size), o = Number.isFinite(i) && i > 0 ? i : HC, r = n.continue_on_error === !0;
  return { sourceKey: String(n.source_array_key || ""), batchSize: o, continueOnError: r };
}
function qC(e, t) {
  return { kind: "for_each", config: {
    ...Ah(e),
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
function WC(e) {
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
function id(e) {
  const t = e.trim();
  return t ? (t.includes(":") ? t.slice(t.lastIndexOf(":") + 1) : t).replace(/[_-]+/g, " ").replace(/\b\w/g, (i) => i.toUpperCase()) : "";
}
function rd(e) {
  if (typeof e == "string") {
    const t = e.trim().split(`
`)[0]?.trim() || "";
    return t.length > 36 ? `${t.slice(0, 35)}…` : t;
  }
  return typeof e == "number" || typeof e == "boolean" ? String(e) : Array.isArray(e) ? `${e.length} item${e.length === 1 ? "" : "s"}` : "";
}
function jC(e, t = !1) {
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
  if (Ho(e.kind)) {
    const i = typeof n.items == "string" ? n.items.trim() : "";
    return i ? `EACH ${i}` : "Iterate over items";
  }
  if (ri(e.kind))
    return n.mode === "first_wins" ? "First path wins" : "Wait for all paths";
  if (t) {
    const i = e.child_interface, o = i?.input_schema ?? e.input_schema, r = i?.output_schema ?? e.output_schema;
    return o != null || r != null ? `${nc(o)} → ${nc(r)}` : void 0;
  }
  if (e.kind === "block") {
    const i = [];
    if (typeof n.agent_id == "string" && n.agent_id.trim() ? i.push(id(n.agent_id)) : typeof n.name == "string" && n.name.trim() && i.push(n.name.trim()), typeof n.model == "string" && n.model.trim()) {
      const r = n.model.trim().replace(/^class:/, "");
      i.push(r);
    }
    if (Array.isArray(n.tools) && n.tools.length && i.push(`${n.tools.length} tool${n.tools.length === 1 ? "" : "s"}`), i.length) return i.join(" · ");
    if (e.ref === "kickside.inbox:block.review") {
      const r = [];
      return typeof n.assignee == "string" && n.assignee.trim() ? r.push(id(n.assignee)) : r.push("Flow runner"), typeof n.priority == "string" && n.priority.trim() && r.push(n.priority.trim()), typeof n.timeout == "string" && n.timeout.trim() && r.push(`SLA ${n.timeout.trim()}`), r.join(" · ");
    }
    for (const r of ["code", "script", "expression", "query", "prompt", "instructions"]) {
      const s = n[r];
      if (typeof s == "string" && s.trim())
        return rd(s);
    }
    const o = [];
    for (const [r, s] of Object.entries(n)) {
      if (s == null || s === "" || typeof s == "object") continue;
      const a = rd(s);
      if (a && (o.push(`${r}: ${a}`), o.length >= 2))
        break;
    }
    if (o.length) return o.join(" · ");
  }
}
const cu = Symbol("wf-canvas-port-interaction"), GC = ["title", "aria-label"], YC = ["title"], XC = { class: "wfn-main" }, KC = { class: "wfn-well" }, ZC = {
  key: 0,
  class: "wfn-status wfn-status--ok",
  "aria-hidden": "true"
}, JC = {
  key: 1,
  class: "wfn-status wfn-status--fail",
  "aria-hidden": "true"
}, QC = { class: "wfn-body" }, e2 = { class: "wfn-eyebrow" }, t2 = { class: "wfn-kind" }, n2 = { class: "wfn-eyebrow-badges" }, o2 = {
  key: 0,
  class: "wfn-await-pulse",
  "aria-hidden": "true"
}, i2 = {
  key: 1,
  class: "wfn-pin-chip",
  title: "Sample output pinned locally"
}, r2 = {
  class: "wfn-grip",
  "aria-hidden": "true"
}, s2 = { class: "wfn-title" }, a2 = ["title"], l2 = {
  key: 3,
  class: "wfn-ports wfn-portrow",
  role: "group",
  "aria-label": "Outputs"
}, u2 = ["data-port-id", "onPointerdown", "onClick"], c2 = ["title"], Rh = /* @__PURE__ */ Ce({
  __name: "WorkflowNode",
  props: {
    id: {},
    data: {},
    selected: { type: Boolean }
  },
  setup(e) {
    const t = e, n = Tt(cu, null), i = W(() => t.id || t.data.id || ""), o = W(() => t.data.outPorts.length > 1 || (t.data.outPorts[0]?.id ?? "") !== ""), r = W(() => t.data.boundaryRole), s = W(() => t.data.direction || "TB"), a = W(() => r.value !== "start"), l = W(() => r.value !== "finish" && r.value !== "error"), c = W(() => a.value && s.value === "TB" && r.value !== "error"), u = W(() => a.value && (s.value === "LR" || r.value === "error")), d = W(() => WC(r.value) || t.data.kindLabel), p = W(() => t.data.summary || t.data.sub || ""), h = W(() => new Set(t.data.wiredPorts || [])), y = W(() => {
      if (!l.value) return [];
      const R = s.value === "LR" && !o.value ? Ee.Right : Ee.Bottom, V = [];
      if (o.value)
        for (const O of t.data.outPorts)
          V.push({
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
        V.push({
          handleId: O,
          portKey: "",
          label: r.value === "start" ? "Start" : "Result",
          tone: (r.value === "start", "ok"),
          wired: h.value.has("") || h.value.has("out") || h.value.has(O),
          isFailed: !1,
          position: R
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
    }, g = W(() => Oh(t.data.outPorts, t.data.failedPort)), E = W(() => ({
      width: `${g.value.width}px`,
      minHeight: `${l.value ? g.value.height : 74}px`,
      "--wfn-port-columns": String(Math.min(y.value.length || 1, g.value.columns || 1)),
      "--wfn-port-rows": String(g.value.rows),
      "--wfn-port-cell-width": `${g.value.cellWidth}px`,
      "--wfn-port-row-height": `${Th}px`,
      "--wfn-port-left": `${gl}px`,
      "--wfn-port-right": `${gl}px`,
      "--wfn-port-gap": `${Ao}px`,
      "--wfn-port-min-width": `${vl}px`
    })), x = W(() => {
      const R = t.data.runStatus;
      return R === "completed" ? { tone: "ok", label: t.data.runDurationLabel ? `✓ ${t.data.runDurationLabel}` : "✓ Done" } : R === "awaiting" ? { tone: "wait", label: t.data.awaitingLabel || "Waiting for review" } : R === "running" ? { tone: "wait", label: "Running" } : R === "failed" ? { tone: "fail", label: "✕ Failed" } : null;
    });
    let $ = null;
    function m(R, V) {
      R.button === 0 && ($ = { x: R.clientX, y: R.clientY, portId: V });
    }
    function I(R, V) {
      if (R.stopPropagation(), $ && $.portId === V) {
        const _ = Math.hypot(R.clientX - $.x, R.clientY - $.y);
        if ($ = null, _ > 6) return;
      } else
        $ = null;
      const O = R.currentTarget;
      if (!O || !n || !i.value) return;
      const Z = O.getBoundingClientRect();
      n.onPortClick(i.value, V, {
        left: Z.left,
        top: Z.top,
        right: Z.right,
        bottom: Z.bottom,
        width: Z.width,
        height: Z.height
      });
    }
    function w(R) {
      return !n || !i.value ? !1 : n.activePortKey.value === `${i.value}:${R}`;
    }
    function P() {
      n && i.value && n.onNodeHover(i.value);
    }
    function M() {
      n && n.hoveredNodeId.value === i.value && n.onNodeHover(null);
    }
    function D() {
      t.data.answerRoute && n?.onOpenAnswerRoute?.(t.data.answerRoute);
    }
    return (R, V) => (b(), C("div", {
      class: _e(["wfn", [
        `wfn--${e.data.kind}`,
        f(op)(e.data.hueVar),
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
      onMouseleave: M
    }, [
      e.data.issue ? (b(), C("span", {
        key: 0,
        class: "wfn-issue",
        title: e.data.issue,
        "aria-hidden": "true"
      }, [
        B(f(re), { icon: "tabler:alert-triangle" })
      ], 8, YC)) : Y("", !0),
      c.value ? (b(), ue(f(Bn), {
        key: 1,
        id: "in-top",
        type: "target",
        position: f(Ee).Top,
        class: "wfn-port wfn-port--in",
        "aria-label": "Connect into step",
        title: "Connect into step"
      }, null, 8, ["position"])) : Y("", !0),
      u.value ? (b(), ue(f(Bn), {
        key: 2,
        id: "in-left",
        type: "target",
        position: f(Ee).Left,
        class: "wfn-port wfn-port--in wfn-port--in-left",
        "aria-label": "Connect into step",
        title: "Connect into step"
      }, null, 8, ["position"])) : Y("", !0),
      V[4] || (V[4] = v("span", {
        class: "wfn-ring",
        "aria-hidden": "true"
      }, null, -1)),
      v("div", XC, [
        v("div", KC, [
          B(f(re), {
            icon: e.data.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          e.data.runStatus === "completed" ? (b(), C("span", ZC, [
            B(f(re), { icon: "tabler:check" })
          ])) : e.data.runStatus === "failed" ? (b(), C("span", JC, [
            B(f(re), { icon: "tabler:x" })
          ])) : Y("", !0)
        ]),
        v("div", QC, [
          v("div", e2, [
            v("span", t2, j(d.value), 1),
            v("span", n2, [
              x.value ? (b(), C("span", {
                key: 0,
                class: _e(["wfn-inline-run", [`wfn-inline-run--${x.value.tone}`, e.data.runStatus === "awaiting" && "wfn-await"]])
              }, [
                e.data.runStatus === "awaiting" ? (b(), C("span", o2)) : Y("", !0),
                v("span", null, j(x.value.label), 1)
              ], 2)) : Y("", !0),
              e.data.pinnedOutput ? (b(), C("span", i2, [
                B(f(re), {
                  icon: "tabler:pin-filled",
                  "aria-hidden": "true"
                }),
                V[0] || (V[0] = v("span", null, "Pinned", -1))
              ])) : Y("", !0),
              v("span", r2, [
                B(f(re), { icon: "tabler:grip-vertical" })
              ])
            ])
          ]),
          v("div", s2, j(e.data.title), 1),
          p.value ? (b(), C("div", {
            key: 0,
            class: "wfn-sub",
            title: p.value
          }, j(p.value), 9, a2)) : Y("", !0),
          e.data.runStatus === "awaiting" && e.data.answerRoute ? (b(), C("button", {
            key: 1,
            type: "button",
            class: "wfn-await-action",
            onClick: Re(D, ["stop"])
          }, [
            B(f(re), {
              icon: "tabler:inbox",
              "aria-hidden": "true"
            }),
            V[1] || (V[1] = v("span", null, "Answer in Inbox", -1)),
            B(f(re), {
              icon: "tabler:arrow-up-right",
              "aria-hidden": "true"
            })
          ])) : Y("", !0)
        ])
      ]),
      l.value && y.value.length ? (b(), C("div", l2, [
        (b(!0), C(de, null, Me(y.value, (O) => (b(), C("div", {
          key: O.handleId,
          class: _e(["wfn-port-pill", [
            `wfn-port-pill--${O.tone}`,
            O.isFailed && !O.wired && "is-unwired",
            w(O.portKey) && "is-active"
          ]]),
          "data-port-id": O.portKey,
          onPointerdown: (Z) => m(Z, O.portKey),
          onClick: (Z) => I(Z, O.portKey)
        }, [
          B(f(Bn), {
            id: O.handleId,
            type: "source",
            position: O.position,
            class: _e(["wfn-port wfn-port--pill-handle", [`wfn-port--${O.handleId}`, O.isFailed && "wfn-port--failed"]]),
            style: k,
            "aria-label": `Connect from ${O.label}`,
            title: `Connect from ${O.label}`
          }, null, 8, ["id", "position", "class", "aria-label", "title"]),
          V[2] || (V[2] = v("span", {
            class: "wfn-port-dot",
            "aria-hidden": "true"
          }, null, -1)),
          v("span", {
            class: "wfn-port-text",
            title: O.label
          }, j(O.label), 9, c2),
          V[3] || (V[3] = v("span", {
            class: "wfn-port-socket",
            "aria-hidden": "true"
          }, null, -1))
        ], 42, u2))), 128))
      ])) : Y("", !0)
    ], 46, GC));
  }
});
var yl = "http://www.w3.org/1999/xhtml";
const sd = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: yl,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};
function Dh(e) {
  var t = e += "", n = t.indexOf(":");
  return n >= 0 && (t = e.slice(0, n)) !== "xmlns" && (e = e.slice(n + 1)), sd.hasOwnProperty(t) ? { space: sd[t], local: e } : e;
}
function d2(e) {
  return function() {
    var t = this.ownerDocument, n = this.namespaceURI;
    return n === yl && t.documentElement.namespaceURI === yl ? t.createElement(e) : t.createElementNS(n, e);
  };
}
function f2(e) {
  return function() {
    return this.ownerDocument.createElementNS(e.space, e.local);
  };
}
function Ph(e) {
  var t = Dh(e);
  return (t.local ? f2 : d2)(t);
}
function p2() {
}
function Lh(e) {
  return e == null ? p2 : function() {
    return this.querySelector(e);
  };
}
function h2(e) {
  typeof e != "function" && (e = Lh(e));
  for (var t = this._groups, n = t.length, i = new Array(n), o = 0; o < n; ++o)
    for (var r = t[o], s = r.length, a = i[o] = new Array(s), l, c, u = 0; u < s; ++u)
      (l = r[u]) && (c = e.call(l, l.__data__, u, r)) && ("__data__" in l && (c.__data__ = l.__data__), a[u] = c);
  return new St(i, this._parents);
}
function v2(e) {
  return e == null ? [] : Array.isArray(e) ? e : Array.from(e);
}
function g2() {
  return [];
}
function m2(e) {
  return e == null ? g2 : function() {
    return this.querySelectorAll(e);
  };
}
function y2(e) {
  return function() {
    return v2(e.apply(this, arguments));
  };
}
function w2(e) {
  typeof e == "function" ? e = y2(e) : e = m2(e);
  for (var t = this._groups, n = t.length, i = [], o = [], r = 0; r < n; ++r)
    for (var s = t[r], a = s.length, l, c = 0; c < a; ++c)
      (l = s[c]) && (i.push(e.call(l, l.__data__, c, s)), o.push(l));
  return new St(i, o);
}
function b2(e) {
  return function() {
    return this.matches(e);
  };
}
function Bh(e) {
  return function(t) {
    return t.matches(e);
  };
}
var k2 = Array.prototype.find;
function _2(e) {
  return function() {
    return k2.call(this.children, e);
  };
}
function $2() {
  return this.firstElementChild;
}
function E2(e) {
  return this.select(e == null ? $2 : _2(typeof e == "function" ? e : Bh(e)));
}
var x2 = Array.prototype.filter;
function S2() {
  return Array.from(this.children);
}
function C2(e) {
  return function() {
    return x2.call(this.children, e);
  };
}
function N2(e) {
  return this.selectAll(e == null ? S2 : C2(typeof e == "function" ? e : Bh(e)));
}
function I2(e) {
  typeof e != "function" && (e = b2(e));
  for (var t = this._groups, n = t.length, i = new Array(n), o = 0; o < n; ++o)
    for (var r = t[o], s = r.length, a = i[o] = [], l, c = 0; c < s; ++c)
      (l = r[c]) && e.call(l, l.__data__, c, r) && a.push(l);
  return new St(i, this._parents);
}
function Vh(e) {
  return new Array(e.length);
}
function M2() {
  return new St(this._enter || this._groups.map(Vh), this._parents);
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
function T2(e) {
  return function() {
    return e;
  };
}
function O2(e, t, n, i, o, r) {
  for (var s = 0, a, l = t.length, c = r.length; s < c; ++s)
    (a = t[s]) ? (a.__data__ = r[s], i[s] = a) : n[s] = new Tr(e, r[s]);
  for (; s < l; ++s)
    (a = t[s]) && (o[s] = a);
}
function A2(e, t, n, i, o, r, s) {
  var a, l, c = /* @__PURE__ */ new Map(), u = t.length, d = r.length, p = new Array(u), h;
  for (a = 0; a < u; ++a)
    (l = t[a]) && (p[a] = h = s.call(l, l.__data__, a, t) + "", c.has(h) ? o[a] = l : c.set(h, l));
  for (a = 0; a < d; ++a)
    h = s.call(e, r[a], a, r) + "", (l = c.get(h)) ? (i[a] = l, l.__data__ = r[a], c.delete(h)) : n[a] = new Tr(e, r[a]);
  for (a = 0; a < u; ++a)
    (l = t[a]) && c.get(p[a]) === l && (o[a] = l);
}
function R2(e) {
  return e.__data__;
}
function D2(e, t) {
  if (!arguments.length) return Array.from(this, R2);
  var n = t ? A2 : O2, i = this._parents, o = this._groups;
  typeof e != "function" && (e = T2(e));
  for (var r = o.length, s = new Array(r), a = new Array(r), l = new Array(r), c = 0; c < r; ++c) {
    var u = i[c], d = o[c], p = d.length, h = P2(e.call(u, u && u.__data__, c, i)), y = h.length, k = a[c] = new Array(y), g = s[c] = new Array(y), E = l[c] = new Array(p);
    n(u, d, k, g, E, h, t);
    for (var x = 0, $ = 0, m, I; x < y; ++x)
      if (m = k[x]) {
        for (x >= $ && ($ = x + 1); !(I = g[$]) && ++$ < y; ) ;
        m._next = I || null;
      }
  }
  return s = new St(s, i), s._enter = a, s._exit = l, s;
}
function P2(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function L2() {
  return new St(this._exit || this._groups.map(Vh), this._parents);
}
function B2(e, t, n) {
  var i = this.enter(), o = this, r = this.exit();
  return typeof e == "function" ? (i = e(i), i && (i = i.selection())) : i = i.append(e + ""), t != null && (o = t(o), o && (o = o.selection())), n == null ? r.remove() : n(r), i && o ? i.merge(o).order() : o;
}
function V2(e) {
  for (var t = e.selection ? e.selection() : e, n = this._groups, i = t._groups, o = n.length, r = i.length, s = Math.min(o, r), a = new Array(o), l = 0; l < s; ++l)
    for (var c = n[l], u = i[l], d = c.length, p = a[l] = new Array(d), h, y = 0; y < d; ++y)
      (h = c[y] || u[y]) && (p[y] = h);
  for (; l < o; ++l)
    a[l] = n[l];
  return new St(a, this._parents);
}
function F2() {
  for (var e = this._groups, t = -1, n = e.length; ++t < n; )
    for (var i = e[t], o = i.length - 1, r = i[o], s; --o >= 0; )
      (s = i[o]) && (r && s.compareDocumentPosition(r) ^ 4 && r.parentNode.insertBefore(s, r), r = s);
  return this;
}
function z2(e) {
  e || (e = H2);
  function t(d, p) {
    return d && p ? e(d.__data__, p.__data__) : !d - !p;
  }
  for (var n = this._groups, i = n.length, o = new Array(i), r = 0; r < i; ++r) {
    for (var s = n[r], a = s.length, l = o[r] = new Array(a), c, u = 0; u < a; ++u)
      (c = s[u]) && (l[u] = c);
    l.sort(t);
  }
  return new St(o, this._parents).order();
}
function H2(e, t) {
  return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function U2() {
  var e = arguments[0];
  return arguments[0] = this, e.apply(null, arguments), this;
}
function q2() {
  return Array.from(this);
}
function W2() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var i = e[t], o = 0, r = i.length; o < r; ++o) {
      var s = i[o];
      if (s) return s;
    }
  return null;
}
function j2() {
  let e = 0;
  for (const t of this) ++e;
  return e;
}
function G2() {
  return !this.node();
}
function Y2(e) {
  for (var t = this._groups, n = 0, i = t.length; n < i; ++n)
    for (var o = t[n], r = 0, s = o.length, a; r < s; ++r)
      (a = o[r]) && e.call(a, a.__data__, r, o);
  return this;
}
function X2(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function K2(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function Z2(e, t) {
  return function() {
    this.setAttribute(e, t);
  };
}
function J2(e, t) {
  return function() {
    this.setAttributeNS(e.space, e.local, t);
  };
}
function Q2(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttribute(e) : this.setAttribute(e, n);
  };
}
function eN(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttributeNS(e.space, e.local) : this.setAttributeNS(e.space, e.local, n);
  };
}
function tN(e, t) {
  var n = Dh(e);
  if (arguments.length < 2) {
    var i = this.node();
    return n.local ? i.getAttributeNS(n.space, n.local) : i.getAttribute(n);
  }
  return this.each((t == null ? n.local ? K2 : X2 : typeof t == "function" ? n.local ? eN : Q2 : n.local ? J2 : Z2)(n, t));
}
function Fh(e) {
  return e.ownerDocument && e.ownerDocument.defaultView || e.document && e || e.defaultView;
}
function nN(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function oN(e, t, n) {
  return function() {
    this.style.setProperty(e, t, n);
  };
}
function iN(e, t, n) {
  return function() {
    var i = t.apply(this, arguments);
    i == null ? this.style.removeProperty(e) : this.style.setProperty(e, i, n);
  };
}
function rN(e, t, n) {
  return arguments.length > 1 ? this.each((t == null ? nN : typeof t == "function" ? iN : oN)(e, t, n ?? "")) : sN(this.node(), e);
}
function sN(e, t) {
  return e.style.getPropertyValue(t) || Fh(e).getComputedStyle(e, null).getPropertyValue(t);
}
function aN(e) {
  return function() {
    delete this[e];
  };
}
function lN(e, t) {
  return function() {
    this[e] = t;
  };
}
function uN(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? delete this[e] : this[e] = n;
  };
}
function cN(e, t) {
  return arguments.length > 1 ? this.each((t == null ? aN : typeof t == "function" ? uN : lN)(e, t)) : this.node()[e];
}
function zh(e) {
  return e.trim().split(/^|\s+/);
}
function du(e) {
  return e.classList || new Hh(e);
}
function Hh(e) {
  this._node = e, this._names = zh(e.getAttribute("class") || "");
}
Hh.prototype = {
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
function Uh(e, t) {
  for (var n = du(e), i = -1, o = t.length; ++i < o; ) n.add(t[i]);
}
function qh(e, t) {
  for (var n = du(e), i = -1, o = t.length; ++i < o; ) n.remove(t[i]);
}
function dN(e) {
  return function() {
    Uh(this, e);
  };
}
function fN(e) {
  return function() {
    qh(this, e);
  };
}
function pN(e, t) {
  return function() {
    (t.apply(this, arguments) ? Uh : qh)(this, e);
  };
}
function hN(e, t) {
  var n = zh(e + "");
  if (arguments.length < 2) {
    for (var i = du(this.node()), o = -1, r = n.length; ++o < r; ) if (!i.contains(n[o])) return !1;
    return !0;
  }
  return this.each((typeof t == "function" ? pN : t ? dN : fN)(n, t));
}
function vN() {
  this.textContent = "";
}
function gN(e) {
  return function() {
    this.textContent = e;
  };
}
function mN(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.textContent = t ?? "";
  };
}
function yN(e) {
  return arguments.length ? this.each(e == null ? vN : (typeof e == "function" ? mN : gN)(e)) : this.node().textContent;
}
function wN() {
  this.innerHTML = "";
}
function bN(e) {
  return function() {
    this.innerHTML = e;
  };
}
function kN(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.innerHTML = t ?? "";
  };
}
function _N(e) {
  return arguments.length ? this.each(e == null ? wN : (typeof e == "function" ? kN : bN)(e)) : this.node().innerHTML;
}
function $N() {
  this.nextSibling && this.parentNode.appendChild(this);
}
function EN() {
  return this.each($N);
}
function xN() {
  this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function SN() {
  return this.each(xN);
}
function CN(e) {
  var t = typeof e == "function" ? e : Ph(e);
  return this.select(function() {
    return this.appendChild(t.apply(this, arguments));
  });
}
function NN() {
  return null;
}
function IN(e, t) {
  var n = typeof e == "function" ? e : Ph(e), i = t == null ? NN : typeof t == "function" ? t : Lh(t);
  return this.select(function() {
    return this.insertBefore(n.apply(this, arguments), i.apply(this, arguments) || null);
  });
}
function MN() {
  var e = this.parentNode;
  e && e.removeChild(this);
}
function TN() {
  return this.each(MN);
}
function ON() {
  var e = this.cloneNode(!1), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function AN() {
  var e = this.cloneNode(!0), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function RN(e) {
  return this.select(e ? AN : ON);
}
function DN(e) {
  return arguments.length ? this.property("__data__", e) : this.node().__data__;
}
function PN(e) {
  return function(t) {
    e.call(this, t, this.__data__);
  };
}
function LN(e) {
  return e.trim().split(/^|\s+/).map(function(t) {
    var n = "", i = t.indexOf(".");
    return i >= 0 && (n = t.slice(i + 1), t = t.slice(0, i)), { type: t, name: n };
  });
}
function BN(e) {
  return function() {
    var t = this.__on;
    if (t) {
      for (var n = 0, i = -1, o = t.length, r; n < o; ++n)
        r = t[n], (!e.type || r.type === e.type) && r.name === e.name ? this.removeEventListener(r.type, r.listener, r.options) : t[++i] = r;
      ++i ? t.length = i : delete this.__on;
    }
  };
}
function VN(e, t, n) {
  return function() {
    var i = this.__on, o, r = PN(t);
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
function FN(e, t, n) {
  var i = LN(e + ""), o, r = i.length, s;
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
  for (a = t ? VN : BN, o = 0; o < r; ++o) this.each(a(i[o], t, n));
  return this;
}
function Wh(e, t, n) {
  var i = Fh(e), o = i.CustomEvent;
  typeof o == "function" ? o = new o(t, n) : (o = i.document.createEvent("Event"), n ? (o.initEvent(t, n.bubbles, n.cancelable), o.detail = n.detail) : o.initEvent(t, !1, !1)), e.dispatchEvent(o);
}
function zN(e, t) {
  return function() {
    return Wh(this, e, t);
  };
}
function HN(e, t) {
  return function() {
    return Wh(this, e, t.apply(this, arguments));
  };
}
function UN(e, t) {
  return this.each((typeof t == "function" ? HN : zN)(e, t));
}
function* qN() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var i = e[t], o = 0, r = i.length, s; o < r; ++o)
      (s = i[o]) && (yield s);
}
var WN = [null];
function St(e, t) {
  this._groups = e, this._parents = t;
}
function jN() {
  return this;
}
St.prototype = {
  constructor: St,
  select: h2,
  selectAll: w2,
  selectChild: E2,
  selectChildren: N2,
  filter: I2,
  data: D2,
  enter: M2,
  exit: L2,
  join: B2,
  merge: V2,
  selection: jN,
  order: F2,
  sort: z2,
  call: U2,
  nodes: q2,
  node: W2,
  size: j2,
  empty: G2,
  each: Y2,
  attr: tN,
  style: rN,
  property: cN,
  classed: hN,
  text: yN,
  html: _N,
  raise: EN,
  lower: SN,
  append: CN,
  insert: IN,
  remove: TN,
  clone: RN,
  datum: DN,
  on: FN,
  dispatch: UN,
  [Symbol.iterator]: qN
};
function si(e) {
  return typeof e == "string" ? new St([[document.querySelector(e)]], [document.documentElement]) : new St([[e]], WN);
}
function GN(e) {
  let t;
  for (; t = e.sourceEvent; ) e = t;
  return e;
}
function ad(e, t) {
  if (e = GN(e), t === void 0 && (t = e.currentTarget), t) {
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
var YN = { value: () => {
} };
function jh() {
  for (var e = 0, t = arguments.length, n = {}, i; e < t; ++e) {
    if (!(i = arguments[e] + "") || i in n || /[\s.]/.test(i)) throw new Error("illegal type: " + i);
    n[i] = [];
  }
  return new sr(n);
}
function sr(e) {
  this._ = e;
}
function XN(e, t) {
  return e.trim().split(/^|\s+/).map(function(n) {
    var i = "", o = n.indexOf(".");
    if (o >= 0 && (i = n.slice(o + 1), n = n.slice(0, o)), n && !t.hasOwnProperty(n)) throw new Error("unknown type: " + n);
    return { type: n, name: i };
  });
}
sr.prototype = jh.prototype = {
  constructor: sr,
  on: function(e, t) {
    var n = this._, i = XN(e + "", n), o, r = -1, s = i.length;
    if (arguments.length < 2) {
      for (; ++r < s; ) if ((o = (e = i[r]).type) && (o = KN(n[o], e.name))) return o;
      return;
    }
    if (t != null && typeof t != "function") throw new Error("invalid callback: " + t);
    for (; ++r < s; )
      if (o = (e = i[r]).type) n[o] = ld(n[o], e.name, t);
      else if (t == null) for (o in n) n[o] = ld(n[o], e.name, null);
    return this;
  },
  copy: function() {
    var e = {}, t = this._;
    for (var n in t) e[n] = t[n].slice();
    return new sr(e);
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
function KN(e, t) {
  for (var n = 0, i = e.length, o; n < i; ++n)
    if ((o = e[n]).name === t)
      return o.value;
}
function ld(e, t, n) {
  for (var i = 0, o = e.length; i < o; ++i)
    if (e[i].name === t) {
      e[i] = YN, e = e.slice(0, i).concat(e.slice(i + 1));
      break;
    }
  return n != null && e.push({ name: t, value: n }), e;
}
const ZN = { passive: !1 }, ai = { capture: !0, passive: !1 };
function Ks(e) {
  e.stopImmediatePropagation();
}
function io(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function JN(e) {
  var t = e.document.documentElement, n = si(e).on("dragstart.drag", io, ai);
  "onselectstart" in t ? n.on("selectstart.drag", io, ai) : (t.__noselect = t.style.MozUserSelect, t.style.MozUserSelect = "none");
}
function QN(e, t) {
  var n = e.document.documentElement, i = si(e).on("dragstart.drag", null);
  t && (i.on("click.drag", io, ai), setTimeout(function() {
    i.on("click.drag", null);
  }, 0)), "onselectstart" in n ? i.on("selectstart.drag", null) : (n.style.MozUserSelect = n.__noselect, delete n.__noselect);
}
const Ui = (e) => () => e;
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
function eI(e) {
  return !e.ctrlKey && !e.button;
}
function tI() {
  return this.parentNode;
}
function nI(e, t) {
  return t ?? { x: e.x, y: e.y };
}
function oI() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function iI() {
  var e = eI, t = tI, n = nI, i = oI, o = {}, r = jh("start", "drag", "end"), s = 0, a, l, c, u, d = 0;
  function p(m) {
    m.on("mousedown.drag", h).filter(i).on("touchstart.drag", g).on("touchmove.drag", E, ZN).on("touchend.drag touchcancel.drag", x).style("touch-action", "none").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  function h(m, I) {
    if (!(u || !e.call(this, m, I))) {
      var w = $(this, t.call(this, m, I), m, I, "mouse");
      w && (si(m.view).on("mousemove.drag", y, ai).on("mouseup.drag", k, ai), JN(m.view), Ks(m), c = !1, a = m.clientX, l = m.clientY, w("start", m));
    }
  }
  function y(m) {
    if (io(m), !c) {
      var I = m.clientX - a, w = m.clientY - l;
      c = I * I + w * w > d;
    }
    o.mouse("drag", m);
  }
  function k(m) {
    si(m.view).on("mousemove.drag mouseup.drag", null), QN(m.view, c), io(m), o.mouse("end", m);
  }
  function g(m, I) {
    if (e.call(this, m, I)) {
      var w = m.changedTouches, P = t.call(this, m, I), M = w.length, D, R;
      for (D = 0; D < M; ++D)
        (R = $(this, P, m, I, w[D].identifier, w[D])) && (Ks(m), R("start", m, w[D]));
    }
  }
  function E(m) {
    var I = m.changedTouches, w = I.length, P, M;
    for (P = 0; P < w; ++P)
      (M = o[I[P].identifier]) && (io(m), M("drag", m, I[P]));
  }
  function x(m) {
    var I = m.changedTouches, w = I.length, P, M;
    for (u && clearTimeout(u), u = setTimeout(function() {
      u = null;
    }, 500), P = 0; P < w; ++P)
      (M = o[I[P].identifier]) && (Ks(m), M("end", m, I[P]));
  }
  function $(m, I, w, P, M, D) {
    var R = r.copy(), V = ad(D || w, I), O, Z, _;
    if ((_ = n.call(m, new wl("beforestart", {
      sourceEvent: w,
      target: p,
      identifier: M,
      active: s,
      x: V[0],
      y: V[1],
      dx: 0,
      dy: 0,
      dispatch: R
    }), P)) != null)
      return O = _.x - V[0] || 0, Z = _.y - V[1] || 0, function N(S, L, T) {
        var H = V, J;
        switch (S) {
          case "start":
            o[M] = N, J = s++;
            break;
          case "end":
            delete o[M], --s;
          case "drag":
            V = ad(T || L, I), J = s;
            break;
        }
        R.call(
          S,
          m,
          new wl(S, {
            sourceEvent: L,
            subject: _,
            target: p,
            identifier: M,
            active: J,
            x: V[0] + O,
            y: V[1] + Z,
            dx: V[0] - H[0],
            dy: V[1] - H[1],
            dispatch: R
          }),
          P
        );
      };
  }
  return p.filter = function(m) {
    return arguments.length ? (e = typeof m == "function" ? m : Ui(!!m), p) : e;
  }, p.container = function(m) {
    return arguments.length ? (t = typeof m == "function" ? m : Ui(m), p) : t;
  }, p.subject = function(m) {
    return arguments.length ? (n = typeof m == "function" ? m : Ui(m), p) : n;
  }, p.touchable = function(m) {
    return arguments.length ? (i = typeof m == "function" ? m : Ui(!!m), p) : i;
  }, p.on = function() {
    var m = r.on.apply(r, arguments);
    return m === r ? p : m;
  }, p.clickDistance = function(m) {
    return arguments.length ? (d = (m = +m) * m, p) : Math.sqrt(d);
  }, p;
}
var Un = /* @__PURE__ */ ((e) => (e.Line = "line", e.Handle = "handle", e))(Un || {});
function rI({ width: e, prevWidth: t, height: n, prevHeight: i, invertX: o, invertY: r }) {
  const s = e - t, a = n - i, l = [s > 0 ? 1 : s < 0 ? -1 : 0, a > 0 ? 1 : a < 0 ? -1 : 0];
  return s && o && (l[0] = l[0] * -1), a && r && (l[1] = l[1] * -1), l;
}
const sI = {
  [Un.Line]: "right",
  [Un.Handle]: "bottom-right"
}, aI = {
  [Un.Line]: "borderColor",
  [Un.Handle]: "backgroundColor"
}, lI = {
  name: "ResizeControl",
  compatConfig: { MODE: 3 }
}, ud = /* @__PURE__ */ Ce({
  ...lI,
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
    }, { findNode: r, emits: s, viewport: a, noDragClassName: l } = He(), c = bh(), u = G();
    let d = o, p = i;
    const h = Pe(() => n.position ?? sI[n.variant]), y = W(() => h.value.split("-")), k = Pe(() => n.color ? { [aI[n.variant]]: n.color } : {}), g = Pe(() => n.variant === Un.Handle), E = W(() => g.value && n.autoScale ? `${Math.max(1 / a.value.zoom, 1)}` : void 0);
    return Qf((x) => {
      if (!u.value || !n.nodeId)
        return;
      const $ = si(u.value), m = h.value.includes("right") || h.value.includes("left"), I = h.value.includes("bottom") || h.value.includes("top"), w = h.value.includes("left"), P = h.value.includes("top"), M = iI().on("start", (D) => {
        const R = r(n.nodeId), { xSnapped: V, ySnapped: O } = c(D);
        p = {
          width: R?.dimensions.width ?? 0,
          height: R?.dimensions.height ?? 0,
          x: R?.position.x ?? 0,
          y: R?.position.y ?? 0
        }, d = {
          ...p,
          pointerX: V,
          pointerY: O,
          aspectRatio: p.width / p.height
        }, t("resizeStart", { event: D, params: p });
      }).on("drag", (D) => {
        var R;
        const { xSnapped: V, ySnapped: O } = c(D), Z = r(n.nodeId);
        if (Z) {
          const _ = [], {
            pointerX: N,
            pointerY: S,
            width: L,
            height: T,
            x: H,
            y: J,
            aspectRatio: se
          } = d, { x: ce, y: Q, width: oe, height: ne } = p, ee = Math.floor(m ? V - N : 0), K = Math.floor(I ? O - S : 0);
          let F = ln(L + (w ? -ee : ee), n.minWidth, n.maxWidth), ae = ln(T + (P ? -K : K), n.minHeight, n.maxHeight);
          if (n.keepAspectRatio) {
            const U = F / ae;
            let A = se;
            typeof n.keepAspectRatio == "number" && U !== n.keepAspectRatio && (A = n.keepAspectRatio);
            const z = m && I, X = m && !I, he = I && !m;
            F = U <= A && z || he ? ae * A : F, ae = U > A && z || X ? F / A : ae, F >= n.maxWidth ? (F = n.maxWidth, ae = n.maxWidth / A) : F <= n.minWidth && (F = n.minWidth, ae = n.minWidth / A), ae >= n.maxHeight ? (ae = n.maxHeight, F = n.maxHeight * A) : ae <= n.minHeight && (ae = n.minHeight, F = n.minHeight * A);
          }
          const ye = F !== oe, Te = ae !== ne;
          if (w || P) {
            const U = w ? H - (F - L) : H, A = P ? J - (ae - T) : J, z = U !== ce && ye, X = A !== Q && Te;
            if (z || X) {
              const he = {
                id: Z.id,
                type: "position",
                from: Z.position,
                position: {
                  x: z ? U : ce,
                  y: X ? A : Q
                }
              };
              _.push(he), p.x = he.position.x, p.y = he.position.y;
            }
          }
          if (n.nodeId && (ye || Te)) {
            const U = {
              id: n.nodeId,
              type: "dimensions",
              updateStyle: !0,
              resizing: !0,
              dimensions: {
                width: F,
                height: ae
              }
            };
            _.push(U), p.width = F, p.height = ae;
          }
          if (_.length === 0)
            return;
          const be = rI({
            width: p.width,
            prevWidth: oe,
            height: p.height,
            prevHeight: ne,
            invertX: w,
            invertY: P
          }), xe = { ...p, direction: be };
          if (((R = n.shouldResize) == null ? void 0 : R.call(n, D, xe)) === !1)
            return;
          t("resize", { event: D, params: xe }), s.nodesChange(_);
        }
      }).on("end", (D) => {
        if (n.nodeId) {
          const R = {
            id: n.nodeId,
            type: "dimensions",
            resizing: !1
          };
          t("resizeEnd", { event: D, params: p }), s.nodesChange([R]);
        }
      });
      $.call(M), x(() => {
        $.on(".drag", null);
      });
    }), (x, $) => (b(), C("div", {
      ref_key: "resizeControlRef",
      ref: u,
      class: _e(["vue-flow__resize-control", [...y.value, x.variant, f(l)]]),
      style: Ge({
        ...k.value,
        scale: E.value
      })
    }, [
      Ye(x.$slots, "default")
    ], 6));
  }
}), uI = {
  name: "NodeResizer",
  compatConfig: { MODE: 3 },
  inheritAttrs: !1
}, Gh = /* @__PURE__ */ Ce({
  ...uI,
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
    const n = e, { findNode: i, emits: o } = He(), r = ["top-left", "top-right", "bottom-left", "bottom-right"], s = ["top", "right", "bottom", "left"], a = Tt(su, null), l = Pe(() => typeof n.nodeId == "string" ? n.nodeId : a), c = W(() => i(l.value));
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
      ([u, d, p, h, y]) => {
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
          u && k.dimensions.width < u && (g.dimensions.width = u), d && k.dimensions.height < d && (g.dimensions.height = d), p && k.dimensions.width > p && (g.dimensions.width = p), h && k.dimensions.height > h && (g.dimensions.height = h), (g.dimensions.width !== k.dimensions.width || g.dimensions.height !== k.dimensions.height) && o.nodesChange([g]);
        }
      },
      { flush: "post", immediate: !0 }
    ), (u, d) => u.isVisible ? (b(), C(de, { key: 0 }, [
      (b(), C(de, null, Me(s, (p) => B(ud, {
        key: p,
        class: _e(u.lineClassName),
        style: Ge(u.lineStyle),
        "node-id": l.value,
        position: p,
        variant: f(Un).Line,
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
      (b(), C(de, null, Me(r, (p) => B(ud, {
        key: p,
        class: _e(u.handleClassName),
        style: Ge(u.handleStyle),
        "node-id": l.value,
        position: p,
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
function cI(e) {
  return fu.find((t) => t.key === e)?.hue || "var(--wf-amber)";
}
function pu(e) {
  return `wf-note--${fu.find((n) => n.key === e)?.key || "amber"}`;
}
const Yh = 200, Xh = 120, Kh = "wfPersistNoteSize";
function Zh(e, t) {
  const n = W(() => cI(t().color)), i = Tt(Kh, null);
  function o(r) {
    const s = r.params;
    i?.(e, s.x, s.y, s.width, s.height);
  }
  return { hue: n, onResizeEnd: o };
}
const dI = ["source"], fI = {
  key: 1,
  class: "wf-note-empty"
}, Jh = /* @__PURE__ */ Ce({
  __name: "NoteNode",
  props: {
    id: {},
    data: {},
    selected: { type: Boolean }
  },
  setup(e) {
    const t = e, { hue: n, onResizeEnd: i } = Zh(t.id, () => t.data);
    return je(() => {
      jr("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
      });
    }), (o, r) => (b(), C(de, null, [
      B(f(Gh), {
        "min-width": f(Yh),
        "min-height": f(Xh),
        "is-visible": !!e.selected,
        color: f(n),
        onResizeEnd: f(i)
      }, null, 8, ["min-width", "min-height", "is-visible", "color", "onResizeEnd"]),
      v("div", {
        class: _e(["wf-note", [e.selected && "wf-note--selected", f(pu)(e.data.color)]])
      }, [
        t.data.text ? (b(), C("wc-render-markdown", {
          key: 0,
          class: "wf-note-md",
          source: t.data.text
        }, null, 8, dI)) : (b(), C("div", fI, "Empty note — write markdown in the panel"))
      ], 2)
    ], 64));
  }
}), pI = { class: "wf-frame-title" }, Qh = /* @__PURE__ */ Ce({
  __name: "FrameNode",
  props: {
    id: {},
    data: {},
    selected: { type: Boolean }
  },
  setup(e) {
    const t = e, { hue: n, onResizeEnd: i } = Zh(t.id, () => t.data), o = W(() => (t.data.text || "").split(`
`)[0]?.trim() || "");
    return (r, s) => (b(), C(de, null, [
      B(f(Gh), {
        "min-width": f(Yh),
        "min-height": f(Xh),
        "is-visible": !!e.selected,
        color: f(n),
        onResizeEnd: f(i)
      }, null, 8, ["min-width", "min-height", "is-visible", "color", "onResizeEnd"]),
      v("div", {
        class: _e(["wf-frame", [e.selected && "wf-frame--selected", f(pu)(e.data.color)]])
      }, [
        v("div", pI, j(o.value || "Frame"), 1)
      ], 2)
    ], 64));
  }
}), hI = { class: "wf-container-head" }, vI = { class: "wf-container-kind" }, gI = {
  key: 0,
  class: "wf-container-label"
}, ev = /* @__PURE__ */ Ce({
  __name: "ContainerNode",
  props: {
    data: {}
  },
  setup(e) {
    return (t, n) => (b(), C("div", {
      class: _e(["wf-container", `wf-container--${e.data.kind}`])
    }, [
      v("div", hI, [
        B(f(re), {
          icon: e.data.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"]),
        v("span", vI, j(e.data.kind === "cycle" ? "Loop" : "For each"), 1),
        e.data.label ? (b(), C("span", gI, j(e.data.label), 1)) : Y("", !0)
      ])
    ], 2));
  }
});
function mI(e, t, n, i, o, r, s = 1) {
  const a = n - e, l = i - t, c = Math.max(Math.hypot(a, l), 1);
  let u = -l / c, d = a / c;
  d > 0 && (u = -u, d = -d);
  const p = 48 / Math.max(s, 0.1);
  return {
    x: e + a * 0.35 + u * p,
    y: t + l * 0.35 + d * p
  };
}
function Or(e, t) {
  return Pt(e) || t === "error" ? "err" : uu(e);
}
function yI(e, t, n, i, o) {
  const s = t + 14, a = Math.max(o, e + 20), l = i - s, c = l >= 0 ? 1 : -1;
  if (Math.abs(l) < 20) {
    const p = i, h = Math.min(10, Math.max(4, Math.abs(p - t) / 2));
    return { path: `M ${e} ${t} L ${e} ${p - h} Q ${e} ${p} ${e + h} ${p} L ${n} ${i}`, labelX: (e + n) / 2, labelY: p, isBus: !0 };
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
function wI(e, t, n, i, o, r = 20) {
  const a = t + 14, l = i - Math.max(16, r);
  if (l <= a + 20) {
    const [p, h, y] = as({
      sourceX: e,
      sourceY: t,
      sourcePosition: Ee.Bottom,
      targetX: n,
      targetY: i,
      targetPosition: Ee.Top
    });
    return { path: p, labelX: h, labelY: y, isBus: !1 };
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
function bI(e) {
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
    return yI(t, n, o, r, k);
  }
  if (u != null && i === Ee.Bottom && s === Ee.Top && r - n > 150)
    return wI(t, n, o, r, u, d);
  const [p, h, y] = as({
    sourceX: t,
    sourceY: n,
    sourcePosition: i,
    targetX: o,
    targetY: r,
    targetPosition: s,
    curvature: a
  });
  return { path: p, labelX: h, labelY: y, isBus: !1 };
}
const kI = ["d"], _I = ["title"], tv = /* @__PURE__ */ Ce({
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
    const t = e, { getViewport: n } = He(), i = Tt(cu, null), o = W(() => {
      const x = t.data?.targetOffset || 0;
      return (t.targetPosition || Ee.Top) === Ee.Top ? t.targetX + x : t.targetX;
    }), r = W(() => bI({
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
      const x = i?.activePortKey.value || null, $ = i?.hoveredNodeId.value || (x ? x.split(":")[0] : null), m = `${t.source}:${t.data?.sourcePort || ""}`, I = !!x && x === m, w = !!$ && (t.source === $ || t.target === $), P = t.data?.dimmed === !0 || !!x && !I || !x && !!$ && !w, M = t.data?.highlighted === !0 || I || !x && w;
      return { dimmed: P, highlighted: M };
    }), u = W(() => t.data?.tone === "err" && !c.value.dimmed), d = W(() => i?.hoveredEdgeId.value === t.id), p = W(() => !i?.readOnly.value && !l.value), h = W(() => d.value || t.selected === !0), y = W(() => mI(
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
        }, null, 8, kI)) : Y("", !0),
        B(f(mi), {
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
      l.value ? (b(), ue(f(Gs), { key: 0 }, {
        default: le(() => [
          v("span", {
            class: "wf-edge-run-pill",
            style: Ge({ transform: `translate(-50%, -50%) translate(${r.value.labelX}px, ${r.value.labelY}px)` })
          }, j(l.value), 5)
        ]),
        _: 1
      })) : Y("", !0),
      p.value ? (b(), ue(f(Gs), { key: 1 }, {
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
            B(f(re), {
              icon: "tabler:plus",
              "aria-hidden": "true"
            })
          ], 38)
        ]),
        _: 1
      })) : Y("", !0),
      s.value || a.value ? (b(), ue(f(Gs), { key: 2 }, {
        default: le(() => [
          v("span", {
            class: _e(["wf-edge-completeness-badge", a.value && "is-contract-unavailable"]),
            title: a.value ? "This step’s input fields are unavailable" : `${s.value} required field${s.value === 1 ? "" : "s"} need mapping`,
            style: Ge({ transform: `translate(-50%, -50%) translate(${y.value.x}px, ${y.value.y}px)` })
          }, j(a.value ? "!" : s.value), 15, _I)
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
function nv(e, t, n, i, o) {
  const r = Et(e.properties);
  if (!r) return [];
  const s = [];
  for (const [a, l] of Object.entries(r)) {
    const c = Et(l) || {}, u = n ? `${n}.${a}` : a, d = hu(c), p = d === "object" && Et(c.properties) && i + 1 < o ? nv(c, t, u, i + 1, o) : [];
    s.push({
      name: a,
      path: u,
      expr: `${t}.${u}`,
      type: d,
      description: typeof c.description == "string" ? c.description : void 0,
      depth: i,
      children: p,
      expandable: p.length > 0
    });
  }
  return s;
}
function ov(e, t = "output", n = 4) {
  const i = vo(e);
  return i ? nv(i, t, "", 0, n) : [];
}
function $I(e, t = "output") {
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
function EI(e, t) {
  const n = e ?? "";
  if (t === "number" || t === "integer") {
    const i = Number(n);
    return Number.isFinite(i) && n.trim() !== "" ? String(i) : "0";
  }
  return t === "boolean" ? n === "true" || n === "1" ? "true" : "false" : JSON.stringify(String(n));
}
function iv(e) {
  return e.mode === "skip" ? null : e.mode === "expr" ? (e.value || "").trim() || null : (e.value ?? "") === "" ? null : EI(e.value, e.type);
}
function bl(e) {
  const t = [];
  for (const n of e) {
    if (!n.key) continue;
    const i = iv(n);
    i !== null && t.push(`${n.key}: ${i}`);
  }
  return t.length ? `{ ${t.join(", ")} }` : "";
}
function xI(e) {
  return e.map((t) => ({ key: t.key, mode: t.required ? "static" : "skip", value: "", type: t.type }));
}
function vu(e, t) {
  const n = new Map(t.map((o) => [o.key, o])), i = [];
  for (const o of e) {
    if (!o.required) continue;
    const r = n.get(o.key);
    (!r || iv(r) === null) && i.push(o.title || o.key);
  }
  return i;
}
function SI(e, t) {
  const n = vu(e, t);
  return n.length ? `${n.length} required field${n.length === 1 ? "" : "s"} unmapped` : "";
}
function rv(e, t, n = "output") {
  const i = vo(e), o = i ? Et(i.properties) : null;
  if (!o) return [];
  const r = [];
  for (const s of wi(t)) {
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
function CI(e, t) {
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
function NI(e, t, n) {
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
function II(e, t) {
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
function MI(e) {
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
function sv(e) {
  const t = (e || "").trim();
  if (!t.startsWith("{") || !t.endsWith("}")) return null;
  const n = t.slice(1, -1).trim();
  if (!n) return [];
  const i = II(n, ",");
  if (i === null) return null;
  const o = [];
  for (const r of i) {
    const s = r.trim();
    if (!s) continue;
    const a = MI(s);
    if (a < 0) return null;
    let l = s.slice(0, a).trim();
    const c = s.slice(a + 1).trim();
    if (!c || ((l.startsWith('"') && l.endsWith('"') || l.startsWith("'") && l.endsWith("'")) && (l = l.slice(1, -1)), !/^[A-Za-z_$][A-Za-z0-9_$]*$/.test(l))) return null;
    o.push({ key: l, rhs: c });
  }
  return o;
}
function kl(e, t) {
  const n = wi(e), i = xI(n), o = (t || "").trim();
  if (!o) return { rows: i, raw: "" };
  const r = sv(o);
  if (!r) return { rows: i, raw: o };
  if (n.length) {
    const s = new Set(n.map((c) => c.key));
    if (r.some((c) => !s.has(c.key))) return { rows: i, raw: o };
    const a = new Map(r.map((c) => [c.key, c.rhs]));
    return { rows: i.map((c) => a.has(c.key) ? { key: c.key, mode: "expr", value: a.get(c.key), type: c.type } : c), raw: "" };
  }
  return { rows: r.map((s) => ({ key: s.key, mode: "expr", value: s.rhs })), raw: "" };
}
const cd = 500, TI = new Set(Object.values(bp));
function av(e) {
  const t = mu(e);
  return t ? NI(t, "input", "output") : "";
}
function lv() {
  return { nodes: {}, edges: {}, notes: {}, positions: {}, viewport: null, direction: "TB", params: {}, labels: [], headSeq: 0, definitionEditSeq: 0, canUndo: !1, canRedo: !1 };
}
function kt(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function at(e, t = 0) {
  const n = Number(e);
  return Number.isFinite(n) ? n : t;
}
const OI = /* @__PURE__ */ new Set([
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
function AI(e) {
  return typeof e == "string" && OI.has(e) ? e : null;
}
function uv(e) {
  const t = kt(e), n = lv();
  for (const s of Array.isArray(t.nodes) ? t.nodes : []) {
    const a = cv(kt(s));
    a && (n.nodes[a.id] = a);
  }
  for (const s of Array.isArray(t.edges) ? t.edges : []) {
    const a = dv(kt(s));
    a && (n.edges[a.id] = a);
  }
  for (const s of Array.isArray(t.notes) ? t.notes : []) {
    const a = fv(kt(s));
    a && (n.notes[a.id] = a);
  }
  const i = kt(t.layout), o = kt(i.positions ?? t.layout);
  for (const [s, a] of Object.entries(o)) {
    const l = kt(a);
    "x" in l && "y" in l && (n.positions[s] = pv(l));
  }
  const r = kt(t.viewport ?? i.viewport);
  return ("zoom" in r || "x" in r && "y" in r) && (n.viewport = { x: at(r.x), y: at(r.y), zoom: at(r.zoom, 1) }), n.direction = i.direction === "LR" ? "LR" : "TB", n.params = kt(t.params), n.labels = Array.isArray(t.labels) ? t.labels.filter((s) => typeof s == "string") : [], n.headSeq = at(t.head_seq), n.definitionEditSeq = at(t.definition_edit_seq), n.canUndo = t.can_undo === !0, n.canRedo = t.can_redo === !0, n;
}
function cv(e) {
  const t = String(e.id || ""), n = AI(e.kind);
  if (!t || !n) return null;
  const i = { id: t, kind: n, title: String(e.title ?? "Step") };
  e.ref != null && (i.ref = String(e.ref)), e.ref_label != null && (i.ref_label = String(e.ref_label)), e.config != null && (i.config = kt(e.config));
  for (const o of Xr)
    e[o] !== void 0 && e[o] !== !1 && (i[o] = e[o]);
  return e.input_schema !== void 0 && (i.input_schema = e.input_schema), e.output_schema !== void 0 && (i.output_schema = e.output_schema), e.config_schema !== void 0 && (i.config_schema = e.config_schema), e.icon != null && (i.icon = String(e.icon)), e.pinned != null && (i.pinned = e.pinned === !0), e.deletable != null && (i.deletable = e.deletable === !0), e.boundary != null && typeof e.boundary == "object" && (i.boundary = e.boundary), e.child_interface != null && typeof e.child_interface == "object" && (i.child_interface = e.child_interface), Array.isArray(e.ports) && (i.ports = e.ports), i;
}
function dv(e) {
  const t = String(e.id || ""), n = String(e.source_id || ""), i = String(e.target_id || "");
  if (!t || !n || !i) return null;
  const o = { id: t, source_id: n, target_id: i };
  return e.source_port != null && (o.source_port = String(e.source_port)), e.target_port != null && (o.target_port = String(e.target_port)), e.transform != null && (o.transform = av(e.transform)), o;
}
function fv(e) {
  const t = String(e.id || "");
  if (!t) return null;
  const n = { id: t, text: String(e.body ?? "") };
  return e.kind === "frame" ? n.kind = "frame" : e.kind === "note" && (n.kind = "note"), e.width != null && (n.width = at(e.width)), e.height != null && (n.height = at(e.height)), e.color != null && e.color !== "" && (n.color = String(e.color)), n;
}
function pv(e) {
  const t = { x: at(e.x), y: at(e.y) };
  return e.width != null && (t.width = at(e.width)), e.height != null && (t.height = at(e.height)), t;
}
function ar(e, t) {
  const n = kt(t.body);
  switch (t.type) {
    case Be.NODE_ADDED: {
      const i = cv(n);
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
      const i = dv(n);
      return i ? (e.edges = { ...e.edges, [i.id]: i }, { changed: !0, unknown: !1 }) : { changed: !1, unknown: !1 };
    }
    case Be.EDGE_UPDATED: {
      const i = String(n.id || ""), o = e.edges[i];
      if (!o) return { changed: !1, unknown: !1 };
      const r = {};
      for (const s of ["source_id", "target_id", "source_port", "target_port"])
        s in n && (r[s] = n[s]);
      return "transform" in n && (r.transform = av(n.transform)), e.edges = { ...e.edges, [i]: { ...o, ...r } }, { changed: !0, unknown: !1 };
    }
    case Be.EDGE_REMOVED: {
      const i = String(n.id || "");
      if (!e.edges[i]) return { changed: !1, unknown: !1 };
      const o = { ...e.edges };
      return delete o[i], e.edges = o, { changed: !0, unknown: !1 };
    }
    case Be.NOTE_ADDED: {
      const i = fv(n);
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
      const o = e.positions[i], r = pv(n);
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
  for (const n of t) ar(e, { type: bp[n.type], body: n.body });
}
class RI {
  doc = lv();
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
    this.doc = uv(t), this.doc.headSeq >= this.historySeq ? this.historySeq = this.doc.headSeq : Object.assign(this.doc, { canUndo: n, canRedo: i }), this.tail = this.tail.filter((o) => o.seq > this.doc.headSeq);
    for (const o of this.tail)
      ar(this.doc, o), this.advanceHead(o);
    this.lastAppliedSeq = this.doc.headSeq, this.echoes = [], this.confirmed = this.pending.size ? this.doc : null, this.projectPending();
  }
  // The server command/event mapping identifies definition edits. Publication and
  // restore markers advance only the raw head and refresh version metadata.
  advanceHead(t) {
    t.seq > this.doc.headSeq && (this.doc.headSeq = t.seq), TI.has(t.type) && t.seq > this.doc.definitionEditSeq && (this.doc.definitionEditSeq = t.seq);
  }
  // Record that the local user just committed a node to (x, y), so the matching
  // broadcast echo is suppressed. Coordinates are rounded to match the command.
  recordLayoutEcho(t, n, i, o = Date.now()) {
    this.echoes.push({ nodeId: t, x: Math.round(n), y: Math.round(i), ts: o });
  }
  pruneEchoes(t) {
    this.echoes.length && (this.echoes = this.echoes.filter((n) => t - n.ts <= cd));
  }
  matchEcho(t, n, i, o) {
    const r = this.echoes.findIndex(
      (s) => s.nodeId === t && s.x === Math.round(n) && s.y === Math.round(i) && o - s.ts <= cd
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
          this.confirmed && ar(this.doc, l), this.lastAppliedSeq = l.seq, this.advanceHead(l);
          continue;
        }
      }
      const c = ar(this.doc, l);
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
function dd(e) {
  const t = e.length === 1 ? e[0] : null;
  return t?.type === "node.update" && typeof t.body.id == "string" ? t.body.id : null;
}
function DI({ engine: e, request: t, rebuild: n, recover: i, checkpoint: o }) {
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
    const E = dd(k);
    let x;
    if (E) {
      for (let $ = r.length - 1; $ >= 0; $--) {
        const m = dd(r[$].commands);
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
      const m = new Promise((I) => {
        $ = I;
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
function fd(e) {
  const t = [];
  for (const n of e) {
    const i = n.length === 1 ? n[0] : null;
    let o = !1;
    if (i?.type === ze.NODE_UPDATE)
      for (let r = t.length - 1; r >= 0; r--) {
        const s = t[r].length === 1 ? t[r][0] : null;
        if (s?.type !== ze.NODE_UPDATE) break;
        if (s.body.id === i.body.id) {
          t[r] = [{ ...i, body: { ...s.body, ...i.body } }], o = !0;
          break;
        }
      }
    o || t.push(n);
  }
  return t;
}
const PI = new Set(Object.values(ze));
function LI(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return typeof t.type == "string" && PI.has(t.type) && !!t.body && typeof t.body == "object" && !Array.isArray(t.body);
}
class BI {
  constructor(t, n, i) {
    this.storage = i, this.key = `kickside.workflow-edits.v1:${encodeURIComponent(t)}:${encodeURIComponent(n)}`;
  }
  key;
  write(t) {
    t.length ? this.storage.setItem(this.key, JSON.stringify(fd(t))) : this.storage.removeItem(this.key);
  }
  read(t) {
    const n = JSON.parse(this.storage.getItem(this.key) ?? "[]");
    if (!Array.isArray(n) || !n.every((o) => Array.isArray(o) && o.every(LI)))
      throw new Error("Invalid pending Workflow edits. The recovery record has been retained.");
    const i = JSON.parse(JSON.stringify(t));
    return fd(n).flatMap((o) => {
      const r = o.filter((a) => {
        const l = String(a.body.id || "");
        return a.type === ze.NODE_ADD ? !i.nodes[l] : a.type === ze.EDGE_ADD ? !i.edges[l] : a.type === ze.NOTE_ADD ? !i.notes[l] : !0;
      }), s = JSON.parse(JSON.stringify(i));
      return Ar(i, r), li(s, i) ? [] : [r];
    });
  }
}
const Rr = /* @__PURE__ */ new Map();
async function VI(e) {
  const t = Rr.get(e);
  t && await t.flush();
}
function FI(e, t) {
  Rr.set(e, t);
}
function zI(e, t) {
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
function hv(e) {
  const t = e.trim();
  return !t || /\s/.test(t) ? !1 : t.includes(":") ? !0 : /^[a-z0-9_-]+(\.[a-z0-9_-]+){2,}$/i.test(t);
}
function HI(e) {
  const t = e.split(":").pop() || e, n = t.split(".").pop() || t;
  return n.split("/").pop() || n;
}
function yu(e) {
  return e.replace(/[_-]+/g, " ").replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/\s+/g, " ").trim().split(" ").map((t) => t && t[0].toUpperCase() + t.slice(1)).join(" ");
}
function tt(e, t) {
  const n = (e || "").trim();
  if (n && !hv(n)) return n;
  const i = n || (t || "").trim();
  return i ? yu(HI(i)) || i : "";
}
function pd(e) {
  return !!e && (typeof e.type == "string" || !!e.properties && typeof e.properties == "object");
}
function wu(e, t) {
  const n = oc(e), i = oc(t);
  if (!pd(n) || !pd(i)) return { status: "neutral" };
  const o = n.type, r = i.type;
  if (o && r && !Mw(o, r))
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
function UI(e, t) {
  return wu(e, t).status === "error" ? "needs-mapping" : "ok";
}
const vv = /* @__PURE__ */ new Set(["out-bottom", "out-right", "in-top", "in-left"]);
function Dr(e) {
  return !!e && vv.has(e);
}
function $n(e) {
  const t = e || void 0;
  return t && !vv.has(t) ? t : void 0;
}
function gv(e, t) {
  if (!e.source || !e.target || e.source === e.target) return !1;
  const n = $n(e.sourceHandle), i = $n(e.targetHandle);
  return !t.some((o) => !(e.id != null && o.id === e.id) && o.source_id === e.source && o.target_id === e.target && $n(o.source_port) === n && $n(o.target_port) === i);
}
function qI(e, t, n) {
  const i = wi(t), o = i.filter((u) => u.required).map((u) => u.title || u.key);
  if (!o.length) return { required: o, unmappedRequired: [] };
  const r = mu(e.transform), s = kl(t, r), a = r.trim() ? [] : rv(n, t), l = new Map(a.map((u) => [u.key, u])), c = s.rows.map((u) => l.get(u.key) || u);
  return {
    required: o,
    unmappedRequired: s.raw ? [] : vu(i, c)
  };
}
function WI(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var Zs, hd;
function bu() {
  if (hd) return Zs;
  hd = 1;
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
      var p = arguments, h = this;
      return u.forEach(function(y) {
        p.length > 1 ? h.setNode(y, d) : h.setNode(y);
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
        var p = (h) => d.removeEdge(d._edgeObjs[h]);
        delete this._nodes[u], this._isCompound && (this._removeFromParentsChildList(u), delete this._parent[u], this.children(u).forEach(function(h) {
          d.setParent(h);
        }), delete this._children[u]), Object.keys(this._in[u]).forEach(p), delete this._in[u], delete this._preds[u], Object.keys(this._out[u]).forEach(p), delete this._out[u], delete this._sucs[u], --this._nodeCount;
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
        for (var p = d; p !== void 0; p = this.parent(p))
          if (p === u)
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
        for (var p of this.successors(u))
          h.add(p);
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
      var p = this;
      Object.entries(this._nodes).forEach(function([k, g]) {
        u(k) && d.setNode(k, g);
      }), Object.values(this._edgeObjs).forEach(function(k) {
        d.hasNode(k.v) && d.hasNode(k.w) && d.setEdge(k, p.edge(k));
      });
      var h = {};
      function y(k) {
        var g = p.parent(k);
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
      var p = this, h = arguments;
      return u.reduce(function(y, k) {
        return h.length > 1 ? p.setEdge(y, k, d) : p.setEdge(y, k), k;
      }), this;
    }
    /**
     * Creates or updates the label for the edge (v, w) with the optionally supplied
     * name. If label is supplied it is set as the value for the edge. If label is not
     * supplied and the edge was created by this call then the default edge label will
     * be assigned. The name parameter is only useful with multigraphs.
     */
    setEdge() {
      var u, d, p, h, y = !1, k = arguments[0];
      typeof k == "object" && k !== null && "v" in k ? (u = k.v, d = k.w, p = k.name, arguments.length === 2 && (h = arguments[1], y = !0)) : (u = k, d = arguments[1], p = arguments[3], arguments.length > 2 && (h = arguments[2], y = !0)), u = "" + u, d = "" + d, p !== void 0 && (p = "" + p);
      var g = s(this._isDirected, u, d, p);
      if (Object.hasOwn(this._edgeLabels, g))
        return y && (this._edgeLabels[g] = h), this;
      if (p !== void 0 && !this._isMultigraph)
        throw new Error("Cannot set a named edge when isMultigraph = false");
      this.setNode(u), this.setNode(d), this._edgeLabels[g] = y ? h : this._defaultEdgeLabelFn(u, d, p);
      var E = a(this._isDirected, u, d, p);
      return u = E.v, d = E.w, Object.freeze(E), this._edgeObjs[g] = E, o(this._preds[d], u), o(this._sucs[u], d), this._in[d][g] = E, this._out[u][g] = E, this._edgeCount++, this;
    }
    /**
     * Gets the label for the specified edge.
     * Complexity: O(1).
     */
    edge(u, d, p) {
      var h = arguments.length === 1 ? l(this._isDirected, arguments[0]) : s(this._isDirected, u, d, p);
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
    hasEdge(u, d, p) {
      var h = arguments.length === 1 ? l(this._isDirected, arguments[0]) : s(this._isDirected, u, d, p);
      return Object.hasOwn(this._edgeLabels, h);
    }
    /**
     * Removes the specified edge from the graph. No subgraphs are considered.
     * Complexity: O(1).
     */
    removeEdge(u, d, p) {
      var h = arguments.length === 1 ? l(this._isDirected, arguments[0]) : s(this._isDirected, u, d, p), y = this._edgeObjs[h];
      return y && (u = y.v, d = y.w, delete this._edgeLabels[h], delete this._edgeObjs[h], r(this._preds[d], u), r(this._sucs[u], d), delete this._in[d][h], delete this._out[u][h], this._edgeCount--), this;
    }
    /**
     * Return all edges that point to the node v. Optionally filters those edges down to just those
     * coming from node u. Behavior is undefined for undirected graphs - use nodeEdges instead.
     * Complexity: O(|E|).
     */
    inEdges(u, d) {
      var p = this._in[u];
      if (p) {
        var h = Object.values(p);
        return d ? h.filter((y) => y.v === d) : h;
      }
    }
    /**
     * Return all edges that are pointed at by node v. Optionally filters those edges down to just
     * those point to w. Behavior is undefined for undirected graphs - use nodeEdges instead.
     * Complexity: O(|E|).
     */
    outEdges(u, d) {
      var p = this._out[u];
      if (p) {
        var h = Object.values(p);
        return d ? h.filter((y) => y.w === d) : h;
      }
    }
    /**
     * Returns all edges to or from node v regardless of direction. Optionally filters those edges
     * down to just those between nodes v and w regardless of direction.
     * Complexity: O(|E|).
     */
    nodeEdges(u, d) {
      var p = this.inEdges(u, d);
      if (p)
        return p.concat(this.outEdges(u, d));
    }
  }
  function o(c, u) {
    c[u] ? c[u]++ : c[u] = 1;
  }
  function r(c, u) {
    --c[u] || delete c[u];
  }
  function s(c, u, d, p) {
    var h = "" + u, y = "" + d;
    if (!c && h > y) {
      var k = h;
      h = y, y = k;
    }
    return h + n + y + n + (p === void 0 ? e : p);
  }
  function a(c, u, d, p) {
    var h = "" + u, y = "" + d;
    if (!c && h > y) {
      var k = h;
      h = y, y = k;
    }
    var g = { v: h, w: y };
    return p && (g.name = p), g;
  }
  function l(c, u) {
    return s(c, u.v, u.w, u.name);
  }
  return Zs = i, Zs;
}
var Js, vd;
function jI() {
  return vd || (vd = 1, Js = "2.2.4"), Js;
}
var Qs, gd;
function GI() {
  return gd || (gd = 1, Qs = {
    Graph: bu(),
    version: jI()
  }), Qs;
}
var ea, md;
function YI() {
  if (md) return ea;
  md = 1;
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
var ta, yd;
function XI() {
  if (yd) return ta;
  yd = 1, ta = e;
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
var na, wd;
function mv() {
  if (wd) return na;
  wd = 1;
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
var oa, bd;
function yv() {
  if (bd) return oa;
  bd = 1;
  var e = mv();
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
    var l = {}, c = new e(), u, d, p = function(h) {
      var y = h.v !== u ? h.v : h.w, k = l[y], g = s(h), E = d.distance + g;
      if (g < 0)
        throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + h + " Weight: " + g);
      E < k.distance && (k.distance = E, k.predecessor = u, c.decrease(y, E));
    };
    for (o.nodes().forEach(function(h) {
      var y = h === r ? 0 : Number.POSITIVE_INFINITY;
      l[h] = { distance: y }, c.add(h, y);
    }); c.size() > 0 && (u = c.removeMin(), d = l[u], d.distance !== Number.POSITIVE_INFINITY); )
      a(u).forEach(p);
    return l;
  }
  return oa;
}
var ia, kd;
function KI() {
  if (kd) return ia;
  kd = 1;
  var e = yv();
  ia = t;
  function t(n, i, o) {
    return n.nodes().reduce(function(r, s) {
      return r[s] = e(n, s, i, o), r;
    }, {});
  }
  return ia;
}
var ra, _d;
function wv() {
  if (_d) return ra;
  _d = 1, ra = e;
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
var sa, $d;
function ZI() {
  if ($d) return sa;
  $d = 1;
  var e = wv();
  sa = t;
  function t(n) {
    return e(n).filter(function(i) {
      return i.length > 1 || i.length === 1 && n.hasEdge(i[0], i[0]);
    });
  }
  return sa;
}
var aa, Ed;
function JI() {
  if (Ed) return aa;
  Ed = 1, aa = t;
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
        a.forEach(function(p) {
          var h = d[l], y = c[p], k = d[p], g = h.distance + y.distance;
          g < k.distance && (k.distance = g, k.predecessor = y.predecessor);
        });
      });
    }), s;
  }
  return aa;
}
var la, xd;
function bv() {
  if (xd) return la;
  xd = 1;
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
var ua, Sd;
function QI() {
  if (Sd) return ua;
  Sd = 1;
  var e = bv();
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
var ca, Cd;
function kv() {
  if (Cd) return ca;
  Cd = 1, ca = e;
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
var da, Nd;
function eM() {
  if (Nd) return da;
  Nd = 1;
  var e = kv();
  da = t;
  function t(n, i) {
    return e(n, i, "post");
  }
  return da;
}
var fa, Id;
function tM() {
  if (Id) return fa;
  Id = 1;
  var e = kv();
  fa = t;
  function t(n, i) {
    return e(n, i, "pre");
  }
  return fa;
}
var pa, Md;
function nM() {
  if (Md) return pa;
  Md = 1;
  var e = bu(), t = mv();
  pa = n;
  function n(i, o) {
    var r = new e(), s = {}, a = new t(), l;
    function c(d) {
      var p = d.v === l ? d.w : d.v, h = a.priority(p);
      if (h !== void 0) {
        var y = o(d);
        y < h && (s[p] = l, a.decrease(p, y));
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
var ha, Td;
function oM() {
  return Td || (Td = 1, ha = {
    components: XI(),
    dijkstra: yv(),
    dijkstraAll: KI(),
    findCycles: ZI(),
    floydWarshall: JI(),
    isAcyclic: QI(),
    postorder: eM(),
    preorder: tM(),
    prim: nM(),
    tarjan: wv(),
    topsort: bv()
  }), ha;
}
var va, Od;
function Mt() {
  if (Od) return va;
  Od = 1;
  var e = GI();
  return va = {
    Graph: e.Graph,
    json: YI(),
    alg: oM(),
    version: e.version
  }, va;
}
var ga, Ad;
function iM() {
  if (Ad) return ga;
  Ad = 1;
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
var ma, Rd;
function rM() {
  if (Rd) return ma;
  Rd = 1;
  let e = Mt().Graph, t = iM();
  ma = i;
  let n = () => 1;
  function i(c, u) {
    if (c.nodeCount() <= 1)
      return [];
    let d = s(c, u || n);
    return o(d.graph, d.buckets, d.zeroIdx).flatMap((h) => c.outEdges(h.v, h.w));
  }
  function o(c, u, d) {
    let p = [], h = u[u.length - 1], y = u[0], k;
    for (; c.nodeCount(); ) {
      for (; k = y.dequeue(); )
        r(c, u, d, k);
      for (; k = h.dequeue(); )
        r(c, u, d, k);
      if (c.nodeCount()) {
        for (let g = u.length - 2; g > 0; --g)
          if (k = u[g].dequeue(), k) {
            p = p.concat(r(c, u, d, k, !0));
            break;
          }
      }
    }
    return p;
  }
  function r(c, u, d, p, h) {
    let y = h ? [] : void 0;
    return c.inEdges(p.v).forEach((k) => {
      let g = c.edge(k), E = c.node(k.v);
      h && y.push({ v: k.v, w: k.w }), E.out -= g, a(u, d, E);
    }), c.outEdges(p.v).forEach((k) => {
      let g = c.edge(k), E = k.w, x = c.node(E);
      x.in -= g, a(u, d, x);
    }), c.removeNode(p.v), y;
  }
  function s(c, u) {
    let d = new e(), p = 0, h = 0;
    c.nodes().forEach((g) => {
      d.setNode(g, { v: g, in: 0, out: 0 });
    }), c.edges().forEach((g) => {
      let E = d.edge(g.v, g.w) || 0, x = u(g), $ = E + x;
      d.setEdge(g.v, g.w, $), h = Math.max(h, d.node(g.v).out += x), p = Math.max(p, d.node(g.w).in += x);
    });
    let y = l(h + p + 3).map(() => new t()), k = p + 1;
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
  return ma;
}
var ya, Dd;
function it() {
  if (Dd) return ya;
  Dd = 1;
  let e = Mt().Graph;
  ya = {
    addBorderNode: u,
    addDummyNode: t,
    applyWithChunking: h,
    asNonCompoundGraph: i,
    buildLayerMatrix: a,
    intersectRect: s,
    mapValues: w,
    maxRank: y,
    normalizeRanks: l,
    notime: E,
    partition: k,
    pick: I,
    predecessorWeights: r,
    range: m,
    removeEmptyRanks: c,
    simplify: n,
    successorWeights: o,
    time: g,
    uniqueId: $,
    zipObject: P
  };
  function t(M, D, R, V) {
    for (var O = V; M.hasNode(O); )
      O = $(V);
    return R.dummy = D, M.setNode(O, R), O;
  }
  function n(M) {
    let D = new e().setGraph(M.graph());
    return M.nodes().forEach((R) => D.setNode(R, M.node(R))), M.edges().forEach((R) => {
      let V = D.edge(R.v, R.w) || { weight: 0, minlen: 1 }, O = M.edge(R);
      D.setEdge(R.v, R.w, {
        weight: V.weight + O.weight,
        minlen: Math.max(V.minlen, O.minlen)
      });
    }), D;
  }
  function i(M) {
    let D = new e({ multigraph: M.isMultigraph() }).setGraph(M.graph());
    return M.nodes().forEach((R) => {
      M.children(R).length || D.setNode(R, M.node(R));
    }), M.edges().forEach((R) => {
      D.setEdge(R, M.edge(R));
    }), D;
  }
  function o(M) {
    let D = M.nodes().map((R) => {
      let V = {};
      return M.outEdges(R).forEach((O) => {
        V[O.w] = (V[O.w] || 0) + M.edge(O).weight;
      }), V;
    });
    return P(M.nodes(), D);
  }
  function r(M) {
    let D = M.nodes().map((R) => {
      let V = {};
      return M.inEdges(R).forEach((O) => {
        V[O.v] = (V[O.v] || 0) + M.edge(O).weight;
      }), V;
    });
    return P(M.nodes(), D);
  }
  function s(M, D) {
    let R = M.x, V = M.y, O = D.x - R, Z = D.y - V, _ = M.width / 2, N = M.height / 2;
    if (!O && !Z)
      throw new Error("Not possible to find intersection inside of the rectangle");
    let S, L;
    return Math.abs(Z) * _ > Math.abs(O) * N ? (Z < 0 && (N = -N), S = N * O / Z, L = N) : (O < 0 && (_ = -_), S = _, L = _ * Z / O), { x: R + S, y: V + L };
  }
  function a(M) {
    let D = m(y(M) + 1).map(() => []);
    return M.nodes().forEach((R) => {
      let V = M.node(R), O = V.rank;
      O !== void 0 && (D[O][V.order] = R);
    }), D;
  }
  function l(M) {
    let D = M.nodes().map((V) => {
      let O = M.node(V).rank;
      return O === void 0 ? Number.MAX_VALUE : O;
    }), R = h(Math.min, D);
    M.nodes().forEach((V) => {
      let O = M.node(V);
      Object.hasOwn(O, "rank") && (O.rank -= R);
    });
  }
  function c(M) {
    let D = M.nodes().map((_) => M.node(_).rank), R = h(Math.min, D), V = [];
    M.nodes().forEach((_) => {
      let N = M.node(_).rank - R;
      V[N] || (V[N] = []), V[N].push(_);
    });
    let O = 0, Z = M.graph().nodeRankFactor;
    Array.from(V).forEach((_, N) => {
      _ === void 0 && N % Z !== 0 ? --O : _ !== void 0 && O && _.forEach((S) => M.node(S).rank += O);
    });
  }
  function u(M, D, R, V) {
    let O = {
      width: 0,
      height: 0
    };
    return arguments.length >= 4 && (O.rank = R, O.order = V), t(M, "border", O, D);
  }
  function d(M, D = p) {
    const R = [];
    for (let V = 0; V < M.length; V += D) {
      const O = M.slice(V, V + D);
      R.push(O);
    }
    return R;
  }
  const p = 65535;
  function h(M, D) {
    if (D.length > p) {
      const R = d(D);
      return M.apply(null, R.map((V) => M.apply(null, V)));
    } else
      return M.apply(null, D);
  }
  function y(M) {
    const R = M.nodes().map((V) => {
      let O = M.node(V).rank;
      return O === void 0 ? Number.MIN_VALUE : O;
    });
    return h(Math.max, R);
  }
  function k(M, D) {
    let R = { lhs: [], rhs: [] };
    return M.forEach((V) => {
      D(V) ? R.lhs.push(V) : R.rhs.push(V);
    }), R;
  }
  function g(M, D) {
    let R = Date.now();
    try {
      return D();
    } finally {
      console.log(M + " time: " + (Date.now() - R) + "ms");
    }
  }
  function E(M, D) {
    return D();
  }
  let x = 0;
  function $(M) {
    var D = ++x;
    return M + ("" + D);
  }
  function m(M, D, R = 1) {
    D == null && (D = M, M = 0);
    let V = (Z) => Z < D;
    R < 0 && (V = (Z) => D < Z);
    const O = [];
    for (let Z = M; V(Z); Z += R)
      O.push(Z);
    return O;
  }
  function I(M, D) {
    const R = {};
    for (const V of D)
      M[V] !== void 0 && (R[V] = M[V]);
    return R;
  }
  function w(M, D) {
    let R = D;
    return typeof D == "string" && (R = (V) => V[D]), Object.entries(M).reduce((V, [O, Z]) => (V[O] = R(Z, O), V), {});
  }
  function P(M, D) {
    return M.reduce((R, V, O) => (R[V] = D[O], R), {});
  }
  return ya;
}
var wa, Pd;
function sM() {
  if (Pd) return wa;
  Pd = 1;
  let e = rM(), t = it().uniqueId;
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
var ba, Ld;
function aM() {
  if (Ld) return ba;
  Ld = 1;
  let e = it();
  ba = {
    run: t,
    undo: i
  };
  function t(o) {
    o.graph().dummyChains = [], o.edges().forEach((r) => n(o, r));
  }
  function n(o, r) {
    let s = r.v, a = o.node(s).rank, l = r.w, c = o.node(l).rank, u = r.name, d = o.edge(r), p = d.labelRank;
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
      }, h = e.addDummyNode(o, "edge", y, "_d"), a === p && (y.width = d.width, y.height = d.height, y.dummy = "edge-label", y.labelpos = d.labelpos), o.setEdge(s, h, { weight: d.weight }, u), k === 0 && o.graph().dummyChains.push(h), s = h;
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
var ka, Bd;
function Pr() {
  if (Bd) return ka;
  Bd = 1;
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
var _a, Vd;
function _v() {
  if (Vd) return _a;
  Vd = 1;
  var e = Mt().Graph, t = Pr().slack;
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
        var d = u.v, p = c === d ? u.w : d;
        !s.hasNode(p) && !t(a, u) && (s.setNode(p, {}), s.setEdge(c, p, {}), l(p));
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
var $a, Fd;
function lM() {
  if (Fd) return $a;
  Fd = 1;
  var e = _v(), t = Pr().slack, n = Pr().longestPath, i = Mt().alg.preorder, o = Mt().alg.postorder, r = it().simplify;
  $a = s, s.initLowLimValues = u, s.initCutValues = a, s.calcCutValue = c, s.leaveEdge = p, s.enterEdge = h, s.exchangeEdges = y;
  function s(x) {
    x = r(x), n(x);
    var $ = e(x);
    u($), a($, x);
    for (var m, I; m = p($); )
      I = h($, x, m), y($, x, m, I);
  }
  function a(x, $) {
    var m = o(x, x.nodes());
    m = m.slice(0, m.length - 1), m.forEach((I) => l(x, $, I));
  }
  function l(x, $, m) {
    var I = x.node(m), w = I.parent;
    x.edge(m, w).cutvalue = c(x, $, m);
  }
  function c(x, $, m) {
    var I = x.node(m), w = I.parent, P = !0, M = $.edge(m, w), D = 0;
    return M || (P = !1, M = $.edge(w, m)), D = M.weight, $.nodeEdges(m).forEach((R) => {
      var V = R.v === m, O = V ? R.w : R.v;
      if (O !== w) {
        var Z = V === P, _ = $.edge(R).weight;
        if (D += Z ? _ : -_, g(x, m, O)) {
          var N = x.edge(m, O).cutvalue;
          D += Z ? -N : N;
        }
      }
    }), D;
  }
  function u(x, $) {
    arguments.length < 2 && ($ = x.nodes()[0]), d(x, {}, 1, $);
  }
  function d(x, $, m, I, w) {
    var P = m, M = x.node(I);
    return $[I] = !0, x.neighbors(I).forEach((D) => {
      Object.hasOwn($, D) || (m = d(x, $, m, D, I));
    }), M.low = P, M.lim = m++, w ? M.parent = w : delete M.parent, m;
  }
  function p(x) {
    return x.edges().find(($) => x.edge($).cutvalue < 0);
  }
  function h(x, $, m) {
    var I = m.v, w = m.w;
    $.hasEdge(I, w) || (I = m.w, w = m.v);
    var P = x.node(I), M = x.node(w), D = P, R = !1;
    P.lim > M.lim && (D = M, R = !0);
    var V = $.edges().filter((O) => R === E(x, x.node(O.v), D) && R !== E(x, x.node(O.w), D));
    return V.reduce((O, Z) => t($, Z) < t($, O) ? Z : O);
  }
  function y(x, $, m, I) {
    var w = m.v, P = m.w;
    x.removeEdge(w, P), x.setEdge(I.v, I.w, {}), u(x), a(x, $), k(x, $);
  }
  function k(x, $) {
    var m = x.nodes().find((w) => !$.node(w).parent), I = i(x, m);
    I = I.slice(1), I.forEach((w) => {
      var P = x.node(w).parent, M = $.edge(w, P), D = !1;
      M || (M = $.edge(P, w), D = !0), $.node(w).rank = $.node(P).rank + (D ? M.minlen : -M.minlen);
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
var Ea, zd;
function uM() {
  if (zd) return Ea;
  zd = 1;
  var e = Pr(), t = e.longestPath, n = _v(), i = lM();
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
var xa, Hd;
function cM() {
  if (Hd) return xa;
  Hd = 1, xa = e;
  function e(i) {
    let o = n(i);
    i.graph().dummyChains.forEach((r) => {
      let s = i.node(r), a = s.edgeObj, l = t(i, o, a.v, a.w), c = l.path, u = l.lca, d = 0, p = c[d], h = !0;
      for (; r !== a.w; ) {
        if (s = i.node(r), h) {
          for (; (p = c[d]) !== u && i.node(p).maxRank < s.rank; )
            d++;
          p === u && (h = !1);
        }
        if (!h) {
          for (; d < c.length - 1 && i.node(p = c[d + 1]).minRank <= s.rank; )
            d++;
          p = c[d];
        }
        i.setParent(r, p), r = i.successors(r)[0];
      }
    });
  }
  function t(i, o, r, s) {
    let a = [], l = [], c = Math.min(o[r].low, o[s].low), u = Math.max(o[r].lim, o[s].lim), d, p;
    d = r;
    do
      d = i.parent(d), a.push(d);
    while (d && (o[d].low > c || u > o[d].lim));
    for (p = d, d = s; (d = i.parent(d)) !== p; )
      l.push(d);
    return { path: a.concat(l.reverse()), lca: p };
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
var Sa, Ud;
function dM() {
  if (Ud) return Sa;
  Ud = 1;
  let e = it();
  Sa = {
    run: t,
    cleanup: r
  };
  function t(s) {
    let a = e.addDummyNode(s, "root", {}, "_root"), l = i(s), c = Object.values(l), u = e.applyWithChunking(Math.max, c) - 1, d = 2 * u + 1;
    s.graph().nestingRoot = a, s.edges().forEach((h) => s.edge(h).minlen *= d);
    let p = o(s) + 1;
    s.children().forEach((h) => n(s, a, d, p, u, l, h)), s.graph().nodeRankFactor = d;
  }
  function n(s, a, l, c, u, d, p) {
    let h = s.children(p);
    if (!h.length) {
      p !== a && s.setEdge(a, p, { weight: 0, minlen: l });
      return;
    }
    let y = e.addBorderNode(s, "_bt"), k = e.addBorderNode(s, "_bb"), g = s.node(p);
    s.setParent(y, p), g.borderTop = y, s.setParent(k, p), g.borderBottom = k, h.forEach((E) => {
      n(s, a, l, c, u, d, E);
      let x = s.node(E), $ = x.borderTop ? x.borderTop : E, m = x.borderBottom ? x.borderBottom : E, I = x.borderTop ? c : 2 * c, w = $ !== m ? 1 : u - d[p] + 1;
      s.setEdge(y, $, {
        weight: I,
        minlen: w,
        nestingEdge: !0
      }), s.setEdge(m, k, {
        weight: I,
        minlen: w,
        nestingEdge: !0
      });
    }), s.parent(p) || s.setEdge(a, y, { weight: 0, minlen: u + d[p] });
  }
  function i(s) {
    var a = {};
    function l(c, u) {
      var d = s.children(c);
      d && d.length && d.forEach((p) => l(p, u + 1)), a[c] = u;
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
var Ca, qd;
function fM() {
  if (qd) return Ca;
  qd = 1;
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
var Na, Wd;
function pM() {
  if (Wd) return Na;
  Wd = 1, Na = {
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
var Ia, jd;
function hM() {
  if (jd) return Ia;
  jd = 1;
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
var Ma, Gd;
function vM() {
  if (Gd) return Ma;
  Gd = 1;
  let e = it().zipObject;
  Ma = t;
  function t(i, o) {
    let r = 0;
    for (let s = 1; s < o.length; ++s)
      r += n(i, o[s - 1], o[s]);
    return r;
  }
  function n(i, o, r) {
    let s = e(r, r.map((p, h) => h)), a = o.flatMap((p) => i.outEdges(p).map((h) => ({ pos: s[h.w], weight: i.edge(h).weight })).sort((h, y) => h.pos - y.pos)), l = 1;
    for (; l < r.length; ) l <<= 1;
    let c = 2 * l - 1;
    l -= 1;
    let u = new Array(c).fill(0), d = 0;
    return a.forEach((p) => {
      let h = p.pos + l;
      u[h] += p.weight;
      let y = 0;
      for (; h > 0; )
        h % 2 && (y += u[h + 1]), h = h - 1 >> 1, u[h] += p.weight;
      d += p.weight * y;
    }), d;
  }
  return Ma;
}
var Ta, Yd;
function gM() {
  if (Yd) return Ta;
  Yd = 1, Ta = e;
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
var Oa, Xd;
function mM() {
  if (Xd) return Oa;
  Xd = 1;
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
var Aa, Kd;
function yM() {
  if (Kd) return Aa;
  Kd = 1;
  let e = it();
  Aa = t;
  function t(o, r) {
    let s = e.partition(o, (y) => Object.hasOwn(y, "barycenter")), a = s.lhs, l = s.rhs.sort((y, k) => k.i - y.i), c = [], u = 0, d = 0, p = 0;
    a.sort(i(!!r)), p = n(c, l, p), a.forEach((y) => {
      p += y.vs.length, c.push(y.vs), u += y.barycenter * y.weight, d += y.weight, p = n(c, l, p);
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
var Ra, Zd;
function wM() {
  if (Zd) return Ra;
  Zd = 1;
  let e = gM(), t = mM(), n = yM();
  Ra = i;
  function i(s, a, l, c) {
    let u = s.children(a), d = s.node(a), p = d ? d.borderLeft : void 0, h = d ? d.borderRight : void 0, y = {};
    p && (u = u.filter((x) => x !== p && x !== h));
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
    if (p && (E.vs = [p, E.vs, h].flat(!0), s.predecessors(p).length)) {
      let x = s.node(s.predecessors(p)[0]), $ = s.node(s.predecessors(h)[0]);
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
var Da, Jd;
function bM() {
  if (Jd) return Da;
  Jd = 1;
  let e = Mt().Graph, t = it();
  Da = n;
  function n(o, r, s, a) {
    a || (a = o.nodes());
    let l = i(o), c = new e({ compound: !0 }).setGraph({ root: l }).setDefaultNodeLabel((u) => o.node(u));
    return a.forEach((u) => {
      let d = o.node(u), p = o.parent(u);
      (d.rank === r || d.minRank <= r && r <= d.maxRank) && (c.setNode(u), c.setParent(u, p || l), o[s](u).forEach((h) => {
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
  return Da;
}
var Pa, Qd;
function kM() {
  if (Qd) return Pa;
  Qd = 1, Pa = e;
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
var La, ef;
function _M() {
  if (ef) return La;
  ef = 1;
  let e = hM(), t = vM(), n = wM(), i = bM(), o = kM(), r = Mt().Graph, s = it();
  La = a;
  function a(d, p) {
    if (p && typeof p.customOrder == "function") {
      p.customOrder(d, a);
      return;
    }
    let h = s.maxRank(d), y = l(d, s.range(1, h + 1), "inEdges"), k = l(d, s.range(h - 1, -1, -1), "outEdges"), g = e(d);
    if (u(d, g), p && p.disableOptimalOrderHeuristic)
      return;
    let E = Number.POSITIVE_INFINITY, x;
    for (let $ = 0, m = 0; m < 4; ++$, ++m) {
      c($ % 2 ? y : k, $ % 4 >= 2), g = s.buildLayerMatrix(d);
      let I = t(d, g);
      I < E && (m = 0, x = Object.assign({}, g), E = I);
    }
    u(d, x);
  }
  function l(d, p, h) {
    const y = /* @__PURE__ */ new Map(), k = (g, E) => {
      y.has(g) || y.set(g, []), y.get(g).push(E);
    };
    for (const g of d.nodes()) {
      const E = d.node(g);
      if (typeof E.rank == "number" && k(E.rank, g), typeof E.minRank == "number" && typeof E.maxRank == "number")
        for (let x = E.minRank; x <= E.maxRank; x++)
          x !== E.rank && k(x, g);
    }
    return p.map(function(g) {
      return i(d, g, h, y.get(g) || []);
    });
  }
  function c(d, p) {
    let h = new r();
    d.forEach(function(y) {
      let k = y.graph().root, g = n(y, k, h, p);
      g.vs.forEach((E, x) => y.node(E).order = x), o(y, h, g.vs);
    });
  }
  function u(d, p) {
    Object.values(p).forEach((h) => h.forEach((y, k) => d.node(y).order = k));
  }
  return La;
}
var Ba, tf;
function $M() {
  if (tf) return Ba;
  tf = 1;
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
    balance: p
  };
  function n(g, E) {
    let x = {};
    function $(m, I) {
      let w = 0, P = 0, M = m.length, D = I[I.length - 1];
      return I.forEach((R, V) => {
        let O = o(g, R), Z = O ? g.node(O).order : M;
        (O || R === D) && (I.slice(P, V + 1).forEach((_) => {
          g.predecessors(_).forEach((N) => {
            let S = g.node(N), L = S.order;
            (L < w || Z < L) && !(S.dummy && g.node(_).dummy) && r(x, N, _);
          });
        }), P = V + 1, w = Z);
      }), I;
    }
    return E.length && E.reduce($), x;
  }
  function i(g, E) {
    let x = {};
    function $(I, w, P, M, D) {
      let R;
      t.range(w, P).forEach((V) => {
        R = I[V], g.node(R).dummy && g.predecessors(R).forEach((O) => {
          let Z = g.node(O);
          Z.dummy && (Z.order < M || Z.order > D) && r(x, O, R);
        });
      });
    }
    function m(I, w) {
      let P = -1, M, D = 0;
      return w.forEach((R, V) => {
        if (g.node(R).dummy === "border") {
          let O = g.predecessors(R);
          O.length && (M = g.node(O[0]).order, $(w, D, V, P, M), D = V, P = M);
        }
        $(w, D, w.length, M, I.length);
      }), w;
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
    let m = {}, I = {}, w = {};
    return E.forEach((P) => {
      P.forEach((M, D) => {
        m[M] = M, I[M] = M, w[M] = D;
      });
    }), E.forEach((P) => {
      let M = -1;
      P.forEach((D) => {
        let R = $(D);
        if (R.length) {
          R = R.sort((O, Z) => w[O] - w[Z]);
          let V = (R.length - 1) / 2;
          for (let O = Math.floor(V), Z = Math.ceil(V); O <= Z; ++O) {
            let _ = R[O];
            I[D] === D && M < w[_] && !s(x, D, _) && (I[_] = D, I[D] = m[D] = m[_], M = w[_]);
          }
        }
      });
    }), { root: m, align: I };
  }
  function l(g, E, x, $, m) {
    let I = {}, w = c(g, E, x, m), P = m ? "borderLeft" : "borderRight";
    function M(V, O) {
      let Z = w.nodes(), _ = Z.pop(), N = {};
      for (; _; )
        N[_] ? V(_) : (N[_] = !0, Z.push(_), Z = Z.concat(O(_))), _ = Z.pop();
    }
    function D(V) {
      I[V] = w.inEdges(V).reduce((O, Z) => Math.max(O, I[Z.v] + w.edge(Z)), 0);
    }
    function R(V) {
      let O = w.outEdges(V).reduce((_, N) => Math.min(_, I[N.w] - w.edge(N)), Number.POSITIVE_INFINITY), Z = g.node(V);
      O !== Number.POSITIVE_INFINITY && Z.borderType !== P && (I[V] = Math.max(I[V], O));
    }
    return M(D, w.predecessors.bind(w)), M(R, w.successors.bind(w)), Object.keys($).forEach((V) => I[V] = I[x[V]]), I;
  }
  function c(g, E, x, $) {
    let m = new e(), I = g.graph(), w = y(I.nodesep, I.edgesep, $);
    return E.forEach((P) => {
      let M;
      P.forEach((D) => {
        let R = x[D];
        if (m.setNode(R), M) {
          var V = x[M], O = m.edge(V, R);
          m.setEdge(V, R, Math.max(w(g, D, M), O || 0));
        }
        M = D;
      });
    }), m;
  }
  function u(g, E) {
    return Object.values(E).reduce((x, $) => {
      let m = Number.NEGATIVE_INFINITY, I = Number.POSITIVE_INFINITY;
      Object.entries($).forEach(([P, M]) => {
        let D = k(g, P) / 2;
        m = Math.max(M + D, m), I = Math.min(M - D, I);
      });
      const w = m - I;
      return w < x[0] && (x = [w, $]), x;
    }, [Number.POSITIVE_INFINITY, null])[1];
  }
  function d(g, E) {
    let x = Object.values(E), $ = t.applyWithChunking(Math.min, x), m = t.applyWithChunking(Math.max, x);
    ["u", "d"].forEach((I) => {
      ["l", "r"].forEach((w) => {
        let P = I + w, M = g[P];
        if (M === E) return;
        let D = Object.values(M), R = $ - t.applyWithChunking(Math.min, D);
        w !== "l" && (R = m - t.applyWithChunking(Math.max, D)), R && (g[P] = t.mapValues(M, (V) => V + R));
      });
    });
  }
  function p(g, E) {
    return t.mapValues(g.ul, (x, $) => {
      if (E)
        return g[E.toLowerCase()][$];
      {
        let m = Object.values(g).map((I) => I[$]).sort((I, w) => I - w);
        return (m[1] + m[2]) / 2;
      }
    });
  }
  function h(g) {
    let E = t.buildLayerMatrix(g), x = Object.assign(
      n(g, E),
      i(g, E)
    ), $ = {}, m;
    ["u", "d"].forEach((w) => {
      m = w === "u" ? E : Object.values(E).reverse(), ["l", "r"].forEach((P) => {
        P === "r" && (m = m.map((V) => Object.values(V).reverse()));
        let M = (w === "u" ? g.predecessors : g.successors).bind(g), D = a(g, m, x, M), R = l(
          g,
          m,
          D.root,
          D.align,
          P === "r"
        );
        P === "r" && (R = t.mapValues(R, (V) => -V)), $[w + P] = R;
      });
    });
    let I = u(g, $);
    return d($, I), p($, g.graph().align);
  }
  function y(g, E, x) {
    return ($, m, I) => {
      let w = $.node(m), P = $.node(I), M = 0, D;
      if (M += w.width / 2, Object.hasOwn(w, "labelpos"))
        switch (w.labelpos.toLowerCase()) {
          case "l":
            D = -w.width / 2;
            break;
          case "r":
            D = w.width / 2;
            break;
        }
      if (D && (M += x ? D : -D), D = 0, M += (w.dummy ? E : g) / 2, M += (P.dummy ? E : g) / 2, M += P.width / 2, Object.hasOwn(P, "labelpos"))
        switch (P.labelpos.toLowerCase()) {
          case "l":
            D = P.width / 2;
            break;
          case "r":
            D = -P.width / 2;
            break;
        }
      return D && (M += x ? D : -D), D = 0, M;
    };
  }
  function k(g, E) {
    return g.node(E).width;
  }
  return Ba;
}
var Va, nf;
function EM() {
  if (nf) return Va;
  nf = 1;
  let e = it(), t = $M().positionX;
  Va = n;
  function n(o) {
    o = e.asNonCompoundGraph(o), i(o), Object.entries(t(o)).forEach(([r, s]) => o.node(r).x = s);
  }
  function i(o) {
    let r = e.buildLayerMatrix(o), s = o.graph().ranksep, a = 0;
    r.forEach((l) => {
      const c = l.reduce((u, d) => {
        const p = o.node(d).height;
        return u > p ? u : p;
      }, 0);
      l.forEach((u) => o.node(u).y = a + c / 2), a += c + s;
    });
  }
  return Va;
}
var Fa, of;
function xM() {
  if (of) return Fa;
  of = 1;
  let e = sM(), t = aM(), n = uM(), i = it().normalizeRanks, o = cM(), r = it().removeEmptyRanks, s = dM(), a = fM(), l = pM(), c = _M(), u = EM(), d = it(), p = Mt().Graph;
  Fa = h;
  function h(Q, oe) {
    let ne = oe && oe.debugTiming ? d.time : d.notime;
    ne("layout", () => {
      let ee = ne("  buildLayoutGraph", () => M(Q));
      ne("  runLayout", () => y(ee, ne, oe)), ne("  updateInputGraph", () => k(Q, ee));
    });
  }
  function y(Q, oe, ne) {
    oe("    makeSpaceForEdgeLabels", () => D(Q)), oe("    removeSelfEdges", () => T(Q)), oe("    acyclic", () => e.run(Q)), oe("    nestingGraph.run", () => s.run(Q)), oe("    rank", () => n(d.asNonCompoundGraph(Q))), oe("    injectEdgeLabelProxies", () => R(Q)), oe("    removeEmptyRanks", () => r(Q)), oe("    nestingGraph.cleanup", () => s.cleanup(Q)), oe("    normalizeRanks", () => i(Q)), oe("    assignRankMinMax", () => V(Q)), oe("    removeEdgeLabelProxies", () => O(Q)), oe("    normalize.run", () => t.run(Q)), oe("    parentDummyChains", () => o(Q)), oe("    addBorderSegments", () => a(Q)), oe("    order", () => c(Q, ne)), oe("    insertSelfEdges", () => H(Q)), oe("    adjustCoordinateSystem", () => l.adjust(Q)), oe("    position", () => u(Q)), oe("    positionSelfEdges", () => J(Q)), oe("    removeBorderNodes", () => L(Q)), oe("    normalize.undo", () => t.undo(Q)), oe("    fixupEdgeLabelCoords", () => N(Q)), oe("    undoCoordinateSystem", () => l.undo(Q)), oe("    translateGraph", () => Z(Q)), oe("    assignNodeIntersects", () => _(Q)), oe("    reversePoints", () => S(Q)), oe("    acyclic.undo", () => e.undo(Q));
  }
  function k(Q, oe) {
    Q.nodes().forEach((ne) => {
      let ee = Q.node(ne), K = oe.node(ne);
      ee && (ee.x = K.x, ee.y = K.y, ee.rank = K.rank, oe.children(ne).length && (ee.width = K.width, ee.height = K.height));
    }), Q.edges().forEach((ne) => {
      let ee = Q.edge(ne), K = oe.edge(ne);
      ee.points = K.points, Object.hasOwn(K, "x") && (ee.x = K.x, ee.y = K.y);
    }), Q.graph().width = oe.graph().width, Q.graph().height = oe.graph().height;
  }
  let g = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"], E = { ranksep: 50, edgesep: 20, nodesep: 50, rankdir: "tb" }, x = ["acyclicer", "ranker", "rankdir", "align"], $ = ["width", "height", "rank"], m = { width: 0, height: 0 }, I = ["minlen", "weight", "width", "height", "labeloffset"], w = {
    minlen: 1,
    weight: 1,
    width: 0,
    height: 0,
    labeloffset: 10,
    labelpos: "r"
  }, P = ["labelpos"];
  function M(Q) {
    let oe = new p({ multigraph: !0, compound: !0 }), ne = ce(Q.graph());
    return oe.setGraph(Object.assign(
      {},
      E,
      se(ne, g),
      d.pick(ne, x)
    )), Q.nodes().forEach((ee) => {
      let K = ce(Q.node(ee));
      const F = se(K, $);
      Object.keys(m).forEach((ae) => {
        F[ae] === void 0 && (F[ae] = m[ae]);
      }), oe.setNode(ee, F), oe.setParent(ee, Q.parent(ee));
    }), Q.edges().forEach((ee) => {
      let K = ce(Q.edge(ee));
      oe.setEdge(ee, Object.assign(
        {},
        w,
        se(K, I),
        d.pick(K, P)
      ));
    }), oe;
  }
  function D(Q) {
    let oe = Q.graph();
    oe.ranksep /= 2, Q.edges().forEach((ne) => {
      let ee = Q.edge(ne);
      ee.minlen *= 2, ee.labelpos.toLowerCase() !== "c" && (oe.rankdir === "TB" || oe.rankdir === "BT" ? ee.width += ee.labeloffset : ee.height += ee.labeloffset);
    });
  }
  function R(Q) {
    Q.edges().forEach((oe) => {
      let ne = Q.edge(oe);
      if (ne.width && ne.height) {
        let ee = Q.node(oe.v), F = { rank: (Q.node(oe.w).rank - ee.rank) / 2 + ee.rank, e: oe };
        d.addDummyNode(Q, "edge-proxy", F, "_ep");
      }
    });
  }
  function V(Q) {
    let oe = 0;
    Q.nodes().forEach((ne) => {
      let ee = Q.node(ne);
      ee.borderTop && (ee.minRank = Q.node(ee.borderTop).rank, ee.maxRank = Q.node(ee.borderBottom).rank, oe = Math.max(oe, ee.maxRank));
    }), Q.graph().maxRank = oe;
  }
  function O(Q) {
    Q.nodes().forEach((oe) => {
      let ne = Q.node(oe);
      ne.dummy === "edge-proxy" && (Q.edge(ne.e).labelRank = ne.rank, Q.removeNode(oe));
    });
  }
  function Z(Q) {
    let oe = Number.POSITIVE_INFINITY, ne = 0, ee = Number.POSITIVE_INFINITY, K = 0, F = Q.graph(), ae = F.marginx || 0, ye = F.marginy || 0;
    function Te(be) {
      let xe = be.x, q = be.y, U = be.width, A = be.height;
      oe = Math.min(oe, xe - U / 2), ne = Math.max(ne, xe + U / 2), ee = Math.min(ee, q - A / 2), K = Math.max(K, q + A / 2);
    }
    Q.nodes().forEach((be) => Te(Q.node(be))), Q.edges().forEach((be) => {
      let xe = Q.edge(be);
      Object.hasOwn(xe, "x") && Te(xe);
    }), oe -= ae, ee -= ye, Q.nodes().forEach((be) => {
      let xe = Q.node(be);
      xe.x -= oe, xe.y -= ee;
    }), Q.edges().forEach((be) => {
      let xe = Q.edge(be);
      xe.points.forEach((q) => {
        q.x -= oe, q.y -= ee;
      }), Object.hasOwn(xe, "x") && (xe.x -= oe), Object.hasOwn(xe, "y") && (xe.y -= ee);
    }), F.width = ne - oe + ae, F.height = K - ee + ye;
  }
  function _(Q) {
    Q.edges().forEach((oe) => {
      let ne = Q.edge(oe), ee = Q.node(oe.v), K = Q.node(oe.w), F, ae;
      ne.points ? (F = ne.points[0], ae = ne.points[ne.points.length - 1]) : (ne.points = [], F = K, ae = ee), ne.points.unshift(d.intersectRect(ee, F)), ne.points.push(d.intersectRect(K, ae));
    });
  }
  function N(Q) {
    Q.edges().forEach((oe) => {
      let ne = Q.edge(oe);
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
  function S(Q) {
    Q.edges().forEach((oe) => {
      let ne = Q.edge(oe);
      ne.reversed && ne.points.reverse();
    });
  }
  function L(Q) {
    Q.nodes().forEach((oe) => {
      if (Q.children(oe).length) {
        let ne = Q.node(oe), ee = Q.node(ne.borderTop), K = Q.node(ne.borderBottom), F = Q.node(ne.borderLeft[ne.borderLeft.length - 1]), ae = Q.node(ne.borderRight[ne.borderRight.length - 1]);
        ne.width = Math.abs(ae.x - F.x), ne.height = Math.abs(K.y - ee.y), ne.x = F.x + ne.width / 2, ne.y = ee.y + ne.height / 2;
      }
    }), Q.nodes().forEach((oe) => {
      Q.node(oe).dummy === "border" && Q.removeNode(oe);
    });
  }
  function T(Q) {
    Q.edges().forEach((oe) => {
      if (oe.v === oe.w) {
        var ne = Q.node(oe.v);
        ne.selfEdges || (ne.selfEdges = []), ne.selfEdges.push({ e: oe, label: Q.edge(oe) }), Q.removeEdge(oe);
      }
    });
  }
  function H(Q) {
    var oe = d.buildLayerMatrix(Q);
    oe.forEach((ne) => {
      var ee = 0;
      ne.forEach((K, F) => {
        var ae = Q.node(K);
        ae.order = F + ee, (ae.selfEdges || []).forEach((ye) => {
          d.addDummyNode(Q, "selfedge", {
            width: ye.label.width,
            height: ye.label.height,
            rank: ae.rank,
            order: F + ++ee,
            e: ye.e,
            label: ye.label
          }, "_se");
        }), delete ae.selfEdges;
      });
    });
  }
  function J(Q) {
    Q.nodes().forEach((oe) => {
      var ne = Q.node(oe);
      if (ne.dummy === "selfedge") {
        var ee = Q.node(ne.e.v), K = ee.x + ee.width / 2, F = ee.y, ae = ne.x - K, ye = ee.height / 2;
        Q.setEdge(ne.e, ne.label), Q.removeNode(oe), ne.label.points = [
          { x: K + 2 * ae / 3, y: F - ye },
          { x: K + 5 * ae / 6, y: F - ye },
          { x: K + ae, y: F },
          { x: K + 5 * ae / 6, y: F + ye },
          { x: K + 2 * ae / 3, y: F + ye }
        ], ne.label.x = ne.x, ne.label.y = ne.y;
      }
    });
  }
  function se(Q, oe) {
    return d.mapValues(d.pick(Q, oe), Number);
  }
  function ce(Q) {
    var oe = {};
    return Q && Object.entries(Q).forEach(([ne, ee]) => {
      typeof ne == "string" && (ne = ne.toLowerCase()), oe[ne] = ee;
    }), oe;
  }
  return Fa;
}
var za, rf;
function SM() {
  if (rf) return za;
  rf = 1;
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
var Ha, sf;
function CM() {
  return sf || (sf = 1, Ha = "1.1.8"), Ha;
}
var Ua, af;
function NM() {
  return af || (af = 1, Ua = {
    graphlib: Mt(),
    layout: xM(),
    debug: SM(),
    util: {
      time: it().time,
      notime: it().notime
    },
    version: CM()
  }), Ua;
}
var IM = NM();
const lf = /* @__PURE__ */ WI(IM), qi = 26, uf = 26, MM = 120;
function $v(e) {
  const t = [{ id: "result", label: "Finished" }];
  return (e.child_interface?.error_schema != null || e.error_schema != null) && t.push({ id: "failed", label: "Failed" }), t;
}
function ls(e) {
  if (!ip(e.kind)) return !1;
  const n = (e.config || {}).flow_ref;
  if (!n || typeof n != "object" || Array.isArray(n)) return !1;
  const i = n;
  return i.kind === "flow" && typeof i.id == "string" && i.id.length > 0 && typeof i.version == "number" && Number.isInteger(i.version) && i.version > 0;
}
function zt(e) {
  return ls(e) ? $v(e).filter((t) => t.id !== Ut.id) : Gr(e.kind, e.ref).filter((t) => t.id !== Ut.id);
}
function TM(e) {
  return (ls(e) ? void 0 : Uo(e.kind, e.ref).continuation) || zt(e)[0]?.id || void 0;
}
function ku(e) {
  return ls(e) ? $v(e).some((t) => t.id === Ut.id) : Gr(e.kind, e.ref).some((t) => t.id === Ut.id);
}
function Gt(e) {
  const t = zt(e);
  return Oh(t, ku(e));
}
function Ev(e) {
  return !!e && Number.isFinite(e.x) && Number.isFinite(e.y);
}
function _l(e, t, n, i) {
  const o = e.positions[t];
  return Ev(o) ? o : i[t] ? i[t] : { x: 60 + n % 4 * 280, y: 60 + Math.floor(n / 4) * 170 };
}
function rn(e, t = "TB") {
  const i = Object.keys(e.nodes).some((r) => !Ev(e.positions[r])) ? Sv(e, t) : {}, o = {};
  return Object.values(e.nodes).forEach((r, s) => {
    o[r.id] = _l(e, r.id, s, i);
  }), o;
}
function OM(e) {
  const t = {};
  for (const n of Object.values(e.edges)) (t[n.source_id] ||= []).push(n);
  return t;
}
function AM(e, t, n) {
  let i = 1 / 0, o = 1 / 0, r = -1 / 0, s = -1 / 0;
  for (const a of t) {
    const l = n[a];
    if (!l) continue;
    i = Math.min(i, l.x), o = Math.min(o, l.y);
    const c = Gt(e.nodes[a]);
    r = Math.max(r, l.x + c.width), s = Math.max(s, l.y + c.height);
  }
  return Number.isFinite(i) || (i = 0, o = 0, r = ii, s = yi), {
    x: i - qi,
    y: o - qi - uf,
    width: r - i + qi * 2,
    height: s - o + qi * 2 + uf
  };
}
function us(e, t, n) {
  const i = n || OM(e), o = {}, r = [], s = Object.values(e.nodes).filter((a) => Ho(a.kind) || a.kind === "cycle").map((a) => a.id).sort();
  for (const a of s) {
    const l = [], c = /* @__PURE__ */ new Set(), u = (i[a] || []).filter((d) => d.source_port === "body").map((d) => d.target_id);
    for (; u.length; ) {
      const d = u.pop();
      if (!(d === a || c.has(d) || !e.nodes[d]) && (c.add(d), !o[d])) {
        o[d] = a, l.push(d);
        for (const p of i[d] || []) u.push(p.target_id);
      }
    }
    l.length && r.push({ id: a, kind: e.nodes[a].kind, members: l, box: AM(e, l, t) });
  }
  return { containers: r, parentOf: o };
}
function RM(e, t, n, i, o, r = MM) {
  let s = 1 / 0, a = 1 / 0, l = -1 / 0, c = -1 / 0;
  const u = i[t], d = (h, y, k) => {
    const g = Gt(e.nodes[h]);
    s = Math.min(s, y), a = Math.min(a, k), l = Math.max(l, y + g.width), c = Math.max(c, k + g.height);
  };
  u && d(t, u.x, u.y);
  for (const h of n) {
    if (h === o) continue;
    const y = i[h];
    y && d(h, y.x, y.y);
  }
  Number.isFinite(s) || (s = 0, a = 0, l = ii, c = yi);
  const p = o && e.nodes[o] ? Gt(e.nodes[o]) : null;
  return {
    x: s - r,
    y: a - r,
    width: Math.max(l - s + r * 2, p?.width || 0),
    height: Math.max(c - a + r * 2, p?.height || 0)
  };
}
function DM(e, t, n, i = { width: ii, height: yi }) {
  const o = Math.max(n.x, n.x + n.width - i.width), r = Math.max(n.y, n.y + n.height - i.height);
  return {
    x: Math.min(Math.max(e, n.x), o),
    y: Math.min(Math.max(t, n.y), r)
  };
}
function xv(e, t, n, i) {
  const { containers: o } = us(e, n, i);
  let r = null;
  for (const s of o) {
    const a = s.box;
    t.x < a.x || t.x > a.x + a.width || t.y < a.y || t.y > a.y + a.height || (!r || a.width * a.height < r.box.width * r.box.height) && (r = s);
  }
  return r?.id ?? null;
}
function PM(e, t) {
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
function Sv(e, t, n) {
  const i = Object.keys(e.nodes);
  if (!i.length) return {};
  const o = {}, r = PM(e, i).map((h) => {
    const y = new Set(h), k = new lf.graphlib.Graph();
    k.setGraph({ rankdir: t, nodesep: 48, ranksep: 84, marginx: 0, marginy: 0 }), k.setDefaultEdgeLabel(() => ({}));
    for (const w of h) k.setNode(w, Gt(e.nodes[w]));
    const g = /* @__PURE__ */ new Set();
    for (const w of Object.values(e.edges)) {
      if (!y.has(w.source_id) || !y.has(w.target_id)) continue;
      const P = `${w.source_id}->${w.target_id}`;
      g.has(P) || (g.add(P), k.setEdge(w.source_id, w.target_id));
    }
    lf.layout(k);
    let E = 1 / 0, x = 1 / 0, $ = -1 / 0, m = -1 / 0;
    const I = {};
    for (const w of h) {
      const P = k.node(w);
      if (!P) continue;
      const M = P.x - P.width / 2, D = P.y - P.height / 2;
      I[w] = { x: M, y: D }, E = Math.min(E, M), x = Math.min(x, D), $ = Math.max($, M + P.width), m = Math.max(m, D + P.height);
    }
    for (const w of Object.values(I))
      w.x -= E, w.y -= x;
    return { ids: h, local: I, width: $ - E, height: m - x };
  }), s = Math.max(0.01, n?.minZoom || 1), a = Math.max(Mr, (n?.width || 1200) / s - 80), l = Math.max(yi, (n?.height || 800) / s - 80), c = a <= Mr + 8 ? 6 : Math.max(12, Math.min(48, Math.floor(Math.min(a, l) * 0.04)));
  let u = 40, d = 40, p = 0;
  for (const h of r)
    if (t === "TB") {
      u > 40 && u + h.width > 40 + a && (u = 40, d += p + c, p = 0);
      for (const y of h.ids) o[y] = { x: Math.round(u + h.local[y].x), y: Math.round(d + h.local[y].y) };
      u += h.width + c, p = Math.max(p, h.height);
    } else {
      d > 40 && d + h.height > 40 + l && (d = 40, u += p + c, p = 0);
      for (const y of h.ids) o[y] = { x: Math.round(u + h.local[y].x), y: Math.round(d + h.local[y].y) };
      d += h.height + c, p = Math.max(p, h.width);
    }
  return o;
}
const LM = 248, BM = 128, VM = 420, FM = 280;
function zM(e) {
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
function HM(e, t) {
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
function Cv(e, t, n = "TB", i, o = !1, r = {}) {
  const s = [], a = Object.values(e.nodes), l = rn(e, n), c = {};
  for (const w of Object.values(e.edges)) (c[w.source_id] ||= []).push(w);
  const u = Object.values(e.notes);
  u.forEach((w, P) => {
    if (w.kind !== "frame") return;
    const M = _l(e, w.id, P, {}), D = M.width || w.width || VM, R = M.height || w.height || FM;
    s.push({
      id: w.id,
      type: "wfFrame",
      ariaLabel: `Frame: ${w.text || "Untitled frame"}`,
      focusable: !0,
      position: { x: M.x, y: M.y },
      data: { text: w.text, kind: "frame", width: D, height: R, color: w.color },
      zIndex: 0,
      style: { width: `${D}px`, height: `${R}px` }
    });
  });
  const { containers: d } = us(e, l, c);
  for (const w of d) {
    const P = e.nodes[w.id];
    s.push({
      id: `__box_${w.id}`,
      type: "wfContainer",
      position: { x: w.box.x, y: w.box.y },
      class: "wf-container-node",
      data: {
        kind: w.kind,
        label: tt(P.title, P.ref),
        icon: Uo(w.kind).icon
      },
      zIndex: 0,
      selectable: !1,
      draggable: !1,
      focusable: !1,
      style: {
        width: `${w.box.width}px`,
        height: `${w.box.height}px`,
        pointerEvents: "none"
      }
    });
  }
  u.forEach((w, P) => {
    if (w.kind === "frame") return;
    const M = _l(e, w.id, P, {}), D = M.width || w.width || LM, R = M.height || w.height || BM;
    s.push({
      id: w.id,
      type: "wfNote",
      ariaLabel: `Note: ${w.text || "Empty note"}`,
      focusable: !0,
      position: { x: M.x, y: M.y },
      data: { text: w.text, kind: "note", width: D, height: R, color: w.color },
      zIndex: 0,
      style: { width: `${D}px`, height: `${R}px` }
    });
  });
  let p = 0;
  for (const w of a) {
    if (w.kind === "error") continue;
    const P = l[w.id];
    if (!P) continue;
    const M = Gt(w);
    p = Math.max(p, P.x + M.width);
  }
  const h = {};
  a.forEach((w) => {
    const P = Uo(w.kind, w.ref), M = l[w.id], D = pi(w.kind) ? w.kind : void 0, R = !!D || w.pinned === !0 || !!w.boundary, V = ls(w), O = zt(w), Z = ku(w), _ = c[w.id] || [], N = _.map((ce) => ce.source_port || ""), S = Z && _.some((ce) => Pt(ce.source_port)), L = tt(w.title, w.ref), T = t?.node[w.id] || "idle", H = t?.durationMs?.[w.id], J = H != null ? Hl(H) : void 0, se = jC(w, V);
    h[w.id] = UM(O, D, Z, n), s.push({
      id: w.id,
      type: "wfNode",
      ariaLabel: `${P.label} step: ${L}${T === "idle" ? "" : `, status ${T}`}`,
      focusable: !0,
      position: { x: M.x, y: M.y },
      zIndex: 1,
      data: {
        id: w.id,
        kind: w.kind,
        kindLabel: P.label,
        title: L,
        ref: w.ref_label || w.ref || "",
        icon: w.icon || P.icon,
        hueVar: P.hueVar,
        runStatus: T,
        runDurationLabel: J,
        outPorts: O,
        failedPort: Z,
        failedWired: S,
        wiredPorts: N,
        pinned: R,
        pinnedOutput: r.pinnedOutputIds?.has(w.id) === !0,
        boundaryRole: D,
        direction: n,
        awaitingLabel: "Waiting for review",
        awaitingIcon: "tabler:hourglass",
        answerRoute: T === "awaiting" ? t?.answerRoute?.[w.id] : void 0,
        sub: V ? se : void 0,
        summary: se,
        issue: i?.get(w.id)
      }
    });
  });
  const y = new Set(a.map((w) => w.id)), k = Object.values(e.edges).filter(
    (w) => y.has(w.source_id) && y.has(w.target_id)
  ), g = /* @__PURE__ */ new Map();
  for (const w of k) {
    const P = g.get(w.target_id) || [];
    P.push(w), g.set(w.target_id, P);
  }
  let E = 0;
  const x = /* @__PURE__ */ new Map();
  for (const w of k) {
    if (n !== "TB") continue;
    const P = l[w.source_id], M = l[w.target_id], D = e.nodes[w.target_id];
    if (!P || !M || !D || D.kind === "error") continue;
    if (Or(w.source_port, D.kind) === "false" && D.kind === "finish" && M.y - P.y > 150 && Math.abs(P.x - M.x) < 160) {
      const V = E++;
      x.set(w.id, {
        laneX: p + 26 + V * 24,
        landOffset: 18 + V * 8
      });
    }
  }
  const $ = /* @__PURE__ */ new Map();
  for (const [w, P] of g) {
    const M = e.nodes[w];
    if (n !== "TB" || !M || M.kind !== "finish" || P.length < 2) continue;
    const D = [...P].sort((O, Z) => {
      const _ = x.has(O.id) ? 1 : 0, N = x.has(Z.id) ? 1 : 0;
      return _ !== N ? _ - N : (l[O.source_id]?.y || 0) - (l[Z.source_id]?.y || 0);
    }), R = Math.min(34, Math.floor(140 / Math.max(1, D.length - 1))), V = -Math.round((D.length - 1) * R / 2);
    D.forEach((O, Z) => {
      $.set(O.id, V + Z * R);
    });
  }
  const m = p + 28 + E * 24, I = [];
  for (const w of k) {
    const P = e.nodes[w.source_id], M = e.nodes[w.target_id], D = Vl(e, w), R = Yr(M), V = Fl(M, R), O = !w.transform && UI(D, R) === "needs-mapping", Z = qI(w, R, D), _ = tt(P.title, P.ref), N = tt(M.title, M.ref), S = Pt(w.source_port) ? "Failed" : zt(P).find((ae) => ae.id === (w.source_port || ""))?.label, L = `Connection from ${_}${S ? `, ${S} output` : ""} to ${N}`, T = Or(w.source_port, M.kind), H = x.get(w.id), J = `${w.source_id}:${w.source_port || ""}`, se = r.focusPortKey || null, ce = r.focusNodeId || (se ? se.split(":")[0] : null), Q = !!se && se === J, oe = !!ce && (w.source_id === ce || w.target_id === ce), ne = t?.edge[w.id], K = !!t && ne !== "done" && ne !== "active" || !!se && !Q || !se && !!ce && !oe, F = Q || !se && oe;
    I.push(qM(
      w,
      t,
      !o && O,
      o ? [] : Z.unmappedRequired,
      n,
      {
        sources: h[w.source_id]?.sources,
        targets: h[w.target_id]?.targets
      },
      !o && V,
      L,
      {
        tone: T,
        targetKind: M.kind,
        busX: T === "err" ? m : void 0,
        bypassLaneX: H?.laneX,
        bypassLandOffset: H?.landOffset,
        targetOffset: $.get(w.id),
        runPill: HM(w, t),
        dimmed: K,
        highlighted: F
      }
    ));
  }
  return { flowNodes: s, flowEdges: I };
}
function UM(e, t, n = !1, i = "TB") {
  const o = t === "start" ? [] : i === "LR" || t === "error" ? ["in-left"] : ["in-top"], r = e.length > 1 || (e[0]?.id ?? "") !== "", s = t !== "finish" && t !== "error", a = s ? r ? e.map((l) => l.id) : [i === "LR" ? "out-right" : "out-bottom"] : [];
  return s && n && a.push(Ut.id), { sources: a, targets: o };
}
function cf(e, t, n) {
  const i = e || n;
  return !t || t.includes(i) ? i : t.includes(n) ? n : t[0] ?? n;
}
function qM(e, t, n = !1, i = [], o = "TB", r, s = !1, a, l = {}) {
  const c = t?.edge[e.id] === "active", u = t?.edge[e.id] === "done", d = l.tone || Or(e.source_port, l.targetKind), p = ["wf-edge", `wf-edge--tone-${d}`];
  c ? p.push("wf-edge--active") : u ? p.push("wf-edge--done") : n && p.push("wf-edge--needs-map"), i.length && p.push("wf-edge--unmapped-required"), s && p.push("wf-edge--contract-unavailable"), l.dimmed && p.push("wf-edge--dim"), l.highlighted && p.push("wf-edge--highlight");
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
    class: p.join(" "),
    style: { strokeWidth: l.highlighted ? 2.6 : c ? 2.4 : 1.9 },
    markerEnd: {
      type: Sr.ArrowClosed,
      width: 14,
      height: 12,
      color: zM(d)
    },
    labelBgPadding: [5, 3],
    labelBgBorderRadius: 4
  };
  return y.sourceHandle = cf(
    e.source_port,
    r?.sources,
    o === "LR" ? "out-right" : "out-bottom"
  ), y.targetHandle = cf(
    e.target_port,
    r?.targets,
    h
  ), y;
}
function Lr(e) {
  return e.toLowerCase().replace(/[^a-z0-9]+/g, "");
}
function WM(e) {
  const t = e.match === "exact" ? "the names match" : `“${e.sourceName}” is the same field name`, n = e.typed ? "the types are compatible" : "the upstream type isn’t declared, so type wasn’t checked";
  return `${e.title} ← ${e.expr} · ${t} and ${n}.`;
}
function jM(e, t) {
  return ov(e, t).map((i) => ({ name: i.name, expr: i.expr, type: i.type || "any" }));
}
function df(e, t) {
  const n = Lr(e.key), i = e.type || "any";
  return t.filter((o) => Lr(o.name) === n && gu(o.type, i));
}
function GM(e, t) {
  const n = Lr(e.key);
  return t.some((o) => Lr(o.name) === n) ? "type" : "none";
}
function YM(e, t) {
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
    why: WM({ title: e.title || e.key, expr: t.expr, sourceName: t.name, match: n, typed: i })
  };
}
function XM(e, t, n = "output") {
  const i = wi(t);
  if (!i.length || !vo(t))
    return { status: "skip", fields: [], transform: "", unresolved: [] };
  const o = jM(e, n), r = [], s = [];
  for (const l of i) {
    const c = df(l, o);
    if (c.length === 1) {
      s.push(YM(l, c[0]));
      continue;
    }
    if (l.required) {
      const u = c.length > 1 ? "multiple" : GM(l, o);
      r.push({
        key: l.key,
        title: l.title || l.key,
        reason: u,
        candidates: (c.length > 1 ? c : df(l, o)).map((d) => d.expr)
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
function KM(e, t) {
  const n = e.nodes[t];
  return n ? Gr(n.kind, n.ref).some((o) => o.id === "failed") : !1;
}
function ZM(e, t, n, i = gt) {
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
    return !n.available || !r || !KM(e, r.id) ? null : {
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
function JM(e, t, n) {
  const i = t.source, o = t.target;
  if (!i || !o) return null;
  const r = rn(e, n), { parentOf: s } = us(e, r), a = t.sourceHandle === "body" ? i : s[i];
  if (!a || s[o] === a || xv(e, r[o], r) === a) return null;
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
  if (!gv(a, Object.values(e.edges))) return null;
  const l = gt(), c = [Go({
    id: l,
    source_id: t.source,
    target_id: t.target,
    source_port: r,
    target_port: s
  })], u = JM(e, t, n);
  u && c.push(_t(t.target, u.x, u.y));
  const d = e.nodes[t.source], p = e.nodes[t.target], h = Vl(e, { source_id: t.source, source_port: t.sourceHandle || void 0 });
  let y = Yr(p);
  const k = Tw(h, p);
  k && p && (c.push(kp(p.id, { config: { ...p.config || {}, output_schema: k } })), y = k);
  const g = XM(h, y, "output"), E = d ? Gr(d.kind, d.ref) : [], x = !!d && E.some((m) => m.id === "failed");
  let $ = k ? "adopt-finish" : Fl(p, y) ? "contract-unavailable" : "plain";
  return !k && $ !== "contract-unavailable" && g.status === "auto" ? (c.push(yr(l, { transform: g.transform })), $ = "auto") : !k && $ !== "contract-unavailable" && g.status === "ambiguous" && ($ = "ambiguous"), { edgeId: l, cmds: c, action: $, result: g, sourceId: t.source, targetId: t.target, sourceSchema: h, targetSchema: y, sourceFailureAvailable: x };
}
function QM(e, t, n, i, o) {
  const r = e.edges[t];
  if (!r) return null;
  const s = { ...e }, a = [...i, Yo(t)];
  Ar(s, a);
  const l = s.nodes[n];
  if (!l || pi(l.kind)) return null;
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
    sourceHandle: TM(l) ?? null,
    target: r.target_id,
    targetHandle: r.target_port ?? null
  }, o);
  return u ? [...a, ...c.cmds, ...u.cmds] : null;
}
function eT(e, t, n, i) {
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
    cmds: [Yo(t), ...d.cmds]
  } : null;
}
function tT(e) {
  const { engine: t, apply: n, select: i, layoutDir: o, viewingRun: r } = e, s = G(null), a = G(""), l = G(null), c = G(null), u = Dl(/* @__PURE__ */ new Map()), d = G(0);
  function p() {
    d.value++;
  }
  function h() {
    return { stroke: s.value === "error" ? "var(--wf-danger)" : s.value === "warn" ? "var(--wf-amber)" : s.value === "ok" ? "var(--p-success-500)" : "var(--wf-line-strong)", strokeWidth: 2, strokeDasharray: "4 3" };
  }
  function y(_) {
    if (!gv(_, Object.values(t.doc.edges)))
      return s.value = "error", a.value = _.source && _.source === _.target ? "A step can’t connect to itself." : "These steps are already connected.", "error";
    const N = t.doc.nodes[_.target || ""], S = Vl(t.doc, { source_id: _.source || "", source_port: _.sourceHandle || void 0 }), L = Yr(N);
    if (Fl(N, L))
      return s.value = "warn", a.value = "Input fields are still loading — connect to keep the route visible.", "warn";
    const T = wu(S, L);
    return T.status === "error" ? (s.value = "warn", a.value = "Needs a mapping — connect, then describe what flows here.", "warn") : (s.value = T.status, a.value = "", T.status);
  }
  function k(_) {
    return "id" in _ ? !0 : r.value ? !1 : y(_) !== "error";
  }
  function g() {
    s.value = null, a.value = "", l.value = null;
  }
  function E(_) {
    u.clear(), c.value = null, n(_.cmds), _.action === "auto" ? (u.set(_.edgeId, { id: _.edgeId, sourceId: _.sourceId, targetId: _.targetId, result: _.result }), c.value = null, p()) : _.action === "ambiguous" ? (c.value = {
      id: _.edgeId,
      sourceId: _.sourceId,
      targetId: _.targetId,
      sourceSchema: _.sourceSchema,
      targetSchema: _.targetSchema,
      sourceRoot: "output",
      sourceFailureAvailable: _.sourceFailureAvailable,
      unresolved: _.result.unresolved
    }, p()) : (_.action === "plain" || _.action === "contract-unavailable") && i("edge", _.edgeId);
  }
  function x(_) {
    if (g(), r.value) return;
    const N = Br(t.doc, _, o.value);
    N && E(N);
  }
  function $(_) {
    if (g(), r.value || !_?.edge?.id || !_?.connection) return;
    const N = eT(t.doc, String(_.edge.id), _.connection, o.value);
    N && E(N);
  }
  function m() {
    c.value = null, p();
  }
  function I() {
    const _ = !!c.value || u.size > 0;
    c.value = null, u.clear(), _ && p();
  }
  function w(_) {
    const N = c.value;
    if (!N) return;
    const S = ZM(t.doc, N, _);
    S && (S.commands.length && n(S.commands, S.refit), S.select && i(S.select.kind, S.select.id), c.value = null, p());
  }
  function P() {
    const _ = c.value;
    _ && (i("edge", _.id), c.value = null, p());
  }
  function M(_) {
    u.delete(_) && p();
  }
  function D(_) {
    i("edge", _), u.delete(_) && p();
  }
  function R(_) {
    for (const N of [...u.keys()])
      _.has(N) || u.delete(N);
    c.value && !_.has(c.value.id) && (c.value = null);
  }
  function V(_) {
    for (const N of _) {
      const S = String(N.id), L = c.value?.id === S ? "wf-edge--pending" : u.has(S) ? "wf-edge--auto" : "";
      if (!L) continue;
      const T = typeof N.class == "string" ? N.class : "";
      N.class = T ? `${T} ${L}` : L;
    }
  }
  function O() {
    g();
  }
  function Z(_) {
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
    onCanvasMouseMove: Z,
    // intent-edge
    pendingEdge: c,
    autoMapped: u,
    intentRev: d,
    dismissPending: m,
    clearIntentOverlays: I,
    acceptPending: w,
    openPendingMapper: P,
    dismissAutoMapped: M,
    openAutoMapped: D,
    pruneIntent: R,
    decorateEdges: V
  };
}
const _u = 28, Nv = 8;
function nT(e, t = _u, n = Nv) {
  const i = (e % n + n) % n;
  return { dx: i * t, dy: i * t };
}
const Iv = 64;
function oT(e, t, n = Iv) {
  return Math.abs(e.x - t.x) < n && Math.abs(e.y - t.y) < n;
}
function iT(e, t, n = _u, i = Iv, o = 40) {
  let r = { x: e.x, y: e.y }, s = 0;
  for (; s < o && t.some((a) => oT(r, a, i)); )
    r = { x: r.x + n, y: r.y + n }, s++;
  return r;
}
function rT(e, t, n = 20) {
  return e.x < t.x + t.width + n && e.x + e.width + n > t.x && e.y < t.y + t.height + n && e.y + e.height + n > t.y;
}
function sT(e, t, n, i = _u, o = 20, r = 24) {
  const s = (a) => !n.some((l) => rT({ ...a, ...t }, l, o));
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
function aT(e) {
  return (e instanceof Element ? e.closest(".vue-flow__edge") : null)?.getAttribute("data-id") || null;
}
function lT(e) {
  const { engine: t, layoutDir: n, apply: i, select: o, catalog: r, getViewport: s, screenToFlowCoordinate: a } = e, l = G(null);
  function c() {
    try {
      const m = s(), I = l.value?.getBoundingClientRect(), w = I ? I.width / 2 : 400, P = I ? I.height / 2 : 260;
      return { x: Math.round((w - m.x) / m.zoom), y: Math.round((P - m.y) / m.zoom) };
    } catch {
      return { x: 200, y: 160 };
    }
  }
  const u = G(0);
  function d() {
    return Object.values(rn(t.doc, n.value));
  }
  function p(m = rn(t.doc, n.value)) {
    return Object.entries(m).flatMap(([I, w]) => {
      const P = t.doc.nodes[I];
      if (!P) return [];
      const M = Gt(P);
      return [{ x: w.x, y: w.y, width: M.width, height: M.height }];
    });
  }
  function h() {
    const m = c(), { dx: I, dy: w } = nT(u.value);
    return u.value = (u.value + 1) % Nv, iT({ x: m.x + I, y: m.y + w }, d());
  }
  function y(m, I, w = {}) {
    const P = I ? (u.value = 0, I) : h(), M = gt(), D = [
      jo({
        id: M,
        kind: m.kind,
        title: m.title,
        ref: m.ref
      }),
      _t(M, P.x, P.y)
    ], V = (w.edge ? QM(t.doc, w.edge, M, D, n.value) : null) ?? (w.bodyParent ? [...D, Go({ id: gt(), source_id: w.bodyParent, target_id: M, source_port: "body" })] : D);
    return i(V), o("node", M), M;
  }
  function k(m) {
    const I = m ? (u.value = 0, m) : h(), w = gt();
    i([Qa({ id: w, text: "" }), _t(w, I.x, I.y)]), o("note", w);
  }
  function g(m) {
    const I = m ? (u.value = 0, m) : h(), w = gt();
    i([
      Qa({ id: w, text: "Frame", kind: "frame", color: "slate" }),
      _t(w, I.x, I.y, 420, 280)
    ]), o("note", w);
  }
  sn(Kh, (m, I, w, P, M) => {
    t.recordLayoutEcho(m, I, w), i([_t(m, I, w, P, M)]);
  });
  function x(m) {
    m.preventDefault();
    const I = m.dataTransfer?.getData("application/wf-item");
    if (!I) return;
    let w = { x: 200, y: 160 };
    try {
      w = a({ x: m.clientX, y: m.clientY });
    } catch {
    }
    if (I === "note:new") {
      k(w);
      return;
    }
    if (I === "frame:new") {
      g(w);
      return;
    }
    const P = r.value.find((O) => O.paletteId === I);
    if (!P) return;
    const M = rn(t.doc, n.value), D = xv(t.doc, w, M), R = Gt({ kind: P.kind, title: P.title }), V = D ? w : sT(w, R, p(M));
    y(P, V, { edge: aT(m.target) ?? void 0, bodyParent: D || void 0 });
  }
  function $(m) {
    m.preventDefault(), m.dataTransfer && (m.dataTransfer.dropEffect = "copy");
  }
  return { canvasEl: l, placeItem: y, placeNote: k, placeFrame: g, onDrop: x, onDragOver: $ };
}
const uT = /* @__PURE__ */ new Set(["INPUT", "TEXTAREA", "SELECT"]);
function Mv(e) {
  const t = e;
  if (!t) return !1;
  if (t.isContentEditable) return !0;
  const n = t.tagName;
  return typeof n == "string" && uT.has(n.toUpperCase());
}
function cT(e) {
  const t = !!(e.ctrlKey || e.metaKey);
  return t && (e.key === "k" || e.key === "K") ? "palette" : Mv(e.target) ? null : t && (e.key === "z" || e.key === "Z") ? e.shiftKey ? "redo" : "undo" : t && (e.key === "y" || e.key === "Y") ? "redo" : t && !e.shiftKey && (e.key === "c" || e.key === "C") ? "copy" : t && !e.shiftKey && (e.key === "v" || e.key === "V") ? "paste" : t && !e.shiftKey && (e.key === "d" || e.key === "D") ? "duplicate" : t && !e.shiftKey && (e.key === "a" || e.key === "A") ? "select-all" : t && e.key === "Enter" ? "run" : e.shiftKey && !t && (e.key === "1" || e.key === "!") ? "fit" : e.shiftKey && !t && (e.key === "2" || e.key === "@") ? "zoom-selection" : e.key === "Delete" || e.key === "Backspace" ? "delete" : e.key === "Escape" ? "escape" : null;
}
const dT = [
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
  '[contenteditable="true"]',
  '[tabindex]:not([tabindex="-1"]):not(.wf-canvas-root)'
].join(", ");
function fT(e, t) {
  if (!e || typeof e != "object") return !1;
  let n = "nodeType" in e && e.nodeType === 3 ? e.parentElement : e;
  for (; n; ) {
    if (n === t) return !1;
    if (typeof n.matches == "function" && n.matches(dT)) return !0;
    n = n.parentElement;
  }
  return !1;
}
function pT(e) {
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
    selectAll: p,
    runWorkflow: h
  } = e, y = G(null), k = G(!1);
  function g(w) {
    w.preventDefault(), w.stopPropagation();
  }
  function E(w) {
    return w.composedPath().some((P) => {
      const M = P;
      return typeof M.getAttribute == "function" && M.getAttribute("role") === "dialog";
    });
  }
  function x() {
    Ue(() => {
      y.value?.querySelector(".wf-palette-search input")?.focus();
    });
  }
  function $(w) {
    if (E(w)) return;
    if (Mv(w.target)) {
      w.key === "Escape" && (w.target.blur?.(), g(w));
      return;
    }
    if ((w.key === " " || w.code === "Space") && !w.ctrlKey && !w.metaKey && !w.altKey && !fT(w.target, y.value)) {
      k.value = !0, g(w);
      return;
    }
    const P = cT({ key: w.key, ctrlKey: w.ctrlKey, metaKey: w.metaKey, shiftKey: w.shiftKey, target: w.target });
    P === "delete" ? (g(w), t()) : P === "undo" ? (g(w), n("undo")) : P === "redo" ? (g(w), n("redo")) : P === "palette" ? (g(w), i.value = !0, x()) : P === "copy" ? c && (g(w), c()) : P === "paste" ? u && (g(w), u()) : P === "duplicate" ? d && (g(w), d()) : P === "select-all" ? p && (g(w), p()) : P === "run" ? h && (g(w), h()) : P === "fit" ? a && (g(w), a()) : P === "zoom-selection" ? l && o.value && (g(w), l()) : P === "escape" && (s?.() ? g(w) : o.value && (g(w), r()));
  }
  function m(w) {
    (w.key === " " || w.code === "Space") && (k.value = !1);
  }
  function I() {
    k.value = !1;
  }
  return je(() => {
    window.addEventListener("keyup", m), window.addEventListener("blur", I);
  }), rt(() => {
    window.removeEventListener("keyup", m), window.removeEventListener("blur", I);
  }), { rootEl: y, spacePanning: k, onKeyDown: $, onKeyUp: m, focusPaletteSearch: x };
}
function hT(e) {
  const { engine: t, workflowId: n, rev: i, runState: o, viewingRun: r, viewingNodeHeaders: s, rebuild: a, clearSelection: l, error: c, panelOpen: u, historyOpen: d } = e, p = G(null), h = G(null);
  let y = !1;
  function k() {
    p.value = null, r.value = null, s.value = [], o.value = lp(), l(), a();
  }
  async function g() {
    const F = p.value;
    if (!(!F || y)) {
      y = !0;
      try {
        const { run: ae, nodes: ye, errorRouted: Te } = await Qi(n, F);
        if (p.value !== F) return;
        h.value = ae;
        const be = Hw(ae.status);
        o.value = Rs(t.doc, ye, ae.status, Te), a(), !be && ae.status !== "completed" && (c.value = ae.error || `Run ${ae.status}.`);
      } catch (ae) {
        c.value = We(ae, "Couldn’t refresh this run.");
      } finally {
        y = !1;
      }
    }
  }
  const E = [];
  try {
    const F = pr(`kickside.thread.${n}`, (ye) => {
      Fw(ye, n) && g();
    });
    typeof F == "function" && E.push(F);
    const ae = pr("@visibility", (ye) => {
      ye === !0 && g();
    });
    typeof ae == "function" && E.push(ae);
  } catch {
  }
  const x = G(!1), $ = G([]), m = G(!1), I = G("");
  async function w() {
    m.value = !0, I.value = "";
    try {
      const F = await Za(n, 20);
      $.value = F, F.length && !h.value && (h.value = F[0]);
    } catch (F) {
      I.value = We(F, "Couldn’t load runs.");
    } finally {
      m.value = !1;
    }
  }
  async function P() {
    if (!h.value)
      try {
        const F = await Za(n, 1);
        F.length && !h.value && (h.value = F[0]);
      } catch {
      }
  }
  function M() {
    x.value = !x.value, x.value && (R.value = !1, d.value = !1, w());
  }
  async function D(F) {
    x.value = !1, k(), r.value = F, u.value = !0;
    try {
      const { run: ae, nodes: ye, errorRouted: Te } = await Qi(n, F.run_id);
      if (r.value?.run_id !== F.run_id) return;
      r.value = ae, h.value = ae, s.value = ye, o.value = Rs(t.doc, ye, ae.status, Te), a();
    } catch (ae) {
      c.value = We(ae, "Couldn’t load this run.");
    }
  }
  const R = G(!1), V = G(!1), O = G({}), Z = G(0), _ = G(""), N = G(!0), S = W(() => {
    i.value;
    const F = zw(t.doc);
    return F && t.doc.nodes[F] || null;
  }), L = W(() => {
    const F = S.value;
    return F ? (F.config || {}).input_schema ?? F.input_schema : void 0;
  });
  function T(F) {
    if (!F || typeof F != "object") return !1;
    const ae = F.properties;
    return !!ae && typeof ae == "object" && Object.keys(ae).length > 0;
  }
  const H = W(() => T(L.value)), J = W(() => !V.value && N.value);
  function se(F) {
    r.value && k(), x.value = !1, d.value = !1, c.value = "", _.value = "", O.value = F, N.value = !0, Z.value++, R.value = !0;
  }
  function ce() {
    if (o.value.active) {
      k();
      return;
    }
    se({});
  }
  function Q() {
    R.value = !1;
  }
  async function oe(F) {
    let ae = {};
    try {
      const ye = await Qi(n, F.run_id);
      ye.input && (ae = ye.input);
    } catch {
    }
    se(ae);
  }
  function ne(F) {
    O.value = F || {};
  }
  function ee(F) {
    N.value = F;
  }
  async function K() {
    const F = {};
    F.input = O.value || {}, _.value = "", V.value = !0;
    try {
      p.value = await Xw(n, F), o.value = Rs(t.doc, [], "running"), R.value = !1, a(), await g();
    } catch (ae) {
      _.value = We(ae, "Couldn’t start the run.");
    } finally {
      V.value = !1;
    }
  }
  return rt(() => {
    for (const F of E) F();
  }), {
    runId: p,
    latestRun: h,
    runsOpen: x,
    runRows: $,
    runsLoading: m,
    runsError: I,
    simOpen: R,
    simBusy: V,
    simInput: O,
    simInputKey: Z,
    simError: _,
    simInputValid: N,
    startInputSchema: L,
    startHasFields: H,
    canRunSimulate: J,
    stopRun: k,
    loadRuns: w,
    seedLatestRun: P,
    toggleRuns: M,
    viewRun: D,
    openSim: ce,
    closeSim: Q,
    rerunSameInput: oe,
    onSimInput: ne,
    onSimValid: ee,
    runSimulate: K
  };
}
function ff(e, t, n = /* @__PURE__ */ new Set()) {
  const i = rn(e, t), o = [];
  for (const [r, s] of Object.entries(i)) {
    if (n.has(r)) continue;
    const a = e.nodes[r];
    if (!a) continue;
    const l = Gt(a);
    o.push({
      id: r,
      cx: s.x + l.width / 2,
      cy: s.y + l.height / 2
    });
  }
  return o;
}
function vT(e, t, n, i, o, r = 10) {
  const s = t.x + n.width / 2, a = t.y + n.height / 2;
  let l = null, c = null;
  for (let u = 0; u < o.length; u++) {
    const d = o[u];
    if (d.id !== e && (l === null && Math.abs(s - d.cx) <= r && (l = d.cx * i.zoom + i.x), c === null && Math.abs(a - d.cy) <= r && (c = d.cy * i.zoom + i.y), l !== null && c !== null))
      break;
  }
  return { x: l, y: c };
}
const gT = 48;
function mT(e) {
  return e ? pi(e.kind) || e.pinned === !0 || !!e.boundary : !0;
}
function Fo(e) {
  return e === void 0 ? e : JSON.parse(JSON.stringify(e));
}
function Tv(e, t, n, i) {
  const o = [...new Set(n)].filter((p) => !mT(e.nodes[p])), r = [...new Set(i)].filter((p) => !!e.notes[p]);
  if (!o.length && !r.length) return null;
  const s = new Set(o), a = rn(e, t), l = {}, c = o.map((p) => {
    const h = e.nodes[p], y = a[p] || e.positions[p] || { x: 120, y: 120 };
    return l[p] = { x: Math.round(y.x), y: Math.round(y.y) }, Fo(h);
  }), u = r.map((p) => {
    const h = e.notes[p], y = e.positions[p];
    return l[p] = {
      x: Math.round(y?.x ?? 120),
      y: Math.round(y?.y ?? 120),
      width: y?.width ?? h.width,
      height: y?.height ?? h.height
    }, Fo(h);
  }), d = Object.values(e.edges).filter((p) => s.has(p.source_id) && s.has(p.target_id)).map((p) => Fo(p));
  return { nodes: c, edges: d, notes: u, positions: l };
}
function Ov(e, t = 1) {
  const n = Math.max(1, t) * gT, i = /* @__PURE__ */ new Map(), o = [], r = [], s = [];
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
    for (const d of Xr)
      a[d] !== void 0 && (c[d] = Fo(a[d]));
    o.push(jo(c));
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
function yT(e, t, n, i) {
  const o = Tv(e, t, n, i);
  return o ? Ov(o, 1) : null;
}
async function pf(e, t, n, i) {
  if (!e.commands.length) return !1;
  try {
    if (await t(e.commands) === !1 || i?.()) return !1;
  } catch {
    return !1;
  }
  return e.newNodeIds.length ? n("node", e.newNodeIds[0]) : e.newNoteIds.length && n("note", e.newNoteIds[0]), !0;
}
function wT(e) {
  const { rootEl: t, panelOpen: n, paletteOpen: i, hasSelection: o, viewingRun: r, reframe: s } = e, a = G(!1), l = G(!1), c = W(() => n.value && (o.value || !!r.value));
  let u = null, d = 0, p = !1;
  function h() {
    const x = ++d;
    Ue(() => requestAnimationFrame(() => requestAnimationFrame(() => {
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
    return !a.value || !i.value ? !1 : (p = !0, i.value = !1, await Ue(), await new Promise((x) => requestAnimationFrame(() => requestAnimationFrame(() => x()))), p = !1, !0);
  }
  return Ne([a, c], ([x, $], m) => {
    x && $ && i.value && (i.value = !1), m && m[1] !== $ && h();
  }), Ne(i, (x, $) => {
    x && a.value && c.value && (n.value = !1), x !== $ && !p && h();
  }), je(() => {
    const x = t.value;
    if (!x || typeof ResizeObserver > "u") return;
    let $ = !1;
    const m = (I) => {
      I <= 0 || (a.value = I <= 1180, l.value = I <= 640, $ || ($ = !0, l.value && i.value && (i.value = !1)));
    };
    m(x.getBoundingClientRect().width), u = new ResizeObserver((I) => m(I[0]?.contentRect.width || 0)), u.observe(x);
  }), rt(() => {
    u?.disconnect(), u = null;
  }), { compact: a, narrow: l, inspectorVisible: c, togglePalette: y, openInspector: k, closeInspector: g, prepareCanvasAction: E };
}
const Av = 0.7;
function Rv(e = 250, t = 0.2, n = 1) {
  const i = Number.isFinite(n) ? Math.max(1, n) : 1;
  return { padding: t, minZoom: Av / i, maxZoom: 1 / i, duration: e };
}
function bT(e) {
  const t = G(null), n = G(null), i = G(null), o = W(() => (e.revision.value, t.value && e.doc().nodes[t.value] || null)), r = W(() => (e.revision.value, n.value && e.doc().edges[n.value] || null)), s = W(() => (e.revision.value, i.value && e.doc().notes[i.value] || null)), a = W(() => !!(o.value || r.value || s.value));
  function l(w, P) {
    t.value = w === "node" ? P : null, n.value = w === "edge" ? P : null, i.value = w === "note" ? P : null, e.openInspector();
  }
  function c() {
    t.value = null, n.value = null, i.value = null;
  }
  function u(w) {
    if (w.node.type === "wfContainer") return;
    const P = w.node.type === "wfNote" || w.node.type === "wfFrame";
    if (e.readOnly()) {
      P || l("node", w.node.id);
      return;
    }
    l(P ? "note" : "node", w.node.id);
  }
  function d(w) {
    e.readOnly() || l("edge", w.edge.id);
  }
  function p(w) {
    o.value && e.apply([kp(o.value.id, w)]);
  }
  function h(w) {
    r.value && e.apply([yr(r.value.id, w)]);
  }
  function y(w) {
    s.value && e.apply([Mb(s.value.id, w)]);
  }
  function k(w) {
    return w ? w.kind === "start" || w.kind === "finish" || w.kind === "error" || w.pinned === !0 || !!w.boundary : !1;
  }
  function g(w) {
    const P = e.doc().nodes[w];
    if (P) {
      if (k(P)) {
        e.reportError("Start, Finish, and Error steps are locked and can’t be deleted.");
        return;
      }
      e.confirmNodeRemoval(P, () => {
        e.readOnly() || !e.doc().nodes[P.id] || (t.value === P.id && c(), e.apply([dc(P.id)]));
      });
    }
  }
  function E() {
    o.value && g(o.value.id);
  }
  function x() {
    const w = r.value;
    w && (c(), e.apply([Yo(w.id)]));
  }
  function $(w) {
    e.readOnly() || !e.doc().edges[w] || (n.value === w && c(), e.apply([Yo(w)]));
  }
  function m() {
    const w = s.value;
    w && (c(), e.apply([fc(w.id)]));
  }
  function I() {
    if (e.readOnly()) return;
    const w = e.doc(), P = [...new Set(e.getMultiSelectedIds?.() || [])];
    if (P.length > 1) {
      const M = [], D = P.filter((O) => w.nodes[O] && k(w.nodes[O])).length, R = [];
      for (const O of P) {
        const Z = w.nodes[O];
        if (Z) {
          k(Z) || M.push(Z);
          continue;
        }
        w.notes[O] && R.push(O);
      }
      if (!M.length && !R.length) {
        D > 0 && e.reportError("Start, Finish, and Error steps are locked and can’t be deleted.");
        return;
      }
      const V = () => {
        if (e.readOnly()) return;
        const O = e.doc(), Z = [];
        for (const _ of M)
          O.nodes[_.id] && Z.push(dc(_.id));
        for (const _ of R)
          O.notes[_] && Z.push(fc(_));
        c(), Z.length && e.apply(Z);
      };
      M.length > 1 && e.confirmBatchNodeRemoval ? e.confirmBatchNodeRemoval(M, V) : M.length >= 1 ? e.confirmNodeRemoval(M[0], V) : V();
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
    updateNode: p,
    updateEdge: h,
    updateNote: y,
    removeNodeById: g,
    removeSelectedNode: E,
    removeSelectedEdge: x,
    removeEdge: $,
    removeSelectedNote: m,
    deleteSelection: I
  };
}
function kT() {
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
function _T(e) {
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
      return Pt(_.source_port) ? rp : ic(t.doc.nodes[_.source_id]);
  }), p = W(() => {
    n.value;
    const _ = o.value;
    return _ ? Yr(t.doc.nodes[_.target_id], d.value) : void 0;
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
      return ic(t.doc.nodes[N[0].source_id]);
  }), g = W(() => {
    n.value;
    const _ = i.value;
    if (!_) return null;
    const N = FC(t.doc, _.id);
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
  }), m = W(() => rc(s.value?.error)), I = W(() => m.value.generic ? "" : m.value.message), w = W(() => rc(a.value));
  function P() {
    const _ = x.value;
    _ && (u("node", _.id), c.value = !0);
  }
  const M = W(() => (n.value, { nodes: Object.keys(t.doc.nodes).length, edges: Object.keys(t.doc.edges).length }));
  function D(_, N) {
    return `${_} ${N}${_ === 1 ? "" : "s"}`;
  }
  const R = W(() => `${D(M.value.nodes, "step")} · ${D(M.value.edges, "connection")}`), V = W(() => (n.value, t.doc.canUndo)), O = W(() => (n.value, t.doc.canRedo)), Z = W(() => (n.value, !l.value && M.value.nodes === 0 && Object.keys(t.doc.notes).length === 0));
  return {
    selectedEdgeUpstream: d,
    selectedEdgeDownstream: p,
    selectedEdgeSourceTitle: h,
    selectedEdgeTargetTitle: y,
    selectedNodeUpstream: k,
    selectedCombineConflict: g,
    selectedRunStatus: E,
    failedNode: x,
    failedNodeTitle: $,
    failedReason: I,
    runErrorView: m,
    errorView: w,
    openFailedDetails: P,
    counts: M,
    countLabel: R,
    canUndo: V,
    canRedo: O,
    isEmpty: Z
  };
}
const $T = "Set a value or make it an input.", hf = {
  node_config_missing: `This step is missing required configuration. ${$T}`,
  branch_predicate_missing: "Set the condition."
};
function ET(e) {
  if (e.code === "branch_predicate_missing") return hf.branch_predicate_missing;
  const t = (e.message || "").trim();
  return t ? t.replace(/^node\s+\S+\s+/i, "").trim() || t : hf[e.code] || "This step isn’t ready to publish yet.";
}
function xT(e) {
  return e.find((t) => !!t.nodeId)?.nodeId || "";
}
function ST(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e) {
    if (!n.nodeId) continue;
    const i = t.get(n.nodeId);
    i ? i.push(n) : t.set(n.nodeId, [n]);
  }
  return t;
}
function CT(e) {
  const { engine: t, workflowId: n, revision: i, error: o, notice: r, historyOpen: s, publishIssues: a, rebuild: l, select: c } = e, u = G(!1), d = G(0), p = G(!1);
  async function h() {
    try {
      const E = await hp(n);
      d.value = E.reduce((x, $) => Math.max(x, $.version), 0);
    } catch {
    }
  }
  async function y() {
    if (!(!d.value || p.value)) {
      p.value = !0, o.value = "";
      try {
        const E = await Gl(n);
        Kr(Yl(E.title), E);
      } catch (E) {
        o.value = We(E, "Couldn’t export this Workflow.");
      } finally {
        p.value = !1;
      }
    }
  }
  const k = W(() => (i.value, t.doc.definitionEditSeq));
  async function g() {
    s.value = !1, u.value = !0, o.value = "", r.value = "";
    try {
      const E = await Jw(n);
      a.value.size && (a.value = /* @__PURE__ */ new Map(), l()), E.version && (d.value = Math.max(d.value, E.version)), r.value = E.version ? `Published version ${E.version}. You can now use it in an Automation, another Workflow, or an agent.` : "Published. You can now use it in an Automation, another Workflow, or an agent.", E.version && e.published?.(E.version);
    } catch (E) {
      o.value = We(E, "Couldn’t publish this Workflow.");
      const x = /* @__PURE__ */ new Map();
      if (E instanceof Qw) {
        for (const [m, I] of ST(E.issues)) x.set(m, ET(I[0]));
        const $ = xT(E.issues);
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
    exportBusy: p,
    loadPublishedState: h,
    exportDefinition: y,
    definitionEditSeq: k,
    doPublish: g
  };
}
const NT = "kickside-automation-manager", IT = "Triggers", MT = "Automations that run this Workflow. Add one, or pause and edit the ones already here.", $l = "Publish this Workflow before adding a trigger";
function Dv(e) {
  return Number.isFinite(e) && e > 0;
}
function TT(e, t) {
  return {
    tag: NT,
    attrs: {
      "component-id": e,
      mode: "component",
      input: JSON.stringify({ sink_port: "kickside.workflows:run_sink", sink_config: { flow_ref: { kind: "flow", id: e, version: t } } })
    }
  };
}
function OT(e) {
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
    restoreOverlayFocusFallback: p,
    openRunDialog: h,
    closeSim: y,
    toggleRunsPanel: k
  } = e;
  let g = null, E = 0, x = !0;
  async function $(Z = null) {
    u(), d(Z), g?.dispose(), g = null;
    const _ = ++E;
    if (n.value = !0, await Ue(), !x || _ !== E || !i.value) return;
    const N = await Ep(i.value, t, "Workflow", m, (S) => {
      c.value = S;
    });
    if (!x || _ !== E || !n.value) {
      N?.dispose();
      return;
    }
    g = N;
  }
  function m() {
    E++, g?.dispose(), g = null, n.value = !1, p();
  }
  Wn() && rt(() => {
    x = !1, E++, g?.dispose(), g = null;
  });
  function I(Z = null) {
    u(), o.value || d(Z), o.value = !o.value, o.value && (s.value = !1, a.value = !1);
  }
  function w() {
    o.value = !1, p();
  }
  function P(Z = null) {
    if (!Dv(l.value)) {
      c.value = `${$l}.`;
      return;
    }
    u(), d(Z), r.value = !0, o.value = !1, s.value = !1, a.value = !1;
  }
  function M() {
    r.value = !1, p();
  }
  function D(Z = null) {
    u(), d(Z), h();
  }
  function R() {
    y(), p();
  }
  function V(Z = null) {
    u(), s.value || d(Z), k();
  }
  function O() {
    s.value = !1, p();
  }
  return {
    openShare: $,
    closeShare: m,
    toggleHistory: I,
    closeHistory: w,
    openAddTrigger: P,
    closeAddTrigger: M,
    openSim: D,
    closeRunDialog: R,
    toggleRuns: V,
    closeRuns: O
  };
}
function AT(e) {
  const { engine: t, layoutDir: n, viewingRun: i, canvasEl: o, apply: r, prepareCanvasAction: s, fitView: a, canvasFitOptions: l } = e;
  function c(h) {
    const y = h.nodes?.length ? h.nodes : [h.node], k = rn(t.doc, n.value), { parentOf: g, containers: E } = us(t.doc, k), x = [];
    for (const $ of y) {
      if (!$) continue;
      let { x: m, y: I } = $.position;
      const w = g[String($.id)];
      if (w) {
        const P = E.find((M) => M.id === w);
        if (P) {
          const M = RM(t.doc, w, P.members, k, String($.id)), D = t.doc.nodes[String($.id)];
          ({ x: m, y: I } = DM(m, I, M, D ? Gt(D) : void 0));
        }
      }
      t.recordLayoutEcho(String($.id), m, I), x.push(_t(String($.id), m, I));
    }
    r(x);
  }
  async function u(h = t.doc.direction) {
    if (i.value) return;
    await s();
    const y = o.value?.getBoundingClientRect(), k = Sv(t.doc, h, y ? {
      width: y.width,
      height: y.height,
      minZoom: Av
    } : void 0), g = Object.entries(k).map(([E, x]) => _t(E, x.x, x.y));
    h !== t.doc.direction && g.unshift(Tb(h)), g.length && await r(g, !0);
  }
  function d() {
    u(t.doc.direction === "TB" ? "LR" : "TB");
  }
  async function p() {
    await s();
    try {
      a(l());
    } catch {
    }
  }
  return { onNodeDragStop: c, runAutoLayout: u, toggleDir: d, fit: p };
}
function RT(e) {
  return Object.values(e.edges).map((t) => {
    const n = e.nodes[t.source_id], i = e.nodes[t.target_id], o = n ? tt(n.title, n.ref) : "Missing source step", r = i ? tt(i.title, i.ref) : "Missing destination step", s = t.source_port ? t.source_port === Ut.id ? Ut.label : (n ? zt(n).find((a) => a.id === t.source_port)?.label : void 0) || t.source_port : "Output";
    return {
      id: t.id,
      label: `${o} — ${s} to ${r}`
    };
  });
}
function DT(e) {
  const { engine: t, revision: n, layoutDir: i, clearIntentOverlays: o, rememberOverlayInvoker: r, restoreOverlayFocusFallback: s, onConnect: a } = e, l = G(!1), c = W(() => {
    n.value;
    const g = [];
    for (const E of Object.values(t.doc.nodes)) {
      if (E.kind === "finish" || E.kind === "error") continue;
      const x = tt(E.title, E.ref), $ = zt(E), m = $.length > 1 || ($[0]?.id ?? "") !== "";
      for (const I of $) {
        const w = m ? I.id : i.value === "LR" ? "out-right" : "out-bottom";
        g.push({
          key: JSON.stringify([E.id, w]),
          nodeId: E.id,
          handle: w,
          label: `${x} — ${I.label || "Output"}`
        });
      }
      ku(E) && g.push({
        key: JSON.stringify([E.id, Ut.id]),
        nodeId: E.id,
        handle: Ut.id,
        label: `${x} — ${Ut.label}`
      });
    }
    return g;
  }), u = W(() => (n.value, Object.values(t.doc.nodes).filter((g) => g.kind !== "start").map((g) => ({ nodeId: g.id, label: tt(g.title, g.ref) })))), d = W(() => (n.value, RT(t.doc))), p = W(() => i.value === "LR" ? "in-left" : "in-top");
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
    connectionTargetHandle: p,
    openConnections: h,
    closeConnections: y,
    createConnection: k
  };
}
const gn = 8, PT = 196, LT = 148, BT = 196, VT = 132;
function vf(e) {
  if (!e || typeof e != "object" || "touches" in e) return !1;
  const t = e;
  return typeof t.clientX == "number" && typeof t.clientY == "number";
}
function gf(e, t, n, i) {
  const o = typeof window < "u" && typeof window.innerWidth == "number" && window.innerWidth > 0 ? window.innerWidth : e + n + gn, r = typeof window < "u" && typeof window.innerHeight == "number" && window.innerHeight > 0 ? window.innerHeight : t + i + gn, s = Math.max(gn, o - n - gn), a = Math.max(gn, r - i - gn);
  return {
    x: Math.max(gn, Math.min(e, s)),
    y: Math.max(gn, Math.min(t, a))
  };
}
function FT(e) {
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
  } = e, p = G(null), h = G(null), y = G(null);
  let k = null, g = null, E = !1;
  function x(T) {
    t.value || (T.preventDefault(), T.stopPropagation(), h.value = null, k = { x: T.clientX, y: T.clientY }, p.value = gf(T.clientX, T.clientY, BT, VT));
  }
  function $(T) {
    x(T);
  }
  function m(T) {
    if (vf(T.event)) {
      if (T.node.type === "wfFrame" || T.node.type === "wfNote") {
        x(T.event);
        return;
      }
      if (T.node.type === "wfNode") {
        if (t.value) return;
        T.event.preventDefault(), T.event.stopPropagation(), p.value = null, k = null, d?.(T.node.id);
        const H = gf(T.event.clientX, T.event.clientY, PT, LT);
        h.value = { x: H.x, y: H.y, nodeId: T.node.id };
      }
    }
  }
  function I() {
    p.value = null, k = null;
  }
  function w() {
    h.value = null;
  }
  function P(T) {
    if (T.key === "Escape") {
      T.preventDefault(), T.stopPropagation(), w(), I();
      return;
    }
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(T.key)) return;
    const H = T.currentTarget;
    if (!H) return;
    const J = Array.from(H.querySelectorAll('[role="menuitem"]:not(:disabled)'));
    if (!J.length) return;
    T.preventDefault(), T.stopPropagation();
    const se = J.findIndex((Q) => Q === document.activeElement || Q === T.target);
    let ce = 0;
    T.key === "ArrowDown" ? ce = se >= 0 ? (se + 1) % J.length : 0 : T.key === "ArrowUp" ? ce = se >= 0 ? (se - 1 + J.length) % J.length : J.length - 1 : T.key === "Home" ? ce = 0 : T.key === "End" && (ce = J.length - 1), J[ce]?.focus();
  }
  function M() {
    const T = k || p.value;
    if (!T) return { x: 0, y: 0 };
    const H = o({ x: T.x, y: T.y });
    return { x: Math.round(H.x), y: Math.round(H.y) };
  }
  function D() {
    I(), i.value = !0, l();
  }
  function R() {
    const T = M();
    I(), s(T);
  }
  function V() {
    const T = M();
    I(), a(T);
  }
  function O(T) {
    E = !1, g = T?.nodeId && T?.handleType === "source" ? { node: T.nodeId, handle: T.handleId ?? void 0 } : null;
  }
  function Z(T) {
    E = !0, c(T);
  }
  function _(T) {
    u();
    const H = g;
    if (g = null, E || !H || t.value || !vf(T)) return;
    const J = T.target;
    !J || !J.classList.contains("vue-flow__pane") || (y.value = { x: T.clientX, y: T.clientY, source: H.node, sourceHandle: H.handle });
  }
  function N(T, H) {
    t.value || (p.value = null, k = null, h.value = null, y.value = { x: H.x, y: H.y, edgeId: T });
  }
  function S() {
    y.value = null;
  }
  function L(T) {
    const H = y.value;
    if (!H) return;
    S();
    const J = o({ x: H.x, y: H.y }), se = { x: Math.round(J.x), y: Math.round(J.y) };
    if (H.edgeId) {
      r(T, se, { edge: H.edgeId });
      return;
    }
    const ce = r(T, se);
    H.source && c({ source: H.source, sourceHandle: H.sourceHandle ?? null, target: ce, targetHandle: null });
  }
  return {
    paneMenu: p,
    nodeMenu: h,
    openPaneMenu: x,
    onPaneContextMenu: $,
    onNodeContextMenu: m,
    closePaneMenu: I,
    closeNodeMenu: w,
    onMenuKeyDown: P,
    menuAddStep: D,
    menuAddNote: R,
    menuAddFrame: V,
    dropPicker: y,
    openEdgeInsertPicker: N,
    onConnectStart: O,
    onConnect: Z,
    onConnectEnd: _,
    closeDropPicker: S,
    dropPickerPick: L
  };
}
function mf(e, t, n, i, o = 12, r = 14) {
  const s = t.left + n / 2 + o, a = t.right - n / 2 - o, l = s <= a ? Math.min(Math.max(e.left, s), a) : (t.left + t.right) / 2, c = t.top + i + r + o, u = t.bottom - o, d = c <= u ? Math.min(Math.max(e.top, c), u) : Math.max(t.top + o, u);
  return { left: l, top: d };
}
function zT(e, t, n, i) {
  return {
    left: e.left - t / 2,
    right: e.left + t / 2,
    top: e.top - i - n,
    bottom: e.top - i
  };
}
function HT(e, t) {
  const n = Math.max(0, Math.min(e.right, t.right) - Math.max(e.left, t.left)), i = Math.max(0, Math.min(e.bottom, t.bottom) - Math.max(e.top, t.top));
  return n * i;
}
function UT(e, t, n, i, o, r = 12, s = 14) {
  const a = [e];
  for (const u of o)
    a.push(
      { left: e.left, top: u.top - r },
      { left: e.left, top: u.bottom + i + s + r },
      { left: u.left - n / 2 - r, top: e.top },
      { left: u.right + n / 2 + r, top: e.top }
    );
  let l = mf(a[0], t, n, i, r, s), c = Number.POSITIVE_INFINITY;
  for (const u of a) {
    const d = mf(u, t, n, i, r, s), p = zT(d, n, i, s), h = o.reduce((g, E) => g + HT(p, E), 0), y = (d.left - e.left) ** 2 + (d.top - e.top) ** 2, k = h * 1e6 + y;
    k < c && (l = d, c = k);
  }
  return l;
}
function qT(e, t, n) {
  return {
    left: Math.min(Math.max(e.left + 14, 8), Math.max(8, t - 190)),
    top: Math.min(Math.max(e.top + 14, 8), Math.max(8, n - 44))
  };
}
function WT(e) {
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
    rebuild: p
  } = e, h = G(null), y = Dl(/* @__PURE__ */ new Map()), k = G(0);
  Ne(l, () => {
    for (const D of [...y.keys()]) u.has(D) || y.delete(D);
    c.value || (h.value = null), p();
  }), Ne(() => c.value?.id, () => {
    h.value = null;
  });
  function g(D, R) {
    return !!D && Math.abs(D.width - R.width) < 0.5 && Math.abs(D.height - R.height) < 0.5;
  }
  function E(D) {
    g(h.value, D) || (h.value = D, k.value++);
  }
  function x(D, R) {
    g(y.get(D), R) || (y.set(D, R), k.value++);
  }
  function $(D) {
    const R = o(D);
    if (!R) return null;
    const V = R.computedPosition || R.position, O = R.dimensions || { width: 180, height: 64 };
    return V ? { x: V.x + (O.width || 180) / 2, y: V.y + (O.height || 64) / 2 } : null;
  }
  function m(D) {
    const R = r();
    return n.value.flatMap((V) => {
      const O = o(V.id);
      if (!O) return [];
      const Z = O.computedPosition || O.position, _ = O.dimensions || { width: 180, height: 64 };
      if (!Z) return [];
      const N = D.left + R.x + Z.x * R.zoom, S = D.top + R.y + Z.y * R.zoom;
      return [{
        left: N,
        top: S,
        right: N + (_.width || 180) * R.zoom,
        bottom: S + (_.height || 64) * R.zoom
      }];
    });
  }
  function I(D, R, V) {
    const O = $(D), Z = $(R);
    if (!O || !Z) return null;
    const _ = i.value?.getBoundingClientRect(), N = r(), S = (O.x + Z.x) / 2, L = (O.y + Z.y) / 2, T = { left: (_?.left || 0) + N.x + S * N.zoom, top: (_?.top || 0) + N.y + L * N.zoom };
    return _ ? {
      ...UT(T, _, V.width, V.height, m(_)),
      maxHeight: Math.max(80, _.height - 24)
    } : { ...T, maxHeight: Math.max(80, window.innerHeight - 24) };
  }
  const w = W(() => {
    s.value, a.value, l.value, k.value;
    const D = c.value;
    return D ? I(D.sourceId, D.targetId, h.value || { width: 300, height: 1 }) : null;
  }), P = W(() => {
    s.value, a.value, l.value, k.value;
    const D = [];
    for (const R of u.values()) {
      if (!t.doc.edges[R.id]) continue;
      const V = y.get(R.id), O = I(R.sourceId, R.targetId, V || { width: 300, height: 1 });
      O && D.push({ id: R.id, entry: R, left: O.left, top: O.top, maxHeight: O.maxHeight, placed: !!V });
    }
    return D;
  }), M = W(() => d.value ? qT(
    { left: d.value.x, top: d.value.y },
    window.innerWidth,
    window.innerHeight
  ) : null);
  return {
    pendingOverlaySize: h,
    autoOverlaySizes: y,
    pendingAnchor: w,
    autoMapAnchored: P,
    connectHintPosition: M,
    measurePending: E,
    measureAuto: x
  };
}
function jT(e) {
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
async function GT(e, t) {
  try {
    const n = [];
    let i = 0;
    do {
      const o = e.includes("?") ? "&" : "?", s = (await ho.get(`${e}${o}limit=100&offset=${i}`)).data;
      if (s && s.success === !1) return { rows: [], error: ut(s.error) || `${e} failed` };
      n.push(...jT(s?.[t]));
      const a = s?.next_offset;
      if (a != null && (typeof a != "number" || !Number.isSafeInteger(a) || a <= i)) return { rows: [], error: `${e} returns an invalid offset` };
      i = a ?? void 0;
    } while (i !== void 0);
    return { rows: n };
  } catch (n) {
    return { rows: [], error: n instanceof Error ? n.message : `couldn’t load ${e}` };
  }
}
function YT(e) {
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
function XT(e) {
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
const KT = [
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
], ZT = [
  { paletteId: "boundary:start", kind: "start", category: "Structure", title: dt.start.label, subtitle: "Declares the run input", icon: dt.start.icon },
  { paletteId: "boundary:finish", kind: "finish", category: "Structure", title: dt.finish.label, subtitle: "Declares the successful output", icon: dt.finish.icon },
  { paletteId: "boundary:error", kind: "error", category: "Structure", title: dt.error.label, subtitle: "Declares the failed output", icon: dt.error.icon }
], JT = 12;
function QT(e) {
  const n = (e || "").split(":")[0].split(".").filter(Boolean), i = n.length >= 2 ? n[1] : n[0];
  return i ? yu(i) : "Other";
}
function eO(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e) {
    const i = QT(n.ref);
    t.has(i) || t.set(i, []), t.get(i).push(n);
  }
  return [...t.entries()].sort((n, i) => n[0].localeCompare(i[0])).map(([n, i]) => ({ module: n, items: [...i].sort((o, r) => o.title.localeCompare(r.title)) }));
}
const tO = "Notes";
function nO(e, t, n) {
  const i = t.trim().toLowerCase(), o = /* @__PURE__ */ new Map(), r = [...n];
  for (const s of n) o.set(s, []);
  for (const s of e)
    i && !`${s.title} ${s.subtitle} ${s.ref || ""} ${s.kind} ${s.category}`.toLowerCase().includes(i) || (o.has(s.category) || (o.set(s.category, []), r.push(s.category)), o.get(s.category).push(s));
  return r.filter((s) => s === tO || (o.get(s)?.length ?? 0) > 0).map((s) => ({ cat: s, items: o.get(s) || [] }));
}
async function oO() {
  const e = await GT("/api/v1/workflows/blocks?fields=blurb,input_schema,config_schema,config_wc,output_schema,error_schema,ports,execution", "blocks"), t = e.rows.map(YT).filter((i) => i.id && i.public === !0);
  return ww(t), { items: [
    ...ZT,
    ...t.map(XT),
    ...KT
  ], errors: e.error ? [e.error] : [] };
}
function iO(e) {
  const { workflowId: t, engine: n, catalog: i, catalogErrors: o, catalogLoading: r, load: s, loadPublishedState: a, rebuild: l } = e;
  async function c() {
    try {
      const d = await oO();
      i.value = d.items, o.value = d.errors;
    } catch (d) {
      i.value = [], o.value = [We(d, "Couldn’t load Workflow steps.")];
    } finally {
      r.value = !1;
    }
    await s(!0), a();
  }
  Yf(c);
  let u = [];
  je(() => {
    try {
      u.push(
        pr(`workflow.${t}`, (d) => {
          const p = d && typeof d == "object" ? d : {}, h = p.data && typeof p.data == "object" ? p.data : p;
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
const rO = "kickside.wf.pinned_outputs:";
function El(e) {
  return `${rO}${e}`;
}
function Pv() {
  try {
    return typeof localStorage < "u" ? localStorage : null;
  } catch {
    return null;
  }
}
function yf(e) {
  if (!e) return {};
  const t = Pv();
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
function sO(e, t) {
  if (!e) return;
  const n = Pv();
  if (n)
    try {
      Object.keys(t).length === 0 ? n.removeItem(El(e)) : n.setItem(El(e), JSON.stringify(t));
    } catch {
    }
}
var nn = /* @__PURE__ */ ((e) => (e.Lines = "lines", e.Dots = "dots", e))(nn || {});
const Lv = function({ dimensions: e, size: t, color: n }) {
  return qe("path", {
    stroke: n,
    "stroke-width": t,
    d: `M${e[0] / 2} 0 V${e[1]} M0 ${e[1] / 2} H${e[0]}`
  });
}, Bv = function({ radius: e, color: t }) {
  return qe("circle", { cx: e, cy: e, r: e, fill: t });
};
nn.Lines + "", nn.Dots + "";
const aO = {
  [nn.Dots]: "#81818a",
  [nn.Lines]: "#eee"
}, lO = ["id", "x", "y", "width", "height", "patternTransform"], uO = {
  key: 2,
  height: "100",
  width: "100"
}, cO = ["fill"], dO = ["x", "y", "fill"], fO = {
  name: "Background",
  compatConfig: { MODE: 3 }
}, Vv = /* @__PURE__ */ Ce({
  ...fO,
  props: {
    id: {},
    variant: { default: () => nn.Dots },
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
    const { id: t, viewport: n } = He(), i = W(() => {
      const s = n.value.zoom, [a, l] = Array.isArray(e.gap) ? e.gap : [e.gap, e.gap], c = [a * s || 1, l * s || 1], u = e.size * s, [d, p] = Array.isArray(e.offset) ? e.offset : [e.offset, e.offset], h = [d * s || 1 + c[0] / 2, p * s || 1 + c[1] / 2];
      return {
        scaledGap: c,
        offset: h,
        size: u
      };
    }), o = Pe(() => `pattern-${t}${e.id ? `-${e.id}` : ""}`), r = Pe(() => e.color || e.patternColor || aO[e.variant || nn.Dots]);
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
          x: f(n).x % i.value.scaledGap[0],
          y: f(n).y % i.value.scaledGap[1],
          width: i.value.scaledGap[0],
          height: i.value.scaledGap[1],
          patternTransform: `translate(-${i.value.offset[0]},-${i.value.offset[1]})`,
          patternUnits: "userSpaceOnUse"
        }, [
          Ye(s.$slots, "pattern", {}, () => [
            s.variant === f(nn).Lines ? (b(), ue(f(Lv), {
              key: 0,
              size: s.lineWidth,
              color: r.value,
              dimensions: i.value.scaledGap
            }, null, 8, ["size", "color", "dimensions"])) : s.variant === f(nn).Dots ? (b(), ue(f(Bv), {
              key: 1,
              color: r.value,
              radius: i.value.size / 2
            }, null, 8, ["color", "radius"])) : Y("", !0),
            s.bgColor ? (b(), C("svg", uO, [
              v("rect", {
                width: "100%",
                height: "100%",
                fill: s.bgColor
              }, null, 8, cO)
            ])) : Y("", !0)
          ])
        ], 8, lO)
      ]),
      v("rect", {
        x: s.x,
        y: s.y,
        width: "100%",
        height: "100%",
        fill: `url(#${o.value})`
      }, null, 8, dO),
      Ye(s.$slots, "default", { id: o.value })
    ], 4));
  }
}), pO = {
  name: "ControlButton",
  compatConfig: { MODE: 3 }
}, hO = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [i, o] of t)
    n[i] = o;
  return n;
}, vO = {
  type: "button",
  class: "vue-flow__controls-button"
};
function gO(e, t, n, i, o, r) {
  return b(), C("button", vO, [
    Ye(e.$slots, "default")
  ]);
}
const Wi = /* @__PURE__ */ hO(pO, [["render", gO]]), mO = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 32 32"
}, yO = /* @__PURE__ */ v("path", { d: "M32 18.133H18.133V32h-4.266V18.133H0v-4.266h13.867V0h4.266v13.867H32z" }, null, -1), wO = [
  yO
];
function bO(e, t) {
  return b(), C("svg", mO, wO);
}
const kO = { render: bO }, _O = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 32 5"
}, $O = /* @__PURE__ */ v("path", { d: "M0 0h32v4.2H0z" }, null, -1), EO = [
  $O
];
function xO(e, t) {
  return b(), C("svg", _O, EO);
}
const SO = { render: xO }, CO = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 32 30"
}, NO = /* @__PURE__ */ v("path", { d: "M3.692 4.63c0-.53.4-.938.939-.938h5.215V0H4.708C2.13 0 0 2.054 0 4.63v5.216h3.692V4.631zM27.354 0h-5.2v3.692h5.17c.53 0 .984.4.984.939v5.215H32V4.631A4.624 4.624 0 0 0 27.354 0zm.954 24.83c0 .532-.4.94-.939.94h-5.215v3.768h5.215c2.577 0 4.631-2.13 4.631-4.707v-5.139h-3.692v5.139zm-23.677.94a.919.919 0 0 1-.939-.94v-5.138H0v5.139c0 2.577 2.13 4.707 4.708 4.707h5.138V25.77H4.631z" }, null, -1), IO = [
  NO
];
function MO(e, t) {
  return b(), C("svg", CO, IO);
}
const TO = { render: MO }, OO = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 25 32"
}, AO = /* @__PURE__ */ v("path", { d: "M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0 8 0 4.571 3.429 4.571 7.619v3.048H3.048A3.056 3.056 0 0 0 0 13.714v15.238A3.056 3.056 0 0 0 3.048 32h18.285a3.056 3.056 0 0 0 3.048-3.048V13.714a3.056 3.056 0 0 0-3.048-3.047zM12.19 24.533a3.056 3.056 0 0 1-3.047-3.047 3.056 3.056 0 0 1 3.047-3.048 3.056 3.056 0 0 1 3.048 3.048 3.056 3.056 0 0 1-3.048 3.047zm4.724-13.866H7.467V7.619c0-2.59 2.133-4.724 4.723-4.724 2.591 0 4.724 2.133 4.724 4.724v3.048z" }, null, -1), RO = [
  AO
];
function DO(e, t) {
  return b(), C("svg", OO, RO);
}
const PO = { render: DO }, LO = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 25 32"
}, BO = /* @__PURE__ */ v("path", { d: "M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0c-4.114 1.828-1.37 2.133.305 2.438 1.676.305 4.42 2.59 4.42 5.181v3.048H3.047A3.056 3.056 0 0 0 0 13.714v15.238A3.056 3.056 0 0 0 3.048 32h18.285a3.056 3.056 0 0 0 3.048-3.048V13.714a3.056 3.056 0 0 0-3.048-3.047zM12.19 24.533a3.056 3.056 0 0 1-3.047-3.047 3.056 3.056 0 0 1 3.047-3.048 3.056 3.056 0 0 1 3.048 3.048 3.056 3.056 0 0 1-3.048 3.047z" }, null, -1), VO = [
  BO
];
function FO(e, t) {
  return b(), C("svg", LO, VO);
}
const zO = { render: FO }, HO = {
  name: "Controls",
  compatConfig: { MODE: 3 }
}, UO = /* @__PURE__ */ Ce({
  ...HO,
  props: {
    showZoom: { type: Boolean, default: !0 },
    showFitView: { type: Boolean, default: !0 },
    showInteractive: { type: Boolean, default: !0 },
    fitViewParams: {},
    position: { default: () => th.BottomLeft }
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
    } = He(), p = Pe(() => n.value || i.value || o.value), h = Pe(() => c.value.zoom <= u.value), y = Pe(() => c.value.zoom >= d.value);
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
      r(!p.value), t("interactionChange", !p.value);
    }
    return ($, m) => (b(), ue(f(Mh), {
      class: "vue-flow__controls",
      position: $.position
    }, {
      default: le(() => [
        Ye($.$slots, "top"),
        $.showZoom ? (b(), C(de, { key: 0 }, [
          Ye($.$slots, "control-zoom-in", {}, () => [
            B(Wi, {
              class: "vue-flow__controls-zoomin",
              disabled: y.value,
              onClick: k
            }, {
              default: le(() => [
                Ye($.$slots, "icon-zoom-in", {}, () => [
                  (b(), ue(kn(f(kO))))
                ])
              ]),
              _: 3
            }, 8, ["disabled"])
          ]),
          Ye($.$slots, "control-zoom-out", {}, () => [
            B(Wi, {
              class: "vue-flow__controls-zoomout",
              disabled: h.value,
              onClick: g
            }, {
              default: le(() => [
                Ye($.$slots, "icon-zoom-out", {}, () => [
                  (b(), ue(kn(f(SO))))
                ])
              ]),
              _: 3
            }, 8, ["disabled"])
          ])
        ], 64)) : Y("", !0),
        $.showFitView ? Ye($.$slots, "control-fit-view", { key: 1 }, () => [
          B(Wi, {
            class: "vue-flow__controls-fitview",
            onClick: E
          }, {
            default: le(() => [
              Ye($.$slots, "icon-fit-view", {}, () => [
                (b(), ue(kn(f(TO))))
              ])
            ]),
            _: 3
          })
        ]) : Y("", !0),
        $.showInteractive ? Ye($.$slots, "control-interactive", { key: 2 }, () => [
          $.showInteractive ? (b(), ue(Wi, {
            key: 0,
            class: "vue-flow__controls-interactive",
            onClick: x
          }, {
            default: le(() => [
              p.value ? Ye($.$slots, "icon-unlock", { key: 0 }, () => [
                (b(), ue(kn(f(zO))))
              ]) : Y("", !0),
              p.value ? Y("", !0) : Ye($.$slots, "icon-lock", { key: 1 }, () => [
                (b(), ue(kn(f(PO))))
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
var qO = { value: () => {
} };
function $u() {
  for (var e = 0, t = arguments.length, n = {}, i; e < t; ++e) {
    if (!(i = arguments[e] + "") || i in n || /[\s.]/.test(i)) throw new Error("illegal type: " + i);
    n[i] = [];
  }
  return new lr(n);
}
function lr(e) {
  this._ = e;
}
function WO(e, t) {
  return e.trim().split(/^|\s+/).map(function(n) {
    var i = "", o = n.indexOf(".");
    if (o >= 0 && (i = n.slice(o + 1), n = n.slice(0, o)), n && !t.hasOwnProperty(n)) throw new Error("unknown type: " + n);
    return { type: n, name: i };
  });
}
lr.prototype = $u.prototype = {
  constructor: lr,
  on: function(e, t) {
    var n = this._, i = WO(e + "", n), o, r = -1, s = i.length;
    if (arguments.length < 2) {
      for (; ++r < s; ) if ((o = (e = i[r]).type) && (o = jO(n[o], e.name))) return o;
      return;
    }
    if (t != null && typeof t != "function") throw new Error("invalid callback: " + t);
    for (; ++r < s; )
      if (o = (e = i[r]).type) n[o] = wf(n[o], e.name, t);
      else if (t == null) for (o in n) n[o] = wf(n[o], e.name, null);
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
function jO(e, t) {
  for (var n = 0, i = e.length, o; n < i; ++n)
    if ((o = e[n]).name === t)
      return o.value;
}
function wf(e, t, n) {
  for (var i = 0, o = e.length; i < o; ++i)
    if (e[i].name === t) {
      e[i] = qO, e = e.slice(0, i).concat(e.slice(i + 1));
      break;
    }
  return n != null && e.push({ name: t, value: n }), e;
}
var xl = "http://www.w3.org/1999/xhtml";
const bf = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: xl,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};
function cs(e) {
  var t = e += "", n = t.indexOf(":");
  return n >= 0 && (t = e.slice(0, n)) !== "xmlns" && (e = e.slice(n + 1)), bf.hasOwnProperty(t) ? { space: bf[t], local: e } : e;
}
function GO(e) {
  return function() {
    var t = this.ownerDocument, n = this.namespaceURI;
    return n === xl && t.documentElement.namespaceURI === xl ? t.createElement(e) : t.createElementNS(n, e);
  };
}
function YO(e) {
  return function() {
    return this.ownerDocument.createElementNS(e.space, e.local);
  };
}
function Fv(e) {
  var t = cs(e);
  return (t.local ? YO : GO)(t);
}
function XO() {
}
function Eu(e) {
  return e == null ? XO : function() {
    return this.querySelector(e);
  };
}
function KO(e) {
  typeof e != "function" && (e = Eu(e));
  for (var t = this._groups, n = t.length, i = new Array(n), o = 0; o < n; ++o)
    for (var r = t[o], s = r.length, a = i[o] = new Array(s), l, c, u = 0; u < s; ++u)
      (l = r[u]) && (c = e.call(l, l.__data__, u, r)) && ("__data__" in l && (c.__data__ = l.__data__), a[u] = c);
  return new bt(i, this._parents);
}
function ZO(e) {
  return e == null ? [] : Array.isArray(e) ? e : Array.from(e);
}
function JO() {
  return [];
}
function zv(e) {
  return e == null ? JO : function() {
    return this.querySelectorAll(e);
  };
}
function QO(e) {
  return function() {
    return ZO(e.apply(this, arguments));
  };
}
function eA(e) {
  typeof e == "function" ? e = QO(e) : e = zv(e);
  for (var t = this._groups, n = t.length, i = [], o = [], r = 0; r < n; ++r)
    for (var s = t[r], a = s.length, l, c = 0; c < a; ++c)
      (l = s[c]) && (i.push(e.call(l, l.__data__, c, s)), o.push(l));
  return new bt(i, o);
}
function Hv(e) {
  return function() {
    return this.matches(e);
  };
}
function Uv(e) {
  return function(t) {
    return t.matches(e);
  };
}
var tA = Array.prototype.find;
function nA(e) {
  return function() {
    return tA.call(this.children, e);
  };
}
function oA() {
  return this.firstElementChild;
}
function iA(e) {
  return this.select(e == null ? oA : nA(typeof e == "function" ? e : Uv(e)));
}
var rA = Array.prototype.filter;
function sA() {
  return Array.from(this.children);
}
function aA(e) {
  return function() {
    return rA.call(this.children, e);
  };
}
function lA(e) {
  return this.selectAll(e == null ? sA : aA(typeof e == "function" ? e : Uv(e)));
}
function uA(e) {
  typeof e != "function" && (e = Hv(e));
  for (var t = this._groups, n = t.length, i = new Array(n), o = 0; o < n; ++o)
    for (var r = t[o], s = r.length, a = i[o] = [], l, c = 0; c < s; ++c)
      (l = r[c]) && e.call(l, l.__data__, c, r) && a.push(l);
  return new bt(i, this._parents);
}
function qv(e) {
  return new Array(e.length);
}
function cA() {
  return new bt(this._enter || this._groups.map(qv), this._parents);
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
function dA(e) {
  return function() {
    return e;
  };
}
function fA(e, t, n, i, o, r) {
  for (var s = 0, a, l = t.length, c = r.length; s < c; ++s)
    (a = t[s]) ? (a.__data__ = r[s], i[s] = a) : n[s] = new Vr(e, r[s]);
  for (; s < l; ++s)
    (a = t[s]) && (o[s] = a);
}
function pA(e, t, n, i, o, r, s) {
  var a, l, c = /* @__PURE__ */ new Map(), u = t.length, d = r.length, p = new Array(u), h;
  for (a = 0; a < u; ++a)
    (l = t[a]) && (p[a] = h = s.call(l, l.__data__, a, t) + "", c.has(h) ? o[a] = l : c.set(h, l));
  for (a = 0; a < d; ++a)
    h = s.call(e, r[a], a, r) + "", (l = c.get(h)) ? (i[a] = l, l.__data__ = r[a], c.delete(h)) : n[a] = new Vr(e, r[a]);
  for (a = 0; a < u; ++a)
    (l = t[a]) && c.get(p[a]) === l && (o[a] = l);
}
function hA(e) {
  return e.__data__;
}
function vA(e, t) {
  if (!arguments.length) return Array.from(this, hA);
  var n = t ? pA : fA, i = this._parents, o = this._groups;
  typeof e != "function" && (e = dA(e));
  for (var r = o.length, s = new Array(r), a = new Array(r), l = new Array(r), c = 0; c < r; ++c) {
    var u = i[c], d = o[c], p = d.length, h = gA(e.call(u, u && u.__data__, c, i)), y = h.length, k = a[c] = new Array(y), g = s[c] = new Array(y), E = l[c] = new Array(p);
    n(u, d, k, g, E, h, t);
    for (var x = 0, $ = 0, m, I; x < y; ++x)
      if (m = k[x]) {
        for (x >= $ && ($ = x + 1); !(I = g[$]) && ++$ < y; ) ;
        m._next = I || null;
      }
  }
  return s = new bt(s, i), s._enter = a, s._exit = l, s;
}
function gA(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function mA() {
  return new bt(this._exit || this._groups.map(qv), this._parents);
}
function yA(e, t, n) {
  var i = this.enter(), o = this, r = this.exit();
  return typeof e == "function" ? (i = e(i), i && (i = i.selection())) : i = i.append(e + ""), t != null && (o = t(o), o && (o = o.selection())), n == null ? r.remove() : n(r), i && o ? i.merge(o).order() : o;
}
function wA(e) {
  for (var t = e.selection ? e.selection() : e, n = this._groups, i = t._groups, o = n.length, r = i.length, s = Math.min(o, r), a = new Array(o), l = 0; l < s; ++l)
    for (var c = n[l], u = i[l], d = c.length, p = a[l] = new Array(d), h, y = 0; y < d; ++y)
      (h = c[y] || u[y]) && (p[y] = h);
  for (; l < o; ++l)
    a[l] = n[l];
  return new bt(a, this._parents);
}
function bA() {
  for (var e = this._groups, t = -1, n = e.length; ++t < n; )
    for (var i = e[t], o = i.length - 1, r = i[o], s; --o >= 0; )
      (s = i[o]) && (r && s.compareDocumentPosition(r) ^ 4 && r.parentNode.insertBefore(s, r), r = s);
  return this;
}
function kA(e) {
  e || (e = _A);
  function t(d, p) {
    return d && p ? e(d.__data__, p.__data__) : !d - !p;
  }
  for (var n = this._groups, i = n.length, o = new Array(i), r = 0; r < i; ++r) {
    for (var s = n[r], a = s.length, l = o[r] = new Array(a), c, u = 0; u < a; ++u)
      (c = s[u]) && (l[u] = c);
    l.sort(t);
  }
  return new bt(o, this._parents).order();
}
function _A(e, t) {
  return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function $A() {
  var e = arguments[0];
  return arguments[0] = this, e.apply(null, arguments), this;
}
function EA() {
  return Array.from(this);
}
function xA() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var i = e[t], o = 0, r = i.length; o < r; ++o) {
      var s = i[o];
      if (s) return s;
    }
  return null;
}
function SA() {
  let e = 0;
  for (const t of this) ++e;
  return e;
}
function CA() {
  return !this.node();
}
function NA(e) {
  for (var t = this._groups, n = 0, i = t.length; n < i; ++n)
    for (var o = t[n], r = 0, s = o.length, a; r < s; ++r)
      (a = o[r]) && e.call(a, a.__data__, r, o);
  return this;
}
function IA(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function MA(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function TA(e, t) {
  return function() {
    this.setAttribute(e, t);
  };
}
function OA(e, t) {
  return function() {
    this.setAttributeNS(e.space, e.local, t);
  };
}
function AA(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttribute(e) : this.setAttribute(e, n);
  };
}
function RA(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttributeNS(e.space, e.local) : this.setAttributeNS(e.space, e.local, n);
  };
}
function DA(e, t) {
  var n = cs(e);
  if (arguments.length < 2) {
    var i = this.node();
    return n.local ? i.getAttributeNS(n.space, n.local) : i.getAttribute(n);
  }
  return this.each((t == null ? n.local ? MA : IA : typeof t == "function" ? n.local ? RA : AA : n.local ? OA : TA)(n, t));
}
function Wv(e) {
  return e.ownerDocument && e.ownerDocument.defaultView || e.document && e || e.defaultView;
}
function PA(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function LA(e, t, n) {
  return function() {
    this.style.setProperty(e, t, n);
  };
}
function BA(e, t, n) {
  return function() {
    var i = t.apply(this, arguments);
    i == null ? this.style.removeProperty(e) : this.style.setProperty(e, i, n);
  };
}
function VA(e, t, n) {
  return arguments.length > 1 ? this.each((t == null ? PA : typeof t == "function" ? BA : LA)(e, t, n ?? "")) : fo(this.node(), e);
}
function fo(e, t) {
  return e.style.getPropertyValue(t) || Wv(e).getComputedStyle(e, null).getPropertyValue(t);
}
function FA(e) {
  return function() {
    delete this[e];
  };
}
function zA(e, t) {
  return function() {
    this[e] = t;
  };
}
function HA(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? delete this[e] : this[e] = n;
  };
}
function UA(e, t) {
  return arguments.length > 1 ? this.each((t == null ? FA : typeof t == "function" ? HA : zA)(e, t)) : this.node()[e];
}
function jv(e) {
  return e.trim().split(/^|\s+/);
}
function xu(e) {
  return e.classList || new Gv(e);
}
function Gv(e) {
  this._node = e, this._names = jv(e.getAttribute("class") || "");
}
Gv.prototype = {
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
function Yv(e, t) {
  for (var n = xu(e), i = -1, o = t.length; ++i < o; ) n.add(t[i]);
}
function Xv(e, t) {
  for (var n = xu(e), i = -1, o = t.length; ++i < o; ) n.remove(t[i]);
}
function qA(e) {
  return function() {
    Yv(this, e);
  };
}
function WA(e) {
  return function() {
    Xv(this, e);
  };
}
function jA(e, t) {
  return function() {
    (t.apply(this, arguments) ? Yv : Xv)(this, e);
  };
}
function GA(e, t) {
  var n = jv(e + "");
  if (arguments.length < 2) {
    for (var i = xu(this.node()), o = -1, r = n.length; ++o < r; ) if (!i.contains(n[o])) return !1;
    return !0;
  }
  return this.each((typeof t == "function" ? jA : t ? qA : WA)(n, t));
}
function YA() {
  this.textContent = "";
}
function XA(e) {
  return function() {
    this.textContent = e;
  };
}
function KA(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.textContent = t ?? "";
  };
}
function ZA(e) {
  return arguments.length ? this.each(e == null ? YA : (typeof e == "function" ? KA : XA)(e)) : this.node().textContent;
}
function JA() {
  this.innerHTML = "";
}
function QA(e) {
  return function() {
    this.innerHTML = e;
  };
}
function eR(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.innerHTML = t ?? "";
  };
}
function tR(e) {
  return arguments.length ? this.each(e == null ? JA : (typeof e == "function" ? eR : QA)(e)) : this.node().innerHTML;
}
function nR() {
  this.nextSibling && this.parentNode.appendChild(this);
}
function oR() {
  return this.each(nR);
}
function iR() {
  this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function rR() {
  return this.each(iR);
}
function sR(e) {
  var t = typeof e == "function" ? e : Fv(e);
  return this.select(function() {
    return this.appendChild(t.apply(this, arguments));
  });
}
function aR() {
  return null;
}
function lR(e, t) {
  var n = typeof e == "function" ? e : Fv(e), i = t == null ? aR : typeof t == "function" ? t : Eu(t);
  return this.select(function() {
    return this.insertBefore(n.apply(this, arguments), i.apply(this, arguments) || null);
  });
}
function uR() {
  var e = this.parentNode;
  e && e.removeChild(this);
}
function cR() {
  return this.each(uR);
}
function dR() {
  var e = this.cloneNode(!1), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function fR() {
  var e = this.cloneNode(!0), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function pR(e) {
  return this.select(e ? fR : dR);
}
function hR(e) {
  return arguments.length ? this.property("__data__", e) : this.node().__data__;
}
function vR(e) {
  return function(t) {
    e.call(this, t, this.__data__);
  };
}
function gR(e) {
  return e.trim().split(/^|\s+/).map(function(t) {
    var n = "", i = t.indexOf(".");
    return i >= 0 && (n = t.slice(i + 1), t = t.slice(0, i)), { type: t, name: n };
  });
}
function mR(e) {
  return function() {
    var t = this.__on;
    if (t) {
      for (var n = 0, i = -1, o = t.length, r; n < o; ++n)
        r = t[n], (!e.type || r.type === e.type) && r.name === e.name ? this.removeEventListener(r.type, r.listener, r.options) : t[++i] = r;
      ++i ? t.length = i : delete this.__on;
    }
  };
}
function yR(e, t, n) {
  return function() {
    var i = this.__on, o, r = vR(t);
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
function wR(e, t, n) {
  var i = gR(e + ""), o, r = i.length, s;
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
  for (a = t ? yR : mR, o = 0; o < r; ++o) this.each(a(i[o], t, n));
  return this;
}
function Kv(e, t, n) {
  var i = Wv(e), o = i.CustomEvent;
  typeof o == "function" ? o = new o(t, n) : (o = i.document.createEvent("Event"), n ? (o.initEvent(t, n.bubbles, n.cancelable), o.detail = n.detail) : o.initEvent(t, !1, !1)), e.dispatchEvent(o);
}
function bR(e, t) {
  return function() {
    return Kv(this, e, t);
  };
}
function kR(e, t) {
  return function() {
    return Kv(this, e, t.apply(this, arguments));
  };
}
function _R(e, t) {
  return this.each((typeof t == "function" ? kR : bR)(e, t));
}
function* $R() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var i = e[t], o = 0, r = i.length, s; o < r; ++o)
      (s = i[o]) && (yield s);
}
var Zv = [null];
function bt(e, t) {
  this._groups = e, this._parents = t;
}
function bi() {
  return new bt([[document.documentElement]], Zv);
}
function ER() {
  return this;
}
bt.prototype = bi.prototype = {
  constructor: bt,
  select: KO,
  selectAll: eA,
  selectChild: iA,
  selectChildren: lA,
  filter: uA,
  data: vA,
  enter: cA,
  exit: mA,
  join: yA,
  merge: wA,
  selection: ER,
  order: bA,
  sort: kA,
  call: $A,
  nodes: EA,
  node: xA,
  size: SA,
  empty: CA,
  each: NA,
  attr: DA,
  style: VA,
  property: UA,
  classed: GA,
  text: ZA,
  html: tR,
  raise: oR,
  lower: rR,
  append: sR,
  insert: lR,
  remove: cR,
  clone: pR,
  datum: hR,
  on: wR,
  dispatch: _R,
  [Symbol.iterator]: $R
};
function _n(e) {
  return typeof e == "string" ? new bt([[document.querySelector(e)]], [document.documentElement]) : new bt([[e]], Zv);
}
function xR(e) {
  let t;
  for (; t = e.sourceEvent; ) e = t;
  return e;
}
function yn(e, t) {
  if (e = xR(e), t === void 0 && (t = e.currentTarget), t) {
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
function SR(e) {
  var t = e.document.documentElement, n = _n(e).on("dragstart.drag", Cl, Sl);
  "onselectstart" in t ? n.on("selectstart.drag", Cl, Sl) : (t.__noselect = t.style.MozUserSelect, t.style.MozUserSelect = "none");
}
function CR(e, t) {
  var n = e.document.documentElement, i = _n(e).on("dragstart.drag", null);
  t && (i.on("click.drag", Cl, Sl), setTimeout(function() {
    i.on("click.drag", null);
  }, 0)), "onselectstart" in n ? i.on("selectstart.drag", null) : (n.style.MozUserSelect = n.__noselect, delete n.__noselect);
}
function Su(e, t, n) {
  e.prototype = t.prototype = n, n.constructor = e;
}
function Jv(e, t) {
  var n = Object.create(e.prototype);
  for (var i in t) n[i] = t[i];
  return n;
}
function ki() {
}
var ui = 0.7, Fr = 1 / ui, ro = "\\s*([+-]?\\d+)\\s*", ci = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", Wt = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", NR = /^#([0-9a-f]{3,8})$/, IR = new RegExp(`^rgb\\(${ro},${ro},${ro}\\)$`), MR = new RegExp(`^rgb\\(${Wt},${Wt},${Wt}\\)$`), TR = new RegExp(`^rgba\\(${ro},${ro},${ro},${ci}\\)$`), OR = new RegExp(`^rgba\\(${Wt},${Wt},${Wt},${ci}\\)$`), AR = new RegExp(`^hsl\\(${ci},${Wt},${Wt}\\)$`), RR = new RegExp(`^hsla\\(${ci},${Wt},${Wt},${ci}\\)$`), kf = {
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
Su(ki, di, {
  copy(e) {
    return Object.assign(new this.constructor(), this, e);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: _f,
  // Deprecated! Use color.formatHex.
  formatHex: _f,
  formatHex8: DR,
  formatHsl: PR,
  formatRgb: $f,
  toString: $f
});
function _f() {
  return this.rgb().formatHex();
}
function DR() {
  return this.rgb().formatHex8();
}
function PR() {
  return Qv(this).formatHsl();
}
function $f() {
  return this.rgb().formatRgb();
}
function di(e) {
  var t, n;
  return e = (e + "").trim().toLowerCase(), (t = NR.exec(e)) ? (n = t[1].length, t = parseInt(t[1], 16), n === 6 ? Ef(t) : n === 3 ? new yt(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : n === 8 ? ji(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : n === 4 ? ji(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = IR.exec(e)) ? new yt(t[1], t[2], t[3], 1) : (t = MR.exec(e)) ? new yt(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = TR.exec(e)) ? ji(t[1], t[2], t[3], t[4]) : (t = OR.exec(e)) ? ji(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = AR.exec(e)) ? Cf(t[1], t[2] / 100, t[3] / 100, 1) : (t = RR.exec(e)) ? Cf(t[1], t[2] / 100, t[3] / 100, t[4]) : kf.hasOwnProperty(e) ? Ef(kf[e]) : e === "transparent" ? new yt(NaN, NaN, NaN, 0) : null;
}
function Ef(e) {
  return new yt(e >> 16 & 255, e >> 8 & 255, e & 255, 1);
}
function ji(e, t, n, i) {
  return i <= 0 && (e = t = n = NaN), new yt(e, t, n, i);
}
function LR(e) {
  return e instanceof ki || (e = di(e)), e ? (e = e.rgb(), new yt(e.r, e.g, e.b, e.opacity)) : new yt();
}
function Nl(e, t, n, i) {
  return arguments.length === 1 ? LR(e) : new yt(e, t, n, i ?? 1);
}
function yt(e, t, n, i) {
  this.r = +e, this.g = +t, this.b = +n, this.opacity = +i;
}
Su(yt, Nl, Jv(ki, {
  brighter(e) {
    return e = e == null ? Fr : Math.pow(Fr, e), new yt(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? ui : Math.pow(ui, e), new yt(this.r * e, this.g * e, this.b * e, this.opacity);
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
  hex: xf,
  // Deprecated! Use color.formatHex.
  formatHex: xf,
  formatHex8: BR,
  formatRgb: Sf,
  toString: Sf
}));
function xf() {
  return `#${Dn(this.r)}${Dn(this.g)}${Dn(this.b)}`;
}
function BR() {
  return `#${Dn(this.r)}${Dn(this.g)}${Dn(this.b)}${Dn((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function Sf() {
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
function Cf(e, t, n, i) {
  return i <= 0 ? e = t = n = NaN : n <= 0 || n >= 1 ? e = t = NaN : t <= 0 && (e = NaN), new It(e, t, n, i);
}
function Qv(e) {
  if (e instanceof It) return new It(e.h, e.s, e.l, e.opacity);
  if (e instanceof ki || (e = di(e)), !e) return new It();
  if (e instanceof It) return e;
  e = e.rgb();
  var t = e.r / 255, n = e.g / 255, i = e.b / 255, o = Math.min(t, n, i), r = Math.max(t, n, i), s = NaN, a = r - o, l = (r + o) / 2;
  return a ? (t === r ? s = (n - i) / a + (n < i) * 6 : n === r ? s = (i - t) / a + 2 : s = (t - n) / a + 4, a /= l < 0.5 ? r + o : 2 - r - o, s *= 60) : a = l > 0 && l < 1 ? 0 : s, new It(s, a, l, e.opacity);
}
function VR(e, t, n, i) {
  return arguments.length === 1 ? Qv(e) : new It(e, t, n, i ?? 1);
}
function It(e, t, n, i) {
  this.h = +e, this.s = +t, this.l = +n, this.opacity = +i;
}
Su(It, VR, Jv(ki, {
  brighter(e) {
    return e = e == null ? Fr : Math.pow(Fr, e), new It(this.h, this.s, this.l * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? ui : Math.pow(ui, e), new It(this.h, this.s, this.l * e, this.opacity);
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
    return new It(Nf(this.h), Gi(this.s), Gi(this.l), zr(this.opacity));
  },
  displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
  },
  formatHsl() {
    const e = zr(this.opacity);
    return `${e === 1 ? "hsl(" : "hsla("}${Nf(this.h)}, ${Gi(this.s) * 100}%, ${Gi(this.l) * 100}%${e === 1 ? ")" : `, ${e})`}`;
  }
}));
function Nf(e) {
  return e = (e || 0) % 360, e < 0 ? e + 360 : e;
}
function Gi(e) {
  return Math.max(0, Math.min(1, e || 0));
}
function qa(e, t, n) {
  return (e < 60 ? t + (n - t) * e / 60 : e < 180 ? n : e < 240 ? t + (n - t) * (240 - e) / 60 : t) * 255;
}
const eg = (e) => () => e;
function FR(e, t) {
  return function(n) {
    return e + n * t;
  };
}
function zR(e, t, n) {
  return e = Math.pow(e, n), t = Math.pow(t, n) - e, n = 1 / n, function(i) {
    return Math.pow(e + i * t, n);
  };
}
function HR(e) {
  return (e = +e) == 1 ? tg : function(t, n) {
    return n - t ? zR(t, n, e) : eg(isNaN(t) ? n : t);
  };
}
function tg(e, t) {
  var n = t - e;
  return n ? FR(e, n) : eg(isNaN(e) ? t : e);
}
const If = (function e(t) {
  var n = HR(t);
  function i(o, r) {
    var s = n((o = Nl(o)).r, (r = Nl(r)).r), a = n(o.g, r.g), l = n(o.b, r.b), c = tg(o.opacity, r.opacity);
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
function UR(e) {
  return function() {
    return e;
  };
}
function qR(e) {
  return function(t) {
    return e(t) + "";
  };
}
function WR(e, t) {
  var n = Il.lastIndex = Wa.lastIndex = 0, i, o, r, s = -1, a = [], l = [];
  for (e = e + "", t = t + ""; (i = Il.exec(e)) && (o = Wa.exec(t)); )
    (r = o.index) > n && (r = t.slice(n, r), a[s] ? a[s] += r : a[++s] = r), (i = i[0]) === (o = o[0]) ? a[s] ? a[s] += o : a[++s] = o : (a[++s] = null, l.push({ i: s, x: bn(i, o) })), n = Wa.lastIndex;
  return n < t.length && (r = t.slice(n), a[s] ? a[s] += r : a[++s] = r), a.length < 2 ? l[0] ? qR(l[0].x) : UR(t) : (t = l.length, function(c) {
    for (var u = 0, d; u < t; ++u) a[(d = l[u]).i] = d.x(c);
    return a.join("");
  });
}
var Mf = 180 / Math.PI, Ml = {
  translateX: 0,
  translateY: 0,
  rotate: 0,
  skewX: 0,
  scaleX: 1,
  scaleY: 1
};
function ng(e, t, n, i, o, r) {
  var s, a, l;
  return (s = Math.sqrt(e * e + t * t)) && (e /= s, t /= s), (l = e * n + t * i) && (n -= e * l, i -= t * l), (a = Math.sqrt(n * n + i * i)) && (n /= a, i /= a, l /= a), e * i < t * n && (e = -e, t = -t, l = -l, s = -s), {
    translateX: o,
    translateY: r,
    rotate: Math.atan2(t, e) * Mf,
    skewX: Math.atan(l) * Mf,
    scaleX: s,
    scaleY: a
  };
}
var Yi;
function jR(e) {
  const t = new (typeof DOMMatrix == "function" ? DOMMatrix : WebKitCSSMatrix)(e + "");
  return t.isIdentity ? Ml : ng(t.a, t.b, t.c, t.d, t.e, t.f);
}
function GR(e) {
  return e == null || (Yi || (Yi = document.createElementNS("http://www.w3.org/2000/svg", "g")), Yi.setAttribute("transform", e), !(e = Yi.transform.baseVal.consolidate())) ? Ml : (e = e.matrix, ng(e.a, e.b, e.c, e.d, e.e, e.f));
}
function og(e, t, n, i) {
  function o(c) {
    return c.length ? c.pop() + " " : "";
  }
  function r(c, u, d, p, h, y) {
    if (c !== d || u !== p) {
      var k = h.push("translate(", null, t, null, n);
      y.push({ i: k - 4, x: bn(c, d) }, { i: k - 2, x: bn(u, p) });
    } else (d || p) && h.push("translate(" + d + t + p + n);
  }
  function s(c, u, d, p) {
    c !== u ? (c - u > 180 ? u += 360 : u - c > 180 && (c += 360), p.push({ i: d.push(o(d) + "rotate(", null, i) - 2, x: bn(c, u) })) : u && d.push(o(d) + "rotate(" + u + i);
  }
  function a(c, u, d, p) {
    c !== u ? p.push({ i: d.push(o(d) + "skewX(", null, i) - 2, x: bn(c, u) }) : u && d.push(o(d) + "skewX(" + u + i);
  }
  function l(c, u, d, p, h, y) {
    if (c !== d || u !== p) {
      var k = h.push(o(h) + "scale(", null, ",", null, ")");
      y.push({ i: k - 4, x: bn(c, d) }, { i: k - 2, x: bn(u, p) });
    } else (d !== 1 || p !== 1) && h.push(o(h) + "scale(" + d + "," + p + ")");
  }
  return function(c, u) {
    var d = [], p = [];
    return c = e(c), u = e(u), r(c.translateX, c.translateY, u.translateX, u.translateY, d, p), s(c.rotate, u.rotate, d, p), a(c.skewX, u.skewX, d, p), l(c.scaleX, c.scaleY, u.scaleX, u.scaleY, d, p), c = u = null, function(h) {
      for (var y = -1, k = p.length, g; ++y < k; ) d[(g = p[y]).i] = g.x(h);
      return d.join("");
    };
  };
}
var YR = og(jR, "px, ", "px)", "deg)"), XR = og(GR, ", ", ")", ")"), KR = 1e-12;
function Tf(e) {
  return ((e = Math.exp(e)) + 1 / e) / 2;
}
function ZR(e) {
  return ((e = Math.exp(e)) - 1 / e) / 2;
}
function JR(e) {
  return ((e = Math.exp(2 * e)) - 1) / (e + 1);
}
const QR = (function e(t, n, i) {
  function o(r, s) {
    var a = r[0], l = r[1], c = r[2], u = s[0], d = s[1], p = s[2], h = u - a, y = d - l, k = h * h + y * y, g, E;
    if (k < KR)
      E = Math.log(p / c) / t, g = function(P) {
        return [
          a + P * h,
          l + P * y,
          c * Math.exp(t * P * E)
        ];
      };
    else {
      var x = Math.sqrt(k), $ = (p * p - c * c + i * k) / (2 * c * n * x), m = (p * p - c * c - i * k) / (2 * p * n * x), I = Math.log(Math.sqrt($ * $ + 1) - $), w = Math.log(Math.sqrt(m * m + 1) - m);
      E = (w - I) / t, g = function(P) {
        var M = P * E, D = Tf(I), R = c / (n * x) * (D * JR(t * M + I) - ZR(I));
        return [
          a + R * h,
          l + R * y,
          c * D / Tf(t * M + I)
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
var po = 0, Ro = 0, Co = 0, ig = 1e3, Hr, Do, Ur = 0, qn = 0, ds = 0, fi = typeof performance == "object" && performance.now ? performance : Date, rg = typeof window == "object" && window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : function(e) {
  setTimeout(e, 17);
};
function Cu() {
  return qn || (rg(eD), qn = fi.now() + ds);
}
function eD() {
  qn = 0;
}
function qr() {
  this._call = this._time = this._next = null;
}
qr.prototype = sg.prototype = {
  constructor: qr,
  restart: function(e, t, n) {
    if (typeof e != "function") throw new TypeError("callback is not a function");
    n = (n == null ? Cu() : +n) + (t == null ? 0 : +t), !this._next && Do !== this && (Do ? Do._next = this : Hr = this, Do = this), this._call = e, this._time = n, Tl();
  },
  stop: function() {
    this._call && (this._call = null, this._time = 1 / 0, Tl());
  }
};
function sg(e, t, n) {
  var i = new qr();
  return i.restart(e, t, n), i;
}
function tD() {
  Cu(), ++po;
  for (var e = Hr, t; e; )
    (t = qn - e._time) >= 0 && e._call.call(void 0, t), e = e._next;
  --po;
}
function Of() {
  qn = (Ur = fi.now()) + ds, po = Ro = 0;
  try {
    tD();
  } finally {
    po = 0, oD(), qn = 0;
  }
}
function nD() {
  var e = fi.now(), t = e - Ur;
  t > ig && (ds -= t, Ur = e);
}
function oD() {
  for (var e, t = Hr, n, i = 1 / 0; t; )
    t._call ? (i > t._time && (i = t._time), e = t, t = t._next) : (n = t._next, t._next = null, t = e ? e._next = n : Hr = n);
  Do = e, Tl(i);
}
function Tl(e) {
  if (!po) {
    Ro && (Ro = clearTimeout(Ro));
    var t = e - qn;
    t > 24 ? (e < 1 / 0 && (Ro = setTimeout(Of, e - fi.now() - ds)), Co && (Co = clearInterval(Co))) : (Co || (Ur = fi.now(), Co = setInterval(nD, ig)), po = 1, rg(Of));
  }
}
function Af(e, t, n) {
  var i = new qr();
  return t = t == null ? 0 : +t, i.restart((o) => {
    i.stop(), e(o + t);
  }, t, n), i;
}
var iD = $u("start", "end", "cancel", "interrupt"), rD = [], ag = 0, Rf = 1, Ol = 2, ur = 3, Df = 4, Al = 5, cr = 6;
function fs(e, t, n, i, o, r) {
  var s = e.__transition;
  if (!s) e.__transition = {};
  else if (n in s) return;
  sD(e, n, {
    name: t,
    index: i,
    // For context during callback.
    group: o,
    // For context during callback.
    on: iD,
    tween: rD,
    time: r.time,
    delay: r.delay,
    duration: r.duration,
    ease: r.ease,
    timer: null,
    state: ag
  });
}
function Nu(e, t) {
  var n = At(e, t);
  if (n.state > ag) throw new Error("too late; already scheduled");
  return n;
}
function Xt(e, t) {
  var n = At(e, t);
  if (n.state > ur) throw new Error("too late; already running");
  return n;
}
function At(e, t) {
  var n = e.__transition;
  if (!n || !(n = n[t])) throw new Error("transition not found");
  return n;
}
function sD(e, t, n) {
  var i = e.__transition, o;
  i[t] = n, n.timer = sg(r, 0, n.time);
  function r(c) {
    n.state = Rf, n.timer.restart(s, n.delay, n.time), n.delay <= c && s(c - n.delay);
  }
  function s(c) {
    var u, d, p, h;
    if (n.state !== Rf) return l();
    for (u in i)
      if (h = i[u], h.name === n.name) {
        if (h.state === ur) return Af(s);
        h.state === Df ? (h.state = cr, h.timer.stop(), h.on.call("interrupt", e, e.__data__, h.index, h.group), delete i[u]) : +u < t && (h.state = cr, h.timer.stop(), h.on.call("cancel", e, e.__data__, h.index, h.group), delete i[u]);
      }
    if (Af(function() {
      n.state === ur && (n.state = Df, n.timer.restart(a, n.delay, n.time), a(c));
    }), n.state = Ol, n.on.call("start", e, e.__data__, n.index, n.group), n.state === Ol) {
      for (n.state = ur, o = new Array(p = n.tween.length), u = 0, d = -1; u < p; ++u)
        (h = n.tween[u].value.call(e, e.__data__, n.index, n.group)) && (o[++d] = h);
      o.length = d + 1;
    }
  }
  function a(c) {
    for (var u = c < n.duration ? n.ease.call(null, c / n.duration) : (n.timer.restart(l), n.state = Al, 1), d = -1, p = o.length; ++d < p; )
      o[d].call(e, u);
    n.state === Al && (n.on.call("end", e, e.__data__, n.index, n.group), l());
  }
  function l() {
    n.state = cr, n.timer.stop(), delete i[t];
    for (var c in i) return;
    delete e.__transition;
  }
}
function dr(e, t) {
  var n = e.__transition, i, o, r = !0, s;
  if (n) {
    t = t == null ? null : t + "";
    for (s in n) {
      if ((i = n[s]).name !== t) {
        r = !1;
        continue;
      }
      o = i.state > Ol && i.state < Al, i.state = cr, i.timer.stop(), i.on.call(o ? "interrupt" : "cancel", e, e.__data__, i.index, i.group), delete n[s];
    }
    r && delete e.__transition;
  }
}
function aD(e) {
  return this.each(function() {
    dr(this, e);
  });
}
function lD(e, t) {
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
function uD(e, t, n) {
  var i, o;
  if (typeof n != "function") throw new Error();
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
function cD(e, t) {
  var n = this._id;
  if (e += "", arguments.length < 2) {
    for (var i = At(this.node(), n).tween, o = 0, r = i.length, s; o < r; ++o)
      if ((s = i[o]).name === e)
        return s.value;
    return null;
  }
  return this.each((t == null ? lD : uD)(n, e, t));
}
function Iu(e, t, n) {
  var i = e._id;
  return e.each(function() {
    var o = Xt(this, i);
    (o.value || (o.value = {}))[t] = n.apply(this, arguments);
  }), function(o) {
    return At(o, i).value[t];
  };
}
function lg(e, t) {
  var n;
  return (typeof t == "number" ? bn : t instanceof di ? If : (n = di(t)) ? (t = n, If) : WR)(e, t);
}
function dD(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function fD(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function pD(e, t, n) {
  var i, o = n + "", r;
  return function() {
    var s = this.getAttribute(e);
    return s === o ? null : s === i ? r : r = t(i = s, n);
  };
}
function hD(e, t, n) {
  var i, o = n + "", r;
  return function() {
    var s = this.getAttributeNS(e.space, e.local);
    return s === o ? null : s === i ? r : r = t(i = s, n);
  };
}
function vD(e, t, n) {
  var i, o, r;
  return function() {
    var s, a = n(this), l;
    return a == null ? void this.removeAttribute(e) : (s = this.getAttribute(e), l = a + "", s === l ? null : s === i && l === o ? r : (o = l, r = t(i = s, a)));
  };
}
function gD(e, t, n) {
  var i, o, r;
  return function() {
    var s, a = n(this), l;
    return a == null ? void this.removeAttributeNS(e.space, e.local) : (s = this.getAttributeNS(e.space, e.local), l = a + "", s === l ? null : s === i && l === o ? r : (o = l, r = t(i = s, a)));
  };
}
function mD(e, t) {
  var n = cs(e), i = n === "transform" ? XR : lg;
  return this.attrTween(e, typeof t == "function" ? (n.local ? gD : vD)(n, i, Iu(this, "attr." + e, t)) : t == null ? (n.local ? fD : dD)(n) : (n.local ? hD : pD)(n, i, t));
}
function yD(e, t) {
  return function(n) {
    this.setAttribute(e, t.call(this, n));
  };
}
function wD(e, t) {
  return function(n) {
    this.setAttributeNS(e.space, e.local, t.call(this, n));
  };
}
function bD(e, t) {
  var n, i;
  function o() {
    var r = t.apply(this, arguments);
    return r !== i && (n = (i = r) && wD(e, r)), n;
  }
  return o._value = t, o;
}
function kD(e, t) {
  var n, i;
  function o() {
    var r = t.apply(this, arguments);
    return r !== i && (n = (i = r) && yD(e, r)), n;
  }
  return o._value = t, o;
}
function _D(e, t) {
  var n = "attr." + e;
  if (arguments.length < 2) return (n = this.tween(n)) && n._value;
  if (t == null) return this.tween(n, null);
  if (typeof t != "function") throw new Error();
  var i = cs(e);
  return this.tween(n, (i.local ? bD : kD)(i, t));
}
function $D(e, t) {
  return function() {
    Nu(this, e).delay = +t.apply(this, arguments);
  };
}
function ED(e, t) {
  return t = +t, function() {
    Nu(this, e).delay = t;
  };
}
function xD(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? $D : ED)(t, e)) : At(this.node(), t).delay;
}
function SD(e, t) {
  return function() {
    Xt(this, e).duration = +t.apply(this, arguments);
  };
}
function CD(e, t) {
  return t = +t, function() {
    Xt(this, e).duration = t;
  };
}
function ND(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? SD : CD)(t, e)) : At(this.node(), t).duration;
}
function ID(e, t) {
  if (typeof t != "function") throw new Error();
  return function() {
    Xt(this, e).ease = t;
  };
}
function MD(e) {
  var t = this._id;
  return arguments.length ? this.each(ID(t, e)) : At(this.node(), t).ease;
}
function TD(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    if (typeof n != "function") throw new Error();
    Xt(this, e).ease = n;
  };
}
function OD(e) {
  if (typeof e != "function") throw new Error();
  return this.each(TD(this._id, e));
}
function AD(e) {
  typeof e != "function" && (e = Hv(e));
  for (var t = this._groups, n = t.length, i = new Array(n), o = 0; o < n; ++o)
    for (var r = t[o], s = r.length, a = i[o] = [], l, c = 0; c < s; ++c)
      (l = r[c]) && e.call(l, l.__data__, c, r) && a.push(l);
  return new un(i, this._parents, this._name, this._id);
}
function RD(e) {
  if (e._id !== this._id) throw new Error();
  for (var t = this._groups, n = e._groups, i = t.length, o = n.length, r = Math.min(i, o), s = new Array(i), a = 0; a < r; ++a)
    for (var l = t[a], c = n[a], u = l.length, d = s[a] = new Array(u), p, h = 0; h < u; ++h)
      (p = l[h] || c[h]) && (d[h] = p);
  for (; a < i; ++a)
    s[a] = t[a];
  return new un(s, this._parents, this._name, this._id);
}
function DD(e) {
  return (e + "").trim().split(/^|\s+/).every(function(t) {
    var n = t.indexOf(".");
    return n >= 0 && (t = t.slice(0, n)), !t || t === "start";
  });
}
function PD(e, t, n) {
  var i, o, r = DD(t) ? Nu : Xt;
  return function() {
    var s = r(this, e), a = s.on;
    a !== i && (o = (i = a).copy()).on(t, n), s.on = o;
  };
}
function LD(e, t) {
  var n = this._id;
  return arguments.length < 2 ? At(this.node(), n).on.on(e) : this.each(PD(n, e, t));
}
function BD(e) {
  return function() {
    var t = this.parentNode;
    for (var n in this.__transition) if (+n !== e) return;
    t && t.removeChild(this);
  };
}
function VD() {
  return this.on("end.remove", BD(this._id));
}
function FD(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = Eu(e));
  for (var i = this._groups, o = i.length, r = new Array(o), s = 0; s < o; ++s)
    for (var a = i[s], l = a.length, c = r[s] = new Array(l), u, d, p = 0; p < l; ++p)
      (u = a[p]) && (d = e.call(u, u.__data__, p, a)) && ("__data__" in u && (d.__data__ = u.__data__), c[p] = d, fs(c[p], t, n, p, c, At(u, n)));
  return new un(r, this._parents, t, n);
}
function zD(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = zv(e));
  for (var i = this._groups, o = i.length, r = [], s = [], a = 0; a < o; ++a)
    for (var l = i[a], c = l.length, u, d = 0; d < c; ++d)
      if (u = l[d]) {
        for (var p = e.call(u, u.__data__, d, l), h, y = At(u, n), k = 0, g = p.length; k < g; ++k)
          (h = p[k]) && fs(h, t, n, k, p, y);
        r.push(p), s.push(u);
      }
  return new un(r, s, t, n);
}
var HD = bi.prototype.constructor;
function UD() {
  return new HD(this._groups, this._parents);
}
function qD(e, t) {
  var n, i, o;
  return function() {
    var r = fo(this, e), s = (this.style.removeProperty(e), fo(this, e));
    return r === s ? null : r === n && s === i ? o : o = t(n = r, i = s);
  };
}
function ug(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function WD(e, t, n) {
  var i, o = n + "", r;
  return function() {
    var s = fo(this, e);
    return s === o ? null : s === i ? r : r = t(i = s, n);
  };
}
function jD(e, t, n) {
  var i, o, r;
  return function() {
    var s = fo(this, e), a = n(this), l = a + "";
    return a == null && (l = a = (this.style.removeProperty(e), fo(this, e))), s === l ? null : s === i && l === o ? r : (o = l, r = t(i = s, a));
  };
}
function GD(e, t) {
  var n, i, o, r = "style." + t, s = "end." + r, a;
  return function() {
    var l = Xt(this, e), c = l.on, u = l.value[r] == null ? a || (a = ug(t)) : void 0;
    (c !== n || o !== u) && (i = (n = c).copy()).on(s, o = u), l.on = i;
  };
}
function YD(e, t, n) {
  var i = (e += "") == "transform" ? YR : lg;
  return t == null ? this.styleTween(e, qD(e, i)).on("end.style." + e, ug(e)) : typeof t == "function" ? this.styleTween(e, jD(e, i, Iu(this, "style." + e, t))).each(GD(this._id, e)) : this.styleTween(e, WD(e, i, t), n).on("end.style." + e, null);
}
function XD(e, t, n) {
  return function(i) {
    this.style.setProperty(e, t.call(this, i), n);
  };
}
function KD(e, t, n) {
  var i, o;
  function r() {
    var s = t.apply(this, arguments);
    return s !== o && (i = (o = s) && XD(e, s, n)), i;
  }
  return r._value = t, r;
}
function ZD(e, t, n) {
  var i = "style." + (e += "");
  if (arguments.length < 2) return (i = this.tween(i)) && i._value;
  if (t == null) return this.tween(i, null);
  if (typeof t != "function") throw new Error();
  return this.tween(i, KD(e, t, n ?? ""));
}
function JD(e) {
  return function() {
    this.textContent = e;
  };
}
function QD(e) {
  return function() {
    var t = e(this);
    this.textContent = t ?? "";
  };
}
function e3(e) {
  return this.tween("text", typeof e == "function" ? QD(Iu(this, "text", e)) : JD(e == null ? "" : e + ""));
}
function t3(e) {
  return function(t) {
    this.textContent = e.call(this, t);
  };
}
function n3(e) {
  var t, n;
  function i() {
    var o = e.apply(this, arguments);
    return o !== n && (t = (n = o) && t3(o)), t;
  }
  return i._value = e, i;
}
function o3(e) {
  var t = "text";
  if (arguments.length < 1) return (t = this.tween(t)) && t._value;
  if (e == null) return this.tween(t, null);
  if (typeof e != "function") throw new Error();
  return this.tween(t, n3(e));
}
function i3() {
  for (var e = this._name, t = this._id, n = cg(), i = this._groups, o = i.length, r = 0; r < o; ++r)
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
  return new un(i, this._parents, e, n);
}
function r3() {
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
var s3 = 0;
function un(e, t, n, i) {
  this._groups = e, this._parents = t, this._name = n, this._id = i;
}
function cg() {
  return ++s3;
}
var Qt = bi.prototype;
un.prototype = {
  constructor: un,
  select: FD,
  selectAll: zD,
  selectChild: Qt.selectChild,
  selectChildren: Qt.selectChildren,
  filter: AD,
  merge: RD,
  selection: UD,
  transition: i3,
  call: Qt.call,
  nodes: Qt.nodes,
  node: Qt.node,
  size: Qt.size,
  empty: Qt.empty,
  each: Qt.each,
  on: LD,
  attr: mD,
  attrTween: _D,
  style: YD,
  styleTween: ZD,
  text: e3,
  textTween: o3,
  remove: VD,
  tween: cD,
  delay: xD,
  duration: ND,
  ease: MD,
  easeVarying: OD,
  end: r3,
  [Symbol.iterator]: Qt[Symbol.iterator]
};
function a3(e) {
  return ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
}
var l3 = {
  time: null,
  // Set on use.
  delay: 0,
  duration: 250,
  ease: a3
};
function u3(e, t) {
  for (var n; !(n = e.__transition) || !(n = n[t]); )
    if (!(e = e.parentNode))
      throw new Error(`transition ${t} not found`);
  return n;
}
function c3(e) {
  var t, n;
  e instanceof un ? (t = e._id, e = e._name) : (t = cg(), (n = l3).time = Cu(), e = e == null ? null : e + "");
  for (var i = this._groups, o = i.length, r = 0; r < o; ++r)
    for (var s = i[r], a = s.length, l, c = 0; c < a; ++c)
      (l = s[c]) && fs(l, e, t, c, s, n || u3(l, t));
  return new un(i, this._parents, e, t);
}
bi.prototype.interrupt = aD;
bi.prototype.transition = c3;
const Xi = (e) => () => e;
function d3(e, {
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
function on(e, t, n) {
  this.k = e, this.x = t, this.y = n;
}
on.prototype = {
  constructor: on,
  scale: function(e) {
    return e === 1 ? this : new on(this.k * e, this.x, this.y);
  },
  translate: function(e, t) {
    return e === 0 & t === 0 ? this : new on(this.k, this.x + this.k * e, this.y + this.k * t);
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
var Mu = new on(1, 0, 0);
on.prototype;
function ja(e) {
  e.stopImmediatePropagation();
}
function No(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function f3(e) {
  return (!e.ctrlKey || e.type === "wheel") && !e.button;
}
function p3() {
  var e = this;
  return e instanceof SVGElement ? (e = e.ownerSVGElement || e, e.hasAttribute("viewBox") ? (e = e.viewBox.baseVal, [[e.x, e.y], [e.x + e.width, e.y + e.height]]) : [[0, 0], [e.width.baseVal.value, e.height.baseVal.value]]) : [[0, 0], [e.clientWidth, e.clientHeight]];
}
function Pf() {
  return this.__zoom || Mu;
}
function h3(e) {
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * (e.ctrlKey ? 10 : 1);
}
function v3() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function g3(e, t, n) {
  var i = e.invertX(t[0][0]) - n[0][0], o = e.invertX(t[1][0]) - n[1][0], r = e.invertY(t[0][1]) - n[0][1], s = e.invertY(t[1][1]) - n[1][1];
  return e.translate(
    o > i ? (i + o) / 2 : Math.min(0, i) || Math.max(0, o),
    s > r ? (r + s) / 2 : Math.min(0, r) || Math.max(0, s)
  );
}
function m3() {
  var e = f3, t = p3, n = g3, i = h3, o = v3, r = [0, 1 / 0], s = [[-1 / 0, -1 / 0], [1 / 0, 1 / 0]], a = 250, l = QR, c = $u("start", "zoom", "end"), u, d, p, h = 500, y = 150, k = 0, g = 10;
  function E(_) {
    _.property("__zoom", Pf).on("wheel.zoom", M, { passive: !1 }).on("mousedown.zoom", D).on("dblclick.zoom", R).filter(o).on("touchstart.zoom", V).on("touchmove.zoom", O).on("touchend.zoom touchcancel.zoom", Z).style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  E.transform = function(_, N, S, L) {
    var T = _.selection ? _.selection() : _;
    T.property("__zoom", Pf), _ !== T ? I(_, N, S, L) : T.interrupt().each(function() {
      w(this, arguments).event(L).start().zoom(null, typeof N == "function" ? N.apply(this, arguments) : N).end();
    });
  }, E.scaleBy = function(_, N, S, L) {
    E.scaleTo(_, function() {
      var T = this.__zoom.k, H = typeof N == "function" ? N.apply(this, arguments) : N;
      return T * H;
    }, S, L);
  }, E.scaleTo = function(_, N, S, L) {
    E.transform(_, function() {
      var T = t.apply(this, arguments), H = this.__zoom, J = S == null ? m(T) : typeof S == "function" ? S.apply(this, arguments) : S, se = H.invert(J), ce = typeof N == "function" ? N.apply(this, arguments) : N;
      return n($(x(H, ce), J, se), T, s);
    }, S, L);
  }, E.translateBy = function(_, N, S, L) {
    E.transform(_, function() {
      return n(this.__zoom.translate(
        typeof N == "function" ? N.apply(this, arguments) : N,
        typeof S == "function" ? S.apply(this, arguments) : S
      ), t.apply(this, arguments), s);
    }, null, L);
  }, E.translateTo = function(_, N, S, L, T) {
    E.transform(_, function() {
      var H = t.apply(this, arguments), J = this.__zoom, se = L == null ? m(H) : typeof L == "function" ? L.apply(this, arguments) : L;
      return n(Mu.translate(se[0], se[1]).scale(J.k).translate(
        typeof N == "function" ? -N.apply(this, arguments) : -N,
        typeof S == "function" ? -S.apply(this, arguments) : -S
      ), H, s);
    }, L, T);
  };
  function x(_, N) {
    return N = Math.max(r[0], Math.min(r[1], N)), N === _.k ? _ : new on(N, _.x, _.y);
  }
  function $(_, N, S) {
    var L = N[0] - S[0] * _.k, T = N[1] - S[1] * _.k;
    return L === _.x && T === _.y ? _ : new on(_.k, L, T);
  }
  function m(_) {
    return [(+_[0][0] + +_[1][0]) / 2, (+_[0][1] + +_[1][1]) / 2];
  }
  function I(_, N, S, L) {
    _.on("start.zoom", function() {
      w(this, arguments).event(L).start();
    }).on("interrupt.zoom end.zoom", function() {
      w(this, arguments).event(L).end();
    }).tween("zoom", function() {
      var T = this, H = arguments, J = w(T, H).event(L), se = t.apply(T, H), ce = S == null ? m(se) : typeof S == "function" ? S.apply(T, H) : S, Q = Math.max(se[1][0] - se[0][0], se[1][1] - se[0][1]), oe = T.__zoom, ne = typeof N == "function" ? N.apply(T, H) : N, ee = l(oe.invert(ce).concat(Q / oe.k), ne.invert(ce).concat(Q / ne.k));
      return function(K) {
        if (K === 1) K = ne;
        else {
          var F = ee(K), ae = Q / F[2];
          K = new on(ae, ce[0] - F[0] * ae, ce[1] - F[1] * ae);
        }
        J.zoom(null, K);
      };
    });
  }
  function w(_, N, S) {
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
        new d3(_, {
          sourceEvent: this.sourceEvent,
          target: E,
          transform: this.that.__zoom,
          dispatch: c
        }),
        N
      );
    }
  };
  function M(_, ...N) {
    if (!e.apply(this, arguments)) return;
    var S = w(this, N).event(_), L = this.__zoom, T = Math.max(r[0], Math.min(r[1], L.k * Math.pow(2, i.apply(this, arguments)))), H = yn(_);
    if (S.wheel)
      (S.mouse[0][0] !== H[0] || S.mouse[0][1] !== H[1]) && (S.mouse[1] = L.invert(S.mouse[0] = H)), clearTimeout(S.wheel);
    else {
      if (L.k === T) return;
      S.mouse = [H, L.invert(H)], dr(this), S.start();
    }
    No(_), S.wheel = setTimeout(J, y), S.zoom("mouse", n($(x(L, T), S.mouse[0], S.mouse[1]), S.extent, s));
    function J() {
      S.wheel = null, S.end();
    }
  }
  function D(_, ...N) {
    if (p || !e.apply(this, arguments)) return;
    var S = _.currentTarget, L = w(this, N, !0).event(_), T = _n(_.view).on("mousemove.zoom", ce, !0).on("mouseup.zoom", Q, !0), H = yn(_, S), J = _.clientX, se = _.clientY;
    SR(_.view), ja(_), L.mouse = [H, this.__zoom.invert(H)], dr(this), L.start();
    function ce(oe) {
      if (No(oe), !L.moved) {
        var ne = oe.clientX - J, ee = oe.clientY - se;
        L.moved = ne * ne + ee * ee > k;
      }
      L.event(oe).zoom("mouse", n($(L.that.__zoom, L.mouse[0] = yn(oe, S), L.mouse[1]), L.extent, s));
    }
    function Q(oe) {
      T.on("mousemove.zoom mouseup.zoom", null), CR(oe.view, L.moved), No(oe), L.event(oe).end();
    }
  }
  function R(_, ...N) {
    if (e.apply(this, arguments)) {
      var S = this.__zoom, L = yn(_.changedTouches ? _.changedTouches[0] : _, this), T = S.invert(L), H = S.k * (_.shiftKey ? 0.5 : 2), J = n($(x(S, H), L, T), t.apply(this, N), s);
      No(_), a > 0 ? _n(this).transition().duration(a).call(I, J, L, _) : _n(this).call(E.transform, J, L, _);
    }
  }
  function V(_, ...N) {
    if (e.apply(this, arguments)) {
      var S = _.touches, L = S.length, T = w(this, N, _.changedTouches.length === L).event(_), H, J, se, ce;
      for (ja(_), J = 0; J < L; ++J)
        se = S[J], ce = yn(se, this), ce = [ce, this.__zoom.invert(ce), se.identifier], T.touch0 ? !T.touch1 && T.touch0[2] !== ce[2] && (T.touch1 = ce, T.taps = 0) : (T.touch0 = ce, H = !0, T.taps = 1 + !!u);
      u && (u = clearTimeout(u)), H && (T.taps < 2 && (d = ce[0], u = setTimeout(function() {
        u = null;
      }, h)), dr(this), T.start());
    }
  }
  function O(_, ...N) {
    if (this.__zooming) {
      var S = w(this, N).event(_), L = _.changedTouches, T = L.length, H, J, se, ce;
      for (No(_), H = 0; H < T; ++H)
        J = L[H], se = yn(J, this), S.touch0 && S.touch0[2] === J.identifier ? S.touch0[0] = se : S.touch1 && S.touch1[2] === J.identifier && (S.touch1[0] = se);
      if (J = S.that.__zoom, S.touch1) {
        var Q = S.touch0[0], oe = S.touch0[1], ne = S.touch1[0], ee = S.touch1[1], K = (K = ne[0] - Q[0]) * K + (K = ne[1] - Q[1]) * K, F = (F = ee[0] - oe[0]) * F + (F = ee[1] - oe[1]) * F;
        J = x(J, Math.sqrt(K / F)), se = [(Q[0] + ne[0]) / 2, (Q[1] + ne[1]) / 2], ce = [(oe[0] + ee[0]) / 2, (oe[1] + ee[1]) / 2];
      } else if (S.touch0) se = S.touch0[0], ce = S.touch0[1];
      else return;
      S.zoom("touch", n($(J, se, ce), S.extent, s));
    }
  }
  function Z(_, ...N) {
    if (this.__zooming) {
      var S = w(this, N).event(_), L = _.changedTouches, T = L.length, H, J;
      for (ja(_), p && clearTimeout(p), p = setTimeout(function() {
        p = null;
      }, h), H = 0; H < T; ++H)
        J = L[H], S.touch0 && S.touch0[2] === J.identifier ? delete S.touch0 : S.touch1 && S.touch1[2] === J.identifier && delete S.touch1;
      if (S.touch1 && !S.touch0 && (S.touch0 = S.touch1, delete S.touch1), S.touch0) S.touch0[1] = this.__zoom.invert(S.touch0[0]);
      else if (S.end(), S.taps === 2 && (J = yn(J, this), Math.hypot(d[0] - J[0], d[1] - J[1]) < g)) {
        var se = _n(this).on("dblclick.zoom");
        se && se.apply(this, arguments);
      }
    }
  }
  return E.wheelDelta = function(_) {
    return arguments.length ? (i = typeof _ == "function" ? _ : Xi(+_), E) : i;
  }, E.filter = function(_) {
    return arguments.length ? (e = typeof _ == "function" ? _ : Xi(!!_), E) : e;
  }, E.touchable = function(_) {
    return arguments.length ? (o = typeof _ == "function" ? _ : Xi(!!_), E) : o;
  }, E.extent = function(_) {
    return arguments.length ? (t = typeof _ == "function" ? _ : Xi([[+_[0][0], +_[0][1]], [+_[1][0], +_[1][1]]]), E) : t;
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
const dg = Symbol("MiniMapSlots"), y3 = ["id", "x", "y", "rx", "ry", "width", "height", "fill", "stroke", "stroke-width", "shape-rendering"], w3 = {
  name: "MiniMapNode",
  compatConfig: { MODE: 3 },
  inheritAttrs: !1
}, b3 = /* @__PURE__ */ Ce({
  ...w3,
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
    const n = e, i = Tt(dg), o = Rl(), r = Pe(() => o.style ?? {});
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
    return (d, p) => !d.hidden && d.dimensions.width !== 0 && d.dimensions.height !== 0 ? (b(), C(de, { key: 0 }, [
      f(i)[`node-${n.type}`] ? (b(), ue(kn(f(i)[`node-${n.type}`]), pw(zo({ key: 0 }, { ...n, ...d.$attrs })), null, 16)) : (b(), C("rect", zo({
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
      }), null, 16, y3))
    ], 64)) : Y("", !0);
  }
}), k3 = ["width", "height", "viewBox", "aria-labelledby"], _3 = ["id"], $3 = ["d", "fill", "stroke", "stroke-width"], E3 = {
  name: "MiniMap",
  compatConfig: { MODE: 3 }
}, x3 = /* @__PURE__ */ Ce({
  ...E3,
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
    const n = Zf(), i = Rl(), o = 200, r = 150, { id: s, edges: a, viewport: l, translateExtent: c, dimensions: u, emits: d, d3Selection: p, d3Zoom: h, getNodesInitialized: y } = He(), k = G();
    sn(dg, n);
    const g = Pe(() => {
      var T;
      return e.width ?? ((T = i.style) == null ? void 0 : T.width) ?? o;
    }), E = Pe(() => {
      var T;
      return e.height ?? ((T = i.style) == null ? void 0 : T.height) ?? r;
    }), x = typeof window > "u" || window.chrome ? "crispEdges" : "geometricPrecision", $ = W(() => typeof e.nodeColor == "string" ? () => e.nodeColor : e.nodeColor), m = W(
      () => typeof e.nodeStrokeColor == "string" ? () => e.nodeStrokeColor : e.nodeStrokeColor
    ), I = W(
      () => typeof e.nodeClassName == "string" ? () => e.nodeClassName : typeof e.nodeClassName == "function" ? e.nodeClassName : () => ""
    ), w = W(() => ou(y.value.filter((T) => !T.hidden))), P = W(() => ({
      x: -l.value.x / l.value.zoom,
      y: -l.value.y / l.value.zoom,
      width: u.value.width / l.value.zoom,
      height: u.value.height / l.value.zoom
    })), M = W(
      () => y.value && y.value.length ? Ox(w.value, P.value) : P.value
    ), D = W(() => {
      const T = M.value.width / g.value, H = M.value.height / E.value;
      return Math.max(T, H);
    }), R = W(() => {
      const T = D.value * g.value, H = D.value * E.value, J = e.offsetScale * D.value;
      return {
        offset: J,
        x: M.value.x - (T - M.value.width) / 2 - J,
        y: M.value.y - (H - M.value.height) / 2 - J,
        width: T + J * 2,
        height: H + J * 2
      };
    }), V = W(() => !R.value.x || !R.value.y ? "" : `
    M${R.value.x - R.value.offset},${R.value.y - R.value.offset}
    h${R.value.width + R.value.offset * 2}
    v${R.value.height + R.value.offset * 2}
    h${-R.value.width - R.value.offset * 2}z
    M${P.value.x + e.maskBorderRadius},${P.value.y}
    h${P.value.width - 2 * e.maskBorderRadius}
    a${e.maskBorderRadius},${e.maskBorderRadius} 0 0 1 ${e.maskBorderRadius},${e.maskBorderRadius}
    v${P.value.height - 2 * e.maskBorderRadius}
    a${e.maskBorderRadius},${e.maskBorderRadius} 0 0 1 -${e.maskBorderRadius},${e.maskBorderRadius}
    h${-(P.value.width - 2 * e.maskBorderRadius)}
    a${e.maskBorderRadius},${e.maskBorderRadius} 0 0 1 -${e.maskBorderRadius},-${e.maskBorderRadius}
    v${-(P.value.height - 2 * e.maskBorderRadius)}
    a${e.maskBorderRadius},${e.maskBorderRadius} 0 0 1 ${e.maskBorderRadius},-${e.maskBorderRadius}z`);
    Qf(
      (T) => {
        if (k.value) {
          const H = _n(k.value), J = (Q) => {
            if (Q.sourceEvent.type !== "wheel" || !p.value || !h.value)
              return;
            const oe = Q.sourceEvent.ctrlKey && oi() ? 10 : 1, ne = -Q.sourceEvent.deltaY * (Q.sourceEvent.deltaMode === 1 ? 0.05 : Q.sourceEvent.deltaMode ? 1 : 2e-3) * e.zoomStep, ee = l.value.zoom * 2 ** (ne * oe);
            h.value.scaleTo(p.value, ee);
          }, se = (Q) => {
            if (Q.sourceEvent.type !== "mousemove" || !p.value || !h.value)
              return;
            const oe = D.value * Math.max(1, l.value.zoom) * (e.inversePan ? -1 : 1), ne = {
              x: l.value.x - Q.sourceEvent.movementX * oe,
              y: l.value.y - Q.sourceEvent.movementY * oe
            }, ee = [
              [0, 0],
              [u.value.width, u.value.height]
            ], K = Mu.translate(ne.x, ne.y).scale(l.value.zoom), F = h.value.constrain()(K, ee, c.value);
            h.value.transform(p.value, F);
          }, ce = m3().wheelDelta((Q) => dl(Q) * (e.zoomStep / 10)).on("zoom", e.pannable ? se : () => {
          }).on("zoom.wheel", e.zoomable ? J : () => {
          });
          H.call(ce), T(() => {
            H.on("zoom", null);
          });
        }
      },
      { flush: "post" }
    );
    function O(T) {
      const [H, J] = yn(T);
      t("click", { event: T, position: { x: H, y: J } });
    }
    function Z(T, H) {
      const J = { event: T, node: H, connectedEdges: On([H], a.value) };
      d.miniMapNodeClick(J), t("nodeClick", J);
    }
    function _(T, H) {
      const J = { event: T, node: H, connectedEdges: On([H], a.value) };
      d.miniMapNodeDoubleClick(J), t("nodeDblclick", J);
    }
    function N(T, H) {
      const J = { event: T, node: H, connectedEdges: On([H], a.value) };
      d.miniMapNodeMouseEnter(J), t("nodeMouseenter", J);
    }
    function S(T, H) {
      const J = { event: T, node: H, connectedEdges: On([H], a.value) };
      d.miniMapNodeMouseMove(J), t("nodeMousemove", J);
    }
    function L(T, H) {
      const J = { event: T, node: H, connectedEdges: On([H], a.value) };
      d.miniMapNodeMouseLeave(J), t("nodeMouseleave", J);
    }
    return (T, H) => (b(), ue(f(Mh), {
      position: T.position,
      class: _e(["vue-flow__minimap", { pannable: T.pannable, zoomable: T.zoomable }])
    }, {
      default: le(() => [
        (b(), C("svg", {
          ref_key: "el",
          ref: k,
          width: g.value,
          height: E.value,
          viewBox: [R.value.x, R.value.y, R.value.width, R.value.height].join(" "),
          role: "img",
          "aria-labelledby": `vue-flow__minimap-${f(s)}`,
          onClick: O
        }, [
          T.ariaLabel ? (b(), C("title", {
            key: 0,
            id: `vue-flow__minimap-${f(s)}`
          }, j(T.ariaLabel), 9, _3)) : Y("", !0),
          (b(!0), C(de, null, Me(f(y), (J) => (b(), ue(b3, {
            id: J.id,
            key: J.id,
            f: "",
            position: J.computedPosition,
            dimensions: J.dimensions,
            selected: J.selected,
            dragging: J.dragging,
            style: Ge(J.style),
            class: _e(I.value(J)),
            color: $.value(J),
            "border-radius": T.nodeBorderRadius,
            "stroke-color": m.value(J),
            "stroke-width": T.nodeStrokeWidth,
            "shape-rendering": f(x),
            type: J.type,
            hidden: J.hidden,
            onClick: (se) => Z(se, J),
            onDblclick: (se) => _(se, J),
            onMouseenter: (se) => N(se, J),
            onMousemove: (se) => S(se, J),
            onMouseleave: (se) => L(se, J)
          }, null, 8, ["id", "position", "dimensions", "selected", "dragging", "style", "class", "color", "border-radius", "stroke-color", "stroke-width", "shape-rendering", "type", "hidden", "onClick", "onDblclick", "onMouseenter", "onMousemove", "onMouseleave"]))), 128)),
          v("path", {
            class: "vue-flow__minimap-mask",
            d: V.value,
            fill: T.maskColor,
            stroke: T.maskStrokeColor,
            "stroke-width": T.maskStrokeWidth,
            "fill-rule": "evenodd"
          }, null, 8, $3)
        ], 8, k3))
      ]),
      _: 1
    }, 8, ["position", "class"]));
  }
}), S3 = {
  id: "workflow-step-palette",
  class: "wf-palette"
}, C3 = { class: "wf-palette-scroll" }, N3 = {
  key: 0,
  class: "wf-palette-loading"
}, I3 = ["id"], M3 = { class: "wf-palette-ico wf-palette-ico--note" }, T3 = { class: "wf-palette-ico wf-palette-ico--note" }, O3 = { class: "wf-palette-count" }, A3 = ["id"], R3 = { class: "wf-palette-count" }, D3 = { class: "wf-palette-item-body" }, P3 = { class: "wf-palette-item-t" }, L3 = {
  key: 0,
  class: "wf-palette-item-s"
}, B3 = /* @__PURE__ */ Ce({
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
    const l = W(() => nO(n.items, o.value, bw));
    function c($) {
      const m = new Set(r.value);
      m.has($) ? m.delete($) : m.add($), r.value = m;
    }
    function u($) {
      return `palette-group-${$.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
    }
    const d = G(/* @__PURE__ */ new Set());
    function p($, m) {
      return `${$}::${m}`;
    }
    function h($, m) {
      return s.value || d.value.has(p($, m));
    }
    function y($, m) {
      const I = p($, m), w = new Set(d.value);
      w.has(I) ? w.delete(I) : w.add(I), d.value = w;
    }
    function k($) {
      if ($.items.length < JT)
        return $.items.map((I) => ({ kind: "item", key: I.paletteId, item: I }));
      const m = [];
      for (const I of eO($.items)) {
        const w = h($.cat, I.module);
        if (m.push({ kind: "sub", key: `s:${I.module}`, module: I.module, count: I.items.length, open: w }), w) for (const P of I.items) m.push({ kind: "item", key: `${I.module}:${P.paletteId}`, item: P });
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
    return ($, m) => (b(), C("div", S3, [
      B(f(dp), { class: "wf-palette-search" }, {
        default: le(() => [
          B(f(fp), null, {
            default: le(() => [
              B(f(re), {
                icon: "tabler:search",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }),
          B(f(ct), {
            modelValue: o.value,
            "onUpdate:modelValue": m[0] || (m[0] = (I) => o.value = I),
            type: "text",
            placeholder: "Search steps  (⌘K)",
            "aria-label": "Search steps"
          }, null, 8, ["modelValue"])
        ]),
        _: 1
      }),
      v("div", C3, [
        e.loading ? (b(), C("div", N3, [
          B(f(xt), {
            class: "wf-status-spinner",
            "stroke-width": "4",
            "aria-label": "Loading catalog"
          }),
          m[3] || (m[3] = v("span", null, "Loading the catalog…", -1))
        ])) : Y("", !0),
        (b(!0), C(de, null, Me(e.loading ? [] : l.value, (I) => (b(), C("div", {
          key: I.cat,
          class: "wf-palette-group"
        }, [
          I.cat === "Notes" ? (b(), C(de, { key: 0 }, [
            B(f(we), {
              class: "wf-palette-cat",
              severity: "secondary",
              text: "",
              "aria-expanded": a(I.cat),
              "aria-controls": u(I.cat),
              onClick: (w) => c(I.cat)
            }, {
              default: le(() => [
                B(f(re), {
                  icon: a(I.cat) ? "tabler:chevron-down" : "tabler:chevron-right",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                m[4] || (m[4] = v("span", null, "Notes", -1))
              ]),
              _: 2
            }, 1032, ["aria-expanded", "aria-controls", "onClick"]),
            a(I.cat) ? (b(), C("div", {
              key: 0,
              id: u(I.cat)
            }, [
              B(f(we), {
                class: "wf-palette-item",
                severity: "secondary",
                text: "",
                draggable: "true",
                onClick: m[1] || (m[1] = (w) => i("place-note")),
                onDragstart: E
              }, {
                default: le(() => [
                  v("span", M3, [
                    B(f(re), {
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
              a(I.cat) ? (b(), ue(f(we), {
                key: 0,
                class: "wf-palette-item",
                severity: "secondary",
                text: "",
                draggable: "true",
                onClick: m[2] || (m[2] = (w) => i("place-frame")),
                onDragstart: x
              }, {
                default: le(() => [
                  v("span", T3, [
                    B(f(re), {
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
            ], 8, I3)) : Y("", !0)
          ], 64)) : (b(), C(de, { key: 1 }, [
            B(f(we), {
              class: "wf-palette-cat",
              severity: "secondary",
              text: "",
              "aria-expanded": a(I.cat),
              "aria-controls": u(I.cat),
              onClick: (w) => c(I.cat)
            }, {
              default: le(() => [
                B(f(re), {
                  icon: a(I.cat) ? "tabler:chevron-down" : "tabler:chevron-right",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                v("span", null, j(I.cat), 1),
                v("span", O3, j(I.items.length), 1)
              ]),
              _: 2
            }, 1032, ["aria-expanded", "aria-controls", "onClick"]),
            a(I.cat) ? (b(), C("div", {
              key: 0,
              id: u(I.cat)
            }, [
              (b(!0), C(de, null, Me(k(I), (w) => (b(), C(de, {
                key: w.key
              }, [
                w.kind === "sub" ? (b(), ue(f(we), {
                  key: 0,
                  class: "wf-palette-subcat",
                  severity: "secondary",
                  text: "",
                  "aria-expanded": w.open,
                  onClick: (P) => y(I.cat, w.module)
                }, {
                  default: le(() => [
                    B(f(re), {
                      icon: w.open ? "tabler:chevron-down" : "tabler:chevron-right",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"]),
                    v("span", null, j(w.module), 1),
                    v("span", R3, j(w.count), 1)
                  ]),
                  _: 2
                }, 1032, ["aria-expanded", "onClick"])) : (b(), ue(f(we), {
                  key: 1,
                  class: "wf-palette-item",
                  severity: "secondary",
                  text: "",
                  draggable: "true",
                  onClick: (P) => i("place", w.item),
                  onDragstart: (P) => g(P, w.item)
                }, {
                  default: le(() => [
                    v("span", {
                      class: _e(["wf-palette-ico", `wf-palette-ico--${w.item.kind}`])
                    }, [
                      B(f(re), {
                        icon: w.item.icon,
                        "aria-hidden": "true"
                      }, null, 8, ["icon"])
                    ], 2),
                    v("span", D3, [
                      v("span", P3, j(w.item.title), 1),
                      w.item.subtitle ? (b(), C("span", L3, j(w.item.subtitle), 1)) : Y("", !0)
                    ])
                  ]),
                  _: 2
                }, 1032, ["onClick", "onDragstart"]))
              ], 64))), 128))
            ], 8, A3)) : Y("", !0)
          ], 64))
        ]))), 128)),
        e.errors.length ? (b(), ue(f(Xe), {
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
function V3(e) {
  return `flow-run-${(e || "run").replace(/[^a-zA-Z0-9._-]+/g, "-").replace(/^-|-$/g, "") || "run"}.redacted.json`;
}
const F3 = {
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
function z3(e, t = []) {
  const n = new Map(t.map((r) => [r.engine_node_id, r]));
  function i(r) {
    const s = /* @__PURE__ */ new Set();
    let a = n.get(r);
    for (; a && !s.has(a.engine_node_id); ) {
      s.add(a.engine_node_id);
      const l = a.title.trim();
      if (l && !hv(l)) return l;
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
    let l = F3[r.type] || "Activity recorded";
    if (r.type === "node.updated") {
      const c = typeof a.status == "string" ? a.status : "", u = Uw(c);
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
const H3 = {
  class: "wf-run-timeline",
  "aria-label": "Run timeline"
}, U3 = { class: "wf-run-section-h" }, q3 = {
  key: 0,
  class: "wf-panel-note"
}, W3 = {
  key: 2,
  class: "wf-panel-hint"
}, j3 = {
  key: 3,
  class: "wf-timeline-list"
}, G3 = ["title", "onClick"], Y3 = { class: "wf-timeline-head" }, X3 = { class: "wf-timeline-type" }, K3 = { class: "wf-timeline-when" }, Z3 = { class: "wf-timeline-outcome" }, J3 = {
  key: 1,
  class: "wf-timeline-static"
}, Q3 = { class: "wf-timeline-head" }, eP = { class: "wf-timeline-type" }, tP = { class: "wf-timeline-when" }, nP = { class: "wf-timeline-outcome" }, oP = /* @__PURE__ */ Ce({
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
        const u = c ? 0 : a.value?.next_offset ?? 0, d = await Kw(n.workflowId, n.runId, 100, u);
        !c && a.value && (d.events = [...a.value.events, ...d.events]), a.value = d;
      } catch (u) {
        s.value = We(u, "Couldn’t load this run’s timeline. Try again.");
      } finally {
        o.value = !1, r.value = !1;
      }
    }
    return Ne(() => [n.workflowId, n.runId], () => {
      l();
    }), je(() => {
      l();
    }), (c, u) => (b(), C("section", H3, [
      v("div", U3, [
        B(f(re), {
          icon: "tabler:timeline-event",
          "aria-hidden": "true"
        }),
        u[2] || (u[2] = v("span", null, "Timeline", -1))
      ]),
      u[5] || (u[5] = v("p", { class: "wf-panel-hint" }, "Steps and outcomes recorded for this run.", -1)),
      o.value ? (b(), C("div", q3, [
        B(f(xt), {
          class: "wf-status-spinner",
          "stroke-width": "4",
          "aria-label": "Loading timeline"
        }),
        u[3] || (u[3] = v("span", null, "Loading timeline…", -1))
      ])) : s.value ? (b(), ue(f(Xe), {
        key: 1,
        severity: "error",
        closable: !1
      }, {
        default: le(() => [
          me(j(s.value) + " ", 1),
          B(f(we), {
            label: "Try again",
            link: "",
            size: "small",
            onClick: u[0] || (u[0] = (d) => l())
          })
        ]),
        _: 1
      })) : a.value?.events.length ? (b(), C("ol", j3, [
        (b(!0), C(de, null, Me(f(z3)(a.value.events, e.nodeHeaders), (d) => (b(), C("li", {
          key: d.key,
          class: _e(["wf-timeline-event", { "is-link": !!d.defNodeId }])
        }, [
          d.defNodeId ? (b(), C("button", {
            key: 0,
            type: "button",
            class: "wf-timeline-btn",
            title: `Focus ${d.title} on canvas`,
            onClick: (p) => i("select-node", d.defNodeId)
          }, [
            v("div", Y3, [
              v("span", X3, j(d.title), 1),
              B(f(re), {
                icon: "tabler:focus-2",
                class: "wf-timeline-go",
                "aria-hidden": "true"
              })
            ]),
            v("span", K3, j(f(jt)(d.occurredAt)), 1),
            v("p", Z3, j(d.outcome), 1)
          ], 8, G3)) : (b(), C("div", J3, [
            v("div", Q3, [
              v("span", eP, j(d.title), 1)
            ]),
            v("span", tP, j(f(jt)(d.occurredAt)), 1),
            v("p", nP, j(d.outcome), 1)
          ]))
        ], 2))), 128))
      ])) : (b(), C("p", W3, "No activity was recorded for this run.")),
      a.value?.next_offset != null ? (b(), ue(f(we), {
        key: 4,
        severity: "secondary",
        outlined: "",
        disabled: r.value,
        loading: r.value,
        onClick: u[1] || (u[1] = (d) => l(!1))
      }, {
        default: le(() => [
          r.value ? Y("", !0) : (b(), ue(f(re), {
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
}), iP = { class: "wf-panel wf-panel--run" }, rP = { class: "wf-panel-hdr wf-panel-hdr--run" }, sP = { class: "wf-panel-how" }, aP = { key: 0 }, lP = { class: "wf-run-actions" }, uP = { class: "wf-run-actions" }, cP = {
  key: 2,
  class: "wf-panel-hint wf-run-select-hint"
}, dP = { class: "wf-panel-label" }, fP = {
  key: 0,
  class: "wf-run-status"
}, pP = {
  key: 0,
  class: "wf-run-timing"
}, hP = {
  key: 1,
  class: "wf-run-actions"
}, vP = {
  key: 2,
  class: "wf-panel-note"
}, gP = {
  key: 0,
  class: "wf-run-fail"
}, mP = { class: "wf-run-fail-h" }, yP = {
  key: 0,
  class: "wf-run-fail-code"
}, wP = {
  key: 1,
  class: "wf-run-fail-note"
}, bP = {
  key: 1,
  class: "wf-pin-bar"
}, kP = { class: "wf-pin-bar-txt" }, _P = { key: 0 }, $P = {
  key: 5,
  class: "wf-run-trace"
}, EP = { class: "wf-run-section-h" }, xP = { class: "wf-panel-hint" }, SP = {
  class: "wf-run-tool-list",
  "aria-label": "Tools called"
}, CP = { key: 0 }, NP = {
  key: 1,
  class: "wf-run-tool-id"
}, IP = {
  key: 6,
  class: "wf-panel-hint"
}, Lf = /* @__PURE__ */ Ce({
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
    function p(_) {
      const N = c(_);
      return a.value[d(_)] || u(N.title) || u(N.name) || "Tool";
    }
    function h(_) {
      return u(c(_).name);
    }
    async function y(_, N) {
      const S = [...new Set(_.flatMap((L) => L.toolCalls.map(d).filter(Boolean)))];
      if (S.length)
        try {
          const { data: L } = await ho.get(`/api/v1/agents/tools?ids=${encodeURIComponent(S.join(","))}`);
          if (N !== l) return;
          const T = {}, H = Array.isArray(L?.tools) ? L.tools : [];
          for (const J of H) {
            const se = u(J?.id), ce = u(J?.title);
            se && ce && (T[se] = ce);
          }
          a.value = T;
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
          const S = await ql(n.workflowId, n.run.run_id, N.id), L = up(S, {
            failed: n.nodeStatus === "failed",
            runError: n.run.error
          });
          if (_ !== l) return;
          r.value = L, y(L.agentActions, _);
        } catch {
          s.value = "Couldn’t load this step’s data.";
        } finally {
          o.value = !1;
        }
      }
    }
    Ne(() => [n.run.run_id, n.node?.id, n.nodeStatus], k, { immediate: !0 }), je(() => {
      jr("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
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
      const _ = n.run.step_data_retention_days, N = Date.parse(n.run.finished_at ?? "");
      return _ != null && Number.isFinite(N) && Date.now() - N > _ * 864e5;
    }), I = W(() => {
      const _ = r.value;
      return _ ? _.dataUnavailable || m.value && !$.value : !1;
    }), w = W(() => x.value != null), P = W(() => Po(n.run.flow_ref?.version ?? 0)), M = G("overview"), D = G(!1), R = G("");
    function V(_) {
      const N = vr(_);
      return N === "ok" ? "success" : N === "error" ? "danger" : "info";
    }
    function O() {
      n.answerRoute && tp.navigate(n.answerRoute);
    }
    async function Z() {
      if (!D.value) {
        D.value = !0, R.value = "";
        try {
          Kr(V3(n.run.run_id), await Zw(n.workflowId, n.run.run_id));
        } catch {
          R.value = "Couldn’t download the run details. Try again.";
        } finally {
          D.value = !1;
        }
      }
    }
    return (_, N) => (b(), C("aside", iP, [
      B(f(we), {
        class: "wf-panel-close",
        text: "",
        rounded: "",
        severity: "secondary",
        title: "Close inspector",
        "aria-label": "Close inspector",
        onClick: N[0] || (N[0] = (S) => i("close"))
      }, {
        default: le(() => [
          B(f(re), {
            icon: "tabler:x",
            "aria-hidden": "true"
          })
        ]),
        _: 1
      }),
      v("div", rP, [
        B(f(re), {
          icon: "tabler:history",
          "aria-hidden": "true"
        }),
        N[6] || (N[6] = v("span", { class: "wf-panel-hdr-kind" }, "Viewing run", -1))
      ]),
      v("p", sP, [
        B(f($t), {
          class: "wf-run-status-tag",
          severity: V(f(qo)(e.run)),
          value: f(so)(f(qo)(e.run))
        }, null, 8, ["severity", "value"]),
        B(f($t), {
          class: "wf-run-version-tag",
          severity: P.value.kind === "published" ? "secondary" : "warn",
          value: P.value.label,
          title: P.value.title
        }, null, 8, ["severity", "value", "title"]),
        v("span", null, [
          me(" Run " + j(f(gr)(e.run.run_id)) + " · started " + j(f(jt)(e.run.started_at)), 1),
          e.run.finished_at ? (b(), C("span", aP, " · finished " + j(f(jt)(e.run.finished_at)), 1)) : Y("", !0),
          N[7] || (N[7] = me(". Read-only — nothing here can be edited.", -1))
        ])
      ]),
      v("div", lP, [
        B(f(we), {
          severity: "secondary",
          outlined: "",
          onClick: N[1] || (N[1] = (S) => i("rerun"))
        }, {
          default: le(() => [
            B(f(re), {
              icon: "tabler:refresh",
              "aria-hidden": "true"
            }),
            N[8] || (N[8] = v("span", null, "Re-run with same input", -1))
          ]),
          _: 1
        }),
        B(f(we), {
          severity: "secondary",
          outlined: "",
          onClick: N[2] || (N[2] = (S) => i("exit-run"))
        }, {
          default: le(() => [
            B(f(re), {
              icon: "tabler:pencil",
              "aria-hidden": "true"
            }),
            N[9] || (N[9] = v("span", null, "Back to editing", -1))
          ]),
          _: 1
        })
      ]),
      v("div", uP, [
        B(f(we), {
          severity: "secondary",
          outlined: "",
          disabled: D.value,
          loading: D.value,
          onClick: Z
        }, {
          default: le(() => [
            D.value ? Y("", !0) : (b(), ue(f(re), {
              key: 0,
              icon: "tabler:download",
              "aria-hidden": "true"
            })),
            N[10] || (N[10] = v("span", null, "Download run details", -1))
          ]),
          _: 1
        }, 8, ["disabled", "loading"])
      ]),
      R.value ? (b(), ue(f(Xe), {
        key: 0,
        severity: "error",
        closable: !1
      }, {
        default: le(() => [
          me(j(R.value), 1)
        ]),
        _: 1
      })) : Y("", !0),
      B(f(rb), {
        value: M.value,
        "onUpdate:value": N[3] || (N[3] = (S) => M.value = S),
        class: "wf-run-tabs"
      }, {
        default: le(() => [
          B(f(ib), { "aria-label": "Run inspector sections" }, {
            default: le(() => [
              B(f(lc), { value: "overview" }, {
                default: le(() => [...N[11] || (N[11] = [
                  me("Overview", -1)
                ])]),
                _: 1
              }),
              B(f(lc), { value: "timeline" }, {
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
      M.value === "timeline" ? (b(), ue(oP, {
        key: 1,
        "workflow-id": e.workflowId,
        "run-id": e.run.run_id,
        "node-headers": e.nodeHeaders,
        onSelectNode: N[4] || (N[4] = (S) => i("select-node", S))
      }, null, 8, ["workflow-id", "run-id", "node-headers"])) : e.node ? (b(), C(de, { key: 3 }, [
        v("div", dP, j(g.value), 1),
        e.nodeStatus ? (b(), C("p", fP, [
          B(f($t), {
            class: "wf-run-status-tag",
            severity: V(e.nodeStatus),
            value: f(so)(e.nodeStatus)
          }, null, 8, ["severity", "value"]),
          E.value ? (b(), C("span", pP, [
            B(f(re), {
              icon: "tabler:clock",
              "aria-hidden": "true"
            }),
            me(j(E.value), 1)
          ])) : Y("", !0)
        ])) : Y("", !0),
        e.nodeStatus === "awaiting" && e.answerRoute ? (b(), C("div", hP, [
          B(f(we), {
            size: "small",
            onClick: O
          }, {
            default: le(() => [
              B(f(re), {
                icon: "tabler:inbox",
                "aria-hidden": "true"
              }),
              N[13] || (N[13] = v("span", null, "Answer in Inbox", -1))
            ]),
            _: 1
          })
        ])) : Y("", !0),
        o.value ? (b(), C("div", vP, [
          B(f(xt), {
            class: "wf-status-spinner",
            "stroke-width": "4",
            "aria-label": "Loading step data"
          }),
          N[14] || (N[14] = v("span", null, "Loading this step’s data…", -1))
        ])) : s.value ? (b(), ue(f(Xe), {
          key: 3,
          severity: "error",
          closable: !1
        }, {
          default: le(() => [
            me(j(s.value), 1)
          ]),
          _: 1
        })) : r.value ? (b(), C(de, { key: 4 }, [
          r.value.error ? (b(), C("div", gP, [
            v("div", mP, [
              B(f(re), {
                icon: "tabler:alert-triangle",
                "aria-hidden": "true"
              }),
              v("span", null, j(r.value.error.message), 1)
            ]),
            r.value.error.code ? (b(), C("span", yP, j(r.value.error.code), 1)) : Y("", !0),
            r.value.error.hasDetail ? r.value.error.detail != null ? (b(), ue($o, {
              key: 2,
              value: r.value.error.detail,
              label: "Error detail",
              icon: "tabler:alert-triangle",
              open: !1
            }, null, 8, ["value"])) : Y("", !0) : (b(), C("p", wP, "No further detail was recorded for this failure. Re-run with the same input to try again, or open the step to adjust it."))
          ])) : Y("", !0),
          w.value ? (b(), C("div", bP, [
            v("div", kP, [
              v("strong", null, j(e.pinnedOutput ? "Test output pinned" : "Pin test output"), 1),
              v("small", null, j(e.pinnedOutput ? "Saved locally for inspecting this step while editing. Test runs still execute every step." : "Save this output locally to inspect while editing downstream steps."), 1)
            ]),
            v("button", {
              type: "button",
              class: _e(["wf-pin-btn", e.pinnedOutput && "is-pinned"]),
              onClick: N[5] || (N[5] = (S) => i("toggle-pin", e.node.id, x.value))
            }, [
              B(f(re), {
                icon: e.pinnedOutput ? "tabler:pin-filled" : "tabler:pin",
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              v("span", null, j(e.pinnedOutput ? "Pinned" : "Pin data"), 1)
            ], 2)
          ])) : Y("", !0),
          I.value ? (b(), ue(f(Xe), {
            key: 2,
            severity: "info",
            closable: !1
          }, {
            default: le(() => [
              N[15] || (N[15] = me("Step data is no longer available", -1)),
              e.run.step_data_retention_days != null ? (b(), C("span", _P, ". Step data is kept for " + j(e.run.step_data_retention_days) + " days.", 1)) : Y("", !0)
            ]),
            _: 1
          })) : Y("", !0),
          r.value.input != null ? (b(), ue($o, {
            key: 3,
            value: r.value.input,
            label: "Input",
            icon: "tabler:login-2"
          }, null, 8, ["value"])) : Y("", !0),
          w.value ? (b(), ue($o, {
            key: 4,
            value: x.value,
            label: "Output",
            icon: "tabler:logout-2"
          }, null, 8, ["value"])) : Y("", !0),
          r.value.agentActions.length ? (b(), C("section", $P, [
            v("div", EP, [
              B(f(re), {
                icon: "tabler:robot",
                "aria-hidden": "true"
              }),
              N[16] || (N[16] = v("span", null, "Agent trace", -1))
            ]),
            (b(!0), C(de, null, Me(r.value.agentActions, (S, L) => (b(), C("div", {
              key: L,
              class: "wf-run-trace-item"
            }, [
              v("p", xP, j(S.toolCalls.length ? `Called ${S.toolCalls.length} tool${S.toolCalls.length === 1 ? "" : "s"}` : "No tools were called — the model answered directly."), 1),
              S.toolCalls.length ? (b(), C(de, { key: 0 }, [
                v("ul", SP, [
                  (b(!0), C(de, null, Me(S.toolCalls, (T, H) => (b(), C("li", { key: H }, [
                    v("strong", null, j(p(T)), 1),
                    h(T) && h(T) !== p(T) ? (b(), C("span", CP, " · " + j(h(T)), 1)) : Y("", !0),
                    d(T) ? (b(), C("code", NP, j(d(T)), 1)) : Y("", !0)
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
          !$.value && !I.value ? (b(), C("p", IP, "This step recorded no input or output in this run.")) : Y("", !0)
        ], 64)) : Y("", !0)
      ], 64)) : (b(), C("p", cP, "Click a step on the canvas to see what it received and produced in this run."))
    ]));
  }
}), MP = {
  key: 0,
  class: "wf-runs-loading"
}, TP = {
  key: 2,
  class: "wf-sim-note"
}, OP = {
  key: 3,
  class: "wf-runs-body"
}, AP = { class: "wf-runs-summary" }, RP = { class: "wf-runs-count" }, DP = {
  key: 0,
  class: "wf-runs-tallies"
}, PP = {
  key: 0,
  class: "wf-runs-tally wf-runs-tally--error"
}, LP = {
  key: 1,
  class: "wf-runs-tally wf-runs-tally--pending"
}, BP = { class: "wf-runs-list" }, VP = { class: "wf-runs-status-cell" }, FP = { class: "wf-runs-meta" }, zP = ["title"], HP = { class: "wf-runs-sub" }, UP = ["title"], qP = {
  key: 0,
  class: "wf-runs-dot",
  "aria-hidden": "true"
}, WP = {
  key: 1,
  class: "wf-runs-origin"
}, jP = ["title"], GP = {
  class: "wf-runs-duration",
  title: "Duration"
}, YP = { class: "wf-runs-ver-cell" }, XP = /* @__PURE__ */ Ce({
  __name: "RunsPanel",
  props: {
    rows: {},
    loading: { type: Boolean },
    error: {}
  },
  emits: ["select", "close"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = W(() => qw(n.rows).map((l) => ({
      row: l,
      status: qo(l),
      ver: Po(l.flow_ref?.version ?? 0),
      cause: zl(l),
      origin: Ww(l),
      duration: l.started_at && l.finished_at ? Hl(Date.parse(l.finished_at) - Date.parse(l.started_at)) : "—"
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
    return (l, c) => (b(), ue(f(Ht), {
      visible: !0,
      modal: "",
      "dismissable-mask": "",
      header: "Runs",
      class: "wf-sim-pop wf-runs-pop",
      "onUpdate:visible": a
    }, {
      default: le(() => [
        e.loading ? (b(), C("div", MP, [
          B(f(xt), {
            class: "wf-status-spinner",
            "stroke-width": "4",
            "aria-label": "Loading runs"
          }),
          c[0] || (c[0] = v("span", null, "Loading runs…", -1))
        ])) : e.error ? (b(), ue(f(Xe), {
          key: 1,
          severity: "error",
          closable: !1
        }, {
          default: le(() => [
            me(j(e.error), 1)
          ]),
          _: 1
        })) : o.value.length ? (b(), C("div", OP, [
          v("div", AP, [
            v("span", RP, j(r.value.total) + " " + j(r.value.total === 1 ? "run" : "runs") + " · newest first", 1),
            r.value.failed || r.value.waiting ? (b(), C("span", DP, [
              r.value.failed ? (b(), C("span", PP, j(r.value.failed) + " failed", 1)) : Y("", !0),
              r.value.waiting ? (b(), C("span", LP, j(r.value.waiting) + " waiting", 1)) : Y("", !0)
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
          v("div", BP, [
            (b(!0), C(de, null, Me(o.value, ({ row: u, status: d, ver: p, cause: h, origin: y, duration: k }) => (b(), ue(f(we), {
              key: u.run_id,
              text: "",
              class: "wf-runs-row",
              onClick: (g) => i("select", u)
            }, {
              default: le(() => [
                v("span", VP, [
                  B(f($t), {
                    class: "wf-run-status-tag",
                    severity: s(d),
                    value: f(so)(d)
                  }, null, 8, ["severity", "value"])
                ]),
                v("span", FP, [
                  v("span", {
                    class: "wf-runs-time",
                    title: u.started_at || u.finished_at || ""
                  }, "Started " + j(f(jt)(u.started_at || u.finished_at)), 9, zP),
                  v("span", HP, [
                    v("span", {
                      class: "wf-runs-id",
                      title: u.run_id
                    }, j(f(gr)(u.run_id)), 9, UP),
                    y ? (b(), C("span", qP, "·")) : Y("", !0),
                    y ? (b(), C("span", WP, j(y), 1)) : Y("", !0)
                  ]),
                  h ? (b(), C("span", {
                    key: 0,
                    class: "wf-runs-cause",
                    title: h
                  }, j(h), 9, jP)) : Y("", !0)
                ]),
                v("span", GP, j(k), 1),
                v("span", YP, [
                  B(f($t), {
                    class: "wf-run-version-tag",
                    severity: p.kind === "published" ? "secondary" : "warn",
                    value: p.label,
                    title: p.title
                  }, null, 8, ["severity", "value", "title"])
                ]),
                B(f(re), {
                  icon: "tabler:chevron-right",
                  class: "wf-runs-go",
                  "aria-hidden": "true"
                })
              ]),
              _: 2
            }, 1032, ["onClick"]))), 128))
          ])
        ])) : (b(), C("p", TP, "No runs yet. Choose “Run with an input”, or publish and trigger this Workflow, to see runs here."))
      ]),
      _: 1
    }));
  }
});
function KP(e, t) {
  return t == null ? !1 : e > t;
}
function Ga(e, t) {
  return t ?? e.length;
}
function ZP(e) {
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
function JP(e) {
  return `Restore v${e} as a new unpublished draft. This never changes version history.`;
}
function QP(e, t) {
  if (!e) return t;
  for (const o of ["title", "name", "label"])
    if (typeof e[o] == "string" && e[o]) return e[o];
  const n = typeof e.source_id == "string" ? e.source_id : "", i = typeof e.target_id == "string" ? e.target_id : "";
  return n && i ? `${n} → ${i}` : t;
}
function e4(e) {
  return e.map((t) => ({ id: t.id, name: QP(t.after || t.before, t.id) }));
}
function t4(e) {
  if (typeof e == "string" && e) return e;
  if (!e || typeof e != "object" || Array.isArray(e)) return "Input or result changed.";
  const t = e, n = typeof t.field == "string" ? t.field : typeof t.key == "string" ? t.key : "Input or result", i = typeof t.type == "string" ? t.type : typeof t.kind == "string" ? t.kind : "changed";
  return `${n}: ${i}`;
}
function n4(e) {
  const t = e.graph;
  return e.interface.changes.length > 0 || Object.values(t.nodes).some((n) => n.length > 0) || Object.values(t.edges).some((n) => n.length > 0);
}
const o4 = {
  key: 0,
  class: "wf-runs-loading"
}, i4 = {
  key: 0,
  class: "wf-sim-note"
}, r4 = { key: 0 }, s4 = { key: 1 }, a4 = { class: "wf-vers-list" }, l4 = { class: "wf-vers-meta" }, u4 = { class: "wf-vers-when" }, c4 = {
  key: 0,
  class: "wf-vers-current"
}, d4 = { class: "wf-vers-who" }, f4 = {
  key: 0,
  class: "wf-vers-detail"
}, p4 = {
  key: 0,
  class: "wf-runs-loading"
}, h4 = { class: "wf-vers-detail-h" }, v4 = { class: "wf-vers-detail-title" }, g4 = {
  key: 0,
  class: "wf-sim-note"
}, m4 = {
  key: 1,
  class: "wf-vers-io"
}, y4 = { class: "wf-vers-io-row" }, w4 = { class: "wf-vers-io-row" }, b4 = { class: "wf-vers-io-row" }, k4 = { class: "wf-vers-actions" }, _4 = {
  key: 0,
  class: "wf-vers-compare"
}, $4 = {
  key: 3,
  class: "wf-vers-diff",
  "aria-label": "Changes between versions"
}, E4 = { class: "wf-vers-detail-h" }, x4 = { class: "wf-vers-detail-title" }, S4 = {
  key: 0,
  class: "wf-panel-hint"
}, C4 = /* @__PURE__ */ Ce({
  __name: "VersionHistoryPanel",
  props: {
    workflowId: {},
    definitionEditSeq: {}
  },
  emits: ["close", "restore"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = G(!1), r = G(""), s = G([]), a = G(null), l = G(null), c = G(!1), u = G(""), d = G(null), p = G(null), h = G(!1), y = G(""), k = G(!1), g = G(""), E = pp();
    async function x() {
      o.value = !0, r.value = "";
      try {
        s.value = await hp(n.workflowId), s.value.length && $(s.value[0].version);
      } catch (N) {
        r.value = We(N, "Couldn’t load version history.");
      } finally {
        o.value = !1;
      }
    }
    async function $(N) {
      a.value = N, l.value = null, u.value = "", p.value = null, y.value = "", c.value = !0;
      try {
        const S = await vp(n.workflowId, N);
        if (a.value !== N) return;
        l.value = S;
      } catch (S) {
        u.value = We(S, "Couldn’t load this version.");
      } finally {
        a.value === N && (c.value = !1);
      }
    }
    je(x), Ne(() => n.workflowId, () => {
      a.value = null, l.value = null, x();
    });
    const m = W(() => s.value[0] ?? null), I = W(() => KP(n.definitionEditSeq, m.value?.def_seq)), w = W(() => l.value ? ZP(l.value.interface) : null), P = W(() => {
      const N = s.value.findIndex((S) => S.version === a.value);
      return N >= 0 ? s.value[N + 1]?.version ?? null : null;
    }), M = W(() => d.value || P.value), D = W(() => s.value.filter((N) => N.version !== a.value)), R = W(() => [
      { label: "previous version", value: null },
      ...D.value.map((N) => ({ label: `v${N.version}`, value: N.version }))
    ]);
    async function V() {
      if (!(a.value == null || M.value == null || h.value)) {
        h.value = !0, y.value = "", p.value = null;
        try {
          const N = Math.min(a.value, M.value), S = Math.max(a.value, M.value);
          p.value = await eb(n.workflowId, N, S);
        } catch (N) {
          y.value = We(N, "Couldn’t load this version diff.");
        } finally {
          h.value = !1;
        }
      }
    }
    async function O() {
      if (!(a.value == null || k.value)) {
        k.value = !0, g.value = "";
        try {
          i("restore", await tb(n.workflowId, a.value));
        } catch (N) {
          g.value = We(N, "Couldn’t restore this version as a new draft.");
        } finally {
          k.value = !1;
        }
      }
    }
    function Z() {
      if (a.value == null || k.value) return;
      const N = {
        group: "version-restore",
        header: "Restore as new draft",
        message: JP(a.value),
        rejectLabel: "Cancel",
        acceptLabel: "Create new draft",
        accept: () => {
          O();
        }
      };
      E.require(N);
    }
    function _(N) {
      N || i("close");
    }
    return (N, S) => (b(), C(de, null, [
      B(f(gp), { group: "version-restore" }),
      B(f(Ht), {
        visible: !0,
        modal: "",
        "dismissable-mask": "",
        header: "Version history",
        class: "wf-sim-pop wf-vers-pop",
        "onUpdate:visible": _
      }, {
        default: le(() => [
          o.value ? (b(), C("div", o4, [
            B(f(xt), {
              class: "wf-status-spinner",
              "stroke-width": "4",
              "aria-label": "Loading versions"
            }),
            S[1] || (S[1] = v("span", null, "Loading versions…", -1))
          ])) : r.value ? (b(), ue(f(Xe), {
            key: 1,
            severity: "error",
            closable: !1
          }, {
            default: le(() => [
              me(j(r.value), 1)
            ]),
            _: 1
          })) : (b(), C(de, { key: 2 }, [
            s.value.length ? (b(), C(de, { key: 1 }, [
              v("p", {
                class: _e(["wf-vers-draft", I.value ? "is-pending" : "is-clean"]),
                role: "status"
              }, [
                B(f(re), {
                  icon: I.value ? "tabler:pencil" : "tabler:circle-check",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                I.value ? (b(), C("span", r4, "Draft has unpublished edits since v" + j(m.value?.version) + ".", 1)) : (b(), C("span", s4, "Draft matches v" + j(m.value?.version) + " — nothing to publish.", 1))
              ], 2),
              v("div", a4, [
                (b(!0), C(de, null, Me(s.value, (L, T) => (b(), ue(f(we), {
                  key: L.version,
                  class: _e(["wf-vers-row", L.version === a.value && "is-selected"]),
                  text: "",
                  severity: "secondary",
                  onClick: (H) => $(L.version)
                }, {
                  default: le(() => [
                    B(f($t), {
                      class: "wf-version-tag",
                      severity: "secondary",
                      value: `v${L.version}`
                    }, null, 8, ["value"]),
                    v("span", l4, [
                      v("span", u4, [
                        me(j(f(jt)(L.created_at)), 1),
                        T === 0 ? (b(), C("span", c4, "Current")) : Y("", !0)
                      ]),
                      v("span", d4, j(L.created_by || "Unknown"), 1)
                    ]),
                    B(f(re), {
                      icon: "tabler:chevron-right",
                      class: "wf-runs-go",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 2
                }, 1032, ["class", "onClick"]))), 128))
              ]),
              a.value != null ? (b(), C("section", f4, [
                c.value ? (b(), C("div", p4, [
                  B(f(xt), {
                    class: "wf-status-spinner",
                    "stroke-width": "4",
                    "aria-label": `Loading version ${a.value}`
                  }, null, 8, ["aria-label"]),
                  v("span", null, "Loading v" + j(a.value) + "…", 1)
                ])) : u.value ? (b(), ue(f(Xe), {
                  key: 1,
                  severity: "error",
                  closable: !1
                }, {
                  default: le(() => [
                    me(j(u.value), 1)
                  ]),
                  _: 1
                })) : l.value && w.value ? (b(), C(de, { key: 2 }, [
                  v("div", h4, [
                    v("span", v4, "v" + j(l.value.version) + " inputs and results", 1),
                    S[2] || (S[2] = v("span", { class: "wf-vers-detail-note" }, "Read-only", -1))
                  ]),
                  w.value.empty ? (b(), C("p", g4, "This version does not define expected input, a result, or error details.")) : (b(), C("dl", m4, [
                    v("div", y4, [
                      S[3] || (S[3] = v("dt", null, "In", -1)),
                      v("dd", null, j(f(Ya)(w.value.input, w.value.inputCount)), 1)
                    ]),
                    v("div", w4, [
                      S[4] || (S[4] = v("dt", null, "Out", -1)),
                      v("dd", null, j(f(Ya)(w.value.output, w.value.outputCount)), 1)
                    ]),
                    v("div", b4, [
                      S[5] || (S[5] = v("dt", null, "Error", -1)),
                      v("dd", null, j(f(Ya)(w.value.error, w.value.errorCount)), 1)
                    ])
                  ])),
                  v("div", k4, [
                    D.value.length ? (b(), C("label", _4, [
                      S[6] || (S[6] = me("Compare with ", -1)),
                      B(f(Ft), {
                        modelValue: d.value,
                        "onUpdate:modelValue": S[0] || (S[0] = (L) => d.value = L),
                        options: R.value,
                        "option-label": "label",
                        "option-value": "value",
                        "aria-label": "Compare with version"
                      }, null, 8, ["modelValue", "options"])
                    ])) : Y("", !0),
                    B(f(we), {
                      severity: "secondary",
                      outlined: "",
                      disabled: !M.value || h.value,
                      loading: h.value,
                      onClick: V
                    }, {
                      default: le(() => [
                        h.value ? Y("", !0) : (b(), ue(f(re), {
                          key: 0,
                          icon: "tabler:git-compare",
                          "aria-hidden": "true"
                        })),
                        S[7] || (S[7] = v("span", null, "Compare", -1))
                      ]),
                      _: 1
                    }, 8, ["disabled", "loading"]),
                    B(f(we), {
                      disabled: k.value,
                      loading: k.value,
                      onClick: Z
                    }, {
                      default: le(() => [
                        k.value ? Y("", !0) : (b(), ue(f(re), {
                          key: 0,
                          icon: "tabler:history-up",
                          "aria-hidden": "true"
                        })),
                        S[8] || (S[8] = v("span", null, "Restore as new draft", -1))
                      ]),
                      _: 1
                    }, 8, ["disabled", "loading"])
                  ]),
                  g.value ? (b(), ue(f(Xe), {
                    key: 2,
                    severity: "error",
                    closable: !1
                  }, {
                    default: le(() => [
                      me(j(g.value), 1)
                    ]),
                    _: 1
                  })) : Y("", !0),
                  p.value ? (b(), C("section", $4, [
                    v("div", E4, [
                      v("span", x4, "Changes from v" + j(p.value.from_version) + " to v" + j(p.value.to_version), 1),
                      S[9] || (S[9] = v("span", { class: "wf-vers-detail-note" }, "Read-only", -1))
                    ]),
                    f(n4)(p.value) ? (b(), C(de, { key: 1 }, [
                      p.value.interface.changes.length ? (b(), ue(f(Xe), {
                        key: 0,
                        class: "wf-vers-compat",
                        severity: "warn",
                        closable: !1
                      }, {
                        default: le(() => [
                          B(f(re), {
                            icon: "tabler:alert-triangle",
                            "aria-hidden": "true"
                          }),
                          v("div", null, [
                            S[10] || (S[10] = v("strong", null, "Expected input or result changed", -1)),
                            (b(!0), C(de, null, Me(p.value.interface.changes, (L, T) => (b(), C("span", { key: T }, j(f(t4)(L)), 1))), 128))
                          ])
                        ]),
                        _: 1
                      })) : Y("", !0),
                      (b(!0), C(de, null, Me([{ label: "Steps added", rows: p.value.graph.nodes.added }, { label: "Steps removed", rows: p.value.graph.nodes.removed }, { label: "Steps changed", rows: p.value.graph.nodes.changed }, { label: "Connections added", rows: p.value.graph.edges.added }, { label: "Connections removed", rows: p.value.graph.edges.removed }, { label: "Connections changed", rows: p.value.graph.edges.changed }], (L) => Bt((b(), C("div", {
                        key: L.label,
                        class: "wf-vers-diff-group"
                      }, [
                        v("strong", null, j(L.label), 1),
                        (b(!0), C(de, null, Me(f(e4)(L.rows), (T) => (b(), C("span", {
                          key: T.id
                        }, j(T.name), 1))), 128))
                      ])), [
                        [Io, L.rows.length]
                      ])), 128))
                    ], 64)) : (b(), C("p", S4, "No input, result, step, or connection changes were recorded."))
                  ])) : Y("", !0)
                ], 64)) : Y("", !0)
              ])) : Y("", !0)
            ], 64)) : (b(), C("p", i4, " No versions published yet. Publish to save the current Workflow as v1; you can keep editing it as a draft. "))
          ], 64))
        ]),
        _: 1
      })
    ], 64));
  }
}), N4 = { class: "wf-sim-hint" }, I4 = {
  key: 1,
  class: "wf-runs-loading",
  role: "status"
}, M4 = { class: "wf-sim-field" }, T4 = {
  key: 1,
  class: "wf-published-run-launcher"
}, O4 = /* @__PURE__ */ Ce({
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
        const y = await vp(n.workflowId, n.publishedVersion);
        if (h !== c) return;
        if (y.version !== n.publishedVersion)
          throw new Error("Published version does not match the request");
        o.value = y.input_schema, a.value = !0;
      } catch (y) {
        h === c && (l.value = sb(y, "Could not read the published Workflow"));
      }
    }
    function p(h) {
      h || i("close");
    }
    return Ne(() => [n.workflowId, n.publishedVersion], () => {
      d();
    }, { immediate: !0 }), rt(() => {
      c += 1;
    }), (h, y) => (b(), ue(f(Ht), {
      visible: !0,
      modal: "",
      "dismissable-mask": "",
      header: "Run published Workflow",
      class: "wf-sim-pop wf-published-run-dialog",
      "onUpdate:visible": p
    }, {
      footer: le(() => [
        B(f(we), {
          label: "Close",
          severity: "secondary",
          text: "",
          onClick: y[2] || (y[2] = (k) => i("close"))
        })
      ]),
      default: le(() => [
        v("p", N4, " Run published version " + j(e.publishedVersion) + " with the selected account. Follow its progress in Past runs. ", 1),
        l.value ? (b(), ue(f(Xe), {
          key: 0,
          class: "wf-sim-err",
          severity: "error",
          closable: !1
        }, {
          default: le(() => [
            me(j(l.value), 1)
          ]),
          _: 1
        })) : a.value ? (b(), C(de, { key: 2 }, [
          v("div", M4, [
            y[4] || (y[4] = v("span", { class: "wf-sim-label" }, "Input", -1)),
            B(Wl, {
              mode: "value",
              schema: o.value,
              "model-value": r.value,
              "reset-key": f(c),
              rows: 5,
              "onUpdate:modelValue": y[0] || (y[0] = (k) => r.value = k),
              onValid: y[1] || (y[1] = (k) => s.value = k)
            }, null, 8, ["schema", "model-value", "reset-key"])
          ]),
          s.value ? Y("", !0) : (b(), ue(f(Xe), {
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
          s.value ? (b(), C("div", T4, [
            B(er, {
              tag: "wc-manual-task-launcher",
              attrs: { target: u.value, parent: e.workflowId, title: "Published Workflow run" }
            }, null, 8, ["attrs"])
          ])) : Y("", !0)
        ], 64)) : (b(), C("div", I4, [
          B(f(xt), {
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
}), A4 = { class: "wf-trigger-description" }, R4 = { class: "wf-trigger-body" }, D4 = {
  key: 2,
  class: "wf-trigger-loading"
}, P4 = /* @__PURE__ */ Ce({
  __name: "AddTriggerPanel",
  props: {
    workflowId: {},
    publishedVersion: {}
  },
  emits: ["close"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = W(() => TT(n.workflowId, n.publishedVersion)), r = G(!1), s = G("");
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
    return (l, c) => (b(), ue(f(Ht), {
      visible: !0,
      modal: "",
      "dismissable-mask": "",
      header: f(IT),
      class: "wf-trigger-modal",
      "onUpdate:visible": a
    }, {
      default: le(() => [
        v("p", A4, j(f(MT)), 1),
        v("div", R4, [
          r.value ? (b(), ue(kn(o.value.tag), zo({ key: 0 }, o.value.attrs, {
            onClose: c[0] || (c[0] = (u) => i("close"))
          }), null, 16)) : s.value ? (b(), ue(f(Xe), {
            key: 1,
            class: "wf-setup-error",
            severity: "error",
            closable: !1
          }, {
            default: le(() => [
              me(j(s.value), 1)
            ]),
            _: 1
          })) : (b(), C("div", D4, [
            B(f(xt), {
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
}), L4 = {
  key: 0,
  class: "wf-callpick-selected"
}, B4 = { class: "wf-callpick-selected-top" }, V4 = { class: "wf-callpick-badges" }, F4 = { class: "wf-callpick-io" }, z4 = { class: "wf-callpick-ico" }, H4 = { class: "wf-callpick-main" }, U4 = { class: "wf-callpick-title" }, q4 = { class: "wf-callpick-meta" }, W4 = { key: 0 }, j4 = { key: 1 }, G4 = { class: "wf-callpick-schema" }, Y4 = ["title"], X4 = /* @__PURE__ */ Ce({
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
        s.value = g.map((E) => Aw(E, {}, [], n.workflowId)).filter((E) => E.callable && !!E.published_version);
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
    function p(g) {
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
    return (g, E) => (b(), ue(Ow, {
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
        c.value ? (b(), C("div", L4, [
          v("div", B4, [
            B(f(re), {
              icon: "tabler:route",
              "aria-hidden": "true"
            }),
            v("span", null, j(c.value.title), 1)
          ]),
          v("div", V4, [
            B(f($t), {
              class: "wf-callpick-badge",
              severity: "success",
              value: `Published v${c.value.published_version}`
            }, null, 8, ["value"]),
            c.value.has_draft_changes ? (b(), ue(f($t), {
              key: 0,
              class: "wf-callpick-badge",
              severity: "warn",
              value: "Draft changes"
            })) : Y("", !0)
          ]),
          v("div", F4, [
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
        v("span", z4, [
          B(f(re), {
            icon: "tabler:route",
            "aria-hidden": "true"
          })
        ]),
        v("span", H4, [
          v("span", U4, j(x.title), 1),
          v("span", q4, [
            x.is_current ? (b(), C("span", W4, "Current")) : Y("", !0),
            v("span", null, "v" + j(x.published_version), 1),
            x.has_draft_changes ? (b(), C("span", j4, "Draft")) : Y("", !0)
          ]),
          v("span", G4, [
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
          title: p(x)
        }, [
          B(f(re), {
            icon: d(x),
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ], 10, Y4)
      ]),
      _: 1
    }, 8, ["rows", "loading", "error"]));
  }
}), K4 = {
  class: "wf-retries",
  "aria-label": "Retries"
}, Z4 = { class: "wf-retry-heading" }, J4 = { class: "wf-panel-hint" }, Q4 = { class: "wf-retry-field" }, e8 = { class: "wf-panel-hint" }, t8 = ["for"], n8 = { class: "wf-panel-hint" }, o8 = { class: "wf-retry-field" }, i8 = { class: "wf-panel-hint" }, r8 = { class: "wf-retry-field" }, s8 = { class: "wf-panel-hint" }, a8 = { class: "wf-retry-heading" }, l8 = ["for"], u8 = {
  key: 0,
  class: "wf-panel-hint",
  role: "alert"
}, c8 = { class: "wf-panel-hint" }, d8 = /* @__PURE__ */ Ce({
  __name: "RetryPolicyPanel",
  props: {
    node: {},
    execution: {}
  },
  emits: ["update-node"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = W(() => n.node.retry_policy || n.execution.retry_policy || void 0), r = W(() => n.execution.retry_policy || void 0), s = W(() => o.value?.maximum_attempts === 0), a = W(() => s.value && !p(n.node.schedule_to_close_timeout || n.execution.schedule_to_close_timeout).trim()), l = ["NotFound", "AlreadyExists", "Invalid", "PermissionDenied", "Unavailable", "Internal", "Canceled", "Conflict", "Timeout", "RateLimited"], c = [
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
    function p(y) {
      return typeof y == "number" ? `${y}ms` : String(y ?? "");
    }
    function h(y) {
      return y.target.value.trim();
    }
    return (y, k) => (b(), C("section", K4, [
      v("div", Z4, [
        k[5] || (k[5] = v("h3", { class: "wf-panel-label" }, "Retries", -1)),
        e.node.retry_policy ? (b(), ue(f(we), {
          key: 1,
          label: "Reset",
          "aria-label": "Reset retry policy",
          size: "small",
          text: "",
          onClick: k[1] || (k[1] = (g) => i("update-node", { retry_policy: !1 }))
        })) : (b(), ue(f(we), {
          key: 0,
          label: "Override",
          "aria-label": "Override retry policy",
          size: "small",
          text: "",
          onClick: k[0] || (k[0] = (g) => i("update-node", { retry_policy: { ...r.value } }))
        }))
      ]),
      v("p", J4, j(o.value ? "Maximum attempts includes the first attempt and defaults to 3. A zero attempt limit requires a total window." : "One attempt. Override the retry policy to retry failed attempts."), 1),
      o.value ? (b(), C(de, { key: 0 }, [
        v("div", Q4, [
          k[6] || (k[6] = v("label", {
            class: "wf-retry-label",
            for: "wf-retry-attempts"
          }, "Maximum attempts", -1)),
          B(f(Wo), {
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
          v("p", e8, "Block default: " + j(r.value ? r.value.maximum_attempts ?? 3 : "one attempt"), 1)
        ]),
        (b(), C(de, null, Me(c, (g) => v("div", {
          key: g.field,
          class: "wf-retry-field"
        }, [
          v("label", {
            class: "wf-retry-label",
            for: `wf-retry-${g.field}`
          }, j(g.label), 9, t8),
          B(f(ct), {
            id: `wf-retry-${g.field}`,
            class: "wf-input",
            "model-value": p(o.value[g.field]),
            "aria-label": g.label,
            placeholder: g.default,
            onChange: (E) => d(g.field, h(E) || void 0)
          }, null, 8, ["id", "model-value", "aria-label", "placeholder", "onChange"]),
          v("p", n8, "Block default: " + j(p(r.value?.[g.field]) || (r.value ? g.default : "no policy")), 1)
        ])), 64)),
        v("div", o8, [
          k[7] || (k[7] = v("label", {
            class: "wf-retry-label",
            for: "wf-retry-backoff"
          }, "Backoff coefficient", -1)),
          B(f(Wo), {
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
          v("p", i8, "Block default: " + j(r.value ? r.value.backoff_coefficient ?? 2 : "no policy"), 1)
        ]),
        v("div", r8, [
          k[8] || (k[8] = v("span", {
            id: "wf-retry-kinds-label",
            class: "wf-retry-label"
          }, "Non-retryable error kinds", -1)),
          B(f(mr), {
            class: "wf-retry-kinds",
            "model-value": o.value.non_retryable_error_types || [],
            options: l,
            multiple: "",
            "aria-labelledby": "wf-retry-kinds-label",
            "onUpdate:modelValue": k[4] || (k[4] = (g) => d("non_retryable_error_types", g ?? []))
          }, null, 8, ["model-value"]),
          v("p", s8, "Block default: " + j(r.value?.non_retryable_error_types?.join(", ") || "none"), 1)
        ])
      ], 64)) : Y("", !0),
      (b(), C(de, null, Me(u, (g) => v("div", {
        key: g.field,
        class: "wf-retry-field"
      }, [
        v("div", a8, [
          v("label", {
            class: "wf-retry-label",
            for: `wf-retry-${g.field}`
          }, j(g.label), 9, l8),
          e.node[g.field] !== void 0 && e.node[g.field] !== !1 ? (b(), ue(f(we), {
            key: 0,
            label: "Reset",
            "aria-label": `Reset ${g.label.toLowerCase()}`,
            text: "",
            size: "small",
            onClick: (E) => i("update-node", { [g.field]: !1 })
          }, null, 8, ["aria-label", "onClick"])) : Y("", !0)
        ]),
        B(f(ct), {
          id: `wf-retry-${g.field}`,
          class: "wf-input",
          "model-value": p(e.node[g.field] || e.execution[g.field]),
          "aria-label": g.label,
          "aria-required": g.field === "schedule_to_close_timeout" && s.value,
          invalid: g.field === "schedule_to_close_timeout" && a.value,
          placeholder: "No timeout",
          onChange: (E) => i("update-node", { [g.field]: h(E) || !1 })
        }, null, 8, ["id", "model-value", "aria-label", "aria-required", "invalid", "onChange"]),
        g.field === "schedule_to_close_timeout" && a.value ? (b(), C("p", u8, "A zero attempt limit requires a positive total window.")) : Y("", !0),
        v("p", c8, "Block default: " + j(p(e.execution[g.field]) || "no timeout") + ". Use durations such as 500ms or 30s.", 1)
      ])), 64))
    ]));
  }
}), f8 = "Checked after every pass. Reference result (the last pass’s output), state or iteration — a bare name reads from state.", p8 = "Safety cap. If the condition still holds after this many passes, the step fails with MAX_ITERATIONS_EXCEEDED — wire its Failed port to recover instead of ending the run. 0 uses the default (8).", h8 = "Runs the same steps once per item of a list. Wire those steps from the “each item” port; the collected results continue from “all results”. How many run at the same time is the batch size below.", v8 = "How many items run at the same time. Default 8.", g8 = "Attempts every item and keeps going when one fails. The output is one entry per item, each carrying its result or its error { code, message }.", m8 = "Stops at the first item that fails — that failure becomes this step’s failure (route it with the Failed port). The output is the results array in source order.", y8 = "Runs the selected Workflow and waits for it to finish. Its result continues from the Finished port; if it fails, the Failed port carries { code, message }.";
function w8(e) {
  const t = e && typeof e == "object" && !Array.isArray(e) ? e : {};
  return typeof t.predicate == "string" ? t.predicate : "";
}
function b8(e, t) {
  return { ...e && typeof e == "object" && !Array.isArray(e) ? e : {}, predicate: t.trim() };
}
function k8(e) {
  return "config" in e;
}
const Ki = "The assistant couldn’t draft these settings.";
async function _8(e) {
  let t;
  try {
    t = (await ho.post(`/api/v1/workflows/${encodeURIComponent(e.workflowId)}/assist/config`, {
      intent: e.intent,
      node_id: e.nodeId,
      ...e.upstreamSchema ? { upstream_schema: e.upstreamSchema } : {}
    }, { timeout: 105e3 })).data;
  } catch (i) {
    const o = i?.response?.data;
    return o && typeof o == "object" && (typeof o.message == "string" || typeof o.code == "string") ? { error: Qn(o, Ki) } : cp(i) === 404 ? { error: uc, unavailable: !0 } : o ? { error: Qn(o, Ki) } : { error: i instanceof Error && i.message ? i.message : Ki };
  }
  if (!t || typeof t != "object") return { error: uc, unavailable: !0 };
  const n = t;
  return n.success === !1 ? { error: Qn(n, Ki) } : !n.config || typeof n.config != "object" || Array.isArray(n.config) ? { error: "The assistant returned no settings." } : {
    config: n.config,
    notes: typeof n.notes == "string" && n.notes.trim() ? n.notes.trim() : void 0,
    ...n.config_schema && typeof n.config_schema == "object" && !Array.isArray(n.config_schema) ? { configSchema: n.config_schema } : {}
  };
}
const $8 = {
  class: "wf-config-assist",
  "aria-label": "Describe this step"
}, E8 = ["for"], x8 = { class: "wf-config-assist__compose" }, S8 = {
  key: 1,
  class: "wf-config-assist__preview",
  role: "region",
  "aria-label": "Drafted settings"
}, C8 = { class: "wf-config-assist__preview-head" }, N8 = {
  key: 0,
  class: "wf-config-assist__notes"
}, I8 = { class: "wf-config-assist__changes" }, M8 = {
  key: 0,
  class: "wf-config-assist__before"
}, T8 = { class: "wf-config-assist__after" }, O8 = { class: "wf-config-assist__actions" }, Xa = "This step changed while the draft was being prepared. Review the current settings and draft again.", fg = /* @__PURE__ */ Ce({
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
    let p = 0, h = "";
    function y(N) {
      const S = /* @__PURE__ */ new WeakSet();
      function L(T, H) {
        if (H > 20) return "[max-depth]";
        if (!T || typeof T != "object") return T;
        if (S.has(T)) return "[cycle]";
        if (S.add(T), Array.isArray(T)) {
          const se = T.map((ce) => L(ce, H + 1));
          return S.delete(T), se;
        }
        const J = {};
        for (const se of Object.keys(T).sort())
          J[se] = L(T[se], H + 1);
        return S.delete(T), J;
      }
      try {
        return JSON.stringify(L(N, 0));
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
      p += 1, h = "", o.value = "", r.value = !1, s.value = N ? Xa : "", a.value = "", l.value = null, c.value = null, u.value = null, d.value = !1;
    }
    Ne(k, $, { flush: "sync" }), Ne(E, (N) => {
      if (h && N === h) {
        h = "";
        return;
      }
      const S = r.value || l.value !== null;
      p += 1, r.value = !1, l.value = null, a.value = "", u.value = null, d.value = !1, S && (s.value = Xa);
    }, { flush: "sync" }), rt(() => {
      p += 1;
    });
    function m(N, S) {
      return y(N) === y(S);
    }
    function I(N) {
      const S = g.value.properties;
      if (S && typeof S == "object" && !Array.isArray(S)) {
        const L = S[N];
        if (L && typeof L == "object" && !Array.isArray(L)) {
          const T = L.title;
          if (typeof T == "string" && T.trim()) return T.trim();
        }
      }
      return N.replace(/_/g, " ").replace(/^./, (L) => L.toUpperCase());
    }
    function w(N) {
      if (N === void 0) return "Not set";
      if (typeof N == "string") return N || "Empty";
      if (Array.isArray(N)) return `${N.length} item${N.length === 1 ? "" : "s"}`;
      if (N && typeof N == "object") {
        const S = N, L = S.properties && typeof S.properties == "object" && !Array.isArray(S.properties) ? Object.keys(S.properties) : [];
        if (S.type === "object" || L.length) {
          const T = Array.isArray(S.required) ? S.required.length : 0;
          return `${L.length} field${L.length === 1 ? "" : "s"}${T ? ` · ${T} required` : ""}`;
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
      label: I(N),
      before: n.currentConfig[N],
      after: l.value?.[N],
      changed: !m(n.currentConfig[N], l.value?.[N])
    })));
    function M(N, S = 0) {
      if (!N || typeof N != "object" || Array.isArray(N) || S > 12) return S > 12;
      const L = N;
      if (L.picker != null || L.class != null) return !0;
      const T = L.properties;
      return T && typeof T == "object" && !Array.isArray(T) && Object.values(T).some((H) => M(H, S + 1)) || M(L.items, S + 1) ? !0 : M(L.additionalProperties, S + 1);
    }
    function D(N, S, L) {
      const T = L && typeof L == "object" && !Array.isArray(L) ? L : {};
      if (!(T.type === "object" || !!T.properties && typeof T.properties == "object" && !Array.isArray(T.properties)) || !N || typeof N != "object" || Array.isArray(N) || !S || typeof S != "object" || Array.isArray(S)) return S;
      const J = T.properties && typeof T.properties == "object" && !Array.isArray(T.properties) ? T.properties : {}, se = { ...N };
      for (const [ce, Q] of Object.entries(S)) {
        const oe = J[ce] ?? (T.additionalProperties && typeof T.additionalProperties == "object" ? T.additionalProperties : void 0);
        se[ce] = D(se[ce], Q, oe);
      }
      return se;
    }
    function R(N) {
      const S = g.value.properties, L = S && typeof S == "object" && !Array.isArray(S) ? S : {};
      if (!Object.keys(L).length) return { ...n.currentConfig, ...N };
      const T = {};
      for (const [H, J] of Object.entries(N)) {
        const se = L[H], ce = se && typeof se == "object" && !Array.isArray(se) ? se : {};
        M(ce) || (T[H] = J);
      }
      return D(n.currentConfig, T, g.value);
    }
    async function V() {
      const N = o.value.trim();
      if (!N || r.value) return;
      r.value = !0;
      const S = ++p, L = x.value;
      s.value = "", d.value = !1;
      const T = await _8({
        workflowId: n.workflowId,
        nodeId: n.resetKey,
        intent: N,
        ...n.upstreamSchema ? { upstreamSchema: n.upstreamSchema } : {}
      });
      if (S === p) {
        if (L !== x.value) {
          r.value = !1, l.value = null, a.value = "", s.value = Xa;
          return;
        }
        if (r.value = !1, !k8(T)) {
          s.value = T.error, l.value = null, a.value = "";
          return;
        }
        T.configSchema && (c.value = T.configSchema), l.value = R(T.config), a.value = T.notes || "";
      }
    }
    function O() {
      l.value = null, a.value = "", s.value = "";
    }
    function Z() {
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
    return (N, S) => (b(), C("section", $8, [
      v("label", {
        class: "wf-config-assist__label",
        for: `wf-config-intent-${e.resetKey}`
      }, "Describe this step", 8, E8),
      v("div", x8, [
        B(f(Ul), {
          id: `wf-config-intent-${e.resetKey}`,
          modelValue: o.value,
          "onUpdate:modelValue": S[0] || (S[0] = (L) => o.value = L),
          class: "wf-textarea",
          rows: "2",
          placeholder: "Explain how this step should behave…",
          onKeydown: [
            nt(Re(V, ["meta", "prevent"]), ["enter"]),
            nt(Re(V, ["ctrl", "prevent"]), ["enter"])
          ]
        }, null, 8, ["id", "modelValue", "onKeydown"]),
        B(f(we), {
          class: "wf-config-assist__draft",
          disabled: !o.value.trim() || r.value,
          loading: r.value,
          onClick: V
        }, {
          default: le(() => [
            r.value ? Y("", !0) : (b(), ue(f(re), {
              key: 0,
              icon: "tabler:sparkles",
              "aria-hidden": "true"
            })),
            v("span", null, j(r.value ? "Drafting…" : "Draft with AI"), 1)
          ]),
          _: 1
        }, 8, ["disabled", "loading"])
      ]),
      s.value ? (b(), ue(f(Xe), {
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
      l.value ? (b(), C("div", S8, [
        v("div", C8, [
          S[1] || (S[1] = v("strong", null, "Review drafted settings", -1)),
          v("span", null, j(P.value.filter((L) => L.changed).length) + " changed", 1)
        ]),
        a.value ? (b(), C("p", N8, j(a.value), 1)) : Y("", !0),
        v("dl", I8, [
          (b(!0), C(de, null, Me(P.value, (L) => (b(), C("div", {
            key: L.key,
            class: _e({ "is-unchanged": !L.changed })
          }, [
            v("dt", null, j(L.label), 1),
            v("dd", null, [
              L.changed ? (b(), C("span", M8, j(w(L.before)), 1)) : Y("", !0),
              v("span", T8, j(w(L.after)), 1)
            ])
          ], 2))), 128))
        ]),
        v("div", O8, [
          B(f(we), {
            class: "wf-config-assist__accept",
            onClick: Z
          }, {
            default: le(() => [...S[2] || (S[2] = [
              me("Accept", -1)
            ])]),
            _: 1
          }),
          B(f(we), {
            severity: "secondary",
            text: "",
            onClick: O
          }, {
            default: le(() => [...S[3] || (S[3] = [
              me("Cancel", -1)
            ])]),
            _: 1
          })
        ])
      ])) : d.value ? (b(), ue(f(Xe), {
        key: 2,
        class: "wf-config-assist__applied",
        severity: "success",
        closable: !1
      }, {
        default: le(() => [
          S[5] || (S[5] = v("span", null, "Draft applied. You can edit every field below.", -1)),
          B(f(we), {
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
function Zi(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function A8(e) {
  const t = Array.isArray(e.type) ? e.type.find((n) => n !== "null") : e.type;
  return t === "string" || t === "number" || t === "integer" || t === "boolean" || t === "array" ? t === "integer" ? "number" : t : "unknown";
}
function pg(e, t = !1) {
  const n = [];
  function i(o, r = "", s = 0) {
    if (s > 10) return;
    const a = Zi(o), l = Zi(a.properties);
    for (const [c, u] of Object.entries(l)) {
      const d = Zi(u), p = r ? `${r}.${c}` : c, h = A8(d), y = typeof d.title == "string" && d.title.trim() ? d.title.trim() : c.replace(/_/g, " ");
      h === "array" ? t && n.push({ path: p, label: y, type: h }) : h === "unknown" && Object.keys(Zi(d.properties)).length ? i(d, p, s + 1) : t || n.push({ path: p, label: y, type: h });
    }
  }
  return i(e), n;
}
function Bf(e) {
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
function R8(e) {
  return `'${e.replace(/\\/g, "\\\\").replace(/'/g, "\\'")}'`;
}
function D8(e, t, n = "output") {
  const i = e.field.trim();
  if (!i) return "";
  const o = `${n}.${i}`;
  if (e.operator === "truthy") return `${o} == true`;
  if (e.operator === "falsy") return `${o} == false`;
  const r = { eq: "==", neq: "!=", gt: ">", gte: ">=", lt: "<", lte: "<=" }[e.operator];
  if (!r) return "";
  const s = e.value.trim();
  if (!s) return "";
  const a = t === "number" && Number.isFinite(Number(s)) ? String(Number(s)) : R8(s);
  return `${o} ${r} ${a}`;
}
function P8(e, t = "output") {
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
const L8 = ["aria-label"], B8 = {
  key: 0,
  class: "wf-predicate-row"
}, V8 = { key: 0 }, F8 = {
  key: 1,
  class: "wf-panel-hint wf-panel-hint--warn"
}, z8 = { class: "wf-predicate-advanced" }, Vf = /* @__PURE__ */ Ce({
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
    const n = e, i = t, o = W(() => pg(n.schema)), r = G({ field: "", operator: "eq", value: "" }), s = G(!0), a = G("");
    let l = !1;
    const c = W(() => o.value.find((m) => m.path === r.value.field)), u = W(() => Bf(c.value?.type || "unknown")), d = W(() => r.value.operator !== "truthy" && r.value.operator !== "falsy"), p = W(() => c.value?.type === "number" ? "number" : "text"), h = W(() => {
      const m = Number(r.value.value);
      return r.value.value.trim() !== "" && Number.isFinite(m) ? m : null;
    });
    function y(m) {
      a.value = m || "";
      const I = P8(m || "", n.root);
      I && o.value.some((w) => w.path === I.field) ? (r.value = I, s.value = !0) : (r.value = { field: "", operator: "eq", value: "" }, s.value = !m);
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
      const m = D8(r.value, c.value?.type || "unknown", n.root);
      k(m);
    }
    function E(m) {
      r.value.value = m == null ? "" : String(m), g();
    }
    function x(m) {
      r.value.field = m || "";
      const I = Bf(c.value?.type || "unknown").map((w) => w.value);
      I.includes(r.value.operator) || (r.value.operator = I[0] || "eq"), r.value.value = "", g();
    }
    function $(m) {
      m && (r.value.operator = m, g());
    }
    return (m, I) => (b(), C("section", {
      class: _e(["wf-predicate", { "is-compact": e.compact }]),
      "aria-label": e.label
    }, [
      o.value.length ? (b(), C("div", B8, [
        v("label", null, [
          I[4] || (I[4] = v("span", null, "Field", -1)),
          B(f(Ft), {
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
          I[5] || (I[5] = v("span", null, "Check", -1)),
          B(f(Ft), {
            "model-value": r.value.operator,
            options: u.value,
            "option-label": "label",
            "option-value": "value",
            disabled: !r.value.field,
            "aria-label": "Condition operator",
            "onUpdate:modelValue": $
          }, null, 8, ["model-value", "options", "disabled"])
        ]),
        d.value ? (b(), C("label", V8, [
          I[6] || (I[6] = v("span", null, "Value", -1)),
          p.value === "number" ? (b(), ue(f(Wo), {
            key: 0,
            "model-value": h.value,
            disabled: !r.value.field,
            "use-grouping": !1,
            "aria-label": "Condition value",
            placeholder: "Enter a value",
            "onUpdate:modelValue": E
          }, null, 8, ["model-value", "disabled"])) : (b(), ue(f(ct), {
            key: 1,
            modelValue: r.value.value,
            "onUpdate:modelValue": I[0] || (I[0] = (w) => r.value.value = w),
            disabled: !r.value.field,
            "aria-label": "Condition value",
            placeholder: "Enter a value",
            onChange: g
          }, null, 8, ["modelValue", "disabled"]))
        ])) : Y("", !0)
      ])) : (b(), C("p", F8, "Connect a step with declared output fields to build this visually.")),
      B(f(ab), {
        collapsed: s.value,
        "onUpdate:collapsed": I[3] || (I[3] = (w) => s.value = w),
        class: "wf-predicate-disclosure",
        header: "Advanced expression",
        toggleable: ""
      }, {
        default: le(() => [
          v("div", z8, [
            B(f(ct), {
              modelValue: a.value,
              "onUpdate:modelValue": I[1] || (I[1] = (w) => a.value = w),
              class: "wf-input wf-mono",
              "aria-label": "Condition expression",
              placeholder: "output.status == 'ready'",
              onChange: I[2] || (I[2] = (w) => k(a.value.trim()))
            }, null, 8, ["modelValue"]),
            I[7] || (I[7] = v("p", { class: "wf-panel-hint" }, "Use expr-lang only when the visual controls cannot express the rule.", -1))
          ])
        ]),
        _: 1
      }, 8, ["collapsed"])
    ], 10, L8));
  }
}), H8 = { class: "wf-panel-hint" }, U8 = { class: "wf-panel-hint" }, q8 = { class: "wf-panel-hint" }, W8 = { class: "wf-panel-hint" }, j8 = { class: "wf-panel-hint" }, G8 = { class: "wf-panel-hint" }, Y8 = {
  key: 0,
  class: "wf-panel-hint wf-panel-hint--warn"
}, X8 = /* @__PURE__ */ Ce({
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
      n.node?.kind === "branch" && (r.value = w8(o.value));
    }, { immediate: !0 });
    function s() {
      i("update-node", { config: b8(o.value, r.value) });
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
    function p(N) {
      const S = Number(N);
      u.value = Number.isFinite(S) ? S : 0, d();
    }
    function h(N) {
      c.value = N, d();
    }
    const y = G(""), k = G(8), g = G(!1), E = W(() => pg(n.upstreamSchema, !0)), x = [
      { label: "Stop — fail this step at the first failed item", value: !1 },
      { label: "Continue — attempt every item, collect each result or error", value: !0 }
    ];
    Ne(() => n.node?.id, () => {
      if (!Ho(n.node?.kind)) return;
      const N = UC(n.node?.kind, o.value);
      y.value = N.sourceKey, k.value = N.batchSize, g.value = N.continueOnError;
    }, { immediate: !0 });
    function $() {
      i("update-node", qC(o.value, {
        sourceKey: y.value,
        batchSize: k.value,
        continueOnError: g.value
      }));
    }
    function m(N) {
      y.value = N || "", $();
    }
    function I(N) {
      g.value = N, $();
    }
    function w(N) {
      const S = Number(N);
      k.value = Math.max(1, Math.round(Number.isFinite(S) ? S : 1)), $();
    }
    const P = G("wait_all"), M = G("object"), D = [
      { label: "Wait for all — every incoming path must finish first", value: "wait_all" },
      { label: "First wins — continue as soon as one path arrives", value: "first_wins" }
    ], R = [
      { label: "Object — merge each path’s output by key", value: "object" },
      { label: "Array — collect each path’s output as a list", value: "array" }
    ];
    Ne(() => n.node?.id, () => {
      ri(n.node?.kind) && (P.value = LC(n.node?.kind, o.value), M.value = BC(o.value));
    }, { immediate: !0 });
    const V = W(
      () => P.value === "wait_all" && n.combineBranchConflict ? zC(n.combineBranchConflict) : ""
    );
    function O() {
      i("update-node", VC(o.value, P.value, M.value));
    }
    function Z(N) {
      N && (P.value = N, O());
    }
    function _(N) {
      N && (M.value = N, O());
    }
    return (N, S) => e.node.kind === "branch" ? (b(), C(de, { key: 0 }, [
      S[1] || (S[1] = v("p", { class: "wf-panel-hint" }, [
        me("Set the condition, then connect "),
        v("strong", null, "True"),
        me(" and "),
        v("strong", null, "False"),
        me(" to the steps that should run. Exactly one path runs.")
      ], -1)),
      S[2] || (S[2] = v("div", { class: "wf-panel-label" }, "Condition", -1)),
      B(Vf, {
        "model-value": r.value,
        schema: e.upstreamSchema,
        "onUpdate:modelValue": a
      }, null, 8, ["model-value", "schema"]),
      B(fg, {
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
      B(Vf, {
        "model-value": c.value,
        schema: e.upstreamSchema,
        root: "input",
        label: "Repeat while",
        "onUpdate:modelValue": h
      }, null, 8, ["model-value", "schema"]),
      v("p", H8, j(f(f8)), 1),
      S[6] || (S[6] = v("div", { class: "wf-panel-label" }, "Max iterations", -1)),
      B(f(Wo), {
        "model-value": u.value,
        min: 0,
        "use-grouping": !1,
        class: "wf-input",
        placeholder: "8",
        "aria-label": "Max iterations",
        "onUpdate:modelValue": p
      }, null, 8, ["model-value"]),
      v("p", U8, j(f(p8)), 1)
    ], 64)) : f(Ho)(e.node.kind) ? (b(), C(de, { key: 2 }, [
      v("p", q8, j(f(h8)), 1),
      S[7] || (S[7] = v("div", { class: "wf-panel-label" }, "Items to iterate", -1)),
      E.value.length ? (b(), ue(f(Ft), {
        key: 0,
        "model-value": y.value || null,
        options: E.value,
        "option-label": "label",
        "option-value": "path",
        class: "wf-input",
        placeholder: "Choose an array field…",
        "aria-label": "Items to iterate",
        "onUpdate:modelValue": m
      }, null, 8, ["model-value", "options"])) : (b(), ue(f(ct), {
        key: 1,
        modelValue: y.value,
        "onUpdate:modelValue": S[0] || (S[0] = (L) => y.value = L),
        class: "wf-input wf-mono",
        placeholder: "items",
        "aria-label": "Source array key",
        onChange: $
      }, null, 8, ["modelValue"])),
      S[8] || (S[8] = v("p", { class: "wf-panel-hint" }, "The upstream field holding the array to fan out over — one run of the body per item.", -1)),
      S[9] || (S[9] = v("div", { class: "wf-panel-label" }, "Batch size", -1)),
      B(f(Wo), {
        "model-value": k.value,
        min: 1,
        "use-grouping": !1,
        class: "wf-input",
        "aria-label": "Batch size",
        "onUpdate:modelValue": w
      }, null, 8, ["model-value"]),
      v("p", W8, j(f(v8)), 1),
      S[10] || (S[10] = v("div", { class: "wf-panel-label" }, "If an item fails", -1)),
      B(f(Ft), {
        "model-value": g.value,
        options: x,
        "option-label": "label",
        "option-value": "value",
        class: "wf-input",
        "aria-label": "If an item fails",
        "onUpdate:modelValue": I
      }, null, 8, ["model-value"]),
      v("p", j8, j(g.value ? f(g8) : f(m8)), 1)
    ], 64)) : f(ri)(e.node.kind) ? (b(), C(de, { key: 3 }, [
      S[11] || (S[11] = v("p", { class: "wf-panel-hint" }, "Use it to bring several paths back into one. Choose below whether it waits for every path to finish or continues on the first to arrive.", -1)),
      S[12] || (S[12] = v("div", { class: "wf-panel-label" }, "When to continue", -1)),
      B(f(Ft), {
        "model-value": P.value,
        options: D,
        "option-label": "label",
        "option-value": "value",
        class: "wf-input",
        "aria-label": "When to continue",
        "onUpdate:modelValue": Z
      }, null, 8, ["model-value"]),
      v("p", G8, j(P.value === "wait_all" ? "Waits for every incoming path to finish, then continues once. Use it when parallel work must all complete before the next step." : "Continues the moment the first path arrives, without waiting for the rest. Use it to bring Condition paths back together, where only one ever runs."), 1),
      V.value ? (b(), C("p", Y8, [
        B(f(re), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        me(" " + j(V.value), 1)
      ])) : Y("", !0),
      S[13] || (S[13] = v("div", { class: "wf-panel-label" }, "Combine as", -1)),
      B(f(Ft), {
        "model-value": M.value,
        options: R,
        "option-label": "label",
        "option-value": "value",
        class: "wf-input",
        "aria-label": "Combine as",
        "onUpdate:modelValue": _
      }, null, 8, ["model-value"]),
      S[14] || (S[14] = v("p", { class: "wf-panel-hint" }, "How the arriving outputs are shaped before they continue.", -1))
    ], 64)) : Y("", !0);
  }
}), K8 = { class: "fm-top" }, Z8 = {
  key: 0,
  class: "fm-note"
}, J8 = {
  key: 1,
  class: "fm-err"
}, Q8 = {
  key: 2,
  class: "fm-armbar"
}, eL = {
  key: 3,
  class: "fm-contract-missing"
}, tL = {
  key: 4,
  class: "fm-empty fm-no-mapping"
}, nL = {
  key: 5,
  class: "fm-cols"
}, oL = {
  class: "fm-col fm-col--src",
  "aria-label": "Source fields"
}, iL = { class: "fm-col-hd" }, rL = { class: "fm-pills" }, sL = ["aria-expanded", "aria-label", "onClick"], aL = {
  key: 1,
  class: "fm-twist-sp",
  "aria-hidden": "true"
}, lL = ["title", "onClick", "onDragstart"], uL = { class: "fm-pill-name" }, cL = { class: "fm-pill-type" }, dL = {
  key: 0,
  class: "fm-empty"
}, fL = {
  class: "fm-col fm-col--tgt",
  "aria-label": "Target fields"
}, pL = { class: "fm-col-hd" }, hL = { class: "fm-raw" }, vL = ["value", "placeholder"], gL = {
  key: 1,
  class: "fm-rows"
}, mL = {
  key: 0,
  class: "fm-empty"
}, yL = ["data-test", "onDragover", "onDragleave", "onDrop"], wL = ["aria-label", "onClick"], bL = { class: "fm-row-name" }, kL = {
  key: 0,
  class: "fm-req"
}, _L = { class: "fm-row-type" }, $L = {
  key: 1,
  class: "fm-compat fm-compat--warn",
  title: "This field's type may not match the target"
}, EL = {
  key: 0,
  class: "fm-simple-row"
}, xL = ["value", "aria-label", "onChange"], SL = { value: "" }, CL = ["value"], NL = ["aria-label", "onClick"], IL = {
  key: 1,
  class: "fm-row-body"
}, ML = ["value", "aria-label", "onChange"], TL = {
  key: 0,
  value: "skip"
}, OL = ["onClick"], AL = ["value", "placeholder", "aria-label", "onInput"], RL = ["value", "placeholder", "aria-label", "onInput"], DL = ["aria-label", "onClick"], PL = {
  key: 2,
  class: "fm-empty"
}, LL = /* @__PURE__ */ Ce({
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
    const n = e, i = t, o = G([]), r = G(!1), s = G(""), a = G(null), l = G({}), c = G(null), u = G(!1), d = G(!1), p = W(() => n.sourceRoot || "output"), h = W(() => ov(n.sourceSchema, p.value)), y = W(() => $I(n.sourceSchema, p.value)), k = W(() => h.value.length ? h.value : y.value ? [y.value] : []), g = W(() => wi(n.targetSchema)), E = W(() => g.value.length > 0), x = W(() => !!a.value), $ = W(() => {
      const q = /* @__PURE__ */ new Map(), U = (A) => A.forEach((z) => {
        q.set(z.expr, z), z.children.length && U(z.children);
      });
      return U(k.value), q;
    }), m = W(() => {
      const q = [], U = (A) => {
        for (const z of A)
          q.push(z), z.expandable && l.value[z.path] && U(z.children);
      };
      return U(k.value), q;
    }), I = W(() => {
      const q = [], U = (A) => A.forEach((z) => {
        q.push(z), U(z.children);
      });
      return U(k.value), q;
    }), w = W(() => r.value ? s.value.trim() ? [] : g.value.filter((q) => q.required).map((q) => q.title || q.key) : vu(g.value, o.value)), P = W(() => r.value ? "" : SI(g.value, o.value)), M = W(() => vo(n.targetSchema)), D = W(() => M.value ? !E.value && !r.value ? "No mapping needed" : E.value ? P.value || (d.value ? "Required fields pass through unchanged" : "All required fields mapped") : "Custom mapping" : "Input fields unavailable"), R = W(() => !!P.value || !M.value), V = W(() => d.value ? "" : r.value ? s.value.trim() : bl(o.value));
    function O() {
      if (a.value = null, d.value = !1, !E.value) {
        s.value = mu(n.modelValue), r.value = s.value !== "", o.value = [];
        return;
      }
      const q = kl(n.targetSchema, n.modelValue), U = (n.modelValue || "").trim() ? [] : rv(n.sourceSchema, n.targetSchema, p.value), A = new Map(U.map((z) => [z.key, z]));
      o.value = q.rows.map((z) => A.get(z.key) || z), d.value = U.length > 0, s.value = q.raw, r.value = q.raw !== "";
    }
    Ne(() => n.resetKey, O, { immediate: !0 }), Ne(V, (q) => i("update:modelValue", q)), Ne(w, (q) => i("update:missing", q), { immediate: !0 });
    function Z(q) {
      return o.value.find((U) => U.key === q) || { key: q, mode: "skip", value: "" };
    }
    function _(q) {
      return (q.mode === "expr" || q.mode === "static") && (q.value ?? "") !== "";
    }
    function N(q) {
      const U = Z(q.key);
      if (U.mode !== "expr" || !U.value) return "neutral";
      const A = $.value.get(U.value.trim());
      return A ? CI(A.type, q.type) : "neutral";
    }
    function S(q) {
      a.value = a.value === q ? null : q;
    }
    function L(q) {
      l.value = { ...l.value, [q]: !l.value[q] };
    }
    function T(q, U) {
      d.value = !1, o.value = o.value.map((A) => A.key === q ? { ...A, mode: "expr", value: U } : A);
    }
    function H(q) {
      a.value && (T(q, a.value), a.value = null);
    }
    function J(q, U) {
      U ? T(q, U) : Q(q), a.value = null;
    }
    function se(q, U) {
      d.value = !1, o.value = o.value.map((A) => A.key === q ? { ...A, mode: U } : A);
    }
    function ce(q, U) {
      d.value = !1, o.value = o.value.map((A) => A.key === q ? { ...A, value: U } : A);
    }
    function Q(q) {
      d.value = !1;
      const U = g.value.find((A) => A.key === q);
      o.value = o.value.map((A) => A.key === q ? { key: q, mode: U?.required ? "static" : "skip", value: "", type: A.type } : A), a.value = null;
    }
    function oe(q, U) {
      q.dataTransfer && (q.dataTransfer.setData("text/plain", U), q.dataTransfer.effectAllowed = "copy"), a.value = U;
    }
    function ne(q, U) {
      q.preventDefault(), c.value = U;
    }
    function ee(q) {
      c.value === q && (c.value = null);
    }
    function K(q, U) {
      q.preventDefault();
      const A = q.dataTransfer?.getData("text/plain") || a.value;
      A && (T(U, A), a.value = null), c.value = null;
    }
    function F() {
      d.value = !1, s.value = bl(o.value), r.value = !0, a.value = null;
    }
    function ae() {
      const q = kl(n.targetSchema, s.value);
      o.value = q.rows, q.raw === "" && (r.value = !1);
    }
    function ye(q) {
      s.value = q.target.value;
    }
    function Te(q) {
      q.key === "Escape" && a.value && (a.value = null, q.stopPropagation());
    }
    function be(q) {
      if (q.mode === "static" && q.value) return `Fixed value: ${q.value}`;
      if (q.mode === "expr" && q.value) {
        const U = `${p.value}.`;
        return q.value.startsWith(U) ? `From ${q.value.slice(U.length)}` : "Custom mapping";
      }
      return "Choose a field";
    }
    const xe = W(() => `{ field: ${p.value}.value }`);
    return (q, U) => (b(), C("div", {
      class: _e(["fm", { "fm--armed": x.value }]),
      onKeydown: Te
    }, [
      v("div", K8, [
        v("span", {
          class: _e(["fm-status", R.value ? "fm-status--warn" : "fm-status--ok"])
        }, [
          B(f(re), {
            icon: R.value ? "tabler:alert-triangle" : "tabler:circle-check",
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          v("span", null, j(D.value), 1)
        ], 2),
        e.showAssist && M.value ? (b(), C("button", {
          key: 0,
          type: "button",
          class: "fm-ai",
          onClick: U[0] || (U[0] = (A) => e.assistPending ? i("cancel-assist") : i("assist"))
        }, [
          B(f(re), {
            icon: e.assistPending ? "tabler:x" : "tabler:wand",
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          v("span", null, j(e.assistPending ? "Cancel" : "Draft with AI"), 1)
        ])) : Y("", !0)
      ]),
      e.assistPending ? (b(), C("p", Z8, "Drafting a field mapping…")) : e.assistError ? (b(), C("p", J8, [
        B(f(re), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        me(" " + j(e.assistError), 1)
      ])) : Y("", !0),
      x.value ? (b(), C("div", Q8, [
        B(f(re), {
          icon: "tabler:pointer",
          "aria-hidden": "true"
        }),
        v("span", null, [
          U[2] || (U[2] = me("Mapping ", -1)),
          v("code", null, j(a.value), 1),
          U[3] || (U[3] = me(" — pick a target field, or press Esc.", -1))
        ])
      ])) : Y("", !0),
      e.simple && !M.value ? (b(), C("div", eL, [
        B(f(re), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        U[4] || (U[4] = v("span", null, "This step’s input fields didn’t load. Refresh the step before mapping it.", -1))
      ])) : !E.value && !r.value ? (b(), C("p", tL, " This step takes no input fields, so the connection passes through without a mapping. ")) : (b(), C("div", nL, [
        v("section", oL, [
          v("div", iL, j(e.sourceTitle || "From"), 1),
          v("div", rL, [
            (b(!0), C(de, null, Me(m.value, (A) => (b(), C("div", {
              key: A.expr,
              class: "fm-pill-row",
              style: Ge({ "--fm-depth": `${A.depth * 14}px` })
            }, [
              A.expandable ? (b(), C("button", {
                key: 0,
                type: "button",
                class: "fm-twist",
                "aria-expanded": !!l.value[A.path],
                "aria-label": `Expand ${A.name}`,
                onClick: (z) => L(A.path)
              }, [
                B(f(re), {
                  icon: l.value[A.path] ? "tabler:chevron-down" : "tabler:chevron-right",
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ], 8, sL)) : (b(), C("span", aL)),
              v("button", {
                type: "button",
                class: _e(["fm-pill", { "is-sel": a.value === A.expr }]),
                draggable: "true",
                title: A.description || A.expr,
                onClick: (z) => S(A.expr),
                onDragstart: (z) => oe(z, A.expr)
              }, [
                v("span", uL, j(A.name), 1),
                v("span", cL, j(A.type), 1)
              ], 42, lL)
            ], 4))), 128)),
            m.value.length ? Y("", !0) : (b(), C("p", dL, " No fields are available from the previous step yet. "))
          ])
        ]),
        v("section", fL, [
          v("div", pL, j(e.targetTitle || "To"), 1),
          r.value && (!e.simple || u.value) ? (b(), C(de, { key: 0 }, [
            v("label", hL, [
              U[5] || (U[5] = v("span", { class: "fm-raw-lbl" }, "Expression", -1)),
              v("textarea", {
                class: "fm-raw-input",
                value: s.value,
                rows: "4",
                spellcheck: "false",
                placeholder: xe.value,
                "aria-label": "Mapping expression",
                onInput: ye
              }, null, 40, vL)
            ]),
            U[6] || (U[6] = v("p", { class: "fm-hint" }, "Build the complete input with one expression.", -1))
          ], 64)) : r.value ? (b(), C("p", PL, "A custom mapping is configured. Open Advanced mapping to inspect it.")) : (b(), C("div", gL, [
            g.value.length ? Y("", !0) : (b(), C("p", mL, "This target takes no input — nothing to map.")),
            (b(!0), C(de, null, Me(g.value, (A) => (b(), C("div", {
              key: A.key,
              class: _e(["fm-row", {
                "fm-row--needed": A.required && w.value.includes(A.title || A.key),
                "is-drop": c.value === A.key,
                "is-mapped": _(Z(A.key))
              }]),
              "data-test": `fm-row-${A.key}`,
              onDragover: (z) => ne(z, A.key),
              onDragleave: (z) => ee(A.key),
              onDrop: (z) => K(z, A.key)
            }, [
              v("button", {
                type: "button",
                class: "fm-row-hd",
                "aria-label": x.value ? `Map ${a.value} into ${A.title}` : A.title,
                onClick: (z) => H(A.key)
              }, [
                v("span", bL, j(A.title), 1),
                A.required ? (b(), C("span", kL, "required")) : Y("", !0),
                v("span", _L, j(A.type || "any"), 1),
                N(A) === "mismatch" ? (b(), C("span", $L, "type?")) : Y("", !0),
                x.value ? (b(), ue(f(re), {
                  key: 2,
                  class: "fm-row-drop",
                  icon: "tabler:arrow-bar-to-down",
                  "aria-hidden": "true"
                })) : Y("", !0)
              ], 8, wL),
              e.simple && !u.value ? (b(), C("div", EL, [
                v("select", {
                  class: "fm-simple-value",
                  value: Z(A.key).mode === "expr" ? Z(A.key).value : "",
                  "aria-label": `Choose a source field for ${A.title}`,
                  onChange: (z) => J(A.key, z.target.value)
                }, [
                  v("option", SL, j(be(Z(A.key))), 1),
                  (b(!0), C(de, null, Me(I.value, (z) => (b(), C("option", {
                    key: z.expr,
                    value: z.expr
                  }, j(z.name), 9, CL))), 128))
                ], 40, xL),
                _(Z(A.key)) ? (b(), C("button", {
                  key: 0,
                  type: "button",
                  class: "fm-clear",
                  "aria-label": `Clear ${A.title}`,
                  title: "Clear",
                  onClick: (z) => Q(A.key)
                }, [
                  B(f(re), {
                    icon: "tabler:x",
                    "aria-hidden": "true"
                  })
                ], 8, NL)) : Y("", !0)
              ])) : (b(), C("div", IL, [
                v("select", {
                  class: "fm-mode",
                  value: Z(A.key).mode,
                  "aria-label": `How to fill ${A.title}`,
                  onChange: (z) => se(A.key, z.target.value)
                }, [
                  U[7] || (U[7] = v("option", { value: "expr" }, "Field / expression", -1)),
                  U[8] || (U[8] = v("option", { value: "static" }, "Fixed value", -1)),
                  A.required ? Y("", !0) : (b(), C("option", TL, "Leave empty"))
                ], 40, ML),
                Z(A.key).mode === "skip" ? (b(), C("button", {
                  key: 0,
                  type: "button",
                  class: "fm-cell fm-cell--empty",
                  onClick: (z) => H(A.key)
                }, j(x.value ? "Drop it here" : "Left empty"), 9, OL)) : Z(A.key).mode === "static" ? (b(), C("input", {
                  key: 1,
                  class: "fm-cell fm-input",
                  value: Z(A.key).value,
                  placeholder: A.description || "value",
                  "aria-label": `${A.title} fixed value`,
                  onInput: (z) => ce(A.key, z.target.value)
                }, null, 40, AL)) : (b(), C("input", {
                  key: 2,
                  class: "fm-cell fm-input fm-mono",
                  value: Z(A.key).value,
                  placeholder: a.value || `${p.value}.field`,
                  "aria-label": `${A.title} expression`,
                  onInput: (z) => ce(A.key, z.target.value)
                }, null, 40, RL)),
                _(Z(A.key)) ? (b(), C("button", {
                  key: 3,
                  type: "button",
                  class: "fm-clear",
                  "aria-label": `Clear ${A.title}`,
                  title: "Clear",
                  onClick: (z) => Q(A.key)
                }, [
                  B(f(re), {
                    icon: "tabler:x",
                    "aria-hidden": "true"
                  })
                ], 8, DL)) : Y("", !0)
              ]))
            ], 42, yL))), 128))
          ]))
        ])
      ])),
      e.simple && (E.value || r.value) ? (b(), C("button", {
        key: 6,
        type: "button",
        class: "fm-linkbtn",
        onClick: U[1] || (U[1] = (A) => u.value = !u.value)
      }, j(u.value ? "Hide advanced mapping" : "Advanced mapping"), 1)) : E.value && !r.value ? (b(), C("button", {
        key: 7,
        type: "button",
        class: "fm-linkbtn",
        onClick: F
      }, " Write the whole expression myself ")) : E.value && r.value ? (b(), C("button", {
        key: 8,
        type: "button",
        class: "fm-linkbtn",
        onClick: ae
      }, " Back to fields ")) : Y("", !0),
      e.simple && u.value && E.value && !r.value ? (b(), C("button", {
        key: 9,
        type: "button",
        class: "fm-linkbtn",
        onClick: F
      }, " Edit the complete expression ")) : Y("", !0),
      e.simple && u.value && E.value && r.value ? (b(), C("button", {
        key: 10,
        type: "button",
        class: "fm-linkbtn",
        onClick: ae
      }, " Back to field mapping ")) : Y("", !0)
    ], 34));
  }
}), Wr = "The assistant couldn’t generate a mapping.", hg = 11e4;
function vg(e) {
  if (cp(e) === 404) return "The mapping assistant isn’t available yet.";
  const t = e?.response?.data;
  return t ? Qn(t, e instanceof Error && e.message ? e.message : Wr) : e instanceof Error && e.message ? e.message : Wr;
}
async function BL(e, t, n, i, o = {}, r) {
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
    const { data: a } = await ho.post(`/api/v1/workflows/${encodeURIComponent(e)}/assist/edge`, s, { timeout: hg, signal: r });
    return a && a.success === !1 ? { error: Qn(a, Wr) } : a && typeof a.transform == "string" ? { transform: a.transform } : { error: "The assistant returned no mapping." };
  } catch (s) {
    return { error: vg(s) };
  }
}
async function VL(e, t, n, i, o, r, s, a = {}, l) {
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
    const { data: u } = await ho.post(`/api/v1/workflows/${encodeURIComponent(e)}/assist/edge`, c, { timeout: hg, signal: l });
    return u && u.success === !1 ? { error: Qn(u, Wr) } : u?.kind === "mapping" && typeof u.transform == "string" ? { kind: "mapping", transform: u.transform, summary: typeof u.summary == "string" ? u.summary : "" } : u?.kind === "condition" && typeof u.predicate == "string" ? { kind: "condition", predicate: u.predicate, summary: typeof u.summary == "string" ? u.summary : "" } : u?.kind === "failure_route" && typeof u.available == "boolean" && u.source_port === "failed" ? { kind: "failure_route", available: u.available, source_port: "failed", summary: typeof u.summary == "string" ? u.summary : "" } : u?.kind === "insert_node" && typeof u.block_id == "string" && typeof u.block_title == "string" ? { kind: "insert_node", block_id: u.block_id, block_title: u.block_title, summary: typeof u.summary == "string" ? u.summary : "" } : { error: "The assistant returned no usable connection preview." };
  } catch (c) {
    return { error: vg(c) };
  }
}
function FL(e) {
  return "transform" in e && typeof e.transform == "string";
}
function zL(e) {
  return "kind" in e;
}
const HL = { class: "wf-edge-route" }, UL = ["title"], qL = ["title"], WL = { class: "wf-panel-foot" }, jL = /* @__PURE__ */ Ce({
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
        const k = await Za(n.workflowId, 5);
        for (const g of k) {
          const E = await ql(n.workflowId, g.run_id, y), x = jw(E);
          if (x != null) return x;
        }
      } catch {
      }
      return null;
    }
    async function p() {
      if (!n.edge) return;
      l();
      const y = new AbortController(), k = n.edge.id;
      a = y, r.value = { kind: "loading" };
      const g = await d(n.edge.source_id);
      if (y.signal.aborted || a !== y || n.edge.id !== k) return;
      const E = await BL(
        n.workflowId,
        { id: n.edge.id, source_id: n.edge.source_id, target_id: n.edge.target_id, transform: o.value },
        n.edgeUpstreamSchema,
        n.edgeDownstreamSchema,
        g != null ? { upstreamSample: g } : {},
        y.signal
      );
      y.signal.aborted || a !== y || n.edge.id !== k || (a = null, FL(E) ? (o.value = E.transform, i("update-edge", { transform: E.transform }), r.value = null, s.value++) : r.value = { kind: "error", message: E.error });
    }
    function h() {
      l();
    }
    return rt(l), (y, k) => (b(), C(de, null, [
      k[2] || (k[2] = v("div", { class: "wf-panel-hdr wf-panel-hdr--edge" }, [
        v("span", { class: "wf-panel-hdr-kind" }, "Connection")
      ], -1)),
      v("h3", HL, [
        v("span", {
          class: "wf-edge-route-name",
          title: e.sourceTitle || "Previous step"
        }, j(e.sourceTitle || "Previous step"), 9, UL),
        B(f(re), {
          icon: "tabler:arrow-right",
          "aria-hidden": "true"
        }),
        v("span", {
          class: "wf-edge-route-name",
          title: e.targetTitle || "Next step"
        }, j(e.targetTitle || "Next step"), 9, qL)
      ]),
      k[3] || (k[3] = v("p", { class: "wf-panel-how" }, "Choose what the next step receives. Matching fields are connected automatically.", -1)),
      k[4] || (k[4] = v("div", { class: "wf-panel-label" }, "Data", -1)),
      B(LL, {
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
        onAssist: p,
        onCancelAssist: h
      }, null, 8, ["source-schema", "target-schema", "source-title", "target-title", "model-value", "reset-key", "assist-pending", "assist-error"]),
      k[5] || (k[5] = v("p", { class: "wf-panel-hint" }, "Select a field on the left, then the field it should fill on the right. Matching names need no setup.", -1)),
      v("div", WL, [
        B(f(we), {
          severity: "danger",
          onClick: k[0] || (k[0] = (g) => i("remove-edge"))
        }, {
          default: le(() => [
            B(f(re), {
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
}), GL = { class: "wf-panel-hdr wf-panel-hdr--note" }, YL = { class: "wf-panel-hdr-kind" }, XL = { class: "wf-sr-only" }, KL = { class: "wf-panel-foot" }, ZL = /* @__PURE__ */ Ce({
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
      v("div", GL, [
        v("span", YL, j(o.value ? "Frame" : "Note"), 1)
      ]),
      B(f(mr), {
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
            class: _e(["wf-note-color-dot", f(pu)(u.key).replace("wf-note--", "wf-swatch--")]),
            "aria-hidden": "true"
          }, null, 2),
          v("span", XL, j(u.key), 1)
        ]),
        _: 1
      }, 8, ["modelValue", "aria-label"]),
      o.value ? (b(), C(de, { key: 0 }, [
        c[7] || (c[7] = v("div", { class: "wf-panel-label" }, "Title", -1)),
        B(f(ct), {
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
        B(f(Ul), {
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
      v("div", KL, [
        B(f(we), {
          severity: "danger",
          onClick: c[6] || (c[6] = (u) => i("remove-note"))
        }, {
          default: le(() => [
            B(f(re), {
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
function JL(e) {
  const t = Rw(e), n = t?.properties;
  if (!n || typeof n != "object") return;
  const i = new Set(Array.isArray(t.required) ? t.required.map(String) : []), o = {};
  for (const [r, s] of Object.entries(n)) {
    const a = s && typeof s == "object" ? { ...s } : {};
    i.has(r) && (a.required = !0), o[r] = a;
  }
  return Object.keys(o).length ? o : void 0;
}
function QL(e) {
  const t = JL(e);
  return t ? { config_schema: t } : null;
}
const e5 = { class: "wf-panel" }, t5 = { class: "wf-panel-hdr-kind" }, n5 = { class: "wf-panel-how" }, o5 = ["aria-selected", "tabindex"], i5 = ["aria-selected", "tabindex"], r5 = ["aria-selected", "tabindex"], s5 = {
  key: 0,
  class: "wf-ins-tab-dot",
  title: "Sample output pinned locally",
  "aria-hidden": "true"
}, a5 = ["aria-selected", "tabindex"], l5 = {
  class: "wf-ins-pane",
  role: "tabpanel",
  "aria-label": "Settings"
}, u5 = { class: "wf-boundary-tag" }, c5 = { class: "wf-panel-hint" }, d5 = {
  key: 0,
  class: "wf-panel-hint"
}, f5 = {
  key: 1,
  class: "wf-mod-panel"
}, p5 = { class: "wf-mod-panel-bar" }, h5 = { class: "wf-mod-panel-title" }, v5 = {
  key: 0,
  class: "wf-mod-panel-pill"
}, g5 = { class: "wf-mod-panel-inner" }, m5 = { class: "wf-panel-label" }, y5 = {
  key: 0,
  class: "wf-panel-hint"
}, w5 = {
  key: 0,
  class: "wf-panel-label"
}, b5 = {
  key: 1,
  class: "wf-panel-hint"
}, k5 = { class: "wf-panel-hint" }, _5 = {
  key: 4,
  class: "wf-ins-card"
}, $5 = ["onClick"], E5 = {
  class: "wf-ins-pane",
  role: "tabpanel",
  "aria-label": "Input"
}, x5 = { class: "wf-ins-card" }, S5 = { class: "wf-ins-card-title" }, C5 = {
  key: 0,
  class: "wf-ins-card-meta"
}, N5 = {
  key: 1,
  class: "wf-panel-hint"
}, I5 = { class: "wf-ins-card" }, M5 = {
  key: 1,
  class: "wf-panel-hint"
}, T5 = {
  class: "wf-ins-pane",
  role: "tabpanel",
  "aria-label": "Output"
}, O5 = { class: "wf-pin-bar" }, A5 = { class: "wf-pin-bar-txt" }, R5 = {
  key: 0,
  class: "wf-ins-card"
}, D5 = {
  key: 0,
  class: "wf-pin-err"
}, P5 = { class: "wf-pin-actions" }, L5 = { class: "wf-ins-card" }, B5 = { class: "wf-ins-card-title" }, V5 = {
  key: 1,
  class: "wf-panel-hint"
}, F5 = {
  key: 1,
  class: "wf-ins-card"
}, z5 = { class: "wf-ins-card" }, H5 = {
  class: "wf-ins-pane",
  role: "tabpanel",
  "aria-label": "Retries"
}, U5 = {
  key: 1,
  class: "wf-ins-card"
}, q5 = { class: "wf-ins-card" }, W5 = { class: "wf-ins-kv" }, j5 = {
  key: 0,
  class: "is-ok"
}, G5 = {
  key: 1,
  class: "is-warn"
}, Y5 = {
  key: 0,
  class: "wf-panel-foot"
}, X5 = { class: "wf-panel-hint wf-panel-pinned-note" }, K5 = {
  key: 1,
  class: "wf-panel-foot"
}, Z5 = "wc-schema-form", Ff = /* @__PURE__ */ Ce({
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
    function u(A, z) {
      const X = o.indexOf(z);
      if (X < 0) return;
      let he = -1;
      if (A.key === "ArrowRight" ? he = (X + 1) % o.length : A.key === "ArrowLeft" ? he = (X - 1 + o.length) % o.length : A.key === "Home" ? he = 0 : A.key === "End" && (he = o.length - 1), he < 0) return;
      A.preventDefault(), r.value = o[he], s.value?.querySelectorAll('[role="tab"]')?.[he]?.focus();
    }
    Ne(() => n.node?.id, () => {
      r.value = "settings", a.value = !1, c.value = "";
    });
    const d = W(() => n.node ? Uo(n.node.kind, n.node.ref) : null), p = G({});
    Ne(() => [n.node?.id, n.node?.config], () => {
      p.value = { ...n.node?.config };
    }, { immediate: !0, flush: "sync" });
    function h(A) {
      p.value = A, i("update-node", { config: A });
    }
    const y = W(() => n.node?.kind === "block" && !!n.node.ref), k = W(() => n.node?.ref ? As[n.node.ref]?.execution : void 0), g = W(() => y.value && ["function", "tool"].includes(k.value?.kind || "")), E = W(() => y.value && kw(n.node?.ref)), x = W(() => {
      const A = n.node?.ref || "";
      if (!A) return "";
      const z = A.split(":")[0] || "", X = z.split("."), he = X[X.length - 1] || z;
      return he ? `${he.charAt(0).toUpperCase()}${he.slice(1)} module` : "";
    }), $ = W(() => !n.node || !y.value ? null : QL(ec(n.node.ref))), m = W(() => n.node?.ref === "kickside.inbox:block.review" && $.value?.config_schema.assignee?.readOnly === !0), I = W(() => m.value && typeof p.value.assignee == "string" && p.value.assignee !== ""), w = W(() => {
      const A = $.value;
      if (!A || !m.value) return A;
      const z = { ...A.config_schema };
      return delete z.assignee, { config_schema: z };
    });
    function P() {
      if (!I.value) return;
      const A = { ...p.value };
      delete A.assignee, h(A);
    }
    const M = W(() => n.node && y.value ? _w(n.node.ref) : void 0), D = W(() => Dw(w.value, "workflow-extension-node")), R = W(() => Pw(w.value, "workflow-extension-node")), V = W(() => {
      const A = R.value && typeof R.value == "object" ? R.value.properties : null;
      return A && typeof A == "object" && !Array.isArray(A) ? Object.keys(A) : [];
    }), O = W(() => Object.fromEntries(
      V.value.filter((A) => p.value[A] !== void 0).map((A) => [A, p.value[A]])
    )), Z = W(() => !!n.node && pi(n.node.kind)), _ = W(() => !!n.node && (Z.value || n.node.pinned === !0 || !!n.node.boundary)), N = W(() => n.node && Z.value ? $w[n.node.kind] : ""), S = W(() => {
      const A = p.value[N.value];
      return A && typeof A == "object" && !Array.isArray(A) ? A : { type: "object", properties: {} };
    }), L = W(() => n.node?.kind === "start" ? "Expected input" : n.node?.kind === "finish" ? "Result" : "Error details");
    function T(A) {
      N.value && h({ ...p.value, [N.value]: A });
    }
    function H(A) {
      !n.node || !A || typeof A != "object" || Array.isArray(A) || h({ ...p.value, ...A });
    }
    function J(A) {
      if (!D.value || !A || typeof A != "object" || Array.isArray(A)) return;
      const z = D.value.key;
      z in A && h({ ...p.value, [z]: A[z] });
    }
    function se(A) {
      if (!n.node) return;
      const z = { ...p.value };
      for (const X of V.value) delete z[X];
      Object.assign(z, A), h(z);
    }
    const ce = W(() => {
      const A = p.value.flow_ref;
      return A && typeof A == "object" && !Array.isArray(A) ? String(A.id || n.node?.ref || "") : String(n.node?.ref || "");
    });
    function Q(A) {
      n.node && i("update-node", {
        title: A.title,
        config: {
          flow_ref: {
            kind: "flow",
            id: A.id,
            version: A.published_version
          }
        }
      });
    }
    const oe = W(() => {
      const A = n.node?.kind;
      return A === "branch" || A === "cycle" || Ho(A) || ri(A);
    }), ne = G("");
    Ne(() => n.node?.id, () => {
      ne.value = tt(n.node?.title, n.node?.ref);
    }, { immediate: !0 });
    function ee() {
      const A = ne.value.trim();
      n.node && A && A !== n.node.title && i("update-node", { title: A });
    }
    function K(A) {
      if (!A || typeof A != "object" || Array.isArray(A)) return [];
      const z = A.properties;
      return !z || typeof z != "object" || Array.isArray(z) ? [] : Object.entries(z).map(([X, he]) => {
        const $e = he && typeof he == "object" && !Array.isArray(he) ? String(he.type || "any") : "any";
        return { key: X, type: $e };
      });
    }
    const F = W(() => K(n.nodeUpstreamSchema)), ae = W(() => {
      if (!n.node) return [];
      const A = n.node.output_schema ?? (n.node.ref ? As[n.node.ref]?.output_schema : void 0) ?? n.node.child_interface?.output_schema;
      return K(A);
    }), ye = W(() => {
      if (!n.node) return [];
      const A = n.node.error_schema ?? (n.node.ref ? As[n.node.ref]?.error_schema : void 0) ?? rp;
      return K(A);
    }), Te = W(() => n.latestRunInput ?? n.upstreamPinnedOutput ?? null), be = W(() => n.hasPinnedOutput ? n.pinnedOutput : n.latestRunOutput ?? null), xe = W(() => (n.nodeOutEdges || []).find((A) => A.portId === "failed" || A.tone === "err") || null);
    function q() {
      if (!n.node) return;
      if (n.hasPinnedOutput) {
        i("toggle-pin", n.node.id, void 0);
        return;
      }
      if (n.latestRunOutput !== void 0) {
        i("toggle-pin", n.node.id, n.latestRunOutput);
        return;
      }
      const A = {};
      for (const z of ae.value)
        A[z.key] = z.type === "number" || z.type === "integer" ? 0 : z.type === "boolean" ? !0 : z.type === "array" ? [] : z.type === "object" ? {} : "";
      l.value = JSON.stringify(Object.keys(A).length ? A : { ok: !0 }, null, 2), c.value = "", a.value = !0;
    }
    function U() {
      if (n.node)
        try {
          const A = JSON.parse(l.value);
          c.value = "", a.value = !1, i("toggle-pin", n.node.id, A);
        } catch {
          c.value = "Enter valid JSON to pin test output.";
        }
    }
    return (A, z) => (b(), C("aside", e5, [
      B(f(we), {
        class: "wf-panel-close",
        text: "",
        rounded: "",
        severity: "secondary",
        title: "Close",
        "aria-label": "Close inspector",
        onClick: z[0] || (z[0] = (X) => i("close"))
      }, {
        default: le(() => [
          B(f(re), {
            icon: "tabler:x",
            "aria-hidden": "true"
          })
        ]),
        _: 1
      }),
      e.node && d.value ? (b(), C(de, { key: 0 }, [
        v("div", {
          class: _e(["wf-panel-hdr", f(op)(d.value.hueVar)])
        }, [
          z[19] || (z[19] = v("span", { class: "wf-panel-hdr-dot" }, null, -1)),
          v("span", t5, j(d.value.label), 1)
        ], 2),
        B(f(ct), {
          modelValue: ne.value,
          "onUpdate:modelValue": z[1] || (z[1] = (X) => ne.value = X),
          class: "wf-panel-title-input",
          "aria-label": "Step title",
          onChange: ee,
          onKeydown: nt(ee, ["enter"])
        }, null, 8, ["modelValue"]),
        v("p", n5, j(d.value.blurb), 1),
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
            onClick: z[2] || (z[2] = (X) => r.value = "settings"),
            onKeydown: z[3] || (z[3] = (X) => u(X, "settings"))
          }, "Settings", 42, o5),
          v("button", {
            type: "button",
            role: "tab",
            class: _e(["wf-ins-tab", r.value === "input" && "is-active"]),
            "aria-selected": r.value === "input",
            tabindex: r.value === "input" ? 0 : -1,
            onClick: z[4] || (z[4] = (X) => r.value = "input"),
            onKeydown: z[5] || (z[5] = (X) => u(X, "input"))
          }, "Input", 42, i5),
          v("button", {
            type: "button",
            role: "tab",
            class: _e(["wf-ins-tab", r.value === "output" && "is-active"]),
            "aria-selected": r.value === "output",
            tabindex: r.value === "output" ? 0 : -1,
            onClick: z[6] || (z[6] = (X) => r.value = "output"),
            onKeydown: z[7] || (z[7] = (X) => u(X, "output"))
          }, [
            z[20] || (z[20] = v("span", null, "Output", -1)),
            e.hasPinnedOutput ? (b(), C("span", s5)) : Y("", !0)
          ], 42, r5),
          v("button", {
            type: "button",
            role: "tab",
            class: _e(["wf-ins-tab", r.value === "retries" && "is-active"]),
            "aria-selected": r.value === "retries",
            tabindex: r.value === "retries" ? 0 : -1,
            onClick: z[8] || (z[8] = (X) => r.value = "retries"),
            onKeydown: z[9] || (z[9] = (X) => u(X, "retries"))
          }, "Retries", 42, a5)
        ], 512),
        Bt(v("div", l5, [
          Z.value ? (b(), C(de, { key: 0 }, [
            v("div", u5, [
              B(f(re), {
                icon: "tabler:lock",
                "aria-hidden": "true"
              }),
              z[21] || (z[21] = v("span", null, "Workflow boundary · can’t be removed", -1))
            ]),
            B(Wl, {
              mode: "schema",
              "model-value": S.value,
              "reset-key": e.node.id,
              surface: `workflow.boundary.${e.node.kind}`,
              label: L.value,
              onChange: T
            }, null, 8, ["model-value", "reset-key", "surface", "label"]),
            v("p", c5, j(e.node.kind === "start" ? "Describe what someone provides when this Workflow starts." : e.node.kind === "finish" ? "Describe what a successful run returns." : "Describe what a failed run returns."), 1)
          ], 64)) : Y("", !0),
          y.value ? (b(), C(de, { key: 1 }, [
            m.value ? (b(), C(de, { key: 0 }, [
              z[23] || (z[23] = v("p", { class: "wf-panel-hint" }, "Review goes to the person running this Flow.", -1)),
              I.value ? (b(), C("p", d5, "This step has a saved assignee from an earlier version.")) : Y("", !0),
              I.value ? (b(), ue(f(we), {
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
            M.value ? (b(), C("div", f5, [
              v("div", p5, [
                v("span", h5, j(d.value.label) + " Configuration", 1),
                x.value ? (b(), C("span", v5, j(x.value), 1)) : Y("", !0)
              ]),
              v("div", g5, [
                B(er, {
                  tag: M.value,
                  schema: f(ec)(e.node.ref),
                  config: p.value,
                  onChange: H
                }, null, 8, ["tag", "schema", "config"])
              ])
            ])) : D.value ? (b(), C(de, { key: 2 }, [
              v("div", m5, j(E.value ? "Fixed input overrides" : D.value.title || "Configuration"), 1),
              E.value ? (b(), C("p", y5, " Optional fixed values override matching inputs from the connection. Leave them empty to use incoming data. ")) : Y("", !0),
              B(er, {
                tag: D.value.tag,
                schema: D.value.schema,
                config: p.value,
                attrs: { value: p.value },
                onChange: J
              }, null, 8, ["tag", "schema", "config", "attrs"])
            ], 64)) : Y("", !0),
            !M.value && R.value ? (b(), C(de, { key: 3 }, [
              D.value ? Y("", !0) : (b(), C("div", w5, j(E.value ? "Fixed input overrides" : "Configuration"), 1)),
              E.value && !D.value ? (b(), C("p", b5, " Optional fixed values override matching inputs from the connection. Leave them empty to use incoming data. ")) : Y("", !0),
              B(fg, {
                "workflow-id": e.workflowId,
                "reset-key": e.node.id,
                "config-schema": R.value,
                "current-config": O.value,
                "upstream-schema": e.nodeUpstreamSchema,
                onAccept: se,
                onUndo: se
              }, null, 8, ["workflow-id", "reset-key", "config-schema", "current-config", "upstream-schema"]),
              B(er, {
                tag: Z5,
                schema: R.value,
                config: p.value,
                onChange: H
              }, null, 8, ["schema", "config"])
            ], 64)) : Y("", !0)
          ], 64)) : Y("", !0),
          f(ip)(e.node.kind) ? (b(), C(de, { key: 2 }, [
            z[24] || (z[24] = v("div", { class: "wf-panel-label" }, "Workflow", -1)),
            B(X4, {
              "workflow-id": n.workflowId,
              "selected-id": ce.value,
              "upstream-schema": n.nodeUpstreamSchema,
              onSelect: Q
            }, null, 8, ["workflow-id", "selected-id", "upstream-schema"]),
            v("p", k5, j(f(y8)), 1)
          ], 64)) : Y("", !0),
          oe.value ? (b(), ue(X8, {
            key: 3,
            "workflow-id": e.workflowId,
            node: e.node,
            "upstream-schema": e.nodeUpstreamSchema,
            "combine-branch-conflict": e.combineBranchConflict,
            onUpdateNode: z[10] || (z[10] = (X) => i("update-node", X))
          }, null, 8, ["workflow-id", "node", "upstream-schema", "combine-branch-conflict"])) : Y("", !0),
          e.nodeOutEdges && e.nodeOutEdges.length ? (b(), C("div", _5, [
            z[25] || (z[25] = v("div", { class: "wf-ins-card-title" }, "Connected Ports", -1)),
            (b(!0), C(de, null, Me(e.nodeOutEdges, (X) => (b(), C("button", {
              key: X.edgeId,
              type: "button",
              class: "wf-ins-kv wf-ins-kv--btn",
              onClick: (he) => i("select-edge", X.edgeId)
            }, [
              v("span", null, j(X.portLabel), 1),
              v("code", {
                class: _e(X.tone === "err" && "is-err")
              }, "→ " + j(X.targetTitle), 3)
            ], 8, $5))), 128))
          ])) : Y("", !0)
        ], 512), [
          [Io, r.value === "settings"]
        ]),
        Bt(v("div", E5, [
          v("div", x5, [
            v("div", S5, [
              z[26] || (z[26] = v("span", null, "Upstream Input Payload", -1)),
              e.upstreamSourceTitle ? (b(), C("span", C5, j(e.upstreamSourceTitle), 1)) : Y("", !0)
            ]),
            Te.value != null ? (b(), ue(ac, {
              key: 0,
              text: f(sc)(Te.value)
            }, null, 8, ["text"])) : (b(), C("p", N5, "Run this workflow or pin an upstream step’s sample output to preview incoming data here."))
          ]),
          v("div", I5, [
            z[27] || (z[27] = v("div", { class: "wf-ins-card-title" }, "Expected Upstream Fields", -1)),
            F.value.length ? (b(!0), C(de, { key: 0 }, Me(F.value, (X) => (b(), C("div", {
              key: X.key,
              class: "wf-ins-kv"
            }, [
              v("span", null, j(X.key), 1),
              v("code", null, j(X.type), 1)
            ]))), 128)) : (b(), C("p", M5, "No typed upstream fields declared yet."))
          ])
        ], 512), [
          [Io, r.value === "input"]
        ]),
        Bt(v("div", T5, [
          v("div", O5, [
            v("div", A5, [
              v("strong", null, j(e.hasPinnedOutput ? "Test output pinned" : "Pin test output"), 1),
              v("small", null, j(e.hasPinnedOutput ? "Saved locally for inspecting this step and downstream Input tabs while editing. Test runs still execute every step." : "Save a local sample output to inspect here and in downstream Input tabs while editing."), 1)
            ]),
            v("button", {
              type: "button",
              class: _e(["wf-pin-btn", e.hasPinnedOutput && "is-pinned"]),
              onClick: q
            }, [
              B(f(re), {
                icon: e.hasPinnedOutput ? "tabler:pin-filled" : "tabler:pin",
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              v("span", null, j(e.hasPinnedOutput ? "Pinned" : "Pin data"), 1)
            ], 2)
          ]),
          a.value ? (b(), C("div", R5, [
            z[30] || (z[30] = v("div", { class: "wf-ins-card-title" }, "Pin JSON Snapshot", -1)),
            Bt(v("textarea", {
              "onUpdate:modelValue": z[11] || (z[11] = (X) => l.value = X),
              class: "wf-pin-textarea wf-mono",
              rows: "6",
              "aria-label": "Pinned test output JSON"
            }, null, 512), [
              [fr, l.value]
            ]),
            c.value ? (b(), C("p", D5, j(c.value), 1)) : Y("", !0),
            v("div", P5, [
              B(f(we), {
                size: "small",
                severity: "secondary",
                outlined: "",
                onClick: z[12] || (z[12] = (X) => a.value = !1)
              }, {
                default: le(() => [...z[28] || (z[28] = [
                  me("Cancel", -1)
                ])]),
                _: 1
              }),
              B(f(we), {
                size: "small",
                onClick: U
              }, {
                default: le(() => [...z[29] || (z[29] = [
                  me("Save pin", -1)
                ])]),
                _: 1
              })
            ])
          ])) : Y("", !0),
          v("div", L5, [
            v("div", B5, [
              v("span", null, j(e.hasPinnedOutput ? "Pinned Output Snapshot" : "Last Run Output"), 1)
            ]),
            be.value != null ? (b(), ue(ac, {
              key: 0,
              text: f(sc)(be.value)
            }, null, 8, ["text"])) : (b(), C("p", V5, "No output recorded yet. Run the workflow or click Pin data to seed a test snapshot."))
          ]),
          ae.value.length ? (b(), C("div", F5, [
            z[31] || (z[31] = v("div", { class: "wf-ins-card-title" }, "Output Schema", -1)),
            (b(!0), C(de, null, Me(ae.value, (X) => (b(), C("div", {
              key: X.key,
              class: "wf-ins-kv"
            }, [
              v("span", null, j(X.key), 1),
              v("code", null, j(X.type), 1)
            ]))), 128))
          ])) : Y("", !0),
          v("div", z5, [
            z[32] || (z[32] = v("div", { class: "wf-ins-card-title" }, "Error Payload Schema", -1)),
            (b(!0), C(de, null, Me(ye.value, (X) => (b(), C("div", {
              key: X.key,
              class: "wf-ins-kv"
            }, [
              v("span", null, j(X.key), 1),
              v("code", null, j(X.type), 1)
            ]))), 128))
          ])
        ], 512), [
          [Io, r.value === "output"]
        ]),
        Bt(v("div", H5, [
          e.node && g.value && k.value ? (b(), ue(d8, {
            key: e.node.id,
            node: e.node,
            execution: k.value,
            onUpdateNode: z[13] || (z[13] = (X) => i("update-node", X))
          }, null, 8, ["node", "execution"])) : (b(), C("div", U5, [...z[33] || (z[33] = [
            v("div", { class: "wf-ins-card-title" }, "Retry Policy", -1),
            v("p", { class: "wf-panel-hint" }, "This step executes without configurable retry overrides.", -1)
          ])])),
          v("div", q5, [
            z[35] || (z[35] = v("div", { class: "wf-ins-card-title" }, "Failure Routing", -1)),
            v("div", W5, [
              z[34] || (z[34] = v("span", null, "On Failed", -1)),
              xe.value ? (b(), C("code", j5, "→ " + j(xe.value.targetTitle), 1)) : (b(), C("code", G5, "Unwired"))
            ])
          ])
        ], 512), [
          [Io, r.value === "retries"]
        ]),
        _.value ? (b(), C("div", Y5, [
          v("p", X5, [
            B(f(re), {
              icon: "tabler:lock",
              "aria-hidden": "true"
            }),
            z[36] || (z[36] = v("span", null, "This step is required and can’t be deleted.", -1))
          ])
        ])) : (b(), C("div", K5, [
          B(f(we), {
            severity: "danger",
            outlined: "",
            onClick: z[14] || (z[14] = (X) => i("remove-node"))
          }, {
            default: le(() => [
              B(f(re), {
                icon: "tabler:trash",
                "aria-hidden": "true"
              }),
              z[37] || (z[37] = v("span", null, "Delete step", -1))
            ]),
            _: 1
          })
        ]))
      ], 64)) : e.edge ? (b(), ue(jL, {
        key: 1,
        "workflow-id": n.workflowId,
        edge: e.edge,
        "edge-upstream-schema": e.edgeUpstreamSchema,
        "edge-downstream-schema": e.edgeDownstreamSchema,
        "source-title": e.edgeSourceTitle,
        "target-title": e.edgeTargetTitle,
        onUpdateEdge: z[15] || (z[15] = (X) => i("update-edge", X)),
        onRemoveEdge: z[16] || (z[16] = (X) => i("remove-edge"))
      }, null, 8, ["workflow-id", "edge", "edge-upstream-schema", "edge-downstream-schema", "source-title", "target-title"])) : e.note ? (b(), ue(ZL, {
        key: 2,
        note: e.note,
        onUpdateNote: z[17] || (z[17] = (X) => i("update-note", X)),
        onRemoveNote: z[18] || (z[18] = (X) => i("remove-note"))
      }, null, 8, ["note"])) : Y("", !0)
    ]));
  }
}), J5 = {
  key: 0,
  class: "wf-sim-field"
}, Q5 = {
  key: 1,
  class: "wf-sim-note"
}, e6 = /* @__PURE__ */ Ce({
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
    return (o, r) => (b(), ue(f(Ht), {
      visible: !0,
      modal: "",
      "dismissable-mask": "",
      header: "Run with input",
      class: "wf-sim-pop",
      "onUpdate:visible": i
    }, {
      footer: le(() => [
        B(f(we), {
          label: "Cancel",
          severity: "secondary",
          text: "",
          onClick: r[2] || (r[2] = (s) => n("close"))
        }),
        B(f(we), {
          disabled: !e.canRun,
          onClick: r[3] || (r[3] = (s) => n("run"))
        }, {
          default: le(() => [
            B(f(re), {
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
        e.hasFields ? (b(), C("div", J5, [
          r[4] || (r[4] = v("span", { class: "wf-sim-label" }, "Input", -1)),
          B(Wl, {
            mode: "value",
            schema: e.schema,
            "model-value": e.modelValue,
            "reset-key": e.resetKey,
            rows: 7,
            placeholder: '{ "key": "value" }',
            "onUpdate:modelValue": r[0] || (r[0] = (s) => n("update:modelValue", s)),
            onValid: r[1] || (r[1] = (s) => n("valid", s))
          }, null, 8, ["schema", "model-value", "reset-key"])
        ])) : (b(), C("p", Q5, "This Workflow needs no input.")),
        e.valid ? Y("", !0) : (b(), ue(f(Xe), {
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
        e.errorMessage ? (b(), ue(f(Xe), {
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
function gg(e) {
  const t = G(null);
  let n = null;
  function i() {
    const o = t.value?.getBoundingClientRect();
    !o || o.width <= 0 || o.height <= 0 || e({ width: o.width, height: o.height });
  }
  return je(async () => {
    await Ue(), i(), !(typeof ResizeObserver > "u" || !t.value) && (n = new ResizeObserver(i), n.observe(t.value));
  }), rt(() => {
    n?.disconnect(), n = null;
  }), { overlayEl: t };
}
const zf = "Mapped automatically", Ka = "Mapped automatically — view", t6 = "Click to open the full mapper.";
function n6(e) {
  return `Mapped ${e} field${e === 1 ? "" : "s"} by name and type.`;
}
const o6 = "What should flow here?", Hf = "e.g. use the first search result’s link", i6 = "Describe what should happen — mapping, branching and failure routes are previewed before anything changes.", r6 = "Draft", s6 = "Drafting from your description — this can take up to a minute.", a6 = "Here’s the mapping I drafted", l6 = "Apply", Uf = "Open mapper", qf = "Redraft", Wf = "Dismiss", jf = "I couldn’t draft that connection — edit your description and try again, or open the mapper to continue by hand.", u6 = "The connection stays — it needs a mapping before this Workflow can run.", c6 = { class: "wf-intent-hd" }, d6 = {
  key: 0,
  class: "wf-intent-needs"
}, f6 = {
  key: 1,
  class: "wf-intent-note"
}, p6 = {
  key: 2,
  class: "wf-intent-help"
}, h6 = { class: "wf-intent-foot" }, v6 = { class: "wf-intent-hd" }, g6 = {
  key: 0,
  class: "wf-intent-summary"
}, m6 = {
  key: 1,
  class: "wf-intent-rows"
}, y6 = { class: "wf-intent-src" }, w6 = { class: "wf-intent-tgt" }, b6 = {
  key: 1,
  class: "wf-intent-raw"
}, k6 = {
  key: 2,
  class: "wf-intent-topology"
}, _6 = { class: "wf-intent-step" }, $6 = { class: "wf-intent-raw" }, E6 = {
  key: 3,
  class: "wf-intent-topology"
}, x6 = {
  key: 4,
  class: "wf-intent-topology"
}, S6 = { class: "wf-intent-step" }, C6 = { class: "wf-intent-foot" }, N6 = { class: "wf-intent-hd wf-intent-hd--err" }, I6 = { class: "wf-intent-help" }, M6 = { class: "wf-intent-foot" }, T6 = /* @__PURE__ */ Ce({
  __name: "EdgeIntentPopover",
  props: {
    workflowId: {},
    edge: {},
    availableSteps: {}
  },
  emits: ["accept", "suggest-node", "open-mapper", "dismiss", "measure"],
  setup(e, { emit: t }) {
    const n = e, i = t, { overlayEl: o } = gg((I) => i("measure", I)), r = G("intent"), s = G(""), a = G(null), l = G(""), c = G(null);
    let u = null;
    function d() {
      const I = c.value?.$el;
      I instanceof HTMLInputElement && I.focus();
    }
    je(() => Ue(d));
    function p() {
      u?.abort(), u = null, r.value = "intent", s.value = "", a.value = null, l.value = "", Ue(d);
    }
    Ne(() => n.edge.id, p), rt(() => u?.abort());
    const h = W(() => n.edge.unresolved.map((I) => I.title).filter(Boolean)), y = W(() => {
      const I = a.value?.kind === "mapping" ? a.value.transform : "", w = sv(I);
      return w && w.length ? w : null;
    }), k = W(() => a.value?.kind === "condition" ? "Add a Condition?" : a.value?.kind === "failure_route" ? "Use the Failed route?" : a.value?.kind === "insert_node" ? "Suggested step" : a6), g = W(() => a.value?.kind === "condition" ? "tabler:arrows-split-2" : a.value?.kind === "failure_route" ? "tabler:route-x-2" : a.value?.kind === "insert_node" ? "tabler:box-padding" : "tabler:sparkles"), E = W(() => a.value?.kind === "condition" ? "Add Condition" : a.value?.kind === "failure_route" ? "Use Failed route" : a.value?.kind === "insert_node" ? "Show in palette" : l6);
    async function x() {
      const I = s.value.trim();
      if (!I || r.value === "drafting") return;
      u?.abort();
      const w = new AbortController(), P = n.edge.id;
      u = w, r.value = "drafting", l.value = "";
      const M = await VL(
        n.workflowId,
        { id: n.edge.id, source_id: n.edge.sourceId, target_id: n.edge.targetId },
        n.edge.sourceSchema,
        n.edge.targetSchema,
        I,
        n.edge.sourceFailureAvailable,
        n.availableSteps,
        {},
        w.signal
      );
      w.signal.aborted || u !== w || n.edge.id !== P || (u = null, zL(M) ? (a.value = M, r.value = "preview") : (l.value = M.error || jf, r.value = "error"));
    }
    function $() {
      const I = a.value;
      I && (I.kind === "insert_node" ? i("suggest-node", I.block_id) : (I.kind !== "failure_route" || I.available) && i("accept", I));
    }
    function m() {
      r.value = "intent", Ue(d);
    }
    return (I, w) => (b(), C("div", {
      ref_key: "overlayEl",
      ref: o,
      class: "wf-intent",
      role: "region",
      "aria-label": "Describe this connection",
      onKeydown: w[6] || (w[6] = nt(Re((P) => i("dismiss"), ["stop", "prevent"]), ["esc"])),
      onPointerdown: w[7] || (w[7] = Re(() => {
      }, ["stop"]))
    }, [
      B(f(we), {
        class: "wf-intent-x",
        text: "",
        rounded: "",
        severity: "secondary",
        "aria-label": "Dismiss",
        title: f(Wf),
        onClick: w[0] || (w[0] = (P) => i("dismiss"))
      }, {
        default: le(() => [
          B(f(re), {
            icon: "tabler:x",
            "aria-hidden": "true"
          })
        ]),
        _: 1
      }, 8, ["title"]),
      r.value === "intent" || r.value === "drafting" ? (b(), C(de, { key: 0 }, [
        v("div", c6, [
          B(f(re), {
            icon: "tabler:wand",
            "aria-hidden": "true"
          }),
          v("span", null, j(f(o6)), 1)
        ]),
        h.value.length ? (b(), C("p", d6, [
          w[8] || (w[8] = me("Needs ", -1)),
          v("strong", null, j(h.value.join(", ")), 1),
          w[9] || (w[9] = me(".", -1))
        ])) : Y("", !0),
        B(f(ct), {
          ref_key: "inputEl",
          ref: c,
          modelValue: s.value,
          "onUpdate:modelValue": w[1] || (w[1] = (P) => s.value = P),
          class: "wf-intent-input",
          placeholder: f(Hf),
          disabled: r.value === "drafting",
          "aria-label": "What should flow across this connection",
          onKeydown: nt(Re(x, ["prevent"]), ["enter"])
        }, null, 8, ["modelValue", "placeholder", "disabled", "onKeydown"]),
        r.value === "drafting" ? (b(), C("p", f6, [
          B(f(xt), {
            class: "wf-status-spinner",
            "stroke-width": "4",
            "aria-label": "Drafting connection"
          }),
          me(" " + j(f(s6)), 1)
        ])) : (b(), C("p", p6, j(f(i6)), 1)),
        v("div", h6, [
          B(f(we), {
            severity: "secondary",
            outlined: "",
            onClick: w[2] || (w[2] = (P) => i("dismiss"))
          }, {
            default: le(() => [
              me(j(f(Wf)), 1)
            ]),
            _: 1
          }),
          B(f(we), {
            class: "wf-intent-submit",
            disabled: !s.value.trim() || r.value === "drafting",
            loading: r.value === "drafting",
            onClick: x
          }, {
            default: le(() => [
              r.value !== "drafting" ? (b(), ue(f(re), {
                key: 0,
                icon: "tabler:sparkles",
                "aria-hidden": "true"
              })) : Y("", !0),
              v("span", null, j(f(r6)), 1)
            ]),
            _: 1
          }, 8, ["disabled", "loading"])
        ])
      ], 64)) : r.value === "preview" ? (b(), C(de, { key: 1 }, [
        v("div", v6, [
          B(f(re), {
            icon: g.value,
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          v("span", null, j(k.value), 1)
        ]),
        a.value?.summary ? (b(), C("p", g6, j(a.value.summary), 1)) : Y("", !0),
        a.value?.kind === "mapping" ? (b(), C("div", m6, [
          y.value && y.value.length ? (b(!0), C(de, { key: 0 }, Me(y.value, (P) => (b(), C("div", {
            key: P.key,
            class: "wf-intent-row"
          }, [
            v("code", y6, j(P.rhs), 1),
            B(f(re), {
              icon: "tabler:arrow-right",
              "aria-hidden": "true"
            }),
            v("code", w6, j(P.key), 1)
          ]))), 128)) : (b(), C("code", b6, j(a.value.transform), 1))
        ])) : a.value?.kind === "condition" ? (b(), C("div", k6, [
          v("span", _6, [
            B(f(re), {
              icon: "tabler:arrows-split-2",
              "aria-hidden": "true"
            }),
            w[10] || (w[10] = me("Condition", -1))
          ]),
          v("code", $6, j(a.value.predicate), 1),
          w[11] || (w[11] = v("p", { class: "wf-intent-help" }, "The current connection becomes the True path. The False path stays visible for you to connect.", -1))
        ])) : a.value?.kind === "failure_route" ? (b(), C("div", E6, [
          v("span", {
            class: _e(["wf-intent-step", !a.value.available && "is-unavailable"])
          }, [
            B(f(re), {
              icon: "tabler:route-x-2",
              "aria-hidden": "true"
            }),
            w[12] || (w[12] = me("Failed", -1))
          ], 2),
          a.value.available ? Y("", !0) : (b(), ue(f(Xe), {
            key: 0,
            class: "wf-intent-err",
            severity: "warn",
            closable: !1
          }, {
            default: le(() => [...w[13] || (w[13] = [
              me("This step has no Failed output to connect.", -1)
            ])]),
            _: 1
          }))
        ])) : a.value?.kind === "insert_node" ? (b(), C("div", x6, [
          v("span", S6, [
            B(f(re), {
              icon: "tabler:box-padding",
              "aria-hidden": "true"
            }),
            me(j(a.value.block_title), 1)
          ]),
          w[14] || (w[14] = v("p", { class: "wf-intent-help" }, "This is an existing Workflow step. Choose it from the palette before the graph changes.", -1))
        ])) : Y("", !0),
        v("div", C6, [
          B(f(we), {
            severity: "secondary",
            outlined: "",
            onClick: m
          }, {
            default: le(() => [
              me(j(f(qf)), 1)
            ]),
            _: 1
          }),
          a.value?.kind === "mapping" ? (b(), ue(f(we), {
            key: 0,
            severity: "secondary",
            outlined: "",
            onClick: w[3] || (w[3] = (P) => i("open-mapper"))
          }, {
            default: le(() => [
              me(j(f(Uf)), 1)
            ]),
            _: 1
          })) : Y("", !0),
          B(f(we), {
            class: "wf-intent-submit",
            disabled: a.value?.kind === "failure_route" && !a.value.available,
            onClick: $
          }, {
            default: le(() => [
              B(f(re), {
                icon: "tabler:check",
                "aria-hidden": "true"
              }),
              v("span", null, j(E.value), 1)
            ]),
            _: 1
          }, 8, ["disabled"])
        ])
      ], 64)) : (b(), C(de, { key: 2 }, [
        v("div", N6, [
          B(f(re), {
            icon: "tabler:alert-triangle",
            "aria-hidden": "true"
          }),
          w[15] || (w[15] = v("span", null, "Couldn’t draft that", -1))
        ]),
        B(f(Xe), {
          class: "wf-intent-err",
          severity: "error",
          closable: !1
        }, {
          default: le(() => [
            me(j(l.value || f(jf)), 1)
          ]),
          _: 1
        }),
        B(f(ct), {
          ref_key: "inputEl",
          ref: c,
          modelValue: s.value,
          "onUpdate:modelValue": w[4] || (w[4] = (P) => s.value = P),
          class: "wf-intent-input",
          placeholder: f(Hf),
          "aria-label": "What should flow across this connection",
          onKeydown: nt(Re(x, ["prevent"]), ["enter"])
        }, null, 8, ["modelValue", "placeholder", "onKeydown"]),
        v("p", I6, j(f(u6)), 1),
        v("div", M6, [
          B(f(we), {
            severity: "secondary",
            outlined: "",
            onClick: w[5] || (w[5] = (P) => i("open-mapper"))
          }, {
            default: le(() => [
              me(j(f(Uf)), 1)
            ]),
            _: 1
          }),
          B(f(we), {
            class: "wf-intent-submit",
            disabled: !s.value.trim(),
            onClick: x
          }, {
            default: le(() => [
              B(f(re), {
                icon: "tabler:refresh",
                "aria-hidden": "true"
              }),
              v("span", null, j(f(qf)), 1)
            ]),
            _: 1
          }, 8, ["disabled"])
        ])
      ], 64))
    ], 544));
  }
}), O6 = { class: "wf-automap-hd" }, A6 = { class: "wf-automap-title" }, R6 = { class: "wf-automap-count" }, D6 = { class: "wf-automap-pairs" }, P6 = ["title"], L6 = { class: "wf-automap-src" }, B6 = { class: "wf-automap-tgt" }, V6 = { class: "wf-automap-hint" }, F6 = { class: "wf-automap-tracelbl" }, z6 = {
  key: 0,
  class: "wf-automap-why"
}, H6 = 2600, U6 = 1200, q6 = /* @__PURE__ */ Ce({
  __name: "AutoMapReveal",
  props: {
    entry: {}
  },
  emits: ["open", "dismiss", "measure"],
  setup(e, { emit: t }) {
    const n = e, i = t, { overlayEl: o } = gg((h) => i("measure", h)), r = G("reveal"), s = G(!1);
    let a = null;
    const l = W(() => n.entry.result.fields), c = W(() => n6(l.value.length));
    function u(h) {
      a && clearTimeout(a), a = setTimeout(() => {
        r.value = "trace";
      }, h);
    }
    function d() {
      a && (clearTimeout(a), a = null);
    }
    function p() {
      r.value === "reveal" && u(U6);
    }
    return je(() => u(H6)), rt(() => {
      a && clearTimeout(a);
    }), (h, y) => (b(), C("div", {
      ref_key: "overlayEl",
      ref: o,
      class: "wf-automap",
      onPointerdown: y[7] || (y[7] = Re(() => {
      }, ["stop"]))
    }, [
      r.value === "reveal" ? (b(), ue(f(we), {
        key: 0,
        class: "wf-automap-card",
        severity: "secondary",
        outlined: "",
        "aria-label": `${f(zf)}. ${c.value}. Open mapping`,
        onMouseenter: d,
        onMouseleave: p,
        onClick: y[0] || (y[0] = (k) => i("open", e.entry.id))
      }, {
        default: le(() => [
          v("span", O6, [
            B(f(re), {
              icon: "tabler:wand",
              "aria-hidden": "true"
            }),
            v("span", A6, j(f(zf)), 1),
            v("span", R6, j(c.value), 1)
          ]),
          v("span", D6, [
            (b(!0), C(de, null, Me(l.value, (k) => (b(), C("span", {
              key: k.key,
              class: "wf-automap-pair",
              title: k.why
            }, [
              v("code", L6, j(k.sourceName), 1),
              B(f(re), {
                icon: "tabler:arrow-right",
                "aria-hidden": "true"
              }),
              v("code", B6, j(k.title), 1)
            ], 8, P6))), 128))
          ]),
          v("span", V6, j(f(t6)), 1)
        ]),
        _: 1
      }, 8, ["aria-label"])) : (b(), C("div", {
        key: 1,
        class: _e(["wf-automap-trace", { "is-open": s.value }]),
        onMouseenter: y[3] || (y[3] = (k) => s.value = !0),
        onMouseleave: y[4] || (y[4] = (k) => s.value = !1),
        onFocusin: y[5] || (y[5] = (k) => s.value = !0),
        onFocusout: y[6] || (y[6] = (k) => s.value = !1)
      }, [
        B(f(we), {
          class: "wf-automap-tracebtn",
          text: "",
          rounded: "",
          severity: "secondary",
          "aria-label": f(Ka),
          title: f(Ka),
          onClick: y[1] || (y[1] = (k) => i("open", e.entry.id))
        }, {
          default: le(() => [
            B(f(re), {
              icon: "tabler:wand",
              "aria-hidden": "true"
            }),
            v("span", F6, j(f(Ka)), 1)
          ]),
          _: 1
        }, 8, ["aria-label", "title"]),
        B(f(we), {
          class: "wf-automap-tracex",
          text: "",
          rounded: "",
          severity: "secondary",
          "aria-label": "Dismiss automatic mapping explanation",
          onClick: y[2] || (y[2] = (k) => i("dismiss", e.entry.id))
        }, {
          default: le(() => [
            B(f(re), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }),
        s.value ? (b(), C("div", z6, [
          (b(!0), C(de, null, Me(l.value, (k) => (b(), C("p", {
            key: k.key,
            class: "wf-automap-whyline"
          }, j(k.why), 1))), 128))
        ])) : Y("", !0)
      ], 34))
    ], 544));
  }
}), W6 = { class: "wf-top" }, j6 = { class: "wf-top-identity" }, G6 = ["title"], Y6 = {
  key: 1,
  class: "wf-top-slash",
  "aria-hidden": "true"
}, X6 = ["title"], K6 = { class: "wf-top-status-full" }, Z6 = { class: "wf-top-status-short" }, J6 = {
  key: 3,
  class: "wf-top-count"
}, Q6 = { class: "wf-toolbar-menu-wrap" }, eB = ["disabled"], tB = ["aria-pressed"], nB = { class: "wf-toolbar-menu-wrap" }, oB = ["disabled"], iB = /* @__PURE__ */ Ce({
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
    const n = e, i = W(() => Dv(n.publishedVersion)), o = W(() => i.value ? "Choose when this Workflow runs" : $l), r = W(() => i.value ? "Add trigger" : `Add trigger unavailable. ${$l}.`), s = W(() => n.publishedVersion > 0 && !n.hasDraftChanges ? {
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
      const $ = G(!1), m = G(null), I = G(null);
      async function w() {
        $.value = !$.value, $.value && (await Ue(), I.value?.querySelector("button:not(:disabled)")?.focus());
      }
      function P(R = !1) {
        $.value && ($.value = !1, R && Ue(() => m.value?.focus()));
      }
      async function M(R) {
        $.value = !1, await Ue(), m.value?.focus(), R();
      }
      function D(R) {
        if (R.key === "Escape") {
          R.preventDefault(), P(!0);
          return;
        }
        if (R.key !== "ArrowDown" && R.key !== "ArrowUp" && R.key !== "Home" && R.key !== "End") return;
        const V = Array.from(I.value?.querySelectorAll("button:not(:disabled)") || []);
        if (!V.length) return;
        R.preventDefault();
        const O = V.indexOf(document.activeElement), Z = R.key === "Home" ? 0 : R.key === "End" ? V.length - 1 : R.key === "ArrowDown" ? (O + 1 + V.length) % V.length : (O - 1 + V.length) % V.length;
        V[Z].focus();
      }
      return { open: $, button: m, menu: I, toggle: w, close: P, choose: M, onKeydown: D };
    }
    const u = c(), d = c();
    async function p() {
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
    return ($, m) => (b(), C("header", W6, [
      v("div", j6, [
        B(f(we), {
          severity: "secondary",
          text: "",
          rounded: "",
          title: "Back to Workflows",
          "aria-label": "Back to Workflows",
          onClick: m[0] || (m[0] = (I) => a("back"))
        }, {
          default: le(() => [
            B(f(re), {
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
          B(f(re), {
            icon: "tabler:folder",
            "aria-hidden": "true"
          }),
          v("span", null, j(e.workflowFolder), 1)
        ], 8, G6)) : Y("", !0),
        e.workflowFolder && e.workflowTitle ? (b(), C("span", Y6, "/")) : Y("", !0),
        e.workflowTitle ? (b(), C("span", {
          key: 2,
          class: "wf-top-title",
          title: e.workflowTitle
        }, j(e.workflowTitle), 9, X6)) : Y("", !0),
        v("span", {
          class: _e(["wf-top-status", `is-${s.value.tone}`])
        }, [
          m[20] || (m[20] = v("span", {
            class: "wf-top-status-dot",
            "aria-hidden": "true"
          }, null, -1)),
          v("span", K6, j(s.value.full), 1),
          v("span", Z6, j(s.value.short), 1)
        ], 2),
        e.countLabel ? (b(), C("span", J6, j(e.countLabel), 1)) : Y("", !0)
      ]),
      m[32] || (m[32] = v("div", { class: "wf-top-spacer" }, null, -1)),
      B(f(lb), { class: "wf-edit-actions" }, {
        default: le(() => [
          B(f(we), {
            severity: "secondary",
            outlined: "",
            disabled: !e.canUndo || e.viewingRun,
            title: "Undo (⌘Z)",
            "aria-label": "Undo",
            onClick: m[1] || (m[1] = (I) => a("undo"))
          }, {
            default: le(() => [
              B(f(re), {
                icon: "tabler:arrow-back-up",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }, 8, ["disabled"]),
          B(f(we), {
            severity: "secondary",
            outlined: "",
            disabled: !e.canRedo || e.viewingRun,
            title: "Redo (⌘⇧Z)",
            "aria-label": "Redo",
            onClick: m[2] || (m[2] = (I) => a("redo"))
          }, {
            default: le(() => [
              B(f(re), {
                icon: "tabler:arrow-forward-up",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }, 8, ["disabled"]),
          B(f(we), {
            severity: "secondary",
            outlined: "",
            disabled: e.viewingRun,
            title: "Edit connections",
            "aria-label": "Edit connections",
            onClick: m[3] || (m[3] = (I) => a("edit-connections", l(I)))
          }, {
            default: le(() => [
              B(f(re), {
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
      v("div", Q6, [
        B(f(we), {
          ref: k,
          class: "wf-toolbar-compactable",
          severity: "secondary",
          outlined: !f(u).open.value,
          title: "View controls",
          "aria-label": "View controls",
          "aria-haspopup": "menu",
          "aria-expanded": f(u).open.value,
          onClick: p
        }, {
          default: le(() => [
            B(f(re), {
              icon: "tabler:layout-grid",
              "aria-hidden": "true"
            }),
            m[21] || (m[21] = v("span", null, "View", -1))
          ]),
          _: 1
        }, 8, ["outlined", "aria-expanded"]),
        f(u).open.value ? (b(), C("div", {
          key: 0,
          class: "wf-toolbar-menu-backdrop",
          onClick: m[4] || (m[4] = (I) => f(u).close())
        })) : Y("", !0),
        f(u).open.value ? (b(), C("div", {
          key: 1,
          ref: g,
          class: "wf-toolbar-menu",
          role: "menu",
          "aria-label": "View controls",
          onKeydown: m[9] || (m[9] = //@ts-ignore
          (...I) => f(u).onKeydown && f(u).onKeydown(...I))
        }, [
          v("button", {
            role: "menuitem",
            onClick: m[5] || (m[5] = (I) => f(u).choose(() => a("fit")))
          }, [
            B(f(re), {
              icon: "tabler:maximize",
              "aria-hidden": "true"
            }),
            m[22] || (m[22] = me("Fit view", -1))
          ]),
          v("button", {
            role: "menuitem",
            disabled: e.viewingRun,
            onClick: m[6] || (m[6] = (I) => f(u).choose(() => a("auto-layout")))
          }, [
            B(f(re), {
              icon: "tabler:layout-distribute-vertical",
              "aria-hidden": "true"
            }),
            m[23] || (m[23] = me("Auto layout", -1))
          ], 8, eB),
          v("button", {
            role: "menuitem",
            onClick: m[7] || (m[7] = (I) => f(u).choose(() => a("toggle-direction")))
          }, [
            B(f(re), {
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
            onClick: m[8] || (m[8] = (I) => f(u).choose(() => a("toggle-palette")))
          }, [
            B(f(re), {
              icon: e.paletteOpen ? "tabler:layout-sidebar-left-collapse" : "tabler:layout-sidebar-left-expand",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            me(j(e.paletteOpen ? "Hide steps" : "Show steps"), 1)
          ], 8, tB)
        ], 544)) : Y("", !0)
      ]),
      B(f(we), {
        class: "wf-toolbar-compactable",
        severity: "secondary",
        outlined: !(e.runsOpen || e.viewingRun),
        title: "Past runs",
        "aria-label": "Past runs",
        onClick: m[10] || (m[10] = (I) => a("toggle-runs", l(I)))
      }, {
        default: le(() => [
          B(f(re), {
            icon: "tabler:history",
            "aria-hidden": "true"
          }),
          m[25] || (m[25] = v("span", null, "Past runs", -1))
        ]),
        _: 1
      }, 8, ["outlined"]),
      B(f(we), {
        class: "wf-toolbar-compactable wf-hide-phone",
        severity: "secondary",
        outlined: !e.historyOpen,
        title: "Version history",
        "aria-label": "Versions",
        onClick: m[11] || (m[11] = (I) => a("toggle-history", l(I)))
      }, {
        default: le(() => [
          B(f(re), {
            icon: "tabler:versions",
            "aria-hidden": "true"
          }),
          m[26] || (m[26] = v("span", null, "Versions", -1))
        ]),
        _: 1
      }, 8, ["outlined"]),
      m[34] || (m[34] = v("span", { class: "wf-vsep" }, null, -1)),
      B(f(we), {
        class: "wf-toolbar-compactable wf-hide-phone",
        severity: "secondary",
        outlined: "",
        disabled: !i.value,
        title: o.value,
        "aria-label": r.value,
        onClick: m[12] || (m[12] = (I) => a("add-trigger", l(I)))
      }, {
        default: le(() => [
          B(f(re), {
            icon: "tabler:plug-connected",
            "aria-hidden": "true"
          }),
          m[27] || (m[27] = v("span", null, "Add trigger", -1))
        ]),
        _: 1
      }, 8, ["disabled", "title", "aria-label"]),
      m[35] || (m[35] = v("div", { class: "wf-top-spacer" }, null, -1)),
      e.viewingRun && e.runActive ? Y("", !0) : (b(), ue(f(we), {
        key: 0,
        severity: e.runActive ? "secondary" : void 0,
        disabled: e.simBusy,
        loading: e.simBusy,
        title: e.runActive ? "Close the run view. The run itself keeps going." : "Run with an input",
        onClick: m[13] || (m[13] = (I) => a("run", l(I)))
      }, {
        default: le(() => [
          e.simBusy ? Y("", !0) : (b(), ue(f(re), {
            key: 0,
            icon: e.runActive ? "tabler:x" : "tabler:player-play",
            "aria-hidden": "true"
          }, null, 8, ["icon"])),
          v("span", null, j(e.runActive ? "Close run" : "Run"), 1)
        ]),
        _: 1
      }, 8, ["severity", "disabled", "loading", "title"])),
      B(f(we), {
        class: "wf-run-published-btn",
        severity: "secondary",
        outlined: "",
        "aria-label": "Run published",
        disabled: !e.publishedVersion || e.viewingRun,
        title: "Run a published version with a selected account",
        onClick: m[14] || (m[14] = (I) => a("run-published", l(I)))
      }, {
        default: le(() => [...m[28] || (m[28] = [
          me("Run published", -1)
        ])]),
        _: 1
      }, 8, ["disabled"]),
      v("div", nB, [
        B(f(we), {
          ref: E,
          text: "",
          rounded: "",
          severity: f(d).open.value ? void 0 : "secondary",
          title: "More workflow actions",
          "aria-label": "More workflow actions",
          "aria-haspopup": "menu",
          "aria-expanded": f(d).open.value,
          onClick: h
        }, {
          default: le(() => [
            B(f(re), {
              icon: "tabler:dots",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["severity", "aria-expanded"]),
        f(d).open.value ? (b(), C("div", {
          key: 0,
          class: "wf-toolbar-menu-backdrop",
          onClick: m[15] || (m[15] = (I) => f(d).close())
        })) : Y("", !0),
        f(d).open.value ? (b(), C("div", {
          key: 1,
          ref: x,
          class: "wf-toolbar-menu",
          role: "menu",
          "aria-label": "More workflow actions",
          onKeydown: m[18] || (m[18] = //@ts-ignore
          (...I) => f(d).onKeydown && f(d).onKeydown(...I))
        }, [
          v("button", {
            role: "menuitem",
            onClick: m[16] || (m[16] = (I) => f(d).choose(() => a("share", f(d).button.value)))
          }, [
            B(f(re), {
              icon: "tabler:share",
              "aria-hidden": "true"
            }),
            m[29] || (m[29] = me("Share", -1))
          ]),
          v("button", {
            role: "menuitem",
            disabled: !e.publishedVersion || e.exportBusy,
            onClick: m[17] || (m[17] = (I) => f(d).choose(() => a("export")))
          }, [
            B(f(re), {
              icon: "tabler:download",
              "aria-hidden": "true"
            }),
            m[30] || (m[30] = me("Export", -1))
          ], 8, oB)
        ], 544)) : Y("", !0)
      ]),
      B(f(we), {
        class: "wf-publish-btn",
        severity: "secondary",
        outlined: "",
        disabled: e.publishBusy,
        loading: e.publishBusy,
        title: "Publish this workflow",
        onClick: m[19] || (m[19] = (I) => a("publish"))
      }, {
        default: le(() => [
          e.publishBusy ? Y("", !0) : (b(), ue(f(re), {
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
}), rB = { class: "kx-modal-head-icon" }, sB = { class: "kx-modal-body" }, aB = {
  class: "wf-connections-form",
  "aria-describedby": "wf-connection-help"
}, lB = { class: "wf-connections-field" }, uB = {
  key: 0,
  id: "wf-connection-source-error",
  role: "alert"
}, cB = { class: "wf-connections-field" }, dB = {
  key: 0,
  id: "wf-connection-target-error",
  role: "alert"
}, fB = {
  class: "wf-connections-existing",
  "aria-labelledby": "wf-connections-existing-title"
}, pB = { key: 1 }, hB = /* @__PURE__ */ Ce({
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
    function p(k) {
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
    return (k, g) => (b(), ue(f(Ht), {
      visible: !0,
      modal: "",
      "dismissable-mask": "",
      class: "kx-modal wf-connections-modal",
      pt: o,
      "aria-label": "Edit connections",
      "aria-labelledby": null,
      "onUpdate:visible": p,
      onKeydownCapture: nt(h, ["esc"])
    }, {
      header: le(() => [
        v("span", rB, [
          B(f(re), {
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
        B(f(we), {
          severity: "secondary",
          text: "",
          onClick: g[2] || (g[2] = (E) => i("close"))
        }, {
          default: le(() => [...g[8] || (g[8] = [
            me("Close", -1)
          ])]),
          _: 1
        }),
        B(f(we), {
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
        v("div", sB, [
          v("div", aB, [
            v("div", lB, [
              g[4] || (g[4] = v("label", { for: "wf-connection-source" }, [
                me("From "),
                v("span", { "aria-hidden": "true" }, "*")
              ], -1)),
              B(f(Ft), {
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
              u.value ? (b(), C("small", uB, "Choose a source step and output.")) : Y("", !0)
            ]),
            v("div", cB, [
              g[5] || (g[5] = v("label", { for: "wf-connection-target" }, [
                me("To "),
                v("span", { "aria-hidden": "true" }, "*")
              ], -1)),
              B(f(Ft), {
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
              d.value ? (b(), C("small", dB, "Choose a destination step.")) : Y("", !0)
            ])
          ]),
          v("section", fB, [
            g[7] || (g[7] = v("h3", { id: "wf-connections-existing-title" }, "Existing connections", -1)),
            e.edges.length ? (b(), C("ul", pB, [
              (b(!0), C(de, null, Me(e.edges, (E) => (b(), C("li", {
                key: E.id
              }, [
                v("span", null, j(E.label), 1),
                B(f(we), {
                  text: "",
                  rounded: "",
                  severity: "danger",
                  disabled: e.disabled,
                  "aria-label": `Delete ${E.label}`,
                  title: "Delete connection",
                  onClick: (x) => i("remove", E.id)
                }, {
                  default: le(() => [
                    B(f(re), {
                      icon: "tabler:trash",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }, 8, ["disabled", "aria-label", "onClick"])
              ]))), 128))
            ])) : (b(), ue(f(Xe), {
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
}), vB = { class: "wf-drop-search" }, gB = {
  class: "wf-drop-list",
  role: "listbox"
}, mB = ["aria-selected", "onMouseenter", "onClick"], yB = { class: "wf-drop-title" }, wB = { class: "wf-drop-cat" }, bB = {
  key: 0,
  class: "wf-drop-empty"
}, kB = /* @__PURE__ */ Ce({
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
      const p = a.value.length;
      p && (r.value = (r.value + d + p) % p);
    }
    function c() {
      const d = a.value[r.value];
      d && i("pick", d);
    }
    function u(d) {
      d.key === "ArrowDown" ? (d.preventDefault(), l(1)) : d.key === "ArrowUp" ? (d.preventDefault(), l(-1)) : d.key === "Enter" ? (d.preventDefault(), c()) : d.key === "Escape" ? (d.preventDefault(), d.stopPropagation(), i("close")) : r.value = 0;
    }
    return je(() => {
      Ue(() => s.value?.focus());
    }), (d, p) => (b(), C(de, null, [
      v("div", {
        class: "wf-ctx-backdrop",
        onClick: p[0] || (p[0] = (h) => i("close")),
        onContextmenu: p[1] || (p[1] = Re((h) => i("close"), ["prevent"]))
      }, null, 32),
      v("div", {
        class: "wf-drop-picker",
        role: "dialog",
        "aria-label": "Add a connected step",
        style: Ge({ left: e.x + "px", top: e.y + "px" })
      }, [
        v("div", vB, [
          B(f(re), {
            icon: "tabler:search",
            "aria-hidden": "true"
          }),
          Bt(v("input", {
            ref_key: "inputEl",
            ref: s,
            "onUpdate:modelValue": p[2] || (p[2] = (h) => o.value = h),
            placeholder: "Add a step…",
            onKeydown: u
          }, null, 544), [
            [fr, o.value]
          ])
        ]),
        v("ul", gB, [
          (b(!0), C(de, null, Me(a.value, (h, y) => (b(), C("li", {
            key: h.paletteId
          }, [
            v("button", {
              class: _e(["wf-drop-item", { on: y === r.value }]),
              role: "option",
              "aria-selected": y === r.value,
              onMouseenter: (k) => r.value = y,
              onClick: (k) => i("pick", h)
            }, [
              B(f(re), {
                icon: h.icon,
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              v("span", yB, j(h.title), 1),
              v("span", wB, j(h.category), 1)
            ], 42, mB)
          ]))), 128)),
          a.value.length ? Y("", !0) : (b(), C("li", bB, "No steps match."))
        ])
      ], 4)
    ], 64));
  }
}), _B = ["aria-label"], $B = { class: "wf-pp-head" }, EB = { class: "wf-pp-title" }, xB = { class: "wf-pp-sec-label" }, SB = { class: "wf-pp-search" }, CB = { class: "wf-pp-step-list" }, NB = ["onClick"], IB = { class: "wf-pp-action-label" }, MB = {
  key: 0,
  class: "wf-pp-empty"
}, TB = { class: "wf-pp-conn-list" }, OB = ["data-edge-id"], AB = { class: "wf-pp-conn-to" }, RB = { class: "wf-pp-conn-map" }, DB = { class: "wf-pp-conn-actions" }, PB = ["title", "aria-label", "onClick"], LB = ["title", "aria-label", "onClick"], BB = ["title", "aria-label", "onClick"], VB = ["title", "aria-label", "onClick"], FB = { class: "wf-pp-conn" }, zB = { class: "wf-pp-conn-to" }, HB = { class: "wf-pp-conn-map" }, UB = {
  key: 0,
  class: "wf-pp-search"
}, qB = { class: "wf-pp-step-list" }, WB = ["onClick"], jB = { class: "wf-pp-action-label" }, GB = { class: "wf-pp-sec-label" }, YB = ["onClick"], XB = { class: "wf-pp-action-label" }, KB = {
  key: 2,
  class: "wf-pp-empty"
}, ZB = {
  key: 1,
  class: "wf-pp-empty"
}, JB = /* @__PURE__ */ Ce({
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
    }), p = W(() => {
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
        v("div", $B, [
          v("div", EB, [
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
            B(f(re), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ])
        ]),
        o.value ? (b(), C(de, { key: 0 }, [
          v("div", xB, [
            v("button", {
              type: "button",
              class: "wf-pp-back",
              onClick: y
            }, [
              B(f(re), {
                icon: "tabler:arrow-left",
                "aria-hidden": "true"
              }),
              v("span", null, j(r.value ? "Choose step to insert" : `Add step on ${e.portLabel}`), 1)
            ])
          ]),
          v("div", SB, [
            B(f(re), {
              icon: "tabler:search",
              "aria-hidden": "true"
            }),
            Bt(v("input", {
              "onUpdate:modelValue": x[2] || (x[2] = ($) => s.value = $),
              type: "search",
              placeholder: "Search steps…",
              "aria-label": "Search steps"
            }, null, 512), [
              [fr, s.value]
            ])
          ]),
          v("div", CB, [
            (b(!0), C(de, null, Me(p.value, ($) => (b(), C("button", {
              key: $.paletteId,
              type: "button",
              class: "wf-pp-action",
              onClick: (m) => k($)
            }, [
              B(f(re), {
                icon: $.icon,
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              v("span", IB, j($.title), 1)
            ], 8, NB))), 128)),
            p.value.length ? Y("", !0) : (b(), C("p", MB, "No steps match “" + j(s.value) + "”.", 1))
          ])
        ], 64)) : l.value ? (b(), C(de, { key: 1 }, [
          v("div", TB, [
            (b(!0), C(de, null, Me(e.connections, ($) => (b(), C("div", {
              key: $.edgeId,
              class: "wf-pp-conn wf-pp-conn--multi",
              "data-edge-id": $.edgeId
            }, [
              v("div", AB, "→ " + j($.targetTitle), 1),
              v("div", RB, j($.mappingSummary), 1),
              v("div", DB, [
                v("button", {
                  type: "button",
                  class: "wf-pp-mini-btn",
                  title: `Jump to ${$.targetTitle}`,
                  "aria-label": `Jump to ${$.targetTitle}`,
                  onClick: (m) => i("jump-node", $.targetId)
                }, [
                  B(f(re), {
                    icon: "tabler:arrow-right",
                    "aria-hidden": "true"
                  }),
                  x[10] || (x[10] = v("span", null, "Jump", -1))
                ], 8, PB),
                e.readOnly ? Y("", !0) : (b(), C("button", {
                  key: 0,
                  type: "button",
                  class: "wf-pp-mini-btn",
                  title: `Edit mapping to ${$.targetTitle}`,
                  "aria-label": `Edit mapping to ${$.targetTitle}`,
                  onClick: (m) => i("edit-edge", $.edgeId)
                }, [
                  B(f(re), {
                    icon: "tabler:pencil",
                    "aria-hidden": "true"
                  }),
                  x[11] || (x[11] = v("span", null, "Map", -1))
                ], 8, LB)),
                !e.readOnly && e.quickSteps.length ? (b(), C("button", {
                  key: 1,
                  type: "button",
                  class: "wf-pp-mini-btn",
                  title: `Insert step before ${$.targetTitle}`,
                  "aria-label": `Insert step before ${$.targetTitle}`,
                  onClick: (m) => h($.edgeId)
                }, [
                  B(f(re), {
                    icon: "tabler:circle-plus",
                    "aria-hidden": "true"
                  }),
                  x[12] || (x[12] = v("span", null, "Insert", -1))
                ], 8, BB)) : Y("", !0),
                e.readOnly ? Y("", !0) : (b(), C("button", {
                  key: 2,
                  type: "button",
                  class: "wf-pp-mini-btn wf-pp-mini-btn--danger",
                  title: `Disconnect ${$.targetTitle}`,
                  "aria-label": `Disconnect ${$.targetTitle}`,
                  onClick: (m) => i("disconnect-edge", $.edgeId)
                }, [
                  B(f(re), {
                    icon: "tabler:unlink",
                    "aria-hidden": "true"
                  })
                ], 8, VB))
              ])
            ], 8, OB))), 128))
          ]),
          !e.readOnly && e.quickSteps.length ? (b(), C("button", {
            key: 0,
            type: "button",
            class: "wf-pp-action",
            onClick: x[3] || (x[3] = ($) => h(void 0))
          }, [
            B(f(re), {
              icon: "tabler:plus",
              "aria-hidden": "true"
            }),
            x[13] || (x[13] = v("span", null, "+ Connect another step…", -1))
          ])) : Y("", !0)
        ], 64)) : a.value ? (b(), C(de, { key: 2 }, [
          v("div", FB, [
            v("div", zB, "→ " + j(a.value.targetTitle), 1),
            v("div", HB, j(a.value.mappingSummary), 1)
          ]),
          v("button", {
            type: "button",
            class: "wf-pp-action",
            onClick: x[4] || (x[4] = ($) => i("jump-node", a.value.targetId))
          }, [
            B(f(re), {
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
            B(f(re), {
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
            B(f(re), {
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
            B(f(re), {
              icon: "tabler:unlink",
              "aria-hidden": "true"
            }),
            v("span", null, "Disconnect " + j(e.portLabel) + " edge", 1)
          ]))
        ], 64)) : (b(), C(de, { key: 3 }, [
          !e.readOnly && (e.routeTargets.length || e.quickSteps.length) ? (b(), C("div", UB, [
            B(f(re), {
              icon: "tabler:search",
              "aria-hidden": "true"
            }),
            Bt(v("input", {
              "onUpdate:modelValue": x[8] || (x[8] = ($) => s.value = $),
              type: "search",
              placeholder: "Filter steps or targets…",
              "aria-label": "Filter steps or targets"
            }, null, 512), [
              [fr, s.value]
            ])
          ])) : Y("", !0),
          v("div", qB, [
            d.value.length && !e.readOnly ? (b(), C(de, { key: 0 }, [
              x[15] || (x[15] = v("div", { class: "wf-pp-sec-label" }, "Route to existing step", -1)),
              (b(!0), C(de, null, Me(d.value, ($) => (b(), C("button", {
                key: $.nodeId,
                type: "button",
                class: "wf-pp-action",
                onClick: (m) => i("connect-existing", $.nodeId)
              }, [
                B(f(re), {
                  icon: $.icon,
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                v("span", jB, "Route to " + j($.title), 1)
              ], 8, WB))), 128))
            ], 64)) : Y("", !0),
            p.value.length && !e.readOnly ? (b(), C(de, { key: 1 }, [
              v("div", GB, "Or add a new step on " + j(e.portLabel), 1),
              (b(!0), C(de, null, Me(p.value, ($) => (b(), C("button", {
                key: $.paletteId,
                type: "button",
                class: "wf-pp-action",
                onClick: (m) => i("insert-step", $)
              }, [
                B(f(re), {
                  icon: $.icon,
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                v("span", XB, "+ Add " + j($.title), 1)
              ], 8, YB))), 128))
            ], 64)) : Y("", !0),
            !e.readOnly && u.value && !d.value.length && !p.value.length ? (b(), C("p", KB, " No targets or steps match “" + j(s.value) + "”. ", 1)) : Y("", !0)
          ]),
          e.readOnly ? (b(), C("p", ZB, "This port is not connected in this run.")) : Y("", !0)
        ], 64))
      ], 14, _B)
    ], 64));
  }
}), QB = ["disabled"], eV = ["disabled"], tV = ["disabled"], nV = ["title"], oV = {
  key: 0,
  class: "wf-err-code"
}, iV = { class: "wf-body" }, rV = {
  key: 0,
  class: "wf-snap-guides",
  "aria-hidden": "true"
}, sV = ["x1", "x2"], aV = ["y1", "y2"], lV = {
  key: 1,
  class: "wf-drag-hud",
  role: "status",
  "aria-live": "polite"
}, uV = {
  key: 3,
  class: "wf-empty-canvas"
}, cV = {
  key: 4,
  class: "wf-run-fail-strip",
  role: "status"
}, dV = { class: "wf-run-fail-strip-txt" }, fV = { key: 0 }, pV = {
  key: 7,
  class: "wf-canvas-loading"
}, hV = /* @__PURE__ */ Ce({
  __name: "WorkflowCanvasView",
  props: {
    workflowId: {},
    model: {}
  },
  emits: ["back", "open-workflow"],
  setup(e, { emit: t }) {
    const n = e, i = n.workflowId, o = ep(n.model), r = Pe(o, "rootEl"), s = Pe(o, "canvasEl"), a = Pe(o, "shareHost"), l = t;
    return (c, u) => (b(), C("div", {
      ref_key: "rootEl",
      ref: r,
      class: _e(["wf-canvas-root", { "wf--run": f(o).runState.active || !!f(o).viewingRun }]),
      tabindex: "0",
      onKeydown: u[32] || (u[32] = //@ts-ignore
      (...d) => f(o).onKeyDown && f(o).onKeyDown(...d))
    }, [
      B(f(gp), { group: "node-delete" }),
      B(iB, {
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
        onBack: u[0] || (u[0] = (d) => l("back")),
        onTogglePalette: f(o).togglePalette,
        onUndo: u[1] || (u[1] = (d) => f(o).runHistory("undo")),
        onRedo: u[2] || (u[2] = (d) => f(o).runHistory("redo")),
        onFit: f(o).fit,
        onAutoLayout: u[3] || (u[3] = (d) => f(o).runAutoLayout()),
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
      f(o).publishedRunOpen ? (b(), ue(O4, {
        key: 0,
        "workflow-id": f(i),
        "published-version": f(o).publishedVersion,
        onClose: f(o).closePublishedRun
      }, null, 8, ["workflow-id", "published-version", "onClose"])) : Y("", !0),
      f(o).connectionsOpen ? (b(), ue(hB, {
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
      f(o).runsOpen ? (b(), ue(XP, {
        key: 2,
        rows: f(o).runRows,
        loading: f(o).runsLoading,
        error: f(o).runsError,
        onSelect: f(o).viewRun,
        onClose: f(o).closeRuns
      }, null, 8, ["rows", "loading", "error", "onSelect", "onClose"])) : Y("", !0),
      f(o).simOpen ? (b(), ue(e6, {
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
      f(o).historyOpen ? (b(), ue(C4, {
        key: 4,
        "workflow-id": f(i),
        "definition-edit-seq": f(o).definitionEditSeq,
        onClose: f(o).closeHistory,
        onRestore: u[4] || (u[4] = (d) => l("open-workflow", d))
      }, null, 8, ["workflow-id", "definition-edit-seq", "onClose"])) : Y("", !0),
      f(o).addTriggerOpen ? (b(), ue(P4, {
        key: 5,
        "workflow-id": f(i),
        "published-version": f(o).publishedVersion,
        onClose: f(o).closeAddTrigger
      }, null, 8, ["workflow-id", "published-version", "onClose"])) : Y("", !0),
      f(o).shareOpen ? (b(), C("div", {
        key: 6,
        ref_key: "shareHost",
        ref: a
      }, null, 512)) : Y("", !0),
      f(o).dropPicker ? (b(), ue(kB, {
        key: 7,
        items: f(o).catalog,
        x: f(o).dropPicker.x,
        y: f(o).dropPicker.y,
        onPick: f(o).dropPickerPick,
        onClose: f(o).closeDropPicker
      }, null, 8, ["items", "x", "y", "onPick", "onClose"])) : Y("", !0),
      f(o).paneMenu ? (b(), C(de, { key: 8 }, [
        v("div", {
          class: "wf-ctx-backdrop",
          onClick: u[5] || (u[5] = //@ts-ignore
          (...d) => f(o).closePaneMenu && f(o).closePaneMenu(...d)),
          onContextmenu: u[6] || (u[6] = Re(
            //@ts-ignore
            (...d) => f(o).closePaneMenu && f(o).closePaneMenu(...d),
            ["prevent"]
          ))
        }, null, 32),
        v("div", {
          class: "wf-ctx",
          role: "menu",
          style: Ge({ left: f(o).paneMenu.x + "px", top: f(o).paneMenu.y + "px" }),
          onKeydown: u[10] || (u[10] = //@ts-ignore
          (...d) => f(o).onMenuKeyDown && f(o).onMenuKeyDown(...d))
        }, [
          v("button", {
            class: "wf-ctx-item",
            role: "menuitem",
            onClick: u[7] || (u[7] = //@ts-ignore
            (...d) => f(o).menuAddStep && f(o).menuAddStep(...d))
          }, [
            B(f(re), {
              icon: "tabler:search",
              "aria-hidden": "true"
            }),
            u[33] || (u[33] = me(" Add step…", -1))
          ]),
          v("button", {
            class: "wf-ctx-item",
            role: "menuitem",
            onClick: u[8] || (u[8] = //@ts-ignore
            (...d) => f(o).menuAddNote && f(o).menuAddNote(...d))
          }, [
            B(f(re), {
              icon: "tabler:note",
              "aria-hidden": "true"
            }),
            u[34] || (u[34] = me(" Add note", -1))
          ]),
          v("button", {
            class: "wf-ctx-item",
            role: "menuitem",
            onClick: u[9] || (u[9] = //@ts-ignore
            (...d) => f(o).menuAddFrame && f(o).menuAddFrame(...d))
          }, [
            B(f(re), {
              icon: "tabler:frame",
              "aria-hidden": "true"
            }),
            u[35] || (u[35] = me(" Add frame", -1))
          ])
        ], 36)
      ], 64)) : Y("", !0),
      f(o).nodeMenu ? (b(), C(de, { key: 9 }, [
        v("div", {
          class: "wf-ctx-backdrop",
          onClick: u[11] || (u[11] = //@ts-ignore
          (...d) => f(o).closeNodeMenu && f(o).closeNodeMenu(...d)),
          onContextmenu: u[12] || (u[12] = Re(
            //@ts-ignore
            (...d) => f(o).closeNodeMenu && f(o).closeNodeMenu(...d),
            ["prevent"]
          ))
        }, null, 32),
        v("div", {
          class: "wf-ctx",
          role: "menu",
          "aria-label": "Step actions",
          style: Ge({ left: f(o).nodeMenu.x + "px", top: f(o).nodeMenu.y + "px" }),
          onKeydown: u[16] || (u[16] = //@ts-ignore
          (...d) => f(o).onMenuKeyDown && f(o).onMenuKeyDown(...d))
        }, [
          v("button", {
            type: "button",
            class: "wf-ctx-item",
            role: "menuitem",
            disabled: f(o).nodeMenuLocked,
            onClick: u[13] || (u[13] = //@ts-ignore
            (...d) => f(o).nodeMenuCopy && f(o).nodeMenuCopy(...d))
          }, [
            B(f(re), {
              icon: "tabler:copy",
              "aria-hidden": "true"
            }),
            u[36] || (u[36] = v("span", null, "Copy", -1)),
            u[37] || (u[37] = v("kbd", { class: "wf-ctx-kbd" }, "⌘C", -1))
          ], 8, QB),
          v("button", {
            type: "button",
            class: "wf-ctx-item",
            role: "menuitem",
            disabled: f(o).nodeMenuLocked,
            onClick: u[14] || (u[14] = //@ts-ignore
            (...d) => f(o).nodeMenuDuplicate && f(o).nodeMenuDuplicate(...d))
          }, [
            B(f(re), {
              icon: "tabler:squares-diagonal",
              "aria-hidden": "true"
            }),
            u[38] || (u[38] = v("span", null, "Duplicate", -1)),
            u[39] || (u[39] = v("kbd", { class: "wf-ctx-kbd" }, "⌘D", -1))
          ], 8, eV),
          u[42] || (u[42] = v("div", {
            class: "wf-ctx-sep",
            role: "separator"
          }, null, -1)),
          v("button", {
            type: "button",
            class: "wf-ctx-item wf-ctx-item--danger",
            role: "menuitem",
            disabled: f(o).nodeMenuLocked,
            onClick: u[15] || (u[15] = //@ts-ignore
            (...d) => f(o).nodeMenuDelete && f(o).nodeMenuDelete(...d))
          }, [
            B(f(re), {
              icon: "tabler:trash",
              "aria-hidden": "true"
            }),
            u[40] || (u[40] = v("span", null, "Delete", -1)),
            u[41] || (u[41] = v("kbd", { class: "wf-ctx-kbd" }, "⌫", -1))
          ], 8, tV)
        ], 36)
      ], 64)) : Y("", !0),
      B(f(ob), { position: "top-center" }),
      f(o).viewingRun ? (b(), ue(f(Xe), {
        key: 10,
        class: "wf-banner wf-banner--run",
        pt: { content: { class: "wf-run-notice-content" }, text: { class: "wf-run-notice-body" } },
        severity: "info",
        closable: !1
      }, {
        default: le(() => [
          B(f($t), {
            class: "wf-run-version-tag",
            severity: f(Po)(f(o).viewingRun.flow_ref?.version ?? 0).kind === "published" ? "secondary" : "warn",
            value: f(Po)(f(o).viewingRun.flow_ref?.version ?? 0).label,
            title: f(Po)(f(o).viewingRun.flow_ref?.version ?? 0).title
          }, null, 8, ["severity", "value", "title"]),
          v("span", {
            class: "wf-run-notice-text",
            title: `Viewing run ${f(gr)(f(o).viewingRun.run_id)} · ${f(so)(f(qo)(f(o).viewingRun))} · started ${f(jt)(f(o).viewingRun.started_at)} — read-only.`
          }, "Viewing run " + j(f(gr)(f(o).viewingRun.run_id)) + " · " + j(f(so)(f(qo)(f(o).viewingRun))) + " · started " + j(f(jt)(f(o).viewingRun.started_at)) + " — read-only.", 9, nV),
          B(f(we), {
            class: "wf-run-notice-action",
            onClick: f(o).stopRun
          }, {
            default: le(() => [...u[43] || (u[43] = [
              me("Back to editing", -1)
            ])]),
            _: 1
          }, 8, ["onClick"])
        ]),
        _: 1
      })) : Y("", !0),
      f(o).error ? (b(), ue(f(Xe), {
        key: 11,
        class: "wf-banner wf-banner--error",
        pt: { content: { class: "wf-err-content" } },
        severity: "error",
        closable: "",
        onClose: u[17] || (u[17] = (d) => f(o).error = "")
      }, {
        default: le(() => [
          v("span", null, j(f(o).errorView.message), 1),
          f(o).errorView.code ? (b(), C("span", oV, j(f(o).errorView.code), 1)) : Y("", !0)
        ]),
        _: 1
      })) : Y("", !0),
      v("div", iV, [
        f(o).paletteOpen && !f(o).viewingRun ? (b(), ue(B3, {
          key: 0,
          items: f(o).catalog,
          loading: f(o).catalogLoading || f(o).loading && !f(o).documentReady,
          errors: f(o).catalogErrors,
          onPlace: f(o).placeItem,
          onPlaceNote: u[18] || (u[18] = () => f(o).placeNote()),
          onPlaceFrame: u[19] || (u[19] = () => f(o).placeFrame())
        }, null, 8, ["items", "loading", "errors", "onPlace"])) : Y("", !0),
        v("main", {
          ref_key: "canvasEl",
          ref: s,
          class: _e(["wf-canvas", { "wf--space-pan": f(o).spacePanning }]),
          onDrop: u[22] || (u[22] = //@ts-ignore
          (...d) => f(o).onDrop && f(o).onDrop(...d)),
          onDragover: u[23] || (u[23] = //@ts-ignore
          (...d) => f(o).onDragOver && f(o).onDragOver(...d)),
          onMousemove: u[24] || (u[24] = //@ts-ignore
          (...d) => f(o).onCanvasMouseMove && f(o).onCanvasMouseMove(...d))
        }, [
          f(o).dragGuideScreen && (f(o).dragGuideScreen.x != null || f(o).dragGuideScreen.y != null) ? (b(), C("svg", rV, [
            f(o).dragGuideScreen.x != null ? (b(), C("line", {
              key: 0,
              class: "wf-snap-guide",
              x1: f(o).dragGuideScreen.x,
              y1: "0",
              x2: f(o).dragGuideScreen.x,
              y2: "100%"
            }, null, 8, sV)) : Y("", !0),
            f(o).dragGuideScreen.y != null ? (b(), C("line", {
              key: 1,
              class: "wf-snap-guide",
              x1: "0",
              y1: f(o).dragGuideScreen.y,
              x2: "100%",
              y2: f(o).dragGuideScreen.y
            }, null, 8, aV)) : Y("", !0)
          ])) : Y("", !0),
          B(f(Ih), {
            id: f(o).flowId,
            nodes: f(o).flowNodes,
            "onUpdate:nodes": u[20] || (u[20] = (d) => f(o).flowNodes = d),
            edges: f(o).flowEdges,
            "onUpdate:edges": u[21] || (u[21] = (d) => f(o).flowEdges = d),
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
            default: le(() => [
              B(f(Vv), {
                "pattern-color": "var(--wf-dot)",
                gap: 20,
                size: 1.25
              }),
              B(f(UO), {
                position: "bottom-left",
                "show-interactive": !1
              }),
              f(o).inspectorVisible ? Y("", !0) : (b(), ue(f(x3), {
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
          f(o).dragHudText ? (b(), C("div", lV, j(f(o).dragHudText), 1)) : Y("", !0),
          f(o).portPopoverModel ? (b(), ue(JB, {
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
          f(o).isEmpty ? (b(), C("div", uV, [...u[44] || (u[44] = [
            hw('<div class="wf-empty-flow" aria-hidden="true"><span class="wf-gnode wf-gnode--start"></span><span class="wf-gwire"></span><span class="wf-gnode wf-gnode--block"></span><span class="wf-gwire"></span><span class="wf-gnode wf-gnode--block"></span></div><p class="wf-empty-title">Add your first step</p><p class="wf-empty-sub">Drag a Start or Block from the left — or press ⌘K to search.</p>', 3)
          ])])) : Y("", !0),
          f(o).viewingRun && f(o).failedNode ? (b(), C("div", cV, [
            B(f(re), {
              icon: "tabler:alert-triangle",
              "aria-hidden": "true"
            }),
            v("span", dV, [
              v("strong", null, j(f(o).failedNodeTitle), 1),
              u[45] || (u[45] = me(" failed", -1)),
              f(o).failedReason ? (b(), C("span", fV, ": " + j(f(o).failedReason), 1)) : Y("", !0),
              u[46] || (u[46] = me(".", -1))
            ]),
            B(f(we), {
              severity: "secondary",
              outlined: "",
              onClick: f(o).openFailedDetails
            }, {
              default: le(() => [
                B(f(re), {
                  icon: "tabler:list-search",
                  "aria-hidden": "true"
                }),
                u[47] || (u[47] = v("span", null, "View details", -1))
              ]),
              _: 1
            }, 8, ["onClick"])
          ])) : Y("", !0),
          f(o).connectStatus && f(o).connectStatus !== "neutral" && f(o).connectHintPosition ? (b(), C("div", {
            key: 5,
            class: _e(["wf-connect-hint", `is-${f(o).connectStatus}`]),
            style: Ge({ left: f(o).connectHintPosition.left + "px", top: f(o).connectHintPosition.top + "px" })
          }, [
            B(f(re), {
              icon: f(o).connectStatus === "ok" ? "tabler:plug-connected" : f(o).connectStatus === "warn" ? "tabler:wand" : "tabler:plug-connected-x",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            v("span", null, j(f(o).connectStatus === "ok" ? "Compatible" : f(o).connectStatus === "warn" ? f(o).connectMessage || "Needs a mapping" : f(o).connectMessage || "Incompatible"), 1)
          ], 6)) : Y("", !0),
          (b(!0), C(de, null, Me(f(o).autoMapAnchored, (d) => (b(), ue(q6, {
            key: d.id,
            entry: d.entry,
            style: Ge({ left: d.left + "px", top: d.top + "px", visibility: d.placed ? "visible" : "hidden", "--wf-overlay-max-height": d.maxHeight + "px" }),
            onMeasure: (p) => f(o).measureAuto(d.id, p),
            onOpen: f(o).openAutoMapped,
            onDismiss: f(o).dismissAutoMapped
          }, null, 8, ["entry", "style", "onMeasure", "onOpen", "onDismiss"]))), 128)),
          f(o).pendingEdge && f(o).pendingAnchor ? (b(), ue(T6, {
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
          f(o).loading ? (b(), C("div", pV, [
            B(f(xt), {
              class: "wf-status-spinner",
              "stroke-width": "4",
              "aria-label": "Loading workflow canvas"
            })
          ])) : Y("", !0)
        ], 34),
        !f(o).panelOpen && (f(o).hasSelection || f(o).viewingRun) ? (b(), ue(f(we), {
          key: 1,
          class: "wf-panel-rail",
          text: "",
          rounded: "",
          severity: "secondary",
          title: "Show inspector",
          "aria-label": "Show inspector",
          onClick: f(o).openInspector
        }, {
          default: le(() => [
            B(f(re), {
              icon: "tabler:chevron-left",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["onClick"])) : Y("", !0),
        f(o).narrowEditor ? (b(), ue(f(nb), {
          key: 2,
          class: "wf-inspector-drawer",
          visible: f(o).inspectorVisible,
          position: "right",
          modal: !0,
          dismissable: !0,
          "close-on-escape": !0,
          "show-close-icon": !1,
          style: { width: "min(356px, calc(100vw - 44px))" },
          "aria-label": "Workflow inspector",
          "onUpdate:visible": u[28] || (u[28] = (d) => {
            d || f(o).closeInspector();
          })
        }, {
          default: le(() => [
            f(o).viewingRun ? (b(), ue(Lf, {
              key: 0,
              "workflow-id": f(i),
              run: f(o).viewingRun,
              node: f(o).selectedNode,
              "node-status": f(o).selectedRunStatus,
              "node-headers": f(o).viewingNodeHeaders,
              "pinned-output": f(o).selectedNodeHasPinnedOutput,
              "answer-route": f(o).selectedRunAnswerRoute,
              onClose: f(o).clearSelection,
              onExitRun: f(o).stopRun,
              onRerun: u[25] || (u[25] = (d) => f(o).rerunSameInput(f(o).viewingRun)),
              onTogglePin: f(o).togglePinOutput,
              onSelectNode: f(o).focusNode
            }, null, 8, ["workflow-id", "run", "node", "node-status", "node-headers", "pinned-output", "answer-route", "onClose", "onExitRun", "onTogglePin", "onSelectNode"])) : f(o).hasSelection ? (b(), ue(Ff, {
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
              onSelectNode: u[26] || (u[26] = (d) => f(o).select("node", d)),
              onSelectEdge: u[27] || (u[27] = (d) => f(o).select("edge", d))
            }, null, 8, ["workflow-id", "node", "edge", "note", "catalog", "edge-upstream-schema", "edge-downstream-schema", "edge-source-title", "edge-target-title", "node-upstream-schema", "combine-branch-conflict", "node-out-edges", "has-pinned-output", "pinned-output", "upstream-source-title", "upstream-pinned-output", "latest-run-input", "latest-run-output", "onUpdateNode", "onRemoveNode", "onUpdateEdge", "onRemoveEdge", "onUpdateNote", "onRemoveNote", "onClose", "onTogglePin"])) : Y("", !0)
          ]),
          _: 1
        }, 8, ["visible"])) : (b(), C(de, { key: 3 }, [
          f(o).panelOpen && f(o).viewingRun ? (b(), ue(Lf, {
            key: 0,
            "workflow-id": f(i),
            run: f(o).viewingRun,
            node: f(o).selectedNode,
            "node-status": f(o).selectedRunStatus,
            "node-headers": f(o).viewingNodeHeaders,
            "pinned-output": f(o).selectedNodeHasPinnedOutput,
            "answer-route": f(o).selectedRunAnswerRoute,
            onClose: f(o).clearSelection,
            onExitRun: f(o).stopRun,
            onRerun: u[29] || (u[29] = (d) => f(o).rerunSameInput(f(o).viewingRun)),
            onTogglePin: f(o).togglePinOutput,
            onSelectNode: f(o).focusNode
          }, null, 8, ["workflow-id", "run", "node", "node-status", "node-headers", "pinned-output", "answer-route", "onClose", "onExitRun", "onTogglePin", "onSelectNode"])) : f(o).panelOpen && f(o).hasSelection ? (b(), ue(Ff, {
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
            onSelectNode: u[30] || (u[30] = (d) => f(o).select("node", d)),
            onSelectEdge: u[31] || (u[31] = (d) => f(o).select("edge", d))
          }, null, 8, ["workflow-id", "node", "edge", "note", "catalog", "edge-upstream-schema", "edge-downstream-schema", "edge-source-title", "edge-target-title", "node-upstream-schema", "combine-branch-conflict", "node-out-edges", "has-pinned-output", "pinned-output", "upstream-source-title", "upstream-pinned-output", "latest-run-input", "latest-run-output", "onUpdateNode", "onRemoveNode", "onUpdateEdge", "onRemoveEdge", "onUpdateNote", "onRemoveNote", "onClose", "onTogglePin"])) : Y("", !0)
        ], 64))
      ])
    ], 34));
  }
}), vV = /* @__PURE__ */ Ce({
  __name: "WorkflowCanvas",
  props: {
    workflowId: {},
    workflowTitle: {},
    workflowFolder: {},
    runId: {}
  },
  emits: ["back", "open-workflow", "published"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = G(""), r = G(""), s = G(!1), a = W(() => (n.workflowTitle || "").trim() || o.value), l = W(() => (n.workflowFolder || "").trim() || r.value), c = new RI(), u = G(0), d = G(!0), p = G(""), h = vt(null), y = vt(null);
    let k = 0;
    function g(te = null) {
      k += 1;
      const fe = In.value?.getRootNode();
      h.value = fe?.activeElement instanceof HTMLElement ? fe.activeElement : null, y.value = te ?? In.value?.querySelector(
        'button[aria-label="More workflow actions"]'
      ) ?? null;
    }
    async function E() {
      const te = k, fe = h.value, pe = y.value ?? In.value?.querySelector(
        'button[aria-label="More workflow actions"]'
      ) ?? null;
      await Ue();
      const Ae = In.value?.getRootNode();
      await mp({
        root: Ae ?? null,
        target: fe,
        fallback: pe,
        isCurrent: () => te === k
      }) && (k += 1, h.value = null, y.value = null);
    }
    const x = vt([]), $ = vt([]), m = G(/* @__PURE__ */ new Map()), I = G(yf(n.workflowId));
    Ne(() => n.workflowId, (te) => {
      I.value = yf(te);
    });
    const w = W(() => new Set(Object.keys(I.value)));
    function P(te, fe) {
      const pe = { ...I.value };
      te in pe && fe === void 0 || te in pe && fe !== void 0 && JSON.stringify(pe[te]) === JSON.stringify(fe) ? delete pe[te] : pe[te] = fe, I.value = pe, sO(n.workflowId, pe), Kt();
    }
    const M = G(null), D = G(null), R = G(null), V = W(() => R.value ? `${R.value.nodeId}:${R.value.portId}` : null);
    function O() {
      R.value && (R.value = null);
    }
    function Z(te) {
      M.value !== te && (M.value = te);
    }
    function _(te) {
      D.value !== te && (D.value = te);
    }
    function N(te) {
      _(String(te.edge.id));
    }
    function S(te) {
      D.value === String(te.edge.id) && _(null);
    }
    const L = G(""), T = G({ x: null, y: null }), H = W(() => (u.value, c.doc.direction)), J = G([]), se = G([]), ce = G(!0), Q = W(() => {
      const te = /* @__PURE__ */ new Map();
      for (const fe of J.value) {
        const pe = String(fe.kind);
        fe.ref || pe === "start" || pe === "finish" || pe === "error" || te.has(pe) || te.set(pe, fe.title);
      }
      return [...te].map(([fe, pe]) => ({ kind: fe, title: pe }));
    }), oe = G(lp()), ne = G(""), ee = Yw(), K = pp();
    Ne(ne, (te) => {
      te && (ee.add({ severity: "success", summary: "Workflow updated", detail: te, life: 5e3 }), ne.value = "");
    });
    const F = G(null), ae = G([]), {
      panelOpen: ye,
      paletteOpen: Te,
      historyOpen: be,
      addTriggerOpen: xe,
      shareOpen: q,
      shareHost: U
    } = kT(), {
      selectedNodeId: A,
      selectedNoteId: z,
      selectedNode: X,
      selectedEdge: he,
      selectedNote: $e,
      hasSelection: Ie,
      select: ke,
      clearSelection: Oe,
      onNodeClick: De,
      onEdgeClick: Ve,
      onPaneClick: lt,
      updateNode: ft,
      updateEdge: go,
      updateNote: jn,
      removeNodeById: Sn,
      removeSelectedNode: cn,
      removeSelectedEdge: dn,
      removeEdge: fn,
      removeSelectedNote: mo,
      deleteSelection: ps
    } = bT({
      doc: () => c.doc,
      revision: u,
      readOnly: () => !!F.value,
      apply: (te) => Xn(te),
      openInspector: () => {
        ye.value = !0;
      },
      reportError: (te) => {
        p.value = te;
      },
      getMultiSelectedIds: () => bs.value.filter((te) => te.type !== "wfContainer").map((te) => String(te.id)),
      confirmNodeRemoval: (te, fe) => {
        K.require({
          group: "node-delete",
          header: "Delete step?",
          message: `Delete “${tt(te.title, te.ref)}” and its connections? You can undo this change.`,
          rejectLabel: "Cancel",
          acceptLabel: "Delete step",
          accept: fe
        });
      },
      confirmBatchNodeRemoval: (te, fe) => {
        K.require({
          group: "node-delete",
          header: `Delete ${te.length} steps?`,
          message: `Delete ${te.length} selected steps and their connections? You can undo this change.`,
          rejectLabel: "Cancel",
          acceptLabel: `Delete ${te.length} steps`,
          accept: fe
        });
      }
    });
    function hs(te) {
      O(), Zt(), De(te);
    }
    function _i(te) {
      O(), Zt(), Ve(te);
    }
    function $i() {
      O(), Zt(), lt();
    }
    function vs(te, fe, pe) {
      const Ae = `${te}:${fe}`;
      if (V.value === Ae) {
        O();
        return;
      }
      c.doc.nodes[te] && ke("node", te), R.value = { nodeId: te, portId: fe, rect: pe };
    }
    const gs = W(() => !!F.value);
    let Rt = () => {
    };
    sn(cu, {
      activePortKey: V,
      hoveredNodeId: M,
      hoveredEdgeId: D,
      readOnly: gs,
      onPortClick: vs,
      onNodeHover: Z,
      onEdgeHover: _,
      onEdgeInsert: (te, fe) => Rt(te, fe),
      onOpenAnswerRoute: (te) => {
        te && tp.navigate(te);
      }
    });
    const {
      publishBusy: Cn,
      publishedVersion: Nn,
      exportBusy: Ei,
      loadPublishedState: ms,
      exportDefinition: xi,
      definitionEditSeq: ys,
      doPublish: ge
    } = CT({
      engine: c,
      workflowId: n.workflowId,
      revision: u,
      error: p,
      notice: ne,
      historyOpen: be,
      publishIssues: m,
      rebuild: Kt,
      select: ke,
      published: (te) => i("published", { kind: "flow", id: n.workflowId, version: te })
    }), ie = { wfNode: ht(Rh), wfNote: ht(Jh), wfFrame: ht(Qh), wfContainer: ht(ev) }, ve = { "mapping-completeness": ht(tv) }, Ke = `wf-${n.workflowId}`, { fitView: Je, screenToFlowCoordinate: Tu, getViewport: ws, onNodesInitialized: mg, findNode: yg, getNodes: wg, getSelectedNodes: bs, addSelectedNodes: bg } = He(Ke), ks = G(0);
    function kg() {
      if (ks.value++, !R.value) return;
      const te = In.value, fe = R.value, pe = te?.querySelector(
        `[data-id="${CSS.escape(fe.nodeId)}"] [data-port-id="${CSS.escape(fe.portId)}"]`
      );
      if (!pe) return;
      const Ae = pe.getBoundingClientRect();
      Ae.width > 0 && Ae.height > 0 && (R.value = {
        ...fe,
        rect: { left: Ae.left, top: Ae.top, right: Ae.right, bottom: Ae.bottom, width: Ae.width, height: Ae.height }
      });
    }
    let Ou = !1;
    mg(() => {
      Ou || d.value || (Ou = !0, Ue(() => Je(Ii())));
    });
    const _g = _T({
      engine: c,
      revision: u,
      selectedNode: X,
      selectedEdge: he,
      runState: oe,
      viewingRun: F,
      error: p,
      loading: d,
      panelOpen: ye,
      select: ke
    }), {
      selectedEdgeUpstream: $g,
      selectedEdgeDownstream: Eg,
      selectedEdgeSourceTitle: xg,
      selectedEdgeTargetTitle: Sg,
      selectedNodeUpstream: Cg,
      selectedCombineConflict: Ng,
      selectedRunStatus: Ig,
      failedNode: Mg,
      failedNodeTitle: Tg,
      failedReason: Og,
      errorView: Ag,
      openFailedDetails: Rg,
      countLabel: Dg,
      canUndo: Pg,
      canRedo: Lg,
      isEmpty: Bg
    } = _g, Vg = W(() => {
      u.value;
      const te = X.value;
      if (!te) return [];
      const fe = zt(te);
      return Object.values(c.doc.edges).filter((pe) => pe.source_id === te.id).map((pe) => {
        const Ae = c.doc.nodes[pe.target_id], Qe = pe.source_port || "", Ze = Pt(Qe) ? "Failed" : fe.find((pt) => pt.id === Qe)?.label || (te.kind === "start" ? "Start" : "Result");
        return {
          edgeId: pe.id,
          portId: Qe,
          portLabel: Ze,
          targetId: pe.target_id,
          targetTitle: Ae ? tt(Ae.title, Ae.ref) : pe.target_id,
          tone: Or(pe.source_port, Ae?.kind)
        };
      });
    }), Fg = W(() => !!X.value && X.value.id in I.value), zg = W(() => X.value ? I.value[X.value.id] : void 0), Au = W(() => {
      u.value;
      const te = X.value;
      if (!te) return null;
      const fe = Object.values(c.doc.edges).filter((pe) => pe.target_id === te.id);
      return fe.length && c.doc.nodes[fe[0].source_id] || null;
    }), Hg = W(() => {
      const te = Au.value;
      return te ? tt(te.title, te.ref) : "";
    }), Ug = W(() => {
      const te = Au.value;
      return te && te.id in I.value ? I.value[te.id] : void 0;
    }), qg = W(() => {
      u.value, ks.value;
      const te = R.value;
      if (!te) return null;
      const fe = c.doc.nodes[te.nodeId];
      if (!fe) return null;
      const pe = wo.value?.getBoundingClientRect(), Ae = zt(fe), Qe = Pt(te.portId) ? "Failed" : Ae.find((Fe) => Fe.id === te.portId)?.label || (fe.kind === "start" ? "Start" : "Result"), Ze = uu(te.portId, fe.kind === "start" ? "start" : void 0), pt = Object.values(c.doc.edges).filter((Fe) => Fe.source_id === te.nodeId && (Fe.source_port || "") === te.portId).map((Fe) => {
        const hn = c.doc.nodes[Fe.target_id];
        return {
          edgeId: Fe.id,
          targetId: Fe.target_id,
          targetTitle: hn ? tt(hn.title, hn.ref) : Fe.target_id,
          mappingSummary: Fe.transform ? Fe.transform : Pt(te.portId) ? "code, message → error" : "Pass-through"
        };
      }), pn = new Set(pt.map((Fe) => Fe.targetId)), _o = Object.values(c.doc.nodes).filter((Fe) => Fe.id !== te.nodeId && Fe.kind !== "start" && !pn.has(Fe.id)).sort((Fe, hn) => {
        const Jy = Pt(te.portId) ? Fe.kind === "error" ? 0 : Fe.kind === "finish" ? 1 : 2 : Fe.kind === "finish" ? 0 : Fe.kind === "error" ? 2 : 1, Qy = Pt(te.portId) ? hn.kind === "error" ? 0 : hn.kind === "finish" ? 1 : 2 : hn.kind === "finish" ? 0 : hn.kind === "error" ? 2 : 1;
        return Jy - Qy;
      }).map((Fe) => ({
        nodeId: Fe.id,
        title: tt(Fe.title, Fe.ref),
        kind: Fe.kind,
        icon: Fe.icon || Uo(Fe.kind, Fe.ref).icon
      })), Ts = J.value.filter((Fe) => Fe.kind !== "start" && Fe.kind !== "finish" && Fe.kind !== "error"), Oi = 260, jy = 260, Gy = pe ? te.rect.right - pe.left + 20 : te.rect.right + 20, Yy = pe ? te.rect.top - pe.top - 42 : te.rect.top - 42, Xy = pe ? pe.width : window.innerWidth, Ky = pe ? pe.height : window.innerHeight;
      let Os = Gy, Ju = "left";
      Os + Oi > Xy - 14 && (Os = Math.max(12, (pe ? te.rect.left - pe.left : te.rect.left) - Oi - 20), Ju = "right");
      const Zy = Math.max(12, Math.min(Ky - jy - 14, Yy));
      return {
        nodeId: te.nodeId,
        portId: te.portId,
        portLabel: Qe,
        tone: Ze,
        connections: pt,
        routeTargets: _o,
        quickSteps: Ts,
        left: Os,
        top: Zy,
        caretSide: Ju
      };
    });
    function Wg(te) {
      O(), c.doc.nodes[te] && ke("node", te);
    }
    function jg(te) {
      O(), c.doc.edges[te] && ke("edge", te);
    }
    function Gg(te) {
      fn(te), Kt();
    }
    function Yg(te) {
      const fe = R.value;
      if (!fe) return;
      const pe = c.doc.nodes[fe.nodeId], Ae = pe ? zt(pe) : [], Qe = Ae.length > 1 || (Ae[0]?.id ?? "") !== "", Ze = fe.portId || (Qe ? Ae[0]?.id : H.value === "LR" ? "out-right" : "out-bottom");
      Mi({
        source: fe.nodeId,
        sourceHandle: Ze || null,
        target: te,
        targetHandle: null
      }), O();
    }
    function Xg(te, fe) {
      const pe = R.value;
      if (!pe) return;
      const Ae = rn(c.doc, H.value), Qe = Ae[pe.nodeId] || { x: 120, y: 120 };
      if (fe && c.doc.edges[fe]) {
        const Ze = c.doc.edges[fe], pt = Ae[Ze.target_id] || { x: Qe.x, y: Qe.y + 160 }, pn = { x: Math.round((Qe.x + pt.x) / 2), y: Math.round((Qe.y + pt.y) / 2) };
        Ni(te, pn, { edge: fe });
      } else {
        const Ze = { x: Qe.x + (Pt(pe.portId) ? 280 : 0), y: Qe.y + 140 }, pt = Ni(te, Ze), pn = c.doc.nodes[pe.nodeId], _o = pn ? zt(pn) : [], Ts = _o.length > 1 || (_o[0]?.id ?? "") !== "", Oi = pe.portId || (Ts ? _o[0]?.id : H.value === "LR" ? "out-right" : "out-bottom");
        Mi({
          source: pe.nodeId,
          sourceHandle: Oi || null,
          target: pt,
          targetHandle: null
        });
      }
      O();
    }
    function Kt(te = !1) {
      Lw(c.doc.nodes, J.value);
      const fe = oe.value.active || !!F.value, pe = Cv(
        c.doc,
        fe ? oe.value : void 0,
        H.value,
        m.value,
        !!F.value,
        {
          pinnedOutputIds: w.value
        }
      );
      bm(new Set(pe.flowEdges.map((Ae) => String(Ae.id)))), km(pe.flowEdges), x.value = pe.flowNodes, $.value = pe.flowEdges, u.value++, te && Ue(() => requestAnimationFrame(() => requestAnimationFrame(() => {
        try {
          Je(Ii());
        } catch {
        }
      })));
    }
    let yo = null, _s = !1, $s = !1, Gn = null, Si = "";
    const Ci = G(!1);
    async function Kg() {
      try {
        if (!Gn) {
          const fe = await np("/api/v1/user/me"), pe = hr(fe.user), Ae = String(pe.id || pe.email || "");
          if (!Ae) throw new Error("Unable to identify the Workflow editor session.");
          Si = `${Ae}:${n.workflowId}`, await VI(Si), Gn = new BI(Ae, n.workflowId, localStorage);
        }
        const te = await ap(n.workflowId);
        if (c.reset(te), !Ci.value) {
          const fe = Gn.read(c.doc);
          Gn.write(fe), Ci.value = !0, FI(Si, Yn);
          for (const pe of fe) Yn(pe);
        }
        m.value = /* @__PURE__ */ new Map(), p.value = "", Kt($s), $s = !1;
      } catch (te) {
        p.value = We(te, "Couldn’t load this Workflow.");
      }
    }
    function Es(te = !1) {
      return $s ||= te, yo ? (_s = !0, yo) : (yo = (async () => {
        d.value = !0;
        do
          _s = !1, await Kg();
        while (_s);
        d.value = !1, yo = null;
      })(), yo);
    }
    async function Zg() {
      try {
        const fe = (await Bl()).find((pe) => pe.id === n.workflowId);
        if (!fe) return;
        fe.title && (o.value = fe.title), (fe.breadcrumb || fe.parent_name) && (r.value = fe.breadcrumb || fe.parent_name || ""), s.value = fe.has_draft_changes === !0;
      } catch {
      }
    }
    je(() => {
      Zg();
    });
    const Yn = DI({
      checkpoint: (te) => {
        if (!Gn) throw new Error("Workflow edits are not ready to save.");
        Gn.write(te);
      },
      engine: c,
      request: async (te) => {
        const fe = await sp(n.workflowId, te);
        return p.value = "", fe;
      },
      rebuild: Kt,
      recover: async (te) => {
        const fe = We(te, "Couldn’t save the change.");
        await Es(), p.value = fe;
      }
    });
    zI(Yn, () => Si);
    async function Ru(te) {
      await Yn.flush() && te();
    }
    async function Xn(te, fe = !1) {
      if (F.value)
        return p.value = "Exit run view to edit this Workflow.", !1;
      if (!te.length) return !1;
      if (!Ci.value)
        return p.value = "Wait for Workflow edits to finish loading.", !1;
      try {
        return await Yn(te, fe) && !p.value;
      } catch (pe) {
        return p.value = We(pe, "Couldn’t preserve the pending change."), !1;
      }
    }
    async function Du(te) {
      if (!F.value && !(te === "undo" && !c.doc.canUndo) && !(te === "redo" && !c.doc.canRedo))
        try {
          if (!await Yn.flush()) return;
          c.applyResponse(await (te === "undo" ? Bw : Vw)(n.workflowId)), Kt(), await Es();
        } catch (fe) {
          p.value = We(fe, te === "undo" ? "Nothing to undo." : "Nothing to redo.");
        }
    }
    let Pu = async () => !1;
    const { canvasEl: wo, placeItem: Ni, placeNote: Lu, placeFrame: Bu, onDrop: Jg, onDragOver: Qg } = lT({
      engine: c,
      layoutDir: H,
      apply: Xn,
      select: ke,
      catalog: J,
      getViewport: ws,
      screenToFlowCoordinate: Tu
    }), { onNodeDragStop: em, runAutoLayout: tm, toggleDir: nm, fit: Vu } = AT({
      engine: c,
      layoutDir: H,
      viewingRun: F,
      canvasEl: wo,
      apply: Xn,
      prepareCanvasAction: () => Pu(),
      fitView: Je,
      canvasFitOptions: Ii
    });
    let bo = null;
    function om(te) {
      O(), Zt();
      const fe = te.nodes?.length ? te.nodes : te.node ? [te.node] : [], pe = new Set(fe.map((Ae) => String(Ae.id)));
      bo = ff(c.doc, H.value, pe);
    }
    function im(te) {
      const fe = te.node;
      if (!fe) return;
      O();
      const pe = String(fe.id), Ae = c.doc.nodes[pe], Qe = Ae ? tt(Ae.title, Ae.ref) : pe, Ze = Math.round(fe.position.x), pt = Math.round(fe.position.y);
      L.value = `Dragging “${Qe}” · x: ${Ze}, y: ${pt}`, bo || (bo = ff(c.doc, H.value, /* @__PURE__ */ new Set([pe])));
      const pn = Ae ? Gt(Ae) : { width: 268, height: 96 };
      T.value = vT(pe, fe.position, pn, ws(), bo);
    }
    function rm(te) {
      bo = null, L.value = "", T.value = { x: null, y: null }, em(te);
    }
    function Ii(te = 250) {
      const fe = wo.value?.getBoundingClientRect().width || 0, pe = typeof document > "u" ? 1 : Number.parseFloat(getComputedStyle(document.documentElement).zoom || "1") || 1;
      return Rv(te, fe > 0 && fe <= 640 ? 0.04 : 0.14, pe);
    }
    const {
      connectStatus: sm,
      connectMessage: am,
      connectXY: lm,
      connectLineStyle: um,
      isValidConnection: cm,
      onConnect: Mi,
      onEdgeUpdate: dm,
      onConnectEnd: fm,
      onCanvasMouseMove: pm,
      pendingEdge: Fu,
      autoMapped: hm,
      intentRev: vm,
      dismissPending: zu,
      acceptPending: gm,
      openPendingMapper: mm,
      dismissAutoMapped: ym,
      openAutoMapped: wm,
      clearIntentOverlays: xs,
      pruneIntent: bm,
      decorateEdges: km
    } = tT({
      engine: c,
      apply: Xn,
      select: ke,
      layoutDir: H,
      viewingRun: F
    }), {
      connectionsOpen: _m,
      connectionSources: $m,
      connectionTargets: Em,
      connectionEdges: xm,
      connectionTargetHandle: Sm,
      openConnections: Cm,
      closeConnections: Nm,
      createConnection: Im
    } = DT({
      engine: c,
      revision: u,
      layoutDir: H,
      clearIntentOverlays: xs,
      rememberOverlayInvoker: g,
      restoreOverlayFocusFallback: E,
      onConnect: Mi
    }), {
      pendingOverlaySize: Mm,
      pendingAnchor: Tm,
      autoMapAnchored: Om,
      connectHintPosition: Am,
      measurePending: Rm,
      measureAuto: Dm
    } = WT({
      engine: c,
      flowNodes: x,
      canvasEl: wo,
      findNode: yg,
      getViewport: ws,
      revision: u,
      viewportRevision: ks,
      intentRevision: vm,
      pendingEdge: Fu,
      autoMapped: hm,
      connectXY: lm,
      rebuild: Kt
    }), {
      latestRun: ko,
      runsOpen: Ss,
      runRows: Pm,
      runsLoading: Lm,
      runsError: Bm,
      simOpen: Cs,
      simBusy: Vm,
      simInput: Fm,
      simInputKey: zm,
      simError: Hm,
      simInputValid: Um,
      startInputSchema: qm,
      startHasFields: Wm,
      canRunSimulate: jm,
      stopRun: Gm,
      seedLatestRun: Ym,
      toggleRuns: Xm,
      viewRun: Hu,
      openSim: Km,
      closeSim: Zm,
      rerunSameInput: Jm,
      onSimInput: Qm,
      onSimValid: ey,
      runSimulate: ty
    } = hT({
      engine: c,
      workflowId: n.workflowId,
      rev: u,
      runState: oe,
      viewingRun: F,
      viewingNodeHeaders: ae,
      rebuild: Kt,
      clearSelection: Oe,
      error: p,
      panelOpen: ye,
      historyOpen: be
    });
    je(() => {
      Ym();
    });
    const Kn = G({}), Ti = /* @__PURE__ */ new Map();
    Ne(() => [n.workflowId, ko.value?.run_id], () => {
      Kn.value = {}, Ti.clear();
    }), Ne(() => [X.value?.id, ko.value?.run_id, !!F.value], async ([te, fe, pe]) => {
      if (!te || !fe || pe) return;
      const Ae = `${fe}:${te}`;
      if (Ae in Kn.value) return;
      const Qe = (Ti.get(Ae) || 0) + 1;
      Ti.set(Ae, Qe);
      try {
        const Ze = await ql(n.workflowId, fe, te);
        if (Ti.get(Ae) !== Qe || ko.value?.run_id !== fe) return;
        const pt = up(Ze);
        Kn.value = {
          ...Kn.value,
          [Ae]: { input: pt.input ?? void 0, output: pt.output ?? void 0 }
        };
      } catch {
      }
    }, { immediate: !0 });
    const ny = W(() => {
      const te = X.value, fe = ko.value?.run_id;
      if (!(!te || !fe))
        return Kn.value[`${fe}:${te.id}`]?.input;
    }), oy = W(() => {
      const te = X.value, fe = ko.value;
      if (!te || !fe) return;
      const pe = Kn.value[`${fe.run_id}:${te.id}`]?.output;
      return pe !== void 0 ? pe : te.kind === "finish" ? fe.output : void 0;
    }), iy = W(() => X.value ? oe.value.answerRoute?.[X.value.id] : void 0);
    function ry(te) {
      c.doc.nodes[te] && (ke("node", te), Ue(() => {
        try {
          Je({ nodes: [te], padding: 0.4, duration: 220, maxZoom: 1.2 });
        } catch {
        }
      }));
    }
    const Ns = G(null);
    let Is = 0;
    function Uu(te) {
      if (te)
        return c.doc.nodes[te] ? { nodeIds: [te], noteIds: [] } : c.doc.notes[te] ? { nodeIds: [], noteIds: [te] } : { nodeIds: [], noteIds: [] };
      const fe = bs.value.filter((Ze) => Ze.type !== "wfContainer").map((Ze) => String(Ze.id)), pe = fe.length ? fe : [A.value, z.value].filter((Ze) => !!Ze), Ae = pe.filter((Ze) => Ze in c.doc.nodes), Qe = pe.filter((Ze) => Ze in c.doc.notes);
      return { nodeIds: Ae, noteIds: Qe };
    }
    function qu(te) {
      if (F.value) return;
      const { nodeIds: fe, noteIds: pe } = Uu(te), Ae = Tv(c.doc, H.value, fe, pe);
      Ae && (Ns.value = Ae, Is = 0);
    }
    async function sy() {
      F.value || !Ns.value || (Is += 1, await pf(Ov(Ns.value, Is), Xn, ke, () => !!p.value));
    }
    async function Wu(te) {
      if (F.value) return;
      const { nodeIds: fe, noteIds: pe } = Uu(te), Ae = yT(c.doc, H.value, fe, pe);
      Ae && await pf(Ae, Xn, ke, () => !!p.value);
    }
    function ay() {
      const te = wg.value.filter((fe) => fe.selectable !== !1);
      te.length && bg(te);
    }
    const {
      openShare: ly,
      toggleHistory: uy,
      closeHistory: cy,
      openAddTrigger: dy,
      closeAddTrigger: fy,
      openSim: ju,
      closeRunDialog: py,
      toggleRuns: hy,
      closeRuns: vy
    } = OT({
      workflowId: n.workflowId,
      shareOpen: q,
      shareHost: U,
      historyOpen: be,
      addTriggerOpen: xe,
      runsOpen: Ss,
      simOpen: Cs,
      publishedVersion: Nn,
      error: p,
      clearIntentOverlays: xs,
      rememberOverlayInvoker: g,
      restoreOverlayFocusFallback: E,
      openRunDialog: Km,
      closeSim: Zm,
      toggleRunsPanel: Xm
    }), Ms = G(!1);
    function gy(te = null) {
      !Nn.value || F.value || (xs(), g(te), Ms.value = !0, be.value = !1, Ss.value = !1, Cs.value = !1, xe.value = !1);
    }
    function my() {
      Ms.value = !1, E();
    }
    let Gu = () => !1;
    const { rootEl: In, spacePanning: yy, onKeyDown: wy, focusPaletteSearch: by } = pT({
      deleteSelection: ps,
      runHistory: Du,
      paletteOpen: Te,
      hasSelection: Ie,
      clearSelection: Oe,
      dismissOpenMenu: () => Gu(),
      copySelection: () => qu(),
      pasteSelection: () => {
        sy();
      },
      duplicateSelection: () => {
        Wu();
      },
      selectAll: ay,
      runWorkflow: () => {
        F.value || ju();
      },
      fit: () => Vu(),
      zoomSelection: () => {
        const te = bs.value.map((fe) => fe.id);
        te.length && Je({ nodes: te, padding: 0.4, duration: 200, maxZoom: 1.2 });
      }
    }), {
      paneMenu: Yu,
      nodeMenu: Mn,
      onPaneContextMenu: ky,
      onNodeContextMenu: _y,
      closePaneMenu: Xu,
      closeNodeMenu: Zt,
      onMenuKeyDown: $y,
      menuAddStep: Ey,
      menuAddNote: xy,
      menuAddFrame: Sy,
      dropPicker: Cy,
      openEdgeInsertPicker: Ny,
      onConnectStart: Iy,
      onConnect: My,
      onConnectEnd: Ty,
      closeDropPicker: Oy,
      dropPickerPick: Ay
    } = FT({
      viewingRun: F,
      catalog: J,
      paletteOpen: Te,
      screenToFlowCoordinate: Tu,
      placeItem: Ni,
      placeNote: Lu,
      placeFrame: Bu,
      focusPaletteSearch: by,
      onConnect: Mi,
      settleConnectHint: fm,
      onSelectNode: (te) => {
        c.doc.nodes[te] && ke("node", te);
      }
    });
    Gu = () => Mn.value ? (Zt(), !0) : Yu.value ? (Xu(), !0) : !1, Rt = Ny;
    const Ry = W(() => (u.value, Mn.value && c.doc.nodes[Mn.value.nodeId] || null)), Dy = W(() => {
      const te = Ry.value;
      return !te || pi(te.kind) || te.pinned === !0 || !!te.boundary;
    });
    function Py() {
      const te = Mn.value?.nodeId;
      Zt(), te && qu(te);
    }
    function Ly() {
      const te = Mn.value?.nodeId;
      Zt(), te && Wu(te);
    }
    function By() {
      const te = Mn.value?.nodeId;
      Zt(), te && Sn(te);
    }
    const Ku = wT({
      rootEl: In,
      panelOpen: ye,
      paletteOpen: Te,
      hasSelection: Ie,
      viewingRun: F,
      reframe: () => {
        try {
          Je(Ii(180));
        } catch {
        }
      }
    }), { narrow: Vy, inspectorVisible: Fy, togglePalette: zy, openInspector: Hy, closeInspector: Uy } = Ku;
    Pu = Ku.prepareCanvasAction;
    function qy(te) {
      const fe = J.value.find((pe) => !pe.ref && String(pe.kind) === te);
      zu(), Te.value = !0, ne.value = fe ? `Suggested step: ${fe.title}. Choose it from the palette.` : "Choose the suggested step from the palette.";
    }
    let Zu = "";
    Ne(d, async (te) => {
      const fe = n.runId || "";
      if (!(te || !fe || fe === Zu || p.value)) {
        Zu = fe;
        try {
          const { run: pe } = await Qi(n.workflowId, fe);
          Hu(pe);
        } catch (pe) {
          p.value = We(pe, "Couldn’t load this run.");
        }
      }
    }), iO({
      workflowId: n.workflowId,
      engine: c,
      catalog: J,
      catalogErrors: se,
      catalogLoading: ce,
      load: Es,
      loadPublishedState: ms,
      rebuild: Kt
    });
    const Wy = ep({
      rootEl: In,
      canvasEl: wo,
      shareHost: U,
      workflowTitle: a,
      workflowFolder: l,
      hasDraftChanges: s,
      runState: oe,
      viewingRun: F,
      onKeyDown: wy,
      paletteOpen: Te,
      countLabel: Dg,
      canUndo: Pg,
      canRedo: Lg,
      layoutDir: H,
      runsOpen: Ss,
      simBusy: Vm,
      publishedVersion: Nn,
      exportBusy: Ei,
      historyOpen: be,
      publishBusy: Cn,
      publishedRunOpen: Ms,
      openPublishedRun: gy,
      closePublishedRun: my,
      togglePalette: zy,
      runHistory: Du,
      fit: Vu,
      runAutoLayout: tm,
      toggleDir: nm,
      openConnections: Cm,
      toggleRuns: hy,
      openAddTrigger: dy,
      openShare: ly,
      openSim: ju,
      exportDefinition: xi,
      toggleHistory: uy,
      doPublish: ge,
      connectionsOpen: _m,
      connectionSources: $m,
      connectionTargets: Em,
      connectionEdges: xm,
      connectionTargetHandle: Sm,
      removeEdge: fn,
      closeConnections: Nm,
      createConnection: Im,
      runRows: Pm,
      runsLoading: Lm,
      runsError: Bm,
      viewRun: Hu,
      closeRuns: vy,
      simOpen: Cs,
      startInputSchema: qm,
      simInput: Fm,
      simInputKey: zm,
      startHasFields: Wm,
      simInputValid: Um,
      simError: Hm,
      canRunSimulate: jm,
      closeRunDialog: py,
      runSimulate: ty,
      onSimInput: Qm,
      onSimValid: ey,
      definitionEditSeq: ys,
      closeHistory: cy,
      addTriggerOpen: xe,
      closeAddTrigger: fy,
      shareOpen: q,
      dropPicker: Cy,
      catalog: J,
      dropPickerPick: Ay,
      closeDropPicker: Oy,
      paneMenu: Yu,
      closePaneMenu: Xu,
      onMenuKeyDown: $y,
      menuAddStep: Ey,
      menuAddNote: xy,
      menuAddFrame: Sy,
      nodeMenu: Mn,
      nodeMenuLocked: Dy,
      closeNodeMenu: Zt,
      nodeMenuCopy: Py,
      nodeMenuDuplicate: Ly,
      nodeMenuDelete: By,
      stopRun: Gm,
      spacePanning: yy,
      error: p,
      errorView: Ag,
      catalogLoading: ce,
      catalogErrors: se,
      placeItem: Ni,
      placeNote: Lu,
      placeFrame: Bu,
      onDrop: Jg,
      onDragOver: Qg,
      onCanvasMouseMove: pm,
      flowId: Ke,
      flowNodes: x,
      flowEdges: $,
      nodeTypes: ie,
      edgeTypes: ve,
      connectLineStyle: um,
      isValidConnection: cm,
      onNodeClick: hs,
      onEdgeClick: _i,
      onPaneClick: $i,
      onPaneContextMenu: ky,
      onNodeContextMenu: _y,
      onConnectStart: Iy,
      onConnect: My,
      onEdgeUpdate: dm,
      onConnectEnd: Ty,
      onNodeDragStart: om,
      onNodeDrag: im,
      onNodeDragStop: rm,
      onEdgeMouseEnter: N,
      onEdgeMouseLeave: S,
      onViewportMove: kg,
      isEmpty: Bg,
      failedNode: Mg,
      failedNodeTitle: Tg,
      failedReason: Og,
      openFailedDetails: Rg,
      connectStatus: sm,
      connectHintPosition: Am,
      connectMessage: am,
      autoMapAnchored: Om,
      measureAuto: Dm,
      openAutoMapped: wm,
      dismissAutoMapped: ym,
      pendingEdge: Fu,
      pendingAnchor: Tm,
      availableSteps: Q,
      pendingOverlaySize: Mm,
      measurePending: Rm,
      acceptPending: gm,
      showSuggestedNode: qy,
      openPendingMapper: mm,
      dismissPending: zu,
      loading: d,
      documentReady: Ci,
      panelOpen: ye,
      hasSelection: Ie,
      openInspector: Hy,
      narrowEditor: Vy,
      inspectorVisible: Fy,
      closeInspector: Uy,
      selectedNode: X,
      selectedRunStatus: Ig,
      selectedRunAnswerRoute: iy,
      viewingNodeHeaders: ae,
      clearSelection: Oe,
      rerunSameInput: Jm,
      focusNode: ry,
      selectedEdge: he,
      selectedNote: $e,
      selectedEdgeUpstream: $g,
      selectedEdgeDownstream: Eg,
      selectedEdgeSourceTitle: xg,
      selectedEdgeTargetTitle: Sg,
      selectedNodeUpstream: Cg,
      selectedCombineConflict: Ng,
      updateNode: ft,
      removeSelectedNode: cn,
      updateEdge: go,
      removeSelectedEdge: dn,
      updateNote: jn,
      removeSelectedNote: mo,
      selectedNodeOutEdges: Vg,
      selectedNodeHasPinnedOutput: Fg,
      selectedNodePinnedOutput: zg,
      selectedNodeUpstreamTitle: Hg,
      selectedNodeUpstreamPinnedOutput: Ug,
      selectedNodeLatestInput: ny,
      selectedNodeLatestOutput: oy,
      togglePinOutput: P,
      select: ke,
      portPopoverModel: qg,
      closePortPopover: O,
      portJumpToNode: Wg,
      portEditEdge: jg,
      portDisconnectEdge: Gg,
      portConnectExisting: Yg,
      portInsertStep: Xg,
      dragHudText: L,
      dragGuideScreen: T
    });
    return (te, fe) => (b(), ue(hV, {
      "workflow-id": n.workflowId,
      model: f(Wy),
      onBack: fe[0] || (fe[0] = (pe) => Ru(() => i("back"))),
      onOpenWorkflow: fe[1] || (fe[1] = (pe) => Ru(() => i("open-workflow", pe)))
    }, null, 8, ["workflow-id", "model"]));
  }
}), gV = { class: "wfp" }, mV = {
  key: 0,
  class: "wfp-state"
}, yV = {
  key: 1,
  class: "wfp-state wfp-error",
  role: "alert"
}, wV = /* @__PURE__ */ Ce({
  __name: "WorkflowPreview",
  props: {
    workflowId: {}
  },
  setup(e) {
    const t = e, n = { wfNode: ht(Rh), wfNote: ht(Jh), wfFrame: ht(Qh), wfContainer: ht(ev) }, i = { "mapping-completeness": ht(tv) }, o = `wf-preview-${t.workflowId}`, { fitView: r, onNodesInitialized: s } = He(o);
    s(() => {
      r(Rv(0));
    });
    const a = vt([]), l = vt([]), c = G(!0), u = G("");
    async function d() {
      c.value = !0, u.value = "";
      try {
        const p = uv(await ap(t.workflowId)), h = Cv(p);
        a.value = h.flowNodes, l.value = h.flowEdges;
      } catch (p) {
        u.value = p instanceof Error ? p.message : "The workflow could not load.";
      } finally {
        c.value = !1;
      }
    }
    return Ne(() => t.workflowId, d, { immediate: !0 }), (p, h) => (b(), C("div", gV, [
      c.value ? (b(), C("div", mV, [
        B(f(re), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        h[0] || (h[0] = me(" Loading workflow…", -1))
      ])) : u.value ? (b(), C("div", yV, j(u.value), 1)) : (b(), ue(f(Ih), {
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
          B(f(Vv), {
            "pattern-color": "var(--wf-dot)",
            gap: 20,
            size: 1.2
          })
        ]),
        _: 1
      }, 8, ["nodes", "edges"]))
    ]));
  }
}), bV = /* @__PURE__ */ Ce({
  __name: "WorkflowBuilder",
  setup(e) {
    const t = Gf(), n = ew(), i = G(null), o = G("");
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
    function p() {
      a.value && n("navigate", { route: a.value });
    }
    const h = G(null), y = W(() => t.value?.mode === "preview");
    return (k, g) => (b(), C("div", {
      ref_key: "rootEl",
      ref: h,
      class: "wf"
    }, [
      y.value && l.value ? (b(), ue(wV, {
        key: 0,
        "workflow-id": l.value
      }, null, 8, ["workflow-id"])) : l.value ? (b(), ue(vV, {
        key: 1,
        "workflow-id": l.value,
        "workflow-title": o.value,
        "run-id": c.value,
        onBack: d,
        onOpenWorkflow: u,
        onPublished: p
      }, null, 8, ["workflow-id", "workflow-title", "run-id"])) : (b(), ue(Ck, {
        key: 2,
        onOpen: g[0] || (g[0] = (E, x) => u(E, x))
      }))
    ], 512));
  }
}), kV = {
  install(e) {
    e.use(nw), e.use(ow);
  }
}, aF = {
  rootComponent: bV,
  plugins: [tw, kV]
};
export {
  aF as mountConfig
};
