import { u as zf, b as Hf, a as Xy, P as Ky } from "./wc-runtime-BGqR6wyP.js";
import Zy from "primevue/confirmationservice";
import Jy from "primevue/toastservice";
import { watch as Ne, onBeforeUnmount as rt, defineComponent as Ce, ref as G, nextTick as Ue, openBlock as w, createElementBlock as N, normalizeStyle as Ge, renderSlot as Ye, createCommentVNode as Y, computed as W, onMounted as je, onUpdated as Qy, createElementVNode as v, createVNode as B, unref as f, normalizeClass as _e, toDisplayString as j, withCtx as ae, withModifiers as Re, Fragment as ce, renderList as Me, createTextVNode as me, withKeys as nt, createBlock as ue, withDirectives as Bt, createPropsRestProxy as ew, toRef as Pe, getCurrentScope as Uf, inject as Tt, effectScope as qf, provide as rn, getCurrentInstance as Un, useAttrs as Al, mergeProps as Fo, Teleport as tw, useSlots as Wf, onUnmounted as nw, reactive as Rl, onScopeDispose as Zi, resolveDynamicComponent as bn, onBeforeMount as ow, shallowRef as vt, isMemoSame as iw, toValue as Le, isRef as Dl, toRefs as rw, customRef as sw, resolveComponent as jf, h as qe, markRaw as ht, readonly as aw, watchEffect as Gf, normalizeProps as lw, vShow as No, vModelText as dr, proxyRefs as Yf, createStaticVNode as uw } from "vue";
import { on as fr, api as fo, loadByTagName as Wr, host as Xf } from "@wippy-fe/proxy";
import { v as cw, l as dw } from "./cutTitle-6veEhyuz.js";
import ct from "primevue/inputtext";
import we from "primevue/button";
import Xe from "primevue/message";
import Ku from "primevue/skeleton";
import Ht from "primevue/dialog";
import { Icon as re } from "@iconify/vue";
import { p as fw, a as pr, s as pw, g as Kf, h as We, i as zo, b as Zf, c as Pt, F as Ut, o as jr, d as Jf, k as Ho, e as fi, f as Qf, K as dt, r as hw, C as vw, j as Os, l as gw, m as Zu, n as mw, B as yw } from "./node-policy-DPNYAcJ6.js";
import { n as Bn, s as Pl, a as ww, u as bw, c as kw, d as _w, l as Ll, b as $w, e as Ju, f as ep, g as Ew, h as Qu, i as ec, t as xw, j as Bl, k as Gr, m as Vl, o as Sw, p as tc, _ as Cw, q as Nw, r as Iw, v as Mw, w as Tw, x as Ow, y as Aw, z as Rw, A as tp } from "./WorkflowSearchList.vue_vue_type_script_setup_true_lang-B7rBlzlL.js";
import { r as jt, a as hr, b as io, c as Fl, f as zl, i as Dw, s as Pw, d as Lw, e as As, g as np, p as nc, n as Bw, h as Do, j as Uo, k as vr, l as op, m as Vw, o as Fw, q as ip, t as zw, u as oc } from "./http-error-RTtxMlmS.js";
import rp from "primevue/iconfield";
import sp from "primevue/inputicon";
import Ft from "primevue/select";
import gr from "primevue/selectbutton";
import xt from "primevue/progressspinner";
import $t from "primevue/tag";
import Hw from "primevue/fileupload";
import Hl from "primevue/textarea";
import { useConfirm as ap } from "primevue/useconfirm";
import { useToast as Uw } from "primevue/usetoast";
import { g as Ji, s as qw, l as Ka, a as Ww, _ as _o, b as Ul, e as jw, c as ic } from "./RunPayload.vue_vue_type_script_setup_true_lang-D3bAYnMW.js";
import { p as Gw, P as Yw, l as lp, g as up, a as Xw, r as Kw } from "./versions-CVLFf3ig.js";
import cp from "primevue/confirmdialog";
import Zw from "primevue/drawer";
import Jw from "primevue/toast";
import rc from "primevue/tab";
import Qw from "primevue/tablist";
import eb from "primevue/tabs";
import { _ as Qi } from "./WcMount.vue_vue_type_script_setup_true_lang-CNWT59Oh.js";
import { e as tb } from "./errMsg-CxKGcp1F.js";
import { _ as ql, h as Zn, A as sc } from "./SchemaEditor.vue_vue_type_script_setup_true_lang-2jO9Rnx0.js";
import qo from "primevue/inputnumber";
import nb from "primevue/panel";
import ob from "primevue/buttongroup";
function $o(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function ib(e, t) {
  return e;
}
function rb(e, t, n) {
  const i = $o(e) ? e : {}, o = [
    i,
    $o(i.data) ? i.data : null,
    $o(i.payload) ? i.payload : null,
    $o(i.detail) ? i.detail : null
  ].filter(Boolean);
  for (const r of o) {
    if (r.event !== "component.meta.changed" && r.event !== "component.deleting" && r.event !== "component.deleted") continue;
    const s = String(r.component_id || ""), a = String(i.topic || r.topic || "");
    if (!s && (!a.startsWith("component.") || a === "component.")) continue;
    const l = s || t || a.slice(10);
    return r.event === "component.deleting" && typeof r.deletion_job_id == "string" && r.deletion_job_id ? { event: r.event, component_id: l, deletion_job_id: r.deletion_job_id } : r.event !== "component.meta.changed" ? { event: r.event, component_id: l } : {
      event: "component.meta.changed",
      component_id: l,
      meta: ib($o(r.meta) ? r.meta : {}),
      deleted: Array.isArray(r.deleted) ? r.deleted.map(String) : []
    };
  }
  return null;
}
function sb(e, t) {
  const n = rb(e, t);
  return n && n.event !== "component.meta.changed" ? n : null;
}
function ab(e, t, n, i) {
  const o = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Map();
  function s(c, u) {
    const d = e.value.find((x) => t(x) === c), p = r.get(c), h = u?.job_id || p?.state.deletion_job_id || d?.deletion_job_id, y = p ? p.state.deletion_job_id : d?.deleting_at ? d.deletion_job_id : void 0;
    if ((p || d?.deleting_at) && h === y || h && p?.superseded.has(h)) return;
    const b = {
      deleting_at: p?.state.deleting_at || d?.deleting_at || (/* @__PURE__ */ new Date()).toISOString(),
      deletion_job_id: h
    }, m = new Set(p?.superseded);
    for (const x of [p?.state.deletion_job_id, d?.deletion_job_id])
      x && x !== h && m.add(x);
    r.set(c, { state: b, superseded: m }), d && (Object.assign(d, b), d.deletion_job = void 0);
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
        const b = p.deletion_job_id;
        p.deleting_at && b && b !== h.state.deletion_job_id && !h.superseded.has(b) && (h.state.deletion_job_id && h.superseded.add(h.state.deletion_job_id), h.state.deletion_job_id = b), b !== h.state.deletion_job_id && (p.deletion_job = void 0), Object.assign(p, h.state);
      }
      const y = u.find((b) => t(b) === t(p));
      p.deletion_job === void 0 && y?.deletion_job_id === p.deletion_job_id && (p.deletion_job = y?.deletion_job);
    }
  }, { immediate: !0 }), l = fr("@message", (c) => {
    const u = sb(c);
    if (!u) return;
    const d = e.value.find((p) => t(p) === u.component_id);
    u.event === "component.deleted" ? (d && !o.has(u.component_id) && i?.(u.component_id), o.add(u.component_id), r.delete(u.component_id), e.value = e.value.filter((p) => t(p) !== u.component_id)) : d && s(u.component_id, { job_id: u.deletion_job_id });
  });
  return rt(() => {
    a(), typeof l == "function" && l();
  }), { acceptDeletion: s };
}
async function Wl(e, t) {
  const n = Bn(t), i = await fw(`/api/v1/workflows/${encodeURIComponent(e)}/labels`, { labels: n }), o = pr(i.state), r = Array.isArray(o.labels) ? o.labels : Array.isArray(i.labels) ? i.labels : n;
  return Bn(r);
}
function ac(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function lb(e) {
  const t = ac(e), n = ac(t.document);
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
  const t = await Kf(`/api/v1/workflows/${encodeURIComponent(e)}/export`);
  return lb(t.flow);
}
async function ub(e) {
  let t;
  try {
    t = (await fo.post("/api/v1/workflows/import", { flow: e, bindings: {} })).data;
  } catch (r) {
    const s = pw(r);
    throw s ? new Error(s) : r;
  }
  const n = pr(t);
  if (n.success === !1) throw new Error(String(n.error || "import failed"));
  const i = pr(n.flow), o = String(i.flow_id || "");
  if (!o) throw new Error("the server did not return a flow id");
  return { flowId: o, title: String(i.title || "Imported Workflow") };
}
function Oi(e) {
  return e instanceof HTMLElement && e.isConnected && e.getClientRects().length > 0 && !e.closest(
    '[hidden], [inert], [aria-hidden="true"], [role="dialog"], [role="menu"], [role="menuitem"]'
  );
}
async function dp({
  root: e,
  target: t,
  fallback: n,
  isCurrent: i,
  delayMs: o = 500
}) {
  return await new Promise((r) => window.setTimeout(r, o)), i() ? (Oi(e?.activeElement ?? null) || (t && Oi(t) && t.focus(), !Oi(e?.activeElement ?? null) && n && Oi(n) && n.focus()), !0) : !1;
}
const cb = "__ungrouped__", db = {
  ok: "tabler:circle-check",
  error: "tabler:alert-triangle",
  pending: "tabler:loader-2"
};
function fb(e, t) {
  const n = [];
  return e > 0 && n.push(`${e} step${e === 1 ? "" : "s"}`), t > 0 && n.push(`${t} run${t === 1 ? "" : "s"}`), n.join(" · ");
}
function pb(e) {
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
function hb(e) {
  const t = (e.breadcrumb || e.parent_name || "").trim();
  return t ? { present: !0, label: t, title: `In ${t}` } : { present: !1, label: "", title: "" };
}
function vb(e, t) {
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
function gb(e, t = Date.now()) {
  const n = e.last_run;
  if (!n || !n.status)
    return { present: !1, tone: "pending", icon: "tabler:minus", label: "No runs", duration: "", status: "", cause: "", title: "No runs yet" };
  const i = hr(n.status), o = n.started_at || n.finished_at || null, r = jt(o, t), s = io(n.status), a = Fl(n), l = vb(n.started_at, n.finished_at);
  return {
    present: !0,
    tone: i,
    icon: db[i],
    label: o ? r : s,
    duration: l,
    status: n.status,
    cause: a,
    title: [s, o ? r : "", l, a].filter(Boolean).join(" · ")
  };
}
function mb(e, t = Date.now()) {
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
    labels: Bn(e.labels),
    groupId: e.group_id ?? null,
    groupName: (e.group_name ?? "").trim(),
    groupColor: e.group_color ?? "slate",
    preview: e.preview ?? null,
    location: hb(e),
    subline: fb(n, i),
    status: pb(e),
    lastRun: gb(e, t),
    updated: e.updated_at ? jt(e.updated_at, t) : "No edits"
  };
}
function yb(e, t = Date.now()) {
  return e.map((n) => mb(n, t));
}
function wb(e, t, n) {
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
    key: `folder:${cb}`,
    folderId: null,
    header: "Uncategorized",
    color: "slate",
    empty: !0,
    editable: !1,
    rows: r
  }), i;
}
function bb(e) {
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
const Za = "", kb = "No label";
function _b(e) {
  const t = [];
  for (const n of e)
    for (const i of n.labels)
      t.some((o) => Pl(o, i)) || t.push(i);
  return t.sort((n, i) => n.localeCompare(i, void 0, { sensitivity: "base" }));
}
function fp(e, t) {
  const n = t.trim();
  return !n || e.some((i) => Pl(i, n)) ? e : [...e, n];
}
function pp(e, t) {
  const n = t.trim();
  return n ? e.filter((i) => !Pl(i, n)) : e;
}
function $b(e) {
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
  return n.length && i.push({ key: Za, header: kb, rows: n }), i;
}
class Eb {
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
}, hp = {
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
}, Yr = ["retry_policy", "start_to_close_timeout", "schedule_to_close_timeout"];
function gt() {
  const e = globalThis.crypto;
  return e && typeof e.randomUUID == "function" ? e.randomUUID() : `id-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}
function Wo(e) {
  const t = { id: e.id || gt(), kind: e.kind, title: e.title };
  e.ref && (t.ref = e.ref), e.config && (t.config = e.config);
  for (const n of Yr) e[n] !== void 0 && (t[n] = e[n]);
  return { type: ze.NODE_ADD, body: t };
}
function vp(e, t) {
  return { type: ze.NODE_UPDATE, body: { id: e, ...t } };
}
function lc(e) {
  return { type: ze.NODE_REMOVE, body: { id: e } };
}
function jo(e) {
  const t = { id: e.id || gt(), source_id: e.source_id, target_id: e.target_id };
  return e.source_port && (t.source_port = e.source_port), e.target_port && (t.target_port = e.target_port), e.transform && (t.transform = e.transform), { type: ze.EDGE_ADD, body: t };
}
function mr(e, t) {
  return { type: ze.EDGE_UPDATE, body: { id: e, ...t } };
}
function Go(e) {
  return { type: ze.EDGE_REMOVE, body: { id: e } };
}
function Ja(e) {
  const t = { id: e.id || gt(), body: e.text };
  return e.kind && (t.kind = e.kind), e.width && (t.width = e.width), e.height && (t.height = e.height), e.color && (t.color = e.color), { type: ze.NOTE_ADD, body: t };
}
function xb(e, t) {
  const n = { id: e };
  return t.text !== void 0 && (n.body = t.text), t.kind !== void 0 && (n.kind = t.kind), t.width !== void 0 && (n.width = t.width), t.height !== void 0 && (n.height = t.height), t.color !== void 0 && (n.color = t.color), { type: ze.NOTE_UPDATE, body: n };
}
function uc(e) {
  return { type: ze.NOTE_REMOVE, body: { id: e } };
}
function _t(e, t, n, i, o) {
  const r = { node_id: e, x: Math.round(t), y: Math.round(n) };
  return Number.isFinite(i) && i && (r.width = Math.round(i)), Number.isFinite(o) && o && (r.height = Math.round(o)), { type: ze.LAYOUT_SET_POSITION, body: r };
}
function Sb(e) {
  return { type: ze.LAYOUT_SET_DIRECTION, body: { direction: e } };
}
const cc = { type: "object", properties: {} };
function Cb() {
  const e = gt(), t = gt();
  return [
    Wo({ id: e, kind: "start", title: "Start", config: { input_schema: cc } }),
    _t(e, 240, 80),
    Wo({ id: t, kind: "finish", title: "Finish", config: { output_schema: cc } }),
    _t(t, 240, 340)
  ];
}
const Nb = 2e3;
function dc(e) {
  const t = e.margin ?? 8, n = e.gap ?? 4, i = Math.max(0, e.viewportWidth), o = Math.max(0, e.viewportHeight), r = Math.max(0, i - t * 2), s = Math.min(Math.max(0, e.requestedWidth), r), a = e.align === "right" ? e.anchor.right - s : e.anchor.left, l = Math.max(t, Math.min(a, i - t - s)), c = Math.max(0, o - e.anchor.bottom - n - t), u = Math.max(0, e.anchor.top - n - t), d = c < e.requestedMaxHeight && u > c ? "above" : "below", p = d === "above" ? u : c, h = Math.round(Math.min(Math.max(0, e.requestedMaxHeight), p)), y = Math.min(Math.max(0, e.panelHeight ?? h), h), b = d === "above" ? e.anchor.top - n - y : e.anchor.bottom + n, m = e.containingBlockOrigin ?? { left: 0, top: 0 };
  return {
    left: Math.round(l - m.left),
    width: Math.round(s),
    maxHeight: h,
    side: d,
    top: Math.round(b - m.top)
  };
}
const Jn = /* @__PURE__ */ Ce({
  __name: "AnchoredPanel",
  props: {
    open: { type: Boolean },
    anchor: {},
    align: { default: "left" },
    width: { default: "anchor" },
    minWidth: { default: 0 },
    maxHeight: { default: 340 },
    gap: { default: 4 },
    zIndex: { default: Nb }
  },
  emits: ["update:open"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = G(null), r = G({ position: "fixed", visibility: "hidden" });
    function s() {
      const b = n.anchor, m = o.value;
      if (!b || !m) return;
      const x = b.getBoundingClientRect(), S = n.width === "anchor" ? Math.max(n.minWidth, x.width) : Math.max(n.minWidth, n.width), $ = {
        anchor: x,
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
        requestedWidth: S,
        requestedMaxHeight: n.maxHeight,
        align: n.align,
        gap: n.gap
      }, g = dc($);
      Object.assign(m.style, {
        position: "fixed",
        left: "0px",
        top: "0px",
        right: "auto",
        bottom: "auto",
        width: `${g.width}px`,
        maxHeight: `${g.maxHeight}px`,
        visibility: "hidden"
      });
      const C = m.getBoundingClientRect(), _ = dc({
        ...$,
        containingBlockOrigin: { left: C.left, top: C.top },
        panelHeight: C.height
      }), L = {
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
      r.value = L;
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
      d(), b && (r.value = { position: "fixed", visibility: "hidden" }, await Ue(), s(), u());
    }, { immediate: !0 });
    function p(b) {
      if (!n.open) return;
      const m = b.composedPath();
      o.value && m.includes(o.value) || n.anchor && m.includes(n.anchor) || i("update:open", !1);
    }
    function h(b) {
      !n.open || b.key !== "Escape" || (b.preventDefault(), b.stopImmediatePropagation(), i("update:open", !1));
    }
    function y() {
      n.open && s();
    }
    return document.addEventListener("click", p), document.addEventListener("keydown", h, !0), window.addEventListener("resize", y), window.addEventListener("scroll", y, !0), rt(() => {
      d(), document.removeEventListener("click", p), document.removeEventListener("keydown", h, !0), window.removeEventListener("resize", y), window.removeEventListener("scroll", y, !0);
    }), (b, m) => e.open ? (w(), N("div", {
      key: 0,
      ref_key: "panel",
      ref: o,
      class: "anchored-panel",
      style: Ge(r.value)
    }, [
      Ye(b.$slots, "default")
    ], 4)) : Y("", !0);
  }
}), Ib = { class: "kx-head-icon" }, Mb = { class: "kx-head-text" }, Tb = { class: "wf-head-title-row" }, Ob = { class: "kx-head-actions" }, Ab = { class: "wf-view-lbl" }, Rb = {
  key: 0,
  class: "wf-filter-count"
}, Db = { class: "wf-pop-head" }, Pb = { class: "wf-pop-chips" }, Lb = ["onClick"], Bb = { class: "wf-pop-sec" }, Vb = { class: "wf-pop-chips wf-pop-chips--scroll" }, Fb = ["onClick"], zb = {
  key: 0,
  class: "wf-pop-chip-cnt"
}, Hb = {
  key: 0,
  class: "wf-pop-empty"
}, Ub = "Build Workflows from steps, tools, and AI agents. Publish them to use them in Automations, other Workflows, or agents.", qb = /* @__PURE__ */ Ce({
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
    ], a = G(null), l = G(!1), c = G(null), u = G(""), d = W(() => n.labelCounts.length ? n.labelCounts : n.labelVocab.map((L) => ({ label: L, count: 0 }))), p = W(() => {
      const L = u.value.trim().toLowerCase();
      return L ? d.value.filter((M) => M.label.toLowerCase().includes(L)) : d.value;
    }), h = W(() => (n.statusFilter ? 1 : 0) + n.selectedLabels.length), y = W(() => n.totalCount === null ? "0" : n.filteredCount !== null && n.filteredCount !== n.totalCount ? `${n.filteredCount} / ${n.totalCount}` : String(n.totalCount));
    function b(L) {
      L && i("update:viewMode", L);
    }
    function m(L) {
      L && i("update:groupBy", L);
    }
    function x(L) {
      c.value = L.currentTarget instanceof HTMLElement ? L.currentTarget : null, l.value = !l.value;
    }
    function S(L) {
      const M = L.toLowerCase(), R = n.selectedLabels.some((V) => V.toLowerCase() === M) ? n.selectedLabels.filter((V) => V.toLowerCase() !== M) : [...n.selectedLabels, L];
      i("update:selectedLabels", R);
    }
    function $(L) {
      const M = L.toLowerCase();
      return n.selectedLabels.some((D) => D.toLowerCase() === M);
    }
    function g() {
      i("update:statusFilter", null), i("update:selectedLabels", []), u.value = "";
    }
    function C() {
      a.value?.querySelectorAll('[data-testid="view-mode"] button')?.forEach((D, R) => {
        const V = o[R]?.label;
        V && D.setAttribute("aria-label", V);
      }), a.value?.querySelectorAll('[data-testid="group-by-seg"] button')?.forEach((D, R) => {
        const V = r[R]?.label;
        V && D.setAttribute("aria-label", `Group by ${V}`);
      });
    }
    je(C), Qy(C);
    function _(L) {
      return L.currentTarget instanceof HTMLElement ? L.currentTarget : null;
    }
    return (L, M) => (w(), N("header", {
      ref_key: "headerEl",
      ref: a,
      class: "kx-head wf-head-unified"
    }, [
      v("div", Ib, [
        B(f(re), {
          icon: "tabler:route",
          "aria-hidden": "true"
        })
      ]),
      v("div", Mb, [
        v("div", Tb, [
          v("h1", {
            class: "kx-title",
            title: Ub
          }, "Workflows"),
          v("span", {
            class: _e(["kx-count-muted wf-count-badge", { "kx-count--pending": e.totalCount === null }])
          }, j(y.value), 3)
        ])
      ]),
      v("div", Ob, [
        B(f(gr), {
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
          option: ae(({ option: D }) => [
            B(f(re), {
              icon: D.icon,
              class: "wf-seg-ico",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            v("span", Ab, j(D.label), 1)
          ]),
          _: 1
        }, 8, ["model-value", "options"]),
        B(f(gr), {
          "data-testid": "group-by-seg",
          class: "kx-seg wf-group-seg",
          "model-value": e.groupBy,
          options: [...r],
          "option-label": "label",
          "option-value": "value",
          "aria-label": "Group workflows by",
          "allow-empty": !1,
          "onUpdate:modelValue": m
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
          "onUpdate:modelValue": m
        }, null, 8, ["model-value", "options"]),
        B(f(rp), { class: "kx-search" }, {
          default: ae(() => [
            B(f(sp), null, {
              default: ae(() => [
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
          onClick: Re(x, ["stop"])
        }, {
          default: ae(() => [
            B(f(re), {
              icon: "tabler:filter",
              "aria-hidden": "true"
            }),
            M[7] || (M[7] = v("span", { class: "wf-btn-lbl-md" }, "Filter", -1)),
            h.value > 0 ? (w(), N("span", Rb, j(h.value), 1)) : Y("", !0)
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
          onClick: M[1] || (M[1] = (D) => i("create-folder", _(D)))
        }, {
          default: ae(() => [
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
          onClick: M[2] || (M[2] = (D) => i("import", _(D)))
        }, {
          default: ae(() => [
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
          onClick: M[3] || (M[3] = (D) => i("create", _(D)))
        }, {
          default: ae(() => [
            B(f(re), {
              icon: "tabler:plus",
              "aria-hidden": "true"
            }),
            M[10] || (M[10] = v("span", { class: "wf-btn-lbl-sm" }, "New Workflow", -1))
          ]),
          _: 1
        })
      ]),
      B(Jn, {
        open: l.value,
        "onUpdate:open": M[6] || (M[6] = (D) => l.value = D),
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
            v("div", Db, [
              M[11] || (M[11] = v("span", null, "Filter workflows", -1)),
              h.value > 0 ? (w(), N("button", {
                key: 0,
                type: "button",
                class: "wf-pop-link",
                onClick: g
              }, "Reset")) : Y("", !0)
            ]),
            M[12] || (M[12] = v("div", { class: "wf-pop-sec" }, "Status", -1)),
            v("div", Pb, [
              (w(), N(ce, null, Me(s, (D) => v("button", {
                key: D.label,
                type: "button",
                class: _e(["wf-pop-chip", { "is-selected": e.statusFilter === D.value }]),
                onClick: (R) => i("update:statusFilter", D.value)
              }, j(D.label), 11, Lb)), 64))
            ]),
            d.value.length ? (w(), N(ce, { key: 0 }, [
              v("div", Bb, "Labels (" + j(d.value.length) + ")", 1),
              B(f(ct), {
                modelValue: u.value,
                "onUpdate:modelValue": M[4] || (M[4] = (D) => u.value = D),
                class: "wf-pop-input",
                type: "text",
                placeholder: "Search labels…",
                "aria-label": "Search labels"
              }, null, 8, ["modelValue"]),
              v("div", Vb, [
                (w(!0), N(ce, null, Me(p.value, (D) => (w(), N("button", {
                  key: D.label,
                  type: "button",
                  class: _e(["wf-pop-chip", { "is-selected": $(D.label) }]),
                  onClick: (R) => S(D.label)
                }, [
                  v("span", null, j(D.label), 1),
                  D.count > 0 ? (w(), N("span", zb, j(D.count), 1)) : Y("", !0)
                ], 10, Fb))), 128)),
                p.value.length ? Y("", !0) : (w(), N("span", Hb, "No matching labels"))
              ])
            ], 64)) : Y("", !0)
          ])
        ]),
        _: 1
      }, 8, ["open", "anchor"])
    ], 512));
  }
}), Wb = { key: 0 }, gp = /* @__PURE__ */ Ce({
  __name: "ComponentDeletion",
  props: {
    state: {}
  },
  emits: ["retry"],
  setup(e) {
    const t = e, n = W(() => t.state.deletion_job === null || ["dead", "cancelled"].includes(t.state.deletion_job?.status || ""));
    return (i, o) => e.state.deleting_at ? (w(), N("span", {
      key: 0,
      class: "component-deletion",
      role: "status",
      onClick: o[1] || (o[1] = Re(() => {
      }, ["stop"])),
      onKeydown: o[2] || (o[2] = Re(() => {
      }, ["stop"]))
    }, [
      n.value ? (w(), N(ce, { key: 0 }, [
        v("span", null, [
          o[3] || (o[3] = me("Deletion failed", -1)),
          e.state.deletion_job?.last_error ? (w(), N("span", Wb, ": " + j(e.state.deletion_job.last_error), 1)) : Y("", !0)
        ]),
        B(f(we), {
          label: "Retry deletion",
          severity: "secondary",
          size: "small",
          outlined: "",
          onClick: o[0] || (o[0] = Re((r) => i.$emit("retry"), ["stop"]))
        })
      ], 64)) : (w(), N(ce, { key: 1 }, [
        B(f(xt), {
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
function Xr(e, t) {
  if (typeof document > "u") return;
  const n = new Blob([JSON.stringify(t, null, 2)], { type: "application/json" }), i = URL.createObjectURL(n), o = document.createElement("a");
  o.href = i, o.download = e, document.body.appendChild(o), o.click(), o.remove(), URL.revokeObjectURL(i);
}
const jb = ["viewBox"], Gb = ["d"], Yb = ["x", "y", "width", "height"], Xb = ["x", "y"], Kb = ["x", "y"], Zb = {
  key: 0,
  points: "7 5 18 12 7 19 7 5",
  fill: "currentColor",
  stroke: "none"
}, Jb = {
  key: 6,
  points: "20 6 9 17 4 12"
}, Qb = {
  key: 7,
  points: "13 2 3 14 12 14 11 22 21 10 12 10 13 2"
}, e1 = ["x", "y"], t1 = ["cx", "cy"], n1 = {
  key: 1,
  class: "wf-dag-empty"
}, mp = /* @__PURE__ */ Ce({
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
      const u = Math.max(1, l.length), d = 14, p = u >= 6 ? 10 : 14, h = Math.min(82, Math.max(46, Math.floor((t.width - d * 2 - p * (u - 1)) / u))), y = 24, b = u * h + (u - 1) * p, m = Math.max(d, (t.width - b) / 2), x = t.topPad, $ = Math.max(y, t.height - x - 14 - y), g = Math.max(4, Math.floor((h - 24) / 4.8)), C = /* @__PURE__ */ new Map();
      a.forEach((M, D) => {
        const R = c.get(Math.round(M.x / 10) * 10) ?? 0, V = C.get(R) ?? [];
        V.push(D), C.set(R, V);
      });
      const _ = new Array(a.length);
      for (const [M, D] of C.entries()) {
        D.sort((T, Z) => a[T].y - a[Z].y);
        const R = D.length, V = m + M * (h + p);
        D.forEach((T, Z) => {
          const k = a[T];
          let I;
          if (R === 1)
            I = x + k.y / 100 * $;
          else {
            const A = Math.min(y + 10, $ / Math.max(1, R - 1)), P = A * (R - 1);
            I = x + ($ - P) / 2 + Z * A;
          }
          const E = k.l.length > g ? `${k.l.slice(0, g - 1)}…` : k.l;
          _[T] = { id: k.id, k: k.k, label: E, x: V, y: I, w: h, h: y };
        });
      }
      const L = [];
      return s.edges.slice(0, 24).forEach((M, D) => {
        const R = _[M[0]], V = _[M[1]];
        if (!R || !V) return;
        const T = R.x + R.w, Z = R.y + R.h / 2, k = V.x, I = V.y + V.h / 2, E = Math.max(10, Math.abs(k - T) * 0.48), A = `M ${T.toFixed(1)} ${Z.toFixed(1)} C ${(T + E).toFixed(1)} ${Z.toFixed(1)}, ${(k - E).toFixed(1)} ${I.toFixed(1)}, ${k.toFixed(1)} ${I.toFixed(1)}`;
        L.push({ key: `e-${D}`, d: A, branch: M[2] ?? "" });
      }), { nodes: _, edges: L };
    });
    return (s, a) => (w(), N("div", {
      ref_key: "hostEl",
      ref: n,
      class: "wf-dag-wrap"
    }, [
      i.value && r.value.nodes.length ? (w(), N("svg", {
        key: 0,
        class: "wf-dag-svg",
        viewBox: `0 0 ${e.width} ${e.height}`,
        preserveAspectRatio: "xMidYMid meet",
        "aria-hidden": "true"
      }, [
        (w(!0), N(ce, null, Me(r.value.edges, (l) => (w(), N("path", {
          key: l.key,
          d: l.d,
          fill: "none",
          class: _e(["wf-dag-edge", [
            l.branch === "error" && "wf-dag-edge--err",
            l.branch !== "error" && e.runTone === "ok" && "wf-dag-edge--ok"
          ]])
        }, null, 10, Gb))), 128)),
        (w(!0), N(ce, null, Me(r.value.nodes, (l) => (w(), N("g", {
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
          }, null, 8, Yb),
          v("rect", {
            x: l.x + 3,
            y: l.y + 4,
            width: "16",
            height: "16",
            rx: "4",
            class: "wf-dag-node-ico-bg"
          }, null, 8, Xb),
          (w(), N("svg", {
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
            l.k === "trigger" ? (w(), N("polygon", Zb)) : l.k === "agent" ? (w(), N(ce, { key: 1 }, [
              a[0] || (a[0] = v("rect", {
                x: "5",
                y: "7",
                width: "14",
                height: "11",
                rx: "2"
              }, null, -1)),
              a[1] || (a[1] = v("path", { d: "M12 7V4M9 12h.01M15 12h.01" }, null, -1))
            ], 64)) : l.k === "condition" ? (w(), N(ce, { key: 2 }, [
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
            ], 64)) : l.k === "tool" ? (w(), N(ce, { key: 3 }, [
              a[6] || (a[6] = v("polyline", { points: "16 18 22 12 16 6" }, null, -1)),
              a[7] || (a[7] = v("polyline", { points: "8 6 2 12 8 18" }, null, -1))
            ], 64)) : l.k === "review" ? (w(), N(ce, { key: 4 }, [
              a[8] || (a[8] = v("polyline", { points: "22 12 16 12 14 15 10 15 8 12 2 12" }, null, -1)),
              a[9] || (a[9] = v("path", { d: "M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" }, null, -1))
            ], 64)) : l.k === "subflow" ? (w(), N(ce, { key: 5 }, [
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
            ], 64)) : l.k === "end" ? (w(), N("polyline", Jb)) : (w(), N("polygon", Qb))
          ], 8, Kb)),
          v("text", {
            x: l.x + 22,
            y: l.y + 15.2,
            class: "wf-dag-node-lbl"
          }, j(l.label), 9, e1),
          e.runTone === "ok" || e.runTone === "error" ? (w(), N("circle", {
            key: 0,
            cx: l.x + l.w - 4,
            cy: l.y + 4,
            r: "2.4",
            class: _e(["wf-dag-run-dot", e.runTone === "error" ? "wf-dag-run-dot--err" : "wf-dag-run-dot--ok"])
          }, null, 10, t1)) : Y("", !0)
        ], 2))), 128))
      ], 8, jb)) : (w(), N("div", n1, "No steps yet"))
    ], 512));
  }
}), o1 = {
  class: "wf-table-head",
  role: "row"
}, i1 = {
  key: 0,
  role: "columnheader"
}, r1 = ["onClick", "onKeydown", "onDragover", "onDragleave", "onDrop"], s1 = ["title"], a1 = { class: "wf-group-count" }, l1 = {
  key: 2,
  class: "wf-group-summary"
}, u1 = ["aria-label", "onClick"], c1 = ["aria-label", "onClick"], d1 = ["tabindex", "aria-disabled", "draggable", "onDragstart", "onClick", "onKeydown"], f1 = {
  class: "wf-row-main",
  role: "cell"
}, p1 = {
  key: 0,
  class: "wf-drag-grip",
  "aria-hidden": "true",
  title: "Drag to another folder"
}, h1 = { class: "wf-row-ico" }, v1 = { class: "wf-row-text" }, g1 = { class: "wf-title-line" }, m1 = { class: "wf-row-name" }, y1 = ["title"], w1 = ["title", "aria-label", "disabled", "onClick"], b1 = ["aria-label", "disabled", "onClick"], k1 = { key: 0 }, _1 = ["title"], $1 = {
  key: 2,
  class: "wf-row-sub"
}, E1 = {
  key: 0,
  class: "wf-folder-cell",
  role: "cell",
  "data-label": "Folder"
}, x1 = ["title"], S1 = { class: "wf-folder-pill-name" }, C1 = {
  key: 1,
  class: "wf-folder-pill wf-folder-pill--uncat"
}, N1 = ["aria-label", "title", "onClick"], I1 = ["title"], M1 = {
  key: 0,
  class: "wf-fs-extra"
}, T1 = {
  key: 1,
  class: "wf-flow-empty"
}, O1 = {
  class: "wf-status-cell",
  role: "cell",
  "data-label": "Status"
}, A1 = {
  class: "wf-lastrun",
  role: "cell",
  "data-label": "Last run"
}, R1 = ["title"], D1 = {
  key: 1,
  class: "wf-last-run-meta"
}, P1 = {
  class: "wf-row-updated",
  role: "cell",
  "data-label": "Updated"
}, L1 = ["aria-label"], B1 = { class: "wf-pop-head" }, V1 = ["title"], F1 = { class: "wf-pop-sec" }, z1 = { class: "wf-pop-chips" }, H1 = ["aria-label", "disabled", "onClick"], U1 = {
  key: 0,
  class: "wf-pop-empty"
}, q1 = {
  key: 0,
  class: "wf-pop-chips wf-pop-chips--scroll"
}, W1 = ["disabled", "onClick"], j1 = ["aria-label"], G1 = { class: "wf-dag-pop-head" }, Y1 = { class: "wf-dag-pop-titles" }, X1 = { class: "wf-dag-pop-name" }, K1 = { class: "wf-dag-pop-sub" }, Z1 = { class: "wf-dag-pop-canvas" }, J1 = { class: "wf-dag-pop-foot" }, Q1 = { class: "wf-dag-pop-meta" }, e0 = ["onClick"], t0 = { class: "wf-menu-grow" }, n0 = ["disabled", "title"], o0 = /* @__PURE__ */ Ce({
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
    const r = e, s = t, a = G(null), l = G(null), c = G(""), u = G(""), d = G(null), p = W({
      get: () => a.value !== null,
      set: (Q) => {
        Q || V();
      }
    }), h = W(() => D(a.value)), y = G(null), b = G(null), m = W({
      get: () => y.value !== null,
      set: (Q) => {
        Q || Z();
      }
    }), x = W(() => D(y.value)), S = G(null), $ = G(""), g = G(null), C = W({
      get: () => S.value !== null,
      set: (Q) => {
        Q || q();
      }
    }), _ = W(() => D(S.value)), L = G(null), M = G(null);
    function D(Q) {
      if (!Q) return null;
      const K = r.items.find((F) => F.kind === "row" && F.row.id === Q);
      return K?.kind === "row" ? K.row : null;
    }
    function R(Q, K) {
      if (K.stopPropagation(), q(), Z(), a.value === Q) {
        V();
        return;
      }
      a.value = Q, l.value = K.currentTarget instanceof HTMLElement ? K.currentTarget : null, c.value = "", s("label-error", ""), Ue(() => {
        const F = d.value?.$el;
        F instanceof HTMLInputElement && F.focus();
      });
    }
    function V() {
      a.value = null, l.value = null, c.value = "";
    }
    function T(Q, K) {
      if (K.stopPropagation(), q(), V(), y.value === Q) {
        Z();
        return;
      }
      y.value = Q, b.value = K.currentTarget instanceof HTMLElement ? K.currentTarget : null;
    }
    function Z() {
      y.value = null, b.value = null;
    }
    const k = W(() => {
      const Q = h.value;
      if (!Q) return [];
      const K = new Set(Q.labels.map((se) => se.toLowerCase())), F = c.value.trim().toLowerCase();
      return r.allLabels.filter((se) => !K.has(se.toLowerCase()) && (!F || se.toLowerCase().includes(F))).slice(0, 14);
    });
    async function I(Q, K) {
      u.value = Q, s("label-error", "");
      try {
        const F = await Wl(Q, K);
        s("labels-saved", Q, F);
      } catch (F) {
        s("label-error", We(F, "Couldn’t update labels."));
      } finally {
        u.value = "";
      }
    }
    async function E(Q, K) {
      const F = K ?? c.value, se = Bn(Q.labels), ye = fp(se, F);
      K || (c.value = ""), ye !== se && await I(Q.id, ye);
    }
    async function A(Q, K) {
      await I(Q.id, pp(Bn(Q.labels), K));
    }
    function P(Q, K) {
      if (K.stopPropagation(), V(), Z(), S.value === Q) {
        q();
        return;
      }
      S.value = Q, g.value = K.currentTarget instanceof HTMLElement ? K.currentTarget : null;
    }
    function q() {
      S.value = null, g.value = null;
    }
    async function J(Q) {
      q(), $.value = Q.id, s("export-error", "");
      try {
        const K = await jl(Q.id);
        Xr(Gl(Q.title), K);
      } catch (K) {
        s("export-error", We(K, "Couldn’t export this Workflow."));
      } finally {
        $.value = "";
      }
    }
    function le(Q, K) {
      r.draggable && (L.value = Q, K.dataTransfer?.setData("text/plain", Q));
    }
    function de() {
      L.value = null, M.value = null;
    }
    function ee(Q, K) {
      !r.draggable || !L.value || (K.preventDefault(), M.value = Q);
    }
    function oe(Q, K) {
      if (!r.draggable || Q === void 0) return;
      K.preventDefault();
      const F = L.value || K.dataTransfer?.getData("text/plain") || "";
      L.value = null, M.value = null, F && s("move-to-folder", F, Q);
    }
    function ne(Q) {
      return Q.slice(2).join(", ");
    }
    return (Q, K) => (w(), N(ce, null, [
      v("div", {
        class: _e(["kx-list wf-table", { "wf-table--with-folder": e.showFolderCol }]),
        role: "table",
        "aria-label": "Workflows"
      }, [
        v("div", o1, [
          K[19] || (K[19] = v("span", { role: "columnheader" }, "Workflow & Labels", -1)),
          e.showFolderCol ? (w(), N("span", i1, "Folder")) : Y("", !0),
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
        (w(!0), N(ce, null, Me(e.items, (F) => (w(), N(ce, {
          key: F.key
        }, [
          F.kind === "header" ? (w(), N("div", {
            key: 0,
            class: _e(["wf-group-head", {
              "wf-group-head--empty": F.empty,
              "is-collapsed": F.collapsed,
              "is-drag-over": M.value === F.key
            }]),
            role: "row",
            tabindex: "0",
            onClick: (se) => s("toggle-group", F.key),
            onKeydown: [
              nt(Re((se) => s("toggle-group", F.key), ["prevent"]), ["enter"]),
              nt(Re((se) => s("toggle-group", F.key), ["prevent"]), ["space"])
            ],
            onDragover: (se) => ee(F.key, se),
            onDragleave: (se) => M.value === F.key && (M.value = null),
            onDrop: (se) => oe(F.folderId, se)
          }, [
            B(f(re), {
              icon: "tabler:chevron-down",
              class: "wf-group-chev",
              "aria-hidden": "true"
            }),
            F.color ? (w(), N("span", {
              key: 0,
              class: _e(["wf-folder-dot", `wf-dot--${F.color}`]),
              "aria-hidden": "true"
            }, null, 2)) : (w(), ue(f(re), {
              key: 1,
              icon: F.empty ? "tabler:tag-off" : "tabler:tag",
              "aria-hidden": "true"
            }, null, 8, ["icon"])),
            v("span", {
              class: "wf-group-title",
              title: F.header
            }, j(F.header), 9, s1),
            v("span", a1, j(F.count), 1),
            F.summary ? (w(), N("span", l1, j(F.summary), 1)) : Y("", !0),
            F.editable && F.folderId ? (w(), N("span", {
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
                onClick: (se) => s("rename-folder", F.folderId)
              }, [
                B(f(re), {
                  icon: "tabler:pencil",
                  "aria-hidden": "true"
                }),
                K[25] || (K[25] = v("span", null, "Rename", -1))
              ], 8, u1),
              v("button", {
                type: "button",
                class: "wf-group-act-btn wf-group-act-btn--danger",
                "aria-label": `Delete ${F.header}`,
                title: "Delete folder (keeps workflows)",
                onClick: (se) => s("delete-folder", F.folderId)
              }, [
                B(f(re), {
                  icon: "tabler:trash",
                  "aria-hidden": "true"
                })
              ], 8, c1)
            ])) : Y("", !0)
          ], 42, r1)) : (w(), N("div", {
            key: 1,
            class: _e(["kx-row wf-row", {
              "kx-row-deleting": !!F.row.deleting_at,
              "is-dragging": L.value === F.row.id
            }]),
            role: "row",
            tabindex: F.row.deleting_at ? -1 : 0,
            "aria-disabled": F.row.deleting_at ? "true" : void 0,
            draggable: e.draggable && !F.row.deleting_at,
            onDragstart: (se) => le(F.row.id, se),
            onDragend: de,
            onClick: (se) => !F.row.deleting_at && s("open", F.row.id),
            onKeydown: nt(Re((se) => !F.row.deleting_at && s("open", F.row.id), ["self"]), ["enter"])
          }, [
            v("span", f1, [
              e.draggable ? (w(), N("span", p1, [
                B(f(re), { icon: "tabler:grip-vertical" })
              ])) : Y("", !0),
              v("span", h1, [
                B(f(re), {
                  icon: "tabler:route",
                  "aria-hidden": "true"
                })
              ]),
              v("span", v1, [
                v("span", g1, [
                  Bt((w(), N("span", m1, [
                    me(j(F.row.title), 1)
                  ])), [
                    [f(cw)]
                  ]),
                  v("span", {
                    class: "wf-labels-cell",
                    role: "group",
                    "aria-label": "Labels",
                    onClick: K[1] || (K[1] = Re(() => {
                    }, ["stop"]))
                  }, [
                    (w(!0), N(ce, null, Me(F.row.labels, (se, ye) => (w(), N("span", {
                      key: se,
                      class: _e(["wf-label-chip", ye >= 2 && "wf-label-chip--overflow"])
                    }, [
                      v("span", {
                        class: "wf-label-chip-text",
                        title: se
                      }, j(se), 9, y1)
                    ], 2))), 128)),
                    F.row.labels.length > 2 ? (w(), N("button", {
                      key: 0,
                      type: "button",
                      class: "wf-label-more",
                      title: ne(F.row.labels),
                      "aria-label": `Manage all ${F.row.labels.length} labels for ${F.row.title}`,
                      disabled: !!F.row.deleting_at || u.value === F.row.id,
                      onClick: Re((se) => R(F.row.id, se), ["stop"])
                    }, "+" + j(F.row.labels.length - 2), 9, w1)) : (w(), N("button", {
                      key: 1,
                      type: "button",
                      class: _e(["wf-label-add-inline", { "wf-label-add-inline--empty": !F.row.labels.length }]),
                      "aria-label": `Manage labels for ${F.row.title}`,
                      disabled: !!F.row.deleting_at || u.value === F.row.id,
                      onClick: Re((se) => R(F.row.id, se), ["stop"])
                    }, [
                      B(f(re), {
                        icon: "tabler:plus",
                        "aria-hidden": "true"
                      }),
                      F.row.labels.length ? Y("", !0) : (w(), N("span", k1, "Label"))
                    ], 10, b1))
                  ])
                ]),
                F.row.deleting_at ? (w(), ue(gp, {
                  key: 0,
                  state: F.row,
                  inline: ""
                }, null, 8, ["state"])) : F.row.description ? (w(), N("span", {
                  key: 1,
                  class: "wf-row-sub",
                  title: F.row.description
                }, j(F.row.description), 9, _1)) : F.row.subline ? (w(), N("span", $1, j(F.row.subline), 1)) : Y("", !0)
              ])
            ]),
            e.showFolderCol ? (w(), N("span", E1, [
              F.row.groupName ? (w(), N("span", {
                key: 0,
                class: "wf-folder-pill",
                title: F.row.groupName
              }, [
                v("span", {
                  class: _e(["wf-folder-dot", `wf-dot--${F.row.groupColor}`]),
                  "aria-hidden": "true"
                }, null, 2),
                v("span", S1, j(F.row.groupName), 1)
              ], 8, x1)) : (w(), N("span", C1, "Uncategorized"))
            ])) : Y("", !0),
            v("span", {
              class: "wf-flow-cell",
              role: "cell",
              "data-label": "Flow",
              onClick: K[2] || (K[2] = Re(() => {
              }, ["stop"]))
            }, [
              F.row.preview && F.row.preview.nodes.length ? (w(), N("button", {
                key: 0,
                type: "button",
                class: _e(["wf-flow-strip", { "is-active": y.value === F.row.id }]),
                "aria-label": `Preview workflow graph for ${F.row.title}`,
                title: `Preview ${F.row.preview.n} steps`,
                onClick: Re((se) => T(F.row.id, se), ["stop"])
              }, [
                (w(!0), N(ce, null, Me(F.row.preview.nodes.slice(0, 5), (se, ye) => (w(), N(ce, {
                  key: se.id
                }, [
                  ye > 0 ? (w(), ue(f(re), {
                    key: 0,
                    icon: "tabler:arrow-narrow-right",
                    class: "wf-fs-arrow",
                    "aria-hidden": "true"
                  })) : Y("", !0),
                  v("span", {
                    class: _e(["wf-fs-node", `wf-fs--${se.k}`]),
                    title: se.l
                  }, [
                    B(f(re), {
                      icon: o(se.k),
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ], 10, I1)
                ], 64))), 128)),
                F.row.preview.n > 5 ? (w(), N("span", M1, "+" + j(F.row.preview.n - 5), 1)) : Y("", !0)
              ], 10, N1)) : (w(), N("span", T1, j(F.row.steps > 0 ? `${F.row.steps} steps` : "Empty draft"), 1))
            ]),
            v("span", O1, [
              B(f($t), {
                class: "wf-status-tag",
                severity: n(F.row.status.tone),
                title: F.row.status.hasDraft && F.row.status.published ? "Published, with unpublished draft edits" : F.row.status.published ? "Published" : "Not published yet"
              }, {
                default: ae(() => [
                  F.row.status.hasDraft && F.row.status.published ? (w(), ue(f(re), {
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
            v("span", A1, [
              B(f($t), {
                class: "wf-last-run-tag",
                severity: i(F.row),
                title: F.row.lastRun.title
              }, {
                default: ae(() => [
                  F.row.lastRun.present && F.row.lastRun.tone === "pending" ? (w(), ue(f(xt), {
                    key: 0,
                    class: "wf-status-spinner",
                    "stroke-width": "4",
                    "aria-label": "Run in progress"
                  })) : (w(), ue(f(re), {
                    key: 1,
                    icon: F.row.lastRun.icon,
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])),
                  v("span", null, j(F.row.lastRun.label), 1)
                ]),
                _: 2
              }, 1032, ["severity", "title"]),
              F.row.lastRun.cause ? (w(), N("span", {
                key: 0,
                class: "wf-last-run-cause",
                title: F.row.lastRun.cause
              }, j(F.row.lastRun.cause), 9, R1)) : F.row.lastRun.duration || F.row.runs > 0 ? (w(), N("span", D1, j([F.row.lastRun.duration, F.row.runs > 0 ? `${F.row.runs} run${F.row.runs === 1 ? "" : "s"}` : ""].filter(Boolean).join(" · ")), 1)) : Y("", !0)
            ]),
            v("span", P1, j(F.row.updated), 1),
            v("span", {
              class: "wf-row-actions",
              role: "cell",
              onClick: K[3] || (K[3] = Re(() => {
              }, ["stop"]))
            }, [
              B(f(we), {
                class: _e(["wf-row-menu-btn", S.value === F.row.id && "is-open"]),
                disabled: !!F.row.deleting_at,
                text: "",
                rounded: "",
                severity: "secondary",
                "aria-label": `Actions for ${F.row.title}`,
                "aria-expanded": S.value === F.row.id,
                onClick: Re((se) => P(F.row.id, se), ["stop"])
              }, {
                default: ae(() => [
                  B(f(re), {
                    icon: "tabler:dots-vertical",
                    "aria-hidden": "true"
                  })
                ]),
                _: 1
              }, 8, ["disabled", "class", "aria-label", "aria-expanded", "onClick"])
            ])
          ], 42, d1))
        ], 64))), 128))
      ], 2),
      B(Jn, {
        open: p.value,
        "onUpdate:open": K[7] || (K[7] = (F) => p.value = F),
        anchor: l.value,
        align: "left",
        width: 310
      }, {
        default: ae(() => [
          h.value ? (w(), N("div", {
            key: 0,
            class: "wf-popover",
            role: "dialog",
            "aria-label": `Labels for ${h.value.title}`,
            onClick: K[6] || (K[6] = Re(() => {
            }, ["stop"]))
          }, [
            v("div", B1, [
              v("span", {
                class: "wf-pop-title",
                title: h.value.title
              }, j(h.value.title), 9, V1),
              v("button", {
                type: "button",
                class: "wf-pop-close",
                "aria-label": "Close labels",
                onClick: V
              }, "×")
            ]),
            v("div", F1, "Assigned (" + j(h.value.labels.length) + ")", 1),
            v("div", z1, [
              (w(!0), N(ce, null, Me(h.value.labels, (F) => (w(), N("span", {
                key: F,
                class: "wf-pop-chip is-selected"
              }, [
                v("span", null, j(F), 1),
                v("button", {
                  type: "button",
                  class: "wf-pop-chip-rm",
                  "aria-label": `Remove label ${F} from ${h.value.title}`,
                  disabled: u.value === h.value.id,
                  onClick: (se) => A(h.value, F)
                }, "×", 8, H1)
              ]))), 128)),
              h.value.labels.length ? Y("", !0) : (w(), N("span", U1, "No labels assigned"))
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
                K[5] || (K[5] = nt(Re((F) => E(h.value), ["stop", "prevent"]), ["enter"])),
                nt(Re(V, ["stop"]), ["escape"])
              ]
            }, null, 8, ["modelValue", "aria-label", "onKeydown"]),
            k.value.length ? (w(), N("div", q1, [
              (w(!0), N(ce, null, Me(k.value, (F) => (w(), N("button", {
                key: F,
                type: "button",
                class: "wf-pop-chip",
                disabled: u.value === h.value.id,
                onClick: (se) => E(h.value, F)
              }, "+ " + j(F), 9, W1))), 128))
            ])) : Y("", !0)
          ], 8, L1)) : Y("", !0)
        ]),
        _: 1
      }, 8, ["open", "anchor"]),
      B(Jn, {
        open: m.value,
        "onUpdate:open": K[10] || (K[10] = (F) => m.value = F),
        anchor: b.value,
        align: "left",
        width: 380
      }, {
        default: ae(() => [
          x.value ? (w(), N("div", {
            key: 0,
            class: "wf-dag-popover",
            role: "dialog",
            "aria-label": `Graph preview for ${x.value.title}`,
            onClick: K[9] || (K[9] = Re(() => {
            }, ["stop"]))
          }, [
            v("div", G1, [
              v("div", Y1, [
                v("div", X1, j(x.value.title), 1),
                v("div", K1, j(x.value.preview ? `${x.value.preview.n} steps · ${x.value.preview.e} connections` : x.value.subline), 1)
              ]),
              v("button", {
                type: "button",
                class: "wf-pop-close",
                "aria-label": "Close preview",
                onClick: Z
              }, "×")
            ]),
            v("div", Z1, [
              B(mp, {
                preview: x.value.preview,
                width: 380,
                height: 164,
                "top-pad": 18,
                "run-tone": x.value.lastRun.present ? x.value.lastRun.tone : ""
              }, null, 8, ["preview", "run-tone"])
            ]),
            v("div", J1, [
              v("span", Q1, j(x.value.lastRun.title), 1),
              B(f(we), {
                size: "small",
                severity: "secondary",
                outlined: "",
                onClick: K[8] || (K[8] = (F) => {
                  Z(), s("open", x.value.id);
                })
              }, {
                default: ae(() => [
                  K[27] || (K[27] = v("span", null, "Open in Builder", -1)),
                  B(f(re), {
                    icon: "tabler:arrow-right",
                    "aria-hidden": "true"
                  })
                ]),
                _: 1
              })
            ])
          ], 8, j1)) : Y("", !0)
        ]),
        _: 1
      }, 8, ["open", "anchor"]),
      B(Jn, {
        open: C.value,
        "onUpdate:open": K[18] || (K[18] = (F) => C.value = F),
        anchor: g.value,
        align: "right",
        width: 216
      }, {
        default: ae(() => [
          _.value ? (w(), N("div", {
            key: 0,
            class: "wf-row-menu",
            role: "menu",
            "aria-label": "Workflow actions",
            onClick: K[17] || (K[17] = Re(() => {
            }, ["stop"]))
          }, [
            e.folders.length ? (w(), N(ce, { key: 0 }, [
              K[30] || (K[30] = v("div", { class: "wf-row-menu-sec" }, "Move to folder", -1)),
              (w(!0), N(ce, null, Me(e.folders, (F) => (w(), N("button", {
                key: F.id,
                type: "button",
                class: "wf-row-menu-item",
                role: "menuitem",
                onClick: (se) => {
                  s("move-to-folder", _.value.id, F.id), q();
                }
              }, [
                v("span", {
                  class: _e(["wf-folder-dot", `wf-dot--${F.color}`]),
                  "aria-hidden": "true"
                }, null, 2),
                v("span", t0, j(F.name), 1),
                _.value.groupId === F.id ? (w(), ue(f(re), {
                  key: 0,
                  icon: "tabler:check",
                  class: "wf-menu-check",
                  "aria-hidden": "true"
                })) : Y("", !0)
              ], 8, e0))), 128)),
              v("button", {
                type: "button",
                class: "wf-row-menu-item",
                role: "menuitem",
                onClick: K[11] || (K[11] = (F) => {
                  s("move-to-folder", _.value.id, null), q();
                })
              }, [
                K[28] || (K[28] = v("span", {
                  class: "wf-folder-dot wf-dot--slate",
                  "aria-hidden": "true"
                }, null, -1)),
                K[29] || (K[29] = v("span", { class: "wf-menu-grow" }, "Uncategorized", -1)),
                _.value.groupId ? Y("", !0) : (w(), ue(f(re), {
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
            _.value.preview && _.value.preview.nodes.length ? (w(), N("button", {
              key: 1,
              type: "button",
              class: "wf-row-menu-item",
              role: "menuitem",
              onClick: K[12] || (K[12] = (F) => T(_.value.id, { currentTarget: g.value, stopPropagation() {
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
              onClick: K[13] || (K[13] = (F) => R(_.value.id, { currentTarget: g.value, stopPropagation() {
              } }))
            }, [
              B(f(re), {
                icon: "tabler:tag",
                "aria-hidden": "true"
              }),
              v("span", null, "Manage labels (" + j(_.value.labels.length) + ")", 1)
            ]),
            v("button", {
              type: "button",
              class: "wf-row-menu-item",
              role: "menuitem",
              onClick: K[14] || (K[14] = (F) => {
                s("share", _.value, g.value), q();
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
              disabled: !_.value.status.published || $.value === _.value.id,
              title: _.value.status.published ? "Download this Workflow as JSON" : "Publish this Workflow before exporting",
              onClick: K[15] || (K[15] = (F) => J(_.value))
            }, [
              B(f(re), {
                icon: "tabler:download",
                "aria-hidden": "true"
              }),
              v("span", null, j($.value === _.value.id ? "Exporting…" : "Export"), 1)
            ], 8, n0),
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
                s("ask-delete", _.value, g.value), q();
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
}), i0 = { class: "wf-cards-root" }, r0 = ["onClick", "onKeydown", "onDragover", "onDragleave", "onDrop"], s0 = ["title"], a0 = { class: "wf-group-count" }, l0 = { class: "wf-group-summary" }, u0 = ["aria-label", "onClick"], c0 = ["aria-label", "onClick"], d0 = {
  key: 1,
  class: "wf-cards-grid"
}, f0 = ["draggable", "onDragstart", "onClick"], p0 = { class: "wf-card-canvas" }, h0 = { class: "wf-card-canvas-badges" }, v0 = {
  key: 0,
  class: "wf-canvas-badge"
}, g0 = {
  key: 1,
  class: "wf-canvas-badge"
}, m0 = { class: "wf-canvas-badge" }, y0 = { class: "wf-card-body" }, w0 = { class: "wf-card-title-row" }, b0 = ["title"], k0 = ["title"], _0 = {
  key: 2,
  class: "wf-card-desc"
}, $0 = ["title"], E0 = ["title", "disabled", "onClick"], x0 = ["disabled", "onClick"], S0 = { key: 0 }, C0 = ["title"], N0 = {
  key: 0,
  class: "wf-card-runs-cnt"
}, I0 = ["aria-label"], M0 = { class: "wf-pop-head" }, T0 = { class: "wf-pop-title" }, O0 = { class: "wf-pop-sec" }, A0 = { class: "wf-pop-chips" }, R0 = ["onClick"], D0 = {
  key: 0,
  class: "wf-pop-empty"
}, P0 = {
  key: 0,
  class: "wf-pop-chips wf-pop-chips--scroll"
}, L0 = ["onClick"], B0 = ["onClick"], V0 = { class: "wf-menu-grow" }, F0 = ["disabled"], z0 = /* @__PURE__ */ Ce({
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
    function n(E) {
      return E === "published" ? "success" : "warn";
    }
    const i = e, o = t, r = G(null), s = G(null), a = G(""), l = G(""), c = G(null), u = W({
      get: () => r.value !== null,
      set: (E) => {
        E || (r.value = null, s.value = null);
      }
    }), d = G(null), p = G(null), h = G(""), y = W({
      get: () => d.value !== null,
      set: (E) => {
        E || (d.value = null, p.value = null);
      }
    }), b = G(null), m = G(null);
    function x(E) {
      if (!E) return null;
      for (const A of i.sections) {
        const P = A.rows.find((q) => q.id === E);
        if (P) return P;
      }
      return null;
    }
    const S = W(() => x(r.value)), $ = W(() => x(d.value)), g = W(() => {
      const E = S.value;
      if (!E) return [];
      const A = new Set(E.labels.map((q) => q.toLowerCase())), P = a.value.trim().toLowerCase();
      return i.allLabels.filter((q) => !A.has(q.toLowerCase()) && (!P || q.toLowerCase().includes(P))).slice(0, 14);
    });
    function C(E) {
      if (!E.rows.length) return "Empty — drop workflows here";
      const A = E.rows.filter((q) => q.status.published).length, P = E.rows.length - A;
      return [A > 0 ? `${A} published` : "", P > 0 ? `${P} draft` : ""].filter(Boolean).join(" · ");
    }
    function _(E, A) {
      if (A.stopPropagation(), d.value = null, r.value === E) {
        r.value = null;
        return;
      }
      r.value = E, s.value = A.currentTarget instanceof HTMLElement ? A.currentTarget : null, a.value = "", Ue(() => {
        const P = c.value?.$el;
        P instanceof HTMLInputElement && P.focus();
      });
    }
    async function L(E, A) {
      l.value = E, o("label-error", "");
      try {
        const P = await Wl(E, A);
        o("labels-saved", E, P);
      } catch (P) {
        o("label-error", We(P, "Couldn’t update labels."));
      } finally {
        l.value = "";
      }
    }
    async function M(E, A) {
      const P = A ?? a.value, q = Bn(E.labels), J = fp(q, P);
      A || (a.value = ""), J !== q && await L(E.id, J);
    }
    async function D(E, A) {
      await L(E.id, pp(Bn(E.labels), A));
    }
    function R(E, A) {
      if (A.stopPropagation(), r.value = null, d.value === E) {
        d.value = null;
        return;
      }
      d.value = E, p.value = A.currentTarget instanceof HTMLElement ? A.currentTarget : null;
    }
    async function V(E) {
      d.value = null, h.value = E.id, o("export-error", "");
      try {
        const A = await jl(E.id);
        Xr(Gl(E.title), A);
      } catch (A) {
        o("export-error", We(A, "Couldn’t export this Workflow."));
      } finally {
        h.value = "";
      }
    }
    function T(E, A) {
      i.draggable && (b.value = E, A.dataTransfer?.setData("text/plain", E));
    }
    function Z() {
      b.value = null, m.value = null;
    }
    function k(E, A) {
      !i.draggable || !b.value || (A.preventDefault(), m.value = E);
    }
    function I(E, A) {
      if (!i.draggable || E === void 0) return;
      A.preventDefault();
      const P = b.value || A.dataTransfer?.getData("text/plain") || "";
      b.value = null, m.value = null, P && o("move-to-folder", P, E);
    }
    return (E, A) => (w(), N(ce, null, [
      v("div", i0, [
        (w(!0), N(ce, null, Me(e.sections, (P) => (w(), N("section", {
          key: P.key,
          class: "wf-cards-section"
        }, [
          e.showHeaders ? (w(), N("div", {
            key: 0,
            class: _e(["wf-cards-group-head", {
              "is-collapsed": e.collapsedKeys.has(P.key),
              "is-drag-over": m.value === P.key
            }]),
            role: "button",
            tabindex: "0",
            onClick: (q) => o("toggle-group", P.key),
            onKeydown: [
              nt(Re((q) => o("toggle-group", P.key), ["prevent"]), ["enter"]),
              nt(Re((q) => o("toggle-group", P.key), ["prevent"]), ["space"])
            ],
            onDragover: (q) => k(P.key, q),
            onDragleave: (q) => m.value === P.key && (m.value = null),
            onDrop: (q) => I(P.folderId, q)
          }, [
            B(f(re), {
              icon: "tabler:chevron-down",
              class: "wf-group-chev",
              "aria-hidden": "true"
            }),
            v("span", {
              class: _e(["wf-folder-dot", `wf-dot--${P.color}`]),
              "aria-hidden": "true"
            }, null, 2),
            v("span", {
              class: "wf-group-title",
              title: P.header
            }, j(P.header), 9, s0),
            v("span", a0, j(P.rows.length), 1),
            v("span", l0, j(C(P)), 1),
            P.editable && P.folderId ? (w(), N("span", {
              key: 0,
              class: "wf-group-actions",
              onClick: A[0] || (A[0] = Re(() => {
              }, ["stop"]))
            }, [
              v("button", {
                type: "button",
                class: "wf-group-act-btn",
                "aria-label": `Rename ${P.header}`,
                onClick: (q) => o("rename-folder", P.folderId)
              }, [
                B(f(re), {
                  icon: "tabler:pencil",
                  "aria-hidden": "true"
                }),
                A[15] || (A[15] = v("span", null, "Rename", -1))
              ], 8, u0),
              v("button", {
                type: "button",
                class: "wf-group-act-btn wf-group-act-btn--danger",
                "aria-label": `Delete ${P.header}`,
                onClick: (q) => o("delete-folder", P.folderId)
              }, [
                B(f(re), {
                  icon: "tabler:trash",
                  "aria-hidden": "true"
                })
              ], 8, c0)
            ])) : Y("", !0)
          ], 42, r0)) : Y("", !0),
          e.collapsedKeys.has(P.key) ? Y("", !0) : (w(), N("div", d0, [
            (w(!0), N(ce, null, Me(P.rows, (q) => (w(), N("article", {
              key: q.id,
              class: _e(["wf-card", {
                "kx-row-deleting": !!q.deleting_at,
                "is-dragging": b.value === q.id
              }]),
              draggable: e.draggable && !q.deleting_at,
              onDragstart: (J) => T(q.id, J),
              onDragend: Z,
              onClick: (J) => !q.deleting_at && o("open", q.id)
            }, [
              v("div", p0, [
                v("div", h0, [
                  q.groupName && !e.showHeaders ? (w(), N("span", v0, [
                    v("span", {
                      class: _e(["wf-folder-dot", `wf-dot--${q.groupColor}`]),
                      "aria-hidden": "true"
                    }, null, 2),
                    v("span", null, j(q.groupName), 1)
                  ])) : (w(), N("span", g0, j(q.updated), 1)),
                  v("span", m0, j(q.steps) + " step" + j(q.steps === 1 ? "" : "s"), 1)
                ]),
                B(mp, {
                  preview: q.preview,
                  width: 420,
                  height: 132,
                  "top-pad": 32,
                  lazy: "",
                  "run-tone": q.lastRun.present ? q.lastRun.tone : ""
                }, null, 8, ["preview", "run-tone"])
              ]),
              v("div", y0, [
                v("div", w0, [
                  v("span", {
                    class: "wf-card-title",
                    title: q.title
                  }, j(q.title), 9, b0),
                  B(f($t), {
                    class: "wf-status-tag",
                    severity: n(q.status.tone)
                  }, {
                    default: ae(() => [
                      q.status.hasDraft && q.status.published ? (w(), ue(f(re), {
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
                q.deleting_at ? (w(), ue(gp, {
                  key: 0,
                  state: q,
                  inline: ""
                }, null, 8, ["state"])) : q.description ? (w(), N("p", {
                  key: 1,
                  class: "wf-card-desc",
                  title: q.description
                }, j(q.description), 9, k0)) : q.subline ? (w(), N("p", _0, j(q.subline), 1)) : Y("", !0),
                v("div", {
                  class: "wf-labels-cell wf-card-tags",
                  onClick: A[1] || (A[1] = Re(() => {
                  }, ["stop"]))
                }, [
                  (w(!0), N(ce, null, Me(q.labels, (J, le) => (w(), N("span", {
                    key: J,
                    class: _e(["wf-label-chip", le >= 2 && "wf-label-chip--overflow"])
                  }, [
                    v("span", {
                      class: "wf-label-chip-text",
                      title: J
                    }, j(J), 9, $0)
                  ], 2))), 128)),
                  q.labels.length > 2 ? (w(), N("button", {
                    key: 0,
                    type: "button",
                    class: "wf-label-more",
                    title: q.labels.slice(2).join(", "),
                    disabled: !!q.deleting_at || l.value === q.id,
                    onClick: Re((J) => _(q.id, J), ["stop"])
                  }, "+" + j(q.labels.length - 2), 9, E0)) : (w(), N("button", {
                    key: 1,
                    type: "button",
                    class: _e(["wf-label-add-inline", { "wf-label-add-inline--empty": !q.labels.length }]),
                    disabled: !!q.deleting_at || l.value === q.id,
                    onClick: Re((J) => _(q.id, J), ["stop"])
                  }, [
                    B(f(re), {
                      icon: "tabler:plus",
                      "aria-hidden": "true"
                    }),
                    q.labels.length ? Y("", !0) : (w(), N("span", S0, "Label"))
                  ], 10, x0))
                ])
              ]),
              v("div", {
                class: "wf-card-foot",
                onClick: A[2] || (A[2] = Re(() => {
                }, ["stop"]))
              }, [
                v("span", {
                  class: _e(["wf-card-run", `wf-card-run--${q.lastRun.present ? q.lastRun.tone : "none"}`]),
                  title: q.lastRun.title
                }, [
                  B(f(re), {
                    icon: q.lastRun.icon,
                    "aria-hidden": "true"
                  }, null, 8, ["icon"]),
                  v("span", null, j(q.lastRun.label), 1),
                  q.runs > 0 ? (w(), N("span", N0, "· " + j(q.runs) + " run" + j(q.runs === 1 ? "" : "s"), 1)) : Y("", !0)
                ], 10, C0),
                B(f(we), {
                  class: "wf-row-menu-btn",
                  disabled: !!q.deleting_at,
                  text: "",
                  rounded: "",
                  severity: "secondary",
                  "aria-label": `Actions for ${q.title}`,
                  onClick: Re((J) => R(q.id, J), ["stop"])
                }, {
                  default: ae(() => [
                    B(f(re), {
                      icon: "tabler:dots-vertical",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }, 8, ["disabled", "aria-label", "onClick"])
              ])
            ], 42, f0))), 128))
          ]))
        ]))), 128))
      ]),
      B(Jn, {
        open: u.value,
        "onUpdate:open": A[8] || (A[8] = (P) => u.value = P),
        anchor: s.value,
        align: "left",
        width: 310
      }, {
        default: ae(() => [
          S.value ? (w(), N("div", {
            key: 0,
            class: "wf-popover",
            role: "dialog",
            "aria-label": `Labels for ${S.value.title}`,
            onClick: A[7] || (A[7] = Re(() => {
            }, ["stop"]))
          }, [
            v("div", M0, [
              v("span", T0, j(S.value.title), 1),
              v("button", {
                type: "button",
                class: "wf-pop-close",
                "aria-label": "Close labels",
                onClick: A[3] || (A[3] = (P) => u.value = !1)
              }, "×")
            ]),
            v("div", O0, "Assigned (" + j(S.value.labels.length) + ")", 1),
            v("div", A0, [
              (w(!0), N(ce, null, Me(S.value.labels, (P) => (w(), N("span", {
                key: P,
                class: "wf-pop-chip is-selected"
              }, [
                v("span", null, j(P), 1),
                v("button", {
                  type: "button",
                  class: "wf-pop-chip-rm",
                  onClick: (q) => D(S.value, P)
                }, "×", 8, R0)
              ]))), 128)),
              S.value.labels.length ? Y("", !0) : (w(), N("span", D0, "No labels assigned"))
            ]),
            A[16] || (A[16] = v("div", { class: "wf-pop-sec" }, "Add label", -1)),
            B(f(ct), {
              ref_key: "labelInputRef",
              ref: c,
              modelValue: a.value,
              "onUpdate:modelValue": A[4] || (A[4] = (P) => a.value = P),
              class: "wf-pop-input",
              type: "text",
              placeholder: "Type label and press Enter…",
              onKeydown: [
                A[5] || (A[5] = nt(Re((P) => M(S.value), ["stop", "prevent"]), ["enter"])),
                A[6] || (A[6] = nt(Re((P) => u.value = !1, ["stop"]), ["escape"]))
              ]
            }, null, 8, ["modelValue"]),
            g.value.length ? (w(), N("div", P0, [
              (w(!0), N(ce, null, Me(g.value, (P) => (w(), N("button", {
                key: P,
                type: "button",
                class: "wf-pop-chip",
                onClick: (q) => M(S.value, P)
              }, "+ " + j(P), 9, L0))), 128))
            ])) : Y("", !0)
          ], 8, I0)) : Y("", !0)
        ]),
        _: 1
      }, 8, ["open", "anchor"]),
      B(Jn, {
        open: y.value,
        "onUpdate:open": A[14] || (A[14] = (P) => y.value = P),
        anchor: p.value,
        align: "right",
        width: 216
      }, {
        default: ae(() => [
          $.value ? (w(), N("div", {
            key: 0,
            class: "wf-row-menu",
            role: "menu",
            "aria-label": "Workflow actions",
            onClick: A[13] || (A[13] = Re(() => {
            }, ["stop"]))
          }, [
            e.folders.length ? (w(), N(ce, { key: 0 }, [
              A[19] || (A[19] = v("div", { class: "wf-row-menu-sec" }, "Move to folder", -1)),
              (w(!0), N(ce, null, Me(e.folders, (P) => (w(), N("button", {
                key: P.id,
                type: "button",
                class: "wf-row-menu-item",
                role: "menuitem",
                onClick: (q) => {
                  o("move-to-folder", $.value.id, P.id), y.value = !1;
                }
              }, [
                v("span", {
                  class: _e(["wf-folder-dot", `wf-dot--${P.color}`]),
                  "aria-hidden": "true"
                }, null, 2),
                v("span", V0, j(P.name), 1),
                $.value.groupId === P.id ? (w(), ue(f(re), {
                  key: 0,
                  icon: "tabler:check",
                  class: "wf-menu-check",
                  "aria-hidden": "true"
                })) : Y("", !0)
              ], 8, B0))), 128)),
              v("button", {
                type: "button",
                class: "wf-row-menu-item",
                role: "menuitem",
                onClick: A[9] || (A[9] = (P) => {
                  o("move-to-folder", $.value.id, null), y.value = !1;
                })
              }, [
                A[17] || (A[17] = v("span", {
                  class: "wf-folder-dot wf-dot--slate",
                  "aria-hidden": "true"
                }, null, -1)),
                A[18] || (A[18] = v("span", { class: "wf-menu-grow" }, "Uncategorized", -1)),
                $.value.groupId ? Y("", !0) : (w(), ue(f(re), {
                  key: 0,
                  icon: "tabler:check",
                  class: "wf-menu-check",
                  "aria-hidden": "true"
                }))
              ]),
              A[20] || (A[20] = v("div", {
                class: "wf-row-menu-sep",
                role: "separator"
              }, null, -1))
            ], 64)) : Y("", !0),
            v("button", {
              type: "button",
              class: "wf-row-menu-item",
              role: "menuitem",
              onClick: A[10] || (A[10] = (P) => {
                o("share", $.value, p.value), y.value = !1;
              })
            }, [
              B(f(re), {
                icon: "tabler:share",
                "aria-hidden": "true"
              }),
              A[21] || (A[21] = v("span", null, "Share", -1))
            ]),
            A[23] || (A[23] = v("div", {
              class: "wf-row-menu-sep",
              role: "separator"
            }, null, -1)),
            v("button", {
              type: "button",
              class: "wf-row-menu-item",
              role: "menuitem",
              disabled: !$.value.status.published || h.value === $.value.id,
              onClick: A[11] || (A[11] = (P) => V($.value))
            }, [
              B(f(re), {
                icon: "tabler:download",
                "aria-hidden": "true"
              }),
              v("span", null, j(h.value === $.value.id ? "Exporting…" : "Export"), 1)
            ], 8, F0),
            A[24] || (A[24] = v("div", {
              class: "wf-row-menu-sep",
              role: "separator"
            }, null, -1)),
            v("button", {
              type: "button",
              class: "wf-row-menu-item wf-row-menu-item--danger",
              role: "menuitem",
              onClick: A[12] || (A[12] = (P) => {
                o("ask-delete", $.value, p.value), y.value = !1;
              })
            }, [
              B(f(re), {
                icon: "tabler:trash",
                "aria-hidden": "true"
              }),
              A[22] || (A[22] = v("span", null, "Delete", -1))
            ])
          ])) : Y("", !0)
        ]),
        _: 1
      }, 8, ["open", "anchor"])
    ], 64));
  }
}), H0 = { class: "kx-modal-head-icon" }, U0 = { class: "kx-modal-body" }, q0 = { class: "kx-field" }, W0 = { class: "kx-field" }, j0 = /* @__PURE__ */ Ce({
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
        const { flowId: b } = await ub(y);
        i("open", b);
      } catch (b) {
        s.value = We(b, "Couldn’t import this Workflow.");
      } finally {
        r.value = !1;
      }
    }
    return (h, y) => (w(), ue(f(Ht), {
      visible: e.open,
      modal: !0,
      "dismissable-mask": !0,
      class: "kx-modal",
      pt: c,
      "aria-label": "Import Workflow",
      "onUpdate:visible": u
    }, {
      header: ae(() => [
        v("span", H0, [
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
      footer: ae(() => [
        B(f(we), {
          severity: "secondary",
          text: "",
          onClick: y[1] || (y[1] = (b) => i("close"))
        }, {
          default: ae(() => [...y[4] || (y[4] = [
            me("Cancel", -1)
          ])]),
          _: 1
        }),
        B(f(we), {
          disabled: r.value,
          loading: r.value,
          onClick: p
        }, {
          default: ae(() => [
            r.value ? Y("", !0) : (w(), ue(f(re), {
              key: 0,
              icon: "tabler:file-import",
              "aria-hidden": "true"
            })),
            y[5] || (y[5] = v("span", null, "Import", -1))
          ]),
          _: 1
        }, 8, ["disabled", "loading"])
      ]),
      default: ae(() => [
        v("div", U0, [
          v("div", q0, [
            B(f(Hw), {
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
                B(f(re), {
                  icon: "tabler:upload",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 512)
          ]),
          v("div", W0, [
            y[3] || (y[3] = v("label", { class: "kx-field-lbl" }, "Exported Workflow JSON", -1)),
            B(f(Hl), {
              modelValue: o.value,
              "onUpdate:modelValue": y[0] || (y[0] = (b) => o.value = b),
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
function G0(e, t = "Workflow") {
  return {
    resource_id: e,
    access_url: `/api/v1/component-access/grants/${encodeURIComponent(e)}`,
    share_url: `/api/v1/component-access/share/${encodeURIComponent(e)}`,
    title: t.trim() || "Workflow"
  };
}
async function yp(e, t, n, i, o) {
  if (e.innerHTML = "", !customElements.get(Rs))
    try {
      await Wr(Rs, { timeoutMs: 8e3 });
    } catch (p) {
      const h = p instanceof Error && p.message ? p.message : "Could not load sharing dialog.";
      return o?.(h), i(), null;
    }
  const r = document.createElement(Rs);
  r.setAttribute("config", JSON.stringify(G0(t, n))), r.style.display = "block";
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
const Y0 = {
  key: 0,
  class: "wf-active-filters",
  role: "region",
  "aria-label": "Active filters"
}, X0 = {
  key: 0,
  class: "wf-af-pill"
}, K0 = ["aria-label", "onClick"], Z0 = { class: "kx-modal-head-icon" }, J0 = {
  class: "kx-modal-head-text",
  style: { flex: "1" }
}, Q0 = { class: "kx-modal-head-title" }, ek = { class: "kx-modal-body" }, tk = { class: "kx-field" }, nk = { class: "kx-field" }, ok = {
  class: "wf-color-picker",
  role: "radiogroup",
  "aria-label": "Folder color"
}, ik = ["aria-label", "aria-checked", "onClick"], rk = { class: "kx-modal-head-icon" }, sk = { class: "kx-modal-body" }, ak = { class: "kx-field" }, lk = { class: "kx-field" }, uk = {
  key: 0,
  class: "wf-create-place"
}, ck = { class: "kx-modal-head-icon wf-del-icon" }, dk = { class: "kx-modal-body" }, fk = { class: "wf-del-note" }, pk = {
  key: 1,
  role: "status",
  "aria-label": "Loading Workflows"
}, hk = {
  class: "wf-list-skeleton",
  "aria-hidden": "true"
}, vk = {
  key: 2,
  class: "kx-empty",
  role: "alert"
}, gk = { class: "kx-empty-sub" }, mk = {
  key: 3,
  class: "kx-empty"
}, yk = { class: "kx-empty-ico" }, wk = {
  key: 4,
  class: "kx-empty"
}, bk = { class: "kx-empty-ico" }, kk = { class: "kx-empty-sub" }, fc = "kickside.workflows.collapsedGroups", _k = /* @__PURE__ */ Ce({
  __name: "WorkflowList",
  emits: ["open"],
  setup(e, { emit: t }) {
    const n = t, i = zf(), o = W(() => {
      const ge = i.value || {};
      return (typeof ge.parentId == "string" ? ge.parentId : "").trim();
    });
    function r() {
      try {
        const ge = localStorage.getItem(fc);
        if (!ge) return /* @__PURE__ */ new Set();
        const ie = JSON.parse(ge);
        return Array.isArray(ie) ? new Set(ie.map(String)) : /* @__PURE__ */ new Set();
      } catch {
        return /* @__PURE__ */ new Set();
      }
    }
    function s(ge) {
      try {
        localStorage.setItem(fc, JSON.stringify([...ge]));
      } catch {
      }
    }
    const a = G([]), l = G([]), c = G(!0), u = G(""), d = G(!1), p = W(() => c.value && a.value.length === 0), h = G(""), y = G(""), b = G(""), m = G([]), x = G(null), S = G("folder"), $ = G("list"), g = G(r()), C = G(""), _ = G(""), L = G(!1), M = G(!1), D = G(!1), R = G(!1), V = G(null), T = G(""), Z = G("coral"), k = G(!1), I = ["coral", "blue", "emerald", "amber", "violet", "slate"], E = G(null), A = G(null), P = G(null), q = G(null), J = G(null);
    let le = 0;
    function de(ge = null) {
      le += 1;
      const ie = P.value?.getRootNode();
      q.value = ie?.activeElement instanceof HTMLElement ? ie.activeElement : null, J.value = ge;
    }
    async function ee() {
      const ge = le, ie = q.value, ve = J.value;
      await Ue();
      const Ke = P.value?.getRootNode();
      await dp({
        root: Ke ?? null,
        target: ie,
        fallback: ve,
        isCurrent: () => ge === le
      }) && (le += 1, q.value = null, J.value = null);
    }
    const oe = new Eb({
      createWorkflow: (ge, ie) => Ew(ge, ie),
      applyScaffold: (ge) => ep(ge, Cb()).then(() => {
      }),
      setLabels: (ge, ie) => Wl(ge, ie).then(() => {
      }),
      deleteWorkflow: (ge) => Ju(ge)
    }), ne = W(() => yb(a.value)), Q = W(() => _b(ne.value)), K = W(() => {
      const ge = /* @__PURE__ */ new Map();
      for (const ie of ne.value)
        for (const ve of ie.labels) {
          const Ke = ve.toLowerCase(), Je = ge.get(Ke);
          Je ? Je.count += 1 : ge.set(Ke, { label: ve, count: 1 });
        }
      return [...ge.values()].sort((ie, ve) => ve.count - ie.count || ie.label.localeCompare(ve.label, void 0, { sensitivity: "base" }));
    }), F = W(() => {
      const ge = b.value.trim().toLowerCase();
      return ne.value.filter((ie) => {
        if (x.value && ie.status.filterKey !== x.value) return !1;
        if (m.value.length > 0) {
          const ve = new Set(ie.labels.map((Ke) => Ke.toLowerCase()));
          for (const Ke of m.value)
            if (!ve.has(Ke.toLowerCase())) return !1;
        }
        return !(ge && !`${ie.title} ${ie.description} ${ie.groupName} ${ie.labels.join(" ")} ${ie.id}`.toLowerCase().includes(ge));
      });
    }), se = W(() => !!x.value || m.value.length > 0);
    function ye(ge) {
      if (!ge.length) return "Empty — drop workflows here";
      const ie = ge.filter((Ke) => Ke.status.published).length, ve = ge.length - ie;
      return [ie > 0 ? `${ie} published` : "", ve > 0 ? `${ve} draft` : ""].filter(Boolean).join(" · ");
    }
    const Te = W(() => {
      if (S.value === "flat")
        return [{
          key: "__flat__",
          folderId: void 0,
          header: "",
          color: "slate",
          empty: !1,
          editable: !1,
          rows: F.value
        }];
      if (S.value === "folder") {
        const ge = !b.value.trim() && !se.value;
        return wb(F.value, l.value, ge);
      }
      return S.value === "status" ? bb(F.value) : $b(F.value).map((ge) => ({
        key: `label:${ge.key}`,
        folderId: void 0,
        header: ge.header,
        color: ge.key === Za ? "slate" : "coral",
        empty: ge.key === Za,
        editable: !1,
        rows: ge.rows
      }));
    }), be = W(() => !(S.value === "flat" || S.value === "folder" && l.value.length === 0)), xe = W(() => {
      if (!be.value)
        return F.value.map((ie) => ({ kind: "row", key: ie.id, row: ie }));
      const ge = [];
      for (const ie of Te.value) {
        const ve = g.value.has(ie.key);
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
    }), U = W(() => a.value.length);
    function H(ge) {
      const ie = new Set(g.value);
      ie.has(ge) ? ie.delete(ge) : ie.add(ge), g.value = ie, s(ie);
    }
    function O(ge, ie) {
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
        await ww(ge, ie);
      } catch (Je) {
        a.value = Ke, h.value = We(Je, "Couldn’t move this Workflow.");
      }
    }
    function X() {
      de(), V.value = null, T.value = "", Z.value = "coral", h.value = "", R.value = !0;
    }
    function pe(ge) {
      const ie = l.value.find((ve) => ve.id === ge);
      ie && (de(), V.value = ie.id, T.value = ie.name, Z.value = ie.color, h.value = "", R.value = !0);
    }
    function $e() {
      R.value = !1, ee();
    }
    async function Ie() {
      const ge = T.value.trim();
      if (!(!ge || k.value)) {
        k.value = !0, h.value = "";
        try {
          if (V.value) {
            const ie = await bw(V.value, { name: ge, color: Z.value });
            l.value = l.value.map((ve) => ve.id === ie.id ? { ...ve, ...ie } : ve), a.value = a.value.map(
              (ve) => ve.group_id === ie.id ? { ...ve, group_name: ie.name, group_color: ie.color } : ve
            );
          } else {
            const ie = await kw(ge, Z.value);
            l.value = [...l.value, ie], S.value = "folder";
          }
          R.value = !1;
        } catch (ie) {
          h.value = We(ie, "Couldn’t save folder.");
        } finally {
          k.value = !1;
        }
      }
    }
    async function ke(ge) {
      h.value = "";
      try {
        await _w(ge), l.value = l.value.filter((ie) => ie.id !== ge), a.value = a.value.map(
          (ie) => ie.group_id === ge ? { ...ie, group_id: null, group_name: void 0, group_color: void 0 } : ie
        );
      } catch (ie) {
        h.value = We(ie, "Couldn’t delete folder.");
      }
    }
    function Oe() {
      x.value = null, m.value = [];
    }
    function De(ge) {
      m.value = m.value.filter((ie) => ie.toLowerCase() !== ge.toLowerCase());
    }
    const Ve = dw();
    async function lt() {
      const ge = Ve();
      c.value = !0, u.value = "";
      try {
        const ie = await Ll({ includeInterfaces: !1, includePreviews: !0, limit: 100 });
        if (!ge()) return;
        a.value = ie, d.value = !0;
        const ve = await $w().catch(() => null);
        ge() && ve && (l.value = ve.groups);
      } catch (ie) {
        ge() && (u.value = We(ie, "Couldn’t load your Workflows."));
      } finally {
        ge() && (c.value = !1);
      }
    }
    const ft = W(() => !!C.value.trim() && !L.value);
    function ho() {
      de(), C.value = "", _.value = "", h.value = "", M.value = !0;
    }
    function qn() {
      M.value = !1, ee(), oe.pendingDraftId && oe.abandon().then(lt);
    }
    async function xn() {
      if (!M.value || L.value) return;
      const ge = C.value.trim();
      if (!ge) {
        h.value = "Name your Workflow first.";
        return;
      }
      L.value = !0, h.value = "";
      try {
        const ie = await oe.create(ge, _.value, o.value || void 0);
        M.value = !1, n("open", ie, ge);
      } catch (ie) {
        h.value = We(ie, "Couldn’t create the Workflow.");
      } finally {
        L.value = !1;
      }
    }
    const un = G(null), cn = G(!1), dn = G(!1), vo = {
      header: { class: "kx-modal-head" },
      content: { style: "padding: 0" },
      footer: { class: "kx-modal-foot" }
    };
    function fs() {
      de(), D.value = !0;
    }
    function ps() {
      D.value = !1, ee();
    }
    function ki(ge) {
      const ie = Array.from(P.value?.querySelectorAll("button[aria-label]") ?? []).find((ve) => ve.getAttribute("aria-label") === `Actions for ${ge.title}`) ?? null;
      de(ie), dn.value = !1, un.value = ge;
    }
    function _i() {
      dn.value = !1, un.value = null, ee();
    }
    async function hs() {
      dn.value && (dn.value = !1, await Ue(), P.value?.querySelector('button[aria-label^="Actions for"]')?.focus(), le += 1, q.value = null, J.value = null);
    }
    async function vs() {
      const ge = un.value;
      if (!(!ge || cn.value)) {
        cn.value = !0, h.value = "";
        try {
          await Ju(ge.id), ms(ge.id), await lt(), dn.value = !0, un.value = null;
        } catch (ie) {
          h.value = We(ie, "Couldn’t delete this Workflow.");
        } finally {
          cn.value = !1;
        }
      }
    }
    let Rt = null, Sn = 0, Cn = !0;
    async function $i(ge) {
      const ie = Array.from(P.value?.querySelectorAll("button[aria-label]") ?? []).find((Je) => Je.getAttribute("aria-label") === `Actions for ${ge.title}`) ?? null;
      de(ie), Rt?.dispose(), Rt = null;
      const ve = ++Sn;
      if (E.value = ge, await Ue(), !Cn || ve !== Sn || !A.value) return;
      const Ke = await yp(A.value, ge.id, ge.title, gs, (Je) => {
        h.value = Je;
      });
      if (!Cn || ve !== Sn || !E.value) {
        Ke?.dispose();
        return;
      }
      Rt = Ke;
    }
    function gs() {
      Sn++, Rt?.dispose(), Rt = null, E.value = null, ee();
    }
    rt(() => {
      Cn = !1, Sn++, Rt?.dispose(), Rt = null;
    });
    function Ei(ge) {
      const ie = a.value.find((ve) => ve.id === ge);
      n("open", ge, ie?.title);
    }
    Hf(lt);
    const { acceptDeletion: ms } = ab(a, (ge) => ge.id, void 0, lt);
    return (ge, ie) => (w(), N("div", {
      ref_key: "rootEl",
      ref: P,
      class: "wf-list kx"
    }, [
      B(qb, {
        "total-count": d.value ? U.value : null,
        "filtered-count": d.value ? F.value.length : null,
        "label-counts": K.value,
        "label-vocab": Q.value,
        q: b.value,
        "onUpdate:q": ie[0] || (ie[0] = (ve) => b.value = ve),
        "selected-labels": m.value,
        "onUpdate:selectedLabels": ie[1] || (ie[1] = (ve) => m.value = ve),
        "status-filter": x.value,
        "onUpdate:statusFilter": ie[2] || (ie[2] = (ve) => x.value = ve),
        "group-by": S.value,
        "onUpdate:groupBy": ie[3] || (ie[3] = (ve) => S.value = ve),
        "view-mode": $.value,
        "onUpdate:viewMode": ie[4] || (ie[4] = (ve) => $.value = ve),
        onCreateFolder: X,
        onImport: fs,
        onCreate: ho
      }, null, 8, ["total-count", "filtered-count", "label-counts", "label-vocab", "q", "selected-labels", "status-filter", "group-by", "view-mode"]),
      se.value ? (w(), N("div", Y0, [
        ie[19] || (ie[19] = v("span", { class: "wf-af-label" }, "Active filters:", -1)),
        x.value ? (w(), N("span", X0, [
          v("span", null, "Status: " + j(x.value === "published" ? "Published" : x.value === "edits" ? "Draft edits" : "Draft"), 1),
          v("button", {
            type: "button",
            "aria-label": "Clear status filter",
            onClick: ie[5] || (ie[5] = (ve) => x.value = null)
          }, "×")
        ])) : Y("", !0),
        (w(!0), N(ce, null, Me(m.value, (ve) => (w(), N("span", {
          key: ve,
          class: "wf-af-pill"
        }, [
          v("span", null, "Label: " + j(ve), 1),
          v("button", {
            type: "button",
            "aria-label": `Remove label filter ${ve}`,
            onClick: (Ke) => De(ve)
          }, "×", 8, K0)
        ]))), 128)),
        v("button", {
          type: "button",
          class: "wf-af-clear",
          onClick: Oe
        }, "Clear all")
      ])) : Y("", !0),
      h.value ? (w(), ue(f(Xe), {
        key: 1,
        class: "wf-banner",
        severity: "error",
        onClose: ie[6] || (ie[6] = (ve) => h.value = "")
      }, {
        default: ae(() => [
          me(j(h.value), 1)
        ]),
        _: 1
      })) : Y("", !0),
      y.value ? (w(), ue(f(Xe), {
        key: 2,
        class: "wf-banner",
        severity: "error",
        onClose: ie[7] || (ie[7] = (ve) => y.value = "")
      }, {
        default: ae(() => [
          me(j(y.value), 1)
        ]),
        _: 1
      })) : Y("", !0),
      B(f(Ht), {
        visible: R.value,
        modal: !0,
        "dismissable-mask": !0,
        class: "kx-modal",
        pt: vo,
        "aria-label": V.value ? "Rename Folder" : "New Folder",
        "onUpdate:visible": ie[9] || (ie[9] = (ve) => {
          ve || $e();
        })
      }, {
        header: ae(() => [
          v("span", Z0, [
            B(f(re), {
              icon: "tabler:folder-plus",
              "aria-hidden": "true"
            })
          ]),
          v("div", J0, [
            v("div", Q0, j(V.value ? "Rename folder" : "New workflow folder"), 1),
            ie[20] || (ie[20] = v("div", { class: "kx-modal-head-sub" }, "Group related workflows together. Deleting a folder keeps its workflows.", -1))
          ])
        ]),
        footer: ae(() => [
          B(f(we), {
            severity: "secondary",
            text: "",
            onClick: $e
          }, {
            default: ae(() => [...ie[23] || (ie[23] = [
              me("Cancel", -1)
            ])]),
            _: 1
          }),
          B(f(we), {
            disabled: !T.value.trim() || k.value,
            loading: k.value,
            onClick: Ie
          }, {
            default: ae(() => [
              v("span", null, j(V.value ? "Save changes" : "Create folder"), 1)
            ]),
            _: 1
          }, 8, ["disabled", "loading"])
        ]),
        default: ae(() => [
          v("div", ek, [
            v("div", tk, [
              ie[21] || (ie[21] = v("label", { class: "kx-field-lbl" }, "Folder name", -1)),
              B(f(ct), {
                modelValue: T.value,
                "onUpdate:modelValue": ie[8] || (ie[8] = (ve) => T.value = ve),
                class: "kx-input",
                type: "text",
                placeholder: "e.g. Revenue & Deal Desk",
                "aria-label": "Folder name",
                autofocus: "",
                onKeydown: nt(Ie, ["enter"])
              }, null, 8, ["modelValue"])
            ]),
            v("div", nk, [
              ie[22] || (ie[22] = v("label", { class: "kx-field-lbl" }, "Color marker", -1)),
              v("div", ok, [
                (w(), N(ce, null, Me(I, (ve) => v("button", {
                  key: ve,
                  type: "button",
                  class: _e(["wf-color-opt", [`wf-dot--${ve}`, Z.value === ve && "is-selected"]]),
                  "aria-label": ve,
                  "aria-checked": Z.value === ve,
                  role: "radio",
                  onClick: (Ke) => Z.value = ve
                }, null, 10, ik)), 64))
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
        pt: vo,
        "aria-label": "New Workflow",
        "onUpdate:visible": ie[12] || (ie[12] = (ve) => {
          ve || qn();
        })
      }, {
        header: ae(() => [
          v("span", rk, [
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
        footer: ae(() => [
          B(f(we), {
            severity: "secondary",
            text: "",
            onClick: qn
          }, {
            default: ae(() => [...ie[28] || (ie[28] = [
              me("Cancel", -1)
            ])]),
            _: 1
          }),
          B(f(we), {
            disabled: !ft.value,
            loading: L.value,
            onClick: xn
          }, {
            default: ae(() => [
              L.value ? Y("", !0) : (w(), ue(f(re), {
                key: 0,
                icon: "tabler:check",
                "aria-hidden": "true"
              })),
              ie[29] || (ie[29] = v("span", null, "Create", -1))
            ]),
            _: 1
          }, 8, ["disabled", "loading"])
        ]),
        default: ae(() => [
          v("div", sk, [
            v("div", ak, [
              ie[25] || (ie[25] = v("label", { class: "kx-field-lbl" }, "Name", -1)),
              B(f(ct), {
                modelValue: C.value,
                "onUpdate:modelValue": ie[10] || (ie[10] = (ve) => C.value = ve),
                class: "kx-input",
                type: "text",
                placeholder: "Name your Workflow",
                "aria-label": "Workflow name",
                autofocus: "",
                onKeydown: nt(xn, ["enter"])
              }, null, 8, ["modelValue"])
            ]),
            v("div", lk, [
              ie[26] || (ie[26] = v("label", { class: "kx-field-lbl" }, [
                me("Label "),
                v("span", { class: "kx-field-opt" }, "optional")
              ], -1)),
              B(f(ct), {
                modelValue: _.value,
                "onUpdate:modelValue": ie[11] || (ie[11] = (ve) => _.value = ve),
                class: "kx-input",
                type: "text",
                placeholder: "e.g. sales",
                "aria-label": "Workflow label",
                onKeydown: nt(xn, ["enter"])
              }, null, 8, ["modelValue"])
            ]),
            o.value ? (w(), N("p", uk, [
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
      B(j0, {
        open: D.value,
        onClose: ps,
        onOpen: ie[13] || (ie[13] = (ve) => n("open", ve))
      }, null, 8, ["open"]),
      B(f(Ht), {
        visible: !!un.value,
        modal: !0,
        "dismissable-mask": !0,
        class: "kx-modal wf-del-modal",
        pt: vo,
        "aria-label": "Delete Workflow",
        "onUpdate:visible": ie[14] || (ie[14] = (ve) => {
          ve || _i();
        }),
        onAfterHide: hs
      }, {
        header: ae(() => [
          v("span", ck, [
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
        footer: ae(() => [
          B(f(we), {
            severity: "secondary",
            text: "",
            onClick: _i
          }, {
            default: ae(() => [...ie[33] || (ie[33] = [
              me("Cancel", -1)
            ])]),
            _: 1
          }),
          B(f(we), {
            severity: "danger",
            disabled: cn.value,
            loading: cn.value,
            onClick: vs
          }, {
            default: ae(() => [
              cn.value ? Y("", !0) : (w(), ue(f(re), {
                key: 0,
                icon: "tabler:trash",
                "aria-hidden": "true"
              })),
              ie[34] || (ie[34] = v("span", null, "Delete", -1))
            ]),
            _: 1
          }, 8, ["disabled", "loading"])
        ]),
        default: ae(() => [
          v("div", dk, [
            v("p", fk, [
              ie[31] || (ie[31] = me("Delete ", -1)),
              v("strong", null, j(un.value?.title), 1),
              ie[32] || (ie[32] = me("?", -1))
            ])
          ])
        ]),
        _: 1
      }, 8, ["visible"]),
      v("main", {
        class: _e(["kx-body", { "kx-body--state": !p.value && !F.value.length }])
      }, [
        u.value && a.value.length ? (w(), ue(f(Xe), {
          key: 0,
          class: "wf-banner",
          severity: "error"
        }, {
          default: ae(() => [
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
        p.value ? (w(), N("div", pk, [
          v("div", hk, [
            (w(), N(ce, null, Me(3, (ve) => v("div", {
              key: ve,
              class: "wf-list-skeleton-row"
            }, [
              B(f(Ku), {
                width: "2rem",
                height: "2rem",
                animation: "none"
              }),
              B(f(Ku), {
                width: "min(12rem, 45%)",
                height: "0.875rem",
                animation: "none"
              })
            ])), 64))
          ])
        ])) : u.value && !a.value.length ? (w(), N("div", vk, [
          ie[35] || (ie[35] = v("p", { class: "kx-empty-title" }, "Couldn’t load Workflows", -1)),
          v("p", gk, j(u.value), 1),
          B(f(we), {
            label: "Retry",
            onClick: lt
          })
        ])) : !F.value.length && !b.value.trim() && !se.value ? (w(), N("div", mk, [
          v("div", yk, [
            B(f(re), {
              icon: "tabler:route",
              "aria-hidden": "true"
            })
          ]),
          ie[36] || (ie[36] = v("p", { class: "kx-empty-title" }, "No Workflows yet", -1)),
          ie[37] || (ie[37] = v("p", { class: "kx-empty-sub" }, "Create a Workflow from typed Blocks, then publish it when it’s ready.", -1))
        ])) : F.value.length ? $.value === "cards" ? (w(), ue(z0, {
          key: 5,
          sections: Te.value,
          "collapsed-keys": g.value,
          folders: l.value,
          "all-labels": Q.value,
          draggable: S.value === "folder" && l.value.length > 0,
          "show-headers": be.value,
          onOpen: Ei,
          onLabelsSaved: O,
          onLabelError: ie[15] || (ie[15] = (ve) => y.value = ve),
          onExportError: ie[16] || (ie[16] = (ve) => h.value = ve),
          onShare: $i,
          onAskDelete: ki,
          onToggleGroup: H,
          onMoveToFolder: z,
          onRenameFolder: pe,
          onDeleteFolder: ke
        }, null, 8, ["sections", "collapsed-keys", "folders", "all-labels", "draggable", "show-headers"])) : (w(), ue(o0, {
          key: 6,
          items: xe.value,
          folders: l.value,
          "all-labels": Q.value,
          "show-folder-col": S.value !== "folder" && l.value.length > 0,
          draggable: S.value === "folder" && l.value.length > 0,
          onOpen: Ei,
          onLabelsSaved: O,
          onLabelError: ie[17] || (ie[17] = (ve) => y.value = ve),
          onExportError: ie[18] || (ie[18] = (ve) => h.value = ve),
          onShare: $i,
          onAskDelete: ki,
          onToggleGroup: H,
          onMoveToFolder: z,
          onRenameFolder: pe,
          onDeleteFolder: ke
        }, null, 8, ["items", "folders", "all-labels", "show-folder-col", "draggable"])) : (w(), N("div", wk, [
          v("div", bk, [
            B(f(re), {
              icon: "tabler:search",
              "aria-hidden": "true"
            })
          ]),
          ie[38] || (ie[38] = v("p", { class: "kx-empty-title" }, "No matching Workflows", -1)),
          v("p", kk, j(se.value ? "Try clearing one of your active status or label filters." : `Nothing matches "${b.value}".`), 1),
          se.value ? (w(), ue(f(we), {
            key: 0,
            severity: "secondary",
            outlined: "",
            label: "Clear filters",
            onClick: Oe
          })) : Y("", !0)
        ]))
      ], 2),
      E.value ? (w(), N("div", {
        key: 3,
        ref_key: "shareHost",
        ref: A
      }, null, 512)) : Y("", !0)
    ], 512));
  }
});
function Yo(e) {
  return Uf() ? (Zi(e), !0) : !1;
}
function Qt(e) {
  return typeof e == "function" ? e() : f(e);
}
const $k = typeof window < "u" && typeof document < "u", Ek = (e) => typeof e < "u", xk = Object.prototype.toString, Sk = (e) => xk.call(e) === "[object Object]", Ck = () => {
};
function Nk(e, t) {
  function n(...i) {
    return new Promise((o, r) => {
      Promise.resolve(e(() => t.apply(this, i), { fn: t, thisArg: this, args: i })).then(o).catch(r);
    });
  }
  return n;
}
const wp = (e) => e();
function Ik(e = wp) {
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
  return { isActive: aw(t), pause: n, resume: i, eventFilter: o };
}
function pc(e, t = !1, n = "Timeout") {
  return new Promise((i, o) => {
    setTimeout(t ? () => o(n) : i, e);
  });
}
function Mk(e, t, n = {}) {
  const {
    eventFilter: i = wp,
    ...o
  } = n;
  return Ne(
    e,
    Nk(
      i,
      t
    ),
    o
  );
}
function Xn(e, t, n = {}) {
  const {
    eventFilter: i,
    ...o
  } = n, { eventFilter: r, pause: s, resume: a, isActive: l } = Ik(i);
  return { stop: Mk(
    e,
    t,
    {
      ...o,
      eventFilter: r
    }
  ), pause: s, resume: a, isActive: l };
}
function Tk(e, t = {}) {
  if (!Dl(e))
    return rw(e);
  const n = Array.isArray(e.value) ? Array.from({ length: e.value.length }) : {};
  for (const i in e.value)
    n[i] = sw(() => ({
      get() {
        return e.value[i];
      },
      set(o) {
        var r;
        if ((r = Qt(t.replaceRef)) != null ? r : !0)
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
  function n(d, { flush: p = "sync", deep: h = !1, timeout: y, throwOnTimeout: b } = {}) {
    let m = null;
    const S = [new Promise(($) => {
      m = Ne(
        e,
        (g) => {
          d(g) !== t && (m?.(), $(g));
        },
        {
          flush: p,
          deep: h,
          immediate: !0
        }
      );
    })];
    return y != null && S.push(
      pc(y, b).then(() => Qt(e)).finally(() => m?.())
    ), Promise.race(S);
  }
  function i(d, p) {
    if (!Dl(d))
      return n((g) => g === d, p);
    const { flush: h = "sync", deep: y = !1, timeout: b, throwOnTimeout: m } = p ?? {};
    let x = null;
    const $ = [new Promise((g) => {
      x = Ne(
        [e, d],
        ([C, _]) => {
          t !== (C === _) && (x?.(), g(C));
        },
        {
          flush: h,
          deep: y,
          immediate: !0
        }
      );
    })];
    return b != null && $.push(
      pc(b, m).then(() => Qt(e)).finally(() => (x?.(), Qt(e)))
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
      return y.includes(d) || y.includes(Qt(d));
    }, p);
  }
  function c(d) {
    return u(1, d);
  }
  function u(d = 1, p) {
    let h = -1;
    return n(() => (h += 1, h >= d), p);
  }
  return Array.isArray(Qt(e)) ? {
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
function Ok(e) {
  var t;
  const n = Qt(e);
  return (t = n?.$el) != null ? t : n;
}
const bp = $k ? window : void 0;
function kp(...e) {
  let t, n, i, o;
  if (typeof e[0] == "string" || Array.isArray(e[0]) ? ([n, i, o] = e, t = bp) : [t, n, i, o] = e, !t)
    return Ck;
  Array.isArray(n) || (n = [n]), Array.isArray(i) || (i = [i]);
  const r = [], s = () => {
    r.forEach((u) => u()), r.length = 0;
  }, a = (u, d, p, h) => (u.addEventListener(d, p, h), () => u.removeEventListener(d, p, h)), l = Ne(
    () => [Ok(t), Qt(o)],
    ([u, d]) => {
      if (s(), !u)
        return;
      const p = Sk(d) ? { ...d } : d;
      r.push(
        ...n.flatMap((h) => i.map((y) => a(u, h, y, p)))
      );
    },
    { immediate: !0, flush: "post" }
  ), c = () => {
    l(), s();
  };
  return Yo(c), c;
}
function Ak(e) {
  return typeof e == "function" ? e : typeof e == "string" ? (t) => t.key === e : Array.isArray(e) ? (t) => e.includes(t.key) : () => !0;
}
function hc(...e) {
  let t, n, i = {};
  e.length === 3 ? (t = e[0], n = e[1], i = e[2]) : e.length === 2 ? typeof e[1] == "object" ? (t = !0, n = e[0], i = e[1]) : (t = e[0], n = e[1]) : (t = !0, n = e[0]);
  const {
    target: o = bp,
    eventName: r = "keydown",
    passive: s = !1,
    dedupe: a = !1
  } = i, l = Ak(t);
  return kp(o, r, (u) => {
    u.repeat && Qt(a) || l(u) && n(u);
  }, s);
}
function Rk(e) {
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
    shouldEmit: p
  } = i, h = Un(), y = n || h?.emit || ((o = h?.$emit) == null ? void 0 : o.bind(h)) || ((s = (r = h?.proxy) == null ? void 0 : r.$emit) == null ? void 0 : s.bind(h?.proxy));
  let b = c;
  t || (t = "modelValue"), b = b || `update:${t.toString()}`;
  const m = ($) => a ? typeof a == "function" ? a($) : Rk($) : $, x = () => Ek(e[t]) ? m(e[t]) : d, S = ($) => {
    p ? p($) && y(b, $) : y(b, $);
  };
  if (l) {
    const $ = x(), g = G($);
    let C = !1;
    return Ne(
      () => e[t],
      (_) => {
        C || (C = !0, g.value = m(_), Ue(() => C = !1));
      }
    ), Ne(
      g,
      (_) => {
        !C && (_ !== e[t] || u) && S(_);
      },
      { deep: u }
    ), g;
  } else
    return W({
      get() {
        return x();
      },
      set($) {
        S($);
      }
    });
}
var Dk = { value: () => {
} };
function Kr() {
  for (var e = 0, t = arguments.length, n = {}, i; e < t; ++e) {
    if (!(i = arguments[e] + "") || i in n || /[\s.]/.test(i))
      throw new Error("illegal type: " + i);
    n[i] = [];
  }
  return new er(n);
}
function er(e) {
  this._ = e;
}
function Pk(e, t) {
  return e.trim().split(/^|\s+/).map(function(n) {
    var i = "", o = n.indexOf(".");
    if (o >= 0 && (i = n.slice(o + 1), n = n.slice(0, o)), n && !t.hasOwnProperty(n))
      throw new Error("unknown type: " + n);
    return { type: n, name: i };
  });
}
er.prototype = Kr.prototype = {
  constructor: er,
  on: function(e, t) {
    var n = this._, i = Pk(e + "", n), o, r = -1, s = i.length;
    if (arguments.length < 2) {
      for (; ++r < s; )
        if ((o = (e = i[r]).type) && (o = Lk(n[o], e.name)))
          return o;
      return;
    }
    if (t != null && typeof t != "function")
      throw new Error("invalid callback: " + t);
    for (; ++r < s; )
      if (o = (e = i[r]).type)
        n[o] = vc(n[o], e.name, t);
      else if (t == null)
        for (o in n)
          n[o] = vc(n[o], e.name, null);
    return this;
  },
  copy: function() {
    var e = {}, t = this._;
    for (var n in t)
      e[n] = t[n].slice();
    return new er(e);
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
function Lk(e, t) {
  for (var n = 0, i = e.length, o; n < i; ++n)
    if ((o = e[n]).name === t)
      return o.value;
}
function vc(e, t, n) {
  for (var i = 0, o = e.length; i < o; ++i)
    if (e[i].name === t) {
      e[i] = Dk, e = e.slice(0, i).concat(e.slice(i + 1));
      break;
    }
  return n != null && e.push({ name: t, value: n }), e;
}
var tl = "http://www.w3.org/1999/xhtml";
const gc = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: tl,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};
function Zr(e) {
  var t = e += "", n = t.indexOf(":");
  return n >= 0 && (t = e.slice(0, n)) !== "xmlns" && (e = e.slice(n + 1)), gc.hasOwnProperty(t) ? { space: gc[t], local: e } : e;
}
function Bk(e) {
  return function() {
    var t = this.ownerDocument, n = this.namespaceURI;
    return n === tl && t.documentElement.namespaceURI === tl ? t.createElement(e) : t.createElementNS(n, e);
  };
}
function Vk(e) {
  return function() {
    return this.ownerDocument.createElementNS(e.space, e.local);
  };
}
function _p(e) {
  var t = Zr(e);
  return (t.local ? Vk : Bk)(t);
}
function Fk() {
}
function Yl(e) {
  return e == null ? Fk : function() {
    return this.querySelector(e);
  };
}
function zk(e) {
  typeof e != "function" && (e = Yl(e));
  for (var t = this._groups, n = t.length, i = new Array(n), o = 0; o < n; ++o)
    for (var r = t[o], s = r.length, a = i[o] = new Array(s), l, c, u = 0; u < s; ++u)
      (l = r[u]) && (c = e.call(l, l.__data__, u, r)) && ("__data__" in l && (c.__data__ = l.__data__), a[u] = c);
  return new wt(i, this._parents);
}
function Hk(e) {
  return e == null ? [] : Array.isArray(e) ? e : Array.from(e);
}
function Uk() {
  return [];
}
function $p(e) {
  return e == null ? Uk : function() {
    return this.querySelectorAll(e);
  };
}
function qk(e) {
  return function() {
    return Hk(e.apply(this, arguments));
  };
}
function Wk(e) {
  typeof e == "function" ? e = qk(e) : e = $p(e);
  for (var t = this._groups, n = t.length, i = [], o = [], r = 0; r < n; ++r)
    for (var s = t[r], a = s.length, l, c = 0; c < a; ++c)
      (l = s[c]) && (i.push(e.call(l, l.__data__, c, s)), o.push(l));
  return new wt(i, o);
}
function Ep(e) {
  return function() {
    return this.matches(e);
  };
}
function xp(e) {
  return function(t) {
    return t.matches(e);
  };
}
var jk = Array.prototype.find;
function Gk(e) {
  return function() {
    return jk.call(this.children, e);
  };
}
function Yk() {
  return this.firstElementChild;
}
function Xk(e) {
  return this.select(e == null ? Yk : Gk(typeof e == "function" ? e : xp(e)));
}
var Kk = Array.prototype.filter;
function Zk() {
  return Array.from(this.children);
}
function Jk(e) {
  return function() {
    return Kk.call(this.children, e);
  };
}
function Qk(e) {
  return this.selectAll(e == null ? Zk : Jk(typeof e == "function" ? e : xp(e)));
}
function e_(e) {
  typeof e != "function" && (e = Ep(e));
  for (var t = this._groups, n = t.length, i = new Array(n), o = 0; o < n; ++o)
    for (var r = t[o], s = r.length, a = i[o] = [], l, c = 0; c < s; ++c)
      (l = r[c]) && e.call(l, l.__data__, c, r) && a.push(l);
  return new wt(i, this._parents);
}
function Sp(e) {
  return new Array(e.length);
}
function t_() {
  return new wt(this._enter || this._groups.map(Sp), this._parents);
}
function yr(e, t) {
  this.ownerDocument = e.ownerDocument, this.namespaceURI = e.namespaceURI, this._next = null, this._parent = e, this.__data__ = t;
}
yr.prototype = {
  constructor: yr,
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
function n_(e) {
  return function() {
    return e;
  };
}
function o_(e, t, n, i, o, r) {
  for (var s = 0, a, l = t.length, c = r.length; s < c; ++s)
    (a = t[s]) ? (a.__data__ = r[s], i[s] = a) : n[s] = new yr(e, r[s]);
  for (; s < l; ++s)
    (a = t[s]) && (o[s] = a);
}
function i_(e, t, n, i, o, r, s) {
  var a, l, c = /* @__PURE__ */ new Map(), u = t.length, d = r.length, p = new Array(u), h;
  for (a = 0; a < u; ++a)
    (l = t[a]) && (p[a] = h = s.call(l, l.__data__, a, t) + "", c.has(h) ? o[a] = l : c.set(h, l));
  for (a = 0; a < d; ++a)
    h = s.call(e, r[a], a, r) + "", (l = c.get(h)) ? (i[a] = l, l.__data__ = r[a], c.delete(h)) : n[a] = new yr(e, r[a]);
  for (a = 0; a < u; ++a)
    (l = t[a]) && c.get(p[a]) === l && (o[a] = l);
}
function r_(e) {
  return e.__data__;
}
function s_(e, t) {
  if (!arguments.length)
    return Array.from(this, r_);
  var n = t ? i_ : o_, i = this._parents, o = this._groups;
  typeof e != "function" && (e = n_(e));
  for (var r = o.length, s = new Array(r), a = new Array(r), l = new Array(r), c = 0; c < r; ++c) {
    var u = i[c], d = o[c], p = d.length, h = a_(e.call(u, u && u.__data__, c, i)), y = h.length, b = a[c] = new Array(y), m = s[c] = new Array(y), x = l[c] = new Array(p);
    n(u, d, b, m, x, h, t);
    for (var S = 0, $ = 0, g, C; S < y; ++S)
      if (g = b[S]) {
        for (S >= $ && ($ = S + 1); !(C = m[$]) && ++$ < y; )
          ;
        g._next = C || null;
      }
  }
  return s = new wt(s, i), s._enter = a, s._exit = l, s;
}
function a_(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function l_() {
  return new wt(this._exit || this._groups.map(Sp), this._parents);
}
function u_(e, t, n) {
  var i = this.enter(), o = this, r = this.exit();
  return typeof e == "function" ? (i = e(i), i && (i = i.selection())) : i = i.append(e + ""), t != null && (o = t(o), o && (o = o.selection())), n == null ? r.remove() : n(r), i && o ? i.merge(o).order() : o;
}
function c_(e) {
  for (var t = e.selection ? e.selection() : e, n = this._groups, i = t._groups, o = n.length, r = i.length, s = Math.min(o, r), a = new Array(o), l = 0; l < s; ++l)
    for (var c = n[l], u = i[l], d = c.length, p = a[l] = new Array(d), h, y = 0; y < d; ++y)
      (h = c[y] || u[y]) && (p[y] = h);
  for (; l < o; ++l)
    a[l] = n[l];
  return new wt(a, this._parents);
}
function d_() {
  for (var e = this._groups, t = -1, n = e.length; ++t < n; )
    for (var i = e[t], o = i.length - 1, r = i[o], s; --o >= 0; )
      (s = i[o]) && (r && s.compareDocumentPosition(r) ^ 4 && r.parentNode.insertBefore(s, r), r = s);
  return this;
}
function f_(e) {
  e || (e = p_);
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
function p_(e, t) {
  return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function h_() {
  var e = arguments[0];
  return arguments[0] = this, e.apply(null, arguments), this;
}
function v_() {
  return Array.from(this);
}
function g_() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var i = e[t], o = 0, r = i.length; o < r; ++o) {
      var s = i[o];
      if (s)
        return s;
    }
  return null;
}
function m_() {
  let e = 0;
  for (const t of this)
    ++e;
  return e;
}
function y_() {
  return !this.node();
}
function w_(e) {
  for (var t = this._groups, n = 0, i = t.length; n < i; ++n)
    for (var o = t[n], r = 0, s = o.length, a; r < s; ++r)
      (a = o[r]) && e.call(a, a.__data__, r, o);
  return this;
}
function b_(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function k_(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function __(e, t) {
  return function() {
    this.setAttribute(e, t);
  };
}
function $_(e, t) {
  return function() {
    this.setAttributeNS(e.space, e.local, t);
  };
}
function E_(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttribute(e) : this.setAttribute(e, n);
  };
}
function x_(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttributeNS(e.space, e.local) : this.setAttributeNS(e.space, e.local, n);
  };
}
function S_(e, t) {
  var n = Zr(e);
  if (arguments.length < 2) {
    var i = this.node();
    return n.local ? i.getAttributeNS(n.space, n.local) : i.getAttribute(n);
  }
  return this.each((t == null ? n.local ? k_ : b_ : typeof t == "function" ? n.local ? x_ : E_ : n.local ? $_ : __)(n, t));
}
function Cp(e) {
  return e.ownerDocument && e.ownerDocument.defaultView || e.document && e || e.defaultView;
}
function C_(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function N_(e, t, n) {
  return function() {
    this.style.setProperty(e, t, n);
  };
}
function I_(e, t, n) {
  return function() {
    var i = t.apply(this, arguments);
    i == null ? this.style.removeProperty(e) : this.style.setProperty(e, i, n);
  };
}
function M_(e, t, n) {
  return arguments.length > 1 ? this.each((t == null ? C_ : typeof t == "function" ? I_ : N_)(e, t, n ?? "")) : ro(this.node(), e);
}
function ro(e, t) {
  return e.style.getPropertyValue(t) || Cp(e).getComputedStyle(e, null).getPropertyValue(t);
}
function T_(e) {
  return function() {
    delete this[e];
  };
}
function O_(e, t) {
  return function() {
    this[e] = t;
  };
}
function A_(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? delete this[e] : this[e] = n;
  };
}
function R_(e, t) {
  return arguments.length > 1 ? this.each((t == null ? T_ : typeof t == "function" ? A_ : O_)(e, t)) : this.node()[e];
}
function Np(e) {
  return e.trim().split(/^|\s+/);
}
function Xl(e) {
  return e.classList || new Ip(e);
}
function Ip(e) {
  this._node = e, this._names = Np(e.getAttribute("class") || "");
}
Ip.prototype = {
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
function Mp(e, t) {
  for (var n = Xl(e), i = -1, o = t.length; ++i < o; )
    n.add(t[i]);
}
function Tp(e, t) {
  for (var n = Xl(e), i = -1, o = t.length; ++i < o; )
    n.remove(t[i]);
}
function D_(e) {
  return function() {
    Mp(this, e);
  };
}
function P_(e) {
  return function() {
    Tp(this, e);
  };
}
function L_(e, t) {
  return function() {
    (t.apply(this, arguments) ? Mp : Tp)(this, e);
  };
}
function B_(e, t) {
  var n = Np(e + "");
  if (arguments.length < 2) {
    for (var i = Xl(this.node()), o = -1, r = n.length; ++o < r; )
      if (!i.contains(n[o]))
        return !1;
    return !0;
  }
  return this.each((typeof t == "function" ? L_ : t ? D_ : P_)(n, t));
}
function V_() {
  this.textContent = "";
}
function F_(e) {
  return function() {
    this.textContent = e;
  };
}
function z_(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.textContent = t ?? "";
  };
}
function H_(e) {
  return arguments.length ? this.each(e == null ? V_ : (typeof e == "function" ? z_ : F_)(e)) : this.node().textContent;
}
function U_() {
  this.innerHTML = "";
}
function q_(e) {
  return function() {
    this.innerHTML = e;
  };
}
function W_(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.innerHTML = t ?? "";
  };
}
function j_(e) {
  return arguments.length ? this.each(e == null ? U_ : (typeof e == "function" ? W_ : q_)(e)) : this.node().innerHTML;
}
function G_() {
  this.nextSibling && this.parentNode.appendChild(this);
}
function Y_() {
  return this.each(G_);
}
function X_() {
  this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function K_() {
  return this.each(X_);
}
function Z_(e) {
  var t = typeof e == "function" ? e : _p(e);
  return this.select(function() {
    return this.appendChild(t.apply(this, arguments));
  });
}
function J_() {
  return null;
}
function Q_(e, t) {
  var n = typeof e == "function" ? e : _p(e), i = t == null ? J_ : typeof t == "function" ? t : Yl(t);
  return this.select(function() {
    return this.insertBefore(n.apply(this, arguments), i.apply(this, arguments) || null);
  });
}
function e$() {
  var e = this.parentNode;
  e && e.removeChild(this);
}
function t$() {
  return this.each(e$);
}
function n$() {
  var e = this.cloneNode(!1), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function o$() {
  var e = this.cloneNode(!0), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function i$(e) {
  return this.select(e ? o$ : n$);
}
function r$(e) {
  return arguments.length ? this.property("__data__", e) : this.node().__data__;
}
function s$(e) {
  return function(t) {
    e.call(this, t, this.__data__);
  };
}
function a$(e) {
  return e.trim().split(/^|\s+/).map(function(t) {
    var n = "", i = t.indexOf(".");
    return i >= 0 && (n = t.slice(i + 1), t = t.slice(0, i)), { type: t, name: n };
  });
}
function l$(e) {
  return function() {
    var t = this.__on;
    if (t) {
      for (var n = 0, i = -1, o = t.length, r; n < o; ++n)
        r = t[n], (!e.type || r.type === e.type) && r.name === e.name ? this.removeEventListener(r.type, r.listener, r.options) : t[++i] = r;
      ++i ? t.length = i : delete this.__on;
    }
  };
}
function u$(e, t, n) {
  return function() {
    var i = this.__on, o, r = s$(t);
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
function c$(e, t, n) {
  var i = a$(e + ""), o, r = i.length, s;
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
  for (a = t ? u$ : l$, o = 0; o < r; ++o)
    this.each(a(i[o], t, n));
  return this;
}
function Op(e, t, n) {
  var i = Cp(e), o = i.CustomEvent;
  typeof o == "function" ? o = new o(t, n) : (o = i.document.createEvent("Event"), n ? (o.initEvent(t, n.bubbles, n.cancelable), o.detail = n.detail) : o.initEvent(t, !1, !1)), e.dispatchEvent(o);
}
function d$(e, t) {
  return function() {
    return Op(this, e, t);
  };
}
function f$(e, t) {
  return function() {
    return Op(this, e, t.apply(this, arguments));
  };
}
function p$(e, t) {
  return this.each((typeof t == "function" ? f$ : d$)(e, t));
}
function* h$() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var i = e[t], o = 0, r = i.length, s; o < r; ++o)
      (s = i[o]) && (yield s);
}
var Ap = [null];
function wt(e, t) {
  this._groups = e, this._parents = t;
}
function pi() {
  return new wt([[document.documentElement]], Ap);
}
function v$() {
  return this;
}
wt.prototype = pi.prototype = {
  constructor: wt,
  select: zk,
  selectAll: Wk,
  selectChild: Xk,
  selectChildren: Qk,
  filter: e_,
  data: s_,
  enter: t_,
  exit: l_,
  join: u_,
  merge: c_,
  selection: v$,
  order: d_,
  sort: f_,
  call: h_,
  nodes: v_,
  node: g_,
  size: m_,
  empty: y_,
  each: w_,
  attr: S_,
  style: M_,
  property: R_,
  classed: B_,
  text: H_,
  html: j_,
  raise: Y_,
  lower: K_,
  append: Z_,
  insert: Q_,
  remove: t$,
  clone: i$,
  datum: r$,
  on: c$,
  dispatch: p$,
  [Symbol.iterator]: h$
};
function Ct(e) {
  return typeof e == "string" ? new wt([[document.querySelector(e)]], [document.documentElement]) : new wt([[e]], Ap);
}
function g$(e) {
  let t;
  for (; t = e.sourceEvent; )
    e = t;
  return e;
}
function Dt(e, t) {
  if (e = g$(e), t === void 0 && (t = e.currentTarget), t) {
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
const m$ = { passive: !1 }, Xo = { capture: !0, passive: !1 };
function Ps(e) {
  e.stopImmediatePropagation();
}
function Qn(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function Rp(e) {
  var t = e.document.documentElement, n = Ct(e).on("dragstart.drag", Qn, Xo);
  "onselectstart" in t ? n.on("selectstart.drag", Qn, Xo) : (t.__noselect = t.style.MozUserSelect, t.style.MozUserSelect = "none");
}
function Dp(e, t) {
  var n = e.document.documentElement, i = Ct(e).on("dragstart.drag", null);
  t && (i.on("click.drag", Qn, Xo), setTimeout(function() {
    i.on("click.drag", null);
  }, 0)), "onselectstart" in n ? i.on("selectstart.drag", null) : (n.style.MozUserSelect = n.__noselect, delete n.__noselect);
}
const Ai = (e) => () => e;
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
function y$(e) {
  return !e.ctrlKey && !e.button;
}
function w$() {
  return this.parentNode;
}
function b$(e, t) {
  return t ?? { x: e.x, y: e.y };
}
function k$() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function _$() {
  var e = y$, t = w$, n = b$, i = k$, o = {}, r = Kr("start", "drag", "end"), s = 0, a, l, c, u, d = 0;
  function p(g) {
    g.on("mousedown.drag", h).filter(i).on("touchstart.drag", m).on("touchmove.drag", x, m$).on("touchend.drag touchcancel.drag", S).style("touch-action", "none").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  function h(g, C) {
    if (!(u || !e.call(this, g, C))) {
      var _ = $(this, t.call(this, g, C), g, C, "mouse");
      _ && (Ct(g.view).on("mousemove.drag", y, Xo).on("mouseup.drag", b, Xo), Rp(g.view), Ps(g), c = !1, a = g.clientX, l = g.clientY, _("start", g));
    }
  }
  function y(g) {
    if (Qn(g), !c) {
      var C = g.clientX - a, _ = g.clientY - l;
      c = C * C + _ * _ > d;
    }
    o.mouse("drag", g);
  }
  function b(g) {
    Ct(g.view).on("mousemove.drag mouseup.drag", null), Dp(g.view, c), Qn(g), o.mouse("end", g);
  }
  function m(g, C) {
    if (e.call(this, g, C)) {
      var _ = g.changedTouches, L = t.call(this, g, C), M = _.length, D, R;
      for (D = 0; D < M; ++D)
        (R = $(this, L, g, C, _[D].identifier, _[D])) && (Ps(g), R("start", g, _[D]));
    }
  }
  function x(g) {
    var C = g.changedTouches, _ = C.length, L, M;
    for (L = 0; L < _; ++L)
      (M = o[C[L].identifier]) && (Qn(g), M("drag", g, C[L]));
  }
  function S(g) {
    var C = g.changedTouches, _ = C.length, L, M;
    for (u && clearTimeout(u), u = setTimeout(function() {
      u = null;
    }, 500), L = 0; L < _; ++L)
      (M = o[C[L].identifier]) && (Ps(g), M("end", g, C[L]));
  }
  function $(g, C, _, L, M, D) {
    var R = r.copy(), V = Dt(D || _, C), T, Z, k;
    if ((k = n.call(g, new nl("beforestart", {
      sourceEvent: _,
      target: p,
      identifier: M,
      active: s,
      x: V[0],
      y: V[1],
      dx: 0,
      dy: 0,
      dispatch: R
    }), L)) != null)
      return T = k.x - V[0] || 0, Z = k.y - V[1] || 0, function I(E, A, P) {
        var q = V, J;
        switch (E) {
          case "start":
            o[M] = I, J = s++;
            break;
          case "end":
            delete o[M], --s;
          case "drag":
            V = Dt(P || A, C), J = s;
            break;
        }
        R.call(
          E,
          g,
          new nl(E, {
            sourceEvent: A,
            subject: k,
            target: p,
            identifier: M,
            active: J,
            x: V[0] + T,
            y: V[1] + Z,
            dx: V[0] - q[0],
            dy: V[1] - q[1],
            dispatch: R
          }),
          L
        );
      };
  }
  return p.filter = function(g) {
    return arguments.length ? (e = typeof g == "function" ? g : Ai(!!g), p) : e;
  }, p.container = function(g) {
    return arguments.length ? (t = typeof g == "function" ? g : Ai(g), p) : t;
  }, p.subject = function(g) {
    return arguments.length ? (n = typeof g == "function" ? g : Ai(g), p) : n;
  }, p.touchable = function(g) {
    return arguments.length ? (i = typeof g == "function" ? g : Ai(!!g), p) : i;
  }, p.on = function() {
    var g = r.on.apply(r, arguments);
    return g === r ? p : g;
  }, p.clickDistance = function(g) {
    return arguments.length ? (d = (g = +g) * g, p) : Math.sqrt(d);
  }, p;
}
function Kl(e, t, n) {
  e.prototype = t.prototype = n, n.constructor = e;
}
function Pp(e, t) {
  var n = Object.create(e.prototype);
  for (var i in t)
    n[i] = t[i];
  return n;
}
function hi() {
}
var Ko = 0.7, wr = 1 / Ko, eo = "\\s*([+-]?\\d+)\\s*", Zo = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", qt = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", $$ = /^#([0-9a-f]{3,8})$/, E$ = new RegExp(`^rgb\\(${eo},${eo},${eo}\\)$`), x$ = new RegExp(`^rgb\\(${qt},${qt},${qt}\\)$`), S$ = new RegExp(`^rgba\\(${eo},${eo},${eo},${Zo}\\)$`), C$ = new RegExp(`^rgba\\(${qt},${qt},${qt},${Zo}\\)$`), N$ = new RegExp(`^hsl\\(${Zo},${qt},${qt}\\)$`), I$ = new RegExp(`^hsla\\(${Zo},${qt},${qt},${Zo}\\)$`), mc = {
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
Kl(hi, Vn, {
  copy(e) {
    return Object.assign(new this.constructor(), this, e);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: yc,
  // Deprecated! Use color.formatHex.
  formatHex: yc,
  formatHex8: M$,
  formatHsl: T$,
  formatRgb: wc,
  toString: wc
});
function yc() {
  return this.rgb().formatHex();
}
function M$() {
  return this.rgb().formatHex8();
}
function T$() {
  return Lp(this).formatHsl();
}
function wc() {
  return this.rgb().formatRgb();
}
function Vn(e) {
  var t, n;
  return e = (e + "").trim().toLowerCase(), (t = $$.exec(e)) ? (n = t[1].length, t = parseInt(t[1], 16), n === 6 ? bc(t) : n === 3 ? new mt(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : n === 8 ? Ri(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : n === 4 ? Ri(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = E$.exec(e)) ? new mt(t[1], t[2], t[3], 1) : (t = x$.exec(e)) ? new mt(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = S$.exec(e)) ? Ri(t[1], t[2], t[3], t[4]) : (t = C$.exec(e)) ? Ri(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = N$.exec(e)) ? $c(t[1], t[2] / 100, t[3] / 100, 1) : (t = I$.exec(e)) ? $c(t[1], t[2] / 100, t[3] / 100, t[4]) : mc.hasOwnProperty(e) ? bc(mc[e]) : e === "transparent" ? new mt(NaN, NaN, NaN, 0) : null;
}
function bc(e) {
  return new mt(e >> 16 & 255, e >> 8 & 255, e & 255, 1);
}
function Ri(e, t, n, i) {
  return i <= 0 && (e = t = n = NaN), new mt(e, t, n, i);
}
function O$(e) {
  return e instanceof hi || (e = Vn(e)), e ? (e = e.rgb(), new mt(e.r, e.g, e.b, e.opacity)) : new mt();
}
function ol(e, t, n, i) {
  return arguments.length === 1 ? O$(e) : new mt(e, t, n, i ?? 1);
}
function mt(e, t, n, i) {
  this.r = +e, this.g = +t, this.b = +n, this.opacity = +i;
}
Kl(mt, ol, Pp(hi, {
  brighter(e) {
    return e = e == null ? wr : Math.pow(wr, e), new mt(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? Ko : Math.pow(Ko, e), new mt(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  rgb() {
    return this;
  },
  clamp() {
    return new mt(Rn(this.r), Rn(this.g), Rn(this.b), br(this.opacity));
  },
  displayable() {
    return -0.5 <= this.r && this.r < 255.5 && -0.5 <= this.g && this.g < 255.5 && -0.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
  },
  hex: kc,
  // Deprecated! Use color.formatHex.
  formatHex: kc,
  formatHex8: A$,
  formatRgb: _c,
  toString: _c
}));
function kc() {
  return `#${On(this.r)}${On(this.g)}${On(this.b)}`;
}
function A$() {
  return `#${On(this.r)}${On(this.g)}${On(this.b)}${On((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function _c() {
  const e = br(this.opacity);
  return `${e === 1 ? "rgb(" : "rgba("}${Rn(this.r)}, ${Rn(this.g)}, ${Rn(this.b)}${e === 1 ? ")" : `, ${e})`}`;
}
function br(e) {
  return isNaN(e) ? 1 : Math.max(0, Math.min(1, e));
}
function Rn(e) {
  return Math.max(0, Math.min(255, Math.round(e) || 0));
}
function On(e) {
  return e = Rn(e), (e < 16 ? "0" : "") + e.toString(16);
}
function $c(e, t, n, i) {
  return i <= 0 ? e = t = n = NaN : n <= 0 || n >= 1 ? e = t = NaN : t <= 0 && (e = NaN), new Nt(e, t, n, i);
}
function Lp(e) {
  if (e instanceof Nt)
    return new Nt(e.h, e.s, e.l, e.opacity);
  if (e instanceof hi || (e = Vn(e)), !e)
    return new Nt();
  if (e instanceof Nt)
    return e;
  e = e.rgb();
  var t = e.r / 255, n = e.g / 255, i = e.b / 255, o = Math.min(t, n, i), r = Math.max(t, n, i), s = NaN, a = r - o, l = (r + o) / 2;
  return a ? (t === r ? s = (n - i) / a + (n < i) * 6 : n === r ? s = (i - t) / a + 2 : s = (t - n) / a + 4, a /= l < 0.5 ? r + o : 2 - r - o, s *= 60) : a = l > 0 && l < 1 ? 0 : s, new Nt(s, a, l, e.opacity);
}
function R$(e, t, n, i) {
  return arguments.length === 1 ? Lp(e) : new Nt(e, t, n, i ?? 1);
}
function Nt(e, t, n, i) {
  this.h = +e, this.s = +t, this.l = +n, this.opacity = +i;
}
Kl(Nt, R$, Pp(hi, {
  brighter(e) {
    return e = e == null ? wr : Math.pow(wr, e), new Nt(this.h, this.s, this.l * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? Ko : Math.pow(Ko, e), new Nt(this.h, this.s, this.l * e, this.opacity);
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
    return new Nt(Ec(this.h), Di(this.s), Di(this.l), br(this.opacity));
  },
  displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
  },
  formatHsl() {
    const e = br(this.opacity);
    return `${e === 1 ? "hsl(" : "hsla("}${Ec(this.h)}, ${Di(this.s) * 100}%, ${Di(this.l) * 100}%${e === 1 ? ")" : `, ${e})`}`;
  }
}));
function Ec(e) {
  return e = (e || 0) % 360, e < 0 ? e + 360 : e;
}
function Di(e) {
  return Math.max(0, Math.min(1, e || 0));
}
function Ls(e, t, n) {
  return (e < 60 ? t + (n - t) * e / 60 : e < 180 ? n : e < 240 ? t + (n - t) * (240 - e) / 60 : t) * 255;
}
const Zl = (e) => () => e;
function D$(e, t) {
  return function(n) {
    return e + n * t;
  };
}
function P$(e, t, n) {
  return e = Math.pow(e, n), t = Math.pow(t, n) - e, n = 1 / n, function(i) {
    return Math.pow(e + i * t, n);
  };
}
function L$(e) {
  return (e = +e) == 1 ? Bp : function(t, n) {
    return n - t ? P$(t, n, e) : Zl(isNaN(t) ? n : t);
  };
}
function Bp(e, t) {
  var n = t - e;
  return n ? D$(e, n) : Zl(isNaN(e) ? t : e);
}
const kr = (function e(t) {
  var n = L$(t);
  function i(o, r) {
    var s = n((o = ol(o)).r, (r = ol(r)).r), a = n(o.g, r.g), l = n(o.b, r.b), c = Bp(o.opacity, r.opacity);
    return function(u) {
      return o.r = s(u), o.g = a(u), o.b = l(u), o.opacity = c(u), o + "";
    };
  }
  return i.gamma = e, i;
})(1);
function B$(e, t) {
  t || (t = []);
  var n = e ? Math.min(t.length, e.length) : 0, i = t.slice(), o;
  return function(r) {
    for (o = 0; o < n; ++o)
      i[o] = e[o] * (1 - r) + t[o] * r;
    return i;
  };
}
function V$(e) {
  return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
function F$(e, t) {
  var n = t ? t.length : 0, i = e ? Math.min(n, e.length) : 0, o = new Array(i), r = new Array(n), s;
  for (s = 0; s < i; ++s)
    o[s] = Po(e[s], t[s]);
  for (; s < n; ++s)
    r[s] = t[s];
  return function(a) {
    for (s = 0; s < i; ++s)
      r[s] = o[s](a);
    return r;
  };
}
function z$(e, t) {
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
function H$(e, t) {
  var n = {}, i = {}, o;
  (e === null || typeof e != "object") && (e = {}), (t === null || typeof t != "object") && (t = {});
  for (o in t)
    o in e ? n[o] = Po(e[o], t[o]) : i[o] = t[o];
  return function(r) {
    for (o in n)
      i[o] = n[o](r);
    return i;
  };
}
var il = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, Bs = new RegExp(il.source, "g");
function U$(e) {
  return function() {
    return e;
  };
}
function q$(e) {
  return function(t) {
    return e(t) + "";
  };
}
function Vp(e, t) {
  var n = il.lastIndex = Bs.lastIndex = 0, i, o, r, s = -1, a = [], l = [];
  for (e = e + "", t = t + ""; (i = il.exec(e)) && (o = Bs.exec(t)); )
    (r = o.index) > n && (r = t.slice(n, r), a[s] ? a[s] += r : a[++s] = r), (i = i[0]) === (o = o[0]) ? a[s] ? a[s] += o : a[++s] = o : (a[++s] = null, l.push({ i: s, x: Lt(i, o) })), n = Bs.lastIndex;
  return n < t.length && (r = t.slice(n), a[s] ? a[s] += r : a[++s] = r), a.length < 2 ? l[0] ? q$(l[0].x) : U$(t) : (t = l.length, function(c) {
    for (var u = 0, d; u < t; ++u)
      a[(d = l[u]).i] = d.x(c);
    return a.join("");
  });
}
function Po(e, t) {
  var n = typeof t, i;
  return t == null || n === "boolean" ? Zl(t) : (n === "number" ? Lt : n === "string" ? (i = Vn(t)) ? (t = i, kr) : Vp : t instanceof Vn ? kr : t instanceof Date ? z$ : V$(t) ? B$ : Array.isArray(t) ? F$ : typeof t.valueOf != "function" && typeof t.toString != "function" || isNaN(t) ? H$ : Lt)(e, t);
}
var xc = 180 / Math.PI, rl = {
  translateX: 0,
  translateY: 0,
  rotate: 0,
  skewX: 0,
  scaleX: 1,
  scaleY: 1
};
function Fp(e, t, n, i, o, r) {
  var s, a, l;
  return (s = Math.sqrt(e * e + t * t)) && (e /= s, t /= s), (l = e * n + t * i) && (n -= e * l, i -= t * l), (a = Math.sqrt(n * n + i * i)) && (n /= a, i /= a, l /= a), e * i < t * n && (e = -e, t = -t, l = -l, s = -s), {
    translateX: o,
    translateY: r,
    rotate: Math.atan2(t, e) * xc,
    skewX: Math.atan(l) * xc,
    scaleX: s,
    scaleY: a
  };
}
var Pi;
function W$(e) {
  const t = new (typeof DOMMatrix == "function" ? DOMMatrix : WebKitCSSMatrix)(e + "");
  return t.isIdentity ? rl : Fp(t.a, t.b, t.c, t.d, t.e, t.f);
}
function j$(e) {
  return e == null || (Pi || (Pi = document.createElementNS("http://www.w3.org/2000/svg", "g")), Pi.setAttribute("transform", e), !(e = Pi.transform.baseVal.consolidate())) ? rl : (e = e.matrix, Fp(e.a, e.b, e.c, e.d, e.e, e.f));
}
function zp(e, t, n, i) {
  function o(c) {
    return c.length ? c.pop() + " " : "";
  }
  function r(c, u, d, p, h, y) {
    if (c !== d || u !== p) {
      var b = h.push("translate(", null, t, null, n);
      y.push({ i: b - 4, x: Lt(c, d) }, { i: b - 2, x: Lt(u, p) });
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
      var b = h.push(o(h) + "scale(", null, ",", null, ")");
      y.push({ i: b - 4, x: Lt(c, d) }, { i: b - 2, x: Lt(u, p) });
    } else (d !== 1 || p !== 1) && h.push(o(h) + "scale(" + d + "," + p + ")");
  }
  return function(c, u) {
    var d = [], p = [];
    return c = e(c), u = e(u), r(c.translateX, c.translateY, u.translateX, u.translateY, d, p), s(c.rotate, u.rotate, d, p), a(c.skewX, u.skewX, d, p), l(c.scaleX, c.scaleY, u.scaleX, u.scaleY, d, p), c = u = null, function(h) {
      for (var y = -1, b = p.length, m; ++y < b; )
        d[(m = p[y]).i] = m.x(h);
      return d.join("");
    };
  };
}
var G$ = zp(W$, "px, ", "px)", "deg)"), Y$ = zp(j$, ", ", ")", ")"), X$ = 1e-12;
function Sc(e) {
  return ((e = Math.exp(e)) + 1 / e) / 2;
}
function K$(e) {
  return ((e = Math.exp(e)) - 1 / e) / 2;
}
function Z$(e) {
  return ((e = Math.exp(2 * e)) - 1) / (e + 1);
}
const tr = (function e(t, n, i) {
  function o(r, s) {
    var a = r[0], l = r[1], c = r[2], u = s[0], d = s[1], p = s[2], h = u - a, y = d - l, b = h * h + y * y, m, x;
    if (b < X$)
      x = Math.log(p / c) / t, m = function(L) {
        return [
          a + L * h,
          l + L * y,
          c * Math.exp(t * L * x)
        ];
      };
    else {
      var S = Math.sqrt(b), $ = (p * p - c * c + i * b) / (2 * c * n * S), g = (p * p - c * c - i * b) / (2 * p * n * S), C = Math.log(Math.sqrt($ * $ + 1) - $), _ = Math.log(Math.sqrt(g * g + 1) - g);
      x = (_ - C) / t, m = function(L) {
        var M = L * x, D = Sc(C), R = c / (n * S) * (D * Z$(t * M + C) - K$(C));
        return [
          a + R * h,
          l + R * y,
          c * D / Sc(t * M + C)
        ];
      };
    }
    return m.duration = x * 1e3 * t / Math.SQRT2, m;
  }
  return o.rho = function(r) {
    var s = Math.max(1e-3, +r), a = s * s, l = a * a;
    return e(s, a, l);
  }, o;
})(Math.SQRT2, 2, 4);
var so = 0, Io = 0, Eo = 0, Hp = 1e3, _r, Mo, $r = 0, Fn = 0, Jr = 0, Jo = typeof performance == "object" && performance.now ? performance : Date, Up = typeof window == "object" && window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : function(e) {
  setTimeout(e, 17);
};
function Jl() {
  return Fn || (Up(J$), Fn = Jo.now() + Jr);
}
function J$() {
  Fn = 0;
}
function Er() {
  this._call = this._time = this._next = null;
}
Er.prototype = qp.prototype = {
  constructor: Er,
  restart: function(e, t, n) {
    if (typeof e != "function")
      throw new TypeError("callback is not a function");
    n = (n == null ? Jl() : +n) + (t == null ? 0 : +t), !this._next && Mo !== this && (Mo ? Mo._next = this : _r = this, Mo = this), this._call = e, this._time = n, sl();
  },
  stop: function() {
    this._call && (this._call = null, this._time = 1 / 0, sl());
  }
};
function qp(e, t, n) {
  var i = new Er();
  return i.restart(e, t, n), i;
}
function Q$() {
  Jl(), ++so;
  for (var e = _r, t; e; )
    (t = Fn - e._time) >= 0 && e._call.call(void 0, t), e = e._next;
  --so;
}
function Cc() {
  Fn = ($r = Jo.now()) + Jr, so = Io = 0;
  try {
    Q$();
  } finally {
    so = 0, tE(), Fn = 0;
  }
}
function eE() {
  var e = Jo.now(), t = e - $r;
  t > Hp && (Jr -= t, $r = e);
}
function tE() {
  for (var e, t = _r, n, i = 1 / 0; t; )
    t._call ? (i > t._time && (i = t._time), e = t, t = t._next) : (n = t._next, t._next = null, t = e ? e._next = n : _r = n);
  Mo = e, sl(i);
}
function sl(e) {
  if (!so) {
    Io && (Io = clearTimeout(Io));
    var t = e - Fn;
    t > 24 ? (e < 1 / 0 && (Io = setTimeout(Cc, e - Jo.now() - Jr)), Eo && (Eo = clearInterval(Eo))) : (Eo || ($r = Jo.now(), Eo = setInterval(eE, Hp)), so = 1, Up(Cc));
  }
}
function Nc(e, t, n) {
  var i = new Er();
  return t = t == null ? 0 : +t, i.restart((o) => {
    i.stop(), e(o + t);
  }, t, n), i;
}
var nE = Kr("start", "end", "cancel", "interrupt"), oE = [], Wp = 0, Ic = 1, al = 2, nr = 3, Mc = 4, ll = 5, or = 6;
function Qr(e, t, n, i, o, r) {
  var s = e.__transition;
  if (!s)
    e.__transition = {};
  else if (n in s)
    return;
  iE(e, n, {
    name: t,
    index: i,
    // For context during callback.
    group: o,
    // For context during callback.
    on: nE,
    tween: oE,
    time: r.time,
    delay: r.delay,
    duration: r.duration,
    ease: r.ease,
    timer: null,
    state: Wp
  });
}
function Ql(e, t) {
  var n = Ot(e, t);
  if (n.state > Wp)
    throw new Error("too late; already scheduled");
  return n;
}
function Yt(e, t) {
  var n = Ot(e, t);
  if (n.state > nr)
    throw new Error("too late; already running");
  return n;
}
function Ot(e, t) {
  var n = e.__transition;
  if (!n || !(n = n[t]))
    throw new Error("transition not found");
  return n;
}
function iE(e, t, n) {
  var i = e.__transition, o;
  i[t] = n, n.timer = qp(r, 0, n.time);
  function r(c) {
    n.state = Ic, n.timer.restart(s, n.delay, n.time), n.delay <= c && s(c - n.delay);
  }
  function s(c) {
    var u, d, p, h;
    if (n.state !== Ic)
      return l();
    for (u in i)
      if (h = i[u], h.name === n.name) {
        if (h.state === nr)
          return Nc(s);
        h.state === Mc ? (h.state = or, h.timer.stop(), h.on.call("interrupt", e, e.__data__, h.index, h.group), delete i[u]) : +u < t && (h.state = or, h.timer.stop(), h.on.call("cancel", e, e.__data__, h.index, h.group), delete i[u]);
      }
    if (Nc(function() {
      n.state === nr && (n.state = Mc, n.timer.restart(a, n.delay, n.time), a(c));
    }), n.state = al, n.on.call("start", e, e.__data__, n.index, n.group), n.state === al) {
      for (n.state = nr, o = new Array(p = n.tween.length), u = 0, d = -1; u < p; ++u)
        (h = n.tween[u].value.call(e, e.__data__, n.index, n.group)) && (o[++d] = h);
      o.length = d + 1;
    }
  }
  function a(c) {
    for (var u = c < n.duration ? n.ease.call(null, c / n.duration) : (n.timer.restart(l), n.state = ll, 1), d = -1, p = o.length; ++d < p; )
      o[d].call(e, u);
    n.state === ll && (n.on.call("end", e, e.__data__, n.index, n.group), l());
  }
  function l() {
    n.state = or, n.timer.stop(), delete i[t];
    for (var c in i)
      return;
    delete e.__transition;
  }
}
function ir(e, t) {
  var n = e.__transition, i, o, r = !0, s;
  if (n) {
    t = t == null ? null : t + "";
    for (s in n) {
      if ((i = n[s]).name !== t) {
        r = !1;
        continue;
      }
      o = i.state > al && i.state < ll, i.state = or, i.timer.stop(), i.on.call(o ? "interrupt" : "cancel", e, e.__data__, i.index, i.group), delete n[s];
    }
    r && delete e.__transition;
  }
}
function rE(e) {
  return this.each(function() {
    ir(this, e);
  });
}
function sE(e, t) {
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
function aE(e, t, n) {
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
function lE(e, t) {
  var n = this._id;
  if (e += "", arguments.length < 2) {
    for (var i = Ot(this.node(), n).tween, o = 0, r = i.length, s; o < r; ++o)
      if ((s = i[o]).name === e)
        return s.value;
    return null;
  }
  return this.each((t == null ? sE : aE)(n, e, t));
}
function eu(e, t, n) {
  var i = e._id;
  return e.each(function() {
    var o = Yt(this, i);
    (o.value || (o.value = {}))[t] = n.apply(this, arguments);
  }), function(o) {
    return Ot(o, i).value[t];
  };
}
function jp(e, t) {
  var n;
  return (typeof t == "number" ? Lt : t instanceof Vn ? kr : (n = Vn(t)) ? (t = n, kr) : Vp)(e, t);
}
function uE(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function cE(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function dE(e, t, n) {
  var i, o = n + "", r;
  return function() {
    var s = this.getAttribute(e);
    return s === o ? null : s === i ? r : r = t(i = s, n);
  };
}
function fE(e, t, n) {
  var i, o = n + "", r;
  return function() {
    var s = this.getAttributeNS(e.space, e.local);
    return s === o ? null : s === i ? r : r = t(i = s, n);
  };
}
function pE(e, t, n) {
  var i, o, r;
  return function() {
    var s, a = n(this), l;
    return a == null ? void this.removeAttribute(e) : (s = this.getAttribute(e), l = a + "", s === l ? null : s === i && l === o ? r : (o = l, r = t(i = s, a)));
  };
}
function hE(e, t, n) {
  var i, o, r;
  return function() {
    var s, a = n(this), l;
    return a == null ? void this.removeAttributeNS(e.space, e.local) : (s = this.getAttributeNS(e.space, e.local), l = a + "", s === l ? null : s === i && l === o ? r : (o = l, r = t(i = s, a)));
  };
}
function vE(e, t) {
  var n = Zr(e), i = n === "transform" ? Y$ : jp;
  return this.attrTween(e, typeof t == "function" ? (n.local ? hE : pE)(n, i, eu(this, "attr." + e, t)) : t == null ? (n.local ? cE : uE)(n) : (n.local ? fE : dE)(n, i, t));
}
function gE(e, t) {
  return function(n) {
    this.setAttribute(e, t.call(this, n));
  };
}
function mE(e, t) {
  return function(n) {
    this.setAttributeNS(e.space, e.local, t.call(this, n));
  };
}
function yE(e, t) {
  var n, i;
  function o() {
    var r = t.apply(this, arguments);
    return r !== i && (n = (i = r) && mE(e, r)), n;
  }
  return o._value = t, o;
}
function wE(e, t) {
  var n, i;
  function o() {
    var r = t.apply(this, arguments);
    return r !== i && (n = (i = r) && gE(e, r)), n;
  }
  return o._value = t, o;
}
function bE(e, t) {
  var n = "attr." + e;
  if (arguments.length < 2)
    return (n = this.tween(n)) && n._value;
  if (t == null)
    return this.tween(n, null);
  if (typeof t != "function")
    throw new Error();
  var i = Zr(e);
  return this.tween(n, (i.local ? yE : wE)(i, t));
}
function kE(e, t) {
  return function() {
    Ql(this, e).delay = +t.apply(this, arguments);
  };
}
function _E(e, t) {
  return t = +t, function() {
    Ql(this, e).delay = t;
  };
}
function $E(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? kE : _E)(t, e)) : Ot(this.node(), t).delay;
}
function EE(e, t) {
  return function() {
    Yt(this, e).duration = +t.apply(this, arguments);
  };
}
function xE(e, t) {
  return t = +t, function() {
    Yt(this, e).duration = t;
  };
}
function SE(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? EE : xE)(t, e)) : Ot(this.node(), t).duration;
}
function CE(e, t) {
  if (typeof t != "function")
    throw new Error();
  return function() {
    Yt(this, e).ease = t;
  };
}
function NE(e) {
  var t = this._id;
  return arguments.length ? this.each(CE(t, e)) : Ot(this.node(), t).ease;
}
function IE(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    if (typeof n != "function")
      throw new Error();
    Yt(this, e).ease = n;
  };
}
function ME(e) {
  if (typeof e != "function")
    throw new Error();
  return this.each(IE(this._id, e));
}
function TE(e) {
  typeof e != "function" && (e = Ep(e));
  for (var t = this._groups, n = t.length, i = new Array(n), o = 0; o < n; ++o)
    for (var r = t[o], s = r.length, a = i[o] = [], l, c = 0; c < s; ++c)
      (l = r[c]) && e.call(l, l.__data__, c, r) && a.push(l);
  return new sn(i, this._parents, this._name, this._id);
}
function OE(e) {
  if (e._id !== this._id)
    throw new Error();
  for (var t = this._groups, n = e._groups, i = t.length, o = n.length, r = Math.min(i, o), s = new Array(i), a = 0; a < r; ++a)
    for (var l = t[a], c = n[a], u = l.length, d = s[a] = new Array(u), p, h = 0; h < u; ++h)
      (p = l[h] || c[h]) && (d[h] = p);
  for (; a < i; ++a)
    s[a] = t[a];
  return new sn(s, this._parents, this._name, this._id);
}
function AE(e) {
  return (e + "").trim().split(/^|\s+/).every(function(t) {
    var n = t.indexOf(".");
    return n >= 0 && (t = t.slice(0, n)), !t || t === "start";
  });
}
function RE(e, t, n) {
  var i, o, r = AE(t) ? Ql : Yt;
  return function() {
    var s = r(this, e), a = s.on;
    a !== i && (o = (i = a).copy()).on(t, n), s.on = o;
  };
}
function DE(e, t) {
  var n = this._id;
  return arguments.length < 2 ? Ot(this.node(), n).on.on(e) : this.each(RE(n, e, t));
}
function PE(e) {
  return function() {
    var t = this.parentNode;
    for (var n in this.__transition)
      if (+n !== e)
        return;
    t && t.removeChild(this);
  };
}
function LE() {
  return this.on("end.remove", PE(this._id));
}
function BE(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = Yl(e));
  for (var i = this._groups, o = i.length, r = new Array(o), s = 0; s < o; ++s)
    for (var a = i[s], l = a.length, c = r[s] = new Array(l), u, d, p = 0; p < l; ++p)
      (u = a[p]) && (d = e.call(u, u.__data__, p, a)) && ("__data__" in u && (d.__data__ = u.__data__), c[p] = d, Qr(c[p], t, n, p, c, Ot(u, n)));
  return new sn(r, this._parents, t, n);
}
function VE(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = $p(e));
  for (var i = this._groups, o = i.length, r = [], s = [], a = 0; a < o; ++a)
    for (var l = i[a], c = l.length, u, d = 0; d < c; ++d)
      if (u = l[d]) {
        for (var p = e.call(u, u.__data__, d, l), h, y = Ot(u, n), b = 0, m = p.length; b < m; ++b)
          (h = p[b]) && Qr(h, t, n, b, p, y);
        r.push(p), s.push(u);
      }
  return new sn(r, s, t, n);
}
var FE = pi.prototype.constructor;
function zE() {
  return new FE(this._groups, this._parents);
}
function HE(e, t) {
  var n, i, o;
  return function() {
    var r = ro(this, e), s = (this.style.removeProperty(e), ro(this, e));
    return r === s ? null : r === n && s === i ? o : o = t(n = r, i = s);
  };
}
function Gp(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function UE(e, t, n) {
  var i, o = n + "", r;
  return function() {
    var s = ro(this, e);
    return s === o ? null : s === i ? r : r = t(i = s, n);
  };
}
function qE(e, t, n) {
  var i, o, r;
  return function() {
    var s = ro(this, e), a = n(this), l = a + "";
    return a == null && (l = a = (this.style.removeProperty(e), ro(this, e))), s === l ? null : s === i && l === o ? r : (o = l, r = t(i = s, a));
  };
}
function WE(e, t) {
  var n, i, o, r = "style." + t, s = "end." + r, a;
  return function() {
    var l = Yt(this, e), c = l.on, u = l.value[r] == null ? a || (a = Gp(t)) : void 0;
    (c !== n || o !== u) && (i = (n = c).copy()).on(s, o = u), l.on = i;
  };
}
function jE(e, t, n) {
  var i = (e += "") == "transform" ? G$ : jp;
  return t == null ? this.styleTween(e, HE(e, i)).on("end.style." + e, Gp(e)) : typeof t == "function" ? this.styleTween(e, qE(e, i, eu(this, "style." + e, t))).each(WE(this._id, e)) : this.styleTween(e, UE(e, i, t), n).on("end.style." + e, null);
}
function GE(e, t, n) {
  return function(i) {
    this.style.setProperty(e, t.call(this, i), n);
  };
}
function YE(e, t, n) {
  var i, o;
  function r() {
    var s = t.apply(this, arguments);
    return s !== o && (i = (o = s) && GE(e, s, n)), i;
  }
  return r._value = t, r;
}
function XE(e, t, n) {
  var i = "style." + (e += "");
  if (arguments.length < 2)
    return (i = this.tween(i)) && i._value;
  if (t == null)
    return this.tween(i, null);
  if (typeof t != "function")
    throw new Error();
  return this.tween(i, YE(e, t, n ?? ""));
}
function KE(e) {
  return function() {
    this.textContent = e;
  };
}
function ZE(e) {
  return function() {
    var t = e(this);
    this.textContent = t ?? "";
  };
}
function JE(e) {
  return this.tween("text", typeof e == "function" ? ZE(eu(this, "text", e)) : KE(e == null ? "" : e + ""));
}
function QE(e) {
  return function(t) {
    this.textContent = e.call(this, t);
  };
}
function ex(e) {
  var t, n;
  function i() {
    var o = e.apply(this, arguments);
    return o !== n && (t = (n = o) && QE(o)), t;
  }
  return i._value = e, i;
}
function tx(e) {
  var t = "text";
  if (arguments.length < 1)
    return (t = this.tween(t)) && t._value;
  if (e == null)
    return this.tween(t, null);
  if (typeof e != "function")
    throw new Error();
  return this.tween(t, ex(e));
}
function nx() {
  for (var e = this._name, t = this._id, n = Yp(), i = this._groups, o = i.length, r = 0; r < o; ++r)
    for (var s = i[r], a = s.length, l, c = 0; c < a; ++c)
      if (l = s[c]) {
        var u = Ot(l, t);
        Qr(l, e, n, c, s, {
          time: u.time + u.delay + u.duration,
          delay: 0,
          duration: u.duration,
          ease: u.ease
        });
      }
  return new sn(i, this._parents, e, n);
}
function ox() {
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
var ix = 0;
function sn(e, t, n, i) {
  this._groups = e, this._parents = t, this._name = n, this._id = i;
}
function Yp() {
  return ++ix;
}
var Zt = pi.prototype;
sn.prototype = {
  constructor: sn,
  select: BE,
  selectAll: VE,
  selectChild: Zt.selectChild,
  selectChildren: Zt.selectChildren,
  filter: TE,
  merge: OE,
  selection: zE,
  transition: nx,
  call: Zt.call,
  nodes: Zt.nodes,
  node: Zt.node,
  size: Zt.size,
  empty: Zt.empty,
  each: Zt.each,
  on: DE,
  attr: vE,
  attrTween: bE,
  style: jE,
  styleTween: XE,
  text: JE,
  textTween: tx,
  remove: LE,
  tween: lE,
  delay: $E,
  duration: SE,
  ease: NE,
  easeVarying: ME,
  end: ox,
  [Symbol.iterator]: Zt[Symbol.iterator]
};
function rx(e) {
  return ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
}
var sx = {
  time: null,
  // Set on use.
  delay: 0,
  duration: 250,
  ease: rx
};
function ax(e, t) {
  for (var n; !(n = e.__transition) || !(n = n[t]); )
    if (!(e = e.parentNode))
      throw new Error(`transition ${t} not found`);
  return n;
}
function lx(e) {
  var t, n;
  e instanceof sn ? (t = e._id, e = e._name) : (t = Yp(), (n = sx).time = Jl(), e = e == null ? null : e + "");
  for (var i = this._groups, o = i.length, r = 0; r < o; ++r)
    for (var s = i[r], a = s.length, l, c = 0; c < a; ++c)
      (l = s[c]) && Qr(l, e, t, c, s, n || ax(l, t));
  return new sn(i, this._parents, e, t);
}
pi.prototype.interrupt = rE;
pi.prototype.transition = lx;
const Li = (e) => () => e;
function ux(e, {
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
function en(e, t, n) {
  this.k = e, this.x = t, this.y = n;
}
en.prototype = {
  constructor: en,
  scale: function(e) {
    return e === 1 ? this : new en(this.k * e, this.x, this.y);
  },
  translate: function(e, t) {
    return e === 0 & t === 0 ? this : new en(this.k, this.x + this.k * e, this.y + this.k * t);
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
var ao = new en(1, 0, 0);
en.prototype;
function Vs(e) {
  e.stopImmediatePropagation();
}
function xo(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function cx(e) {
  return (!e.ctrlKey || e.type === "wheel") && !e.button;
}
function dx() {
  var e = this;
  return e instanceof SVGElement ? (e = e.ownerSVGElement || e, e.hasAttribute("viewBox") ? (e = e.viewBox.baseVal, [[e.x, e.y], [e.x + e.width, e.y + e.height]]) : [[0, 0], [e.width.baseVal.value, e.height.baseVal.value]]) : [[0, 0], [e.clientWidth, e.clientHeight]];
}
function Tc() {
  return this.__zoom || ao;
}
function fx(e) {
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * (e.ctrlKey ? 10 : 1);
}
function px() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function hx(e, t, n) {
  var i = e.invertX(t[0][0]) - n[0][0], o = e.invertX(t[1][0]) - n[1][0], r = e.invertY(t[0][1]) - n[0][1], s = e.invertY(t[1][1]) - n[1][1];
  return e.translate(
    o > i ? (i + o) / 2 : Math.min(0, i) || Math.max(0, o),
    s > r ? (r + s) / 2 : Math.min(0, r) || Math.max(0, s)
  );
}
function vx() {
  var e = cx, t = dx, n = hx, i = fx, o = px, r = [0, 1 / 0], s = [[-1 / 0, -1 / 0], [1 / 0, 1 / 0]], a = 250, l = tr, c = Kr("start", "zoom", "end"), u, d, p, h = 500, y = 150, b = 0, m = 10;
  function x(k) {
    k.property("__zoom", Tc).on("wheel.zoom", M, { passive: !1 }).on("mousedown.zoom", D).on("dblclick.zoom", R).filter(o).on("touchstart.zoom", V).on("touchmove.zoom", T).on("touchend.zoom touchcancel.zoom", Z).style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  x.transform = function(k, I, E, A) {
    var P = k.selection ? k.selection() : k;
    P.property("__zoom", Tc), k !== P ? C(k, I, E, A) : P.interrupt().each(function() {
      _(this, arguments).event(A).start().zoom(null, typeof I == "function" ? I.apply(this, arguments) : I).end();
    });
  }, x.scaleBy = function(k, I, E, A) {
    x.scaleTo(k, function() {
      var P = this.__zoom.k, q = typeof I == "function" ? I.apply(this, arguments) : I;
      return P * q;
    }, E, A);
  }, x.scaleTo = function(k, I, E, A) {
    x.transform(k, function() {
      var P = t.apply(this, arguments), q = this.__zoom, J = E == null ? g(P) : typeof E == "function" ? E.apply(this, arguments) : E, le = q.invert(J), de = typeof I == "function" ? I.apply(this, arguments) : I;
      return n($(S(q, de), J, le), P, s);
    }, E, A);
  }, x.translateBy = function(k, I, E, A) {
    x.transform(k, function() {
      return n(this.__zoom.translate(
        typeof I == "function" ? I.apply(this, arguments) : I,
        typeof E == "function" ? E.apply(this, arguments) : E
      ), t.apply(this, arguments), s);
    }, null, A);
  }, x.translateTo = function(k, I, E, A, P) {
    x.transform(k, function() {
      var q = t.apply(this, arguments), J = this.__zoom, le = A == null ? g(q) : typeof A == "function" ? A.apply(this, arguments) : A;
      return n(ao.translate(le[0], le[1]).scale(J.k).translate(
        typeof I == "function" ? -I.apply(this, arguments) : -I,
        typeof E == "function" ? -E.apply(this, arguments) : -E
      ), q, s);
    }, A, P);
  };
  function S(k, I) {
    return I = Math.max(r[0], Math.min(r[1], I)), I === k.k ? k : new en(I, k.x, k.y);
  }
  function $(k, I, E) {
    var A = I[0] - E[0] * k.k, P = I[1] - E[1] * k.k;
    return A === k.x && P === k.y ? k : new en(k.k, A, P);
  }
  function g(k) {
    return [(+k[0][0] + +k[1][0]) / 2, (+k[0][1] + +k[1][1]) / 2];
  }
  function C(k, I, E, A) {
    k.on("start.zoom", function() {
      _(this, arguments).event(A).start();
    }).on("interrupt.zoom end.zoom", function() {
      _(this, arguments).event(A).end();
    }).tween("zoom", function() {
      var P = this, q = arguments, J = _(P, q).event(A), le = t.apply(P, q), de = E == null ? g(le) : typeof E == "function" ? E.apply(P, q) : E, ee = Math.max(le[1][0] - le[0][0], le[1][1] - le[0][1]), oe = P.__zoom, ne = typeof I == "function" ? I.apply(P, q) : I, Q = l(oe.invert(de).concat(ee / oe.k), ne.invert(de).concat(ee / ne.k));
      return function(K) {
        if (K === 1)
          K = ne;
        else {
          var F = Q(K), se = ee / F[2];
          K = new en(se, de[0] - F[0] * se, de[1] - F[1] * se);
        }
        J.zoom(null, K);
      };
    });
  }
  function _(k, I, E) {
    return !E && k.__zooming || new L(k, I);
  }
  function L(k, I) {
    this.that = k, this.args = I, this.active = 0, this.sourceEvent = null, this.extent = t.apply(k, I), this.taps = 0;
  }
  L.prototype = {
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
        new ux(k, {
          sourceEvent: this.sourceEvent,
          target: x,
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
    var E = _(this, I).event(k), A = this.__zoom, P = Math.max(r[0], Math.min(r[1], A.k * Math.pow(2, i.apply(this, arguments)))), q = Dt(k);
    if (E.wheel)
      (E.mouse[0][0] !== q[0] || E.mouse[0][1] !== q[1]) && (E.mouse[1] = A.invert(E.mouse[0] = q)), clearTimeout(E.wheel);
    else {
      if (A.k === P)
        return;
      E.mouse = [q, A.invert(q)], ir(this), E.start();
    }
    xo(k), E.wheel = setTimeout(J, y), E.zoom("mouse", n($(S(A, P), E.mouse[0], E.mouse[1]), E.extent, s));
    function J() {
      E.wheel = null, E.end();
    }
  }
  function D(k, ...I) {
    if (p || !e.apply(this, arguments))
      return;
    var E = k.currentTarget, A = _(this, I, !0).event(k), P = Ct(k.view).on("mousemove.zoom", de, !0).on("mouseup.zoom", ee, !0), q = Dt(k, E), J = k.clientX, le = k.clientY;
    Rp(k.view), Vs(k), A.mouse = [q, this.__zoom.invert(q)], ir(this), A.start();
    function de(oe) {
      if (xo(oe), !A.moved) {
        var ne = oe.clientX - J, Q = oe.clientY - le;
        A.moved = ne * ne + Q * Q > b;
      }
      A.event(oe).zoom("mouse", n($(A.that.__zoom, A.mouse[0] = Dt(oe, E), A.mouse[1]), A.extent, s));
    }
    function ee(oe) {
      P.on("mousemove.zoom mouseup.zoom", null), Dp(oe.view, A.moved), xo(oe), A.event(oe).end();
    }
  }
  function R(k, ...I) {
    if (e.apply(this, arguments)) {
      var E = this.__zoom, A = Dt(k.changedTouches ? k.changedTouches[0] : k, this), P = E.invert(A), q = E.k * (k.shiftKey ? 0.5 : 2), J = n($(S(E, q), A, P), t.apply(this, I), s);
      xo(k), a > 0 ? Ct(this).transition().duration(a).call(C, J, A, k) : Ct(this).call(x.transform, J, A, k);
    }
  }
  function V(k, ...I) {
    if (e.apply(this, arguments)) {
      var E = k.touches, A = E.length, P = _(this, I, k.changedTouches.length === A).event(k), q, J, le, de;
      for (Vs(k), J = 0; J < A; ++J)
        le = E[J], de = Dt(le, this), de = [de, this.__zoom.invert(de), le.identifier], P.touch0 ? !P.touch1 && P.touch0[2] !== de[2] && (P.touch1 = de, P.taps = 0) : (P.touch0 = de, q = !0, P.taps = 1 + !!u);
      u && (u = clearTimeout(u)), q && (P.taps < 2 && (d = de[0], u = setTimeout(function() {
        u = null;
      }, h)), ir(this), P.start());
    }
  }
  function T(k, ...I) {
    if (this.__zooming) {
      var E = _(this, I).event(k), A = k.changedTouches, P = A.length, q, J, le, de;
      for (xo(k), q = 0; q < P; ++q)
        J = A[q], le = Dt(J, this), E.touch0 && E.touch0[2] === J.identifier ? E.touch0[0] = le : E.touch1 && E.touch1[2] === J.identifier && (E.touch1[0] = le);
      if (J = E.that.__zoom, E.touch1) {
        var ee = E.touch0[0], oe = E.touch0[1], ne = E.touch1[0], Q = E.touch1[1], K = (K = ne[0] - ee[0]) * K + (K = ne[1] - ee[1]) * K, F = (F = Q[0] - oe[0]) * F + (F = Q[1] - oe[1]) * F;
        J = S(J, Math.sqrt(K / F)), le = [(ee[0] + ne[0]) / 2, (ee[1] + ne[1]) / 2], de = [(oe[0] + Q[0]) / 2, (oe[1] + Q[1]) / 2];
      } else if (E.touch0)
        le = E.touch0[0], de = E.touch0[1];
      else
        return;
      E.zoom("touch", n($(J, le, de), E.extent, s));
    }
  }
  function Z(k, ...I) {
    if (this.__zooming) {
      var E = _(this, I).event(k), A = k.changedTouches, P = A.length, q, J;
      for (Vs(k), p && clearTimeout(p), p = setTimeout(function() {
        p = null;
      }, h), q = 0; q < P; ++q)
        J = A[q], E.touch0 && E.touch0[2] === J.identifier ? delete E.touch0 : E.touch1 && E.touch1[2] === J.identifier && delete E.touch1;
      if (E.touch1 && !E.touch0 && (E.touch0 = E.touch1, delete E.touch1), E.touch0)
        E.touch0[1] = this.__zoom.invert(E.touch0[0]);
      else if (E.end(), E.taps === 2 && (J = Dt(J, this), Math.hypot(d[0] - J[0], d[1] - J[1]) < m)) {
        var le = Ct(this).on("dblclick.zoom");
        le && le.apply(this, arguments);
      }
    }
  }
  return x.wheelDelta = function(k) {
    return arguments.length ? (i = typeof k == "function" ? k : Li(+k), x) : i;
  }, x.filter = function(k) {
    return arguments.length ? (e = typeof k == "function" ? k : Li(!!k), x) : e;
  }, x.touchable = function(k) {
    return arguments.length ? (o = typeof k == "function" ? k : Li(!!k), x) : o;
  }, x.extent = function(k) {
    return arguments.length ? (t = typeof k == "function" ? k : Li([[+k[0][0], +k[0][1]], [+k[1][0], +k[1][1]]]), x) : t;
  }, x.scaleExtent = function(k) {
    return arguments.length ? (r[0] = +k[0], r[1] = +k[1], x) : [r[0], r[1]];
  }, x.translateExtent = function(k) {
    return arguments.length ? (s[0][0] = +k[0][0], s[1][0] = +k[1][0], s[0][1] = +k[0][1], s[1][1] = +k[1][1], x) : [[s[0][0], s[0][1]], [s[1][0], s[1][1]]];
  }, x.constrain = function(k) {
    return arguments.length ? (n = k, x) : n;
  }, x.duration = function(k) {
    return arguments.length ? (a = +k, x) : a;
  }, x.interpolate = function(k) {
    return arguments.length ? (l = k, x) : l;
  }, x.on = function() {
    var k = c.on.apply(c, arguments);
    return k === c ? x : k;
  }, x.clickDistance = function(k) {
    return arguments.length ? (b = (k = +k) * k, x) : Math.sqrt(b);
  }, x.tapDistance = function(k) {
    return arguments.length ? (m = +k, x) : m;
  }, x;
}
var Ee = /* @__PURE__ */ ((e) => (e.Left = "left", e.Top = "top", e.Right = "right", e.Bottom = "bottom", e))(Ee || {}), tu = /* @__PURE__ */ ((e) => (e.Partial = "partial", e.Full = "full", e))(tu || {}), In = /* @__PURE__ */ ((e) => (e.Bezier = "default", e.SimpleBezier = "simple-bezier", e.Straight = "straight", e.Step = "step", e.SmoothStep = "smoothstep", e))(In || {}), $n = /* @__PURE__ */ ((e) => (e.Strict = "strict", e.Loose = "loose", e))($n || {}), xr = /* @__PURE__ */ ((e) => (e.Arrow = "arrow", e.ArrowClosed = "arrowclosed", e))(xr || {}), Lo = /* @__PURE__ */ ((e) => (e.Free = "free", e.Vertical = "vertical", e.Horizontal = "horizontal", e))(Lo || {}), Xp = /* @__PURE__ */ ((e) => (e.TopLeft = "top-left", e.TopCenter = "top-center", e.TopRight = "top-right", e.BottomLeft = "bottom-left", e.BottomCenter = "bottom-center", e.BottomRight = "bottom-right", e))(Xp || {});
const gx = ["INPUT", "SELECT", "TEXTAREA"], mx = typeof document < "u" ? document : null;
function ul(e) {
  var t, n;
  const i = ((n = (t = e.composedPath) == null ? void 0 : t.call(e)) == null ? void 0 : n[0]) || e.target, o = typeof i?.hasAttribute == "function" ? i.hasAttribute("contenteditable") : !1, r = typeof i?.closest == "function" ? i.closest(".nokey") : null;
  return gx.includes(i?.nodeName) || o || !!r;
}
function yx(e) {
  return e.ctrlKey || e.metaKey || e.shiftKey || e.altKey;
}
function Oc(e, t, n, i) {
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
function wx(e, t) {
  return (n) => {
    if (!n.code && !n.key)
      return !1;
    const i = bx(n.code, e);
    return Array.isArray(e) ? e.some((o) => Oc(n[i], o, t, n.type === "keyup")) : Oc(n[i], e, t, n.type === "keyup");
  };
}
function bx(e, t) {
  return t.includes(e) ? "code" : "key";
}
function Bo(e, t) {
  const n = W(() => Le(t?.target) ?? mx), i = vt(Le(e) === !0);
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
  ), kp(["blur", "contextmenu"], a), hc(
    (...c) => s(...c),
    (c) => {
      var u, d;
      const p = Le(t?.actInsideInputWithModifier) ?? !0, h = Le(t?.preventDefault) ?? !1;
      if (o = yx(c), (!o || o && !p) && ul(c))
        return;
      const b = ((d = (u = c.composedPath) == null ? void 0 : u.call(c)) == null ? void 0 : d[0]) || c.target, m = b?.nodeName === "BUTTON" || b?.nodeName === "A";
      !h && (o || !m) && c.preventDefault(), i.value = !0;
    },
    { eventName: "keydown", target: n }
  ), hc(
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
    return c === null ? (a(), () => !1) : typeof c == "boolean" ? (a(), i.value = c, () => !1) : Array.isArray(c) || typeof c == "string" ? wx(c, r) : c;
  }
  return i;
}
const Kp = "vue-flow__node-desc", Zp = "vue-flow__edge-desc", kx = "vue-flow__aria-live", Jp = ["Enter", " ", "Escape"], to = {
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 }
};
function Sr(e) {
  return {
    ...e.computedPosition || { x: 0, y: 0 },
    width: e.dimensions.width || 0,
    height: e.dimensions.height || 0
  };
}
function Cr(e, t) {
  const n = Math.max(0, Math.min(e.x + e.width, t.x + t.width) - Math.max(e.x, t.x)), i = Math.max(0, Math.min(e.y + e.height, t.y + t.height) - Math.max(e.y, t.y));
  return Math.ceil(n * i);
}
function es(e) {
  return {
    width: e.offsetWidth,
    height: e.offsetHeight
  };
}
function an(e, t = 0, n = 1) {
  return Math.min(Math.max(e, t), n);
}
function Qp(e, t) {
  return {
    x: an(e.x, t[0][0], t[1][0]),
    y: an(e.y, t[0][1], t[1][1])
  };
}
function Ac(e) {
  const t = e.getRootNode();
  return "elementFromPoint" in t ? t : window.document;
}
function En(e) {
  return e && typeof e == "object" && "id" in e && "source" in e && "target" in e;
}
function Dn(e) {
  return e && typeof e == "object" && "id" in e && "position" in e && !En(e);
}
function To(e) {
  return Dn(e) && "computedPosition" in e;
}
function Bi(e) {
  return !Number.isNaN(e) && Number.isFinite(e);
}
function _x(e) {
  return Bi(e.width) && Bi(e.height) && Bi(e.x) && Bi(e.y);
}
function $x(e, t, n) {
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
function eh(e, t, n) {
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
function th(e, t, n, i) {
  const o = typeof e == "string" ? e : e.id, r = /* @__PURE__ */ new Set(), s = i === "source" ? "target" : "source";
  for (const a of n)
    a[s] === o && r.add(a[i]);
  return t.filter((a) => r.has(a.id));
}
function Ex(...e) {
  if (e.length === 3) {
    const [r, s, a] = e;
    return th(r, s, a, "target");
  }
  const [t, n] = e, i = typeof t == "string" ? t : t.id;
  return n.filter((r) => En(r) && r.source === i).map((r) => n.find((s) => Dn(s) && s.id === r.target));
}
function xx(...e) {
  if (e.length === 3) {
    const [r, s, a] = e;
    return th(r, s, a, "source");
  }
  const [t, n] = e, i = typeof t == "string" ? t : t.id;
  return n.filter((r) => En(r) && r.target === i).map((r) => n.find((s) => Dn(s) && s.id === r.source));
}
function nh({ source: e, sourceHandle: t, target: n, targetHandle: i }) {
  return `vueflow__edge-${e}${t ?? ""}-${n}${i ?? ""}`;
}
function Sx(e, t) {
  return t.some(
    (n) => En(n) && n.source === e.source && n.target === e.target && (n.sourceHandle === e.sourceHandle || !n.sourceHandle && !e.sourceHandle) && (n.targetHandle === e.targetHandle || !n.targetHandle && !e.targetHandle)
  );
}
function Qo({ x: e, y: t }, { x: n, y: i, zoom: o }) {
  return {
    x: e * o + n,
    y: t * o + i
  };
}
function ei({ x: e, y: t }, { x: n, y: i, zoom: o }, r = !1, s = [1, 1]) {
  const a = {
    x: (e - n) / o,
    y: (t - i) / o
  };
  return r ? ts(a, s) : a;
}
function oh(e, t) {
  return {
    x: Math.min(e.x, t.x),
    y: Math.min(e.y, t.y),
    x2: Math.max(e.x2, t.x2),
    y2: Math.max(e.y2, t.y2)
  };
}
function Nr({ x: e, y: t, width: n, height: i }) {
  return {
    x: e,
    y: t,
    x2: e + n,
    y2: t + i
  };
}
function ih({ x: e, y: t, x2: n, y2: i }) {
  return {
    x: e,
    y: t,
    width: n - e,
    height: i - t
  };
}
function Cx(e, t) {
  return ih(oh(Nr(e), Nr(t)));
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
    t = oh(
      t,
      Nr({
        ...i.computedPosition,
        ...i.dimensions
      })
    );
  }
  return ih(t);
}
function rh(e, t, n = { x: 0, y: 0, zoom: 1 }, i = !1, o = !1) {
  const r = {
    ...ei(t, n),
    width: t.width / n.zoom,
    height: t.height / n.zoom
  }, s = [];
  for (const a of e) {
    const { dimensions: l, selectable: c = !0, hidden: u = !1 } = a, d = l.width ?? a.width ?? null, p = l.height ?? a.height ?? null;
    if (o && !c || u)
      continue;
    const h = Cr(r, Sr(a)), y = d === null || p === null, b = i && h > 0, m = (d ?? 0) * (p ?? 0);
    (y || b || h >= m || a.dragging) && s.push(a);
  }
  return s;
}
function Mn(e, t) {
  const n = /* @__PURE__ */ new Set();
  if (typeof e == "string")
    n.add(e);
  else if (e.length >= 1)
    for (const i of e)
      n.add(i.id);
  return t.filter((i) => n.has(i.source) || n.has(i.target));
}
function Kn(e, t) {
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
  return vi(`The padding value "${e}" is invalid. Please provide a number or a string with a valid unit (px or %).`), 0;
}
function Nx(e, t, n) {
  if (typeof e == "string" || typeof e == "number") {
    const i = Kn(e, n), o = Kn(e, t);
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
    const i = Kn(e.top ?? e.y ?? 0, n), o = Kn(e.bottom ?? e.y ?? 0, n), r = Kn(e.left ?? e.x ?? 0, t), s = Kn(e.right ?? e.x ?? 0, t);
    return { top: i, right: s, bottom: o, left: r, x: r + s, y: i + o };
  }
  return { top: 0, right: 0, bottom: 0, left: 0, x: 0, y: 0 };
}
function Ix(e, t, n, i, o, r) {
  const { x: s, y: a } = Qo(e, { x: t, y: n, zoom: i }), { x: l, y: c } = Qo(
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
function Rc(e, t, n, i, o, r = 0.1) {
  const s = Nx(r, t, n), a = (t - s.x) / e.width, l = (n - s.y) / e.height, c = Math.min(a, l), u = an(c, i, o), d = e.x + e.width / 2, p = e.y + e.height / 2, h = t / 2 - d * u, y = n / 2 - p * u, b = Ix(e, h, y, u, t, n), m = {
    left: Math.min(b.left - s.left, 0),
    top: Math.min(b.top - s.top, 0),
    right: Math.min(b.right - s.right, 0),
    bottom: Math.min(b.bottom - s.bottom, 0)
  };
  return {
    x: h - m.left + m.right,
    y: y - m.top + m.bottom,
    zoom: u
  };
}
function Mx(e, t) {
  return {
    x: t.x + e.x,
    y: t.y + e.y,
    z: (e.z > t.z ? e.z : t.z) + 1
  };
}
function sh(e, t) {
  if (!e.parentNode)
    return !1;
  const n = t.get(e.parentNode);
  return n ? n.selected ? !0 : sh(n, t) : !1;
}
function ti(e, t) {
  return typeof e > "u" ? "" : typeof e == "string" ? e : `${t ? `${t}__` : ""}${Object.keys(e).sort().map((i) => `${i}=${e[i]}`).join("&")}`;
}
function cl(e) {
  const t = e.ctrlKey && ni() ? 10 : 1;
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * t;
}
function Dc(e, t, n) {
  return e < t ? an(Math.abs(e - t), 1, t) / t : e > n ? -an(Math.abs(e - n), 1, t) / t : 0;
}
function ah(e, t, n = 15, i = 40) {
  const o = Dc(e.x, i, t.width - i) * n, r = Dc(e.y, i, t.height - i) * n;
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
function Pc(e, t) {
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
            if (To(s) && (typeof a.position < "u" && (s.position = a.position), typeof a.dragging < "u" && (s.dragging = a.dragging), s.expandParent && s.parentNode)) {
              const l = t[r.indexOf(s.parentNode)];
              l && To(l) && Fs(s, l);
            }
            break;
          case "dimensions":
            if (To(s) && (typeof a.dimensions < "u" && (s.dimensions = a.dimensions), typeof a.updateStyle < "u" && a.updateStyle && (s.style = {
              ...s.style || {},
              width: `${(n = a.dimensions) == null ? void 0 : n.width}px`,
              height: `${(i = a.dimensions) == null ? void 0 : i.height}px`
            }), typeof a.resizing < "u" && (s.resizing = a.resizing), s.expandParent && s.parentNode)) {
              const l = t[r.indexOf(s.parentNode)];
              l && To(l) && (!!l.dimensions.width && !!l.dimensions.height ? Fs(s, l) : Ue(() => {
                Fs(s, l);
              }));
            }
            break;
        }
  return t;
}
function gn(e, t) {
  return {
    id: e,
    type: "select",
    selected: t
  };
}
function Lc(e) {
  return {
    item: e,
    type: "add"
  };
}
function Bc(e) {
  return {
    id: e,
    type: "remove"
  };
}
function Vc(e, t, n, i, o) {
  return {
    id: e,
    source: t,
    target: n,
    sourceHandle: i || null,
    targetHandle: o || null,
    type: "remove"
  };
}
function yn(e, t = /* @__PURE__ */ new Set(), n = !1) {
  const i = [];
  for (const [o, r] of e) {
    const s = t.has(o);
    !(r.selected === void 0 && !s) && r.selected !== s && (n && (r.selected = s), i.push(gn(r.id, s)));
  }
  return i;
}
const Fc = () => {
};
function Se(e) {
  const t = /* @__PURE__ */ new Set();
  let n = Fc, i = () => !1;
  const o = () => t.size > 0 || i(), r = (p) => {
    n = p;
  }, s = () => {
    n = Fc;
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
      return Yo(h), { off: h };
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
function zc(e, t, n) {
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
function Tx(e, t, n, i) {
  var o, r;
  const s = /* @__PURE__ */ new Map();
  for (const [a, l] of e)
    (l.selected || l.id === i) && (!l.parentNode || !sh(l, e)) && (l.draggable || t && typeof l.draggable > "u") && e.get(a) && s.set(a, {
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
function lh(e) {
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
function Ox(e, t, n) {
  const [i, o, r, s] = typeof e != "string" ? lh(e.padding) : [0, 0, 0, 0];
  return n && typeof n.computedPosition.x < "u" && typeof n.computedPosition.y < "u" && typeof n.dimensions.width < "u" && typeof n.dimensions.height < "u" ? [
    [n.computedPosition.x + s, n.computedPosition.y + i],
    [
      n.computedPosition.x + n.dimensions.width - o,
      n.computedPosition.y + n.dimensions.height - r
    ]
  ] : !1;
}
function Ax(e, t, n, i) {
  let o = e.extent || n;
  if ((o === "parent" || !Array.isArray(o) && o?.range === "parent") && !e.expandParent)
    if (e.parentNode && i && e.dimensions.width && e.dimensions.height) {
      const r = Ox(o, e, i);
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
    const [r, s, a, l] = lh(o.padding), c = i?.computedPosition.x || 0, u = i?.computedPosition.y || 0;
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
function Rx({ width: e, height: t }, n) {
  return [n[0], [n[1][0] - (e || 0), n[1][1] - (t || 0)]];
}
function ou(e, t, n, i, o) {
  const r = Rx(e.dimensions, Ax(e, n, i, o)), s = Qp(t, r);
  return {
    position: {
      x: s.x - (o?.computedPosition.x || 0),
      y: s.y - (o?.computedPosition.y || 0)
    },
    computedPosition: s
  };
}
function lo(e, t, n = Ee.Left, i = !1) {
  const o = (t?.x ?? 0) + e.computedPosition.x, r = (t?.y ?? 0) + e.computedPosition.y, { width: s, height: a } = t ?? Bx(e);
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
function Hc(e, t) {
  return e && (t ? e.find((n) => n.id === t) : e[0]) || null;
}
function Dx({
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
  const u = Nr({
    x: (0 - l.x) / l.zoom,
    y: (0 - l.y) / l.zoom,
    width: s / l.zoom,
    height: a / l.zoom
  }), d = Math.max(0, Math.min(u.x2, c.x2) - Math.max(u.x, c.x)), p = Math.max(0, Math.min(u.y2, c.y2) - Math.max(u.y, c.y));
  return Math.ceil(d * p) > 0;
}
function Px(e, t, n = !1) {
  const i = typeof e.zIndex == "number";
  let o = i ? e.zIndex : 0;
  const r = t(e.source), s = t(e.target);
  return !r || !s ? 0 : (n && (o = i ? e.zIndex : Math.max(r.computedPosition.z || 0, s.computedPosition.z || 0)), o);
}
var ot = /* @__PURE__ */ ((e) => (e.MISSING_STYLES = "MISSING_STYLES", e.MISSING_VIEWPORT_DIMENSIONS = "MISSING_VIEWPORT_DIMENSIONS", e.NODE_INVALID = "NODE_INVALID", e.NODE_NOT_FOUND = "NODE_NOT_FOUND", e.NODE_MISSING_PARENT = "NODE_MISSING_PARENT", e.NODE_TYPE_MISSING = "NODE_TYPE_MISSING", e.NODE_EXTENT_INVALID = "NODE_EXTENT_INVALID", e.EDGE_INVALID = "EDGE_INVALID", e.EDGE_NOT_FOUND = "EDGE_NOT_FOUND", e.EDGE_SOURCE_MISSING = "EDGE_SOURCE_MISSING", e.EDGE_TARGET_MISSING = "EDGE_TARGET_MISSING", e.EDGE_TYPE_MISSING = "EDGE_TYPE_MISSING", e.EDGE_SOURCE_TARGET_SAME = "EDGE_SOURCE_TARGET_SAME", e.EDGE_SOURCE_TARGET_MISSING = "EDGE_SOURCE_TARGET_MISSING", e.EDGE_ORPHANED = "EDGE_ORPHANED", e.USEVUEFLOW_OPTIONS = "USEVUEFLOW_OPTIONS", e))(ot || {});
const Uc = {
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
    super((i = Uc[t]) == null ? void 0 : i.call(Uc, ...n)), this.name = "VueFlowError", this.code = t, this.args = n;
  }
}
function iu(e) {
  return "clientX" in e;
}
function Lx(e) {
  return "sourceEvent" in e;
}
function Vt(e, t) {
  const n = iu(e);
  let i, o;
  return n ? (i = e.clientX, o = e.clientY) : "touches" in e && e.touches.length > 0 ? (i = e.touches[0].clientX, o = e.touches[0].clientY) : "changedTouches" in e && e.changedTouches.length > 0 ? (i = e.changedTouches[0].clientX, o = e.changedTouches[0].clientY) : (i = 0, o = 0), {
    x: i - (t?.left ?? 0),
    y: o - (t?.top ?? 0)
  };
}
const ni = () => {
  var e;
  return typeof navigator < "u" && ((e = navigator?.userAgent) == null ? void 0 : e.indexOf("Mac")) >= 0;
};
function Bx(e) {
  var t, n;
  return {
    width: ((t = e.dimensions) == null ? void 0 : t.width) ?? e.width ?? 0,
    height: ((n = e.dimensions) == null ? void 0 : n.height) ?? e.height ?? 0
  };
}
function ts(e, t = [1, 1]) {
  return {
    x: t[0] * Math.round(e.x / t[0]),
    y: t[1] * Math.round(e.y / t[1])
  };
}
const Vx = () => !0;
function Hs(e) {
  e?.classList.remove("valid", "connecting", "vue-flow__handle-valid", "vue-flow__handle-connecting");
}
function Fx(e, t, n) {
  const i = [], o = {
    x: e.x - n,
    y: e.y - n,
    width: n * 2,
    height: n * 2
  };
  for (const r of t.values())
    Cr(o, Sr(r)) > 0 && i.push(r);
  return i;
}
const zx = 250;
function Hx(e, t, n, i) {
  var o, r;
  let s = [], a = Number.POSITIVE_INFINITY;
  const l = Fx(e, n, t + zx);
  for (const c of l) {
    const u = [...((o = c.handleBounds) == null ? void 0 : o.source) ?? [], ...((r = c.handleBounds) == null ? void 0 : r.target) ?? []];
    for (const d of u) {
      if (i.nodeId === d.nodeId && i.type === d.type && i.id === d.id)
        continue;
      const { x: p, y: h } = lo(c, d, d.position, !0), y = Math.sqrt((p - e.x) ** 2 + (h - e.y) ** 2);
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
function qc(e, {
  handle: t,
  connectionMode: n,
  fromNodeId: i,
  fromHandleId: o,
  fromType: r,
  doc: s,
  lib: a,
  flowId: l,
  isValidConnection: c = Vx
}, u, d, p, h) {
  const y = r === "target", b = t ? s.querySelector(`.${a}-flow__handle[data-id="${l}-${t?.nodeId}-${t?.id}-${t?.type}"]`) : null, { x: m, y: x } = Vt(e), S = s.elementFromPoint(m, x), $ = S?.classList.contains(`${a}-flow__handle`) ? S : b, g = {
    handleDomNode: $,
    isValid: !1,
    connection: null,
    toHandle: null
  };
  if ($) {
    const C = uh(void 0, $), _ = $.getAttribute("data-nodeid"), L = $.getAttribute("data-handleid"), M = $.classList.contains("connectable"), D = $.classList.contains("connectableend");
    if (!_ || !C)
      return g;
    const R = {
      source: y ? _ : i,
      sourceHandle: y ? L : o,
      target: y ? i : _,
      targetHandle: y ? o : L
    };
    g.connection = R;
    const T = M && D && (n === $n.Strict ? y && C === "source" || !y && C === "target" : _ !== i || L !== o);
    g.isValid = T && c(R, {
      nodes: d,
      edges: u,
      sourceNode: p(R.source),
      targetNode: p(R.target)
    }), g.toHandle = ch(_, C, L, h, n, !0);
  }
  return g;
}
function uh(e, t) {
  return e || (t?.classList.contains("target") ? "target" : t?.classList.contains("source") ? "source" : null);
}
function Ux(e, t) {
  let n = null;
  return t ? n = "valid" : e && !t && (n = "invalid"), n;
}
function qx(e, t) {
  let n = null;
  return t ? n = !0 : e && !t && (n = !1), n;
}
function ch(e, t, n, i, o, r = !1) {
  var s, a, l;
  const c = i.get(e);
  if (!c)
    return null;
  const u = o === $n.Strict ? (s = c.handleBounds) == null ? void 0 : s[t] : [...((a = c.handleBounds) == null ? void 0 : a.source) ?? [], ...((l = c.handleBounds) == null ? void 0 : l.target) ?? []], d = (n ? u?.find((p) => p.id === n) : u?.[0]) ?? null;
  return d && r ? { ...d, ...lo(c, d, d.position, !0) } : d;
}
const dl = {
  [Ee.Left]: Ee.Right,
  [Ee.Right]: Ee.Left,
  [Ee.Top]: Ee.Bottom,
  [Ee.Bottom]: Ee.Top
}, Wx = ["production", "prod"];
function vi(e, ...t) {
  dh() && console.warn(`[Vue Flow]: ${e}`, ...t);
}
function dh() {
  return !Wx.includes("production");
}
function Wc(e, t, n, i, o) {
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
      ...es(s)
    };
  }) : null;
}
function fl(e, t, n, i, o, r = !1, s) {
  o.value = !1, e.selected ? (r || e.selected && t) && (i([e]), Ue(() => {
    s.blur();
  })) : n([e]);
}
function et(e) {
  return typeof f(e) < "u";
}
function jx(e, t, n, i) {
  if (!e || !e.source || !e.target)
    return n(new st(ot.EDGE_INVALID, e?.id ?? "[ID UNKNOWN]")), !1;
  let o;
  return En(e) ? o = e : o = {
    ...e,
    id: nh(e)
  }, o = eh(o, void 0, i), Sx(o, t) ? !1 : o;
}
function Gx(e, t, n, i, o) {
  if (!t.source || !t.target)
    return o(new st(ot.EDGE_INVALID, e.id)), !1;
  if (!n)
    return o(new st(ot.EDGE_NOT_FOUND, e.id)), !1;
  const { id: r, ...s } = e;
  return {
    ...s,
    id: i ? nh(t) : r,
    source: t.source,
    target: t.target,
    sourceHandle: t.sourceHandle,
    targetHandle: t.targetHandle
  };
}
function jc(e, t, n) {
  const i = {}, o = [];
  for (let r = 0; r < e.length; ++r) {
    const s = e[r];
    if (!Dn(s)) {
      n(
        new st(ot.NODE_INVALID, s?.id) || `[ID UNKNOWN|INDEX ${r}]`
      );
      continue;
    }
    const a = $x(s, t(s.id), s.parentNode);
    s.parentNode && (i[s.parentNode] = !0), o[r] = a;
  }
  for (const r of o) {
    const s = t(r.parentNode) || o.find((a) => a.id === r.parentNode);
    r.parentNode && !s && n(new st(ot.NODE_MISSING_PARENT, r.id, r.parentNode)), (r.parentNode || i[r.id]) && (i[r.id] && (r.isParent = !0), s && (s.isParent = !0));
  }
  return o;
}
function Gc(e, t, n, i, o, r) {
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
    Gc("source", l, u, e, o, s), Gc("target", l, c, e, r, a);
  }
}
function Yc(e, t) {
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
    const u = En(c) ? c : jx(c, a, o, r);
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
      ...eh(u, h, r),
      sourceNode: d,
      targetNode: p
    });
  }
  return l;
}
const Xc = Symbol("vueFlow"), ru = Symbol("nodeId"), fh = Symbol("nodeRef"), Yx = Symbol("edgeId"), Xx = Symbol("edgeRef"), ns = Symbol("slots");
function ph(e) {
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
    nodesSelectionActive: b,
    selectNodesOnDrag: m,
    removeSelectedElements: x,
    addSelectedNodes: S,
    updateNodePositions: $,
    emits: g
  } = He(), { onStart: C, onDrag: _, onStop: L, onClick: M, el: D, disabled: R, id: V, selectable: T, dragHandle: Z } = e, k = vt(!1);
  let I = [], E, A = null, P = { x: void 0, y: void 0 }, q = { x: 0, y: 0 }, J = null, le = !1, de = !1, ee = 0, oe = !1;
  const ne = hh(), Q = ({ x: be, y: xe }) => {
    P = { x: be, y: xe };
    let U = !1;
    if (I = I.map((H) => {
      const O = { x: be - H.distance.x, y: xe - H.distance.y }, { computedPosition: z } = ou(
        H,
        n.value ? ts(O, i.value) : O,
        g.error,
        s.value,
        H.parentNode ? h(H.parentNode) : void 0
      );
      return U = U || H.position.x !== z.x || H.position.y !== z.y, H.position = z, H;
    }), de = de || U, !!U && ($(I, !0, !0), k.value = !0, J)) {
      const [H, O] = zs({
        id: V,
        dragItems: I,
        findNode: h
      });
      _({ event: J, node: H, nodes: O });
    }
  }, K = () => {
    if (!A)
      return;
    const [be, xe] = ah(q, A, u.value);
    if (be !== 0 || xe !== 0) {
      const U = {
        x: (P.x ?? 0) - be / l.value.zoom,
        y: (P.y ?? 0) - xe / l.value.zoom
      };
      p({ x: be, y: xe }) && Q(U);
    }
    ee = requestAnimationFrame(K);
  }, F = (be, xe) => {
    le = !0;
    const U = h(V);
    !m.value && !y.value && U && (U.selected || x()), U && Le(T) && m.value && fl(
      U,
      y.value,
      S,
      x,
      b,
      !1,
      xe
    );
    const H = ne(be.sourceEvent);
    if (P = H, I = Tx(r.value, d.value, H, V), I.length) {
      const [O, z] = zs({
        id: V,
        dragItems: I,
        findNode: h
      });
      C({ event: be.sourceEvent, node: O, nodes: z });
    }
  }, se = (be, xe) => {
    var U;
    be.sourceEvent.type === "touchmove" && be.sourceEvent.touches.length > 1 || (de = !1, a.value === 0 && F(be, xe), P = ne(be.sourceEvent), A = ((U = t.value) == null ? void 0 : U.getBoundingClientRect()) || null, q = Vt(be.sourceEvent, A));
  }, ye = (be, xe) => {
    const U = ne(be.sourceEvent);
    if (!oe && le && c.value && (oe = !0, K()), !le) {
      const H = U.xSnapped - (P.x ?? 0), O = U.ySnapped - (P.y ?? 0);
      Math.sqrt(H * H + O * O) > a.value && F(be, xe);
    }
    (P.x !== U.xSnapped || P.y !== U.ySnapped) && I.length && le && (J = be.sourceEvent, q = Vt(be.sourceEvent, A), Q(U));
  }, Te = (be) => {
    let xe = !1;
    if (!le && !k.value && !y.value) {
      const U = be.sourceEvent, H = ne(U), O = H.xSnapped - (P.x ?? 0), z = H.ySnapped - (P.y ?? 0), X = Math.sqrt(O * O + z * z);
      X !== 0 && X <= a.value && (M?.(U), xe = !0);
    }
    if (I.length && !xe) {
      de && ($(I, !1, !1), de = !1);
      const [U, H] = zs({
        id: V,
        dragItems: I,
        findNode: h
      });
      L({ event: be.sourceEvent, node: U, nodes: H });
    }
    I = [], k.value = !1, oe = !1, le = !1, P = { x: void 0, y: void 0 }, cancelAnimationFrame(ee);
  };
  return Ne([() => Le(R), D], ([be, xe], U, H) => {
    if (xe) {
      const O = Ct(xe);
      be || (E = _$().on("start", (z) => se(z, xe)).on("drag", (z) => ye(z, xe)).on("end", (z) => Te(z)).filter((z) => {
        const X = z.target, pe = Le(Z);
        return !z.button && (!o.value || !zc(X, `.${o.value}`, xe) && (!pe || zc(X, pe, xe)));
      }), O.call(E)), H(() => {
        O.on(".drag", null), E && (E.on("start", null), E.on("drag", null), E.on("end", null));
      });
    }
  }), k;
}
function Kx() {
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
function Zx(e, t) {
  const n = Kx();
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
function hh() {
  const { viewport: e, snapGrid: t, snapToGrid: n, vueFlowRef: i } = He();
  return (o) => {
    var r;
    const s = ((r = i.value) == null ? void 0 : r.getBoundingClientRect()) ?? { left: 0, top: 0 }, a = Lx(o) ? o.sourceEvent : o, { x: l, y: c } = Vt(a, s), u = ei({ x: l, y: c }, e.value), { x: d, y: p } = n.value ? ts(u, t.value) : u;
    return {
      xSnapped: d,
      ySnapped: p,
      ...u
    };
  };
}
function Vi() {
  return !0;
}
function vh({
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
    autoPanSpeed: b,
    findNode: m,
    panBy: x,
    startConnection: S,
    updateConnection: $,
    endConnection: g,
    emits: C,
    viewport: _,
    edges: L,
    nodes: M,
    isValidConnection: D,
    nodeLookup: R
  } = He();
  let V = null, T = !1, Z = null;
  function k(E) {
    var A;
    const P = Le(n) === "target", q = iu(E), J = Ac(E.target), le = E.currentTarget;
    if (le && (q && E.button === 0 || !q)) {
      let de = function(ke) {
        U = Vt(ke, Te), Q = Hx(
          ei(U, _.value, !1, [1, 1]),
          u.value,
          R.value,
          z
        ), H || (O(), H = !0);
        const Oe = qc(
          ke,
          {
            handle: Q,
            connectionMode: c.value,
            fromNodeId: Le(t),
            fromHandleId: Le(e),
            fromType: P ? "target" : "source",
            isValidConnection: ne,
            doc: J,
            lib: "vue",
            flowId: a,
            nodeLookup: R.value
          },
          L.value,
          M.value,
          m,
          R.value
        );
        Z = Oe.handleDomNode, V = Oe.connection, T = qx(!!Q, Oe.isValid);
        const De = {
          // from stays the same
          ...Ie,
          isValid: T,
          to: Oe.toHandle && T ? Qo({ x: Oe.toHandle.x, y: Oe.toHandle.y }, _.value) : U,
          toHandle: Oe.toHandle,
          toPosition: T && Oe.toHandle ? Oe.toHandle.position : dl[z.position],
          toNode: Oe.toHandle ? R.value.get(Oe.toHandle.nodeId) : null
        };
        if (T && Q && Ie?.toHandle && De.toHandle && Ie.toHandle.type === De.toHandle.type && Ie.toHandle.nodeId === De.toHandle.nodeId && Ie.toHandle.id === De.toHandle.id && Ie.to.x === De.to.x && Ie.to.y === De.to.y)
          return;
        const Ve = Q ?? Oe.toHandle;
        if ($(
          Ve && T ? Qo(
            {
              x: Ve.x,
              y: Ve.y
            },
            _.value
          ) : U,
          Ve,
          Ux(!!Ve, T)
        ), Ie = De, !Q && !T && !Z)
          return Hs(xe);
        V && V.source !== V.target && Z && (Hs(xe), xe = Z, Z.classList.add("connecting", "vue-flow__handle-connecting"), Z.classList.toggle("valid", !!T), Z.classList.toggle("vue-flow__handle-valid", !!T));
      }, ee = function(ke) {
        "touches" in ke && ke.touches.length > 0 || ((Q || Z) && V && T && (r ? r(ke, V) : C.connect(V)), C.connectEnd(ke), o && s?.(ke), Hs(xe), cancelAnimationFrame(K), g(ke), H = !1, T = !1, V = null, Z = null, J.removeEventListener("mousemove", de), J.removeEventListener("mouseup", ee), J.removeEventListener("touchmove", de), J.removeEventListener("touchend", ee));
      };
      const oe = m(Le(t));
      let ne = Le(i) || D.value || Vi;
      !ne && oe && (ne = (P ? oe.isValidSourcePos : oe.isValidTargetPos) || Vi);
      let Q, K = 0;
      const { x: F, y: se } = Vt(E), ye = uh(Le(o), le), Te = (A = l.value) == null ? void 0 : A.getBoundingClientRect();
      if (!Te || !ye)
        return;
      const be = ch(Le(t), ye, Le(e), R.value, c.value);
      if (!be)
        return;
      let xe, U = Vt(E, Te), H = !1;
      const O = () => {
        if (!y.value)
          return;
        const [ke, Oe] = ah(U, Te, b.value);
        x({ x: ke, y: Oe }), K = requestAnimationFrame(O);
      }, z = {
        ...be,
        nodeId: Le(t),
        type: ye,
        position: be.position
      }, X = R.value.get(Le(t)), $e = {
        inProgress: !0,
        isValid: null,
        from: lo(X, z, Ee.Left, !0),
        fromHandle: z,
        fromPosition: z.position,
        fromNode: X,
        to: U,
        toHandle: null,
        toPosition: dl[z.position],
        toNode: null
      };
      S(
        {
          nodeId: Le(t),
          id: Le(e),
          type: ye,
          position: le?.getAttribute("data-handlepos") || Ee.Top,
          ...U
        },
        {
          x: F - Te.left,
          y: se - Te.top
        }
      ), C.connectStart({ event: E, nodeId: Le(t), handleId: Le(e), handleType: ye });
      let Ie = $e;
      J.addEventListener("mousemove", de), J.addEventListener("mouseup", ee), J.addEventListener("touchmove", de), J.addEventListener("touchend", ee);
    }
  }
  function I(E) {
    var A, P;
    if (!d.value)
      return;
    const q = Le(n) === "target";
    if (!p.value) {
      C.clickConnectStart({ event: E, nodeId: Le(t), handleId: Le(e) }), S(
        {
          nodeId: Le(t),
          type: Le(n),
          id: Le(e),
          position: Ee.Top,
          ...Vt(E)
        },
        void 0,
        !0
      );
      return;
    }
    let J = Le(i) || D.value || Vi;
    const le = m(Le(t));
    if (!J && le && (J = (q ? le.isValidSourcePos : le.isValidTargetPos) || Vi), le && (typeof le.connectable > "u" ? h.value : le.connectable) === !1)
      return;
    const de = Ac(E.target), ee = qc(
      E,
      {
        handle: {
          nodeId: Le(t),
          id: Le(e),
          type: Le(n),
          position: Ee.Top,
          ...Vt(E)
        },
        connectionMode: c.value,
        fromNodeId: p.value.nodeId,
        fromHandleId: p.value.id ?? null,
        fromType: p.value.type,
        isValidConnection: J,
        doc: de,
        lib: "vue",
        flowId: a,
        nodeLookup: R.value
      },
      L.value,
      M.value,
      m,
      R.value
    ), oe = ((A = ee.connection) == null ? void 0 : A.source) === ((P = ee.connection) == null ? void 0 : P.target);
    ee.isValid && ee.connection && !oe && C.connect(ee.connection), C.clickConnectEnd(E), g(E, !0);
  }
  return {
    handlePointerDown: k,
    handleClick: I
  };
}
function Jx() {
  return Tt(ru, "");
}
function gh(e) {
  const t = e ?? Jx() ?? "", n = Tt(fh, G(null)), { findNode: i, edges: o, emits: r } = He(), s = i(t);
  return s || r.error(new st(ot.NODE_NOT_FOUND, t)), {
    id: t,
    nodeEl: n,
    node: s,
    parentNode: W(() => i(s.parentNode)),
    connectedEdges: W(() => Mn([s], o.value))
  };
}
function Qx() {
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
function eS(e, t) {
  const n = Qx();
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
function mh() {
  const { getSelectedNodes: e, nodeExtent: t, updateNodePositions: n, findNode: i, snapGrid: o, snapToGrid: r, nodesDraggable: s, emits: a } = He();
  return (l, c = !1) => {
    const u = r.value ? o.value[0] : 5, d = r.value ? o.value[1] : 5, p = c ? 4 : 1, h = l.x * u * p, y = l.y * d * p, b = [];
    for (const m of e.value)
      if (m.draggable || s && typeof m.draggable > "u") {
        const x = { x: m.computedPosition.x + h, y: m.computedPosition.y + y }, { position: S } = ou(
          m,
          x,
          a.error,
          t.value,
          m.parentNode ? i(m.parentNode) : void 0
        );
        b.push({
          id: m.id,
          position: S,
          from: m.position,
          distance: { x: l.x, y: l.y },
          dimensions: m.dimensions
        });
      }
    n(b, !0, !1);
  };
}
const Fi = 0.1, tS = (e) => ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
function vn() {
  return vi("Viewport not initialized yet."), Promise.resolve(!1);
}
const nS = {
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
function oS(e) {
  function t(i, o) {
    return new Promise((r) => {
      e.d3Selection && e.d3Zoom ? e.d3Zoom.interpolate(o?.interpolate === "linear" ? Po : tr).scaleBy(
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
      const { x: c, y: u } = Qp({ x: -i, y: -o }, e.translateExtent), d = ao.translate(-c, -u).scale(r);
      e.d3Selection && e.d3Zoom ? (l = e.d3Zoom) == null || l.interpolate(s?.interpolate === "linear" ? Po : tr).transform(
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
      e.d3Selection && e.d3Zoom ? e.d3Zoom.interpolate(r?.interpolate === "linear" ? Po : tr).scaleTo(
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
      padding: Fi,
      includeHiddenNodes: !1,
      duration: 0
    }) => {
      var r, s;
      const a = [];
      for (const p of e.nodes)
        p.dimensions.width && p.dimensions.height && (o?.includeHiddenNodes || !p.hidden) && (!((r = o.nodes) != null && r.length) || (s = o.nodes) != null && s.length && o.nodes.includes(p.id)) && a.push(p);
      if (!a.length)
        return Promise.resolve(!1);
      const l = nu(a), { x: c, y: u, zoom: d } = Rc(
        l,
        e.dimensions.width,
        e.dimensions.height,
        o.minZoom ?? e.minZoom,
        o.maxZoom ?? e.maxZoom,
        o.padding ?? Fi
      );
      return n(c, u, d, o);
    },
    setCenter: (o, r, s) => {
      const a = typeof s?.zoom < "u" ? s.zoom : e.maxZoom, l = e.dimensions.width / 2 - o * a, c = e.dimensions.height / 2 - r * a;
      return n(l, c, a, s);
    },
    fitBounds: (o, r = { padding: Fi }) => {
      const { x: s, y: a, zoom: l } = Rc(
        o,
        e.dimensions.width,
        e.dimensions.height,
        e.minZoom,
        e.maxZoom,
        r.padding ?? Fi
      );
      return n(s, a, l, r);
    },
    project: (o) => ei(o, e.viewport, e.snapToGrid, e.snapGrid),
    screenToFlowCoordinate: (o) => {
      if (e.vueFlowRef) {
        const { x: r, y: s } = e.vueFlowRef.getBoundingClientRect(), a = {
          x: o.x - r,
          y: o.y - s
        };
        return ei(a, e.viewport, e.snapToGrid, e.snapGrid);
      }
      return { x: 0, y: 0 };
    },
    flowToScreenCoordinate: (o) => {
      if (e.vueFlowRef) {
        const { x: r, y: s } = e.vueFlowRef.getBoundingClientRect(), a = {
          x: o.x + r,
          y: o.y + s
        };
        return Qo(a, e.viewport);
      }
      return { x: 0, y: 0 };
    }
  } : nS);
}
function Ws(e, t = 0, n = tS, i = () => {
}) {
  const o = typeof t == "number" && t > 0;
  return o || i(), o ? e.transition().duration(t).ease(n).on("end", i) : e;
}
function iS(e, t, n) {
  const i = qf(!0);
  return i.run(() => {
    const o = () => {
      i.run(() => {
        let b, m, x = !!(n.nodes.value.length || n.edges.value.length);
        b = Xn([e.modelValue, () => {
          var S, $;
          return ($ = (S = e.modelValue) == null ? void 0 : S.value) == null ? void 0 : $.length;
        }], ([S]) => {
          S && Array.isArray(S) && (m?.pause(), n.setElements(S), !m && !x && S.length ? x = !0 : m?.resume());
        }), m = Xn(
          [n.nodes, n.edges, () => n.edges.value.length, () => n.nodes.value.length],
          ([S, $]) => {
            var g;
            (g = e.modelValue) != null && g.value && Array.isArray(e.modelValue.value) && (b?.pause(), e.modelValue.value = [...S, ...$], Ue(() => {
              b?.resume();
            }));
          },
          { immediate: x }
        ), Zi(() => {
          b?.stop(), m?.stop();
        });
      });
    }, r = () => {
      i.run(() => {
        let b, m, x = !!n.nodes.value.length;
        b = Xn([e.nodes, () => {
          var S, $;
          return ($ = (S = e.nodes) == null ? void 0 : S.value) == null ? void 0 : $.length;
        }], ([S]) => {
          S && Array.isArray(S) && (m?.pause(), n.setNodes(S), !m && !x && S.length ? x = !0 : m?.resume());
        }), m = Xn(
          [n.nodes, () => n.nodes.value.length],
          ([S]) => {
            var $;
            ($ = e.nodes) != null && $.value && Array.isArray(e.nodes.value) && (b?.pause(), e.nodes.value = [...S], Ue(() => {
              b?.resume();
            }));
          },
          { immediate: x }
        ), Zi(() => {
          b?.stop(), m?.stop();
        });
      });
    }, s = () => {
      i.run(() => {
        let b, m, x = !!n.edges.value.length;
        b = Xn([e.edges, () => {
          var S, $;
          return ($ = (S = e.edges) == null ? void 0 : S.value) == null ? void 0 : $.length;
        }], ([S]) => {
          S && Array.isArray(S) && (m?.pause(), n.setEdges(S), !m && !x && S.length ? x = !0 : m?.resume());
        }), m = Xn(
          [n.edges, () => n.edges.value.length],
          ([S]) => {
            var $;
            ($ = e.edges) != null && $.value && Array.isArray(e.edges.value) && (b?.pause(), e.edges.value = [...S], Ue(() => {
              b?.resume();
            }));
          },
          { immediate: x }
        ), Zi(() => {
          b?.stop(), m?.stop();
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
        const b = async (m) => {
          let x = m;
          typeof t.autoConnect == "function" && (x = await t.autoConnect(m)), x !== !1 && n.addEdges([x]);
        };
        Ne(
          () => t.autoConnect,
          () => {
            et(t.autoConnect) && (n.autoConnect.value = t.autoConnect);
          },
          { immediate: !0 }
        ), Ne(
          n.autoConnect,
          (m, x, S) => {
            m ? n.onConnect(b) : n.hooks.value.connect.off(b), S(() => {
              n.hooks.value.connect.off(b);
            });
          },
          { immediate: !0 }
        );
      });
    }, h = () => {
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
      for (const m of Object.keys(t)) {
        const x = m;
        if (!b.includes(x)) {
          const S = Pe(() => t[x]), $ = n[x];
          Dl($) && i.run(() => {
            Ne(
              S,
              (g) => {
                et(g) && ($.value = g);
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
function rS() {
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
    error: Se((e) => vi(e.message))
  };
}
function sS(e, t) {
  const n = Un();
  ow(() => {
    for (const [o, r] of Object.entries(t.value)) {
      const s = (a) => {
        e(o, a);
      };
      r.setEmitter(s), Yo(r.removeEmitter), r.setHasEmitListeners(() => i(o)), Yo(r.removeHasEmitListeners);
    }
  });
  function i(o) {
    var r;
    const s = aS(o);
    return !!((r = n?.vnode.props) == null ? void 0 : r[s]);
  }
}
function aS(e) {
  const [t, ...n] = e.split(":");
  return `on${t.replace(/(?:^|-)(\w)/g, (o, r) => r.toUpperCase())}${n.length ? `:${n.join(":")}` : ""}`;
}
function yh() {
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
    panOnScrollMode: Lo.Free,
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
      type: In.Bezier,
      style: {}
    },
    connectionMode: $n.Loose,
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
    multiSelectionKeyCode: ni() ? "Meta" : "Control",
    zoomActivationKeyCode: ni() ? "Meta" : "Control",
    deleteKeyCode: "Backspace",
    panActivationKeyCode: "Space",
    hooks: rS(),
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
const lS = [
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
function uS(e, t, n) {
  const i = oS(e), o = (U) => {
    const H = U ?? [];
    e.hooks.updateNodeInternals.trigger(H);
  }, r = (U) => xx(U, e.nodes, e.edges), s = (U) => Ex(U, e.nodes, e.edges), a = (U) => Mn(U, e.edges), l = ({ id: U, type: H, nodeId: O }) => {
    var z;
    const X = U ? `-${H}-${U}` : `-${H}`;
    return Array.from(((z = e.connectionLookup.get(`${O}${X}`)) == null ? void 0 : z.values()) ?? []);
  }, c = (U) => {
    if (U)
      return t.value.get(U);
  }, u = (U) => {
    if (U)
      return n.value.get(U);
  }, d = (U, H, O) => {
    var z, X;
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
          y: Ie.position.y - (((X = ke?.computedPosition) == null ? void 0 : X.y) ?? 0)
        };
      }
      pe.push(Ie);
    }
    pe?.length && e.hooks.nodesChange.trigger(pe);
  }, p = (U) => {
    if (!e.vueFlowRef)
      return;
    const H = e.vueFlowRef.querySelector(".vue-flow__transformationpane");
    if (!H)
      return;
    const O = window.getComputedStyle(H), { m22: z } = new window.DOMMatrixReadOnly(O.transform), X = [];
    for (const pe of U) {
      const $e = pe, Ie = c($e.id);
      if (Ie) {
        const ke = es($e.nodeElement);
        if (!!(ke.width && ke.height && (Ie.dimensions.width !== ke.width || Ie.dimensions.height !== ke.height || $e.forceUpdate))) {
          const De = $e.nodeElement.getBoundingClientRect();
          Ie.dimensions = ke, Ie.handleBounds.source = Wc("source", $e.nodeElement, De, z, Ie.id), Ie.handleBounds.target = Wc("target", $e.nodeElement, De, z, Ie.id), X.push({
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
  }, h = (U, H) => {
    const O = /* @__PURE__ */ new Set(), z = /* @__PURE__ */ new Set();
    for (const $e of U)
      Dn($e) ? O.add($e.id) : En($e) && z.add($e.id);
    const X = yn(t.value, O, !0), pe = yn(n.value, z);
    if (e.multiSelectionActive) {
      for (const $e of O)
        X.push(gn($e, H));
      for (const $e of z)
        pe.push(gn($e, H));
    }
    X.length && e.hooks.nodesChange.trigger(X), pe.length && e.hooks.edgesChange.trigger(pe);
  }, y = (U) => {
    if (e.multiSelectionActive) {
      const H = U.map((O) => gn(O.id, !0));
      e.hooks.nodesChange.trigger(H);
      return;
    }
    e.hooks.nodesChange.trigger(yn(t.value, new Set(U.map((H) => H.id)), !0)), e.hooks.edgesChange.trigger(yn(n.value));
  }, b = (U) => {
    if (e.multiSelectionActive) {
      const H = U.map((O) => gn(O.id, !0));
      e.hooks.edgesChange.trigger(H);
      return;
    }
    e.hooks.edgesChange.trigger(yn(n.value, new Set(U.map((H) => H.id)))), e.hooks.nodesChange.trigger(yn(t.value, /* @__PURE__ */ new Set(), !0));
  }, m = (U) => {
    h(U, !0);
  }, x = (U) => {
    const O = (U || e.nodes).map((z) => (z.selected = !1, gn(z.id, !1)));
    e.hooks.nodesChange.trigger(O);
  }, S = (U) => {
    const O = (U || e.edges).map((z) => (z.selected = !1, gn(z.id, !1)));
    e.hooks.edgesChange.trigger(O);
  }, $ = (U) => {
    if (!U || !U.length)
      return h([], !1);
    const H = U.reduce(
      (O, z) => {
        const X = gn(z.id, !1);
        return Dn(z) ? O.nodes.push(X) : O.edges.push(X), O;
      },
      { nodes: [], edges: [] }
    );
    H.nodes.length && e.hooks.nodesChange.trigger(H.nodes), H.edges.length && e.hooks.edgesChange.trigger(H.edges);
  }, g = (U) => {
    var H;
    (H = e.d3Zoom) == null || H.scaleExtent([U, e.maxZoom]), e.minZoom = U;
  }, C = (U) => {
    var H;
    (H = e.d3Zoom) == null || H.scaleExtent([e.minZoom, U]), e.maxZoom = U;
  }, _ = (U) => {
    var H;
    (H = e.d3Zoom) == null || H.translateExtent(U), e.translateExtent = U;
  }, L = (U) => {
    e.nodeExtent = U, o();
  }, M = (U) => {
    var H;
    (H = e.d3Zoom) == null || H.clickDistance(U);
  }, D = (U) => {
    e.nodesDraggable = U, e.nodesConnectable = U, e.elementsSelectable = U;
  }, R = (U) => {
    const H = U instanceof Function ? U(e.nodes) : U;
    !e.initialized && !H.length || (e.nodes = jc(H, c, e.hooks.error.trigger));
  }, V = (U) => {
    const H = U instanceof Function ? U(e.edges) : U;
    if (!e.initialized && !H.length)
      return;
    const O = qs(
      H,
      e.isValidConnection,
      c,
      u,
      e.hooks.error.trigger,
      e.defaultEdgeOptions,
      e.nodes,
      e.edges
    );
    Us(e.connectionLookup, n.value, O), e.edges = O;
  }, T = (U) => {
    const H = U instanceof Function ? U([...e.nodes, ...e.edges]) : U;
    !e.initialized && !H.length || (R(H.filter(Dn)), V(H.filter(En)));
  }, Z = (U) => {
    let H = U instanceof Function ? U(e.nodes) : U;
    H = Array.isArray(H) ? H : [H];
    const O = jc(H, c, e.hooks.error.trigger), z = [];
    for (const X of O)
      z.push(Lc(X));
    z.length && e.hooks.nodesChange.trigger(z);
  }, k = (U) => {
    let H = U instanceof Function ? U(e.edges) : U;
    H = Array.isArray(H) ? H : [H];
    const O = qs(
      H,
      e.isValidConnection,
      c,
      u,
      e.hooks.error.trigger,
      e.defaultEdgeOptions,
      e.nodes,
      e.edges
    ), z = [];
    for (const X of O)
      z.push(Lc(X));
    z.length && e.hooks.edgesChange.trigger(z);
  }, I = (U, H = !0, O = !1) => {
    const z = U instanceof Function ? U(e.nodes) : U, X = Array.isArray(z) ? z : [z], pe = [], $e = [];
    function Ie(Oe) {
      const De = a(Oe);
      for (const Ve of De)
        (!et(Ve.deletable) || Ve.deletable) && $e.push(Vc(Ve.id, Ve.source, Ve.target, Ve.sourceHandle, Ve.targetHandle));
    }
    function ke(Oe) {
      const De = [];
      for (const Ve of e.nodes)
        Ve.parentNode === Oe && De.push(Ve);
      if (De.length) {
        for (const Ve of De)
          pe.push(Bc(Ve.id));
        H && Ie(De);
        for (const Ve of De)
          ke(Ve.id);
      }
    }
    for (const Oe of X) {
      const De = typeof Oe == "string" ? c(Oe) : Oe;
      De && (et(De.deletable) && !De.deletable || (pe.push(Bc(De.id)), H && Ie([De]), O && ke(De.id)));
    }
    $e.length && e.hooks.edgesChange.trigger($e), pe.length && e.hooks.nodesChange.trigger(pe);
  }, E = (U) => {
    const H = U instanceof Function ? U(e.edges) : U, O = Array.isArray(H) ? H : [H], z = [];
    for (const X of O) {
      const pe = typeof X == "string" ? u(X) : X;
      pe && (et(pe.deletable) && !pe.deletable || z.push(
        Vc(
          typeof X == "string" ? X : X.id,
          pe.source,
          pe.target,
          pe.sourceHandle,
          pe.targetHandle
        )
      ));
    }
    e.hooks.edgesChange.trigger(z);
  }, A = (U, H, O = !0) => {
    const z = u(U.id);
    if (!z)
      return !1;
    const X = e.edges.indexOf(z), pe = Gx(U, H, z, O, e.hooks.error.trigger);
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
      return e.edges = e.edges.map((Ie, ke) => ke === X ? $e : Ie), Us(e.connectionLookup, n.value, [$e]), $e;
    }
    return !1;
  }, P = (U, H, O = { replace: !1 }) => {
    const z = u(U);
    if (!z)
      return;
    const X = typeof H == "function" ? H(z) : H;
    z.data = O.replace ? X : { ...z.data, ...X };
  }, q = (U) => Pc(U, e.nodes), J = (U) => {
    const H = Pc(U, e.edges);
    return Us(e.connectionLookup, n.value, H), H;
  }, le = (U, H, O = { replace: !1 }) => {
    const z = c(U);
    if (!z)
      return;
    const X = typeof H == "function" ? H(z) : H;
    O.replace ? e.nodes.splice(e.nodes.indexOf(z), 1, X) : Object.assign(z, X);
  }, de = (U, H, O = { replace: !1 }) => {
    const z = c(U);
    if (!z)
      return;
    const X = typeof H == "function" ? H(z) : H;
    z.data = O.replace ? X : { ...z.data, ...X };
  }, ee = (U, H, O = !1) => {
    O ? e.connectionClickStartHandle = U : e.connectionStartHandle = U, e.connectionEndHandle = null, e.connectionStatus = null, H && (e.connectionPosition = H);
  }, oe = (U, H = null, O = null) => {
    e.connectionStartHandle && (e.connectionPosition = U, e.connectionEndHandle = H, e.connectionStatus = O);
  }, ne = (U, H) => {
    e.connectionPosition = { x: Number.NaN, y: Number.NaN }, e.connectionEndHandle = null, e.connectionStatus = null, H ? e.connectionClickStartHandle = null : e.connectionStartHandle = null;
  }, Q = (U) => {
    const H = _x(U), O = H ? null : To(U) ? U : c(U.id);
    return !H && !O ? [null, null, H] : [H ? U : Sr(O), O, H];
  }, K = (U, H = !0, O = e.nodes) => {
    const [z, X, pe] = Q(U);
    if (!z)
      return [];
    const $e = [];
    for (const Ie of O || e.nodes) {
      if (!pe && (Ie.id === X.id || !Ie.computedPosition))
        continue;
      const ke = Sr(Ie), Oe = Cr(ke, z);
      (H && Oe > 0 || Oe >= ke.width * ke.height || Oe >= Number(z.width) * Number(z.height)) && $e.push(Ie);
    }
    return $e;
  }, F = (U, H, O = !0) => {
    const [z] = Q(U);
    if (!z)
      return !1;
    const X = Cr(z, H);
    return O && X > 0 || X >= Number(z.width) * Number(z.height);
  }, se = (U) => {
    const { viewport: H, dimensions: O, d3Zoom: z, d3Selection: X, translateExtent: pe } = e;
    if (!z || !X || !U.x && !U.y)
      return !1;
    const $e = ao.translate(H.x + U.x, H.y + U.y).scale(H.zoom), Ie = [
      [0, 0],
      [O.width, O.height]
    ], ke = z.constrain()($e, Ie, pe), Oe = e.viewport.x !== ke.x || e.viewport.y !== ke.y || e.viewport.zoom !== ke.k;
    return z.transform(X, ke), Oe;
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
    const X = () => {
      et(H.maxZoom) && C(H.maxZoom), et(H.minZoom) && g(H.minZoom), et(H.translateExtent) && _(H.translateExtent);
    };
    for (const pe of Object.keys(H)) {
      const $e = pe, Ie = H[$e];
      ![...lS, ...O].includes($e) && et(Ie) && (e[$e] = Ie);
    }
    el(() => e.d3Zoom).not.toBeNull().then(X), e.initialized || (e.initialized = !0);
  };
  return {
    updateNodePositions: d,
    updateNodeDimensions: p,
    setElements: T,
    setNodes: R,
    setEdges: V,
    addNodes: Z,
    addEdges: k,
    removeNodes: I,
    removeEdges: E,
    findNode: c,
    findEdge: u,
    updateEdge: A,
    updateEdgeData: P,
    updateNode: le,
    updateNodeData: de,
    applyEdgeChanges: J,
    applyNodeChanges: q,
    addSelectedElements: m,
    addSelectedNodes: y,
    addSelectedEdges: b,
    setMinZoom: g,
    setMaxZoom: C,
    setTranslateExtent: _,
    setNodeExtent: L,
    setPaneClickDistance: M,
    removeSelectedElements: $,
    removeSelectedNodes: x,
    removeSelectedEdges: S,
    startConnection: ee,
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
    panBy: se,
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
          handleBounds: X,
          selected: pe,
          dimensions: $e,
          isParent: Ie,
          resizing: ke,
          dragging: Oe,
          events: De,
          ...Ve
        } = O;
        U.push(Ve);
      }
      for (const O of e.edges) {
        const { selected: z, sourceNode: X, targetNode: pe, events: $e, ...Ie } = O;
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
      const { nodes: O, edges: z, position: X, zoom: pe, viewport: $e } = U;
      O && R(O), z && V(z);
      const [Ie, ke] = $e?.x && $e?.y ? [$e.x, $e.y] : X ?? [null, null];
      if (Ie && ke) {
        const Oe = $e?.zoom || pe || e.viewport.zoom;
        return el(() => i.value.viewportInitialized).toBe(!0).then(() => {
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
      const U = yh();
      if (e.edges = [], e.nodes = [], e.d3Zoom && e.d3Selection) {
        const H = ao.translate(U.defaultViewport.x ?? 0, U.defaultViewport.y ?? 0).scale(an(U.defaultViewport.zoom ?? 1, U.minZoom, U.maxZoom)), O = e.viewportRef.getBoundingClientRect(), z = [
          [0, 0],
          [O.width, O.height]
        ], X = e.d3Zoom.constrain()(H, z, U.translateExtent);
        e.d3Zoom.transform(e.d3Selection, X);
      }
      ye(U);
    },
    $destroy: () => {
    }
  };
}
const cS = ["data-id", "data-handleid", "data-nodeid", "data-handlepos"], dS = {
  name: "Handle",
  compatConfig: { MODE: 3 }
}, Pn = /* @__PURE__ */ Ce({
  ...dS,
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
    const n = ew(e, ["position", "connectable", "connectableStart", "connectableEnd", "id"]), i = Pe(() => n.type ?? "source"), o = Pe(() => n.isValidConnection ?? null), {
      id: r,
      connectionStartHandle: s,
      connectionClickStartHandle: a,
      connectionEndHandle: l,
      vueFlowRef: c,
      nodesConnectable: u,
      noDragClassName: d,
      noPanClassName: p
    } = He(), { id: h, node: y, nodeEl: b, connectedEdges: m } = gh(), x = G(), S = Pe(() => typeof e.connectableStart < "u" ? e.connectableStart : !0), $ = Pe(() => typeof e.connectableEnd < "u" ? e.connectableEnd : !0), g = Pe(
      () => {
        var V, T, Z, k, I, E;
        return ((V = s.value) == null ? void 0 : V.nodeId) === h && ((T = s.value) == null ? void 0 : T.id) === e.id && ((Z = s.value) == null ? void 0 : Z.type) === i.value || ((k = l.value) == null ? void 0 : k.nodeId) === h && ((I = l.value) == null ? void 0 : I.id) === e.id && ((E = l.value) == null ? void 0 : E.type) === i.value;
      }
    ), C = Pe(
      () => {
        var V, T, Z;
        return ((V = a.value) == null ? void 0 : V.nodeId) === h && ((T = a.value) == null ? void 0 : T.id) === e.id && ((Z = a.value) == null ? void 0 : Z.type) === i.value;
      }
    ), { handlePointerDown: _, handleClick: L } = vh({
      nodeId: h,
      handleId: e.id,
      isValidConnection: o,
      type: i
    }), M = W(() => typeof e.connectable == "string" && e.connectable === "single" ? !m.value.some((V) => {
      const T = V[`${i.value}Handle`];
      return V[i.value] !== h ? !1 : T ? T === e.id : !0;
    }) : typeof e.connectable == "number" ? m.value.filter((V) => {
      const T = V[`${i.value}Handle`];
      return V[i.value] !== h ? !1 : T ? T === e.id : !0;
    }).length < e.connectable : typeof e.connectable == "function" ? e.connectable(y, m.value) : et(e.connectable) ? e.connectable : u.value);
    je(() => {
      var V;
      if (!y.dimensions.width || !y.dimensions.height)
        return;
      const T = (V = y.handleBounds[i.value]) == null ? void 0 : V.find((q) => q.id === e.id);
      if (!c.value || T)
        return;
      const Z = c.value.querySelector(".vue-flow__transformationpane");
      if (!b.value || !x.value || !Z || !e.id)
        return;
      const k = b.value.getBoundingClientRect(), I = x.value.getBoundingClientRect(), E = window.getComputedStyle(Z), { m22: A } = new window.DOMMatrixReadOnly(E.transform), P = {
        id: e.id,
        position: e.position,
        x: (I.left - k.left) / A,
        y: (I.top - k.top) / A,
        type: i.value,
        nodeId: h,
        ...es(x.value)
      };
      y.handleBounds[i.value] = [...y.handleBounds[i.value] ?? [], P];
    });
    function D(V) {
      const T = iu(V);
      M.value && S.value && (T && V.button === 0 || !T) && _(V);
    }
    function R(V) {
      !h || !a.value && !S.value || M.value && L(V);
    }
    return t({
      handleClick: L,
      handlePointerDown: _,
      onClick: R,
      onPointerDown: D
    }), (V, T) => (w(), N("div", {
      ref_key: "handle",
      ref: x,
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
          connecting: C.value,
          connectablestart: S.value,
          connectableend: $.value,
          connectionindicator: M.value && (S.value && !g.value || $.value && g.value)
        }
      ]]),
      onMousedown: D,
      onTouchstartPassive: D,
      onClick: R
    }, [
      Ye(V.$slots, "default", { id: V.id })
    ], 42, cS));
  }
}), os = function({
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
    qe(Pn, { type: "target", position: t, connectable: i, isValidConnection: o }),
    typeof a != "string" && a ? qe(a) : qe(ce, [a]),
    qe(Pn, { type: "source", position: e, connectable: i, isValidConnection: r })
  ];
};
os.props = ["sourcePosition", "targetPosition", "label", "isValidTargetPos", "isValidSourcePos", "connectable", "data"];
os.inheritAttrs = !1;
os.compatConfig = { MODE: 3 };
const fS = os, is = function({
  targetPosition: e = Ee.Top,
  label: t,
  connectable: n = !0,
  isValidTargetPos: i,
  data: o
}) {
  const r = o.label ?? t;
  return [
    qe(Pn, { type: "target", position: e, connectable: n, isValidConnection: i }),
    typeof r != "string" && r ? qe(r) : qe(ce, [r])
  ];
};
is.props = ["targetPosition", "label", "isValidTargetPos", "connectable", "data"];
is.inheritAttrs = !1;
is.compatConfig = { MODE: 3 };
const pS = is, rs = function({
  sourcePosition: e = Ee.Bottom,
  label: t,
  connectable: n = !0,
  isValidSourcePos: i,
  data: o
}) {
  const r = o.label ?? t;
  return [
    typeof r != "string" && r ? qe(r) : qe(ce, [r]),
    qe(Pn, { type: "source", position: e, connectable: n, isValidConnection: i })
  ];
};
rs.props = ["sourcePosition", "label", "isValidSourcePos", "connectable", "data"];
rs.inheritAttrs = !1;
rs.compatConfig = { MODE: 3 };
const hS = rs, vS = ["transform"], gS = ["width", "height", "x", "y", "rx", "ry"], mS = ["y"], yS = {
  name: "EdgeText",
  compatConfig: { MODE: 3 }
}, wS = /* @__PURE__ */ Ce({
  ...yS,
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
    return (r, s) => (w(), N("g", {
      transform: i.value,
      class: "vue-flow__edge-textwrapper"
    }, [
      r.labelShowBg ? (w(), N("rect", {
        key: 0,
        class: "vue-flow__edge-textbg",
        width: `${t.value.width + 2 * r.labelBgPadding[0]}px`,
        height: `${t.value.height + 2 * r.labelBgPadding[1]}px`,
        x: -r.labelBgPadding[0],
        y: -r.labelBgPadding[1],
        style: Ge(r.labelBgStyle),
        rx: r.labelBgBorderRadius,
        ry: r.labelBgBorderRadius
      }, null, 12, gS)) : Y("", !0),
      v("text", Fo(r.$attrs, {
        ref_key: "el",
        ref: n,
        class: "vue-flow__edge-text",
        y: t.value.height / 2,
        dy: "0.3em",
        style: r.labelStyle
      }), [
        Ye(r.$slots, "default", {}, () => [
          typeof r.label != "string" ? (w(), ue(bn(r.label), { key: 0 })) : (w(), N(ce, { key: 1 }, [
            me(j(r.label), 1)
          ], 64))
        ])
      ], 16, mS)
    ], 8, vS));
  }
}), bS = ["id", "d", "marker-end", "marker-start"], kS = ["d", "stroke-width"], _S = {
  name: "BaseEdge",
  inheritAttrs: !1,
  compatConfig: { MODE: 3 }
}, gi = /* @__PURE__ */ Ce({
  ..._S,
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
    }), (s, a) => (w(), N(ce, null, [
      v("path", Fo(f(r), {
        id: s.id,
        ref_key: "pathEl",
        ref: n,
        d: s.path,
        class: "vue-flow__edge-path",
        "marker-end": s.markerEnd,
        "marker-start": s.markerStart
      }), null, 16, bS),
      s.interactionWidth ? (w(), N("path", {
        key: 0,
        ref_key: "interactionEl",
        ref: i,
        fill: "none",
        d: s.path,
        "stroke-width": s.interactionWidth,
        "stroke-opacity": 0,
        class: "vue-flow__edge-interaction"
      }, null, 8, kS)) : Y("", !0),
      s.label && s.labelX && s.labelY ? (w(), ue(wS, {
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
function wh({
  sourceX: e,
  sourceY: t,
  targetX: n,
  targetY: i
}) {
  const o = Math.abs(n - e) / 2, r = n < e ? n + o : n - o, s = Math.abs(i - t) / 2, a = i < t ? i + s : i - s;
  return [r, a, o, s];
}
function bh({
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
function zi(e, t) {
  return e >= 0 ? 0.5 * e : t * 25 * Math.sqrt(-e);
}
function Kc({ pos: e, x1: t, y1: n, x2: i, y2: o, c: r }) {
  let s, a;
  switch (e) {
    case Ee.Left:
      s = t - zi(t - i, r), a = n;
      break;
    case Ee.Right:
      s = t + zi(i - t, r), a = n;
      break;
    case Ee.Top:
      s = t, a = n - zi(n - o, r);
      break;
    case Ee.Bottom:
      s = t, a = n + zi(o - n, r);
      break;
  }
  return [s, a];
}
function ss(e) {
  const {
    sourceX: t,
    sourceY: n,
    sourcePosition: i = Ee.Bottom,
    targetX: o,
    targetY: r,
    targetPosition: s = Ee.Top,
    curvature: a = 0.25
  } = e, [l, c] = Kc({
    pos: i,
    x1: t,
    y1: n,
    x2: o,
    y2: r,
    c: a
  }), [u, d] = Kc({
    pos: s,
    x1: o,
    y1: r,
    x2: t,
    y2: n,
    c: a
  }), [p, h, y, b] = bh({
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
    b
  ];
}
function Zc({ pos: e, x1: t, y1: n, x2: i, y2: o }) {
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
function kh(e) {
  const {
    sourceX: t,
    sourceY: n,
    sourcePosition: i = Ee.Bottom,
    targetX: o,
    targetY: r,
    targetPosition: s = Ee.Top
  } = e, [a, l] = Zc({
    pos: i,
    x1: t,
    y1: n,
    x2: o,
    y2: r
  }), [c, u] = Zc({
    pos: s,
    x1: o,
    y1: r,
    x2: t,
    y2: n
  }), [d, p, h, y] = bh({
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
const Jc = {
  [Ee.Left]: { x: -1, y: 0 },
  [Ee.Right]: { x: 1, y: 0 },
  [Ee.Top]: { x: 0, y: -1 },
  [Ee.Bottom]: { x: 0, y: 1 }
};
function $S({
  source: e,
  sourcePosition: t = Ee.Bottom,
  target: n
}) {
  return t === Ee.Left || t === Ee.Right ? e.x < n.x ? { x: 1, y: 0 } : { x: -1, y: 0 } : e.y < n.y ? { x: 0, y: 1 } : { x: 0, y: -1 };
}
function Qc(e, t) {
  return Math.sqrt((t.x - e.x) ** 2 + (t.y - e.y) ** 2);
}
function ES({
  source: e,
  sourcePosition: t = Ee.Bottom,
  target: n,
  targetPosition: i = Ee.Top,
  center: o,
  offset: r
}) {
  const s = Jc[t], a = Jc[i], l = { x: e.x + s.x * r, y: e.y + s.y * r }, c = { x: n.x + a.x * r, y: n.y + a.y * r }, u = $S({
    source: l,
    sourcePosition: t,
    target: c
  }), d = u.x !== 0 ? "x" : "y", p = u[d];
  let h, y, b;
  const m = { x: 0, y: 0 }, x = { x: 0, y: 0 }, [S, $, g, C] = wh({
    sourceX: e.x,
    sourceY: e.y,
    targetX: n.x,
    targetY: n.y
  });
  if (s[d] * a[d] === -1) {
    y = o.x ?? S, b = o.y ?? $;
    const L = [
      { x: y, y: l.y },
      { x: y, y: c.y }
    ], M = [
      { x: l.x, y: b },
      { x: c.x, y: b }
    ];
    s[d] === p ? h = d === "x" ? L : M : h = d === "x" ? M : L;
  } else {
    const L = [{ x: l.x, y: c.y }], M = [{ x: c.x, y: l.y }];
    if (d === "x" ? h = s.x === p ? M : L : h = s.y === p ? L : M, t === i) {
      const Z = Math.abs(e[d] - n[d]);
      if (Z <= r) {
        const k = Math.min(r - 1, r - Z);
        s[d] === p ? m[d] = (l[d] > e[d] ? -1 : 1) * k : x[d] = (c[d] > n[d] ? -1 : 1) * k;
      }
    }
    if (t !== i) {
      const Z = d === "x" ? "y" : "x", k = s[d] === a[Z], I = l[Z] > c[Z], E = l[Z] < c[Z];
      (s[d] === 1 && (!k && I || k && E) || s[d] !== 1 && (!k && E || k && I)) && (h = d === "x" ? L : M);
    }
    const D = { x: l.x + m.x, y: l.y + m.y }, R = { x: c.x + x.x, y: c.y + x.y }, V = Math.max(Math.abs(D.x - h[0].x), Math.abs(R.x - h[0].x)), T = Math.max(Math.abs(D.y - h[0].y), Math.abs(R.y - h[0].y));
    V >= T ? (y = (D.x + R.x) / 2, b = h[0].y) : (y = h[0].x, b = (D.y + R.y) / 2);
  }
  return [[
    e,
    { x: l.x + m.x, y: l.y + m.y },
    ...h,
    { x: c.x + x.x, y: c.y + x.y },
    n
  ], y, b, g, C];
}
function xS(e, t, n, i) {
  const o = Math.min(Qc(e, t) / 2, Qc(t, n) / 2, i), { x: r, y: s } = t;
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
  } = e, [d, p, h, y, b] = ES({
    source: { x: t, y: n },
    sourcePosition: i,
    target: { x: o, y: r },
    targetPosition: s,
    center: { x: l, y: c },
    offset: u
  });
  return [d.reduce((x, S, $) => {
    let g;
    return $ > 0 && $ < d.length - 1 ? g = xS(d[$ - 1], S, d[$ + 1], a) : g = `${$ === 0 ? "M" : "L"}${S.x} ${S.y}`, x += g, x;
  }, ""), p, h, y, b];
}
function SS(e) {
  const { sourceX: t, sourceY: n, targetX: i, targetY: o } = e, [r, s, a, l] = wh({
    sourceX: t,
    sourceY: n,
    targetX: i,
    targetY: o
  });
  return [`M ${t},${n}L ${i},${o}`, r, s, a, l];
}
const CS = Ce({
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
      const [n, i, o] = SS(e);
      return qe(gi, {
        path: n,
        labelX: i,
        labelY: o,
        ...t,
        ...e
      });
    };
  }
}), NS = CS, IS = Ce({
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
      return qe(gi, {
        path: n,
        labelX: i,
        labelY: o,
        ...t,
        ...e
      });
    };
  }
}), _h = IS, MS = Ce({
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
    return () => qe(_h, { ...e, ...t, borderRadius: 0 });
  }
}), TS = MS, OS = Ce({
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
      const [n, i, o] = ss({
        ...e,
        sourcePosition: e.sourcePosition ?? Ee.Bottom,
        targetPosition: e.targetPosition ?? Ee.Top
      });
      return qe(gi, {
        path: n,
        labelX: i,
        labelY: o,
        ...t,
        ...e
      });
    };
  }
}), AS = OS, RS = Ce({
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
      const [n, i, o] = kh({
        ...e,
        sourcePosition: e.sourcePosition ?? Ee.Bottom,
        targetPosition: e.targetPosition ?? Ee.Top
      });
      return qe(gi, {
        path: n,
        labelX: i,
        labelY: o,
        ...t,
        ...e
      });
    };
  }
}), DS = RS, PS = {
  input: hS,
  default: fS,
  output: pS
}, LS = {
  default: AS,
  straight: NS,
  step: TS,
  smoothstep: _h,
  simplebezier: DS
};
function BS(e, t, n) {
  const i = W(() => (b) => t.value.get(b)), o = W(() => (b) => n.value.get(b)), r = W(() => {
    const b = {
      ...LS,
      ...e.edgeTypes
    }, m = Object.keys(b);
    for (const x of e.edges)
      x.type && !m.includes(x.type) && (b[x.type] = x.type);
    return b;
  }), s = W(() => {
    const b = {
      ...PS,
      ...e.nodeTypes
    }, m = Object.keys(b);
    for (const x of e.nodes)
      x.type && !m.includes(x.type) && (b[x.type] = x.type);
    return b;
  }), a = W(() => e.onlyRenderVisibleElements ? rh(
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
      for (const m of e.edges) {
        const x = t.value.get(m.source), S = t.value.get(m.target);
        Dx({
          sourcePos: x.computedPosition || { x: 0, y: 0 },
          targetPos: S.computedPosition || { x: 0, y: 0 },
          sourceWidth: x.dimensions.width,
          sourceHeight: x.dimensions.height,
          targetWidth: S.dimensions.width,
          targetHeight: S.dimensions.height,
          width: e.dimensions.width,
          height: e.dimensions.height,
          viewport: e.viewport
        }) && b.push(m);
      }
      return b;
    }
    return e.edges;
  }), c = W(() => [...a.value, ...l.value]), u = W(() => {
    const b = [];
    for (const m of e.nodes)
      m.selected && b.push(m);
    return b;
  }), d = W(() => {
    const b = [];
    for (const m of e.edges)
      m.selected && b.push(m);
    return b;
  }), p = W(() => [
    ...u.value,
    ...d.value
  ]), h = W(() => {
    const b = [];
    for (const m of e.nodes)
      m.dimensions.width && m.dimensions.height && m.handleBounds !== void 0 && b.push(m);
    return b;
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
class Tn {
  constructor() {
    this.currentId = 0, this.flows = /* @__PURE__ */ new Map();
  }
  static getInstance() {
    var t;
    const n = (t = Un()) == null ? void 0 : t.appContext.app, i = n?.config.globalProperties.$vueFlowStorage ?? Tn.instance;
    return Tn.instance = i ?? new Tn(), n && (n.config.globalProperties.$vueFlowStorage = Tn.instance), Tn.instance;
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
    const i = yh(), o = Rl(i), r = {};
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
    }), c = BS(o, a, l), u = uS(o, a, l);
    u.setState({ ...o, ...n });
    const d = {
      ...r,
      ...c,
      ...u,
      ...Tk(o),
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
  const t = Tn.getInstance(), n = Uf(), i = typeof e == "object", o = i ? e : { id: e }, r = o.id, s = r ?? n?.vueFlowId;
  let a;
  if (n) {
    const l = Tt(Xc, null);
    typeof l < "u" && l !== null && (!s || l.id === s) && (a = l);
  }
  if (a || s && (a = t.get(s)), !a || s && a.id !== s) {
    const l = r ?? t.getId(), c = t.create(l, o);
    a = c, (n ?? qf(!0)).run(() => {
      Ne(
        c.applyDefault,
        (d, p, h) => {
          const y = (m) => {
            c.applyNodeChanges(m);
          }, b = (m) => {
            c.applyEdgeChanges(m);
          };
          d ? (c.onNodesChange(y), c.onEdgesChange(b)) : (c.hooks.value.nodesChange.off(y), c.hooks.value.edgesChange.off(b)), h(() => {
            c.hooks.value.nodesChange.off(y), c.hooks.value.edgesChange.off(b);
          });
        },
        { immediate: !0 }
      ), Yo(() => {
        if (a) {
          const d = t.get(a.id);
          d ? d.$destroy() : vi(`No store instance found for id ${a.id} in storage.`);
        }
      });
    });
  } else
    i && a.setState(o);
  if (n && (rn(Xc, a), n.vueFlowId = a.id), i) {
    const l = Un();
    l?.type.name !== "VueFlow" && a.emits.error(new st(ot.USEVUEFLOW_OPTIONS));
  }
  return a;
}
function VS(e) {
  const { emits: t, dimensions: n } = He();
  let i;
  je(() => {
    const o = () => {
      var r, s;
      if (!e.value || !(((s = (r = e.value).checkVisibility) == null ? void 0 : s.call(r)) ?? !0))
        return;
      const a = es(e.value);
      (a.width === 0 || a.height === 0) && t.error(new st(ot.MISSING_VIEWPORT_DIMENSIONS)), n.value = { width: a.width || 500, height: a.height || 500 };
    };
    o(), window.addEventListener("resize", o), e.value && (i = new ResizeObserver(() => o()), i.observe(e.value)), rt(() => {
      window.removeEventListener("resize", o), i && e.value && i.unobserve(e.value);
    });
  });
}
const FS = {
  name: "UserSelection",
  compatConfig: { MODE: 3 }
}, zS = /* @__PURE__ */ Ce({
  ...FS,
  props: {
    userSelectionRect: {}
  },
  setup(e) {
    return (t, n) => (w(), N("div", {
      class: "vue-flow__selection vue-flow__container",
      style: Ge({
        width: `${t.userSelectionRect.width}px`,
        height: `${t.userSelectionRect.height}px`,
        transform: `translate(${t.userSelectionRect.x}px, ${t.userSelectionRect.y}px)`
      })
    }, null, 4));
  }
}), HS = ["tabIndex"], US = {
  name: "NodesSelection",
  compatConfig: { MODE: 3 }
}, qS = /* @__PURE__ */ Ce({
  ...US,
  setup(e) {
    const { emits: t, viewport: n, getSelectedNodes: i, noPanClassName: o, disableKeyboardA11y: r, userSelectionActive: s } = He(), a = mh(), l = G(null), c = ph({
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
    const u = W(() => nu(i.value)), d = W(() => ({
      width: `${u.value.width}px`,
      height: `${u.value.height}px`,
      top: `${u.value.y}px`,
      left: `${u.value.x}px`
    }));
    function p(y) {
      t.selectionContextMenu({ event: y, nodes: i.value });
    }
    function h(y) {
      r.value || to[y.key] && (y.preventDefault(), a(
        {
          x: to[y.key].x,
          y: to[y.key].y
        },
        y.shiftKey
      ));
    }
    return (y, b) => !f(s) && u.value.width && u.value.height ? (w(), N("div", {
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
      }, null, 46, HS)
    ], 6)) : Y("", !0);
  }
});
function WS(e, t) {
  return {
    x: e.clientX - t.left,
    y: e.clientY - t.top
  };
}
const jS = {
  name: "Pane",
  compatConfig: { MODE: 3 }
}, GS = /* @__PURE__ */ Ce({
  ...jS,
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
      deleteKeyCode: b,
      multiSelectionKeyCode: m,
      multiSelectionActive: x,
      edgeLookup: S,
      nodeLookup: $,
      connectionLookup: g,
      defaultEdgeOptions: C,
      connectionStartHandle: _,
      panOnDrag: L
    } = He(), M = vt(null), D = vt(/* @__PURE__ */ new Set()), R = vt(/* @__PURE__ */ new Set()), V = vt(null), T = Pe(() => l.value && (e.isSelecting || r.value)), Z = Pe(() => _.value !== null);
    let k = !1, I = !1;
    const E = Bo(b, { actInsideInputWithModifier: !1 }), A = Bo(m);
    Ne(E, (ne) => {
      ne && (p(d.value), h(u.value), c.value = !1);
    }), Ne(A, (ne) => {
      x.value = ne;
    });
    function P(ne, Q) {
      return (K) => {
        K.target === Q && ne?.(K);
      };
    }
    function q(ne) {
      if (k || Z.value) {
        k = !1;
        return;
      }
      o.paneClick(ne), s(), c.value = !1;
    }
    function J(ne) {
      var Q;
      if (Array.isArray(L.value) && ((Q = L.value) != null && Q.includes(2))) {
        ne.preventDefault();
        return;
      }
      o.paneContextMenu(ne);
    }
    function le(ne) {
      o.paneScroll(ne);
    }
    function de(ne) {
      var Q, K, F;
      if (V.value = ((Q = t.value) == null ? void 0 : Q.getBoundingClientRect()) ?? null, !l.value || !e.isSelecting || ne.button !== 0 || ne.target !== M.value || !V.value)
        return;
      (F = (K = ne.target) == null ? void 0 : K.setPointerCapture) == null || F.call(K, ne.pointerId);
      const { x: se, y: ye } = WS(ne, V.value);
      I = !0, k = !1, s(), a.value = {
        width: 0,
        height: 0,
        startX: se,
        startY: ye,
        x: se,
        y: ye
      }, o.selectionStart(ne);
    }
    function ee(ne) {
      var Q;
      if (!V.value || !a.value)
        return;
      k = !0;
      const { x: K, y: F } = Vt(ne, V.value), { startX: se = 0, startY: ye = 0 } = a.value, Te = {
        startX: se,
        startY: ye,
        x: K < se ? K : se,
        y: F < ye ? F : ye,
        width: Math.abs(K - se),
        height: Math.abs(F - ye)
      }, be = D.value, xe = R.value;
      D.value = new Set(
        rh(n.value, Te, i.value, y.value === tu.Partial, !0).map(
          (H) => H.id
        )
      ), R.value = /* @__PURE__ */ new Set();
      const U = ((Q = C.value) == null ? void 0 : Q.selectable) ?? !0;
      for (const H of D.value) {
        const O = g.value.get(H);
        if (O)
          for (const { edgeId: z } of O.values()) {
            const X = S.value.get(z);
            X && (X.selectable ?? U) && R.value.add(z);
          }
      }
      if (!Yc(be, D.value)) {
        const H = yn($.value, D.value, !0);
        o.nodesChange(H);
      }
      if (!Yc(xe, R.value)) {
        const H = yn(S.value, R.value);
        o.edgesChange(H);
      }
      a.value = Te, r.value = !0, c.value = !1;
    }
    function oe(ne) {
      var Q;
      ne.button !== 0 || !I || ((Q = ne.target) == null || Q.releasePointerCapture(ne.pointerId), !r.value && a.value && ne.target === M.value && q(ne), r.value = !1, a.value = null, c.value = D.value.size > 0, o.selectionEnd(ne), e.selectionKeyPressed && (k = !1), I = !1);
    }
    return (ne, Q) => (w(), N("div", {
      ref_key: "container",
      ref: M,
      class: _e(["vue-flow__pane vue-flow__container", { selection: ne.isSelecting }]),
      onClick: Q[0] || (Q[0] = (K) => T.value ? void 0 : P(q, M.value)(K)),
      onContextmenu: Q[1] || (Q[1] = (K) => P(J, M.value)(K)),
      onWheelPassive: Q[2] || (Q[2] = (K) => P(le, M.value)(K)),
      onPointerenter: Q[3] || (Q[3] = (K) => T.value ? void 0 : f(o).paneMouseEnter(K)),
      onPointerdown: Q[4] || (Q[4] = (K) => T.value ? de(K) : f(o).paneMouseMove(K)),
      onPointermove: Q[5] || (Q[5] = (K) => T.value ? ee(K) : f(o).paneMouseMove(K)),
      onPointerup: Q[6] || (Q[6] = (K) => T.value ? oe(K) : void 0),
      onPointerleave: Q[7] || (Q[7] = (K) => f(o).paneMouseLeave(K))
    }, [
      Ye(ne.$slots, "default"),
      f(r) && f(a) ? (w(), ue(zS, {
        key: 0,
        "user-selection-rect": f(a)
      }, null, 8, ["user-selection-rect"])) : Y("", !0),
      f(c) && f(d).length ? (w(), ue(qS, { key: 1 })) : Y("", !0)
    ], 34));
  }
}), YS = {
  name: "Transform",
  compatConfig: { MODE: 3 }
}, XS = /* @__PURE__ */ Ce({
  ...YS,
  setup(e) {
    const { viewport: t, fitViewOnInit: n, fitViewOnInitDone: i } = He(), o = W(() => n.value ? !i.value : !1), r = W(() => `translate(${t.value.x}px,${t.value.y}px) scale(${t.value.zoom})`);
    return (s, a) => (w(), N("div", {
      class: "vue-flow__transformationpane vue-flow__container",
      style: Ge({ transform: r.value, opacity: o.value ? 0 : void 0 })
    }, [
      Ye(s.$slots, "default")
    ], 4));
  }
}), KS = {
  name: "Viewport",
  compatConfig: { MODE: 3 }
}, ZS = /* @__PURE__ */ Ce({
  ...KS,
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
      preventScrolling: b,
      noWheelClassName: m,
      noPanClassName: x,
      emits: S,
      connectionStartHandle: $,
      userSelectionActive: g,
      paneDragging: C,
      d3Zoom: _,
      d3Selection: L,
      d3ZoomHandler: M,
      viewport: D,
      viewportRef: R,
      paneClickDistance: V
    } = He();
    VS(R);
    const T = vt(!1), Z = vt(!1);
    let k = null, I = !1, E = 0, A = {
      x: 0,
      y: 0,
      zoom: 0
    };
    const P = Bo(a), q = Bo(s), J = Bo(r), le = Pe(
      () => (!q.value || q.value && s.value === !0) && (P.value || d.value)
    ), de = Pe(() => P.value || l.value), ee = Pe(() => s.value === !0 && le.value !== !0), oe = Pe(
      () => q.value && s.value !== !0 || g.value || ee.value
    ), ne = Pe(() => $.value !== null);
    je(() => {
      if (!R.value) {
        vi("Viewport element is missing");
        return;
      }
      const ye = R.value, Te = ye.getBoundingClientRect(), be = vx().clickDistance(V.value).scaleExtent([t.value, n.value]).translateExtent(o.value), xe = Ct(ye).call(be), U = xe.on("wheel.zoom"), H = ao.translate(i.value.x ?? 0, i.value.y ?? 0).scale(an(i.value.zoom ?? 1, t.value, n.value)), O = [
        [0, 0],
        [Te.width, Te.height]
      ], z = be.constrain()(H, O, o.value);
      be.transform(xe, z), be.wheelDelta(cl), _.value = be, L.value = xe, M.value = U, D.value = { x: z.x, y: z.y, zoom: z.k }, be.on("start", (X) => {
        var pe;
        if (!X.sourceEvent)
          return null;
        E = X.sourceEvent.button, T.value = !0;
        const $e = F(X.transform);
        ((pe = X.sourceEvent) == null ? void 0 : pe.type) === "mousedown" && (C.value = !0), A = $e, S.viewportChangeStart($e), S.moveStart({ event: X, flowTransform: $e });
      }), be.on("end", (X) => {
        if (!X.sourceEvent)
          return null;
        if (T.value = !1, C.value = !1, Q(le.value, E ?? 0) && !I && S.paneContextMenu(X.sourceEvent), I = !1, K(A, X.transform)) {
          const pe = F(X.transform);
          A = pe, S.viewportChangeEnd(pe), S.moveEnd({ event: X, flowTransform: pe });
        }
      }), be.filter((X) => {
        var pe;
        const $e = J.value || y.value, Ie = h.value && X.ctrlKey, ke = X.button, Oe = X.type === "wheel";
        if (ke === 1 && X.type === "mousedown" && (se(X, "vue-flow__node") || se(X, "vue-flow__edge")))
          return !0;
        if (!le.value && !$e && !de.value && !p.value && !h.value || g.value || ne.value && !Oe || !p.value && X.type === "dblclick" || se(X, m.value) && Oe || se(X, x.value) && (!Oe || de.value && Oe && !J.value) || !h.value && X.ctrlKey && Oe || !$e && !de.value && !Ie && Oe)
          return !1;
        if (!h && X.type === "touchstart" && ((pe = X.touches) == null ? void 0 : pe.length) > 1)
          return X.preventDefault(), !1;
        if (!le.value && (X.type === "mousedown" || X.type === "touchstart") || ee.value && Array.isArray(d.value) && d.value.includes(0) && ke === 0 || Array.isArray(d.value) && !d.value.includes(ke) && (X.type === "mousedown" || X.type === "touchstart"))
          return !1;
        const De = Array.isArray(d.value) && d.value.includes(ke) || s.value === !0 && Array.isArray(d.value) && !d.value.includes(0) || !ke || ke <= 1;
        return (!X.ctrlKey || P.value || Oe) && De;
      }), Ne(
        [g, le],
        () => {
          g.value && !T.value ? be.on("zoom", null) : g.value || be.on("zoom", (X) => {
            D.value = { x: X.transform.x, y: X.transform.y, zoom: X.transform.k };
            const pe = F(X.transform);
            I = Q(le.value, E ?? 0), S.viewportChange(pe), S.move({ event: X, flowTransform: pe });
          });
        },
        { immediate: !0 }
      ), Ne(
        [g, de, c, J, h, b, m],
        () => {
          de.value && !J.value && !g.value ? xe.on(
            "wheel.zoom",
            (X) => {
              if (se(X, m.value))
                return !1;
              const pe = J.value || y.value, $e = h.value && X.ctrlKey;
              if (!(!b.value || de.value || pe || $e))
                return !1;
              X.preventDefault(), X.stopImmediatePropagation();
              const ke = xe.property("__zoom").k || 1, Oe = ni();
              if (!P.value && X.ctrlKey && h.value && Oe) {
                const ho = Dt(X), qn = cl(X), xn = ke * 2 ** qn;
                be.scaleTo(xe, xn, ho, X);
                return;
              }
              const De = X.deltaMode === 1 ? 20 : 1;
              let Ve = c.value === Lo.Vertical ? 0 : X.deltaX * De, lt = c.value === Lo.Horizontal ? 0 : X.deltaY * De;
              !Oe && X.shiftKey && c.value !== Lo.Vertical && !Ve && lt && (Ve = lt, lt = 0), be.translateBy(
                xe,
                -(Ve / ke) * u.value,
                -(lt / ke) * u.value
              );
              const ft = F(xe.property("__zoom"));
              k && clearTimeout(k), Z.value ? (S.move({ event: X, flowTransform: ft }), S.viewportChange(ft), k = setTimeout(() => {
                S.moveEnd({ event: X, flowTransform: ft }), S.viewportChangeEnd(ft), Z.value = !1;
              }, 150)) : (Z.value = !0, S.moveStart({ event: X, flowTransform: ft }), S.viewportChangeStart(ft));
            },
            { passive: !1 }
          ) : typeof U < "u" && xe.on(
            "wheel.zoom",
            function(X, pe) {
              const $e = !b.value && X.type === "wheel" && !X.ctrlKey, Ie = J.value || y.value, ke = h.value && X.ctrlKey;
              if (!Ie && !l.value && !ke && X.type === "wheel" || $e || se(X, m.value))
                return null;
              X.preventDefault(), U.call(this, X, pe);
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
    function se(ye, Te) {
      return ye.target.closest(`.${Te}`);
    }
    return (ye, Te) => (w(), N("div", {
      ref_key: "viewportRef",
      ref: R,
      class: "vue-flow__viewport vue-flow__container"
    }, [
      B(GS, {
        "is-selecting": oe.value,
        "selection-key-pressed": f(q),
        class: _e({
          connecting: ne.value,
          dragging: f(C),
          draggable: f(d) === !0 || Array.isArray(f(d)) && f(d).includes(0)
        })
      }, {
        default: ae(() => [
          B(XS, null, {
            default: ae(() => [
              Ye(ye.$slots, "default")
            ]),
            _: 3
          })
        ]),
        _: 3
      }, 8, ["is-selecting", "selection-key-pressed", "class"])
    ], 512));
  }
}), JS = ["id"], QS = ["id"], eC = ["id"], tC = {
  name: "A11yDescriptions",
  compatConfig: { MODE: 3 }
}, nC = /* @__PURE__ */ Ce({
  ...tC,
  setup(e) {
    const { id: t, disableKeyboardA11y: n, ariaLiveMessage: i } = He();
    return (o, r) => (w(), N(ce, null, [
      v("div", {
        id: `${f(Kp)}-${f(t)}`,
        style: { display: "none" }
      }, " Press enter or space to select a node. " + j(f(n) ? "" : "You can then use the arrow keys to move the node around.") + " You can then use the arrow keys to move the node around, press delete to remove it and press escape to cancel. ", 9, JS),
      v("div", {
        id: `${f(Zp)}-${f(t)}`,
        style: { display: "none" }
      }, " Press enter or space to select an edge. You can then press delete to remove it or press escape to cancel. ", 8, QS),
      f(n) ? Y("", !0) : (w(), N("div", {
        key: 0,
        id: `${f(kx)}-${f(t)}`,
        "aria-live": "assertive",
        "aria-atomic": "true",
        style: { position: "absolute", width: "1px", height: "1px", margin: "-1px", border: "0", padding: "0", overflow: "hidden", clip: "rect(0px, 0px, 0px, 0px)", "clip-path": "inset(100%)" }
      }, j(f(i)), 9, eC))
    ], 64));
  }
});
function oC() {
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
function iC(e, t, n) {
  return n === Ee.Left ? e - t : n === Ee.Right ? e + t : e;
}
function rC(e, t, n) {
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
    cx: iC(t, e, i),
    cy: rC(n, e, i),
    r: e,
    stroke: "transparent",
    fill: "transparent"
  });
};
su.props = ["radius", "centerX", "centerY", "position", "type"];
su.compatConfig = { MODE: 3 };
const ed = su, sC = Ce({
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
      elementsSelectable: b,
      edgesUpdatable: m,
      edgesFocusable: x,
      hooks: S
    } = He(), $ = W(() => u(e.id)), { emit: g, on: C } = Zx($.value, r), _ = Tt(ns), L = Un(), M = G(!1), D = G(!1), R = G(""), V = G(null), T = G("source"), Z = G(null), k = Pe(
      () => typeof $.value.selectable > "u" ? b.value : $.value.selectable
    ), I = Pe(() => typeof $.value.updatable > "u" ? m.value : $.value.updatable), E = Pe(() => typeof $.value.focusable > "u" ? x.value : $.value.focusable);
    rn(Yx, e.id), rn(Xx, Z);
    const A = W(() => $.value.class instanceof Function ? $.value.class($.value) : $.value.class), P = W(() => $.value.style instanceof Function ? $.value.style($.value) : $.value.style), q = W(() => {
      const H = $.value.type || "default", O = _?.[`edge-${H}`];
      if (O)
        return O;
      let z = $.value.template ?? l.value[H];
      if (typeof z == "string" && L) {
        const X = Object.keys(L.appContext.components);
        X && X.includes(H) && (z = jf(H, !1));
      }
      return z && typeof z != "string" ? z : (r.error(new st(ot.EDGE_TYPE_MISSING, z)), !1);
    }), { handlePointerDown: J } = vh({
      nodeId: R,
      handleId: V,
      type: T,
      isValidConnection: p,
      edgeUpdaterType: T,
      onEdgeUpdate: ee,
      onEdgeUpdateEnd: oe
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
      let X;
      i.value === $n.Strict ? X = H.handleBounds.source : X = [...H.handleBounds.source || [], ...H.handleBounds.target || []];
      const pe = Hc(X, $.value.sourceHandle);
      let $e;
      i.value === $n.Strict ? $e = O.handleBounds.target : $e = [...O.handleBounds.target || [], ...O.handleBounds.source || []];
      const Ie = Hc($e, $.value.targetHandle), ke = pe?.position || Ee.Bottom, Oe = Ie?.position || Ee.Top, { x: De, y: Ve } = lo(H, pe, ke), { x: lt, y: ft } = lo(O, Ie, Oe);
      return $.value.sourceX = De, $.value.sourceY = Ve, $.value.targetX = lt, $.value.targetY = ft, qe(
        "g",
        {
          ref: Z,
          key: e.id,
          "data-id": e.id,
          class: [
            "vue-flow__edge",
            `vue-flow__edge-${q.value === !1 ? "default" : $.value.type || "default"}`,
            a.value,
            A.value,
            {
              updating: M.value,
              selected: $.value.selected,
              animated: $.value.animated,
              inactive: !k.value && !S.value.edgeClick.hasListeners()
            }
          ],
          tabIndex: E.value ? 0 : void 0,
          "aria-label": $.value.ariaLabel === null ? void 0 : $.value.ariaLabel ?? `Edge from ${$.value.source} to ${$.value.target}`,
          "aria-describedby": E.value ? `${Zp}-${t}` : void 0,
          "aria-roledescription": "edge",
          role: E.value ? "group" : "img",
          ...$.value.domAttributes,
          onClick: Q,
          onContextmenu: K,
          onDblclick: F,
          onMouseenter: se,
          onMousemove: ye,
          onMouseleave: Te,
          onKeyDown: E.value ? U : void 0
        },
        [
          D.value ? null : qe(q.value === !1 ? l.value.default : q.value, {
            id: e.id,
            sourceNode: H,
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
            events: { ...$.value.events, ...C },
            style: P.value,
            markerStart: `url('#${ti($.value.markerStart, t)}')`,
            markerEnd: `url('#${ti($.value.markerEnd, t)}')`,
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
            I.value === "source" || I.value === !0 ? [
              qe(
                "g",
                {
                  onMousedown: be,
                  onMouseenter: le,
                  onMouseout: de
                },
                qe(ed, {
                  position: ke,
                  centerX: De,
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
                  onMouseenter: le,
                  onMouseout: de
                },
                qe(ed, {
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
    function le() {
      M.value = !0;
    }
    function de() {
      M.value = !1;
    }
    function ee(H, O) {
      g.update({ event: H, edge: $.value, connection: O });
    }
    function oe(H) {
      g.updateEnd({ event: H, edge: $.value }), D.value = !1;
    }
    function ne(H, O) {
      H.button === 0 && (D.value = !0, R.value = O ? $.value.target : $.value.source, V.value = (O ? $.value.targetHandle : $.value.sourceHandle) ?? null, T.value = O ? "target" : "source", g.updateStart({ event: H, edge: $.value }), J(H));
    }
    function Q(H) {
      var O;
      const z = { event: H, edge: $.value };
      k.value && (s.value = !1, $.value.selected && h.value ? (c([$.value]), (O = Z.value) == null || O.blur()) : n([$.value])), g.click(z);
    }
    function K(H) {
      g.contextMenu({ event: H, edge: $.value });
    }
    function F(H) {
      g.doubleClick({ event: H, edge: $.value });
    }
    function se(H) {
      g.mouseEnter({ event: H, edge: $.value });
    }
    function ye(H) {
      g.mouseMove({ event: H, edge: $.value });
    }
    function Te(H) {
      g.mouseLeave({ event: H, edge: $.value });
    }
    function be(H) {
      ne(H, !0);
    }
    function xe(H) {
      ne(H, !1);
    }
    function U(H) {
      var O;
      !y.value && Jp.includes(H.key) && k.value && (H.key === "Escape" ? ((O = Z.value) == null || O.blur(), c([u(e.id)])) : n([u(e.id)]));
    }
  }
}), aC = sC, lC = Ce({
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
    } = He(), p = (e = Tt(ns)) == null ? void 0 : e["connection-line"], h = W(() => {
      var S;
      return d((S = i.value) == null ? void 0 : S.nodeId);
    }), y = W(() => {
      var S;
      return d((S = o.value) == null ? void 0 : S.nodeId) ?? null;
    }), b = W(() => ({
      x: (r.value.x - u.value.x) / u.value.zoom,
      y: (r.value.y - u.value.y) / u.value.zoom
    })), m = W(
      () => l.value.markerStart ? `url(#${ti(l.value.markerStart, t)})` : ""
    ), x = W(
      () => l.value.markerEnd ? `url(#${ti(l.value.markerEnd, t)})` : ""
    );
    return () => {
      var S, $, g;
      if (!h.value || !i.value)
        return null;
      const C = i.value.id, _ = i.value.type, L = h.value.handleBounds;
      let M = L?.[_] ?? [];
      if (n.value === $n.Loose) {
        const P = L?.[_ === "source" ? "target" : "source"] ?? [];
        M = [...M, ...P];
      }
      if (!M)
        return null;
      const D = (C ? M.find((P) => P.id === C) : M[0]) ?? null, R = D?.position ?? Ee.Top, { x: V, y: T } = lo(h.value, D, R);
      let Z = null;
      y.value && (n.value === $n.Strict ? Z = ((S = y.value.handleBounds[_ === "source" ? "target" : "source"]) == null ? void 0 : S.find(
        (P) => {
          var q;
          return P.id === ((q = o.value) == null ? void 0 : q.id);
        }
      )) || null : Z = (($ = [...y.value.handleBounds.source ?? [], ...y.value.handleBounds.target ?? []]) == null ? void 0 : $.find(
        (P) => {
          var q;
          return P.id === ((q = o.value) == null ? void 0 : q.id);
        }
      )) || null);
      const k = ((g = o.value) == null ? void 0 : g.position) ?? (R ? dl[R] : null);
      if (!R || !k)
        return null;
      const I = s.value ?? l.value.type ?? In.Bezier;
      let E = "";
      const A = {
        sourceX: V,
        sourceY: T,
        sourcePosition: R,
        targetX: b.value.x,
        targetY: b.value.y,
        targetPosition: k
      };
      return I === In.Bezier ? [E] = ss(A) : I === In.Step ? [E] = pl({
        ...A,
        borderRadius: 0
      }) : I === In.SmoothStep ? [E] = pl(A) : I === In.SimpleBezier ? [E] = kh(A) : E = `M${V},${T} ${b.value.x},${b.value.y}`, qe(
        "svg",
        { class: "vue-flow__edges vue-flow__connectionline vue-flow__container" },
        qe(
          "g",
          { class: "vue-flow__connection" },
          p ? qe(p, {
            sourceX: V,
            sourceY: T,
            sourcePosition: R,
            targetX: b.value.x,
            targetY: b.value.y,
            targetPosition: k,
            sourceNode: h.value,
            sourceHandle: D,
            targetNode: y.value,
            targetHandle: Z,
            markerEnd: x.value,
            markerStart: m.value,
            connectionStatus: c.value
          }) : qe("path", {
            d: E,
            class: [l.value.class, c.value, "vue-flow__connection-path"],
            style: {
              ...a.value,
              ...l.value.style
            },
            "marker-end": x.value,
            "marker-start": m.value
          })
        )
      );
    };
  }
}), uC = lC, cC = ["id", "markerWidth", "markerHeight", "markerUnits", "orient"], dC = {
  name: "MarkerType",
  compatConfig: { MODE: 3 }
}, fC = /* @__PURE__ */ Ce({
  ...dC,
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
    return (t, n) => (w(), N("marker", {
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
      t.type === f(xr).ArrowClosed ? (w(), N("polyline", {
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
      t.type === f(xr).Arrow ? (w(), N("polyline", {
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
    ], 8, cC));
  }
}), pC = {
  class: "vue-flow__marker vue-flow__container",
  "aria-hidden": "true"
}, hC = {
  name: "MarkerDefinitions",
  compatConfig: { MODE: 3 }
}, vC = /* @__PURE__ */ Ce({
  ...hC,
  setup(e) {
    const { id: t, edges: n, connectionLineOptions: i, defaultMarkerColor: o } = He(), r = W(() => {
      const s = /* @__PURE__ */ new Set(), a = [], l = (c) => {
        if (c) {
          const u = ti(c, t);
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
    return (s, a) => (w(), N("svg", pC, [
      v("defs", null, [
        (w(!0), N(ce, null, Me(r.value, (l) => (w(), ue(fC, {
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
}), gC = {
  name: "Edges",
  compatConfig: { MODE: 3 }
}, mC = /* @__PURE__ */ Ce({
  ...gC,
  setup(e) {
    const { findNode: t, getEdges: n, elevateEdgesOnSelect: i } = He();
    return (o, r) => (w(), N(ce, null, [
      B(vC),
      (w(!0), N(ce, null, Me(f(n), (s) => (w(), N("svg", {
        key: s.id,
        class: "vue-flow__edges vue-flow__container",
        style: Ge({ zIndex: f(Px)(s, f(t), f(i)) })
      }, [
        B(f(aC), {
          id: s.id
        }, null, 8, ["id"])
      ], 4))), 128)),
      B(f(uC))
    ], 64));
  }
}), yC = Ce({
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
      ariaLiveMessage: b,
      snapToGrid: m,
      snapGrid: x,
      nodeDragThreshold: S,
      nodesDraggable: $,
      elementsSelectable: g,
      nodesConnectable: C,
      nodesFocusable: _,
      hooks: L
    } = He(), M = G(null);
    rn(fh, M), rn(ru, e.id);
    const D = Tt(ns), R = Un(), V = mh(), { node: T, parentNode: Z } = gh(e.id), { emit: k, on: I } = eS(T, s), E = Pe(() => typeof T.draggable > "u" ? $.value : T.draggable), A = Pe(() => typeof T.selectable > "u" ? g.value : T.selectable), P = Pe(() => typeof T.connectable > "u" ? C.value : T.connectable), q = Pe(() => typeof T.focusable > "u" ? _.value : T.focusable), J = W(
      () => A.value || E.value || L.value.nodeClick.hasListeners() || L.value.nodeDoubleClick.hasListeners() || L.value.nodeMouseEnter.hasListeners() || L.value.nodeMouseMove.hasListeners() || L.value.nodeMouseLeave.hasListeners()
    ), le = Pe(() => !!T.dimensions.width && !!T.dimensions.height), de = W(() => {
      const O = T.type || "default", z = D?.[`node-${O}`];
      if (z)
        return z;
      let X = T.template || d.value[O];
      if (typeof X == "string" && R) {
        const pe = Object.keys(R.appContext.components);
        pe && pe.includes(O) && (X = jf(O, !1));
      }
      return X && typeof X != "string" ? X : (s.error(new st(ot.NODE_TYPE_MISSING, X)), !1);
    }), ee = ph({
      id: e.id,
      el: M,
      disabled: () => !E.value,
      selectable: A,
      dragHandle: () => T.dragHandle,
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
        U(O);
      }
    }), oe = W(() => T.class instanceof Function ? T.class(T) : T.class), ne = W(() => {
      const O = (T.style instanceof Function ? T.style(T) : T.style) || {}, z = T.width instanceof Function ? T.width(T) : T.width, X = T.height instanceof Function ? T.height(T) : T.height;
      return !O.width && z && (O.width = typeof z == "string" ? z : `${z}px`), !O.height && X && (O.height = typeof X == "string" ? X : `${X}px`), O;
    }), Q = Pe(() => Number(T.zIndex ?? ne.value.zIndex ?? 0));
    return u((O) => {
      (O.includes(e.id) || !O.length) && F();
    }), je(() => {
      Ne(
        () => T.hidden,
        (O = !1, z, X) => {
          !O && M.value && (e.resizeObserver.observe(M.value), X(() => {
            M.value && e.resizeObserver.unobserve(M.value);
          }));
        },
        { immediate: !0, flush: "post" }
      );
    }), Ne([() => T.type, () => T.sourcePosition, () => T.targetPosition], () => {
      Ue(() => {
        c([{ id: e.id, nodeElement: M.value, forceUpdate: !0 }]);
      });
    }), Ne(
      [
        () => T.position.x,
        () => T.position.y,
        () => {
          var O;
          return (O = Z.value) == null ? void 0 : O.computedPosition.x;
        },
        () => {
          var O;
          return (O = Z.value) == null ? void 0 : O.computedPosition.y;
        },
        () => {
          var O;
          return (O = Z.value) == null ? void 0 : O.computedPosition.z;
        },
        Q,
        () => T.selected,
        () => T.dimensions.height,
        () => T.dimensions.width,
        () => {
          var O;
          return (O = Z.value) == null ? void 0 : O.dimensions.height;
        },
        () => {
          var O;
          return (O = Z.value) == null ? void 0 : O.dimensions.width;
        }
      ],
      ([O, z, X, pe, $e, Ie]) => {
        const ke = {
          x: O,
          y: z,
          z: Ie + (h.value && T.selected ? 1e3 : 0)
        };
        typeof X < "u" && typeof pe < "u" ? T.computedPosition = Mx({ x: X, y: pe, z: $e }, ke) : T.computedPosition = ke;
      },
      { flush: "post", immediate: !0 }
    ), Ne([() => T.extent, p], ([O, z], [X, pe]) => {
      (O !== X || z !== pe) && K();
    }), T.extent === "parent" || typeof T.extent == "object" && "range" in T.extent && T.extent.range === "parent" ? el(() => le).toBe(!0).then(K) : K(), () => T.hidden ? null : qe(
      "div",
      {
        ref: M,
        "data-id": T.id,
        class: [
          "vue-flow__node",
          `vue-flow__node-${de.value === !1 ? "default" : T.type || "default"}`,
          {
            [n.value]: E.value,
            dragging: ee?.value,
            draggable: E.value,
            selected: T.selected,
            selectable: A.value,
            parent: T.isParent
          },
          oe.value
        ],
        style: {
          visibility: le.value ? "visible" : "hidden",
          zIndex: T.computedPosition.z ?? Q.value,
          transform: `translate(${T.computedPosition.x}px,${T.computedPosition.y}px)`,
          pointerEvents: J.value ? "all" : "none",
          ...ne.value
        },
        tabIndex: q.value ? 0 : void 0,
        role: q.value ? "group" : void 0,
        "aria-describedby": y.value ? void 0 : `${Kp}-${t}`,
        "aria-label": T.ariaLabel,
        "aria-roledescription": "node",
        ...T.domAttributes,
        onMouseenter: se,
        onMousemove: ye,
        onMouseleave: Te,
        onContextmenu: be,
        onClick: U,
        onDblclick: xe,
        onKeydown: H
      },
      [
        qe(de.value === !1 ? d.value.default : de.value, {
          id: T.id,
          type: T.type,
          data: T.data,
          events: { ...T.events, ...I },
          selected: T.selected,
          resizing: T.resizing,
          dragging: ee.value,
          connectable: P.value,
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
    function K() {
      const O = T.computedPosition, { computedPosition: z, position: X } = ou(
        T,
        m.value ? ts(O, x.value) : O,
        s.error,
        p.value,
        Z.value
      );
      (T.computedPosition.x !== z.x || T.computedPosition.y !== z.y) && (T.computedPosition = { ...T.computedPosition, ...z }), (T.position.x !== X.x || T.position.y !== X.y) && (T.position = X);
    }
    function F() {
      M.value && c([{ id: e.id, nodeElement: M.value, forceUpdate: !0 }]);
    }
    function se(O) {
      ee?.value || k.mouseEnter({ event: O, node: T });
    }
    function ye(O) {
      ee?.value || k.mouseMove({ event: O, node: T });
    }
    function Te(O) {
      ee?.value || k.mouseLeave({ event: O, node: T });
    }
    function be(O) {
      return k.contextMenu({ event: O, node: T });
    }
    function xe(O) {
      return k.doubleClick({ event: O, node: T });
    }
    function U(O) {
      A.value && (!i.value || !E.value || S.value > 0) && fl(
        T,
        r.value,
        l,
        a,
        o,
        !1,
        M.value
      ), k.click({ event: O, node: T });
    }
    function H(O) {
      if (!(ul(O) || y.value))
        if (Jp.includes(O.key) && A.value) {
          const z = O.key === "Escape";
          fl(
            T,
            r.value,
            l,
            a,
            o,
            z,
            M.value
          );
        } else E.value && T.selected && to[O.key] && (O.preventDefault(), b.value = `Moved selected node ${O.key.replace("Arrow", "").toLowerCase()}. New position, x: ${~~T.position.x}, y: ${~~T.position.y}`, V(
          {
            x: to[O.key].x,
            y: to[O.key].y
          },
          O.shiftKey
        ));
    }
  }
}), wC = yC, bC = {
  height: "0",
  width: "0"
}, kC = {
  name: "EdgeLabelRenderer",
  compatConfig: { MODE: 3 }
}, js = /* @__PURE__ */ Ce({
  ...kC,
  setup(e) {
    const { viewportRef: t } = He(), n = Pe(() => {
      var i;
      return (i = t.value) == null ? void 0 : i.getElementsByClassName("vue-flow__edge-labels")[0];
    });
    return (i, o) => (w(), N("svg", null, [
      (w(), N("foreignObject", bC, [
        (w(), ue(tw, {
          to: n.value,
          disabled: !n.value
        }, [
          Ye(i.$slots, "default")
        ], 8, ["to", "disabled"]))
      ]))
    ]));
  }
});
function _C(e = { includeHiddenNodes: !1 }) {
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
const $C = { class: "vue-flow__nodes vue-flow__container" }, EC = {
  name: "Nodes",
  compatConfig: { MODE: 3 }
}, xC = /* @__PURE__ */ Ce({
  ...EC,
  setup(e) {
    const { getNodes: t, updateNodeDimensions: n, emits: i } = He(), o = _C(), r = G();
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
    }), (s, a) => (w(), N("div", $C, [
      r.value ? (w(!0), N(ce, { key: 0 }, Me(f(t), (l, c, u, d) => {
        const p = [l.id];
        if (d && d.key === l.id && iw(d, p))
          return d;
        const h = (w(), ue(f(wC), {
          id: l.id,
          key: l.id,
          "resize-observer": r.value
        }, null, 8, ["id", "resize-observer"]));
        return h.memo = p, h;
      }, a, 0), 128)) : Y("", !0)
    ]));
  }
});
function SC() {
  const { emits: e } = He();
  je(() => {
    if (dh()) {
      const t = document.querySelector(".vue-flow__pane");
      t && window.getComputedStyle(t).zIndex !== "1" && e.error(new st(ot.MISSING_STYLES));
    }
  });
}
const CC = /* @__PURE__ */ v("div", { class: "vue-flow__edge-labels" }, null, -1), NC = {
  name: "VueFlow",
  compatConfig: { MODE: 3 }
}, $h = /* @__PURE__ */ Ce({
  ...NC,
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
    const i = e, o = Wf(), r = Ds(i, "modelValue", n), s = Ds(i, "nodes", n), a = Ds(i, "edges", n), l = He(i), c = iS({ modelValue: r, nodes: s, edges: a }, i, l);
    return sS(n, l.hooks), oC(), SC(), rn(ns, o), nw(c), t(l), (u, d) => (w(), N("div", {
      ref: f(l).vueFlowRef,
      class: "vue-flow"
    }, [
      B(ZS, null, {
        default: ae(() => [
          B(mC),
          CC,
          B(xC),
          Ye(u.$slots, "zoom-pane")
        ]),
        _: 3
      }),
      Ye(u.$slots, "default"),
      B(nC)
    ], 512));
  }
}), IC = {
  name: "Panel",
  compatConfig: { MODE: 3 }
}, Eh = /* @__PURE__ */ Ce({
  ...IC,
  props: {
    position: {}
  },
  setup(e) {
    const t = e, { userSelectionActive: n } = He(), i = W(() => `${t.position}`.split("-"));
    return (o, r) => (w(), N("div", {
      class: _e(["vue-flow__panel", i.value]),
      style: Ge({ pointerEvents: f(n) ? "none" : "all" })
    }, [
      Ye(o.$slots, "default")
    ], 6));
  }
}), oi = 268, mi = 96, hl = 64, Oo = 6, vl = 8, Gs = vl * 2, MC = 4, xh = 28, Ir = 304;
function Sh(e, t = !1) {
  const o = (e.length > 1 || (e[0]?.id ?? "") !== "" ? Math.max(e.length, 1) : 1) + (t ? 1 : 0), r = Math.max(
    1,
    Math.floor((Ir - Gs + Oo) / (hl + Oo))
  ), s = Math.min(o, MC, r), a = Math.ceil(o / s), l = o <= 2 ? oi : Gs + s * hl + (s - 1) * Oo, c = Math.min(Ir, Math.max(oi, l)), u = Math.floor((c - Gs - (s - 1) * Oo) / s);
  return {
    width: c,
    height: mi + Math.max(0, a - 1) * xh,
    columns: s,
    rows: a,
    cellWidth: u
  };
}
function ii(e) {
  return e === "combine";
}
function au(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function TC(e) {
  return au(e).mode === "first_wins" ? "first_wins" : "wait_all";
}
function OC(e, t) {
  return TC(t);
}
function AC(e) {
  return au(e).output_mode === "array" ? "array" : "object";
}
function RC(e, t, n) {
  return { kind: "combine", config: { ...au(e), mode: t, output_mode: n } };
}
function DC(e, t) {
  const n = e.nodes[t];
  if (!n || !ii(n.kind)) return null;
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
function PC(e) {
  return `These are the True and False arms of “${e}” — only one ever runs, so wait-all would wait forever for the other. Use first-wins here.`;
}
function Ch(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
const LC = 8;
function BC(e, t) {
  const n = Ch(t), i = Number(n.batch_size), o = Number.isFinite(i) && i > 0 ? i : LC, r = n.continue_on_error === !0;
  return { sourceKey: String(n.source_array_key || ""), batchSize: o, continueOnError: r };
}
function VC(e, t) {
  return { kind: "for_each", config: {
    ...Ch(e),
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
function FC(e) {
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
function td(e) {
  const t = e.trim();
  return t ? (t.includes(":") ? t.slice(t.lastIndexOf(":") + 1) : t).replace(/[_-]+/g, " ").replace(/\b\w/g, (i) => i.toUpperCase()) : "";
}
function nd(e) {
  if (typeof e == "string") {
    const t = e.trim().split(`
`)[0]?.trim() || "";
    return t.length > 36 ? `${t.slice(0, 35)}…` : t;
  }
  return typeof e == "number" || typeof e == "boolean" ? String(e) : Array.isArray(e) ? `${e.length} item${e.length === 1 ? "" : "s"}` : "";
}
function zC(e, t = !1) {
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
  if (zo(e.kind)) {
    const i = typeof n.items == "string" ? n.items.trim() : "";
    return i ? `EACH ${i}` : "Iterate over items";
  }
  if (ii(e.kind))
    return n.mode === "first_wins" ? "First path wins" : "Wait for all paths";
  if (t) {
    const i = e.child_interface, o = i?.input_schema ?? e.input_schema, r = i?.output_schema ?? e.output_schema;
    return o != null || r != null ? `${Qu(o)} → ${Qu(r)}` : void 0;
  }
  if (e.kind === "block") {
    const i = [];
    if (typeof n.agent_id == "string" && n.agent_id.trim() ? i.push(td(n.agent_id)) : typeof n.name == "string" && n.name.trim() && i.push(n.name.trim()), typeof n.model == "string" && n.model.trim()) {
      const r = n.model.trim().replace(/^class:/, "");
      i.push(r);
    }
    if (Array.isArray(n.tools) && n.tools.length && i.push(`${n.tools.length} tool${n.tools.length === 1 ? "" : "s"}`), i.length) return i.join(" · ");
    if (e.ref === "kickside.inbox:block.review") {
      const r = [];
      return typeof n.assignee == "string" && n.assignee.trim() ? r.push(td(n.assignee)) : r.push("Flow runner"), typeof n.priority == "string" && n.priority.trim() && r.push(n.priority.trim()), typeof n.timeout == "string" && n.timeout.trim() && r.push(`SLA ${n.timeout.trim()}`), r.join(" · ");
    }
    for (const r of ["code", "script", "expression", "query", "prompt", "instructions"]) {
      const s = n[r];
      if (typeof s == "string" && s.trim())
        return nd(s);
    }
    const o = [];
    for (const [r, s] of Object.entries(n)) {
      if (s == null || s === "" || typeof s == "object") continue;
      const a = nd(s);
      if (a && (o.push(`${r}: ${a}`), o.length >= 2))
        break;
    }
    if (o.length) return o.join(" · ");
  }
}
const uu = Symbol("wf-canvas-port-interaction"), HC = ["title", "aria-label"], UC = ["title"], qC = { class: "wfn-main" }, WC = { class: "wfn-well" }, jC = {
  key: 0,
  class: "wfn-status wfn-status--ok",
  "aria-hidden": "true"
}, GC = {
  key: 1,
  class: "wfn-status wfn-status--fail",
  "aria-hidden": "true"
}, YC = { class: "wfn-body" }, XC = { class: "wfn-eyebrow" }, KC = { class: "wfn-kind" }, ZC = { class: "wfn-eyebrow-badges" }, JC = {
  key: 0,
  class: "wfn-await-pulse",
  "aria-hidden": "true"
}, QC = {
  key: 1,
  class: "wfn-pin-chip",
  title: "Sample output pinned locally"
}, e2 = {
  class: "wfn-grip",
  "aria-hidden": "true"
}, t2 = { class: "wfn-title" }, n2 = ["title"], o2 = {
  key: 3,
  class: "wfn-ports wfn-portrow",
  role: "group",
  "aria-label": "Outputs"
}, i2 = ["data-port-id", "onPointerdown", "onClick"], r2 = ["title"], Nh = /* @__PURE__ */ Ce({
  __name: "WorkflowNode",
  props: {
    id: {},
    data: {},
    selected: { type: Boolean }
  },
  setup(e) {
    const t = e, n = Tt(uu, null), i = W(() => t.id || t.data.id || ""), o = W(() => t.data.outPorts.length > 1 || (t.data.outPorts[0]?.id ?? "") !== ""), r = W(() => t.data.boundaryRole), s = W(() => t.data.direction || "TB"), a = W(() => r.value !== "start"), l = W(() => r.value !== "finish" && r.value !== "error"), c = W(() => a.value && s.value === "TB" && r.value !== "error"), u = W(() => a.value && (s.value === "LR" || r.value === "error")), d = W(() => FC(r.value) || t.data.kindLabel), p = W(() => t.data.summary || t.data.sub || ""), h = W(() => new Set(t.data.wiredPorts || [])), y = W(() => {
      if (!l.value) return [];
      const R = s.value === "LR" && !o.value ? Ee.Right : Ee.Bottom, V = [];
      if (o.value)
        for (const T of t.data.outPorts)
          V.push({
            handleId: T.id,
            portKey: T.id,
            label: T.label || T.id,
            tone: lu(T.id, r.value),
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
    }, m = W(() => Sh(t.data.outPorts, t.data.failedPort)), x = W(() => ({
      width: `${m.value.width}px`,
      minHeight: `${l.value ? m.value.height : 74}px`,
      "--wfn-port-columns": String(Math.min(y.value.length || 1, m.value.columns || 1)),
      "--wfn-port-rows": String(m.value.rows),
      "--wfn-port-cell-width": `${m.value.cellWidth}px`,
      "--wfn-port-row-height": `${xh}px`,
      "--wfn-port-left": `${vl}px`,
      "--wfn-port-right": `${vl}px`,
      "--wfn-port-gap": `${Oo}px`,
      "--wfn-port-min-width": `${hl}px`
    })), S = W(() => {
      const R = t.data.runStatus;
      return R === "completed" ? { tone: "ok", label: t.data.runDurationLabel ? `✓ ${t.data.runDurationLabel}` : "✓ Done" } : R === "awaiting" ? { tone: "wait", label: t.data.awaitingLabel || "Waiting for review" } : R === "running" ? { tone: "wait", label: "Running" } : R === "failed" ? { tone: "fail", label: "✕ Failed" } : null;
    });
    let $ = null;
    function g(R, V) {
      R.button === 0 && ($ = { x: R.clientX, y: R.clientY, portId: V });
    }
    function C(R, V) {
      if (R.stopPropagation(), $ && $.portId === V) {
        const k = Math.hypot(R.clientX - $.x, R.clientY - $.y);
        if ($ = null, k > 6) return;
      } else
        $ = null;
      const T = R.currentTarget;
      if (!T || !n || !i.value) return;
      const Z = T.getBoundingClientRect();
      n.onPortClick(i.value, V, {
        left: Z.left,
        top: Z.top,
        right: Z.right,
        bottom: Z.bottom,
        width: Z.width,
        height: Z.height
      });
    }
    function _(R) {
      return !n || !i.value ? !1 : n.activePortKey.value === `${i.value}:${R}`;
    }
    function L() {
      n && i.value && n.onNodeHover(i.value);
    }
    function M() {
      n && n.hoveredNodeId.value === i.value && n.onNodeHover(null);
    }
    function D() {
      t.data.answerRoute && n?.onOpenAnswerRoute?.(t.data.answerRoute);
    }
    return (R, V) => (w(), N("div", {
      class: _e(["wfn", [
        `wfn--${e.data.kind}`,
        f(Zf)(e.data.hueVar),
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
      style: Ge(x.value),
      title: e.data.issue || e.data.ref || e.data.title,
      role: "group",
      "aria-label": `${e.data.kindLabel}: ${e.data.title}${e.data.runStatus !== "idle" ? `, ${e.data.runStatus}` : ""}`,
      onMouseenter: L,
      onMouseleave: M
    }, [
      e.data.issue ? (w(), N("span", {
        key: 0,
        class: "wfn-issue",
        title: e.data.issue,
        "aria-hidden": "true"
      }, [
        B(f(re), { icon: "tabler:alert-triangle" })
      ], 8, UC)) : Y("", !0),
      c.value ? (w(), ue(f(Pn), {
        key: 1,
        id: "in-top",
        type: "target",
        position: f(Ee).Top,
        class: "wfn-port wfn-port--in",
        "aria-label": "Connect into step",
        title: "Connect into step"
      }, null, 8, ["position"])) : Y("", !0),
      u.value ? (w(), ue(f(Pn), {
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
      v("div", qC, [
        v("div", WC, [
          B(f(re), {
            icon: e.data.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          e.data.runStatus === "completed" ? (w(), N("span", jC, [
            B(f(re), { icon: "tabler:check" })
          ])) : e.data.runStatus === "failed" ? (w(), N("span", GC, [
            B(f(re), { icon: "tabler:x" })
          ])) : Y("", !0)
        ]),
        v("div", YC, [
          v("div", XC, [
            v("span", KC, j(d.value), 1),
            v("span", ZC, [
              S.value ? (w(), N("span", {
                key: 0,
                class: _e(["wfn-inline-run", [`wfn-inline-run--${S.value.tone}`, e.data.runStatus === "awaiting" && "wfn-await"]])
              }, [
                e.data.runStatus === "awaiting" ? (w(), N("span", JC)) : Y("", !0),
                v("span", null, j(S.value.label), 1)
              ], 2)) : Y("", !0),
              e.data.pinnedOutput ? (w(), N("span", QC, [
                B(f(re), {
                  icon: "tabler:pin-filled",
                  "aria-hidden": "true"
                }),
                V[0] || (V[0] = v("span", null, "Pinned", -1))
              ])) : Y("", !0),
              v("span", e2, [
                B(f(re), { icon: "tabler:grip-vertical" })
              ])
            ])
          ]),
          v("div", t2, j(e.data.title), 1),
          p.value ? (w(), N("div", {
            key: 0,
            class: "wfn-sub",
            title: p.value
          }, j(p.value), 9, n2)) : Y("", !0),
          e.data.runStatus === "awaiting" && e.data.answerRoute ? (w(), N("button", {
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
      l.value && y.value.length ? (w(), N("div", o2, [
        (w(!0), N(ce, null, Me(y.value, (T) => (w(), N("div", {
          key: T.handleId,
          class: _e(["wfn-port-pill", [
            `wfn-port-pill--${T.tone}`,
            T.isFailed && !T.wired && "is-unwired",
            _(T.portKey) && "is-active"
          ]]),
          "data-port-id": T.portKey,
          onPointerdown: (Z) => g(Z, T.portKey),
          onClick: (Z) => C(Z, T.portKey)
        }, [
          B(f(Pn), {
            id: T.handleId,
            type: "source",
            position: T.position,
            class: _e(["wfn-port wfn-port--pill-handle", [`wfn-port--${T.handleId}`, T.isFailed && "wfn-port--failed"]]),
            style: b,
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
          }, j(T.label), 9, r2),
          V[3] || (V[3] = v("span", {
            class: "wfn-port-socket",
            "aria-hidden": "true"
          }, null, -1))
        ], 42, i2))), 128))
      ])) : Y("", !0)
    ], 46, HC));
  }
});
var ml = "http://www.w3.org/1999/xhtml";
const od = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: ml,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};
function Ih(e) {
  var t = e += "", n = t.indexOf(":");
  return n >= 0 && (t = e.slice(0, n)) !== "xmlns" && (e = e.slice(n + 1)), od.hasOwnProperty(t) ? { space: od[t], local: e } : e;
}
function s2(e) {
  return function() {
    var t = this.ownerDocument, n = this.namespaceURI;
    return n === ml && t.documentElement.namespaceURI === ml ? t.createElement(e) : t.createElementNS(n, e);
  };
}
function a2(e) {
  return function() {
    return this.ownerDocument.createElementNS(e.space, e.local);
  };
}
function Mh(e) {
  var t = Ih(e);
  return (t.local ? a2 : s2)(t);
}
function l2() {
}
function Th(e) {
  return e == null ? l2 : function() {
    return this.querySelector(e);
  };
}
function u2(e) {
  typeof e != "function" && (e = Th(e));
  for (var t = this._groups, n = t.length, i = new Array(n), o = 0; o < n; ++o)
    for (var r = t[o], s = r.length, a = i[o] = new Array(s), l, c, u = 0; u < s; ++u)
      (l = r[u]) && (c = e.call(l, l.__data__, u, r)) && ("__data__" in l && (c.__data__ = l.__data__), a[u] = c);
  return new St(i, this._parents);
}
function c2(e) {
  return e == null ? [] : Array.isArray(e) ? e : Array.from(e);
}
function d2() {
  return [];
}
function f2(e) {
  return e == null ? d2 : function() {
    return this.querySelectorAll(e);
  };
}
function p2(e) {
  return function() {
    return c2(e.apply(this, arguments));
  };
}
function h2(e) {
  typeof e == "function" ? e = p2(e) : e = f2(e);
  for (var t = this._groups, n = t.length, i = [], o = [], r = 0; r < n; ++r)
    for (var s = t[r], a = s.length, l, c = 0; c < a; ++c)
      (l = s[c]) && (i.push(e.call(l, l.__data__, c, s)), o.push(l));
  return new St(i, o);
}
function v2(e) {
  return function() {
    return this.matches(e);
  };
}
function Oh(e) {
  return function(t) {
    return t.matches(e);
  };
}
var g2 = Array.prototype.find;
function m2(e) {
  return function() {
    return g2.call(this.children, e);
  };
}
function y2() {
  return this.firstElementChild;
}
function w2(e) {
  return this.select(e == null ? y2 : m2(typeof e == "function" ? e : Oh(e)));
}
var b2 = Array.prototype.filter;
function k2() {
  return Array.from(this.children);
}
function _2(e) {
  return function() {
    return b2.call(this.children, e);
  };
}
function $2(e) {
  return this.selectAll(e == null ? k2 : _2(typeof e == "function" ? e : Oh(e)));
}
function E2(e) {
  typeof e != "function" && (e = v2(e));
  for (var t = this._groups, n = t.length, i = new Array(n), o = 0; o < n; ++o)
    for (var r = t[o], s = r.length, a = i[o] = [], l, c = 0; c < s; ++c)
      (l = r[c]) && e.call(l, l.__data__, c, r) && a.push(l);
  return new St(i, this._parents);
}
function Ah(e) {
  return new Array(e.length);
}
function x2() {
  return new St(this._enter || this._groups.map(Ah), this._parents);
}
function Mr(e, t) {
  this.ownerDocument = e.ownerDocument, this.namespaceURI = e.namespaceURI, this._next = null, this._parent = e, this.__data__ = t;
}
Mr.prototype = {
  constructor: Mr,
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
function S2(e) {
  return function() {
    return e;
  };
}
function C2(e, t, n, i, o, r) {
  for (var s = 0, a, l = t.length, c = r.length; s < c; ++s)
    (a = t[s]) ? (a.__data__ = r[s], i[s] = a) : n[s] = new Mr(e, r[s]);
  for (; s < l; ++s)
    (a = t[s]) && (o[s] = a);
}
function N2(e, t, n, i, o, r, s) {
  var a, l, c = /* @__PURE__ */ new Map(), u = t.length, d = r.length, p = new Array(u), h;
  for (a = 0; a < u; ++a)
    (l = t[a]) && (p[a] = h = s.call(l, l.__data__, a, t) + "", c.has(h) ? o[a] = l : c.set(h, l));
  for (a = 0; a < d; ++a)
    h = s.call(e, r[a], a, r) + "", (l = c.get(h)) ? (i[a] = l, l.__data__ = r[a], c.delete(h)) : n[a] = new Mr(e, r[a]);
  for (a = 0; a < u; ++a)
    (l = t[a]) && c.get(p[a]) === l && (o[a] = l);
}
function I2(e) {
  return e.__data__;
}
function M2(e, t) {
  if (!arguments.length) return Array.from(this, I2);
  var n = t ? N2 : C2, i = this._parents, o = this._groups;
  typeof e != "function" && (e = S2(e));
  for (var r = o.length, s = new Array(r), a = new Array(r), l = new Array(r), c = 0; c < r; ++c) {
    var u = i[c], d = o[c], p = d.length, h = T2(e.call(u, u && u.__data__, c, i)), y = h.length, b = a[c] = new Array(y), m = s[c] = new Array(y), x = l[c] = new Array(p);
    n(u, d, b, m, x, h, t);
    for (var S = 0, $ = 0, g, C; S < y; ++S)
      if (g = b[S]) {
        for (S >= $ && ($ = S + 1); !(C = m[$]) && ++$ < y; ) ;
        g._next = C || null;
      }
  }
  return s = new St(s, i), s._enter = a, s._exit = l, s;
}
function T2(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function O2() {
  return new St(this._exit || this._groups.map(Ah), this._parents);
}
function A2(e, t, n) {
  var i = this.enter(), o = this, r = this.exit();
  return typeof e == "function" ? (i = e(i), i && (i = i.selection())) : i = i.append(e + ""), t != null && (o = t(o), o && (o = o.selection())), n == null ? r.remove() : n(r), i && o ? i.merge(o).order() : o;
}
function R2(e) {
  for (var t = e.selection ? e.selection() : e, n = this._groups, i = t._groups, o = n.length, r = i.length, s = Math.min(o, r), a = new Array(o), l = 0; l < s; ++l)
    for (var c = n[l], u = i[l], d = c.length, p = a[l] = new Array(d), h, y = 0; y < d; ++y)
      (h = c[y] || u[y]) && (p[y] = h);
  for (; l < o; ++l)
    a[l] = n[l];
  return new St(a, this._parents);
}
function D2() {
  for (var e = this._groups, t = -1, n = e.length; ++t < n; )
    for (var i = e[t], o = i.length - 1, r = i[o], s; --o >= 0; )
      (s = i[o]) && (r && s.compareDocumentPosition(r) ^ 4 && r.parentNode.insertBefore(s, r), r = s);
  return this;
}
function P2(e) {
  e || (e = L2);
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
function L2(e, t) {
  return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function B2() {
  var e = arguments[0];
  return arguments[0] = this, e.apply(null, arguments), this;
}
function V2() {
  return Array.from(this);
}
function F2() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var i = e[t], o = 0, r = i.length; o < r; ++o) {
      var s = i[o];
      if (s) return s;
    }
  return null;
}
function z2() {
  let e = 0;
  for (const t of this) ++e;
  return e;
}
function H2() {
  return !this.node();
}
function U2(e) {
  for (var t = this._groups, n = 0, i = t.length; n < i; ++n)
    for (var o = t[n], r = 0, s = o.length, a; r < s; ++r)
      (a = o[r]) && e.call(a, a.__data__, r, o);
  return this;
}
function q2(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function W2(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function j2(e, t) {
  return function() {
    this.setAttribute(e, t);
  };
}
function G2(e, t) {
  return function() {
    this.setAttributeNS(e.space, e.local, t);
  };
}
function Y2(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttribute(e) : this.setAttribute(e, n);
  };
}
function X2(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttributeNS(e.space, e.local) : this.setAttributeNS(e.space, e.local, n);
  };
}
function K2(e, t) {
  var n = Ih(e);
  if (arguments.length < 2) {
    var i = this.node();
    return n.local ? i.getAttributeNS(n.space, n.local) : i.getAttribute(n);
  }
  return this.each((t == null ? n.local ? W2 : q2 : typeof t == "function" ? n.local ? X2 : Y2 : n.local ? G2 : j2)(n, t));
}
function Rh(e) {
  return e.ownerDocument && e.ownerDocument.defaultView || e.document && e || e.defaultView;
}
function Z2(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function J2(e, t, n) {
  return function() {
    this.style.setProperty(e, t, n);
  };
}
function Q2(e, t, n) {
  return function() {
    var i = t.apply(this, arguments);
    i == null ? this.style.removeProperty(e) : this.style.setProperty(e, i, n);
  };
}
function eN(e, t, n) {
  return arguments.length > 1 ? this.each((t == null ? Z2 : typeof t == "function" ? Q2 : J2)(e, t, n ?? "")) : tN(this.node(), e);
}
function tN(e, t) {
  return e.style.getPropertyValue(t) || Rh(e).getComputedStyle(e, null).getPropertyValue(t);
}
function nN(e) {
  return function() {
    delete this[e];
  };
}
function oN(e, t) {
  return function() {
    this[e] = t;
  };
}
function iN(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? delete this[e] : this[e] = n;
  };
}
function rN(e, t) {
  return arguments.length > 1 ? this.each((t == null ? nN : typeof t == "function" ? iN : oN)(e, t)) : this.node()[e];
}
function Dh(e) {
  return e.trim().split(/^|\s+/);
}
function cu(e) {
  return e.classList || new Ph(e);
}
function Ph(e) {
  this._node = e, this._names = Dh(e.getAttribute("class") || "");
}
Ph.prototype = {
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
function Lh(e, t) {
  for (var n = cu(e), i = -1, o = t.length; ++i < o; ) n.add(t[i]);
}
function Bh(e, t) {
  for (var n = cu(e), i = -1, o = t.length; ++i < o; ) n.remove(t[i]);
}
function sN(e) {
  return function() {
    Lh(this, e);
  };
}
function aN(e) {
  return function() {
    Bh(this, e);
  };
}
function lN(e, t) {
  return function() {
    (t.apply(this, arguments) ? Lh : Bh)(this, e);
  };
}
function uN(e, t) {
  var n = Dh(e + "");
  if (arguments.length < 2) {
    for (var i = cu(this.node()), o = -1, r = n.length; ++o < r; ) if (!i.contains(n[o])) return !1;
    return !0;
  }
  return this.each((typeof t == "function" ? lN : t ? sN : aN)(n, t));
}
function cN() {
  this.textContent = "";
}
function dN(e) {
  return function() {
    this.textContent = e;
  };
}
function fN(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.textContent = t ?? "";
  };
}
function pN(e) {
  return arguments.length ? this.each(e == null ? cN : (typeof e == "function" ? fN : dN)(e)) : this.node().textContent;
}
function hN() {
  this.innerHTML = "";
}
function vN(e) {
  return function() {
    this.innerHTML = e;
  };
}
function gN(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.innerHTML = t ?? "";
  };
}
function mN(e) {
  return arguments.length ? this.each(e == null ? hN : (typeof e == "function" ? gN : vN)(e)) : this.node().innerHTML;
}
function yN() {
  this.nextSibling && this.parentNode.appendChild(this);
}
function wN() {
  return this.each(yN);
}
function bN() {
  this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function kN() {
  return this.each(bN);
}
function _N(e) {
  var t = typeof e == "function" ? e : Mh(e);
  return this.select(function() {
    return this.appendChild(t.apply(this, arguments));
  });
}
function $N() {
  return null;
}
function EN(e, t) {
  var n = typeof e == "function" ? e : Mh(e), i = t == null ? $N : typeof t == "function" ? t : Th(t);
  return this.select(function() {
    return this.insertBefore(n.apply(this, arguments), i.apply(this, arguments) || null);
  });
}
function xN() {
  var e = this.parentNode;
  e && e.removeChild(this);
}
function SN() {
  return this.each(xN);
}
function CN() {
  var e = this.cloneNode(!1), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function NN() {
  var e = this.cloneNode(!0), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function IN(e) {
  return this.select(e ? NN : CN);
}
function MN(e) {
  return arguments.length ? this.property("__data__", e) : this.node().__data__;
}
function TN(e) {
  return function(t) {
    e.call(this, t, this.__data__);
  };
}
function ON(e) {
  return e.trim().split(/^|\s+/).map(function(t) {
    var n = "", i = t.indexOf(".");
    return i >= 0 && (n = t.slice(i + 1), t = t.slice(0, i)), { type: t, name: n };
  });
}
function AN(e) {
  return function() {
    var t = this.__on;
    if (t) {
      for (var n = 0, i = -1, o = t.length, r; n < o; ++n)
        r = t[n], (!e.type || r.type === e.type) && r.name === e.name ? this.removeEventListener(r.type, r.listener, r.options) : t[++i] = r;
      ++i ? t.length = i : delete this.__on;
    }
  };
}
function RN(e, t, n) {
  return function() {
    var i = this.__on, o, r = TN(t);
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
function DN(e, t, n) {
  var i = ON(e + ""), o, r = i.length, s;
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
  for (a = t ? RN : AN, o = 0; o < r; ++o) this.each(a(i[o], t, n));
  return this;
}
function Vh(e, t, n) {
  var i = Rh(e), o = i.CustomEvent;
  typeof o == "function" ? o = new o(t, n) : (o = i.document.createEvent("Event"), n ? (o.initEvent(t, n.bubbles, n.cancelable), o.detail = n.detail) : o.initEvent(t, !1, !1)), e.dispatchEvent(o);
}
function PN(e, t) {
  return function() {
    return Vh(this, e, t);
  };
}
function LN(e, t) {
  return function() {
    return Vh(this, e, t.apply(this, arguments));
  };
}
function BN(e, t) {
  return this.each((typeof t == "function" ? LN : PN)(e, t));
}
function* VN() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var i = e[t], o = 0, r = i.length, s; o < r; ++o)
      (s = i[o]) && (yield s);
}
var FN = [null];
function St(e, t) {
  this._groups = e, this._parents = t;
}
function zN() {
  return this;
}
St.prototype = {
  constructor: St,
  select: u2,
  selectAll: h2,
  selectChild: w2,
  selectChildren: $2,
  filter: E2,
  data: M2,
  enter: x2,
  exit: O2,
  join: A2,
  merge: R2,
  selection: zN,
  order: D2,
  sort: P2,
  call: B2,
  nodes: V2,
  node: F2,
  size: z2,
  empty: H2,
  each: U2,
  attr: K2,
  style: eN,
  property: rN,
  classed: uN,
  text: pN,
  html: mN,
  raise: wN,
  lower: kN,
  append: _N,
  insert: EN,
  remove: SN,
  clone: IN,
  datum: MN,
  on: DN,
  dispatch: BN,
  [Symbol.iterator]: VN
};
function ri(e) {
  return typeof e == "string" ? new St([[document.querySelector(e)]], [document.documentElement]) : new St([[e]], FN);
}
function HN(e) {
  let t;
  for (; t = e.sourceEvent; ) e = t;
  return e;
}
function id(e, t) {
  if (e = HN(e), t === void 0 && (t = e.currentTarget), t) {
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
var UN = { value: () => {
} };
function Fh() {
  for (var e = 0, t = arguments.length, n = {}, i; e < t; ++e) {
    if (!(i = arguments[e] + "") || i in n || /[\s.]/.test(i)) throw new Error("illegal type: " + i);
    n[i] = [];
  }
  return new rr(n);
}
function rr(e) {
  this._ = e;
}
function qN(e, t) {
  return e.trim().split(/^|\s+/).map(function(n) {
    var i = "", o = n.indexOf(".");
    if (o >= 0 && (i = n.slice(o + 1), n = n.slice(0, o)), n && !t.hasOwnProperty(n)) throw new Error("unknown type: " + n);
    return { type: n, name: i };
  });
}
rr.prototype = Fh.prototype = {
  constructor: rr,
  on: function(e, t) {
    var n = this._, i = qN(e + "", n), o, r = -1, s = i.length;
    if (arguments.length < 2) {
      for (; ++r < s; ) if ((o = (e = i[r]).type) && (o = WN(n[o], e.name))) return o;
      return;
    }
    if (t != null && typeof t != "function") throw new Error("invalid callback: " + t);
    for (; ++r < s; )
      if (o = (e = i[r]).type) n[o] = rd(n[o], e.name, t);
      else if (t == null) for (o in n) n[o] = rd(n[o], e.name, null);
    return this;
  },
  copy: function() {
    var e = {}, t = this._;
    for (var n in t) e[n] = t[n].slice();
    return new rr(e);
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
function WN(e, t) {
  for (var n = 0, i = e.length, o; n < i; ++n)
    if ((o = e[n]).name === t)
      return o.value;
}
function rd(e, t, n) {
  for (var i = 0, o = e.length; i < o; ++i)
    if (e[i].name === t) {
      e[i] = UN, e = e.slice(0, i).concat(e.slice(i + 1));
      break;
    }
  return n != null && e.push({ name: t, value: n }), e;
}
const jN = { passive: !1 }, si = { capture: !0, passive: !1 };
function Xs(e) {
  e.stopImmediatePropagation();
}
function no(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function GN(e) {
  var t = e.document.documentElement, n = ri(e).on("dragstart.drag", no, si);
  "onselectstart" in t ? n.on("selectstart.drag", no, si) : (t.__noselect = t.style.MozUserSelect, t.style.MozUserSelect = "none");
}
function YN(e, t) {
  var n = e.document.documentElement, i = ri(e).on("dragstart.drag", null);
  t && (i.on("click.drag", no, si), setTimeout(function() {
    i.on("click.drag", null);
  }, 0)), "onselectstart" in n ? i.on("selectstart.drag", null) : (n.style.MozUserSelect = n.__noselect, delete n.__noselect);
}
const Hi = (e) => () => e;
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
function XN(e) {
  return !e.ctrlKey && !e.button;
}
function KN() {
  return this.parentNode;
}
function ZN(e, t) {
  return t ?? { x: e.x, y: e.y };
}
function JN() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function QN() {
  var e = XN, t = KN, n = ZN, i = JN, o = {}, r = Fh("start", "drag", "end"), s = 0, a, l, c, u, d = 0;
  function p(g) {
    g.on("mousedown.drag", h).filter(i).on("touchstart.drag", m).on("touchmove.drag", x, jN).on("touchend.drag touchcancel.drag", S).style("touch-action", "none").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  function h(g, C) {
    if (!(u || !e.call(this, g, C))) {
      var _ = $(this, t.call(this, g, C), g, C, "mouse");
      _ && (ri(g.view).on("mousemove.drag", y, si).on("mouseup.drag", b, si), GN(g.view), Xs(g), c = !1, a = g.clientX, l = g.clientY, _("start", g));
    }
  }
  function y(g) {
    if (no(g), !c) {
      var C = g.clientX - a, _ = g.clientY - l;
      c = C * C + _ * _ > d;
    }
    o.mouse("drag", g);
  }
  function b(g) {
    ri(g.view).on("mousemove.drag mouseup.drag", null), YN(g.view, c), no(g), o.mouse("end", g);
  }
  function m(g, C) {
    if (e.call(this, g, C)) {
      var _ = g.changedTouches, L = t.call(this, g, C), M = _.length, D, R;
      for (D = 0; D < M; ++D)
        (R = $(this, L, g, C, _[D].identifier, _[D])) && (Xs(g), R("start", g, _[D]));
    }
  }
  function x(g) {
    var C = g.changedTouches, _ = C.length, L, M;
    for (L = 0; L < _; ++L)
      (M = o[C[L].identifier]) && (no(g), M("drag", g, C[L]));
  }
  function S(g) {
    var C = g.changedTouches, _ = C.length, L, M;
    for (u && clearTimeout(u), u = setTimeout(function() {
      u = null;
    }, 500), L = 0; L < _; ++L)
      (M = o[C[L].identifier]) && (Xs(g), M("end", g, C[L]));
  }
  function $(g, C, _, L, M, D) {
    var R = r.copy(), V = id(D || _, C), T, Z, k;
    if ((k = n.call(g, new yl("beforestart", {
      sourceEvent: _,
      target: p,
      identifier: M,
      active: s,
      x: V[0],
      y: V[1],
      dx: 0,
      dy: 0,
      dispatch: R
    }), L)) != null)
      return T = k.x - V[0] || 0, Z = k.y - V[1] || 0, function I(E, A, P) {
        var q = V, J;
        switch (E) {
          case "start":
            o[M] = I, J = s++;
            break;
          case "end":
            delete o[M], --s;
          case "drag":
            V = id(P || A, C), J = s;
            break;
        }
        R.call(
          E,
          g,
          new yl(E, {
            sourceEvent: A,
            subject: k,
            target: p,
            identifier: M,
            active: J,
            x: V[0] + T,
            y: V[1] + Z,
            dx: V[0] - q[0],
            dy: V[1] - q[1],
            dispatch: R
          }),
          L
        );
      };
  }
  return p.filter = function(g) {
    return arguments.length ? (e = typeof g == "function" ? g : Hi(!!g), p) : e;
  }, p.container = function(g) {
    return arguments.length ? (t = typeof g == "function" ? g : Hi(g), p) : t;
  }, p.subject = function(g) {
    return arguments.length ? (n = typeof g == "function" ? g : Hi(g), p) : n;
  }, p.touchable = function(g) {
    return arguments.length ? (i = typeof g == "function" ? g : Hi(!!g), p) : i;
  }, p.on = function() {
    var g = r.on.apply(r, arguments);
    return g === r ? p : g;
  }, p.clickDistance = function(g) {
    return arguments.length ? (d = (g = +g) * g, p) : Math.sqrt(d);
  }, p;
}
var zn = /* @__PURE__ */ ((e) => (e.Line = "line", e.Handle = "handle", e))(zn || {});
function eI({ width: e, prevWidth: t, height: n, prevHeight: i, invertX: o, invertY: r }) {
  const s = e - t, a = n - i, l = [s > 0 ? 1 : s < 0 ? -1 : 0, a > 0 ? 1 : a < 0 ? -1 : 0];
  return s && o && (l[0] = l[0] * -1), a && r && (l[1] = l[1] * -1), l;
}
const tI = {
  [zn.Line]: "right",
  [zn.Handle]: "bottom-right"
}, nI = {
  [zn.Line]: "borderColor",
  [zn.Handle]: "backgroundColor"
}, oI = {
  name: "ResizeControl",
  compatConfig: { MODE: 3 }
}, sd = /* @__PURE__ */ Ce({
  ...oI,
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
    }, { findNode: r, emits: s, viewport: a, noDragClassName: l } = He(), c = hh(), u = G();
    let d = o, p = i;
    const h = Pe(() => n.position ?? tI[n.variant]), y = W(() => h.value.split("-")), b = Pe(() => n.color ? { [nI[n.variant]]: n.color } : {}), m = Pe(() => n.variant === zn.Handle), x = W(() => m.value && n.autoScale ? `${Math.max(1 / a.value.zoom, 1)}` : void 0);
    return Gf((S) => {
      if (!u.value || !n.nodeId)
        return;
      const $ = ri(u.value), g = h.value.includes("right") || h.value.includes("left"), C = h.value.includes("bottom") || h.value.includes("top"), _ = h.value.includes("left"), L = h.value.includes("top"), M = QN().on("start", (D) => {
        const R = r(n.nodeId), { xSnapped: V, ySnapped: T } = c(D);
        p = {
          width: R?.dimensions.width ?? 0,
          height: R?.dimensions.height ?? 0,
          x: R?.position.x ?? 0,
          y: R?.position.y ?? 0
        }, d = {
          ...p,
          pointerX: V,
          pointerY: T,
          aspectRatio: p.width / p.height
        }, t("resizeStart", { event: D, params: p });
      }).on("drag", (D) => {
        var R;
        const { xSnapped: V, ySnapped: T } = c(D), Z = r(n.nodeId);
        if (Z) {
          const k = [], {
            pointerX: I,
            pointerY: E,
            width: A,
            height: P,
            x: q,
            y: J,
            aspectRatio: le
          } = d, { x: de, y: ee, width: oe, height: ne } = p, Q = Math.floor(g ? V - I : 0), K = Math.floor(C ? T - E : 0);
          let F = an(A + (_ ? -Q : Q), n.minWidth, n.maxWidth), se = an(P + (L ? -K : K), n.minHeight, n.maxHeight);
          if (n.keepAspectRatio) {
            const H = F / se;
            let O = le;
            typeof n.keepAspectRatio == "number" && H !== n.keepAspectRatio && (O = n.keepAspectRatio);
            const z = g && C, X = g && !C, pe = C && !g;
            F = H <= O && z || pe ? se * O : F, se = H > O && z || X ? F / O : se, F >= n.maxWidth ? (F = n.maxWidth, se = n.maxWidth / O) : F <= n.minWidth && (F = n.minWidth, se = n.minWidth / O), se >= n.maxHeight ? (se = n.maxHeight, F = n.maxHeight * O) : se <= n.minHeight && (se = n.minHeight, F = n.minHeight * O);
          }
          const ye = F !== oe, Te = se !== ne;
          if (_ || L) {
            const H = _ ? q - (F - A) : q, O = L ? J - (se - P) : J, z = H !== de && ye, X = O !== ee && Te;
            if (z || X) {
              const pe = {
                id: Z.id,
                type: "position",
                from: Z.position,
                position: {
                  x: z ? H : de,
                  y: X ? O : ee
                }
              };
              k.push(pe), p.x = pe.position.x, p.y = pe.position.y;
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
                height: se
              }
            };
            k.push(H), p.width = F, p.height = se;
          }
          if (k.length === 0)
            return;
          const be = eI({
            width: p.width,
            prevWidth: oe,
            height: p.height,
            prevHeight: ne,
            invertX: _,
            invertY: L
          }), xe = { ...p, direction: be };
          if (((R = n.shouldResize) == null ? void 0 : R.call(n, D, xe)) === !1)
            return;
          t("resize", { event: D, params: xe }), s.nodesChange(k);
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
      $.call(M), S(() => {
        $.on(".drag", null);
      });
    }), (S, $) => (w(), N("div", {
      ref_key: "resizeControlRef",
      ref: u,
      class: _e(["vue-flow__resize-control", [...y.value, S.variant, f(l)]]),
      style: Ge({
        ...b.value,
        scale: x.value
      })
    }, [
      Ye(S.$slots, "default")
    ], 6));
  }
}), iI = {
  name: "NodeResizer",
  compatConfig: { MODE: 3 },
  inheritAttrs: !1
}, zh = /* @__PURE__ */ Ce({
  ...iI,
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
    const n = e, { findNode: i, emits: o } = He(), r = ["top-left", "top-right", "bottom-left", "bottom-right"], s = ["top", "right", "bottom", "left"], a = Tt(ru, null), l = Pe(() => typeof n.nodeId == "string" ? n.nodeId : a), c = W(() => i(l.value));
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
        const b = c.value;
        if (b && y) {
          const m = {
            id: b.id,
            type: "dimensions",
            updateStyle: !0,
            dimensions: {
              width: b.dimensions.width,
              height: b.dimensions.height
            }
          };
          u && b.dimensions.width < u && (m.dimensions.width = u), d && b.dimensions.height < d && (m.dimensions.height = d), p && b.dimensions.width > p && (m.dimensions.width = p), h && b.dimensions.height > h && (m.dimensions.height = h), (m.dimensions.width !== b.dimensions.width || m.dimensions.height !== b.dimensions.height) && o.nodesChange([m]);
        }
      },
      { flush: "post", immediate: !0 }
    ), (u, d) => u.isVisible ? (w(), N(ce, { key: 0 }, [
      (w(), N(ce, null, Me(s, (p) => B(sd, {
        key: p,
        class: _e(u.lineClassName),
        style: Ge(u.lineStyle),
        "node-id": l.value,
        position: p,
        variant: f(zn).Line,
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
      (w(), N(ce, null, Me(r, (p) => B(sd, {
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
}), du = [
  { key: "amber", hue: "var(--wf-amber)" },
  { key: "teal", hue: "var(--wf-teal)" },
  { key: "blue", hue: "var(--wf-blue)" },
  { key: "violet", hue: "var(--wf-violet)" },
  { key: "rose", hue: "var(--wf-rose)" },
  { key: "slate", hue: "var(--wf-muted)" }
];
function rI(e) {
  return du.find((t) => t.key === e)?.hue || "var(--wf-amber)";
}
function fu(e) {
  return `wf-note--${du.find((n) => n.key === e)?.key || "amber"}`;
}
const Hh = 200, Uh = 120, qh = "wfPersistNoteSize";
function Wh(e, t) {
  const n = W(() => rI(t().color)), i = Tt(qh, null);
  function o(r) {
    const s = r.params;
    i?.(e, s.x, s.y, s.width, s.height);
  }
  return { hue: n, onResizeEnd: o };
}
const sI = ["source"], aI = {
  key: 1,
  class: "wf-note-empty"
}, jh = /* @__PURE__ */ Ce({
  __name: "NoteNode",
  props: {
    id: {},
    data: {},
    selected: { type: Boolean }
  },
  setup(e) {
    const t = e, { hue: n, onResizeEnd: i } = Wh(t.id, () => t.data);
    return je(() => {
      Wr("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
      });
    }), (o, r) => (w(), N(ce, null, [
      B(f(zh), {
        "min-width": f(Hh),
        "min-height": f(Uh),
        "is-visible": !!e.selected,
        color: f(n),
        onResizeEnd: f(i)
      }, null, 8, ["min-width", "min-height", "is-visible", "color", "onResizeEnd"]),
      v("div", {
        class: _e(["wf-note", [e.selected && "wf-note--selected", f(fu)(e.data.color)]])
      }, [
        t.data.text ? (w(), N("wc-render-markdown", {
          key: 0,
          class: "wf-note-md",
          source: t.data.text
        }, null, 8, sI)) : (w(), N("div", aI, "Empty note — write markdown in the panel"))
      ], 2)
    ], 64));
  }
}), lI = { class: "wf-frame-title" }, Gh = /* @__PURE__ */ Ce({
  __name: "FrameNode",
  props: {
    id: {},
    data: {},
    selected: { type: Boolean }
  },
  setup(e) {
    const t = e, { hue: n, onResizeEnd: i } = Wh(t.id, () => t.data), o = W(() => (t.data.text || "").split(`
`)[0]?.trim() || "");
    return (r, s) => (w(), N(ce, null, [
      B(f(zh), {
        "min-width": f(Hh),
        "min-height": f(Uh),
        "is-visible": !!e.selected,
        color: f(n),
        onResizeEnd: f(i)
      }, null, 8, ["min-width", "min-height", "is-visible", "color", "onResizeEnd"]),
      v("div", {
        class: _e(["wf-frame", [e.selected && "wf-frame--selected", f(fu)(e.data.color)]])
      }, [
        v("div", lI, j(o.value || "Frame"), 1)
      ], 2)
    ], 64));
  }
}), uI = { class: "wf-container-head" }, cI = { class: "wf-container-kind" }, dI = {
  key: 0,
  class: "wf-container-label"
}, Yh = /* @__PURE__ */ Ce({
  __name: "ContainerNode",
  props: {
    data: {}
  },
  setup(e) {
    return (t, n) => (w(), N("div", {
      class: _e(["wf-container", `wf-container--${e.data.kind}`])
    }, [
      v("div", uI, [
        B(f(re), {
          icon: e.data.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"]),
        v("span", cI, j(e.data.kind === "cycle" ? "Loop" : "For each"), 1),
        e.data.label ? (w(), N("span", dI, j(e.data.label), 1)) : Y("", !0)
      ])
    ], 2));
  }
});
function fI(e, t, n, i, o, r, s = 1) {
  const a = n - e, l = i - t, c = Math.max(Math.hypot(a, l), 1);
  let u = -l / c, d = a / c;
  d > 0 && (u = -u, d = -d);
  const p = 48 / Math.max(s, 0.1);
  return {
    x: e + a * 0.35 + u * p,
    y: t + l * 0.35 + d * p
  };
}
function Tr(e, t) {
  return Pt(e) || t === "error" ? "err" : lu(e);
}
function pI(e, t, n, i, o) {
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
function hI(e, t, n, i, o, r = 20) {
  const a = t + 14, l = i - Math.max(16, r);
  if (l <= a + 20) {
    const [p, h, y] = ss({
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
function vI(e) {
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
    return pI(t, n, o, r, b);
  }
  if (u != null && i === Ee.Bottom && s === Ee.Top && r - n > 150)
    return hI(t, n, o, r, u, d);
  const [p, h, y] = ss({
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
const gI = ["d"], mI = ["title"], Xh = /* @__PURE__ */ Ce({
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
    const t = e, { getViewport: n } = He(), i = Tt(uu, null), o = W(() => {
      const S = t.data?.targetOffset || 0;
      return (t.targetPosition || Ee.Top) === Ee.Top ? t.targetX + S : t.targetX;
    }), r = W(() => vI({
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
      const S = i?.activePortKey.value || null, $ = i?.hoveredNodeId.value || (S ? S.split(":")[0] : null), g = `${t.source}:${t.data?.sourcePort || ""}`, C = !!S && S === g, _ = !!$ && (t.source === $ || t.target === $), L = t.data?.dimmed === !0 || !!S && !C || !S && !!$ && !_, M = t.data?.highlighted === !0 || C || !S && _;
      return { dimmed: L, highlighted: M };
    }), u = W(() => t.data?.tone === "err" && !c.value.dimmed), d = W(() => i?.hoveredEdgeId.value === t.id), p = W(() => !i?.readOnly.value && !l.value), h = W(() => d.value || t.selected === !0), y = W(() => fI(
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
    function m() {
      i?.onEdgeHover(t.id);
    }
    function x() {
      i?.hoveredEdgeId.value === t.id && i.onEdgeHover(null);
    }
    return (S, $) => (w(), N(ce, null, [
      v("g", {
        class: _e([c.value.dimmed && "wf-edge--dim", c.value.highlighted && "wf-edge--highlight"])
      }, [
        u.value ? (w(), N("path", {
          key: 0,
          d: r.value.path,
          class: "wf-edge-halo",
          fill: "none"
        }, null, 8, gI)) : Y("", !0),
        B(f(gi), {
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
      p.value ? (w(), ue(f(js), { key: 1 }, {
        default: ae(() => [
          v("button", {
            type: "button",
            class: _e(["wf-edge-insert-btn", { "is-visible": h.value }]),
            title: "Insert step on this connection",
            "aria-label": "Insert step on this connection",
            style: Ge({ transform: `translate(-50%, -50%) translate(${r.value.labelX}px, ${r.value.labelY}px)` }),
            onMouseenter: m,
            onMouseleave: x,
            onClick: b
          }, [
            B(f(re), {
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
            style: Ge({ transform: `translate(-50%, -50%) translate(${y.value.x}px, ${y.value.y}px)` })
          }, j(a.value ? "!" : s.value), 15, mI)
        ]),
        _: 1
      })) : Y("", !0)
    ], 64));
  }
});
function Et(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : null;
}
function po(e) {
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
function Kh(e, t, n, i, o) {
  const r = Et(e.properties);
  if (!r) return [];
  const s = [];
  for (const [a, l] of Object.entries(r)) {
    const c = Et(l) || {}, u = n ? `${n}.${a}` : a, d = pu(c), p = d === "object" && Et(c.properties) && i + 1 < o ? Kh(c, t, u, i + 1, o) : [];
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
function Zh(e, t = "output", n = 4) {
  const i = po(e);
  return i ? Kh(i, t, "", 0, n) : [];
}
function yI(e, t = "output") {
  const n = po(e);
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
function yi(e) {
  const t = po(e);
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
function wI(e, t) {
  const n = e ?? "";
  if (t === "number" || t === "integer") {
    const i = Number(n);
    return Number.isFinite(i) && n.trim() !== "" ? String(i) : "0";
  }
  return t === "boolean" ? n === "true" || n === "1" ? "true" : "false" : JSON.stringify(String(n));
}
function Jh(e) {
  return e.mode === "skip" ? null : e.mode === "expr" ? (e.value || "").trim() || null : (e.value ?? "") === "" ? null : wI(e.value, e.type);
}
function wl(e) {
  const t = [];
  for (const n of e) {
    if (!n.key) continue;
    const i = Jh(n);
    i !== null && t.push(`${n.key}: ${i}`);
  }
  return t.length ? `{ ${t.join(", ")} }` : "";
}
function bI(e) {
  return e.map((t) => ({ key: t.key, mode: t.required ? "static" : "skip", value: "", type: t.type }));
}
function hu(e, t) {
  const n = new Map(t.map((o) => [o.key, o])), i = [];
  for (const o of e) {
    if (!o.required) continue;
    const r = n.get(o.key);
    (!r || Jh(r) === null) && i.push(o.title || o.key);
  }
  return i;
}
function kI(e, t) {
  const n = hu(e, t);
  return n.length ? `${n.length} required field${n.length === 1 ? "" : "s"} unmapped` : "";
}
function Qh(e, t, n = "output") {
  const i = po(e), o = i ? Et(i.properties) : null;
  if (!o) return [];
  const r = [];
  for (const s of yi(t)) {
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
function _I(e, t) {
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
function $I(e, t, n) {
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
function EI(e, t) {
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
function xI(e) {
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
function ev(e) {
  const t = (e || "").trim();
  if (!t.startsWith("{") || !t.endsWith("}")) return null;
  const n = t.slice(1, -1).trim();
  if (!n) return [];
  const i = EI(n, ",");
  if (i === null) return null;
  const o = [];
  for (const r of i) {
    const s = r.trim();
    if (!s) continue;
    const a = xI(s);
    if (a < 0) return null;
    let l = s.slice(0, a).trim();
    const c = s.slice(a + 1).trim();
    if (!c || ((l.startsWith('"') && l.endsWith('"') || l.startsWith("'") && l.endsWith("'")) && (l = l.slice(1, -1)), !/^[A-Za-z_$][A-Za-z0-9_$]*$/.test(l))) return null;
    o.push({ key: l, rhs: c });
  }
  return o;
}
function bl(e, t) {
  const n = yi(e), i = bI(n), o = (t || "").trim();
  if (!o) return { rows: i, raw: "" };
  const r = ev(o);
  if (!r) return { rows: i, raw: o };
  if (n.length) {
    const s = new Set(n.map((c) => c.key));
    if (r.some((c) => !s.has(c.key))) return { rows: i, raw: o };
    const a = new Map(r.map((c) => [c.key, c.rhs]));
    return { rows: i.map((c) => a.has(c.key) ? { key: c.key, mode: "expr", value: a.get(c.key), type: c.type } : c), raw: "" };
  }
  return { rows: r.map((s) => ({ key: s.key, mode: "expr", value: s.rhs })), raw: "" };
}
const ad = 500, SI = new Set(Object.values(hp));
function tv(e) {
  const t = gu(e);
  return t ? $I(t, "input", "output") : "";
}
function nv() {
  return { nodes: {}, edges: {}, notes: {}, positions: {}, viewport: null, direction: "TB", params: {}, labels: [], headSeq: 0, definitionEditSeq: 0, canUndo: !1, canRedo: !1 };
}
function kt(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function at(e, t = 0) {
  const n = Number(e);
  return Number.isFinite(n) ? n : t;
}
const CI = /* @__PURE__ */ new Set([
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
function NI(e) {
  return typeof e == "string" && CI.has(e) ? e : null;
}
function ov(e) {
  const t = kt(e), n = nv();
  for (const s of Array.isArray(t.nodes) ? t.nodes : []) {
    const a = iv(kt(s));
    a && (n.nodes[a.id] = a);
  }
  for (const s of Array.isArray(t.edges) ? t.edges : []) {
    const a = rv(kt(s));
    a && (n.edges[a.id] = a);
  }
  for (const s of Array.isArray(t.notes) ? t.notes : []) {
    const a = sv(kt(s));
    a && (n.notes[a.id] = a);
  }
  const i = kt(t.layout), o = kt(i.positions ?? t.layout);
  for (const [s, a] of Object.entries(o)) {
    const l = kt(a);
    "x" in l && "y" in l && (n.positions[s] = av(l));
  }
  const r = kt(t.viewport ?? i.viewport);
  return ("zoom" in r || "x" in r && "y" in r) && (n.viewport = { x: at(r.x), y: at(r.y), zoom: at(r.zoom, 1) }), n.direction = i.direction === "LR" ? "LR" : "TB", n.params = kt(t.params), n.labels = Array.isArray(t.labels) ? t.labels.filter((s) => typeof s == "string") : [], n.headSeq = at(t.head_seq), n.definitionEditSeq = at(t.definition_edit_seq), n.canUndo = t.can_undo === !0, n.canRedo = t.can_redo === !0, n;
}
function iv(e) {
  const t = String(e.id || ""), n = NI(e.kind);
  if (!t || !n) return null;
  const i = { id: t, kind: n, title: String(e.title ?? "Step") };
  e.ref != null && (i.ref = String(e.ref)), e.ref_label != null && (i.ref_label = String(e.ref_label)), e.config != null && (i.config = kt(e.config));
  for (const o of Yr)
    e[o] !== void 0 && e[o] !== !1 && (i[o] = e[o]);
  return e.input_schema !== void 0 && (i.input_schema = e.input_schema), e.output_schema !== void 0 && (i.output_schema = e.output_schema), e.config_schema !== void 0 && (i.config_schema = e.config_schema), e.icon != null && (i.icon = String(e.icon)), e.pinned != null && (i.pinned = e.pinned === !0), e.deletable != null && (i.deletable = e.deletable === !0), e.boundary != null && typeof e.boundary == "object" && (i.boundary = e.boundary), e.child_interface != null && typeof e.child_interface == "object" && (i.child_interface = e.child_interface), Array.isArray(e.ports) && (i.ports = e.ports), i;
}
function rv(e) {
  const t = String(e.id || ""), n = String(e.source_id || ""), i = String(e.target_id || "");
  if (!t || !n || !i) return null;
  const o = { id: t, source_id: n, target_id: i };
  return e.source_port != null && (o.source_port = String(e.source_port)), e.target_port != null && (o.target_port = String(e.target_port)), e.transform != null && (o.transform = tv(e.transform)), o;
}
function sv(e) {
  const t = String(e.id || "");
  if (!t) return null;
  const n = { id: t, text: String(e.body ?? "") };
  return e.kind === "frame" ? n.kind = "frame" : e.kind === "note" && (n.kind = "note"), e.width != null && (n.width = at(e.width)), e.height != null && (n.height = at(e.height)), e.color != null && e.color !== "" && (n.color = String(e.color)), n;
}
function av(e) {
  const t = { x: at(e.x), y: at(e.y) };
  return e.width != null && (t.width = at(e.width)), e.height != null && (t.height = at(e.height)), t;
}
function sr(e, t) {
  const n = kt(t.body);
  switch (t.type) {
    case Be.NODE_ADDED: {
      const i = iv(n);
      return i ? (e.nodes = { ...e.nodes, [i.id]: i }, { changed: !0, unknown: !1 }) : { changed: !1, unknown: !1 };
    }
    case Be.NODE_UPDATED: {
      const i = String(n.id || ""), o = e.nodes[i];
      if (!o) return { changed: !1, unknown: !1 };
      const r = {};
      for (const s of ["kind", "title", "ref", "ref_label", "config", "input_schema", "output_schema", "config_schema", "icon", "pinned", "deletable", "boundary", "child_interface", "ports"])
        s in n && (r[s] = n[s]);
      for (const s of Yr)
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
      const i = rv(n);
      return i ? (e.edges = { ...e.edges, [i.id]: i }, { changed: !0, unknown: !1 }) : { changed: !1, unknown: !1 };
    }
    case Be.EDGE_UPDATED: {
      const i = String(n.id || ""), o = e.edges[i];
      if (!o) return { changed: !1, unknown: !1 };
      const r = {};
      for (const s of ["source_id", "target_id", "source_port", "target_port"])
        s in n && (r[s] = n[s]);
      return "transform" in n && (r.transform = tv(n.transform)), e.edges = { ...e.edges, [i]: { ...o, ...r } }, { changed: !0, unknown: !1 };
    }
    case Be.EDGE_REMOVED: {
      const i = String(n.id || "");
      if (!e.edges[i]) return { changed: !1, unknown: !1 };
      const o = { ...e.edges };
      return delete o[i], e.edges = o, { changed: !0, unknown: !1 };
    }
    case Be.NOTE_ADDED: {
      const i = sv(n);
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
      const o = e.positions[i], r = av(n);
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
function Or(e, t) {
  for (const n of t) sr(e, { type: hp[n.type], body: n.body });
}
class II {
  doc = nv();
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
      for (const t of this.pending.values()) Or(this.doc, t);
      this.pending.size || (this.confirmed = null);
    }
  }
  // Reset to a fetched /state snapshot. It reflects everything at or below its
  // head_seq; confirmed events and undo/redo cursors beyond that stay in the doc.
  reset(t) {
    const { canUndo: n, canRedo: i } = this.doc;
    this.doc = ov(t), this.doc.headSeq >= this.historySeq ? this.historySeq = this.doc.headSeq : Object.assign(this.doc, { canUndo: n, canRedo: i }), this.tail = this.tail.filter((o) => o.seq > this.doc.headSeq);
    for (const o of this.tail)
      sr(this.doc, o), this.advanceHead(o);
    this.lastAppliedSeq = this.doc.headSeq, this.echoes = [], this.confirmed = this.pending.size ? this.doc : null, this.projectPending();
  }
  // The server command/event mapping identifies definition edits. Publication and
  // restore markers advance only the raw head and refresh version metadata.
  advanceHead(t) {
    t.seq > this.doc.headSeq && (this.doc.headSeq = t.seq), SI.has(t.type) && t.seq > this.doc.definitionEditSeq && (this.doc.definitionEditSeq = t.seq);
  }
  // Record that the local user just committed a node to (x, y), so the matching
  // broadcast echo is suppressed. Coordinates are rounded to match the command.
  recordLayoutEcho(t, n, i, o = Date.now()) {
    this.echoes.push({ nodeId: t, x: Math.round(n), y: Math.round(i), ts: o });
  }
  pruneEchoes(t) {
    this.echoes.length && (this.echoes = this.echoes.filter((n) => t - n.ts <= ad));
  }
  matchEcho(t, n, i, o) {
    const r = this.echoes.findIndex(
      (s) => s.nodeId === t && s.x === Math.round(n) && s.y === Math.round(i) && o - s.ts <= ad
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
          this.confirmed && sr(this.doc, l), this.lastAppliedSeq = l.seq, this.advanceHead(l);
          continue;
        }
      }
      const c = sr(this.doc, l);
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
function ai(e, t) {
  if (Object.is(e, t)) return !0;
  if (!e || !t || typeof e != "object" || typeof t != "object") return !1;
  if (Array.isArray(e) || Array.isArray(t))
    return Array.isArray(e) && Array.isArray(t) && e.length === t.length && e.every((r, s) => ai(r, t[s]));
  const n = e, i = t, o = Object.keys(n);
  return o.length === Object.keys(i).length && o.every((r) => Object.hasOwn(i, r) && ai(n[r], i[r]));
}
function ld(e) {
  const t = e.length === 1 ? e[0] : null;
  return t?.type === "node.update" && typeof t.body.id == "string" ? t.body.id : null;
}
function MI({ engine: e, request: t, rebuild: n, recover: i, checkpoint: o }) {
  const r = [];
  let s = null, a = null, l = !1;
  const c = () => o?.([...s ? [s.commands] : [], ...r.map((b) => b.commands)]);
  async function u() {
    for (; r.length; ) {
      const b = r.shift();
      s = b;
      try {
        c(), e.applyResponse(await t(b.commands), Date.now(), b.stage), b.resolve(), s = null, c(), n();
      } catch (m) {
        l = !0, r.unshift(b), s = null, await i(m);
        for (const x of r) x.resolve();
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
  const y = Object.assign((b, m = !1) => {
    if (!b.length) return Promise.resolve();
    const x = ld(b);
    let S;
    if (x) {
      for (let $ = r.length - 1; $ >= 0; $--) {
        const g = ld(r[$].commands);
        if (!g) break;
        if (g === x) {
          S = r[$];
          break;
        }
      }
      if (!S && !r.length && s && ai(s.commands, b)) return s.done;
    }
    if (S) {
      const $ = [{ ...b[0], body: { ...S.commands[0].body, ...b[0].body } }];
      if (ai(S.commands, $)) return S.done;
      e.rejectCommands(S.stage), S.commands = $, S.stage = e.stageCommands($);
    } else {
      let $;
      const g = new Promise((C) => {
        $ = C;
      });
      S = { commands: b, stage: e.stageCommands(b), done: g, resolve: $ }, r.push(S);
    }
    try {
      c();
    } catch ($) {
      return l = !0, i($).then(() => {
        for (const g of r) g.resolve();
      }), S.done;
    }
    return n(m), l ? S.resolve() : d(), S.done;
  }, { flush: async () => {
    do
      if (!await d()) return !1;
    while (s || r.length);
    return !0;
  }, pending: !1 });
  return Object.defineProperty(y, "pending", { get: () => !!s || r.length > 0 }), y;
}
function ud(e) {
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
const TI = new Set(Object.values(ze));
function OI(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return typeof t.type == "string" && TI.has(t.type) && !!t.body && typeof t.body == "object" && !Array.isArray(t.body);
}
class AI {
  constructor(t, n, i) {
    this.storage = i, this.key = `kickside.workflow-edits.v1:${encodeURIComponent(t)}:${encodeURIComponent(n)}`;
  }
  key;
  write(t) {
    t.length ? this.storage.setItem(this.key, JSON.stringify(ud(t))) : this.storage.removeItem(this.key);
  }
  read(t) {
    const n = JSON.parse(this.storage.getItem(this.key) ?? "[]");
    if (!Array.isArray(n) || !n.every((o) => Array.isArray(o) && o.every(OI)))
      throw new Error("Invalid pending Workflow edits. The recovery record has been retained.");
    const i = JSON.parse(JSON.stringify(t));
    return ud(n).flatMap((o) => {
      const r = o.filter((a) => {
        const l = String(a.body.id || "");
        return a.type === ze.NODE_ADD ? !i.nodes[l] : a.type === ze.EDGE_ADD ? !i.edges[l] : a.type === ze.NOTE_ADD ? !i.notes[l] : !0;
      }), s = JSON.parse(JSON.stringify(i));
      return Or(i, r), ai(s, i) ? [] : [r];
    });
  }
}
const Ar = /* @__PURE__ */ new Map();
async function RI(e) {
  const t = Ar.get(e);
  t && await t.flush();
}
function DI(e, t) {
  Ar.set(e, t);
}
function PI(e, t) {
  const n = () => {
    e.flush();
  }, i = () => {
    document.visibilityState === "hidden" && n();
  };
  je(() => {
    window.addEventListener("pagehide", n), document.addEventListener("visibilitychange", i);
  }), rt(() => {
    window.removeEventListener("pagehide", n), document.removeEventListener("visibilitychange", i), e.flush().then(() => {
      Ar.get(t()) === e && Ar.delete(t());
    });
  });
}
function lv(e) {
  const t = e.trim();
  return !t || /\s/.test(t) ? !1 : t.includes(":") ? !0 : /^[a-z0-9_-]+(\.[a-z0-9_-]+){2,}$/i.test(t);
}
function LI(e) {
  const t = e.split(":").pop() || e, n = t.split(".").pop() || t;
  return n.split("/").pop() || n;
}
function mu(e) {
  return e.replace(/[_-]+/g, " ").replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/\s+/g, " ").trim().split(" ").map((t) => t && t[0].toUpperCase() + t.slice(1)).join(" ");
}
function tt(e, t) {
  const n = (e || "").trim();
  if (n && !lv(n)) return n;
  const i = n || (t || "").trim();
  return i ? mu(LI(i)) || i : "";
}
function cd(e) {
  return !!e && (typeof e.type == "string" || !!e.properties && typeof e.properties == "object");
}
function yu(e, t) {
  const n = ec(e), i = ec(t);
  if (!cd(n) || !cd(i)) return { status: "neutral" };
  const o = n.type, r = i.type;
  if (o && r && !xw(o, r))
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
function BI(e, t) {
  return yu(e, t).status === "error" ? "needs-mapping" : "ok";
}
const uv = /* @__PURE__ */ new Set(["out-bottom", "out-right", "in-top", "in-left"]);
function Rr(e) {
  return !!e && uv.has(e);
}
function _n(e) {
  const t = e || void 0;
  return t && !uv.has(t) ? t : void 0;
}
function cv(e, t) {
  if (!e.source || !e.target || e.source === e.target) return !1;
  const n = _n(e.sourceHandle), i = _n(e.targetHandle);
  return !t.some((o) => !(e.id != null && o.id === e.id) && o.source_id === e.source && o.target_id === e.target && _n(o.source_port) === n && _n(o.target_port) === i);
}
function VI(e, t, n) {
  const i = yi(t), o = i.filter((u) => u.required).map((u) => u.title || u.key);
  if (!o.length) return { required: o, unmappedRequired: [] };
  const r = gu(e.transform), s = bl(t, r), a = r.trim() ? [] : Qh(n, t), l = new Map(a.map((u) => [u.key, u])), c = s.rows.map((u) => l.get(u.key) || u);
  return {
    required: o,
    unmappedRequired: s.raw ? [] : hu(i, c)
  };
}
function FI(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var Ks, dd;
function wu() {
  if (dd) return Ks;
  dd = 1;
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
      Object.entries(this._nodes).forEach(function([b, m]) {
        u(b) && d.setNode(b, m);
      }), Object.values(this._edgeObjs).forEach(function(b) {
        d.hasNode(b.v) && d.hasNode(b.w) && d.setEdge(b, p.edge(b));
      });
      var h = {};
      function y(b) {
        var m = p.parent(b);
        return m === void 0 || d.hasNode(m) ? (h[b] = m, m) : m in h ? h[m] : y(m);
      }
      return this._isCompound && d.nodes().forEach((b) => d.setParent(b, y(b))), d;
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
      return u.reduce(function(y, b) {
        return h.length > 1 ? p.setEdge(y, b, d) : p.setEdge(y, b), b;
      }), this;
    }
    /**
     * Creates or updates the label for the edge (v, w) with the optionally supplied
     * name. If label is supplied it is set as the value for the edge. If label is not
     * supplied and the edge was created by this call then the default edge label will
     * be assigned. The name parameter is only useful with multigraphs.
     */
    setEdge() {
      var u, d, p, h, y = !1, b = arguments[0];
      typeof b == "object" && b !== null && "v" in b ? (u = b.v, d = b.w, p = b.name, arguments.length === 2 && (h = arguments[1], y = !0)) : (u = b, d = arguments[1], p = arguments[3], arguments.length > 2 && (h = arguments[2], y = !0)), u = "" + u, d = "" + d, p !== void 0 && (p = "" + p);
      var m = s(this._isDirected, u, d, p);
      if (Object.hasOwn(this._edgeLabels, m))
        return y && (this._edgeLabels[m] = h), this;
      if (p !== void 0 && !this._isMultigraph)
        throw new Error("Cannot set a named edge when isMultigraph = false");
      this.setNode(u), this.setNode(d), this._edgeLabels[m] = y ? h : this._defaultEdgeLabelFn(u, d, p);
      var x = a(this._isDirected, u, d, p);
      return u = x.v, d = x.w, Object.freeze(x), this._edgeObjs[m] = x, o(this._preds[d], u), o(this._sucs[u], d), this._in[d][m] = x, this._out[u][m] = x, this._edgeCount++, this;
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
      var b = h;
      h = y, y = b;
    }
    return h + n + y + n + (p === void 0 ? e : p);
  }
  function a(c, u, d, p) {
    var h = "" + u, y = "" + d;
    if (!c && h > y) {
      var b = h;
      h = y, y = b;
    }
    var m = { v: h, w: y };
    return p && (m.name = p), m;
  }
  function l(c, u) {
    return s(c, u.v, u.w, u.name);
  }
  return Ks = i, Ks;
}
var Zs, fd;
function zI() {
  return fd || (fd = 1, Zs = "2.2.4"), Zs;
}
var Js, pd;
function HI() {
  return pd || (pd = 1, Js = {
    Graph: wu(),
    version: zI()
  }), Js;
}
var Qs, hd;
function UI() {
  if (hd) return Qs;
  hd = 1;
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
var ea, vd;
function qI() {
  if (vd) return ea;
  vd = 1, ea = e;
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
var ta, gd;
function dv() {
  if (gd) return ta;
  gd = 1;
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
var na, md;
function fv() {
  if (md) return na;
  md = 1;
  var e = dv();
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
    var l = {}, c = new e(), u, d, p = function(h) {
      var y = h.v !== u ? h.v : h.w, b = l[y], m = s(h), x = d.distance + m;
      if (m < 0)
        throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + h + " Weight: " + m);
      x < b.distance && (b.distance = x, b.predecessor = u, c.decrease(y, x));
    };
    for (o.nodes().forEach(function(h) {
      var y = h === r ? 0 : Number.POSITIVE_INFINITY;
      l[h] = { distance: y }, c.add(h, y);
    }); c.size() > 0 && (u = c.removeMin(), d = l[u], d.distance !== Number.POSITIVE_INFINITY); )
      a(u).forEach(p);
    return l;
  }
  return na;
}
var oa, yd;
function WI() {
  if (yd) return oa;
  yd = 1;
  var e = fv();
  oa = t;
  function t(n, i, o) {
    return n.nodes().reduce(function(r, s) {
      return r[s] = e(n, s, i, o), r;
    }, {});
  }
  return oa;
}
var ia, wd;
function pv() {
  if (wd) return ia;
  wd = 1, ia = e;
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
var ra, bd;
function jI() {
  if (bd) return ra;
  bd = 1;
  var e = pv();
  ra = t;
  function t(n) {
    return e(n).filter(function(i) {
      return i.length > 1 || i.length === 1 && n.hasEdge(i[0], i[0]);
    });
  }
  return ra;
}
var sa, kd;
function GI() {
  if (kd) return sa;
  kd = 1, sa = t;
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
          var h = d[l], y = c[p], b = d[p], m = h.distance + y.distance;
          m < b.distance && (b.distance = m, b.predecessor = y.predecessor);
        });
      });
    }), s;
  }
  return sa;
}
var aa, _d;
function hv() {
  if (_d) return aa;
  _d = 1;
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
var la, $d;
function YI() {
  if ($d) return la;
  $d = 1;
  var e = hv();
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
var ua, Ed;
function vv() {
  if (Ed) return ua;
  Ed = 1, ua = e;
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
var ca, xd;
function XI() {
  if (xd) return ca;
  xd = 1;
  var e = vv();
  ca = t;
  function t(n, i) {
    return e(n, i, "post");
  }
  return ca;
}
var da, Sd;
function KI() {
  if (Sd) return da;
  Sd = 1;
  var e = vv();
  da = t;
  function t(n, i) {
    return e(n, i, "pre");
  }
  return da;
}
var fa, Cd;
function ZI() {
  if (Cd) return fa;
  Cd = 1;
  var e = wu(), t = dv();
  fa = n;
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
  return fa;
}
var pa, Nd;
function JI() {
  return Nd || (Nd = 1, pa = {
    components: qI(),
    dijkstra: fv(),
    dijkstraAll: WI(),
    findCycles: jI(),
    floydWarshall: GI(),
    isAcyclic: YI(),
    postorder: XI(),
    preorder: KI(),
    prim: ZI(),
    tarjan: pv(),
    topsort: hv()
  }), pa;
}
var ha, Id;
function Mt() {
  if (Id) return ha;
  Id = 1;
  var e = HI();
  return ha = {
    Graph: e.Graph,
    json: UI(),
    alg: JI(),
    version: e.version
  }, ha;
}
var va, Md;
function QI() {
  if (Md) return va;
  Md = 1;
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
var ga, Td;
function eM() {
  if (Td) return ga;
  Td = 1;
  let e = Mt().Graph, t = QI();
  ga = i;
  let n = () => 1;
  function i(c, u) {
    if (c.nodeCount() <= 1)
      return [];
    let d = s(c, u || n);
    return o(d.graph, d.buckets, d.zeroIdx).flatMap((h) => c.outEdges(h.v, h.w));
  }
  function o(c, u, d) {
    let p = [], h = u[u.length - 1], y = u[0], b;
    for (; c.nodeCount(); ) {
      for (; b = y.dequeue(); )
        r(c, u, d, b);
      for (; b = h.dequeue(); )
        r(c, u, d, b);
      if (c.nodeCount()) {
        for (let m = u.length - 2; m > 0; --m)
          if (b = u[m].dequeue(), b) {
            p = p.concat(r(c, u, d, b, !0));
            break;
          }
      }
    }
    return p;
  }
  function r(c, u, d, p, h) {
    let y = h ? [] : void 0;
    return c.inEdges(p.v).forEach((b) => {
      let m = c.edge(b), x = c.node(b.v);
      h && y.push({ v: b.v, w: b.w }), x.out -= m, a(u, d, x);
    }), c.outEdges(p.v).forEach((b) => {
      let m = c.edge(b), x = b.w, S = c.node(x);
      S.in -= m, a(u, d, S);
    }), c.removeNode(p.v), y;
  }
  function s(c, u) {
    let d = new e(), p = 0, h = 0;
    c.nodes().forEach((m) => {
      d.setNode(m, { v: m, in: 0, out: 0 });
    }), c.edges().forEach((m) => {
      let x = d.edge(m.v, m.w) || 0, S = u(m), $ = x + S;
      d.setEdge(m.v, m.w, $), h = Math.max(h, d.node(m.v).out += S), p = Math.max(p, d.node(m.w).in += S);
    });
    let y = l(h + p + 3).map(() => new t()), b = p + 1;
    return d.nodes().forEach((m) => {
      a(y, b, d.node(m));
    }), { graph: d, buckets: y, zeroIdx: b };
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
var ma, Od;
function it() {
  if (Od) return ma;
  Od = 1;
  let e = Mt().Graph;
  ma = {
    addBorderNode: u,
    addDummyNode: t,
    applyWithChunking: h,
    asNonCompoundGraph: i,
    buildLayerMatrix: a,
    intersectRect: s,
    mapValues: _,
    maxRank: y,
    normalizeRanks: l,
    notime: x,
    partition: b,
    pick: C,
    predecessorWeights: r,
    range: g,
    removeEmptyRanks: c,
    simplify: n,
    successorWeights: o,
    time: m,
    uniqueId: $,
    zipObject: L
  };
  function t(M, D, R, V) {
    for (var T = V; M.hasNode(T); )
      T = $(V);
    return R.dummy = D, M.setNode(T, R), T;
  }
  function n(M) {
    let D = new e().setGraph(M.graph());
    return M.nodes().forEach((R) => D.setNode(R, M.node(R))), M.edges().forEach((R) => {
      let V = D.edge(R.v, R.w) || { weight: 0, minlen: 1 }, T = M.edge(R);
      D.setEdge(R.v, R.w, {
        weight: V.weight + T.weight,
        minlen: Math.max(V.minlen, T.minlen)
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
      return M.outEdges(R).forEach((T) => {
        V[T.w] = (V[T.w] || 0) + M.edge(T).weight;
      }), V;
    });
    return L(M.nodes(), D);
  }
  function r(M) {
    let D = M.nodes().map((R) => {
      let V = {};
      return M.inEdges(R).forEach((T) => {
        V[T.v] = (V[T.v] || 0) + M.edge(T).weight;
      }), V;
    });
    return L(M.nodes(), D);
  }
  function s(M, D) {
    let R = M.x, V = M.y, T = D.x - R, Z = D.y - V, k = M.width / 2, I = M.height / 2;
    if (!T && !Z)
      throw new Error("Not possible to find intersection inside of the rectangle");
    let E, A;
    return Math.abs(Z) * k > Math.abs(T) * I ? (Z < 0 && (I = -I), E = I * T / Z, A = I) : (T < 0 && (k = -k), E = k, A = k * Z / T), { x: R + E, y: V + A };
  }
  function a(M) {
    let D = g(y(M) + 1).map(() => []);
    return M.nodes().forEach((R) => {
      let V = M.node(R), T = V.rank;
      T !== void 0 && (D[T][V.order] = R);
    }), D;
  }
  function l(M) {
    let D = M.nodes().map((V) => {
      let T = M.node(V).rank;
      return T === void 0 ? Number.MAX_VALUE : T;
    }), R = h(Math.min, D);
    M.nodes().forEach((V) => {
      let T = M.node(V);
      Object.hasOwn(T, "rank") && (T.rank -= R);
    });
  }
  function c(M) {
    let D = M.nodes().map((k) => M.node(k).rank), R = h(Math.min, D), V = [];
    M.nodes().forEach((k) => {
      let I = M.node(k).rank - R;
      V[I] || (V[I] = []), V[I].push(k);
    });
    let T = 0, Z = M.graph().nodeRankFactor;
    Array.from(V).forEach((k, I) => {
      k === void 0 && I % Z !== 0 ? --T : k !== void 0 && T && k.forEach((E) => M.node(E).rank += T);
    });
  }
  function u(M, D, R, V) {
    let T = {
      width: 0,
      height: 0
    };
    return arguments.length >= 4 && (T.rank = R, T.order = V), t(M, "border", T, D);
  }
  function d(M, D = p) {
    const R = [];
    for (let V = 0; V < M.length; V += D) {
      const T = M.slice(V, V + D);
      R.push(T);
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
      let T = M.node(V).rank;
      return T === void 0 ? Number.MIN_VALUE : T;
    });
    return h(Math.max, R);
  }
  function b(M, D) {
    let R = { lhs: [], rhs: [] };
    return M.forEach((V) => {
      D(V) ? R.lhs.push(V) : R.rhs.push(V);
    }), R;
  }
  function m(M, D) {
    let R = Date.now();
    try {
      return D();
    } finally {
      console.log(M + " time: " + (Date.now() - R) + "ms");
    }
  }
  function x(M, D) {
    return D();
  }
  let S = 0;
  function $(M) {
    var D = ++S;
    return M + ("" + D);
  }
  function g(M, D, R = 1) {
    D == null && (D = M, M = 0);
    let V = (Z) => Z < D;
    R < 0 && (V = (Z) => D < Z);
    const T = [];
    for (let Z = M; V(Z); Z += R)
      T.push(Z);
    return T;
  }
  function C(M, D) {
    const R = {};
    for (const V of D)
      M[V] !== void 0 && (R[V] = M[V]);
    return R;
  }
  function _(M, D) {
    let R = D;
    return typeof D == "string" && (R = (V) => V[D]), Object.entries(M).reduce((V, [T, Z]) => (V[T] = R(Z, T), V), {});
  }
  function L(M, D) {
    return M.reduce((R, V, T) => (R[V] = D[T], R), {});
  }
  return ma;
}
var ya, Ad;
function tM() {
  if (Ad) return ya;
  Ad = 1;
  let e = eM(), t = it().uniqueId;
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
var wa, Rd;
function nM() {
  if (Rd) return wa;
  Rd = 1;
  let e = it();
  wa = {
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
    let h, y, b;
    for (b = 0, ++a; a < c; ++b, ++a)
      d.points = [], y = {
        width: 0,
        height: 0,
        edgeLabel: d,
        edgeObj: r,
        rank: a
      }, h = e.addDummyNode(o, "edge", y, "_d"), a === p && (y.width = d.width, y.height = d.height, y.dummy = "edge-label", y.labelpos = d.labelpos), o.setEdge(s, h, { weight: d.weight }, u), b === 0 && o.graph().dummyChains.push(h), s = h;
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
var ba, Dd;
function Dr() {
  if (Dd) return ba;
  Dd = 1;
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
var ka, Pd;
function gv() {
  if (Pd) return ka;
  Pd = 1;
  var e = Mt().Graph, t = Dr().slack;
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
  return ka;
}
var _a, Ld;
function oM() {
  if (Ld) return _a;
  Ld = 1;
  var e = gv(), t = Dr().slack, n = Dr().longestPath, i = Mt().alg.preorder, o = Mt().alg.postorder, r = it().simplify;
  _a = s, s.initLowLimValues = u, s.initCutValues = a, s.calcCutValue = c, s.leaveEdge = p, s.enterEdge = h, s.exchangeEdges = y;
  function s(S) {
    S = r(S), n(S);
    var $ = e(S);
    u($), a($, S);
    for (var g, C; g = p($); )
      C = h($, S, g), y($, S, g, C);
  }
  function a(S, $) {
    var g = o(S, S.nodes());
    g = g.slice(0, g.length - 1), g.forEach((C) => l(S, $, C));
  }
  function l(S, $, g) {
    var C = S.node(g), _ = C.parent;
    S.edge(g, _).cutvalue = c(S, $, g);
  }
  function c(S, $, g) {
    var C = S.node(g), _ = C.parent, L = !0, M = $.edge(g, _), D = 0;
    return M || (L = !1, M = $.edge(_, g)), D = M.weight, $.nodeEdges(g).forEach((R) => {
      var V = R.v === g, T = V ? R.w : R.v;
      if (T !== _) {
        var Z = V === L, k = $.edge(R).weight;
        if (D += Z ? k : -k, m(S, g, T)) {
          var I = S.edge(g, T).cutvalue;
          D += Z ? -I : I;
        }
      }
    }), D;
  }
  function u(S, $) {
    arguments.length < 2 && ($ = S.nodes()[0]), d(S, {}, 1, $);
  }
  function d(S, $, g, C, _) {
    var L = g, M = S.node(C);
    return $[C] = !0, S.neighbors(C).forEach((D) => {
      Object.hasOwn($, D) || (g = d(S, $, g, D, C));
    }), M.low = L, M.lim = g++, _ ? M.parent = _ : delete M.parent, g;
  }
  function p(S) {
    return S.edges().find(($) => S.edge($).cutvalue < 0);
  }
  function h(S, $, g) {
    var C = g.v, _ = g.w;
    $.hasEdge(C, _) || (C = g.w, _ = g.v);
    var L = S.node(C), M = S.node(_), D = L, R = !1;
    L.lim > M.lim && (D = M, R = !0);
    var V = $.edges().filter((T) => R === x(S, S.node(T.v), D) && R !== x(S, S.node(T.w), D));
    return V.reduce((T, Z) => t($, Z) < t($, T) ? Z : T);
  }
  function y(S, $, g, C) {
    var _ = g.v, L = g.w;
    S.removeEdge(_, L), S.setEdge(C.v, C.w, {}), u(S), a(S, $), b(S, $);
  }
  function b(S, $) {
    var g = S.nodes().find((_) => !$.node(_).parent), C = i(S, g);
    C = C.slice(1), C.forEach((_) => {
      var L = S.node(_).parent, M = $.edge(_, L), D = !1;
      M || (M = $.edge(L, _), D = !0), $.node(_).rank = $.node(L).rank + (D ? M.minlen : -M.minlen);
    });
  }
  function m(S, $, g) {
    return S.hasEdge($, g);
  }
  function x(S, $, g) {
    return g.low <= $.lim && $.lim <= g.lim;
  }
  return _a;
}
var $a, Bd;
function iM() {
  if (Bd) return $a;
  Bd = 1;
  var e = Dr(), t = e.longestPath, n = gv(), i = oM();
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
var Ea, Vd;
function rM() {
  if (Vd) return Ea;
  Vd = 1, Ea = e;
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
  return Ea;
}
var xa, Fd;
function sM() {
  if (Fd) return xa;
  Fd = 1;
  let e = it();
  xa = {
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
    let y = e.addBorderNode(s, "_bt"), b = e.addBorderNode(s, "_bb"), m = s.node(p);
    s.setParent(y, p), m.borderTop = y, s.setParent(b, p), m.borderBottom = b, h.forEach((x) => {
      n(s, a, l, c, u, d, x);
      let S = s.node(x), $ = S.borderTop ? S.borderTop : x, g = S.borderBottom ? S.borderBottom : x, C = S.borderTop ? c : 2 * c, _ = $ !== g ? 1 : u - d[p] + 1;
      s.setEdge(y, $, {
        weight: C,
        minlen: _,
        nestingEdge: !0
      }), s.setEdge(g, b, {
        weight: C,
        minlen: _,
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
  return xa;
}
var Sa, zd;
function aM() {
  if (zd) return Sa;
  zd = 1;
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
var Ca, Hd;
function lM() {
  if (Hd) return Ca;
  Hd = 1, Ca = {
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
var Na, Ud;
function uM() {
  if (Ud) return Na;
  Ud = 1;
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
var Ia, qd;
function cM() {
  if (qd) return Ia;
  qd = 1;
  let e = it().zipObject;
  Ia = t;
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
  return Ia;
}
var Ma, Wd;
function dM() {
  if (Wd) return Ma;
  Wd = 1, Ma = e;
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
var Ta, jd;
function fM() {
  if (jd) return Ta;
  jd = 1;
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
var Oa, Gd;
function pM() {
  if (Gd) return Oa;
  Gd = 1;
  let e = it();
  Oa = t;
  function t(o, r) {
    let s = e.partition(o, (y) => Object.hasOwn(y, "barycenter")), a = s.lhs, l = s.rhs.sort((y, b) => b.i - y.i), c = [], u = 0, d = 0, p = 0;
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
  return Oa;
}
var Aa, Yd;
function hM() {
  if (Yd) return Aa;
  Yd = 1;
  let e = dM(), t = fM(), n = pM();
  Aa = i;
  function i(s, a, l, c) {
    let u = s.children(a), d = s.node(a), p = d ? d.borderLeft : void 0, h = d ? d.borderRight : void 0, y = {};
    p && (u = u.filter((S) => S !== p && S !== h));
    let b = e(s, u);
    b.forEach((S) => {
      if (s.children(S.v).length) {
        let $ = i(s, S.v, l, c);
        y[S.v] = $, Object.hasOwn($, "barycenter") && r(S, $);
      }
    });
    let m = t(b, l);
    o(m, y);
    let x = n(m, c);
    if (p && (x.vs = [p, x.vs, h].flat(!0), s.predecessors(p).length)) {
      let S = s.node(s.predecessors(p)[0]), $ = s.node(s.predecessors(h)[0]);
      Object.hasOwn(x, "barycenter") || (x.barycenter = 0, x.weight = 0), x.barycenter = (x.barycenter * x.weight + S.order + $.order) / (x.weight + 2), x.weight += 2;
    }
    return x;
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
var Ra, Xd;
function vM() {
  if (Xd) return Ra;
  Xd = 1;
  let e = Mt().Graph, t = it();
  Ra = n;
  function n(o, r, s, a) {
    a || (a = o.nodes());
    let l = i(o), c = new e({ compound: !0 }).setGraph({ root: l }).setDefaultNodeLabel((u) => o.node(u));
    return a.forEach((u) => {
      let d = o.node(u), p = o.parent(u);
      (d.rank === r || d.minRank <= r && r <= d.maxRank) && (c.setNode(u), c.setParent(u, p || l), o[s](u).forEach((h) => {
        let y = h.v === u ? h.w : h.v, b = c.edge(y, u), m = b !== void 0 ? b.weight : 0;
        c.setEdge(y, u, { weight: o.edge(h).weight + m });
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
var Da, Kd;
function gM() {
  if (Kd) return Da;
  Kd = 1, Da = e;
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
var Pa, Zd;
function mM() {
  if (Zd) return Pa;
  Zd = 1;
  let e = uM(), t = cM(), n = hM(), i = vM(), o = gM(), r = Mt().Graph, s = it();
  Pa = a;
  function a(d, p) {
    if (p && typeof p.customOrder == "function") {
      p.customOrder(d, a);
      return;
    }
    let h = s.maxRank(d), y = l(d, s.range(1, h + 1), "inEdges"), b = l(d, s.range(h - 1, -1, -1), "outEdges"), m = e(d);
    if (u(d, m), p && p.disableOptimalOrderHeuristic)
      return;
    let x = Number.POSITIVE_INFINITY, S;
    for (let $ = 0, g = 0; g < 4; ++$, ++g) {
      c($ % 2 ? y : b, $ % 4 >= 2), m = s.buildLayerMatrix(d);
      let C = t(d, m);
      C < x && (g = 0, S = Object.assign({}, m), x = C);
    }
    u(d, S);
  }
  function l(d, p, h) {
    const y = /* @__PURE__ */ new Map(), b = (m, x) => {
      y.has(m) || y.set(m, []), y.get(m).push(x);
    };
    for (const m of d.nodes()) {
      const x = d.node(m);
      if (typeof x.rank == "number" && b(x.rank, m), typeof x.minRank == "number" && typeof x.maxRank == "number")
        for (let S = x.minRank; S <= x.maxRank; S++)
          S !== x.rank && b(S, m);
    }
    return p.map(function(m) {
      return i(d, m, h, y.get(m) || []);
    });
  }
  function c(d, p) {
    let h = new r();
    d.forEach(function(y) {
      let b = y.graph().root, m = n(y, b, h, p);
      m.vs.forEach((x, S) => y.node(x).order = S), o(y, h, m.vs);
    });
  }
  function u(d, p) {
    Object.values(p).forEach((h) => h.forEach((y, b) => d.node(y).order = b));
  }
  return Pa;
}
var La, Jd;
function yM() {
  if (Jd) return La;
  Jd = 1;
  let e = Mt().Graph, t = it();
  La = {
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
  function n(m, x) {
    let S = {};
    function $(g, C) {
      let _ = 0, L = 0, M = g.length, D = C[C.length - 1];
      return C.forEach((R, V) => {
        let T = o(m, R), Z = T ? m.node(T).order : M;
        (T || R === D) && (C.slice(L, V + 1).forEach((k) => {
          m.predecessors(k).forEach((I) => {
            let E = m.node(I), A = E.order;
            (A < _ || Z < A) && !(E.dummy && m.node(k).dummy) && r(S, I, k);
          });
        }), L = V + 1, _ = Z);
      }), C;
    }
    return x.length && x.reduce($), S;
  }
  function i(m, x) {
    let S = {};
    function $(C, _, L, M, D) {
      let R;
      t.range(_, L).forEach((V) => {
        R = C[V], m.node(R).dummy && m.predecessors(R).forEach((T) => {
          let Z = m.node(T);
          Z.dummy && (Z.order < M || Z.order > D) && r(S, T, R);
        });
      });
    }
    function g(C, _) {
      let L = -1, M, D = 0;
      return _.forEach((R, V) => {
        if (m.node(R).dummy === "border") {
          let T = m.predecessors(R);
          T.length && (M = m.node(T[0]).order, $(_, D, V, L, M), D = V, L = M);
        }
        $(_, D, _.length, M, C.length);
      }), _;
    }
    return x.length && x.reduce(g), S;
  }
  function o(m, x) {
    if (m.node(x).dummy)
      return m.predecessors(x).find((S) => m.node(S).dummy);
  }
  function r(m, x, S) {
    if (x > S) {
      let g = x;
      x = S, S = g;
    }
    let $ = m[x];
    $ || (m[x] = $ = {}), $[S] = !0;
  }
  function s(m, x, S) {
    if (x > S) {
      let $ = x;
      x = S, S = $;
    }
    return !!m[x] && Object.hasOwn(m[x], S);
  }
  function a(m, x, S, $) {
    let g = {}, C = {}, _ = {};
    return x.forEach((L) => {
      L.forEach((M, D) => {
        g[M] = M, C[M] = M, _[M] = D;
      });
    }), x.forEach((L) => {
      let M = -1;
      L.forEach((D) => {
        let R = $(D);
        if (R.length) {
          R = R.sort((T, Z) => _[T] - _[Z]);
          let V = (R.length - 1) / 2;
          for (let T = Math.floor(V), Z = Math.ceil(V); T <= Z; ++T) {
            let k = R[T];
            C[D] === D && M < _[k] && !s(S, D, k) && (C[k] = D, C[D] = g[D] = g[k], M = _[k]);
          }
        }
      });
    }), { root: g, align: C };
  }
  function l(m, x, S, $, g) {
    let C = {}, _ = c(m, x, S, g), L = g ? "borderLeft" : "borderRight";
    function M(V, T) {
      let Z = _.nodes(), k = Z.pop(), I = {};
      for (; k; )
        I[k] ? V(k) : (I[k] = !0, Z.push(k), Z = Z.concat(T(k))), k = Z.pop();
    }
    function D(V) {
      C[V] = _.inEdges(V).reduce((T, Z) => Math.max(T, C[Z.v] + _.edge(Z)), 0);
    }
    function R(V) {
      let T = _.outEdges(V).reduce((k, I) => Math.min(k, C[I.w] - _.edge(I)), Number.POSITIVE_INFINITY), Z = m.node(V);
      T !== Number.POSITIVE_INFINITY && Z.borderType !== L && (C[V] = Math.max(C[V], T));
    }
    return M(D, _.predecessors.bind(_)), M(R, _.successors.bind(_)), Object.keys($).forEach((V) => C[V] = C[S[V]]), C;
  }
  function c(m, x, S, $) {
    let g = new e(), C = m.graph(), _ = y(C.nodesep, C.edgesep, $);
    return x.forEach((L) => {
      let M;
      L.forEach((D) => {
        let R = S[D];
        if (g.setNode(R), M) {
          var V = S[M], T = g.edge(V, R);
          g.setEdge(V, R, Math.max(_(m, D, M), T || 0));
        }
        M = D;
      });
    }), g;
  }
  function u(m, x) {
    return Object.values(x).reduce((S, $) => {
      let g = Number.NEGATIVE_INFINITY, C = Number.POSITIVE_INFINITY;
      Object.entries($).forEach(([L, M]) => {
        let D = b(m, L) / 2;
        g = Math.max(M + D, g), C = Math.min(M - D, C);
      });
      const _ = g - C;
      return _ < S[0] && (S = [_, $]), S;
    }, [Number.POSITIVE_INFINITY, null])[1];
  }
  function d(m, x) {
    let S = Object.values(x), $ = t.applyWithChunking(Math.min, S), g = t.applyWithChunking(Math.max, S);
    ["u", "d"].forEach((C) => {
      ["l", "r"].forEach((_) => {
        let L = C + _, M = m[L];
        if (M === x) return;
        let D = Object.values(M), R = $ - t.applyWithChunking(Math.min, D);
        _ !== "l" && (R = g - t.applyWithChunking(Math.max, D)), R && (m[L] = t.mapValues(M, (V) => V + R));
      });
    });
  }
  function p(m, x) {
    return t.mapValues(m.ul, (S, $) => {
      if (x)
        return m[x.toLowerCase()][$];
      {
        let g = Object.values(m).map((C) => C[$]).sort((C, _) => C - _);
        return (g[1] + g[2]) / 2;
      }
    });
  }
  function h(m) {
    let x = t.buildLayerMatrix(m), S = Object.assign(
      n(m, x),
      i(m, x)
    ), $ = {}, g;
    ["u", "d"].forEach((_) => {
      g = _ === "u" ? x : Object.values(x).reverse(), ["l", "r"].forEach((L) => {
        L === "r" && (g = g.map((V) => Object.values(V).reverse()));
        let M = (_ === "u" ? m.predecessors : m.successors).bind(m), D = a(m, g, S, M), R = l(
          m,
          g,
          D.root,
          D.align,
          L === "r"
        );
        L === "r" && (R = t.mapValues(R, (V) => -V)), $[_ + L] = R;
      });
    });
    let C = u(m, $);
    return d($, C), p($, m.graph().align);
  }
  function y(m, x, S) {
    return ($, g, C) => {
      let _ = $.node(g), L = $.node(C), M = 0, D;
      if (M += _.width / 2, Object.hasOwn(_, "labelpos"))
        switch (_.labelpos.toLowerCase()) {
          case "l":
            D = -_.width / 2;
            break;
          case "r":
            D = _.width / 2;
            break;
        }
      if (D && (M += S ? D : -D), D = 0, M += (_.dummy ? x : m) / 2, M += (L.dummy ? x : m) / 2, M += L.width / 2, Object.hasOwn(L, "labelpos"))
        switch (L.labelpos.toLowerCase()) {
          case "l":
            D = L.width / 2;
            break;
          case "r":
            D = -L.width / 2;
            break;
        }
      return D && (M += S ? D : -D), D = 0, M;
    };
  }
  function b(m, x) {
    return m.node(x).width;
  }
  return La;
}
var Ba, Qd;
function wM() {
  if (Qd) return Ba;
  Qd = 1;
  let e = it(), t = yM().positionX;
  Ba = n;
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
  return Ba;
}
var Va, ef;
function bM() {
  if (ef) return Va;
  ef = 1;
  let e = tM(), t = nM(), n = iM(), i = it().normalizeRanks, o = rM(), r = it().removeEmptyRanks, s = sM(), a = aM(), l = lM(), c = mM(), u = wM(), d = it(), p = Mt().Graph;
  Va = h;
  function h(ee, oe) {
    let ne = oe && oe.debugTiming ? d.time : d.notime;
    ne("layout", () => {
      let Q = ne("  buildLayoutGraph", () => M(ee));
      ne("  runLayout", () => y(Q, ne, oe)), ne("  updateInputGraph", () => b(ee, Q));
    });
  }
  function y(ee, oe, ne) {
    oe("    makeSpaceForEdgeLabels", () => D(ee)), oe("    removeSelfEdges", () => P(ee)), oe("    acyclic", () => e.run(ee)), oe("    nestingGraph.run", () => s.run(ee)), oe("    rank", () => n(d.asNonCompoundGraph(ee))), oe("    injectEdgeLabelProxies", () => R(ee)), oe("    removeEmptyRanks", () => r(ee)), oe("    nestingGraph.cleanup", () => s.cleanup(ee)), oe("    normalizeRanks", () => i(ee)), oe("    assignRankMinMax", () => V(ee)), oe("    removeEdgeLabelProxies", () => T(ee)), oe("    normalize.run", () => t.run(ee)), oe("    parentDummyChains", () => o(ee)), oe("    addBorderSegments", () => a(ee)), oe("    order", () => c(ee, ne)), oe("    insertSelfEdges", () => q(ee)), oe("    adjustCoordinateSystem", () => l.adjust(ee)), oe("    position", () => u(ee)), oe("    positionSelfEdges", () => J(ee)), oe("    removeBorderNodes", () => A(ee)), oe("    normalize.undo", () => t.undo(ee)), oe("    fixupEdgeLabelCoords", () => I(ee)), oe("    undoCoordinateSystem", () => l.undo(ee)), oe("    translateGraph", () => Z(ee)), oe("    assignNodeIntersects", () => k(ee)), oe("    reversePoints", () => E(ee)), oe("    acyclic.undo", () => e.undo(ee));
  }
  function b(ee, oe) {
    ee.nodes().forEach((ne) => {
      let Q = ee.node(ne), K = oe.node(ne);
      Q && (Q.x = K.x, Q.y = K.y, Q.rank = K.rank, oe.children(ne).length && (Q.width = K.width, Q.height = K.height));
    }), ee.edges().forEach((ne) => {
      let Q = ee.edge(ne), K = oe.edge(ne);
      Q.points = K.points, Object.hasOwn(K, "x") && (Q.x = K.x, Q.y = K.y);
    }), ee.graph().width = oe.graph().width, ee.graph().height = oe.graph().height;
  }
  let m = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"], x = { ranksep: 50, edgesep: 20, nodesep: 50, rankdir: "tb" }, S = ["acyclicer", "ranker", "rankdir", "align"], $ = ["width", "height", "rank"], g = { width: 0, height: 0 }, C = ["minlen", "weight", "width", "height", "labeloffset"], _ = {
    minlen: 1,
    weight: 1,
    width: 0,
    height: 0,
    labeloffset: 10,
    labelpos: "r"
  }, L = ["labelpos"];
  function M(ee) {
    let oe = new p({ multigraph: !0, compound: !0 }), ne = de(ee.graph());
    return oe.setGraph(Object.assign(
      {},
      x,
      le(ne, m),
      d.pick(ne, S)
    )), ee.nodes().forEach((Q) => {
      let K = de(ee.node(Q));
      const F = le(K, $);
      Object.keys(g).forEach((se) => {
        F[se] === void 0 && (F[se] = g[se]);
      }), oe.setNode(Q, F), oe.setParent(Q, ee.parent(Q));
    }), ee.edges().forEach((Q) => {
      let K = de(ee.edge(Q));
      oe.setEdge(Q, Object.assign(
        {},
        _,
        le(K, C),
        d.pick(K, L)
      ));
    }), oe;
  }
  function D(ee) {
    let oe = ee.graph();
    oe.ranksep /= 2, ee.edges().forEach((ne) => {
      let Q = ee.edge(ne);
      Q.minlen *= 2, Q.labelpos.toLowerCase() !== "c" && (oe.rankdir === "TB" || oe.rankdir === "BT" ? Q.width += Q.labeloffset : Q.height += Q.labeloffset);
    });
  }
  function R(ee) {
    ee.edges().forEach((oe) => {
      let ne = ee.edge(oe);
      if (ne.width && ne.height) {
        let Q = ee.node(oe.v), F = { rank: (ee.node(oe.w).rank - Q.rank) / 2 + Q.rank, e: oe };
        d.addDummyNode(ee, "edge-proxy", F, "_ep");
      }
    });
  }
  function V(ee) {
    let oe = 0;
    ee.nodes().forEach((ne) => {
      let Q = ee.node(ne);
      Q.borderTop && (Q.minRank = ee.node(Q.borderTop).rank, Q.maxRank = ee.node(Q.borderBottom).rank, oe = Math.max(oe, Q.maxRank));
    }), ee.graph().maxRank = oe;
  }
  function T(ee) {
    ee.nodes().forEach((oe) => {
      let ne = ee.node(oe);
      ne.dummy === "edge-proxy" && (ee.edge(ne.e).labelRank = ne.rank, ee.removeNode(oe));
    });
  }
  function Z(ee) {
    let oe = Number.POSITIVE_INFINITY, ne = 0, Q = Number.POSITIVE_INFINITY, K = 0, F = ee.graph(), se = F.marginx || 0, ye = F.marginy || 0;
    function Te(be) {
      let xe = be.x, U = be.y, H = be.width, O = be.height;
      oe = Math.min(oe, xe - H / 2), ne = Math.max(ne, xe + H / 2), Q = Math.min(Q, U - O / 2), K = Math.max(K, U + O / 2);
    }
    ee.nodes().forEach((be) => Te(ee.node(be))), ee.edges().forEach((be) => {
      let xe = ee.edge(be);
      Object.hasOwn(xe, "x") && Te(xe);
    }), oe -= se, Q -= ye, ee.nodes().forEach((be) => {
      let xe = ee.node(be);
      xe.x -= oe, xe.y -= Q;
    }), ee.edges().forEach((be) => {
      let xe = ee.edge(be);
      xe.points.forEach((U) => {
        U.x -= oe, U.y -= Q;
      }), Object.hasOwn(xe, "x") && (xe.x -= oe), Object.hasOwn(xe, "y") && (xe.y -= Q);
    }), F.width = ne - oe + se, F.height = K - Q + ye;
  }
  function k(ee) {
    ee.edges().forEach((oe) => {
      let ne = ee.edge(oe), Q = ee.node(oe.v), K = ee.node(oe.w), F, se;
      ne.points ? (F = ne.points[0], se = ne.points[ne.points.length - 1]) : (ne.points = [], F = K, se = Q), ne.points.unshift(d.intersectRect(Q, F)), ne.points.push(d.intersectRect(K, se));
    });
  }
  function I(ee) {
    ee.edges().forEach((oe) => {
      let ne = ee.edge(oe);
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
  function E(ee) {
    ee.edges().forEach((oe) => {
      let ne = ee.edge(oe);
      ne.reversed && ne.points.reverse();
    });
  }
  function A(ee) {
    ee.nodes().forEach((oe) => {
      if (ee.children(oe).length) {
        let ne = ee.node(oe), Q = ee.node(ne.borderTop), K = ee.node(ne.borderBottom), F = ee.node(ne.borderLeft[ne.borderLeft.length - 1]), se = ee.node(ne.borderRight[ne.borderRight.length - 1]);
        ne.width = Math.abs(se.x - F.x), ne.height = Math.abs(K.y - Q.y), ne.x = F.x + ne.width / 2, ne.y = Q.y + ne.height / 2;
      }
    }), ee.nodes().forEach((oe) => {
      ee.node(oe).dummy === "border" && ee.removeNode(oe);
    });
  }
  function P(ee) {
    ee.edges().forEach((oe) => {
      if (oe.v === oe.w) {
        var ne = ee.node(oe.v);
        ne.selfEdges || (ne.selfEdges = []), ne.selfEdges.push({ e: oe, label: ee.edge(oe) }), ee.removeEdge(oe);
      }
    });
  }
  function q(ee) {
    var oe = d.buildLayerMatrix(ee);
    oe.forEach((ne) => {
      var Q = 0;
      ne.forEach((K, F) => {
        var se = ee.node(K);
        se.order = F + Q, (se.selfEdges || []).forEach((ye) => {
          d.addDummyNode(ee, "selfedge", {
            width: ye.label.width,
            height: ye.label.height,
            rank: se.rank,
            order: F + ++Q,
            e: ye.e,
            label: ye.label
          }, "_se");
        }), delete se.selfEdges;
      });
    });
  }
  function J(ee) {
    ee.nodes().forEach((oe) => {
      var ne = ee.node(oe);
      if (ne.dummy === "selfedge") {
        var Q = ee.node(ne.e.v), K = Q.x + Q.width / 2, F = Q.y, se = ne.x - K, ye = Q.height / 2;
        ee.setEdge(ne.e, ne.label), ee.removeNode(oe), ne.label.points = [
          { x: K + 2 * se / 3, y: F - ye },
          { x: K + 5 * se / 6, y: F - ye },
          { x: K + se, y: F },
          { x: K + 5 * se / 6, y: F + ye },
          { x: K + 2 * se / 3, y: F + ye }
        ], ne.label.x = ne.x, ne.label.y = ne.y;
      }
    });
  }
  function le(ee, oe) {
    return d.mapValues(d.pick(ee, oe), Number);
  }
  function de(ee) {
    var oe = {};
    return ee && Object.entries(ee).forEach(([ne, Q]) => {
      typeof ne == "string" && (ne = ne.toLowerCase()), oe[ne] = Q;
    }), oe;
  }
  return Va;
}
var Fa, tf;
function kM() {
  if (tf) return Fa;
  tf = 1;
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
var za, nf;
function _M() {
  return nf || (nf = 1, za = "1.1.8"), za;
}
var Ha, of;
function $M() {
  return of || (of = 1, Ha = {
    graphlib: Mt(),
    layout: bM(),
    debug: kM(),
    util: {
      time: it().time,
      notime: it().notime
    },
    version: _M()
  }), Ha;
}
var EM = $M();
const rf = /* @__PURE__ */ FI(EM), Ui = 26, sf = 26, xM = 120;
function mv(e) {
  const t = [{ id: "result", label: "Finished" }];
  return (e.child_interface?.error_schema != null || e.error_schema != null) && t.push({ id: "failed", label: "Failed" }), t;
}
function as(e) {
  if (!Jf(e.kind)) return !1;
  const n = (e.config || {}).flow_ref;
  if (!n || typeof n != "object" || Array.isArray(n)) return !1;
  const i = n;
  return i.kind === "flow" && typeof i.id == "string" && i.id.length > 0 && typeof i.version == "number" && Number.isInteger(i.version) && i.version > 0;
}
function zt(e) {
  return as(e) ? mv(e).filter((t) => t.id !== Ut.id) : jr(e.kind, e.ref).filter((t) => t.id !== Ut.id);
}
function SM(e) {
  return (as(e) ? void 0 : Ho(e.kind, e.ref).continuation) || zt(e)[0]?.id || void 0;
}
function bu(e) {
  return as(e) ? mv(e).some((t) => t.id === Ut.id) : jr(e.kind, e.ref).some((t) => t.id === Ut.id);
}
function Gt(e) {
  const t = zt(e);
  return Sh(t, bu(e));
}
function yv(e) {
  return !!e && Number.isFinite(e.x) && Number.isFinite(e.y);
}
function kl(e, t, n, i) {
  const o = e.positions[t];
  return yv(o) ? o : i[t] ? i[t] : { x: 60 + n % 4 * 280, y: 60 + Math.floor(n / 4) * 170 };
}
function on(e, t = "TB") {
  const i = Object.keys(e.nodes).some((r) => !yv(e.positions[r])) ? bv(e, t) : {}, o = {};
  return Object.values(e.nodes).forEach((r, s) => {
    o[r.id] = kl(e, r.id, s, i);
  }), o;
}
function CM(e) {
  const t = {};
  for (const n of Object.values(e.edges)) (t[n.source_id] ||= []).push(n);
  return t;
}
function NM(e, t, n) {
  let i = 1 / 0, o = 1 / 0, r = -1 / 0, s = -1 / 0;
  for (const a of t) {
    const l = n[a];
    if (!l) continue;
    i = Math.min(i, l.x), o = Math.min(o, l.y);
    const c = Gt(e.nodes[a]);
    r = Math.max(r, l.x + c.width), s = Math.max(s, l.y + c.height);
  }
  return Number.isFinite(i) || (i = 0, o = 0, r = oi, s = mi), {
    x: i - Ui,
    y: o - Ui - sf,
    width: r - i + Ui * 2,
    height: s - o + Ui * 2 + sf
  };
}
function ls(e, t, n) {
  const i = n || CM(e), o = {}, r = [], s = Object.values(e.nodes).filter((a) => zo(a.kind) || a.kind === "cycle").map((a) => a.id).sort();
  for (const a of s) {
    const l = [], c = /* @__PURE__ */ new Set(), u = (i[a] || []).filter((d) => d.source_port === "body").map((d) => d.target_id);
    for (; u.length; ) {
      const d = u.pop();
      if (!(d === a || c.has(d) || !e.nodes[d]) && (c.add(d), !o[d])) {
        o[d] = a, l.push(d);
        for (const p of i[d] || []) u.push(p.target_id);
      }
    }
    l.length && r.push({ id: a, kind: e.nodes[a].kind, members: l, box: NM(e, l, t) });
  }
  return { containers: r, parentOf: o };
}
function IM(e, t, n, i, o, r = xM) {
  let s = 1 / 0, a = 1 / 0, l = -1 / 0, c = -1 / 0;
  const u = i[t], d = (h, y, b) => {
    const m = Gt(e.nodes[h]);
    s = Math.min(s, y), a = Math.min(a, b), l = Math.max(l, y + m.width), c = Math.max(c, b + m.height);
  };
  u && d(t, u.x, u.y);
  for (const h of n) {
    if (h === o) continue;
    const y = i[h];
    y && d(h, y.x, y.y);
  }
  Number.isFinite(s) || (s = 0, a = 0, l = oi, c = mi);
  const p = o && e.nodes[o] ? Gt(e.nodes[o]) : null;
  return {
    x: s - r,
    y: a - r,
    width: Math.max(l - s + r * 2, p?.width || 0),
    height: Math.max(c - a + r * 2, p?.height || 0)
  };
}
function MM(e, t, n, i = { width: oi, height: mi }) {
  const o = Math.max(n.x, n.x + n.width - i.width), r = Math.max(n.y, n.y + n.height - i.height);
  return {
    x: Math.min(Math.max(e, n.x), o),
    y: Math.min(Math.max(t, n.y), r)
  };
}
function wv(e, t, n, i) {
  const { containers: o } = ls(e, n, i);
  let r = null;
  for (const s of o) {
    const a = s.box;
    t.x < a.x || t.x > a.x + a.width || t.y < a.y || t.y > a.y + a.height || (!r || a.width * a.height < r.box.width * r.box.height) && (r = s);
  }
  return r?.id ?? null;
}
function TM(e, t) {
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
function bv(e, t, n) {
  const i = Object.keys(e.nodes);
  if (!i.length) return {};
  const o = {}, r = TM(e, i).map((h) => {
    const y = new Set(h), b = new rf.graphlib.Graph();
    b.setGraph({ rankdir: t, nodesep: 48, ranksep: 84, marginx: 0, marginy: 0 }), b.setDefaultEdgeLabel(() => ({}));
    for (const _ of h) b.setNode(_, Gt(e.nodes[_]));
    const m = /* @__PURE__ */ new Set();
    for (const _ of Object.values(e.edges)) {
      if (!y.has(_.source_id) || !y.has(_.target_id)) continue;
      const L = `${_.source_id}->${_.target_id}`;
      m.has(L) || (m.add(L), b.setEdge(_.source_id, _.target_id));
    }
    rf.layout(b);
    let x = 1 / 0, S = 1 / 0, $ = -1 / 0, g = -1 / 0;
    const C = {};
    for (const _ of h) {
      const L = b.node(_);
      if (!L) continue;
      const M = L.x - L.width / 2, D = L.y - L.height / 2;
      C[_] = { x: M, y: D }, x = Math.min(x, M), S = Math.min(S, D), $ = Math.max($, M + L.width), g = Math.max(g, D + L.height);
    }
    for (const _ of Object.values(C))
      _.x -= x, _.y -= S;
    return { ids: h, local: C, width: $ - x, height: g - S };
  }), s = Math.max(0.01, n?.minZoom || 1), a = Math.max(Ir, (n?.width || 1200) / s - 80), l = Math.max(mi, (n?.height || 800) / s - 80), c = a <= Ir + 8 ? 6 : Math.max(12, Math.min(48, Math.floor(Math.min(a, l) * 0.04)));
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
const OM = 248, AM = 128, RM = 420, DM = 280;
function PM(e) {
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
function LM(e, t) {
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
function kv(e, t, n = "TB", i, o = !1, r = {}) {
  const s = [], a = Object.values(e.nodes), l = on(e, n), c = {};
  for (const _ of Object.values(e.edges)) (c[_.source_id] ||= []).push(_);
  const u = Object.values(e.notes);
  u.forEach((_, L) => {
    if (_.kind !== "frame") return;
    const M = kl(e, _.id, L, {}), D = M.width || _.width || RM, R = M.height || _.height || DM;
    s.push({
      id: _.id,
      type: "wfFrame",
      ariaLabel: `Frame: ${_.text || "Untitled frame"}`,
      focusable: !0,
      position: { x: M.x, y: M.y },
      data: { text: _.text, kind: "frame", width: D, height: R, color: _.color },
      zIndex: 0,
      style: { width: `${D}px`, height: `${R}px` }
    });
  });
  const { containers: d } = ls(e, l, c);
  for (const _ of d) {
    const L = e.nodes[_.id];
    s.push({
      id: `__box_${_.id}`,
      type: "wfContainer",
      position: { x: _.box.x, y: _.box.y },
      class: "wf-container-node",
      data: {
        kind: _.kind,
        label: tt(L.title, L.ref),
        icon: Ho(_.kind).icon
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
  u.forEach((_, L) => {
    if (_.kind === "frame") return;
    const M = kl(e, _.id, L, {}), D = M.width || _.width || OM, R = M.height || _.height || AM;
    s.push({
      id: _.id,
      type: "wfNote",
      ariaLabel: `Note: ${_.text || "Empty note"}`,
      focusable: !0,
      position: { x: M.x, y: M.y },
      data: { text: _.text, kind: "note", width: D, height: R, color: _.color },
      zIndex: 0,
      style: { width: `${D}px`, height: `${R}px` }
    });
  });
  let p = 0;
  for (const _ of a) {
    if (_.kind === "error") continue;
    const L = l[_.id];
    if (!L) continue;
    const M = Gt(_);
    p = Math.max(p, L.x + M.width);
  }
  const h = {};
  a.forEach((_) => {
    const L = Ho(_.kind, _.ref), M = l[_.id], D = fi(_.kind) ? _.kind : void 0, R = !!D || _.pinned === !0 || !!_.boundary, V = as(_), T = zt(_), Z = bu(_), k = c[_.id] || [], I = k.map((de) => de.source_port || ""), E = Z && k.some((de) => Pt(de.source_port)), A = tt(_.title, _.ref), P = t?.node[_.id] || "idle", q = t?.durationMs?.[_.id], J = q != null ? zl(q) : void 0, le = zC(_, V);
    h[_.id] = BM(T, D, Z, n), s.push({
      id: _.id,
      type: "wfNode",
      ariaLabel: `${L.label} step: ${A}${P === "idle" ? "" : `, status ${P}`}`,
      focusable: !0,
      position: { x: M.x, y: M.y },
      zIndex: 1,
      data: {
        id: _.id,
        kind: _.kind,
        kindLabel: L.label,
        title: A,
        ref: _.ref_label || _.ref || "",
        icon: _.icon || L.icon,
        hueVar: L.hueVar,
        runStatus: P,
        runDurationLabel: J,
        outPorts: T,
        failedPort: Z,
        failedWired: E,
        wiredPorts: I,
        pinned: R,
        pinnedOutput: r.pinnedOutputIds?.has(_.id) === !0,
        boundaryRole: D,
        direction: n,
        awaitingLabel: "Waiting for review",
        awaitingIcon: "tabler:hourglass",
        answerRoute: P === "awaiting" ? t?.answerRoute?.[_.id] : void 0,
        sub: V ? le : void 0,
        summary: le,
        issue: i?.get(_.id)
      }
    });
  });
  const y = new Set(a.map((_) => _.id)), b = Object.values(e.edges).filter(
    (_) => y.has(_.source_id) && y.has(_.target_id)
  ), m = /* @__PURE__ */ new Map();
  for (const _ of b) {
    const L = m.get(_.target_id) || [];
    L.push(_), m.set(_.target_id, L);
  }
  let x = 0;
  const S = /* @__PURE__ */ new Map();
  for (const _ of b) {
    if (n !== "TB") continue;
    const L = l[_.source_id], M = l[_.target_id], D = e.nodes[_.target_id];
    if (!L || !M || !D || D.kind === "error") continue;
    if (Tr(_.source_port, D.kind) === "false" && D.kind === "finish" && M.y - L.y > 150 && Math.abs(L.x - M.x) < 160) {
      const V = x++;
      S.set(_.id, {
        laneX: p + 26 + V * 24,
        landOffset: 18 + V * 8
      });
    }
  }
  const $ = /* @__PURE__ */ new Map();
  for (const [_, L] of m) {
    const M = e.nodes[_];
    if (n !== "TB" || !M || M.kind !== "finish" || L.length < 2) continue;
    const D = [...L].sort((T, Z) => {
      const k = S.has(T.id) ? 1 : 0, I = S.has(Z.id) ? 1 : 0;
      return k !== I ? k - I : (l[T.source_id]?.y || 0) - (l[Z.source_id]?.y || 0);
    }), R = Math.min(34, Math.floor(140 / Math.max(1, D.length - 1))), V = -Math.round((D.length - 1) * R / 2);
    D.forEach((T, Z) => {
      $.set(T.id, V + Z * R);
    });
  }
  const g = p + 28 + x * 24, C = [];
  for (const _ of b) {
    const L = e.nodes[_.source_id], M = e.nodes[_.target_id], D = Bl(e, _), R = Gr(M), V = Vl(M, R), T = !_.transform && BI(D, R) === "needs-mapping", Z = VI(_, R, D), k = tt(L.title, L.ref), I = tt(M.title, M.ref), E = Pt(_.source_port) ? "Failed" : zt(L).find((se) => se.id === (_.source_port || ""))?.label, A = `Connection from ${k}${E ? `, ${E} output` : ""} to ${I}`, P = Tr(_.source_port, M.kind), q = S.get(_.id), J = `${_.source_id}:${_.source_port || ""}`, le = r.focusPortKey || null, de = r.focusNodeId || (le ? le.split(":")[0] : null), ee = !!le && le === J, oe = !!de && (_.source_id === de || _.target_id === de), ne = t?.edge[_.id], K = !!t && ne !== "done" && ne !== "active" || !!le && !ee || !le && !!de && !oe, F = ee || !le && oe;
    C.push(VM(
      _,
      t,
      !o && T,
      o ? [] : Z.unmappedRequired,
      n,
      {
        sources: h[_.source_id]?.sources,
        targets: h[_.target_id]?.targets
      },
      !o && V,
      A,
      {
        tone: P,
        targetKind: M.kind,
        busX: P === "err" ? g : void 0,
        bypassLaneX: q?.laneX,
        bypassLandOffset: q?.landOffset,
        targetOffset: $.get(_.id),
        runPill: LM(_, t),
        dimmed: K,
        highlighted: F
      }
    ));
  }
  return { flowNodes: s, flowEdges: C };
}
function BM(e, t, n = !1, i = "TB") {
  const o = t === "start" ? [] : i === "LR" || t === "error" ? ["in-left"] : ["in-top"], r = e.length > 1 || (e[0]?.id ?? "") !== "", s = t !== "finish" && t !== "error", a = s ? r ? e.map((l) => l.id) : [i === "LR" ? "out-right" : "out-bottom"] : [];
  return s && n && a.push(Ut.id), { sources: a, targets: o };
}
function af(e, t, n) {
  const i = e || n;
  return !t || t.includes(i) ? i : t.includes(n) ? n : t[0] ?? n;
}
function VM(e, t, n = !1, i = [], o = "TB", r, s = !1, a, l = {}) {
  const c = t?.edge[e.id] === "active", u = t?.edge[e.id] === "done", d = l.tone || Tr(e.source_port, l.targetKind), p = ["wf-edge", `wf-edge--tone-${d}`];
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
      type: xr.ArrowClosed,
      width: 14,
      height: 12,
      color: PM(d)
    },
    labelBgPadding: [5, 3],
    labelBgBorderRadius: 4
  };
  return y.sourceHandle = af(
    e.source_port,
    r?.sources,
    o === "LR" ? "out-right" : "out-bottom"
  ), y.targetHandle = af(
    e.target_port,
    r?.targets,
    h
  ), y;
}
function Pr(e) {
  return e.toLowerCase().replace(/[^a-z0-9]+/g, "");
}
function FM(e) {
  const t = e.match === "exact" ? "the names match" : `“${e.sourceName}” is the same field name`, n = e.typed ? "the types are compatible" : "the upstream type isn’t declared, so type wasn’t checked";
  return `${e.title} ← ${e.expr} · ${t} and ${n}.`;
}
function zM(e, t) {
  return Zh(e, t).map((i) => ({ name: i.name, expr: i.expr, type: i.type || "any" }));
}
function lf(e, t) {
  const n = Pr(e.key), i = e.type || "any";
  return t.filter((o) => Pr(o.name) === n && vu(o.type, i));
}
function HM(e, t) {
  const n = Pr(e.key);
  return t.some((o) => Pr(o.name) === n) ? "type" : "none";
}
function UM(e, t) {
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
    why: FM({ title: e.title || e.key, expr: t.expr, sourceName: t.name, match: n, typed: i })
  };
}
function qM(e, t, n = "output") {
  const i = yi(t);
  if (!i.length || !po(t))
    return { status: "skip", fields: [], transform: "", unresolved: [] };
  const o = zM(e, n), r = [], s = [];
  for (const l of i) {
    const c = lf(l, o);
    if (c.length === 1) {
      s.push(UM(l, c[0]));
      continue;
    }
    if (l.required) {
      const u = c.length > 1 ? "multiple" : HM(l, o);
      r.push({
        key: l.key,
        title: l.title || l.key,
        reason: u,
        candidates: (c.length > 1 ? c : lf(l, o)).map((d) => d.expr)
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
function WM(e, t) {
  const n = e.nodes[t];
  return n ? jr(n.kind, n.ref).some((o) => o.id === "failed") : !1;
}
function jM(e, t, n, i = gt) {
  const o = e.edges[t.id];
  if (!o) return null;
  if (n.kind === "mapping")
    return {
      commands: [mr(o.id, { transform: n.transform })],
      select: { kind: "edge", id: o.id },
      refit: !1
    };
  if (n.kind === "failure_route") {
    const r = e.nodes[o.source_id];
    return !n.available || !r || !WM(e, r.id) ? null : {
      commands: [
        // A success-path transform is not valid for the stable {code,message} failure
        // envelope. Clear it and let the normal mapper loudness guide any recovery input.
        mr(o.id, { source_port: "failed", transform: "" })
      ],
      select: { kind: "edge", id: o.id },
      refit: !1
    };
  }
  if (n.kind === "condition") {
    const r = i(), s = i(), a = i(), l = [
      Go(o.id),
      Wo({
        id: r,
        kind: "branch",
        title: "Condition",
        config: { predicate: n.predicate }
      }),
      jo({
        id: s,
        source_id: o.source_id,
        target_id: r,
        source_port: o.source_port
      }),
      jo({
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
function GM(e, t, n) {
  const i = t.source, o = t.target;
  if (!i || !o) return null;
  const r = on(e, n), { parentOf: s } = ls(e, r), a = t.sourceHandle === "body" ? i : s[i];
  if (!a || s[o] === a || wv(e, r[o], r) === a) return null;
  const l = r[i];
  return l ? { x: l.x, y: l.y + 120 } : null;
}
function Lr(e, t, n) {
  const i = e.nodes[t.source], o = e.nodes[t.target], r = Rr(t.sourceHandle) && i?.kind === "start" ? "out" : _n(t.sourceHandle), s = Rr(t.targetHandle) && (o?.kind === "finish" || o?.kind === "error") ? "in" : _n(t.targetHandle), a = {
    source: t.source,
    target: t.target,
    sourceHandle: r,
    targetHandle: s
  };
  if (!cv(a, Object.values(e.edges))) return null;
  const l = gt(), c = [jo({
    id: l,
    source_id: t.source,
    target_id: t.target,
    source_port: r,
    target_port: s
  })], u = GM(e, t, n);
  u && c.push(_t(t.target, u.x, u.y));
  const d = e.nodes[t.source], p = e.nodes[t.target], h = Bl(e, { source_id: t.source, source_port: t.sourceHandle || void 0 });
  let y = Gr(p);
  const b = Sw(h, p);
  b && p && (c.push(vp(p.id, { config: { ...p.config || {}, output_schema: b } })), y = b);
  const m = qM(h, y, "output"), x = d ? jr(d.kind, d.ref) : [], S = !!d && x.some((g) => g.id === "failed");
  let $ = b ? "adopt-finish" : Vl(p, y) ? "contract-unavailable" : "plain";
  return !b && $ !== "contract-unavailable" && m.status === "auto" ? (c.push(mr(l, { transform: m.transform })), $ = "auto") : !b && $ !== "contract-unavailable" && m.status === "ambiguous" && ($ = "ambiguous"), { edgeId: l, cmds: c, action: $, result: m, sourceId: t.source, targetId: t.target, sourceSchema: h, targetSchema: y, sourceFailureAvailable: S };
}
function YM(e, t, n, i, o) {
  const r = e.edges[t];
  if (!r) return null;
  const s = { ...e }, a = [...i, Go(t)];
  Or(s, a);
  const l = s.nodes[n];
  if (!l || fi(l.kind)) return null;
  const c = Lr(s, {
    source: r.source_id,
    sourceHandle: r.source_port ?? null,
    target: n,
    targetHandle: null
  }, o);
  if (!c) return null;
  Or(s, c.cmds);
  const u = Lr(s, {
    source: n,
    sourceHandle: SM(l) ?? null,
    target: r.target_id,
    targetHandle: r.target_port ?? null
  }, o);
  return u ? [...a, ...c.cmds, ...u.cmds] : null;
}
function XM(e, t, n, i) {
  const o = e.edges[t];
  if (!o) return null;
  const r = e.nodes[n.source], s = e.nodes[n.target], a = Rr(n.sourceHandle) && r?.kind === "start" ? "out" : _n(n.sourceHandle), l = Rr(n.targetHandle) && (s?.kind === "finish" || s?.kind === "error") ? "in" : _n(n.targetHandle);
  if (n.source === o.source_id && n.target === o.target_id && (a || void 0) === (o.source_port || void 0) && (l || void 0) === (o.target_port || void 0))
    return null;
  const c = { ...e.edges };
  delete c[t];
  const u = { ...e, edges: c }, d = Lr(u, n, i);
  return d ? {
    ...d,
    cmds: [Go(t), ...d.cmds]
  } : null;
}
function KM(e) {
  const { engine: t, apply: n, select: i, layoutDir: o, viewingRun: r } = e, s = G(null), a = G(""), l = G(null), c = G(null), u = Rl(/* @__PURE__ */ new Map()), d = G(0);
  function p() {
    d.value++;
  }
  function h() {
    return { stroke: s.value === "error" ? "var(--wf-danger)" : s.value === "warn" ? "var(--wf-amber)" : s.value === "ok" ? "var(--p-success-500)" : "var(--wf-line-strong)", strokeWidth: 2, strokeDasharray: "4 3" };
  }
  function y(k) {
    if (!cv(k, Object.values(t.doc.edges)))
      return s.value = "error", a.value = k.source && k.source === k.target ? "A step can’t connect to itself." : "These steps are already connected.", "error";
    const I = t.doc.nodes[k.target || ""], E = Bl(t.doc, { source_id: k.source || "", source_port: k.sourceHandle || void 0 }), A = Gr(I);
    if (Vl(I, A))
      return s.value = "warn", a.value = "Input fields are still loading — connect to keep the route visible.", "warn";
    const P = yu(E, A);
    return P.status === "error" ? (s.value = "warn", a.value = "Needs a mapping — connect, then describe what flows here.", "warn") : (s.value = P.status, a.value = "", P.status);
  }
  function b(k) {
    return "id" in k ? !0 : r.value ? !1 : y(k) !== "error";
  }
  function m() {
    s.value = null, a.value = "", l.value = null;
  }
  function x(k) {
    u.clear(), c.value = null, n(k.cmds), k.action === "auto" ? (u.set(k.edgeId, { id: k.edgeId, sourceId: k.sourceId, targetId: k.targetId, result: k.result }), c.value = null, p()) : k.action === "ambiguous" ? (c.value = {
      id: k.edgeId,
      sourceId: k.sourceId,
      targetId: k.targetId,
      sourceSchema: k.sourceSchema,
      targetSchema: k.targetSchema,
      sourceRoot: "output",
      sourceFailureAvailable: k.sourceFailureAvailable,
      unresolved: k.result.unresolved
    }, p()) : (k.action === "plain" || k.action === "contract-unavailable") && i("edge", k.edgeId);
  }
  function S(k) {
    if (m(), r.value) return;
    const I = Lr(t.doc, k, o.value);
    I && x(I);
  }
  function $(k) {
    if (m(), r.value || !k?.edge?.id || !k?.connection) return;
    const I = XM(t.doc, String(k.edge.id), k.connection, o.value);
    I && x(I);
  }
  function g() {
    c.value = null, p();
  }
  function C() {
    const k = !!c.value || u.size > 0;
    c.value = null, u.clear(), k && p();
  }
  function _(k) {
    const I = c.value;
    if (!I) return;
    const E = jM(t.doc, I, k);
    E && (E.commands.length && n(E.commands, E.refit), E.select && i(E.select.kind, E.select.id), c.value = null, p());
  }
  function L() {
    const k = c.value;
    k && (i("edge", k.id), c.value = null, p());
  }
  function M(k) {
    u.delete(k) && p();
  }
  function D(k) {
    i("edge", k), u.delete(k) && p();
  }
  function R(k) {
    for (const I of [...u.keys()])
      k.has(I) || u.delete(I);
    c.value && !k.has(c.value.id) && (c.value = null);
  }
  function V(k) {
    for (const I of k) {
      const E = String(I.id), A = c.value?.id === E ? "wf-edge--pending" : u.has(E) ? "wf-edge--auto" : "";
      if (!A) continue;
      const P = typeof I.class == "string" ? I.class : "";
      I.class = P ? `${P} ${A}` : A;
    }
  }
  function T() {
    m();
  }
  function Z(k) {
    s.value && (l.value = { x: k.clientX, y: k.clientY });
  }
  return je(() => window.addEventListener("pointerup", m)), rt(() => window.removeEventListener("pointerup", m)), {
    connectStatus: s,
    connectMessage: a,
    connectXY: l,
    connectLineStyle: h,
    isValidConnection: b,
    resetConnectHint: m,
    onConnect: S,
    onEdgeUpdate: $,
    onConnectEnd: T,
    onCanvasMouseMove: Z,
    // intent-edge
    pendingEdge: c,
    autoMapped: u,
    intentRev: d,
    dismissPending: g,
    clearIntentOverlays: C,
    acceptPending: _,
    openPendingMapper: L,
    dismissAutoMapped: M,
    openAutoMapped: D,
    pruneIntent: R,
    decorateEdges: V
  };
}
const ku = 28, _v = 8;
function ZM(e, t = ku, n = _v) {
  const i = (e % n + n) % n;
  return { dx: i * t, dy: i * t };
}
const $v = 64;
function JM(e, t, n = $v) {
  return Math.abs(e.x - t.x) < n && Math.abs(e.y - t.y) < n;
}
function QM(e, t, n = ku, i = $v, o = 40) {
  let r = { x: e.x, y: e.y }, s = 0;
  for (; s < o && t.some((a) => JM(r, a, i)); )
    r = { x: r.x + n, y: r.y + n }, s++;
  return r;
}
function eT(e, t, n = 20) {
  return e.x < t.x + t.width + n && e.x + e.width + n > t.x && e.y < t.y + t.height + n && e.y + e.height + n > t.y;
}
function tT(e, t, n, i = ku, o = 20, r = 24) {
  const s = (a) => !n.some((l) => eT({ ...a, ...t }, l, o));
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
function nT(e) {
  return (e instanceof Element ? e.closest(".vue-flow__edge") : null)?.getAttribute("data-id") || null;
}
function oT(e) {
  const { engine: t, layoutDir: n, apply: i, select: o, catalog: r, getViewport: s, screenToFlowCoordinate: a } = e, l = G(null);
  function c() {
    try {
      const g = s(), C = l.value?.getBoundingClientRect(), _ = C ? C.width / 2 : 400, L = C ? C.height / 2 : 260;
      return { x: Math.round((_ - g.x) / g.zoom), y: Math.round((L - g.y) / g.zoom) };
    } catch {
      return { x: 200, y: 160 };
    }
  }
  const u = G(0);
  function d() {
    return Object.values(on(t.doc, n.value));
  }
  function p(g = on(t.doc, n.value)) {
    return Object.entries(g).flatMap(([C, _]) => {
      const L = t.doc.nodes[C];
      if (!L) return [];
      const M = Gt(L);
      return [{ x: _.x, y: _.y, width: M.width, height: M.height }];
    });
  }
  function h() {
    const g = c(), { dx: C, dy: _ } = ZM(u.value);
    return u.value = (u.value + 1) % _v, QM({ x: g.x + C, y: g.y + _ }, d());
  }
  function y(g, C, _ = {}) {
    const L = C ? (u.value = 0, C) : h(), M = gt(), D = [
      Wo({
        id: M,
        kind: g.kind,
        title: g.title,
        ref: g.ref
      }),
      _t(M, L.x, L.y)
    ], V = (_.edge ? YM(t.doc, _.edge, M, D, n.value) : null) ?? (_.bodyParent ? [...D, jo({ id: gt(), source_id: _.bodyParent, target_id: M, source_port: "body" })] : D);
    return i(V), o("node", M), M;
  }
  function b(g) {
    const C = g ? (u.value = 0, g) : h(), _ = gt();
    i([Ja({ id: _, text: "" }), _t(_, C.x, C.y)]), o("note", _);
  }
  function m(g) {
    const C = g ? (u.value = 0, g) : h(), _ = gt();
    i([
      Ja({ id: _, text: "Frame", kind: "frame", color: "slate" }),
      _t(_, C.x, C.y, 420, 280)
    ]), o("note", _);
  }
  rn(qh, (g, C, _, L, M) => {
    t.recordLayoutEcho(g, C, _), i([_t(g, C, _, L, M)]);
  });
  function S(g) {
    g.preventDefault();
    const C = g.dataTransfer?.getData("application/wf-item");
    if (!C) return;
    let _ = { x: 200, y: 160 };
    try {
      _ = a({ x: g.clientX, y: g.clientY });
    } catch {
    }
    if (C === "note:new") {
      b(_);
      return;
    }
    if (C === "frame:new") {
      m(_);
      return;
    }
    const L = r.value.find((T) => T.paletteId === C);
    if (!L) return;
    const M = on(t.doc, n.value), D = wv(t.doc, _, M), R = Gt({ kind: L.kind, title: L.title }), V = D ? _ : tT(_, R, p(M));
    y(L, V, { edge: nT(g.target) ?? void 0, bodyParent: D || void 0 });
  }
  function $(g) {
    g.preventDefault(), g.dataTransfer && (g.dataTransfer.dropEffect = "copy");
  }
  return { canvasEl: l, placeItem: y, placeNote: b, placeFrame: m, onDrop: S, onDragOver: $ };
}
const iT = /* @__PURE__ */ new Set(["INPUT", "TEXTAREA", "SELECT"]);
function Ev(e) {
  const t = e;
  if (!t) return !1;
  if (t.isContentEditable) return !0;
  const n = t.tagName;
  return typeof n == "string" && iT.has(n.toUpperCase());
}
function rT(e) {
  const t = !!(e.ctrlKey || e.metaKey);
  return t && (e.key === "k" || e.key === "K") ? "palette" : Ev(e.target) ? null : t && (e.key === "z" || e.key === "Z") ? e.shiftKey ? "redo" : "undo" : t && (e.key === "y" || e.key === "Y") ? "redo" : t && !e.shiftKey && (e.key === "c" || e.key === "C") ? "copy" : t && !e.shiftKey && (e.key === "v" || e.key === "V") ? "paste" : t && !e.shiftKey && (e.key === "d" || e.key === "D") ? "duplicate" : t && !e.shiftKey && (e.key === "a" || e.key === "A") ? "select-all" : t && e.key === "Enter" ? "run" : e.shiftKey && !t && (e.key === "1" || e.key === "!") ? "fit" : e.shiftKey && !t && (e.key === "2" || e.key === "@") ? "zoom-selection" : e.key === "Delete" || e.key === "Backspace" ? "delete" : e.key === "Escape" ? "escape" : null;
}
function sT(e) {
  const {
    deleteSelection: t,
    runHistory: n,
    paletteOpen: i,
    hasSelection: o,
    clearSelection: r,
    fit: s,
    zoomSelection: a,
    copySelection: l,
    pasteSelection: c,
    duplicateSelection: u,
    selectAll: d,
    runWorkflow: p
  } = e, h = G(null), y = G(!1);
  function b(C) {
    C.preventDefault(), C.stopPropagation();
  }
  function m(C) {
    return C.composedPath().some((_) => {
      const L = _;
      return typeof L.getAttribute == "function" && L.getAttribute("role") === "dialog";
    });
  }
  function x() {
    Ue(() => {
      h.value?.querySelector(".wf-palette-search input")?.focus();
    });
  }
  function S(C) {
    if (m(C)) return;
    if (Ev(C.target)) {
      C.key === "Escape" && (C.target.blur?.(), b(C));
      return;
    }
    if ((C.key === " " || C.code === "Space") && !C.ctrlKey && !C.metaKey && !C.altKey) {
      const L = C.target?.tagName?.toUpperCase();
      if (L !== "BUTTON" && L !== "A") {
        y.value = !0, b(C);
        return;
      }
    }
    const _ = rT({ key: C.key, ctrlKey: C.ctrlKey, metaKey: C.metaKey, shiftKey: C.shiftKey, target: C.target });
    _ === "delete" ? (b(C), t()) : _ === "undo" ? (b(C), n("undo")) : _ === "redo" ? (b(C), n("redo")) : _ === "palette" ? (b(C), i.value = !0, x()) : _ === "copy" ? l && (b(C), l()) : _ === "paste" ? c && (b(C), c()) : _ === "duplicate" ? u && (b(C), u()) : _ === "select-all" ? d && (b(C), d()) : _ === "run" ? p && (b(C), p()) : _ === "fit" ? s && (b(C), s()) : _ === "zoom-selection" ? a && o.value && (b(C), a()) : _ === "escape" && o.value && (b(C), r());
  }
  function $(C) {
    (C.key === " " || C.code === "Space") && (y.value = !1);
  }
  function g() {
    y.value = !1;
  }
  return je(() => {
    window.addEventListener("keyup", $), window.addEventListener("blur", g);
  }), rt(() => {
    window.removeEventListener("keyup", $), window.removeEventListener("blur", g);
  }), { rootEl: h, spacePanning: y, onKeyDown: S, onKeyUp: $, focusPaletteSearch: x };
}
function aT(e) {
  const { engine: t, workflowId: n, rev: i, runState: o, viewingRun: r, viewingNodeHeaders: s, rebuild: a, clearSelection: l, error: c, panelOpen: u, historyOpen: d } = e, p = G(null), h = G(null);
  let y = !1;
  function b() {
    p.value = null, r.value = null, s.value = [], o.value = np(), l(), a();
  }
  async function m() {
    const F = p.value;
    if (!(!F || y)) {
      y = !0;
      try {
        const { run: se, nodes: ye, errorRouted: Te } = await Ji(n, F);
        if (p.value !== F) return;
        h.value = se;
        const be = Lw(se.status);
        o.value = As(t.doc, ye, se.status, Te), a(), !be && se.status !== "completed" && (c.value = se.error || `Run ${se.status}.`);
      } catch (se) {
        c.value = We(se, "Couldn’t refresh this run.");
      } finally {
        y = !1;
      }
    }
  }
  const x = [];
  try {
    const F = fr(`kickside.thread.${n}`, (ye) => {
      Dw(ye, n) && m();
    });
    typeof F == "function" && x.push(F);
    const se = fr("@visibility", (ye) => {
      ye === !0 && m();
    });
    typeof se == "function" && x.push(se);
  } catch {
  }
  const S = G(!1), $ = G([]), g = G(!1), C = G("");
  async function _() {
    g.value = !0, C.value = "";
    try {
      const F = await Ka(n, 20);
      $.value = F, F.length && !h.value && (h.value = F[0]);
    } catch (F) {
      C.value = We(F, "Couldn’t load runs.");
    } finally {
      g.value = !1;
    }
  }
  async function L() {
    if (!h.value)
      try {
        const F = await Ka(n, 1);
        F.length && !h.value && (h.value = F[0]);
      } catch {
      }
  }
  function M() {
    S.value = !S.value, S.value && (R.value = !1, d.value = !1, _());
  }
  async function D(F) {
    S.value = !1, b(), r.value = F, u.value = !0;
    try {
      const { run: se, nodes: ye, errorRouted: Te } = await Ji(n, F.run_id);
      if (r.value?.run_id !== F.run_id) return;
      r.value = se, h.value = se, s.value = ye, o.value = As(t.doc, ye, se.status, Te), a();
    } catch (se) {
      c.value = We(se, "Couldn’t load this run.");
    }
  }
  const R = G(!1), V = G(!1), T = G({}), Z = G(0), k = G(""), I = G(!0), E = W(() => {
    i.value;
    const F = Pw(t.doc);
    return F && t.doc.nodes[F] || null;
  }), A = W(() => {
    const F = E.value;
    return F ? (F.config || {}).input_schema ?? F.input_schema : void 0;
  });
  function P(F) {
    if (!F || typeof F != "object") return !1;
    const se = F.properties;
    return !!se && typeof se == "object" && Object.keys(se).length > 0;
  }
  const q = W(() => P(A.value)), J = W(() => !V.value && I.value);
  function le(F) {
    r.value && b(), S.value = !1, d.value = !1, c.value = "", k.value = "", T.value = F, I.value = !0, Z.value++, R.value = !0;
  }
  function de() {
    if (o.value.active) {
      b();
      return;
    }
    le({});
  }
  function ee() {
    R.value = !1;
  }
  async function oe(F) {
    let se = {};
    try {
      const ye = await Ji(n, F.run_id);
      ye.input && (se = ye.input);
    } catch {
    }
    le(se);
  }
  function ne(F) {
    T.value = F || {};
  }
  function Q(F) {
    I.value = F;
  }
  async function K() {
    const F = {};
    F.input = T.value || {}, k.value = "", V.value = !0;
    try {
      p.value = await qw(n, F), o.value = As(t.doc, [], "running"), R.value = !1, a(), await m();
    } catch (se) {
      k.value = We(se, "Couldn’t start the run.");
    } finally {
      V.value = !1;
    }
  }
  return rt(() => {
    for (const F of x) F();
  }), {
    runId: p,
    latestRun: h,
    runsOpen: S,
    runRows: $,
    runsLoading: g,
    runsError: C,
    simOpen: R,
    simBusy: V,
    simInput: T,
    simInputKey: Z,
    simError: k,
    simInputValid: I,
    startInputSchema: A,
    startHasFields: q,
    canRunSimulate: J,
    stopRun: b,
    loadRuns: _,
    seedLatestRun: L,
    toggleRuns: M,
    viewRun: D,
    openSim: de,
    closeSim: ee,
    rerunSameInput: oe,
    onSimInput: ne,
    onSimValid: Q,
    runSimulate: K
  };
}
function uf(e, t, n = /* @__PURE__ */ new Set()) {
  const i = on(e, t), o = [];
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
function lT(e, t, n, i, o, r = 10) {
  const s = t.x + n.width / 2, a = t.y + n.height / 2;
  let l = null, c = null;
  for (let u = 0; u < o.length; u++) {
    const d = o[u];
    if (d.id !== e && (l === null && Math.abs(s - d.cx) <= r && (l = d.cx * i.zoom + i.x), c === null && Math.abs(a - d.cy) <= r && (c = d.cy * i.zoom + i.y), l !== null && c !== null))
      break;
  }
  return { x: l, y: c };
}
const uT = 48;
function cT(e) {
  return e ? fi(e.kind) || e.pinned === !0 || !!e.boundary : !0;
}
function Vo(e) {
  return e === void 0 ? e : JSON.parse(JSON.stringify(e));
}
function xv(e, t, n, i) {
  const o = [...new Set(n)].filter((p) => !cT(e.nodes[p])), r = [...new Set(i)].filter((p) => !!e.notes[p]);
  if (!o.length && !r.length) return null;
  const s = new Set(o), a = on(e, t), l = {}, c = o.map((p) => {
    const h = e.nodes[p], y = a[p] || e.positions[p] || { x: 120, y: 120 };
    return l[p] = { x: Math.round(y.x), y: Math.round(y.y) }, Vo(h);
  }), u = r.map((p) => {
    const h = e.notes[p], y = e.positions[p];
    return l[p] = {
      x: Math.round(y?.x ?? 120),
      y: Math.round(y?.y ?? 120),
      width: y?.width ?? h.width,
      height: y?.height ?? h.height
    }, Vo(h);
  }), d = Object.values(e.edges).filter((p) => s.has(p.source_id) && s.has(p.target_id)).map((p) => Vo(p));
  return { nodes: c, edges: d, notes: u, positions: l };
}
function Sv(e, t = 1) {
  const n = Math.max(1, t) * uT, i = /* @__PURE__ */ new Map(), o = [], r = [], s = [];
  for (const a of e.nodes) {
    const l = gt();
    i.set(a.id, l), r.push(l);
    const c = {
      id: l,
      kind: a.kind,
      title: a.title,
      ref: a.ref,
      config: a.config ? Vo(a.config) : void 0
    };
    for (const d of Yr)
      a[d] !== void 0 && (c[d] = Vo(a[d]));
    o.push(Wo(c));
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
    !l || !c || o.push(jo({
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
function dT(e, t, n, i) {
  const o = xv(e, t, n, i);
  return o ? Sv(o, 1) : null;
}
function fT(e) {
  const { rootEl: t, panelOpen: n, paletteOpen: i, hasSelection: o, viewingRun: r, reframe: s } = e, a = G(!1), l = G(!1), c = W(() => n.value && (o.value || !!r.value));
  let u = null, d = 0, p = !1;
  function h() {
    const S = ++d;
    Ue(() => requestAnimationFrame(() => requestAnimationFrame(() => {
      S === d && s();
    })));
  }
  function y() {
    const S = !i.value;
    S && a.value && c.value && (n.value = !1), i.value = S;
  }
  function b() {
    a.value && (i.value = !1), n.value = !0;
  }
  function m() {
    n.value = !1;
  }
  async function x() {
    return !a.value || !i.value ? !1 : (p = !0, i.value = !1, await Ue(), await new Promise((S) => requestAnimationFrame(() => requestAnimationFrame(() => S()))), p = !1, !0);
  }
  return Ne([a, c], ([S, $], g) => {
    S && $ && i.value && (i.value = !1), g && g[1] !== $ && h();
  }), Ne(i, (S, $) => {
    S && a.value && c.value && (n.value = !1), S !== $ && !p && h();
  }), je(() => {
    const S = t.value;
    if (!S || typeof ResizeObserver > "u") return;
    let $ = !1;
    const g = (C) => {
      C <= 0 || (a.value = C <= 1180, l.value = C <= 640, $ || ($ = !0, l.value && i.value && (i.value = !1)));
    };
    g(S.getBoundingClientRect().width), u = new ResizeObserver((C) => g(C[0]?.contentRect.width || 0)), u.observe(S);
  }), rt(() => {
    u?.disconnect(), u = null;
  }), { compact: a, narrow: l, inspectorVisible: c, togglePalette: y, openInspector: b, closeInspector: m, prepareCanvasAction: x };
}
const Cv = 0.7;
function Nv(e = 250, t = 0.2, n = 1) {
  const i = Number.isFinite(n) ? Math.max(1, n) : 1;
  return { padding: t, minZoom: Cv / i, maxZoom: 1 / i, duration: e };
}
function pT(e) {
  const t = G(null), n = G(null), i = G(null), o = W(() => (e.revision.value, t.value && e.doc().nodes[t.value] || null)), r = W(() => (e.revision.value, n.value && e.doc().edges[n.value] || null)), s = W(() => (e.revision.value, i.value && e.doc().notes[i.value] || null)), a = W(() => !!(o.value || r.value || s.value));
  function l(_, L) {
    t.value = _ === "node" ? L : null, n.value = _ === "edge" ? L : null, i.value = _ === "note" ? L : null, e.openInspector();
  }
  function c() {
    t.value = null, n.value = null, i.value = null;
  }
  function u(_) {
    if (_.node.type === "wfContainer") return;
    const L = _.node.type === "wfNote" || _.node.type === "wfFrame";
    if (e.readOnly()) {
      L || l("node", _.node.id);
      return;
    }
    l(L ? "note" : "node", _.node.id);
  }
  function d(_) {
    e.readOnly() || l("edge", _.edge.id);
  }
  function p(_) {
    o.value && e.apply([vp(o.value.id, _)]);
  }
  function h(_) {
    r.value && e.apply([mr(r.value.id, _)]);
  }
  function y(_) {
    s.value && e.apply([xb(s.value.id, _)]);
  }
  function b(_) {
    return _ ? _.kind === "start" || _.kind === "finish" || _.kind === "error" || _.pinned === !0 || !!_.boundary : !1;
  }
  function m(_) {
    const L = e.doc().nodes[_];
    if (L) {
      if (b(L)) {
        e.reportError("Start, Finish, and Error steps are locked and can’t be deleted.");
        return;
      }
      e.confirmNodeRemoval(L, () => {
        e.readOnly() || !e.doc().nodes[L.id] || (t.value === L.id && c(), e.apply([lc(L.id)]));
      });
    }
  }
  function x() {
    o.value && m(o.value.id);
  }
  function S() {
    const _ = r.value;
    _ && (c(), e.apply([Go(_.id)]));
  }
  function $(_) {
    e.readOnly() || !e.doc().edges[_] || (n.value === _ && c(), e.apply([Go(_)]));
  }
  function g() {
    const _ = s.value;
    _ && (c(), e.apply([uc(_.id)]));
  }
  function C() {
    if (e.readOnly()) return;
    const _ = e.doc(), L = [...new Set(e.getMultiSelectedIds?.() || [])];
    if (L.length > 1) {
      const M = [], D = L.filter((T) => _.nodes[T] && b(_.nodes[T])).length, R = [];
      for (const T of L) {
        const Z = _.nodes[T];
        if (Z) {
          b(Z) || M.push(Z);
          continue;
        }
        _.notes[T] && R.push(T);
      }
      if (!M.length && !R.length) {
        D > 0 && e.reportError("Start, Finish, and Error steps are locked and can’t be deleted.");
        return;
      }
      const V = () => {
        if (e.readOnly()) return;
        const T = e.doc(), Z = [];
        for (const k of M)
          T.nodes[k.id] && Z.push(lc(k.id));
        for (const k of R)
          T.notes[k] && Z.push(uc(k));
        c(), Z.length && e.apply(Z);
      };
      M.length > 1 && e.confirmBatchNodeRemoval ? e.confirmBatchNodeRemoval(M, V) : M.length >= 1 ? e.confirmNodeRemoval(M[0], V) : V();
      return;
    }
    r.value ? S() : s.value ? g() : o.value && x();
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
    removeNodeById: m,
    removeSelectedNode: x,
    removeSelectedEdge: S,
    removeEdge: $,
    removeSelectedNote: g,
    deleteSelection: C
  };
}
function hT() {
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
function vT(e) {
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
      return Pt(k.source_port) ? Qf : tc(t.doc.nodes[k.source_id]);
  }), p = W(() => {
    n.value;
    const k = o.value;
    return k ? Gr(t.doc.nodes[k.target_id], d.value) : void 0;
  }), h = W(() => {
    n.value;
    const k = o.value, I = k ? t.doc.nodes[k.source_id] : null;
    return I ? tt(I.title, I.ref) : "";
  }), y = W(() => {
    n.value;
    const k = o.value, I = k ? t.doc.nodes[k.target_id] : null;
    return I ? tt(I.title, I.ref) : "";
  }), b = W(() => {
    n.value;
    const k = i.value;
    if (!k) return;
    const I = Object.values(t.doc.edges).filter((E) => E.target_id === k.id);
    if (I.length === 1)
      return tc(t.doc.nodes[I[0].source_id]);
  }), m = W(() => {
    n.value;
    const k = i.value;
    if (!k) return null;
    const I = DC(t.doc, k.id);
    if (!I) return null;
    const E = t.doc.nodes[I];
    return tt(E?.title, E?.ref) || "a Condition";
  }), x = W(() => (n.value, i.value ? r.value.node[i.value.id] : void 0)), S = W(() => {
    n.value;
    const k = r.value.node;
    for (const I of Object.keys(t.doc.nodes))
      if (k[I] === "failed") return t.doc.nodes[I] || null;
    return null;
  }), $ = W(() => {
    const k = S.value;
    return k ? tt(k.title, k.ref) || "A step" : "";
  }), g = W(() => nc(s.value?.error)), C = W(() => g.value.generic ? "" : g.value.message), _ = W(() => nc(a.value));
  function L() {
    const k = S.value;
    k && (u("node", k.id), c.value = !0);
  }
  const M = W(() => (n.value, { nodes: Object.keys(t.doc.nodes).length, edges: Object.keys(t.doc.edges).length }));
  function D(k, I) {
    return `${k} ${I}${k === 1 ? "" : "s"}`;
  }
  const R = W(() => `${D(M.value.nodes, "step")} · ${D(M.value.edges, "connection")}`), V = W(() => (n.value, t.doc.canUndo)), T = W(() => (n.value, t.doc.canRedo)), Z = W(() => (n.value, !l.value && M.value.nodes === 0 && Object.keys(t.doc.notes).length === 0));
  return {
    selectedEdgeUpstream: d,
    selectedEdgeDownstream: p,
    selectedEdgeSourceTitle: h,
    selectedEdgeTargetTitle: y,
    selectedNodeUpstream: b,
    selectedCombineConflict: m,
    selectedRunStatus: x,
    failedNode: S,
    failedNodeTitle: $,
    failedReason: C,
    runErrorView: g,
    errorView: _,
    openFailedDetails: L,
    counts: M,
    countLabel: R,
    canUndo: V,
    canRedo: T,
    isEmpty: Z
  };
}
const gT = "Set a value or make it an input.", cf = {
  node_config_missing: `This step is missing required configuration. ${gT}`,
  branch_predicate_missing: "Set the condition."
};
function mT(e) {
  if (e.code === "branch_predicate_missing") return cf.branch_predicate_missing;
  const t = (e.message || "").trim();
  return t ? t.replace(/^node\s+\S+\s+/i, "").trim() || t : cf[e.code] || "This step isn’t ready to publish yet.";
}
function yT(e) {
  return e.find((t) => !!t.nodeId)?.nodeId || "";
}
function wT(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e) {
    if (!n.nodeId) continue;
    const i = t.get(n.nodeId);
    i ? i.push(n) : t.set(n.nodeId, [n]);
  }
  return t;
}
function bT(e) {
  const { engine: t, workflowId: n, revision: i, error: o, notice: r, historyOpen: s, publishIssues: a, rebuild: l, select: c } = e, u = G(!1), d = G(0), p = G(!1);
  async function h() {
    try {
      const x = await lp(n);
      d.value = x.reduce((S, $) => Math.max(S, $.version), 0);
    } catch {
    }
  }
  async function y() {
    if (!(!d.value || p.value)) {
      p.value = !0, o.value = "";
      try {
        const x = await jl(n);
        Xr(Gl(x.title), x);
      } catch (x) {
        o.value = We(x, "Couldn’t export this Workflow.");
      } finally {
        p.value = !1;
      }
    }
  }
  const b = W(() => (i.value, t.doc.definitionEditSeq));
  async function m() {
    s.value = !1, u.value = !0, o.value = "", r.value = "";
    try {
      const x = await Gw(n);
      a.value.size && (a.value = /* @__PURE__ */ new Map(), l()), x.version && (d.value = Math.max(d.value, x.version)), r.value = x.version ? `Published version ${x.version}. You can now use it in an Automation, another Workflow, or an agent.` : "Published. You can now use it in an Automation, another Workflow, or an agent.", x.version && e.published?.(x.version);
    } catch (x) {
      o.value = We(x, "Couldn’t publish this Workflow.");
      const S = /* @__PURE__ */ new Map();
      if (x instanceof Yw) {
        for (const [g, C] of wT(x.issues)) S.set(g, mT(C[0]));
        const $ = yT(x.issues);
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
    exportBusy: p,
    loadPublishedState: h,
    exportDefinition: y,
    definitionEditSeq: b,
    doPublish: m
  };
}
const kT = "kickside-automation-manager", _T = "Triggers", $T = "Automations that run this Workflow. Add one, or pause and edit the ones already here.", _l = "Publish this Workflow before adding a trigger";
function Iv(e) {
  return Number.isFinite(e) && e > 0;
}
function ET(e, t) {
  return {
    tag: kT,
    attrs: {
      "component-id": e,
      mode: "component",
      input: JSON.stringify({ sink_port: "kickside.workflows:run_sink", sink_config: { flow_ref: { kind: "flow", id: e, version: t } } })
    }
  };
}
function xT(e) {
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
    toggleRunsPanel: b
  } = e;
  let m = null, x = 0, S = !0;
  async function $(Z = null) {
    u(), d(Z), m?.dispose(), m = null;
    const k = ++x;
    if (n.value = !0, await Ue(), !S || k !== x || !i.value) return;
    const I = await yp(i.value, t, "Workflow", g, (E) => {
      c.value = E;
    });
    if (!S || k !== x || !n.value) {
      I?.dispose();
      return;
    }
    m = I;
  }
  function g() {
    x++, m?.dispose(), m = null, n.value = !1, p();
  }
  Un() && rt(() => {
    S = !1, x++, m?.dispose(), m = null;
  });
  function C(Z = null) {
    u(), o.value || d(Z), o.value = !o.value, o.value && (s.value = !1, a.value = !1);
  }
  function _() {
    o.value = !1, p();
  }
  function L(Z = null) {
    if (!Iv(l.value)) {
      c.value = `${_l}.`;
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
    u(), s.value || d(Z), b();
  }
  function T() {
    s.value = !1, p();
  }
  return {
    openShare: $,
    closeShare: g,
    toggleHistory: C,
    closeHistory: _,
    openAddTrigger: L,
    closeAddTrigger: M,
    openSim: D,
    closeRunDialog: R,
    toggleRuns: V,
    closeRuns: T
  };
}
function ST(e) {
  const { engine: t, layoutDir: n, viewingRun: i, canvasEl: o, apply: r, prepareCanvasAction: s, fitView: a, canvasFitOptions: l } = e;
  function c(h) {
    const y = h.nodes?.length ? h.nodes : [h.node], b = on(t.doc, n.value), { parentOf: m, containers: x } = ls(t.doc, b), S = [];
    for (const $ of y) {
      if (!$) continue;
      let { x: g, y: C } = $.position;
      const _ = m[String($.id)];
      if (_) {
        const L = x.find((M) => M.id === _);
        if (L) {
          const M = IM(t.doc, _, L.members, b, String($.id)), D = t.doc.nodes[String($.id)];
          ({ x: g, y: C } = MM(g, C, M, D ? Gt(D) : void 0));
        }
      }
      t.recordLayoutEcho(String($.id), g, C), S.push(_t(String($.id), g, C));
    }
    r(S);
  }
  async function u(h = t.doc.direction) {
    if (i.value) return;
    await s();
    const y = o.value?.getBoundingClientRect(), b = bv(t.doc, h, y ? {
      width: y.width,
      height: y.height,
      minZoom: Cv
    } : void 0), m = Object.entries(b).map(([x, S]) => _t(x, S.x, S.y));
    h !== t.doc.direction && m.unshift(Sb(h)), m.length && await r(m, !0);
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
function CT(e) {
  return Object.values(e.edges).map((t) => {
    const n = e.nodes[t.source_id], i = e.nodes[t.target_id], o = n ? tt(n.title, n.ref) : "Missing source step", r = i ? tt(i.title, i.ref) : "Missing destination step", s = t.source_port ? t.source_port === Ut.id ? Ut.label : (n ? zt(n).find((a) => a.id === t.source_port)?.label : void 0) || t.source_port : "Output";
    return {
      id: t.id,
      label: `${o} — ${s} to ${r}`
    };
  });
}
function NT(e) {
  const { engine: t, revision: n, layoutDir: i, clearIntentOverlays: o, rememberOverlayInvoker: r, restoreOverlayFocusFallback: s, onConnect: a } = e, l = G(!1), c = W(() => {
    n.value;
    const m = [];
    for (const x of Object.values(t.doc.nodes)) {
      if (x.kind === "finish" || x.kind === "error") continue;
      const S = tt(x.title, x.ref), $ = zt(x), g = $.length > 1 || ($[0]?.id ?? "") !== "";
      for (const C of $) {
        const _ = g ? C.id : i.value === "LR" ? "out-right" : "out-bottom";
        m.push({
          key: JSON.stringify([x.id, _]),
          nodeId: x.id,
          handle: _,
          label: `${S} — ${C.label || "Output"}`
        });
      }
      bu(x) && m.push({
        key: JSON.stringify([x.id, Ut.id]),
        nodeId: x.id,
        handle: Ut.id,
        label: `${S} — ${Ut.label}`
      });
    }
    return m;
  }), u = W(() => (n.value, Object.values(t.doc.nodes).filter((m) => m.kind !== "start").map((m) => ({ nodeId: m.id, label: tt(m.title, m.ref) })))), d = W(() => (n.value, CT(t.doc))), p = W(() => i.value === "LR" ? "in-left" : "in-top");
  function h(m = null) {
    o(), r(m), l.value = !0;
  }
  function y() {
    l.value = !1, s();
  }
  function b(m) {
    a(m);
  }
  return {
    connectionsOpen: l,
    connectionSources: c,
    connectionTargets: u,
    connectionEdges: d,
    connectionTargetHandle: p,
    openConnections: h,
    closeConnections: y,
    createConnection: b
  };
}
function IT(e) {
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
  let b = null, m = !1;
  function x(E) {
    t.value || (E.preventDefault(), E.stopPropagation(), h.value = null, p.value = { x: E.clientX, y: E.clientY });
  }
  function S(E) {
    x(E);
  }
  function $(E) {
    if (E.event instanceof MouseEvent) {
      if (E.node.type === "wfFrame" || E.node.type === "wfNote") {
        x(E.event);
        return;
      }
      if (E.node.type === "wfNode") {
        if (t.value) return;
        E.event.preventDefault(), E.event.stopPropagation(), p.value = null, d?.(E.node.id), h.value = { x: E.event.clientX, y: E.event.clientY, nodeId: E.node.id };
      }
    }
  }
  function g() {
    p.value = null;
  }
  function C() {
    h.value = null;
  }
  function _() {
    const E = p.value;
    if (!E) return { x: 0, y: 0 };
    const A = o({ x: E.x, y: E.y });
    return { x: Math.round(A.x), y: Math.round(A.y) };
  }
  function L() {
    g(), i.value = !0, l();
  }
  function M() {
    const E = _();
    g(), s(E);
  }
  function D() {
    const E = _();
    g(), a(E);
  }
  function R(E) {
    m = !1, b = E?.nodeId && E?.handleType === "source" ? { node: E.nodeId, handle: E.handleId ?? void 0 } : null;
  }
  function V(E) {
    m = !0, c(E);
  }
  function T(E) {
    u();
    const A = b;
    if (b = null, m || !A || t.value || !(E instanceof MouseEvent)) return;
    const P = E.target;
    !P || !P.classList.contains("vue-flow__pane") || (y.value = { x: E.clientX, y: E.clientY, source: A.node, sourceHandle: A.handle });
  }
  function Z(E, A) {
    t.value || (p.value = null, h.value = null, y.value = { x: A.x, y: A.y, edgeId: E });
  }
  function k() {
    y.value = null;
  }
  function I(E) {
    const A = y.value;
    if (!A) return;
    k();
    const P = o({ x: A.x, y: A.y }), q = { x: Math.round(P.x), y: Math.round(P.y) };
    if (A.edgeId) {
      r(E, q, { edge: A.edgeId });
      return;
    }
    const J = r(E, q);
    A.source && c({ source: A.source, sourceHandle: A.sourceHandle ?? null, target: J, targetHandle: null });
  }
  return {
    paneMenu: p,
    nodeMenu: h,
    openPaneMenu: x,
    onPaneContextMenu: S,
    onNodeContextMenu: $,
    closePaneMenu: g,
    closeNodeMenu: C,
    menuAddStep: L,
    menuAddNote: M,
    menuAddFrame: D,
    dropPicker: y,
    openEdgeInsertPicker: Z,
    onConnectStart: R,
    onConnect: V,
    onConnectEnd: T,
    closeDropPicker: k,
    dropPickerPick: I
  };
}
function df(e, t, n, i, o = 12, r = 14) {
  const s = t.left + n / 2 + o, a = t.right - n / 2 - o, l = s <= a ? Math.min(Math.max(e.left, s), a) : (t.left + t.right) / 2, c = t.top + i + r + o, u = t.bottom - o, d = c <= u ? Math.min(Math.max(e.top, c), u) : Math.max(t.top + o, u);
  return { left: l, top: d };
}
function MT(e, t, n, i) {
  return {
    left: e.left - t / 2,
    right: e.left + t / 2,
    top: e.top - i - n,
    bottom: e.top - i
  };
}
function TT(e, t) {
  const n = Math.max(0, Math.min(e.right, t.right) - Math.max(e.left, t.left)), i = Math.max(0, Math.min(e.bottom, t.bottom) - Math.max(e.top, t.top));
  return n * i;
}
function OT(e, t, n, i, o, r = 12, s = 14) {
  const a = [e];
  for (const u of o)
    a.push(
      { left: e.left, top: u.top - r },
      { left: e.left, top: u.bottom + i + s + r },
      { left: u.left - n / 2 - r, top: e.top },
      { left: u.right + n / 2 + r, top: e.top }
    );
  let l = df(a[0], t, n, i, r, s), c = Number.POSITIVE_INFINITY;
  for (const u of a) {
    const d = df(u, t, n, i, r, s), p = MT(d, n, i, s), h = o.reduce((m, x) => m + TT(p, x), 0), y = (d.left - e.left) ** 2 + (d.top - e.top) ** 2, b = h * 1e6 + y;
    b < c && (l = d, c = b);
  }
  return l;
}
function AT(e, t, n) {
  return {
    left: Math.min(Math.max(e.left + 14, 8), Math.max(8, t - 190)),
    top: Math.min(Math.max(e.top + 14, 8), Math.max(8, n - 44))
  };
}
function RT(e) {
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
  } = e, h = G(null), y = Rl(/* @__PURE__ */ new Map()), b = G(0);
  Ne(l, () => {
    for (const D of [...y.keys()]) u.has(D) || y.delete(D);
    c.value || (h.value = null), p();
  }), Ne(() => c.value?.id, () => {
    h.value = null;
  });
  function m(D, R) {
    return !!D && Math.abs(D.width - R.width) < 0.5 && Math.abs(D.height - R.height) < 0.5;
  }
  function x(D) {
    m(h.value, D) || (h.value = D, b.value++);
  }
  function S(D, R) {
    m(y.get(D), R) || (y.set(D, R), b.value++);
  }
  function $(D) {
    const R = o(D);
    if (!R) return null;
    const V = R.computedPosition || R.position, T = R.dimensions || { width: 180, height: 64 };
    return V ? { x: V.x + (T.width || 180) / 2, y: V.y + (T.height || 64) / 2 } : null;
  }
  function g(D) {
    const R = r();
    return n.value.flatMap((V) => {
      const T = o(V.id);
      if (!T) return [];
      const Z = T.computedPosition || T.position, k = T.dimensions || { width: 180, height: 64 };
      if (!Z) return [];
      const I = D.left + R.x + Z.x * R.zoom, E = D.top + R.y + Z.y * R.zoom;
      return [{
        left: I,
        top: E,
        right: I + (k.width || 180) * R.zoom,
        bottom: E + (k.height || 64) * R.zoom
      }];
    });
  }
  function C(D, R, V) {
    const T = $(D), Z = $(R);
    if (!T || !Z) return null;
    const k = i.value?.getBoundingClientRect(), I = r(), E = (T.x + Z.x) / 2, A = (T.y + Z.y) / 2, P = { left: (k?.left || 0) + I.x + E * I.zoom, top: (k?.top || 0) + I.y + A * I.zoom };
    return k ? {
      ...OT(P, k, V.width, V.height, g(k)),
      maxHeight: Math.max(80, k.height - 24)
    } : { ...P, maxHeight: Math.max(80, window.innerHeight - 24) };
  }
  const _ = W(() => {
    s.value, a.value, l.value, b.value;
    const D = c.value;
    return D ? C(D.sourceId, D.targetId, h.value || { width: 300, height: 1 }) : null;
  }), L = W(() => {
    s.value, a.value, l.value, b.value;
    const D = [];
    for (const R of u.values()) {
      if (!t.doc.edges[R.id]) continue;
      const V = y.get(R.id), T = C(R.sourceId, R.targetId, V || { width: 300, height: 1 });
      T && D.push({ id: R.id, entry: R, left: T.left, top: T.top, maxHeight: T.maxHeight, placed: !!V });
    }
    return D;
  }), M = W(() => d.value ? AT(
    { left: d.value.x, top: d.value.y },
    window.innerWidth,
    window.innerHeight
  ) : null);
  return {
    pendingOverlaySize: h,
    autoOverlaySizes: y,
    pendingAnchor: _,
    autoMapAnchored: L,
    connectHintPosition: M,
    measurePending: x,
    measureAuto: S
  };
}
function DT(e) {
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
async function PT(e, t) {
  try {
    const n = [];
    let i = 0;
    do {
      const o = e.includes("?") ? "&" : "?", s = (await fo.get(`${e}${o}limit=100&offset=${i}`)).data;
      if (s && s.success === !1) return { rows: [], error: ut(s.error) || `${e} failed` };
      n.push(...DT(s?.[t]));
      const a = s?.next_offset;
      if (a != null && (typeof a != "number" || !Number.isSafeInteger(a) || a <= i)) return { rows: [], error: `${e} returns an invalid offset` };
      i = a ?? void 0;
    } while (i !== void 0);
    return { rows: n };
  } catch (n) {
    return { rows: [], error: n instanceof Error ? n.message : `couldn’t load ${e}` };
  }
}
function LT(e) {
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
function BT(e) {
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
const VT = [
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
], FT = [
  { paletteId: "boundary:start", kind: "start", category: "Structure", title: dt.start.label, subtitle: "Declares the run input", icon: dt.start.icon },
  { paletteId: "boundary:finish", kind: "finish", category: "Structure", title: dt.finish.label, subtitle: "Declares the successful output", icon: dt.finish.icon },
  { paletteId: "boundary:error", kind: "error", category: "Structure", title: dt.error.label, subtitle: "Declares the failed output", icon: dt.error.icon }
], zT = 12;
function HT(e) {
  const n = (e || "").split(":")[0].split(".").filter(Boolean), i = n.length >= 2 ? n[1] : n[0];
  return i ? mu(i) : "Other";
}
function UT(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e) {
    const i = HT(n.ref);
    t.has(i) || t.set(i, []), t.get(i).push(n);
  }
  return [...t.entries()].sort((n, i) => n[0].localeCompare(i[0])).map(([n, i]) => ({ module: n, items: [...i].sort((o, r) => o.title.localeCompare(r.title)) }));
}
const qT = "Notes";
function WT(e, t, n) {
  const i = t.trim().toLowerCase(), o = /* @__PURE__ */ new Map(), r = [...n];
  for (const s of n) o.set(s, []);
  for (const s of e)
    i && !`${s.title} ${s.subtitle} ${s.ref || ""} ${s.kind} ${s.category}`.toLowerCase().includes(i) || (o.has(s.category) || (o.set(s.category, []), r.push(s.category)), o.get(s.category).push(s));
  return r.filter((s) => s === qT || (o.get(s)?.length ?? 0) > 0).map((s) => ({ cat: s, items: o.get(s) || [] }));
}
async function jT() {
  const e = await PT("/api/v1/workflows/blocks?fields=blurb,input_schema,config_schema,config_wc,output_schema,error_schema,ports,execution", "blocks"), t = e.rows.map(LT).filter((i) => i.id && i.public === !0);
  return hw(t), { items: [
    ...FT,
    ...t.map(BT),
    ...VT
  ], errors: e.error ? [e.error] : [] };
}
function GT(e) {
  const { workflowId: t, engine: n, catalog: i, catalogErrors: o, catalogLoading: r, load: s, loadPublishedState: a, rebuild: l } = e;
  async function c() {
    try {
      const d = await jT();
      i.value = d.items, o.value = d.errors;
    } catch (d) {
      i.value = [], o.value = [We(d, "Couldn’t load Workflow steps.")];
    } finally {
      r.value = !1;
    }
    await s(!0), a();
  }
  Hf(c);
  let u = [];
  je(() => {
    try {
      u.push(
        fr(`workflow.${t}`, (d) => {
          const p = d && typeof d == "object" ? d : {}, h = p.data && typeof p.data == "object" ? p.data : p;
          if (h.workflow_id && String(h.workflow_id) !== t) return;
          const y = Array.isArray(h.events) ? h.events : [];
          if (!y.length) return;
          const b = n.ingest(y);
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
const YT = "kickside.wf.pinned_outputs:";
function $l(e) {
  return `${YT}${e}`;
}
function Mv() {
  try {
    return typeof localStorage < "u" ? localStorage : null;
  } catch {
    return null;
  }
}
function ff(e) {
  if (!e) return {};
  const t = Mv();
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
function XT(e, t) {
  if (!e) return;
  const n = Mv();
  if (n)
    try {
      Object.keys(t).length === 0 ? n.removeItem($l(e)) : n.setItem($l(e), JSON.stringify(t));
    } catch {
    }
}
var tn = /* @__PURE__ */ ((e) => (e.Lines = "lines", e.Dots = "dots", e))(tn || {});
const Tv = function({ dimensions: e, size: t, color: n }) {
  return qe("path", {
    stroke: n,
    "stroke-width": t,
    d: `M${e[0] / 2} 0 V${e[1]} M0 ${e[1] / 2} H${e[0]}`
  });
}, Ov = function({ radius: e, color: t }) {
  return qe("circle", { cx: e, cy: e, r: e, fill: t });
};
tn.Lines + "", tn.Dots + "";
const KT = {
  [tn.Dots]: "#81818a",
  [tn.Lines]: "#eee"
}, ZT = ["id", "x", "y", "width", "height", "patternTransform"], JT = {
  key: 2,
  height: "100",
  width: "100"
}, QT = ["fill"], eO = ["x", "y", "fill"], tO = {
  name: "Background",
  compatConfig: { MODE: 3 }
}, Av = /* @__PURE__ */ Ce({
  ...tO,
  props: {
    id: {},
    variant: { default: () => tn.Dots },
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
    }), o = Pe(() => `pattern-${t}${e.id ? `-${e.id}` : ""}`), r = Pe(() => e.color || e.patternColor || KT[e.variant || tn.Dots]);
    return (s, a) => (w(), N("svg", {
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
            s.variant === f(tn).Lines ? (w(), ue(f(Tv), {
              key: 0,
              size: s.lineWidth,
              color: r.value,
              dimensions: i.value.scaledGap
            }, null, 8, ["size", "color", "dimensions"])) : s.variant === f(tn).Dots ? (w(), ue(f(Ov), {
              key: 1,
              color: r.value,
              radius: i.value.size / 2
            }, null, 8, ["color", "radius"])) : Y("", !0),
            s.bgColor ? (w(), N("svg", JT, [
              v("rect", {
                width: "100%",
                height: "100%",
                fill: s.bgColor
              }, null, 8, QT)
            ])) : Y("", !0)
          ])
        ], 8, ZT)
      ]),
      v("rect", {
        x: s.x,
        y: s.y,
        width: "100%",
        height: "100%",
        fill: `url(#${o.value})`
      }, null, 8, eO),
      Ye(s.$slots, "default", { id: o.value })
    ], 4));
  }
}), nO = {
  name: "ControlButton",
  compatConfig: { MODE: 3 }
}, oO = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [i, o] of t)
    n[i] = o;
  return n;
}, iO = {
  type: "button",
  class: "vue-flow__controls-button"
};
function rO(e, t, n, i, o, r) {
  return w(), N("button", iO, [
    Ye(e.$slots, "default")
  ]);
}
const qi = /* @__PURE__ */ oO(nO, [["render", rO]]), sO = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 32 32"
}, aO = /* @__PURE__ */ v("path", { d: "M32 18.133H18.133V32h-4.266V18.133H0v-4.266h13.867V0h4.266v13.867H32z" }, null, -1), lO = [
  aO
];
function uO(e, t) {
  return w(), N("svg", sO, lO);
}
const cO = { render: uO }, dO = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 32 5"
}, fO = /* @__PURE__ */ v("path", { d: "M0 0h32v4.2H0z" }, null, -1), pO = [
  fO
];
function hO(e, t) {
  return w(), N("svg", dO, pO);
}
const vO = { render: hO }, gO = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 32 30"
}, mO = /* @__PURE__ */ v("path", { d: "M3.692 4.63c0-.53.4-.938.939-.938h5.215V0H4.708C2.13 0 0 2.054 0 4.63v5.216h3.692V4.631zM27.354 0h-5.2v3.692h5.17c.53 0 .984.4.984.939v5.215H32V4.631A4.624 4.624 0 0 0 27.354 0zm.954 24.83c0 .532-.4.94-.939.94h-5.215v3.768h5.215c2.577 0 4.631-2.13 4.631-4.707v-5.139h-3.692v5.139zm-23.677.94a.919.919 0 0 1-.939-.94v-5.138H0v5.139c0 2.577 2.13 4.707 4.708 4.707h5.138V25.77H4.631z" }, null, -1), yO = [
  mO
];
function wO(e, t) {
  return w(), N("svg", gO, yO);
}
const bO = { render: wO }, kO = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 25 32"
}, _O = /* @__PURE__ */ v("path", { d: "M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0 8 0 4.571 3.429 4.571 7.619v3.048H3.048A3.056 3.056 0 0 0 0 13.714v15.238A3.056 3.056 0 0 0 3.048 32h18.285a3.056 3.056 0 0 0 3.048-3.048V13.714a3.056 3.056 0 0 0-3.048-3.047zM12.19 24.533a3.056 3.056 0 0 1-3.047-3.047 3.056 3.056 0 0 1 3.047-3.048 3.056 3.056 0 0 1 3.048 3.048 3.056 3.056 0 0 1-3.048 3.047zm4.724-13.866H7.467V7.619c0-2.59 2.133-4.724 4.723-4.724 2.591 0 4.724 2.133 4.724 4.724v3.048z" }, null, -1), $O = [
  _O
];
function EO(e, t) {
  return w(), N("svg", kO, $O);
}
const xO = { render: EO }, SO = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 25 32"
}, CO = /* @__PURE__ */ v("path", { d: "M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0c-4.114 1.828-1.37 2.133.305 2.438 1.676.305 4.42 2.59 4.42 5.181v3.048H3.047A3.056 3.056 0 0 0 0 13.714v15.238A3.056 3.056 0 0 0 3.048 32h18.285a3.056 3.056 0 0 0 3.048-3.048V13.714a3.056 3.056 0 0 0-3.048-3.047zM12.19 24.533a3.056 3.056 0 0 1-3.047-3.047 3.056 3.056 0 0 1 3.047-3.048 3.056 3.056 0 0 1 3.048 3.048 3.056 3.056 0 0 1-3.048 3.047z" }, null, -1), NO = [
  CO
];
function IO(e, t) {
  return w(), N("svg", SO, NO);
}
const MO = { render: IO }, TO = {
  name: "Controls",
  compatConfig: { MODE: 3 }
}, OO = /* @__PURE__ */ Ce({
  ...TO,
  props: {
    showZoom: { type: Boolean, default: !0 },
    showFitView: { type: Boolean, default: !0 },
    showInteractive: { type: Boolean, default: !0 },
    fitViewParams: {},
    position: { default: () => Xp.BottomLeft }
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
    function b() {
      s(), t("zoomIn");
    }
    function m() {
      a(), t("zoomOut");
    }
    function x() {
      l(e.fitViewParams), t("fitView");
    }
    function S() {
      r(!p.value), t("interactionChange", !p.value);
    }
    return ($, g) => (w(), ue(f(Eh), {
      class: "vue-flow__controls",
      position: $.position
    }, {
      default: ae(() => [
        Ye($.$slots, "top"),
        $.showZoom ? (w(), N(ce, { key: 0 }, [
          Ye($.$slots, "control-zoom-in", {}, () => [
            B(qi, {
              class: "vue-flow__controls-zoomin",
              disabled: y.value,
              onClick: b
            }, {
              default: ae(() => [
                Ye($.$slots, "icon-zoom-in", {}, () => [
                  (w(), ue(bn(f(cO))))
                ])
              ]),
              _: 3
            }, 8, ["disabled"])
          ]),
          Ye($.$slots, "control-zoom-out", {}, () => [
            B(qi, {
              class: "vue-flow__controls-zoomout",
              disabled: h.value,
              onClick: m
            }, {
              default: ae(() => [
                Ye($.$slots, "icon-zoom-out", {}, () => [
                  (w(), ue(bn(f(vO))))
                ])
              ]),
              _: 3
            }, 8, ["disabled"])
          ])
        ], 64)) : Y("", !0),
        $.showFitView ? Ye($.$slots, "control-fit-view", { key: 1 }, () => [
          B(qi, {
            class: "vue-flow__controls-fitview",
            onClick: x
          }, {
            default: ae(() => [
              Ye($.$slots, "icon-fit-view", {}, () => [
                (w(), ue(bn(f(bO))))
              ])
            ]),
            _: 3
          })
        ]) : Y("", !0),
        $.showInteractive ? Ye($.$slots, "control-interactive", { key: 2 }, () => [
          $.showInteractive ? (w(), ue(qi, {
            key: 0,
            class: "vue-flow__controls-interactive",
            onClick: S
          }, {
            default: ae(() => [
              p.value ? Ye($.$slots, "icon-unlock", { key: 0 }, () => [
                (w(), ue(bn(f(MO))))
              ]) : Y("", !0),
              p.value ? Y("", !0) : Ye($.$slots, "icon-lock", { key: 1 }, () => [
                (w(), ue(bn(f(xO))))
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
var AO = { value: () => {
} };
function _u() {
  for (var e = 0, t = arguments.length, n = {}, i; e < t; ++e) {
    if (!(i = arguments[e] + "") || i in n || /[\s.]/.test(i)) throw new Error("illegal type: " + i);
    n[i] = [];
  }
  return new ar(n);
}
function ar(e) {
  this._ = e;
}
function RO(e, t) {
  return e.trim().split(/^|\s+/).map(function(n) {
    var i = "", o = n.indexOf(".");
    if (o >= 0 && (i = n.slice(o + 1), n = n.slice(0, o)), n && !t.hasOwnProperty(n)) throw new Error("unknown type: " + n);
    return { type: n, name: i };
  });
}
ar.prototype = _u.prototype = {
  constructor: ar,
  on: function(e, t) {
    var n = this._, i = RO(e + "", n), o, r = -1, s = i.length;
    if (arguments.length < 2) {
      for (; ++r < s; ) if ((o = (e = i[r]).type) && (o = DO(n[o], e.name))) return o;
      return;
    }
    if (t != null && typeof t != "function") throw new Error("invalid callback: " + t);
    for (; ++r < s; )
      if (o = (e = i[r]).type) n[o] = pf(n[o], e.name, t);
      else if (t == null) for (o in n) n[o] = pf(n[o], e.name, null);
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
function DO(e, t) {
  for (var n = 0, i = e.length, o; n < i; ++n)
    if ((o = e[n]).name === t)
      return o.value;
}
function pf(e, t, n) {
  for (var i = 0, o = e.length; i < o; ++i)
    if (e[i].name === t) {
      e[i] = AO, e = e.slice(0, i).concat(e.slice(i + 1));
      break;
    }
  return n != null && e.push({ name: t, value: n }), e;
}
var El = "http://www.w3.org/1999/xhtml";
const hf = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: El,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};
function us(e) {
  var t = e += "", n = t.indexOf(":");
  return n >= 0 && (t = e.slice(0, n)) !== "xmlns" && (e = e.slice(n + 1)), hf.hasOwnProperty(t) ? { space: hf[t], local: e } : e;
}
function PO(e) {
  return function() {
    var t = this.ownerDocument, n = this.namespaceURI;
    return n === El && t.documentElement.namespaceURI === El ? t.createElement(e) : t.createElementNS(n, e);
  };
}
function LO(e) {
  return function() {
    return this.ownerDocument.createElementNS(e.space, e.local);
  };
}
function Rv(e) {
  var t = us(e);
  return (t.local ? LO : PO)(t);
}
function BO() {
}
function $u(e) {
  return e == null ? BO : function() {
    return this.querySelector(e);
  };
}
function VO(e) {
  typeof e != "function" && (e = $u(e));
  for (var t = this._groups, n = t.length, i = new Array(n), o = 0; o < n; ++o)
    for (var r = t[o], s = r.length, a = i[o] = new Array(s), l, c, u = 0; u < s; ++u)
      (l = r[u]) && (c = e.call(l, l.__data__, u, r)) && ("__data__" in l && (c.__data__ = l.__data__), a[u] = c);
  return new bt(i, this._parents);
}
function FO(e) {
  return e == null ? [] : Array.isArray(e) ? e : Array.from(e);
}
function zO() {
  return [];
}
function Dv(e) {
  return e == null ? zO : function() {
    return this.querySelectorAll(e);
  };
}
function HO(e) {
  return function() {
    return FO(e.apply(this, arguments));
  };
}
function UO(e) {
  typeof e == "function" ? e = HO(e) : e = Dv(e);
  for (var t = this._groups, n = t.length, i = [], o = [], r = 0; r < n; ++r)
    for (var s = t[r], a = s.length, l, c = 0; c < a; ++c)
      (l = s[c]) && (i.push(e.call(l, l.__data__, c, s)), o.push(l));
  return new bt(i, o);
}
function Pv(e) {
  return function() {
    return this.matches(e);
  };
}
function Lv(e) {
  return function(t) {
    return t.matches(e);
  };
}
var qO = Array.prototype.find;
function WO(e) {
  return function() {
    return qO.call(this.children, e);
  };
}
function jO() {
  return this.firstElementChild;
}
function GO(e) {
  return this.select(e == null ? jO : WO(typeof e == "function" ? e : Lv(e)));
}
var YO = Array.prototype.filter;
function XO() {
  return Array.from(this.children);
}
function KO(e) {
  return function() {
    return YO.call(this.children, e);
  };
}
function ZO(e) {
  return this.selectAll(e == null ? XO : KO(typeof e == "function" ? e : Lv(e)));
}
function JO(e) {
  typeof e != "function" && (e = Pv(e));
  for (var t = this._groups, n = t.length, i = new Array(n), o = 0; o < n; ++o)
    for (var r = t[o], s = r.length, a = i[o] = [], l, c = 0; c < s; ++c)
      (l = r[c]) && e.call(l, l.__data__, c, r) && a.push(l);
  return new bt(i, this._parents);
}
function Bv(e) {
  return new Array(e.length);
}
function QO() {
  return new bt(this._enter || this._groups.map(Bv), this._parents);
}
function Br(e, t) {
  this.ownerDocument = e.ownerDocument, this.namespaceURI = e.namespaceURI, this._next = null, this._parent = e, this.__data__ = t;
}
Br.prototype = {
  constructor: Br,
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
function eA(e) {
  return function() {
    return e;
  };
}
function tA(e, t, n, i, o, r) {
  for (var s = 0, a, l = t.length, c = r.length; s < c; ++s)
    (a = t[s]) ? (a.__data__ = r[s], i[s] = a) : n[s] = new Br(e, r[s]);
  for (; s < l; ++s)
    (a = t[s]) && (o[s] = a);
}
function nA(e, t, n, i, o, r, s) {
  var a, l, c = /* @__PURE__ */ new Map(), u = t.length, d = r.length, p = new Array(u), h;
  for (a = 0; a < u; ++a)
    (l = t[a]) && (p[a] = h = s.call(l, l.__data__, a, t) + "", c.has(h) ? o[a] = l : c.set(h, l));
  for (a = 0; a < d; ++a)
    h = s.call(e, r[a], a, r) + "", (l = c.get(h)) ? (i[a] = l, l.__data__ = r[a], c.delete(h)) : n[a] = new Br(e, r[a]);
  for (a = 0; a < u; ++a)
    (l = t[a]) && c.get(p[a]) === l && (o[a] = l);
}
function oA(e) {
  return e.__data__;
}
function iA(e, t) {
  if (!arguments.length) return Array.from(this, oA);
  var n = t ? nA : tA, i = this._parents, o = this._groups;
  typeof e != "function" && (e = eA(e));
  for (var r = o.length, s = new Array(r), a = new Array(r), l = new Array(r), c = 0; c < r; ++c) {
    var u = i[c], d = o[c], p = d.length, h = rA(e.call(u, u && u.__data__, c, i)), y = h.length, b = a[c] = new Array(y), m = s[c] = new Array(y), x = l[c] = new Array(p);
    n(u, d, b, m, x, h, t);
    for (var S = 0, $ = 0, g, C; S < y; ++S)
      if (g = b[S]) {
        for (S >= $ && ($ = S + 1); !(C = m[$]) && ++$ < y; ) ;
        g._next = C || null;
      }
  }
  return s = new bt(s, i), s._enter = a, s._exit = l, s;
}
function rA(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function sA() {
  return new bt(this._exit || this._groups.map(Bv), this._parents);
}
function aA(e, t, n) {
  var i = this.enter(), o = this, r = this.exit();
  return typeof e == "function" ? (i = e(i), i && (i = i.selection())) : i = i.append(e + ""), t != null && (o = t(o), o && (o = o.selection())), n == null ? r.remove() : n(r), i && o ? i.merge(o).order() : o;
}
function lA(e) {
  for (var t = e.selection ? e.selection() : e, n = this._groups, i = t._groups, o = n.length, r = i.length, s = Math.min(o, r), a = new Array(o), l = 0; l < s; ++l)
    for (var c = n[l], u = i[l], d = c.length, p = a[l] = new Array(d), h, y = 0; y < d; ++y)
      (h = c[y] || u[y]) && (p[y] = h);
  for (; l < o; ++l)
    a[l] = n[l];
  return new bt(a, this._parents);
}
function uA() {
  for (var e = this._groups, t = -1, n = e.length; ++t < n; )
    for (var i = e[t], o = i.length - 1, r = i[o], s; --o >= 0; )
      (s = i[o]) && (r && s.compareDocumentPosition(r) ^ 4 && r.parentNode.insertBefore(s, r), r = s);
  return this;
}
function cA(e) {
  e || (e = dA);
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
function dA(e, t) {
  return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function fA() {
  var e = arguments[0];
  return arguments[0] = this, e.apply(null, arguments), this;
}
function pA() {
  return Array.from(this);
}
function hA() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var i = e[t], o = 0, r = i.length; o < r; ++o) {
      var s = i[o];
      if (s) return s;
    }
  return null;
}
function vA() {
  let e = 0;
  for (const t of this) ++e;
  return e;
}
function gA() {
  return !this.node();
}
function mA(e) {
  for (var t = this._groups, n = 0, i = t.length; n < i; ++n)
    for (var o = t[n], r = 0, s = o.length, a; r < s; ++r)
      (a = o[r]) && e.call(a, a.__data__, r, o);
  return this;
}
function yA(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function wA(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function bA(e, t) {
  return function() {
    this.setAttribute(e, t);
  };
}
function kA(e, t) {
  return function() {
    this.setAttributeNS(e.space, e.local, t);
  };
}
function _A(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttribute(e) : this.setAttribute(e, n);
  };
}
function $A(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttributeNS(e.space, e.local) : this.setAttributeNS(e.space, e.local, n);
  };
}
function EA(e, t) {
  var n = us(e);
  if (arguments.length < 2) {
    var i = this.node();
    return n.local ? i.getAttributeNS(n.space, n.local) : i.getAttribute(n);
  }
  return this.each((t == null ? n.local ? wA : yA : typeof t == "function" ? n.local ? $A : _A : n.local ? kA : bA)(n, t));
}
function Vv(e) {
  return e.ownerDocument && e.ownerDocument.defaultView || e.document && e || e.defaultView;
}
function xA(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function SA(e, t, n) {
  return function() {
    this.style.setProperty(e, t, n);
  };
}
function CA(e, t, n) {
  return function() {
    var i = t.apply(this, arguments);
    i == null ? this.style.removeProperty(e) : this.style.setProperty(e, i, n);
  };
}
function NA(e, t, n) {
  return arguments.length > 1 ? this.each((t == null ? xA : typeof t == "function" ? CA : SA)(e, t, n ?? "")) : uo(this.node(), e);
}
function uo(e, t) {
  return e.style.getPropertyValue(t) || Vv(e).getComputedStyle(e, null).getPropertyValue(t);
}
function IA(e) {
  return function() {
    delete this[e];
  };
}
function MA(e, t) {
  return function() {
    this[e] = t;
  };
}
function TA(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? delete this[e] : this[e] = n;
  };
}
function OA(e, t) {
  return arguments.length > 1 ? this.each((t == null ? IA : typeof t == "function" ? TA : MA)(e, t)) : this.node()[e];
}
function Fv(e) {
  return e.trim().split(/^|\s+/);
}
function Eu(e) {
  return e.classList || new zv(e);
}
function zv(e) {
  this._node = e, this._names = Fv(e.getAttribute("class") || "");
}
zv.prototype = {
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
function Hv(e, t) {
  for (var n = Eu(e), i = -1, o = t.length; ++i < o; ) n.add(t[i]);
}
function Uv(e, t) {
  for (var n = Eu(e), i = -1, o = t.length; ++i < o; ) n.remove(t[i]);
}
function AA(e) {
  return function() {
    Hv(this, e);
  };
}
function RA(e) {
  return function() {
    Uv(this, e);
  };
}
function DA(e, t) {
  return function() {
    (t.apply(this, arguments) ? Hv : Uv)(this, e);
  };
}
function PA(e, t) {
  var n = Fv(e + "");
  if (arguments.length < 2) {
    for (var i = Eu(this.node()), o = -1, r = n.length; ++o < r; ) if (!i.contains(n[o])) return !1;
    return !0;
  }
  return this.each((typeof t == "function" ? DA : t ? AA : RA)(n, t));
}
function LA() {
  this.textContent = "";
}
function BA(e) {
  return function() {
    this.textContent = e;
  };
}
function VA(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.textContent = t ?? "";
  };
}
function FA(e) {
  return arguments.length ? this.each(e == null ? LA : (typeof e == "function" ? VA : BA)(e)) : this.node().textContent;
}
function zA() {
  this.innerHTML = "";
}
function HA(e) {
  return function() {
    this.innerHTML = e;
  };
}
function UA(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.innerHTML = t ?? "";
  };
}
function qA(e) {
  return arguments.length ? this.each(e == null ? zA : (typeof e == "function" ? UA : HA)(e)) : this.node().innerHTML;
}
function WA() {
  this.nextSibling && this.parentNode.appendChild(this);
}
function jA() {
  return this.each(WA);
}
function GA() {
  this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function YA() {
  return this.each(GA);
}
function XA(e) {
  var t = typeof e == "function" ? e : Rv(e);
  return this.select(function() {
    return this.appendChild(t.apply(this, arguments));
  });
}
function KA() {
  return null;
}
function ZA(e, t) {
  var n = typeof e == "function" ? e : Rv(e), i = t == null ? KA : typeof t == "function" ? t : $u(t);
  return this.select(function() {
    return this.insertBefore(n.apply(this, arguments), i.apply(this, arguments) || null);
  });
}
function JA() {
  var e = this.parentNode;
  e && e.removeChild(this);
}
function QA() {
  return this.each(JA);
}
function eR() {
  var e = this.cloneNode(!1), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function tR() {
  var e = this.cloneNode(!0), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function nR(e) {
  return this.select(e ? tR : eR);
}
function oR(e) {
  return arguments.length ? this.property("__data__", e) : this.node().__data__;
}
function iR(e) {
  return function(t) {
    e.call(this, t, this.__data__);
  };
}
function rR(e) {
  return e.trim().split(/^|\s+/).map(function(t) {
    var n = "", i = t.indexOf(".");
    return i >= 0 && (n = t.slice(i + 1), t = t.slice(0, i)), { type: t, name: n };
  });
}
function sR(e) {
  return function() {
    var t = this.__on;
    if (t) {
      for (var n = 0, i = -1, o = t.length, r; n < o; ++n)
        r = t[n], (!e.type || r.type === e.type) && r.name === e.name ? this.removeEventListener(r.type, r.listener, r.options) : t[++i] = r;
      ++i ? t.length = i : delete this.__on;
    }
  };
}
function aR(e, t, n) {
  return function() {
    var i = this.__on, o, r = iR(t);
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
function lR(e, t, n) {
  var i = rR(e + ""), o, r = i.length, s;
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
  for (a = t ? aR : sR, o = 0; o < r; ++o) this.each(a(i[o], t, n));
  return this;
}
function qv(e, t, n) {
  var i = Vv(e), o = i.CustomEvent;
  typeof o == "function" ? o = new o(t, n) : (o = i.document.createEvent("Event"), n ? (o.initEvent(t, n.bubbles, n.cancelable), o.detail = n.detail) : o.initEvent(t, !1, !1)), e.dispatchEvent(o);
}
function uR(e, t) {
  return function() {
    return qv(this, e, t);
  };
}
function cR(e, t) {
  return function() {
    return qv(this, e, t.apply(this, arguments));
  };
}
function dR(e, t) {
  return this.each((typeof t == "function" ? cR : uR)(e, t));
}
function* fR() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var i = e[t], o = 0, r = i.length, s; o < r; ++o)
      (s = i[o]) && (yield s);
}
var Wv = [null];
function bt(e, t) {
  this._groups = e, this._parents = t;
}
function wi() {
  return new bt([[document.documentElement]], Wv);
}
function pR() {
  return this;
}
bt.prototype = wi.prototype = {
  constructor: bt,
  select: VO,
  selectAll: UO,
  selectChild: GO,
  selectChildren: ZO,
  filter: JO,
  data: iA,
  enter: QO,
  exit: sA,
  join: aA,
  merge: lA,
  selection: pR,
  order: uA,
  sort: cA,
  call: fA,
  nodes: pA,
  node: hA,
  size: vA,
  empty: gA,
  each: mA,
  attr: EA,
  style: NA,
  property: OA,
  classed: PA,
  text: FA,
  html: qA,
  raise: jA,
  lower: YA,
  append: XA,
  insert: ZA,
  remove: QA,
  clone: nR,
  datum: oR,
  on: lR,
  dispatch: dR,
  [Symbol.iterator]: fR
};
function kn(e) {
  return typeof e == "string" ? new bt([[document.querySelector(e)]], [document.documentElement]) : new bt([[e]], Wv);
}
function hR(e) {
  let t;
  for (; t = e.sourceEvent; ) e = t;
  return e;
}
function mn(e, t) {
  if (e = hR(e), t === void 0 && (t = e.currentTarget), t) {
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
function vR(e) {
  var t = e.document.documentElement, n = kn(e).on("dragstart.drag", Sl, xl);
  "onselectstart" in t ? n.on("selectstart.drag", Sl, xl) : (t.__noselect = t.style.MozUserSelect, t.style.MozUserSelect = "none");
}
function gR(e, t) {
  var n = e.document.documentElement, i = kn(e).on("dragstart.drag", null);
  t && (i.on("click.drag", Sl, xl), setTimeout(function() {
    i.on("click.drag", null);
  }, 0)), "onselectstart" in n ? i.on("selectstart.drag", null) : (n.style.MozUserSelect = n.__noselect, delete n.__noselect);
}
function xu(e, t, n) {
  e.prototype = t.prototype = n, n.constructor = e;
}
function jv(e, t) {
  var n = Object.create(e.prototype);
  for (var i in t) n[i] = t[i];
  return n;
}
function bi() {
}
var li = 0.7, Vr = 1 / li, oo = "\\s*([+-]?\\d+)\\s*", ui = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", Wt = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", mR = /^#([0-9a-f]{3,8})$/, yR = new RegExp(`^rgb\\(${oo},${oo},${oo}\\)$`), wR = new RegExp(`^rgb\\(${Wt},${Wt},${Wt}\\)$`), bR = new RegExp(`^rgba\\(${oo},${oo},${oo},${ui}\\)$`), kR = new RegExp(`^rgba\\(${Wt},${Wt},${Wt},${ui}\\)$`), _R = new RegExp(`^hsl\\(${ui},${Wt},${Wt}\\)$`), $R = new RegExp(`^hsla\\(${ui},${Wt},${Wt},${ui}\\)$`), vf = {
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
xu(bi, ci, {
  copy(e) {
    return Object.assign(new this.constructor(), this, e);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: gf,
  // Deprecated! Use color.formatHex.
  formatHex: gf,
  formatHex8: ER,
  formatHsl: xR,
  formatRgb: mf,
  toString: mf
});
function gf() {
  return this.rgb().formatHex();
}
function ER() {
  return this.rgb().formatHex8();
}
function xR() {
  return Gv(this).formatHsl();
}
function mf() {
  return this.rgb().formatRgb();
}
function ci(e) {
  var t, n;
  return e = (e + "").trim().toLowerCase(), (t = mR.exec(e)) ? (n = t[1].length, t = parseInt(t[1], 16), n === 6 ? yf(t) : n === 3 ? new yt(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : n === 8 ? Wi(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : n === 4 ? Wi(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = yR.exec(e)) ? new yt(t[1], t[2], t[3], 1) : (t = wR.exec(e)) ? new yt(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = bR.exec(e)) ? Wi(t[1], t[2], t[3], t[4]) : (t = kR.exec(e)) ? Wi(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = _R.exec(e)) ? kf(t[1], t[2] / 100, t[3] / 100, 1) : (t = $R.exec(e)) ? kf(t[1], t[2] / 100, t[3] / 100, t[4]) : vf.hasOwnProperty(e) ? yf(vf[e]) : e === "transparent" ? new yt(NaN, NaN, NaN, 0) : null;
}
function yf(e) {
  return new yt(e >> 16 & 255, e >> 8 & 255, e & 255, 1);
}
function Wi(e, t, n, i) {
  return i <= 0 && (e = t = n = NaN), new yt(e, t, n, i);
}
function SR(e) {
  return e instanceof bi || (e = ci(e)), e ? (e = e.rgb(), new yt(e.r, e.g, e.b, e.opacity)) : new yt();
}
function Cl(e, t, n, i) {
  return arguments.length === 1 ? SR(e) : new yt(e, t, n, i ?? 1);
}
function yt(e, t, n, i) {
  this.r = +e, this.g = +t, this.b = +n, this.opacity = +i;
}
xu(yt, Cl, jv(bi, {
  brighter(e) {
    return e = e == null ? Vr : Math.pow(Vr, e), new yt(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? li : Math.pow(li, e), new yt(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  rgb() {
    return this;
  },
  clamp() {
    return new yt(Ln(this.r), Ln(this.g), Ln(this.b), Fr(this.opacity));
  },
  displayable() {
    return -0.5 <= this.r && this.r < 255.5 && -0.5 <= this.g && this.g < 255.5 && -0.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
  },
  hex: wf,
  // Deprecated! Use color.formatHex.
  formatHex: wf,
  formatHex8: CR,
  formatRgb: bf,
  toString: bf
}));
function wf() {
  return `#${An(this.r)}${An(this.g)}${An(this.b)}`;
}
function CR() {
  return `#${An(this.r)}${An(this.g)}${An(this.b)}${An((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function bf() {
  const e = Fr(this.opacity);
  return `${e === 1 ? "rgb(" : "rgba("}${Ln(this.r)}, ${Ln(this.g)}, ${Ln(this.b)}${e === 1 ? ")" : `, ${e})`}`;
}
function Fr(e) {
  return isNaN(e) ? 1 : Math.max(0, Math.min(1, e));
}
function Ln(e) {
  return Math.max(0, Math.min(255, Math.round(e) || 0));
}
function An(e) {
  return e = Ln(e), (e < 16 ? "0" : "") + e.toString(16);
}
function kf(e, t, n, i) {
  return i <= 0 ? e = t = n = NaN : n <= 0 || n >= 1 ? e = t = NaN : t <= 0 && (e = NaN), new It(e, t, n, i);
}
function Gv(e) {
  if (e instanceof It) return new It(e.h, e.s, e.l, e.opacity);
  if (e instanceof bi || (e = ci(e)), !e) return new It();
  if (e instanceof It) return e;
  e = e.rgb();
  var t = e.r / 255, n = e.g / 255, i = e.b / 255, o = Math.min(t, n, i), r = Math.max(t, n, i), s = NaN, a = r - o, l = (r + o) / 2;
  return a ? (t === r ? s = (n - i) / a + (n < i) * 6 : n === r ? s = (i - t) / a + 2 : s = (t - n) / a + 4, a /= l < 0.5 ? r + o : 2 - r - o, s *= 60) : a = l > 0 && l < 1 ? 0 : s, new It(s, a, l, e.opacity);
}
function NR(e, t, n, i) {
  return arguments.length === 1 ? Gv(e) : new It(e, t, n, i ?? 1);
}
function It(e, t, n, i) {
  this.h = +e, this.s = +t, this.l = +n, this.opacity = +i;
}
xu(It, NR, jv(bi, {
  brighter(e) {
    return e = e == null ? Vr : Math.pow(Vr, e), new It(this.h, this.s, this.l * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? li : Math.pow(li, e), new It(this.h, this.s, this.l * e, this.opacity);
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
    return new It(_f(this.h), ji(this.s), ji(this.l), Fr(this.opacity));
  },
  displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
  },
  formatHsl() {
    const e = Fr(this.opacity);
    return `${e === 1 ? "hsl(" : "hsla("}${_f(this.h)}, ${ji(this.s) * 100}%, ${ji(this.l) * 100}%${e === 1 ? ")" : `, ${e})`}`;
  }
}));
function _f(e) {
  return e = (e || 0) % 360, e < 0 ? e + 360 : e;
}
function ji(e) {
  return Math.max(0, Math.min(1, e || 0));
}
function Ua(e, t, n) {
  return (e < 60 ? t + (n - t) * e / 60 : e < 180 ? n : e < 240 ? t + (n - t) * (240 - e) / 60 : t) * 255;
}
const Yv = (e) => () => e;
function IR(e, t) {
  return function(n) {
    return e + n * t;
  };
}
function MR(e, t, n) {
  return e = Math.pow(e, n), t = Math.pow(t, n) - e, n = 1 / n, function(i) {
    return Math.pow(e + i * t, n);
  };
}
function TR(e) {
  return (e = +e) == 1 ? Xv : function(t, n) {
    return n - t ? MR(t, n, e) : Yv(isNaN(t) ? n : t);
  };
}
function Xv(e, t) {
  var n = t - e;
  return n ? IR(e, n) : Yv(isNaN(e) ? t : e);
}
const $f = (function e(t) {
  var n = TR(t);
  function i(o, r) {
    var s = n((o = Cl(o)).r, (r = Cl(r)).r), a = n(o.g, r.g), l = n(o.b, r.b), c = Xv(o.opacity, r.opacity);
    return function(u) {
      return o.r = s(u), o.g = a(u), o.b = l(u), o.opacity = c(u), o + "";
    };
  }
  return i.gamma = e, i;
})(1);
function wn(e, t) {
  return e = +e, t = +t, function(n) {
    return e * (1 - n) + t * n;
  };
}
var Nl = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, qa = new RegExp(Nl.source, "g");
function OR(e) {
  return function() {
    return e;
  };
}
function AR(e) {
  return function(t) {
    return e(t) + "";
  };
}
function RR(e, t) {
  var n = Nl.lastIndex = qa.lastIndex = 0, i, o, r, s = -1, a = [], l = [];
  for (e = e + "", t = t + ""; (i = Nl.exec(e)) && (o = qa.exec(t)); )
    (r = o.index) > n && (r = t.slice(n, r), a[s] ? a[s] += r : a[++s] = r), (i = i[0]) === (o = o[0]) ? a[s] ? a[s] += o : a[++s] = o : (a[++s] = null, l.push({ i: s, x: wn(i, o) })), n = qa.lastIndex;
  return n < t.length && (r = t.slice(n), a[s] ? a[s] += r : a[++s] = r), a.length < 2 ? l[0] ? AR(l[0].x) : OR(t) : (t = l.length, function(c) {
    for (var u = 0, d; u < t; ++u) a[(d = l[u]).i] = d.x(c);
    return a.join("");
  });
}
var Ef = 180 / Math.PI, Il = {
  translateX: 0,
  translateY: 0,
  rotate: 0,
  skewX: 0,
  scaleX: 1,
  scaleY: 1
};
function Kv(e, t, n, i, o, r) {
  var s, a, l;
  return (s = Math.sqrt(e * e + t * t)) && (e /= s, t /= s), (l = e * n + t * i) && (n -= e * l, i -= t * l), (a = Math.sqrt(n * n + i * i)) && (n /= a, i /= a, l /= a), e * i < t * n && (e = -e, t = -t, l = -l, s = -s), {
    translateX: o,
    translateY: r,
    rotate: Math.atan2(t, e) * Ef,
    skewX: Math.atan(l) * Ef,
    scaleX: s,
    scaleY: a
  };
}
var Gi;
function DR(e) {
  const t = new (typeof DOMMatrix == "function" ? DOMMatrix : WebKitCSSMatrix)(e + "");
  return t.isIdentity ? Il : Kv(t.a, t.b, t.c, t.d, t.e, t.f);
}
function PR(e) {
  return e == null || (Gi || (Gi = document.createElementNS("http://www.w3.org/2000/svg", "g")), Gi.setAttribute("transform", e), !(e = Gi.transform.baseVal.consolidate())) ? Il : (e = e.matrix, Kv(e.a, e.b, e.c, e.d, e.e, e.f));
}
function Zv(e, t, n, i) {
  function o(c) {
    return c.length ? c.pop() + " " : "";
  }
  function r(c, u, d, p, h, y) {
    if (c !== d || u !== p) {
      var b = h.push("translate(", null, t, null, n);
      y.push({ i: b - 4, x: wn(c, d) }, { i: b - 2, x: wn(u, p) });
    } else (d || p) && h.push("translate(" + d + t + p + n);
  }
  function s(c, u, d, p) {
    c !== u ? (c - u > 180 ? u += 360 : u - c > 180 && (c += 360), p.push({ i: d.push(o(d) + "rotate(", null, i) - 2, x: wn(c, u) })) : u && d.push(o(d) + "rotate(" + u + i);
  }
  function a(c, u, d, p) {
    c !== u ? p.push({ i: d.push(o(d) + "skewX(", null, i) - 2, x: wn(c, u) }) : u && d.push(o(d) + "skewX(" + u + i);
  }
  function l(c, u, d, p, h, y) {
    if (c !== d || u !== p) {
      var b = h.push(o(h) + "scale(", null, ",", null, ")");
      y.push({ i: b - 4, x: wn(c, d) }, { i: b - 2, x: wn(u, p) });
    } else (d !== 1 || p !== 1) && h.push(o(h) + "scale(" + d + "," + p + ")");
  }
  return function(c, u) {
    var d = [], p = [];
    return c = e(c), u = e(u), r(c.translateX, c.translateY, u.translateX, u.translateY, d, p), s(c.rotate, u.rotate, d, p), a(c.skewX, u.skewX, d, p), l(c.scaleX, c.scaleY, u.scaleX, u.scaleY, d, p), c = u = null, function(h) {
      for (var y = -1, b = p.length, m; ++y < b; ) d[(m = p[y]).i] = m.x(h);
      return d.join("");
    };
  };
}
var LR = Zv(DR, "px, ", "px)", "deg)"), BR = Zv(PR, ", ", ")", ")"), VR = 1e-12;
function xf(e) {
  return ((e = Math.exp(e)) + 1 / e) / 2;
}
function FR(e) {
  return ((e = Math.exp(e)) - 1 / e) / 2;
}
function zR(e) {
  return ((e = Math.exp(2 * e)) - 1) / (e + 1);
}
const HR = (function e(t, n, i) {
  function o(r, s) {
    var a = r[0], l = r[1], c = r[2], u = s[0], d = s[1], p = s[2], h = u - a, y = d - l, b = h * h + y * y, m, x;
    if (b < VR)
      x = Math.log(p / c) / t, m = function(L) {
        return [
          a + L * h,
          l + L * y,
          c * Math.exp(t * L * x)
        ];
      };
    else {
      var S = Math.sqrt(b), $ = (p * p - c * c + i * b) / (2 * c * n * S), g = (p * p - c * c - i * b) / (2 * p * n * S), C = Math.log(Math.sqrt($ * $ + 1) - $), _ = Math.log(Math.sqrt(g * g + 1) - g);
      x = (_ - C) / t, m = function(L) {
        var M = L * x, D = xf(C), R = c / (n * S) * (D * zR(t * M + C) - FR(C));
        return [
          a + R * h,
          l + R * y,
          c * D / xf(t * M + C)
        ];
      };
    }
    return m.duration = x * 1e3 * t / Math.SQRT2, m;
  }
  return o.rho = function(r) {
    var s = Math.max(1e-3, +r), a = s * s, l = a * a;
    return e(s, a, l);
  }, o;
})(Math.SQRT2, 2, 4);
var co = 0, Ao = 0, So = 0, Jv = 1e3, zr, Ro, Hr = 0, Hn = 0, cs = 0, di = typeof performance == "object" && performance.now ? performance : Date, Qv = typeof window == "object" && window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : function(e) {
  setTimeout(e, 17);
};
function Su() {
  return Hn || (Qv(UR), Hn = di.now() + cs);
}
function UR() {
  Hn = 0;
}
function Ur() {
  this._call = this._time = this._next = null;
}
Ur.prototype = eg.prototype = {
  constructor: Ur,
  restart: function(e, t, n) {
    if (typeof e != "function") throw new TypeError("callback is not a function");
    n = (n == null ? Su() : +n) + (t == null ? 0 : +t), !this._next && Ro !== this && (Ro ? Ro._next = this : zr = this, Ro = this), this._call = e, this._time = n, Ml();
  },
  stop: function() {
    this._call && (this._call = null, this._time = 1 / 0, Ml());
  }
};
function eg(e, t, n) {
  var i = new Ur();
  return i.restart(e, t, n), i;
}
function qR() {
  Su(), ++co;
  for (var e = zr, t; e; )
    (t = Hn - e._time) >= 0 && e._call.call(void 0, t), e = e._next;
  --co;
}
function Sf() {
  Hn = (Hr = di.now()) + cs, co = Ao = 0;
  try {
    qR();
  } finally {
    co = 0, jR(), Hn = 0;
  }
}
function WR() {
  var e = di.now(), t = e - Hr;
  t > Jv && (cs -= t, Hr = e);
}
function jR() {
  for (var e, t = zr, n, i = 1 / 0; t; )
    t._call ? (i > t._time && (i = t._time), e = t, t = t._next) : (n = t._next, t._next = null, t = e ? e._next = n : zr = n);
  Ro = e, Ml(i);
}
function Ml(e) {
  if (!co) {
    Ao && (Ao = clearTimeout(Ao));
    var t = e - Hn;
    t > 24 ? (e < 1 / 0 && (Ao = setTimeout(Sf, e - di.now() - cs)), So && (So = clearInterval(So))) : (So || (Hr = di.now(), So = setInterval(WR, Jv)), co = 1, Qv(Sf));
  }
}
function Cf(e, t, n) {
  var i = new Ur();
  return t = t == null ? 0 : +t, i.restart((o) => {
    i.stop(), e(o + t);
  }, t, n), i;
}
var GR = _u("start", "end", "cancel", "interrupt"), YR = [], tg = 0, Nf = 1, Tl = 2, lr = 3, If = 4, Ol = 5, ur = 6;
function ds(e, t, n, i, o, r) {
  var s = e.__transition;
  if (!s) e.__transition = {};
  else if (n in s) return;
  XR(e, n, {
    name: t,
    index: i,
    // For context during callback.
    group: o,
    // For context during callback.
    on: GR,
    tween: YR,
    time: r.time,
    delay: r.delay,
    duration: r.duration,
    ease: r.ease,
    timer: null,
    state: tg
  });
}
function Cu(e, t) {
  var n = At(e, t);
  if (n.state > tg) throw new Error("too late; already scheduled");
  return n;
}
function Xt(e, t) {
  var n = At(e, t);
  if (n.state > lr) throw new Error("too late; already running");
  return n;
}
function At(e, t) {
  var n = e.__transition;
  if (!n || !(n = n[t])) throw new Error("transition not found");
  return n;
}
function XR(e, t, n) {
  var i = e.__transition, o;
  i[t] = n, n.timer = eg(r, 0, n.time);
  function r(c) {
    n.state = Nf, n.timer.restart(s, n.delay, n.time), n.delay <= c && s(c - n.delay);
  }
  function s(c) {
    var u, d, p, h;
    if (n.state !== Nf) return l();
    for (u in i)
      if (h = i[u], h.name === n.name) {
        if (h.state === lr) return Cf(s);
        h.state === If ? (h.state = ur, h.timer.stop(), h.on.call("interrupt", e, e.__data__, h.index, h.group), delete i[u]) : +u < t && (h.state = ur, h.timer.stop(), h.on.call("cancel", e, e.__data__, h.index, h.group), delete i[u]);
      }
    if (Cf(function() {
      n.state === lr && (n.state = If, n.timer.restart(a, n.delay, n.time), a(c));
    }), n.state = Tl, n.on.call("start", e, e.__data__, n.index, n.group), n.state === Tl) {
      for (n.state = lr, o = new Array(p = n.tween.length), u = 0, d = -1; u < p; ++u)
        (h = n.tween[u].value.call(e, e.__data__, n.index, n.group)) && (o[++d] = h);
      o.length = d + 1;
    }
  }
  function a(c) {
    for (var u = c < n.duration ? n.ease.call(null, c / n.duration) : (n.timer.restart(l), n.state = Ol, 1), d = -1, p = o.length; ++d < p; )
      o[d].call(e, u);
    n.state === Ol && (n.on.call("end", e, e.__data__, n.index, n.group), l());
  }
  function l() {
    n.state = ur, n.timer.stop(), delete i[t];
    for (var c in i) return;
    delete e.__transition;
  }
}
function cr(e, t) {
  var n = e.__transition, i, o, r = !0, s;
  if (n) {
    t = t == null ? null : t + "";
    for (s in n) {
      if ((i = n[s]).name !== t) {
        r = !1;
        continue;
      }
      o = i.state > Tl && i.state < Ol, i.state = ur, i.timer.stop(), i.on.call(o ? "interrupt" : "cancel", e, e.__data__, i.index, i.group), delete n[s];
    }
    r && delete e.__transition;
  }
}
function KR(e) {
  return this.each(function() {
    cr(this, e);
  });
}
function ZR(e, t) {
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
function JR(e, t, n) {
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
function QR(e, t) {
  var n = this._id;
  if (e += "", arguments.length < 2) {
    for (var i = At(this.node(), n).tween, o = 0, r = i.length, s; o < r; ++o)
      if ((s = i[o]).name === e)
        return s.value;
    return null;
  }
  return this.each((t == null ? ZR : JR)(n, e, t));
}
function Nu(e, t, n) {
  var i = e._id;
  return e.each(function() {
    var o = Xt(this, i);
    (o.value || (o.value = {}))[t] = n.apply(this, arguments);
  }), function(o) {
    return At(o, i).value[t];
  };
}
function ng(e, t) {
  var n;
  return (typeof t == "number" ? wn : t instanceof ci ? $f : (n = ci(t)) ? (t = n, $f) : RR)(e, t);
}
function eD(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function tD(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function nD(e, t, n) {
  var i, o = n + "", r;
  return function() {
    var s = this.getAttribute(e);
    return s === o ? null : s === i ? r : r = t(i = s, n);
  };
}
function oD(e, t, n) {
  var i, o = n + "", r;
  return function() {
    var s = this.getAttributeNS(e.space, e.local);
    return s === o ? null : s === i ? r : r = t(i = s, n);
  };
}
function iD(e, t, n) {
  var i, o, r;
  return function() {
    var s, a = n(this), l;
    return a == null ? void this.removeAttribute(e) : (s = this.getAttribute(e), l = a + "", s === l ? null : s === i && l === o ? r : (o = l, r = t(i = s, a)));
  };
}
function rD(e, t, n) {
  var i, o, r;
  return function() {
    var s, a = n(this), l;
    return a == null ? void this.removeAttributeNS(e.space, e.local) : (s = this.getAttributeNS(e.space, e.local), l = a + "", s === l ? null : s === i && l === o ? r : (o = l, r = t(i = s, a)));
  };
}
function sD(e, t) {
  var n = us(e), i = n === "transform" ? BR : ng;
  return this.attrTween(e, typeof t == "function" ? (n.local ? rD : iD)(n, i, Nu(this, "attr." + e, t)) : t == null ? (n.local ? tD : eD)(n) : (n.local ? oD : nD)(n, i, t));
}
function aD(e, t) {
  return function(n) {
    this.setAttribute(e, t.call(this, n));
  };
}
function lD(e, t) {
  return function(n) {
    this.setAttributeNS(e.space, e.local, t.call(this, n));
  };
}
function uD(e, t) {
  var n, i;
  function o() {
    var r = t.apply(this, arguments);
    return r !== i && (n = (i = r) && lD(e, r)), n;
  }
  return o._value = t, o;
}
function cD(e, t) {
  var n, i;
  function o() {
    var r = t.apply(this, arguments);
    return r !== i && (n = (i = r) && aD(e, r)), n;
  }
  return o._value = t, o;
}
function dD(e, t) {
  var n = "attr." + e;
  if (arguments.length < 2) return (n = this.tween(n)) && n._value;
  if (t == null) return this.tween(n, null);
  if (typeof t != "function") throw new Error();
  var i = us(e);
  return this.tween(n, (i.local ? uD : cD)(i, t));
}
function fD(e, t) {
  return function() {
    Cu(this, e).delay = +t.apply(this, arguments);
  };
}
function pD(e, t) {
  return t = +t, function() {
    Cu(this, e).delay = t;
  };
}
function hD(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? fD : pD)(t, e)) : At(this.node(), t).delay;
}
function vD(e, t) {
  return function() {
    Xt(this, e).duration = +t.apply(this, arguments);
  };
}
function gD(e, t) {
  return t = +t, function() {
    Xt(this, e).duration = t;
  };
}
function mD(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? vD : gD)(t, e)) : At(this.node(), t).duration;
}
function yD(e, t) {
  if (typeof t != "function") throw new Error();
  return function() {
    Xt(this, e).ease = t;
  };
}
function wD(e) {
  var t = this._id;
  return arguments.length ? this.each(yD(t, e)) : At(this.node(), t).ease;
}
function bD(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    if (typeof n != "function") throw new Error();
    Xt(this, e).ease = n;
  };
}
function kD(e) {
  if (typeof e != "function") throw new Error();
  return this.each(bD(this._id, e));
}
function _D(e) {
  typeof e != "function" && (e = Pv(e));
  for (var t = this._groups, n = t.length, i = new Array(n), o = 0; o < n; ++o)
    for (var r = t[o], s = r.length, a = i[o] = [], l, c = 0; c < s; ++c)
      (l = r[c]) && e.call(l, l.__data__, c, r) && a.push(l);
  return new ln(i, this._parents, this._name, this._id);
}
function $D(e) {
  if (e._id !== this._id) throw new Error();
  for (var t = this._groups, n = e._groups, i = t.length, o = n.length, r = Math.min(i, o), s = new Array(i), a = 0; a < r; ++a)
    for (var l = t[a], c = n[a], u = l.length, d = s[a] = new Array(u), p, h = 0; h < u; ++h)
      (p = l[h] || c[h]) && (d[h] = p);
  for (; a < i; ++a)
    s[a] = t[a];
  return new ln(s, this._parents, this._name, this._id);
}
function ED(e) {
  return (e + "").trim().split(/^|\s+/).every(function(t) {
    var n = t.indexOf(".");
    return n >= 0 && (t = t.slice(0, n)), !t || t === "start";
  });
}
function xD(e, t, n) {
  var i, o, r = ED(t) ? Cu : Xt;
  return function() {
    var s = r(this, e), a = s.on;
    a !== i && (o = (i = a).copy()).on(t, n), s.on = o;
  };
}
function SD(e, t) {
  var n = this._id;
  return arguments.length < 2 ? At(this.node(), n).on.on(e) : this.each(xD(n, e, t));
}
function CD(e) {
  return function() {
    var t = this.parentNode;
    for (var n in this.__transition) if (+n !== e) return;
    t && t.removeChild(this);
  };
}
function ND() {
  return this.on("end.remove", CD(this._id));
}
function ID(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = $u(e));
  for (var i = this._groups, o = i.length, r = new Array(o), s = 0; s < o; ++s)
    for (var a = i[s], l = a.length, c = r[s] = new Array(l), u, d, p = 0; p < l; ++p)
      (u = a[p]) && (d = e.call(u, u.__data__, p, a)) && ("__data__" in u && (d.__data__ = u.__data__), c[p] = d, ds(c[p], t, n, p, c, At(u, n)));
  return new ln(r, this._parents, t, n);
}
function MD(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = Dv(e));
  for (var i = this._groups, o = i.length, r = [], s = [], a = 0; a < o; ++a)
    for (var l = i[a], c = l.length, u, d = 0; d < c; ++d)
      if (u = l[d]) {
        for (var p = e.call(u, u.__data__, d, l), h, y = At(u, n), b = 0, m = p.length; b < m; ++b)
          (h = p[b]) && ds(h, t, n, b, p, y);
        r.push(p), s.push(u);
      }
  return new ln(r, s, t, n);
}
var TD = wi.prototype.constructor;
function OD() {
  return new TD(this._groups, this._parents);
}
function AD(e, t) {
  var n, i, o;
  return function() {
    var r = uo(this, e), s = (this.style.removeProperty(e), uo(this, e));
    return r === s ? null : r === n && s === i ? o : o = t(n = r, i = s);
  };
}
function og(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function RD(e, t, n) {
  var i, o = n + "", r;
  return function() {
    var s = uo(this, e);
    return s === o ? null : s === i ? r : r = t(i = s, n);
  };
}
function DD(e, t, n) {
  var i, o, r;
  return function() {
    var s = uo(this, e), a = n(this), l = a + "";
    return a == null && (l = a = (this.style.removeProperty(e), uo(this, e))), s === l ? null : s === i && l === o ? r : (o = l, r = t(i = s, a));
  };
}
function PD(e, t) {
  var n, i, o, r = "style." + t, s = "end." + r, a;
  return function() {
    var l = Xt(this, e), c = l.on, u = l.value[r] == null ? a || (a = og(t)) : void 0;
    (c !== n || o !== u) && (i = (n = c).copy()).on(s, o = u), l.on = i;
  };
}
function LD(e, t, n) {
  var i = (e += "") == "transform" ? LR : ng;
  return t == null ? this.styleTween(e, AD(e, i)).on("end.style." + e, og(e)) : typeof t == "function" ? this.styleTween(e, DD(e, i, Nu(this, "style." + e, t))).each(PD(this._id, e)) : this.styleTween(e, RD(e, i, t), n).on("end.style." + e, null);
}
function BD(e, t, n) {
  return function(i) {
    this.style.setProperty(e, t.call(this, i), n);
  };
}
function VD(e, t, n) {
  var i, o;
  function r() {
    var s = t.apply(this, arguments);
    return s !== o && (i = (o = s) && BD(e, s, n)), i;
  }
  return r._value = t, r;
}
function FD(e, t, n) {
  var i = "style." + (e += "");
  if (arguments.length < 2) return (i = this.tween(i)) && i._value;
  if (t == null) return this.tween(i, null);
  if (typeof t != "function") throw new Error();
  return this.tween(i, VD(e, t, n ?? ""));
}
function zD(e) {
  return function() {
    this.textContent = e;
  };
}
function HD(e) {
  return function() {
    var t = e(this);
    this.textContent = t ?? "";
  };
}
function UD(e) {
  return this.tween("text", typeof e == "function" ? HD(Nu(this, "text", e)) : zD(e == null ? "" : e + ""));
}
function qD(e) {
  return function(t) {
    this.textContent = e.call(this, t);
  };
}
function WD(e) {
  var t, n;
  function i() {
    var o = e.apply(this, arguments);
    return o !== n && (t = (n = o) && qD(o)), t;
  }
  return i._value = e, i;
}
function jD(e) {
  var t = "text";
  if (arguments.length < 1) return (t = this.tween(t)) && t._value;
  if (e == null) return this.tween(t, null);
  if (typeof e != "function") throw new Error();
  return this.tween(t, WD(e));
}
function GD() {
  for (var e = this._name, t = this._id, n = ig(), i = this._groups, o = i.length, r = 0; r < o; ++r)
    for (var s = i[r], a = s.length, l, c = 0; c < a; ++c)
      if (l = s[c]) {
        var u = At(l, t);
        ds(l, e, n, c, s, {
          time: u.time + u.delay + u.duration,
          delay: 0,
          duration: u.duration,
          ease: u.ease
        });
      }
  return new ln(i, this._parents, e, n);
}
function YD() {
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
var XD = 0;
function ln(e, t, n, i) {
  this._groups = e, this._parents = t, this._name = n, this._id = i;
}
function ig() {
  return ++XD;
}
var Jt = wi.prototype;
ln.prototype = {
  constructor: ln,
  select: ID,
  selectAll: MD,
  selectChild: Jt.selectChild,
  selectChildren: Jt.selectChildren,
  filter: _D,
  merge: $D,
  selection: OD,
  transition: GD,
  call: Jt.call,
  nodes: Jt.nodes,
  node: Jt.node,
  size: Jt.size,
  empty: Jt.empty,
  each: Jt.each,
  on: SD,
  attr: sD,
  attrTween: dD,
  style: LD,
  styleTween: FD,
  text: UD,
  textTween: jD,
  remove: ND,
  tween: QR,
  delay: hD,
  duration: mD,
  ease: wD,
  easeVarying: kD,
  end: YD,
  [Symbol.iterator]: Jt[Symbol.iterator]
};
function KD(e) {
  return ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
}
var ZD = {
  time: null,
  // Set on use.
  delay: 0,
  duration: 250,
  ease: KD
};
function JD(e, t) {
  for (var n; !(n = e.__transition) || !(n = n[t]); )
    if (!(e = e.parentNode))
      throw new Error(`transition ${t} not found`);
  return n;
}
function QD(e) {
  var t, n;
  e instanceof ln ? (t = e._id, e = e._name) : (t = ig(), (n = ZD).time = Su(), e = e == null ? null : e + "");
  for (var i = this._groups, o = i.length, r = 0; r < o; ++r)
    for (var s = i[r], a = s.length, l, c = 0; c < a; ++c)
      (l = s[c]) && ds(l, e, t, c, s, n || JD(l, t));
  return new ln(i, this._parents, e, t);
}
wi.prototype.interrupt = KR;
wi.prototype.transition = QD;
const Yi = (e) => () => e;
function e3(e, {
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
var Iu = new nn(1, 0, 0);
nn.prototype;
function Wa(e) {
  e.stopImmediatePropagation();
}
function Co(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function t3(e) {
  return (!e.ctrlKey || e.type === "wheel") && !e.button;
}
function n3() {
  var e = this;
  return e instanceof SVGElement ? (e = e.ownerSVGElement || e, e.hasAttribute("viewBox") ? (e = e.viewBox.baseVal, [[e.x, e.y], [e.x + e.width, e.y + e.height]]) : [[0, 0], [e.width.baseVal.value, e.height.baseVal.value]]) : [[0, 0], [e.clientWidth, e.clientHeight]];
}
function Mf() {
  return this.__zoom || Iu;
}
function o3(e) {
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * (e.ctrlKey ? 10 : 1);
}
function i3() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function r3(e, t, n) {
  var i = e.invertX(t[0][0]) - n[0][0], o = e.invertX(t[1][0]) - n[1][0], r = e.invertY(t[0][1]) - n[0][1], s = e.invertY(t[1][1]) - n[1][1];
  return e.translate(
    o > i ? (i + o) / 2 : Math.min(0, i) || Math.max(0, o),
    s > r ? (r + s) / 2 : Math.min(0, r) || Math.max(0, s)
  );
}
function s3() {
  var e = t3, t = n3, n = r3, i = o3, o = i3, r = [0, 1 / 0], s = [[-1 / 0, -1 / 0], [1 / 0, 1 / 0]], a = 250, l = HR, c = _u("start", "zoom", "end"), u, d, p, h = 500, y = 150, b = 0, m = 10;
  function x(k) {
    k.property("__zoom", Mf).on("wheel.zoom", M, { passive: !1 }).on("mousedown.zoom", D).on("dblclick.zoom", R).filter(o).on("touchstart.zoom", V).on("touchmove.zoom", T).on("touchend.zoom touchcancel.zoom", Z).style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  x.transform = function(k, I, E, A) {
    var P = k.selection ? k.selection() : k;
    P.property("__zoom", Mf), k !== P ? C(k, I, E, A) : P.interrupt().each(function() {
      _(this, arguments).event(A).start().zoom(null, typeof I == "function" ? I.apply(this, arguments) : I).end();
    });
  }, x.scaleBy = function(k, I, E, A) {
    x.scaleTo(k, function() {
      var P = this.__zoom.k, q = typeof I == "function" ? I.apply(this, arguments) : I;
      return P * q;
    }, E, A);
  }, x.scaleTo = function(k, I, E, A) {
    x.transform(k, function() {
      var P = t.apply(this, arguments), q = this.__zoom, J = E == null ? g(P) : typeof E == "function" ? E.apply(this, arguments) : E, le = q.invert(J), de = typeof I == "function" ? I.apply(this, arguments) : I;
      return n($(S(q, de), J, le), P, s);
    }, E, A);
  }, x.translateBy = function(k, I, E, A) {
    x.transform(k, function() {
      return n(this.__zoom.translate(
        typeof I == "function" ? I.apply(this, arguments) : I,
        typeof E == "function" ? E.apply(this, arguments) : E
      ), t.apply(this, arguments), s);
    }, null, A);
  }, x.translateTo = function(k, I, E, A, P) {
    x.transform(k, function() {
      var q = t.apply(this, arguments), J = this.__zoom, le = A == null ? g(q) : typeof A == "function" ? A.apply(this, arguments) : A;
      return n(Iu.translate(le[0], le[1]).scale(J.k).translate(
        typeof I == "function" ? -I.apply(this, arguments) : -I,
        typeof E == "function" ? -E.apply(this, arguments) : -E
      ), q, s);
    }, A, P);
  };
  function S(k, I) {
    return I = Math.max(r[0], Math.min(r[1], I)), I === k.k ? k : new nn(I, k.x, k.y);
  }
  function $(k, I, E) {
    var A = I[0] - E[0] * k.k, P = I[1] - E[1] * k.k;
    return A === k.x && P === k.y ? k : new nn(k.k, A, P);
  }
  function g(k) {
    return [(+k[0][0] + +k[1][0]) / 2, (+k[0][1] + +k[1][1]) / 2];
  }
  function C(k, I, E, A) {
    k.on("start.zoom", function() {
      _(this, arguments).event(A).start();
    }).on("interrupt.zoom end.zoom", function() {
      _(this, arguments).event(A).end();
    }).tween("zoom", function() {
      var P = this, q = arguments, J = _(P, q).event(A), le = t.apply(P, q), de = E == null ? g(le) : typeof E == "function" ? E.apply(P, q) : E, ee = Math.max(le[1][0] - le[0][0], le[1][1] - le[0][1]), oe = P.__zoom, ne = typeof I == "function" ? I.apply(P, q) : I, Q = l(oe.invert(de).concat(ee / oe.k), ne.invert(de).concat(ee / ne.k));
      return function(K) {
        if (K === 1) K = ne;
        else {
          var F = Q(K), se = ee / F[2];
          K = new nn(se, de[0] - F[0] * se, de[1] - F[1] * se);
        }
        J.zoom(null, K);
      };
    });
  }
  function _(k, I, E) {
    return !E && k.__zooming || new L(k, I);
  }
  function L(k, I) {
    this.that = k, this.args = I, this.active = 0, this.sourceEvent = null, this.extent = t.apply(k, I), this.taps = 0;
  }
  L.prototype = {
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
      var I = kn(this.that).datum();
      c.call(
        k,
        this.that,
        new e3(k, {
          sourceEvent: this.sourceEvent,
          target: x,
          transform: this.that.__zoom,
          dispatch: c
        }),
        I
      );
    }
  };
  function M(k, ...I) {
    if (!e.apply(this, arguments)) return;
    var E = _(this, I).event(k), A = this.__zoom, P = Math.max(r[0], Math.min(r[1], A.k * Math.pow(2, i.apply(this, arguments)))), q = mn(k);
    if (E.wheel)
      (E.mouse[0][0] !== q[0] || E.mouse[0][1] !== q[1]) && (E.mouse[1] = A.invert(E.mouse[0] = q)), clearTimeout(E.wheel);
    else {
      if (A.k === P) return;
      E.mouse = [q, A.invert(q)], cr(this), E.start();
    }
    Co(k), E.wheel = setTimeout(J, y), E.zoom("mouse", n($(S(A, P), E.mouse[0], E.mouse[1]), E.extent, s));
    function J() {
      E.wheel = null, E.end();
    }
  }
  function D(k, ...I) {
    if (p || !e.apply(this, arguments)) return;
    var E = k.currentTarget, A = _(this, I, !0).event(k), P = kn(k.view).on("mousemove.zoom", de, !0).on("mouseup.zoom", ee, !0), q = mn(k, E), J = k.clientX, le = k.clientY;
    vR(k.view), Wa(k), A.mouse = [q, this.__zoom.invert(q)], cr(this), A.start();
    function de(oe) {
      if (Co(oe), !A.moved) {
        var ne = oe.clientX - J, Q = oe.clientY - le;
        A.moved = ne * ne + Q * Q > b;
      }
      A.event(oe).zoom("mouse", n($(A.that.__zoom, A.mouse[0] = mn(oe, E), A.mouse[1]), A.extent, s));
    }
    function ee(oe) {
      P.on("mousemove.zoom mouseup.zoom", null), gR(oe.view, A.moved), Co(oe), A.event(oe).end();
    }
  }
  function R(k, ...I) {
    if (e.apply(this, arguments)) {
      var E = this.__zoom, A = mn(k.changedTouches ? k.changedTouches[0] : k, this), P = E.invert(A), q = E.k * (k.shiftKey ? 0.5 : 2), J = n($(S(E, q), A, P), t.apply(this, I), s);
      Co(k), a > 0 ? kn(this).transition().duration(a).call(C, J, A, k) : kn(this).call(x.transform, J, A, k);
    }
  }
  function V(k, ...I) {
    if (e.apply(this, arguments)) {
      var E = k.touches, A = E.length, P = _(this, I, k.changedTouches.length === A).event(k), q, J, le, de;
      for (Wa(k), J = 0; J < A; ++J)
        le = E[J], de = mn(le, this), de = [de, this.__zoom.invert(de), le.identifier], P.touch0 ? !P.touch1 && P.touch0[2] !== de[2] && (P.touch1 = de, P.taps = 0) : (P.touch0 = de, q = !0, P.taps = 1 + !!u);
      u && (u = clearTimeout(u)), q && (P.taps < 2 && (d = de[0], u = setTimeout(function() {
        u = null;
      }, h)), cr(this), P.start());
    }
  }
  function T(k, ...I) {
    if (this.__zooming) {
      var E = _(this, I).event(k), A = k.changedTouches, P = A.length, q, J, le, de;
      for (Co(k), q = 0; q < P; ++q)
        J = A[q], le = mn(J, this), E.touch0 && E.touch0[2] === J.identifier ? E.touch0[0] = le : E.touch1 && E.touch1[2] === J.identifier && (E.touch1[0] = le);
      if (J = E.that.__zoom, E.touch1) {
        var ee = E.touch0[0], oe = E.touch0[1], ne = E.touch1[0], Q = E.touch1[1], K = (K = ne[0] - ee[0]) * K + (K = ne[1] - ee[1]) * K, F = (F = Q[0] - oe[0]) * F + (F = Q[1] - oe[1]) * F;
        J = S(J, Math.sqrt(K / F)), le = [(ee[0] + ne[0]) / 2, (ee[1] + ne[1]) / 2], de = [(oe[0] + Q[0]) / 2, (oe[1] + Q[1]) / 2];
      } else if (E.touch0) le = E.touch0[0], de = E.touch0[1];
      else return;
      E.zoom("touch", n($(J, le, de), E.extent, s));
    }
  }
  function Z(k, ...I) {
    if (this.__zooming) {
      var E = _(this, I).event(k), A = k.changedTouches, P = A.length, q, J;
      for (Wa(k), p && clearTimeout(p), p = setTimeout(function() {
        p = null;
      }, h), q = 0; q < P; ++q)
        J = A[q], E.touch0 && E.touch0[2] === J.identifier ? delete E.touch0 : E.touch1 && E.touch1[2] === J.identifier && delete E.touch1;
      if (E.touch1 && !E.touch0 && (E.touch0 = E.touch1, delete E.touch1), E.touch0) E.touch0[1] = this.__zoom.invert(E.touch0[0]);
      else if (E.end(), E.taps === 2 && (J = mn(J, this), Math.hypot(d[0] - J[0], d[1] - J[1]) < m)) {
        var le = kn(this).on("dblclick.zoom");
        le && le.apply(this, arguments);
      }
    }
  }
  return x.wheelDelta = function(k) {
    return arguments.length ? (i = typeof k == "function" ? k : Yi(+k), x) : i;
  }, x.filter = function(k) {
    return arguments.length ? (e = typeof k == "function" ? k : Yi(!!k), x) : e;
  }, x.touchable = function(k) {
    return arguments.length ? (o = typeof k == "function" ? k : Yi(!!k), x) : o;
  }, x.extent = function(k) {
    return arguments.length ? (t = typeof k == "function" ? k : Yi([[+k[0][0], +k[0][1]], [+k[1][0], +k[1][1]]]), x) : t;
  }, x.scaleExtent = function(k) {
    return arguments.length ? (r[0] = +k[0], r[1] = +k[1], x) : [r[0], r[1]];
  }, x.translateExtent = function(k) {
    return arguments.length ? (s[0][0] = +k[0][0], s[1][0] = +k[1][0], s[0][1] = +k[0][1], s[1][1] = +k[1][1], x) : [[s[0][0], s[0][1]], [s[1][0], s[1][1]]];
  }, x.constrain = function(k) {
    return arguments.length ? (n = k, x) : n;
  }, x.duration = function(k) {
    return arguments.length ? (a = +k, x) : a;
  }, x.interpolate = function(k) {
    return arguments.length ? (l = k, x) : l;
  }, x.on = function() {
    var k = c.on.apply(c, arguments);
    return k === c ? x : k;
  }, x.clickDistance = function(k) {
    return arguments.length ? (b = (k = +k) * k, x) : Math.sqrt(b);
  }, x.tapDistance = function(k) {
    return arguments.length ? (m = +k, x) : m;
  }, x;
}
const rg = Symbol("MiniMapSlots"), a3 = ["id", "x", "y", "rx", "ry", "width", "height", "fill", "stroke", "stroke-width", "shape-rendering"], l3 = {
  name: "MiniMapNode",
  compatConfig: { MODE: 3 },
  inheritAttrs: !1
}, u3 = /* @__PURE__ */ Ce({
  ...l3,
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
    const n = e, i = Tt(rg), o = Al(), r = Pe(() => o.style ?? {});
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
    return (d, p) => !d.hidden && d.dimensions.width !== 0 && d.dimensions.height !== 0 ? (w(), N(ce, { key: 0 }, [
      f(i)[`node-${n.type}`] ? (w(), ue(bn(f(i)[`node-${n.type}`]), lw(Fo({ key: 0 }, { ...n, ...d.$attrs })), null, 16)) : (w(), N("rect", Fo({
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
      }), null, 16, a3))
    ], 64)) : Y("", !0);
  }
}), c3 = ["width", "height", "viewBox", "aria-labelledby"], d3 = ["id"], f3 = ["d", "fill", "stroke", "stroke-width"], p3 = {
  name: "MiniMap",
  compatConfig: { MODE: 3 }
}, h3 = /* @__PURE__ */ Ce({
  ...p3,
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
    const n = Wf(), i = Al(), o = 200, r = 150, { id: s, edges: a, viewport: l, translateExtent: c, dimensions: u, emits: d, d3Selection: p, d3Zoom: h, getNodesInitialized: y } = He(), b = G();
    rn(rg, n);
    const m = Pe(() => {
      var P;
      return e.width ?? ((P = i.style) == null ? void 0 : P.width) ?? o;
    }), x = Pe(() => {
      var P;
      return e.height ?? ((P = i.style) == null ? void 0 : P.height) ?? r;
    }), S = typeof window > "u" || window.chrome ? "crispEdges" : "geometricPrecision", $ = W(() => typeof e.nodeColor == "string" ? () => e.nodeColor : e.nodeColor), g = W(
      () => typeof e.nodeStrokeColor == "string" ? () => e.nodeStrokeColor : e.nodeStrokeColor
    ), C = W(
      () => typeof e.nodeClassName == "string" ? () => e.nodeClassName : typeof e.nodeClassName == "function" ? e.nodeClassName : () => ""
    ), _ = W(() => nu(y.value.filter((P) => !P.hidden))), L = W(() => ({
      x: -l.value.x / l.value.zoom,
      y: -l.value.y / l.value.zoom,
      width: u.value.width / l.value.zoom,
      height: u.value.height / l.value.zoom
    })), M = W(
      () => y.value && y.value.length ? Cx(_.value, L.value) : L.value
    ), D = W(() => {
      const P = M.value.width / m.value, q = M.value.height / x.value;
      return Math.max(P, q);
    }), R = W(() => {
      const P = D.value * m.value, q = D.value * x.value, J = e.offsetScale * D.value;
      return {
        offset: J,
        x: M.value.x - (P - M.value.width) / 2 - J,
        y: M.value.y - (q - M.value.height) / 2 - J,
        width: P + J * 2,
        height: q + J * 2
      };
    }), V = W(() => !R.value.x || !R.value.y ? "" : `
    M${R.value.x - R.value.offset},${R.value.y - R.value.offset}
    h${R.value.width + R.value.offset * 2}
    v${R.value.height + R.value.offset * 2}
    h${-R.value.width - R.value.offset * 2}z
    M${L.value.x + e.maskBorderRadius},${L.value.y}
    h${L.value.width - 2 * e.maskBorderRadius}
    a${e.maskBorderRadius},${e.maskBorderRadius} 0 0 1 ${e.maskBorderRadius},${e.maskBorderRadius}
    v${L.value.height - 2 * e.maskBorderRadius}
    a${e.maskBorderRadius},${e.maskBorderRadius} 0 0 1 -${e.maskBorderRadius},${e.maskBorderRadius}
    h${-(L.value.width - 2 * e.maskBorderRadius)}
    a${e.maskBorderRadius},${e.maskBorderRadius} 0 0 1 -${e.maskBorderRadius},-${e.maskBorderRadius}
    v${-(L.value.height - 2 * e.maskBorderRadius)}
    a${e.maskBorderRadius},${e.maskBorderRadius} 0 0 1 ${e.maskBorderRadius},-${e.maskBorderRadius}z`);
    Gf(
      (P) => {
        if (b.value) {
          const q = kn(b.value), J = (ee) => {
            if (ee.sourceEvent.type !== "wheel" || !p.value || !h.value)
              return;
            const oe = ee.sourceEvent.ctrlKey && ni() ? 10 : 1, ne = -ee.sourceEvent.deltaY * (ee.sourceEvent.deltaMode === 1 ? 0.05 : ee.sourceEvent.deltaMode ? 1 : 2e-3) * e.zoomStep, Q = l.value.zoom * 2 ** (ne * oe);
            h.value.scaleTo(p.value, Q);
          }, le = (ee) => {
            if (ee.sourceEvent.type !== "mousemove" || !p.value || !h.value)
              return;
            const oe = D.value * Math.max(1, l.value.zoom) * (e.inversePan ? -1 : 1), ne = {
              x: l.value.x - ee.sourceEvent.movementX * oe,
              y: l.value.y - ee.sourceEvent.movementY * oe
            }, Q = [
              [0, 0],
              [u.value.width, u.value.height]
            ], K = Iu.translate(ne.x, ne.y).scale(l.value.zoom), F = h.value.constrain()(K, Q, c.value);
            h.value.transform(p.value, F);
          }, de = s3().wheelDelta((ee) => cl(ee) * (e.zoomStep / 10)).on("zoom", e.pannable ? le : () => {
          }).on("zoom.wheel", e.zoomable ? J : () => {
          });
          q.call(de), P(() => {
            q.on("zoom", null);
          });
        }
      },
      { flush: "post" }
    );
    function T(P) {
      const [q, J] = mn(P);
      t("click", { event: P, position: { x: q, y: J } });
    }
    function Z(P, q) {
      const J = { event: P, node: q, connectedEdges: Mn([q], a.value) };
      d.miniMapNodeClick(J), t("nodeClick", J);
    }
    function k(P, q) {
      const J = { event: P, node: q, connectedEdges: Mn([q], a.value) };
      d.miniMapNodeDoubleClick(J), t("nodeDblclick", J);
    }
    function I(P, q) {
      const J = { event: P, node: q, connectedEdges: Mn([q], a.value) };
      d.miniMapNodeMouseEnter(J), t("nodeMouseenter", J);
    }
    function E(P, q) {
      const J = { event: P, node: q, connectedEdges: Mn([q], a.value) };
      d.miniMapNodeMouseMove(J), t("nodeMousemove", J);
    }
    function A(P, q) {
      const J = { event: P, node: q, connectedEdges: Mn([q], a.value) };
      d.miniMapNodeMouseLeave(J), t("nodeMouseleave", J);
    }
    return (P, q) => (w(), ue(f(Eh), {
      position: P.position,
      class: _e(["vue-flow__minimap", { pannable: P.pannable, zoomable: P.zoomable }])
    }, {
      default: ae(() => [
        (w(), N("svg", {
          ref_key: "el",
          ref: b,
          width: m.value,
          height: x.value,
          viewBox: [R.value.x, R.value.y, R.value.width, R.value.height].join(" "),
          role: "img",
          "aria-labelledby": `vue-flow__minimap-${f(s)}`,
          onClick: T
        }, [
          P.ariaLabel ? (w(), N("title", {
            key: 0,
            id: `vue-flow__minimap-${f(s)}`
          }, j(P.ariaLabel), 9, d3)) : Y("", !0),
          (w(!0), N(ce, null, Me(f(y), (J) => (w(), ue(u3, {
            id: J.id,
            key: J.id,
            f: "",
            position: J.computedPosition,
            dimensions: J.dimensions,
            selected: J.selected,
            dragging: J.dragging,
            style: Ge(J.style),
            class: _e(C.value(J)),
            color: $.value(J),
            "border-radius": P.nodeBorderRadius,
            "stroke-color": g.value(J),
            "stroke-width": P.nodeStrokeWidth,
            "shape-rendering": f(S),
            type: J.type,
            hidden: J.hidden,
            onClick: (le) => Z(le, J),
            onDblclick: (le) => k(le, J),
            onMouseenter: (le) => I(le, J),
            onMousemove: (le) => E(le, J),
            onMouseleave: (le) => A(le, J)
          }, null, 8, ["id", "position", "dimensions", "selected", "dragging", "style", "class", "color", "border-radius", "stroke-color", "stroke-width", "shape-rendering", "type", "hidden", "onClick", "onDblclick", "onMouseenter", "onMousemove", "onMouseleave"]))), 128)),
          v("path", {
            class: "vue-flow__minimap-mask",
            d: V.value,
            fill: P.maskColor,
            stroke: P.maskStrokeColor,
            "stroke-width": P.maskStrokeWidth,
            "fill-rule": "evenodd"
          }, null, 8, f3)
        ], 8, c3))
      ]),
      _: 1
    }, 8, ["position", "class"]));
  }
}), v3 = {
  id: "workflow-step-palette",
  class: "wf-palette"
}, g3 = { class: "wf-palette-scroll" }, m3 = {
  key: 0,
  class: "wf-palette-loading"
}, y3 = ["id"], w3 = { class: "wf-palette-ico wf-palette-ico--note" }, b3 = { class: "wf-palette-ico wf-palette-ico--note" }, k3 = { class: "wf-palette-count" }, _3 = ["id"], $3 = { class: "wf-palette-count" }, E3 = { class: "wf-palette-item-body" }, x3 = { class: "wf-palette-item-t" }, S3 = {
  key: 0,
  class: "wf-palette-item-s"
}, C3 = /* @__PURE__ */ Ce({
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
    const l = W(() => WT(n.items, o.value, vw));
    function c($) {
      const g = new Set(r.value);
      g.has($) ? g.delete($) : g.add($), r.value = g;
    }
    function u($) {
      return `palette-group-${$.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
    }
    const d = G(/* @__PURE__ */ new Set());
    function p($, g) {
      return `${$}::${g}`;
    }
    function h($, g) {
      return s.value || d.value.has(p($, g));
    }
    function y($, g) {
      const C = p($, g), _ = new Set(d.value);
      _.has(C) ? _.delete(C) : _.add(C), d.value = _;
    }
    function b($) {
      if ($.items.length < zT)
        return $.items.map((C) => ({ kind: "item", key: C.paletteId, item: C }));
      const g = [];
      for (const C of UT($.items)) {
        const _ = h($.cat, C.module);
        if (g.push({ kind: "sub", key: `s:${C.module}`, module: C.module, count: C.items.length, open: _ }), _) for (const L of C.items) g.push({ kind: "item", key: `${C.module}:${L.paletteId}`, item: L });
      }
      return g;
    }
    function m($, g) {
      $.dataTransfer && ($.dataTransfer.setData("application/wf-item", g.paletteId), $.dataTransfer.effectAllowed = "copy");
    }
    function x($) {
      $.dataTransfer && ($.dataTransfer.setData("application/wf-item", "note:new"), $.dataTransfer.effectAllowed = "copy");
    }
    function S($) {
      $.dataTransfer && ($.dataTransfer.setData("application/wf-item", "frame:new"), $.dataTransfer.effectAllowed = "copy");
    }
    return ($, g) => (w(), N("div", v3, [
      B(f(rp), { class: "wf-palette-search" }, {
        default: ae(() => [
          B(f(sp), null, {
            default: ae(() => [
              B(f(re), {
                icon: "tabler:search",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }),
          B(f(ct), {
            modelValue: o.value,
            "onUpdate:modelValue": g[0] || (g[0] = (C) => o.value = C),
            type: "text",
            placeholder: "Search steps  (⌘K)",
            "aria-label": "Search steps"
          }, null, 8, ["modelValue"])
        ]),
        _: 1
      }),
      v("div", g3, [
        e.loading ? (w(), N("div", m3, [
          B(f(xt), {
            class: "wf-status-spinner",
            "stroke-width": "4",
            "aria-label": "Loading catalog"
          }),
          g[3] || (g[3] = v("span", null, "Loading the catalog…", -1))
        ])) : Y("", !0),
        (w(!0), N(ce, null, Me(e.loading ? [] : l.value, (C) => (w(), N("div", {
          key: C.cat,
          class: "wf-palette-group"
        }, [
          C.cat === "Notes" ? (w(), N(ce, { key: 0 }, [
            B(f(we), {
              class: "wf-palette-cat",
              severity: "secondary",
              text: "",
              "aria-expanded": a(C.cat),
              "aria-controls": u(C.cat),
              onClick: (_) => c(C.cat)
            }, {
              default: ae(() => [
                B(f(re), {
                  icon: a(C.cat) ? "tabler:chevron-down" : "tabler:chevron-right",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                g[4] || (g[4] = v("span", null, "Notes", -1))
              ]),
              _: 2
            }, 1032, ["aria-expanded", "aria-controls", "onClick"]),
            a(C.cat) ? (w(), N("div", {
              key: 0,
              id: u(C.cat)
            }, [
              B(f(we), {
                class: "wf-palette-item",
                severity: "secondary",
                text: "",
                draggable: "true",
                onClick: g[1] || (g[1] = (_) => i("place-note")),
                onDragstart: x
              }, {
                default: ae(() => [
                  v("span", w3, [
                    B(f(re), {
                      icon: "tabler:note",
                      "aria-hidden": "true"
                    })
                  ]),
                  g[5] || (g[5] = v("span", { class: "wf-palette-item-body" }, [
                    v("span", { class: "wf-palette-item-t" }, "Sticky Note"),
                    v("span", { class: "wf-palette-item-s" }, "Annotate the canvas")
                  ], -1))
                ]),
                _: 1
              }),
              a(C.cat) ? (w(), ue(f(we), {
                key: 0,
                class: "wf-palette-item",
                severity: "secondary",
                text: "",
                draggable: "true",
                onClick: g[2] || (g[2] = (_) => i("place-frame")),
                onDragstart: S
              }, {
                default: ae(() => [
                  v("span", b3, [
                    B(f(re), {
                      icon: "tabler:box",
                      "aria-hidden": "true"
                    })
                  ]),
                  g[6] || (g[6] = v("span", { class: "wf-palette-item-body" }, [
                    v("span", { class: "wf-palette-item-t" }, "Frame"),
                    v("span", { class: "wf-palette-item-s" }, "Group nodes in a colored region")
                  ], -1))
                ]),
                _: 1
              })) : Y("", !0)
            ], 8, y3)) : Y("", !0)
          ], 64)) : (w(), N(ce, { key: 1 }, [
            B(f(we), {
              class: "wf-palette-cat",
              severity: "secondary",
              text: "",
              "aria-expanded": a(C.cat),
              "aria-controls": u(C.cat),
              onClick: (_) => c(C.cat)
            }, {
              default: ae(() => [
                B(f(re), {
                  icon: a(C.cat) ? "tabler:chevron-down" : "tabler:chevron-right",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                v("span", null, j(C.cat), 1),
                v("span", k3, j(C.items.length), 1)
              ]),
              _: 2
            }, 1032, ["aria-expanded", "aria-controls", "onClick"]),
            a(C.cat) ? (w(), N("div", {
              key: 0,
              id: u(C.cat)
            }, [
              (w(!0), N(ce, null, Me(b(C), (_) => (w(), N(ce, {
                key: _.key
              }, [
                _.kind === "sub" ? (w(), ue(f(we), {
                  key: 0,
                  class: "wf-palette-subcat",
                  severity: "secondary",
                  text: "",
                  "aria-expanded": _.open,
                  onClick: (L) => y(C.cat, _.module)
                }, {
                  default: ae(() => [
                    B(f(re), {
                      icon: _.open ? "tabler:chevron-down" : "tabler:chevron-right",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"]),
                    v("span", null, j(_.module), 1),
                    v("span", $3, j(_.count), 1)
                  ]),
                  _: 2
                }, 1032, ["aria-expanded", "onClick"])) : (w(), ue(f(we), {
                  key: 1,
                  class: "wf-palette-item",
                  severity: "secondary",
                  text: "",
                  draggable: "true",
                  onClick: (L) => i("place", _.item),
                  onDragstart: (L) => m(L, _.item)
                }, {
                  default: ae(() => [
                    v("span", {
                      class: _e(["wf-palette-ico", `wf-palette-ico--${_.item.kind}`])
                    }, [
                      B(f(re), {
                        icon: _.item.icon,
                        "aria-hidden": "true"
                      }, null, 8, ["icon"])
                    ], 2),
                    v("span", E3, [
                      v("span", x3, j(_.item.title), 1),
                      _.item.subtitle ? (w(), N("span", S3, j(_.item.subtitle), 1)) : Y("", !0)
                    ])
                  ]),
                  _: 2
                }, 1032, ["onClick", "onDragstart"]))
              ], 64))), 128))
            ], 8, _3)) : Y("", !0)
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
function N3(e) {
  return `flow-run-${(e || "run").replace(/[^a-zA-Z0-9._-]+/g, "-").replace(/^-|-$/g, "") || "run"}.redacted.json`;
}
const I3 = {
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
function M3(e, t = []) {
  const n = new Map(t.map((r) => [r.engine_node_id, r]));
  function i(r) {
    const s = /* @__PURE__ */ new Set();
    let a = n.get(r);
    for (; a && !s.has(a.engine_node_id); ) {
      s.add(a.engine_node_id);
      const l = a.title.trim();
      if (l && !lv(l)) return l;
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
    let l = I3[r.type] || "Activity recorded";
    if (r.type === "node.updated") {
      const c = typeof a.status == "string" ? a.status : "", u = Bw(c);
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
const T3 = {
  class: "wf-run-timeline",
  "aria-label": "Run timeline"
}, O3 = { class: "wf-run-section-h" }, A3 = {
  key: 0,
  class: "wf-panel-note"
}, R3 = {
  key: 2,
  class: "wf-panel-hint"
}, D3 = {
  key: 3,
  class: "wf-timeline-list"
}, P3 = ["title", "onClick"], L3 = { class: "wf-timeline-head" }, B3 = { class: "wf-timeline-type" }, V3 = { class: "wf-timeline-when" }, F3 = { class: "wf-timeline-outcome" }, z3 = {
  key: 1,
  class: "wf-timeline-static"
}, H3 = { class: "wf-timeline-head" }, U3 = { class: "wf-timeline-type" }, q3 = { class: "wf-timeline-when" }, W3 = { class: "wf-timeline-outcome" }, j3 = /* @__PURE__ */ Ce({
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
        const u = c ? 0 : a.value?.next_offset ?? 0, d = await Ww(n.workflowId, n.runId, 100, u);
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
    }), (c, u) => (w(), N("section", T3, [
      v("div", O3, [
        B(f(re), {
          icon: "tabler:timeline-event",
          "aria-hidden": "true"
        }),
        u[2] || (u[2] = v("span", null, "Timeline", -1))
      ]),
      u[5] || (u[5] = v("p", { class: "wf-panel-hint" }, "Steps and outcomes recorded for this run.", -1)),
      o.value ? (w(), N("div", A3, [
        B(f(xt), {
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
          B(f(we), {
            label: "Try again",
            link: "",
            size: "small",
            onClick: u[0] || (u[0] = (d) => l())
          })
        ]),
        _: 1
      })) : a.value?.events.length ? (w(), N("ol", D3, [
        (w(!0), N(ce, null, Me(f(M3)(a.value.events, e.nodeHeaders), (d) => (w(), N("li", {
          key: d.key,
          class: _e(["wf-timeline-event", { "is-link": !!d.defNodeId }])
        }, [
          d.defNodeId ? (w(), N("button", {
            key: 0,
            type: "button",
            class: "wf-timeline-btn",
            title: `Focus ${d.title} on canvas`,
            onClick: (p) => i("select-node", d.defNodeId)
          }, [
            v("div", L3, [
              v("span", B3, j(d.title), 1),
              B(f(re), {
                icon: "tabler:focus-2",
                class: "wf-timeline-go",
                "aria-hidden": "true"
              })
            ]),
            v("span", V3, j(f(jt)(d.occurredAt)), 1),
            v("p", F3, j(d.outcome), 1)
          ], 8, P3)) : (w(), N("div", z3, [
            v("div", H3, [
              v("span", U3, j(d.title), 1)
            ]),
            v("span", q3, j(f(jt)(d.occurredAt)), 1),
            v("p", W3, j(d.outcome), 1)
          ]))
        ], 2))), 128))
      ])) : (w(), N("p", R3, "No activity was recorded for this run.")),
      a.value?.next_offset != null ? (w(), ue(f(we), {
        key: 4,
        severity: "secondary",
        outlined: "",
        disabled: r.value,
        loading: r.value,
        onClick: u[1] || (u[1] = (d) => l(!1))
      }, {
        default: ae(() => [
          r.value ? Y("", !0) : (w(), ue(f(re), {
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
}), G3 = { class: "wf-panel wf-panel--run" }, Y3 = { class: "wf-panel-hdr wf-panel-hdr--run" }, X3 = { class: "wf-panel-how" }, K3 = { key: 0 }, Z3 = { class: "wf-run-actions" }, J3 = { class: "wf-run-actions" }, Q3 = {
  key: 2,
  class: "wf-panel-hint wf-run-select-hint"
}, eP = { class: "wf-panel-label" }, tP = {
  key: 0,
  class: "wf-run-status"
}, nP = {
  key: 0,
  class: "wf-run-timing"
}, oP = {
  key: 1,
  class: "wf-run-actions"
}, iP = {
  key: 2,
  class: "wf-panel-note"
}, rP = {
  key: 0,
  class: "wf-run-fail"
}, sP = { class: "wf-run-fail-h" }, aP = {
  key: 0,
  class: "wf-run-fail-code"
}, lP = {
  key: 1,
  class: "wf-run-fail-note"
}, uP = {
  key: 1,
  class: "wf-pin-bar"
}, cP = { class: "wf-pin-bar-txt" }, dP = { key: 0 }, fP = {
  key: 5,
  class: "wf-run-trace"
}, pP = { class: "wf-run-section-h" }, hP = { class: "wf-panel-hint" }, vP = {
  class: "wf-run-tool-list",
  "aria-label": "Tools called"
}, gP = { key: 0 }, mP = {
  key: 1,
  class: "wf-run-tool-id"
}, yP = {
  key: 6,
  class: "wf-panel-hint"
}, Tf = /* @__PURE__ */ Ce({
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
    function c(k) {
      return k && typeof k == "object" && !Array.isArray(k) ? k : {};
    }
    function u(k) {
      return typeof k == "string" ? k.trim() : "";
    }
    function d(k) {
      return u(c(k).registry_id);
    }
    function p(k) {
      const I = c(k);
      return a.value[d(k)] || u(I.title) || u(I.name) || "Tool";
    }
    function h(k) {
      return u(c(k).name);
    }
    async function y(k, I) {
      const E = [...new Set(k.flatMap((A) => A.toolCalls.map(d).filter(Boolean)))];
      if (E.length)
        try {
          const { data: A } = await fo.get(`/api/v1/agents/tools?ids=${encodeURIComponent(E.join(","))}`);
          if (I !== l) return;
          const P = {}, q = Array.isArray(A?.tools) ? A.tools : [];
          for (const J of q) {
            const le = u(J?.id), de = u(J?.title);
            le && de && (P[le] = de);
          }
          a.value = P;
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
          const E = await Ul(n.workflowId, n.run.run_id, I.id), A = op(E, {
            failed: n.nodeStatus === "failed",
            runError: n.run.error
          });
          if (k !== l) return;
          r.value = A, y(A.agentActions, k);
        } catch {
          s.value = "Couldn’t load this step’s data.";
        } finally {
          o.value = !1;
        }
      }
    }
    Ne(() => [n.run.run_id, n.node?.id, n.nodeStatus], b, { immediate: !0 }), je(() => {
      Wr("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
      });
    });
    const m = W(() => tt(n.node?.title, n.node?.ref) || "Step"), x = W(() => {
      const k = r.value?.timing.durationMs;
      return k != null ? zl(k) : "";
    }), S = W(() => {
      const k = r.value?.output;
      return k ?? (n.node?.kind === "finish" ? n.run.output ?? null : null);
    }), $ = W(() => {
      const k = r.value;
      return !!k && (k.input != null || S.value != null || k.error != null || k.agentActions.length > 0);
    }), g = W(() => {
      const k = n.run.step_data_retention_days, I = Date.parse(n.run.finished_at ?? "");
      return k != null && Number.isFinite(I) && Date.now() - I > k * 864e5;
    }), C = W(() => {
      const k = r.value;
      return k ? k.dataUnavailable || g.value && !$.value : !1;
    }), _ = W(() => S.value != null), L = W(() => Do(n.run.flow_ref?.version ?? 0)), M = G("overview"), D = G(!1), R = G("");
    function V(k) {
      const I = hr(k);
      return I === "ok" ? "success" : I === "error" ? "danger" : "info";
    }
    function T() {
      n.answerRoute && Xf.navigate(n.answerRoute);
    }
    async function Z() {
      if (!D.value) {
        D.value = !0, R.value = "";
        try {
          Xr(N3(n.run.run_id), await jw(n.workflowId, n.run.run_id));
        } catch {
          R.value = "Couldn’t download the run details. Try again.";
        } finally {
          D.value = !1;
        }
      }
    }
    return (k, I) => (w(), N("aside", G3, [
      B(f(we), {
        class: "wf-panel-close",
        text: "",
        rounded: "",
        severity: "secondary",
        title: "Close inspector",
        "aria-label": "Close inspector",
        onClick: I[0] || (I[0] = (E) => i("close"))
      }, {
        default: ae(() => [
          B(f(re), {
            icon: "tabler:x",
            "aria-hidden": "true"
          })
        ]),
        _: 1
      }),
      v("div", Y3, [
        B(f(re), {
          icon: "tabler:history",
          "aria-hidden": "true"
        }),
        I[6] || (I[6] = v("span", { class: "wf-panel-hdr-kind" }, "Viewing run", -1))
      ]),
      v("p", X3, [
        B(f($t), {
          class: "wf-run-status-tag",
          severity: V(f(Uo)(e.run)),
          value: f(io)(f(Uo)(e.run))
        }, null, 8, ["severity", "value"]),
        B(f($t), {
          class: "wf-run-version-tag",
          severity: L.value.kind === "published" ? "secondary" : "warn",
          value: L.value.label,
          title: L.value.title
        }, null, 8, ["severity", "value", "title"]),
        v("span", null, [
          me(" Run " + j(f(vr)(e.run.run_id)) + " · started " + j(f(jt)(e.run.started_at)), 1),
          e.run.finished_at ? (w(), N("span", K3, " · finished " + j(f(jt)(e.run.finished_at)), 1)) : Y("", !0),
          I[7] || (I[7] = me(". Read-only — nothing here can be edited.", -1))
        ])
      ]),
      v("div", Z3, [
        B(f(we), {
          severity: "secondary",
          outlined: "",
          onClick: I[1] || (I[1] = (E) => i("rerun"))
        }, {
          default: ae(() => [
            B(f(re), {
              icon: "tabler:refresh",
              "aria-hidden": "true"
            }),
            I[8] || (I[8] = v("span", null, "Re-run with same input", -1))
          ]),
          _: 1
        }),
        B(f(we), {
          severity: "secondary",
          outlined: "",
          onClick: I[2] || (I[2] = (E) => i("exit-run"))
        }, {
          default: ae(() => [
            B(f(re), {
              icon: "tabler:pencil",
              "aria-hidden": "true"
            }),
            I[9] || (I[9] = v("span", null, "Back to editing", -1))
          ]),
          _: 1
        })
      ]),
      v("div", J3, [
        B(f(we), {
          severity: "secondary",
          outlined: "",
          disabled: D.value,
          loading: D.value,
          onClick: Z
        }, {
          default: ae(() => [
            D.value ? Y("", !0) : (w(), ue(f(re), {
              key: 0,
              icon: "tabler:download",
              "aria-hidden": "true"
            })),
            I[10] || (I[10] = v("span", null, "Download run details", -1))
          ]),
          _: 1
        }, 8, ["disabled", "loading"])
      ]),
      R.value ? (w(), ue(f(Xe), {
        key: 0,
        severity: "error",
        closable: !1
      }, {
        default: ae(() => [
          me(j(R.value), 1)
        ]),
        _: 1
      })) : Y("", !0),
      B(f(eb), {
        value: M.value,
        "onUpdate:value": I[3] || (I[3] = (E) => M.value = E),
        class: "wf-run-tabs"
      }, {
        default: ae(() => [
          B(f(Qw), { "aria-label": "Run inspector sections" }, {
            default: ae(() => [
              B(f(rc), { value: "overview" }, {
                default: ae(() => [...I[11] || (I[11] = [
                  me("Overview", -1)
                ])]),
                _: 1
              }),
              B(f(rc), { value: "timeline" }, {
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
      M.value === "timeline" ? (w(), ue(j3, {
        key: 1,
        "workflow-id": e.workflowId,
        "run-id": e.run.run_id,
        "node-headers": e.nodeHeaders,
        onSelectNode: I[4] || (I[4] = (E) => i("select-node", E))
      }, null, 8, ["workflow-id", "run-id", "node-headers"])) : e.node ? (w(), N(ce, { key: 3 }, [
        v("div", eP, j(m.value), 1),
        e.nodeStatus ? (w(), N("p", tP, [
          B(f($t), {
            class: "wf-run-status-tag",
            severity: V(e.nodeStatus),
            value: f(io)(e.nodeStatus)
          }, null, 8, ["severity", "value"]),
          x.value ? (w(), N("span", nP, [
            B(f(re), {
              icon: "tabler:clock",
              "aria-hidden": "true"
            }),
            me(j(x.value), 1)
          ])) : Y("", !0)
        ])) : Y("", !0),
        e.nodeStatus === "awaiting" && e.answerRoute ? (w(), N("div", oP, [
          B(f(we), {
            size: "small",
            onClick: T
          }, {
            default: ae(() => [
              B(f(re), {
                icon: "tabler:inbox",
                "aria-hidden": "true"
              }),
              I[13] || (I[13] = v("span", null, "Answer in Inbox", -1))
            ]),
            _: 1
          })
        ])) : Y("", !0),
        o.value ? (w(), N("div", iP, [
          B(f(xt), {
            class: "wf-status-spinner",
            "stroke-width": "4",
            "aria-label": "Loading step data"
          }),
          I[14] || (I[14] = v("span", null, "Loading this step’s data…", -1))
        ])) : s.value ? (w(), ue(f(Xe), {
          key: 3,
          severity: "error",
          closable: !1
        }, {
          default: ae(() => [
            me(j(s.value), 1)
          ]),
          _: 1
        })) : r.value ? (w(), N(ce, { key: 4 }, [
          r.value.error ? (w(), N("div", rP, [
            v("div", sP, [
              B(f(re), {
                icon: "tabler:alert-triangle",
                "aria-hidden": "true"
              }),
              v("span", null, j(r.value.error.message), 1)
            ]),
            r.value.error.code ? (w(), N("span", aP, j(r.value.error.code), 1)) : Y("", !0),
            r.value.error.hasDetail ? r.value.error.detail != null ? (w(), ue(_o, {
              key: 2,
              value: r.value.error.detail,
              label: "Error detail",
              icon: "tabler:alert-triangle",
              open: !1
            }, null, 8, ["value"])) : Y("", !0) : (w(), N("p", lP, "No further detail was recorded for this failure. Re-run with the same input to try again, or open the step to adjust it."))
          ])) : Y("", !0),
          _.value ? (w(), N("div", uP, [
            v("div", cP, [
              v("strong", null, j(e.pinnedOutput ? "Test output pinned" : "Pin test output"), 1),
              v("small", null, j(e.pinnedOutput ? "Saved locally for inspecting this step while editing. Test runs still execute every step." : "Save this output locally to inspect while editing downstream steps."), 1)
            ]),
            v("button", {
              type: "button",
              class: _e(["wf-pin-btn", e.pinnedOutput && "is-pinned"]),
              onClick: I[5] || (I[5] = (E) => i("toggle-pin", e.node.id, S.value))
            }, [
              B(f(re), {
                icon: e.pinnedOutput ? "tabler:pin-filled" : "tabler:pin",
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              v("span", null, j(e.pinnedOutput ? "Pinned" : "Pin data"), 1)
            ], 2)
          ])) : Y("", !0),
          C.value ? (w(), ue(f(Xe), {
            key: 2,
            severity: "info",
            closable: !1
          }, {
            default: ae(() => [
              I[15] || (I[15] = me("Step data is no longer available", -1)),
              e.run.step_data_retention_days != null ? (w(), N("span", dP, ". Step data is kept for " + j(e.run.step_data_retention_days) + " days.", 1)) : Y("", !0)
            ]),
            _: 1
          })) : Y("", !0),
          r.value.input != null ? (w(), ue(_o, {
            key: 3,
            value: r.value.input,
            label: "Input",
            icon: "tabler:login-2"
          }, null, 8, ["value"])) : Y("", !0),
          _.value ? (w(), ue(_o, {
            key: 4,
            value: S.value,
            label: "Output",
            icon: "tabler:logout-2"
          }, null, 8, ["value"])) : Y("", !0),
          r.value.agentActions.length ? (w(), N("section", fP, [
            v("div", pP, [
              B(f(re), {
                icon: "tabler:robot",
                "aria-hidden": "true"
              }),
              I[16] || (I[16] = v("span", null, "Agent trace", -1))
            ]),
            (w(!0), N(ce, null, Me(r.value.agentActions, (E, A) => (w(), N("div", {
              key: A,
              class: "wf-run-trace-item"
            }, [
              v("p", hP, j(E.toolCalls.length ? `Called ${E.toolCalls.length} tool${E.toolCalls.length === 1 ? "" : "s"}` : "No tools were called — the model answered directly."), 1),
              E.toolCalls.length ? (w(), N(ce, { key: 0 }, [
                v("ul", vP, [
                  (w(!0), N(ce, null, Me(E.toolCalls, (P, q) => (w(), N("li", { key: q }, [
                    v("strong", null, j(p(P)), 1),
                    h(P) && h(P) !== p(P) ? (w(), N("span", gP, " · " + j(h(P)), 1)) : Y("", !0),
                    d(P) ? (w(), N("code", mP, j(d(P)), 1)) : Y("", !0)
                  ]))), 128))
                ]),
                B(_o, {
                  value: E.toolCalls,
                  label: "Tool call details",
                  icon: "tabler:tool",
                  open: !1
                }, null, 8, ["value"])
              ], 64)) : Y("", !0),
              B(_o, {
                value: E.raw,
                label: "Generation",
                icon: "tabler:sparkles",
                open: !1
              }, null, 8, ["value"])
            ]))), 128))
          ])) : Y("", !0),
          !$.value && !C.value ? (w(), N("p", yP, "This step recorded no input or output in this run.")) : Y("", !0)
        ], 64)) : Y("", !0)
      ], 64)) : (w(), N("p", Q3, "Click a step on the canvas to see what it received and produced in this run."))
    ]));
  }
}), wP = {
  key: 0,
  class: "wf-runs-loading"
}, bP = {
  key: 2,
  class: "wf-sim-note"
}, kP = {
  key: 3,
  class: "wf-runs-body"
}, _P = { class: "wf-runs-summary" }, $P = { class: "wf-runs-count" }, EP = {
  key: 0,
  class: "wf-runs-tallies"
}, xP = {
  key: 0,
  class: "wf-runs-tally wf-runs-tally--error"
}, SP = {
  key: 1,
  class: "wf-runs-tally wf-runs-tally--pending"
}, CP = { class: "wf-runs-list" }, NP = { class: "wf-runs-status-cell" }, IP = { class: "wf-runs-meta" }, MP = ["title"], TP = { class: "wf-runs-sub" }, OP = ["title"], AP = {
  key: 0,
  class: "wf-runs-dot",
  "aria-hidden": "true"
}, RP = {
  key: 1,
  class: "wf-runs-origin"
}, DP = ["title"], PP = {
  class: "wf-runs-duration",
  title: "Duration"
}, LP = { class: "wf-runs-ver-cell" }, BP = /* @__PURE__ */ Ce({
  __name: "RunsPanel",
  props: {
    rows: {},
    loading: { type: Boolean },
    error: {}
  },
  emits: ["select", "close"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = W(() => Vw(n.rows).map((l) => ({
      row: l,
      status: Uo(l),
      ver: Do(l.flow_ref?.version ?? 0),
      cause: Fl(l),
      origin: Fw(l),
      duration: l.started_at && l.finished_at ? zl(Date.parse(l.finished_at) - Date.parse(l.started_at)) : "—"
    }))), r = W(() => {
      const l = o.value.length;
      let c = 0, u = 0;
      for (const d of o.value)
        hr(d.status) === "error" ? c += 1 : d.status.toLowerCase() === "waiting" && (u += 1);
      return { total: l, failed: c, waiting: u };
    });
    function s(l) {
      const c = hr(l);
      return c === "ok" ? "success" : c === "error" ? "danger" : "info";
    }
    function a(l) {
      l || i("close");
    }
    return (l, c) => (w(), ue(f(Ht), {
      visible: !0,
      modal: "",
      "dismissable-mask": "",
      header: "Runs",
      class: "wf-sim-pop wf-runs-pop",
      "onUpdate:visible": a
    }, {
      default: ae(() => [
        e.loading ? (w(), N("div", wP, [
          B(f(xt), {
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
        })) : o.value.length ? (w(), N("div", kP, [
          v("div", _P, [
            v("span", $P, j(r.value.total) + " " + j(r.value.total === 1 ? "run" : "runs") + " · newest first", 1),
            r.value.failed || r.value.waiting ? (w(), N("span", EP, [
              r.value.failed ? (w(), N("span", xP, j(r.value.failed) + " failed", 1)) : Y("", !0),
              r.value.waiting ? (w(), N("span", SP, j(r.value.waiting) + " waiting", 1)) : Y("", !0)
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
          v("div", CP, [
            (w(!0), N(ce, null, Me(o.value, ({ row: u, status: d, ver: p, cause: h, origin: y, duration: b }) => (w(), ue(f(we), {
              key: u.run_id,
              text: "",
              class: "wf-runs-row",
              onClick: (m) => i("select", u)
            }, {
              default: ae(() => [
                v("span", NP, [
                  B(f($t), {
                    class: "wf-run-status-tag",
                    severity: s(d),
                    value: f(io)(d)
                  }, null, 8, ["severity", "value"])
                ]),
                v("span", IP, [
                  v("span", {
                    class: "wf-runs-time",
                    title: u.started_at || u.finished_at || ""
                  }, "Started " + j(f(jt)(u.started_at || u.finished_at)), 9, MP),
                  v("span", TP, [
                    v("span", {
                      class: "wf-runs-id",
                      title: u.run_id
                    }, j(f(vr)(u.run_id)), 9, OP),
                    y ? (w(), N("span", AP, "·")) : Y("", !0),
                    y ? (w(), N("span", RP, j(y), 1)) : Y("", !0)
                  ]),
                  h ? (w(), N("span", {
                    key: 0,
                    class: "wf-runs-cause",
                    title: h
                  }, j(h), 9, DP)) : Y("", !0)
                ]),
                v("span", PP, j(b), 1),
                v("span", LP, [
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
        ])) : (w(), N("p", bP, "No runs yet. Choose “Run with an input”, or publish and trigger this Workflow, to see runs here."))
      ]),
      _: 1
    }));
  }
});
function VP(e, t) {
  return t == null ? !1 : e > t;
}
function ja(e, t) {
  return t ?? e.length;
}
function FP(e) {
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
function zP(e) {
  return `Restore v${e} as a new unpublished draft. This never changes version history.`;
}
function HP(e, t) {
  if (!e) return t;
  for (const o of ["title", "name", "label"])
    if (typeof e[o] == "string" && e[o]) return e[o];
  const n = typeof e.source_id == "string" ? e.source_id : "", i = typeof e.target_id == "string" ? e.target_id : "";
  return n && i ? `${n} → ${i}` : t;
}
function UP(e) {
  return e.map((t) => ({ id: t.id, name: HP(t.after || t.before, t.id) }));
}
function qP(e) {
  if (typeof e == "string" && e) return e;
  if (!e || typeof e != "object" || Array.isArray(e)) return "Input or result changed.";
  const t = e, n = typeof t.field == "string" ? t.field : typeof t.key == "string" ? t.key : "Input or result", i = typeof t.type == "string" ? t.type : typeof t.kind == "string" ? t.kind : "changed";
  return `${n}: ${i}`;
}
function WP(e) {
  const t = e.graph;
  return e.interface.changes.length > 0 || Object.values(t.nodes).some((n) => n.length > 0) || Object.values(t.edges).some((n) => n.length > 0);
}
const jP = {
  key: 0,
  class: "wf-runs-loading"
}, GP = {
  key: 0,
  class: "wf-sim-note"
}, YP = { key: 0 }, XP = { key: 1 }, KP = { class: "wf-vers-list" }, ZP = { class: "wf-vers-meta" }, JP = { class: "wf-vers-when" }, QP = {
  key: 0,
  class: "wf-vers-current"
}, e4 = { class: "wf-vers-who" }, t4 = {
  key: 0,
  class: "wf-vers-detail"
}, n4 = {
  key: 0,
  class: "wf-runs-loading"
}, o4 = { class: "wf-vers-detail-h" }, i4 = { class: "wf-vers-detail-title" }, r4 = {
  key: 0,
  class: "wf-sim-note"
}, s4 = {
  key: 1,
  class: "wf-vers-io"
}, a4 = { class: "wf-vers-io-row" }, l4 = { class: "wf-vers-io-row" }, u4 = { class: "wf-vers-io-row" }, c4 = { class: "wf-vers-actions" }, d4 = {
  key: 0,
  class: "wf-vers-compare"
}, f4 = {
  key: 3,
  class: "wf-vers-diff",
  "aria-label": "Changes between versions"
}, p4 = { class: "wf-vers-detail-h" }, h4 = { class: "wf-vers-detail-title" }, v4 = {
  key: 0,
  class: "wf-panel-hint"
}, g4 = /* @__PURE__ */ Ce({
  __name: "VersionHistoryPanel",
  props: {
    workflowId: {},
    definitionEditSeq: {}
  },
  emits: ["close", "restore"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = G(!1), r = G(""), s = G([]), a = G(null), l = G(null), c = G(!1), u = G(""), d = G(null), p = G(null), h = G(!1), y = G(""), b = G(!1), m = G(""), x = ap();
    async function S() {
      o.value = !0, r.value = "";
      try {
        s.value = await lp(n.workflowId), s.value.length && $(s.value[0].version);
      } catch (I) {
        r.value = We(I, "Couldn’t load version history.");
      } finally {
        o.value = !1;
      }
    }
    async function $(I) {
      a.value = I, l.value = null, u.value = "", p.value = null, y.value = "", c.value = !0;
      try {
        const E = await up(n.workflowId, I);
        if (a.value !== I) return;
        l.value = E;
      } catch (E) {
        u.value = We(E, "Couldn’t load this version.");
      } finally {
        a.value === I && (c.value = !1);
      }
    }
    je(S), Ne(() => n.workflowId, () => {
      a.value = null, l.value = null, S();
    });
    const g = W(() => s.value[0] ?? null), C = W(() => VP(n.definitionEditSeq, g.value?.def_seq)), _ = W(() => l.value ? FP(l.value.interface) : null), L = W(() => {
      const I = s.value.findIndex((E) => E.version === a.value);
      return I >= 0 ? s.value[I + 1]?.version ?? null : null;
    }), M = W(() => d.value || L.value), D = W(() => s.value.filter((I) => I.version !== a.value)), R = W(() => [
      { label: "previous version", value: null },
      ...D.value.map((I) => ({ label: `v${I.version}`, value: I.version }))
    ]);
    async function V() {
      if (!(a.value == null || M.value == null || h.value)) {
        h.value = !0, y.value = "", p.value = null;
        try {
          const I = Math.min(a.value, M.value), E = Math.max(a.value, M.value);
          p.value = await Xw(n.workflowId, I, E);
        } catch (I) {
          y.value = We(I, "Couldn’t load this version diff.");
        } finally {
          h.value = !1;
        }
      }
    }
    async function T() {
      if (!(a.value == null || b.value)) {
        b.value = !0, m.value = "";
        try {
          i("restore", await Kw(n.workflowId, a.value));
        } catch (I) {
          m.value = We(I, "Couldn’t restore this version as a new draft.");
        } finally {
          b.value = !1;
        }
      }
    }
    function Z() {
      if (a.value == null || b.value) return;
      const I = {
        group: "version-restore",
        header: "Restore as new draft",
        message: zP(a.value),
        rejectLabel: "Cancel",
        acceptLabel: "Create new draft",
        accept: () => {
          T();
        }
      };
      x.require(I);
    }
    function k(I) {
      I || i("close");
    }
    return (I, E) => (w(), N(ce, null, [
      B(f(cp), { group: "version-restore" }),
      B(f(Ht), {
        visible: !0,
        modal: "",
        "dismissable-mask": "",
        header: "Version history",
        class: "wf-sim-pop wf-vers-pop",
        "onUpdate:visible": k
      }, {
        default: ae(() => [
          o.value ? (w(), N("div", jP, [
            B(f(xt), {
              class: "wf-status-spinner",
              "stroke-width": "4",
              "aria-label": "Loading versions"
            }),
            E[1] || (E[1] = v("span", null, "Loading versions…", -1))
          ])) : r.value ? (w(), ue(f(Xe), {
            key: 1,
            severity: "error",
            closable: !1
          }, {
            default: ae(() => [
              me(j(r.value), 1)
            ]),
            _: 1
          })) : (w(), N(ce, { key: 2 }, [
            s.value.length ? (w(), N(ce, { key: 1 }, [
              v("p", {
                class: _e(["wf-vers-draft", C.value ? "is-pending" : "is-clean"]),
                role: "status"
              }, [
                B(f(re), {
                  icon: C.value ? "tabler:pencil" : "tabler:circle-check",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                C.value ? (w(), N("span", YP, "Draft has unpublished edits since v" + j(g.value?.version) + ".", 1)) : (w(), N("span", XP, "Draft matches v" + j(g.value?.version) + " — nothing to publish.", 1))
              ], 2),
              v("div", KP, [
                (w(!0), N(ce, null, Me(s.value, (A, P) => (w(), ue(f(we), {
                  key: A.version,
                  class: _e(["wf-vers-row", A.version === a.value && "is-selected"]),
                  text: "",
                  severity: "secondary",
                  onClick: (q) => $(A.version)
                }, {
                  default: ae(() => [
                    B(f($t), {
                      class: "wf-version-tag",
                      severity: "secondary",
                      value: `v${A.version}`
                    }, null, 8, ["value"]),
                    v("span", ZP, [
                      v("span", JP, [
                        me(j(f(jt)(A.created_at)), 1),
                        P === 0 ? (w(), N("span", QP, "Current")) : Y("", !0)
                      ]),
                      v("span", e4, j(A.created_by || "Unknown"), 1)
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
              a.value != null ? (w(), N("section", t4, [
                c.value ? (w(), N("div", n4, [
                  B(f(xt), {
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
                })) : l.value && _.value ? (w(), N(ce, { key: 2 }, [
                  v("div", o4, [
                    v("span", i4, "v" + j(l.value.version) + " inputs and results", 1),
                    E[2] || (E[2] = v("span", { class: "wf-vers-detail-note" }, "Read-only", -1))
                  ]),
                  _.value.empty ? (w(), N("p", r4, "This version does not define expected input, a result, or error details.")) : (w(), N("dl", s4, [
                    v("div", a4, [
                      E[3] || (E[3] = v("dt", null, "In", -1)),
                      v("dd", null, j(f(Ga)(_.value.input, _.value.inputCount)), 1)
                    ]),
                    v("div", l4, [
                      E[4] || (E[4] = v("dt", null, "Out", -1)),
                      v("dd", null, j(f(Ga)(_.value.output, _.value.outputCount)), 1)
                    ]),
                    v("div", u4, [
                      E[5] || (E[5] = v("dt", null, "Error", -1)),
                      v("dd", null, j(f(Ga)(_.value.error, _.value.errorCount)), 1)
                    ])
                  ])),
                  v("div", c4, [
                    D.value.length ? (w(), N("label", d4, [
                      E[6] || (E[6] = me("Compare with ", -1)),
                      B(f(Ft), {
                        modelValue: d.value,
                        "onUpdate:modelValue": E[0] || (E[0] = (A) => d.value = A),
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
                      default: ae(() => [
                        h.value ? Y("", !0) : (w(), ue(f(re), {
                          key: 0,
                          icon: "tabler:git-compare",
                          "aria-hidden": "true"
                        })),
                        E[7] || (E[7] = v("span", null, "Compare", -1))
                      ]),
                      _: 1
                    }, 8, ["disabled", "loading"]),
                    B(f(we), {
                      disabled: b.value,
                      loading: b.value,
                      onClick: Z
                    }, {
                      default: ae(() => [
                        b.value ? Y("", !0) : (w(), ue(f(re), {
                          key: 0,
                          icon: "tabler:history-up",
                          "aria-hidden": "true"
                        })),
                        E[8] || (E[8] = v("span", null, "Restore as new draft", -1))
                      ]),
                      _: 1
                    }, 8, ["disabled", "loading"])
                  ]),
                  m.value ? (w(), ue(f(Xe), {
                    key: 2,
                    severity: "error",
                    closable: !1
                  }, {
                    default: ae(() => [
                      me(j(m.value), 1)
                    ]),
                    _: 1
                  })) : Y("", !0),
                  p.value ? (w(), N("section", f4, [
                    v("div", p4, [
                      v("span", h4, "Changes from v" + j(p.value.from_version) + " to v" + j(p.value.to_version), 1),
                      E[9] || (E[9] = v("span", { class: "wf-vers-detail-note" }, "Read-only", -1))
                    ]),
                    f(WP)(p.value) ? (w(), N(ce, { key: 1 }, [
                      p.value.interface.changes.length ? (w(), ue(f(Xe), {
                        key: 0,
                        class: "wf-vers-compat",
                        severity: "warn",
                        closable: !1
                      }, {
                        default: ae(() => [
                          B(f(re), {
                            icon: "tabler:alert-triangle",
                            "aria-hidden": "true"
                          }),
                          v("div", null, [
                            E[10] || (E[10] = v("strong", null, "Expected input or result changed", -1)),
                            (w(!0), N(ce, null, Me(p.value.interface.changes, (A, P) => (w(), N("span", { key: P }, j(f(qP)(A)), 1))), 128))
                          ])
                        ]),
                        _: 1
                      })) : Y("", !0),
                      (w(!0), N(ce, null, Me([{ label: "Steps added", rows: p.value.graph.nodes.added }, { label: "Steps removed", rows: p.value.graph.nodes.removed }, { label: "Steps changed", rows: p.value.graph.nodes.changed }, { label: "Connections added", rows: p.value.graph.edges.added }, { label: "Connections removed", rows: p.value.graph.edges.removed }, { label: "Connections changed", rows: p.value.graph.edges.changed }], (A) => Bt((w(), N("div", {
                        key: A.label,
                        class: "wf-vers-diff-group"
                      }, [
                        v("strong", null, j(A.label), 1),
                        (w(!0), N(ce, null, Me(f(UP)(A.rows), (P) => (w(), N("span", {
                          key: P.id
                        }, j(P.name), 1))), 128))
                      ])), [
                        [No, A.rows.length]
                      ])), 128))
                    ], 64)) : (w(), N("p", v4, "No input, result, step, or connection changes were recorded."))
                  ])) : Y("", !0)
                ], 64)) : Y("", !0)
              ])) : Y("", !0)
            ], 64)) : (w(), N("p", GP, " No versions published yet. Publish to save the current Workflow as v1; you can keep editing it as a draft. "))
          ], 64))
        ]),
        _: 1
      })
    ], 64));
  }
}), m4 = { class: "wf-sim-hint" }, y4 = {
  key: 1,
  class: "wf-runs-loading",
  role: "status"
}, w4 = { class: "wf-sim-field" }, b4 = {
  key: 1,
  class: "wf-published-run-launcher"
}, k4 = /* @__PURE__ */ Ce({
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
        const y = await up(n.workflowId, n.publishedVersion);
        if (h !== c) return;
        if (y.version !== n.publishedVersion)
          throw new Error("Published version does not match the request");
        o.value = y.input_schema, a.value = !0;
      } catch (y) {
        h === c && (l.value = tb(y, "Could not read the published Workflow"));
      }
    }
    function p(h) {
      h || i("close");
    }
    return Ne(() => [n.workflowId, n.publishedVersion], () => {
      d();
    }, { immediate: !0 }), rt(() => {
      c += 1;
    }), (h, y) => (w(), ue(f(Ht), {
      visible: !0,
      modal: "",
      "dismissable-mask": "",
      header: "Run published Workflow",
      class: "wf-sim-pop wf-published-run-dialog",
      "onUpdate:visible": p
    }, {
      footer: ae(() => [
        B(f(we), {
          label: "Close",
          severity: "secondary",
          text: "",
          onClick: y[2] || (y[2] = (b) => i("close"))
        })
      ]),
      default: ae(() => [
        v("p", m4, " Run published version " + j(e.publishedVersion) + " with the selected account. Follow its progress in Past runs. ", 1),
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
        })) : a.value ? (w(), N(ce, { key: 2 }, [
          v("div", w4, [
            y[4] || (y[4] = v("span", { class: "wf-sim-label" }, "Input", -1)),
            B(ql, {
              mode: "value",
              schema: o.value,
              "model-value": r.value,
              "reset-key": f(c),
              rows: 5,
              "onUpdate:modelValue": y[0] || (y[0] = (b) => r.value = b),
              onValid: y[1] || (y[1] = (b) => s.value = b)
            }, null, 8, ["schema", "model-value", "reset-key"])
          ]),
          s.value ? Y("", !0) : (w(), ue(f(Xe), {
            key: 0,
            class: "wf-sim-err",
            severity: "error",
            closable: !1
          }, {
            default: ae(() => [...y[5] || (y[5] = [
              me(" Fix the input before queuing a run. ", -1)
            ])]),
            _: 1
          })),
          s.value ? (w(), N("div", b4, [
            B(Qi, {
              tag: "wc-manual-task-launcher",
              attrs: { target: u.value, parent: e.workflowId, title: "Published Workflow run" }
            }, null, 8, ["attrs"])
          ])) : Y("", !0)
        ], 64)) : (w(), N("div", y4, [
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
}), _4 = { class: "wf-trigger-description" }, $4 = { class: "wf-trigger-body" }, E4 = {
  key: 2,
  class: "wf-trigger-loading"
}, x4 = /* @__PURE__ */ Ce({
  __name: "AddTriggerPanel",
  props: {
    workflowId: {},
    publishedVersion: {}
  },
  emits: ["close"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = W(() => ET(n.workflowId, n.publishedVersion)), r = G(!1), s = G("");
    je(async () => {
      try {
        await Wr(o.value.tag, { timeoutMs: 8e3 }), r.value = !0;
      } catch {
        s.value = "Couldn’t load the triggers. Try again from Automations.";
      }
    });
    function a(l) {
      l || i("close");
    }
    return (l, c) => (w(), ue(f(Ht), {
      visible: !0,
      modal: "",
      "dismissable-mask": "",
      header: f(_T),
      class: "wf-trigger-modal",
      "onUpdate:visible": a
    }, {
      default: ae(() => [
        v("p", _4, j(f($T)), 1),
        v("div", $4, [
          r.value ? (w(), ue(bn(o.value.tag), Fo({ key: 0 }, o.value.attrs, {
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
          })) : (w(), N("div", E4, [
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
}), S4 = {
  key: 0,
  class: "wf-callpick-selected"
}, C4 = { class: "wf-callpick-selected-top" }, N4 = { class: "wf-callpick-badges" }, I4 = { class: "wf-callpick-io" }, M4 = { class: "wf-callpick-ico" }, T4 = { class: "wf-callpick-main" }, O4 = { class: "wf-callpick-title" }, A4 = { class: "wf-callpick-meta" }, R4 = { key: 0 }, D4 = { key: 1 }, P4 = { class: "wf-callpick-schema" }, L4 = ["title"], B4 = /* @__PURE__ */ Ce({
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
        const m = await Ll({ filter: "published" });
        s.value = m.map((x) => Nw(x, {}, [], n.workflowId)).filter((x) => x.callable && !!x.published_version);
      } catch (m) {
        r.value = m instanceof Error ? m.message : "Could not load Workflows.";
      } finally {
        o.value = !1;
      }
    }
    je(a), Ne(() => n.workflowId, a);
    function l(m, x) {
      return m.title.toLowerCase().includes(x) || m.trigger_label.toLowerCase().includes(x) || m.id.toLowerCase().includes(x);
    }
    const c = W(() => s.value.find((m) => m.id === n.selectedId) || null);
    function u(m) {
      return yu(n.upstreamSchema, m.input_schema);
    }
    function d(m) {
      const x = u(m).status;
      return x === "error" ? "tabler:alert-triangle" : x === "ok" ? "tabler:circle-check" : "tabler:circle-dashed";
    }
    function p(m) {
      const x = u(m);
      return x.status === "error" ? x.message || "Needs mapping" : x.status === "ok" ? "Input matches" : "Input unknown";
    }
    function h(m) {
      return [m.id === n.selectedId && "is-selected", m.is_current && "is-current"];
    }
    function y(m) {
      return m.is_current;
    }
    function b(m) {
      return m.id === n.selectedId;
    }
    return (m, x) => (w(), ue(Cw, {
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
      "is-emphasized": b,
      "empty-class": "wf-palette-empty",
      onSelect: x[0] || (x[0] = (S) => i("select", S))
    }, {
      "before-list": ae(() => [
        c.value ? (w(), N("div", S4, [
          v("div", C4, [
            B(f(re), {
              icon: "tabler:route",
              "aria-hidden": "true"
            }),
            v("span", null, j(c.value.title), 1)
          ]),
          v("div", N4, [
            B(f($t), {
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
          v("div", I4, [
            v("span", null, [
              x[1] || (x[1] = v("strong", null, "In", -1)),
              me(j(c.value.input_summary), 1)
            ]),
            v("span", null, [
              x[2] || (x[2] = v("strong", null, "Child out", -1)),
              me(j(c.value.output_summary), 1)
            ]),
            x[3] || (x[3] = v("span", null, [
              v("strong", null, "Step out"),
              me("Run details")
            ], -1))
          ])
        ])) : Y("", !0)
      ]),
      row: ae(({ item: S }) => [
        v("span", M4, [
          B(f(re), {
            icon: "tabler:route",
            "aria-hidden": "true"
          })
        ]),
        v("span", T4, [
          v("span", O4, j(S.title), 1),
          v("span", A4, [
            S.is_current ? (w(), N("span", R4, "Current")) : Y("", !0),
            v("span", null, "v" + j(S.published_version), 1),
            S.has_draft_changes ? (w(), N("span", D4, "Draft")) : Y("", !0)
          ]),
          v("span", P4, [
            v("span", null, [
              x[4] || (x[4] = v("strong", null, "In", -1)),
              me(j(S.input_summary), 1)
            ]),
            v("span", null, [
              x[5] || (x[5] = v("strong", null, "Out", -1)),
              me(j(S.output_summary), 1)
            ])
          ])
        ]),
        v("span", {
          class: _e(["wf-callpick-compat", `is-${u(S).status}`]),
          title: p(S)
        }, [
          B(f(re), {
            icon: d(S),
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ], 10, L4)
      ]),
      _: 1
    }, 8, ["rows", "loading", "error"]));
  }
}), V4 = {
  class: "wf-retries",
  "aria-label": "Retries"
}, F4 = { class: "wf-retry-heading" }, z4 = { class: "wf-panel-hint" }, H4 = { class: "wf-retry-field" }, U4 = { class: "wf-panel-hint" }, q4 = ["for"], W4 = { class: "wf-panel-hint" }, j4 = { class: "wf-retry-field" }, G4 = { class: "wf-panel-hint" }, Y4 = { class: "wf-retry-field" }, X4 = { class: "wf-panel-hint" }, K4 = { class: "wf-retry-heading" }, Z4 = ["for"], J4 = {
  key: 0,
  class: "wf-panel-hint",
  role: "alert"
}, Q4 = { class: "wf-panel-hint" }, e8 = /* @__PURE__ */ Ce({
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
    function d(y, b) {
      const m = { ...o.value, [y]: b };
      b === void 0 && delete m[y], i("update-node", { retry_policy: m });
    }
    function p(y) {
      return typeof y == "number" ? `${y}ms` : String(y ?? "");
    }
    function h(y) {
      return y.target.value.trim();
    }
    return (y, b) => (w(), N("section", V4, [
      v("div", F4, [
        b[5] || (b[5] = v("h3", { class: "wf-panel-label" }, "Retries", -1)),
        e.node.retry_policy ? (w(), ue(f(we), {
          key: 1,
          label: "Reset",
          "aria-label": "Reset retry policy",
          size: "small",
          text: "",
          onClick: b[1] || (b[1] = (m) => i("update-node", { retry_policy: !1 }))
        })) : (w(), ue(f(we), {
          key: 0,
          label: "Override",
          "aria-label": "Override retry policy",
          size: "small",
          text: "",
          onClick: b[0] || (b[0] = (m) => i("update-node", { retry_policy: { ...r.value } }))
        }))
      ]),
      v("p", z4, j(o.value ? "Maximum attempts includes the first attempt and defaults to 3. A zero attempt limit requires a total window." : "One attempt. Override the retry policy to retry failed attempts."), 1),
      o.value ? (w(), N(ce, { key: 0 }, [
        v("div", H4, [
          b[6] || (b[6] = v("label", {
            class: "wf-retry-label",
            for: "wf-retry-attempts"
          }, "Maximum attempts", -1)),
          B(f(qo), {
            "input-id": "wf-retry-attempts",
            class: "wf-input",
            "input-class": "wf-input",
            "model-value": o.value.maximum_attempts ?? 3,
            "aria-label": "Maximum attempts",
            "use-grouping": !1,
            min: 0,
            max: Number.MAX_SAFE_INTEGER,
            "max-fraction-digits": 0,
            "onUpdate:modelValue": b[2] || (b[2] = (m) => d("maximum_attempts", m ?? void 0))
          }, null, 8, ["model-value", "max"]),
          v("p", U4, "Block default: " + j(r.value ? r.value.maximum_attempts ?? 3 : "one attempt"), 1)
        ]),
        (w(), N(ce, null, Me(c, (m) => v("div", {
          key: m.field,
          class: "wf-retry-field"
        }, [
          v("label", {
            class: "wf-retry-label",
            for: `wf-retry-${m.field}`
          }, j(m.label), 9, q4),
          B(f(ct), {
            id: `wf-retry-${m.field}`,
            class: "wf-input",
            "model-value": p(o.value[m.field]),
            "aria-label": m.label,
            placeholder: m.default,
            onChange: (x) => d(m.field, h(x) || void 0)
          }, null, 8, ["id", "model-value", "aria-label", "placeholder", "onChange"]),
          v("p", W4, "Block default: " + j(p(r.value?.[m.field]) || (r.value ? m.default : "no policy")), 1)
        ])), 64)),
        v("div", j4, [
          b[7] || (b[7] = v("label", {
            class: "wf-retry-label",
            for: "wf-retry-backoff"
          }, "Backoff coefficient", -1)),
          B(f(qo), {
            "input-id": "wf-retry-backoff",
            class: "wf-input",
            "input-class": "wf-input",
            "model-value": o.value.backoff_coefficient ?? 2,
            "aria-label": "Backoff coefficient",
            min: 1,
            "max-fraction-digits": 6,
            "use-grouping": !1,
            "onUpdate:modelValue": b[3] || (b[3] = (m) => d("backoff_coefficient", m ?? void 0))
          }, null, 8, ["model-value"]),
          v("p", G4, "Block default: " + j(r.value ? r.value.backoff_coefficient ?? 2 : "no policy"), 1)
        ]),
        v("div", Y4, [
          b[8] || (b[8] = v("span", {
            id: "wf-retry-kinds-label",
            class: "wf-retry-label"
          }, "Non-retryable error kinds", -1)),
          B(f(gr), {
            class: "wf-retry-kinds",
            "model-value": o.value.non_retryable_error_types || [],
            options: l,
            multiple: "",
            "aria-labelledby": "wf-retry-kinds-label",
            "onUpdate:modelValue": b[4] || (b[4] = (m) => d("non_retryable_error_types", m ?? []))
          }, null, 8, ["model-value"]),
          v("p", X4, "Block default: " + j(r.value?.non_retryable_error_types?.join(", ") || "none"), 1)
        ])
      ], 64)) : Y("", !0),
      (w(), N(ce, null, Me(u, (m) => v("div", {
        key: m.field,
        class: "wf-retry-field"
      }, [
        v("div", K4, [
          v("label", {
            class: "wf-retry-label",
            for: `wf-retry-${m.field}`
          }, j(m.label), 9, Z4),
          e.node[m.field] !== void 0 && e.node[m.field] !== !1 ? (w(), ue(f(we), {
            key: 0,
            label: "Reset",
            "aria-label": `Reset ${m.label.toLowerCase()}`,
            text: "",
            size: "small",
            onClick: (x) => i("update-node", { [m.field]: !1 })
          }, null, 8, ["aria-label", "onClick"])) : Y("", !0)
        ]),
        B(f(ct), {
          id: `wf-retry-${m.field}`,
          class: "wf-input",
          "model-value": p(e.node[m.field] || e.execution[m.field]),
          "aria-label": m.label,
          "aria-required": m.field === "schedule_to_close_timeout" && s.value,
          invalid: m.field === "schedule_to_close_timeout" && a.value,
          placeholder: "No timeout",
          onChange: (x) => i("update-node", { [m.field]: h(x) || !1 })
        }, null, 8, ["id", "model-value", "aria-label", "aria-required", "invalid", "onChange"]),
        m.field === "schedule_to_close_timeout" && a.value ? (w(), N("p", J4, "A zero attempt limit requires a positive total window.")) : Y("", !0),
        v("p", Q4, "Block default: " + j(p(e.execution[m.field]) || "no timeout") + ". Use durations such as 500ms or 30s.", 1)
      ])), 64))
    ]));
  }
}), t8 = "Checked after every pass. Reference result (the last pass’s output), state or iteration — a bare name reads from state.", n8 = "Safety cap. If the condition still holds after this many passes, the step fails with MAX_ITERATIONS_EXCEEDED — wire its Failed port to recover instead of ending the run. 0 uses the default (8).", o8 = "Runs the same steps once per item of a list. Wire those steps from the “each item” port; the collected results continue from “all results”. How many run at the same time is the batch size below.", i8 = "How many items run at the same time. Default 8.", r8 = "Attempts every item and keeps going when one fails. The output is one entry per item, each carrying its result or its error { code, message }.", s8 = "Stops at the first item that fails — that failure becomes this step’s failure (route it with the Failed port). The output is the results array in source order.", a8 = "Runs the selected Workflow and waits for it to finish. Its result continues from the Finished port; if it fails, the Failed port carries { code, message }.";
function l8(e) {
  const t = e && typeof e == "object" && !Array.isArray(e) ? e : {};
  return typeof t.predicate == "string" ? t.predicate : "";
}
function u8(e, t) {
  return { ...e && typeof e == "object" && !Array.isArray(e) ? e : {}, predicate: t.trim() };
}
function c8(e) {
  return "config" in e;
}
const Xi = "The assistant couldn’t draft these settings.";
async function d8(e) {
  let t;
  try {
    t = (await fo.post(`/api/v1/workflows/${encodeURIComponent(e.workflowId)}/assist/config`, {
      intent: e.intent,
      node_id: e.nodeId,
      ...e.upstreamSchema ? { upstream_schema: e.upstreamSchema } : {}
    }, { timeout: 105e3 })).data;
  } catch (i) {
    const o = i?.response?.data;
    return o && typeof o == "object" && (typeof o.message == "string" || typeof o.code == "string") ? { error: Zn(o, Xi) } : ip(i) === 404 ? { error: sc, unavailable: !0 } : o ? { error: Zn(o, Xi) } : { error: i instanceof Error && i.message ? i.message : Xi };
  }
  if (!t || typeof t != "object") return { error: sc, unavailable: !0 };
  const n = t;
  return n.success === !1 ? { error: Zn(n, Xi) } : !n.config || typeof n.config != "object" || Array.isArray(n.config) ? { error: "The assistant returned no settings." } : {
    config: n.config,
    notes: typeof n.notes == "string" && n.notes.trim() ? n.notes.trim() : void 0,
    ...n.config_schema && typeof n.config_schema == "object" && !Array.isArray(n.config_schema) ? { configSchema: n.config_schema } : {}
  };
}
const f8 = {
  class: "wf-config-assist",
  "aria-label": "Describe this step"
}, p8 = ["for"], h8 = { class: "wf-config-assist__compose" }, v8 = {
  key: 1,
  class: "wf-config-assist__preview",
  role: "region",
  "aria-label": "Drafted settings"
}, g8 = { class: "wf-config-assist__preview-head" }, m8 = {
  key: 0,
  class: "wf-config-assist__notes"
}, y8 = { class: "wf-config-assist__changes" }, w8 = {
  key: 0,
  class: "wf-config-assist__before"
}, b8 = { class: "wf-config-assist__after" }, k8 = { class: "wf-config-assist__actions" }, Ya = "This step changed while the draft was being prepared. Review the current settings and draft again.", sg = /* @__PURE__ */ Ce({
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
    function y(I) {
      const E = /* @__PURE__ */ new WeakSet();
      function A(P, q) {
        if (q > 20) return "[max-depth]";
        if (!P || typeof P != "object") return P;
        if (E.has(P)) return "[cycle]";
        if (E.add(P), Array.isArray(P)) {
          const le = P.map((de) => A(de, q + 1));
          return E.delete(P), le;
        }
        const J = {};
        for (const le of Object.keys(P).sort())
          J[le] = A(P[le], q + 1);
        return E.delete(P), J;
      }
      try {
        return JSON.stringify(A(I, 0));
      } catch {
        return "[unserializable]";
      }
    }
    const b = W(() => y([
      n.workflowId,
      n.resetKey,
      n.configSchema || {}
    ])), m = W(() => c.value || n.configSchema || {}), x = W(() => y(n.currentConfig)), S = W(() => y([
      n.workflowId,
      n.resetKey,
      n.configSchema,
      n.currentConfig
    ]));
    function $() {
      const I = r.value || l.value !== null;
      p += 1, h = "", o.value = "", r.value = !1, s.value = I ? Ya : "", a.value = "", l.value = null, c.value = null, u.value = null, d.value = !1;
    }
    Ne(b, $, { flush: "sync" }), Ne(x, (I) => {
      if (h && I === h) {
        h = "";
        return;
      }
      const E = r.value || l.value !== null;
      p += 1, r.value = !1, l.value = null, a.value = "", u.value = null, d.value = !1, E && (s.value = Ya);
    }, { flush: "sync" }), rt(() => {
      p += 1;
    });
    function g(I, E) {
      return y(I) === y(E);
    }
    function C(I) {
      const E = m.value.properties;
      if (E && typeof E == "object" && !Array.isArray(E)) {
        const A = E[I];
        if (A && typeof A == "object" && !Array.isArray(A)) {
          const P = A.title;
          if (typeof P == "string" && P.trim()) return P.trim();
        }
      }
      return I.replace(/_/g, " ").replace(/^./, (A) => A.toUpperCase());
    }
    function _(I) {
      if (I === void 0) return "Not set";
      if (typeof I == "string") return I || "Empty";
      if (Array.isArray(I)) return `${I.length} item${I.length === 1 ? "" : "s"}`;
      if (I && typeof I == "object") {
        const E = I, A = E.properties && typeof E.properties == "object" && !Array.isArray(E.properties) ? Object.keys(E.properties) : [];
        if (E.type === "object" || A.length) {
          const P = Array.isArray(E.required) ? E.required.length : 0;
          return `${A.length} field${A.length === 1 ? "" : "s"}${P ? ` · ${P} required` : ""}`;
        }
        try {
          return JSON.stringify(E, null, 2);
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
    const L = W(() => Array.from(/* @__PURE__ */ new Set([
      ...Object.keys(n.currentConfig),
      ...Object.keys(l.value || {})
    ])).sort().map((I) => ({
      key: I,
      label: C(I),
      before: n.currentConfig[I],
      after: l.value?.[I],
      changed: !g(n.currentConfig[I], l.value?.[I])
    })));
    function M(I, E = 0) {
      if (!I || typeof I != "object" || Array.isArray(I) || E > 12) return E > 12;
      const A = I;
      if (A.picker != null || A.class != null) return !0;
      const P = A.properties;
      return P && typeof P == "object" && !Array.isArray(P) && Object.values(P).some((q) => M(q, E + 1)) || M(A.items, E + 1) ? !0 : M(A.additionalProperties, E + 1);
    }
    function D(I, E, A) {
      const P = A && typeof A == "object" && !Array.isArray(A) ? A : {};
      if (!(P.type === "object" || !!P.properties && typeof P.properties == "object" && !Array.isArray(P.properties)) || !I || typeof I != "object" || Array.isArray(I) || !E || typeof E != "object" || Array.isArray(E)) return E;
      const J = P.properties && typeof P.properties == "object" && !Array.isArray(P.properties) ? P.properties : {}, le = { ...I };
      for (const [de, ee] of Object.entries(E)) {
        const oe = J[de] ?? (P.additionalProperties && typeof P.additionalProperties == "object" ? P.additionalProperties : void 0);
        le[de] = D(le[de], ee, oe);
      }
      return le;
    }
    function R(I) {
      const E = m.value.properties, A = E && typeof E == "object" && !Array.isArray(E) ? E : {};
      if (!Object.keys(A).length) return { ...n.currentConfig, ...I };
      const P = {};
      for (const [q, J] of Object.entries(I)) {
        const le = A[q], de = le && typeof le == "object" && !Array.isArray(le) ? le : {};
        M(de) || (P[q] = J);
      }
      return D(n.currentConfig, P, m.value);
    }
    async function V() {
      const I = o.value.trim();
      if (!I || r.value) return;
      r.value = !0;
      const E = ++p, A = S.value;
      s.value = "", d.value = !1;
      const P = await d8({
        workflowId: n.workflowId,
        nodeId: n.resetKey,
        intent: I,
        ...n.upstreamSchema ? { upstreamSchema: n.upstreamSchema } : {}
      });
      if (E === p) {
        if (A !== S.value) {
          r.value = !1, l.value = null, a.value = "", s.value = Ya;
          return;
        }
        if (r.value = !1, !c8(P)) {
          s.value = P.error, l.value = null, a.value = "";
          return;
        }
        P.configSchema && (c.value = P.configSchema), l.value = R(P.config), a.value = P.notes || "";
      }
    }
    function T() {
      l.value = null, a.value = "", s.value = "";
    }
    function Z() {
      if (!l.value) return;
      u.value = { ...n.currentConfig };
      const I = { ...l.value };
      h = y(I), i("accept", I), l.value = null, a.value = "", d.value = !0;
    }
    function k() {
      if (!u.value) return;
      const I = { ...u.value };
      h = y(I), i("undo", I), u.value = null, d.value = !1;
    }
    return (I, E) => (w(), N("section", f8, [
      v("label", {
        class: "wf-config-assist__label",
        for: `wf-config-intent-${e.resetKey}`
      }, "Describe this step", 8, p8),
      v("div", h8, [
        B(f(Hl), {
          id: `wf-config-intent-${e.resetKey}`,
          modelValue: o.value,
          "onUpdate:modelValue": E[0] || (E[0] = (A) => o.value = A),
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
          default: ae(() => [
            r.value ? Y("", !0) : (w(), ue(f(re), {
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
      l.value ? (w(), N("div", v8, [
        v("div", g8, [
          E[1] || (E[1] = v("strong", null, "Review drafted settings", -1)),
          v("span", null, j(L.value.filter((A) => A.changed).length) + " changed", 1)
        ]),
        a.value ? (w(), N("p", m8, j(a.value), 1)) : Y("", !0),
        v("dl", y8, [
          (w(!0), N(ce, null, Me(L.value, (A) => (w(), N("div", {
            key: A.key,
            class: _e({ "is-unchanged": !A.changed })
          }, [
            v("dt", null, j(A.label), 1),
            v("dd", null, [
              A.changed ? (w(), N("span", w8, j(_(A.before)), 1)) : Y("", !0),
              v("span", b8, j(_(A.after)), 1)
            ])
          ], 2))), 128))
        ]),
        v("div", k8, [
          B(f(we), {
            class: "wf-config-assist__accept",
            onClick: Z
          }, {
            default: ae(() => [...E[2] || (E[2] = [
              me("Accept", -1)
            ])]),
            _: 1
          }),
          B(f(we), {
            severity: "secondary",
            text: "",
            onClick: T
          }, {
            default: ae(() => [...E[3] || (E[3] = [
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
          E[5] || (E[5] = v("span", null, "Draft applied. You can edit every field below.", -1)),
          B(f(we), {
            severity: "secondary",
            outlined: "",
            onClick: k
          }, {
            default: ae(() => [...E[4] || (E[4] = [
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
function Ki(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function _8(e) {
  const t = Array.isArray(e.type) ? e.type.find((n) => n !== "null") : e.type;
  return t === "string" || t === "number" || t === "integer" || t === "boolean" || t === "array" ? t === "integer" ? "number" : t : "unknown";
}
function ag(e, t = !1) {
  const n = [];
  function i(o, r = "", s = 0) {
    if (s > 10) return;
    const a = Ki(o), l = Ki(a.properties);
    for (const [c, u] of Object.entries(l)) {
      const d = Ki(u), p = r ? `${r}.${c}` : c, h = _8(d), y = typeof d.title == "string" && d.title.trim() ? d.title.trim() : c.replace(/_/g, " ");
      h === "array" ? t && n.push({ path: p, label: y, type: h }) : h === "unknown" && Object.keys(Ki(d.properties)).length ? i(d, p, s + 1) : t || n.push({ path: p, label: y, type: h });
    }
  }
  return i(e), n;
}
function Of(e) {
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
function $8(e) {
  return `'${e.replace(/\\/g, "\\\\").replace(/'/g, "\\'")}'`;
}
function E8(e, t, n = "output") {
  const i = e.field.trim();
  if (!i) return "";
  const o = `${n}.${i}`;
  if (e.operator === "truthy") return `${o} == true`;
  if (e.operator === "falsy") return `${o} == false`;
  const r = { eq: "==", neq: "!=", gt: ">", gte: ">=", lt: "<", lte: "<=" }[e.operator];
  if (!r) return "";
  const s = e.value.trim();
  if (!s) return "";
  const a = t === "number" && Number.isFinite(Number(s)) ? String(Number(s)) : $8(s);
  return `${o} ${r} ${a}`;
}
function x8(e, t = "output") {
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
const S8 = ["aria-label"], C8 = {
  key: 0,
  class: "wf-predicate-row"
}, N8 = { key: 0 }, I8 = {
  key: 1,
  class: "wf-panel-hint wf-panel-hint--warn"
}, M8 = { class: "wf-predicate-advanced" }, Af = /* @__PURE__ */ Ce({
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
    const n = e, i = t, o = W(() => ag(n.schema)), r = G({ field: "", operator: "eq", value: "" }), s = G(!0), a = G("");
    let l = !1;
    const c = W(() => o.value.find((g) => g.path === r.value.field)), u = W(() => Of(c.value?.type || "unknown")), d = W(() => r.value.operator !== "truthy" && r.value.operator !== "falsy"), p = W(() => c.value?.type === "number" ? "number" : "text"), h = W(() => {
      const g = Number(r.value.value);
      return r.value.value.trim() !== "" && Number.isFinite(g) ? g : null;
    });
    function y(g) {
      a.value = g || "";
      const C = x8(g || "", n.root);
      C && o.value.some((_) => _.path === C.field) ? (r.value = C, s.value = !0) : (r.value = { field: "", operator: "eq", value: "" }, s.value = !g);
    }
    Ne(() => [n.modelValue, n.root, n.schema], () => {
      if (l) {
        l = !1;
        return;
      }
      y(n.modelValue);
    }, { immediate: !0, deep: !0 });
    function b(g) {
      l = !0, a.value = g, i("update:modelValue", g);
    }
    function m() {
      const g = E8(r.value, c.value?.type || "unknown", n.root);
      b(g);
    }
    function x(g) {
      r.value.value = g == null ? "" : String(g), m();
    }
    function S(g) {
      r.value.field = g || "";
      const C = Of(c.value?.type || "unknown").map((_) => _.value);
      C.includes(r.value.operator) || (r.value.operator = C[0] || "eq"), r.value.value = "", m();
    }
    function $(g) {
      g && (r.value.operator = g, m());
    }
    return (g, C) => (w(), N("section", {
      class: _e(["wf-predicate", { "is-compact": e.compact }]),
      "aria-label": e.label
    }, [
      o.value.length ? (w(), N("div", C8, [
        v("label", null, [
          C[4] || (C[4] = v("span", null, "Field", -1)),
          B(f(Ft), {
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
          C[5] || (C[5] = v("span", null, "Check", -1)),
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
        d.value ? (w(), N("label", N8, [
          C[6] || (C[6] = v("span", null, "Value", -1)),
          p.value === "number" ? (w(), ue(f(qo), {
            key: 0,
            "model-value": h.value,
            disabled: !r.value.field,
            "use-grouping": !1,
            "aria-label": "Condition value",
            placeholder: "Enter a value",
            "onUpdate:modelValue": x
          }, null, 8, ["model-value", "disabled"])) : (w(), ue(f(ct), {
            key: 1,
            modelValue: r.value.value,
            "onUpdate:modelValue": C[0] || (C[0] = (_) => r.value.value = _),
            disabled: !r.value.field,
            "aria-label": "Condition value",
            placeholder: "Enter a value",
            onChange: m
          }, null, 8, ["modelValue", "disabled"]))
        ])) : Y("", !0)
      ])) : (w(), N("p", I8, "Connect a step with declared output fields to build this visually.")),
      B(f(nb), {
        collapsed: s.value,
        "onUpdate:collapsed": C[3] || (C[3] = (_) => s.value = _),
        class: "wf-predicate-disclosure",
        header: "Advanced expression",
        toggleable: ""
      }, {
        default: ae(() => [
          v("div", M8, [
            B(f(ct), {
              modelValue: a.value,
              "onUpdate:modelValue": C[1] || (C[1] = (_) => a.value = _),
              class: "wf-input wf-mono",
              "aria-label": "Condition expression",
              placeholder: "output.status == 'ready'",
              onChange: C[2] || (C[2] = (_) => b(a.value.trim()))
            }, null, 8, ["modelValue"]),
            C[7] || (C[7] = v("p", { class: "wf-panel-hint" }, "Use expr-lang only when the visual controls cannot express the rule.", -1))
          ])
        ]),
        _: 1
      }, 8, ["collapsed"])
    ], 10, S8));
  }
}), T8 = { class: "wf-panel-hint" }, O8 = { class: "wf-panel-hint" }, A8 = { class: "wf-panel-hint" }, R8 = { class: "wf-panel-hint" }, D8 = { class: "wf-panel-hint" }, P8 = { class: "wf-panel-hint" }, L8 = {
  key: 0,
  class: "wf-panel-hint wf-panel-hint--warn"
}, B8 = /* @__PURE__ */ Ce({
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
      n.node?.kind === "branch" && (r.value = l8(o.value));
    }, { immediate: !0 });
    function s() {
      i("update-node", { config: u8(o.value, r.value) });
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
    function p(I) {
      const E = Number(I);
      u.value = Number.isFinite(E) ? E : 0, d();
    }
    function h(I) {
      c.value = I, d();
    }
    const y = G(""), b = G(8), m = G(!1), x = W(() => ag(n.upstreamSchema, !0)), S = [
      { label: "Stop — fail this step at the first failed item", value: !1 },
      { label: "Continue — attempt every item, collect each result or error", value: !0 }
    ];
    Ne(() => n.node?.id, () => {
      if (!zo(n.node?.kind)) return;
      const I = BC(n.node?.kind, o.value);
      y.value = I.sourceKey, b.value = I.batchSize, m.value = I.continueOnError;
    }, { immediate: !0 });
    function $() {
      i("update-node", VC(o.value, {
        sourceKey: y.value,
        batchSize: b.value,
        continueOnError: m.value
      }));
    }
    function g(I) {
      y.value = I || "", $();
    }
    function C(I) {
      m.value = I, $();
    }
    function _(I) {
      const E = Number(I);
      b.value = Math.max(1, Math.round(Number.isFinite(E) ? E : 1)), $();
    }
    const L = G("wait_all"), M = G("object"), D = [
      { label: "Wait for all — every incoming path must finish first", value: "wait_all" },
      { label: "First wins — continue as soon as one path arrives", value: "first_wins" }
    ], R = [
      { label: "Object — merge each path’s output by key", value: "object" },
      { label: "Array — collect each path’s output as a list", value: "array" }
    ];
    Ne(() => n.node?.id, () => {
      ii(n.node?.kind) && (L.value = OC(n.node?.kind, o.value), M.value = AC(o.value));
    }, { immediate: !0 });
    const V = W(
      () => L.value === "wait_all" && n.combineBranchConflict ? PC(n.combineBranchConflict) : ""
    );
    function T() {
      i("update-node", RC(o.value, L.value, M.value));
    }
    function Z(I) {
      I && (L.value = I, T());
    }
    function k(I) {
      I && (M.value = I, T());
    }
    return (I, E) => e.node.kind === "branch" ? (w(), N(ce, { key: 0 }, [
      E[1] || (E[1] = v("p", { class: "wf-panel-hint" }, [
        me("Set the condition, then connect "),
        v("strong", null, "True"),
        me(" and "),
        v("strong", null, "False"),
        me(" to the steps that should run. Exactly one path runs.")
      ], -1)),
      E[2] || (E[2] = v("div", { class: "wf-panel-label" }, "Condition", -1)),
      B(Af, {
        "model-value": r.value,
        schema: e.upstreamSchema,
        "onUpdate:modelValue": a
      }, null, 8, ["model-value", "schema"]),
      B(sg, {
        "workflow-id": e.workflowId,
        "reset-key": e.node.id,
        "current-config": { predicate: r.value },
        "upstream-schema": e.upstreamSchema,
        onAccept: l,
        onUndo: l
      }, null, 8, ["workflow-id", "reset-key", "current-config", "upstream-schema"]),
      E[3] || (E[3] = v("div", {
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
    ], 64)) : e.node.kind === "cycle" ? (w(), N(ce, { key: 1 }, [
      E[4] || (E[4] = v("p", { class: "wf-panel-hint" }, [
        me("Use it when one step needs to run more than once — retrying a bounded operation or working through repeated passes — until the condition below stops holding. Wire the repeated steps from the "),
        v("strong", null, "each pass"),
        me(" port; the "),
        v("strong", null, "when done"),
        me(" port continues after the loop.")
      ], -1)),
      E[5] || (E[5] = v("div", { class: "wf-panel-label" }, "Repeat while", -1)),
      B(Af, {
        "model-value": c.value,
        schema: e.upstreamSchema,
        root: "input",
        label: "Repeat while",
        "onUpdate:modelValue": h
      }, null, 8, ["model-value", "schema"]),
      v("p", T8, j(f(t8)), 1),
      E[6] || (E[6] = v("div", { class: "wf-panel-label" }, "Max iterations", -1)),
      B(f(qo), {
        "model-value": u.value,
        min: 0,
        "use-grouping": !1,
        class: "wf-input",
        placeholder: "8",
        "aria-label": "Max iterations",
        "onUpdate:modelValue": p
      }, null, 8, ["model-value"]),
      v("p", O8, j(f(n8)), 1)
    ], 64)) : f(zo)(e.node.kind) ? (w(), N(ce, { key: 2 }, [
      v("p", A8, j(f(o8)), 1),
      E[7] || (E[7] = v("div", { class: "wf-panel-label" }, "Items to iterate", -1)),
      x.value.length ? (w(), ue(f(Ft), {
        key: 0,
        "model-value": y.value || null,
        options: x.value,
        "option-label": "label",
        "option-value": "path",
        class: "wf-input",
        placeholder: "Choose an array field…",
        "aria-label": "Items to iterate",
        "onUpdate:modelValue": g
      }, null, 8, ["model-value", "options"])) : (w(), ue(f(ct), {
        key: 1,
        modelValue: y.value,
        "onUpdate:modelValue": E[0] || (E[0] = (A) => y.value = A),
        class: "wf-input wf-mono",
        placeholder: "items",
        "aria-label": "Source array key",
        onChange: $
      }, null, 8, ["modelValue"])),
      E[8] || (E[8] = v("p", { class: "wf-panel-hint" }, "The upstream field holding the array to fan out over — one run of the body per item.", -1)),
      E[9] || (E[9] = v("div", { class: "wf-panel-label" }, "Batch size", -1)),
      B(f(qo), {
        "model-value": b.value,
        min: 1,
        "use-grouping": !1,
        class: "wf-input",
        "aria-label": "Batch size",
        "onUpdate:modelValue": _
      }, null, 8, ["model-value"]),
      v("p", R8, j(f(i8)), 1),
      E[10] || (E[10] = v("div", { class: "wf-panel-label" }, "If an item fails", -1)),
      B(f(Ft), {
        "model-value": m.value,
        options: S,
        "option-label": "label",
        "option-value": "value",
        class: "wf-input",
        "aria-label": "If an item fails",
        "onUpdate:modelValue": C
      }, null, 8, ["model-value"]),
      v("p", D8, j(m.value ? f(r8) : f(s8)), 1)
    ], 64)) : f(ii)(e.node.kind) ? (w(), N(ce, { key: 3 }, [
      E[11] || (E[11] = v("p", { class: "wf-panel-hint" }, "Use it to bring several paths back into one. Choose below whether it waits for every path to finish or continues on the first to arrive.", -1)),
      E[12] || (E[12] = v("div", { class: "wf-panel-label" }, "When to continue", -1)),
      B(f(Ft), {
        "model-value": L.value,
        options: D,
        "option-label": "label",
        "option-value": "value",
        class: "wf-input",
        "aria-label": "When to continue",
        "onUpdate:modelValue": Z
      }, null, 8, ["model-value"]),
      v("p", P8, j(L.value === "wait_all" ? "Waits for every incoming path to finish, then continues once. Use it when parallel work must all complete before the next step." : "Continues the moment the first path arrives, without waiting for the rest. Use it to bring Condition paths back together, where only one ever runs."), 1),
      V.value ? (w(), N("p", L8, [
        B(f(re), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        me(" " + j(V.value), 1)
      ])) : Y("", !0),
      E[13] || (E[13] = v("div", { class: "wf-panel-label" }, "Combine as", -1)),
      B(f(Ft), {
        "model-value": M.value,
        options: R,
        "option-label": "label",
        "option-value": "value",
        class: "wf-input",
        "aria-label": "Combine as",
        "onUpdate:modelValue": k
      }, null, 8, ["model-value"]),
      E[14] || (E[14] = v("p", { class: "wf-panel-hint" }, "How the arriving outputs are shaped before they continue.", -1))
    ], 64)) : Y("", !0);
  }
}), V8 = { class: "fm-top" }, F8 = {
  key: 0,
  class: "fm-note"
}, z8 = {
  key: 1,
  class: "fm-err"
}, H8 = {
  key: 2,
  class: "fm-armbar"
}, U8 = {
  key: 3,
  class: "fm-contract-missing"
}, q8 = {
  key: 4,
  class: "fm-empty fm-no-mapping"
}, W8 = {
  key: 5,
  class: "fm-cols"
}, j8 = {
  class: "fm-col fm-col--src",
  "aria-label": "Source fields"
}, G8 = { class: "fm-col-hd" }, Y8 = { class: "fm-pills" }, X8 = ["aria-expanded", "aria-label", "onClick"], K8 = {
  key: 1,
  class: "fm-twist-sp",
  "aria-hidden": "true"
}, Z8 = ["title", "onClick", "onDragstart"], J8 = { class: "fm-pill-name" }, Q8 = { class: "fm-pill-type" }, eL = {
  key: 0,
  class: "fm-empty"
}, tL = {
  class: "fm-col fm-col--tgt",
  "aria-label": "Target fields"
}, nL = { class: "fm-col-hd" }, oL = { class: "fm-raw" }, iL = ["value", "placeholder"], rL = {
  key: 1,
  class: "fm-rows"
}, sL = {
  key: 0,
  class: "fm-empty"
}, aL = ["data-test", "onDragover", "onDragleave", "onDrop"], lL = ["aria-label", "onClick"], uL = { class: "fm-row-name" }, cL = {
  key: 0,
  class: "fm-req"
}, dL = { class: "fm-row-type" }, fL = {
  key: 1,
  class: "fm-compat fm-compat--warn",
  title: "This field's type may not match the target"
}, pL = {
  key: 0,
  class: "fm-simple-row"
}, hL = ["value", "aria-label", "onChange"], vL = { value: "" }, gL = ["value"], mL = ["aria-label", "onClick"], yL = {
  key: 1,
  class: "fm-row-body"
}, wL = ["value", "aria-label", "onChange"], bL = {
  key: 0,
  value: "skip"
}, kL = ["onClick"], _L = ["value", "placeholder", "aria-label", "onInput"], $L = ["value", "placeholder", "aria-label", "onInput"], EL = ["aria-label", "onClick"], xL = {
  key: 2,
  class: "fm-empty"
}, SL = /* @__PURE__ */ Ce({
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
    const n = e, i = t, o = G([]), r = G(!1), s = G(""), a = G(null), l = G({}), c = G(null), u = G(!1), d = G(!1), p = W(() => n.sourceRoot || "output"), h = W(() => Zh(n.sourceSchema, p.value)), y = W(() => yI(n.sourceSchema, p.value)), b = W(() => h.value.length ? h.value : y.value ? [y.value] : []), m = W(() => yi(n.targetSchema)), x = W(() => m.value.length > 0), S = W(() => !!a.value), $ = W(() => {
      const U = /* @__PURE__ */ new Map(), H = (O) => O.forEach((z) => {
        U.set(z.expr, z), z.children.length && H(z.children);
      });
      return H(b.value), U;
    }), g = W(() => {
      const U = [], H = (O) => {
        for (const z of O)
          U.push(z), z.expandable && l.value[z.path] && H(z.children);
      };
      return H(b.value), U;
    }), C = W(() => {
      const U = [], H = (O) => O.forEach((z) => {
        U.push(z), H(z.children);
      });
      return H(b.value), U;
    }), _ = W(() => r.value ? s.value.trim() ? [] : m.value.filter((U) => U.required).map((U) => U.title || U.key) : hu(m.value, o.value)), L = W(() => r.value ? "" : kI(m.value, o.value)), M = W(() => po(n.targetSchema)), D = W(() => M.value ? !x.value && !r.value ? "No mapping needed" : x.value ? L.value || (d.value ? "Required fields pass through unchanged" : "All required fields mapped") : "Custom mapping" : "Input fields unavailable"), R = W(() => !!L.value || !M.value), V = W(() => d.value ? "" : r.value ? s.value.trim() : wl(o.value));
    function T() {
      if (a.value = null, d.value = !1, !x.value) {
        s.value = gu(n.modelValue), r.value = s.value !== "", o.value = [];
        return;
      }
      const U = bl(n.targetSchema, n.modelValue), H = (n.modelValue || "").trim() ? [] : Qh(n.sourceSchema, n.targetSchema, p.value), O = new Map(H.map((z) => [z.key, z]));
      o.value = U.rows.map((z) => O.get(z.key) || z), d.value = H.length > 0, s.value = U.raw, r.value = U.raw !== "";
    }
    Ne(() => n.resetKey, T, { immediate: !0 }), Ne(V, (U) => i("update:modelValue", U)), Ne(_, (U) => i("update:missing", U), { immediate: !0 });
    function Z(U) {
      return o.value.find((H) => H.key === U) || { key: U, mode: "skip", value: "" };
    }
    function k(U) {
      return (U.mode === "expr" || U.mode === "static") && (U.value ?? "") !== "";
    }
    function I(U) {
      const H = Z(U.key);
      if (H.mode !== "expr" || !H.value) return "neutral";
      const O = $.value.get(H.value.trim());
      return O ? _I(O.type, U.type) : "neutral";
    }
    function E(U) {
      a.value = a.value === U ? null : U;
    }
    function A(U) {
      l.value = { ...l.value, [U]: !l.value[U] };
    }
    function P(U, H) {
      d.value = !1, o.value = o.value.map((O) => O.key === U ? { ...O, mode: "expr", value: H } : O);
    }
    function q(U) {
      a.value && (P(U, a.value), a.value = null);
    }
    function J(U, H) {
      H ? P(U, H) : ee(U), a.value = null;
    }
    function le(U, H) {
      d.value = !1, o.value = o.value.map((O) => O.key === U ? { ...O, mode: H } : O);
    }
    function de(U, H) {
      d.value = !1, o.value = o.value.map((O) => O.key === U ? { ...O, value: H } : O);
    }
    function ee(U) {
      d.value = !1;
      const H = m.value.find((O) => O.key === U);
      o.value = o.value.map((O) => O.key === U ? { key: U, mode: H?.required ? "static" : "skip", value: "", type: O.type } : O), a.value = null;
    }
    function oe(U, H) {
      U.dataTransfer && (U.dataTransfer.setData("text/plain", H), U.dataTransfer.effectAllowed = "copy"), a.value = H;
    }
    function ne(U, H) {
      U.preventDefault(), c.value = H;
    }
    function Q(U) {
      c.value === U && (c.value = null);
    }
    function K(U, H) {
      U.preventDefault();
      const O = U.dataTransfer?.getData("text/plain") || a.value;
      O && (P(H, O), a.value = null), c.value = null;
    }
    function F() {
      d.value = !1, s.value = wl(o.value), r.value = !0, a.value = null;
    }
    function se() {
      const U = bl(n.targetSchema, s.value);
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
        const H = `${p.value}.`;
        return U.value.startsWith(H) ? `From ${U.value.slice(H.length)}` : "Custom mapping";
      }
      return "Choose a field";
    }
    const xe = W(() => `{ field: ${p.value}.value }`);
    return (U, H) => (w(), N("div", {
      class: _e(["fm", { "fm--armed": S.value }]),
      onKeydown: Te
    }, [
      v("div", V8, [
        v("span", {
          class: _e(["fm-status", R.value ? "fm-status--warn" : "fm-status--ok"])
        }, [
          B(f(re), {
            icon: R.value ? "tabler:alert-triangle" : "tabler:circle-check",
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          v("span", null, j(D.value), 1)
        ], 2),
        e.showAssist && M.value ? (w(), N("button", {
          key: 0,
          type: "button",
          class: "fm-ai",
          onClick: H[0] || (H[0] = (O) => e.assistPending ? i("cancel-assist") : i("assist"))
        }, [
          B(f(re), {
            icon: e.assistPending ? "tabler:x" : "tabler:wand",
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          v("span", null, j(e.assistPending ? "Cancel" : "Draft with AI"), 1)
        ])) : Y("", !0)
      ]),
      e.assistPending ? (w(), N("p", F8, "Drafting a field mapping…")) : e.assistError ? (w(), N("p", z8, [
        B(f(re), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        me(" " + j(e.assistError), 1)
      ])) : Y("", !0),
      S.value ? (w(), N("div", H8, [
        B(f(re), {
          icon: "tabler:pointer",
          "aria-hidden": "true"
        }),
        v("span", null, [
          H[2] || (H[2] = me("Mapping ", -1)),
          v("code", null, j(a.value), 1),
          H[3] || (H[3] = me(" — pick a target field, or press Esc.", -1))
        ])
      ])) : Y("", !0),
      e.simple && !M.value ? (w(), N("div", U8, [
        B(f(re), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        H[4] || (H[4] = v("span", null, "This step’s input fields didn’t load. Refresh the step before mapping it.", -1))
      ])) : !x.value && !r.value ? (w(), N("p", q8, " This step takes no input fields, so the connection passes through without a mapping. ")) : (w(), N("div", W8, [
        v("section", j8, [
          v("div", G8, j(e.sourceTitle || "From"), 1),
          v("div", Y8, [
            (w(!0), N(ce, null, Me(g.value, (O) => (w(), N("div", {
              key: O.expr,
              class: "fm-pill-row",
              style: Ge({ "--fm-depth": `${O.depth * 14}px` })
            }, [
              O.expandable ? (w(), N("button", {
                key: 0,
                type: "button",
                class: "fm-twist",
                "aria-expanded": !!l.value[O.path],
                "aria-label": `Expand ${O.name}`,
                onClick: (z) => A(O.path)
              }, [
                B(f(re), {
                  icon: l.value[O.path] ? "tabler:chevron-down" : "tabler:chevron-right",
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ], 8, X8)) : (w(), N("span", K8)),
              v("button", {
                type: "button",
                class: _e(["fm-pill", { "is-sel": a.value === O.expr }]),
                draggable: "true",
                title: O.description || O.expr,
                onClick: (z) => E(O.expr),
                onDragstart: (z) => oe(z, O.expr)
              }, [
                v("span", J8, j(O.name), 1),
                v("span", Q8, j(O.type), 1)
              ], 42, Z8)
            ], 4))), 128)),
            g.value.length ? Y("", !0) : (w(), N("p", eL, " No fields are available from the previous step yet. "))
          ])
        ]),
        v("section", tL, [
          v("div", nL, j(e.targetTitle || "To"), 1),
          r.value && (!e.simple || u.value) ? (w(), N(ce, { key: 0 }, [
            v("label", oL, [
              H[5] || (H[5] = v("span", { class: "fm-raw-lbl" }, "Expression", -1)),
              v("textarea", {
                class: "fm-raw-input",
                value: s.value,
                rows: "4",
                spellcheck: "false",
                placeholder: xe.value,
                "aria-label": "Mapping expression",
                onInput: ye
              }, null, 40, iL)
            ]),
            H[6] || (H[6] = v("p", { class: "fm-hint" }, "Build the complete input with one expression.", -1))
          ], 64)) : r.value ? (w(), N("p", xL, "A custom mapping is configured. Open Advanced mapping to inspect it.")) : (w(), N("div", rL, [
            m.value.length ? Y("", !0) : (w(), N("p", sL, "This target takes no input — nothing to map.")),
            (w(!0), N(ce, null, Me(m.value, (O) => (w(), N("div", {
              key: O.key,
              class: _e(["fm-row", {
                "fm-row--needed": O.required && _.value.includes(O.title || O.key),
                "is-drop": c.value === O.key,
                "is-mapped": k(Z(O.key))
              }]),
              "data-test": `fm-row-${O.key}`,
              onDragover: (z) => ne(z, O.key),
              onDragleave: (z) => Q(O.key),
              onDrop: (z) => K(z, O.key)
            }, [
              v("button", {
                type: "button",
                class: "fm-row-hd",
                "aria-label": S.value ? `Map ${a.value} into ${O.title}` : O.title,
                onClick: (z) => q(O.key)
              }, [
                v("span", uL, j(O.title), 1),
                O.required ? (w(), N("span", cL, "required")) : Y("", !0),
                v("span", dL, j(O.type || "any"), 1),
                I(O) === "mismatch" ? (w(), N("span", fL, "type?")) : Y("", !0),
                S.value ? (w(), ue(f(re), {
                  key: 2,
                  class: "fm-row-drop",
                  icon: "tabler:arrow-bar-to-down",
                  "aria-hidden": "true"
                })) : Y("", !0)
              ], 8, lL),
              e.simple && !u.value ? (w(), N("div", pL, [
                v("select", {
                  class: "fm-simple-value",
                  value: Z(O.key).mode === "expr" ? Z(O.key).value : "",
                  "aria-label": `Choose a source field for ${O.title}`,
                  onChange: (z) => J(O.key, z.target.value)
                }, [
                  v("option", vL, j(be(Z(O.key))), 1),
                  (w(!0), N(ce, null, Me(C.value, (z) => (w(), N("option", {
                    key: z.expr,
                    value: z.expr
                  }, j(z.name), 9, gL))), 128))
                ], 40, hL),
                k(Z(O.key)) ? (w(), N("button", {
                  key: 0,
                  type: "button",
                  class: "fm-clear",
                  "aria-label": `Clear ${O.title}`,
                  title: "Clear",
                  onClick: (z) => ee(O.key)
                }, [
                  B(f(re), {
                    icon: "tabler:x",
                    "aria-hidden": "true"
                  })
                ], 8, mL)) : Y("", !0)
              ])) : (w(), N("div", yL, [
                v("select", {
                  class: "fm-mode",
                  value: Z(O.key).mode,
                  "aria-label": `How to fill ${O.title}`,
                  onChange: (z) => le(O.key, z.target.value)
                }, [
                  H[7] || (H[7] = v("option", { value: "expr" }, "Field / expression", -1)),
                  H[8] || (H[8] = v("option", { value: "static" }, "Fixed value", -1)),
                  O.required ? Y("", !0) : (w(), N("option", bL, "Leave empty"))
                ], 40, wL),
                Z(O.key).mode === "skip" ? (w(), N("button", {
                  key: 0,
                  type: "button",
                  class: "fm-cell fm-cell--empty",
                  onClick: (z) => q(O.key)
                }, j(S.value ? "Drop it here" : "Left empty"), 9, kL)) : Z(O.key).mode === "static" ? (w(), N("input", {
                  key: 1,
                  class: "fm-cell fm-input",
                  value: Z(O.key).value,
                  placeholder: O.description || "value",
                  "aria-label": `${O.title} fixed value`,
                  onInput: (z) => de(O.key, z.target.value)
                }, null, 40, _L)) : (w(), N("input", {
                  key: 2,
                  class: "fm-cell fm-input fm-mono",
                  value: Z(O.key).value,
                  placeholder: a.value || `${p.value}.field`,
                  "aria-label": `${O.title} expression`,
                  onInput: (z) => de(O.key, z.target.value)
                }, null, 40, $L)),
                k(Z(O.key)) ? (w(), N("button", {
                  key: 3,
                  type: "button",
                  class: "fm-clear",
                  "aria-label": `Clear ${O.title}`,
                  title: "Clear",
                  onClick: (z) => ee(O.key)
                }, [
                  B(f(re), {
                    icon: "tabler:x",
                    "aria-hidden": "true"
                  })
                ], 8, EL)) : Y("", !0)
              ]))
            ], 42, aL))), 128))
          ]))
        ])
      ])),
      e.simple && (x.value || r.value) ? (w(), N("button", {
        key: 6,
        type: "button",
        class: "fm-linkbtn",
        onClick: H[1] || (H[1] = (O) => u.value = !u.value)
      }, j(u.value ? "Hide advanced mapping" : "Advanced mapping"), 1)) : x.value && !r.value ? (w(), N("button", {
        key: 7,
        type: "button",
        class: "fm-linkbtn",
        onClick: F
      }, " Write the whole expression myself ")) : x.value && r.value ? (w(), N("button", {
        key: 8,
        type: "button",
        class: "fm-linkbtn",
        onClick: se
      }, " Back to fields ")) : Y("", !0),
      e.simple && u.value && x.value && !r.value ? (w(), N("button", {
        key: 9,
        type: "button",
        class: "fm-linkbtn",
        onClick: F
      }, " Edit the complete expression ")) : Y("", !0),
      e.simple && u.value && x.value && r.value ? (w(), N("button", {
        key: 10,
        type: "button",
        class: "fm-linkbtn",
        onClick: se
      }, " Back to field mapping ")) : Y("", !0)
    ], 34));
  }
}), qr = "The assistant couldn’t generate a mapping.", lg = 11e4;
function ug(e) {
  if (ip(e) === 404) return "The mapping assistant isn’t available yet.";
  const t = e?.response?.data;
  return t ? Zn(t, e instanceof Error && e.message ? e.message : qr) : e instanceof Error && e.message ? e.message : qr;
}
async function CL(e, t, n, i, o = {}, r) {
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
    const { data: a } = await fo.post(`/api/v1/workflows/${encodeURIComponent(e)}/assist/edge`, s, { timeout: lg, signal: r });
    return a && a.success === !1 ? { error: Zn(a, qr) } : a && typeof a.transform == "string" ? { transform: a.transform } : { error: "The assistant returned no mapping." };
  } catch (s) {
    return { error: ug(s) };
  }
}
async function NL(e, t, n, i, o, r, s, a = {}, l) {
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
    const { data: u } = await fo.post(`/api/v1/workflows/${encodeURIComponent(e)}/assist/edge`, c, { timeout: lg, signal: l });
    return u && u.success === !1 ? { error: Zn(u, qr) } : u?.kind === "mapping" && typeof u.transform == "string" ? { kind: "mapping", transform: u.transform, summary: typeof u.summary == "string" ? u.summary : "" } : u?.kind === "condition" && typeof u.predicate == "string" ? { kind: "condition", predicate: u.predicate, summary: typeof u.summary == "string" ? u.summary : "" } : u?.kind === "failure_route" && typeof u.available == "boolean" && u.source_port === "failed" ? { kind: "failure_route", available: u.available, source_port: "failed", summary: typeof u.summary == "string" ? u.summary : "" } : u?.kind === "insert_node" && typeof u.block_id == "string" && typeof u.block_title == "string" ? { kind: "insert_node", block_id: u.block_id, block_title: u.block_title, summary: typeof u.summary == "string" ? u.summary : "" } : { error: "The assistant returned no usable connection preview." };
  } catch (c) {
    return { error: ug(c) };
  }
}
function IL(e) {
  return "transform" in e && typeof e.transform == "string";
}
function ML(e) {
  return "kind" in e;
}
const TL = { class: "wf-edge-route" }, OL = ["title"], AL = ["title"], RL = { class: "wf-panel-foot" }, DL = /* @__PURE__ */ Ce({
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
        const b = await Ka(n.workflowId, 5);
        for (const m of b) {
          const x = await Ul(n.workflowId, m.run_id, y), S = zw(x);
          if (S != null) return S;
        }
      } catch {
      }
      return null;
    }
    async function p() {
      if (!n.edge) return;
      l();
      const y = new AbortController(), b = n.edge.id;
      a = y, r.value = { kind: "loading" };
      const m = await d(n.edge.source_id);
      if (y.signal.aborted || a !== y || n.edge.id !== b) return;
      const x = await CL(
        n.workflowId,
        { id: n.edge.id, source_id: n.edge.source_id, target_id: n.edge.target_id, transform: o.value },
        n.edgeUpstreamSchema,
        n.edgeDownstreamSchema,
        m != null ? { upstreamSample: m } : {},
        y.signal
      );
      y.signal.aborted || a !== y || n.edge.id !== b || (a = null, IL(x) ? (o.value = x.transform, i("update-edge", { transform: x.transform }), r.value = null, s.value++) : r.value = { kind: "error", message: x.error });
    }
    function h() {
      l();
    }
    return rt(l), (y, b) => (w(), N(ce, null, [
      b[2] || (b[2] = v("div", { class: "wf-panel-hdr wf-panel-hdr--edge" }, [
        v("span", { class: "wf-panel-hdr-kind" }, "Connection")
      ], -1)),
      v("h3", TL, [
        v("span", {
          class: "wf-edge-route-name",
          title: e.sourceTitle || "Previous step"
        }, j(e.sourceTitle || "Previous step"), 9, OL),
        B(f(re), {
          icon: "tabler:arrow-right",
          "aria-hidden": "true"
        }),
        v("span", {
          class: "wf-edge-route-name",
          title: e.targetTitle || "Next step"
        }, j(e.targetTitle || "Next step"), 9, AL)
      ]),
      b[3] || (b[3] = v("p", { class: "wf-panel-how" }, "Choose what the next step receives. Matching fields are connected automatically.", -1)),
      b[4] || (b[4] = v("div", { class: "wf-panel-label" }, "Data", -1)),
      B(SL, {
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
      b[5] || (b[5] = v("p", { class: "wf-panel-hint" }, "Select a field on the left, then the field it should fill on the right. Matching names need no setup.", -1)),
      v("div", RL, [
        B(f(we), {
          severity: "danger",
          onClick: b[0] || (b[0] = (m) => i("remove-edge"))
        }, {
          default: ae(() => [
            B(f(re), {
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
}), PL = { class: "wf-panel-hdr wf-panel-hdr--note" }, LL = { class: "wf-panel-hdr-kind" }, BL = { class: "wf-sr-only" }, VL = { class: "wf-panel-foot" }, FL = /* @__PURE__ */ Ce({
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
    }, { immediate: !0 }), (l, c) => (w(), N(ce, null, [
      v("div", PL, [
        v("span", LL, j(o.value ? "Frame" : "Note"), 1)
      ]),
      B(f(gr), {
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
          v("span", BL, j(u.key), 1)
        ]),
        _: 1
      }, 8, ["modelValue", "aria-label"]),
      o.value ? (w(), N(ce, { key: 0 }, [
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
      ], 64)) : (w(), N(ce, { key: 1 }, [
        B(f(Hl), {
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
      v("div", VL, [
        B(f(we), {
          severity: "danger",
          onClick: c[6] || (c[6] = (u) => i("remove-note"))
        }, {
          default: ae(() => [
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
function zL(e) {
  const t = Iw(e), n = t?.properties;
  if (!n || typeof n != "object") return;
  const i = new Set(Array.isArray(t.required) ? t.required.map(String) : []), o = {};
  for (const [r, s] of Object.entries(n)) {
    const a = s && typeof s == "object" ? { ...s } : {};
    i.has(r) && (a.required = !0), o[r] = a;
  }
  return Object.keys(o).length ? o : void 0;
}
function HL(e) {
  const t = zL(e);
  return t ? { config_schema: t } : null;
}
const UL = { class: "wf-panel" }, qL = { class: "wf-panel-hdr-kind" }, WL = { class: "wf-panel-how" }, jL = ["aria-selected", "tabindex"], GL = ["aria-selected", "tabindex"], YL = ["aria-selected", "tabindex"], XL = {
  key: 0,
  class: "wf-ins-tab-dot",
  title: "Sample output pinned locally",
  "aria-hidden": "true"
}, KL = ["aria-selected", "tabindex"], ZL = {
  class: "wf-ins-pane",
  role: "tabpanel",
  "aria-label": "Settings"
}, JL = { class: "wf-boundary-tag" }, QL = { class: "wf-panel-hint" }, e5 = {
  key: 0,
  class: "wf-panel-hint"
}, t5 = {
  key: 1,
  class: "wf-mod-panel"
}, n5 = { class: "wf-mod-panel-bar" }, o5 = { class: "wf-mod-panel-title" }, i5 = {
  key: 0,
  class: "wf-mod-panel-pill"
}, r5 = { class: "wf-mod-panel-inner" }, s5 = { class: "wf-panel-label" }, a5 = {
  key: 0,
  class: "wf-panel-hint"
}, l5 = {
  key: 0,
  class: "wf-panel-label"
}, u5 = {
  key: 1,
  class: "wf-panel-hint"
}, c5 = { class: "wf-panel-hint" }, d5 = {
  key: 4,
  class: "wf-ins-card"
}, f5 = ["onClick"], p5 = {
  class: "wf-ins-pane",
  role: "tabpanel",
  "aria-label": "Input"
}, h5 = { class: "wf-ins-card" }, v5 = { class: "wf-ins-card-title" }, g5 = {
  key: 0,
  class: "wf-ins-card-meta"
}, m5 = {
  key: 1,
  class: "wf-panel-hint"
}, y5 = { class: "wf-ins-card" }, w5 = {
  key: 1,
  class: "wf-panel-hint"
}, b5 = {
  class: "wf-ins-pane",
  role: "tabpanel",
  "aria-label": "Output"
}, k5 = { class: "wf-pin-bar" }, _5 = { class: "wf-pin-bar-txt" }, $5 = {
  key: 0,
  class: "wf-ins-card"
}, E5 = {
  key: 0,
  class: "wf-pin-err"
}, x5 = { class: "wf-pin-actions" }, S5 = { class: "wf-ins-card" }, C5 = { class: "wf-ins-card-title" }, N5 = {
  key: 1,
  class: "wf-panel-hint"
}, I5 = {
  key: 1,
  class: "wf-ins-card"
}, M5 = { class: "wf-ins-card" }, T5 = {
  class: "wf-ins-pane",
  role: "tabpanel",
  "aria-label": "Retries"
}, O5 = {
  key: 1,
  class: "wf-ins-card"
}, A5 = { class: "wf-ins-card" }, R5 = { class: "wf-ins-kv" }, D5 = {
  key: 0,
  class: "is-ok"
}, P5 = {
  key: 1,
  class: "is-warn"
}, L5 = {
  key: 0,
  class: "wf-panel-foot"
}, B5 = { class: "wf-panel-hint wf-panel-pinned-note" }, V5 = {
  key: 1,
  class: "wf-panel-foot"
}, F5 = "wc-schema-form", Rf = /* @__PURE__ */ Ce({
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
      const X = o.indexOf(z);
      if (X < 0) return;
      let pe = -1;
      if (O.key === "ArrowRight" ? pe = (X + 1) % o.length : O.key === "ArrowLeft" ? pe = (X - 1 + o.length) % o.length : O.key === "Home" ? pe = 0 : O.key === "End" && (pe = o.length - 1), pe < 0) return;
      O.preventDefault(), r.value = o[pe], s.value?.querySelectorAll('[role="tab"]')?.[pe]?.focus();
    }
    Ne(() => n.node?.id, () => {
      r.value = "settings", a.value = !1, c.value = "";
    });
    const d = W(() => n.node ? Ho(n.node.kind, n.node.ref) : null), p = G({});
    Ne(() => [n.node?.id, n.node?.config], () => {
      p.value = { ...n.node?.config };
    }, { immediate: !0, flush: "sync" });
    function h(O) {
      p.value = O, i("update-node", { config: O });
    }
    const y = W(() => n.node?.kind === "block" && !!n.node.ref), b = W(() => n.node?.ref ? Os[n.node.ref]?.execution : void 0), m = W(() => y.value && ["function", "tool"].includes(b.value?.kind || "")), x = W(() => y.value && gw(n.node?.ref)), S = W(() => {
      const O = n.node?.ref || "";
      if (!O) return "";
      const z = O.split(":")[0] || "", X = z.split("."), pe = X[X.length - 1] || z;
      return pe ? `${pe.charAt(0).toUpperCase()}${pe.slice(1)} module` : "";
    }), $ = W(() => !n.node || !y.value ? null : HL(Zu(n.node.ref))), g = W(() => n.node?.ref === "kickside.inbox:block.review" && $.value?.config_schema.assignee?.readOnly === !0), C = W(() => g.value && typeof p.value.assignee == "string" && p.value.assignee !== ""), _ = W(() => {
      const O = $.value;
      if (!O || !g.value) return O;
      const z = { ...O.config_schema };
      return delete z.assignee, { config_schema: z };
    });
    function L() {
      if (!C.value) return;
      const O = { ...p.value };
      delete O.assignee, h(O);
    }
    const M = W(() => n.node && y.value ? mw(n.node.ref) : void 0), D = W(() => Mw(_.value, "workflow-extension-node")), R = W(() => Tw(_.value, "workflow-extension-node")), V = W(() => {
      const O = R.value && typeof R.value == "object" ? R.value.properties : null;
      return O && typeof O == "object" && !Array.isArray(O) ? Object.keys(O) : [];
    }), T = W(() => Object.fromEntries(
      V.value.filter((O) => p.value[O] !== void 0).map((O) => [O, p.value[O]])
    )), Z = W(() => !!n.node && fi(n.node.kind)), k = W(() => !!n.node && (Z.value || n.node.pinned === !0 || !!n.node.boundary)), I = W(() => n.node && Z.value ? yw[n.node.kind] : ""), E = W(() => {
      const O = p.value[I.value];
      return O && typeof O == "object" && !Array.isArray(O) ? O : { type: "object", properties: {} };
    }), A = W(() => n.node?.kind === "start" ? "Expected input" : n.node?.kind === "finish" ? "Result" : "Error details");
    function P(O) {
      I.value && h({ ...p.value, [I.value]: O });
    }
    function q(O) {
      !n.node || !O || typeof O != "object" || Array.isArray(O) || h({ ...p.value, ...O });
    }
    function J(O) {
      if (!D.value || !O || typeof O != "object" || Array.isArray(O)) return;
      const z = D.value.key;
      z in O && h({ ...p.value, [z]: O[z] });
    }
    function le(O) {
      if (!n.node) return;
      const z = { ...p.value };
      for (const X of V.value) delete z[X];
      Object.assign(z, O), h(z);
    }
    const de = W(() => {
      const O = p.value.flow_ref;
      return O && typeof O == "object" && !Array.isArray(O) ? String(O.id || n.node?.ref || "") : String(n.node?.ref || "");
    });
    function ee(O) {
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
    const oe = W(() => {
      const O = n.node?.kind;
      return O === "branch" || O === "cycle" || zo(O) || ii(O);
    }), ne = G("");
    Ne(() => n.node?.id, () => {
      ne.value = tt(n.node?.title, n.node?.ref);
    }, { immediate: !0 });
    function Q() {
      const O = ne.value.trim();
      n.node && O && O !== n.node.title && i("update-node", { title: O });
    }
    function K(O) {
      if (!O || typeof O != "object" || Array.isArray(O)) return [];
      const z = O.properties;
      return !z || typeof z != "object" || Array.isArray(z) ? [] : Object.entries(z).map(([X, pe]) => {
        const $e = pe && typeof pe == "object" && !Array.isArray(pe) ? String(pe.type || "any") : "any";
        return { key: X, type: $e };
      });
    }
    const F = W(() => K(n.nodeUpstreamSchema)), se = W(() => {
      if (!n.node) return [];
      const O = n.node.output_schema ?? (n.node.ref ? Os[n.node.ref]?.output_schema : void 0) ?? n.node.child_interface?.output_schema;
      return K(O);
    }), ye = W(() => {
      if (!n.node) return [];
      const O = n.node.error_schema ?? (n.node.ref ? Os[n.node.ref]?.error_schema : void 0) ?? Qf;
      return K(O);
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
      for (const z of se.value)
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
    return (O, z) => (w(), N("aside", UL, [
      B(f(we), {
        class: "wf-panel-close",
        text: "",
        rounded: "",
        severity: "secondary",
        title: "Close",
        "aria-label": "Close inspector",
        onClick: z[0] || (z[0] = (X) => i("close"))
      }, {
        default: ae(() => [
          B(f(re), {
            icon: "tabler:x",
            "aria-hidden": "true"
          })
        ]),
        _: 1
      }),
      e.node && d.value ? (w(), N(ce, { key: 0 }, [
        v("div", {
          class: _e(["wf-panel-hdr", f(Zf)(d.value.hueVar)])
        }, [
          z[19] || (z[19] = v("span", { class: "wf-panel-hdr-dot" }, null, -1)),
          v("span", qL, j(d.value.label), 1)
        ], 2),
        B(f(ct), {
          modelValue: ne.value,
          "onUpdate:modelValue": z[1] || (z[1] = (X) => ne.value = X),
          class: "wf-panel-title-input",
          "aria-label": "Step title",
          onChange: Q,
          onKeydown: nt(Q, ["enter"])
        }, null, 8, ["modelValue"]),
        v("p", WL, j(d.value.blurb), 1),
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
          }, "Settings", 42, jL),
          v("button", {
            type: "button",
            role: "tab",
            class: _e(["wf-ins-tab", r.value === "input" && "is-active"]),
            "aria-selected": r.value === "input",
            tabindex: r.value === "input" ? 0 : -1,
            onClick: z[4] || (z[4] = (X) => r.value = "input"),
            onKeydown: z[5] || (z[5] = (X) => u(X, "input"))
          }, "Input", 42, GL),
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
            e.hasPinnedOutput ? (w(), N("span", XL)) : Y("", !0)
          ], 42, YL),
          v("button", {
            type: "button",
            role: "tab",
            class: _e(["wf-ins-tab", r.value === "retries" && "is-active"]),
            "aria-selected": r.value === "retries",
            tabindex: r.value === "retries" ? 0 : -1,
            onClick: z[8] || (z[8] = (X) => r.value = "retries"),
            onKeydown: z[9] || (z[9] = (X) => u(X, "retries"))
          }, "Retries", 42, KL)
        ], 512),
        Bt(v("div", ZL, [
          Z.value ? (w(), N(ce, { key: 0 }, [
            v("div", JL, [
              B(f(re), {
                icon: "tabler:lock",
                "aria-hidden": "true"
              }),
              z[21] || (z[21] = v("span", null, "Workflow boundary · can’t be removed", -1))
            ]),
            B(ql, {
              mode: "schema",
              "model-value": E.value,
              "reset-key": e.node.id,
              surface: `workflow.boundary.${e.node.kind}`,
              label: A.value,
              onChange: P
            }, null, 8, ["model-value", "reset-key", "surface", "label"]),
            v("p", QL, j(e.node.kind === "start" ? "Describe what someone provides when this Workflow starts." : e.node.kind === "finish" ? "Describe what a successful run returns." : "Describe what a failed run returns."), 1)
          ], 64)) : Y("", !0),
          y.value ? (w(), N(ce, { key: 1 }, [
            g.value ? (w(), N(ce, { key: 0 }, [
              z[23] || (z[23] = v("p", { class: "wf-panel-hint" }, "Review goes to the person running this Flow.", -1)),
              C.value ? (w(), N("p", e5, "This step has a saved assignee from an earlier version.")) : Y("", !0),
              C.value ? (w(), ue(f(we), {
                key: 1,
                severity: "secondary",
                text: "",
                onClick: L
              }, {
                default: ae(() => [...z[22] || (z[22] = [
                  me("Use Flow runner", -1)
                ])]),
                _: 1
              })) : Y("", !0)
            ], 64)) : Y("", !0),
            M.value ? (w(), N("div", t5, [
              v("div", n5, [
                v("span", o5, j(d.value.label) + " Configuration", 1),
                S.value ? (w(), N("span", i5, j(S.value), 1)) : Y("", !0)
              ]),
              v("div", r5, [
                B(Qi, {
                  tag: M.value,
                  schema: f(Zu)(e.node.ref),
                  config: p.value,
                  onChange: q
                }, null, 8, ["tag", "schema", "config"])
              ])
            ])) : D.value ? (w(), N(ce, { key: 2 }, [
              v("div", s5, j(x.value ? "Fixed input overrides" : D.value.title || "Configuration"), 1),
              x.value ? (w(), N("p", a5, " Optional fixed values override matching inputs from the connection. Leave them empty to use incoming data. ")) : Y("", !0),
              B(Qi, {
                tag: D.value.tag,
                schema: D.value.schema,
                config: p.value,
                attrs: { value: p.value },
                onChange: J
              }, null, 8, ["tag", "schema", "config", "attrs"])
            ], 64)) : Y("", !0),
            !M.value && R.value ? (w(), N(ce, { key: 3 }, [
              D.value ? Y("", !0) : (w(), N("div", l5, j(x.value ? "Fixed input overrides" : "Configuration"), 1)),
              x.value && !D.value ? (w(), N("p", u5, " Optional fixed values override matching inputs from the connection. Leave them empty to use incoming data. ")) : Y("", !0),
              B(sg, {
                "workflow-id": e.workflowId,
                "reset-key": e.node.id,
                "config-schema": R.value,
                "current-config": T.value,
                "upstream-schema": e.nodeUpstreamSchema,
                onAccept: le,
                onUndo: le
              }, null, 8, ["workflow-id", "reset-key", "config-schema", "current-config", "upstream-schema"]),
              B(Qi, {
                tag: F5,
                schema: R.value,
                config: p.value,
                onChange: q
              }, null, 8, ["schema", "config"])
            ], 64)) : Y("", !0)
          ], 64)) : Y("", !0),
          f(Jf)(e.node.kind) ? (w(), N(ce, { key: 2 }, [
            z[24] || (z[24] = v("div", { class: "wf-panel-label" }, "Workflow", -1)),
            B(B4, {
              "workflow-id": n.workflowId,
              "selected-id": de.value,
              "upstream-schema": n.nodeUpstreamSchema,
              onSelect: ee
            }, null, 8, ["workflow-id", "selected-id", "upstream-schema"]),
            v("p", c5, j(f(a8)), 1)
          ], 64)) : Y("", !0),
          oe.value ? (w(), ue(B8, {
            key: 3,
            "workflow-id": e.workflowId,
            node: e.node,
            "upstream-schema": e.nodeUpstreamSchema,
            "combine-branch-conflict": e.combineBranchConflict,
            onUpdateNode: z[10] || (z[10] = (X) => i("update-node", X))
          }, null, 8, ["workflow-id", "node", "upstream-schema", "combine-branch-conflict"])) : Y("", !0),
          e.nodeOutEdges && e.nodeOutEdges.length ? (w(), N("div", d5, [
            z[25] || (z[25] = v("div", { class: "wf-ins-card-title" }, "Connected Ports", -1)),
            (w(!0), N(ce, null, Me(e.nodeOutEdges, (X) => (w(), N("button", {
              key: X.edgeId,
              type: "button",
              class: "wf-ins-kv wf-ins-kv--btn",
              onClick: (pe) => i("select-edge", X.edgeId)
            }, [
              v("span", null, j(X.portLabel), 1),
              v("code", {
                class: _e(X.tone === "err" && "is-err")
              }, "→ " + j(X.targetTitle), 3)
            ], 8, f5))), 128))
          ])) : Y("", !0)
        ], 512), [
          [No, r.value === "settings"]
        ]),
        Bt(v("div", p5, [
          v("div", h5, [
            v("div", v5, [
              z[26] || (z[26] = v("span", null, "Upstream Input Payload", -1)),
              e.upstreamSourceTitle ? (w(), N("span", g5, j(e.upstreamSourceTitle), 1)) : Y("", !0)
            ]),
            Te.value != null ? (w(), ue(ic, {
              key: 0,
              text: f(oc)(Te.value)
            }, null, 8, ["text"])) : (w(), N("p", m5, "Run this workflow or pin an upstream step’s sample output to preview incoming data here."))
          ]),
          v("div", y5, [
            z[27] || (z[27] = v("div", { class: "wf-ins-card-title" }, "Expected Upstream Fields", -1)),
            F.value.length ? (w(!0), N(ce, { key: 0 }, Me(F.value, (X) => (w(), N("div", {
              key: X.key,
              class: "wf-ins-kv"
            }, [
              v("span", null, j(X.key), 1),
              v("code", null, j(X.type), 1)
            ]))), 128)) : (w(), N("p", w5, "No typed upstream fields declared yet."))
          ])
        ], 512), [
          [No, r.value === "input"]
        ]),
        Bt(v("div", b5, [
          v("div", k5, [
            v("div", _5, [
              v("strong", null, j(e.hasPinnedOutput ? "Test output pinned" : "Pin test output"), 1),
              v("small", null, j(e.hasPinnedOutput ? "Saved locally for inspecting this step and downstream Input tabs while editing. Test runs still execute every step." : "Save a local sample output to inspect here and in downstream Input tabs while editing."), 1)
            ]),
            v("button", {
              type: "button",
              class: _e(["wf-pin-btn", e.hasPinnedOutput && "is-pinned"]),
              onClick: U
            }, [
              B(f(re), {
                icon: e.hasPinnedOutput ? "tabler:pin-filled" : "tabler:pin",
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              v("span", null, j(e.hasPinnedOutput ? "Pinned" : "Pin data"), 1)
            ], 2)
          ]),
          a.value ? (w(), N("div", $5, [
            z[30] || (z[30] = v("div", { class: "wf-ins-card-title" }, "Pin JSON Snapshot", -1)),
            Bt(v("textarea", {
              "onUpdate:modelValue": z[11] || (z[11] = (X) => l.value = X),
              class: "wf-pin-textarea wf-mono",
              rows: "6",
              "aria-label": "Pinned test output JSON"
            }, null, 512), [
              [dr, l.value]
            ]),
            c.value ? (w(), N("p", E5, j(c.value), 1)) : Y("", !0),
            v("div", x5, [
              B(f(we), {
                size: "small",
                severity: "secondary",
                outlined: "",
                onClick: z[12] || (z[12] = (X) => a.value = !1)
              }, {
                default: ae(() => [...z[28] || (z[28] = [
                  me("Cancel", -1)
                ])]),
                _: 1
              }),
              B(f(we), {
                size: "small",
                onClick: H
              }, {
                default: ae(() => [...z[29] || (z[29] = [
                  me("Save pin", -1)
                ])]),
                _: 1
              })
            ])
          ])) : Y("", !0),
          v("div", S5, [
            v("div", C5, [
              v("span", null, j(e.hasPinnedOutput ? "Pinned Output Snapshot" : "Last Run Output"), 1)
            ]),
            be.value != null ? (w(), ue(ic, {
              key: 0,
              text: f(oc)(be.value)
            }, null, 8, ["text"])) : (w(), N("p", N5, "No output recorded yet. Run the workflow or click Pin data to seed a test snapshot."))
          ]),
          se.value.length ? (w(), N("div", I5, [
            z[31] || (z[31] = v("div", { class: "wf-ins-card-title" }, "Output Schema", -1)),
            (w(!0), N(ce, null, Me(se.value, (X) => (w(), N("div", {
              key: X.key,
              class: "wf-ins-kv"
            }, [
              v("span", null, j(X.key), 1),
              v("code", null, j(X.type), 1)
            ]))), 128))
          ])) : Y("", !0),
          v("div", M5, [
            z[32] || (z[32] = v("div", { class: "wf-ins-card-title" }, "Error Payload Schema", -1)),
            (w(!0), N(ce, null, Me(ye.value, (X) => (w(), N("div", {
              key: X.key,
              class: "wf-ins-kv"
            }, [
              v("span", null, j(X.key), 1),
              v("code", null, j(X.type), 1)
            ]))), 128))
          ])
        ], 512), [
          [No, r.value === "output"]
        ]),
        Bt(v("div", T5, [
          e.node && m.value && b.value ? (w(), ue(e8, {
            key: e.node.id,
            node: e.node,
            execution: b.value,
            onUpdateNode: z[13] || (z[13] = (X) => i("update-node", X))
          }, null, 8, ["node", "execution"])) : (w(), N("div", O5, [...z[33] || (z[33] = [
            v("div", { class: "wf-ins-card-title" }, "Retry Policy", -1),
            v("p", { class: "wf-panel-hint" }, "This step executes without configurable retry overrides.", -1)
          ])])),
          v("div", A5, [
            z[35] || (z[35] = v("div", { class: "wf-ins-card-title" }, "Failure Routing", -1)),
            v("div", R5, [
              z[34] || (z[34] = v("span", null, "On Failed", -1)),
              xe.value ? (w(), N("code", D5, "→ " + j(xe.value.targetTitle), 1)) : (w(), N("code", P5, "Unwired"))
            ])
          ])
        ], 512), [
          [No, r.value === "retries"]
        ]),
        k.value ? (w(), N("div", L5, [
          v("p", B5, [
            B(f(re), {
              icon: "tabler:lock",
              "aria-hidden": "true"
            }),
            z[36] || (z[36] = v("span", null, "This step is required and can’t be deleted.", -1))
          ])
        ])) : (w(), N("div", V5, [
          B(f(we), {
            severity: "danger",
            outlined: "",
            onClick: z[14] || (z[14] = (X) => i("remove-node"))
          }, {
            default: ae(() => [
              B(f(re), {
                icon: "tabler:trash",
                "aria-hidden": "true"
              }),
              z[37] || (z[37] = v("span", null, "Delete step", -1))
            ]),
            _: 1
          })
        ]))
      ], 64)) : e.edge ? (w(), ue(DL, {
        key: 1,
        "workflow-id": n.workflowId,
        edge: e.edge,
        "edge-upstream-schema": e.edgeUpstreamSchema,
        "edge-downstream-schema": e.edgeDownstreamSchema,
        "source-title": e.edgeSourceTitle,
        "target-title": e.edgeTargetTitle,
        onUpdateEdge: z[15] || (z[15] = (X) => i("update-edge", X)),
        onRemoveEdge: z[16] || (z[16] = (X) => i("remove-edge"))
      }, null, 8, ["workflow-id", "edge", "edge-upstream-schema", "edge-downstream-schema", "source-title", "target-title"])) : e.note ? (w(), ue(FL, {
        key: 2,
        note: e.note,
        onUpdateNote: z[17] || (z[17] = (X) => i("update-note", X)),
        onRemoveNote: z[18] || (z[18] = (X) => i("remove-note"))
      }, null, 8, ["note"])) : Y("", !0)
    ]));
  }
}), z5 = {
  key: 0,
  class: "wf-sim-field"
}, H5 = {
  key: 1,
  class: "wf-sim-note"
}, U5 = /* @__PURE__ */ Ce({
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
    return (o, r) => (w(), ue(f(Ht), {
      visible: !0,
      modal: "",
      "dismissable-mask": "",
      header: "Run with input",
      class: "wf-sim-pop",
      "onUpdate:visible": i
    }, {
      footer: ae(() => [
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
          default: ae(() => [
            B(f(re), {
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
        e.hasFields ? (w(), N("div", z5, [
          r[4] || (r[4] = v("span", { class: "wf-sim-label" }, "Input", -1)),
          B(ql, {
            mode: "value",
            schema: e.schema,
            "model-value": e.modelValue,
            "reset-key": e.resetKey,
            rows: 7,
            placeholder: '{ "key": "value" }',
            "onUpdate:modelValue": r[0] || (r[0] = (s) => n("update:modelValue", s)),
            onValid: r[1] || (r[1] = (s) => n("valid", s))
          }, null, 8, ["schema", "model-value", "reset-key"])
        ])) : (w(), N("p", H5, "This Workflow needs no input.")),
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
function cg(e) {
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
const Df = "Mapped automatically", Xa = "Mapped automatically — view", q5 = "Click to open the full mapper.";
function W5(e) {
  return `Mapped ${e} field${e === 1 ? "" : "s"} by name and type.`;
}
const j5 = "What should flow here?", Pf = "e.g. use the first search result’s link", G5 = "Describe what should happen — mapping, branching and failure routes are previewed before anything changes.", Y5 = "Draft", X5 = "Drafting from your description — this can take up to a minute.", K5 = "Here’s the mapping I drafted", Z5 = "Apply", Lf = "Open mapper", Bf = "Redraft", Vf = "Dismiss", Ff = "I couldn’t draft that connection — edit your description and try again, or open the mapper to continue by hand.", J5 = "The connection stays — it needs a mapping before this Workflow can run.", Q5 = { class: "wf-intent-hd" }, e6 = {
  key: 0,
  class: "wf-intent-needs"
}, t6 = {
  key: 1,
  class: "wf-intent-note"
}, n6 = {
  key: 2,
  class: "wf-intent-help"
}, o6 = { class: "wf-intent-foot" }, i6 = { class: "wf-intent-hd" }, r6 = {
  key: 0,
  class: "wf-intent-summary"
}, s6 = {
  key: 1,
  class: "wf-intent-rows"
}, a6 = { class: "wf-intent-src" }, l6 = { class: "wf-intent-tgt" }, u6 = {
  key: 1,
  class: "wf-intent-raw"
}, c6 = {
  key: 2,
  class: "wf-intent-topology"
}, d6 = { class: "wf-intent-step" }, f6 = { class: "wf-intent-raw" }, p6 = {
  key: 3,
  class: "wf-intent-topology"
}, h6 = {
  key: 4,
  class: "wf-intent-topology"
}, v6 = { class: "wf-intent-step" }, g6 = { class: "wf-intent-foot" }, m6 = { class: "wf-intent-hd wf-intent-hd--err" }, y6 = { class: "wf-intent-help" }, w6 = { class: "wf-intent-foot" }, b6 = /* @__PURE__ */ Ce({
  __name: "EdgeIntentPopover",
  props: {
    workflowId: {},
    edge: {},
    availableSteps: {}
  },
  emits: ["accept", "suggest-node", "open-mapper", "dismiss", "measure"],
  setup(e, { emit: t }) {
    const n = e, i = t, { overlayEl: o } = cg((C) => i("measure", C)), r = G("intent"), s = G(""), a = G(null), l = G(""), c = G(null);
    let u = null;
    function d() {
      const C = c.value?.$el;
      C instanceof HTMLInputElement && C.focus();
    }
    je(() => Ue(d));
    function p() {
      u?.abort(), u = null, r.value = "intent", s.value = "", a.value = null, l.value = "", Ue(d);
    }
    Ne(() => n.edge.id, p), rt(() => u?.abort());
    const h = W(() => n.edge.unresolved.map((C) => C.title).filter(Boolean)), y = W(() => {
      const C = a.value?.kind === "mapping" ? a.value.transform : "", _ = ev(C);
      return _ && _.length ? _ : null;
    }), b = W(() => a.value?.kind === "condition" ? "Add a Condition?" : a.value?.kind === "failure_route" ? "Use the Failed route?" : a.value?.kind === "insert_node" ? "Suggested step" : K5), m = W(() => a.value?.kind === "condition" ? "tabler:arrows-split-2" : a.value?.kind === "failure_route" ? "tabler:route-x-2" : a.value?.kind === "insert_node" ? "tabler:box-padding" : "tabler:sparkles"), x = W(() => a.value?.kind === "condition" ? "Add Condition" : a.value?.kind === "failure_route" ? "Use Failed route" : a.value?.kind === "insert_node" ? "Show in palette" : Z5);
    async function S() {
      const C = s.value.trim();
      if (!C || r.value === "drafting") return;
      u?.abort();
      const _ = new AbortController(), L = n.edge.id;
      u = _, r.value = "drafting", l.value = "";
      const M = await NL(
        n.workflowId,
        { id: n.edge.id, source_id: n.edge.sourceId, target_id: n.edge.targetId },
        n.edge.sourceSchema,
        n.edge.targetSchema,
        C,
        n.edge.sourceFailureAvailable,
        n.availableSteps,
        {},
        _.signal
      );
      _.signal.aborted || u !== _ || n.edge.id !== L || (u = null, ML(M) ? (a.value = M, r.value = "preview") : (l.value = M.error || Ff, r.value = "error"));
    }
    function $() {
      const C = a.value;
      C && (C.kind === "insert_node" ? i("suggest-node", C.block_id) : (C.kind !== "failure_route" || C.available) && i("accept", C));
    }
    function g() {
      r.value = "intent", Ue(d);
    }
    return (C, _) => (w(), N("div", {
      ref_key: "overlayEl",
      ref: o,
      class: "wf-intent",
      role: "region",
      "aria-label": "Describe this connection",
      onKeydown: _[6] || (_[6] = nt(Re((L) => i("dismiss"), ["stop", "prevent"]), ["esc"])),
      onPointerdown: _[7] || (_[7] = Re(() => {
      }, ["stop"]))
    }, [
      B(f(we), {
        class: "wf-intent-x",
        text: "",
        rounded: "",
        severity: "secondary",
        "aria-label": "Dismiss",
        title: f(Vf),
        onClick: _[0] || (_[0] = (L) => i("dismiss"))
      }, {
        default: ae(() => [
          B(f(re), {
            icon: "tabler:x",
            "aria-hidden": "true"
          })
        ]),
        _: 1
      }, 8, ["title"]),
      r.value === "intent" || r.value === "drafting" ? (w(), N(ce, { key: 0 }, [
        v("div", Q5, [
          B(f(re), {
            icon: "tabler:wand",
            "aria-hidden": "true"
          }),
          v("span", null, j(f(j5)), 1)
        ]),
        h.value.length ? (w(), N("p", e6, [
          _[8] || (_[8] = me("Needs ", -1)),
          v("strong", null, j(h.value.join(", ")), 1),
          _[9] || (_[9] = me(".", -1))
        ])) : Y("", !0),
        B(f(ct), {
          ref_key: "inputEl",
          ref: c,
          modelValue: s.value,
          "onUpdate:modelValue": _[1] || (_[1] = (L) => s.value = L),
          class: "wf-intent-input",
          placeholder: f(Pf),
          disabled: r.value === "drafting",
          "aria-label": "What should flow across this connection",
          onKeydown: nt(Re(S, ["prevent"]), ["enter"])
        }, null, 8, ["modelValue", "placeholder", "disabled", "onKeydown"]),
        r.value === "drafting" ? (w(), N("p", t6, [
          B(f(xt), {
            class: "wf-status-spinner",
            "stroke-width": "4",
            "aria-label": "Drafting connection"
          }),
          me(" " + j(f(X5)), 1)
        ])) : (w(), N("p", n6, j(f(G5)), 1)),
        v("div", o6, [
          B(f(we), {
            severity: "secondary",
            outlined: "",
            onClick: _[2] || (_[2] = (L) => i("dismiss"))
          }, {
            default: ae(() => [
              me(j(f(Vf)), 1)
            ]),
            _: 1
          }),
          B(f(we), {
            class: "wf-intent-submit",
            disabled: !s.value.trim() || r.value === "drafting",
            loading: r.value === "drafting",
            onClick: S
          }, {
            default: ae(() => [
              r.value !== "drafting" ? (w(), ue(f(re), {
                key: 0,
                icon: "tabler:sparkles",
                "aria-hidden": "true"
              })) : Y("", !0),
              v("span", null, j(f(Y5)), 1)
            ]),
            _: 1
          }, 8, ["disabled", "loading"])
        ])
      ], 64)) : r.value === "preview" ? (w(), N(ce, { key: 1 }, [
        v("div", i6, [
          B(f(re), {
            icon: m.value,
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          v("span", null, j(b.value), 1)
        ]),
        a.value?.summary ? (w(), N("p", r6, j(a.value.summary), 1)) : Y("", !0),
        a.value?.kind === "mapping" ? (w(), N("div", s6, [
          y.value && y.value.length ? (w(!0), N(ce, { key: 0 }, Me(y.value, (L) => (w(), N("div", {
            key: L.key,
            class: "wf-intent-row"
          }, [
            v("code", a6, j(L.rhs), 1),
            B(f(re), {
              icon: "tabler:arrow-right",
              "aria-hidden": "true"
            }),
            v("code", l6, j(L.key), 1)
          ]))), 128)) : (w(), N("code", u6, j(a.value.transform), 1))
        ])) : a.value?.kind === "condition" ? (w(), N("div", c6, [
          v("span", d6, [
            B(f(re), {
              icon: "tabler:arrows-split-2",
              "aria-hidden": "true"
            }),
            _[10] || (_[10] = me("Condition", -1))
          ]),
          v("code", f6, j(a.value.predicate), 1),
          _[11] || (_[11] = v("p", { class: "wf-intent-help" }, "The current connection becomes the True path. The False path stays visible for you to connect.", -1))
        ])) : a.value?.kind === "failure_route" ? (w(), N("div", p6, [
          v("span", {
            class: _e(["wf-intent-step", !a.value.available && "is-unavailable"])
          }, [
            B(f(re), {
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
        ])) : a.value?.kind === "insert_node" ? (w(), N("div", h6, [
          v("span", v6, [
            B(f(re), {
              icon: "tabler:box-padding",
              "aria-hidden": "true"
            }),
            me(j(a.value.block_title), 1)
          ]),
          _[14] || (_[14] = v("p", { class: "wf-intent-help" }, "This is an existing Workflow step. Choose it from the palette before the graph changes.", -1))
        ])) : Y("", !0),
        v("div", g6, [
          B(f(we), {
            severity: "secondary",
            outlined: "",
            onClick: g
          }, {
            default: ae(() => [
              me(j(f(Bf)), 1)
            ]),
            _: 1
          }),
          a.value?.kind === "mapping" ? (w(), ue(f(we), {
            key: 0,
            severity: "secondary",
            outlined: "",
            onClick: _[3] || (_[3] = (L) => i("open-mapper"))
          }, {
            default: ae(() => [
              me(j(f(Lf)), 1)
            ]),
            _: 1
          })) : Y("", !0),
          B(f(we), {
            class: "wf-intent-submit",
            disabled: a.value?.kind === "failure_route" && !a.value.available,
            onClick: $
          }, {
            default: ae(() => [
              B(f(re), {
                icon: "tabler:check",
                "aria-hidden": "true"
              }),
              v("span", null, j(x.value), 1)
            ]),
            _: 1
          }, 8, ["disabled"])
        ])
      ], 64)) : (w(), N(ce, { key: 2 }, [
        v("div", m6, [
          B(f(re), {
            icon: "tabler:alert-triangle",
            "aria-hidden": "true"
          }),
          _[15] || (_[15] = v("span", null, "Couldn’t draft that", -1))
        ]),
        B(f(Xe), {
          class: "wf-intent-err",
          severity: "error",
          closable: !1
        }, {
          default: ae(() => [
            me(j(l.value || f(Ff)), 1)
          ]),
          _: 1
        }),
        B(f(ct), {
          ref_key: "inputEl",
          ref: c,
          modelValue: s.value,
          "onUpdate:modelValue": _[4] || (_[4] = (L) => s.value = L),
          class: "wf-intent-input",
          placeholder: f(Pf),
          "aria-label": "What should flow across this connection",
          onKeydown: nt(Re(S, ["prevent"]), ["enter"])
        }, null, 8, ["modelValue", "placeholder", "onKeydown"]),
        v("p", y6, j(f(J5)), 1),
        v("div", w6, [
          B(f(we), {
            severity: "secondary",
            outlined: "",
            onClick: _[5] || (_[5] = (L) => i("open-mapper"))
          }, {
            default: ae(() => [
              me(j(f(Lf)), 1)
            ]),
            _: 1
          }),
          B(f(we), {
            class: "wf-intent-submit",
            disabled: !s.value.trim(),
            onClick: S
          }, {
            default: ae(() => [
              B(f(re), {
                icon: "tabler:refresh",
                "aria-hidden": "true"
              }),
              v("span", null, j(f(Bf)), 1)
            ]),
            _: 1
          }, 8, ["disabled"])
        ])
      ], 64))
    ], 544));
  }
}), k6 = { class: "wf-automap-hd" }, _6 = { class: "wf-automap-title" }, $6 = { class: "wf-automap-count" }, E6 = { class: "wf-automap-pairs" }, x6 = ["title"], S6 = { class: "wf-automap-src" }, C6 = { class: "wf-automap-tgt" }, N6 = { class: "wf-automap-hint" }, I6 = { class: "wf-automap-tracelbl" }, M6 = {
  key: 0,
  class: "wf-automap-why"
}, T6 = 2600, O6 = 1200, A6 = /* @__PURE__ */ Ce({
  __name: "AutoMapReveal",
  props: {
    entry: {}
  },
  emits: ["open", "dismiss", "measure"],
  setup(e, { emit: t }) {
    const n = e, i = t, { overlayEl: o } = cg((h) => i("measure", h)), r = G("reveal"), s = G(!1);
    let a = null;
    const l = W(() => n.entry.result.fields), c = W(() => W5(l.value.length));
    function u(h) {
      a && clearTimeout(a), a = setTimeout(() => {
        r.value = "trace";
      }, h);
    }
    function d() {
      a && (clearTimeout(a), a = null);
    }
    function p() {
      r.value === "reveal" && u(O6);
    }
    return je(() => u(T6)), rt(() => {
      a && clearTimeout(a);
    }), (h, y) => (w(), N("div", {
      ref_key: "overlayEl",
      ref: o,
      class: "wf-automap",
      onPointerdown: y[7] || (y[7] = Re(() => {
      }, ["stop"]))
    }, [
      r.value === "reveal" ? (w(), ue(f(we), {
        key: 0,
        class: "wf-automap-card",
        severity: "secondary",
        outlined: "",
        "aria-label": `${f(Df)}. ${c.value}. Open mapping`,
        onMouseenter: d,
        onMouseleave: p,
        onClick: y[0] || (y[0] = (b) => i("open", e.entry.id))
      }, {
        default: ae(() => [
          v("span", k6, [
            B(f(re), {
              icon: "tabler:wand",
              "aria-hidden": "true"
            }),
            v("span", _6, j(f(Df)), 1),
            v("span", $6, j(c.value), 1)
          ]),
          v("span", E6, [
            (w(!0), N(ce, null, Me(l.value, (b) => (w(), N("span", {
              key: b.key,
              class: "wf-automap-pair",
              title: b.why
            }, [
              v("code", S6, j(b.sourceName), 1),
              B(f(re), {
                icon: "tabler:arrow-right",
                "aria-hidden": "true"
              }),
              v("code", C6, j(b.title), 1)
            ], 8, x6))), 128))
          ]),
          v("span", N6, j(f(q5)), 1)
        ]),
        _: 1
      }, 8, ["aria-label"])) : (w(), N("div", {
        key: 1,
        class: _e(["wf-automap-trace", { "is-open": s.value }]),
        onMouseenter: y[3] || (y[3] = (b) => s.value = !0),
        onMouseleave: y[4] || (y[4] = (b) => s.value = !1),
        onFocusin: y[5] || (y[5] = (b) => s.value = !0),
        onFocusout: y[6] || (y[6] = (b) => s.value = !1)
      }, [
        B(f(we), {
          class: "wf-automap-tracebtn",
          text: "",
          rounded: "",
          severity: "secondary",
          "aria-label": f(Xa),
          title: f(Xa),
          onClick: y[1] || (y[1] = (b) => i("open", e.entry.id))
        }, {
          default: ae(() => [
            B(f(re), {
              icon: "tabler:wand",
              "aria-hidden": "true"
            }),
            v("span", I6, j(f(Xa)), 1)
          ]),
          _: 1
        }, 8, ["aria-label", "title"]),
        B(f(we), {
          class: "wf-automap-tracex",
          text: "",
          rounded: "",
          severity: "secondary",
          "aria-label": "Dismiss automatic mapping explanation",
          onClick: y[2] || (y[2] = (b) => i("dismiss", e.entry.id))
        }, {
          default: ae(() => [
            B(f(re), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }),
        s.value ? (w(), N("div", M6, [
          (w(!0), N(ce, null, Me(l.value, (b) => (w(), N("p", {
            key: b.key,
            class: "wf-automap-whyline"
          }, j(b.why), 1))), 128))
        ])) : Y("", !0)
      ], 34))
    ], 544));
  }
}), R6 = { class: "wf-top" }, D6 = { class: "wf-top-identity" }, P6 = ["title"], L6 = {
  key: 1,
  class: "wf-top-slash",
  "aria-hidden": "true"
}, B6 = ["title"], V6 = { class: "wf-top-status-full" }, F6 = { class: "wf-top-status-short" }, z6 = {
  key: 3,
  class: "wf-top-count"
}, H6 = { class: "wf-toolbar-menu-wrap" }, U6 = ["disabled"], q6 = ["aria-pressed"], W6 = { class: "wf-toolbar-menu-wrap" }, j6 = ["disabled"], G6 = /* @__PURE__ */ Ce({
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
    const n = e, i = W(() => Iv(n.publishedVersion)), o = W(() => i.value ? "Choose when this Workflow runs" : _l), r = W(() => i.value ? "Add trigger" : `Add trigger unavailable. ${_l}.`), s = W(() => n.publishedVersion > 0 && !n.hasDraftChanges ? {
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
      const $ = G(!1), g = G(null), C = G(null);
      async function _() {
        $.value = !$.value, $.value && (await Ue(), C.value?.querySelector("button:not(:disabled)")?.focus());
      }
      function L(R = !1) {
        $.value && ($.value = !1, R && Ue(() => g.value?.focus()));
      }
      async function M(R) {
        $.value = !1, await Ue(), g.value?.focus(), R();
      }
      function D(R) {
        if (R.key === "Escape") {
          R.preventDefault(), L(!0);
          return;
        }
        if (R.key !== "ArrowDown" && R.key !== "ArrowUp" && R.key !== "Home" && R.key !== "End") return;
        const V = Array.from(C.value?.querySelectorAll("button:not(:disabled)") || []);
        if (!V.length) return;
        R.preventDefault();
        const T = V.indexOf(document.activeElement), Z = R.key === "Home" ? 0 : R.key === "End" ? V.length - 1 : R.key === "ArrowDown" ? (T + 1 + V.length) % V.length : (T - 1 + V.length) % V.length;
        V[Z].focus();
      }
      return { open: $, button: g, menu: C, toggle: _, close: L, choose: M, onKeydown: D };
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
      const g = $?.$el;
      return g instanceof HTMLElement ? g : null;
    }
    function b($) {
      u.button.value = y($);
    }
    function m($) {
      u.menu.value = y($);
    }
    function x($) {
      d.button.value = y($);
    }
    function S($) {
      d.menu.value = y($);
    }
    return ($, g) => (w(), N("header", R6, [
      v("div", D6, [
        B(f(we), {
          severity: "secondary",
          text: "",
          rounded: "",
          title: "Back to Workflows",
          "aria-label": "Back to Workflows",
          onClick: g[0] || (g[0] = (C) => a("back"))
        }, {
          default: ae(() => [
            B(f(re), {
              icon: "tabler:arrow-left",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }),
        e.workflowFolder ? (w(), N("span", {
          key: 0,
          class: "wf-top-folder",
          title: e.workflowFolder
        }, [
          B(f(re), {
            icon: "tabler:folder",
            "aria-hidden": "true"
          }),
          v("span", null, j(e.workflowFolder), 1)
        ], 8, P6)) : Y("", !0),
        e.workflowFolder && e.workflowTitle ? (w(), N("span", L6, "/")) : Y("", !0),
        e.workflowTitle ? (w(), N("span", {
          key: 2,
          class: "wf-top-title",
          title: e.workflowTitle
        }, j(e.workflowTitle), 9, B6)) : Y("", !0),
        v("span", {
          class: _e(["wf-top-status", `is-${s.value.tone}`])
        }, [
          g[20] || (g[20] = v("span", {
            class: "wf-top-status-dot",
            "aria-hidden": "true"
          }, null, -1)),
          v("span", V6, j(s.value.full), 1),
          v("span", F6, j(s.value.short), 1)
        ], 2),
        e.countLabel ? (w(), N("span", z6, j(e.countLabel), 1)) : Y("", !0)
      ]),
      g[32] || (g[32] = v("div", { class: "wf-top-spacer" }, null, -1)),
      B(f(ob), { class: "wf-edit-actions" }, {
        default: ae(() => [
          B(f(we), {
            severity: "secondary",
            outlined: "",
            disabled: !e.canUndo || e.viewingRun,
            title: "Undo (⌘Z)",
            "aria-label": "Undo",
            onClick: g[1] || (g[1] = (C) => a("undo"))
          }, {
            default: ae(() => [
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
            onClick: g[2] || (g[2] = (C) => a("redo"))
          }, {
            default: ae(() => [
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
            onClick: g[3] || (g[3] = (C) => a("edit-connections", l(C)))
          }, {
            default: ae(() => [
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
      g[33] || (g[33] = v("span", { class: "wf-vsep" }, null, -1)),
      v("div", H6, [
        B(f(we), {
          ref: b,
          class: "wf-toolbar-compactable",
          severity: "secondary",
          outlined: !f(u).open.value,
          title: "View controls",
          "aria-label": "View controls",
          "aria-haspopup": "menu",
          "aria-expanded": f(u).open.value,
          onClick: p
        }, {
          default: ae(() => [
            B(f(re), {
              icon: "tabler:layout-grid",
              "aria-hidden": "true"
            }),
            g[21] || (g[21] = v("span", null, "View", -1))
          ]),
          _: 1
        }, 8, ["outlined", "aria-expanded"]),
        f(u).open.value ? (w(), N("div", {
          key: 0,
          class: "wf-toolbar-menu-backdrop",
          onClick: g[4] || (g[4] = (C) => f(u).close())
        })) : Y("", !0),
        f(u).open.value ? (w(), N("div", {
          key: 1,
          ref: m,
          class: "wf-toolbar-menu",
          role: "menu",
          "aria-label": "View controls",
          onKeydown: g[9] || (g[9] = //@ts-ignore
          (...C) => f(u).onKeydown && f(u).onKeydown(...C))
        }, [
          v("button", {
            role: "menuitem",
            onClick: g[5] || (g[5] = (C) => f(u).choose(() => a("fit")))
          }, [
            B(f(re), {
              icon: "tabler:maximize",
              "aria-hidden": "true"
            }),
            g[22] || (g[22] = me("Fit view", -1))
          ]),
          v("button", {
            role: "menuitem",
            disabled: e.viewingRun,
            onClick: g[6] || (g[6] = (C) => f(u).choose(() => a("auto-layout")))
          }, [
            B(f(re), {
              icon: "tabler:layout-distribute-vertical",
              "aria-hidden": "true"
            }),
            g[23] || (g[23] = me("Auto layout", -1))
          ], 8, U6),
          v("button", {
            role: "menuitem",
            onClick: g[7] || (g[7] = (C) => f(u).choose(() => a("toggle-direction")))
          }, [
            B(f(re), {
              icon: e.layoutDir === "TB" ? "tabler:arrow-right" : "tabler:arrow-down",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            me("Lay out " + j(e.layoutDir === "TB" ? "left to right" : "top to bottom"), 1)
          ]),
          g[24] || (g[24] = v("span", {
            class: "wf-toolbar-menu-sep",
            role: "separator"
          }, null, -1)),
          v("button", {
            role: "menuitem",
            "data-testid": "palette-toggle",
            "aria-pressed": e.paletteOpen,
            onClick: g[8] || (g[8] = (C) => f(u).choose(() => a("toggle-palette")))
          }, [
            B(f(re), {
              icon: e.paletteOpen ? "tabler:layout-sidebar-left-collapse" : "tabler:layout-sidebar-left-expand",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            me(j(e.paletteOpen ? "Hide steps" : "Show steps"), 1)
          ], 8, q6)
        ], 544)) : Y("", !0)
      ]),
      B(f(we), {
        class: "wf-toolbar-compactable",
        severity: "secondary",
        outlined: !(e.runsOpen || e.viewingRun),
        title: "Past runs",
        "aria-label": "Past runs",
        onClick: g[10] || (g[10] = (C) => a("toggle-runs", l(C)))
      }, {
        default: ae(() => [
          B(f(re), {
            icon: "tabler:history",
            "aria-hidden": "true"
          }),
          g[25] || (g[25] = v("span", null, "Past runs", -1))
        ]),
        _: 1
      }, 8, ["outlined"]),
      B(f(we), {
        class: "wf-toolbar-compactable wf-hide-phone",
        severity: "secondary",
        outlined: !e.historyOpen,
        title: "Version history",
        "aria-label": "Versions",
        onClick: g[11] || (g[11] = (C) => a("toggle-history", l(C)))
      }, {
        default: ae(() => [
          B(f(re), {
            icon: "tabler:versions",
            "aria-hidden": "true"
          }),
          g[26] || (g[26] = v("span", null, "Versions", -1))
        ]),
        _: 1
      }, 8, ["outlined"]),
      g[34] || (g[34] = v("span", { class: "wf-vsep" }, null, -1)),
      B(f(we), {
        class: "wf-toolbar-compactable wf-hide-phone",
        severity: "secondary",
        outlined: "",
        disabled: !i.value,
        title: o.value,
        "aria-label": r.value,
        onClick: g[12] || (g[12] = (C) => a("add-trigger", l(C)))
      }, {
        default: ae(() => [
          B(f(re), {
            icon: "tabler:plug-connected",
            "aria-hidden": "true"
          }),
          g[27] || (g[27] = v("span", null, "Add trigger", -1))
        ]),
        _: 1
      }, 8, ["disabled", "title", "aria-label"]),
      g[35] || (g[35] = v("div", { class: "wf-top-spacer" }, null, -1)),
      e.viewingRun && e.runActive ? Y("", !0) : (w(), ue(f(we), {
        key: 0,
        severity: e.runActive ? "secondary" : void 0,
        disabled: e.simBusy,
        loading: e.simBusy,
        title: e.runActive ? "Close the run view. The run itself keeps going." : "Run with an input",
        onClick: g[13] || (g[13] = (C) => a("run", l(C)))
      }, {
        default: ae(() => [
          e.simBusy ? Y("", !0) : (w(), ue(f(re), {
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
        onClick: g[14] || (g[14] = (C) => a("run-published", l(C)))
      }, {
        default: ae(() => [...g[28] || (g[28] = [
          me("Run published", -1)
        ])]),
        _: 1
      }, 8, ["disabled"]),
      v("div", W6, [
        B(f(we), {
          ref: x,
          text: "",
          rounded: "",
          severity: f(d).open.value ? void 0 : "secondary",
          title: "More workflow actions",
          "aria-label": "More workflow actions",
          "aria-haspopup": "menu",
          "aria-expanded": f(d).open.value,
          onClick: h
        }, {
          default: ae(() => [
            B(f(re), {
              icon: "tabler:dots",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["severity", "aria-expanded"]),
        f(d).open.value ? (w(), N("div", {
          key: 0,
          class: "wf-toolbar-menu-backdrop",
          onClick: g[15] || (g[15] = (C) => f(d).close())
        })) : Y("", !0),
        f(d).open.value ? (w(), N("div", {
          key: 1,
          ref: S,
          class: "wf-toolbar-menu",
          role: "menu",
          "aria-label": "More workflow actions",
          onKeydown: g[18] || (g[18] = //@ts-ignore
          (...C) => f(d).onKeydown && f(d).onKeydown(...C))
        }, [
          v("button", {
            role: "menuitem",
            onClick: g[16] || (g[16] = (C) => f(d).choose(() => a("share", f(d).button.value)))
          }, [
            B(f(re), {
              icon: "tabler:share",
              "aria-hidden": "true"
            }),
            g[29] || (g[29] = me("Share", -1))
          ]),
          v("button", {
            role: "menuitem",
            disabled: !e.publishedVersion || e.exportBusy,
            onClick: g[17] || (g[17] = (C) => f(d).choose(() => a("export")))
          }, [
            B(f(re), {
              icon: "tabler:download",
              "aria-hidden": "true"
            }),
            g[30] || (g[30] = me("Export", -1))
          ], 8, j6)
        ], 544)) : Y("", !0)
      ]),
      B(f(we), {
        class: "wf-publish-btn",
        severity: "secondary",
        outlined: "",
        disabled: e.publishBusy,
        loading: e.publishBusy,
        title: "Publish this workflow",
        onClick: g[19] || (g[19] = (C) => a("publish"))
      }, {
        default: ae(() => [
          e.publishBusy ? Y("", !0) : (w(), ue(f(re), {
            key: 0,
            icon: "tabler:rocket",
            "aria-hidden": "true"
          })),
          g[31] || (g[31] = v("span", null, "Publish", -1))
        ]),
        _: 1
      }, 8, ["disabled", "loading"])
    ]));
  }
}), Y6 = { class: "kx-modal-head-icon" }, X6 = { class: "kx-modal-body" }, K6 = {
  class: "wf-connections-form",
  "aria-describedby": "wf-connection-help"
}, Z6 = { class: "wf-connections-field" }, J6 = {
  key: 0,
  id: "wf-connection-source-error",
  role: "alert"
}, Q6 = { class: "wf-connections-field" }, eB = {
  key: 0,
  id: "wf-connection-target-error",
  role: "alert"
}, tB = {
  class: "wf-connections-existing",
  "aria-labelledby": "wf-connections-existing-title"
}, nB = { key: 1 }, oB = /* @__PURE__ */ Ce({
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
    function p(b) {
      b || i("close");
    }
    function h(b) {
      b.composedPath().find((x) => x instanceof HTMLElement && x.getAttribute("role") === "combobox")?.getAttribute("aria-expanded") !== "true" && i("close");
    }
    function y() {
      a.value = !0;
      const b = l.value;
      !b || !s.value || (i("create", {
        source: b.nodeId,
        sourceHandle: b.handle,
        target: s.value,
        targetHandle: n.targetHandle
      }), i("close"));
    }
    return (b, m) => (w(), ue(f(Ht), {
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
      header: ae(() => [
        v("span", Y6, [
          B(f(re), {
            icon: "tabler:arrows-join-2",
            "aria-hidden": "true"
          })
        ]),
        m[3] || (m[3] = v("div", { class: "kx-modal-head-text" }, [
          v("div", { class: "kx-modal-head-title" }, "Edit connections"),
          v("div", {
            id: "wf-connection-help",
            class: "kx-modal-head-sub"
          }, " Create a connection without dragging on the canvas, or remove an existing connection below. ")
        ], -1))
      ]),
      footer: ae(() => [
        B(f(we), {
          severity: "secondary",
          text: "",
          onClick: m[2] || (m[2] = (x) => i("close"))
        }, {
          default: ae(() => [...m[8] || (m[8] = [
            me("Close", -1)
          ])]),
          _: 1
        }),
        B(f(we), {
          disabled: e.disabled,
          onClick: y
        }, {
          default: ae(() => [...m[9] || (m[9] = [
            me("Create connection", -1)
          ])]),
          _: 1
        }, 8, ["disabled"])
      ]),
      default: ae(() => [
        v("div", X6, [
          v("div", K6, [
            v("div", Z6, [
              m[4] || (m[4] = v("label", { for: "wf-connection-source" }, [
                me("From "),
                v("span", { "aria-hidden": "true" }, "*")
              ], -1)),
              B(f(Ft), {
                modelValue: r.value,
                "onUpdate:modelValue": m[0] || (m[0] = (x) => r.value = x),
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
              u.value ? (w(), N("small", J6, "Choose a source step and output.")) : Y("", !0)
            ]),
            v("div", Q6, [
              m[5] || (m[5] = v("label", { for: "wf-connection-target" }, [
                me("To "),
                v("span", { "aria-hidden": "true" }, "*")
              ], -1)),
              B(f(Ft), {
                modelValue: s.value,
                "onUpdate:modelValue": m[1] || (m[1] = (x) => s.value = x),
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
              d.value ? (w(), N("small", eB, "Choose a destination step.")) : Y("", !0)
            ])
          ]),
          v("section", tB, [
            m[7] || (m[7] = v("h3", { id: "wf-connections-existing-title" }, "Existing connections", -1)),
            e.edges.length ? (w(), N("ul", nB, [
              (w(!0), N(ce, null, Me(e.edges, (x) => (w(), N("li", {
                key: x.id
              }, [
                v("span", null, j(x.label), 1),
                B(f(we), {
                  text: "",
                  rounded: "",
                  severity: "danger",
                  disabled: e.disabled,
                  "aria-label": `Delete ${x.label}`,
                  title: "Delete connection",
                  onClick: (S) => i("remove", x.id)
                }, {
                  default: ae(() => [
                    B(f(re), {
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
              default: ae(() => [...m[6] || (m[6] = [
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
}), iB = { class: "wf-drop-search" }, rB = {
  class: "wf-drop-list",
  role: "listbox"
}, sB = ["aria-selected", "onMouseenter", "onClick"], aB = { class: "wf-drop-title" }, lB = { class: "wf-drop-cat" }, uB = {
  key: 0,
  class: "wf-drop-empty"
}, cB = /* @__PURE__ */ Ce({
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
    }), (d, p) => (w(), N(ce, null, [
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
        v("div", iB, [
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
            [dr, o.value]
          ])
        ]),
        v("ul", rB, [
          (w(!0), N(ce, null, Me(a.value, (h, y) => (w(), N("li", {
            key: h.paletteId
          }, [
            v("button", {
              class: _e(["wf-drop-item", { on: y === r.value }]),
              role: "option",
              "aria-selected": y === r.value,
              onMouseenter: (b) => r.value = y,
              onClick: (b) => i("pick", h)
            }, [
              B(f(re), {
                icon: h.icon,
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              v("span", aB, j(h.title), 1),
              v("span", lB, j(h.category), 1)
            ], 42, sB)
          ]))), 128)),
          a.value.length ? Y("", !0) : (w(), N("li", uB, "No steps match."))
        ])
      ], 4)
    ], 64));
  }
}), dB = ["aria-label"], fB = { class: "wf-pp-head" }, pB = { class: "wf-pp-title" }, hB = { class: "wf-pp-sec-label" }, vB = { class: "wf-pp-search" }, gB = { class: "wf-pp-step-list" }, mB = ["onClick"], yB = { class: "wf-pp-action-label" }, wB = {
  key: 0,
  class: "wf-pp-empty"
}, bB = { class: "wf-pp-conn-list" }, kB = ["data-edge-id"], _B = { class: "wf-pp-conn-to" }, $B = { class: "wf-pp-conn-map" }, EB = { class: "wf-pp-conn-actions" }, xB = ["title", "aria-label", "onClick"], SB = ["title", "aria-label", "onClick"], CB = ["title", "aria-label", "onClick"], NB = ["title", "aria-label", "onClick"], IB = { class: "wf-pp-conn" }, MB = { class: "wf-pp-conn-to" }, TB = { class: "wf-pp-conn-map" }, OB = {
  key: 0,
  class: "wf-pp-search"
}, AB = { class: "wf-pp-step-list" }, RB = ["onClick"], DB = { class: "wf-pp-action-label" }, PB = { class: "wf-pp-sec-label" }, LB = ["onClick"], BB = { class: "wf-pp-action-label" }, VB = {
  key: 2,
  class: "wf-pp-empty"
}, FB = {
  key: 1,
  class: "wf-pp-empty"
}, zB = /* @__PURE__ */ Ce({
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
      const x = u.value;
      return x ? n.routeTargets.filter((S) => `${S.title} ${S.kind}`.toLowerCase().includes(x)) : n.routeTargets;
    }), p = W(() => {
      const x = u.value;
      return x ? n.quickSteps.filter((S) => `${S.title} ${S.subtitle || ""} ${S.category || ""}`.toLowerCase().includes(x)) : n.quickSteps;
    });
    function h(x) {
      r.value = x, s.value = "", o.value = !0;
    }
    function y() {
      o.value = !1, s.value = "";
    }
    function b(x) {
      o.value = !1, s.value = "", i("insert-step", x, r.value);
    }
    function m(x) {
      x.key === "Escape" && (x.preventDefault(), o.value ? y() : i("close"));
    }
    return je(() => window.addEventListener("keydown", m)), rt(() => window.removeEventListener("keydown", m)), (x, S) => (w(), N(ce, null, [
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
        v("div", fB, [
          v("div", pB, [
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
            B(f(re), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ])
        ]),
        o.value ? (w(), N(ce, { key: 0 }, [
          v("div", hB, [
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
          v("div", vB, [
            B(f(re), {
              icon: "tabler:search",
              "aria-hidden": "true"
            }),
            Bt(v("input", {
              "onUpdate:modelValue": S[2] || (S[2] = ($) => s.value = $),
              type: "search",
              placeholder: "Search steps…",
              "aria-label": "Search steps"
            }, null, 512), [
              [dr, s.value]
            ])
          ]),
          v("div", gB, [
            (w(!0), N(ce, null, Me(p.value, ($) => (w(), N("button", {
              key: $.paletteId,
              type: "button",
              class: "wf-pp-action",
              onClick: (g) => b($)
            }, [
              B(f(re), {
                icon: $.icon,
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              v("span", yB, j($.title), 1)
            ], 8, mB))), 128)),
            p.value.length ? Y("", !0) : (w(), N("p", wB, "No steps match “" + j(s.value) + "”.", 1))
          ])
        ], 64)) : l.value ? (w(), N(ce, { key: 1 }, [
          v("div", bB, [
            (w(!0), N(ce, null, Me(e.connections, ($) => (w(), N("div", {
              key: $.edgeId,
              class: "wf-pp-conn wf-pp-conn--multi",
              "data-edge-id": $.edgeId
            }, [
              v("div", _B, "→ " + j($.targetTitle), 1),
              v("div", $B, j($.mappingSummary), 1),
              v("div", EB, [
                v("button", {
                  type: "button",
                  class: "wf-pp-mini-btn",
                  title: `Jump to ${$.targetTitle}`,
                  "aria-label": `Jump to ${$.targetTitle}`,
                  onClick: (g) => i("jump-node", $.targetId)
                }, [
                  B(f(re), {
                    icon: "tabler:arrow-right",
                    "aria-hidden": "true"
                  }),
                  S[10] || (S[10] = v("span", null, "Jump", -1))
                ], 8, xB),
                e.readOnly ? Y("", !0) : (w(), N("button", {
                  key: 0,
                  type: "button",
                  class: "wf-pp-mini-btn",
                  title: `Edit mapping to ${$.targetTitle}`,
                  "aria-label": `Edit mapping to ${$.targetTitle}`,
                  onClick: (g) => i("edit-edge", $.edgeId)
                }, [
                  B(f(re), {
                    icon: "tabler:pencil",
                    "aria-hidden": "true"
                  }),
                  S[11] || (S[11] = v("span", null, "Map", -1))
                ], 8, SB)),
                !e.readOnly && e.quickSteps.length ? (w(), N("button", {
                  key: 1,
                  type: "button",
                  class: "wf-pp-mini-btn",
                  title: `Insert step before ${$.targetTitle}`,
                  "aria-label": `Insert step before ${$.targetTitle}`,
                  onClick: (g) => h($.edgeId)
                }, [
                  B(f(re), {
                    icon: "tabler:circle-plus",
                    "aria-hidden": "true"
                  }),
                  S[12] || (S[12] = v("span", null, "Insert", -1))
                ], 8, CB)) : Y("", !0),
                e.readOnly ? Y("", !0) : (w(), N("button", {
                  key: 2,
                  type: "button",
                  class: "wf-pp-mini-btn wf-pp-mini-btn--danger",
                  title: `Disconnect ${$.targetTitle}`,
                  "aria-label": `Disconnect ${$.targetTitle}`,
                  onClick: (g) => i("disconnect-edge", $.edgeId)
                }, [
                  B(f(re), {
                    icon: "tabler:unlink",
                    "aria-hidden": "true"
                  })
                ], 8, NB))
              ])
            ], 8, kB))), 128))
          ]),
          !e.readOnly && e.quickSteps.length ? (w(), N("button", {
            key: 0,
            type: "button",
            class: "wf-pp-action",
            onClick: S[3] || (S[3] = ($) => h(void 0))
          }, [
            B(f(re), {
              icon: "tabler:plus",
              "aria-hidden": "true"
            }),
            S[13] || (S[13] = v("span", null, "+ Connect another step…", -1))
          ])) : Y("", !0)
        ], 64)) : a.value ? (w(), N(ce, { key: 2 }, [
          v("div", IB, [
            v("div", MB, "→ " + j(a.value.targetTitle), 1),
            v("div", TB, j(a.value.mappingSummary), 1)
          ]),
          v("button", {
            type: "button",
            class: "wf-pp-action",
            onClick: S[4] || (S[4] = ($) => i("jump-node", a.value.targetId))
          }, [
            B(f(re), {
              icon: "tabler:arrow-right",
              "aria-hidden": "true"
            }),
            v("span", null, "Jump to “" + j(a.value.targetTitle) + "”", 1)
          ]),
          e.readOnly ? Y("", !0) : (w(), N("button", {
            key: 0,
            type: "button",
            class: "wf-pp-action",
            onClick: S[5] || (S[5] = ($) => i("edit-edge", a.value.edgeId))
          }, [
            B(f(re), {
              icon: "tabler:pencil",
              "aria-hidden": "true"
            }),
            S[14] || (S[14] = v("span", null, "Edit payload mapping", -1))
          ])),
          !e.readOnly && e.quickSteps.length ? (w(), N("button", {
            key: 1,
            type: "button",
            class: "wf-pp-action",
            onClick: S[6] || (S[6] = ($) => h(a.value.edgeId))
          }, [
            B(f(re), {
              icon: "tabler:circle-plus",
              "aria-hidden": "true"
            }),
            v("span", null, j(c.value ? "+ Insert recovery step…" : "+ Insert step between…"), 1)
          ])) : Y("", !0),
          e.readOnly ? Y("", !0) : (w(), N("button", {
            key: 2,
            type: "button",
            class: "wf-pp-action wf-pp-action--danger",
            onClick: S[7] || (S[7] = ($) => i("disconnect-edge", a.value.edgeId))
          }, [
            B(f(re), {
              icon: "tabler:unlink",
              "aria-hidden": "true"
            }),
            v("span", null, "Disconnect " + j(e.portLabel) + " edge", 1)
          ]))
        ], 64)) : (w(), N(ce, { key: 3 }, [
          !e.readOnly && (e.routeTargets.length || e.quickSteps.length) ? (w(), N("div", OB, [
            B(f(re), {
              icon: "tabler:search",
              "aria-hidden": "true"
            }),
            Bt(v("input", {
              "onUpdate:modelValue": S[8] || (S[8] = ($) => s.value = $),
              type: "search",
              placeholder: "Filter steps or targets…",
              "aria-label": "Filter steps or targets"
            }, null, 512), [
              [dr, s.value]
            ])
          ])) : Y("", !0),
          v("div", AB, [
            d.value.length && !e.readOnly ? (w(), N(ce, { key: 0 }, [
              S[15] || (S[15] = v("div", { class: "wf-pp-sec-label" }, "Route to existing step", -1)),
              (w(!0), N(ce, null, Me(d.value, ($) => (w(), N("button", {
                key: $.nodeId,
                type: "button",
                class: "wf-pp-action",
                onClick: (g) => i("connect-existing", $.nodeId)
              }, [
                B(f(re), {
                  icon: $.icon,
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                v("span", DB, "Route to " + j($.title), 1)
              ], 8, RB))), 128))
            ], 64)) : Y("", !0),
            p.value.length && !e.readOnly ? (w(), N(ce, { key: 1 }, [
              v("div", PB, "Or add a new step on " + j(e.portLabel), 1),
              (w(!0), N(ce, null, Me(p.value, ($) => (w(), N("button", {
                key: $.paletteId,
                type: "button",
                class: "wf-pp-action",
                onClick: (g) => i("insert-step", $)
              }, [
                B(f(re), {
                  icon: $.icon,
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                v("span", BB, "+ Add " + j($.title), 1)
              ], 8, LB))), 128))
            ], 64)) : Y("", !0),
            !e.readOnly && u.value && !d.value.length && !p.value.length ? (w(), N("p", VB, " No targets or steps match “" + j(s.value) + "”. ", 1)) : Y("", !0)
          ]),
          e.readOnly ? (w(), N("p", FB, "This port is not connected in this run.")) : Y("", !0)
        ], 64))
      ], 14, dB)
    ], 64));
  }
}), HB = ["disabled"], UB = ["disabled"], qB = ["disabled"], WB = ["title"], jB = {
  key: 0,
  class: "wf-err-code"
}, GB = { class: "wf-body" }, YB = {
  key: 0,
  class: "wf-snap-guides",
  "aria-hidden": "true"
}, XB = ["x1", "x2"], KB = ["y1", "y2"], ZB = {
  key: 1,
  class: "wf-drag-hud",
  role: "status",
  "aria-live": "polite"
}, JB = {
  key: 3,
  class: "wf-empty-canvas"
}, QB = {
  key: 4,
  class: "wf-run-fail-strip",
  role: "status"
}, eV = { class: "wf-run-fail-strip-txt" }, tV = { key: 0 }, nV = {
  key: 7,
  class: "wf-canvas-loading"
}, oV = /* @__PURE__ */ Ce({
  __name: "WorkflowCanvasView",
  props: {
    workflowId: {},
    model: {}
  },
  emits: ["back", "open-workflow"],
  setup(e, { emit: t }) {
    const n = e, i = n.workflowId, o = Yf(n.model), r = Pe(o, "rootEl"), s = Pe(o, "canvasEl"), a = Pe(o, "shareHost"), l = t;
    return (c, u) => (w(), N("div", {
      ref_key: "rootEl",
      ref: r,
      class: _e(["wf-canvas-root", { "wf--run": f(o).runState.active || !!f(o).viewingRun }]),
      tabindex: "0",
      onKeydown: u[30] || (u[30] = //@ts-ignore
      (...d) => f(o).onKeyDown && f(o).onKeyDown(...d))
    }, [
      B(f(cp), { group: "node-delete" }),
      B(G6, {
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
      f(o).publishedRunOpen ? (w(), ue(k4, {
        key: 0,
        "workflow-id": f(i),
        "published-version": f(o).publishedVersion,
        onClose: f(o).closePublishedRun
      }, null, 8, ["workflow-id", "published-version", "onClose"])) : Y("", !0),
      f(o).connectionsOpen ? (w(), ue(oB, {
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
      f(o).runsOpen ? (w(), ue(BP, {
        key: 2,
        rows: f(o).runRows,
        loading: f(o).runsLoading,
        error: f(o).runsError,
        onSelect: f(o).viewRun,
        onClose: f(o).closeRuns
      }, null, 8, ["rows", "loading", "error", "onSelect", "onClose"])) : Y("", !0),
      f(o).simOpen ? (w(), ue(U5, {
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
      f(o).historyOpen ? (w(), ue(g4, {
        key: 4,
        "workflow-id": f(i),
        "definition-edit-seq": f(o).definitionEditSeq,
        onClose: f(o).closeHistory,
        onRestore: u[4] || (u[4] = (d) => l("open-workflow", d))
      }, null, 8, ["workflow-id", "definition-edit-seq", "onClose"])) : Y("", !0),
      f(o).addTriggerOpen ? (w(), ue(x4, {
        key: 5,
        "workflow-id": f(i),
        "published-version": f(o).publishedVersion,
        onClose: f(o).closeAddTrigger
      }, null, 8, ["workflow-id", "published-version", "onClose"])) : Y("", !0),
      f(o).shareOpen ? (w(), N("div", {
        key: 6,
        ref_key: "shareHost",
        ref: a
      }, null, 512)) : Y("", !0),
      f(o).dropPicker ? (w(), ue(cB, {
        key: 7,
        items: f(o).catalog,
        x: f(o).dropPicker.x,
        y: f(o).dropPicker.y,
        onPick: f(o).dropPickerPick,
        onClose: f(o).closeDropPicker
      }, null, 8, ["items", "x", "y", "onPick", "onClose"])) : Y("", !0),
      f(o).paneMenu ? (w(), N(ce, { key: 8 }, [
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
          style: Ge({ left: f(o).paneMenu.x + "px", top: f(o).paneMenu.y + "px" })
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
            u[31] || (u[31] = me(" Add step…", -1))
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
            u[32] || (u[32] = me(" Add note", -1))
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
            u[33] || (u[33] = me(" Add frame", -1))
          ])
        ], 4)
      ], 64)) : Y("", !0),
      f(o).nodeMenu ? (w(), N(ce, { key: 9 }, [
        v("div", {
          class: "wf-ctx-backdrop",
          onClick: u[10] || (u[10] = //@ts-ignore
          (...d) => f(o).closeNodeMenu && f(o).closeNodeMenu(...d)),
          onContextmenu: u[11] || (u[11] = Re(
            //@ts-ignore
            (...d) => f(o).closeNodeMenu && f(o).closeNodeMenu(...d),
            ["prevent"]
          ))
        }, null, 32),
        v("div", {
          class: "wf-ctx",
          role: "menu",
          "aria-label": "Step actions",
          style: Ge({ left: f(o).nodeMenu.x + "px", top: f(o).nodeMenu.y + "px" })
        }, [
          v("button", {
            type: "button",
            class: "wf-ctx-item",
            role: "menuitem",
            disabled: f(o).nodeMenuLocked,
            onClick: u[12] || (u[12] = //@ts-ignore
            (...d) => f(o).nodeMenuCopy && f(o).nodeMenuCopy(...d))
          }, [
            B(f(re), {
              icon: "tabler:copy",
              "aria-hidden": "true"
            }),
            u[34] || (u[34] = v("span", null, "Copy", -1)),
            u[35] || (u[35] = v("kbd", { class: "wf-ctx-kbd" }, "⌘C", -1))
          ], 8, HB),
          v("button", {
            type: "button",
            class: "wf-ctx-item",
            role: "menuitem",
            disabled: f(o).nodeMenuLocked,
            onClick: u[13] || (u[13] = //@ts-ignore
            (...d) => f(o).nodeMenuDuplicate && f(o).nodeMenuDuplicate(...d))
          }, [
            B(f(re), {
              icon: "tabler:squares-diagonal",
              "aria-hidden": "true"
            }),
            u[36] || (u[36] = v("span", null, "Duplicate", -1)),
            u[37] || (u[37] = v("kbd", { class: "wf-ctx-kbd" }, "⌘D", -1))
          ], 8, UB),
          u[40] || (u[40] = v("div", {
            class: "wf-ctx-sep",
            role: "separator"
          }, null, -1)),
          v("button", {
            type: "button",
            class: "wf-ctx-item wf-ctx-item--danger",
            role: "menuitem",
            disabled: f(o).nodeMenuLocked,
            onClick: u[14] || (u[14] = //@ts-ignore
            (...d) => f(o).nodeMenuDelete && f(o).nodeMenuDelete(...d))
          }, [
            B(f(re), {
              icon: "tabler:trash",
              "aria-hidden": "true"
            }),
            u[38] || (u[38] = v("span", null, "Delete", -1)),
            u[39] || (u[39] = v("kbd", { class: "wf-ctx-kbd" }, "⌫", -1))
          ], 8, qB)
        ], 4)
      ], 64)) : Y("", !0),
      B(f(Jw), { position: "top-center" }),
      f(o).viewingRun ? (w(), ue(f(Xe), {
        key: 10,
        class: "wf-banner wf-banner--run",
        pt: { content: { class: "wf-run-notice-content" }, text: { class: "wf-run-notice-body" } },
        severity: "info",
        closable: !1
      }, {
        default: ae(() => [
          B(f($t), {
            class: "wf-run-version-tag",
            severity: f(Do)(f(o).viewingRun.flow_ref?.version ?? 0).kind === "published" ? "secondary" : "warn",
            value: f(Do)(f(o).viewingRun.flow_ref?.version ?? 0).label,
            title: f(Do)(f(o).viewingRun.flow_ref?.version ?? 0).title
          }, null, 8, ["severity", "value", "title"]),
          v("span", {
            class: "wf-run-notice-text",
            title: `Viewing run ${f(vr)(f(o).viewingRun.run_id)} · ${f(io)(f(Uo)(f(o).viewingRun))} · started ${f(jt)(f(o).viewingRun.started_at)} — read-only.`
          }, "Viewing run " + j(f(vr)(f(o).viewingRun.run_id)) + " · " + j(f(io)(f(Uo)(f(o).viewingRun))) + " · started " + j(f(jt)(f(o).viewingRun.started_at)) + " — read-only.", 9, WB),
          B(f(we), {
            class: "wf-run-notice-action",
            onClick: f(o).stopRun
          }, {
            default: ae(() => [...u[41] || (u[41] = [
              me("Back to editing", -1)
            ])]),
            _: 1
          }, 8, ["onClick"])
        ]),
        _: 1
      })) : Y("", !0),
      f(o).error ? (w(), ue(f(Xe), {
        key: 11,
        class: "wf-banner wf-banner--error",
        pt: { content: { class: "wf-err-content" } },
        severity: "error",
        closable: "",
        onClose: u[15] || (u[15] = (d) => f(o).error = "")
      }, {
        default: ae(() => [
          v("span", null, j(f(o).errorView.message), 1),
          f(o).errorView.code ? (w(), N("span", jB, j(f(o).errorView.code), 1)) : Y("", !0)
        ]),
        _: 1
      })) : Y("", !0),
      v("div", GB, [
        f(o).paletteOpen && !f(o).viewingRun ? (w(), ue(C3, {
          key: 0,
          items: f(o).catalog,
          loading: f(o).catalogLoading || f(o).loading && !f(o).documentReady,
          errors: f(o).catalogErrors,
          onPlace: f(o).placeItem,
          onPlaceNote: u[16] || (u[16] = () => f(o).placeNote()),
          onPlaceFrame: u[17] || (u[17] = () => f(o).placeFrame())
        }, null, 8, ["items", "loading", "errors", "onPlace"])) : Y("", !0),
        v("main", {
          ref_key: "canvasEl",
          ref: s,
          class: _e(["wf-canvas", { "wf--space-pan": f(o).spacePanning }]),
          onDrop: u[20] || (u[20] = //@ts-ignore
          (...d) => f(o).onDrop && f(o).onDrop(...d)),
          onDragover: u[21] || (u[21] = //@ts-ignore
          (...d) => f(o).onDragOver && f(o).onDragOver(...d)),
          onMousemove: u[22] || (u[22] = //@ts-ignore
          (...d) => f(o).onCanvasMouseMove && f(o).onCanvasMouseMove(...d))
        }, [
          f(o).dragGuideScreen && (f(o).dragGuideScreen.x != null || f(o).dragGuideScreen.y != null) ? (w(), N("svg", YB, [
            f(o).dragGuideScreen.x != null ? (w(), N("line", {
              key: 0,
              class: "wf-snap-guide",
              x1: f(o).dragGuideScreen.x,
              y1: "0",
              x2: f(o).dragGuideScreen.x,
              y2: "100%"
            }, null, 8, XB)) : Y("", !0),
            f(o).dragGuideScreen.y != null ? (w(), N("line", {
              key: 1,
              class: "wf-snap-guide",
              x1: "0",
              y1: f(o).dragGuideScreen.y,
              x2: "100%",
              y2: f(o).dragGuideScreen.y
            }, null, 8, KB)) : Y("", !0)
          ])) : Y("", !0),
          B(f($h), {
            id: f(o).flowId,
            nodes: f(o).flowNodes,
            "onUpdate:nodes": u[18] || (u[18] = (d) => f(o).flowNodes = d),
            edges: f(o).flowEdges,
            "onUpdate:edges": u[19] || (u[19] = (d) => f(o).flowEdges = d),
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
              B(f(Av), {
                "pattern-color": "var(--wf-dot)",
                gap: 20,
                size: 1.25
              }),
              B(f(OO), {
                position: "bottom-left",
                "show-interactive": !1
              }),
              f(o).inspectorVisible ? Y("", !0) : (w(), ue(f(h3), {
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
          f(o).dragHudText ? (w(), N("div", ZB, j(f(o).dragHudText), 1)) : Y("", !0),
          f(o).portPopoverModel ? (w(), ue(zB, {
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
          f(o).isEmpty ? (w(), N("div", JB, [...u[42] || (u[42] = [
            uw('<div class="wf-empty-flow" aria-hidden="true"><span class="wf-gnode wf-gnode--start"></span><span class="wf-gwire"></span><span class="wf-gnode wf-gnode--block"></span><span class="wf-gwire"></span><span class="wf-gnode wf-gnode--block"></span></div><p class="wf-empty-title">Add your first step</p><p class="wf-empty-sub">Drag a Start or Block from the left — or press ⌘K to search.</p>', 3)
          ])])) : Y("", !0),
          f(o).viewingRun && f(o).failedNode ? (w(), N("div", QB, [
            B(f(re), {
              icon: "tabler:alert-triangle",
              "aria-hidden": "true"
            }),
            v("span", eV, [
              v("strong", null, j(f(o).failedNodeTitle), 1),
              u[43] || (u[43] = me(" failed", -1)),
              f(o).failedReason ? (w(), N("span", tV, ": " + j(f(o).failedReason), 1)) : Y("", !0),
              u[44] || (u[44] = me(".", -1))
            ]),
            B(f(we), {
              severity: "secondary",
              outlined: "",
              onClick: f(o).openFailedDetails
            }, {
              default: ae(() => [
                B(f(re), {
                  icon: "tabler:list-search",
                  "aria-hidden": "true"
                }),
                u[45] || (u[45] = v("span", null, "View details", -1))
              ]),
              _: 1
            }, 8, ["onClick"])
          ])) : Y("", !0),
          f(o).connectStatus && f(o).connectStatus !== "neutral" && f(o).connectHintPosition ? (w(), N("div", {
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
          (w(!0), N(ce, null, Me(f(o).autoMapAnchored, (d) => (w(), ue(A6, {
            key: d.id,
            entry: d.entry,
            style: Ge({ left: d.left + "px", top: d.top + "px", visibility: d.placed ? "visible" : "hidden", "--wf-overlay-max-height": d.maxHeight + "px" }),
            onMeasure: (p) => f(o).measureAuto(d.id, p),
            onOpen: f(o).openAutoMapped,
            onDismiss: f(o).dismissAutoMapped
          }, null, 8, ["entry", "style", "onMeasure", "onOpen", "onDismiss"]))), 128)),
          f(o).pendingEdge && f(o).pendingAnchor ? (w(), ue(b6, {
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
          f(o).loading ? (w(), N("div", nV, [
            B(f(xt), {
              class: "wf-status-spinner",
              "stroke-width": "4",
              "aria-label": "Loading workflow canvas"
            })
          ])) : Y("", !0)
        ], 34),
        !f(o).panelOpen && (f(o).hasSelection || f(o).viewingRun) ? (w(), ue(f(we), {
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
            B(f(re), {
              icon: "tabler:chevron-left",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["onClick"])) : Y("", !0),
        f(o).narrowEditor ? (w(), ue(f(Zw), {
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
          "onUpdate:visible": u[26] || (u[26] = (d) => {
            d || f(o).closeInspector();
          })
        }, {
          default: ae(() => [
            f(o).viewingRun ? (w(), ue(Tf, {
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
              onRerun: u[23] || (u[23] = (d) => f(o).rerunSameInput(f(o).viewingRun)),
              onTogglePin: f(o).togglePinOutput,
              onSelectNode: f(o).focusNode
            }, null, 8, ["workflow-id", "run", "node", "node-status", "node-headers", "pinned-output", "answer-route", "onClose", "onExitRun", "onTogglePin", "onSelectNode"])) : f(o).hasSelection ? (w(), ue(Rf, {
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
              onSelectNode: u[24] || (u[24] = (d) => f(o).select("node", d)),
              onSelectEdge: u[25] || (u[25] = (d) => f(o).select("edge", d))
            }, null, 8, ["workflow-id", "node", "edge", "note", "catalog", "edge-upstream-schema", "edge-downstream-schema", "edge-source-title", "edge-target-title", "node-upstream-schema", "combine-branch-conflict", "node-out-edges", "has-pinned-output", "pinned-output", "upstream-source-title", "upstream-pinned-output", "latest-run-input", "latest-run-output", "onUpdateNode", "onRemoveNode", "onUpdateEdge", "onRemoveEdge", "onUpdateNote", "onRemoveNote", "onClose", "onTogglePin"])) : Y("", !0)
          ]),
          _: 1
        }, 8, ["visible"])) : (w(), N(ce, { key: 3 }, [
          f(o).panelOpen && f(o).viewingRun ? (w(), ue(Tf, {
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
            onRerun: u[27] || (u[27] = (d) => f(o).rerunSameInput(f(o).viewingRun)),
            onTogglePin: f(o).togglePinOutput,
            onSelectNode: f(o).focusNode
          }, null, 8, ["workflow-id", "run", "node", "node-status", "node-headers", "pinned-output", "answer-route", "onClose", "onExitRun", "onTogglePin", "onSelectNode"])) : f(o).panelOpen && f(o).hasSelection ? (w(), ue(Rf, {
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
            onSelectNode: u[28] || (u[28] = (d) => f(o).select("node", d)),
            onSelectEdge: u[29] || (u[29] = (d) => f(o).select("edge", d))
          }, null, 8, ["workflow-id", "node", "edge", "note", "catalog", "edge-upstream-schema", "edge-downstream-schema", "edge-source-title", "edge-target-title", "node-upstream-schema", "combine-branch-conflict", "node-out-edges", "has-pinned-output", "pinned-output", "upstream-source-title", "upstream-pinned-output", "latest-run-input", "latest-run-output", "onUpdateNode", "onRemoveNode", "onUpdateEdge", "onRemoveEdge", "onUpdateNote", "onRemoveNote", "onClose", "onTogglePin"])) : Y("", !0)
        ], 64))
      ])
    ], 34));
  }
}), iV = /* @__PURE__ */ Ce({
  __name: "WorkflowCanvas",
  props: {
    workflowId: {},
    workflowTitle: {},
    workflowFolder: {},
    runId: {}
  },
  emits: ["back", "open-workflow", "published"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = G(""), r = G(""), s = G(!1), a = W(() => (n.workflowTitle || "").trim() || o.value), l = W(() => (n.workflowFolder || "").trim() || r.value), c = new II(), u = G(0), d = G(!0), p = G(""), h = vt(null), y = vt(null);
    let b = 0;
    function m(te = null) {
      b += 1;
      const fe = Nn.value?.getRootNode();
      h.value = fe?.activeElement instanceof HTMLElement ? fe.activeElement : null, y.value = te ?? Nn.value?.querySelector(
        'button[aria-label="More workflow actions"]'
      ) ?? null;
    }
    async function x() {
      const te = b, fe = h.value, he = y.value ?? Nn.value?.querySelector(
        'button[aria-label="More workflow actions"]'
      ) ?? null;
      await Ue();
      const Ae = Nn.value?.getRootNode();
      await dp({
        root: Ae ?? null,
        target: fe,
        fallback: he,
        isCurrent: () => te === b
      }) && (b += 1, h.value = null, y.value = null);
    }
    const S = vt([]), $ = vt([]), g = G(/* @__PURE__ */ new Map()), C = G(ff(n.workflowId));
    Ne(() => n.workflowId, (te) => {
      C.value = ff(te);
    });
    const _ = W(() => new Set(Object.keys(C.value)));
    function L(te, fe) {
      const he = { ...C.value };
      te in he && fe === void 0 || te in he && fe !== void 0 && JSON.stringify(he[te]) === JSON.stringify(fe) ? delete he[te] : he[te] = fe, C.value = he, XT(n.workflowId, he), Kt();
    }
    const M = G(null), D = G(null), R = G(null), V = W(() => R.value ? `${R.value.nodeId}:${R.value.portId}` : null);
    function T() {
      R.value && (R.value = null);
    }
    function Z(te) {
      M.value !== te && (M.value = te);
    }
    function k(te) {
      D.value !== te && (D.value = te);
    }
    function I(te) {
      k(String(te.edge.id));
    }
    function E(te) {
      D.value === String(te.edge.id) && k(null);
    }
    const A = G(""), P = G({ x: null, y: null }), q = W(() => (u.value, c.doc.direction)), J = G([]), le = G([]), de = G(!0), ee = W(() => {
      const te = /* @__PURE__ */ new Map();
      for (const fe of J.value) {
        const he = String(fe.kind);
        fe.ref || he === "start" || he === "finish" || he === "error" || te.has(he) || te.set(he, fe.title);
      }
      return [...te].map(([fe, he]) => ({ kind: fe, title: he }));
    }), oe = G(np()), ne = G(""), Q = Uw(), K = ap();
    Ne(ne, (te) => {
      te && (Q.add({ severity: "success", summary: "Workflow updated", detail: te, life: 5e3 }), ne.value = "");
    });
    const F = G(null), se = G([]), {
      panelOpen: ye,
      paletteOpen: Te,
      historyOpen: be,
      addTriggerOpen: xe,
      shareOpen: U,
      shareHost: H
    } = hT(), {
      selectedNodeId: O,
      selectedNoteId: z,
      selectedNode: X,
      selectedEdge: pe,
      selectedNote: $e,
      hasSelection: Ie,
      select: ke,
      clearSelection: Oe,
      onNodeClick: De,
      onEdgeClick: Ve,
      onPaneClick: lt,
      updateNode: ft,
      updateEdge: ho,
      updateNote: qn,
      removeNodeById: xn,
      removeSelectedNode: un,
      removeSelectedEdge: cn,
      removeEdge: dn,
      removeSelectedNote: vo,
      deleteSelection: fs
    } = pT({
      doc: () => c.doc,
      revision: u,
      readOnly: () => !!F.value,
      apply: (te) => mo(te),
      openInspector: () => {
        ye.value = !0;
      },
      reportError: (te) => {
        p.value = te;
      },
      getMultiSelectedIds: () => ws.value.filter((te) => te.type !== "wfContainer").map((te) => String(te.id)),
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
    function ps(te) {
      T(), fn(), De(te);
    }
    function ki(te) {
      T(), fn(), Ve(te);
    }
    function _i() {
      T(), fn(), lt();
    }
    function hs(te, fe, he) {
      const Ae = `${te}:${fe}`;
      if (V.value === Ae) {
        T();
        return;
      }
      c.doc.nodes[te] && ke("node", te), R.value = { nodeId: te, portId: fe, rect: he };
    }
    const vs = W(() => !!F.value);
    let Rt = () => {
    };
    rn(uu, {
      activePortKey: V,
      hoveredNodeId: M,
      hoveredEdgeId: D,
      readOnly: vs,
      onPortClick: hs,
      onNodeHover: Z,
      onEdgeHover: k,
      onEdgeInsert: (te, fe) => Rt(te, fe),
      onOpenAnswerRoute: (te) => {
        te && Xf.navigate(te);
      }
    });
    const {
      publishBusy: Sn,
      publishedVersion: Cn,
      exportBusy: $i,
      loadPublishedState: gs,
      exportDefinition: Ei,
      definitionEditSeq: ms,
      doPublish: ge
    } = bT({
      engine: c,
      workflowId: n.workflowId,
      revision: u,
      error: p,
      notice: ne,
      historyOpen: be,
      publishIssues: g,
      rebuild: Kt,
      select: ke,
      published: (te) => i("published", { kind: "flow", id: n.workflowId, version: te })
    }), ie = { wfNode: ht(Nh), wfNote: ht(jh), wfFrame: ht(Gh), wfContainer: ht(Yh) }, ve = { "mapping-completeness": ht(Xh) }, Ke = `wf-${n.workflowId}`, { fitView: Je, screenToFlowCoordinate: Mu, getViewport: ys, onNodesInitialized: dg, findNode: fg, getNodes: pg, getSelectedNodes: ws, addSelectedNodes: hg } = He(Ke), bs = G(0);
    function vg() {
      if (bs.value++, !R.value) return;
      const te = Nn.value, fe = R.value, he = te?.querySelector(
        `[data-id="${CSS.escape(fe.nodeId)}"] [data-port-id="${CSS.escape(fe.portId)}"]`
      );
      if (!he) return;
      const Ae = he.getBoundingClientRect();
      Ae.width > 0 && Ae.height > 0 && (R.value = {
        ...fe,
        rect: { left: Ae.left, top: Ae.top, right: Ae.right, bottom: Ae.bottom, width: Ae.width, height: Ae.height }
      });
    }
    let Tu = !1;
    dg(() => {
      Tu || d.value || (Tu = !0, Ue(() => Je(Ni())));
    });
    const gg = vT({
      engine: c,
      revision: u,
      selectedNode: X,
      selectedEdge: pe,
      runState: oe,
      viewingRun: F,
      error: p,
      loading: d,
      panelOpen: ye,
      select: ke
    }), {
      selectedEdgeUpstream: mg,
      selectedEdgeDownstream: yg,
      selectedEdgeSourceTitle: wg,
      selectedEdgeTargetTitle: bg,
      selectedNodeUpstream: kg,
      selectedCombineConflict: _g,
      selectedRunStatus: $g,
      failedNode: Eg,
      failedNodeTitle: xg,
      failedReason: Sg,
      errorView: Cg,
      openFailedDetails: Ng,
      countLabel: Ig,
      canUndo: Mg,
      canRedo: Tg,
      isEmpty: Og
    } = gg, Ag = W(() => {
      u.value;
      const te = X.value;
      if (!te) return [];
      const fe = zt(te);
      return Object.values(c.doc.edges).filter((he) => he.source_id === te.id).map((he) => {
        const Ae = c.doc.nodes[he.target_id], Qe = he.source_port || "", Ze = Pt(Qe) ? "Failed" : fe.find((pt) => pt.id === Qe)?.label || (te.kind === "start" ? "Start" : "Result");
        return {
          edgeId: he.id,
          portId: Qe,
          portLabel: Ze,
          targetId: he.target_id,
          targetTitle: Ae ? tt(Ae.title, Ae.ref) : he.target_id,
          tone: Tr(he.source_port, Ae?.kind)
        };
      });
    }), Rg = W(() => !!X.value && X.value.id in C.value), Dg = W(() => X.value ? C.value[X.value.id] : void 0), Ou = W(() => {
      u.value;
      const te = X.value;
      if (!te) return null;
      const fe = Object.values(c.doc.edges).filter((he) => he.target_id === te.id);
      return fe.length && c.doc.nodes[fe[0].source_id] || null;
    }), Pg = W(() => {
      const te = Ou.value;
      return te ? tt(te.title, te.ref) : "";
    }), Lg = W(() => {
      const te = Ou.value;
      return te && te.id in C.value ? C.value[te.id] : void 0;
    }), Bg = W(() => {
      u.value, bs.value;
      const te = R.value;
      if (!te) return null;
      const fe = c.doc.nodes[te.nodeId];
      if (!fe) return null;
      const he = yo.value?.getBoundingClientRect(), Ae = zt(fe), Qe = Pt(te.portId) ? "Failed" : Ae.find((Fe) => Fe.id === te.portId)?.label || (fe.kind === "start" ? "Start" : "Result"), Ze = lu(te.portId, fe.kind === "start" ? "start" : void 0), pt = Object.values(c.doc.edges).filter((Fe) => Fe.source_id === te.nodeId && (Fe.source_port || "") === te.portId).map((Fe) => {
        const hn = c.doc.nodes[Fe.target_id];
        return {
          edgeId: Fe.id,
          targetId: Fe.target_id,
          targetTitle: hn ? tt(hn.title, hn.ref) : Fe.target_id,
          mappingSummary: Fe.transform ? Fe.transform : Pt(te.portId) ? "code, message → error" : "Pass-through"
        };
      }), pn = new Set(pt.map((Fe) => Fe.targetId)), ko = Object.values(c.doc.nodes).filter((Fe) => Fe.id !== te.nodeId && Fe.kind !== "start" && !pn.has(Fe.id)).sort((Fe, hn) => {
        const Gy = Pt(te.portId) ? Fe.kind === "error" ? 0 : Fe.kind === "finish" ? 1 : 2 : Fe.kind === "finish" ? 0 : Fe.kind === "error" ? 2 : 1, Yy = Pt(te.portId) ? hn.kind === "error" ? 0 : hn.kind === "finish" ? 1 : 2 : hn.kind === "finish" ? 0 : hn.kind === "error" ? 2 : 1;
        return Gy - Yy;
      }).map((Fe) => ({
        nodeId: Fe.id,
        title: tt(Fe.title, Fe.ref),
        kind: Fe.kind,
        icon: Fe.icon || Ho(Fe.kind, Fe.ref).icon
      })), Ms = J.value.filter((Fe) => Fe.kind !== "start" && Fe.kind !== "finish" && Fe.kind !== "error"), Ti = 260, zy = 260, Hy = he ? te.rect.right - he.left + 20 : te.rect.right + 20, Uy = he ? te.rect.top - he.top - 42 : te.rect.top - 42, qy = he ? he.width : window.innerWidth, Wy = he ? he.height : window.innerHeight;
      let Ts = Hy, Xu = "left";
      Ts + Ti > qy - 14 && (Ts = Math.max(12, (he ? te.rect.left - he.left : te.rect.left) - Ti - 20), Xu = "right");
      const jy = Math.max(12, Math.min(Wy - zy - 14, Uy));
      return {
        nodeId: te.nodeId,
        portId: te.portId,
        portLabel: Qe,
        tone: Ze,
        connections: pt,
        routeTargets: ko,
        quickSteps: Ms,
        left: Ts,
        top: jy,
        caretSide: Xu
      };
    });
    function Vg(te) {
      T(), c.doc.nodes[te] && ke("node", te);
    }
    function Fg(te) {
      T(), c.doc.edges[te] && ke("edge", te);
    }
    function zg(te) {
      dn(te), Kt();
    }
    function Hg(te) {
      const fe = R.value;
      if (!fe) return;
      const he = c.doc.nodes[fe.nodeId], Ae = he ? zt(he) : [], Qe = Ae.length > 1 || (Ae[0]?.id ?? "") !== "", Ze = fe.portId || (Qe ? Ae[0]?.id : q.value === "LR" ? "out-right" : "out-bottom");
      Ii({
        source: fe.nodeId,
        sourceHandle: Ze || null,
        target: te,
        targetHandle: null
      }), T();
    }
    function Ug(te, fe) {
      const he = R.value;
      if (!he) return;
      const Ae = on(c.doc, q.value), Qe = Ae[he.nodeId] || { x: 120, y: 120 };
      if (fe && c.doc.edges[fe]) {
        const Ze = c.doc.edges[fe], pt = Ae[Ze.target_id] || { x: Qe.x, y: Qe.y + 160 }, pn = { x: Math.round((Qe.x + pt.x) / 2), y: Math.round((Qe.y + pt.y) / 2) };
        Ci(te, pn, { edge: fe });
      } else {
        const Ze = { x: Qe.x + (Pt(he.portId) ? 280 : 0), y: Qe.y + 140 }, pt = Ci(te, Ze), pn = c.doc.nodes[he.nodeId], ko = pn ? zt(pn) : [], Ms = ko.length > 1 || (ko[0]?.id ?? "") !== "", Ti = he.portId || (Ms ? ko[0]?.id : q.value === "LR" ? "out-right" : "out-bottom");
        Ii({
          source: he.nodeId,
          sourceHandle: Ti || null,
          target: pt,
          targetHandle: null
        });
      }
      T();
    }
    function Kt(te = !1) {
      Ow(c.doc.nodes, J.value);
      const fe = oe.value.active || !!F.value, he = kv(
        c.doc,
        fe ? oe.value : void 0,
        q.value,
        g.value,
        !!F.value,
        {
          pinnedOutputIds: _.value
        }
      );
      hm(new Set(he.flowEdges.map((Ae) => String(Ae.id)))), vm(he.flowEdges), S.value = he.flowNodes, $.value = he.flowEdges, u.value++, te && Ue(() => requestAnimationFrame(() => requestAnimationFrame(() => {
        try {
          Je(Ni());
        } catch {
        }
      })));
    }
    let go = null, ks = !1, _s = !1, Wn = null, xi = "";
    const Si = G(!1);
    async function qg() {
      try {
        if (!Wn) {
          const fe = await Kf("/api/v1/user/me"), he = pr(fe.user), Ae = String(he.id || he.email || "");
          if (!Ae) throw new Error("Unable to identify the Workflow editor session.");
          xi = `${Ae}:${n.workflowId}`, await RI(xi), Wn = new AI(Ae, n.workflowId, localStorage);
        }
        const te = await tp(n.workflowId);
        if (c.reset(te), !Si.value) {
          const fe = Wn.read(c.doc);
          Wn.write(fe), Si.value = !0, DI(xi, jn);
          for (const he of fe) jn(he);
        }
        g.value = /* @__PURE__ */ new Map(), p.value = "", Kt(_s), _s = !1;
      } catch (te) {
        p.value = We(te, "Couldn’t load this Workflow.");
      }
    }
    function $s(te = !1) {
      return _s ||= te, go ? (ks = !0, go) : (go = (async () => {
        d.value = !0;
        do
          ks = !1, await qg();
        while (ks);
        d.value = !1, go = null;
      })(), go);
    }
    async function Wg() {
      try {
        const fe = (await Ll()).find((he) => he.id === n.workflowId);
        if (!fe) return;
        fe.title && (o.value = fe.title), (fe.breadcrumb || fe.parent_name) && (r.value = fe.breadcrumb || fe.parent_name || ""), s.value = fe.has_draft_changes === !0;
      } catch {
      }
    }
    je(() => {
      Wg();
    });
    const jn = MI({
      checkpoint: (te) => {
        if (!Wn) throw new Error("Workflow edits are not ready to save.");
        Wn.write(te);
      },
      engine: c,
      request: async (te) => {
        const fe = await ep(n.workflowId, te);
        return p.value = "", fe;
      },
      rebuild: Kt,
      recover: async (te) => {
        const fe = We(te, "Couldn’t save the change.");
        await $s(), p.value = fe;
      }
    });
    PI(jn, () => xi);
    async function Au(te) {
      await jn.flush() && te();
    }
    async function mo(te, fe = !1) {
      if (F.value) {
        p.value = "Exit run view to edit this Workflow.";
        return;
      }
      if (te.length) {
        if (!Si.value) {
          p.value = "Wait for Workflow edits to finish loading.";
          return;
        }
        try {
          await jn(te, fe);
        } catch (he) {
          p.value = We(he, "Couldn’t preserve the pending change.");
        }
      }
    }
    async function Ru(te) {
      if (!F.value && !(te === "undo" && !c.doc.canUndo) && !(te === "redo" && !c.doc.canRedo))
        try {
          if (!await jn.flush()) return;
          c.applyResponse(await (te === "undo" ? Aw : Rw)(n.workflowId)), Kt(), await $s();
        } catch (fe) {
          p.value = We(fe, te === "undo" ? "Nothing to undo." : "Nothing to redo.");
        }
    }
    let Du = async () => !1;
    const { canvasEl: yo, placeItem: Ci, placeNote: Pu, placeFrame: Lu, onDrop: jg, onDragOver: Gg } = oT({
      engine: c,
      layoutDir: q,
      apply: mo,
      select: ke,
      catalog: J,
      getViewport: ys,
      screenToFlowCoordinate: Mu
    }), { onNodeDragStop: Yg, runAutoLayout: Xg, toggleDir: Kg, fit: Bu } = ST({
      engine: c,
      layoutDir: q,
      viewingRun: F,
      canvasEl: yo,
      apply: mo,
      prepareCanvasAction: () => Du(),
      fitView: Je,
      canvasFitOptions: Ni
    });
    let wo = null;
    function Zg(te) {
      T(), fn();
      const fe = te.nodes?.length ? te.nodes : te.node ? [te.node] : [], he = new Set(fe.map((Ae) => String(Ae.id)));
      wo = uf(c.doc, q.value, he);
    }
    function Jg(te) {
      const fe = te.node;
      if (!fe) return;
      T();
      const he = String(fe.id), Ae = c.doc.nodes[he], Qe = Ae ? tt(Ae.title, Ae.ref) : he, Ze = Math.round(fe.position.x), pt = Math.round(fe.position.y);
      A.value = `Dragging “${Qe}” · x: ${Ze}, y: ${pt}`, wo || (wo = uf(c.doc, q.value, /* @__PURE__ */ new Set([he])));
      const pn = Ae ? Gt(Ae) : { width: 268, height: 96 };
      P.value = lT(he, fe.position, pn, ys(), wo);
    }
    function Qg(te) {
      wo = null, A.value = "", P.value = { x: null, y: null }, Yg(te);
    }
    function Ni(te = 250) {
      const fe = yo.value?.getBoundingClientRect().width || 0, he = typeof document > "u" ? 1 : Number.parseFloat(getComputedStyle(document.documentElement).zoom || "1") || 1;
      return Nv(te, fe > 0 && fe <= 640 ? 0.04 : 0.14, he);
    }
    const {
      connectStatus: em,
      connectMessage: tm,
      connectXY: nm,
      connectLineStyle: om,
      isValidConnection: im,
      onConnect: Ii,
      onEdgeUpdate: rm,
      onConnectEnd: sm,
      onCanvasMouseMove: am,
      pendingEdge: Vu,
      autoMapped: lm,
      intentRev: um,
      dismissPending: Fu,
      acceptPending: cm,
      openPendingMapper: dm,
      dismissAutoMapped: fm,
      openAutoMapped: pm,
      clearIntentOverlays: Es,
      pruneIntent: hm,
      decorateEdges: vm
    } = KM({
      engine: c,
      apply: mo,
      select: ke,
      layoutDir: q,
      viewingRun: F
    }), {
      connectionsOpen: gm,
      connectionSources: mm,
      connectionTargets: ym,
      connectionEdges: wm,
      connectionTargetHandle: bm,
      openConnections: km,
      closeConnections: _m,
      createConnection: $m
    } = NT({
      engine: c,
      revision: u,
      layoutDir: q,
      clearIntentOverlays: Es,
      rememberOverlayInvoker: m,
      restoreOverlayFocusFallback: x,
      onConnect: Ii
    }), {
      pendingOverlaySize: Em,
      pendingAnchor: xm,
      autoMapAnchored: Sm,
      connectHintPosition: Cm,
      measurePending: Nm,
      measureAuto: Im
    } = RT({
      engine: c,
      flowNodes: S,
      canvasEl: yo,
      findNode: fg,
      getViewport: ys,
      revision: u,
      viewportRevision: bs,
      intentRevision: um,
      pendingEdge: Vu,
      autoMapped: lm,
      connectXY: nm,
      rebuild: Kt
    }), {
      latestRun: bo,
      runsOpen: xs,
      runRows: Mm,
      runsLoading: Tm,
      runsError: Om,
      simOpen: Ss,
      simBusy: Am,
      simInput: Rm,
      simInputKey: Dm,
      simError: Pm,
      simInputValid: Lm,
      startInputSchema: Bm,
      startHasFields: Vm,
      canRunSimulate: Fm,
      stopRun: zm,
      seedLatestRun: Hm,
      toggleRuns: Um,
      viewRun: zu,
      openSim: qm,
      closeSim: Wm,
      rerunSameInput: jm,
      onSimInput: Gm,
      onSimValid: Ym,
      runSimulate: Xm
    } = aT({
      engine: c,
      workflowId: n.workflowId,
      rev: u,
      runState: oe,
      viewingRun: F,
      viewingNodeHeaders: se,
      rebuild: Kt,
      clearSelection: Oe,
      error: p,
      panelOpen: ye,
      historyOpen: be
    });
    je(() => {
      Hm();
    });
    const Gn = G({}), Mi = /* @__PURE__ */ new Map();
    Ne(() => [n.workflowId, bo.value?.run_id], () => {
      Gn.value = {}, Mi.clear();
    }), Ne(() => [X.value?.id, bo.value?.run_id, !!F.value], async ([te, fe, he]) => {
      if (!te || !fe || he) return;
      const Ae = `${fe}:${te}`;
      if (Ae in Gn.value) return;
      const Qe = (Mi.get(Ae) || 0) + 1;
      Mi.set(Ae, Qe);
      try {
        const Ze = await Ul(n.workflowId, fe, te);
        if (Mi.get(Ae) !== Qe || bo.value?.run_id !== fe) return;
        const pt = op(Ze);
        Gn.value = {
          ...Gn.value,
          [Ae]: { input: pt.input ?? void 0, output: pt.output ?? void 0 }
        };
      } catch {
      }
    }, { immediate: !0 });
    const Km = W(() => {
      const te = X.value, fe = bo.value?.run_id;
      if (!(!te || !fe))
        return Gn.value[`${fe}:${te.id}`]?.input;
    }), Zm = W(() => {
      const te = X.value, fe = bo.value;
      if (!te || !fe) return;
      const he = Gn.value[`${fe.run_id}:${te.id}`]?.output;
      return he !== void 0 ? he : te.kind === "finish" ? fe.output : void 0;
    }), Jm = W(() => X.value ? oe.value.answerRoute?.[X.value.id] : void 0);
    function Qm(te) {
      c.doc.nodes[te] && (ke("node", te), Ue(() => {
        try {
          Je({ nodes: [te], padding: 0.4, duration: 220, maxZoom: 1.2 });
        } catch {
        }
      }));
    }
    const Cs = G(null);
    let Ns = 0;
    function Hu(te) {
      if (te)
        return c.doc.nodes[te] ? { nodeIds: [te], noteIds: [] } : c.doc.notes[te] ? { nodeIds: [], noteIds: [te] } : { nodeIds: [], noteIds: [] };
      const fe = ws.value.filter((Ze) => Ze.type !== "wfContainer").map((Ze) => String(Ze.id)), he = fe.length ? fe : [O.value, z.value].filter((Ze) => !!Ze), Ae = he.filter((Ze) => Ze in c.doc.nodes), Qe = he.filter((Ze) => Ze in c.doc.notes);
      return { nodeIds: Ae, noteIds: Qe };
    }
    function Uu(te) {
      if (F.value) return;
      const { nodeIds: fe, noteIds: he } = Hu(te), Ae = xv(c.doc, q.value, fe, he);
      Ae && (Cs.value = Ae, Ns = 0);
    }
    function qu(te) {
      te.commands.length && (mo(te.commands), te.newNodeIds.length ? ke("node", te.newNodeIds[0]) : te.newNoteIds.length && ke("note", te.newNoteIds[0]));
    }
    function ey() {
      F.value || !Cs.value || (Ns += 1, qu(Sv(Cs.value, Ns)));
    }
    function Wu(te) {
      if (F.value) return;
      const { nodeIds: fe, noteIds: he } = Hu(te), Ae = dT(c.doc, q.value, fe, he);
      Ae && qu(Ae);
    }
    function ty() {
      const te = pg.value.filter((fe) => fe.selectable !== !1);
      te.length && hg(te);
    }
    const {
      openShare: ny,
      toggleHistory: oy,
      closeHistory: iy,
      openAddTrigger: ry,
      closeAddTrigger: sy,
      openSim: ju,
      closeRunDialog: ay,
      toggleRuns: ly,
      closeRuns: uy
    } = xT({
      workflowId: n.workflowId,
      shareOpen: U,
      shareHost: H,
      historyOpen: be,
      addTriggerOpen: xe,
      runsOpen: xs,
      simOpen: Ss,
      publishedVersion: Cn,
      error: p,
      clearIntentOverlays: Es,
      rememberOverlayInvoker: m,
      restoreOverlayFocusFallback: x,
      openRunDialog: qm,
      closeSim: Wm,
      toggleRunsPanel: Um
    }), Is = G(!1);
    function cy(te = null) {
      !Cn.value || F.value || (Es(), m(te), Is.value = !0, be.value = !1, xs.value = !1, Ss.value = !1, xe.value = !1);
    }
    function dy() {
      Is.value = !1, x();
    }
    const { rootEl: Nn, spacePanning: fy, onKeyDown: py, focusPaletteSearch: hy } = sT({
      deleteSelection: fs,
      runHistory: Ru,
      paletteOpen: Te,
      hasSelection: Ie,
      clearSelection: Oe,
      copySelection: () => Uu(),
      pasteSelection: ey,
      duplicateSelection: () => Wu(),
      selectAll: ty,
      runWorkflow: () => {
        F.value || ju();
      },
      fit: () => Bu(),
      zoomSelection: () => {
        const te = ws.value.map((fe) => fe.id);
        te.length && Je({ nodes: te, padding: 0.4, duration: 200, maxZoom: 1.2 });
      }
    }), {
      paneMenu: vy,
      nodeMenu: Yn,
      onPaneContextMenu: gy,
      onNodeContextMenu: my,
      closePaneMenu: yy,
      closeNodeMenu: fn,
      menuAddStep: wy,
      menuAddNote: by,
      menuAddFrame: ky,
      dropPicker: _y,
      openEdgeInsertPicker: $y,
      onConnectStart: Ey,
      onConnect: xy,
      onConnectEnd: Sy,
      closeDropPicker: Cy,
      dropPickerPick: Ny
    } = IT({
      viewingRun: F,
      catalog: J,
      paletteOpen: Te,
      screenToFlowCoordinate: Mu,
      placeItem: Ci,
      placeNote: Pu,
      placeFrame: Lu,
      focusPaletteSearch: hy,
      onConnect: Ii,
      settleConnectHint: sm,
      onSelectNode: (te) => {
        c.doc.nodes[te] && ke("node", te);
      }
    });
    Rt = $y;
    const Iy = W(() => (u.value, Yn.value && c.doc.nodes[Yn.value.nodeId] || null)), My = W(() => {
      const te = Iy.value;
      return !te || fi(te.kind) || te.pinned === !0 || !!te.boundary;
    });
    function Ty() {
      const te = Yn.value?.nodeId;
      fn(), te && Uu(te);
    }
    function Oy() {
      const te = Yn.value?.nodeId;
      fn(), te && Wu(te);
    }
    function Ay() {
      const te = Yn.value?.nodeId;
      fn(), te && xn(te);
    }
    const Gu = fT({
      rootEl: Nn,
      panelOpen: ye,
      paletteOpen: Te,
      hasSelection: Ie,
      viewingRun: F,
      reframe: () => {
        try {
          Je(Ni(180));
        } catch {
        }
      }
    }), { narrow: Ry, inspectorVisible: Dy, togglePalette: Py, openInspector: Ly, closeInspector: By } = Gu;
    Du = Gu.prepareCanvasAction;
    function Vy(te) {
      const fe = J.value.find((he) => !he.ref && String(he.kind) === te);
      Fu(), Te.value = !0, ne.value = fe ? `Suggested step: ${fe.title}. Choose it from the palette.` : "Choose the suggested step from the palette.";
    }
    let Yu = "";
    Ne(d, async (te) => {
      const fe = n.runId || "";
      if (!(te || !fe || fe === Yu || p.value)) {
        Yu = fe;
        try {
          const { run: he } = await Ji(n.workflowId, fe);
          zu(he);
        } catch (he) {
          p.value = We(he, "Couldn’t load this run.");
        }
      }
    }), GT({
      workflowId: n.workflowId,
      engine: c,
      catalog: J,
      catalogErrors: le,
      catalogLoading: de,
      load: $s,
      loadPublishedState: gs,
      rebuild: Kt
    });
    const Fy = Yf({
      rootEl: Nn,
      canvasEl: yo,
      shareHost: H,
      workflowTitle: a,
      workflowFolder: l,
      hasDraftChanges: s,
      runState: oe,
      viewingRun: F,
      onKeyDown: py,
      paletteOpen: Te,
      countLabel: Ig,
      canUndo: Mg,
      canRedo: Tg,
      layoutDir: q,
      runsOpen: xs,
      simBusy: Am,
      publishedVersion: Cn,
      exportBusy: $i,
      historyOpen: be,
      publishBusy: Sn,
      publishedRunOpen: Is,
      openPublishedRun: cy,
      closePublishedRun: dy,
      togglePalette: Py,
      runHistory: Ru,
      fit: Bu,
      runAutoLayout: Xg,
      toggleDir: Kg,
      openConnections: km,
      toggleRuns: ly,
      openAddTrigger: ry,
      openShare: ny,
      openSim: ju,
      exportDefinition: Ei,
      toggleHistory: oy,
      doPublish: ge,
      connectionsOpen: gm,
      connectionSources: mm,
      connectionTargets: ym,
      connectionEdges: wm,
      connectionTargetHandle: bm,
      removeEdge: dn,
      closeConnections: _m,
      createConnection: $m,
      runRows: Mm,
      runsLoading: Tm,
      runsError: Om,
      viewRun: zu,
      closeRuns: uy,
      simOpen: Ss,
      startInputSchema: Bm,
      simInput: Rm,
      simInputKey: Dm,
      startHasFields: Vm,
      simInputValid: Lm,
      simError: Pm,
      canRunSimulate: Fm,
      closeRunDialog: ay,
      runSimulate: Xm,
      onSimInput: Gm,
      onSimValid: Ym,
      definitionEditSeq: ms,
      closeHistory: iy,
      addTriggerOpen: xe,
      closeAddTrigger: sy,
      shareOpen: U,
      dropPicker: _y,
      catalog: J,
      dropPickerPick: Ny,
      closeDropPicker: Cy,
      paneMenu: vy,
      closePaneMenu: yy,
      menuAddStep: wy,
      menuAddNote: by,
      menuAddFrame: ky,
      nodeMenu: Yn,
      nodeMenuLocked: My,
      closeNodeMenu: fn,
      nodeMenuCopy: Ty,
      nodeMenuDuplicate: Oy,
      nodeMenuDelete: Ay,
      stopRun: zm,
      spacePanning: fy,
      error: p,
      errorView: Cg,
      catalogLoading: de,
      catalogErrors: le,
      placeItem: Ci,
      placeNote: Pu,
      placeFrame: Lu,
      onDrop: jg,
      onDragOver: Gg,
      onCanvasMouseMove: am,
      flowId: Ke,
      flowNodes: S,
      flowEdges: $,
      nodeTypes: ie,
      edgeTypes: ve,
      connectLineStyle: om,
      isValidConnection: im,
      onNodeClick: ps,
      onEdgeClick: ki,
      onPaneClick: _i,
      onPaneContextMenu: gy,
      onNodeContextMenu: my,
      onConnectStart: Ey,
      onConnect: xy,
      onEdgeUpdate: rm,
      onConnectEnd: Sy,
      onNodeDragStart: Zg,
      onNodeDrag: Jg,
      onNodeDragStop: Qg,
      onEdgeMouseEnter: I,
      onEdgeMouseLeave: E,
      onViewportMove: vg,
      isEmpty: Og,
      failedNode: Eg,
      failedNodeTitle: xg,
      failedReason: Sg,
      openFailedDetails: Ng,
      connectStatus: em,
      connectHintPosition: Cm,
      connectMessage: tm,
      autoMapAnchored: Sm,
      measureAuto: Im,
      openAutoMapped: pm,
      dismissAutoMapped: fm,
      pendingEdge: Vu,
      pendingAnchor: xm,
      availableSteps: ee,
      pendingOverlaySize: Em,
      measurePending: Nm,
      acceptPending: cm,
      showSuggestedNode: Vy,
      openPendingMapper: dm,
      dismissPending: Fu,
      loading: d,
      documentReady: Si,
      panelOpen: ye,
      hasSelection: Ie,
      openInspector: Ly,
      narrowEditor: Ry,
      inspectorVisible: Dy,
      closeInspector: By,
      selectedNode: X,
      selectedRunStatus: $g,
      selectedRunAnswerRoute: Jm,
      viewingNodeHeaders: se,
      clearSelection: Oe,
      rerunSameInput: jm,
      focusNode: Qm,
      selectedEdge: pe,
      selectedNote: $e,
      selectedEdgeUpstream: mg,
      selectedEdgeDownstream: yg,
      selectedEdgeSourceTitle: wg,
      selectedEdgeTargetTitle: bg,
      selectedNodeUpstream: kg,
      selectedCombineConflict: _g,
      updateNode: ft,
      removeSelectedNode: un,
      updateEdge: ho,
      removeSelectedEdge: cn,
      updateNote: qn,
      removeSelectedNote: vo,
      selectedNodeOutEdges: Ag,
      selectedNodeHasPinnedOutput: Rg,
      selectedNodePinnedOutput: Dg,
      selectedNodeUpstreamTitle: Pg,
      selectedNodeUpstreamPinnedOutput: Lg,
      selectedNodeLatestInput: Km,
      selectedNodeLatestOutput: Zm,
      togglePinOutput: L,
      select: ke,
      portPopoverModel: Bg,
      closePortPopover: T,
      portJumpToNode: Vg,
      portEditEdge: Fg,
      portDisconnectEdge: zg,
      portConnectExisting: Hg,
      portInsertStep: Ug,
      dragHudText: A,
      dragGuideScreen: P
    });
    return (te, fe) => (w(), ue(oV, {
      "workflow-id": n.workflowId,
      model: f(Fy),
      onBack: fe[0] || (fe[0] = (he) => Au(() => i("back"))),
      onOpenWorkflow: fe[1] || (fe[1] = (he) => Au(() => i("open-workflow", he)))
    }, null, 8, ["workflow-id", "model"]));
  }
}), rV = { class: "wfp" }, sV = {
  key: 0,
  class: "wfp-state"
}, aV = {
  key: 1,
  class: "wfp-state wfp-error",
  role: "alert"
}, lV = /* @__PURE__ */ Ce({
  __name: "WorkflowPreview",
  props: {
    workflowId: {}
  },
  setup(e) {
    const t = e, n = { wfNode: ht(Nh), wfNote: ht(jh), wfFrame: ht(Gh), wfContainer: ht(Yh) }, i = { "mapping-completeness": ht(Xh) }, o = `wf-preview-${t.workflowId}`, { fitView: r, onNodesInitialized: s } = He(o);
    s(() => {
      r(Nv(0));
    });
    const a = vt([]), l = vt([]), c = G(!0), u = G("");
    async function d() {
      c.value = !0, u.value = "";
      try {
        const p = ov(await tp(t.workflowId)), h = kv(p);
        a.value = h.flowNodes, l.value = h.flowEdges;
      } catch (p) {
        u.value = p instanceof Error ? p.message : "The workflow could not load.";
      } finally {
        c.value = !1;
      }
    }
    return Ne(() => t.workflowId, d, { immediate: !0 }), (p, h) => (w(), N("div", rV, [
      c.value ? (w(), N("div", sV, [
        B(f(re), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        h[0] || (h[0] = me(" Loading workflow…", -1))
      ])) : u.value ? (w(), N("div", aV, j(u.value), 1)) : (w(), ue(f($h), {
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
          B(f(Av), {
            "pattern-color": "var(--wf-dot)",
            gap: 20,
            size: 1.2
          })
        ]),
        _: 1
      }, 8, ["nodes", "edges"]))
    ]));
  }
}), uV = /* @__PURE__ */ Ce({
  __name: "WorkflowBuilder",
  setup(e) {
    const t = zf(), n = Xy(), i = G(null), o = G("");
    Ne(
      () => t.value?.route,
      () => {
        i.value = null;
      }
    );
    const r = W(() => i.value ?? t.value?.route ?? ""), s = W(() => r.value.replace(/^\//, "").split("/")), a = W(() => s.value[1] === "return" ? decodeURIComponent(s.value[2] || "") : ""), l = W(() => {
      const b = /^\/?([^/]+)(?:\/(?:return|runs)\/[^/]+)?\/?$/.exec(r.value.trim()), m = b ? b[1] : "";
      return m && m !== "/" ? m : "";
    }), c = W(() => s.value[1] === "runs" ? decodeURIComponent(s.value[2] || "") : "");
    function u(b, m) {
      m !== void 0 ? o.value = m : b || (o.value = ""), i.value = b, n("navigate", { route: b });
    }
    function d() {
      a.value ? n("navigate", { route: a.value }) : u("");
    }
    function p() {
      a.value && n("navigate", { route: a.value });
    }
    const h = G(null), y = W(() => t.value?.mode === "preview");
    return (b, m) => (w(), N("div", {
      ref_key: "rootEl",
      ref: h,
      class: "wf"
    }, [
      y.value && l.value ? (w(), ue(lV, {
        key: 0,
        "workflow-id": l.value
      }, null, 8, ["workflow-id"])) : l.value ? (w(), ue(iV, {
        key: 1,
        "workflow-id": l.value,
        "workflow-title": o.value,
        "run-id": c.value,
        onBack: d,
        onOpenWorkflow: u,
        onPublished: p
      }, null, 8, ["workflow-id", "workflow-title", "run-id"])) : (w(), ue(_k, {
        key: 2,
        onOpen: m[0] || (m[0] = (x, S) => u(x, S))
      }))
    ], 512));
  }
}), cV = {
  install(e) {
    e.use(Zy), e.use(Jy);
  }
}, KV = {
  rootComponent: uV,
  plugins: [Ky, cV]
};
export {
  KV as mountConfig
};
