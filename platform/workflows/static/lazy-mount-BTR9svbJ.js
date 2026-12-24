import { u as wf, b as bf, a as ny, P as oy } from "./wc-runtime-BGqR6wyP.js";
import ry from "primevue/confirmationservice";
import iy from "primevue/toastservice";
import { watch as Ne, onBeforeUnmount as lt, defineComponent as Se, ref as X, nextTick as qe, openBlock as y, createElementBlock as N, normalizeStyle as Ge, renderSlot as je, createCommentVNode as K, computed as j, createElementVNode as v, createVNode as F, unref as f, normalizeClass as Ee, toDisplayString as W, withCtx as se, withModifiers as Ae, Fragment as de, renderList as Te, createTextVNode as ge, onMounted as Ye, withKeys as Je, createBlock as ce, withDirectives as mn, createPropsRestProxy as sy, toRef as De, getCurrentScope as kf, inject as qt, effectScope as _f, provide as tn, getCurrentInstance as co, useAttrs as ml, mergeProps as Lo, Teleport as ay, useSlots as $f, onUnmounted as ly, reactive as yl, onScopeDispose as Gr, resolveDynamicComponent as yn, onBeforeMount as uy, shallowRef as ht, isMemoSame as cy, toValue as Pe, isRef as wl, toRefs as dy, customRef as fy, resolveComponent as Ef, h as Ue, markRaw as pt, readonly as py, watchEffect as xf, normalizeProps as hy, vShow as So, vModelText as Sf, proxyRefs as Cf, createStaticVNode as vy } from "vue";
import { on as ai, api as fo, loadByTagName as Fi } from "@wippy-fe/proxy";
import { v as gy, l as my } from "./cutTitle-6veEhyuz.js";
import at from "primevue/inputtext";
import be from "primevue/button";
import Xe from "primevue/message";
import Nu from "primevue/skeleton";
import en from "primevue/dialog";
import { Icon as re } from "@iconify/vue";
import { p as yy, a as li, s as wy, g as Nf, h as We, i as Bo, b as If, c as Rt, F as Ft, o as zi, d as Tf, k as Vo, e as bl, f as Mf, K as ut, r as by, C as ky, j as ys, l as _y, m as Iu, n as $y, B as Ey } from "./node-policy-DPNYAcJ6.js";
import { n as Ln, s as kl, a as xy, u as Sy, c as Cy, d as Ny, l as _l, b as Iy, e as Tu, f as Of, g as Ty, h as Mu, i as Ou, t as My, j as $l, k as Hi, m as El, o as Oy, p as Au, _ as Ay, q as Ry, r as Dy, v as Py, w as Ly, x as By, y as Vy, z as Fy, A as Af } from "./WorkflowSearchList.vue_vue_type_script_setup_true_lang-B7rBlzlL.js";
import { r as nn, a as xl, b as no, c as Sl, f as Cl, i as zy, s as Hy, d as Uy, e as ws, g as Rf, p as Ru, n as qy, h as Ao, j as oo, k as ui, l as Wy, m as jy, o as Df, q as Gy, t as Du } from "./http-error-7zUgxzVo.js";
import Pf from "primevue/iconfield";
import Lf from "primevue/inputicon";
import Lt from "primevue/select";
import ci from "primevue/selectbutton";
import It from "primevue/progressspinner";
import kt from "primevue/tag";
import Yy from "primevue/fileupload";
import Nl from "primevue/textarea";
import { useConfirm as Bf } from "primevue/useconfirm";
import { useToast as Xy } from "primevue/usetoast";
import { g as Yr, s as Ky, l as Vf, a as Zy, _ as bo, b as Ff, e as Jy, c as Pu } from "./RunPayload.vue_vue_type_script_setup_true_lang-BsWidUjO.js";
import { p as Qy, P as ew, l as zf, g as Hf, a as tw, r as nw } from "./versions-CVLFf3ig.js";
import Uf from "primevue/confirmdialog";
import ow from "primevue/drawer";
import rw from "primevue/toast";
import Lu from "primevue/tab";
import iw from "primevue/tablist";
import sw from "primevue/tabs";
import { _ as Xr } from "./WcMount.vue_vue_type_script_setup_true_lang-CNWT59Oh.js";
import { e as aw } from "./errMsg-CxKGcp1F.js";
import { _ as Il, h as Xn, A as Bu } from "./SchemaEditor.vue_vue_type_script_setup_true_lang-BQkPJmaH.js";
import Fo from "primevue/inputnumber";
import lw from "primevue/panel";
import uw from "primevue/buttongroup";
function ko(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function cw(e, t) {
  return e;
}
function dw(e, t, n) {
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
      meta: cw(ko(i.meta) ? i.meta : {}),
      deleted: Array.isArray(i.deleted) ? i.deleted.map(String) : []
    };
  }
  return null;
}
function fw(e, t) {
  const n = dw(e, t);
  return n && n.event !== "component.meta.changed" ? n : null;
}
function pw(e, t, n, r) {
  const o = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
  function s(c, u) {
    const d = e.value.find(($) => t($) === c), p = i.get(c), h = u?.job_id || p?.state.deletion_job_id || d?.deletion_job_id, w = p ? p.state.deletion_job_id : d?.deleting_at ? d.deletion_job_id : void 0;
    if ((p || d?.deleting_at) && h === w || h && p?.superseded.has(h)) return;
    const b = {
      deleting_at: p?.state.deleting_at || d?.deleting_at || (/* @__PURE__ */ new Date()).toISOString(),
      deletion_job_id: h
    }, m = new Set(p?.superseded);
    for (const $ of [p?.state.deletion_job_id, d?.deletion_job_id])
      $ && $ !== h && m.add($);
    i.set(c, { state: b, superseded: m }), d && (Object.assign(d, b), d.deletion_job = void 0);
  }
  const a = Ne(() => e.value, (c, u = []) => {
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
      const w = u.find((b) => t(b) === t(p));
      p.deletion_job === void 0 && w?.deletion_job_id === p.deletion_job_id && (p.deletion_job = w?.deletion_job);
    }
  }, { immediate: !0 }), l = ai("@message", (c) => {
    const u = fw(c);
    if (!u) return;
    const d = e.value.find((p) => t(p) === u.component_id);
    u.event === "component.deleted" ? (d && !o.has(u.component_id) && r?.(u.component_id), o.add(u.component_id), i.delete(u.component_id), e.value = e.value.filter((p) => t(p) !== u.component_id)) : d && s(u.component_id, { job_id: u.deletion_job_id });
  });
  return lt(() => {
    a(), typeof l == "function" && l();
  }), { acceptDeletion: s };
}
async function Tl(e, t) {
  const n = Ln(t), r = await yy(`/api/v1/workflows/${encodeURIComponent(e)}/labels`, { labels: n }), o = li(r.state), i = Array.isArray(o.labels) ? o.labels : Array.isArray(r.labels) ? r.labels : n;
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
async function Ml(e) {
  const t = await Nf(`/api/v1/workflows/${encodeURIComponent(e)}/export`);
  return hw(t.flow);
}
async function vw(e) {
  let t;
  try {
    t = (await fo.post("/api/v1/workflows/import", { flow: e, bindings: {} })).data;
  } catch (i) {
    const s = wy(i);
    throw s ? new Error(s) : i;
  }
  const n = li(t);
  if (n.success === !1) throw new Error(String(n.error || "import failed"));
  const r = li(n.flow), o = String(r.flow_id || "");
  if (!o) throw new Error("the server did not return a flow id");
  return { flowId: o, title: String(r.title || "Imported Workflow") };
}
function Nr(e) {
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
  return await new Promise((i) => window.setTimeout(i, o)), r() ? (Nr(e?.activeElement ?? null) || (t && Nr(t) && t.focus(), !Nr(e?.activeElement ?? null) && n && Nr(n) && n.focus()), !0) : !1;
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
  const r = xl(n.status), o = n.started_at || n.finished_at || null, i = nn(o, t), s = no(n.status), a = Sl(n), l = kw(n.started_at, n.finished_at);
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
function Sw(e) {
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
const Da = "", Cw = "No label";
function Nw(e) {
  const t = [];
  for (const n of e)
    for (const r of n.labels)
      t.some((o) => kl(o, r)) || t.push(r);
  return t.sort((n, r) => n.localeCompare(r, void 0, { sensitivity: "base" }));
}
function Wf(e, t) {
  const n = t.trim();
  return !n || e.some((r) => kl(r, n)) ? e : [...e, n];
}
function jf(e, t) {
  const n = t.trim();
  return n ? e.filter((r) => !kl(r, n)) : e;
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
  return n.length && r.push({ key: Da, header: Cw, rows: n }), r;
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
  [ze.NODE_ADD]: Le.NODE_ADDED,
  [ze.NODE_UPDATE]: Le.NODE_UPDATED,
  [ze.NODE_REMOVE]: Le.NODE_REMOVED,
  [ze.EDGE_ADD]: Le.EDGE_ADDED,
  [ze.EDGE_UPDATE]: Le.EDGE_UPDATED,
  [ze.EDGE_REMOVE]: Le.EDGE_REMOVED,
  [ze.NOTE_ADD]: Le.NOTE_ADDED,
  [ze.NOTE_UPDATE]: Le.NOTE_UPDATED,
  [ze.NOTE_REMOVE]: Le.NOTE_REMOVED,
  [ze.LAYOUT_SET_POSITION]: Le.LAYOUT_POSITION_SET,
  [ze.LAYOUT_CLEAR_POSITION]: Le.LAYOUT_POSITION_CLEARED,
  [ze.LAYOUT_SET_VIEWPORT]: Le.LAYOUT_VIEWPORT_SET,
  [ze.LAYOUT_SET_DIRECTION]: Le.LAYOUT_DIRECTION_SET,
  [ze.PARAM_SET]: Le.PARAM_SET,
  [ze.LABELS_SET]: Le.LABELS_SET
}, Ol = ["retry_policy", "start_to_close_timeout", "schedule_to_close_timeout"];
function Nt() {
  const e = globalThis.crypto;
  return e && typeof e.randomUUID == "function" ? e.randomUUID() : `id-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}
function di(e) {
  const t = { id: e.id || Nt(), kind: e.kind, title: e.title };
  e.ref && (t.ref = e.ref), e.config && (t.config = e.config);
  for (const n of Ol) e[n] !== void 0 && (t[n] = e[n]);
  return { type: ze.NODE_ADD, body: t };
}
function Yf(e, t) {
  return { type: ze.NODE_UPDATE, body: { id: e, ...t } };
}
function Mw(e) {
  return { type: ze.NODE_REMOVE, body: { id: e } };
}
function fi(e) {
  const t = { id: e.id || Nt(), source_id: e.source_id, target_id: e.target_id };
  return e.source_port && (t.source_port = e.source_port), e.target_port && (t.target_port = e.target_port), e.transform && (t.transform = e.transform), { type: ze.EDGE_ADD, body: t };
}
function pi(e, t) {
  return { type: ze.EDGE_UPDATE, body: { id: e, ...t } };
}
function hi(e) {
  return { type: ze.EDGE_REMOVE, body: { id: e } };
}
function Fu(e) {
  const t = { id: e.id || Nt(), body: e.text };
  return e.kind && (t.kind = e.kind), e.width && (t.width = e.width), e.height && (t.height = e.height), e.color && (t.color = e.color), { type: ze.NOTE_ADD, body: t };
}
function Ow(e, t) {
  const n = { id: e };
  return t.text !== void 0 && (n.body = t.text), t.kind !== void 0 && (n.kind = t.kind), t.width !== void 0 && (n.width = t.width), t.height !== void 0 && (n.height = t.height), t.color !== void 0 && (n.color = t.color), { type: ze.NOTE_UPDATE, body: n };
}
function Aw(e) {
  return { type: ze.NOTE_REMOVE, body: { id: e } };
}
function Bt(e, t, n, r, o) {
  const i = { node_id: e, x: Math.round(t), y: Math.round(n) };
  return Number.isFinite(r) && r && (i.width = Math.round(r)), Number.isFinite(o) && o && (i.height = Math.round(o)), { type: ze.LAYOUT_SET_POSITION, body: i };
}
function Rw(e) {
  return { type: ze.LAYOUT_SET_DIRECTION, body: { direction: e } };
}
const zu = { type: "object", properties: {} };
function Dw() {
  const e = Nt(), t = Nt();
  return [
    di({ id: e, kind: "start", title: "Start", config: { input_schema: zu } }),
    Bt(e, 240, 80),
    di({ id: t, kind: "finish", title: "Finish", config: { output_schema: zu } }),
    Bt(t, 240, 340)
  ];
}
const Pw = 2e3;
function Hu(e) {
  const t = e.margin ?? 8, n = e.gap ?? 4, r = Math.max(0, e.viewportWidth), o = Math.max(0, e.viewportHeight), i = Math.max(0, r - t * 2), s = Math.min(Math.max(0, e.requestedWidth), i), a = e.align === "right" ? e.anchor.right - s : e.anchor.left, l = Math.max(t, Math.min(a, r - t - s)), c = Math.max(0, o - e.anchor.bottom - n - t), u = Math.max(0, e.anchor.top - n - t), d = c < e.requestedMaxHeight && u > c ? "above" : "below", p = d === "above" ? u : c, h = Math.round(Math.min(Math.max(0, e.requestedMaxHeight), p)), w = Math.min(Math.max(0, e.panelHeight ?? h), h), b = d === "above" ? e.anchor.top - n - w : e.anchor.bottom + n, m = e.containingBlockOrigin ?? { left: 0, top: 0 };
  return {
    left: Math.round(l - m.left),
    width: Math.round(s),
    maxHeight: h,
    side: d,
    top: Math.round(b - m.top)
  };
}
const Kn = /* @__PURE__ */ Se({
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
      const $ = b.getBoundingClientRect(), C = n.width === "anchor" ? Math.max(n.minWidth, $.width) : Math.max(n.minWidth, n.width), E = {
        anchor: $,
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
        requestedWidth: C,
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
    Ne(() => n.open, async (b) => {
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
    function w() {
      n.open && s();
    }
    return document.addEventListener("click", p), document.addEventListener("keydown", h, !0), window.addEventListener("resize", w), window.addEventListener("scroll", w, !0), lt(() => {
      d(), document.removeEventListener("click", p), document.removeEventListener("keydown", h, !0), window.removeEventListener("resize", w), window.removeEventListener("scroll", w, !0);
    }), (b, m) => e.open ? (y(), N("div", {
      key: 0,
      ref_key: "panel",
      ref: o,
      class: "anchored-panel",
      style: Ge(i.value)
    }, [
      je(b.$slots, "default")
    ], 4)) : K("", !0);
  }
}), Lw = { class: "kx-head wf-head-unified" }, Bw = { class: "kx-head-icon" }, Vw = { class: "kx-head-text" }, Fw = { class: "wf-head-title-row" }, zw = { class: "kx-head-actions" }, Hw = { class: "wf-view-lbl" }, Uw = {
  key: 0,
  class: "wf-filter-count"
}, qw = { class: "wf-pop-head" }, Ww = { class: "wf-pop-chips" }, jw = ["onClick"], Gw = { class: "wf-pop-sec" }, Yw = { class: "wf-pop-chips wf-pop-chips--scroll" }, Xw = ["onClick"], Kw = {
  key: 0,
  class: "wf-pop-chip-cnt"
}, Zw = {
  key: 0,
  class: "wf-pop-empty"
}, Jw = "Build Workflows from steps, tools, and AI agents. Publish them to use them in Automations, other Workflows, or agents.", Qw = /* @__PURE__ */ Se({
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
    function w(x) {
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
    function C(x) {
      const k = x.toLowerCase();
      return n.selectedLabels.some((B) => B.toLowerCase() === k);
    }
    function E() {
      r("update:statusFilter", null), r("update:selectedLabels", []), c.value = "";
    }
    function g(x) {
      return x.currentTarget instanceof HTMLElement ? x.currentTarget : null;
    }
    return (x, k) => (y(), N("header", Lw, [
      v("div", Bw, [
        F(f(re), {
          icon: "tabler:route",
          "aria-hidden": "true"
        })
      ]),
      v("div", Vw, [
        v("div", Fw, [
          v("h1", {
            class: "kx-title",
            title: Jw
          }, "Workflows"),
          v("span", {
            class: Ee(["kx-count-muted wf-count-badge", { "kx-count--pending": e.totalCount === null }])
          }, W(h.value), 3)
        ])
      ]),
      v("div", zw, [
        F(f(ci), {
          "data-testid": "view-mode",
          class: "kx-seg wf-view-seg",
          "model-value": e.viewMode,
          options: [...o],
          "option-label": "label",
          "option-value": "value",
          "aria-label": "View mode",
          "allow-empty": !1,
          "onUpdate:modelValue": w
        }, {
          option: se(({ option: B }) => [
            F(f(re), {
              icon: B.icon,
              class: "wf-seg-ico",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            v("span", Hw, W(B.label), 1)
          ]),
          _: 1
        }, 8, ["model-value", "options"]),
        F(f(ci), {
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
        F(f(Lt), {
          "data-testid": "group-by-select",
          class: "wf-group-select wf-label-select",
          "model-value": e.groupBy,
          options: [...i],
          "option-label": "compactLabel",
          "option-value": "value",
          "aria-label": "Group workflows by",
          "onUpdate:modelValue": b
        }, null, 8, ["model-value", "options"]),
        F(f(Pf), { class: "kx-search" }, {
          default: se(() => [
            F(f(Lf), null, {
              default: se(() => [
                F(f(re), {
                  icon: "tabler:search",
                  class: "kx-search-ico",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }),
            F(f(at), {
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
        F(f(be), {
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
            F(f(re), {
              icon: "tabler:filter",
              "aria-hidden": "true"
            }),
            k[7] || (k[7] = v("span", { class: "wf-btn-lbl-md" }, "Filter", -1)),
            p.value > 0 ? (y(), N("span", Uw, W(p.value), 1)) : K("", !0)
          ]),
          _: 1
        }, 8, ["severity", "outlined", "aria-expanded"]),
        F(f(be), {
          "data-testid": "create-folder",
          class: "wf-folder-btn",
          severity: "secondary",
          outlined: "",
          title: "Create a new workflow folder",
          "aria-label": "New folder",
          onClick: k[1] || (k[1] = (B) => r("create-folder", g(B)))
        }, {
          default: se(() => [
            F(f(re), {
              icon: "tabler:folder-plus",
              "aria-hidden": "true"
            }),
            k[8] || (k[8] = v("span", { class: "wf-btn-lbl-lg" }, "New folder", -1))
          ]),
          _: 1
        }),
        F(f(be), {
          "data-testid": "import-workflow",
          class: "wf-import-btn",
          severity: "secondary",
          outlined: "",
          title: "Import a Workflow JSON file",
          "aria-label": "Import workflow",
          onClick: k[2] || (k[2] = (B) => r("import", g(B)))
        }, {
          default: se(() => [
            F(f(re), {
              icon: "tabler:file-import",
              "aria-hidden": "true"
            }),
            k[9] || (k[9] = v("span", { class: "wf-btn-lbl-xl" }, "Import", -1))
          ]),
          _: 1
        }),
        F(f(be), {
          "data-testid": "create-workflow",
          onClick: k[3] || (k[3] = (B) => r("create", g(B)))
        }, {
          default: se(() => [
            F(f(re), {
              icon: "tabler:plus",
              "aria-hidden": "true"
            }),
            k[10] || (k[10] = v("span", { class: "wf-btn-lbl-sm" }, "New Workflow", -1))
          ]),
          _: 1
        })
      ]),
      F(Kn, {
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
              p.value > 0 ? (y(), N("button", {
                key: 0,
                type: "button",
                class: "wf-pop-link",
                onClick: E
              }, "Reset")) : K("", !0)
            ]),
            k[12] || (k[12] = v("div", { class: "wf-pop-sec" }, "Status", -1)),
            v("div", Ww, [
              (y(), N(de, null, Te(s, (B) => v("button", {
                key: B.label,
                type: "button",
                class: Ee(["wf-pop-chip", { "is-selected": e.statusFilter === B.value }]),
                onClick: (O) => r("update:statusFilter", B.value)
              }, W(B.label), 11, jw)), 64))
            ]),
            u.value.length ? (y(), N(de, { key: 0 }, [
              v("div", Gw, "Labels (" + W(u.value.length) + ")", 1),
              F(f(at), {
                modelValue: c.value,
                "onUpdate:modelValue": k[4] || (k[4] = (B) => c.value = B),
                class: "wf-pop-input",
                type: "text",
                placeholder: "Search labels…",
                "aria-label": "Search labels"
              }, null, 8, ["modelValue"]),
              v("div", Yw, [
                (y(!0), N(de, null, Te(d.value, (B) => (y(), N("button", {
                  key: B.label,
                  type: "button",
                  class: Ee(["wf-pop-chip", { "is-selected": C(B.label) }]),
                  onClick: (O) => $(B.label)
                }, [
                  v("span", null, W(B.label), 1),
                  B.count > 0 ? (y(), N("span", Kw, W(B.count), 1)) : K("", !0)
                ], 10, Xw))), 128)),
                d.value.length ? K("", !0) : (y(), N("span", Zw, "No matching labels"))
              ])
            ], 64)) : K("", !0)
          ])
        ]),
        _: 1
      }, 8, ["open", "anchor"])
    ]));
  }
}), eb = { key: 0 }, Xf = /* @__PURE__ */ Se({
  __name: "ComponentDeletion",
  props: {
    state: {}
  },
  emits: ["retry"],
  setup(e) {
    const t = e, n = j(() => t.state.deletion_job === null || ["dead", "cancelled"].includes(t.state.deletion_job?.status || ""));
    return (r, o) => e.state.deleting_at ? (y(), N("span", {
      key: 0,
      class: "component-deletion",
      role: "status",
      onClick: o[1] || (o[1] = Ae(() => {
      }, ["stop"])),
      onKeydown: o[2] || (o[2] = Ae(() => {
      }, ["stop"]))
    }, [
      n.value ? (y(), N(de, { key: 0 }, [
        v("span", null, [
          o[3] || (o[3] = ge("Deletion failed", -1)),
          e.state.deletion_job?.last_error ? (y(), N("span", eb, ": " + W(e.state.deletion_job.last_error), 1)) : K("", !0)
        ]),
        F(f(be), {
          label: "Retry deletion",
          severity: "secondary",
          size: "small",
          outlined: "",
          onClick: o[0] || (o[0] = Ae((i) => r.$emit("retry"), ["stop"]))
        })
      ], 64)) : (y(), N(de, { key: 1 }, [
        F(f(It), {
          class: "component-deletion-spinner",
          "aria-label": "Deletion in progress"
        }),
        o[4] || (o[4] = v("span", null, "Deleting…", -1))
      ], 64))
    ], 32)) : K("", !0);
  }
});
function Al(e) {
  return `${(e || "").normalize("NFKD").replace(/[^\w\s-]/g, "").trim().replace(/[\s_]+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "").toLowerCase() || "flow"}.flow.json`;
}
function Ui(e, t) {
  if (typeof document > "u") return;
  const n = new Blob([JSON.stringify(t, null, 2)], { type: "application/json" }), r = URL.createObjectURL(n), o = document.createElement("a");
  o.href = r, o.download = e, document.body.appendChild(o), o.click(), o.remove(), URL.revokeObjectURL(r);
}
const tb = ["viewBox"], nb = ["d"], ob = ["x", "y", "width", "height"], rb = ["x", "y"], ib = ["x", "y"], sb = {
  key: 0,
  points: "7 5 18 12 7 19 7 5",
  fill: "currentColor",
  stroke: "none"
}, ab = {
  key: 6,
  points: "20 6 9 17 4 12"
}, lb = {
  key: 7,
  points: "13 2 3 14 12 14 11 22 21 10 12 10 13 2"
}, ub = ["x", "y"], cb = ["cx", "cy"], db = {
  key: 1,
  class: "wf-dag-empty"
}, Kf = /* @__PURE__ */ Se({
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
      const u = Math.max(1, l.length), d = 14, p = u >= 6 ? 10 : 14, h = Math.min(82, Math.max(46, Math.floor((t.width - d * 2 - p * (u - 1)) / u))), w = 24, b = u * h + (u - 1) * p, m = Math.max(d, (t.width - b) / 2), $ = t.topPad, E = Math.max(w, t.height - $ - 14 - w), g = Math.max(4, Math.floor((h - 24) / 4.8)), x = /* @__PURE__ */ new Map();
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
            const L = Math.min(w + 10, E / Math.max(1, R - 1)), V = L * (R - 1);
            I = $ + (E - V) / 2 + H * L;
          }
          const S = _.l.length > g ? `${_.l.slice(0, g - 1)}…` : _.l;
          k[T] = { id: _.id, k: _.k, label: S, x: D, y: I, w: h, h: w };
        });
      }
      const B = [];
      return s.edges.slice(0, 24).forEach((O, A) => {
        const R = k[O[0]], D = k[O[1]];
        if (!R || !D) return;
        const T = R.x + R.w, H = R.y + R.h / 2, _ = D.x, I = D.y + D.h / 2, S = Math.max(10, Math.abs(_ - T) * 0.48), L = `M ${T.toFixed(1)} ${H.toFixed(1)} C ${(T + S).toFixed(1)} ${H.toFixed(1)}, ${(_ - S).toFixed(1)} ${I.toFixed(1)}, ${_.toFixed(1)} ${I.toFixed(1)}`;
        B.push({ key: `e-${A}`, d: L, branch: O[2] ?? "" });
      }), { nodes: k, edges: B };
    });
    return (s, a) => (y(), N("div", {
      ref_key: "hostEl",
      ref: n,
      class: "wf-dag-wrap"
    }, [
      r.value && i.value.nodes.length ? (y(), N("svg", {
        key: 0,
        class: "wf-dag-svg",
        viewBox: `0 0 ${e.width} ${e.height}`,
        preserveAspectRatio: "xMidYMid meet",
        "aria-hidden": "true"
      }, [
        (y(!0), N(de, null, Te(i.value.edges, (l) => (y(), N("path", {
          key: l.key,
          d: l.d,
          fill: "none",
          class: Ee(["wf-dag-edge", [
            l.branch === "error" && "wf-dag-edge--err",
            l.branch !== "error" && e.runTone === "ok" && "wf-dag-edge--ok"
          ]])
        }, null, 10, nb))), 128)),
        (y(!0), N(de, null, Te(i.value.nodes, (l) => (y(), N("g", {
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
          }, null, 8, ob),
          v("rect", {
            x: l.x + 3,
            y: l.y + 4,
            width: "16",
            height: "16",
            rx: "4",
            class: "wf-dag-node-ico-bg"
          }, null, 8, rb),
          (y(), N("svg", {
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
            l.k === "trigger" ? (y(), N("polygon", sb)) : l.k === "agent" ? (y(), N(de, { key: 1 }, [
              a[0] || (a[0] = v("rect", {
                x: "5",
                y: "7",
                width: "14",
                height: "11",
                rx: "2"
              }, null, -1)),
              a[1] || (a[1] = v("path", { d: "M12 7V4M9 12h.01M15 12h.01" }, null, -1))
            ], 64)) : l.k === "condition" ? (y(), N(de, { key: 2 }, [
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
            ], 64)) : l.k === "tool" ? (y(), N(de, { key: 3 }, [
              a[6] || (a[6] = v("polyline", { points: "16 18 22 12 16 6" }, null, -1)),
              a[7] || (a[7] = v("polyline", { points: "8 6 2 12 8 18" }, null, -1))
            ], 64)) : l.k === "review" ? (y(), N(de, { key: 4 }, [
              a[8] || (a[8] = v("polyline", { points: "22 12 16 12 14 15 10 15 8 12 2 12" }, null, -1)),
              a[9] || (a[9] = v("path", { d: "M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" }, null, -1))
            ], 64)) : l.k === "subflow" ? (y(), N(de, { key: 5 }, [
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
            ], 64)) : l.k === "end" ? (y(), N("polyline", ab)) : (y(), N("polygon", lb))
          ], 8, ib)),
          v("text", {
            x: l.x + 22,
            y: l.y + 15.2,
            class: "wf-dag-node-lbl"
          }, W(l.label), 9, ub),
          e.runTone === "ok" || e.runTone === "error" ? (y(), N("circle", {
            key: 0,
            cx: l.x + l.w - 4,
            cy: l.y + 4,
            r: "2.4",
            class: Ee(["wf-dag-run-dot", e.runTone === "error" ? "wf-dag-run-dot--err" : "wf-dag-run-dot--ok"])
          }, null, 10, cb)) : K("", !0)
        ], 2))), 128))
      ], 8, tb)) : (y(), N("div", db, "No steps yet"))
    ], 512));
  }
}), fb = {
  class: "wf-table-head",
  role: "row"
}, pb = {
  key: 0,
  role: "columnheader"
}, hb = ["onClick", "onKeydown", "onDragover", "onDragleave", "onDrop"], vb = ["title"], gb = { class: "wf-group-count" }, mb = {
  key: 2,
  class: "wf-group-summary"
}, yb = ["aria-label", "onClick"], wb = ["aria-label", "onClick"], bb = ["tabindex", "aria-disabled", "draggable", "onDragstart", "onClick", "onKeydown"], kb = {
  class: "wf-row-main",
  role: "cell"
}, _b = {
  key: 0,
  class: "wf-drag-grip",
  "aria-hidden": "true",
  title: "Drag to another folder"
}, $b = { class: "wf-row-ico" }, Eb = { class: "wf-row-text" }, xb = { class: "wf-title-line" }, Sb = { class: "wf-row-name" }, Cb = ["title"], Nb = ["title", "aria-label", "disabled", "onClick"], Ib = ["aria-label", "disabled", "onClick"], Tb = { key: 0 }, Mb = ["title"], Ob = {
  key: 2,
  class: "wf-row-sub"
}, Ab = {
  key: 0,
  class: "wf-folder-cell",
  role: "cell",
  "data-label": "Folder"
}, Rb = ["title"], Db = { class: "wf-folder-pill-name" }, Pb = {
  key: 1,
  class: "wf-folder-pill wf-folder-pill--uncat"
}, Lb = ["aria-label", "title", "onClick"], Bb = ["title"], Vb = {
  key: 0,
  class: "wf-fs-extra"
}, Fb = {
  key: 1,
  class: "wf-flow-empty"
}, zb = {
  class: "wf-status-cell",
  role: "cell",
  "data-label": "Status"
}, Hb = {
  class: "wf-lastrun",
  role: "cell",
  "data-label": "Last run"
}, Ub = ["title"], qb = {
  key: 1,
  class: "wf-last-run-meta"
}, Wb = {
  class: "wf-row-updated",
  role: "cell",
  "data-label": "Updated"
}, jb = ["aria-label"], Gb = { class: "wf-pop-head" }, Yb = ["title"], Xb = { class: "wf-pop-sec" }, Kb = { class: "wf-pop-chips" }, Zb = ["aria-label", "disabled", "onClick"], Jb = {
  key: 0,
  class: "wf-pop-empty"
}, Qb = {
  key: 0,
  class: "wf-pop-chips wf-pop-chips--scroll"
}, e1 = ["disabled", "onClick"], t1 = ["aria-label"], n1 = { class: "wf-dag-pop-head" }, o1 = { class: "wf-dag-pop-titles" }, r1 = { class: "wf-dag-pop-name" }, i1 = { class: "wf-dag-pop-sub" }, s1 = { class: "wf-dag-pop-canvas" }, a1 = { class: "wf-dag-pop-foot" }, l1 = { class: "wf-dag-pop-meta" }, u1 = ["onClick"], c1 = { class: "wf-menu-grow" }, d1 = ["disabled", "title"], f1 = /* @__PURE__ */ Se({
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
    }), h = j(() => A(a.value)), w = X(null), b = X(null), m = j({
      get: () => w.value !== null,
      set: (Y) => {
        Y || H();
      }
    }), $ = j(() => A(w.value)), C = X(null), E = X(""), g = X(null), x = j({
      get: () => C.value !== null,
      set: (Y) => {
        Y || q();
      }
    }), k = j(() => A(C.value)), B = X(null), O = X(null);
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
      if (G.stopPropagation(), q(), D(), w.value === Y) {
        H();
        return;
      }
      w.value = Y, b.value = G.currentTarget instanceof HTMLElement ? G.currentTarget : null;
    }
    function H() {
      w.value = null, b.value = null;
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
        const U = await Tl(Y, G);
        s("labels-saved", Y, U);
      } catch (U) {
        s("label-error", We(U, "Couldn’t update labels."));
      } finally {
        u.value = "";
      }
    }
    async function S(Y, G) {
      const U = G ?? c.value, le = Ln(Y.labels), _e = Wf(le, U);
      G || (c.value = ""), _e !== le && await I(Y.id, _e);
    }
    async function L(Y, G) {
      await I(Y.id, jf(Ln(Y.labels), G));
    }
    function V(Y, G) {
      if (G.stopPropagation(), D(), H(), C.value === Y) {
        q();
        return;
      }
      C.value = Y, g.value = G.currentTarget instanceof HTMLElement ? G.currentTarget : null;
    }
    function q() {
      C.value = null, g.value = null;
    }
    async function J(Y) {
      q(), E.value = Y.id, s("export-error", "");
      try {
        const G = await Ml(Y.id);
        Ui(Al(Y.title), G);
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
    return (Y, G) => (y(), N(de, null, [
      v("div", {
        class: Ee(["kx-list wf-table", { "wf-table--with-folder": e.showFolderCol }]),
        role: "table",
        "aria-label": "Workflows"
      }, [
        v("div", fb, [
          G[19] || (G[19] = v("span", { role: "columnheader" }, "Workflow & Labels", -1)),
          e.showFolderCol ? (y(), N("span", pb, "Folder")) : K("", !0),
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
        (y(!0), N(de, null, Te(e.items, (U) => (y(), N(de, {
          key: U.key
        }, [
          U.kind === "header" ? (y(), N("div", {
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
            F(f(re), {
              icon: "tabler:chevron-down",
              class: "wf-group-chev",
              "aria-hidden": "true"
            }),
            U.color ? (y(), N("span", {
              key: 0,
              class: Ee(["wf-folder-dot", `wf-dot--${U.color}`]),
              "aria-hidden": "true"
            }, null, 2)) : (y(), ce(f(re), {
              key: 1,
              icon: U.empty ? "tabler:tag-off" : "tabler:tag",
              "aria-hidden": "true"
            }, null, 8, ["icon"])),
            v("span", {
              class: "wf-group-title",
              title: U.header
            }, W(U.header), 9, vb),
            v("span", gb, W(U.count), 1),
            U.summary ? (y(), N("span", mb, W(U.summary), 1)) : K("", !0),
            U.editable && U.folderId ? (y(), N("span", {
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
                F(f(re), {
                  icon: "tabler:pencil",
                  "aria-hidden": "true"
                }),
                G[25] || (G[25] = v("span", null, "Rename", -1))
              ], 8, yb),
              v("button", {
                type: "button",
                class: "wf-group-act-btn wf-group-act-btn--danger",
                "aria-label": `Delete ${U.header}`,
                title: "Delete folder (keeps workflows)",
                onClick: (le) => s("delete-folder", U.folderId)
              }, [
                F(f(re), {
                  icon: "tabler:trash",
                  "aria-hidden": "true"
                })
              ], 8, wb)
            ])) : K("", !0)
          ], 42, hb)) : (y(), N("div", {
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
            v("span", kb, [
              e.draggable ? (y(), N("span", _b, [
                F(f(re), { icon: "tabler:grip-vertical" })
              ])) : K("", !0),
              v("span", $b, [
                F(f(re), {
                  icon: "tabler:route",
                  "aria-hidden": "true"
                })
              ]),
              v("span", Eb, [
                v("span", xb, [
                  mn((y(), N("span", Sb, [
                    ge(W(U.row.title), 1)
                  ])), [
                    [f(gy)]
                  ]),
                  v("span", {
                    class: "wf-labels-cell",
                    role: "group",
                    "aria-label": "Labels",
                    onClick: G[1] || (G[1] = Ae(() => {
                    }, ["stop"]))
                  }, [
                    (y(!0), N(de, null, Te(U.row.labels, (le, _e) => (y(), N("span", {
                      key: le,
                      class: Ee(["wf-label-chip", _e >= 2 && "wf-label-chip--overflow"])
                    }, [
                      v("span", {
                        class: "wf-label-chip-text",
                        title: le
                      }, W(le), 9, Cb)
                    ], 2))), 128)),
                    U.row.labels.length > 2 ? (y(), N("button", {
                      key: 0,
                      type: "button",
                      class: "wf-label-more",
                      title: te(U.row.labels),
                      "aria-label": `Manage all ${U.row.labels.length} labels for ${U.row.title}`,
                      disabled: !!U.row.deleting_at || u.value === U.row.id,
                      onClick: Ae((le) => R(U.row.id, le), ["stop"])
                    }, "+" + W(U.row.labels.length - 2), 9, Nb)) : (y(), N("button", {
                      key: 1,
                      type: "button",
                      class: Ee(["wf-label-add-inline", { "wf-label-add-inline--empty": !U.row.labels.length }]),
                      "aria-label": `Manage labels for ${U.row.title}`,
                      disabled: !!U.row.deleting_at || u.value === U.row.id,
                      onClick: Ae((le) => R(U.row.id, le), ["stop"])
                    }, [
                      F(f(re), {
                        icon: "tabler:plus",
                        "aria-hidden": "true"
                      }),
                      U.row.labels.length ? K("", !0) : (y(), N("span", Tb, "Label"))
                    ], 10, Ib))
                  ])
                ]),
                U.row.deleting_at ? (y(), ce(Xf, {
                  key: 0,
                  state: U.row,
                  inline: ""
                }, null, 8, ["state"])) : U.row.description ? (y(), N("span", {
                  key: 1,
                  class: "wf-row-sub",
                  title: U.row.description
                }, W(U.row.description), 9, Mb)) : U.row.subline ? (y(), N("span", Ob, W(U.row.subline), 1)) : K("", !0)
              ])
            ]),
            e.showFolderCol ? (y(), N("span", Ab, [
              U.row.groupName ? (y(), N("span", {
                key: 0,
                class: "wf-folder-pill",
                title: U.row.groupName
              }, [
                v("span", {
                  class: Ee(["wf-folder-dot", `wf-dot--${U.row.groupColor}`]),
                  "aria-hidden": "true"
                }, null, 2),
                v("span", Db, W(U.row.groupName), 1)
              ], 8, Rb)) : (y(), N("span", Pb, "Uncategorized"))
            ])) : K("", !0),
            v("span", {
              class: "wf-flow-cell",
              role: "cell",
              "data-label": "Flow",
              onClick: G[2] || (G[2] = Ae(() => {
              }, ["stop"]))
            }, [
              U.row.preview && U.row.preview.nodes.length ? (y(), N("button", {
                key: 0,
                type: "button",
                class: Ee(["wf-flow-strip", { "is-active": w.value === U.row.id }]),
                "aria-label": `Preview workflow graph for ${U.row.title}`,
                title: `Preview ${U.row.preview.n} steps`,
                onClick: Ae((le) => T(U.row.id, le), ["stop"])
              }, [
                (y(!0), N(de, null, Te(U.row.preview.nodes.slice(0, 5), (le, _e) => (y(), N(de, {
                  key: le.id
                }, [
                  _e > 0 ? (y(), ce(f(re), {
                    key: 0,
                    icon: "tabler:arrow-narrow-right",
                    class: "wf-fs-arrow",
                    "aria-hidden": "true"
                  })) : K("", !0),
                  v("span", {
                    class: Ee(["wf-fs-node", `wf-fs--${le.k}`]),
                    title: le.l
                  }, [
                    F(f(re), {
                      icon: o(le.k),
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ], 10, Bb)
                ], 64))), 128)),
                U.row.preview.n > 5 ? (y(), N("span", Vb, "+" + W(U.row.preview.n - 5), 1)) : K("", !0)
              ], 10, Lb)) : (y(), N("span", Fb, W(U.row.steps > 0 ? `${U.row.steps} steps` : "Empty draft"), 1))
            ]),
            v("span", zb, [
              F(f(kt), {
                class: "wf-status-tag",
                severity: n(U.row.status.tone),
                title: U.row.status.hasDraft && U.row.status.published ? "Published, with unpublished draft edits" : U.row.status.published ? "Published" : "Not published yet"
              }, {
                default: se(() => [
                  U.row.status.hasDraft && U.row.status.published ? (y(), ce(f(re), {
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
            v("span", Hb, [
              F(f(kt), {
                class: "wf-last-run-tag",
                severity: r(U.row),
                title: U.row.lastRun.title
              }, {
                default: se(() => [
                  U.row.lastRun.present && U.row.lastRun.tone === "pending" ? (y(), ce(f(It), {
                    key: 0,
                    class: "wf-status-spinner",
                    "stroke-width": "4",
                    "aria-label": "Run in progress"
                  })) : (y(), ce(f(re), {
                    key: 1,
                    icon: U.row.lastRun.icon,
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])),
                  v("span", null, W(U.row.lastRun.label), 1)
                ]),
                _: 2
              }, 1032, ["severity", "title"]),
              U.row.lastRun.cause ? (y(), N("span", {
                key: 0,
                class: "wf-last-run-cause",
                title: U.row.lastRun.cause
              }, W(U.row.lastRun.cause), 9, Ub)) : U.row.lastRun.duration || U.row.runs > 0 ? (y(), N("span", qb, W([U.row.lastRun.duration, U.row.runs > 0 ? `${U.row.runs} run${U.row.runs === 1 ? "" : "s"}` : ""].filter(Boolean).join(" · ")), 1)) : K("", !0)
            ]),
            v("span", Wb, W(U.row.updated), 1),
            v("span", {
              class: "wf-row-actions",
              role: "cell",
              onClick: G[3] || (G[3] = Ae(() => {
              }, ["stop"]))
            }, [
              F(f(be), {
                class: Ee(["wf-row-menu-btn", C.value === U.row.id && "is-open"]),
                disabled: !!U.row.deleting_at,
                text: "",
                rounded: "",
                severity: "secondary",
                "aria-label": `Actions for ${U.row.title}`,
                "aria-expanded": C.value === U.row.id,
                onClick: Ae((le) => V(U.row.id, le), ["stop"])
              }, {
                default: se(() => [
                  F(f(re), {
                    icon: "tabler:dots-vertical",
                    "aria-hidden": "true"
                  })
                ]),
                _: 1
              }, 8, ["disabled", "class", "aria-label", "aria-expanded", "onClick"])
            ])
          ], 42, bb))
        ], 64))), 128))
      ], 2),
      F(Kn, {
        open: p.value,
        "onUpdate:open": G[7] || (G[7] = (U) => p.value = U),
        anchor: l.value,
        align: "left",
        width: 310
      }, {
        default: se(() => [
          h.value ? (y(), N("div", {
            key: 0,
            class: "wf-popover",
            role: "dialog",
            "aria-label": `Labels for ${h.value.title}`,
            onClick: G[6] || (G[6] = Ae(() => {
            }, ["stop"]))
          }, [
            v("div", Gb, [
              v("span", {
                class: "wf-pop-title",
                title: h.value.title
              }, W(h.value.title), 9, Yb),
              v("button", {
                type: "button",
                class: "wf-pop-close",
                "aria-label": "Close labels",
                onClick: D
              }, "×")
            ]),
            v("div", Xb, "Assigned (" + W(h.value.labels.length) + ")", 1),
            v("div", Kb, [
              (y(!0), N(de, null, Te(h.value.labels, (U) => (y(), N("span", {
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
                }, "×", 8, Zb)
              ]))), 128)),
              h.value.labels.length ? K("", !0) : (y(), N("span", Jb, "No labels assigned"))
            ]),
            G[26] || (G[26] = v("div", { class: "wf-pop-sec" }, "Add label", -1)),
            F(f(at), {
              ref_key: "labelInputRef",
              ref: d,
              modelValue: c.value,
              "onUpdate:modelValue": G[4] || (G[4] = (U) => c.value = U),
              class: "wf-pop-input",
              type: "text",
              placeholder: "Type label and press Enter…",
              "aria-label": `Add a label to ${h.value.title}`,
              onKeydown: [
                G[5] || (G[5] = Je(Ae((U) => S(h.value), ["stop", "prevent"]), ["enter"])),
                Je(Ae(D, ["stop"]), ["escape"])
              ]
            }, null, 8, ["modelValue", "aria-label", "onKeydown"]),
            _.value.length ? (y(), N("div", Qb, [
              (y(!0), N(de, null, Te(_.value, (U) => (y(), N("button", {
                key: U,
                type: "button",
                class: "wf-pop-chip",
                disabled: u.value === h.value.id,
                onClick: (le) => S(h.value, U)
              }, "+ " + W(U), 9, e1))), 128))
            ])) : K("", !0)
          ], 8, jb)) : K("", !0)
        ]),
        _: 1
      }, 8, ["open", "anchor"]),
      F(Kn, {
        open: m.value,
        "onUpdate:open": G[10] || (G[10] = (U) => m.value = U),
        anchor: b.value,
        align: "left",
        width: 380
      }, {
        default: se(() => [
          $.value ? (y(), N("div", {
            key: 0,
            class: "wf-dag-popover",
            role: "dialog",
            "aria-label": `Graph preview for ${$.value.title}`,
            onClick: G[9] || (G[9] = Ae(() => {
            }, ["stop"]))
          }, [
            v("div", n1, [
              v("div", o1, [
                v("div", r1, W($.value.title), 1),
                v("div", i1, W($.value.preview ? `${$.value.preview.n} steps · ${$.value.preview.e} connections` : $.value.subline), 1)
              ]),
              v("button", {
                type: "button",
                class: "wf-pop-close",
                "aria-label": "Close preview",
                onClick: H
              }, "×")
            ]),
            v("div", s1, [
              F(Kf, {
                preview: $.value.preview,
                width: 380,
                height: 164,
                "top-pad": 18,
                "run-tone": $.value.lastRun.present ? $.value.lastRun.tone : ""
              }, null, 8, ["preview", "run-tone"])
            ]),
            v("div", a1, [
              v("span", l1, W($.value.lastRun.title), 1),
              F(f(be), {
                size: "small",
                severity: "secondary",
                outlined: "",
                onClick: G[8] || (G[8] = (U) => {
                  H(), s("open", $.value.id);
                })
              }, {
                default: se(() => [
                  G[27] || (G[27] = v("span", null, "Open in Builder", -1)),
                  F(f(re), {
                    icon: "tabler:arrow-right",
                    "aria-hidden": "true"
                  })
                ]),
                _: 1
              })
            ])
          ], 8, t1)) : K("", !0)
        ]),
        _: 1
      }, 8, ["open", "anchor"]),
      F(Kn, {
        open: x.value,
        "onUpdate:open": G[18] || (G[18] = (U) => x.value = U),
        anchor: g.value,
        align: "right",
        width: 216
      }, {
        default: se(() => [
          k.value ? (y(), N("div", {
            key: 0,
            class: "wf-row-menu",
            role: "menu",
            "aria-label": "Workflow actions",
            onClick: G[17] || (G[17] = Ae(() => {
            }, ["stop"]))
          }, [
            e.folders.length ? (y(), N(de, { key: 0 }, [
              G[30] || (G[30] = v("div", { class: "wf-row-menu-sec" }, "Move to folder", -1)),
              (y(!0), N(de, null, Te(e.folders, (U) => (y(), N("button", {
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
                v("span", c1, W(U.name), 1),
                k.value.groupId === U.id ? (y(), ce(f(re), {
                  key: 0,
                  icon: "tabler:check",
                  class: "wf-menu-check",
                  "aria-hidden": "true"
                })) : K("", !0)
              ], 8, u1))), 128)),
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
                k.value.groupId ? K("", !0) : (y(), ce(f(re), {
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
            k.value.preview && k.value.preview.nodes.length ? (y(), N("button", {
              key: 1,
              type: "button",
              class: "wf-row-menu-item",
              role: "menuitem",
              onClick: G[12] || (G[12] = (U) => T(k.value.id, { currentTarget: g.value, stopPropagation() {
              } }))
            }, [
              F(f(re), {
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
              F(f(re), {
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
              F(f(re), {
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
              F(f(re), {
                icon: "tabler:download",
                "aria-hidden": "true"
              }),
              v("span", null, W(E.value === k.value.id ? "Exporting…" : "Export"), 1)
            ], 8, d1),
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
              F(f(re), {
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
}), p1 = { class: "wf-cards-root" }, h1 = ["onClick", "onKeydown", "onDragover", "onDragleave", "onDrop"], v1 = ["title"], g1 = { class: "wf-group-count" }, m1 = { class: "wf-group-summary" }, y1 = ["aria-label", "onClick"], w1 = ["aria-label", "onClick"], b1 = {
  key: 1,
  class: "wf-cards-grid"
}, k1 = ["draggable", "onDragstart", "onClick"], _1 = { class: "wf-card-canvas" }, $1 = { class: "wf-card-canvas-badges" }, E1 = {
  key: 0,
  class: "wf-canvas-badge"
}, x1 = {
  key: 1,
  class: "wf-canvas-badge"
}, S1 = { class: "wf-canvas-badge" }, C1 = { class: "wf-card-body" }, N1 = { class: "wf-card-title-row" }, I1 = ["title"], T1 = ["title"], M1 = {
  key: 2,
  class: "wf-card-desc"
}, O1 = ["title"], A1 = ["title", "disabled", "onClick"], R1 = ["disabled", "onClick"], D1 = { key: 0 }, P1 = ["title"], L1 = {
  key: 0,
  class: "wf-card-runs-cnt"
}, B1 = ["aria-label"], V1 = { class: "wf-pop-head" }, F1 = { class: "wf-pop-title" }, z1 = { class: "wf-pop-sec" }, H1 = { class: "wf-pop-chips" }, U1 = ["onClick"], q1 = {
  key: 0,
  class: "wf-pop-empty"
}, W1 = {
  key: 0,
  class: "wf-pop-chips wf-pop-chips--scroll"
}, j1 = ["onClick"], G1 = ["onClick"], Y1 = { class: "wf-menu-grow" }, X1 = ["disabled"], K1 = /* @__PURE__ */ Se({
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
    const r = e, o = t, i = X(null), s = X(null), a = X(""), l = X(""), c = X(null), u = j({
      get: () => i.value !== null,
      set: (S) => {
        S || (i.value = null, s.value = null);
      }
    }), d = X(null), p = X(null), h = X(""), w = j({
      get: () => d.value !== null,
      set: (S) => {
        S || (d.value = null, p.value = null);
      }
    }), b = X(null), m = X(null);
    function $(S) {
      if (!S) return null;
      for (const L of r.sections) {
        const V = L.rows.find((q) => q.id === S);
        if (V) return V;
      }
      return null;
    }
    const C = j(() => $(i.value)), E = j(() => $(d.value)), g = j(() => {
      const S = C.value;
      if (!S) return [];
      const L = new Set(S.labels.map((q) => q.toLowerCase())), V = a.value.trim().toLowerCase();
      return r.allLabels.filter((q) => !L.has(q.toLowerCase()) && (!V || q.toLowerCase().includes(V))).slice(0, 14);
    });
    function x(S) {
      if (!S.rows.length) return "Empty — drop workflows here";
      const L = S.rows.filter((q) => q.status.published).length, V = S.rows.length - L;
      return [L > 0 ? `${L} published` : "", V > 0 ? `${V} draft` : ""].filter(Boolean).join(" · ");
    }
    function k(S, L) {
      if (L.stopPropagation(), d.value = null, i.value === S) {
        i.value = null;
        return;
      }
      i.value = S, s.value = L.currentTarget instanceof HTMLElement ? L.currentTarget : null, a.value = "", qe(() => {
        const V = c.value?.$el;
        V instanceof HTMLInputElement && V.focus();
      });
    }
    async function B(S, L) {
      l.value = S, o("label-error", "");
      try {
        const V = await Tl(S, L);
        o("labels-saved", S, V);
      } catch (V) {
        o("label-error", We(V, "Couldn’t update labels."));
      } finally {
        l.value = "";
      }
    }
    async function O(S, L) {
      const V = L ?? a.value, q = Ln(S.labels), J = Wf(q, V);
      L || (a.value = ""), J !== q && await B(S.id, J);
    }
    async function A(S, L) {
      await B(S.id, jf(Ln(S.labels), L));
    }
    function R(S, L) {
      if (L.stopPropagation(), i.value = null, d.value === S) {
        d.value = null;
        return;
      }
      d.value = S, p.value = L.currentTarget instanceof HTMLElement ? L.currentTarget : null;
    }
    async function D(S) {
      d.value = null, h.value = S.id, o("export-error", "");
      try {
        const L = await Ml(S.id);
        Ui(Al(S.title), L);
      } catch (L) {
        o("export-error", We(L, "Couldn’t export this Workflow."));
      } finally {
        h.value = "";
      }
    }
    function T(S, L) {
      r.draggable && (b.value = S, L.dataTransfer?.setData("text/plain", S));
    }
    function H() {
      b.value = null, m.value = null;
    }
    function _(S, L) {
      !r.draggable || !b.value || (L.preventDefault(), m.value = S);
    }
    function I(S, L) {
      if (!r.draggable || S === void 0) return;
      L.preventDefault();
      const V = b.value || L.dataTransfer?.getData("text/plain") || "";
      b.value = null, m.value = null, V && o("move-to-folder", V, S);
    }
    return (S, L) => (y(), N(de, null, [
      v("div", p1, [
        (y(!0), N(de, null, Te(e.sections, (V) => (y(), N("section", {
          key: V.key,
          class: "wf-cards-section"
        }, [
          e.showHeaders ? (y(), N("div", {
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
            F(f(re), {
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
            }, W(V.header), 9, v1),
            v("span", g1, W(V.rows.length), 1),
            v("span", m1, W(x(V)), 1),
            V.editable && V.folderId ? (y(), N("span", {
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
                F(f(re), {
                  icon: "tabler:pencil",
                  "aria-hidden": "true"
                }),
                L[15] || (L[15] = v("span", null, "Rename", -1))
              ], 8, y1),
              v("button", {
                type: "button",
                class: "wf-group-act-btn wf-group-act-btn--danger",
                "aria-label": `Delete ${V.header}`,
                onClick: (q) => o("delete-folder", V.folderId)
              }, [
                F(f(re), {
                  icon: "tabler:trash",
                  "aria-hidden": "true"
                })
              ], 8, w1)
            ])) : K("", !0)
          ], 42, h1)) : K("", !0),
          e.collapsedKeys.has(V.key) ? K("", !0) : (y(), N("div", b1, [
            (y(!0), N(de, null, Te(V.rows, (q) => (y(), N("article", {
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
              v("div", _1, [
                v("div", $1, [
                  q.groupName && !e.showHeaders ? (y(), N("span", E1, [
                    v("span", {
                      class: Ee(["wf-folder-dot", `wf-dot--${q.groupColor}`]),
                      "aria-hidden": "true"
                    }, null, 2),
                    v("span", null, W(q.groupName), 1)
                  ])) : (y(), N("span", x1, W(q.updated), 1)),
                  v("span", S1, W(q.steps) + " step" + W(q.steps === 1 ? "" : "s"), 1)
                ]),
                F(Kf, {
                  preview: q.preview,
                  width: 420,
                  height: 132,
                  "top-pad": 32,
                  lazy: "",
                  "run-tone": q.lastRun.present ? q.lastRun.tone : ""
                }, null, 8, ["preview", "run-tone"])
              ]),
              v("div", C1, [
                v("div", N1, [
                  v("span", {
                    class: "wf-card-title",
                    title: q.title
                  }, W(q.title), 9, I1),
                  F(f(kt), {
                    class: "wf-status-tag",
                    severity: n(q.status.tone)
                  }, {
                    default: se(() => [
                      q.status.hasDraft && q.status.published ? (y(), ce(f(re), {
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
                q.deleting_at ? (y(), ce(Xf, {
                  key: 0,
                  state: q,
                  inline: ""
                }, null, 8, ["state"])) : q.description ? (y(), N("p", {
                  key: 1,
                  class: "wf-card-desc",
                  title: q.description
                }, W(q.description), 9, T1)) : q.subline ? (y(), N("p", M1, W(q.subline), 1)) : K("", !0),
                v("div", {
                  class: "wf-labels-cell wf-card-tags",
                  onClick: L[1] || (L[1] = Ae(() => {
                  }, ["stop"]))
                }, [
                  (y(!0), N(de, null, Te(q.labels, (J, ie) => (y(), N("span", {
                    key: J,
                    class: Ee(["wf-label-chip", ie >= 2 && "wf-label-chip--overflow"])
                  }, [
                    v("span", {
                      class: "wf-label-chip-text",
                      title: J
                    }, W(J), 9, O1)
                  ], 2))), 128)),
                  q.labels.length > 2 ? (y(), N("button", {
                    key: 0,
                    type: "button",
                    class: "wf-label-more",
                    title: q.labels.slice(2).join(", "),
                    disabled: !!q.deleting_at || l.value === q.id,
                    onClick: Ae((J) => k(q.id, J), ["stop"])
                  }, "+" + W(q.labels.length - 2), 9, A1)) : (y(), N("button", {
                    key: 1,
                    type: "button",
                    class: Ee(["wf-label-add-inline", { "wf-label-add-inline--empty": !q.labels.length }]),
                    disabled: !!q.deleting_at || l.value === q.id,
                    onClick: Ae((J) => k(q.id, J), ["stop"])
                  }, [
                    F(f(re), {
                      icon: "tabler:plus",
                      "aria-hidden": "true"
                    }),
                    q.labels.length ? K("", !0) : (y(), N("span", D1, "Label"))
                  ], 10, R1))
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
                  F(f(re), {
                    icon: q.lastRun.icon,
                    "aria-hidden": "true"
                  }, null, 8, ["icon"]),
                  v("span", null, W(q.lastRun.label), 1),
                  q.runs > 0 ? (y(), N("span", L1, "· " + W(q.runs) + " run" + W(q.runs === 1 ? "" : "s"), 1)) : K("", !0)
                ], 10, P1),
                F(f(be), {
                  class: "wf-row-menu-btn",
                  disabled: !!q.deleting_at,
                  text: "",
                  rounded: "",
                  severity: "secondary",
                  "aria-label": `Actions for ${q.title}`,
                  onClick: Ae((J) => R(q.id, J), ["stop"])
                }, {
                  default: se(() => [
                    F(f(re), {
                      icon: "tabler:dots-vertical",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }, 8, ["disabled", "aria-label", "onClick"])
              ])
            ], 42, k1))), 128))
          ]))
        ]))), 128))
      ]),
      F(Kn, {
        open: u.value,
        "onUpdate:open": L[8] || (L[8] = (V) => u.value = V),
        anchor: s.value,
        align: "left",
        width: 310
      }, {
        default: se(() => [
          C.value ? (y(), N("div", {
            key: 0,
            class: "wf-popover",
            role: "dialog",
            "aria-label": `Labels for ${C.value.title}`,
            onClick: L[7] || (L[7] = Ae(() => {
            }, ["stop"]))
          }, [
            v("div", V1, [
              v("span", F1, W(C.value.title), 1),
              v("button", {
                type: "button",
                class: "wf-pop-close",
                "aria-label": "Close labels",
                onClick: L[3] || (L[3] = (V) => u.value = !1)
              }, "×")
            ]),
            v("div", z1, "Assigned (" + W(C.value.labels.length) + ")", 1),
            v("div", H1, [
              (y(!0), N(de, null, Te(C.value.labels, (V) => (y(), N("span", {
                key: V,
                class: "wf-pop-chip is-selected"
              }, [
                v("span", null, W(V), 1),
                v("button", {
                  type: "button",
                  class: "wf-pop-chip-rm",
                  onClick: (q) => A(C.value, V)
                }, "×", 8, U1)
              ]))), 128)),
              C.value.labels.length ? K("", !0) : (y(), N("span", q1, "No labels assigned"))
            ]),
            L[16] || (L[16] = v("div", { class: "wf-pop-sec" }, "Add label", -1)),
            F(f(at), {
              ref_key: "labelInputRef",
              ref: c,
              modelValue: a.value,
              "onUpdate:modelValue": L[4] || (L[4] = (V) => a.value = V),
              class: "wf-pop-input",
              type: "text",
              placeholder: "Type label and press Enter…",
              onKeydown: [
                L[5] || (L[5] = Je(Ae((V) => O(C.value), ["stop", "prevent"]), ["enter"])),
                L[6] || (L[6] = Je(Ae((V) => u.value = !1, ["stop"]), ["escape"]))
              ]
            }, null, 8, ["modelValue"]),
            g.value.length ? (y(), N("div", W1, [
              (y(!0), N(de, null, Te(g.value, (V) => (y(), N("button", {
                key: V,
                type: "button",
                class: "wf-pop-chip",
                onClick: (q) => O(C.value, V)
              }, "+ " + W(V), 9, j1))), 128))
            ])) : K("", !0)
          ], 8, B1)) : K("", !0)
        ]),
        _: 1
      }, 8, ["open", "anchor"]),
      F(Kn, {
        open: w.value,
        "onUpdate:open": L[14] || (L[14] = (V) => w.value = V),
        anchor: p.value,
        align: "right",
        width: 216
      }, {
        default: se(() => [
          E.value ? (y(), N("div", {
            key: 0,
            class: "wf-row-menu",
            role: "menu",
            "aria-label": "Workflow actions",
            onClick: L[13] || (L[13] = Ae(() => {
            }, ["stop"]))
          }, [
            e.folders.length ? (y(), N(de, { key: 0 }, [
              L[19] || (L[19] = v("div", { class: "wf-row-menu-sec" }, "Move to folder", -1)),
              (y(!0), N(de, null, Te(e.folders, (V) => (y(), N("button", {
                key: V.id,
                type: "button",
                class: "wf-row-menu-item",
                role: "menuitem",
                onClick: (q) => {
                  o("move-to-folder", E.value.id, V.id), w.value = !1;
                }
              }, [
                v("span", {
                  class: Ee(["wf-folder-dot", `wf-dot--${V.color}`]),
                  "aria-hidden": "true"
                }, null, 2),
                v("span", Y1, W(V.name), 1),
                E.value.groupId === V.id ? (y(), ce(f(re), {
                  key: 0,
                  icon: "tabler:check",
                  class: "wf-menu-check",
                  "aria-hidden": "true"
                })) : K("", !0)
              ], 8, G1))), 128)),
              v("button", {
                type: "button",
                class: "wf-row-menu-item",
                role: "menuitem",
                onClick: L[9] || (L[9] = (V) => {
                  o("move-to-folder", E.value.id, null), w.value = !1;
                })
              }, [
                L[17] || (L[17] = v("span", {
                  class: "wf-folder-dot wf-dot--slate",
                  "aria-hidden": "true"
                }, null, -1)),
                L[18] || (L[18] = v("span", { class: "wf-menu-grow" }, "Uncategorized", -1)),
                E.value.groupId ? K("", !0) : (y(), ce(f(re), {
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
                o("share", E.value, p.value), w.value = !1;
              })
            }, [
              F(f(re), {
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
              F(f(re), {
                icon: "tabler:download",
                "aria-hidden": "true"
              }),
              v("span", null, W(h.value === E.value.id ? "Exporting…" : "Export"), 1)
            ], 8, X1),
            L[24] || (L[24] = v("div", {
              class: "wf-row-menu-sep",
              role: "separator"
            }, null, -1)),
            v("button", {
              type: "button",
              class: "wf-row-menu-item wf-row-menu-item--danger",
              role: "menuitem",
              onClick: L[12] || (L[12] = (V) => {
                o("ask-delete", E.value, p.value), w.value = !1;
              })
            }, [
              F(f(re), {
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
}), Z1 = { class: "kx-modal-head-icon" }, J1 = { class: "kx-modal-body" }, Q1 = { class: "kx-field" }, e0 = { class: "kx-field" }, t0 = /* @__PURE__ */ Se({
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
    Ne(() => n.open, (h) => {
      h && (o.value = "", s.value = "", a.value?.clear());
    });
    function u(h) {
      h || r("close");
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
    async function p() {
      if (i.value) return;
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
      i.value = !0, s.value = "";
      try {
        const { flowId: b } = await vw(w);
        r("open", b);
      } catch (b) {
        s.value = We(b, "Couldn’t import this Workflow.");
      } finally {
        i.value = !1;
      }
    }
    return (h, w) => (y(), ce(f(en), {
      visible: e.open,
      modal: !0,
      "dismissable-mask": !0,
      class: "kx-modal",
      pt: c,
      "aria-label": "Import Workflow",
      "onUpdate:visible": u
    }, {
      header: se(() => [
        v("span", Z1, [
          F(f(re), {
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
      footer: se(() => [
        F(f(be), {
          severity: "secondary",
          text: "",
          onClick: w[1] || (w[1] = (b) => r("close"))
        }, {
          default: se(() => [...w[4] || (w[4] = [
            ge("Cancel", -1)
          ])]),
          _: 1
        }),
        F(f(be), {
          disabled: i.value,
          loading: i.value,
          onClick: p
        }, {
          default: se(() => [
            i.value ? K("", !0) : (y(), ce(f(re), {
              key: 0,
              icon: "tabler:file-import",
              "aria-hidden": "true"
            })),
            w[5] || (w[5] = v("span", null, "Import", -1))
          ]),
          _: 1
        }, 8, ["disabled", "loading"])
      ]),
      default: se(() => [
        v("div", J1, [
          v("div", Q1, [
            F(f(Yy), {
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
                F(f(re), {
                  icon: "tabler:upload",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 512)
          ]),
          v("div", e0, [
            w[3] || (w[3] = v("label", { class: "kx-field-lbl" }, "Exported Workflow JSON", -1)),
            F(f(Nl), {
              modelValue: o.value,
              "onUpdate:modelValue": w[0] || (w[0] = (b) => o.value = b),
              class: "kx-input wf-import-text wf-mono",
              rows: "9",
              placeholder: '{ "title": "My Workflow", "spec": { … } }',
              "aria-label": "Exported Workflow JSON"
            }, null, 8, ["modelValue"])
          ]),
          s.value ? (y(), ce(f(Xe), {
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
}), bs = "kickside-share";
function n0(e, t = "Workflow") {
  return {
    resource_id: e,
    access_url: `/api/v1/component-access/grants/${encodeURIComponent(e)}`,
    share_url: `/api/v1/component-access/share/${encodeURIComponent(e)}`,
    title: t.trim() || "Workflow"
  };
}
async function Zf(e, t, n, r) {
  if (e.innerHTML = "", !customElements.get(bs))
    try {
      await Fi(bs, { timeoutMs: 8e3 });
    } catch {
    }
  const o = document.createElement(bs);
  o.setAttribute("config", JSON.stringify(n0(t, n))), o.style.display = "block";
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
const o0 = {
  key: 0,
  class: "wf-active-filters",
  role: "region",
  "aria-label": "Active filters"
}, r0 = {
  key: 0,
  class: "wf-af-pill"
}, i0 = ["aria-label", "onClick"], s0 = { class: "kx-modal-head-icon" }, a0 = {
  class: "kx-modal-head-text",
  style: { flex: "1" }
}, l0 = { class: "kx-modal-head-title" }, u0 = { class: "kx-modal-body" }, c0 = { class: "kx-field" }, d0 = { class: "kx-field" }, f0 = {
  class: "wf-color-picker",
  role: "radiogroup",
  "aria-label": "Folder color"
}, p0 = ["aria-label", "aria-checked", "onClick"], h0 = { class: "kx-modal-head-icon" }, v0 = { class: "kx-modal-body" }, g0 = { class: "kx-field" }, m0 = { class: "kx-field" }, y0 = {
  key: 0,
  class: "wf-create-place"
}, w0 = { class: "kx-modal-head-icon wf-del-icon" }, b0 = { class: "kx-modal-body" }, k0 = { class: "wf-del-note" }, _0 = {
  key: 1,
  role: "status",
  "aria-label": "Loading Workflows"
}, $0 = {
  class: "wf-list-skeleton",
  "aria-hidden": "true"
}, E0 = {
  key: 2,
  class: "kx-empty",
  role: "alert"
}, x0 = { class: "kx-empty-sub" }, S0 = {
  key: 3,
  class: "kx-empty"
}, C0 = { class: "kx-empty-ico" }, N0 = {
  key: 4,
  class: "kx-empty"
}, I0 = { class: "kx-empty-ico" }, T0 = { class: "kx-empty-sub" }, Uu = "kickside.workflows.collapsedGroups", M0 = /* @__PURE__ */ Se({
  __name: "WorkflowList",
  emits: ["open"],
  setup(e, { emit: t }) {
    const n = t, r = wf(), o = j(() => {
      const he = r.value || {};
      return (typeof he.parentId == "string" ? he.parentId : "").trim();
    });
    function i() {
      try {
        const he = localStorage.getItem(Uu);
        if (!he) return /* @__PURE__ */ new Set();
        const ne = JSON.parse(he);
        return Array.isArray(ne) ? new Set(ne.map(String)) : /* @__PURE__ */ new Set();
      } catch {
        return /* @__PURE__ */ new Set();
      }
    }
    function s(he) {
      try {
        localStorage.setItem(Uu, JSON.stringify([...he]));
      } catch {
      }
    }
    const a = X([]), l = X([]), c = X(!0), u = X(""), d = X(!1), p = j(() => c.value && a.value.length === 0), h = X(""), w = X(""), b = X(""), m = X([]), $ = X(null), C = X("folder"), E = X("list"), g = X(i()), x = X(""), k = X(""), B = X(!1), O = X(!1), A = X(!1), R = X(!1), D = X(null), T = X(""), H = X("coral"), _ = X(!1), I = ["coral", "blue", "emerald", "amber", "violet", "slate"], S = X(null), L = X(null), V = X(null), q = X(null), J = X(null);
    let ie = 0;
    function fe(he = null) {
      ie += 1;
      const ne = V.value?.getRootNode();
      q.value = ne?.activeElement instanceof HTMLElement ? ne.activeElement : null, J.value = he;
    }
    async function Z() {
      const he = ie, ne = q.value, ve = J.value;
      await qe();
      const tt = V.value?.getRootNode();
      await qf({
        root: tt ?? null,
        target: ne,
        fallback: ve,
        isCurrent: () => he === ie
      }) && (ie += 1, q.value = null, J.value = null);
    }
    const ee = new Tw({
      createWorkflow: (he, ne) => Ty(he, ne),
      applyScaffold: (he) => Of(he, Dw()).then(() => {
      }),
      setLabels: (he, ne) => Tl(he, ne).then(() => {
      }),
      deleteWorkflow: (he) => Tu(he)
    }), te = j(() => Ew(a.value)), Y = j(() => Nw(te.value)), G = j(() => {
      const he = /* @__PURE__ */ new Map();
      for (const ne of te.value)
        for (const ve of ne.labels) {
          const tt = ve.toLowerCase(), ct = he.get(tt);
          ct ? ct.count += 1 : he.set(tt, { label: ve, count: 1 });
        }
      return [...he.values()].sort((ne, ve) => ve.count - ne.count || ne.label.localeCompare(ve.label, void 0, { sensitivity: "base" }));
    }), U = j(() => {
      const he = b.value.trim().toLowerCase();
      return te.value.filter((ne) => {
        if ($.value && ne.status.filterKey !== $.value) return !1;
        if (m.value.length > 0) {
          const ve = new Set(ne.labels.map((tt) => tt.toLowerCase()));
          for (const tt of m.value)
            if (!ve.has(tt.toLowerCase())) return !1;
        }
        return !(he && !`${ne.title} ${ne.description} ${ne.groupName} ${ne.labels.join(" ")} ${ne.id}`.toLowerCase().includes(he));
      });
    }), le = j(() => !!$.value || m.value.length > 0);
    function _e(he) {
      if (!he.length) return "Empty — drop workflows here";
      const ne = he.filter((tt) => tt.status.published).length, ve = he.length - ne;
      return [ne > 0 ? `${ne} published` : "", ve > 0 ? `${ve} draft` : ""].filter(Boolean).join(" · ");
    }
    const Oe = j(() => {
      if (C.value === "flat")
        return [{
          key: "__flat__",
          folderId: void 0,
          header: "",
          color: "slate",
          empty: !1,
          editable: !1,
          rows: U.value
        }];
      if (C.value === "folder") {
        const he = !b.value.trim() && !le.value;
        return xw(U.value, l.value, he);
      }
      return C.value === "status" ? Sw(U.value) : Iw(U.value).map((he) => ({
        key: `label:${he.key}`,
        folderId: void 0,
        header: he.header,
        color: he.key === Da ? "slate" : "coral",
        empty: he.key === Da,
        editable: !1,
        rows: he.rows
      }));
    }), we = j(() => !(C.value === "flat" || C.value === "folder" && l.value.length === 0)), ae = j(() => {
      if (!we.value)
        return U.value.map((ne) => ({ kind: "row", key: ne.id, row: ne }));
      const he = [];
      for (const ne of Oe.value) {
        const ve = g.value.has(ne.key);
        if (he.push({
          kind: "header",
          key: ne.key,
          header: ne.header,
          empty: ne.empty,
          count: ne.rows.length,
          color: ne.color,
          folderId: ne.folderId,
          editable: ne.editable,
          summary: _e(ne.rows),
          collapsed: ve
        }), !ve)
          for (const tt of ne.rows)
            he.push({ kind: "row", key: `${ne.key}:${tt.id}`, row: tt });
      }
      return he;
    }), M = j(() => a.value.length);
    function P(he) {
      const ne = new Set(g.value);
      ne.has(he) ? ne.delete(he) : ne.add(he), g.value = ne, s(ne);
    }
    function z(he, ne) {
      a.value = a.value.map((ve) => ve.id === he ? { ...ve, labels: ne } : ve);
    }
    async function Q(he, ne) {
      h.value = "";
      const ve = ne ? l.value.find((ct) => ct.id === ne) ?? null : null, tt = a.value;
      a.value = a.value.map(
        (ct) => ct.id === he ? {
          ...ct,
          group_id: ne,
          group_name: ve?.name ?? void 0,
          group_color: ve?.color ?? void 0
        } : ct
      );
      try {
        await xy(he, ne);
      } catch (ct) {
        a.value = tt, h.value = We(ct, "Couldn’t move this Workflow.");
      }
    }
    function oe() {
      fe(), D.value = null, T.value = "", H.value = "coral", h.value = "", R.value = !0;
    }
    function ye(he) {
      const ne = l.value.find((ve) => ve.id === he);
      ne && (fe(), D.value = ne.id, T.value = ne.name, H.value = ne.color, h.value = "", R.value = !0);
    }
    function $e() {
      R.value = !1, Z();
    }
    async function Ie() {
      const he = T.value.trim();
      if (!(!he || _.value)) {
        _.value = !0, h.value = "";
        try {
          if (D.value) {
            const ne = await Sy(D.value, { name: he, color: H.value });
            l.value = l.value.map((ve) => ve.id === ne.id ? { ...ve, ...ne } : ve), a.value = a.value.map(
              (ve) => ve.group_id === ne.id ? { ...ve, group_name: ne.name, group_color: ne.color } : ve
            );
          } else {
            const ne = await Cy(he, H.value);
            l.value = [...l.value, ne], C.value = "folder";
          }
          R.value = !1;
        } catch (ne) {
          h.value = We(ne, "Couldn’t save folder.");
        } finally {
          _.value = !1;
        }
      }
    }
    async function Ce(he) {
      h.value = "";
      try {
        await Ny(he), l.value = l.value.filter((ne) => ne.id !== he), a.value = a.value.map(
          (ne) => ne.group_id === he ? { ...ne, group_id: null, group_name: void 0, group_color: void 0 } : ne
        );
      } catch (ne) {
        h.value = We(ne, "Couldn’t delete folder.");
      }
    }
    function Me() {
      $.value = null, m.value = [];
    }
    function Re(he) {
      m.value = m.value.filter((ne) => ne.toLowerCase() !== he.toLowerCase());
    }
    const Be = my();
    async function ot() {
      const he = Be();
      c.value = !0, u.value = "";
      try {
        const ne = await _l({ includeInterfaces: !1, includePreviews: !0, limit: 100 });
        if (!he()) return;
        a.value = ne, d.value = !0;
        const ve = await Iy().catch(() => null);
        he() && ve && (l.value = ve.groups);
      } catch (ne) {
        he() && (u.value = We(ne, "Couldn’t load your Workflows."));
      } finally {
        he() && (c.value = !1);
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
      const he = x.value.trim();
      if (!he) {
        h.value = "Name your Workflow first.";
        return;
      }
      B.value = !0, h.value = "";
      try {
        const ne = await ee.create(he, k.value, o.value || void 0);
        O.value = !1, n("open", ne, he);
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
    function pr(he) {
      const ne = Array.from(V.value?.querySelectorAll("button[aria-label]") ?? []).find((ve) => ve.getAttribute("aria-label") === `Actions for ${he.title}`) ?? null;
      fe(ne), En.value = !1, an.value = he;
    }
    function hr() {
      En.value = !1, an.value = null, Z();
    }
    async function ls() {
      En.value && (En.value = !1, await qe(), V.value?.querySelector('button[aria-label^="Actions for"]')?.focus(), ie += 1, q.value = null, J.value = null);
    }
    async function us() {
      const he = an.value;
      if (!(!he || ln.value)) {
        ln.value = !0, h.value = "";
        try {
          await Tu(he.id), mr(he.id), await ot(), En.value = !0, an.value = null;
        } catch (ne) {
          h.value = We(ne, "Couldn’t delete this Workflow.");
        } finally {
          ln.value = !1;
        }
      }
    }
    async function vr(he) {
      const ne = Array.from(V.value?.querySelectorAll("button[aria-label]") ?? []).find((ve) => ve.getAttribute("aria-label") === `Actions for ${he.title}`) ?? null;
      fe(ne), S.value = he, await qe(), L.value && await Zf(L.value, he.id, he.title, gr);
    }
    function gr() {
      S.value = null, Z();
    }
    function un(he) {
      const ne = a.value.find((ve) => ve.id === he);
      n("open", he, ne?.title);
    }
    bf(ot);
    const { acceptDeletion: mr } = pw(a, (he) => he.id, void 0, ot);
    return (he, ne) => (y(), N("div", {
      ref_key: "rootEl",
      ref: V,
      class: "wf-list kx"
    }, [
      F(Qw, {
        "total-count": d.value ? M.value : null,
        "filtered-count": d.value ? U.value.length : null,
        "label-counts": G.value,
        "label-vocab": Y.value,
        q: b.value,
        "onUpdate:q": ne[0] || (ne[0] = (ve) => b.value = ve),
        "selected-labels": m.value,
        "onUpdate:selectedLabels": ne[1] || (ne[1] = (ve) => m.value = ve),
        "status-filter": $.value,
        "onUpdate:statusFilter": ne[2] || (ne[2] = (ve) => $.value = ve),
        "group-by": C.value,
        "onUpdate:groupBy": ne[3] || (ne[3] = (ve) => C.value = ve),
        "view-mode": E.value,
        "onUpdate:viewMode": ne[4] || (ne[4] = (ve) => E.value = ve),
        onCreateFolder: oe,
        onImport: ss,
        onCreate: ho
      }, null, 8, ["total-count", "filtered-count", "label-counts", "label-vocab", "q", "selected-labels", "status-filter", "group-by", "view-mode"]),
      le.value ? (y(), N("div", o0, [
        ne[19] || (ne[19] = v("span", { class: "wf-af-label" }, "Active filters:", -1)),
        $.value ? (y(), N("span", r0, [
          v("span", null, "Status: " + W($.value === "published" ? "Published" : $.value === "edits" ? "Draft edits" : "Draft"), 1),
          v("button", {
            type: "button",
            "aria-label": "Clear status filter",
            onClick: ne[5] || (ne[5] = (ve) => $.value = null)
          }, "×")
        ])) : K("", !0),
        (y(!0), N(de, null, Te(m.value, (ve) => (y(), N("span", {
          key: ve,
          class: "wf-af-pill"
        }, [
          v("span", null, "Label: " + W(ve), 1),
          v("button", {
            type: "button",
            "aria-label": `Remove label filter ${ve}`,
            onClick: (tt) => Re(ve)
          }, "×", 8, i0)
        ]))), 128)),
        v("button", {
          type: "button",
          class: "wf-af-clear",
          onClick: Me
        }, "Clear all")
      ])) : K("", !0),
      h.value ? (y(), ce(f(Xe), {
        key: 1,
        class: "wf-banner",
        severity: "error",
        onClose: ne[6] || (ne[6] = (ve) => h.value = "")
      }, {
        default: se(() => [
          ge(W(h.value), 1)
        ]),
        _: 1
      })) : K("", !0),
      w.value ? (y(), ce(f(Xe), {
        key: 2,
        class: "wf-banner",
        severity: "error",
        onClose: ne[7] || (ne[7] = (ve) => w.value = "")
      }, {
        default: se(() => [
          ge(W(w.value), 1)
        ]),
        _: 1
      })) : K("", !0),
      F(f(en), {
        visible: R.value,
        modal: !0,
        "dismissable-mask": !0,
        class: "kx-modal",
        pt: xn,
        "aria-label": D.value ? "Rename Folder" : "New Folder",
        "onUpdate:visible": ne[9] || (ne[9] = (ve) => {
          ve || $e();
        })
      }, {
        header: se(() => [
          v("span", s0, [
            F(f(re), {
              icon: "tabler:folder-plus",
              "aria-hidden": "true"
            })
          ]),
          v("div", a0, [
            v("div", l0, W(D.value ? "Rename folder" : "New workflow folder"), 1),
            ne[20] || (ne[20] = v("div", { class: "kx-modal-head-sub" }, "Group related workflows together. Deleting a folder keeps its workflows.", -1))
          ])
        ]),
        footer: se(() => [
          F(f(be), {
            severity: "secondary",
            text: "",
            onClick: $e
          }, {
            default: se(() => [...ne[23] || (ne[23] = [
              ge("Cancel", -1)
            ])]),
            _: 1
          }),
          F(f(be), {
            disabled: !T.value.trim() || _.value,
            loading: _.value,
            onClick: Ie
          }, {
            default: se(() => [
              v("span", null, W(D.value ? "Save changes" : "Create folder"), 1)
            ]),
            _: 1
          }, 8, ["disabled", "loading"])
        ]),
        default: se(() => [
          v("div", u0, [
            v("div", c0, [
              ne[21] || (ne[21] = v("label", { class: "kx-field-lbl" }, "Folder name", -1)),
              F(f(at), {
                modelValue: T.value,
                "onUpdate:modelValue": ne[8] || (ne[8] = (ve) => T.value = ve),
                class: "kx-input",
                type: "text",
                placeholder: "e.g. Revenue & Deal Desk",
                "aria-label": "Folder name",
                autofocus: "",
                onKeydown: Je(Ie, ["enter"])
              }, null, 8, ["modelValue"])
            ]),
            v("div", d0, [
              ne[22] || (ne[22] = v("label", { class: "kx-field-lbl" }, "Color marker", -1)),
              v("div", f0, [
                (y(), N(de, null, Te(I, (ve) => v("button", {
                  key: ve,
                  type: "button",
                  class: Ee(["wf-color-opt", [`wf-dot--${ve}`, H.value === ve && "is-selected"]]),
                  "aria-label": ve,
                  "aria-checked": H.value === ve,
                  role: "radio",
                  onClick: (tt) => H.value = ve
                }, null, 10, p0)), 64))
              ])
            ])
          ])
        ]),
        _: 1
      }, 8, ["visible", "aria-label"]),
      F(f(en), {
        visible: O.value,
        modal: !0,
        "dismissable-mask": !0,
        class: "kx-modal",
        pt: xn,
        "aria-label": "New Workflow",
        "onUpdate:visible": ne[12] || (ne[12] = (ve) => {
          ve || Hn();
        })
      }, {
        header: se(() => [
          v("span", h0, [
            F(f(re), {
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
          F(f(be), {
            severity: "secondary",
            text: "",
            onClick: Hn
          }, {
            default: se(() => [...ne[28] || (ne[28] = [
              ge("Cancel", -1)
            ])]),
            _: 1
          }),
          F(f(be), {
            disabled: !dt.value,
            loading: B.value,
            onClick: $n
          }, {
            default: se(() => [
              B.value ? K("", !0) : (y(), ce(f(re), {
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
          v("div", v0, [
            v("div", g0, [
              ne[25] || (ne[25] = v("label", { class: "kx-field-lbl" }, "Name", -1)),
              F(f(at), {
                modelValue: x.value,
                "onUpdate:modelValue": ne[10] || (ne[10] = (ve) => x.value = ve),
                class: "kx-input",
                type: "text",
                placeholder: "Name your Workflow",
                "aria-label": "Workflow name",
                autofocus: "",
                onKeydown: Je($n, ["enter"])
              }, null, 8, ["modelValue"])
            ]),
            v("div", m0, [
              ne[26] || (ne[26] = v("label", { class: "kx-field-lbl" }, [
                ge("Label "),
                v("span", { class: "kx-field-opt" }, "optional")
              ], -1)),
              F(f(at), {
                modelValue: k.value,
                "onUpdate:modelValue": ne[11] || (ne[11] = (ve) => k.value = ve),
                class: "kx-input",
                type: "text",
                placeholder: "e.g. sales",
                "aria-label": "Workflow label",
                onKeydown: Je($n, ["enter"])
              }, null, 8, ["modelValue"])
            ]),
            o.value ? (y(), N("p", y0, [
              F(f(re), {
                icon: "tabler:folder",
                "aria-hidden": "true"
              }),
              ne[27] || (ne[27] = v("span", null, "Placed in the selected folder.", -1))
            ])) : K("", !0)
          ])
        ]),
        _: 1
      }, 8, ["visible"]),
      F(t0, {
        open: A.value,
        onClose: as,
        onOpen: ne[13] || (ne[13] = (ve) => n("open", ve))
      }, null, 8, ["open"]),
      F(f(en), {
        visible: !!an.value,
        modal: !0,
        "dismissable-mask": !0,
        class: "kx-modal wf-del-modal",
        pt: xn,
        "aria-label": "Delete Workflow",
        "onUpdate:visible": ne[14] || (ne[14] = (ve) => {
          ve || hr();
        }),
        onAfterHide: ls
      }, {
        header: se(() => [
          v("span", w0, [
            F(f(re), {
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
          F(f(be), {
            severity: "secondary",
            text: "",
            onClick: hr
          }, {
            default: se(() => [...ne[33] || (ne[33] = [
              ge("Cancel", -1)
            ])]),
            _: 1
          }),
          F(f(be), {
            severity: "danger",
            disabled: ln.value,
            loading: ln.value,
            onClick: us
          }, {
            default: se(() => [
              ln.value ? K("", !0) : (y(), ce(f(re), {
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
          v("div", b0, [
            v("p", k0, [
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
        u.value && a.value.length ? (y(), ce(f(Xe), {
          key: 0,
          class: "wf-banner",
          severity: "error"
        }, {
          default: se(() => [
            ge(W(u.value) + " ", 1),
            F(f(be), {
              label: "Retry",
              size: "small",
              text: "",
              onClick: ot
            })
          ]),
          _: 1
        })) : K("", !0),
        p.value ? (y(), N("div", _0, [
          v("div", $0, [
            (y(), N(de, null, Te(3, (ve) => v("div", {
              key: ve,
              class: "wf-list-skeleton-row"
            }, [
              F(f(Nu), {
                width: "2rem",
                height: "2rem",
                animation: "none"
              }),
              F(f(Nu), {
                width: "min(12rem, 45%)",
                height: "0.875rem",
                animation: "none"
              })
            ])), 64))
          ])
        ])) : u.value && !a.value.length ? (y(), N("div", E0, [
          ne[35] || (ne[35] = v("p", { class: "kx-empty-title" }, "Couldn’t load Workflows", -1)),
          v("p", x0, W(u.value), 1),
          F(f(be), {
            label: "Retry",
            onClick: ot
          })
        ])) : !U.value.length && !b.value.trim() && !le.value ? (y(), N("div", S0, [
          v("div", C0, [
            F(f(re), {
              icon: "tabler:route",
              "aria-hidden": "true"
            })
          ]),
          ne[36] || (ne[36] = v("p", { class: "kx-empty-title" }, "No Workflows yet", -1)),
          ne[37] || (ne[37] = v("p", { class: "kx-empty-sub" }, "Create a Workflow from typed Blocks, then publish it when it’s ready.", -1))
        ])) : U.value.length ? E.value === "cards" ? (y(), ce(K1, {
          key: 5,
          sections: Oe.value,
          "collapsed-keys": g.value,
          folders: l.value,
          "all-labels": Y.value,
          draggable: C.value === "folder" && l.value.length > 0,
          "show-headers": we.value,
          onOpen: un,
          onLabelsSaved: z,
          onLabelError: ne[15] || (ne[15] = (ve) => w.value = ve),
          onExportError: ne[16] || (ne[16] = (ve) => h.value = ve),
          onShare: vr,
          onAskDelete: pr,
          onToggleGroup: P,
          onMoveToFolder: Q,
          onRenameFolder: ye,
          onDeleteFolder: Ce
        }, null, 8, ["sections", "collapsed-keys", "folders", "all-labels", "draggable", "show-headers"])) : (y(), ce(f1, {
          key: 6,
          items: ae.value,
          folders: l.value,
          "all-labels": Y.value,
          "show-folder-col": C.value !== "folder" && l.value.length > 0,
          draggable: C.value === "folder" && l.value.length > 0,
          onOpen: un,
          onLabelsSaved: z,
          onLabelError: ne[17] || (ne[17] = (ve) => w.value = ve),
          onExportError: ne[18] || (ne[18] = (ve) => h.value = ve),
          onShare: vr,
          onAskDelete: pr,
          onToggleGroup: P,
          onMoveToFolder: Q,
          onRenameFolder: ye,
          onDeleteFolder: Ce
        }, null, 8, ["items", "folders", "all-labels", "show-folder-col", "draggable"])) : (y(), N("div", N0, [
          v("div", I0, [
            F(f(re), {
              icon: "tabler:search",
              "aria-hidden": "true"
            })
          ]),
          ne[38] || (ne[38] = v("p", { class: "kx-empty-title" }, "No matching Workflows", -1)),
          v("p", T0, W(le.value ? "Try clearing one of your active status or label filters." : `Nothing matches "${b.value}".`), 1),
          le.value ? (y(), ce(f(be), {
            key: 0,
            severity: "secondary",
            outlined: "",
            label: "Clear filters",
            onClick: Me
          })) : K("", !0)
        ]))
      ], 2),
      S.value ? (y(), N("div", {
        key: 3,
        ref_key: "shareHost",
        ref: L
      }, null, 512)) : K("", !0)
    ], 512));
  }
});
function zo(e) {
  return kf() ? (Gr(e), !0) : !1;
}
function Kt(e) {
  return typeof e == "function" ? e() : f(e);
}
const O0 = typeof window < "u" && typeof document < "u", A0 = (e) => typeof e < "u", R0 = Object.prototype.toString, D0 = (e) => R0.call(e) === "[object Object]", P0 = () => {
};
function L0(e, t) {
  function n(...r) {
    return new Promise((o, i) => {
      Promise.resolve(e(() => t.apply(this, r), { fn: t, thisArg: this, args: r })).then(o).catch(i);
    });
  }
  return n;
}
const Jf = (e) => e();
function B0(e = Jf) {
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
  return { isActive: py(t), pause: n, resume: r, eventFilter: o };
}
function qu(e, t = !1, n = "Timeout") {
  return new Promise((r, o) => {
    setTimeout(t ? () => o(n) : r, e);
  });
}
function V0(e, t, n = {}) {
  const {
    eventFilter: r = Jf,
    ...o
  } = n;
  return Ne(
    e,
    L0(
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
  } = n, { eventFilter: i, pause: s, resume: a, isActive: l } = B0(r);
  return { stop: V0(
    e,
    t,
    {
      ...o,
      eventFilter: i
    }
  ), pause: s, resume: a, isActive: l };
}
function F0(e, t = {}) {
  if (!wl(e))
    return dy(e);
  const n = Array.isArray(e.value) ? Array.from({ length: e.value.length }) : {};
  for (const r in e.value)
    n[r] = fy(() => ({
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
function Pa(e, t = !1) {
  function n(d, { flush: p = "sync", deep: h = !1, timeout: w, throwOnTimeout: b } = {}) {
    let m = null;
    const C = [new Promise((E) => {
      m = Ne(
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
    return w != null && C.push(
      qu(w, b).then(() => Kt(e)).finally(() => m?.())
    ), Promise.race(C);
  }
  function r(d, p) {
    if (!wl(d))
      return n((g) => g === d, p);
    const { flush: h = "sync", deep: w = !1, timeout: b, throwOnTimeout: m } = p ?? {};
    let $ = null;
    const E = [new Promise((g) => {
      $ = Ne(
        [e, d],
        ([x, k]) => {
          t !== (x === k) && ($?.(), g(x));
        },
        {
          flush: h,
          deep: w,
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
      const w = Array.from(h);
      return w.includes(d) || w.includes(Kt(d));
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
      return Pa(e, !t);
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
      return Pa(e, !t);
    }
  };
}
function La(e) {
  return Pa(e);
}
function z0(e) {
  var t;
  const n = Kt(e);
  return (t = n?.$el) != null ? t : n;
}
const Qf = O0 ? window : void 0;
function ep(...e) {
  let t, n, r, o;
  if (typeof e[0] == "string" || Array.isArray(e[0]) ? ([n, r, o] = e, t = Qf) : [t, n, r, o] = e, !t)
    return P0;
  Array.isArray(n) || (n = [n]), Array.isArray(r) || (r = [r]);
  const i = [], s = () => {
    i.forEach((u) => u()), i.length = 0;
  }, a = (u, d, p, h) => (u.addEventListener(d, p, h), () => u.removeEventListener(d, p, h)), l = Ne(
    () => [z0(t), Kt(o)],
    ([u, d]) => {
      if (s(), !u)
        return;
      const p = D0(d) ? { ...d } : d;
      i.push(
        ...n.flatMap((h) => r.map((w) => a(u, h, w, p)))
      );
    },
    { immediate: !0, flush: "post" }
  ), c = () => {
    l(), s();
  };
  return zo(c), c;
}
function H0(e) {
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
  } = r, l = H0(t);
  return ep(o, i, (u) => {
    u.repeat && Kt(a) || l(u) && n(u);
  }, s);
}
function U0(e) {
  return JSON.parse(JSON.stringify(e));
}
function ks(e, t, n, r = {}) {
  var o, i, s;
  const {
    clone: a = !1,
    passive: l = !1,
    eventName: c,
    deep: u = !1,
    defaultValue: d,
    shouldEmit: p
  } = r, h = co(), w = n || h?.emit || ((o = h?.$emit) == null ? void 0 : o.bind(h)) || ((s = (i = h?.proxy) == null ? void 0 : i.$emit) == null ? void 0 : s.bind(h?.proxy));
  let b = c;
  t || (t = "modelValue"), b = b || `update:${t.toString()}`;
  const m = (E) => a ? typeof a == "function" ? a(E) : U0(E) : E, $ = () => A0(e[t]) ? m(e[t]) : d, C = (E) => {
    p ? p(E) && w(b, E) : w(b, E);
  };
  if (l) {
    const E = $(), g = X(E);
    let x = !1;
    return Ne(
      () => e[t],
      (k) => {
        x || (x = !0, g.value = m(k), qe(() => x = !1));
      }
    ), Ne(
      g,
      (k) => {
        !x && (k !== e[t] || u) && C(k);
      },
      { deep: u }
    ), g;
  } else
    return j({
      get() {
        return $();
      },
      set(E) {
        C(E);
      }
    });
}
var q0 = { value: () => {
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
function W0(e, t) {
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
    var n = this._, r = W0(e + "", n), o, i = -1, s = r.length;
    if (arguments.length < 2) {
      for (; ++i < s; )
        if ((o = (e = r[i]).type) && (o = j0(n[o], e.name)))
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
function j0(e, t) {
  for (var n = 0, r = e.length, o; n < r; ++n)
    if ((o = e[n]).name === t)
      return o.value;
}
function ju(e, t, n) {
  for (var r = 0, o = e.length; r < o; ++r)
    if (e[r].name === t) {
      e[r] = q0, e = e.slice(0, r).concat(e.slice(r + 1));
      break;
    }
  return n != null && e.push({ name: t, value: n }), e;
}
var Ba = "http://www.w3.org/1999/xhtml";
const Gu = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: Ba,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};
function Wi(e) {
  var t = e += "", n = t.indexOf(":");
  return n >= 0 && (t = e.slice(0, n)) !== "xmlns" && (e = e.slice(n + 1)), Gu.hasOwnProperty(t) ? { space: Gu[t], local: e } : e;
}
function G0(e) {
  return function() {
    var t = this.ownerDocument, n = this.namespaceURI;
    return n === Ba && t.documentElement.namespaceURI === Ba ? t.createElement(e) : t.createElementNS(n, e);
  };
}
function Y0(e) {
  return function() {
    return this.ownerDocument.createElementNS(e.space, e.local);
  };
}
function tp(e) {
  var t = Wi(e);
  return (t.local ? Y0 : G0)(t);
}
function X0() {
}
function Rl(e) {
  return e == null ? X0 : function() {
    return this.querySelector(e);
  };
}
function K0(e) {
  typeof e != "function" && (e = Rl(e));
  for (var t = this._groups, n = t.length, r = new Array(n), o = 0; o < n; ++o)
    for (var i = t[o], s = i.length, a = r[o] = new Array(s), l, c, u = 0; u < s; ++u)
      (l = i[u]) && (c = e.call(l, l.__data__, u, i)) && ("__data__" in l && (c.__data__ = l.__data__), a[u] = c);
  return new mt(r, this._parents);
}
function Z0(e) {
  return e == null ? [] : Array.isArray(e) ? e : Array.from(e);
}
function J0() {
  return [];
}
function np(e) {
  return e == null ? J0 : function() {
    return this.querySelectorAll(e);
  };
}
function Q0(e) {
  return function() {
    return Z0(e.apply(this, arguments));
  };
}
function ek(e) {
  typeof e == "function" ? e = Q0(e) : e = np(e);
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
var tk = Array.prototype.find;
function nk(e) {
  return function() {
    return tk.call(this.children, e);
  };
}
function ok() {
  return this.firstElementChild;
}
function rk(e) {
  return this.select(e == null ? ok : nk(typeof e == "function" ? e : rp(e)));
}
var ik = Array.prototype.filter;
function sk() {
  return Array.from(this.children);
}
function ak(e) {
  return function() {
    return ik.call(this.children, e);
  };
}
function lk(e) {
  return this.selectAll(e == null ? sk : ak(typeof e == "function" ? e : rp(e)));
}
function uk(e) {
  typeof e != "function" && (e = op(e));
  for (var t = this._groups, n = t.length, r = new Array(n), o = 0; o < n; ++o)
    for (var i = t[o], s = i.length, a = r[o] = [], l, c = 0; c < s; ++c)
      (l = i[c]) && e.call(l, l.__data__, c, i) && a.push(l);
  return new mt(r, this._parents);
}
function ip(e) {
  return new Array(e.length);
}
function ck() {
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
function dk(e) {
  return function() {
    return e;
  };
}
function fk(e, t, n, r, o, i) {
  for (var s = 0, a, l = t.length, c = i.length; s < c; ++s)
    (a = t[s]) ? (a.__data__ = i[s], r[s] = a) : n[s] = new vi(e, i[s]);
  for (; s < l; ++s)
    (a = t[s]) && (o[s] = a);
}
function pk(e, t, n, r, o, i, s) {
  var a, l, c = /* @__PURE__ */ new Map(), u = t.length, d = i.length, p = new Array(u), h;
  for (a = 0; a < u; ++a)
    (l = t[a]) && (p[a] = h = s.call(l, l.__data__, a, t) + "", c.has(h) ? o[a] = l : c.set(h, l));
  for (a = 0; a < d; ++a)
    h = s.call(e, i[a], a, i) + "", (l = c.get(h)) ? (r[a] = l, l.__data__ = i[a], c.delete(h)) : n[a] = new vi(e, i[a]);
  for (a = 0; a < u; ++a)
    (l = t[a]) && c.get(p[a]) === l && (o[a] = l);
}
function hk(e) {
  return e.__data__;
}
function vk(e, t) {
  if (!arguments.length)
    return Array.from(this, hk);
  var n = t ? pk : fk, r = this._parents, o = this._groups;
  typeof e != "function" && (e = dk(e));
  for (var i = o.length, s = new Array(i), a = new Array(i), l = new Array(i), c = 0; c < i; ++c) {
    var u = r[c], d = o[c], p = d.length, h = gk(e.call(u, u && u.__data__, c, r)), w = h.length, b = a[c] = new Array(w), m = s[c] = new Array(w), $ = l[c] = new Array(p);
    n(u, d, b, m, $, h, t);
    for (var C = 0, E = 0, g, x; C < w; ++C)
      if (g = b[C]) {
        for (C >= E && (E = C + 1); !(x = m[E]) && ++E < w; )
          ;
        g._next = x || null;
      }
  }
  return s = new mt(s, r), s._enter = a, s._exit = l, s;
}
function gk(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function mk() {
  return new mt(this._exit || this._groups.map(ip), this._parents);
}
function yk(e, t, n) {
  var r = this.enter(), o = this, i = this.exit();
  return typeof e == "function" ? (r = e(r), r && (r = r.selection())) : r = r.append(e + ""), t != null && (o = t(o), o && (o = o.selection())), n == null ? i.remove() : n(i), r && o ? r.merge(o).order() : o;
}
function wk(e) {
  for (var t = e.selection ? e.selection() : e, n = this._groups, r = t._groups, o = n.length, i = r.length, s = Math.min(o, i), a = new Array(o), l = 0; l < s; ++l)
    for (var c = n[l], u = r[l], d = c.length, p = a[l] = new Array(d), h, w = 0; w < d; ++w)
      (h = c[w] || u[w]) && (p[w] = h);
  for (; l < o; ++l)
    a[l] = n[l];
  return new mt(a, this._parents);
}
function bk() {
  for (var e = this._groups, t = -1, n = e.length; ++t < n; )
    for (var r = e[t], o = r.length - 1, i = r[o], s; --o >= 0; )
      (s = r[o]) && (i && s.compareDocumentPosition(i) ^ 4 && i.parentNode.insertBefore(s, i), i = s);
  return this;
}
function kk(e) {
  e || (e = _k);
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
function _k(e, t) {
  return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function $k() {
  var e = arguments[0];
  return arguments[0] = this, e.apply(null, arguments), this;
}
function Ek() {
  return Array.from(this);
}
function xk() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var r = e[t], o = 0, i = r.length; o < i; ++o) {
      var s = r[o];
      if (s)
        return s;
    }
  return null;
}
function Sk() {
  let e = 0;
  for (const t of this)
    ++e;
  return e;
}
function Ck() {
  return !this.node();
}
function Nk(e) {
  for (var t = this._groups, n = 0, r = t.length; n < r; ++n)
    for (var o = t[n], i = 0, s = o.length, a; i < s; ++i)
      (a = o[i]) && e.call(a, a.__data__, i, o);
  return this;
}
function Ik(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function Tk(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function Mk(e, t) {
  return function() {
    this.setAttribute(e, t);
  };
}
function Ok(e, t) {
  return function() {
    this.setAttributeNS(e.space, e.local, t);
  };
}
function Ak(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttribute(e) : this.setAttribute(e, n);
  };
}
function Rk(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttributeNS(e.space, e.local) : this.setAttributeNS(e.space, e.local, n);
  };
}
function Dk(e, t) {
  var n = Wi(e);
  if (arguments.length < 2) {
    var r = this.node();
    return n.local ? r.getAttributeNS(n.space, n.local) : r.getAttribute(n);
  }
  return this.each((t == null ? n.local ? Tk : Ik : typeof t == "function" ? n.local ? Rk : Ak : n.local ? Ok : Mk)(n, t));
}
function sp(e) {
  return e.ownerDocument && e.ownerDocument.defaultView || e.document && e || e.defaultView;
}
function Pk(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function Lk(e, t, n) {
  return function() {
    this.style.setProperty(e, t, n);
  };
}
function Bk(e, t, n) {
  return function() {
    var r = t.apply(this, arguments);
    r == null ? this.style.removeProperty(e) : this.style.setProperty(e, r, n);
  };
}
function Vk(e, t, n) {
  return arguments.length > 1 ? this.each((t == null ? Pk : typeof t == "function" ? Bk : Lk)(e, t, n ?? "")) : ro(this.node(), e);
}
function ro(e, t) {
  return e.style.getPropertyValue(t) || sp(e).getComputedStyle(e, null).getPropertyValue(t);
}
function Fk(e) {
  return function() {
    delete this[e];
  };
}
function zk(e, t) {
  return function() {
    this[e] = t;
  };
}
function Hk(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? delete this[e] : this[e] = n;
  };
}
function Uk(e, t) {
  return arguments.length > 1 ? this.each((t == null ? Fk : typeof t == "function" ? Hk : zk)(e, t)) : this.node()[e];
}
function ap(e) {
  return e.trim().split(/^|\s+/);
}
function Dl(e) {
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
  for (var n = Dl(e), r = -1, o = t.length; ++r < o; )
    n.add(t[r]);
}
function cp(e, t) {
  for (var n = Dl(e), r = -1, o = t.length; ++r < o; )
    n.remove(t[r]);
}
function qk(e) {
  return function() {
    up(this, e);
  };
}
function Wk(e) {
  return function() {
    cp(this, e);
  };
}
function jk(e, t) {
  return function() {
    (t.apply(this, arguments) ? up : cp)(this, e);
  };
}
function Gk(e, t) {
  var n = ap(e + "");
  if (arguments.length < 2) {
    for (var r = Dl(this.node()), o = -1, i = n.length; ++o < i; )
      if (!r.contains(n[o]))
        return !1;
    return !0;
  }
  return this.each((typeof t == "function" ? jk : t ? qk : Wk)(n, t));
}
function Yk() {
  this.textContent = "";
}
function Xk(e) {
  return function() {
    this.textContent = e;
  };
}
function Kk(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.textContent = t ?? "";
  };
}
function Zk(e) {
  return arguments.length ? this.each(e == null ? Yk : (typeof e == "function" ? Kk : Xk)(e)) : this.node().textContent;
}
function Jk() {
  this.innerHTML = "";
}
function Qk(e) {
  return function() {
    this.innerHTML = e;
  };
}
function e_(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.innerHTML = t ?? "";
  };
}
function t_(e) {
  return arguments.length ? this.each(e == null ? Jk : (typeof e == "function" ? e_ : Qk)(e)) : this.node().innerHTML;
}
function n_() {
  this.nextSibling && this.parentNode.appendChild(this);
}
function o_() {
  return this.each(n_);
}
function r_() {
  this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function i_() {
  return this.each(r_);
}
function s_(e) {
  var t = typeof e == "function" ? e : tp(e);
  return this.select(function() {
    return this.appendChild(t.apply(this, arguments));
  });
}
function a_() {
  return null;
}
function l_(e, t) {
  var n = typeof e == "function" ? e : tp(e), r = t == null ? a_ : typeof t == "function" ? t : Rl(t);
  return this.select(function() {
    return this.insertBefore(n.apply(this, arguments), r.apply(this, arguments) || null);
  });
}
function u_() {
  var e = this.parentNode;
  e && e.removeChild(this);
}
function c_() {
  return this.each(u_);
}
function d_() {
  var e = this.cloneNode(!1), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function f_() {
  var e = this.cloneNode(!0), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function p_(e) {
  return this.select(e ? f_ : d_);
}
function h_(e) {
  return arguments.length ? this.property("__data__", e) : this.node().__data__;
}
function v_(e) {
  return function(t) {
    e.call(this, t, this.__data__);
  };
}
function g_(e) {
  return e.trim().split(/^|\s+/).map(function(t) {
    var n = "", r = t.indexOf(".");
    return r >= 0 && (n = t.slice(r + 1), t = t.slice(0, r)), { type: t, name: n };
  });
}
function m_(e) {
  return function() {
    var t = this.__on;
    if (t) {
      for (var n = 0, r = -1, o = t.length, i; n < o; ++n)
        i = t[n], (!e.type || i.type === e.type) && i.name === e.name ? this.removeEventListener(i.type, i.listener, i.options) : t[++r] = i;
      ++r ? t.length = r : delete this.__on;
    }
  };
}
function y_(e, t, n) {
  return function() {
    var r = this.__on, o, i = v_(t);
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
function w_(e, t, n) {
  var r = g_(e + ""), o, i = r.length, s;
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
  for (a = t ? y_ : m_, o = 0; o < i; ++o)
    this.each(a(r[o], t, n));
  return this;
}
function dp(e, t, n) {
  var r = sp(e), o = r.CustomEvent;
  typeof o == "function" ? o = new o(t, n) : (o = r.document.createEvent("Event"), n ? (o.initEvent(t, n.bubbles, n.cancelable), o.detail = n.detail) : o.initEvent(t, !1, !1)), e.dispatchEvent(o);
}
function b_(e, t) {
  return function() {
    return dp(this, e, t);
  };
}
function k_(e, t) {
  return function() {
    return dp(this, e, t.apply(this, arguments));
  };
}
function __(e, t) {
  return this.each((typeof t == "function" ? k_ : b_)(e, t));
}
function* $_() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var r = e[t], o = 0, i = r.length, s; o < i; ++o)
      (s = r[o]) && (yield s);
}
var fp = [null];
function mt(e, t) {
  this._groups = e, this._parents = t;
}
function ir() {
  return new mt([[document.documentElement]], fp);
}
function E_() {
  return this;
}
mt.prototype = ir.prototype = {
  constructor: mt,
  select: K0,
  selectAll: ek,
  selectChild: rk,
  selectChildren: lk,
  filter: uk,
  data: vk,
  enter: ck,
  exit: mk,
  join: yk,
  merge: wk,
  selection: E_,
  order: bk,
  sort: kk,
  call: $k,
  nodes: Ek,
  node: xk,
  size: Sk,
  empty: Ck,
  each: Nk,
  attr: Dk,
  style: Vk,
  property: Uk,
  classed: Gk,
  text: Zk,
  html: t_,
  raise: o_,
  lower: i_,
  append: s_,
  insert: l_,
  remove: c_,
  clone: p_,
  datum: h_,
  on: w_,
  dispatch: __,
  [Symbol.iterator]: $_
};
function xt(e) {
  return typeof e == "string" ? new mt([[document.querySelector(e)]], [document.documentElement]) : new mt([[e]], fp);
}
function x_(e) {
  let t;
  for (; t = e.sourceEvent; )
    e = t;
  return e;
}
function At(e, t) {
  if (e = x_(e), t === void 0 && (t = e.currentTarget), t) {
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
const S_ = { passive: !1 }, Ho = { capture: !0, passive: !1 };
function _s(e) {
  e.stopImmediatePropagation();
}
function Zn(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function pp(e) {
  var t = e.document.documentElement, n = xt(e).on("dragstart.drag", Zn, Ho);
  "onselectstart" in t ? n.on("selectstart.drag", Zn, Ho) : (t.__noselect = t.style.MozUserSelect, t.style.MozUserSelect = "none");
}
function hp(e, t) {
  var n = e.document.documentElement, r = xt(e).on("dragstart.drag", null);
  t && (r.on("click.drag", Zn, Ho), setTimeout(function() {
    r.on("click.drag", null);
  }, 0)), "onselectstart" in n ? r.on("selectstart.drag", null) : (n.style.MozUserSelect = n.__noselect, delete n.__noselect);
}
const Ir = (e) => () => e;
function Va(e, {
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
Va.prototype.on = function() {
  var e = this._.on.apply(this._, arguments);
  return e === this._ ? this : e;
};
function C_(e) {
  return !e.ctrlKey && !e.button;
}
function N_() {
  return this.parentNode;
}
function I_(e, t) {
  return t ?? { x: e.x, y: e.y };
}
function T_() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function M_() {
  var e = C_, t = N_, n = I_, r = T_, o = {}, i = qi("start", "drag", "end"), s = 0, a, l, c, u, d = 0;
  function p(g) {
    g.on("mousedown.drag", h).filter(r).on("touchstart.drag", m).on("touchmove.drag", $, S_).on("touchend.drag touchcancel.drag", C).style("touch-action", "none").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  function h(g, x) {
    if (!(u || !e.call(this, g, x))) {
      var k = E(this, t.call(this, g, x), g, x, "mouse");
      k && (xt(g.view).on("mousemove.drag", w, Ho).on("mouseup.drag", b, Ho), pp(g.view), _s(g), c = !1, a = g.clientX, l = g.clientY, k("start", g));
    }
  }
  function w(g) {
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
        (R = E(this, B, g, x, k[A].identifier, k[A])) && (_s(g), R("start", g, k[A]));
    }
  }
  function $(g) {
    var x = g.changedTouches, k = x.length, B, O;
    for (B = 0; B < k; ++B)
      (O = o[x[B].identifier]) && (Zn(g), O("drag", g, x[B]));
  }
  function C(g) {
    var x = g.changedTouches, k = x.length, B, O;
    for (u && clearTimeout(u), u = setTimeout(function() {
      u = null;
    }, 500), B = 0; B < k; ++B)
      (O = o[x[B].identifier]) && (_s(g), O("end", g, x[B]));
  }
  function E(g, x, k, B, O, A) {
    var R = i.copy(), D = At(A || k, x), T, H, _;
    if ((_ = n.call(g, new Va("beforestart", {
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
      return T = _.x - D[0] || 0, H = _.y - D[1] || 0, function I(S, L, V) {
        var q = D, J;
        switch (S) {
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
          S,
          g,
          new Va(S, {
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
    return arguments.length ? (e = typeof g == "function" ? g : Ir(!!g), p) : e;
  }, p.container = function(g) {
    return arguments.length ? (t = typeof g == "function" ? g : Ir(g), p) : t;
  }, p.subject = function(g) {
    return arguments.length ? (n = typeof g == "function" ? g : Ir(g), p) : n;
  }, p.touchable = function(g) {
    return arguments.length ? (r = typeof g == "function" ? g : Ir(!!g), p) : r;
  }, p.on = function() {
    var g = i.on.apply(i, arguments);
    return g === i ? p : g;
  }, p.clickDistance = function(g) {
    return arguments.length ? (d = (g = +g) * g, p) : Math.sqrt(d);
  }, p;
}
function Pl(e, t, n) {
  e.prototype = t.prototype = n, n.constructor = e;
}
function vp(e, t) {
  var n = Object.create(e.prototype);
  for (var r in t)
    n[r] = t[r];
  return n;
}
function sr() {
}
var Uo = 0.7, gi = 1 / Uo, Jn = "\\s*([+-]?\\d+)\\s*", qo = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", zt = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", O_ = /^#([0-9a-f]{3,8})$/, A_ = new RegExp(`^rgb\\(${Jn},${Jn},${Jn}\\)$`), R_ = new RegExp(`^rgb\\(${zt},${zt},${zt}\\)$`), D_ = new RegExp(`^rgba\\(${Jn},${Jn},${Jn},${qo}\\)$`), P_ = new RegExp(`^rgba\\(${zt},${zt},${zt},${qo}\\)$`), L_ = new RegExp(`^hsl\\(${qo},${zt},${zt}\\)$`), B_ = new RegExp(`^hsla\\(${qo},${zt},${zt},${qo}\\)$`), Yu = {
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
Pl(sr, Bn, {
  copy(e) {
    return Object.assign(new this.constructor(), this, e);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: Xu,
  // Deprecated! Use color.formatHex.
  formatHex: Xu,
  formatHex8: V_,
  formatHsl: F_,
  formatRgb: Ku,
  toString: Ku
});
function Xu() {
  return this.rgb().formatHex();
}
function V_() {
  return this.rgb().formatHex8();
}
function F_() {
  return gp(this).formatHsl();
}
function Ku() {
  return this.rgb().formatRgb();
}
function Bn(e) {
  var t, n;
  return e = (e + "").trim().toLowerCase(), (t = O_.exec(e)) ? (n = t[1].length, t = parseInt(t[1], 16), n === 6 ? Zu(t) : n === 3 ? new vt(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : n === 8 ? Tr(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : n === 4 ? Tr(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = A_.exec(e)) ? new vt(t[1], t[2], t[3], 1) : (t = R_.exec(e)) ? new vt(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = D_.exec(e)) ? Tr(t[1], t[2], t[3], t[4]) : (t = P_.exec(e)) ? Tr(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = L_.exec(e)) ? ec(t[1], t[2] / 100, t[3] / 100, 1) : (t = B_.exec(e)) ? ec(t[1], t[2] / 100, t[3] / 100, t[4]) : Yu.hasOwnProperty(e) ? Zu(Yu[e]) : e === "transparent" ? new vt(NaN, NaN, NaN, 0) : null;
}
function Zu(e) {
  return new vt(e >> 16 & 255, e >> 8 & 255, e & 255, 1);
}
function Tr(e, t, n, r) {
  return r <= 0 && (e = t = n = NaN), new vt(e, t, n, r);
}
function z_(e) {
  return e instanceof sr || (e = Bn(e)), e ? (e = e.rgb(), new vt(e.r, e.g, e.b, e.opacity)) : new vt();
}
function Fa(e, t, n, r) {
  return arguments.length === 1 ? z_(e) : new vt(e, t, n, r ?? 1);
}
function vt(e, t, n, r) {
  this.r = +e, this.g = +t, this.b = +n, this.opacity = +r;
}
Pl(vt, Fa, vp(sr, {
  brighter(e) {
    return e = e == null ? gi : Math.pow(gi, e), new vt(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? Uo : Math.pow(Uo, e), new vt(this.r * e, this.g * e, this.b * e, this.opacity);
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
  formatHex8: H_,
  formatRgb: Qu,
  toString: Qu
}));
function Ju() {
  return `#${Mn(this.r)}${Mn(this.g)}${Mn(this.b)}`;
}
function H_() {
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
  return r <= 0 ? e = t = n = NaN : n <= 0 || n >= 1 ? e = t = NaN : t <= 0 && (e = NaN), new St(e, t, n, r);
}
function gp(e) {
  if (e instanceof St)
    return new St(e.h, e.s, e.l, e.opacity);
  if (e instanceof sr || (e = Bn(e)), !e)
    return new St();
  if (e instanceof St)
    return e;
  e = e.rgb();
  var t = e.r / 255, n = e.g / 255, r = e.b / 255, o = Math.min(t, n, r), i = Math.max(t, n, r), s = NaN, a = i - o, l = (i + o) / 2;
  return a ? (t === i ? s = (n - r) / a + (n < r) * 6 : n === i ? s = (r - t) / a + 2 : s = (t - n) / a + 4, a /= l < 0.5 ? i + o : 2 - i - o, s *= 60) : a = l > 0 && l < 1 ? 0 : s, new St(s, a, l, e.opacity);
}
function U_(e, t, n, r) {
  return arguments.length === 1 ? gp(e) : new St(e, t, n, r ?? 1);
}
function St(e, t, n, r) {
  this.h = +e, this.s = +t, this.l = +n, this.opacity = +r;
}
Pl(St, U_, vp(sr, {
  brighter(e) {
    return e = e == null ? gi : Math.pow(gi, e), new St(this.h, this.s, this.l * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? Uo : Math.pow(Uo, e), new St(this.h, this.s, this.l * e, this.opacity);
  },
  rgb() {
    var e = this.h % 360 + (this.h < 0) * 360, t = isNaN(e) || isNaN(this.s) ? 0 : this.s, n = this.l, r = n + (n < 0.5 ? n : 1 - n) * t, o = 2 * n - r;
    return new vt(
      $s(e >= 240 ? e - 240 : e + 120, o, r),
      $s(e, o, r),
      $s(e < 120 ? e + 240 : e - 120, o, r),
      this.opacity
    );
  },
  clamp() {
    return new St(tc(this.h), Mr(this.s), Mr(this.l), mi(this.opacity));
  },
  displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
  },
  formatHsl() {
    const e = mi(this.opacity);
    return `${e === 1 ? "hsl(" : "hsla("}${tc(this.h)}, ${Mr(this.s) * 100}%, ${Mr(this.l) * 100}%${e === 1 ? ")" : `, ${e})`}`;
  }
}));
function tc(e) {
  return e = (e || 0) % 360, e < 0 ? e + 360 : e;
}
function Mr(e) {
  return Math.max(0, Math.min(1, e || 0));
}
function $s(e, t, n) {
  return (e < 60 ? t + (n - t) * e / 60 : e < 180 ? n : e < 240 ? t + (n - t) * (240 - e) / 60 : t) * 255;
}
const Ll = (e) => () => e;
function q_(e, t) {
  return function(n) {
    return e + n * t;
  };
}
function W_(e, t, n) {
  return e = Math.pow(e, n), t = Math.pow(t, n) - e, n = 1 / n, function(r) {
    return Math.pow(e + r * t, n);
  };
}
function j_(e) {
  return (e = +e) == 1 ? mp : function(t, n) {
    return n - t ? W_(t, n, e) : Ll(isNaN(t) ? n : t);
  };
}
function mp(e, t) {
  var n = t - e;
  return n ? q_(e, n) : Ll(isNaN(e) ? t : e);
}
const yi = (function e(t) {
  var n = j_(t);
  function r(o, i) {
    var s = n((o = Fa(o)).r, (i = Fa(i)).r), a = n(o.g, i.g), l = n(o.b, i.b), c = mp(o.opacity, i.opacity);
    return function(u) {
      return o.r = s(u), o.g = a(u), o.b = l(u), o.opacity = c(u), o + "";
    };
  }
  return r.gamma = e, r;
})(1);
function G_(e, t) {
  t || (t = []);
  var n = e ? Math.min(t.length, e.length) : 0, r = t.slice(), o;
  return function(i) {
    for (o = 0; o < n; ++o)
      r[o] = e[o] * (1 - i) + t[o] * i;
    return r;
  };
}
function Y_(e) {
  return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
function X_(e, t) {
  var n = t ? t.length : 0, r = e ? Math.min(n, e.length) : 0, o = new Array(r), i = new Array(n), s;
  for (s = 0; s < r; ++s)
    o[s] = Ro(e[s], t[s]);
  for (; s < n; ++s)
    i[s] = t[s];
  return function(a) {
    for (s = 0; s < r; ++s)
      i[s] = o[s](a);
    return i;
  };
}
function K_(e, t) {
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
function Z_(e, t) {
  var n = {}, r = {}, o;
  (e === null || typeof e != "object") && (e = {}), (t === null || typeof t != "object") && (t = {});
  for (o in t)
    o in e ? n[o] = Ro(e[o], t[o]) : r[o] = t[o];
  return function(i) {
    for (o in n)
      r[o] = n[o](i);
    return r;
  };
}
var za = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, Es = new RegExp(za.source, "g");
function J_(e) {
  return function() {
    return e;
  };
}
function Q_(e) {
  return function(t) {
    return e(t) + "";
  };
}
function yp(e, t) {
  var n = za.lastIndex = Es.lastIndex = 0, r, o, i, s = -1, a = [], l = [];
  for (e = e + "", t = t + ""; (r = za.exec(e)) && (o = Es.exec(t)); )
    (i = o.index) > n && (i = t.slice(n, i), a[s] ? a[s] += i : a[++s] = i), (r = r[0]) === (o = o[0]) ? a[s] ? a[s] += o : a[++s] = o : (a[++s] = null, l.push({ i: s, x: Dt(r, o) })), n = Es.lastIndex;
  return n < t.length && (i = t.slice(n), a[s] ? a[s] += i : a[++s] = i), a.length < 2 ? l[0] ? Q_(l[0].x) : J_(t) : (t = l.length, function(c) {
    for (var u = 0, d; u < t; ++u)
      a[(d = l[u]).i] = d.x(c);
    return a.join("");
  });
}
function Ro(e, t) {
  var n = typeof t, r;
  return t == null || n === "boolean" ? Ll(t) : (n === "number" ? Dt : n === "string" ? (r = Bn(t)) ? (t = r, yi) : yp : t instanceof Bn ? yi : t instanceof Date ? K_ : Y_(t) ? G_ : Array.isArray(t) ? X_ : typeof t.valueOf != "function" && typeof t.toString != "function" || isNaN(t) ? Z_ : Dt)(e, t);
}
var nc = 180 / Math.PI, Ha = {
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
var Or;
function e$(e) {
  const t = new (typeof DOMMatrix == "function" ? DOMMatrix : WebKitCSSMatrix)(e + "");
  return t.isIdentity ? Ha : wp(t.a, t.b, t.c, t.d, t.e, t.f);
}
function t$(e) {
  return e == null || (Or || (Or = document.createElementNS("http://www.w3.org/2000/svg", "g")), Or.setAttribute("transform", e), !(e = Or.transform.baseVal.consolidate())) ? Ha : (e = e.matrix, wp(e.a, e.b, e.c, e.d, e.e, e.f));
}
function bp(e, t, n, r) {
  function o(c) {
    return c.length ? c.pop() + " " : "";
  }
  function i(c, u, d, p, h, w) {
    if (c !== d || u !== p) {
      var b = h.push("translate(", null, t, null, n);
      w.push({ i: b - 4, x: Dt(c, d) }, { i: b - 2, x: Dt(u, p) });
    } else (d || p) && h.push("translate(" + d + t + p + n);
  }
  function s(c, u, d, p) {
    c !== u ? (c - u > 180 ? u += 360 : u - c > 180 && (c += 360), p.push({ i: d.push(o(d) + "rotate(", null, r) - 2, x: Dt(c, u) })) : u && d.push(o(d) + "rotate(" + u + r);
  }
  function a(c, u, d, p) {
    c !== u ? p.push({ i: d.push(o(d) + "skewX(", null, r) - 2, x: Dt(c, u) }) : u && d.push(o(d) + "skewX(" + u + r);
  }
  function l(c, u, d, p, h, w) {
    if (c !== d || u !== p) {
      var b = h.push(o(h) + "scale(", null, ",", null, ")");
      w.push({ i: b - 4, x: Dt(c, d) }, { i: b - 2, x: Dt(u, p) });
    } else (d !== 1 || p !== 1) && h.push(o(h) + "scale(" + d + "," + p + ")");
  }
  return function(c, u) {
    var d = [], p = [];
    return c = e(c), u = e(u), i(c.translateX, c.translateY, u.translateX, u.translateY, d, p), s(c.rotate, u.rotate, d, p), a(c.skewX, u.skewX, d, p), l(c.scaleX, c.scaleY, u.scaleX, u.scaleY, d, p), c = u = null, function(h) {
      for (var w = -1, b = p.length, m; ++w < b; )
        d[(m = p[w]).i] = m.x(h);
      return d.join("");
    };
  };
}
var n$ = bp(e$, "px, ", "px)", "deg)"), o$ = bp(t$, ", ", ")", ")"), r$ = 1e-12;
function oc(e) {
  return ((e = Math.exp(e)) + 1 / e) / 2;
}
function i$(e) {
  return ((e = Math.exp(e)) - 1 / e) / 2;
}
function s$(e) {
  return ((e = Math.exp(2 * e)) - 1) / (e + 1);
}
const Zr = (function e(t, n, r) {
  function o(i, s) {
    var a = i[0], l = i[1], c = i[2], u = s[0], d = s[1], p = s[2], h = u - a, w = d - l, b = h * h + w * w, m, $;
    if (b < r$)
      $ = Math.log(p / c) / t, m = function(B) {
        return [
          a + B * h,
          l + B * w,
          c * Math.exp(t * B * $)
        ];
      };
    else {
      var C = Math.sqrt(b), E = (p * p - c * c + r * b) / (2 * c * n * C), g = (p * p - c * c - r * b) / (2 * p * n * C), x = Math.log(Math.sqrt(E * E + 1) - E), k = Math.log(Math.sqrt(g * g + 1) - g);
      $ = (k - x) / t, m = function(B) {
        var O = B * $, A = oc(x), R = c / (n * C) * (A * s$(t * O + x) - i$(x));
        return [
          a + R * h,
          l + R * w,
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
var io = 0, Co = 0, _o = 0, kp = 1e3, wi, No, bi = 0, Vn = 0, ji = 0, Wo = typeof performance == "object" && performance.now ? performance : Date, _p = typeof window == "object" && window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : function(e) {
  setTimeout(e, 17);
};
function Bl() {
  return Vn || (_p(a$), Vn = Wo.now() + ji);
}
function a$() {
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
    n = (n == null ? Bl() : +n) + (t == null ? 0 : +t), !this._next && No !== this && (No ? No._next = this : wi = this, No = this), this._call = e, this._time = n, Ua();
  },
  stop: function() {
    this._call && (this._call = null, this._time = 1 / 0, Ua());
  }
};
function $p(e, t, n) {
  var r = new ki();
  return r.restart(e, t, n), r;
}
function l$() {
  Bl(), ++io;
  for (var e = wi, t; e; )
    (t = Vn - e._time) >= 0 && e._call.call(void 0, t), e = e._next;
  --io;
}
function rc() {
  Vn = (bi = Wo.now()) + ji, io = Co = 0;
  try {
    l$();
  } finally {
    io = 0, c$(), Vn = 0;
  }
}
function u$() {
  var e = Wo.now(), t = e - bi;
  t > kp && (ji -= t, bi = e);
}
function c$() {
  for (var e, t = wi, n, r = 1 / 0; t; )
    t._call ? (r > t._time && (r = t._time), e = t, t = t._next) : (n = t._next, t._next = null, t = e ? e._next = n : wi = n);
  No = e, Ua(r);
}
function Ua(e) {
  if (!io) {
    Co && (Co = clearTimeout(Co));
    var t = e - Vn;
    t > 24 ? (e < 1 / 0 && (Co = setTimeout(rc, e - Wo.now() - ji)), _o && (_o = clearInterval(_o))) : (_o || (bi = Wo.now(), _o = setInterval(u$, kp)), io = 1, _p(rc));
  }
}
function ic(e, t, n) {
  var r = new ki();
  return t = t == null ? 0 : +t, r.restart((o) => {
    r.stop(), e(o + t);
  }, t, n), r;
}
var d$ = qi("start", "end", "cancel", "interrupt"), f$ = [], Ep = 0, sc = 1, qa = 2, Jr = 3, ac = 4, Wa = 5, Qr = 6;
function Gi(e, t, n, r, o, i) {
  var s = e.__transition;
  if (!s)
    e.__transition = {};
  else if (n in s)
    return;
  p$(e, n, {
    name: t,
    index: r,
    // For context during callback.
    group: o,
    // For context during callback.
    on: d$,
    tween: f$,
    time: i.time,
    delay: i.delay,
    duration: i.duration,
    ease: i.ease,
    timer: null,
    state: Ep
  });
}
function Vl(e, t) {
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
function p$(e, t, n) {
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
    }), n.state = qa, n.on.call("start", e, e.__data__, n.index, n.group), n.state === qa) {
      for (n.state = Jr, o = new Array(p = n.tween.length), u = 0, d = -1; u < p; ++u)
        (h = n.tween[u].value.call(e, e.__data__, n.index, n.group)) && (o[++d] = h);
      o.length = d + 1;
    }
  }
  function a(c) {
    for (var u = c < n.duration ? n.ease.call(null, c / n.duration) : (n.timer.restart(l), n.state = Wa, 1), d = -1, p = o.length; ++d < p; )
      o[d].call(e, u);
    n.state === Wa && (n.on.call("end", e, e.__data__, n.index, n.group), l());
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
      o = r.state > qa && r.state < Wa, r.state = Qr, r.timer.stop(), r.on.call(o ? "interrupt" : "cancel", e, e.__data__, r.index, r.group), delete n[s];
    }
    i && delete e.__transition;
  }
}
function h$(e) {
  return this.each(function() {
    ei(this, e);
  });
}
function v$(e, t) {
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
function g$(e, t, n) {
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
function m$(e, t) {
  var n = this._id;
  if (e += "", arguments.length < 2) {
    for (var r = Mt(this.node(), n).tween, o = 0, i = r.length, s; o < i; ++o)
      if ((s = r[o]).name === e)
        return s.value;
    return null;
  }
  return this.each((t == null ? v$ : g$)(n, e, t));
}
function Fl(e, t, n) {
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
function y$(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function w$(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function b$(e, t, n) {
  var r, o = n + "", i;
  return function() {
    var s = this.getAttribute(e);
    return s === o ? null : s === r ? i : i = t(r = s, n);
  };
}
function k$(e, t, n) {
  var r, o = n + "", i;
  return function() {
    var s = this.getAttributeNS(e.space, e.local);
    return s === o ? null : s === r ? i : i = t(r = s, n);
  };
}
function _$(e, t, n) {
  var r, o, i;
  return function() {
    var s, a = n(this), l;
    return a == null ? void this.removeAttribute(e) : (s = this.getAttribute(e), l = a + "", s === l ? null : s === r && l === o ? i : (o = l, i = t(r = s, a)));
  };
}
function $$(e, t, n) {
  var r, o, i;
  return function() {
    var s, a = n(this), l;
    return a == null ? void this.removeAttributeNS(e.space, e.local) : (s = this.getAttributeNS(e.space, e.local), l = a + "", s === l ? null : s === r && l === o ? i : (o = l, i = t(r = s, a)));
  };
}
function E$(e, t) {
  var n = Wi(e), r = n === "transform" ? o$ : xp;
  return this.attrTween(e, typeof t == "function" ? (n.local ? $$ : _$)(n, r, Fl(this, "attr." + e, t)) : t == null ? (n.local ? w$ : y$)(n) : (n.local ? k$ : b$)(n, r, t));
}
function x$(e, t) {
  return function(n) {
    this.setAttribute(e, t.call(this, n));
  };
}
function S$(e, t) {
  return function(n) {
    this.setAttributeNS(e.space, e.local, t.call(this, n));
  };
}
function C$(e, t) {
  var n, r;
  function o() {
    var i = t.apply(this, arguments);
    return i !== r && (n = (r = i) && S$(e, i)), n;
  }
  return o._value = t, o;
}
function N$(e, t) {
  var n, r;
  function o() {
    var i = t.apply(this, arguments);
    return i !== r && (n = (r = i) && x$(e, i)), n;
  }
  return o._value = t, o;
}
function I$(e, t) {
  var n = "attr." + e;
  if (arguments.length < 2)
    return (n = this.tween(n)) && n._value;
  if (t == null)
    return this.tween(n, null);
  if (typeof t != "function")
    throw new Error();
  var r = Wi(e);
  return this.tween(n, (r.local ? C$ : N$)(r, t));
}
function T$(e, t) {
  return function() {
    Vl(this, e).delay = +t.apply(this, arguments);
  };
}
function M$(e, t) {
  return t = +t, function() {
    Vl(this, e).delay = t;
  };
}
function O$(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? T$ : M$)(t, e)) : Mt(this.node(), t).delay;
}
function A$(e, t) {
  return function() {
    Wt(this, e).duration = +t.apply(this, arguments);
  };
}
function R$(e, t) {
  return t = +t, function() {
    Wt(this, e).duration = t;
  };
}
function D$(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? A$ : R$)(t, e)) : Mt(this.node(), t).duration;
}
function P$(e, t) {
  if (typeof t != "function")
    throw new Error();
  return function() {
    Wt(this, e).ease = t;
  };
}
function L$(e) {
  var t = this._id;
  return arguments.length ? this.each(P$(t, e)) : Mt(this.node(), t).ease;
}
function B$(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    if (typeof n != "function")
      throw new Error();
    Wt(this, e).ease = n;
  };
}
function V$(e) {
  if (typeof e != "function")
    throw new Error();
  return this.each(B$(this._id, e));
}
function F$(e) {
  typeof e != "function" && (e = op(e));
  for (var t = this._groups, n = t.length, r = new Array(n), o = 0; o < n; ++o)
    for (var i = t[o], s = i.length, a = r[o] = [], l, c = 0; c < s; ++c)
      (l = i[c]) && e.call(l, l.__data__, c, i) && a.push(l);
  return new on(r, this._parents, this._name, this._id);
}
function z$(e) {
  if (e._id !== this._id)
    throw new Error();
  for (var t = this._groups, n = e._groups, r = t.length, o = n.length, i = Math.min(r, o), s = new Array(r), a = 0; a < i; ++a)
    for (var l = t[a], c = n[a], u = l.length, d = s[a] = new Array(u), p, h = 0; h < u; ++h)
      (p = l[h] || c[h]) && (d[h] = p);
  for (; a < r; ++a)
    s[a] = t[a];
  return new on(s, this._parents, this._name, this._id);
}
function H$(e) {
  return (e + "").trim().split(/^|\s+/).every(function(t) {
    var n = t.indexOf(".");
    return n >= 0 && (t = t.slice(0, n)), !t || t === "start";
  });
}
function U$(e, t, n) {
  var r, o, i = H$(t) ? Vl : Wt;
  return function() {
    var s = i(this, e), a = s.on;
    a !== r && (o = (r = a).copy()).on(t, n), s.on = o;
  };
}
function q$(e, t) {
  var n = this._id;
  return arguments.length < 2 ? Mt(this.node(), n).on.on(e) : this.each(U$(n, e, t));
}
function W$(e) {
  return function() {
    var t = this.parentNode;
    for (var n in this.__transition)
      if (+n !== e)
        return;
    t && t.removeChild(this);
  };
}
function j$() {
  return this.on("end.remove", W$(this._id));
}
function G$(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = Rl(e));
  for (var r = this._groups, o = r.length, i = new Array(o), s = 0; s < o; ++s)
    for (var a = r[s], l = a.length, c = i[s] = new Array(l), u, d, p = 0; p < l; ++p)
      (u = a[p]) && (d = e.call(u, u.__data__, p, a)) && ("__data__" in u && (d.__data__ = u.__data__), c[p] = d, Gi(c[p], t, n, p, c, Mt(u, n)));
  return new on(i, this._parents, t, n);
}
function Y$(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = np(e));
  for (var r = this._groups, o = r.length, i = [], s = [], a = 0; a < o; ++a)
    for (var l = r[a], c = l.length, u, d = 0; d < c; ++d)
      if (u = l[d]) {
        for (var p = e.call(u, u.__data__, d, l), h, w = Mt(u, n), b = 0, m = p.length; b < m; ++b)
          (h = p[b]) && Gi(h, t, n, b, p, w);
        i.push(p), s.push(u);
      }
  return new on(i, s, t, n);
}
var X$ = ir.prototype.constructor;
function K$() {
  return new X$(this._groups, this._parents);
}
function Z$(e, t) {
  var n, r, o;
  return function() {
    var i = ro(this, e), s = (this.style.removeProperty(e), ro(this, e));
    return i === s ? null : i === n && s === r ? o : o = t(n = i, r = s);
  };
}
function Sp(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function J$(e, t, n) {
  var r, o = n + "", i;
  return function() {
    var s = ro(this, e);
    return s === o ? null : s === r ? i : i = t(r = s, n);
  };
}
function Q$(e, t, n) {
  var r, o, i;
  return function() {
    var s = ro(this, e), a = n(this), l = a + "";
    return a == null && (l = a = (this.style.removeProperty(e), ro(this, e))), s === l ? null : s === r && l === o ? i : (o = l, i = t(r = s, a));
  };
}
function eE(e, t) {
  var n, r, o, i = "style." + t, s = "end." + i, a;
  return function() {
    var l = Wt(this, e), c = l.on, u = l.value[i] == null ? a || (a = Sp(t)) : void 0;
    (c !== n || o !== u) && (r = (n = c).copy()).on(s, o = u), l.on = r;
  };
}
function tE(e, t, n) {
  var r = (e += "") == "transform" ? n$ : xp;
  return t == null ? this.styleTween(e, Z$(e, r)).on("end.style." + e, Sp(e)) : typeof t == "function" ? this.styleTween(e, Q$(e, r, Fl(this, "style." + e, t))).each(eE(this._id, e)) : this.styleTween(e, J$(e, r, t), n).on("end.style." + e, null);
}
function nE(e, t, n) {
  return function(r) {
    this.style.setProperty(e, t.call(this, r), n);
  };
}
function oE(e, t, n) {
  var r, o;
  function i() {
    var s = t.apply(this, arguments);
    return s !== o && (r = (o = s) && nE(e, s, n)), r;
  }
  return i._value = t, i;
}
function rE(e, t, n) {
  var r = "style." + (e += "");
  if (arguments.length < 2)
    return (r = this.tween(r)) && r._value;
  if (t == null)
    return this.tween(r, null);
  if (typeof t != "function")
    throw new Error();
  return this.tween(r, oE(e, t, n ?? ""));
}
function iE(e) {
  return function() {
    this.textContent = e;
  };
}
function sE(e) {
  return function() {
    var t = e(this);
    this.textContent = t ?? "";
  };
}
function aE(e) {
  return this.tween("text", typeof e == "function" ? sE(Fl(this, "text", e)) : iE(e == null ? "" : e + ""));
}
function lE(e) {
  return function(t) {
    this.textContent = e.call(this, t);
  };
}
function uE(e) {
  var t, n;
  function r() {
    var o = e.apply(this, arguments);
    return o !== n && (t = (n = o) && lE(o)), t;
  }
  return r._value = e, r;
}
function cE(e) {
  var t = "text";
  if (arguments.length < 1)
    return (t = this.tween(t)) && t._value;
  if (e == null)
    return this.tween(t, null);
  if (typeof e != "function")
    throw new Error();
  return this.tween(t, uE(e));
}
function dE() {
  for (var e = this._name, t = this._id, n = Cp(), r = this._groups, o = r.length, i = 0; i < o; ++i)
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
function fE() {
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
var pE = 0;
function on(e, t, n, r) {
  this._groups = e, this._parents = t, this._name = n, this._id = r;
}
function Cp() {
  return ++pE;
}
var Yt = ir.prototype;
on.prototype = {
  constructor: on,
  select: G$,
  selectAll: Y$,
  selectChild: Yt.selectChild,
  selectChildren: Yt.selectChildren,
  filter: F$,
  merge: z$,
  selection: K$,
  transition: dE,
  call: Yt.call,
  nodes: Yt.nodes,
  node: Yt.node,
  size: Yt.size,
  empty: Yt.empty,
  each: Yt.each,
  on: q$,
  attr: E$,
  attrTween: I$,
  style: tE,
  styleTween: rE,
  text: aE,
  textTween: cE,
  remove: j$,
  tween: m$,
  delay: O$,
  duration: D$,
  ease: L$,
  easeVarying: V$,
  end: fE,
  [Symbol.iterator]: Yt[Symbol.iterator]
};
function hE(e) {
  return ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
}
var vE = {
  time: null,
  // Set on use.
  delay: 0,
  duration: 250,
  ease: hE
};
function gE(e, t) {
  for (var n; !(n = e.__transition) || !(n = n[t]); )
    if (!(e = e.parentNode))
      throw new Error(`transition ${t} not found`);
  return n;
}
function mE(e) {
  var t, n;
  e instanceof on ? (t = e._id, e = e._name) : (t = Cp(), (n = vE).time = Bl(), e = e == null ? null : e + "");
  for (var r = this._groups, o = r.length, i = 0; i < o; ++i)
    for (var s = r[i], a = s.length, l, c = 0; c < a; ++c)
      (l = s[c]) && Gi(l, e, t, c, s, n || gE(l, t));
  return new on(r, this._parents, e, t);
}
ir.prototype.interrupt = h$;
ir.prototype.transition = mE;
const Ar = (e) => () => e;
function yE(e, {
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
function xs(e) {
  e.stopImmediatePropagation();
}
function $o(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function wE(e) {
  return (!e.ctrlKey || e.type === "wheel") && !e.button;
}
function bE() {
  var e = this;
  return e instanceof SVGElement ? (e = e.ownerSVGElement || e, e.hasAttribute("viewBox") ? (e = e.viewBox.baseVal, [[e.x, e.y], [e.x + e.width, e.y + e.height]]) : [[0, 0], [e.width.baseVal.value, e.height.baseVal.value]]) : [[0, 0], [e.clientWidth, e.clientHeight]];
}
function lc() {
  return this.__zoom || so;
}
function kE(e) {
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * (e.ctrlKey ? 10 : 1);
}
function _E() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function $E(e, t, n) {
  var r = e.invertX(t[0][0]) - n[0][0], o = e.invertX(t[1][0]) - n[1][0], i = e.invertY(t[0][1]) - n[0][1], s = e.invertY(t[1][1]) - n[1][1];
  return e.translate(
    o > r ? (r + o) / 2 : Math.min(0, r) || Math.max(0, o),
    s > i ? (i + s) / 2 : Math.min(0, i) || Math.max(0, s)
  );
}
function EE() {
  var e = wE, t = bE, n = $E, r = kE, o = _E, i = [0, 1 / 0], s = [[-1 / 0, -1 / 0], [1 / 0, 1 / 0]], a = 250, l = Zr, c = qi("start", "zoom", "end"), u, d, p, h = 500, w = 150, b = 0, m = 10;
  function $(_) {
    _.property("__zoom", lc).on("wheel.zoom", O, { passive: !1 }).on("mousedown.zoom", A).on("dblclick.zoom", R).filter(o).on("touchstart.zoom", D).on("touchmove.zoom", T).on("touchend.zoom touchcancel.zoom", H).style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  $.transform = function(_, I, S, L) {
    var V = _.selection ? _.selection() : _;
    V.property("__zoom", lc), _ !== V ? x(_, I, S, L) : V.interrupt().each(function() {
      k(this, arguments).event(L).start().zoom(null, typeof I == "function" ? I.apply(this, arguments) : I).end();
    });
  }, $.scaleBy = function(_, I, S, L) {
    $.scaleTo(_, function() {
      var V = this.__zoom.k, q = typeof I == "function" ? I.apply(this, arguments) : I;
      return V * q;
    }, S, L);
  }, $.scaleTo = function(_, I, S, L) {
    $.transform(_, function() {
      var V = t.apply(this, arguments), q = this.__zoom, J = S == null ? g(V) : typeof S == "function" ? S.apply(this, arguments) : S, ie = q.invert(J), fe = typeof I == "function" ? I.apply(this, arguments) : I;
      return n(E(C(q, fe), J, ie), V, s);
    }, S, L);
  }, $.translateBy = function(_, I, S, L) {
    $.transform(_, function() {
      return n(this.__zoom.translate(
        typeof I == "function" ? I.apply(this, arguments) : I,
        typeof S == "function" ? S.apply(this, arguments) : S
      ), t.apply(this, arguments), s);
    }, null, L);
  }, $.translateTo = function(_, I, S, L, V) {
    $.transform(_, function() {
      var q = t.apply(this, arguments), J = this.__zoom, ie = L == null ? g(q) : typeof L == "function" ? L.apply(this, arguments) : L;
      return n(so.translate(ie[0], ie[1]).scale(J.k).translate(
        typeof I == "function" ? -I.apply(this, arguments) : -I,
        typeof S == "function" ? -S.apply(this, arguments) : -S
      ), q, s);
    }, L, V);
  };
  function C(_, I) {
    return I = Math.max(i[0], Math.min(i[1], I)), I === _.k ? _ : new Zt(I, _.x, _.y);
  }
  function E(_, I, S) {
    var L = I[0] - S[0] * _.k, V = I[1] - S[1] * _.k;
    return L === _.x && V === _.y ? _ : new Zt(_.k, L, V);
  }
  function g(_) {
    return [(+_[0][0] + +_[1][0]) / 2, (+_[0][1] + +_[1][1]) / 2];
  }
  function x(_, I, S, L) {
    _.on("start.zoom", function() {
      k(this, arguments).event(L).start();
    }).on("interrupt.zoom end.zoom", function() {
      k(this, arguments).event(L).end();
    }).tween("zoom", function() {
      var V = this, q = arguments, J = k(V, q).event(L), ie = t.apply(V, q), fe = S == null ? g(ie) : typeof S == "function" ? S.apply(V, q) : S, Z = Math.max(ie[1][0] - ie[0][0], ie[1][1] - ie[0][1]), ee = V.__zoom, te = typeof I == "function" ? I.apply(V, q) : I, Y = l(ee.invert(fe).concat(Z / ee.k), te.invert(fe).concat(Z / te.k));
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
  function k(_, I, S) {
    return !S && _.__zooming || new B(_, I);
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
        new yE(_, {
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
    var S = k(this, I).event(_), L = this.__zoom, V = Math.max(i[0], Math.min(i[1], L.k * Math.pow(2, r.apply(this, arguments)))), q = At(_);
    if (S.wheel)
      (S.mouse[0][0] !== q[0] || S.mouse[0][1] !== q[1]) && (S.mouse[1] = L.invert(S.mouse[0] = q)), clearTimeout(S.wheel);
    else {
      if (L.k === V)
        return;
      S.mouse = [q, L.invert(q)], ei(this), S.start();
    }
    $o(_), S.wheel = setTimeout(J, w), S.zoom("mouse", n(E(C(L, V), S.mouse[0], S.mouse[1]), S.extent, s));
    function J() {
      S.wheel = null, S.end();
    }
  }
  function A(_, ...I) {
    if (p || !e.apply(this, arguments))
      return;
    var S = _.currentTarget, L = k(this, I, !0).event(_), V = xt(_.view).on("mousemove.zoom", fe, !0).on("mouseup.zoom", Z, !0), q = At(_, S), J = _.clientX, ie = _.clientY;
    pp(_.view), xs(_), L.mouse = [q, this.__zoom.invert(q)], ei(this), L.start();
    function fe(ee) {
      if ($o(ee), !L.moved) {
        var te = ee.clientX - J, Y = ee.clientY - ie;
        L.moved = te * te + Y * Y > b;
      }
      L.event(ee).zoom("mouse", n(E(L.that.__zoom, L.mouse[0] = At(ee, S), L.mouse[1]), L.extent, s));
    }
    function Z(ee) {
      V.on("mousemove.zoom mouseup.zoom", null), hp(ee.view, L.moved), $o(ee), L.event(ee).end();
    }
  }
  function R(_, ...I) {
    if (e.apply(this, arguments)) {
      var S = this.__zoom, L = At(_.changedTouches ? _.changedTouches[0] : _, this), V = S.invert(L), q = S.k * (_.shiftKey ? 0.5 : 2), J = n(E(C(S, q), L, V), t.apply(this, I), s);
      $o(_), a > 0 ? xt(this).transition().duration(a).call(x, J, L, _) : xt(this).call($.transform, J, L, _);
    }
  }
  function D(_, ...I) {
    if (e.apply(this, arguments)) {
      var S = _.touches, L = S.length, V = k(this, I, _.changedTouches.length === L).event(_), q, J, ie, fe;
      for (xs(_), J = 0; J < L; ++J)
        ie = S[J], fe = At(ie, this), fe = [fe, this.__zoom.invert(fe), ie.identifier], V.touch0 ? !V.touch1 && V.touch0[2] !== fe[2] && (V.touch1 = fe, V.taps = 0) : (V.touch0 = fe, q = !0, V.taps = 1 + !!u);
      u && (u = clearTimeout(u)), q && (V.taps < 2 && (d = fe[0], u = setTimeout(function() {
        u = null;
      }, h)), ei(this), V.start());
    }
  }
  function T(_, ...I) {
    if (this.__zooming) {
      var S = k(this, I).event(_), L = _.changedTouches, V = L.length, q, J, ie, fe;
      for ($o(_), q = 0; q < V; ++q)
        J = L[q], ie = At(J, this), S.touch0 && S.touch0[2] === J.identifier ? S.touch0[0] = ie : S.touch1 && S.touch1[2] === J.identifier && (S.touch1[0] = ie);
      if (J = S.that.__zoom, S.touch1) {
        var Z = S.touch0[0], ee = S.touch0[1], te = S.touch1[0], Y = S.touch1[1], G = (G = te[0] - Z[0]) * G + (G = te[1] - Z[1]) * G, U = (U = Y[0] - ee[0]) * U + (U = Y[1] - ee[1]) * U;
        J = C(J, Math.sqrt(G / U)), ie = [(Z[0] + te[0]) / 2, (Z[1] + te[1]) / 2], fe = [(ee[0] + Y[0]) / 2, (ee[1] + Y[1]) / 2];
      } else if (S.touch0)
        ie = S.touch0[0], fe = S.touch0[1];
      else
        return;
      S.zoom("touch", n(E(J, ie, fe), S.extent, s));
    }
  }
  function H(_, ...I) {
    if (this.__zooming) {
      var S = k(this, I).event(_), L = _.changedTouches, V = L.length, q, J;
      for (xs(_), p && clearTimeout(p), p = setTimeout(function() {
        p = null;
      }, h), q = 0; q < V; ++q)
        J = L[q], S.touch0 && S.touch0[2] === J.identifier ? delete S.touch0 : S.touch1 && S.touch1[2] === J.identifier && delete S.touch1;
      if (S.touch1 && !S.touch0 && (S.touch0 = S.touch1, delete S.touch1), S.touch0)
        S.touch0[1] = this.__zoom.invert(S.touch0[0]);
      else if (S.end(), S.taps === 2 && (J = At(J, this), Math.hypot(d[0] - J[0], d[1] - J[1]) < m)) {
        var ie = xt(this).on("dblclick.zoom");
        ie && ie.apply(this, arguments);
      }
    }
  }
  return $.wheelDelta = function(_) {
    return arguments.length ? (r = typeof _ == "function" ? _ : Ar(+_), $) : r;
  }, $.filter = function(_) {
    return arguments.length ? (e = typeof _ == "function" ? _ : Ar(!!_), $) : e;
  }, $.touchable = function(_) {
    return arguments.length ? (o = typeof _ == "function" ? _ : Ar(!!_), $) : o;
  }, $.extent = function(_) {
    return arguments.length ? (t = typeof _ == "function" ? _ : Ar([[+_[0][0], +_[0][1]], [+_[1][0], +_[1][1]]]), $) : t;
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
var ke = /* @__PURE__ */ ((e) => (e.Left = "left", e.Top = "top", e.Right = "right", e.Bottom = "bottom", e))(ke || {}), zl = /* @__PURE__ */ ((e) => (e.Partial = "partial", e.Full = "full", e))(zl || {}), Nn = /* @__PURE__ */ ((e) => (e.Bezier = "default", e.SimpleBezier = "simple-bezier", e.Straight = "straight", e.Step = "step", e.SmoothStep = "smoothstep", e))(Nn || {}), kn = /* @__PURE__ */ ((e) => (e.Strict = "strict", e.Loose = "loose", e))(kn || {}), _i = /* @__PURE__ */ ((e) => (e.Arrow = "arrow", e.ArrowClosed = "arrowclosed", e))(_i || {}), Do = /* @__PURE__ */ ((e) => (e.Free = "free", e.Vertical = "vertical", e.Horizontal = "horizontal", e))(Do || {}), Np = /* @__PURE__ */ ((e) => (e.TopLeft = "top-left", e.TopCenter = "top-center", e.TopRight = "top-right", e.BottomLeft = "bottom-left", e.BottomCenter = "bottom-center", e.BottomRight = "bottom-right", e))(Np || {});
const xE = ["INPUT", "SELECT", "TEXTAREA"], SE = typeof document < "u" ? document : null;
function ja(e) {
  var t, n;
  const r = ((n = (t = e.composedPath) == null ? void 0 : t.call(e)) == null ? void 0 : n[0]) || e.target, o = typeof r?.hasAttribute == "function" ? r.hasAttribute("contenteditable") : !1, i = typeof r?.closest == "function" ? r.closest(".nokey") : null;
  return xE.includes(r?.nodeName) || o || !!i;
}
function CE(e) {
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
function NE(e, t) {
  return (n) => {
    if (!n.code && !n.key)
      return !1;
    const r = IE(n.code, e);
    return Array.isArray(e) ? e.some((o) => uc(n[r], o, t, n.type === "keyup")) : uc(n[r], e, t, n.type === "keyup");
  };
}
function IE(e, t) {
  return t.includes(e) ? "code" : "key";
}
function Po(e, t) {
  const n = j(() => Pe(t?.target) ?? SE), r = ht(Pe(e) === !0);
  let o = !1;
  const i = /* @__PURE__ */ new Set();
  let s = l(Pe(e));
  Ne(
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
      if (o = CE(c), (!o || o && !p) && ja(c))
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
        if ((!o || o && !u) && ja(c))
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
    return c === null ? (a(), () => !1) : typeof c == "boolean" ? (a(), r.value = c, () => !1) : Array.isArray(c) || typeof c == "string" ? NE(c, i) : c;
  }
  return r;
}
const Ip = "vue-flow__node-desc", Tp = "vue-flow__edge-desc", TE = "vue-flow__aria-live", Mp = ["Enter", " ", "Escape"], Qn = {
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
function Io(e) {
  return Rn(e) && "computedPosition" in e;
}
function Rr(e) {
  return !Number.isNaN(e) && Number.isFinite(e);
}
function ME(e) {
  return Rr(e.width) && Rr(e.height) && Rr(e.x) && Rr(e.y);
}
function OE(e, t, n) {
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
function AE(...e) {
  if (e.length === 3) {
    const [i, s, a] = e;
    return Rp(i, s, a, "target");
  }
  const [t, n] = e, r = typeof t == "string" ? t : t.id;
  return n.filter((i) => _n(i) && i.source === r).map((i) => n.find((s) => Rn(s) && s.id === i.target));
}
function RE(...e) {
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
function DE(e, t) {
  return t.some(
    (n) => _n(n) && n.source === e.source && n.target === e.target && (n.sourceHandle === e.sourceHandle || !n.sourceHandle && !e.sourceHandle) && (n.targetHandle === e.targetHandle || !n.targetHandle && !e.targetHandle)
  );
}
function jo({ x: e, y: t }, { x: n, y: r, zoom: o }) {
  return {
    x: e * o + n,
    y: t * o + r
  };
}
function Go({ x: e, y: t }, { x: n, y: r, zoom: o }, i = !1, s = [1, 1]) {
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
function PE(e, t) {
  return Lp(Pp(xi(e), xi(t)));
}
function Hl(e) {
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
    ...Go(t, n),
    width: t.width / n.zoom,
    height: t.height / n.zoom
  }, s = [];
  for (const a of e) {
    const { dimensions: l, selectable: c = !0, hidden: u = !1 } = a, d = l.width ?? a.width ?? null, p = l.height ?? a.height ?? null;
    if (o && !c || u)
      continue;
    const h = Ei(i, $i(a)), w = d === null || p === null, b = r && h > 0, m = (d ?? 0) * (p ?? 0);
    (w || b || h >= m || a.dragging) && s.push(a);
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
  return ar(`The padding value "${e}" is invalid. Please provide a number or a string with a valid unit (px or %).`), 0;
}
function LE(e, t, n) {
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
function BE(e, t, n, r, o, i) {
  const { x: s, y: a } = jo(e, { x: t, y: n, zoom: r }), { x: l, y: c } = jo(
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
  const s = LE(i, t, n), a = (t - s.x) / e.width, l = (n - s.y) / e.height, c = Math.min(a, l), u = rn(c, r, o), d = e.x + e.width / 2, p = e.y + e.height / 2, h = t / 2 - d * u, w = n / 2 - p * u, b = BE(e, h, w, u, t, n), m = {
    left: Math.min(b.left - s.left, 0),
    top: Math.min(b.top - s.top, 0),
    right: Math.min(b.right - s.right, 0),
    bottom: Math.min(b.bottom - s.bottom, 0)
  };
  return {
    x: h - m.left + m.right,
    y: w - m.top + m.bottom,
    zoom: u
  };
}
function VE(e, t) {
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
function Yo(e, t) {
  return typeof e > "u" ? "" : typeof e == "string" ? e : `${t ? `${t}__` : ""}${Object.keys(e).sort().map((r) => `${r}=${e[r]}`).join("&")}`;
}
function Ga(e) {
  const t = e.ctrlKey && Xo() ? 10 : 1;
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * t;
}
function fc(e, t, n) {
  return e < t ? rn(Math.abs(e - t), 1, t) / t : e > n ? -rn(Math.abs(e - n), 1, t) / t : 0;
}
function Fp(e, t, n = 15, r = 40) {
  const o = fc(e.x, r, t.width - r) * n, i = fc(e.y, r, t.height - r) * n;
  return [o, i];
}
function Ss(e, t) {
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
            if (Io(s) && (typeof a.position < "u" && (s.position = a.position), typeof a.dragging < "u" && (s.dragging = a.dragging), s.expandParent && s.parentNode)) {
              const l = t[i.indexOf(s.parentNode)];
              l && Io(l) && Ss(s, l);
            }
            break;
          case "dimensions":
            if (Io(s) && (typeof a.dimensions < "u" && (s.dimensions = a.dimensions), typeof a.updateStyle < "u" && a.updateStyle && (s.style = {
              ...s.style || {},
              width: `${(n = a.dimensions) == null ? void 0 : n.width}px`,
              height: `${(r = a.dimensions) == null ? void 0 : r.height}px`
            }), typeof a.resizing < "u" && (s.resizing = a.resizing), s.expandParent && s.parentNode)) {
              const l = t[i.indexOf(s.parentNode)];
              l && Io(l) && (!!l.dimensions.width && !!l.dimensions.height ? Ss(s, l) : qe(() => {
                Ss(s, l);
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
      return zo(h), { off: h };
    },
    off: c,
    trigger: (p) => {
      const h = [n];
      return o() ? h.push(...t) : e && h.push(e), Promise.allSettled(h.map((w) => w(p)));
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
function FE(e, t, n, r) {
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
function Cs({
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
function zp(e) {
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
function zE(e, t, n) {
  const [r, o, i, s] = typeof e != "string" ? zp(e.padding) : [0, 0, 0, 0];
  return n && typeof n.computedPosition.x < "u" && typeof n.computedPosition.y < "u" && typeof n.dimensions.width < "u" && typeof n.dimensions.height < "u" ? [
    [n.computedPosition.x + s, n.computedPosition.y + r],
    [
      n.computedPosition.x + n.dimensions.width - o,
      n.computedPosition.y + n.dimensions.height - i
    ]
  ] : !1;
}
function HE(e, t, n, r) {
  let o = e.extent || n;
  if ((o === "parent" || !Array.isArray(o) && o?.range === "parent") && !e.expandParent)
    if (e.parentNode && r && e.dimensions.width && e.dimensions.height) {
      const i = zE(o, e, r);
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
    const [i, s, a, l] = zp(o.padding), c = r?.computedPosition.x || 0, u = r?.computedPosition.y || 0;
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
function UE({ width: e, height: t }, n) {
  return [n[0], [n[1][0] - (e || 0), n[1][1] - (t || 0)]];
}
function Ul(e, t, n, r, o) {
  const i = UE(e.dimensions, HE(e, n, r, o)), s = Op(t, i);
  return {
    position: {
      x: s.x - (o?.computedPosition.x || 0),
      y: s.y - (o?.computedPosition.y || 0)
    },
    computedPosition: s
  };
}
function ao(e, t, n = ke.Left, r = !1) {
  const o = (t?.x ?? 0) + e.computedPosition.x, i = (t?.y ?? 0) + e.computedPosition.y, { width: s, height: a } = t ?? GE(e);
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
function qE({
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
function WE(e, t, n = !1) {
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
function ql(e) {
  return "clientX" in e;
}
function jE(e) {
  return "sourceEvent" in e;
}
function Pt(e, t) {
  const n = ql(e);
  let r, o;
  return n ? (r = e.clientX, o = e.clientY) : "touches" in e && e.touches.length > 0 ? (r = e.touches[0].clientX, o = e.touches[0].clientY) : "changedTouches" in e && e.changedTouches.length > 0 ? (r = e.changedTouches[0].clientX, o = e.changedTouches[0].clientY) : (r = 0, o = 0), {
    x: r - (t?.left ?? 0),
    y: o - (t?.top ?? 0)
  };
}
const Xo = () => {
  var e;
  return typeof navigator < "u" && ((e = navigator?.userAgent) == null ? void 0 : e.indexOf("Mac")) >= 0;
};
function GE(e) {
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
const YE = () => !0;
function Ns(e) {
  e?.classList.remove("valid", "connecting", "vue-flow__handle-valid", "vue-flow__handle-connecting");
}
function XE(e, t, n) {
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
const KE = 250;
function ZE(e, t, n, r) {
  var o, i;
  let s = [], a = Number.POSITIVE_INFINITY;
  const l = XE(e, n, t + KE);
  for (const c of l) {
    const u = [...((o = c.handleBounds) == null ? void 0 : o.source) ?? [], ...((i = c.handleBounds) == null ? void 0 : i.target) ?? []];
    for (const d of u) {
      if (r.nodeId === d.nodeId && r.type === d.type && r.id === d.id)
        continue;
      const { x: p, y: h } = ao(c, d, d.position, !0), w = Math.sqrt((p - e.x) ** 2 + (h - e.y) ** 2);
      w > t || (w < a ? (s = [{ ...d, x: p, y: h }], a = w) : w === a && s.push({ ...d, x: p, y: h }));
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
  isValidConnection: c = YE
}, u, d, p, h) {
  const w = i === "target", b = t ? s.querySelector(`.${a}-flow__handle[data-id="${l}-${t?.nodeId}-${t?.id}-${t?.type}"]`) : null, { x: m, y: $ } = Pt(e), C = s.elementFromPoint(m, $), E = C?.classList.contains(`${a}-flow__handle`) ? C : b, g = {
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
      source: w ? k : r,
      sourceHandle: w ? B : o,
      target: w ? r : k,
      targetHandle: w ? o : B
    };
    g.connection = R;
    const T = O && A && (n === kn.Strict ? w && x === "source" || !w && x === "target" : k !== r || B !== o);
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
function JE(e, t) {
  let n = null;
  return t ? n = "valid" : e && !t && (n = "invalid"), n;
}
function QE(e, t) {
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
const Ya = {
  [ke.Left]: ke.Right,
  [ke.Right]: ke.Left,
  [ke.Top]: ke.Bottom,
  [ke.Bottom]: ke.Top
}, ex = ["production", "prod"];
function ar(e, ...t) {
  qp() && console.warn(`[Vue Flow]: ${e}`, ...t);
}
function qp() {
  return !ex.includes("production");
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
function Xa(e, t, n, r, o, i = !1, s) {
  o.value = !1, e.selected ? (i || e.selected && t) && (r([e]), qe(() => {
    s.blur();
  })) : n([e]);
}
function Ke(e) {
  return typeof f(e) < "u";
}
function tx(e, t, n, r) {
  if (!e || !e.source || !e.target)
    return n(new nt(Qe.EDGE_INVALID, e?.id ?? "[ID UNKNOWN]")), !1;
  let o;
  return _n(e) ? o = e : o = {
    ...e,
    id: Dp(e)
  }, o = Ap(o, void 0, r), DE(o, t) ? !1 : o;
}
function nx(e, t, n, r, o) {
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
    const a = OE(s, t(s.id), s.parentNode);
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
function Is(e, t, n) {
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
function Ts(e, t, n, r, o, i, s, a) {
  const l = [];
  for (const c of e) {
    const u = _n(c) ? c : tx(c, a, o, i);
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
const Sc = Symbol("vueFlow"), Wl = Symbol("nodeId"), Wp = Symbol("nodeRef"), ox = Symbol("edgeId"), rx = Symbol("edgeRef"), Ki = Symbol("slots");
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
    multiSelectionActive: w,
    nodesSelectionActive: b,
    selectNodesOnDrag: m,
    removeSelectedElements: $,
    addSelectedNodes: C,
    updateNodePositions: E,
    emits: g
  } = He(), { onStart: x, onDrag: k, onStop: B, onClick: O, el: A, disabled: R, id: D, selectable: T, dragHandle: H } = e, _ = ht(!1);
  let I = [], S, L = null, V = { x: void 0, y: void 0 }, q = { x: 0, y: 0 }, J = null, ie = !1, fe = !1, Z = 0, ee = !1;
  const te = Gp(), Y = ({ x: we, y: ae }) => {
    V = { x: we, y: ae };
    let M = !1;
    if (I = I.map((P) => {
      const z = { x: we - P.distance.x, y: ae - P.distance.y }, { computedPosition: Q } = Ul(
        P,
        n.value ? Xi(z, r.value) : z,
        g.error,
        s.value,
        P.parentNode ? h(P.parentNode) : void 0
      );
      return M = M || P.position.x !== Q.x || P.position.y !== Q.y, P.position = Q, P;
    }), fe = fe || M, !!M && (E(I, !0, !0), _.value = !0, J)) {
      const [P, z] = Cs({
        id: D,
        dragItems: I,
        findNode: h
      });
      k({ event: J, node: P, nodes: z });
    }
  }, G = () => {
    if (!L)
      return;
    const [we, ae] = Fp(q, L, u.value);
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
    !m.value && !w.value && M && (M.selected || $()), M && Pe(T) && m.value && Xa(
      M,
      w.value,
      C,
      $,
      b,
      !1,
      ae
    );
    const P = te(we.sourceEvent);
    if (V = P, I = FE(i.value, d.value, P, D), I.length) {
      const [z, Q] = Cs({
        id: D,
        dragItems: I,
        findNode: h
      });
      x({ event: we.sourceEvent, node: z, nodes: Q });
    }
  }, le = (we, ae) => {
    var M;
    we.sourceEvent.type === "touchmove" && we.sourceEvent.touches.length > 1 || (fe = !1, a.value === 0 && U(we, ae), V = te(we.sourceEvent), L = ((M = t.value) == null ? void 0 : M.getBoundingClientRect()) || null, q = Pt(we.sourceEvent, L));
  }, _e = (we, ae) => {
    const M = te(we.sourceEvent);
    if (!ee && ie && c.value && (ee = !0, G()), !ie) {
      const P = M.xSnapped - (V.x ?? 0), z = M.ySnapped - (V.y ?? 0);
      Math.sqrt(P * P + z * z) > a.value && U(we, ae);
    }
    (V.x !== M.xSnapped || V.y !== M.ySnapped) && I.length && ie && (J = we.sourceEvent, q = Pt(we.sourceEvent, L), Y(M));
  }, Oe = (we) => {
    let ae = !1;
    if (!ie && !_.value && !w.value) {
      const M = we.sourceEvent, P = te(M), z = P.xSnapped - (V.x ?? 0), Q = P.ySnapped - (V.y ?? 0), oe = Math.sqrt(z * z + Q * Q);
      oe !== 0 && oe <= a.value && (O?.(M), ae = !0);
    }
    if (I.length && !ae) {
      fe && (E(I, !1, !1), fe = !1);
      const [M, P] = Cs({
        id: D,
        dragItems: I,
        findNode: h
      });
      B({ event: we.sourceEvent, node: M, nodes: P });
    }
    I = [], _.value = !1, ee = !1, ie = !1, V = { x: void 0, y: void 0 }, cancelAnimationFrame(Z);
  };
  return Ne([() => Pe(R), A], ([we, ae], M, P) => {
    if (ae) {
      const z = xt(ae);
      we || (S = M_().on("start", (Q) => le(Q, ae)).on("drag", (Q) => _e(Q, ae)).on("end", (Q) => Oe(Q)).filter((Q) => {
        const oe = Q.target, ye = Pe(H);
        return !Q.button && (!o.value || !yc(oe, `.${o.value}`, ae) && (!ye || yc(oe, ye, ae)));
      }), z.call(S)), P(() => {
        z.on(".drag", null), S && (S.on("start", null), S.on("drag", null), S.on("end", null));
      });
    }
  }), _;
}
function ix() {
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
function sx(e, t) {
  const n = ix();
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
    const s = ((i = r.value) == null ? void 0 : i.getBoundingClientRect()) ?? { left: 0, top: 0 }, a = jE(o) ? o.sourceEvent : o, { x: l, y: c } = Pt(a, s), u = Go({ x: l, y: c }, e.value), { x: d, y: p } = n.value ? Xi(u, t.value) : u;
    return {
      xSnapped: d,
      ySnapped: p,
      ...u
    };
  };
}
function Dr() {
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
    autoPanOnConnect: w,
    autoPanSpeed: b,
    findNode: m,
    panBy: $,
    startConnection: C,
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
  function _(S) {
    var L;
    const V = Pe(n) === "target", q = ql(S), J = cc(S.target), ie = S.currentTarget;
    if (ie && (q && S.button === 0 || !q)) {
      let fe = function(Ce) {
        M = Pt(Ce, Oe), Y = ZE(
          Go(M, k.value, !1, [1, 1]),
          u.value,
          R.value,
          Q
        ), P || (z(), P = !0);
        const Me = kc(
          Ce,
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
        H = Me.handleDomNode, D = Me.connection, T = QE(!!Y, Me.isValid);
        const Re = {
          // from stays the same
          ...Ie,
          isValid: T,
          to: Me.toHandle && T ? jo({ x: Me.toHandle.x, y: Me.toHandle.y }, k.value) : M,
          toHandle: Me.toHandle,
          toPosition: T && Me.toHandle ? Me.toHandle.position : Ya[Q.position],
          toNode: Me.toHandle ? R.value.get(Me.toHandle.nodeId) : null
        };
        if (T && Y && Ie?.toHandle && Re.toHandle && Ie.toHandle.type === Re.toHandle.type && Ie.toHandle.nodeId === Re.toHandle.nodeId && Ie.toHandle.id === Re.toHandle.id && Ie.to.x === Re.to.x && Ie.to.y === Re.to.y)
          return;
        const Be = Y ?? Me.toHandle;
        if (E(
          Be && T ? jo(
            {
              x: Be.x,
              y: Be.y
            },
            k.value
          ) : M,
          Be,
          JE(!!Be, T)
        ), Ie = Re, !Y && !T && !H)
          return Ns(ae);
        D && D.source !== D.target && H && (Ns(ae), ae = H, H.classList.add("connecting", "vue-flow__handle-connecting"), H.classList.toggle("valid", !!T), H.classList.toggle("vue-flow__handle-valid", !!T));
      }, Z = function(Ce) {
        "touches" in Ce && Ce.touches.length > 0 || ((Y || H) && D && T && (i ? i(Ce, D) : x.connect(D)), x.connectEnd(Ce), o && s?.(Ce), Ns(ae), cancelAnimationFrame(G), g(Ce), P = !1, T = !1, D = null, H = null, J.removeEventListener("mousemove", fe), J.removeEventListener("mouseup", Z), J.removeEventListener("touchmove", fe), J.removeEventListener("touchend", Z));
      };
      const ee = m(Pe(t));
      let te = Pe(r) || A.value || Dr;
      !te && ee && (te = (V ? ee.isValidSourcePos : ee.isValidTargetPos) || Dr);
      let Y, G = 0;
      const { x: U, y: le } = Pt(S), _e = Hp(Pe(o), ie), Oe = (L = l.value) == null ? void 0 : L.getBoundingClientRect();
      if (!Oe || !_e)
        return;
      const we = Up(Pe(t), _e, Pe(e), R.value, c.value);
      if (!we)
        return;
      let ae, M = Pt(S, Oe), P = !1;
      const z = () => {
        if (!w.value)
          return;
        const [Ce, Me] = Fp(M, Oe, b.value);
        $({ x: Ce, y: Me }), G = requestAnimationFrame(z);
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
        toPosition: Ya[Q.position],
        toNode: null
      };
      C(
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
      ), x.connectStart({ event: S, nodeId: Pe(t), handleId: Pe(e), handleType: _e });
      let Ie = $e;
      J.addEventListener("mousemove", fe), J.addEventListener("mouseup", Z), J.addEventListener("touchmove", fe), J.addEventListener("touchend", Z);
    }
  }
  function I(S) {
    var L, V;
    if (!d.value)
      return;
    const q = Pe(n) === "target";
    if (!p.value) {
      x.clickConnectStart({ event: S, nodeId: Pe(t), handleId: Pe(e) }), C(
        {
          nodeId: Pe(t),
          type: Pe(n),
          id: Pe(e),
          position: ke.Top,
          ...Pt(S)
        },
        void 0,
        !0
      );
      return;
    }
    let J = Pe(r) || A.value || Dr;
    const ie = m(Pe(t));
    if (!J && ie && (J = (q ? ie.isValidSourcePos : ie.isValidTargetPos) || Dr), ie && (typeof ie.connectable > "u" ? h.value : ie.connectable) === !1)
      return;
    const fe = cc(S.target), Z = kc(
      S,
      {
        handle: {
          nodeId: Pe(t),
          id: Pe(e),
          type: Pe(n),
          position: ke.Top,
          ...Pt(S)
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
    Z.isValid && Z.connection && !ee && x.connect(Z.connection), x.clickConnectEnd(S), g(S, !0);
  }
  return {
    handlePointerDown: _,
    handleClick: I
  };
}
function ax() {
  return qt(Wl, "");
}
function Xp(e) {
  const t = e ?? ax() ?? "", n = qt(Wp, X(null)), { findNode: r, edges: o, emits: i } = He(), s = r(t);
  return s || i.error(new nt(Qe.NODE_NOT_FOUND, t)), {
    id: t,
    nodeEl: n,
    node: s,
    parentNode: j(() => r(s.parentNode)),
    connectedEdges: j(() => In([s], o.value))
  };
}
function lx() {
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
function ux(e, t) {
  const n = lx();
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
    const u = i.value ? o.value[0] : 5, d = i.value ? o.value[1] : 5, p = c ? 4 : 1, h = l.x * u * p, w = l.y * d * p, b = [];
    for (const m of e.value)
      if (m.draggable || s && typeof m.draggable > "u") {
        const $ = { x: m.computedPosition.x + h, y: m.computedPosition.y + w }, { position: C } = Ul(
          m,
          $,
          a.error,
          t.value,
          m.parentNode ? r(m.parentNode) : void 0
        );
        b.push({
          id: m.id,
          position: C,
          from: m.position,
          distance: { x: l.x, y: l.y },
          dimensions: m.dimensions
        });
      }
    n(b, !0, !1);
  };
}
const Pr = 0.1, cx = (e) => ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
function fn() {
  return ar("Viewport not initialized yet."), Promise.resolve(!1);
}
const dx = {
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
function fx(e) {
  function t(r, o) {
    return new Promise((i) => {
      e.d3Selection && e.d3Zoom ? e.d3Zoom.interpolate(o?.interpolate === "linear" ? Ro : Zr).scaleBy(
        Ms(e.d3Selection, o?.duration, o?.ease, () => {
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
      e.d3Selection && e.d3Zoom ? (l = e.d3Zoom) == null || l.interpolate(s?.interpolate === "linear" ? Ro : Zr).transform(
        Ms(e.d3Selection, s?.duration, s?.ease, () => {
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
      e.d3Selection && e.d3Zoom ? e.d3Zoom.interpolate(i?.interpolate === "linear" ? Ro : Zr).scaleTo(
        Ms(e.d3Selection, i?.duration, i?.ease, () => {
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
      padding: Pr,
      includeHiddenNodes: !1,
      duration: 0
    }) => {
      var i, s;
      const a = [];
      for (const p of e.nodes)
        p.dimensions.width && p.dimensions.height && (o?.includeHiddenNodes || !p.hidden) && (!((i = o.nodes) != null && i.length) || (s = o.nodes) != null && s.length && o.nodes.includes(p.id)) && a.push(p);
      if (!a.length)
        return Promise.resolve(!1);
      const l = Hl(a), { x: c, y: u, zoom: d } = dc(
        l,
        e.dimensions.width,
        e.dimensions.height,
        o.minZoom ?? e.minZoom,
        o.maxZoom ?? e.maxZoom,
        o.padding ?? Pr
      );
      return n(c, u, d, o);
    },
    setCenter: (o, i, s) => {
      const a = typeof s?.zoom < "u" ? s.zoom : e.maxZoom, l = e.dimensions.width / 2 - o * a, c = e.dimensions.height / 2 - i * a;
      return n(l, c, a, s);
    },
    fitBounds: (o, i = { padding: Pr }) => {
      const { x: s, y: a, zoom: l } = dc(
        o,
        e.dimensions.width,
        e.dimensions.height,
        e.minZoom,
        e.maxZoom,
        i.padding ?? Pr
      );
      return n(s, a, l, i);
    },
    project: (o) => Go(o, e.viewport, e.snapToGrid, e.snapGrid),
    screenToFlowCoordinate: (o) => {
      if (e.vueFlowRef) {
        const { x: i, y: s } = e.vueFlowRef.getBoundingClientRect(), a = {
          x: o.x - i,
          y: o.y - s
        };
        return Go(a, e.viewport, e.snapToGrid, e.snapGrid);
      }
      return { x: 0, y: 0 };
    },
    flowToScreenCoordinate: (o) => {
      if (e.vueFlowRef) {
        const { x: i, y: s } = e.vueFlowRef.getBoundingClientRect(), a = {
          x: o.x + i,
          y: o.y + s
        };
        return jo(a, e.viewport);
      }
      return { x: 0, y: 0 };
    }
  } : dx);
}
function Ms(e, t = 0, n = cx, r = () => {
}) {
  const o = typeof t == "number" && t > 0;
  return o || r(), o ? e.transition().duration(t).ease(n).on("end", r) : e;
}
function px(e, t, n) {
  const r = _f(!0);
  return r.run(() => {
    const o = () => {
      r.run(() => {
        let b, m, $ = !!(n.nodes.value.length || n.edges.value.length);
        b = jn([e.modelValue, () => {
          var C, E;
          return (E = (C = e.modelValue) == null ? void 0 : C.value) == null ? void 0 : E.length;
        }], ([C]) => {
          C && Array.isArray(C) && (m?.pause(), n.setElements(C), !m && !$ && C.length ? $ = !0 : m?.resume());
        }), m = jn(
          [n.nodes, n.edges, () => n.edges.value.length, () => n.nodes.value.length],
          ([C, E]) => {
            var g;
            (g = e.modelValue) != null && g.value && Array.isArray(e.modelValue.value) && (b?.pause(), e.modelValue.value = [...C, ...E], qe(() => {
              b?.resume();
            }));
          },
          { immediate: $ }
        ), Gr(() => {
          b?.stop(), m?.stop();
        });
      });
    }, i = () => {
      r.run(() => {
        let b, m, $ = !!n.nodes.value.length;
        b = jn([e.nodes, () => {
          var C, E;
          return (E = (C = e.nodes) == null ? void 0 : C.value) == null ? void 0 : E.length;
        }], ([C]) => {
          C && Array.isArray(C) && (m?.pause(), n.setNodes(C), !m && !$ && C.length ? $ = !0 : m?.resume());
        }), m = jn(
          [n.nodes, () => n.nodes.value.length],
          ([C]) => {
            var E;
            (E = e.nodes) != null && E.value && Array.isArray(e.nodes.value) && (b?.pause(), e.nodes.value = [...C], qe(() => {
              b?.resume();
            }));
          },
          { immediate: $ }
        ), Gr(() => {
          b?.stop(), m?.stop();
        });
      });
    }, s = () => {
      r.run(() => {
        let b, m, $ = !!n.edges.value.length;
        b = jn([e.edges, () => {
          var C, E;
          return (E = (C = e.edges) == null ? void 0 : C.value) == null ? void 0 : E.length;
        }], ([C]) => {
          C && Array.isArray(C) && (m?.pause(), n.setEdges(C), !m && !$ && C.length ? $ = !0 : m?.resume());
        }), m = jn(
          [n.edges, () => n.edges.value.length],
          ([C]) => {
            var E;
            (E = e.edges) != null && E.value && Array.isArray(e.edges.value) && (b?.pause(), e.edges.value = [...C], qe(() => {
              b?.resume();
            }));
          },
          { immediate: $ }
        ), Gr(() => {
          b?.stop(), m?.stop();
        });
      });
    }, a = () => {
      r.run(() => {
        Ne(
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
        Ne(
          () => t.minZoom,
          () => {
            t.minZoom && Ke(t.minZoom) && n.setMinZoom(t.minZoom);
          },
          { immediate: !0 }
        );
      });
    }, c = () => {
      r.run(() => {
        Ne(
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
        Ne(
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
        Ne(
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
        Ne(
          () => t.autoConnect,
          () => {
            Ke(t.autoConnect) && (n.autoConnect.value = t.autoConnect);
          },
          { immediate: !0 }
        ), Ne(
          n.autoConnect,
          (m, $, C) => {
            m ? n.onConnect(b) : n.hooks.value.connect.off(b), C(() => {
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
          const C = De(() => t[$]), E = n[$];
          wl(E) && r.run(() => {
            Ne(
              C,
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
function hx() {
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
    error: xe((e) => ar(e.message))
  };
}
function vx(e, t) {
  const n = co();
  uy(() => {
    for (const [o, i] of Object.entries(t.value)) {
      const s = (a) => {
        e(o, a);
      };
      i.setEmitter(s), zo(i.removeEmitter), i.setHasEmitListeners(() => r(o)), zo(i.removeHasEmitListeners);
    }
  });
  function r(o) {
    var i;
    const s = gx(o);
    return !!((i = n?.vnode.props) == null ? void 0 : i[s]);
  }
}
function gx(e) {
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
    selectionMode: zl.Full,
    paneDragging: !1,
    preventScrolling: !0,
    zoomOnScroll: !0,
    zoomOnPinch: !0,
    zoomOnDoubleClick: !0,
    panOnScroll: !1,
    panOnScrollSpeed: 0.5,
    panOnScrollMode: Do.Free,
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
    multiSelectionKeyCode: Xo() ? "Meta" : "Control",
    zoomActivationKeyCode: Xo() ? "Meta" : "Control",
    deleteKeyCode: "Backspace",
    panActivationKeyCode: "Space",
    hooks: hx(),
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
const mx = [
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
function yx(e, t, n) {
  const r = fx(e), o = (M) => {
    const P = M ?? [];
    e.hooks.updateNodeInternals.trigger(P);
  }, i = (M) => RE(M, e.nodes, e.edges), s = (M) => AE(M, e.nodes, e.edges), a = (M) => In(M, e.edges), l = ({ id: M, type: P, nodeId: z }) => {
    var Q;
    const oe = M ? `-${P}-${M}` : `-${P}`;
    return Array.from(((Q = e.connectionLookup.get(`${z}${oe}`)) == null ? void 0 : Q.values()) ?? []);
  }, c = (M) => {
    if (M)
      return t.value.get(M);
  }, u = (M) => {
    if (M)
      return n.value.get(M);
  }, d = (M, P, z) => {
    var Q, oe;
    const ye = [];
    for (const $e of M) {
      const Ie = {
        id: $e.id,
        type: "position",
        dragging: z,
        from: $e.from
      };
      if (P && (Ie.position = $e.position, $e.parentNode)) {
        const Ce = c($e.parentNode);
        Ie.position = {
          x: Ie.position.x - (((Q = Ce?.computedPosition) == null ? void 0 : Q.x) ?? 0),
          y: Ie.position.y - (((oe = Ce?.computedPosition) == null ? void 0 : oe.y) ?? 0)
        };
      }
      ye.push(Ie);
    }
    ye?.length && e.hooks.nodesChange.trigger(ye);
  }, p = (M) => {
    if (!e.vueFlowRef)
      return;
    const P = e.vueFlowRef.querySelector(".vue-flow__transformationpane");
    if (!P)
      return;
    const z = window.getComputedStyle(P), { m22: Q } = new window.DOMMatrixReadOnly(z.transform), oe = [];
    for (const ye of M) {
      const $e = ye, Ie = c($e.id);
      if (Ie) {
        const Ce = Yi($e.nodeElement);
        if (!!(Ce.width && Ce.height && (Ie.dimensions.width !== Ce.width || Ie.dimensions.height !== Ce.height || $e.forceUpdate))) {
          const Re = $e.nodeElement.getBoundingClientRect();
          Ie.dimensions = Ce, Ie.handleBounds.source = _c("source", $e.nodeElement, Re, Q, Ie.id), Ie.handleBounds.target = _c("target", $e.nodeElement, Re, Q, Ie.id), oe.push({
            id: Ie.id,
            type: "dimensions",
            dimensions: Ce
          });
        }
      }
    }
    !e.fitViewOnInitDone && e.fitViewOnInit && r.value.fitView().then(() => {
      e.fitViewOnInitDone = !0;
    }), oe.length && e.hooks.nodesChange.trigger(oe);
  }, h = (M, P) => {
    const z = /* @__PURE__ */ new Set(), Q = /* @__PURE__ */ new Set();
    for (const $e of M)
      Rn($e) ? z.add($e.id) : _n($e) && Q.add($e.id);
    const oe = vn(t.value, z, !0), ye = vn(n.value, Q);
    if (e.multiSelectionActive) {
      for (const $e of z)
        oe.push(pn($e, P));
      for (const $e of Q)
        ye.push(pn($e, P));
    }
    oe.length && e.hooks.nodesChange.trigger(oe), ye.length && e.hooks.edgesChange.trigger(ye);
  }, w = (M) => {
    if (e.multiSelectionActive) {
      const P = M.map((z) => pn(z.id, !0));
      e.hooks.nodesChange.trigger(P);
      return;
    }
    e.hooks.nodesChange.trigger(vn(t.value, new Set(M.map((P) => P.id)), !0)), e.hooks.edgesChange.trigger(vn(n.value));
  }, b = (M) => {
    if (e.multiSelectionActive) {
      const P = M.map((z) => pn(z.id, !0));
      e.hooks.edgesChange.trigger(P);
      return;
    }
    e.hooks.edgesChange.trigger(vn(n.value, new Set(M.map((P) => P.id)))), e.hooks.nodesChange.trigger(vn(t.value, /* @__PURE__ */ new Set(), !0));
  }, m = (M) => {
    h(M, !0);
  }, $ = (M) => {
    const z = (M || e.nodes).map((Q) => (Q.selected = !1, pn(Q.id, !1)));
    e.hooks.nodesChange.trigger(z);
  }, C = (M) => {
    const z = (M || e.edges).map((Q) => (Q.selected = !1, pn(Q.id, !1)));
    e.hooks.edgesChange.trigger(z);
  }, E = (M) => {
    if (!M || !M.length)
      return h([], !1);
    const P = M.reduce(
      (z, Q) => {
        const oe = pn(Q.id, !1);
        return Rn(Q) ? z.nodes.push(oe) : z.edges.push(oe), z;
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
    const z = Ts(
      P,
      e.isValidConnection,
      c,
      u,
      e.hooks.error.trigger,
      e.defaultEdgeOptions,
      e.nodes,
      e.edges
    );
    Is(e.connectionLookup, n.value, z), e.edges = z;
  }, T = (M) => {
    const P = M instanceof Function ? M([...e.nodes, ...e.edges]) : M;
    !e.initialized && !P.length || (R(P.filter(Rn)), D(P.filter(_n)));
  }, H = (M) => {
    let P = M instanceof Function ? M(e.nodes) : M;
    P = Array.isArray(P) ? P : [P];
    const z = $c(P, c, e.hooks.error.trigger), Q = [];
    for (const oe of z)
      Q.push(hc(oe));
    Q.length && e.hooks.nodesChange.trigger(Q);
  }, _ = (M) => {
    let P = M instanceof Function ? M(e.edges) : M;
    P = Array.isArray(P) ? P : [P];
    const z = Ts(
      P,
      e.isValidConnection,
      c,
      u,
      e.hooks.error.trigger,
      e.defaultEdgeOptions,
      e.nodes,
      e.edges
    ), Q = [];
    for (const oe of z)
      Q.push(hc(oe));
    Q.length && e.hooks.edgesChange.trigger(Q);
  }, I = (M, P = !0, z = !1) => {
    const Q = M instanceof Function ? M(e.nodes) : M, oe = Array.isArray(Q) ? Q : [Q], ye = [], $e = [];
    function Ie(Me) {
      const Re = a(Me);
      for (const Be of Re)
        (!Ke(Be.deletable) || Be.deletable) && $e.push(gc(Be.id, Be.source, Be.target, Be.sourceHandle, Be.targetHandle));
    }
    function Ce(Me) {
      const Re = [];
      for (const Be of e.nodes)
        Be.parentNode === Me && Re.push(Be);
      if (Re.length) {
        for (const Be of Re)
          ye.push(vc(Be.id));
        P && Ie(Re);
        for (const Be of Re)
          Ce(Be.id);
      }
    }
    for (const Me of oe) {
      const Re = typeof Me == "string" ? c(Me) : Me;
      Re && (Ke(Re.deletable) && !Re.deletable || (ye.push(vc(Re.id)), P && Ie([Re]), z && Ce(Re.id)));
    }
    $e.length && e.hooks.edgesChange.trigger($e), ye.length && e.hooks.nodesChange.trigger(ye);
  }, S = (M) => {
    const P = M instanceof Function ? M(e.edges) : M, z = Array.isArray(P) ? P : [P], Q = [];
    for (const oe of z) {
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
  }, L = (M, P, z = !0) => {
    const Q = u(M.id);
    if (!Q)
      return !1;
    const oe = e.edges.indexOf(Q), ye = nx(M, P, Q, z, e.hooks.error.trigger);
    if (ye) {
      const [$e] = Ts(
        [ye],
        e.isValidConnection,
        c,
        u,
        e.hooks.error.trigger,
        e.defaultEdgeOptions,
        e.nodes,
        e.edges
      );
      return e.edges = e.edges.map((Ie, Ce) => Ce === oe ? $e : Ie), Is(e.connectionLookup, n.value, [$e]), $e;
    }
    return !1;
  }, V = (M, P, z = { replace: !1 }) => {
    const Q = u(M);
    if (!Q)
      return;
    const oe = typeof P == "function" ? P(Q) : P;
    Q.data = z.replace ? oe : { ...Q.data, ...oe };
  }, q = (M) => pc(M, e.nodes), J = (M) => {
    const P = pc(M, e.edges);
    return Is(e.connectionLookup, n.value, P), P;
  }, ie = (M, P, z = { replace: !1 }) => {
    const Q = c(M);
    if (!Q)
      return;
    const oe = typeof P == "function" ? P(Q) : P;
    z.replace ? e.nodes.splice(e.nodes.indexOf(Q), 1, oe) : Object.assign(Q, oe);
  }, fe = (M, P, z = { replace: !1 }) => {
    const Q = c(M);
    if (!Q)
      return;
    const oe = typeof P == "function" ? P(Q) : P;
    Q.data = z.replace ? oe : { ...Q.data, ...oe };
  }, Z = (M, P, z = !1) => {
    z ? e.connectionClickStartHandle = M : e.connectionStartHandle = M, e.connectionEndHandle = null, e.connectionStatus = null, P && (e.connectionPosition = P);
  }, ee = (M, P = null, z = null) => {
    e.connectionStartHandle && (e.connectionPosition = M, e.connectionEndHandle = P, e.connectionStatus = z);
  }, te = (M, P) => {
    e.connectionPosition = { x: Number.NaN, y: Number.NaN }, e.connectionEndHandle = null, e.connectionStatus = null, P ? e.connectionClickStartHandle = null : e.connectionStartHandle = null;
  }, Y = (M) => {
    const P = ME(M), z = P ? null : Io(M) ? M : c(M.id);
    return !P && !z ? [null, null, P] : [P ? M : $i(z), z, P];
  }, G = (M, P = !0, z = e.nodes) => {
    const [Q, oe, ye] = Y(M);
    if (!Q)
      return [];
    const $e = [];
    for (const Ie of z || e.nodes) {
      if (!ye && (Ie.id === oe.id || !Ie.computedPosition))
        continue;
      const Ce = $i(Ie), Me = Ei(Ce, Q);
      (P && Me > 0 || Me >= Ce.width * Ce.height || Me >= Number(Q.width) * Number(Q.height)) && $e.push(Ie);
    }
    return $e;
  }, U = (M, P, z = !0) => {
    const [Q] = Y(M);
    if (!Q)
      return !1;
    const oe = Ei(Q, P);
    return z && oe > 0 || oe >= Number(Q.width) * Number(Q.height);
  }, le = (M) => {
    const { viewport: P, dimensions: z, d3Zoom: Q, d3Selection: oe, translateExtent: ye } = e;
    if (!Q || !oe || !M.x && !M.y)
      return !1;
    const $e = so.translate(P.x + M.x, P.y + M.y).scale(P.zoom), Ie = [
      [0, 0],
      [z.width, z.height]
    ], Ce = Q.constrain()($e, Ie, ye), Me = e.viewport.x !== Ce.x || e.viewport.y !== Ce.y || e.viewport.zoom !== Ce.k;
    return Q.transform(oe, Ce), Me;
  }, _e = (M) => {
    const P = M instanceof Function ? M(e) : M, z = [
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
      const $e = ye, Ie = P[$e];
      ![...mx, ...z].includes($e) && Ke(Ie) && (e[$e] = Ie);
    }
    La(() => e.d3Zoom).not.toBeNull().then(oe), e.initialized || (e.initialized = !0);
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
    removeEdges: S,
    findNode: c,
    findEdge: u,
    updateEdge: L,
    updateEdgeData: V,
    updateNode: ie,
    updateNodeData: fe,
    applyEdgeChanges: J,
    applyNodeChanges: q,
    addSelectedElements: m,
    addSelectedNodes: w,
    addSelectedEdges: b,
    setMinZoom: g,
    setMaxZoom: x,
    setTranslateExtent: k,
    setNodeExtent: B,
    setPaneClickDistance: O,
    removeSelectedElements: E,
    removeSelectedNodes: $,
    removeSelectedEdges: C,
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
    setCenter: (M, P, z) => r.value.setCenter(M, P, z),
    fitBounds: (M, P) => r.value.fitBounds(M, P),
    project: (M) => r.value.project(M),
    screenToFlowCoordinate: (M) => r.value.screenToFlowCoordinate(M),
    flowToScreenCoordinate: (M) => r.value.flowToScreenCoordinate(M),
    toObject: () => {
      const M = [], P = [];
      for (const z of e.nodes) {
        const {
          computedPosition: Q,
          handleBounds: oe,
          selected: ye,
          dimensions: $e,
          isParent: Ie,
          resizing: Ce,
          dragging: Me,
          events: Re,
          ...Be
        } = z;
        M.push(Be);
      }
      for (const z of e.edges) {
        const { selected: Q, sourceNode: oe, targetNode: ye, events: $e, ...Ie } = z;
        P.push(Ie);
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
      const { nodes: z, edges: Q, position: oe, zoom: ye, viewport: $e } = M;
      z && R(z), Q && D(Q);
      const [Ie, Ce] = $e?.x && $e?.y ? [$e.x, $e.y] : oe ?? [null, null];
      if (Ie && Ce) {
        const Me = $e?.zoom || ye || e.viewport.zoom;
        return La(() => r.value.viewportInitialized).toBe(!0).then(() => {
          r.value.setViewport({
            x: Ie,
            y: Ce,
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
        const P = so.translate(M.defaultViewport.x ?? 0, M.defaultViewport.y ?? 0).scale(rn(M.defaultViewport.zoom ?? 1, M.minZoom, M.maxZoom)), z = e.viewportRef.getBoundingClientRect(), Q = [
          [0, 0],
          [z.width, z.height]
        ], oe = e.d3Zoom.constrain()(P, Q, M.translateExtent);
        e.d3Zoom.transform(e.d3Selection, oe);
      }
      _e(M);
    },
    $destroy: () => {
    }
  };
}
const wx = ["data-id", "data-handleid", "data-nodeid", "data-handlepos"], bx = {
  name: "Handle",
  compatConfig: { MODE: 3 }
}, Dn = /* @__PURE__ */ Se({
  ...bx,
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
    const n = sy(e, ["position", "connectable", "connectableStart", "connectableEnd", "id"]), r = De(() => n.type ?? "source"), o = De(() => n.isValidConnection ?? null), {
      id: i,
      connectionStartHandle: s,
      connectionClickStartHandle: a,
      connectionEndHandle: l,
      vueFlowRef: c,
      nodesConnectable: u,
      noDragClassName: d,
      noPanClassName: p
    } = He(), { id: h, node: w, nodeEl: b, connectedEdges: m } = Xp(), $ = X(), C = De(() => typeof e.connectableStart < "u" ? e.connectableStart : !0), E = De(() => typeof e.connectableEnd < "u" ? e.connectableEnd : !0), g = De(
      () => {
        var D, T, H, _, I, S;
        return ((D = s.value) == null ? void 0 : D.nodeId) === h && ((T = s.value) == null ? void 0 : T.id) === e.id && ((H = s.value) == null ? void 0 : H.type) === r.value || ((_ = l.value) == null ? void 0 : _.nodeId) === h && ((I = l.value) == null ? void 0 : I.id) === e.id && ((S = l.value) == null ? void 0 : S.type) === r.value;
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
    }).length < e.connectable : typeof e.connectable == "function" ? e.connectable(w, m.value) : Ke(e.connectable) ? e.connectable : u.value);
    Ye(() => {
      var D;
      if (!w.dimensions.width || !w.dimensions.height)
        return;
      const T = (D = w.handleBounds[r.value]) == null ? void 0 : D.find((q) => q.id === e.id);
      if (!c.value || T)
        return;
      const H = c.value.querySelector(".vue-flow__transformationpane");
      if (!b.value || !$.value || !H || !e.id)
        return;
      const _ = b.value.getBoundingClientRect(), I = $.value.getBoundingClientRect(), S = window.getComputedStyle(H), { m22: L } = new window.DOMMatrixReadOnly(S.transform), V = {
        id: e.id,
        position: e.position,
        x: (I.left - _.left) / L,
        y: (I.top - _.top) / L,
        type: r.value,
        nodeId: h,
        ...Yi($.value)
      };
      w.handleBounds[r.value] = [...w.handleBounds[r.value] ?? [], V];
    });
    function A(D) {
      const T = ql(D);
      O.value && C.value && (T && D.button === 0 || !T) && k(D);
    }
    function R(D) {
      !h || !a.value && !C.value || O.value && B(D);
    }
    return t({
      handleClick: B,
      handlePointerDown: k,
      onClick: R,
      onPointerDown: A
    }), (D, T) => (y(), N("div", {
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
          connectablestart: C.value,
          connectableend: E.value,
          connectionindicator: O.value && (C.value && !g.value || E.value && g.value)
        }
      ]]),
      onMousedown: A,
      onTouchstartPassive: A,
      onClick: R
    }, [
      je(D.$slots, "default", { id: D.id })
    ], 42, wx));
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
const kx = Zi, Ji = function({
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
const _x = Ji, Qi = function({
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
const $x = Qi, Ex = ["transform"], xx = ["width", "height", "x", "y", "rx", "ry"], Sx = ["y"], Cx = {
  name: "EdgeText",
  compatConfig: { MODE: 3 }
}, Nx = /* @__PURE__ */ Se({
  ...Cx,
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
    Ye(o), Ne([() => e.x, () => e.y, n, () => e.label], o);
    function o() {
      if (!n.value)
        return;
      const i = n.value.getBBox();
      (i.width !== t.value.width || i.height !== t.value.height) && (t.value = i);
    }
    return (i, s) => (y(), N("g", {
      transform: r.value,
      class: "vue-flow__edge-textwrapper"
    }, [
      i.labelShowBg ? (y(), N("rect", {
        key: 0,
        class: "vue-flow__edge-textbg",
        width: `${t.value.width + 2 * i.labelBgPadding[0]}px`,
        height: `${t.value.height + 2 * i.labelBgPadding[1]}px`,
        x: -i.labelBgPadding[0],
        y: -i.labelBgPadding[1],
        style: Ge(i.labelBgStyle),
        rx: i.labelBgBorderRadius,
        ry: i.labelBgBorderRadius
      }, null, 12, xx)) : K("", !0),
      v("text", Lo(i.$attrs, {
        ref_key: "el",
        ref: n,
        class: "vue-flow__edge-text",
        y: t.value.height / 2,
        dy: "0.3em",
        style: i.labelStyle
      }), [
        je(i.$slots, "default", {}, () => [
          typeof i.label != "string" ? (y(), ce(yn(i.label), { key: 0 })) : (y(), N(de, { key: 1 }, [
            ge(W(i.label), 1)
          ], 64))
        ])
      ], 16, Sx)
    ], 8, Ex));
  }
}), Ix = ["id", "d", "marker-end", "marker-start"], Tx = ["d", "stroke-width"], Mx = {
  name: "BaseEdge",
  inheritAttrs: !1,
  compatConfig: { MODE: 3 }
}, lr = /* @__PURE__ */ Se({
  ...Mx,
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
    const n = X(null), r = X(null), o = X(null), i = ml();
    return t({
      pathEl: n,
      interactionEl: r,
      labelEl: o
    }), (s, a) => (y(), N(de, null, [
      v("path", Lo(f(i), {
        id: s.id,
        ref_key: "pathEl",
        ref: n,
        d: s.path,
        class: "vue-flow__edge-path",
        "marker-end": s.markerEnd,
        "marker-start": s.markerStart
      }), null, 16, Ix),
      s.interactionWidth ? (y(), N("path", {
        key: 0,
        ref_key: "interactionEl",
        ref: r,
        fill: "none",
        d: s.path,
        "stroke-width": s.interactionWidth,
        "stroke-opacity": 0,
        class: "vue-flow__edge-interaction"
      }, null, 8, Tx)) : K("", !0),
      s.label && s.labelX && s.labelY ? (y(), ce(Nx, {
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
function Lr(e, t) {
  return e >= 0 ? 0.5 * e : t * 25 * Math.sqrt(-e);
}
function Cc({ pos: e, x1: t, y1: n, x2: r, y2: o, c: i }) {
  let s, a;
  switch (e) {
    case ke.Left:
      s = t - Lr(t - r, i), a = n;
      break;
    case ke.Right:
      s = t + Lr(r - t, i), a = n;
      break;
    case ke.Top:
      s = t, a = n - Lr(n - o, i);
      break;
    case ke.Bottom:
      s = t, a = n + Lr(o - n, i);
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
  } = e, [l, c] = Cc({
    pos: r,
    x1: t,
    y1: n,
    x2: o,
    y2: i,
    c: a
  }), [u, d] = Cc({
    pos: s,
    x1: o,
    y1: i,
    x2: t,
    y2: n,
    c: a
  }), [p, h, w, b] = Qp({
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
    w,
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
  }), [d, p, h, w] = Qp({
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
    w
  ];
}
const Ic = {
  [ke.Left]: { x: -1, y: 0 },
  [ke.Right]: { x: 1, y: 0 },
  [ke.Top]: { x: 0, y: -1 },
  [ke.Bottom]: { x: 0, y: 1 }
};
function Ox({
  source: e,
  sourcePosition: t = ke.Bottom,
  target: n
}) {
  return t === ke.Left || t === ke.Right ? e.x < n.x ? { x: 1, y: 0 } : { x: -1, y: 0 } : e.y < n.y ? { x: 0, y: 1 } : { x: 0, y: -1 };
}
function Tc(e, t) {
  return Math.sqrt((t.x - e.x) ** 2 + (t.y - e.y) ** 2);
}
function Ax({
  source: e,
  sourcePosition: t = ke.Bottom,
  target: n,
  targetPosition: r = ke.Top,
  center: o,
  offset: i
}) {
  const s = Ic[t], a = Ic[r], l = { x: e.x + s.x * i, y: e.y + s.y * i }, c = { x: n.x + a.x * i, y: n.y + a.y * i }, u = Ox({
    source: l,
    sourcePosition: t,
    target: c
  }), d = u.x !== 0 ? "x" : "y", p = u[d];
  let h, w, b;
  const m = { x: 0, y: 0 }, $ = { x: 0, y: 0 }, [C, E, g, x] = Jp({
    sourceX: e.x,
    sourceY: e.y,
    targetX: n.x,
    targetY: n.y
  });
  if (s[d] * a[d] === -1) {
    w = o.x ?? C, b = o.y ?? E;
    const B = [
      { x: w, y: l.y },
      { x: w, y: c.y }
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
      const H = d === "x" ? "y" : "x", _ = s[d] === a[H], I = l[H] > c[H], S = l[H] < c[H];
      (s[d] === 1 && (!_ && I || _ && S) || s[d] !== 1 && (!_ && S || _ && I)) && (h = d === "x" ? B : O);
    }
    const A = { x: l.x + m.x, y: l.y + m.y }, R = { x: c.x + $.x, y: c.y + $.y }, D = Math.max(Math.abs(A.x - h[0].x), Math.abs(R.x - h[0].x)), T = Math.max(Math.abs(A.y - h[0].y), Math.abs(R.y - h[0].y));
    D >= T ? (w = (A.x + R.x) / 2, b = h[0].y) : (w = h[0].x, b = (A.y + R.y) / 2);
  }
  return [[
    e,
    { x: l.x + m.x, y: l.y + m.y },
    ...h,
    { x: c.x + $.x, y: c.y + $.y },
    n
  ], w, b, g, x];
}
function Rx(e, t, n, r) {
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
function Ka(e) {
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
  } = e, [d, p, h, w, b] = Ax({
    source: { x: t, y: n },
    sourcePosition: r,
    target: { x: o, y: i },
    targetPosition: s,
    center: { x: l, y: c },
    offset: u
  });
  return [d.reduce(($, C, E) => {
    let g;
    return E > 0 && E < d.length - 1 ? g = Rx(d[E - 1], C, d[E + 1], a) : g = `${E === 0 ? "M" : "L"}${C.x} ${C.y}`, $ += g, $;
  }, ""), p, h, w, b];
}
function Dx(e) {
  const { sourceX: t, sourceY: n, targetX: r, targetY: o } = e, [i, s, a, l] = Jp({
    sourceX: t,
    sourceY: n,
    targetX: r,
    targetY: o
  });
  return [`M ${t},${n}L ${r},${o}`, i, s, a, l];
}
const Px = Se({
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
      const [n, r, o] = Dx(e);
      return Ue(lr, {
        path: n,
        labelX: r,
        labelY: o,
        ...t,
        ...e
      });
    };
  }
}), Lx = Px, Bx = Se({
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
      const [n, r, o] = Ka({
        ...e,
        sourcePosition: e.sourcePosition ?? ke.Bottom,
        targetPosition: e.targetPosition ?? ke.Top
      });
      return Ue(lr, {
        path: n,
        labelX: r,
        labelY: o,
        ...t,
        ...e
      });
    };
  }
}), th = Bx, Vx = Se({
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
}), Fx = Vx, zx = Se({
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
      return Ue(lr, {
        path: n,
        labelX: r,
        labelY: o,
        ...t,
        ...e
      });
    };
  }
}), Hx = zx, Ux = Se({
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
      return Ue(lr, {
        path: n,
        labelX: r,
        labelY: o,
        ...t,
        ...e
      });
    };
  }
}), qx = Ux, Wx = {
  input: $x,
  default: kx,
  output: _x
}, jx = {
  default: Hx,
  straight: Lx,
  step: Fx,
  smoothstep: th,
  simplebezier: qx
};
function Gx(e, t, n) {
  const r = j(() => (b) => t.value.get(b)), o = j(() => (b) => n.value.get(b)), i = j(() => {
    const b = {
      ...jx,
      ...e.edgeTypes
    }, m = Object.keys(b);
    for (const $ of e.edges)
      $.type && !m.includes($.type) && (b[$.type] = $.type);
    return b;
  }), s = j(() => {
    const b = {
      ...Wx,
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
        const $ = t.value.get(m.source), C = t.value.get(m.target);
        qE({
          sourcePos: $.computedPosition || { x: 0, y: 0 },
          targetPos: C.computedPosition || { x: 0, y: 0 },
          sourceWidth: $.dimensions.width,
          sourceHeight: $.dimensions.height,
          targetWidth: C.dimensions.width,
          targetHeight: C.dimensions.height,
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
  }), w = j(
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
    areNodesInitialized: w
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
    const r = Zp(), o = yl(r), i = {};
    for (const [p, h] of Object.entries(o.hooks)) {
      const w = `on${p.charAt(0).toUpperCase() + p.slice(1)}`;
      i[w] = h.on;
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
    }), c = Gx(o, a, l), u = yx(o, a, l);
    u.setState({ ...o, ...n });
    const d = {
      ...i,
      ...c,
      ...u,
      ...F0(o),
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
    const l = qt(Sc, null);
    typeof l < "u" && l !== null && (!s || l.id === s) && (a = l);
  }
  if (a || s && (a = t.get(s)), !a || s && a.id !== s) {
    const l = i ?? t.getId(), c = t.create(l, o);
    a = c, (n ?? _f(!0)).run(() => {
      Ne(
        c.applyDefault,
        (d, p, h) => {
          const w = (m) => {
            c.applyNodeChanges(m);
          }, b = (m) => {
            c.applyEdgeChanges(m);
          };
          d ? (c.onNodesChange(w), c.onEdgesChange(b)) : (c.hooks.value.nodesChange.off(w), c.hooks.value.edgesChange.off(b)), h(() => {
            c.hooks.value.nodesChange.off(w), c.hooks.value.edgesChange.off(b);
          });
        },
        { immediate: !0 }
      ), zo(() => {
        if (a) {
          const d = t.get(a.id);
          d ? d.$destroy() : ar(`No store instance found for id ${a.id} in storage.`);
        }
      });
    });
  } else
    r && a.setState(o);
  if (n && (tn(Sc, a), n.vueFlowId = a.id), r) {
    const l = co();
    l?.type.name !== "VueFlow" && a.emits.error(new nt(Qe.USEVUEFLOW_OPTIONS));
  }
  return a;
}
function Yx(e) {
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
const Xx = {
  name: "UserSelection",
  compatConfig: { MODE: 3 }
}, Kx = /* @__PURE__ */ Se({
  ...Xx,
  props: {
    userSelectionRect: {}
  },
  setup(e) {
    return (t, n) => (y(), N("div", {
      class: "vue-flow__selection vue-flow__container",
      style: Ge({
        width: `${t.userSelectionRect.width}px`,
        height: `${t.userSelectionRect.height}px`,
        transform: `translate(${t.userSelectionRect.x}px, ${t.userSelectionRect.y}px)`
      })
    }, null, 4));
  }
}), Zx = ["tabIndex"], Jx = {
  name: "NodesSelection",
  compatConfig: { MODE: 3 }
}, Qx = /* @__PURE__ */ Se({
  ...Jx,
  setup(e) {
    const { emits: t, viewport: n, getSelectedNodes: r, noPanClassName: o, disableKeyboardA11y: i, userSelectionActive: s } = He(), a = Kp(), l = X(null), c = jp({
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
    Ye(() => {
      var w;
      i.value || (w = l.value) == null || w.focus({ preventScroll: !0 });
    });
    const u = j(() => Hl(r.value)), d = j(() => ({
      width: `${u.value.width}px`,
      height: `${u.value.height}px`,
      top: `${u.value.y}px`,
      left: `${u.value.x}px`
    }));
    function p(w) {
      t.selectionContextMenu({ event: w, nodes: r.value });
    }
    function h(w) {
      i.value || Qn[w.key] && (w.preventDefault(), a(
        {
          x: Qn[w.key].x,
          y: Qn[w.key].y
        },
        w.shiftKey
      ));
    }
    return (w, b) => !f(s) && u.value.width && u.value.height ? (y(), N("div", {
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
      }, null, 46, Zx)
    ], 6)) : K("", !0);
  }
});
function eS(e, t) {
  return {
    x: e.clientX - t.left,
    y: e.clientY - t.top
  };
}
const tS = {
  name: "Pane",
  compatConfig: { MODE: 3 }
}, nS = /* @__PURE__ */ Se({
  ...tS,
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
      selectionMode: w,
      deleteKeyCode: b,
      multiSelectionKeyCode: m,
      multiSelectionActive: $,
      edgeLookup: C,
      nodeLookup: E,
      connectionLookup: g,
      defaultEdgeOptions: x,
      connectionStartHandle: k,
      panOnDrag: B
    } = He(), O = ht(null), A = ht(/* @__PURE__ */ new Set()), R = ht(/* @__PURE__ */ new Set()), D = ht(null), T = De(() => l.value && (e.isSelecting || i.value)), H = De(() => k.value !== null);
    let _ = !1, I = !1;
    const S = Po(b, { actInsideInputWithModifier: !1 }), L = Po(m);
    Ne(S, (te) => {
      te && (p(d.value), h(u.value), c.value = !1);
    }), Ne(L, (te) => {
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
      const { x: le, y: _e } = eS(te, D.value);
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
        Bp(n.value, Oe, r.value, w.value === zl.Partial, !0).map(
          (P) => P.id
        )
      ), R.value = /* @__PURE__ */ new Set();
      const M = ((Y = x.value) == null ? void 0 : Y.selectable) ?? !0;
      for (const P of A.value) {
        const z = g.value.get(P);
        if (z)
          for (const { edgeId: Q } of z.values()) {
            const oe = C.value.get(Q);
            oe && (oe.selectable ?? M) && R.value.add(Q);
          }
      }
      if (!xc(we, A.value)) {
        const P = vn(E.value, A.value, !0);
        o.nodesChange(P);
      }
      if (!xc(ae, R.value)) {
        const P = vn(C.value, R.value);
        o.edgesChange(P);
      }
      a.value = Oe, i.value = !0, c.value = !1;
    }
    function ee(te) {
      var Y;
      te.button !== 0 || !I || ((Y = te.target) == null || Y.releasePointerCapture(te.pointerId), !i.value && a.value && te.target === O.value && q(te), i.value = !1, a.value = null, c.value = A.value.size > 0, o.selectionEnd(te), e.selectionKeyPressed && (_ = !1), I = !1);
    }
    return (te, Y) => (y(), N("div", {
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
      f(i) && f(a) ? (y(), ce(Kx, {
        key: 0,
        "user-selection-rect": f(a)
      }, null, 8, ["user-selection-rect"])) : K("", !0),
      f(c) && f(d).length ? (y(), ce(Qx, { key: 1 })) : K("", !0)
    ], 34));
  }
}), oS = {
  name: "Transform",
  compatConfig: { MODE: 3 }
}, rS = /* @__PURE__ */ Se({
  ...oS,
  setup(e) {
    const { viewport: t, fitViewOnInit: n, fitViewOnInitDone: r } = He(), o = j(() => n.value ? !r.value : !1), i = j(() => `translate(${t.value.x}px,${t.value.y}px) scale(${t.value.zoom})`);
    return (s, a) => (y(), N("div", {
      class: "vue-flow__transformationpane vue-flow__container",
      style: Ge({ transform: i.value, opacity: o.value ? 0 : void 0 })
    }, [
      je(s.$slots, "default")
    ], 4));
  }
}), iS = {
  name: "Viewport",
  compatConfig: { MODE: 3 }
}, sS = /* @__PURE__ */ Se({
  ...iS,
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
      zoomOnScroll: w,
      preventScrolling: b,
      noWheelClassName: m,
      noPanClassName: $,
      emits: C,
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
    Yx(R);
    const T = ht(!1), H = ht(!1);
    let _ = null, I = !1, S = 0, L = {
      x: 0,
      y: 0,
      zoom: 0
    };
    const V = Po(a), q = Po(s), J = Po(i), ie = De(
      () => (!q.value || q.value && s.value === !0) && (V.value || d.value)
    ), fe = De(() => V.value || l.value), Z = De(() => s.value === !0 && ie.value !== !0), ee = De(
      () => q.value && s.value !== !0 || g.value || Z.value
    ), te = De(() => E.value !== null);
    Ye(() => {
      if (!R.value) {
        ar("Viewport element is missing");
        return;
      }
      const _e = R.value, Oe = _e.getBoundingClientRect(), we = EE().clickDistance(D.value).scaleExtent([t.value, n.value]).translateExtent(o.value), ae = xt(_e).call(we), M = ae.on("wheel.zoom"), P = so.translate(r.value.x ?? 0, r.value.y ?? 0).scale(rn(r.value.zoom ?? 1, t.value, n.value)), z = [
        [0, 0],
        [Oe.width, Oe.height]
      ], Q = we.constrain()(P, z, o.value);
      we.transform(ae, Q), we.wheelDelta(Ga), k.value = we, B.value = ae, O.value = M, A.value = { x: Q.x, y: Q.y, zoom: Q.k }, we.on("start", (oe) => {
        var ye;
        if (!oe.sourceEvent)
          return null;
        S = oe.sourceEvent.button, T.value = !0;
        const $e = U(oe.transform);
        ((ye = oe.sourceEvent) == null ? void 0 : ye.type) === "mousedown" && (x.value = !0), L = $e, C.viewportChangeStart($e), C.moveStart({ event: oe, flowTransform: $e });
      }), we.on("end", (oe) => {
        if (!oe.sourceEvent)
          return null;
        if (T.value = !1, x.value = !1, Y(ie.value, S ?? 0) && !I && C.paneContextMenu(oe.sourceEvent), I = !1, G(L, oe.transform)) {
          const ye = U(oe.transform);
          L = ye, C.viewportChangeEnd(ye), C.moveEnd({ event: oe, flowTransform: ye });
        }
      }), we.filter((oe) => {
        var ye;
        const $e = J.value || w.value, Ie = h.value && oe.ctrlKey, Ce = oe.button, Me = oe.type === "wheel";
        if (Ce === 1 && oe.type === "mousedown" && (le(oe, "vue-flow__node") || le(oe, "vue-flow__edge")))
          return !0;
        if (!ie.value && !$e && !fe.value && !p.value && !h.value || g.value || te.value && !Me || !p.value && oe.type === "dblclick" || le(oe, m.value) && Me || le(oe, $.value) && (!Me || fe.value && Me && !J.value) || !h.value && oe.ctrlKey && Me || !$e && !fe.value && !Ie && Me)
          return !1;
        if (!h && oe.type === "touchstart" && ((ye = oe.touches) == null ? void 0 : ye.length) > 1)
          return oe.preventDefault(), !1;
        if (!ie.value && (oe.type === "mousedown" || oe.type === "touchstart") || Z.value && Array.isArray(d.value) && d.value.includes(0) && Ce === 0 || Array.isArray(d.value) && !d.value.includes(Ce) && (oe.type === "mousedown" || oe.type === "touchstart"))
          return !1;
        const Re = Array.isArray(d.value) && d.value.includes(Ce) || s.value === !0 && Array.isArray(d.value) && !d.value.includes(0) || !Ce || Ce <= 1;
        return (!oe.ctrlKey || V.value || Me) && Re;
      }), Ne(
        [g, ie],
        () => {
          g.value && !T.value ? we.on("zoom", null) : g.value || we.on("zoom", (oe) => {
            A.value = { x: oe.transform.x, y: oe.transform.y, zoom: oe.transform.k };
            const ye = U(oe.transform);
            I = Y(ie.value, S ?? 0), C.viewportChange(ye), C.move({ event: oe, flowTransform: ye });
          });
        },
        { immediate: !0 }
      ), Ne(
        [g, fe, c, J, h, b, m],
        () => {
          fe.value && !J.value && !g.value ? ae.on(
            "wheel.zoom",
            (oe) => {
              if (le(oe, m.value))
                return !1;
              const ye = J.value || w.value, $e = h.value && oe.ctrlKey;
              if (!(!b.value || fe.value || ye || $e))
                return !1;
              oe.preventDefault(), oe.stopImmediatePropagation();
              const Ce = ae.property("__zoom").k || 1, Me = Xo();
              if (!V.value && oe.ctrlKey && h.value && Me) {
                const ho = At(oe), Hn = Ga(oe), $n = Ce * 2 ** Hn;
                we.scaleTo(ae, $n, ho, oe);
                return;
              }
              const Re = oe.deltaMode === 1 ? 20 : 1;
              let Be = c.value === Do.Vertical ? 0 : oe.deltaX * Re, ot = c.value === Do.Horizontal ? 0 : oe.deltaY * Re;
              !Me && oe.shiftKey && c.value !== Do.Vertical && !Be && ot && (Be = ot, ot = 0), we.translateBy(
                ae,
                -(Be / Ce) * u.value,
                -(ot / Ce) * u.value
              );
              const dt = U(ae.property("__zoom"));
              _ && clearTimeout(_), H.value ? (C.move({ event: oe, flowTransform: dt }), C.viewportChange(dt), _ = setTimeout(() => {
                C.moveEnd({ event: oe, flowTransform: dt }), C.viewportChangeEnd(dt), H.value = !1;
              }, 150)) : (H.value = !0, C.moveStart({ event: oe, flowTransform: dt }), C.viewportChangeStart(dt));
            },
            { passive: !1 }
          ) : typeof M < "u" && ae.on(
            "wheel.zoom",
            function(oe, ye) {
              const $e = !b.value && oe.type === "wheel" && !oe.ctrlKey, Ie = J.value || w.value, Ce = h.value && oe.ctrlKey;
              if (!Ie && !l.value && !Ce && oe.type === "wheel" || $e || le(oe, m.value))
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
    return (_e, Oe) => (y(), N("div", {
      ref_key: "viewportRef",
      ref: R,
      class: "vue-flow__viewport vue-flow__container"
    }, [
      F(nS, {
        "is-selecting": ee.value,
        "selection-key-pressed": f(q),
        class: Ee({
          connecting: te.value,
          dragging: f(x),
          draggable: f(d) === !0 || Array.isArray(f(d)) && f(d).includes(0)
        })
      }, {
        default: se(() => [
          F(rS, null, {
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
}), aS = ["id"], lS = ["id"], uS = ["id"], cS = {
  name: "A11yDescriptions",
  compatConfig: { MODE: 3 }
}, dS = /* @__PURE__ */ Se({
  ...cS,
  setup(e) {
    const { id: t, disableKeyboardA11y: n, ariaLiveMessage: r } = He();
    return (o, i) => (y(), N(de, null, [
      v("div", {
        id: `${f(Ip)}-${f(t)}`,
        style: { display: "none" }
      }, " Press enter or space to select a node. " + W(f(n) ? "" : "You can then use the arrow keys to move the node around.") + " You can then use the arrow keys to move the node around, press delete to remove it and press escape to cancel. ", 9, aS),
      v("div", {
        id: `${f(Tp)}-${f(t)}`,
        style: { display: "none" }
      }, " Press enter or space to select an edge. You can then press delete to remove it or press escape to cancel. ", 8, lS),
      f(n) ? K("", !0) : (y(), N("div", {
        key: 0,
        id: `${f(TE)}-${f(t)}`,
        "aria-live": "assertive",
        "aria-atomic": "true",
        style: { position: "absolute", width: "1px", height: "1px", margin: "-1px", border: "0", padding: "0", overflow: "hidden", clip: "rect(0px, 0px, 0px, 0px)", "clip-path": "inset(100%)" }
      }, W(f(r)), 9, uS))
    ], 64));
  }
});
function fS() {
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
function pS(e, t, n) {
  return n === ke.Left ? e - t : n === ke.Right ? e + t : e;
}
function hS(e, t, n) {
  return n === ke.Top ? e - t : n === ke.Bottom ? e + t : e;
}
const jl = function({
  radius: e = 10,
  centerX: t = 0,
  centerY: n = 0,
  position: r = ke.Top,
  type: o
}) {
  return Ue("circle", {
    class: `vue-flow__edgeupdater vue-flow__edgeupdater-${o}`,
    cx: pS(t, e, r),
    cy: hS(n, e, r),
    r: e,
    stroke: "transparent",
    fill: "transparent"
  });
};
jl.props = ["radius", "centerX", "centerY", "position", "type"];
jl.compatConfig = { MODE: 3 };
const Mc = jl, vS = Se({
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
      disableKeyboardA11y: w,
      elementsSelectable: b,
      edgesUpdatable: m,
      edgesFocusable: $,
      hooks: C
    } = He(), E = j(() => u(e.id)), { emit: g, on: x } = sx(E.value, i), k = qt(Ki), B = co(), O = X(!1), A = X(!1), R = X(""), D = X(null), T = X("source"), H = X(null), _ = De(
      () => typeof E.value.selectable > "u" ? b.value : E.value.selectable
    ), I = De(() => typeof E.value.updatable > "u" ? m.value : E.value.updatable), S = De(() => typeof E.value.focusable > "u" ? $.value : E.value.focusable);
    tn(ox, e.id), tn(rx, H);
    const L = j(() => E.value.class instanceof Function ? E.value.class(E.value) : E.value.class), V = j(() => E.value.style instanceof Function ? E.value.style(E.value) : E.value.style), q = j(() => {
      const P = E.value.type || "default", z = k?.[`edge-${P}`];
      if (z)
        return z;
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
      const P = d(E.value.source), z = d(E.value.target), Q = "pathOptions" in E.value ? E.value.pathOptions : {};
      if (!P && !z)
        return i.error(new nt(Qe.EDGE_SOURCE_TARGET_MISSING, E.value.id, E.value.source, E.value.target)), null;
      if (!P)
        return i.error(new nt(Qe.EDGE_SOURCE_MISSING, E.value.id, E.value.source)), null;
      if (!z)
        return i.error(new nt(Qe.EDGE_TARGET_MISSING, E.value.id, E.value.target)), null;
      if (!E.value || E.value.hidden || P.hidden || z.hidden)
        return null;
      let oe;
      r.value === kn.Strict ? oe = P.handleBounds.source : oe = [...P.handleBounds.source || [], ...P.handleBounds.target || []];
      const ye = wc(oe, E.value.sourceHandle);
      let $e;
      r.value === kn.Strict ? $e = z.handleBounds.target : $e = [...z.handleBounds.target || [], ...z.handleBounds.source || []];
      const Ie = wc($e, E.value.targetHandle), Ce = ye?.position || ke.Bottom, Me = Ie?.position || ke.Top, { x: Re, y: Be } = ao(P, ye, Ce), { x: ot, y: dt } = ao(z, Ie, Me);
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
              inactive: !_.value && !C.value.edgeClick.hasListeners()
            }
          ],
          tabIndex: S.value ? 0 : void 0,
          "aria-label": E.value.ariaLabel === null ? void 0 : E.value.ariaLabel ?? `Edge from ${E.value.source} to ${E.value.target}`,
          "aria-describedby": S.value ? `${Tp}-${t}` : void 0,
          "aria-roledescription": "edge",
          role: S.value ? "group" : "img",
          ...E.value.domAttributes,
          onClick: Y,
          onContextmenu: G,
          onDblclick: U,
          onMouseenter: le,
          onMousemove: _e,
          onMouseleave: Oe,
          onKeyDown: S.value ? M : void 0
        },
        [
          A.value ? null : Ue(q.value === !1 ? l.value.default : q.value, {
            id: e.id,
            sourceNode: P,
            targetNode: z,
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
            markerStart: `url('#${Yo(E.value.markerStart, t)}')`,
            markerEnd: `url('#${Yo(E.value.markerEnd, t)}')`,
            sourcePosition: Ce,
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
                  position: Ce,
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
    function Z(P, z) {
      g.update({ event: P, edge: E.value, connection: z });
    }
    function ee(P) {
      g.updateEnd({ event: P, edge: E.value }), A.value = !1;
    }
    function te(P, z) {
      P.button === 0 && (A.value = !0, R.value = z ? E.value.target : E.value.source, D.value = (z ? E.value.targetHandle : E.value.sourceHandle) ?? null, T.value = z ? "target" : "source", g.updateStart({ event: P, edge: E.value }), J(P));
    }
    function Y(P) {
      var z;
      const Q = { event: P, edge: E.value };
      _.value && (s.value = !1, E.value.selected && h.value ? (c([E.value]), (z = H.value) == null || z.blur()) : n([E.value])), g.click(Q);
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
      var z;
      !w.value && Mp.includes(P.key) && _.value && (P.key === "Escape" ? ((z = H.value) == null || z.blur(), c([u(e.id)])) : n([u(e.id)]));
    }
  }
}), gS = vS, mS = Se({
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
      var C;
      return d((C = r.value) == null ? void 0 : C.nodeId);
    }), w = j(() => {
      var C;
      return d((C = o.value) == null ? void 0 : C.nodeId) ?? null;
    }), b = j(() => ({
      x: (i.value.x - u.value.x) / u.value.zoom,
      y: (i.value.y - u.value.y) / u.value.zoom
    })), m = j(
      () => l.value.markerStart ? `url(#${Yo(l.value.markerStart, t)})` : ""
    ), $ = j(
      () => l.value.markerEnd ? `url(#${Yo(l.value.markerEnd, t)})` : ""
    );
    return () => {
      var C, E, g;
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
      w.value && (n.value === kn.Strict ? H = ((C = w.value.handleBounds[k === "source" ? "target" : "source"]) == null ? void 0 : C.find(
        (V) => {
          var q;
          return V.id === ((q = o.value) == null ? void 0 : q.id);
        }
      )) || null : H = ((E = [...w.value.handleBounds.source ?? [], ...w.value.handleBounds.target ?? []]) == null ? void 0 : E.find(
        (V) => {
          var q;
          return V.id === ((q = o.value) == null ? void 0 : q.id);
        }
      )) || null);
      const _ = ((g = o.value) == null ? void 0 : g.position) ?? (R ? Ya[R] : null);
      if (!R || !_)
        return null;
      const I = s.value ?? l.value.type ?? Nn.Bezier;
      let S = "";
      const L = {
        sourceX: D,
        sourceY: T,
        sourcePosition: R,
        targetX: b.value.x,
        targetY: b.value.y,
        targetPosition: _
      };
      return I === Nn.Bezier ? [S] = es(L) : I === Nn.Step ? [S] = Ka({
        ...L,
        borderRadius: 0
      }) : I === Nn.SmoothStep ? [S] = Ka(L) : I === Nn.SimpleBezier ? [S] = eh(L) : S = `M${D},${T} ${b.value.x},${b.value.y}`, Ue(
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
            targetNode: w.value,
            targetHandle: H,
            markerEnd: $.value,
            markerStart: m.value,
            connectionStatus: c.value
          }) : Ue("path", {
            d: S,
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
}), yS = mS, wS = ["id", "markerWidth", "markerHeight", "markerUnits", "orient"], bS = {
  name: "MarkerType",
  compatConfig: { MODE: 3 }
}, kS = /* @__PURE__ */ Se({
  ...bS,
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
    return (t, n) => (y(), N("marker", {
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
      t.type === f(_i).ArrowClosed ? (y(), N("polyline", {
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
      t.type === f(_i).Arrow ? (y(), N("polyline", {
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
    ], 8, wS));
  }
}), _S = {
  class: "vue-flow__marker vue-flow__container",
  "aria-hidden": "true"
}, $S = {
  name: "MarkerDefinitions",
  compatConfig: { MODE: 3 }
}, ES = /* @__PURE__ */ Se({
  ...$S,
  setup(e) {
    const { id: t, edges: n, connectionLineOptions: r, defaultMarkerColor: o } = He(), i = j(() => {
      const s = /* @__PURE__ */ new Set(), a = [], l = (c) => {
        if (c) {
          const u = Yo(c, t);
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
    return (s, a) => (y(), N("svg", _S, [
      v("defs", null, [
        (y(!0), N(de, null, Te(i.value, (l) => (y(), ce(kS, {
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
}), xS = {
  name: "Edges",
  compatConfig: { MODE: 3 }
}, SS = /* @__PURE__ */ Se({
  ...xS,
  setup(e) {
    const { findNode: t, getEdges: n, elevateEdgesOnSelect: r } = He();
    return (o, i) => (y(), N(de, null, [
      F(ES),
      (y(!0), N(de, null, Te(f(n), (s) => (y(), N("svg", {
        key: s.id,
        class: "vue-flow__edges vue-flow__container",
        style: Ge({ zIndex: f(WE)(s, f(t), f(r)) })
      }, [
        F(f(gS), {
          id: s.id
        }, null, 8, ["id"])
      ], 4))), 128)),
      F(f(yS))
    ], 64));
  }
}), CS = Se({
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
      disableKeyboardA11y: w,
      ariaLiveMessage: b,
      snapToGrid: m,
      snapGrid: $,
      nodeDragThreshold: C,
      nodesDraggable: E,
      elementsSelectable: g,
      nodesConnectable: x,
      nodesFocusable: k,
      hooks: B
    } = He(), O = X(null);
    tn(Wp, O), tn(Wl, e.id);
    const A = qt(Ki), R = co(), D = Kp(), { node: T, parentNode: H } = Xp(e.id), { emit: _, on: I } = ux(T, s), S = De(() => typeof T.draggable > "u" ? E.value : T.draggable), L = De(() => typeof T.selectable > "u" ? g.value : T.selectable), V = De(() => typeof T.connectable > "u" ? x.value : T.connectable), q = De(() => typeof T.focusable > "u" ? k.value : T.focusable), J = j(
      () => L.value || S.value || B.value.nodeClick.hasListeners() || B.value.nodeDoubleClick.hasListeners() || B.value.nodeMouseEnter.hasListeners() || B.value.nodeMouseMove.hasListeners() || B.value.nodeMouseLeave.hasListeners()
    ), ie = De(() => !!T.dimensions.width && !!T.dimensions.height), fe = j(() => {
      const z = T.type || "default", Q = A?.[`node-${z}`];
      if (Q)
        return Q;
      let oe = T.template || d.value[z];
      if (typeof oe == "string" && R) {
        const ye = Object.keys(R.appContext.components);
        ye && ye.includes(z) && (oe = Ef(z, !1));
      }
      return oe && typeof oe != "string" ? oe : (s.error(new nt(Qe.NODE_TYPE_MISSING, oe)), !1);
    }), Z = jp({
      id: e.id,
      el: O,
      disabled: () => !S.value,
      selectable: L,
      dragHandle: () => T.dragHandle,
      onStart(z) {
        _.dragStart(z);
      },
      onDrag(z) {
        _.drag(z);
      },
      onStop(z) {
        _.dragStop(z);
      },
      onClick(z) {
        M(z);
      }
    }), ee = j(() => T.class instanceof Function ? T.class(T) : T.class), te = j(() => {
      const z = (T.style instanceof Function ? T.style(T) : T.style) || {}, Q = T.width instanceof Function ? T.width(T) : T.width, oe = T.height instanceof Function ? T.height(T) : T.height;
      return !z.width && Q && (z.width = typeof Q == "string" ? Q : `${Q}px`), !z.height && oe && (z.height = typeof oe == "string" ? oe : `${oe}px`), z;
    }), Y = De(() => Number(T.zIndex ?? te.value.zIndex ?? 0));
    return u((z) => {
      (z.includes(e.id) || !z.length) && U();
    }), Ye(() => {
      Ne(
        () => T.hidden,
        (z = !1, Q, oe) => {
          !z && O.value && (e.resizeObserver.observe(O.value), oe(() => {
            O.value && e.resizeObserver.unobserve(O.value);
          }));
        },
        { immediate: !0, flush: "post" }
      );
    }), Ne([() => T.type, () => T.sourcePosition, () => T.targetPosition], () => {
      qe(() => {
        c([{ id: e.id, nodeElement: O.value, forceUpdate: !0 }]);
      });
    }), Ne(
      [
        () => T.position.x,
        () => T.position.y,
        () => {
          var z;
          return (z = H.value) == null ? void 0 : z.computedPosition.x;
        },
        () => {
          var z;
          return (z = H.value) == null ? void 0 : z.computedPosition.y;
        },
        () => {
          var z;
          return (z = H.value) == null ? void 0 : z.computedPosition.z;
        },
        Y,
        () => T.selected,
        () => T.dimensions.height,
        () => T.dimensions.width,
        () => {
          var z;
          return (z = H.value) == null ? void 0 : z.dimensions.height;
        },
        () => {
          var z;
          return (z = H.value) == null ? void 0 : z.dimensions.width;
        }
      ],
      ([z, Q, oe, ye, $e, Ie]) => {
        const Ce = {
          x: z,
          y: Q,
          z: Ie + (h.value && T.selected ? 1e3 : 0)
        };
        typeof oe < "u" && typeof ye < "u" ? T.computedPosition = VE({ x: oe, y: ye, z: $e }, Ce) : T.computedPosition = Ce;
      },
      { flush: "post", immediate: !0 }
    ), Ne([() => T.extent, p], ([z, Q], [oe, ye]) => {
      (z !== oe || Q !== ye) && G();
    }), T.extent === "parent" || typeof T.extent == "object" && "range" in T.extent && T.extent.range === "parent" ? La(() => ie).toBe(!0).then(G) : G(), () => T.hidden ? null : Ue(
      "div",
      {
        ref: O,
        "data-id": T.id,
        class: [
          "vue-flow__node",
          `vue-flow__node-${fe.value === !1 ? "default" : T.type || "default"}`,
          {
            [n.value]: S.value,
            dragging: Z?.value,
            draggable: S.value,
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
        "aria-describedby": w.value ? void 0 : `${Ip}-${t}`,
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
      const z = T.computedPosition, { computedPosition: Q, position: oe } = Ul(
        T,
        m.value ? Xi(z, $.value) : z,
        s.error,
        p.value,
        H.value
      );
      (T.computedPosition.x !== Q.x || T.computedPosition.y !== Q.y) && (T.computedPosition = { ...T.computedPosition, ...Q }), (T.position.x !== oe.x || T.position.y !== oe.y) && (T.position = oe);
    }
    function U() {
      O.value && c([{ id: e.id, nodeElement: O.value, forceUpdate: !0 }]);
    }
    function le(z) {
      Z?.value || _.mouseEnter({ event: z, node: T });
    }
    function _e(z) {
      Z?.value || _.mouseMove({ event: z, node: T });
    }
    function Oe(z) {
      Z?.value || _.mouseLeave({ event: z, node: T });
    }
    function we(z) {
      return _.contextMenu({ event: z, node: T });
    }
    function ae(z) {
      return _.doubleClick({ event: z, node: T });
    }
    function M(z) {
      L.value && (!r.value || !S.value || C.value > 0) && Xa(
        T,
        i.value,
        l,
        a,
        o,
        !1,
        O.value
      ), _.click({ event: z, node: T });
    }
    function P(z) {
      if (!(ja(z) || w.value))
        if (Mp.includes(z.key) && L.value) {
          const Q = z.key === "Escape";
          Xa(
            T,
            i.value,
            l,
            a,
            o,
            Q,
            O.value
          );
        } else S.value && T.selected && Qn[z.key] && (z.preventDefault(), b.value = `Moved selected node ${z.key.replace("Arrow", "").toLowerCase()}. New position, x: ${~~T.position.x}, y: ${~~T.position.y}`, D(
          {
            x: Qn[z.key].x,
            y: Qn[z.key].y
          },
          z.shiftKey
        ));
    }
  }
}), NS = CS, IS = {
  height: "0",
  width: "0"
}, TS = {
  name: "EdgeLabelRenderer",
  compatConfig: { MODE: 3 }
}, Oc = /* @__PURE__ */ Se({
  ...TS,
  setup(e) {
    const { viewportRef: t } = He(), n = De(() => {
      var r;
      return (r = t.value) == null ? void 0 : r.getElementsByClassName("vue-flow__edge-labels")[0];
    });
    return (r, o) => (y(), N("svg", null, [
      (y(), N("foreignObject", IS, [
        (y(), ce(ay, {
          to: n.value,
          disabled: !n.value
        }, [
          je(r.$slots, "default")
        ], 8, ["to", "disabled"]))
      ]))
    ]));
  }
});
function MS(e = { includeHiddenNodes: !1 }) {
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
const OS = { class: "vue-flow__nodes vue-flow__container" }, AS = {
  name: "Nodes",
  compatConfig: { MODE: 3 }
}, RS = /* @__PURE__ */ Se({
  ...AS,
  setup(e) {
    const { getNodes: t, updateNodeDimensions: n, emits: r } = He(), o = MS(), i = X();
    return Ne(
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
    }), (s, a) => (y(), N("div", OS, [
      i.value ? (y(!0), N(de, { key: 0 }, Te(f(t), (l, c, u, d) => {
        const p = [l.id];
        if (d && d.key === l.id && cy(d, p))
          return d;
        const h = (y(), ce(f(NS), {
          id: l.id,
          key: l.id,
          "resize-observer": i.value
        }, null, 8, ["id", "resize-observer"]));
        return h.memo = p, h;
      }, a, 0), 128)) : K("", !0)
    ]));
  }
});
function DS() {
  const { emits: e } = He();
  Ye(() => {
    if (qp()) {
      const t = document.querySelector(".vue-flow__pane");
      t && window.getComputedStyle(t).zIndex !== "1" && e.error(new nt(Qe.MISSING_STYLES));
    }
  });
}
const PS = /* @__PURE__ */ v("div", { class: "vue-flow__edge-labels" }, null, -1), LS = {
  name: "VueFlow",
  compatConfig: { MODE: 3 }
}, nh = /* @__PURE__ */ Se({
  ...LS,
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
    const r = e, o = $f(), i = ks(r, "modelValue", n), s = ks(r, "nodes", n), a = ks(r, "edges", n), l = He(r), c = px({ modelValue: i, nodes: s, edges: a }, r, l);
    return vx(n, l.hooks), fS(), DS(), tn(Ki, o), ly(c), t(l), (u, d) => (y(), N("div", {
      ref: f(l).vueFlowRef,
      class: "vue-flow"
    }, [
      F(sS, null, {
        default: se(() => [
          F(SS),
          PS,
          F(RS),
          je(u.$slots, "zoom-pane")
        ]),
        _: 3
      }),
      je(u.$slots, "default"),
      F(dS)
    ], 512));
  }
}), BS = {
  name: "Panel",
  compatConfig: { MODE: 3 }
}, oh = /* @__PURE__ */ Se({
  ...BS,
  props: {
    position: {}
  },
  setup(e) {
    const t = e, { userSelectionActive: n } = He(), r = j(() => `${t.position}`.split("-"));
    return (o, i) => (y(), N("div", {
      class: Ee(["vue-flow__panel", r.value]),
      style: Ge({ pointerEvents: f(n) ? "none" : "all" })
    }, [
      je(o.$slots, "default")
    ], 6));
  }
}), Ko = 268, ur = 96, Za = 64, To = 6, Ja = 8, Os = Ja * 2, VS = 4, rh = 28, Si = 304;
function ih(e, t = !1) {
  const o = (e.length > 1 || (e[0]?.id ?? "") !== "" ? Math.max(e.length, 1) : 1) + (t ? 1 : 0), i = Math.max(
    1,
    Math.floor((Si - Os + To) / (Za + To))
  ), s = Math.min(o, VS, i), a = Math.ceil(o / s), l = o <= 2 ? Ko : Os + s * Za + (s - 1) * To, c = Math.min(Si, Math.max(Ko, l)), u = Math.floor((c - Os - (s - 1) * To) / s);
  return {
    width: c,
    height: ur + Math.max(0, a - 1) * rh,
    columns: s,
    rows: a,
    cellWidth: u
  };
}
function Zo(e) {
  return e === "combine";
}
function Gl(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function FS(e) {
  return Gl(e).mode === "first_wins" ? "first_wins" : "wait_all";
}
function zS(e, t) {
  return FS(t);
}
function HS(e) {
  return Gl(e).output_mode === "array" ? "array" : "object";
}
function US(e, t, n) {
  return { kind: "combine", config: { ...Gl(e), mode: t, output_mode: n } };
}
function qS(e, t) {
  const n = e.nodes[t];
  if (!n || !Zo(n.kind)) return null;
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
function WS(e) {
  return `These are the True and False arms of “${e}” — only one ever runs, so wait-all would wait forever for the other. Use first-wins here.`;
}
function sh(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
const jS = 8;
function GS(e, t) {
  const n = sh(t), r = Number(n.batch_size), o = Number.isFinite(r) && r > 0 ? r : jS, i = n.continue_on_error === !0;
  return { sourceKey: String(n.source_array_key || ""), batchSize: o, continueOnError: i };
}
function YS(e, t) {
  return { kind: "for_each", config: {
    ...sh(e),
    source_array_key: t.sourceKey.trim(),
    batch_size: Math.max(1, Math.round(t.batchSize) || 1),
    continue_on_error: t.continueOnError
  } };
}
function Yl(e, t) {
  if (t === "start") return "ok";
  const n = (e || "").toLowerCase();
  return n === "failed" || n === "error" ? "err" : n === "false" || n === "no" ? "false" : n === "reject" || n === "rejected" || n === "declined" || n === "timeout" || n === "timed_out" ? "reject" : n === "true" || n === "yes" || n === "approve" || n === "approved" || n === "result" || n === "done" || n === "out" || n === "" ? "ok" : "default";
}
function XS(e) {
  return e === "start" ? "Input Contract" : e === "finish" ? "Success Output" : e === "error" ? "Error Output" : null;
}
function Qa(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function As(e, t) {
  const n = Qa(e), r = Qa(n.properties), o = Object.keys(r);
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
function KS(e, t = !1) {
  const n = Qa(e.config);
  if (e.kind === "start")
    return As(n.input_schema ?? e.input_schema, "No input fields");
  if (e.kind === "finish")
    return As(n.output_schema ?? e.output_schema, "Pass-through output");
  if (e.kind === "error")
    return As(n.error_schema ?? e.error_schema, "{ code, message }");
  if (e.kind === "branch") {
    const r = typeof n.predicate == "string" ? n.predicate.trim() : typeof n.expression == "string" ? n.expression.trim() : "";
    return r ? `IF ${r}` : "Configure condition";
  }
  if (e.kind === "cycle") {
    const r = typeof n.predicate == "string" ? n.predicate.trim() : "";
    return r ? `WHILE ${r}` : "Loop while condition holds";
  }
  if (Bo(e.kind)) {
    const r = typeof n.items == "string" ? n.items.trim() : "";
    return r ? `EACH ${r}` : "Iterate over items";
  }
  if (Zo(e.kind))
    return n.mode === "first_wins" ? "First path wins" : "Wait for all paths";
  if (t) {
    const r = e.child_interface, o = r?.input_schema ?? e.input_schema, i = r?.output_schema ?? e.output_schema;
    return o != null || i != null ? `${Mu(o)} → ${Mu(i)}` : void 0;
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
const ah = Symbol("wf-canvas-port-interaction"), ZS = ["title", "aria-label"], JS = ["title"], QS = { class: "wfn-main" }, eC = { class: "wfn-well" }, tC = {
  key: 0,
  class: "wfn-status wfn-status--ok",
  "aria-hidden": "true"
}, nC = {
  key: 1,
  class: "wfn-status wfn-status--fail",
  "aria-hidden": "true"
}, oC = { class: "wfn-body" }, rC = { class: "wfn-eyebrow" }, iC = { class: "wfn-kind" }, sC = { class: "wfn-eyebrow-badges" }, aC = {
  key: 0,
  class: "wfn-await-pulse",
  "aria-hidden": "true"
}, lC = {
  key: 1,
  class: "wfn-pin-chip",
  title: "Test output pinned"
}, uC = {
  class: "wfn-grip",
  "aria-hidden": "true"
}, cC = { class: "wfn-title" }, dC = ["title"], fC = {
  key: 3,
  class: "wfn-ports wfn-portrow",
  role: "group",
  "aria-label": "Outputs"
}, pC = ["data-port-id", "onPointerdown", "onClick"], hC = ["title"], lh = /* @__PURE__ */ Se({
  __name: "WorkflowNode",
  props: {
    id: {},
    data: {},
    selected: { type: Boolean }
  },
  setup(e) {
    const t = e, n = qt(ah, null), r = j(() => t.id || t.data.id || ""), o = j(() => t.data.outPorts.length > 1 || (t.data.outPorts[0]?.id ?? "") !== ""), i = j(() => t.data.boundaryRole), s = j(() => t.data.direction || "TB"), a = j(() => i.value !== "start"), l = j(() => i.value !== "finish" && i.value !== "error"), c = j(() => a.value && s.value === "TB" && i.value !== "error"), u = j(() => a.value && (s.value === "LR" || i.value === "error")), d = j(() => XS(i.value) || t.data.kindLabel), p = j(() => t.data.summary || t.data.sub || ""), h = j(() => new Set(t.data.wiredPorts || [])), w = j(() => {
      if (!l.value) return [];
      const A = s.value === "LR" && !o.value ? ke.Right : ke.Bottom, R = [];
      if (o.value)
        for (const D of t.data.outPorts)
          R.push({
            handleId: D.id,
            portKey: D.id,
            label: D.label || D.id,
            tone: Yl(D.id, i.value),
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
      "--wfn-port-columns": String(Math.min(w.value.length || 1, m.value.columns || 1)),
      "--wfn-port-rows": String(m.value.rows),
      "--wfn-port-cell-width": `${m.value.cellWidth}px`,
      "--wfn-port-row-height": `${rh}px`,
      "--wfn-port-left": `${Ja}px`,
      "--wfn-port-right": `${Ja}px`,
      "--wfn-port-gap": `${To}px`,
      "--wfn-port-min-width": `${Za}px`
    })), C = j(() => {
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
    return (A, R) => (y(), N("div", {
      class: Ee(["wfn", [
        `wfn--${e.data.kind}`,
        f(If)(e.data.hueVar),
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
      e.data.issue ? (y(), N("span", {
        key: 0,
        class: "wfn-issue",
        title: e.data.issue,
        "aria-hidden": "true"
      }, [
        F(f(re), { icon: "tabler:alert-triangle" })
      ], 8, JS)) : K("", !0),
      c.value ? (y(), ce(f(Dn), {
        key: 1,
        id: "in-top",
        type: "target",
        position: f(ke).Top,
        class: "wfn-port wfn-port--in",
        "aria-label": "Connect into step",
        title: "Connect into step"
      }, null, 8, ["position"])) : K("", !0),
      u.value ? (y(), ce(f(Dn), {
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
      v("div", QS, [
        v("div", eC, [
          F(f(re), {
            icon: e.data.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          e.data.runStatus === "completed" ? (y(), N("span", tC, [
            F(f(re), { icon: "tabler:check" })
          ])) : e.data.runStatus === "failed" ? (y(), N("span", nC, [
            F(f(re), { icon: "tabler:x" })
          ])) : K("", !0)
        ]),
        v("div", oC, [
          v("div", rC, [
            v("span", iC, W(d.value), 1),
            v("span", sC, [
              C.value ? (y(), N("span", {
                key: 0,
                class: Ee(["wfn-inline-run", [`wfn-inline-run--${C.value.tone}`, e.data.runStatus === "awaiting" && "wfn-await"]])
              }, [
                e.data.runStatus === "awaiting" ? (y(), N("span", aC)) : K("", !0),
                v("span", null, W(C.value.label), 1)
              ], 2)) : K("", !0),
              e.data.pinnedOutput ? (y(), N("span", lC, [
                F(f(re), {
                  icon: "tabler:pin-filled",
                  "aria-hidden": "true"
                }),
                R[0] || (R[0] = v("span", null, "Pinned", -1))
              ])) : K("", !0),
              v("span", uC, [
                F(f(re), { icon: "tabler:grip-vertical" })
              ])
            ])
          ]),
          v("div", cC, W(e.data.title), 1),
          p.value ? (y(), N("div", {
            key: 0,
            class: "wfn-sub",
            title: p.value
          }, W(p.value), 9, dC)) : K("", !0)
        ])
      ]),
      l.value && w.value.length ? (y(), N("div", fC, [
        (y(!0), N(de, null, Te(w.value, (D) => (y(), N("div", {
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
          F(f(Dn), {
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
          }, W(D.label), 9, hC),
          R[2] || (R[2] = v("span", {
            class: "wfn-port-socket",
            "aria-hidden": "true"
          }, null, -1))
        ], 42, pC))), 128))
      ])) : K("", !0)
    ], 46, ZS));
  }
});
var el = "http://www.w3.org/1999/xhtml";
const Dc = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: el,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};
function uh(e) {
  var t = e += "", n = t.indexOf(":");
  return n >= 0 && (t = e.slice(0, n)) !== "xmlns" && (e = e.slice(n + 1)), Dc.hasOwnProperty(t) ? { space: Dc[t], local: e } : e;
}
function vC(e) {
  return function() {
    var t = this.ownerDocument, n = this.namespaceURI;
    return n === el && t.documentElement.namespaceURI === el ? t.createElement(e) : t.createElementNS(n, e);
  };
}
function gC(e) {
  return function() {
    return this.ownerDocument.createElementNS(e.space, e.local);
  };
}
function ch(e) {
  var t = uh(e);
  return (t.local ? gC : vC)(t);
}
function mC() {
}
function dh(e) {
  return e == null ? mC : function() {
    return this.querySelector(e);
  };
}
function yC(e) {
  typeof e != "function" && (e = dh(e));
  for (var t = this._groups, n = t.length, r = new Array(n), o = 0; o < n; ++o)
    for (var i = t[o], s = i.length, a = r[o] = new Array(s), l, c, u = 0; u < s; ++u)
      (l = i[u]) && (c = e.call(l, l.__data__, u, i)) && ("__data__" in l && (c.__data__ = l.__data__), a[u] = c);
  return new $t(r, this._parents);
}
function wC(e) {
  return e == null ? [] : Array.isArray(e) ? e : Array.from(e);
}
function bC() {
  return [];
}
function kC(e) {
  return e == null ? bC : function() {
    return this.querySelectorAll(e);
  };
}
function _C(e) {
  return function() {
    return wC(e.apply(this, arguments));
  };
}
function $C(e) {
  typeof e == "function" ? e = _C(e) : e = kC(e);
  for (var t = this._groups, n = t.length, r = [], o = [], i = 0; i < n; ++i)
    for (var s = t[i], a = s.length, l, c = 0; c < a; ++c)
      (l = s[c]) && (r.push(e.call(l, l.__data__, c, s)), o.push(l));
  return new $t(r, o);
}
function EC(e) {
  return function() {
    return this.matches(e);
  };
}
function fh(e) {
  return function(t) {
    return t.matches(e);
  };
}
var xC = Array.prototype.find;
function SC(e) {
  return function() {
    return xC.call(this.children, e);
  };
}
function CC() {
  return this.firstElementChild;
}
function NC(e) {
  return this.select(e == null ? CC : SC(typeof e == "function" ? e : fh(e)));
}
var IC = Array.prototype.filter;
function TC() {
  return Array.from(this.children);
}
function MC(e) {
  return function() {
    return IC.call(this.children, e);
  };
}
function OC(e) {
  return this.selectAll(e == null ? TC : MC(typeof e == "function" ? e : fh(e)));
}
function AC(e) {
  typeof e != "function" && (e = EC(e));
  for (var t = this._groups, n = t.length, r = new Array(n), o = 0; o < n; ++o)
    for (var i = t[o], s = i.length, a = r[o] = [], l, c = 0; c < s; ++c)
      (l = i[c]) && e.call(l, l.__data__, c, i) && a.push(l);
  return new $t(r, this._parents);
}
function ph(e) {
  return new Array(e.length);
}
function RC() {
  return new $t(this._enter || this._groups.map(ph), this._parents);
}
function Ci(e, t) {
  this.ownerDocument = e.ownerDocument, this.namespaceURI = e.namespaceURI, this._next = null, this._parent = e, this.__data__ = t;
}
Ci.prototype = {
  constructor: Ci,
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
function DC(e) {
  return function() {
    return e;
  };
}
function PC(e, t, n, r, o, i) {
  for (var s = 0, a, l = t.length, c = i.length; s < c; ++s)
    (a = t[s]) ? (a.__data__ = i[s], r[s] = a) : n[s] = new Ci(e, i[s]);
  for (; s < l; ++s)
    (a = t[s]) && (o[s] = a);
}
function LC(e, t, n, r, o, i, s) {
  var a, l, c = /* @__PURE__ */ new Map(), u = t.length, d = i.length, p = new Array(u), h;
  for (a = 0; a < u; ++a)
    (l = t[a]) && (p[a] = h = s.call(l, l.__data__, a, t) + "", c.has(h) ? o[a] = l : c.set(h, l));
  for (a = 0; a < d; ++a)
    h = s.call(e, i[a], a, i) + "", (l = c.get(h)) ? (r[a] = l, l.__data__ = i[a], c.delete(h)) : n[a] = new Ci(e, i[a]);
  for (a = 0; a < u; ++a)
    (l = t[a]) && c.get(p[a]) === l && (o[a] = l);
}
function BC(e) {
  return e.__data__;
}
function VC(e, t) {
  if (!arguments.length) return Array.from(this, BC);
  var n = t ? LC : PC, r = this._parents, o = this._groups;
  typeof e != "function" && (e = DC(e));
  for (var i = o.length, s = new Array(i), a = new Array(i), l = new Array(i), c = 0; c < i; ++c) {
    var u = r[c], d = o[c], p = d.length, h = FC(e.call(u, u && u.__data__, c, r)), w = h.length, b = a[c] = new Array(w), m = s[c] = new Array(w), $ = l[c] = new Array(p);
    n(u, d, b, m, $, h, t);
    for (var C = 0, E = 0, g, x; C < w; ++C)
      if (g = b[C]) {
        for (C >= E && (E = C + 1); !(x = m[E]) && ++E < w; ) ;
        g._next = x || null;
      }
  }
  return s = new $t(s, r), s._enter = a, s._exit = l, s;
}
function FC(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function zC() {
  return new $t(this._exit || this._groups.map(ph), this._parents);
}
function HC(e, t, n) {
  var r = this.enter(), o = this, i = this.exit();
  return typeof e == "function" ? (r = e(r), r && (r = r.selection())) : r = r.append(e + ""), t != null && (o = t(o), o && (o = o.selection())), n == null ? i.remove() : n(i), r && o ? r.merge(o).order() : o;
}
function UC(e) {
  for (var t = e.selection ? e.selection() : e, n = this._groups, r = t._groups, o = n.length, i = r.length, s = Math.min(o, i), a = new Array(o), l = 0; l < s; ++l)
    for (var c = n[l], u = r[l], d = c.length, p = a[l] = new Array(d), h, w = 0; w < d; ++w)
      (h = c[w] || u[w]) && (p[w] = h);
  for (; l < o; ++l)
    a[l] = n[l];
  return new $t(a, this._parents);
}
function qC() {
  for (var e = this._groups, t = -1, n = e.length; ++t < n; )
    for (var r = e[t], o = r.length - 1, i = r[o], s; --o >= 0; )
      (s = r[o]) && (i && s.compareDocumentPosition(i) ^ 4 && i.parentNode.insertBefore(s, i), i = s);
  return this;
}
function WC(e) {
  e || (e = jC);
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
function jC(e, t) {
  return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function GC() {
  var e = arguments[0];
  return arguments[0] = this, e.apply(null, arguments), this;
}
function YC() {
  return Array.from(this);
}
function XC() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var r = e[t], o = 0, i = r.length; o < i; ++o) {
      var s = r[o];
      if (s) return s;
    }
  return null;
}
function KC() {
  let e = 0;
  for (const t of this) ++e;
  return e;
}
function ZC() {
  return !this.node();
}
function JC(e) {
  for (var t = this._groups, n = 0, r = t.length; n < r; ++n)
    for (var o = t[n], i = 0, s = o.length, a; i < s; ++i)
      (a = o[i]) && e.call(a, a.__data__, i, o);
  return this;
}
function QC(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function e2(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function t2(e, t) {
  return function() {
    this.setAttribute(e, t);
  };
}
function n2(e, t) {
  return function() {
    this.setAttributeNS(e.space, e.local, t);
  };
}
function o2(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttribute(e) : this.setAttribute(e, n);
  };
}
function r2(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttributeNS(e.space, e.local) : this.setAttributeNS(e.space, e.local, n);
  };
}
function i2(e, t) {
  var n = uh(e);
  if (arguments.length < 2) {
    var r = this.node();
    return n.local ? r.getAttributeNS(n.space, n.local) : r.getAttribute(n);
  }
  return this.each((t == null ? n.local ? e2 : QC : typeof t == "function" ? n.local ? r2 : o2 : n.local ? n2 : t2)(n, t));
}
function hh(e) {
  return e.ownerDocument && e.ownerDocument.defaultView || e.document && e || e.defaultView;
}
function s2(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function a2(e, t, n) {
  return function() {
    this.style.setProperty(e, t, n);
  };
}
function l2(e, t, n) {
  return function() {
    var r = t.apply(this, arguments);
    r == null ? this.style.removeProperty(e) : this.style.setProperty(e, r, n);
  };
}
function u2(e, t, n) {
  return arguments.length > 1 ? this.each((t == null ? s2 : typeof t == "function" ? l2 : a2)(e, t, n ?? "")) : c2(this.node(), e);
}
function c2(e, t) {
  return e.style.getPropertyValue(t) || hh(e).getComputedStyle(e, null).getPropertyValue(t);
}
function d2(e) {
  return function() {
    delete this[e];
  };
}
function f2(e, t) {
  return function() {
    this[e] = t;
  };
}
function p2(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? delete this[e] : this[e] = n;
  };
}
function h2(e, t) {
  return arguments.length > 1 ? this.each((t == null ? d2 : typeof t == "function" ? p2 : f2)(e, t)) : this.node()[e];
}
function vh(e) {
  return e.trim().split(/^|\s+/);
}
function Xl(e) {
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
  for (var n = Xl(e), r = -1, o = t.length; ++r < o; ) n.add(t[r]);
}
function yh(e, t) {
  for (var n = Xl(e), r = -1, o = t.length; ++r < o; ) n.remove(t[r]);
}
function v2(e) {
  return function() {
    mh(this, e);
  };
}
function g2(e) {
  return function() {
    yh(this, e);
  };
}
function m2(e, t) {
  return function() {
    (t.apply(this, arguments) ? mh : yh)(this, e);
  };
}
function y2(e, t) {
  var n = vh(e + "");
  if (arguments.length < 2) {
    for (var r = Xl(this.node()), o = -1, i = n.length; ++o < i; ) if (!r.contains(n[o])) return !1;
    return !0;
  }
  return this.each((typeof t == "function" ? m2 : t ? v2 : g2)(n, t));
}
function w2() {
  this.textContent = "";
}
function b2(e) {
  return function() {
    this.textContent = e;
  };
}
function k2(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.textContent = t ?? "";
  };
}
function _2(e) {
  return arguments.length ? this.each(e == null ? w2 : (typeof e == "function" ? k2 : b2)(e)) : this.node().textContent;
}
function $2() {
  this.innerHTML = "";
}
function E2(e) {
  return function() {
    this.innerHTML = e;
  };
}
function x2(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.innerHTML = t ?? "";
  };
}
function S2(e) {
  return arguments.length ? this.each(e == null ? $2 : (typeof e == "function" ? x2 : E2)(e)) : this.node().innerHTML;
}
function C2() {
  this.nextSibling && this.parentNode.appendChild(this);
}
function N2() {
  return this.each(C2);
}
function I2() {
  this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function T2() {
  return this.each(I2);
}
function M2(e) {
  var t = typeof e == "function" ? e : ch(e);
  return this.select(function() {
    return this.appendChild(t.apply(this, arguments));
  });
}
function O2() {
  return null;
}
function A2(e, t) {
  var n = typeof e == "function" ? e : ch(e), r = t == null ? O2 : typeof t == "function" ? t : dh(t);
  return this.select(function() {
    return this.insertBefore(n.apply(this, arguments), r.apply(this, arguments) || null);
  });
}
function R2() {
  var e = this.parentNode;
  e && e.removeChild(this);
}
function D2() {
  return this.each(R2);
}
function P2() {
  var e = this.cloneNode(!1), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function L2() {
  var e = this.cloneNode(!0), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function B2(e) {
  return this.select(e ? L2 : P2);
}
function V2(e) {
  return arguments.length ? this.property("__data__", e) : this.node().__data__;
}
function F2(e) {
  return function(t) {
    e.call(this, t, this.__data__);
  };
}
function z2(e) {
  return e.trim().split(/^|\s+/).map(function(t) {
    var n = "", r = t.indexOf(".");
    return r >= 0 && (n = t.slice(r + 1), t = t.slice(0, r)), { type: t, name: n };
  });
}
function H2(e) {
  return function() {
    var t = this.__on;
    if (t) {
      for (var n = 0, r = -1, o = t.length, i; n < o; ++n)
        i = t[n], (!e.type || i.type === e.type) && i.name === e.name ? this.removeEventListener(i.type, i.listener, i.options) : t[++r] = i;
      ++r ? t.length = r : delete this.__on;
    }
  };
}
function U2(e, t, n) {
  return function() {
    var r = this.__on, o, i = F2(t);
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
function q2(e, t, n) {
  var r = z2(e + ""), o, i = r.length, s;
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
  for (a = t ? U2 : H2, o = 0; o < i; ++o) this.each(a(r[o], t, n));
  return this;
}
function wh(e, t, n) {
  var r = hh(e), o = r.CustomEvent;
  typeof o == "function" ? o = new o(t, n) : (o = r.document.createEvent("Event"), n ? (o.initEvent(t, n.bubbles, n.cancelable), o.detail = n.detail) : o.initEvent(t, !1, !1)), e.dispatchEvent(o);
}
function W2(e, t) {
  return function() {
    return wh(this, e, t);
  };
}
function j2(e, t) {
  return function() {
    return wh(this, e, t.apply(this, arguments));
  };
}
function G2(e, t) {
  return this.each((typeof t == "function" ? j2 : W2)(e, t));
}
function* Y2() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var r = e[t], o = 0, i = r.length, s; o < i; ++o)
      (s = r[o]) && (yield s);
}
var X2 = [null];
function $t(e, t) {
  this._groups = e, this._parents = t;
}
function K2() {
  return this;
}
$t.prototype = {
  constructor: $t,
  select: yC,
  selectAll: $C,
  selectChild: NC,
  selectChildren: OC,
  filter: AC,
  data: VC,
  enter: RC,
  exit: zC,
  join: HC,
  merge: UC,
  selection: K2,
  order: qC,
  sort: WC,
  call: GC,
  nodes: YC,
  node: XC,
  size: KC,
  empty: ZC,
  each: JC,
  attr: i2,
  style: u2,
  property: h2,
  classed: y2,
  text: _2,
  html: S2,
  raise: N2,
  lower: T2,
  append: M2,
  insert: A2,
  remove: D2,
  clone: B2,
  datum: V2,
  on: q2,
  dispatch: G2,
  [Symbol.iterator]: Y2
};
function Jo(e) {
  return typeof e == "string" ? new $t([[document.querySelector(e)]], [document.documentElement]) : new $t([[e]], X2);
}
function Z2(e) {
  let t;
  for (; t = e.sourceEvent; ) e = t;
  return e;
}
function Pc(e, t) {
  if (e = Z2(e), t === void 0 && (t = e.currentTarget), t) {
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
var J2 = { value: () => {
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
function Q2(e, t) {
  return e.trim().split(/^|\s+/).map(function(n) {
    var r = "", o = n.indexOf(".");
    if (o >= 0 && (r = n.slice(o + 1), n = n.slice(0, o)), n && !t.hasOwnProperty(n)) throw new Error("unknown type: " + n);
    return { type: n, name: r };
  });
}
ti.prototype = bh.prototype = {
  constructor: ti,
  on: function(e, t) {
    var n = this._, r = Q2(e + "", n), o, i = -1, s = r.length;
    if (arguments.length < 2) {
      for (; ++i < s; ) if ((o = (e = r[i]).type) && (o = eN(n[o], e.name))) return o;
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
function eN(e, t) {
  for (var n = 0, r = e.length, o; n < r; ++n)
    if ((o = e[n]).name === t)
      return o.value;
}
function Lc(e, t, n) {
  for (var r = 0, o = e.length; r < o; ++r)
    if (e[r].name === t) {
      e[r] = J2, e = e.slice(0, r).concat(e.slice(r + 1));
      break;
    }
  return n != null && e.push({ name: t, value: n }), e;
}
const tN = { passive: !1 }, Qo = { capture: !0, passive: !1 };
function Rs(e) {
  e.stopImmediatePropagation();
}
function eo(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function nN(e) {
  var t = e.document.documentElement, n = Jo(e).on("dragstart.drag", eo, Qo);
  "onselectstart" in t ? n.on("selectstart.drag", eo, Qo) : (t.__noselect = t.style.MozUserSelect, t.style.MozUserSelect = "none");
}
function oN(e, t) {
  var n = e.document.documentElement, r = Jo(e).on("dragstart.drag", null);
  t && (r.on("click.drag", eo, Qo), setTimeout(function() {
    r.on("click.drag", null);
  }, 0)), "onselectstart" in n ? r.on("selectstart.drag", null) : (n.style.MozUserSelect = n.__noselect, delete n.__noselect);
}
const Br = (e) => () => e;
function tl(e, {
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
tl.prototype.on = function() {
  var e = this._.on.apply(this._, arguments);
  return e === this._ ? this : e;
};
function rN(e) {
  return !e.ctrlKey && !e.button;
}
function iN() {
  return this.parentNode;
}
function sN(e, t) {
  return t ?? { x: e.x, y: e.y };
}
function aN() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function lN() {
  var e = rN, t = iN, n = sN, r = aN, o = {}, i = bh("start", "drag", "end"), s = 0, a, l, c, u, d = 0;
  function p(g) {
    g.on("mousedown.drag", h).filter(r).on("touchstart.drag", m).on("touchmove.drag", $, tN).on("touchend.drag touchcancel.drag", C).style("touch-action", "none").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  function h(g, x) {
    if (!(u || !e.call(this, g, x))) {
      var k = E(this, t.call(this, g, x), g, x, "mouse");
      k && (Jo(g.view).on("mousemove.drag", w, Qo).on("mouseup.drag", b, Qo), nN(g.view), Rs(g), c = !1, a = g.clientX, l = g.clientY, k("start", g));
    }
  }
  function w(g) {
    if (eo(g), !c) {
      var x = g.clientX - a, k = g.clientY - l;
      c = x * x + k * k > d;
    }
    o.mouse("drag", g);
  }
  function b(g) {
    Jo(g.view).on("mousemove.drag mouseup.drag", null), oN(g.view, c), eo(g), o.mouse("end", g);
  }
  function m(g, x) {
    if (e.call(this, g, x)) {
      var k = g.changedTouches, B = t.call(this, g, x), O = k.length, A, R;
      for (A = 0; A < O; ++A)
        (R = E(this, B, g, x, k[A].identifier, k[A])) && (Rs(g), R("start", g, k[A]));
    }
  }
  function $(g) {
    var x = g.changedTouches, k = x.length, B, O;
    for (B = 0; B < k; ++B)
      (O = o[x[B].identifier]) && (eo(g), O("drag", g, x[B]));
  }
  function C(g) {
    var x = g.changedTouches, k = x.length, B, O;
    for (u && clearTimeout(u), u = setTimeout(function() {
      u = null;
    }, 500), B = 0; B < k; ++B)
      (O = o[x[B].identifier]) && (Rs(g), O("end", g, x[B]));
  }
  function E(g, x, k, B, O, A) {
    var R = i.copy(), D = Pc(A || k, x), T, H, _;
    if ((_ = n.call(g, new tl("beforestart", {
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
      return T = _.x - D[0] || 0, H = _.y - D[1] || 0, function I(S, L, V) {
        var q = D, J;
        switch (S) {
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
          S,
          g,
          new tl(S, {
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
    return arguments.length ? (e = typeof g == "function" ? g : Br(!!g), p) : e;
  }, p.container = function(g) {
    return arguments.length ? (t = typeof g == "function" ? g : Br(g), p) : t;
  }, p.subject = function(g) {
    return arguments.length ? (n = typeof g == "function" ? g : Br(g), p) : n;
  }, p.touchable = function(g) {
    return arguments.length ? (r = typeof g == "function" ? g : Br(!!g), p) : r;
  }, p.on = function() {
    var g = i.on.apply(i, arguments);
    return g === i ? p : g;
  }, p.clickDistance = function(g) {
    return arguments.length ? (d = (g = +g) * g, p) : Math.sqrt(d);
  }, p;
}
var Fn = /* @__PURE__ */ ((e) => (e.Line = "line", e.Handle = "handle", e))(Fn || {});
function uN({ width: e, prevWidth: t, height: n, prevHeight: r, invertX: o, invertY: i }) {
  const s = e - t, a = n - r, l = [s > 0 ? 1 : s < 0 ? -1 : 0, a > 0 ? 1 : a < 0 ? -1 : 0];
  return s && o && (l[0] = l[0] * -1), a && i && (l[1] = l[1] * -1), l;
}
const cN = {
  [Fn.Line]: "right",
  [Fn.Handle]: "bottom-right"
}, dN = {
  [Fn.Line]: "borderColor",
  [Fn.Handle]: "backgroundColor"
}, fN = {
  name: "ResizeControl",
  compatConfig: { MODE: 3 }
}, Bc = /* @__PURE__ */ Se({
  ...fN,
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
    const h = De(() => n.position ?? cN[n.variant]), w = j(() => h.value.split("-")), b = De(() => n.color ? { [dN[n.variant]]: n.color } : {}), m = De(() => n.variant === Fn.Handle), $ = j(() => m.value && n.autoScale ? `${Math.max(1 / a.value.zoom, 1)}` : void 0);
    return xf((C) => {
      if (!u.value || !n.nodeId)
        return;
      const E = Jo(u.value), g = h.value.includes("right") || h.value.includes("left"), x = h.value.includes("bottom") || h.value.includes("top"), k = h.value.includes("left"), B = h.value.includes("top"), O = lN().on("start", (A) => {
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
            pointerY: S,
            width: L,
            height: V,
            x: q,
            y: J,
            aspectRatio: ie
          } = d, { x: fe, y: Z, width: ee, height: te } = p, Y = Math.floor(g ? D - I : 0), G = Math.floor(x ? T - S : 0);
          let U = rn(L + (k ? -Y : Y), n.minWidth, n.maxWidth), le = rn(V + (B ? -G : G), n.minHeight, n.maxHeight);
          if (n.keepAspectRatio) {
            const P = U / le;
            let z = ie;
            typeof n.keepAspectRatio == "number" && P !== n.keepAspectRatio && (z = n.keepAspectRatio);
            const Q = g && x, oe = g && !x, ye = x && !g;
            U = P <= z && Q || ye ? le * z : U, le = P > z && Q || oe ? U / z : le, U >= n.maxWidth ? (U = n.maxWidth, le = n.maxWidth / z) : U <= n.minWidth && (U = n.minWidth, le = n.minWidth / z), le >= n.maxHeight ? (le = n.maxHeight, U = n.maxHeight * z) : le <= n.minHeight && (le = n.minHeight, U = n.minHeight * z);
          }
          const _e = U !== ee, Oe = le !== te;
          if (k || B) {
            const P = k ? q - (U - L) : q, z = B ? J - (le - V) : J, Q = P !== fe && _e, oe = z !== Z && Oe;
            if (Q || oe) {
              const ye = {
                id: H.id,
                type: "position",
                from: H.position,
                position: {
                  x: Q ? P : fe,
                  y: oe ? z : Z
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
          const we = uN({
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
      E.call(O), C(() => {
        E.on(".drag", null);
      });
    }), (C, E) => (y(), N("div", {
      ref_key: "resizeControlRef",
      ref: u,
      class: Ee(["vue-flow__resize-control", [...w.value, C.variant, f(l)]]),
      style: Ge({
        ...b.value,
        scale: $.value
      })
    }, [
      je(C.$slots, "default")
    ], 6));
  }
}), pN = {
  name: "NodeResizer",
  compatConfig: { MODE: 3 },
  inheritAttrs: !1
}, kh = /* @__PURE__ */ Se({
  ...pN,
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
    const n = e, { findNode: r, emits: o } = He(), i = ["top-left", "top-right", "bottom-left", "bottom-right"], s = ["top", "right", "bottom", "left"], a = qt(Wl, null), l = De(() => typeof n.nodeId == "string" ? n.nodeId : a), c = j(() => r(l.value));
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
      ([u, d, p, h, w]) => {
        const b = c.value;
        if (b && w) {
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
    ), (u, d) => u.isVisible ? (y(), N(de, { key: 0 }, [
      (y(), N(de, null, Te(s, (p) => F(Bc, {
        key: p,
        class: Ee(u.lineClassName),
        style: Ge(u.lineStyle),
        "node-id": l.value,
        position: p,
        variant: f(Fn).Line,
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
      (y(), N(de, null, Te(i, (p) => F(Bc, {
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
}), Kl = [
  { key: "amber", hue: "var(--wf-amber)" },
  { key: "teal", hue: "var(--wf-teal)" },
  { key: "blue", hue: "var(--wf-blue)" },
  { key: "violet", hue: "var(--wf-violet)" },
  { key: "rose", hue: "var(--wf-rose)" },
  { key: "slate", hue: "var(--wf-muted)" }
];
function hN(e) {
  return Kl.find((t) => t.key === e)?.hue || "var(--wf-amber)";
}
function Zl(e) {
  return `wf-note--${Kl.find((n) => n.key === e)?.key || "amber"}`;
}
const _h = 200, $h = 120, Eh = "wfPersistNoteSize";
function xh(e, t) {
  const n = j(() => hN(t().color)), r = qt(Eh, null);
  function o(i) {
    const s = i.params;
    r?.(e, s.x, s.y, s.width, s.height);
  }
  return { hue: n, onResizeEnd: o };
}
const vN = ["source"], gN = {
  key: 1,
  class: "wf-note-empty"
}, Sh = /* @__PURE__ */ Se({
  __name: "NoteNode",
  props: {
    id: {},
    data: {},
    selected: { type: Boolean }
  },
  setup(e) {
    const t = e, { hue: n, onResizeEnd: r } = xh(t.id, () => t.data);
    return Ye(() => {
      Fi("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
      });
    }), (o, i) => (y(), N(de, null, [
      F(f(kh), {
        "min-width": f(_h),
        "min-height": f($h),
        "is-visible": !!e.selected,
        color: f(n),
        onResizeEnd: f(r)
      }, null, 8, ["min-width", "min-height", "is-visible", "color", "onResizeEnd"]),
      v("div", {
        class: Ee(["wf-note", [e.selected && "wf-note--selected", f(Zl)(e.data.color)]])
      }, [
        t.data.text ? (y(), N("wc-render-markdown", {
          key: 0,
          class: "wf-note-md",
          source: t.data.text
        }, null, 8, vN)) : (y(), N("div", gN, "Empty note — write markdown in the panel"))
      ], 2)
    ], 64));
  }
}), mN = { class: "wf-frame-title" }, Ch = /* @__PURE__ */ Se({
  __name: "FrameNode",
  props: {
    id: {},
    data: {},
    selected: { type: Boolean }
  },
  setup(e) {
    const t = e, { hue: n, onResizeEnd: r } = xh(t.id, () => t.data), o = j(() => (t.data.text || "").split(`
`)[0]?.trim() || "");
    return (i, s) => (y(), N(de, null, [
      F(f(kh), {
        "min-width": f(_h),
        "min-height": f($h),
        "is-visible": !!e.selected,
        color: f(n),
        onResizeEnd: f(r)
      }, null, 8, ["min-width", "min-height", "is-visible", "color", "onResizeEnd"]),
      v("div", {
        class: Ee(["wf-frame", [e.selected && "wf-frame--selected", f(Zl)(e.data.color)]])
      }, [
        v("div", mN, W(o.value || "Frame"), 1)
      ], 2)
    ], 64));
  }
}), yN = { class: "wf-container-head" }, wN = { class: "wf-container-kind" }, bN = {
  key: 0,
  class: "wf-container-label"
}, Nh = /* @__PURE__ */ Se({
  __name: "ContainerNode",
  props: {
    data: {}
  },
  setup(e) {
    return (t, n) => (y(), N("div", {
      class: Ee(["wf-container", `wf-container--${e.data.kind}`])
    }, [
      v("div", yN, [
        F(f(re), {
          icon: e.data.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"]),
        v("span", wN, W(e.data.kind === "cycle" ? "Loop" : "For each"), 1),
        e.data.label ? (y(), N("span", bN, W(e.data.label), 1)) : K("", !0)
      ])
    ], 2));
  }
});
function kN(e, t, n, r, o, i, s = 1) {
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
  return Rt(e) || t === "error" ? "err" : Yl(e);
}
function _N(e, t, n, r, o) {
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
function $N(e, t, n, r, o, i = 20) {
  const a = t + 14, l = r - Math.max(16, i);
  if (l <= a + 20) {
    const [p, h, w] = es({
      sourceX: e,
      sourceY: t,
      sourcePosition: ke.Bottom,
      targetX: n,
      targetY: r,
      targetPosition: ke.Top
    });
    return { path: p, labelX: h, labelY: w, isBus: !1 };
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
function EN(e) {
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
    return _N(t, n, o, i, b);
  }
  if (u != null && r === ke.Bottom && s === ke.Top && i - n > 150)
    return $N(t, n, o, i, u, d);
  const [p, h, w] = es({
    sourceX: t,
    sourceY: n,
    sourcePosition: r,
    targetX: o,
    targetY: i,
    targetPosition: s,
    curvature: a
  });
  return { path: p, labelX: h, labelY: w, isBus: !1 };
}
const xN = ["d"], SN = ["title"], Ih = /* @__PURE__ */ Se({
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
    }), o = j(() => EN({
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
    })), i = j(() => t.data?.unmappedRequired?.length || 0), s = j(() => t.data?.contractUnavailable === !0), a = j(() => t.data?.tone === "err" && !t.data?.dimmed), l = j(() => t.data?.runPill || ""), c = j(() => kN(
      t.sourceX,
      t.sourceY,
      r.value,
      t.targetY,
      o.value.labelX,
      o.value.labelY,
      n().zoom
    ));
    return (u, d) => (y(), N(de, null, [
      a.value ? (y(), N("path", {
        key: 0,
        d: o.value.path,
        class: "wf-edge-halo",
        fill: "none"
      }, null, 8, xN)) : K("", !0),
      F(f(lr), {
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
      l.value ? (y(), ce(f(Oc), { key: 1 }, {
        default: se(() => [
          v("span", {
            class: "wf-edge-run-pill",
            style: Ge({ transform: `translate(-50%, -50%) translate(${o.value.labelX}px, ${o.value.labelY}px)` })
          }, W(l.value), 5)
        ]),
        _: 1
      })) : K("", !0),
      i.value || s.value ? (y(), ce(f(Oc), { key: 2 }, {
        default: se(() => [
          v("span", {
            class: Ee(["wf-edge-completeness-badge", s.value && "is-contract-unavailable"]),
            title: s.value ? "This step’s input fields are unavailable" : `${i.value} required field${i.value === 1 ? "" : "s"} need mapping`,
            style: Ge({ transform: `translate(-50%, -50%) translate(${c.value.x}px, ${c.value.y}px)` })
          }, W(s.value ? "!" : i.value), 15, SN)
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
function Jl(e) {
  const t = e.type;
  return typeof t == "string" && t ? t : Array.isArray(t) && t.length && typeof t[0] == "string" ? t[0] : _t(e.properties) ? "object" : "any";
}
function Th(e, t, n, r, o) {
  const i = _t(e.properties);
  if (!i) return [];
  const s = [];
  for (const [a, l] of Object.entries(i)) {
    const c = _t(l) || {}, u = n ? `${n}.${a}` : a, d = Jl(c), p = d === "object" && _t(c.properties) && r + 1 < o ? Th(c, t, u, r + 1, o) : [];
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
function CN(e, t = "output") {
  const n = po(e);
  if (!n || _t(n.properties)) return null;
  const r = Jl(n);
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
function cr(e) {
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
function NN(e, t) {
  const n = e ?? "";
  if (t === "number" || t === "integer") {
    const r = Number(n);
    return Number.isFinite(r) && n.trim() !== "" ? String(r) : "0";
  }
  return t === "boolean" ? n === "true" || n === "1" ? "true" : "false" : JSON.stringify(String(n));
}
function Oh(e) {
  return e.mode === "skip" ? null : e.mode === "expr" ? (e.value || "").trim() || null : (e.value ?? "") === "" ? null : NN(e.value, e.type);
}
function nl(e) {
  const t = [];
  for (const n of e) {
    if (!n.key) continue;
    const r = Oh(n);
    r !== null && t.push(`${n.key}: ${r}`);
  }
  return t.length ? `{ ${t.join(", ")} }` : "";
}
function IN(e) {
  return e.map((t) => ({ key: t.key, mode: t.required ? "static" : "skip", value: "", type: t.type }));
}
function Ql(e, t) {
  const n = new Map(t.map((o) => [o.key, o])), r = [];
  for (const o of e) {
    if (!o.required) continue;
    const i = n.get(o.key);
    (!i || Oh(i) === null) && r.push(o.title || o.key);
  }
  return r;
}
function TN(e, t) {
  const n = Ql(e, t);
  return n.length ? `${n.length} required field${n.length === 1 ? "" : "s"} unmapped` : "";
}
function Ah(e, t, n = "output") {
  const r = po(e), o = r ? _t(r.properties) : null;
  if (!o) return [];
  const i = [];
  for (const s of cr(t)) {
    const a = _t(o[s.key]);
    if (!a) continue;
    const l = Jl(a), c = s.type || "any";
    eu(l, c) && i.push({ key: s.key, mode: "expr", value: `${n}.${s.key}`, type: s.type });
  }
  return i;
}
function eu(e, t) {
  if (e === t) return !0;
  const n = /* @__PURE__ */ new Set(["number", "integer"]);
  return !!(n.has(e) && n.has(t) || e === "any" || t === "any");
}
function MN(e, t) {
  return !e || !t || e === "any" || t === "any" ? "neutral" : eu(e, t) ? "ok" : "mismatch";
}
function tu(e) {
  const t = (r) => {
    const o = r.trim();
    return !o || o === "input" || o === "output" ? "" : o;
  };
  if (typeof e == "string") return t(e);
  const n = _t(e);
  return n && typeof n.expr == "string" ? t(n.expr) : "";
}
function ON(e, t, n) {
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
function AN(e, t) {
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
function RN(e) {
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
  const r = AN(n, ",");
  if (r === null) return null;
  const o = [];
  for (const i of r) {
    const s = i.trim();
    if (!s) continue;
    const a = RN(s);
    if (a < 0) return null;
    let l = s.slice(0, a).trim();
    const c = s.slice(a + 1).trim();
    if (!c || ((l.startsWith('"') && l.endsWith('"') || l.startsWith("'") && l.endsWith("'")) && (l = l.slice(1, -1)), !/^[A-Za-z_$][A-Za-z0-9_$]*$/.test(l))) return null;
    o.push({ key: l, rhs: c });
  }
  return o;
}
function ol(e, t) {
  const n = cr(e), r = IN(n), o = (t || "").trim();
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
const Vc = 500, DN = new Set(Object.values(Gf));
function Dh(e) {
  const t = tu(e);
  return t ? ON(t, "input", "output") : "";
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
const PN = /* @__PURE__ */ new Set([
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
function LN(e) {
  return typeof e == "string" && PN.has(e) ? e : null;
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
    const a = Fh(bt(s));
    a && (n.notes[a.id] = a);
  }
  const r = bt(t.layout), o = bt(r.positions ?? t.layout);
  for (const [s, a] of Object.entries(o)) {
    const l = bt(a);
    "x" in l && "y" in l && (n.positions[s] = zh(l));
  }
  const i = bt(t.viewport ?? r.viewport);
  return ("zoom" in i || "x" in i && "y" in i) && (n.viewport = { x: rt(i.x), y: rt(i.y), zoom: rt(i.zoom, 1) }), n.direction = r.direction === "LR" ? "LR" : "TB", n.params = bt(t.params), n.labels = Array.isArray(t.labels) ? t.labels.filter((s) => typeof s == "string") : [], n.headSeq = rt(t.head_seq), n.definitionEditSeq = rt(t.definition_edit_seq), n.canUndo = t.can_undo === !0, n.canRedo = t.can_redo === !0, n;
}
function Bh(e) {
  const t = String(e.id || ""), n = LN(e.kind);
  if (!t || !n) return null;
  const r = { id: t, kind: n, title: String(e.title ?? "Step") };
  e.ref != null && (r.ref = String(e.ref)), e.ref_label != null && (r.ref_label = String(e.ref_label)), e.config != null && (r.config = bt(e.config));
  for (const o of Ol)
    e[o] !== void 0 && e[o] !== !1 && (r[o] = e[o]);
  return e.input_schema !== void 0 && (r.input_schema = e.input_schema), e.output_schema !== void 0 && (r.output_schema = e.output_schema), e.config_schema !== void 0 && (r.config_schema = e.config_schema), e.icon != null && (r.icon = String(e.icon)), e.pinned != null && (r.pinned = e.pinned === !0), e.deletable != null && (r.deletable = e.deletable === !0), e.boundary != null && typeof e.boundary == "object" && (r.boundary = e.boundary), e.child_interface != null && typeof e.child_interface == "object" && (r.child_interface = e.child_interface), Array.isArray(e.ports) && (r.ports = e.ports), r;
}
function Vh(e) {
  const t = String(e.id || ""), n = String(e.source_id || ""), r = String(e.target_id || "");
  if (!t || !n || !r) return null;
  const o = { id: t, source_id: n, target_id: r };
  return e.source_port != null && (o.source_port = String(e.source_port)), e.target_port != null && (o.target_port = String(e.target_port)), e.transform != null && (o.transform = Dh(e.transform)), o;
}
function Fh(e) {
  const t = String(e.id || "");
  if (!t) return null;
  const n = { id: t, text: String(e.body ?? "") };
  return e.kind === "frame" ? n.kind = "frame" : e.kind === "note" && (n.kind = "note"), e.width != null && (n.width = rt(e.width)), e.height != null && (n.height = rt(e.height)), e.color != null && e.color !== "" && (n.color = String(e.color)), n;
}
function zh(e) {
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
      for (const s of Ol)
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
      const r = Fh(n);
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
      const o = e.positions[r], i = zh(n);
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
class BN {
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
    t.seq > this.doc.headSeq && (this.doc.headSeq = t.seq), DN.has(t.type) && t.seq > this.doc.definitionEditSeq && (this.doc.definitionEditSeq = t.seq);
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
function er(e, t) {
  if (Object.is(e, t)) return !0;
  if (!e || !t || typeof e != "object" || typeof t != "object") return !1;
  if (Array.isArray(e) || Array.isArray(t))
    return Array.isArray(e) && Array.isArray(t) && e.length === t.length && e.every((i, s) => er(i, t[s]));
  const n = e, r = t, o = Object.keys(n);
  return o.length === Object.keys(r).length && o.every((i) => Object.hasOwn(r, i) && er(n[i], r[i]));
}
function Fc(e) {
  const t = e.length === 1 ? e[0] : null;
  return t?.type === "node.update" && typeof t.body.id == "string" ? t.body.id : null;
}
function VN({ engine: e, request: t, rebuild: n, recover: r, checkpoint: o }) {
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
  const w = Object.assign((b, m = !1) => {
    if (!b.length) return Promise.resolve();
    const $ = Fc(b);
    let C;
    if ($) {
      for (let E = i.length - 1; E >= 0; E--) {
        const g = Fc(i[E].commands);
        if (!g) break;
        if (g === $) {
          C = i[E];
          break;
        }
      }
      if (!C && !i.length && s && er(s.commands, b)) return s.done;
    }
    if (C) {
      const E = [{ ...b[0], body: { ...C.commands[0].body, ...b[0].body } }];
      if (er(C.commands, E)) return C.done;
      e.rejectCommands(C.stage), C.commands = E, C.stage = e.stageCommands(E);
    } else {
      let E;
      const g = new Promise((x) => {
        E = x;
      });
      C = { commands: b, stage: e.stageCommands(b), done: g, resolve: E }, i.push(C);
    }
    try {
      c();
    } catch (E) {
      return l = !0, r(E).then(() => {
        for (const g of i) g.resolve();
      }), C.done;
    }
    return n(m), l ? C.resolve() : d(), C.done;
  }, { flush: async () => {
    do
      if (!await d()) return !1;
    while (s || i.length);
    return !0;
  }, pending: !1 });
  return Object.defineProperty(w, "pending", { get: () => !!s || i.length > 0 }), w;
}
function zc(e) {
  const t = [];
  for (const n of e) {
    const r = n.length === 1 ? n[0] : null;
    let o = !1;
    if (r?.type === ze.NODE_UPDATE)
      for (let i = t.length - 1; i >= 0; i--) {
        const s = t[i].length === 1 ? t[i][0] : null;
        if (s?.type !== ze.NODE_UPDATE) break;
        if (s.body.id === r.body.id) {
          t[i] = [{ ...r, body: { ...s.body, ...r.body } }], o = !0;
          break;
        }
      }
    o || t.push(n);
  }
  return t;
}
const FN = new Set(Object.values(ze));
function zN(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return typeof t.type == "string" && FN.has(t.type) && !!t.body && typeof t.body == "object" && !Array.isArray(t.body);
}
class HN {
  constructor(t, n, r) {
    this.storage = r, this.key = `kickside.workflow-edits.v1:${encodeURIComponent(t)}:${encodeURIComponent(n)}`;
  }
  key;
  write(t) {
    t.length ? this.storage.setItem(this.key, JSON.stringify(zc(t))) : this.storage.removeItem(this.key);
  }
  read(t) {
    const n = JSON.parse(this.storage.getItem(this.key) ?? "[]");
    if (!Array.isArray(n) || !n.every((o) => Array.isArray(o) && o.every(zN)))
      throw new Error("Invalid pending Workflow edits. The recovery record has been retained.");
    const r = JSON.parse(JSON.stringify(t));
    return zc(n).flatMap((o) => {
      const i = o.filter((a) => {
        const l = String(a.body.id || "");
        return a.type === ze.NODE_ADD ? !r.nodes[l] : a.type === ze.EDGE_ADD ? !r.edges[l] : a.type === ze.NOTE_ADD ? !r.notes[l] : !0;
      }), s = JSON.parse(JSON.stringify(r));
      return Ii(r, i), er(s, r) ? [] : [i];
    });
  }
}
const Ti = /* @__PURE__ */ new Map();
async function UN(e) {
  const t = Ti.get(e);
  t && await t.flush();
}
function qN(e, t) {
  Ti.set(e, t);
}
function WN(e, t) {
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
function jN(e) {
  const t = e.split(":").pop() || e, n = t.split(".").pop() || t;
  return n.split("/").pop() || n;
}
function nu(e) {
  return e.replace(/[_-]+/g, " ").replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/\s+/g, " ").trim().split(" ").map((t) => t && t[0].toUpperCase() + t.slice(1)).join(" ");
}
function Ze(e, t) {
  const n = (e || "").trim();
  if (n && !Hh(n)) return n;
  const r = n || (t || "").trim();
  return r ? nu(jN(r)) || r : "";
}
function Hc(e) {
  return !!e && (typeof e.type == "string" || !!e.properties && typeof e.properties == "object");
}
function ou(e, t) {
  const n = Ou(e), r = Ou(t);
  if (!Hc(n) || !Hc(r)) return { status: "neutral" };
  const o = n.type, i = r.type;
  if (o && i && !My(o, i))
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
function GN(e, t) {
  return ou(e, t).status === "error" ? "needs-mapping" : "ok";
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
function YN(e, t, n) {
  const r = cr(t), o = r.filter((u) => u.required).map((u) => u.title || u.key);
  if (!o.length) return { required: o, unmappedRequired: [] };
  const i = tu(e.transform), s = ol(t, i), a = i.trim() ? [] : Ah(n, t), l = new Map(a.map((u) => [u.key, u])), c = s.rows.map((u) => l.get(u.key) || u);
  return {
    required: o,
    unmappedRequired: s.raw ? [] : Ql(r, c)
  };
}
function XN(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var Ds, qc;
function ru() {
  if (qc) return Ds;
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
      return u.forEach(function(w) {
        p.length > 1 ? h.setNode(w, d) : h.setNode(w);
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
      function w(b) {
        var m = p.parent(b);
        return m === void 0 || d.hasNode(m) ? (h[b] = m, m) : m in h ? h[m] : w(m);
      }
      return this._isCompound && d.nodes().forEach((b) => d.setParent(b, w(b))), d;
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
      return u.reduce(function(w, b) {
        return h.length > 1 ? p.setEdge(w, b, d) : p.setEdge(w, b), b;
      }), this;
    }
    /**
     * Creates or updates the label for the edge (v, w) with the optionally supplied
     * name. If label is supplied it is set as the value for the edge. If label is not
     * supplied and the edge was created by this call then the default edge label will
     * be assigned. The name parameter is only useful with multigraphs.
     */
    setEdge() {
      var u, d, p, h, w = !1, b = arguments[0];
      typeof b == "object" && b !== null && "v" in b ? (u = b.v, d = b.w, p = b.name, arguments.length === 2 && (h = arguments[1], w = !0)) : (u = b, d = arguments[1], p = arguments[3], arguments.length > 2 && (h = arguments[2], w = !0)), u = "" + u, d = "" + d, p !== void 0 && (p = "" + p);
      var m = s(this._isDirected, u, d, p);
      if (Object.hasOwn(this._edgeLabels, m))
        return w && (this._edgeLabels[m] = h), this;
      if (p !== void 0 && !this._isMultigraph)
        throw new Error("Cannot set a named edge when isMultigraph = false");
      this.setNode(u), this.setNode(d), this._edgeLabels[m] = w ? h : this._defaultEdgeLabelFn(u, d, p);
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
      var h = arguments.length === 1 ? l(this._isDirected, arguments[0]) : s(this._isDirected, u, d, p), w = this._edgeObjs[h];
      return w && (u = w.v, d = w.w, delete this._edgeLabels[h], delete this._edgeObjs[h], i(this._preds[d], u), i(this._sucs[u], d), delete this._in[d][h], delete this._out[u][h], this._edgeCount--), this;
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
        return d ? h.filter((w) => w.v === d) : h;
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
        return d ? h.filter((w) => w.w === d) : h;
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
    var h = "" + u, w = "" + d;
    if (!c && h > w) {
      var b = h;
      h = w, w = b;
    }
    return h + n + w + n + (p === void 0 ? e : p);
  }
  function a(c, u, d, p) {
    var h = "" + u, w = "" + d;
    if (!c && h > w) {
      var b = h;
      h = w, w = b;
    }
    var m = { v: h, w };
    return p && (m.name = p), m;
  }
  function l(c, u) {
    return s(c, u.v, u.w, u.name);
  }
  return Ds = r, Ds;
}
var Ps, Wc;
function KN() {
  return Wc || (Wc = 1, Ps = "2.2.4"), Ps;
}
var Ls, jc;
function ZN() {
  return jc || (jc = 1, Ls = {
    Graph: ru(),
    version: KN()
  }), Ls;
}
var Bs, Gc;
function JN() {
  if (Gc) return Bs;
  Gc = 1;
  var e = ru();
  Bs = {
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
  return Bs;
}
var Vs, Yc;
function QN() {
  if (Yc) return Vs;
  Yc = 1, Vs = e;
  function e(t) {
    var n = {}, r = [], o;
    function i(s) {
      Object.hasOwn(n, s) || (n[s] = !0, o.push(s), t.successors(s).forEach(i), t.predecessors(s).forEach(i));
    }
    return t.nodes().forEach(function(s) {
      o = [], i(s), o.length && r.push(o);
    }), r;
  }
  return Vs;
}
var Fs, Xc;
function Wh() {
  if (Xc) return Fs;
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
  return Fs = e, Fs;
}
var zs, Kc;
function jh() {
  if (Kc) return zs;
  Kc = 1;
  var e = Wh();
  zs = n;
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
      var w = h.v !== u ? h.v : h.w, b = l[w], m = s(h), $ = d.distance + m;
      if (m < 0)
        throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + h + " Weight: " + m);
      $ < b.distance && (b.distance = $, b.predecessor = u, c.decrease(w, $));
    };
    for (o.nodes().forEach(function(h) {
      var w = h === i ? 0 : Number.POSITIVE_INFINITY;
      l[h] = { distance: w }, c.add(h, w);
    }); c.size() > 0 && (u = c.removeMin(), d = l[u], d.distance !== Number.POSITIVE_INFINITY); )
      a(u).forEach(p);
    return l;
  }
  return zs;
}
var Hs, Zc;
function eI() {
  if (Zc) return Hs;
  Zc = 1;
  var e = jh();
  Hs = t;
  function t(n, r, o) {
    return n.nodes().reduce(function(i, s) {
      return i[s] = e(n, s, r, o), i;
    }, {});
  }
  return Hs;
}
var Us, Jc;
function Gh() {
  if (Jc) return Us;
  Jc = 1, Us = e;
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
  return Us;
}
var qs, Qc;
function tI() {
  if (Qc) return qs;
  Qc = 1;
  var e = Gh();
  qs = t;
  function t(n) {
    return e(n).filter(function(r) {
      return r.length > 1 || r.length === 1 && n.hasEdge(r[0], r[0]);
    });
  }
  return qs;
}
var Ws, ed;
function nI() {
  if (ed) return Ws;
  ed = 1, Ws = t;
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
          var h = d[l], w = c[p], b = d[p], m = h.distance + w.distance;
          m < b.distance && (b.distance = m, b.predecessor = w.predecessor);
        });
      });
    }), s;
  }
  return Ws;
}
var js, td;
function Yh() {
  if (td) return js;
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
  return js = e, e.CycleException = t, js;
}
var Gs, nd;
function oI() {
  if (nd) return Gs;
  nd = 1;
  var e = Yh();
  Gs = t;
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
  return Gs;
}
var Ys, od;
function Xh() {
  if (od) return Ys;
  od = 1, Ys = e;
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
  return Ys;
}
var Xs, rd;
function rI() {
  if (rd) return Xs;
  rd = 1;
  var e = Xh();
  Xs = t;
  function t(n, r) {
    return e(n, r, "post");
  }
  return Xs;
}
var Ks, id;
function iI() {
  if (id) return Ks;
  id = 1;
  var e = Xh();
  Ks = t;
  function t(n, r) {
    return e(n, r, "pre");
  }
  return Ks;
}
var Zs, sd;
function sI() {
  if (sd) return Zs;
  sd = 1;
  var e = ru(), t = Wh();
  Zs = n;
  function n(r, o) {
    var i = new e(), s = {}, a = new t(), l;
    function c(d) {
      var p = d.v === l ? d.w : d.v, h = a.priority(p);
      if (h !== void 0) {
        var w = o(d);
        w < h && (s[p] = l, a.decrease(p, w));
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
  return Zs;
}
var Js, ad;
function aI() {
  return ad || (ad = 1, Js = {
    components: QN(),
    dijkstra: jh(),
    dijkstraAll: eI(),
    findCycles: tI(),
    floydWarshall: nI(),
    isAcyclic: oI(),
    postorder: rI(),
    preorder: iI(),
    prim: sI(),
    tarjan: Gh(),
    topsort: Yh()
  }), Js;
}
var Qs, ld;
function Tt() {
  if (ld) return Qs;
  ld = 1;
  var e = ZN();
  return Qs = {
    Graph: e.Graph,
    json: JN(),
    alg: aI(),
    version: e.version
  }, Qs;
}
var ea, ud;
function lI() {
  if (ud) return ea;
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
  return ea = e, ea;
}
var ta, cd;
function uI() {
  if (cd) return ta;
  cd = 1;
  let e = Tt().Graph, t = lI();
  ta = r;
  let n = () => 1;
  function r(c, u) {
    if (c.nodeCount() <= 1)
      return [];
    let d = s(c, u || n);
    return o(d.graph, d.buckets, d.zeroIdx).flatMap((h) => c.outEdges(h.v, h.w));
  }
  function o(c, u, d) {
    let p = [], h = u[u.length - 1], w = u[0], b;
    for (; c.nodeCount(); ) {
      for (; b = w.dequeue(); )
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
    let w = h ? [] : void 0;
    return c.inEdges(p.v).forEach((b) => {
      let m = c.edge(b), $ = c.node(b.v);
      h && w.push({ v: b.v, w: b.w }), $.out -= m, a(u, d, $);
    }), c.outEdges(p.v).forEach((b) => {
      let m = c.edge(b), $ = b.w, C = c.node($);
      C.in -= m, a(u, d, C);
    }), c.removeNode(p.v), w;
  }
  function s(c, u) {
    let d = new e(), p = 0, h = 0;
    c.nodes().forEach((m) => {
      d.setNode(m, { v: m, in: 0, out: 0 });
    }), c.edges().forEach((m) => {
      let $ = d.edge(m.v, m.w) || 0, C = u(m), E = $ + C;
      d.setEdge(m.v, m.w, E), h = Math.max(h, d.node(m.v).out += C), p = Math.max(p, d.node(m.w).in += C);
    });
    let w = l(h + p + 3).map(() => new t()), b = p + 1;
    return d.nodes().forEach((m) => {
      a(w, b, d.node(m));
    }), { graph: d, buckets: w, zeroIdx: b };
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
  return ta;
}
var na, dd;
function et() {
  if (dd) return na;
  dd = 1;
  let e = Tt().Graph;
  na = {
    addBorderNode: u,
    addDummyNode: t,
    applyWithChunking: h,
    asNonCompoundGraph: r,
    buildLayerMatrix: a,
    intersectRect: s,
    mapValues: k,
    maxRank: w,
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
    let S, L;
    return Math.abs(H) * _ > Math.abs(T) * I ? (H < 0 && (I = -I), S = I * T / H, L = I) : (T < 0 && (_ = -_), S = _, L = _ * H / T), { x: R + S, y: D + L };
  }
  function a(O) {
    let A = g(w(O) + 1).map(() => []);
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
      _ === void 0 && I % H !== 0 ? --T : _ !== void 0 && T && _.forEach((S) => O.node(S).rank += T);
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
  function w(O) {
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
  let C = 0;
  function E(O) {
    var A = ++C;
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
  return na;
}
var oa, fd;
function cI() {
  if (fd) return oa;
  fd = 1;
  let e = uI(), t = et().uniqueId;
  oa = {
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
  return oa;
}
var ra, pd;
function dI() {
  if (pd) return ra;
  pd = 1;
  let e = et();
  ra = {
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
    let h, w, b;
    for (b = 0, ++a; a < c; ++b, ++a)
      d.points = [], w = {
        width: 0,
        height: 0,
        edgeLabel: d,
        edgeObj: i,
        rank: a
      }, h = e.addDummyNode(o, "edge", w, "_d"), a === p && (w.width = d.width, w.height = d.height, w.dummy = "edge-label", w.labelpos = d.labelpos), o.setEdge(s, h, { weight: d.weight }, u), b === 0 && o.graph().dummyChains.push(h), s = h;
    o.setEdge(s, l, { weight: d.weight }, u);
  }
  function r(o) {
    o.graph().dummyChains.forEach((i) => {
      let s = o.node(i), a = s.edgeLabel, l;
      for (o.setEdge(s.edgeObj, a); s.dummy; )
        l = o.successors(i)[0], o.removeNode(i), a.points.push({ x: s.x, y: s.y }), s.dummy === "edge-label" && (a.x = s.x, a.y = s.y, a.width = s.width, a.height = s.height), i = l, s = o.node(i);
    });
  }
  return ra;
}
var ia, hd;
function Mi() {
  if (hd) return ia;
  hd = 1;
  const { applyWithChunking: e } = et();
  ia = {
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
  return ia;
}
var sa, vd;
function Kh() {
  if (vd) return sa;
  vd = 1;
  var e = Tt().Graph, t = Mi().slack;
  sa = n;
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
  return sa;
}
var aa, gd;
function fI() {
  if (gd) return aa;
  gd = 1;
  var e = Kh(), t = Mi().slack, n = Mi().longestPath, r = Tt().alg.preorder, o = Tt().alg.postorder, i = et().simplify;
  aa = s, s.initLowLimValues = u, s.initCutValues = a, s.calcCutValue = c, s.leaveEdge = p, s.enterEdge = h, s.exchangeEdges = w;
  function s(C) {
    C = i(C), n(C);
    var E = e(C);
    u(E), a(E, C);
    for (var g, x; g = p(E); )
      x = h(E, C, g), w(E, C, g, x);
  }
  function a(C, E) {
    var g = o(C, C.nodes());
    g = g.slice(0, g.length - 1), g.forEach((x) => l(C, E, x));
  }
  function l(C, E, g) {
    var x = C.node(g), k = x.parent;
    C.edge(g, k).cutvalue = c(C, E, g);
  }
  function c(C, E, g) {
    var x = C.node(g), k = x.parent, B = !0, O = E.edge(g, k), A = 0;
    return O || (B = !1, O = E.edge(k, g)), A = O.weight, E.nodeEdges(g).forEach((R) => {
      var D = R.v === g, T = D ? R.w : R.v;
      if (T !== k) {
        var H = D === B, _ = E.edge(R).weight;
        if (A += H ? _ : -_, m(C, g, T)) {
          var I = C.edge(g, T).cutvalue;
          A += H ? -I : I;
        }
      }
    }), A;
  }
  function u(C, E) {
    arguments.length < 2 && (E = C.nodes()[0]), d(C, {}, 1, E);
  }
  function d(C, E, g, x, k) {
    var B = g, O = C.node(x);
    return E[x] = !0, C.neighbors(x).forEach((A) => {
      Object.hasOwn(E, A) || (g = d(C, E, g, A, x));
    }), O.low = B, O.lim = g++, k ? O.parent = k : delete O.parent, g;
  }
  function p(C) {
    return C.edges().find((E) => C.edge(E).cutvalue < 0);
  }
  function h(C, E, g) {
    var x = g.v, k = g.w;
    E.hasEdge(x, k) || (x = g.w, k = g.v);
    var B = C.node(x), O = C.node(k), A = B, R = !1;
    B.lim > O.lim && (A = O, R = !0);
    var D = E.edges().filter((T) => R === $(C, C.node(T.v), A) && R !== $(C, C.node(T.w), A));
    return D.reduce((T, H) => t(E, H) < t(E, T) ? H : T);
  }
  function w(C, E, g, x) {
    var k = g.v, B = g.w;
    C.removeEdge(k, B), C.setEdge(x.v, x.w, {}), u(C), a(C, E), b(C, E);
  }
  function b(C, E) {
    var g = C.nodes().find((k) => !E.node(k).parent), x = r(C, g);
    x = x.slice(1), x.forEach((k) => {
      var B = C.node(k).parent, O = E.edge(k, B), A = !1;
      O || (O = E.edge(B, k), A = !0), E.node(k).rank = E.node(B).rank + (A ? O.minlen : -O.minlen);
    });
  }
  function m(C, E, g) {
    return C.hasEdge(E, g);
  }
  function $(C, E, g) {
    return g.low <= E.lim && E.lim <= g.lim;
  }
  return aa;
}
var la, md;
function pI() {
  if (md) return la;
  md = 1;
  var e = Mi(), t = e.longestPath, n = Kh(), r = fI();
  la = o;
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
  return la;
}
var ua, yd;
function hI() {
  if (yd) return ua;
  yd = 1, ua = e;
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
  return ua;
}
var ca, wd;
function vI() {
  if (wd) return ca;
  wd = 1;
  let e = et();
  ca = {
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
    let w = e.addBorderNode(s, "_bt"), b = e.addBorderNode(s, "_bb"), m = s.node(p);
    s.setParent(w, p), m.borderTop = w, s.setParent(b, p), m.borderBottom = b, h.forEach(($) => {
      n(s, a, l, c, u, d, $);
      let C = s.node($), E = C.borderTop ? C.borderTop : $, g = C.borderBottom ? C.borderBottom : $, x = C.borderTop ? c : 2 * c, k = E !== g ? 1 : u - d[p] + 1;
      s.setEdge(w, E, {
        weight: x,
        minlen: k,
        nestingEdge: !0
      }), s.setEdge(g, b, {
        weight: x,
        minlen: k,
        nestingEdge: !0
      });
    }), s.parent(p) || s.setEdge(a, w, { weight: 0, minlen: u + d[p] });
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
  return ca;
}
var da, bd;
function gI() {
  if (bd) return da;
  bd = 1;
  let e = et();
  da = t;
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
  return da;
}
var fa, kd;
function mI() {
  if (kd) return fa;
  kd = 1, fa = {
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
  return fa;
}
var pa, _d;
function yI() {
  if (_d) return pa;
  _d = 1;
  let e = et();
  pa = t;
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
  return pa;
}
var ha, $d;
function wI() {
  if ($d) return ha;
  $d = 1;
  let e = et().zipObject;
  ha = t;
  function t(r, o) {
    let i = 0;
    for (let s = 1; s < o.length; ++s)
      i += n(r, o[s - 1], o[s]);
    return i;
  }
  function n(r, o, i) {
    let s = e(i, i.map((p, h) => h)), a = o.flatMap((p) => r.outEdges(p).map((h) => ({ pos: s[h.w], weight: r.edge(h).weight })).sort((h, w) => h.pos - w.pos)), l = 1;
    for (; l < i.length; ) l <<= 1;
    let c = 2 * l - 1;
    l -= 1;
    let u = new Array(c).fill(0), d = 0;
    return a.forEach((p) => {
      let h = p.pos + l;
      u[h] += p.weight;
      let w = 0;
      for (; h > 0; )
        h % 2 && (w += u[h + 1]), h = h - 1 >> 1, u[h] += p.weight;
      d += p.weight * w;
    }), d;
  }
  return ha;
}
var va, Ed;
function bI() {
  if (Ed) return va;
  Ed = 1, va = e;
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
  return va;
}
var ga, xd;
function kI() {
  if (xd) return ga;
  xd = 1;
  let e = et();
  ga = t;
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
  return ga;
}
var ma, Sd;
function _I() {
  if (Sd) return ma;
  Sd = 1;
  let e = et();
  ma = t;
  function t(o, i) {
    let s = e.partition(o, (w) => Object.hasOwn(w, "barycenter")), a = s.lhs, l = s.rhs.sort((w, b) => b.i - w.i), c = [], u = 0, d = 0, p = 0;
    a.sort(r(!!i)), p = n(c, l, p), a.forEach((w) => {
      p += w.vs.length, c.push(w.vs), u += w.barycenter * w.weight, d += w.weight, p = n(c, l, p);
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
  return ma;
}
var ya, Cd;
function $I() {
  if (Cd) return ya;
  Cd = 1;
  let e = bI(), t = kI(), n = _I();
  ya = r;
  function r(s, a, l, c) {
    let u = s.children(a), d = s.node(a), p = d ? d.borderLeft : void 0, h = d ? d.borderRight : void 0, w = {};
    p && (u = u.filter((C) => C !== p && C !== h));
    let b = e(s, u);
    b.forEach((C) => {
      if (s.children(C.v).length) {
        let E = r(s, C.v, l, c);
        w[C.v] = E, Object.hasOwn(E, "barycenter") && i(C, E);
      }
    });
    let m = t(b, l);
    o(m, w);
    let $ = n(m, c);
    if (p && ($.vs = [p, $.vs, h].flat(!0), s.predecessors(p).length)) {
      let C = s.node(s.predecessors(p)[0]), E = s.node(s.predecessors(h)[0]);
      Object.hasOwn($, "barycenter") || ($.barycenter = 0, $.weight = 0), $.barycenter = ($.barycenter * $.weight + C.order + E.order) / ($.weight + 2), $.weight += 2;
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
  return ya;
}
var wa, Nd;
function EI() {
  if (Nd) return wa;
  Nd = 1;
  let e = Tt().Graph, t = et();
  wa = n;
  function n(o, i, s, a) {
    a || (a = o.nodes());
    let l = r(o), c = new e({ compound: !0 }).setGraph({ root: l }).setDefaultNodeLabel((u) => o.node(u));
    return a.forEach((u) => {
      let d = o.node(u), p = o.parent(u);
      (d.rank === i || d.minRank <= i && i <= d.maxRank) && (c.setNode(u), c.setParent(u, p || l), o[s](u).forEach((h) => {
        let w = h.v === u ? h.w : h.v, b = c.edge(w, u), m = b !== void 0 ? b.weight : 0;
        c.setEdge(w, u, { weight: o.edge(h).weight + m });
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
  return wa;
}
var ba, Id;
function xI() {
  if (Id) return ba;
  Id = 1, ba = e;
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
  return ba;
}
var ka, Td;
function SI() {
  if (Td) return ka;
  Td = 1;
  let e = yI(), t = wI(), n = $I(), r = EI(), o = xI(), i = Tt().Graph, s = et();
  ka = a;
  function a(d, p) {
    if (p && typeof p.customOrder == "function") {
      p.customOrder(d, a);
      return;
    }
    let h = s.maxRank(d), w = l(d, s.range(1, h + 1), "inEdges"), b = l(d, s.range(h - 1, -1, -1), "outEdges"), m = e(d);
    if (u(d, m), p && p.disableOptimalOrderHeuristic)
      return;
    let $ = Number.POSITIVE_INFINITY, C;
    for (let E = 0, g = 0; g < 4; ++E, ++g) {
      c(E % 2 ? w : b, E % 4 >= 2), m = s.buildLayerMatrix(d);
      let x = t(d, m);
      x < $ && (g = 0, C = Object.assign({}, m), $ = x);
    }
    u(d, C);
  }
  function l(d, p, h) {
    const w = /* @__PURE__ */ new Map(), b = (m, $) => {
      w.has(m) || w.set(m, []), w.get(m).push($);
    };
    for (const m of d.nodes()) {
      const $ = d.node(m);
      if (typeof $.rank == "number" && b($.rank, m), typeof $.minRank == "number" && typeof $.maxRank == "number")
        for (let C = $.minRank; C <= $.maxRank; C++)
          C !== $.rank && b(C, m);
    }
    return p.map(function(m) {
      return r(d, m, h, w.get(m) || []);
    });
  }
  function c(d, p) {
    let h = new i();
    d.forEach(function(w) {
      let b = w.graph().root, m = n(w, b, h, p);
      m.vs.forEach(($, C) => w.node($).order = C), o(w, h, m.vs);
    });
  }
  function u(d, p) {
    Object.values(p).forEach((h) => h.forEach((w, b) => d.node(w).order = b));
  }
  return ka;
}
var _a, Md;
function CI() {
  if (Md) return _a;
  Md = 1;
  let e = Tt().Graph, t = et();
  _a = {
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
    let C = {};
    function E(g, x) {
      let k = 0, B = 0, O = g.length, A = x[x.length - 1];
      return x.forEach((R, D) => {
        let T = o(m, R), H = T ? m.node(T).order : O;
        (T || R === A) && (x.slice(B, D + 1).forEach((_) => {
          m.predecessors(_).forEach((I) => {
            let S = m.node(I), L = S.order;
            (L < k || H < L) && !(S.dummy && m.node(_).dummy) && i(C, I, _);
          });
        }), B = D + 1, k = H);
      }), x;
    }
    return $.length && $.reduce(E), C;
  }
  function r(m, $) {
    let C = {};
    function E(x, k, B, O, A) {
      let R;
      t.range(k, B).forEach((D) => {
        R = x[D], m.node(R).dummy && m.predecessors(R).forEach((T) => {
          let H = m.node(T);
          H.dummy && (H.order < O || H.order > A) && i(C, T, R);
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
    return $.length && $.reduce(g), C;
  }
  function o(m, $) {
    if (m.node($).dummy)
      return m.predecessors($).find((C) => m.node(C).dummy);
  }
  function i(m, $, C) {
    if ($ > C) {
      let g = $;
      $ = C, C = g;
    }
    let E = m[$];
    E || (m[$] = E = {}), E[C] = !0;
  }
  function s(m, $, C) {
    if ($ > C) {
      let E = $;
      $ = C, C = E;
    }
    return !!m[$] && Object.hasOwn(m[$], C);
  }
  function a(m, $, C, E) {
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
            x[A] === A && O < k[_] && !s(C, A, _) && (x[_] = A, x[A] = g[A] = g[_], O = k[_]);
          }
        }
      });
    }), { root: g, align: x };
  }
  function l(m, $, C, E, g) {
    let x = {}, k = c(m, $, C, g), B = g ? "borderLeft" : "borderRight";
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
    return O(A, k.predecessors.bind(k)), O(R, k.successors.bind(k)), Object.keys(E).forEach((D) => x[D] = x[C[D]]), x;
  }
  function c(m, $, C, E) {
    let g = new e(), x = m.graph(), k = w(x.nodesep, x.edgesep, E);
    return $.forEach((B) => {
      let O;
      B.forEach((A) => {
        let R = C[A];
        if (g.setNode(R), O) {
          var D = C[O], T = g.edge(D, R);
          g.setEdge(D, R, Math.max(k(m, A, O), T || 0));
        }
        O = A;
      });
    }), g;
  }
  function u(m, $) {
    return Object.values($).reduce((C, E) => {
      let g = Number.NEGATIVE_INFINITY, x = Number.POSITIVE_INFINITY;
      Object.entries(E).forEach(([B, O]) => {
        let A = b(m, B) / 2;
        g = Math.max(O + A, g), x = Math.min(O - A, x);
      });
      const k = g - x;
      return k < C[0] && (C = [k, E]), C;
    }, [Number.POSITIVE_INFINITY, null])[1];
  }
  function d(m, $) {
    let C = Object.values($), E = t.applyWithChunking(Math.min, C), g = t.applyWithChunking(Math.max, C);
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
    return t.mapValues(m.ul, (C, E) => {
      if ($)
        return m[$.toLowerCase()][E];
      {
        let g = Object.values(m).map((x) => x[E]).sort((x, k) => x - k);
        return (g[1] + g[2]) / 2;
      }
    });
  }
  function h(m) {
    let $ = t.buildLayerMatrix(m), C = Object.assign(
      n(m, $),
      r(m, $)
    ), E = {}, g;
    ["u", "d"].forEach((k) => {
      g = k === "u" ? $ : Object.values($).reverse(), ["l", "r"].forEach((B) => {
        B === "r" && (g = g.map((D) => Object.values(D).reverse()));
        let O = (k === "u" ? m.predecessors : m.successors).bind(m), A = a(m, g, C, O), R = l(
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
  function w(m, $, C) {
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
      if (A && (O += C ? A : -A), A = 0, O += (k.dummy ? $ : m) / 2, O += (B.dummy ? $ : m) / 2, O += B.width / 2, Object.hasOwn(B, "labelpos"))
        switch (B.labelpos.toLowerCase()) {
          case "l":
            A = B.width / 2;
            break;
          case "r":
            A = -B.width / 2;
            break;
        }
      return A && (O += C ? A : -A), A = 0, O;
    };
  }
  function b(m, $) {
    return m.node($).width;
  }
  return _a;
}
var $a, Od;
function NI() {
  if (Od) return $a;
  Od = 1;
  let e = et(), t = CI().positionX;
  $a = n;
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
  return $a;
}
var Ea, Ad;
function II() {
  if (Ad) return Ea;
  Ad = 1;
  let e = cI(), t = dI(), n = pI(), r = et().normalizeRanks, o = hI(), i = et().removeEmptyRanks, s = vI(), a = gI(), l = mI(), c = SI(), u = NI(), d = et(), p = Tt().Graph;
  Ea = h;
  function h(Z, ee) {
    let te = ee && ee.debugTiming ? d.time : d.notime;
    te("layout", () => {
      let Y = te("  buildLayoutGraph", () => O(Z));
      te("  runLayout", () => w(Y, te, ee)), te("  updateInputGraph", () => b(Z, Y));
    });
  }
  function w(Z, ee, te) {
    ee("    makeSpaceForEdgeLabels", () => A(Z)), ee("    removeSelfEdges", () => V(Z)), ee("    acyclic", () => e.run(Z)), ee("    nestingGraph.run", () => s.run(Z)), ee("    rank", () => n(d.asNonCompoundGraph(Z))), ee("    injectEdgeLabelProxies", () => R(Z)), ee("    removeEmptyRanks", () => i(Z)), ee("    nestingGraph.cleanup", () => s.cleanup(Z)), ee("    normalizeRanks", () => r(Z)), ee("    assignRankMinMax", () => D(Z)), ee("    removeEdgeLabelProxies", () => T(Z)), ee("    normalize.run", () => t.run(Z)), ee("    parentDummyChains", () => o(Z)), ee("    addBorderSegments", () => a(Z)), ee("    order", () => c(Z, te)), ee("    insertSelfEdges", () => q(Z)), ee("    adjustCoordinateSystem", () => l.adjust(Z)), ee("    position", () => u(Z)), ee("    positionSelfEdges", () => J(Z)), ee("    removeBorderNodes", () => L(Z)), ee("    normalize.undo", () => t.undo(Z)), ee("    fixupEdgeLabelCoords", () => I(Z)), ee("    undoCoordinateSystem", () => l.undo(Z)), ee("    translateGraph", () => H(Z)), ee("    assignNodeIntersects", () => _(Z)), ee("    reversePoints", () => S(Z)), ee("    acyclic.undo", () => e.undo(Z));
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
  let m = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"], $ = { ranksep: 50, edgesep: 20, nodesep: 50, rankdir: "tb" }, C = ["acyclicer", "ranker", "rankdir", "align"], E = ["width", "height", "rank"], g = { width: 0, height: 0 }, x = ["minlen", "weight", "width", "height", "labeloffset"], k = {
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
      d.pick(te, C)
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
      let ae = we.x, M = we.y, P = we.width, z = we.height;
      ee = Math.min(ee, ae - P / 2), te = Math.max(te, ae + P / 2), Y = Math.min(Y, M - z / 2), G = Math.max(G, M + z / 2);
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
  function S(Z) {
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
  return Ea;
}
var xa, Rd;
function TI() {
  if (Rd) return xa;
  Rd = 1;
  let e = et(), t = Tt().Graph;
  xa = {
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
  return xa;
}
var Sa, Dd;
function MI() {
  return Dd || (Dd = 1, Sa = "1.1.8"), Sa;
}
var Ca, Pd;
function OI() {
  return Pd || (Pd = 1, Ca = {
    graphlib: Tt(),
    layout: II(),
    debug: TI(),
    util: {
      time: et().time,
      notime: et().notime
    },
    version: MI()
  }), Ca;
}
var AI = OI();
const Ld = /* @__PURE__ */ XN(AI), Vr = 26, Bd = 26, RI = 120;
function Zh(e) {
  const t = [{ id: "result", label: "Finished" }];
  return (e.child_interface?.error_schema != null || e.error_schema != null) && t.push({ id: "failed", label: "Failed" }), t;
}
function ts(e) {
  if (!Tf(e.kind)) return !1;
  const n = (e.config || {}).flow_ref;
  if (!n || typeof n != "object" || Array.isArray(n)) return !1;
  const r = n;
  return r.kind === "flow" && typeof r.id == "string" && r.id.length > 0 && typeof r.version == "number" && Number.isInteger(r.version) && r.version > 0;
}
function Vt(e) {
  return ts(e) ? Zh(e).filter((t) => t.id !== Ft.id) : zi(e.kind, e.ref).filter((t) => t.id !== Ft.id);
}
function DI(e) {
  return (ts(e) ? void 0 : Vo(e.kind, e.ref).continuation) || Vt(e)[0]?.id || void 0;
}
function iu(e) {
  return ts(e) ? Zh(e).some((t) => t.id === Ft.id) : zi(e.kind, e.ref).some((t) => t.id === Ft.id);
}
function Ut(e) {
  const t = Vt(e);
  return ih(t, iu(e));
}
function Jh(e) {
  return !!e && Number.isFinite(e.x) && Number.isFinite(e.y);
}
function rl(e, t, n, r) {
  const o = e.positions[t];
  return Jh(o) ? o : r[t] ? r[t] : { x: 60 + n % 4 * 280, y: 60 + Math.floor(n / 4) * 170 };
}
function bn(e, t = "TB") {
  const r = Object.keys(e.nodes).some((i) => !Jh(e.positions[i])) ? ev(e, t) : {}, o = {};
  return Object.values(e.nodes).forEach((i, s) => {
    o[i.id] = rl(e, i.id, s, r);
  }), o;
}
function PI(e) {
  const t = {};
  for (const n of Object.values(e.edges)) (t[n.source_id] ||= []).push(n);
  return t;
}
function LI(e, t, n) {
  let r = 1 / 0, o = 1 / 0, i = -1 / 0, s = -1 / 0;
  for (const a of t) {
    const l = n[a];
    if (!l) continue;
    r = Math.min(r, l.x), o = Math.min(o, l.y);
    const c = Ut(e.nodes[a]);
    i = Math.max(i, l.x + c.width), s = Math.max(s, l.y + c.height);
  }
  return Number.isFinite(r) || (r = 0, o = 0, i = Ko, s = ur), {
    x: r - Vr,
    y: o - Vr - Bd,
    width: i - r + Vr * 2,
    height: s - o + Vr * 2 + Bd
  };
}
function ns(e, t, n) {
  const r = n || PI(e), o = {}, i = [], s = Object.values(e.nodes).filter((a) => Bo(a.kind) || a.kind === "cycle").map((a) => a.id).sort();
  for (const a of s) {
    const l = [], c = /* @__PURE__ */ new Set(), u = (r[a] || []).filter((d) => d.source_port === "body").map((d) => d.target_id);
    for (; u.length; ) {
      const d = u.pop();
      if (!(d === a || c.has(d) || !e.nodes[d]) && (c.add(d), !o[d])) {
        o[d] = a, l.push(d);
        for (const p of r[d] || []) u.push(p.target_id);
      }
    }
    l.length && i.push({ id: a, kind: e.nodes[a].kind, members: l, box: LI(e, l, t) });
  }
  return { containers: i, parentOf: o };
}
function BI(e, t, n, r, o, i = RI) {
  let s = 1 / 0, a = 1 / 0, l = -1 / 0, c = -1 / 0;
  const u = r[t], d = (h, w, b) => {
    const m = Ut(e.nodes[h]);
    s = Math.min(s, w), a = Math.min(a, b), l = Math.max(l, w + m.width), c = Math.max(c, b + m.height);
  };
  u && d(t, u.x, u.y);
  for (const h of n) {
    if (h === o) continue;
    const w = r[h];
    w && d(h, w.x, w.y);
  }
  Number.isFinite(s) || (s = 0, a = 0, l = Ko, c = ur);
  const p = o && e.nodes[o] ? Ut(e.nodes[o]) : null;
  return {
    x: s - i,
    y: a - i,
    width: Math.max(l - s + i * 2, p?.width || 0),
    height: Math.max(c - a + i * 2, p?.height || 0)
  };
}
function VI(e, t, n, r = { width: Ko, height: ur }) {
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
function FI(e, t) {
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
  const o = {}, i = FI(e, r).map((h) => {
    const w = new Set(h), b = new Ld.graphlib.Graph();
    b.setGraph({ rankdir: t, nodesep: 48, ranksep: 84, marginx: 0, marginy: 0 }), b.setDefaultEdgeLabel(() => ({}));
    for (const k of h) b.setNode(k, Ut(e.nodes[k]));
    const m = /* @__PURE__ */ new Set();
    for (const k of Object.values(e.edges)) {
      if (!w.has(k.source_id) || !w.has(k.target_id)) continue;
      const B = `${k.source_id}->${k.target_id}`;
      m.has(B) || (m.add(B), b.setEdge(k.source_id, k.target_id));
    }
    Ld.layout(b);
    let $ = 1 / 0, C = 1 / 0, E = -1 / 0, g = -1 / 0;
    const x = {};
    for (const k of h) {
      const B = b.node(k);
      if (!B) continue;
      const O = B.x - B.width / 2, A = B.y - B.height / 2;
      x[k] = { x: O, y: A }, $ = Math.min($, O), C = Math.min(C, A), E = Math.max(E, O + B.width), g = Math.max(g, A + B.height);
    }
    for (const k of Object.values(x))
      k.x -= $, k.y -= C;
    return { ids: h, local: x, width: E - $, height: g - C };
  }), s = Math.max(0.01, n?.minZoom || 1), a = Math.max(Si, (n?.width || 1200) / s - 80), l = Math.max(ur, (n?.height || 800) / s - 80), c = a <= Si + 8 ? 6 : Math.max(12, Math.min(48, Math.floor(Math.min(a, l) * 0.04)));
  let u = 40, d = 40, p = 0;
  for (const h of i)
    if (t === "TB") {
      u > 40 && u + h.width > 40 + a && (u = 40, d += p + c, p = 0);
      for (const w of h.ids) o[w] = { x: Math.round(u + h.local[w].x), y: Math.round(d + h.local[w].y) };
      u += h.width + c, p = Math.max(p, h.height);
    } else {
      d > 40 && d + h.height > 40 + l && (d = 40, u += p + c, p = 0);
      for (const w of h.ids) o[w] = { x: Math.round(u + h.local[w].x), y: Math.round(d + h.local[w].y) };
      d += h.height + c, p = Math.max(p, h.width);
    }
  return o;
}
const zI = 248, HI = 128, UI = 420, qI = 280;
function WI(e) {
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
function jI(e, t) {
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
    const O = rl(e, k.id, B, {}), A = O.width || k.width || UI, R = O.height || k.height || qI;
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
        icon: Vo(k.kind).icon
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
    const O = rl(e, k.id, B, {}), A = O.width || k.width || zI, R = O.height || k.height || HI;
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
    const B = Vo(k.kind, k.ref), O = l[k.id], A = bl(k.kind) ? k.kind : void 0, R = !!A || k.pinned === !0 || !!k.boundary, D = ts(k), T = Vt(k), H = iu(k), _ = c[k.id] || [], I = _.map((fe) => fe.source_port || ""), S = H && _.some((fe) => Rt(fe.source_port)), L = Ze(k.title, k.ref), V = t?.node[k.id] || "idle", q = t?.durationMs?.[k.id], J = q != null ? Cl(q) : void 0, ie = KS(k, D);
    h[k.id] = GI(T, A, H, n), s.push({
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
        failedWired: S,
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
  const w = new Set(a.map((k) => k.id)), b = Object.values(e.edges).filter(
    (k) => w.has(k.source_id) && w.has(k.target_id)
  ), m = /* @__PURE__ */ new Map();
  for (const k of b) {
    const B = m.get(k.target_id) || [];
    B.push(k), m.set(k.target_id, B);
  }
  let $ = 0;
  const C = /* @__PURE__ */ new Map();
  for (const k of b) {
    if (n !== "TB") continue;
    const B = l[k.source_id], O = l[k.target_id], A = e.nodes[k.target_id];
    if (!B || !O || !A || A.kind === "error") continue;
    if ((Ni(k.source_port, A.kind) === "false" || O.y - B.y > 230) && Math.abs(B.x - O.x) < 160) {
      const D = $++;
      C.set(k.id, {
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
      const _ = C.has(T.id) ? 1 : 0, I = C.has(H.id) ? 1 : 0;
      return _ !== I ? _ - I : (l[T.source_id]?.y || 0) - (l[H.source_id]?.y || 0);
    }), R = Math.min(34, Math.floor(140 / Math.max(1, A.length - 1))), D = -Math.round((A.length - 1) * R / 2);
    A.forEach((T, H) => {
      E.set(T.id, D + H * R);
    });
  }
  const g = p + 28 + $ * 24, x = [];
  for (const k of b) {
    const B = e.nodes[k.source_id], O = e.nodes[k.target_id], A = $l(e, k), R = Hi(O), D = El(O, R), T = !k.transform && GN(A, R) === "needs-mapping", H = YN(k, R, A), _ = Ze(B.title, B.ref), I = Ze(O.title, O.ref), S = Rt(k.source_port) ? "Failed" : Vt(B).find((le) => le.id === (k.source_port || ""))?.label, L = `Connection from ${_}${S ? `, ${S} output` : ""} to ${I}`, V = Ni(k.source_port, O.kind), q = C.get(k.id), J = `${k.source_id}:${k.source_port || ""}`, ie = i.focusPortKey || null, fe = i.focusNodeId || (ie ? ie.split(":")[0] : null), Z = !!ie && ie === J, ee = !!fe && (k.source_id === fe || k.target_id === fe), te = t?.edge[k.id], G = !!t && te !== "done" && te !== "active" || !!ie && !Z || !ie && !!fe && !ee, U = Z || !ie && ee;
    x.push(YI(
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
        runPill: jI(k, t),
        dimmed: G,
        highlighted: U
      }
    ));
  }
  return { flowNodes: s, flowEdges: x };
}
function GI(e, t, n = !1, r = "TB") {
  const o = t === "start" ? [] : r === "LR" || t === "error" ? ["in-left"] : ["in-top"], i = e.length > 1 || (e[0]?.id ?? "") !== "", s = t !== "finish" && t !== "error", a = s ? i ? e.map((l) => l.id) : [r === "LR" ? "out-right" : "out-bottom"] : [];
  return s && n && a.push(Ft.id), { sources: a, targets: o };
}
function Vd(e, t, n) {
  const r = e || n;
  return !t || t.includes(r) ? r : t.includes(n) ? n : t[0] ?? n;
}
function YI(e, t, n = !1, r = [], o = "TB", i, s = !1, a, l = {}) {
  const c = t?.edge[e.id] === "active", u = t?.edge[e.id] === "done", d = l.tone || Ni(e.source_port, l.targetKind), p = ["wf-edge", `wf-edge--tone-${d}`];
  c ? p.push("wf-edge--active") : u ? p.push("wf-edge--done") : n && p.push("wf-edge--needs-map"), r.length && p.push("wf-edge--unmapped-required"), s && p.push("wf-edge--contract-unavailable"), l.dimmed && p.push("wf-edge--dim"), l.highlighted && p.push("wf-edge--highlight");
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
      color: WI(d)
    },
    labelBgPadding: [5, 3],
    labelBgBorderRadius: 4
  };
  return w.sourceHandle = Vd(
    e.source_port,
    i?.sources,
    o === "LR" ? "out-right" : "out-bottom"
  ), w.targetHandle = Vd(
    e.target_port,
    i?.targets,
    h
  ), w;
}
function Oi(e) {
  return e.toLowerCase().replace(/[^a-z0-9]+/g, "");
}
function XI(e) {
  const t = e.match === "exact" ? "the names match" : `“${e.sourceName}” is the same field name`, n = e.typed ? "the types are compatible" : "the upstream type isn’t declared, so type wasn’t checked";
  return `${e.title} ← ${e.expr} · ${t} and ${n}.`;
}
function KI(e, t) {
  return Mh(e, t).map((r) => ({ name: r.name, expr: r.expr, type: r.type || "any" }));
}
function Fd(e, t) {
  const n = Oi(e.key), r = e.type || "any";
  return t.filter((o) => Oi(o.name) === n && eu(o.type, r));
}
function ZI(e, t) {
  const n = Oi(e.key);
  return t.some((o) => Oi(o.name) === n) ? "type" : "none";
}
function JI(e, t) {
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
    why: XI({ title: e.title || e.key, expr: t.expr, sourceName: t.name, match: n, typed: r })
  };
}
function QI(e, t, n = "output") {
  const r = cr(t);
  if (!r.length || !po(t))
    return { status: "skip", fields: [], transform: "", unresolved: [] };
  const o = KI(e, n), i = [], s = [];
  for (const l of r) {
    const c = Fd(l, o);
    if (c.length === 1) {
      s.push(JI(l, c[0]));
      continue;
    }
    if (l.required) {
      const u = c.length > 1 ? "multiple" : ZI(l, o);
      i.push({
        key: l.key,
        title: l.title || l.key,
        reason: u,
        candidates: (c.length > 1 ? c : Fd(l, o)).map((d) => d.expr)
      });
    }
  }
  if (i.length)
    return { status: "ambiguous", fields: [], transform: "", unresolved: i };
  if (!s.length)
    return { status: "skip", fields: [], transform: "", unresolved: [] };
  const a = s.map((l) => ({ key: l.key, mode: "expr", value: l.expr }));
  return { status: "auto", fields: s, transform: nl(a), unresolved: [] };
}
function eT(e, t) {
  const n = e.nodes[t];
  return n ? zi(n.kind, n.ref).some((o) => o.id === "failed") : !1;
}
function tT(e, t, n, r = Nt) {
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
    return !n.available || !i || !eT(e, i.id) ? null : {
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
function nT(e, t, n) {
  const r = t.source, o = t.target;
  if (!r || !o) return null;
  const i = bn(e, n), { parentOf: s } = ns(e, i), a = t.sourceHandle === "body" ? r : s[r];
  if (!a || s[o] === a || Qh(e, i[o], i) === a) return null;
  const l = i[r];
  return l ? { x: l.x, y: l.y + 120 } : null;
}
function il(e, t, n) {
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
  })], u = nT(e, t, n);
  u && c.push(Bt(t.target, u.x, u.y));
  const d = e.nodes[t.source], p = e.nodes[t.target], h = $l(e, { source_id: t.source, source_port: t.sourceHandle || void 0 });
  let w = Hi(p);
  const b = Oy(h, p);
  b && p && (c.push(Yf(p.id, { config: { ...p.config || {}, output_schema: b } })), w = b);
  const m = QI(h, w, "output"), $ = d ? zi(d.kind, d.ref) : [], C = !!d && $.some((g) => g.id === "failed");
  let E = b ? "adopt-finish" : El(p, w) ? "contract-unavailable" : "plain";
  return !b && E !== "contract-unavailable" && m.status === "auto" ? (c.push(pi(l, { transform: m.transform })), E = "auto") : !b && E !== "contract-unavailable" && m.status === "ambiguous" && (E = "ambiguous"), { edgeId: l, cmds: c, action: E, result: m, sourceId: t.source, targetId: t.target, sourceSchema: h, targetSchema: w, sourceFailureAvailable: C };
}
function oT(e, t, n, r, o) {
  const i = e.edges[t];
  if (!i) return null;
  const s = { ...e }, a = [...r, hi(t)];
  Ii(s, a);
  const l = s.nodes[n];
  if (!l || bl(l.kind)) return null;
  const c = il(s, {
    source: i.source_id,
    sourceHandle: i.source_port ?? null,
    target: n,
    targetHandle: null
  }, o);
  if (!c) return null;
  Ii(s, c.cmds);
  const u = il(s, {
    source: n,
    sourceHandle: DI(l) ?? null,
    target: i.target_id,
    targetHandle: i.target_port ?? null
  }, o);
  return u ? [...a, ...c.cmds, ...u.cmds] : null;
}
function rT(e) {
  const { engine: t, apply: n, select: r, layoutDir: o, viewingRun: i } = e, s = X(null), a = X(""), l = X(null), c = X(null), u = yl(/* @__PURE__ */ new Map()), d = X(0);
  function p() {
    d.value++;
  }
  function h() {
    return { stroke: s.value === "error" ? "var(--wf-danger)" : s.value === "warn" ? "var(--wf-amber)" : s.value === "ok" ? "var(--p-success-500)" : "var(--wf-line-strong)", strokeWidth: 2, strokeDasharray: "4 3" };
  }
  function w(T) {
    if (!qh(T, Object.values(t.doc.edges)))
      return s.value = "error", a.value = T.source && T.source === T.target ? "A step can’t connect to itself." : "These steps are already connected.", "error";
    const H = t.doc.nodes[T.target || ""], _ = $l(t.doc, { source_id: T.source || "", source_port: T.sourceHandle || void 0 }), I = Hi(H);
    if (El(H, I))
      return s.value = "warn", a.value = "Input fields are still loading — connect to keep the route visible.", "warn";
    const S = ou(_, I);
    return S.status === "error" ? (s.value = "warn", a.value = "Needs a mapping — connect, then describe what flows here.", "warn") : (s.value = S.status, a.value = "", S.status);
  }
  function b(T) {
    return "id" in T ? !0 : i.value ? !1 : w(T) !== "error";
  }
  function m() {
    s.value = null, a.value = "", l.value = null;
  }
  function $(T) {
    if (m(), i.value) return;
    const H = il(t.doc, T, o.value);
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
  function C() {
    c.value = null, p();
  }
  function E() {
    const T = !!c.value || u.size > 0;
    c.value = null, u.clear(), T && p();
  }
  function g(T) {
    const H = c.value;
    if (!H) return;
    const _ = tT(t.doc, H, T);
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
      const S = typeof H.class == "string" ? H.class : "";
      H.class = S ? `${S} ${I}` : I;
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
    dismissPending: C,
    clearIntentOverlays: E,
    acceptPending: g,
    openPendingMapper: x,
    dismissAutoMapped: k,
    openAutoMapped: B,
    pruneIntent: O,
    decorateEdges: A
  };
}
const su = 28, nv = 8;
function iT(e, t = su, n = nv) {
  const r = (e % n + n) % n;
  return { dx: r * t, dy: r * t };
}
const ov = 64;
function sT(e, t, n = ov) {
  return Math.abs(e.x - t.x) < n && Math.abs(e.y - t.y) < n;
}
function aT(e, t, n = su, r = ov, o = 40) {
  let i = { x: e.x, y: e.y }, s = 0;
  for (; s < o && t.some((a) => sT(i, a, r)); )
    i = { x: i.x + n, y: i.y + n }, s++;
  return i;
}
function lT(e, t, n = 20) {
  return e.x < t.x + t.width + n && e.x + e.width + n > t.x && e.y < t.y + t.height + n && e.y + e.height + n > t.y;
}
function uT(e, t, n, r = su, o = 20, i = 24) {
  const s = (a) => !n.some((l) => lT({ ...a, ...t }, l, o));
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
function cT(e) {
  return (e instanceof Element ? e.closest(".vue-flow__edge") : null)?.getAttribute("data-id") || null;
}
function dT(e) {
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
    const g = c(), { dx: x, dy: k } = iT(u.value);
    return u.value = (u.value + 1) % nv, aT({ x: g.x + x, y: g.y + k }, d());
  }
  function w(g, x, k = {}) {
    const B = x ? (u.value = 0, x) : h(), O = Nt(), A = [
      di({
        id: O,
        kind: g.kind,
        title: g.title,
        ref: g.ref
      }),
      Bt(O, B.x, B.y)
    ], D = (k.edge ? oT(t.doc, k.edge, O, A, n.value) : null) ?? (k.bodyParent ? [...A, fi({ id: Nt(), source_id: k.bodyParent, target_id: O, source_port: "body" })] : A);
    return r(D), o("node", O), O;
  }
  function b(g) {
    const x = g ? (u.value = 0, g) : h(), k = Nt();
    r([Fu({ id: k, text: "" }), Bt(k, x.x, x.y)]), o("note", k);
  }
  function m(g) {
    const x = g ? (u.value = 0, g) : h(), k = Nt();
    r([
      Fu({ id: k, text: "Frame", kind: "frame", color: "slate" }),
      Bt(k, x.x, x.y, 420, 280)
    ]), o("note", k);
  }
  tn(Eh, (g, x, k, B, O) => {
    t.recordLayoutEcho(g, x, k), r([Bt(g, x, k, B, O)]);
  });
  function C(g) {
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
    const O = bn(t.doc, n.value), A = Qh(t.doc, k, O), R = Ut({ kind: B.kind, title: B.title }), D = A ? k : uT(k, R, p(O));
    w(B, D, { edge: cT(g.target) ?? void 0, bodyParent: A || void 0 });
  }
  function E(g) {
    g.preventDefault(), g.dataTransfer && (g.dataTransfer.dropEffect = "copy");
  }
  return { canvasEl: l, placeItem: w, placeNote: b, placeFrame: m, onDrop: C, onDragOver: E };
}
const fT = /* @__PURE__ */ new Set(["INPUT", "TEXTAREA", "SELECT"]);
function rv(e) {
  const t = e;
  if (!t) return !1;
  if (t.isContentEditable) return !0;
  const n = t.tagName;
  return typeof n == "string" && fT.has(n.toUpperCase());
}
function pT(e) {
  const t = !!(e.ctrlKey || e.metaKey);
  return t && (e.key === "k" || e.key === "K") ? "palette" : rv(e.target) ? null : t && (e.key === "z" || e.key === "Z") ? e.shiftKey ? "redo" : "undo" : t && (e.key === "y" || e.key === "Y") ? "redo" : e.shiftKey && !t && (e.key === "1" || e.key === "!") ? "fit" : e.shiftKey && !t && (e.key === "2" || e.key === "@") ? "zoom-selection" : e.key === "Delete" || e.key === "Backspace" ? "delete" : e.key === "Escape" ? "escape" : null;
}
function hT(e) {
  const { deleteSelection: t, runHistory: n, paletteOpen: r, hasSelection: o, clearSelection: i, fit: s, zoomSelection: a } = e, l = X(null);
  function c(h) {
    h.preventDefault(), h.stopPropagation();
  }
  function u(h) {
    return h.composedPath().some((w) => {
      const b = w;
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
    const w = pT({ key: h.key, ctrlKey: h.ctrlKey, metaKey: h.metaKey, shiftKey: h.shiftKey, target: h.target });
    w === "delete" ? (c(h), t()) : w === "undo" ? (c(h), n("undo")) : w === "redo" ? (c(h), n("redo")) : w === "palette" ? (c(h), r.value = !0, d()) : w === "fit" ? s && (c(h), s()) : w === "zoom-selection" ? a && o.value && (c(h), a()) : w === "escape" && o.value && (c(h), i());
  }
  return { rootEl: l, onKeyDown: p, focusPaletteSearch: d };
}
function vT(e) {
  const { engine: t, workflowId: n, rev: r, runState: o, viewingRun: i, viewingNodeHeaders: s, rebuild: a, clearSelection: l, error: c, panelOpen: u, historyOpen: d } = e, p = X(null);
  let h = !1;
  function w() {
    p.value = null, i.value = null, s.value = [], o.value = Rf(), l(), a();
  }
  async function b() {
    const Y = p.value;
    if (!(!Y || h)) {
      h = !0;
      try {
        const { run: G, nodes: U, errorRouted: le } = await Yr(n, Y);
        if (p.value !== Y) return;
        const _e = Uy(G.status);
        o.value = ws(t.doc, U, G.status, le), a(), !_e && G.status !== "completed" && (c.value = G.error || `Run ${G.status}.`);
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
  const $ = X(!1), C = X([]), E = X(!1), g = X("");
  async function x() {
    E.value = !0, g.value = "";
    try {
      C.value = await Vf(n, 20);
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
    $.value = !1, w(), i.value = Y, u.value = !0;
    try {
      const { run: G, nodes: U, errorRouted: le } = await Yr(n, Y.run_id);
      if (i.value?.run_id !== Y.run_id) return;
      i.value = G, s.value = U, o.value = ws(t.doc, U, G.status, le), a();
    } catch (G) {
      c.value = We(G, "Couldn’t load this run.");
    }
  }
  const O = X(!1), A = X(!1), R = X({}), D = X(0), T = X(""), H = X(!0), _ = j(() => {
    r.value;
    const Y = Hy(t.doc);
    return Y && t.doc.nodes[Y] || null;
  }), I = j(() => {
    const Y = _.value;
    return Y ? (Y.config || {}).input_schema ?? Y.input_schema : void 0;
  });
  function S(Y) {
    if (!Y || typeof Y != "object") return !1;
    const G = Y.properties;
    return !!G && typeof G == "object" && Object.keys(G).length > 0;
  }
  const L = j(() => S(I.value)), V = j(() => !A.value && H.value);
  function q(Y) {
    i.value && w(), $.value = !1, d.value = !1, c.value = "", T.value = "", R.value = Y, H.value = !0, D.value++, O.value = !0;
  }
  function J() {
    if (o.value.active) {
      w();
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
      const U = await Yr(n, Y.run_id);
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
      p.value = await Ky(n, Y), o.value = ws(t.doc, [], "running"), O.value = !1, a(), await b();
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
    runRows: C,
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
    stopRun: w,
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
function gT(e) {
  const { rootEl: t, panelOpen: n, paletteOpen: r, hasSelection: o, viewingRun: i, reframe: s } = e, a = X(!1), l = X(!1), c = j(() => n.value && (o.value || !!i.value));
  let u = null, d = 0, p = !1;
  function h() {
    const C = ++d;
    qe(() => requestAnimationFrame(() => requestAnimationFrame(() => {
      C === d && s();
    })));
  }
  function w() {
    const C = !r.value;
    C && a.value && c.value && (n.value = !1), r.value = C;
  }
  function b() {
    a.value && (r.value = !1), n.value = !0;
  }
  function m() {
    n.value = !1;
  }
  async function $() {
    return !a.value || !r.value ? !1 : (p = !0, r.value = !1, await qe(), await new Promise((C) => requestAnimationFrame(() => requestAnimationFrame(() => C()))), p = !1, !0);
  }
  return Ne([a, c], ([C, E], g) => {
    C && E && r.value && (r.value = !1), g && g[1] !== E && h();
  }), Ne(r, (C, E) => {
    C && a.value && c.value && (n.value = !1), C !== E && !p && h();
  }), Ye(() => {
    const C = t.value;
    if (!C || typeof ResizeObserver > "u") return;
    let E = !1;
    const g = (x) => {
      x <= 0 || (a.value = x <= 1180, l.value = x <= 640, E || (E = !0, l.value && r.value && (r.value = !1)));
    };
    g(C.getBoundingClientRect().width), u = new ResizeObserver((x) => g(x[0]?.contentRect.width || 0)), u.observe(C);
  }), lt(() => {
    u?.disconnect(), u = null;
  }), { compact: a, narrow: l, inspectorVisible: c, togglePalette: w, openInspector: b, closeInspector: m, prepareCanvasAction: $ };
}
const iv = 0.7;
function sv(e = 250, t = 0.2, n = 1) {
  const r = Number.isFinite(n) ? Math.max(1, n) : 1;
  return { padding: t, minZoom: iv / r, maxZoom: 1 / r, duration: e };
}
function mT(e) {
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
  function w(x) {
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
  function C(x) {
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
    updateNote: w,
    removeSelectedNode: m,
    removeSelectedEdge: $,
    removeEdge: C,
    removeSelectedNote: E,
    deleteSelection: g
  };
}
function yT() {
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
function wT(e) {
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
      return Rt(_.source_port) ? Mf : Au(t.doc.nodes[_.source_id]);
  }), p = j(() => {
    n.value;
    const _ = o.value;
    return _ ? Hi(t.doc.nodes[_.target_id], d.value) : void 0;
  }), h = j(() => {
    n.value;
    const _ = o.value, I = _ ? t.doc.nodes[_.source_id] : null;
    return I ? Ze(I.title, I.ref) : "";
  }), w = j(() => {
    n.value;
    const _ = o.value, I = _ ? t.doc.nodes[_.target_id] : null;
    return I ? Ze(I.title, I.ref) : "";
  }), b = j(() => {
    n.value;
    const _ = r.value;
    if (!_) return;
    const I = Object.values(t.doc.edges).filter((S) => S.target_id === _.id);
    if (I.length === 1)
      return Au(t.doc.nodes[I[0].source_id]);
  }), m = j(() => {
    n.value;
    const _ = r.value;
    if (!_) return null;
    const I = qS(t.doc, _.id);
    if (!I) return null;
    const S = t.doc.nodes[I];
    return Ze(S?.title, S?.ref) || "a Condition";
  }), $ = j(() => (n.value, r.value ? i.value.node[r.value.id] : void 0)), C = j(() => {
    n.value;
    const _ = i.value.node;
    for (const I of Object.keys(t.doc.nodes))
      if (_[I] === "failed") return t.doc.nodes[I] || null;
    return null;
  }), E = j(() => {
    const _ = C.value;
    return _ ? Ze(_.title, _.ref) || "A step" : "";
  }), g = j(() => Ru(s.value?.error)), x = j(() => g.value.generic ? "" : g.value.message), k = j(() => Ru(a.value));
  function B() {
    const _ = C.value;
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
    selectedEdgeTargetTitle: w,
    selectedNodeUpstream: b,
    selectedCombineConflict: m,
    selectedRunStatus: $,
    failedNode: C,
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
const bT = "Set a value or make it an input.", zd = {
  node_config_missing: `This step is missing required configuration. ${bT}`,
  branch_predicate_missing: "Set the condition."
};
function kT(e) {
  if (e.code === "branch_predicate_missing") return zd.branch_predicate_missing;
  const t = (e.message || "").trim();
  return t ? t.replace(/^node\s+\S+\s+/i, "").trim() || t : zd[e.code] || "This step isn’t ready to publish yet.";
}
function _T(e) {
  return e.find((t) => !!t.nodeId)?.nodeId || "";
}
function $T(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e) {
    if (!n.nodeId) continue;
    const r = t.get(n.nodeId);
    r ? r.push(n) : t.set(n.nodeId, [n]);
  }
  return t;
}
function ET(e) {
  const { engine: t, workflowId: n, revision: r, error: o, notice: i, historyOpen: s, publishIssues: a, rebuild: l, select: c } = e, u = X(!1), d = X(0), p = X(!1);
  async function h() {
    try {
      const $ = await zf(n);
      d.value = $.reduce((C, E) => Math.max(C, E.version), 0);
    } catch {
    }
  }
  async function w() {
    if (!(!d.value || p.value)) {
      p.value = !0, o.value = "";
      try {
        const $ = await Ml(n);
        Ui(Al($.title), $);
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
      const $ = await Qy(n);
      a.value.size && (a.value = /* @__PURE__ */ new Map(), l()), $.version && (d.value = Math.max(d.value, $.version)), i.value = $.version ? `Published version ${$.version}. You can now use it in an Automation, another Workflow, or an agent.` : "Published. You can now use it in an Automation, another Workflow, or an agent.", $.version && e.published?.($.version);
    } catch ($) {
      o.value = We($, "Couldn’t publish this Workflow.");
      const C = /* @__PURE__ */ new Map();
      if ($ instanceof ew) {
        for (const [g, x] of $T($.issues)) C.set(g, kT(x[0]));
        const E = _T($.issues);
        E && t.doc.nodes[E] && c("node", E);
      }
      a.value = C, l();
    } finally {
      u.value = !1;
    }
  }
  return {
    publishBusy: u,
    publishedVersion: d,
    exportBusy: p,
    loadPublishedState: h,
    exportDefinition: w,
    definitionEditSeq: b,
    doPublish: m
  };
}
const xT = "kickside-automation-manager", ST = "Triggers", CT = "Automations that run this Workflow. Add one, or pause and edit the ones already here.", sl = "Publish this Workflow before adding a trigger";
function av(e) {
  return Number.isFinite(e) && e > 0;
}
function NT(e, t) {
  return {
    tag: xT,
    attrs: {
      "component-id": e,
      mode: "component",
      input: JSON.stringify({ sink_port: "kickside.workflows:run_sink", sink_config: { flow_ref: { kind: "flow", id: e, version: t } } })
    }
  };
}
function IT(e) {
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
    closeSim: w,
    toggleRunsPanel: b
  } = e;
  async function m(R = null) {
    u(), d(R), n.value = !0, await qe(), r.value && await Zf(r.value, t, "Workflow", $);
  }
  function $() {
    n.value = !1, p();
  }
  function C(R = null) {
    u(), o.value || d(R), o.value = !o.value, o.value && (s.value = !1, a.value = !1);
  }
  function E() {
    o.value = !1, p();
  }
  function g(R = null) {
    if (!av(l.value)) {
      c.value = `${sl}.`;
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
    w(), p();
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
    toggleHistory: C,
    closeHistory: E,
    openAddTrigger: g,
    closeAddTrigger: x,
    openSim: k,
    closeRunDialog: B,
    toggleRuns: O,
    closeRuns: A
  };
}
function TT(e) {
  const { engine: t, layoutDir: n, viewingRun: r, canvasEl: o, apply: i, prepareCanvasAction: s, fitView: a, canvasFitOptions: l } = e;
  function c(h) {
    const w = h.nodes?.length ? h.nodes : [h.node], b = bn(t.doc, n.value), { parentOf: m, containers: $ } = ns(t.doc, b), C = [];
    for (const E of w) {
      if (!E) continue;
      let { x: g, y: x } = E.position;
      const k = m[String(E.id)];
      if (k) {
        const B = $.find((O) => O.id === k);
        if (B) {
          const O = BI(t.doc, k, B.members, b, String(E.id)), A = t.doc.nodes[String(E.id)];
          ({ x: g, y: x } = VI(g, x, O, A ? Ut(A) : void 0));
        }
      }
      t.recordLayoutEcho(String(E.id), g, x), C.push(Bt(String(E.id), g, x));
    }
    i(C);
  }
  async function u(h = t.doc.direction) {
    if (r.value) return;
    await s();
    const w = o.value?.getBoundingClientRect(), b = ev(t.doc, h, w ? {
      width: w.width,
      height: w.height,
      minZoom: iv
    } : void 0), m = Object.entries(b).map(([$, C]) => Bt($, C.x, C.y));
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
function MT(e) {
  return Object.values(e.edges).map((t) => {
    const n = e.nodes[t.source_id], r = e.nodes[t.target_id], o = n ? Ze(n.title, n.ref) : "Missing source step", i = r ? Ze(r.title, r.ref) : "Missing destination step", s = t.source_port ? t.source_port === Ft.id ? Ft.label : (n ? Vt(n).find((a) => a.id === t.source_port)?.label : void 0) || t.source_port : "Output";
    return {
      id: t.id,
      label: `${o} — ${s} to ${i}`
    };
  });
}
function OT(e) {
  const { engine: t, revision: n, layoutDir: r, clearIntentOverlays: o, rememberOverlayInvoker: i, restoreOverlayFocusFallback: s, onConnect: a } = e, l = X(!1), c = j(() => {
    n.value;
    const m = [];
    for (const $ of Object.values(t.doc.nodes)) {
      if ($.kind === "finish" || $.kind === "error") continue;
      const C = Ze($.title, $.ref), E = Vt($), g = E.length > 1 || (E[0]?.id ?? "") !== "";
      for (const x of E) {
        const k = g ? x.id : r.value === "LR" ? "out-right" : "out-bottom";
        m.push({
          key: JSON.stringify([$.id, k]),
          nodeId: $.id,
          handle: k,
          label: `${C} — ${x.label || "Output"}`
        });
      }
      iu($) && m.push({
        key: JSON.stringify([$.id, Ft.id]),
        nodeId: $.id,
        handle: Ft.id,
        label: `${C} — ${Ft.label}`
      });
    }
    return m;
  }), u = j(() => (n.value, Object.values(t.doc.nodes).filter((m) => m.kind !== "start").map((m) => ({ nodeId: m.id, label: Ze(m.title, m.ref) })))), d = j(() => (n.value, MT(t.doc))), p = j(() => r.value === "LR" ? "in-left" : "in-top");
  function h(m = null) {
    o(), i(m), l.value = !0;
  }
  function w() {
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
    closeConnections: w,
    createConnection: b
  };
}
function AT(e) {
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
  function w(D) {
    t.value || (D.preventDefault(), D.stopPropagation(), u.value = { x: D.clientX, y: D.clientY });
  }
  function b(D) {
    w(D);
  }
  function m(D) {
    D.event instanceof MouseEvent && (D.node.type === "wfFrame" || D.node.type === "wfNote") && w(D.event);
  }
  function $() {
    u.value = null;
  }
  function C() {
    const D = u.value;
    if (!D) return { x: 0, y: 0 };
    const T = r({ x: D.x, y: D.y });
    return { x: Math.round(T.x), y: Math.round(T.y) };
  }
  function E() {
    $(), n.value = !0, a();
  }
  function g() {
    const D = C();
    $(), i(D);
  }
  function x() {
    const D = C();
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
    openPaneMenu: w,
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
function RT(e, t, n, r) {
  return {
    left: e.left - t / 2,
    right: e.left + t / 2,
    top: e.top - r - n,
    bottom: e.top - r
  };
}
function DT(e, t) {
  const n = Math.max(0, Math.min(e.right, t.right) - Math.max(e.left, t.left)), r = Math.max(0, Math.min(e.bottom, t.bottom) - Math.max(e.top, t.top));
  return n * r;
}
function PT(e, t, n, r, o, i = 12, s = 14) {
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
    const d = Hd(u, t, n, r, i, s), p = RT(d, n, r, s), h = o.reduce((m, $) => m + DT(p, $), 0), w = (d.left - e.left) ** 2 + (d.top - e.top) ** 2, b = h * 1e6 + w;
    b < c && (l = d, c = b);
  }
  return l;
}
function LT(e, t, n) {
  return {
    left: Math.min(Math.max(e.left + 14, 8), Math.max(8, t - 190)),
    top: Math.min(Math.max(e.top + 14, 8), Math.max(8, n - 44))
  };
}
function BT(e) {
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
  } = e, h = X(null), w = yl(/* @__PURE__ */ new Map()), b = X(0);
  Ne(l, () => {
    for (const A of [...w.keys()]) u.has(A) || w.delete(A);
    c.value || (h.value = null), p();
  }), Ne(() => c.value?.id, () => {
    h.value = null;
  });
  function m(A, R) {
    return !!A && Math.abs(A.width - R.width) < 0.5 && Math.abs(A.height - R.height) < 0.5;
  }
  function $(A) {
    m(h.value, A) || (h.value = A, b.value++);
  }
  function C(A, R) {
    m(w.get(A), R) || (w.set(A, R), b.value++);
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
      const I = A.left + R.x + H.x * R.zoom, S = A.top + R.y + H.y * R.zoom;
      return [{
        left: I,
        top: S,
        right: I + (_.width || 180) * R.zoom,
        bottom: S + (_.height || 64) * R.zoom
      }];
    });
  }
  function x(A, R, D) {
    const T = E(A), H = E(R);
    if (!T || !H) return null;
    const _ = r.value?.getBoundingClientRect(), I = i(), S = (T.x + H.x) / 2, L = (T.y + H.y) / 2, V = { left: (_?.left || 0) + I.x + S * I.zoom, top: (_?.top || 0) + I.y + L * I.zoom };
    return _ ? {
      ...PT(V, _, D.width, D.height, g(_)),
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
      const D = w.get(R.id), T = x(R.sourceId, R.targetId, D || { width: 300, height: 1 });
      T && A.push({ id: R.id, entry: R, left: T.left, top: T.top, maxHeight: T.maxHeight, placed: !!D });
    }
    return A;
  }), O = j(() => d.value ? LT(
    { left: d.value.x, top: d.value.y },
    window.innerWidth,
    window.innerHeight
  ) : null);
  return {
    pendingOverlaySize: h,
    autoOverlaySizes: w,
    pendingAnchor: k,
    autoMapAnchored: B,
    connectHintPosition: O,
    measurePending: $,
    measureAuto: C
  };
}
function VT(e) {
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
async function FT(e, t) {
  try {
    const n = [];
    let r = 0;
    do {
      const o = e.includes("?") ? "&" : "?", s = (await fo.get(`${e}${o}limit=100&offset=${r}`)).data;
      if (s && s.success === !1) return { rows: [], error: st(s.error) || `${e} failed` };
      n.push(...VT(s?.[t]));
      const a = s?.next_offset;
      if (a != null && (typeof a != "number" || !Number.isSafeInteger(a) || a <= r)) return { rows: [], error: `${e} returns an invalid offset` };
      r = a ?? void 0;
    } while (r !== void 0);
    return { rows: n };
  } catch (n) {
    return { rows: [], error: n instanceof Error ? n.message : `couldn’t load ${e}` };
  }
}
function zT(e) {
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
      label: st(t.label) || nu(st(t.id)) || "Output",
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
function HT(e) {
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
const UT = [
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
], qT = [
  { paletteId: "boundary:start", kind: "start", category: "Structure", title: ut.start.label, subtitle: "Declares the run input", icon: ut.start.icon },
  { paletteId: "boundary:finish", kind: "finish", category: "Structure", title: ut.finish.label, subtitle: "Declares the successful output", icon: ut.finish.icon },
  { paletteId: "boundary:error", kind: "error", category: "Structure", title: ut.error.label, subtitle: "Declares the failed output", icon: ut.error.icon }
], WT = 12;
function jT(e) {
  const n = (e || "").split(":")[0].split(".").filter(Boolean), r = n.length >= 2 ? n[1] : n[0];
  return r ? nu(r) : "Other";
}
function GT(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e) {
    const r = jT(n.ref);
    t.has(r) || t.set(r, []), t.get(r).push(n);
  }
  return [...t.entries()].sort((n, r) => n[0].localeCompare(r[0])).map(([n, r]) => ({ module: n, items: [...r].sort((o, i) => o.title.localeCompare(i.title)) }));
}
const YT = "Notes";
function XT(e, t, n) {
  const r = t.trim().toLowerCase(), o = /* @__PURE__ */ new Map(), i = [...n];
  for (const s of n) o.set(s, []);
  for (const s of e)
    r && !`${s.title} ${s.subtitle} ${s.ref || ""} ${s.kind} ${s.category}`.toLowerCase().includes(r) || (o.has(s.category) || (o.set(s.category, []), i.push(s.category)), o.get(s.category).push(s));
  return i.filter((s) => s === YT || (o.get(s)?.length ?? 0) > 0).map((s) => ({ cat: s, items: o.get(s) || [] }));
}
async function KT() {
  const e = await FT("/api/v1/workflows/blocks?fields=blurb,input_schema,config_schema,config_wc,output_schema,error_schema,ports,execution", "blocks"), t = e.rows.map(zT).filter((r) => r.id && r.public === !0);
  return by(t), { items: [
    ...qT,
    ...t.map(HT),
    ...UT
  ], errors: e.error ? [e.error] : [] };
}
function ZT(e) {
  const { workflowId: t, engine: n, catalog: r, catalogErrors: o, catalogLoading: i, load: s, loadPublishedState: a, rebuild: l } = e;
  async function c() {
    try {
      const d = await KT();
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
          const w = Array.isArray(h.events) ? h.events : [];
          if (!w.length) return;
          const b = n.ingest(w);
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
const JT = "kickside.wf.pinned_outputs:";
function al(e) {
  return `${JT}${e}`;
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
    const n = t.getItem(al(e));
    if (!n) return {};
    const r = JSON.parse(n);
    return r && typeof r == "object" && !Array.isArray(r) ? r : {};
  } catch {
    return {};
  }
}
function QT(e, t) {
  if (!e) return;
  const n = lv();
  if (n)
    try {
      Object.keys(t).length === 0 ? n.removeItem(al(e)) : n.setItem(al(e), JSON.stringify(t));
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
const eM = {
  [Jt.Dots]: "#81818a",
  [Jt.Lines]: "#eee"
}, tM = ["id", "x", "y", "width", "height", "patternTransform"], nM = {
  key: 2,
  height: "100",
  width: "100"
}, oM = ["fill"], rM = ["x", "y", "fill"], iM = {
  name: "Background",
  compatConfig: { MODE: 3 }
}, dv = /* @__PURE__ */ Se({
  ...iM,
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
    }), o = De(() => `pattern-${t}${e.id ? `-${e.id}` : ""}`), i = De(() => e.color || e.patternColor || eM[e.variant || Jt.Dots]);
    return (s, a) => (y(), N("svg", {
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
            s.variant === f(Jt).Lines ? (y(), ce(f(uv), {
              key: 0,
              size: s.lineWidth,
              color: i.value,
              dimensions: r.value.scaledGap
            }, null, 8, ["size", "color", "dimensions"])) : s.variant === f(Jt).Dots ? (y(), ce(f(cv), {
              key: 1,
              color: i.value,
              radius: r.value.size / 2
            }, null, 8, ["color", "radius"])) : K("", !0),
            s.bgColor ? (y(), N("svg", nM, [
              v("rect", {
                width: "100%",
                height: "100%",
                fill: s.bgColor
              }, null, 8, oM)
            ])) : K("", !0)
          ])
        ], 8, tM)
      ]),
      v("rect", {
        x: s.x,
        y: s.y,
        width: "100%",
        height: "100%",
        fill: `url(#${o.value})`
      }, null, 8, rM),
      je(s.$slots, "default", { id: o.value })
    ], 4));
  }
}), sM = {
  name: "ControlButton",
  compatConfig: { MODE: 3 }
}, aM = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [r, o] of t)
    n[r] = o;
  return n;
}, lM = {
  type: "button",
  class: "vue-flow__controls-button"
};
function uM(e, t, n, r, o, i) {
  return y(), N("button", lM, [
    je(e.$slots, "default")
  ]);
}
const Fr = /* @__PURE__ */ aM(sM, [["render", uM]]), cM = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 32 32"
}, dM = /* @__PURE__ */ v("path", { d: "M32 18.133H18.133V32h-4.266V18.133H0v-4.266h13.867V0h4.266v13.867H32z" }, null, -1), fM = [
  dM
];
function pM(e, t) {
  return y(), N("svg", cM, fM);
}
const hM = { render: pM }, vM = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 32 5"
}, gM = /* @__PURE__ */ v("path", { d: "M0 0h32v4.2H0z" }, null, -1), mM = [
  gM
];
function yM(e, t) {
  return y(), N("svg", vM, mM);
}
const wM = { render: yM }, bM = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 32 30"
}, kM = /* @__PURE__ */ v("path", { d: "M3.692 4.63c0-.53.4-.938.939-.938h5.215V0H4.708C2.13 0 0 2.054 0 4.63v5.216h3.692V4.631zM27.354 0h-5.2v3.692h5.17c.53 0 .984.4.984.939v5.215H32V4.631A4.624 4.624 0 0 0 27.354 0zm.954 24.83c0 .532-.4.94-.939.94h-5.215v3.768h5.215c2.577 0 4.631-2.13 4.631-4.707v-5.139h-3.692v5.139zm-23.677.94a.919.919 0 0 1-.939-.94v-5.138H0v5.139c0 2.577 2.13 4.707 4.708 4.707h5.138V25.77H4.631z" }, null, -1), _M = [
  kM
];
function $M(e, t) {
  return y(), N("svg", bM, _M);
}
const EM = { render: $M }, xM = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 25 32"
}, SM = /* @__PURE__ */ v("path", { d: "M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0 8 0 4.571 3.429 4.571 7.619v3.048H3.048A3.056 3.056 0 0 0 0 13.714v15.238A3.056 3.056 0 0 0 3.048 32h18.285a3.056 3.056 0 0 0 3.048-3.048V13.714a3.056 3.056 0 0 0-3.048-3.047zM12.19 24.533a3.056 3.056 0 0 1-3.047-3.047 3.056 3.056 0 0 1 3.047-3.048 3.056 3.056 0 0 1 3.048 3.048 3.056 3.056 0 0 1-3.048 3.047zm4.724-13.866H7.467V7.619c0-2.59 2.133-4.724 4.723-4.724 2.591 0 4.724 2.133 4.724 4.724v3.048z" }, null, -1), CM = [
  SM
];
function NM(e, t) {
  return y(), N("svg", xM, CM);
}
const IM = { render: NM }, TM = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 25 32"
}, MM = /* @__PURE__ */ v("path", { d: "M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0c-4.114 1.828-1.37 2.133.305 2.438 1.676.305 4.42 2.59 4.42 5.181v3.048H3.047A3.056 3.056 0 0 0 0 13.714v15.238A3.056 3.056 0 0 0 3.048 32h18.285a3.056 3.056 0 0 0 3.048-3.048V13.714a3.056 3.056 0 0 0-3.048-3.047zM12.19 24.533a3.056 3.056 0 0 1-3.047-3.047 3.056 3.056 0 0 1 3.047-3.048 3.056 3.056 0 0 1 3.048 3.048 3.056 3.056 0 0 1-3.048 3.047z" }, null, -1), OM = [
  MM
];
function AM(e, t) {
  return y(), N("svg", TM, OM);
}
const RM = { render: AM }, DM = {
  name: "Controls",
  compatConfig: { MODE: 3 }
}, PM = /* @__PURE__ */ Se({
  ...DM,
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
    } = He(), p = De(() => n.value || r.value || o.value), h = De(() => c.value.zoom <= u.value), w = De(() => c.value.zoom >= d.value);
    function b() {
      s(), t("zoomIn");
    }
    function m() {
      a(), t("zoomOut");
    }
    function $() {
      l(e.fitViewParams), t("fitView");
    }
    function C() {
      i(!p.value), t("interactionChange", !p.value);
    }
    return (E, g) => (y(), ce(f(oh), {
      class: "vue-flow__controls",
      position: E.position
    }, {
      default: se(() => [
        je(E.$slots, "top"),
        E.showZoom ? (y(), N(de, { key: 0 }, [
          je(E.$slots, "control-zoom-in", {}, () => [
            F(Fr, {
              class: "vue-flow__controls-zoomin",
              disabled: w.value,
              onClick: b
            }, {
              default: se(() => [
                je(E.$slots, "icon-zoom-in", {}, () => [
                  (y(), ce(yn(f(hM))))
                ])
              ]),
              _: 3
            }, 8, ["disabled"])
          ]),
          je(E.$slots, "control-zoom-out", {}, () => [
            F(Fr, {
              class: "vue-flow__controls-zoomout",
              disabled: h.value,
              onClick: m
            }, {
              default: se(() => [
                je(E.$slots, "icon-zoom-out", {}, () => [
                  (y(), ce(yn(f(wM))))
                ])
              ]),
              _: 3
            }, 8, ["disabled"])
          ])
        ], 64)) : K("", !0),
        E.showFitView ? je(E.$slots, "control-fit-view", { key: 1 }, () => [
          F(Fr, {
            class: "vue-flow__controls-fitview",
            onClick: $
          }, {
            default: se(() => [
              je(E.$slots, "icon-fit-view", {}, () => [
                (y(), ce(yn(f(EM))))
              ])
            ]),
            _: 3
          })
        ]) : K("", !0),
        E.showInteractive ? je(E.$slots, "control-interactive", { key: 2 }, () => [
          E.showInteractive ? (y(), ce(Fr, {
            key: 0,
            class: "vue-flow__controls-interactive",
            onClick: C
          }, {
            default: se(() => [
              p.value ? je(E.$slots, "icon-unlock", { key: 0 }, () => [
                (y(), ce(yn(f(RM))))
              ]) : K("", !0),
              p.value ? K("", !0) : je(E.$slots, "icon-lock", { key: 1 }, () => [
                (y(), ce(yn(f(IM))))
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
var LM = { value: () => {
} };
function au() {
  for (var e = 0, t = arguments.length, n = {}, r; e < t; ++e) {
    if (!(r = arguments[e] + "") || r in n || /[\s.]/.test(r)) throw new Error("illegal type: " + r);
    n[r] = [];
  }
  return new oi(n);
}
function oi(e) {
  this._ = e;
}
function BM(e, t) {
  return e.trim().split(/^|\s+/).map(function(n) {
    var r = "", o = n.indexOf(".");
    if (o >= 0 && (r = n.slice(o + 1), n = n.slice(0, o)), n && !t.hasOwnProperty(n)) throw new Error("unknown type: " + n);
    return { type: n, name: r };
  });
}
oi.prototype = au.prototype = {
  constructor: oi,
  on: function(e, t) {
    var n = this._, r = BM(e + "", n), o, i = -1, s = r.length;
    if (arguments.length < 2) {
      for (; ++i < s; ) if ((o = (e = r[i]).type) && (o = VM(n[o], e.name))) return o;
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
function VM(e, t) {
  for (var n = 0, r = e.length, o; n < r; ++n)
    if ((o = e[n]).name === t)
      return o.value;
}
function qd(e, t, n) {
  for (var r = 0, o = e.length; r < o; ++r)
    if (e[r].name === t) {
      e[r] = LM, e = e.slice(0, r).concat(e.slice(r + 1));
      break;
    }
  return n != null && e.push({ name: t, value: n }), e;
}
var ll = "http://www.w3.org/1999/xhtml";
const Wd = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: ll,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};
function os(e) {
  var t = e += "", n = t.indexOf(":");
  return n >= 0 && (t = e.slice(0, n)) !== "xmlns" && (e = e.slice(n + 1)), Wd.hasOwnProperty(t) ? { space: Wd[t], local: e } : e;
}
function FM(e) {
  return function() {
    var t = this.ownerDocument, n = this.namespaceURI;
    return n === ll && t.documentElement.namespaceURI === ll ? t.createElement(e) : t.createElementNS(n, e);
  };
}
function zM(e) {
  return function() {
    return this.ownerDocument.createElementNS(e.space, e.local);
  };
}
function fv(e) {
  var t = os(e);
  return (t.local ? zM : FM)(t);
}
function HM() {
}
function lu(e) {
  return e == null ? HM : function() {
    return this.querySelector(e);
  };
}
function UM(e) {
  typeof e != "function" && (e = lu(e));
  for (var t = this._groups, n = t.length, r = new Array(n), o = 0; o < n; ++o)
    for (var i = t[o], s = i.length, a = r[o] = new Array(s), l, c, u = 0; u < s; ++u)
      (l = i[u]) && (c = e.call(l, l.__data__, u, i)) && ("__data__" in l && (c.__data__ = l.__data__), a[u] = c);
  return new yt(r, this._parents);
}
function qM(e) {
  return e == null ? [] : Array.isArray(e) ? e : Array.from(e);
}
function WM() {
  return [];
}
function pv(e) {
  return e == null ? WM : function() {
    return this.querySelectorAll(e);
  };
}
function jM(e) {
  return function() {
    return qM(e.apply(this, arguments));
  };
}
function GM(e) {
  typeof e == "function" ? e = jM(e) : e = pv(e);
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
var YM = Array.prototype.find;
function XM(e) {
  return function() {
    return YM.call(this.children, e);
  };
}
function KM() {
  return this.firstElementChild;
}
function ZM(e) {
  return this.select(e == null ? KM : XM(typeof e == "function" ? e : vv(e)));
}
var JM = Array.prototype.filter;
function QM() {
  return Array.from(this.children);
}
function eO(e) {
  return function() {
    return JM.call(this.children, e);
  };
}
function tO(e) {
  return this.selectAll(e == null ? QM : eO(typeof e == "function" ? e : vv(e)));
}
function nO(e) {
  typeof e != "function" && (e = hv(e));
  for (var t = this._groups, n = t.length, r = new Array(n), o = 0; o < n; ++o)
    for (var i = t[o], s = i.length, a = r[o] = [], l, c = 0; c < s; ++c)
      (l = i[c]) && e.call(l, l.__data__, c, i) && a.push(l);
  return new yt(r, this._parents);
}
function gv(e) {
  return new Array(e.length);
}
function oO() {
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
function rO(e) {
  return function() {
    return e;
  };
}
function iO(e, t, n, r, o, i) {
  for (var s = 0, a, l = t.length, c = i.length; s < c; ++s)
    (a = t[s]) ? (a.__data__ = i[s], r[s] = a) : n[s] = new Ai(e, i[s]);
  for (; s < l; ++s)
    (a = t[s]) && (o[s] = a);
}
function sO(e, t, n, r, o, i, s) {
  var a, l, c = /* @__PURE__ */ new Map(), u = t.length, d = i.length, p = new Array(u), h;
  for (a = 0; a < u; ++a)
    (l = t[a]) && (p[a] = h = s.call(l, l.__data__, a, t) + "", c.has(h) ? o[a] = l : c.set(h, l));
  for (a = 0; a < d; ++a)
    h = s.call(e, i[a], a, i) + "", (l = c.get(h)) ? (r[a] = l, l.__data__ = i[a], c.delete(h)) : n[a] = new Ai(e, i[a]);
  for (a = 0; a < u; ++a)
    (l = t[a]) && c.get(p[a]) === l && (o[a] = l);
}
function aO(e) {
  return e.__data__;
}
function lO(e, t) {
  if (!arguments.length) return Array.from(this, aO);
  var n = t ? sO : iO, r = this._parents, o = this._groups;
  typeof e != "function" && (e = rO(e));
  for (var i = o.length, s = new Array(i), a = new Array(i), l = new Array(i), c = 0; c < i; ++c) {
    var u = r[c], d = o[c], p = d.length, h = uO(e.call(u, u && u.__data__, c, r)), w = h.length, b = a[c] = new Array(w), m = s[c] = new Array(w), $ = l[c] = new Array(p);
    n(u, d, b, m, $, h, t);
    for (var C = 0, E = 0, g, x; C < w; ++C)
      if (g = b[C]) {
        for (C >= E && (E = C + 1); !(x = m[E]) && ++E < w; ) ;
        g._next = x || null;
      }
  }
  return s = new yt(s, r), s._enter = a, s._exit = l, s;
}
function uO(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function cO() {
  return new yt(this._exit || this._groups.map(gv), this._parents);
}
function dO(e, t, n) {
  var r = this.enter(), o = this, i = this.exit();
  return typeof e == "function" ? (r = e(r), r && (r = r.selection())) : r = r.append(e + ""), t != null && (o = t(o), o && (o = o.selection())), n == null ? i.remove() : n(i), r && o ? r.merge(o).order() : o;
}
function fO(e) {
  for (var t = e.selection ? e.selection() : e, n = this._groups, r = t._groups, o = n.length, i = r.length, s = Math.min(o, i), a = new Array(o), l = 0; l < s; ++l)
    for (var c = n[l], u = r[l], d = c.length, p = a[l] = new Array(d), h, w = 0; w < d; ++w)
      (h = c[w] || u[w]) && (p[w] = h);
  for (; l < o; ++l)
    a[l] = n[l];
  return new yt(a, this._parents);
}
function pO() {
  for (var e = this._groups, t = -1, n = e.length; ++t < n; )
    for (var r = e[t], o = r.length - 1, i = r[o], s; --o >= 0; )
      (s = r[o]) && (i && s.compareDocumentPosition(i) ^ 4 && i.parentNode.insertBefore(s, i), i = s);
  return this;
}
function hO(e) {
  e || (e = vO);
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
function vO(e, t) {
  return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function gO() {
  var e = arguments[0];
  return arguments[0] = this, e.apply(null, arguments), this;
}
function mO() {
  return Array.from(this);
}
function yO() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var r = e[t], o = 0, i = r.length; o < i; ++o) {
      var s = r[o];
      if (s) return s;
    }
  return null;
}
function wO() {
  let e = 0;
  for (const t of this) ++e;
  return e;
}
function bO() {
  return !this.node();
}
function kO(e) {
  for (var t = this._groups, n = 0, r = t.length; n < r; ++n)
    for (var o = t[n], i = 0, s = o.length, a; i < s; ++i)
      (a = o[i]) && e.call(a, a.__data__, i, o);
  return this;
}
function _O(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function $O(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function EO(e, t) {
  return function() {
    this.setAttribute(e, t);
  };
}
function xO(e, t) {
  return function() {
    this.setAttributeNS(e.space, e.local, t);
  };
}
function SO(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttribute(e) : this.setAttribute(e, n);
  };
}
function CO(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttributeNS(e.space, e.local) : this.setAttributeNS(e.space, e.local, n);
  };
}
function NO(e, t) {
  var n = os(e);
  if (arguments.length < 2) {
    var r = this.node();
    return n.local ? r.getAttributeNS(n.space, n.local) : r.getAttribute(n);
  }
  return this.each((t == null ? n.local ? $O : _O : typeof t == "function" ? n.local ? CO : SO : n.local ? xO : EO)(n, t));
}
function mv(e) {
  return e.ownerDocument && e.ownerDocument.defaultView || e.document && e || e.defaultView;
}
function IO(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function TO(e, t, n) {
  return function() {
    this.style.setProperty(e, t, n);
  };
}
function MO(e, t, n) {
  return function() {
    var r = t.apply(this, arguments);
    r == null ? this.style.removeProperty(e) : this.style.setProperty(e, r, n);
  };
}
function OO(e, t, n) {
  return arguments.length > 1 ? this.each((t == null ? IO : typeof t == "function" ? MO : TO)(e, t, n ?? "")) : lo(this.node(), e);
}
function lo(e, t) {
  return e.style.getPropertyValue(t) || mv(e).getComputedStyle(e, null).getPropertyValue(t);
}
function AO(e) {
  return function() {
    delete this[e];
  };
}
function RO(e, t) {
  return function() {
    this[e] = t;
  };
}
function DO(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? delete this[e] : this[e] = n;
  };
}
function PO(e, t) {
  return arguments.length > 1 ? this.each((t == null ? AO : typeof t == "function" ? DO : RO)(e, t)) : this.node()[e];
}
function yv(e) {
  return e.trim().split(/^|\s+/);
}
function uu(e) {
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
  for (var n = uu(e), r = -1, o = t.length; ++r < o; ) n.add(t[r]);
}
function kv(e, t) {
  for (var n = uu(e), r = -1, o = t.length; ++r < o; ) n.remove(t[r]);
}
function LO(e) {
  return function() {
    bv(this, e);
  };
}
function BO(e) {
  return function() {
    kv(this, e);
  };
}
function VO(e, t) {
  return function() {
    (t.apply(this, arguments) ? bv : kv)(this, e);
  };
}
function FO(e, t) {
  var n = yv(e + "");
  if (arguments.length < 2) {
    for (var r = uu(this.node()), o = -1, i = n.length; ++o < i; ) if (!r.contains(n[o])) return !1;
    return !0;
  }
  return this.each((typeof t == "function" ? VO : t ? LO : BO)(n, t));
}
function zO() {
  this.textContent = "";
}
function HO(e) {
  return function() {
    this.textContent = e;
  };
}
function UO(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.textContent = t ?? "";
  };
}
function qO(e) {
  return arguments.length ? this.each(e == null ? zO : (typeof e == "function" ? UO : HO)(e)) : this.node().textContent;
}
function WO() {
  this.innerHTML = "";
}
function jO(e) {
  return function() {
    this.innerHTML = e;
  };
}
function GO(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.innerHTML = t ?? "";
  };
}
function YO(e) {
  return arguments.length ? this.each(e == null ? WO : (typeof e == "function" ? GO : jO)(e)) : this.node().innerHTML;
}
function XO() {
  this.nextSibling && this.parentNode.appendChild(this);
}
function KO() {
  return this.each(XO);
}
function ZO() {
  this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function JO() {
  return this.each(ZO);
}
function QO(e) {
  var t = typeof e == "function" ? e : fv(e);
  return this.select(function() {
    return this.appendChild(t.apply(this, arguments));
  });
}
function eA() {
  return null;
}
function tA(e, t) {
  var n = typeof e == "function" ? e : fv(e), r = t == null ? eA : typeof t == "function" ? t : lu(t);
  return this.select(function() {
    return this.insertBefore(n.apply(this, arguments), r.apply(this, arguments) || null);
  });
}
function nA() {
  var e = this.parentNode;
  e && e.removeChild(this);
}
function oA() {
  return this.each(nA);
}
function rA() {
  var e = this.cloneNode(!1), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function iA() {
  var e = this.cloneNode(!0), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function sA(e) {
  return this.select(e ? iA : rA);
}
function aA(e) {
  return arguments.length ? this.property("__data__", e) : this.node().__data__;
}
function lA(e) {
  return function(t) {
    e.call(this, t, this.__data__);
  };
}
function uA(e) {
  return e.trim().split(/^|\s+/).map(function(t) {
    var n = "", r = t.indexOf(".");
    return r >= 0 && (n = t.slice(r + 1), t = t.slice(0, r)), { type: t, name: n };
  });
}
function cA(e) {
  return function() {
    var t = this.__on;
    if (t) {
      for (var n = 0, r = -1, o = t.length, i; n < o; ++n)
        i = t[n], (!e.type || i.type === e.type) && i.name === e.name ? this.removeEventListener(i.type, i.listener, i.options) : t[++r] = i;
      ++r ? t.length = r : delete this.__on;
    }
  };
}
function dA(e, t, n) {
  return function() {
    var r = this.__on, o, i = lA(t);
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
function fA(e, t, n) {
  var r = uA(e + ""), o, i = r.length, s;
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
  for (a = t ? dA : cA, o = 0; o < i; ++o) this.each(a(r[o], t, n));
  return this;
}
function _v(e, t, n) {
  var r = mv(e), o = r.CustomEvent;
  typeof o == "function" ? o = new o(t, n) : (o = r.document.createEvent("Event"), n ? (o.initEvent(t, n.bubbles, n.cancelable), o.detail = n.detail) : o.initEvent(t, !1, !1)), e.dispatchEvent(o);
}
function pA(e, t) {
  return function() {
    return _v(this, e, t);
  };
}
function hA(e, t) {
  return function() {
    return _v(this, e, t.apply(this, arguments));
  };
}
function vA(e, t) {
  return this.each((typeof t == "function" ? hA : pA)(e, t));
}
function* gA() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var r = e[t], o = 0, i = r.length, s; o < i; ++o)
      (s = r[o]) && (yield s);
}
var $v = [null];
function yt(e, t) {
  this._groups = e, this._parents = t;
}
function dr() {
  return new yt([[document.documentElement]], $v);
}
function mA() {
  return this;
}
yt.prototype = dr.prototype = {
  constructor: yt,
  select: UM,
  selectAll: GM,
  selectChild: ZM,
  selectChildren: tO,
  filter: nO,
  data: lO,
  enter: oO,
  exit: cO,
  join: dO,
  merge: fO,
  selection: mA,
  order: pO,
  sort: hO,
  call: gO,
  nodes: mO,
  node: yO,
  size: wO,
  empty: bO,
  each: kO,
  attr: NO,
  style: OO,
  property: PO,
  classed: FO,
  text: qO,
  html: YO,
  raise: KO,
  lower: JO,
  append: QO,
  insert: tA,
  remove: oA,
  clone: sA,
  datum: aA,
  on: fA,
  dispatch: vA,
  [Symbol.iterator]: gA
};
function wn(e) {
  return typeof e == "string" ? new yt([[document.querySelector(e)]], [document.documentElement]) : new yt([[e]], $v);
}
function yA(e) {
  let t;
  for (; t = e.sourceEvent; ) e = t;
  return e;
}
function hn(e, t) {
  if (e = yA(e), t === void 0 && (t = e.currentTarget), t) {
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
const ul = { capture: !0, passive: !1 };
function cl(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function wA(e) {
  var t = e.document.documentElement, n = wn(e).on("dragstart.drag", cl, ul);
  "onselectstart" in t ? n.on("selectstart.drag", cl, ul) : (t.__noselect = t.style.MozUserSelect, t.style.MozUserSelect = "none");
}
function bA(e, t) {
  var n = e.document.documentElement, r = wn(e).on("dragstart.drag", null);
  t && (r.on("click.drag", cl, ul), setTimeout(function() {
    r.on("click.drag", null);
  }, 0)), "onselectstart" in n ? r.on("selectstart.drag", null) : (n.style.MozUserSelect = n.__noselect, delete n.__noselect);
}
function cu(e, t, n) {
  e.prototype = t.prototype = n, n.constructor = e;
}
function Ev(e, t) {
  var n = Object.create(e.prototype);
  for (var r in t) n[r] = t[r];
  return n;
}
function fr() {
}
var tr = 0.7, Ri = 1 / tr, to = "\\s*([+-]?\\d+)\\s*", nr = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", Ht = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", kA = /^#([0-9a-f]{3,8})$/, _A = new RegExp(`^rgb\\(${to},${to},${to}\\)$`), $A = new RegExp(`^rgb\\(${Ht},${Ht},${Ht}\\)$`), EA = new RegExp(`^rgba\\(${to},${to},${to},${nr}\\)$`), xA = new RegExp(`^rgba\\(${Ht},${Ht},${Ht},${nr}\\)$`), SA = new RegExp(`^hsl\\(${nr},${Ht},${Ht}\\)$`), CA = new RegExp(`^hsla\\(${nr},${Ht},${Ht},${nr}\\)$`), jd = {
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
cu(fr, or, {
  copy(e) {
    return Object.assign(new this.constructor(), this, e);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: Gd,
  // Deprecated! Use color.formatHex.
  formatHex: Gd,
  formatHex8: NA,
  formatHsl: IA,
  formatRgb: Yd,
  toString: Yd
});
function Gd() {
  return this.rgb().formatHex();
}
function NA() {
  return this.rgb().formatHex8();
}
function IA() {
  return xv(this).formatHsl();
}
function Yd() {
  return this.rgb().formatRgb();
}
function or(e) {
  var t, n;
  return e = (e + "").trim().toLowerCase(), (t = kA.exec(e)) ? (n = t[1].length, t = parseInt(t[1], 16), n === 6 ? Xd(t) : n === 3 ? new gt(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : n === 8 ? zr(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : n === 4 ? zr(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = _A.exec(e)) ? new gt(t[1], t[2], t[3], 1) : (t = $A.exec(e)) ? new gt(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = EA.exec(e)) ? zr(t[1], t[2], t[3], t[4]) : (t = xA.exec(e)) ? zr(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = SA.exec(e)) ? Jd(t[1], t[2] / 100, t[3] / 100, 1) : (t = CA.exec(e)) ? Jd(t[1], t[2] / 100, t[3] / 100, t[4]) : jd.hasOwnProperty(e) ? Xd(jd[e]) : e === "transparent" ? new gt(NaN, NaN, NaN, 0) : null;
}
function Xd(e) {
  return new gt(e >> 16 & 255, e >> 8 & 255, e & 255, 1);
}
function zr(e, t, n, r) {
  return r <= 0 && (e = t = n = NaN), new gt(e, t, n, r);
}
function TA(e) {
  return e instanceof fr || (e = or(e)), e ? (e = e.rgb(), new gt(e.r, e.g, e.b, e.opacity)) : new gt();
}
function dl(e, t, n, r) {
  return arguments.length === 1 ? TA(e) : new gt(e, t, n, r ?? 1);
}
function gt(e, t, n, r) {
  this.r = +e, this.g = +t, this.b = +n, this.opacity = +r;
}
cu(gt, dl, Ev(fr, {
  brighter(e) {
    return e = e == null ? Ri : Math.pow(Ri, e), new gt(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? tr : Math.pow(tr, e), new gt(this.r * e, this.g * e, this.b * e, this.opacity);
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
  formatHex8: MA,
  formatRgb: Zd,
  toString: Zd
}));
function Kd() {
  return `#${On(this.r)}${On(this.g)}${On(this.b)}`;
}
function MA() {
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
  return r <= 0 ? e = t = n = NaN : n <= 0 || n >= 1 ? e = t = NaN : t <= 0 && (e = NaN), new Ct(e, t, n, r);
}
function xv(e) {
  if (e instanceof Ct) return new Ct(e.h, e.s, e.l, e.opacity);
  if (e instanceof fr || (e = or(e)), !e) return new Ct();
  if (e instanceof Ct) return e;
  e = e.rgb();
  var t = e.r / 255, n = e.g / 255, r = e.b / 255, o = Math.min(t, n, r), i = Math.max(t, n, r), s = NaN, a = i - o, l = (i + o) / 2;
  return a ? (t === i ? s = (n - r) / a + (n < r) * 6 : n === i ? s = (r - t) / a + 2 : s = (t - n) / a + 4, a /= l < 0.5 ? i + o : 2 - i - o, s *= 60) : a = l > 0 && l < 1 ? 0 : s, new Ct(s, a, l, e.opacity);
}
function OA(e, t, n, r) {
  return arguments.length === 1 ? xv(e) : new Ct(e, t, n, r ?? 1);
}
function Ct(e, t, n, r) {
  this.h = +e, this.s = +t, this.l = +n, this.opacity = +r;
}
cu(Ct, OA, Ev(fr, {
  brighter(e) {
    return e = e == null ? Ri : Math.pow(Ri, e), new Ct(this.h, this.s, this.l * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? tr : Math.pow(tr, e), new Ct(this.h, this.s, this.l * e, this.opacity);
  },
  rgb() {
    var e = this.h % 360 + (this.h < 0) * 360, t = isNaN(e) || isNaN(this.s) ? 0 : this.s, n = this.l, r = n + (n < 0.5 ? n : 1 - n) * t, o = 2 * n - r;
    return new gt(
      Na(e >= 240 ? e - 240 : e + 120, o, r),
      Na(e, o, r),
      Na(e < 120 ? e + 240 : e - 120, o, r),
      this.opacity
    );
  },
  clamp() {
    return new Ct(Qd(this.h), Hr(this.s), Hr(this.l), Di(this.opacity));
  },
  displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
  },
  formatHsl() {
    const e = Di(this.opacity);
    return `${e === 1 ? "hsl(" : "hsla("}${Qd(this.h)}, ${Hr(this.s) * 100}%, ${Hr(this.l) * 100}%${e === 1 ? ")" : `, ${e})`}`;
  }
}));
function Qd(e) {
  return e = (e || 0) % 360, e < 0 ? e + 360 : e;
}
function Hr(e) {
  return Math.max(0, Math.min(1, e || 0));
}
function Na(e, t, n) {
  return (e < 60 ? t + (n - t) * e / 60 : e < 180 ? n : e < 240 ? t + (n - t) * (240 - e) / 60 : t) * 255;
}
const Sv = (e) => () => e;
function AA(e, t) {
  return function(n) {
    return e + n * t;
  };
}
function RA(e, t, n) {
  return e = Math.pow(e, n), t = Math.pow(t, n) - e, n = 1 / n, function(r) {
    return Math.pow(e + r * t, n);
  };
}
function DA(e) {
  return (e = +e) == 1 ? Cv : function(t, n) {
    return n - t ? RA(t, n, e) : Sv(isNaN(t) ? n : t);
  };
}
function Cv(e, t) {
  var n = t - e;
  return n ? AA(e, n) : Sv(isNaN(e) ? t : e);
}
const ef = (function e(t) {
  var n = DA(t);
  function r(o, i) {
    var s = n((o = dl(o)).r, (i = dl(i)).r), a = n(o.g, i.g), l = n(o.b, i.b), c = Cv(o.opacity, i.opacity);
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
var fl = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, Ia = new RegExp(fl.source, "g");
function PA(e) {
  return function() {
    return e;
  };
}
function LA(e) {
  return function(t) {
    return e(t) + "";
  };
}
function BA(e, t) {
  var n = fl.lastIndex = Ia.lastIndex = 0, r, o, i, s = -1, a = [], l = [];
  for (e = e + "", t = t + ""; (r = fl.exec(e)) && (o = Ia.exec(t)); )
    (i = o.index) > n && (i = t.slice(n, i), a[s] ? a[s] += i : a[++s] = i), (r = r[0]) === (o = o[0]) ? a[s] ? a[s] += o : a[++s] = o : (a[++s] = null, l.push({ i: s, x: gn(r, o) })), n = Ia.lastIndex;
  return n < t.length && (i = t.slice(n), a[s] ? a[s] += i : a[++s] = i), a.length < 2 ? l[0] ? LA(l[0].x) : PA(t) : (t = l.length, function(c) {
    for (var u = 0, d; u < t; ++u) a[(d = l[u]).i] = d.x(c);
    return a.join("");
  });
}
var tf = 180 / Math.PI, pl = {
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
var Ur;
function VA(e) {
  const t = new (typeof DOMMatrix == "function" ? DOMMatrix : WebKitCSSMatrix)(e + "");
  return t.isIdentity ? pl : Nv(t.a, t.b, t.c, t.d, t.e, t.f);
}
function FA(e) {
  return e == null || (Ur || (Ur = document.createElementNS("http://www.w3.org/2000/svg", "g")), Ur.setAttribute("transform", e), !(e = Ur.transform.baseVal.consolidate())) ? pl : (e = e.matrix, Nv(e.a, e.b, e.c, e.d, e.e, e.f));
}
function Iv(e, t, n, r) {
  function o(c) {
    return c.length ? c.pop() + " " : "";
  }
  function i(c, u, d, p, h, w) {
    if (c !== d || u !== p) {
      var b = h.push("translate(", null, t, null, n);
      w.push({ i: b - 4, x: gn(c, d) }, { i: b - 2, x: gn(u, p) });
    } else (d || p) && h.push("translate(" + d + t + p + n);
  }
  function s(c, u, d, p) {
    c !== u ? (c - u > 180 ? u += 360 : u - c > 180 && (c += 360), p.push({ i: d.push(o(d) + "rotate(", null, r) - 2, x: gn(c, u) })) : u && d.push(o(d) + "rotate(" + u + r);
  }
  function a(c, u, d, p) {
    c !== u ? p.push({ i: d.push(o(d) + "skewX(", null, r) - 2, x: gn(c, u) }) : u && d.push(o(d) + "skewX(" + u + r);
  }
  function l(c, u, d, p, h, w) {
    if (c !== d || u !== p) {
      var b = h.push(o(h) + "scale(", null, ",", null, ")");
      w.push({ i: b - 4, x: gn(c, d) }, { i: b - 2, x: gn(u, p) });
    } else (d !== 1 || p !== 1) && h.push(o(h) + "scale(" + d + "," + p + ")");
  }
  return function(c, u) {
    var d = [], p = [];
    return c = e(c), u = e(u), i(c.translateX, c.translateY, u.translateX, u.translateY, d, p), s(c.rotate, u.rotate, d, p), a(c.skewX, u.skewX, d, p), l(c.scaleX, c.scaleY, u.scaleX, u.scaleY, d, p), c = u = null, function(h) {
      for (var w = -1, b = p.length, m; ++w < b; ) d[(m = p[w]).i] = m.x(h);
      return d.join("");
    };
  };
}
var zA = Iv(VA, "px, ", "px)", "deg)"), HA = Iv(FA, ", ", ")", ")"), UA = 1e-12;
function nf(e) {
  return ((e = Math.exp(e)) + 1 / e) / 2;
}
function qA(e) {
  return ((e = Math.exp(e)) - 1 / e) / 2;
}
function WA(e) {
  return ((e = Math.exp(2 * e)) - 1) / (e + 1);
}
const jA = (function e(t, n, r) {
  function o(i, s) {
    var a = i[0], l = i[1], c = i[2], u = s[0], d = s[1], p = s[2], h = u - a, w = d - l, b = h * h + w * w, m, $;
    if (b < UA)
      $ = Math.log(p / c) / t, m = function(B) {
        return [
          a + B * h,
          l + B * w,
          c * Math.exp(t * B * $)
        ];
      };
    else {
      var C = Math.sqrt(b), E = (p * p - c * c + r * b) / (2 * c * n * C), g = (p * p - c * c - r * b) / (2 * p * n * C), x = Math.log(Math.sqrt(E * E + 1) - E), k = Math.log(Math.sqrt(g * g + 1) - g);
      $ = (k - x) / t, m = function(B) {
        var O = B * $, A = nf(x), R = c / (n * C) * (A * WA(t * O + x) - qA(x));
        return [
          a + R * h,
          l + R * w,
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
var uo = 0, Mo = 0, Eo = 0, Tv = 1e3, Pi, Oo, Li = 0, zn = 0, rs = 0, rr = typeof performance == "object" && performance.now ? performance : Date, Mv = typeof window == "object" && window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : function(e) {
  setTimeout(e, 17);
};
function du() {
  return zn || (Mv(GA), zn = rr.now() + rs);
}
function GA() {
  zn = 0;
}
function Bi() {
  this._call = this._time = this._next = null;
}
Bi.prototype = Ov.prototype = {
  constructor: Bi,
  restart: function(e, t, n) {
    if (typeof e != "function") throw new TypeError("callback is not a function");
    n = (n == null ? du() : +n) + (t == null ? 0 : +t), !this._next && Oo !== this && (Oo ? Oo._next = this : Pi = this, Oo = this), this._call = e, this._time = n, hl();
  },
  stop: function() {
    this._call && (this._call = null, this._time = 1 / 0, hl());
  }
};
function Ov(e, t, n) {
  var r = new Bi();
  return r.restart(e, t, n), r;
}
function YA() {
  du(), ++uo;
  for (var e = Pi, t; e; )
    (t = zn - e._time) >= 0 && e._call.call(void 0, t), e = e._next;
  --uo;
}
function of() {
  zn = (Li = rr.now()) + rs, uo = Mo = 0;
  try {
    YA();
  } finally {
    uo = 0, KA(), zn = 0;
  }
}
function XA() {
  var e = rr.now(), t = e - Li;
  t > Tv && (rs -= t, Li = e);
}
function KA() {
  for (var e, t = Pi, n, r = 1 / 0; t; )
    t._call ? (r > t._time && (r = t._time), e = t, t = t._next) : (n = t._next, t._next = null, t = e ? e._next = n : Pi = n);
  Oo = e, hl(r);
}
function hl(e) {
  if (!uo) {
    Mo && (Mo = clearTimeout(Mo));
    var t = e - zn;
    t > 24 ? (e < 1 / 0 && (Mo = setTimeout(of, e - rr.now() - rs)), Eo && (Eo = clearInterval(Eo))) : (Eo || (Li = rr.now(), Eo = setInterval(XA, Tv)), uo = 1, Mv(of));
  }
}
function rf(e, t, n) {
  var r = new Bi();
  return t = t == null ? 0 : +t, r.restart((o) => {
    r.stop(), e(o + t);
  }, t, n), r;
}
var ZA = au("start", "end", "cancel", "interrupt"), JA = [], Av = 0, sf = 1, vl = 2, ri = 3, af = 4, gl = 5, ii = 6;
function is(e, t, n, r, o, i) {
  var s = e.__transition;
  if (!s) e.__transition = {};
  else if (n in s) return;
  QA(e, n, {
    name: t,
    index: r,
    // For context during callback.
    group: o,
    // For context during callback.
    on: ZA,
    tween: JA,
    time: i.time,
    delay: i.delay,
    duration: i.duration,
    ease: i.ease,
    timer: null,
    state: Av
  });
}
function fu(e, t) {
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
function QA(e, t, n) {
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
    }), n.state = vl, n.on.call("start", e, e.__data__, n.index, n.group), n.state === vl) {
      for (n.state = ri, o = new Array(p = n.tween.length), u = 0, d = -1; u < p; ++u)
        (h = n.tween[u].value.call(e, e.__data__, n.index, n.group)) && (o[++d] = h);
      o.length = d + 1;
    }
  }
  function a(c) {
    for (var u = c < n.duration ? n.ease.call(null, c / n.duration) : (n.timer.restart(l), n.state = gl, 1), d = -1, p = o.length; ++d < p; )
      o[d].call(e, u);
    n.state === gl && (n.on.call("end", e, e.__data__, n.index, n.group), l());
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
      o = r.state > vl && r.state < gl, r.state = ii, r.timer.stop(), r.on.call(o ? "interrupt" : "cancel", e, e.__data__, r.index, r.group), delete n[s];
    }
    i && delete e.__transition;
  }
}
function eR(e) {
  return this.each(function() {
    si(this, e);
  });
}
function tR(e, t) {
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
function nR(e, t, n) {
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
function oR(e, t) {
  var n = this._id;
  if (e += "", arguments.length < 2) {
    for (var r = Ot(this.node(), n).tween, o = 0, i = r.length, s; o < i; ++o)
      if ((s = r[o]).name === e)
        return s.value;
    return null;
  }
  return this.each((t == null ? tR : nR)(n, e, t));
}
function pu(e, t, n) {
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
  return (typeof t == "number" ? gn : t instanceof or ? ef : (n = or(t)) ? (t = n, ef) : BA)(e, t);
}
function rR(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function iR(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function sR(e, t, n) {
  var r, o = n + "", i;
  return function() {
    var s = this.getAttribute(e);
    return s === o ? null : s === r ? i : i = t(r = s, n);
  };
}
function aR(e, t, n) {
  var r, o = n + "", i;
  return function() {
    var s = this.getAttributeNS(e.space, e.local);
    return s === o ? null : s === r ? i : i = t(r = s, n);
  };
}
function lR(e, t, n) {
  var r, o, i;
  return function() {
    var s, a = n(this), l;
    return a == null ? void this.removeAttribute(e) : (s = this.getAttribute(e), l = a + "", s === l ? null : s === r && l === o ? i : (o = l, i = t(r = s, a)));
  };
}
function uR(e, t, n) {
  var r, o, i;
  return function() {
    var s, a = n(this), l;
    return a == null ? void this.removeAttributeNS(e.space, e.local) : (s = this.getAttributeNS(e.space, e.local), l = a + "", s === l ? null : s === r && l === o ? i : (o = l, i = t(r = s, a)));
  };
}
function cR(e, t) {
  var n = os(e), r = n === "transform" ? HA : Rv;
  return this.attrTween(e, typeof t == "function" ? (n.local ? uR : lR)(n, r, pu(this, "attr." + e, t)) : t == null ? (n.local ? iR : rR)(n) : (n.local ? aR : sR)(n, r, t));
}
function dR(e, t) {
  return function(n) {
    this.setAttribute(e, t.call(this, n));
  };
}
function fR(e, t) {
  return function(n) {
    this.setAttributeNS(e.space, e.local, t.call(this, n));
  };
}
function pR(e, t) {
  var n, r;
  function o() {
    var i = t.apply(this, arguments);
    return i !== r && (n = (r = i) && fR(e, i)), n;
  }
  return o._value = t, o;
}
function hR(e, t) {
  var n, r;
  function o() {
    var i = t.apply(this, arguments);
    return i !== r && (n = (r = i) && dR(e, i)), n;
  }
  return o._value = t, o;
}
function vR(e, t) {
  var n = "attr." + e;
  if (arguments.length < 2) return (n = this.tween(n)) && n._value;
  if (t == null) return this.tween(n, null);
  if (typeof t != "function") throw new Error();
  var r = os(e);
  return this.tween(n, (r.local ? pR : hR)(r, t));
}
function gR(e, t) {
  return function() {
    fu(this, e).delay = +t.apply(this, arguments);
  };
}
function mR(e, t) {
  return t = +t, function() {
    fu(this, e).delay = t;
  };
}
function yR(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? gR : mR)(t, e)) : Ot(this.node(), t).delay;
}
function wR(e, t) {
  return function() {
    jt(this, e).duration = +t.apply(this, arguments);
  };
}
function bR(e, t) {
  return t = +t, function() {
    jt(this, e).duration = t;
  };
}
function kR(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? wR : bR)(t, e)) : Ot(this.node(), t).duration;
}
function _R(e, t) {
  if (typeof t != "function") throw new Error();
  return function() {
    jt(this, e).ease = t;
  };
}
function $R(e) {
  var t = this._id;
  return arguments.length ? this.each(_R(t, e)) : Ot(this.node(), t).ease;
}
function ER(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    if (typeof n != "function") throw new Error();
    jt(this, e).ease = n;
  };
}
function xR(e) {
  if (typeof e != "function") throw new Error();
  return this.each(ER(this._id, e));
}
function SR(e) {
  typeof e != "function" && (e = hv(e));
  for (var t = this._groups, n = t.length, r = new Array(n), o = 0; o < n; ++o)
    for (var i = t[o], s = i.length, a = r[o] = [], l, c = 0; c < s; ++c)
      (l = i[c]) && e.call(l, l.__data__, c, i) && a.push(l);
  return new sn(r, this._parents, this._name, this._id);
}
function CR(e) {
  if (e._id !== this._id) throw new Error();
  for (var t = this._groups, n = e._groups, r = t.length, o = n.length, i = Math.min(r, o), s = new Array(r), a = 0; a < i; ++a)
    for (var l = t[a], c = n[a], u = l.length, d = s[a] = new Array(u), p, h = 0; h < u; ++h)
      (p = l[h] || c[h]) && (d[h] = p);
  for (; a < r; ++a)
    s[a] = t[a];
  return new sn(s, this._parents, this._name, this._id);
}
function NR(e) {
  return (e + "").trim().split(/^|\s+/).every(function(t) {
    var n = t.indexOf(".");
    return n >= 0 && (t = t.slice(0, n)), !t || t === "start";
  });
}
function IR(e, t, n) {
  var r, o, i = NR(t) ? fu : jt;
  return function() {
    var s = i(this, e), a = s.on;
    a !== r && (o = (r = a).copy()).on(t, n), s.on = o;
  };
}
function TR(e, t) {
  var n = this._id;
  return arguments.length < 2 ? Ot(this.node(), n).on.on(e) : this.each(IR(n, e, t));
}
function MR(e) {
  return function() {
    var t = this.parentNode;
    for (var n in this.__transition) if (+n !== e) return;
    t && t.removeChild(this);
  };
}
function OR() {
  return this.on("end.remove", MR(this._id));
}
function AR(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = lu(e));
  for (var r = this._groups, o = r.length, i = new Array(o), s = 0; s < o; ++s)
    for (var a = r[s], l = a.length, c = i[s] = new Array(l), u, d, p = 0; p < l; ++p)
      (u = a[p]) && (d = e.call(u, u.__data__, p, a)) && ("__data__" in u && (d.__data__ = u.__data__), c[p] = d, is(c[p], t, n, p, c, Ot(u, n)));
  return new sn(i, this._parents, t, n);
}
function RR(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = pv(e));
  for (var r = this._groups, o = r.length, i = [], s = [], a = 0; a < o; ++a)
    for (var l = r[a], c = l.length, u, d = 0; d < c; ++d)
      if (u = l[d]) {
        for (var p = e.call(u, u.__data__, d, l), h, w = Ot(u, n), b = 0, m = p.length; b < m; ++b)
          (h = p[b]) && is(h, t, n, b, p, w);
        i.push(p), s.push(u);
      }
  return new sn(i, s, t, n);
}
var DR = dr.prototype.constructor;
function PR() {
  return new DR(this._groups, this._parents);
}
function LR(e, t) {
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
function BR(e, t, n) {
  var r, o = n + "", i;
  return function() {
    var s = lo(this, e);
    return s === o ? null : s === r ? i : i = t(r = s, n);
  };
}
function VR(e, t, n) {
  var r, o, i;
  return function() {
    var s = lo(this, e), a = n(this), l = a + "";
    return a == null && (l = a = (this.style.removeProperty(e), lo(this, e))), s === l ? null : s === r && l === o ? i : (o = l, i = t(r = s, a));
  };
}
function FR(e, t) {
  var n, r, o, i = "style." + t, s = "end." + i, a;
  return function() {
    var l = jt(this, e), c = l.on, u = l.value[i] == null ? a || (a = Dv(t)) : void 0;
    (c !== n || o !== u) && (r = (n = c).copy()).on(s, o = u), l.on = r;
  };
}
function zR(e, t, n) {
  var r = (e += "") == "transform" ? zA : Rv;
  return t == null ? this.styleTween(e, LR(e, r)).on("end.style." + e, Dv(e)) : typeof t == "function" ? this.styleTween(e, VR(e, r, pu(this, "style." + e, t))).each(FR(this._id, e)) : this.styleTween(e, BR(e, r, t), n).on("end.style." + e, null);
}
function HR(e, t, n) {
  return function(r) {
    this.style.setProperty(e, t.call(this, r), n);
  };
}
function UR(e, t, n) {
  var r, o;
  function i() {
    var s = t.apply(this, arguments);
    return s !== o && (r = (o = s) && HR(e, s, n)), r;
  }
  return i._value = t, i;
}
function qR(e, t, n) {
  var r = "style." + (e += "");
  if (arguments.length < 2) return (r = this.tween(r)) && r._value;
  if (t == null) return this.tween(r, null);
  if (typeof t != "function") throw new Error();
  return this.tween(r, UR(e, t, n ?? ""));
}
function WR(e) {
  return function() {
    this.textContent = e;
  };
}
function jR(e) {
  return function() {
    var t = e(this);
    this.textContent = t ?? "";
  };
}
function GR(e) {
  return this.tween("text", typeof e == "function" ? jR(pu(this, "text", e)) : WR(e == null ? "" : e + ""));
}
function YR(e) {
  return function(t) {
    this.textContent = e.call(this, t);
  };
}
function XR(e) {
  var t, n;
  function r() {
    var o = e.apply(this, arguments);
    return o !== n && (t = (n = o) && YR(o)), t;
  }
  return r._value = e, r;
}
function KR(e) {
  var t = "text";
  if (arguments.length < 1) return (t = this.tween(t)) && t._value;
  if (e == null) return this.tween(t, null);
  if (typeof e != "function") throw new Error();
  return this.tween(t, XR(e));
}
function ZR() {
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
function JR() {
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
var QR = 0;
function sn(e, t, n, r) {
  this._groups = e, this._parents = t, this._name = n, this._id = r;
}
function Pv() {
  return ++QR;
}
var Xt = dr.prototype;
sn.prototype = {
  constructor: sn,
  select: AR,
  selectAll: RR,
  selectChild: Xt.selectChild,
  selectChildren: Xt.selectChildren,
  filter: SR,
  merge: CR,
  selection: PR,
  transition: ZR,
  call: Xt.call,
  nodes: Xt.nodes,
  node: Xt.node,
  size: Xt.size,
  empty: Xt.empty,
  each: Xt.each,
  on: TR,
  attr: cR,
  attrTween: vR,
  style: zR,
  styleTween: qR,
  text: GR,
  textTween: KR,
  remove: OR,
  tween: oR,
  delay: yR,
  duration: kR,
  ease: $R,
  easeVarying: xR,
  end: JR,
  [Symbol.iterator]: Xt[Symbol.iterator]
};
function eD(e) {
  return ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
}
var tD = {
  time: null,
  // Set on use.
  delay: 0,
  duration: 250,
  ease: eD
};
function nD(e, t) {
  for (var n; !(n = e.__transition) || !(n = n[t]); )
    if (!(e = e.parentNode))
      throw new Error(`transition ${t} not found`);
  return n;
}
function oD(e) {
  var t, n;
  e instanceof sn ? (t = e._id, e = e._name) : (t = Pv(), (n = tD).time = du(), e = e == null ? null : e + "");
  for (var r = this._groups, o = r.length, i = 0; i < o; ++i)
    for (var s = r[i], a = s.length, l, c = 0; c < a; ++c)
      (l = s[c]) && is(l, e, t, c, s, n || nD(l, t));
  return new sn(r, this._parents, e, t);
}
dr.prototype.interrupt = eR;
dr.prototype.transition = oD;
const qr = (e) => () => e;
function rD(e, {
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
var hu = new Qt(1, 0, 0);
Qt.prototype;
function Ta(e) {
  e.stopImmediatePropagation();
}
function xo(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function iD(e) {
  return (!e.ctrlKey || e.type === "wheel") && !e.button;
}
function sD() {
  var e = this;
  return e instanceof SVGElement ? (e = e.ownerSVGElement || e, e.hasAttribute("viewBox") ? (e = e.viewBox.baseVal, [[e.x, e.y], [e.x + e.width, e.y + e.height]]) : [[0, 0], [e.width.baseVal.value, e.height.baseVal.value]]) : [[0, 0], [e.clientWidth, e.clientHeight]];
}
function lf() {
  return this.__zoom || hu;
}
function aD(e) {
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * (e.ctrlKey ? 10 : 1);
}
function lD() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function uD(e, t, n) {
  var r = e.invertX(t[0][0]) - n[0][0], o = e.invertX(t[1][0]) - n[1][0], i = e.invertY(t[0][1]) - n[0][1], s = e.invertY(t[1][1]) - n[1][1];
  return e.translate(
    o > r ? (r + o) / 2 : Math.min(0, r) || Math.max(0, o),
    s > i ? (i + s) / 2 : Math.min(0, i) || Math.max(0, s)
  );
}
function cD() {
  var e = iD, t = sD, n = uD, r = aD, o = lD, i = [0, 1 / 0], s = [[-1 / 0, -1 / 0], [1 / 0, 1 / 0]], a = 250, l = jA, c = au("start", "zoom", "end"), u, d, p, h = 500, w = 150, b = 0, m = 10;
  function $(_) {
    _.property("__zoom", lf).on("wheel.zoom", O, { passive: !1 }).on("mousedown.zoom", A).on("dblclick.zoom", R).filter(o).on("touchstart.zoom", D).on("touchmove.zoom", T).on("touchend.zoom touchcancel.zoom", H).style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  $.transform = function(_, I, S, L) {
    var V = _.selection ? _.selection() : _;
    V.property("__zoom", lf), _ !== V ? x(_, I, S, L) : V.interrupt().each(function() {
      k(this, arguments).event(L).start().zoom(null, typeof I == "function" ? I.apply(this, arguments) : I).end();
    });
  }, $.scaleBy = function(_, I, S, L) {
    $.scaleTo(_, function() {
      var V = this.__zoom.k, q = typeof I == "function" ? I.apply(this, arguments) : I;
      return V * q;
    }, S, L);
  }, $.scaleTo = function(_, I, S, L) {
    $.transform(_, function() {
      var V = t.apply(this, arguments), q = this.__zoom, J = S == null ? g(V) : typeof S == "function" ? S.apply(this, arguments) : S, ie = q.invert(J), fe = typeof I == "function" ? I.apply(this, arguments) : I;
      return n(E(C(q, fe), J, ie), V, s);
    }, S, L);
  }, $.translateBy = function(_, I, S, L) {
    $.transform(_, function() {
      return n(this.__zoom.translate(
        typeof I == "function" ? I.apply(this, arguments) : I,
        typeof S == "function" ? S.apply(this, arguments) : S
      ), t.apply(this, arguments), s);
    }, null, L);
  }, $.translateTo = function(_, I, S, L, V) {
    $.transform(_, function() {
      var q = t.apply(this, arguments), J = this.__zoom, ie = L == null ? g(q) : typeof L == "function" ? L.apply(this, arguments) : L;
      return n(hu.translate(ie[0], ie[1]).scale(J.k).translate(
        typeof I == "function" ? -I.apply(this, arguments) : -I,
        typeof S == "function" ? -S.apply(this, arguments) : -S
      ), q, s);
    }, L, V);
  };
  function C(_, I) {
    return I = Math.max(i[0], Math.min(i[1], I)), I === _.k ? _ : new Qt(I, _.x, _.y);
  }
  function E(_, I, S) {
    var L = I[0] - S[0] * _.k, V = I[1] - S[1] * _.k;
    return L === _.x && V === _.y ? _ : new Qt(_.k, L, V);
  }
  function g(_) {
    return [(+_[0][0] + +_[1][0]) / 2, (+_[0][1] + +_[1][1]) / 2];
  }
  function x(_, I, S, L) {
    _.on("start.zoom", function() {
      k(this, arguments).event(L).start();
    }).on("interrupt.zoom end.zoom", function() {
      k(this, arguments).event(L).end();
    }).tween("zoom", function() {
      var V = this, q = arguments, J = k(V, q).event(L), ie = t.apply(V, q), fe = S == null ? g(ie) : typeof S == "function" ? S.apply(V, q) : S, Z = Math.max(ie[1][0] - ie[0][0], ie[1][1] - ie[0][1]), ee = V.__zoom, te = typeof I == "function" ? I.apply(V, q) : I, Y = l(ee.invert(fe).concat(Z / ee.k), te.invert(fe).concat(Z / te.k));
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
  function k(_, I, S) {
    return !S && _.__zooming || new B(_, I);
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
        new rD(_, {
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
    var S = k(this, I).event(_), L = this.__zoom, V = Math.max(i[0], Math.min(i[1], L.k * Math.pow(2, r.apply(this, arguments)))), q = hn(_);
    if (S.wheel)
      (S.mouse[0][0] !== q[0] || S.mouse[0][1] !== q[1]) && (S.mouse[1] = L.invert(S.mouse[0] = q)), clearTimeout(S.wheel);
    else {
      if (L.k === V) return;
      S.mouse = [q, L.invert(q)], si(this), S.start();
    }
    xo(_), S.wheel = setTimeout(J, w), S.zoom("mouse", n(E(C(L, V), S.mouse[0], S.mouse[1]), S.extent, s));
    function J() {
      S.wheel = null, S.end();
    }
  }
  function A(_, ...I) {
    if (p || !e.apply(this, arguments)) return;
    var S = _.currentTarget, L = k(this, I, !0).event(_), V = wn(_.view).on("mousemove.zoom", fe, !0).on("mouseup.zoom", Z, !0), q = hn(_, S), J = _.clientX, ie = _.clientY;
    wA(_.view), Ta(_), L.mouse = [q, this.__zoom.invert(q)], si(this), L.start();
    function fe(ee) {
      if (xo(ee), !L.moved) {
        var te = ee.clientX - J, Y = ee.clientY - ie;
        L.moved = te * te + Y * Y > b;
      }
      L.event(ee).zoom("mouse", n(E(L.that.__zoom, L.mouse[0] = hn(ee, S), L.mouse[1]), L.extent, s));
    }
    function Z(ee) {
      V.on("mousemove.zoom mouseup.zoom", null), bA(ee.view, L.moved), xo(ee), L.event(ee).end();
    }
  }
  function R(_, ...I) {
    if (e.apply(this, arguments)) {
      var S = this.__zoom, L = hn(_.changedTouches ? _.changedTouches[0] : _, this), V = S.invert(L), q = S.k * (_.shiftKey ? 0.5 : 2), J = n(E(C(S, q), L, V), t.apply(this, I), s);
      xo(_), a > 0 ? wn(this).transition().duration(a).call(x, J, L, _) : wn(this).call($.transform, J, L, _);
    }
  }
  function D(_, ...I) {
    if (e.apply(this, arguments)) {
      var S = _.touches, L = S.length, V = k(this, I, _.changedTouches.length === L).event(_), q, J, ie, fe;
      for (Ta(_), J = 0; J < L; ++J)
        ie = S[J], fe = hn(ie, this), fe = [fe, this.__zoom.invert(fe), ie.identifier], V.touch0 ? !V.touch1 && V.touch0[2] !== fe[2] && (V.touch1 = fe, V.taps = 0) : (V.touch0 = fe, q = !0, V.taps = 1 + !!u);
      u && (u = clearTimeout(u)), q && (V.taps < 2 && (d = fe[0], u = setTimeout(function() {
        u = null;
      }, h)), si(this), V.start());
    }
  }
  function T(_, ...I) {
    if (this.__zooming) {
      var S = k(this, I).event(_), L = _.changedTouches, V = L.length, q, J, ie, fe;
      for (xo(_), q = 0; q < V; ++q)
        J = L[q], ie = hn(J, this), S.touch0 && S.touch0[2] === J.identifier ? S.touch0[0] = ie : S.touch1 && S.touch1[2] === J.identifier && (S.touch1[0] = ie);
      if (J = S.that.__zoom, S.touch1) {
        var Z = S.touch0[0], ee = S.touch0[1], te = S.touch1[0], Y = S.touch1[1], G = (G = te[0] - Z[0]) * G + (G = te[1] - Z[1]) * G, U = (U = Y[0] - ee[0]) * U + (U = Y[1] - ee[1]) * U;
        J = C(J, Math.sqrt(G / U)), ie = [(Z[0] + te[0]) / 2, (Z[1] + te[1]) / 2], fe = [(ee[0] + Y[0]) / 2, (ee[1] + Y[1]) / 2];
      } else if (S.touch0) ie = S.touch0[0], fe = S.touch0[1];
      else return;
      S.zoom("touch", n(E(J, ie, fe), S.extent, s));
    }
  }
  function H(_, ...I) {
    if (this.__zooming) {
      var S = k(this, I).event(_), L = _.changedTouches, V = L.length, q, J;
      for (Ta(_), p && clearTimeout(p), p = setTimeout(function() {
        p = null;
      }, h), q = 0; q < V; ++q)
        J = L[q], S.touch0 && S.touch0[2] === J.identifier ? delete S.touch0 : S.touch1 && S.touch1[2] === J.identifier && delete S.touch1;
      if (S.touch1 && !S.touch0 && (S.touch0 = S.touch1, delete S.touch1), S.touch0) S.touch0[1] = this.__zoom.invert(S.touch0[0]);
      else if (S.end(), S.taps === 2 && (J = hn(J, this), Math.hypot(d[0] - J[0], d[1] - J[1]) < m)) {
        var ie = wn(this).on("dblclick.zoom");
        ie && ie.apply(this, arguments);
      }
    }
  }
  return $.wheelDelta = function(_) {
    return arguments.length ? (r = typeof _ == "function" ? _ : qr(+_), $) : r;
  }, $.filter = function(_) {
    return arguments.length ? (e = typeof _ == "function" ? _ : qr(!!_), $) : e;
  }, $.touchable = function(_) {
    return arguments.length ? (o = typeof _ == "function" ? _ : qr(!!_), $) : o;
  }, $.extent = function(_) {
    return arguments.length ? (t = typeof _ == "function" ? _ : qr([[+_[0][0], +_[0][1]], [+_[1][0], +_[1][1]]]), $) : t;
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
const Lv = Symbol("MiniMapSlots"), dD = ["id", "x", "y", "rx", "ry", "width", "height", "fill", "stroke", "stroke-width", "shape-rendering"], fD = {
  name: "MiniMapNode",
  compatConfig: { MODE: 3 },
  inheritAttrs: !1
}, pD = /* @__PURE__ */ Se({
  ...fD,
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
    const n = e, r = qt(Lv), o = ml(), i = De(() => o.style ?? {});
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
    return (d, p) => !d.hidden && d.dimensions.width !== 0 && d.dimensions.height !== 0 ? (y(), N(de, { key: 0 }, [
      f(r)[`node-${n.type}`] ? (y(), ce(yn(f(r)[`node-${n.type}`]), hy(Lo({ key: 0 }, { ...n, ...d.$attrs })), null, 16)) : (y(), N("rect", Lo({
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
      }), null, 16, dD))
    ], 64)) : K("", !0);
  }
}), hD = ["width", "height", "viewBox", "aria-labelledby"], vD = ["id"], gD = ["d", "fill", "stroke", "stroke-width"], mD = {
  name: "MiniMap",
  compatConfig: { MODE: 3 }
}, yD = /* @__PURE__ */ Se({
  ...mD,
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
    const n = $f(), r = ml(), o = 200, i = 150, { id: s, edges: a, viewport: l, translateExtent: c, dimensions: u, emits: d, d3Selection: p, d3Zoom: h, getNodesInitialized: w } = He(), b = X();
    tn(Lv, n);
    const m = De(() => {
      var V;
      return e.width ?? ((V = r.style) == null ? void 0 : V.width) ?? o;
    }), $ = De(() => {
      var V;
      return e.height ?? ((V = r.style) == null ? void 0 : V.height) ?? i;
    }), C = typeof window > "u" || window.chrome ? "crispEdges" : "geometricPrecision", E = j(() => typeof e.nodeColor == "string" ? () => e.nodeColor : e.nodeColor), g = j(
      () => typeof e.nodeStrokeColor == "string" ? () => e.nodeStrokeColor : e.nodeStrokeColor
    ), x = j(
      () => typeof e.nodeClassName == "string" ? () => e.nodeClassName : typeof e.nodeClassName == "function" ? e.nodeClassName : () => ""
    ), k = j(() => Hl(w.value.filter((V) => !V.hidden))), B = j(() => ({
      x: -l.value.x / l.value.zoom,
      y: -l.value.y / l.value.zoom,
      width: u.value.width / l.value.zoom,
      height: u.value.height / l.value.zoom
    })), O = j(
      () => w.value && w.value.length ? PE(k.value, B.value) : B.value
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
            const ee = Z.sourceEvent.ctrlKey && Xo() ? 10 : 1, te = -Z.sourceEvent.deltaY * (Z.sourceEvent.deltaMode === 1 ? 0.05 : Z.sourceEvent.deltaMode ? 1 : 2e-3) * e.zoomStep, Y = l.value.zoom * 2 ** (te * ee);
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
            ], G = hu.translate(te.x, te.y).scale(l.value.zoom), U = h.value.constrain()(G, Y, c.value);
            h.value.transform(p.value, U);
          }, fe = cD().wheelDelta((Z) => Ga(Z) * (e.zoomStep / 10)).on("zoom", e.pannable ? ie : () => {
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
    function S(V, q) {
      const J = { event: V, node: q, connectedEdges: In([q], a.value) };
      d.miniMapNodeMouseMove(J), t("nodeMousemove", J);
    }
    function L(V, q) {
      const J = { event: V, node: q, connectedEdges: In([q], a.value) };
      d.miniMapNodeMouseLeave(J), t("nodeMouseleave", J);
    }
    return (V, q) => (y(), ce(f(oh), {
      position: V.position,
      class: Ee(["vue-flow__minimap", { pannable: V.pannable, zoomable: V.zoomable }])
    }, {
      default: se(() => [
        (y(), N("svg", {
          ref_key: "el",
          ref: b,
          width: m.value,
          height: $.value,
          viewBox: [R.value.x, R.value.y, R.value.width, R.value.height].join(" "),
          role: "img",
          "aria-labelledby": `vue-flow__minimap-${f(s)}`,
          onClick: T
        }, [
          V.ariaLabel ? (y(), N("title", {
            key: 0,
            id: `vue-flow__minimap-${f(s)}`
          }, W(V.ariaLabel), 9, vD)) : K("", !0),
          (y(!0), N(de, null, Te(f(w), (J) => (y(), ce(pD, {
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
            "shape-rendering": f(C),
            type: J.type,
            hidden: J.hidden,
            onClick: (ie) => H(ie, J),
            onDblclick: (ie) => _(ie, J),
            onMouseenter: (ie) => I(ie, J),
            onMousemove: (ie) => S(ie, J),
            onMouseleave: (ie) => L(ie, J)
          }, null, 8, ["id", "position", "dimensions", "selected", "dragging", "style", "class", "color", "border-radius", "stroke-color", "stroke-width", "shape-rendering", "type", "hidden", "onClick", "onDblclick", "onMouseenter", "onMousemove", "onMouseleave"]))), 128)),
          v("path", {
            class: "vue-flow__minimap-mask",
            d: D.value,
            fill: V.maskColor,
            stroke: V.maskStrokeColor,
            "stroke-width": V.maskStrokeWidth,
            "fill-rule": "evenodd"
          }, null, 8, gD)
        ], 8, hD))
      ]),
      _: 1
    }, 8, ["position", "class"]));
  }
}), wD = {
  id: "workflow-step-palette",
  class: "wf-palette"
}, bD = { class: "wf-palette-scroll" }, kD = {
  key: 0,
  class: "wf-palette-loading"
}, _D = ["id"], $D = { class: "wf-palette-ico wf-palette-ico--note" }, ED = { class: "wf-palette-ico wf-palette-ico--note" }, xD = { class: "wf-palette-count" }, SD = ["id"], CD = { class: "wf-palette-count" }, ND = { class: "wf-palette-item-body" }, ID = { class: "wf-palette-item-t" }, TD = {
  key: 0,
  class: "wf-palette-item-s"
}, MD = /* @__PURE__ */ Se({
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
    const l = j(() => XT(n.items, o.value, ky));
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
    function w(E, g) {
      const x = p(E, g), k = new Set(d.value);
      k.has(x) ? k.delete(x) : k.add(x), d.value = k;
    }
    function b(E) {
      if (E.items.length < WT)
        return E.items.map((x) => ({ kind: "item", key: x.paletteId, item: x }));
      const g = [];
      for (const x of GT(E.items)) {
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
    function C(E) {
      E.dataTransfer && (E.dataTransfer.setData("application/wf-item", "frame:new"), E.dataTransfer.effectAllowed = "copy");
    }
    return (E, g) => (y(), N("div", wD, [
      F(f(Pf), { class: "wf-palette-search" }, {
        default: se(() => [
          F(f(Lf), null, {
            default: se(() => [
              F(f(re), {
                icon: "tabler:search",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }),
          F(f(at), {
            modelValue: o.value,
            "onUpdate:modelValue": g[0] || (g[0] = (x) => o.value = x),
            type: "text",
            placeholder: "Search steps  (⌘K)",
            "aria-label": "Search steps"
          }, null, 8, ["modelValue"])
        ]),
        _: 1
      }),
      v("div", bD, [
        e.loading ? (y(), N("div", kD, [
          F(f(It), {
            class: "wf-status-spinner",
            "stroke-width": "4",
            "aria-label": "Loading catalog"
          }),
          g[3] || (g[3] = v("span", null, "Loading the catalog…", -1))
        ])) : K("", !0),
        (y(!0), N(de, null, Te(e.loading ? [] : l.value, (x) => (y(), N("div", {
          key: x.cat,
          class: "wf-palette-group"
        }, [
          x.cat === "Notes" ? (y(), N(de, { key: 0 }, [
            F(f(be), {
              class: "wf-palette-cat",
              severity: "secondary",
              text: "",
              "aria-expanded": a(x.cat),
              "aria-controls": u(x.cat),
              onClick: (k) => c(x.cat)
            }, {
              default: se(() => [
                F(f(re), {
                  icon: a(x.cat) ? "tabler:chevron-down" : "tabler:chevron-right",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                g[4] || (g[4] = v("span", null, "Notes", -1))
              ]),
              _: 2
            }, 1032, ["aria-expanded", "aria-controls", "onClick"]),
            a(x.cat) ? (y(), N("div", {
              key: 0,
              id: u(x.cat)
            }, [
              F(f(be), {
                class: "wf-palette-item",
                severity: "secondary",
                text: "",
                draggable: "true",
                onClick: g[1] || (g[1] = (k) => r("place-note")),
                onDragstart: $
              }, {
                default: se(() => [
                  v("span", $D, [
                    F(f(re), {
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
              a(x.cat) ? (y(), ce(f(be), {
                key: 0,
                class: "wf-palette-item",
                severity: "secondary",
                text: "",
                draggable: "true",
                onClick: g[2] || (g[2] = (k) => r("place-frame")),
                onDragstart: C
              }, {
                default: se(() => [
                  v("span", ED, [
                    F(f(re), {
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
            ], 8, _D)) : K("", !0)
          ], 64)) : (y(), N(de, { key: 1 }, [
            F(f(be), {
              class: "wf-palette-cat",
              severity: "secondary",
              text: "",
              "aria-expanded": a(x.cat),
              "aria-controls": u(x.cat),
              onClick: (k) => c(x.cat)
            }, {
              default: se(() => [
                F(f(re), {
                  icon: a(x.cat) ? "tabler:chevron-down" : "tabler:chevron-right",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                v("span", null, W(x.cat), 1),
                v("span", xD, W(x.items.length), 1)
              ]),
              _: 2
            }, 1032, ["aria-expanded", "aria-controls", "onClick"]),
            a(x.cat) ? (y(), N("div", {
              key: 0,
              id: u(x.cat)
            }, [
              (y(!0), N(de, null, Te(b(x), (k) => (y(), N(de, {
                key: k.key
              }, [
                k.kind === "sub" ? (y(), ce(f(be), {
                  key: 0,
                  class: "wf-palette-subcat",
                  severity: "secondary",
                  text: "",
                  "aria-expanded": k.open,
                  onClick: (B) => w(x.cat, k.module)
                }, {
                  default: se(() => [
                    F(f(re), {
                      icon: k.open ? "tabler:chevron-down" : "tabler:chevron-right",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"]),
                    v("span", null, W(k.module), 1),
                    v("span", CD, W(k.count), 1)
                  ]),
                  _: 2
                }, 1032, ["aria-expanded", "onClick"])) : (y(), ce(f(be), {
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
                      F(f(re), {
                        icon: k.item.icon,
                        "aria-hidden": "true"
                      }, null, 8, ["icon"])
                    ], 2),
                    v("span", ND, [
                      v("span", ID, W(k.item.title), 1),
                      k.item.subtitle ? (y(), N("span", TD, W(k.item.subtitle), 1)) : K("", !0)
                    ])
                  ]),
                  _: 2
                }, 1032, ["onClick", "onDragstart"]))
              ], 64))), 128))
            ], 8, SD)) : K("", !0)
          ], 64))
        ]))), 128)),
        e.errors.length ? (y(), ce(f(Xe), {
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
function OD(e) {
  return `flow-run-${(e || "run").replace(/[^a-zA-Z0-9._-]+/g, "-").replace(/^-|-$/g, "") || "run"}.redacted.json`;
}
const AD = {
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
function RD(e, t = []) {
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
    let a = AD[o.type] || "Activity recorded";
    if (o.type === "node.updated") {
      const l = typeof s.status == "string" ? s.status : "", c = qy(l);
      a = l === "waiting" ? "Waiting" : c === "idle" ? "Updated" : c.charAt(0).toUpperCase() + c.slice(1);
    }
    if (o.type === "flow.failed") {
      const l = Sl({ status: "failed", error: typeof s.error == "string" ? s.error : void 0 });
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
const DD = {
  class: "wf-run-timeline",
  "aria-label": "Run timeline"
}, PD = { class: "wf-run-section-h" }, LD = {
  key: 0,
  class: "wf-panel-note"
}, BD = {
  key: 2,
  class: "wf-panel-hint"
}, VD = {
  key: 3,
  class: "wf-timeline-list"
}, FD = { class: "wf-timeline-head" }, zD = { class: "wf-timeline-type" }, HD = { class: "wf-timeline-when" }, UD = { class: "wf-timeline-outcome" }, qD = /* @__PURE__ */ Se({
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
        const l = a ? 0 : i.value?.next_offset ?? 0, c = await Zy(t.workflowId, t.runId, 100, l);
        !a && i.value && (c.events = [...i.value.events, ...c.events]), i.value = c;
      } catch (l) {
        o.value = We(l, "Couldn’t load this run’s timeline. Try again.");
      } finally {
        n.value = !1, r.value = !1;
      }
    }
    return Ne(() => [t.workflowId, t.runId], () => {
      s();
    }), Ye(() => {
      s();
    }), (a, l) => (y(), N("section", DD, [
      v("div", PD, [
        F(f(re), {
          icon: "tabler:timeline-event",
          "aria-hidden": "true"
        }),
        l[2] || (l[2] = v("span", null, "Timeline", -1))
      ]),
      l[5] || (l[5] = v("p", { class: "wf-panel-hint" }, "Steps and outcomes recorded for this run.", -1)),
      n.value ? (y(), N("div", LD, [
        F(f(It), {
          class: "wf-status-spinner",
          "stroke-width": "4",
          "aria-label": "Loading timeline"
        }),
        l[3] || (l[3] = v("span", null, "Loading timeline…", -1))
      ])) : o.value ? (y(), ce(f(Xe), {
        key: 1,
        severity: "error",
        closable: !1
      }, {
        default: se(() => [
          ge(W(o.value) + " ", 1),
          F(f(be), {
            label: "Try again",
            link: "",
            size: "small",
            onClick: l[0] || (l[0] = (c) => s())
          })
        ]),
        _: 1
      })) : i.value?.events.length ? (y(), N("ol", VD, [
        (y(!0), N(de, null, Te(f(RD)(i.value.events, e.nodeHeaders), (c) => (y(), N("li", {
          key: c.key,
          class: "wf-timeline-event"
        }, [
          v("div", FD, [
            v("span", zD, W(c.title), 1)
          ]),
          v("span", HD, W(f(nn)(c.occurredAt)), 1),
          v("p", UD, W(c.outcome), 1)
        ]))), 128))
      ])) : (y(), N("p", BD, "No activity was recorded for this run.")),
      i.value?.next_offset != null ? (y(), ce(f(be), {
        key: 4,
        severity: "secondary",
        outlined: "",
        disabled: r.value,
        loading: r.value,
        onClick: l[1] || (l[1] = (c) => s(!1))
      }, {
        default: se(() => [
          r.value ? K("", !0) : (y(), ce(f(re), {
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
}), WD = { class: "wf-panel wf-panel--run" }, jD = { class: "wf-panel-hdr wf-panel-hdr--run" }, GD = { class: "wf-panel-how" }, YD = { key: 0 }, XD = { class: "wf-run-actions" }, KD = { class: "wf-run-actions" }, ZD = {
  key: 2,
  class: "wf-panel-hint wf-run-select-hint"
}, JD = { class: "wf-panel-label" }, QD = {
  key: 0,
  class: "wf-run-status"
}, e3 = {
  key: 0,
  class: "wf-run-timing"
}, t3 = {
  key: 1,
  class: "wf-panel-note"
}, n3 = {
  key: 0,
  class: "wf-run-fail"
}, o3 = { class: "wf-run-fail-h" }, r3 = {
  key: 0,
  class: "wf-run-fail-code"
}, i3 = {
  key: 1,
  class: "wf-run-fail-note"
}, s3 = {
  key: 1,
  class: "wf-pin-bar"
}, a3 = { class: "wf-pin-bar-txt" }, l3 = { key: 0 }, u3 = {
  key: 5,
  class: "wf-run-trace"
}, c3 = { class: "wf-run-section-h" }, d3 = { class: "wf-panel-hint" }, f3 = {
  class: "wf-run-tool-list",
  "aria-label": "Tools called"
}, p3 = { key: 0 }, h3 = {
  key: 1,
  class: "wf-run-tool-id"
}, v3 = {
  key: 6,
  class: "wf-panel-hint"
}, uf = /* @__PURE__ */ Se({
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
    async function w(H, _) {
      const I = [...new Set(H.flatMap((S) => S.toolCalls.map(d).filter(Boolean)))];
      if (I.length)
        try {
          const { data: S } = await fo.get(`/api/v1/agents/tools?ids=${encodeURIComponent(I.join(","))}`);
          if (_ !== l) return;
          const L = {}, V = Array.isArray(S?.tools) ? S.tools : [];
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
          const I = await Ff(n.workflowId, n.run.run_id, _.id), S = Wy(I, {
            failed: n.nodeStatus === "failed",
            runError: n.run.error
          });
          if (H !== l) return;
          i.value = S, w(S.agentActions, H);
        } catch {
          s.value = "Couldn’t load this step’s data.";
        } finally {
          o.value = !1;
        }
      }
    }
    Ne(() => [n.run.run_id, n.node?.id, n.nodeStatus], b, { immediate: !0 }), Ye(() => {
      Fi("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
      });
    });
    const m = j(() => Ze(n.node?.title, n.node?.ref) || "Step"), $ = j(() => {
      const H = i.value?.timing.durationMs;
      return H != null ? Cl(H) : "";
    }), C = j(() => {
      const H = i.value?.output;
      return H ?? (n.node?.kind === "finish" ? n.run.output ?? null : null);
    }), E = j(() => {
      const H = i.value;
      return !!H && (H.input != null || C.value != null || H.error != null || H.agentActions.length > 0);
    }), g = j(() => {
      const H = n.run.step_data_retention_days, _ = Date.parse(n.run.finished_at ?? "");
      return H != null && Number.isFinite(_) && Date.now() - _ > H * 864e5;
    }), x = j(() => {
      const H = i.value;
      return H ? H.dataUnavailable || g.value && !E.value : !1;
    }), k = j(() => C.value != null), B = j(() => Ao(n.run.flow_ref?.version ?? 0)), O = X("overview"), A = X(!1), R = X("");
    function D(H) {
      const _ = xl(H);
      return _ === "ok" ? "success" : _ === "error" ? "danger" : "info";
    }
    async function T() {
      if (!A.value) {
        A.value = !0, R.value = "";
        try {
          Ui(OD(n.run.run_id), await Jy(n.workflowId, n.run.run_id));
        } catch {
          R.value = "Couldn’t download the run details. Try again.";
        } finally {
          A.value = !1;
        }
      }
    }
    return (H, _) => (y(), N("aside", WD, [
      F(f(be), {
        class: "wf-panel-close",
        text: "",
        rounded: "",
        severity: "secondary",
        title: "Close inspector",
        "aria-label": "Close inspector",
        onClick: _[0] || (_[0] = (I) => r("close"))
      }, {
        default: se(() => [
          F(f(re), {
            icon: "tabler:x",
            "aria-hidden": "true"
          })
        ]),
        _: 1
      }),
      v("div", jD, [
        F(f(re), {
          icon: "tabler:history",
          "aria-hidden": "true"
        }),
        _[5] || (_[5] = v("span", { class: "wf-panel-hdr-kind" }, "Viewing run", -1))
      ]),
      v("p", GD, [
        F(f(kt), {
          class: "wf-run-status-tag",
          severity: D(f(oo)(e.run)),
          value: f(no)(f(oo)(e.run))
        }, null, 8, ["severity", "value"]),
        F(f(kt), {
          class: "wf-run-version-tag",
          severity: B.value.kind === "published" ? "secondary" : "warn",
          value: B.value.label,
          title: B.value.title
        }, null, 8, ["severity", "value", "title"]),
        v("span", null, [
          ge(" Run " + W(f(ui)(e.run.run_id)) + " · started " + W(f(nn)(e.run.started_at)), 1),
          e.run.finished_at ? (y(), N("span", YD, " · finished " + W(f(nn)(e.run.finished_at)), 1)) : K("", !0),
          _[6] || (_[6] = ge(". Read-only — nothing here can be edited.", -1))
        ])
      ]),
      v("div", XD, [
        F(f(be), {
          severity: "secondary",
          outlined: "",
          onClick: _[1] || (_[1] = (I) => r("rerun"))
        }, {
          default: se(() => [
            F(f(re), {
              icon: "tabler:refresh",
              "aria-hidden": "true"
            }),
            _[7] || (_[7] = v("span", null, "Re-run with same input", -1))
          ]),
          _: 1
        }),
        F(f(be), {
          severity: "secondary",
          outlined: "",
          onClick: _[2] || (_[2] = (I) => r("exit-run"))
        }, {
          default: se(() => [
            F(f(re), {
              icon: "tabler:pencil",
              "aria-hidden": "true"
            }),
            _[8] || (_[8] = v("span", null, "Back to editing", -1))
          ]),
          _: 1
        })
      ]),
      v("div", KD, [
        F(f(be), {
          severity: "secondary",
          outlined: "",
          disabled: A.value,
          loading: A.value,
          onClick: T
        }, {
          default: se(() => [
            A.value ? K("", !0) : (y(), ce(f(re), {
              key: 0,
              icon: "tabler:download",
              "aria-hidden": "true"
            })),
            _[9] || (_[9] = v("span", null, "Download run details", -1))
          ]),
          _: 1
        }, 8, ["disabled", "loading"])
      ]),
      R.value ? (y(), ce(f(Xe), {
        key: 0,
        severity: "error",
        closable: !1
      }, {
        default: se(() => [
          ge(W(R.value), 1)
        ]),
        _: 1
      })) : K("", !0),
      F(f(sw), {
        value: O.value,
        "onUpdate:value": _[3] || (_[3] = (I) => O.value = I),
        class: "wf-run-tabs"
      }, {
        default: se(() => [
          F(f(iw), { "aria-label": "Run inspector sections" }, {
            default: se(() => [
              F(f(Lu), { value: "overview" }, {
                default: se(() => [..._[10] || (_[10] = [
                  ge("Overview", -1)
                ])]),
                _: 1
              }),
              F(f(Lu), { value: "timeline" }, {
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
      O.value === "timeline" ? (y(), ce(qD, {
        key: 1,
        "workflow-id": e.workflowId,
        "run-id": e.run.run_id,
        "node-headers": e.nodeHeaders
      }, null, 8, ["workflow-id", "run-id", "node-headers"])) : e.node ? (y(), N(de, { key: 3 }, [
        v("div", JD, W(m.value), 1),
        e.nodeStatus ? (y(), N("p", QD, [
          F(f(kt), {
            class: "wf-run-status-tag",
            severity: D(e.nodeStatus),
            value: f(no)(e.nodeStatus)
          }, null, 8, ["severity", "value"]),
          $.value ? (y(), N("span", e3, [
            F(f(re), {
              icon: "tabler:clock",
              "aria-hidden": "true"
            }),
            ge(W($.value), 1)
          ])) : K("", !0)
        ])) : K("", !0),
        o.value ? (y(), N("div", t3, [
          F(f(It), {
            class: "wf-status-spinner",
            "stroke-width": "4",
            "aria-label": "Loading step data"
          }),
          _[12] || (_[12] = v("span", null, "Loading this step’s data…", -1))
        ])) : s.value ? (y(), ce(f(Xe), {
          key: 2,
          severity: "error",
          closable: !1
        }, {
          default: se(() => [
            ge(W(s.value), 1)
          ]),
          _: 1
        })) : i.value ? (y(), N(de, { key: 3 }, [
          i.value.error ? (y(), N("div", n3, [
            v("div", o3, [
              F(f(re), {
                icon: "tabler:alert-triangle",
                "aria-hidden": "true"
              }),
              v("span", null, W(i.value.error.message), 1)
            ]),
            i.value.error.code ? (y(), N("span", r3, W(i.value.error.code), 1)) : K("", !0),
            i.value.error.hasDetail ? i.value.error.detail != null ? (y(), ce(bo, {
              key: 2,
              value: i.value.error.detail,
              label: "Error detail",
              icon: "tabler:alert-triangle",
              open: !1
            }, null, 8, ["value"])) : K("", !0) : (y(), N("p", i3, "No further detail was recorded for this failure. Re-run with the same input to try again, or open the step to adjust it."))
          ])) : K("", !0),
          k.value ? (y(), N("div", s3, [
            v("div", a3, [
              v("strong", null, W(e.pinnedOutput ? "Test output pinned" : "Pin test output"), 1),
              v("small", null, W(e.pinnedOutput ? "Downstream steps reuse this snapshot while editing." : "Freeze this output to test downstream steps without re-running."), 1)
            ]),
            v("button", {
              type: "button",
              class: Ee(["wf-pin-btn", e.pinnedOutput && "is-pinned"]),
              onClick: _[4] || (_[4] = (I) => r("toggle-pin", e.node.id, C.value))
            }, [
              F(f(re), {
                icon: e.pinnedOutput ? "tabler:pin-filled" : "tabler:pin",
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              v("span", null, W(e.pinnedOutput ? "Pinned" : "Pin data"), 1)
            ], 2)
          ])) : K("", !0),
          x.value ? (y(), ce(f(Xe), {
            key: 2,
            severity: "info",
            closable: !1
          }, {
            default: se(() => [
              _[13] || (_[13] = ge("Step data is no longer available", -1)),
              e.run.step_data_retention_days != null ? (y(), N("span", l3, ". Step data is kept for " + W(e.run.step_data_retention_days) + " days.", 1)) : K("", !0)
            ]),
            _: 1
          })) : K("", !0),
          i.value.input != null ? (y(), ce(bo, {
            key: 3,
            value: i.value.input,
            label: "Input",
            icon: "tabler:login-2"
          }, null, 8, ["value"])) : K("", !0),
          k.value ? (y(), ce(bo, {
            key: 4,
            value: C.value,
            label: "Output",
            icon: "tabler:logout-2"
          }, null, 8, ["value"])) : K("", !0),
          i.value.agentActions.length ? (y(), N("section", u3, [
            v("div", c3, [
              F(f(re), {
                icon: "tabler:robot",
                "aria-hidden": "true"
              }),
              _[14] || (_[14] = v("span", null, "Agent trace", -1))
            ]),
            (y(!0), N(de, null, Te(i.value.agentActions, (I, S) => (y(), N("div", {
              key: S,
              class: "wf-run-trace-item"
            }, [
              v("p", d3, W(I.toolCalls.length ? `Called ${I.toolCalls.length} tool${I.toolCalls.length === 1 ? "" : "s"}` : "No tools were called — the model answered directly."), 1),
              I.toolCalls.length ? (y(), N(de, { key: 0 }, [
                v("ul", f3, [
                  (y(!0), N(de, null, Te(I.toolCalls, (L, V) => (y(), N("li", { key: V }, [
                    v("strong", null, W(p(L)), 1),
                    h(L) && h(L) !== p(L) ? (y(), N("span", p3, " · " + W(h(L)), 1)) : K("", !0),
                    d(L) ? (y(), N("code", h3, W(d(L)), 1)) : K("", !0)
                  ]))), 128))
                ]),
                F(bo, {
                  value: I.toolCalls,
                  label: "Tool call details",
                  icon: "tabler:tool",
                  open: !1
                }, null, 8, ["value"])
              ], 64)) : K("", !0),
              F(bo, {
                value: I.raw,
                label: "Generation",
                icon: "tabler:sparkles",
                open: !1
              }, null, 8, ["value"])
            ]))), 128))
          ])) : K("", !0),
          !E.value && !x.value ? (y(), N("p", v3, "This step recorded no input or output in this run.")) : K("", !0)
        ], 64)) : K("", !0)
      ], 64)) : (y(), N("p", ZD, "Click a step on the canvas to see what it received and produced in this run."))
    ]));
  }
}), g3 = {
  key: 0,
  class: "wf-runs-loading"
}, m3 = {
  key: 2,
  class: "wf-sim-note"
}, y3 = {
  key: 3,
  class: "wf-runs-list"
}, w3 = { class: "wf-runs-meta" }, b3 = { class: "wf-runs-time" }, k3 = { class: "wf-runs-id" }, _3 = ["title"], $3 = {
  class: "wf-runs-duration",
  title: "Duration"
}, E3 = /* @__PURE__ */ Se({
  __name: "RunsPanel",
  props: {
    rows: {},
    loading: { type: Boolean },
    error: {}
  },
  emits: ["select", "close"],
  setup(e, { emit: t }) {
    const n = e, r = t, o = j(() => jy(n.rows).map((a) => ({
      row: a,
      ver: Ao(a.flow_ref?.version ?? 0),
      cause: Sl(a),
      duration: a.started_at && a.finished_at ? Cl(Date.parse(a.finished_at) - Date.parse(a.started_at)) : "—"
    })));
    function i(a) {
      const l = xl(a);
      return l === "ok" ? "success" : l === "error" ? "danger" : "info";
    }
    function s(a) {
      a || r("close");
    }
    return (a, l) => (y(), ce(f(en), {
      visible: !0,
      modal: "",
      "dismissable-mask": "",
      header: "Runs",
      class: "wf-sim-pop wf-runs-pop",
      "onUpdate:visible": s
    }, {
      default: se(() => [
        e.loading ? (y(), N("div", g3, [
          F(f(It), {
            class: "wf-status-spinner",
            "stroke-width": "4",
            "aria-label": "Loading runs"
          }),
          l[0] || (l[0] = v("span", null, "Loading runs…", -1))
        ])) : e.error ? (y(), ce(f(Xe), {
          key: 1,
          severity: "error",
          closable: !1
        }, {
          default: se(() => [
            ge(W(e.error), 1)
          ]),
          _: 1
        })) : o.value.length ? (y(), N("div", y3, [
          (y(!0), N(de, null, Te(o.value, ({ row: c, ver: u, cause: d, duration: p }) => (y(), ce(f(be), {
            key: c.run_id,
            class: "wf-runs-row",
            text: "",
            severity: "secondary",
            onClick: (h) => r("select", c)
          }, {
            default: se(() => [
              F(f(kt), {
                class: "wf-run-status-tag",
                severity: i(f(oo)(c)),
                value: f(no)(f(oo)(c))
              }, null, 8, ["severity", "value"]),
              v("span", w3, [
                v("span", b3, "Started " + W(f(nn)(c.started_at || c.finished_at)), 1),
                v("span", k3, W(f(ui)(c.run_id)), 1),
                d ? (y(), N("span", {
                  key: 0,
                  class: "wf-runs-cause",
                  title: d
                }, W(d), 9, _3)) : K("", !0)
              ]),
              v("span", $3, W(p), 1),
              F(f(kt), {
                class: "wf-run-version-tag",
                severity: u.kind === "published" ? "secondary" : "warn",
                value: u.label,
                title: u.title
              }, null, 8, ["severity", "value", "title"]),
              F(f(re), {
                icon: "tabler:chevron-right",
                class: "wf-runs-go",
                "aria-hidden": "true"
              })
            ]),
            _: 2
          }, 1032, ["onClick"]))), 128))
        ])) : (y(), N("p", m3, "No runs yet. Choose “Run with an input”, or publish and trigger this Workflow, to see runs here."))
      ]),
      _: 1
    }));
  }
});
function x3(e, t) {
  return t == null ? !1 : e > t;
}
function Ma(e, t) {
  return t ?? e.length;
}
function S3(e) {
  const t = e?.input_keys ?? [], n = e?.output_keys ?? [], r = e?.error_keys ?? [], o = Ma(t, e?.input_count), i = Ma(n, e?.output_count), s = Ma(r, e?.error_count);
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
function Oa(e, t) {
  return e.length ? e.join(", ") : t > 0 ? `${t} field${t === 1 ? "" : "s"}` : "none";
}
function C3(e) {
  return `Restore v${e} as a new unpublished draft. This never changes version history.`;
}
function N3(e, t) {
  if (!e) return t;
  for (const o of ["title", "name", "label"])
    if (typeof e[o] == "string" && e[o]) return e[o];
  const n = typeof e.source_id == "string" ? e.source_id : "", r = typeof e.target_id == "string" ? e.target_id : "";
  return n && r ? `${n} → ${r}` : t;
}
function I3(e) {
  return e.map((t) => ({ id: t.id, name: N3(t.after || t.before, t.id) }));
}
function T3(e) {
  if (typeof e == "string" && e) return e;
  if (!e || typeof e != "object" || Array.isArray(e)) return "Input or result changed.";
  const t = e, n = typeof t.field == "string" ? t.field : typeof t.key == "string" ? t.key : "Input or result", r = typeof t.type == "string" ? t.type : typeof t.kind == "string" ? t.kind : "changed";
  return `${n}: ${r}`;
}
function M3(e) {
  const t = e.graph;
  return e.interface.changes.length > 0 || Object.values(t.nodes).some((n) => n.length > 0) || Object.values(t.edges).some((n) => n.length > 0);
}
const O3 = {
  key: 0,
  class: "wf-runs-loading"
}, A3 = {
  key: 0,
  class: "wf-sim-note"
}, R3 = { key: 0 }, D3 = { key: 1 }, P3 = { class: "wf-vers-list" }, L3 = { class: "wf-vers-meta" }, B3 = { class: "wf-vers-when" }, V3 = {
  key: 0,
  class: "wf-vers-current"
}, F3 = { class: "wf-vers-who" }, z3 = {
  key: 0,
  class: "wf-vers-detail"
}, H3 = {
  key: 0,
  class: "wf-runs-loading"
}, U3 = { class: "wf-vers-detail-h" }, q3 = { class: "wf-vers-detail-title" }, W3 = {
  key: 0,
  class: "wf-sim-note"
}, j3 = {
  key: 1,
  class: "wf-vers-io"
}, G3 = { class: "wf-vers-io-row" }, Y3 = { class: "wf-vers-io-row" }, X3 = { class: "wf-vers-io-row" }, K3 = { class: "wf-vers-actions" }, Z3 = {
  key: 0,
  class: "wf-vers-compare"
}, J3 = {
  key: 3,
  class: "wf-vers-diff",
  "aria-label": "Changes between versions"
}, Q3 = { class: "wf-vers-detail-h" }, eP = { class: "wf-vers-detail-title" }, tP = {
  key: 0,
  class: "wf-panel-hint"
}, nP = /* @__PURE__ */ Se({
  __name: "VersionHistoryPanel",
  props: {
    workflowId: {},
    definitionEditSeq: {}
  },
  emits: ["close", "restore"],
  setup(e, { emit: t }) {
    const n = e, r = t, o = X(!1), i = X(""), s = X([]), a = X(null), l = X(null), c = X(!1), u = X(""), d = X(null), p = X(null), h = X(!1), w = X(""), b = X(!1), m = X(""), $ = Bf();
    async function C() {
      o.value = !0, i.value = "";
      try {
        s.value = await zf(n.workflowId), s.value.length && E(s.value[0].version);
      } catch (I) {
        i.value = We(I, "Couldn’t load version history.");
      } finally {
        o.value = !1;
      }
    }
    async function E(I) {
      a.value = I, l.value = null, u.value = "", p.value = null, w.value = "", c.value = !0;
      try {
        const S = await Hf(n.workflowId, I);
        if (a.value !== I) return;
        l.value = S;
      } catch (S) {
        u.value = We(S, "Couldn’t load this version.");
      } finally {
        a.value === I && (c.value = !1);
      }
    }
    Ye(C), Ne(() => n.workflowId, () => {
      a.value = null, l.value = null, C();
    });
    const g = j(() => s.value[0] ?? null), x = j(() => x3(n.definitionEditSeq, g.value?.def_seq)), k = j(() => l.value ? S3(l.value.interface) : null), B = j(() => {
      const I = s.value.findIndex((S) => S.version === a.value);
      return I >= 0 ? s.value[I + 1]?.version ?? null : null;
    }), O = j(() => d.value || B.value), A = j(() => s.value.filter((I) => I.version !== a.value)), R = j(() => [
      { label: "previous version", value: null },
      ...A.value.map((I) => ({ label: `v${I.version}`, value: I.version }))
    ]);
    async function D() {
      if (!(a.value == null || O.value == null || h.value)) {
        h.value = !0, w.value = "", p.value = null;
        try {
          const I = Math.min(a.value, O.value), S = Math.max(a.value, O.value);
          p.value = await tw(n.workflowId, I, S);
        } catch (I) {
          w.value = We(I, "Couldn’t load this version diff.");
        } finally {
          h.value = !1;
        }
      }
    }
    async function T() {
      if (!(a.value == null || b.value)) {
        b.value = !0, m.value = "";
        try {
          r("restore", await nw(n.workflowId, a.value));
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
        message: C3(a.value),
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
    return (I, S) => (y(), N(de, null, [
      F(f(Uf), { group: "version-restore" }),
      F(f(en), {
        visible: !0,
        modal: "",
        "dismissable-mask": "",
        header: "Version history",
        class: "wf-sim-pop wf-vers-pop",
        "onUpdate:visible": _
      }, {
        default: se(() => [
          o.value ? (y(), N("div", O3, [
            F(f(It), {
              class: "wf-status-spinner",
              "stroke-width": "4",
              "aria-label": "Loading versions"
            }),
            S[1] || (S[1] = v("span", null, "Loading versions…", -1))
          ])) : i.value ? (y(), ce(f(Xe), {
            key: 1,
            severity: "error",
            closable: !1
          }, {
            default: se(() => [
              ge(W(i.value), 1)
            ]),
            _: 1
          })) : (y(), N(de, { key: 2 }, [
            s.value.length ? (y(), N(de, { key: 1 }, [
              v("p", {
                class: Ee(["wf-vers-draft", x.value ? "is-pending" : "is-clean"]),
                role: "status"
              }, [
                F(f(re), {
                  icon: x.value ? "tabler:pencil" : "tabler:circle-check",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                x.value ? (y(), N("span", R3, "Draft has unpublished edits since v" + W(g.value?.version) + ".", 1)) : (y(), N("span", D3, "Draft matches v" + W(g.value?.version) + " — nothing to publish.", 1))
              ], 2),
              v("div", P3, [
                (y(!0), N(de, null, Te(s.value, (L, V) => (y(), ce(f(be), {
                  key: L.version,
                  class: Ee(["wf-vers-row", L.version === a.value && "is-selected"]),
                  text: "",
                  severity: "secondary",
                  onClick: (q) => E(L.version)
                }, {
                  default: se(() => [
                    F(f(kt), {
                      class: "wf-version-tag",
                      severity: "secondary",
                      value: `v${L.version}`
                    }, null, 8, ["value"]),
                    v("span", L3, [
                      v("span", B3, [
                        ge(W(f(nn)(L.created_at)), 1),
                        V === 0 ? (y(), N("span", V3, "Current")) : K("", !0)
                      ]),
                      v("span", F3, W(L.created_by || "Unknown"), 1)
                    ]),
                    F(f(re), {
                      icon: "tabler:chevron-right",
                      class: "wf-runs-go",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 2
                }, 1032, ["class", "onClick"]))), 128))
              ]),
              a.value != null ? (y(), N("section", z3, [
                c.value ? (y(), N("div", H3, [
                  F(f(It), {
                    class: "wf-status-spinner",
                    "stroke-width": "4",
                    "aria-label": `Loading version ${a.value}`
                  }, null, 8, ["aria-label"]),
                  v("span", null, "Loading v" + W(a.value) + "…", 1)
                ])) : u.value ? (y(), ce(f(Xe), {
                  key: 1,
                  severity: "error",
                  closable: !1
                }, {
                  default: se(() => [
                    ge(W(u.value), 1)
                  ]),
                  _: 1
                })) : l.value && k.value ? (y(), N(de, { key: 2 }, [
                  v("div", U3, [
                    v("span", q3, "v" + W(l.value.version) + " inputs and results", 1),
                    S[2] || (S[2] = v("span", { class: "wf-vers-detail-note" }, "Read-only", -1))
                  ]),
                  k.value.empty ? (y(), N("p", W3, "This version does not define expected input, a result, or error details.")) : (y(), N("dl", j3, [
                    v("div", G3, [
                      S[3] || (S[3] = v("dt", null, "In", -1)),
                      v("dd", null, W(f(Oa)(k.value.input, k.value.inputCount)), 1)
                    ]),
                    v("div", Y3, [
                      S[4] || (S[4] = v("dt", null, "Out", -1)),
                      v("dd", null, W(f(Oa)(k.value.output, k.value.outputCount)), 1)
                    ]),
                    v("div", X3, [
                      S[5] || (S[5] = v("dt", null, "Error", -1)),
                      v("dd", null, W(f(Oa)(k.value.error, k.value.errorCount)), 1)
                    ])
                  ])),
                  v("div", K3, [
                    A.value.length ? (y(), N("label", Z3, [
                      S[6] || (S[6] = ge("Compare with ", -1)),
                      F(f(Lt), {
                        modelValue: d.value,
                        "onUpdate:modelValue": S[0] || (S[0] = (L) => d.value = L),
                        options: R.value,
                        "option-label": "label",
                        "option-value": "value",
                        "aria-label": "Compare with version"
                      }, null, 8, ["modelValue", "options"])
                    ])) : K("", !0),
                    F(f(be), {
                      severity: "secondary",
                      outlined: "",
                      disabled: !O.value || h.value,
                      loading: h.value,
                      onClick: D
                    }, {
                      default: se(() => [
                        h.value ? K("", !0) : (y(), ce(f(re), {
                          key: 0,
                          icon: "tabler:git-compare",
                          "aria-hidden": "true"
                        })),
                        S[7] || (S[7] = v("span", null, "Compare", -1))
                      ]),
                      _: 1
                    }, 8, ["disabled", "loading"]),
                    F(f(be), {
                      disabled: b.value,
                      loading: b.value,
                      onClick: H
                    }, {
                      default: se(() => [
                        b.value ? K("", !0) : (y(), ce(f(re), {
                          key: 0,
                          icon: "tabler:history-up",
                          "aria-hidden": "true"
                        })),
                        S[8] || (S[8] = v("span", null, "Restore as new draft", -1))
                      ]),
                      _: 1
                    }, 8, ["disabled", "loading"])
                  ]),
                  m.value ? (y(), ce(f(Xe), {
                    key: 2,
                    severity: "error",
                    closable: !1
                  }, {
                    default: se(() => [
                      ge(W(m.value), 1)
                    ]),
                    _: 1
                  })) : K("", !0),
                  p.value ? (y(), N("section", J3, [
                    v("div", Q3, [
                      v("span", eP, "Changes from v" + W(p.value.from_version) + " to v" + W(p.value.to_version), 1),
                      S[9] || (S[9] = v("span", { class: "wf-vers-detail-note" }, "Read-only", -1))
                    ]),
                    f(M3)(p.value) ? (y(), N(de, { key: 1 }, [
                      p.value.interface.changes.length ? (y(), ce(f(Xe), {
                        key: 0,
                        class: "wf-vers-compat",
                        severity: "warn",
                        closable: !1
                      }, {
                        default: se(() => [
                          F(f(re), {
                            icon: "tabler:alert-triangle",
                            "aria-hidden": "true"
                          }),
                          v("div", null, [
                            S[10] || (S[10] = v("strong", null, "Expected input or result changed", -1)),
                            (y(!0), N(de, null, Te(p.value.interface.changes, (L, V) => (y(), N("span", { key: V }, W(f(T3)(L)), 1))), 128))
                          ])
                        ]),
                        _: 1
                      })) : K("", !0),
                      (y(!0), N(de, null, Te([{ label: "Steps added", rows: p.value.graph.nodes.added }, { label: "Steps removed", rows: p.value.graph.nodes.removed }, { label: "Steps changed", rows: p.value.graph.nodes.changed }, { label: "Connections added", rows: p.value.graph.edges.added }, { label: "Connections removed", rows: p.value.graph.edges.removed }, { label: "Connections changed", rows: p.value.graph.edges.changed }], (L) => mn((y(), N("div", {
                        key: L.label,
                        class: "wf-vers-diff-group"
                      }, [
                        v("strong", null, W(L.label), 1),
                        (y(!0), N(de, null, Te(f(I3)(L.rows), (V) => (y(), N("span", {
                          key: V.id
                        }, W(V.name), 1))), 128))
                      ])), [
                        [So, L.rows.length]
                      ])), 128))
                    ], 64)) : (y(), N("p", tP, "No input, result, step, or connection changes were recorded."))
                  ])) : K("", !0)
                ], 64)) : K("", !0)
              ])) : K("", !0)
            ], 64)) : (y(), N("p", A3, " No versions published yet. Publish to save the current Workflow as v1; you can keep editing it as a draft. "))
          ], 64))
        ]),
        _: 1
      })
    ], 64));
  }
}), oP = {
  "aria-label": "Run published Workflow",
  class: "wf-published-run"
}, rP = {
  key: 0,
  role: "alert"
}, iP = {
  key: 1,
  role: "status"
}, sP = {
  key: 0,
  role: "alert"
}, aP = /* @__PURE__ */ Se({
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
        p === c && (l.value = aw(h, "Could not read the published Workflow"));
      }
    }
    return Ne(() => [n.workflowId, n.publishedVersion], () => {
      d();
    }, { immediate: !0 }), lt(() => {
      c += 1;
    }), (p, h) => (y(), N("section", oP, [
      v("header", null, [
        h[3] || (h[3] = v("h2", null, "Run published Workflow", -1)),
        v("button", {
          type: "button",
          class: "p-button p-button-secondary",
          onClick: h[0] || (h[0] = (w) => r("close"))
        }, "Close published run")
      ]),
      v("p", null, "Run published version " + W(e.publishedVersion) + " with the selected account. Follow its progress in Past runs.", 1),
      l.value ? (y(), N("p", rP, W(l.value), 1)) : a.value ? (y(), N(de, { key: 2 }, [
        F(Il, {
          mode: "value",
          schema: o.value,
          "model-value": i.value,
          "reset-key": f(c),
          rows: 5,
          "onUpdate:modelValue": h[1] || (h[1] = (w) => i.value = w),
          onValid: h[2] || (h[2] = (w) => s.value = w)
        }, null, 8, ["schema", "model-value", "reset-key"]),
        s.value ? K("", !0) : (y(), N("p", sP, "Fix the input before queuing a run.")),
        s.value ? (y(), ce(Xr, {
          key: 1,
          tag: "wc-manual-task-launcher",
          attrs: { target: u.value, parent: e.workflowId, title: "Published Workflow run" }
        }, null, 8, ["attrs"])) : K("", !0)
      ], 64)) : (y(), N("p", iP, "Loading published input…"))
    ]));
  }
}), lP = { class: "wf-trigger-description" }, uP = { class: "wf-trigger-body" }, cP = {
  key: 2,
  class: "wf-trigger-loading"
}, dP = /* @__PURE__ */ Se({
  __name: "AddTriggerPanel",
  props: {
    workflowId: {},
    publishedVersion: {}
  },
  emits: ["close"],
  setup(e, { emit: t }) {
    const n = e, r = t, o = j(() => NT(n.workflowId, n.publishedVersion)), i = X(!1), s = X("");
    Ye(async () => {
      try {
        await Fi(o.value.tag, { timeoutMs: 8e3 }), i.value = !0;
      } catch {
        s.value = "Couldn’t load the triggers. Try again from Automations.";
      }
    });
    function a(l) {
      l || r("close");
    }
    return (l, c) => (y(), ce(f(en), {
      visible: !0,
      modal: "",
      "dismissable-mask": "",
      header: f(ST),
      class: "wf-trigger-modal",
      "onUpdate:visible": a
    }, {
      default: se(() => [
        v("p", lP, W(f(CT)), 1),
        v("div", uP, [
          i.value ? (y(), ce(yn(o.value.tag), Lo({ key: 0 }, o.value.attrs, {
            onClose: c[0] || (c[0] = (u) => r("close"))
          }), null, 16)) : s.value ? (y(), ce(f(Xe), {
            key: 1,
            class: "wf-setup-error",
            severity: "error",
            closable: !1
          }, {
            default: se(() => [
              ge(W(s.value), 1)
            ]),
            _: 1
          })) : (y(), N("div", cP, [
            F(f(It), {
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
}), fP = {
  key: 0,
  class: "wf-callpick-selected"
}, pP = { class: "wf-callpick-selected-top" }, hP = { class: "wf-callpick-badges" }, vP = { class: "wf-callpick-io" }, gP = { class: "wf-callpick-ico" }, mP = { class: "wf-callpick-main" }, yP = { class: "wf-callpick-title" }, wP = { class: "wf-callpick-meta" }, bP = { key: 0 }, kP = { key: 1 }, _P = { class: "wf-callpick-schema" }, $P = ["title"], EP = /* @__PURE__ */ Se({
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
        const m = await _l({ filter: "published" });
        s.value = m.map(($) => Ry($, {}, [], n.workflowId)).filter(($) => $.callable && !!$.published_version);
      } catch (m) {
        i.value = m instanceof Error ? m.message : "Could not load Workflows.";
      } finally {
        o.value = !1;
      }
    }
    Ye(a), Ne(() => n.workflowId, a);
    function l(m, $) {
      return m.title.toLowerCase().includes($) || m.trigger_label.toLowerCase().includes($) || m.id.toLowerCase().includes($);
    }
    const c = j(() => s.value.find((m) => m.id === n.selectedId) || null);
    function u(m) {
      return ou(n.upstreamSchema, m.input_schema);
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
    function w(m) {
      return m.is_current;
    }
    function b(m) {
      return m.id === n.selectedId;
    }
    return (m, $) => (y(), ce(Ay, {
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
      "is-disabled": w,
      "is-emphasized": b,
      "empty-class": "wf-palette-empty",
      onSelect: $[0] || ($[0] = (C) => r("select", C))
    }, {
      "before-list": se(() => [
        c.value ? (y(), N("div", fP, [
          v("div", pP, [
            F(f(re), {
              icon: "tabler:route",
              "aria-hidden": "true"
            }),
            v("span", null, W(c.value.title), 1)
          ]),
          v("div", hP, [
            F(f(kt), {
              class: "wf-callpick-badge",
              severity: "success",
              value: `Published v${c.value.published_version}`
            }, null, 8, ["value"]),
            c.value.has_draft_changes ? (y(), ce(f(kt), {
              key: 0,
              class: "wf-callpick-badge",
              severity: "warn",
              value: "Draft changes"
            })) : K("", !0)
          ]),
          v("div", vP, [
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
      row: se(({ item: C }) => [
        v("span", gP, [
          F(f(re), {
            icon: "tabler:route",
            "aria-hidden": "true"
          })
        ]),
        v("span", mP, [
          v("span", yP, W(C.title), 1),
          v("span", wP, [
            C.is_current ? (y(), N("span", bP, "Current")) : K("", !0),
            v("span", null, "v" + W(C.published_version), 1),
            C.has_draft_changes ? (y(), N("span", kP, "Draft")) : K("", !0)
          ]),
          v("span", _P, [
            v("span", null, [
              $[4] || ($[4] = v("strong", null, "In", -1)),
              ge(W(C.input_summary), 1)
            ]),
            v("span", null, [
              $[5] || ($[5] = v("strong", null, "Out", -1)),
              ge(W(C.output_summary), 1)
            ])
          ])
        ]),
        v("span", {
          class: Ee(["wf-callpick-compat", `is-${u(C).status}`]),
          title: p(C)
        }, [
          F(f(re), {
            icon: d(C),
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ], 10, $P)
      ]),
      _: 1
    }, 8, ["rows", "loading", "error"]));
  }
}), xP = {
  class: "wf-retries",
  "aria-label": "Retries"
}, SP = { class: "wf-retry-heading" }, CP = { class: "wf-panel-hint" }, NP = { class: "wf-retry-field" }, IP = { class: "wf-panel-hint" }, TP = ["for"], MP = { class: "wf-panel-hint" }, OP = { class: "wf-retry-field" }, AP = { class: "wf-panel-hint" }, RP = { class: "wf-retry-field" }, DP = { class: "wf-panel-hint" }, PP = { class: "wf-retry-heading" }, LP = ["for"], BP = {
  key: 0,
  class: "wf-panel-hint",
  role: "alert"
}, VP = { class: "wf-panel-hint" }, FP = /* @__PURE__ */ Se({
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
    function d(w, b) {
      const m = { ...o.value, [w]: b };
      b === void 0 && delete m[w], r("update-node", { retry_policy: m });
    }
    function p(w) {
      return typeof w == "number" ? `${w}ms` : String(w ?? "");
    }
    function h(w) {
      return w.target.value.trim();
    }
    return (w, b) => (y(), N("section", xP, [
      v("div", SP, [
        b[5] || (b[5] = v("h3", { class: "wf-panel-label" }, "Retries", -1)),
        e.node.retry_policy ? (y(), ce(f(be), {
          key: 1,
          label: "Reset",
          "aria-label": "Reset retry policy",
          size: "small",
          text: "",
          onClick: b[1] || (b[1] = (m) => r("update-node", { retry_policy: !1 }))
        })) : (y(), ce(f(be), {
          key: 0,
          label: "Override",
          "aria-label": "Override retry policy",
          size: "small",
          text: "",
          onClick: b[0] || (b[0] = (m) => r("update-node", { retry_policy: { ...i.value } }))
        }))
      ]),
      v("p", CP, W(o.value ? "Maximum attempts includes the first attempt and defaults to 3. A zero attempt limit requires a total window." : "One attempt. Override the retry policy to retry failed attempts."), 1),
      o.value ? (y(), N(de, { key: 0 }, [
        v("div", NP, [
          b[6] || (b[6] = v("label", {
            class: "wf-retry-label",
            for: "wf-retry-attempts"
          }, "Maximum attempts", -1)),
          F(f(Fo), {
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
          v("p", IP, "Block default: " + W(i.value ? i.value.maximum_attempts ?? 3 : "one attempt"), 1)
        ]),
        (y(), N(de, null, Te(c, (m) => v("div", {
          key: m.field,
          class: "wf-retry-field"
        }, [
          v("label", {
            class: "wf-retry-label",
            for: `wf-retry-${m.field}`
          }, W(m.label), 9, TP),
          F(f(at), {
            id: `wf-retry-${m.field}`,
            class: "wf-input",
            "model-value": p(o.value[m.field]),
            "aria-label": m.label,
            placeholder: m.default,
            onChange: ($) => d(m.field, h($) || void 0)
          }, null, 8, ["id", "model-value", "aria-label", "placeholder", "onChange"]),
          v("p", MP, "Block default: " + W(p(i.value?.[m.field]) || (i.value ? m.default : "no policy")), 1)
        ])), 64)),
        v("div", OP, [
          b[7] || (b[7] = v("label", {
            class: "wf-retry-label",
            for: "wf-retry-backoff"
          }, "Backoff coefficient", -1)),
          F(f(Fo), {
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
          v("p", AP, "Block default: " + W(i.value ? i.value.backoff_coefficient ?? 2 : "no policy"), 1)
        ]),
        v("div", RP, [
          b[8] || (b[8] = v("span", {
            id: "wf-retry-kinds-label",
            class: "wf-retry-label"
          }, "Non-retryable error kinds", -1)),
          F(f(ci), {
            class: "wf-retry-kinds",
            "model-value": o.value.non_retryable_error_types || [],
            options: l,
            multiple: "",
            "aria-labelledby": "wf-retry-kinds-label",
            "onUpdate:modelValue": b[4] || (b[4] = (m) => d("non_retryable_error_types", m ?? []))
          }, null, 8, ["model-value"]),
          v("p", DP, "Block default: " + W(i.value?.non_retryable_error_types?.join(", ") || "none"), 1)
        ])
      ], 64)) : K("", !0),
      (y(), N(de, null, Te(u, (m) => v("div", {
        key: m.field,
        class: "wf-retry-field"
      }, [
        v("div", PP, [
          v("label", {
            class: "wf-retry-label",
            for: `wf-retry-${m.field}`
          }, W(m.label), 9, LP),
          e.node[m.field] !== void 0 && e.node[m.field] !== !1 ? (y(), ce(f(be), {
            key: 0,
            label: "Reset",
            "aria-label": `Reset ${m.label.toLowerCase()}`,
            text: "",
            size: "small",
            onClick: ($) => r("update-node", { [m.field]: !1 })
          }, null, 8, ["aria-label", "onClick"])) : K("", !0)
        ]),
        F(f(at), {
          id: `wf-retry-${m.field}`,
          class: "wf-input",
          "model-value": p(e.node[m.field] || e.execution[m.field]),
          "aria-label": m.label,
          "aria-required": m.field === "schedule_to_close_timeout" && s.value,
          invalid: m.field === "schedule_to_close_timeout" && a.value,
          placeholder: "No timeout",
          onChange: ($) => r("update-node", { [m.field]: h($) || !1 })
        }, null, 8, ["id", "model-value", "aria-label", "aria-required", "invalid", "onChange"]),
        m.field === "schedule_to_close_timeout" && a.value ? (y(), N("p", BP, "A zero attempt limit requires a positive total window.")) : K("", !0),
        v("p", VP, "Block default: " + W(p(e.execution[m.field]) || "no timeout") + ". Use durations such as 500ms or 30s.", 1)
      ])), 64))
    ]));
  }
}), zP = "Checked after every pass. Reference result (the last pass’s output), state or iteration — a bare name reads from state.", HP = "Safety cap. If the condition still holds after this many passes, the step fails with MAX_ITERATIONS_EXCEEDED — wire its Failed port to recover instead of ending the run. 0 uses the default (8).", UP = "Runs the same steps once per item of a list. Wire those steps from the “each item” port; the collected results continue from “all results”. How many run at the same time is the batch size below.", qP = "How many items run at the same time. Default 8.", WP = "Attempts every item and keeps going when one fails. The output is one entry per item, each carrying its result or its error { code, message }.", jP = "Stops at the first item that fails — that failure becomes this step’s failure (route it with the Failed port). The output is the results array in source order.", GP = "Runs the selected Workflow and waits for it to finish. Its result continues from the Finished port; if it fails, the Failed port carries { code, message }.";
function YP(e) {
  const t = e && typeof e == "object" && !Array.isArray(e) ? e : {};
  return typeof t.predicate == "string" ? t.predicate : "";
}
function XP(e, t) {
  return { ...e && typeof e == "object" && !Array.isArray(e) ? e : {}, predicate: t.trim() };
}
function KP(e) {
  return "config" in e;
}
const Wr = "The assistant couldn’t draft these settings.";
async function ZP(e) {
  let t;
  try {
    t = (await fo.post(`/api/v1/workflows/${encodeURIComponent(e.workflowId)}/assist/config`, {
      intent: e.intent,
      node_id: e.nodeId,
      ...e.upstreamSchema ? { upstream_schema: e.upstreamSchema } : {}
    }, { timeout: 105e3 })).data;
  } catch (r) {
    const o = r?.response?.data;
    return o && typeof o == "object" && (typeof o.message == "string" || typeof o.code == "string") ? { error: Xn(o, Wr) } : Df(r) === 404 ? { error: Bu, unavailable: !0 } : o ? { error: Xn(o, Wr) } : { error: r instanceof Error && r.message ? r.message : Wr };
  }
  if (!t || typeof t != "object") return { error: Bu, unavailable: !0 };
  const n = t;
  return n.success === !1 ? { error: Xn(n, Wr) } : !n.config || typeof n.config != "object" || Array.isArray(n.config) ? { error: "The assistant returned no settings." } : {
    config: n.config,
    notes: typeof n.notes == "string" && n.notes.trim() ? n.notes.trim() : void 0,
    ...n.config_schema && typeof n.config_schema == "object" && !Array.isArray(n.config_schema) ? { configSchema: n.config_schema } : {}
  };
}
const JP = {
  class: "wf-config-assist",
  "aria-label": "Describe this step"
}, QP = ["for"], e4 = { class: "wf-config-assist__compose" }, t4 = {
  key: 1,
  class: "wf-config-assist__preview",
  role: "region",
  "aria-label": "Drafted settings"
}, n4 = { class: "wf-config-assist__preview-head" }, o4 = {
  key: 0,
  class: "wf-config-assist__notes"
}, r4 = { class: "wf-config-assist__changes" }, i4 = {
  key: 0,
  class: "wf-config-assist__before"
}, s4 = { class: "wf-config-assist__after" }, a4 = { class: "wf-config-assist__actions" }, Aa = "This step changed while the draft was being prepared. Review the current settings and draft again.", Bv = /* @__PURE__ */ Se({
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
    function w(I) {
      const S = /* @__PURE__ */ new WeakSet();
      function L(V, q) {
        if (q > 20) return "[max-depth]";
        if (!V || typeof V != "object") return V;
        if (S.has(V)) return "[cycle]";
        if (S.add(V), Array.isArray(V)) {
          const ie = V.map((fe) => L(fe, q + 1));
          return S.delete(V), ie;
        }
        const J = {};
        for (const ie of Object.keys(V).sort())
          J[ie] = L(V[ie], q + 1);
        return S.delete(V), J;
      }
      try {
        return JSON.stringify(L(I, 0));
      } catch {
        return "[unserializable]";
      }
    }
    const b = j(() => w([
      n.workflowId,
      n.resetKey,
      n.configSchema || {}
    ])), m = j(() => c.value || n.configSchema || {}), $ = j(() => w(n.currentConfig)), C = j(() => w([
      n.workflowId,
      n.resetKey,
      n.configSchema,
      n.currentConfig
    ]));
    function E() {
      const I = i.value || l.value !== null;
      p += 1, h = "", o.value = "", i.value = !1, s.value = I ? Aa : "", a.value = "", l.value = null, c.value = null, u.value = null, d.value = !1;
    }
    Ne(b, E, { flush: "sync" }), Ne($, (I) => {
      if (h && I === h) {
        h = "";
        return;
      }
      const S = i.value || l.value !== null;
      p += 1, i.value = !1, l.value = null, a.value = "", u.value = null, d.value = !1, S && (s.value = Aa);
    }, { flush: "sync" }), lt(() => {
      p += 1;
    });
    function g(I, S) {
      return w(I) === w(S);
    }
    function x(I) {
      const S = m.value.properties;
      if (S && typeof S == "object" && !Array.isArray(S)) {
        const L = S[I];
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
        const S = I, L = S.properties && typeof S.properties == "object" && !Array.isArray(S.properties) ? Object.keys(S.properties) : [];
        if (S.type === "object" || L.length) {
          const V = Array.isArray(S.required) ? S.required.length : 0;
          return `${L.length} field${L.length === 1 ? "" : "s"}${V ? ` · ${V} required` : ""}`;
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
    function O(I, S = 0) {
      if (!I || typeof I != "object" || Array.isArray(I) || S > 12) return S > 12;
      const L = I;
      if (L.picker != null || L.class != null) return !0;
      const V = L.properties;
      return V && typeof V == "object" && !Array.isArray(V) && Object.values(V).some((q) => O(q, S + 1)) || O(L.items, S + 1) ? !0 : O(L.additionalProperties, S + 1);
    }
    function A(I, S, L) {
      const V = L && typeof L == "object" && !Array.isArray(L) ? L : {};
      if (!(V.type === "object" || !!V.properties && typeof V.properties == "object" && !Array.isArray(V.properties)) || !I || typeof I != "object" || Array.isArray(I) || !S || typeof S != "object" || Array.isArray(S)) return S;
      const J = V.properties && typeof V.properties == "object" && !Array.isArray(V.properties) ? V.properties : {}, ie = { ...I };
      for (const [fe, Z] of Object.entries(S)) {
        const ee = J[fe] ?? (V.additionalProperties && typeof V.additionalProperties == "object" ? V.additionalProperties : void 0);
        ie[fe] = A(ie[fe], Z, ee);
      }
      return ie;
    }
    function R(I) {
      const S = m.value.properties, L = S && typeof S == "object" && !Array.isArray(S) ? S : {};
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
      const S = ++p, L = C.value;
      s.value = "", d.value = !1;
      const V = await ZP({
        workflowId: n.workflowId,
        nodeId: n.resetKey,
        intent: I,
        ...n.upstreamSchema ? { upstreamSchema: n.upstreamSchema } : {}
      });
      if (S === p) {
        if (L !== C.value) {
          i.value = !1, l.value = null, a.value = "", s.value = Aa;
          return;
        }
        if (i.value = !1, !KP(V)) {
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
      h = w(I), r("accept", I), l.value = null, a.value = "", d.value = !0;
    }
    function _() {
      if (!u.value) return;
      const I = { ...u.value };
      h = w(I), r("undo", I), u.value = null, d.value = !1;
    }
    return (I, S) => (y(), N("section", JP, [
      v("label", {
        class: "wf-config-assist__label",
        for: `wf-config-intent-${e.resetKey}`
      }, "Describe this step", 8, QP),
      v("div", e4, [
        F(f(Nl), {
          id: `wf-config-intent-${e.resetKey}`,
          modelValue: o.value,
          "onUpdate:modelValue": S[0] || (S[0] = (L) => o.value = L),
          class: "wf-textarea",
          rows: "2",
          placeholder: "Explain how this step should behave…",
          onKeydown: [
            Je(Ae(D, ["meta", "prevent"]), ["enter"]),
            Je(Ae(D, ["ctrl", "prevent"]), ["enter"])
          ]
        }, null, 8, ["id", "modelValue", "onKeydown"]),
        F(f(be), {
          class: "wf-config-assist__draft",
          disabled: !o.value.trim() || i.value,
          loading: i.value,
          onClick: D
        }, {
          default: se(() => [
            i.value ? K("", !0) : (y(), ce(f(re), {
              key: 0,
              icon: "tabler:sparkles",
              "aria-hidden": "true"
            })),
            v("span", null, W(i.value ? "Drafting…" : "Draft with AI"), 1)
          ]),
          _: 1
        }, 8, ["disabled", "loading"])
      ]),
      s.value ? (y(), ce(f(Xe), {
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
      l.value ? (y(), N("div", t4, [
        v("div", n4, [
          S[1] || (S[1] = v("strong", null, "Review drafted settings", -1)),
          v("span", null, W(B.value.filter((L) => L.changed).length) + " changed", 1)
        ]),
        a.value ? (y(), N("p", o4, W(a.value), 1)) : K("", !0),
        v("dl", r4, [
          (y(!0), N(de, null, Te(B.value, (L) => (y(), N("div", {
            key: L.key,
            class: Ee({ "is-unchanged": !L.changed })
          }, [
            v("dt", null, W(L.label), 1),
            v("dd", null, [
              L.changed ? (y(), N("span", i4, W(k(L.before)), 1)) : K("", !0),
              v("span", s4, W(k(L.after)), 1)
            ])
          ], 2))), 128))
        ]),
        v("div", a4, [
          F(f(be), {
            class: "wf-config-assist__accept",
            onClick: H
          }, {
            default: se(() => [...S[2] || (S[2] = [
              ge("Accept", -1)
            ])]),
            _: 1
          }),
          F(f(be), {
            severity: "secondary",
            text: "",
            onClick: T
          }, {
            default: se(() => [...S[3] || (S[3] = [
              ge("Cancel", -1)
            ])]),
            _: 1
          })
        ])
      ])) : d.value ? (y(), ce(f(Xe), {
        key: 2,
        class: "wf-config-assist__applied",
        severity: "success",
        closable: !1
      }, {
        default: se(() => [
          S[5] || (S[5] = v("span", null, "Draft applied. You can edit every field below.", -1)),
          F(f(be), {
            severity: "secondary",
            outlined: "",
            onClick: _
          }, {
            default: se(() => [...S[4] || (S[4] = [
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
function jr(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function l4(e) {
  const t = Array.isArray(e.type) ? e.type.find((n) => n !== "null") : e.type;
  return t === "string" || t === "number" || t === "integer" || t === "boolean" || t === "array" ? t === "integer" ? "number" : t : "unknown";
}
function Vv(e, t = !1) {
  const n = [];
  function r(o, i = "", s = 0) {
    if (s > 10) return;
    const a = jr(o), l = jr(a.properties);
    for (const [c, u] of Object.entries(l)) {
      const d = jr(u), p = i ? `${i}.${c}` : c, h = l4(d), w = typeof d.title == "string" && d.title.trim() ? d.title.trim() : c.replace(/_/g, " ");
      h === "array" ? t && n.push({ path: p, label: w, type: h }) : h === "unknown" && Object.keys(jr(d.properties)).length ? r(d, p, s + 1) : t || n.push({ path: p, label: w, type: h });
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
function u4(e) {
  return `'${e.replace(/\\/g, "\\\\").replace(/'/g, "\\'")}'`;
}
function c4(e, t, n = "output") {
  const r = e.field.trim();
  if (!r) return "";
  const o = `${n}.${r}`;
  if (e.operator === "truthy") return `${o} == true`;
  if (e.operator === "falsy") return `${o} == false`;
  const i = { eq: "==", neq: "!=", gt: ">", gte: ">=", lt: "<", lte: "<=" }[e.operator];
  if (!i) return "";
  const s = e.value.trim();
  if (!s) return "";
  const a = t === "number" && Number.isFinite(Number(s)) ? String(Number(s)) : u4(s);
  return `${o} ${i} ${a}`;
}
function d4(e, t = "output") {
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
const f4 = ["aria-label"], p4 = {
  key: 0,
  class: "wf-predicate-row"
}, h4 = { key: 0 }, v4 = {
  key: 1,
  class: "wf-panel-hint wf-panel-hint--warn"
}, g4 = { class: "wf-predicate-advanced" }, df = /* @__PURE__ */ Se({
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
    function w(g) {
      a.value = g || "";
      const x = d4(g || "", n.root);
      x && o.value.some((k) => k.path === x.field) ? (i.value = x, s.value = !0) : (i.value = { field: "", operator: "eq", value: "" }, s.value = !g);
    }
    Ne(() => [n.modelValue, n.root, n.schema], () => {
      if (l) {
        l = !1;
        return;
      }
      w(n.modelValue);
    }, { immediate: !0, deep: !0 });
    function b(g) {
      l = !0, a.value = g, r("update:modelValue", g);
    }
    function m() {
      const g = c4(i.value, c.value?.type || "unknown", n.root);
      b(g);
    }
    function $(g) {
      i.value.value = g == null ? "" : String(g), m();
    }
    function C(g) {
      i.value.field = g || "";
      const x = cf(c.value?.type || "unknown").map((k) => k.value);
      x.includes(i.value.operator) || (i.value.operator = x[0] || "eq"), i.value.value = "", m();
    }
    function E(g) {
      g && (i.value.operator = g, m());
    }
    return (g, x) => (y(), N("section", {
      class: Ee(["wf-predicate", { "is-compact": e.compact }]),
      "aria-label": e.label
    }, [
      o.value.length ? (y(), N("div", p4, [
        v("label", null, [
          x[4] || (x[4] = v("span", null, "Field", -1)),
          F(f(Lt), {
            "model-value": i.value.field || null,
            options: o.value,
            "option-label": "label",
            "option-value": "path",
            placeholder: "Choose a field…",
            "aria-label": "Condition field",
            "onUpdate:modelValue": C
          }, null, 8, ["model-value", "options"])
        ]),
        v("label", null, [
          x[5] || (x[5] = v("span", null, "Check", -1)),
          F(f(Lt), {
            "model-value": i.value.operator,
            options: u.value,
            "option-label": "label",
            "option-value": "value",
            disabled: !i.value.field,
            "aria-label": "Condition operator",
            "onUpdate:modelValue": E
          }, null, 8, ["model-value", "options", "disabled"])
        ]),
        d.value ? (y(), N("label", h4, [
          x[6] || (x[6] = v("span", null, "Value", -1)),
          p.value === "number" ? (y(), ce(f(Fo), {
            key: 0,
            "model-value": h.value,
            disabled: !i.value.field,
            "use-grouping": !1,
            "aria-label": "Condition value",
            placeholder: "Enter a value",
            "onUpdate:modelValue": $
          }, null, 8, ["model-value", "disabled"])) : (y(), ce(f(at), {
            key: 1,
            modelValue: i.value.value,
            "onUpdate:modelValue": x[0] || (x[0] = (k) => i.value.value = k),
            disabled: !i.value.field,
            "aria-label": "Condition value",
            placeholder: "Enter a value",
            onChange: m
          }, null, 8, ["modelValue", "disabled"]))
        ])) : K("", !0)
      ])) : (y(), N("p", v4, "Connect a step with declared output fields to build this visually.")),
      F(f(lw), {
        collapsed: s.value,
        "onUpdate:collapsed": x[3] || (x[3] = (k) => s.value = k),
        class: "wf-predicate-disclosure",
        header: "Advanced expression",
        toggleable: ""
      }, {
        default: se(() => [
          v("div", g4, [
            F(f(at), {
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
    ], 10, f4));
  }
}), m4 = { class: "wf-panel-hint" }, y4 = { class: "wf-panel-hint" }, w4 = { class: "wf-panel-hint" }, b4 = { class: "wf-panel-hint" }, k4 = { class: "wf-panel-hint" }, _4 = { class: "wf-panel-hint" }, $4 = {
  key: 0,
  class: "wf-panel-hint wf-panel-hint--warn"
}, E4 = /* @__PURE__ */ Se({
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
    Ne(() => n.node?.id, () => {
      n.node?.kind === "branch" && (i.value = YP(o.value));
    }, { immediate: !0 });
    function s() {
      r("update-node", { config: XP(o.value, i.value) });
    }
    function a(I) {
      i.value = I, s();
    }
    function l(I) {
      a(typeof I.predicate == "string" ? I.predicate : "");
    }
    const c = X(""), u = X(0);
    Ne(() => n.node?.id, () => {
      c.value = String(o.value.continue_condition || "");
      const I = Number(o.value.max_iterations);
      u.value = Number.isFinite(I) && I > 0 ? I : 0;
    }, { immediate: !0 });
    function d() {
      const I = { ...o.value, continue_condition: c.value.trim() };
      u.value > 0 ? I.max_iterations = Math.round(u.value) : delete I.max_iterations, r("update-node", { config: I });
    }
    function p(I) {
      const S = Number(I);
      u.value = Number.isFinite(S) ? S : 0, d();
    }
    function h(I) {
      c.value = I, d();
    }
    const w = X(""), b = X(8), m = X(!1), $ = j(() => Vv(n.upstreamSchema, !0)), C = [
      { label: "Stop — fail this step at the first failed item", value: !1 },
      { label: "Continue — attempt every item, collect each result or error", value: !0 }
    ];
    Ne(() => n.node?.id, () => {
      if (!Bo(n.node?.kind)) return;
      const I = GS(n.node?.kind, o.value);
      w.value = I.sourceKey, b.value = I.batchSize, m.value = I.continueOnError;
    }, { immediate: !0 });
    function E() {
      r("update-node", YS(o.value, {
        sourceKey: w.value,
        batchSize: b.value,
        continueOnError: m.value
      }));
    }
    function g(I) {
      w.value = I || "", E();
    }
    function x(I) {
      m.value = I, E();
    }
    function k(I) {
      const S = Number(I);
      b.value = Math.max(1, Math.round(Number.isFinite(S) ? S : 1)), E();
    }
    const B = X("wait_all"), O = X("object"), A = [
      { label: "Wait for all — every incoming path must finish first", value: "wait_all" },
      { label: "First wins — continue as soon as one path arrives", value: "first_wins" }
    ], R = [
      { label: "Object — merge each path’s output by key", value: "object" },
      { label: "Array — collect each path’s output as a list", value: "array" }
    ];
    Ne(() => n.node?.id, () => {
      Zo(n.node?.kind) && (B.value = zS(n.node?.kind, o.value), O.value = HS(o.value));
    }, { immediate: !0 });
    const D = j(
      () => B.value === "wait_all" && n.combineBranchConflict ? WS(n.combineBranchConflict) : ""
    );
    function T() {
      r("update-node", US(o.value, B.value, O.value));
    }
    function H(I) {
      I && (B.value = I, T());
    }
    function _(I) {
      I && (O.value = I, T());
    }
    return (I, S) => e.node.kind === "branch" ? (y(), N(de, { key: 0 }, [
      S[1] || (S[1] = v("p", { class: "wf-panel-hint" }, [
        ge("Set the condition, then connect "),
        v("strong", null, "True"),
        ge(" and "),
        v("strong", null, "False"),
        ge(" to the steps that should run. Exactly one path runs.")
      ], -1)),
      S[2] || (S[2] = v("div", { class: "wf-panel-label" }, "Condition", -1)),
      F(df, {
        "model-value": i.value,
        schema: e.upstreamSchema,
        "onUpdate:modelValue": a
      }, null, 8, ["model-value", "schema"]),
      F(Bv, {
        "workflow-id": e.workflowId,
        "reset-key": e.node.id,
        "current-config": { predicate: i.value },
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
    ], 64)) : e.node.kind === "cycle" ? (y(), N(de, { key: 1 }, [
      S[4] || (S[4] = v("p", { class: "wf-panel-hint" }, [
        ge("Use it when one step needs to run more than once — retrying a bounded operation or working through repeated passes — until the condition below stops holding. Wire the repeated steps from the "),
        v("strong", null, "each pass"),
        ge(" port; the "),
        v("strong", null, "when done"),
        ge(" port continues after the loop.")
      ], -1)),
      S[5] || (S[5] = v("div", { class: "wf-panel-label" }, "Repeat while", -1)),
      F(df, {
        "model-value": c.value,
        schema: e.upstreamSchema,
        root: "input",
        label: "Repeat while",
        "onUpdate:modelValue": h
      }, null, 8, ["model-value", "schema"]),
      v("p", m4, W(f(zP)), 1),
      S[6] || (S[6] = v("div", { class: "wf-panel-label" }, "Max iterations", -1)),
      F(f(Fo), {
        "model-value": u.value,
        min: 0,
        "use-grouping": !1,
        class: "wf-input",
        placeholder: "8",
        "aria-label": "Max iterations",
        "onUpdate:modelValue": p
      }, null, 8, ["model-value"]),
      v("p", y4, W(f(HP)), 1)
    ], 64)) : f(Bo)(e.node.kind) ? (y(), N(de, { key: 2 }, [
      v("p", w4, W(f(UP)), 1),
      S[7] || (S[7] = v("div", { class: "wf-panel-label" }, "Items to iterate", -1)),
      $.value.length ? (y(), ce(f(Lt), {
        key: 0,
        "model-value": w.value || null,
        options: $.value,
        "option-label": "label",
        "option-value": "path",
        class: "wf-input",
        placeholder: "Choose an array field…",
        "aria-label": "Items to iterate",
        "onUpdate:modelValue": g
      }, null, 8, ["model-value", "options"])) : (y(), ce(f(at), {
        key: 1,
        modelValue: w.value,
        "onUpdate:modelValue": S[0] || (S[0] = (L) => w.value = L),
        class: "wf-input wf-mono",
        placeholder: "items",
        "aria-label": "Source array key",
        onChange: E
      }, null, 8, ["modelValue"])),
      S[8] || (S[8] = v("p", { class: "wf-panel-hint" }, "The upstream field holding the array to fan out over — one run of the body per item.", -1)),
      S[9] || (S[9] = v("div", { class: "wf-panel-label" }, "Batch size", -1)),
      F(f(Fo), {
        "model-value": b.value,
        min: 1,
        "use-grouping": !1,
        class: "wf-input",
        "aria-label": "Batch size",
        "onUpdate:modelValue": k
      }, null, 8, ["model-value"]),
      v("p", b4, W(f(qP)), 1),
      S[10] || (S[10] = v("div", { class: "wf-panel-label" }, "If an item fails", -1)),
      F(f(Lt), {
        "model-value": m.value,
        options: C,
        "option-label": "label",
        "option-value": "value",
        class: "wf-input",
        "aria-label": "If an item fails",
        "onUpdate:modelValue": x
      }, null, 8, ["model-value"]),
      v("p", k4, W(m.value ? f(WP) : f(jP)), 1)
    ], 64)) : f(Zo)(e.node.kind) ? (y(), N(de, { key: 3 }, [
      S[11] || (S[11] = v("p", { class: "wf-panel-hint" }, "Use it to bring several paths back into one. Choose below whether it waits for every path to finish or continues on the first to arrive.", -1)),
      S[12] || (S[12] = v("div", { class: "wf-panel-label" }, "When to continue", -1)),
      F(f(Lt), {
        "model-value": B.value,
        options: A,
        "option-label": "label",
        "option-value": "value",
        class: "wf-input",
        "aria-label": "When to continue",
        "onUpdate:modelValue": H
      }, null, 8, ["model-value"]),
      v("p", _4, W(B.value === "wait_all" ? "Waits for every incoming path to finish, then continues once. Use it when parallel work must all complete before the next step." : "Continues the moment the first path arrives, without waiting for the rest. Use it to bring Condition paths back together, where only one ever runs."), 1),
      D.value ? (y(), N("p", $4, [
        F(f(re), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        ge(" " + W(D.value), 1)
      ])) : K("", !0),
      S[13] || (S[13] = v("div", { class: "wf-panel-label" }, "Combine as", -1)),
      F(f(Lt), {
        "model-value": O.value,
        options: R,
        "option-label": "label",
        "option-value": "value",
        class: "wf-input",
        "aria-label": "Combine as",
        "onUpdate:modelValue": _
      }, null, 8, ["model-value"]),
      S[14] || (S[14] = v("p", { class: "wf-panel-hint" }, "How the arriving outputs are shaped before they continue.", -1))
    ], 64)) : K("", !0);
  }
}), x4 = { class: "fm-top" }, S4 = {
  key: 0,
  class: "fm-note"
}, C4 = {
  key: 1,
  class: "fm-err"
}, N4 = {
  key: 2,
  class: "fm-armbar"
}, I4 = {
  key: 3,
  class: "fm-contract-missing"
}, T4 = {
  key: 4,
  class: "fm-empty fm-no-mapping"
}, M4 = {
  key: 5,
  class: "fm-cols"
}, O4 = {
  class: "fm-col fm-col--src",
  "aria-label": "Source fields"
}, A4 = { class: "fm-col-hd" }, R4 = { class: "fm-pills" }, D4 = ["aria-expanded", "aria-label", "onClick"], P4 = {
  key: 1,
  class: "fm-twist-sp",
  "aria-hidden": "true"
}, L4 = ["title", "onClick", "onDragstart"], B4 = { class: "fm-pill-name" }, V4 = { class: "fm-pill-type" }, F4 = {
  key: 0,
  class: "fm-empty"
}, z4 = {
  class: "fm-col fm-col--tgt",
  "aria-label": "Target fields"
}, H4 = { class: "fm-col-hd" }, U4 = { class: "fm-raw" }, q4 = ["value", "placeholder"], W4 = {
  key: 1,
  class: "fm-rows"
}, j4 = {
  key: 0,
  class: "fm-empty"
}, G4 = ["data-test", "onDragover", "onDragleave", "onDrop"], Y4 = ["aria-label", "onClick"], X4 = { class: "fm-row-name" }, K4 = {
  key: 0,
  class: "fm-req"
}, Z4 = { class: "fm-row-type" }, J4 = {
  key: 1,
  class: "fm-compat fm-compat--warn",
  title: "This field's type may not match the target"
}, Q4 = {
  key: 0,
  class: "fm-simple-row"
}, e8 = ["value", "aria-label", "onChange"], t8 = { value: "" }, n8 = ["value"], o8 = ["aria-label", "onClick"], r8 = {
  key: 1,
  class: "fm-row-body"
}, i8 = ["value", "aria-label", "onChange"], s8 = {
  key: 0,
  value: "skip"
}, a8 = ["onClick"], l8 = ["value", "placeholder", "aria-label", "onInput"], u8 = ["value", "placeholder", "aria-label", "onInput"], c8 = ["aria-label", "onClick"], d8 = {
  key: 2,
  class: "fm-empty"
}, f8 = /* @__PURE__ */ Se({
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
    const n = e, r = t, o = X([]), i = X(!1), s = X(""), a = X(null), l = X({}), c = X(null), u = X(!1), d = X(!1), p = j(() => n.sourceRoot || "output"), h = j(() => Mh(n.sourceSchema, p.value)), w = j(() => CN(n.sourceSchema, p.value)), b = j(() => h.value.length ? h.value : w.value ? [w.value] : []), m = j(() => cr(n.targetSchema)), $ = j(() => m.value.length > 0), C = j(() => !!a.value), E = j(() => {
      const M = /* @__PURE__ */ new Map(), P = (z) => z.forEach((Q) => {
        M.set(Q.expr, Q), Q.children.length && P(Q.children);
      });
      return P(b.value), M;
    }), g = j(() => {
      const M = [], P = (z) => {
        for (const Q of z)
          M.push(Q), Q.expandable && l.value[Q.path] && P(Q.children);
      };
      return P(b.value), M;
    }), x = j(() => {
      const M = [], P = (z) => z.forEach((Q) => {
        M.push(Q), P(Q.children);
      });
      return P(b.value), M;
    }), k = j(() => i.value ? s.value.trim() ? [] : m.value.filter((M) => M.required).map((M) => M.title || M.key) : Ql(m.value, o.value)), B = j(() => i.value ? "" : TN(m.value, o.value)), O = j(() => po(n.targetSchema)), A = j(() => O.value ? !$.value && !i.value ? "No mapping needed" : $.value ? B.value || (d.value ? "Required fields pass through unchanged" : "All required fields mapped") : "Custom mapping" : "Input fields unavailable"), R = j(() => !!B.value || !O.value), D = j(() => d.value ? "" : i.value ? s.value.trim() : nl(o.value));
    function T() {
      if (a.value = null, d.value = !1, !$.value) {
        s.value = tu(n.modelValue), i.value = s.value !== "", o.value = [];
        return;
      }
      const M = ol(n.targetSchema, n.modelValue), P = (n.modelValue || "").trim() ? [] : Ah(n.sourceSchema, n.targetSchema, p.value), z = new Map(P.map((Q) => [Q.key, Q]));
      o.value = M.rows.map((Q) => z.get(Q.key) || Q), d.value = P.length > 0, s.value = M.raw, i.value = M.raw !== "";
    }
    Ne(() => n.resetKey, T, { immediate: !0 }), Ne(D, (M) => r("update:modelValue", M)), Ne(k, (M) => r("update:missing", M), { immediate: !0 });
    function H(M) {
      return o.value.find((P) => P.key === M) || { key: M, mode: "skip", value: "" };
    }
    function _(M) {
      return (M.mode === "expr" || M.mode === "static") && (M.value ?? "") !== "";
    }
    function I(M) {
      const P = H(M.key);
      if (P.mode !== "expr" || !P.value) return "neutral";
      const z = E.value.get(P.value.trim());
      return z ? MN(z.type, M.type) : "neutral";
    }
    function S(M) {
      a.value = a.value === M ? null : M;
    }
    function L(M) {
      l.value = { ...l.value, [M]: !l.value[M] };
    }
    function V(M, P) {
      d.value = !1, o.value = o.value.map((z) => z.key === M ? { ...z, mode: "expr", value: P } : z);
    }
    function q(M) {
      a.value && (V(M, a.value), a.value = null);
    }
    function J(M, P) {
      P ? V(M, P) : Z(M), a.value = null;
    }
    function ie(M, P) {
      d.value = !1, o.value = o.value.map((z) => z.key === M ? { ...z, mode: P } : z);
    }
    function fe(M, P) {
      d.value = !1, o.value = o.value.map((z) => z.key === M ? { ...z, value: P } : z);
    }
    function Z(M) {
      d.value = !1;
      const P = m.value.find((z) => z.key === M);
      o.value = o.value.map((z) => z.key === M ? { key: M, mode: P?.required ? "static" : "skip", value: "", type: z.type } : z), a.value = null;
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
      const z = M.dataTransfer?.getData("text/plain") || a.value;
      z && (V(P, z), a.value = null), c.value = null;
    }
    function U() {
      d.value = !1, s.value = nl(o.value), i.value = !0, a.value = null;
    }
    function le() {
      const M = ol(n.targetSchema, s.value);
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
    return (M, P) => (y(), N("div", {
      class: Ee(["fm", { "fm--armed": C.value }]),
      onKeydown: Oe
    }, [
      v("div", x4, [
        v("span", {
          class: Ee(["fm-status", R.value ? "fm-status--warn" : "fm-status--ok"])
        }, [
          F(f(re), {
            icon: R.value ? "tabler:alert-triangle" : "tabler:circle-check",
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          v("span", null, W(A.value), 1)
        ], 2),
        e.showAssist && O.value ? (y(), N("button", {
          key: 0,
          type: "button",
          class: "fm-ai",
          onClick: P[0] || (P[0] = (z) => e.assistPending ? r("cancel-assist") : r("assist"))
        }, [
          F(f(re), {
            icon: e.assistPending ? "tabler:x" : "tabler:wand",
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          v("span", null, W(e.assistPending ? "Cancel" : "Draft with AI"), 1)
        ])) : K("", !0)
      ]),
      e.assistPending ? (y(), N("p", S4, "Drafting a field mapping…")) : e.assistError ? (y(), N("p", C4, [
        F(f(re), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        ge(" " + W(e.assistError), 1)
      ])) : K("", !0),
      C.value ? (y(), N("div", N4, [
        F(f(re), {
          icon: "tabler:pointer",
          "aria-hidden": "true"
        }),
        v("span", null, [
          P[2] || (P[2] = ge("Mapping ", -1)),
          v("code", null, W(a.value), 1),
          P[3] || (P[3] = ge(" — pick a target field, or press Esc.", -1))
        ])
      ])) : K("", !0),
      e.simple && !O.value ? (y(), N("div", I4, [
        F(f(re), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        P[4] || (P[4] = v("span", null, "This step’s input fields didn’t load. Refresh the step before mapping it.", -1))
      ])) : !$.value && !i.value ? (y(), N("p", T4, " This step takes no input fields, so the connection passes through without a mapping. ")) : (y(), N("div", M4, [
        v("section", O4, [
          v("div", A4, W(e.sourceTitle || "From"), 1),
          v("div", R4, [
            (y(!0), N(de, null, Te(g.value, (z) => (y(), N("div", {
              key: z.expr,
              class: "fm-pill-row",
              style: Ge({ "--fm-depth": `${z.depth * 14}px` })
            }, [
              z.expandable ? (y(), N("button", {
                key: 0,
                type: "button",
                class: "fm-twist",
                "aria-expanded": !!l.value[z.path],
                "aria-label": `Expand ${z.name}`,
                onClick: (Q) => L(z.path)
              }, [
                F(f(re), {
                  icon: l.value[z.path] ? "tabler:chevron-down" : "tabler:chevron-right",
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ], 8, D4)) : (y(), N("span", P4)),
              v("button", {
                type: "button",
                class: Ee(["fm-pill", { "is-sel": a.value === z.expr }]),
                draggable: "true",
                title: z.description || z.expr,
                onClick: (Q) => S(z.expr),
                onDragstart: (Q) => ee(Q, z.expr)
              }, [
                v("span", B4, W(z.name), 1),
                v("span", V4, W(z.type), 1)
              ], 42, L4)
            ], 4))), 128)),
            g.value.length ? K("", !0) : (y(), N("p", F4, " No fields are available from the previous step yet. "))
          ])
        ]),
        v("section", z4, [
          v("div", H4, W(e.targetTitle || "To"), 1),
          i.value && (!e.simple || u.value) ? (y(), N(de, { key: 0 }, [
            v("label", U4, [
              P[5] || (P[5] = v("span", { class: "fm-raw-lbl" }, "Expression", -1)),
              v("textarea", {
                class: "fm-raw-input",
                value: s.value,
                rows: "4",
                spellcheck: "false",
                placeholder: ae.value,
                "aria-label": "Mapping expression",
                onInput: _e
              }, null, 40, q4)
            ]),
            P[6] || (P[6] = v("p", { class: "fm-hint" }, "Build the complete input with one expression.", -1))
          ], 64)) : i.value ? (y(), N("p", d8, "A custom mapping is configured. Open Advanced mapping to inspect it.")) : (y(), N("div", W4, [
            m.value.length ? K("", !0) : (y(), N("p", j4, "This target takes no input — nothing to map.")),
            (y(!0), N(de, null, Te(m.value, (z) => (y(), N("div", {
              key: z.key,
              class: Ee(["fm-row", {
                "fm-row--needed": z.required && k.value.includes(z.title || z.key),
                "is-drop": c.value === z.key,
                "is-mapped": _(H(z.key))
              }]),
              "data-test": `fm-row-${z.key}`,
              onDragover: (Q) => te(Q, z.key),
              onDragleave: (Q) => Y(z.key),
              onDrop: (Q) => G(Q, z.key)
            }, [
              v("button", {
                type: "button",
                class: "fm-row-hd",
                "aria-label": C.value ? `Map ${a.value} into ${z.title}` : z.title,
                onClick: (Q) => q(z.key)
              }, [
                v("span", X4, W(z.title), 1),
                z.required ? (y(), N("span", K4, "required")) : K("", !0),
                v("span", Z4, W(z.type || "any"), 1),
                I(z) === "mismatch" ? (y(), N("span", J4, "type?")) : K("", !0),
                C.value ? (y(), ce(f(re), {
                  key: 2,
                  class: "fm-row-drop",
                  icon: "tabler:arrow-bar-to-down",
                  "aria-hidden": "true"
                })) : K("", !0)
              ], 8, Y4),
              e.simple && !u.value ? (y(), N("div", Q4, [
                v("select", {
                  class: "fm-simple-value",
                  value: H(z.key).mode === "expr" ? H(z.key).value : "",
                  "aria-label": `Choose a source field for ${z.title}`,
                  onChange: (Q) => J(z.key, Q.target.value)
                }, [
                  v("option", t8, W(we(H(z.key))), 1),
                  (y(!0), N(de, null, Te(x.value, (Q) => (y(), N("option", {
                    key: Q.expr,
                    value: Q.expr
                  }, W(Q.name), 9, n8))), 128))
                ], 40, e8),
                _(H(z.key)) ? (y(), N("button", {
                  key: 0,
                  type: "button",
                  class: "fm-clear",
                  "aria-label": `Clear ${z.title}`,
                  title: "Clear",
                  onClick: (Q) => Z(z.key)
                }, [
                  F(f(re), {
                    icon: "tabler:x",
                    "aria-hidden": "true"
                  })
                ], 8, o8)) : K("", !0)
              ])) : (y(), N("div", r8, [
                v("select", {
                  class: "fm-mode",
                  value: H(z.key).mode,
                  "aria-label": `How to fill ${z.title}`,
                  onChange: (Q) => ie(z.key, Q.target.value)
                }, [
                  P[7] || (P[7] = v("option", { value: "expr" }, "Field / expression", -1)),
                  P[8] || (P[8] = v("option", { value: "static" }, "Fixed value", -1)),
                  z.required ? K("", !0) : (y(), N("option", s8, "Leave empty"))
                ], 40, i8),
                H(z.key).mode === "skip" ? (y(), N("button", {
                  key: 0,
                  type: "button",
                  class: "fm-cell fm-cell--empty",
                  onClick: (Q) => q(z.key)
                }, W(C.value ? "Drop it here" : "Left empty"), 9, a8)) : H(z.key).mode === "static" ? (y(), N("input", {
                  key: 1,
                  class: "fm-cell fm-input",
                  value: H(z.key).value,
                  placeholder: z.description || "value",
                  "aria-label": `${z.title} fixed value`,
                  onInput: (Q) => fe(z.key, Q.target.value)
                }, null, 40, l8)) : (y(), N("input", {
                  key: 2,
                  class: "fm-cell fm-input fm-mono",
                  value: H(z.key).value,
                  placeholder: a.value || `${p.value}.field`,
                  "aria-label": `${z.title} expression`,
                  onInput: (Q) => fe(z.key, Q.target.value)
                }, null, 40, u8)),
                _(H(z.key)) ? (y(), N("button", {
                  key: 3,
                  type: "button",
                  class: "fm-clear",
                  "aria-label": `Clear ${z.title}`,
                  title: "Clear",
                  onClick: (Q) => Z(z.key)
                }, [
                  F(f(re), {
                    icon: "tabler:x",
                    "aria-hidden": "true"
                  })
                ], 8, c8)) : K("", !0)
              ]))
            ], 42, G4))), 128))
          ]))
        ])
      ])),
      e.simple && ($.value || i.value) ? (y(), N("button", {
        key: 6,
        type: "button",
        class: "fm-linkbtn",
        onClick: P[1] || (P[1] = (z) => u.value = !u.value)
      }, W(u.value ? "Hide advanced mapping" : "Advanced mapping"), 1)) : $.value && !i.value ? (y(), N("button", {
        key: 7,
        type: "button",
        class: "fm-linkbtn",
        onClick: U
      }, " Write the whole expression myself ")) : $.value && i.value ? (y(), N("button", {
        key: 8,
        type: "button",
        class: "fm-linkbtn",
        onClick: le
      }, " Back to fields ")) : K("", !0),
      e.simple && u.value && $.value && !i.value ? (y(), N("button", {
        key: 9,
        type: "button",
        class: "fm-linkbtn",
        onClick: U
      }, " Edit the complete expression ")) : K("", !0),
      e.simple && u.value && $.value && i.value ? (y(), N("button", {
        key: 10,
        type: "button",
        class: "fm-linkbtn",
        onClick: le
      }, " Back to field mapping ")) : K("", !0)
    ], 34));
  }
}), Vi = "The assistant couldn’t generate a mapping.", Fv = 11e4;
function zv(e) {
  if (Df(e) === 404) return "The mapping assistant isn’t available yet.";
  const t = e?.response?.data;
  return t ? Xn(t, e instanceof Error && e.message ? e.message : Vi) : e instanceof Error && e.message ? e.message : Vi;
}
async function p8(e, t, n, r, o = {}, i) {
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
    const { data: a } = await fo.post(`/api/v1/workflows/${encodeURIComponent(e)}/assist/edge`, s, { timeout: Fv, signal: i });
    return a && a.success === !1 ? { error: Xn(a, Vi) } : a && typeof a.transform == "string" ? { transform: a.transform } : { error: "The assistant returned no mapping." };
  } catch (s) {
    return { error: zv(s) };
  }
}
async function h8(e, t, n, r, o, i, s, a = {}, l) {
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
    const { data: u } = await fo.post(`/api/v1/workflows/${encodeURIComponent(e)}/assist/edge`, c, { timeout: Fv, signal: l });
    return u && u.success === !1 ? { error: Xn(u, Vi) } : u?.kind === "mapping" && typeof u.transform == "string" ? { kind: "mapping", transform: u.transform, summary: typeof u.summary == "string" ? u.summary : "" } : u?.kind === "condition" && typeof u.predicate == "string" ? { kind: "condition", predicate: u.predicate, summary: typeof u.summary == "string" ? u.summary : "" } : u?.kind === "failure_route" && typeof u.available == "boolean" && u.source_port === "failed" ? { kind: "failure_route", available: u.available, source_port: "failed", summary: typeof u.summary == "string" ? u.summary : "" } : u?.kind === "insert_node" && typeof u.block_id == "string" && typeof u.block_title == "string" ? { kind: "insert_node", block_id: u.block_id, block_title: u.block_title, summary: typeof u.summary == "string" ? u.summary : "" } : { error: "The assistant returned no usable connection preview." };
  } catch (c) {
    return { error: zv(c) };
  }
}
function v8(e) {
  return "transform" in e && typeof e.transform == "string";
}
function g8(e) {
  return "kind" in e;
}
const m8 = { class: "wf-edge-route" }, y8 = ["title"], w8 = ["title"], b8 = { class: "wf-panel-foot" }, k8 = /* @__PURE__ */ Se({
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
    Ne(() => n.edge?.id, () => {
      l(), o.value = n.edge?.transform || "", i.value = null;
    }, { immediate: !0 });
    const c = j(() => `${n.edge?.id || ""}:${s.value}`);
    function u(w) {
      o.value = w, r("update-edge", { transform: w });
    }
    async function d(w) {
      try {
        const b = await Vf(n.workflowId, 5);
        for (const m of b) {
          const $ = await Ff(n.workflowId, m.run_id, w), C = Gy($);
          if (C != null) return C;
        }
      } catch {
      }
      return null;
    }
    async function p() {
      if (!n.edge) return;
      l();
      const w = new AbortController(), b = n.edge.id;
      a = w, i.value = { kind: "loading" };
      const m = await d(n.edge.source_id);
      if (w.signal.aborted || a !== w || n.edge.id !== b) return;
      const $ = await p8(
        n.workflowId,
        { id: n.edge.id, source_id: n.edge.source_id, target_id: n.edge.target_id, transform: o.value },
        n.edgeUpstreamSchema,
        n.edgeDownstreamSchema,
        m != null ? { upstreamSample: m } : {},
        w.signal
      );
      w.signal.aborted || a !== w || n.edge.id !== b || (a = null, v8($) ? (o.value = $.transform, r("update-edge", { transform: $.transform }), i.value = null, s.value++) : i.value = { kind: "error", message: $.error });
    }
    function h() {
      l();
    }
    return lt(l), (w, b) => (y(), N(de, null, [
      b[2] || (b[2] = v("div", { class: "wf-panel-hdr wf-panel-hdr--edge" }, [
        v("span", { class: "wf-panel-hdr-kind" }, "Connection")
      ], -1)),
      v("h3", m8, [
        v("span", {
          class: "wf-edge-route-name",
          title: e.sourceTitle || "Previous step"
        }, W(e.sourceTitle || "Previous step"), 9, y8),
        F(f(re), {
          icon: "tabler:arrow-right",
          "aria-hidden": "true"
        }),
        v("span", {
          class: "wf-edge-route-name",
          title: e.targetTitle || "Next step"
        }, W(e.targetTitle || "Next step"), 9, w8)
      ]),
      b[3] || (b[3] = v("p", { class: "wf-panel-how" }, "Choose what the next step receives. Matching fields are connected automatically.", -1)),
      b[4] || (b[4] = v("div", { class: "wf-panel-label" }, "Data", -1)),
      F(f8, {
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
      v("div", b8, [
        F(f(be), {
          severity: "danger",
          onClick: b[0] || (b[0] = (m) => r("remove-edge"))
        }, {
          default: se(() => [
            F(f(re), {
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
}), _8 = { class: "wf-panel-hdr wf-panel-hdr--note" }, $8 = { class: "wf-panel-hdr-kind" }, E8 = { class: "wf-sr-only" }, x8 = { class: "wf-panel-foot" }, S8 = /* @__PURE__ */ Se({
  __name: "NotePanel",
  props: {
    note: {}
  },
  emits: ["update-note", "remove-note"],
  setup(e, { emit: t }) {
    const n = e, r = t, o = j(() => n.note?.kind === "frame"), i = [...Kl], s = j({
      get: () => n.note?.color || "amber",
      set: (l) => r("update-note", { color: l })
    }), a = X("");
    return Ne(() => n.note?.id, () => {
      a.value = n.note?.text || "";
    }, { immediate: !0 }), (l, c) => (y(), N(de, null, [
      v("div", _8, [
        v("span", $8, W(o.value ? "Frame" : "Note"), 1)
      ]),
      F(f(ci), {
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
            class: Ee(["wf-note-color-dot", f(Zl)(u.key).replace("wf-note--", "wf-swatch--")]),
            "aria-hidden": "true"
          }, null, 2),
          v("span", E8, W(u.key), 1)
        ]),
        _: 1
      }, 8, ["modelValue", "aria-label"]),
      o.value ? (y(), N(de, { key: 0 }, [
        c[7] || (c[7] = v("div", { class: "wf-panel-label" }, "Title", -1)),
        F(f(at), {
          modelValue: a.value,
          "onUpdate:modelValue": c[1] || (c[1] = (u) => a.value = u),
          class: "wf-input",
          placeholder: "Frame title",
          "aria-label": "Frame title",
          onChange: c[2] || (c[2] = (u) => r("update-note", { text: a.value })),
          onKeydown: c[3] || (c[3] = Je((u) => r("update-note", { text: a.value }), ["enter"]))
        }, null, 8, ["modelValue"]),
        c[8] || (c[8] = v("p", { class: "wf-panel-hint" }, "A colored background region — drag steps onto it to group them, and resize it from its corners.", -1))
      ], 64)) : (y(), N(de, { key: 1 }, [
        F(f(Nl), {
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
      v("div", x8, [
        F(f(be), {
          severity: "danger",
          onClick: c[6] || (c[6] = (u) => r("remove-note"))
        }, {
          default: se(() => [
            F(f(re), {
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
function C8(e) {
  const t = Dy(e), n = t?.properties;
  if (!n || typeof n != "object") return;
  const r = new Set(Array.isArray(t.required) ? t.required.map(String) : []), o = {};
  for (const [i, s] of Object.entries(n)) {
    const a = s && typeof s == "object" ? { ...s } : {};
    r.has(i) && (a.required = !0), o[i] = a;
  }
  return Object.keys(o).length ? o : void 0;
}
function N8(e) {
  const t = C8(e);
  return t ? { config_schema: t } : null;
}
const I8 = { class: "wf-panel" }, T8 = { class: "wf-panel-hdr-kind" }, M8 = { class: "wf-panel-how" }, O8 = {
  class: "wf-ins-tabs",
  role: "tablist",
  "aria-label": "Step inspector tabs"
}, A8 = ["aria-selected"], R8 = ["aria-selected"], D8 = ["aria-selected"], P8 = {
  key: 0,
  class: "wf-ins-tab-dot",
  title: "Test output pinned",
  "aria-hidden": "true"
}, L8 = ["aria-selected"], B8 = {
  class: "wf-ins-pane",
  role: "tabpanel",
  "aria-label": "Settings"
}, V8 = { class: "wf-boundary-tag" }, F8 = { class: "wf-panel-hint" }, z8 = {
  key: 0,
  class: "wf-panel-hint"
}, H8 = {
  key: 1,
  class: "wf-mod-panel"
}, U8 = { class: "wf-mod-panel-bar" }, q8 = { class: "wf-mod-panel-title" }, W8 = {
  key: 0,
  class: "wf-mod-panel-pill"
}, j8 = { class: "wf-mod-panel-inner" }, G8 = { class: "wf-panel-label" }, Y8 = {
  key: 0,
  class: "wf-panel-hint"
}, X8 = {
  key: 0,
  class: "wf-panel-label"
}, K8 = {
  key: 1,
  class: "wf-panel-hint"
}, Z8 = { class: "wf-panel-hint" }, J8 = {
  key: 4,
  class: "wf-ins-card"
}, Q8 = ["onClick"], eL = {
  class: "wf-ins-pane",
  role: "tabpanel",
  "aria-label": "Input"
}, tL = { class: "wf-ins-card" }, nL = { class: "wf-ins-card-title" }, oL = {
  key: 0,
  class: "wf-ins-card-meta"
}, rL = {
  key: 1,
  class: "wf-panel-hint"
}, iL = { class: "wf-ins-card" }, sL = {
  key: 1,
  class: "wf-panel-hint"
}, aL = {
  class: "wf-ins-pane",
  role: "tabpanel",
  "aria-label": "Output"
}, lL = { class: "wf-pin-bar" }, uL = { class: "wf-pin-bar-txt" }, cL = {
  key: 0,
  class: "wf-ins-card"
}, dL = {
  key: 0,
  class: "wf-pin-err"
}, fL = { class: "wf-pin-actions" }, pL = { class: "wf-ins-card" }, hL = { class: "wf-ins-card-title" }, vL = {
  key: 1,
  class: "wf-panel-hint"
}, gL = {
  key: 1,
  class: "wf-ins-card"
}, mL = { class: "wf-ins-card" }, yL = {
  class: "wf-ins-pane",
  role: "tabpanel",
  "aria-label": "Retries"
}, wL = {
  key: 1,
  class: "wf-ins-card"
}, bL = { class: "wf-ins-card" }, kL = { class: "wf-ins-kv" }, _L = {
  key: 0,
  class: "is-ok"
}, $L = {
  key: 1,
  class: "is-warn"
}, EL = {
  key: 0,
  class: "wf-panel-foot"
}, xL = { class: "wf-panel-hint wf-panel-pinned-note" }, SL = {
  key: 1,
  class: "wf-panel-foot"
}, CL = "wc-schema-form", ff = /* @__PURE__ */ Se({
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
    Ne(() => n.node?.id, () => {
      o.value = "settings", i.value = !1, a.value = "";
    });
    const l = j(() => n.node ? Vo(n.node.kind, n.node.ref) : null), c = X({});
    Ne(() => [n.node?.id, n.node?.config], () => {
      c.value = { ...n.node?.config };
    }, { immediate: !0, flush: "sync" });
    function u(ae) {
      c.value = ae, r("update-node", { config: ae });
    }
    const d = j(() => n.node?.kind === "block" && !!n.node.ref), p = j(() => n.node?.ref ? ys[n.node.ref]?.execution : void 0), h = j(() => d.value && ["function", "tool"].includes(p.value?.kind || "")), w = j(() => d.value && _y(n.node?.ref)), b = j(() => {
      const ae = n.node?.ref || "";
      if (!ae) return "";
      const M = ae.split(":")[0] || "", P = M.split("."), z = P[P.length - 1] || M;
      return z ? `${z.charAt(0).toUpperCase()}${z.slice(1)} module` : "";
    }), m = j(() => !n.node || !d.value ? null : N8(Iu(n.node.ref))), $ = j(() => n.node?.ref === "kickside.inbox:block.review" && m.value?.config_schema.assignee?.readOnly === !0), C = j(() => $.value && typeof c.value.assignee == "string" && c.value.assignee !== ""), E = j(() => {
      const ae = m.value;
      if (!ae || !$.value) return ae;
      const M = { ...ae.config_schema };
      return delete M.assignee, { config_schema: M };
    });
    function g() {
      if (!C.value) return;
      const ae = { ...c.value };
      delete ae.assignee, u(ae);
    }
    const x = j(() => n.node && d.value ? $y(n.node.ref) : void 0), k = j(() => Py(E.value, "workflow-extension-node")), B = j(() => Ly(E.value, "workflow-extension-node")), O = j(() => {
      const ae = B.value && typeof B.value == "object" ? B.value.properties : null;
      return ae && typeof ae == "object" && !Array.isArray(ae) ? Object.keys(ae) : [];
    }), A = j(() => Object.fromEntries(
      O.value.filter((ae) => c.value[ae] !== void 0).map((ae) => [ae, c.value[ae]])
    )), R = j(() => !!n.node && bl(n.node.kind)), D = j(() => !!n.node && (R.value || n.node.pinned === !0 || !!n.node.boundary)), T = j(() => n.node && R.value ? Ey[n.node.kind] : ""), H = j(() => {
      const ae = c.value[T.value];
      return ae && typeof ae == "object" && !Array.isArray(ae) ? ae : { type: "object", properties: {} };
    }), _ = j(() => n.node?.kind === "start" ? "Expected input" : n.node?.kind === "finish" ? "Result" : "Error details");
    function I(ae) {
      T.value && u({ ...c.value, [T.value]: ae });
    }
    function S(ae) {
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
      return ae === "branch" || ae === "cycle" || Bo(ae) || Zo(ae);
    }), fe = X("");
    Ne(() => n.node?.id, () => {
      fe.value = Ze(n.node?.title, n.node?.ref);
    }, { immediate: !0 });
    function Z() {
      const ae = fe.value.trim();
      n.node && ae && ae !== n.node.title && r("update-node", { title: ae });
    }
    function ee(ae) {
      if (!ae || typeof ae != "object" || Array.isArray(ae)) return [];
      const M = ae.properties;
      return !M || typeof M != "object" || Array.isArray(M) ? [] : Object.entries(M).map(([P, z]) => {
        const Q = z && typeof z == "object" && !Array.isArray(z) ? String(z.type || "any") : "any";
        return { key: P, type: Q };
      });
    }
    const te = j(() => ee(n.nodeUpstreamSchema)), Y = j(() => {
      if (!n.node) return [];
      const ae = n.node.output_schema ?? (n.node.ref ? ys[n.node.ref]?.output_schema : void 0) ?? n.node.child_interface?.output_schema;
      return ee(ae);
    }), G = j(() => {
      if (!n.node) return [];
      const ae = n.node.error_schema ?? (n.node.ref ? ys[n.node.ref]?.error_schema : void 0) ?? Mf;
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
    return (ae, M) => (y(), N("aside", I8, [
      F(f(be), {
        class: "wf-panel-close",
        text: "",
        rounded: "",
        severity: "secondary",
        title: "Close",
        "aria-label": "Close inspector",
        onClick: M[0] || (M[0] = (P) => r("close"))
      }, {
        default: se(() => [
          F(f(re), {
            icon: "tabler:x",
            "aria-hidden": "true"
          })
        ]),
        _: 1
      }),
      e.node && l.value ? (y(), N(de, { key: 0 }, [
        v("div", {
          class: Ee(["wf-panel-hdr", f(If)(l.value.hueVar)])
        }, [
          M[15] || (M[15] = v("span", { class: "wf-panel-hdr-dot" }, null, -1)),
          v("span", T8, W(l.value.label), 1)
        ], 2),
        F(f(at), {
          modelValue: fe.value,
          "onUpdate:modelValue": M[1] || (M[1] = (P) => fe.value = P),
          class: "wf-panel-title-input",
          "aria-label": "Step title",
          onChange: Z,
          onKeydown: Je(Z, ["enter"])
        }, null, 8, ["modelValue"]),
        v("p", M8, W(l.value.blurb), 1),
        v("nav", O8, [
          v("button", {
            type: "button",
            role: "tab",
            class: Ee(["wf-ins-tab", o.value === "settings" && "is-active"]),
            "aria-selected": o.value === "settings",
            onClick: M[2] || (M[2] = (P) => o.value = "settings")
          }, "Settings", 10, A8),
          v("button", {
            type: "button",
            role: "tab",
            class: Ee(["wf-ins-tab", o.value === "input" && "is-active"]),
            "aria-selected": o.value === "input",
            onClick: M[3] || (M[3] = (P) => o.value = "input")
          }, "Input", 10, R8),
          v("button", {
            type: "button",
            role: "tab",
            class: Ee(["wf-ins-tab", o.value === "output" && "is-active"]),
            "aria-selected": o.value === "output",
            onClick: M[4] || (M[4] = (P) => o.value = "output")
          }, [
            M[16] || (M[16] = v("span", null, "Output", -1)),
            e.hasPinnedOutput ? (y(), N("span", P8)) : K("", !0)
          ], 10, D8),
          v("button", {
            type: "button",
            role: "tab",
            class: Ee(["wf-ins-tab", o.value === "retries" && "is-active"]),
            "aria-selected": o.value === "retries",
            onClick: M[5] || (M[5] = (P) => o.value = "retries")
          }, "Retries", 10, L8)
        ]),
        mn(v("div", B8, [
          R.value ? (y(), N(de, { key: 0 }, [
            v("div", V8, [
              F(f(re), {
                icon: "tabler:lock",
                "aria-hidden": "true"
              }),
              M[17] || (M[17] = v("span", null, "Workflow boundary · can’t be removed", -1))
            ]),
            F(Il, {
              mode: "schema",
              "model-value": H.value,
              "reset-key": e.node.id,
              surface: `workflow.boundary.${e.node.kind}`,
              label: _.value,
              onChange: I
            }, null, 8, ["model-value", "reset-key", "surface", "label"]),
            v("p", F8, W(e.node.kind === "start" ? "Describe what someone provides when this Workflow starts." : e.node.kind === "finish" ? "Describe what a successful run returns." : "Describe what a failed run returns."), 1)
          ], 64)) : K("", !0),
          d.value ? (y(), N(de, { key: 1 }, [
            $.value ? (y(), N(de, { key: 0 }, [
              M[19] || (M[19] = v("p", { class: "wf-panel-hint" }, "Review goes to the person running this Flow.", -1)),
              C.value ? (y(), N("p", z8, "This step has a saved assignee from an earlier version.")) : K("", !0),
              C.value ? (y(), ce(f(be), {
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
            x.value ? (y(), N("div", H8, [
              v("div", U8, [
                v("span", q8, W(l.value.label) + " Configuration", 1),
                b.value ? (y(), N("span", W8, W(b.value), 1)) : K("", !0)
              ]),
              v("div", j8, [
                F(Xr, {
                  tag: x.value,
                  schema: f(Iu)(e.node.ref),
                  config: c.value,
                  onChange: S
                }, null, 8, ["tag", "schema", "config"])
              ])
            ])) : k.value ? (y(), N(de, { key: 2 }, [
              v("div", G8, W(w.value ? "Fixed input overrides" : k.value.title || "Configuration"), 1),
              w.value ? (y(), N("p", Y8, " Optional fixed values override matching inputs from the connection. Leave them empty to use incoming data. ")) : K("", !0),
              F(Xr, {
                tag: k.value.tag,
                schema: k.value.schema,
                config: c.value,
                attrs: { value: c.value },
                onChange: L
              }, null, 8, ["tag", "schema", "config", "attrs"])
            ], 64)) : K("", !0),
            !x.value && B.value ? (y(), N(de, { key: 3 }, [
              k.value ? K("", !0) : (y(), N("div", X8, W(w.value ? "Fixed input overrides" : "Configuration"), 1)),
              w.value && !k.value ? (y(), N("p", K8, " Optional fixed values override matching inputs from the connection. Leave them empty to use incoming data. ")) : K("", !0),
              F(Bv, {
                "workflow-id": e.workflowId,
                "reset-key": e.node.id,
                "config-schema": B.value,
                "current-config": A.value,
                "upstream-schema": e.nodeUpstreamSchema,
                onAccept: V,
                onUndo: V
              }, null, 8, ["workflow-id", "reset-key", "config-schema", "current-config", "upstream-schema"]),
              F(Xr, {
                tag: CL,
                schema: B.value,
                config: c.value,
                onChange: S
              }, null, 8, ["schema", "config"])
            ], 64)) : K("", !0)
          ], 64)) : K("", !0),
          f(Tf)(e.node.kind) ? (y(), N(de, { key: 2 }, [
            M[20] || (M[20] = v("div", { class: "wf-panel-label" }, "Workflow", -1)),
            F(EP, {
              "workflow-id": n.workflowId,
              "selected-id": q.value,
              "upstream-schema": n.nodeUpstreamSchema,
              onSelect: J
            }, null, 8, ["workflow-id", "selected-id", "upstream-schema"]),
            v("p", Z8, W(f(GP)), 1)
          ], 64)) : K("", !0),
          ie.value ? (y(), ce(E4, {
            key: 3,
            "workflow-id": e.workflowId,
            node: e.node,
            "upstream-schema": e.nodeUpstreamSchema,
            "combine-branch-conflict": e.combineBranchConflict,
            onUpdateNode: M[6] || (M[6] = (P) => r("update-node", P))
          }, null, 8, ["workflow-id", "node", "upstream-schema", "combine-branch-conflict"])) : K("", !0),
          e.nodeOutEdges && e.nodeOutEdges.length ? (y(), N("div", J8, [
            M[21] || (M[21] = v("div", { class: "wf-ins-card-title" }, "Connected Ports", -1)),
            (y(!0), N(de, null, Te(e.nodeOutEdges, (P) => (y(), N("button", {
              key: P.edgeId,
              type: "button",
              class: "wf-ins-kv wf-ins-kv--btn",
              onClick: (z) => r("select-edge", P.edgeId)
            }, [
              v("span", null, W(P.portLabel), 1),
              v("code", {
                class: Ee(P.tone === "err" && "is-err")
              }, "→ " + W(P.targetTitle), 3)
            ], 8, Q8))), 128))
          ])) : K("", !0)
        ], 512), [
          [So, o.value === "settings"]
        ]),
        mn(v("div", eL, [
          v("div", tL, [
            v("div", nL, [
              M[22] || (M[22] = v("span", null, "Upstream Input Payload", -1)),
              e.upstreamSourceTitle ? (y(), N("span", oL, W(e.upstreamSourceTitle), 1)) : K("", !0)
            ]),
            U.value != null ? (y(), ce(Pu, {
              key: 0,
              text: f(Du)(U.value)
            }, null, 8, ["text"])) : (y(), N("p", rL, "Run this workflow or pin an upstream step’s output to inspect live incoming data."))
          ]),
          v("div", iL, [
            M[23] || (M[23] = v("div", { class: "wf-ins-card-title" }, "Expected Upstream Fields", -1)),
            te.value.length ? (y(!0), N(de, { key: 0 }, Te(te.value, (P) => (y(), N("div", {
              key: P.key,
              class: "wf-ins-kv"
            }, [
              v("span", null, W(P.key), 1),
              v("code", null, W(P.type), 1)
            ]))), 128)) : (y(), N("p", sL, "No typed upstream fields declared yet."))
          ])
        ], 512), [
          [So, o.value === "input"]
        ]),
        mn(v("div", aL, [
          v("div", lL, [
            v("div", uL, [
              v("strong", null, W(e.hasPinnedOutput ? "Test output pinned" : "Pin test output"), 1),
              v("small", null, W(e.hasPinnedOutput ? "Downstream steps reuse this snapshot without re-calling this step." : "Freeze a sample output to iterate downstream steps quickly."), 1)
            ]),
            v("button", {
              type: "button",
              class: Ee(["wf-pin-btn", e.hasPinnedOutput && "is-pinned"]),
              onClick: Oe
            }, [
              F(f(re), {
                icon: e.hasPinnedOutput ? "tabler:pin-filled" : "tabler:pin",
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              v("span", null, W(e.hasPinnedOutput ? "Pinned" : "Pin data"), 1)
            ], 2)
          ]),
          i.value ? (y(), N("div", cL, [
            M[26] || (M[26] = v("div", { class: "wf-ins-card-title" }, "Pin JSON Snapshot", -1)),
            mn(v("textarea", {
              "onUpdate:modelValue": M[7] || (M[7] = (P) => s.value = P),
              class: "wf-pin-textarea wf-mono",
              rows: "6",
              "aria-label": "Pinned test output JSON"
            }, null, 512), [
              [Sf, s.value]
            ]),
            a.value ? (y(), N("p", dL, W(a.value), 1)) : K("", !0),
            v("div", fL, [
              F(f(be), {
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
              F(f(be), {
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
          v("div", pL, [
            v("div", hL, [
              v("span", null, W(e.hasPinnedOutput ? "Pinned Output Snapshot" : "Last Run Output"), 1)
            ]),
            le.value != null ? (y(), ce(Pu, {
              key: 0,
              text: f(Du)(le.value)
            }, null, 8, ["text"])) : (y(), N("p", vL, "No output recorded yet. Run the workflow or click Pin data to seed a test snapshot."))
          ]),
          Y.value.length ? (y(), N("div", gL, [
            M[27] || (M[27] = v("div", { class: "wf-ins-card-title" }, "Output Schema", -1)),
            (y(!0), N(de, null, Te(Y.value, (P) => (y(), N("div", {
              key: P.key,
              class: "wf-ins-kv"
            }, [
              v("span", null, W(P.key), 1),
              v("code", null, W(P.type), 1)
            ]))), 128))
          ])) : K("", !0),
          v("div", mL, [
            M[28] || (M[28] = v("div", { class: "wf-ins-card-title" }, "Error Payload Schema", -1)),
            (y(!0), N(de, null, Te(G.value, (P) => (y(), N("div", {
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
        mn(v("div", yL, [
          e.node && h.value && p.value ? (y(), ce(FP, {
            key: e.node.id,
            node: e.node,
            execution: p.value,
            onUpdateNode: M[9] || (M[9] = (P) => r("update-node", P))
          }, null, 8, ["node", "execution"])) : (y(), N("div", wL, [...M[29] || (M[29] = [
            v("div", { class: "wf-ins-card-title" }, "Retry Policy", -1),
            v("p", { class: "wf-panel-hint" }, "This step executes without configurable retry overrides.", -1)
          ])])),
          v("div", bL, [
            M[31] || (M[31] = v("div", { class: "wf-ins-card-title" }, "Failure Routing", -1)),
            v("div", kL, [
              M[30] || (M[30] = v("span", null, "On Failed", -1)),
              _e.value ? (y(), N("code", _L, "→ " + W(_e.value.targetTitle), 1)) : (y(), N("code", $L, "Unwired"))
            ])
          ])
        ], 512), [
          [So, o.value === "retries"]
        ]),
        D.value ? (y(), N("div", EL, [
          v("p", xL, [
            F(f(re), {
              icon: "tabler:lock",
              "aria-hidden": "true"
            }),
            M[32] || (M[32] = v("span", null, "This step is required and can’t be deleted.", -1))
          ])
        ])) : (y(), N("div", SL, [
          F(f(be), {
            severity: "danger",
            outlined: "",
            onClick: M[10] || (M[10] = (P) => r("remove-node"))
          }, {
            default: se(() => [
              F(f(re), {
                icon: "tabler:trash",
                "aria-hidden": "true"
              }),
              M[33] || (M[33] = v("span", null, "Delete step", -1))
            ]),
            _: 1
          })
        ]))
      ], 64)) : e.edge ? (y(), ce(k8, {
        key: 1,
        "workflow-id": n.workflowId,
        edge: e.edge,
        "edge-upstream-schema": e.edgeUpstreamSchema,
        "edge-downstream-schema": e.edgeDownstreamSchema,
        "source-title": e.edgeSourceTitle,
        "target-title": e.edgeTargetTitle,
        onUpdateEdge: M[11] || (M[11] = (P) => r("update-edge", P)),
        onRemoveEdge: M[12] || (M[12] = (P) => r("remove-edge"))
      }, null, 8, ["workflow-id", "edge", "edge-upstream-schema", "edge-downstream-schema", "source-title", "target-title"])) : e.note ? (y(), ce(S8, {
        key: 2,
        note: e.note,
        onUpdateNote: M[13] || (M[13] = (P) => r("update-note", P)),
        onRemoveNote: M[14] || (M[14] = (P) => r("remove-note"))
      }, null, 8, ["note"])) : K("", !0)
    ]));
  }
}), NL = {
  key: 0,
  class: "wf-sim-field"
}, IL = {
  key: 1,
  class: "wf-sim-note"
}, TL = /* @__PURE__ */ Se({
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
    return (o, i) => (y(), ce(f(en), {
      visible: !0,
      modal: "",
      "dismissable-mask": "",
      header: "Run with input",
      class: "wf-sim-pop",
      "onUpdate:visible": r
    }, {
      footer: se(() => [
        F(f(be), {
          label: "Cancel",
          severity: "secondary",
          text: "",
          onClick: i[2] || (i[2] = (s) => n("close"))
        }),
        F(f(be), {
          disabled: !e.canRun,
          onClick: i[3] || (i[3] = (s) => n("run"))
        }, {
          default: se(() => [
            F(f(re), {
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
        e.hasFields ? (y(), N("div", NL, [
          i[4] || (i[4] = v("span", { class: "wf-sim-label" }, "Input", -1)),
          F(Il, {
            mode: "value",
            schema: e.schema,
            "model-value": e.modelValue,
            "reset-key": e.resetKey,
            rows: 7,
            placeholder: '{ "key": "value" }',
            "onUpdate:modelValue": i[0] || (i[0] = (s) => n("update:modelValue", s)),
            onValid: i[1] || (i[1] = (s) => n("valid", s))
          }, null, 8, ["schema", "model-value", "reset-key"])
        ])) : (y(), N("p", IL, "This Workflow needs no input.")),
        e.valid ? K("", !0) : (y(), ce(f(Xe), {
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
        e.errorMessage ? (y(), ce(f(Xe), {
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
const pf = "Mapped automatically", Ra = "Mapped automatically — view", ML = "Click to open the full mapper.";
function OL(e) {
  return `Mapped ${e} field${e === 1 ? "" : "s"} by name and type.`;
}
const AL = "What should flow here?", hf = "e.g. use the first search result’s link", RL = "Describe what should happen — mapping, branching and failure routes are previewed before anything changes.", DL = "Draft", PL = "Drafting from your description — this can take up to a minute.", LL = "Here’s the mapping I drafted", BL = "Apply", vf = "Open mapper", gf = "Redraft", mf = "Dismiss", yf = "I couldn’t draft that connection — edit your description and try again, or open the mapper to continue by hand.", VL = "The connection stays — it needs a mapping before this Workflow can run.", FL = { class: "wf-intent-hd" }, zL = {
  key: 0,
  class: "wf-intent-needs"
}, HL = {
  key: 1,
  class: "wf-intent-note"
}, UL = {
  key: 2,
  class: "wf-intent-help"
}, qL = { class: "wf-intent-foot" }, WL = { class: "wf-intent-hd" }, jL = {
  key: 0,
  class: "wf-intent-summary"
}, GL = {
  key: 1,
  class: "wf-intent-rows"
}, YL = { class: "wf-intent-src" }, XL = { class: "wf-intent-tgt" }, KL = {
  key: 1,
  class: "wf-intent-raw"
}, ZL = {
  key: 2,
  class: "wf-intent-topology"
}, JL = { class: "wf-intent-step" }, QL = { class: "wf-intent-raw" }, e5 = {
  key: 3,
  class: "wf-intent-topology"
}, t5 = {
  key: 4,
  class: "wf-intent-topology"
}, n5 = { class: "wf-intent-step" }, o5 = { class: "wf-intent-foot" }, r5 = { class: "wf-intent-hd wf-intent-hd--err" }, i5 = { class: "wf-intent-help" }, s5 = { class: "wf-intent-foot" }, a5 = /* @__PURE__ */ Se({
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
    Ne(() => n.edge.id, p), lt(() => u?.abort());
    const h = j(() => n.edge.unresolved.map((x) => x.title).filter(Boolean)), w = j(() => {
      const x = a.value?.kind === "mapping" ? a.value.transform : "", k = Rh(x);
      return k && k.length ? k : null;
    }), b = j(() => a.value?.kind === "condition" ? "Add a Condition?" : a.value?.kind === "failure_route" ? "Use the Failed route?" : a.value?.kind === "insert_node" ? "Suggested step" : LL), m = j(() => a.value?.kind === "condition" ? "tabler:arrows-split-2" : a.value?.kind === "failure_route" ? "tabler:route-x-2" : a.value?.kind === "insert_node" ? "tabler:box-padding" : "tabler:sparkles"), $ = j(() => a.value?.kind === "condition" ? "Add Condition" : a.value?.kind === "failure_route" ? "Use Failed route" : a.value?.kind === "insert_node" ? "Show in palette" : BL);
    async function C() {
      const x = s.value.trim();
      if (!x || i.value === "drafting") return;
      u?.abort();
      const k = new AbortController(), B = n.edge.id;
      u = k, i.value = "drafting", l.value = "";
      const O = await h8(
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
      k.signal.aborted || u !== k || n.edge.id !== B || (u = null, g8(O) ? (a.value = O, i.value = "preview") : (l.value = O.error || yf, i.value = "error"));
    }
    function E() {
      const x = a.value;
      x && (x.kind === "insert_node" ? r("suggest-node", x.block_id) : (x.kind !== "failure_route" || x.available) && r("accept", x));
    }
    function g() {
      i.value = "intent", qe(d);
    }
    return (x, k) => (y(), N("div", {
      ref_key: "overlayEl",
      ref: o,
      class: "wf-intent",
      role: "region",
      "aria-label": "Describe this connection",
      onKeydown: k[6] || (k[6] = Je(Ae((B) => r("dismiss"), ["stop", "prevent"]), ["esc"])),
      onPointerdown: k[7] || (k[7] = Ae(() => {
      }, ["stop"]))
    }, [
      F(f(be), {
        class: "wf-intent-x",
        text: "",
        rounded: "",
        severity: "secondary",
        "aria-label": "Dismiss",
        title: f(mf),
        onClick: k[0] || (k[0] = (B) => r("dismiss"))
      }, {
        default: se(() => [
          F(f(re), {
            icon: "tabler:x",
            "aria-hidden": "true"
          })
        ]),
        _: 1
      }, 8, ["title"]),
      i.value === "intent" || i.value === "drafting" ? (y(), N(de, { key: 0 }, [
        v("div", FL, [
          F(f(re), {
            icon: "tabler:wand",
            "aria-hidden": "true"
          }),
          v("span", null, W(f(AL)), 1)
        ]),
        h.value.length ? (y(), N("p", zL, [
          k[8] || (k[8] = ge("Needs ", -1)),
          v("strong", null, W(h.value.join(", ")), 1),
          k[9] || (k[9] = ge(".", -1))
        ])) : K("", !0),
        F(f(at), {
          ref_key: "inputEl",
          ref: c,
          modelValue: s.value,
          "onUpdate:modelValue": k[1] || (k[1] = (B) => s.value = B),
          class: "wf-intent-input",
          placeholder: f(hf),
          disabled: i.value === "drafting",
          "aria-label": "What should flow across this connection",
          onKeydown: Je(Ae(C, ["prevent"]), ["enter"])
        }, null, 8, ["modelValue", "placeholder", "disabled", "onKeydown"]),
        i.value === "drafting" ? (y(), N("p", HL, [
          F(f(It), {
            class: "wf-status-spinner",
            "stroke-width": "4",
            "aria-label": "Drafting connection"
          }),
          ge(" " + W(f(PL)), 1)
        ])) : (y(), N("p", UL, W(f(RL)), 1)),
        v("div", qL, [
          F(f(be), {
            severity: "secondary",
            outlined: "",
            onClick: k[2] || (k[2] = (B) => r("dismiss"))
          }, {
            default: se(() => [
              ge(W(f(mf)), 1)
            ]),
            _: 1
          }),
          F(f(be), {
            class: "wf-intent-submit",
            disabled: !s.value.trim() || i.value === "drafting",
            loading: i.value === "drafting",
            onClick: C
          }, {
            default: se(() => [
              i.value !== "drafting" ? (y(), ce(f(re), {
                key: 0,
                icon: "tabler:sparkles",
                "aria-hidden": "true"
              })) : K("", !0),
              v("span", null, W(f(DL)), 1)
            ]),
            _: 1
          }, 8, ["disabled", "loading"])
        ])
      ], 64)) : i.value === "preview" ? (y(), N(de, { key: 1 }, [
        v("div", WL, [
          F(f(re), {
            icon: m.value,
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          v("span", null, W(b.value), 1)
        ]),
        a.value?.summary ? (y(), N("p", jL, W(a.value.summary), 1)) : K("", !0),
        a.value?.kind === "mapping" ? (y(), N("div", GL, [
          w.value && w.value.length ? (y(!0), N(de, { key: 0 }, Te(w.value, (B) => (y(), N("div", {
            key: B.key,
            class: "wf-intent-row"
          }, [
            v("code", YL, W(B.rhs), 1),
            F(f(re), {
              icon: "tabler:arrow-right",
              "aria-hidden": "true"
            }),
            v("code", XL, W(B.key), 1)
          ]))), 128)) : (y(), N("code", KL, W(a.value.transform), 1))
        ])) : a.value?.kind === "condition" ? (y(), N("div", ZL, [
          v("span", JL, [
            F(f(re), {
              icon: "tabler:arrows-split-2",
              "aria-hidden": "true"
            }),
            k[10] || (k[10] = ge("Condition", -1))
          ]),
          v("code", QL, W(a.value.predicate), 1),
          k[11] || (k[11] = v("p", { class: "wf-intent-help" }, "The current connection becomes the True path. The False path stays visible for you to connect.", -1))
        ])) : a.value?.kind === "failure_route" ? (y(), N("div", e5, [
          v("span", {
            class: Ee(["wf-intent-step", !a.value.available && "is-unavailable"])
          }, [
            F(f(re), {
              icon: "tabler:route-x-2",
              "aria-hidden": "true"
            }),
            k[12] || (k[12] = ge("Failed", -1))
          ], 2),
          a.value.available ? K("", !0) : (y(), ce(f(Xe), {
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
        ])) : a.value?.kind === "insert_node" ? (y(), N("div", t5, [
          v("span", n5, [
            F(f(re), {
              icon: "tabler:box-padding",
              "aria-hidden": "true"
            }),
            ge(W(a.value.block_title), 1)
          ]),
          k[14] || (k[14] = v("p", { class: "wf-intent-help" }, "This is an existing Workflow step. Choose it from the palette before the graph changes.", -1))
        ])) : K("", !0),
        v("div", o5, [
          F(f(be), {
            severity: "secondary",
            outlined: "",
            onClick: g
          }, {
            default: se(() => [
              ge(W(f(gf)), 1)
            ]),
            _: 1
          }),
          a.value?.kind === "mapping" ? (y(), ce(f(be), {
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
          F(f(be), {
            class: "wf-intent-submit",
            disabled: a.value?.kind === "failure_route" && !a.value.available,
            onClick: E
          }, {
            default: se(() => [
              F(f(re), {
                icon: "tabler:check",
                "aria-hidden": "true"
              }),
              v("span", null, W($.value), 1)
            ]),
            _: 1
          }, 8, ["disabled"])
        ])
      ], 64)) : (y(), N(de, { key: 2 }, [
        v("div", r5, [
          F(f(re), {
            icon: "tabler:alert-triangle",
            "aria-hidden": "true"
          }),
          k[15] || (k[15] = v("span", null, "Couldn’t draft that", -1))
        ]),
        F(f(Xe), {
          class: "wf-intent-err",
          severity: "error",
          closable: !1
        }, {
          default: se(() => [
            ge(W(l.value || f(yf)), 1)
          ]),
          _: 1
        }),
        F(f(at), {
          ref_key: "inputEl",
          ref: c,
          modelValue: s.value,
          "onUpdate:modelValue": k[4] || (k[4] = (B) => s.value = B),
          class: "wf-intent-input",
          placeholder: f(hf),
          "aria-label": "What should flow across this connection",
          onKeydown: Je(Ae(C, ["prevent"]), ["enter"])
        }, null, 8, ["modelValue", "placeholder", "onKeydown"]),
        v("p", i5, W(f(VL)), 1),
        v("div", s5, [
          F(f(be), {
            severity: "secondary",
            outlined: "",
            onClick: k[5] || (k[5] = (B) => r("open-mapper"))
          }, {
            default: se(() => [
              ge(W(f(vf)), 1)
            ]),
            _: 1
          }),
          F(f(be), {
            class: "wf-intent-submit",
            disabled: !s.value.trim(),
            onClick: C
          }, {
            default: se(() => [
              F(f(re), {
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
}), l5 = { class: "wf-automap-hd" }, u5 = { class: "wf-automap-title" }, c5 = { class: "wf-automap-count" }, d5 = { class: "wf-automap-pairs" }, f5 = ["title"], p5 = { class: "wf-automap-src" }, h5 = { class: "wf-automap-tgt" }, v5 = { class: "wf-automap-hint" }, g5 = { class: "wf-automap-tracelbl" }, m5 = {
  key: 0,
  class: "wf-automap-why"
}, y5 = 2600, w5 = 1200, b5 = /* @__PURE__ */ Se({
  __name: "AutoMapReveal",
  props: {
    entry: {}
  },
  emits: ["open", "dismiss", "measure"],
  setup(e, { emit: t }) {
    const n = e, r = t, { overlayEl: o } = Hv((h) => r("measure", h)), i = X("reveal"), s = X(!1);
    let a = null;
    const l = j(() => n.entry.result.fields), c = j(() => OL(l.value.length));
    function u(h) {
      a && clearTimeout(a), a = setTimeout(() => {
        i.value = "trace";
      }, h);
    }
    function d() {
      a && (clearTimeout(a), a = null);
    }
    function p() {
      i.value === "reveal" && u(w5);
    }
    return Ye(() => u(y5)), lt(() => {
      a && clearTimeout(a);
    }), (h, w) => (y(), N("div", {
      ref_key: "overlayEl",
      ref: o,
      class: "wf-automap",
      onPointerdown: w[7] || (w[7] = Ae(() => {
      }, ["stop"]))
    }, [
      i.value === "reveal" ? (y(), ce(f(be), {
        key: 0,
        class: "wf-automap-card",
        severity: "secondary",
        outlined: "",
        "aria-label": `${f(pf)}. ${c.value}. Open mapping`,
        onMouseenter: d,
        onMouseleave: p,
        onClick: w[0] || (w[0] = (b) => r("open", e.entry.id))
      }, {
        default: se(() => [
          v("span", l5, [
            F(f(re), {
              icon: "tabler:wand",
              "aria-hidden": "true"
            }),
            v("span", u5, W(f(pf)), 1),
            v("span", c5, W(c.value), 1)
          ]),
          v("span", d5, [
            (y(!0), N(de, null, Te(l.value, (b) => (y(), N("span", {
              key: b.key,
              class: "wf-automap-pair",
              title: b.why
            }, [
              v("code", p5, W(b.sourceName), 1),
              F(f(re), {
                icon: "tabler:arrow-right",
                "aria-hidden": "true"
              }),
              v("code", h5, W(b.title), 1)
            ], 8, f5))), 128))
          ]),
          v("span", v5, W(f(ML)), 1)
        ]),
        _: 1
      }, 8, ["aria-label"])) : (y(), N("div", {
        key: 1,
        class: Ee(["wf-automap-trace", { "is-open": s.value }]),
        onMouseenter: w[3] || (w[3] = (b) => s.value = !0),
        onMouseleave: w[4] || (w[4] = (b) => s.value = !1),
        onFocusin: w[5] || (w[5] = (b) => s.value = !0),
        onFocusout: w[6] || (w[6] = (b) => s.value = !1)
      }, [
        F(f(be), {
          class: "wf-automap-tracebtn",
          text: "",
          rounded: "",
          severity: "secondary",
          "aria-label": f(Ra),
          title: f(Ra),
          onClick: w[1] || (w[1] = (b) => r("open", e.entry.id))
        }, {
          default: se(() => [
            F(f(re), {
              icon: "tabler:wand",
              "aria-hidden": "true"
            }),
            v("span", g5, W(f(Ra)), 1)
          ]),
          _: 1
        }, 8, ["aria-label", "title"]),
        F(f(be), {
          class: "wf-automap-tracex",
          text: "",
          rounded: "",
          severity: "secondary",
          "aria-label": "Dismiss automatic mapping explanation",
          onClick: w[2] || (w[2] = (b) => r("dismiss", e.entry.id))
        }, {
          default: se(() => [
            F(f(re), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }),
        s.value ? (y(), N("div", m5, [
          (y(!0), N(de, null, Te(l.value, (b) => (y(), N("p", {
            key: b.key,
            class: "wf-automap-whyline"
          }, W(b.why), 1))), 128))
        ])) : K("", !0)
      ], 34))
    ], 544));
  }
}), k5 = { class: "wf-top" }, _5 = { class: "wf-top-identity" }, $5 = ["title"], E5 = {
  key: 1,
  class: "wf-top-slash",
  "aria-hidden": "true"
}, x5 = ["title"], S5 = { class: "wf-top-status-full" }, C5 = { class: "wf-top-status-short" }, N5 = {
  key: 3,
  class: "wf-top-count"
}, I5 = { class: "wf-toolbar-menu-wrap" }, T5 = ["disabled"], M5 = ["aria-pressed"], O5 = { class: "wf-toolbar-menu-wrap" }, A5 = ["disabled"], R5 = /* @__PURE__ */ Se({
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
    const n = e, r = j(() => av(n.publishedVersion)), o = j(() => r.value ? "Choose when this Workflow runs" : sl), i = j(() => r.value ? "Add trigger" : `Add trigger unavailable. ${sl}.`), s = j(() => n.publishedVersion > 0 && !n.hasDraftChanges ? {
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
    function w(E) {
      if (E instanceof HTMLElement) return E;
      const g = E?.$el;
      return g instanceof HTMLElement ? g : null;
    }
    function b(E) {
      u.button.value = w(E);
    }
    function m(E) {
      u.menu.value = w(E);
    }
    function $(E) {
      d.button.value = w(E);
    }
    function C(E) {
      d.menu.value = w(E);
    }
    return (E, g) => (y(), N("header", k5, [
      v("div", _5, [
        F(f(be), {
          severity: "secondary",
          text: "",
          rounded: "",
          title: "Back to Workflows",
          "aria-label": "Back to Workflows",
          onClick: g[0] || (g[0] = (x) => a("back"))
        }, {
          default: se(() => [
            F(f(re), {
              icon: "tabler:arrow-left",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }),
        e.workflowFolder ? (y(), N("span", {
          key: 0,
          class: "wf-top-folder",
          title: e.workflowFolder
        }, [
          F(f(re), {
            icon: "tabler:folder",
            "aria-hidden": "true"
          }),
          v("span", null, W(e.workflowFolder), 1)
        ], 8, $5)) : K("", !0),
        e.workflowFolder && e.workflowTitle ? (y(), N("span", E5, "/")) : K("", !0),
        e.workflowTitle ? (y(), N("span", {
          key: 2,
          class: "wf-top-title",
          title: e.workflowTitle
        }, W(e.workflowTitle), 9, x5)) : K("", !0),
        v("span", {
          class: Ee(["wf-top-status", `is-${s.value.tone}`])
        }, [
          g[20] || (g[20] = v("span", {
            class: "wf-top-status-dot",
            "aria-hidden": "true"
          }, null, -1)),
          v("span", S5, W(s.value.full), 1),
          v("span", C5, W(s.value.short), 1)
        ], 2),
        e.countLabel ? (y(), N("span", N5, W(e.countLabel), 1)) : K("", !0)
      ]),
      g[32] || (g[32] = v("div", { class: "wf-top-spacer" }, null, -1)),
      F(f(uw), { class: "wf-edit-actions" }, {
        default: se(() => [
          F(f(be), {
            severity: "secondary",
            outlined: "",
            disabled: !e.canUndo || e.viewingRun,
            title: "Undo (⌘Z)",
            "aria-label": "Undo",
            onClick: g[1] || (g[1] = (x) => a("undo"))
          }, {
            default: se(() => [
              F(f(re), {
                icon: "tabler:arrow-back-up",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }, 8, ["disabled"]),
          F(f(be), {
            severity: "secondary",
            outlined: "",
            disabled: !e.canRedo || e.viewingRun,
            title: "Redo (⌘⇧Z)",
            "aria-label": "Redo",
            onClick: g[2] || (g[2] = (x) => a("redo"))
          }, {
            default: se(() => [
              F(f(re), {
                icon: "tabler:arrow-forward-up",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }, 8, ["disabled"]),
          F(f(be), {
            severity: "secondary",
            outlined: "",
            disabled: e.viewingRun,
            title: "Edit connections",
            "aria-label": "Edit connections",
            onClick: g[3] || (g[3] = (x) => a("edit-connections", l(x)))
          }, {
            default: se(() => [
              F(f(re), {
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
      v("div", I5, [
        F(f(be), {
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
            F(f(re), {
              icon: "tabler:layout-grid",
              "aria-hidden": "true"
            }),
            g[21] || (g[21] = v("span", null, "View", -1))
          ]),
          _: 1
        }, 8, ["outlined", "aria-expanded"]),
        f(u).open.value ? (y(), N("div", {
          key: 0,
          class: "wf-toolbar-menu-backdrop",
          onClick: g[4] || (g[4] = (x) => f(u).close())
        })) : K("", !0),
        f(u).open.value ? (y(), N("div", {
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
            F(f(re), {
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
            F(f(re), {
              icon: "tabler:layout-distribute-vertical",
              "aria-hidden": "true"
            }),
            g[23] || (g[23] = ge("Auto layout", -1))
          ], 8, T5),
          v("button", {
            role: "menuitem",
            onClick: g[7] || (g[7] = (x) => f(u).choose(() => a("toggle-direction")))
          }, [
            F(f(re), {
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
            F(f(re), {
              icon: e.paletteOpen ? "tabler:layout-sidebar-left-collapse" : "tabler:layout-sidebar-left-expand",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            ge(W(e.paletteOpen ? "Hide steps" : "Show steps"), 1)
          ], 8, M5)
        ], 544)) : K("", !0)
      ]),
      F(f(be), {
        class: "wf-toolbar-compactable",
        severity: "secondary",
        outlined: !(e.runsOpen || e.viewingRun),
        title: "Past runs",
        "aria-label": "Past runs",
        onClick: g[10] || (g[10] = (x) => a("toggle-runs", l(x)))
      }, {
        default: se(() => [
          F(f(re), {
            icon: "tabler:history",
            "aria-hidden": "true"
          }),
          g[25] || (g[25] = v("span", null, "Past runs", -1))
        ]),
        _: 1
      }, 8, ["outlined"]),
      F(f(be), {
        class: "wf-toolbar-compactable wf-hide-phone",
        severity: "secondary",
        outlined: !e.historyOpen,
        title: "Version history",
        "aria-label": "Versions",
        onClick: g[11] || (g[11] = (x) => a("toggle-history", l(x)))
      }, {
        default: se(() => [
          F(f(re), {
            icon: "tabler:versions",
            "aria-hidden": "true"
          }),
          g[26] || (g[26] = v("span", null, "Versions", -1))
        ]),
        _: 1
      }, 8, ["outlined"]),
      g[34] || (g[34] = v("span", { class: "wf-vsep" }, null, -1)),
      F(f(be), {
        class: "wf-toolbar-compactable wf-hide-phone",
        severity: "secondary",
        outlined: "",
        disabled: !r.value,
        title: o.value,
        "aria-label": i.value,
        onClick: g[12] || (g[12] = (x) => a("add-trigger", l(x)))
      }, {
        default: se(() => [
          F(f(re), {
            icon: "tabler:plug-connected",
            "aria-hidden": "true"
          }),
          g[27] || (g[27] = v("span", null, "Add trigger", -1))
        ]),
        _: 1
      }, 8, ["disabled", "title", "aria-label"]),
      g[35] || (g[35] = v("div", { class: "wf-top-spacer" }, null, -1)),
      e.viewingRun && e.runActive ? K("", !0) : (y(), ce(f(be), {
        key: 0,
        severity: e.runActive ? "secondary" : void 0,
        disabled: e.simBusy,
        loading: e.simBusy,
        title: e.runActive ? "Close the run view. The run itself keeps going." : "Run with an input",
        onClick: g[13] || (g[13] = (x) => a("run", l(x)))
      }, {
        default: se(() => [
          e.simBusy ? K("", !0) : (y(), ce(f(re), {
            key: 0,
            icon: e.runActive ? "tabler:x" : "tabler:player-play",
            "aria-hidden": "true"
          }, null, 8, ["icon"])),
          v("span", null, W(e.runActive ? "Close run" : "Run"), 1)
        ]),
        _: 1
      }, 8, ["severity", "disabled", "loading", "title"])),
      F(f(be), {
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
      v("div", O5, [
        F(f(be), {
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
            F(f(re), {
              icon: "tabler:dots",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["severity", "aria-expanded"]),
        f(d).open.value ? (y(), N("div", {
          key: 0,
          class: "wf-toolbar-menu-backdrop",
          onClick: g[15] || (g[15] = (x) => f(d).close())
        })) : K("", !0),
        f(d).open.value ? (y(), N("div", {
          key: 1,
          ref: C,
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
            F(f(re), {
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
            F(f(re), {
              icon: "tabler:download",
              "aria-hidden": "true"
            }),
            g[30] || (g[30] = ge("Export", -1))
          ], 8, A5)
        ], 544)) : K("", !0)
      ]),
      F(f(be), {
        class: "wf-publish-btn",
        severity: "secondary",
        outlined: "",
        disabled: e.publishBusy,
        loading: e.publishBusy,
        title: "Publish this workflow",
        onClick: g[19] || (g[19] = (x) => a("publish"))
      }, {
        default: se(() => [
          e.publishBusy ? K("", !0) : (y(), ce(f(re), {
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
}), D5 = { class: "kx-modal-head-icon" }, P5 = { class: "kx-modal-body" }, L5 = {
  class: "wf-connections-form",
  "aria-describedby": "wf-connection-help"
}, B5 = { class: "wf-connections-field" }, V5 = {
  key: 0,
  id: "wf-connection-source-error",
  role: "alert"
}, F5 = { class: "wf-connections-field" }, z5 = {
  key: 0,
  id: "wf-connection-target-error",
  role: "alert"
}, H5 = {
  class: "wf-connections-existing",
  "aria-labelledby": "wf-connections-existing-title"
}, U5 = { key: 1 }, q5 = /* @__PURE__ */ Se({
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
    Ne(i, () => {
      c.value.some((b) => b.nodeId === s.value) || (s.value = null);
    });
    function p(b) {
      b || r("close");
    }
    function h(b) {
      b.composedPath().find(($) => $ instanceof HTMLElement && $.getAttribute("role") === "combobox")?.getAttribute("aria-expanded") !== "true" && r("close");
    }
    function w() {
      a.value = !0;
      const b = l.value;
      !b || !s.value || (r("create", {
        source: b.nodeId,
        sourceHandle: b.handle,
        target: s.value,
        targetHandle: n.targetHandle
      }), r("close"));
    }
    return (b, m) => (y(), ce(f(en), {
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
        v("span", D5, [
          F(f(re), {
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
        F(f(be), {
          severity: "secondary",
          text: "",
          onClick: m[2] || (m[2] = ($) => r("close"))
        }, {
          default: se(() => [...m[8] || (m[8] = [
            ge("Close", -1)
          ])]),
          _: 1
        }),
        F(f(be), {
          disabled: e.disabled,
          onClick: w
        }, {
          default: se(() => [...m[9] || (m[9] = [
            ge("Create connection", -1)
          ])]),
          _: 1
        }, 8, ["disabled"])
      ]),
      default: se(() => [
        v("div", P5, [
          v("div", L5, [
            v("div", B5, [
              m[4] || (m[4] = v("label", { for: "wf-connection-source" }, [
                ge("From "),
                v("span", { "aria-hidden": "true" }, "*")
              ], -1)),
              F(f(Lt), {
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
              u.value ? (y(), N("small", V5, "Choose a source step and output.")) : K("", !0)
            ]),
            v("div", F5, [
              m[5] || (m[5] = v("label", { for: "wf-connection-target" }, [
                ge("To "),
                v("span", { "aria-hidden": "true" }, "*")
              ], -1)),
              F(f(Lt), {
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
              d.value ? (y(), N("small", z5, "Choose a destination step.")) : K("", !0)
            ])
          ]),
          v("section", H5, [
            m[7] || (m[7] = v("h3", { id: "wf-connections-existing-title" }, "Existing connections", -1)),
            e.edges.length ? (y(), N("ul", U5, [
              (y(!0), N(de, null, Te(e.edges, ($) => (y(), N("li", {
                key: $.id
              }, [
                v("span", null, W($.label), 1),
                F(f(be), {
                  text: "",
                  rounded: "",
                  severity: "danger",
                  disabled: e.disabled,
                  "aria-label": `Delete ${$.label}`,
                  title: "Delete connection",
                  onClick: (C) => r("remove", $.id)
                }, {
                  default: se(() => [
                    F(f(re), {
                      icon: "tabler:trash",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }, 8, ["disabled", "aria-label", "onClick"])
              ]))), 128))
            ])) : (y(), ce(f(Xe), {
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
}), W5 = { class: "wf-drop-search" }, j5 = {
  class: "wf-drop-list",
  role: "listbox"
}, G5 = ["aria-selected", "onMouseenter", "onClick"], Y5 = { class: "wf-drop-title" }, X5 = { class: "wf-drop-cat" }, K5 = {
  key: 0,
  class: "wf-drop-empty"
}, Z5 = /* @__PURE__ */ Se({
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
    }), (d, p) => (y(), N(de, null, [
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
        v("div", W5, [
          F(f(re), {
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
            [Sf, o.value]
          ])
        ]),
        v("ul", j5, [
          (y(!0), N(de, null, Te(a.value, (h, w) => (y(), N("li", {
            key: h.paletteId
          }, [
            v("button", {
              class: Ee(["wf-drop-item", { on: w === i.value }]),
              role: "option",
              "aria-selected": w === i.value,
              onMouseenter: (b) => i.value = w,
              onClick: (b) => r("pick", h)
            }, [
              F(f(re), {
                icon: h.icon,
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              v("span", Y5, W(h.title), 1),
              v("span", X5, W(h.category), 1)
            ], 42, G5)
          ]))), 128)),
          a.value.length ? K("", !0) : (y(), N("li", K5, "No steps match."))
        ])
      ], 4)
    ], 64));
  }
}), J5 = ["aria-label"], Q5 = { class: "wf-pp-head" }, e6 = { class: "wf-pp-title" }, t6 = { class: "wf-pp-sec-label" }, n6 = { class: "wf-pp-step-list" }, o6 = ["onClick"], r6 = { class: "wf-pp-action-label" }, i6 = { class: "wf-pp-conn-to" }, s6 = { class: "wf-pp-conn-map" }, a6 = ["onClick"], l6 = { class: "wf-pp-action-label" }, u6 = { class: "wf-pp-sec-label" }, c6 = ["onClick"], d6 = { class: "wf-pp-action-label" }, f6 = {
  key: 2,
  class: "wf-pp-empty"
}, p6 = /* @__PURE__ */ Se({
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
    return Ye(() => window.addEventListener("keydown", u)), lt(() => window.removeEventListener("keydown", u)), (d, p) => (y(), N(de, null, [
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
        v("div", Q5, [
          v("div", e6, [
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
            F(f(re), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ])
        ]),
        o.value ? (y(), N(de, { key: 0 }, [
          v("div", t6, [
            v("button", {
              type: "button",
              class: "wf-pp-back",
              onClick: p[2] || (p[2] = (h) => o.value = !1)
            }, [
              F(f(re), {
                icon: "tabler:arrow-left",
                "aria-hidden": "true"
              }),
              p[8] || (p[8] = v("span", null, "Choose step to insert", -1))
            ])
          ]),
          v("div", n6, [
            (y(!0), N(de, null, Te(e.quickSteps, (h) => (y(), N("button", {
              key: h.paletteId,
              type: "button",
              class: "wf-pp-action",
              onClick: (w) => c(h)
            }, [
              F(f(re), {
                icon: h.icon,
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              v("span", r6, W(h.title), 1)
            ], 8, o6))), 128))
          ])
        ], 64)) : s.value ? (y(), N(de, { key: 1 }, [
          (y(!0), N(de, null, Te(e.connections, (h) => (y(), N("div", {
            key: h.edgeId,
            class: "wf-pp-conn"
          }, [
            v("div", i6, "→ " + W(h.targetTitle), 1),
            v("div", s6, W(h.mappingSummary), 1)
          ]))), 128)),
          v("button", {
            type: "button",
            class: "wf-pp-action",
            onClick: p[3] || (p[3] = (h) => r("jump-node", s.value.targetId))
          }, [
            F(f(re), {
              icon: "tabler:arrow-right",
              "aria-hidden": "true"
            }),
            v("span", null, "Jump to “" + W(s.value.targetTitle) + "”", 1)
          ]),
          e.readOnly ? K("", !0) : (y(), N("button", {
            key: 0,
            type: "button",
            class: "wf-pp-action",
            onClick: p[4] || (p[4] = (h) => r("edit-edge", s.value.edgeId))
          }, [
            F(f(re), {
              icon: "tabler:pencil",
              "aria-hidden": "true"
            }),
            p[9] || (p[9] = v("span", null, "Edit payload mapping", -1))
          ])),
          !e.readOnly && e.quickSteps.length ? (y(), N("button", {
            key: 1,
            type: "button",
            class: "wf-pp-action",
            onClick: p[5] || (p[5] = (h) => l(s.value.edgeId))
          }, [
            F(f(re), {
              icon: "tabler:circle-plus",
              "aria-hidden": "true"
            }),
            v("span", null, W(a.value ? "+ Insert recovery step…" : "+ Insert step between…"), 1)
          ])) : K("", !0),
          e.readOnly ? K("", !0) : (y(), N("button", {
            key: 2,
            type: "button",
            class: "wf-pp-action wf-pp-action--danger",
            onClick: p[6] || (p[6] = (h) => r("disconnect-edge", s.value.edgeId))
          }, [
            F(f(re), {
              icon: "tabler:unlink",
              "aria-hidden": "true"
            }),
            v("span", null, "Disconnect " + W(e.portLabel) + " edge", 1)
          ]))
        ], 64)) : (y(), N(de, { key: 2 }, [
          e.routeTargets.length && !e.readOnly ? (y(), N(de, { key: 0 }, [
            p[10] || (p[10] = v("div", { class: "wf-pp-sec-label" }, "Route to existing step", -1)),
            (y(!0), N(de, null, Te(e.routeTargets, (h) => (y(), N("button", {
              key: h.nodeId,
              type: "button",
              class: "wf-pp-action",
              onClick: (w) => r("connect-existing", h.nodeId)
            }, [
              F(f(re), {
                icon: h.icon,
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              v("span", l6, "Route to " + W(h.title), 1)
            ], 8, a6))), 128))
          ], 64)) : K("", !0),
          e.quickSteps.length && !e.readOnly ? (y(), N(de, { key: 1 }, [
            v("div", u6, "Or add a new step on " + W(e.portLabel), 1),
            (y(!0), N(de, null, Te(e.quickSteps.slice(0, 4), (h) => (y(), N("button", {
              key: h.paletteId,
              type: "button",
              class: "wf-pp-action",
              onClick: (w) => r("insert-step", h)
            }, [
              F(f(re), {
                icon: h.icon,
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              v("span", d6, "+ Add " + W(h.title), 1)
            ], 8, c6))), 128))
          ], 64)) : K("", !0),
          e.readOnly ? (y(), N("p", f6, "This port is not connected in this run.")) : K("", !0)
        ], 64))
      ], 14, J5)
    ], 64));
  }
}), h6 = ["title"], v6 = {
  key: 0,
  class: "wf-err-code"
}, g6 = { class: "wf-body" }, m6 = {
  key: 0,
  class: "wf-snap-guides",
  "aria-hidden": "true"
}, y6 = ["x1", "x2"], w6 = ["y1", "y2"], b6 = {
  key: 1,
  class: "wf-drag-hud",
  role: "status",
  "aria-live": "polite"
}, k6 = {
  key: 3,
  class: "wf-empty-canvas"
}, _6 = {
  key: 4,
  class: "wf-run-fail-strip",
  role: "status"
}, $6 = { class: "wf-run-fail-strip-txt" }, E6 = { key: 0 }, x6 = {
  key: 7,
  class: "wf-canvas-loading"
}, S6 = /* @__PURE__ */ Se({
  __name: "WorkflowCanvasView",
  props: {
    workflowId: {},
    model: {}
  },
  emits: ["back", "open-workflow"],
  setup(e, { emit: t }) {
    const n = e, r = n.workflowId, o = Cf(n.model), i = De(o, "rootEl"), s = De(o, "canvasEl"), a = De(o, "shareHost"), l = t;
    return (c, u) => (y(), N("div", {
      ref_key: "rootEl",
      ref: i,
      class: Ee(["wf-canvas-root", { "wf--run": f(o).runState.active || !!f(o).viewingRun }]),
      tabindex: "0",
      onKeydown: u[25] || (u[25] = //@ts-ignore
      (...d) => f(o).onKeyDown && f(o).onKeyDown(...d))
    }, [
      F(f(Uf), { group: "node-delete" }),
      F(R5, {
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
      f(o).publishedRunOpen ? (y(), ce(aP, {
        key: 0,
        "workflow-id": f(r),
        "published-version": f(o).publishedVersion,
        onClose: f(o).closePublishedRun
      }, null, 8, ["workflow-id", "published-version", "onClose"])) : K("", !0),
      f(o).connectionsOpen ? (y(), ce(q5, {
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
      f(o).runsOpen ? (y(), ce(E3, {
        key: 2,
        rows: f(o).runRows,
        loading: f(o).runsLoading,
        error: f(o).runsError,
        onSelect: f(o).viewRun,
        onClose: f(o).closeRuns
      }, null, 8, ["rows", "loading", "error", "onSelect", "onClose"])) : K("", !0),
      f(o).simOpen ? (y(), ce(TL, {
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
      f(o).historyOpen ? (y(), ce(nP, {
        key: 4,
        "workflow-id": f(r),
        "definition-edit-seq": f(o).definitionEditSeq,
        onClose: f(o).closeHistory,
        onRestore: u[4] || (u[4] = (d) => l("open-workflow", d))
      }, null, 8, ["workflow-id", "definition-edit-seq", "onClose"])) : K("", !0),
      f(o).addTriggerOpen ? (y(), ce(dP, {
        key: 5,
        "workflow-id": f(r),
        "published-version": f(o).publishedVersion,
        onClose: f(o).closeAddTrigger
      }, null, 8, ["workflow-id", "published-version", "onClose"])) : K("", !0),
      f(o).shareOpen ? (y(), N("div", {
        key: 6,
        ref_key: "shareHost",
        ref: a
      }, null, 512)) : K("", !0),
      f(o).dropPicker ? (y(), ce(Z5, {
        key: 7,
        items: f(o).catalog,
        x: f(o).dropPicker.x,
        y: f(o).dropPicker.y,
        onPick: f(o).dropPickerPick,
        onClose: f(o).closeDropPicker
      }, null, 8, ["items", "x", "y", "onPick", "onClose"])) : K("", !0),
      f(o).paneMenu ? (y(), N(de, { key: 8 }, [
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
            F(f(re), {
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
            F(f(re), {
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
            F(f(re), {
              icon: "tabler:frame",
              "aria-hidden": "true"
            }),
            u[28] || (u[28] = ge(" Add frame", -1))
          ])
        ], 4)
      ], 64)) : K("", !0),
      F(f(rw), { position: "top-center" }),
      f(o).viewingRun ? (y(), ce(f(Xe), {
        key: 9,
        class: "wf-banner wf-banner--run",
        pt: { content: { class: "wf-run-notice-content" }, text: { class: "wf-run-notice-body" } },
        severity: "info",
        closable: !1
      }, {
        default: se(() => [
          F(f(kt), {
            class: "wf-run-version-tag",
            severity: f(Ao)(f(o).viewingRun.flow_ref?.version ?? 0).kind === "published" ? "secondary" : "warn",
            value: f(Ao)(f(o).viewingRun.flow_ref?.version ?? 0).label,
            title: f(Ao)(f(o).viewingRun.flow_ref?.version ?? 0).title
          }, null, 8, ["severity", "value", "title"]),
          v("span", {
            class: "wf-run-notice-text",
            title: `Viewing run ${f(ui)(f(o).viewingRun.run_id)} · ${f(no)(f(oo)(f(o).viewingRun))} · started ${f(nn)(f(o).viewingRun.started_at)} — read-only.`
          }, "Viewing run " + W(f(ui)(f(o).viewingRun.run_id)) + " · " + W(f(no)(f(oo)(f(o).viewingRun))) + " · started " + W(f(nn)(f(o).viewingRun.started_at)) + " — read-only.", 9, h6),
          F(f(be), {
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
      f(o).error ? (y(), ce(f(Xe), {
        key: 10,
        class: "wf-banner wf-banner--error",
        severity: "error",
        onClose: u[10] || (u[10] = (d) => f(o).error = "")
      }, {
        default: se(() => [
          v("span", null, W(f(o).errorView.message), 1),
          f(o).errorView.code ? (y(), N("span", v6, W(f(o).errorView.code), 1)) : K("", !0)
        ]),
        _: 1
      })) : K("", !0),
      v("div", g6, [
        f(o).paletteOpen && !f(o).viewingRun ? (y(), ce(MD, {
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
          f(o).dragGuideScreen && (f(o).dragGuideScreen.x != null || f(o).dragGuideScreen.y != null) ? (y(), N("svg", m6, [
            f(o).dragGuideScreen.x != null ? (y(), N("line", {
              key: 0,
              class: "wf-snap-guide",
              x1: f(o).dragGuideScreen.x,
              y1: "0",
              x2: f(o).dragGuideScreen.x,
              y2: "100%"
            }, null, 8, y6)) : K("", !0),
            f(o).dragGuideScreen.y != null ? (y(), N("line", {
              key: 1,
              class: "wf-snap-guide",
              x1: "0",
              y1: f(o).dragGuideScreen.y,
              x2: "100%",
              y2: f(o).dragGuideScreen.y
            }, null, 8, w6)) : K("", !0)
          ])) : K("", !0),
          F(f(nh), {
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
              F(f(dv), {
                "pattern-color": "var(--wf-dot)",
                gap: 20,
                size: 1.25
              }),
              F(f(PM), {
                position: "bottom-left",
                "show-interactive": !1
              }),
              f(o).inspectorVisible ? K("", !0) : (y(), ce(f(yD), {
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
          f(o).dragHudText ? (y(), N("div", b6, W(f(o).dragHudText), 1)) : K("", !0),
          f(o).portPopoverModel ? (y(), ce(p6, {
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
          f(o).isEmpty ? (y(), N("div", k6, [...u[30] || (u[30] = [
            vy('<div class="wf-empty-flow" aria-hidden="true"><span class="wf-gnode wf-gnode--start"></span><span class="wf-gwire"></span><span class="wf-gnode wf-gnode--block"></span><span class="wf-gwire"></span><span class="wf-gnode wf-gnode--block"></span></div><p class="wf-empty-title">Add your first step</p><p class="wf-empty-sub">Drag a Start or Block from the left — or press ⌘K to search.</p>', 3)
          ])])) : K("", !0),
          f(o).viewingRun && f(o).failedNode ? (y(), N("div", _6, [
            F(f(re), {
              icon: "tabler:alert-triangle",
              "aria-hidden": "true"
            }),
            v("span", $6, [
              v("strong", null, W(f(o).failedNodeTitle), 1),
              u[31] || (u[31] = ge(" failed", -1)),
              f(o).failedReason ? (y(), N("span", E6, ": " + W(f(o).failedReason), 1)) : K("", !0),
              u[32] || (u[32] = ge(".", -1))
            ]),
            F(f(be), {
              severity: "secondary",
              outlined: "",
              onClick: f(o).openFailedDetails
            }, {
              default: se(() => [
                F(f(re), {
                  icon: "tabler:list-search",
                  "aria-hidden": "true"
                }),
                u[33] || (u[33] = v("span", null, "View details", -1))
              ]),
              _: 1
            }, 8, ["onClick"])
          ])) : K("", !0),
          f(o).connectStatus && f(o).connectStatus !== "neutral" && f(o).connectHintPosition ? (y(), N("div", {
            key: 5,
            class: Ee(["wf-connect-hint", `is-${f(o).connectStatus}`]),
            style: Ge({ left: f(o).connectHintPosition.left + "px", top: f(o).connectHintPosition.top + "px" })
          }, [
            F(f(re), {
              icon: f(o).connectStatus === "ok" ? "tabler:plug-connected" : f(o).connectStatus === "warn" ? "tabler:wand" : "tabler:plug-connected-x",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            v("span", null, W(f(o).connectStatus === "ok" ? "Compatible" : f(o).connectStatus === "warn" ? f(o).connectMessage || "Needs a mapping" : f(o).connectMessage || "Incompatible"), 1)
          ], 6)) : K("", !0),
          (y(!0), N(de, null, Te(f(o).autoMapAnchored, (d) => (y(), ce(b5, {
            key: d.id,
            entry: d.entry,
            style: Ge({ left: d.left + "px", top: d.top + "px", visibility: d.placed ? "visible" : "hidden", "--wf-overlay-max-height": d.maxHeight + "px" }),
            onMeasure: (p) => f(o).measureAuto(d.id, p),
            onOpen: f(o).openAutoMapped,
            onDismiss: f(o).dismissAutoMapped
          }, null, 8, ["entry", "style", "onMeasure", "onOpen", "onDismiss"]))), 128)),
          f(o).pendingEdge && f(o).pendingAnchor ? (y(), ce(a5, {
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
          f(o).loading ? (y(), N("div", x6, [
            F(f(It), {
              class: "wf-status-spinner",
              "stroke-width": "4",
              "aria-label": "Loading workflow canvas"
            })
          ])) : K("", !0)
        ], 544),
        !f(o).panelOpen && (f(o).hasSelection || f(o).viewingRun) ? (y(), ce(f(be), {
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
            F(f(re), {
              icon: "tabler:chevron-left",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["onClick"])) : K("", !0),
        f(o).narrowEditor ? (y(), ce(f(ow), {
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
            f(o).viewingRun ? (y(), ce(uf, {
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
            }, null, 8, ["workflow-id", "run", "node", "node-status", "node-headers", "pinned-output", "onClose", "onExitRun", "onTogglePin"])) : f(o).hasSelection ? (y(), ce(ff, {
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
        }, 8, ["visible"])) : (y(), N(de, { key: 3 }, [
          f(o).panelOpen && f(o).viewingRun ? (y(), ce(uf, {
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
          }, null, 8, ["workflow-id", "run", "node", "node-status", "node-headers", "pinned-output", "onClose", "onExitRun", "onTogglePin"])) : f(o).panelOpen && f(o).hasSelection ? (y(), ce(ff, {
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
}), C6 = /* @__PURE__ */ Se({
  __name: "WorkflowCanvas",
  props: {
    workflowId: {},
    workflowTitle: {},
    workflowFolder: {},
    runId: {}
  },
  emits: ["back", "open-workflow", "published"],
  setup(e, { emit: t }) {
    const n = e, r = t, o = X(""), i = X(""), s = X(!1), a = j(() => (n.workflowTitle || "").trim() || o.value), l = j(() => (n.workflowFolder || "").trim() || i.value), c = new BN(), u = X(0), d = X(!0), p = X(""), h = ht(null), w = ht(null);
    let b = 0;
    function m(ue = null) {
      b += 1;
      const pe = Sn.value?.getRootNode();
      h.value = pe?.activeElement instanceof HTMLElement ? pe.activeElement : null, w.value = ue ?? Sn.value?.querySelector(
        'button[aria-label="More workflow actions"]'
      ) ?? null;
    }
    async function $() {
      const ue = b, pe = h.value, me = w.value ?? Sn.value?.querySelector(
        'button[aria-label="More workflow actions"]'
      ) ?? null;
      await qe();
      const Ve = Sn.value?.getRootNode();
      await qf({
        root: Ve ?? null,
        target: pe,
        fallback: me,
        isCurrent: () => ue === b
      }) && (b += 1, h.value = null, w.value = null);
    }
    const C = ht([]), E = ht([]), g = X(/* @__PURE__ */ new Map()), x = X(Ud(n.workflowId));
    Ne(() => n.workflowId, (ue) => {
      x.value = Ud(ue);
    });
    const k = j(() => new Set(Object.keys(x.value)));
    function B(ue, pe) {
      const me = { ...x.value };
      ue in me && pe === void 0 || ue in me && pe !== void 0 && JSON.stringify(me[ue]) === JSON.stringify(pe) ? delete me[ue] : me[ue] = pe, x.value = me, QT(n.workflowId, me), wt();
    }
    const O = X(null), A = X(null), R = j(() => A.value ? `${A.value.nodeId}:${A.value.portId}` : null);
    function D() {
      A.value && (A.value = null, wt());
    }
    function T(ue) {
      O.value !== ue && (O.value = ue, wt());
    }
    const H = X(""), _ = X({ x: null, y: null }), I = j(() => (u.value, c.doc.direction)), S = X([]), L = X([]), V = X(!0), q = j(() => {
      const ue = /* @__PURE__ */ new Map();
      for (const pe of S.value) {
        const me = String(pe.kind);
        pe.ref || me === "start" || me === "finish" || me === "error" || ue.has(me) || ue.set(me, pe.title);
      }
      return [...ue].map(([pe, me]) => ({ kind: pe, title: me }));
    }), J = X(Rf()), ie = X(""), fe = Xy(), Z = Bf();
    Ne(ie, (ue) => {
      ue && (fe.add({ severity: "success", summary: "Workflow updated", detail: ue, life: 5e3 }), ie.value = "");
    });
    const ee = X(null), te = X([]), {
      panelOpen: Y,
      paletteOpen: G,
      historyOpen: U,
      addTriggerOpen: le,
      shareOpen: _e,
      shareHost: Oe
    } = yT(), {
      selectedNode: we,
      selectedEdge: ae,
      selectedNote: M,
      hasSelection: P,
      select: z,
      clearSelection: Q,
      onNodeClick: oe,
      onEdgeClick: ye,
      onPaneClick: $e,
      updateNode: Ie,
      updateEdge: Ce,
      updateNote: Me,
      removeSelectedNode: Re,
      removeSelectedEdge: Be,
      removeEdge: ot,
      removeSelectedNote: dt,
      deleteSelection: ho
    } = mT({
      doc: () => c.doc,
      revision: u,
      readOnly: () => !!ee.value,
      apply: (ue) => br(ue),
      openInspector: () => {
        Y.value = !0;
      },
      reportError: (ue) => {
        p.value = ue;
      },
      confirmNodeRemoval: (ue, pe) => {
        Z.require({
          group: "node-delete",
          header: "Delete step?",
          message: `Delete “${Ze(ue.title, ue.ref)}” and its connections? You can undo this change.`,
          rejectLabel: "Cancel",
          acceptLabel: "Delete step",
          accept: pe
        });
      }
    });
    function Hn(ue) {
      D(), oe(ue);
    }
    function $n(ue) {
      D(), ye(ue);
    }
    function an() {
      D(), $e();
    }
    function ln(ue, pe, me) {
      const Ve = `${ue}:${pe}`;
      if (R.value === Ve) {
        D();
        return;
      }
      c.doc.nodes[ue] && z("node", ue), A.value = { nodeId: ue, portId: pe, rect: me }, wt();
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
      exportDefinition: pr,
      definitionEditSeq: hr,
      doPublish: ls
    } = ET({
      engine: c,
      workflowId: n.workflowId,
      revision: u,
      error: p,
      notice: ie,
      historyOpen: U,
      publishIssues: g,
      rebuild: wt,
      select: z,
      published: (ue) => r("published", { kind: "flow", id: n.workflowId, version: ue })
    }), us = { wfNode: pt(lh), wfNote: pt(Sh), wfFrame: pt(Ch), wfContainer: pt(Nh) }, vr = { "mapping-completeness": pt(Ih) }, gr = `wf-${n.workflowId}`, { fitView: un, screenToFlowCoordinate: mr, getViewport: he, onNodesInitialized: ne, findNode: ve, getSelectedNodes: tt } = He(gr), ct = X(0);
    function Uv() {
      if (ct.value++, !A.value) return;
      const ue = Sn.value, pe = A.value, me = ue?.querySelector(
        `[data-id="${CSS.escape(pe.nodeId)}"] [data-port-id="${CSS.escape(pe.portId)}"]`
      );
      if (!me) return;
      const Ve = me.getBoundingClientRect();
      Ve.width > 0 && Ve.height > 0 && (A.value = {
        ...pe,
        rect: { left: Ve.left, top: Ve.top, right: Ve.right, bottom: Ve.bottom, width: Ve.width, height: Ve.height }
      });
    }
    let vu = !1;
    ne(() => {
      vu || d.value || (vu = !0, qe(() => un(_r())));
    });
    const qv = wT({
      engine: c,
      revision: u,
      selectedNode: we,
      selectedEdge: ae,
      runState: J,
      viewingRun: ee,
      error: p,
      loading: d,
      panelOpen: Y,
      select: z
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
      const ue = we.value;
      if (!ue) return [];
      const pe = Vt(ue);
      return Object.values(c.doc.edges).filter((me) => me.source_id === ue.id).map((me) => {
        const Ve = c.doc.nodes[me.target_id], it = me.source_port || "", Et = Rt(it) ? "Failed" : pe.find((ft) => ft.id === it)?.label || (ue.kind === "start" ? "Start" : "Result");
        return {
          edgeId: me.id,
          portId: it,
          portLabel: Et,
          targetId: me.target_id,
          targetTitle: Ve ? Ze(Ve.title, Ve.ref) : me.target_id,
          tone: Ni(me.source_port, Ve?.kind)
        };
      });
    }), lg = j(() => !!we.value && we.value.id in x.value), ug = j(() => we.value ? x.value[we.value.id] : void 0), gu = j(() => {
      u.value;
      const ue = we.value;
      if (!ue) return null;
      const pe = Object.values(c.doc.edges).filter((me) => me.target_id === ue.id);
      return pe.length && c.doc.nodes[pe[0].source_id] || null;
    }), cg = j(() => {
      const ue = gu.value;
      return ue ? Ze(ue.title, ue.ref) : "";
    }), dg = j(() => {
      const ue = gu.value;
      return ue && ue.id in x.value ? x.value[ue.id] : void 0;
    }), fg = j(() => {
      u.value, ct.value;
      const ue = A.value;
      if (!ue) return null;
      const pe = c.doc.nodes[ue.nodeId];
      if (!pe) return null;
      const me = go.value?.getBoundingClientRect(), Ve = Vt(pe), it = Rt(ue.portId) ? "Failed" : Ve.find((Fe) => Fe.id === ue.portId)?.label || (pe.kind === "start" ? "Start" : "Result"), Et = Yl(ue.portId, pe.kind === "start" ? "start" : void 0), ft = Object.values(c.doc.edges).filter((Fe) => Fe.source_id === ue.nodeId && (Fe.source_port || "") === ue.portId).map((Fe) => {
        const dn = c.doc.nodes[Fe.target_id];
        return {
          edgeId: Fe.id,
          targetId: Fe.target_id,
          targetTitle: dn ? Ze(dn.title, dn.ref) : Fe.target_id,
          mappingSummary: Fe.transform ? Fe.transform : Rt(ue.portId) ? "code, message → error" : "Pass-through"
        };
      }), Gt = new Set(ft.map((Fe) => Fe.targetId)), Cn = Object.values(c.doc.nodes).filter((Fe) => Fe.id !== ue.nodeId && Fe.kind !== "start" && !Gt.has(Fe.id)).sort((Fe, dn) => {
        const ey = Rt(ue.portId) ? Fe.kind === "error" ? 0 : Fe.kind === "finish" ? 1 : 2 : Fe.kind === "finish" ? 0 : Fe.kind === "error" ? 2 : 1, ty = Rt(ue.portId) ? dn.kind === "error" ? 0 : dn.kind === "finish" ? 1 : 2 : dn.kind === "finish" ? 0 : dn.kind === "error" ? 2 : 1;
        return ey - ty;
      }).slice(0, 4).map((Fe) => ({
        nodeId: Fe.id,
        title: Ze(Fe.title, Fe.ref),
        kind: Fe.kind,
        icon: Fe.icon || Vo(Fe.kind, Fe.ref).icon
      })), mo = S.value.filter((Fe) => Fe.kind !== "start" && Fe.kind !== "finish" && Fe.kind !== "error").slice(0, 6), cn = 260, yo = 260, ms = me ? ue.rect.right - me.left + 20 : ue.rect.right + 20, Er = me ? ue.rect.top - me.top - 42 : ue.rect.top - 42, xr = me ? me.width : window.innerWidth, Sr = me ? me.height : window.innerHeight;
      let Wn = ms, wo = "left";
      Wn + cn > xr - 14 && (Wn = Math.max(12, (me ? ue.rect.left - me.left : ue.rect.left) - cn - 20), wo = "right");
      const Cr = Math.max(12, Math.min(Sr - yo - 14, Er));
      return {
        nodeId: ue.nodeId,
        portId: ue.portId,
        portLabel: it,
        tone: Et,
        connections: ft,
        routeTargets: Cn,
        quickSteps: mo,
        left: Wn,
        top: Cr,
        caretSide: wo
      };
    });
    function pg(ue) {
      D(), c.doc.nodes[ue] && z("node", ue);
    }
    function hg(ue) {
      D(), c.doc.edges[ue] && z("edge", ue);
    }
    function vg(ue) {
      ot(ue), wt();
    }
    function gg(ue) {
      const pe = A.value;
      if (!pe) return;
      const me = c.doc.nodes[pe.nodeId], Ve = me ? Vt(me) : [], it = Ve.length > 1 || (Ve[0]?.id ?? "") !== "", Et = pe.portId || (it ? Ve[0]?.id : I.value === "LR" ? "out-right" : "out-bottom");
      $r({
        source: pe.nodeId,
        sourceHandle: Et || null,
        target: ue,
        targetHandle: null
      }), D();
    }
    function mg(ue, pe) {
      const me = A.value;
      if (!me) return;
      const Ve = bn(c.doc, I.value), it = Ve[me.nodeId] || { x: 120, y: 120 };
      if (pe && c.doc.edges[pe]) {
        const Et = c.doc.edges[pe], ft = Ve[Et.target_id] || { x: it.x, y: it.y + 160 }, Gt = { x: Math.round((it.x + ft.x) / 2), y: Math.round((it.y + ft.y) / 2) };
        kr(ue, Gt, { edge: pe });
      } else {
        const Et = { x: it.x + (Rt(me.portId) ? 280 : 0), y: it.y + 140 }, ft = kr(ue, Et), Gt = c.doc.nodes[me.nodeId], Cn = Gt ? Vt(Gt) : [], mo = Cn.length > 1 || (Cn[0]?.id ?? "") !== "", cn = me.portId || (mo ? Cn[0]?.id : I.value === "LR" ? "out-right" : "out-bottom");
        $r({
          source: me.nodeId,
          sourceHandle: cn || null,
          target: ft,
          targetHandle: null
        });
      }
      D();
    }
    function wt(ue = !1) {
      By(c.doc.nodes, S.value);
      const pe = J.value.active || !!ee.value, me = tv(
        c.doc,
        pe ? J.value : void 0,
        I.value,
        g.value,
        !!ee.value,
        {
          pinnedOutputIds: k.value,
          focusNodeId: O.value,
          focusPortKey: R.value
        }
      );
      Fg(new Set(me.flowEdges.map((Ve) => String(Ve.id)))), zg(me.flowEdges), C.value = me.flowNodes, E.value = me.flowEdges, u.value++, ue && qe(() => requestAnimationFrame(() => requestAnimationFrame(() => {
        try {
          un(_r());
        } catch {
        }
      })));
    }
    let vo = null, cs = !1, ds = !1, Un = null, yr = "";
    const wr = X(!1);
    async function yg() {
      try {
        if (!Un) {
          const pe = await Nf("/api/v1/user/me"), me = li(pe.user), Ve = String(me.id || me.email || "");
          if (!Ve) throw new Error("Unable to identify the Workflow editor session.");
          yr = `${Ve}:${n.workflowId}`, await UN(yr), Un = new HN(Ve, n.workflowId, localStorage);
        }
        const ue = await Af(n.workflowId);
        if (c.reset(ue), !wr.value) {
          const pe = Un.read(c.doc);
          Un.write(pe), wr.value = !0, qN(yr, qn);
          for (const me of pe) qn(me);
        }
        g.value = /* @__PURE__ */ new Map(), p.value = "", wt(ds), ds = !1;
      } catch (ue) {
        p.value = We(ue, "Couldn’t load this Workflow.");
      }
    }
    function fs(ue = !1) {
      return ds ||= ue, vo ? (cs = !0, vo) : (vo = (async () => {
        d.value = !0;
        do
          cs = !1, await yg();
        while (cs);
        d.value = !1, vo = null;
      })(), vo);
    }
    async function wg() {
      try {
        const pe = (await _l()).find((me) => me.id === n.workflowId);
        if (!pe) return;
        pe.title && (o.value = pe.title), (pe.breadcrumb || pe.parent_name) && (i.value = pe.breadcrumb || pe.parent_name || ""), s.value = pe.has_draft_changes === !0;
      } catch {
      }
    }
    Ye(() => {
      wg();
    });
    const qn = VN({
      checkpoint: (ue) => {
        if (!Un) throw new Error("Workflow edits are not ready to save.");
        Un.write(ue);
      },
      engine: c,
      request: async (ue) => {
        const pe = await Of(n.workflowId, ue);
        return p.value = "", pe;
      },
      rebuild: wt,
      recover: async (ue) => {
        const pe = We(ue, "Couldn’t save the change.");
        await fs(), p.value = pe;
      }
    });
    WN(qn, () => yr);
    async function mu(ue) {
      await qn.flush() && ue();
    }
    async function br(ue, pe = !1) {
      if (ee.value) {
        p.value = "Exit run view to edit this Workflow.";
        return;
      }
      if (ue.length) {
        if (!wr.value) {
          p.value = "Wait for Workflow edits to finish loading.";
          return;
        }
        try {
          await qn(ue, pe);
        } catch (me) {
          p.value = We(me, "Couldn’t preserve the pending change.");
        }
      }
    }
    async function yu(ue) {
      if (!ee.value && !(ue === "undo" && !c.doc.canUndo) && !(ue === "redo" && !c.doc.canRedo))
        try {
          if (!await qn.flush()) return;
          c.applyResponse(await (ue === "undo" ? Vy : Fy)(n.workflowId)), wt(), await fs();
        } catch (pe) {
          p.value = We(pe, ue === "undo" ? "Nothing to undo." : "Nothing to redo.");
        }
    }
    let wu = async () => !1;
    const { canvasEl: go, placeItem: kr, placeNote: bu, placeFrame: ku, onDrop: bg, onDragOver: kg } = dT({
      engine: c,
      layoutDir: I,
      apply: br,
      select: z,
      catalog: S,
      getViewport: he,
      screenToFlowCoordinate: mr
    }), { onNodeDragStop: _g, runAutoLayout: $g, toggleDir: Eg, fit: _u } = TT({
      engine: c,
      layoutDir: I,
      viewingRun: ee,
      canvasEl: go,
      apply: br,
      prepareCanvasAction: () => wu(),
      fitView: un,
      canvasFitOptions: _r
    });
    function xg(ue) {
      const pe = ue.node;
      if (!pe) return;
      D();
      const me = c.doc.nodes[String(pe.id)], Ve = me ? Ze(me.title, me.ref) : String(pe.id), it = Math.round(pe.position.x), Et = Math.round(pe.position.y);
      H.value = `Dragging “${Ve}” · x: ${it}, y: ${Et}`;
      const ft = he(), Gt = me ? Ut(me) : { width: 268, height: 96 }, Cn = pe.position.x + Gt.width / 2, mo = pe.position.y + Gt.height / 2;
      let cn = null, yo = null;
      const ms = bn(c.doc, I.value);
      for (const [Er, xr] of Object.entries(ms)) {
        if (Er === String(pe.id)) continue;
        const Sr = c.doc.nodes[Er];
        if (!Sr) continue;
        const Wn = Ut(Sr), wo = xr.x + Wn.width / 2, Cr = xr.y + Wn.height / 2;
        cn == null && Math.abs(Cn - wo) <= 10 && (cn = wo * ft.zoom + ft.x), yo == null && Math.abs(mo - Cr) <= 10 && (yo = Cr * ft.zoom + ft.y);
      }
      _.value = { x: cn, y: yo };
    }
    function Sg(ue) {
      H.value = "", _.value = { x: null, y: null }, _g(ue);
    }
    function _r(ue = 250) {
      const pe = go.value?.getBoundingClientRect().width || 0, me = typeof document > "u" ? 1 : Number.parseFloat(getComputedStyle(document.documentElement).zoom || "1") || 1;
      return sv(ue, pe > 0 && pe <= 640 ? 0.04 : 0.14, me);
    }
    const {
      connectStatus: Cg,
      connectMessage: Ng,
      connectXY: Ig,
      connectLineStyle: Tg,
      isValidConnection: Mg,
      onConnect: $r,
      onConnectEnd: Og,
      onCanvasMouseMove: Ag,
      pendingEdge: $u,
      autoMapped: Rg,
      intentRev: Dg,
      dismissPending: Eu,
      acceptPending: Pg,
      openPendingMapper: Lg,
      dismissAutoMapped: Bg,
      openAutoMapped: Vg,
      clearIntentOverlays: ps,
      pruneIntent: Fg,
      decorateEdges: zg
    } = rT({
      engine: c,
      apply: br,
      select: z,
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
    } = OT({
      engine: c,
      revision: u,
      layoutDir: I,
      clearIntentOverlays: ps,
      rememberOverlayInvoker: m,
      restoreOverlayFocusFallback: $,
      onConnect: $r
    }), {
      pendingOverlaySize: Kg,
      pendingAnchor: Zg,
      autoMapAnchored: Jg,
      connectHintPosition: Qg,
      measurePending: em,
      measureAuto: tm
    } = BT({
      engine: c,
      flowNodes: C,
      canvasEl: go,
      findNode: ve,
      getViewport: he,
      revision: u,
      viewportRevision: ct,
      intentRevision: Dg,
      pendingEdge: $u,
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
      viewRun: xu,
      openSim: vm,
      closeSim: gm,
      rerunSameInput: mm,
      onSimInput: ym,
      onSimValid: wm,
      runSimulate: bm
    } = vT({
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
      openShare: km,
      toggleHistory: _m,
      closeHistory: $m,
      openAddTrigger: Em,
      closeAddTrigger: xm,
      openSim: Sm,
      closeRunDialog: Cm,
      toggleRuns: Nm,
      closeRuns: Im
    } = IT({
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
      openRunDialog: vm,
      closeSim: gm,
      toggleRunsPanel: hm
    }), gs = X(!1);
    function Tm(ue = null) {
      !xn.value || ee.value || (ps(), m(ue), gs.value = !0, U.value = !1, hs.value = !1, vs.value = !1, le.value = !1);
    }
    function Mm() {
      gs.value = !1, $();
    }
    const { rootEl: Sn, onKeyDown: Om, focusPaletteSearch: Am } = hT({
      deleteSelection: ho,
      runHistory: yu,
      paletteOpen: G,
      hasSelection: P,
      clearSelection: Q,
      fit: () => _u(),
      zoomSelection: () => {
        const ue = tt.value.map((pe) => pe.id);
        ue.length && un({ nodes: ue, padding: 0.4, duration: 200, maxZoom: 1.2 });
      }
    }), {
      paneMenu: Rm,
      onPaneContextMenu: Dm,
      onNodeContextMenu: Pm,
      closePaneMenu: Lm,
      menuAddStep: Bm,
      menuAddNote: Vm,
      menuAddFrame: Fm,
      dropPicker: zm,
      onConnectStart: Hm,
      onConnect: Um,
      onConnectEnd: qm,
      closeDropPicker: Wm,
      dropPickerPick: jm
    } = AT({
      viewingRun: ee,
      paletteOpen: G,
      screenToFlowCoordinate: mr,
      placeItem: kr,
      placeNote: bu,
      placeFrame: ku,
      focusPaletteSearch: Am,
      onConnect: $r,
      settleConnectHint: Og
    }), Su = gT({
      rootEl: Sn,
      panelOpen: Y,
      paletteOpen: G,
      hasSelection: P,
      viewingRun: ee,
      reframe: () => {
        try {
          un(_r(180));
        } catch {
        }
      }
    }), { narrow: Gm, inspectorVisible: Ym, togglePalette: Xm, openInspector: Km, closeInspector: Zm } = Su;
    wu = Su.prepareCanvasAction;
    function Jm(ue) {
      const pe = S.value.find((me) => !me.ref && String(me.kind) === ue);
      Eu(), G.value = !0, ie.value = pe ? `Suggested step: ${pe.title}. Choose it from the palette.` : "Choose the suggested step from the palette.";
    }
    let Cu = "";
    Ne(d, async (ue) => {
      const pe = n.runId || "";
      if (!(ue || !pe || pe === Cu || p.value)) {
        Cu = pe;
        try {
          const { run: me } = await Yr(n.workflowId, pe);
          xu(me);
        } catch (me) {
          p.value = We(me, "Couldn’t load this run.");
        }
      }
    }), ZT({
      workflowId: n.workflowId,
      engine: c,
      catalog: S,
      catalogErrors: L,
      catalogLoading: V,
      load: fs,
      loadPublishedState: as,
      rebuild: wt
    });
    const Qm = Cf({
      rootEl: Sn,
      canvasEl: go,
      shareHost: Oe,
      workflowTitle: a,
      workflowFolder: l,
      hasDraftChanges: s,
      runState: J,
      viewingRun: ee,
      onKeyDown: Om,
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
      openPublishedRun: Tm,
      closePublishedRun: Mm,
      togglePalette: Xm,
      runHistory: yu,
      fit: _u,
      runAutoLayout: $g,
      toggleDir: Eg,
      openConnections: Gg,
      toggleRuns: Nm,
      openAddTrigger: Em,
      openShare: km,
      openSim: Sm,
      exportDefinition: pr,
      toggleHistory: _m,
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
      viewRun: xu,
      closeRuns: Im,
      simOpen: vs,
      startInputSchema: cm,
      simInput: sm,
      simInputKey: am,
      startHasFields: dm,
      simInputValid: um,
      simError: lm,
      canRunSimulate: fm,
      closeRunDialog: Cm,
      runSimulate: bm,
      onSimInput: ym,
      onSimValid: wm,
      definitionEditSeq: hr,
      closeHistory: $m,
      addTriggerOpen: le,
      closeAddTrigger: xm,
      shareOpen: _e,
      dropPicker: zm,
      catalog: S,
      dropPickerPick: jm,
      closeDropPicker: Wm,
      paneMenu: Rm,
      closePaneMenu: Lm,
      menuAddStep: Bm,
      menuAddNote: Vm,
      menuAddFrame: Fm,
      stopRun: pm,
      error: p,
      errorView: tg,
      catalogLoading: V,
      catalogErrors: L,
      placeItem: kr,
      placeNote: bu,
      placeFrame: ku,
      onDrop: bg,
      onDragOver: kg,
      onCanvasMouseMove: Ag,
      flowId: gr,
      flowNodes: C,
      flowEdges: E,
      nodeTypes: us,
      edgeTypes: vr,
      connectLineStyle: Tg,
      isValidConnection: Mg,
      onNodeClick: Hn,
      onEdgeClick: $n,
      onPaneClick: an,
      onPaneContextMenu: Dm,
      onNodeContextMenu: Pm,
      onConnectStart: Hm,
      onConnect: Um,
      onConnectEnd: qm,
      onNodeDrag: xg,
      onNodeDragStop: Sg,
      onViewportMove: Uv,
      isEmpty: sg,
      failedNode: Jv,
      failedNodeTitle: Qv,
      failedReason: eg,
      openFailedDetails: ng,
      connectStatus: Cg,
      connectHintPosition: Qg,
      connectMessage: Ng,
      autoMapAnchored: Jg,
      measureAuto: tm,
      openAutoMapped: Vg,
      dismissAutoMapped: Bg,
      pendingEdge: $u,
      pendingAnchor: Zg,
      availableSteps: q,
      pendingOverlaySize: Kg,
      measurePending: em,
      acceptPending: Pg,
      showSuggestedNode: Jm,
      openPendingMapper: Lg,
      dismissPending: Eu,
      loading: d,
      documentReady: wr,
      panelOpen: Y,
      hasSelection: P,
      openInspector: Km,
      narrowEditor: Gm,
      inspectorVisible: Ym,
      closeInspector: Zm,
      selectedNode: we,
      selectedRunStatus: Zv,
      viewingNodeHeaders: te,
      clearSelection: Q,
      rerunSameInput: mm,
      selectedEdge: ae,
      selectedNote: M,
      selectedEdgeUpstream: Wv,
      selectedEdgeDownstream: jv,
      selectedEdgeSourceTitle: Gv,
      selectedEdgeTargetTitle: Yv,
      selectedNodeUpstream: Xv,
      selectedCombineConflict: Kv,
      updateNode: Ie,
      removeSelectedNode: Re,
      updateEdge: Ce,
      removeSelectedEdge: Be,
      updateNote: Me,
      removeSelectedNote: dt,
      selectedNodeOutEdges: ag,
      selectedNodeHasPinnedOutput: lg,
      selectedNodePinnedOutput: ug,
      selectedNodeUpstreamTitle: cg,
      selectedNodeUpstreamPinnedOutput: dg,
      togglePinOutput: B,
      select: z,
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
    return (ue, pe) => (y(), ce(S6, {
      "workflow-id": n.workflowId,
      model: f(Qm),
      onBack: pe[0] || (pe[0] = (me) => mu(() => r("back"))),
      onOpenWorkflow: pe[1] || (pe[1] = (me) => mu(() => r("open-workflow", me)))
    }, null, 8, ["workflow-id", "model"]));
  }
}), N6 = { class: "wfp" }, I6 = {
  key: 0,
  class: "wfp-state"
}, T6 = {
  key: 1,
  class: "wfp-state wfp-error",
  role: "alert"
}, M6 = /* @__PURE__ */ Se({
  __name: "WorkflowPreview",
  props: {
    workflowId: {}
  },
  setup(e) {
    const t = e, n = { wfNode: pt(lh), wfNote: pt(Sh), wfFrame: pt(Ch), wfContainer: pt(Nh) }, r = { "mapping-completeness": pt(Ih) }, o = `wf-preview-${t.workflowId}`, { fitView: i, onNodesInitialized: s } = He(o);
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
    return Ne(() => t.workflowId, d, { immediate: !0 }), (p, h) => (y(), N("div", N6, [
      c.value ? (y(), N("div", I6, [
        F(f(re), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        h[0] || (h[0] = ge(" Loading workflow…", -1))
      ])) : u.value ? (y(), N("div", T6, W(u.value), 1)) : (y(), ce(f(nh), {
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
          F(f(dv), {
            "pattern-color": "var(--wf-dot)",
            gap: 20,
            size: 1.2
          })
        ]),
        _: 1
      }, 8, ["nodes", "edges"]))
    ]));
  }
}), O6 = /* @__PURE__ */ Se({
  __name: "WorkflowBuilder",
  setup(e) {
    const t = wf(), n = ny(), r = X(null), o = X("");
    Ne(
      () => t.value?.route,
      () => {
        r.value = null;
      }
    );
    const i = j(() => r.value ?? t.value?.route ?? ""), s = j(() => i.value.replace(/^\//, "").split("/")), a = j(() => s.value[1] === "return" ? decodeURIComponent(s.value[2] || "") : ""), l = j(() => {
      const b = /^\/?([^/]+)(?:\/(?:return|runs)\/[^/]+)?\/?$/.exec(i.value.trim()), m = b ? b[1] : "";
      return m && m !== "/" ? m : "";
    }), c = j(() => s.value[1] === "runs" ? decodeURIComponent(s.value[2] || "") : "");
    function u(b, m) {
      m !== void 0 ? o.value = m : b || (o.value = ""), r.value = b, n("navigate", { route: b });
    }
    function d() {
      a.value ? n("navigate", { route: a.value }) : u("");
    }
    function p() {
      a.value && n("navigate", { route: a.value });
    }
    const h = X(null), w = j(() => t.value?.mode === "preview");
    return (b, m) => (y(), N("div", {
      ref_key: "rootEl",
      ref: h,
      class: "wf"
    }, [
      w.value && l.value ? (y(), ce(M6, {
        key: 0,
        "workflow-id": l.value
      }, null, 8, ["workflow-id"])) : l.value ? (y(), ce(C6, {
        key: 1,
        "workflow-id": l.value,
        "workflow-title": o.value,
        "run-id": c.value,
        onBack: d,
        onOpenWorkflow: u,
        onPublished: p
      }, null, 8, ["workflow-id", "workflow-title", "run-id"])) : (y(), ce(M0, {
        key: 2,
        onOpen: m[0] || (m[0] = ($, C) => u($, C))
      }))
    ], 512));
  }
}), A6 = {
  install(e) {
    e.use(ry), e.use(iy);
  }
}, wB = {
  rootComponent: O6,
  plugins: [oy, A6]
};
export {
  wB as mountConfig
};
