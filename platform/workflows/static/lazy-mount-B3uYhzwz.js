import { u as wf, b as bf, a as oy, P as ry } from "./wc-runtime-BGqR6wyP.js";
import iy from "primevue/confirmationservice";
import sy from "primevue/toastservice";
import { watch as Ie, onBeforeUnmount as lt, defineComponent as Ce, ref as X, nextTick as qe, openBlock as w, createElementBlock as N, normalizeStyle as Ge, renderSlot as je, createCommentVNode as K, computed as j, createElementVNode as v, createVNode as z, unref as f, normalizeClass as Ee, toDisplayString as W, withCtx as se, withModifiers as Ae, Fragment as de, renderList as Te, createTextVNode as ge, onMounted as Ye, withKeys as Je, createBlock as ue, withDirectives as mn, createPropsRestProxy as ay, toRef as De, getCurrentScope as kf, inject as qt, effectScope as _f, provide as tn, getCurrentInstance as co, useAttrs as wl, mergeProps as Bo, Teleport as ly, useSlots as $f, onUnmounted as uy, reactive as bl, onScopeDispose as Yr, resolveDynamicComponent as yn, onBeforeMount as cy, shallowRef as ht, isMemoSame as dy, toValue as Pe, isRef as kl, toRefs as fy, customRef as py, resolveComponent as Ef, h as Ue, markRaw as pt, readonly as hy, watchEffect as xf, normalizeProps as vy, vShow as So, vModelText as Cf, proxyRefs as Sf, createStaticVNode as gy } from "vue";
import { on as ai, api as fo, loadByTagName as zi } from "@wippy-fe/proxy";
import at from "primevue/inputtext";
import be from "primevue/button";
import Xe from "primevue/message";
import Nu from "primevue/skeleton";
import en from "primevue/dialog";
import { Icon as re } from "@iconify/vue";
import { n as Ln, p as my, a as li, s as yy, g as Nf, b as _l, h as We, c as wy, u as by, d as ky, e as _y, l as $l, f as $y, i as Iu, j as If, k as Ey, m as Vo, o as Tu, q as Tf, r as Rt, t as Mu, v as xy, F as zt, w as Fi, x as Mf, y as zo, z as El, A as xl, B as Hi, C as Cl, D as Cy, E as Of, G as Ou, K as ut, H as Sy, I as Ny, _ as Iy, J as Ty, L as My, M as ys, N as Oy, O as Au, P as Ay, Q as Ry, R as Dy, S as Py, T as Ly, U as By, V as Vy, W as Af } from "./WorkflowSearchList.vue_vue_type_script_setup_true_lang-CTGfhjRn.js";
import { r as nn, a as Sl, b as no, c as Nl, f as Il, i as zy, s as Fy, g as ws, d as Hy, e as bs, h as Uy, l as Rf, j as Df, p as Ru, n as qy, k as Wy, m as Ro, o as oo, q as ui, _ as bo, t as Pf, u as jy, v as Gy, w as Yy, x as Lf, y as Xy, z as Du, A as Pu } from "./http-error-D9f__PMv.js";
import Bf from "primevue/iconfield";
import Vf from "primevue/inputicon";
import Lt from "primevue/select";
import ci from "primevue/selectbutton";
import It from "primevue/progressspinner";
import kt from "primevue/tag";
import Ky from "primevue/fileupload";
import Tl from "primevue/textarea";
import { useConfirm as zf } from "primevue/useconfirm";
import { useToast as Zy } from "primevue/usetoast";
import { p as Jy, P as Qy, l as Ff, g as Hf, a as ew, r as tw } from "./versions-BO-HdIwQ.js";
import Uf from "primevue/confirmdialog";
import nw from "primevue/drawer";
import ow from "primevue/toast";
import Lu from "primevue/tab";
import rw from "primevue/tablist";
import iw from "primevue/tabs";
import { _ as Xr } from "./WcMount.vue_vue_type_script_setup_true_lang-CNWT59Oh.js";
import { e as sw } from "./errMsg-CxKGcp1F.js";
import { _ as Ml, h as Xn, A as Bu } from "./SchemaEditor.vue_vue_type_script_setup_true_lang-J-X0nNLT.js";
import Fo from "primevue/inputnumber";
import aw from "primevue/panel";
import lw from "primevue/buttongroup";
function ko(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function uw(e, t) {
  return e;
}
function cw(e, t, n) {
  const r = ko(e) ? e : {}, o = [
    r,
    ko(r.data) ? r.data : null,
    ko(r.payload) ? r.payload : null,
    ko(r.detail) ? r.detail : null
  ].filter(Boolean);
  for (const i of o) {
    if (i.event !== "component.meta.changed" && i.event !== "component.deleting" && i.event !== "component.deleted") continue;
    const s = String(i.component_id || ""), a = String(r.topic || i.topic || "");
    if (!s && (!a.startsWith("component.") || a === "component.")) continue;
    const l = s || t || a.slice(10);
    return i.event === "component.deleting" && typeof i.deletion_job_id == "string" && i.deletion_job_id ? { event: i.event, component_id: l, deletion_job_id: i.deletion_job_id } : i.event !== "component.meta.changed" ? { event: i.event, component_id: l } : {
      event: "component.meta.changed",
      component_id: l,
      meta: uw(ko(i.meta) ? i.meta : {}),
      deleted: Array.isArray(i.deleted) ? i.deleted.map(String) : []
    };
  }
  return null;
}
function dw(e, t) {
  const n = cw(e, t);
  return n && n.event !== "component.meta.changed" ? n : null;
}
function fw(e, t, n, r) {
  const o = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
  function s(c, u) {
    const d = e.value.find(($) => t($) === c), p = i.get(c), h = u?.job_id || p?.state.deletion_job_id || d?.deletion_job_id, y = p ? p.state.deletion_job_id : d?.deleting_at ? d.deletion_job_id : void 0;
    if ((p || d?.deleting_at) && h === y || h && p?.superseded.has(h)) return;
    const b = {
      deleting_at: p?.state.deleting_at || d?.deleting_at || (/* @__PURE__ */ new Date()).toISOString(),
      deletion_job_id: h
    }, m = new Set(p?.superseded);
    for (const $ of [p?.state.deletion_job_id, d?.deletion_job_id])
      $ && $ !== h && m.add($);
    i.set(c, { state: b, superseded: m }), d && (Object.assign(d, b), d.deletion_job = void 0);
  }
  const a = Ie(() => e.value, (c, u = []) => {
    const d = c.filter((p) => !o.has(t(p)));
    for (const p of u)
      o.has(t(p)) || d.some((h) => t(h) === t(p)) || p.deleting_at && r?.(t(p));
    if (d.length !== c.length) {
      e.value = d;
      return;
    }
    for (const p of c) {
      p.deleting_at && p.deletion_job === void 0 && !u.includes(p) && (p.deletion_job = null);
      const h = i.get(t(p));
      if (h) {
        const b = p.deletion_job_id;
        p.deleting_at && b && b !== h.state.deletion_job_id && !h.superseded.has(b) && (h.state.deletion_job_id && h.superseded.add(h.state.deletion_job_id), h.state.deletion_job_id = b), b !== h.state.deletion_job_id && (p.deletion_job = void 0), Object.assign(p, h.state);
      }
      const y = u.find((b) => t(b) === t(p));
      p.deletion_job === void 0 && y?.deletion_job_id === p.deletion_job_id && (p.deletion_job = y?.deletion_job);
    }
  }, { immediate: !0 }), l = ai("@message", (c) => {
    const u = dw(c);
    if (!u) return;
    const d = e.value.find((p) => t(p) === u.component_id);
    u.event === "component.deleted" ? (d && !o.has(u.component_id) && r?.(u.component_id), o.add(u.component_id), i.delete(u.component_id), e.value = e.value.filter((p) => t(p) !== u.component_id)) : d && s(u.component_id, { job_id: u.deletion_job_id });
  });
  return lt(() => {
    a(), typeof l == "function" && l();
  }), { acceptDeletion: s };
}
function pw() {
  let e = 0;
  return () => {
    const t = ++e;
    return () => t === e;
  };
}
async function Ol(e, t) {
  const n = Ln(t), r = await my(`/api/v1/workflows/${encodeURIComponent(e)}/labels`, { labels: n }), o = li(r.state), i = Array.isArray(o.labels) ? o.labels : Array.isArray(r.labels) ? r.labels : n;
  return Ln(i);
}
function Vu(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function hw(e) {
  const t = Vu(e), n = Vu(t.document);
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
async function Al(e) {
  const t = await Nf(`/api/v1/workflows/${encodeURIComponent(e)}/export`);
  return hw(t.flow);
}
async function vw(e) {
  let t;
  try {
    t = (await fo.post("/api/v1/workflows/import", { flow: e, bindings: {} })).data;
  } catch (i) {
    const s = yy(i);
    throw s ? new Error(s) : i;
  }
  const n = li(t);
  if (n.success === !1) throw new Error(String(n.error || "import failed"));
  const r = li(n.flow), o = String(r.flow_id || "");
  if (!o) throw new Error("the server did not return a flow id");
  return { flowId: o, title: String(r.title || "Imported Workflow") };
}
function Ir(e) {
  return e instanceof HTMLElement && e.isConnected && e.getClientRects().length > 0 && !e.closest(
    '[hidden], [inert], [aria-hidden="true"], [role="dialog"], [role="menu"], [role="menuitem"]'
  );
}
async function qf({
  root: e,
  target: t,
  fallback: n,
  isCurrent: r,
  delayMs: o = 500
}) {
  return await new Promise((i) => window.setTimeout(i, o)), r() ? (Ir(e?.activeElement ?? null) || (t && Ir(t) && t.focus(), !Ir(e?.activeElement ?? null) && n && Ir(n) && n.focus()), !0) : !1;
}
const gw = "__ungrouped__", mw = {
  ok: "tabler:circle-check",
  error: "tabler:alert-triangle",
  pending: "tabler:loader-2"
};
function yw(e, t) {
  const n = [];
  return e > 0 && n.push(`${e} step${e === 1 ? "" : "s"}`), t > 0 && n.push(`${t} run${t === 1 ? "" : "s"}`), n.join(" · ");
}
function ww(e) {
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
function bw(e) {
  const t = (e.breadcrumb || e.parent_name || "").trim();
  return t ? { present: !0, label: t, title: `In ${t}` } : { present: !1, label: "", title: "" };
}
function kw(e, t) {
  if (!e || !t) return "";
  const n = Date.parse(e), r = Date.parse(t);
  if (!Number.isFinite(n) || !Number.isFinite(r) || r < n) return "";
  const o = r - n;
  if (o < 1e3) return `${o}ms`;
  const i = o / 1e3;
  if (i < 60) return `${i.toFixed(1)}s`;
  const s = Math.floor(i / 60), a = Math.round(i % 60);
  return a > 0 ? `${s}m ${a}s` : `${s}m`;
}
function _w(e, t = Date.now()) {
  const n = e.last_run;
  if (!n || !n.status)
    return { present: !1, tone: "pending", icon: "tabler:minus", label: "No runs", duration: "", status: "", cause: "", title: "No runs yet" };
  const r = Sl(n.status), o = n.started_at || n.finished_at || null, i = nn(o, t), s = no(n.status), a = Nl(n), l = kw(n.started_at, n.finished_at);
  return {
    present: !0,
    tone: r,
    icon: mw[r],
    label: o ? i : s,
    duration: l,
    status: n.status,
    cause: a,
    title: [s, o ? i : "", l, a].filter(Boolean).join(" · ")
  };
}
function $w(e, t = Date.now()) {
  const n = Number(e.node_count) || (e.preview?.n ?? 0), r = Number(e.run_count) || 0;
  return {
    id: e.id,
    deleting_at: e.deleting_at,
    deletion_job_id: e.deletion_job_id,
    deletion_job: e.deletion_job,
    title: e.title,
    description: (e.description ?? "").trim(),
    steps: n,
    runs: r,
    labels: Ln(e.labels),
    groupId: e.group_id ?? null,
    groupName: (e.group_name ?? "").trim(),
    groupColor: e.group_color ?? "slate",
    preview: e.preview ?? null,
    location: bw(e),
    subline: yw(n, r),
    status: ww(e),
    lastRun: _w(e, t),
    updated: e.updated_at ? nn(e.updated_at, t) : "No edits"
  };
}
function Ew(e, t = Date.now()) {
  return e.map((n) => $w(n, t));
}
function xw(e, t, n) {
  const r = [], o = /* @__PURE__ */ new Map(), i = [], s = new Set(t.map((a) => a.id));
  for (const a of e)
    if (a.groupId && s.has(a.groupId)) {
      const l = o.get(a.groupId) ?? [];
      l.push(a), o.set(a.groupId, l);
    } else
      i.push(a);
  for (const a of t) {
    const l = o.get(a.id) ?? [];
    (l.length > 0 || n) && r.push({
      key: `folder:${a.id}`,
      folderId: a.id,
      header: a.name,
      color: a.color,
      empty: !1,
      editable: !0,
      rows: l
    });
  }
  return (i.length > 0 || r.length === 0) && r.push({
    key: `folder:${gw}`,
    folderId: null,
    header: "Uncategorized",
    color: "slate",
    empty: !0,
    editable: !1,
    rows: i
  }), r;
}
function Cw(e) {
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
    rows: e.filter((r) => r.status.filterKey === n.key)
  })).filter((n) => n.rows.length > 0);
}
const La = "", Sw = "No label";
function Nw(e) {
  const t = [];
  for (const n of e)
    for (const r of n.labels)
      t.some((o) => _l(o, r)) || t.push(r);
  return t.sort((n, r) => n.localeCompare(r, void 0, { sensitivity: "base" }));
}
function Wf(e, t) {
  const n = t.trim();
  return !n || e.some((r) => _l(r, n)) ? e : [...e, n];
}
function jf(e, t) {
  const n = t.trim();
  return n ? e.filter((r) => !_l(r, n)) : e;
}
function Iw(e) {
  const t = /* @__PURE__ */ new Map(), n = [];
  for (const o of e) {
    if (o.labels.length === 0) {
      n.push(o);
      continue;
    }
    for (const i of o.labels) {
      const s = i.toLowerCase(), a = t.get(s);
      a ? a.rows.push(o) : t.set(s, { key: i, header: i, rows: [o] });
    }
  }
  const r = Array.from(t.values()).sort(
    (o, i) => o.header.localeCompare(i.header, void 0, { sensitivity: "base" })
  );
  return n.length && r.push({ key: La, header: Sw, rows: n }), r;
}
class Tw {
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
  async create(t, n, r) {
    this.draft || (this.draft = await this.deps.createWorkflow(t, r)), await this.deps.applyScaffold(this.draft);
    const o = n.trim();
    if (o)
      try {
        await this.deps.setLabels(this.draft, [o]);
      } catch {
      }
    const i = this.draft;
    return this.draft = "", i;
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
const Fe = {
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
}, Le = {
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
}, Gf = {
  [Fe.NODE_ADD]: Le.NODE_ADDED,
  [Fe.NODE_UPDATE]: Le.NODE_UPDATED,
  [Fe.NODE_REMOVE]: Le.NODE_REMOVED,
  [Fe.EDGE_ADD]: Le.EDGE_ADDED,
  [Fe.EDGE_UPDATE]: Le.EDGE_UPDATED,
  [Fe.EDGE_REMOVE]: Le.EDGE_REMOVED,
  [Fe.NOTE_ADD]: Le.NOTE_ADDED,
  [Fe.NOTE_UPDATE]: Le.NOTE_UPDATED,
  [Fe.NOTE_REMOVE]: Le.NOTE_REMOVED,
  [Fe.LAYOUT_SET_POSITION]: Le.LAYOUT_POSITION_SET,
  [Fe.LAYOUT_CLEAR_POSITION]: Le.LAYOUT_POSITION_CLEARED,
  [Fe.LAYOUT_SET_VIEWPORT]: Le.LAYOUT_VIEWPORT_SET,
  [Fe.LAYOUT_SET_DIRECTION]: Le.LAYOUT_DIRECTION_SET,
  [Fe.PARAM_SET]: Le.PARAM_SET,
  [Fe.LABELS_SET]: Le.LABELS_SET
}, Rl = ["retry_policy", "start_to_close_timeout", "schedule_to_close_timeout"];
function Nt() {
  const e = globalThis.crypto;
  return e && typeof e.randomUUID == "function" ? e.randomUUID() : `id-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}
function di(e) {
  const t = { id: e.id || Nt(), kind: e.kind, title: e.title };
  e.ref && (t.ref = e.ref), e.config && (t.config = e.config);
  for (const n of Rl) e[n] !== void 0 && (t[n] = e[n]);
  return { type: Fe.NODE_ADD, body: t };
}
function Yf(e, t) {
  return { type: Fe.NODE_UPDATE, body: { id: e, ...t } };
}
function Mw(e) {
  return { type: Fe.NODE_REMOVE, body: { id: e } };
}
function fi(e) {
  const t = { id: e.id || Nt(), source_id: e.source_id, target_id: e.target_id };
  return e.source_port && (t.source_port = e.source_port), e.target_port && (t.target_port = e.target_port), e.transform && (t.transform = e.transform), { type: Fe.EDGE_ADD, body: t };
}
function pi(e, t) {
  return { type: Fe.EDGE_UPDATE, body: { id: e, ...t } };
}
function hi(e) {
  return { type: Fe.EDGE_REMOVE, body: { id: e } };
}
function zu(e) {
  const t = { id: e.id || Nt(), body: e.text };
  return e.kind && (t.kind = e.kind), e.width && (t.width = e.width), e.height && (t.height = e.height), e.color && (t.color = e.color), { type: Fe.NOTE_ADD, body: t };
}
function Ow(e, t) {
  const n = { id: e };
  return t.text !== void 0 && (n.body = t.text), t.kind !== void 0 && (n.kind = t.kind), t.width !== void 0 && (n.width = t.width), t.height !== void 0 && (n.height = t.height), t.color !== void 0 && (n.color = t.color), { type: Fe.NOTE_UPDATE, body: n };
}
function Aw(e) {
  return { type: Fe.NOTE_REMOVE, body: { id: e } };
}
function Bt(e, t, n, r, o) {
  const i = { node_id: e, x: Math.round(t), y: Math.round(n) };
  return Number.isFinite(r) && r && (i.width = Math.round(r)), Number.isFinite(o) && o && (i.height = Math.round(o)), { type: Fe.LAYOUT_SET_POSITION, body: i };
}
function Rw(e) {
  return { type: Fe.LAYOUT_SET_DIRECTION, body: { direction: e } };
}
const Fu = { type: "object", properties: {} };
function Dw() {
  const e = Nt(), t = Nt();
  return [
    di({ id: e, kind: "start", title: "Start", config: { input_schema: Fu } }),
    Bt(e, 240, 80),
    di({ id: t, kind: "finish", title: "Finish", config: { output_schema: Fu } }),
    Bt(t, 240, 340)
  ];
}
const Pw = 2e3;
function Hu(e) {
  const t = e.margin ?? 8, n = e.gap ?? 4, r = Math.max(0, e.viewportWidth), o = Math.max(0, e.viewportHeight), i = Math.max(0, r - t * 2), s = Math.min(Math.max(0, e.requestedWidth), i), a = e.align === "right" ? e.anchor.right - s : e.anchor.left, l = Math.max(t, Math.min(a, r - t - s)), c = Math.max(0, o - e.anchor.bottom - n - t), u = Math.max(0, e.anchor.top - n - t), d = c < e.requestedMaxHeight && u > c ? "above" : "below", p = d === "above" ? u : c, h = Math.round(Math.min(Math.max(0, e.requestedMaxHeight), p)), y = Math.min(Math.max(0, e.panelHeight ?? h), h), b = d === "above" ? e.anchor.top - n - y : e.anchor.bottom + n, m = e.containingBlockOrigin ?? { left: 0, top: 0 };
  return {
    left: Math.round(l - m.left),
    width: Math.round(s),
    maxHeight: h,
    side: d,
    top: Math.round(b - m.top)
  };
}
const Kn = /* @__PURE__ */ Ce({
  __name: "AnchoredPanel",
  props: {
    open: { type: Boolean },
    anchor: {},
    align: { default: "left" },
    width: { default: "anchor" },
    minWidth: { default: 0 },
    maxHeight: { default: 340 },
    gap: { default: 4 },
    zIndex: { default: Pw }
  },
  emits: ["update:open"],
  setup(e, { emit: t }) {
    const n = e, r = t, o = X(null), i = X({ position: "fixed", visibility: "hidden" });
    function s() {
      const b = n.anchor, m = o.value;
      if (!b || !m) return;
      const $ = b.getBoundingClientRect(), S = n.width === "anchor" ? Math.max(n.minWidth, $.width) : Math.max(n.minWidth, n.width), E = {
        anchor: $,
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
        requestedWidth: S,
        requestedMaxHeight: n.maxHeight,
        align: n.align,
        gap: n.gap
      }, g = Hu(E);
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
      const x = m.getBoundingClientRect(), k = Hu({
        ...E,
        containingBlockOrigin: { left: x.left, top: x.top },
        panelHeight: x.height
      }), B = {
        position: "fixed",
        left: `${k.left}px`,
        top: `${k.top}px`,
        width: `${k.width}px`,
        maxHeight: `${k.maxHeight}px`,
        "--anchored-panel-available-height": `${k.maxHeight}px`,
        margin: "0",
        zIndex: String(n.zIndex),
        visibility: "visible"
      };
      i.value = B;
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
    Ie(() => n.open, async (b) => {
      d(), b && (i.value = { position: "fixed", visibility: "hidden" }, await qe(), s(), u());
    }, { immediate: !0 });
    function p(b) {
      if (!n.open) return;
      const m = b.composedPath();
      o.value && m.includes(o.value) || n.anchor && m.includes(n.anchor) || r("update:open", !1);
    }
    function h(b) {
      !n.open || b.key !== "Escape" || (b.preventDefault(), b.stopImmediatePropagation(), r("update:open", !1));
    }
    function y() {
      n.open && s();
    }
    return document.addEventListener("click", p), document.addEventListener("keydown", h, !0), window.addEventListener("resize", y), window.addEventListener("scroll", y, !0), lt(() => {
      d(), document.removeEventListener("click", p), document.removeEventListener("keydown", h, !0), window.removeEventListener("resize", y), window.removeEventListener("scroll", y, !0);
    }), (b, m) => e.open ? (w(), N("div", {
      key: 0,
      ref_key: "panel",
      ref: o,
      class: "anchored-panel",
      style: Ge(i.value)
    }, [
      je(b.$slots, "default")
    ], 4)) : K("", !0);
  }
}), Lw = { class: "kx-head wf-head-unified" }, Bw = { class: "kx-head-icon" }, Vw = { class: "kx-head-text" }, zw = { class: "wf-head-title-row" }, Fw = { class: "kx-head-actions" }, Hw = { class: "wf-view-lbl" }, Uw = {
  key: 0,
  class: "wf-filter-count"
}, qw = { class: "wf-pop-head" }, Ww = { class: "wf-pop-chips" }, jw = ["onClick"], Gw = { class: "wf-pop-sec" }, Yw = { class: "wf-pop-chips wf-pop-chips--scroll" }, Xw = ["onClick"], Kw = {
  key: 0,
  class: "wf-pop-chip-cnt"
}, Zw = {
  key: 0,
  class: "wf-pop-empty"
}, Jw = "Build Workflows from steps, tools, and AI agents. Publish them to use them in Automations, other Workflows, or agents.", Qw = /* @__PURE__ */ Ce({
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
    const n = e, r = t, o = [
      { label: "List", value: "list", icon: "tabler:list" },
      { label: "Cards", value: "cards", icon: "tabler:layout-grid" }
    ], i = [
      { label: "Folder", compactLabel: "Group: Folder", value: "folder" },
      { label: "Label", compactLabel: "Group: Label", value: "label" },
      { label: "Status", compactLabel: "Group: Status", value: "status" },
      { label: "Flat", compactLabel: "Group: Flat", value: "flat" }
    ], s = [
      { value: null, label: "All" },
      { value: "published", label: "Published" },
      { value: "edits", label: "Draft edits" },
      { value: "draft", label: "Draft" }
    ], a = X(!1), l = X(null), c = X(""), u = j(() => n.labelCounts.length ? n.labelCounts : n.labelVocab.map((x) => ({ label: x, count: 0 }))), d = j(() => {
      const x = c.value.trim().toLowerCase();
      return x ? u.value.filter((k) => k.label.toLowerCase().includes(x)) : u.value;
    }), p = j(() => (n.statusFilter ? 1 : 0) + n.selectedLabels.length), h = j(() => n.totalCount === null ? "0" : n.filteredCount !== null && n.filteredCount !== n.totalCount ? `${n.filteredCount} / ${n.totalCount}` : String(n.totalCount));
    function y(x) {
      x && r("update:viewMode", x);
    }
    function b(x) {
      x && r("update:groupBy", x);
    }
    function m(x) {
      l.value = x.currentTarget instanceof HTMLElement ? x.currentTarget : null, a.value = !a.value;
    }
    function $(x) {
      const k = x.toLowerCase(), O = n.selectedLabels.some((A) => A.toLowerCase() === k) ? n.selectedLabels.filter((A) => A.toLowerCase() !== k) : [...n.selectedLabels, x];
      r("update:selectedLabels", O);
    }
    function S(x) {
      const k = x.toLowerCase();
      return n.selectedLabels.some((B) => B.toLowerCase() === k);
    }
    function E() {
      r("update:statusFilter", null), r("update:selectedLabels", []), c.value = "";
    }
    function g(x) {
      return x.currentTarget instanceof HTMLElement ? x.currentTarget : null;
    }
    return (x, k) => (w(), N("header", Lw, [
      v("div", Bw, [
        z(f(re), {
          icon: "tabler:route",
          "aria-hidden": "true"
        })
      ]),
      v("div", Vw, [
        v("div", zw, [
          v("h1", {
            class: "kx-title",
            title: Jw
          }, "Workflows"),
          v("span", {
            class: Ee(["kx-count-muted wf-count-badge", { "kx-count--pending": e.totalCount === null }])
          }, W(h.value), 3)
        ])
      ]),
      v("div", Fw, [
        z(f(ci), {
          "data-testid": "view-mode",
          class: "kx-seg wf-view-seg",
          "model-value": e.viewMode,
          options: [...o],
          "option-label": "label",
          "option-value": "value",
          "aria-label": "View mode",
          "allow-empty": !1,
          "onUpdate:modelValue": y
        }, {
          option: se(({ option: B }) => [
            z(f(re), {
              icon: B.icon,
              class: "wf-seg-ico",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            v("span", Hw, W(B.label), 1)
          ]),
          _: 1
        }, 8, ["model-value", "options"]),
        z(f(ci), {
          "data-testid": "group-by-seg",
          class: "kx-seg wf-group-seg",
          "model-value": e.groupBy,
          options: [...i],
          "option-label": "label",
          "option-value": "value",
          "aria-label": "Group workflows by",
          "allow-empty": !1,
          "onUpdate:modelValue": b
        }, null, 8, ["model-value", "options"]),
        z(f(Lt), {
          "data-testid": "group-by-select",
          class: "wf-group-select wf-label-select",
          "model-value": e.groupBy,
          options: [...i],
          "option-label": "compactLabel",
          "option-value": "value",
          "aria-label": "Group workflows by",
          "onUpdate:modelValue": b
        }, null, 8, ["model-value", "options"]),
        z(f(Bf), { class: "kx-search" }, {
          default: se(() => [
            z(f(Vf), null, {
              default: se(() => [
                z(f(re), {
                  icon: "tabler:search",
                  class: "kx-search-ico",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }),
            z(f(at), {
              value: e.q,
              class: "kx-search-input",
              type: "text",
              placeholder: "Search workflows…",
              "aria-label": "Search Workflows",
              onInput: k[0] || (k[0] = (B) => r("update:q", B.target.value))
            }, null, 8, ["value"])
          ]),
          _: 1
        }),
        z(f(be), {
          "data-testid": "filter-workflows",
          class: "wf-filter-btn",
          severity: p.value > 0 ? void 0 : "secondary",
          outlined: p.value === 0,
          "aria-expanded": a.value,
          "aria-haspopup": "dialog",
          "aria-label": "Filter workflows",
          onClick: Ae(m, ["stop"])
        }, {
          default: se(() => [
            z(f(re), {
              icon: "tabler:filter",
              "aria-hidden": "true"
            }),
            k[7] || (k[7] = v("span", { class: "wf-btn-lbl-md" }, "Filter", -1)),
            p.value > 0 ? (w(), N("span", Uw, W(p.value), 1)) : K("", !0)
          ]),
          _: 1
        }, 8, ["severity", "outlined", "aria-expanded"]),
        z(f(be), {
          "data-testid": "create-folder",
          class: "wf-folder-btn",
          severity: "secondary",
          outlined: "",
          title: "Create a new workflow folder",
          "aria-label": "New folder",
          onClick: k[1] || (k[1] = (B) => r("create-folder", g(B)))
        }, {
          default: se(() => [
            z(f(re), {
              icon: "tabler:folder-plus",
              "aria-hidden": "true"
            }),
            k[8] || (k[8] = v("span", { class: "wf-btn-lbl-lg" }, "New folder", -1))
          ]),
          _: 1
        }),
        z(f(be), {
          "data-testid": "import-workflow",
          class: "wf-import-btn",
          severity: "secondary",
          outlined: "",
          title: "Import a Workflow JSON file",
          "aria-label": "Import workflow",
          onClick: k[2] || (k[2] = (B) => r("import", g(B)))
        }, {
          default: se(() => [
            z(f(re), {
              icon: "tabler:file-import",
              "aria-hidden": "true"
            }),
            k[9] || (k[9] = v("span", { class: "wf-btn-lbl-xl" }, "Import", -1))
          ]),
          _: 1
        }),
        z(f(be), {
          "data-testid": "create-workflow",
          onClick: k[3] || (k[3] = (B) => r("create", g(B)))
        }, {
          default: se(() => [
            z(f(re), {
              icon: "tabler:plus",
              "aria-hidden": "true"
            }),
            k[10] || (k[10] = v("span", { class: "wf-btn-lbl-sm" }, "New Workflow", -1))
          ]),
          _: 1
        })
      ]),
      z(Kn, {
        open: a.value,
        "onUpdate:open": k[6] || (k[6] = (B) => a.value = B),
        anchor: l.value,
        align: "right",
        width: 320
      }, {
        default: se(() => [
          v("div", {
            class: "wf-popover",
            role: "dialog",
            "aria-label": "Filter workflows",
            onClick: k[5] || (k[5] = Ae(() => {
            }, ["stop"]))
          }, [
            v("div", qw, [
              k[11] || (k[11] = v("span", null, "Filter workflows", -1)),
              p.value > 0 ? (w(), N("button", {
                key: 0,
                type: "button",
                class: "wf-pop-link",
                onClick: E
              }, "Reset")) : K("", !0)
            ]),
            k[12] || (k[12] = v("div", { class: "wf-pop-sec" }, "Status", -1)),
            v("div", Ww, [
              (w(), N(de, null, Te(s, (B) => v("button", {
                key: B.label,
                type: "button",
                class: Ee(["wf-pop-chip", { "is-selected": e.statusFilter === B.value }]),
                onClick: (O) => r("update:statusFilter", B.value)
              }, W(B.label), 11, jw)), 64))
            ]),
            u.value.length ? (w(), N(de, { key: 0 }, [
              v("div", Gw, "Labels (" + W(u.value.length) + ")", 1),
              z(f(at), {
                modelValue: c.value,
                "onUpdate:modelValue": k[4] || (k[4] = (B) => c.value = B),
                class: "wf-pop-input",
                type: "text",
                placeholder: "Search labels…",
                "aria-label": "Search labels"
              }, null, 8, ["modelValue"]),
              v("div", Yw, [
                (w(!0), N(de, null, Te(d.value, (B) => (w(), N("button", {
                  key: B.label,
                  type: "button",
                  class: Ee(["wf-pop-chip", { "is-selected": S(B.label) }]),
                  onClick: (O) => $(B.label)
                }, [
                  v("span", null, W(B.label), 1),
                  B.count > 0 ? (w(), N("span", Kw, W(B.count), 1)) : K("", !0)
                ], 10, Xw))), 128)),
                d.value.length ? K("", !0) : (w(), N("span", Zw, "No matching labels"))
              ])
            ], 64)) : K("", !0)
          ])
        ]),
        _: 1
      }, 8, ["open", "anchor"])
    ]));
  }
}), eb = { key: 0 }, Xf = /* @__PURE__ */ Ce({
  __name: "ComponentDeletion",
  props: {
    state: {}
  },
  emits: ["retry"],
  setup(e) {
    const t = e, n = j(() => t.state.deletion_job === null || ["dead", "cancelled"].includes(t.state.deletion_job?.status || ""));
    return (r, o) => e.state.deleting_at ? (w(), N("span", {
      key: 0,
      class: "component-deletion",
      role: "status",
      onClick: o[1] || (o[1] = Ae(() => {
      }, ["stop"])),
      onKeydown: o[2] || (o[2] = Ae(() => {
      }, ["stop"]))
    }, [
      n.value ? (w(), N(de, { key: 0 }, [
        v("span", null, [
          o[3] || (o[3] = ge("Deletion failed", -1)),
          e.state.deletion_job?.last_error ? (w(), N("span", eb, ": " + W(e.state.deletion_job.last_error), 1)) : K("", !0)
        ]),
        z(f(be), {
          label: "Retry deletion",
          severity: "secondary",
          size: "small",
          outlined: "",
          onClick: o[0] || (o[0] = Ae((i) => r.$emit("retry"), ["stop"]))
        })
      ], 64)) : (w(), N(de, { key: 1 }, [
        z(f(It), {
          class: "component-deletion-spinner",
          "aria-label": "Deletion in progress"
        }),
        o[4] || (o[4] = v("span", null, "Deleting…", -1))
      ], 64))
    ], 32)) : K("", !0);
  }
}), _o = "data-kx-cut-title";
function tb(e) {
  return e.scrollWidth > e.clientWidth + 1 ? !0 : e.scrollHeight > e.clientHeight + 1;
}
function ks(e, t) {
  const n = (t ?? e.textContent ?? "").replace(/\s+/g, " ").trim();
  if (n && tb(e))
    e.hasAttribute(_o) || e.setAttribute(_o, e.getAttribute("title") ?? ""), e.setAttribute("title", n);
  else if (e.hasAttribute(_o)) {
    const r = e.getAttribute(_o) ?? "";
    r ? e.setAttribute("title", r) : e.removeAttribute("title"), e.removeAttribute(_o);
  }
}
const nb = {
  mounted(e, t) {
    const n = { observer: null, text: t.value };
    e.__kxCut = n, typeof ResizeObserver < "u" && (n.observer = new ResizeObserver(() => ks(e, n.text)), n.observer.observe(e)), ks(e, n.text);
  },
  updated(e, t) {
    const n = e.__kxCut;
    n && (n.text = t.value), ks(e, t.value);
  },
  unmounted(e) {
    e.__kxCut?.observer?.disconnect(), delete e.__kxCut;
  }
};
function Dl(e) {
  return `${(e || "").normalize("NFKD").replace(/[^\w\s-]/g, "").trim().replace(/[\s_]+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "").toLowerCase() || "flow"}.flow.json`;
}
function Ui(e, t) {
  if (typeof document > "u") return;
  const n = new Blob([JSON.stringify(t, null, 2)], { type: "application/json" }), r = URL.createObjectURL(n), o = document.createElement("a");
  o.href = r, o.download = e, document.body.appendChild(o), o.click(), o.remove(), URL.revokeObjectURL(r);
}
const ob = ["viewBox"], rb = ["d"], ib = ["x", "y", "width", "height"], sb = ["x", "y"], ab = ["x", "y"], lb = {
  key: 0,
  points: "7 5 18 12 7 19 7 5",
  fill: "currentColor",
  stroke: "none"
}, ub = {
  key: 6,
  points: "20 6 9 17 4 12"
}, cb = {
  key: 7,
  points: "13 2 3 14 12 14 11 22 21 10 12 10 13 2"
}, db = ["x", "y"], fb = ["cx", "cy"], pb = {
  key: 1,
  class: "wf-dag-empty"
}, Kf = /* @__PURE__ */ Ce({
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
    const t = e, n = X(null), r = X(!t.lazy);
    let o = null;
    Ye(() => {
      if (!(!t.lazy || r.value)) {
        if (typeof IntersectionObserver > "u" || !n.value) {
          r.value = !0;
          return;
        }
        o = new IntersectionObserver(
          (s) => {
            s.some((a) => a.isIntersecting) && (r.value = !0, o?.disconnect(), o = null);
          },
          { rootMargin: "200px 0px" }
        ), o.observe(n.value);
      }
    }), lt(() => {
      o?.disconnect(), o = null;
    });
    const i = j(() => {
      const s = t.preview;
      if (!s || !s.nodes.length) return { nodes: [], edges: [] };
      const a = s.nodes.slice(0, 12), l = [...new Set(a.map((O) => Math.round(O.x / 10) * 10))].sort((O, A) => O - A), c = /* @__PURE__ */ new Map();
      l.forEach((O, A) => c.set(O, A));
      const u = Math.max(1, l.length), d = 14, p = u >= 6 ? 10 : 14, h = Math.min(82, Math.max(46, Math.floor((t.width - d * 2 - p * (u - 1)) / u))), y = 24, b = u * h + (u - 1) * p, m = Math.max(d, (t.width - b) / 2), $ = t.topPad, E = Math.max(y, t.height - $ - 14 - y), g = Math.max(4, Math.floor((h - 24) / 4.8)), x = /* @__PURE__ */ new Map();
      a.forEach((O, A) => {
        const R = c.get(Math.round(O.x / 10) * 10) ?? 0, D = x.get(R) ?? [];
        D.push(A), x.set(R, D);
      });
      const k = new Array(a.length);
      for (const [O, A] of x.entries()) {
        A.sort((T, H) => a[T].y - a[H].y);
        const R = A.length, D = m + O * (h + p);
        A.forEach((T, H) => {
          const _ = a[T];
          let I;
          if (R === 1)
            I = $ + _.y / 100 * E;
          else {
            const L = Math.min(y + 10, E / Math.max(1, R - 1)), V = L * (R - 1);
            I = $ + (E - V) / 2 + H * L;
          }
          const C = _.l.length > g ? `${_.l.slice(0, g - 1)}…` : _.l;
          k[T] = { id: _.id, k: _.k, label: C, x: D, y: I, w: h, h: y };
        });
      }
      const B = [];
      return s.edges.slice(0, 24).forEach((O, A) => {
        const R = k[O[0]], D = k[O[1]];
        if (!R || !D) return;
        const T = R.x + R.w, H = R.y + R.h / 2, _ = D.x, I = D.y + D.h / 2, C = Math.max(10, Math.abs(_ - T) * 0.48), L = `M ${T.toFixed(1)} ${H.toFixed(1)} C ${(T + C).toFixed(1)} ${H.toFixed(1)}, ${(_ - C).toFixed(1)} ${I.toFixed(1)}, ${_.toFixed(1)} ${I.toFixed(1)}`;
        B.push({ key: `e-${A}`, d: L, branch: O[2] ?? "" });
      }), { nodes: k, edges: B };
    });
    return (s, a) => (w(), N("div", {
      ref_key: "hostEl",
      ref: n,
      class: "wf-dag-wrap"
    }, [
      r.value && i.value.nodes.length ? (w(), N("svg", {
        key: 0,
        class: "wf-dag-svg",
        viewBox: `0 0 ${e.width} ${e.height}`,
        preserveAspectRatio: "xMidYMid meet",
        "aria-hidden": "true"
      }, [
        (w(!0), N(de, null, Te(i.value.edges, (l) => (w(), N("path", {
          key: l.key,
          d: l.d,
          fill: "none",
          class: Ee(["wf-dag-edge", [
            l.branch === "error" && "wf-dag-edge--err",
            l.branch !== "error" && e.runTone === "ok" && "wf-dag-edge--ok"
          ]])
        }, null, 10, rb))), 128)),
        (w(!0), N(de, null, Te(i.value.nodes, (l) => (w(), N("g", {
          key: l.id,
          class: Ee(["wf-dag-node", `wf-dag-node--${l.k}`])
        }, [
          v("rect", {
            x: l.x,
            y: l.y,
            width: l.w,
            height: l.h,
            rx: "6",
            class: "wf-dag-node-bg"
          }, null, 8, ib),
          v("rect", {
            x: l.x + 3,
            y: l.y + 4,
            width: "16",
            height: "16",
            rx: "4",
            class: "wf-dag-node-ico-bg"
          }, null, 8, sb),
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
            l.k === "trigger" ? (w(), N("polygon", lb)) : l.k === "agent" ? (w(), N(de, { key: 1 }, [
              a[0] || (a[0] = v("rect", {
                x: "5",
                y: "7",
                width: "14",
                height: "11",
                rx: "2"
              }, null, -1)),
              a[1] || (a[1] = v("path", { d: "M12 7V4M9 12h.01M15 12h.01" }, null, -1))
            ], 64)) : l.k === "condition" ? (w(), N(de, { key: 2 }, [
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
            ], 64)) : l.k === "tool" ? (w(), N(de, { key: 3 }, [
              a[6] || (a[6] = v("polyline", { points: "16 18 22 12 16 6" }, null, -1)),
              a[7] || (a[7] = v("polyline", { points: "8 6 2 12 8 18" }, null, -1))
            ], 64)) : l.k === "review" ? (w(), N(de, { key: 4 }, [
              a[8] || (a[8] = v("polyline", { points: "22 12 16 12 14 15 10 15 8 12 2 12" }, null, -1)),
              a[9] || (a[9] = v("path", { d: "M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" }, null, -1))
            ], 64)) : l.k === "subflow" ? (w(), N(de, { key: 5 }, [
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
            ], 64)) : l.k === "end" ? (w(), N("polyline", ub)) : (w(), N("polygon", cb))
          ], 8, ab)),
          v("text", {
            x: l.x + 22,
            y: l.y + 15.2,
            class: "wf-dag-node-lbl"
          }, W(l.label), 9, db),
          e.runTone === "ok" || e.runTone === "error" ? (w(), N("circle", {
            key: 0,
            cx: l.x + l.w - 4,
            cy: l.y + 4,
            r: "2.4",
            class: Ee(["wf-dag-run-dot", e.runTone === "error" ? "wf-dag-run-dot--err" : "wf-dag-run-dot--ok"])
          }, null, 10, fb)) : K("", !0)
        ], 2))), 128))
      ], 8, ob)) : (w(), N("div", pb, "No steps yet"))
    ], 512));
  }
}), hb = {
  class: "wf-table-head",
  role: "row"
}, vb = {
  key: 0,
  role: "columnheader"
}, gb = ["onClick", "onKeydown", "onDragover", "onDragleave", "onDrop"], mb = ["title"], yb = { class: "wf-group-count" }, wb = {
  key: 2,
  class: "wf-group-summary"
}, bb = ["aria-label", "onClick"], kb = ["aria-label", "onClick"], _b = ["tabindex", "aria-disabled", "draggable", "onDragstart", "onClick", "onKeydown"], $b = {
  class: "wf-row-main",
  role: "cell"
}, Eb = {
  key: 0,
  class: "wf-drag-grip",
  "aria-hidden": "true",
  title: "Drag to another folder"
}, xb = { class: "wf-row-ico" }, Cb = { class: "wf-row-text" }, Sb = { class: "wf-title-line" }, Nb = { class: "wf-row-name" }, Ib = ["title"], Tb = ["title", "aria-label", "disabled", "onClick"], Mb = ["aria-label", "disabled", "onClick"], Ob = { key: 0 }, Ab = ["title"], Rb = {
  key: 2,
  class: "wf-row-sub"
}, Db = {
  key: 0,
  class: "wf-folder-cell",
  role: "cell",
  "data-label": "Folder"
}, Pb = ["title"], Lb = { class: "wf-folder-pill-name" }, Bb = {
  key: 1,
  class: "wf-folder-pill wf-folder-pill--uncat"
}, Vb = ["aria-label", "title", "onClick"], zb = ["title"], Fb = {
  key: 0,
  class: "wf-fs-extra"
}, Hb = {
  key: 1,
  class: "wf-flow-empty"
}, Ub = {
  class: "wf-status-cell",
  role: "cell",
  "data-label": "Status"
}, qb = {
  class: "wf-lastrun",
  role: "cell",
  "data-label": "Last run"
}, Wb = ["title"], jb = {
  key: 1,
  class: "wf-last-run-meta"
}, Gb = {
  class: "wf-row-updated",
  role: "cell",
  "data-label": "Updated"
}, Yb = ["aria-label"], Xb = { class: "wf-pop-head" }, Kb = ["title"], Zb = { class: "wf-pop-sec" }, Jb = { class: "wf-pop-chips" }, Qb = ["aria-label", "disabled", "onClick"], e1 = {
  key: 0,
  class: "wf-pop-empty"
}, t1 = {
  key: 0,
  class: "wf-pop-chips wf-pop-chips--scroll"
}, n1 = ["disabled", "onClick"], o1 = ["aria-label"], r1 = { class: "wf-dag-pop-head" }, i1 = { class: "wf-dag-pop-titles" }, s1 = { class: "wf-dag-pop-name" }, a1 = { class: "wf-dag-pop-sub" }, l1 = { class: "wf-dag-pop-canvas" }, u1 = { class: "wf-dag-pop-foot" }, c1 = { class: "wf-dag-pop-meta" }, d1 = ["onClick"], f1 = { class: "wf-menu-grow" }, p1 = ["disabled", "title"], h1 = /* @__PURE__ */ Ce({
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
    function n(Y) {
      return Y === "published" ? "success" : "warn";
    }
    function r(Y) {
      return Y.lastRun.present ? Y.lastRun.tone === "ok" ? "success" : Y.lastRun.tone === "error" ? "danger" : "info" : "secondary";
    }
    function o(Y) {
      switch (Y) {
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
    const i = e, s = t, a = X(null), l = X(null), c = X(""), u = X(""), d = X(null), p = j({
      get: () => a.value !== null,
      set: (Y) => {
        Y || D();
      }
    }), h = j(() => A(a.value)), y = X(null), b = X(null), m = j({
      get: () => y.value !== null,
      set: (Y) => {
        Y || H();
      }
    }), $ = j(() => A(y.value)), S = X(null), E = X(""), g = X(null), x = j({
      get: () => S.value !== null,
      set: (Y) => {
        Y || q();
      }
    }), k = j(() => A(S.value)), B = X(null), O = X(null);
    function A(Y) {
      if (!Y) return null;
      const G = i.items.find((U) => U.kind === "row" && U.row.id === Y);
      return G?.kind === "row" ? G.row : null;
    }
    function R(Y, G) {
      if (G.stopPropagation(), q(), H(), a.value === Y) {
        D();
        return;
      }
      a.value = Y, l.value = G.currentTarget instanceof HTMLElement ? G.currentTarget : null, c.value = "", s("label-error", ""), qe(() => {
        const U = d.value?.$el;
        U instanceof HTMLInputElement && U.focus();
      });
    }
    function D() {
      a.value = null, l.value = null, c.value = "";
    }
    function T(Y, G) {
      if (G.stopPropagation(), q(), D(), y.value === Y) {
        H();
        return;
      }
      y.value = Y, b.value = G.currentTarget instanceof HTMLElement ? G.currentTarget : null;
    }
    function H() {
      y.value = null, b.value = null;
    }
    const _ = j(() => {
      const Y = h.value;
      if (!Y) return [];
      const G = new Set(Y.labels.map((le) => le.toLowerCase())), U = c.value.trim().toLowerCase();
      return i.allLabels.filter((le) => !G.has(le.toLowerCase()) && (!U || le.toLowerCase().includes(U))).slice(0, 14);
    });
    async function I(Y, G) {
      u.value = Y, s("label-error", "");
      try {
        const U = await Ol(Y, G);
        s("labels-saved", Y, U);
      } catch (U) {
        s("label-error", We(U, "Couldn’t update labels."));
      } finally {
        u.value = "";
      }
    }
    async function C(Y, G) {
      const U = G ?? c.value, le = Ln(Y.labels), _e = Wf(le, U);
      G || (c.value = ""), _e !== le && await I(Y.id, _e);
    }
    async function L(Y, G) {
      await I(Y.id, jf(Ln(Y.labels), G));
    }
    function V(Y, G) {
      if (G.stopPropagation(), D(), H(), S.value === Y) {
        q();
        return;
      }
      S.value = Y, g.value = G.currentTarget instanceof HTMLElement ? G.currentTarget : null;
    }
    function q() {
      S.value = null, g.value = null;
    }
    async function J(Y) {
      q(), E.value = Y.id, s("export-error", "");
      try {
        const G = await Al(Y.id);
        Ui(Dl(Y.title), G);
      } catch (G) {
        s("export-error", We(G, "Couldn’t export this Workflow."));
      } finally {
        E.value = "";
      }
    }
    function ie(Y, G) {
      i.draggable && (B.value = Y, G.dataTransfer?.setData("text/plain", Y));
    }
    function fe() {
      B.value = null, O.value = null;
    }
    function Z(Y, G) {
      !i.draggable || !B.value || (G.preventDefault(), O.value = Y);
    }
    function ee(Y, G) {
      if (!i.draggable || Y === void 0) return;
      G.preventDefault();
      const U = B.value || G.dataTransfer?.getData("text/plain") || "";
      B.value = null, O.value = null, U && s("move-to-folder", U, Y);
    }
    function te(Y) {
      return Y.slice(2).join(", ");
    }
    return (Y, G) => (w(), N(de, null, [
      v("div", {
        class: Ee(["kx-list wf-table", { "wf-table--with-folder": e.showFolderCol }]),
        role: "table",
        "aria-label": "Workflows"
      }, [
        v("div", hb, [
          G[19] || (G[19] = v("span", { role: "columnheader" }, "Workflow & Labels", -1)),
          e.showFolderCol ? (w(), N("span", vb, "Folder")) : K("", !0),
          G[20] || (G[20] = v("span", {
            class: "wf-col-flow",
            role: "columnheader"
          }, "Flow Preview", -1)),
          G[21] || (G[21] = v("span", { role: "columnheader" }, "Status", -1)),
          G[22] || (G[22] = v("span", { role: "columnheader" }, "Last run", -1)),
          G[23] || (G[23] = v("span", {
            role: "columnheader",
            class: "wf-th-right"
          }, "Updated", -1)),
          G[24] || (G[24] = v("span", {
            role: "columnheader",
            class: "wf-sr-only"
          }, "Actions", -1))
        ]),
        (w(!0), N(de, null, Te(e.items, (U) => (w(), N(de, {
          key: U.key
        }, [
          U.kind === "header" ? (w(), N("div", {
            key: 0,
            class: Ee(["wf-group-head", {
              "wf-group-head--empty": U.empty,
              "is-collapsed": U.collapsed,
              "is-drag-over": O.value === U.key
            }]),
            role: "row",
            tabindex: "0",
            onClick: (le) => s("toggle-group", U.key),
            onKeydown: [
              Je(Ae((le) => s("toggle-group", U.key), ["prevent"]), ["enter"]),
              Je(Ae((le) => s("toggle-group", U.key), ["prevent"]), ["space"])
            ],
            onDragover: (le) => Z(U.key, le),
            onDragleave: (le) => O.value === U.key && (O.value = null),
            onDrop: (le) => ee(U.folderId, le)
          }, [
            z(f(re), {
              icon: "tabler:chevron-down",
              class: "wf-group-chev",
              "aria-hidden": "true"
            }),
            U.color ? (w(), N("span", {
              key: 0,
              class: Ee(["wf-folder-dot", `wf-dot--${U.color}`]),
              "aria-hidden": "true"
            }, null, 2)) : (w(), ue(f(re), {
              key: 1,
              icon: U.empty ? "tabler:tag-off" : "tabler:tag",
              "aria-hidden": "true"
            }, null, 8, ["icon"])),
            v("span", {
              class: "wf-group-title",
              title: U.header
            }, W(U.header), 9, mb),
            v("span", yb, W(U.count), 1),
            U.summary ? (w(), N("span", wb, W(U.summary), 1)) : K("", !0),
            U.editable && U.folderId ? (w(), N("span", {
              key: 3,
              class: "wf-group-actions",
              onClick: G[0] || (G[0] = Ae(() => {
              }, ["stop"]))
            }, [
              v("button", {
                type: "button",
                class: "wf-group-act-btn",
                "aria-label": `Rename ${U.header}`,
                title: "Rename folder",
                onClick: (le) => s("rename-folder", U.folderId)
              }, [
                z(f(re), {
                  icon: "tabler:pencil",
                  "aria-hidden": "true"
                }),
                G[25] || (G[25] = v("span", null, "Rename", -1))
              ], 8, bb),
              v("button", {
                type: "button",
                class: "wf-group-act-btn wf-group-act-btn--danger",
                "aria-label": `Delete ${U.header}`,
                title: "Delete folder (keeps workflows)",
                onClick: (le) => s("delete-folder", U.folderId)
              }, [
                z(f(re), {
                  icon: "tabler:trash",
                  "aria-hidden": "true"
                })
              ], 8, kb)
            ])) : K("", !0)
          ], 42, gb)) : (w(), N("div", {
            key: 1,
            class: Ee(["kx-row wf-row", {
              "kx-row-deleting": !!U.row.deleting_at,
              "is-dragging": B.value === U.row.id
            }]),
            role: "row",
            tabindex: U.row.deleting_at ? -1 : 0,
            "aria-disabled": U.row.deleting_at ? "true" : void 0,
            draggable: e.draggable && !U.row.deleting_at,
            onDragstart: (le) => ie(U.row.id, le),
            onDragend: fe,
            onClick: (le) => !U.row.deleting_at && s("open", U.row.id),
            onKeydown: Je(Ae((le) => !U.row.deleting_at && s("open", U.row.id), ["self"]), ["enter"])
          }, [
            v("span", $b, [
              e.draggable ? (w(), N("span", Eb, [
                z(f(re), { icon: "tabler:grip-vertical" })
              ])) : K("", !0),
              v("span", xb, [
                z(f(re), {
                  icon: "tabler:route",
                  "aria-hidden": "true"
                })
              ]),
              v("span", Cb, [
                v("span", Sb, [
                  mn((w(), N("span", Nb, [
                    ge(W(U.row.title), 1)
                  ])), [
                    [f(nb)]
                  ]),
                  v("span", {
                    class: "wf-labels-cell",
                    role: "group",
                    "aria-label": "Labels",
                    onClick: G[1] || (G[1] = Ae(() => {
                    }, ["stop"]))
                  }, [
                    (w(!0), N(de, null, Te(U.row.labels, (le, _e) => (w(), N("span", {
                      key: le,
                      class: Ee(["wf-label-chip", _e >= 2 && "wf-label-chip--overflow"])
                    }, [
                      v("span", {
                        class: "wf-label-chip-text",
                        title: le
                      }, W(le), 9, Ib)
                    ], 2))), 128)),
                    U.row.labels.length > 2 ? (w(), N("button", {
                      key: 0,
                      type: "button",
                      class: "wf-label-more",
                      title: te(U.row.labels),
                      "aria-label": `Manage all ${U.row.labels.length} labels for ${U.row.title}`,
                      disabled: !!U.row.deleting_at || u.value === U.row.id,
                      onClick: Ae((le) => R(U.row.id, le), ["stop"])
                    }, "+" + W(U.row.labels.length - 2), 9, Tb)) : (w(), N("button", {
                      key: 1,
                      type: "button",
                      class: Ee(["wf-label-add-inline", { "wf-label-add-inline--empty": !U.row.labels.length }]),
                      "aria-label": `Manage labels for ${U.row.title}`,
                      disabled: !!U.row.deleting_at || u.value === U.row.id,
                      onClick: Ae((le) => R(U.row.id, le), ["stop"])
                    }, [
                      z(f(re), {
                        icon: "tabler:plus",
                        "aria-hidden": "true"
                      }),
                      U.row.labels.length ? K("", !0) : (w(), N("span", Ob, "Label"))
                    ], 10, Mb))
                  ])
                ]),
                U.row.deleting_at ? (w(), ue(Xf, {
                  key: 0,
                  state: U.row,
                  inline: ""
                }, null, 8, ["state"])) : U.row.description ? (w(), N("span", {
                  key: 1,
                  class: "wf-row-sub",
                  title: U.row.description
                }, W(U.row.description), 9, Ab)) : U.row.subline ? (w(), N("span", Rb, W(U.row.subline), 1)) : K("", !0)
              ])
            ]),
            e.showFolderCol ? (w(), N("span", Db, [
              U.row.groupName ? (w(), N("span", {
                key: 0,
                class: "wf-folder-pill",
                title: U.row.groupName
              }, [
                v("span", {
                  class: Ee(["wf-folder-dot", `wf-dot--${U.row.groupColor}`]),
                  "aria-hidden": "true"
                }, null, 2),
                v("span", Lb, W(U.row.groupName), 1)
              ], 8, Pb)) : (w(), N("span", Bb, "Uncategorized"))
            ])) : K("", !0),
            v("span", {
              class: "wf-flow-cell",
              role: "cell",
              "data-label": "Flow",
              onClick: G[2] || (G[2] = Ae(() => {
              }, ["stop"]))
            }, [
              U.row.preview && U.row.preview.nodes.length ? (w(), N("button", {
                key: 0,
                type: "button",
                class: Ee(["wf-flow-strip", { "is-active": y.value === U.row.id }]),
                "aria-label": `Preview workflow graph for ${U.row.title}`,
                title: `Preview ${U.row.preview.n} steps`,
                onClick: Ae((le) => T(U.row.id, le), ["stop"])
              }, [
                (w(!0), N(de, null, Te(U.row.preview.nodes.slice(0, 5), (le, _e) => (w(), N(de, {
                  key: le.id
                }, [
                  _e > 0 ? (w(), ue(f(re), {
                    key: 0,
                    icon: "tabler:arrow-narrow-right",
                    class: "wf-fs-arrow",
                    "aria-hidden": "true"
                  })) : K("", !0),
                  v("span", {
                    class: Ee(["wf-fs-node", `wf-fs--${le.k}`]),
                    title: le.l
                  }, [
                    z(f(re), {
                      icon: o(le.k),
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ], 10, zb)
                ], 64))), 128)),
                U.row.preview.n > 5 ? (w(), N("span", Fb, "+" + W(U.row.preview.n - 5), 1)) : K("", !0)
              ], 10, Vb)) : (w(), N("span", Hb, W(U.row.steps > 0 ? `${U.row.steps} steps` : "Empty draft"), 1))
            ]),
            v("span", Ub, [
              z(f(kt), {
                class: "wf-status-tag",
                severity: n(U.row.status.tone),
                title: U.row.status.hasDraft && U.row.status.published ? "Published, with unpublished draft edits" : U.row.status.published ? "Published" : "Not published yet"
              }, {
                default: se(() => [
                  U.row.status.hasDraft && U.row.status.published ? (w(), ue(f(re), {
                    key: 0,
                    icon: "tabler:pencil",
                    class: "wf-pill-ico",
                    "aria-hidden": "true"
                  })) : K("", !0),
                  ge(" " + W(U.row.status.label), 1)
                ]),
                _: 2
              }, 1032, ["severity", "title"])
            ]),
            v("span", qb, [
              z(f(kt), {
                class: "wf-last-run-tag",
                severity: r(U.row),
                title: U.row.lastRun.title
              }, {
                default: se(() => [
                  U.row.lastRun.present && U.row.lastRun.tone === "pending" ? (w(), ue(f(It), {
                    key: 0,
                    class: "wf-status-spinner",
                    "stroke-width": "4",
                    "aria-label": "Run in progress"
                  })) : (w(), ue(f(re), {
                    key: 1,
                    icon: U.row.lastRun.icon,
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])),
                  v("span", null, W(U.row.lastRun.label), 1)
                ]),
                _: 2
              }, 1032, ["severity", "title"]),
              U.row.lastRun.cause ? (w(), N("span", {
                key: 0,
                class: "wf-last-run-cause",
                title: U.row.lastRun.cause
              }, W(U.row.lastRun.cause), 9, Wb)) : U.row.lastRun.duration || U.row.runs > 0 ? (w(), N("span", jb, W([U.row.lastRun.duration, U.row.runs > 0 ? `${U.row.runs} run${U.row.runs === 1 ? "" : "s"}` : ""].filter(Boolean).join(" · ")), 1)) : K("", !0)
            ]),
            v("span", Gb, W(U.row.updated), 1),
            v("span", {
              class: "wf-row-actions",
              role: "cell",
              onClick: G[3] || (G[3] = Ae(() => {
              }, ["stop"]))
            }, [
              z(f(be), {
                class: Ee(["wf-row-menu-btn", S.value === U.row.id && "is-open"]),
                disabled: !!U.row.deleting_at,
                text: "",
                rounded: "",
                severity: "secondary",
                "aria-label": `Actions for ${U.row.title}`,
                "aria-expanded": S.value === U.row.id,
                onClick: Ae((le) => V(U.row.id, le), ["stop"])
              }, {
                default: se(() => [
                  z(f(re), {
                    icon: "tabler:dots-vertical",
                    "aria-hidden": "true"
                  })
                ]),
                _: 1
              }, 8, ["disabled", "class", "aria-label", "aria-expanded", "onClick"])
            ])
          ], 42, _b))
        ], 64))), 128))
      ], 2),
      z(Kn, {
        open: p.value,
        "onUpdate:open": G[7] || (G[7] = (U) => p.value = U),
        anchor: l.value,
        align: "left",
        width: 310
      }, {
        default: se(() => [
          h.value ? (w(), N("div", {
            key: 0,
            class: "wf-popover",
            role: "dialog",
            "aria-label": `Labels for ${h.value.title}`,
            onClick: G[6] || (G[6] = Ae(() => {
            }, ["stop"]))
          }, [
            v("div", Xb, [
              v("span", {
                class: "wf-pop-title",
                title: h.value.title
              }, W(h.value.title), 9, Kb),
              v("button", {
                type: "button",
                class: "wf-pop-close",
                "aria-label": "Close labels",
                onClick: D
              }, "×")
            ]),
            v("div", Zb, "Assigned (" + W(h.value.labels.length) + ")", 1),
            v("div", Jb, [
              (w(!0), N(de, null, Te(h.value.labels, (U) => (w(), N("span", {
                key: U,
                class: "wf-pop-chip is-selected"
              }, [
                v("span", null, W(U), 1),
                v("button", {
                  type: "button",
                  class: "wf-pop-chip-rm",
                  "aria-label": `Remove label ${U} from ${h.value.title}`,
                  disabled: u.value === h.value.id,
                  onClick: (le) => L(h.value, U)
                }, "×", 8, Qb)
              ]))), 128)),
              h.value.labels.length ? K("", !0) : (w(), N("span", e1, "No labels assigned"))
            ]),
            G[26] || (G[26] = v("div", { class: "wf-pop-sec" }, "Add label", -1)),
            z(f(at), {
              ref_key: "labelInputRef",
              ref: d,
              modelValue: c.value,
              "onUpdate:modelValue": G[4] || (G[4] = (U) => c.value = U),
              class: "wf-pop-input",
              type: "text",
              placeholder: "Type label and press Enter…",
              "aria-label": `Add a label to ${h.value.title}`,
              onKeydown: [
                G[5] || (G[5] = Je(Ae((U) => C(h.value), ["stop", "prevent"]), ["enter"])),
                Je(Ae(D, ["stop"]), ["escape"])
              ]
            }, null, 8, ["modelValue", "aria-label", "onKeydown"]),
            _.value.length ? (w(), N("div", t1, [
              (w(!0), N(de, null, Te(_.value, (U) => (w(), N("button", {
                key: U,
                type: "button",
                class: "wf-pop-chip",
                disabled: u.value === h.value.id,
                onClick: (le) => C(h.value, U)
              }, "+ " + W(U), 9, n1))), 128))
            ])) : K("", !0)
          ], 8, Yb)) : K("", !0)
        ]),
        _: 1
      }, 8, ["open", "anchor"]),
      z(Kn, {
        open: m.value,
        "onUpdate:open": G[10] || (G[10] = (U) => m.value = U),
        anchor: b.value,
        align: "left",
        width: 380
      }, {
        default: se(() => [
          $.value ? (w(), N("div", {
            key: 0,
            class: "wf-dag-popover",
            role: "dialog",
            "aria-label": `Graph preview for ${$.value.title}`,
            onClick: G[9] || (G[9] = Ae(() => {
            }, ["stop"]))
          }, [
            v("div", r1, [
              v("div", i1, [
                v("div", s1, W($.value.title), 1),
                v("div", a1, W($.value.preview ? `${$.value.preview.n} steps · ${$.value.preview.e} connections` : $.value.subline), 1)
              ]),
              v("button", {
                type: "button",
                class: "wf-pop-close",
                "aria-label": "Close preview",
                onClick: H
              }, "×")
            ]),
            v("div", l1, [
              z(Kf, {
                preview: $.value.preview,
                width: 380,
                height: 164,
                "top-pad": 18,
                "run-tone": $.value.lastRun.present ? $.value.lastRun.tone : ""
              }, null, 8, ["preview", "run-tone"])
            ]),
            v("div", u1, [
              v("span", c1, W($.value.lastRun.title), 1),
              z(f(be), {
                size: "small",
                severity: "secondary",
                outlined: "",
                onClick: G[8] || (G[8] = (U) => {
                  H(), s("open", $.value.id);
                })
              }, {
                default: se(() => [
                  G[27] || (G[27] = v("span", null, "Open in Builder", -1)),
                  z(f(re), {
                    icon: "tabler:arrow-right",
                    "aria-hidden": "true"
                  })
                ]),
                _: 1
              })
            ])
          ], 8, o1)) : K("", !0)
        ]),
        _: 1
      }, 8, ["open", "anchor"]),
      z(Kn, {
        open: x.value,
        "onUpdate:open": G[18] || (G[18] = (U) => x.value = U),
        anchor: g.value,
        align: "right",
        width: 216
      }, {
        default: se(() => [
          k.value ? (w(), N("div", {
            key: 0,
            class: "wf-row-menu",
            role: "menu",
            "aria-label": "Workflow actions",
            onClick: G[17] || (G[17] = Ae(() => {
            }, ["stop"]))
          }, [
            e.folders.length ? (w(), N(de, { key: 0 }, [
              G[30] || (G[30] = v("div", { class: "wf-row-menu-sec" }, "Move to folder", -1)),
              (w(!0), N(de, null, Te(e.folders, (U) => (w(), N("button", {
                key: U.id,
                type: "button",
                class: "wf-row-menu-item",
                role: "menuitem",
                onClick: (le) => {
                  s("move-to-folder", k.value.id, U.id), q();
                }
              }, [
                v("span", {
                  class: Ee(["wf-folder-dot", `wf-dot--${U.color}`]),
                  "aria-hidden": "true"
                }, null, 2),
                v("span", f1, W(U.name), 1),
                k.value.groupId === U.id ? (w(), ue(f(re), {
                  key: 0,
                  icon: "tabler:check",
                  class: "wf-menu-check",
                  "aria-hidden": "true"
                })) : K("", !0)
              ], 8, d1))), 128)),
              v("button", {
                type: "button",
                class: "wf-row-menu-item",
                role: "menuitem",
                onClick: G[11] || (G[11] = (U) => {
                  s("move-to-folder", k.value.id, null), q();
                })
              }, [
                G[28] || (G[28] = v("span", {
                  class: "wf-folder-dot wf-dot--slate",
                  "aria-hidden": "true"
                }, null, -1)),
                G[29] || (G[29] = v("span", { class: "wf-menu-grow" }, "Uncategorized", -1)),
                k.value.groupId ? K("", !0) : (w(), ue(f(re), {
                  key: 0,
                  icon: "tabler:check",
                  class: "wf-menu-check",
                  "aria-hidden": "true"
                }))
              ]),
              G[31] || (G[31] = v("div", {
                class: "wf-row-menu-sep",
                role: "separator"
              }, null, -1))
            ], 64)) : K("", !0),
            k.value.preview && k.value.preview.nodes.length ? (w(), N("button", {
              key: 1,
              type: "button",
              class: "wf-row-menu-item",
              role: "menuitem",
              onClick: G[12] || (G[12] = (U) => T(k.value.id, { currentTarget: g.value, stopPropagation() {
              } }))
            }, [
              z(f(re), {
                icon: "tabler:hierarchy-2",
                "aria-hidden": "true"
              }),
              G[32] || (G[32] = v("span", null, "Preview graph", -1))
            ])) : K("", !0),
            v("button", {
              type: "button",
              class: "wf-row-menu-item",
              role: "menuitem",
              onClick: G[13] || (G[13] = (U) => R(k.value.id, { currentTarget: g.value, stopPropagation() {
              } }))
            }, [
              z(f(re), {
                icon: "tabler:tag",
                "aria-hidden": "true"
              }),
              v("span", null, "Manage labels (" + W(k.value.labels.length) + ")", 1)
            ]),
            v("button", {
              type: "button",
              class: "wf-row-menu-item",
              role: "menuitem",
              onClick: G[14] || (G[14] = (U) => {
                s("share", k.value, g.value), q();
              })
            }, [
              z(f(re), {
                icon: "tabler:share",
                "aria-hidden": "true"
              }),
              G[33] || (G[33] = v("span", null, "Share", -1))
            ]),
            G[35] || (G[35] = v("div", {
              class: "wf-row-menu-sep",
              role: "separator"
            }, null, -1)),
            v("button", {
              type: "button",
              class: "wf-row-menu-item",
              role: "menuitem",
              disabled: !k.value.status.published || E.value === k.value.id,
              title: k.value.status.published ? "Download this Workflow as JSON" : "Publish this Workflow before exporting",
              onClick: G[15] || (G[15] = (U) => J(k.value))
            }, [
              z(f(re), {
                icon: "tabler:download",
                "aria-hidden": "true"
              }),
              v("span", null, W(E.value === k.value.id ? "Exporting…" : "Export"), 1)
            ], 8, p1),
            G[36] || (G[36] = v("div", {
              class: "wf-row-menu-sep",
              role: "separator"
            }, null, -1)),
            v("button", {
              type: "button",
              class: "wf-row-menu-item wf-row-menu-item--danger",
              role: "menuitem",
              "aria-label": "Delete",
              onClick: G[16] || (G[16] = (U) => {
                s("ask-delete", k.value, g.value), q();
              })
            }, [
              z(f(re), {
                icon: "tabler:trash",
                "aria-hidden": "true"
              }),
              G[34] || (G[34] = v("span", null, "Delete", -1))
            ])
          ])) : K("", !0)
        ]),
        _: 1
      }, 8, ["open", "anchor"])
    ], 64));
  }
}), v1 = { class: "wf-cards-root" }, g1 = ["onClick", "onKeydown", "onDragover", "onDragleave", "onDrop"], m1 = ["title"], y1 = { class: "wf-group-count" }, w1 = { class: "wf-group-summary" }, b1 = ["aria-label", "onClick"], k1 = ["aria-label", "onClick"], _1 = {
  key: 1,
  class: "wf-cards-grid"
}, $1 = ["draggable", "onDragstart", "onClick"], E1 = { class: "wf-card-canvas" }, x1 = { class: "wf-card-canvas-badges" }, C1 = {
  key: 0,
  class: "wf-canvas-badge"
}, S1 = {
  key: 1,
  class: "wf-canvas-badge"
}, N1 = { class: "wf-canvas-badge" }, I1 = { class: "wf-card-body" }, T1 = { class: "wf-card-title-row" }, M1 = ["title"], O1 = ["title"], A1 = {
  key: 2,
  class: "wf-card-desc"
}, R1 = ["title"], D1 = ["title", "disabled", "onClick"], P1 = ["disabled", "onClick"], L1 = { key: 0 }, B1 = ["title"], V1 = {
  key: 0,
  class: "wf-card-runs-cnt"
}, z1 = ["aria-label"], F1 = { class: "wf-pop-head" }, H1 = { class: "wf-pop-title" }, U1 = { class: "wf-pop-sec" }, q1 = { class: "wf-pop-chips" }, W1 = ["onClick"], j1 = {
  key: 0,
  class: "wf-pop-empty"
}, G1 = {
  key: 0,
  class: "wf-pop-chips wf-pop-chips--scroll"
}, Y1 = ["onClick"], X1 = ["onClick"], K1 = { class: "wf-menu-grow" }, Z1 = ["disabled"], J1 = /* @__PURE__ */ Ce({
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
    function n(C) {
      return C === "published" ? "success" : "warn";
    }
    const r = e, o = t, i = X(null), s = X(null), a = X(""), l = X(""), c = X(null), u = j({
      get: () => i.value !== null,
      set: (C) => {
        C || (i.value = null, s.value = null);
      }
    }), d = X(null), p = X(null), h = X(""), y = j({
      get: () => d.value !== null,
      set: (C) => {
        C || (d.value = null, p.value = null);
      }
    }), b = X(null), m = X(null);
    function $(C) {
      if (!C) return null;
      for (const L of r.sections) {
        const V = L.rows.find((q) => q.id === C);
        if (V) return V;
      }
      return null;
    }
    const S = j(() => $(i.value)), E = j(() => $(d.value)), g = j(() => {
      const C = S.value;
      if (!C) return [];
      const L = new Set(C.labels.map((q) => q.toLowerCase())), V = a.value.trim().toLowerCase();
      return r.allLabels.filter((q) => !L.has(q.toLowerCase()) && (!V || q.toLowerCase().includes(V))).slice(0, 14);
    });
    function x(C) {
      if (!C.rows.length) return "Empty — drop workflows here";
      const L = C.rows.filter((q) => q.status.published).length, V = C.rows.length - L;
      return [L > 0 ? `${L} published` : "", V > 0 ? `${V} draft` : ""].filter(Boolean).join(" · ");
    }
    function k(C, L) {
      if (L.stopPropagation(), d.value = null, i.value === C) {
        i.value = null;
        return;
      }
      i.value = C, s.value = L.currentTarget instanceof HTMLElement ? L.currentTarget : null, a.value = "", qe(() => {
        const V = c.value?.$el;
        V instanceof HTMLInputElement && V.focus();
      });
    }
    async function B(C, L) {
      l.value = C, o("label-error", "");
      try {
        const V = await Ol(C, L);
        o("labels-saved", C, V);
      } catch (V) {
        o("label-error", We(V, "Couldn’t update labels."));
      } finally {
        l.value = "";
      }
    }
    async function O(C, L) {
      const V = L ?? a.value, q = Ln(C.labels), J = Wf(q, V);
      L || (a.value = ""), J !== q && await B(C.id, J);
    }
    async function A(C, L) {
      await B(C.id, jf(Ln(C.labels), L));
    }
    function R(C, L) {
      if (L.stopPropagation(), i.value = null, d.value === C) {
        d.value = null;
        return;
      }
      d.value = C, p.value = L.currentTarget instanceof HTMLElement ? L.currentTarget : null;
    }
    async function D(C) {
      d.value = null, h.value = C.id, o("export-error", "");
      try {
        const L = await Al(C.id);
        Ui(Dl(C.title), L);
      } catch (L) {
        o("export-error", We(L, "Couldn’t export this Workflow."));
      } finally {
        h.value = "";
      }
    }
    function T(C, L) {
      r.draggable && (b.value = C, L.dataTransfer?.setData("text/plain", C));
    }
    function H() {
      b.value = null, m.value = null;
    }
    function _(C, L) {
      !r.draggable || !b.value || (L.preventDefault(), m.value = C);
    }
    function I(C, L) {
      if (!r.draggable || C === void 0) return;
      L.preventDefault();
      const V = b.value || L.dataTransfer?.getData("text/plain") || "";
      b.value = null, m.value = null, V && o("move-to-folder", V, C);
    }
    return (C, L) => (w(), N(de, null, [
      v("div", v1, [
        (w(!0), N(de, null, Te(e.sections, (V) => (w(), N("section", {
          key: V.key,
          class: "wf-cards-section"
        }, [
          e.showHeaders ? (w(), N("div", {
            key: 0,
            class: Ee(["wf-cards-group-head", {
              "is-collapsed": e.collapsedKeys.has(V.key),
              "is-drag-over": m.value === V.key
            }]),
            role: "button",
            tabindex: "0",
            onClick: (q) => o("toggle-group", V.key),
            onKeydown: [
              Je(Ae((q) => o("toggle-group", V.key), ["prevent"]), ["enter"]),
              Je(Ae((q) => o("toggle-group", V.key), ["prevent"]), ["space"])
            ],
            onDragover: (q) => _(V.key, q),
            onDragleave: (q) => m.value === V.key && (m.value = null),
            onDrop: (q) => I(V.folderId, q)
          }, [
            z(f(re), {
              icon: "tabler:chevron-down",
              class: "wf-group-chev",
              "aria-hidden": "true"
            }),
            v("span", {
              class: Ee(["wf-folder-dot", `wf-dot--${V.color}`]),
              "aria-hidden": "true"
            }, null, 2),
            v("span", {
              class: "wf-group-title",
              title: V.header
            }, W(V.header), 9, m1),
            v("span", y1, W(V.rows.length), 1),
            v("span", w1, W(x(V)), 1),
            V.editable && V.folderId ? (w(), N("span", {
              key: 0,
              class: "wf-group-actions",
              onClick: L[0] || (L[0] = Ae(() => {
              }, ["stop"]))
            }, [
              v("button", {
                type: "button",
                class: "wf-group-act-btn",
                "aria-label": `Rename ${V.header}`,
                onClick: (q) => o("rename-folder", V.folderId)
              }, [
                z(f(re), {
                  icon: "tabler:pencil",
                  "aria-hidden": "true"
                }),
                L[15] || (L[15] = v("span", null, "Rename", -1))
              ], 8, b1),
              v("button", {
                type: "button",
                class: "wf-group-act-btn wf-group-act-btn--danger",
                "aria-label": `Delete ${V.header}`,
                onClick: (q) => o("delete-folder", V.folderId)
              }, [
                z(f(re), {
                  icon: "tabler:trash",
                  "aria-hidden": "true"
                })
              ], 8, k1)
            ])) : K("", !0)
          ], 42, g1)) : K("", !0),
          e.collapsedKeys.has(V.key) ? K("", !0) : (w(), N("div", _1, [
            (w(!0), N(de, null, Te(V.rows, (q) => (w(), N("article", {
              key: q.id,
              class: Ee(["wf-card", {
                "kx-row-deleting": !!q.deleting_at,
                "is-dragging": b.value === q.id
              }]),
              draggable: e.draggable && !q.deleting_at,
              onDragstart: (J) => T(q.id, J),
              onDragend: H,
              onClick: (J) => !q.deleting_at && o("open", q.id)
            }, [
              v("div", E1, [
                v("div", x1, [
                  q.groupName && !e.showHeaders ? (w(), N("span", C1, [
                    v("span", {
                      class: Ee(["wf-folder-dot", `wf-dot--${q.groupColor}`]),
                      "aria-hidden": "true"
                    }, null, 2),
                    v("span", null, W(q.groupName), 1)
                  ])) : (w(), N("span", S1, W(q.updated), 1)),
                  v("span", N1, W(q.steps) + " step" + W(q.steps === 1 ? "" : "s"), 1)
                ]),
                z(Kf, {
                  preview: q.preview,
                  width: 420,
                  height: 132,
                  "top-pad": 32,
                  lazy: "",
                  "run-tone": q.lastRun.present ? q.lastRun.tone : ""
                }, null, 8, ["preview", "run-tone"])
              ]),
              v("div", I1, [
                v("div", T1, [
                  v("span", {
                    class: "wf-card-title",
                    title: q.title
                  }, W(q.title), 9, M1),
                  z(f(kt), {
                    class: "wf-status-tag",
                    severity: n(q.status.tone)
                  }, {
                    default: se(() => [
                      q.status.hasDraft && q.status.published ? (w(), ue(f(re), {
                        key: 0,
                        icon: "tabler:pencil",
                        class: "wf-pill-ico",
                        "aria-hidden": "true"
                      })) : K("", !0),
                      ge(" " + W(q.status.label), 1)
                    ]),
                    _: 2
                  }, 1032, ["severity"])
                ]),
                q.deleting_at ? (w(), ue(Xf, {
                  key: 0,
                  state: q,
                  inline: ""
                }, null, 8, ["state"])) : q.description ? (w(), N("p", {
                  key: 1,
                  class: "wf-card-desc",
                  title: q.description
                }, W(q.description), 9, O1)) : q.subline ? (w(), N("p", A1, W(q.subline), 1)) : K("", !0),
                v("div", {
                  class: "wf-labels-cell wf-card-tags",
                  onClick: L[1] || (L[1] = Ae(() => {
                  }, ["stop"]))
                }, [
                  (w(!0), N(de, null, Te(q.labels, (J, ie) => (w(), N("span", {
                    key: J,
                    class: Ee(["wf-label-chip", ie >= 2 && "wf-label-chip--overflow"])
                  }, [
                    v("span", {
                      class: "wf-label-chip-text",
                      title: J
                    }, W(J), 9, R1)
                  ], 2))), 128)),
                  q.labels.length > 2 ? (w(), N("button", {
                    key: 0,
                    type: "button",
                    class: "wf-label-more",
                    title: q.labels.slice(2).join(", "),
                    disabled: !!q.deleting_at || l.value === q.id,
                    onClick: Ae((J) => k(q.id, J), ["stop"])
                  }, "+" + W(q.labels.length - 2), 9, D1)) : (w(), N("button", {
                    key: 1,
                    type: "button",
                    class: Ee(["wf-label-add-inline", { "wf-label-add-inline--empty": !q.labels.length }]),
                    disabled: !!q.deleting_at || l.value === q.id,
                    onClick: Ae((J) => k(q.id, J), ["stop"])
                  }, [
                    z(f(re), {
                      icon: "tabler:plus",
                      "aria-hidden": "true"
                    }),
                    q.labels.length ? K("", !0) : (w(), N("span", L1, "Label"))
                  ], 10, P1))
                ])
              ]),
              v("div", {
                class: "wf-card-foot",
                onClick: L[2] || (L[2] = Ae(() => {
                }, ["stop"]))
              }, [
                v("span", {
                  class: Ee(["wf-card-run", `wf-card-run--${q.lastRun.present ? q.lastRun.tone : "none"}`]),
                  title: q.lastRun.title
                }, [
                  z(f(re), {
                    icon: q.lastRun.icon,
                    "aria-hidden": "true"
                  }, null, 8, ["icon"]),
                  v("span", null, W(q.lastRun.label), 1),
                  q.runs > 0 ? (w(), N("span", V1, "· " + W(q.runs) + " run" + W(q.runs === 1 ? "" : "s"), 1)) : K("", !0)
                ], 10, B1),
                z(f(be), {
                  class: "wf-row-menu-btn",
                  disabled: !!q.deleting_at,
                  text: "",
                  rounded: "",
                  severity: "secondary",
                  "aria-label": `Actions for ${q.title}`,
                  onClick: Ae((J) => R(q.id, J), ["stop"])
                }, {
                  default: se(() => [
                    z(f(re), {
                      icon: "tabler:dots-vertical",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }, 8, ["disabled", "aria-label", "onClick"])
              ])
            ], 42, $1))), 128))
          ]))
        ]))), 128))
      ]),
      z(Kn, {
        open: u.value,
        "onUpdate:open": L[8] || (L[8] = (V) => u.value = V),
        anchor: s.value,
        align: "left",
        width: 310
      }, {
        default: se(() => [
          S.value ? (w(), N("div", {
            key: 0,
            class: "wf-popover",
            role: "dialog",
            "aria-label": `Labels for ${S.value.title}`,
            onClick: L[7] || (L[7] = Ae(() => {
            }, ["stop"]))
          }, [
            v("div", F1, [
              v("span", H1, W(S.value.title), 1),
              v("button", {
                type: "button",
                class: "wf-pop-close",
                "aria-label": "Close labels",
                onClick: L[3] || (L[3] = (V) => u.value = !1)
              }, "×")
            ]),
            v("div", U1, "Assigned (" + W(S.value.labels.length) + ")", 1),
            v("div", q1, [
              (w(!0), N(de, null, Te(S.value.labels, (V) => (w(), N("span", {
                key: V,
                class: "wf-pop-chip is-selected"
              }, [
                v("span", null, W(V), 1),
                v("button", {
                  type: "button",
                  class: "wf-pop-chip-rm",
                  onClick: (q) => A(S.value, V)
                }, "×", 8, W1)
              ]))), 128)),
              S.value.labels.length ? K("", !0) : (w(), N("span", j1, "No labels assigned"))
            ]),
            L[16] || (L[16] = v("div", { class: "wf-pop-sec" }, "Add label", -1)),
            z(f(at), {
              ref_key: "labelInputRef",
              ref: c,
              modelValue: a.value,
              "onUpdate:modelValue": L[4] || (L[4] = (V) => a.value = V),
              class: "wf-pop-input",
              type: "text",
              placeholder: "Type label and press Enter…",
              onKeydown: [
                L[5] || (L[5] = Je(Ae((V) => O(S.value), ["stop", "prevent"]), ["enter"])),
                L[6] || (L[6] = Je(Ae((V) => u.value = !1, ["stop"]), ["escape"]))
              ]
            }, null, 8, ["modelValue"]),
            g.value.length ? (w(), N("div", G1, [
              (w(!0), N(de, null, Te(g.value, (V) => (w(), N("button", {
                key: V,
                type: "button",
                class: "wf-pop-chip",
                onClick: (q) => O(S.value, V)
              }, "+ " + W(V), 9, Y1))), 128))
            ])) : K("", !0)
          ], 8, z1)) : K("", !0)
        ]),
        _: 1
      }, 8, ["open", "anchor"]),
      z(Kn, {
        open: y.value,
        "onUpdate:open": L[14] || (L[14] = (V) => y.value = V),
        anchor: p.value,
        align: "right",
        width: 216
      }, {
        default: se(() => [
          E.value ? (w(), N("div", {
            key: 0,
            class: "wf-row-menu",
            role: "menu",
            "aria-label": "Workflow actions",
            onClick: L[13] || (L[13] = Ae(() => {
            }, ["stop"]))
          }, [
            e.folders.length ? (w(), N(de, { key: 0 }, [
              L[19] || (L[19] = v("div", { class: "wf-row-menu-sec" }, "Move to folder", -1)),
              (w(!0), N(de, null, Te(e.folders, (V) => (w(), N("button", {
                key: V.id,
                type: "button",
                class: "wf-row-menu-item",
                role: "menuitem",
                onClick: (q) => {
                  o("move-to-folder", E.value.id, V.id), y.value = !1;
                }
              }, [
                v("span", {
                  class: Ee(["wf-folder-dot", `wf-dot--${V.color}`]),
                  "aria-hidden": "true"
                }, null, 2),
                v("span", K1, W(V.name), 1),
                E.value.groupId === V.id ? (w(), ue(f(re), {
                  key: 0,
                  icon: "tabler:check",
                  class: "wf-menu-check",
                  "aria-hidden": "true"
                })) : K("", !0)
              ], 8, X1))), 128)),
              v("button", {
                type: "button",
                class: "wf-row-menu-item",
                role: "menuitem",
                onClick: L[9] || (L[9] = (V) => {
                  o("move-to-folder", E.value.id, null), y.value = !1;
                })
              }, [
                L[17] || (L[17] = v("span", {
                  class: "wf-folder-dot wf-dot--slate",
                  "aria-hidden": "true"
                }, null, -1)),
                L[18] || (L[18] = v("span", { class: "wf-menu-grow" }, "Uncategorized", -1)),
                E.value.groupId ? K("", !0) : (w(), ue(f(re), {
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
            ], 64)) : K("", !0),
            v("button", {
              type: "button",
              class: "wf-row-menu-item",
              role: "menuitem",
              onClick: L[10] || (L[10] = (V) => {
                o("share", E.value, p.value), y.value = !1;
              })
            }, [
              z(f(re), {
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
              disabled: !E.value.status.published || h.value === E.value.id,
              onClick: L[11] || (L[11] = (V) => D(E.value))
            }, [
              z(f(re), {
                icon: "tabler:download",
                "aria-hidden": "true"
              }),
              v("span", null, W(h.value === E.value.id ? "Exporting…" : "Export"), 1)
            ], 8, Z1),
            L[24] || (L[24] = v("div", {
              class: "wf-row-menu-sep",
              role: "separator"
            }, null, -1)),
            v("button", {
              type: "button",
              class: "wf-row-menu-item wf-row-menu-item--danger",
              role: "menuitem",
              onClick: L[12] || (L[12] = (V) => {
                o("ask-delete", E.value, p.value), y.value = !1;
              })
            }, [
              z(f(re), {
                icon: "tabler:trash",
                "aria-hidden": "true"
              }),
              L[22] || (L[22] = v("span", null, "Delete", -1))
            ])
          ])) : K("", !0)
        ]),
        _: 1
      }, 8, ["open", "anchor"])
    ], 64));
  }
}), Q1 = { class: "kx-modal-head-icon" }, e0 = { class: "kx-modal-body" }, t0 = { class: "kx-field" }, n0 = { class: "kx-field" }, o0 = /* @__PURE__ */ Ce({
  __name: "ImportModal",
  props: {
    open: { type: Boolean }
  },
  emits: ["close", "open"],
  setup(e, { emit: t }) {
    const n = e, r = t, o = X(""), i = X(!1), s = X(""), a = X(null), l = { severity: "secondary", outlined: !0 }, c = {
      header: { class: "kx-modal-head" },
      content: { style: "padding: 0" },
      footer: { class: "kx-modal-foot" }
    };
    Ie(() => n.open, (h) => {
      h && (o.value = "", s.value = "", a.value?.clear());
    });
    function u(h) {
      h || r("close");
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
      if (i.value) return;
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
      i.value = !0, s.value = "";
      try {
        const { flowId: b } = await vw(y);
        r("open", b);
      } catch (b) {
        s.value = We(b, "Couldn’t import this Workflow.");
      } finally {
        i.value = !1;
      }
    }
    return (h, y) => (w(), ue(f(en), {
      visible: e.open,
      modal: !0,
      "dismissable-mask": !0,
      class: "kx-modal",
      pt: c,
      "aria-label": "Import Workflow",
      "onUpdate:visible": u
    }, {
      header: se(() => [
        v("span", Q1, [
          z(f(re), {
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
      footer: se(() => [
        z(f(be), {
          severity: "secondary",
          text: "",
          onClick: y[1] || (y[1] = (b) => r("close"))
        }, {
          default: se(() => [...y[4] || (y[4] = [
            ge("Cancel", -1)
          ])]),
          _: 1
        }),
        z(f(be), {
          disabled: i.value,
          loading: i.value,
          onClick: p
        }, {
          default: se(() => [
            i.value ? K("", !0) : (w(), ue(f(re), {
              key: 0,
              icon: "tabler:file-import",
              "aria-hidden": "true"
            })),
            y[5] || (y[5] = v("span", null, "Import", -1))
          ]),
          _: 1
        }, 8, ["disabled", "loading"])
      ]),
      default: se(() => [
        v("div", e0, [
          v("div", t0, [
            z(f(Ky), {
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
              chooseicon: se(() => [
                z(f(re), {
                  icon: "tabler:upload",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 512)
          ]),
          v("div", n0, [
            y[3] || (y[3] = v("label", { class: "kx-field-lbl" }, "Exported Workflow JSON", -1)),
            z(f(Tl), {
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
            default: se(() => [
              ge(W(s.value), 1)
            ]),
            _: 1
          })) : K("", !0)
        ])
      ]),
      _: 1
    }, 8, ["visible"]));
  }
}), _s = "kickside-share";
function r0(e, t = "Workflow") {
  return {
    resource_id: e,
    access_url: `/api/v1/component-access/grants/${encodeURIComponent(e)}`,
    share_url: `/api/v1/component-access/share/${encodeURIComponent(e)}`,
    title: t.trim() || "Workflow"
  };
}
async function Zf(e, t, n, r) {
  if (e.innerHTML = "", !customElements.get(_s))
    try {
      await zi(_s, { timeoutMs: 8e3 });
    } catch {
    }
  const o = document.createElement(_s);
  o.setAttribute("config", JSON.stringify(r0(t, n))), o.style.display = "block";
  let i = null, s = !1, a = !1;
  const l = () => {
    a || (a = !0, i?.disconnect(), r());
  }, c = () => {
    !!o.shadowRoot?.querySelector('[role="dialog"]') ? s = !0 : s && l();
  };
  return o.addEventListener("close", l), e.appendChild(o), queueMicrotask(() => {
    o.shadowRoot && (i = new MutationObserver(c), i.observe(o.shadowRoot, { childList: !0, subtree: !0 }), c());
  }), o;
}
const i0 = {
  key: 0,
  class: "wf-active-filters",
  role: "region",
  "aria-label": "Active filters"
}, s0 = {
  key: 0,
  class: "wf-af-pill"
}, a0 = ["aria-label", "onClick"], l0 = { class: "kx-modal-head-icon" }, u0 = {
  class: "kx-modal-head-text",
  style: { flex: "1" }
}, c0 = { class: "kx-modal-head-title" }, d0 = { class: "kx-modal-body" }, f0 = { class: "kx-field" }, p0 = { class: "kx-field" }, h0 = {
  class: "wf-color-picker",
  role: "radiogroup",
  "aria-label": "Folder color"
}, v0 = ["aria-label", "aria-checked", "onClick"], g0 = { class: "kx-modal-head-icon" }, m0 = { class: "kx-modal-body" }, y0 = { class: "kx-field" }, w0 = { class: "kx-field" }, b0 = {
  key: 0,
  class: "wf-create-place"
}, k0 = { class: "kx-modal-head-icon wf-del-icon" }, _0 = { class: "kx-modal-body" }, $0 = { class: "wf-del-note" }, E0 = {
  key: 1,
  role: "status",
  "aria-label": "Loading Workflows"
}, x0 = {
  class: "wf-list-skeleton",
  "aria-hidden": "true"
}, C0 = {
  key: 2,
  class: "kx-empty",
  role: "alert"
}, S0 = { class: "kx-empty-sub" }, N0 = {
  key: 3,
  class: "kx-empty"
}, I0 = { class: "kx-empty-ico" }, T0 = {
  key: 4,
  class: "kx-empty"
}, M0 = { class: "kx-empty-ico" }, O0 = { class: "kx-empty-sub" }, Uu = "kickside.workflows.collapsedGroups", A0 = /* @__PURE__ */ Ce({
  __name: "WorkflowList",
  emits: ["open"],
  setup(e, { emit: t }) {
    const n = t, r = wf(), o = j(() => {
      const pe = r.value || {};
      return (typeof pe.parentId == "string" ? pe.parentId : "").trim();
    });
    function i() {
      try {
        const pe = localStorage.getItem(Uu);
        if (!pe) return /* @__PURE__ */ new Set();
        const ne = JSON.parse(pe);
        return Array.isArray(ne) ? new Set(ne.map(String)) : /* @__PURE__ */ new Set();
      } catch {
        return /* @__PURE__ */ new Set();
      }
    }
    function s(pe) {
      try {
        localStorage.setItem(Uu, JSON.stringify([...pe]));
      } catch {
      }
    }
    const a = X([]), l = X([]), c = X(!0), u = X(""), d = X(!1), p = j(() => c.value && a.value.length === 0), h = X(""), y = X(""), b = X(""), m = X([]), $ = X(null), S = X("folder"), E = X("list"), g = X(i()), x = X(""), k = X(""), B = X(!1), O = X(!1), A = X(!1), R = X(!1), D = X(null), T = X(""), H = X("coral"), _ = X(!1), I = ["coral", "blue", "emerald", "amber", "violet", "slate"], C = X(null), L = X(null), V = X(null), q = X(null), J = X(null);
    let ie = 0;
    function fe(pe = null) {
      ie += 1;
      const ne = V.value?.getRootNode();
      q.value = ne?.activeElement instanceof HTMLElement ? ne.activeElement : null, J.value = pe;
    }
    async function Z() {
      const pe = ie, ne = q.value, he = J.value;
      await qe();
      const tt = V.value?.getRootNode();
      await qf({
        root: tt ?? null,
        target: ne,
        fallback: he,
        isCurrent: () => pe === ie
      }) && (ie += 1, q.value = null, J.value = null);
    }
    const ee = new Tw({
      createWorkflow: (pe, ne) => Ey(pe, ne),
      applyScaffold: (pe) => If(pe, Dw()).then(() => {
      }),
      setLabels: (pe, ne) => Ol(pe, ne).then(() => {
      }),
      deleteWorkflow: (pe) => Iu(pe)
    }), te = j(() => Ew(a.value)), Y = j(() => Nw(te.value)), G = j(() => {
      const pe = /* @__PURE__ */ new Map();
      for (const ne of te.value)
        for (const he of ne.labels) {
          const tt = he.toLowerCase(), ct = pe.get(tt);
          ct ? ct.count += 1 : pe.set(tt, { label: he, count: 1 });
        }
      return [...pe.values()].sort((ne, he) => he.count - ne.count || ne.label.localeCompare(he.label, void 0, { sensitivity: "base" }));
    }), U = j(() => {
      const pe = b.value.trim().toLowerCase();
      return te.value.filter((ne) => {
        if ($.value && ne.status.filterKey !== $.value) return !1;
        if (m.value.length > 0) {
          const he = new Set(ne.labels.map((tt) => tt.toLowerCase()));
          for (const tt of m.value)
            if (!he.has(tt.toLowerCase())) return !1;
        }
        return !(pe && !`${ne.title} ${ne.description} ${ne.groupName} ${ne.labels.join(" ")} ${ne.id}`.toLowerCase().includes(pe));
      });
    }), le = j(() => !!$.value || m.value.length > 0);
    function _e(pe) {
      if (!pe.length) return "Empty — drop workflows here";
      const ne = pe.filter((tt) => tt.status.published).length, he = pe.length - ne;
      return [ne > 0 ? `${ne} published` : "", he > 0 ? `${he} draft` : ""].filter(Boolean).join(" · ");
    }
    const Oe = j(() => {
      if (S.value === "flat")
        return [{
          key: "__flat__",
          folderId: void 0,
          header: "",
          color: "slate",
          empty: !1,
          editable: !1,
          rows: U.value
        }];
      if (S.value === "folder") {
        const pe = !b.value.trim() && !le.value;
        return xw(U.value, l.value, pe);
      }
      return S.value === "status" ? Cw(U.value) : Iw(U.value).map((pe) => ({
        key: `label:${pe.key}`,
        folderId: void 0,
        header: pe.header,
        color: pe.key === La ? "slate" : "coral",
        empty: pe.key === La,
        editable: !1,
        rows: pe.rows
      }));
    }), we = j(() => !(S.value === "flat" || S.value === "folder" && l.value.length === 0)), ae = j(() => {
      if (!we.value)
        return U.value.map((ne) => ({ kind: "row", key: ne.id, row: ne }));
      const pe = [];
      for (const ne of Oe.value) {
        const he = g.value.has(ne.key);
        if (pe.push({
          kind: "header",
          key: ne.key,
          header: ne.header,
          empty: ne.empty,
          count: ne.rows.length,
          color: ne.color,
          folderId: ne.folderId,
          editable: ne.editable,
          summary: _e(ne.rows),
          collapsed: he
        }), !he)
          for (const tt of ne.rows)
            pe.push({ kind: "row", key: `${ne.key}:${tt.id}`, row: tt });
      }
      return pe;
    }), M = j(() => a.value.length);
    function P(pe) {
      const ne = new Set(g.value);
      ne.has(pe) ? ne.delete(pe) : ne.add(pe), g.value = ne, s(ne);
    }
    function F(pe, ne) {
      a.value = a.value.map((he) => he.id === pe ? { ...he, labels: ne } : he);
    }
    async function Q(pe, ne) {
      h.value = "";
      const he = ne ? l.value.find((ct) => ct.id === ne) ?? null : null, tt = a.value;
      a.value = a.value.map(
        (ct) => ct.id === pe ? {
          ...ct,
          group_id: ne,
          group_name: he?.name ?? void 0,
          group_color: he?.color ?? void 0
        } : ct
      );
      try {
        await wy(pe, ne);
      } catch (ct) {
        a.value = tt, h.value = We(ct, "Couldn’t move this Workflow.");
      }
    }
    function oe() {
      fe(), D.value = null, T.value = "", H.value = "coral", h.value = "", R.value = !0;
    }
    function ye(pe) {
      const ne = l.value.find((he) => he.id === pe);
      ne && (fe(), D.value = ne.id, T.value = ne.name, H.value = ne.color, h.value = "", R.value = !0);
    }
    function $e() {
      R.value = !1, Z();
    }
    async function Ne() {
      const pe = T.value.trim();
      if (!(!pe || _.value)) {
        _.value = !0, h.value = "";
        try {
          if (D.value) {
            const ne = await by(D.value, { name: pe, color: H.value });
            l.value = l.value.map((he) => he.id === ne.id ? { ...he, ...ne } : he), a.value = a.value.map(
              (he) => he.group_id === ne.id ? { ...he, group_name: ne.name, group_color: ne.color } : he
            );
          } else {
            const ne = await ky(pe, H.value);
            l.value = [...l.value, ne], S.value = "folder";
          }
          R.value = !1;
        } catch (ne) {
          h.value = We(ne, "Couldn’t save folder.");
        } finally {
          _.value = !1;
        }
      }
    }
    async function Se(pe) {
      h.value = "";
      try {
        await _y(pe), l.value = l.value.filter((ne) => ne.id !== pe), a.value = a.value.map(
          (ne) => ne.group_id === pe ? { ...ne, group_id: null, group_name: void 0, group_color: void 0 } : ne
        );
      } catch (ne) {
        h.value = We(ne, "Couldn’t delete folder.");
      }
    }
    function Me() {
      $.value = null, m.value = [];
    }
    function Re(pe) {
      m.value = m.value.filter((ne) => ne.toLowerCase() !== pe.toLowerCase());
    }
    const Be = pw();
    async function ot() {
      const pe = Be();
      c.value = !0, u.value = "";
      try {
        const ne = await $l({ includeInterfaces: !1, includePreviews: !0, limit: 100 });
        if (!pe()) return;
        a.value = ne, d.value = !0;
        const he = await $y().catch(() => null);
        pe() && he && (l.value = he.groups);
      } catch (ne) {
        pe() && (u.value = We(ne, "Couldn’t load your Workflows."));
      } finally {
        pe() && (c.value = !1);
      }
    }
    const dt = j(() => !!x.value.trim() && !B.value);
    function ho() {
      fe(), x.value = "", k.value = "", h.value = "", O.value = !0;
    }
    function Hn() {
      O.value = !1, Z(), ee.pendingDraftId && ee.abandon().then(ot);
    }
    async function $n() {
      if (!O.value || B.value) return;
      const pe = x.value.trim();
      if (!pe) {
        h.value = "Name your Workflow first.";
        return;
      }
      B.value = !0, h.value = "";
      try {
        const ne = await ee.create(pe, k.value, o.value || void 0);
        O.value = !1, n("open", ne, pe);
      } catch (ne) {
        h.value = We(ne, "Couldn’t create the Workflow.");
      } finally {
        B.value = !1;
      }
    }
    const an = X(null), ln = X(!1), En = X(!1), xn = {
      header: { class: "kx-modal-head" },
      content: { style: "padding: 0" },
      footer: { class: "kx-modal-foot" }
    };
    function ss() {
      fe(), A.value = !0;
    }
    function as() {
      A.value = !1, Z();
    }
    function hr(pe) {
      const ne = Array.from(V.value?.querySelectorAll("button[aria-label]") ?? []).find((he) => he.getAttribute("aria-label") === `Actions for ${pe.title}`) ?? null;
      fe(ne), En.value = !1, an.value = pe;
    }
    function vr() {
      En.value = !1, an.value = null, Z();
    }
    async function ls() {
      En.value && (En.value = !1, await qe(), V.value?.querySelector('button[aria-label^="Actions for"]')?.focus(), ie += 1, q.value = null, J.value = null);
    }
    async function us() {
      const pe = an.value;
      if (!(!pe || ln.value)) {
        ln.value = !0, h.value = "";
        try {
          await Iu(pe.id), yr(pe.id), await ot(), En.value = !0, an.value = null;
        } catch (ne) {
          h.value = We(ne, "Couldn’t delete this Workflow.");
        } finally {
          ln.value = !1;
        }
      }
    }
    async function gr(pe) {
      const ne = Array.from(V.value?.querySelectorAll("button[aria-label]") ?? []).find((he) => he.getAttribute("aria-label") === `Actions for ${pe.title}`) ?? null;
      fe(ne), C.value = pe, await qe(), L.value && await Zf(L.value, pe.id, pe.title, mr);
    }
    function mr() {
      C.value = null, Z();
    }
    function un(pe) {
      const ne = a.value.find((he) => he.id === pe);
      n("open", pe, ne?.title);
    }
    bf(ot);
    const { acceptDeletion: yr } = fw(a, (pe) => pe.id, void 0, ot);
    return (pe, ne) => (w(), N("div", {
      ref_key: "rootEl",
      ref: V,
      class: "wf-list kx"
    }, [
      z(Qw, {
        "total-count": d.value ? M.value : null,
        "filtered-count": d.value ? U.value.length : null,
        "label-counts": G.value,
        "label-vocab": Y.value,
        q: b.value,
        "onUpdate:q": ne[0] || (ne[0] = (he) => b.value = he),
        "selected-labels": m.value,
        "onUpdate:selectedLabels": ne[1] || (ne[1] = (he) => m.value = he),
        "status-filter": $.value,
        "onUpdate:statusFilter": ne[2] || (ne[2] = (he) => $.value = he),
        "group-by": S.value,
        "onUpdate:groupBy": ne[3] || (ne[3] = (he) => S.value = he),
        "view-mode": E.value,
        "onUpdate:viewMode": ne[4] || (ne[4] = (he) => E.value = he),
        onCreateFolder: oe,
        onImport: ss,
        onCreate: ho
      }, null, 8, ["total-count", "filtered-count", "label-counts", "label-vocab", "q", "selected-labels", "status-filter", "group-by", "view-mode"]),
      le.value ? (w(), N("div", i0, [
        ne[19] || (ne[19] = v("span", { class: "wf-af-label" }, "Active filters:", -1)),
        $.value ? (w(), N("span", s0, [
          v("span", null, "Status: " + W($.value === "published" ? "Published" : $.value === "edits" ? "Draft edits" : "Draft"), 1),
          v("button", {
            type: "button",
            "aria-label": "Clear status filter",
            onClick: ne[5] || (ne[5] = (he) => $.value = null)
          }, "×")
        ])) : K("", !0),
        (w(!0), N(de, null, Te(m.value, (he) => (w(), N("span", {
          key: he,
          class: "wf-af-pill"
        }, [
          v("span", null, "Label: " + W(he), 1),
          v("button", {
            type: "button",
            "aria-label": `Remove label filter ${he}`,
            onClick: (tt) => Re(he)
          }, "×", 8, a0)
        ]))), 128)),
        v("button", {
          type: "button",
          class: "wf-af-clear",
          onClick: Me
        }, "Clear all")
      ])) : K("", !0),
      h.value ? (w(), ue(f(Xe), {
        key: 1,
        class: "wf-banner",
        severity: "error",
        onClose: ne[6] || (ne[6] = (he) => h.value = "")
      }, {
        default: se(() => [
          ge(W(h.value), 1)
        ]),
        _: 1
      })) : K("", !0),
      y.value ? (w(), ue(f(Xe), {
        key: 2,
        class: "wf-banner",
        severity: "error",
        onClose: ne[7] || (ne[7] = (he) => y.value = "")
      }, {
        default: se(() => [
          ge(W(y.value), 1)
        ]),
        _: 1
      })) : K("", !0),
      z(f(en), {
        visible: R.value,
        modal: !0,
        "dismissable-mask": !0,
        class: "kx-modal",
        pt: xn,
        "aria-label": D.value ? "Rename Folder" : "New Folder",
        "onUpdate:visible": ne[9] || (ne[9] = (he) => {
          he || $e();
        })
      }, {
        header: se(() => [
          v("span", l0, [
            z(f(re), {
              icon: "tabler:folder-plus",
              "aria-hidden": "true"
            })
          ]),
          v("div", u0, [
            v("div", c0, W(D.value ? "Rename folder" : "New workflow folder"), 1),
            ne[20] || (ne[20] = v("div", { class: "kx-modal-head-sub" }, "Group related workflows together. Deleting a folder keeps its workflows.", -1))
          ])
        ]),
        footer: se(() => [
          z(f(be), {
            severity: "secondary",
            text: "",
            onClick: $e
          }, {
            default: se(() => [...ne[23] || (ne[23] = [
              ge("Cancel", -1)
            ])]),
            _: 1
          }),
          z(f(be), {
            disabled: !T.value.trim() || _.value,
            loading: _.value,
            onClick: Ne
          }, {
            default: se(() => [
              v("span", null, W(D.value ? "Save changes" : "Create folder"), 1)
            ]),
            _: 1
          }, 8, ["disabled", "loading"])
        ]),
        default: se(() => [
          v("div", d0, [
            v("div", f0, [
              ne[21] || (ne[21] = v("label", { class: "kx-field-lbl" }, "Folder name", -1)),
              z(f(at), {
                modelValue: T.value,
                "onUpdate:modelValue": ne[8] || (ne[8] = (he) => T.value = he),
                class: "kx-input",
                type: "text",
                placeholder: "e.g. Revenue & Deal Desk",
                "aria-label": "Folder name",
                autofocus: "",
                onKeydown: Je(Ne, ["enter"])
              }, null, 8, ["modelValue"])
            ]),
            v("div", p0, [
              ne[22] || (ne[22] = v("label", { class: "kx-field-lbl" }, "Color marker", -1)),
              v("div", h0, [
                (w(), N(de, null, Te(I, (he) => v("button", {
                  key: he,
                  type: "button",
                  class: Ee(["wf-color-opt", [`wf-dot--${he}`, H.value === he && "is-selected"]]),
                  "aria-label": he,
                  "aria-checked": H.value === he,
                  role: "radio",
                  onClick: (tt) => H.value = he
                }, null, 10, v0)), 64))
              ])
            ])
          ])
        ]),
        _: 1
      }, 8, ["visible", "aria-label"]),
      z(f(en), {
        visible: O.value,
        modal: !0,
        "dismissable-mask": !0,
        class: "kx-modal",
        pt: xn,
        "aria-label": "New Workflow",
        "onUpdate:visible": ne[12] || (ne[12] = (he) => {
          he || Hn();
        })
      }, {
        header: se(() => [
          v("span", g0, [
            z(f(re), {
              icon: "tabler:route",
              "aria-hidden": "true"
            })
          ]),
          ne[24] || (ne[24] = v("div", {
            class: "kx-modal-head-text",
            style: { flex: "1" }
          }, [
            v("div", { class: "kx-modal-head-title" }, "New Workflow"),
            v("div", { class: "kx-modal-head-sub" }, "Start with inputs and a result. Add an Error exit only when you need one.")
          ], -1))
        ]),
        footer: se(() => [
          z(f(be), {
            severity: "secondary",
            text: "",
            onClick: Hn
          }, {
            default: se(() => [...ne[28] || (ne[28] = [
              ge("Cancel", -1)
            ])]),
            _: 1
          }),
          z(f(be), {
            disabled: !dt.value,
            loading: B.value,
            onClick: $n
          }, {
            default: se(() => [
              B.value ? K("", !0) : (w(), ue(f(re), {
                key: 0,
                icon: "tabler:check",
                "aria-hidden": "true"
              })),
              ne[29] || (ne[29] = v("span", null, "Create", -1))
            ]),
            _: 1
          }, 8, ["disabled", "loading"])
        ]),
        default: se(() => [
          v("div", m0, [
            v("div", y0, [
              ne[25] || (ne[25] = v("label", { class: "kx-field-lbl" }, "Name", -1)),
              z(f(at), {
                modelValue: x.value,
                "onUpdate:modelValue": ne[10] || (ne[10] = (he) => x.value = he),
                class: "kx-input",
                type: "text",
                placeholder: "Name your Workflow",
                "aria-label": "Workflow name",
                autofocus: "",
                onKeydown: Je($n, ["enter"])
              }, null, 8, ["modelValue"])
            ]),
            v("div", w0, [
              ne[26] || (ne[26] = v("label", { class: "kx-field-lbl" }, [
                ge("Label "),
                v("span", { class: "kx-field-opt" }, "optional")
              ], -1)),
              z(f(at), {
                modelValue: k.value,
                "onUpdate:modelValue": ne[11] || (ne[11] = (he) => k.value = he),
                class: "kx-input",
                type: "text",
                placeholder: "e.g. sales",
                "aria-label": "Workflow label",
                onKeydown: Je($n, ["enter"])
              }, null, 8, ["modelValue"])
            ]),
            o.value ? (w(), N("p", b0, [
              z(f(re), {
                icon: "tabler:folder",
                "aria-hidden": "true"
              }),
              ne[27] || (ne[27] = v("span", null, "Placed in the selected folder.", -1))
            ])) : K("", !0)
          ])
        ]),
        _: 1
      }, 8, ["visible"]),
      z(o0, {
        open: A.value,
        onClose: as,
        onOpen: ne[13] || (ne[13] = (he) => n("open", he))
      }, null, 8, ["open"]),
      z(f(en), {
        visible: !!an.value,
        modal: !0,
        "dismissable-mask": !0,
        class: "kx-modal wf-del-modal",
        pt: xn,
        "aria-label": "Delete Workflow",
        "onUpdate:visible": ne[14] || (ne[14] = (he) => {
          he || vr();
        }),
        onAfterHide: ls
      }, {
        header: se(() => [
          v("span", k0, [
            z(f(re), {
              icon: "tabler:trash",
              "aria-hidden": "true"
            })
          ]),
          ne[30] || (ne[30] = v("div", {
            class: "kx-modal-head-text",
            style: { flex: "1" }
          }, [
            v("div", { class: "kx-modal-head-title" }, "Delete Workflow"),
            v("div", { class: "kx-modal-head-sub" }, "This removes the Workflow and its history. It can’t be undone.")
          ], -1))
        ]),
        footer: se(() => [
          z(f(be), {
            severity: "secondary",
            text: "",
            onClick: vr
          }, {
            default: se(() => [...ne[33] || (ne[33] = [
              ge("Cancel", -1)
            ])]),
            _: 1
          }),
          z(f(be), {
            severity: "danger",
            disabled: ln.value,
            loading: ln.value,
            onClick: us
          }, {
            default: se(() => [
              ln.value ? K("", !0) : (w(), ue(f(re), {
                key: 0,
                icon: "tabler:trash",
                "aria-hidden": "true"
              })),
              ne[34] || (ne[34] = v("span", null, "Delete", -1))
            ]),
            _: 1
          }, 8, ["disabled", "loading"])
        ]),
        default: se(() => [
          v("div", _0, [
            v("p", $0, [
              ne[31] || (ne[31] = ge("Delete ", -1)),
              v("strong", null, W(an.value?.title), 1),
              ne[32] || (ne[32] = ge("?", -1))
            ])
          ])
        ]),
        _: 1
      }, 8, ["visible"]),
      v("main", {
        class: Ee(["kx-body", { "kx-body--state": !p.value && !U.value.length }])
      }, [
        u.value && a.value.length ? (w(), ue(f(Xe), {
          key: 0,
          class: "wf-banner",
          severity: "error"
        }, {
          default: se(() => [
            ge(W(u.value) + " ", 1),
            z(f(be), {
              label: "Retry",
              size: "small",
              text: "",
              onClick: ot
            })
          ]),
          _: 1
        })) : K("", !0),
        p.value ? (w(), N("div", E0, [
          v("div", x0, [
            (w(), N(de, null, Te(3, (he) => v("div", {
              key: he,
              class: "wf-list-skeleton-row"
            }, [
              z(f(Nu), {
                width: "2rem",
                height: "2rem",
                animation: "none"
              }),
              z(f(Nu), {
                width: "min(12rem, 45%)",
                height: "0.875rem",
                animation: "none"
              })
            ])), 64))
          ])
        ])) : u.value && !a.value.length ? (w(), N("div", C0, [
          ne[35] || (ne[35] = v("p", { class: "kx-empty-title" }, "Couldn’t load Workflows", -1)),
          v("p", S0, W(u.value), 1),
          z(f(be), {
            label: "Retry",
            onClick: ot
          })
        ])) : !U.value.length && !b.value.trim() && !le.value ? (w(), N("div", N0, [
          v("div", I0, [
            z(f(re), {
              icon: "tabler:route",
              "aria-hidden": "true"
            })
          ]),
          ne[36] || (ne[36] = v("p", { class: "kx-empty-title" }, "No Workflows yet", -1)),
          ne[37] || (ne[37] = v("p", { class: "kx-empty-sub" }, "Create a Workflow from typed Blocks, then publish it when it’s ready.", -1))
        ])) : U.value.length ? E.value === "cards" ? (w(), ue(J1, {
          key: 5,
          sections: Oe.value,
          "collapsed-keys": g.value,
          folders: l.value,
          "all-labels": Y.value,
          draggable: S.value === "folder" && l.value.length > 0,
          "show-headers": we.value,
          onOpen: un,
          onLabelsSaved: F,
          onLabelError: ne[15] || (ne[15] = (he) => y.value = he),
          onExportError: ne[16] || (ne[16] = (he) => h.value = he),
          onShare: gr,
          onAskDelete: hr,
          onToggleGroup: P,
          onMoveToFolder: Q,
          onRenameFolder: ye,
          onDeleteFolder: Se
        }, null, 8, ["sections", "collapsed-keys", "folders", "all-labels", "draggable", "show-headers"])) : (w(), ue(h1, {
          key: 6,
          items: ae.value,
          folders: l.value,
          "all-labels": Y.value,
          "show-folder-col": S.value !== "folder" && l.value.length > 0,
          draggable: S.value === "folder" && l.value.length > 0,
          onOpen: un,
          onLabelsSaved: F,
          onLabelError: ne[17] || (ne[17] = (he) => y.value = he),
          onExportError: ne[18] || (ne[18] = (he) => h.value = he),
          onShare: gr,
          onAskDelete: hr,
          onToggleGroup: P,
          onMoveToFolder: Q,
          onRenameFolder: ye,
          onDeleteFolder: Se
        }, null, 8, ["items", "folders", "all-labels", "show-folder-col", "draggable"])) : (w(), N("div", T0, [
          v("div", M0, [
            z(f(re), {
              icon: "tabler:search",
              "aria-hidden": "true"
            })
          ]),
          ne[38] || (ne[38] = v("p", { class: "kx-empty-title" }, "No matching Workflows", -1)),
          v("p", O0, W(le.value ? "Try clearing one of your active status or label filters." : `Nothing matches "${b.value}".`), 1),
          le.value ? (w(), ue(f(be), {
            key: 0,
            severity: "secondary",
            outlined: "",
            label: "Clear filters",
            onClick: Me
          })) : K("", !0)
        ]))
      ], 2),
      C.value ? (w(), N("div", {
        key: 3,
        ref_key: "shareHost",
        ref: L
      }, null, 512)) : K("", !0)
    ], 512));
  }
});
function Ho(e) {
  return kf() ? (Yr(e), !0) : !1;
}
function Kt(e) {
  return typeof e == "function" ? e() : f(e);
}
const R0 = typeof window < "u" && typeof document < "u", D0 = (e) => typeof e < "u", P0 = Object.prototype.toString, L0 = (e) => P0.call(e) === "[object Object]", B0 = () => {
};
function V0(e, t) {
  function n(...r) {
    return new Promise((o, i) => {
      Promise.resolve(e(() => t.apply(this, r), { fn: t, thisArg: this, args: r })).then(o).catch(i);
    });
  }
  return n;
}
const Jf = (e) => e();
function z0(e = Jf) {
  const t = X(!0);
  function n() {
    t.value = !1;
  }
  function r() {
    t.value = !0;
  }
  const o = (...i) => {
    t.value && e(...i);
  };
  return { isActive: hy(t), pause: n, resume: r, eventFilter: o };
}
function qu(e, t = !1, n = "Timeout") {
  return new Promise((r, o) => {
    setTimeout(t ? () => o(n) : r, e);
  });
}
function F0(e, t, n = {}) {
  const {
    eventFilter: r = Jf,
    ...o
  } = n;
  return Ie(
    e,
    V0(
      r,
      t
    ),
    o
  );
}
function jn(e, t, n = {}) {
  const {
    eventFilter: r,
    ...o
  } = n, { eventFilter: i, pause: s, resume: a, isActive: l } = z0(r);
  return { stop: F0(
    e,
    t,
    {
      ...o,
      eventFilter: i
    }
  ), pause: s, resume: a, isActive: l };
}
function H0(e, t = {}) {
  if (!kl(e))
    return fy(e);
  const n = Array.isArray(e.value) ? Array.from({ length: e.value.length }) : {};
  for (const r in e.value)
    n[r] = py(() => ({
      get() {
        return e.value[r];
      },
      set(o) {
        var i;
        if ((i = Kt(t.replaceRef)) != null ? i : !0)
          if (Array.isArray(e.value)) {
            const a = [...e.value];
            a[r] = o, e.value = a;
          } else {
            const a = { ...e.value, [r]: o };
            Object.setPrototypeOf(a, Object.getPrototypeOf(e.value)), e.value = a;
          }
        else
          e.value[r] = o;
      }
    }));
  return n;
}
function Ba(e, t = !1) {
  function n(d, { flush: p = "sync", deep: h = !1, timeout: y, throwOnTimeout: b } = {}) {
    let m = null;
    const S = [new Promise((E) => {
      m = Ie(
        e,
        (g) => {
          d(g) !== t && (m?.(), E(g));
        },
        {
          flush: p,
          deep: h,
          immediate: !0
        }
      );
    })];
    return y != null && S.push(
      qu(y, b).then(() => Kt(e)).finally(() => m?.())
    ), Promise.race(S);
  }
  function r(d, p) {
    if (!kl(d))
      return n((g) => g === d, p);
    const { flush: h = "sync", deep: y = !1, timeout: b, throwOnTimeout: m } = p ?? {};
    let $ = null;
    const E = [new Promise((g) => {
      $ = Ie(
        [e, d],
        ([x, k]) => {
          t !== (x === k) && ($?.(), g(x));
        },
        {
          flush: h,
          deep: y,
          immediate: !0
        }
      );
    })];
    return b != null && E.push(
      qu(b, m).then(() => Kt(e)).finally(() => ($?.(), Kt(e)))
    ), Promise.race(E);
  }
  function o(d) {
    return n((p) => !!p, d);
  }
  function i(d) {
    return r(null, d);
  }
  function s(d) {
    return r(void 0, d);
  }
  function a(d) {
    return n(Number.isNaN, d);
  }
  function l(d, p) {
    return n((h) => {
      const y = Array.from(h);
      return y.includes(d) || y.includes(Kt(d));
    }, p);
  }
  function c(d) {
    return u(1, d);
  }
  function u(d = 1, p) {
    let h = -1;
    return n(() => (h += 1, h >= d), p);
  }
  return Array.isArray(Kt(e)) ? {
    toMatch: n,
    toContains: l,
    changed: c,
    changedTimes: u,
    get not() {
      return Ba(e, !t);
    }
  } : {
    toMatch: n,
    toBe: r,
    toBeTruthy: o,
    toBeNull: i,
    toBeNaN: a,
    toBeUndefined: s,
    changed: c,
    changedTimes: u,
    get not() {
      return Ba(e, !t);
    }
  };
}
function Va(e) {
  return Ba(e);
}
function U0(e) {
  var t;
  const n = Kt(e);
  return (t = n?.$el) != null ? t : n;
}
const Qf = R0 ? window : void 0;
function ep(...e) {
  let t, n, r, o;
  if (typeof e[0] == "string" || Array.isArray(e[0]) ? ([n, r, o] = e, t = Qf) : [t, n, r, o] = e, !t)
    return B0;
  Array.isArray(n) || (n = [n]), Array.isArray(r) || (r = [r]);
  const i = [], s = () => {
    i.forEach((u) => u()), i.length = 0;
  }, a = (u, d, p, h) => (u.addEventListener(d, p, h), () => u.removeEventListener(d, p, h)), l = Ie(
    () => [U0(t), Kt(o)],
    ([u, d]) => {
      if (s(), !u)
        return;
      const p = L0(d) ? { ...d } : d;
      i.push(
        ...n.flatMap((h) => r.map((y) => a(u, h, y, p)))
      );
    },
    { immediate: !0, flush: "post" }
  ), c = () => {
    l(), s();
  };
  return Ho(c), c;
}
function q0(e) {
  return typeof e == "function" ? e : typeof e == "string" ? (t) => t.key === e : Array.isArray(e) ? (t) => e.includes(t.key) : () => !0;
}
function Wu(...e) {
  let t, n, r = {};
  e.length === 3 ? (t = e[0], n = e[1], r = e[2]) : e.length === 2 ? typeof e[1] == "object" ? (t = !0, n = e[0], r = e[1]) : (t = e[0], n = e[1]) : (t = !0, n = e[0]);
  const {
    target: o = Qf,
    eventName: i = "keydown",
    passive: s = !1,
    dedupe: a = !1
  } = r, l = q0(t);
  return ep(o, i, (u) => {
    u.repeat && Kt(a) || l(u) && n(u);
  }, s);
}
function W0(e) {
  return JSON.parse(JSON.stringify(e));
}
function $s(e, t, n, r = {}) {
  var o, i, s;
  const {
    clone: a = !1,
    passive: l = !1,
    eventName: c,
    deep: u = !1,
    defaultValue: d,
    shouldEmit: p
  } = r, h = co(), y = n || h?.emit || ((o = h?.$emit) == null ? void 0 : o.bind(h)) || ((s = (i = h?.proxy) == null ? void 0 : i.$emit) == null ? void 0 : s.bind(h?.proxy));
  let b = c;
  t || (t = "modelValue"), b = b || `update:${t.toString()}`;
  const m = (E) => a ? typeof a == "function" ? a(E) : W0(E) : E, $ = () => D0(e[t]) ? m(e[t]) : d, S = (E) => {
    p ? p(E) && y(b, E) : y(b, E);
  };
  if (l) {
    const E = $(), g = X(E);
    let x = !1;
    return Ie(
      () => e[t],
      (k) => {
        x || (x = !0, g.value = m(k), qe(() => x = !1));
      }
    ), Ie(
      g,
      (k) => {
        !x && (k !== e[t] || u) && S(k);
      },
      { deep: u }
    ), g;
  } else
    return j({
      get() {
        return $();
      },
      set(E) {
        S(E);
      }
    });
}
var j0 = { value: () => {
} };
function qi() {
  for (var e = 0, t = arguments.length, n = {}, r; e < t; ++e) {
    if (!(r = arguments[e] + "") || r in n || /[\s.]/.test(r))
      throw new Error("illegal type: " + r);
    n[r] = [];
  }
  return new Kr(n);
}
function Kr(e) {
  this._ = e;
}
function G0(e, t) {
  return e.trim().split(/^|\s+/).map(function(n) {
    var r = "", o = n.indexOf(".");
    if (o >= 0 && (r = n.slice(o + 1), n = n.slice(0, o)), n && !t.hasOwnProperty(n))
      throw new Error("unknown type: " + n);
    return { type: n, name: r };
  });
}
Kr.prototype = qi.prototype = {
  constructor: Kr,
  on: function(e, t) {
    var n = this._, r = G0(e + "", n), o, i = -1, s = r.length;
    if (arguments.length < 2) {
      for (; ++i < s; )
        if ((o = (e = r[i]).type) && (o = Y0(n[o], e.name)))
          return o;
      return;
    }
    if (t != null && typeof t != "function")
      throw new Error("invalid callback: " + t);
    for (; ++i < s; )
      if (o = (e = r[i]).type)
        n[o] = ju(n[o], e.name, t);
      else if (t == null)
        for (o in n)
          n[o] = ju(n[o], e.name, null);
    return this;
  },
  copy: function() {
    var e = {}, t = this._;
    for (var n in t)
      e[n] = t[n].slice();
    return new Kr(e);
  },
  call: function(e, t) {
    if ((o = arguments.length - 2) > 0)
      for (var n = new Array(o), r = 0, o, i; r < o; ++r)
        n[r] = arguments[r + 2];
    if (!this._.hasOwnProperty(e))
      throw new Error("unknown type: " + e);
    for (i = this._[e], r = 0, o = i.length; r < o; ++r)
      i[r].value.apply(t, n);
  },
  apply: function(e, t, n) {
    if (!this._.hasOwnProperty(e))
      throw new Error("unknown type: " + e);
    for (var r = this._[e], o = 0, i = r.length; o < i; ++o)
      r[o].value.apply(t, n);
  }
};
function Y0(e, t) {
  for (var n = 0, r = e.length, o; n < r; ++n)
    if ((o = e[n]).name === t)
      return o.value;
}
function ju(e, t, n) {
  for (var r = 0, o = e.length; r < o; ++r)
    if (e[r].name === t) {
      e[r] = j0, e = e.slice(0, r).concat(e.slice(r + 1));
      break;
    }
  return n != null && e.push({ name: t, value: n }), e;
}
var za = "http://www.w3.org/1999/xhtml";
const Gu = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: za,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};
function Wi(e) {
  var t = e += "", n = t.indexOf(":");
  return n >= 0 && (t = e.slice(0, n)) !== "xmlns" && (e = e.slice(n + 1)), Gu.hasOwnProperty(t) ? { space: Gu[t], local: e } : e;
}
function X0(e) {
  return function() {
    var t = this.ownerDocument, n = this.namespaceURI;
    return n === za && t.documentElement.namespaceURI === za ? t.createElement(e) : t.createElementNS(n, e);
  };
}
function K0(e) {
  return function() {
    return this.ownerDocument.createElementNS(e.space, e.local);
  };
}
function tp(e) {
  var t = Wi(e);
  return (t.local ? K0 : X0)(t);
}
function Z0() {
}
function Pl(e) {
  return e == null ? Z0 : function() {
    return this.querySelector(e);
  };
}
function J0(e) {
  typeof e != "function" && (e = Pl(e));
  for (var t = this._groups, n = t.length, r = new Array(n), o = 0; o < n; ++o)
    for (var i = t[o], s = i.length, a = r[o] = new Array(s), l, c, u = 0; u < s; ++u)
      (l = i[u]) && (c = e.call(l, l.__data__, u, i)) && ("__data__" in l && (c.__data__ = l.__data__), a[u] = c);
  return new mt(r, this._parents);
}
function Q0(e) {
  return e == null ? [] : Array.isArray(e) ? e : Array.from(e);
}
function ek() {
  return [];
}
function np(e) {
  return e == null ? ek : function() {
    return this.querySelectorAll(e);
  };
}
function tk(e) {
  return function() {
    return Q0(e.apply(this, arguments));
  };
}
function nk(e) {
  typeof e == "function" ? e = tk(e) : e = np(e);
  for (var t = this._groups, n = t.length, r = [], o = [], i = 0; i < n; ++i)
    for (var s = t[i], a = s.length, l, c = 0; c < a; ++c)
      (l = s[c]) && (r.push(e.call(l, l.__data__, c, s)), o.push(l));
  return new mt(r, o);
}
function op(e) {
  return function() {
    return this.matches(e);
  };
}
function rp(e) {
  return function(t) {
    return t.matches(e);
  };
}
var ok = Array.prototype.find;
function rk(e) {
  return function() {
    return ok.call(this.children, e);
  };
}
function ik() {
  return this.firstElementChild;
}
function sk(e) {
  return this.select(e == null ? ik : rk(typeof e == "function" ? e : rp(e)));
}
var ak = Array.prototype.filter;
function lk() {
  return Array.from(this.children);
}
function uk(e) {
  return function() {
    return ak.call(this.children, e);
  };
}
function ck(e) {
  return this.selectAll(e == null ? lk : uk(typeof e == "function" ? e : rp(e)));
}
function dk(e) {
  typeof e != "function" && (e = op(e));
  for (var t = this._groups, n = t.length, r = new Array(n), o = 0; o < n; ++o)
    for (var i = t[o], s = i.length, a = r[o] = [], l, c = 0; c < s; ++c)
      (l = i[c]) && e.call(l, l.__data__, c, i) && a.push(l);
  return new mt(r, this._parents);
}
function ip(e) {
  return new Array(e.length);
}
function fk() {
  return new mt(this._enter || this._groups.map(ip), this._parents);
}
function vi(e, t) {
  this.ownerDocument = e.ownerDocument, this.namespaceURI = e.namespaceURI, this._next = null, this._parent = e, this.__data__ = t;
}
vi.prototype = {
  constructor: vi,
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
function pk(e) {
  return function() {
    return e;
  };
}
function hk(e, t, n, r, o, i) {
  for (var s = 0, a, l = t.length, c = i.length; s < c; ++s)
    (a = t[s]) ? (a.__data__ = i[s], r[s] = a) : n[s] = new vi(e, i[s]);
  for (; s < l; ++s)
    (a = t[s]) && (o[s] = a);
}
function vk(e, t, n, r, o, i, s) {
  var a, l, c = /* @__PURE__ */ new Map(), u = t.length, d = i.length, p = new Array(u), h;
  for (a = 0; a < u; ++a)
    (l = t[a]) && (p[a] = h = s.call(l, l.__data__, a, t) + "", c.has(h) ? o[a] = l : c.set(h, l));
  for (a = 0; a < d; ++a)
    h = s.call(e, i[a], a, i) + "", (l = c.get(h)) ? (r[a] = l, l.__data__ = i[a], c.delete(h)) : n[a] = new vi(e, i[a]);
  for (a = 0; a < u; ++a)
    (l = t[a]) && c.get(p[a]) === l && (o[a] = l);
}
function gk(e) {
  return e.__data__;
}
function mk(e, t) {
  if (!arguments.length)
    return Array.from(this, gk);
  var n = t ? vk : hk, r = this._parents, o = this._groups;
  typeof e != "function" && (e = pk(e));
  for (var i = o.length, s = new Array(i), a = new Array(i), l = new Array(i), c = 0; c < i; ++c) {
    var u = r[c], d = o[c], p = d.length, h = yk(e.call(u, u && u.__data__, c, r)), y = h.length, b = a[c] = new Array(y), m = s[c] = new Array(y), $ = l[c] = new Array(p);
    n(u, d, b, m, $, h, t);
    for (var S = 0, E = 0, g, x; S < y; ++S)
      if (g = b[S]) {
        for (S >= E && (E = S + 1); !(x = m[E]) && ++E < y; )
          ;
        g._next = x || null;
      }
  }
  return s = new mt(s, r), s._enter = a, s._exit = l, s;
}
function yk(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function wk() {
  return new mt(this._exit || this._groups.map(ip), this._parents);
}
function bk(e, t, n) {
  var r = this.enter(), o = this, i = this.exit();
  return typeof e == "function" ? (r = e(r), r && (r = r.selection())) : r = r.append(e + ""), t != null && (o = t(o), o && (o = o.selection())), n == null ? i.remove() : n(i), r && o ? r.merge(o).order() : o;
}
function kk(e) {
  for (var t = e.selection ? e.selection() : e, n = this._groups, r = t._groups, o = n.length, i = r.length, s = Math.min(o, i), a = new Array(o), l = 0; l < s; ++l)
    for (var c = n[l], u = r[l], d = c.length, p = a[l] = new Array(d), h, y = 0; y < d; ++y)
      (h = c[y] || u[y]) && (p[y] = h);
  for (; l < o; ++l)
    a[l] = n[l];
  return new mt(a, this._parents);
}
function _k() {
  for (var e = this._groups, t = -1, n = e.length; ++t < n; )
    for (var r = e[t], o = r.length - 1, i = r[o], s; --o >= 0; )
      (s = r[o]) && (i && s.compareDocumentPosition(i) ^ 4 && i.parentNode.insertBefore(s, i), i = s);
  return this;
}
function $k(e) {
  e || (e = Ek);
  function t(d, p) {
    return d && p ? e(d.__data__, p.__data__) : !d - !p;
  }
  for (var n = this._groups, r = n.length, o = new Array(r), i = 0; i < r; ++i) {
    for (var s = n[i], a = s.length, l = o[i] = new Array(a), c, u = 0; u < a; ++u)
      (c = s[u]) && (l[u] = c);
    l.sort(t);
  }
  return new mt(o, this._parents).order();
}
function Ek(e, t) {
  return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function xk() {
  var e = arguments[0];
  return arguments[0] = this, e.apply(null, arguments), this;
}
function Ck() {
  return Array.from(this);
}
function Sk() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var r = e[t], o = 0, i = r.length; o < i; ++o) {
      var s = r[o];
      if (s)
        return s;
    }
  return null;
}
function Nk() {
  let e = 0;
  for (const t of this)
    ++e;
  return e;
}
function Ik() {
  return !this.node();
}
function Tk(e) {
  for (var t = this._groups, n = 0, r = t.length; n < r; ++n)
    for (var o = t[n], i = 0, s = o.length, a; i < s; ++i)
      (a = o[i]) && e.call(a, a.__data__, i, o);
  return this;
}
function Mk(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function Ok(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function Ak(e, t) {
  return function() {
    this.setAttribute(e, t);
  };
}
function Rk(e, t) {
  return function() {
    this.setAttributeNS(e.space, e.local, t);
  };
}
function Dk(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttribute(e) : this.setAttribute(e, n);
  };
}
function Pk(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttributeNS(e.space, e.local) : this.setAttributeNS(e.space, e.local, n);
  };
}
function Lk(e, t) {
  var n = Wi(e);
  if (arguments.length < 2) {
    var r = this.node();
    return n.local ? r.getAttributeNS(n.space, n.local) : r.getAttribute(n);
  }
  return this.each((t == null ? n.local ? Ok : Mk : typeof t == "function" ? n.local ? Pk : Dk : n.local ? Rk : Ak)(n, t));
}
function sp(e) {
  return e.ownerDocument && e.ownerDocument.defaultView || e.document && e || e.defaultView;
}
function Bk(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function Vk(e, t, n) {
  return function() {
    this.style.setProperty(e, t, n);
  };
}
function zk(e, t, n) {
  return function() {
    var r = t.apply(this, arguments);
    r == null ? this.style.removeProperty(e) : this.style.setProperty(e, r, n);
  };
}
function Fk(e, t, n) {
  return arguments.length > 1 ? this.each((t == null ? Bk : typeof t == "function" ? zk : Vk)(e, t, n ?? "")) : ro(this.node(), e);
}
function ro(e, t) {
  return e.style.getPropertyValue(t) || sp(e).getComputedStyle(e, null).getPropertyValue(t);
}
function Hk(e) {
  return function() {
    delete this[e];
  };
}
function Uk(e, t) {
  return function() {
    this[e] = t;
  };
}
function qk(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? delete this[e] : this[e] = n;
  };
}
function Wk(e, t) {
  return arguments.length > 1 ? this.each((t == null ? Hk : typeof t == "function" ? qk : Uk)(e, t)) : this.node()[e];
}
function ap(e) {
  return e.trim().split(/^|\s+/);
}
function Ll(e) {
  return e.classList || new lp(e);
}
function lp(e) {
  this._node = e, this._names = ap(e.getAttribute("class") || "");
}
lp.prototype = {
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
function up(e, t) {
  for (var n = Ll(e), r = -1, o = t.length; ++r < o; )
    n.add(t[r]);
}
function cp(e, t) {
  for (var n = Ll(e), r = -1, o = t.length; ++r < o; )
    n.remove(t[r]);
}
function jk(e) {
  return function() {
    up(this, e);
  };
}
function Gk(e) {
  return function() {
    cp(this, e);
  };
}
function Yk(e, t) {
  return function() {
    (t.apply(this, arguments) ? up : cp)(this, e);
  };
}
function Xk(e, t) {
  var n = ap(e + "");
  if (arguments.length < 2) {
    for (var r = Ll(this.node()), o = -1, i = n.length; ++o < i; )
      if (!r.contains(n[o]))
        return !1;
    return !0;
  }
  return this.each((typeof t == "function" ? Yk : t ? jk : Gk)(n, t));
}
function Kk() {
  this.textContent = "";
}
function Zk(e) {
  return function() {
    this.textContent = e;
  };
}
function Jk(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.textContent = t ?? "";
  };
}
function Qk(e) {
  return arguments.length ? this.each(e == null ? Kk : (typeof e == "function" ? Jk : Zk)(e)) : this.node().textContent;
}
function e_() {
  this.innerHTML = "";
}
function t_(e) {
  return function() {
    this.innerHTML = e;
  };
}
function n_(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.innerHTML = t ?? "";
  };
}
function o_(e) {
  return arguments.length ? this.each(e == null ? e_ : (typeof e == "function" ? n_ : t_)(e)) : this.node().innerHTML;
}
function r_() {
  this.nextSibling && this.parentNode.appendChild(this);
}
function i_() {
  return this.each(r_);
}
function s_() {
  this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function a_() {
  return this.each(s_);
}
function l_(e) {
  var t = typeof e == "function" ? e : tp(e);
  return this.select(function() {
    return this.appendChild(t.apply(this, arguments));
  });
}
function u_() {
  return null;
}
function c_(e, t) {
  var n = typeof e == "function" ? e : tp(e), r = t == null ? u_ : typeof t == "function" ? t : Pl(t);
  return this.select(function() {
    return this.insertBefore(n.apply(this, arguments), r.apply(this, arguments) || null);
  });
}
function d_() {
  var e = this.parentNode;
  e && e.removeChild(this);
}
function f_() {
  return this.each(d_);
}
function p_() {
  var e = this.cloneNode(!1), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function h_() {
  var e = this.cloneNode(!0), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function v_(e) {
  return this.select(e ? h_ : p_);
}
function g_(e) {
  return arguments.length ? this.property("__data__", e) : this.node().__data__;
}
function m_(e) {
  return function(t) {
    e.call(this, t, this.__data__);
  };
}
function y_(e) {
  return e.trim().split(/^|\s+/).map(function(t) {
    var n = "", r = t.indexOf(".");
    return r >= 0 && (n = t.slice(r + 1), t = t.slice(0, r)), { type: t, name: n };
  });
}
function w_(e) {
  return function() {
    var t = this.__on;
    if (t) {
      for (var n = 0, r = -1, o = t.length, i; n < o; ++n)
        i = t[n], (!e.type || i.type === e.type) && i.name === e.name ? this.removeEventListener(i.type, i.listener, i.options) : t[++r] = i;
      ++r ? t.length = r : delete this.__on;
    }
  };
}
function b_(e, t, n) {
  return function() {
    var r = this.__on, o, i = m_(t);
    if (r) {
      for (var s = 0, a = r.length; s < a; ++s)
        if ((o = r[s]).type === e.type && o.name === e.name) {
          this.removeEventListener(o.type, o.listener, o.options), this.addEventListener(o.type, o.listener = i, o.options = n), o.value = t;
          return;
        }
    }
    this.addEventListener(e.type, i, n), o = { type: e.type, name: e.name, value: t, listener: i, options: n }, r ? r.push(o) : this.__on = [o];
  };
}
function k_(e, t, n) {
  var r = y_(e + ""), o, i = r.length, s;
  if (arguments.length < 2) {
    var a = this.node().__on;
    if (a) {
      for (var l = 0, c = a.length, u; l < c; ++l)
        for (o = 0, u = a[l]; o < i; ++o)
          if ((s = r[o]).type === u.type && s.name === u.name)
            return u.value;
    }
    return;
  }
  for (a = t ? b_ : w_, o = 0; o < i; ++o)
    this.each(a(r[o], t, n));
  return this;
}
function dp(e, t, n) {
  var r = sp(e), o = r.CustomEvent;
  typeof o == "function" ? o = new o(t, n) : (o = r.document.createEvent("Event"), n ? (o.initEvent(t, n.bubbles, n.cancelable), o.detail = n.detail) : o.initEvent(t, !1, !1)), e.dispatchEvent(o);
}
function __(e, t) {
  return function() {
    return dp(this, e, t);
  };
}
function $_(e, t) {
  return function() {
    return dp(this, e, t.apply(this, arguments));
  };
}
function E_(e, t) {
  return this.each((typeof t == "function" ? $_ : __)(e, t));
}
function* x_() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var r = e[t], o = 0, i = r.length, s; o < i; ++o)
      (s = r[o]) && (yield s);
}
var fp = [null];
function mt(e, t) {
  this._groups = e, this._parents = t;
}
function sr() {
  return new mt([[document.documentElement]], fp);
}
function C_() {
  return this;
}
mt.prototype = sr.prototype = {
  constructor: mt,
  select: J0,
  selectAll: nk,
  selectChild: sk,
  selectChildren: ck,
  filter: dk,
  data: mk,
  enter: fk,
  exit: wk,
  join: bk,
  merge: kk,
  selection: C_,
  order: _k,
  sort: $k,
  call: xk,
  nodes: Ck,
  node: Sk,
  size: Nk,
  empty: Ik,
  each: Tk,
  attr: Lk,
  style: Fk,
  property: Wk,
  classed: Xk,
  text: Qk,
  html: o_,
  raise: i_,
  lower: a_,
  append: l_,
  insert: c_,
  remove: f_,
  clone: v_,
  datum: g_,
  on: k_,
  dispatch: E_,
  [Symbol.iterator]: x_
};
function xt(e) {
  return typeof e == "string" ? new mt([[document.querySelector(e)]], [document.documentElement]) : new mt([[e]], fp);
}
function S_(e) {
  let t;
  for (; t = e.sourceEvent; )
    e = t;
  return e;
}
function At(e, t) {
  if (e = S_(e), t === void 0 && (t = e.currentTarget), t) {
    var n = t.ownerSVGElement || t;
    if (n.createSVGPoint) {
      var r = n.createSVGPoint();
      return r.x = e.clientX, r.y = e.clientY, r = r.matrixTransform(t.getScreenCTM().inverse()), [r.x, r.y];
    }
    if (t.getBoundingClientRect) {
      var o = t.getBoundingClientRect();
      return [e.clientX - o.left - t.clientLeft, e.clientY - o.top - t.clientTop];
    }
  }
  return [e.pageX, e.pageY];
}
const N_ = { passive: !1 }, Uo = { capture: !0, passive: !1 };
function Es(e) {
  e.stopImmediatePropagation();
}
function Zn(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function pp(e) {
  var t = e.document.documentElement, n = xt(e).on("dragstart.drag", Zn, Uo);
  "onselectstart" in t ? n.on("selectstart.drag", Zn, Uo) : (t.__noselect = t.style.MozUserSelect, t.style.MozUserSelect = "none");
}
function hp(e, t) {
  var n = e.document.documentElement, r = xt(e).on("dragstart.drag", null);
  t && (r.on("click.drag", Zn, Uo), setTimeout(function() {
    r.on("click.drag", null);
  }, 0)), "onselectstart" in n ? r.on("selectstart.drag", null) : (n.style.MozUserSelect = n.__noselect, delete n.__noselect);
}
const Tr = (e) => () => e;
function Fa(e, {
  sourceEvent: t,
  subject: n,
  target: r,
  identifier: o,
  active: i,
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
    target: { value: r, enumerable: !0, configurable: !0 },
    identifier: { value: o, enumerable: !0, configurable: !0 },
    active: { value: i, enumerable: !0, configurable: !0 },
    x: { value: s, enumerable: !0, configurable: !0 },
    y: { value: a, enumerable: !0, configurable: !0 },
    dx: { value: l, enumerable: !0, configurable: !0 },
    dy: { value: c, enumerable: !0, configurable: !0 },
    _: { value: u }
  });
}
Fa.prototype.on = function() {
  var e = this._.on.apply(this._, arguments);
  return e === this._ ? this : e;
};
function I_(e) {
  return !e.ctrlKey && !e.button;
}
function T_() {
  return this.parentNode;
}
function M_(e, t) {
  return t ?? { x: e.x, y: e.y };
}
function O_() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function A_() {
  var e = I_, t = T_, n = M_, r = O_, o = {}, i = qi("start", "drag", "end"), s = 0, a, l, c, u, d = 0;
  function p(g) {
    g.on("mousedown.drag", h).filter(r).on("touchstart.drag", m).on("touchmove.drag", $, N_).on("touchend.drag touchcancel.drag", S).style("touch-action", "none").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  function h(g, x) {
    if (!(u || !e.call(this, g, x))) {
      var k = E(this, t.call(this, g, x), g, x, "mouse");
      k && (xt(g.view).on("mousemove.drag", y, Uo).on("mouseup.drag", b, Uo), pp(g.view), Es(g), c = !1, a = g.clientX, l = g.clientY, k("start", g));
    }
  }
  function y(g) {
    if (Zn(g), !c) {
      var x = g.clientX - a, k = g.clientY - l;
      c = x * x + k * k > d;
    }
    o.mouse("drag", g);
  }
  function b(g) {
    xt(g.view).on("mousemove.drag mouseup.drag", null), hp(g.view, c), Zn(g), o.mouse("end", g);
  }
  function m(g, x) {
    if (e.call(this, g, x)) {
      var k = g.changedTouches, B = t.call(this, g, x), O = k.length, A, R;
      for (A = 0; A < O; ++A)
        (R = E(this, B, g, x, k[A].identifier, k[A])) && (Es(g), R("start", g, k[A]));
    }
  }
  function $(g) {
    var x = g.changedTouches, k = x.length, B, O;
    for (B = 0; B < k; ++B)
      (O = o[x[B].identifier]) && (Zn(g), O("drag", g, x[B]));
  }
  function S(g) {
    var x = g.changedTouches, k = x.length, B, O;
    for (u && clearTimeout(u), u = setTimeout(function() {
      u = null;
    }, 500), B = 0; B < k; ++B)
      (O = o[x[B].identifier]) && (Es(g), O("end", g, x[B]));
  }
  function E(g, x, k, B, O, A) {
    var R = i.copy(), D = At(A || k, x), T, H, _;
    if ((_ = n.call(g, new Fa("beforestart", {
      sourceEvent: k,
      target: p,
      identifier: O,
      active: s,
      x: D[0],
      y: D[1],
      dx: 0,
      dy: 0,
      dispatch: R
    }), B)) != null)
      return T = _.x - D[0] || 0, H = _.y - D[1] || 0, function I(C, L, V) {
        var q = D, J;
        switch (C) {
          case "start":
            o[O] = I, J = s++;
            break;
          case "end":
            delete o[O], --s;
          case "drag":
            D = At(V || L, x), J = s;
            break;
        }
        R.call(
          C,
          g,
          new Fa(C, {
            sourceEvent: L,
            subject: _,
            target: p,
            identifier: O,
            active: J,
            x: D[0] + T,
            y: D[1] + H,
            dx: D[0] - q[0],
            dy: D[1] - q[1],
            dispatch: R
          }),
          B
        );
      };
  }
  return p.filter = function(g) {
    return arguments.length ? (e = typeof g == "function" ? g : Tr(!!g), p) : e;
  }, p.container = function(g) {
    return arguments.length ? (t = typeof g == "function" ? g : Tr(g), p) : t;
  }, p.subject = function(g) {
    return arguments.length ? (n = typeof g == "function" ? g : Tr(g), p) : n;
  }, p.touchable = function(g) {
    return arguments.length ? (r = typeof g == "function" ? g : Tr(!!g), p) : r;
  }, p.on = function() {
    var g = i.on.apply(i, arguments);
    return g === i ? p : g;
  }, p.clickDistance = function(g) {
    return arguments.length ? (d = (g = +g) * g, p) : Math.sqrt(d);
  }, p;
}
function Bl(e, t, n) {
  e.prototype = t.prototype = n, n.constructor = e;
}
function vp(e, t) {
  var n = Object.create(e.prototype);
  for (var r in t)
    n[r] = t[r];
  return n;
}
function ar() {
}
var qo = 0.7, gi = 1 / qo, Jn = "\\s*([+-]?\\d+)\\s*", Wo = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", Ft = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", R_ = /^#([0-9a-f]{3,8})$/, D_ = new RegExp(`^rgb\\(${Jn},${Jn},${Jn}\\)$`), P_ = new RegExp(`^rgb\\(${Ft},${Ft},${Ft}\\)$`), L_ = new RegExp(`^rgba\\(${Jn},${Jn},${Jn},${Wo}\\)$`), B_ = new RegExp(`^rgba\\(${Ft},${Ft},${Ft},${Wo}\\)$`), V_ = new RegExp(`^hsl\\(${Wo},${Ft},${Ft}\\)$`), z_ = new RegExp(`^hsla\\(${Wo},${Ft},${Ft},${Wo}\\)$`), Yu = {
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
Bl(ar, Bn, {
  copy(e) {
    return Object.assign(new this.constructor(), this, e);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: Xu,
  // Deprecated! Use color.formatHex.
  formatHex: Xu,
  formatHex8: F_,
  formatHsl: H_,
  formatRgb: Ku,
  toString: Ku
});
function Xu() {
  return this.rgb().formatHex();
}
function F_() {
  return this.rgb().formatHex8();
}
function H_() {
  return gp(this).formatHsl();
}
function Ku() {
  return this.rgb().formatRgb();
}
function Bn(e) {
  var t, n;
  return e = (e + "").trim().toLowerCase(), (t = R_.exec(e)) ? (n = t[1].length, t = parseInt(t[1], 16), n === 6 ? Zu(t) : n === 3 ? new vt(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : n === 8 ? Mr(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : n === 4 ? Mr(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = D_.exec(e)) ? new vt(t[1], t[2], t[3], 1) : (t = P_.exec(e)) ? new vt(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = L_.exec(e)) ? Mr(t[1], t[2], t[3], t[4]) : (t = B_.exec(e)) ? Mr(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = V_.exec(e)) ? ec(t[1], t[2] / 100, t[3] / 100, 1) : (t = z_.exec(e)) ? ec(t[1], t[2] / 100, t[3] / 100, t[4]) : Yu.hasOwnProperty(e) ? Zu(Yu[e]) : e === "transparent" ? new vt(NaN, NaN, NaN, 0) : null;
}
function Zu(e) {
  return new vt(e >> 16 & 255, e >> 8 & 255, e & 255, 1);
}
function Mr(e, t, n, r) {
  return r <= 0 && (e = t = n = NaN), new vt(e, t, n, r);
}
function U_(e) {
  return e instanceof ar || (e = Bn(e)), e ? (e = e.rgb(), new vt(e.r, e.g, e.b, e.opacity)) : new vt();
}
function Ha(e, t, n, r) {
  return arguments.length === 1 ? U_(e) : new vt(e, t, n, r ?? 1);
}
function vt(e, t, n, r) {
  this.r = +e, this.g = +t, this.b = +n, this.opacity = +r;
}
Bl(vt, Ha, vp(ar, {
  brighter(e) {
    return e = e == null ? gi : Math.pow(gi, e), new vt(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? qo : Math.pow(qo, e), new vt(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  rgb() {
    return this;
  },
  clamp() {
    return new vt(An(this.r), An(this.g), An(this.b), mi(this.opacity));
  },
  displayable() {
    return -0.5 <= this.r && this.r < 255.5 && -0.5 <= this.g && this.g < 255.5 && -0.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
  },
  hex: Ju,
  // Deprecated! Use color.formatHex.
  formatHex: Ju,
  formatHex8: q_,
  formatRgb: Qu,
  toString: Qu
}));
function Ju() {
  return `#${Mn(this.r)}${Mn(this.g)}${Mn(this.b)}`;
}
function q_() {
  return `#${Mn(this.r)}${Mn(this.g)}${Mn(this.b)}${Mn((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function Qu() {
  const e = mi(this.opacity);
  return `${e === 1 ? "rgb(" : "rgba("}${An(this.r)}, ${An(this.g)}, ${An(this.b)}${e === 1 ? ")" : `, ${e})`}`;
}
function mi(e) {
  return isNaN(e) ? 1 : Math.max(0, Math.min(1, e));
}
function An(e) {
  return Math.max(0, Math.min(255, Math.round(e) || 0));
}
function Mn(e) {
  return e = An(e), (e < 16 ? "0" : "") + e.toString(16);
}
function ec(e, t, n, r) {
  return r <= 0 ? e = t = n = NaN : n <= 0 || n >= 1 ? e = t = NaN : t <= 0 && (e = NaN), new Ct(e, t, n, r);
}
function gp(e) {
  if (e instanceof Ct)
    return new Ct(e.h, e.s, e.l, e.opacity);
  if (e instanceof ar || (e = Bn(e)), !e)
    return new Ct();
  if (e instanceof Ct)
    return e;
  e = e.rgb();
  var t = e.r / 255, n = e.g / 255, r = e.b / 255, o = Math.min(t, n, r), i = Math.max(t, n, r), s = NaN, a = i - o, l = (i + o) / 2;
  return a ? (t === i ? s = (n - r) / a + (n < r) * 6 : n === i ? s = (r - t) / a + 2 : s = (t - n) / a + 4, a /= l < 0.5 ? i + o : 2 - i - o, s *= 60) : a = l > 0 && l < 1 ? 0 : s, new Ct(s, a, l, e.opacity);
}
function W_(e, t, n, r) {
  return arguments.length === 1 ? gp(e) : new Ct(e, t, n, r ?? 1);
}
function Ct(e, t, n, r) {
  this.h = +e, this.s = +t, this.l = +n, this.opacity = +r;
}
Bl(Ct, W_, vp(ar, {
  brighter(e) {
    return e = e == null ? gi : Math.pow(gi, e), new Ct(this.h, this.s, this.l * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? qo : Math.pow(qo, e), new Ct(this.h, this.s, this.l * e, this.opacity);
  },
  rgb() {
    var e = this.h % 360 + (this.h < 0) * 360, t = isNaN(e) || isNaN(this.s) ? 0 : this.s, n = this.l, r = n + (n < 0.5 ? n : 1 - n) * t, o = 2 * n - r;
    return new vt(
      xs(e >= 240 ? e - 240 : e + 120, o, r),
      xs(e, o, r),
      xs(e < 120 ? e + 240 : e - 120, o, r),
      this.opacity
    );
  },
  clamp() {
    return new Ct(tc(this.h), Or(this.s), Or(this.l), mi(this.opacity));
  },
  displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
  },
  formatHsl() {
    const e = mi(this.opacity);
    return `${e === 1 ? "hsl(" : "hsla("}${tc(this.h)}, ${Or(this.s) * 100}%, ${Or(this.l) * 100}%${e === 1 ? ")" : `, ${e})`}`;
  }
}));
function tc(e) {
  return e = (e || 0) % 360, e < 0 ? e + 360 : e;
}
function Or(e) {
  return Math.max(0, Math.min(1, e || 0));
}
function xs(e, t, n) {
  return (e < 60 ? t + (n - t) * e / 60 : e < 180 ? n : e < 240 ? t + (n - t) * (240 - e) / 60 : t) * 255;
}
const Vl = (e) => () => e;
function j_(e, t) {
  return function(n) {
    return e + n * t;
  };
}
function G_(e, t, n) {
  return e = Math.pow(e, n), t = Math.pow(t, n) - e, n = 1 / n, function(r) {
    return Math.pow(e + r * t, n);
  };
}
function Y_(e) {
  return (e = +e) == 1 ? mp : function(t, n) {
    return n - t ? G_(t, n, e) : Vl(isNaN(t) ? n : t);
  };
}
function mp(e, t) {
  var n = t - e;
  return n ? j_(e, n) : Vl(isNaN(e) ? t : e);
}
const yi = (function e(t) {
  var n = Y_(t);
  function r(o, i) {
    var s = n((o = Ha(o)).r, (i = Ha(i)).r), a = n(o.g, i.g), l = n(o.b, i.b), c = mp(o.opacity, i.opacity);
    return function(u) {
      return o.r = s(u), o.g = a(u), o.b = l(u), o.opacity = c(u), o + "";
    };
  }
  return r.gamma = e, r;
})(1);
function X_(e, t) {
  t || (t = []);
  var n = e ? Math.min(t.length, e.length) : 0, r = t.slice(), o;
  return function(i) {
    for (o = 0; o < n; ++o)
      r[o] = e[o] * (1 - i) + t[o] * i;
    return r;
  };
}
function K_(e) {
  return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
function Z_(e, t) {
  var n = t ? t.length : 0, r = e ? Math.min(n, e.length) : 0, o = new Array(r), i = new Array(n), s;
  for (s = 0; s < r; ++s)
    o[s] = Do(e[s], t[s]);
  for (; s < n; ++s)
    i[s] = t[s];
  return function(a) {
    for (s = 0; s < r; ++s)
      i[s] = o[s](a);
    return i;
  };
}
function J_(e, t) {
  var n = /* @__PURE__ */ new Date();
  return e = +e, t = +t, function(r) {
    return n.setTime(e * (1 - r) + t * r), n;
  };
}
function Dt(e, t) {
  return e = +e, t = +t, function(n) {
    return e * (1 - n) + t * n;
  };
}
function Q_(e, t) {
  var n = {}, r = {}, o;
  (e === null || typeof e != "object") && (e = {}), (t === null || typeof t != "object") && (t = {});
  for (o in t)
    o in e ? n[o] = Do(e[o], t[o]) : r[o] = t[o];
  return function(i) {
    for (o in n)
      r[o] = n[o](i);
    return r;
  };
}
var Ua = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, Cs = new RegExp(Ua.source, "g");
function e$(e) {
  return function() {
    return e;
  };
}
function t$(e) {
  return function(t) {
    return e(t) + "";
  };
}
function yp(e, t) {
  var n = Ua.lastIndex = Cs.lastIndex = 0, r, o, i, s = -1, a = [], l = [];
  for (e = e + "", t = t + ""; (r = Ua.exec(e)) && (o = Cs.exec(t)); )
    (i = o.index) > n && (i = t.slice(n, i), a[s] ? a[s] += i : a[++s] = i), (r = r[0]) === (o = o[0]) ? a[s] ? a[s] += o : a[++s] = o : (a[++s] = null, l.push({ i: s, x: Dt(r, o) })), n = Cs.lastIndex;
  return n < t.length && (i = t.slice(n), a[s] ? a[s] += i : a[++s] = i), a.length < 2 ? l[0] ? t$(l[0].x) : e$(t) : (t = l.length, function(c) {
    for (var u = 0, d; u < t; ++u)
      a[(d = l[u]).i] = d.x(c);
    return a.join("");
  });
}
function Do(e, t) {
  var n = typeof t, r;
  return t == null || n === "boolean" ? Vl(t) : (n === "number" ? Dt : n === "string" ? (r = Bn(t)) ? (t = r, yi) : yp : t instanceof Bn ? yi : t instanceof Date ? J_ : K_(t) ? X_ : Array.isArray(t) ? Z_ : typeof t.valueOf != "function" && typeof t.toString != "function" || isNaN(t) ? Q_ : Dt)(e, t);
}
var nc = 180 / Math.PI, qa = {
  translateX: 0,
  translateY: 0,
  rotate: 0,
  skewX: 0,
  scaleX: 1,
  scaleY: 1
};
function wp(e, t, n, r, o, i) {
  var s, a, l;
  return (s = Math.sqrt(e * e + t * t)) && (e /= s, t /= s), (l = e * n + t * r) && (n -= e * l, r -= t * l), (a = Math.sqrt(n * n + r * r)) && (n /= a, r /= a, l /= a), e * r < t * n && (e = -e, t = -t, l = -l, s = -s), {
    translateX: o,
    translateY: i,
    rotate: Math.atan2(t, e) * nc,
    skewX: Math.atan(l) * nc,
    scaleX: s,
    scaleY: a
  };
}
var Ar;
function n$(e) {
  const t = new (typeof DOMMatrix == "function" ? DOMMatrix : WebKitCSSMatrix)(e + "");
  return t.isIdentity ? qa : wp(t.a, t.b, t.c, t.d, t.e, t.f);
}
function o$(e) {
  return e == null || (Ar || (Ar = document.createElementNS("http://www.w3.org/2000/svg", "g")), Ar.setAttribute("transform", e), !(e = Ar.transform.baseVal.consolidate())) ? qa : (e = e.matrix, wp(e.a, e.b, e.c, e.d, e.e, e.f));
}
function bp(e, t, n, r) {
  function o(c) {
    return c.length ? c.pop() + " " : "";
  }
  function i(c, u, d, p, h, y) {
    if (c !== d || u !== p) {
      var b = h.push("translate(", null, t, null, n);
      y.push({ i: b - 4, x: Dt(c, d) }, { i: b - 2, x: Dt(u, p) });
    } else (d || p) && h.push("translate(" + d + t + p + n);
  }
  function s(c, u, d, p) {
    c !== u ? (c - u > 180 ? u += 360 : u - c > 180 && (c += 360), p.push({ i: d.push(o(d) + "rotate(", null, r) - 2, x: Dt(c, u) })) : u && d.push(o(d) + "rotate(" + u + r);
  }
  function a(c, u, d, p) {
    c !== u ? p.push({ i: d.push(o(d) + "skewX(", null, r) - 2, x: Dt(c, u) }) : u && d.push(o(d) + "skewX(" + u + r);
  }
  function l(c, u, d, p, h, y) {
    if (c !== d || u !== p) {
      var b = h.push(o(h) + "scale(", null, ",", null, ")");
      y.push({ i: b - 4, x: Dt(c, d) }, { i: b - 2, x: Dt(u, p) });
    } else (d !== 1 || p !== 1) && h.push(o(h) + "scale(" + d + "," + p + ")");
  }
  return function(c, u) {
    var d = [], p = [];
    return c = e(c), u = e(u), i(c.translateX, c.translateY, u.translateX, u.translateY, d, p), s(c.rotate, u.rotate, d, p), a(c.skewX, u.skewX, d, p), l(c.scaleX, c.scaleY, u.scaleX, u.scaleY, d, p), c = u = null, function(h) {
      for (var y = -1, b = p.length, m; ++y < b; )
        d[(m = p[y]).i] = m.x(h);
      return d.join("");
    };
  };
}
var r$ = bp(n$, "px, ", "px)", "deg)"), i$ = bp(o$, ", ", ")", ")"), s$ = 1e-12;
function oc(e) {
  return ((e = Math.exp(e)) + 1 / e) / 2;
}
function a$(e) {
  return ((e = Math.exp(e)) - 1 / e) / 2;
}
function l$(e) {
  return ((e = Math.exp(2 * e)) - 1) / (e + 1);
}
const Zr = (function e(t, n, r) {
  function o(i, s) {
    var a = i[0], l = i[1], c = i[2], u = s[0], d = s[1], p = s[2], h = u - a, y = d - l, b = h * h + y * y, m, $;
    if (b < s$)
      $ = Math.log(p / c) / t, m = function(B) {
        return [
          a + B * h,
          l + B * y,
          c * Math.exp(t * B * $)
        ];
      };
    else {
      var S = Math.sqrt(b), E = (p * p - c * c + r * b) / (2 * c * n * S), g = (p * p - c * c - r * b) / (2 * p * n * S), x = Math.log(Math.sqrt(E * E + 1) - E), k = Math.log(Math.sqrt(g * g + 1) - g);
      $ = (k - x) / t, m = function(B) {
        var O = B * $, A = oc(x), R = c / (n * S) * (A * l$(t * O + x) - a$(x));
        return [
          a + R * h,
          l + R * y,
          c * A / oc(t * O + x)
        ];
      };
    }
    return m.duration = $ * 1e3 * t / Math.SQRT2, m;
  }
  return o.rho = function(i) {
    var s = Math.max(1e-3, +i), a = s * s, l = a * a;
    return e(s, a, l);
  }, o;
})(Math.SQRT2, 2, 4);
var io = 0, No = 0, $o = 0, kp = 1e3, wi, Io, bi = 0, Vn = 0, ji = 0, jo = typeof performance == "object" && performance.now ? performance : Date, _p = typeof window == "object" && window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : function(e) {
  setTimeout(e, 17);
};
function zl() {
  return Vn || (_p(u$), Vn = jo.now() + ji);
}
function u$() {
  Vn = 0;
}
function ki() {
  this._call = this._time = this._next = null;
}
ki.prototype = $p.prototype = {
  constructor: ki,
  restart: function(e, t, n) {
    if (typeof e != "function")
      throw new TypeError("callback is not a function");
    n = (n == null ? zl() : +n) + (t == null ? 0 : +t), !this._next && Io !== this && (Io ? Io._next = this : wi = this, Io = this), this._call = e, this._time = n, Wa();
  },
  stop: function() {
    this._call && (this._call = null, this._time = 1 / 0, Wa());
  }
};
function $p(e, t, n) {
  var r = new ki();
  return r.restart(e, t, n), r;
}
function c$() {
  zl(), ++io;
  for (var e = wi, t; e; )
    (t = Vn - e._time) >= 0 && e._call.call(void 0, t), e = e._next;
  --io;
}
function rc() {
  Vn = (bi = jo.now()) + ji, io = No = 0;
  try {
    c$();
  } finally {
    io = 0, f$(), Vn = 0;
  }
}
function d$() {
  var e = jo.now(), t = e - bi;
  t > kp && (ji -= t, bi = e);
}
function f$() {
  for (var e, t = wi, n, r = 1 / 0; t; )
    t._call ? (r > t._time && (r = t._time), e = t, t = t._next) : (n = t._next, t._next = null, t = e ? e._next = n : wi = n);
  Io = e, Wa(r);
}
function Wa(e) {
  if (!io) {
    No && (No = clearTimeout(No));
    var t = e - Vn;
    t > 24 ? (e < 1 / 0 && (No = setTimeout(rc, e - jo.now() - ji)), $o && ($o = clearInterval($o))) : ($o || (bi = jo.now(), $o = setInterval(d$, kp)), io = 1, _p(rc));
  }
}
function ic(e, t, n) {
  var r = new ki();
  return t = t == null ? 0 : +t, r.restart((o) => {
    r.stop(), e(o + t);
  }, t, n), r;
}
var p$ = qi("start", "end", "cancel", "interrupt"), h$ = [], Ep = 0, sc = 1, ja = 2, Jr = 3, ac = 4, Ga = 5, Qr = 6;
function Gi(e, t, n, r, o, i) {
  var s = e.__transition;
  if (!s)
    e.__transition = {};
  else if (n in s)
    return;
  v$(e, n, {
    name: t,
    index: r,
    // For context during callback.
    group: o,
    // For context during callback.
    on: p$,
    tween: h$,
    time: i.time,
    delay: i.delay,
    duration: i.duration,
    ease: i.ease,
    timer: null,
    state: Ep
  });
}
function Fl(e, t) {
  var n = Mt(e, t);
  if (n.state > Ep)
    throw new Error("too late; already scheduled");
  return n;
}
function Wt(e, t) {
  var n = Mt(e, t);
  if (n.state > Jr)
    throw new Error("too late; already running");
  return n;
}
function Mt(e, t) {
  var n = e.__transition;
  if (!n || !(n = n[t]))
    throw new Error("transition not found");
  return n;
}
function v$(e, t, n) {
  var r = e.__transition, o;
  r[t] = n, n.timer = $p(i, 0, n.time);
  function i(c) {
    n.state = sc, n.timer.restart(s, n.delay, n.time), n.delay <= c && s(c - n.delay);
  }
  function s(c) {
    var u, d, p, h;
    if (n.state !== sc)
      return l();
    for (u in r)
      if (h = r[u], h.name === n.name) {
        if (h.state === Jr)
          return ic(s);
        h.state === ac ? (h.state = Qr, h.timer.stop(), h.on.call("interrupt", e, e.__data__, h.index, h.group), delete r[u]) : +u < t && (h.state = Qr, h.timer.stop(), h.on.call("cancel", e, e.__data__, h.index, h.group), delete r[u]);
      }
    if (ic(function() {
      n.state === Jr && (n.state = ac, n.timer.restart(a, n.delay, n.time), a(c));
    }), n.state = ja, n.on.call("start", e, e.__data__, n.index, n.group), n.state === ja) {
      for (n.state = Jr, o = new Array(p = n.tween.length), u = 0, d = -1; u < p; ++u)
        (h = n.tween[u].value.call(e, e.__data__, n.index, n.group)) && (o[++d] = h);
      o.length = d + 1;
    }
  }
  function a(c) {
    for (var u = c < n.duration ? n.ease.call(null, c / n.duration) : (n.timer.restart(l), n.state = Ga, 1), d = -1, p = o.length; ++d < p; )
      o[d].call(e, u);
    n.state === Ga && (n.on.call("end", e, e.__data__, n.index, n.group), l());
  }
  function l() {
    n.state = Qr, n.timer.stop(), delete r[t];
    for (var c in r)
      return;
    delete e.__transition;
  }
}
function ei(e, t) {
  var n = e.__transition, r, o, i = !0, s;
  if (n) {
    t = t == null ? null : t + "";
    for (s in n) {
      if ((r = n[s]).name !== t) {
        i = !1;
        continue;
      }
      o = r.state > ja && r.state < Ga, r.state = Qr, r.timer.stop(), r.on.call(o ? "interrupt" : "cancel", e, e.__data__, r.index, r.group), delete n[s];
    }
    i && delete e.__transition;
  }
}
function g$(e) {
  return this.each(function() {
    ei(this, e);
  });
}
function m$(e, t) {
  var n, r;
  return function() {
    var o = Wt(this, e), i = o.tween;
    if (i !== n) {
      r = n = i;
      for (var s = 0, a = r.length; s < a; ++s)
        if (r[s].name === t) {
          r = r.slice(), r.splice(s, 1);
          break;
        }
    }
    o.tween = r;
  };
}
function y$(e, t, n) {
  var r, o;
  if (typeof n != "function")
    throw new Error();
  return function() {
    var i = Wt(this, e), s = i.tween;
    if (s !== r) {
      o = (r = s).slice();
      for (var a = { name: t, value: n }, l = 0, c = o.length; l < c; ++l)
        if (o[l].name === t) {
          o[l] = a;
          break;
        }
      l === c && o.push(a);
    }
    i.tween = o;
  };
}
function w$(e, t) {
  var n = this._id;
  if (e += "", arguments.length < 2) {
    for (var r = Mt(this.node(), n).tween, o = 0, i = r.length, s; o < i; ++o)
      if ((s = r[o]).name === e)
        return s.value;
    return null;
  }
  return this.each((t == null ? m$ : y$)(n, e, t));
}
function Hl(e, t, n) {
  var r = e._id;
  return e.each(function() {
    var o = Wt(this, r);
    (o.value || (o.value = {}))[t] = n.apply(this, arguments);
  }), function(o) {
    return Mt(o, r).value[t];
  };
}
function xp(e, t) {
  var n;
  return (typeof t == "number" ? Dt : t instanceof Bn ? yi : (n = Bn(t)) ? (t = n, yi) : yp)(e, t);
}
function b$(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function k$(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function _$(e, t, n) {
  var r, o = n + "", i;
  return function() {
    var s = this.getAttribute(e);
    return s === o ? null : s === r ? i : i = t(r = s, n);
  };
}
function $$(e, t, n) {
  var r, o = n + "", i;
  return function() {
    var s = this.getAttributeNS(e.space, e.local);
    return s === o ? null : s === r ? i : i = t(r = s, n);
  };
}
function E$(e, t, n) {
  var r, o, i;
  return function() {
    var s, a = n(this), l;
    return a == null ? void this.removeAttribute(e) : (s = this.getAttribute(e), l = a + "", s === l ? null : s === r && l === o ? i : (o = l, i = t(r = s, a)));
  };
}
function x$(e, t, n) {
  var r, o, i;
  return function() {
    var s, a = n(this), l;
    return a == null ? void this.removeAttributeNS(e.space, e.local) : (s = this.getAttributeNS(e.space, e.local), l = a + "", s === l ? null : s === r && l === o ? i : (o = l, i = t(r = s, a)));
  };
}
function C$(e, t) {
  var n = Wi(e), r = n === "transform" ? i$ : xp;
  return this.attrTween(e, typeof t == "function" ? (n.local ? x$ : E$)(n, r, Hl(this, "attr." + e, t)) : t == null ? (n.local ? k$ : b$)(n) : (n.local ? $$ : _$)(n, r, t));
}
function S$(e, t) {
  return function(n) {
    this.setAttribute(e, t.call(this, n));
  };
}
function N$(e, t) {
  return function(n) {
    this.setAttributeNS(e.space, e.local, t.call(this, n));
  };
}
function I$(e, t) {
  var n, r;
  function o() {
    var i = t.apply(this, arguments);
    return i !== r && (n = (r = i) && N$(e, i)), n;
  }
  return o._value = t, o;
}
function T$(e, t) {
  var n, r;
  function o() {
    var i = t.apply(this, arguments);
    return i !== r && (n = (r = i) && S$(e, i)), n;
  }
  return o._value = t, o;
}
function M$(e, t) {
  var n = "attr." + e;
  if (arguments.length < 2)
    return (n = this.tween(n)) && n._value;
  if (t == null)
    return this.tween(n, null);
  if (typeof t != "function")
    throw new Error();
  var r = Wi(e);
  return this.tween(n, (r.local ? I$ : T$)(r, t));
}
function O$(e, t) {
  return function() {
    Fl(this, e).delay = +t.apply(this, arguments);
  };
}
function A$(e, t) {
  return t = +t, function() {
    Fl(this, e).delay = t;
  };
}
function R$(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? O$ : A$)(t, e)) : Mt(this.node(), t).delay;
}
function D$(e, t) {
  return function() {
    Wt(this, e).duration = +t.apply(this, arguments);
  };
}
function P$(e, t) {
  return t = +t, function() {
    Wt(this, e).duration = t;
  };
}
function L$(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? D$ : P$)(t, e)) : Mt(this.node(), t).duration;
}
function B$(e, t) {
  if (typeof t != "function")
    throw new Error();
  return function() {
    Wt(this, e).ease = t;
  };
}
function V$(e) {
  var t = this._id;
  return arguments.length ? this.each(B$(t, e)) : Mt(this.node(), t).ease;
}
function z$(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    if (typeof n != "function")
      throw new Error();
    Wt(this, e).ease = n;
  };
}
function F$(e) {
  if (typeof e != "function")
    throw new Error();
  return this.each(z$(this._id, e));
}
function H$(e) {
  typeof e != "function" && (e = op(e));
  for (var t = this._groups, n = t.length, r = new Array(n), o = 0; o < n; ++o)
    for (var i = t[o], s = i.length, a = r[o] = [], l, c = 0; c < s; ++c)
      (l = i[c]) && e.call(l, l.__data__, c, i) && a.push(l);
  return new on(r, this._parents, this._name, this._id);
}
function U$(e) {
  if (e._id !== this._id)
    throw new Error();
  for (var t = this._groups, n = e._groups, r = t.length, o = n.length, i = Math.min(r, o), s = new Array(r), a = 0; a < i; ++a)
    for (var l = t[a], c = n[a], u = l.length, d = s[a] = new Array(u), p, h = 0; h < u; ++h)
      (p = l[h] || c[h]) && (d[h] = p);
  for (; a < r; ++a)
    s[a] = t[a];
  return new on(s, this._parents, this._name, this._id);
}
function q$(e) {
  return (e + "").trim().split(/^|\s+/).every(function(t) {
    var n = t.indexOf(".");
    return n >= 0 && (t = t.slice(0, n)), !t || t === "start";
  });
}
function W$(e, t, n) {
  var r, o, i = q$(t) ? Fl : Wt;
  return function() {
    var s = i(this, e), a = s.on;
    a !== r && (o = (r = a).copy()).on(t, n), s.on = o;
  };
}
function j$(e, t) {
  var n = this._id;
  return arguments.length < 2 ? Mt(this.node(), n).on.on(e) : this.each(W$(n, e, t));
}
function G$(e) {
  return function() {
    var t = this.parentNode;
    for (var n in this.__transition)
      if (+n !== e)
        return;
    t && t.removeChild(this);
  };
}
function Y$() {
  return this.on("end.remove", G$(this._id));
}
function X$(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = Pl(e));
  for (var r = this._groups, o = r.length, i = new Array(o), s = 0; s < o; ++s)
    for (var a = r[s], l = a.length, c = i[s] = new Array(l), u, d, p = 0; p < l; ++p)
      (u = a[p]) && (d = e.call(u, u.__data__, p, a)) && ("__data__" in u && (d.__data__ = u.__data__), c[p] = d, Gi(c[p], t, n, p, c, Mt(u, n)));
  return new on(i, this._parents, t, n);
}
function K$(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = np(e));
  for (var r = this._groups, o = r.length, i = [], s = [], a = 0; a < o; ++a)
    for (var l = r[a], c = l.length, u, d = 0; d < c; ++d)
      if (u = l[d]) {
        for (var p = e.call(u, u.__data__, d, l), h, y = Mt(u, n), b = 0, m = p.length; b < m; ++b)
          (h = p[b]) && Gi(h, t, n, b, p, y);
        i.push(p), s.push(u);
      }
  return new on(i, s, t, n);
}
var Z$ = sr.prototype.constructor;
function J$() {
  return new Z$(this._groups, this._parents);
}
function Q$(e, t) {
  var n, r, o;
  return function() {
    var i = ro(this, e), s = (this.style.removeProperty(e), ro(this, e));
    return i === s ? null : i === n && s === r ? o : o = t(n = i, r = s);
  };
}
function Cp(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function eE(e, t, n) {
  var r, o = n + "", i;
  return function() {
    var s = ro(this, e);
    return s === o ? null : s === r ? i : i = t(r = s, n);
  };
}
function tE(e, t, n) {
  var r, o, i;
  return function() {
    var s = ro(this, e), a = n(this), l = a + "";
    return a == null && (l = a = (this.style.removeProperty(e), ro(this, e))), s === l ? null : s === r && l === o ? i : (o = l, i = t(r = s, a));
  };
}
function nE(e, t) {
  var n, r, o, i = "style." + t, s = "end." + i, a;
  return function() {
    var l = Wt(this, e), c = l.on, u = l.value[i] == null ? a || (a = Cp(t)) : void 0;
    (c !== n || o !== u) && (r = (n = c).copy()).on(s, o = u), l.on = r;
  };
}
function oE(e, t, n) {
  var r = (e += "") == "transform" ? r$ : xp;
  return t == null ? this.styleTween(e, Q$(e, r)).on("end.style." + e, Cp(e)) : typeof t == "function" ? this.styleTween(e, tE(e, r, Hl(this, "style." + e, t))).each(nE(this._id, e)) : this.styleTween(e, eE(e, r, t), n).on("end.style." + e, null);
}
function rE(e, t, n) {
  return function(r) {
    this.style.setProperty(e, t.call(this, r), n);
  };
}
function iE(e, t, n) {
  var r, o;
  function i() {
    var s = t.apply(this, arguments);
    return s !== o && (r = (o = s) && rE(e, s, n)), r;
  }
  return i._value = t, i;
}
function sE(e, t, n) {
  var r = "style." + (e += "");
  if (arguments.length < 2)
    return (r = this.tween(r)) && r._value;
  if (t == null)
    return this.tween(r, null);
  if (typeof t != "function")
    throw new Error();
  return this.tween(r, iE(e, t, n ?? ""));
}
function aE(e) {
  return function() {
    this.textContent = e;
  };
}
function lE(e) {
  return function() {
    var t = e(this);
    this.textContent = t ?? "";
  };
}
function uE(e) {
  return this.tween("text", typeof e == "function" ? lE(Hl(this, "text", e)) : aE(e == null ? "" : e + ""));
}
function cE(e) {
  return function(t) {
    this.textContent = e.call(this, t);
  };
}
function dE(e) {
  var t, n;
  function r() {
    var o = e.apply(this, arguments);
    return o !== n && (t = (n = o) && cE(o)), t;
  }
  return r._value = e, r;
}
function fE(e) {
  var t = "text";
  if (arguments.length < 1)
    return (t = this.tween(t)) && t._value;
  if (e == null)
    return this.tween(t, null);
  if (typeof e != "function")
    throw new Error();
  return this.tween(t, dE(e));
}
function pE() {
  for (var e = this._name, t = this._id, n = Sp(), r = this._groups, o = r.length, i = 0; i < o; ++i)
    for (var s = r[i], a = s.length, l, c = 0; c < a; ++c)
      if (l = s[c]) {
        var u = Mt(l, t);
        Gi(l, e, n, c, s, {
          time: u.time + u.delay + u.duration,
          delay: 0,
          duration: u.duration,
          ease: u.ease
        });
      }
  return new on(r, this._parents, e, n);
}
function hE() {
  var e, t, n = this, r = n._id, o = n.size();
  return new Promise(function(i, s) {
    var a = { value: s }, l = { value: function() {
      --o === 0 && i();
    } };
    n.each(function() {
      var c = Wt(this, r), u = c.on;
      u !== e && (t = (e = u).copy(), t._.cancel.push(a), t._.interrupt.push(a), t._.end.push(l)), c.on = t;
    }), o === 0 && i();
  });
}
var vE = 0;
function on(e, t, n, r) {
  this._groups = e, this._parents = t, this._name = n, this._id = r;
}
function Sp() {
  return ++vE;
}
var Yt = sr.prototype;
on.prototype = {
  constructor: on,
  select: X$,
  selectAll: K$,
  selectChild: Yt.selectChild,
  selectChildren: Yt.selectChildren,
  filter: H$,
  merge: U$,
  selection: J$,
  transition: pE,
  call: Yt.call,
  nodes: Yt.nodes,
  node: Yt.node,
  size: Yt.size,
  empty: Yt.empty,
  each: Yt.each,
  on: j$,
  attr: C$,
  attrTween: M$,
  style: oE,
  styleTween: sE,
  text: uE,
  textTween: fE,
  remove: Y$,
  tween: w$,
  delay: R$,
  duration: L$,
  ease: V$,
  easeVarying: F$,
  end: hE,
  [Symbol.iterator]: Yt[Symbol.iterator]
};
function gE(e) {
  return ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
}
var mE = {
  time: null,
  // Set on use.
  delay: 0,
  duration: 250,
  ease: gE
};
function yE(e, t) {
  for (var n; !(n = e.__transition) || !(n = n[t]); )
    if (!(e = e.parentNode))
      throw new Error(`transition ${t} not found`);
  return n;
}
function wE(e) {
  var t, n;
  e instanceof on ? (t = e._id, e = e._name) : (t = Sp(), (n = mE).time = zl(), e = e == null ? null : e + "");
  for (var r = this._groups, o = r.length, i = 0; i < o; ++i)
    for (var s = r[i], a = s.length, l, c = 0; c < a; ++c)
      (l = s[c]) && Gi(l, e, t, c, s, n || yE(l, t));
  return new on(r, this._parents, e, t);
}
sr.prototype.interrupt = g$;
sr.prototype.transition = wE;
const Rr = (e) => () => e;
function bE(e, {
  sourceEvent: t,
  target: n,
  transform: r,
  dispatch: o
}) {
  Object.defineProperties(this, {
    type: { value: e, enumerable: !0, configurable: !0 },
    sourceEvent: { value: t, enumerable: !0, configurable: !0 },
    target: { value: n, enumerable: !0, configurable: !0 },
    transform: { value: r, enumerable: !0, configurable: !0 },
    _: { value: o }
  });
}
function Zt(e, t, n) {
  this.k = e, this.x = t, this.y = n;
}
Zt.prototype = {
  constructor: Zt,
  scale: function(e) {
    return e === 1 ? this : new Zt(this.k * e, this.x, this.y);
  },
  translate: function(e, t) {
    return e === 0 & t === 0 ? this : new Zt(this.k, this.x + this.k * e, this.y + this.k * t);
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
var so = new Zt(1, 0, 0);
Zt.prototype;
function Ss(e) {
  e.stopImmediatePropagation();
}
function Eo(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function kE(e) {
  return (!e.ctrlKey || e.type === "wheel") && !e.button;
}
function _E() {
  var e = this;
  return e instanceof SVGElement ? (e = e.ownerSVGElement || e, e.hasAttribute("viewBox") ? (e = e.viewBox.baseVal, [[e.x, e.y], [e.x + e.width, e.y + e.height]]) : [[0, 0], [e.width.baseVal.value, e.height.baseVal.value]]) : [[0, 0], [e.clientWidth, e.clientHeight]];
}
function lc() {
  return this.__zoom || so;
}
function $E(e) {
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * (e.ctrlKey ? 10 : 1);
}
function EE() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function xE(e, t, n) {
  var r = e.invertX(t[0][0]) - n[0][0], o = e.invertX(t[1][0]) - n[1][0], i = e.invertY(t[0][1]) - n[0][1], s = e.invertY(t[1][1]) - n[1][1];
  return e.translate(
    o > r ? (r + o) / 2 : Math.min(0, r) || Math.max(0, o),
    s > i ? (i + s) / 2 : Math.min(0, i) || Math.max(0, s)
  );
}
function CE() {
  var e = kE, t = _E, n = xE, r = $E, o = EE, i = [0, 1 / 0], s = [[-1 / 0, -1 / 0], [1 / 0, 1 / 0]], a = 250, l = Zr, c = qi("start", "zoom", "end"), u, d, p, h = 500, y = 150, b = 0, m = 10;
  function $(_) {
    _.property("__zoom", lc).on("wheel.zoom", O, { passive: !1 }).on("mousedown.zoom", A).on("dblclick.zoom", R).filter(o).on("touchstart.zoom", D).on("touchmove.zoom", T).on("touchend.zoom touchcancel.zoom", H).style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  $.transform = function(_, I, C, L) {
    var V = _.selection ? _.selection() : _;
    V.property("__zoom", lc), _ !== V ? x(_, I, C, L) : V.interrupt().each(function() {
      k(this, arguments).event(L).start().zoom(null, typeof I == "function" ? I.apply(this, arguments) : I).end();
    });
  }, $.scaleBy = function(_, I, C, L) {
    $.scaleTo(_, function() {
      var V = this.__zoom.k, q = typeof I == "function" ? I.apply(this, arguments) : I;
      return V * q;
    }, C, L);
  }, $.scaleTo = function(_, I, C, L) {
    $.transform(_, function() {
      var V = t.apply(this, arguments), q = this.__zoom, J = C == null ? g(V) : typeof C == "function" ? C.apply(this, arguments) : C, ie = q.invert(J), fe = typeof I == "function" ? I.apply(this, arguments) : I;
      return n(E(S(q, fe), J, ie), V, s);
    }, C, L);
  }, $.translateBy = function(_, I, C, L) {
    $.transform(_, function() {
      return n(this.__zoom.translate(
        typeof I == "function" ? I.apply(this, arguments) : I,
        typeof C == "function" ? C.apply(this, arguments) : C
      ), t.apply(this, arguments), s);
    }, null, L);
  }, $.translateTo = function(_, I, C, L, V) {
    $.transform(_, function() {
      var q = t.apply(this, arguments), J = this.__zoom, ie = L == null ? g(q) : typeof L == "function" ? L.apply(this, arguments) : L;
      return n(so.translate(ie[0], ie[1]).scale(J.k).translate(
        typeof I == "function" ? -I.apply(this, arguments) : -I,
        typeof C == "function" ? -C.apply(this, arguments) : -C
      ), q, s);
    }, L, V);
  };
  function S(_, I) {
    return I = Math.max(i[0], Math.min(i[1], I)), I === _.k ? _ : new Zt(I, _.x, _.y);
  }
  function E(_, I, C) {
    var L = I[0] - C[0] * _.k, V = I[1] - C[1] * _.k;
    return L === _.x && V === _.y ? _ : new Zt(_.k, L, V);
  }
  function g(_) {
    return [(+_[0][0] + +_[1][0]) / 2, (+_[0][1] + +_[1][1]) / 2];
  }
  function x(_, I, C, L) {
    _.on("start.zoom", function() {
      k(this, arguments).event(L).start();
    }).on("interrupt.zoom end.zoom", function() {
      k(this, arguments).event(L).end();
    }).tween("zoom", function() {
      var V = this, q = arguments, J = k(V, q).event(L), ie = t.apply(V, q), fe = C == null ? g(ie) : typeof C == "function" ? C.apply(V, q) : C, Z = Math.max(ie[1][0] - ie[0][0], ie[1][1] - ie[0][1]), ee = V.__zoom, te = typeof I == "function" ? I.apply(V, q) : I, Y = l(ee.invert(fe).concat(Z / ee.k), te.invert(fe).concat(Z / te.k));
      return function(G) {
        if (G === 1)
          G = te;
        else {
          var U = Y(G), le = Z / U[2];
          G = new Zt(le, fe[0] - U[0] * le, fe[1] - U[1] * le);
        }
        J.zoom(null, G);
      };
    });
  }
  function k(_, I, C) {
    return !C && _.__zooming || new B(_, I);
  }
  function B(_, I) {
    this.that = _, this.args = I, this.active = 0, this.sourceEvent = null, this.extent = t.apply(_, I), this.taps = 0;
  }
  B.prototype = {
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
      var I = xt(this.that).datum();
      c.call(
        _,
        this.that,
        new bE(_, {
          sourceEvent: this.sourceEvent,
          target: $,
          transform: this.that.__zoom,
          dispatch: c
        }),
        I
      );
    }
  };
  function O(_, ...I) {
    if (!e.apply(this, arguments))
      return;
    var C = k(this, I).event(_), L = this.__zoom, V = Math.max(i[0], Math.min(i[1], L.k * Math.pow(2, r.apply(this, arguments)))), q = At(_);
    if (C.wheel)
      (C.mouse[0][0] !== q[0] || C.mouse[0][1] !== q[1]) && (C.mouse[1] = L.invert(C.mouse[0] = q)), clearTimeout(C.wheel);
    else {
      if (L.k === V)
        return;
      C.mouse = [q, L.invert(q)], ei(this), C.start();
    }
    Eo(_), C.wheel = setTimeout(J, y), C.zoom("mouse", n(E(S(L, V), C.mouse[0], C.mouse[1]), C.extent, s));
    function J() {
      C.wheel = null, C.end();
    }
  }
  function A(_, ...I) {
    if (p || !e.apply(this, arguments))
      return;
    var C = _.currentTarget, L = k(this, I, !0).event(_), V = xt(_.view).on("mousemove.zoom", fe, !0).on("mouseup.zoom", Z, !0), q = At(_, C), J = _.clientX, ie = _.clientY;
    pp(_.view), Ss(_), L.mouse = [q, this.__zoom.invert(q)], ei(this), L.start();
    function fe(ee) {
      if (Eo(ee), !L.moved) {
        var te = ee.clientX - J, Y = ee.clientY - ie;
        L.moved = te * te + Y * Y > b;
      }
      L.event(ee).zoom("mouse", n(E(L.that.__zoom, L.mouse[0] = At(ee, C), L.mouse[1]), L.extent, s));
    }
    function Z(ee) {
      V.on("mousemove.zoom mouseup.zoom", null), hp(ee.view, L.moved), Eo(ee), L.event(ee).end();
    }
  }
  function R(_, ...I) {
    if (e.apply(this, arguments)) {
      var C = this.__zoom, L = At(_.changedTouches ? _.changedTouches[0] : _, this), V = C.invert(L), q = C.k * (_.shiftKey ? 0.5 : 2), J = n(E(S(C, q), L, V), t.apply(this, I), s);
      Eo(_), a > 0 ? xt(this).transition().duration(a).call(x, J, L, _) : xt(this).call($.transform, J, L, _);
    }
  }
  function D(_, ...I) {
    if (e.apply(this, arguments)) {
      var C = _.touches, L = C.length, V = k(this, I, _.changedTouches.length === L).event(_), q, J, ie, fe;
      for (Ss(_), J = 0; J < L; ++J)
        ie = C[J], fe = At(ie, this), fe = [fe, this.__zoom.invert(fe), ie.identifier], V.touch0 ? !V.touch1 && V.touch0[2] !== fe[2] && (V.touch1 = fe, V.taps = 0) : (V.touch0 = fe, q = !0, V.taps = 1 + !!u);
      u && (u = clearTimeout(u)), q && (V.taps < 2 && (d = fe[0], u = setTimeout(function() {
        u = null;
      }, h)), ei(this), V.start());
    }
  }
  function T(_, ...I) {
    if (this.__zooming) {
      var C = k(this, I).event(_), L = _.changedTouches, V = L.length, q, J, ie, fe;
      for (Eo(_), q = 0; q < V; ++q)
        J = L[q], ie = At(J, this), C.touch0 && C.touch0[2] === J.identifier ? C.touch0[0] = ie : C.touch1 && C.touch1[2] === J.identifier && (C.touch1[0] = ie);
      if (J = C.that.__zoom, C.touch1) {
        var Z = C.touch0[0], ee = C.touch0[1], te = C.touch1[0], Y = C.touch1[1], G = (G = te[0] - Z[0]) * G + (G = te[1] - Z[1]) * G, U = (U = Y[0] - ee[0]) * U + (U = Y[1] - ee[1]) * U;
        J = S(J, Math.sqrt(G / U)), ie = [(Z[0] + te[0]) / 2, (Z[1] + te[1]) / 2], fe = [(ee[0] + Y[0]) / 2, (ee[1] + Y[1]) / 2];
      } else if (C.touch0)
        ie = C.touch0[0], fe = C.touch0[1];
      else
        return;
      C.zoom("touch", n(E(J, ie, fe), C.extent, s));
    }
  }
  function H(_, ...I) {
    if (this.__zooming) {
      var C = k(this, I).event(_), L = _.changedTouches, V = L.length, q, J;
      for (Ss(_), p && clearTimeout(p), p = setTimeout(function() {
        p = null;
      }, h), q = 0; q < V; ++q)
        J = L[q], C.touch0 && C.touch0[2] === J.identifier ? delete C.touch0 : C.touch1 && C.touch1[2] === J.identifier && delete C.touch1;
      if (C.touch1 && !C.touch0 && (C.touch0 = C.touch1, delete C.touch1), C.touch0)
        C.touch0[1] = this.__zoom.invert(C.touch0[0]);
      else if (C.end(), C.taps === 2 && (J = At(J, this), Math.hypot(d[0] - J[0], d[1] - J[1]) < m)) {
        var ie = xt(this).on("dblclick.zoom");
        ie && ie.apply(this, arguments);
      }
    }
  }
  return $.wheelDelta = function(_) {
    return arguments.length ? (r = typeof _ == "function" ? _ : Rr(+_), $) : r;
  }, $.filter = function(_) {
    return arguments.length ? (e = typeof _ == "function" ? _ : Rr(!!_), $) : e;
  }, $.touchable = function(_) {
    return arguments.length ? (o = typeof _ == "function" ? _ : Rr(!!_), $) : o;
  }, $.extent = function(_) {
    return arguments.length ? (t = typeof _ == "function" ? _ : Rr([[+_[0][0], +_[0][1]], [+_[1][0], +_[1][1]]]), $) : t;
  }, $.scaleExtent = function(_) {
    return arguments.length ? (i[0] = +_[0], i[1] = +_[1], $) : [i[0], i[1]];
  }, $.translateExtent = function(_) {
    return arguments.length ? (s[0][0] = +_[0][0], s[1][0] = +_[1][0], s[0][1] = +_[0][1], s[1][1] = +_[1][1], $) : [[s[0][0], s[0][1]], [s[1][0], s[1][1]]];
  }, $.constrain = function(_) {
    return arguments.length ? (n = _, $) : n;
  }, $.duration = function(_) {
    return arguments.length ? (a = +_, $) : a;
  }, $.interpolate = function(_) {
    return arguments.length ? (l = _, $) : l;
  }, $.on = function() {
    var _ = c.on.apply(c, arguments);
    return _ === c ? $ : _;
  }, $.clickDistance = function(_) {
    return arguments.length ? (b = (_ = +_) * _, $) : Math.sqrt(b);
  }, $.tapDistance = function(_) {
    return arguments.length ? (m = +_, $) : m;
  }, $;
}
var ke = /* @__PURE__ */ ((e) => (e.Left = "left", e.Top = "top", e.Right = "right", e.Bottom = "bottom", e))(ke || {}), Ul = /* @__PURE__ */ ((e) => (e.Partial = "partial", e.Full = "full", e))(Ul || {}), Nn = /* @__PURE__ */ ((e) => (e.Bezier = "default", e.SimpleBezier = "simple-bezier", e.Straight = "straight", e.Step = "step", e.SmoothStep = "smoothstep", e))(Nn || {}), kn = /* @__PURE__ */ ((e) => (e.Strict = "strict", e.Loose = "loose", e))(kn || {}), _i = /* @__PURE__ */ ((e) => (e.Arrow = "arrow", e.ArrowClosed = "arrowclosed", e))(_i || {}), Po = /* @__PURE__ */ ((e) => (e.Free = "free", e.Vertical = "vertical", e.Horizontal = "horizontal", e))(Po || {}), Np = /* @__PURE__ */ ((e) => (e.TopLeft = "top-left", e.TopCenter = "top-center", e.TopRight = "top-right", e.BottomLeft = "bottom-left", e.BottomCenter = "bottom-center", e.BottomRight = "bottom-right", e))(Np || {});
const SE = ["INPUT", "SELECT", "TEXTAREA"], NE = typeof document < "u" ? document : null;
function Ya(e) {
  var t, n;
  const r = ((n = (t = e.composedPath) == null ? void 0 : t.call(e)) == null ? void 0 : n[0]) || e.target, o = typeof r?.hasAttribute == "function" ? r.hasAttribute("contenteditable") : !1, i = typeof r?.closest == "function" ? r.closest(".nokey") : null;
  return SE.includes(r?.nodeName) || o || !!i;
}
function IE(e) {
  return e.ctrlKey || e.metaKey || e.shiftKey || e.altKey;
}
function uc(e, t, n, r) {
  const o = t.replace("+", `
`).replace(`

`, `
+`).split(`
`).map((s) => s.trim().toLowerCase());
  if (o.length === 1)
    return e.toLowerCase() === t.toLowerCase();
  r || n.add(e.toLowerCase());
  const i = o.every(
    (s, a) => n.has(s) && Array.from(n.values())[a] === o[a]
  );
  return r && n.delete(e.toLowerCase()), i;
}
function TE(e, t) {
  return (n) => {
    if (!n.code && !n.key)
      return !1;
    const r = ME(n.code, e);
    return Array.isArray(e) ? e.some((o) => uc(n[r], o, t, n.type === "keyup")) : uc(n[r], e, t, n.type === "keyup");
  };
}
function ME(e, t) {
  return t.includes(e) ? "code" : "key";
}
function Lo(e, t) {
  const n = j(() => Pe(t?.target) ?? NE), r = ht(Pe(e) === !0);
  let o = !1;
  const i = /* @__PURE__ */ new Set();
  let s = l(Pe(e));
  Ie(
    () => Pe(e),
    (c, u) => {
      typeof u == "boolean" && typeof c != "boolean" && a(), s = l(c);
    },
    {
      immediate: !0
    }
  ), ep(["blur", "contextmenu"], a), Wu(
    (...c) => s(...c),
    (c) => {
      var u, d;
      const p = Pe(t?.actInsideInputWithModifier) ?? !0, h = Pe(t?.preventDefault) ?? !1;
      if (o = IE(c), (!o || o && !p) && Ya(c))
        return;
      const b = ((d = (u = c.composedPath) == null ? void 0 : u.call(c)) == null ? void 0 : d[0]) || c.target, m = b?.nodeName === "BUTTON" || b?.nodeName === "A";
      !h && (o || !m) && c.preventDefault(), r.value = !0;
    },
    { eventName: "keydown", target: n }
  ), Wu(
    (...c) => s(...c),
    (c) => {
      const u = Pe(t?.actInsideInputWithModifier) ?? !0;
      if (r.value) {
        if ((!o || o && !u) && Ya(c))
          return;
        o = !1, r.value = !1;
      }
    },
    { eventName: "keyup", target: n }
  );
  function a() {
    o = !1, i.clear(), r.value = Pe(e) === !0;
  }
  function l(c) {
    return c === null ? (a(), () => !1) : typeof c == "boolean" ? (a(), r.value = c, () => !1) : Array.isArray(c) || typeof c == "string" ? TE(c, i) : c;
  }
  return r;
}
const Ip = "vue-flow__node-desc", Tp = "vue-flow__edge-desc", OE = "vue-flow__aria-live", Mp = ["Enter", " ", "Escape"], Qn = {
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 }
};
function $i(e) {
  return {
    ...e.computedPosition || { x: 0, y: 0 },
    width: e.dimensions.width || 0,
    height: e.dimensions.height || 0
  };
}
function Ei(e, t) {
  const n = Math.max(0, Math.min(e.x + e.width, t.x + t.width) - Math.max(e.x, t.x)), r = Math.max(0, Math.min(e.y + e.height, t.y + t.height) - Math.max(e.y, t.y));
  return Math.ceil(n * r);
}
function Yi(e) {
  return {
    width: e.offsetWidth,
    height: e.offsetHeight
  };
}
function rn(e, t = 0, n = 1) {
  return Math.min(Math.max(e, t), n);
}
function Op(e, t) {
  return {
    x: rn(e.x, t[0][0], t[1][0]),
    y: rn(e.y, t[0][1], t[1][1])
  };
}
function cc(e) {
  const t = e.getRootNode();
  return "elementFromPoint" in t ? t : window.document;
}
function _n(e) {
  return e && typeof e == "object" && "id" in e && "source" in e && "target" in e;
}
function Rn(e) {
  return e && typeof e == "object" && "id" in e && "position" in e && !_n(e);
}
function To(e) {
  return Rn(e) && "computedPosition" in e;
}
function Dr(e) {
  return !Number.isNaN(e) && Number.isFinite(e);
}
function AE(e) {
  return Dr(e.width) && Dr(e.height) && Dr(e.x) && Dr(e.y);
}
function RE(e, t, n) {
  const r = {
    id: e.id.toString(),
    type: e.type ?? "default",
    dimensions: pt({
      width: 0,
      height: 0
    }),
    computedPosition: pt({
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
    data: Ke(e.data) ? e.data : {},
    events: pt(Ke(e.events) ? e.events : {})
  };
  return Object.assign(t ?? r, e, { id: e.id.toString(), parentNode: n });
}
function Ap(e, t, n) {
  var r, o;
  const i = {
    id: e.id.toString(),
    type: e.type ?? t?.type ?? "default",
    source: e.source.toString(),
    target: e.target.toString(),
    sourceHandle: (r = e.sourceHandle) == null ? void 0 : r.toString(),
    targetHandle: (o = e.targetHandle) == null ? void 0 : o.toString(),
    updatable: e.updatable ?? n?.updatable,
    selectable: e.selectable ?? n?.selectable,
    focusable: e.focusable ?? n?.focusable,
    data: Ke(e.data) ? e.data : {},
    events: pt(Ke(e.events) ? e.events : {}),
    label: e.label ?? "",
    interactionWidth: e.interactionWidth ?? n?.interactionWidth,
    ...n ?? {}
  };
  return Object.assign(t ?? i, e, { id: e.id.toString() });
}
function Rp(e, t, n, r) {
  const o = typeof e == "string" ? e : e.id, i = /* @__PURE__ */ new Set(), s = r === "source" ? "target" : "source";
  for (const a of n)
    a[s] === o && i.add(a[r]);
  return t.filter((a) => i.has(a.id));
}
function DE(...e) {
  if (e.length === 3) {
    const [i, s, a] = e;
    return Rp(i, s, a, "target");
  }
  const [t, n] = e, r = typeof t == "string" ? t : t.id;
  return n.filter((i) => _n(i) && i.source === r).map((i) => n.find((s) => Rn(s) && s.id === i.target));
}
function PE(...e) {
  if (e.length === 3) {
    const [i, s, a] = e;
    return Rp(i, s, a, "source");
  }
  const [t, n] = e, r = typeof t == "string" ? t : t.id;
  return n.filter((i) => _n(i) && i.target === r).map((i) => n.find((s) => Rn(s) && s.id === i.source));
}
function Dp({ source: e, sourceHandle: t, target: n, targetHandle: r }) {
  return `vueflow__edge-${e}${t ?? ""}-${n}${r ?? ""}`;
}
function LE(e, t) {
  return t.some(
    (n) => _n(n) && n.source === e.source && n.target === e.target && (n.sourceHandle === e.sourceHandle || !n.sourceHandle && !e.sourceHandle) && (n.targetHandle === e.targetHandle || !n.targetHandle && !e.targetHandle)
  );
}
function Go({ x: e, y: t }, { x: n, y: r, zoom: o }) {
  return {
    x: e * o + n,
    y: t * o + r
  };
}
function Yo({ x: e, y: t }, { x: n, y: r, zoom: o }, i = !1, s = [1, 1]) {
  const a = {
    x: (e - n) / o,
    y: (t - r) / o
  };
  return i ? Xi(a, s) : a;
}
function Pp(e, t) {
  return {
    x: Math.min(e.x, t.x),
    y: Math.min(e.y, t.y),
    x2: Math.max(e.x2, t.x2),
    y2: Math.max(e.y2, t.y2)
  };
}
function xi({ x: e, y: t, width: n, height: r }) {
  return {
    x: e,
    y: t,
    x2: e + n,
    y2: t + r
  };
}
function Lp({ x: e, y: t, x2: n, y2: r }) {
  return {
    x: e,
    y: t,
    width: n - e,
    height: r - t
  };
}
function BE(e, t) {
  return Lp(Pp(xi(e), xi(t)));
}
function ql(e) {
  let t = {
    x: Number.POSITIVE_INFINITY,
    y: Number.POSITIVE_INFINITY,
    x2: Number.NEGATIVE_INFINITY,
    y2: Number.NEGATIVE_INFINITY
  };
  for (let n = 0; n < e.length; n++) {
    const r = e[n];
    t = Pp(
      t,
      xi({
        ...r.computedPosition,
        ...r.dimensions
      })
    );
  }
  return Lp(t);
}
function Bp(e, t, n = { x: 0, y: 0, zoom: 1 }, r = !1, o = !1) {
  const i = {
    ...Yo(t, n),
    width: t.width / n.zoom,
    height: t.height / n.zoom
  }, s = [];
  for (const a of e) {
    const { dimensions: l, selectable: c = !0, hidden: u = !1 } = a, d = l.width ?? a.width ?? null, p = l.height ?? a.height ?? null;
    if (o && !c || u)
      continue;
    const h = Ei(i, $i(a)), y = d === null || p === null, b = r && h > 0, m = (d ?? 0) * (p ?? 0);
    (y || b || h >= m || a.dragging) && s.push(a);
  }
  return s;
}
function In(e, t) {
  const n = /* @__PURE__ */ new Set();
  if (typeof e == "string")
    n.add(e);
  else if (e.length >= 1)
    for (const r of e)
      n.add(r.id);
  return t.filter((r) => n.has(r.source) || n.has(r.target));
}
function Gn(e, t) {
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
  return lr(`The padding value "${e}" is invalid. Please provide a number or a string with a valid unit (px or %).`), 0;
}
function VE(e, t, n) {
  if (typeof e == "string" || typeof e == "number") {
    const r = Gn(e, n), o = Gn(e, t);
    return {
      top: r,
      right: o,
      bottom: r,
      left: o,
      x: o * 2,
      y: r * 2
    };
  }
  if (typeof e == "object") {
    const r = Gn(e.top ?? e.y ?? 0, n), o = Gn(e.bottom ?? e.y ?? 0, n), i = Gn(e.left ?? e.x ?? 0, t), s = Gn(e.right ?? e.x ?? 0, t);
    return { top: r, right: s, bottom: o, left: i, x: i + s, y: r + o };
  }
  return { top: 0, right: 0, bottom: 0, left: 0, x: 0, y: 0 };
}
function zE(e, t, n, r, o, i) {
  const { x: s, y: a } = Go(e, { x: t, y: n, zoom: r }), { x: l, y: c } = Go(
    { x: e.x + e.width, y: e.y + e.height },
    {
      x: t,
      y: n,
      zoom: r
    }
  ), u = o - l, d = i - c;
  return {
    left: Math.floor(s),
    top: Math.floor(a),
    right: Math.floor(u),
    bottom: Math.floor(d)
  };
}
function dc(e, t, n, r, o, i = 0.1) {
  const s = VE(i, t, n), a = (t - s.x) / e.width, l = (n - s.y) / e.height, c = Math.min(a, l), u = rn(c, r, o), d = e.x + e.width / 2, p = e.y + e.height / 2, h = t / 2 - d * u, y = n / 2 - p * u, b = zE(e, h, y, u, t, n), m = {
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
function FE(e, t) {
  return {
    x: t.x + e.x,
    y: t.y + e.y,
    z: (e.z > t.z ? e.z : t.z) + 1
  };
}
function Vp(e, t) {
  if (!e.parentNode)
    return !1;
  const n = t.get(e.parentNode);
  return n ? n.selected ? !0 : Vp(n, t) : !1;
}
function Xo(e, t) {
  return typeof e > "u" ? "" : typeof e == "string" ? e : `${t ? `${t}__` : ""}${Object.keys(e).sort().map((r) => `${r}=${e[r]}`).join("&")}`;
}
function Xa(e) {
  const t = e.ctrlKey && Ko() ? 10 : 1;
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * t;
}
function fc(e, t, n) {
  return e < t ? rn(Math.abs(e - t), 1, t) / t : e > n ? -rn(Math.abs(e - n), 1, t) / t : 0;
}
function zp(e, t, n = 15, r = 40) {
  const o = fc(e.x, r, t.width - r) * n, i = fc(e.y, r, t.height - r) * n;
  return [o, i];
}
function Ns(e, t) {
  if (t) {
    const n = e.position.x + e.dimensions.width - t.dimensions.width, r = e.position.y + e.dimensions.height - t.dimensions.height;
    if (n > 0 || r > 0 || e.position.x < 0 || e.position.y < 0) {
      let o = {};
      if (typeof t.style == "function" ? o = { ...t.style(t) } : t.style && (o = { ...t.style }), o.width = o.width ?? `${t.dimensions.width}px`, o.height = o.height ?? `${t.dimensions.height}px`, n > 0)
        if (typeof o.width == "string") {
          const i = Number(o.width.replace("px", ""));
          o.width = `${i + n}px`;
        } else
          o.width += n;
      if (r > 0)
        if (typeof o.height == "string") {
          const i = Number(o.height.replace("px", ""));
          o.height = `${i + r}px`;
        } else
          o.height += r;
      if (e.position.x < 0) {
        const i = Math.abs(e.position.x);
        if (t.position.x = t.position.x - i, typeof o.width == "string") {
          const s = Number(o.width.replace("px", ""));
          o.width = `${s + i}px`;
        } else
          o.width += i;
        e.position.x = 0;
      }
      if (e.position.y < 0) {
        const i = Math.abs(e.position.y);
        if (t.position.y = t.position.y - i, typeof o.height == "string") {
          const s = Number(o.height.replace("px", ""));
          o.height = `${s + i}px`;
        } else
          o.height += i;
        e.position.y = 0;
      }
      t.dimensions.width = Number(o.width.toString().replace("px", "")), t.dimensions.height = Number(o.height.toString().replace("px", "")), typeof t.style == "function" ? t.style = (i) => {
        const s = t.style;
        return {
          ...s(i),
          ...o
        };
      } : t.style = {
        ...t.style,
        ...o
      };
    }
  }
}
function pc(e, t) {
  var n, r;
  const o = e.filter((s) => s.type === "add" || s.type === "remove");
  for (const s of o)
    if (s.type === "add")
      t.findIndex((l) => l.id === s.item.id) === -1 && t.push(s.item);
    else if (s.type === "remove") {
      const a = t.findIndex((l) => l.id === s.id);
      a !== -1 && t.splice(a, 1);
    }
  const i = t.map((s) => s.id);
  for (const s of t)
    for (const a of e)
      if (a.id === s.id)
        switch (a.type) {
          case "select":
            s.selected = a.selected;
            break;
          case "position":
            if (To(s) && (typeof a.position < "u" && (s.position = a.position), typeof a.dragging < "u" && (s.dragging = a.dragging), s.expandParent && s.parentNode)) {
              const l = t[i.indexOf(s.parentNode)];
              l && To(l) && Ns(s, l);
            }
            break;
          case "dimensions":
            if (To(s) && (typeof a.dimensions < "u" && (s.dimensions = a.dimensions), typeof a.updateStyle < "u" && a.updateStyle && (s.style = {
              ...s.style || {},
              width: `${(n = a.dimensions) == null ? void 0 : n.width}px`,
              height: `${(r = a.dimensions) == null ? void 0 : r.height}px`
            }), typeof a.resizing < "u" && (s.resizing = a.resizing), s.expandParent && s.parentNode)) {
              const l = t[i.indexOf(s.parentNode)];
              l && To(l) && (!!l.dimensions.width && !!l.dimensions.height ? Ns(s, l) : qe(() => {
                Ns(s, l);
              }));
            }
            break;
        }
  return t;
}
function pn(e, t) {
  return {
    id: e,
    type: "select",
    selected: t
  };
}
function hc(e) {
  return {
    item: e,
    type: "add"
  };
}
function vc(e) {
  return {
    id: e,
    type: "remove"
  };
}
function gc(e, t, n, r, o) {
  return {
    id: e,
    source: t,
    target: n,
    sourceHandle: r || null,
    targetHandle: o || null,
    type: "remove"
  };
}
function vn(e, t = /* @__PURE__ */ new Set(), n = !1) {
  const r = [];
  for (const [o, i] of e) {
    const s = t.has(o);
    !(i.selected === void 0 && !s) && i.selected !== s && (n && (i.selected = s), r.push(pn(i.id, s)));
  }
  return r;
}
const mc = () => {
};
function xe(e) {
  const t = /* @__PURE__ */ new Set();
  let n = mc, r = () => !1;
  const o = () => t.size > 0 || r(), i = (p) => {
    n = p;
  }, s = () => {
    n = mc;
  }, a = (p) => {
    r = p;
  }, l = () => {
    r = () => !1;
  }, c = (p) => {
    t.delete(p);
  };
  return {
    on: (p) => {
      t.add(p);
      const h = () => c(p);
      return Ho(h), { off: h };
    },
    off: c,
    trigger: (p) => {
      const h = [n];
      return o() ? h.push(...t) : e && h.push(e), Promise.allSettled(h.map((y) => y(p)));
    },
    hasListeners: o,
    listeners: t,
    setEmitter: i,
    removeEmitter: s,
    setHasEmitListeners: a,
    removeHasEmitListeners: l
  };
}
function yc(e, t, n) {
  let r = e;
  do {
    if (r && r.matches(t))
      return !0;
    if (r === n)
      return !1;
    r = r.parentElement;
  } while (r);
  return !1;
}
function HE(e, t, n, r) {
  var o, i;
  const s = /* @__PURE__ */ new Map();
  for (const [a, l] of e)
    (l.selected || l.id === r) && (!l.parentNode || !Vp(l, e)) && (l.draggable || t && typeof l.draggable > "u") && e.get(a) && s.set(a, {
      id: l.id,
      position: l.position || { x: 0, y: 0 },
      distance: {
        x: n.x - ((o = l.computedPosition) == null ? void 0 : o.x) || 0,
        y: n.y - ((i = l.computedPosition) == null ? void 0 : i.y) || 0
      },
      from: { x: l.computedPosition.x, y: l.computedPosition.y },
      extent: l.extent,
      parentNode: l.parentNode,
      dimensions: { ...l.dimensions },
      expandParent: l.expandParent
    });
  return Array.from(s.values());
}
function Is({
  id: e,
  dragItems: t,
  findNode: n
}) {
  const r = [];
  for (const o of t) {
    const i = n(o.id);
    i && r.push(i);
  }
  return [e ? r.find((o) => o.id === e) : r[0], r];
}
function Fp(e) {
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
function UE(e, t, n) {
  const [r, o, i, s] = typeof e != "string" ? Fp(e.padding) : [0, 0, 0, 0];
  return n && typeof n.computedPosition.x < "u" && typeof n.computedPosition.y < "u" && typeof n.dimensions.width < "u" && typeof n.dimensions.height < "u" ? [
    [n.computedPosition.x + s, n.computedPosition.y + r],
    [
      n.computedPosition.x + n.dimensions.width - o,
      n.computedPosition.y + n.dimensions.height - i
    ]
  ] : !1;
}
function qE(e, t, n, r) {
  let o = e.extent || n;
  if ((o === "parent" || !Array.isArray(o) && o?.range === "parent") && !e.expandParent)
    if (e.parentNode && r && e.dimensions.width && e.dimensions.height) {
      const i = UE(o, e, r);
      i && (o = i);
    } else
      t(new nt(Qe.NODE_EXTENT_INVALID, e.id)), o = n;
  else if (Array.isArray(o)) {
    const i = r?.computedPosition.x || 0, s = r?.computedPosition.y || 0;
    o = [
      [o[0][0] + i, o[0][1] + s],
      [o[1][0] + i, o[1][1] + s]
    ];
  } else if (o !== "parent" && o?.range && Array.isArray(o.range)) {
    const [i, s, a, l] = Fp(o.padding), c = r?.computedPosition.x || 0, u = r?.computedPosition.y || 0;
    o = [
      [o.range[0][0] + c + l, o.range[0][1] + u + i],
      [o.range[1][0] + c - s, o.range[1][1] + u - a]
    ];
  }
  return o === "parent" ? [
    [Number.NEGATIVE_INFINITY, Number.NEGATIVE_INFINITY],
    [Number.POSITIVE_INFINITY, Number.POSITIVE_INFINITY]
  ] : o;
}
function WE({ width: e, height: t }, n) {
  return [n[0], [n[1][0] - (e || 0), n[1][1] - (t || 0)]];
}
function Wl(e, t, n, r, o) {
  const i = WE(e.dimensions, qE(e, n, r, o)), s = Op(t, i);
  return {
    position: {
      x: s.x - (o?.computedPosition.x || 0),
      y: s.y - (o?.computedPosition.y || 0)
    },
    computedPosition: s
  };
}
function ao(e, t, n = ke.Left, r = !1) {
  const o = (t?.x ?? 0) + e.computedPosition.x, i = (t?.y ?? 0) + e.computedPosition.y, { width: s, height: a } = t ?? XE(e);
  if (r)
    return { x: o + s / 2, y: i + a / 2 };
  switch (t?.position ?? n) {
    case ke.Top:
      return { x: o + s / 2, y: i };
    case ke.Right:
      return { x: o + s, y: i + a / 2 };
    case ke.Bottom:
      return { x: o + s / 2, y: i + a };
    case ke.Left:
      return { x: o, y: i + a / 2 };
  }
}
function wc(e, t) {
  return e && (t ? e.find((n) => n.id === t) : e[0]) || null;
}
function jE({
  sourcePos: e,
  targetPos: t,
  sourceWidth: n,
  sourceHeight: r,
  targetWidth: o,
  targetHeight: i,
  width: s,
  height: a,
  viewport: l
}) {
  const c = {
    x: Math.min(e.x, t.x),
    y: Math.min(e.y, t.y),
    x2: Math.max(e.x + n, t.x + o),
    y2: Math.max(e.y + r, t.y + i)
  };
  c.x === c.x2 && (c.x2 += 1), c.y === c.y2 && (c.y2 += 1);
  const u = xi({
    x: (0 - l.x) / l.zoom,
    y: (0 - l.y) / l.zoom,
    width: s / l.zoom,
    height: a / l.zoom
  }), d = Math.max(0, Math.min(u.x2, c.x2) - Math.max(u.x, c.x)), p = Math.max(0, Math.min(u.y2, c.y2) - Math.max(u.y, c.y));
  return Math.ceil(d * p) > 0;
}
function GE(e, t, n = !1) {
  const r = typeof e.zIndex == "number";
  let o = r ? e.zIndex : 0;
  const i = t(e.source), s = t(e.target);
  return !i || !s ? 0 : (n && (o = r ? e.zIndex : Math.max(i.computedPosition.z || 0, s.computedPosition.z || 0)), o);
}
var Qe = /* @__PURE__ */ ((e) => (e.MISSING_STYLES = "MISSING_STYLES", e.MISSING_VIEWPORT_DIMENSIONS = "MISSING_VIEWPORT_DIMENSIONS", e.NODE_INVALID = "NODE_INVALID", e.NODE_NOT_FOUND = "NODE_NOT_FOUND", e.NODE_MISSING_PARENT = "NODE_MISSING_PARENT", e.NODE_TYPE_MISSING = "NODE_TYPE_MISSING", e.NODE_EXTENT_INVALID = "NODE_EXTENT_INVALID", e.EDGE_INVALID = "EDGE_INVALID", e.EDGE_NOT_FOUND = "EDGE_NOT_FOUND", e.EDGE_SOURCE_MISSING = "EDGE_SOURCE_MISSING", e.EDGE_TARGET_MISSING = "EDGE_TARGET_MISSING", e.EDGE_TYPE_MISSING = "EDGE_TYPE_MISSING", e.EDGE_SOURCE_TARGET_SAME = "EDGE_SOURCE_TARGET_SAME", e.EDGE_SOURCE_TARGET_MISSING = "EDGE_SOURCE_TARGET_MISSING", e.EDGE_ORPHANED = "EDGE_ORPHANED", e.USEVUEFLOW_OPTIONS = "USEVUEFLOW_OPTIONS", e))(Qe || {});
const bc = {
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
class nt extends Error {
  constructor(t, ...n) {
    var r;
    super((r = bc[t]) == null ? void 0 : r.call(bc, ...n)), this.name = "VueFlowError", this.code = t, this.args = n;
  }
}
function jl(e) {
  return "clientX" in e;
}
function YE(e) {
  return "sourceEvent" in e;
}
function Pt(e, t) {
  const n = jl(e);
  let r, o;
  return n ? (r = e.clientX, o = e.clientY) : "touches" in e && e.touches.length > 0 ? (r = e.touches[0].clientX, o = e.touches[0].clientY) : "changedTouches" in e && e.changedTouches.length > 0 ? (r = e.changedTouches[0].clientX, o = e.changedTouches[0].clientY) : (r = 0, o = 0), {
    x: r - (t?.left ?? 0),
    y: o - (t?.top ?? 0)
  };
}
const Ko = () => {
  var e;
  return typeof navigator < "u" && ((e = navigator?.userAgent) == null ? void 0 : e.indexOf("Mac")) >= 0;
};
function XE(e) {
  var t, n;
  return {
    width: ((t = e.dimensions) == null ? void 0 : t.width) ?? e.width ?? 0,
    height: ((n = e.dimensions) == null ? void 0 : n.height) ?? e.height ?? 0
  };
}
function Xi(e, t = [1, 1]) {
  return {
    x: t[0] * Math.round(e.x / t[0]),
    y: t[1] * Math.round(e.y / t[1])
  };
}
const KE = () => !0;
function Ts(e) {
  e?.classList.remove("valid", "connecting", "vue-flow__handle-valid", "vue-flow__handle-connecting");
}
function ZE(e, t, n) {
  const r = [], o = {
    x: e.x - n,
    y: e.y - n,
    width: n * 2,
    height: n * 2
  };
  for (const i of t.values())
    Ei(o, $i(i)) > 0 && r.push(i);
  return r;
}
const JE = 250;
function QE(e, t, n, r) {
  var o, i;
  let s = [], a = Number.POSITIVE_INFINITY;
  const l = ZE(e, n, t + JE);
  for (const c of l) {
    const u = [...((o = c.handleBounds) == null ? void 0 : o.source) ?? [], ...((i = c.handleBounds) == null ? void 0 : i.target) ?? []];
    for (const d of u) {
      if (r.nodeId === d.nodeId && r.type === d.type && r.id === d.id)
        continue;
      const { x: p, y: h } = ao(c, d, d.position, !0), y = Math.sqrt((p - e.x) ** 2 + (h - e.y) ** 2);
      y > t || (y < a ? (s = [{ ...d, x: p, y: h }], a = y) : y === a && s.push({ ...d, x: p, y: h }));
    }
  }
  if (!s.length)
    return null;
  if (s.length > 1) {
    const c = r.type === "source" ? "target" : "source";
    return s.find((u) => u.type === c) ?? s[0];
  }
  return s[0];
}
function kc(e, {
  handle: t,
  connectionMode: n,
  fromNodeId: r,
  fromHandleId: o,
  fromType: i,
  doc: s,
  lib: a,
  flowId: l,
  isValidConnection: c = KE
}, u, d, p, h) {
  const y = i === "target", b = t ? s.querySelector(`.${a}-flow__handle[data-id="${l}-${t?.nodeId}-${t?.id}-${t?.type}"]`) : null, { x: m, y: $ } = Pt(e), S = s.elementFromPoint(m, $), E = S?.classList.contains(`${a}-flow__handle`) ? S : b, g = {
    handleDomNode: E,
    isValid: !1,
    connection: null,
    toHandle: null
  };
  if (E) {
    const x = Hp(void 0, E), k = E.getAttribute("data-nodeid"), B = E.getAttribute("data-handleid"), O = E.classList.contains("connectable"), A = E.classList.contains("connectableend");
    if (!k || !x)
      return g;
    const R = {
      source: y ? k : r,
      sourceHandle: y ? B : o,
      target: y ? r : k,
      targetHandle: y ? o : B
    };
    g.connection = R;
    const T = O && A && (n === kn.Strict ? y && x === "source" || !y && x === "target" : k !== r || B !== o);
    g.isValid = T && c(R, {
      nodes: d,
      edges: u,
      sourceNode: p(R.source),
      targetNode: p(R.target)
    }), g.toHandle = Up(k, x, B, h, n, !0);
  }
  return g;
}
function Hp(e, t) {
  return e || (t?.classList.contains("target") ? "target" : t?.classList.contains("source") ? "source" : null);
}
function ex(e, t) {
  let n = null;
  return t ? n = "valid" : e && !t && (n = "invalid"), n;
}
function tx(e, t) {
  let n = null;
  return t ? n = !0 : e && !t && (n = !1), n;
}
function Up(e, t, n, r, o, i = !1) {
  var s, a, l;
  const c = r.get(e);
  if (!c)
    return null;
  const u = o === kn.Strict ? (s = c.handleBounds) == null ? void 0 : s[t] : [...((a = c.handleBounds) == null ? void 0 : a.source) ?? [], ...((l = c.handleBounds) == null ? void 0 : l.target) ?? []], d = (n ? u?.find((p) => p.id === n) : u?.[0]) ?? null;
  return d && i ? { ...d, ...ao(c, d, d.position, !0) } : d;
}
const Ka = {
  [ke.Left]: ke.Right,
  [ke.Right]: ke.Left,
  [ke.Top]: ke.Bottom,
  [ke.Bottom]: ke.Top
}, nx = ["production", "prod"];
function lr(e, ...t) {
  qp() && console.warn(`[Vue Flow]: ${e}`, ...t);
}
function qp() {
  return !nx.includes("production");
}
function _c(e, t, n, r, o) {
  const i = t.querySelectorAll(`.vue-flow__handle.${e}`);
  return i?.length ? Array.from(i).map((s) => {
    const a = s.getBoundingClientRect();
    return {
      id: s.getAttribute("data-handleid"),
      type: e,
      nodeId: o,
      position: s.getAttribute("data-handlepos"),
      x: (a.left - n.left) / r,
      y: (a.top - n.top) / r,
      ...Yi(s)
    };
  }) : null;
}
function Za(e, t, n, r, o, i = !1, s) {
  o.value = !1, e.selected ? (i || e.selected && t) && (r([e]), qe(() => {
    s.blur();
  })) : n([e]);
}
function Ke(e) {
  return typeof f(e) < "u";
}
function ox(e, t, n, r) {
  if (!e || !e.source || !e.target)
    return n(new nt(Qe.EDGE_INVALID, e?.id ?? "[ID UNKNOWN]")), !1;
  let o;
  return _n(e) ? o = e : o = {
    ...e,
    id: Dp(e)
  }, o = Ap(o, void 0, r), LE(o, t) ? !1 : o;
}
function rx(e, t, n, r, o) {
  if (!t.source || !t.target)
    return o(new nt(Qe.EDGE_INVALID, e.id)), !1;
  if (!n)
    return o(new nt(Qe.EDGE_NOT_FOUND, e.id)), !1;
  const { id: i, ...s } = e;
  return {
    ...s,
    id: r ? Dp(t) : i,
    source: t.source,
    target: t.target,
    sourceHandle: t.sourceHandle,
    targetHandle: t.targetHandle
  };
}
function $c(e, t, n) {
  const r = {}, o = [];
  for (let i = 0; i < e.length; ++i) {
    const s = e[i];
    if (!Rn(s)) {
      n(
        new nt(Qe.NODE_INVALID, s?.id) || `[ID UNKNOWN|INDEX ${i}]`
      );
      continue;
    }
    const a = RE(s, t(s.id), s.parentNode);
    s.parentNode && (r[s.parentNode] = !0), o[i] = a;
  }
  for (const i of o) {
    const s = t(i.parentNode) || o.find((a) => a.id === i.parentNode);
    i.parentNode && !s && n(new nt(Qe.NODE_MISSING_PARENT, i.id, i.parentNode)), (i.parentNode || r[i.id]) && (r[i.id] && (i.isParent = !0), s && (s.isParent = !0));
  }
  return o;
}
function Ec(e, t, n, r, o, i) {
  let s = o;
  const a = r.get(s) || /* @__PURE__ */ new Map();
  r.set(s, a.set(n, t)), s = `${o}-${e}`;
  const l = r.get(s) || /* @__PURE__ */ new Map();
  if (r.set(s, l.set(n, t)), i) {
    s = `${o}-${e}-${i}`;
    const c = r.get(s) || /* @__PURE__ */ new Map();
    r.set(s, c.set(n, t));
  }
}
function Ms(e, t, n) {
  e.clear();
  for (const r of n) {
    const { source: o, target: i, sourceHandle: s = null, targetHandle: a = null } = r, l = { edgeId: r.id, source: o, target: i, sourceHandle: s, targetHandle: a }, c = `${o}-${s}--${i}-${a}`, u = `${i}-${a}--${o}-${s}`;
    Ec("source", l, u, e, o, s), Ec("target", l, c, e, i, a);
  }
}
function xc(e, t) {
  if (e.size !== t.size)
    return !1;
  for (const n of e)
    if (!t.has(n))
      return !1;
  return !0;
}
function Os(e, t, n, r, o, i, s, a) {
  const l = [];
  for (const c of e) {
    const u = _n(c) ? c : ox(c, a, o, i);
    if (!u)
      continue;
    const d = n(u.source), p = n(u.target);
    if (!d || !p) {
      o(new nt(Qe.EDGE_SOURCE_TARGET_MISSING, u.id, u.source, u.target));
      continue;
    }
    if (!d) {
      o(new nt(Qe.EDGE_SOURCE_MISSING, u.id, u.source));
      continue;
    }
    if (!p) {
      o(new nt(Qe.EDGE_TARGET_MISSING, u.id, u.target));
      continue;
    }
    if (t && !t(u, {
      edges: a,
      nodes: s,
      sourceNode: d,
      targetNode: p
    })) {
      o(new nt(Qe.EDGE_INVALID, u.id));
      continue;
    }
    const h = r(u.id);
    l.push({
      ...Ap(u, h, i),
      sourceNode: d,
      targetNode: p
    });
  }
  return l;
}
const Cc = Symbol("vueFlow"), Gl = Symbol("nodeId"), Wp = Symbol("nodeRef"), ix = Symbol("edgeId"), sx = Symbol("edgeRef"), Ki = Symbol("slots");
function jp(e) {
  const {
    vueFlowRef: t,
    snapToGrid: n,
    snapGrid: r,
    noDragClassName: o,
    nodeLookup: i,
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
    removeSelectedElements: $,
    addSelectedNodes: S,
    updateNodePositions: E,
    emits: g
  } = He(), { onStart: x, onDrag: k, onStop: B, onClick: O, el: A, disabled: R, id: D, selectable: T, dragHandle: H } = e, _ = ht(!1);
  let I = [], C, L = null, V = { x: void 0, y: void 0 }, q = { x: 0, y: 0 }, J = null, ie = !1, fe = !1, Z = 0, ee = !1;
  const te = Gp(), Y = ({ x: we, y: ae }) => {
    V = { x: we, y: ae };
    let M = !1;
    if (I = I.map((P) => {
      const F = { x: we - P.distance.x, y: ae - P.distance.y }, { computedPosition: Q } = Wl(
        P,
        n.value ? Xi(F, r.value) : F,
        g.error,
        s.value,
        P.parentNode ? h(P.parentNode) : void 0
      );
      return M = M || P.position.x !== Q.x || P.position.y !== Q.y, P.position = Q, P;
    }), fe = fe || M, !!M && (E(I, !0, !0), _.value = !0, J)) {
      const [P, F] = Is({
        id: D,
        dragItems: I,
        findNode: h
      });
      k({ event: J, node: P, nodes: F });
    }
  }, G = () => {
    if (!L)
      return;
    const [we, ae] = zp(q, L, u.value);
    if (we !== 0 || ae !== 0) {
      const M = {
        x: (V.x ?? 0) - we / l.value.zoom,
        y: (V.y ?? 0) - ae / l.value.zoom
      };
      p({ x: we, y: ae }) && Y(M);
    }
    Z = requestAnimationFrame(G);
  }, U = (we, ae) => {
    ie = !0;
    const M = h(D);
    !m.value && !y.value && M && (M.selected || $()), M && Pe(T) && m.value && Za(
      M,
      y.value,
      S,
      $,
      b,
      !1,
      ae
    );
    const P = te(we.sourceEvent);
    if (V = P, I = HE(i.value, d.value, P, D), I.length) {
      const [F, Q] = Is({
        id: D,
        dragItems: I,
        findNode: h
      });
      x({ event: we.sourceEvent, node: F, nodes: Q });
    }
  }, le = (we, ae) => {
    var M;
    we.sourceEvent.type === "touchmove" && we.sourceEvent.touches.length > 1 || (fe = !1, a.value === 0 && U(we, ae), V = te(we.sourceEvent), L = ((M = t.value) == null ? void 0 : M.getBoundingClientRect()) || null, q = Pt(we.sourceEvent, L));
  }, _e = (we, ae) => {
    const M = te(we.sourceEvent);
    if (!ee && ie && c.value && (ee = !0, G()), !ie) {
      const P = M.xSnapped - (V.x ?? 0), F = M.ySnapped - (V.y ?? 0);
      Math.sqrt(P * P + F * F) > a.value && U(we, ae);
    }
    (V.x !== M.xSnapped || V.y !== M.ySnapped) && I.length && ie && (J = we.sourceEvent, q = Pt(we.sourceEvent, L), Y(M));
  }, Oe = (we) => {
    let ae = !1;
    if (!ie && !_.value && !y.value) {
      const M = we.sourceEvent, P = te(M), F = P.xSnapped - (V.x ?? 0), Q = P.ySnapped - (V.y ?? 0), oe = Math.sqrt(F * F + Q * Q);
      oe !== 0 && oe <= a.value && (O?.(M), ae = !0);
    }
    if (I.length && !ae) {
      fe && (E(I, !1, !1), fe = !1);
      const [M, P] = Is({
        id: D,
        dragItems: I,
        findNode: h
      });
      B({ event: we.sourceEvent, node: M, nodes: P });
    }
    I = [], _.value = !1, ee = !1, ie = !1, V = { x: void 0, y: void 0 }, cancelAnimationFrame(Z);
  };
  return Ie([() => Pe(R), A], ([we, ae], M, P) => {
    if (ae) {
      const F = xt(ae);
      we || (C = A_().on("start", (Q) => le(Q, ae)).on("drag", (Q) => _e(Q, ae)).on("end", (Q) => Oe(Q)).filter((Q) => {
        const oe = Q.target, ye = Pe(H);
        return !Q.button && (!o.value || !yc(oe, `.${o.value}`, ae) && (!ye || yc(oe, ye, ae)));
      }), F.call(C)), P(() => {
        F.on(".drag", null), C && (C.on("start", null), C.on("drag", null), C.on("end", null));
      });
    }
  }), _;
}
function ax() {
  return {
    doubleClick: xe(),
    click: xe(),
    mouseEnter: xe(),
    mouseMove: xe(),
    mouseLeave: xe(),
    contextMenu: xe(),
    updateStart: xe(),
    update: xe(),
    updateEnd: xe()
  };
}
function lx(e, t) {
  const n = ax();
  return n.doubleClick.on((r) => {
    var o, i;
    t.edgeDoubleClick(r), (i = (o = e.events) == null ? void 0 : o.doubleClick) == null || i.call(o, r);
  }), n.click.on((r) => {
    var o, i;
    t.edgeClick(r), (i = (o = e.events) == null ? void 0 : o.click) == null || i.call(o, r);
  }), n.mouseEnter.on((r) => {
    var o, i;
    t.edgeMouseEnter(r), (i = (o = e.events) == null ? void 0 : o.mouseEnter) == null || i.call(o, r);
  }), n.mouseMove.on((r) => {
    var o, i;
    t.edgeMouseMove(r), (i = (o = e.events) == null ? void 0 : o.mouseMove) == null || i.call(o, r);
  }), n.mouseLeave.on((r) => {
    var o, i;
    t.edgeMouseLeave(r), (i = (o = e.events) == null ? void 0 : o.mouseLeave) == null || i.call(o, r);
  }), n.contextMenu.on((r) => {
    var o, i;
    t.edgeContextMenu(r), (i = (o = e.events) == null ? void 0 : o.contextMenu) == null || i.call(o, r);
  }), n.updateStart.on((r) => {
    var o, i;
    t.edgeUpdateStart(r), (i = (o = e.events) == null ? void 0 : o.updateStart) == null || i.call(o, r);
  }), n.update.on((r) => {
    var o, i;
    t.edgeUpdate(r), (i = (o = e.events) == null ? void 0 : o.update) == null || i.call(o, r);
  }), n.updateEnd.on((r) => {
    var o, i;
    t.edgeUpdateEnd(r), (i = (o = e.events) == null ? void 0 : o.updateEnd) == null || i.call(o, r);
  }), Object.entries(n).reduce(
    (r, [o, i]) => (r.emit[o] = i.trigger, r.on[o] = i.on, r),
    { emit: {}, on: {} }
  );
}
function Gp() {
  const { viewport: e, snapGrid: t, snapToGrid: n, vueFlowRef: r } = He();
  return (o) => {
    var i;
    const s = ((i = r.value) == null ? void 0 : i.getBoundingClientRect()) ?? { left: 0, top: 0 }, a = YE(o) ? o.sourceEvent : o, { x: l, y: c } = Pt(a, s), u = Yo({ x: l, y: c }, e.value), { x: d, y: p } = n.value ? Xi(u, t.value) : u;
    return {
      xSnapped: d,
      ySnapped: p,
      ...u
    };
  };
}
function Pr() {
  return !0;
}
function Yp({
  handleId: e,
  nodeId: t,
  type: n,
  isValidConnection: r,
  edgeUpdaterType: o,
  onEdgeUpdate: i,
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
    panBy: $,
    startConnection: S,
    updateConnection: E,
    endConnection: g,
    emits: x,
    viewport: k,
    edges: B,
    nodes: O,
    isValidConnection: A,
    nodeLookup: R
  } = He();
  let D = null, T = !1, H = null;
  function _(C) {
    var L;
    const V = Pe(n) === "target", q = jl(C), J = cc(C.target), ie = C.currentTarget;
    if (ie && (q && C.button === 0 || !q)) {
      let fe = function(Se) {
        M = Pt(Se, Oe), Y = QE(
          Yo(M, k.value, !1, [1, 1]),
          u.value,
          R.value,
          Q
        ), P || (F(), P = !0);
        const Me = kc(
          Se,
          {
            handle: Y,
            connectionMode: c.value,
            fromNodeId: Pe(t),
            fromHandleId: Pe(e),
            fromType: V ? "target" : "source",
            isValidConnection: te,
            doc: J,
            lib: "vue",
            flowId: a,
            nodeLookup: R.value
          },
          B.value,
          O.value,
          m,
          R.value
        );
        H = Me.handleDomNode, D = Me.connection, T = tx(!!Y, Me.isValid);
        const Re = {
          // from stays the same
          ...Ne,
          isValid: T,
          to: Me.toHandle && T ? Go({ x: Me.toHandle.x, y: Me.toHandle.y }, k.value) : M,
          toHandle: Me.toHandle,
          toPosition: T && Me.toHandle ? Me.toHandle.position : Ka[Q.position],
          toNode: Me.toHandle ? R.value.get(Me.toHandle.nodeId) : null
        };
        if (T && Y && Ne?.toHandle && Re.toHandle && Ne.toHandle.type === Re.toHandle.type && Ne.toHandle.nodeId === Re.toHandle.nodeId && Ne.toHandle.id === Re.toHandle.id && Ne.to.x === Re.to.x && Ne.to.y === Re.to.y)
          return;
        const Be = Y ?? Me.toHandle;
        if (E(
          Be && T ? Go(
            {
              x: Be.x,
              y: Be.y
            },
            k.value
          ) : M,
          Be,
          ex(!!Be, T)
        ), Ne = Re, !Y && !T && !H)
          return Ts(ae);
        D && D.source !== D.target && H && (Ts(ae), ae = H, H.classList.add("connecting", "vue-flow__handle-connecting"), H.classList.toggle("valid", !!T), H.classList.toggle("vue-flow__handle-valid", !!T));
      }, Z = function(Se) {
        "touches" in Se && Se.touches.length > 0 || ((Y || H) && D && T && (i ? i(Se, D) : x.connect(D)), x.connectEnd(Se), o && s?.(Se), Ts(ae), cancelAnimationFrame(G), g(Se), P = !1, T = !1, D = null, H = null, J.removeEventListener("mousemove", fe), J.removeEventListener("mouseup", Z), J.removeEventListener("touchmove", fe), J.removeEventListener("touchend", Z));
      };
      const ee = m(Pe(t));
      let te = Pe(r) || A.value || Pr;
      !te && ee && (te = (V ? ee.isValidSourcePos : ee.isValidTargetPos) || Pr);
      let Y, G = 0;
      const { x: U, y: le } = Pt(C), _e = Hp(Pe(o), ie), Oe = (L = l.value) == null ? void 0 : L.getBoundingClientRect();
      if (!Oe || !_e)
        return;
      const we = Up(Pe(t), _e, Pe(e), R.value, c.value);
      if (!we)
        return;
      let ae, M = Pt(C, Oe), P = !1;
      const F = () => {
        if (!y.value)
          return;
        const [Se, Me] = zp(M, Oe, b.value);
        $({ x: Se, y: Me }), G = requestAnimationFrame(F);
      }, Q = {
        ...we,
        nodeId: Pe(t),
        type: _e,
        position: we.position
      }, oe = R.value.get(Pe(t)), $e = {
        inProgress: !0,
        isValid: null,
        from: ao(oe, Q, ke.Left, !0),
        fromHandle: Q,
        fromPosition: Q.position,
        fromNode: oe,
        to: M,
        toHandle: null,
        toPosition: Ka[Q.position],
        toNode: null
      };
      S(
        {
          nodeId: Pe(t),
          id: Pe(e),
          type: _e,
          position: ie?.getAttribute("data-handlepos") || ke.Top,
          ...M
        },
        {
          x: U - Oe.left,
          y: le - Oe.top
        }
      ), x.connectStart({ event: C, nodeId: Pe(t), handleId: Pe(e), handleType: _e });
      let Ne = $e;
      J.addEventListener("mousemove", fe), J.addEventListener("mouseup", Z), J.addEventListener("touchmove", fe), J.addEventListener("touchend", Z);
    }
  }
  function I(C) {
    var L, V;
    if (!d.value)
      return;
    const q = Pe(n) === "target";
    if (!p.value) {
      x.clickConnectStart({ event: C, nodeId: Pe(t), handleId: Pe(e) }), S(
        {
          nodeId: Pe(t),
          type: Pe(n),
          id: Pe(e),
          position: ke.Top,
          ...Pt(C)
        },
        void 0,
        !0
      );
      return;
    }
    let J = Pe(r) || A.value || Pr;
    const ie = m(Pe(t));
    if (!J && ie && (J = (q ? ie.isValidSourcePos : ie.isValidTargetPos) || Pr), ie && (typeof ie.connectable > "u" ? h.value : ie.connectable) === !1)
      return;
    const fe = cc(C.target), Z = kc(
      C,
      {
        handle: {
          nodeId: Pe(t),
          id: Pe(e),
          type: Pe(n),
          position: ke.Top,
          ...Pt(C)
        },
        connectionMode: c.value,
        fromNodeId: p.value.nodeId,
        fromHandleId: p.value.id ?? null,
        fromType: p.value.type,
        isValidConnection: J,
        doc: fe,
        lib: "vue",
        flowId: a,
        nodeLookup: R.value
      },
      B.value,
      O.value,
      m,
      R.value
    ), ee = ((L = Z.connection) == null ? void 0 : L.source) === ((V = Z.connection) == null ? void 0 : V.target);
    Z.isValid && Z.connection && !ee && x.connect(Z.connection), x.clickConnectEnd(C), g(C, !0);
  }
  return {
    handlePointerDown: _,
    handleClick: I
  };
}
function ux() {
  return qt(Gl, "");
}
function Xp(e) {
  const t = e ?? ux() ?? "", n = qt(Wp, X(null)), { findNode: r, edges: o, emits: i } = He(), s = r(t);
  return s || i.error(new nt(Qe.NODE_NOT_FOUND, t)), {
    id: t,
    nodeEl: n,
    node: s,
    parentNode: j(() => r(s.parentNode)),
    connectedEdges: j(() => In([s], o.value))
  };
}
function cx() {
  return {
    doubleClick: xe(),
    click: xe(),
    mouseEnter: xe(),
    mouseMove: xe(),
    mouseLeave: xe(),
    contextMenu: xe(),
    dragStart: xe(),
    drag: xe(),
    dragStop: xe()
  };
}
function dx(e, t) {
  const n = cx();
  return n.doubleClick.on((r) => {
    var o, i;
    t.nodeDoubleClick(r), (i = (o = e.events) == null ? void 0 : o.doubleClick) == null || i.call(o, r);
  }), n.click.on((r) => {
    var o, i;
    t.nodeClick(r), (i = (o = e.events) == null ? void 0 : o.click) == null || i.call(o, r);
  }), n.mouseEnter.on((r) => {
    var o, i;
    t.nodeMouseEnter(r), (i = (o = e.events) == null ? void 0 : o.mouseEnter) == null || i.call(o, r);
  }), n.mouseMove.on((r) => {
    var o, i;
    t.nodeMouseMove(r), (i = (o = e.events) == null ? void 0 : o.mouseMove) == null || i.call(o, r);
  }), n.mouseLeave.on((r) => {
    var o, i;
    t.nodeMouseLeave(r), (i = (o = e.events) == null ? void 0 : o.mouseLeave) == null || i.call(o, r);
  }), n.contextMenu.on((r) => {
    var o, i;
    t.nodeContextMenu(r), (i = (o = e.events) == null ? void 0 : o.contextMenu) == null || i.call(o, r);
  }), n.dragStart.on((r) => {
    var o, i;
    t.nodeDragStart(r), (i = (o = e.events) == null ? void 0 : o.dragStart) == null || i.call(o, r);
  }), n.drag.on((r) => {
    var o, i;
    t.nodeDrag(r), (i = (o = e.events) == null ? void 0 : o.drag) == null || i.call(o, r);
  }), n.dragStop.on((r) => {
    var o, i;
    t.nodeDragStop(r), (i = (o = e.events) == null ? void 0 : o.dragStop) == null || i.call(o, r);
  }), Object.entries(n).reduce(
    (r, [o, i]) => (r.emit[o] = i.trigger, r.on[o] = i.on, r),
    { emit: {}, on: {} }
  );
}
function Kp() {
  const { getSelectedNodes: e, nodeExtent: t, updateNodePositions: n, findNode: r, snapGrid: o, snapToGrid: i, nodesDraggable: s, emits: a } = He();
  return (l, c = !1) => {
    const u = i.value ? o.value[0] : 5, d = i.value ? o.value[1] : 5, p = c ? 4 : 1, h = l.x * u * p, y = l.y * d * p, b = [];
    for (const m of e.value)
      if (m.draggable || s && typeof m.draggable > "u") {
        const $ = { x: m.computedPosition.x + h, y: m.computedPosition.y + y }, { position: S } = Wl(
          m,
          $,
          a.error,
          t.value,
          m.parentNode ? r(m.parentNode) : void 0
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
const Lr = 0.1, fx = (e) => ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
function fn() {
  return lr("Viewport not initialized yet."), Promise.resolve(!1);
}
const px = {
  zoomIn: fn,
  zoomOut: fn,
  zoomTo: fn,
  fitView: fn,
  setCenter: fn,
  fitBounds: fn,
  project: (e) => e,
  screenToFlowCoordinate: (e) => e,
  flowToScreenCoordinate: (e) => e,
  setViewport: fn,
  setTransform: fn,
  getViewport: () => ({ x: 0, y: 0, zoom: 1 }),
  getTransform: () => ({ x: 0, y: 0, zoom: 1 }),
  viewportInitialized: !1
};
function hx(e) {
  function t(r, o) {
    return new Promise((i) => {
      e.d3Selection && e.d3Zoom ? e.d3Zoom.interpolate(o?.interpolate === "linear" ? Do : Zr).scaleBy(
        As(e.d3Selection, o?.duration, o?.ease, () => {
          i(!0);
        }),
        r
      ) : i(!1);
    });
  }
  function n(r, o, i, s) {
    return new Promise((a) => {
      var l;
      const { x: c, y: u } = Op({ x: -r, y: -o }, e.translateExtent), d = so.translate(-c, -u).scale(i);
      e.d3Selection && e.d3Zoom ? (l = e.d3Zoom) == null || l.interpolate(s?.interpolate === "linear" ? Do : Zr).transform(
        As(e.d3Selection, s?.duration, s?.ease, () => {
          a(!0);
        }),
        d
      ) : a(!1);
    });
  }
  return j(() => e.d3Zoom && e.d3Selection && e.dimensions.width && e.dimensions.height ? {
    viewportInitialized: !0,
    // todo: allow passing scale as option
    zoomIn: (o) => t(1.2, o),
    zoomOut: (o) => t(1 / 1.2, o),
    zoomTo: (o, i) => new Promise((s) => {
      e.d3Selection && e.d3Zoom ? e.d3Zoom.interpolate(i?.interpolate === "linear" ? Do : Zr).scaleTo(
        As(e.d3Selection, i?.duration, i?.ease, () => {
          s(!0);
        }),
        o
      ) : s(!1);
    }),
    setViewport: (o, i) => n(o.x, o.y, o.zoom, i),
    setTransform: (o, i) => n(o.x, o.y, o.zoom, i),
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
      padding: Lr,
      includeHiddenNodes: !1,
      duration: 0
    }) => {
      var i, s;
      const a = [];
      for (const p of e.nodes)
        p.dimensions.width && p.dimensions.height && (o?.includeHiddenNodes || !p.hidden) && (!((i = o.nodes) != null && i.length) || (s = o.nodes) != null && s.length && o.nodes.includes(p.id)) && a.push(p);
      if (!a.length)
        return Promise.resolve(!1);
      const l = ql(a), { x: c, y: u, zoom: d } = dc(
        l,
        e.dimensions.width,
        e.dimensions.height,
        o.minZoom ?? e.minZoom,
        o.maxZoom ?? e.maxZoom,
        o.padding ?? Lr
      );
      return n(c, u, d, o);
    },
    setCenter: (o, i, s) => {
      const a = typeof s?.zoom < "u" ? s.zoom : e.maxZoom, l = e.dimensions.width / 2 - o * a, c = e.dimensions.height / 2 - i * a;
      return n(l, c, a, s);
    },
    fitBounds: (o, i = { padding: Lr }) => {
      const { x: s, y: a, zoom: l } = dc(
        o,
        e.dimensions.width,
        e.dimensions.height,
        e.minZoom,
        e.maxZoom,
        i.padding ?? Lr
      );
      return n(s, a, l, i);
    },
    project: (o) => Yo(o, e.viewport, e.snapToGrid, e.snapGrid),
    screenToFlowCoordinate: (o) => {
      if (e.vueFlowRef) {
        const { x: i, y: s } = e.vueFlowRef.getBoundingClientRect(), a = {
          x: o.x - i,
          y: o.y - s
        };
        return Yo(a, e.viewport, e.snapToGrid, e.snapGrid);
      }
      return { x: 0, y: 0 };
    },
    flowToScreenCoordinate: (o) => {
      if (e.vueFlowRef) {
        const { x: i, y: s } = e.vueFlowRef.getBoundingClientRect(), a = {
          x: o.x + i,
          y: o.y + s
        };
        return Go(a, e.viewport);
      }
      return { x: 0, y: 0 };
    }
  } : px);
}
function As(e, t = 0, n = fx, r = () => {
}) {
  const o = typeof t == "number" && t > 0;
  return o || r(), o ? e.transition().duration(t).ease(n).on("end", r) : e;
}
function vx(e, t, n) {
  const r = _f(!0);
  return r.run(() => {
    const o = () => {
      r.run(() => {
        let b, m, $ = !!(n.nodes.value.length || n.edges.value.length);
        b = jn([e.modelValue, () => {
          var S, E;
          return (E = (S = e.modelValue) == null ? void 0 : S.value) == null ? void 0 : E.length;
        }], ([S]) => {
          S && Array.isArray(S) && (m?.pause(), n.setElements(S), !m && !$ && S.length ? $ = !0 : m?.resume());
        }), m = jn(
          [n.nodes, n.edges, () => n.edges.value.length, () => n.nodes.value.length],
          ([S, E]) => {
            var g;
            (g = e.modelValue) != null && g.value && Array.isArray(e.modelValue.value) && (b?.pause(), e.modelValue.value = [...S, ...E], qe(() => {
              b?.resume();
            }));
          },
          { immediate: $ }
        ), Yr(() => {
          b?.stop(), m?.stop();
        });
      });
    }, i = () => {
      r.run(() => {
        let b, m, $ = !!n.nodes.value.length;
        b = jn([e.nodes, () => {
          var S, E;
          return (E = (S = e.nodes) == null ? void 0 : S.value) == null ? void 0 : E.length;
        }], ([S]) => {
          S && Array.isArray(S) && (m?.pause(), n.setNodes(S), !m && !$ && S.length ? $ = !0 : m?.resume());
        }), m = jn(
          [n.nodes, () => n.nodes.value.length],
          ([S]) => {
            var E;
            (E = e.nodes) != null && E.value && Array.isArray(e.nodes.value) && (b?.pause(), e.nodes.value = [...S], qe(() => {
              b?.resume();
            }));
          },
          { immediate: $ }
        ), Yr(() => {
          b?.stop(), m?.stop();
        });
      });
    }, s = () => {
      r.run(() => {
        let b, m, $ = !!n.edges.value.length;
        b = jn([e.edges, () => {
          var S, E;
          return (E = (S = e.edges) == null ? void 0 : S.value) == null ? void 0 : E.length;
        }], ([S]) => {
          S && Array.isArray(S) && (m?.pause(), n.setEdges(S), !m && !$ && S.length ? $ = !0 : m?.resume());
        }), m = jn(
          [n.edges, () => n.edges.value.length],
          ([S]) => {
            var E;
            (E = e.edges) != null && E.value && Array.isArray(e.edges.value) && (b?.pause(), e.edges.value = [...S], qe(() => {
              b?.resume();
            }));
          },
          { immediate: $ }
        ), Yr(() => {
          b?.stop(), m?.stop();
        });
      });
    }, a = () => {
      r.run(() => {
        Ie(
          () => t.maxZoom,
          () => {
            t.maxZoom && Ke(t.maxZoom) && n.setMaxZoom(t.maxZoom);
          },
          {
            immediate: !0
          }
        );
      });
    }, l = () => {
      r.run(() => {
        Ie(
          () => t.minZoom,
          () => {
            t.minZoom && Ke(t.minZoom) && n.setMinZoom(t.minZoom);
          },
          { immediate: !0 }
        );
      });
    }, c = () => {
      r.run(() => {
        Ie(
          () => t.translateExtent,
          () => {
            t.translateExtent && Ke(t.translateExtent) && n.setTranslateExtent(t.translateExtent);
          },
          {
            immediate: !0
          }
        );
      });
    }, u = () => {
      r.run(() => {
        Ie(
          () => t.nodeExtent,
          () => {
            t.nodeExtent && Ke(t.nodeExtent) && n.setNodeExtent(t.nodeExtent);
          },
          {
            immediate: !0
          }
        );
      });
    }, d = () => {
      r.run(() => {
        Ie(
          () => t.applyDefault,
          () => {
            Ke(t.applyDefault) && (n.applyDefault.value = t.applyDefault);
          },
          {
            immediate: !0
          }
        );
      });
    }, p = () => {
      r.run(() => {
        const b = async (m) => {
          let $ = m;
          typeof t.autoConnect == "function" && ($ = await t.autoConnect(m)), $ !== !1 && n.addEdges([$]);
        };
        Ie(
          () => t.autoConnect,
          () => {
            Ke(t.autoConnect) && (n.autoConnect.value = t.autoConnect);
          },
          { immediate: !0 }
        ), Ie(
          n.autoConnect,
          (m, $, S) => {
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
        const $ = m;
        if (!b.includes($)) {
          const S = De(() => t[$]), E = n[$];
          kl(E) && r.run(() => {
            Ie(
              S,
              (g) => {
                Ke(g) && (E.value = g);
              },
              { immediate: !0 }
            );
          });
        }
      }
    };
    (() => {
      o(), i(), s(), l(), a(), c(), u(), d(), p(), h();
    })();
  }), () => r.stop();
}
function gx() {
  return {
    edgesChange: xe(),
    nodesChange: xe(),
    nodeDoubleClick: xe(),
    nodeClick: xe(),
    nodeMouseEnter: xe(),
    nodeMouseMove: xe(),
    nodeMouseLeave: xe(),
    nodeContextMenu: xe(),
    nodeDragStart: xe(),
    nodeDrag: xe(),
    nodeDragStop: xe(),
    nodesInitialized: xe(),
    miniMapNodeClick: xe(),
    miniMapNodeDoubleClick: xe(),
    miniMapNodeMouseEnter: xe(),
    miniMapNodeMouseMove: xe(),
    miniMapNodeMouseLeave: xe(),
    connect: xe(),
    connectStart: xe(),
    connectEnd: xe(),
    clickConnectStart: xe(),
    clickConnectEnd: xe(),
    paneReady: xe(),
    init: xe(),
    move: xe(),
    moveStart: xe(),
    moveEnd: xe(),
    selectionDragStart: xe(),
    selectionDrag: xe(),
    selectionDragStop: xe(),
    selectionContextMenu: xe(),
    selectionStart: xe(),
    selectionEnd: xe(),
    viewportChangeStart: xe(),
    viewportChange: xe(),
    viewportChangeEnd: xe(),
    paneScroll: xe(),
    paneClick: xe(),
    paneContextMenu: xe(),
    paneMouseEnter: xe(),
    paneMouseMove: xe(),
    paneMouseLeave: xe(),
    edgeContextMenu: xe(),
    edgeMouseEnter: xe(),
    edgeMouseMove: xe(),
    edgeMouseLeave: xe(),
    edgeDoubleClick: xe(),
    edgeClick: xe(),
    edgeUpdateStart: xe(),
    edgeUpdate: xe(),
    edgeUpdateEnd: xe(),
    updateNodeInternals: xe(),
    error: xe((e) => lr(e.message))
  };
}
function mx(e, t) {
  const n = co();
  cy(() => {
    for (const [o, i] of Object.entries(t.value)) {
      const s = (a) => {
        e(o, a);
      };
      i.setEmitter(s), Ho(i.removeEmitter), i.setHasEmitListeners(() => r(o)), Ho(i.removeHasEmitListeners);
    }
  });
  function r(o) {
    var i;
    const s = yx(o);
    return !!((i = n?.vnode.props) == null ? void 0 : i[s]);
  }
}
function yx(e) {
  const [t, ...n] = e.split(":");
  return `on${t.replace(/(?:^|-)(\w)/g, (o, i) => i.toUpperCase())}${n.length ? `:${n.join(":")}` : ""}`;
}
function Zp() {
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
    selectionMode: Ul.Full,
    paneDragging: !1,
    preventScrolling: !0,
    zoomOnScroll: !0,
    zoomOnPinch: !0,
    zoomOnDoubleClick: !0,
    panOnScroll: !1,
    panOnScrollSpeed: 0.5,
    panOnScrollMode: Po.Free,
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
      type: Nn.Bezier,
      style: {}
    },
    connectionMode: kn.Loose,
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
    multiSelectionKeyCode: Ko() ? "Meta" : "Control",
    zoomActivationKeyCode: Ko() ? "Meta" : "Control",
    deleteKeyCode: "Backspace",
    panActivationKeyCode: "Space",
    hooks: gx(),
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
const wx = [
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
function bx(e, t, n) {
  const r = hx(e), o = (M) => {
    const P = M ?? [];
    e.hooks.updateNodeInternals.trigger(P);
  }, i = (M) => PE(M, e.nodes, e.edges), s = (M) => DE(M, e.nodes, e.edges), a = (M) => In(M, e.edges), l = ({ id: M, type: P, nodeId: F }) => {
    var Q;
    const oe = M ? `-${P}-${M}` : `-${P}`;
    return Array.from(((Q = e.connectionLookup.get(`${F}${oe}`)) == null ? void 0 : Q.values()) ?? []);
  }, c = (M) => {
    if (M)
      return t.value.get(M);
  }, u = (M) => {
    if (M)
      return n.value.get(M);
  }, d = (M, P, F) => {
    var Q, oe;
    const ye = [];
    for (const $e of M) {
      const Ne = {
        id: $e.id,
        type: "position",
        dragging: F,
        from: $e.from
      };
      if (P && (Ne.position = $e.position, $e.parentNode)) {
        const Se = c($e.parentNode);
        Ne.position = {
          x: Ne.position.x - (((Q = Se?.computedPosition) == null ? void 0 : Q.x) ?? 0),
          y: Ne.position.y - (((oe = Se?.computedPosition) == null ? void 0 : oe.y) ?? 0)
        };
      }
      ye.push(Ne);
    }
    ye?.length && e.hooks.nodesChange.trigger(ye);
  }, p = (M) => {
    if (!e.vueFlowRef)
      return;
    const P = e.vueFlowRef.querySelector(".vue-flow__transformationpane");
    if (!P)
      return;
    const F = window.getComputedStyle(P), { m22: Q } = new window.DOMMatrixReadOnly(F.transform), oe = [];
    for (const ye of M) {
      const $e = ye, Ne = c($e.id);
      if (Ne) {
        const Se = Yi($e.nodeElement);
        if (!!(Se.width && Se.height && (Ne.dimensions.width !== Se.width || Ne.dimensions.height !== Se.height || $e.forceUpdate))) {
          const Re = $e.nodeElement.getBoundingClientRect();
          Ne.dimensions = Se, Ne.handleBounds.source = _c("source", $e.nodeElement, Re, Q, Ne.id), Ne.handleBounds.target = _c("target", $e.nodeElement, Re, Q, Ne.id), oe.push({
            id: Ne.id,
            type: "dimensions",
            dimensions: Se
          });
        }
      }
    }
    !e.fitViewOnInitDone && e.fitViewOnInit && r.value.fitView().then(() => {
      e.fitViewOnInitDone = !0;
    }), oe.length && e.hooks.nodesChange.trigger(oe);
  }, h = (M, P) => {
    const F = /* @__PURE__ */ new Set(), Q = /* @__PURE__ */ new Set();
    for (const $e of M)
      Rn($e) ? F.add($e.id) : _n($e) && Q.add($e.id);
    const oe = vn(t.value, F, !0), ye = vn(n.value, Q);
    if (e.multiSelectionActive) {
      for (const $e of F)
        oe.push(pn($e, P));
      for (const $e of Q)
        ye.push(pn($e, P));
    }
    oe.length && e.hooks.nodesChange.trigger(oe), ye.length && e.hooks.edgesChange.trigger(ye);
  }, y = (M) => {
    if (e.multiSelectionActive) {
      const P = M.map((F) => pn(F.id, !0));
      e.hooks.nodesChange.trigger(P);
      return;
    }
    e.hooks.nodesChange.trigger(vn(t.value, new Set(M.map((P) => P.id)), !0)), e.hooks.edgesChange.trigger(vn(n.value));
  }, b = (M) => {
    if (e.multiSelectionActive) {
      const P = M.map((F) => pn(F.id, !0));
      e.hooks.edgesChange.trigger(P);
      return;
    }
    e.hooks.edgesChange.trigger(vn(n.value, new Set(M.map((P) => P.id)))), e.hooks.nodesChange.trigger(vn(t.value, /* @__PURE__ */ new Set(), !0));
  }, m = (M) => {
    h(M, !0);
  }, $ = (M) => {
    const F = (M || e.nodes).map((Q) => (Q.selected = !1, pn(Q.id, !1)));
    e.hooks.nodesChange.trigger(F);
  }, S = (M) => {
    const F = (M || e.edges).map((Q) => (Q.selected = !1, pn(Q.id, !1)));
    e.hooks.edgesChange.trigger(F);
  }, E = (M) => {
    if (!M || !M.length)
      return h([], !1);
    const P = M.reduce(
      (F, Q) => {
        const oe = pn(Q.id, !1);
        return Rn(Q) ? F.nodes.push(oe) : F.edges.push(oe), F;
      },
      { nodes: [], edges: [] }
    );
    P.nodes.length && e.hooks.nodesChange.trigger(P.nodes), P.edges.length && e.hooks.edgesChange.trigger(P.edges);
  }, g = (M) => {
    var P;
    (P = e.d3Zoom) == null || P.scaleExtent([M, e.maxZoom]), e.minZoom = M;
  }, x = (M) => {
    var P;
    (P = e.d3Zoom) == null || P.scaleExtent([e.minZoom, M]), e.maxZoom = M;
  }, k = (M) => {
    var P;
    (P = e.d3Zoom) == null || P.translateExtent(M), e.translateExtent = M;
  }, B = (M) => {
    e.nodeExtent = M, o();
  }, O = (M) => {
    var P;
    (P = e.d3Zoom) == null || P.clickDistance(M);
  }, A = (M) => {
    e.nodesDraggable = M, e.nodesConnectable = M, e.elementsSelectable = M;
  }, R = (M) => {
    const P = M instanceof Function ? M(e.nodes) : M;
    !e.initialized && !P.length || (e.nodes = $c(P, c, e.hooks.error.trigger));
  }, D = (M) => {
    const P = M instanceof Function ? M(e.edges) : M;
    if (!e.initialized && !P.length)
      return;
    const F = Os(
      P,
      e.isValidConnection,
      c,
      u,
      e.hooks.error.trigger,
      e.defaultEdgeOptions,
      e.nodes,
      e.edges
    );
    Ms(e.connectionLookup, n.value, F), e.edges = F;
  }, T = (M) => {
    const P = M instanceof Function ? M([...e.nodes, ...e.edges]) : M;
    !e.initialized && !P.length || (R(P.filter(Rn)), D(P.filter(_n)));
  }, H = (M) => {
    let P = M instanceof Function ? M(e.nodes) : M;
    P = Array.isArray(P) ? P : [P];
    const F = $c(P, c, e.hooks.error.trigger), Q = [];
    for (const oe of F)
      Q.push(hc(oe));
    Q.length && e.hooks.nodesChange.trigger(Q);
  }, _ = (M) => {
    let P = M instanceof Function ? M(e.edges) : M;
    P = Array.isArray(P) ? P : [P];
    const F = Os(
      P,
      e.isValidConnection,
      c,
      u,
      e.hooks.error.trigger,
      e.defaultEdgeOptions,
      e.nodes,
      e.edges
    ), Q = [];
    for (const oe of F)
      Q.push(hc(oe));
    Q.length && e.hooks.edgesChange.trigger(Q);
  }, I = (M, P = !0, F = !1) => {
    const Q = M instanceof Function ? M(e.nodes) : M, oe = Array.isArray(Q) ? Q : [Q], ye = [], $e = [];
    function Ne(Me) {
      const Re = a(Me);
      for (const Be of Re)
        (!Ke(Be.deletable) || Be.deletable) && $e.push(gc(Be.id, Be.source, Be.target, Be.sourceHandle, Be.targetHandle));
    }
    function Se(Me) {
      const Re = [];
      for (const Be of e.nodes)
        Be.parentNode === Me && Re.push(Be);
      if (Re.length) {
        for (const Be of Re)
          ye.push(vc(Be.id));
        P && Ne(Re);
        for (const Be of Re)
          Se(Be.id);
      }
    }
    for (const Me of oe) {
      const Re = typeof Me == "string" ? c(Me) : Me;
      Re && (Ke(Re.deletable) && !Re.deletable || (ye.push(vc(Re.id)), P && Ne([Re]), F && Se(Re.id)));
    }
    $e.length && e.hooks.edgesChange.trigger($e), ye.length && e.hooks.nodesChange.trigger(ye);
  }, C = (M) => {
    const P = M instanceof Function ? M(e.edges) : M, F = Array.isArray(P) ? P : [P], Q = [];
    for (const oe of F) {
      const ye = typeof oe == "string" ? u(oe) : oe;
      ye && (Ke(ye.deletable) && !ye.deletable || Q.push(
        gc(
          typeof oe == "string" ? oe : oe.id,
          ye.source,
          ye.target,
          ye.sourceHandle,
          ye.targetHandle
        )
      ));
    }
    e.hooks.edgesChange.trigger(Q);
  }, L = (M, P, F = !0) => {
    const Q = u(M.id);
    if (!Q)
      return !1;
    const oe = e.edges.indexOf(Q), ye = rx(M, P, Q, F, e.hooks.error.trigger);
    if (ye) {
      const [$e] = Os(
        [ye],
        e.isValidConnection,
        c,
        u,
        e.hooks.error.trigger,
        e.defaultEdgeOptions,
        e.nodes,
        e.edges
      );
      return e.edges = e.edges.map((Ne, Se) => Se === oe ? $e : Ne), Ms(e.connectionLookup, n.value, [$e]), $e;
    }
    return !1;
  }, V = (M, P, F = { replace: !1 }) => {
    const Q = u(M);
    if (!Q)
      return;
    const oe = typeof P == "function" ? P(Q) : P;
    Q.data = F.replace ? oe : { ...Q.data, ...oe };
  }, q = (M) => pc(M, e.nodes), J = (M) => {
    const P = pc(M, e.edges);
    return Ms(e.connectionLookup, n.value, P), P;
  }, ie = (M, P, F = { replace: !1 }) => {
    const Q = c(M);
    if (!Q)
      return;
    const oe = typeof P == "function" ? P(Q) : P;
    F.replace ? e.nodes.splice(e.nodes.indexOf(Q), 1, oe) : Object.assign(Q, oe);
  }, fe = (M, P, F = { replace: !1 }) => {
    const Q = c(M);
    if (!Q)
      return;
    const oe = typeof P == "function" ? P(Q) : P;
    Q.data = F.replace ? oe : { ...Q.data, ...oe };
  }, Z = (M, P, F = !1) => {
    F ? e.connectionClickStartHandle = M : e.connectionStartHandle = M, e.connectionEndHandle = null, e.connectionStatus = null, P && (e.connectionPosition = P);
  }, ee = (M, P = null, F = null) => {
    e.connectionStartHandle && (e.connectionPosition = M, e.connectionEndHandle = P, e.connectionStatus = F);
  }, te = (M, P) => {
    e.connectionPosition = { x: Number.NaN, y: Number.NaN }, e.connectionEndHandle = null, e.connectionStatus = null, P ? e.connectionClickStartHandle = null : e.connectionStartHandle = null;
  }, Y = (M) => {
    const P = AE(M), F = P ? null : To(M) ? M : c(M.id);
    return !P && !F ? [null, null, P] : [P ? M : $i(F), F, P];
  }, G = (M, P = !0, F = e.nodes) => {
    const [Q, oe, ye] = Y(M);
    if (!Q)
      return [];
    const $e = [];
    for (const Ne of F || e.nodes) {
      if (!ye && (Ne.id === oe.id || !Ne.computedPosition))
        continue;
      const Se = $i(Ne), Me = Ei(Se, Q);
      (P && Me > 0 || Me >= Se.width * Se.height || Me >= Number(Q.width) * Number(Q.height)) && $e.push(Ne);
    }
    return $e;
  }, U = (M, P, F = !0) => {
    const [Q] = Y(M);
    if (!Q)
      return !1;
    const oe = Ei(Q, P);
    return F && oe > 0 || oe >= Number(Q.width) * Number(Q.height);
  }, le = (M) => {
    const { viewport: P, dimensions: F, d3Zoom: Q, d3Selection: oe, translateExtent: ye } = e;
    if (!Q || !oe || !M.x && !M.y)
      return !1;
    const $e = so.translate(P.x + M.x, P.y + M.y).scale(P.zoom), Ne = [
      [0, 0],
      [F.width, F.height]
    ], Se = Q.constrain()($e, Ne, ye), Me = e.viewport.x !== Se.x || e.viewport.y !== Se.y || e.viewport.zoom !== Se.k;
    return Q.transform(oe, Se), Me;
  }, _e = (M) => {
    const P = M instanceof Function ? M(e) : M, F = [
      "d3Zoom",
      "d3Selection",
      "d3ZoomHandler",
      "viewportRef",
      "vueFlowRef",
      "dimensions",
      "hooks"
    ];
    Ke(P.defaultEdgeOptions) && (e.defaultEdgeOptions = P.defaultEdgeOptions);
    const Q = P.modelValue || P.nodes || P.edges ? [] : void 0;
    Q && (P.modelValue && Q.push(...P.modelValue), P.nodes && Q.push(...P.nodes), P.edges && Q.push(...P.edges), T(Q));
    const oe = () => {
      Ke(P.maxZoom) && x(P.maxZoom), Ke(P.minZoom) && g(P.minZoom), Ke(P.translateExtent) && k(P.translateExtent);
    };
    for (const ye of Object.keys(P)) {
      const $e = ye, Ne = P[$e];
      ![...wx, ...F].includes($e) && Ke(Ne) && (e[$e] = Ne);
    }
    Va(() => e.d3Zoom).not.toBeNull().then(oe), e.initialized || (e.initialized = !0);
  };
  return {
    updateNodePositions: d,
    updateNodeDimensions: p,
    setElements: T,
    setNodes: R,
    setEdges: D,
    addNodes: H,
    addEdges: _,
    removeNodes: I,
    removeEdges: C,
    findNode: c,
    findEdge: u,
    updateEdge: L,
    updateEdgeData: V,
    updateNode: ie,
    updateNodeData: fe,
    applyEdgeChanges: J,
    applyNodeChanges: q,
    addSelectedElements: m,
    addSelectedNodes: y,
    addSelectedEdges: b,
    setMinZoom: g,
    setMaxZoom: x,
    setTranslateExtent: k,
    setNodeExtent: B,
    setPaneClickDistance: O,
    removeSelectedElements: E,
    removeSelectedNodes: $,
    removeSelectedEdges: S,
    startConnection: Z,
    updateConnection: ee,
    endConnection: te,
    setInteractive: A,
    setState: _e,
    getIntersectingNodes: G,
    getIncomers: i,
    getOutgoers: s,
    getConnectedEdges: a,
    getHandleConnections: l,
    isNodeIntersecting: U,
    panBy: le,
    fitView: (M) => r.value.fitView(M),
    zoomIn: (M) => r.value.zoomIn(M),
    zoomOut: (M) => r.value.zoomOut(M),
    zoomTo: (M, P) => r.value.zoomTo(M, P),
    setViewport: (M, P) => r.value.setViewport(M, P),
    setTransform: (M, P) => r.value.setTransform(M, P),
    getViewport: () => r.value.getViewport(),
    getTransform: () => r.value.getTransform(),
    setCenter: (M, P, F) => r.value.setCenter(M, P, F),
    fitBounds: (M, P) => r.value.fitBounds(M, P),
    project: (M) => r.value.project(M),
    screenToFlowCoordinate: (M) => r.value.screenToFlowCoordinate(M),
    flowToScreenCoordinate: (M) => r.value.flowToScreenCoordinate(M),
    toObject: () => {
      const M = [], P = [];
      for (const F of e.nodes) {
        const {
          computedPosition: Q,
          handleBounds: oe,
          selected: ye,
          dimensions: $e,
          isParent: Ne,
          resizing: Se,
          dragging: Me,
          events: Re,
          ...Be
        } = F;
        M.push(Be);
      }
      for (const F of e.edges) {
        const { selected: Q, sourceNode: oe, targetNode: ye, events: $e, ...Ne } = F;
        P.push(Ne);
      }
      return JSON.parse(
        JSON.stringify({
          nodes: M,
          edges: P,
          position: [e.viewport.x, e.viewport.y],
          zoom: e.viewport.zoom,
          viewport: e.viewport
        })
      );
    },
    fromObject: (M) => new Promise((P) => {
      const { nodes: F, edges: Q, position: oe, zoom: ye, viewport: $e } = M;
      F && R(F), Q && D(Q);
      const [Ne, Se] = $e?.x && $e?.y ? [$e.x, $e.y] : oe ?? [null, null];
      if (Ne && Se) {
        const Me = $e?.zoom || ye || e.viewport.zoom;
        return Va(() => r.value.viewportInitialized).toBe(!0).then(() => {
          r.value.setViewport({
            x: Ne,
            y: Se,
            zoom: Me
          }).then(() => {
            P(!0);
          });
        });
      } else
        P(!0);
    }),
    updateNodeInternals: o,
    viewportHelper: r,
    $reset: () => {
      const M = Zp();
      if (e.edges = [], e.nodes = [], e.d3Zoom && e.d3Selection) {
        const P = so.translate(M.defaultViewport.x ?? 0, M.defaultViewport.y ?? 0).scale(rn(M.defaultViewport.zoom ?? 1, M.minZoom, M.maxZoom)), F = e.viewportRef.getBoundingClientRect(), Q = [
          [0, 0],
          [F.width, F.height]
        ], oe = e.d3Zoom.constrain()(P, Q, M.translateExtent);
        e.d3Zoom.transform(e.d3Selection, oe);
      }
      _e(M);
    },
    $destroy: () => {
    }
  };
}
const kx = ["data-id", "data-handleid", "data-nodeid", "data-handlepos"], _x = {
  name: "Handle",
  compatConfig: { MODE: 3 }
}, Dn = /* @__PURE__ */ Ce({
  ..._x,
  props: {
    id: { default: null },
    type: {},
    position: { default: () => ke.Top },
    isValidConnection: { type: Function },
    connectable: { type: [Boolean, Number, String, Function], default: void 0 },
    connectableStart: { type: Boolean, default: !0 },
    connectableEnd: { type: Boolean, default: !0 }
  },
  setup(e, { expose: t }) {
    const n = ay(e, ["position", "connectable", "connectableStart", "connectableEnd", "id"]), r = De(() => n.type ?? "source"), o = De(() => n.isValidConnection ?? null), {
      id: i,
      connectionStartHandle: s,
      connectionClickStartHandle: a,
      connectionEndHandle: l,
      vueFlowRef: c,
      nodesConnectable: u,
      noDragClassName: d,
      noPanClassName: p
    } = He(), { id: h, node: y, nodeEl: b, connectedEdges: m } = Xp(), $ = X(), S = De(() => typeof e.connectableStart < "u" ? e.connectableStart : !0), E = De(() => typeof e.connectableEnd < "u" ? e.connectableEnd : !0), g = De(
      () => {
        var D, T, H, _, I, C;
        return ((D = s.value) == null ? void 0 : D.nodeId) === h && ((T = s.value) == null ? void 0 : T.id) === e.id && ((H = s.value) == null ? void 0 : H.type) === r.value || ((_ = l.value) == null ? void 0 : _.nodeId) === h && ((I = l.value) == null ? void 0 : I.id) === e.id && ((C = l.value) == null ? void 0 : C.type) === r.value;
      }
    ), x = De(
      () => {
        var D, T, H;
        return ((D = a.value) == null ? void 0 : D.nodeId) === h && ((T = a.value) == null ? void 0 : T.id) === e.id && ((H = a.value) == null ? void 0 : H.type) === r.value;
      }
    ), { handlePointerDown: k, handleClick: B } = Yp({
      nodeId: h,
      handleId: e.id,
      isValidConnection: o,
      type: r
    }), O = j(() => typeof e.connectable == "string" && e.connectable === "single" ? !m.value.some((D) => {
      const T = D[`${r.value}Handle`];
      return D[r.value] !== h ? !1 : T ? T === e.id : !0;
    }) : typeof e.connectable == "number" ? m.value.filter((D) => {
      const T = D[`${r.value}Handle`];
      return D[r.value] !== h ? !1 : T ? T === e.id : !0;
    }).length < e.connectable : typeof e.connectable == "function" ? e.connectable(y, m.value) : Ke(e.connectable) ? e.connectable : u.value);
    Ye(() => {
      var D;
      if (!y.dimensions.width || !y.dimensions.height)
        return;
      const T = (D = y.handleBounds[r.value]) == null ? void 0 : D.find((q) => q.id === e.id);
      if (!c.value || T)
        return;
      const H = c.value.querySelector(".vue-flow__transformationpane");
      if (!b.value || !$.value || !H || !e.id)
        return;
      const _ = b.value.getBoundingClientRect(), I = $.value.getBoundingClientRect(), C = window.getComputedStyle(H), { m22: L } = new window.DOMMatrixReadOnly(C.transform), V = {
        id: e.id,
        position: e.position,
        x: (I.left - _.left) / L,
        y: (I.top - _.top) / L,
        type: r.value,
        nodeId: h,
        ...Yi($.value)
      };
      y.handleBounds[r.value] = [...y.handleBounds[r.value] ?? [], V];
    });
    function A(D) {
      const T = jl(D);
      O.value && S.value && (T && D.button === 0 || !T) && k(D);
    }
    function R(D) {
      !h || !a.value && !S.value || O.value && B(D);
    }
    return t({
      handleClick: B,
      handlePointerDown: k,
      onClick: R,
      onPointerDown: A
    }), (D, T) => (w(), N("div", {
      ref_key: "handle",
      ref: $,
      "data-id": `${f(i)}-${f(h)}-${e.id}-${r.value}`,
      "data-handleid": e.id,
      "data-nodeid": f(h),
      "data-handlepos": D.position,
      class: Ee(["vue-flow__handle", [
        `vue-flow__handle-${D.position}`,
        `vue-flow__handle-${e.id}`,
        f(d),
        f(p),
        r.value,
        {
          connectable: O.value,
          connecting: x.value,
          connectablestart: S.value,
          connectableend: E.value,
          connectionindicator: O.value && (S.value && !g.value || E.value && g.value)
        }
      ]]),
      onMousedown: A,
      onTouchstartPassive: A,
      onClick: R
    }, [
      je(D.$slots, "default", { id: D.id })
    ], 42, kx));
  }
}), Zi = function({
  sourcePosition: e = ke.Bottom,
  targetPosition: t = ke.Top,
  label: n,
  connectable: r = !0,
  isValidTargetPos: o,
  isValidSourcePos: i,
  data: s
}) {
  const a = s.label ?? n;
  return [
    Ue(Dn, { type: "target", position: t, connectable: r, isValidConnection: o }),
    typeof a != "string" && a ? Ue(a) : Ue(de, [a]),
    Ue(Dn, { type: "source", position: e, connectable: r, isValidConnection: i })
  ];
};
Zi.props = ["sourcePosition", "targetPosition", "label", "isValidTargetPos", "isValidSourcePos", "connectable", "data"];
Zi.inheritAttrs = !1;
Zi.compatConfig = { MODE: 3 };
const $x = Zi, Ji = function({
  targetPosition: e = ke.Top,
  label: t,
  connectable: n = !0,
  isValidTargetPos: r,
  data: o
}) {
  const i = o.label ?? t;
  return [
    Ue(Dn, { type: "target", position: e, connectable: n, isValidConnection: r }),
    typeof i != "string" && i ? Ue(i) : Ue(de, [i])
  ];
};
Ji.props = ["targetPosition", "label", "isValidTargetPos", "connectable", "data"];
Ji.inheritAttrs = !1;
Ji.compatConfig = { MODE: 3 };
const Ex = Ji, Qi = function({
  sourcePosition: e = ke.Bottom,
  label: t,
  connectable: n = !0,
  isValidSourcePos: r,
  data: o
}) {
  const i = o.label ?? t;
  return [
    typeof i != "string" && i ? Ue(i) : Ue(de, [i]),
    Ue(Dn, { type: "source", position: e, connectable: n, isValidConnection: r })
  ];
};
Qi.props = ["sourcePosition", "label", "isValidSourcePos", "connectable", "data"];
Qi.inheritAttrs = !1;
Qi.compatConfig = { MODE: 3 };
const xx = Qi, Cx = ["transform"], Sx = ["width", "height", "x", "y", "rx", "ry"], Nx = ["y"], Ix = {
  name: "EdgeText",
  compatConfig: { MODE: 3 }
}, Tx = /* @__PURE__ */ Ce({
  ...Ix,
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
    const t = X({ x: 0, y: 0, width: 0, height: 0 }), n = X(null), r = j(() => `translate(${e.x - t.value.width / 2} ${e.y - t.value.height / 2})`);
    Ye(o), Ie([() => e.x, () => e.y, n, () => e.label], o);
    function o() {
      if (!n.value)
        return;
      const i = n.value.getBBox();
      (i.width !== t.value.width || i.height !== t.value.height) && (t.value = i);
    }
    return (i, s) => (w(), N("g", {
      transform: r.value,
      class: "vue-flow__edge-textwrapper"
    }, [
      i.labelShowBg ? (w(), N("rect", {
        key: 0,
        class: "vue-flow__edge-textbg",
        width: `${t.value.width + 2 * i.labelBgPadding[0]}px`,
        height: `${t.value.height + 2 * i.labelBgPadding[1]}px`,
        x: -i.labelBgPadding[0],
        y: -i.labelBgPadding[1],
        style: Ge(i.labelBgStyle),
        rx: i.labelBgBorderRadius,
        ry: i.labelBgBorderRadius
      }, null, 12, Sx)) : K("", !0),
      v("text", Bo(i.$attrs, {
        ref_key: "el",
        ref: n,
        class: "vue-flow__edge-text",
        y: t.value.height / 2,
        dy: "0.3em",
        style: i.labelStyle
      }), [
        je(i.$slots, "default", {}, () => [
          typeof i.label != "string" ? (w(), ue(yn(i.label), { key: 0 })) : (w(), N(de, { key: 1 }, [
            ge(W(i.label), 1)
          ], 64))
        ])
      ], 16, Nx)
    ], 8, Cx));
  }
}), Mx = ["id", "d", "marker-end", "marker-start"], Ox = ["d", "stroke-width"], Ax = {
  name: "BaseEdge",
  inheritAttrs: !1,
  compatConfig: { MODE: 3 }
}, ur = /* @__PURE__ */ Ce({
  ...Ax,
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
    const n = X(null), r = X(null), o = X(null), i = wl();
    return t({
      pathEl: n,
      interactionEl: r,
      labelEl: o
    }), (s, a) => (w(), N(de, null, [
      v("path", Bo(f(i), {
        id: s.id,
        ref_key: "pathEl",
        ref: n,
        d: s.path,
        class: "vue-flow__edge-path",
        "marker-end": s.markerEnd,
        "marker-start": s.markerStart
      }), null, 16, Mx),
      s.interactionWidth ? (w(), N("path", {
        key: 0,
        ref_key: "interactionEl",
        ref: r,
        fill: "none",
        d: s.path,
        "stroke-width": s.interactionWidth,
        "stroke-opacity": 0,
        class: "vue-flow__edge-interaction"
      }, null, 8, Ox)) : K("", !0),
      s.label && s.labelX && s.labelY ? (w(), ue(Tx, {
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
      }, null, 8, ["x", "y", "label", "label-show-bg", "label-bg-style", "label-bg-padding", "label-bg-border-radius", "label-style"])) : K("", !0)
    ], 64));
  }
});
function Jp({
  sourceX: e,
  sourceY: t,
  targetX: n,
  targetY: r
}) {
  const o = Math.abs(n - e) / 2, i = n < e ? n + o : n - o, s = Math.abs(r - t) / 2, a = r < t ? r + s : r - s;
  return [i, a, o, s];
}
function Qp({
  sourceX: e,
  sourceY: t,
  targetX: n,
  targetY: r,
  sourceControlX: o,
  sourceControlY: i,
  targetControlX: s,
  targetControlY: a
}) {
  const l = e * 0.125 + o * 0.375 + s * 0.375 + n * 0.125, c = t * 0.125 + i * 0.375 + a * 0.375 + r * 0.125, u = Math.abs(l - e), d = Math.abs(c - t);
  return [l, c, u, d];
}
function Br(e, t) {
  return e >= 0 ? 0.5 * e : t * 25 * Math.sqrt(-e);
}
function Sc({ pos: e, x1: t, y1: n, x2: r, y2: o, c: i }) {
  let s, a;
  switch (e) {
    case ke.Left:
      s = t - Br(t - r, i), a = n;
      break;
    case ke.Right:
      s = t + Br(r - t, i), a = n;
      break;
    case ke.Top:
      s = t, a = n - Br(n - o, i);
      break;
    case ke.Bottom:
      s = t, a = n + Br(o - n, i);
      break;
  }
  return [s, a];
}
function es(e) {
  const {
    sourceX: t,
    sourceY: n,
    sourcePosition: r = ke.Bottom,
    targetX: o,
    targetY: i,
    targetPosition: s = ke.Top,
    curvature: a = 0.25
  } = e, [l, c] = Sc({
    pos: r,
    x1: t,
    y1: n,
    x2: o,
    y2: i,
    c: a
  }), [u, d] = Sc({
    pos: s,
    x1: o,
    y1: i,
    x2: t,
    y2: n,
    c: a
  }), [p, h, y, b] = Qp({
    sourceX: t,
    sourceY: n,
    targetX: o,
    targetY: i,
    sourceControlX: l,
    sourceControlY: c,
    targetControlX: u,
    targetControlY: d
  });
  return [
    `M${t},${n} C${l},${c} ${u},${d} ${o},${i}`,
    p,
    h,
    y,
    b
  ];
}
function Nc({ pos: e, x1: t, y1: n, x2: r, y2: o }) {
  let i, s;
  switch (e) {
    case ke.Left:
    case ke.Right:
      i = 0.5 * (t + r), s = n;
      break;
    case ke.Top:
    case ke.Bottom:
      i = t, s = 0.5 * (n + o);
      break;
  }
  return [i, s];
}
function eh(e) {
  const {
    sourceX: t,
    sourceY: n,
    sourcePosition: r = ke.Bottom,
    targetX: o,
    targetY: i,
    targetPosition: s = ke.Top
  } = e, [a, l] = Nc({
    pos: r,
    x1: t,
    y1: n,
    x2: o,
    y2: i
  }), [c, u] = Nc({
    pos: s,
    x1: o,
    y1: i,
    x2: t,
    y2: n
  }), [d, p, h, y] = Qp({
    sourceX: t,
    sourceY: n,
    targetX: o,
    targetY: i,
    sourceControlX: a,
    sourceControlY: l,
    targetControlX: c,
    targetControlY: u
  });
  return [
    `M${t},${n} C${a},${l} ${c},${u} ${o},${i}`,
    d,
    p,
    h,
    y
  ];
}
const Ic = {
  [ke.Left]: { x: -1, y: 0 },
  [ke.Right]: { x: 1, y: 0 },
  [ke.Top]: { x: 0, y: -1 },
  [ke.Bottom]: { x: 0, y: 1 }
};
function Rx({
  source: e,
  sourcePosition: t = ke.Bottom,
  target: n
}) {
  return t === ke.Left || t === ke.Right ? e.x < n.x ? { x: 1, y: 0 } : { x: -1, y: 0 } : e.y < n.y ? { x: 0, y: 1 } : { x: 0, y: -1 };
}
function Tc(e, t) {
  return Math.sqrt((t.x - e.x) ** 2 + (t.y - e.y) ** 2);
}
function Dx({
  source: e,
  sourcePosition: t = ke.Bottom,
  target: n,
  targetPosition: r = ke.Top,
  center: o,
  offset: i
}) {
  const s = Ic[t], a = Ic[r], l = { x: e.x + s.x * i, y: e.y + s.y * i }, c = { x: n.x + a.x * i, y: n.y + a.y * i }, u = Rx({
    source: l,
    sourcePosition: t,
    target: c
  }), d = u.x !== 0 ? "x" : "y", p = u[d];
  let h, y, b;
  const m = { x: 0, y: 0 }, $ = { x: 0, y: 0 }, [S, E, g, x] = Jp({
    sourceX: e.x,
    sourceY: e.y,
    targetX: n.x,
    targetY: n.y
  });
  if (s[d] * a[d] === -1) {
    y = o.x ?? S, b = o.y ?? E;
    const B = [
      { x: y, y: l.y },
      { x: y, y: c.y }
    ], O = [
      { x: l.x, y: b },
      { x: c.x, y: b }
    ];
    s[d] === p ? h = d === "x" ? B : O : h = d === "x" ? O : B;
  } else {
    const B = [{ x: l.x, y: c.y }], O = [{ x: c.x, y: l.y }];
    if (d === "x" ? h = s.x === p ? O : B : h = s.y === p ? B : O, t === r) {
      const H = Math.abs(e[d] - n[d]);
      if (H <= i) {
        const _ = Math.min(i - 1, i - H);
        s[d] === p ? m[d] = (l[d] > e[d] ? -1 : 1) * _ : $[d] = (c[d] > n[d] ? -1 : 1) * _;
      }
    }
    if (t !== r) {
      const H = d === "x" ? "y" : "x", _ = s[d] === a[H], I = l[H] > c[H], C = l[H] < c[H];
      (s[d] === 1 && (!_ && I || _ && C) || s[d] !== 1 && (!_ && C || _ && I)) && (h = d === "x" ? B : O);
    }
    const A = { x: l.x + m.x, y: l.y + m.y }, R = { x: c.x + $.x, y: c.y + $.y }, D = Math.max(Math.abs(A.x - h[0].x), Math.abs(R.x - h[0].x)), T = Math.max(Math.abs(A.y - h[0].y), Math.abs(R.y - h[0].y));
    D >= T ? (y = (A.x + R.x) / 2, b = h[0].y) : (y = h[0].x, b = (A.y + R.y) / 2);
  }
  return [[
    e,
    { x: l.x + m.x, y: l.y + m.y },
    ...h,
    { x: c.x + $.x, y: c.y + $.y },
    n
  ], y, b, g, x];
}
function Px(e, t, n, r) {
  const o = Math.min(Tc(e, t) / 2, Tc(t, n) / 2, r), { x: i, y: s } = t;
  if (e.x === i && i === n.x || e.y === s && s === n.y)
    return `L${i} ${s}`;
  if (e.y === s) {
    const c = e.x < n.x ? -1 : 1, u = e.y < n.y ? 1 : -1;
    return `L ${i + o * c},${s}Q ${i},${s} ${i},${s + o * u}`;
  }
  const a = e.x < n.x ? 1 : -1, l = e.y < n.y ? -1 : 1;
  return `L ${i},${s + o * l}Q ${i},${s} ${i + o * a},${s}`;
}
function Ja(e) {
  const {
    sourceX: t,
    sourceY: n,
    sourcePosition: r = ke.Bottom,
    targetX: o,
    targetY: i,
    targetPosition: s = ke.Top,
    borderRadius: a = 5,
    centerX: l,
    centerY: c,
    offset: u = 20
  } = e, [d, p, h, y, b] = Dx({
    source: { x: t, y: n },
    sourcePosition: r,
    target: { x: o, y: i },
    targetPosition: s,
    center: { x: l, y: c },
    offset: u
  });
  return [d.reduce(($, S, E) => {
    let g;
    return E > 0 && E < d.length - 1 ? g = Px(d[E - 1], S, d[E + 1], a) : g = `${E === 0 ? "M" : "L"}${S.x} ${S.y}`, $ += g, $;
  }, ""), p, h, y, b];
}
function Lx(e) {
  const { sourceX: t, sourceY: n, targetX: r, targetY: o } = e, [i, s, a, l] = Jp({
    sourceX: t,
    sourceY: n,
    targetX: r,
    targetY: o
  });
  return [`M ${t},${n}L ${r},${o}`, i, s, a, l];
}
const Bx = Ce({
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
      const [n, r, o] = Lx(e);
      return Ue(ur, {
        path: n,
        labelX: r,
        labelY: o,
        ...t,
        ...e
      });
    };
  }
}), Vx = Bx, zx = Ce({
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
      const [n, r, o] = Ja({
        ...e,
        sourcePosition: e.sourcePosition ?? ke.Bottom,
        targetPosition: e.targetPosition ?? ke.Top
      });
      return Ue(ur, {
        path: n,
        labelX: r,
        labelY: o,
        ...t,
        ...e
      });
    };
  }
}), th = zx, Fx = Ce({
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
    return () => Ue(th, { ...e, ...t, borderRadius: 0 });
  }
}), Hx = Fx, Ux = Ce({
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
      const [n, r, o] = es({
        ...e,
        sourcePosition: e.sourcePosition ?? ke.Bottom,
        targetPosition: e.targetPosition ?? ke.Top
      });
      return Ue(ur, {
        path: n,
        labelX: r,
        labelY: o,
        ...t,
        ...e
      });
    };
  }
}), qx = Ux, Wx = Ce({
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
      const [n, r, o] = eh({
        ...e,
        sourcePosition: e.sourcePosition ?? ke.Bottom,
        targetPosition: e.targetPosition ?? ke.Top
      });
      return Ue(ur, {
        path: n,
        labelX: r,
        labelY: o,
        ...t,
        ...e
      });
    };
  }
}), jx = Wx, Gx = {
  input: xx,
  default: $x,
  output: Ex
}, Yx = {
  default: qx,
  straight: Vx,
  step: Hx,
  smoothstep: th,
  simplebezier: jx
};
function Xx(e, t, n) {
  const r = j(() => (b) => t.value.get(b)), o = j(() => (b) => n.value.get(b)), i = j(() => {
    const b = {
      ...Yx,
      ...e.edgeTypes
    }, m = Object.keys(b);
    for (const $ of e.edges)
      $.type && !m.includes($.type) && (b[$.type] = $.type);
    return b;
  }), s = j(() => {
    const b = {
      ...Gx,
      ...e.nodeTypes
    }, m = Object.keys(b);
    for (const $ of e.nodes)
      $.type && !m.includes($.type) && (b[$.type] = $.type);
    return b;
  }), a = j(() => e.onlyRenderVisibleElements ? Bp(
    e.nodes,
    {
      x: 0,
      y: 0,
      width: e.dimensions.width,
      height: e.dimensions.height
    },
    e.viewport,
    !0
  ) : e.nodes), l = j(() => {
    if (e.onlyRenderVisibleElements) {
      const b = [];
      for (const m of e.edges) {
        const $ = t.value.get(m.source), S = t.value.get(m.target);
        jE({
          sourcePos: $.computedPosition || { x: 0, y: 0 },
          targetPos: S.computedPosition || { x: 0, y: 0 },
          sourceWidth: $.dimensions.width,
          sourceHeight: $.dimensions.height,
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
  }), c = j(() => [...a.value, ...l.value]), u = j(() => {
    const b = [];
    for (const m of e.nodes)
      m.selected && b.push(m);
    return b;
  }), d = j(() => {
    const b = [];
    for (const m of e.edges)
      m.selected && b.push(m);
    return b;
  }), p = j(() => [
    ...u.value,
    ...d.value
  ]), h = j(() => {
    const b = [];
    for (const m of e.nodes)
      m.dimensions.width && m.dimensions.height && m.handleBounds !== void 0 && b.push(m);
    return b;
  }), y = j(
    () => a.value.length > 0 && h.value.length === a.value.length
  );
  return {
    getNode: r,
    getEdge: o,
    getElements: c,
    getEdgeTypes: i,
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
    const n = (t = co()) == null ? void 0 : t.appContext.app, r = n?.config.globalProperties.$vueFlowStorage ?? Tn.instance;
    return Tn.instance = r ?? new Tn(), n && (n.config.globalProperties.$vueFlowStorage = Tn.instance), Tn.instance;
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
    const r = Zp(), o = bl(r), i = {};
    for (const [p, h] of Object.entries(o.hooks)) {
      const y = `on${p.charAt(0).toUpperCase() + p.slice(1)}`;
      i[y] = h.on;
    }
    const s = {};
    for (const [p, h] of Object.entries(o.hooks))
      s[p] = h.trigger;
    const a = j(() => {
      const p = /* @__PURE__ */ new Map();
      for (const h of o.nodes)
        p.set(h.id, h);
      return p;
    }), l = j(() => {
      const p = /* @__PURE__ */ new Map();
      for (const h of o.edges)
        p.set(h.id, h);
      return p;
    }), c = Xx(o, a, l), u = bx(o, a, l);
    u.setState({ ...o, ...n });
    const d = {
      ...i,
      ...c,
      ...u,
      ...H0(o),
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
  const t = Tn.getInstance(), n = kf(), r = typeof e == "object", o = r ? e : { id: e }, i = o.id, s = i ?? n?.vueFlowId;
  let a;
  if (n) {
    const l = qt(Cc, null);
    typeof l < "u" && l !== null && (!s || l.id === s) && (a = l);
  }
  if (a || s && (a = t.get(s)), !a || s && a.id !== s) {
    const l = i ?? t.getId(), c = t.create(l, o);
    a = c, (n ?? _f(!0)).run(() => {
      Ie(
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
      ), Ho(() => {
        if (a) {
          const d = t.get(a.id);
          d ? d.$destroy() : lr(`No store instance found for id ${a.id} in storage.`);
        }
      });
    });
  } else
    r && a.setState(o);
  if (n && (tn(Cc, a), n.vueFlowId = a.id), r) {
    const l = co();
    l?.type.name !== "VueFlow" && a.emits.error(new nt(Qe.USEVUEFLOW_OPTIONS));
  }
  return a;
}
function Kx(e) {
  const { emits: t, dimensions: n } = He();
  let r;
  Ye(() => {
    const o = () => {
      var i, s;
      if (!e.value || !(((s = (i = e.value).checkVisibility) == null ? void 0 : s.call(i)) ?? !0))
        return;
      const a = Yi(e.value);
      (a.width === 0 || a.height === 0) && t.error(new nt(Qe.MISSING_VIEWPORT_DIMENSIONS)), n.value = { width: a.width || 500, height: a.height || 500 };
    };
    o(), window.addEventListener("resize", o), e.value && (r = new ResizeObserver(() => o()), r.observe(e.value)), lt(() => {
      window.removeEventListener("resize", o), r && e.value && r.unobserve(e.value);
    });
  });
}
const Zx = {
  name: "UserSelection",
  compatConfig: { MODE: 3 }
}, Jx = /* @__PURE__ */ Ce({
  ...Zx,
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
}), Qx = ["tabIndex"], eC = {
  name: "NodesSelection",
  compatConfig: { MODE: 3 }
}, tC = /* @__PURE__ */ Ce({
  ...eC,
  setup(e) {
    const { emits: t, viewport: n, getSelectedNodes: r, noPanClassName: o, disableKeyboardA11y: i, userSelectionActive: s } = He(), a = Kp(), l = X(null), c = jp({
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
    Ye(() => {
      var y;
      i.value || (y = l.value) == null || y.focus({ preventScroll: !0 });
    });
    const u = j(() => ql(r.value)), d = j(() => ({
      width: `${u.value.width}px`,
      height: `${u.value.height}px`,
      top: `${u.value.y}px`,
      left: `${u.value.x}px`
    }));
    function p(y) {
      t.selectionContextMenu({ event: y, nodes: r.value });
    }
    function h(y) {
      i.value || Qn[y.key] && (y.preventDefault(), a(
        {
          x: Qn[y.key].x,
          y: Qn[y.key].y
        },
        y.shiftKey
      ));
    }
    return (y, b) => !f(s) && u.value.width && u.value.height ? (w(), N("div", {
      key: 0,
      class: Ee(["vue-flow__nodesselection vue-flow__container", f(o)]),
      style: Ge({ transform: `translate(${f(n).x}px,${f(n).y}px) scale(${f(n).zoom})` })
    }, [
      v("div", {
        ref_key: "el",
        ref: l,
        class: Ee([{ dragging: f(c) }, "vue-flow__nodesselection-rect"]),
        style: Ge(d.value),
        tabIndex: f(i) ? void 0 : -1,
        onContextmenu: p,
        onKeydown: h
      }, null, 46, Qx)
    ], 6)) : K("", !0);
  }
});
function nC(e, t) {
  return {
    x: e.clientX - t.left,
    y: e.clientY - t.top
  };
}
const oC = {
  name: "Pane",
  compatConfig: { MODE: 3 }
}, rC = /* @__PURE__ */ Ce({
  ...oC,
  props: {
    isSelecting: { type: Boolean },
    selectionKeyPressed: { type: Boolean }
  },
  setup(e) {
    const {
      vueFlowRef: t,
      nodes: n,
      viewport: r,
      emits: o,
      userSelectionActive: i,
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
      multiSelectionActive: $,
      edgeLookup: S,
      nodeLookup: E,
      connectionLookup: g,
      defaultEdgeOptions: x,
      connectionStartHandle: k,
      panOnDrag: B
    } = He(), O = ht(null), A = ht(/* @__PURE__ */ new Set()), R = ht(/* @__PURE__ */ new Set()), D = ht(null), T = De(() => l.value && (e.isSelecting || i.value)), H = De(() => k.value !== null);
    let _ = !1, I = !1;
    const C = Lo(b, { actInsideInputWithModifier: !1 }), L = Lo(m);
    Ie(C, (te) => {
      te && (p(d.value), h(u.value), c.value = !1);
    }), Ie(L, (te) => {
      $.value = te;
    });
    function V(te, Y) {
      return (G) => {
        G.target === Y && te?.(G);
      };
    }
    function q(te) {
      if (_ || H.value) {
        _ = !1;
        return;
      }
      o.paneClick(te), s(), c.value = !1;
    }
    function J(te) {
      var Y;
      if (Array.isArray(B.value) && ((Y = B.value) != null && Y.includes(2))) {
        te.preventDefault();
        return;
      }
      o.paneContextMenu(te);
    }
    function ie(te) {
      o.paneScroll(te);
    }
    function fe(te) {
      var Y, G, U;
      if (D.value = ((Y = t.value) == null ? void 0 : Y.getBoundingClientRect()) ?? null, !l.value || !e.isSelecting || te.button !== 0 || te.target !== O.value || !D.value)
        return;
      (U = (G = te.target) == null ? void 0 : G.setPointerCapture) == null || U.call(G, te.pointerId);
      const { x: le, y: _e } = nC(te, D.value);
      I = !0, _ = !1, s(), a.value = {
        width: 0,
        height: 0,
        startX: le,
        startY: _e,
        x: le,
        y: _e
      }, o.selectionStart(te);
    }
    function Z(te) {
      var Y;
      if (!D.value || !a.value)
        return;
      _ = !0;
      const { x: G, y: U } = Pt(te, D.value), { startX: le = 0, startY: _e = 0 } = a.value, Oe = {
        startX: le,
        startY: _e,
        x: G < le ? G : le,
        y: U < _e ? U : _e,
        width: Math.abs(G - le),
        height: Math.abs(U - _e)
      }, we = A.value, ae = R.value;
      A.value = new Set(
        Bp(n.value, Oe, r.value, y.value === Ul.Partial, !0).map(
          (P) => P.id
        )
      ), R.value = /* @__PURE__ */ new Set();
      const M = ((Y = x.value) == null ? void 0 : Y.selectable) ?? !0;
      for (const P of A.value) {
        const F = g.value.get(P);
        if (F)
          for (const { edgeId: Q } of F.values()) {
            const oe = S.value.get(Q);
            oe && (oe.selectable ?? M) && R.value.add(Q);
          }
      }
      if (!xc(we, A.value)) {
        const P = vn(E.value, A.value, !0);
        o.nodesChange(P);
      }
      if (!xc(ae, R.value)) {
        const P = vn(S.value, R.value);
        o.edgesChange(P);
      }
      a.value = Oe, i.value = !0, c.value = !1;
    }
    function ee(te) {
      var Y;
      te.button !== 0 || !I || ((Y = te.target) == null || Y.releasePointerCapture(te.pointerId), !i.value && a.value && te.target === O.value && q(te), i.value = !1, a.value = null, c.value = A.value.size > 0, o.selectionEnd(te), e.selectionKeyPressed && (_ = !1), I = !1);
    }
    return (te, Y) => (w(), N("div", {
      ref_key: "container",
      ref: O,
      class: Ee(["vue-flow__pane vue-flow__container", { selection: te.isSelecting }]),
      onClick: Y[0] || (Y[0] = (G) => T.value ? void 0 : V(q, O.value)(G)),
      onContextmenu: Y[1] || (Y[1] = (G) => V(J, O.value)(G)),
      onWheelPassive: Y[2] || (Y[2] = (G) => V(ie, O.value)(G)),
      onPointerenter: Y[3] || (Y[3] = (G) => T.value ? void 0 : f(o).paneMouseEnter(G)),
      onPointerdown: Y[4] || (Y[4] = (G) => T.value ? fe(G) : f(o).paneMouseMove(G)),
      onPointermove: Y[5] || (Y[5] = (G) => T.value ? Z(G) : f(o).paneMouseMove(G)),
      onPointerup: Y[6] || (Y[6] = (G) => T.value ? ee(G) : void 0),
      onPointerleave: Y[7] || (Y[7] = (G) => f(o).paneMouseLeave(G))
    }, [
      je(te.$slots, "default"),
      f(i) && f(a) ? (w(), ue(Jx, {
        key: 0,
        "user-selection-rect": f(a)
      }, null, 8, ["user-selection-rect"])) : K("", !0),
      f(c) && f(d).length ? (w(), ue(tC, { key: 1 })) : K("", !0)
    ], 34));
  }
}), iC = {
  name: "Transform",
  compatConfig: { MODE: 3 }
}, sC = /* @__PURE__ */ Ce({
  ...iC,
  setup(e) {
    const { viewport: t, fitViewOnInit: n, fitViewOnInitDone: r } = He(), o = j(() => n.value ? !r.value : !1), i = j(() => `translate(${t.value.x}px,${t.value.y}px) scale(${t.value.zoom})`);
    return (s, a) => (w(), N("div", {
      class: "vue-flow__transformationpane vue-flow__container",
      style: Ge({ transform: i.value, opacity: o.value ? 0 : void 0 })
    }, [
      je(s.$slots, "default")
    ], 4));
  }
}), aC = {
  name: "Viewport",
  compatConfig: { MODE: 3 }
}, lC = /* @__PURE__ */ Ce({
  ...aC,
  setup(e) {
    const {
      minZoom: t,
      maxZoom: n,
      defaultViewport: r,
      translateExtent: o,
      zoomActivationKeyCode: i,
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
      noPanClassName: $,
      emits: S,
      connectionStartHandle: E,
      userSelectionActive: g,
      paneDragging: x,
      d3Zoom: k,
      d3Selection: B,
      d3ZoomHandler: O,
      viewport: A,
      viewportRef: R,
      paneClickDistance: D
    } = He();
    Kx(R);
    const T = ht(!1), H = ht(!1);
    let _ = null, I = !1, C = 0, L = {
      x: 0,
      y: 0,
      zoom: 0
    };
    const V = Lo(a), q = Lo(s), J = Lo(i), ie = De(
      () => (!q.value || q.value && s.value === !0) && (V.value || d.value)
    ), fe = De(() => V.value || l.value), Z = De(() => s.value === !0 && ie.value !== !0), ee = De(
      () => q.value && s.value !== !0 || g.value || Z.value
    ), te = De(() => E.value !== null);
    Ye(() => {
      if (!R.value) {
        lr("Viewport element is missing");
        return;
      }
      const _e = R.value, Oe = _e.getBoundingClientRect(), we = CE().clickDistance(D.value).scaleExtent([t.value, n.value]).translateExtent(o.value), ae = xt(_e).call(we), M = ae.on("wheel.zoom"), P = so.translate(r.value.x ?? 0, r.value.y ?? 0).scale(rn(r.value.zoom ?? 1, t.value, n.value)), F = [
        [0, 0],
        [Oe.width, Oe.height]
      ], Q = we.constrain()(P, F, o.value);
      we.transform(ae, Q), we.wheelDelta(Xa), k.value = we, B.value = ae, O.value = M, A.value = { x: Q.x, y: Q.y, zoom: Q.k }, we.on("start", (oe) => {
        var ye;
        if (!oe.sourceEvent)
          return null;
        C = oe.sourceEvent.button, T.value = !0;
        const $e = U(oe.transform);
        ((ye = oe.sourceEvent) == null ? void 0 : ye.type) === "mousedown" && (x.value = !0), L = $e, S.viewportChangeStart($e), S.moveStart({ event: oe, flowTransform: $e });
      }), we.on("end", (oe) => {
        if (!oe.sourceEvent)
          return null;
        if (T.value = !1, x.value = !1, Y(ie.value, C ?? 0) && !I && S.paneContextMenu(oe.sourceEvent), I = !1, G(L, oe.transform)) {
          const ye = U(oe.transform);
          L = ye, S.viewportChangeEnd(ye), S.moveEnd({ event: oe, flowTransform: ye });
        }
      }), we.filter((oe) => {
        var ye;
        const $e = J.value || y.value, Ne = h.value && oe.ctrlKey, Se = oe.button, Me = oe.type === "wheel";
        if (Se === 1 && oe.type === "mousedown" && (le(oe, "vue-flow__node") || le(oe, "vue-flow__edge")))
          return !0;
        if (!ie.value && !$e && !fe.value && !p.value && !h.value || g.value || te.value && !Me || !p.value && oe.type === "dblclick" || le(oe, m.value) && Me || le(oe, $.value) && (!Me || fe.value && Me && !J.value) || !h.value && oe.ctrlKey && Me || !$e && !fe.value && !Ne && Me)
          return !1;
        if (!h && oe.type === "touchstart" && ((ye = oe.touches) == null ? void 0 : ye.length) > 1)
          return oe.preventDefault(), !1;
        if (!ie.value && (oe.type === "mousedown" || oe.type === "touchstart") || Z.value && Array.isArray(d.value) && d.value.includes(0) && Se === 0 || Array.isArray(d.value) && !d.value.includes(Se) && (oe.type === "mousedown" || oe.type === "touchstart"))
          return !1;
        const Re = Array.isArray(d.value) && d.value.includes(Se) || s.value === !0 && Array.isArray(d.value) && !d.value.includes(0) || !Se || Se <= 1;
        return (!oe.ctrlKey || V.value || Me) && Re;
      }), Ie(
        [g, ie],
        () => {
          g.value && !T.value ? we.on("zoom", null) : g.value || we.on("zoom", (oe) => {
            A.value = { x: oe.transform.x, y: oe.transform.y, zoom: oe.transform.k };
            const ye = U(oe.transform);
            I = Y(ie.value, C ?? 0), S.viewportChange(ye), S.move({ event: oe, flowTransform: ye });
          });
        },
        { immediate: !0 }
      ), Ie(
        [g, fe, c, J, h, b, m],
        () => {
          fe.value && !J.value && !g.value ? ae.on(
            "wheel.zoom",
            (oe) => {
              if (le(oe, m.value))
                return !1;
              const ye = J.value || y.value, $e = h.value && oe.ctrlKey;
              if (!(!b.value || fe.value || ye || $e))
                return !1;
              oe.preventDefault(), oe.stopImmediatePropagation();
              const Se = ae.property("__zoom").k || 1, Me = Ko();
              if (!V.value && oe.ctrlKey && h.value && Me) {
                const ho = At(oe), Hn = Xa(oe), $n = Se * 2 ** Hn;
                we.scaleTo(ae, $n, ho, oe);
                return;
              }
              const Re = oe.deltaMode === 1 ? 20 : 1;
              let Be = c.value === Po.Vertical ? 0 : oe.deltaX * Re, ot = c.value === Po.Horizontal ? 0 : oe.deltaY * Re;
              !Me && oe.shiftKey && c.value !== Po.Vertical && !Be && ot && (Be = ot, ot = 0), we.translateBy(
                ae,
                -(Be / Se) * u.value,
                -(ot / Se) * u.value
              );
              const dt = U(ae.property("__zoom"));
              _ && clearTimeout(_), H.value ? (S.move({ event: oe, flowTransform: dt }), S.viewportChange(dt), _ = setTimeout(() => {
                S.moveEnd({ event: oe, flowTransform: dt }), S.viewportChangeEnd(dt), H.value = !1;
              }, 150)) : (H.value = !0, S.moveStart({ event: oe, flowTransform: dt }), S.viewportChangeStart(dt));
            },
            { passive: !1 }
          ) : typeof M < "u" && ae.on(
            "wheel.zoom",
            function(oe, ye) {
              const $e = !b.value && oe.type === "wheel" && !oe.ctrlKey, Ne = J.value || y.value, Se = h.value && oe.ctrlKey;
              if (!Ne && !l.value && !Se && oe.type === "wheel" || $e || le(oe, m.value))
                return null;
              oe.preventDefault(), M.call(this, oe, ye);
            },
            { passive: !1 }
          );
        },
        { immediate: !0 }
      );
    });
    function Y(_e, Oe) {
      return Oe === 2 && Array.isArray(_e) && _e.includes(2);
    }
    function G(_e, Oe) {
      return _e.x !== Oe.x && !Number.isNaN(Oe.x) || _e.y !== Oe.y && !Number.isNaN(Oe.y) || _e.zoom !== Oe.k && !Number.isNaN(Oe.k);
    }
    function U(_e) {
      return {
        x: _e.x,
        y: _e.y,
        zoom: _e.k
      };
    }
    function le(_e, Oe) {
      return _e.target.closest(`.${Oe}`);
    }
    return (_e, Oe) => (w(), N("div", {
      ref_key: "viewportRef",
      ref: R,
      class: "vue-flow__viewport vue-flow__container"
    }, [
      z(rC, {
        "is-selecting": ee.value,
        "selection-key-pressed": f(q),
        class: Ee({
          connecting: te.value,
          dragging: f(x),
          draggable: f(d) === !0 || Array.isArray(f(d)) && f(d).includes(0)
        })
      }, {
        default: se(() => [
          z(sC, null, {
            default: se(() => [
              je(_e.$slots, "default")
            ]),
            _: 3
          })
        ]),
        _: 3
      }, 8, ["is-selecting", "selection-key-pressed", "class"])
    ], 512));
  }
}), uC = ["id"], cC = ["id"], dC = ["id"], fC = {
  name: "A11yDescriptions",
  compatConfig: { MODE: 3 }
}, pC = /* @__PURE__ */ Ce({
  ...fC,
  setup(e) {
    const { id: t, disableKeyboardA11y: n, ariaLiveMessage: r } = He();
    return (o, i) => (w(), N(de, null, [
      v("div", {
        id: `${f(Ip)}-${f(t)}`,
        style: { display: "none" }
      }, " Press enter or space to select a node. " + W(f(n) ? "" : "You can then use the arrow keys to move the node around.") + " You can then use the arrow keys to move the node around, press delete to remove it and press escape to cancel. ", 9, uC),
      v("div", {
        id: `${f(Tp)}-${f(t)}`,
        style: { display: "none" }
      }, " Press enter or space to select an edge. You can then press delete to remove it or press escape to cancel. ", 8, cC),
      f(n) ? K("", !0) : (w(), N("div", {
        key: 0,
        id: `${f(OE)}-${f(t)}`,
        "aria-live": "assertive",
        "aria-atomic": "true",
        style: { position: "absolute", width: "1px", height: "1px", margin: "-1px", border: "0", padding: "0", overflow: "hidden", clip: "rect(0px, 0px, 0px, 0px)", "clip-path": "inset(100%)" }
      }, W(f(r)), 9, dC))
    ], 64));
  }
});
function hC() {
  const e = He();
  Ie(
    () => e.viewportHelper.value.viewportInitialized,
    (t) => {
      t && setTimeout(() => {
        e.emits.init(e), e.emits.paneReady(e);
      }, 1);
    }
  );
}
function vC(e, t, n) {
  return n === ke.Left ? e - t : n === ke.Right ? e + t : e;
}
function gC(e, t, n) {
  return n === ke.Top ? e - t : n === ke.Bottom ? e + t : e;
}
const Yl = function({
  radius: e = 10,
  centerX: t = 0,
  centerY: n = 0,
  position: r = ke.Top,
  type: o
}) {
  return Ue("circle", {
    class: `vue-flow__edgeupdater vue-flow__edgeupdater-${o}`,
    cx: vC(t, e, r),
    cy: gC(n, e, r),
    r: e,
    stroke: "transparent",
    fill: "transparent"
  });
};
Yl.props = ["radius", "centerX", "centerY", "position", "type"];
Yl.compatConfig = { MODE: 3 };
const Mc = Yl, mC = Ce({
  name: "Edge",
  compatConfig: { MODE: 3 },
  props: ["id"],
  setup(e) {
    const {
      id: t,
      addSelectedEdges: n,
      connectionMode: r,
      edgeUpdaterRadius: o,
      emits: i,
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
      edgesFocusable: $,
      hooks: S
    } = He(), E = j(() => u(e.id)), { emit: g, on: x } = lx(E.value, i), k = qt(Ki), B = co(), O = X(!1), A = X(!1), R = X(""), D = X(null), T = X("source"), H = X(null), _ = De(
      () => typeof E.value.selectable > "u" ? b.value : E.value.selectable
    ), I = De(() => typeof E.value.updatable > "u" ? m.value : E.value.updatable), C = De(() => typeof E.value.focusable > "u" ? $.value : E.value.focusable);
    tn(ix, e.id), tn(sx, H);
    const L = j(() => E.value.class instanceof Function ? E.value.class(E.value) : E.value.class), V = j(() => E.value.style instanceof Function ? E.value.style(E.value) : E.value.style), q = j(() => {
      const P = E.value.type || "default", F = k?.[`edge-${P}`];
      if (F)
        return F;
      let Q = E.value.template ?? l.value[P];
      if (typeof Q == "string" && B) {
        const oe = Object.keys(B.appContext.components);
        oe && oe.includes(P) && (Q = Ef(P, !1));
      }
      return Q && typeof Q != "string" ? Q : (i.error(new nt(Qe.EDGE_TYPE_MISSING, Q)), !1);
    }), { handlePointerDown: J } = Yp({
      nodeId: R,
      handleId: D,
      type: T,
      isValidConnection: p,
      edgeUpdaterType: T,
      onEdgeUpdate: Z,
      onEdgeUpdateEnd: ee
    });
    return () => {
      const P = d(E.value.source), F = d(E.value.target), Q = "pathOptions" in E.value ? E.value.pathOptions : {};
      if (!P && !F)
        return i.error(new nt(Qe.EDGE_SOURCE_TARGET_MISSING, E.value.id, E.value.source, E.value.target)), null;
      if (!P)
        return i.error(new nt(Qe.EDGE_SOURCE_MISSING, E.value.id, E.value.source)), null;
      if (!F)
        return i.error(new nt(Qe.EDGE_TARGET_MISSING, E.value.id, E.value.target)), null;
      if (!E.value || E.value.hidden || P.hidden || F.hidden)
        return null;
      let oe;
      r.value === kn.Strict ? oe = P.handleBounds.source : oe = [...P.handleBounds.source || [], ...P.handleBounds.target || []];
      const ye = wc(oe, E.value.sourceHandle);
      let $e;
      r.value === kn.Strict ? $e = F.handleBounds.target : $e = [...F.handleBounds.target || [], ...F.handleBounds.source || []];
      const Ne = wc($e, E.value.targetHandle), Se = ye?.position || ke.Bottom, Me = Ne?.position || ke.Top, { x: Re, y: Be } = ao(P, ye, Se), { x: ot, y: dt } = ao(F, Ne, Me);
      return E.value.sourceX = Re, E.value.sourceY = Be, E.value.targetX = ot, E.value.targetY = dt, Ue(
        "g",
        {
          ref: H,
          key: e.id,
          "data-id": e.id,
          class: [
            "vue-flow__edge",
            `vue-flow__edge-${q.value === !1 ? "default" : E.value.type || "default"}`,
            a.value,
            L.value,
            {
              updating: O.value,
              selected: E.value.selected,
              animated: E.value.animated,
              inactive: !_.value && !S.value.edgeClick.hasListeners()
            }
          ],
          tabIndex: C.value ? 0 : void 0,
          "aria-label": E.value.ariaLabel === null ? void 0 : E.value.ariaLabel ?? `Edge from ${E.value.source} to ${E.value.target}`,
          "aria-describedby": C.value ? `${Tp}-${t}` : void 0,
          "aria-roledescription": "edge",
          role: C.value ? "group" : "img",
          ...E.value.domAttributes,
          onClick: Y,
          onContextmenu: G,
          onDblclick: U,
          onMouseenter: le,
          onMousemove: _e,
          onMouseleave: Oe,
          onKeyDown: C.value ? M : void 0
        },
        [
          A.value ? null : Ue(q.value === !1 ? l.value.default : q.value, {
            id: e.id,
            sourceNode: P,
            targetNode: F,
            source: E.value.source,
            target: E.value.target,
            type: E.value.type,
            updatable: I.value,
            selected: E.value.selected,
            animated: E.value.animated,
            label: E.value.label,
            labelStyle: E.value.labelStyle,
            labelShowBg: E.value.labelShowBg,
            labelBgStyle: E.value.labelBgStyle,
            labelBgPadding: E.value.labelBgPadding,
            labelBgBorderRadius: E.value.labelBgBorderRadius,
            data: E.value.data,
            events: { ...E.value.events, ...x },
            style: V.value,
            markerStart: `url('#${Xo(E.value.markerStart, t)}')`,
            markerEnd: `url('#${Xo(E.value.markerEnd, t)}')`,
            sourcePosition: Se,
            targetPosition: Me,
            sourceX: Re,
            sourceY: Be,
            targetX: ot,
            targetY: dt,
            sourceHandleId: E.value.sourceHandle,
            targetHandleId: E.value.targetHandle,
            interactionWidth: E.value.interactionWidth,
            ...Q
          }),
          [
            I.value === "source" || I.value === !0 ? [
              Ue(
                "g",
                {
                  onMousedown: we,
                  onMouseenter: ie,
                  onMouseout: fe
                },
                Ue(Mc, {
                  position: Se,
                  centerX: Re,
                  centerY: Be,
                  radius: o.value,
                  type: "source",
                  "data-type": "source"
                })
              )
            ] : null,
            I.value === "target" || I.value === !0 ? [
              Ue(
                "g",
                {
                  onMousedown: ae,
                  onMouseenter: ie,
                  onMouseout: fe
                },
                Ue(Mc, {
                  position: Me,
                  centerX: ot,
                  centerY: dt,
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
    function ie() {
      O.value = !0;
    }
    function fe() {
      O.value = !1;
    }
    function Z(P, F) {
      g.update({ event: P, edge: E.value, connection: F });
    }
    function ee(P) {
      g.updateEnd({ event: P, edge: E.value }), A.value = !1;
    }
    function te(P, F) {
      P.button === 0 && (A.value = !0, R.value = F ? E.value.target : E.value.source, D.value = (F ? E.value.targetHandle : E.value.sourceHandle) ?? null, T.value = F ? "target" : "source", g.updateStart({ event: P, edge: E.value }), J(P));
    }
    function Y(P) {
      var F;
      const Q = { event: P, edge: E.value };
      _.value && (s.value = !1, E.value.selected && h.value ? (c([E.value]), (F = H.value) == null || F.blur()) : n([E.value])), g.click(Q);
    }
    function G(P) {
      g.contextMenu({ event: P, edge: E.value });
    }
    function U(P) {
      g.doubleClick({ event: P, edge: E.value });
    }
    function le(P) {
      g.mouseEnter({ event: P, edge: E.value });
    }
    function _e(P) {
      g.mouseMove({ event: P, edge: E.value });
    }
    function Oe(P) {
      g.mouseLeave({ event: P, edge: E.value });
    }
    function we(P) {
      te(P, !0);
    }
    function ae(P) {
      te(P, !1);
    }
    function M(P) {
      var F;
      !y.value && Mp.includes(P.key) && _.value && (P.key === "Escape" ? ((F = H.value) == null || F.blur(), c([u(e.id)])) : n([u(e.id)]));
    }
  }
}), yC = mC, wC = Ce({
  name: "ConnectionLine",
  compatConfig: { MODE: 3 },
  setup() {
    var e;
    const {
      id: t,
      connectionMode: n,
      connectionStartHandle: r,
      connectionEndHandle: o,
      connectionPosition: i,
      connectionLineType: s,
      connectionLineStyle: a,
      connectionLineOptions: l,
      connectionStatus: c,
      viewport: u,
      findNode: d
    } = He(), p = (e = qt(Ki)) == null ? void 0 : e["connection-line"], h = j(() => {
      var S;
      return d((S = r.value) == null ? void 0 : S.nodeId);
    }), y = j(() => {
      var S;
      return d((S = o.value) == null ? void 0 : S.nodeId) ?? null;
    }), b = j(() => ({
      x: (i.value.x - u.value.x) / u.value.zoom,
      y: (i.value.y - u.value.y) / u.value.zoom
    })), m = j(
      () => l.value.markerStart ? `url(#${Xo(l.value.markerStart, t)})` : ""
    ), $ = j(
      () => l.value.markerEnd ? `url(#${Xo(l.value.markerEnd, t)})` : ""
    );
    return () => {
      var S, E, g;
      if (!h.value || !r.value)
        return null;
      const x = r.value.id, k = r.value.type, B = h.value.handleBounds;
      let O = B?.[k] ?? [];
      if (n.value === kn.Loose) {
        const V = B?.[k === "source" ? "target" : "source"] ?? [];
        O = [...O, ...V];
      }
      if (!O)
        return null;
      const A = (x ? O.find((V) => V.id === x) : O[0]) ?? null, R = A?.position ?? ke.Top, { x: D, y: T } = ao(h.value, A, R);
      let H = null;
      y.value && (n.value === kn.Strict ? H = ((S = y.value.handleBounds[k === "source" ? "target" : "source"]) == null ? void 0 : S.find(
        (V) => {
          var q;
          return V.id === ((q = o.value) == null ? void 0 : q.id);
        }
      )) || null : H = ((E = [...y.value.handleBounds.source ?? [], ...y.value.handleBounds.target ?? []]) == null ? void 0 : E.find(
        (V) => {
          var q;
          return V.id === ((q = o.value) == null ? void 0 : q.id);
        }
      )) || null);
      const _ = ((g = o.value) == null ? void 0 : g.position) ?? (R ? Ka[R] : null);
      if (!R || !_)
        return null;
      const I = s.value ?? l.value.type ?? Nn.Bezier;
      let C = "";
      const L = {
        sourceX: D,
        sourceY: T,
        sourcePosition: R,
        targetX: b.value.x,
        targetY: b.value.y,
        targetPosition: _
      };
      return I === Nn.Bezier ? [C] = es(L) : I === Nn.Step ? [C] = Ja({
        ...L,
        borderRadius: 0
      }) : I === Nn.SmoothStep ? [C] = Ja(L) : I === Nn.SimpleBezier ? [C] = eh(L) : C = `M${D},${T} ${b.value.x},${b.value.y}`, Ue(
        "svg",
        { class: "vue-flow__edges vue-flow__connectionline vue-flow__container" },
        Ue(
          "g",
          { class: "vue-flow__connection" },
          p ? Ue(p, {
            sourceX: D,
            sourceY: T,
            sourcePosition: R,
            targetX: b.value.x,
            targetY: b.value.y,
            targetPosition: _,
            sourceNode: h.value,
            sourceHandle: A,
            targetNode: y.value,
            targetHandle: H,
            markerEnd: $.value,
            markerStart: m.value,
            connectionStatus: c.value
          }) : Ue("path", {
            d: C,
            class: [l.value.class, c.value, "vue-flow__connection-path"],
            style: {
              ...a.value,
              ...l.value.style
            },
            "marker-end": $.value,
            "marker-start": m.value
          })
        )
      );
    };
  }
}), bC = wC, kC = ["id", "markerWidth", "markerHeight", "markerUnits", "orient"], _C = {
  name: "MarkerType",
  compatConfig: { MODE: 3 }
}, $C = /* @__PURE__ */ Ce({
  ..._C,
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
      t.type === f(_i).ArrowClosed ? (w(), N("polyline", {
        key: 0,
        style: Ge({
          stroke: t.color,
          fill: t.color,
          strokeWidth: t.strokeWidth
        }),
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        points: "-5,-4 0,0 -5,4 -5,-4"
      }, null, 4)) : K("", !0),
      t.type === f(_i).Arrow ? (w(), N("polyline", {
        key: 1,
        style: Ge({
          stroke: t.color,
          strokeWidth: t.strokeWidth
        }),
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        fill: "none",
        points: "-5,-4 0,0 -5,4"
      }, null, 4)) : K("", !0)
    ], 8, kC));
  }
}), EC = {
  class: "vue-flow__marker vue-flow__container",
  "aria-hidden": "true"
}, xC = {
  name: "MarkerDefinitions",
  compatConfig: { MODE: 3 }
}, CC = /* @__PURE__ */ Ce({
  ...xC,
  setup(e) {
    const { id: t, edges: n, connectionLineOptions: r, defaultMarkerColor: o } = He(), i = j(() => {
      const s = /* @__PURE__ */ new Set(), a = [], l = (c) => {
        if (c) {
          const u = Xo(c, t);
          s.has(u) || (typeof c == "object" ? a.push({ ...c, id: u, color: c.color || o.value }) : a.push({ id: u, color: o.value, type: c }), s.add(u));
        }
      };
      for (const c of [r.value.markerEnd, r.value.markerStart])
        l(c);
      for (const c of n.value)
        for (const u of [c.markerStart, c.markerEnd])
          l(u);
      return a.sort((c, u) => c.id.localeCompare(u.id));
    });
    return (s, a) => (w(), N("svg", EC, [
      v("defs", null, [
        (w(!0), N(de, null, Te(i.value, (l) => (w(), ue($C, {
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
}, NC = /* @__PURE__ */ Ce({
  ...SC,
  setup(e) {
    const { findNode: t, getEdges: n, elevateEdgesOnSelect: r } = He();
    return (o, i) => (w(), N(de, null, [
      z(CC),
      (w(!0), N(de, null, Te(f(n), (s) => (w(), N("svg", {
        key: s.id,
        class: "vue-flow__edges vue-flow__container",
        style: Ge({ zIndex: f(GE)(s, f(t), f(r)) })
      }, [
        z(f(yC), {
          id: s.id
        }, null, 8, ["id"])
      ], 4))), 128)),
      z(f(bC))
    ], 64));
  }
}), IC = Ce({
  name: "Node",
  compatConfig: { MODE: 3 },
  props: ["id", "resizeObserver"],
  setup(e) {
    const {
      id: t,
      noPanClassName: n,
      selectNodesOnDrag: r,
      nodesSelectionActive: o,
      multiSelectionActive: i,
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
      snapGrid: $,
      nodeDragThreshold: S,
      nodesDraggable: E,
      elementsSelectable: g,
      nodesConnectable: x,
      nodesFocusable: k,
      hooks: B
    } = He(), O = X(null);
    tn(Wp, O), tn(Gl, e.id);
    const A = qt(Ki), R = co(), D = Kp(), { node: T, parentNode: H } = Xp(e.id), { emit: _, on: I } = dx(T, s), C = De(() => typeof T.draggable > "u" ? E.value : T.draggable), L = De(() => typeof T.selectable > "u" ? g.value : T.selectable), V = De(() => typeof T.connectable > "u" ? x.value : T.connectable), q = De(() => typeof T.focusable > "u" ? k.value : T.focusable), J = j(
      () => L.value || C.value || B.value.nodeClick.hasListeners() || B.value.nodeDoubleClick.hasListeners() || B.value.nodeMouseEnter.hasListeners() || B.value.nodeMouseMove.hasListeners() || B.value.nodeMouseLeave.hasListeners()
    ), ie = De(() => !!T.dimensions.width && !!T.dimensions.height), fe = j(() => {
      const F = T.type || "default", Q = A?.[`node-${F}`];
      if (Q)
        return Q;
      let oe = T.template || d.value[F];
      if (typeof oe == "string" && R) {
        const ye = Object.keys(R.appContext.components);
        ye && ye.includes(F) && (oe = Ef(F, !1));
      }
      return oe && typeof oe != "string" ? oe : (s.error(new nt(Qe.NODE_TYPE_MISSING, oe)), !1);
    }), Z = jp({
      id: e.id,
      el: O,
      disabled: () => !C.value,
      selectable: L,
      dragHandle: () => T.dragHandle,
      onStart(F) {
        _.dragStart(F);
      },
      onDrag(F) {
        _.drag(F);
      },
      onStop(F) {
        _.dragStop(F);
      },
      onClick(F) {
        M(F);
      }
    }), ee = j(() => T.class instanceof Function ? T.class(T) : T.class), te = j(() => {
      const F = (T.style instanceof Function ? T.style(T) : T.style) || {}, Q = T.width instanceof Function ? T.width(T) : T.width, oe = T.height instanceof Function ? T.height(T) : T.height;
      return !F.width && Q && (F.width = typeof Q == "string" ? Q : `${Q}px`), !F.height && oe && (F.height = typeof oe == "string" ? oe : `${oe}px`), F;
    }), Y = De(() => Number(T.zIndex ?? te.value.zIndex ?? 0));
    return u((F) => {
      (F.includes(e.id) || !F.length) && U();
    }), Ye(() => {
      Ie(
        () => T.hidden,
        (F = !1, Q, oe) => {
          !F && O.value && (e.resizeObserver.observe(O.value), oe(() => {
            O.value && e.resizeObserver.unobserve(O.value);
          }));
        },
        { immediate: !0, flush: "post" }
      );
    }), Ie([() => T.type, () => T.sourcePosition, () => T.targetPosition], () => {
      qe(() => {
        c([{ id: e.id, nodeElement: O.value, forceUpdate: !0 }]);
      });
    }), Ie(
      [
        () => T.position.x,
        () => T.position.y,
        () => {
          var F;
          return (F = H.value) == null ? void 0 : F.computedPosition.x;
        },
        () => {
          var F;
          return (F = H.value) == null ? void 0 : F.computedPosition.y;
        },
        () => {
          var F;
          return (F = H.value) == null ? void 0 : F.computedPosition.z;
        },
        Y,
        () => T.selected,
        () => T.dimensions.height,
        () => T.dimensions.width,
        () => {
          var F;
          return (F = H.value) == null ? void 0 : F.dimensions.height;
        },
        () => {
          var F;
          return (F = H.value) == null ? void 0 : F.dimensions.width;
        }
      ],
      ([F, Q, oe, ye, $e, Ne]) => {
        const Se = {
          x: F,
          y: Q,
          z: Ne + (h.value && T.selected ? 1e3 : 0)
        };
        typeof oe < "u" && typeof ye < "u" ? T.computedPosition = FE({ x: oe, y: ye, z: $e }, Se) : T.computedPosition = Se;
      },
      { flush: "post", immediate: !0 }
    ), Ie([() => T.extent, p], ([F, Q], [oe, ye]) => {
      (F !== oe || Q !== ye) && G();
    }), T.extent === "parent" || typeof T.extent == "object" && "range" in T.extent && T.extent.range === "parent" ? Va(() => ie).toBe(!0).then(G) : G(), () => T.hidden ? null : Ue(
      "div",
      {
        ref: O,
        "data-id": T.id,
        class: [
          "vue-flow__node",
          `vue-flow__node-${fe.value === !1 ? "default" : T.type || "default"}`,
          {
            [n.value]: C.value,
            dragging: Z?.value,
            draggable: C.value,
            selected: T.selected,
            selectable: L.value,
            parent: T.isParent
          },
          ee.value
        ],
        style: {
          visibility: ie.value ? "visible" : "hidden",
          zIndex: T.computedPosition.z ?? Y.value,
          transform: `translate(${T.computedPosition.x}px,${T.computedPosition.y}px)`,
          pointerEvents: J.value ? "all" : "none",
          ...te.value
        },
        tabIndex: q.value ? 0 : void 0,
        role: q.value ? "group" : void 0,
        "aria-describedby": y.value ? void 0 : `${Ip}-${t}`,
        "aria-label": T.ariaLabel,
        "aria-roledescription": "node",
        ...T.domAttributes,
        onMouseenter: le,
        onMousemove: _e,
        onMouseleave: Oe,
        onContextmenu: we,
        onClick: M,
        onDblclick: ae,
        onKeydown: P
      },
      [
        Ue(fe.value === !1 ? d.value.default : fe.value, {
          id: T.id,
          type: T.type,
          data: T.data,
          events: { ...T.events, ...I },
          selected: T.selected,
          resizing: T.resizing,
          dragging: Z.value,
          connectable: V.value,
          position: T.computedPosition,
          dimensions: T.dimensions,
          isValidTargetPos: T.isValidTargetPos,
          isValidSourcePos: T.isValidSourcePos,
          parent: T.parentNode,
          parentNodeId: T.parentNode,
          zIndex: T.computedPosition.z ?? Y.value,
          targetPosition: T.targetPosition,
          sourcePosition: T.sourcePosition,
          label: T.label,
          dragHandle: T.dragHandle,
          onUpdateNodeInternals: U
        })
      ]
    );
    function G() {
      const F = T.computedPosition, { computedPosition: Q, position: oe } = Wl(
        T,
        m.value ? Xi(F, $.value) : F,
        s.error,
        p.value,
        H.value
      );
      (T.computedPosition.x !== Q.x || T.computedPosition.y !== Q.y) && (T.computedPosition = { ...T.computedPosition, ...Q }), (T.position.x !== oe.x || T.position.y !== oe.y) && (T.position = oe);
    }
    function U() {
      O.value && c([{ id: e.id, nodeElement: O.value, forceUpdate: !0 }]);
    }
    function le(F) {
      Z?.value || _.mouseEnter({ event: F, node: T });
    }
    function _e(F) {
      Z?.value || _.mouseMove({ event: F, node: T });
    }
    function Oe(F) {
      Z?.value || _.mouseLeave({ event: F, node: T });
    }
    function we(F) {
      return _.contextMenu({ event: F, node: T });
    }
    function ae(F) {
      return _.doubleClick({ event: F, node: T });
    }
    function M(F) {
      L.value && (!r.value || !C.value || S.value > 0) && Za(
        T,
        i.value,
        l,
        a,
        o,
        !1,
        O.value
      ), _.click({ event: F, node: T });
    }
    function P(F) {
      if (!(Ya(F) || y.value))
        if (Mp.includes(F.key) && L.value) {
          const Q = F.key === "Escape";
          Za(
            T,
            i.value,
            l,
            a,
            o,
            Q,
            O.value
          );
        } else C.value && T.selected && Qn[F.key] && (F.preventDefault(), b.value = `Moved selected node ${F.key.replace("Arrow", "").toLowerCase()}. New position, x: ${~~T.position.x}, y: ${~~T.position.y}`, D(
          {
            x: Qn[F.key].x,
            y: Qn[F.key].y
          },
          F.shiftKey
        ));
    }
  }
}), TC = IC, MC = {
  height: "0",
  width: "0"
}, OC = {
  name: "EdgeLabelRenderer",
  compatConfig: { MODE: 3 }
}, Oc = /* @__PURE__ */ Ce({
  ...OC,
  setup(e) {
    const { viewportRef: t } = He(), n = De(() => {
      var r;
      return (r = t.value) == null ? void 0 : r.getElementsByClassName("vue-flow__edge-labels")[0];
    });
    return (r, o) => (w(), N("svg", null, [
      (w(), N("foreignObject", MC, [
        (w(), ue(ly, {
          to: n.value,
          disabled: !n.value
        }, [
          je(r.$slots, "default")
        ], 8, ["to", "disabled"]))
      ]))
    ]));
  }
});
function AC(e = { includeHiddenNodes: !1 }) {
  const { nodes: t } = He();
  return j(() => {
    if (t.value.length === 0)
      return !1;
    for (const n of t.value)
      if ((e.includeHiddenNodes || !n.hidden) && (n?.handleBounds === void 0 || n.dimensions.width === 0 || n.dimensions.height === 0))
        return !1;
    return !0;
  });
}
const RC = { class: "vue-flow__nodes vue-flow__container" }, DC = {
  name: "Nodes",
  compatConfig: { MODE: 3 }
}, PC = /* @__PURE__ */ Ce({
  ...DC,
  setup(e) {
    const { getNodes: t, updateNodeDimensions: n, emits: r } = He(), o = AC(), i = X();
    return Ie(
      o,
      (s) => {
        s && qe(() => {
          r.nodesInitialized(t.value);
        });
      },
      { immediate: !0 }
    ), Ye(() => {
      i.value = new ResizeObserver((s) => {
        const a = s.map((l) => ({
          id: l.target.getAttribute("data-id"),
          nodeElement: l.target,
          forceUpdate: !0
        }));
        qe(() => n(a));
      });
    }), lt(() => {
      var s;
      return (s = i.value) == null ? void 0 : s.disconnect();
    }), (s, a) => (w(), N("div", RC, [
      i.value ? (w(!0), N(de, { key: 0 }, Te(f(t), (l, c, u, d) => {
        const p = [l.id];
        if (d && d.key === l.id && dy(d, p))
          return d;
        const h = (w(), ue(f(TC), {
          id: l.id,
          key: l.id,
          "resize-observer": i.value
        }, null, 8, ["id", "resize-observer"]));
        return h.memo = p, h;
      }, a, 0), 128)) : K("", !0)
    ]));
  }
});
function LC() {
  const { emits: e } = He();
  Ye(() => {
    if (qp()) {
      const t = document.querySelector(".vue-flow__pane");
      t && window.getComputedStyle(t).zIndex !== "1" && e.error(new nt(Qe.MISSING_STYLES));
    }
  });
}
const BC = /* @__PURE__ */ v("div", { class: "vue-flow__edge-labels" }, null, -1), VC = {
  name: "VueFlow",
  compatConfig: { MODE: 3 }
}, nh = /* @__PURE__ */ Ce({
  ...VC,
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
    const r = e, o = $f(), i = $s(r, "modelValue", n), s = $s(r, "nodes", n), a = $s(r, "edges", n), l = He(r), c = vx({ modelValue: i, nodes: s, edges: a }, r, l);
    return mx(n, l.hooks), hC(), LC(), tn(Ki, o), uy(c), t(l), (u, d) => (w(), N("div", {
      ref: f(l).vueFlowRef,
      class: "vue-flow"
    }, [
      z(lC, null, {
        default: se(() => [
          z(NC),
          BC,
          z(PC),
          je(u.$slots, "zoom-pane")
        ]),
        _: 3
      }),
      je(u.$slots, "default"),
      z(pC)
    ], 512));
  }
}), zC = {
  name: "Panel",
  compatConfig: { MODE: 3 }
}, oh = /* @__PURE__ */ Ce({
  ...zC,
  props: {
    position: {}
  },
  setup(e) {
    const t = e, { userSelectionActive: n } = He(), r = j(() => `${t.position}`.split("-"));
    return (o, i) => (w(), N("div", {
      class: Ee(["vue-flow__panel", r.value]),
      style: Ge({ pointerEvents: f(n) ? "none" : "all" })
    }, [
      je(o.$slots, "default")
    ], 6));
  }
}), Zo = 268, cr = 96, Qa = 64, Mo = 6, el = 8, Rs = el * 2, FC = 4, rh = 28, Ci = 304;
function ih(e, t = !1) {
  const o = (e.length > 1 || (e[0]?.id ?? "") !== "" ? Math.max(e.length, 1) : 1) + (t ? 1 : 0), i = Math.max(
    1,
    Math.floor((Ci - Rs + Mo) / (Qa + Mo))
  ), s = Math.min(o, FC, i), a = Math.ceil(o / s), l = o <= 2 ? Zo : Rs + s * Qa + (s - 1) * Mo, c = Math.min(Ci, Math.max(Zo, l)), u = Math.floor((c - Rs - (s - 1) * Mo) / s);
  return {
    width: c,
    height: cr + Math.max(0, a - 1) * rh,
    columns: s,
    rows: a,
    cellWidth: u
  };
}
function Jo(e) {
  return e === "combine";
}
function Xl(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function HC(e) {
  return Xl(e).mode === "first_wins" ? "first_wins" : "wait_all";
}
function UC(e, t) {
  return HC(t);
}
function qC(e) {
  return Xl(e).output_mode === "array" ? "array" : "object";
}
function WC(e, t, n) {
  return { kind: "combine", config: { ...Xl(e), mode: t, output_mode: n } };
}
function jC(e, t) {
  const n = e.nodes[t];
  if (!n || !Jo(n.kind)) return null;
  const r = Object.values(e.edges).filter((s) => s.target_id === t);
  if (r.length < 2) return null;
  let o = null;
  const i = /* @__PURE__ */ new Set();
  for (const s of r) {
    const a = e.nodes[s.source_id];
    if (!a || a.kind !== "branch") return null;
    const l = s.source_port;
    if (l !== "true" && l !== "false") return null;
    if (o === null) o = s.source_id;
    else if (o !== s.source_id) return null;
    i.add(l);
  }
  return o && i.has("true") && i.has("false") ? o : null;
}
function GC(e) {
  return `These are the True and False arms of “${e}” — only one ever runs, so wait-all would wait forever for the other. Use first-wins here.`;
}
function sh(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
const YC = 8;
function XC(e, t) {
  const n = sh(t), r = Number(n.batch_size), o = Number.isFinite(r) && r > 0 ? r : YC, i = n.continue_on_error === !0;
  return { sourceKey: String(n.source_array_key || ""), batchSize: o, continueOnError: i };
}
function KC(e, t) {
  return { kind: "for_each", config: {
    ...sh(e),
    source_array_key: t.sourceKey.trim(),
    batch_size: Math.max(1, Math.round(t.batchSize) || 1),
    continue_on_error: t.continueOnError
  } };
}
function Kl(e, t) {
  if (t === "start") return "ok";
  const n = (e || "").toLowerCase();
  return n === "failed" || n === "error" ? "err" : n === "false" || n === "no" ? "false" : n === "reject" || n === "rejected" || n === "declined" || n === "timeout" || n === "timed_out" ? "reject" : n === "true" || n === "yes" || n === "approve" || n === "approved" || n === "result" || n === "done" || n === "out" || n === "" ? "ok" : "default";
}
function ZC(e) {
  return e === "start" ? "Input Contract" : e === "finish" ? "Success Output" : e === "error" ? "Error Output" : null;
}
function tl(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function Ds(e, t) {
  const n = tl(e), r = tl(n.properties), o = Object.keys(r);
  if (!o.length) return t;
  const i = o.slice(0, 4).join(", ");
  return o.length > 4 ? `{ ${i}, +${o.length - 4} }` : `{ ${i} }`;
}
function Ac(e) {
  const t = e.trim();
  return t ? (t.includes(":") ? t.slice(t.lastIndexOf(":") + 1) : t).replace(/[_-]+/g, " ").replace(/\b\w/g, (r) => r.toUpperCase()) : "";
}
function Rc(e) {
  if (typeof e == "string") {
    const t = e.trim().split(`
`)[0]?.trim() || "";
    return t.length > 36 ? `${t.slice(0, 35)}…` : t;
  }
  return typeof e == "number" || typeof e == "boolean" ? String(e) : Array.isArray(e) ? `${e.length} item${e.length === 1 ? "" : "s"}` : "";
}
function JC(e, t = !1) {
  const n = tl(e.config);
  if (e.kind === "start")
    return Ds(n.input_schema ?? e.input_schema, "No input fields");
  if (e.kind === "finish")
    return Ds(n.output_schema ?? e.output_schema, "Pass-through output");
  if (e.kind === "error")
    return Ds(n.error_schema ?? e.error_schema, "{ code, message }");
  if (e.kind === "branch") {
    const r = typeof n.predicate == "string" ? n.predicate.trim() : typeof n.expression == "string" ? n.expression.trim() : "";
    return r ? `IF ${r}` : "Configure condition";
  }
  if (e.kind === "cycle") {
    const r = typeof n.predicate == "string" ? n.predicate.trim() : "";
    return r ? `WHILE ${r}` : "Loop while condition holds";
  }
  if (Vo(e.kind)) {
    const r = typeof n.items == "string" ? n.items.trim() : "";
    return r ? `EACH ${r}` : "Iterate over items";
  }
  if (Jo(e.kind))
    return n.mode === "first_wins" ? "First path wins" : "Wait for all paths";
  if (t) {
    const r = e.child_interface, o = r?.input_schema ?? e.input_schema, i = r?.output_schema ?? e.output_schema;
    return o != null || i != null ? `${Tu(o)} → ${Tu(i)}` : void 0;
  }
  if (e.kind === "block") {
    const r = [];
    if (typeof n.agent_id == "string" && n.agent_id.trim() ? r.push(Ac(n.agent_id)) : typeof n.name == "string" && n.name.trim() && r.push(n.name.trim()), typeof n.model == "string" && n.model.trim()) {
      const i = n.model.trim().replace(/^class:/, "");
      r.push(i);
    }
    if (Array.isArray(n.tools) && n.tools.length && r.push(`${n.tools.length} tool${n.tools.length === 1 ? "" : "s"}`), r.length) return r.join(" · ");
    if (e.ref === "kickside.inbox:block.review") {
      const i = [];
      return typeof n.assignee == "string" && n.assignee.trim() ? i.push(Ac(n.assignee)) : i.push("Flow runner"), typeof n.priority == "string" && n.priority.trim() && i.push(n.priority.trim()), typeof n.timeout == "string" && n.timeout.trim() && i.push(`SLA ${n.timeout.trim()}`), i.join(" · ");
    }
    for (const i of ["code", "script", "expression", "query", "prompt", "instructions"]) {
      const s = n[i];
      if (typeof s == "string" && s.trim())
        return Rc(s);
    }
    const o = [];
    for (const [i, s] of Object.entries(n)) {
      if (s == null || s === "" || typeof s == "object") continue;
      const a = Rc(s);
      if (a && (o.push(`${i}: ${a}`), o.length >= 2))
        break;
    }
    if (o.length) return o.join(" · ");
  }
}
const ah = Symbol("wf-canvas-port-interaction"), QC = ["title", "aria-label"], eS = ["title"], tS = { class: "wfn-main" }, nS = { class: "wfn-well" }, oS = {
  key: 0,
  class: "wfn-status wfn-status--ok",
  "aria-hidden": "true"
}, rS = {
  key: 1,
  class: "wfn-status wfn-status--fail",
  "aria-hidden": "true"
}, iS = { class: "wfn-body" }, sS = { class: "wfn-eyebrow" }, aS = { class: "wfn-kind" }, lS = { class: "wfn-eyebrow-badges" }, uS = {
  key: 0,
  class: "wfn-await-pulse",
  "aria-hidden": "true"
}, cS = {
  key: 1,
  class: "wfn-pin-chip",
  title: "Test output pinned"
}, dS = {
  class: "wfn-grip",
  "aria-hidden": "true"
}, fS = { class: "wfn-title" }, pS = ["title"], hS = {
  key: 3,
  class: "wfn-ports wfn-portrow",
  role: "group",
  "aria-label": "Outputs"
}, vS = ["data-port-id", "onPointerdown", "onClick"], gS = ["title"], lh = /* @__PURE__ */ Ce({
  __name: "WorkflowNode",
  props: {
    id: {},
    data: {},
    selected: { type: Boolean }
  },
  setup(e) {
    const t = e, n = qt(ah, null), r = j(() => t.id || t.data.id || ""), o = j(() => t.data.outPorts.length > 1 || (t.data.outPorts[0]?.id ?? "") !== ""), i = j(() => t.data.boundaryRole), s = j(() => t.data.direction || "TB"), a = j(() => i.value !== "start"), l = j(() => i.value !== "finish" && i.value !== "error"), c = j(() => a.value && s.value === "TB" && i.value !== "error"), u = j(() => a.value && (s.value === "LR" || i.value === "error")), d = j(() => ZC(i.value) || t.data.kindLabel), p = j(() => t.data.summary || t.data.sub || ""), h = j(() => new Set(t.data.wiredPorts || [])), y = j(() => {
      if (!l.value) return [];
      const A = s.value === "LR" && !o.value ? ke.Right : ke.Bottom, R = [];
      if (o.value)
        for (const D of t.data.outPorts)
          R.push({
            handleId: D.id,
            portKey: D.id,
            label: D.label || D.id,
            tone: Kl(D.id, i.value),
            wired: h.value.has(D.id),
            isFailed: !1,
            position: ke.Bottom
          });
      else {
        const D = s.value === "LR" ? "out-right" : "out-bottom";
        R.push({
          handleId: D,
          portKey: "",
          label: i.value === "start" ? "Start" : "Result",
          tone: (i.value === "start", "ok"),
          wired: h.value.has("") || h.value.has("out") || h.value.has(D),
          isFailed: !1,
          position: A
        });
      }
      return t.data.failedPort && R.push({
        handleId: "failed",
        portKey: "failed",
        label: "Failed",
        tone: "err",
        wired: t.data.failedWired,
        isFailed: !0,
        position: ke.Bottom
      }), R;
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
    }, m = j(() => ih(t.data.outPorts, t.data.failedPort)), $ = j(() => ({
      width: `${m.value.width}px`,
      minHeight: `${l.value ? m.value.height : 74}px`,
      "--wfn-port-columns": String(Math.min(y.value.length || 1, m.value.columns || 1)),
      "--wfn-port-rows": String(m.value.rows),
      "--wfn-port-cell-width": `${m.value.cellWidth}px`,
      "--wfn-port-row-height": `${rh}px`,
      "--wfn-port-left": `${el}px`,
      "--wfn-port-right": `${el}px`,
      "--wfn-port-gap": `${Mo}px`,
      "--wfn-port-min-width": `${Qa}px`
    })), S = j(() => {
      const A = t.data.runStatus;
      return A === "completed" ? { tone: "ok", label: t.data.runDurationLabel ? `✓ ${t.data.runDurationLabel}` : "✓ Done" } : A === "awaiting" ? { tone: "wait", label: t.data.awaitingLabel || "Waiting for review" } : A === "running" ? { tone: "wait", label: "Running" } : A === "failed" ? { tone: "fail", label: "✕ Failed" } : null;
    });
    let E = null;
    function g(A, R) {
      A.button === 0 && (E = { x: A.clientX, y: A.clientY, portId: R });
    }
    function x(A, R) {
      if (A.stopPropagation(), E && E.portId === R) {
        const H = Math.hypot(A.clientX - E.x, A.clientY - E.y);
        if (E = null, H > 6) return;
      } else
        E = null;
      const D = A.currentTarget;
      if (!D || !n || !r.value) return;
      const T = D.getBoundingClientRect();
      n.onPortClick(r.value, R, {
        left: T.left,
        top: T.top,
        right: T.right,
        bottom: T.bottom,
        width: T.width,
        height: T.height
      });
    }
    function k(A) {
      return !n || !r.value ? !1 : n.activePortKey.value === `${r.value}:${A}`;
    }
    function B() {
      n && r.value && n.onNodeHover(r.value);
    }
    function O() {
      n && n.hoveredNodeId.value === r.value && n.onNodeHover(null);
    }
    return (A, R) => (w(), N("div", {
      class: Ee(["wfn", [
        `wfn--${e.data.kind}`,
        f(Tf)(e.data.hueVar),
        e.selected && "wfn--selected",
        `is-${e.data.runStatus}`,
        l.value && "wfn--has-tray",
        o.value && "wfn--ports",
        e.data.failedPort && "wfn--has-failport",
        e.data.pinned && "wfn--pinned",
        e.data.failedWired && "wfn--failwired",
        e.data.issue && "wfn--issue",
        i.value && `wfn--boundary wfn--boundary-${i.value}`
      ]]),
      style: Ge($.value),
      title: e.data.issue || e.data.ref || e.data.title,
      role: "group",
      "aria-label": `${e.data.kindLabel}: ${e.data.title}${e.data.runStatus !== "idle" ? `, ${e.data.runStatus}` : ""}`,
      onMouseenter: B,
      onMouseleave: O
    }, [
      e.data.issue ? (w(), N("span", {
        key: 0,
        class: "wfn-issue",
        title: e.data.issue,
        "aria-hidden": "true"
      }, [
        z(f(re), { icon: "tabler:alert-triangle" })
      ], 8, eS)) : K("", !0),
      c.value ? (w(), ue(f(Dn), {
        key: 1,
        id: "in-top",
        type: "target",
        position: f(ke).Top,
        class: "wfn-port wfn-port--in",
        "aria-label": "Connect into step",
        title: "Connect into step"
      }, null, 8, ["position"])) : K("", !0),
      u.value ? (w(), ue(f(Dn), {
        key: 2,
        id: "in-left",
        type: "target",
        position: f(ke).Left,
        class: "wfn-port wfn-port--in wfn-port--in-left",
        "aria-label": "Connect into step",
        title: "Connect into step"
      }, null, 8, ["position"])) : K("", !0),
      R[3] || (R[3] = v("span", {
        class: "wfn-ring",
        "aria-hidden": "true"
      }, null, -1)),
      v("div", tS, [
        v("div", nS, [
          z(f(re), {
            icon: e.data.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          e.data.runStatus === "completed" ? (w(), N("span", oS, [
            z(f(re), { icon: "tabler:check" })
          ])) : e.data.runStatus === "failed" ? (w(), N("span", rS, [
            z(f(re), { icon: "tabler:x" })
          ])) : K("", !0)
        ]),
        v("div", iS, [
          v("div", sS, [
            v("span", aS, W(d.value), 1),
            v("span", lS, [
              S.value ? (w(), N("span", {
                key: 0,
                class: Ee(["wfn-inline-run", [`wfn-inline-run--${S.value.tone}`, e.data.runStatus === "awaiting" && "wfn-await"]])
              }, [
                e.data.runStatus === "awaiting" ? (w(), N("span", uS)) : K("", !0),
                v("span", null, W(S.value.label), 1)
              ], 2)) : K("", !0),
              e.data.pinnedOutput ? (w(), N("span", cS, [
                z(f(re), {
                  icon: "tabler:pin-filled",
                  "aria-hidden": "true"
                }),
                R[0] || (R[0] = v("span", null, "Pinned", -1))
              ])) : K("", !0),
              v("span", dS, [
                z(f(re), { icon: "tabler:grip-vertical" })
              ])
            ])
          ]),
          v("div", fS, W(e.data.title), 1),
          p.value ? (w(), N("div", {
            key: 0,
            class: "wfn-sub",
            title: p.value
          }, W(p.value), 9, pS)) : K("", !0)
        ])
      ]),
      l.value && y.value.length ? (w(), N("div", hS, [
        (w(!0), N(de, null, Te(y.value, (D) => (w(), N("div", {
          key: D.handleId,
          class: Ee(["wfn-port-pill", [
            `wfn-port-pill--${D.tone}`,
            D.isFailed && !D.wired && "is-unwired",
            k(D.portKey) && "is-active"
          ]]),
          "data-port-id": D.portKey,
          onPointerdown: (T) => g(T, D.portKey),
          onClick: (T) => x(T, D.portKey)
        }, [
          z(f(Dn), {
            id: D.handleId,
            type: "source",
            position: D.position,
            class: Ee(["wfn-port wfn-port--pill-handle", [`wfn-port--${D.handleId}`, D.isFailed && "wfn-port--failed"]]),
            style: b,
            "aria-label": `Connect from ${D.label}`,
            title: `Connect from ${D.label}`
          }, null, 8, ["id", "position", "class", "aria-label", "title"]),
          R[1] || (R[1] = v("span", {
            class: "wfn-port-dot",
            "aria-hidden": "true"
          }, null, -1)),
          v("span", {
            class: "wfn-port-text",
            title: D.label
          }, W(D.label), 9, gS),
          R[2] || (R[2] = v("span", {
            class: "wfn-port-socket",
            "aria-hidden": "true"
          }, null, -1))
        ], 42, vS))), 128))
      ])) : K("", !0)
    ], 46, QC));
  }
});
var nl = "http://www.w3.org/1999/xhtml";
const Dc = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: nl,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};
function uh(e) {
  var t = e += "", n = t.indexOf(":");
  return n >= 0 && (t = e.slice(0, n)) !== "xmlns" && (e = e.slice(n + 1)), Dc.hasOwnProperty(t) ? { space: Dc[t], local: e } : e;
}
function mS(e) {
  return function() {
    var t = this.ownerDocument, n = this.namespaceURI;
    return n === nl && t.documentElement.namespaceURI === nl ? t.createElement(e) : t.createElementNS(n, e);
  };
}
function yS(e) {
  return function() {
    return this.ownerDocument.createElementNS(e.space, e.local);
  };
}
function ch(e) {
  var t = uh(e);
  return (t.local ? yS : mS)(t);
}
function wS() {
}
function dh(e) {
  return e == null ? wS : function() {
    return this.querySelector(e);
  };
}
function bS(e) {
  typeof e != "function" && (e = dh(e));
  for (var t = this._groups, n = t.length, r = new Array(n), o = 0; o < n; ++o)
    for (var i = t[o], s = i.length, a = r[o] = new Array(s), l, c, u = 0; u < s; ++u)
      (l = i[u]) && (c = e.call(l, l.__data__, u, i)) && ("__data__" in l && (c.__data__ = l.__data__), a[u] = c);
  return new $t(r, this._parents);
}
function kS(e) {
  return e == null ? [] : Array.isArray(e) ? e : Array.from(e);
}
function _S() {
  return [];
}
function $S(e) {
  return e == null ? _S : function() {
    return this.querySelectorAll(e);
  };
}
function ES(e) {
  return function() {
    return kS(e.apply(this, arguments));
  };
}
function xS(e) {
  typeof e == "function" ? e = ES(e) : e = $S(e);
  for (var t = this._groups, n = t.length, r = [], o = [], i = 0; i < n; ++i)
    for (var s = t[i], a = s.length, l, c = 0; c < a; ++c)
      (l = s[c]) && (r.push(e.call(l, l.__data__, c, s)), o.push(l));
  return new $t(r, o);
}
function CS(e) {
  return function() {
    return this.matches(e);
  };
}
function fh(e) {
  return function(t) {
    return t.matches(e);
  };
}
var SS = Array.prototype.find;
function NS(e) {
  return function() {
    return SS.call(this.children, e);
  };
}
function IS() {
  return this.firstElementChild;
}
function TS(e) {
  return this.select(e == null ? IS : NS(typeof e == "function" ? e : fh(e)));
}
var MS = Array.prototype.filter;
function OS() {
  return Array.from(this.children);
}
function AS(e) {
  return function() {
    return MS.call(this.children, e);
  };
}
function RS(e) {
  return this.selectAll(e == null ? OS : AS(typeof e == "function" ? e : fh(e)));
}
function DS(e) {
  typeof e != "function" && (e = CS(e));
  for (var t = this._groups, n = t.length, r = new Array(n), o = 0; o < n; ++o)
    for (var i = t[o], s = i.length, a = r[o] = [], l, c = 0; c < s; ++c)
      (l = i[c]) && e.call(l, l.__data__, c, i) && a.push(l);
  return new $t(r, this._parents);
}
function ph(e) {
  return new Array(e.length);
}
function PS() {
  return new $t(this._enter || this._groups.map(ph), this._parents);
}
function Si(e, t) {
  this.ownerDocument = e.ownerDocument, this.namespaceURI = e.namespaceURI, this._next = null, this._parent = e, this.__data__ = t;
}
Si.prototype = {
  constructor: Si,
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
function LS(e) {
  return function() {
    return e;
  };
}
function BS(e, t, n, r, o, i) {
  for (var s = 0, a, l = t.length, c = i.length; s < c; ++s)
    (a = t[s]) ? (a.__data__ = i[s], r[s] = a) : n[s] = new Si(e, i[s]);
  for (; s < l; ++s)
    (a = t[s]) && (o[s] = a);
}
function VS(e, t, n, r, o, i, s) {
  var a, l, c = /* @__PURE__ */ new Map(), u = t.length, d = i.length, p = new Array(u), h;
  for (a = 0; a < u; ++a)
    (l = t[a]) && (p[a] = h = s.call(l, l.__data__, a, t) + "", c.has(h) ? o[a] = l : c.set(h, l));
  for (a = 0; a < d; ++a)
    h = s.call(e, i[a], a, i) + "", (l = c.get(h)) ? (r[a] = l, l.__data__ = i[a], c.delete(h)) : n[a] = new Si(e, i[a]);
  for (a = 0; a < u; ++a)
    (l = t[a]) && c.get(p[a]) === l && (o[a] = l);
}
function zS(e) {
  return e.__data__;
}
function FS(e, t) {
  if (!arguments.length) return Array.from(this, zS);
  var n = t ? VS : BS, r = this._parents, o = this._groups;
  typeof e != "function" && (e = LS(e));
  for (var i = o.length, s = new Array(i), a = new Array(i), l = new Array(i), c = 0; c < i; ++c) {
    var u = r[c], d = o[c], p = d.length, h = HS(e.call(u, u && u.__data__, c, r)), y = h.length, b = a[c] = new Array(y), m = s[c] = new Array(y), $ = l[c] = new Array(p);
    n(u, d, b, m, $, h, t);
    for (var S = 0, E = 0, g, x; S < y; ++S)
      if (g = b[S]) {
        for (S >= E && (E = S + 1); !(x = m[E]) && ++E < y; ) ;
        g._next = x || null;
      }
  }
  return s = new $t(s, r), s._enter = a, s._exit = l, s;
}
function HS(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function US() {
  return new $t(this._exit || this._groups.map(ph), this._parents);
}
function qS(e, t, n) {
  var r = this.enter(), o = this, i = this.exit();
  return typeof e == "function" ? (r = e(r), r && (r = r.selection())) : r = r.append(e + ""), t != null && (o = t(o), o && (o = o.selection())), n == null ? i.remove() : n(i), r && o ? r.merge(o).order() : o;
}
function WS(e) {
  for (var t = e.selection ? e.selection() : e, n = this._groups, r = t._groups, o = n.length, i = r.length, s = Math.min(o, i), a = new Array(o), l = 0; l < s; ++l)
    for (var c = n[l], u = r[l], d = c.length, p = a[l] = new Array(d), h, y = 0; y < d; ++y)
      (h = c[y] || u[y]) && (p[y] = h);
  for (; l < o; ++l)
    a[l] = n[l];
  return new $t(a, this._parents);
}
function jS() {
  for (var e = this._groups, t = -1, n = e.length; ++t < n; )
    for (var r = e[t], o = r.length - 1, i = r[o], s; --o >= 0; )
      (s = r[o]) && (i && s.compareDocumentPosition(i) ^ 4 && i.parentNode.insertBefore(s, i), i = s);
  return this;
}
function GS(e) {
  e || (e = YS);
  function t(d, p) {
    return d && p ? e(d.__data__, p.__data__) : !d - !p;
  }
  for (var n = this._groups, r = n.length, o = new Array(r), i = 0; i < r; ++i) {
    for (var s = n[i], a = s.length, l = o[i] = new Array(a), c, u = 0; u < a; ++u)
      (c = s[u]) && (l[u] = c);
    l.sort(t);
  }
  return new $t(o, this._parents).order();
}
function YS(e, t) {
  return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function XS() {
  var e = arguments[0];
  return arguments[0] = this, e.apply(null, arguments), this;
}
function KS() {
  return Array.from(this);
}
function ZS() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var r = e[t], o = 0, i = r.length; o < i; ++o) {
      var s = r[o];
      if (s) return s;
    }
  return null;
}
function JS() {
  let e = 0;
  for (const t of this) ++e;
  return e;
}
function QS() {
  return !this.node();
}
function e2(e) {
  for (var t = this._groups, n = 0, r = t.length; n < r; ++n)
    for (var o = t[n], i = 0, s = o.length, a; i < s; ++i)
      (a = o[i]) && e.call(a, a.__data__, i, o);
  return this;
}
function t2(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function n2(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function o2(e, t) {
  return function() {
    this.setAttribute(e, t);
  };
}
function r2(e, t) {
  return function() {
    this.setAttributeNS(e.space, e.local, t);
  };
}
function i2(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttribute(e) : this.setAttribute(e, n);
  };
}
function s2(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttributeNS(e.space, e.local) : this.setAttributeNS(e.space, e.local, n);
  };
}
function a2(e, t) {
  var n = uh(e);
  if (arguments.length < 2) {
    var r = this.node();
    return n.local ? r.getAttributeNS(n.space, n.local) : r.getAttribute(n);
  }
  return this.each((t == null ? n.local ? n2 : t2 : typeof t == "function" ? n.local ? s2 : i2 : n.local ? r2 : o2)(n, t));
}
function hh(e) {
  return e.ownerDocument && e.ownerDocument.defaultView || e.document && e || e.defaultView;
}
function l2(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function u2(e, t, n) {
  return function() {
    this.style.setProperty(e, t, n);
  };
}
function c2(e, t, n) {
  return function() {
    var r = t.apply(this, arguments);
    r == null ? this.style.removeProperty(e) : this.style.setProperty(e, r, n);
  };
}
function d2(e, t, n) {
  return arguments.length > 1 ? this.each((t == null ? l2 : typeof t == "function" ? c2 : u2)(e, t, n ?? "")) : f2(this.node(), e);
}
function f2(e, t) {
  return e.style.getPropertyValue(t) || hh(e).getComputedStyle(e, null).getPropertyValue(t);
}
function p2(e) {
  return function() {
    delete this[e];
  };
}
function h2(e, t) {
  return function() {
    this[e] = t;
  };
}
function v2(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? delete this[e] : this[e] = n;
  };
}
function g2(e, t) {
  return arguments.length > 1 ? this.each((t == null ? p2 : typeof t == "function" ? v2 : h2)(e, t)) : this.node()[e];
}
function vh(e) {
  return e.trim().split(/^|\s+/);
}
function Zl(e) {
  return e.classList || new gh(e);
}
function gh(e) {
  this._node = e, this._names = vh(e.getAttribute("class") || "");
}
gh.prototype = {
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
function mh(e, t) {
  for (var n = Zl(e), r = -1, o = t.length; ++r < o; ) n.add(t[r]);
}
function yh(e, t) {
  for (var n = Zl(e), r = -1, o = t.length; ++r < o; ) n.remove(t[r]);
}
function m2(e) {
  return function() {
    mh(this, e);
  };
}
function y2(e) {
  return function() {
    yh(this, e);
  };
}
function w2(e, t) {
  return function() {
    (t.apply(this, arguments) ? mh : yh)(this, e);
  };
}
function b2(e, t) {
  var n = vh(e + "");
  if (arguments.length < 2) {
    for (var r = Zl(this.node()), o = -1, i = n.length; ++o < i; ) if (!r.contains(n[o])) return !1;
    return !0;
  }
  return this.each((typeof t == "function" ? w2 : t ? m2 : y2)(n, t));
}
function k2() {
  this.textContent = "";
}
function _2(e) {
  return function() {
    this.textContent = e;
  };
}
function $2(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.textContent = t ?? "";
  };
}
function E2(e) {
  return arguments.length ? this.each(e == null ? k2 : (typeof e == "function" ? $2 : _2)(e)) : this.node().textContent;
}
function x2() {
  this.innerHTML = "";
}
function C2(e) {
  return function() {
    this.innerHTML = e;
  };
}
function S2(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.innerHTML = t ?? "";
  };
}
function N2(e) {
  return arguments.length ? this.each(e == null ? x2 : (typeof e == "function" ? S2 : C2)(e)) : this.node().innerHTML;
}
function I2() {
  this.nextSibling && this.parentNode.appendChild(this);
}
function T2() {
  return this.each(I2);
}
function M2() {
  this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function O2() {
  return this.each(M2);
}
function A2(e) {
  var t = typeof e == "function" ? e : ch(e);
  return this.select(function() {
    return this.appendChild(t.apply(this, arguments));
  });
}
function R2() {
  return null;
}
function D2(e, t) {
  var n = typeof e == "function" ? e : ch(e), r = t == null ? R2 : typeof t == "function" ? t : dh(t);
  return this.select(function() {
    return this.insertBefore(n.apply(this, arguments), r.apply(this, arguments) || null);
  });
}
function P2() {
  var e = this.parentNode;
  e && e.removeChild(this);
}
function L2() {
  return this.each(P2);
}
function B2() {
  var e = this.cloneNode(!1), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function V2() {
  var e = this.cloneNode(!0), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function z2(e) {
  return this.select(e ? V2 : B2);
}
function F2(e) {
  return arguments.length ? this.property("__data__", e) : this.node().__data__;
}
function H2(e) {
  return function(t) {
    e.call(this, t, this.__data__);
  };
}
function U2(e) {
  return e.trim().split(/^|\s+/).map(function(t) {
    var n = "", r = t.indexOf(".");
    return r >= 0 && (n = t.slice(r + 1), t = t.slice(0, r)), { type: t, name: n };
  });
}
function q2(e) {
  return function() {
    var t = this.__on;
    if (t) {
      for (var n = 0, r = -1, o = t.length, i; n < o; ++n)
        i = t[n], (!e.type || i.type === e.type) && i.name === e.name ? this.removeEventListener(i.type, i.listener, i.options) : t[++r] = i;
      ++r ? t.length = r : delete this.__on;
    }
  };
}
function W2(e, t, n) {
  return function() {
    var r = this.__on, o, i = H2(t);
    if (r) {
      for (var s = 0, a = r.length; s < a; ++s)
        if ((o = r[s]).type === e.type && o.name === e.name) {
          this.removeEventListener(o.type, o.listener, o.options), this.addEventListener(o.type, o.listener = i, o.options = n), o.value = t;
          return;
        }
    }
    this.addEventListener(e.type, i, n), o = { type: e.type, name: e.name, value: t, listener: i, options: n }, r ? r.push(o) : this.__on = [o];
  };
}
function j2(e, t, n) {
  var r = U2(e + ""), o, i = r.length, s;
  if (arguments.length < 2) {
    var a = this.node().__on;
    if (a) {
      for (var l = 0, c = a.length, u; l < c; ++l)
        for (o = 0, u = a[l]; o < i; ++o)
          if ((s = r[o]).type === u.type && s.name === u.name)
            return u.value;
    }
    return;
  }
  for (a = t ? W2 : q2, o = 0; o < i; ++o) this.each(a(r[o], t, n));
  return this;
}
function wh(e, t, n) {
  var r = hh(e), o = r.CustomEvent;
  typeof o == "function" ? o = new o(t, n) : (o = r.document.createEvent("Event"), n ? (o.initEvent(t, n.bubbles, n.cancelable), o.detail = n.detail) : o.initEvent(t, !1, !1)), e.dispatchEvent(o);
}
function G2(e, t) {
  return function() {
    return wh(this, e, t);
  };
}
function Y2(e, t) {
  return function() {
    return wh(this, e, t.apply(this, arguments));
  };
}
function X2(e, t) {
  return this.each((typeof t == "function" ? Y2 : G2)(e, t));
}
function* K2() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var r = e[t], o = 0, i = r.length, s; o < i; ++o)
      (s = r[o]) && (yield s);
}
var Z2 = [null];
function $t(e, t) {
  this._groups = e, this._parents = t;
}
function J2() {
  return this;
}
$t.prototype = {
  constructor: $t,
  select: bS,
  selectAll: xS,
  selectChild: TS,
  selectChildren: RS,
  filter: DS,
  data: FS,
  enter: PS,
  exit: US,
  join: qS,
  merge: WS,
  selection: J2,
  order: jS,
  sort: GS,
  call: XS,
  nodes: KS,
  node: ZS,
  size: JS,
  empty: QS,
  each: e2,
  attr: a2,
  style: d2,
  property: g2,
  classed: b2,
  text: E2,
  html: N2,
  raise: T2,
  lower: O2,
  append: A2,
  insert: D2,
  remove: L2,
  clone: z2,
  datum: F2,
  on: j2,
  dispatch: X2,
  [Symbol.iterator]: K2
};
function Qo(e) {
  return typeof e == "string" ? new $t([[document.querySelector(e)]], [document.documentElement]) : new $t([[e]], Z2);
}
function Q2(e) {
  let t;
  for (; t = e.sourceEvent; ) e = t;
  return e;
}
function Pc(e, t) {
  if (e = Q2(e), t === void 0 && (t = e.currentTarget), t) {
    var n = t.ownerSVGElement || t;
    if (n.createSVGPoint) {
      var r = n.createSVGPoint();
      return r.x = e.clientX, r.y = e.clientY, r = r.matrixTransform(t.getScreenCTM().inverse()), [r.x, r.y];
    }
    if (t.getBoundingClientRect) {
      var o = t.getBoundingClientRect();
      return [e.clientX - o.left - t.clientLeft, e.clientY - o.top - t.clientTop];
    }
  }
  return [e.pageX, e.pageY];
}
var eN = { value: () => {
} };
function bh() {
  for (var e = 0, t = arguments.length, n = {}, r; e < t; ++e) {
    if (!(r = arguments[e] + "") || r in n || /[\s.]/.test(r)) throw new Error("illegal type: " + r);
    n[r] = [];
  }
  return new ti(n);
}
function ti(e) {
  this._ = e;
}
function tN(e, t) {
  return e.trim().split(/^|\s+/).map(function(n) {
    var r = "", o = n.indexOf(".");
    if (o >= 0 && (r = n.slice(o + 1), n = n.slice(0, o)), n && !t.hasOwnProperty(n)) throw new Error("unknown type: " + n);
    return { type: n, name: r };
  });
}
ti.prototype = bh.prototype = {
  constructor: ti,
  on: function(e, t) {
    var n = this._, r = tN(e + "", n), o, i = -1, s = r.length;
    if (arguments.length < 2) {
      for (; ++i < s; ) if ((o = (e = r[i]).type) && (o = nN(n[o], e.name))) return o;
      return;
    }
    if (t != null && typeof t != "function") throw new Error("invalid callback: " + t);
    for (; ++i < s; )
      if (o = (e = r[i]).type) n[o] = Lc(n[o], e.name, t);
      else if (t == null) for (o in n) n[o] = Lc(n[o], e.name, null);
    return this;
  },
  copy: function() {
    var e = {}, t = this._;
    for (var n in t) e[n] = t[n].slice();
    return new ti(e);
  },
  call: function(e, t) {
    if ((o = arguments.length - 2) > 0) for (var n = new Array(o), r = 0, o, i; r < o; ++r) n[r] = arguments[r + 2];
    if (!this._.hasOwnProperty(e)) throw new Error("unknown type: " + e);
    for (i = this._[e], r = 0, o = i.length; r < o; ++r) i[r].value.apply(t, n);
  },
  apply: function(e, t, n) {
    if (!this._.hasOwnProperty(e)) throw new Error("unknown type: " + e);
    for (var r = this._[e], o = 0, i = r.length; o < i; ++o) r[o].value.apply(t, n);
  }
};
function nN(e, t) {
  for (var n = 0, r = e.length, o; n < r; ++n)
    if ((o = e[n]).name === t)
      return o.value;
}
function Lc(e, t, n) {
  for (var r = 0, o = e.length; r < o; ++r)
    if (e[r].name === t) {
      e[r] = eN, e = e.slice(0, r).concat(e.slice(r + 1));
      break;
    }
  return n != null && e.push({ name: t, value: n }), e;
}
const oN = { passive: !1 }, er = { capture: !0, passive: !1 };
function Ps(e) {
  e.stopImmediatePropagation();
}
function eo(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function rN(e) {
  var t = e.document.documentElement, n = Qo(e).on("dragstart.drag", eo, er);
  "onselectstart" in t ? n.on("selectstart.drag", eo, er) : (t.__noselect = t.style.MozUserSelect, t.style.MozUserSelect = "none");
}
function iN(e, t) {
  var n = e.document.documentElement, r = Qo(e).on("dragstart.drag", null);
  t && (r.on("click.drag", eo, er), setTimeout(function() {
    r.on("click.drag", null);
  }, 0)), "onselectstart" in n ? r.on("selectstart.drag", null) : (n.style.MozUserSelect = n.__noselect, delete n.__noselect);
}
const Vr = (e) => () => e;
function ol(e, {
  sourceEvent: t,
  subject: n,
  target: r,
  identifier: o,
  active: i,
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
    target: { value: r, enumerable: !0, configurable: !0 },
    identifier: { value: o, enumerable: !0, configurable: !0 },
    active: { value: i, enumerable: !0, configurable: !0 },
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
function sN(e) {
  return !e.ctrlKey && !e.button;
}
function aN() {
  return this.parentNode;
}
function lN(e, t) {
  return t ?? { x: e.x, y: e.y };
}
function uN() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function cN() {
  var e = sN, t = aN, n = lN, r = uN, o = {}, i = bh("start", "drag", "end"), s = 0, a, l, c, u, d = 0;
  function p(g) {
    g.on("mousedown.drag", h).filter(r).on("touchstart.drag", m).on("touchmove.drag", $, oN).on("touchend.drag touchcancel.drag", S).style("touch-action", "none").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  function h(g, x) {
    if (!(u || !e.call(this, g, x))) {
      var k = E(this, t.call(this, g, x), g, x, "mouse");
      k && (Qo(g.view).on("mousemove.drag", y, er).on("mouseup.drag", b, er), rN(g.view), Ps(g), c = !1, a = g.clientX, l = g.clientY, k("start", g));
    }
  }
  function y(g) {
    if (eo(g), !c) {
      var x = g.clientX - a, k = g.clientY - l;
      c = x * x + k * k > d;
    }
    o.mouse("drag", g);
  }
  function b(g) {
    Qo(g.view).on("mousemove.drag mouseup.drag", null), iN(g.view, c), eo(g), o.mouse("end", g);
  }
  function m(g, x) {
    if (e.call(this, g, x)) {
      var k = g.changedTouches, B = t.call(this, g, x), O = k.length, A, R;
      for (A = 0; A < O; ++A)
        (R = E(this, B, g, x, k[A].identifier, k[A])) && (Ps(g), R("start", g, k[A]));
    }
  }
  function $(g) {
    var x = g.changedTouches, k = x.length, B, O;
    for (B = 0; B < k; ++B)
      (O = o[x[B].identifier]) && (eo(g), O("drag", g, x[B]));
  }
  function S(g) {
    var x = g.changedTouches, k = x.length, B, O;
    for (u && clearTimeout(u), u = setTimeout(function() {
      u = null;
    }, 500), B = 0; B < k; ++B)
      (O = o[x[B].identifier]) && (Ps(g), O("end", g, x[B]));
  }
  function E(g, x, k, B, O, A) {
    var R = i.copy(), D = Pc(A || k, x), T, H, _;
    if ((_ = n.call(g, new ol("beforestart", {
      sourceEvent: k,
      target: p,
      identifier: O,
      active: s,
      x: D[0],
      y: D[1],
      dx: 0,
      dy: 0,
      dispatch: R
    }), B)) != null)
      return T = _.x - D[0] || 0, H = _.y - D[1] || 0, function I(C, L, V) {
        var q = D, J;
        switch (C) {
          case "start":
            o[O] = I, J = s++;
            break;
          case "end":
            delete o[O], --s;
          case "drag":
            D = Pc(V || L, x), J = s;
            break;
        }
        R.call(
          C,
          g,
          new ol(C, {
            sourceEvent: L,
            subject: _,
            target: p,
            identifier: O,
            active: J,
            x: D[0] + T,
            y: D[1] + H,
            dx: D[0] - q[0],
            dy: D[1] - q[1],
            dispatch: R
          }),
          B
        );
      };
  }
  return p.filter = function(g) {
    return arguments.length ? (e = typeof g == "function" ? g : Vr(!!g), p) : e;
  }, p.container = function(g) {
    return arguments.length ? (t = typeof g == "function" ? g : Vr(g), p) : t;
  }, p.subject = function(g) {
    return arguments.length ? (n = typeof g == "function" ? g : Vr(g), p) : n;
  }, p.touchable = function(g) {
    return arguments.length ? (r = typeof g == "function" ? g : Vr(!!g), p) : r;
  }, p.on = function() {
    var g = i.on.apply(i, arguments);
    return g === i ? p : g;
  }, p.clickDistance = function(g) {
    return arguments.length ? (d = (g = +g) * g, p) : Math.sqrt(d);
  }, p;
}
var zn = /* @__PURE__ */ ((e) => (e.Line = "line", e.Handle = "handle", e))(zn || {});
function dN({ width: e, prevWidth: t, height: n, prevHeight: r, invertX: o, invertY: i }) {
  const s = e - t, a = n - r, l = [s > 0 ? 1 : s < 0 ? -1 : 0, a > 0 ? 1 : a < 0 ? -1 : 0];
  return s && o && (l[0] = l[0] * -1), a && i && (l[1] = l[1] * -1), l;
}
const fN = {
  [zn.Line]: "right",
  [zn.Handle]: "bottom-right"
}, pN = {
  [zn.Line]: "borderColor",
  [zn.Handle]: "backgroundColor"
}, hN = {
  name: "ResizeControl",
  compatConfig: { MODE: 3 }
}, Bc = /* @__PURE__ */ Ce({
  ...hN,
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
    const n = e, r = { width: 0, height: 0, x: 0, y: 0 }, o = {
      ...r,
      pointerX: 0,
      pointerY: 0,
      aspectRatio: 1
    }, { findNode: i, emits: s, viewport: a, noDragClassName: l } = He(), c = Gp(), u = X();
    let d = o, p = r;
    const h = De(() => n.position ?? fN[n.variant]), y = j(() => h.value.split("-")), b = De(() => n.color ? { [pN[n.variant]]: n.color } : {}), m = De(() => n.variant === zn.Handle), $ = j(() => m.value && n.autoScale ? `${Math.max(1 / a.value.zoom, 1)}` : void 0);
    return xf((S) => {
      if (!u.value || !n.nodeId)
        return;
      const E = Qo(u.value), g = h.value.includes("right") || h.value.includes("left"), x = h.value.includes("bottom") || h.value.includes("top"), k = h.value.includes("left"), B = h.value.includes("top"), O = cN().on("start", (A) => {
        const R = i(n.nodeId), { xSnapped: D, ySnapped: T } = c(A);
        p = {
          width: R?.dimensions.width ?? 0,
          height: R?.dimensions.height ?? 0,
          x: R?.position.x ?? 0,
          y: R?.position.y ?? 0
        }, d = {
          ...p,
          pointerX: D,
          pointerY: T,
          aspectRatio: p.width / p.height
        }, t("resizeStart", { event: A, params: p });
      }).on("drag", (A) => {
        var R;
        const { xSnapped: D, ySnapped: T } = c(A), H = i(n.nodeId);
        if (H) {
          const _ = [], {
            pointerX: I,
            pointerY: C,
            width: L,
            height: V,
            x: q,
            y: J,
            aspectRatio: ie
          } = d, { x: fe, y: Z, width: ee, height: te } = p, Y = Math.floor(g ? D - I : 0), G = Math.floor(x ? T - C : 0);
          let U = rn(L + (k ? -Y : Y), n.minWidth, n.maxWidth), le = rn(V + (B ? -G : G), n.minHeight, n.maxHeight);
          if (n.keepAspectRatio) {
            const P = U / le;
            let F = ie;
            typeof n.keepAspectRatio == "number" && P !== n.keepAspectRatio && (F = n.keepAspectRatio);
            const Q = g && x, oe = g && !x, ye = x && !g;
            U = P <= F && Q || ye ? le * F : U, le = P > F && Q || oe ? U / F : le, U >= n.maxWidth ? (U = n.maxWidth, le = n.maxWidth / F) : U <= n.minWidth && (U = n.minWidth, le = n.minWidth / F), le >= n.maxHeight ? (le = n.maxHeight, U = n.maxHeight * F) : le <= n.minHeight && (le = n.minHeight, U = n.minHeight * F);
          }
          const _e = U !== ee, Oe = le !== te;
          if (k || B) {
            const P = k ? q - (U - L) : q, F = B ? J - (le - V) : J, Q = P !== fe && _e, oe = F !== Z && Oe;
            if (Q || oe) {
              const ye = {
                id: H.id,
                type: "position",
                from: H.position,
                position: {
                  x: Q ? P : fe,
                  y: oe ? F : Z
                }
              };
              _.push(ye), p.x = ye.position.x, p.y = ye.position.y;
            }
          }
          if (n.nodeId && (_e || Oe)) {
            const P = {
              id: n.nodeId,
              type: "dimensions",
              updateStyle: !0,
              resizing: !0,
              dimensions: {
                width: U,
                height: le
              }
            };
            _.push(P), p.width = U, p.height = le;
          }
          if (_.length === 0)
            return;
          const we = dN({
            width: p.width,
            prevWidth: ee,
            height: p.height,
            prevHeight: te,
            invertX: k,
            invertY: B
          }), ae = { ...p, direction: we };
          if (((R = n.shouldResize) == null ? void 0 : R.call(n, A, ae)) === !1)
            return;
          t("resize", { event: A, params: ae }), s.nodesChange(_);
        }
      }).on("end", (A) => {
        if (n.nodeId) {
          const R = {
            id: n.nodeId,
            type: "dimensions",
            resizing: !1
          };
          t("resizeEnd", { event: A, params: p }), s.nodesChange([R]);
        }
      });
      E.call(O), S(() => {
        E.on(".drag", null);
      });
    }), (S, E) => (w(), N("div", {
      ref_key: "resizeControlRef",
      ref: u,
      class: Ee(["vue-flow__resize-control", [...y.value, S.variant, f(l)]]),
      style: Ge({
        ...b.value,
        scale: $.value
      })
    }, [
      je(S.$slots, "default")
    ], 6));
  }
}), vN = {
  name: "NodeResizer",
  compatConfig: { MODE: 3 },
  inheritAttrs: !1
}, kh = /* @__PURE__ */ Ce({
  ...vN,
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
    const n = e, { findNode: r, emits: o } = He(), i = ["top-left", "top-right", "bottom-left", "bottom-right"], s = ["top", "right", "bottom", "left"], a = qt(Gl, null), l = De(() => typeof n.nodeId == "string" ? n.nodeId : a), c = j(() => r(l.value));
    return Ie(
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
    ), (u, d) => u.isVisible ? (w(), N(de, { key: 0 }, [
      (w(), N(de, null, Te(s, (p) => z(Bc, {
        key: p,
        class: Ee(u.lineClassName),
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
      (w(), N(de, null, Te(i, (p) => z(Bc, {
        key: p,
        class: Ee(u.handleClassName),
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
    ], 64)) : K("", !0);
  }
}), Jl = [
  { key: "amber", hue: "var(--wf-amber)" },
  { key: "teal", hue: "var(--wf-teal)" },
  { key: "blue", hue: "var(--wf-blue)" },
  { key: "violet", hue: "var(--wf-violet)" },
  { key: "rose", hue: "var(--wf-rose)" },
  { key: "slate", hue: "var(--wf-muted)" }
];
function gN(e) {
  return Jl.find((t) => t.key === e)?.hue || "var(--wf-amber)";
}
function Ql(e) {
  return `wf-note--${Jl.find((n) => n.key === e)?.key || "amber"}`;
}
const _h = 200, $h = 120, Eh = "wfPersistNoteSize";
function xh(e, t) {
  const n = j(() => gN(t().color)), r = qt(Eh, null);
  function o(i) {
    const s = i.params;
    r?.(e, s.x, s.y, s.width, s.height);
  }
  return { hue: n, onResizeEnd: o };
}
const mN = ["source"], yN = {
  key: 1,
  class: "wf-note-empty"
}, Ch = /* @__PURE__ */ Ce({
  __name: "NoteNode",
  props: {
    id: {},
    data: {},
    selected: { type: Boolean }
  },
  setup(e) {
    const t = e, { hue: n, onResizeEnd: r } = xh(t.id, () => t.data);
    return Ye(() => {
      zi("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
      });
    }), (o, i) => (w(), N(de, null, [
      z(f(kh), {
        "min-width": f(_h),
        "min-height": f($h),
        "is-visible": !!e.selected,
        color: f(n),
        onResizeEnd: f(r)
      }, null, 8, ["min-width", "min-height", "is-visible", "color", "onResizeEnd"]),
      v("div", {
        class: Ee(["wf-note", [e.selected && "wf-note--selected", f(Ql)(e.data.color)]])
      }, [
        t.data.text ? (w(), N("wc-render-markdown", {
          key: 0,
          class: "wf-note-md",
          source: t.data.text
        }, null, 8, mN)) : (w(), N("div", yN, "Empty note — write markdown in the panel"))
      ], 2)
    ], 64));
  }
}), wN = { class: "wf-frame-title" }, Sh = /* @__PURE__ */ Ce({
  __name: "FrameNode",
  props: {
    id: {},
    data: {},
    selected: { type: Boolean }
  },
  setup(e) {
    const t = e, { hue: n, onResizeEnd: r } = xh(t.id, () => t.data), o = j(() => (t.data.text || "").split(`
`)[0]?.trim() || "");
    return (i, s) => (w(), N(de, null, [
      z(f(kh), {
        "min-width": f(_h),
        "min-height": f($h),
        "is-visible": !!e.selected,
        color: f(n),
        onResizeEnd: f(r)
      }, null, 8, ["min-width", "min-height", "is-visible", "color", "onResizeEnd"]),
      v("div", {
        class: Ee(["wf-frame", [e.selected && "wf-frame--selected", f(Ql)(e.data.color)]])
      }, [
        v("div", wN, W(o.value || "Frame"), 1)
      ], 2)
    ], 64));
  }
}), bN = { class: "wf-container-head" }, kN = { class: "wf-container-kind" }, _N = {
  key: 0,
  class: "wf-container-label"
}, Nh = /* @__PURE__ */ Ce({
  __name: "ContainerNode",
  props: {
    data: {}
  },
  setup(e) {
    return (t, n) => (w(), N("div", {
      class: Ee(["wf-container", `wf-container--${e.data.kind}`])
    }, [
      v("div", bN, [
        z(f(re), {
          icon: e.data.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"]),
        v("span", kN, W(e.data.kind === "cycle" ? "Loop" : "For each"), 1),
        e.data.label ? (w(), N("span", _N, W(e.data.label), 1)) : K("", !0)
      ])
    ], 2));
  }
});
function $N(e, t, n, r, o, i, s = 1) {
  const a = n - e, l = r - t, c = Math.max(Math.hypot(a, l), 1);
  let u = -l / c, d = a / c;
  d > 0 && (u = -u, d = -d);
  const p = 48 / Math.max(s, 0.1);
  return {
    x: e + a * 0.35 + u * p,
    y: t + l * 0.35 + d * p
  };
}
function Ni(e, t) {
  return Rt(e) || t === "error" ? "err" : Kl(e);
}
function EN(e, t, n, r, o) {
  const s = t + 14, a = Math.max(o, e + 20), l = r - s, c = l >= 0 ? 1 : -1;
  if (Math.abs(l) < 20) {
    const p = r, h = Math.min(10, Math.max(4, Math.abs(p - t) / 2));
    return { path: `M ${e} ${t} L ${e} ${p - h} Q ${e} ${p} ${e + h} ${p} L ${n} ${r}`, labelX: (e + n) / 2, labelY: p, isBus: !0 };
  }
  const u = n >= a ? 1 : -1;
  return {
    path: [
      `M ${e} ${t}`,
      `L ${e} ${s - 10}`,
      `Q ${e} ${s} ${e + 10} ${s}`,
      `L ${a - 10} ${s}`,
      `Q ${a} ${s} ${a} ${s + c * 10}`,
      `L ${a} ${r - c * 10}`,
      `Q ${a} ${r} ${a + u * 10} ${r}`,
      `L ${n} ${r}`
    ].join(" "),
    labelX: a,
    labelY: (s + r) / 2,
    isBus: !0
  };
}
function xN(e, t, n, r, o, i = 20) {
  const a = t + 14, l = r - Math.max(16, i);
  if (l <= a + 20) {
    const [p, h, y] = es({
      sourceX: e,
      sourceY: t,
      sourcePosition: ke.Bottom,
      targetX: n,
      targetY: r,
      targetPosition: ke.Top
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
      `L ${n} ${r}`
    ].join(" "),
    labelX: o,
    labelY: (a + l) / 2,
    isBus: !0
  };
}
function CN(e) {
  const {
    sourceX: t,
    sourceY: n,
    sourcePosition: r,
    targetX: o,
    targetY: i,
    targetPosition: s,
    curvature: a,
    tone: l,
    busX: c,
    bypassLaneX: u,
    bypassLandOffset: d
  } = e;
  if (l === "err" && r === ke.Bottom && s === ke.Left && o > t + 24) {
    const b = c != null ? Math.min(o - 36, Math.max(c, t + 28)) : (t + o) / 2;
    return EN(t, n, o, i, b);
  }
  if (u != null && r === ke.Bottom && s === ke.Top && i - n > 150)
    return xN(t, n, o, i, u, d);
  const [p, h, y] = es({
    sourceX: t,
    sourceY: n,
    sourcePosition: r,
    targetX: o,
    targetY: i,
    targetPosition: s,
    curvature: a
  });
  return { path: p, labelX: h, labelY: y, isBus: !1 };
}
const SN = ["d"], NN = ["title"], Ih = /* @__PURE__ */ Ce({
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
    const t = e, { getViewport: n } = He(), r = j(() => {
      const u = t.data?.targetOffset || 0;
      return (t.targetPosition || ke.Top) === ke.Top ? t.targetX + u : t.targetX;
    }), o = j(() => CN({
      sourceX: t.sourceX,
      sourceY: t.sourceY,
      sourcePosition: t.sourcePosition || ke.Bottom,
      targetX: r.value,
      targetY: t.targetY,
      targetPosition: t.targetPosition || ke.Top,
      curvature: t.curvature,
      tone: t.data?.tone,
      busX: t.data?.busX,
      bypassLaneX: t.data?.bypassLaneX,
      bypassLandOffset: t.data?.bypassLandOffset
    })), i = j(() => t.data?.unmappedRequired?.length || 0), s = j(() => t.data?.contractUnavailable === !0), a = j(() => t.data?.tone === "err" && !t.data?.dimmed), l = j(() => t.data?.runPill || ""), c = j(() => $N(
      t.sourceX,
      t.sourceY,
      r.value,
      t.targetY,
      o.value.labelX,
      o.value.labelY,
      n().zoom
    ));
    return (u, d) => (w(), N(de, null, [
      a.value ? (w(), N("path", {
        key: 0,
        d: o.value.path,
        class: "wf-edge-halo",
        fill: "none"
      }, null, 8, SN)) : K("", !0),
      z(f(ur), {
        id: e.id,
        path: o.value.path,
        label: e.label,
        "label-x": o.value.labelX,
        "label-y": o.value.labelY,
        "label-style": e.labelStyle,
        "label-show-bg": e.labelShowBg,
        "label-bg-style": e.labelBgStyle,
        "label-bg-padding": e.labelBgPadding,
        "label-bg-border-radius": e.labelBgBorderRadius,
        "marker-start": e.markerStart,
        "marker-end": e.markerEnd,
        "interaction-width": e.interactionWidth
      }, null, 8, ["id", "path", "label", "label-x", "label-y", "label-style", "label-show-bg", "label-bg-style", "label-bg-padding", "label-bg-border-radius", "marker-start", "marker-end", "interaction-width"]),
      l.value ? (w(), ue(f(Oc), { key: 1 }, {
        default: se(() => [
          v("span", {
            class: "wf-edge-run-pill",
            style: Ge({ transform: `translate(-50%, -50%) translate(${o.value.labelX}px, ${o.value.labelY}px)` })
          }, W(l.value), 5)
        ]),
        _: 1
      })) : K("", !0),
      i.value || s.value ? (w(), ue(f(Oc), { key: 2 }, {
        default: se(() => [
          v("span", {
            class: Ee(["wf-edge-completeness-badge", s.value && "is-contract-unavailable"]),
            title: s.value ? "This step’s input fields are unavailable" : `${i.value} required field${i.value === 1 ? "" : "s"} need mapping`,
            style: Ge({ transform: `translate(-50%, -50%) translate(${c.value.x}px, ${c.value.y}px)` })
          }, W(s.value ? "!" : i.value), 15, NN)
        ]),
        _: 1
      })) : K("", !0)
    ], 64));
  }
});
function _t(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : null;
}
function po(e) {
  if (typeof e == "string") {
    const t = e.trim();
    if (!t) return null;
    try {
      return _t(JSON.parse(t));
    } catch {
      return null;
    }
  }
  return _t(e);
}
function eu(e) {
  const t = e.type;
  return typeof t == "string" && t ? t : Array.isArray(t) && t.length && typeof t[0] == "string" ? t[0] : _t(e.properties) ? "object" : "any";
}
function Th(e, t, n, r, o) {
  const i = _t(e.properties);
  if (!i) return [];
  const s = [];
  for (const [a, l] of Object.entries(i)) {
    const c = _t(l) || {}, u = n ? `${n}.${a}` : a, d = eu(c), p = d === "object" && _t(c.properties) && r + 1 < o ? Th(c, t, u, r + 1, o) : [];
    s.push({
      name: a,
      path: u,
      expr: `${t}.${u}`,
      type: d,
      description: typeof c.description == "string" ? c.description : void 0,
      depth: r,
      children: p,
      expandable: p.length > 0
    });
  }
  return s;
}
function Mh(e, t = "output", n = 4) {
  const r = po(e);
  return r ? Th(r, t, "", 0, n) : [];
}
function IN(e, t = "output") {
  const n = po(e);
  if (!n || _t(n.properties)) return null;
  const r = eu(n);
  return r === "object" ? null : {
    name: t,
    path: "",
    expr: t,
    type: r,
    description: typeof n.description == "string" ? n.description : void 0,
    depth: 0,
    children: [],
    expandable: !1
  };
}
function dr(e) {
  const t = po(e);
  if (!t) return [];
  const n = _t(t.properties);
  if (!n) return [];
  const r = new Set(Array.isArray(t.required) ? t.required.map(String) : []), o = [];
  for (const [i, s] of Object.entries(n)) {
    const a = _t(s) || {};
    o.push({
      key: i,
      title: typeof a.title == "string" && a.title ? a.title : i,
      type: typeof a.type == "string" ? a.type : void 0,
      required: r.has(i),
      description: typeof a.description == "string" ? a.description : void 0
    });
  }
  return o;
}
function TN(e, t) {
  const n = e ?? "";
  if (t === "number" || t === "integer") {
    const r = Number(n);
    return Number.isFinite(r) && n.trim() !== "" ? String(r) : "0";
  }
  return t === "boolean" ? n === "true" || n === "1" ? "true" : "false" : JSON.stringify(String(n));
}
function Oh(e) {
  return e.mode === "skip" ? null : e.mode === "expr" ? (e.value || "").trim() || null : (e.value ?? "") === "" ? null : TN(e.value, e.type);
}
function rl(e) {
  const t = [];
  for (const n of e) {
    if (!n.key) continue;
    const r = Oh(n);
    r !== null && t.push(`${n.key}: ${r}`);
  }
  return t.length ? `{ ${t.join(", ")} }` : "";
}
function MN(e) {
  return e.map((t) => ({ key: t.key, mode: t.required ? "static" : "skip", value: "", type: t.type }));
}
function tu(e, t) {
  const n = new Map(t.map((o) => [o.key, o])), r = [];
  for (const o of e) {
    if (!o.required) continue;
    const i = n.get(o.key);
    (!i || Oh(i) === null) && r.push(o.title || o.key);
  }
  return r;
}
function ON(e, t) {
  const n = tu(e, t);
  return n.length ? `${n.length} required field${n.length === 1 ? "" : "s"} unmapped` : "";
}
function Ah(e, t, n = "output") {
  const r = po(e), o = r ? _t(r.properties) : null;
  if (!o) return [];
  const i = [];
  for (const s of dr(t)) {
    const a = _t(o[s.key]);
    if (!a) continue;
    const l = eu(a), c = s.type || "any";
    nu(l, c) && i.push({ key: s.key, mode: "expr", value: `${n}.${s.key}`, type: s.type });
  }
  return i;
}
function nu(e, t) {
  if (e === t) return !0;
  const n = /* @__PURE__ */ new Set(["number", "integer"]);
  return !!(n.has(e) && n.has(t) || e === "any" || t === "any");
}
function AN(e, t) {
  return !e || !t || e === "any" || t === "any" ? "neutral" : nu(e, t) ? "ok" : "mismatch";
}
function ou(e) {
  const t = (r) => {
    const o = r.trim();
    return !o || o === "input" || o === "output" ? "" : o;
  };
  if (typeof e == "string") return t(e);
  const n = _t(e);
  return n && typeof n.expr == "string" ? t(n.expr) : "";
}
function RN(e, t, n) {
  if (!e || !t) return e;
  const r = (a) => /[A-Za-z0-9_$]/.test(a);
  let o = "", i = "", s = 0;
  for (; s < e.length; ) {
    const a = e[s];
    if (i) {
      o += a, a === i && e[s - 1] !== "\\" && (i = ""), s++;
      continue;
    }
    if (a === '"' || a === "'" || a === "`") {
      i = a, o += a, s++;
      continue;
    }
    if (e.startsWith(t, s) && (s === 0 || !r(e[s - 1])) && (s + t.length >= e.length || !r(e[s + t.length]))) {
      o += n, s += t.length;
      continue;
    }
    o += a, s++;
  }
  return o;
}
function DN(e, t) {
  const n = [];
  let r = 0, o = "", i = 0;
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
      r++;
      continue;
    }
    if (a === ")" || a === "]" || a === "}") {
      if (r--, r < 0) return null;
      continue;
    }
    a === t && r === 0 && (n.push(e.slice(i, s)), i = s + 1);
  }
  return r !== 0 || o ? null : (n.push(e.slice(i)), n);
}
function PN(e) {
  let t = 0, n = "";
  for (let r = 0; r < e.length; r++) {
    const o = e[r];
    if (n) {
      if (o === "\\") {
        r++;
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
    if (o === ":" && t === 0) return r;
  }
  return -1;
}
function Rh(e) {
  const t = (e || "").trim();
  if (!t.startsWith("{") || !t.endsWith("}")) return null;
  const n = t.slice(1, -1).trim();
  if (!n) return [];
  const r = DN(n, ",");
  if (r === null) return null;
  const o = [];
  for (const i of r) {
    const s = i.trim();
    if (!s) continue;
    const a = PN(s);
    if (a < 0) return null;
    let l = s.slice(0, a).trim();
    const c = s.slice(a + 1).trim();
    if (!c || ((l.startsWith('"') && l.endsWith('"') || l.startsWith("'") && l.endsWith("'")) && (l = l.slice(1, -1)), !/^[A-Za-z_$][A-Za-z0-9_$]*$/.test(l))) return null;
    o.push({ key: l, rhs: c });
  }
  return o;
}
function il(e, t) {
  const n = dr(e), r = MN(n), o = (t || "").trim();
  if (!o) return { rows: r, raw: "" };
  const i = Rh(o);
  if (!i) return { rows: r, raw: o };
  if (n.length) {
    const s = new Set(n.map((c) => c.key));
    if (i.some((c) => !s.has(c.key))) return { rows: r, raw: o };
    const a = new Map(i.map((c) => [c.key, c.rhs]));
    return { rows: r.map((c) => a.has(c.key) ? { key: c.key, mode: "expr", value: a.get(c.key), type: c.type } : c), raw: "" };
  }
  return { rows: i.map((s) => ({ key: s.key, mode: "expr", value: s.rhs })), raw: "" };
}
const Vc = 500, LN = new Set(Object.values(Gf));
function Dh(e) {
  const t = ou(e);
  return t ? RN(t, "input", "output") : "";
}
function Ph() {
  return { nodes: {}, edges: {}, notes: {}, positions: {}, viewport: null, direction: "TB", params: {}, labels: [], headSeq: 0, definitionEditSeq: 0, canUndo: !1, canRedo: !1 };
}
function bt(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function rt(e, t = 0) {
  const n = Number(e);
  return Number.isFinite(n) ? n : t;
}
const BN = /* @__PURE__ */ new Set([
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
function VN(e) {
  return typeof e == "string" && BN.has(e) ? e : null;
}
function Lh(e) {
  const t = bt(e), n = Ph();
  for (const s of Array.isArray(t.nodes) ? t.nodes : []) {
    const a = Bh(bt(s));
    a && (n.nodes[a.id] = a);
  }
  for (const s of Array.isArray(t.edges) ? t.edges : []) {
    const a = Vh(bt(s));
    a && (n.edges[a.id] = a);
  }
  for (const s of Array.isArray(t.notes) ? t.notes : []) {
    const a = zh(bt(s));
    a && (n.notes[a.id] = a);
  }
  const r = bt(t.layout), o = bt(r.positions ?? t.layout);
  for (const [s, a] of Object.entries(o)) {
    const l = bt(a);
    "x" in l && "y" in l && (n.positions[s] = Fh(l));
  }
  const i = bt(t.viewport ?? r.viewport);
  return ("zoom" in i || "x" in i && "y" in i) && (n.viewport = { x: rt(i.x), y: rt(i.y), zoom: rt(i.zoom, 1) }), n.direction = r.direction === "LR" ? "LR" : "TB", n.params = bt(t.params), n.labels = Array.isArray(t.labels) ? t.labels.filter((s) => typeof s == "string") : [], n.headSeq = rt(t.head_seq), n.definitionEditSeq = rt(t.definition_edit_seq), n.canUndo = t.can_undo === !0, n.canRedo = t.can_redo === !0, n;
}
function Bh(e) {
  const t = String(e.id || ""), n = VN(e.kind);
  if (!t || !n) return null;
  const r = { id: t, kind: n, title: String(e.title ?? "Step") };
  e.ref != null && (r.ref = String(e.ref)), e.ref_label != null && (r.ref_label = String(e.ref_label)), e.config != null && (r.config = bt(e.config));
  for (const o of Rl)
    e[o] !== void 0 && e[o] !== !1 && (r[o] = e[o]);
  return e.input_schema !== void 0 && (r.input_schema = e.input_schema), e.output_schema !== void 0 && (r.output_schema = e.output_schema), e.config_schema !== void 0 && (r.config_schema = e.config_schema), e.icon != null && (r.icon = String(e.icon)), e.pinned != null && (r.pinned = e.pinned === !0), e.deletable != null && (r.deletable = e.deletable === !0), e.boundary != null && typeof e.boundary == "object" && (r.boundary = e.boundary), e.child_interface != null && typeof e.child_interface == "object" && (r.child_interface = e.child_interface), Array.isArray(e.ports) && (r.ports = e.ports), r;
}
function Vh(e) {
  const t = String(e.id || ""), n = String(e.source_id || ""), r = String(e.target_id || "");
  if (!t || !n || !r) return null;
  const o = { id: t, source_id: n, target_id: r };
  return e.source_port != null && (o.source_port = String(e.source_port)), e.target_port != null && (o.target_port = String(e.target_port)), e.transform != null && (o.transform = Dh(e.transform)), o;
}
function zh(e) {
  const t = String(e.id || "");
  if (!t) return null;
  const n = { id: t, text: String(e.body ?? "") };
  return e.kind === "frame" ? n.kind = "frame" : e.kind === "note" && (n.kind = "note"), e.width != null && (n.width = rt(e.width)), e.height != null && (n.height = rt(e.height)), e.color != null && e.color !== "" && (n.color = String(e.color)), n;
}
function Fh(e) {
  const t = { x: rt(e.x), y: rt(e.y) };
  return e.width != null && (t.width = rt(e.width)), e.height != null && (t.height = rt(e.height)), t;
}
function ni(e, t) {
  const n = bt(t.body);
  switch (t.type) {
    case Le.NODE_ADDED: {
      const r = Bh(n);
      return r ? (e.nodes = { ...e.nodes, [r.id]: r }, { changed: !0, unknown: !1 }) : { changed: !1, unknown: !1 };
    }
    case Le.NODE_UPDATED: {
      const r = String(n.id || ""), o = e.nodes[r];
      if (!o) return { changed: !1, unknown: !1 };
      const i = {};
      for (const s of ["kind", "title", "ref", "ref_label", "config", "input_schema", "output_schema", "config_schema", "icon", "pinned", "deletable", "boundary", "child_interface", "ports"])
        s in n && (i[s] = n[s]);
      for (const s of Rl)
        s in n && (i[s] = n[s] === !1 ? void 0 : n[s]);
      return e.nodes = { ...e.nodes, [r]: { ...o, ...i } }, { changed: !0, unknown: !1 };
    }
    case Le.NODE_REMOVED: {
      const r = String(n.id || "");
      if (!e.nodes[r]) return { changed: !1, unknown: !1 };
      const o = { ...e.nodes };
      delete o[r], e.nodes = o;
      const i = { ...e.positions };
      return delete i[r], e.positions = i, e.edges = Object.fromEntries(
        Object.entries(e.edges).filter(([, s]) => s.source_id !== r && s.target_id !== r)
      ), { changed: !0, unknown: !1 };
    }
    case Le.EDGE_ADDED: {
      const r = Vh(n);
      return r ? (e.edges = { ...e.edges, [r.id]: r }, { changed: !0, unknown: !1 }) : { changed: !1, unknown: !1 };
    }
    case Le.EDGE_UPDATED: {
      const r = String(n.id || ""), o = e.edges[r];
      if (!o) return { changed: !1, unknown: !1 };
      const i = {};
      for (const s of ["source_id", "target_id", "source_port", "target_port"])
        s in n && (i[s] = n[s]);
      return "transform" in n && (i.transform = Dh(n.transform)), e.edges = { ...e.edges, [r]: { ...o, ...i } }, { changed: !0, unknown: !1 };
    }
    case Le.EDGE_REMOVED: {
      const r = String(n.id || "");
      if (!e.edges[r]) return { changed: !1, unknown: !1 };
      const o = { ...e.edges };
      return delete o[r], e.edges = o, { changed: !0, unknown: !1 };
    }
    case Le.NOTE_ADDED: {
      const r = zh(n);
      return r ? (e.notes = { ...e.notes, [r.id]: r }, { changed: !0, unknown: !1 }) : { changed: !1, unknown: !1 };
    }
    case Le.NOTE_UPDATED: {
      const r = String(n.id || ""), o = e.notes[r];
      if (!o) return { changed: !1, unknown: !1 };
      const i = {};
      return "body" in n ? i.text = String(n.body ?? "") : "text" in n && (i.text = String(n.text ?? "")), (n.kind === "frame" || n.kind === "note") && (i.kind = n.kind), "width" in n && (i.width = rt(n.width)), "height" in n && (i.height = rt(n.height)), "color" in n && (i.color = String(n.color ?? "")), e.notes = { ...e.notes, [r]: { ...o, ...i } }, { changed: !0, unknown: !1 };
    }
    case Le.NOTE_REMOVED: {
      const r = String(n.id || "");
      if (!e.notes[r]) return { changed: !1, unknown: !1 };
      const o = { ...e.notes };
      return delete o[r], e.notes = o, { changed: !0, unknown: !1 };
    }
    case Le.LAYOUT_POSITION_SET: {
      const r = String(n.node_id || "");
      if (!r) return { changed: !1, unknown: !1 };
      const o = e.positions[r], i = Fh(n);
      return o && (i.width == null && o.width != null && (i.width = o.width), i.height == null && o.height != null && (i.height = o.height)), e.positions = { ...e.positions, [r]: i }, { changed: !0, unknown: !1 };
    }
    case Le.LAYOUT_POSITION_CLEARED: {
      const r = String(n.node_id || "");
      if (!e.positions[r]) return { changed: !1, unknown: !1 };
      const o = { ...e.positions };
      return delete o[r], e.positions = o, { changed: !0, unknown: !1 };
    }
    case Le.LAYOUT_VIEWPORT_SET:
      return e.viewport = { x: rt(n.x), y: rt(n.y), zoom: rt(n.zoom, 1) }, { changed: !0, unknown: !1 };
    case Le.LAYOUT_DIRECTION_SET:
      return e.direction = n.direction === "LR" ? "LR" : "TB", { changed: !0, unknown: !1 };
    case Le.PARAM_SET: {
      const r = String(n.key || "");
      return r ? (e.params = { ...e.params, [r]: n.value }, { changed: !0, unknown: !1 }) : { changed: !1, unknown: !1 };
    }
    case Le.LABELS_SET:
      return e.labels = Array.isArray(n.labels) ? n.labels.filter((r) => typeof r == "string") : [], { changed: !0, unknown: !1 };
    case Le.VERSION_PUBLISHED:
    case Le.VERSION_RESTORED:
      return { changed: !1, unknown: !1 };
    default:
      return { changed: !1, unknown: !0 };
  }
}
function Ii(e, t) {
  for (const n of t) ni(e, { type: Gf[n.type], body: n.body });
}
class zN {
  doc = Ph();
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
    return { ...t, nodes: Object.fromEntries(Object.entries(t.nodes).map(([n, r]) => [n, { ...r }])) };
  }
  projectPending() {
    if (this.confirmed) {
      this.doc = this.copyDoc(this.confirmed);
      for (const t of this.pending.values()) Ii(this.doc, t);
      this.pending.size || (this.confirmed = null);
    }
  }
  // Reset to a fetched /state snapshot. It reflects everything at or below its
  // head_seq; confirmed events and undo/redo cursors beyond that stay in the doc.
  reset(t) {
    const { canUndo: n, canRedo: r } = this.doc;
    this.doc = Lh(t), this.doc.headSeq >= this.historySeq ? this.historySeq = this.doc.headSeq : Object.assign(this.doc, { canUndo: n, canRedo: r }), this.tail = this.tail.filter((o) => o.seq > this.doc.headSeq);
    for (const o of this.tail)
      ni(this.doc, o), this.advanceHead(o);
    this.lastAppliedSeq = this.doc.headSeq, this.echoes = [], this.confirmed = this.pending.size ? this.doc : null, this.projectPending();
  }
  // The server command/event mapping identifies definition edits. Publication and
  // restore markers advance only the raw head and refresh version metadata.
  advanceHead(t) {
    t.seq > this.doc.headSeq && (this.doc.headSeq = t.seq), LN.has(t.type) && t.seq > this.doc.definitionEditSeq && (this.doc.definitionEditSeq = t.seq);
  }
  // Record that the local user just committed a node to (x, y), so the matching
  // broadcast echo is suppressed. Coordinates are rounded to match the command.
  recordLayoutEcho(t, n, r, o = Date.now()) {
    this.echoes.push({ nodeId: t, x: Math.round(n), y: Math.round(r), ts: o });
  }
  pruneEchoes(t) {
    this.echoes.length && (this.echoes = this.echoes.filter((n) => t - n.ts <= Vc));
  }
  matchEcho(t, n, r, o) {
    const i = this.echoes.findIndex(
      (s) => s.nodeId === t && s.x === Math.round(n) && s.y === Math.round(r) && o - s.ts <= Vc
    );
    return i < 0 ? !1 : (this.echoes.splice(i, 1), !0);
  }
  // Apply a batch of events (from an apply response or the topic). Events are
  // ordered by seq; duplicates and own echoes are handled per the invariants above.
  ingest(t, n = {}) {
    this.confirmed && (this.doc = this.confirmed);
    const r = n.now ?? Date.now();
    this.pruneEchoes(r);
    const o = [...t].sort((l, c) => l.seq - c.seq), i = [];
    let s = !1, a = !1;
    for (const l of o) {
      if (l.seq <= this.lastAppliedSeq) continue;
      if (this.tail.push(l), l.type === Le.LAYOUT_POSITION_SET) {
        const u = bt(l.body), d = String(u.node_id || "");
        if (d && this.matchEcho(d, rt(u.x), rt(u.y), r)) {
          this.confirmed && ni(this.doc, l), this.lastAppliedSeq = l.seq, this.advanceHead(l);
          continue;
        }
      }
      const c = ni(this.doc, l);
      this.lastAppliedSeq = l.seq, this.advanceHead(l), c.unknown || l.type === Le.VERSION_PUBLISHED || l.type === Le.VERSION_RESTORED ? s = !0 : c.changed && (i.push(l), a = !0);
    }
    return this.projectPending(), { applied: i, needsRefetch: s, changed: a };
  }
  // Fold an apply/undo/redo response: patch the doc from its events, then take the
  // authoritative undo/redo/head cursors from the envelope.
  applyResponse(t, n = Date.now(), r) {
    r !== void 0 && this.pending.delete(r);
    const o = this.ingest(t.events || [], { now: n });
    return this.confirmed && (this.doc = this.confirmed), Number.isFinite(t.head_seq) && (this.doc.headSeq = Math.max(this.doc.headSeq, t.head_seq), this.doc.definitionEditSeq = Math.max(this.doc.definitionEditSeq, t.head_seq), this.lastAppliedSeq = Math.max(this.lastAppliedSeq, t.head_seq)), t.head_seq >= this.historySeq && (this.historySeq = t.head_seq, this.doc.canUndo = t.can_undo === !0, this.doc.canRedo = t.can_redo === !0), this.projectPending(), o;
  }
}
function tr(e, t) {
  if (Object.is(e, t)) return !0;
  if (!e || !t || typeof e != "object" || typeof t != "object") return !1;
  if (Array.isArray(e) || Array.isArray(t))
    return Array.isArray(e) && Array.isArray(t) && e.length === t.length && e.every((i, s) => tr(i, t[s]));
  const n = e, r = t, o = Object.keys(n);
  return o.length === Object.keys(r).length && o.every((i) => Object.hasOwn(r, i) && tr(n[i], r[i]));
}
function zc(e) {
  const t = e.length === 1 ? e[0] : null;
  return t?.type === "node.update" && typeof t.body.id == "string" ? t.body.id : null;
}
function FN({ engine: e, request: t, rebuild: n, recover: r, checkpoint: o }) {
  const i = [];
  let s = null, a = null, l = !1;
  const c = () => o?.([...s ? [s.commands] : [], ...i.map((b) => b.commands)]);
  async function u() {
    for (; i.length; ) {
      const b = i.shift();
      s = b;
      try {
        c(), e.applyResponse(await t(b.commands), Date.now(), b.stage), b.resolve(), s = null, c(), n();
      } catch (m) {
        l = !0, i.unshift(b), s = null, await r(m);
        for (const $ of i) $.resolve();
        return !1;
      }
    }
    return !0;
  }
  function d() {
    return !a && !l && (a = Promise.resolve().then(u).finally(() => {
      a = null, i.length && !l && d();
    })), a ?? Promise.resolve(!l);
  }
  const y = Object.assign((b, m = !1) => {
    if (!b.length) return Promise.resolve();
    const $ = zc(b);
    let S;
    if ($) {
      for (let E = i.length - 1; E >= 0; E--) {
        const g = zc(i[E].commands);
        if (!g) break;
        if (g === $) {
          S = i[E];
          break;
        }
      }
      if (!S && !i.length && s && tr(s.commands, b)) return s.done;
    }
    if (S) {
      const E = [{ ...b[0], body: { ...S.commands[0].body, ...b[0].body } }];
      if (tr(S.commands, E)) return S.done;
      e.rejectCommands(S.stage), S.commands = E, S.stage = e.stageCommands(E);
    } else {
      let E;
      const g = new Promise((x) => {
        E = x;
      });
      S = { commands: b, stage: e.stageCommands(b), done: g, resolve: E }, i.push(S);
    }
    try {
      c();
    } catch (E) {
      return l = !0, r(E).then(() => {
        for (const g of i) g.resolve();
      }), S.done;
    }
    return n(m), l ? S.resolve() : d(), S.done;
  }, { flush: async () => {
    do
      if (!await d()) return !1;
    while (s || i.length);
    return !0;
  }, pending: !1 });
  return Object.defineProperty(y, "pending", { get: () => !!s || i.length > 0 }), y;
}
function Fc(e) {
  const t = [];
  for (const n of e) {
    const r = n.length === 1 ? n[0] : null;
    let o = !1;
    if (r?.type === Fe.NODE_UPDATE)
      for (let i = t.length - 1; i >= 0; i--) {
        const s = t[i].length === 1 ? t[i][0] : null;
        if (s?.type !== Fe.NODE_UPDATE) break;
        if (s.body.id === r.body.id) {
          t[i] = [{ ...r, body: { ...s.body, ...r.body } }], o = !0;
          break;
        }
      }
    o || t.push(n);
  }
  return t;
}
const HN = new Set(Object.values(Fe));
function UN(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return typeof t.type == "string" && HN.has(t.type) && !!t.body && typeof t.body == "object" && !Array.isArray(t.body);
}
class qN {
  constructor(t, n, r) {
    this.storage = r, this.key = `kickside.workflow-edits.v1:${encodeURIComponent(t)}:${encodeURIComponent(n)}`;
  }
  key;
  write(t) {
    t.length ? this.storage.setItem(this.key, JSON.stringify(Fc(t))) : this.storage.removeItem(this.key);
  }
  read(t) {
    const n = JSON.parse(this.storage.getItem(this.key) ?? "[]");
    if (!Array.isArray(n) || !n.every((o) => Array.isArray(o) && o.every(UN)))
      throw new Error("Invalid pending Workflow edits. The recovery record has been retained.");
    const r = JSON.parse(JSON.stringify(t));
    return Fc(n).flatMap((o) => {
      const i = o.filter((a) => {
        const l = String(a.body.id || "");
        return a.type === Fe.NODE_ADD ? !r.nodes[l] : a.type === Fe.EDGE_ADD ? !r.edges[l] : a.type === Fe.NOTE_ADD ? !r.notes[l] : !0;
      }), s = JSON.parse(JSON.stringify(r));
      return Ii(r, i), tr(s, r) ? [] : [i];
    });
  }
}
const Ti = /* @__PURE__ */ new Map();
async function WN(e) {
  const t = Ti.get(e);
  t && await t.flush();
}
function jN(e, t) {
  Ti.set(e, t);
}
function GN(e, t) {
  const n = () => {
    e.flush();
  }, r = () => {
    document.visibilityState === "hidden" && n();
  };
  Ye(() => {
    window.addEventListener("pagehide", n), document.addEventListener("visibilitychange", r);
  }), lt(() => {
    window.removeEventListener("pagehide", n), document.removeEventListener("visibilitychange", r), e.flush().then(() => {
      Ti.get(t()) === e && Ti.delete(t());
    });
  });
}
function Hh(e) {
  const t = e.trim();
  return !t || /\s/.test(t) ? !1 : t.includes(":") ? !0 : /^[a-z0-9_-]+(\.[a-z0-9_-]+){2,}$/i.test(t);
}
function YN(e) {
  const t = e.split(":").pop() || e, n = t.split(".").pop() || t;
  return n.split("/").pop() || n;
}
function ru(e) {
  return e.replace(/[_-]+/g, " ").replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/\s+/g, " ").trim().split(" ").map((t) => t && t[0].toUpperCase() + t.slice(1)).join(" ");
}
function Ze(e, t) {
  const n = (e || "").trim();
  if (n && !Hh(n)) return n;
  const r = n || (t || "").trim();
  return r ? ru(YN(r)) || r : "";
}
function Hc(e) {
  return !!e && (typeof e.type == "string" || !!e.properties && typeof e.properties == "object");
}
function iu(e, t) {
  const n = Mu(e), r = Mu(t);
  if (!Hc(n) || !Hc(r)) return { status: "neutral" };
  const o = n.type, i = r.type;
  if (o && i && !xy(o, i))
    return { status: "error", message: `Type mismatch: upstream emits ${o}, this step expects ${i}.` };
  if (o === "any" || i === "any") return { status: "ok" };
  if (i === "object" || !!r.properties && !i) {
    const a = n.properties || {};
    for (const l of r.required || [])
      if (!(l in a))
        return { status: "error", message: `Missing field “${l}”: upstream output has no “${l}”.` };
  }
  return { status: "ok" };
}
function XN(e, t) {
  return iu(e, t).status === "error" ? "needs-mapping" : "ok";
}
const Uh = /* @__PURE__ */ new Set(["out-bottom", "out-right", "in-top", "in-left"]);
function Uc(e) {
  return !!e && Uh.has(e);
}
function Yn(e) {
  const t = e || void 0;
  return t && !Uh.has(t) ? t : void 0;
}
function qh(e, t) {
  if (!e.source || !e.target || e.source === e.target) return !1;
  const n = Yn(e.sourceHandle), r = Yn(e.targetHandle);
  return !t.some((o) => !(e.id != null && o.id === e.id) && o.source_id === e.source && o.target_id === e.target && Yn(o.source_port) === n && Yn(o.target_port) === r);
}
function KN(e, t, n) {
  const r = dr(t), o = r.filter((u) => u.required).map((u) => u.title || u.key);
  if (!o.length) return { required: o, unmappedRequired: [] };
  const i = ou(e.transform), s = il(t, i), a = i.trim() ? [] : Ah(n, t), l = new Map(a.map((u) => [u.key, u])), c = s.rows.map((u) => l.get(u.key) || u);
  return {
    required: o,
    unmappedRequired: s.raw ? [] : tu(r, c)
  };
}
function ZN(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var Ls, qc;
function su() {
  if (qc) return Ls;
  qc = 1;
  var e = "\0", t = "\0", n = "";
  class r {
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
      var $ = a(this._isDirected, u, d, p);
      return u = $.v, d = $.w, Object.freeze($), this._edgeObjs[m] = $, o(this._preds[d], u), o(this._sucs[u], d), this._in[d][m] = $, this._out[u][m] = $, this._edgeCount++, this;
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
      return y && (u = y.v, d = y.w, delete this._edgeLabels[h], delete this._edgeObjs[h], i(this._preds[d], u), i(this._sucs[u], d), delete this._in[d][h], delete this._out[u][h], this._edgeCount--), this;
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
  function i(c, u) {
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
  return Ls = r, Ls;
}
var Bs, Wc;
function JN() {
  return Wc || (Wc = 1, Bs = "2.2.4"), Bs;
}
var Vs, jc;
function QN() {
  return jc || (jc = 1, Vs = {
    Graph: su(),
    version: JN()
  }), Vs;
}
var zs, Gc;
function eI() {
  if (Gc) return zs;
  Gc = 1;
  var e = su();
  zs = {
    write: t,
    read: o
  };
  function t(i) {
    var s = {
      options: {
        directed: i.isDirected(),
        multigraph: i.isMultigraph(),
        compound: i.isCompound()
      },
      nodes: n(i),
      edges: r(i)
    };
    return i.graph() !== void 0 && (s.value = structuredClone(i.graph())), s;
  }
  function n(i) {
    return i.nodes().map(function(s) {
      var a = i.node(s), l = i.parent(s), c = { v: s };
      return a !== void 0 && (c.value = a), l !== void 0 && (c.parent = l), c;
    });
  }
  function r(i) {
    return i.edges().map(function(s) {
      var a = i.edge(s), l = { v: s.v, w: s.w };
      return s.name !== void 0 && (l.name = s.name), a !== void 0 && (l.value = a), l;
    });
  }
  function o(i) {
    var s = new e(i.options).setGraph(i.value);
    return i.nodes.forEach(function(a) {
      s.setNode(a.v, a.value), a.parent && s.setParent(a.v, a.parent);
    }), i.edges.forEach(function(a) {
      s.setEdge({ v: a.v, w: a.w, name: a.name }, a.value);
    }), s;
  }
  return zs;
}
var Fs, Yc;
function tI() {
  if (Yc) return Fs;
  Yc = 1, Fs = e;
  function e(t) {
    var n = {}, r = [], o;
    function i(s) {
      Object.hasOwn(n, s) || (n[s] = !0, o.push(s), t.successors(s).forEach(i), t.predecessors(s).forEach(i));
    }
    return t.nodes().forEach(function(s) {
      o = [], i(s), o.length && r.push(o);
    }), r;
  }
  return Fs;
}
var Hs, Xc;
function Wh() {
  if (Xc) return Hs;
  Xc = 1;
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
      var r = this._keyIndices[n];
      if (r !== void 0)
        return this._arr[r].priority;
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
    add(n, r) {
      var o = this._keyIndices;
      if (n = String(n), !Object.hasOwn(o, n)) {
        var i = this._arr, s = i.length;
        return o[n] = s, i.push({ key: n, priority: r }), this._decrease(s), !0;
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
    decrease(n, r) {
      var o = this._keyIndices[n];
      if (r > this._arr[o].priority)
        throw new Error("New priority is greater than current priority. Key: " + n + " Old: " + this._arr[o].priority + " New: " + r);
      this._arr[o].priority = r, this._decrease(o);
    }
    _heapify(n) {
      var r = this._arr, o = 2 * n, i = o + 1, s = n;
      o < r.length && (s = r[o].priority < r[s].priority ? o : s, i < r.length && (s = r[i].priority < r[s].priority ? i : s), s !== n && (this._swap(n, s), this._heapify(s)));
    }
    _decrease(n) {
      for (var r = this._arr, o = r[n].priority, i; n !== 0 && (i = n >> 1, !(r[i].priority < o)); )
        this._swap(n, i), n = i;
    }
    _swap(n, r) {
      var o = this._arr, i = this._keyIndices, s = o[n], a = o[r];
      o[n] = a, o[r] = s, i[a.key] = n, i[s.key] = r;
    }
  }
  return Hs = e, Hs;
}
var Us, Kc;
function jh() {
  if (Kc) return Us;
  Kc = 1;
  var e = Wh();
  Us = n;
  var t = () => 1;
  function n(o, i, s, a) {
    return r(
      o,
      String(i),
      s || t,
      a || function(l) {
        return o.outEdges(l);
      }
    );
  }
  function r(o, i, s, a) {
    var l = {}, c = new e(), u, d, p = function(h) {
      var y = h.v !== u ? h.v : h.w, b = l[y], m = s(h), $ = d.distance + m;
      if (m < 0)
        throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + h + " Weight: " + m);
      $ < b.distance && (b.distance = $, b.predecessor = u, c.decrease(y, $));
    };
    for (o.nodes().forEach(function(h) {
      var y = h === i ? 0 : Number.POSITIVE_INFINITY;
      l[h] = { distance: y }, c.add(h, y);
    }); c.size() > 0 && (u = c.removeMin(), d = l[u], d.distance !== Number.POSITIVE_INFINITY); )
      a(u).forEach(p);
    return l;
  }
  return Us;
}
var qs, Zc;
function nI() {
  if (Zc) return qs;
  Zc = 1;
  var e = jh();
  qs = t;
  function t(n, r, o) {
    return n.nodes().reduce(function(i, s) {
      return i[s] = e(n, s, r, o), i;
    }, {});
  }
  return qs;
}
var Ws, Jc;
function Gh() {
  if (Jc) return Ws;
  Jc = 1, Ws = e;
  function e(t) {
    var n = 0, r = [], o = {}, i = [];
    function s(a) {
      var l = o[a] = {
        onStack: !0,
        lowlink: n,
        index: n++
      };
      if (r.push(a), t.successors(a).forEach(function(d) {
        Object.hasOwn(o, d) ? o[d].onStack && (l.lowlink = Math.min(l.lowlink, o[d].index)) : (s(d), l.lowlink = Math.min(l.lowlink, o[d].lowlink));
      }), l.lowlink === l.index) {
        var c = [], u;
        do
          u = r.pop(), o[u].onStack = !1, c.push(u);
        while (a !== u);
        i.push(c);
      }
    }
    return t.nodes().forEach(function(a) {
      Object.hasOwn(o, a) || s(a);
    }), i;
  }
  return Ws;
}
var js, Qc;
function oI() {
  if (Qc) return js;
  Qc = 1;
  var e = Gh();
  js = t;
  function t(n) {
    return e(n).filter(function(r) {
      return r.length > 1 || r.length === 1 && n.hasEdge(r[0], r[0]);
    });
  }
  return js;
}
var Gs, ed;
function rI() {
  if (ed) return Gs;
  ed = 1, Gs = t;
  var e = () => 1;
  function t(r, o, i) {
    return n(
      r,
      o || e,
      i || function(s) {
        return r.outEdges(s);
      }
    );
  }
  function n(r, o, i) {
    var s = {}, a = r.nodes();
    return a.forEach(function(l) {
      s[l] = {}, s[l][l] = { distance: 0 }, a.forEach(function(c) {
        l !== c && (s[l][c] = { distance: Number.POSITIVE_INFINITY });
      }), i(l).forEach(function(c) {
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
  return Gs;
}
var Ys, td;
function Yh() {
  if (td) return Ys;
  td = 1;
  function e(n) {
    var r = {}, o = {}, i = [];
    function s(a) {
      if (Object.hasOwn(o, a))
        throw new t();
      Object.hasOwn(r, a) || (o[a] = !0, r[a] = !0, n.predecessors(a).forEach(s), delete o[a], i.push(a));
    }
    if (n.sinks().forEach(s), Object.keys(r).length !== n.nodeCount())
      throw new t();
    return i;
  }
  class t extends Error {
    constructor() {
      super(...arguments);
    }
  }
  return Ys = e, e.CycleException = t, Ys;
}
var Xs, nd;
function iI() {
  if (nd) return Xs;
  nd = 1;
  var e = Yh();
  Xs = t;
  function t(n) {
    try {
      e(n);
    } catch (r) {
      if (r instanceof e.CycleException)
        return !1;
      throw r;
    }
    return !0;
  }
  return Xs;
}
var Ks, od;
function Xh() {
  if (od) return Ks;
  od = 1, Ks = e;
  function e(o, i, s) {
    Array.isArray(i) || (i = [i]);
    var a = o.isDirected() ? (d) => o.successors(d) : (d) => o.neighbors(d), l = s === "post" ? t : n, c = [], u = {};
    return i.forEach((d) => {
      if (!o.hasNode(d))
        throw new Error("Graph does not have node: " + d);
      l(d, a, u, c);
    }), c;
  }
  function t(o, i, s, a) {
    for (var l = [[o, !1]]; l.length > 0; ) {
      var c = l.pop();
      c[1] ? a.push(c[0]) : Object.hasOwn(s, c[0]) || (s[c[0]] = !0, l.push([c[0], !0]), r(i(c[0]), (u) => l.push([u, !1])));
    }
  }
  function n(o, i, s, a) {
    for (var l = [o]; l.length > 0; ) {
      var c = l.pop();
      Object.hasOwn(s, c) || (s[c] = !0, a.push(c), r(i(c), (u) => l.push(u)));
    }
  }
  function r(o, i) {
    for (var s = o.length; s--; )
      i(o[s], s, o);
    return o;
  }
  return Ks;
}
var Zs, rd;
function sI() {
  if (rd) return Zs;
  rd = 1;
  var e = Xh();
  Zs = t;
  function t(n, r) {
    return e(n, r, "post");
  }
  return Zs;
}
var Js, id;
function aI() {
  if (id) return Js;
  id = 1;
  var e = Xh();
  Js = t;
  function t(n, r) {
    return e(n, r, "pre");
  }
  return Js;
}
var Qs, sd;
function lI() {
  if (sd) return Qs;
  sd = 1;
  var e = su(), t = Wh();
  Qs = n;
  function n(r, o) {
    var i = new e(), s = {}, a = new t(), l;
    function c(d) {
      var p = d.v === l ? d.w : d.v, h = a.priority(p);
      if (h !== void 0) {
        var y = o(d);
        y < h && (s[p] = l, a.decrease(p, y));
      }
    }
    if (r.nodeCount() === 0)
      return i;
    r.nodes().forEach(function(d) {
      a.add(d, Number.POSITIVE_INFINITY), i.setNode(d);
    }), a.decrease(r.nodes()[0], 0);
    for (var u = !1; a.size() > 0; ) {
      if (l = a.removeMin(), Object.hasOwn(s, l))
        i.setEdge(l, s[l]);
      else {
        if (u)
          throw new Error("Input graph is not connected: " + r);
        u = !0;
      }
      r.nodeEdges(l).forEach(c);
    }
    return i;
  }
  return Qs;
}
var ea, ad;
function uI() {
  return ad || (ad = 1, ea = {
    components: tI(),
    dijkstra: jh(),
    dijkstraAll: nI(),
    findCycles: oI(),
    floydWarshall: rI(),
    isAcyclic: iI(),
    postorder: sI(),
    preorder: aI(),
    prim: lI(),
    tarjan: Gh(),
    topsort: Yh()
  }), ea;
}
var ta, ld;
function Tt() {
  if (ld) return ta;
  ld = 1;
  var e = QN();
  return ta = {
    Graph: e.Graph,
    json: eI(),
    alg: uI(),
    version: e.version
  }, ta;
}
var na, ud;
function cI() {
  if (ud) return na;
  ud = 1;
  class e {
    constructor() {
      let o = {};
      o._next = o._prev = o, this._sentinel = o;
    }
    dequeue() {
      let o = this._sentinel, i = o._prev;
      if (i !== o)
        return t(i), i;
    }
    enqueue(o) {
      let i = this._sentinel;
      o._prev && o._next && t(o), o._next = i._next, i._next._prev = o, i._next = o, o._prev = i;
    }
    toString() {
      let o = [], i = this._sentinel, s = i._prev;
      for (; s !== i; )
        o.push(JSON.stringify(s, n)), s = s._prev;
      return "[" + o.join(", ") + "]";
    }
  }
  function t(r) {
    r._prev._next = r._next, r._next._prev = r._prev, delete r._next, delete r._prev;
  }
  function n(r, o) {
    if (r !== "_next" && r !== "_prev")
      return o;
  }
  return na = e, na;
}
var oa, cd;
function dI() {
  if (cd) return oa;
  cd = 1;
  let e = Tt().Graph, t = cI();
  oa = r;
  let n = () => 1;
  function r(c, u) {
    if (c.nodeCount() <= 1)
      return [];
    let d = s(c, u || n);
    return o(d.graph, d.buckets, d.zeroIdx).flatMap((h) => c.outEdges(h.v, h.w));
  }
  function o(c, u, d) {
    let p = [], h = u[u.length - 1], y = u[0], b;
    for (; c.nodeCount(); ) {
      for (; b = y.dequeue(); )
        i(c, u, d, b);
      for (; b = h.dequeue(); )
        i(c, u, d, b);
      if (c.nodeCount()) {
        for (let m = u.length - 2; m > 0; --m)
          if (b = u[m].dequeue(), b) {
            p = p.concat(i(c, u, d, b, !0));
            break;
          }
      }
    }
    return p;
  }
  function i(c, u, d, p, h) {
    let y = h ? [] : void 0;
    return c.inEdges(p.v).forEach((b) => {
      let m = c.edge(b), $ = c.node(b.v);
      h && y.push({ v: b.v, w: b.w }), $.out -= m, a(u, d, $);
    }), c.outEdges(p.v).forEach((b) => {
      let m = c.edge(b), $ = b.w, S = c.node($);
      S.in -= m, a(u, d, S);
    }), c.removeNode(p.v), y;
  }
  function s(c, u) {
    let d = new e(), p = 0, h = 0;
    c.nodes().forEach((m) => {
      d.setNode(m, { v: m, in: 0, out: 0 });
    }), c.edges().forEach((m) => {
      let $ = d.edge(m.v, m.w) || 0, S = u(m), E = $ + S;
      d.setEdge(m.v, m.w, E), h = Math.max(h, d.node(m.v).out += S), p = Math.max(p, d.node(m.w).in += S);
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
  return oa;
}
var ra, dd;
function et() {
  if (dd) return ra;
  dd = 1;
  let e = Tt().Graph;
  ra = {
    addBorderNode: u,
    addDummyNode: t,
    applyWithChunking: h,
    asNonCompoundGraph: r,
    buildLayerMatrix: a,
    intersectRect: s,
    mapValues: k,
    maxRank: y,
    normalizeRanks: l,
    notime: $,
    partition: b,
    pick: x,
    predecessorWeights: i,
    range: g,
    removeEmptyRanks: c,
    simplify: n,
    successorWeights: o,
    time: m,
    uniqueId: E,
    zipObject: B
  };
  function t(O, A, R, D) {
    for (var T = D; O.hasNode(T); )
      T = E(D);
    return R.dummy = A, O.setNode(T, R), T;
  }
  function n(O) {
    let A = new e().setGraph(O.graph());
    return O.nodes().forEach((R) => A.setNode(R, O.node(R))), O.edges().forEach((R) => {
      let D = A.edge(R.v, R.w) || { weight: 0, minlen: 1 }, T = O.edge(R);
      A.setEdge(R.v, R.w, {
        weight: D.weight + T.weight,
        minlen: Math.max(D.minlen, T.minlen)
      });
    }), A;
  }
  function r(O) {
    let A = new e({ multigraph: O.isMultigraph() }).setGraph(O.graph());
    return O.nodes().forEach((R) => {
      O.children(R).length || A.setNode(R, O.node(R));
    }), O.edges().forEach((R) => {
      A.setEdge(R, O.edge(R));
    }), A;
  }
  function o(O) {
    let A = O.nodes().map((R) => {
      let D = {};
      return O.outEdges(R).forEach((T) => {
        D[T.w] = (D[T.w] || 0) + O.edge(T).weight;
      }), D;
    });
    return B(O.nodes(), A);
  }
  function i(O) {
    let A = O.nodes().map((R) => {
      let D = {};
      return O.inEdges(R).forEach((T) => {
        D[T.v] = (D[T.v] || 0) + O.edge(T).weight;
      }), D;
    });
    return B(O.nodes(), A);
  }
  function s(O, A) {
    let R = O.x, D = O.y, T = A.x - R, H = A.y - D, _ = O.width / 2, I = O.height / 2;
    if (!T && !H)
      throw new Error("Not possible to find intersection inside of the rectangle");
    let C, L;
    return Math.abs(H) * _ > Math.abs(T) * I ? (H < 0 && (I = -I), C = I * T / H, L = I) : (T < 0 && (_ = -_), C = _, L = _ * H / T), { x: R + C, y: D + L };
  }
  function a(O) {
    let A = g(y(O) + 1).map(() => []);
    return O.nodes().forEach((R) => {
      let D = O.node(R), T = D.rank;
      T !== void 0 && (A[T][D.order] = R);
    }), A;
  }
  function l(O) {
    let A = O.nodes().map((D) => {
      let T = O.node(D).rank;
      return T === void 0 ? Number.MAX_VALUE : T;
    }), R = h(Math.min, A);
    O.nodes().forEach((D) => {
      let T = O.node(D);
      Object.hasOwn(T, "rank") && (T.rank -= R);
    });
  }
  function c(O) {
    let A = O.nodes().map((_) => O.node(_).rank), R = h(Math.min, A), D = [];
    O.nodes().forEach((_) => {
      let I = O.node(_).rank - R;
      D[I] || (D[I] = []), D[I].push(_);
    });
    let T = 0, H = O.graph().nodeRankFactor;
    Array.from(D).forEach((_, I) => {
      _ === void 0 && I % H !== 0 ? --T : _ !== void 0 && T && _.forEach((C) => O.node(C).rank += T);
    });
  }
  function u(O, A, R, D) {
    let T = {
      width: 0,
      height: 0
    };
    return arguments.length >= 4 && (T.rank = R, T.order = D), t(O, "border", T, A);
  }
  function d(O, A = p) {
    const R = [];
    for (let D = 0; D < O.length; D += A) {
      const T = O.slice(D, D + A);
      R.push(T);
    }
    return R;
  }
  const p = 65535;
  function h(O, A) {
    if (A.length > p) {
      const R = d(A);
      return O.apply(null, R.map((D) => O.apply(null, D)));
    } else
      return O.apply(null, A);
  }
  function y(O) {
    const R = O.nodes().map((D) => {
      let T = O.node(D).rank;
      return T === void 0 ? Number.MIN_VALUE : T;
    });
    return h(Math.max, R);
  }
  function b(O, A) {
    let R = { lhs: [], rhs: [] };
    return O.forEach((D) => {
      A(D) ? R.lhs.push(D) : R.rhs.push(D);
    }), R;
  }
  function m(O, A) {
    let R = Date.now();
    try {
      return A();
    } finally {
      console.log(O + " time: " + (Date.now() - R) + "ms");
    }
  }
  function $(O, A) {
    return A();
  }
  let S = 0;
  function E(O) {
    var A = ++S;
    return O + ("" + A);
  }
  function g(O, A, R = 1) {
    A == null && (A = O, O = 0);
    let D = (H) => H < A;
    R < 0 && (D = (H) => A < H);
    const T = [];
    for (let H = O; D(H); H += R)
      T.push(H);
    return T;
  }
  function x(O, A) {
    const R = {};
    for (const D of A)
      O[D] !== void 0 && (R[D] = O[D]);
    return R;
  }
  function k(O, A) {
    let R = A;
    return typeof A == "string" && (R = (D) => D[A]), Object.entries(O).reduce((D, [T, H]) => (D[T] = R(H, T), D), {});
  }
  function B(O, A) {
    return O.reduce((R, D, T) => (R[D] = A[T], R), {});
  }
  return ra;
}
var ia, fd;
function fI() {
  if (fd) return ia;
  fd = 1;
  let e = dI(), t = et().uniqueId;
  ia = {
    run: n,
    undo: o
  };
  function n(i) {
    (i.graph().acyclicer === "greedy" ? e(i, a(i)) : r(i)).forEach((l) => {
      let c = i.edge(l);
      i.removeEdge(l), c.forwardName = l.name, c.reversed = !0, i.setEdge(l.w, l.v, c, t("rev"));
    });
    function a(l) {
      return (c) => l.edge(c).weight;
    }
  }
  function r(i) {
    let s = [], a = {}, l = {};
    function c(u) {
      Object.hasOwn(l, u) || (l[u] = !0, a[u] = !0, i.outEdges(u).forEach((d) => {
        Object.hasOwn(a, d.w) ? s.push(d) : c(d.w);
      }), delete a[u]);
    }
    return i.nodes().forEach(c), s;
  }
  function o(i) {
    i.edges().forEach((s) => {
      let a = i.edge(s);
      if (a.reversed) {
        i.removeEdge(s);
        let l = a.forwardName;
        delete a.reversed, delete a.forwardName, i.setEdge(s.w, s.v, a, l);
      }
    });
  }
  return ia;
}
var sa, pd;
function pI() {
  if (pd) return sa;
  pd = 1;
  let e = et();
  sa = {
    run: t,
    undo: r
  };
  function t(o) {
    o.graph().dummyChains = [], o.edges().forEach((i) => n(o, i));
  }
  function n(o, i) {
    let s = i.v, a = o.node(s).rank, l = i.w, c = o.node(l).rank, u = i.name, d = o.edge(i), p = d.labelRank;
    if (c === a + 1) return;
    o.removeEdge(i);
    let h, y, b;
    for (b = 0, ++a; a < c; ++b, ++a)
      d.points = [], y = {
        width: 0,
        height: 0,
        edgeLabel: d,
        edgeObj: i,
        rank: a
      }, h = e.addDummyNode(o, "edge", y, "_d"), a === p && (y.width = d.width, y.height = d.height, y.dummy = "edge-label", y.labelpos = d.labelpos), o.setEdge(s, h, { weight: d.weight }, u), b === 0 && o.graph().dummyChains.push(h), s = h;
    o.setEdge(s, l, { weight: d.weight }, u);
  }
  function r(o) {
    o.graph().dummyChains.forEach((i) => {
      let s = o.node(i), a = s.edgeLabel, l;
      for (o.setEdge(s.edgeObj, a); s.dummy; )
        l = o.successors(i)[0], o.removeNode(i), a.points.push({ x: s.x, y: s.y }), s.dummy === "edge-label" && (a.x = s.x, a.y = s.y, a.width = s.width, a.height = s.height), i = l, s = o.node(i);
    });
  }
  return sa;
}
var aa, hd;
function Mi() {
  if (hd) return aa;
  hd = 1;
  const { applyWithChunking: e } = et();
  aa = {
    longestPath: t,
    slack: n
  };
  function t(r) {
    var o = {};
    function i(s) {
      var a = r.node(s);
      if (Object.hasOwn(o, s))
        return a.rank;
      o[s] = !0;
      let l = r.outEdges(s).map((u) => u == null ? Number.POSITIVE_INFINITY : i(u.w) - r.edge(u).minlen);
      var c = e(Math.min, l);
      return c === Number.POSITIVE_INFINITY && (c = 0), a.rank = c;
    }
    r.sources().forEach(i);
  }
  function n(r, o) {
    return r.node(o.w).rank - r.node(o.v).rank - r.edge(o).minlen;
  }
  return aa;
}
var la, vd;
function Kh() {
  if (vd) return la;
  vd = 1;
  var e = Tt().Graph, t = Mi().slack;
  la = n;
  function n(s) {
    var a = new e({ directed: !1 }), l = s.nodes()[0], c = s.nodeCount();
    a.setNode(l, {});
    for (var u, d; r(a, s) < c; )
      u = o(a, s), d = a.hasNode(u.v) ? t(s, u) : -t(s, u), i(a, s, d);
    return a;
  }
  function r(s, a) {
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
  function i(s, a, l) {
    s.nodes().forEach((c) => a.node(c).rank += l);
  }
  return la;
}
var ua, gd;
function hI() {
  if (gd) return ua;
  gd = 1;
  var e = Kh(), t = Mi().slack, n = Mi().longestPath, r = Tt().alg.preorder, o = Tt().alg.postorder, i = et().simplify;
  ua = s, s.initLowLimValues = u, s.initCutValues = a, s.calcCutValue = c, s.leaveEdge = p, s.enterEdge = h, s.exchangeEdges = y;
  function s(S) {
    S = i(S), n(S);
    var E = e(S);
    u(E), a(E, S);
    for (var g, x; g = p(E); )
      x = h(E, S, g), y(E, S, g, x);
  }
  function a(S, E) {
    var g = o(S, S.nodes());
    g = g.slice(0, g.length - 1), g.forEach((x) => l(S, E, x));
  }
  function l(S, E, g) {
    var x = S.node(g), k = x.parent;
    S.edge(g, k).cutvalue = c(S, E, g);
  }
  function c(S, E, g) {
    var x = S.node(g), k = x.parent, B = !0, O = E.edge(g, k), A = 0;
    return O || (B = !1, O = E.edge(k, g)), A = O.weight, E.nodeEdges(g).forEach((R) => {
      var D = R.v === g, T = D ? R.w : R.v;
      if (T !== k) {
        var H = D === B, _ = E.edge(R).weight;
        if (A += H ? _ : -_, m(S, g, T)) {
          var I = S.edge(g, T).cutvalue;
          A += H ? -I : I;
        }
      }
    }), A;
  }
  function u(S, E) {
    arguments.length < 2 && (E = S.nodes()[0]), d(S, {}, 1, E);
  }
  function d(S, E, g, x, k) {
    var B = g, O = S.node(x);
    return E[x] = !0, S.neighbors(x).forEach((A) => {
      Object.hasOwn(E, A) || (g = d(S, E, g, A, x));
    }), O.low = B, O.lim = g++, k ? O.parent = k : delete O.parent, g;
  }
  function p(S) {
    return S.edges().find((E) => S.edge(E).cutvalue < 0);
  }
  function h(S, E, g) {
    var x = g.v, k = g.w;
    E.hasEdge(x, k) || (x = g.w, k = g.v);
    var B = S.node(x), O = S.node(k), A = B, R = !1;
    B.lim > O.lim && (A = O, R = !0);
    var D = E.edges().filter((T) => R === $(S, S.node(T.v), A) && R !== $(S, S.node(T.w), A));
    return D.reduce((T, H) => t(E, H) < t(E, T) ? H : T);
  }
  function y(S, E, g, x) {
    var k = g.v, B = g.w;
    S.removeEdge(k, B), S.setEdge(x.v, x.w, {}), u(S), a(S, E), b(S, E);
  }
  function b(S, E) {
    var g = S.nodes().find((k) => !E.node(k).parent), x = r(S, g);
    x = x.slice(1), x.forEach((k) => {
      var B = S.node(k).parent, O = E.edge(k, B), A = !1;
      O || (O = E.edge(B, k), A = !0), E.node(k).rank = E.node(B).rank + (A ? O.minlen : -O.minlen);
    });
  }
  function m(S, E, g) {
    return S.hasEdge(E, g);
  }
  function $(S, E, g) {
    return g.low <= E.lim && E.lim <= g.lim;
  }
  return ua;
}
var ca, md;
function vI() {
  if (md) return ca;
  md = 1;
  var e = Mi(), t = e.longestPath, n = Kh(), r = hI();
  ca = o;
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
        i(l);
        break;
      case "none":
        break;
      default:
        a(l);
    }
  }
  var i = t;
  function s(l) {
    t(l), n(l);
  }
  function a(l) {
    r(l);
  }
  return ca;
}
var da, yd;
function gI() {
  if (yd) return da;
  yd = 1, da = e;
  function e(r) {
    let o = n(r);
    r.graph().dummyChains.forEach((i) => {
      let s = r.node(i), a = s.edgeObj, l = t(r, o, a.v, a.w), c = l.path, u = l.lca, d = 0, p = c[d], h = !0;
      for (; i !== a.w; ) {
        if (s = r.node(i), h) {
          for (; (p = c[d]) !== u && r.node(p).maxRank < s.rank; )
            d++;
          p === u && (h = !1);
        }
        if (!h) {
          for (; d < c.length - 1 && r.node(p = c[d + 1]).minRank <= s.rank; )
            d++;
          p = c[d];
        }
        r.setParent(i, p), i = r.successors(i)[0];
      }
    });
  }
  function t(r, o, i, s) {
    let a = [], l = [], c = Math.min(o[i].low, o[s].low), u = Math.max(o[i].lim, o[s].lim), d, p;
    d = i;
    do
      d = r.parent(d), a.push(d);
    while (d && (o[d].low > c || u > o[d].lim));
    for (p = d, d = s; (d = r.parent(d)) !== p; )
      l.push(d);
    return { path: a.concat(l.reverse()), lca: p };
  }
  function n(r) {
    let o = {}, i = 0;
    function s(a) {
      let l = i;
      r.children(a).forEach(s), o[a] = { low: l, lim: i++ };
    }
    return r.children().forEach(s), o;
  }
  return da;
}
var fa, wd;
function mI() {
  if (wd) return fa;
  wd = 1;
  let e = et();
  fa = {
    run: t,
    cleanup: i
  };
  function t(s) {
    let a = e.addDummyNode(s, "root", {}, "_root"), l = r(s), c = Object.values(l), u = e.applyWithChunking(Math.max, c) - 1, d = 2 * u + 1;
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
    s.setParent(y, p), m.borderTop = y, s.setParent(b, p), m.borderBottom = b, h.forEach(($) => {
      n(s, a, l, c, u, d, $);
      let S = s.node($), E = S.borderTop ? S.borderTop : $, g = S.borderBottom ? S.borderBottom : $, x = S.borderTop ? c : 2 * c, k = E !== g ? 1 : u - d[p] + 1;
      s.setEdge(y, E, {
        weight: x,
        minlen: k,
        nestingEdge: !0
      }), s.setEdge(g, b, {
        weight: x,
        minlen: k,
        nestingEdge: !0
      });
    }), s.parent(p) || s.setEdge(a, y, { weight: 0, minlen: u + d[p] });
  }
  function r(s) {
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
  function i(s) {
    var a = s.graph();
    s.removeNode(a.nestingRoot), delete a.nestingRoot, s.edges().forEach((l) => {
      var c = s.edge(l);
      c.nestingEdge && s.removeEdge(l);
    });
  }
  return fa;
}
var pa, bd;
function yI() {
  if (bd) return pa;
  bd = 1;
  let e = et();
  pa = t;
  function t(r) {
    function o(i) {
      let s = r.children(i), a = r.node(i);
      if (s.length && s.forEach(o), Object.hasOwn(a, "minRank")) {
        a.borderLeft = [], a.borderRight = [];
        for (let l = a.minRank, c = a.maxRank + 1; l < c; ++l)
          n(r, "borderLeft", "_bl", i, a, l), n(r, "borderRight", "_br", i, a, l);
      }
    }
    r.children().forEach(o);
  }
  function n(r, o, i, s, a, l) {
    let c = { width: 0, height: 0, rank: l, borderType: o }, u = a[o][l - 1], d = e.addDummyNode(r, "border", c, i);
    a[o][l] = d, r.setParent(d, s), u && r.setEdge(u, d, { weight: 1 });
  }
  return pa;
}
var ha, kd;
function wI() {
  if (kd) return ha;
  kd = 1, ha = {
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
    l.nodes().forEach((c) => r(l.node(c))), l.edges().forEach((c) => r(l.edge(c)));
  }
  function r(l) {
    let c = l.width;
    l.width = l.height, l.height = c;
  }
  function o(l) {
    l.nodes().forEach((c) => i(l.node(c))), l.edges().forEach((c) => {
      let u = l.edge(c);
      u.points.forEach(i), Object.hasOwn(u, "y") && i(u);
    });
  }
  function i(l) {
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
  return ha;
}
var va, _d;
function bI() {
  if (_d) return va;
  _d = 1;
  let e = et();
  va = t;
  function t(n) {
    let r = {}, o = n.nodes().filter((u) => !n.children(u).length), i = o.map((u) => n.node(u).rank), s = e.applyWithChunking(Math.max, i), a = e.range(s + 1).map(() => []);
    function l(u) {
      if (r[u]) return;
      r[u] = !0;
      let d = n.node(u);
      a[d.rank].push(u), n.successors(u).forEach(l);
    }
    return o.sort((u, d) => n.node(u).rank - n.node(d).rank).forEach(l), a;
  }
  return va;
}
var ga, $d;
function kI() {
  if ($d) return ga;
  $d = 1;
  let e = et().zipObject;
  ga = t;
  function t(r, o) {
    let i = 0;
    for (let s = 1; s < o.length; ++s)
      i += n(r, o[s - 1], o[s]);
    return i;
  }
  function n(r, o, i) {
    let s = e(i, i.map((p, h) => h)), a = o.flatMap((p) => r.outEdges(p).map((h) => ({ pos: s[h.w], weight: r.edge(h).weight })).sort((h, y) => h.pos - y.pos)), l = 1;
    for (; l < i.length; ) l <<= 1;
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
  return ga;
}
var ma, Ed;
function _I() {
  if (Ed) return ma;
  Ed = 1, ma = e;
  function e(t, n = []) {
    return n.map((r) => {
      let o = t.inEdges(r);
      if (o.length) {
        let i = o.reduce((s, a) => {
          let l = t.edge(a), c = t.node(a.v);
          return {
            sum: s.sum + l.weight * c.order,
            weight: s.weight + l.weight
          };
        }, { sum: 0, weight: 0 });
        return {
          v: r,
          barycenter: i.sum / i.weight,
          weight: i.weight
        };
      } else
        return { v: r };
    });
  }
  return ma;
}
var ya, xd;
function $I() {
  if (xd) return ya;
  xd = 1;
  let e = et();
  ya = t;
  function t(o, i) {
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
    }), i.edges().forEach((l) => {
      let c = s[l.v], u = s[l.w];
      c !== void 0 && u !== void 0 && (u.indegree++, c.out.push(s[l.w]));
    });
    let a = Object.values(s).filter((l) => !l.indegree);
    return n(a);
  }
  function n(o) {
    let i = [];
    function s(l) {
      return (c) => {
        c.merged || (c.barycenter === void 0 || l.barycenter === void 0 || c.barycenter >= l.barycenter) && r(l, c);
      };
    }
    function a(l) {
      return (c) => {
        c.in.push(l), --c.indegree === 0 && o.push(c);
      };
    }
    for (; o.length; ) {
      let l = o.pop();
      i.push(l), l.in.reverse().forEach(s(l)), l.out.forEach(a(l));
    }
    return i.filter((l) => !l.merged).map((l) => e.pick(l, ["vs", "i", "barycenter", "weight"]));
  }
  function r(o, i) {
    let s = 0, a = 0;
    o.weight && (s += o.barycenter * o.weight, a += o.weight), i.weight && (s += i.barycenter * i.weight, a += i.weight), o.vs = i.vs.concat(o.vs), o.barycenter = s / a, o.weight = a, o.i = Math.min(i.i, o.i), i.merged = !0;
  }
  return ya;
}
var wa, Cd;
function EI() {
  if (Cd) return wa;
  Cd = 1;
  let e = et();
  wa = t;
  function t(o, i) {
    let s = e.partition(o, (y) => Object.hasOwn(y, "barycenter")), a = s.lhs, l = s.rhs.sort((y, b) => b.i - y.i), c = [], u = 0, d = 0, p = 0;
    a.sort(r(!!i)), p = n(c, l, p), a.forEach((y) => {
      p += y.vs.length, c.push(y.vs), u += y.barycenter * y.weight, d += y.weight, p = n(c, l, p);
    });
    let h = { vs: c.flat(!0) };
    return d && (h.barycenter = u / d, h.weight = d), h;
  }
  function n(o, i, s) {
    let a;
    for (; i.length && (a = i[i.length - 1]).i <= s; )
      i.pop(), o.push(a.vs), s++;
    return s;
  }
  function r(o) {
    return (i, s) => i.barycenter < s.barycenter ? -1 : i.barycenter > s.barycenter ? 1 : o ? s.i - i.i : i.i - s.i;
  }
  return wa;
}
var ba, Sd;
function xI() {
  if (Sd) return ba;
  Sd = 1;
  let e = _I(), t = $I(), n = EI();
  ba = r;
  function r(s, a, l, c) {
    let u = s.children(a), d = s.node(a), p = d ? d.borderLeft : void 0, h = d ? d.borderRight : void 0, y = {};
    p && (u = u.filter((S) => S !== p && S !== h));
    let b = e(s, u);
    b.forEach((S) => {
      if (s.children(S.v).length) {
        let E = r(s, S.v, l, c);
        y[S.v] = E, Object.hasOwn(E, "barycenter") && i(S, E);
      }
    });
    let m = t(b, l);
    o(m, y);
    let $ = n(m, c);
    if (p && ($.vs = [p, $.vs, h].flat(!0), s.predecessors(p).length)) {
      let S = s.node(s.predecessors(p)[0]), E = s.node(s.predecessors(h)[0]);
      Object.hasOwn($, "barycenter") || ($.barycenter = 0, $.weight = 0), $.barycenter = ($.barycenter * $.weight + S.order + E.order) / ($.weight + 2), $.weight += 2;
    }
    return $;
  }
  function o(s, a) {
    s.forEach((l) => {
      l.vs = l.vs.flatMap((c) => a[c] ? a[c].vs : c);
    });
  }
  function i(s, a) {
    s.barycenter !== void 0 ? (s.barycenter = (s.barycenter * s.weight + a.barycenter * a.weight) / (s.weight + a.weight), s.weight += a.weight) : (s.barycenter = a.barycenter, s.weight = a.weight);
  }
  return ba;
}
var ka, Nd;
function CI() {
  if (Nd) return ka;
  Nd = 1;
  let e = Tt().Graph, t = et();
  ka = n;
  function n(o, i, s, a) {
    a || (a = o.nodes());
    let l = r(o), c = new e({ compound: !0 }).setGraph({ root: l }).setDefaultNodeLabel((u) => o.node(u));
    return a.forEach((u) => {
      let d = o.node(u), p = o.parent(u);
      (d.rank === i || d.minRank <= i && i <= d.maxRank) && (c.setNode(u), c.setParent(u, p || l), o[s](u).forEach((h) => {
        let y = h.v === u ? h.w : h.v, b = c.edge(y, u), m = b !== void 0 ? b.weight : 0;
        c.setEdge(y, u, { weight: o.edge(h).weight + m });
      }), Object.hasOwn(d, "minRank") && c.setNode(u, {
        borderLeft: d.borderLeft[i],
        borderRight: d.borderRight[i]
      }));
    }), c;
  }
  function r(o) {
    for (var i; o.hasNode(i = t.uniqueId("_root")); ) ;
    return i;
  }
  return ka;
}
var _a, Id;
function SI() {
  if (Id) return _a;
  Id = 1, _a = e;
  function e(t, n, r) {
    let o = {}, i;
    r.forEach((s) => {
      let a = t.parent(s), l, c;
      for (; a; ) {
        if (l = t.parent(a), l ? (c = o[l], o[l] = a) : (c = i, i = a), c && c !== a) {
          n.setEdge(c, a);
          return;
        }
        a = l;
      }
    });
  }
  return _a;
}
var $a, Td;
function NI() {
  if (Td) return $a;
  Td = 1;
  let e = bI(), t = kI(), n = xI(), r = CI(), o = SI(), i = Tt().Graph, s = et();
  $a = a;
  function a(d, p) {
    if (p && typeof p.customOrder == "function") {
      p.customOrder(d, a);
      return;
    }
    let h = s.maxRank(d), y = l(d, s.range(1, h + 1), "inEdges"), b = l(d, s.range(h - 1, -1, -1), "outEdges"), m = e(d);
    if (u(d, m), p && p.disableOptimalOrderHeuristic)
      return;
    let $ = Number.POSITIVE_INFINITY, S;
    for (let E = 0, g = 0; g < 4; ++E, ++g) {
      c(E % 2 ? y : b, E % 4 >= 2), m = s.buildLayerMatrix(d);
      let x = t(d, m);
      x < $ && (g = 0, S = Object.assign({}, m), $ = x);
    }
    u(d, S);
  }
  function l(d, p, h) {
    const y = /* @__PURE__ */ new Map(), b = (m, $) => {
      y.has(m) || y.set(m, []), y.get(m).push($);
    };
    for (const m of d.nodes()) {
      const $ = d.node(m);
      if (typeof $.rank == "number" && b($.rank, m), typeof $.minRank == "number" && typeof $.maxRank == "number")
        for (let S = $.minRank; S <= $.maxRank; S++)
          S !== $.rank && b(S, m);
    }
    return p.map(function(m) {
      return r(d, m, h, y.get(m) || []);
    });
  }
  function c(d, p) {
    let h = new i();
    d.forEach(function(y) {
      let b = y.graph().root, m = n(y, b, h, p);
      m.vs.forEach(($, S) => y.node($).order = S), o(y, h, m.vs);
    });
  }
  function u(d, p) {
    Object.values(p).forEach((h) => h.forEach((y, b) => d.node(y).order = b));
  }
  return $a;
}
var Ea, Md;
function II() {
  if (Md) return Ea;
  Md = 1;
  let e = Tt().Graph, t = et();
  Ea = {
    positionX: h,
    findType1Conflicts: n,
    findType2Conflicts: r,
    addConflict: i,
    hasConflict: s,
    verticalAlignment: a,
    horizontalCompaction: l,
    alignCoordinates: d,
    findSmallestWidthAlignment: u,
    balance: p
  };
  function n(m, $) {
    let S = {};
    function E(g, x) {
      let k = 0, B = 0, O = g.length, A = x[x.length - 1];
      return x.forEach((R, D) => {
        let T = o(m, R), H = T ? m.node(T).order : O;
        (T || R === A) && (x.slice(B, D + 1).forEach((_) => {
          m.predecessors(_).forEach((I) => {
            let C = m.node(I), L = C.order;
            (L < k || H < L) && !(C.dummy && m.node(_).dummy) && i(S, I, _);
          });
        }), B = D + 1, k = H);
      }), x;
    }
    return $.length && $.reduce(E), S;
  }
  function r(m, $) {
    let S = {};
    function E(x, k, B, O, A) {
      let R;
      t.range(k, B).forEach((D) => {
        R = x[D], m.node(R).dummy && m.predecessors(R).forEach((T) => {
          let H = m.node(T);
          H.dummy && (H.order < O || H.order > A) && i(S, T, R);
        });
      });
    }
    function g(x, k) {
      let B = -1, O, A = 0;
      return k.forEach((R, D) => {
        if (m.node(R).dummy === "border") {
          let T = m.predecessors(R);
          T.length && (O = m.node(T[0]).order, E(k, A, D, B, O), A = D, B = O);
        }
        E(k, A, k.length, O, x.length);
      }), k;
    }
    return $.length && $.reduce(g), S;
  }
  function o(m, $) {
    if (m.node($).dummy)
      return m.predecessors($).find((S) => m.node(S).dummy);
  }
  function i(m, $, S) {
    if ($ > S) {
      let g = $;
      $ = S, S = g;
    }
    let E = m[$];
    E || (m[$] = E = {}), E[S] = !0;
  }
  function s(m, $, S) {
    if ($ > S) {
      let E = $;
      $ = S, S = E;
    }
    return !!m[$] && Object.hasOwn(m[$], S);
  }
  function a(m, $, S, E) {
    let g = {}, x = {}, k = {};
    return $.forEach((B) => {
      B.forEach((O, A) => {
        g[O] = O, x[O] = O, k[O] = A;
      });
    }), $.forEach((B) => {
      let O = -1;
      B.forEach((A) => {
        let R = E(A);
        if (R.length) {
          R = R.sort((T, H) => k[T] - k[H]);
          let D = (R.length - 1) / 2;
          for (let T = Math.floor(D), H = Math.ceil(D); T <= H; ++T) {
            let _ = R[T];
            x[A] === A && O < k[_] && !s(S, A, _) && (x[_] = A, x[A] = g[A] = g[_], O = k[_]);
          }
        }
      });
    }), { root: g, align: x };
  }
  function l(m, $, S, E, g) {
    let x = {}, k = c(m, $, S, g), B = g ? "borderLeft" : "borderRight";
    function O(D, T) {
      let H = k.nodes(), _ = H.pop(), I = {};
      for (; _; )
        I[_] ? D(_) : (I[_] = !0, H.push(_), H = H.concat(T(_))), _ = H.pop();
    }
    function A(D) {
      x[D] = k.inEdges(D).reduce((T, H) => Math.max(T, x[H.v] + k.edge(H)), 0);
    }
    function R(D) {
      let T = k.outEdges(D).reduce((_, I) => Math.min(_, x[I.w] - k.edge(I)), Number.POSITIVE_INFINITY), H = m.node(D);
      T !== Number.POSITIVE_INFINITY && H.borderType !== B && (x[D] = Math.max(x[D], T));
    }
    return O(A, k.predecessors.bind(k)), O(R, k.successors.bind(k)), Object.keys(E).forEach((D) => x[D] = x[S[D]]), x;
  }
  function c(m, $, S, E) {
    let g = new e(), x = m.graph(), k = y(x.nodesep, x.edgesep, E);
    return $.forEach((B) => {
      let O;
      B.forEach((A) => {
        let R = S[A];
        if (g.setNode(R), O) {
          var D = S[O], T = g.edge(D, R);
          g.setEdge(D, R, Math.max(k(m, A, O), T || 0));
        }
        O = A;
      });
    }), g;
  }
  function u(m, $) {
    return Object.values($).reduce((S, E) => {
      let g = Number.NEGATIVE_INFINITY, x = Number.POSITIVE_INFINITY;
      Object.entries(E).forEach(([B, O]) => {
        let A = b(m, B) / 2;
        g = Math.max(O + A, g), x = Math.min(O - A, x);
      });
      const k = g - x;
      return k < S[0] && (S = [k, E]), S;
    }, [Number.POSITIVE_INFINITY, null])[1];
  }
  function d(m, $) {
    let S = Object.values($), E = t.applyWithChunking(Math.min, S), g = t.applyWithChunking(Math.max, S);
    ["u", "d"].forEach((x) => {
      ["l", "r"].forEach((k) => {
        let B = x + k, O = m[B];
        if (O === $) return;
        let A = Object.values(O), R = E - t.applyWithChunking(Math.min, A);
        k !== "l" && (R = g - t.applyWithChunking(Math.max, A)), R && (m[B] = t.mapValues(O, (D) => D + R));
      });
    });
  }
  function p(m, $) {
    return t.mapValues(m.ul, (S, E) => {
      if ($)
        return m[$.toLowerCase()][E];
      {
        let g = Object.values(m).map((x) => x[E]).sort((x, k) => x - k);
        return (g[1] + g[2]) / 2;
      }
    });
  }
  function h(m) {
    let $ = t.buildLayerMatrix(m), S = Object.assign(
      n(m, $),
      r(m, $)
    ), E = {}, g;
    ["u", "d"].forEach((k) => {
      g = k === "u" ? $ : Object.values($).reverse(), ["l", "r"].forEach((B) => {
        B === "r" && (g = g.map((D) => Object.values(D).reverse()));
        let O = (k === "u" ? m.predecessors : m.successors).bind(m), A = a(m, g, S, O), R = l(
          m,
          g,
          A.root,
          A.align,
          B === "r"
        );
        B === "r" && (R = t.mapValues(R, (D) => -D)), E[k + B] = R;
      });
    });
    let x = u(m, E);
    return d(E, x), p(E, m.graph().align);
  }
  function y(m, $, S) {
    return (E, g, x) => {
      let k = E.node(g), B = E.node(x), O = 0, A;
      if (O += k.width / 2, Object.hasOwn(k, "labelpos"))
        switch (k.labelpos.toLowerCase()) {
          case "l":
            A = -k.width / 2;
            break;
          case "r":
            A = k.width / 2;
            break;
        }
      if (A && (O += S ? A : -A), A = 0, O += (k.dummy ? $ : m) / 2, O += (B.dummy ? $ : m) / 2, O += B.width / 2, Object.hasOwn(B, "labelpos"))
        switch (B.labelpos.toLowerCase()) {
          case "l":
            A = B.width / 2;
            break;
          case "r":
            A = -B.width / 2;
            break;
        }
      return A && (O += S ? A : -A), A = 0, O;
    };
  }
  function b(m, $) {
    return m.node($).width;
  }
  return Ea;
}
var xa, Od;
function TI() {
  if (Od) return xa;
  Od = 1;
  let e = et(), t = II().positionX;
  xa = n;
  function n(o) {
    o = e.asNonCompoundGraph(o), r(o), Object.entries(t(o)).forEach(([i, s]) => o.node(i).x = s);
  }
  function r(o) {
    let i = e.buildLayerMatrix(o), s = o.graph().ranksep, a = 0;
    i.forEach((l) => {
      const c = l.reduce((u, d) => {
        const p = o.node(d).height;
        return u > p ? u : p;
      }, 0);
      l.forEach((u) => o.node(u).y = a + c / 2), a += c + s;
    });
  }
  return xa;
}
var Ca, Ad;
function MI() {
  if (Ad) return Ca;
  Ad = 1;
  let e = fI(), t = pI(), n = vI(), r = et().normalizeRanks, o = gI(), i = et().removeEmptyRanks, s = mI(), a = yI(), l = wI(), c = NI(), u = TI(), d = et(), p = Tt().Graph;
  Ca = h;
  function h(Z, ee) {
    let te = ee && ee.debugTiming ? d.time : d.notime;
    te("layout", () => {
      let Y = te("  buildLayoutGraph", () => O(Z));
      te("  runLayout", () => y(Y, te, ee)), te("  updateInputGraph", () => b(Z, Y));
    });
  }
  function y(Z, ee, te) {
    ee("    makeSpaceForEdgeLabels", () => A(Z)), ee("    removeSelfEdges", () => V(Z)), ee("    acyclic", () => e.run(Z)), ee("    nestingGraph.run", () => s.run(Z)), ee("    rank", () => n(d.asNonCompoundGraph(Z))), ee("    injectEdgeLabelProxies", () => R(Z)), ee("    removeEmptyRanks", () => i(Z)), ee("    nestingGraph.cleanup", () => s.cleanup(Z)), ee("    normalizeRanks", () => r(Z)), ee("    assignRankMinMax", () => D(Z)), ee("    removeEdgeLabelProxies", () => T(Z)), ee("    normalize.run", () => t.run(Z)), ee("    parentDummyChains", () => o(Z)), ee("    addBorderSegments", () => a(Z)), ee("    order", () => c(Z, te)), ee("    insertSelfEdges", () => q(Z)), ee("    adjustCoordinateSystem", () => l.adjust(Z)), ee("    position", () => u(Z)), ee("    positionSelfEdges", () => J(Z)), ee("    removeBorderNodes", () => L(Z)), ee("    normalize.undo", () => t.undo(Z)), ee("    fixupEdgeLabelCoords", () => I(Z)), ee("    undoCoordinateSystem", () => l.undo(Z)), ee("    translateGraph", () => H(Z)), ee("    assignNodeIntersects", () => _(Z)), ee("    reversePoints", () => C(Z)), ee("    acyclic.undo", () => e.undo(Z));
  }
  function b(Z, ee) {
    Z.nodes().forEach((te) => {
      let Y = Z.node(te), G = ee.node(te);
      Y && (Y.x = G.x, Y.y = G.y, Y.rank = G.rank, ee.children(te).length && (Y.width = G.width, Y.height = G.height));
    }), Z.edges().forEach((te) => {
      let Y = Z.edge(te), G = ee.edge(te);
      Y.points = G.points, Object.hasOwn(G, "x") && (Y.x = G.x, Y.y = G.y);
    }), Z.graph().width = ee.graph().width, Z.graph().height = ee.graph().height;
  }
  let m = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"], $ = { ranksep: 50, edgesep: 20, nodesep: 50, rankdir: "tb" }, S = ["acyclicer", "ranker", "rankdir", "align"], E = ["width", "height", "rank"], g = { width: 0, height: 0 }, x = ["minlen", "weight", "width", "height", "labeloffset"], k = {
    minlen: 1,
    weight: 1,
    width: 0,
    height: 0,
    labeloffset: 10,
    labelpos: "r"
  }, B = ["labelpos"];
  function O(Z) {
    let ee = new p({ multigraph: !0, compound: !0 }), te = fe(Z.graph());
    return ee.setGraph(Object.assign(
      {},
      $,
      ie(te, m),
      d.pick(te, S)
    )), Z.nodes().forEach((Y) => {
      let G = fe(Z.node(Y));
      const U = ie(G, E);
      Object.keys(g).forEach((le) => {
        U[le] === void 0 && (U[le] = g[le]);
      }), ee.setNode(Y, U), ee.setParent(Y, Z.parent(Y));
    }), Z.edges().forEach((Y) => {
      let G = fe(Z.edge(Y));
      ee.setEdge(Y, Object.assign(
        {},
        k,
        ie(G, x),
        d.pick(G, B)
      ));
    }), ee;
  }
  function A(Z) {
    let ee = Z.graph();
    ee.ranksep /= 2, Z.edges().forEach((te) => {
      let Y = Z.edge(te);
      Y.minlen *= 2, Y.labelpos.toLowerCase() !== "c" && (ee.rankdir === "TB" || ee.rankdir === "BT" ? Y.width += Y.labeloffset : Y.height += Y.labeloffset);
    });
  }
  function R(Z) {
    Z.edges().forEach((ee) => {
      let te = Z.edge(ee);
      if (te.width && te.height) {
        let Y = Z.node(ee.v), U = { rank: (Z.node(ee.w).rank - Y.rank) / 2 + Y.rank, e: ee };
        d.addDummyNode(Z, "edge-proxy", U, "_ep");
      }
    });
  }
  function D(Z) {
    let ee = 0;
    Z.nodes().forEach((te) => {
      let Y = Z.node(te);
      Y.borderTop && (Y.minRank = Z.node(Y.borderTop).rank, Y.maxRank = Z.node(Y.borderBottom).rank, ee = Math.max(ee, Y.maxRank));
    }), Z.graph().maxRank = ee;
  }
  function T(Z) {
    Z.nodes().forEach((ee) => {
      let te = Z.node(ee);
      te.dummy === "edge-proxy" && (Z.edge(te.e).labelRank = te.rank, Z.removeNode(ee));
    });
  }
  function H(Z) {
    let ee = Number.POSITIVE_INFINITY, te = 0, Y = Number.POSITIVE_INFINITY, G = 0, U = Z.graph(), le = U.marginx || 0, _e = U.marginy || 0;
    function Oe(we) {
      let ae = we.x, M = we.y, P = we.width, F = we.height;
      ee = Math.min(ee, ae - P / 2), te = Math.max(te, ae + P / 2), Y = Math.min(Y, M - F / 2), G = Math.max(G, M + F / 2);
    }
    Z.nodes().forEach((we) => Oe(Z.node(we))), Z.edges().forEach((we) => {
      let ae = Z.edge(we);
      Object.hasOwn(ae, "x") && Oe(ae);
    }), ee -= le, Y -= _e, Z.nodes().forEach((we) => {
      let ae = Z.node(we);
      ae.x -= ee, ae.y -= Y;
    }), Z.edges().forEach((we) => {
      let ae = Z.edge(we);
      ae.points.forEach((M) => {
        M.x -= ee, M.y -= Y;
      }), Object.hasOwn(ae, "x") && (ae.x -= ee), Object.hasOwn(ae, "y") && (ae.y -= Y);
    }), U.width = te - ee + le, U.height = G - Y + _e;
  }
  function _(Z) {
    Z.edges().forEach((ee) => {
      let te = Z.edge(ee), Y = Z.node(ee.v), G = Z.node(ee.w), U, le;
      te.points ? (U = te.points[0], le = te.points[te.points.length - 1]) : (te.points = [], U = G, le = Y), te.points.unshift(d.intersectRect(Y, U)), te.points.push(d.intersectRect(G, le));
    });
  }
  function I(Z) {
    Z.edges().forEach((ee) => {
      let te = Z.edge(ee);
      if (Object.hasOwn(te, "x"))
        switch ((te.labelpos === "l" || te.labelpos === "r") && (te.width -= te.labeloffset), te.labelpos) {
          case "l":
            te.x -= te.width / 2 + te.labeloffset;
            break;
          case "r":
            te.x += te.width / 2 + te.labeloffset;
            break;
        }
    });
  }
  function C(Z) {
    Z.edges().forEach((ee) => {
      let te = Z.edge(ee);
      te.reversed && te.points.reverse();
    });
  }
  function L(Z) {
    Z.nodes().forEach((ee) => {
      if (Z.children(ee).length) {
        let te = Z.node(ee), Y = Z.node(te.borderTop), G = Z.node(te.borderBottom), U = Z.node(te.borderLeft[te.borderLeft.length - 1]), le = Z.node(te.borderRight[te.borderRight.length - 1]);
        te.width = Math.abs(le.x - U.x), te.height = Math.abs(G.y - Y.y), te.x = U.x + te.width / 2, te.y = Y.y + te.height / 2;
      }
    }), Z.nodes().forEach((ee) => {
      Z.node(ee).dummy === "border" && Z.removeNode(ee);
    });
  }
  function V(Z) {
    Z.edges().forEach((ee) => {
      if (ee.v === ee.w) {
        var te = Z.node(ee.v);
        te.selfEdges || (te.selfEdges = []), te.selfEdges.push({ e: ee, label: Z.edge(ee) }), Z.removeEdge(ee);
      }
    });
  }
  function q(Z) {
    var ee = d.buildLayerMatrix(Z);
    ee.forEach((te) => {
      var Y = 0;
      te.forEach((G, U) => {
        var le = Z.node(G);
        le.order = U + Y, (le.selfEdges || []).forEach((_e) => {
          d.addDummyNode(Z, "selfedge", {
            width: _e.label.width,
            height: _e.label.height,
            rank: le.rank,
            order: U + ++Y,
            e: _e.e,
            label: _e.label
          }, "_se");
        }), delete le.selfEdges;
      });
    });
  }
  function J(Z) {
    Z.nodes().forEach((ee) => {
      var te = Z.node(ee);
      if (te.dummy === "selfedge") {
        var Y = Z.node(te.e.v), G = Y.x + Y.width / 2, U = Y.y, le = te.x - G, _e = Y.height / 2;
        Z.setEdge(te.e, te.label), Z.removeNode(ee), te.label.points = [
          { x: G + 2 * le / 3, y: U - _e },
          { x: G + 5 * le / 6, y: U - _e },
          { x: G + le, y: U },
          { x: G + 5 * le / 6, y: U + _e },
          { x: G + 2 * le / 3, y: U + _e }
        ], te.label.x = te.x, te.label.y = te.y;
      }
    });
  }
  function ie(Z, ee) {
    return d.mapValues(d.pick(Z, ee), Number);
  }
  function fe(Z) {
    var ee = {};
    return Z && Object.entries(Z).forEach(([te, Y]) => {
      typeof te == "string" && (te = te.toLowerCase()), ee[te] = Y;
    }), ee;
  }
  return Ca;
}
var Sa, Rd;
function OI() {
  if (Rd) return Sa;
  Rd = 1;
  let e = et(), t = Tt().Graph;
  Sa = {
    debugOrdering: n
  };
  function n(r) {
    let o = e.buildLayerMatrix(r), i = new t({ compound: !0, multigraph: !0 }).setGraph({});
    return r.nodes().forEach((s) => {
      i.setNode(s, { label: s }), i.setParent(s, "layer" + r.node(s).rank);
    }), r.edges().forEach((s) => i.setEdge(s.v, s.w, {}, s.name)), o.forEach((s, a) => {
      let l = "layer" + a;
      i.setNode(l, { rank: "same" }), s.reduce((c, u) => (i.setEdge(c, u, { style: "invis" }), u));
    }), i;
  }
  return Sa;
}
var Na, Dd;
function AI() {
  return Dd || (Dd = 1, Na = "1.1.8"), Na;
}
var Ia, Pd;
function RI() {
  return Pd || (Pd = 1, Ia = {
    graphlib: Tt(),
    layout: MI(),
    debug: OI(),
    util: {
      time: et().time,
      notime: et().notime
    },
    version: AI()
  }), Ia;
}
var DI = RI();
const Ld = /* @__PURE__ */ ZN(DI), zr = 26, Bd = 26, PI = 120;
function Zh(e) {
  const t = [{ id: "result", label: "Finished" }];
  return (e.child_interface?.error_schema != null || e.error_schema != null) && t.push({ id: "failed", label: "Failed" }), t;
}
function ts(e) {
  if (!Mf(e.kind)) return !1;
  const n = (e.config || {}).flow_ref;
  if (!n || typeof n != "object" || Array.isArray(n)) return !1;
  const r = n;
  return r.kind === "flow" && typeof r.id == "string" && r.id.length > 0 && typeof r.version == "number" && Number.isInteger(r.version) && r.version > 0;
}
function Vt(e) {
  return ts(e) ? Zh(e).filter((t) => t.id !== zt.id) : Fi(e.kind, e.ref).filter((t) => t.id !== zt.id);
}
function LI(e) {
  return (ts(e) ? void 0 : zo(e.kind, e.ref).continuation) || Vt(e)[0]?.id || void 0;
}
function au(e) {
  return ts(e) ? Zh(e).some((t) => t.id === zt.id) : Fi(e.kind, e.ref).some((t) => t.id === zt.id);
}
function Ut(e) {
  const t = Vt(e);
  return ih(t, au(e));
}
function Jh(e) {
  return !!e && Number.isFinite(e.x) && Number.isFinite(e.y);
}
function sl(e, t, n, r) {
  const o = e.positions[t];
  return Jh(o) ? o : r[t] ? r[t] : { x: 60 + n % 4 * 280, y: 60 + Math.floor(n / 4) * 170 };
}
function bn(e, t = "TB") {
  const r = Object.keys(e.nodes).some((i) => !Jh(e.positions[i])) ? ev(e, t) : {}, o = {};
  return Object.values(e.nodes).forEach((i, s) => {
    o[i.id] = sl(e, i.id, s, r);
  }), o;
}
function BI(e) {
  const t = {};
  for (const n of Object.values(e.edges)) (t[n.source_id] ||= []).push(n);
  return t;
}
function VI(e, t, n) {
  let r = 1 / 0, o = 1 / 0, i = -1 / 0, s = -1 / 0;
  for (const a of t) {
    const l = n[a];
    if (!l) continue;
    r = Math.min(r, l.x), o = Math.min(o, l.y);
    const c = Ut(e.nodes[a]);
    i = Math.max(i, l.x + c.width), s = Math.max(s, l.y + c.height);
  }
  return Number.isFinite(r) || (r = 0, o = 0, i = Zo, s = cr), {
    x: r - zr,
    y: o - zr - Bd,
    width: i - r + zr * 2,
    height: s - o + zr * 2 + Bd
  };
}
function ns(e, t, n) {
  const r = n || BI(e), o = {}, i = [], s = Object.values(e.nodes).filter((a) => Vo(a.kind) || a.kind === "cycle").map((a) => a.id).sort();
  for (const a of s) {
    const l = [], c = /* @__PURE__ */ new Set(), u = (r[a] || []).filter((d) => d.source_port === "body").map((d) => d.target_id);
    for (; u.length; ) {
      const d = u.pop();
      if (!(d === a || c.has(d) || !e.nodes[d]) && (c.add(d), !o[d])) {
        o[d] = a, l.push(d);
        for (const p of r[d] || []) u.push(p.target_id);
      }
    }
    l.length && i.push({ id: a, kind: e.nodes[a].kind, members: l, box: VI(e, l, t) });
  }
  return { containers: i, parentOf: o };
}
function zI(e, t, n, r, o, i = PI) {
  let s = 1 / 0, a = 1 / 0, l = -1 / 0, c = -1 / 0;
  const u = r[t], d = (h, y, b) => {
    const m = Ut(e.nodes[h]);
    s = Math.min(s, y), a = Math.min(a, b), l = Math.max(l, y + m.width), c = Math.max(c, b + m.height);
  };
  u && d(t, u.x, u.y);
  for (const h of n) {
    if (h === o) continue;
    const y = r[h];
    y && d(h, y.x, y.y);
  }
  Number.isFinite(s) || (s = 0, a = 0, l = Zo, c = cr);
  const p = o && e.nodes[o] ? Ut(e.nodes[o]) : null;
  return {
    x: s - i,
    y: a - i,
    width: Math.max(l - s + i * 2, p?.width || 0),
    height: Math.max(c - a + i * 2, p?.height || 0)
  };
}
function FI(e, t, n, r = { width: Zo, height: cr }) {
  const o = Math.max(n.x, n.x + n.width - r.width), i = Math.max(n.y, n.y + n.height - r.height);
  return {
    x: Math.min(Math.max(e, n.x), o),
    y: Math.min(Math.max(t, n.y), i)
  };
}
function Qh(e, t, n, r) {
  const { containers: o } = ns(e, n, r);
  let i = null;
  for (const s of o) {
    const a = s.box;
    t.x < a.x || t.x > a.x + a.width || t.y < a.y || t.y > a.y + a.height || (!i || a.width * a.height < i.box.width * i.box.height) && (i = s);
  }
  return i?.id ?? null;
}
function HI(e, t) {
  const n = new Map(t.map((i) => [i, /* @__PURE__ */ new Set()]));
  for (const i of Object.values(e.edges))
    !n.has(i.source_id) || !n.has(i.target_id) || (n.get(i.source_id)?.add(i.target_id), n.get(i.target_id)?.add(i.source_id));
  const r = /* @__PURE__ */ new Set(), o = [];
  for (const i of t) {
    if (r.has(i)) continue;
    const s = [], a = [i];
    for (r.add(i); a.length; ) {
      const l = a.pop();
      s.push(l);
      for (const c of n.get(l) || []) r.has(c) || (r.add(c), a.push(c));
    }
    o.push(s);
  }
  return o;
}
function ev(e, t, n) {
  const r = Object.keys(e.nodes);
  if (!r.length) return {};
  const o = {}, i = HI(e, r).map((h) => {
    const y = new Set(h), b = new Ld.graphlib.Graph();
    b.setGraph({ rankdir: t, nodesep: 48, ranksep: 84, marginx: 0, marginy: 0 }), b.setDefaultEdgeLabel(() => ({}));
    for (const k of h) b.setNode(k, Ut(e.nodes[k]));
    const m = /* @__PURE__ */ new Set();
    for (const k of Object.values(e.edges)) {
      if (!y.has(k.source_id) || !y.has(k.target_id)) continue;
      const B = `${k.source_id}->${k.target_id}`;
      m.has(B) || (m.add(B), b.setEdge(k.source_id, k.target_id));
    }
    Ld.layout(b);
    let $ = 1 / 0, S = 1 / 0, E = -1 / 0, g = -1 / 0;
    const x = {};
    for (const k of h) {
      const B = b.node(k);
      if (!B) continue;
      const O = B.x - B.width / 2, A = B.y - B.height / 2;
      x[k] = { x: O, y: A }, $ = Math.min($, O), S = Math.min(S, A), E = Math.max(E, O + B.width), g = Math.max(g, A + B.height);
    }
    for (const k of Object.values(x))
      k.x -= $, k.y -= S;
    return { ids: h, local: x, width: E - $, height: g - S };
  }), s = Math.max(0.01, n?.minZoom || 1), a = Math.max(Ci, (n?.width || 1200) / s - 80), l = Math.max(cr, (n?.height || 800) / s - 80), c = a <= Ci + 8 ? 6 : Math.max(12, Math.min(48, Math.floor(Math.min(a, l) * 0.04)));
  let u = 40, d = 40, p = 0;
  for (const h of i)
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
const UI = 248, qI = 128, WI = 420, jI = 280;
function GI(e) {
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
function YI(e, t) {
  if (!t) return;
  const n = t.edge[e.id];
  if (n !== "done" && n !== "active") return;
  const r = (e.source_port || "").toLowerCase();
  if (r === "true") return "True";
  if (r === "false") return "False";
  if (r === "approve" || r === "approved") return "Approved";
  if (r === "reject" || r === "rejected") return "Rejected";
  if (r === "failed") return "Failed";
}
function tv(e, t, n = "TB", r, o = !1, i = {}) {
  const s = [], a = Object.values(e.nodes), l = bn(e, n), c = {};
  for (const k of Object.values(e.edges)) (c[k.source_id] ||= []).push(k);
  const u = Object.values(e.notes);
  u.forEach((k, B) => {
    if (k.kind !== "frame") return;
    const O = sl(e, k.id, B, {}), A = O.width || k.width || WI, R = O.height || k.height || jI;
    s.push({
      id: k.id,
      type: "wfFrame",
      ariaLabel: `Frame: ${k.text || "Untitled frame"}`,
      focusable: !0,
      position: { x: O.x, y: O.y },
      data: { text: k.text, kind: "frame", width: A, height: R, color: k.color },
      zIndex: 0,
      style: { width: `${A}px`, height: `${R}px` }
    });
  });
  const { containers: d } = ns(e, l, c);
  for (const k of d) {
    const B = e.nodes[k.id];
    s.push({
      id: `__box_${k.id}`,
      type: "wfContainer",
      position: { x: k.box.x, y: k.box.y },
      class: "wf-container-node",
      data: {
        kind: k.kind,
        label: Ze(B.title, B.ref),
        icon: zo(k.kind).icon
      },
      zIndex: 0,
      selectable: !1,
      draggable: !1,
      focusable: !1,
      style: {
        width: `${k.box.width}px`,
        height: `${k.box.height}px`,
        pointerEvents: "none"
      }
    });
  }
  u.forEach((k, B) => {
    if (k.kind === "frame") return;
    const O = sl(e, k.id, B, {}), A = O.width || k.width || UI, R = O.height || k.height || qI;
    s.push({
      id: k.id,
      type: "wfNote",
      ariaLabel: `Note: ${k.text || "Empty note"}`,
      focusable: !0,
      position: { x: O.x, y: O.y },
      data: { text: k.text, kind: "note", width: A, height: R, color: k.color },
      zIndex: 0,
      style: { width: `${A}px`, height: `${R}px` }
    });
  });
  let p = 0;
  for (const k of a) {
    if (k.kind === "error") continue;
    const B = l[k.id];
    if (!B) continue;
    const O = Ut(k);
    p = Math.max(p, B.x + O.width);
  }
  const h = {};
  a.forEach((k) => {
    const B = zo(k.kind, k.ref), O = l[k.id], A = El(k.kind) ? k.kind : void 0, R = !!A || k.pinned === !0 || !!k.boundary, D = ts(k), T = Vt(k), H = au(k), _ = c[k.id] || [], I = _.map((fe) => fe.source_port || ""), C = H && _.some((fe) => Rt(fe.source_port)), L = Ze(k.title, k.ref), V = t?.node[k.id] || "idle", q = t?.durationMs?.[k.id], J = q != null ? Il(q) : void 0, ie = JC(k, D);
    h[k.id] = XI(T, A, H, n), s.push({
      id: k.id,
      type: "wfNode",
      ariaLabel: `${B.label} step: ${L}${V === "idle" ? "" : `, status ${V}`}`,
      focusable: !0,
      position: { x: O.x, y: O.y },
      zIndex: 1,
      data: {
        id: k.id,
        kind: k.kind,
        kindLabel: B.label,
        title: L,
        ref: k.ref_label || k.ref || "",
        icon: k.icon || B.icon,
        hueVar: B.hueVar,
        runStatus: V,
        runDurationLabel: J,
        outPorts: T,
        failedPort: H,
        failedWired: C,
        wiredPorts: I,
        pinned: R,
        pinnedOutput: i.pinnedOutputIds?.has(k.id) === !0,
        boundaryRole: A,
        direction: n,
        awaitingLabel: "Waiting for review",
        awaitingIcon: "tabler:hourglass",
        sub: D ? ie : void 0,
        summary: ie,
        issue: r?.get(k.id)
      }
    });
  });
  const y = new Set(a.map((k) => k.id)), b = Object.values(e.edges).filter(
    (k) => y.has(k.source_id) && y.has(k.target_id)
  ), m = /* @__PURE__ */ new Map();
  for (const k of b) {
    const B = m.get(k.target_id) || [];
    B.push(k), m.set(k.target_id, B);
  }
  let $ = 0;
  const S = /* @__PURE__ */ new Map();
  for (const k of b) {
    if (n !== "TB") continue;
    const B = l[k.source_id], O = l[k.target_id], A = e.nodes[k.target_id];
    if (!B || !O || !A || A.kind === "error") continue;
    if ((Ni(k.source_port, A.kind) === "false" || O.y - B.y > 230) && Math.abs(B.x - O.x) < 160) {
      const D = $++;
      S.set(k.id, {
        laneX: p + 26 + D * 24,
        landOffset: 18 + D * 8
      });
    }
  }
  const E = /* @__PURE__ */ new Map();
  for (const [k, B] of m) {
    const O = e.nodes[k];
    if (n !== "TB" || !O || O.kind !== "finish" || B.length < 2) continue;
    const A = [...B].sort((T, H) => {
      const _ = S.has(T.id) ? 1 : 0, I = S.has(H.id) ? 1 : 0;
      return _ !== I ? _ - I : (l[T.source_id]?.y || 0) - (l[H.source_id]?.y || 0);
    }), R = Math.min(34, Math.floor(140 / Math.max(1, A.length - 1))), D = -Math.round((A.length - 1) * R / 2);
    A.forEach((T, H) => {
      E.set(T.id, D + H * R);
    });
  }
  const g = p + 28 + $ * 24, x = [];
  for (const k of b) {
    const B = e.nodes[k.source_id], O = e.nodes[k.target_id], A = xl(e, k), R = Hi(O), D = Cl(O, R), T = !k.transform && XN(A, R) === "needs-mapping", H = KN(k, R, A), _ = Ze(B.title, B.ref), I = Ze(O.title, O.ref), C = Rt(k.source_port) ? "Failed" : Vt(B).find((le) => le.id === (k.source_port || ""))?.label, L = `Connection from ${_}${C ? `, ${C} output` : ""} to ${I}`, V = Ni(k.source_port, O.kind), q = S.get(k.id), J = `${k.source_id}:${k.source_port || ""}`, ie = i.focusPortKey || null, fe = i.focusNodeId || (ie ? ie.split(":")[0] : null), Z = !!ie && ie === J, ee = !!fe && (k.source_id === fe || k.target_id === fe), te = t?.edge[k.id], G = !!t && te !== "done" && te !== "active" || !!ie && !Z || !ie && !!fe && !ee, U = Z || !ie && ee;
    x.push(KI(
      k,
      t,
      !o && T,
      o ? [] : H.unmappedRequired,
      n,
      {
        sources: h[k.source_id]?.sources,
        targets: h[k.target_id]?.targets
      },
      !o && D,
      L,
      {
        tone: V,
        targetKind: O.kind,
        busX: V === "err" ? g : void 0,
        bypassLaneX: q?.laneX,
        bypassLandOffset: q?.landOffset,
        targetOffset: E.get(k.id),
        runPill: YI(k, t),
        dimmed: G,
        highlighted: U
      }
    ));
  }
  return { flowNodes: s, flowEdges: x };
}
function XI(e, t, n = !1, r = "TB") {
  const o = t === "start" ? [] : r === "LR" || t === "error" ? ["in-left"] : ["in-top"], i = e.length > 1 || (e[0]?.id ?? "") !== "", s = t !== "finish" && t !== "error", a = s ? i ? e.map((l) => l.id) : [r === "LR" ? "out-right" : "out-bottom"] : [];
  return s && n && a.push(zt.id), { sources: a, targets: o };
}
function Vd(e, t, n) {
  const r = e || n;
  return !t || t.includes(r) ? r : t.includes(n) ? n : t[0] ?? n;
}
function KI(e, t, n = !1, r = [], o = "TB", i, s = !1, a, l = {}) {
  const c = t?.edge[e.id] === "active", u = t?.edge[e.id] === "done", d = l.tone || Ni(e.source_port, l.targetKind), p = ["wf-edge", `wf-edge--tone-${d}`];
  c ? p.push("wf-edge--active") : u ? p.push("wf-edge--done") : n && p.push("wf-edge--needs-map"), r.length && p.push("wf-edge--unmapped-required"), s && p.push("wf-edge--contract-unavailable"), l.dimmed && p.push("wf-edge--dim"), l.highlighted && p.push("wf-edge--highlight");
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
      unmappedRequired: r,
      contractUnavailable: s,
      transform: e.transform || "",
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
      type: _i.ArrowClosed,
      width: 14,
      height: 12,
      color: GI(d)
    },
    labelBgPadding: [5, 3],
    labelBgBorderRadius: 4
  };
  return y.sourceHandle = Vd(
    e.source_port,
    i?.sources,
    o === "LR" ? "out-right" : "out-bottom"
  ), y.targetHandle = Vd(
    e.target_port,
    i?.targets,
    h
  ), y;
}
function Oi(e) {
  return e.toLowerCase().replace(/[^a-z0-9]+/g, "");
}
function ZI(e) {
  const t = e.match === "exact" ? "the names match" : `“${e.sourceName}” is the same field name`, n = e.typed ? "the types are compatible" : "the upstream type isn’t declared, so type wasn’t checked";
  return `${e.title} ← ${e.expr} · ${t} and ${n}.`;
}
function JI(e, t) {
  return Mh(e, t).map((r) => ({ name: r.name, expr: r.expr, type: r.type || "any" }));
}
function zd(e, t) {
  const n = Oi(e.key), r = e.type || "any";
  return t.filter((o) => Oi(o.name) === n && nu(o.type, r));
}
function QI(e, t) {
  const n = Oi(e.key);
  return t.some((o) => Oi(o.name) === n) ? "type" : "none";
}
function eT(e, t) {
  const n = t.name === e.key ? "exact" : "canonical", r = t.type !== "any" && !!e.type && e.type !== "any";
  return {
    key: e.key,
    title: e.title || e.key,
    expr: t.expr,
    sourceName: t.name,
    sourceType: t.type,
    targetType: e.type || "any",
    required: e.required,
    match: n,
    typed: r,
    why: ZI({ title: e.title || e.key, expr: t.expr, sourceName: t.name, match: n, typed: r })
  };
}
function tT(e, t, n = "output") {
  const r = dr(t);
  if (!r.length || !po(t))
    return { status: "skip", fields: [], transform: "", unresolved: [] };
  const o = JI(e, n), i = [], s = [];
  for (const l of r) {
    const c = zd(l, o);
    if (c.length === 1) {
      s.push(eT(l, c[0]));
      continue;
    }
    if (l.required) {
      const u = c.length > 1 ? "multiple" : QI(l, o);
      i.push({
        key: l.key,
        title: l.title || l.key,
        reason: u,
        candidates: (c.length > 1 ? c : zd(l, o)).map((d) => d.expr)
      });
    }
  }
  if (i.length)
    return { status: "ambiguous", fields: [], transform: "", unresolved: i };
  if (!s.length)
    return { status: "skip", fields: [], transform: "", unresolved: [] };
  const a = s.map((l) => ({ key: l.key, mode: "expr", value: l.expr }));
  return { status: "auto", fields: s, transform: rl(a), unresolved: [] };
}
function nT(e, t) {
  const n = e.nodes[t];
  return n ? Fi(n.kind, n.ref).some((o) => o.id === "failed") : !1;
}
function oT(e, t, n, r = Nt) {
  const o = e.edges[t.id];
  if (!o) return null;
  if (n.kind === "mapping")
    return {
      commands: [pi(o.id, { transform: n.transform })],
      select: { kind: "edge", id: o.id },
      refit: !1
    };
  if (n.kind === "failure_route") {
    const i = e.nodes[o.source_id];
    return !n.available || !i || !nT(e, i.id) ? null : {
      commands: [
        // A success-path transform is not valid for the stable {code,message} failure
        // envelope. Clear it and let the normal mapper loudness guide any recovery input.
        pi(o.id, { source_port: "failed", transform: "" })
      ],
      select: { kind: "edge", id: o.id },
      refit: !1
    };
  }
  if (n.kind === "condition") {
    const i = r(), s = r(), a = r(), l = [
      hi(o.id),
      di({
        id: i,
        kind: "branch",
        title: "Condition",
        config: { predicate: n.predicate }
      }),
      fi({
        id: s,
        source_id: o.source_id,
        target_id: i,
        source_port: o.source_port
      }),
      fi({
        id: a,
        source_id: i,
        target_id: o.target_id,
        source_port: "true",
        target_port: o.target_port,
        transform: o.transform
      })
    ], c = e.positions[o.source_id], u = e.positions[o.target_id];
    return c && u && l.push(Bt(
      i,
      (c.x + u.x) / 2,
      (c.y + u.y) / 2
    )), {
      commands: l,
      select: { kind: "node", id: i },
      refit: !0
    };
  }
  return { commands: [], select: null, refit: !1 };
}
function rT(e, t, n) {
  const r = t.source, o = t.target;
  if (!r || !o) return null;
  const i = bn(e, n), { parentOf: s } = ns(e, i), a = t.sourceHandle === "body" ? r : s[r];
  if (!a || s[o] === a || Qh(e, i[o], i) === a) return null;
  const l = i[r];
  return l ? { x: l.x, y: l.y + 120 } : null;
}
function al(e, t, n) {
  const r = e.nodes[t.source], o = e.nodes[t.target], i = Uc(t.sourceHandle) && r?.kind === "start" ? "out" : Yn(t.sourceHandle), s = Uc(t.targetHandle) && (o?.kind === "finish" || o?.kind === "error") ? "in" : Yn(t.targetHandle), a = {
    source: t.source,
    target: t.target,
    sourceHandle: i,
    targetHandle: s
  };
  if (!qh(a, Object.values(e.edges))) return null;
  const l = Nt(), c = [fi({
    id: l,
    source_id: t.source,
    target_id: t.target,
    source_port: i,
    target_port: s
  })], u = rT(e, t, n);
  u && c.push(Bt(t.target, u.x, u.y));
  const d = e.nodes[t.source], p = e.nodes[t.target], h = xl(e, { source_id: t.source, source_port: t.sourceHandle || void 0 });
  let y = Hi(p);
  const b = Cy(h, p);
  b && p && (c.push(Yf(p.id, { config: { ...p.config || {}, output_schema: b } })), y = b);
  const m = tT(h, y, "output"), $ = d ? Fi(d.kind, d.ref) : [], S = !!d && $.some((g) => g.id === "failed");
  let E = b ? "adopt-finish" : Cl(p, y) ? "contract-unavailable" : "plain";
  return !b && E !== "contract-unavailable" && m.status === "auto" ? (c.push(pi(l, { transform: m.transform })), E = "auto") : !b && E !== "contract-unavailable" && m.status === "ambiguous" && (E = "ambiguous"), { edgeId: l, cmds: c, action: E, result: m, sourceId: t.source, targetId: t.target, sourceSchema: h, targetSchema: y, sourceFailureAvailable: S };
}
function iT(e, t, n, r, o) {
  const i = e.edges[t];
  if (!i) return null;
  const s = { ...e }, a = [...r, hi(t)];
  Ii(s, a);
  const l = s.nodes[n];
  if (!l || El(l.kind)) return null;
  const c = al(s, {
    source: i.source_id,
    sourceHandle: i.source_port ?? null,
    target: n,
    targetHandle: null
  }, o);
  if (!c) return null;
  Ii(s, c.cmds);
  const u = al(s, {
    source: n,
    sourceHandle: LI(l) ?? null,
    target: i.target_id,
    targetHandle: i.target_port ?? null
  }, o);
  return u ? [...a, ...c.cmds, ...u.cmds] : null;
}
function sT(e) {
  const { engine: t, apply: n, select: r, layoutDir: o, viewingRun: i } = e, s = X(null), a = X(""), l = X(null), c = X(null), u = bl(/* @__PURE__ */ new Map()), d = X(0);
  function p() {
    d.value++;
  }
  function h() {
    return { stroke: s.value === "error" ? "var(--wf-danger)" : s.value === "warn" ? "var(--wf-amber)" : s.value === "ok" ? "var(--p-success-500)" : "var(--wf-line-strong)", strokeWidth: 2, strokeDasharray: "4 3" };
  }
  function y(T) {
    if (!qh(T, Object.values(t.doc.edges)))
      return s.value = "error", a.value = T.source && T.source === T.target ? "A step can’t connect to itself." : "These steps are already connected.", "error";
    const H = t.doc.nodes[T.target || ""], _ = xl(t.doc, { source_id: T.source || "", source_port: T.sourceHandle || void 0 }), I = Hi(H);
    if (Cl(H, I))
      return s.value = "warn", a.value = "Input fields are still loading — connect to keep the route visible.", "warn";
    const C = iu(_, I);
    return C.status === "error" ? (s.value = "warn", a.value = "Needs a mapping — connect, then describe what flows here.", "warn") : (s.value = C.status, a.value = "", C.status);
  }
  function b(T) {
    return "id" in T ? !0 : i.value ? !1 : y(T) !== "error";
  }
  function m() {
    s.value = null, a.value = "", l.value = null;
  }
  function $(T) {
    if (m(), i.value) return;
    const H = al(t.doc, T, o.value);
    H && (u.clear(), c.value = null, n(H.cmds), H.action === "auto" ? (u.set(H.edgeId, { id: H.edgeId, sourceId: H.sourceId, targetId: H.targetId, result: H.result }), c.value = null, p()) : H.action === "ambiguous" ? (c.value = {
      id: H.edgeId,
      sourceId: H.sourceId,
      targetId: H.targetId,
      sourceSchema: H.sourceSchema,
      targetSchema: H.targetSchema,
      sourceRoot: "output",
      sourceFailureAvailable: H.sourceFailureAvailable,
      unresolved: H.result.unresolved
    }, p()) : (H.action === "plain" || H.action === "contract-unavailable") && r("edge", H.edgeId));
  }
  function S() {
    c.value = null, p();
  }
  function E() {
    const T = !!c.value || u.size > 0;
    c.value = null, u.clear(), T && p();
  }
  function g(T) {
    const H = c.value;
    if (!H) return;
    const _ = oT(t.doc, H, T);
    _ && (_.commands.length && n(_.commands, _.refit), _.select && r(_.select.kind, _.select.id), c.value = null, p());
  }
  function x() {
    const T = c.value;
    T && (r("edge", T.id), c.value = null, p());
  }
  function k(T) {
    u.delete(T) && p();
  }
  function B(T) {
    r("edge", T), u.delete(T) && p();
  }
  function O(T) {
    for (const H of [...u.keys()])
      T.has(H) || u.delete(H);
    c.value && !T.has(c.value.id) && (c.value = null);
  }
  function A(T) {
    for (const H of T) {
      const _ = String(H.id), I = c.value?.id === _ ? "wf-edge--pending" : u.has(_) ? "wf-edge--auto" : "";
      if (!I) continue;
      const C = typeof H.class == "string" ? H.class : "";
      H.class = C ? `${C} ${I}` : I;
    }
  }
  function R() {
    m();
  }
  function D(T) {
    s.value && (l.value = { x: T.clientX, y: T.clientY });
  }
  return Ye(() => window.addEventListener("pointerup", m)), lt(() => window.removeEventListener("pointerup", m)), {
    connectStatus: s,
    connectMessage: a,
    connectXY: l,
    connectLineStyle: h,
    isValidConnection: b,
    resetConnectHint: m,
    onConnect: $,
    onConnectEnd: R,
    onCanvasMouseMove: D,
    // intent-edge
    pendingEdge: c,
    autoMapped: u,
    intentRev: d,
    dismissPending: S,
    clearIntentOverlays: E,
    acceptPending: g,
    openPendingMapper: x,
    dismissAutoMapped: k,
    openAutoMapped: B,
    pruneIntent: O,
    decorateEdges: A
  };
}
const lu = 28, nv = 8;
function aT(e, t = lu, n = nv) {
  const r = (e % n + n) % n;
  return { dx: r * t, dy: r * t };
}
const ov = 64;
function lT(e, t, n = ov) {
  return Math.abs(e.x - t.x) < n && Math.abs(e.y - t.y) < n;
}
function uT(e, t, n = lu, r = ov, o = 40) {
  let i = { x: e.x, y: e.y }, s = 0;
  for (; s < o && t.some((a) => lT(i, a, r)); )
    i = { x: i.x + n, y: i.y + n }, s++;
  return i;
}
function cT(e, t, n = 20) {
  return e.x < t.x + t.width + n && e.x + e.width + n > t.x && e.y < t.y + t.height + n && e.y + e.height + n > t.y;
}
function dT(e, t, n, r = lu, o = 20, i = 24) {
  const s = (a) => !n.some((l) => cT({ ...a, ...t }, l, o));
  if (s(e)) return { ...e };
  for (let a = 1; a <= i; a++) {
    const l = a * r, u = [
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
  return { x: e.x + i * r, y: e.y + i * r };
}
function fT(e) {
  return (e instanceof Element ? e.closest(".vue-flow__edge") : null)?.getAttribute("data-id") || null;
}
function pT(e) {
  const { engine: t, layoutDir: n, apply: r, select: o, catalog: i, getViewport: s, screenToFlowCoordinate: a } = e, l = X(null);
  function c() {
    try {
      const g = s(), x = l.value?.getBoundingClientRect(), k = x ? x.width / 2 : 400, B = x ? x.height / 2 : 260;
      return { x: Math.round((k - g.x) / g.zoom), y: Math.round((B - g.y) / g.zoom) };
    } catch {
      return { x: 200, y: 160 };
    }
  }
  const u = X(0);
  function d() {
    return Object.values(bn(t.doc, n.value));
  }
  function p(g = bn(t.doc, n.value)) {
    return Object.entries(g).flatMap(([x, k]) => {
      const B = t.doc.nodes[x];
      if (!B) return [];
      const O = Ut(B);
      return [{ x: k.x, y: k.y, width: O.width, height: O.height }];
    });
  }
  function h() {
    const g = c(), { dx: x, dy: k } = aT(u.value);
    return u.value = (u.value + 1) % nv, uT({ x: g.x + x, y: g.y + k }, d());
  }
  function y(g, x, k = {}) {
    const B = x ? (u.value = 0, x) : h(), O = Nt(), A = [
      di({
        id: O,
        kind: g.kind,
        title: g.title,
        ref: g.ref
      }),
      Bt(O, B.x, B.y)
    ], D = (k.edge ? iT(t.doc, k.edge, O, A, n.value) : null) ?? (k.bodyParent ? [...A, fi({ id: Nt(), source_id: k.bodyParent, target_id: O, source_port: "body" })] : A);
    return r(D), o("node", O), O;
  }
  function b(g) {
    const x = g ? (u.value = 0, g) : h(), k = Nt();
    r([zu({ id: k, text: "" }), Bt(k, x.x, x.y)]), o("note", k);
  }
  function m(g) {
    const x = g ? (u.value = 0, g) : h(), k = Nt();
    r([
      zu({ id: k, text: "Frame", kind: "frame", color: "slate" }),
      Bt(k, x.x, x.y, 420, 280)
    ]), o("note", k);
  }
  tn(Eh, (g, x, k, B, O) => {
    t.recordLayoutEcho(g, x, k), r([Bt(g, x, k, B, O)]);
  });
  function S(g) {
    g.preventDefault();
    const x = g.dataTransfer?.getData("application/wf-item");
    if (!x) return;
    let k = { x: 200, y: 160 };
    try {
      k = a({ x: g.clientX, y: g.clientY });
    } catch {
    }
    if (x === "note:new") {
      b(k);
      return;
    }
    if (x === "frame:new") {
      m(k);
      return;
    }
    const B = i.value.find((T) => T.paletteId === x);
    if (!B) return;
    const O = bn(t.doc, n.value), A = Qh(t.doc, k, O), R = Ut({ kind: B.kind, title: B.title }), D = A ? k : dT(k, R, p(O));
    y(B, D, { edge: fT(g.target) ?? void 0, bodyParent: A || void 0 });
  }
  function E(g) {
    g.preventDefault(), g.dataTransfer && (g.dataTransfer.dropEffect = "copy");
  }
  return { canvasEl: l, placeItem: y, placeNote: b, placeFrame: m, onDrop: S, onDragOver: E };
}
const hT = /* @__PURE__ */ new Set(["INPUT", "TEXTAREA", "SELECT"]);
function rv(e) {
  const t = e;
  if (!t) return !1;
  if (t.isContentEditable) return !0;
  const n = t.tagName;
  return typeof n == "string" && hT.has(n.toUpperCase());
}
function vT(e) {
  const t = !!(e.ctrlKey || e.metaKey);
  return t && (e.key === "k" || e.key === "K") ? "palette" : rv(e.target) ? null : t && (e.key === "z" || e.key === "Z") ? e.shiftKey ? "redo" : "undo" : t && (e.key === "y" || e.key === "Y") ? "redo" : e.shiftKey && !t && (e.key === "1" || e.key === "!") ? "fit" : e.shiftKey && !t && (e.key === "2" || e.key === "@") ? "zoom-selection" : e.key === "Delete" || e.key === "Backspace" ? "delete" : e.key === "Escape" ? "escape" : null;
}
function gT(e) {
  const { deleteSelection: t, runHistory: n, paletteOpen: r, hasSelection: o, clearSelection: i, fit: s, zoomSelection: a } = e, l = X(null);
  function c(h) {
    h.preventDefault(), h.stopPropagation();
  }
  function u(h) {
    return h.composedPath().some((y) => {
      const b = y;
      return typeof b.getAttribute == "function" && b.getAttribute("role") === "dialog";
    });
  }
  function d() {
    qe(() => {
      l.value?.querySelector(".wf-palette-search input")?.focus();
    });
  }
  function p(h) {
    if (u(h)) return;
    if (rv(h.target)) {
      h.key === "Escape" && (h.target.blur?.(), c(h));
      return;
    }
    const y = vT({ key: h.key, ctrlKey: h.ctrlKey, metaKey: h.metaKey, shiftKey: h.shiftKey, target: h.target });
    y === "delete" ? (c(h), t()) : y === "undo" ? (c(h), n("undo")) : y === "redo" ? (c(h), n("redo")) : y === "palette" ? (c(h), r.value = !0, d()) : y === "fit" ? s && (c(h), s()) : y === "zoom-selection" ? a && o.value && (c(h), a()) : y === "escape" && o.value && (c(h), i());
  }
  return { rootEl: l, onKeyDown: p, focusPaletteSearch: d };
}
function mT(e) {
  const { engine: t, workflowId: n, rev: r, runState: o, viewingRun: i, viewingNodeHeaders: s, rebuild: a, clearSelection: l, error: c, panelOpen: u, historyOpen: d } = e, p = X(null);
  let h = !1;
  function y() {
    p.value = null, i.value = null, s.value = [], o.value = Df(), l(), a();
  }
  async function b() {
    const Y = p.value;
    if (!(!Y || h)) {
      h = !0;
      try {
        const { run: G, nodes: U, errorRouted: le } = await ws(n, Y);
        if (p.value !== Y) return;
        const _e = Hy(G.status);
        o.value = bs(t.doc, U, G.status, le), a(), !_e && G.status !== "completed" && (c.value = G.error || `Run ${G.status}.`);
      } catch (G) {
        c.value = We(G, "Couldn’t refresh this run.");
      } finally {
        h = !1;
      }
    }
  }
  const m = [];
  try {
    const Y = ai(`kickside.thread.${n}`, (U) => {
      zy(U, n) && b();
    });
    typeof Y == "function" && m.push(Y);
    const G = ai("@visibility", (U) => {
      U === !0 && b();
    });
    typeof G == "function" && m.push(G);
  } catch {
  }
  const $ = X(!1), S = X([]), E = X(!1), g = X("");
  async function x() {
    E.value = !0, g.value = "";
    try {
      S.value = await Rf(n, 20);
    } catch (Y) {
      g.value = We(Y, "Couldn’t load runs.");
    } finally {
      E.value = !1;
    }
  }
  function k() {
    $.value = !$.value, $.value && (O.value = !1, d.value = !1, x());
  }
  async function B(Y) {
    $.value = !1, y(), i.value = Y, u.value = !0;
    try {
      const { run: G, nodes: U, errorRouted: le } = await ws(n, Y.run_id);
      if (i.value?.run_id !== Y.run_id) return;
      i.value = G, s.value = U, o.value = bs(t.doc, U, G.status, le), a();
    } catch (G) {
      c.value = We(G, "Couldn’t load this run.");
    }
  }
  const O = X(!1), A = X(!1), R = X({}), D = X(0), T = X(""), H = X(!0), _ = j(() => {
    r.value;
    const Y = Fy(t.doc);
    return Y && t.doc.nodes[Y] || null;
  }), I = j(() => {
    const Y = _.value;
    return Y ? (Y.config || {}).input_schema ?? Y.input_schema : void 0;
  });
  function C(Y) {
    if (!Y || typeof Y != "object") return !1;
    const G = Y.properties;
    return !!G && typeof G == "object" && Object.keys(G).length > 0;
  }
  const L = j(() => C(I.value)), V = j(() => !A.value && H.value);
  function q(Y) {
    i.value && y(), $.value = !1, d.value = !1, c.value = "", T.value = "", R.value = Y, H.value = !0, D.value++, O.value = !0;
  }
  function J() {
    if (o.value.active) {
      y();
      return;
    }
    q({});
  }
  function ie() {
    O.value = !1;
  }
  async function fe(Y) {
    let G = {};
    try {
      const U = await ws(n, Y.run_id);
      U.input && (G = U.input);
    } catch {
    }
    q(G);
  }
  function Z(Y) {
    R.value = Y || {};
  }
  function ee(Y) {
    H.value = Y;
  }
  async function te() {
    const Y = {};
    Y.input = R.value || {}, T.value = "", A.value = !0;
    try {
      p.value = await Uy(n, Y), o.value = bs(t.doc, [], "running"), O.value = !1, a(), await b();
    } catch (G) {
      T.value = We(G, "Couldn’t start the run.");
    } finally {
      A.value = !1;
    }
  }
  return lt(() => {
    for (const Y of m) Y();
  }), {
    runId: p,
    runsOpen: $,
    runRows: S,
    runsLoading: E,
    runsError: g,
    simOpen: O,
    simBusy: A,
    simInput: R,
    simInputKey: D,
    simError: T,
    simInputValid: H,
    startInputSchema: I,
    startHasFields: L,
    canRunSimulate: V,
    stopRun: y,
    loadRuns: x,
    toggleRuns: k,
    viewRun: B,
    openSim: J,
    closeSim: ie,
    rerunSameInput: fe,
    onSimInput: Z,
    onSimValid: ee,
    runSimulate: te
  };
}
function yT(e) {
  const { rootEl: t, panelOpen: n, paletteOpen: r, hasSelection: o, viewingRun: i, reframe: s } = e, a = X(!1), l = X(!1), c = j(() => n.value && (o.value || !!i.value));
  let u = null, d = 0, p = !1;
  function h() {
    const S = ++d;
    qe(() => requestAnimationFrame(() => requestAnimationFrame(() => {
      S === d && s();
    })));
  }
  function y() {
    const S = !r.value;
    S && a.value && c.value && (n.value = !1), r.value = S;
  }
  function b() {
    a.value && (r.value = !1), n.value = !0;
  }
  function m() {
    n.value = !1;
  }
  async function $() {
    return !a.value || !r.value ? !1 : (p = !0, r.value = !1, await qe(), await new Promise((S) => requestAnimationFrame(() => requestAnimationFrame(() => S()))), p = !1, !0);
  }
  return Ie([a, c], ([S, E], g) => {
    S && E && r.value && (r.value = !1), g && g[1] !== E && h();
  }), Ie(r, (S, E) => {
    S && a.value && c.value && (n.value = !1), S !== E && !p && h();
  }), Ye(() => {
    const S = t.value;
    if (!S || typeof ResizeObserver > "u") return;
    let E = !1;
    const g = (x) => {
      x <= 0 || (a.value = x <= 1180, l.value = x <= 640, E || (E = !0, l.value && r.value && (r.value = !1)));
    };
    g(S.getBoundingClientRect().width), u = new ResizeObserver((x) => g(x[0]?.contentRect.width || 0)), u.observe(S);
  }), lt(() => {
    u?.disconnect(), u = null;
  }), { compact: a, narrow: l, inspectorVisible: c, togglePalette: y, openInspector: b, closeInspector: m, prepareCanvasAction: $ };
}
const iv = 0.7;
function sv(e = 250, t = 0.2, n = 1) {
  const r = Number.isFinite(n) ? Math.max(1, n) : 1;
  return { padding: t, minZoom: iv / r, maxZoom: 1 / r, duration: e };
}
function wT(e) {
  const t = X(null), n = X(null), r = X(null), o = j(() => (e.revision.value, t.value && e.doc().nodes[t.value] || null)), i = j(() => (e.revision.value, n.value && e.doc().edges[n.value] || null)), s = j(() => (e.revision.value, r.value && e.doc().notes[r.value] || null)), a = j(() => !!(o.value || i.value || s.value));
  function l(x, k) {
    t.value = x === "node" ? k : null, n.value = x === "edge" ? k : null, r.value = x === "note" ? k : null, e.openInspector();
  }
  function c() {
    t.value = null, n.value = null, r.value = null;
  }
  function u(x) {
    if (x.node.type === "wfContainer") return;
    const k = x.node.type === "wfNote" || x.node.type === "wfFrame";
    if (e.readOnly()) {
      k || l("node", x.node.id);
      return;
    }
    l(k ? "note" : "node", x.node.id);
  }
  function d(x) {
    e.readOnly() || l("edge", x.edge.id);
  }
  function p(x) {
    o.value && e.apply([Yf(o.value.id, x)]);
  }
  function h(x) {
    i.value && e.apply([pi(i.value.id, x)]);
  }
  function y(x) {
    s.value && e.apply([Ow(s.value.id, x)]);
  }
  function b(x) {
    return x ? x.kind === "start" || x.kind === "finish" || x.kind === "error" || x.pinned === !0 || !!x.boundary : !1;
  }
  function m() {
    const x = o.value;
    if (x) {
      if (b(x)) {
        e.reportError("Start, Finish, and Error steps are locked and can’t be deleted.");
        return;
      }
      e.confirmNodeRemoval(x, () => {
        e.readOnly() || !e.doc().nodes[x.id] || (t.value === x.id && c(), e.apply([Mw(x.id)]));
      });
    }
  }
  function $() {
    const x = i.value;
    x && (c(), e.apply([hi(x.id)]));
  }
  function S(x) {
    e.readOnly() || !e.doc().edges[x] || (n.value === x && c(), e.apply([hi(x)]));
  }
  function E() {
    const x = s.value;
    x && (c(), e.apply([Aw(x.id)]));
  }
  function g() {
    e.readOnly() || (i.value ? $() : s.value ? E() : o.value && m());
  }
  return {
    selectedNodeId: t,
    selectedEdgeId: n,
    selectedNoteId: r,
    selectedNode: o,
    selectedEdge: i,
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
    removeSelectedNode: m,
    removeSelectedEdge: $,
    removeEdge: S,
    removeSelectedNote: E,
    deleteSelection: g
  };
}
function bT() {
  const e = X(!0), t = X(!0), n = X(!1), r = X(!1), o = X(!1), i = X(null);
  return {
    panelOpen: e,
    paletteOpen: t,
    historyOpen: n,
    addTriggerOpen: r,
    shareOpen: o,
    shareHost: i
  };
}
function kT(e) {
  const {
    engine: t,
    revision: n,
    selectedNode: r,
    selectedEdge: o,
    runState: i,
    viewingRun: s,
    error: a,
    loading: l,
    panelOpen: c,
    select: u
  } = e, d = j(() => {
    n.value;
    const _ = o.value;
    if (_)
      return Rt(_.source_port) ? Of : Ou(t.doc.nodes[_.source_id]);
  }), p = j(() => {
    n.value;
    const _ = o.value;
    return _ ? Hi(t.doc.nodes[_.target_id], d.value) : void 0;
  }), h = j(() => {
    n.value;
    const _ = o.value, I = _ ? t.doc.nodes[_.source_id] : null;
    return I ? Ze(I.title, I.ref) : "";
  }), y = j(() => {
    n.value;
    const _ = o.value, I = _ ? t.doc.nodes[_.target_id] : null;
    return I ? Ze(I.title, I.ref) : "";
  }), b = j(() => {
    n.value;
    const _ = r.value;
    if (!_) return;
    const I = Object.values(t.doc.edges).filter((C) => C.target_id === _.id);
    if (I.length === 1)
      return Ou(t.doc.nodes[I[0].source_id]);
  }), m = j(() => {
    n.value;
    const _ = r.value;
    if (!_) return null;
    const I = jC(t.doc, _.id);
    if (!I) return null;
    const C = t.doc.nodes[I];
    return Ze(C?.title, C?.ref) || "a Condition";
  }), $ = j(() => (n.value, r.value ? i.value.node[r.value.id] : void 0)), S = j(() => {
    n.value;
    const _ = i.value.node;
    for (const I of Object.keys(t.doc.nodes))
      if (_[I] === "failed") return t.doc.nodes[I] || null;
    return null;
  }), E = j(() => {
    const _ = S.value;
    return _ ? Ze(_.title, _.ref) || "A step" : "";
  }), g = j(() => Ru(s.value?.error)), x = j(() => g.value.generic ? "" : g.value.message), k = j(() => Ru(a.value));
  function B() {
    const _ = S.value;
    _ && (u("node", _.id), c.value = !0);
  }
  const O = j(() => (n.value, { nodes: Object.keys(t.doc.nodes).length, edges: Object.keys(t.doc.edges).length }));
  function A(_, I) {
    return `${_} ${I}${_ === 1 ? "" : "s"}`;
  }
  const R = j(() => `${A(O.value.nodes, "step")} · ${A(O.value.edges, "connection")}`), D = j(() => (n.value, t.doc.canUndo)), T = j(() => (n.value, t.doc.canRedo)), H = j(() => (n.value, !l.value && O.value.nodes === 0 && Object.keys(t.doc.notes).length === 0));
  return {
    selectedEdgeUpstream: d,
    selectedEdgeDownstream: p,
    selectedEdgeSourceTitle: h,
    selectedEdgeTargetTitle: y,
    selectedNodeUpstream: b,
    selectedCombineConflict: m,
    selectedRunStatus: $,
    failedNode: S,
    failedNodeTitle: E,
    failedReason: x,
    runErrorView: g,
    errorView: k,
    openFailedDetails: B,
    counts: O,
    countLabel: R,
    canUndo: D,
    canRedo: T,
    isEmpty: H
  };
}
const _T = "Set a value or make it an input.", Fd = {
  node_config_missing: `This step is missing required configuration. ${_T}`,
  branch_predicate_missing: "Set the condition."
};
function $T(e) {
  if (e.code === "branch_predicate_missing") return Fd.branch_predicate_missing;
  const t = (e.message || "").trim();
  return t ? t.replace(/^node\s+\S+\s+/i, "").trim() || t : Fd[e.code] || "This step isn’t ready to publish yet.";
}
function ET(e) {
  return e.find((t) => !!t.nodeId)?.nodeId || "";
}
function xT(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e) {
    if (!n.nodeId) continue;
    const r = t.get(n.nodeId);
    r ? r.push(n) : t.set(n.nodeId, [n]);
  }
  return t;
}
function CT(e) {
  const { engine: t, workflowId: n, revision: r, error: o, notice: i, historyOpen: s, publishIssues: a, rebuild: l, select: c } = e, u = X(!1), d = X(0), p = X(!1);
  async function h() {
    try {
      const $ = await Ff(n);
      d.value = $.reduce((S, E) => Math.max(S, E.version), 0);
    } catch {
    }
  }
  async function y() {
    if (!(!d.value || p.value)) {
      p.value = !0, o.value = "";
      try {
        const $ = await Al(n);
        Ui(Dl($.title), $);
      } catch ($) {
        o.value = We($, "Couldn’t export this Workflow.");
      } finally {
        p.value = !1;
      }
    }
  }
  const b = j(() => (r.value, t.doc.definitionEditSeq));
  async function m() {
    s.value = !1, u.value = !0, o.value = "", i.value = "";
    try {
      const $ = await Jy(n);
      a.value.size && (a.value = /* @__PURE__ */ new Map(), l()), $.version && (d.value = Math.max(d.value, $.version)), i.value = $.version ? `Published version ${$.version}. You can now use it in an Automation, another Workflow, or an agent.` : "Published. You can now use it in an Automation, another Workflow, or an agent.", $.version && e.published?.($.version);
    } catch ($) {
      o.value = We($, "Couldn’t publish this Workflow.");
      const S = /* @__PURE__ */ new Map();
      if ($ instanceof Qy) {
        for (const [g, x] of xT($.issues)) S.set(g, $T(x[0]));
        const E = ET($.issues);
        E && t.doc.nodes[E] && c("node", E);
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
const ST = "kickside-automation-manager", NT = "Triggers", IT = "Automations that run this Workflow. Add one, or pause and edit the ones already here.", ll = "Publish this Workflow before adding a trigger";
function av(e) {
  return Number.isFinite(e) && e > 0;
}
function TT(e, t) {
  return {
    tag: ST,
    attrs: {
      "component-id": e,
      mode: "component",
      input: JSON.stringify({ sink_port: "kickside.workflows:run_sink", sink_config: { flow_ref: { kind: "flow", id: e, version: t } } })
    }
  };
}
function MT(e) {
  const {
    workflowId: t,
    shareOpen: n,
    shareHost: r,
    historyOpen: o,
    addTriggerOpen: i,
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
  async function m(R = null) {
    u(), d(R), n.value = !0, await qe(), r.value && await Zf(r.value, t, "Workflow", $);
  }
  function $() {
    n.value = !1, p();
  }
  function S(R = null) {
    u(), o.value || d(R), o.value = !o.value, o.value && (s.value = !1, a.value = !1);
  }
  function E() {
    o.value = !1, p();
  }
  function g(R = null) {
    if (!av(l.value)) {
      c.value = `${ll}.`;
      return;
    }
    u(), d(R), i.value = !0, o.value = !1, s.value = !1, a.value = !1;
  }
  function x() {
    i.value = !1, p();
  }
  function k(R = null) {
    u(), d(R), h();
  }
  function B() {
    y(), p();
  }
  function O(R = null) {
    u(), s.value || d(R), b();
  }
  function A() {
    s.value = !1, p();
  }
  return {
    openShare: m,
    closeShare: $,
    toggleHistory: S,
    closeHistory: E,
    openAddTrigger: g,
    closeAddTrigger: x,
    openSim: k,
    closeRunDialog: B,
    toggleRuns: O,
    closeRuns: A
  };
}
function OT(e) {
  const { engine: t, layoutDir: n, viewingRun: r, canvasEl: o, apply: i, prepareCanvasAction: s, fitView: a, canvasFitOptions: l } = e;
  function c(h) {
    const y = h.nodes?.length ? h.nodes : [h.node], b = bn(t.doc, n.value), { parentOf: m, containers: $ } = ns(t.doc, b), S = [];
    for (const E of y) {
      if (!E) continue;
      let { x: g, y: x } = E.position;
      const k = m[String(E.id)];
      if (k) {
        const B = $.find((O) => O.id === k);
        if (B) {
          const O = zI(t.doc, k, B.members, b, String(E.id)), A = t.doc.nodes[String(E.id)];
          ({ x: g, y: x } = FI(g, x, O, A ? Ut(A) : void 0));
        }
      }
      t.recordLayoutEcho(String(E.id), g, x), S.push(Bt(String(E.id), g, x));
    }
    i(S);
  }
  async function u(h = t.doc.direction) {
    if (r.value) return;
    await s();
    const y = o.value?.getBoundingClientRect(), b = ev(t.doc, h, y ? {
      width: y.width,
      height: y.height,
      minZoom: iv
    } : void 0), m = Object.entries(b).map(([$, S]) => Bt($, S.x, S.y));
    h !== t.doc.direction && m.unshift(Rw(h)), m.length && await i(m, !0);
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
function AT(e) {
  return Object.values(e.edges).map((t) => {
    const n = e.nodes[t.source_id], r = e.nodes[t.target_id], o = n ? Ze(n.title, n.ref) : "Missing source step", i = r ? Ze(r.title, r.ref) : "Missing destination step", s = t.source_port ? t.source_port === zt.id ? zt.label : (n ? Vt(n).find((a) => a.id === t.source_port)?.label : void 0) || t.source_port : "Output";
    return {
      id: t.id,
      label: `${o} — ${s} to ${i}`
    };
  });
}
function RT(e) {
  const { engine: t, revision: n, layoutDir: r, clearIntentOverlays: o, rememberOverlayInvoker: i, restoreOverlayFocusFallback: s, onConnect: a } = e, l = X(!1), c = j(() => {
    n.value;
    const m = [];
    for (const $ of Object.values(t.doc.nodes)) {
      if ($.kind === "finish" || $.kind === "error") continue;
      const S = Ze($.title, $.ref), E = Vt($), g = E.length > 1 || (E[0]?.id ?? "") !== "";
      for (const x of E) {
        const k = g ? x.id : r.value === "LR" ? "out-right" : "out-bottom";
        m.push({
          key: JSON.stringify([$.id, k]),
          nodeId: $.id,
          handle: k,
          label: `${S} — ${x.label || "Output"}`
        });
      }
      au($) && m.push({
        key: JSON.stringify([$.id, zt.id]),
        nodeId: $.id,
        handle: zt.id,
        label: `${S} — ${zt.label}`
      });
    }
    return m;
  }), u = j(() => (n.value, Object.values(t.doc.nodes).filter((m) => m.kind !== "start").map((m) => ({ nodeId: m.id, label: Ze(m.title, m.ref) })))), d = j(() => (n.value, AT(t.doc))), p = j(() => r.value === "LR" ? "in-left" : "in-top");
  function h(m = null) {
    o(), i(m), l.value = !0;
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
function DT(e) {
  const {
    viewingRun: t,
    paletteOpen: n,
    screenToFlowCoordinate: r,
    placeItem: o,
    placeNote: i,
    placeFrame: s,
    focusPaletteSearch: a,
    onConnect: l,
    settleConnectHint: c
  } = e, u = X(null), d = X(null);
  let p = null, h = !1;
  function y(D) {
    t.value || (D.preventDefault(), D.stopPropagation(), u.value = { x: D.clientX, y: D.clientY });
  }
  function b(D) {
    y(D);
  }
  function m(D) {
    D.event instanceof MouseEvent && (D.node.type === "wfFrame" || D.node.type === "wfNote") && y(D.event);
  }
  function $() {
    u.value = null;
  }
  function S() {
    const D = u.value;
    if (!D) return { x: 0, y: 0 };
    const T = r({ x: D.x, y: D.y });
    return { x: Math.round(T.x), y: Math.round(T.y) };
  }
  function E() {
    $(), n.value = !0, a();
  }
  function g() {
    const D = S();
    $(), i(D);
  }
  function x() {
    const D = S();
    $(), s(D);
  }
  function k(D) {
    h = !1, p = D?.nodeId && D?.handleType === "source" ? { node: D.nodeId, handle: D.handleId ?? void 0 } : null;
  }
  function B(D) {
    h = !0, l(D);
  }
  function O(D) {
    c();
    const T = p;
    if (p = null, h || !T || t.value || !(D instanceof MouseEvent)) return;
    const H = D.target;
    !H || !H.classList.contains("vue-flow__pane") || (d.value = { x: D.clientX, y: D.clientY, source: T.node, sourceHandle: T.handle });
  }
  function A() {
    d.value = null;
  }
  function R(D) {
    const T = d.value;
    if (!T) return;
    A();
    const H = r({ x: T.x, y: T.y }), _ = o(D, { x: Math.round(H.x), y: Math.round(H.y) });
    l({ source: T.source, sourceHandle: T.sourceHandle ?? null, target: _, targetHandle: null });
  }
  return {
    paneMenu: u,
    openPaneMenu: y,
    onPaneContextMenu: b,
    onNodeContextMenu: m,
    closePaneMenu: $,
    menuAddStep: E,
    menuAddNote: g,
    menuAddFrame: x,
    dropPicker: d,
    onConnectStart: k,
    onConnect: B,
    onConnectEnd: O,
    closeDropPicker: A,
    dropPickerPick: R
  };
}
function Hd(e, t, n, r, o = 12, i = 14) {
  const s = t.left + n / 2 + o, a = t.right - n / 2 - o, l = s <= a ? Math.min(Math.max(e.left, s), a) : (t.left + t.right) / 2, c = t.top + r + i + o, u = t.bottom - o, d = c <= u ? Math.min(Math.max(e.top, c), u) : Math.max(t.top + o, u);
  return { left: l, top: d };
}
function PT(e, t, n, r) {
  return {
    left: e.left - t / 2,
    right: e.left + t / 2,
    top: e.top - r - n,
    bottom: e.top - r
  };
}
function LT(e, t) {
  const n = Math.max(0, Math.min(e.right, t.right) - Math.max(e.left, t.left)), r = Math.max(0, Math.min(e.bottom, t.bottom) - Math.max(e.top, t.top));
  return n * r;
}
function BT(e, t, n, r, o, i = 12, s = 14) {
  const a = [e];
  for (const u of o)
    a.push(
      { left: e.left, top: u.top - i },
      { left: e.left, top: u.bottom + r + s + i },
      { left: u.left - n / 2 - i, top: e.top },
      { left: u.right + n / 2 + i, top: e.top }
    );
  let l = Hd(a[0], t, n, r, i, s), c = Number.POSITIVE_INFINITY;
  for (const u of a) {
    const d = Hd(u, t, n, r, i, s), p = PT(d, n, r, s), h = o.reduce((m, $) => m + LT(p, $), 0), y = (d.left - e.left) ** 2 + (d.top - e.top) ** 2, b = h * 1e6 + y;
    b < c && (l = d, c = b);
  }
  return l;
}
function VT(e, t, n) {
  return {
    left: Math.min(Math.max(e.left + 14, 8), Math.max(8, t - 190)),
    top: Math.min(Math.max(e.top + 14, 8), Math.max(8, n - 44))
  };
}
function zT(e) {
  const {
    engine: t,
    flowNodes: n,
    canvasEl: r,
    findNode: o,
    getViewport: i,
    revision: s,
    viewportRevision: a,
    intentRevision: l,
    pendingEdge: c,
    autoMapped: u,
    connectXY: d,
    rebuild: p
  } = e, h = X(null), y = bl(/* @__PURE__ */ new Map()), b = X(0);
  Ie(l, () => {
    for (const A of [...y.keys()]) u.has(A) || y.delete(A);
    c.value || (h.value = null), p();
  }), Ie(() => c.value?.id, () => {
    h.value = null;
  });
  function m(A, R) {
    return !!A && Math.abs(A.width - R.width) < 0.5 && Math.abs(A.height - R.height) < 0.5;
  }
  function $(A) {
    m(h.value, A) || (h.value = A, b.value++);
  }
  function S(A, R) {
    m(y.get(A), R) || (y.set(A, R), b.value++);
  }
  function E(A) {
    const R = o(A);
    if (!R) return null;
    const D = R.computedPosition || R.position, T = R.dimensions || { width: 180, height: 64 };
    return D ? { x: D.x + (T.width || 180) / 2, y: D.y + (T.height || 64) / 2 } : null;
  }
  function g(A) {
    const R = i();
    return n.value.flatMap((D) => {
      const T = o(D.id);
      if (!T) return [];
      const H = T.computedPosition || T.position, _ = T.dimensions || { width: 180, height: 64 };
      if (!H) return [];
      const I = A.left + R.x + H.x * R.zoom, C = A.top + R.y + H.y * R.zoom;
      return [{
        left: I,
        top: C,
        right: I + (_.width || 180) * R.zoom,
        bottom: C + (_.height || 64) * R.zoom
      }];
    });
  }
  function x(A, R, D) {
    const T = E(A), H = E(R);
    if (!T || !H) return null;
    const _ = r.value?.getBoundingClientRect(), I = i(), C = (T.x + H.x) / 2, L = (T.y + H.y) / 2, V = { left: (_?.left || 0) + I.x + C * I.zoom, top: (_?.top || 0) + I.y + L * I.zoom };
    return _ ? {
      ...BT(V, _, D.width, D.height, g(_)),
      maxHeight: Math.max(80, _.height - 24)
    } : { ...V, maxHeight: Math.max(80, window.innerHeight - 24) };
  }
  const k = j(() => {
    s.value, a.value, l.value, b.value;
    const A = c.value;
    return A ? x(A.sourceId, A.targetId, h.value || { width: 300, height: 1 }) : null;
  }), B = j(() => {
    s.value, a.value, l.value, b.value;
    const A = [];
    for (const R of u.values()) {
      if (!t.doc.edges[R.id]) continue;
      const D = y.get(R.id), T = x(R.sourceId, R.targetId, D || { width: 300, height: 1 });
      T && A.push({ id: R.id, entry: R, left: T.left, top: T.top, maxHeight: T.maxHeight, placed: !!D });
    }
    return A;
  }), O = j(() => d.value ? VT(
    { left: d.value.x, top: d.value.y },
    window.innerWidth,
    window.innerHeight
  ) : null);
  return {
    pendingOverlaySize: h,
    autoOverlaySizes: y,
    pendingAnchor: k,
    autoMapAnchored: B,
    connectHintPosition: O,
    measurePending: $,
    measureAuto: S
  };
}
function FT(e) {
  return Array.isArray(e) ? e : [];
}
function st(e) {
  if (e == null) return "";
  if (typeof e == "string" || typeof e == "number" || typeof e == "boolean") return String(e);
  if (e && typeof e == "object" && !Array.isArray(e)) {
    const t = e;
    return st(t.message ?? t.error ?? t.code);
  }
  return "";
}
async function HT(e, t) {
  try {
    const n = [];
    let r = 0;
    do {
      const o = e.includes("?") ? "&" : "?", s = (await fo.get(`${e}${o}limit=100&offset=${r}`)).data;
      if (s && s.success === !1) return { rows: [], error: st(s.error) || `${e} failed` };
      n.push(...FT(s?.[t]));
      const a = s?.next_offset;
      if (a != null && (typeof a != "number" || !Number.isSafeInteger(a) || a <= r)) return { rows: [], error: `${e} returns an invalid offset` };
      r = a ?? void 0;
    } while (r !== void 0);
    return { rows: n };
  } catch (n) {
    return { rows: [], error: n instanceof Error ? n.message : `couldn’t load ${e}` };
  }
}
function UT(e) {
  return {
    id: st(e.id),
    label: st(e.label) || st(e.id),
    category: e.category ? st(e.category) : void 0,
    icon: e.icon ? st(e.icon) : void 0,
    hue: e.hue ? st(e.hue) : void 0,
    blurb: st(e.blurb),
    waits: e.waits === !0,
    ports: Array.isArray(e.ports) ? e.ports.map((t) => ({
      id: st(t.id),
      label: st(t.label) || ru(st(t.id)) || "Output",
      condition: t.condition != null ? st(t.condition) : void 0,
      direction: t.direction != null ? st(t.direction) : void 0,
      schema: t.schema
    })) : void 0,
    input_schema: e.input_schema,
    config_schema: e.config_schema,
    config_wc: e.config_wc ? st(e.config_wc) : void 0,
    output_schema: e.output_schema,
    error_schema: e.error_schema,
    source_kind: st(e.source_kind) === "tool" ? "tool" : "block",
    tool: e.tool === !0 || st(e.source_kind) === "tool",
    public: e.public === !0,
    execution: e.execution
  };
}
function qT(e) {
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
const WT = [
  { paletteId: "logic:branch", kind: "branch", category: "Logic", title: ut.branch.label, subtitle: "Choose a path from a condition", icon: ut.branch.icon },
  { paletteId: "logic:combine", kind: "combine", category: "Logic", title: ut.combine.label, subtitle: "Bring several paths back into one", icon: ut.combine.icon },
  { paletteId: "logic:for-each", kind: "for_each", category: "Logic", title: ut.for_each.label, subtitle: "Run the same steps once per array item", icon: ut.for_each.icon },
  { paletteId: "logic:cycle", kind: "cycle", category: "Logic", title: ut.cycle.label, subtitle: "Repeat while a condition holds", icon: ut.cycle.icon },
  {
    paletteId: "flow:published",
    kind: "flow",
    category: "Workflows",
    title: ut.flow.label,
    subtitle: "Compose an exact published Workflow",
    icon: ut.flow.icon
  }
], jT = [
  { paletteId: "boundary:start", kind: "start", category: "Structure", title: ut.start.label, subtitle: "Declares the run input", icon: ut.start.icon },
  { paletteId: "boundary:finish", kind: "finish", category: "Structure", title: ut.finish.label, subtitle: "Declares the successful output", icon: ut.finish.icon },
  { paletteId: "boundary:error", kind: "error", category: "Structure", title: ut.error.label, subtitle: "Declares the failed output", icon: ut.error.icon }
], GT = 12;
function YT(e) {
  const n = (e || "").split(":")[0].split(".").filter(Boolean), r = n.length >= 2 ? n[1] : n[0];
  return r ? ru(r) : "Other";
}
function XT(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e) {
    const r = YT(n.ref);
    t.has(r) || t.set(r, []), t.get(r).push(n);
  }
  return [...t.entries()].sort((n, r) => n[0].localeCompare(r[0])).map(([n, r]) => ({ module: n, items: [...r].sort((o, i) => o.title.localeCompare(i.title)) }));
}
const KT = "Notes";
function ZT(e, t, n) {
  const r = t.trim().toLowerCase(), o = /* @__PURE__ */ new Map(), i = [...n];
  for (const s of n) o.set(s, []);
  for (const s of e)
    r && !`${s.title} ${s.subtitle} ${s.ref || ""} ${s.kind} ${s.category}`.toLowerCase().includes(r) || (o.has(s.category) || (o.set(s.category, []), i.push(s.category)), o.get(s.category).push(s));
  return i.filter((s) => s === KT || (o.get(s)?.length ?? 0) > 0).map((s) => ({ cat: s, items: o.get(s) || [] }));
}
async function JT() {
  const e = await HT("/api/v1/workflows/blocks?fields=blurb,input_schema,config_schema,config_wc,output_schema,error_schema,ports,execution", "blocks"), t = e.rows.map(UT).filter((r) => r.id && r.public === !0);
  return Sy(t), { items: [
    ...jT,
    ...t.map(qT),
    ...WT
  ], errors: e.error ? [e.error] : [] };
}
function QT(e) {
  const { workflowId: t, engine: n, catalog: r, catalogErrors: o, catalogLoading: i, load: s, loadPublishedState: a, rebuild: l } = e;
  async function c() {
    try {
      const d = await JT();
      r.value = d.items, o.value = d.errors;
    } catch (d) {
      r.value = [], o.value = [We(d, "Couldn’t load Workflow steps.")];
    } finally {
      i.value = !1;
    }
    await s(!0), a();
  }
  bf(c);
  let u = [];
  Ye(() => {
    try {
      u.push(
        ai(`workflow.${t}`, (d) => {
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
  }), lt(() => {
    for (const d of u)
      try {
        d();
      } catch {
      }
    u = [];
  });
}
const eM = "kickside.wf.pinned_outputs:";
function ul(e) {
  return `${eM}${e}`;
}
function lv() {
  try {
    return typeof localStorage < "u" ? localStorage : null;
  } catch {
    return null;
  }
}
function Ud(e) {
  if (!e) return {};
  const t = lv();
  if (!t) return {};
  try {
    const n = t.getItem(ul(e));
    if (!n) return {};
    const r = JSON.parse(n);
    return r && typeof r == "object" && !Array.isArray(r) ? r : {};
  } catch {
    return {};
  }
}
function tM(e, t) {
  if (!e) return;
  const n = lv();
  if (n)
    try {
      Object.keys(t).length === 0 ? n.removeItem(ul(e)) : n.setItem(ul(e), JSON.stringify(t));
    } catch {
    }
}
var Jt = /* @__PURE__ */ ((e) => (e.Lines = "lines", e.Dots = "dots", e))(Jt || {});
const uv = function({ dimensions: e, size: t, color: n }) {
  return Ue("path", {
    stroke: n,
    "stroke-width": t,
    d: `M${e[0] / 2} 0 V${e[1]} M0 ${e[1] / 2} H${e[0]}`
  });
}, cv = function({ radius: e, color: t }) {
  return Ue("circle", { cx: e, cy: e, r: e, fill: t });
};
Jt.Lines + "", Jt.Dots + "";
const nM = {
  [Jt.Dots]: "#81818a",
  [Jt.Lines]: "#eee"
}, oM = ["id", "x", "y", "width", "height", "patternTransform"], rM = {
  key: 2,
  height: "100",
  width: "100"
}, iM = ["fill"], sM = ["x", "y", "fill"], aM = {
  name: "Background",
  compatConfig: { MODE: 3 }
}, dv = /* @__PURE__ */ Ce({
  ...aM,
  props: {
    id: {},
    variant: { default: () => Jt.Dots },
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
    const { id: t, viewport: n } = He(), r = j(() => {
      const s = n.value.zoom, [a, l] = Array.isArray(e.gap) ? e.gap : [e.gap, e.gap], c = [a * s || 1, l * s || 1], u = e.size * s, [d, p] = Array.isArray(e.offset) ? e.offset : [e.offset, e.offset], h = [d * s || 1 + c[0] / 2, p * s || 1 + c[1] / 2];
      return {
        scaledGap: c,
        offset: h,
        size: u
      };
    }), o = De(() => `pattern-${t}${e.id ? `-${e.id}` : ""}`), i = De(() => e.color || e.patternColor || nM[e.variant || Jt.Dots]);
    return (s, a) => (w(), N("svg", {
      class: "vue-flow__background vue-flow__container",
      style: Ge({
        height: `${s.height > 100 ? 100 : s.height}%`,
        width: `${s.width > 100 ? 100 : s.width}%`
      })
    }, [
      je(s.$slots, "pattern-container", { id: o.value }, () => [
        v("pattern", {
          id: o.value,
          x: f(n).x % r.value.scaledGap[0],
          y: f(n).y % r.value.scaledGap[1],
          width: r.value.scaledGap[0],
          height: r.value.scaledGap[1],
          patternTransform: `translate(-${r.value.offset[0]},-${r.value.offset[1]})`,
          patternUnits: "userSpaceOnUse"
        }, [
          je(s.$slots, "pattern", {}, () => [
            s.variant === f(Jt).Lines ? (w(), ue(f(uv), {
              key: 0,
              size: s.lineWidth,
              color: i.value,
              dimensions: r.value.scaledGap
            }, null, 8, ["size", "color", "dimensions"])) : s.variant === f(Jt).Dots ? (w(), ue(f(cv), {
              key: 1,
              color: i.value,
              radius: r.value.size / 2
            }, null, 8, ["color", "radius"])) : K("", !0),
            s.bgColor ? (w(), N("svg", rM, [
              v("rect", {
                width: "100%",
                height: "100%",
                fill: s.bgColor
              }, null, 8, iM)
            ])) : K("", !0)
          ])
        ], 8, oM)
      ]),
      v("rect", {
        x: s.x,
        y: s.y,
        width: "100%",
        height: "100%",
        fill: `url(#${o.value})`
      }, null, 8, sM),
      je(s.$slots, "default", { id: o.value })
    ], 4));
  }
}), lM = {
  name: "ControlButton",
  compatConfig: { MODE: 3 }
}, uM = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [r, o] of t)
    n[r] = o;
  return n;
}, cM = {
  type: "button",
  class: "vue-flow__controls-button"
};
function dM(e, t, n, r, o, i) {
  return w(), N("button", cM, [
    je(e.$slots, "default")
  ]);
}
const Fr = /* @__PURE__ */ uM(lM, [["render", dM]]), fM = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 32 32"
}, pM = /* @__PURE__ */ v("path", { d: "M32 18.133H18.133V32h-4.266V18.133H0v-4.266h13.867V0h4.266v13.867H32z" }, null, -1), hM = [
  pM
];
function vM(e, t) {
  return w(), N("svg", fM, hM);
}
const gM = { render: vM }, mM = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 32 5"
}, yM = /* @__PURE__ */ v("path", { d: "M0 0h32v4.2H0z" }, null, -1), wM = [
  yM
];
function bM(e, t) {
  return w(), N("svg", mM, wM);
}
const kM = { render: bM }, _M = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 32 30"
}, $M = /* @__PURE__ */ v("path", { d: "M3.692 4.63c0-.53.4-.938.939-.938h5.215V0H4.708C2.13 0 0 2.054 0 4.63v5.216h3.692V4.631zM27.354 0h-5.2v3.692h5.17c.53 0 .984.4.984.939v5.215H32V4.631A4.624 4.624 0 0 0 27.354 0zm.954 24.83c0 .532-.4.94-.939.94h-5.215v3.768h5.215c2.577 0 4.631-2.13 4.631-4.707v-5.139h-3.692v5.139zm-23.677.94a.919.919 0 0 1-.939-.94v-5.138H0v5.139c0 2.577 2.13 4.707 4.708 4.707h5.138V25.77H4.631z" }, null, -1), EM = [
  $M
];
function xM(e, t) {
  return w(), N("svg", _M, EM);
}
const CM = { render: xM }, SM = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 25 32"
}, NM = /* @__PURE__ */ v("path", { d: "M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0 8 0 4.571 3.429 4.571 7.619v3.048H3.048A3.056 3.056 0 0 0 0 13.714v15.238A3.056 3.056 0 0 0 3.048 32h18.285a3.056 3.056 0 0 0 3.048-3.048V13.714a3.056 3.056 0 0 0-3.048-3.047zM12.19 24.533a3.056 3.056 0 0 1-3.047-3.047 3.056 3.056 0 0 1 3.047-3.048 3.056 3.056 0 0 1 3.048 3.048 3.056 3.056 0 0 1-3.048 3.047zm4.724-13.866H7.467V7.619c0-2.59 2.133-4.724 4.723-4.724 2.591 0 4.724 2.133 4.724 4.724v3.048z" }, null, -1), IM = [
  NM
];
function TM(e, t) {
  return w(), N("svg", SM, IM);
}
const MM = { render: TM }, OM = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 25 32"
}, AM = /* @__PURE__ */ v("path", { d: "M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0c-4.114 1.828-1.37 2.133.305 2.438 1.676.305 4.42 2.59 4.42 5.181v3.048H3.047A3.056 3.056 0 0 0 0 13.714v15.238A3.056 3.056 0 0 0 3.048 32h18.285a3.056 3.056 0 0 0 3.048-3.048V13.714a3.056 3.056 0 0 0-3.048-3.047zM12.19 24.533a3.056 3.056 0 0 1-3.047-3.047 3.056 3.056 0 0 1 3.047-3.048 3.056 3.056 0 0 1 3.048 3.048 3.056 3.056 0 0 1-3.048 3.047z" }, null, -1), RM = [
  AM
];
function DM(e, t) {
  return w(), N("svg", OM, RM);
}
const PM = { render: DM }, LM = {
  name: "Controls",
  compatConfig: { MODE: 3 }
}, BM = /* @__PURE__ */ Ce({
  ...LM,
  props: {
    showZoom: { type: Boolean, default: !0 },
    showFitView: { type: Boolean, default: !0 },
    showInteractive: { type: Boolean, default: !0 },
    fitViewParams: {},
    position: { default: () => Np.BottomLeft }
  },
  emits: ["zoomIn", "zoomOut", "fitView", "interactionChange"],
  setup(e, { emit: t }) {
    const {
      nodesDraggable: n,
      nodesConnectable: r,
      elementsSelectable: o,
      setInteractive: i,
      zoomIn: s,
      zoomOut: a,
      fitView: l,
      viewport: c,
      minZoom: u,
      maxZoom: d
    } = He(), p = De(() => n.value || r.value || o.value), h = De(() => c.value.zoom <= u.value), y = De(() => c.value.zoom >= d.value);
    function b() {
      s(), t("zoomIn");
    }
    function m() {
      a(), t("zoomOut");
    }
    function $() {
      l(e.fitViewParams), t("fitView");
    }
    function S() {
      i(!p.value), t("interactionChange", !p.value);
    }
    return (E, g) => (w(), ue(f(oh), {
      class: "vue-flow__controls",
      position: E.position
    }, {
      default: se(() => [
        je(E.$slots, "top"),
        E.showZoom ? (w(), N(de, { key: 0 }, [
          je(E.$slots, "control-zoom-in", {}, () => [
            z(Fr, {
              class: "vue-flow__controls-zoomin",
              disabled: y.value,
              onClick: b
            }, {
              default: se(() => [
                je(E.$slots, "icon-zoom-in", {}, () => [
                  (w(), ue(yn(f(gM))))
                ])
              ]),
              _: 3
            }, 8, ["disabled"])
          ]),
          je(E.$slots, "control-zoom-out", {}, () => [
            z(Fr, {
              class: "vue-flow__controls-zoomout",
              disabled: h.value,
              onClick: m
            }, {
              default: se(() => [
                je(E.$slots, "icon-zoom-out", {}, () => [
                  (w(), ue(yn(f(kM))))
                ])
              ]),
              _: 3
            }, 8, ["disabled"])
          ])
        ], 64)) : K("", !0),
        E.showFitView ? je(E.$slots, "control-fit-view", { key: 1 }, () => [
          z(Fr, {
            class: "vue-flow__controls-fitview",
            onClick: $
          }, {
            default: se(() => [
              je(E.$slots, "icon-fit-view", {}, () => [
                (w(), ue(yn(f(CM))))
              ])
            ]),
            _: 3
          })
        ]) : K("", !0),
        E.showInteractive ? je(E.$slots, "control-interactive", { key: 2 }, () => [
          E.showInteractive ? (w(), ue(Fr, {
            key: 0,
            class: "vue-flow__controls-interactive",
            onClick: S
          }, {
            default: se(() => [
              p.value ? je(E.$slots, "icon-unlock", { key: 0 }, () => [
                (w(), ue(yn(f(PM))))
              ]) : K("", !0),
              p.value ? K("", !0) : je(E.$slots, "icon-lock", { key: 1 }, () => [
                (w(), ue(yn(f(MM))))
              ])
            ]),
            _: 3
          })) : K("", !0)
        ]) : K("", !0),
        je(E.$slots, "default")
      ]),
      _: 3
    }, 8, ["position"]));
  }
});
var VM = { value: () => {
} };
function uu() {
  for (var e = 0, t = arguments.length, n = {}, r; e < t; ++e) {
    if (!(r = arguments[e] + "") || r in n || /[\s.]/.test(r)) throw new Error("illegal type: " + r);
    n[r] = [];
  }
  return new oi(n);
}
function oi(e) {
  this._ = e;
}
function zM(e, t) {
  return e.trim().split(/^|\s+/).map(function(n) {
    var r = "", o = n.indexOf(".");
    if (o >= 0 && (r = n.slice(o + 1), n = n.slice(0, o)), n && !t.hasOwnProperty(n)) throw new Error("unknown type: " + n);
    return { type: n, name: r };
  });
}
oi.prototype = uu.prototype = {
  constructor: oi,
  on: function(e, t) {
    var n = this._, r = zM(e + "", n), o, i = -1, s = r.length;
    if (arguments.length < 2) {
      for (; ++i < s; ) if ((o = (e = r[i]).type) && (o = FM(n[o], e.name))) return o;
      return;
    }
    if (t != null && typeof t != "function") throw new Error("invalid callback: " + t);
    for (; ++i < s; )
      if (o = (e = r[i]).type) n[o] = qd(n[o], e.name, t);
      else if (t == null) for (o in n) n[o] = qd(n[o], e.name, null);
    return this;
  },
  copy: function() {
    var e = {}, t = this._;
    for (var n in t) e[n] = t[n].slice();
    return new oi(e);
  },
  call: function(e, t) {
    if ((o = arguments.length - 2) > 0) for (var n = new Array(o), r = 0, o, i; r < o; ++r) n[r] = arguments[r + 2];
    if (!this._.hasOwnProperty(e)) throw new Error("unknown type: " + e);
    for (i = this._[e], r = 0, o = i.length; r < o; ++r) i[r].value.apply(t, n);
  },
  apply: function(e, t, n) {
    if (!this._.hasOwnProperty(e)) throw new Error("unknown type: " + e);
    for (var r = this._[e], o = 0, i = r.length; o < i; ++o) r[o].value.apply(t, n);
  }
};
function FM(e, t) {
  for (var n = 0, r = e.length, o; n < r; ++n)
    if ((o = e[n]).name === t)
      return o.value;
}
function qd(e, t, n) {
  for (var r = 0, o = e.length; r < o; ++r)
    if (e[r].name === t) {
      e[r] = VM, e = e.slice(0, r).concat(e.slice(r + 1));
      break;
    }
  return n != null && e.push({ name: t, value: n }), e;
}
var cl = "http://www.w3.org/1999/xhtml";
const Wd = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: cl,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};
function os(e) {
  var t = e += "", n = t.indexOf(":");
  return n >= 0 && (t = e.slice(0, n)) !== "xmlns" && (e = e.slice(n + 1)), Wd.hasOwnProperty(t) ? { space: Wd[t], local: e } : e;
}
function HM(e) {
  return function() {
    var t = this.ownerDocument, n = this.namespaceURI;
    return n === cl && t.documentElement.namespaceURI === cl ? t.createElement(e) : t.createElementNS(n, e);
  };
}
function UM(e) {
  return function() {
    return this.ownerDocument.createElementNS(e.space, e.local);
  };
}
function fv(e) {
  var t = os(e);
  return (t.local ? UM : HM)(t);
}
function qM() {
}
function cu(e) {
  return e == null ? qM : function() {
    return this.querySelector(e);
  };
}
function WM(e) {
  typeof e != "function" && (e = cu(e));
  for (var t = this._groups, n = t.length, r = new Array(n), o = 0; o < n; ++o)
    for (var i = t[o], s = i.length, a = r[o] = new Array(s), l, c, u = 0; u < s; ++u)
      (l = i[u]) && (c = e.call(l, l.__data__, u, i)) && ("__data__" in l && (c.__data__ = l.__data__), a[u] = c);
  return new yt(r, this._parents);
}
function jM(e) {
  return e == null ? [] : Array.isArray(e) ? e : Array.from(e);
}
function GM() {
  return [];
}
function pv(e) {
  return e == null ? GM : function() {
    return this.querySelectorAll(e);
  };
}
function YM(e) {
  return function() {
    return jM(e.apply(this, arguments));
  };
}
function XM(e) {
  typeof e == "function" ? e = YM(e) : e = pv(e);
  for (var t = this._groups, n = t.length, r = [], o = [], i = 0; i < n; ++i)
    for (var s = t[i], a = s.length, l, c = 0; c < a; ++c)
      (l = s[c]) && (r.push(e.call(l, l.__data__, c, s)), o.push(l));
  return new yt(r, o);
}
function hv(e) {
  return function() {
    return this.matches(e);
  };
}
function vv(e) {
  return function(t) {
    return t.matches(e);
  };
}
var KM = Array.prototype.find;
function ZM(e) {
  return function() {
    return KM.call(this.children, e);
  };
}
function JM() {
  return this.firstElementChild;
}
function QM(e) {
  return this.select(e == null ? JM : ZM(typeof e == "function" ? e : vv(e)));
}
var eO = Array.prototype.filter;
function tO() {
  return Array.from(this.children);
}
function nO(e) {
  return function() {
    return eO.call(this.children, e);
  };
}
function oO(e) {
  return this.selectAll(e == null ? tO : nO(typeof e == "function" ? e : vv(e)));
}
function rO(e) {
  typeof e != "function" && (e = hv(e));
  for (var t = this._groups, n = t.length, r = new Array(n), o = 0; o < n; ++o)
    for (var i = t[o], s = i.length, a = r[o] = [], l, c = 0; c < s; ++c)
      (l = i[c]) && e.call(l, l.__data__, c, i) && a.push(l);
  return new yt(r, this._parents);
}
function gv(e) {
  return new Array(e.length);
}
function iO() {
  return new yt(this._enter || this._groups.map(gv), this._parents);
}
function Ai(e, t) {
  this.ownerDocument = e.ownerDocument, this.namespaceURI = e.namespaceURI, this._next = null, this._parent = e, this.__data__ = t;
}
Ai.prototype = {
  constructor: Ai,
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
function sO(e) {
  return function() {
    return e;
  };
}
function aO(e, t, n, r, o, i) {
  for (var s = 0, a, l = t.length, c = i.length; s < c; ++s)
    (a = t[s]) ? (a.__data__ = i[s], r[s] = a) : n[s] = new Ai(e, i[s]);
  for (; s < l; ++s)
    (a = t[s]) && (o[s] = a);
}
function lO(e, t, n, r, o, i, s) {
  var a, l, c = /* @__PURE__ */ new Map(), u = t.length, d = i.length, p = new Array(u), h;
  for (a = 0; a < u; ++a)
    (l = t[a]) && (p[a] = h = s.call(l, l.__data__, a, t) + "", c.has(h) ? o[a] = l : c.set(h, l));
  for (a = 0; a < d; ++a)
    h = s.call(e, i[a], a, i) + "", (l = c.get(h)) ? (r[a] = l, l.__data__ = i[a], c.delete(h)) : n[a] = new Ai(e, i[a]);
  for (a = 0; a < u; ++a)
    (l = t[a]) && c.get(p[a]) === l && (o[a] = l);
}
function uO(e) {
  return e.__data__;
}
function cO(e, t) {
  if (!arguments.length) return Array.from(this, uO);
  var n = t ? lO : aO, r = this._parents, o = this._groups;
  typeof e != "function" && (e = sO(e));
  for (var i = o.length, s = new Array(i), a = new Array(i), l = new Array(i), c = 0; c < i; ++c) {
    var u = r[c], d = o[c], p = d.length, h = dO(e.call(u, u && u.__data__, c, r)), y = h.length, b = a[c] = new Array(y), m = s[c] = new Array(y), $ = l[c] = new Array(p);
    n(u, d, b, m, $, h, t);
    for (var S = 0, E = 0, g, x; S < y; ++S)
      if (g = b[S]) {
        for (S >= E && (E = S + 1); !(x = m[E]) && ++E < y; ) ;
        g._next = x || null;
      }
  }
  return s = new yt(s, r), s._enter = a, s._exit = l, s;
}
function dO(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function fO() {
  return new yt(this._exit || this._groups.map(gv), this._parents);
}
function pO(e, t, n) {
  var r = this.enter(), o = this, i = this.exit();
  return typeof e == "function" ? (r = e(r), r && (r = r.selection())) : r = r.append(e + ""), t != null && (o = t(o), o && (o = o.selection())), n == null ? i.remove() : n(i), r && o ? r.merge(o).order() : o;
}
function hO(e) {
  for (var t = e.selection ? e.selection() : e, n = this._groups, r = t._groups, o = n.length, i = r.length, s = Math.min(o, i), a = new Array(o), l = 0; l < s; ++l)
    for (var c = n[l], u = r[l], d = c.length, p = a[l] = new Array(d), h, y = 0; y < d; ++y)
      (h = c[y] || u[y]) && (p[y] = h);
  for (; l < o; ++l)
    a[l] = n[l];
  return new yt(a, this._parents);
}
function vO() {
  for (var e = this._groups, t = -1, n = e.length; ++t < n; )
    for (var r = e[t], o = r.length - 1, i = r[o], s; --o >= 0; )
      (s = r[o]) && (i && s.compareDocumentPosition(i) ^ 4 && i.parentNode.insertBefore(s, i), i = s);
  return this;
}
function gO(e) {
  e || (e = mO);
  function t(d, p) {
    return d && p ? e(d.__data__, p.__data__) : !d - !p;
  }
  for (var n = this._groups, r = n.length, o = new Array(r), i = 0; i < r; ++i) {
    for (var s = n[i], a = s.length, l = o[i] = new Array(a), c, u = 0; u < a; ++u)
      (c = s[u]) && (l[u] = c);
    l.sort(t);
  }
  return new yt(o, this._parents).order();
}
function mO(e, t) {
  return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function yO() {
  var e = arguments[0];
  return arguments[0] = this, e.apply(null, arguments), this;
}
function wO() {
  return Array.from(this);
}
function bO() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var r = e[t], o = 0, i = r.length; o < i; ++o) {
      var s = r[o];
      if (s) return s;
    }
  return null;
}
function kO() {
  let e = 0;
  for (const t of this) ++e;
  return e;
}
function _O() {
  return !this.node();
}
function $O(e) {
  for (var t = this._groups, n = 0, r = t.length; n < r; ++n)
    for (var o = t[n], i = 0, s = o.length, a; i < s; ++i)
      (a = o[i]) && e.call(a, a.__data__, i, o);
  return this;
}
function EO(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function xO(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function CO(e, t) {
  return function() {
    this.setAttribute(e, t);
  };
}
function SO(e, t) {
  return function() {
    this.setAttributeNS(e.space, e.local, t);
  };
}
function NO(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttribute(e) : this.setAttribute(e, n);
  };
}
function IO(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttributeNS(e.space, e.local) : this.setAttributeNS(e.space, e.local, n);
  };
}
function TO(e, t) {
  var n = os(e);
  if (arguments.length < 2) {
    var r = this.node();
    return n.local ? r.getAttributeNS(n.space, n.local) : r.getAttribute(n);
  }
  return this.each((t == null ? n.local ? xO : EO : typeof t == "function" ? n.local ? IO : NO : n.local ? SO : CO)(n, t));
}
function mv(e) {
  return e.ownerDocument && e.ownerDocument.defaultView || e.document && e || e.defaultView;
}
function MO(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function OO(e, t, n) {
  return function() {
    this.style.setProperty(e, t, n);
  };
}
function AO(e, t, n) {
  return function() {
    var r = t.apply(this, arguments);
    r == null ? this.style.removeProperty(e) : this.style.setProperty(e, r, n);
  };
}
function RO(e, t, n) {
  return arguments.length > 1 ? this.each((t == null ? MO : typeof t == "function" ? AO : OO)(e, t, n ?? "")) : lo(this.node(), e);
}
function lo(e, t) {
  return e.style.getPropertyValue(t) || mv(e).getComputedStyle(e, null).getPropertyValue(t);
}
function DO(e) {
  return function() {
    delete this[e];
  };
}
function PO(e, t) {
  return function() {
    this[e] = t;
  };
}
function LO(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? delete this[e] : this[e] = n;
  };
}
function BO(e, t) {
  return arguments.length > 1 ? this.each((t == null ? DO : typeof t == "function" ? LO : PO)(e, t)) : this.node()[e];
}
function yv(e) {
  return e.trim().split(/^|\s+/);
}
function du(e) {
  return e.classList || new wv(e);
}
function wv(e) {
  this._node = e, this._names = yv(e.getAttribute("class") || "");
}
wv.prototype = {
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
function bv(e, t) {
  for (var n = du(e), r = -1, o = t.length; ++r < o; ) n.add(t[r]);
}
function kv(e, t) {
  for (var n = du(e), r = -1, o = t.length; ++r < o; ) n.remove(t[r]);
}
function VO(e) {
  return function() {
    bv(this, e);
  };
}
function zO(e) {
  return function() {
    kv(this, e);
  };
}
function FO(e, t) {
  return function() {
    (t.apply(this, arguments) ? bv : kv)(this, e);
  };
}
function HO(e, t) {
  var n = yv(e + "");
  if (arguments.length < 2) {
    for (var r = du(this.node()), o = -1, i = n.length; ++o < i; ) if (!r.contains(n[o])) return !1;
    return !0;
  }
  return this.each((typeof t == "function" ? FO : t ? VO : zO)(n, t));
}
function UO() {
  this.textContent = "";
}
function qO(e) {
  return function() {
    this.textContent = e;
  };
}
function WO(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.textContent = t ?? "";
  };
}
function jO(e) {
  return arguments.length ? this.each(e == null ? UO : (typeof e == "function" ? WO : qO)(e)) : this.node().textContent;
}
function GO() {
  this.innerHTML = "";
}
function YO(e) {
  return function() {
    this.innerHTML = e;
  };
}
function XO(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.innerHTML = t ?? "";
  };
}
function KO(e) {
  return arguments.length ? this.each(e == null ? GO : (typeof e == "function" ? XO : YO)(e)) : this.node().innerHTML;
}
function ZO() {
  this.nextSibling && this.parentNode.appendChild(this);
}
function JO() {
  return this.each(ZO);
}
function QO() {
  this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function eA() {
  return this.each(QO);
}
function tA(e) {
  var t = typeof e == "function" ? e : fv(e);
  return this.select(function() {
    return this.appendChild(t.apply(this, arguments));
  });
}
function nA() {
  return null;
}
function oA(e, t) {
  var n = typeof e == "function" ? e : fv(e), r = t == null ? nA : typeof t == "function" ? t : cu(t);
  return this.select(function() {
    return this.insertBefore(n.apply(this, arguments), r.apply(this, arguments) || null);
  });
}
function rA() {
  var e = this.parentNode;
  e && e.removeChild(this);
}
function iA() {
  return this.each(rA);
}
function sA() {
  var e = this.cloneNode(!1), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function aA() {
  var e = this.cloneNode(!0), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function lA(e) {
  return this.select(e ? aA : sA);
}
function uA(e) {
  return arguments.length ? this.property("__data__", e) : this.node().__data__;
}
function cA(e) {
  return function(t) {
    e.call(this, t, this.__data__);
  };
}
function dA(e) {
  return e.trim().split(/^|\s+/).map(function(t) {
    var n = "", r = t.indexOf(".");
    return r >= 0 && (n = t.slice(r + 1), t = t.slice(0, r)), { type: t, name: n };
  });
}
function fA(e) {
  return function() {
    var t = this.__on;
    if (t) {
      for (var n = 0, r = -1, o = t.length, i; n < o; ++n)
        i = t[n], (!e.type || i.type === e.type) && i.name === e.name ? this.removeEventListener(i.type, i.listener, i.options) : t[++r] = i;
      ++r ? t.length = r : delete this.__on;
    }
  };
}
function pA(e, t, n) {
  return function() {
    var r = this.__on, o, i = cA(t);
    if (r) {
      for (var s = 0, a = r.length; s < a; ++s)
        if ((o = r[s]).type === e.type && o.name === e.name) {
          this.removeEventListener(o.type, o.listener, o.options), this.addEventListener(o.type, o.listener = i, o.options = n), o.value = t;
          return;
        }
    }
    this.addEventListener(e.type, i, n), o = { type: e.type, name: e.name, value: t, listener: i, options: n }, r ? r.push(o) : this.__on = [o];
  };
}
function hA(e, t, n) {
  var r = dA(e + ""), o, i = r.length, s;
  if (arguments.length < 2) {
    var a = this.node().__on;
    if (a) {
      for (var l = 0, c = a.length, u; l < c; ++l)
        for (o = 0, u = a[l]; o < i; ++o)
          if ((s = r[o]).type === u.type && s.name === u.name)
            return u.value;
    }
    return;
  }
  for (a = t ? pA : fA, o = 0; o < i; ++o) this.each(a(r[o], t, n));
  return this;
}
function _v(e, t, n) {
  var r = mv(e), o = r.CustomEvent;
  typeof o == "function" ? o = new o(t, n) : (o = r.document.createEvent("Event"), n ? (o.initEvent(t, n.bubbles, n.cancelable), o.detail = n.detail) : o.initEvent(t, !1, !1)), e.dispatchEvent(o);
}
function vA(e, t) {
  return function() {
    return _v(this, e, t);
  };
}
function gA(e, t) {
  return function() {
    return _v(this, e, t.apply(this, arguments));
  };
}
function mA(e, t) {
  return this.each((typeof t == "function" ? gA : vA)(e, t));
}
function* yA() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var r = e[t], o = 0, i = r.length, s; o < i; ++o)
      (s = r[o]) && (yield s);
}
var $v = [null];
function yt(e, t) {
  this._groups = e, this._parents = t;
}
function fr() {
  return new yt([[document.documentElement]], $v);
}
function wA() {
  return this;
}
yt.prototype = fr.prototype = {
  constructor: yt,
  select: WM,
  selectAll: XM,
  selectChild: QM,
  selectChildren: oO,
  filter: rO,
  data: cO,
  enter: iO,
  exit: fO,
  join: pO,
  merge: hO,
  selection: wA,
  order: vO,
  sort: gO,
  call: yO,
  nodes: wO,
  node: bO,
  size: kO,
  empty: _O,
  each: $O,
  attr: TO,
  style: RO,
  property: BO,
  classed: HO,
  text: jO,
  html: KO,
  raise: JO,
  lower: eA,
  append: tA,
  insert: oA,
  remove: iA,
  clone: lA,
  datum: uA,
  on: hA,
  dispatch: mA,
  [Symbol.iterator]: yA
};
function wn(e) {
  return typeof e == "string" ? new yt([[document.querySelector(e)]], [document.documentElement]) : new yt([[e]], $v);
}
function bA(e) {
  let t;
  for (; t = e.sourceEvent; ) e = t;
  return e;
}
function hn(e, t) {
  if (e = bA(e), t === void 0 && (t = e.currentTarget), t) {
    var n = t.ownerSVGElement || t;
    if (n.createSVGPoint) {
      var r = n.createSVGPoint();
      return r.x = e.clientX, r.y = e.clientY, r = r.matrixTransform(t.getScreenCTM().inverse()), [r.x, r.y];
    }
    if (t.getBoundingClientRect) {
      var o = t.getBoundingClientRect();
      return [e.clientX - o.left - t.clientLeft, e.clientY - o.top - t.clientTop];
    }
  }
  return [e.pageX, e.pageY];
}
const dl = { capture: !0, passive: !1 };
function fl(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function kA(e) {
  var t = e.document.documentElement, n = wn(e).on("dragstart.drag", fl, dl);
  "onselectstart" in t ? n.on("selectstart.drag", fl, dl) : (t.__noselect = t.style.MozUserSelect, t.style.MozUserSelect = "none");
}
function _A(e, t) {
  var n = e.document.documentElement, r = wn(e).on("dragstart.drag", null);
  t && (r.on("click.drag", fl, dl), setTimeout(function() {
    r.on("click.drag", null);
  }, 0)), "onselectstart" in n ? r.on("selectstart.drag", null) : (n.style.MozUserSelect = n.__noselect, delete n.__noselect);
}
function fu(e, t, n) {
  e.prototype = t.prototype = n, n.constructor = e;
}
function Ev(e, t) {
  var n = Object.create(e.prototype);
  for (var r in t) n[r] = t[r];
  return n;
}
function pr() {
}
var nr = 0.7, Ri = 1 / nr, to = "\\s*([+-]?\\d+)\\s*", or = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", Ht = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", $A = /^#([0-9a-f]{3,8})$/, EA = new RegExp(`^rgb\\(${to},${to},${to}\\)$`), xA = new RegExp(`^rgb\\(${Ht},${Ht},${Ht}\\)$`), CA = new RegExp(`^rgba\\(${to},${to},${to},${or}\\)$`), SA = new RegExp(`^rgba\\(${Ht},${Ht},${Ht},${or}\\)$`), NA = new RegExp(`^hsl\\(${or},${Ht},${Ht}\\)$`), IA = new RegExp(`^hsla\\(${or},${Ht},${Ht},${or}\\)$`), jd = {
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
fu(pr, rr, {
  copy(e) {
    return Object.assign(new this.constructor(), this, e);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: Gd,
  // Deprecated! Use color.formatHex.
  formatHex: Gd,
  formatHex8: TA,
  formatHsl: MA,
  formatRgb: Yd,
  toString: Yd
});
function Gd() {
  return this.rgb().formatHex();
}
function TA() {
  return this.rgb().formatHex8();
}
function MA() {
  return xv(this).formatHsl();
}
function Yd() {
  return this.rgb().formatRgb();
}
function rr(e) {
  var t, n;
  return e = (e + "").trim().toLowerCase(), (t = $A.exec(e)) ? (n = t[1].length, t = parseInt(t[1], 16), n === 6 ? Xd(t) : n === 3 ? new gt(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : n === 8 ? Hr(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : n === 4 ? Hr(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = EA.exec(e)) ? new gt(t[1], t[2], t[3], 1) : (t = xA.exec(e)) ? new gt(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = CA.exec(e)) ? Hr(t[1], t[2], t[3], t[4]) : (t = SA.exec(e)) ? Hr(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = NA.exec(e)) ? Jd(t[1], t[2] / 100, t[3] / 100, 1) : (t = IA.exec(e)) ? Jd(t[1], t[2] / 100, t[3] / 100, t[4]) : jd.hasOwnProperty(e) ? Xd(jd[e]) : e === "transparent" ? new gt(NaN, NaN, NaN, 0) : null;
}
function Xd(e) {
  return new gt(e >> 16 & 255, e >> 8 & 255, e & 255, 1);
}
function Hr(e, t, n, r) {
  return r <= 0 && (e = t = n = NaN), new gt(e, t, n, r);
}
function OA(e) {
  return e instanceof pr || (e = rr(e)), e ? (e = e.rgb(), new gt(e.r, e.g, e.b, e.opacity)) : new gt();
}
function pl(e, t, n, r) {
  return arguments.length === 1 ? OA(e) : new gt(e, t, n, r ?? 1);
}
function gt(e, t, n, r) {
  this.r = +e, this.g = +t, this.b = +n, this.opacity = +r;
}
fu(gt, pl, Ev(pr, {
  brighter(e) {
    return e = e == null ? Ri : Math.pow(Ri, e), new gt(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? nr : Math.pow(nr, e), new gt(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  rgb() {
    return this;
  },
  clamp() {
    return new gt(Pn(this.r), Pn(this.g), Pn(this.b), Di(this.opacity));
  },
  displayable() {
    return -0.5 <= this.r && this.r < 255.5 && -0.5 <= this.g && this.g < 255.5 && -0.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
  },
  hex: Kd,
  // Deprecated! Use color.formatHex.
  formatHex: Kd,
  formatHex8: AA,
  formatRgb: Zd,
  toString: Zd
}));
function Kd() {
  return `#${On(this.r)}${On(this.g)}${On(this.b)}`;
}
function AA() {
  return `#${On(this.r)}${On(this.g)}${On(this.b)}${On((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function Zd() {
  const e = Di(this.opacity);
  return `${e === 1 ? "rgb(" : "rgba("}${Pn(this.r)}, ${Pn(this.g)}, ${Pn(this.b)}${e === 1 ? ")" : `, ${e})`}`;
}
function Di(e) {
  return isNaN(e) ? 1 : Math.max(0, Math.min(1, e));
}
function Pn(e) {
  return Math.max(0, Math.min(255, Math.round(e) || 0));
}
function On(e) {
  return e = Pn(e), (e < 16 ? "0" : "") + e.toString(16);
}
function Jd(e, t, n, r) {
  return r <= 0 ? e = t = n = NaN : n <= 0 || n >= 1 ? e = t = NaN : t <= 0 && (e = NaN), new St(e, t, n, r);
}
function xv(e) {
  if (e instanceof St) return new St(e.h, e.s, e.l, e.opacity);
  if (e instanceof pr || (e = rr(e)), !e) return new St();
  if (e instanceof St) return e;
  e = e.rgb();
  var t = e.r / 255, n = e.g / 255, r = e.b / 255, o = Math.min(t, n, r), i = Math.max(t, n, r), s = NaN, a = i - o, l = (i + o) / 2;
  return a ? (t === i ? s = (n - r) / a + (n < r) * 6 : n === i ? s = (r - t) / a + 2 : s = (t - n) / a + 4, a /= l < 0.5 ? i + o : 2 - i - o, s *= 60) : a = l > 0 && l < 1 ? 0 : s, new St(s, a, l, e.opacity);
}
function RA(e, t, n, r) {
  return arguments.length === 1 ? xv(e) : new St(e, t, n, r ?? 1);
}
function St(e, t, n, r) {
  this.h = +e, this.s = +t, this.l = +n, this.opacity = +r;
}
fu(St, RA, Ev(pr, {
  brighter(e) {
    return e = e == null ? Ri : Math.pow(Ri, e), new St(this.h, this.s, this.l * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? nr : Math.pow(nr, e), new St(this.h, this.s, this.l * e, this.opacity);
  },
  rgb() {
    var e = this.h % 360 + (this.h < 0) * 360, t = isNaN(e) || isNaN(this.s) ? 0 : this.s, n = this.l, r = n + (n < 0.5 ? n : 1 - n) * t, o = 2 * n - r;
    return new gt(
      Ta(e >= 240 ? e - 240 : e + 120, o, r),
      Ta(e, o, r),
      Ta(e < 120 ? e + 240 : e - 120, o, r),
      this.opacity
    );
  },
  clamp() {
    return new St(Qd(this.h), Ur(this.s), Ur(this.l), Di(this.opacity));
  },
  displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
  },
  formatHsl() {
    const e = Di(this.opacity);
    return `${e === 1 ? "hsl(" : "hsla("}${Qd(this.h)}, ${Ur(this.s) * 100}%, ${Ur(this.l) * 100}%${e === 1 ? ")" : `, ${e})`}`;
  }
}));
function Qd(e) {
  return e = (e || 0) % 360, e < 0 ? e + 360 : e;
}
function Ur(e) {
  return Math.max(0, Math.min(1, e || 0));
}
function Ta(e, t, n) {
  return (e < 60 ? t + (n - t) * e / 60 : e < 180 ? n : e < 240 ? t + (n - t) * (240 - e) / 60 : t) * 255;
}
const Cv = (e) => () => e;
function DA(e, t) {
  return function(n) {
    return e + n * t;
  };
}
function PA(e, t, n) {
  return e = Math.pow(e, n), t = Math.pow(t, n) - e, n = 1 / n, function(r) {
    return Math.pow(e + r * t, n);
  };
}
function LA(e) {
  return (e = +e) == 1 ? Sv : function(t, n) {
    return n - t ? PA(t, n, e) : Cv(isNaN(t) ? n : t);
  };
}
function Sv(e, t) {
  var n = t - e;
  return n ? DA(e, n) : Cv(isNaN(e) ? t : e);
}
const ef = (function e(t) {
  var n = LA(t);
  function r(o, i) {
    var s = n((o = pl(o)).r, (i = pl(i)).r), a = n(o.g, i.g), l = n(o.b, i.b), c = Sv(o.opacity, i.opacity);
    return function(u) {
      return o.r = s(u), o.g = a(u), o.b = l(u), o.opacity = c(u), o + "";
    };
  }
  return r.gamma = e, r;
})(1);
function gn(e, t) {
  return e = +e, t = +t, function(n) {
    return e * (1 - n) + t * n;
  };
}
var hl = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, Ma = new RegExp(hl.source, "g");
function BA(e) {
  return function() {
    return e;
  };
}
function VA(e) {
  return function(t) {
    return e(t) + "";
  };
}
function zA(e, t) {
  var n = hl.lastIndex = Ma.lastIndex = 0, r, o, i, s = -1, a = [], l = [];
  for (e = e + "", t = t + ""; (r = hl.exec(e)) && (o = Ma.exec(t)); )
    (i = o.index) > n && (i = t.slice(n, i), a[s] ? a[s] += i : a[++s] = i), (r = r[0]) === (o = o[0]) ? a[s] ? a[s] += o : a[++s] = o : (a[++s] = null, l.push({ i: s, x: gn(r, o) })), n = Ma.lastIndex;
  return n < t.length && (i = t.slice(n), a[s] ? a[s] += i : a[++s] = i), a.length < 2 ? l[0] ? VA(l[0].x) : BA(t) : (t = l.length, function(c) {
    for (var u = 0, d; u < t; ++u) a[(d = l[u]).i] = d.x(c);
    return a.join("");
  });
}
var tf = 180 / Math.PI, vl = {
  translateX: 0,
  translateY: 0,
  rotate: 0,
  skewX: 0,
  scaleX: 1,
  scaleY: 1
};
function Nv(e, t, n, r, o, i) {
  var s, a, l;
  return (s = Math.sqrt(e * e + t * t)) && (e /= s, t /= s), (l = e * n + t * r) && (n -= e * l, r -= t * l), (a = Math.sqrt(n * n + r * r)) && (n /= a, r /= a, l /= a), e * r < t * n && (e = -e, t = -t, l = -l, s = -s), {
    translateX: o,
    translateY: i,
    rotate: Math.atan2(t, e) * tf,
    skewX: Math.atan(l) * tf,
    scaleX: s,
    scaleY: a
  };
}
var qr;
function FA(e) {
  const t = new (typeof DOMMatrix == "function" ? DOMMatrix : WebKitCSSMatrix)(e + "");
  return t.isIdentity ? vl : Nv(t.a, t.b, t.c, t.d, t.e, t.f);
}
function HA(e) {
  return e == null || (qr || (qr = document.createElementNS("http://www.w3.org/2000/svg", "g")), qr.setAttribute("transform", e), !(e = qr.transform.baseVal.consolidate())) ? vl : (e = e.matrix, Nv(e.a, e.b, e.c, e.d, e.e, e.f));
}
function Iv(e, t, n, r) {
  function o(c) {
    return c.length ? c.pop() + " " : "";
  }
  function i(c, u, d, p, h, y) {
    if (c !== d || u !== p) {
      var b = h.push("translate(", null, t, null, n);
      y.push({ i: b - 4, x: gn(c, d) }, { i: b - 2, x: gn(u, p) });
    } else (d || p) && h.push("translate(" + d + t + p + n);
  }
  function s(c, u, d, p) {
    c !== u ? (c - u > 180 ? u += 360 : u - c > 180 && (c += 360), p.push({ i: d.push(o(d) + "rotate(", null, r) - 2, x: gn(c, u) })) : u && d.push(o(d) + "rotate(" + u + r);
  }
  function a(c, u, d, p) {
    c !== u ? p.push({ i: d.push(o(d) + "skewX(", null, r) - 2, x: gn(c, u) }) : u && d.push(o(d) + "skewX(" + u + r);
  }
  function l(c, u, d, p, h, y) {
    if (c !== d || u !== p) {
      var b = h.push(o(h) + "scale(", null, ",", null, ")");
      y.push({ i: b - 4, x: gn(c, d) }, { i: b - 2, x: gn(u, p) });
    } else (d !== 1 || p !== 1) && h.push(o(h) + "scale(" + d + "," + p + ")");
  }
  return function(c, u) {
    var d = [], p = [];
    return c = e(c), u = e(u), i(c.translateX, c.translateY, u.translateX, u.translateY, d, p), s(c.rotate, u.rotate, d, p), a(c.skewX, u.skewX, d, p), l(c.scaleX, c.scaleY, u.scaleX, u.scaleY, d, p), c = u = null, function(h) {
      for (var y = -1, b = p.length, m; ++y < b; ) d[(m = p[y]).i] = m.x(h);
      return d.join("");
    };
  };
}
var UA = Iv(FA, "px, ", "px)", "deg)"), qA = Iv(HA, ", ", ")", ")"), WA = 1e-12;
function nf(e) {
  return ((e = Math.exp(e)) + 1 / e) / 2;
}
function jA(e) {
  return ((e = Math.exp(e)) - 1 / e) / 2;
}
function GA(e) {
  return ((e = Math.exp(2 * e)) - 1) / (e + 1);
}
const YA = (function e(t, n, r) {
  function o(i, s) {
    var a = i[0], l = i[1], c = i[2], u = s[0], d = s[1], p = s[2], h = u - a, y = d - l, b = h * h + y * y, m, $;
    if (b < WA)
      $ = Math.log(p / c) / t, m = function(B) {
        return [
          a + B * h,
          l + B * y,
          c * Math.exp(t * B * $)
        ];
      };
    else {
      var S = Math.sqrt(b), E = (p * p - c * c + r * b) / (2 * c * n * S), g = (p * p - c * c - r * b) / (2 * p * n * S), x = Math.log(Math.sqrt(E * E + 1) - E), k = Math.log(Math.sqrt(g * g + 1) - g);
      $ = (k - x) / t, m = function(B) {
        var O = B * $, A = nf(x), R = c / (n * S) * (A * GA(t * O + x) - jA(x));
        return [
          a + R * h,
          l + R * y,
          c * A / nf(t * O + x)
        ];
      };
    }
    return m.duration = $ * 1e3 * t / Math.SQRT2, m;
  }
  return o.rho = function(i) {
    var s = Math.max(1e-3, +i), a = s * s, l = a * a;
    return e(s, a, l);
  }, o;
})(Math.SQRT2, 2, 4);
var uo = 0, Oo = 0, xo = 0, Tv = 1e3, Pi, Ao, Li = 0, Fn = 0, rs = 0, ir = typeof performance == "object" && performance.now ? performance : Date, Mv = typeof window == "object" && window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : function(e) {
  setTimeout(e, 17);
};
function pu() {
  return Fn || (Mv(XA), Fn = ir.now() + rs);
}
function XA() {
  Fn = 0;
}
function Bi() {
  this._call = this._time = this._next = null;
}
Bi.prototype = Ov.prototype = {
  constructor: Bi,
  restart: function(e, t, n) {
    if (typeof e != "function") throw new TypeError("callback is not a function");
    n = (n == null ? pu() : +n) + (t == null ? 0 : +t), !this._next && Ao !== this && (Ao ? Ao._next = this : Pi = this, Ao = this), this._call = e, this._time = n, gl();
  },
  stop: function() {
    this._call && (this._call = null, this._time = 1 / 0, gl());
  }
};
function Ov(e, t, n) {
  var r = new Bi();
  return r.restart(e, t, n), r;
}
function KA() {
  pu(), ++uo;
  for (var e = Pi, t; e; )
    (t = Fn - e._time) >= 0 && e._call.call(void 0, t), e = e._next;
  --uo;
}
function of() {
  Fn = (Li = ir.now()) + rs, uo = Oo = 0;
  try {
    KA();
  } finally {
    uo = 0, JA(), Fn = 0;
  }
}
function ZA() {
  var e = ir.now(), t = e - Li;
  t > Tv && (rs -= t, Li = e);
}
function JA() {
  for (var e, t = Pi, n, r = 1 / 0; t; )
    t._call ? (r > t._time && (r = t._time), e = t, t = t._next) : (n = t._next, t._next = null, t = e ? e._next = n : Pi = n);
  Ao = e, gl(r);
}
function gl(e) {
  if (!uo) {
    Oo && (Oo = clearTimeout(Oo));
    var t = e - Fn;
    t > 24 ? (e < 1 / 0 && (Oo = setTimeout(of, e - ir.now() - rs)), xo && (xo = clearInterval(xo))) : (xo || (Li = ir.now(), xo = setInterval(ZA, Tv)), uo = 1, Mv(of));
  }
}
function rf(e, t, n) {
  var r = new Bi();
  return t = t == null ? 0 : +t, r.restart((o) => {
    r.stop(), e(o + t);
  }, t, n), r;
}
var QA = uu("start", "end", "cancel", "interrupt"), eR = [], Av = 0, sf = 1, ml = 2, ri = 3, af = 4, yl = 5, ii = 6;
function is(e, t, n, r, o, i) {
  var s = e.__transition;
  if (!s) e.__transition = {};
  else if (n in s) return;
  tR(e, n, {
    name: t,
    index: r,
    // For context during callback.
    group: o,
    // For context during callback.
    on: QA,
    tween: eR,
    time: i.time,
    delay: i.delay,
    duration: i.duration,
    ease: i.ease,
    timer: null,
    state: Av
  });
}
function hu(e, t) {
  var n = Ot(e, t);
  if (n.state > Av) throw new Error("too late; already scheduled");
  return n;
}
function jt(e, t) {
  var n = Ot(e, t);
  if (n.state > ri) throw new Error("too late; already running");
  return n;
}
function Ot(e, t) {
  var n = e.__transition;
  if (!n || !(n = n[t])) throw new Error("transition not found");
  return n;
}
function tR(e, t, n) {
  var r = e.__transition, o;
  r[t] = n, n.timer = Ov(i, 0, n.time);
  function i(c) {
    n.state = sf, n.timer.restart(s, n.delay, n.time), n.delay <= c && s(c - n.delay);
  }
  function s(c) {
    var u, d, p, h;
    if (n.state !== sf) return l();
    for (u in r)
      if (h = r[u], h.name === n.name) {
        if (h.state === ri) return rf(s);
        h.state === af ? (h.state = ii, h.timer.stop(), h.on.call("interrupt", e, e.__data__, h.index, h.group), delete r[u]) : +u < t && (h.state = ii, h.timer.stop(), h.on.call("cancel", e, e.__data__, h.index, h.group), delete r[u]);
      }
    if (rf(function() {
      n.state === ri && (n.state = af, n.timer.restart(a, n.delay, n.time), a(c));
    }), n.state = ml, n.on.call("start", e, e.__data__, n.index, n.group), n.state === ml) {
      for (n.state = ri, o = new Array(p = n.tween.length), u = 0, d = -1; u < p; ++u)
        (h = n.tween[u].value.call(e, e.__data__, n.index, n.group)) && (o[++d] = h);
      o.length = d + 1;
    }
  }
  function a(c) {
    for (var u = c < n.duration ? n.ease.call(null, c / n.duration) : (n.timer.restart(l), n.state = yl, 1), d = -1, p = o.length; ++d < p; )
      o[d].call(e, u);
    n.state === yl && (n.on.call("end", e, e.__data__, n.index, n.group), l());
  }
  function l() {
    n.state = ii, n.timer.stop(), delete r[t];
    for (var c in r) return;
    delete e.__transition;
  }
}
function si(e, t) {
  var n = e.__transition, r, o, i = !0, s;
  if (n) {
    t = t == null ? null : t + "";
    for (s in n) {
      if ((r = n[s]).name !== t) {
        i = !1;
        continue;
      }
      o = r.state > ml && r.state < yl, r.state = ii, r.timer.stop(), r.on.call(o ? "interrupt" : "cancel", e, e.__data__, r.index, r.group), delete n[s];
    }
    i && delete e.__transition;
  }
}
function nR(e) {
  return this.each(function() {
    si(this, e);
  });
}
function oR(e, t) {
  var n, r;
  return function() {
    var o = jt(this, e), i = o.tween;
    if (i !== n) {
      r = n = i;
      for (var s = 0, a = r.length; s < a; ++s)
        if (r[s].name === t) {
          r = r.slice(), r.splice(s, 1);
          break;
        }
    }
    o.tween = r;
  };
}
function rR(e, t, n) {
  var r, o;
  if (typeof n != "function") throw new Error();
  return function() {
    var i = jt(this, e), s = i.tween;
    if (s !== r) {
      o = (r = s).slice();
      for (var a = { name: t, value: n }, l = 0, c = o.length; l < c; ++l)
        if (o[l].name === t) {
          o[l] = a;
          break;
        }
      l === c && o.push(a);
    }
    i.tween = o;
  };
}
function iR(e, t) {
  var n = this._id;
  if (e += "", arguments.length < 2) {
    for (var r = Ot(this.node(), n).tween, o = 0, i = r.length, s; o < i; ++o)
      if ((s = r[o]).name === e)
        return s.value;
    return null;
  }
  return this.each((t == null ? oR : rR)(n, e, t));
}
function vu(e, t, n) {
  var r = e._id;
  return e.each(function() {
    var o = jt(this, r);
    (o.value || (o.value = {}))[t] = n.apply(this, arguments);
  }), function(o) {
    return Ot(o, r).value[t];
  };
}
function Rv(e, t) {
  var n;
  return (typeof t == "number" ? gn : t instanceof rr ? ef : (n = rr(t)) ? (t = n, ef) : zA)(e, t);
}
function sR(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function aR(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function lR(e, t, n) {
  var r, o = n + "", i;
  return function() {
    var s = this.getAttribute(e);
    return s === o ? null : s === r ? i : i = t(r = s, n);
  };
}
function uR(e, t, n) {
  var r, o = n + "", i;
  return function() {
    var s = this.getAttributeNS(e.space, e.local);
    return s === o ? null : s === r ? i : i = t(r = s, n);
  };
}
function cR(e, t, n) {
  var r, o, i;
  return function() {
    var s, a = n(this), l;
    return a == null ? void this.removeAttribute(e) : (s = this.getAttribute(e), l = a + "", s === l ? null : s === r && l === o ? i : (o = l, i = t(r = s, a)));
  };
}
function dR(e, t, n) {
  var r, o, i;
  return function() {
    var s, a = n(this), l;
    return a == null ? void this.removeAttributeNS(e.space, e.local) : (s = this.getAttributeNS(e.space, e.local), l = a + "", s === l ? null : s === r && l === o ? i : (o = l, i = t(r = s, a)));
  };
}
function fR(e, t) {
  var n = os(e), r = n === "transform" ? qA : Rv;
  return this.attrTween(e, typeof t == "function" ? (n.local ? dR : cR)(n, r, vu(this, "attr." + e, t)) : t == null ? (n.local ? aR : sR)(n) : (n.local ? uR : lR)(n, r, t));
}
function pR(e, t) {
  return function(n) {
    this.setAttribute(e, t.call(this, n));
  };
}
function hR(e, t) {
  return function(n) {
    this.setAttributeNS(e.space, e.local, t.call(this, n));
  };
}
function vR(e, t) {
  var n, r;
  function o() {
    var i = t.apply(this, arguments);
    return i !== r && (n = (r = i) && hR(e, i)), n;
  }
  return o._value = t, o;
}
function gR(e, t) {
  var n, r;
  function o() {
    var i = t.apply(this, arguments);
    return i !== r && (n = (r = i) && pR(e, i)), n;
  }
  return o._value = t, o;
}
function mR(e, t) {
  var n = "attr." + e;
  if (arguments.length < 2) return (n = this.tween(n)) && n._value;
  if (t == null) return this.tween(n, null);
  if (typeof t != "function") throw new Error();
  var r = os(e);
  return this.tween(n, (r.local ? vR : gR)(r, t));
}
function yR(e, t) {
  return function() {
    hu(this, e).delay = +t.apply(this, arguments);
  };
}
function wR(e, t) {
  return t = +t, function() {
    hu(this, e).delay = t;
  };
}
function bR(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? yR : wR)(t, e)) : Ot(this.node(), t).delay;
}
function kR(e, t) {
  return function() {
    jt(this, e).duration = +t.apply(this, arguments);
  };
}
function _R(e, t) {
  return t = +t, function() {
    jt(this, e).duration = t;
  };
}
function $R(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? kR : _R)(t, e)) : Ot(this.node(), t).duration;
}
function ER(e, t) {
  if (typeof t != "function") throw new Error();
  return function() {
    jt(this, e).ease = t;
  };
}
function xR(e) {
  var t = this._id;
  return arguments.length ? this.each(ER(t, e)) : Ot(this.node(), t).ease;
}
function CR(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    if (typeof n != "function") throw new Error();
    jt(this, e).ease = n;
  };
}
function SR(e) {
  if (typeof e != "function") throw new Error();
  return this.each(CR(this._id, e));
}
function NR(e) {
  typeof e != "function" && (e = hv(e));
  for (var t = this._groups, n = t.length, r = new Array(n), o = 0; o < n; ++o)
    for (var i = t[o], s = i.length, a = r[o] = [], l, c = 0; c < s; ++c)
      (l = i[c]) && e.call(l, l.__data__, c, i) && a.push(l);
  return new sn(r, this._parents, this._name, this._id);
}
function IR(e) {
  if (e._id !== this._id) throw new Error();
  for (var t = this._groups, n = e._groups, r = t.length, o = n.length, i = Math.min(r, o), s = new Array(r), a = 0; a < i; ++a)
    for (var l = t[a], c = n[a], u = l.length, d = s[a] = new Array(u), p, h = 0; h < u; ++h)
      (p = l[h] || c[h]) && (d[h] = p);
  for (; a < r; ++a)
    s[a] = t[a];
  return new sn(s, this._parents, this._name, this._id);
}
function TR(e) {
  return (e + "").trim().split(/^|\s+/).every(function(t) {
    var n = t.indexOf(".");
    return n >= 0 && (t = t.slice(0, n)), !t || t === "start";
  });
}
function MR(e, t, n) {
  var r, o, i = TR(t) ? hu : jt;
  return function() {
    var s = i(this, e), a = s.on;
    a !== r && (o = (r = a).copy()).on(t, n), s.on = o;
  };
}
function OR(e, t) {
  var n = this._id;
  return arguments.length < 2 ? Ot(this.node(), n).on.on(e) : this.each(MR(n, e, t));
}
function AR(e) {
  return function() {
    var t = this.parentNode;
    for (var n in this.__transition) if (+n !== e) return;
    t && t.removeChild(this);
  };
}
function RR() {
  return this.on("end.remove", AR(this._id));
}
function DR(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = cu(e));
  for (var r = this._groups, o = r.length, i = new Array(o), s = 0; s < o; ++s)
    for (var a = r[s], l = a.length, c = i[s] = new Array(l), u, d, p = 0; p < l; ++p)
      (u = a[p]) && (d = e.call(u, u.__data__, p, a)) && ("__data__" in u && (d.__data__ = u.__data__), c[p] = d, is(c[p], t, n, p, c, Ot(u, n)));
  return new sn(i, this._parents, t, n);
}
function PR(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = pv(e));
  for (var r = this._groups, o = r.length, i = [], s = [], a = 0; a < o; ++a)
    for (var l = r[a], c = l.length, u, d = 0; d < c; ++d)
      if (u = l[d]) {
        for (var p = e.call(u, u.__data__, d, l), h, y = Ot(u, n), b = 0, m = p.length; b < m; ++b)
          (h = p[b]) && is(h, t, n, b, p, y);
        i.push(p), s.push(u);
      }
  return new sn(i, s, t, n);
}
var LR = fr.prototype.constructor;
function BR() {
  return new LR(this._groups, this._parents);
}
function VR(e, t) {
  var n, r, o;
  return function() {
    var i = lo(this, e), s = (this.style.removeProperty(e), lo(this, e));
    return i === s ? null : i === n && s === r ? o : o = t(n = i, r = s);
  };
}
function Dv(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function zR(e, t, n) {
  var r, o = n + "", i;
  return function() {
    var s = lo(this, e);
    return s === o ? null : s === r ? i : i = t(r = s, n);
  };
}
function FR(e, t, n) {
  var r, o, i;
  return function() {
    var s = lo(this, e), a = n(this), l = a + "";
    return a == null && (l = a = (this.style.removeProperty(e), lo(this, e))), s === l ? null : s === r && l === o ? i : (o = l, i = t(r = s, a));
  };
}
function HR(e, t) {
  var n, r, o, i = "style." + t, s = "end." + i, a;
  return function() {
    var l = jt(this, e), c = l.on, u = l.value[i] == null ? a || (a = Dv(t)) : void 0;
    (c !== n || o !== u) && (r = (n = c).copy()).on(s, o = u), l.on = r;
  };
}
function UR(e, t, n) {
  var r = (e += "") == "transform" ? UA : Rv;
  return t == null ? this.styleTween(e, VR(e, r)).on("end.style." + e, Dv(e)) : typeof t == "function" ? this.styleTween(e, FR(e, r, vu(this, "style." + e, t))).each(HR(this._id, e)) : this.styleTween(e, zR(e, r, t), n).on("end.style." + e, null);
}
function qR(e, t, n) {
  return function(r) {
    this.style.setProperty(e, t.call(this, r), n);
  };
}
function WR(e, t, n) {
  var r, o;
  function i() {
    var s = t.apply(this, arguments);
    return s !== o && (r = (o = s) && qR(e, s, n)), r;
  }
  return i._value = t, i;
}
function jR(e, t, n) {
  var r = "style." + (e += "");
  if (arguments.length < 2) return (r = this.tween(r)) && r._value;
  if (t == null) return this.tween(r, null);
  if (typeof t != "function") throw new Error();
  return this.tween(r, WR(e, t, n ?? ""));
}
function GR(e) {
  return function() {
    this.textContent = e;
  };
}
function YR(e) {
  return function() {
    var t = e(this);
    this.textContent = t ?? "";
  };
}
function XR(e) {
  return this.tween("text", typeof e == "function" ? YR(vu(this, "text", e)) : GR(e == null ? "" : e + ""));
}
function KR(e) {
  return function(t) {
    this.textContent = e.call(this, t);
  };
}
function ZR(e) {
  var t, n;
  function r() {
    var o = e.apply(this, arguments);
    return o !== n && (t = (n = o) && KR(o)), t;
  }
  return r._value = e, r;
}
function JR(e) {
  var t = "text";
  if (arguments.length < 1) return (t = this.tween(t)) && t._value;
  if (e == null) return this.tween(t, null);
  if (typeof e != "function") throw new Error();
  return this.tween(t, ZR(e));
}
function QR() {
  for (var e = this._name, t = this._id, n = Pv(), r = this._groups, o = r.length, i = 0; i < o; ++i)
    for (var s = r[i], a = s.length, l, c = 0; c < a; ++c)
      if (l = s[c]) {
        var u = Ot(l, t);
        is(l, e, n, c, s, {
          time: u.time + u.delay + u.duration,
          delay: 0,
          duration: u.duration,
          ease: u.ease
        });
      }
  return new sn(r, this._parents, e, n);
}
function eD() {
  var e, t, n = this, r = n._id, o = n.size();
  return new Promise(function(i, s) {
    var a = { value: s }, l = { value: function() {
      --o === 0 && i();
    } };
    n.each(function() {
      var c = jt(this, r), u = c.on;
      u !== e && (t = (e = u).copy(), t._.cancel.push(a), t._.interrupt.push(a), t._.end.push(l)), c.on = t;
    }), o === 0 && i();
  });
}
var tD = 0;
function sn(e, t, n, r) {
  this._groups = e, this._parents = t, this._name = n, this._id = r;
}
function Pv() {
  return ++tD;
}
var Xt = fr.prototype;
sn.prototype = {
  constructor: sn,
  select: DR,
  selectAll: PR,
  selectChild: Xt.selectChild,
  selectChildren: Xt.selectChildren,
  filter: NR,
  merge: IR,
  selection: BR,
  transition: QR,
  call: Xt.call,
  nodes: Xt.nodes,
  node: Xt.node,
  size: Xt.size,
  empty: Xt.empty,
  each: Xt.each,
  on: OR,
  attr: fR,
  attrTween: mR,
  style: UR,
  styleTween: jR,
  text: XR,
  textTween: JR,
  remove: RR,
  tween: iR,
  delay: bR,
  duration: $R,
  ease: xR,
  easeVarying: SR,
  end: eD,
  [Symbol.iterator]: Xt[Symbol.iterator]
};
function nD(e) {
  return ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
}
var oD = {
  time: null,
  // Set on use.
  delay: 0,
  duration: 250,
  ease: nD
};
function rD(e, t) {
  for (var n; !(n = e.__transition) || !(n = n[t]); )
    if (!(e = e.parentNode))
      throw new Error(`transition ${t} not found`);
  return n;
}
function iD(e) {
  var t, n;
  e instanceof sn ? (t = e._id, e = e._name) : (t = Pv(), (n = oD).time = pu(), e = e == null ? null : e + "");
  for (var r = this._groups, o = r.length, i = 0; i < o; ++i)
    for (var s = r[i], a = s.length, l, c = 0; c < a; ++c)
      (l = s[c]) && is(l, e, t, c, s, n || rD(l, t));
  return new sn(r, this._parents, e, t);
}
fr.prototype.interrupt = nR;
fr.prototype.transition = iD;
const Wr = (e) => () => e;
function sD(e, {
  sourceEvent: t,
  target: n,
  transform: r,
  dispatch: o
}) {
  Object.defineProperties(this, {
    type: { value: e, enumerable: !0, configurable: !0 },
    sourceEvent: { value: t, enumerable: !0, configurable: !0 },
    target: { value: n, enumerable: !0, configurable: !0 },
    transform: { value: r, enumerable: !0, configurable: !0 },
    _: { value: o }
  });
}
function Qt(e, t, n) {
  this.k = e, this.x = t, this.y = n;
}
Qt.prototype = {
  constructor: Qt,
  scale: function(e) {
    return e === 1 ? this : new Qt(this.k * e, this.x, this.y);
  },
  translate: function(e, t) {
    return e === 0 & t === 0 ? this : new Qt(this.k, this.x + this.k * e, this.y + this.k * t);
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
var gu = new Qt(1, 0, 0);
Qt.prototype;
function Oa(e) {
  e.stopImmediatePropagation();
}
function Co(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function aD(e) {
  return (!e.ctrlKey || e.type === "wheel") && !e.button;
}
function lD() {
  var e = this;
  return e instanceof SVGElement ? (e = e.ownerSVGElement || e, e.hasAttribute("viewBox") ? (e = e.viewBox.baseVal, [[e.x, e.y], [e.x + e.width, e.y + e.height]]) : [[0, 0], [e.width.baseVal.value, e.height.baseVal.value]]) : [[0, 0], [e.clientWidth, e.clientHeight]];
}
function lf() {
  return this.__zoom || gu;
}
function uD(e) {
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * (e.ctrlKey ? 10 : 1);
}
function cD() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function dD(e, t, n) {
  var r = e.invertX(t[0][0]) - n[0][0], o = e.invertX(t[1][0]) - n[1][0], i = e.invertY(t[0][1]) - n[0][1], s = e.invertY(t[1][1]) - n[1][1];
  return e.translate(
    o > r ? (r + o) / 2 : Math.min(0, r) || Math.max(0, o),
    s > i ? (i + s) / 2 : Math.min(0, i) || Math.max(0, s)
  );
}
function fD() {
  var e = aD, t = lD, n = dD, r = uD, o = cD, i = [0, 1 / 0], s = [[-1 / 0, -1 / 0], [1 / 0, 1 / 0]], a = 250, l = YA, c = uu("start", "zoom", "end"), u, d, p, h = 500, y = 150, b = 0, m = 10;
  function $(_) {
    _.property("__zoom", lf).on("wheel.zoom", O, { passive: !1 }).on("mousedown.zoom", A).on("dblclick.zoom", R).filter(o).on("touchstart.zoom", D).on("touchmove.zoom", T).on("touchend.zoom touchcancel.zoom", H).style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  $.transform = function(_, I, C, L) {
    var V = _.selection ? _.selection() : _;
    V.property("__zoom", lf), _ !== V ? x(_, I, C, L) : V.interrupt().each(function() {
      k(this, arguments).event(L).start().zoom(null, typeof I == "function" ? I.apply(this, arguments) : I).end();
    });
  }, $.scaleBy = function(_, I, C, L) {
    $.scaleTo(_, function() {
      var V = this.__zoom.k, q = typeof I == "function" ? I.apply(this, arguments) : I;
      return V * q;
    }, C, L);
  }, $.scaleTo = function(_, I, C, L) {
    $.transform(_, function() {
      var V = t.apply(this, arguments), q = this.__zoom, J = C == null ? g(V) : typeof C == "function" ? C.apply(this, arguments) : C, ie = q.invert(J), fe = typeof I == "function" ? I.apply(this, arguments) : I;
      return n(E(S(q, fe), J, ie), V, s);
    }, C, L);
  }, $.translateBy = function(_, I, C, L) {
    $.transform(_, function() {
      return n(this.__zoom.translate(
        typeof I == "function" ? I.apply(this, arguments) : I,
        typeof C == "function" ? C.apply(this, arguments) : C
      ), t.apply(this, arguments), s);
    }, null, L);
  }, $.translateTo = function(_, I, C, L, V) {
    $.transform(_, function() {
      var q = t.apply(this, arguments), J = this.__zoom, ie = L == null ? g(q) : typeof L == "function" ? L.apply(this, arguments) : L;
      return n(gu.translate(ie[0], ie[1]).scale(J.k).translate(
        typeof I == "function" ? -I.apply(this, arguments) : -I,
        typeof C == "function" ? -C.apply(this, arguments) : -C
      ), q, s);
    }, L, V);
  };
  function S(_, I) {
    return I = Math.max(i[0], Math.min(i[1], I)), I === _.k ? _ : new Qt(I, _.x, _.y);
  }
  function E(_, I, C) {
    var L = I[0] - C[0] * _.k, V = I[1] - C[1] * _.k;
    return L === _.x && V === _.y ? _ : new Qt(_.k, L, V);
  }
  function g(_) {
    return [(+_[0][0] + +_[1][0]) / 2, (+_[0][1] + +_[1][1]) / 2];
  }
  function x(_, I, C, L) {
    _.on("start.zoom", function() {
      k(this, arguments).event(L).start();
    }).on("interrupt.zoom end.zoom", function() {
      k(this, arguments).event(L).end();
    }).tween("zoom", function() {
      var V = this, q = arguments, J = k(V, q).event(L), ie = t.apply(V, q), fe = C == null ? g(ie) : typeof C == "function" ? C.apply(V, q) : C, Z = Math.max(ie[1][0] - ie[0][0], ie[1][1] - ie[0][1]), ee = V.__zoom, te = typeof I == "function" ? I.apply(V, q) : I, Y = l(ee.invert(fe).concat(Z / ee.k), te.invert(fe).concat(Z / te.k));
      return function(G) {
        if (G === 1) G = te;
        else {
          var U = Y(G), le = Z / U[2];
          G = new Qt(le, fe[0] - U[0] * le, fe[1] - U[1] * le);
        }
        J.zoom(null, G);
      };
    });
  }
  function k(_, I, C) {
    return !C && _.__zooming || new B(_, I);
  }
  function B(_, I) {
    this.that = _, this.args = I, this.active = 0, this.sourceEvent = null, this.extent = t.apply(_, I), this.taps = 0;
  }
  B.prototype = {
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
      var I = wn(this.that).datum();
      c.call(
        _,
        this.that,
        new sD(_, {
          sourceEvent: this.sourceEvent,
          target: $,
          transform: this.that.__zoom,
          dispatch: c
        }),
        I
      );
    }
  };
  function O(_, ...I) {
    if (!e.apply(this, arguments)) return;
    var C = k(this, I).event(_), L = this.__zoom, V = Math.max(i[0], Math.min(i[1], L.k * Math.pow(2, r.apply(this, arguments)))), q = hn(_);
    if (C.wheel)
      (C.mouse[0][0] !== q[0] || C.mouse[0][1] !== q[1]) && (C.mouse[1] = L.invert(C.mouse[0] = q)), clearTimeout(C.wheel);
    else {
      if (L.k === V) return;
      C.mouse = [q, L.invert(q)], si(this), C.start();
    }
    Co(_), C.wheel = setTimeout(J, y), C.zoom("mouse", n(E(S(L, V), C.mouse[0], C.mouse[1]), C.extent, s));
    function J() {
      C.wheel = null, C.end();
    }
  }
  function A(_, ...I) {
    if (p || !e.apply(this, arguments)) return;
    var C = _.currentTarget, L = k(this, I, !0).event(_), V = wn(_.view).on("mousemove.zoom", fe, !0).on("mouseup.zoom", Z, !0), q = hn(_, C), J = _.clientX, ie = _.clientY;
    kA(_.view), Oa(_), L.mouse = [q, this.__zoom.invert(q)], si(this), L.start();
    function fe(ee) {
      if (Co(ee), !L.moved) {
        var te = ee.clientX - J, Y = ee.clientY - ie;
        L.moved = te * te + Y * Y > b;
      }
      L.event(ee).zoom("mouse", n(E(L.that.__zoom, L.mouse[0] = hn(ee, C), L.mouse[1]), L.extent, s));
    }
    function Z(ee) {
      V.on("mousemove.zoom mouseup.zoom", null), _A(ee.view, L.moved), Co(ee), L.event(ee).end();
    }
  }
  function R(_, ...I) {
    if (e.apply(this, arguments)) {
      var C = this.__zoom, L = hn(_.changedTouches ? _.changedTouches[0] : _, this), V = C.invert(L), q = C.k * (_.shiftKey ? 0.5 : 2), J = n(E(S(C, q), L, V), t.apply(this, I), s);
      Co(_), a > 0 ? wn(this).transition().duration(a).call(x, J, L, _) : wn(this).call($.transform, J, L, _);
    }
  }
  function D(_, ...I) {
    if (e.apply(this, arguments)) {
      var C = _.touches, L = C.length, V = k(this, I, _.changedTouches.length === L).event(_), q, J, ie, fe;
      for (Oa(_), J = 0; J < L; ++J)
        ie = C[J], fe = hn(ie, this), fe = [fe, this.__zoom.invert(fe), ie.identifier], V.touch0 ? !V.touch1 && V.touch0[2] !== fe[2] && (V.touch1 = fe, V.taps = 0) : (V.touch0 = fe, q = !0, V.taps = 1 + !!u);
      u && (u = clearTimeout(u)), q && (V.taps < 2 && (d = fe[0], u = setTimeout(function() {
        u = null;
      }, h)), si(this), V.start());
    }
  }
  function T(_, ...I) {
    if (this.__zooming) {
      var C = k(this, I).event(_), L = _.changedTouches, V = L.length, q, J, ie, fe;
      for (Co(_), q = 0; q < V; ++q)
        J = L[q], ie = hn(J, this), C.touch0 && C.touch0[2] === J.identifier ? C.touch0[0] = ie : C.touch1 && C.touch1[2] === J.identifier && (C.touch1[0] = ie);
      if (J = C.that.__zoom, C.touch1) {
        var Z = C.touch0[0], ee = C.touch0[1], te = C.touch1[0], Y = C.touch1[1], G = (G = te[0] - Z[0]) * G + (G = te[1] - Z[1]) * G, U = (U = Y[0] - ee[0]) * U + (U = Y[1] - ee[1]) * U;
        J = S(J, Math.sqrt(G / U)), ie = [(Z[0] + te[0]) / 2, (Z[1] + te[1]) / 2], fe = [(ee[0] + Y[0]) / 2, (ee[1] + Y[1]) / 2];
      } else if (C.touch0) ie = C.touch0[0], fe = C.touch0[1];
      else return;
      C.zoom("touch", n(E(J, ie, fe), C.extent, s));
    }
  }
  function H(_, ...I) {
    if (this.__zooming) {
      var C = k(this, I).event(_), L = _.changedTouches, V = L.length, q, J;
      for (Oa(_), p && clearTimeout(p), p = setTimeout(function() {
        p = null;
      }, h), q = 0; q < V; ++q)
        J = L[q], C.touch0 && C.touch0[2] === J.identifier ? delete C.touch0 : C.touch1 && C.touch1[2] === J.identifier && delete C.touch1;
      if (C.touch1 && !C.touch0 && (C.touch0 = C.touch1, delete C.touch1), C.touch0) C.touch0[1] = this.__zoom.invert(C.touch0[0]);
      else if (C.end(), C.taps === 2 && (J = hn(J, this), Math.hypot(d[0] - J[0], d[1] - J[1]) < m)) {
        var ie = wn(this).on("dblclick.zoom");
        ie && ie.apply(this, arguments);
      }
    }
  }
  return $.wheelDelta = function(_) {
    return arguments.length ? (r = typeof _ == "function" ? _ : Wr(+_), $) : r;
  }, $.filter = function(_) {
    return arguments.length ? (e = typeof _ == "function" ? _ : Wr(!!_), $) : e;
  }, $.touchable = function(_) {
    return arguments.length ? (o = typeof _ == "function" ? _ : Wr(!!_), $) : o;
  }, $.extent = function(_) {
    return arguments.length ? (t = typeof _ == "function" ? _ : Wr([[+_[0][0], +_[0][1]], [+_[1][0], +_[1][1]]]), $) : t;
  }, $.scaleExtent = function(_) {
    return arguments.length ? (i[0] = +_[0], i[1] = +_[1], $) : [i[0], i[1]];
  }, $.translateExtent = function(_) {
    return arguments.length ? (s[0][0] = +_[0][0], s[1][0] = +_[1][0], s[0][1] = +_[0][1], s[1][1] = +_[1][1], $) : [[s[0][0], s[0][1]], [s[1][0], s[1][1]]];
  }, $.constrain = function(_) {
    return arguments.length ? (n = _, $) : n;
  }, $.duration = function(_) {
    return arguments.length ? (a = +_, $) : a;
  }, $.interpolate = function(_) {
    return arguments.length ? (l = _, $) : l;
  }, $.on = function() {
    var _ = c.on.apply(c, arguments);
    return _ === c ? $ : _;
  }, $.clickDistance = function(_) {
    return arguments.length ? (b = (_ = +_) * _, $) : Math.sqrt(b);
  }, $.tapDistance = function(_) {
    return arguments.length ? (m = +_, $) : m;
  }, $;
}
const Lv = Symbol("MiniMapSlots"), pD = ["id", "x", "y", "rx", "ry", "width", "height", "fill", "stroke", "stroke-width", "shape-rendering"], hD = {
  name: "MiniMapNode",
  compatConfig: { MODE: 3 },
  inheritAttrs: !1
}, vD = /* @__PURE__ */ Ce({
  ...hD,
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
    const n = e, r = qt(Lv), o = wl(), i = De(() => o.style ?? {});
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
    return (d, p) => !d.hidden && d.dimensions.width !== 0 && d.dimensions.height !== 0 ? (w(), N(de, { key: 0 }, [
      f(r)[`node-${n.type}`] ? (w(), ue(yn(f(r)[`node-${n.type}`]), vy(Bo({ key: 0 }, { ...n, ...d.$attrs })), null, 16)) : (w(), N("rect", Bo({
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
        fill: d.color || i.value.background || i.value.backgroundColor,
        stroke: d.strokeColor,
        "stroke-width": d.strokeWidth,
        "shape-rendering": d.shapeRendering,
        onClick: s,
        onDblclick: a,
        onMouseenter: l,
        onMousemove: c,
        onMouseleave: u
      }), null, 16, pD))
    ], 64)) : K("", !0);
  }
}), gD = ["width", "height", "viewBox", "aria-labelledby"], mD = ["id"], yD = ["d", "fill", "stroke", "stroke-width"], wD = {
  name: "MiniMap",
  compatConfig: { MODE: 3 }
}, bD = /* @__PURE__ */ Ce({
  ...wD,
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
    const n = $f(), r = wl(), o = 200, i = 150, { id: s, edges: a, viewport: l, translateExtent: c, dimensions: u, emits: d, d3Selection: p, d3Zoom: h, getNodesInitialized: y } = He(), b = X();
    tn(Lv, n);
    const m = De(() => {
      var V;
      return e.width ?? ((V = r.style) == null ? void 0 : V.width) ?? o;
    }), $ = De(() => {
      var V;
      return e.height ?? ((V = r.style) == null ? void 0 : V.height) ?? i;
    }), S = typeof window > "u" || window.chrome ? "crispEdges" : "geometricPrecision", E = j(() => typeof e.nodeColor == "string" ? () => e.nodeColor : e.nodeColor), g = j(
      () => typeof e.nodeStrokeColor == "string" ? () => e.nodeStrokeColor : e.nodeStrokeColor
    ), x = j(
      () => typeof e.nodeClassName == "string" ? () => e.nodeClassName : typeof e.nodeClassName == "function" ? e.nodeClassName : () => ""
    ), k = j(() => ql(y.value.filter((V) => !V.hidden))), B = j(() => ({
      x: -l.value.x / l.value.zoom,
      y: -l.value.y / l.value.zoom,
      width: u.value.width / l.value.zoom,
      height: u.value.height / l.value.zoom
    })), O = j(
      () => y.value && y.value.length ? BE(k.value, B.value) : B.value
    ), A = j(() => {
      const V = O.value.width / m.value, q = O.value.height / $.value;
      return Math.max(V, q);
    }), R = j(() => {
      const V = A.value * m.value, q = A.value * $.value, J = e.offsetScale * A.value;
      return {
        offset: J,
        x: O.value.x - (V - O.value.width) / 2 - J,
        y: O.value.y - (q - O.value.height) / 2 - J,
        width: V + J * 2,
        height: q + J * 2
      };
    }), D = j(() => !R.value.x || !R.value.y ? "" : `
    M${R.value.x - R.value.offset},${R.value.y - R.value.offset}
    h${R.value.width + R.value.offset * 2}
    v${R.value.height + R.value.offset * 2}
    h${-R.value.width - R.value.offset * 2}z
    M${B.value.x + e.maskBorderRadius},${B.value.y}
    h${B.value.width - 2 * e.maskBorderRadius}
    a${e.maskBorderRadius},${e.maskBorderRadius} 0 0 1 ${e.maskBorderRadius},${e.maskBorderRadius}
    v${B.value.height - 2 * e.maskBorderRadius}
    a${e.maskBorderRadius},${e.maskBorderRadius} 0 0 1 -${e.maskBorderRadius},${e.maskBorderRadius}
    h${-(B.value.width - 2 * e.maskBorderRadius)}
    a${e.maskBorderRadius},${e.maskBorderRadius} 0 0 1 -${e.maskBorderRadius},-${e.maskBorderRadius}
    v${-(B.value.height - 2 * e.maskBorderRadius)}
    a${e.maskBorderRadius},${e.maskBorderRadius} 0 0 1 ${e.maskBorderRadius},-${e.maskBorderRadius}z`);
    xf(
      (V) => {
        if (b.value) {
          const q = wn(b.value), J = (Z) => {
            if (Z.sourceEvent.type !== "wheel" || !p.value || !h.value)
              return;
            const ee = Z.sourceEvent.ctrlKey && Ko() ? 10 : 1, te = -Z.sourceEvent.deltaY * (Z.sourceEvent.deltaMode === 1 ? 0.05 : Z.sourceEvent.deltaMode ? 1 : 2e-3) * e.zoomStep, Y = l.value.zoom * 2 ** (te * ee);
            h.value.scaleTo(p.value, Y);
          }, ie = (Z) => {
            if (Z.sourceEvent.type !== "mousemove" || !p.value || !h.value)
              return;
            const ee = A.value * Math.max(1, l.value.zoom) * (e.inversePan ? -1 : 1), te = {
              x: l.value.x - Z.sourceEvent.movementX * ee,
              y: l.value.y - Z.sourceEvent.movementY * ee
            }, Y = [
              [0, 0],
              [u.value.width, u.value.height]
            ], G = gu.translate(te.x, te.y).scale(l.value.zoom), U = h.value.constrain()(G, Y, c.value);
            h.value.transform(p.value, U);
          }, fe = fD().wheelDelta((Z) => Xa(Z) * (e.zoomStep / 10)).on("zoom", e.pannable ? ie : () => {
          }).on("zoom.wheel", e.zoomable ? J : () => {
          });
          q.call(fe), V(() => {
            q.on("zoom", null);
          });
        }
      },
      { flush: "post" }
    );
    function T(V) {
      const [q, J] = hn(V);
      t("click", { event: V, position: { x: q, y: J } });
    }
    function H(V, q) {
      const J = { event: V, node: q, connectedEdges: In([q], a.value) };
      d.miniMapNodeClick(J), t("nodeClick", J);
    }
    function _(V, q) {
      const J = { event: V, node: q, connectedEdges: In([q], a.value) };
      d.miniMapNodeDoubleClick(J), t("nodeDblclick", J);
    }
    function I(V, q) {
      const J = { event: V, node: q, connectedEdges: In([q], a.value) };
      d.miniMapNodeMouseEnter(J), t("nodeMouseenter", J);
    }
    function C(V, q) {
      const J = { event: V, node: q, connectedEdges: In([q], a.value) };
      d.miniMapNodeMouseMove(J), t("nodeMousemove", J);
    }
    function L(V, q) {
      const J = { event: V, node: q, connectedEdges: In([q], a.value) };
      d.miniMapNodeMouseLeave(J), t("nodeMouseleave", J);
    }
    return (V, q) => (w(), ue(f(oh), {
      position: V.position,
      class: Ee(["vue-flow__minimap", { pannable: V.pannable, zoomable: V.zoomable }])
    }, {
      default: se(() => [
        (w(), N("svg", {
          ref_key: "el",
          ref: b,
          width: m.value,
          height: $.value,
          viewBox: [R.value.x, R.value.y, R.value.width, R.value.height].join(" "),
          role: "img",
          "aria-labelledby": `vue-flow__minimap-${f(s)}`,
          onClick: T
        }, [
          V.ariaLabel ? (w(), N("title", {
            key: 0,
            id: `vue-flow__minimap-${f(s)}`
          }, W(V.ariaLabel), 9, mD)) : K("", !0),
          (w(!0), N(de, null, Te(f(y), (J) => (w(), ue(vD, {
            id: J.id,
            key: J.id,
            f: "",
            position: J.computedPosition,
            dimensions: J.dimensions,
            selected: J.selected,
            dragging: J.dragging,
            style: Ge(J.style),
            class: Ee(x.value(J)),
            color: E.value(J),
            "border-radius": V.nodeBorderRadius,
            "stroke-color": g.value(J),
            "stroke-width": V.nodeStrokeWidth,
            "shape-rendering": f(S),
            type: J.type,
            hidden: J.hidden,
            onClick: (ie) => H(ie, J),
            onDblclick: (ie) => _(ie, J),
            onMouseenter: (ie) => I(ie, J),
            onMousemove: (ie) => C(ie, J),
            onMouseleave: (ie) => L(ie, J)
          }, null, 8, ["id", "position", "dimensions", "selected", "dragging", "style", "class", "color", "border-radius", "stroke-color", "stroke-width", "shape-rendering", "type", "hidden", "onClick", "onDblclick", "onMouseenter", "onMousemove", "onMouseleave"]))), 128)),
          v("path", {
            class: "vue-flow__minimap-mask",
            d: D.value,
            fill: V.maskColor,
            stroke: V.maskStrokeColor,
            "stroke-width": V.maskStrokeWidth,
            "fill-rule": "evenodd"
          }, null, 8, yD)
        ], 8, gD))
      ]),
      _: 1
    }, 8, ["position", "class"]));
  }
}), kD = {
  id: "workflow-step-palette",
  class: "wf-palette"
}, _D = { class: "wf-palette-scroll" }, $D = {
  key: 0,
  class: "wf-palette-loading"
}, ED = ["id"], xD = { class: "wf-palette-ico wf-palette-ico--note" }, CD = { class: "wf-palette-ico wf-palette-ico--note" }, SD = { class: "wf-palette-count" }, ND = ["id"], ID = { class: "wf-palette-count" }, TD = { class: "wf-palette-item-body" }, MD = { class: "wf-palette-item-t" }, OD = {
  key: 0,
  class: "wf-palette-item-s"
}, AD = /* @__PURE__ */ Ce({
  __name: "Palette",
  props: {
    items: {},
    loading: { type: Boolean },
    errors: {}
  },
  emits: ["place", "place-note", "place-frame"],
  setup(e, { emit: t }) {
    const n = e, r = t, o = X(""), i = X(/* @__PURE__ */ new Set(["Tools", "Destinations", "Notes"])), s = j(() => o.value.trim().length > 0);
    function a(E) {
      return s.value || !i.value.has(E);
    }
    const l = j(() => ZT(n.items, o.value, Ny));
    function c(E) {
      const g = new Set(i.value);
      g.has(E) ? g.delete(E) : g.add(E), i.value = g;
    }
    function u(E) {
      return `palette-group-${E.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
    }
    const d = X(/* @__PURE__ */ new Set());
    function p(E, g) {
      return `${E}::${g}`;
    }
    function h(E, g) {
      return s.value || d.value.has(p(E, g));
    }
    function y(E, g) {
      const x = p(E, g), k = new Set(d.value);
      k.has(x) ? k.delete(x) : k.add(x), d.value = k;
    }
    function b(E) {
      if (E.items.length < GT)
        return E.items.map((x) => ({ kind: "item", key: x.paletteId, item: x }));
      const g = [];
      for (const x of XT(E.items)) {
        const k = h(E.cat, x.module);
        if (g.push({ kind: "sub", key: `s:${x.module}`, module: x.module, count: x.items.length, open: k }), k) for (const B of x.items) g.push({ kind: "item", key: `${x.module}:${B.paletteId}`, item: B });
      }
      return g;
    }
    function m(E, g) {
      E.dataTransfer && (E.dataTransfer.setData("application/wf-item", g.paletteId), E.dataTransfer.effectAllowed = "copy");
    }
    function $(E) {
      E.dataTransfer && (E.dataTransfer.setData("application/wf-item", "note:new"), E.dataTransfer.effectAllowed = "copy");
    }
    function S(E) {
      E.dataTransfer && (E.dataTransfer.setData("application/wf-item", "frame:new"), E.dataTransfer.effectAllowed = "copy");
    }
    return (E, g) => (w(), N("div", kD, [
      z(f(Bf), { class: "wf-palette-search" }, {
        default: se(() => [
          z(f(Vf), null, {
            default: se(() => [
              z(f(re), {
                icon: "tabler:search",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }),
          z(f(at), {
            modelValue: o.value,
            "onUpdate:modelValue": g[0] || (g[0] = (x) => o.value = x),
            type: "text",
            placeholder: "Search steps  (⌘K)",
            "aria-label": "Search steps"
          }, null, 8, ["modelValue"])
        ]),
        _: 1
      }),
      v("div", _D, [
        e.loading ? (w(), N("div", $D, [
          z(f(It), {
            class: "wf-status-spinner",
            "stroke-width": "4",
            "aria-label": "Loading catalog"
          }),
          g[3] || (g[3] = v("span", null, "Loading the catalog…", -1))
        ])) : K("", !0),
        (w(!0), N(de, null, Te(e.loading ? [] : l.value, (x) => (w(), N("div", {
          key: x.cat,
          class: "wf-palette-group"
        }, [
          x.cat === "Notes" ? (w(), N(de, { key: 0 }, [
            z(f(be), {
              class: "wf-palette-cat",
              severity: "secondary",
              text: "",
              "aria-expanded": a(x.cat),
              "aria-controls": u(x.cat),
              onClick: (k) => c(x.cat)
            }, {
              default: se(() => [
                z(f(re), {
                  icon: a(x.cat) ? "tabler:chevron-down" : "tabler:chevron-right",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                g[4] || (g[4] = v("span", null, "Notes", -1))
              ]),
              _: 2
            }, 1032, ["aria-expanded", "aria-controls", "onClick"]),
            a(x.cat) ? (w(), N("div", {
              key: 0,
              id: u(x.cat)
            }, [
              z(f(be), {
                class: "wf-palette-item",
                severity: "secondary",
                text: "",
                draggable: "true",
                onClick: g[1] || (g[1] = (k) => r("place-note")),
                onDragstart: $
              }, {
                default: se(() => [
                  v("span", xD, [
                    z(f(re), {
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
              a(x.cat) ? (w(), ue(f(be), {
                key: 0,
                class: "wf-palette-item",
                severity: "secondary",
                text: "",
                draggable: "true",
                onClick: g[2] || (g[2] = (k) => r("place-frame")),
                onDragstart: S
              }, {
                default: se(() => [
                  v("span", CD, [
                    z(f(re), {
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
              })) : K("", !0)
            ], 8, ED)) : K("", !0)
          ], 64)) : (w(), N(de, { key: 1 }, [
            z(f(be), {
              class: "wf-palette-cat",
              severity: "secondary",
              text: "",
              "aria-expanded": a(x.cat),
              "aria-controls": u(x.cat),
              onClick: (k) => c(x.cat)
            }, {
              default: se(() => [
                z(f(re), {
                  icon: a(x.cat) ? "tabler:chevron-down" : "tabler:chevron-right",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                v("span", null, W(x.cat), 1),
                v("span", SD, W(x.items.length), 1)
              ]),
              _: 2
            }, 1032, ["aria-expanded", "aria-controls", "onClick"]),
            a(x.cat) ? (w(), N("div", {
              key: 0,
              id: u(x.cat)
            }, [
              (w(!0), N(de, null, Te(b(x), (k) => (w(), N(de, {
                key: k.key
              }, [
                k.kind === "sub" ? (w(), ue(f(be), {
                  key: 0,
                  class: "wf-palette-subcat",
                  severity: "secondary",
                  text: "",
                  "aria-expanded": k.open,
                  onClick: (B) => y(x.cat, k.module)
                }, {
                  default: se(() => [
                    z(f(re), {
                      icon: k.open ? "tabler:chevron-down" : "tabler:chevron-right",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"]),
                    v("span", null, W(k.module), 1),
                    v("span", ID, W(k.count), 1)
                  ]),
                  _: 2
                }, 1032, ["aria-expanded", "onClick"])) : (w(), ue(f(be), {
                  key: 1,
                  class: "wf-palette-item",
                  severity: "secondary",
                  text: "",
                  draggable: "true",
                  onClick: (B) => r("place", k.item),
                  onDragstart: (B) => m(B, k.item)
                }, {
                  default: se(() => [
                    v("span", {
                      class: Ee(["wf-palette-ico", `wf-palette-ico--${k.item.kind}`])
                    }, [
                      z(f(re), {
                        icon: k.item.icon,
                        "aria-hidden": "true"
                      }, null, 8, ["icon"])
                    ], 2),
                    v("span", TD, [
                      v("span", MD, W(k.item.title), 1),
                      k.item.subtitle ? (w(), N("span", OD, W(k.item.subtitle), 1)) : K("", !0)
                    ])
                  ]),
                  _: 2
                }, 1032, ["onClick", "onDragstart"]))
              ], 64))), 128))
            ], 8, ND)) : K("", !0)
          ], 64))
        ]))), 128)),
        e.errors.length ? (w(), ue(f(Xe), {
          key: 1,
          class: "wf-palette-errors",
          severity: "warn",
          closable: !1
        }, {
          default: se(() => [
            ge(" Some catalogs couldn’t load. " + W(e.errors[0]), 1)
          ]),
          _: 1
        })) : K("", !0)
      ])
    ]));
  }
});
function RD(e) {
  return `flow-run-${(e || "run").replace(/[^a-zA-Z0-9._-]+/g, "-").replace(/^-|-$/g, "") || "run"}.redacted.json`;
}
const DD = {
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
function PD(e, t = []) {
  const n = new Map(t.map((o) => [o.engine_node_id, o]));
  function r(o) {
    const i = /* @__PURE__ */ new Set();
    let s = n.get(o);
    for (; s && !i.has(s.engine_node_id); ) {
      i.add(s.engine_node_id);
      const a = s.title.trim();
      if (a && !Hh(a)) return a;
      s = n.get(s.parent_engine_node_id || "");
    }
    return "Step";
  }
  return e.map((o, i) => {
    const s = o.raw && typeof o.raw == "object" && !Array.isArray(o.raw) ? o.raw : {};
    let a = DD[o.type] || "Activity recorded";
    if (o.type === "node.updated") {
      const l = typeof s.status == "string" ? s.status : "", c = qy(l);
      a = l === "waiting" ? "Waiting" : c === "idle" ? "Updated" : c.charAt(0).toUpperCase() + c.slice(1);
    }
    if (o.type === "flow.failed") {
      const l = Nl({ status: "failed", error: typeof s.error == "string" ? s.error : void 0 });
      l && (a += `: ${l}`);
    }
    return {
      key: `${o.seq || i}:${o.type}:${o.engine_node_id || ""}`,
      occurredAt: o.occurred_at,
      title: o.engine_node_id ? r(o.engine_node_id) : "Workflow",
      outcome: a
    };
  });
}
const LD = {
  class: "wf-run-timeline",
  "aria-label": "Run timeline"
}, BD = { class: "wf-run-section-h" }, VD = {
  key: 0,
  class: "wf-panel-note"
}, zD = {
  key: 2,
  class: "wf-panel-hint"
}, FD = {
  key: 3,
  class: "wf-timeline-list"
}, HD = { class: "wf-timeline-head" }, UD = { class: "wf-timeline-type" }, qD = { class: "wf-timeline-when" }, WD = { class: "wf-timeline-outcome" }, jD = /* @__PURE__ */ Ce({
  __name: "RunTimeline",
  props: {
    workflowId: {},
    runId: {},
    nodeHeaders: {}
  },
  setup(e) {
    const t = e, n = X(!1), r = X(!1), o = X(""), i = X(null);
    async function s(a = !0) {
      a ? (n.value = !0, o.value = "", i.value = null) : r.value = !0;
      try {
        const l = a ? 0 : i.value?.next_offset ?? 0, c = await Wy(t.workflowId, t.runId, 100, l);
        !a && i.value && (c.events = [...i.value.events, ...c.events]), i.value = c;
      } catch (l) {
        o.value = We(l, "Couldn’t load this run’s timeline. Try again.");
      } finally {
        n.value = !1, r.value = !1;
      }
    }
    return Ie(() => [t.workflowId, t.runId], () => {
      s();
    }), Ye(() => {
      s();
    }), (a, l) => (w(), N("section", LD, [
      v("div", BD, [
        z(f(re), {
          icon: "tabler:timeline-event",
          "aria-hidden": "true"
        }),
        l[2] || (l[2] = v("span", null, "Timeline", -1))
      ]),
      l[5] || (l[5] = v("p", { class: "wf-panel-hint" }, "Steps and outcomes recorded for this run.", -1)),
      n.value ? (w(), N("div", VD, [
        z(f(It), {
          class: "wf-status-spinner",
          "stroke-width": "4",
          "aria-label": "Loading timeline"
        }),
        l[3] || (l[3] = v("span", null, "Loading timeline…", -1))
      ])) : o.value ? (w(), ue(f(Xe), {
        key: 1,
        severity: "error",
        closable: !1
      }, {
        default: se(() => [
          ge(W(o.value) + " ", 1),
          z(f(be), {
            label: "Try again",
            link: "",
            size: "small",
            onClick: l[0] || (l[0] = (c) => s())
          })
        ]),
        _: 1
      })) : i.value?.events.length ? (w(), N("ol", FD, [
        (w(!0), N(de, null, Te(f(PD)(i.value.events, e.nodeHeaders), (c) => (w(), N("li", {
          key: c.key,
          class: "wf-timeline-event"
        }, [
          v("div", HD, [
            v("span", UD, W(c.title), 1)
          ]),
          v("span", qD, W(f(nn)(c.occurredAt)), 1),
          v("p", WD, W(c.outcome), 1)
        ]))), 128))
      ])) : (w(), N("p", zD, "No activity was recorded for this run.")),
      i.value?.next_offset != null ? (w(), ue(f(be), {
        key: 4,
        severity: "secondary",
        outlined: "",
        disabled: r.value,
        loading: r.value,
        onClick: l[1] || (l[1] = (c) => s(!1))
      }, {
        default: se(() => [
          r.value ? K("", !0) : (w(), ue(f(re), {
            key: 0,
            icon: "tabler:plus",
            "aria-hidden": "true"
          })),
          l[4] || (l[4] = v("span", null, "Load more activity", -1))
        ]),
        _: 1
      }, 8, ["disabled", "loading"])) : K("", !0)
    ]));
  }
}), GD = { class: "wf-panel wf-panel--run" }, YD = { class: "wf-panel-hdr wf-panel-hdr--run" }, XD = { class: "wf-panel-how" }, KD = { key: 0 }, ZD = { class: "wf-run-actions" }, JD = { class: "wf-run-actions" }, QD = {
  key: 2,
  class: "wf-panel-hint wf-run-select-hint"
}, e3 = { class: "wf-panel-label" }, t3 = {
  key: 0,
  class: "wf-run-status"
}, n3 = {
  key: 0,
  class: "wf-run-timing"
}, o3 = {
  key: 1,
  class: "wf-panel-note"
}, r3 = {
  key: 0,
  class: "wf-run-fail"
}, i3 = { class: "wf-run-fail-h" }, s3 = {
  key: 0,
  class: "wf-run-fail-code"
}, a3 = {
  key: 1,
  class: "wf-run-fail-note"
}, l3 = {
  key: 1,
  class: "wf-pin-bar"
}, u3 = { class: "wf-pin-bar-txt" }, c3 = { key: 0 }, d3 = {
  key: 5,
  class: "wf-run-trace"
}, f3 = { class: "wf-run-section-h" }, p3 = { class: "wf-panel-hint" }, h3 = {
  class: "wf-run-tool-list",
  "aria-label": "Tools called"
}, v3 = { key: 0 }, g3 = {
  key: 1,
  class: "wf-run-tool-id"
}, m3 = {
  key: 6,
  class: "wf-panel-hint"
}, uf = /* @__PURE__ */ Ce({
  __name: "RunNodeOutput",
  props: {
    workflowId: {},
    run: {},
    node: {},
    nodeStatus: {},
    nodeHeaders: {},
    pinnedOutput: { type: Boolean }
  },
  emits: ["close", "exit-run", "rerun", "toggle-pin"],
  setup(e, { emit: t }) {
    const n = e, r = t, o = X(!1), i = X(null), s = X(""), a = X({});
    let l = 0;
    function c(H) {
      return H && typeof H == "object" && !Array.isArray(H) ? H : {};
    }
    function u(H) {
      return typeof H == "string" ? H.trim() : "";
    }
    function d(H) {
      return u(c(H).registry_id);
    }
    function p(H) {
      const _ = c(H);
      return a.value[d(H)] || u(_.title) || u(_.name) || "Tool";
    }
    function h(H) {
      return u(c(H).name);
    }
    async function y(H, _) {
      const I = [...new Set(H.flatMap((C) => C.toolCalls.map(d).filter(Boolean)))];
      if (I.length)
        try {
          const { data: C } = await fo.get(`/api/v1/agents/tools?ids=${encodeURIComponent(I.join(","))}`);
          if (_ !== l) return;
          const L = {}, V = Array.isArray(C?.tools) ? C.tools : [];
          for (const q of V) {
            const J = u(q?.id), ie = u(q?.title);
            J && ie && (L[J] = ie);
          }
          a.value = L;
        } catch {
        }
    }
    async function b() {
      const H = ++l;
      i.value = null, a.value = {}, s.value = "";
      const _ = n.node;
      if (_) {
        o.value = !0;
        try {
          const I = await Pf(n.workflowId, n.run.run_id, _.id), C = jy(I, {
            failed: n.nodeStatus === "failed",
            runError: n.run.error
          });
          if (H !== l) return;
          i.value = C, y(C.agentActions, H);
        } catch {
          s.value = "Couldn’t load this step’s data.";
        } finally {
          o.value = !1;
        }
      }
    }
    Ie(() => [n.run.run_id, n.node?.id, n.nodeStatus], b, { immediate: !0 }), Ye(() => {
      zi("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
      });
    });
    const m = j(() => Ze(n.node?.title, n.node?.ref) || "Step"), $ = j(() => {
      const H = i.value?.timing.durationMs;
      return H != null ? Il(H) : "";
    }), S = j(() => {
      const H = i.value?.output;
      return H ?? (n.node?.kind === "finish" ? n.run.output ?? null : null);
    }), E = j(() => {
      const H = i.value;
      return !!H && (H.input != null || S.value != null || H.error != null || H.agentActions.length > 0);
    }), g = j(() => {
      const H = n.run.step_data_retention_days, _ = Date.parse(n.run.finished_at ?? "");
      return H != null && Number.isFinite(_) && Date.now() - _ > H * 864e5;
    }), x = j(() => {
      const H = i.value;
      return H ? H.dataUnavailable || g.value && !E.value : !1;
    }), k = j(() => S.value != null), B = j(() => Ro(n.run.flow_ref?.version ?? 0)), O = X("overview"), A = X(!1), R = X("");
    function D(H) {
      const _ = Sl(H);
      return _ === "ok" ? "success" : _ === "error" ? "danger" : "info";
    }
    async function T() {
      if (!A.value) {
        A.value = !0, R.value = "";
        try {
          Ui(RD(n.run.run_id), await Gy(n.workflowId, n.run.run_id));
        } catch {
          R.value = "Couldn’t download the run details. Try again.";
        } finally {
          A.value = !1;
        }
      }
    }
    return (H, _) => (w(), N("aside", GD, [
      z(f(be), {
        class: "wf-panel-close",
        text: "",
        rounded: "",
        severity: "secondary",
        title: "Close inspector",
        "aria-label": "Close inspector",
        onClick: _[0] || (_[0] = (I) => r("close"))
      }, {
        default: se(() => [
          z(f(re), {
            icon: "tabler:x",
            "aria-hidden": "true"
          })
        ]),
        _: 1
      }),
      v("div", YD, [
        z(f(re), {
          icon: "tabler:history",
          "aria-hidden": "true"
        }),
        _[5] || (_[5] = v("span", { class: "wf-panel-hdr-kind" }, "Viewing run", -1))
      ]),
      v("p", XD, [
        z(f(kt), {
          class: "wf-run-status-tag",
          severity: D(f(oo)(e.run)),
          value: f(no)(f(oo)(e.run))
        }, null, 8, ["severity", "value"]),
        z(f(kt), {
          class: "wf-run-version-tag",
          severity: B.value.kind === "published" ? "secondary" : "warn",
          value: B.value.label,
          title: B.value.title
        }, null, 8, ["severity", "value", "title"]),
        v("span", null, [
          ge(" Run " + W(f(ui)(e.run.run_id)) + " · started " + W(f(nn)(e.run.started_at)), 1),
          e.run.finished_at ? (w(), N("span", KD, " · finished " + W(f(nn)(e.run.finished_at)), 1)) : K("", !0),
          _[6] || (_[6] = ge(". Read-only — nothing here can be edited.", -1))
        ])
      ]),
      v("div", ZD, [
        z(f(be), {
          severity: "secondary",
          outlined: "",
          onClick: _[1] || (_[1] = (I) => r("rerun"))
        }, {
          default: se(() => [
            z(f(re), {
              icon: "tabler:refresh",
              "aria-hidden": "true"
            }),
            _[7] || (_[7] = v("span", null, "Re-run with same input", -1))
          ]),
          _: 1
        }),
        z(f(be), {
          severity: "secondary",
          outlined: "",
          onClick: _[2] || (_[2] = (I) => r("exit-run"))
        }, {
          default: se(() => [
            z(f(re), {
              icon: "tabler:pencil",
              "aria-hidden": "true"
            }),
            _[8] || (_[8] = v("span", null, "Back to editing", -1))
          ]),
          _: 1
        })
      ]),
      v("div", JD, [
        z(f(be), {
          severity: "secondary",
          outlined: "",
          disabled: A.value,
          loading: A.value,
          onClick: T
        }, {
          default: se(() => [
            A.value ? K("", !0) : (w(), ue(f(re), {
              key: 0,
              icon: "tabler:download",
              "aria-hidden": "true"
            })),
            _[9] || (_[9] = v("span", null, "Download run details", -1))
          ]),
          _: 1
        }, 8, ["disabled", "loading"])
      ]),
      R.value ? (w(), ue(f(Xe), {
        key: 0,
        severity: "error",
        closable: !1
      }, {
        default: se(() => [
          ge(W(R.value), 1)
        ]),
        _: 1
      })) : K("", !0),
      z(f(iw), {
        value: O.value,
        "onUpdate:value": _[3] || (_[3] = (I) => O.value = I),
        class: "wf-run-tabs"
      }, {
        default: se(() => [
          z(f(rw), { "aria-label": "Run inspector sections" }, {
            default: se(() => [
              z(f(Lu), { value: "overview" }, {
                default: se(() => [..._[10] || (_[10] = [
                  ge("Overview", -1)
                ])]),
                _: 1
              }),
              z(f(Lu), { value: "timeline" }, {
                default: se(() => [..._[11] || (_[11] = [
                  ge("Timeline", -1)
                ])]),
                _: 1
              })
            ]),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["value"]),
      O.value === "timeline" ? (w(), ue(jD, {
        key: 1,
        "workflow-id": e.workflowId,
        "run-id": e.run.run_id,
        "node-headers": e.nodeHeaders
      }, null, 8, ["workflow-id", "run-id", "node-headers"])) : e.node ? (w(), N(de, { key: 3 }, [
        v("div", e3, W(m.value), 1),
        e.nodeStatus ? (w(), N("p", t3, [
          z(f(kt), {
            class: "wf-run-status-tag",
            severity: D(e.nodeStatus),
            value: f(no)(e.nodeStatus)
          }, null, 8, ["severity", "value"]),
          $.value ? (w(), N("span", n3, [
            z(f(re), {
              icon: "tabler:clock",
              "aria-hidden": "true"
            }),
            ge(W($.value), 1)
          ])) : K("", !0)
        ])) : K("", !0),
        o.value ? (w(), N("div", o3, [
          z(f(It), {
            class: "wf-status-spinner",
            "stroke-width": "4",
            "aria-label": "Loading step data"
          }),
          _[12] || (_[12] = v("span", null, "Loading this step’s data…", -1))
        ])) : s.value ? (w(), ue(f(Xe), {
          key: 2,
          severity: "error",
          closable: !1
        }, {
          default: se(() => [
            ge(W(s.value), 1)
          ]),
          _: 1
        })) : i.value ? (w(), N(de, { key: 3 }, [
          i.value.error ? (w(), N("div", r3, [
            v("div", i3, [
              z(f(re), {
                icon: "tabler:alert-triangle",
                "aria-hidden": "true"
              }),
              v("span", null, W(i.value.error.message), 1)
            ]),
            i.value.error.code ? (w(), N("span", s3, W(i.value.error.code), 1)) : K("", !0),
            i.value.error.hasDetail ? i.value.error.detail != null ? (w(), ue(bo, {
              key: 2,
              value: i.value.error.detail,
              label: "Error detail",
              icon: "tabler:alert-triangle",
              open: !1
            }, null, 8, ["value"])) : K("", !0) : (w(), N("p", a3, "No further detail was recorded for this failure. Re-run with the same input to try again, or open the step to adjust it."))
          ])) : K("", !0),
          k.value ? (w(), N("div", l3, [
            v("div", u3, [
              v("strong", null, W(e.pinnedOutput ? "Test output pinned" : "Pin test output"), 1),
              v("small", null, W(e.pinnedOutput ? "Downstream steps reuse this snapshot while editing." : "Freeze this output to test downstream steps without re-running."), 1)
            ]),
            v("button", {
              type: "button",
              class: Ee(["wf-pin-btn", e.pinnedOutput && "is-pinned"]),
              onClick: _[4] || (_[4] = (I) => r("toggle-pin", e.node.id, S.value))
            }, [
              z(f(re), {
                icon: e.pinnedOutput ? "tabler:pin-filled" : "tabler:pin",
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              v("span", null, W(e.pinnedOutput ? "Pinned" : "Pin data"), 1)
            ], 2)
          ])) : K("", !0),
          x.value ? (w(), ue(f(Xe), {
            key: 2,
            severity: "info",
            closable: !1
          }, {
            default: se(() => [
              _[13] || (_[13] = ge("Step data is no longer available", -1)),
              e.run.step_data_retention_days != null ? (w(), N("span", c3, ". Step data is kept for " + W(e.run.step_data_retention_days) + " days.", 1)) : K("", !0)
            ]),
            _: 1
          })) : K("", !0),
          i.value.input != null ? (w(), ue(bo, {
            key: 3,
            value: i.value.input,
            label: "Input",
            icon: "tabler:login-2"
          }, null, 8, ["value"])) : K("", !0),
          k.value ? (w(), ue(bo, {
            key: 4,
            value: S.value,
            label: "Output",
            icon: "tabler:logout-2"
          }, null, 8, ["value"])) : K("", !0),
          i.value.agentActions.length ? (w(), N("section", d3, [
            v("div", f3, [
              z(f(re), {
                icon: "tabler:robot",
                "aria-hidden": "true"
              }),
              _[14] || (_[14] = v("span", null, "Agent trace", -1))
            ]),
            (w(!0), N(de, null, Te(i.value.agentActions, (I, C) => (w(), N("div", {
              key: C,
              class: "wf-run-trace-item"
            }, [
              v("p", p3, W(I.toolCalls.length ? `Called ${I.toolCalls.length} tool${I.toolCalls.length === 1 ? "" : "s"}` : "No tools were called — the model answered directly."), 1),
              I.toolCalls.length ? (w(), N(de, { key: 0 }, [
                v("ul", h3, [
                  (w(!0), N(de, null, Te(I.toolCalls, (L, V) => (w(), N("li", { key: V }, [
                    v("strong", null, W(p(L)), 1),
                    h(L) && h(L) !== p(L) ? (w(), N("span", v3, " · " + W(h(L)), 1)) : K("", !0),
                    d(L) ? (w(), N("code", g3, W(d(L)), 1)) : K("", !0)
                  ]))), 128))
                ]),
                z(bo, {
                  value: I.toolCalls,
                  label: "Tool call details",
                  icon: "tabler:tool",
                  open: !1
                }, null, 8, ["value"])
              ], 64)) : K("", !0),
              z(bo, {
                value: I.raw,
                label: "Generation",
                icon: "tabler:sparkles",
                open: !1
              }, null, 8, ["value"])
            ]))), 128))
          ])) : K("", !0),
          !E.value && !x.value ? (w(), N("p", m3, "This step recorded no input or output in this run.")) : K("", !0)
        ], 64)) : K("", !0)
      ], 64)) : (w(), N("p", QD, "Click a step on the canvas to see what it received and produced in this run."))
    ]));
  }
}), y3 = {
  key: 0,
  class: "wf-runs-loading"
}, w3 = {
  key: 2,
  class: "wf-sim-note"
}, b3 = {
  key: 3,
  class: "wf-runs-list"
}, k3 = { class: "wf-runs-meta" }, _3 = { class: "wf-runs-time" }, $3 = { class: "wf-runs-id" }, E3 = ["title"], x3 = {
  class: "wf-runs-duration",
  title: "Duration"
}, C3 = /* @__PURE__ */ Ce({
  __name: "RunsPanel",
  props: {
    rows: {},
    loading: { type: Boolean },
    error: {}
  },
  emits: ["select", "close"],
  setup(e, { emit: t }) {
    const n = e, r = t, o = j(() => Yy(n.rows).map((a) => ({
      row: a,
      ver: Ro(a.flow_ref?.version ?? 0),
      cause: Nl(a),
      duration: a.started_at && a.finished_at ? Il(Date.parse(a.finished_at) - Date.parse(a.started_at)) : "—"
    })));
    function i(a) {
      const l = Sl(a);
      return l === "ok" ? "success" : l === "error" ? "danger" : "info";
    }
    function s(a) {
      a || r("close");
    }
    return (a, l) => (w(), ue(f(en), {
      visible: !0,
      modal: "",
      "dismissable-mask": "",
      header: "Runs",
      class: "wf-sim-pop wf-runs-pop",
      "onUpdate:visible": s
    }, {
      default: se(() => [
        e.loading ? (w(), N("div", y3, [
          z(f(It), {
            class: "wf-status-spinner",
            "stroke-width": "4",
            "aria-label": "Loading runs"
          }),
          l[0] || (l[0] = v("span", null, "Loading runs…", -1))
        ])) : e.error ? (w(), ue(f(Xe), {
          key: 1,
          severity: "error",
          closable: !1
        }, {
          default: se(() => [
            ge(W(e.error), 1)
          ]),
          _: 1
        })) : o.value.length ? (w(), N("div", b3, [
          (w(!0), N(de, null, Te(o.value, ({ row: c, ver: u, cause: d, duration: p }) => (w(), ue(f(be), {
            key: c.run_id,
            class: "wf-runs-row",
            text: "",
            severity: "secondary",
            onClick: (h) => r("select", c)
          }, {
            default: se(() => [
              z(f(kt), {
                class: "wf-run-status-tag",
                severity: i(f(oo)(c)),
                value: f(no)(f(oo)(c))
              }, null, 8, ["severity", "value"]),
              v("span", k3, [
                v("span", _3, "Started " + W(f(nn)(c.started_at || c.finished_at)), 1),
                v("span", $3, W(f(ui)(c.run_id)), 1),
                d ? (w(), N("span", {
                  key: 0,
                  class: "wf-runs-cause",
                  title: d
                }, W(d), 9, E3)) : K("", !0)
              ]),
              v("span", x3, W(p), 1),
              z(f(kt), {
                class: "wf-run-version-tag",
                severity: u.kind === "published" ? "secondary" : "warn",
                value: u.label,
                title: u.title
              }, null, 8, ["severity", "value", "title"]),
              z(f(re), {
                icon: "tabler:chevron-right",
                class: "wf-runs-go",
                "aria-hidden": "true"
              })
            ]),
            _: 2
          }, 1032, ["onClick"]))), 128))
        ])) : (w(), N("p", w3, "No runs yet. Choose “Run with an input”, or publish and trigger this Workflow, to see runs here."))
      ]),
      _: 1
    }));
  }
});
function S3(e, t) {
  return t == null ? !1 : e > t;
}
function Aa(e, t) {
  return t ?? e.length;
}
function N3(e) {
  const t = e?.input_keys ?? [], n = e?.output_keys ?? [], r = e?.error_keys ?? [], o = Aa(t, e?.input_count), i = Aa(n, e?.output_count), s = Aa(r, e?.error_count);
  return {
    input: t,
    output: n,
    error: r,
    inputCount: o,
    outputCount: i,
    errorCount: s,
    empty: o === 0 && i === 0 && s === 0
  };
}
function Ra(e, t) {
  return e.length ? e.join(", ") : t > 0 ? `${t} field${t === 1 ? "" : "s"}` : "none";
}
function I3(e) {
  return `Restore v${e} as a new unpublished draft. This never changes version history.`;
}
function T3(e, t) {
  if (!e) return t;
  for (const o of ["title", "name", "label"])
    if (typeof e[o] == "string" && e[o]) return e[o];
  const n = typeof e.source_id == "string" ? e.source_id : "", r = typeof e.target_id == "string" ? e.target_id : "";
  return n && r ? `${n} → ${r}` : t;
}
function M3(e) {
  return e.map((t) => ({ id: t.id, name: T3(t.after || t.before, t.id) }));
}
function O3(e) {
  if (typeof e == "string" && e) return e;
  if (!e || typeof e != "object" || Array.isArray(e)) return "Input or result changed.";
  const t = e, n = typeof t.field == "string" ? t.field : typeof t.key == "string" ? t.key : "Input or result", r = typeof t.type == "string" ? t.type : typeof t.kind == "string" ? t.kind : "changed";
  return `${n}: ${r}`;
}
function A3(e) {
  const t = e.graph;
  return e.interface.changes.length > 0 || Object.values(t.nodes).some((n) => n.length > 0) || Object.values(t.edges).some((n) => n.length > 0);
}
const R3 = {
  key: 0,
  class: "wf-runs-loading"
}, D3 = {
  key: 0,
  class: "wf-sim-note"
}, P3 = { key: 0 }, L3 = { key: 1 }, B3 = { class: "wf-vers-list" }, V3 = { class: "wf-vers-meta" }, z3 = { class: "wf-vers-when" }, F3 = {
  key: 0,
  class: "wf-vers-current"
}, H3 = { class: "wf-vers-who" }, U3 = {
  key: 0,
  class: "wf-vers-detail"
}, q3 = {
  key: 0,
  class: "wf-runs-loading"
}, W3 = { class: "wf-vers-detail-h" }, j3 = { class: "wf-vers-detail-title" }, G3 = {
  key: 0,
  class: "wf-sim-note"
}, Y3 = {
  key: 1,
  class: "wf-vers-io"
}, X3 = { class: "wf-vers-io-row" }, K3 = { class: "wf-vers-io-row" }, Z3 = { class: "wf-vers-io-row" }, J3 = { class: "wf-vers-actions" }, Q3 = {
  key: 0,
  class: "wf-vers-compare"
}, eP = {
  key: 3,
  class: "wf-vers-diff",
  "aria-label": "Changes between versions"
}, tP = { class: "wf-vers-detail-h" }, nP = { class: "wf-vers-detail-title" }, oP = {
  key: 0,
  class: "wf-panel-hint"
}, rP = /* @__PURE__ */ Ce({
  __name: "VersionHistoryPanel",
  props: {
    workflowId: {},
    definitionEditSeq: {}
  },
  emits: ["close", "restore"],
  setup(e, { emit: t }) {
    const n = e, r = t, o = X(!1), i = X(""), s = X([]), a = X(null), l = X(null), c = X(!1), u = X(""), d = X(null), p = X(null), h = X(!1), y = X(""), b = X(!1), m = X(""), $ = zf();
    async function S() {
      o.value = !0, i.value = "";
      try {
        s.value = await Ff(n.workflowId), s.value.length && E(s.value[0].version);
      } catch (I) {
        i.value = We(I, "Couldn’t load version history.");
      } finally {
        o.value = !1;
      }
    }
    async function E(I) {
      a.value = I, l.value = null, u.value = "", p.value = null, y.value = "", c.value = !0;
      try {
        const C = await Hf(n.workflowId, I);
        if (a.value !== I) return;
        l.value = C;
      } catch (C) {
        u.value = We(C, "Couldn’t load this version.");
      } finally {
        a.value === I && (c.value = !1);
      }
    }
    Ye(S), Ie(() => n.workflowId, () => {
      a.value = null, l.value = null, S();
    });
    const g = j(() => s.value[0] ?? null), x = j(() => S3(n.definitionEditSeq, g.value?.def_seq)), k = j(() => l.value ? N3(l.value.interface) : null), B = j(() => {
      const I = s.value.findIndex((C) => C.version === a.value);
      return I >= 0 ? s.value[I + 1]?.version ?? null : null;
    }), O = j(() => d.value || B.value), A = j(() => s.value.filter((I) => I.version !== a.value)), R = j(() => [
      { label: "previous version", value: null },
      ...A.value.map((I) => ({ label: `v${I.version}`, value: I.version }))
    ]);
    async function D() {
      if (!(a.value == null || O.value == null || h.value)) {
        h.value = !0, y.value = "", p.value = null;
        try {
          const I = Math.min(a.value, O.value), C = Math.max(a.value, O.value);
          p.value = await ew(n.workflowId, I, C);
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
          r("restore", await tw(n.workflowId, a.value));
        } catch (I) {
          m.value = We(I, "Couldn’t restore this version as a new draft.");
        } finally {
          b.value = !1;
        }
      }
    }
    function H() {
      if (a.value == null || b.value) return;
      const I = {
        group: "version-restore",
        header: "Restore as new draft",
        message: I3(a.value),
        rejectLabel: "Cancel",
        acceptLabel: "Create new draft",
        accept: () => {
          T();
        }
      };
      $.require(I);
    }
    function _(I) {
      I || r("close");
    }
    return (I, C) => (w(), N(de, null, [
      z(f(Uf), { group: "version-restore" }),
      z(f(en), {
        visible: !0,
        modal: "",
        "dismissable-mask": "",
        header: "Version history",
        class: "wf-sim-pop wf-vers-pop",
        "onUpdate:visible": _
      }, {
        default: se(() => [
          o.value ? (w(), N("div", R3, [
            z(f(It), {
              class: "wf-status-spinner",
              "stroke-width": "4",
              "aria-label": "Loading versions"
            }),
            C[1] || (C[1] = v("span", null, "Loading versions…", -1))
          ])) : i.value ? (w(), ue(f(Xe), {
            key: 1,
            severity: "error",
            closable: !1
          }, {
            default: se(() => [
              ge(W(i.value), 1)
            ]),
            _: 1
          })) : (w(), N(de, { key: 2 }, [
            s.value.length ? (w(), N(de, { key: 1 }, [
              v("p", {
                class: Ee(["wf-vers-draft", x.value ? "is-pending" : "is-clean"]),
                role: "status"
              }, [
                z(f(re), {
                  icon: x.value ? "tabler:pencil" : "tabler:circle-check",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                x.value ? (w(), N("span", P3, "Draft has unpublished edits since v" + W(g.value?.version) + ".", 1)) : (w(), N("span", L3, "Draft matches v" + W(g.value?.version) + " — nothing to publish.", 1))
              ], 2),
              v("div", B3, [
                (w(!0), N(de, null, Te(s.value, (L, V) => (w(), ue(f(be), {
                  key: L.version,
                  class: Ee(["wf-vers-row", L.version === a.value && "is-selected"]),
                  text: "",
                  severity: "secondary",
                  onClick: (q) => E(L.version)
                }, {
                  default: se(() => [
                    z(f(kt), {
                      class: "wf-version-tag",
                      severity: "secondary",
                      value: `v${L.version}`
                    }, null, 8, ["value"]),
                    v("span", V3, [
                      v("span", z3, [
                        ge(W(f(nn)(L.created_at)), 1),
                        V === 0 ? (w(), N("span", F3, "Current")) : K("", !0)
                      ]),
                      v("span", H3, W(L.created_by || "Unknown"), 1)
                    ]),
                    z(f(re), {
                      icon: "tabler:chevron-right",
                      class: "wf-runs-go",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 2
                }, 1032, ["class", "onClick"]))), 128))
              ]),
              a.value != null ? (w(), N("section", U3, [
                c.value ? (w(), N("div", q3, [
                  z(f(It), {
                    class: "wf-status-spinner",
                    "stroke-width": "4",
                    "aria-label": `Loading version ${a.value}`
                  }, null, 8, ["aria-label"]),
                  v("span", null, "Loading v" + W(a.value) + "…", 1)
                ])) : u.value ? (w(), ue(f(Xe), {
                  key: 1,
                  severity: "error",
                  closable: !1
                }, {
                  default: se(() => [
                    ge(W(u.value), 1)
                  ]),
                  _: 1
                })) : l.value && k.value ? (w(), N(de, { key: 2 }, [
                  v("div", W3, [
                    v("span", j3, "v" + W(l.value.version) + " inputs and results", 1),
                    C[2] || (C[2] = v("span", { class: "wf-vers-detail-note" }, "Read-only", -1))
                  ]),
                  k.value.empty ? (w(), N("p", G3, "This version does not define expected input, a result, or error details.")) : (w(), N("dl", Y3, [
                    v("div", X3, [
                      C[3] || (C[3] = v("dt", null, "In", -1)),
                      v("dd", null, W(f(Ra)(k.value.input, k.value.inputCount)), 1)
                    ]),
                    v("div", K3, [
                      C[4] || (C[4] = v("dt", null, "Out", -1)),
                      v("dd", null, W(f(Ra)(k.value.output, k.value.outputCount)), 1)
                    ]),
                    v("div", Z3, [
                      C[5] || (C[5] = v("dt", null, "Error", -1)),
                      v("dd", null, W(f(Ra)(k.value.error, k.value.errorCount)), 1)
                    ])
                  ])),
                  v("div", J3, [
                    A.value.length ? (w(), N("label", Q3, [
                      C[6] || (C[6] = ge("Compare with ", -1)),
                      z(f(Lt), {
                        modelValue: d.value,
                        "onUpdate:modelValue": C[0] || (C[0] = (L) => d.value = L),
                        options: R.value,
                        "option-label": "label",
                        "option-value": "value",
                        "aria-label": "Compare with version"
                      }, null, 8, ["modelValue", "options"])
                    ])) : K("", !0),
                    z(f(be), {
                      severity: "secondary",
                      outlined: "",
                      disabled: !O.value || h.value,
                      loading: h.value,
                      onClick: D
                    }, {
                      default: se(() => [
                        h.value ? K("", !0) : (w(), ue(f(re), {
                          key: 0,
                          icon: "tabler:git-compare",
                          "aria-hidden": "true"
                        })),
                        C[7] || (C[7] = v("span", null, "Compare", -1))
                      ]),
                      _: 1
                    }, 8, ["disabled", "loading"]),
                    z(f(be), {
                      disabled: b.value,
                      loading: b.value,
                      onClick: H
                    }, {
                      default: se(() => [
                        b.value ? K("", !0) : (w(), ue(f(re), {
                          key: 0,
                          icon: "tabler:history-up",
                          "aria-hidden": "true"
                        })),
                        C[8] || (C[8] = v("span", null, "Restore as new draft", -1))
                      ]),
                      _: 1
                    }, 8, ["disabled", "loading"])
                  ]),
                  m.value ? (w(), ue(f(Xe), {
                    key: 2,
                    severity: "error",
                    closable: !1
                  }, {
                    default: se(() => [
                      ge(W(m.value), 1)
                    ]),
                    _: 1
                  })) : K("", !0),
                  p.value ? (w(), N("section", eP, [
                    v("div", tP, [
                      v("span", nP, "Changes from v" + W(p.value.from_version) + " to v" + W(p.value.to_version), 1),
                      C[9] || (C[9] = v("span", { class: "wf-vers-detail-note" }, "Read-only", -1))
                    ]),
                    f(A3)(p.value) ? (w(), N(de, { key: 1 }, [
                      p.value.interface.changes.length ? (w(), ue(f(Xe), {
                        key: 0,
                        class: "wf-vers-compat",
                        severity: "warn",
                        closable: !1
                      }, {
                        default: se(() => [
                          z(f(re), {
                            icon: "tabler:alert-triangle",
                            "aria-hidden": "true"
                          }),
                          v("div", null, [
                            C[10] || (C[10] = v("strong", null, "Expected input or result changed", -1)),
                            (w(!0), N(de, null, Te(p.value.interface.changes, (L, V) => (w(), N("span", { key: V }, W(f(O3)(L)), 1))), 128))
                          ])
                        ]),
                        _: 1
                      })) : K("", !0),
                      (w(!0), N(de, null, Te([{ label: "Steps added", rows: p.value.graph.nodes.added }, { label: "Steps removed", rows: p.value.graph.nodes.removed }, { label: "Steps changed", rows: p.value.graph.nodes.changed }, { label: "Connections added", rows: p.value.graph.edges.added }, { label: "Connections removed", rows: p.value.graph.edges.removed }, { label: "Connections changed", rows: p.value.graph.edges.changed }], (L) => mn((w(), N("div", {
                        key: L.label,
                        class: "wf-vers-diff-group"
                      }, [
                        v("strong", null, W(L.label), 1),
                        (w(!0), N(de, null, Te(f(M3)(L.rows), (V) => (w(), N("span", {
                          key: V.id
                        }, W(V.name), 1))), 128))
                      ])), [
                        [So, L.rows.length]
                      ])), 128))
                    ], 64)) : (w(), N("p", oP, "No input, result, step, or connection changes were recorded."))
                  ])) : K("", !0)
                ], 64)) : K("", !0)
              ])) : K("", !0)
            ], 64)) : (w(), N("p", D3, " No versions published yet. Publish to save the current Workflow as v1; you can keep editing it as a draft. "))
          ], 64))
        ]),
        _: 1
      })
    ], 64));
  }
}), iP = {
  "aria-label": "Run published Workflow",
  class: "wf-published-run"
}, sP = {
  key: 0,
  role: "alert"
}, aP = {
  key: 1,
  role: "status"
}, lP = {
  key: 0,
  role: "alert"
}, uP = /* @__PURE__ */ Ce({
  __name: "PublishedRunPanel",
  props: {
    workflowId: {},
    publishedVersion: {}
  },
  emits: ["close"],
  setup(e, { emit: t }) {
    const n = e, r = t, o = X(null), i = X({}), s = X(!0), a = X(!1), l = X("");
    let c = 0;
    const u = j(() => JSON.stringify({ kind: "workflow", flow_ref: { kind: "flow", id: n.workflowId, version: n.publishedVersion }, input: i.value }));
    async function d() {
      const p = ++c;
      a.value = !1, l.value = "", i.value = {}, s.value = !0;
      try {
        if (!n.workflowId || !Number.isInteger(n.publishedVersion) || n.publishedVersion < 1) throw new Error("Publish this Workflow before running a published version");
        const h = await Hf(n.workflowId, n.publishedVersion);
        if (p !== c) return;
        if (h.version !== n.publishedVersion) throw new Error("Published version does not match the request");
        o.value = h.input_schema, a.value = !0;
      } catch (h) {
        p === c && (l.value = sw(h, "Could not read the published Workflow"));
      }
    }
    return Ie(() => [n.workflowId, n.publishedVersion], () => {
      d();
    }, { immediate: !0 }), lt(() => {
      c += 1;
    }), (p, h) => (w(), N("section", iP, [
      v("header", null, [
        h[3] || (h[3] = v("h2", null, "Run published Workflow", -1)),
        v("button", {
          type: "button",
          class: "p-button p-button-secondary",
          onClick: h[0] || (h[0] = (y) => r("close"))
        }, "Close published run")
      ]),
      v("p", null, "Run published version " + W(e.publishedVersion) + " with the selected account. Follow its progress in Past runs.", 1),
      l.value ? (w(), N("p", sP, W(l.value), 1)) : a.value ? (w(), N(de, { key: 2 }, [
        z(Ml, {
          mode: "value",
          schema: o.value,
          "model-value": i.value,
          "reset-key": f(c),
          rows: 5,
          "onUpdate:modelValue": h[1] || (h[1] = (y) => i.value = y),
          onValid: h[2] || (h[2] = (y) => s.value = y)
        }, null, 8, ["schema", "model-value", "reset-key"]),
        s.value ? K("", !0) : (w(), N("p", lP, "Fix the input before queuing a run.")),
        s.value ? (w(), ue(Xr, {
          key: 1,
          tag: "wc-manual-task-launcher",
          attrs: { target: u.value, parent: e.workflowId, title: "Published Workflow run" }
        }, null, 8, ["attrs"])) : K("", !0)
      ], 64)) : (w(), N("p", aP, "Loading published input…"))
    ]));
  }
}), cP = { class: "wf-trigger-description" }, dP = { class: "wf-trigger-body" }, fP = {
  key: 2,
  class: "wf-trigger-loading"
}, pP = /* @__PURE__ */ Ce({
  __name: "AddTriggerPanel",
  props: {
    workflowId: {},
    publishedVersion: {}
  },
  emits: ["close"],
  setup(e, { emit: t }) {
    const n = e, r = t, o = j(() => TT(n.workflowId, n.publishedVersion)), i = X(!1), s = X("");
    Ye(async () => {
      try {
        await zi(o.value.tag, { timeoutMs: 8e3 }), i.value = !0;
      } catch {
        s.value = "Couldn’t load the triggers. Try again from Automations.";
      }
    });
    function a(l) {
      l || r("close");
    }
    return (l, c) => (w(), ue(f(en), {
      visible: !0,
      modal: "",
      "dismissable-mask": "",
      header: f(NT),
      class: "wf-trigger-modal",
      "onUpdate:visible": a
    }, {
      default: se(() => [
        v("p", cP, W(f(IT)), 1),
        v("div", dP, [
          i.value ? (w(), ue(yn(o.value.tag), Bo({ key: 0 }, o.value.attrs, {
            onClose: c[0] || (c[0] = (u) => r("close"))
          }), null, 16)) : s.value ? (w(), ue(f(Xe), {
            key: 1,
            class: "wf-setup-error",
            severity: "error",
            closable: !1
          }, {
            default: se(() => [
              ge(W(s.value), 1)
            ]),
            _: 1
          })) : (w(), N("div", fP, [
            z(f(It), {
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
}), hP = {
  key: 0,
  class: "wf-callpick-selected"
}, vP = { class: "wf-callpick-selected-top" }, gP = { class: "wf-callpick-badges" }, mP = { class: "wf-callpick-io" }, yP = { class: "wf-callpick-ico" }, wP = { class: "wf-callpick-main" }, bP = { class: "wf-callpick-title" }, kP = { class: "wf-callpick-meta" }, _P = { key: 0 }, $P = { key: 1 }, EP = { class: "wf-callpick-schema" }, xP = ["title"], CP = /* @__PURE__ */ Ce({
  __name: "FlowPicker",
  props: {
    workflowId: {},
    selectedId: {},
    upstreamSchema: {}
  },
  emits: ["select"],
  setup(e, { emit: t }) {
    const n = e, r = t, o = X(!1), i = X(""), s = X([]);
    async function a() {
      o.value = !0, i.value = "";
      try {
        const m = await $l({ filter: "published" });
        s.value = m.map(($) => Ty($, {}, [], n.workflowId)).filter(($) => $.callable && !!$.published_version);
      } catch (m) {
        i.value = m instanceof Error ? m.message : "Could not load Workflows.";
      } finally {
        o.value = !1;
      }
    }
    Ye(a), Ie(() => n.workflowId, a);
    function l(m, $) {
      return m.title.toLowerCase().includes($) || m.trigger_label.toLowerCase().includes($) || m.id.toLowerCase().includes($);
    }
    const c = j(() => s.value.find((m) => m.id === n.selectedId) || null);
    function u(m) {
      return iu(n.upstreamSchema, m.input_schema);
    }
    function d(m) {
      const $ = u(m).status;
      return $ === "error" ? "tabler:alert-triangle" : $ === "ok" ? "tabler:circle-check" : "tabler:circle-dashed";
    }
    function p(m) {
      const $ = u(m);
      return $.status === "error" ? $.message || "Needs mapping" : $.status === "ok" ? "Input matches" : "Input unknown";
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
    return (m, $) => (w(), ue(Iy, {
      rows: s.value,
      loading: o.value,
      error: i.value,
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
      onSelect: $[0] || ($[0] = (S) => r("select", S))
    }, {
      "before-list": se(() => [
        c.value ? (w(), N("div", hP, [
          v("div", vP, [
            z(f(re), {
              icon: "tabler:route",
              "aria-hidden": "true"
            }),
            v("span", null, W(c.value.title), 1)
          ]),
          v("div", gP, [
            z(f(kt), {
              class: "wf-callpick-badge",
              severity: "success",
              value: `Published v${c.value.published_version}`
            }, null, 8, ["value"]),
            c.value.has_draft_changes ? (w(), ue(f(kt), {
              key: 0,
              class: "wf-callpick-badge",
              severity: "warn",
              value: "Draft changes"
            })) : K("", !0)
          ]),
          v("div", mP, [
            v("span", null, [
              $[1] || ($[1] = v("strong", null, "In", -1)),
              ge(W(c.value.input_summary), 1)
            ]),
            v("span", null, [
              $[2] || ($[2] = v("strong", null, "Child out", -1)),
              ge(W(c.value.output_summary), 1)
            ]),
            $[3] || ($[3] = v("span", null, [
              v("strong", null, "Step out"),
              ge("Run details")
            ], -1))
          ])
        ])) : K("", !0)
      ]),
      row: se(({ item: S }) => [
        v("span", yP, [
          z(f(re), {
            icon: "tabler:route",
            "aria-hidden": "true"
          })
        ]),
        v("span", wP, [
          v("span", bP, W(S.title), 1),
          v("span", kP, [
            S.is_current ? (w(), N("span", _P, "Current")) : K("", !0),
            v("span", null, "v" + W(S.published_version), 1),
            S.has_draft_changes ? (w(), N("span", $P, "Draft")) : K("", !0)
          ]),
          v("span", EP, [
            v("span", null, [
              $[4] || ($[4] = v("strong", null, "In", -1)),
              ge(W(S.input_summary), 1)
            ]),
            v("span", null, [
              $[5] || ($[5] = v("strong", null, "Out", -1)),
              ge(W(S.output_summary), 1)
            ])
          ])
        ]),
        v("span", {
          class: Ee(["wf-callpick-compat", `is-${u(S).status}`]),
          title: p(S)
        }, [
          z(f(re), {
            icon: d(S),
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ], 10, xP)
      ]),
      _: 1
    }, 8, ["rows", "loading", "error"]));
  }
}), SP = {
  class: "wf-retries",
  "aria-label": "Retries"
}, NP = { class: "wf-retry-heading" }, IP = { class: "wf-panel-hint" }, TP = { class: "wf-retry-field" }, MP = { class: "wf-panel-hint" }, OP = ["for"], AP = { class: "wf-panel-hint" }, RP = { class: "wf-retry-field" }, DP = { class: "wf-panel-hint" }, PP = { class: "wf-retry-field" }, LP = { class: "wf-panel-hint" }, BP = { class: "wf-retry-heading" }, VP = ["for"], zP = {
  key: 0,
  class: "wf-panel-hint",
  role: "alert"
}, FP = { class: "wf-panel-hint" }, HP = /* @__PURE__ */ Ce({
  __name: "RetryPolicyPanel",
  props: {
    node: {},
    execution: {}
  },
  emits: ["update-node"],
  setup(e, { emit: t }) {
    const n = e, r = t, o = j(() => n.node.retry_policy || n.execution.retry_policy || void 0), i = j(() => n.execution.retry_policy || void 0), s = j(() => o.value?.maximum_attempts === 0), a = j(() => s.value && !p(n.node.schedule_to_close_timeout || n.execution.schedule_to_close_timeout).trim()), l = ["NotFound", "AlreadyExists", "Invalid", "PermissionDenied", "Unavailable", "Internal", "Canceled", "Conflict", "Timeout", "RateLimited"], c = [
      { field: "initial_interval", label: "Initial interval", default: "1s" },
      { field: "maximum_interval", label: "Maximum interval", default: "100 × initial interval" }
    ], u = [
      { field: "start_to_close_timeout", label: "Per-attempt timeout" },
      { field: "schedule_to_close_timeout", label: "Total window" }
    ];
    function d(y, b) {
      const m = { ...o.value, [y]: b };
      b === void 0 && delete m[y], r("update-node", { retry_policy: m });
    }
    function p(y) {
      return typeof y == "number" ? `${y}ms` : String(y ?? "");
    }
    function h(y) {
      return y.target.value.trim();
    }
    return (y, b) => (w(), N("section", SP, [
      v("div", NP, [
        b[5] || (b[5] = v("h3", { class: "wf-panel-label" }, "Retries", -1)),
        e.node.retry_policy ? (w(), ue(f(be), {
          key: 1,
          label: "Reset",
          "aria-label": "Reset retry policy",
          size: "small",
          text: "",
          onClick: b[1] || (b[1] = (m) => r("update-node", { retry_policy: !1 }))
        })) : (w(), ue(f(be), {
          key: 0,
          label: "Override",
          "aria-label": "Override retry policy",
          size: "small",
          text: "",
          onClick: b[0] || (b[0] = (m) => r("update-node", { retry_policy: { ...i.value } }))
        }))
      ]),
      v("p", IP, W(o.value ? "Maximum attempts includes the first attempt and defaults to 3. A zero attempt limit requires a total window." : "One attempt. Override the retry policy to retry failed attempts."), 1),
      o.value ? (w(), N(de, { key: 0 }, [
        v("div", TP, [
          b[6] || (b[6] = v("label", {
            class: "wf-retry-label",
            for: "wf-retry-attempts"
          }, "Maximum attempts", -1)),
          z(f(Fo), {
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
          v("p", MP, "Block default: " + W(i.value ? i.value.maximum_attempts ?? 3 : "one attempt"), 1)
        ]),
        (w(), N(de, null, Te(c, (m) => v("div", {
          key: m.field,
          class: "wf-retry-field"
        }, [
          v("label", {
            class: "wf-retry-label",
            for: `wf-retry-${m.field}`
          }, W(m.label), 9, OP),
          z(f(at), {
            id: `wf-retry-${m.field}`,
            class: "wf-input",
            "model-value": p(o.value[m.field]),
            "aria-label": m.label,
            placeholder: m.default,
            onChange: ($) => d(m.field, h($) || void 0)
          }, null, 8, ["id", "model-value", "aria-label", "placeholder", "onChange"]),
          v("p", AP, "Block default: " + W(p(i.value?.[m.field]) || (i.value ? m.default : "no policy")), 1)
        ])), 64)),
        v("div", RP, [
          b[7] || (b[7] = v("label", {
            class: "wf-retry-label",
            for: "wf-retry-backoff"
          }, "Backoff coefficient", -1)),
          z(f(Fo), {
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
          v("p", DP, "Block default: " + W(i.value ? i.value.backoff_coefficient ?? 2 : "no policy"), 1)
        ]),
        v("div", PP, [
          b[8] || (b[8] = v("span", {
            id: "wf-retry-kinds-label",
            class: "wf-retry-label"
          }, "Non-retryable error kinds", -1)),
          z(f(ci), {
            class: "wf-retry-kinds",
            "model-value": o.value.non_retryable_error_types || [],
            options: l,
            multiple: "",
            "aria-labelledby": "wf-retry-kinds-label",
            "onUpdate:modelValue": b[4] || (b[4] = (m) => d("non_retryable_error_types", m ?? []))
          }, null, 8, ["model-value"]),
          v("p", LP, "Block default: " + W(i.value?.non_retryable_error_types?.join(", ") || "none"), 1)
        ])
      ], 64)) : K("", !0),
      (w(), N(de, null, Te(u, (m) => v("div", {
        key: m.field,
        class: "wf-retry-field"
      }, [
        v("div", BP, [
          v("label", {
            class: "wf-retry-label",
            for: `wf-retry-${m.field}`
          }, W(m.label), 9, VP),
          e.node[m.field] !== void 0 && e.node[m.field] !== !1 ? (w(), ue(f(be), {
            key: 0,
            label: "Reset",
            "aria-label": `Reset ${m.label.toLowerCase()}`,
            text: "",
            size: "small",
            onClick: ($) => r("update-node", { [m.field]: !1 })
          }, null, 8, ["aria-label", "onClick"])) : K("", !0)
        ]),
        z(f(at), {
          id: `wf-retry-${m.field}`,
          class: "wf-input",
          "model-value": p(e.node[m.field] || e.execution[m.field]),
          "aria-label": m.label,
          "aria-required": m.field === "schedule_to_close_timeout" && s.value,
          invalid: m.field === "schedule_to_close_timeout" && a.value,
          placeholder: "No timeout",
          onChange: ($) => r("update-node", { [m.field]: h($) || !1 })
        }, null, 8, ["id", "model-value", "aria-label", "aria-required", "invalid", "onChange"]),
        m.field === "schedule_to_close_timeout" && a.value ? (w(), N("p", zP, "A zero attempt limit requires a positive total window.")) : K("", !0),
        v("p", FP, "Block default: " + W(p(e.execution[m.field]) || "no timeout") + ". Use durations such as 500ms or 30s.", 1)
      ])), 64))
    ]));
  }
}), UP = "Checked after every pass. Reference result (the last pass’s output), state or iteration — a bare name reads from state.", qP = "Safety cap. If the condition still holds after this many passes, the step fails with MAX_ITERATIONS_EXCEEDED — wire its Failed port to recover instead of ending the run. 0 uses the default (8).", WP = "Runs the same steps once per item of a list. Wire those steps from the “each item” port; the collected results continue from “all results”. How many run at the same time is the batch size below.", jP = "How many items run at the same time. Default 8.", GP = "Attempts every item and keeps going when one fails. The output is one entry per item, each carrying its result or its error { code, message }.", YP = "Stops at the first item that fails — that failure becomes this step’s failure (route it with the Failed port). The output is the results array in source order.", XP = "Runs the selected Workflow and waits for it to finish. Its result continues from the Finished port; if it fails, the Failed port carries { code, message }.";
function KP(e) {
  const t = e && typeof e == "object" && !Array.isArray(e) ? e : {};
  return typeof t.predicate == "string" ? t.predicate : "";
}
function ZP(e, t) {
  return { ...e && typeof e == "object" && !Array.isArray(e) ? e : {}, predicate: t.trim() };
}
function JP(e) {
  return "config" in e;
}
const jr = "The assistant couldn’t draft these settings.";
async function QP(e) {
  let t;
  try {
    t = (await fo.post(`/api/v1/workflows/${encodeURIComponent(e.workflowId)}/assist/config`, {
      intent: e.intent,
      node_id: e.nodeId,
      ...e.upstreamSchema ? { upstream_schema: e.upstreamSchema } : {}
    }, { timeout: 105e3 })).data;
  } catch (r) {
    const o = r?.response?.data;
    return o && typeof o == "object" && (typeof o.message == "string" || typeof o.code == "string") ? { error: Xn(o, jr) } : Lf(r) === 404 ? { error: Bu, unavailable: !0 } : o ? { error: Xn(o, jr) } : { error: r instanceof Error && r.message ? r.message : jr };
  }
  if (!t || typeof t != "object") return { error: Bu, unavailable: !0 };
  const n = t;
  return n.success === !1 ? { error: Xn(n, jr) } : !n.config || typeof n.config != "object" || Array.isArray(n.config) ? { error: "The assistant returned no settings." } : {
    config: n.config,
    notes: typeof n.notes == "string" && n.notes.trim() ? n.notes.trim() : void 0,
    ...n.config_schema && typeof n.config_schema == "object" && !Array.isArray(n.config_schema) ? { configSchema: n.config_schema } : {}
  };
}
const e4 = {
  class: "wf-config-assist",
  "aria-label": "Describe this step"
}, t4 = ["for"], n4 = { class: "wf-config-assist__compose" }, o4 = {
  key: 1,
  class: "wf-config-assist__preview",
  role: "region",
  "aria-label": "Drafted settings"
}, r4 = { class: "wf-config-assist__preview-head" }, i4 = {
  key: 0,
  class: "wf-config-assist__notes"
}, s4 = { class: "wf-config-assist__changes" }, a4 = {
  key: 0,
  class: "wf-config-assist__before"
}, l4 = { class: "wf-config-assist__after" }, u4 = { class: "wf-config-assist__actions" }, Da = "This step changed while the draft was being prepared. Review the current settings and draft again.", Bv = /* @__PURE__ */ Ce({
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
    const n = e, r = t, o = X(""), i = X(!1), s = X(""), a = X(""), l = X(null), c = X(null), u = X(null), d = X(!1);
    let p = 0, h = "";
    function y(I) {
      const C = /* @__PURE__ */ new WeakSet();
      function L(V, q) {
        if (q > 20) return "[max-depth]";
        if (!V || typeof V != "object") return V;
        if (C.has(V)) return "[cycle]";
        if (C.add(V), Array.isArray(V)) {
          const ie = V.map((fe) => L(fe, q + 1));
          return C.delete(V), ie;
        }
        const J = {};
        for (const ie of Object.keys(V).sort())
          J[ie] = L(V[ie], q + 1);
        return C.delete(V), J;
      }
      try {
        return JSON.stringify(L(I, 0));
      } catch {
        return "[unserializable]";
      }
    }
    const b = j(() => y([
      n.workflowId,
      n.resetKey,
      n.configSchema || {}
    ])), m = j(() => c.value || n.configSchema || {}), $ = j(() => y(n.currentConfig)), S = j(() => y([
      n.workflowId,
      n.resetKey,
      n.configSchema,
      n.currentConfig
    ]));
    function E() {
      const I = i.value || l.value !== null;
      p += 1, h = "", o.value = "", i.value = !1, s.value = I ? Da : "", a.value = "", l.value = null, c.value = null, u.value = null, d.value = !1;
    }
    Ie(b, E, { flush: "sync" }), Ie($, (I) => {
      if (h && I === h) {
        h = "";
        return;
      }
      const C = i.value || l.value !== null;
      p += 1, i.value = !1, l.value = null, a.value = "", u.value = null, d.value = !1, C && (s.value = Da);
    }, { flush: "sync" }), lt(() => {
      p += 1;
    });
    function g(I, C) {
      return y(I) === y(C);
    }
    function x(I) {
      const C = m.value.properties;
      if (C && typeof C == "object" && !Array.isArray(C)) {
        const L = C[I];
        if (L && typeof L == "object" && !Array.isArray(L)) {
          const V = L.title;
          if (typeof V == "string" && V.trim()) return V.trim();
        }
      }
      return I.replace(/_/g, " ").replace(/^./, (L) => L.toUpperCase());
    }
    function k(I) {
      if (I === void 0) return "Not set";
      if (typeof I == "string") return I || "Empty";
      if (Array.isArray(I)) return `${I.length} item${I.length === 1 ? "" : "s"}`;
      if (I && typeof I == "object") {
        const C = I, L = C.properties && typeof C.properties == "object" && !Array.isArray(C.properties) ? Object.keys(C.properties) : [];
        if (C.type === "object" || L.length) {
          const V = Array.isArray(C.required) ? C.required.length : 0;
          return `${L.length} field${L.length === 1 ? "" : "s"}${V ? ` · ${V} required` : ""}`;
        }
        try {
          return JSON.stringify(C, null, 2);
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
    const B = j(() => Array.from(/* @__PURE__ */ new Set([
      ...Object.keys(n.currentConfig),
      ...Object.keys(l.value || {})
    ])).sort().map((I) => ({
      key: I,
      label: x(I),
      before: n.currentConfig[I],
      after: l.value?.[I],
      changed: !g(n.currentConfig[I], l.value?.[I])
    })));
    function O(I, C = 0) {
      if (!I || typeof I != "object" || Array.isArray(I) || C > 12) return C > 12;
      const L = I;
      if (L.picker != null || L.class != null) return !0;
      const V = L.properties;
      return V && typeof V == "object" && !Array.isArray(V) && Object.values(V).some((q) => O(q, C + 1)) || O(L.items, C + 1) ? !0 : O(L.additionalProperties, C + 1);
    }
    function A(I, C, L) {
      const V = L && typeof L == "object" && !Array.isArray(L) ? L : {};
      if (!(V.type === "object" || !!V.properties && typeof V.properties == "object" && !Array.isArray(V.properties)) || !I || typeof I != "object" || Array.isArray(I) || !C || typeof C != "object" || Array.isArray(C)) return C;
      const J = V.properties && typeof V.properties == "object" && !Array.isArray(V.properties) ? V.properties : {}, ie = { ...I };
      for (const [fe, Z] of Object.entries(C)) {
        const ee = J[fe] ?? (V.additionalProperties && typeof V.additionalProperties == "object" ? V.additionalProperties : void 0);
        ie[fe] = A(ie[fe], Z, ee);
      }
      return ie;
    }
    function R(I) {
      const C = m.value.properties, L = C && typeof C == "object" && !Array.isArray(C) ? C : {};
      if (!Object.keys(L).length) return { ...n.currentConfig, ...I };
      const V = {};
      for (const [q, J] of Object.entries(I)) {
        const ie = L[q], fe = ie && typeof ie == "object" && !Array.isArray(ie) ? ie : {};
        O(fe) || (V[q] = J);
      }
      return A(n.currentConfig, V, m.value);
    }
    async function D() {
      const I = o.value.trim();
      if (!I || i.value) return;
      i.value = !0;
      const C = ++p, L = S.value;
      s.value = "", d.value = !1;
      const V = await QP({
        workflowId: n.workflowId,
        nodeId: n.resetKey,
        intent: I,
        ...n.upstreamSchema ? { upstreamSchema: n.upstreamSchema } : {}
      });
      if (C === p) {
        if (L !== S.value) {
          i.value = !1, l.value = null, a.value = "", s.value = Da;
          return;
        }
        if (i.value = !1, !JP(V)) {
          s.value = V.error, l.value = null, a.value = "";
          return;
        }
        V.configSchema && (c.value = V.configSchema), l.value = R(V.config), a.value = V.notes || "";
      }
    }
    function T() {
      l.value = null, a.value = "", s.value = "";
    }
    function H() {
      if (!l.value) return;
      u.value = { ...n.currentConfig };
      const I = { ...l.value };
      h = y(I), r("accept", I), l.value = null, a.value = "", d.value = !0;
    }
    function _() {
      if (!u.value) return;
      const I = { ...u.value };
      h = y(I), r("undo", I), u.value = null, d.value = !1;
    }
    return (I, C) => (w(), N("section", e4, [
      v("label", {
        class: "wf-config-assist__label",
        for: `wf-config-intent-${e.resetKey}`
      }, "Describe this step", 8, t4),
      v("div", n4, [
        z(f(Tl), {
          id: `wf-config-intent-${e.resetKey}`,
          modelValue: o.value,
          "onUpdate:modelValue": C[0] || (C[0] = (L) => o.value = L),
          class: "wf-textarea",
          rows: "2",
          placeholder: "Explain how this step should behave…",
          onKeydown: [
            Je(Ae(D, ["meta", "prevent"]), ["enter"]),
            Je(Ae(D, ["ctrl", "prevent"]), ["enter"])
          ]
        }, null, 8, ["id", "modelValue", "onKeydown"]),
        z(f(be), {
          class: "wf-config-assist__draft",
          disabled: !o.value.trim() || i.value,
          loading: i.value,
          onClick: D
        }, {
          default: se(() => [
            i.value ? K("", !0) : (w(), ue(f(re), {
              key: 0,
              icon: "tabler:sparkles",
              "aria-hidden": "true"
            })),
            v("span", null, W(i.value ? "Drafting…" : "Draft with AI"), 1)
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
        default: se(() => [
          ge(W(s.value), 1)
        ]),
        _: 1
      })) : K("", !0),
      l.value ? (w(), N("div", o4, [
        v("div", r4, [
          C[1] || (C[1] = v("strong", null, "Review drafted settings", -1)),
          v("span", null, W(B.value.filter((L) => L.changed).length) + " changed", 1)
        ]),
        a.value ? (w(), N("p", i4, W(a.value), 1)) : K("", !0),
        v("dl", s4, [
          (w(!0), N(de, null, Te(B.value, (L) => (w(), N("div", {
            key: L.key,
            class: Ee({ "is-unchanged": !L.changed })
          }, [
            v("dt", null, W(L.label), 1),
            v("dd", null, [
              L.changed ? (w(), N("span", a4, W(k(L.before)), 1)) : K("", !0),
              v("span", l4, W(k(L.after)), 1)
            ])
          ], 2))), 128))
        ]),
        v("div", u4, [
          z(f(be), {
            class: "wf-config-assist__accept",
            onClick: H
          }, {
            default: se(() => [...C[2] || (C[2] = [
              ge("Accept", -1)
            ])]),
            _: 1
          }),
          z(f(be), {
            severity: "secondary",
            text: "",
            onClick: T
          }, {
            default: se(() => [...C[3] || (C[3] = [
              ge("Cancel", -1)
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
        default: se(() => [
          C[5] || (C[5] = v("span", null, "Draft applied. You can edit every field below.", -1)),
          z(f(be), {
            severity: "secondary",
            outlined: "",
            onClick: _
          }, {
            default: se(() => [...C[4] || (C[4] = [
              ge("Undo", -1)
            ])]),
            _: 1
          })
        ]),
        _: 1
      })) : K("", !0)
    ]));
  }
});
function Gr(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function c4(e) {
  const t = Array.isArray(e.type) ? e.type.find((n) => n !== "null") : e.type;
  return t === "string" || t === "number" || t === "integer" || t === "boolean" || t === "array" ? t === "integer" ? "number" : t : "unknown";
}
function Vv(e, t = !1) {
  const n = [];
  function r(o, i = "", s = 0) {
    if (s > 10) return;
    const a = Gr(o), l = Gr(a.properties);
    for (const [c, u] of Object.entries(l)) {
      const d = Gr(u), p = i ? `${i}.${c}` : c, h = c4(d), y = typeof d.title == "string" && d.title.trim() ? d.title.trim() : c.replace(/_/g, " ");
      h === "array" ? t && n.push({ path: p, label: y, type: h }) : h === "unknown" && Object.keys(Gr(d.properties)).length ? r(d, p, s + 1) : t || n.push({ path: p, label: y, type: h });
    }
  }
  return r(e), n;
}
function cf(e) {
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
function d4(e) {
  return `'${e.replace(/\\/g, "\\\\").replace(/'/g, "\\'")}'`;
}
function f4(e, t, n = "output") {
  const r = e.field.trim();
  if (!r) return "";
  const o = `${n}.${r}`;
  if (e.operator === "truthy") return `${o} == true`;
  if (e.operator === "falsy") return `${o} == false`;
  const i = { eq: "==", neq: "!=", gt: ">", gte: ">=", lt: "<", lte: "<=" }[e.operator];
  if (!i) return "";
  const s = e.value.trim();
  if (!s) return "";
  const a = t === "number" && Number.isFinite(Number(s)) ? String(Number(s)) : d4(s);
  return `${o} ${i} ${a}`;
}
function p4(e, t = "output") {
  const n = t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), r = e.trim().match(new RegExp(`^${n}\\.([A-Za-z_][\\w.]*)\\s*(==|!=|>=|<=|>|<)\\s*(.+)$`));
  if (!r) return null;
  const [, o, i, s] = r;
  if ((i === "==" || i === "!=") && (s === "true" || s === "false"))
    return { field: o, operator: s === "true" === (i === "==") ? "truthy" : "falsy", value: "" };
  const a = { "==": "eq", "!=": "neq", ">": "gt", ">=": "gte", "<": "lt", "<=": "lte" }[i];
  if (!a) return null;
  let l = s.trim();
  return (l.startsWith("'") && l.endsWith("'") || l.startsWith('"') && l.endsWith('"')) && (l = l.slice(1, -1)), { field: o, operator: a, value: l };
}
const h4 = ["aria-label"], v4 = {
  key: 0,
  class: "wf-predicate-row"
}, g4 = { key: 0 }, m4 = {
  key: 1,
  class: "wf-panel-hint wf-panel-hint--warn"
}, y4 = { class: "wf-predicate-advanced" }, df = /* @__PURE__ */ Ce({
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
    const n = e, r = t, o = j(() => Vv(n.schema)), i = X({ field: "", operator: "eq", value: "" }), s = X(!0), a = X("");
    let l = !1;
    const c = j(() => o.value.find((g) => g.path === i.value.field)), u = j(() => cf(c.value?.type || "unknown")), d = j(() => i.value.operator !== "truthy" && i.value.operator !== "falsy"), p = j(() => c.value?.type === "number" ? "number" : "text"), h = j(() => {
      const g = Number(i.value.value);
      return i.value.value.trim() !== "" && Number.isFinite(g) ? g : null;
    });
    function y(g) {
      a.value = g || "";
      const x = p4(g || "", n.root);
      x && o.value.some((k) => k.path === x.field) ? (i.value = x, s.value = !0) : (i.value = { field: "", operator: "eq", value: "" }, s.value = !g);
    }
    Ie(() => [n.modelValue, n.root, n.schema], () => {
      if (l) {
        l = !1;
        return;
      }
      y(n.modelValue);
    }, { immediate: !0, deep: !0 });
    function b(g) {
      l = !0, a.value = g, r("update:modelValue", g);
    }
    function m() {
      const g = f4(i.value, c.value?.type || "unknown", n.root);
      b(g);
    }
    function $(g) {
      i.value.value = g == null ? "" : String(g), m();
    }
    function S(g) {
      i.value.field = g || "";
      const x = cf(c.value?.type || "unknown").map((k) => k.value);
      x.includes(i.value.operator) || (i.value.operator = x[0] || "eq"), i.value.value = "", m();
    }
    function E(g) {
      g && (i.value.operator = g, m());
    }
    return (g, x) => (w(), N("section", {
      class: Ee(["wf-predicate", { "is-compact": e.compact }]),
      "aria-label": e.label
    }, [
      o.value.length ? (w(), N("div", v4, [
        v("label", null, [
          x[4] || (x[4] = v("span", null, "Field", -1)),
          z(f(Lt), {
            "model-value": i.value.field || null,
            options: o.value,
            "option-label": "label",
            "option-value": "path",
            placeholder: "Choose a field…",
            "aria-label": "Condition field",
            "onUpdate:modelValue": S
          }, null, 8, ["model-value", "options"])
        ]),
        v("label", null, [
          x[5] || (x[5] = v("span", null, "Check", -1)),
          z(f(Lt), {
            "model-value": i.value.operator,
            options: u.value,
            "option-label": "label",
            "option-value": "value",
            disabled: !i.value.field,
            "aria-label": "Condition operator",
            "onUpdate:modelValue": E
          }, null, 8, ["model-value", "options", "disabled"])
        ]),
        d.value ? (w(), N("label", g4, [
          x[6] || (x[6] = v("span", null, "Value", -1)),
          p.value === "number" ? (w(), ue(f(Fo), {
            key: 0,
            "model-value": h.value,
            disabled: !i.value.field,
            "use-grouping": !1,
            "aria-label": "Condition value",
            placeholder: "Enter a value",
            "onUpdate:modelValue": $
          }, null, 8, ["model-value", "disabled"])) : (w(), ue(f(at), {
            key: 1,
            modelValue: i.value.value,
            "onUpdate:modelValue": x[0] || (x[0] = (k) => i.value.value = k),
            disabled: !i.value.field,
            "aria-label": "Condition value",
            placeholder: "Enter a value",
            onChange: m
          }, null, 8, ["modelValue", "disabled"]))
        ])) : K("", !0)
      ])) : (w(), N("p", m4, "Connect a step with declared output fields to build this visually.")),
      z(f(aw), {
        collapsed: s.value,
        "onUpdate:collapsed": x[3] || (x[3] = (k) => s.value = k),
        class: "wf-predicate-disclosure",
        header: "Advanced expression",
        toggleable: ""
      }, {
        default: se(() => [
          v("div", y4, [
            z(f(at), {
              modelValue: a.value,
              "onUpdate:modelValue": x[1] || (x[1] = (k) => a.value = k),
              class: "wf-input wf-mono",
              "aria-label": "Condition expression",
              placeholder: "output.status == 'ready'",
              onChange: x[2] || (x[2] = (k) => b(a.value.trim()))
            }, null, 8, ["modelValue"]),
            x[7] || (x[7] = v("p", { class: "wf-panel-hint" }, "Use expr-lang only when the visual controls cannot express the rule.", -1))
          ])
        ]),
        _: 1
      }, 8, ["collapsed"])
    ], 10, h4));
  }
}), w4 = { class: "wf-panel-hint" }, b4 = { class: "wf-panel-hint" }, k4 = { class: "wf-panel-hint" }, _4 = { class: "wf-panel-hint" }, $4 = { class: "wf-panel-hint" }, E4 = { class: "wf-panel-hint" }, x4 = {
  key: 0,
  class: "wf-panel-hint wf-panel-hint--warn"
}, C4 = /* @__PURE__ */ Ce({
  __name: "LogicNodePanel",
  props: {
    workflowId: {},
    node: {},
    upstreamSchema: {},
    combineBranchConflict: {}
  },
  emits: ["update-node"],
  setup(e, { emit: t }) {
    const n = e, r = t, o = j(() => n.node?.config || {}), i = X("");
    Ie(() => n.node?.id, () => {
      n.node?.kind === "branch" && (i.value = KP(o.value));
    }, { immediate: !0 });
    function s() {
      r("update-node", { config: ZP(o.value, i.value) });
    }
    function a(I) {
      i.value = I, s();
    }
    function l(I) {
      a(typeof I.predicate == "string" ? I.predicate : "");
    }
    const c = X(""), u = X(0);
    Ie(() => n.node?.id, () => {
      c.value = String(o.value.continue_condition || "");
      const I = Number(o.value.max_iterations);
      u.value = Number.isFinite(I) && I > 0 ? I : 0;
    }, { immediate: !0 });
    function d() {
      const I = { ...o.value, continue_condition: c.value.trim() };
      u.value > 0 ? I.max_iterations = Math.round(u.value) : delete I.max_iterations, r("update-node", { config: I });
    }
    function p(I) {
      const C = Number(I);
      u.value = Number.isFinite(C) ? C : 0, d();
    }
    function h(I) {
      c.value = I, d();
    }
    const y = X(""), b = X(8), m = X(!1), $ = j(() => Vv(n.upstreamSchema, !0)), S = [
      { label: "Stop — fail this step at the first failed item", value: !1 },
      { label: "Continue — attempt every item, collect each result or error", value: !0 }
    ];
    Ie(() => n.node?.id, () => {
      if (!Vo(n.node?.kind)) return;
      const I = XC(n.node?.kind, o.value);
      y.value = I.sourceKey, b.value = I.batchSize, m.value = I.continueOnError;
    }, { immediate: !0 });
    function E() {
      r("update-node", KC(o.value, {
        sourceKey: y.value,
        batchSize: b.value,
        continueOnError: m.value
      }));
    }
    function g(I) {
      y.value = I || "", E();
    }
    function x(I) {
      m.value = I, E();
    }
    function k(I) {
      const C = Number(I);
      b.value = Math.max(1, Math.round(Number.isFinite(C) ? C : 1)), E();
    }
    const B = X("wait_all"), O = X("object"), A = [
      { label: "Wait for all — every incoming path must finish first", value: "wait_all" },
      { label: "First wins — continue as soon as one path arrives", value: "first_wins" }
    ], R = [
      { label: "Object — merge each path’s output by key", value: "object" },
      { label: "Array — collect each path’s output as a list", value: "array" }
    ];
    Ie(() => n.node?.id, () => {
      Jo(n.node?.kind) && (B.value = UC(n.node?.kind, o.value), O.value = qC(o.value));
    }, { immediate: !0 });
    const D = j(
      () => B.value === "wait_all" && n.combineBranchConflict ? GC(n.combineBranchConflict) : ""
    );
    function T() {
      r("update-node", WC(o.value, B.value, O.value));
    }
    function H(I) {
      I && (B.value = I, T());
    }
    function _(I) {
      I && (O.value = I, T());
    }
    return (I, C) => e.node.kind === "branch" ? (w(), N(de, { key: 0 }, [
      C[1] || (C[1] = v("p", { class: "wf-panel-hint" }, [
        ge("Set the condition, then connect "),
        v("strong", null, "True"),
        ge(" and "),
        v("strong", null, "False"),
        ge(" to the steps that should run. Exactly one path runs.")
      ], -1)),
      C[2] || (C[2] = v("div", { class: "wf-panel-label" }, "Condition", -1)),
      z(df, {
        "model-value": i.value,
        schema: e.upstreamSchema,
        "onUpdate:modelValue": a
      }, null, 8, ["model-value", "schema"]),
      z(Bv, {
        "workflow-id": e.workflowId,
        "reset-key": e.node.id,
        "current-config": { predicate: i.value },
        "upstream-schema": e.upstreamSchema,
        onAccept: l,
        onUndo: l
      }, null, 8, ["workflow-id", "reset-key", "current-config", "upstream-schema"]),
      C[3] || (C[3] = v("div", {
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
    ], 64)) : e.node.kind === "cycle" ? (w(), N(de, { key: 1 }, [
      C[4] || (C[4] = v("p", { class: "wf-panel-hint" }, [
        ge("Use it when one step needs to run more than once — retrying a bounded operation or working through repeated passes — until the condition below stops holding. Wire the repeated steps from the "),
        v("strong", null, "each pass"),
        ge(" port; the "),
        v("strong", null, "when done"),
        ge(" port continues after the loop.")
      ], -1)),
      C[5] || (C[5] = v("div", { class: "wf-panel-label" }, "Repeat while", -1)),
      z(df, {
        "model-value": c.value,
        schema: e.upstreamSchema,
        root: "input",
        label: "Repeat while",
        "onUpdate:modelValue": h
      }, null, 8, ["model-value", "schema"]),
      v("p", w4, W(f(UP)), 1),
      C[6] || (C[6] = v("div", { class: "wf-panel-label" }, "Max iterations", -1)),
      z(f(Fo), {
        "model-value": u.value,
        min: 0,
        "use-grouping": !1,
        class: "wf-input",
        placeholder: "8",
        "aria-label": "Max iterations",
        "onUpdate:modelValue": p
      }, null, 8, ["model-value"]),
      v("p", b4, W(f(qP)), 1)
    ], 64)) : f(Vo)(e.node.kind) ? (w(), N(de, { key: 2 }, [
      v("p", k4, W(f(WP)), 1),
      C[7] || (C[7] = v("div", { class: "wf-panel-label" }, "Items to iterate", -1)),
      $.value.length ? (w(), ue(f(Lt), {
        key: 0,
        "model-value": y.value || null,
        options: $.value,
        "option-label": "label",
        "option-value": "path",
        class: "wf-input",
        placeholder: "Choose an array field…",
        "aria-label": "Items to iterate",
        "onUpdate:modelValue": g
      }, null, 8, ["model-value", "options"])) : (w(), ue(f(at), {
        key: 1,
        modelValue: y.value,
        "onUpdate:modelValue": C[0] || (C[0] = (L) => y.value = L),
        class: "wf-input wf-mono",
        placeholder: "items",
        "aria-label": "Source array key",
        onChange: E
      }, null, 8, ["modelValue"])),
      C[8] || (C[8] = v("p", { class: "wf-panel-hint" }, "The upstream field holding the array to fan out over — one run of the body per item.", -1)),
      C[9] || (C[9] = v("div", { class: "wf-panel-label" }, "Batch size", -1)),
      z(f(Fo), {
        "model-value": b.value,
        min: 1,
        "use-grouping": !1,
        class: "wf-input",
        "aria-label": "Batch size",
        "onUpdate:modelValue": k
      }, null, 8, ["model-value"]),
      v("p", _4, W(f(jP)), 1),
      C[10] || (C[10] = v("div", { class: "wf-panel-label" }, "If an item fails", -1)),
      z(f(Lt), {
        "model-value": m.value,
        options: S,
        "option-label": "label",
        "option-value": "value",
        class: "wf-input",
        "aria-label": "If an item fails",
        "onUpdate:modelValue": x
      }, null, 8, ["model-value"]),
      v("p", $4, W(m.value ? f(GP) : f(YP)), 1)
    ], 64)) : f(Jo)(e.node.kind) ? (w(), N(de, { key: 3 }, [
      C[11] || (C[11] = v("p", { class: "wf-panel-hint" }, "Use it to bring several paths back into one. Choose below whether it waits for every path to finish or continues on the first to arrive.", -1)),
      C[12] || (C[12] = v("div", { class: "wf-panel-label" }, "When to continue", -1)),
      z(f(Lt), {
        "model-value": B.value,
        options: A,
        "option-label": "label",
        "option-value": "value",
        class: "wf-input",
        "aria-label": "When to continue",
        "onUpdate:modelValue": H
      }, null, 8, ["model-value"]),
      v("p", E4, W(B.value === "wait_all" ? "Waits for every incoming path to finish, then continues once. Use it when parallel work must all complete before the next step." : "Continues the moment the first path arrives, without waiting for the rest. Use it to bring Condition paths back together, where only one ever runs."), 1),
      D.value ? (w(), N("p", x4, [
        z(f(re), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        ge(" " + W(D.value), 1)
      ])) : K("", !0),
      C[13] || (C[13] = v("div", { class: "wf-panel-label" }, "Combine as", -1)),
      z(f(Lt), {
        "model-value": O.value,
        options: R,
        "option-label": "label",
        "option-value": "value",
        class: "wf-input",
        "aria-label": "Combine as",
        "onUpdate:modelValue": _
      }, null, 8, ["model-value"]),
      C[14] || (C[14] = v("p", { class: "wf-panel-hint" }, "How the arriving outputs are shaped before they continue.", -1))
    ], 64)) : K("", !0);
  }
}), S4 = { class: "fm-top" }, N4 = {
  key: 0,
  class: "fm-note"
}, I4 = {
  key: 1,
  class: "fm-err"
}, T4 = {
  key: 2,
  class: "fm-armbar"
}, M4 = {
  key: 3,
  class: "fm-contract-missing"
}, O4 = {
  key: 4,
  class: "fm-empty fm-no-mapping"
}, A4 = {
  key: 5,
  class: "fm-cols"
}, R4 = {
  class: "fm-col fm-col--src",
  "aria-label": "Source fields"
}, D4 = { class: "fm-col-hd" }, P4 = { class: "fm-pills" }, L4 = ["aria-expanded", "aria-label", "onClick"], B4 = {
  key: 1,
  class: "fm-twist-sp",
  "aria-hidden": "true"
}, V4 = ["title", "onClick", "onDragstart"], z4 = { class: "fm-pill-name" }, F4 = { class: "fm-pill-type" }, H4 = {
  key: 0,
  class: "fm-empty"
}, U4 = {
  class: "fm-col fm-col--tgt",
  "aria-label": "Target fields"
}, q4 = { class: "fm-col-hd" }, W4 = { class: "fm-raw" }, j4 = ["value", "placeholder"], G4 = {
  key: 1,
  class: "fm-rows"
}, Y4 = {
  key: 0,
  class: "fm-empty"
}, X4 = ["data-test", "onDragover", "onDragleave", "onDrop"], K4 = ["aria-label", "onClick"], Z4 = { class: "fm-row-name" }, J4 = {
  key: 0,
  class: "fm-req"
}, Q4 = { class: "fm-row-type" }, e8 = {
  key: 1,
  class: "fm-compat fm-compat--warn",
  title: "This field's type may not match the target"
}, t8 = {
  key: 0,
  class: "fm-simple-row"
}, n8 = ["value", "aria-label", "onChange"], o8 = { value: "" }, r8 = ["value"], i8 = ["aria-label", "onClick"], s8 = {
  key: 1,
  class: "fm-row-body"
}, a8 = ["value", "aria-label", "onChange"], l8 = {
  key: 0,
  value: "skip"
}, u8 = ["onClick"], c8 = ["value", "placeholder", "aria-label", "onInput"], d8 = ["value", "placeholder", "aria-label", "onInput"], f8 = ["aria-label", "onClick"], p8 = {
  key: 2,
  class: "fm-empty"
}, h8 = /* @__PURE__ */ Ce({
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
    const n = e, r = t, o = X([]), i = X(!1), s = X(""), a = X(null), l = X({}), c = X(null), u = X(!1), d = X(!1), p = j(() => n.sourceRoot || "output"), h = j(() => Mh(n.sourceSchema, p.value)), y = j(() => IN(n.sourceSchema, p.value)), b = j(() => h.value.length ? h.value : y.value ? [y.value] : []), m = j(() => dr(n.targetSchema)), $ = j(() => m.value.length > 0), S = j(() => !!a.value), E = j(() => {
      const M = /* @__PURE__ */ new Map(), P = (F) => F.forEach((Q) => {
        M.set(Q.expr, Q), Q.children.length && P(Q.children);
      });
      return P(b.value), M;
    }), g = j(() => {
      const M = [], P = (F) => {
        for (const Q of F)
          M.push(Q), Q.expandable && l.value[Q.path] && P(Q.children);
      };
      return P(b.value), M;
    }), x = j(() => {
      const M = [], P = (F) => F.forEach((Q) => {
        M.push(Q), P(Q.children);
      });
      return P(b.value), M;
    }), k = j(() => i.value ? s.value.trim() ? [] : m.value.filter((M) => M.required).map((M) => M.title || M.key) : tu(m.value, o.value)), B = j(() => i.value ? "" : ON(m.value, o.value)), O = j(() => po(n.targetSchema)), A = j(() => O.value ? !$.value && !i.value ? "No mapping needed" : $.value ? B.value || (d.value ? "Required fields pass through unchanged" : "All required fields mapped") : "Custom mapping" : "Input fields unavailable"), R = j(() => !!B.value || !O.value), D = j(() => d.value ? "" : i.value ? s.value.trim() : rl(o.value));
    function T() {
      if (a.value = null, d.value = !1, !$.value) {
        s.value = ou(n.modelValue), i.value = s.value !== "", o.value = [];
        return;
      }
      const M = il(n.targetSchema, n.modelValue), P = (n.modelValue || "").trim() ? [] : Ah(n.sourceSchema, n.targetSchema, p.value), F = new Map(P.map((Q) => [Q.key, Q]));
      o.value = M.rows.map((Q) => F.get(Q.key) || Q), d.value = P.length > 0, s.value = M.raw, i.value = M.raw !== "";
    }
    Ie(() => n.resetKey, T, { immediate: !0 }), Ie(D, (M) => r("update:modelValue", M)), Ie(k, (M) => r("update:missing", M), { immediate: !0 });
    function H(M) {
      return o.value.find((P) => P.key === M) || { key: M, mode: "skip", value: "" };
    }
    function _(M) {
      return (M.mode === "expr" || M.mode === "static") && (M.value ?? "") !== "";
    }
    function I(M) {
      const P = H(M.key);
      if (P.mode !== "expr" || !P.value) return "neutral";
      const F = E.value.get(P.value.trim());
      return F ? AN(F.type, M.type) : "neutral";
    }
    function C(M) {
      a.value = a.value === M ? null : M;
    }
    function L(M) {
      l.value = { ...l.value, [M]: !l.value[M] };
    }
    function V(M, P) {
      d.value = !1, o.value = o.value.map((F) => F.key === M ? { ...F, mode: "expr", value: P } : F);
    }
    function q(M) {
      a.value && (V(M, a.value), a.value = null);
    }
    function J(M, P) {
      P ? V(M, P) : Z(M), a.value = null;
    }
    function ie(M, P) {
      d.value = !1, o.value = o.value.map((F) => F.key === M ? { ...F, mode: P } : F);
    }
    function fe(M, P) {
      d.value = !1, o.value = o.value.map((F) => F.key === M ? { ...F, value: P } : F);
    }
    function Z(M) {
      d.value = !1;
      const P = m.value.find((F) => F.key === M);
      o.value = o.value.map((F) => F.key === M ? { key: M, mode: P?.required ? "static" : "skip", value: "", type: F.type } : F), a.value = null;
    }
    function ee(M, P) {
      M.dataTransfer && (M.dataTransfer.setData("text/plain", P), M.dataTransfer.effectAllowed = "copy"), a.value = P;
    }
    function te(M, P) {
      M.preventDefault(), c.value = P;
    }
    function Y(M) {
      c.value === M && (c.value = null);
    }
    function G(M, P) {
      M.preventDefault();
      const F = M.dataTransfer?.getData("text/plain") || a.value;
      F && (V(P, F), a.value = null), c.value = null;
    }
    function U() {
      d.value = !1, s.value = rl(o.value), i.value = !0, a.value = null;
    }
    function le() {
      const M = il(n.targetSchema, s.value);
      o.value = M.rows, M.raw === "" && (i.value = !1);
    }
    function _e(M) {
      s.value = M.target.value;
    }
    function Oe(M) {
      M.key === "Escape" && a.value && (a.value = null, M.stopPropagation());
    }
    function we(M) {
      if (M.mode === "static" && M.value) return `Fixed value: ${M.value}`;
      if (M.mode === "expr" && M.value) {
        const P = `${p.value}.`;
        return M.value.startsWith(P) ? `From ${M.value.slice(P.length)}` : "Custom mapping";
      }
      return "Choose a field";
    }
    const ae = j(() => `{ field: ${p.value}.value }`);
    return (M, P) => (w(), N("div", {
      class: Ee(["fm", { "fm--armed": S.value }]),
      onKeydown: Oe
    }, [
      v("div", S4, [
        v("span", {
          class: Ee(["fm-status", R.value ? "fm-status--warn" : "fm-status--ok"])
        }, [
          z(f(re), {
            icon: R.value ? "tabler:alert-triangle" : "tabler:circle-check",
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          v("span", null, W(A.value), 1)
        ], 2),
        e.showAssist && O.value ? (w(), N("button", {
          key: 0,
          type: "button",
          class: "fm-ai",
          onClick: P[0] || (P[0] = (F) => e.assistPending ? r("cancel-assist") : r("assist"))
        }, [
          z(f(re), {
            icon: e.assistPending ? "tabler:x" : "tabler:wand",
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          v("span", null, W(e.assistPending ? "Cancel" : "Draft with AI"), 1)
        ])) : K("", !0)
      ]),
      e.assistPending ? (w(), N("p", N4, "Drafting a field mapping…")) : e.assistError ? (w(), N("p", I4, [
        z(f(re), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        ge(" " + W(e.assistError), 1)
      ])) : K("", !0),
      S.value ? (w(), N("div", T4, [
        z(f(re), {
          icon: "tabler:pointer",
          "aria-hidden": "true"
        }),
        v("span", null, [
          P[2] || (P[2] = ge("Mapping ", -1)),
          v("code", null, W(a.value), 1),
          P[3] || (P[3] = ge(" — pick a target field, or press Esc.", -1))
        ])
      ])) : K("", !0),
      e.simple && !O.value ? (w(), N("div", M4, [
        z(f(re), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        P[4] || (P[4] = v("span", null, "This step’s input fields didn’t load. Refresh the step before mapping it.", -1))
      ])) : !$.value && !i.value ? (w(), N("p", O4, " This step takes no input fields, so the connection passes through without a mapping. ")) : (w(), N("div", A4, [
        v("section", R4, [
          v("div", D4, W(e.sourceTitle || "From"), 1),
          v("div", P4, [
            (w(!0), N(de, null, Te(g.value, (F) => (w(), N("div", {
              key: F.expr,
              class: "fm-pill-row",
              style: Ge({ "--fm-depth": `${F.depth * 14}px` })
            }, [
              F.expandable ? (w(), N("button", {
                key: 0,
                type: "button",
                class: "fm-twist",
                "aria-expanded": !!l.value[F.path],
                "aria-label": `Expand ${F.name}`,
                onClick: (Q) => L(F.path)
              }, [
                z(f(re), {
                  icon: l.value[F.path] ? "tabler:chevron-down" : "tabler:chevron-right",
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ], 8, L4)) : (w(), N("span", B4)),
              v("button", {
                type: "button",
                class: Ee(["fm-pill", { "is-sel": a.value === F.expr }]),
                draggable: "true",
                title: F.description || F.expr,
                onClick: (Q) => C(F.expr),
                onDragstart: (Q) => ee(Q, F.expr)
              }, [
                v("span", z4, W(F.name), 1),
                v("span", F4, W(F.type), 1)
              ], 42, V4)
            ], 4))), 128)),
            g.value.length ? K("", !0) : (w(), N("p", H4, " No fields are available from the previous step yet. "))
          ])
        ]),
        v("section", U4, [
          v("div", q4, W(e.targetTitle || "To"), 1),
          i.value && (!e.simple || u.value) ? (w(), N(de, { key: 0 }, [
            v("label", W4, [
              P[5] || (P[5] = v("span", { class: "fm-raw-lbl" }, "Expression", -1)),
              v("textarea", {
                class: "fm-raw-input",
                value: s.value,
                rows: "4",
                spellcheck: "false",
                placeholder: ae.value,
                "aria-label": "Mapping expression",
                onInput: _e
              }, null, 40, j4)
            ]),
            P[6] || (P[6] = v("p", { class: "fm-hint" }, "Build the complete input with one expression.", -1))
          ], 64)) : i.value ? (w(), N("p", p8, "A custom mapping is configured. Open Advanced mapping to inspect it.")) : (w(), N("div", G4, [
            m.value.length ? K("", !0) : (w(), N("p", Y4, "This target takes no input — nothing to map.")),
            (w(!0), N(de, null, Te(m.value, (F) => (w(), N("div", {
              key: F.key,
              class: Ee(["fm-row", {
                "fm-row--needed": F.required && k.value.includes(F.title || F.key),
                "is-drop": c.value === F.key,
                "is-mapped": _(H(F.key))
              }]),
              "data-test": `fm-row-${F.key}`,
              onDragover: (Q) => te(Q, F.key),
              onDragleave: (Q) => Y(F.key),
              onDrop: (Q) => G(Q, F.key)
            }, [
              v("button", {
                type: "button",
                class: "fm-row-hd",
                "aria-label": S.value ? `Map ${a.value} into ${F.title}` : F.title,
                onClick: (Q) => q(F.key)
              }, [
                v("span", Z4, W(F.title), 1),
                F.required ? (w(), N("span", J4, "required")) : K("", !0),
                v("span", Q4, W(F.type || "any"), 1),
                I(F) === "mismatch" ? (w(), N("span", e8, "type?")) : K("", !0),
                S.value ? (w(), ue(f(re), {
                  key: 2,
                  class: "fm-row-drop",
                  icon: "tabler:arrow-bar-to-down",
                  "aria-hidden": "true"
                })) : K("", !0)
              ], 8, K4),
              e.simple && !u.value ? (w(), N("div", t8, [
                v("select", {
                  class: "fm-simple-value",
                  value: H(F.key).mode === "expr" ? H(F.key).value : "",
                  "aria-label": `Choose a source field for ${F.title}`,
                  onChange: (Q) => J(F.key, Q.target.value)
                }, [
                  v("option", o8, W(we(H(F.key))), 1),
                  (w(!0), N(de, null, Te(x.value, (Q) => (w(), N("option", {
                    key: Q.expr,
                    value: Q.expr
                  }, W(Q.name), 9, r8))), 128))
                ], 40, n8),
                _(H(F.key)) ? (w(), N("button", {
                  key: 0,
                  type: "button",
                  class: "fm-clear",
                  "aria-label": `Clear ${F.title}`,
                  title: "Clear",
                  onClick: (Q) => Z(F.key)
                }, [
                  z(f(re), {
                    icon: "tabler:x",
                    "aria-hidden": "true"
                  })
                ], 8, i8)) : K("", !0)
              ])) : (w(), N("div", s8, [
                v("select", {
                  class: "fm-mode",
                  value: H(F.key).mode,
                  "aria-label": `How to fill ${F.title}`,
                  onChange: (Q) => ie(F.key, Q.target.value)
                }, [
                  P[7] || (P[7] = v("option", { value: "expr" }, "Field / expression", -1)),
                  P[8] || (P[8] = v("option", { value: "static" }, "Fixed value", -1)),
                  F.required ? K("", !0) : (w(), N("option", l8, "Leave empty"))
                ], 40, a8),
                H(F.key).mode === "skip" ? (w(), N("button", {
                  key: 0,
                  type: "button",
                  class: "fm-cell fm-cell--empty",
                  onClick: (Q) => q(F.key)
                }, W(S.value ? "Drop it here" : "Left empty"), 9, u8)) : H(F.key).mode === "static" ? (w(), N("input", {
                  key: 1,
                  class: "fm-cell fm-input",
                  value: H(F.key).value,
                  placeholder: F.description || "value",
                  "aria-label": `${F.title} fixed value`,
                  onInput: (Q) => fe(F.key, Q.target.value)
                }, null, 40, c8)) : (w(), N("input", {
                  key: 2,
                  class: "fm-cell fm-input fm-mono",
                  value: H(F.key).value,
                  placeholder: a.value || `${p.value}.field`,
                  "aria-label": `${F.title} expression`,
                  onInput: (Q) => fe(F.key, Q.target.value)
                }, null, 40, d8)),
                _(H(F.key)) ? (w(), N("button", {
                  key: 3,
                  type: "button",
                  class: "fm-clear",
                  "aria-label": `Clear ${F.title}`,
                  title: "Clear",
                  onClick: (Q) => Z(F.key)
                }, [
                  z(f(re), {
                    icon: "tabler:x",
                    "aria-hidden": "true"
                  })
                ], 8, f8)) : K("", !0)
              ]))
            ], 42, X4))), 128))
          ]))
        ])
      ])),
      e.simple && ($.value || i.value) ? (w(), N("button", {
        key: 6,
        type: "button",
        class: "fm-linkbtn",
        onClick: P[1] || (P[1] = (F) => u.value = !u.value)
      }, W(u.value ? "Hide advanced mapping" : "Advanced mapping"), 1)) : $.value && !i.value ? (w(), N("button", {
        key: 7,
        type: "button",
        class: "fm-linkbtn",
        onClick: U
      }, " Write the whole expression myself ")) : $.value && i.value ? (w(), N("button", {
        key: 8,
        type: "button",
        class: "fm-linkbtn",
        onClick: le
      }, " Back to fields ")) : K("", !0),
      e.simple && u.value && $.value && !i.value ? (w(), N("button", {
        key: 9,
        type: "button",
        class: "fm-linkbtn",
        onClick: U
      }, " Edit the complete expression ")) : K("", !0),
      e.simple && u.value && $.value && i.value ? (w(), N("button", {
        key: 10,
        type: "button",
        class: "fm-linkbtn",
        onClick: le
      }, " Back to field mapping ")) : K("", !0)
    ], 34));
  }
}), Vi = "The assistant couldn’t generate a mapping.", zv = 11e4;
function Fv(e) {
  if (Lf(e) === 404) return "The mapping assistant isn’t available yet.";
  const t = e?.response?.data;
  return t ? Xn(t, e instanceof Error && e.message ? e.message : Vi) : e instanceof Error && e.message ? e.message : Vi;
}
async function v8(e, t, n, r, o = {}, i) {
  try {
    const s = {
      edge: {
        source_id: t.source_id,
        target_id: t.target_id,
        transform: t.transform || ""
      },
      upstream_schema: n ?? null,
      downstream_schema: r ?? null
    };
    o.upstreamSample !== void 0 && (s.upstream_sample = o.upstreamSample), o.downstreamSample !== void 0 && (s.downstream_sample = o.downstreamSample);
    const { data: a } = await fo.post(`/api/v1/workflows/${encodeURIComponent(e)}/assist/edge`, s, { timeout: zv, signal: i });
    return a && a.success === !1 ? { error: Xn(a, Vi) } : a && typeof a.transform == "string" ? { transform: a.transform } : { error: "The assistant returned no mapping." };
  } catch (s) {
    return { error: Fv(s) };
  }
}
async function g8(e, t, n, r, o, i, s, a = {}, l) {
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
      downstream_schema: r ?? null,
      source_failure_available: i,
      available_steps: s
    };
    a.upstreamSample !== void 0 && (c.upstream_sample = a.upstreamSample), a.downstreamSample !== void 0 && (c.downstream_sample = a.downstreamSample);
    const { data: u } = await fo.post(`/api/v1/workflows/${encodeURIComponent(e)}/assist/edge`, c, { timeout: zv, signal: l });
    return u && u.success === !1 ? { error: Xn(u, Vi) } : u?.kind === "mapping" && typeof u.transform == "string" ? { kind: "mapping", transform: u.transform, summary: typeof u.summary == "string" ? u.summary : "" } : u?.kind === "condition" && typeof u.predicate == "string" ? { kind: "condition", predicate: u.predicate, summary: typeof u.summary == "string" ? u.summary : "" } : u?.kind === "failure_route" && typeof u.available == "boolean" && u.source_port === "failed" ? { kind: "failure_route", available: u.available, source_port: "failed", summary: typeof u.summary == "string" ? u.summary : "" } : u?.kind === "insert_node" && typeof u.block_id == "string" && typeof u.block_title == "string" ? { kind: "insert_node", block_id: u.block_id, block_title: u.block_title, summary: typeof u.summary == "string" ? u.summary : "" } : { error: "The assistant returned no usable connection preview." };
  } catch (c) {
    return { error: Fv(c) };
  }
}
function m8(e) {
  return "transform" in e && typeof e.transform == "string";
}
function y8(e) {
  return "kind" in e;
}
const w8 = { class: "wf-edge-route" }, b8 = ["title"], k8 = ["title"], _8 = { class: "wf-panel-foot" }, $8 = /* @__PURE__ */ Ce({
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
    const n = e, r = t, o = X(""), i = X(null), s = X(0);
    let a = null;
    function l() {
      a?.abort(), a = null, i.value = null;
    }
    Ie(() => n.edge?.id, () => {
      l(), o.value = n.edge?.transform || "", i.value = null;
    }, { immediate: !0 });
    const c = j(() => `${n.edge?.id || ""}:${s.value}`);
    function u(y) {
      o.value = y, r("update-edge", { transform: y });
    }
    async function d(y) {
      try {
        const b = await Rf(n.workflowId, 5);
        for (const m of b) {
          const $ = await Pf(n.workflowId, m.run_id, y), S = Xy($);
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
      a = y, i.value = { kind: "loading" };
      const m = await d(n.edge.source_id);
      if (y.signal.aborted || a !== y || n.edge.id !== b) return;
      const $ = await v8(
        n.workflowId,
        { id: n.edge.id, source_id: n.edge.source_id, target_id: n.edge.target_id, transform: o.value },
        n.edgeUpstreamSchema,
        n.edgeDownstreamSchema,
        m != null ? { upstreamSample: m } : {},
        y.signal
      );
      y.signal.aborted || a !== y || n.edge.id !== b || (a = null, m8($) ? (o.value = $.transform, r("update-edge", { transform: $.transform }), i.value = null, s.value++) : i.value = { kind: "error", message: $.error });
    }
    function h() {
      l();
    }
    return lt(l), (y, b) => (w(), N(de, null, [
      b[2] || (b[2] = v("div", { class: "wf-panel-hdr wf-panel-hdr--edge" }, [
        v("span", { class: "wf-panel-hdr-kind" }, "Connection")
      ], -1)),
      v("h3", w8, [
        v("span", {
          class: "wf-edge-route-name",
          title: e.sourceTitle || "Previous step"
        }, W(e.sourceTitle || "Previous step"), 9, b8),
        z(f(re), {
          icon: "tabler:arrow-right",
          "aria-hidden": "true"
        }),
        v("span", {
          class: "wf-edge-route-name",
          title: e.targetTitle || "Next step"
        }, W(e.targetTitle || "Next step"), 9, k8)
      ]),
      b[3] || (b[3] = v("p", { class: "wf-panel-how" }, "Choose what the next step receives. Matching fields are connected automatically.", -1)),
      b[4] || (b[4] = v("div", { class: "wf-panel-label" }, "Data", -1)),
      z(h8, {
        "source-schema": e.edgeUpstreamSchema,
        "target-schema": e.edgeDownstreamSchema,
        "source-root": "output",
        "source-title": e.sourceTitle ? `From ${e.sourceTitle}` : "From previous step",
        "target-title": e.targetTitle ? `Into ${e.targetTitle}` : "Into next step",
        "model-value": o.value,
        "reset-key": c.value,
        "show-assist": "",
        simple: "",
        "assist-pending": i.value?.kind === "loading",
        "assist-error": i.value?.kind === "error" ? i.value.message : "",
        "onUpdate:modelValue": u,
        onAssist: p,
        onCancelAssist: h
      }, null, 8, ["source-schema", "target-schema", "source-title", "target-title", "model-value", "reset-key", "assist-pending", "assist-error"]),
      b[5] || (b[5] = v("p", { class: "wf-panel-hint" }, "Select a field on the left, then the field it should fill on the right. Matching names need no setup.", -1)),
      v("div", _8, [
        z(f(be), {
          severity: "danger",
          onClick: b[0] || (b[0] = (m) => r("remove-edge"))
        }, {
          default: se(() => [
            z(f(re), {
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
}), E8 = { class: "wf-panel-hdr wf-panel-hdr--note" }, x8 = { class: "wf-panel-hdr-kind" }, C8 = { class: "wf-sr-only" }, S8 = { class: "wf-panel-foot" }, N8 = /* @__PURE__ */ Ce({
  __name: "NotePanel",
  props: {
    note: {}
  },
  emits: ["update-note", "remove-note"],
  setup(e, { emit: t }) {
    const n = e, r = t, o = j(() => n.note?.kind === "frame"), i = [...Jl], s = j({
      get: () => n.note?.color || "amber",
      set: (l) => r("update-note", { color: l })
    }), a = X("");
    return Ie(() => n.note?.id, () => {
      a.value = n.note?.text || "";
    }, { immediate: !0 }), (l, c) => (w(), N(de, null, [
      v("div", E8, [
        v("span", x8, W(o.value ? "Frame" : "Note"), 1)
      ]),
      z(f(ci), {
        modelValue: s.value,
        "onUpdate:modelValue": c[0] || (c[0] = (u) => s.value = u),
        class: "wf-note-colors",
        options: i,
        "option-label": "key",
        "option-value": "key",
        "aria-label": o.value ? "Frame color" : "Note color"
      }, {
        option: se(({ option: u }) => [
          v("span", {
            class: Ee(["wf-note-color-dot", f(Ql)(u.key).replace("wf-note--", "wf-swatch--")]),
            "aria-hidden": "true"
          }, null, 2),
          v("span", C8, W(u.key), 1)
        ]),
        _: 1
      }, 8, ["modelValue", "aria-label"]),
      o.value ? (w(), N(de, { key: 0 }, [
        c[7] || (c[7] = v("div", { class: "wf-panel-label" }, "Title", -1)),
        z(f(at), {
          modelValue: a.value,
          "onUpdate:modelValue": c[1] || (c[1] = (u) => a.value = u),
          class: "wf-input",
          placeholder: "Frame title",
          "aria-label": "Frame title",
          onChange: c[2] || (c[2] = (u) => r("update-note", { text: a.value })),
          onKeydown: c[3] || (c[3] = Je((u) => r("update-note", { text: a.value }), ["enter"]))
        }, null, 8, ["modelValue"]),
        c[8] || (c[8] = v("p", { class: "wf-panel-hint" }, "A colored background region — drag steps onto it to group them, and resize it from its corners.", -1))
      ], 64)) : (w(), N(de, { key: 1 }, [
        z(f(Tl), {
          modelValue: a.value,
          "onUpdate:modelValue": c[4] || (c[4] = (u) => a.value = u),
          class: "wf-textarea",
          rows: "6",
          placeholder: "Write a note… markdown supported",
          "aria-label": "Note text",
          onChange: c[5] || (c[5] = (u) => r("update-note", { text: a.value }))
        }, null, 8, ["modelValue"]),
        c[9] || (c[9] = v("p", { class: "wf-panel-hint" }, "Markdown supported — headings, lists, links, and code.", -1))
      ], 64)),
      v("div", S8, [
        z(f(be), {
          severity: "danger",
          onClick: c[6] || (c[6] = (u) => r("remove-note"))
        }, {
          default: se(() => [
            z(f(re), {
              icon: "tabler:trash",
              "aria-hidden": "true"
            }),
            v("span", null, "Delete " + W(o.value ? "frame" : "note"), 1)
          ]),
          _: 1
        })
      ])
    ], 64));
  }
});
function I8(e) {
  const t = My(e), n = t?.properties;
  if (!n || typeof n != "object") return;
  const r = new Set(Array.isArray(t.required) ? t.required.map(String) : []), o = {};
  for (const [i, s] of Object.entries(n)) {
    const a = s && typeof s == "object" ? { ...s } : {};
    r.has(i) && (a.required = !0), o[i] = a;
  }
  return Object.keys(o).length ? o : void 0;
}
function T8(e) {
  const t = I8(e);
  return t ? { config_schema: t } : null;
}
const M8 = { class: "wf-panel" }, O8 = { class: "wf-panel-hdr-kind" }, A8 = { class: "wf-panel-how" }, R8 = {
  class: "wf-ins-tabs",
  role: "tablist",
  "aria-label": "Step inspector tabs"
}, D8 = ["aria-selected"], P8 = ["aria-selected"], L8 = ["aria-selected"], B8 = {
  key: 0,
  class: "wf-ins-tab-dot",
  title: "Test output pinned",
  "aria-hidden": "true"
}, V8 = ["aria-selected"], z8 = {
  class: "wf-ins-pane",
  role: "tabpanel",
  "aria-label": "Settings"
}, F8 = { class: "wf-boundary-tag" }, H8 = { class: "wf-panel-hint" }, U8 = {
  key: 0,
  class: "wf-panel-hint"
}, q8 = {
  key: 1,
  class: "wf-mod-panel"
}, W8 = { class: "wf-mod-panel-bar" }, j8 = { class: "wf-mod-panel-title" }, G8 = {
  key: 0,
  class: "wf-mod-panel-pill"
}, Y8 = { class: "wf-mod-panel-inner" }, X8 = { class: "wf-panel-label" }, K8 = {
  key: 0,
  class: "wf-panel-hint"
}, Z8 = {
  key: 0,
  class: "wf-panel-label"
}, J8 = {
  key: 1,
  class: "wf-panel-hint"
}, Q8 = { class: "wf-panel-hint" }, eL = {
  key: 4,
  class: "wf-ins-card"
}, tL = ["onClick"], nL = {
  class: "wf-ins-pane",
  role: "tabpanel",
  "aria-label": "Input"
}, oL = { class: "wf-ins-card" }, rL = { class: "wf-ins-card-title" }, iL = {
  key: 0,
  class: "wf-ins-card-meta"
}, sL = {
  key: 1,
  class: "wf-panel-hint"
}, aL = { class: "wf-ins-card" }, lL = {
  key: 1,
  class: "wf-panel-hint"
}, uL = {
  class: "wf-ins-pane",
  role: "tabpanel",
  "aria-label": "Output"
}, cL = { class: "wf-pin-bar" }, dL = { class: "wf-pin-bar-txt" }, fL = {
  key: 0,
  class: "wf-ins-card"
}, pL = {
  key: 0,
  class: "wf-pin-err"
}, hL = { class: "wf-pin-actions" }, vL = { class: "wf-ins-card" }, gL = { class: "wf-ins-card-title" }, mL = {
  key: 1,
  class: "wf-panel-hint"
}, yL = {
  key: 1,
  class: "wf-ins-card"
}, wL = { class: "wf-ins-card" }, bL = {
  class: "wf-ins-pane",
  role: "tabpanel",
  "aria-label": "Retries"
}, kL = {
  key: 1,
  class: "wf-ins-card"
}, _L = { class: "wf-ins-card" }, $L = { class: "wf-ins-kv" }, EL = {
  key: 0,
  class: "is-ok"
}, xL = {
  key: 1,
  class: "is-warn"
}, CL = {
  key: 0,
  class: "wf-panel-foot"
}, SL = { class: "wf-panel-hint wf-panel-pinned-note" }, NL = {
  key: 1,
  class: "wf-panel-foot"
}, IL = "wc-schema-form", ff = /* @__PURE__ */ Ce({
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
    const n = e, r = t, o = X("settings"), i = X(!1), s = X(`{
  "ok": true
}`), a = X("");
    Ie(() => n.node?.id, () => {
      o.value = "settings", i.value = !1, a.value = "";
    });
    const l = j(() => n.node ? zo(n.node.kind, n.node.ref) : null), c = X({});
    Ie(() => [n.node?.id, n.node?.config], () => {
      c.value = { ...n.node?.config };
    }, { immediate: !0, flush: "sync" });
    function u(ae) {
      c.value = ae, r("update-node", { config: ae });
    }
    const d = j(() => n.node?.kind === "block" && !!n.node.ref), p = j(() => n.node?.ref ? ys[n.node.ref]?.execution : void 0), h = j(() => d.value && ["function", "tool"].includes(p.value?.kind || "")), y = j(() => d.value && Oy(n.node?.ref)), b = j(() => {
      const ae = n.node?.ref || "";
      if (!ae) return "";
      const M = ae.split(":")[0] || "", P = M.split("."), F = P[P.length - 1] || M;
      return F ? `${F.charAt(0).toUpperCase()}${F.slice(1)} module` : "";
    }), m = j(() => !n.node || !d.value ? null : T8(Au(n.node.ref))), $ = j(() => n.node?.ref === "kickside.inbox:block.review" && m.value?.config_schema.assignee?.readOnly === !0), S = j(() => $.value && typeof c.value.assignee == "string" && c.value.assignee !== ""), E = j(() => {
      const ae = m.value;
      if (!ae || !$.value) return ae;
      const M = { ...ae.config_schema };
      return delete M.assignee, { config_schema: M };
    });
    function g() {
      if (!S.value) return;
      const ae = { ...c.value };
      delete ae.assignee, u(ae);
    }
    const x = j(() => n.node && d.value ? Ay(n.node.ref) : void 0), k = j(() => Ry(E.value, "workflow-extension-node")), B = j(() => Dy(E.value, "workflow-extension-node")), O = j(() => {
      const ae = B.value && typeof B.value == "object" ? B.value.properties : null;
      return ae && typeof ae == "object" && !Array.isArray(ae) ? Object.keys(ae) : [];
    }), A = j(() => Object.fromEntries(
      O.value.filter((ae) => c.value[ae] !== void 0).map((ae) => [ae, c.value[ae]])
    )), R = j(() => !!n.node && El(n.node.kind)), D = j(() => !!n.node && (R.value || n.node.pinned === !0 || !!n.node.boundary)), T = j(() => n.node && R.value ? Py[n.node.kind] : ""), H = j(() => {
      const ae = c.value[T.value];
      return ae && typeof ae == "object" && !Array.isArray(ae) ? ae : { type: "object", properties: {} };
    }), _ = j(() => n.node?.kind === "start" ? "Expected input" : n.node?.kind === "finish" ? "Result" : "Error details");
    function I(ae) {
      T.value && u({ ...c.value, [T.value]: ae });
    }
    function C(ae) {
      !n.node || !ae || typeof ae != "object" || Array.isArray(ae) || u({ ...c.value, ...ae });
    }
    function L(ae) {
      if (!k.value || !ae || typeof ae != "object" || Array.isArray(ae)) return;
      const M = k.value.key;
      M in ae && u({ ...c.value, [M]: ae[M] });
    }
    function V(ae) {
      if (!n.node) return;
      const M = { ...c.value };
      for (const P of O.value) delete M[P];
      Object.assign(M, ae), u(M);
    }
    const q = j(() => {
      const ae = c.value.flow_ref;
      return ae && typeof ae == "object" && !Array.isArray(ae) ? String(ae.id || n.node?.ref || "") : String(n.node?.ref || "");
    });
    function J(ae) {
      n.node && r("update-node", {
        title: ae.title,
        config: {
          flow_ref: {
            kind: "flow",
            id: ae.id,
            version: ae.published_version
          }
        }
      });
    }
    const ie = j(() => {
      const ae = n.node?.kind;
      return ae === "branch" || ae === "cycle" || Vo(ae) || Jo(ae);
    }), fe = X("");
    Ie(() => n.node?.id, () => {
      fe.value = Ze(n.node?.title, n.node?.ref);
    }, { immediate: !0 });
    function Z() {
      const ae = fe.value.trim();
      n.node && ae && ae !== n.node.title && r("update-node", { title: ae });
    }
    function ee(ae) {
      if (!ae || typeof ae != "object" || Array.isArray(ae)) return [];
      const M = ae.properties;
      return !M || typeof M != "object" || Array.isArray(M) ? [] : Object.entries(M).map(([P, F]) => {
        const Q = F && typeof F == "object" && !Array.isArray(F) ? String(F.type || "any") : "any";
        return { key: P, type: Q };
      });
    }
    const te = j(() => ee(n.nodeUpstreamSchema)), Y = j(() => {
      if (!n.node) return [];
      const ae = n.node.output_schema ?? (n.node.ref ? ys[n.node.ref]?.output_schema : void 0) ?? n.node.child_interface?.output_schema;
      return ee(ae);
    }), G = j(() => {
      if (!n.node) return [];
      const ae = n.node.error_schema ?? (n.node.ref ? ys[n.node.ref]?.error_schema : void 0) ?? Of;
      return ee(ae);
    }), U = j(() => n.latestRunInput ?? n.upstreamPinnedOutput ?? null), le = j(() => n.hasPinnedOutput ? n.pinnedOutput : n.latestRunOutput ?? null), _e = j(() => (n.nodeOutEdges || []).find((ae) => ae.portId === "failed" || ae.tone === "err") || null);
    function Oe() {
      if (!n.node) return;
      if (n.hasPinnedOutput) {
        r("toggle-pin", n.node.id, void 0);
        return;
      }
      if (n.latestRunOutput !== void 0) {
        r("toggle-pin", n.node.id, n.latestRunOutput);
        return;
      }
      const ae = {};
      for (const M of Y.value)
        ae[M.key] = M.type === "number" || M.type === "integer" ? 0 : M.type === "boolean" ? !0 : M.type === "array" ? [] : M.type === "object" ? {} : "";
      s.value = JSON.stringify(Object.keys(ae).length ? ae : { ok: !0 }, null, 2), a.value = "", i.value = !0;
    }
    function we() {
      if (n.node)
        try {
          const ae = JSON.parse(s.value);
          a.value = "", i.value = !1, r("toggle-pin", n.node.id, ae);
        } catch {
          a.value = "Enter valid JSON to pin test output.";
        }
    }
    return (ae, M) => (w(), N("aside", M8, [
      z(f(be), {
        class: "wf-panel-close",
        text: "",
        rounded: "",
        severity: "secondary",
        title: "Close",
        "aria-label": "Close inspector",
        onClick: M[0] || (M[0] = (P) => r("close"))
      }, {
        default: se(() => [
          z(f(re), {
            icon: "tabler:x",
            "aria-hidden": "true"
          })
        ]),
        _: 1
      }),
      e.node && l.value ? (w(), N(de, { key: 0 }, [
        v("div", {
          class: Ee(["wf-panel-hdr", f(Tf)(l.value.hueVar)])
        }, [
          M[15] || (M[15] = v("span", { class: "wf-panel-hdr-dot" }, null, -1)),
          v("span", O8, W(l.value.label), 1)
        ], 2),
        z(f(at), {
          modelValue: fe.value,
          "onUpdate:modelValue": M[1] || (M[1] = (P) => fe.value = P),
          class: "wf-panel-title-input",
          "aria-label": "Step title",
          onChange: Z,
          onKeydown: Je(Z, ["enter"])
        }, null, 8, ["modelValue"]),
        v("p", A8, W(l.value.blurb), 1),
        v("nav", R8, [
          v("button", {
            type: "button",
            role: "tab",
            class: Ee(["wf-ins-tab", o.value === "settings" && "is-active"]),
            "aria-selected": o.value === "settings",
            onClick: M[2] || (M[2] = (P) => o.value = "settings")
          }, "Settings", 10, D8),
          v("button", {
            type: "button",
            role: "tab",
            class: Ee(["wf-ins-tab", o.value === "input" && "is-active"]),
            "aria-selected": o.value === "input",
            onClick: M[3] || (M[3] = (P) => o.value = "input")
          }, "Input", 10, P8),
          v("button", {
            type: "button",
            role: "tab",
            class: Ee(["wf-ins-tab", o.value === "output" && "is-active"]),
            "aria-selected": o.value === "output",
            onClick: M[4] || (M[4] = (P) => o.value = "output")
          }, [
            M[16] || (M[16] = v("span", null, "Output", -1)),
            e.hasPinnedOutput ? (w(), N("span", B8)) : K("", !0)
          ], 10, L8),
          v("button", {
            type: "button",
            role: "tab",
            class: Ee(["wf-ins-tab", o.value === "retries" && "is-active"]),
            "aria-selected": o.value === "retries",
            onClick: M[5] || (M[5] = (P) => o.value = "retries")
          }, "Retries", 10, V8)
        ]),
        mn(v("div", z8, [
          R.value ? (w(), N(de, { key: 0 }, [
            v("div", F8, [
              z(f(re), {
                icon: "tabler:lock",
                "aria-hidden": "true"
              }),
              M[17] || (M[17] = v("span", null, "Workflow boundary · can’t be removed", -1))
            ]),
            z(Ml, {
              mode: "schema",
              "model-value": H.value,
              "reset-key": e.node.id,
              surface: `workflow.boundary.${e.node.kind}`,
              label: _.value,
              onChange: I
            }, null, 8, ["model-value", "reset-key", "surface", "label"]),
            v("p", H8, W(e.node.kind === "start" ? "Describe what someone provides when this Workflow starts." : e.node.kind === "finish" ? "Describe what a successful run returns." : "Describe what a failed run returns."), 1)
          ], 64)) : K("", !0),
          d.value ? (w(), N(de, { key: 1 }, [
            $.value ? (w(), N(de, { key: 0 }, [
              M[19] || (M[19] = v("p", { class: "wf-panel-hint" }, "Review goes to the person running this Flow.", -1)),
              S.value ? (w(), N("p", U8, "This step has a saved assignee from an earlier version.")) : K("", !0),
              S.value ? (w(), ue(f(be), {
                key: 1,
                severity: "secondary",
                text: "",
                onClick: g
              }, {
                default: se(() => [...M[18] || (M[18] = [
                  ge("Use Flow runner", -1)
                ])]),
                _: 1
              })) : K("", !0)
            ], 64)) : K("", !0),
            x.value ? (w(), N("div", q8, [
              v("div", W8, [
                v("span", j8, W(l.value.label) + " Configuration", 1),
                b.value ? (w(), N("span", G8, W(b.value), 1)) : K("", !0)
              ]),
              v("div", Y8, [
                z(Xr, {
                  tag: x.value,
                  schema: f(Au)(e.node.ref),
                  config: c.value,
                  onChange: C
                }, null, 8, ["tag", "schema", "config"])
              ])
            ])) : k.value ? (w(), N(de, { key: 2 }, [
              v("div", X8, W(y.value ? "Fixed input overrides" : k.value.title || "Configuration"), 1),
              y.value ? (w(), N("p", K8, " Optional fixed values override matching inputs from the connection. Leave them empty to use incoming data. ")) : K("", !0),
              z(Xr, {
                tag: k.value.tag,
                schema: k.value.schema,
                config: c.value,
                attrs: { value: c.value },
                onChange: L
              }, null, 8, ["tag", "schema", "config", "attrs"])
            ], 64)) : K("", !0),
            !x.value && B.value ? (w(), N(de, { key: 3 }, [
              k.value ? K("", !0) : (w(), N("div", Z8, W(y.value ? "Fixed input overrides" : "Configuration"), 1)),
              y.value && !k.value ? (w(), N("p", J8, " Optional fixed values override matching inputs from the connection. Leave them empty to use incoming data. ")) : K("", !0),
              z(Bv, {
                "workflow-id": e.workflowId,
                "reset-key": e.node.id,
                "config-schema": B.value,
                "current-config": A.value,
                "upstream-schema": e.nodeUpstreamSchema,
                onAccept: V,
                onUndo: V
              }, null, 8, ["workflow-id", "reset-key", "config-schema", "current-config", "upstream-schema"]),
              z(Xr, {
                tag: IL,
                schema: B.value,
                config: c.value,
                onChange: C
              }, null, 8, ["schema", "config"])
            ], 64)) : K("", !0)
          ], 64)) : K("", !0),
          f(Mf)(e.node.kind) ? (w(), N(de, { key: 2 }, [
            M[20] || (M[20] = v("div", { class: "wf-panel-label" }, "Workflow", -1)),
            z(CP, {
              "workflow-id": n.workflowId,
              "selected-id": q.value,
              "upstream-schema": n.nodeUpstreamSchema,
              onSelect: J
            }, null, 8, ["workflow-id", "selected-id", "upstream-schema"]),
            v("p", Q8, W(f(XP)), 1)
          ], 64)) : K("", !0),
          ie.value ? (w(), ue(C4, {
            key: 3,
            "workflow-id": e.workflowId,
            node: e.node,
            "upstream-schema": e.nodeUpstreamSchema,
            "combine-branch-conflict": e.combineBranchConflict,
            onUpdateNode: M[6] || (M[6] = (P) => r("update-node", P))
          }, null, 8, ["workflow-id", "node", "upstream-schema", "combine-branch-conflict"])) : K("", !0),
          e.nodeOutEdges && e.nodeOutEdges.length ? (w(), N("div", eL, [
            M[21] || (M[21] = v("div", { class: "wf-ins-card-title" }, "Connected Ports", -1)),
            (w(!0), N(de, null, Te(e.nodeOutEdges, (P) => (w(), N("button", {
              key: P.edgeId,
              type: "button",
              class: "wf-ins-kv wf-ins-kv--btn",
              onClick: (F) => r("select-edge", P.edgeId)
            }, [
              v("span", null, W(P.portLabel), 1),
              v("code", {
                class: Ee(P.tone === "err" && "is-err")
              }, "→ " + W(P.targetTitle), 3)
            ], 8, tL))), 128))
          ])) : K("", !0)
        ], 512), [
          [So, o.value === "settings"]
        ]),
        mn(v("div", nL, [
          v("div", oL, [
            v("div", rL, [
              M[22] || (M[22] = v("span", null, "Upstream Input Payload", -1)),
              e.upstreamSourceTitle ? (w(), N("span", iL, W(e.upstreamSourceTitle), 1)) : K("", !0)
            ]),
            U.value != null ? (w(), ue(Du, {
              key: 0,
              text: f(Pu)(U.value)
            }, null, 8, ["text"])) : (w(), N("p", sL, "Run this workflow or pin an upstream step’s output to inspect live incoming data."))
          ]),
          v("div", aL, [
            M[23] || (M[23] = v("div", { class: "wf-ins-card-title" }, "Expected Upstream Fields", -1)),
            te.value.length ? (w(!0), N(de, { key: 0 }, Te(te.value, (P) => (w(), N("div", {
              key: P.key,
              class: "wf-ins-kv"
            }, [
              v("span", null, W(P.key), 1),
              v("code", null, W(P.type), 1)
            ]))), 128)) : (w(), N("p", lL, "No typed upstream fields declared yet."))
          ])
        ], 512), [
          [So, o.value === "input"]
        ]),
        mn(v("div", uL, [
          v("div", cL, [
            v("div", dL, [
              v("strong", null, W(e.hasPinnedOutput ? "Test output pinned" : "Pin test output"), 1),
              v("small", null, W(e.hasPinnedOutput ? "Downstream steps reuse this snapshot without re-calling this step." : "Freeze a sample output to iterate downstream steps quickly."), 1)
            ]),
            v("button", {
              type: "button",
              class: Ee(["wf-pin-btn", e.hasPinnedOutput && "is-pinned"]),
              onClick: Oe
            }, [
              z(f(re), {
                icon: e.hasPinnedOutput ? "tabler:pin-filled" : "tabler:pin",
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              v("span", null, W(e.hasPinnedOutput ? "Pinned" : "Pin data"), 1)
            ], 2)
          ]),
          i.value ? (w(), N("div", fL, [
            M[26] || (M[26] = v("div", { class: "wf-ins-card-title" }, "Pin JSON Snapshot", -1)),
            mn(v("textarea", {
              "onUpdate:modelValue": M[7] || (M[7] = (P) => s.value = P),
              class: "wf-pin-textarea wf-mono",
              rows: "6",
              "aria-label": "Pinned test output JSON"
            }, null, 512), [
              [Cf, s.value]
            ]),
            a.value ? (w(), N("p", pL, W(a.value), 1)) : K("", !0),
            v("div", hL, [
              z(f(be), {
                size: "small",
                severity: "secondary",
                outlined: "",
                onClick: M[8] || (M[8] = (P) => i.value = !1)
              }, {
                default: se(() => [...M[24] || (M[24] = [
                  ge("Cancel", -1)
                ])]),
                _: 1
              }),
              z(f(be), {
                size: "small",
                onClick: we
              }, {
                default: se(() => [...M[25] || (M[25] = [
                  ge("Save pin", -1)
                ])]),
                _: 1
              })
            ])
          ])) : K("", !0),
          v("div", vL, [
            v("div", gL, [
              v("span", null, W(e.hasPinnedOutput ? "Pinned Output Snapshot" : "Last Run Output"), 1)
            ]),
            le.value != null ? (w(), ue(Du, {
              key: 0,
              text: f(Pu)(le.value)
            }, null, 8, ["text"])) : (w(), N("p", mL, "No output recorded yet. Run the workflow or click Pin data to seed a test snapshot."))
          ]),
          Y.value.length ? (w(), N("div", yL, [
            M[27] || (M[27] = v("div", { class: "wf-ins-card-title" }, "Output Schema", -1)),
            (w(!0), N(de, null, Te(Y.value, (P) => (w(), N("div", {
              key: P.key,
              class: "wf-ins-kv"
            }, [
              v("span", null, W(P.key), 1),
              v("code", null, W(P.type), 1)
            ]))), 128))
          ])) : K("", !0),
          v("div", wL, [
            M[28] || (M[28] = v("div", { class: "wf-ins-card-title" }, "Error Payload Schema", -1)),
            (w(!0), N(de, null, Te(G.value, (P) => (w(), N("div", {
              key: P.key,
              class: "wf-ins-kv"
            }, [
              v("span", null, W(P.key), 1),
              v("code", null, W(P.type), 1)
            ]))), 128))
          ])
        ], 512), [
          [So, o.value === "output"]
        ]),
        mn(v("div", bL, [
          e.node && h.value && p.value ? (w(), ue(HP, {
            key: e.node.id,
            node: e.node,
            execution: p.value,
            onUpdateNode: M[9] || (M[9] = (P) => r("update-node", P))
          }, null, 8, ["node", "execution"])) : (w(), N("div", kL, [...M[29] || (M[29] = [
            v("div", { class: "wf-ins-card-title" }, "Retry Policy", -1),
            v("p", { class: "wf-panel-hint" }, "This step executes without configurable retry overrides.", -1)
          ])])),
          v("div", _L, [
            M[31] || (M[31] = v("div", { class: "wf-ins-card-title" }, "Failure Routing", -1)),
            v("div", $L, [
              M[30] || (M[30] = v("span", null, "On Failed", -1)),
              _e.value ? (w(), N("code", EL, "→ " + W(_e.value.targetTitle), 1)) : (w(), N("code", xL, "Unwired"))
            ])
          ])
        ], 512), [
          [So, o.value === "retries"]
        ]),
        D.value ? (w(), N("div", CL, [
          v("p", SL, [
            z(f(re), {
              icon: "tabler:lock",
              "aria-hidden": "true"
            }),
            M[32] || (M[32] = v("span", null, "This step is required and can’t be deleted.", -1))
          ])
        ])) : (w(), N("div", NL, [
          z(f(be), {
            severity: "danger",
            outlined: "",
            onClick: M[10] || (M[10] = (P) => r("remove-node"))
          }, {
            default: se(() => [
              z(f(re), {
                icon: "tabler:trash",
                "aria-hidden": "true"
              }),
              M[33] || (M[33] = v("span", null, "Delete step", -1))
            ]),
            _: 1
          })
        ]))
      ], 64)) : e.edge ? (w(), ue($8, {
        key: 1,
        "workflow-id": n.workflowId,
        edge: e.edge,
        "edge-upstream-schema": e.edgeUpstreamSchema,
        "edge-downstream-schema": e.edgeDownstreamSchema,
        "source-title": e.edgeSourceTitle,
        "target-title": e.edgeTargetTitle,
        onUpdateEdge: M[11] || (M[11] = (P) => r("update-edge", P)),
        onRemoveEdge: M[12] || (M[12] = (P) => r("remove-edge"))
      }, null, 8, ["workflow-id", "edge", "edge-upstream-schema", "edge-downstream-schema", "source-title", "target-title"])) : e.note ? (w(), ue(N8, {
        key: 2,
        note: e.note,
        onUpdateNote: M[13] || (M[13] = (P) => r("update-note", P)),
        onRemoveNote: M[14] || (M[14] = (P) => r("remove-note"))
      }, null, 8, ["note"])) : K("", !0)
    ]));
  }
}), TL = {
  key: 0,
  class: "wf-sim-field"
}, ML = {
  key: 1,
  class: "wf-sim-note"
}, OL = /* @__PURE__ */ Ce({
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
    function r(o) {
      o || n("close");
    }
    return (o, i) => (w(), ue(f(en), {
      visible: !0,
      modal: "",
      "dismissable-mask": "",
      header: "Run with input",
      class: "wf-sim-pop",
      "onUpdate:visible": r
    }, {
      footer: se(() => [
        z(f(be), {
          label: "Cancel",
          severity: "secondary",
          text: "",
          onClick: i[2] || (i[2] = (s) => n("close"))
        }),
        z(f(be), {
          disabled: !e.canRun,
          onClick: i[3] || (i[3] = (s) => n("run"))
        }, {
          default: se(() => [
            z(f(re), {
              icon: "tabler:player-play",
              "aria-hidden": "true"
            }),
            i[6] || (i[6] = v("span", null, "Run", -1))
          ]),
          _: 1
        }, 8, ["disabled"])
      ]),
      default: se(() => [
        i[7] || (i[7] = v("p", { class: "wf-sim-hint" }, "Try this Workflow with the input below. It checks the expected input and does not publish your changes.", -1)),
        e.hasFields ? (w(), N("div", TL, [
          i[4] || (i[4] = v("span", { class: "wf-sim-label" }, "Input", -1)),
          z(Ml, {
            mode: "value",
            schema: e.schema,
            "model-value": e.modelValue,
            "reset-key": e.resetKey,
            rows: 7,
            placeholder: '{ "key": "value" }',
            "onUpdate:modelValue": i[0] || (i[0] = (s) => n("update:modelValue", s)),
            onValid: i[1] || (i[1] = (s) => n("valid", s))
          }, null, 8, ["schema", "model-value", "reset-key"])
        ])) : (w(), N("p", ML, "This Workflow needs no input.")),
        e.valid ? K("", !0) : (w(), ue(f(Xe), {
          key: 2,
          class: "wf-sim-err",
          severity: "error",
          closable: !1
        }, {
          default: se(() => [...i[5] || (i[5] = [
            ge("Fix the JSON above before running.", -1)
          ])]),
          _: 1
        })),
        e.errorMessage ? (w(), ue(f(Xe), {
          key: 3,
          class: "wf-sim-err",
          severity: "error",
          closable: !1
        }, {
          default: se(() => [
            ge(W(e.errorMessage), 1)
          ]),
          _: 1
        })) : K("", !0)
      ]),
      _: 1
    }));
  }
});
function Hv(e) {
  const t = X(null);
  let n = null;
  function r() {
    const o = t.value?.getBoundingClientRect();
    !o || o.width <= 0 || o.height <= 0 || e({ width: o.width, height: o.height });
  }
  return Ye(async () => {
    await qe(), r(), !(typeof ResizeObserver > "u" || !t.value) && (n = new ResizeObserver(r), n.observe(t.value));
  }), lt(() => {
    n?.disconnect(), n = null;
  }), { overlayEl: t };
}
const pf = "Mapped automatically", Pa = "Mapped automatically — view", AL = "Click to open the full mapper.";
function RL(e) {
  return `Mapped ${e} field${e === 1 ? "" : "s"} by name and type.`;
}
const DL = "What should flow here?", hf = "e.g. use the first search result’s link", PL = "Describe what should happen — mapping, branching and failure routes are previewed before anything changes.", LL = "Draft", BL = "Drafting from your description — this can take up to a minute.", VL = "Here’s the mapping I drafted", zL = "Apply", vf = "Open mapper", gf = "Redraft", mf = "Dismiss", yf = "I couldn’t draft that connection — edit your description and try again, or open the mapper to continue by hand.", FL = "The connection stays — it needs a mapping before this Workflow can run.", HL = { class: "wf-intent-hd" }, UL = {
  key: 0,
  class: "wf-intent-needs"
}, qL = {
  key: 1,
  class: "wf-intent-note"
}, WL = {
  key: 2,
  class: "wf-intent-help"
}, jL = { class: "wf-intent-foot" }, GL = { class: "wf-intent-hd" }, YL = {
  key: 0,
  class: "wf-intent-summary"
}, XL = {
  key: 1,
  class: "wf-intent-rows"
}, KL = { class: "wf-intent-src" }, ZL = { class: "wf-intent-tgt" }, JL = {
  key: 1,
  class: "wf-intent-raw"
}, QL = {
  key: 2,
  class: "wf-intent-topology"
}, e5 = { class: "wf-intent-step" }, t5 = { class: "wf-intent-raw" }, n5 = {
  key: 3,
  class: "wf-intent-topology"
}, o5 = {
  key: 4,
  class: "wf-intent-topology"
}, r5 = { class: "wf-intent-step" }, i5 = { class: "wf-intent-foot" }, s5 = { class: "wf-intent-hd wf-intent-hd--err" }, a5 = { class: "wf-intent-help" }, l5 = { class: "wf-intent-foot" }, u5 = /* @__PURE__ */ Ce({
  __name: "EdgeIntentPopover",
  props: {
    workflowId: {},
    edge: {},
    availableSteps: {}
  },
  emits: ["accept", "suggest-node", "open-mapper", "dismiss", "measure"],
  setup(e, { emit: t }) {
    const n = e, r = t, { overlayEl: o } = Hv((x) => r("measure", x)), i = X("intent"), s = X(""), a = X(null), l = X(""), c = X(null);
    let u = null;
    function d() {
      const x = c.value?.$el;
      x instanceof HTMLInputElement && x.focus();
    }
    Ye(() => qe(d));
    function p() {
      u?.abort(), u = null, i.value = "intent", s.value = "", a.value = null, l.value = "", qe(d);
    }
    Ie(() => n.edge.id, p), lt(() => u?.abort());
    const h = j(() => n.edge.unresolved.map((x) => x.title).filter(Boolean)), y = j(() => {
      const x = a.value?.kind === "mapping" ? a.value.transform : "", k = Rh(x);
      return k && k.length ? k : null;
    }), b = j(() => a.value?.kind === "condition" ? "Add a Condition?" : a.value?.kind === "failure_route" ? "Use the Failed route?" : a.value?.kind === "insert_node" ? "Suggested step" : VL), m = j(() => a.value?.kind === "condition" ? "tabler:arrows-split-2" : a.value?.kind === "failure_route" ? "tabler:route-x-2" : a.value?.kind === "insert_node" ? "tabler:box-padding" : "tabler:sparkles"), $ = j(() => a.value?.kind === "condition" ? "Add Condition" : a.value?.kind === "failure_route" ? "Use Failed route" : a.value?.kind === "insert_node" ? "Show in palette" : zL);
    async function S() {
      const x = s.value.trim();
      if (!x || i.value === "drafting") return;
      u?.abort();
      const k = new AbortController(), B = n.edge.id;
      u = k, i.value = "drafting", l.value = "";
      const O = await g8(
        n.workflowId,
        { id: n.edge.id, source_id: n.edge.sourceId, target_id: n.edge.targetId },
        n.edge.sourceSchema,
        n.edge.targetSchema,
        x,
        n.edge.sourceFailureAvailable,
        n.availableSteps,
        {},
        k.signal
      );
      k.signal.aborted || u !== k || n.edge.id !== B || (u = null, y8(O) ? (a.value = O, i.value = "preview") : (l.value = O.error || yf, i.value = "error"));
    }
    function E() {
      const x = a.value;
      x && (x.kind === "insert_node" ? r("suggest-node", x.block_id) : (x.kind !== "failure_route" || x.available) && r("accept", x));
    }
    function g() {
      i.value = "intent", qe(d);
    }
    return (x, k) => (w(), N("div", {
      ref_key: "overlayEl",
      ref: o,
      class: "wf-intent",
      role: "region",
      "aria-label": "Describe this connection",
      onKeydown: k[6] || (k[6] = Je(Ae((B) => r("dismiss"), ["stop", "prevent"]), ["esc"])),
      onPointerdown: k[7] || (k[7] = Ae(() => {
      }, ["stop"]))
    }, [
      z(f(be), {
        class: "wf-intent-x",
        text: "",
        rounded: "",
        severity: "secondary",
        "aria-label": "Dismiss",
        title: f(mf),
        onClick: k[0] || (k[0] = (B) => r("dismiss"))
      }, {
        default: se(() => [
          z(f(re), {
            icon: "tabler:x",
            "aria-hidden": "true"
          })
        ]),
        _: 1
      }, 8, ["title"]),
      i.value === "intent" || i.value === "drafting" ? (w(), N(de, { key: 0 }, [
        v("div", HL, [
          z(f(re), {
            icon: "tabler:wand",
            "aria-hidden": "true"
          }),
          v("span", null, W(f(DL)), 1)
        ]),
        h.value.length ? (w(), N("p", UL, [
          k[8] || (k[8] = ge("Needs ", -1)),
          v("strong", null, W(h.value.join(", ")), 1),
          k[9] || (k[9] = ge(".", -1))
        ])) : K("", !0),
        z(f(at), {
          ref_key: "inputEl",
          ref: c,
          modelValue: s.value,
          "onUpdate:modelValue": k[1] || (k[1] = (B) => s.value = B),
          class: "wf-intent-input",
          placeholder: f(hf),
          disabled: i.value === "drafting",
          "aria-label": "What should flow across this connection",
          onKeydown: Je(Ae(S, ["prevent"]), ["enter"])
        }, null, 8, ["modelValue", "placeholder", "disabled", "onKeydown"]),
        i.value === "drafting" ? (w(), N("p", qL, [
          z(f(It), {
            class: "wf-status-spinner",
            "stroke-width": "4",
            "aria-label": "Drafting connection"
          }),
          ge(" " + W(f(BL)), 1)
        ])) : (w(), N("p", WL, W(f(PL)), 1)),
        v("div", jL, [
          z(f(be), {
            severity: "secondary",
            outlined: "",
            onClick: k[2] || (k[2] = (B) => r("dismiss"))
          }, {
            default: se(() => [
              ge(W(f(mf)), 1)
            ]),
            _: 1
          }),
          z(f(be), {
            class: "wf-intent-submit",
            disabled: !s.value.trim() || i.value === "drafting",
            loading: i.value === "drafting",
            onClick: S
          }, {
            default: se(() => [
              i.value !== "drafting" ? (w(), ue(f(re), {
                key: 0,
                icon: "tabler:sparkles",
                "aria-hidden": "true"
              })) : K("", !0),
              v("span", null, W(f(LL)), 1)
            ]),
            _: 1
          }, 8, ["disabled", "loading"])
        ])
      ], 64)) : i.value === "preview" ? (w(), N(de, { key: 1 }, [
        v("div", GL, [
          z(f(re), {
            icon: m.value,
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          v("span", null, W(b.value), 1)
        ]),
        a.value?.summary ? (w(), N("p", YL, W(a.value.summary), 1)) : K("", !0),
        a.value?.kind === "mapping" ? (w(), N("div", XL, [
          y.value && y.value.length ? (w(!0), N(de, { key: 0 }, Te(y.value, (B) => (w(), N("div", {
            key: B.key,
            class: "wf-intent-row"
          }, [
            v("code", KL, W(B.rhs), 1),
            z(f(re), {
              icon: "tabler:arrow-right",
              "aria-hidden": "true"
            }),
            v("code", ZL, W(B.key), 1)
          ]))), 128)) : (w(), N("code", JL, W(a.value.transform), 1))
        ])) : a.value?.kind === "condition" ? (w(), N("div", QL, [
          v("span", e5, [
            z(f(re), {
              icon: "tabler:arrows-split-2",
              "aria-hidden": "true"
            }),
            k[10] || (k[10] = ge("Condition", -1))
          ]),
          v("code", t5, W(a.value.predicate), 1),
          k[11] || (k[11] = v("p", { class: "wf-intent-help" }, "The current connection becomes the True path. The False path stays visible for you to connect.", -1))
        ])) : a.value?.kind === "failure_route" ? (w(), N("div", n5, [
          v("span", {
            class: Ee(["wf-intent-step", !a.value.available && "is-unavailable"])
          }, [
            z(f(re), {
              icon: "tabler:route-x-2",
              "aria-hidden": "true"
            }),
            k[12] || (k[12] = ge("Failed", -1))
          ], 2),
          a.value.available ? K("", !0) : (w(), ue(f(Xe), {
            key: 0,
            class: "wf-intent-err",
            severity: "warn",
            closable: !1
          }, {
            default: se(() => [...k[13] || (k[13] = [
              ge("This step has no Failed output to connect.", -1)
            ])]),
            _: 1
          }))
        ])) : a.value?.kind === "insert_node" ? (w(), N("div", o5, [
          v("span", r5, [
            z(f(re), {
              icon: "tabler:box-padding",
              "aria-hidden": "true"
            }),
            ge(W(a.value.block_title), 1)
          ]),
          k[14] || (k[14] = v("p", { class: "wf-intent-help" }, "This is an existing Workflow step. Choose it from the palette before the graph changes.", -1))
        ])) : K("", !0),
        v("div", i5, [
          z(f(be), {
            severity: "secondary",
            outlined: "",
            onClick: g
          }, {
            default: se(() => [
              ge(W(f(gf)), 1)
            ]),
            _: 1
          }),
          a.value?.kind === "mapping" ? (w(), ue(f(be), {
            key: 0,
            severity: "secondary",
            outlined: "",
            onClick: k[3] || (k[3] = (B) => r("open-mapper"))
          }, {
            default: se(() => [
              ge(W(f(vf)), 1)
            ]),
            _: 1
          })) : K("", !0),
          z(f(be), {
            class: "wf-intent-submit",
            disabled: a.value?.kind === "failure_route" && !a.value.available,
            onClick: E
          }, {
            default: se(() => [
              z(f(re), {
                icon: "tabler:check",
                "aria-hidden": "true"
              }),
              v("span", null, W($.value), 1)
            ]),
            _: 1
          }, 8, ["disabled"])
        ])
      ], 64)) : (w(), N(de, { key: 2 }, [
        v("div", s5, [
          z(f(re), {
            icon: "tabler:alert-triangle",
            "aria-hidden": "true"
          }),
          k[15] || (k[15] = v("span", null, "Couldn’t draft that", -1))
        ]),
        z(f(Xe), {
          class: "wf-intent-err",
          severity: "error",
          closable: !1
        }, {
          default: se(() => [
            ge(W(l.value || f(yf)), 1)
          ]),
          _: 1
        }),
        z(f(at), {
          ref_key: "inputEl",
          ref: c,
          modelValue: s.value,
          "onUpdate:modelValue": k[4] || (k[4] = (B) => s.value = B),
          class: "wf-intent-input",
          placeholder: f(hf),
          "aria-label": "What should flow across this connection",
          onKeydown: Je(Ae(S, ["prevent"]), ["enter"])
        }, null, 8, ["modelValue", "placeholder", "onKeydown"]),
        v("p", a5, W(f(FL)), 1),
        v("div", l5, [
          z(f(be), {
            severity: "secondary",
            outlined: "",
            onClick: k[5] || (k[5] = (B) => r("open-mapper"))
          }, {
            default: se(() => [
              ge(W(f(vf)), 1)
            ]),
            _: 1
          }),
          z(f(be), {
            class: "wf-intent-submit",
            disabled: !s.value.trim(),
            onClick: S
          }, {
            default: se(() => [
              z(f(re), {
                icon: "tabler:refresh",
                "aria-hidden": "true"
              }),
              v("span", null, W(f(gf)), 1)
            ]),
            _: 1
          }, 8, ["disabled"])
        ])
      ], 64))
    ], 544));
  }
}), c5 = { class: "wf-automap-hd" }, d5 = { class: "wf-automap-title" }, f5 = { class: "wf-automap-count" }, p5 = { class: "wf-automap-pairs" }, h5 = ["title"], v5 = { class: "wf-automap-src" }, g5 = { class: "wf-automap-tgt" }, m5 = { class: "wf-automap-hint" }, y5 = { class: "wf-automap-tracelbl" }, w5 = {
  key: 0,
  class: "wf-automap-why"
}, b5 = 2600, k5 = 1200, _5 = /* @__PURE__ */ Ce({
  __name: "AutoMapReveal",
  props: {
    entry: {}
  },
  emits: ["open", "dismiss", "measure"],
  setup(e, { emit: t }) {
    const n = e, r = t, { overlayEl: o } = Hv((h) => r("measure", h)), i = X("reveal"), s = X(!1);
    let a = null;
    const l = j(() => n.entry.result.fields), c = j(() => RL(l.value.length));
    function u(h) {
      a && clearTimeout(a), a = setTimeout(() => {
        i.value = "trace";
      }, h);
    }
    function d() {
      a && (clearTimeout(a), a = null);
    }
    function p() {
      i.value === "reveal" && u(k5);
    }
    return Ye(() => u(b5)), lt(() => {
      a && clearTimeout(a);
    }), (h, y) => (w(), N("div", {
      ref_key: "overlayEl",
      ref: o,
      class: "wf-automap",
      onPointerdown: y[7] || (y[7] = Ae(() => {
      }, ["stop"]))
    }, [
      i.value === "reveal" ? (w(), ue(f(be), {
        key: 0,
        class: "wf-automap-card",
        severity: "secondary",
        outlined: "",
        "aria-label": `${f(pf)}. ${c.value}. Open mapping`,
        onMouseenter: d,
        onMouseleave: p,
        onClick: y[0] || (y[0] = (b) => r("open", e.entry.id))
      }, {
        default: se(() => [
          v("span", c5, [
            z(f(re), {
              icon: "tabler:wand",
              "aria-hidden": "true"
            }),
            v("span", d5, W(f(pf)), 1),
            v("span", f5, W(c.value), 1)
          ]),
          v("span", p5, [
            (w(!0), N(de, null, Te(l.value, (b) => (w(), N("span", {
              key: b.key,
              class: "wf-automap-pair",
              title: b.why
            }, [
              v("code", v5, W(b.sourceName), 1),
              z(f(re), {
                icon: "tabler:arrow-right",
                "aria-hidden": "true"
              }),
              v("code", g5, W(b.title), 1)
            ], 8, h5))), 128))
          ]),
          v("span", m5, W(f(AL)), 1)
        ]),
        _: 1
      }, 8, ["aria-label"])) : (w(), N("div", {
        key: 1,
        class: Ee(["wf-automap-trace", { "is-open": s.value }]),
        onMouseenter: y[3] || (y[3] = (b) => s.value = !0),
        onMouseleave: y[4] || (y[4] = (b) => s.value = !1),
        onFocusin: y[5] || (y[5] = (b) => s.value = !0),
        onFocusout: y[6] || (y[6] = (b) => s.value = !1)
      }, [
        z(f(be), {
          class: "wf-automap-tracebtn",
          text: "",
          rounded: "",
          severity: "secondary",
          "aria-label": f(Pa),
          title: f(Pa),
          onClick: y[1] || (y[1] = (b) => r("open", e.entry.id))
        }, {
          default: se(() => [
            z(f(re), {
              icon: "tabler:wand",
              "aria-hidden": "true"
            }),
            v("span", y5, W(f(Pa)), 1)
          ]),
          _: 1
        }, 8, ["aria-label", "title"]),
        z(f(be), {
          class: "wf-automap-tracex",
          text: "",
          rounded: "",
          severity: "secondary",
          "aria-label": "Dismiss automatic mapping explanation",
          onClick: y[2] || (y[2] = (b) => r("dismiss", e.entry.id))
        }, {
          default: se(() => [
            z(f(re), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }),
        s.value ? (w(), N("div", w5, [
          (w(!0), N(de, null, Te(l.value, (b) => (w(), N("p", {
            key: b.key,
            class: "wf-automap-whyline"
          }, W(b.why), 1))), 128))
        ])) : K("", !0)
      ], 34))
    ], 544));
  }
}), $5 = { class: "wf-top" }, E5 = { class: "wf-top-identity" }, x5 = ["title"], C5 = {
  key: 1,
  class: "wf-top-slash",
  "aria-hidden": "true"
}, S5 = ["title"], N5 = { class: "wf-top-status-full" }, I5 = { class: "wf-top-status-short" }, T5 = {
  key: 3,
  class: "wf-top-count"
}, M5 = { class: "wf-toolbar-menu-wrap" }, O5 = ["disabled"], A5 = ["aria-pressed"], R5 = { class: "wf-toolbar-menu-wrap" }, D5 = ["disabled"], P5 = /* @__PURE__ */ Ce({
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
    const n = e, r = j(() => av(n.publishedVersion)), o = j(() => r.value ? "Choose when this Workflow runs" : ll), i = j(() => r.value ? "Add trigger" : `Add trigger unavailable. ${ll}.`), s = j(() => n.publishedVersion > 0 && !n.hasDraftChanges ? {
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
    function l(E) {
      return E.currentTarget instanceof HTMLElement ? E.currentTarget : null;
    }
    function c() {
      const E = X(!1), g = X(null), x = X(null);
      async function k() {
        E.value = !E.value, E.value && (await qe(), x.value?.querySelector("button:not(:disabled)")?.focus());
      }
      function B(R = !1) {
        E.value && (E.value = !1, R && qe(() => g.value?.focus()));
      }
      async function O(R) {
        E.value = !1, await qe(), g.value?.focus(), R();
      }
      function A(R) {
        if (R.key === "Escape") {
          R.preventDefault(), B(!0);
          return;
        }
        if (R.key !== "ArrowDown" && R.key !== "ArrowUp" && R.key !== "Home" && R.key !== "End") return;
        const D = Array.from(x.value?.querySelectorAll("button:not(:disabled)") || []);
        if (!D.length) return;
        R.preventDefault();
        const T = D.indexOf(document.activeElement), H = R.key === "Home" ? 0 : R.key === "End" ? D.length - 1 : R.key === "ArrowDown" ? (T + 1 + D.length) % D.length : (T - 1 + D.length) % D.length;
        D[H].focus();
      }
      return { open: E, button: g, menu: x, toggle: k, close: B, choose: O, onKeydown: A };
    }
    const u = c(), d = c();
    async function p() {
      d.close(), await u.toggle();
    }
    async function h() {
      u.close(), await d.toggle();
    }
    function y(E) {
      if (E instanceof HTMLElement) return E;
      const g = E?.$el;
      return g instanceof HTMLElement ? g : null;
    }
    function b(E) {
      u.button.value = y(E);
    }
    function m(E) {
      u.menu.value = y(E);
    }
    function $(E) {
      d.button.value = y(E);
    }
    function S(E) {
      d.menu.value = y(E);
    }
    return (E, g) => (w(), N("header", $5, [
      v("div", E5, [
        z(f(be), {
          severity: "secondary",
          text: "",
          rounded: "",
          title: "Back to Workflows",
          "aria-label": "Back to Workflows",
          onClick: g[0] || (g[0] = (x) => a("back"))
        }, {
          default: se(() => [
            z(f(re), {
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
          z(f(re), {
            icon: "tabler:folder",
            "aria-hidden": "true"
          }),
          v("span", null, W(e.workflowFolder), 1)
        ], 8, x5)) : K("", !0),
        e.workflowFolder && e.workflowTitle ? (w(), N("span", C5, "/")) : K("", !0),
        e.workflowTitle ? (w(), N("span", {
          key: 2,
          class: "wf-top-title",
          title: e.workflowTitle
        }, W(e.workflowTitle), 9, S5)) : K("", !0),
        v("span", {
          class: Ee(["wf-top-status", `is-${s.value.tone}`])
        }, [
          g[20] || (g[20] = v("span", {
            class: "wf-top-status-dot",
            "aria-hidden": "true"
          }, null, -1)),
          v("span", N5, W(s.value.full), 1),
          v("span", I5, W(s.value.short), 1)
        ], 2),
        e.countLabel ? (w(), N("span", T5, W(e.countLabel), 1)) : K("", !0)
      ]),
      g[32] || (g[32] = v("div", { class: "wf-top-spacer" }, null, -1)),
      z(f(lw), { class: "wf-edit-actions" }, {
        default: se(() => [
          z(f(be), {
            severity: "secondary",
            outlined: "",
            disabled: !e.canUndo || e.viewingRun,
            title: "Undo (⌘Z)",
            "aria-label": "Undo",
            onClick: g[1] || (g[1] = (x) => a("undo"))
          }, {
            default: se(() => [
              z(f(re), {
                icon: "tabler:arrow-back-up",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }, 8, ["disabled"]),
          z(f(be), {
            severity: "secondary",
            outlined: "",
            disabled: !e.canRedo || e.viewingRun,
            title: "Redo (⌘⇧Z)",
            "aria-label": "Redo",
            onClick: g[2] || (g[2] = (x) => a("redo"))
          }, {
            default: se(() => [
              z(f(re), {
                icon: "tabler:arrow-forward-up",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }, 8, ["disabled"]),
          z(f(be), {
            severity: "secondary",
            outlined: "",
            disabled: e.viewingRun,
            title: "Edit connections",
            "aria-label": "Edit connections",
            onClick: g[3] || (g[3] = (x) => a("edit-connections", l(x)))
          }, {
            default: se(() => [
              z(f(re), {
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
      v("div", M5, [
        z(f(be), {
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
          default: se(() => [
            z(f(re), {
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
          onClick: g[4] || (g[4] = (x) => f(u).close())
        })) : K("", !0),
        f(u).open.value ? (w(), N("div", {
          key: 1,
          ref: m,
          class: "wf-toolbar-menu",
          role: "menu",
          "aria-label": "View controls",
          onKeydown: g[9] || (g[9] = //@ts-ignore
          (...x) => f(u).onKeydown && f(u).onKeydown(...x))
        }, [
          v("button", {
            role: "menuitem",
            onClick: g[5] || (g[5] = (x) => f(u).choose(() => a("fit")))
          }, [
            z(f(re), {
              icon: "tabler:maximize",
              "aria-hidden": "true"
            }),
            g[22] || (g[22] = ge("Fit view", -1))
          ]),
          v("button", {
            role: "menuitem",
            disabled: e.viewingRun,
            onClick: g[6] || (g[6] = (x) => f(u).choose(() => a("auto-layout")))
          }, [
            z(f(re), {
              icon: "tabler:layout-distribute-vertical",
              "aria-hidden": "true"
            }),
            g[23] || (g[23] = ge("Auto layout", -1))
          ], 8, O5),
          v("button", {
            role: "menuitem",
            onClick: g[7] || (g[7] = (x) => f(u).choose(() => a("toggle-direction")))
          }, [
            z(f(re), {
              icon: e.layoutDir === "TB" ? "tabler:arrow-right" : "tabler:arrow-down",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            ge("Lay out " + W(e.layoutDir === "TB" ? "left to right" : "top to bottom"), 1)
          ]),
          g[24] || (g[24] = v("span", {
            class: "wf-toolbar-menu-sep",
            role: "separator"
          }, null, -1)),
          v("button", {
            role: "menuitem",
            "data-testid": "palette-toggle",
            "aria-pressed": e.paletteOpen,
            onClick: g[8] || (g[8] = (x) => f(u).choose(() => a("toggle-palette")))
          }, [
            z(f(re), {
              icon: e.paletteOpen ? "tabler:layout-sidebar-left-collapse" : "tabler:layout-sidebar-left-expand",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            ge(W(e.paletteOpen ? "Hide steps" : "Show steps"), 1)
          ], 8, A5)
        ], 544)) : K("", !0)
      ]),
      z(f(be), {
        class: "wf-toolbar-compactable",
        severity: "secondary",
        outlined: !(e.runsOpen || e.viewingRun),
        title: "Past runs",
        "aria-label": "Past runs",
        onClick: g[10] || (g[10] = (x) => a("toggle-runs", l(x)))
      }, {
        default: se(() => [
          z(f(re), {
            icon: "tabler:history",
            "aria-hidden": "true"
          }),
          g[25] || (g[25] = v("span", null, "Past runs", -1))
        ]),
        _: 1
      }, 8, ["outlined"]),
      z(f(be), {
        class: "wf-toolbar-compactable wf-hide-phone",
        severity: "secondary",
        outlined: !e.historyOpen,
        title: "Version history",
        "aria-label": "Versions",
        onClick: g[11] || (g[11] = (x) => a("toggle-history", l(x)))
      }, {
        default: se(() => [
          z(f(re), {
            icon: "tabler:versions",
            "aria-hidden": "true"
          }),
          g[26] || (g[26] = v("span", null, "Versions", -1))
        ]),
        _: 1
      }, 8, ["outlined"]),
      g[34] || (g[34] = v("span", { class: "wf-vsep" }, null, -1)),
      z(f(be), {
        class: "wf-toolbar-compactable wf-hide-phone",
        severity: "secondary",
        outlined: "",
        disabled: !r.value,
        title: o.value,
        "aria-label": i.value,
        onClick: g[12] || (g[12] = (x) => a("add-trigger", l(x)))
      }, {
        default: se(() => [
          z(f(re), {
            icon: "tabler:plug-connected",
            "aria-hidden": "true"
          }),
          g[27] || (g[27] = v("span", null, "Add trigger", -1))
        ]),
        _: 1
      }, 8, ["disabled", "title", "aria-label"]),
      g[35] || (g[35] = v("div", { class: "wf-top-spacer" }, null, -1)),
      e.viewingRun && e.runActive ? K("", !0) : (w(), ue(f(be), {
        key: 0,
        severity: e.runActive ? "secondary" : void 0,
        disabled: e.simBusy,
        loading: e.simBusy,
        title: e.runActive ? "Close the run view. The run itself keeps going." : "Run with an input",
        onClick: g[13] || (g[13] = (x) => a("run", l(x)))
      }, {
        default: se(() => [
          e.simBusy ? K("", !0) : (w(), ue(f(re), {
            key: 0,
            icon: e.runActive ? "tabler:x" : "tabler:player-play",
            "aria-hidden": "true"
          }, null, 8, ["icon"])),
          v("span", null, W(e.runActive ? "Close run" : "Run"), 1)
        ]),
        _: 1
      }, 8, ["severity", "disabled", "loading", "title"])),
      z(f(be), {
        class: "wf-run-published-btn",
        severity: "secondary",
        outlined: "",
        "aria-label": "Run published",
        disabled: !e.publishedVersion || e.viewingRun,
        title: "Run a published version with a selected account",
        onClick: g[14] || (g[14] = (x) => a("run-published", l(x)))
      }, {
        default: se(() => [...g[28] || (g[28] = [
          ge("Run published", -1)
        ])]),
        _: 1
      }, 8, ["disabled"]),
      v("div", R5, [
        z(f(be), {
          ref: $,
          text: "",
          rounded: "",
          severity: f(d).open.value ? void 0 : "secondary",
          title: "More workflow actions",
          "aria-label": "More workflow actions",
          "aria-haspopup": "menu",
          "aria-expanded": f(d).open.value,
          onClick: h
        }, {
          default: se(() => [
            z(f(re), {
              icon: "tabler:dots",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["severity", "aria-expanded"]),
        f(d).open.value ? (w(), N("div", {
          key: 0,
          class: "wf-toolbar-menu-backdrop",
          onClick: g[15] || (g[15] = (x) => f(d).close())
        })) : K("", !0),
        f(d).open.value ? (w(), N("div", {
          key: 1,
          ref: S,
          class: "wf-toolbar-menu",
          role: "menu",
          "aria-label": "More workflow actions",
          onKeydown: g[18] || (g[18] = //@ts-ignore
          (...x) => f(d).onKeydown && f(d).onKeydown(...x))
        }, [
          v("button", {
            role: "menuitem",
            onClick: g[16] || (g[16] = (x) => f(d).choose(() => a("share", f(d).button.value)))
          }, [
            z(f(re), {
              icon: "tabler:share",
              "aria-hidden": "true"
            }),
            g[29] || (g[29] = ge("Share", -1))
          ]),
          v("button", {
            role: "menuitem",
            disabled: !e.publishedVersion || e.exportBusy,
            onClick: g[17] || (g[17] = (x) => f(d).choose(() => a("export")))
          }, [
            z(f(re), {
              icon: "tabler:download",
              "aria-hidden": "true"
            }),
            g[30] || (g[30] = ge("Export", -1))
          ], 8, D5)
        ], 544)) : K("", !0)
      ]),
      z(f(be), {
        class: "wf-publish-btn",
        severity: "secondary",
        outlined: "",
        disabled: e.publishBusy,
        loading: e.publishBusy,
        title: "Publish this workflow",
        onClick: g[19] || (g[19] = (x) => a("publish"))
      }, {
        default: se(() => [
          e.publishBusy ? K("", !0) : (w(), ue(f(re), {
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
}), L5 = { class: "kx-modal-head-icon" }, B5 = { class: "kx-modal-body" }, V5 = {
  class: "wf-connections-form",
  "aria-describedby": "wf-connection-help"
}, z5 = { class: "wf-connections-field" }, F5 = {
  key: 0,
  id: "wf-connection-source-error",
  role: "alert"
}, H5 = { class: "wf-connections-field" }, U5 = {
  key: 0,
  id: "wf-connection-target-error",
  role: "alert"
}, q5 = {
  class: "wf-connections-existing",
  "aria-labelledby": "wf-connections-existing-title"
}, W5 = { key: 1 }, j5 = /* @__PURE__ */ Ce({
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
    const n = e, r = t, o = {
      header: { class: "kx-modal-head" },
      content: { style: "padding: 0" },
      footer: { class: "kx-modal-foot" }
    }, i = X(null), s = X(null), a = X(!1), l = j(() => n.sources.find((b) => b.key === i.value)), c = j(() => n.targets.filter((b) => b.nodeId !== l.value?.nodeId)), u = j(() => a.value && !l.value), d = j(() => a.value && !s.value);
    Ie(i, () => {
      c.value.some((b) => b.nodeId === s.value) || (s.value = null);
    });
    function p(b) {
      b || r("close");
    }
    function h(b) {
      b.composedPath().find(($) => $ instanceof HTMLElement && $.getAttribute("role") === "combobox")?.getAttribute("aria-expanded") !== "true" && r("close");
    }
    function y() {
      a.value = !0;
      const b = l.value;
      !b || !s.value || (r("create", {
        source: b.nodeId,
        sourceHandle: b.handle,
        target: s.value,
        targetHandle: n.targetHandle
      }), r("close"));
    }
    return (b, m) => (w(), ue(f(en), {
      visible: !0,
      modal: "",
      "dismissable-mask": "",
      class: "kx-modal wf-connections-modal",
      pt: o,
      "aria-label": "Edit connections",
      "aria-labelledby": null,
      "onUpdate:visible": p,
      onKeydownCapture: Je(h, ["esc"])
    }, {
      header: se(() => [
        v("span", L5, [
          z(f(re), {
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
      footer: se(() => [
        z(f(be), {
          severity: "secondary",
          text: "",
          onClick: m[2] || (m[2] = ($) => r("close"))
        }, {
          default: se(() => [...m[8] || (m[8] = [
            ge("Close", -1)
          ])]),
          _: 1
        }),
        z(f(be), {
          disabled: e.disabled,
          onClick: y
        }, {
          default: se(() => [...m[9] || (m[9] = [
            ge("Create connection", -1)
          ])]),
          _: 1
        }, 8, ["disabled"])
      ]),
      default: se(() => [
        v("div", B5, [
          v("div", V5, [
            v("div", z5, [
              m[4] || (m[4] = v("label", { for: "wf-connection-source" }, [
                ge("From "),
                v("span", { "aria-hidden": "true" }, "*")
              ], -1)),
              z(f(Lt), {
                modelValue: i.value,
                "onUpdate:modelValue": m[0] || (m[0] = ($) => i.value = $),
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
              u.value ? (w(), N("small", F5, "Choose a source step and output.")) : K("", !0)
            ]),
            v("div", H5, [
              m[5] || (m[5] = v("label", { for: "wf-connection-target" }, [
                ge("To "),
                v("span", { "aria-hidden": "true" }, "*")
              ], -1)),
              z(f(Lt), {
                modelValue: s.value,
                "onUpdate:modelValue": m[1] || (m[1] = ($) => s.value = $),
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
              d.value ? (w(), N("small", U5, "Choose a destination step.")) : K("", !0)
            ])
          ]),
          v("section", q5, [
            m[7] || (m[7] = v("h3", { id: "wf-connections-existing-title" }, "Existing connections", -1)),
            e.edges.length ? (w(), N("ul", W5, [
              (w(!0), N(de, null, Te(e.edges, ($) => (w(), N("li", {
                key: $.id
              }, [
                v("span", null, W($.label), 1),
                z(f(be), {
                  text: "",
                  rounded: "",
                  severity: "danger",
                  disabled: e.disabled,
                  "aria-label": `Delete ${$.label}`,
                  title: "Delete connection",
                  onClick: (S) => r("remove", $.id)
                }, {
                  default: se(() => [
                    z(f(re), {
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
              default: se(() => [...m[6] || (m[6] = [
                ge("There are no connections yet.", -1)
              ])]),
              _: 1
            }))
          ])
        ])
      ]),
      _: 1
    }));
  }
}), G5 = { class: "wf-drop-search" }, Y5 = {
  class: "wf-drop-list",
  role: "listbox"
}, X5 = ["aria-selected", "onMouseenter", "onClick"], K5 = { class: "wf-drop-title" }, Z5 = { class: "wf-drop-cat" }, J5 = {
  key: 0,
  class: "wf-drop-empty"
}, Q5 = /* @__PURE__ */ Ce({
  __name: "ConnectDropPicker",
  props: {
    items: {},
    x: {},
    y: {}
  },
  emits: ["pick", "close"],
  setup(e, { emit: t }) {
    const n = e, r = t, o = X(""), i = X(0), s = X(null), a = j(() => {
      const d = o.value.trim().toLowerCase();
      return (d ? n.items.filter((h) => `${h.title} ${h.subtitle} ${h.category}`.toLowerCase().includes(d)) : n.items).slice(0, 12);
    });
    function l(d) {
      const p = a.value.length;
      p && (i.value = (i.value + d + p) % p);
    }
    function c() {
      const d = a.value[i.value];
      d && r("pick", d);
    }
    function u(d) {
      d.key === "ArrowDown" ? (d.preventDefault(), l(1)) : d.key === "ArrowUp" ? (d.preventDefault(), l(-1)) : d.key === "Enter" ? (d.preventDefault(), c()) : d.key === "Escape" ? (d.preventDefault(), d.stopPropagation(), r("close")) : i.value = 0;
    }
    return Ye(() => {
      qe(() => s.value?.focus());
    }), (d, p) => (w(), N(de, null, [
      v("div", {
        class: "wf-ctx-backdrop",
        onClick: p[0] || (p[0] = (h) => r("close")),
        onContextmenu: p[1] || (p[1] = Ae((h) => r("close"), ["prevent"]))
      }, null, 32),
      v("div", {
        class: "wf-drop-picker",
        role: "dialog",
        "aria-label": "Add a connected step",
        style: Ge({ left: e.x + "px", top: e.y + "px" })
      }, [
        v("div", G5, [
          z(f(re), {
            icon: "tabler:search",
            "aria-hidden": "true"
          }),
          mn(v("input", {
            ref_key: "inputEl",
            ref: s,
            "onUpdate:modelValue": p[2] || (p[2] = (h) => o.value = h),
            placeholder: "Add a step…",
            onKeydown: u
          }, null, 544), [
            [Cf, o.value]
          ])
        ]),
        v("ul", Y5, [
          (w(!0), N(de, null, Te(a.value, (h, y) => (w(), N("li", {
            key: h.paletteId
          }, [
            v("button", {
              class: Ee(["wf-drop-item", { on: y === i.value }]),
              role: "option",
              "aria-selected": y === i.value,
              onMouseenter: (b) => i.value = y,
              onClick: (b) => r("pick", h)
            }, [
              z(f(re), {
                icon: h.icon,
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              v("span", K5, W(h.title), 1),
              v("span", Z5, W(h.category), 1)
            ], 42, X5)
          ]))), 128)),
          a.value.length ? K("", !0) : (w(), N("li", J5, "No steps match."))
        ])
      ], 4)
    ], 64));
  }
}), e6 = ["aria-label"], t6 = { class: "wf-pp-head" }, n6 = { class: "wf-pp-title" }, o6 = { class: "wf-pp-sec-label" }, r6 = { class: "wf-pp-step-list" }, i6 = ["onClick"], s6 = { class: "wf-pp-action-label" }, a6 = { class: "wf-pp-conn-to" }, l6 = { class: "wf-pp-conn-map" }, u6 = ["onClick"], c6 = { class: "wf-pp-action-label" }, d6 = { class: "wf-pp-sec-label" }, f6 = ["onClick"], p6 = { class: "wf-pp-action-label" }, h6 = {
  key: 2,
  class: "wf-pp-empty"
}, v6 = /* @__PURE__ */ Ce({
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
    const n = e, r = t, o = X(!1), i = X(void 0), s = j(() => n.connections[0] || null), a = j(() => n.tone === "err");
    function l(d) {
      i.value = d, o.value = !0;
    }
    function c(d) {
      o.value = !1, r("insert-step", d, i.value);
    }
    function u(d) {
      d.key === "Escape" && (d.preventDefault(), o.value ? o.value = !1 : r("close"));
    }
    return Ye(() => window.addEventListener("keydown", u)), lt(() => window.removeEventListener("keydown", u)), (d, p) => (w(), N(de, null, [
      v("div", {
        class: "wf-port-pop-backdrop",
        onClick: p[0] || (p[0] = (h) => r("close"))
      }),
      v("div", {
        class: Ee(["wf-port-pop", [`wf-port-pop--${e.tone}`, `wf-port-pop--caret-${e.caretSide}`]]),
        role: "dialog",
        "aria-label": `${e.portLabel} port connection`,
        style: Ge({ left: `${e.left}px`, top: `${e.top}px` }),
        onClick: p[7] || (p[7] = Ae(() => {
        }, ["stop"]))
      }, [
        v("div", t6, [
          v("div", n6, [
            v("span", {
              class: Ee(["wf-pp-badge", `wf-pp-badge--${e.tone}`])
            }, W(e.portLabel), 3),
            v("span", null, W(s.value ? "Port Connection" : "Connect / Add Step"), 1)
          ]),
          v("button", {
            type: "button",
            class: "wf-pp-close",
            title: "Close",
            "aria-label": "Close port popover",
            onClick: p[1] || (p[1] = (h) => r("close"))
          }, [
            z(f(re), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ])
        ]),
        o.value ? (w(), N(de, { key: 0 }, [
          v("div", o6, [
            v("button", {
              type: "button",
              class: "wf-pp-back",
              onClick: p[2] || (p[2] = (h) => o.value = !1)
            }, [
              z(f(re), {
                icon: "tabler:arrow-left",
                "aria-hidden": "true"
              }),
              p[8] || (p[8] = v("span", null, "Choose step to insert", -1))
            ])
          ]),
          v("div", r6, [
            (w(!0), N(de, null, Te(e.quickSteps, (h) => (w(), N("button", {
              key: h.paletteId,
              type: "button",
              class: "wf-pp-action",
              onClick: (y) => c(h)
            }, [
              z(f(re), {
                icon: h.icon,
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              v("span", s6, W(h.title), 1)
            ], 8, i6))), 128))
          ])
        ], 64)) : s.value ? (w(), N(de, { key: 1 }, [
          (w(!0), N(de, null, Te(e.connections, (h) => (w(), N("div", {
            key: h.edgeId,
            class: "wf-pp-conn"
          }, [
            v("div", a6, "→ " + W(h.targetTitle), 1),
            v("div", l6, W(h.mappingSummary), 1)
          ]))), 128)),
          v("button", {
            type: "button",
            class: "wf-pp-action",
            onClick: p[3] || (p[3] = (h) => r("jump-node", s.value.targetId))
          }, [
            z(f(re), {
              icon: "tabler:arrow-right",
              "aria-hidden": "true"
            }),
            v("span", null, "Jump to “" + W(s.value.targetTitle) + "”", 1)
          ]),
          e.readOnly ? K("", !0) : (w(), N("button", {
            key: 0,
            type: "button",
            class: "wf-pp-action",
            onClick: p[4] || (p[4] = (h) => r("edit-edge", s.value.edgeId))
          }, [
            z(f(re), {
              icon: "tabler:pencil",
              "aria-hidden": "true"
            }),
            p[9] || (p[9] = v("span", null, "Edit payload mapping", -1))
          ])),
          !e.readOnly && e.quickSteps.length ? (w(), N("button", {
            key: 1,
            type: "button",
            class: "wf-pp-action",
            onClick: p[5] || (p[5] = (h) => l(s.value.edgeId))
          }, [
            z(f(re), {
              icon: "tabler:circle-plus",
              "aria-hidden": "true"
            }),
            v("span", null, W(a.value ? "+ Insert recovery step…" : "+ Insert step between…"), 1)
          ])) : K("", !0),
          e.readOnly ? K("", !0) : (w(), N("button", {
            key: 2,
            type: "button",
            class: "wf-pp-action wf-pp-action--danger",
            onClick: p[6] || (p[6] = (h) => r("disconnect-edge", s.value.edgeId))
          }, [
            z(f(re), {
              icon: "tabler:unlink",
              "aria-hidden": "true"
            }),
            v("span", null, "Disconnect " + W(e.portLabel) + " edge", 1)
          ]))
        ], 64)) : (w(), N(de, { key: 2 }, [
          e.routeTargets.length && !e.readOnly ? (w(), N(de, { key: 0 }, [
            p[10] || (p[10] = v("div", { class: "wf-pp-sec-label" }, "Route to existing step", -1)),
            (w(!0), N(de, null, Te(e.routeTargets, (h) => (w(), N("button", {
              key: h.nodeId,
              type: "button",
              class: "wf-pp-action",
              onClick: (y) => r("connect-existing", h.nodeId)
            }, [
              z(f(re), {
                icon: h.icon,
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              v("span", c6, "Route to " + W(h.title), 1)
            ], 8, u6))), 128))
          ], 64)) : K("", !0),
          e.quickSteps.length && !e.readOnly ? (w(), N(de, { key: 1 }, [
            v("div", d6, "Or add a new step on " + W(e.portLabel), 1),
            (w(!0), N(de, null, Te(e.quickSteps.slice(0, 4), (h) => (w(), N("button", {
              key: h.paletteId,
              type: "button",
              class: "wf-pp-action",
              onClick: (y) => r("insert-step", h)
            }, [
              z(f(re), {
                icon: h.icon,
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              v("span", p6, "+ Add " + W(h.title), 1)
            ], 8, f6))), 128))
          ], 64)) : K("", !0),
          e.readOnly ? (w(), N("p", h6, "This port is not connected in this run.")) : K("", !0)
        ], 64))
      ], 14, e6)
    ], 64));
  }
}), g6 = ["title"], m6 = {
  key: 0,
  class: "wf-err-code"
}, y6 = { class: "wf-body" }, w6 = {
  key: 0,
  class: "wf-snap-guides",
  "aria-hidden": "true"
}, b6 = ["x1", "x2"], k6 = ["y1", "y2"], _6 = {
  key: 1,
  class: "wf-drag-hud",
  role: "status",
  "aria-live": "polite"
}, $6 = {
  key: 3,
  class: "wf-empty-canvas"
}, E6 = {
  key: 4,
  class: "wf-run-fail-strip",
  role: "status"
}, x6 = { class: "wf-run-fail-strip-txt" }, C6 = { key: 0 }, S6 = {
  key: 7,
  class: "wf-canvas-loading"
}, N6 = /* @__PURE__ */ Ce({
  __name: "WorkflowCanvasView",
  props: {
    workflowId: {},
    model: {}
  },
  emits: ["back", "open-workflow"],
  setup(e, { emit: t }) {
    const n = e, r = n.workflowId, o = Sf(n.model), i = De(o, "rootEl"), s = De(o, "canvasEl"), a = De(o, "shareHost"), l = t;
    return (c, u) => (w(), N("div", {
      ref_key: "rootEl",
      ref: i,
      class: Ee(["wf-canvas-root", { "wf--run": f(o).runState.active || !!f(o).viewingRun }]),
      tabindex: "0",
      onKeydown: u[25] || (u[25] = //@ts-ignore
      (...d) => f(o).onKeyDown && f(o).onKeyDown(...d))
    }, [
      z(f(Uf), { group: "node-delete" }),
      z(P5, {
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
      f(o).publishedRunOpen ? (w(), ue(uP, {
        key: 0,
        "workflow-id": f(r),
        "published-version": f(o).publishedVersion,
        onClose: f(o).closePublishedRun
      }, null, 8, ["workflow-id", "published-version", "onClose"])) : K("", !0),
      f(o).connectionsOpen ? (w(), ue(j5, {
        key: 1,
        sources: f(o).connectionSources,
        targets: f(o).connectionTargets,
        edges: f(o).connectionEdges,
        "target-handle": f(o).connectionTargetHandle,
        disabled: !!f(o).viewingRun,
        onClose: f(o).closeConnections,
        onCreate: f(o).createConnection,
        onRemove: f(o).removeEdge
      }, null, 8, ["sources", "targets", "edges", "target-handle", "disabled", "onClose", "onCreate", "onRemove"])) : K("", !0),
      f(o).runsOpen ? (w(), ue(C3, {
        key: 2,
        rows: f(o).runRows,
        loading: f(o).runsLoading,
        error: f(o).runsError,
        onSelect: f(o).viewRun,
        onClose: f(o).closeRuns
      }, null, 8, ["rows", "loading", "error", "onSelect", "onClose"])) : K("", !0),
      f(o).simOpen ? (w(), ue(OL, {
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
      }, null, 8, ["schema", "model-value", "reset-key", "has-fields", "valid", "error-message", "can-run", "onClose", "onRun", "onUpdate:modelValue", "onValid"])) : K("", !0),
      f(o).historyOpen ? (w(), ue(rP, {
        key: 4,
        "workflow-id": f(r),
        "definition-edit-seq": f(o).definitionEditSeq,
        onClose: f(o).closeHistory,
        onRestore: u[4] || (u[4] = (d) => l("open-workflow", d))
      }, null, 8, ["workflow-id", "definition-edit-seq", "onClose"])) : K("", !0),
      f(o).addTriggerOpen ? (w(), ue(pP, {
        key: 5,
        "workflow-id": f(r),
        "published-version": f(o).publishedVersion,
        onClose: f(o).closeAddTrigger
      }, null, 8, ["workflow-id", "published-version", "onClose"])) : K("", !0),
      f(o).shareOpen ? (w(), N("div", {
        key: 6,
        ref_key: "shareHost",
        ref: a
      }, null, 512)) : K("", !0),
      f(o).dropPicker ? (w(), ue(Q5, {
        key: 7,
        items: f(o).catalog,
        x: f(o).dropPicker.x,
        y: f(o).dropPicker.y,
        onPick: f(o).dropPickerPick,
        onClose: f(o).closeDropPicker
      }, null, 8, ["items", "x", "y", "onPick", "onClose"])) : K("", !0),
      f(o).paneMenu ? (w(), N(de, { key: 8 }, [
        v("div", {
          class: "wf-ctx-backdrop",
          onClick: u[5] || (u[5] = //@ts-ignore
          (...d) => f(o).closePaneMenu && f(o).closePaneMenu(...d)),
          onContextmenu: u[6] || (u[6] = Ae(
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
            z(f(re), {
              icon: "tabler:search",
              "aria-hidden": "true"
            }),
            u[26] || (u[26] = ge(" Add step…", -1))
          ]),
          v("button", {
            class: "wf-ctx-item",
            role: "menuitem",
            onClick: u[8] || (u[8] = //@ts-ignore
            (...d) => f(o).menuAddNote && f(o).menuAddNote(...d))
          }, [
            z(f(re), {
              icon: "tabler:note",
              "aria-hidden": "true"
            }),
            u[27] || (u[27] = ge(" Add note", -1))
          ]),
          v("button", {
            class: "wf-ctx-item",
            role: "menuitem",
            onClick: u[9] || (u[9] = //@ts-ignore
            (...d) => f(o).menuAddFrame && f(o).menuAddFrame(...d))
          }, [
            z(f(re), {
              icon: "tabler:frame",
              "aria-hidden": "true"
            }),
            u[28] || (u[28] = ge(" Add frame", -1))
          ])
        ], 4)
      ], 64)) : K("", !0),
      z(f(ow), { position: "top-center" }),
      f(o).viewingRun ? (w(), ue(f(Xe), {
        key: 9,
        class: "wf-banner wf-banner--run",
        pt: { content: { class: "wf-run-notice-content" }, text: { class: "wf-run-notice-body" } },
        severity: "info",
        closable: !1
      }, {
        default: se(() => [
          z(f(kt), {
            class: "wf-run-version-tag",
            severity: f(Ro)(f(o).viewingRun.flow_ref?.version ?? 0).kind === "published" ? "secondary" : "warn",
            value: f(Ro)(f(o).viewingRun.flow_ref?.version ?? 0).label,
            title: f(Ro)(f(o).viewingRun.flow_ref?.version ?? 0).title
          }, null, 8, ["severity", "value", "title"]),
          v("span", {
            class: "wf-run-notice-text",
            title: `Viewing run ${f(ui)(f(o).viewingRun.run_id)} · ${f(no)(f(oo)(f(o).viewingRun))} · started ${f(nn)(f(o).viewingRun.started_at)} — read-only.`
          }, "Viewing run " + W(f(ui)(f(o).viewingRun.run_id)) + " · " + W(f(no)(f(oo)(f(o).viewingRun))) + " · started " + W(f(nn)(f(o).viewingRun.started_at)) + " — read-only.", 9, g6),
          z(f(be), {
            class: "wf-run-notice-action",
            onClick: f(o).stopRun
          }, {
            default: se(() => [...u[29] || (u[29] = [
              ge("Back to editing", -1)
            ])]),
            _: 1
          }, 8, ["onClick"])
        ]),
        _: 1
      })) : K("", !0),
      f(o).error ? (w(), ue(f(Xe), {
        key: 10,
        class: "wf-banner wf-banner--error",
        severity: "error",
        onClose: u[10] || (u[10] = (d) => f(o).error = "")
      }, {
        default: se(() => [
          v("span", null, W(f(o).errorView.message), 1),
          f(o).errorView.code ? (w(), N("span", m6, W(f(o).errorView.code), 1)) : K("", !0)
        ]),
        _: 1
      })) : K("", !0),
      v("div", y6, [
        f(o).paletteOpen && !f(o).viewingRun ? (w(), ue(AD, {
          key: 0,
          items: f(o).catalog,
          loading: f(o).catalogLoading || f(o).loading && !f(o).documentReady,
          errors: f(o).catalogErrors,
          onPlace: f(o).placeItem,
          onPlaceNote: u[11] || (u[11] = () => f(o).placeNote()),
          onPlaceFrame: u[12] || (u[12] = () => f(o).placeFrame())
        }, null, 8, ["items", "loading", "errors", "onPlace"])) : K("", !0),
        v("main", {
          ref_key: "canvasEl",
          ref: s,
          class: "wf-canvas",
          onDrop: u[15] || (u[15] = //@ts-ignore
          (...d) => f(o).onDrop && f(o).onDrop(...d)),
          onDragover: u[16] || (u[16] = //@ts-ignore
          (...d) => f(o).onDragOver && f(o).onDragOver(...d)),
          onMousemove: u[17] || (u[17] = //@ts-ignore
          (...d) => f(o).onCanvasMouseMove && f(o).onCanvasMouseMove(...d))
        }, [
          f(o).dragGuideScreen && (f(o).dragGuideScreen.x != null || f(o).dragGuideScreen.y != null) ? (w(), N("svg", w6, [
            f(o).dragGuideScreen.x != null ? (w(), N("line", {
              key: 0,
              class: "wf-snap-guide",
              x1: f(o).dragGuideScreen.x,
              y1: "0",
              x2: f(o).dragGuideScreen.x,
              y2: "100%"
            }, null, 8, b6)) : K("", !0),
            f(o).dragGuideScreen.y != null ? (w(), N("line", {
              key: 1,
              class: "wf-snap-guide",
              x1: "0",
              y1: f(o).dragGuideScreen.y,
              x2: "100%",
              y2: f(o).dragGuideScreen.y
            }, null, 8, k6)) : K("", !0)
          ])) : K("", !0),
          z(f(nh), {
            id: f(o).flowId,
            nodes: f(o).flowNodes,
            "onUpdate:nodes": u[13] || (u[13] = (d) => f(o).flowNodes = d),
            edges: f(o).flowEdges,
            "onUpdate:edges": u[14] || (u[14] = (d) => f(o).flowEdges = d),
            "node-types": f(o).nodeTypes,
            "edge-types": f(o).edgeTypes,
            "connection-line-style": f(o).connectLineStyle(),
            "is-valid-connection": f(o).isValidConnection,
            "selection-key-code": "Shift",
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
            onConnectEnd: f(o).onConnectEnd,
            onNodeDrag: f(o).onNodeDrag,
            onNodeDragStop: f(o).onNodeDragStop,
            onMove: f(o).onViewportMove
          }, {
            default: se(() => [
              z(f(dv), {
                "pattern-color": "var(--wf-dot)",
                gap: 20,
                size: 1.25
              }),
              z(f(BM), {
                position: "bottom-left",
                "show-interactive": !1
              }),
              f(o).inspectorVisible ? K("", !0) : (w(), ue(f(bD), {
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
          }, 8, ["id", "nodes", "edges", "node-types", "edge-types", "connection-line-style", "is-valid-connection", "onNodeClick", "onEdgeClick", "onPaneClick", "onPaneContextMenu", "onNodeContextMenu", "onConnectStart", "onConnect", "onConnectEnd", "onNodeDrag", "onNodeDragStop", "onMove"]),
          f(o).dragHudText ? (w(), N("div", _6, W(f(o).dragHudText), 1)) : K("", !0),
          f(o).portPopoverModel ? (w(), ue(v6, {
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
          }, null, 8, ["node-id", "port-id", "port-label", "tone", "connections", "route-targets", "quick-steps", "left", "top", "caret-side", "read-only", "onClose", "onJumpNode", "onEditEdge", "onDisconnectEdge", "onConnectExisting", "onInsertStep"])) : K("", !0),
          f(o).isEmpty ? (w(), N("div", $6, [...u[30] || (u[30] = [
            gy('<div class="wf-empty-flow" aria-hidden="true"><span class="wf-gnode wf-gnode--start"></span><span class="wf-gwire"></span><span class="wf-gnode wf-gnode--block"></span><span class="wf-gwire"></span><span class="wf-gnode wf-gnode--block"></span></div><p class="wf-empty-title">Add your first step</p><p class="wf-empty-sub">Drag a Start or Block from the left — or press ⌘K to search.</p>', 3)
          ])])) : K("", !0),
          f(o).viewingRun && f(o).failedNode ? (w(), N("div", E6, [
            z(f(re), {
              icon: "tabler:alert-triangle",
              "aria-hidden": "true"
            }),
            v("span", x6, [
              v("strong", null, W(f(o).failedNodeTitle), 1),
              u[31] || (u[31] = ge(" failed", -1)),
              f(o).failedReason ? (w(), N("span", C6, ": " + W(f(o).failedReason), 1)) : K("", !0),
              u[32] || (u[32] = ge(".", -1))
            ]),
            z(f(be), {
              severity: "secondary",
              outlined: "",
              onClick: f(o).openFailedDetails
            }, {
              default: se(() => [
                z(f(re), {
                  icon: "tabler:list-search",
                  "aria-hidden": "true"
                }),
                u[33] || (u[33] = v("span", null, "View details", -1))
              ]),
              _: 1
            }, 8, ["onClick"])
          ])) : K("", !0),
          f(o).connectStatus && f(o).connectStatus !== "neutral" && f(o).connectHintPosition ? (w(), N("div", {
            key: 5,
            class: Ee(["wf-connect-hint", `is-${f(o).connectStatus}`]),
            style: Ge({ left: f(o).connectHintPosition.left + "px", top: f(o).connectHintPosition.top + "px" })
          }, [
            z(f(re), {
              icon: f(o).connectStatus === "ok" ? "tabler:plug-connected" : f(o).connectStatus === "warn" ? "tabler:wand" : "tabler:plug-connected-x",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            v("span", null, W(f(o).connectStatus === "ok" ? "Compatible" : f(o).connectStatus === "warn" ? f(o).connectMessage || "Needs a mapping" : f(o).connectMessage || "Incompatible"), 1)
          ], 6)) : K("", !0),
          (w(!0), N(de, null, Te(f(o).autoMapAnchored, (d) => (w(), ue(_5, {
            key: d.id,
            entry: d.entry,
            style: Ge({ left: d.left + "px", top: d.top + "px", visibility: d.placed ? "visible" : "hidden", "--wf-overlay-max-height": d.maxHeight + "px" }),
            onMeasure: (p) => f(o).measureAuto(d.id, p),
            onOpen: f(o).openAutoMapped,
            onDismiss: f(o).dismissAutoMapped
          }, null, 8, ["entry", "style", "onMeasure", "onOpen", "onDismiss"]))), 128)),
          f(o).pendingEdge && f(o).pendingAnchor ? (w(), ue(u5, {
            key: f(o).pendingEdge.id,
            "workflow-id": f(r),
            edge: f(o).pendingEdge,
            "available-steps": f(o).availableSteps,
            style: Ge({ left: f(o).pendingAnchor.left + "px", top: f(o).pendingAnchor.top + "px", visibility: f(o).pendingOverlaySize ? "visible" : "hidden", "--wf-overlay-max-height": f(o).pendingAnchor.maxHeight + "px" }),
            onMeasure: f(o).measurePending,
            onAccept: f(o).acceptPending,
            onSuggestNode: f(o).showSuggestedNode,
            onOpenMapper: f(o).openPendingMapper,
            onDismiss: f(o).dismissPending
          }, null, 8, ["workflow-id", "edge", "available-steps", "style", "onMeasure", "onAccept", "onSuggestNode", "onOpenMapper", "onDismiss"])) : K("", !0),
          f(o).loading ? (w(), N("div", S6, [
            z(f(It), {
              class: "wf-status-spinner",
              "stroke-width": "4",
              "aria-label": "Loading workflow canvas"
            })
          ])) : K("", !0)
        ], 544),
        !f(o).panelOpen && (f(o).hasSelection || f(o).viewingRun) ? (w(), ue(f(be), {
          key: 1,
          class: "wf-panel-rail",
          text: "",
          rounded: "",
          severity: "secondary",
          title: "Show inspector",
          "aria-label": "Show inspector",
          onClick: f(o).openInspector
        }, {
          default: se(() => [
            z(f(re), {
              icon: "tabler:chevron-left",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["onClick"])) : K("", !0),
        f(o).narrowEditor ? (w(), ue(f(nw), {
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
          "onUpdate:visible": u[21] || (u[21] = (d) => {
            d || f(o).closeInspector();
          })
        }, {
          default: se(() => [
            f(o).viewingRun ? (w(), ue(uf, {
              key: 0,
              "workflow-id": f(r),
              run: f(o).viewingRun,
              node: f(o).selectedNode,
              "node-status": f(o).selectedRunStatus,
              "node-headers": f(o).viewingNodeHeaders,
              "pinned-output": f(o).selectedNodeHasPinnedOutput,
              onClose: f(o).clearSelection,
              onExitRun: f(o).stopRun,
              onRerun: u[18] || (u[18] = (d) => f(o).rerunSameInput(f(o).viewingRun)),
              onTogglePin: f(o).togglePinOutput
            }, null, 8, ["workflow-id", "run", "node", "node-status", "node-headers", "pinned-output", "onClose", "onExitRun", "onTogglePin"])) : f(o).hasSelection ? (w(), ue(ff, {
              key: 1,
              "workflow-id": f(r),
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
              onUpdateNode: f(o).updateNode,
              onRemoveNode: f(o).removeSelectedNode,
              onUpdateEdge: f(o).updateEdge,
              onRemoveEdge: f(o).removeSelectedEdge,
              onUpdateNote: f(o).updateNote,
              onRemoveNote: f(o).removeSelectedNote,
              onClose: f(o).clearSelection,
              onTogglePin: f(o).togglePinOutput,
              onSelectNode: u[19] || (u[19] = (d) => f(o).select("node", d)),
              onSelectEdge: u[20] || (u[20] = (d) => f(o).select("edge", d))
            }, null, 8, ["workflow-id", "node", "edge", "note", "catalog", "edge-upstream-schema", "edge-downstream-schema", "edge-source-title", "edge-target-title", "node-upstream-schema", "combine-branch-conflict", "node-out-edges", "has-pinned-output", "pinned-output", "upstream-source-title", "upstream-pinned-output", "onUpdateNode", "onRemoveNode", "onUpdateEdge", "onRemoveEdge", "onUpdateNote", "onRemoveNote", "onClose", "onTogglePin"])) : K("", !0)
          ]),
          _: 1
        }, 8, ["visible"])) : (w(), N(de, { key: 3 }, [
          f(o).panelOpen && f(o).viewingRun ? (w(), ue(uf, {
            key: 0,
            "workflow-id": f(r),
            run: f(o).viewingRun,
            node: f(o).selectedNode,
            "node-status": f(o).selectedRunStatus,
            "node-headers": f(o).viewingNodeHeaders,
            "pinned-output": f(o).selectedNodeHasPinnedOutput,
            onClose: f(o).clearSelection,
            onExitRun: f(o).stopRun,
            onRerun: u[22] || (u[22] = (d) => f(o).rerunSameInput(f(o).viewingRun)),
            onTogglePin: f(o).togglePinOutput
          }, null, 8, ["workflow-id", "run", "node", "node-status", "node-headers", "pinned-output", "onClose", "onExitRun", "onTogglePin"])) : f(o).panelOpen && f(o).hasSelection ? (w(), ue(ff, {
            key: 1,
            "workflow-id": f(r),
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
            onUpdateNode: f(o).updateNode,
            onRemoveNode: f(o).removeSelectedNode,
            onUpdateEdge: f(o).updateEdge,
            onRemoveEdge: f(o).removeSelectedEdge,
            onUpdateNote: f(o).updateNote,
            onRemoveNote: f(o).removeSelectedNote,
            onClose: f(o).clearSelection,
            onTogglePin: f(o).togglePinOutput,
            onSelectNode: u[23] || (u[23] = (d) => f(o).select("node", d)),
            onSelectEdge: u[24] || (u[24] = (d) => f(o).select("edge", d))
          }, null, 8, ["workflow-id", "node", "edge", "note", "catalog", "edge-upstream-schema", "edge-downstream-schema", "edge-source-title", "edge-target-title", "node-upstream-schema", "combine-branch-conflict", "node-out-edges", "has-pinned-output", "pinned-output", "upstream-source-title", "upstream-pinned-output", "onUpdateNode", "onRemoveNode", "onUpdateEdge", "onRemoveEdge", "onUpdateNote", "onRemoveNote", "onClose", "onTogglePin"])) : K("", !0)
        ], 64))
      ])
    ], 34));
  }
}), I6 = /* @__PURE__ */ Ce({
  __name: "WorkflowCanvas",
  props: {
    workflowId: {},
    workflowTitle: {},
    workflowFolder: {}
  },
  emits: ["back", "open-workflow", "published"],
  setup(e, { emit: t }) {
    const n = e, r = t, o = X(""), i = X(""), s = X(!1), a = j(() => (n.workflowTitle || "").trim() || o.value), l = j(() => (n.workflowFolder || "").trim() || i.value), c = new zN(), u = X(0), d = X(!0), p = X(""), h = ht(null), y = ht(null);
    let b = 0;
    function m(ce = null) {
      b += 1;
      const ve = Cn.value?.getRootNode();
      h.value = ve?.activeElement instanceof HTMLElement ? ve.activeElement : null, y.value = ce ?? Cn.value?.querySelector(
        'button[aria-label="More workflow actions"]'
      ) ?? null;
    }
    async function $() {
      const ce = b, ve = h.value, me = y.value ?? Cn.value?.querySelector(
        'button[aria-label="More workflow actions"]'
      ) ?? null;
      await qe();
      const Ve = Cn.value?.getRootNode();
      await qf({
        root: Ve ?? null,
        target: ve,
        fallback: me,
        isCurrent: () => ce === b
      }) && (b += 1, h.value = null, y.value = null);
    }
    const S = ht([]), E = ht([]), g = X(/* @__PURE__ */ new Map()), x = X(Ud(n.workflowId));
    Ie(() => n.workflowId, (ce) => {
      x.value = Ud(ce);
    });
    const k = j(() => new Set(Object.keys(x.value)));
    function B(ce, ve) {
      const me = { ...x.value };
      ce in me && ve === void 0 || ce in me && ve !== void 0 && JSON.stringify(me[ce]) === JSON.stringify(ve) ? delete me[ce] : me[ce] = ve, x.value = me, tM(n.workflowId, me), wt();
    }
    const O = X(null), A = X(null), R = j(() => A.value ? `${A.value.nodeId}:${A.value.portId}` : null);
    function D() {
      A.value && (A.value = null, wt());
    }
    function T(ce) {
      O.value !== ce && (O.value = ce, wt());
    }
    const H = X(""), _ = X({ x: null, y: null }), I = j(() => (u.value, c.doc.direction)), C = X([]), L = X([]), V = X(!0), q = j(() => {
      const ce = /* @__PURE__ */ new Map();
      for (const ve of C.value) {
        const me = String(ve.kind);
        ve.ref || me === "start" || me === "finish" || me === "error" || ce.has(me) || ce.set(me, ve.title);
      }
      return [...ce].map(([ve, me]) => ({ kind: ve, title: me }));
    }), J = X(Df()), ie = X(""), fe = Zy(), Z = zf();
    Ie(ie, (ce) => {
      ce && (fe.add({ severity: "success", summary: "Workflow updated", detail: ce, life: 5e3 }), ie.value = "");
    });
    const ee = X(null), te = X([]), {
      panelOpen: Y,
      paletteOpen: G,
      historyOpen: U,
      addTriggerOpen: le,
      shareOpen: _e,
      shareHost: Oe
    } = bT(), {
      selectedNode: we,
      selectedEdge: ae,
      selectedNote: M,
      hasSelection: P,
      select: F,
      clearSelection: Q,
      onNodeClick: oe,
      onEdgeClick: ye,
      onPaneClick: $e,
      updateNode: Ne,
      updateEdge: Se,
      updateNote: Me,
      removeSelectedNode: Re,
      removeSelectedEdge: Be,
      removeEdge: ot,
      removeSelectedNote: dt,
      deleteSelection: ho
    } = wT({
      doc: () => c.doc,
      revision: u,
      readOnly: () => !!ee.value,
      apply: (ce) => kr(ce),
      openInspector: () => {
        Y.value = !0;
      },
      reportError: (ce) => {
        p.value = ce;
      },
      confirmNodeRemoval: (ce, ve) => {
        Z.require({
          group: "node-delete",
          header: "Delete step?",
          message: `Delete “${Ze(ce.title, ce.ref)}” and its connections? You can undo this change.`,
          rejectLabel: "Cancel",
          acceptLabel: "Delete step",
          accept: ve
        });
      }
    });
    function Hn(ce) {
      D(), oe(ce);
    }
    function $n(ce) {
      D(), ye(ce);
    }
    function an() {
      D(), $e();
    }
    function ln(ce, ve, me) {
      const Ve = `${ce}:${ve}`;
      if (R.value === Ve) {
        D();
        return;
      }
      c.doc.nodes[ce] && F("node", ce), A.value = { nodeId: ce, portId: ve, rect: me }, wt();
    }
    tn(ah, {
      activePortKey: R,
      hoveredNodeId: O,
      onPortClick: ln,
      onNodeHover: T
    });
    const {
      publishBusy: En,
      publishedVersion: xn,
      exportBusy: ss,
      loadPublishedState: as,
      exportDefinition: hr,
      definitionEditSeq: vr,
      doPublish: ls
    } = CT({
      engine: c,
      workflowId: n.workflowId,
      revision: u,
      error: p,
      notice: ie,
      historyOpen: U,
      publishIssues: g,
      rebuild: wt,
      select: F,
      published: (ce) => r("published", { kind: "flow", id: n.workflowId, version: ce })
    }), us = { wfNode: pt(lh), wfNote: pt(Ch), wfFrame: pt(Sh), wfContainer: pt(Nh) }, gr = { "mapping-completeness": pt(Ih) }, mr = `wf-${n.workflowId}`, { fitView: un, screenToFlowCoordinate: yr, getViewport: pe, onNodesInitialized: ne, findNode: he, getSelectedNodes: tt } = He(mr), ct = X(0);
    function Uv() {
      if (ct.value++, !A.value) return;
      const ce = Cn.value, ve = A.value, me = ce?.querySelector(
        `[data-id="${CSS.escape(ve.nodeId)}"] [data-port-id="${CSS.escape(ve.portId)}"]`
      );
      if (!me) return;
      const Ve = me.getBoundingClientRect();
      Ve.width > 0 && Ve.height > 0 && (A.value = {
        ...ve,
        rect: { left: Ve.left, top: Ve.top, right: Ve.right, bottom: Ve.bottom, width: Ve.width, height: Ve.height }
      });
    }
    let mu = !1;
    ne(() => {
      mu || d.value || (mu = !0, qe(() => un($r())));
    });
    const qv = kT({
      engine: c,
      revision: u,
      selectedNode: we,
      selectedEdge: ae,
      runState: J,
      viewingRun: ee,
      error: p,
      loading: d,
      panelOpen: Y,
      select: F
    }), {
      selectedEdgeUpstream: Wv,
      selectedEdgeDownstream: jv,
      selectedEdgeSourceTitle: Gv,
      selectedEdgeTargetTitle: Yv,
      selectedNodeUpstream: Xv,
      selectedCombineConflict: Kv,
      selectedRunStatus: Zv,
      failedNode: Jv,
      failedNodeTitle: Qv,
      failedReason: eg,
      errorView: tg,
      openFailedDetails: ng,
      countLabel: og,
      canUndo: rg,
      canRedo: ig,
      isEmpty: sg
    } = qv, ag = j(() => {
      u.value;
      const ce = we.value;
      if (!ce) return [];
      const ve = Vt(ce);
      return Object.values(c.doc.edges).filter((me) => me.source_id === ce.id).map((me) => {
        const Ve = c.doc.nodes[me.target_id], it = me.source_port || "", Et = Rt(it) ? "Failed" : ve.find((ft) => ft.id === it)?.label || (ce.kind === "start" ? "Start" : "Result");
        return {
          edgeId: me.id,
          portId: it,
          portLabel: Et,
          targetId: me.target_id,
          targetTitle: Ve ? Ze(Ve.title, Ve.ref) : me.target_id,
          tone: Ni(me.source_port, Ve?.kind)
        };
      });
    }), lg = j(() => !!we.value && we.value.id in x.value), ug = j(() => we.value ? x.value[we.value.id] : void 0), yu = j(() => {
      u.value;
      const ce = we.value;
      if (!ce) return null;
      const ve = Object.values(c.doc.edges).filter((me) => me.target_id === ce.id);
      return ve.length && c.doc.nodes[ve[0].source_id] || null;
    }), cg = j(() => {
      const ce = yu.value;
      return ce ? Ze(ce.title, ce.ref) : "";
    }), dg = j(() => {
      const ce = yu.value;
      return ce && ce.id in x.value ? x.value[ce.id] : void 0;
    }), fg = j(() => {
      u.value, ct.value;
      const ce = A.value;
      if (!ce) return null;
      const ve = c.doc.nodes[ce.nodeId];
      if (!ve) return null;
      const me = go.value?.getBoundingClientRect(), Ve = Vt(ve), it = Rt(ce.portId) ? "Failed" : Ve.find((ze) => ze.id === ce.portId)?.label || (ve.kind === "start" ? "Start" : "Result"), Et = Kl(ce.portId, ve.kind === "start" ? "start" : void 0), ft = Object.values(c.doc.edges).filter((ze) => ze.source_id === ce.nodeId && (ze.source_port || "") === ce.portId).map((ze) => {
        const dn = c.doc.nodes[ze.target_id];
        return {
          edgeId: ze.id,
          targetId: ze.target_id,
          targetTitle: dn ? Ze(dn.title, dn.ref) : ze.target_id,
          mappingSummary: ze.transform ? ze.transform : Rt(ce.portId) ? "code, message → error" : "Pass-through"
        };
      }), Gt = new Set(ft.map((ze) => ze.targetId)), Sn = Object.values(c.doc.nodes).filter((ze) => ze.id !== ce.nodeId && ze.kind !== "start" && !Gt.has(ze.id)).sort((ze, dn) => {
        const ty = Rt(ce.portId) ? ze.kind === "error" ? 0 : ze.kind === "finish" ? 1 : 2 : ze.kind === "finish" ? 0 : ze.kind === "error" ? 2 : 1, ny = Rt(ce.portId) ? dn.kind === "error" ? 0 : dn.kind === "finish" ? 1 : 2 : dn.kind === "finish" ? 0 : dn.kind === "error" ? 2 : 1;
        return ty - ny;
      }).slice(0, 4).map((ze) => ({
        nodeId: ze.id,
        title: Ze(ze.title, ze.ref),
        kind: ze.kind,
        icon: ze.icon || zo(ze.kind, ze.ref).icon
      })), mo = C.value.filter((ze) => ze.kind !== "start" && ze.kind !== "finish" && ze.kind !== "error").slice(0, 6), cn = 260, yo = 260, ms = me ? ce.rect.right - me.left + 20 : ce.rect.right + 20, xr = me ? ce.rect.top - me.top - 42 : ce.rect.top - 42, Cr = me ? me.width : window.innerWidth, Sr = me ? me.height : window.innerHeight;
      let Wn = ms, wo = "left";
      Wn + cn > Cr - 14 && (Wn = Math.max(12, (me ? ce.rect.left - me.left : ce.rect.left) - cn - 20), wo = "right");
      const Nr = Math.max(12, Math.min(Sr - yo - 14, xr));
      return {
        nodeId: ce.nodeId,
        portId: ce.portId,
        portLabel: it,
        tone: Et,
        connections: ft,
        routeTargets: Sn,
        quickSteps: mo,
        left: Wn,
        top: Nr,
        caretSide: wo
      };
    });
    function pg(ce) {
      D(), c.doc.nodes[ce] && F("node", ce);
    }
    function hg(ce) {
      D(), c.doc.edges[ce] && F("edge", ce);
    }
    function vg(ce) {
      ot(ce), wt();
    }
    function gg(ce) {
      const ve = A.value;
      if (!ve) return;
      const me = c.doc.nodes[ve.nodeId], Ve = me ? Vt(me) : [], it = Ve.length > 1 || (Ve[0]?.id ?? "") !== "", Et = ve.portId || (it ? Ve[0]?.id : I.value === "LR" ? "out-right" : "out-bottom");
      Er({
        source: ve.nodeId,
        sourceHandle: Et || null,
        target: ce,
        targetHandle: null
      }), D();
    }
    function mg(ce, ve) {
      const me = A.value;
      if (!me) return;
      const Ve = bn(c.doc, I.value), it = Ve[me.nodeId] || { x: 120, y: 120 };
      if (ve && c.doc.edges[ve]) {
        const Et = c.doc.edges[ve], ft = Ve[Et.target_id] || { x: it.x, y: it.y + 160 }, Gt = { x: Math.round((it.x + ft.x) / 2), y: Math.round((it.y + ft.y) / 2) };
        _r(ce, Gt, { edge: ve });
      } else {
        const Et = { x: it.x + (Rt(me.portId) ? 280 : 0), y: it.y + 140 }, ft = _r(ce, Et), Gt = c.doc.nodes[me.nodeId], Sn = Gt ? Vt(Gt) : [], mo = Sn.length > 1 || (Sn[0]?.id ?? "") !== "", cn = me.portId || (mo ? Sn[0]?.id : I.value === "LR" ? "out-right" : "out-bottom");
        Er({
          source: me.nodeId,
          sourceHandle: cn || null,
          target: ft,
          targetHandle: null
        });
      }
      D();
    }
    function wt(ce = !1) {
      Ly(c.doc.nodes, C.value);
      const ve = J.value.active || !!ee.value, me = tv(
        c.doc,
        ve ? J.value : void 0,
        I.value,
        g.value,
        !!ee.value,
        {
          pinnedOutputIds: k.value,
          focusNodeId: O.value,
          focusPortKey: R.value
        }
      );
      zg(new Set(me.flowEdges.map((Ve) => String(Ve.id)))), Fg(me.flowEdges), S.value = me.flowNodes, E.value = me.flowEdges, u.value++, ce && qe(() => requestAnimationFrame(() => requestAnimationFrame(() => {
        try {
          un($r());
        } catch {
        }
      })));
    }
    let vo = null, cs = !1, ds = !1, Un = null, wr = "";
    const br = X(!1);
    async function yg() {
      try {
        if (!Un) {
          const ve = await Nf("/api/v1/user/me"), me = li(ve.user), Ve = String(me.id || me.email || "");
          if (!Ve) throw new Error("Unable to identify the Workflow editor session.");
          wr = `${Ve}:${n.workflowId}`, await WN(wr), Un = new qN(Ve, n.workflowId, localStorage);
        }
        const ce = await Af(n.workflowId);
        if (c.reset(ce), !br.value) {
          const ve = Un.read(c.doc);
          Un.write(ve), br.value = !0, jN(wr, qn);
          for (const me of ve) qn(me);
        }
        g.value = /* @__PURE__ */ new Map(), p.value = "", wt(ds), ds = !1;
      } catch (ce) {
        p.value = We(ce, "Couldn’t load this Workflow.");
      }
    }
    function fs(ce = !1) {
      return ds ||= ce, vo ? (cs = !0, vo) : (vo = (async () => {
        d.value = !0;
        do
          cs = !1, await yg();
        while (cs);
        d.value = !1, vo = null;
      })(), vo);
    }
    async function wg() {
      try {
        const ve = (await $l()).find((me) => me.id === n.workflowId);
        if (!ve) return;
        ve.title && (o.value = ve.title), (ve.breadcrumb || ve.parent_name) && (i.value = ve.breadcrumb || ve.parent_name || ""), s.value = ve.has_draft_changes === !0;
      } catch {
      }
    }
    Ye(() => {
      wg();
    });
    const qn = FN({
      checkpoint: (ce) => {
        if (!Un) throw new Error("Workflow edits are not ready to save.");
        Un.write(ce);
      },
      engine: c,
      request: async (ce) => {
        const ve = await If(n.workflowId, ce);
        return p.value = "", ve;
      },
      rebuild: wt,
      recover: async (ce) => {
        const ve = We(ce, "Couldn’t save the change.");
        await fs(), p.value = ve;
      }
    });
    GN(qn, () => wr);
    async function wu(ce) {
      await qn.flush() && ce();
    }
    async function kr(ce, ve = !1) {
      if (ee.value) {
        p.value = "Exit run view to edit this Workflow.";
        return;
      }
      if (ce.length) {
        if (!br.value) {
          p.value = "Wait for Workflow edits to finish loading.";
          return;
        }
        try {
          await qn(ce, ve);
        } catch (me) {
          p.value = We(me, "Couldn’t preserve the pending change.");
        }
      }
    }
    async function bu(ce) {
      if (!ee.value && !(ce === "undo" && !c.doc.canUndo) && !(ce === "redo" && !c.doc.canRedo))
        try {
          if (!await qn.flush()) return;
          c.applyResponse(await (ce === "undo" ? By : Vy)(n.workflowId)), wt(), await fs();
        } catch (ve) {
          p.value = We(ve, ce === "undo" ? "Nothing to undo." : "Nothing to redo.");
        }
    }
    let ku = async () => !1;
    const { canvasEl: go, placeItem: _r, placeNote: _u, placeFrame: $u, onDrop: bg, onDragOver: kg } = pT({
      engine: c,
      layoutDir: I,
      apply: kr,
      select: F,
      catalog: C,
      getViewport: pe,
      screenToFlowCoordinate: yr
    }), { onNodeDragStop: _g, runAutoLayout: $g, toggleDir: Eg, fit: Eu } = OT({
      engine: c,
      layoutDir: I,
      viewingRun: ee,
      canvasEl: go,
      apply: kr,
      prepareCanvasAction: () => ku(),
      fitView: un,
      canvasFitOptions: $r
    });
    function xg(ce) {
      const ve = ce.node;
      if (!ve) return;
      D();
      const me = c.doc.nodes[String(ve.id)], Ve = me ? Ze(me.title, me.ref) : String(ve.id), it = Math.round(ve.position.x), Et = Math.round(ve.position.y);
      H.value = `Dragging “${Ve}” · x: ${it}, y: ${Et}`;
      const ft = pe(), Gt = me ? Ut(me) : { width: 268, height: 96 }, Sn = ve.position.x + Gt.width / 2, mo = ve.position.y + Gt.height / 2;
      let cn = null, yo = null;
      const ms = bn(c.doc, I.value);
      for (const [xr, Cr] of Object.entries(ms)) {
        if (xr === String(ve.id)) continue;
        const Sr = c.doc.nodes[xr];
        if (!Sr) continue;
        const Wn = Ut(Sr), wo = Cr.x + Wn.width / 2, Nr = Cr.y + Wn.height / 2;
        cn == null && Math.abs(Sn - wo) <= 10 && (cn = wo * ft.zoom + ft.x), yo == null && Math.abs(mo - Nr) <= 10 && (yo = Nr * ft.zoom + ft.y);
      }
      _.value = { x: cn, y: yo };
    }
    function Cg(ce) {
      H.value = "", _.value = { x: null, y: null }, _g(ce);
    }
    function $r(ce = 250) {
      const ve = go.value?.getBoundingClientRect().width || 0, me = typeof document > "u" ? 1 : Number.parseFloat(getComputedStyle(document.documentElement).zoom || "1") || 1;
      return sv(ce, ve > 0 && ve <= 640 ? 0.04 : 0.14, me);
    }
    const {
      connectStatus: Sg,
      connectMessage: Ng,
      connectXY: Ig,
      connectLineStyle: Tg,
      isValidConnection: Mg,
      onConnect: Er,
      onConnectEnd: Og,
      onCanvasMouseMove: Ag,
      pendingEdge: xu,
      autoMapped: Rg,
      intentRev: Dg,
      dismissPending: Cu,
      acceptPending: Pg,
      openPendingMapper: Lg,
      dismissAutoMapped: Bg,
      openAutoMapped: Vg,
      clearIntentOverlays: ps,
      pruneIntent: zg,
      decorateEdges: Fg
    } = sT({
      engine: c,
      apply: kr,
      select: F,
      layoutDir: I,
      viewingRun: ee
    }), {
      connectionsOpen: Hg,
      connectionSources: Ug,
      connectionTargets: qg,
      connectionEdges: Wg,
      connectionTargetHandle: jg,
      openConnections: Gg,
      closeConnections: Yg,
      createConnection: Xg
    } = RT({
      engine: c,
      revision: u,
      layoutDir: I,
      clearIntentOverlays: ps,
      rememberOverlayInvoker: m,
      restoreOverlayFocusFallback: $,
      onConnect: Er
    }), {
      pendingOverlaySize: Kg,
      pendingAnchor: Zg,
      autoMapAnchored: Jg,
      connectHintPosition: Qg,
      measurePending: em,
      measureAuto: tm
    } = zT({
      engine: c,
      flowNodes: S,
      canvasEl: go,
      findNode: he,
      getViewport: pe,
      revision: u,
      viewportRevision: ct,
      intentRevision: Dg,
      pendingEdge: xu,
      autoMapped: Rg,
      connectXY: Ig,
      rebuild: wt
    }), {
      runsOpen: hs,
      runRows: nm,
      runsLoading: om,
      runsError: rm,
      simOpen: vs,
      simBusy: im,
      simInput: sm,
      simInputKey: am,
      simError: lm,
      simInputValid: um,
      startInputSchema: cm,
      startHasFields: dm,
      canRunSimulate: fm,
      stopRun: pm,
      toggleRuns: hm,
      viewRun: vm,
      openSim: gm,
      closeSim: mm,
      rerunSameInput: ym,
      onSimInput: wm,
      onSimValid: bm,
      runSimulate: km
    } = mT({
      engine: c,
      workflowId: n.workflowId,
      rev: u,
      runState: J,
      viewingRun: ee,
      viewingNodeHeaders: te,
      rebuild: wt,
      clearSelection: Q,
      error: p,
      panelOpen: Y,
      historyOpen: U
    }), {
      openShare: _m,
      toggleHistory: $m,
      closeHistory: Em,
      openAddTrigger: xm,
      closeAddTrigger: Cm,
      openSim: Sm,
      closeRunDialog: Nm,
      toggleRuns: Im,
      closeRuns: Tm
    } = MT({
      workflowId: n.workflowId,
      shareOpen: _e,
      shareHost: Oe,
      historyOpen: U,
      addTriggerOpen: le,
      runsOpen: hs,
      simOpen: vs,
      publishedVersion: xn,
      error: p,
      clearIntentOverlays: ps,
      rememberOverlayInvoker: m,
      restoreOverlayFocusFallback: $,
      openRunDialog: gm,
      closeSim: mm,
      toggleRunsPanel: hm
    }), gs = X(!1);
    function Mm(ce = null) {
      !xn.value || ee.value || (ps(), m(ce), gs.value = !0, U.value = !1, hs.value = !1, vs.value = !1, le.value = !1);
    }
    function Om() {
      gs.value = !1, $();
    }
    const { rootEl: Cn, onKeyDown: Am, focusPaletteSearch: Rm } = gT({
      deleteSelection: ho,
      runHistory: bu,
      paletteOpen: G,
      hasSelection: P,
      clearSelection: Q,
      fit: () => Eu(),
      zoomSelection: () => {
        const ce = tt.value.map((ve) => ve.id);
        ce.length && un({ nodes: ce, padding: 0.4, duration: 200, maxZoom: 1.2 });
      }
    }), {
      paneMenu: Dm,
      onPaneContextMenu: Pm,
      onNodeContextMenu: Lm,
      closePaneMenu: Bm,
      menuAddStep: Vm,
      menuAddNote: zm,
      menuAddFrame: Fm,
      dropPicker: Hm,
      onConnectStart: Um,
      onConnect: qm,
      onConnectEnd: Wm,
      closeDropPicker: jm,
      dropPickerPick: Gm
    } = DT({
      viewingRun: ee,
      paletteOpen: G,
      screenToFlowCoordinate: yr,
      placeItem: _r,
      placeNote: _u,
      placeFrame: $u,
      focusPaletteSearch: Rm,
      onConnect: Er,
      settleConnectHint: Og
    }), Su = yT({
      rootEl: Cn,
      panelOpen: Y,
      paletteOpen: G,
      hasSelection: P,
      viewingRun: ee,
      reframe: () => {
        try {
          un($r(180));
        } catch {
        }
      }
    }), { narrow: Ym, inspectorVisible: Xm, togglePalette: Km, openInspector: Zm, closeInspector: Jm } = Su;
    ku = Su.prepareCanvasAction;
    function Qm(ce) {
      const ve = C.value.find((me) => !me.ref && String(me.kind) === ce);
      Cu(), G.value = !0, ie.value = ve ? `Suggested step: ${ve.title}. Choose it from the palette.` : "Choose the suggested step from the palette.";
    }
    QT({
      workflowId: n.workflowId,
      engine: c,
      catalog: C,
      catalogErrors: L,
      catalogLoading: V,
      load: fs,
      loadPublishedState: as,
      rebuild: wt
    });
    const ey = Sf({
      rootEl: Cn,
      canvasEl: go,
      shareHost: Oe,
      workflowTitle: a,
      workflowFolder: l,
      hasDraftChanges: s,
      runState: J,
      viewingRun: ee,
      onKeyDown: Am,
      paletteOpen: G,
      countLabel: og,
      canUndo: rg,
      canRedo: ig,
      layoutDir: I,
      runsOpen: hs,
      simBusy: im,
      publishedVersion: xn,
      exportBusy: ss,
      historyOpen: U,
      publishBusy: En,
      publishedRunOpen: gs,
      openPublishedRun: Mm,
      closePublishedRun: Om,
      togglePalette: Km,
      runHistory: bu,
      fit: Eu,
      runAutoLayout: $g,
      toggleDir: Eg,
      openConnections: Gg,
      toggleRuns: Im,
      openAddTrigger: xm,
      openShare: _m,
      openSim: Sm,
      exportDefinition: hr,
      toggleHistory: $m,
      doPublish: ls,
      connectionsOpen: Hg,
      connectionSources: Ug,
      connectionTargets: qg,
      connectionEdges: Wg,
      connectionTargetHandle: jg,
      removeEdge: ot,
      closeConnections: Yg,
      createConnection: Xg,
      runRows: nm,
      runsLoading: om,
      runsError: rm,
      viewRun: vm,
      closeRuns: Tm,
      simOpen: vs,
      startInputSchema: cm,
      simInput: sm,
      simInputKey: am,
      startHasFields: dm,
      simInputValid: um,
      simError: lm,
      canRunSimulate: fm,
      closeRunDialog: Nm,
      runSimulate: km,
      onSimInput: wm,
      onSimValid: bm,
      definitionEditSeq: vr,
      closeHistory: Em,
      addTriggerOpen: le,
      closeAddTrigger: Cm,
      shareOpen: _e,
      dropPicker: Hm,
      catalog: C,
      dropPickerPick: Gm,
      closeDropPicker: jm,
      paneMenu: Dm,
      closePaneMenu: Bm,
      menuAddStep: Vm,
      menuAddNote: zm,
      menuAddFrame: Fm,
      stopRun: pm,
      error: p,
      errorView: tg,
      catalogLoading: V,
      catalogErrors: L,
      placeItem: _r,
      placeNote: _u,
      placeFrame: $u,
      onDrop: bg,
      onDragOver: kg,
      onCanvasMouseMove: Ag,
      flowId: mr,
      flowNodes: S,
      flowEdges: E,
      nodeTypes: us,
      edgeTypes: gr,
      connectLineStyle: Tg,
      isValidConnection: Mg,
      onNodeClick: Hn,
      onEdgeClick: $n,
      onPaneClick: an,
      onPaneContextMenu: Pm,
      onNodeContextMenu: Lm,
      onConnectStart: Um,
      onConnect: qm,
      onConnectEnd: Wm,
      onNodeDrag: xg,
      onNodeDragStop: Cg,
      onViewportMove: Uv,
      isEmpty: sg,
      failedNode: Jv,
      failedNodeTitle: Qv,
      failedReason: eg,
      openFailedDetails: ng,
      connectStatus: Sg,
      connectHintPosition: Qg,
      connectMessage: Ng,
      autoMapAnchored: Jg,
      measureAuto: tm,
      openAutoMapped: Vg,
      dismissAutoMapped: Bg,
      pendingEdge: xu,
      pendingAnchor: Zg,
      availableSteps: q,
      pendingOverlaySize: Kg,
      measurePending: em,
      acceptPending: Pg,
      showSuggestedNode: Qm,
      openPendingMapper: Lg,
      dismissPending: Cu,
      loading: d,
      documentReady: br,
      panelOpen: Y,
      hasSelection: P,
      openInspector: Zm,
      narrowEditor: Ym,
      inspectorVisible: Xm,
      closeInspector: Jm,
      selectedNode: we,
      selectedRunStatus: Zv,
      viewingNodeHeaders: te,
      clearSelection: Q,
      rerunSameInput: ym,
      selectedEdge: ae,
      selectedNote: M,
      selectedEdgeUpstream: Wv,
      selectedEdgeDownstream: jv,
      selectedEdgeSourceTitle: Gv,
      selectedEdgeTargetTitle: Yv,
      selectedNodeUpstream: Xv,
      selectedCombineConflict: Kv,
      updateNode: Ne,
      removeSelectedNode: Re,
      updateEdge: Se,
      removeSelectedEdge: Be,
      updateNote: Me,
      removeSelectedNote: dt,
      selectedNodeOutEdges: ag,
      selectedNodeHasPinnedOutput: lg,
      selectedNodePinnedOutput: ug,
      selectedNodeUpstreamTitle: cg,
      selectedNodeUpstreamPinnedOutput: dg,
      togglePinOutput: B,
      select: F,
      portPopoverModel: fg,
      closePortPopover: D,
      portJumpToNode: pg,
      portEditEdge: hg,
      portDisconnectEdge: vg,
      portConnectExisting: gg,
      portInsertStep: mg,
      dragHudText: H,
      dragGuideScreen: _
    });
    return (ce, ve) => (w(), ue(N6, {
      "workflow-id": n.workflowId,
      model: f(ey),
      onBack: ve[0] || (ve[0] = (me) => wu(() => r("back"))),
      onOpenWorkflow: ve[1] || (ve[1] = (me) => wu(() => r("open-workflow", me)))
    }, null, 8, ["workflow-id", "model"]));
  }
}), T6 = { class: "wfp" }, M6 = {
  key: 0,
  class: "wfp-state"
}, O6 = {
  key: 1,
  class: "wfp-state wfp-error",
  role: "alert"
}, A6 = /* @__PURE__ */ Ce({
  __name: "WorkflowPreview",
  props: {
    workflowId: {}
  },
  setup(e) {
    const t = e, n = { wfNode: pt(lh), wfNote: pt(Ch), wfFrame: pt(Sh), wfContainer: pt(Nh) }, r = { "mapping-completeness": pt(Ih) }, o = `wf-preview-${t.workflowId}`, { fitView: i, onNodesInitialized: s } = He(o);
    s(() => {
      i(sv(0));
    });
    const a = ht([]), l = ht([]), c = X(!0), u = X("");
    async function d() {
      c.value = !0, u.value = "";
      try {
        const p = Lh(await Af(t.workflowId)), h = tv(p);
        a.value = h.flowNodes, l.value = h.flowEdges;
      } catch (p) {
        u.value = p instanceof Error ? p.message : "The workflow could not load.";
      } finally {
        c.value = !1;
      }
    }
    return Ie(() => t.workflowId, d, { immediate: !0 }), (p, h) => (w(), N("div", T6, [
      c.value ? (w(), N("div", M6, [
        z(f(re), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        h[0] || (h[0] = ge(" Loading workflow…", -1))
      ])) : u.value ? (w(), N("div", O6, W(u.value), 1)) : (w(), ue(f(nh), {
        key: 2,
        id: o,
        nodes: a.value,
        edges: l.value,
        "node-types": n,
        "edge-types": r,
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
        default: se(() => [
          z(f(dv), {
            "pattern-color": "var(--wf-dot)",
            gap: 20,
            size: 1.2
          })
        ]),
        _: 1
      }, 8, ["nodes", "edges"]))
    ]));
  }
}), R6 = /* @__PURE__ */ Ce({
  __name: "WorkflowBuilder",
  setup(e) {
    const t = wf(), n = oy(), r = X(null), o = X("");
    Ie(
      () => t.value?.route,
      () => {
        r.value = null;
      }
    );
    const i = j(() => r.value ?? t.value?.route ?? ""), s = j(() => i.value.replace(/^\//, "").split("/")), a = j(() => s.value[1] === "return" ? decodeURIComponent(s.value[2] || "") : ""), l = j(() => {
      const y = /^\/?([^/]+)(?:\/return\/[^/]+)?\/?$/.exec(i.value.trim()), b = y ? y[1] : "";
      return b && b !== "/" ? b : "";
    });
    function c(y, b) {
      b !== void 0 ? o.value = b : y || (o.value = ""), r.value = y, n("navigate", { route: y });
    }
    function u() {
      a.value ? n("navigate", { route: a.value }) : c("");
    }
    function d() {
      a.value && n("navigate", { route: a.value });
    }
    const p = X(null), h = j(() => t.value?.mode === "preview");
    return (y, b) => (w(), N("div", {
      ref_key: "rootEl",
      ref: p,
      class: "wf"
    }, [
      h.value && l.value ? (w(), ue(A6, {
        key: 0,
        "workflow-id": l.value
      }, null, 8, ["workflow-id"])) : l.value ? (w(), ue(I6, {
        key: 1,
        "workflow-id": l.value,
        "workflow-title": o.value,
        onBack: u,
        onOpenWorkflow: c,
        onPublished: d
      }, null, 8, ["workflow-id", "workflow-title"])) : (w(), ue(A0, {
        key: 2,
        onOpen: b[0] || (b[0] = (m, $) => c(m, $))
      }))
    ], 512));
  }
}), D6 = {
  install(e) {
    e.use(iy), e.use(sy);
  }
}, yB = {
  rootComponent: R6,
  plugins: [ry, D6]
};
export {
  yB as mountConfig
};
